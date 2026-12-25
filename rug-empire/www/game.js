(()=>{var L0=Object.defineProperty;var D0=(n,e)=>{for(var t in e)L0(n,t,{get:e[t],enumerable:!0})};var ki={polypropylene:{tolerance:.9,release:1,maxPH:12,absorb:.55,dry:1.4,fast:.95,shrink:0,pile:.5,deep:.5,value:1},polyester:{tolerance:.8,release:.95,maxPH:11,absorb:.65,dry:1.2,fast:.9,shrink:0,pile:.65,deep:.6,value:1.1},cotton:{tolerance:.6,release:.85,maxPH:10,absorb:1,dry:.8,fast:.6,shrink:.3,pile:.12,deep:.35,value:1.2},wool:{tolerance:.45,release:.75,maxPH:8.6,absorb:1.2,dry:.6,fast:.55,shrink:.6,pile:.75,deep:.8,value:1.8,delicate:!0},handwoven:{tolerance:.32,release:.7,maxPH:8.2,absorb:1.1,dry:.6,fast:.35,shrink:.5,pile:.4,deep:.6,value:3,delicate:!0},shag:{tolerance:.7,release:.6,maxPH:11,absorb:1.4,dry:.5,fast:.9,shrink:0,pile:1.7,deep:1,value:1.4}},zi=["tea","grease","juice","ink","henna","protein","old"],sa={tea:{color:[.42,.25,.1],heatSets:!1,maxRemove:1},grease:{color:[.3,.27,.16],heatSets:!1,maxRemove:1,warmHelps:!0},juice:{color:[.75,.2,.35],heatSets:!1,maxRemove:1},ink:{color:[.1,.12,.4],heatSets:!1,maxRemove:.95},henna:{color:[.55,.22,.05],heatSets:!0,maxRemove:.85},protein:{color:[.62,.55,.4],heatSets:!0,maxRemove:1},old:{color:[.33,.28,.22],heatSets:!1,maxRemove:.75}},ni=["shampoo","alkaline","enzyme","solvent","oxy","acid"],yn={shampoo:{ph:7,soil:1,foam:1,dwellOpt:4,dwellMax:1200,price:3e3,unlock:0,compat:{tea:.25,grease:.35,juice:.3,ink:.05,henna:.05,protein:.3,old:.15}},alkaline:{ph:11,soil:1.35,foam:.7,dwellOpt:6,dwellMax:45,price:4500,unlock:0,compat:{tea:.3,grease:.9,juice:.25,ink:.15,henna:.05,protein:.35,old:.4}},enzyme:{ph:8,soil:.5,foam:.2,dwellOpt:14,dwellMax:90,price:6e3,unlock:1,compat:{tea:.5,grease:.3,juice:.3,ink:.02,henna:.05,protein:.95,old:.5}},solvent:{ph:7,soil:.2,foam:0,dwellOpt:5,dwellMax:40,price:7e3,unlock:1,compat:{tea:.05,grease:.8,juice:.05,ink:.9,henna:.3,protein:.05,old:.3}},oxy:{ph:9.5,soil:.6,foam:.3,dwellOpt:10,dwellMax:50,price:6500,unlock:2,compat:{tea:.9,grease:.1,juice:.85,ink:.1,henna:.55,protein:.2,old:.5}},acid:{ph:4.5,soil:0,foam:0,dwellOpt:2,dwellMax:120,price:5e3,unlock:3,rinseAid:!0,compat:{tea:.1,grease:0,juice:.05,ink:0,henna:0,protein:0,old:.05}}},Id=[["oxy","acid"],["alkaline","acid"],["oxy","solvent"]],Ld=1e3,kn={beater:{slot:"dry",kind:"dry",radius:.16,power:.8,price:0,tier:0},vacuum:{slot:"dry",kind:"dry",radius:.2,power:2.2,price:6e4,tier:1,electric:!0},bucket:{slot:"spray",kind:"spray",radius:.2,flow:.35,rate:1.1,wash:0,price:0,tier:0},hose:{slot:"spray",kind:"spray",radius:.24,flow:.5,rate:1.8,wash:.05,price:35e3,tier:1},washer:{slot:"spray",kind:"spray",radius:.17,flow:.3,rate:1.6,wash:.5,price:22e4,tier:2,electric:!0},chem:{slot:"chem",kind:"chem",radius:.2,rate:1.4,mlps:22,price:0,tier:0},brush:{slot:"brush",kind:"agitate",radius:.13,power:.55,harsh:.55,deep:.25,price:0,tier:0},softbrush:{slot:"brush",kind:"agitate",radius:.15,power:.6,harsh:.25,deep:.25,price:4e4,tier:1},rotary:{slot:"rotary",kind:"agitate",radius:.24,power:1.5,harsh:.85,deep:1,price:18e4,tier:1,electric:!0,machine:!0},squeegee:{slot:"extract",kind:"extract",radius:.2,rate:1.6,floor:.38,push:.7,price:0,tier:0},wetvac:{slot:"extract",kind:"extract",radius:.2,rate:2.4,floor:.14,price:15e4,tier:1,electric:!0},comb:{slot:"groom",kind:"groom",radius:.22,price:0,tier:0}},Ro=["dry","spray","chem","brush","rotary","extract","groom"],ra={meter:{price:3e4},fans:{price:9e4},trolley:{price:25e3},tuktuk:{price:65e4},generator:{price:26e4},tank:{price:7e4},loupe:{price:2e4}},gt={startCash:6e4,jobBase:{S:8e3,M:15e3,L:25e3},delicateFee:5e3,rushPct:30,rentDeposit:5e5,premises:{home:{rent:0,deposit:0,jobsPerDay:2,indoor:!1},stall:{rent:6e4,deposit:2e5,jobsPerDay:3,indoor:!0,needRep:15},workshop:{rent:12e4,deposit:5e5,jobsPerDay:4,indoor:!0,needRep:40,racks:!0},centre:{rent:26e4,deposit:12e5,jobsPerDay:5,indoor:!0,needRep:90,racks:!0,showroom:!0}},rentEveryDays:10,fuelPerTrip:1200,electricityPerJob:600,machineService:15e3,helperWage:4500,helperHire:3e4,cleanerWage:9e3,cleanerHire:9e4,notes:[1e4,5e3,1e3,500],rebrandFee:5e3,insurance:8e3,calendarStep:3,dayStart:8,dayEnd:20},aa=[0,10,25,45,75,110,160],oa={prayer:{w:.7,h:1.1,cls:"S"},small:{w:1.2,h:1.7,cls:"S"},runner:{w:.8,h:2.6,cls:"M"},medium:{w:1.6,h:2.3,cls:"M"},large:{w:2,h:2.9,cls:"L"},hall:{w:2.5,h:3.4,cls:"L"}},Dd=["medallion","kilim","geo","prayer","stripes","bursh","floral"],Hi={budget:{track:"household",budget:.85,patience:.8,expect:65,sizes:["small","medium","runner"],mats:["polypropylene","polyester","cotton"],weight:5,minRep:0},family:{track:"household",budget:1.1,patience:.5,expect:75,sizes:["medium","large","hall"],mats:["polypropylene","polyester","shag","wool"],weight:4,minRep:0,rush:.6},professional:{track:"household",budget:1.25,patience:.4,expect:80,sizes:["small","medium","large"],mats:["polyester","shag","wool"],weight:3,minRep:5},repeat:{track:"community",budget:1,patience:.9,expect:70,sizes:["prayer","small","medium"],mats:["polypropylene","cotton","polyester"],weight:3,minRep:8},collector:{track:"premium",budget:2.2,patience:.6,expect:90,sizes:["prayer","small","medium"],mats:["handwoven","wool"],weight:2,minRep:20},office:{track:"commercial",budget:1.4,patience:.6,expect:75,sizes:["runner","large","hall"],mats:["polypropylene","polyester"],weight:2,minRep:30},hotel:{track:"commercial",budget:1.8,patience:.5,expect:85,sizes:["large","hall"],mats:["wool","polyester","shag"],weight:1.5,minRep:55},mosque:{track:"community",budget:1.2,patience:.8,expect:80,sizes:["runner","hall","prayer"],mats:["polypropylene","wool"],weight:1.5,minRep:35}},os={m:["\u0639\u062B\u0645\u0627\u0646","\u0627\u0644\u0637\u064A\u0628","\u0645\u062D\u0645\u062F \u0623\u062D\u0645\u062F","\u0628\u0643\u0631\u064A","\u0627\u0644\u0635\u0627\u062F\u0642","\u0639\u0628\u062F \u0627\u0644\u0631\u062D\u064A\u0645","\u0645\u062C\u062F\u064A","\u0647\u0627\u0634\u0645","\u0623\u0646\u0648\u0631","\u0625\u0628\u0631\u0627\u0647\u064A\u0645","\u062E\u0627\u0644\u062F","\u0627\u0644\u0641\u0627\u062A\u062D"],f:["\u0641\u0627\u0637\u0645\u0629","\u0622\u0645\u0646\u0629","\u0633\u0644\u0645\u0649","\u0625\u062E\u0644\u0627\u0635","\u0646\u0641\u064A\u0633\u0629","\u0647\u062F\u0649","\u0633\u0627\u0631\u0629","\u0645\u0647\u0627","\u0632\u064A\u0646\u0628","\u0631\u062D\u0627\u0628","\u0633\u0645\u064A\u0629","\u0639\u0648\u0627\u0637\u0641"],mEn:["Osman","Eltayeb","Mohamed Ahmed","Bakri","Elsadig","Abdelrahim","Magdi","Hashim","Anwar","Ibrahim","Khalid","Elfatih"],fEn:["Fatima","Amna","Salma","Ikhlas","Nafisa","Huda","Sara","Maha","Zeinab","Rihab","Sumaya","Awatif"]},Co={nakheel:{travel:.5,minRep:0},souq:{travel:.75,minRep:0},abraj:{travel:1,minRep:10},wersha:{travel:.75,minRep:20},daffa:{travel:1.25,minRep:30},atraf:{travel:1.5,minRep:0}},la={cool:{months:[11,12,1,2],temp:.9,humid:.2,rain:0,dust:.08,demand:1},hot:{months:[3,4],temp:1.25,humid:.15,rain:0,dust:.18,demand:.9},prerain:{months:[5,6],temp:1.4,humid:.35,rain:.08,dust:.3,demand:1},rainy:{months:[7,8,9,10],temp:1.05,humid:.75,rain:.4,dust:.1,demand:1.25}},ih={powercut:{p:.1},watercut:{p:.08},discount:{p:.08},referral:{p:.08},puncture:{p:.05,needs:"tuktuk"}},Nd=["nochem","savewater","gentle","stainfree","dryfast","tidy"],Ls={fibre:{tree:"craft",cost:1},diagnosis:{tree:"craft",cost:1},acidrinse:{tree:"craft",cost:2},haggle:{tree:"business",cost:1},marketing:{tree:"business",cost:2},suppliers:{tree:"business",cost:1},upkeep:{tree:"ops",cost:1},drying:{tree:"ops",cost:2}},Ud={buy:.35,sell:1},Fd=9e3,Ds={nameAr:"\u0646\u0633\u064A\u062C \u0627\u0644\u062E\u0631\u0637\u0648\u0645",nameEn:"Khartoum Weave",icon:0,palette:0,sign:0},Ns=[["#1c2452","#f1e3c6","#1fa6a0","#c47a3d"],["#5a1622","#f6e7cf","#d4a23a","#1d3b4f"],["#0f3d3a","#f3ecd9","#e08a2c","#7b2d26"],["#2b2b2b","#f4efe6","#c9a24b","#3d6b8c"]];var Th={};D0(Th,{CHEM_IDS:()=>ni,SAVE_KEY:()=>ah,SAVE_VERSION:()=>rh,acceptOffer:()=>Sh,bookPayment:()=>da,buyChem:()=>ph,buyItem:()=>Do,buyUsedRug:()=>bh,canAfford:()=>F0,chemAvailable:()=>Us,dateOf:()=>Vi,endDay:()=>fh,env:()=>lh,genJob:()=>Od,genSpec:()=>hh,has:()=>Fn,hijri:()=>ua,hire:()=>xh,joinSandouq:()=>_h,learnSkill:()=>yh,listRug:()=>No,load:()=>Eh,migrate:()=>Bd,negotiate:()=>Io,newGame:()=>ha,occasion:()=>cr,parTime:()=>Po,rank:()=>lr,rebrand:()=>Mh,rentPremises:()=>gh,rugValue:()=>uh,save:()=>wh,seasonOf:()=>ls,serviceMachine:()=>mh,settleJob:()=>dh,skill:()=>zn,startDay:()=>ch,suggestedPrice:()=>hr,supplyPrice:()=>Lo,toggleInsurance:()=>vh,totalRep:()=>Gi,travelHours:()=>ca,tx:()=>hn});function In(n){let e=n>>>0,t=()=>{e=e+1831565813>>>0;let i=e;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return t.int=i=>Math.floor(t()*i),t.pick=i=>i[Math.floor(t()*i.length)],t.range=(i,s)=>i+t()*(s-i),t.chance=i=>t()<i,t.weighted=(i,s)=>{let r=0;for(let o of i)r+=s(o);let a=t()*r;for(let o of i)if(a-=s(o),a<=0)return o;return i[i.length-1]},t}var Wt=(n,e=0,t=1)=>n<e?e:n>t?t:n;var rh=3,ah="rugempire.save.v1",N0=864e5,U0=Date.UTC(2027,0,1);function ha(n=Date.now()&2147483647){let e={v:rh,seed:n,rngState:n,cash:0,ledger:[],day:1,hour:gt.dayStart,rep:{household:0,premium:0,commercial:0,community:0},xp:0,level:0,sp:0,skills:{},tools:{beater:1,bucket:1,chem:1,brush:1,squeegee:1,comb:1},gear:{},stock:{shampoo:1e3,alkaline:300},machine:{cond:1},premises:"home",rentDue:0,missedRent:0,insured:!1,staff:{},brand:{...Ds},orders:[],jobNo:0,rugs:[],market:[],offers:[],sandouq:null,today:{events:[],weather:"clear"},news:[],stats:{jobs:0,perfect:0,earned:0,damaged:0,sold:0,water:0,bestScore:0},ach:{},tutorial:0};return hn(e,"start",gt.startCash,"capital"),ch(e,!0),e}function hn(n,e,t,i=""){if(!Number.isInteger(t))throw new Error("SDG amounts must be integers");return n.cash+t<0?!1:(n.cash+=t,n.ledger.push({d:n.day,t:e,a:t,b:n.cash,r:i}),n.ledger.length>300&&n.ledger.splice(0,n.ledger.length-300),t>0&&e!=="start"&&e!=="sandouq"&&(n.stats.earned+=t),!0)}var F0=(n,e)=>n.cash>=e;function oh(n){let e=In(n.rngState);return n.rngState=n.rngState*1664525+1013904223>>>0,e}var Gi=n=>Math.max(0,n.rep.household+n.rep.premium+n.rep.commercial+n.rep.community);function lr(n){let e=Gi(n),t=0;for(let i=0;i<aa.length;i++)e>=aa[i]&&(t=i);return t}var Fn=(n,e)=>!!(n.tools[e]||n.gear[e]),zn=(n,e)=>!!n.skills[e];function Vi(n){return new Date(U0+(n-1)*gt.calendarStep*N0)}var sh;function ua(n){try{sh||(sh=new Intl.DateTimeFormat("en-u-ca-islamic-umalqura",{month:"numeric",day:"numeric",year:"numeric",timeZone:"UTC"}));let e={};for(let t of sh.formatToParts(n))e[t.type]=parseInt(t.value,10);if(e.month)return{y:e.year,m:e.month,d:e.day}}catch{}return{y:1448,m:1,d:1}}function ls(n){let e=Vi(n).getUTCMonth()+1;for(let t in la)if(la[t].months.includes(e))return t;return"cool"}function cr(n){let e=ua(Vi(n));return e.m===9&&e.d>=15?"preEid":e.m===9?"ramadan":e.m===10&&e.d<=3?"eid":e.m===12&&e.d<=9?"preAdha":e.m===12&&e.d<=13?"eid":null}function lh(n){let e=la[ls(n.day)],t=n.today.weather;return{season:ls(n.day),weather:t,temp:e.temp*(t==="rain"?.85:1),humid:t==="rain"?.9:e.humid,indoor:gt.premises[n.premises].indoor,power:!n.today.events.includes("powercut")||Fn(n,"generator"),water:!n.today.events.includes("watercut")||Fn(n,"tank")}}function ch(n,e=!1){let t=oh(n),i=la[ls(n.day)];if(n.hour=gt.dayStart,n.today={events:[],weather:t.chance(i.rain)?"rain":t.chance(i.dust)?"dust":"clear"},!e)for(let o in ih){let l=ih[o];(!l.needs||Fn(n,l.needs))&&t.chance(l.p)&&n.today.events.push(o)}let s=cr(n.day),r=i.demand*(s==="preEid"||s==="preAdha"?1.7:s==="ramadan"?.8:1)*(n.today.events.includes("referral")?1.5:1);n.orders=n.orders.filter(o=>(o.expires-=1)>0);let a=Math.round((gt.premises[n.premises].jobsPerDay+(zn(n,"marketing")?1:0))*r*Wt(.85+Gi(n)/150,.5,1.3));e&&(a=2);for(let o=0;o<a&&n.orders.length<7;o++)n.orders.push(Od(n,t,e&&o===0));if(n.market=[],n.premises!=="home")for(let o=0;o<2+(s?1:0);o++)n.market.push(O0(n,t));n.offers=[];for(let o of n.rugs)if(o.status==="for-sale"){let l=hr(n,o),c=o.price/l,h=(gt.premises[n.premises].showroom?.6:.35)*(s?1.4:1);if(!t.chance(h))continue;c<=.9||t.chance(Wt(1.5-c))?n.offers.push({rugId:o.id,price:o.price,buyer:t.int(12),g:t.chance(.5)?"m":"f"}):c<1.6&&n.offers.push({rugId:o.id,price:Math.round(Math.min(o.price,l)*t.range(.8,.95)/500)*500,buyer:t.int(12),g:t.chance(.5)?"m":"f",haggle:!0})}}function hh(n,e={}){let t=e.size||n.pick(Object.keys(oa)),i=oa[t],s=e.material||n.pick(Object.keys(ki)),r=e.stains??n.weighted([0,1,2,3],l=>[2,4,3,1][l]),a=[];for(let l=0;l<r;l++)a.push({type:n.weighted(zi,c=>c==="tea"||c==="grease"?3:c==="old"||c==="henna"?1:2),u:n.range(.15,.85),v:n.range(.12,.88),r:n.range(.14,.28),sev:n.range(.55,1)});let o={handwoven:.5,wool:.3,cotton:.25}[s]??.03;return{seed:n.int(1e9),sizeKey:t,w:i.w,h:i.h,material:s,pattern:e.pattern||(t==="prayer"?"prayer":n.pick(Dd)),dust:n.range(.25,.9),soil:n.range(.3,.85),deep:n.range(.15,.7),stains:a,unstable:n.chance(o)}}function Od(n,e,t=!1){let i=Gi(n),s=t?"budget":e.weighted(Object.keys(Hi).filter(v=>Hi[v].minRep<=i),v=>Hi[v].weight),r=Hi[s],a=hh(e,t?{size:"small",material:"polypropylene",stains:1}:{size:e.pick(r.sizes),material:e.pick(r.mats)});t&&(a.unstable=!1,a.stains[0].type="tea");let o=ki[a.material],l=oa[a.sizeKey].cls,c=cr(n.day),h=!t&&e.chance((r.rush||.15)+(c==="preEid"||c==="preAdha"?.35:0)),u=gt.jobBase[l]+(o.delicate?gt.delicateFee:0)+a.stains.length*800;u=Math.round(u*r.budget*(h?1+gt.rushPct/100:1)/500)*500;let f=[];if(!t){let v=Nd.filter(m=>(m!=="stainfree"||a.stains.length)&&(m!=="dryfast"||h));if(o.delicate&&e.chance(.6)&&f.push("gentle"),e.chance(.55)){let m=e.pick(v);f.includes(m)||f.push(m)}}let p=a.w*a.h,d=Object.keys(Co).filter(v=>Co[v].minRep<=i);return{id:++n.jobNo,arch:s,g:e.chance(.5)?"m":"f",name:e.int(12),district:t?"nakheel":e.pick(d),spec:a,rush:h,fair:u,maxBudget:Math.round(u*e.range(1.05,1.35)/500)*500,requests:f,deadline:h?8:30,expires:h?1:3,par:Po(a),waterBudget:Math.round(p*9),value:uh(a),price:0,inspected:!1,tested:!1}}function Po(n){return Math.round(n.w*n.h*60+n.stains.length*15+40)}function uh(n){return Math.round(n.w*n.h*Fd*ki[n.material].value/500)*500}function Io(n,e,t,i=!1){let s=Hi[e.arch],r=In(e.id*7919+t+(i?13:0));if(t<=e.maxBudget)return{result:"accept",price:t};let a=t/e.maxBudget-1;if(i){let o=Wt(s.patience*.6+Gi(n)/200-a*2.2);return r.chance(o)?{result:"accept",price:t}:{result:"leave"}}return a>.15&&r.chance(Math.min(.85,a*(1.6-s.patience)))?{result:"leave"}:{result:"counter",price:Math.round(e.fair*.95/500)*500}}function ca(n,e){if(e.own||n.premises!=="home"&&!Fn(n,"tuktuk"))return 0;let t=Fn(n,"tuktuk")?.35:Fn(n,"trolley")?.8:1;return Math.round(Co[e.district].travel*2*t*(n.today.events.includes("puncture")?2:1)*4)/4}function dh(n,e,t,i,s,r){let a=Hi[e.arch];for(let u in r.chemMl)n.stock[u]=Math.max(0,Math.round((n.stock[u]||0)-r.chemMl[u]));n.stats.water+=Math.round(r.waterL),r.machine&&(n.machine.cond=Math.max(0,n.machine.cond-(zn(n,"upkeep")?.012:.025))),n.hour+=ca(n,e)+Math.max(.75,i/100),Fn(n,"tuktuk")&&ca(n,e)>0&&hn(n,"fuel",-Math.min(n.cash,gt.fuelPerTrip),"#"+e.id),r.electric&&hn(n,"power",-Math.min(n.cash,gt.electricityPerJob),"#"+e.id);let o=0,l=0,c=0;if(e.own){let u=n.rugs.find(f=>f.id===e.rugId);u&&(u.clean=!0,u.score=t.total,u.stars=t.stars,u.status="gallery",u.damaged=t.damaged)}else{let u=t.damaged?0:t.total>=70?100:t.total>=55?60:30;o=Math.round(e.price*u/100/500)*500,t.total>=85&&(c=Math.round(e.price*(t.total>=95?.15:.08)/500)*500),t.damaged&&(l=Math.round(e.value*.5*(n.insured?.3:1)/500)*500,n.stats.damaged++);let f=Wt((t.total-a.expect)/(t.total<a.expect?5:8),-5,3.5)-(t.damaged?3:0)+(t.total>=70?.3:0);n.rep[a.track]=Math.max(-5,n.rep[a.track]+f)}n.stats.jobs++,t.total>=95&&n.stats.perfect++,n.stats.bestScore=Math.max(n.stats.bestScore,t.total),n.xp+=t.total;let h=!1;for(;n.xp>=150*(n.level+1);)n.xp-=150*(n.level+1),n.level++,n.sp++,h=!0;return n.orders=n.orders.filter(u=>u.id!==e.id),{pay:o,tip:c,claim:l,leveled:h,dryHours:s}}function da(n,e,t){t.pay+t.tip>0&&hn(n,"job",t.pay+t.tip,"#"+e.id),t.claim>0&&hn(n,"claim",-Math.min(n.cash,t.claim),"#"+e.id)}function fh(n){let e={wages:0,staffIncome:0,rent:0,evicted:!1,sandouq:0,payout:0,insurance:0},t=oh(n);for(let i of["helper","cleaner"])if(n.staff[i]){let s=gt[i+"Wage"];if(hn(n,"wage",-s,i)){e.wages+=s;let r=n.staff[i],a=Wt(r.skill+t.range(-8,8),40,96),o=Math.round(gt.jobBase[i==="helper"?"S":"M"]*(a>=70?1:.7)/500)*500;hn(n,"staffjob",o,i),e.staffIncome+=o,n.rep.household=Math.max(-5,n.rep.household+(a-72)/40),r.skill=Math.min(92,r.skill+.4)}else delete n.staff[i],e.quit=i}if(n.day++,n.premises!=="home"&&n.day>=n.rentDue){let i=gt.premises[n.premises];if(hn(n,"rent",-i.rent,n.premises))e.rent=i.rent,n.missedRent=0;else if(++n.missedRent>=2){n.premises="home",n.staff={},n.missedRent=0,e.evicted=!0;for(let s of n.rugs)s.status==="for-sale"&&(s.status="gallery")}else e.rentMissed=!0;if(n.rentDue=n.day+gt.rentEveryDays,n.insured&&(hn(n,"insurance",-gt.insurance,"")?e.insurance=gt.insurance:n.insured=!1),n.sandouq&&n.sandouq.paid<n.sandouq.members){let s=n.sandouq;hn(n,"sandouq",-s.share,"share "+(s.paid+1))?(s.paid++,e.sandouq=s.share):s.missed=(s.missed||0)+1,s.paid===s.turn&&!s.received&&(hn(n,"sandouq",s.share*s.members,"payout"),s.received=!0,e.payout=s.share*s.members),s.paid>=s.members&&(n.sandouq=null)}}return ch(n),e}function Lo(n,e){return Math.round(yn[e].price*(zn(n,"suppliers")?.85:1)*(n.today.events.includes("discount")?.75:1)/50)*50}function Us(n,e){return n.level>=yn[e].unlock&&(e!=="acid"||zn(n,"acidrinse"))}function ph(n,e){return!Us(n,e)||!hn(n,"supplies",-Lo(n,e),e)?!1:(n.stock[e]=(n.stock[e]||0)+Ld,!0)}function Do(n,e){let t=kn[e]||ra[e];return!t||Fn(n,e)||!hn(n,"equipment",-t.price,e)?!1:(kn[e]?n.tools[e]=1:n.gear[e]=1,!0)}function mh(n){return hn(n,"service",-gt.machineService,"rotary")?(n.machine.cond=1,!0):!1}function gh(n,e){let t=gt.premises[e];return!t||e===n.premises||Gi(n)<(t.needRep||0)||!hn(n,"deposit",-(t.deposit+t.rent),e)?!1:(n.premises=e,n.rentDue=n.day+gt.rentEveryDays,n.missedRent=0,!0)}function xh(n,e){return n.staff[e]||!gt.premises[n.premises].racks||!hn(n,"hire",-gt[e+"Hire"],e)?!1:(n.staff[e]={skill:e==="helper"?62:76},!0)}function yh(n,e){let t=Ls[e];return!t||n.skills[e]||n.sp<t.cost?!1:(n.sp-=t.cost,n.skills[e]=1,!0)}function _h(n,e=5e4){if(n.sandouq||n.premises==="home")return!1;let t=oh(n);return n.sandouq={share:e,members:6,paid:0,turn:2+t.int(3),received:!1},!0}function vh(n){return n.insured=!n.insured,n.insured}function Mh(n,e,t=!1){return!t&&!hn(n,"brand",-gt.rebrandFee,"rebrand")?!1:(n.brand={...n.brand,...e},!0)}function O0(n,e){let t=hh(e);t.dust=Math.max(t.dust,.6),t.soil=Math.max(t.soil,.55);let i=uh(t);return{id:"u"+n.day+"-"+e.int(1e6),spec:t,value:i,cost:Math.round(i*Ud.buy*e.range(.8,1.2)/500)*500}}function bh(n,e){let t=n.market.findIndex(s=>s.id===e);if(t<0)return!1;let i=n.market[t];return hn(n,"stock",-i.cost,i.id)?(n.market.splice(t,1),n.rugs.push({id:i.id,spec:i.spec,value:i.value,cost:i.cost,clean:!1,status:"stock",ownership:"owned",day:n.day}),!0):!1}function hr(n,e){let t=cr(n.day),i=e.damaged?.4:.55+(e.score||0)/100*.65;return Math.round(e.value*i*(t==="preEid"||t==="preAdha"?1.2:1)/500)*500}function No(n,e,t){let i=n.rugs.find(s=>s.id===e);return!i||!i.clean||i.ownership!=="owned"||i.status==="sold"||!Number.isInteger(t)||t<=0?!1:(i.status="for-sale",i.price=t,!0)}function Sh(n,e){let t=n.offers[e];if(!t)return!1;let i=n.rugs.find(s=>s.id===t.rugId);return!i||i.status!=="for-sale"?!1:(hn(n,"sale",t.price,i.id),i.status="sold",i.soldFor=t.price,n.stats.sold++,n.offers=n.offers.filter(s=>s.rugId!==t.rugId),n.rep.premium+=.3,!0)}function wh(n,e){try{return e.setItem(ah,JSON.stringify(n)),!0}catch{return!1}}function Eh(n){let e;try{e=n.getItem(ah)}catch{return null}if(!e)return null;try{return Bd(JSON.parse(e))}catch{return null}}function Bd(n){if(!n||typeof n!="object"||!Number.isInteger(n.cash)||!Array.isArray(n.ledger))return null;let e=ha(n.seed||1);for(let t in e)n[t]===void 0&&(n[t]=e[t]);for(let t in e.stats)n.stats[t]===void 0&&(n.stats[t]=e.stats[t]);for(let t in e.rep)typeof n.rep[t]!="number"&&(n.rep[t]=0);return n.v=rh,n}var pi=28,B0=["dust","soil","deep","stain","setf","wet","soap","foam","slurry","stress","bleed","heat","dwell","pass","napX","napY"];function kd(n,e,t){let i=new Float32Array(e*t);for(let s=0;s<i.length;s++)i[s]=n();return(s,r)=>{let a=s*(e-1),o=r*(t-1),l=Math.floor(a),c=Math.floor(o),h=Math.min(e-1,l+1),u=Math.min(t-1,c+1),f=a-l,p=o-c,d=i[c*e+l],v=i[c*e+h],m=i[u*e+l],g=i[u*e+h];return(d+(v-d)*f)*(1-p)+(m+(g-m)*f)*p}}function fa(n){let e=Math.max(8,Math.round(n.w*pi)),t=Math.max(8,Math.round(n.h*pi)),i=e*t,s={spec:n,W:e,H:t,n:i,mat:ki[n.material],time:0,shrink:0,diffuseT:0,stainType:new Uint8Array(i),chem:new Uint8Array(i),stats:{waterL:0,spillL:0,drainL:0,chemMl:{},strokes:0,hot:!1,harshChem:!1},drain:[]};for(let c of B0)s[c]=new Float32Array(i);let r=In(n.seed),a=kd(r,6,8),o=kd(r,14,18),l=r();for(let c=0;c<t;c++)for(let h=0;h<e;h++){let u=c*e+h,f=h/(e-1),p=c/(t-1),d=a(f,p)*.65+o(f,p)*.35,v=Math.exp(-Math.pow((f-.25-l*.5)*3,2));s.dust[u]=Wt(n.dust*(.55+d*.9)),s.soil[u]=Wt(n.soil*(.3+d*.6+v*.6)),s.deep[u]=Wt(n.deep*s.mat.deep*(.3+v*.7+d*.3));let m=r()*6.283;s.napX[u]=Math.cos(m)*.6,s.napY[u]=Math.sin(m)*.6}for(let c of n.stains||[]){let h=zi.indexOf(c.type)+1,u=3+Math.floor(r()*3);for(let f=0;f<u;f++){let p=(c.u+(r()-.5)*c.r*.9/n.w)*(e-1),d=(c.v+(r()-.5)*c.r*.9/n.h)*(t-1),v=c.r*pi*(.45+r()*.55);cs(s,p,d,v,(m,g)=>{let y=c.sev*Math.min(1,g*2.2);y>s.stain[m]&&(s.stain[m]=y,s.stainType[m]=h)})}}return s.initial=Wi(s),s}function cs(n,e,t,i,s){let r=Math.max(0,Math.floor(e-i)),a=Math.min(n.W-1,Math.ceil(e+i)),o=Math.max(0,Math.floor(t-i)),l=Math.min(n.H-1,Math.ceil(t+i)),c=i*i;for(let h=o;h<=l;h++)for(let u=r;u<=a;u++){let f=(u-e)*(u-e)+(h-t)*(h-t);f<c&&s(h*n.W+u,1-f/c,u,h)}}function Rh(n,e){let t={};for(let i=0;i<n.n;i+=3)n.soap[i]>.15&&n.chem[i]&&(t[n.chem[i]]=(t[n.chem[i]]||0)+1);for(let[i,s]of Id){let r=i===e?s:s===e?i:null;if(r&&(t[ni.indexOf(r)+1]||0)>n.n/3*.02)return r}return null}function Uo(n,e,t,i,s,r={}){let a=t*pi,o=i*pi,l=e.radius*pi,c=n.mat,h=n.stats,u=r.pressure??.6,f=r.dx||0,p=r.dy||0,d=Math.hypot(f,p);d>1e-6&&(f/=d,p/=d);let v=Wt((Math.min(a+l,n.W)-Math.max(a-l,0))/(2*l))*Wt((Math.min(o+l,n.H)-Math.max(o-l,0))/(2*l));if(h.strokes+=s,e.kind==="dry")cs(n,a,o,l,(m,g)=>{let y=n.wet[m]<.15?1:.08;n.dust[m]=Math.max(0,n.dust[m]-e.power*g*s*2.6*y),n.pass[m]+=g*s*.3});else if(e.kind==="spray"){let m=r.temp||0;h.waterL+=e.flow*s,h.spillL+=e.flow*s*(1-v),m===2&&(h.hot=!0),cs(n,a,o,l,(g,y)=>{let b=e.rate*y*s;if(n.wet[g]=Math.min(1.5,n.wet[g]+b),n.dust[g]>.001){let C=Math.min(n.dust[g],b*4);n.dust[g]-=C,n.soil[g]=Math.min(1,n.soil[g]+C*.9)}let M=1-Math.min(.9,b*1.3);if(n.soap[g]*=M,n.slurry[g]*=M,n.foam[g]*=1-Math.min(.9,b*1.2),e.wash){let C=Math.min(n.soil[g],e.wash*y*s*c.release);n.soil[g]-=C,n.slurry[g]=Math.min(1,n.slurry[g]+C);let T=e.wash*1.5-c.tolerance;T>0&&(n.stress[g]=Math.min(1,n.stress[g]+T*y*s*.35))}m&&(n.heat[g]=Math.max(n.heat[g],m===2?1:.5))})}else if(e.kind==="chem"){let m=ni.indexOf(r.chem)+1;if(!m)return;let g=yn[r.chem];h.chemMl[r.chem]=(h.chemMl[r.chem]||0)+e.mlps*s,g.ph>9&&(h.harshChem=!0),cs(n,a,o,l,(y,b)=>{n.chem[y]!==m&&(n.chem[y]=m,n.dwell[y]=0,n.soap[y]*=.5),n.soap[y]=Math.min(1,n.soap[y]+e.rate*b*s),n.wet[y]=Math.min(1.5,n.wet[y]+.12*b*s)})}else if(e.kind==="agitate"){let m=r.fast?1.3:1,g=e.harsh*(r.fast?1.2:1)*(.4+u*.6),y=0;if(cs(n,a,o,l,(b,M,C,T)=>{let _=Math.min(1,n.wet[b]*2),E=Math.min(1,n.soap[b]*1.6),U=n.chem[b]?yn[ni[n.chem[b]-1]]:null,D=e.power*m*(.35+u*.9)*M*s,k=Math.min(n.soil[b],D*(.015+.985*_*(.2+.8*E*(U?U.soil:0)))*c.release*3.4);n.soil[b]-=k;let R=Math.min(n.deep[b],D*e.deep*_*E*(U?U.soil:0)*1.6);n.deep[b]-=R;let L=0;if(n.stain[b]>n.setf[b]&&U&&n.stainType[b]){let H=zi[n.stainType[b]-1],O=sa[H],z=Wt(n.dwell[b]/U.dwellOpt,.2,1),te=O.warmHelps&&n.heat[b]>.3?1.4:1;L=Math.min(n.stain[b]-n.setf[b],D*U.compat[H]*z*_*E*te*6),n.stain[b]-=L}n.slurry[b]=Math.min(1,n.slurry[b]+(k+R+L)*.6),U&&(n.foam[b]=Math.min(1,n.foam[b]+D*E*_*U.foam*5)),n.dust[b]>0&&_<.15&&(n.dust[b]=Math.max(0,n.dust[b]-D*.15));let A=g-c.tolerance*(_>.25?1:.6);if(A>0&&(n.stress[b]=Math.min(1,n.stress[b]+A*M*s*1.2)),n.pass[b]+=M*s,e.machine&&M<.25&&n.foam[b]>.2&&(y+=n.foam[b]*s),e.machine){let H=C-a,O=T-o,z=Math.hypot(H,O)||1;n.napX[b]+=(-O/z-n.napX[b])*Math.min(1,M*s*6),n.napY[b]+=(H/z-n.napY[b])*Math.min(1,M*s*6)}else d>1e-6&&(n.napX[b]+=(f-n.napX[b])*Math.min(1,M*s*8),n.napY[b]+=(p-n.napY[b])*Math.min(1,M*s*8))}),y>0){let b=Math.min(.5,y/(l*l)*2);cs(n,a,o,l*1.45,(M,C)=>{C<.52&&(n.foam[M]=Math.min(1,n.foam[M]+b*(.52-C)))})}}else if(e.kind==="extract"){let m=e.push&&d>1e-6?e.push:0,g=0,y=0,b=0;if(cs(n,a,o,l,(M,C,T,_)=>{if(m&&(T-a)*f+(_-o)*p>l*.55)return;let E=n.wet[M];if(E<=e.floor){Ah(n,M,f,p,C,s,d);return}let U=Math.max(e.floor,E-e.rate*(.5+u*.7)*C*s),D=(E-U)/E;g+=E-U,y+=n.slurry[M]*D,b+=n.foam[M]*Math.min(1,D*2.5),n.wet[M]=U,n.slurry[M]*=1-D,n.soap[M]*=1-D*.85,n.foam[M]*=1-Math.min(1,D*2.5),n.bleed[M]<.3&&(n.bleed[M]*=1-D*.6),Ah(n,M,f,p,C,s,d)}),m&&g>0){let M=a+f*(l+1.5),C=o+p*(l+1.5),T=Math.max(1,Math.round(l*1.6)),_=0;for(let E=-T;E<=T;E++){let U=Math.round(M-p*E*l/T),D=Math.round(C+f*E*l/T),k=1/(2*T+1);if(U<0||D<0||U>=n.W||D>=n.H){_+=k;continue}let R=D*n.W+U;n.wet[R]=Math.min(1.5,n.wet[R]+g*m*k),n.slurry[R]=Math.min(1,n.slurry[R]+y*m*k),n.foam[R]=Math.min(1,n.foam[R]+b*.5*k)}if(_>0){let E=g*m*_*.02;n.stats.drainL+=E,n.drain.push([M/pi,C/pi,E,Math.min(1,y/Math.max(1e-6,g)*2)])}}}else e.kind==="groom"&&cs(n,a,o,l,(m,g)=>Ah(n,m,f,p,g*1.5,s,d))}function Ah(n,e,t,i,s,r,a){if(a<1e-6)return;let o=Math.min(1,s*r*9);n.napX[e]+=(t-n.napX[e])*o,n.napY[e]+=(i-n.napY[e])*o}function Fo(n,e){let t=n.mat,i=n.spec.unstable;n.time+=e;let s=Math.exp(-e*.12),r=Math.exp(-e/25),a=0;for(let o=0;o<n.n;o++){n.foam[o]*=s,n.heat[o]*=r;let l=n.wet[o];if(l>.1&&n.soap[o]>.05&&n.chem[o]){n.dwell[o]+=e;let c=yn[ni[n.chem[o]-1]];if(n.dwell[o]>c.dwellMax&&(n.stress[o]=Math.min(1,n.stress[o]+e*.0025*n.soap[o]*(c.ph>8?1.5:1))),c.ph>t.maxPH){let h=(c.ph-t.maxPH)*n.soap[o];n.stress[o]=Math.min(1,n.stress[o]+h*e*.004),n.bleed[o]=Math.min(1,n.bleed[o]+h*(1-t.fast)*e*(i?.03:.008))}c.rinseAid&&n.bleed[o]<.5&&(n.bleed[o]=Math.max(0,n.bleed[o]-e*.01))}n.heat[o]>.7&&l>.2?(a++,n.stainType[o]&&sa[zi[n.stainType[o]-1]].heatSets&&(n.setf[o]=Math.min(n.stain[o],n.setf[o]+e*.25*n.stain[o])),n.bleed[o]=Math.min(1,n.bleed[o]+(1-t.fast)*e*(i?.05:.006))):i&&l>.6&&(n.bleed[o]=Math.min(1,n.bleed[o]+(1-t.fast)*e*.0012))}t.shrink&&a&&(n.shrink=Math.min(1,n.shrink+t.shrink*(a/n.n)*e*.03)),n.diffuseT+=e,n.diffuseT>.3&&(n.diffuseT=0,zd(n,n.bleed,.18,.2))}function zd(n,e,t,i){let{W:s,H:r,wet:a}=n;for(let o=1;o<r-1;o++)for(let l=1;l<s-1;l++){let c=o*s+l;if(a[c]<i)continue;let h=Math.max(e[c-1],e[c+1],e[c-s],e[c+s]);h>e[c]&&(e[c]+=(h-e[c])*t*.5)}}function Ch(n,e){let t=Wi(n),i={sun:1.7,shade:1,fans:2.3,rack:1.5}[e.method]||1,s=e.temp*(1-e.humid*.65);return Math.max(.5,t.wet*n.mat.absorb*16/(i*s*n.mat.dry))}function Ph(n,e,t,i){let s=1/(i-t),{W:r,H:a}=n,o=e.hours??Ch(n,e);for(let l=0;l<a;l++)for(let c=0;c<r;c++){let h=l*r+c,u=Math.min(c,l,r-1-c,a-1-l)<3?1.6:1,f=n.wet[h],p=Math.max(0,f*(1-Math.min(1,s*u))),d=f-p,v=Math.min(n.deep[h],n.deep[h]*d*.75);n.deep[h]-=v,n.soil[h]=Math.min(1,n.soil[h]+v*.9);let m=n.slurry[h]*Math.min(1,s);n.slurry[h]-=m,n.soil[h]=Math.min(1,n.soil[h]+m*.75),n.foam[h]*=.5,n.spec.unstable&&f>.5&&o>8&&(n.bleed[h]=Math.min(1,n.bleed[h]+(1-n.mat.fast)*.02)),n.wet[h]=p}if(e.method==="sun"&&n.mat.fast<.5&&o>6&&(n.fade=Math.min(1,(n.fade||0)+.25/i)),e.dust&&t===i-1)for(let l=0;l<n.n;l++)n.dust[l]=Math.min(1,n.dust[l]+e.dust*.6);zd(n,n.bleed,.2,.3)}function Wi(n){let e={dust:0,soil:0,deep:0,stain:0,wet:0,soap:0,slurry:0,stress:0,bleed:0,foam:0,maxStress:0,dirt:0,edgeDirt:0,napX:0,napY:0,stainCells:0},{W:t,H:i,n:s}=n,r=0,a=4,o=6,l=new Float32Array(a*o),c=new Float32Array(a*o);for(let u=0;u<i;u++)for(let f=0;f<t;f++){let p=u*t+f;e.dust+=n.dust[p],e.soil+=n.soil[p],e.deep+=n.deep[p],e.stain+=n.stain[p],e.wet+=n.wet[p],e.soap+=n.soap[p],e.slurry+=n.slurry[p],e.stress+=n.stress[p],e.bleed+=n.bleed[p],e.foam+=n.foam[p],e.napX+=n.napX[p],e.napY+=n.napY[p],n.stress[p]>e.maxStress&&(e.maxStress=n.stress[p]),n.stain[p]>.12&&e.stainCells++;let d=Math.min(1,n.dust[p]+n.soil[p]+n.stain[p]*1.2);e.dirt+=d;let v=Math.min(o-1,Math.floor(u/i*o))*a+Math.min(a-1,Math.floor(f/t*a));l[v]+=d,c[v]++,Math.min(f,u,t-1-f,i-1-u)<3&&(e.edgeDirt+=d,r++)}for(let u of["dust","soil","deep","stain","wet","soap","slurry","stress","bleed","foam","dirt","napX","napY"])e[u]/=s;e.edgeDirt/=r||1,e.stainCells/=s;let h=0;for(let u=0;u<l.length;u++)h=Math.max(h,l[u]/(c[u]||1));return e.worstRegion=h,e.nap=Math.hypot(e.napX,e.napY),e.shrink=n.shrink,e.fade=n.fade||0,e}function Ih(n){let e=Wi(n);return Wt(1-e.dirt/Math.max(.02,n.initial.dirt))}function Hd(n,e,t){let i=Wi(n),s=n.initial,r=Wt(i.dirt/Math.max(.02,s.dirt)),a=s.stain>.002?Wt(i.stain/s.stain):0,o=30*Wt(1-r*.8-a*.35)**1.3,l=Wt(i.stress*4+i.maxStress*.35+i.bleed*7+i.shrink*2.5+i.fade*.8),c=20*(1-l),u=15*(1-Wt((i.worstRegion-i.dirt)*3.5+Math.max(0,i.edgeDirt-i.dirt)*2.5))*Wt(1.15-r),f=Wt(10*(1-Wt((e.wet-.3)/.6))-Wt(e.soap*12)*5-Wt(e.slurry*10)*3,0,10),p=n.time/Math.max(1,t.par)-1,d=Wt(10*(1-Wt(p))-(t.late?5:0),0,10),v=10,m=[];for(let C of t.requests||[]){let T=!0;C==="nochem"?T=!n.stats.harshChem:C==="savewater"?T=n.stats.waterL<=t.waterBudget:C==="gentle"?T=i.stress<.01&&!n.stats.hot:C==="stainfree"?T=a<.12:C==="dryfast"?T=!t.late&&e.wet<.45:C==="tidy"&&(T=n.stats.spillL<3),T||(v-=10/t.requests.length,m.push(C))}let g=Wt(5-Wt(n.stats.spillL/12)*4-(1-Wt(i.nap*1.4))*1.5,0,5),y=o+c+u+f+d+v+g;c<8?y=Math.min(y,54):c<14&&(y=Math.min(y,69)),y=Math.round(Wt(y,0,100));let b=y>=95?5:y>=85?4:y>=70?3:y>=55?2:1,M=C=>Math.round(C*10)/10;return{total:y,stars:b,clean:M(o),safety:M(c),coverage:M(u),moisture:M(f),time:M(d),instr:M(Math.max(0,v)),site:M(g),failed:m,remain:r,stainLeft:a,harm:l,damaged:c<8,m:i}}var Ef=0,mu=1,Tf=2;var $s=1,Af=2,kr=3,ws=0,Rn=1,ln=2,Zs=0,zr=1,io=2,gu=3,xu=4,Rf=5;var Js=100,Cf=101,Pf=102,If=103,Lf=104,Df=200,Nf=201,Uf=202,Ff=203,yu=204,_u=205,Of=206,Bf=207,kf=208,zf=209,Hf=210,Gf=211,Vf=212,Wf=213,Xf=214,hl=0,ul=1,dl=2,Tr=3,fl=4,pl=5,ml=6,gl=7,Xl=0,qf=1,Yf=2,Ii=0,vu=1,Mu=2,bu=3,so=4,Su=5,wu=6,Eu=7;var Tu=300,Ks=301,Hr=302,ql=303,Yl=304,ri=1e3,Si=1001,xl=1002,Mn=1003,$f=1004;var ro=1005;var Tn=1006,$l=1007;var es=1008;var Hn=1009,Au=1010,Ru=1011,Gr=1012,Zl=1013,yi=1014,li=1015,_i=1016,Jl=1017,Kl=1018,js=1020,Cu=35902,Pu=35899,Iu=1021,Lu=1022,jn=1023,Ki=1026,ts=1027,jl=1028,Ql=1029,Es=1030,ec=1031;var tc=1033,ao=33776,oo=33777,lo=33778,co=33779,nc=35840,ic=35841,sc=35842,rc=35843,ac=36196,oc=37492,lc=37496,cc=37488,hc=37489,ho=37490,uc=37491,dc=37808,fc=37809,pc=37810,mc=37811,gc=37812,xc=37813,yc=37814,_c=37815,vc=37816,Mc=37817,bc=37818,Sc=37819,wc=37820,Ec=37821,Tc=36492,Ac=36494,Rc=36495,Cc=36283,Pc=36284,uo=36285,Ic=36286;var Ta=2300,yl=2301,ll=2302,tu=2303,nu=2400,iu=2401,su=2402;var Zf=3200;var fo=0,Jf=1,ns="",nn="srgb",Aa="srgb-linear",Ra="linear",Xt="srgb";var cl=7680;var Kf=519,jf=512,Qf=513,ep=514,Du=515,tp=516,np=517,Nu=518,Uu=519,ip=35044;var Fu="300 es",si=2e3,Ar=2001;function k0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function z0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ca(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function sp(){let n=Ca("canvas");return n.style.display="block",n}var Gd={},Rr=null;function Ou(...n){let e="THREE."+n.shift();Rr?Rr("log",e,...n):console.log(e,...n)}function rp(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function tt(...n){n=rp(n);let e="THREE."+n.shift();if(Rr)Rr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function rt(...n){n=rp(n);let e="THREE."+n.shift();if(Rr)Rr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ma(...n){let e=n.join(" ");e in Gd||(Gd[e]=!0,tt(...n))}function ap(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var op={[hl]:hl,[dl]:ml,[fl]:fl,[Tr]:pl,[ul]:ul,[ml]:dl,[gl]:gl,[pl]:Tr},Ei=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vd=1234567,ba=Math.PI/180,zs=180/Math.PI;function Qs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]+"-"+Ln[e&255]+Ln[e>>8&255]+"-"+Ln[e>>16&15|64]+Ln[e>>24&255]+"-"+Ln[t&63|128]+Ln[t>>8&255]+"-"+Ln[t>>16&255]+Ln[t>>24&255]+Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]).toLowerCase()}function wt(n,e,t){return Math.max(e,Math.min(t,n))}function Bu(n,e){return(n%e+e)%e}function H0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function G0(n,e,t){return n!==e?(t-n)/(e-n):0}function Sa(n,e,t){return(1-t)*n+t*e}function V0(n,e,t,i){return Sa(n,e,1-Math.exp(-t*i))}function W0(n,e=1){return e-Math.abs(Bu(n,e*2)-e)}function X0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function q0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Y0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function $0(n,e){return n+Math.random()*(e-n)}function Z0(n){return n*(.5-Math.random())}function J0(n){n!==void 0&&(Vd=n);let e=Vd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function K0(n){return n*ba}function j0(n){return n*zs}function Q0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function em(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function ku(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function tm(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),f=a((e-i)/2),p=r((i-e)/2),d=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*u,l*f,o*c);break;case"YZY":n.set(l*f,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*f,o*h,o*c);break;case"XZX":n.set(o*h,l*d,l*p,o*c);break;case"YXY":n.set(l*p,o*h,l*d,o*c);break;case"ZYZ":n.set(l*d,l*p,o*h,o*c);break;default:tt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function zu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function lp(n,e){if(e.constructor===Float32Array)return n;let t=zu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function cp(n,e){if(e.constructor===Float32Array)return n;let t=zu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Vr={DEG2RAD:ba,RAD2DEG:zs,generateUUID:Qs,clamp:wt,euclideanModulo:Bu,mapLinear:H0,inverseLerp:G0,lerp:Sa,damp:V0,pingpong:W0,smoothstep:X0,smootherstep:q0,randInt:Y0,randFloat:$0,randFloatSpread:Z0,seededRandom:J0,degToRad:K0,radToDeg:j0,isPowerOfTwo:Q0,ceilPowerOfTwo:em,floorPowerOfTwo:ku,setQuaternionFromProperEuler:tm,normalize:cp,denormalize:lp},qu=class qu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(wt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(wt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};qu.prototype.isVector2=!0;var ue=qu,Ti=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[a+0],p=r[a+1],d=r[a+2],v=r[a+3];if(u!==v||l!==f||c!==p||h!==d){let m=l*f+c*p+h*d+u*v;m<0&&(f=-f,p=-p,d=-d,v=-v,m=-m);let g=1-o;if(m<.9995){let y=Math.acos(m),b=Math.sin(y);g=Math.sin(g*y)/b,o=Math.sin(o*y)/b,l=l*g+f*o,c=c*g+p*o,h=h*g+d*o,u=u*g+v*o}else{l=l*g+f*o,c=c*g+p*o,h=h*g+d*o,u=u*g+v*o;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],f=r[a+1],p=r[a+2],d=r[a+3];return e[t]=o*d+h*u+l*p-c*f,e[t+1]=l*d+h*f+c*u-o*p,e[t+2]=c*d+h*p+o*f-l*u,e[t+3]=h*d-o*u-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),f=l(i/2),p=l(s/2),d=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"YXZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"ZXY":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"ZYX":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"YZX":this._x=f*h*u+c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u-f*p*d;break;case"XZY":this._x=f*h*u-c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u+f*p*d;break;default:tt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=i+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Yu=class Yu{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(wt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Lh.copy(this).projectOnVector(e),this.sub(Lh)}reflect(e){return this.sub(Lh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(wt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Yu.prototype.isVector3=!0;var F=Yu,Lh=new F,Wd=new Ti,$u=class $u{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],p=i[5],d=i[8],v=s[0],m=s[3],g=s[6],y=s[1],b=s[4],M=s[7],C=s[2],T=s[5],_=s[8];return r[0]=a*v+o*y+l*C,r[3]=a*m+o*b+l*T,r[6]=a*g+o*M+l*_,r[1]=c*v+h*y+u*C,r[4]=c*m+h*b+u*T,r[7]=c*g+h*M+u*_,r[2]=f*v+p*y+d*C,r[5]=f*m+p*b+d*T,r[8]=f*g+p*M+d*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,p=c*r-a*l,d=t*u+i*f+s*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/d;return e[0]=u*v,e[1]=(s*c-h*i)*v,e[2]=(o*i-s*a)*v,e[3]=f*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=p*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ma("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dh.makeScale(e,t)),this}rotate(e){return Ma("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dh.makeRotation(-e)),this}translate(e,t){return Ma("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};$u.prototype.isMatrix3=!0;var ot=$u,Dh=new ot,Xd=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qd=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nm(){let n={enabled:!0,workingColorSpace:Aa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Xt&&(s.r=Ji(s.r),s.g=Ji(s.g),s.b=Ji(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Xt&&(s.r=Er(s.r),s.g=Er(s.g),s.b=Er(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ns?Ra:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Aa]:{primaries:e,whitePoint:i,transfer:Ra,toXYZ:Xd,fromXYZ:qd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:e,whitePoint:i,transfer:Xt,toXYZ:Xd,fromXYZ:qd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),n}var It=nm();function Ji(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Er(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ur,_l=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ur===void 0&&(ur=Ca("canvas")),ur.width=e.width,ur.height=e.height;let s=ur.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ur}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ca("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ji(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ji(t[i]/255)*255):t[i]=Ji(t[i]);return{data:t,width:e.width,height:e.height}}else return tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},im=0,Cr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=Qs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Nh(s[a].image)):r.push(Nh(s[a]))}else r=Nh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Nh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?_l.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(tt("Texture: Unable to serialize Texture."),{})}var sm=0,Uh=new F,On=class n extends Ei{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Si,s=Si,r=Tn,a=es,o=jn,l=Hn,c=n.DEFAULT_ANISOTROPY,h=ns){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=Qs(),this.name="",this.source=new Cr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Uh).x}get height(){return this.source.getSize(Uh).y}get depth(){return this.source.getSize(Uh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){tt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Tu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ri:e.x=e.x-Math.floor(e.x);break;case Si:e.x=e.x<0?0:1;break;case xl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ri:e.y=e.y-Math.floor(e.y);break;case Si:e.y=e.y<0?0:1;break;case xl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=Tu;On.DEFAULT_ANISOTROPY=1;var Zu=class Zu{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],d=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(d-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(d+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,M=(p+1)/2,C=(g+1)/2,T=(h+f)/4,_=(u+v)/4,E=(d+m)/4;return b>M&&b>C?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=T/i,r=_/i):M>C?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=T/s,r=E/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=_/r,s=E/r),this.set(i,s,r,t),this}let y=Math.sqrt((m-d)*(m-d)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-d)/y,this.y=(u-v)/y,this.z=(f-h)/y,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this.w=wt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this.w=wt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(wt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Zu.prototype.isVector4=!0;var Zt=Zu,vl=class extends Ei{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Zt(0,0,e,t),this.scissorTest=!1,this.viewport=new Zt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new On({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Cr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},$n=class extends vl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Pa=class extends On{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ml=class extends On{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Wl=class Wl{constructor(e,t,i,s,r,a,o,l,c,h,u,f,p,d,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,u,f,p,d,v,m)}set(e,t,i,s,r,a,o,l,c,h,u,f,p,d,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=p,g[7]=d,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Wl().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/dr.setFromMatrixColumn(e,0).length(),r=1/dr.setFromMatrixColumn(e,1).length(),a=1/dr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,p=a*u,d=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+d*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=d+p*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,p=l*u,d=c*h,v=c*u;t[0]=f+v*o,t[4]=d*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-d,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,p=l*u,d=c*h,v=c*u;t[0]=f-v*o,t[4]=-a*u,t[8]=d+p*o,t[1]=p+d*o,t[5]=a*h,t[9]=v-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,p=a*u,d=o*h,v=o*u;t[0]=l*h,t[4]=d*c-p,t[8]=f*c+v,t[1]=l*u,t[5]=v*c+f,t[9]=p*c-d,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,p=a*c,d=o*l,v=o*c;t[0]=l*h,t[4]=v-f*u,t[8]=d*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+d,t[10]=f-v*u}else if(e.order==="XZY"){let f=a*l,p=a*c,d=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+v,t[5]=a*h,t[9]=p*u-d,t[2]=d*u-p,t[6]=o*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rm,e,am)}lookAt(e,t,i){let s=this.elements;return Xn.subVectors(e,t),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),hs.crossVectors(i,Xn),hs.lengthSq()===0&&(Math.abs(i.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),hs.crossVectors(i,Xn)),hs.normalize(),Oo.crossVectors(Xn,hs),s[0]=hs.x,s[4]=Oo.x,s[8]=Xn.x,s[1]=hs.y,s[5]=Oo.y,s[9]=Xn.y,s[2]=hs.z,s[6]=Oo.z,s[10]=Xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],p=i[13],d=i[2],v=i[6],m=i[10],g=i[14],y=i[3],b=i[7],M=i[11],C=i[15],T=s[0],_=s[4],E=s[8],U=s[12],D=s[1],k=s[5],R=s[9],L=s[13],A=s[2],H=s[6],O=s[10],z=s[14],te=s[3],V=s[7],W=s[11],ee=s[15];return r[0]=a*T+o*D+l*A+c*te,r[4]=a*_+o*k+l*H+c*V,r[8]=a*E+o*R+l*O+c*W,r[12]=a*U+o*L+l*z+c*ee,r[1]=h*T+u*D+f*A+p*te,r[5]=h*_+u*k+f*H+p*V,r[9]=h*E+u*R+f*O+p*W,r[13]=h*U+u*L+f*z+p*ee,r[2]=d*T+v*D+m*A+g*te,r[6]=d*_+v*k+m*H+g*V,r[10]=d*E+v*R+m*O+g*W,r[14]=d*U+v*L+m*z+g*ee,r[3]=y*T+b*D+M*A+C*te,r[7]=y*_+b*k+M*H+C*V,r[11]=y*E+b*R+M*O+C*W,r[15]=y*U+b*L+M*z+C*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],p=e[14],d=e[3],v=e[7],m=e[11],g=e[15],y=l*p-c*f,b=o*p-c*u,M=o*f-l*u,C=a*p-c*h,T=a*f-l*h,_=a*u-o*h;return t*(v*y-m*b+g*M)-i*(d*y-m*C+g*T)+s*(d*b-v*C+g*_)-r*(d*M-v*T+m*_)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],p=e[11],d=e[12],v=e[13],m=e[14],g=e[15],y=t*o-i*a,b=t*l-s*a,M=t*c-r*a,C=i*l-s*o,T=i*c-r*o,_=s*c-r*l,E=h*v-u*d,U=h*m-f*d,D=h*g-p*d,k=u*m-f*v,R=u*g-p*v,L=f*g-p*m,A=y*L-b*R+M*k+C*D-T*U+_*E;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/A;return e[0]=(o*L-l*R+c*k)*H,e[1]=(s*R-i*L-r*k)*H,e[2]=(v*_-m*T+g*C)*H,e[3]=(f*T-u*_-p*C)*H,e[4]=(l*D-a*L-c*U)*H,e[5]=(t*L-s*D+r*U)*H,e[6]=(m*M-d*_-g*b)*H,e[7]=(h*_-f*M+p*b)*H,e[8]=(a*R-o*D+c*E)*H,e[9]=(i*D-t*R-r*E)*H,e[10]=(d*T-v*M+g*y)*H,e[11]=(u*M-h*T-p*y)*H,e[12]=(o*U-a*k-l*E)*H,e[13]=(t*k-i*U+s*E)*H,e[14]=(v*b-d*C-m*y)*H,e[15]=(h*C-u*b+f*y)*H,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,p=r*h,d=r*u,v=a*h,m=a*u,g=o*u,y=l*c,b=l*h,M=l*u,C=i.x,T=i.y,_=i.z;return s[0]=(1-(v+g))*C,s[1]=(p+M)*C,s[2]=(d-b)*C,s[3]=0,s[4]=(p-M)*T,s[5]=(1-(f+g))*T,s[6]=(m+y)*T,s[7]=0,s[8]=(d+b)*_,s[9]=(m-y)*_,s[10]=(1-(f+v))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=dr.set(s[0],s[1],s[2]).length(),o=dr.set(s[4],s[5],s[6]).length(),l=dr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),mi.copy(this);let c=1/a,h=1/o,u=1/l;return mi.elements[0]*=c,mi.elements[1]*=c,mi.elements[2]*=c,mi.elements[4]*=h,mi.elements[5]*=h,mi.elements[6]*=h,mi.elements[8]*=u,mi.elements[9]*=u,mi.elements[10]*=u,t.setFromRotationMatrix(mi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=si,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),p=(i+s)/(i-s),d,v;if(l)d=r/(a-r),v=a*r/(a-r);else if(o===si)d=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Ar)d=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=si,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),f=-(t+e)/(t-e),p=-(i+s)/(i-s),d,v;if(l)d=1/(a-r),v=a/(a-r);else if(o===si)d=-2/(a-r),v=-(a+r)/(a-r);else if(o===Ar)d=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Wl.prototype.isMatrix4=!0;var qt=Wl,dr=new F,mi=new qt,rm=new F(0,0,0),am=new F(1,1,1),hs=new F,Oo=new F,Xn=new F,Yd=new qt,$d=new Ti,Ai=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-wt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(wt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-wt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(wt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Yd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $d.setFromEuler(this),this.setFromQuaternion($d,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ai.DEFAULT_ORDER="XYZ";var Pr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},om=0,Zd=new F,fr=new Ti,Xi=new qt,Bo=new F,pa=new F,lm=new F,cm=new Ti,Jd=new F(1,0,0),Kd=new F(0,1,0),jd=new F(0,0,1),Qd={type:"added"},hm={type:"removed"},pr={type:"childadded",child:null},Fh={type:"childremoved",child:null},Jt=class n extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=Qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new F,t=new Ai,i=new Ti,s=new F(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qt},normalMatrix:{value:new ot}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fr.setFromAxisAngle(e,t),this.quaternion.multiply(fr),this}rotateOnWorldAxis(e,t){return fr.setFromAxisAngle(e,t),this.quaternion.premultiply(fr),this}rotateX(e){return this.rotateOnAxis(Jd,e)}rotateY(e){return this.rotateOnAxis(Kd,e)}rotateZ(e){return this.rotateOnAxis(jd,e)}translateOnAxis(e,t){return Zd.copy(e).applyQuaternion(this.quaternion),this.position.add(Zd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Jd,e)}translateY(e){return this.translateOnAxis(Kd,e)}translateZ(e){return this.translateOnAxis(jd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Bo.copy(e):Bo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),pa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(pa,Bo,this.up):Xi.lookAt(Bo,pa,this.up),this.quaternion.setFromRotationMatrix(Xi),s&&(Xi.extractRotation(s.matrixWorld),fr.setFromRotationMatrix(Xi),this.quaternion.premultiply(fr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qd),pr.child=e,this.dispatchEvent(pr),pr.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(hm),Fh.child=e,this.dispatchEvent(Fh),Fh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qd),pr.child=e,this.dispatchEvent(pr),pr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,e,lm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,cm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),p=a(e.animations),d=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),d.length>0&&(i.nodes=d)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Jt.DEFAULT_UP=new F(0,1,0);Jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ct=class extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},um={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,d=.005;c.inputState.pinching&&f>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(um)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ct;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},hp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},us={h:0,s:0,l:0},ko={h:0,s:0,l:0};function Oh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ze=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,It.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=It.workingColorSpace){return this.r=e,this.g=t,this.b=i,It.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=It.workingColorSpace){if(e=Bu(e,1),t=wt(t,0,1),i=wt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Oh(a,r,e+1/3),this.g=Oh(a,r,e),this.b=Oh(a,r,e-1/3)}return It.colorSpaceToWorking(this,s),this}setStyle(e,t=nn){function i(r){r!==void 0&&parseFloat(r)<1&&tt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:tt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nn){let i=hp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}copyLinearToSRGB(e){return this.r=Er(e.r),this.g=Er(e.g),this.b=Er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nn){return It.workingToColorSpace(Dn.copy(this),e),Math.round(wt(Dn.r*255,0,255))*65536+Math.round(wt(Dn.g*255,0,255))*256+Math.round(wt(Dn.b*255,0,255))}getHexString(e=nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=It.workingColorSpace){It.workingToColorSpace(Dn.copy(this),t);let i=Dn.r,s=Dn.g,r=Dn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=It.workingColorSpace){return It.workingToColorSpace(Dn.copy(this),t),e.r=Dn.r,e.g=Dn.g,e.b=Dn.b,e}getStyle(e=nn){It.workingToColorSpace(Dn.copy(this),e);let t=Dn.r,i=Dn.g,s=Dn.b;return e!==nn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(us),this.setHSL(us.h+e,us.s+t,us.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(us),e.getHSL(ko);let i=Sa(us.h,ko.h,t),s=Sa(us.s,ko.s,t),r=Sa(us.l,ko.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new Ze;Ze.NAMES=hp;var Ia=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ze(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Hs=class extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ai,this.environmentIntensity=1,this.environmentRotation=new Ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},gi=new F,qi=new F,Bh=new F,Yi=new F,mr=new F,gr=new F,ef=new F,kh=new F,zh=new F,Hh=new F,Gh=new Zt,Vh=new Zt,Wh=new Zt,ms=class n{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),gi.subVectors(e,t),s.cross(gi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){gi.subVectors(s,t),qi.subVectors(i,t),Bh.subVectors(e,t);let a=gi.dot(gi),o=gi.dot(qi),l=gi.dot(Bh),c=qi.dot(qi),h=qi.dot(Bh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-o*h)*f,d=(a*h-o*l)*f;return r.set(1-p-d,d,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yi.x),l.addScaledVector(a,Yi.y),l.addScaledVector(o,Yi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Gh.setScalar(0),Vh.setScalar(0),Wh.setScalar(0),Gh.fromBufferAttribute(e,t),Vh.fromBufferAttribute(e,i),Wh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Gh,r.x),a.addScaledVector(Vh,r.y),a.addScaledVector(Wh,r.z),a}static isFrontFacing(e,t,i,s){return gi.subVectors(i,t),qi.subVectors(e,t),gi.cross(qi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),gi.cross(qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;mr.subVectors(s,i),gr.subVectors(r,i),kh.subVectors(e,i);let l=mr.dot(kh),c=gr.dot(kh);if(l<=0&&c<=0)return t.copy(i);zh.subVectors(e,s);let h=mr.dot(zh),u=gr.dot(zh);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(mr,a);Hh.subVectors(e,r);let p=mr.dot(Hh),d=gr.dot(Hh);if(d>=0&&p<=d)return t.copy(r);let v=p*c-l*d;if(v<=0&&c>=0&&d<=0)return o=c/(c-d),t.copy(i).addScaledVector(gr,o);let m=h*d-p*u;if(m<=0&&u-h>=0&&p-d>=0)return ef.subVectors(r,s),o=(u-h)/(u-h+(p-d)),t.copy(s).addScaledVector(ef,o);let g=1/(m+v+f);return a=v*g,o=f*g,t.copy(i).addScaledVector(mr,a).addScaledVector(gr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ri=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(xi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(xi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=xi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,xi):xi.fromBufferAttribute(r,a),xi.applyMatrix4(e.matrixWorld),this.expandByPoint(xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),zo.copy(i.boundingBox)),zo.applyMatrix4(e.matrixWorld),this.union(zo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xi),xi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ma),Ho.subVectors(this.max,ma),xr.subVectors(e.a,ma),yr.subVectors(e.b,ma),_r.subVectors(e.c,ma),ds.subVectors(yr,xr),fs.subVectors(_r,yr),Fs.subVectors(xr,_r);let t=[0,-ds.z,ds.y,0,-fs.z,fs.y,0,-Fs.z,Fs.y,ds.z,0,-ds.x,fs.z,0,-fs.x,Fs.z,0,-Fs.x,-ds.y,ds.x,0,-fs.y,fs.x,0,-Fs.y,Fs.x,0];return!Xh(t,xr,yr,_r,Ho)||(t=[1,0,0,0,1,0,0,0,1],!Xh(t,xr,yr,_r,Ho))?!1:(Go.crossVectors(ds,fs),t=[Go.x,Go.y,Go.z],Xh(t,xr,yr,_r,Ho))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$i=[new F,new F,new F,new F,new F,new F,new F,new F],xi=new F,zo=new Ri,xr=new F,yr=new F,_r=new F,ds=new F,fs=new F,Fs=new F,ma=new F,Ho=new F,Go=new F,Os=new F;function Xh(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Os.fromArray(n,r);let o=s.x*Math.abs(Os.x)+s.y*Math.abs(Os.y)+s.z*Math.abs(Os.z),l=e.dot(Os),c=t.dot(Os),h=i.dot(Os);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var pn=new F,Vo=new ue,dm=0,vn=class extends Ei{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ip,this.updateRanges=[],this.gpuType=li,this.version=0,this._normalizationScale=e!==void 0?zu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Vo.fromBufferAttribute(this,t),Vo.applyMatrix3(e),this.setXY(t,Vo.x,Vo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix3(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):lp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):cp(e,this.array)}};var La=class extends vn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Da=class extends vn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var xt=class extends vn{constructor(e,t,i){super(new Float32Array(e),t,i)}},fm=new Ri,ga=new F,qh=new F,ji=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):fm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ga.subVectors(e,this.center);let t=ga.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ga,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ga.copy(e.center).add(qh)),this.expandByPoint(ga.copy(e.center).sub(qh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},pm=0,ii=new qt,Yh=new Jt,vr=new F,qn=new Ri,xa=new Ri,_n=new F,un=class n extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=Qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(k0(e)?Da:La)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ot().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,i){return ii.makeTranslation(e,t,i),this.applyMatrix4(ii),this}scale(e,t,i){return ii.makeScale(e,t,i),this.applyMatrix4(ii),this}lookAt(e){return Yh.lookAt(e),Yh.updateMatrix(),this.applyMatrix4(Yh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vr).negate(),this.translate(vr.x,vr.y,vr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let i=this.boundingSphere.center;if(qn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];xa.setFromBufferAttribute(o),this.morphTargetsRelative?(_n.addVectors(qn.min,xa.min),qn.expandByPoint(_n),_n.addVectors(qn.max,xa.max),qn.expandByPoint(_n)):(qn.expandByPoint(xa.min),qn.expandByPoint(xa.max))}qn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)_n.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(_n));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)_n.fromBufferAttribute(o,c),l&&(vr.fromBufferAttribute(e,c),_n.add(vr)),s=Math.max(s,i.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new vn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let U=0;U<i.count;U++)o[U]=new F,l[U]=new F;let h=new F,u=new F,f=new F,p=new ue,d=new ue,v=new ue,m=new F,g=new F;function y(U,D,k){c[U]=c[D]=c[k]=1,h.fromBufferAttribute(i,U),u.fromBufferAttribute(i,D),f.fromBufferAttribute(i,k),p.fromBufferAttribute(r,U),d.fromBufferAttribute(r,D),v.fromBufferAttribute(r,k),u.sub(h),f.sub(h),d.sub(p),v.sub(p);let R=1/(d.x*v.y-v.x*d.y);isFinite(R)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(f,-d.y).multiplyScalar(R),g.copy(f).multiplyScalar(d.x).addScaledVector(u,-v.x).multiplyScalar(R),o[U].add(m),o[D].add(m),o[k].add(m),l[U].add(g),l[D].add(g),l[k].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let U=0,D=b.length;U<D;++U){let k=b[U],R=k.start,L=k.count;for(let A=R,H=R+L;A<H;A+=3)y(e.getX(A+0),e.getX(A+1),e.getX(A+2))}let M=new F,C=new F,T=new F,_=new F;function E(U){T.fromBufferAttribute(s,U),_.copy(T);let D=o[U];M.copy(D),M.sub(T.multiplyScalar(T.dot(D))).normalize(),C.crossVectors(_,D);let R=C.dot(l[U])<0?-1:1;a.setXYZW(U,M.x,M.y,M.z,R)}for(let U=0,D=i.count;U<D;++U)c[U]&&E(U);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new vn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(e)for(let f=0,p=e.count;f<p;f+=3){let d=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,d),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,d),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(d,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)_n.fromBufferAttribute(e,t),_n.normalize(),e.setXYZ(t,_n.x,_n.y,_n.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),p=0,d=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let g=0;g<h;g++)f[d++]=c[p++]}return new vn(f,h,u)}if(this.index===null)return tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=e(f,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var $h=new F,mm=new F,gm=new ot,Yn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=$h.subVectors(i,t).cross(mm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta($h),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||gm.getNormalMatrix(e),s=this.coplanarPoint($h).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},xm=0,Ci=class extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=Qs(),this.name="",this.type="Material",this.blending=zr,this.side=ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yu,this.blendDst=_u,this.blendEquation=Js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=Tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cl,this.stencilZFail=cl,this.stencilZPass=cl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){tt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Yn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ue().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Zi=new F,Zh=new F,Wo=new F,Xo=new F,Lr=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zi.copy(this.origin).addScaledVector(this.direction,t),Zi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Zh.copy(e).add(t).multiplyScalar(.5),Wo.copy(t).sub(e).normalize(),Xo.copy(this.origin).sub(Zh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Wo),o=Xo.dot(this.direction),l=-Xo.dot(Wo),c=Xo.lengthSq(),h=Math.abs(1-a*a),u,f,p,d;if(h>0)if(u=a*l-o,f=a*o-l,d=r*h,u>=0)if(f>=-d)if(f<=d){let v=1/h;u*=v,f*=v,p=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-d?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=d?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Zh).addScaledVector(Wo,f),p}intersectSphere(e,t){if(e.radius<0)return null;Zi.subVectors(e.center,this.origin);let i=Zi.dot(this.direction),s=Zi.dot(Zi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Zi)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,f=e.y-a.y,p=e.z-a.z,d=t.x-a.x,v=t.y-a.y,m=t.z-a.z,g=i.x-a.x,y=i.y-a.y,b=i.z-a.z,M=Math.abs(l),C=Math.abs(c),T=Math.abs(h),_,E,U,D,k,R,L,A,H,O,z,te;if(M>=C&&M>=T?(U=l,R=u,H=d,te=g,l>=0?(_=c,E=h,D=f,k=p,L=v,A=m,O=y,z=b):(_=h,E=c,D=p,k=f,L=m,A=v,O=b,z=y)):C>=T?(U=c,R=f,H=v,te=y,c>=0?(_=h,E=l,D=p,k=u,L=m,A=d,O=b,z=g):(_=l,E=h,D=u,k=p,L=d,A=m,O=g,z=b)):(U=h,R=p,H=m,te=b,h>=0?(_=l,E=c,D=u,k=f,L=d,A=v,O=g,z=y):(_=c,E=l,D=f,k=u,L=v,A=d,O=y,z=g)),U===0)return null;let V=_/U,W=E/U,ee=1/U,ce=D-V*R,Re=k-W*R,j=L-V*H,ge=A-W*H,Pe=O-V*te,Xe=z-W*te,Ae=Pe*ge-Xe*j,Ke=ce*Xe-Re*Pe,Vt=j*Re-ge*ce;if(s){if(Ae<0||Ke<0||Vt<0)return null}else if((Ae<0||Ke<0||Vt<0)&&(Ae>0||Ke>0||Vt>0))return null;let Ye=Ae+Ke+Vt;if(Ye===0)return null;let ht=ee*(Ae*R+Ke*H+Vt*te);return(Ye>0?ht<0:ht>0)?null:this.at(ht/Ye,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bn=class extends Ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=Xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},tf=new qt,Bs=new Lr,qo=new ji,nf=new F,Yo=new F,$o=new F,Zo=new F,Jh=new F,Jo=new F,sf=new F,Ko=new F,Lt=class extends Jt{constructor(e=new un,t=new Bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Jo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Jh.fromBufferAttribute(u,e),a?Jo.addScaledVector(Jh,h):Jo.addScaledVector(Jh.sub(t),h))}t.add(Jo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),qo.copy(i.boundingSphere),qo.applyMatrix4(r),Bs.copy(e.ray).recast(e.near),!(qo.containsPoint(Bs.origin)===!1&&(Bs.intersectSphere(qo,nf)===null||Bs.origin.distanceToSquared(nf)>(e.far-e.near)**2))&&(tf.copy(r).invert(),Bs.copy(e.ray).applyMatrix4(tf),!(i.boundingBox!==null&&Bs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Bs)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,v=f.length;d<v;d++){let m=f[d],g=a[m.materialIndex],y=Math.max(m.start,p.start),b=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let M=y,C=b;M<C;M+=3){let T=o.getX(M),_=o.getX(M+1),E=o.getX(M+2);s=jo(this,g,e,i,c,h,u,T,_,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let d=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=d,g=v;m<g;m+=3){let y=o.getX(m),b=o.getX(m+1),M=o.getX(m+2);s=jo(this,a,e,i,c,h,u,y,b,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,v=f.length;d<v;d++){let m=f[d],g=a[m.materialIndex],y=Math.max(m.start,p.start),b=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=y,C=b;M<C;M+=3){let T=M,_=M+1,E=M+2;s=jo(this,g,e,i,c,h,u,T,_,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let d=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=d,g=v;m<g;m+=3){let y=m,b=m+1,M=m+2;s=jo(this,a,e,i,c,h,u,y,b,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function ym(n,e,t,i,s,r,a,o){let l;if(e.side===Rn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===ws,o),l===null)return null;Ko.copy(o),Ko.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ko);return c<t.near||c>t.far?null:{distance:c,point:Ko.clone(),object:n}}function jo(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Yo),n.getVertexPosition(l,$o),n.getVertexPosition(c,Zo);let h=ym(n,e,t,i,Yo,$o,Zo,sf);if(h){let u=new F;ms.getBarycoord(sf,Yo,$o,Zo,u),s&&(h.uv=ms.getInterpolatedAttribute(s,o,l,c,u,new ue)),r&&(h.uv1=ms.getInterpolatedAttribute(r,o,l,c,u,new ue)),a&&(h.normal=ms.getInterpolatedAttribute(a,o,l,c,u,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new F,materialIndex:0};ms.getNormal(Yo,$o,Zo,f.normal),h.face=f,h.barycoord=u}return h}var Gs=class extends On{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Mn,h=Mn,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Na=class extends vn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Mr=new qt,rf=new qt,Qo=[],af=new Ri,_m=new qt,ya=new Lt,_a=new ji,ai=class extends Lt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Na(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,_m)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ri),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Mr),af.copy(e.boundingBox).applyMatrix4(Mr),this.boundingBox.union(af)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ji),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Mr),_a.copy(e.boundingSphere).applyMatrix4(Mr),this.boundingSphere.union(_a)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(ya.geometry=this.geometry,ya.material=this.material,ya.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_a.copy(this.boundingSphere),_a.applyMatrix4(i),e.ray.intersectsSphere(_a)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Mr),rf.multiplyMatrices(i,Mr),ya.matrixWorld=rf,ya.raycast(e,Qo);for(let a=0,o=Qo.length;a<o;a++){let l=Qo[a];l.instanceId=r,l.object=this,t.push(l)}Qo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Na(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Gs(new Float32Array(s*this.count),s,this.count,jl,li));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ks=new ji,vm=new ue(.5,.5),el=new F,gs=class{constructor(e=new Yn,t=new Yn,i=new Yn,s=new Yn,r=new Yn,a=new Yn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=si,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],p=r[7],d=r[8],v=r[9],m=r[10],g=r[11],y=r[12],b=r[13],M=r[14],C=r[15];if(s[0].setComponents(c-a,p-h,g-d,C-y).normalize(),s[1].setComponents(c+a,p+h,g+d,C+y).normalize(),s[2].setComponents(c+o,p+u,g+v,C+b).normalize(),s[3].setComponents(c-o,p-u,g-v,C-b).normalize(),i)s[4].setComponents(l,f,m,M).normalize(),s[5].setComponents(c-l,p-f,g-m,C-M).normalize();else if(s[4].setComponents(c-l,p-f,g-m,C-M).normalize(),t===si)s[5].setComponents(c+l,p+f,g+m,C+M).normalize();else if(t===Ar)s[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(e){ks.center.set(0,0,0);let t=vm.distanceTo(e.center);return ks.radius=.7071067811865476+t,ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(el.x=s.normal.x>0?e.max.x:e.min.x,el.y=s.normal.y>0?e.max.y:e.min.y,el.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(el)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},of=new qt,bl=class n{constructor(){this.coordinateSystem=si,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];of.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new gs),i[s].setFromProjectionMatrix(of,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new gs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Sl=class extends Ci{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},lf=new qt,ru=new Lr,tl=new ji,nl=new F,Ua=class extends Jt{constructor(e=new un,t=new Sl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),tl.copy(i.boundingSphere),tl.applyMatrix4(s),tl.radius+=r,e.ray.intersectsSphere(tl)===!1)return;lf.copy(s).invert(),ru.copy(e.ray).applyMatrix4(lf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let d=f,v=p;d<v;d++){let m=c.getX(d);nl.fromBufferAttribute(u,m),cf(nl,m,l,s,e,t,this)}}else{let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let d=f,v=p;d<v;d++)nl.fromBufferAttribute(u,d),cf(nl,d,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function cf(n,e,t,i,s,r,a){let o=ru.distanceSqToPoint(n);if(o<t){let l=new F;ru.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Fa=class extends On{constructor(e=[],t=Ks,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},dn=class extends On{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Qi=class extends On{constructor(e,t,i=yi,s,r,a,o=Mn,l=Mn,c,h=Ki,u=1){if(h!==Ki&&h!==ts)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Oa=class extends Qi{constructor(e,t=yi,i=Ks,s,r,a=Mn,o=Mn,l,c=Ki){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ba=class extends On{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Kt=class n extends un{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,p=0;d("z","y","x",-1,-1,i,t,e,a,r,0),d("z","y","x",1,-1,i,t,-e,a,r,1),d("x","z","y",1,1,e,i,t,s,a,2),d("x","z","y",1,-1,e,i,-t,s,a,3),d("x","y","z",1,-1,e,t,i,s,r,4),d("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(u,2));function d(v,m,g,y,b,M,C,T,_,E,U){let D=M/_,k=C/E,R=M/2,L=C/2,A=T/2,H=_+1,O=E+1,z=0,te=0,V=new F;for(let W=0;W<O;W++){let ee=W*k-L;for(let ce=0;ce<H;ce++){let Re=ce*D-R;V[v]=Re*y,V[m]=ee*b,V[g]=A,c.push(V.x,V.y,V.z),V[v]=0,V[m]=0,V[g]=T>0?1:-1,h.push(V.x,V.y,V.z),u.push(ce/_),u.push(1-W/E),z+=1}}for(let W=0;W<E;W++)for(let ee=0;ee<_;ee++){let ce=f+ee+H*W,Re=f+ee+H*(W+1),j=f+(ee+1)+H*(W+1),ge=f+(ee+1)+H*W;l.push(ce,Re,ge),l.push(Re,j,ge),te+=6}o.addGroup(p,te,U),p+=te,f+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Dr=class n extends un{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new F,h=new ue;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let p=i+u/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new xt(a,3)),this.setAttribute("normal",new xt(o,3)),this.setAttribute("uv",new xt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ut=class n extends un{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],d=0,v=[],m=i/2,g=0;y(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new xt(u,3)),this.setAttribute("normal",new xt(f,3)),this.setAttribute("uv",new xt(p,2));function y(){let M=new F,C=new F,T=0,_=(t-e)/i;for(let E=0;E<=r;E++){let U=[],D=E/r,k=D*(t-e)+e;for(let R=0;R<=s;R++){let L=R/s,A=L*l+o,H=Math.sin(A),O=Math.cos(A);C.x=k*H,C.y=-D*i+m,C.z=k*O,u.push(C.x,C.y,C.z),M.set(H,_,O).normalize(),f.push(M.x,M.y,M.z),p.push(L,1-D),U.push(d++)}v.push(U)}for(let E=0;E<s;E++)for(let U=0;U<r;U++){let D=v[U][E],k=v[U+1][E],R=v[U+1][E+1],L=v[U][E+1];(e>0||U!==0)&&(h.push(D,k,L),T+=3),(t>0||U!==r-1)&&(h.push(k,R,L),T+=3)}c.addGroup(g,T,0),g+=T}function b(M){let C=d,T=new ue,_=new F,E=0,U=M===!0?e:t,D=M===!0?1:-1;for(let R=1;R<=s;R++)u.push(0,m*D,0),f.push(0,D,0),p.push(.5,.5),d++;let k=d;for(let R=0;R<=s;R++){let A=R/s*l+o,H=Math.cos(A),O=Math.sin(A);_.x=U*O,_.y=m*D,_.z=U*H,u.push(_.x,_.y,_.z),f.push(0,D,0),T.x=H*.5+.5,T.y=O*.5*D+.5,p.push(T.x,T.y),d++}for(let R=0;R<s;R++){let L=C+R,A=k+R;M===!0?h.push(A,A+1,L):h.push(A+1,A,L),E+=3}c.addGroup(g,E,M===!0?1:2),g+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ka=class n extends Ut{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},wl=class n extends un{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new xt(r,3)),this.setAttribute("normal",new xt(r.slice(),3)),this.setAttribute("uv",new xt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let b=new F,M=new F,C=new F;for(let T=0;T<t.length;T+=3)p(t[T+0],b),p(t[T+1],M),p(t[T+2],C),l(b,M,C,y)}function l(y,b,M,C){let T=C+1,_=[];for(let E=0;E<=T;E++){_[E]=[];let U=y.clone().lerp(M,E/T),D=b.clone().lerp(M,E/T),k=T-E;for(let R=0;R<=k;R++)R===0&&E===T?_[E][R]=U:_[E][R]=U.clone().lerp(D,R/k)}for(let E=0;E<T;E++)for(let U=0;U<2*(T-E)-1;U++){let D=Math.floor(U/2);U%2===0?(f(_[E][D+1]),f(_[E+1][D]),f(_[E][D])):(f(_[E][D+1]),f(_[E+1][D+1]),f(_[E+1][D]))}}function c(y){let b=new F;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(y),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function h(){let y=new F;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];let M=m(y)/2/Math.PI+.5,C=g(y)/Math.PI+.5;a.push(M,1-C)}d(),u()}function u(){for(let y=0;y<a.length;y+=6){let b=a[y+0],M=a[y+2],C=a[y+4],T=Math.max(b,M,C),_=Math.min(b,M,C);T>.9&&_<.1&&(b<.2&&(a[y+0]+=1),M<.2&&(a[y+2]+=1),C<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function p(y,b){let M=y*3;b.x=e[M+0],b.y=e[M+1],b.z=e[M+2]}function d(){let y=new F,b=new F,M=new F,C=new F,T=new ue,_=new ue,E=new ue;for(let U=0,D=0;U<r.length;U+=9,D+=6){y.set(r[U+0],r[U+1],r[U+2]),b.set(r[U+3],r[U+4],r[U+5]),M.set(r[U+6],r[U+7],r[U+8]),T.set(a[D+0],a[D+1]),_.set(a[D+2],a[D+3]),E.set(a[D+4],a[D+5]),C.copy(y).add(b).add(M).divideScalar(3);let k=m(C);v(T,D+0,y,k),v(_,D+2,b,k),v(E,D+4,M,k)}}function v(y,b,M,C){C<0&&y.x===1&&(a[b]=y.x-1),M.x===0&&M.z===0&&(a[b]=C/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){tt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],f=i[s+1]-h,p=(a-h)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ue:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new F,s=[],r=[],a=[],o=new F,l=new qt;for(let p=0;p<=e;p++){let d=p/e;s[p]=this.getTangentAt(d,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(wt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,d))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(wt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let d=1;d<=e;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],p*d)),a[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Nr=class extends Zn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ue){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},El=class extends Nr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Hu(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,p*=h,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var hf=new F,uf=new F,Kh=new Hu,jh=new Hu,Qh=new Hu,xs=class extends Zn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new F){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(uf.subVectors(s[0],s[1]).add(s[0]),c=uf);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(hf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=hf),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);v<1e-4&&(v=1),d<1e-4&&(d=v),m<1e-4&&(m=v),Kh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,d,v,m),jh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,d,v,m),Qh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,d,v,m)}else this.curveType==="catmullrom"&&(Kh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),jh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Qh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Kh.calc(l),jh.calc(l),Qh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function df(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function Mm(n,e){let t=1-n;return t*t*e}function bm(n,e){return 2*(1-n)*n*e}function Sm(n,e){return n*n*e}function wa(n,e,t,i){return Mm(n,e)+bm(n,t)+Sm(n,i)}function wm(n,e){let t=1-n;return t*t*t*e}function Em(n,e){let t=1-n;return 3*t*t*n*e}function Tm(n,e){return 3*(1-n)*n*n*e}function Am(n,e){return n*n*n*e}function Ea(n,e,t,i,s){return wm(n,e)+Em(n,t)+Tm(n,i)+Am(n,s)}var za=class extends Zn{constructor(e=new ue,t=new ue,i=new ue,s=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ue){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ea(e,s.x,r.x,a.x,o.x),Ea(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Tl=class extends Zn{constructor(e=new F,t=new F,i=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new F){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ea(e,s.x,r.x,a.x,o.x),Ea(e,s.y,r.y,a.y,o.y),Ea(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ha=class extends Zn{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Al=class extends Zn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ga=class extends Zn{constructor(e=new ue,t=new ue,i=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ue){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(wa(e,s.x,r.x,a.x),wa(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vs=class extends Zn{constructor(e=new F,t=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new F){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(wa(e,s.x,r.x,a.x),wa(e,s.y,r.y,a.y),wa(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Va=class extends Zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(df(o,l.x,c.x,h.x,u.x),df(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ue().fromArray(s))}return this}},Rl=Object.freeze({__proto__:null,ArcCurve:El,CatmullRomCurve3:xs,CubicBezierCurve:za,CubicBezierCurve3:Tl,EllipseCurve:Nr,LineCurve:Ha,LineCurve3:Al,QuadraticBezierCurve:Ga,QuadraticBezierCurve3:Vs,SplineCurve:Va}),Cl=class extends Zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Rl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Rl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ws=class extends Cl{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ha(this.currentPoint.clone(),new ue(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Ga(this.currentPoint.clone(),new ue(e,t),new ue(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new za(this.currentPoint.clone(),new ue(e,t),new ue(i,s),new ue(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Va(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new Nr(e,t,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},oi=class extends Ws{constructor(e){super(e),this.uuid=Qs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Ws().fromJSON(s))}return this}};function Rm(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=up(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Dm(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let h=o,u=l;for(let f=t;f<s;f+=t){let p=n[f],d=n[f+1];p<o&&(o=p),d<l&&(l=d),p>h&&(h=p),d>u&&(u=d)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Wa(r,a,t,o,l,c,0),a}function up(n,e,t,i,s){let r;if(s===Wm(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=ff(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=ff(a/i|0,n[a],n[a+1],r);return r&&Ur(r,r.next)&&(qa(r),r=r.next),r}function Xs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Ur(t,t.next)||on(t.prev,t,t.next)===0)){if(qa(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Wa(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Bm(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Pm(n,i,s,r):Cm(n)){e.push(l.i,n.i,c.i),qa(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Im(Xs(n),e),Wa(n,e,t,i,s,r,2)):a===2&&Lm(n,e,t,i,s,r):Wa(Xs(n),e,t,i,s,r,1);break}}}function Cm(n){let e=n.prev,t=n,i=n.next;if(on(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),p=Math.max(o,l,c),d=i.next;for(;d!==e;){if(d.x>=h&&d.x<=f&&d.y>=u&&d.y<=p&&va(s,o,r,l,a,c,d.x,d.y)&&on(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function Pm(n,e,t,i){let s=n.prev,r=n,a=n.next;if(on(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,p=Math.min(o,l,c),d=Math.min(h,u,f),v=Math.max(o,l,c),m=Math.max(h,u,f),g=au(p,d,e,t,i),y=au(v,m,e,t,i),b=n.prevZ,M=n.nextZ;for(;b&&b.z>=g&&M&&M.z<=y;){if(b.x>=p&&b.x<=v&&b.y>=d&&b.y<=m&&b!==s&&b!==a&&va(o,h,l,u,c,f,b.x,b.y)&&on(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=p&&M.x<=v&&M.y>=d&&M.y<=m&&M!==s&&M!==a&&va(o,h,l,u,c,f,M.x,M.y)&&on(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=g;){if(b.x>=p&&b.x<=v&&b.y>=d&&b.y<=m&&b!==s&&b!==a&&va(o,h,l,u,c,f,b.x,b.y)&&on(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=y;){if(M.x>=p&&M.x<=v&&M.y>=d&&M.y<=m&&M!==s&&M!==a&&va(o,h,l,u,c,f,M.x,M.y)&&on(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Im(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Ur(i,s)&&fp(i,t,t.next,s)&&Xa(i,s)&&Xa(s,i)&&(e.push(i.i,t.i,s.i),qa(t),qa(t.next),t=n=s),t=t.next}while(t!==n);return Xs(t)}function Lm(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Hm(a,o)){let l=pp(a,o);a=Xs(a,a.next),l=Xs(l,l.next),Wa(a,e,t,i,s,r,0),Wa(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Dm(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=up(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(zm(c))}s.sort(Nm);for(let r=0;r<s.length;r++)t=Um(s[r],t);return t}function Nm(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Um(n,e){let t=Fm(n,e);if(!t)return e;let i=pp(t,n);return Xs(i,i.next),Xs(t,t.next)}function Fm(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(Ur(n,t))return t;do{if(Ur(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&dp(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);Xa(t,n)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Om(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function Om(n,e){return on(n.prev,n,e.prev)<0&&on(e.next,n,n.next)<0}function Bm(n,e,t,i){let s=n;do s.z===0&&(s.z=au(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,km(s)}function km(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function au(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function zm(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function dp(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function va(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&dp(n,e,t,i,s,r,a,o)}function Hm(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Gm(n,e)&&(Xa(n,e)&&Xa(e,n)&&Vm(n,e)&&(on(n.prev,n,e.prev)||on(n,e.prev,e))||Ur(n,e)&&on(n.prev,n,n.next)>0&&on(e.prev,e,e.next)>0)}function on(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ur(n,e){return n.x===e.x&&n.y===e.y}function fp(n,e,t,i){let s=sl(on(n,e,t)),r=sl(on(n,e,i)),a=sl(on(t,i,n)),o=sl(on(t,i,e));return!!(s!==r&&a!==o||s===0&&il(n,t,e)||r===0&&il(n,i,e)||a===0&&il(t,n,i)||o===0&&il(t,e,i))}function il(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function sl(n){return n>0?1:n<0?-1:0}function Gm(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&fp(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Xa(n,e){return on(n.prev,n,n.next)<0?on(n,e,n.next)>=0&&on(n,n.prev,e)>=0:on(n,e,n.prev)<0||on(n,n.next,e)<0}function Vm(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function pp(n,e){let t=ou(n.i,n.x,n.y),i=ou(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function ff(n,e,t,i){let s=ou(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function qa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ou(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Wm(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var lu=class{static triangulate(e,t,i=2){return Rm(e,t,i)}},wi=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];pf(e),mf(i,e);let a=e.length;t.forEach(pf);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,mf(i,t[l]);let o=lu.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function pf(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function mf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var ys=class n extends un{constructor(e=new oi([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new xt(s,3)),this.setAttribute("uv",new xt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,d=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Xm,b,M=!1,C,T,_,E;if(g){b=g.getSpacedPoints(h),M=!0,f=!1;let ae=g.isCatmullRomCurve3?g.closed:!1;C=g.computeFrenetFrames(h,ae),T=new F,_=new F,E=new F}f||(m=0,p=0,d=0,v=0);let U=o.extractPoints(c),D=U.shape,k=U.holes;if(!wi.isClockWise(D)){D=D.reverse();for(let ae=0,Se=k.length;ae<Se;ae++){let we=k[ae];wi.isClockWise(we)&&(k[ae]=we.reverse())}}function L(ae){let we=10000000000000001e-36,Oe=ae[0];for(let Ce=1;Ce<=ae.length;Ce++){let at=Ce%ae.length,Ve=ae[at],lt=Ve.x-Oe.x,nt=Ve.y-Oe.y,Tt=lt*lt+nt*nt,G=Math.max(Math.abs(Ve.x),Math.abs(Ve.y),Math.abs(Oe.x),Math.abs(Oe.y)),Rt=we*G*G;if(Tt<=Rt){ae.splice(at,1),Ce--;continue}Oe=Ve}}L(D),k.forEach(L);let A=k.length,H=D;for(let ae=0;ae<A;ae++){let Se=k[ae];D=D.concat(Se)}function O(ae,Se,we){return Se||rt("ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(Se,we)}let z=D.length;function te(ae,Se,we){let Oe,Ce,at,Ve=ae.x-Se.x,lt=ae.y-Se.y,nt=we.x-ae.x,Tt=we.y-ae.y,G=Ve*Ve+lt*lt,Rt=Ve*Tt-lt*nt;if(Math.abs(Rt)>Number.EPSILON){let st=Math.sqrt(G),kt=Math.sqrt(nt*nt+Tt*Tt),ve=Se.x-lt/st,Yt=Se.y+Ve/st,$e=we.x-Tt/kt,it=we.y+nt/kt,I=(($e-ve)*Tt-(it-Yt)*nt)/(Ve*Tt-lt*nt);Oe=ve+Ve*I-ae.x,Ce=Yt+lt*I-ae.y;let S=Oe*Oe+Ce*Ce;if(S<=2)return new ue(Oe,Ce);at=Math.sqrt(S/2)}else{let st=!1;Ve>Number.EPSILON?nt>Number.EPSILON&&(st=!0):Ve<-Number.EPSILON?nt<-Number.EPSILON&&(st=!0):Math.sign(lt)===Math.sign(Tt)&&(st=!0),st?(Oe=-lt,Ce=Ve,at=Math.sqrt(G)):(Oe=Ve,Ce=lt,at=Math.sqrt(G/2))}return new ue(Oe/at,Ce/at)}let V=[];for(let ae=0,Se=H.length,we=Se-1,Oe=ae+1;ae<Se;ae++,we++,Oe++)we===Se&&(we=0),Oe===Se&&(Oe=0),V[ae]=te(H[ae],H[we],H[Oe]);let W=[],ee,ce=V.concat();for(let ae=0,Se=A;ae<Se;ae++){let we=k[ae];ee=[];for(let Oe=0,Ce=we.length,at=Ce-1,Ve=Oe+1;Oe<Ce;Oe++,at++,Ve++)at===Ce&&(at=0),Ve===Ce&&(Ve=0),ee[Oe]=te(we[Oe],we[at],we[Ve]);W.push(ee),ce=ce.concat(ee)}let Re;if(m===0)Re=wi.triangulateShape(H,k);else{let ae=[],Se=[];for(let we=0;we<m;we++){let Oe=we/m,Ce=p*Math.cos(Oe*Math.PI/2),at=d*Math.sin(Oe*Math.PI/2)+v;for(let Ve=0,lt=H.length;Ve<lt;Ve++){let nt=O(H[Ve],V[Ve],at);Ke(nt.x,nt.y,-Ce),Oe===0&&ae.push(nt)}for(let Ve=0,lt=A;Ve<lt;Ve++){let nt=k[Ve];ee=W[Ve];let Tt=[];for(let G=0,Rt=nt.length;G<Rt;G++){let st=O(nt[G],ee[G],at);Ke(st.x,st.y,-Ce),Oe===0&&Tt.push(st)}Oe===0&&Se.push(Tt)}}Re=wi.triangulateShape(ae,Se)}let j=Re.length,ge=d+v;for(let ae=0;ae<z;ae++){let Se=f?O(D[ae],ce[ae],ge):D[ae];M?(_.copy(C.normals[0]).multiplyScalar(Se.x),T.copy(C.binormals[0]).multiplyScalar(Se.y),E.copy(b[0]).add(_).add(T),Ke(E.x,E.y,E.z)):Ke(Se.x,Se.y,0)}for(let ae=1;ae<=h;ae++)for(let Se=0;Se<z;Se++){let we=f?O(D[Se],ce[Se],ge):D[Se];M?(_.copy(C.normals[ae]).multiplyScalar(we.x),T.copy(C.binormals[ae]).multiplyScalar(we.y),E.copy(b[ae]).add(_).add(T),Ke(E.x,E.y,E.z)):Ke(we.x,we.y,u/h*ae)}for(let ae=m-1;ae>=0;ae--){let Se=ae/m,we=p*Math.cos(Se*Math.PI/2),Oe=d*Math.sin(Se*Math.PI/2)+v;for(let Ce=0,at=H.length;Ce<at;Ce++){let Ve=O(H[Ce],V[Ce],Oe);Ke(Ve.x,Ve.y,u+we)}for(let Ce=0,at=k.length;Ce<at;Ce++){let Ve=k[Ce];ee=W[Ce];for(let lt=0,nt=Ve.length;lt<nt;lt++){let Tt=O(Ve[lt],ee[lt],Oe);M?Ke(Tt.x,Tt.y+b[h-1].y,b[h-1].x+we):Ke(Tt.x,Tt.y,u+we)}}}Pe(),Xe();function Pe(){let ae=s.length/3;if(f){let Se=0,we=z*Se;for(let Oe=0;Oe<j;Oe++){let Ce=Re[Oe];Vt(Ce[2]+we,Ce[1]+we,Ce[0]+we)}Se=h+m*2,we=z*Se;for(let Oe=0;Oe<j;Oe++){let Ce=Re[Oe];Vt(Ce[0]+we,Ce[1]+we,Ce[2]+we)}}else{for(let Se=0;Se<j;Se++){let we=Re[Se];Vt(we[2],we[1],we[0])}for(let Se=0;Se<j;Se++){let we=Re[Se];Vt(we[0]+z*h,we[1]+z*h,we[2]+z*h)}}i.addGroup(ae,s.length/3-ae,0)}function Xe(){let ae=s.length/3,Se=0;Ae(H,Se),Se+=H.length;for(let we=0,Oe=k.length;we<Oe;we++){let Ce=k[we];Ae(Ce,Se),Se+=Ce.length}i.addGroup(ae,s.length/3-ae,1)}function Ae(ae,Se){let we=ae.length;for(;--we>=0;){let Oe=we,Ce=we-1;Ce<0&&(Ce=ae.length-1);for(let at=0,Ve=h+m*2;at<Ve;at++){let lt=z*at,nt=z*(at+1),Tt=Se+Oe+lt,G=Se+Ce+lt,Rt=Se+Ce+nt,st=Se+Oe+nt;Ye(Tt,G,Rt,st)}}}function Ke(ae,Se,we){l.push(ae),l.push(Se),l.push(we)}function Vt(ae,Se,we){ht(ae),ht(Se),ht(we);let Oe=s.length/3,Ce=y.generateTopUV(i,s,Oe-3,Oe-2,Oe-1);dt(Ce[0]),dt(Ce[1]),dt(Ce[2])}function Ye(ae,Se,we,Oe){ht(ae),ht(Se),ht(Oe),ht(Se),ht(we),ht(Oe);let Ce=s.length/3,at=y.generateSideWallUV(i,s,Ce-6,Ce-3,Ce-2,Ce-1);dt(at[0]),dt(at[1]),dt(at[3]),dt(at[1]),dt(at[2]),dt(at[3])}function ht(ae){s.push(l[ae*3+0]),s.push(l[ae*3+1]),s.push(l[ae*3+2])}function dt(ae){r.push(ae.x),r.push(ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return qm(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Rl[s.type]().fromJSON(s)),new n(i,e.options)}},Xm={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new ue(r,a),new ue(o,l),new ue(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],f=e[s*3],p=e[s*3+1],d=e[s*3+2],v=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ue(a,1-l),new ue(c,1-u),new ue(f,1-d),new ue(v,1-g)]:[new ue(o,1-l),new ue(h,1-u),new ue(p,1-d),new ue(m,1-g)]}};function qm(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Fr=class n extends wl{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},qs=class n extends un{constructor(e=[new ue(0,-.5),new ue(.5,0),new ue(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=wt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new F,f=new ue,p=new F,d=new F,v=new F,m=0,g=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,p.x=g*1,p.y=-m,p.z=g*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,p.x=g*1,p.y=-m,p.z=g*0,d.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(d)}for(let y=0;y<=t;y++){let b=i+y*h*s,M=Math.sin(b),C=Math.cos(b);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*M,u.y=e[T].y,u.z=e[T].x*C,a.push(u.x,u.y,u.z),f.x=y/t,f.y=T/(e.length-1),o.push(f.x,f.y);let _=l[3*T+0]*M,E=l[3*T+1],U=l[3*T+0]*C;c.push(_,E,U)}}for(let y=0;y<t;y++)for(let b=0;b<e.length-1;b++){let M=b+y*e.length,C=M,T=M+e.length,_=M+e.length+1,E=M+1;r.push(C,T,E),r.push(_,E,T)}this.setIndex(r),this.setAttribute("position",new xt(a,3)),this.setAttribute("uv",new xt(o,2)),this.setAttribute("normal",new xt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var An=class n extends un{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,p=[],d=[],v=[],m=[];for(let g=0;g<h;g++){let y=g*f-a;for(let b=0;b<c;b++){let M=b*u-r;d.push(M,-y,0),v.push(0,0,1),m.push(b/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let b=y+c*g,M=y+c*(g+1),C=y+1+c*(g+1),T=y+1+c*g;p.push(b,M,T),p.push(M,C,T)}this.setIndex(p),this.setAttribute("position",new xt(d,3)),this.setAttribute("normal",new xt(v,3)),this.setAttribute("uv",new xt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ya=class n extends un{constructor(e=new oi([new ue(0,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new xt(s,3)),this.setAttribute("normal",new xt(r,3)),this.setAttribute("uv",new xt(a,2));function c(h){let u=s.length/3,f=h.extractPoints(t),p=f.shape,d=f.holes;wi.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,g=d.length;m<g;m++){let y=d[m];wi.isClockWise(y)===!0&&(d[m]=y.reverse())}let v=wi.triangulateShape(p,d);for(let m=0,g=d.length;m<g;m++){let y=d[m];p=p.concat(y)}for(let m=0,g=p.length;m<g;m++){let y=p[m];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let m=0,g=v.length;m<g;m++){let y=v[m],b=y[0]+u,M=y[1]+u,C=y[2]+u;i.push(b,M,C),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Ym(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function Ym(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var Pi=class n extends un{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new F,f=new F,p=[],d=[],v=[],m=[];for(let g=0;g<=i;g++){let y=[],b=g/i,M=a+b*o,C=e*Math.cos(M),T=Math.sqrt(e*e-C*C),_=0;g===0&&a===0?_=.5/t:g===i&&l===Math.PI&&(_=-.5/t);for(let E=0;E<=t;E++){let U=E/t,D=s+U*r;u.x=-T*Math.cos(D),u.y=C,u.z=T*Math.sin(D),d.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(U+_,1-b),y.push(c++)}h.push(y)}for(let g=0;g<i;g++)for(let y=0;y<t;y++){let b=h[g][y+1],M=h[g][y],C=h[g+1][y],T=h[g+1][y+1];(g!==0||a>0)&&p.push(b,M,T),(g!==i-1||l<Math.PI)&&p.push(M,C,T)}this.setIndex(p),this.setAttribute("position",new xt(d,3)),this.setAttribute("normal",new xt(v,3)),this.setAttribute("uv",new xt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var _s=class n extends un{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new F,p=new F,d=new F;for(let v=0;v<=i;v++){let m=a+v/i*o;for(let g=0;g<=s;g++){let y=g/s*r;p.x=(e+t*Math.cos(m))*Math.cos(y),p.y=(e+t*Math.cos(m))*Math.sin(y),p.z=t*Math.sin(m),c.push(p.x,p.y,p.z),f.x=e*Math.cos(y),f.y=e*Math.sin(y),d.subVectors(p,f).normalize(),h.push(d.x,d.y,d.z),u.push(g/s),u.push(v/i)}}for(let v=1;v<=i;v++)for(let m=1;m<=s;m++){let g=(s+1)*v+m-1,y=(s+1)*(v-1)+m-1,b=(s+1)*(v-1)+m,M=(s+1)*v+m;l.push(g,y,M),l.push(y,b,M)}this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var vs=class n extends un{constructor(e=new Vs(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,l=new F,c=new ue,h=new F,u=[],f=[],p=[],d=[];v(),this.setIndex(d),this.setAttribute("position",new xt(u,3)),this.setAttribute("normal",new xt(f,3)),this.setAttribute("uv",new xt(p,2));function v(){for(let b=0;b<t;b++)m(b);m(r===!1?t:0),y(),g()}function m(b){h=e.getPointAt(b/t,h);let M=a.normals[b],C=a.binormals[b];for(let T=0;T<=s;T++){let _=T/s*Math.PI*2,E=Math.sin(_),U=-Math.cos(_);l.x=U*M.x+E*C.x,l.y=U*M.y+E*C.y,l.z=U*M.z+E*C.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let b=1;b<=t;b++)for(let M=1;M<=s;M++){let C=(s+1)*(b-1)+(M-1),T=(s+1)*b+(M-1),_=(s+1)*b+M,E=(s+1)*(b-1)+M;d.push(C,T,E),d.push(T,_,E)}}function y(){for(let b=0;b<=t;b++)for(let M=0;M<=s;M++)c.x=b/t,c.y=M/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Rl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function er(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(gf(s))s.isRenderTargetTexture?(tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(gf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Nn(n){let e={};for(let t=0;t<n.length;t++){let i=er(n[t]);for(let s in i)e[s]=i[s]}return e}function gf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function $m(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Gu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:It.workingColorSpace}var mp={clone:er,merge:Nn},Zm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jn=class extends Ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zm,this.fragmentShader=Jm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=er(e.uniforms),this.uniformsGroups=$m(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ze().setHex(s.value);break;case"v2":this.uniforms[i].value=new ue().fromArray(s.value);break;case"v3":this.uniforms[i].value=new F().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Zt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ot().fromArray(s.value);break;case"m4":this.uniforms[i].value=new qt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Pl=class extends Jn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},vt=class extends Ci{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fo,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var $a=class extends Ci{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fo,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=Xl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Il=class extends Ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ll=class extends Ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function br(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function rl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ms=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Dl=class extends Ms{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nu,endingEnd:nu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case iu:r=e,o=2*t-i;break;case su:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case iu:a=e,l=2*i-t;break;case su:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,d=(i-t)/(s-t),v=d*d,m=v*d,g=-f*m+2*f*v-f*d,y=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*d+1,b=(-1-p)*m+(1.5+p)*v+.5*d,M=p*m-p*v;for(let C=0;C!==o;++C)r[C]=g*a[h+C]+y*a[c+C]+b*a[l+C]+M*a[u+C];return r}},Nl=class extends Ms{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Ul=class extends Ms{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Fl=class extends Ms{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let d=(i-t)/(s-t),v=1-d;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*d;return r}let f=o*2,p=e-1;for(let d=0;d!==o;++d){let v=a[c+d],m=a[l+d],g=p*f+d*2,y=u[g],b=u[g+1],M=e*f+d*2,C=h[M],T=h[M+1],_=jm(i,t,y,C,s);r[d]=gp(_,v,b,T,m)}return r}};function gp(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Km(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function jm(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=gp(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Km(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Kn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=br(t,this.TimeBufferType),this.values=br(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:br(e.times,Array),values:br(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),rl(e.settings)&&(i.settings={inTangents:br(e.settings.inTangents,Array),outTangents:br(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Fl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ta:t=this.InterpolantFactoryMethodDiscrete;break;case yl:t=this.InterpolantFactoryMethodLinear;break;case ll:t=this.InterpolantFactoryMethodSmooth;break;case tu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return tt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ta;case this.InterpolantFactoryMethodLinear:return yl;case this.InterpolantFactoryMethodSmooth:return ll;case this.InterpolantFactoryMethodBezier:return tu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;rl(this.settings)&&(xf(this.settings.inTangents,e),xf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;rl(this.settings)&&(yf(this.settings.inTangents,e),yf(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(rt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(rt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){rt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){rt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&z0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){rt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ll,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*i,f=u-i,p=u+i;for(let d=0;d!==i;++d){let v=t[u+d];if(v!==t[f+d]||v!==t[p+d]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,f=a*i;for(let p=0;p!==i;++p)t[f+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,rl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function xf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function yf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Kn.prototype.ValueTypeName="";Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=yl;var bs=class extends Kn{constructor(e,t,i){super(e,t,i)}};bs.prototype.ValueTypeName="bool";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=Ta;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ol=class extends Kn{constructor(e,t,i,s){super(e,t,i,s)}};Ol.prototype.ValueTypeName="color";var Bl=class extends Kn{constructor(e,t,i,s){super(e,t,i,s)}};Bl.prototype.ValueTypeName="number";var kl=class extends Ms{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ti.slerpFlat(r,0,a,c-o,a,c,l);return r}},Za=class extends Kn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new kl(this.times,this.values,this.getValueSize(),e)}};Za.prototype.ValueTypeName="quaternion";Za.prototype.InterpolantFactoryMethodSmooth=void 0;var Ss=class extends Kn{constructor(e,t,i){super(e,t,i)}};Ss.prototype.ValueTypeName="string";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=Ta;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var zl=class extends Kn{constructor(e,t,i,s){super(e,t,i,s)}};zl.prototype.ValueTypeName="vector";var Hl=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],d=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},xp=new Hl,Gl=class{constructor(e){this.manager=e!==void 0?e:xp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Gl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ys=class extends Jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ja=class extends Ys{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},eu=new qt,_f=new F,vf=new F,Or=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gs,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new Zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;_f.setFromMatrixPosition(e.matrixWorld),t.position.copy(_f),vf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){eu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(eu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ar||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(eu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},al=new F,ol=new Ti,bi=new F,Ka=class extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(al,ol,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(al,ol,bi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(al,ol,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(al,ol,bi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ps=new F,Mf=new ue,bf=new ue,En=class extends Ka{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=zs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ba*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zs*2*Math.atan(Math.tan(ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ps.x,ps.y).multiplyScalar(-e/ps.z),ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ps.x,ps.y).multiplyScalar(-e/ps.z)}getViewSize(e,t){return this.getViewBounds(e,Mf,bf),t.subVectors(bf,Mf)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ba*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},cu=class extends Or{constructor(){super(new En(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=zs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ja=class extends Ys{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new cu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},hu=class extends Or{constructor(){super(new En(90,1,.5,500)),this.isPointLightShadow=!0}},Qa=class extends Ys{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new hu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},eo=class extends Ka{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},uu=class extends Or{constructor(){super(new eo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},to=class extends Ys{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.shadow=new uu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Sr=-90,wr=1,Br=class extends Jt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new En(Sr,wr,e,t);s.layers=this.layers,this.add(s);let r=new En(Sr,wr,e,t);r.layers=this.layers,this.add(r);let a=new En(Sr,wr,e,t);a.layers=this.layers,this.add(a);let o=new En(Sr,wr,e,t);o.layers=this.layers,this.add(o);let l=new En(Sr,wr,e,t);l.layers=this.layers,this.add(l);let c=new En(Sr,wr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===si)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ar)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=d,i.texture.needsPMREMUpdate=!0}},Vl=class extends En{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Vu="\\[\\]\\.:\\/",Qm=new RegExp("["+Vu+"]","g"),Wu="[^"+Vu+"]",eg="[^"+Vu.replace("\\.","")+"]",tg=/((?:WC+[\/:])*)/.source.replace("WC",Wu),ng=/(WCOD+)?/.source.replace("WCOD",eg),ig=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wu),sg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wu),rg=new RegExp("^"+tg+ng+ig+sg+"$"),ag=["material","materials","bones","map"],du=class{constructor(e,t,i){let s=i||rn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},rn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Qm,"")}static parseTrackName(e){let t=rg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);ag.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){tt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;rt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rn.Composite=du;rn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rn.prototype.GetterByBindingType=[rn.prototype._getValue_direct,rn.prototype._getValue_array,rn.prototype._getValue_arrayElement,rn.prototype._getValue_toArray];rn.prototype.SetterByBindingTypeAndVersioning=[[rn.prototype._setValue_direct,rn.prototype._setValue_direct_setNeedsUpdate,rn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_array,rn.prototype._setValue_array_setNeedsUpdate,rn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_arrayElement,rn.prototype._setValue_arrayElement_setNeedsUpdate,rn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_fromArray,rn.prototype._setValue_fromArray_setNeedsUpdate,rn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jM=new Float32Array(1);var Sf=new qt,no=class{constructor(e,t,i=0,s=1/0){this.ray=new Lr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Pr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):rt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Sf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sf),this}intersectObject(e,t=!0,i=[]){return fu(e,this,i,t),i.sort(wf),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)fu(e[s],this,i,t);return i.sort(wf),i}};function wf(n,e){return n.distance-e.distance}function fu(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)fu(r[a],e,t,!0)}}var Ju=class Ju{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Ju.prototype.isMatrix2=!0;var pu=Ju;function Xu(n,e,t,i){let s=og(i);switch(t){case Iu:return n*e;case jl:return n*e/s.components*s.byteLength;case Ql:return n*e/s.components*s.byteLength;case Es:return n*e*2/s.components*s.byteLength;case ec:return n*e*2/s.components*s.byteLength;case Lu:return n*e*3/s.components*s.byteLength;case jn:return n*e*4/s.components*s.byteLength;case tc:return n*e*4/s.components*s.byteLength;case ao:case oo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case lo:case co:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ic:case rc:return Math.max(n,16)*Math.max(e,8)/4;case nc:case sc:return Math.max(n,8)*Math.max(e,8)/2;case ac:case oc:case cc:case hc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case lc:case ho:case uc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case fc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case pc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case mc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case gc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case xc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case yc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case _c:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case vc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Mc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case bc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Sc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case wc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ec:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Tc:case Ac:case Rc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Cc:case Pc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case uo:case Ic:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function og(n){switch(n){case Hn:case Au:return{byteLength:1,components:1};case Gr:case Ru:case _i:return{byteLength:2,components:1};case Jl:case Kl:return{byteLength:2,components:4};case yi:case Zl:case li:return{byteLength:4,components:1};case Cu:case Pu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function kp(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function cg(n){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((p,d)=>p.start-d.start);let f=0;for(let p=1;p<u.length;p++){let d=u[f],v=u[p];v.start<=d.start+d.count+1?d.count=Math.max(d.count,v.start+v.count-d.start):(++f,u[f]=v)}u.length=f+1;for(let p=0,d=u.length;p<d;p++){let v=u[p];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var hg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ug=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,dg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,xg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,_g=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Sg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,wg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ag=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Dg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Ng=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Ug=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Og=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kg="gl_FragColor = linearToOutputTexel( gl_FragColor );",zg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Gg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Vg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Wg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,qg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$g=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Kg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ex=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,tx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,nx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ix=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ax=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,ox=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,cx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,hx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ux=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,dx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,px=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,_x=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sx=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ex=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Tx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ax=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Rx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Cx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Px=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ix=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Lx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Dx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ux=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ox=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,kx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,qx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Yx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,$x=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Zx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Kx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Qx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ey=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ty=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ny=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,iy=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,sy=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,oy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,ly=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hy=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dy=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,py=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,my=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,gy=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,xy=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,yy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,_y=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,My=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,by=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Sy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,wy=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ey=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ty=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ay=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Ry=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cy=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Py=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Iy=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ly=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dy=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Ny=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Uy=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Oy=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,By=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ky=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zy=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Hy=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Gy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Mt={alphahash_fragment:hg,alphahash_pars_fragment:ug,alphamap_fragment:dg,alphamap_pars_fragment:fg,alphatest_fragment:pg,alphatest_pars_fragment:mg,aomap_fragment:gg,aomap_pars_fragment:xg,batching_pars_vertex:yg,batching_vertex:_g,begin_vertex:vg,beginnormal_vertex:Mg,bsdfs:bg,iridescence_fragment:Sg,bumpmap_pars_fragment:wg,clipping_planes_fragment:Eg,clipping_planes_pars_fragment:Tg,clipping_planes_pars_vertex:Ag,clipping_planes_vertex:Rg,color_fragment:Cg,color_pars_fragment:Pg,color_pars_vertex:Ig,color_vertex:Lg,common:Dg,defaultnormal_vertex:Ng,displacementmap_pars_vertex:Ug,displacementmap_vertex:Fg,emissivemap_fragment:Og,emissivemap_pars_fragment:Bg,colorspace_fragment:kg,colorspace_pars_fragment:zg,envmap_fragment:Hg,envmap_common_pars_fragment:Gg,envmap_pars_fragment:Vg,envmap_pars_vertex:Wg,envmap_physical_pars_fragment:tx,envmap_vertex:Xg,fog_vertex:qg,fog_pars_vertex:Yg,fog_fragment:$g,fog_pars_fragment:Zg,gradientmap_pars_fragment:Jg,lightmap_pars_fragment:Kg,lights_lambert_fragment:jg,lights_lambert_pars_fragment:Qg,lights_pars_begin:ex,lights_toon_fragment:nx,lights_toon_pars_fragment:ix,lights_phong_fragment:sx,lights_phong_pars_fragment:rx,lights_physical_fragment:ax,lights_physical_pars_fragment:ox,lights_fragment_begin:lx,lights_fragment_maps:cx,lights_fragment_end:hx,lightprobes_pars_fragment:ux,logdepthbuf_fragment:dx,logdepthbuf_pars_fragment:fx,logdepthbuf_pars_vertex:px,logdepthbuf_vertex:mx,map_fragment:gx,map_pars_fragment:xx,map_particle_fragment:yx,map_particle_pars_fragment:_x,metalnessmap_fragment:vx,metalnessmap_pars_fragment:Mx,morphinstance_vertex:bx,morphcolor_vertex:Sx,morphnormal_vertex:wx,morphtarget_pars_vertex:Ex,morphtarget_vertex:Tx,normal_fragment_begin:Ax,normal_fragment_maps:Rx,normal_pars_fragment:Cx,normal_pars_vertex:Px,normal_vertex:Ix,normalmap_pars_fragment:Lx,clearcoat_normal_fragment_begin:Dx,clearcoat_normal_fragment_maps:Nx,clearcoat_pars_fragment:Ux,iridescence_pars_fragment:Fx,opaque_fragment:Ox,packing:Bx,premultiplied_alpha_fragment:kx,project_vertex:zx,dithering_fragment:Hx,dithering_pars_fragment:Gx,roughnessmap_fragment:Vx,roughnessmap_pars_fragment:Wx,shadowmap_pars_fragment:Xx,shadowmap_pars_vertex:qx,shadowmap_vertex:Yx,shadowmask_pars_fragment:$x,skinbase_vertex:Zx,skinning_pars_vertex:Jx,skinning_vertex:Kx,skinnormal_vertex:jx,specularmap_fragment:Qx,specularmap_pars_fragment:ey,tonemapping_fragment:ty,tonemapping_pars_fragment:ny,transmission_fragment:iy,transmission_pars_fragment:sy,uv_pars_fragment:ry,uv_pars_vertex:ay,uv_vertex:oy,worldpos_vertex:ly,background_vert:cy,background_frag:hy,backgroundCube_vert:uy,backgroundCube_frag:dy,cube_vert:fy,cube_frag:py,depth_vert:my,depth_frag:gy,distance_vert:xy,distance_frag:yy,equirect_vert:_y,equirect_frag:vy,linedashed_vert:My,linedashed_frag:by,meshbasic_vert:Sy,meshbasic_frag:wy,meshlambert_vert:Ey,meshlambert_frag:Ty,meshmatcap_vert:Ay,meshmatcap_frag:Ry,meshnormal_vert:Cy,meshnormal_frag:Py,meshphong_vert:Iy,meshphong_frag:Ly,meshphysical_vert:Dy,meshphysical_frag:Ny,meshtoon_vert:Uy,meshtoon_frag:Fy,points_vert:Oy,points_frag:By,shadow_vert:ky,shadow_frag:zy,sprite_vert:Hy,sprite_frag:Gy},De={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},Di={basic:{uniforms:Nn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:Mt.meshbasic_vert,fragmentShader:Mt.meshbasic_frag},lambert:{uniforms:Nn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:Mt.meshlambert_vert,fragmentShader:Mt.meshlambert_frag},phong:{uniforms:Nn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphong_vert,fragmentShader:Mt.meshphong_frag},standard:{uniforms:Nn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag},toon:{uniforms:Nn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Ze(0)}}]),vertexShader:Mt.meshtoon_vert,fragmentShader:Mt.meshtoon_frag},matcap:{uniforms:Nn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:Mt.meshmatcap_vert,fragmentShader:Mt.meshmatcap_frag},points:{uniforms:Nn([De.points,De.fog]),vertexShader:Mt.points_vert,fragmentShader:Mt.points_frag},dashed:{uniforms:Nn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Mt.linedashed_vert,fragmentShader:Mt.linedashed_frag},depth:{uniforms:Nn([De.common,De.displacementmap]),vertexShader:Mt.depth_vert,fragmentShader:Mt.depth_frag},normal:{uniforms:Nn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:Mt.meshnormal_vert,fragmentShader:Mt.meshnormal_frag},sprite:{uniforms:Nn([De.sprite,De.fog]),vertexShader:Mt.sprite_vert,fragmentShader:Mt.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Mt.background_vert,fragmentShader:Mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:Mt.backgroundCube_vert,fragmentShader:Mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Mt.cube_vert,fragmentShader:Mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Mt.equirect_vert,fragmentShader:Mt.equirect_frag},distance:{uniforms:Nn([De.common,De.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Mt.distance_vert,fragmentShader:Mt.distance_frag},shadow:{uniforms:Nn([De.lights,De.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:Mt.shadow_vert,fragmentShader:Mt.shadow_frag}};Di.physical={uniforms:Nn([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag};var Lc={r:0,b:0,g:0},Vy=new qt,zp=new ot;zp.set(-1,0,0,0,1,0,0,0,1);function Wy(n,e,t,i,s,r){let a=new Ze(0),o=s===!0?0:1,l,c,h=null,u=0,f=null;function p(y){let b=y.isScene===!0?y.background:null;if(b&&b.isTexture){let M=y.backgroundBlurriness>0;b=e.get(b,M)}return b}function d(y){let b=!1,M=p(y);M===null?m(a,o):M&&M.isColor&&(m(M,1),b=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(y,b){let M=p(b);M&&M.isCubeTexture?(c===void 0&&(c=new Lt(new Kt(1,1,1),new Jn({name:"BackgroundCubeMaterial",uniforms:er(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,T,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Vy.makeRotationFromEuler(b.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(zp),c.material.toneMapped=It.getTransfer(M.colorSpace)!==Xt,(h!==M||u!==M.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,f=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Lt(new An(2,2),new Jn({name:"BackgroundMaterial",uniforms:er(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:ws,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=It.getTransfer(M.colorSpace)!==Xt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,f=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,b){y.getRGB(Lc,Gu(n)),t.buffers.color.setClear(Lc.r,Lc.g,Lc.b,b,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,b=1){a.set(y),o=b,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,m(a,o)},render:d,addToRenderList:v,dispose:g}}function Xy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(k,R,L,A,H){let O=!1,z=u(k,A,L,R);r!==z&&(r=z,c(r.object)),O=p(k,A,L,H),O&&d(k,A,L,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,M(k,R,L,A),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return n.createVertexArray()}function c(k){return n.bindVertexArray(k)}function h(k){return n.deleteVertexArray(k)}function u(k,R,L,A){let H=A.wireframe===!0,O=i[R.id];O===void 0&&(O={},i[R.id]=O);let z=k.isInstancedMesh===!0?k.id:0,te=O[z];te===void 0&&(te={},O[z]=te);let V=te[L.id];V===void 0&&(V={},te[L.id]=V);let W=V[H];return W===void 0&&(W=f(l()),V[H]=W),W}function f(k){let R=[],L=[],A=[];for(let H=0;H<t;H++)R[H]=0,L[H]=0,A[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:A,object:k,attributes:{},index:null}}function p(k,R,L,A){let H=r.attributes,O=R.attributes,z=0,te=L.getAttributes();for(let V in te)if(te[V].location>=0){let ee=H[V],ce=O[V];if(ce===void 0&&(V==="instanceMatrix"&&k.instanceMatrix&&(ce=k.instanceMatrix),V==="instanceColor"&&k.instanceColor&&(ce=k.instanceColor)),ee===void 0||ee.attribute!==ce||ce&&ee.data!==ce.data)return!0;z++}return r.attributesNum!==z||r.index!==A}function d(k,R,L,A){let H={},O=R.attributes,z=0,te=L.getAttributes();for(let V in te)if(te[V].location>=0){let ee=O[V];ee===void 0&&(V==="instanceMatrix"&&k.instanceMatrix&&(ee=k.instanceMatrix),V==="instanceColor"&&k.instanceColor&&(ee=k.instanceColor));let ce={};ce.attribute=ee,ee&&ee.data&&(ce.data=ee.data),H[V]=ce,z++}r.attributes=H,r.attributesNum=z,r.index=A}function v(){let k=r.newAttributes;for(let R=0,L=k.length;R<L;R++)k[R]=0}function m(k){g(k,0)}function g(k,R){let L=r.newAttributes,A=r.enabledAttributes,H=r.attributeDivisors;L[k]=1,A[k]===0&&(n.enableVertexAttribArray(k),A[k]=1),H[k]!==R&&(n.vertexAttribDivisor(k,R),H[k]=R)}function y(){let k=r.newAttributes,R=r.enabledAttributes;for(let L=0,A=R.length;L<A;L++)R[L]!==k[L]&&(n.disableVertexAttribArray(L),R[L]=0)}function b(k,R,L,A,H,O,z){z===!0?n.vertexAttribIPointer(k,R,L,H,O):n.vertexAttribPointer(k,R,L,A,H,O)}function M(k,R,L,A){v();let H=A.attributes,O=L.getAttributes(),z=R.defaultAttributeValues;for(let te in O){let V=O[te];if(V.location>=0){let W=H[te];if(W===void 0&&(te==="instanceMatrix"&&k.instanceMatrix&&(W=k.instanceMatrix),te==="instanceColor"&&k.instanceColor&&(W=k.instanceColor)),W!==void 0){let ee=W.normalized,ce=W.itemSize,Re=e.get(W);if(Re===void 0)continue;let j=Re.buffer,ge=Re.type,Pe=Re.bytesPerElement,Xe=ge===n.INT||ge===n.UNSIGNED_INT||W.gpuType===Zl;if(W.isInterleavedBufferAttribute){let Ae=W.data,Ke=Ae.isInterleavedBuffer===!0?Ae.stride:Ae.itemSize,Vt=W.offset;if(Ae.isInstancedInterleavedBuffer||Ae.isInstancedBufferAttribute){for(let Ye=0;Ye<V.locationSize;Ye++)g(V.location+Ye,Ae.meshPerAttribute);k.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=Ae.meshPerAttribute*Ae.count)}else for(let Ye=0;Ye<V.locationSize;Ye++)m(V.location+Ye);n.bindBuffer(n.ARRAY_BUFFER,j);for(let Ye=0;Ye<V.locationSize;Ye++)b(V.location+Ye,ce/V.locationSize,ge,ee,Ke*Pe,(Vt+ce/V.locationSize*Ye)*Pe,Xe)}else{if(W.isInstancedBufferAttribute){for(let Ae=0;Ae<V.locationSize;Ae++)g(V.location+Ae,W.meshPerAttribute);k.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let Ae=0;Ae<V.locationSize;Ae++)m(V.location+Ae);n.bindBuffer(n.ARRAY_BUFFER,j);for(let Ae=0;Ae<V.locationSize;Ae++)b(V.location+Ae,ce/V.locationSize,ge,ee,ce*Pe,ce/V.locationSize*Ae*Pe,Xe)}}else if(z!==void 0){let ee=z[te];if(ee!==void 0)switch(ee.length){case 2:n.vertexAttrib2fv(V.location,ee);break;case 3:n.vertexAttrib3fv(V.location,ee);break;case 4:n.vertexAttrib4fv(V.location,ee);break;default:n.vertexAttrib1fv(V.location,ee)}}}}y()}function C(){U();for(let k in i){let R=i[k];for(let L in R){let A=R[L];for(let H in A){let O=A[H];for(let z in O)h(O[z].object),delete O[z];delete A[H]}}delete i[k]}}function T(k){if(i[k.id]===void 0)return;let R=i[k.id];for(let L in R){let A=R[L];for(let H in A){let O=A[H];for(let z in O)h(O[z].object),delete O[z];delete A[H]}}delete i[k.id]}function _(k){for(let R in i){let L=i[R];for(let A in L){let H=L[A];if(H[k.id]===void 0)continue;let O=H[k.id];for(let z in O)h(O[z].object),delete O[z];delete H[k.id]}}}function E(k){for(let R in i){let L=i[R],A=k.isInstancedMesh===!0?k.id:0,H=L[A];if(H!==void 0){for(let O in H){let z=H[O];for(let te in z)h(z[te].object),delete z[te];delete H[O]}delete L[A],Object.keys(L).length===0&&delete i[R]}}}function U(){D(),a=!0,r!==s&&(r=s,c(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:D,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfObject:E,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function qy(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let p=0;p<h;p++)f+=c[p];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Yy(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==jn&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let E=_===_i&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Hn&&_!==li&&!E&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(tt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&tt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&tt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:d,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:M,maxSamples:C,samples:T}}function $y(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Yn,o=new ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||i!==0||s;return s=f,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){let d=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,g=n.get(u);if(!s||d===null||d.length===0||r&&!m)r?h(null):c();else{let y=r?0:i,b=y*4,M=g.clippingState||null;l.value=M,M=h(d,f,b,p);for(let C=0;C!==b;++C)M[C]=t[C];g.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,p,d){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,d!==!0||m===null){let g=p+v*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,M=p;b!==v;++b,M+=4)a.copy(u[b]).applyMatrix4(y,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var go=class extends $n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Fa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Kt(5,5,5),r=new Jn({name:"CubemapFromEquirect",uniforms:er(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Rn,blending:Zs});r.uniforms.tEquirect.value=t;let a=new Lt(s,r),o=t.minFilter;return t.minFilter===es&&(t.minFilter=Tn),new Br(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},yp=256,Zy=3,Jy=20,Hp=256,Gp=16,Ky=3,jy=new F,Qy=new Ze,Xr=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Br(1,10,null),this._boxMesh=new Lt(new Kt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=jy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Qy));let m=new Br(i,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=d,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(yp,ku(e))}_fromTexture(e,t){e.mapping===Ks||e.mapping===Hr?this._setSize(e.image.length===0?yp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=_p(e,!1,!1),i=Math.log2(e)-Zy;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=_p(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ks||e.mapping===Hr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=e_(),this._integrationMaterial=t_());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Gp);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Ky)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Hp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=n_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function _p(n,e,t){return new go(n,{minFilter:es,generateMipmaps:e,type:_i,colorSpace:Aa,depthBuffer:t})}function xo(n,e,t){return new Jn({name:n,uniforms:e,vertexShader:Mt.cube_vert,fragmentShader:t,side:Rn,blending:Zs,depthTest:!1,depthWrite:!1})}function e_(){return xo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Hp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function t_(){return xo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Gp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function n_(){return xo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Jy}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function vp(){return xo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Mp(){return xo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function i_(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===ql||p===Yl)if(e.has(f)){let d=e.get(f).texture;return o(d,f.mapping)}else{let d=f.image;if(d&&d.height>0){let v=new go(d.height);return v.fromEquirectangularTexture(n,f),e.set(f,v),f.addEventListener("dispose",c),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,d=p===ql||p===Yl,v=p===Ks||p===Hr;if(d||v){let m=t.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new Xr(n)),m=d?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return d&&y&&y.height>0||v&&y&&l(y)?(i===null&&(i=new Xr(n)),m=d?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,p){return p===ql?f.mapping=Ks:p===Yl&&(f.mapping=Hr),f}function l(f){let p=0,d=6;for(let v=0;v<d;v++)f[v]!==void 0&&p++;return p===d}function c(f){let p=f.target;p.removeEventListener("dispose",c);let d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function s_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ma("WebGLRenderer: "+i+" extension not supported."),s}}}function r_(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(d=>delete s[d]);function o(d){l(d.target)}function l(d){d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id],a.unregister(d);let v=r.get(d);v&&(e.remove(v),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function c(d,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(d){let v=d.attributes;for(let m in v)e.update(v[m],n.ARRAY_BUFFER)}function u(d){let v=d.index,m=d.attributes.position,g=0;if(m===void 0)return;let y=v!==null?v.array.length:m.array.length/3-1,b=m.count>=65535?Da:La,M=new b(Math.ceil(y/3)*6,1),C=M.array;if(v!==null){let _=v.array;g=v.version;for(let E=0,U=0;E<y;E+=3){let D=_[E+0],k=_[E+1],R=_[E+2];C[U++]=D,C[U++]=k,C[U++]=k,C[U++]=R,C[U++]=R,C[U++]=D}}else{g=m.version;for(let _=0,E=0;_<y;_+=3){let U=_+0,D=_+1,k=_+2;C[E++]=U,C[E++]=D,C[E++]=D,C[E++]=k,C[E++]=k,C[E++]=U}}M.version=g;let T=r.get(d);T&&e.remove(T),r.set(d,M)}function f(d){let v=r.get(d);if(v){let m=d.index;m!==null&&v.version<m.version&&u(d)}else u(d);return r.get(d)}function p(){for(let d in s){let v=s[d].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:p}}function a_(n,e,t){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*a),t.update(f,i,1)}function c(u,f,p){p!==0&&(n.drawElementsInstanced(i,f,r,u*a,p),t.update(f,i,p))}function h(u,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,p);let v=0;for(let m=0;m<p;m++)v+=f[m];t.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function o_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:rt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function l_(n,e,t){let i=new WeakMap,s=new Zt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let U=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",U)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],b=0;p===!0&&(b=1),d===!0&&(b=2),v===!0&&(b=3);let M=o.attributes.position.count*b,C=1;M>e.maxTextureSize&&(C=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let T=new Float32Array(M*C*4*u),_=new Pa(T,M,C,u);_.type=li,_.needsUpdate=!0;let E=b*4;for(let D=0;D<u;D++){let k=m[D],R=g[D],L=y[D],A=M*C*4*D;for(let H=0;H<k.count;H++){let O=H*E;p===!0&&(s.fromBufferAttribute(k,H),T[A+O+0]=s.x,T[A+O+1]=s.y,T[A+O+2]=s.z,T[A+O+3]=0),d===!0&&(s.fromBufferAttribute(R,H),T[A+O+4]=s.x,T[A+O+5]=s.y,T[A+O+6]=s.z,T[A+O+7]=0),v===!0&&(s.fromBufferAttribute(L,H),T[A+O+8]=s.x,T[A+O+9]=s.y,T[A+O+10]=s.z,T[A+O+11]=L.itemSize===4?s.w:1)}}f={count:u,texture:_,size:new ue(M,C)},i.set(o,f),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let d=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",d),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function c_(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var h_={[vu]:"LINEAR_TONE_MAPPING",[Mu]:"REINHARD_TONE_MAPPING",[bu]:"CINEON_TONE_MAPPING",[so]:"ACES_FILMIC_TONE_MAPPING",[wu]:"AGX_TONE_MAPPING",[Eu]:"NEUTRAL_TONE_MAPPING",[Su]:"CUSTOM_TONE_MAPPING"};function u_(n,e,t,i,s,r){let a=new $n(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new un;h.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new xt([0,2,0,0,2,0],2));let u=new Pl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Lt(h,u),p=new eo(-1,1,1,-1,0,1),d=null,v=null,m=!1,g,y=null,b=[],M=!1;this.setSize=function(C,T){a.setSize(C,T),o!==null&&o.setSize(C,T),l!==null&&l.setSize(C,T);for(let _=0;_<b.length;_++){let E=b[_];E.setSize&&E.setSize(C,T)}},this.setEffects=function(C){b=C,M=b.length>0&&b[0].isRenderPass===!0;let T=a.width,_=a.height;b.length>0&&o===null&&(o=new $n(T,_,{type:_i,depthBuffer:!1,stencilBuffer:!1}),l=new $n(T,_,{type:_i,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&b.some(U=>U.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new Qi(T,_),r===!0&&(c.format=ts,c.type=js)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let U=0;U<b.length;U++){let D=b[U];D.setSize&&D.setSize(T,_),E&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(C,T){if(m||C.toneMapping===Ii&&b.length===0)return!1;if(y=T,T!==null){let _=T.width,E=T.height;(a.width!==_||a.height!==E)&&this.setSize(_,E)}return M===!1&&C.setRenderTarget(a),g=C.toneMapping,C.toneMapping=Ii,!0},this.hasRenderPass=function(){return M},this.end=function(C,T){C.toneMapping=g,m=!0;let _=a,E=o;for(let U=0;U<b.length;U++){let D=b[U];D.enabled!==!1&&(D.render(C,E,_,T),D.needsSwap!==!1&&(_=E,E=E===o?l:o))}if(d!==C.outputColorSpace||v!==C.toneMapping){d=C.outputColorSpace,v=C.toneMapping,u.defines={},It.getTransfer(d)===Xt&&(u.defines.SRGB_TRANSFER="");let U=h_[v];U&&(u.defines[U]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,C.setRenderTarget(y),C.render(f,p),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Vp=new On,Wp=new Qi(1,1),Xp=new Oa(1),qp=new Pa,Yp=new Ml,$p=new Fa,bp=[],Sp=[],wp=new Float32Array(16),Ep=new Float32Array(9),Tp=new Float32Array(4);function qr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=bp[s];if(r===void 0&&(r=new Float32Array(s),bp[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function mn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function gn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Uc(n,e){let t=Sp[e];t===void 0&&(t=new Int32Array(e),Sp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function d_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function f_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;n.uniform2fv(this.addr,e),gn(t,e)}}function p_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mn(t,e))return;n.uniform3fv(this.addr,e),gn(t,e)}}function m_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;n.uniform4fv(this.addr,e),gn(t,e)}}function g_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(mn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,i))return;Tp.set(i),n.uniformMatrix2fv(this.addr,!1,Tp),gn(t,i)}}function x_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(mn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,i))return;Ep.set(i),n.uniformMatrix3fv(this.addr,!1,Ep),gn(t,i)}}function y_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(mn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,i))return;wp.set(i),n.uniformMatrix4fv(this.addr,!1,wp),gn(t,i)}}function __(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function v_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;n.uniform2iv(this.addr,e),gn(t,e)}}function M_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;n.uniform3iv(this.addr,e),gn(t,e)}}function b_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;n.uniform4iv(this.addr,e),gn(t,e)}}function S_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function w_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;n.uniform2uiv(this.addr,e),gn(t,e)}}function E_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;n.uniform3uiv(this.addr,e),gn(t,e)}}function T_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;n.uniform4uiv(this.addr,e),gn(t,e)}}function Fc(n){return n.version===0&&(n.compareFunction=Uu,n.needsUpdate=!0),n}function A_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Fc(Wp):r=Vp,t.setTexture2D(e||r,s)}function R_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Yp,s)}function C_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Fc(Xp):r=$p,t.setTextureCube(e||r,s)}function P_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||qp,s)}function I_(n){switch(n){case 5126:return d_;case 35664:return f_;case 35665:return p_;case 35666:return m_;case 35674:return g_;case 35675:return x_;case 35676:return y_;case 5124:case 35670:return __;case 35667:case 35671:return v_;case 35668:case 35672:return M_;case 35669:case 35673:return b_;case 5125:return S_;case 36294:return w_;case 36295:return E_;case 36296:return T_;case 35678:case 36198:case 36298:case 36306:case 35682:return A_;case 35679:case 36299:case 36307:return R_;case 35680:case 36300:case 36308:case 36293:return C_;case 36289:case 36303:case 36311:case 36292:return P_}}function L_(n,e){n.uniform1fv(this.addr,e)}function D_(n,e){let t=qr(e,this.size,2);n.uniform2fv(this.addr,t)}function N_(n,e){let t=qr(e,this.size,3);n.uniform3fv(this.addr,t)}function U_(n,e){let t=qr(e,this.size,4);n.uniform4fv(this.addr,t)}function F_(n,e){let t=qr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function O_(n,e){let t=qr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function B_(n,e){let t=qr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function k_(n,e){n.uniform1iv(this.addr,e)}function z_(n,e){n.uniform2iv(this.addr,e)}function H_(n,e){n.uniform3iv(this.addr,e)}function G_(n,e){n.uniform4iv(this.addr,e)}function V_(n,e){n.uniform1uiv(this.addr,e)}function W_(n,e){n.uniform2uiv(this.addr,e)}function X_(n,e){n.uniform3uiv(this.addr,e)}function q_(n,e){n.uniform4uiv(this.addr,e)}function Y_(n,e,t){let i=this.cache,s=e.length,r=Uc(t,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Fc(Wp):a=Vp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function $_(n,e,t){let i=this.cache,s=e.length,r=Uc(t,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Yp,r[a])}function Z_(n,e,t){let i=this.cache,s=e.length,r=Uc(t,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Fc(Xp):a=$p;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function J_(n,e,t){let i=this.cache,s=e.length,r=Uc(t,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||qp,r[a])}function K_(n){switch(n){case 5126:return L_;case 35664:return D_;case 35665:return N_;case 35666:return U_;case 35674:return F_;case 35675:return O_;case 35676:return B_;case 5124:case 35670:return k_;case 35667:case 35671:return z_;case 35668:case 35672:return H_;case 35669:case 35673:return G_;case 5125:return V_;case 36294:return W_;case 36295:return X_;case 36296:return q_;case 35678:case 36198:case 36298:case 36306:case 35682:return Y_;case 35679:case 36299:case 36307:return $_;case 35680:case 36300:case 36308:case 36293:return Z_;case 36289:case 36303:case 36311:case 36292:return J_}}var Qu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=I_(t.type)}},ed=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=K_(t.type)}},td=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Ku=/(\w+)(\])?(\[|\.)?/g;function Ap(n,e){n.seq.push(e),n.map[e.id]=e}function j_(n,e,t){let i=n.name,s=i.length;for(Ku.lastIndex=0;;){let r=Ku.exec(i),a=Ku.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ap(t,c===void 0?new Qu(o,n,e):new ed(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new td(o),Ap(t,u)),t=u}}}var Wr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);j_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Rp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Q_=37297,ev=0;function tv(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Cp=new ot;function nv(n){It._getMatrix(Cp,It.workingColorSpace,n);let e=`mat3( ${Cp.elements.map(t=>t.toFixed(4))} )`;switch(It.getTransfer(n)){case Ra:return[e,"LinearTransferOETF"];case Xt:return[e,"sRGBTransferOETF"];default:return tt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Pp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+tv(n.getShaderSource(e),o)}else return r}function iv(n,e){let t=nv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var sv={[vu]:"Linear",[Mu]:"Reinhard",[bu]:"Cineon",[so]:"ACESFilmic",[wu]:"AgX",[Eu]:"Neutral",[Su]:"Custom"};function rv(n,e){let t=sv[e];return t===void 0?(tt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Dc=new F;function av(){It.getLuminanceCoefficients(Dc);let n=Dc.x.toFixed(4),e=Dc.y.toFixed(4),t=Dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ov(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mo).join(`
`)}function lv(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function cv(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function mo(n){return n!==""}function Ip(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Lp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var hv=/^[ \t]*#include +<([\w\d./]+)>/gm;function nd(n){return n.replace(hv,uv)}function uv(n,e){let t=Mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return nd(t)}var dv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dp(n){return n.replace(dv,fv)}function fv(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Np(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var pv={[$s]:"SHADOWMAP_TYPE_PCF",[kr]:"SHADOWMAP_TYPE_VSM"};function mv(n){return pv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var gv={[Hr]:"ENVMAP_MODE_REFRACTION"};function xv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":gv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var yv={[Xl]:"ENVMAP_BLENDING_MULTIPLY",[qf]:"ENVMAP_BLENDING_MIX",[Yf]:"ENVMAP_BLENDING_ADD"};function _v(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":yv[n.combine]||"ENVMAP_BLENDING_NONE"}function vv(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=mv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=xv(t),u=_v(t),f=ov(t),p=lv(r),d=s.createProgram(),v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(mo).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(mo).join(`
`),m.length>0&&(m+=`
`)):(v=[Np(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mo).join(`
`),m=[Np(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ii?"#define TONE_MAPPING":"",t.toneMapping!==Ii?Mt.tonemapping_pars_fragment:"",t.toneMapping!==Ii?rv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Mt.colorspace_pars_fragment,iv("linearToOutputTexel",t.outputColorSpace),av(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(mo).join(`
`)),a=nd(a),a=Ip(a,t),a=Lp(a,t),o=nd(o),o=Ip(o,t),o=Lp(o,t),a=Dp(a),o=Dp(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Fu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+v+a,b=g+m+o,M=Rp(s,s.VERTEX_SHADER,y),C=Rp(s,s.FRAGMENT_SHADER,b);s.attachShader(d,M),s.attachShader(d,C),t.index0AttributeName!==void 0?s.bindAttribLocation(d,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function T(D){if(n.debug.checkShaderErrors){let k=s.getProgramInfoLog(d)||"",R=s.getShaderInfoLog(M)||"",L=s.getShaderInfoLog(C)||"",A=k.trim(),H=R.trim(),O=L.trim(),z=!0,te=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,d,M,C);else{let V=Pp(s,M,"vertex"),W=Pp(s,C,"fragment");rt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+A+`
`+V+`
`+W)}else A!==""?tt("WebGLProgram: Program Info Log:",A):(H===""||O==="")&&(te=!1);te&&(D.diagnostics={runnable:z,programLog:A,vertexShader:{log:H,prefix:v},fragmentShader:{log:O,prefix:m}})}s.deleteShader(M),s.deleteShader(C),_=new Wr(s,d),E=cv(s,d)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(d,Q_)),U},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ev++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=M,this.fragmentShader=C,this}var Mv=0,id=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new sd(e),t.set(e,i)),i}},sd=class{constructor(e){this.id=Mv++,this.code=e,this.usedTimes=0}};function bv(n){return n===Es||n===ho||n===uo}function Sv(n,e,t,i,s,r){let a=new Pr,o=new id,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function d(_,E,U,D,k,R){let L=D.fog,A=k.geometry,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?D.environment:null,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,z=e.get(_.envMap||H,O),te=f[_.type],V=i.precision;_.precision!==null&&(V=i.getMaxPrecision(_.precision),V!==_.precision&&tt("WebGLProgram.getParameters:",_.precision,"not supported, using",V,"instead."));let W=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,ee=W!==void 0?W.length:0,ce=0;A.morphAttributes.position!==void 0&&(ce=1),A.morphAttributes.normal!==void 0&&(ce=2),A.morphAttributes.color!==void 0&&(ce=3);let Re,j,ge,Pe;if(te){let Ie=Di[te];Re=Ie.vertexShader,j=Ie.fragmentShader}else{Re=_.vertexShader,j=_.fragmentShader;let Ie=o.getVertexShaderStage(_),Nt=o.getFragmentShaderStage(_);o.update(_,Ie,Nt),ge=Ie.id,Pe=Nt.id}let Xe=n.getRenderTarget(),Ae=n.state.buffers.depth.getReversed(),Ke=k.isInstancedMesh===!0,Vt=k.isBatchedMesh===!0,Ye=!!_.map,ht=!!_.matcap,dt=!!z,ae=dt&&z.isPMREMTexture===!0,Se=!!_.aoMap,we=!!_.lightMap,Oe=!!_.bumpMap&&_.wireframe===!1,Ce=!!_.normalMap,at=!!_.displacementMap,Ve=!!_.emissiveMap,lt=!!_.metalnessMap,nt=!!_.roughnessMap,Tt=_.anisotropy>0,G=_.clearcoat>0,Rt=_.diffuseRoughness>0,st=_.dispersion>0,kt=_.retroreflectivity>0,ve=_.iridescence>0,Yt=_.sheen>0,$e=_.transmission>0,it=Tt&&!!_.anisotropyMap,I=G&&!!_.clearcoatMap,S=G&&!!_.clearcoatNormalMap,Y=G&&!!_.clearcoatRoughnessMap,fe=Rt&&!!_.diffuseRoughnessMap,oe=ve&&!!_.iridescenceMap,be=ve&&!!_.iridescenceThicknessMap,Me=Yt&&!!_.sheenColorMap,ie=Yt&&!!_.sheenRoughnessMap,se=!!_.specularMap,Ee=!!_.specularColorMap,N=!!_.specularIntensityMap,re=$e&&!!_.transmissionMap,ne=$e&&!!_.thicknessMap,Te=!!_.gradientMap,ye=!!_.alphaMap,_e=_.alphaTest>0,We=!!_.alphaHash,ft=!!_.extensions,pe=Ii;_.toneMapped&&(Xe===null||Xe.isXRRenderTarget===!0)&&(pe=n.toneMapping);let qe=ae?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,ut={shaderID:te,shaderType:_.type,shaderName:_.name,vertexShader:Re,fragmentShader:j,defines:_.defines,customVertexShaderID:ge,customFragmentShaderID:Pe,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:V,batching:Vt,batchingColor:Vt&&k._colorsTexture!==null,instancing:Ke,instancingColor:Ke&&k.instanceColor!==null,instancingMorph:Ke&&k.morphTexture!==null,outputColorSpace:Xe===null?n.outputColorSpace:Xe.isXRRenderTarget===!0?Xe.texture.colorSpace:It.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ye,matcap:ht,envMap:dt,envMapMode:dt&&z.mapping,envMapPMREM:ae,envMapMaxLod:ae?qe.length-1:null,envMapSize:ae?qe[0].width:null,aoMap:Se,lightMap:we,bumpMap:Oe,normalMap:Ce,displacementMap:at,emissiveMap:Ve,normalMapObjectSpace:Ce&&_.normalMapType===Jf,normalMapTangentSpace:Ce&&_.normalMapType===fo,packedNormalMap:Ce&&_.normalMapType===fo&&bv(_.normalMap.format),metalnessMap:lt,roughnessMap:nt,anisotropy:Tt,anisotropyMap:it,clearcoat:G,clearcoatMap:I,clearcoatNormalMap:S,clearcoatRoughnessMap:Y,diffuseRoughness:Rt,diffuseRoughnessMap:fe,dispersion:st,retroreflection:kt,iridescence:ve,iridescenceMap:oe,iridescenceThicknessMap:be,sheen:Yt,sheenColorMap:Me,sheenRoughnessMap:ie,specularMap:se,specularColorMap:Ee,specularIntensityMap:N,transmission:$e,transmissionMap:re,thicknessMap:ne,gradientMap:Te,opaque:_.transparent===!1&&_.blending===zr&&_.alphaToCoverage===!1,alphaMap:ye,alphaTest:_e,alphaHash:We,combine:_.combine,mapUv:Ye&&p(_.map.channel),aoMapUv:Se&&p(_.aoMap.channel),lightMapUv:we&&p(_.lightMap.channel),bumpMapUv:Oe&&p(_.bumpMap.channel),normalMapUv:Ce&&p(_.normalMap.channel),displacementMapUv:at&&p(_.displacementMap.channel),emissiveMapUv:Ve&&p(_.emissiveMap.channel),metalnessMapUv:lt&&p(_.metalnessMap.channel),roughnessMapUv:nt&&p(_.roughnessMap.channel),anisotropyMapUv:it&&p(_.anisotropyMap.channel),clearcoatMapUv:I&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:oe&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:be&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:ie&&p(_.sheenRoughnessMap.channel),specularMapUv:se&&p(_.specularMap.channel),specularColorMapUv:Ee&&p(_.specularColorMap.channel),specularIntensityMapUv:N&&p(_.specularIntensityMap.channel),transmissionMapUv:re&&p(_.transmissionMap.channel),thicknessMapUv:ne&&p(_.thicknessMap.channel),alphaMapUv:ye&&p(_.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(Ce||Tt),vertexNormals:!!A.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!A.attributes.uv&&(Ye||ye),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||A.attributes.normal===void 0&&Ce===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ae,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:ce,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:R.filter(Ie=>Ie.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:pe,decodeVideoTexture:Ye&&_.map.isVideoTexture===!0&&It.getTransfer(_.map.colorSpace)===Xt,decodeVideoTextureEmissive:Ve&&_.emissiveMap.isVideoTexture===!0&&It.getTransfer(_.emissiveMap.colorSpace)===Xt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ln,flipSided:_.side===Rn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ft&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ft&&_.extensions.multiDraw===!0||Vt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ut.vertexUv1s=l.has(1),ut.vertexUv2s=l.has(2),ut.vertexUv3s=l.has(3),l.clear(),ut}function v(_){let E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(let U in _.defines)E.push(U),E.push(_.defines[U]);return _.isRawShaderMaterial===!1&&(m(E,_),g(E,_),E.push(n.outputColorSpace)),E.push(_.customProgramCacheKey),E.join()}function m(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapPMREM),_.push(E.envMapMaxLod),_.push(E.envMapSize),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.diffuseRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.numSunLights),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numSunLightShadows),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbes),_.push(E.numLightProbeGrids),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function g(_,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){let E=f[_.type],U;if(E){let D=Di[E];U=mp.clone(D.uniforms)}else U=_.uniforms;return U}function b(_,E){let U=h.get(E);return U!==void 0?++U.usedTimes:(U=new vv(n,E,_,s),c.push(U),h.set(E,U)),U}function M(_){if(--_.usedTimes===0){let E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function C(_){o.remove(_)}function T(){o.dispose()}return{getParameters:d,getProgramCacheKey:v,getUniforms:y,acquireProgram:b,releaseProgram:M,releaseShaderCache:C,programs:c,dispose:T}}function wv(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Ev(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Up(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Fp(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,d,v,m,g){let y=n[e];return y===void 0?(y={id:f.id,object:f,geometry:p,material:d,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:g},n[e]=y):(y.id=f.id,y.object=f,y.geometry=p,y.material=d,y.materialVariant=a(f),y.groupOrder=v,y.renderOrder=f.renderOrder,y.z=m,y.group=g),e++,y}function l(f,p,d,v,m,g,y){y.reversedDepth===!0&&(m=-m);let b=o(f,p,d,v,m,g);d.transmission>0?i.push(b):d.transparent===!0?s.push(b):t.push(b)}function c(f,p,d,v,m,g){let y=o(f,p,d,v,m,g);d.transmission>0?i.unshift(y):d.transparent===!0?s.unshift(y):t.unshift(y)}function h(f,p){t.length>1&&t.sort(f||Ev),i.length>1&&i.sort(p||Up),s.length>1&&s.sort(p||Up)}function u(){for(let f=e,p=n.length;f<p;f++){let d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Tv(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Fp,n.set(i,[a])):s>=r.length?(a=new Fp,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Av(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Ze};break;case"SpotLight":t={position:new F,direction:new F,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function Rv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Cv=0;function Pv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Iv(n){let e=new Av,t=Rv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);let s=new F,r=new qt,a=new qt;function o(c){let h=0,u=0,f=0;for(let R=0;R<9;R++)i.probe[R].set(0,0,0);let p=0,d=0,v=0,m=0,g=0,y=0,b=0,M=0,C=0,T=0,_=0,E=0,U=0,D=0;c.sort(Pv);for(let R=0,L=c.length;R<L;R++){let A=c[R],H=A.color,O=A.intensity,z=A.distance,te=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===Es?te=A.shadow.map.texture:te=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)h+=H.r*O,u+=H.g*O,f+=H.b*O;else if(A.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(A.sh.coefficients[V],O);D++}else if(A.isSunLight){let V=e.get(A);if(V.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let W=A.shadow,ee=t.get(A);ee.shadowIntensity=W.intensity,ee.shadowBias=W.bias,ee.shadowNormalBias=W.normalBias,ee.shadowRadius=W.radius,ee.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[d]=ee,i.sunShadowMap[d]=te;let ce=W.getViewportCount();for(let Re=0;Re<ce;Re++)i.sunShadowMatrix[v+Re]=W.getMatrix(Re),i.sunShadowCascade[v+Re]=W._cascadeData[Re];v+=ce,d++}i.sun[p]=V,p++}else if(A.isDirectionalLight){let V=e.get(A);if(V.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let W=A.shadow,ee=t.get(A);ee.shadowIntensity=W.intensity,ee.shadowBias=W.bias,ee.shadowNormalBias=W.normalBias,ee.shadowRadius=W.radius,ee.shadowMapSize=W.mapSize,i.directionalShadow[m]=ee,i.directionalShadowMap[m]=te,i.directionalShadowMatrix[m]=A.shadow.matrix,C++}i.directional[m]=V,m++}else if(A.isSpotLight){let V=e.get(A);V.position.setFromMatrixPosition(A.matrixWorld),V.color.copy(H).multiplyScalar(O),V.distance=z,V.coneCos=Math.cos(A.angle),V.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),V.decay=A.decay,i.spot[y]=V;let W=A.shadow;if(A.map&&(i.spotLightMap[E]=A.map,E++,W.updateMatrices(A),A.castShadow&&U++),i.spotLightMatrix[y]=W.matrix,A.castShadow){let ee=t.get(A);ee.shadowIntensity=W.intensity,ee.shadowBias=W.bias,ee.shadowNormalBias=W.normalBias,ee.shadowRadius=W.radius,ee.shadowMapSize=W.mapSize,i.spotShadow[y]=ee,i.spotShadowMap[y]=te,_++}y++}else if(A.isRectAreaLight){let V=e.get(A);V.color.copy(H).multiplyScalar(O),V.halfWidth.set(A.width*.5,0,0),V.halfHeight.set(0,A.height*.5,0),i.rectArea[b]=V,b++}else if(A.isPointLight){let V=e.get(A);if(V.color.copy(A.color).multiplyScalar(A.intensity),V.distance=A.distance,V.decay=A.decay,A.castShadow){let W=A.shadow,ee=t.get(A);ee.shadowIntensity=W.intensity,ee.shadowBias=W.bias,ee.shadowNormalBias=W.normalBias,ee.shadowRadius=W.radius,ee.shadowMapSize=W.mapSize,ee.shadowCameraNear=W.camera.near,ee.shadowCameraFar=W.camera.far,i.pointShadow[g]=ee,i.pointShadowMap[g]=te,i.pointShadowMatrix[g]=A.shadow.matrix,T++}i.point[g]=V,g++}else if(A.isHemisphereLight){let V=e.get(A);V.skyColor.copy(A.color).multiplyScalar(O),V.groundColor.copy(A.groundColor).multiplyScalar(O),i.hemi[M]=V,M++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=De.LTC_FLOAT_1,i.rectAreaLTC2=De.LTC_FLOAT_2):(i.rectAreaLTC1=De.LTC_HALF_1,i.rectAreaLTC2=De.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let k=i.hash;(k.sunLength!==p||k.directionalLength!==m||k.pointLength!==g||k.spotLength!==y||k.rectAreaLength!==b||k.hemiLength!==M||k.numSunShadows!==d||k.numDirectionalShadows!==C||k.numPointShadows!==T||k.numSpotShadows!==_||k.numSpotMaps!==E||k.numLightProbes!==D)&&(i.sun.length=p,i.directional.length=m,i.spot.length=y,i.rectArea.length=b,i.point.length=g,i.hemi.length=M,i.sunShadow.length=d,i.sunShadowMap.length=d,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+E-U,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=U,i.numLightProbes=D,k.sunLength=p,k.directionalLength=m,k.pointLength=g,k.spotLength=y,k.rectAreaLength=b,k.hemiLength=M,k.numSunShadows=d,k.numDirectionalShadows=C,k.numPointShadows=T,k.numSpotShadows=_,k.numSpotMaps=E,k.numLightProbes=D,i.version=Cv++)}function l(c,h){let u=0,f=0,p=0,d=0,v=0,m=0,g=h.matrixWorldInverse;for(let y=0,b=c.length;y<b;y++){let M=c[y];if(M.isSunLight){let C=i.sun[u];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let C=i.directional[f];C.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),f++}else if(M.isSpotLight){let C=i.spot[d];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),d++}else if(M.isRectAreaLight){let C=i.rectArea[v];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),C.halfWidth.set(M.width*.5,0,0),C.halfHeight.set(0,M.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){let C=i.point[p];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(g),p++}else if(M.isHemisphereLight){let C=i.hemi[m];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function Op(n){let e=new Iv(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){i.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Lv(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Op(n),e.set(s,[o])):r>=a.length?(o=new Op(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Dv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Uv=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Fv=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Bp=new qt,po=new F,ju=new F;function Ov(n,e,t){let i=new gs,s=new ue,r=new ue,a=new Zt,o=new Il,l=new Ll,c={},h=t.maxTextureSize,u={[ws]:Rn,[Rn]:ws,[ln]:ln},f=new Jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:Dv,fragmentShader:Nv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let d=new un;d.setAttribute("position",new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Lt(d,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$s;let g=this.type;this.render=function(T,_,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Af&&(tt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$s);let U=n.getRenderTarget(),D=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),R=n.state;R.setBlending(Zs),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let L=g!==this.type;L&&_.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(H=>H.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,H=T.length;A<H;A++){let O=T[A],z=O.shadow;if(z===void 0){tt("WebGLShadowMap:",O,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let te=z.getFrameExtents();s.multiply(te),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/te.x),s.x=r.x*te.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/te.y),s.y=r.y*te.y,z.mapSize.y=r.y));let V=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=V,z.map===null||L===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===kr){if(O.isPointLight){tt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new $n(s.x,s.y,{format:Es,type:_i,minFilter:Tn,magFilter:Tn,generateMipmaps:!1}),z.map.texture.name=O.name+".shadowMap",z.map.depthTexture=new Qi(s.x,s.y,li),z.map.depthTexture.name=O.name+".shadowMapDepth",z.map.depthTexture.format=Ki,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Mn,z.map.depthTexture.magFilter=Mn}else O.isPointLight?(z.map=new go(s.x),z.map.depthTexture=new Oa(s.x,yi)):(z.map=new $n(s.x,s.y),z.map.depthTexture=new Qi(s.x,s.y,yi)),z.map.depthTexture.name=O.name+".shadowMap",z.map.depthTexture.format=Ki,this.type===$s?(z.map.depthTexture.compareFunction=V?Nu:Du,z.map.depthTexture.minFilter=Tn,z.map.depthTexture.magFilter=Tn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Mn,z.map.depthTexture.magFilter=Mn);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let W=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();O.isPointLight!==!0&&z.updateMatrices(O,E);let ee=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:E.layers;for(let ce=0;ce<W;ce++){let Re=z.getCamera(ce);if(O.isPointLight){let j=z.camera,ge=z.matrix,Pe=O.distance||j.far;Pe!==j.far&&(j.far=Pe,j.updateProjectionMatrix()),po.setFromMatrixPosition(O.matrixWorld),j.position.copy(po),ju.copy(j.position),ju.add(Uv[ce]),j.up.copy(Fv[ce]),j.lookAt(ju),j.updateMatrixWorld(),ge.makeTranslation(-po.x,-po.y,-po.z),Bp.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Bp,j.coordinateSystem,j.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,ce),n.clear();else{ce===0&&(n.setRenderTarget(z.map),n.clear());let j=z.getViewport(ce);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),R.viewport(a)}i=z.getFrustum(ce),M(_,E,Re,O,ee,this.type)}z.isPointLightShadow!==!0&&this.type===kr&&y(z,E),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(U,D,k)};function y(T,_){let E=e.update(v);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new $n(s.x,s.y,{format:Es,type:_i}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(_,null,E,f,v,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(_,null,E,p,v,null)}function b(T,_,E,U){let D=null,k=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(k!==void 0)D=k;else if(D=E.isPointLight===!0?l:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let R=D.uuid,L=_.uuid,A=c[R];A===void 0&&(A={},c[R]=A);let H=A[L];H===void 0&&(H=D.clone(),A[L]=H,_.addEventListener("dispose",C)),D=H}if(D.visible=_.visible,D.wireframe=_.wireframe,U===kr?D.side=_.shadowSide!==null?_.shadowSide:_.side:D.side=_.shadowSide!==null?_.shadowSide:u[_.side],D.alphaMap=_.alphaMap,D.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,D.map=_.map,D.clipShadows=_.clipShadows,D.clippingPlanes=_.clippingPlanes,D.clipIntersection=_.clipIntersection,D.displacementMap=_.displacementMap,D.displacementScale=_.displacementScale,D.displacementBias=_.displacementBias,D.wireframeLinewidth=_.wireframeLinewidth,D.linewidth=_.linewidth,E.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let R=n.properties.get(D);R.light=E}return D}function M(T,_,E,U,D,k){if(T.visible===!1)return;if(T.layers.test(D)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&k===kr)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);let A=e.update(T),H=T.material;if(Array.isArray(H)){let O=A.groups;for(let z=0,te=O.length;z<te;z++){let V=O[z],W=H[V.materialIndex];if(W&&W.visible){let ee=b(T,W,U,k);T.onBeforeShadow(n,T,_,E,A,ee,V),n.renderBufferDirect(E,null,A,ee,T,V),T.onAfterShadow(n,T,_,E,A,ee,V)}}}else if(H.visible){let O=b(T,H,U,k);T.onBeforeShadow(n,T,_,E,A,O,null),n.renderBufferDirect(E,null,A,O,T,null),T.onAfterShadow(n,T,_,E,A,O,null)}}let L=T.children;for(let A=0,H=L.length;A<H;A++)M(L[A],_,E,U,D,k)}function C(T){T.target.removeEventListener("dispose",C);for(let E in c){let U=c[E],D=T.target.uuid;D in U&&(U[D].dispose(),delete U[D])}}}function Bv(n,e){function t(){let N=!1,re=new Zt,ne=null,Te=new Zt(0,0,0,0);return{setMask:function(ye){ne!==ye&&!N&&(n.colorMask(ye,ye,ye,ye),ne=ye)},setLocked:function(ye){N=ye},setClear:function(ye,_e,We,ft,pe){pe===!0&&(ye*=ft,_e*=ft,We*=ft),re.set(ye,_e,We,ft),Te.equals(re)===!1&&(n.clearColor(ye,_e,We,ft),Te.copy(re))},reset:function(){N=!1,ne=null,Te.set(-1,0,0,0)}}}function i(){let N=!1,re=!1,ne=null,Te=null,ye=null;return{setReversed:function(_e){if(re!==_e){let We=e.get("EXT_clip_control");_e?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),re=_e;let ft=ye;ye=null,this.setClear(ft)}},getReversed:function(){return re},setTest:function(_e){_e?Ae(n.DEPTH_TEST):Ke(n.DEPTH_TEST)},setMask:function(_e){ne!==_e&&!N&&(n.depthMask(_e),ne=_e)},setFunc:function(_e){if(re&&(_e=op[_e]),Te!==_e){switch(_e){case hl:n.depthFunc(n.NEVER);break;case ul:n.depthFunc(n.ALWAYS);break;case dl:n.depthFunc(n.LESS);break;case Tr:n.depthFunc(n.LEQUAL);break;case fl:n.depthFunc(n.EQUAL);break;case pl:n.depthFunc(n.GEQUAL);break;case ml:n.depthFunc(n.GREATER);break;case gl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Te=_e}},setLocked:function(_e){N=_e},setClear:function(_e){ye!==_e&&(ye=_e,re&&(_e=1-_e),n.clearDepth(_e))},reset:function(){N=!1,ne=null,Te=null,ye=null,re=!1}}}function s(){let N=!1,re=null,ne=null,Te=null,ye=null,_e=null,We=null,ft=null,pe=null;return{setTest:function(qe){N||(qe?Ae(n.STENCIL_TEST):Ke(n.STENCIL_TEST))},setMask:function(qe){re!==qe&&!N&&(n.stencilMask(qe),re=qe)},setFunc:function(qe,ut,Ie){(ne!==qe||Te!==ut||ye!==Ie)&&(n.stencilFunc(qe,ut,Ie),ne=qe,Te=ut,ye=Ie)},setOp:function(qe,ut,Ie){(_e!==qe||We!==ut||ft!==Ie)&&(n.stencilOp(qe,ut,Ie),_e=qe,We=ut,ft=Ie)},setLocked:function(qe){N=qe},setClear:function(qe){pe!==qe&&(n.clearStencil(qe),pe=qe)},reset:function(){N=!1,re=null,ne=null,Te=null,ye=null,_e=null,We=null,ft=null,pe=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,h={},u={},f={},p=new WeakMap,d=[],v=null,m=!1,g=null,y=null,b=null,M=null,C=null,T=null,_=null,E=new Ze(0,0,0),U=0,D=!1,k=null,R=null,L=null,A=null,H=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,te=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(V)[1]),z=te>=1):V.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),z=te>=2);let W=null,ee={},ce=n.getParameter(n.SCISSOR_BOX),Re=n.getParameter(n.VIEWPORT),j=new Zt().fromArray(ce),ge=new Zt().fromArray(Re);function Pe(N,re,ne,Te){let ye=new Uint8Array(4),_e=n.createTexture();n.bindTexture(N,_e),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let We=0;We<ne;We++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(re,0,n.RGBA,1,1,Te,0,n.RGBA,n.UNSIGNED_BYTE,ye):n.texImage2D(re+We,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ye);return _e}let Xe={};Xe[n.TEXTURE_2D]=Pe(n.TEXTURE_2D,n.TEXTURE_2D,1),Xe[n.TEXTURE_CUBE_MAP]=Pe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Xe[n.TEXTURE_2D_ARRAY]=Pe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Xe[n.TEXTURE_3D]=Pe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ae(n.DEPTH_TEST),a.setFunc(Tr),Oe(!1),Ce(mu),Ae(n.CULL_FACE),Se(Zs);function Ae(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function Ke(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Vt(N,re){return f[N]!==re?(n.bindFramebuffer(N,re),f[N]=re,N===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=re),N===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=re),!0):!1}function Ye(N,re){let ne=d,Te=!1;if(N){ne=p.get(re),ne===void 0&&(ne=[],p.set(re,ne));let ye=N.textures;if(ne.length!==ye.length||ne[0]!==n.COLOR_ATTACHMENT0){for(let _e=0,We=ye.length;_e<We;_e++)ne[_e]=n.COLOR_ATTACHMENT0+_e;ne.length=ye.length,Te=!0}}else ne[0]!==n.BACK&&(ne[0]=n.BACK,Te=!0);Te&&n.drawBuffers(ne)}function ht(N){return v!==N?(n.useProgram(N),v=N,!0):!1}let dt={[Js]:n.FUNC_ADD,[Cf]:n.FUNC_SUBTRACT,[Pf]:n.FUNC_REVERSE_SUBTRACT};dt[If]=n.MIN,dt[Lf]=n.MAX;let ae={[Df]:n.ZERO,[Nf]:n.ONE,[Uf]:n.SRC_COLOR,[yu]:n.SRC_ALPHA,[Hf]:n.SRC_ALPHA_SATURATE,[kf]:n.DST_COLOR,[Of]:n.DST_ALPHA,[Ff]:n.ONE_MINUS_SRC_COLOR,[_u]:n.ONE_MINUS_SRC_ALPHA,[zf]:n.ONE_MINUS_DST_COLOR,[Bf]:n.ONE_MINUS_DST_ALPHA,[Gf]:n.CONSTANT_COLOR,[Vf]:n.ONE_MINUS_CONSTANT_COLOR,[Wf]:n.CONSTANT_ALPHA,[Xf]:n.ONE_MINUS_CONSTANT_ALPHA};function Se(N,re,ne,Te,ye,_e,We,ft,pe,qe){if(N===Zs){m===!0&&(Ke(n.BLEND),m=!1);return}if(m===!1&&(Ae(n.BLEND),m=!0),N!==Rf){if(N!==g||qe!==D){if((y!==Js||C!==Js)&&(n.blendEquation(n.FUNC_ADD),y=Js,C=Js),qe)switch(N){case zr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case io:n.blendFunc(n.ONE,n.ONE);break;case gu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:rt("WebGLState: Invalid blending: ",N);break}else switch(N){case zr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case io:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case gu:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xu:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",N);break}b=null,M=null,T=null,_=null,E.set(0,0,0),U=0,g=N,D=qe}return}ye=ye||re,_e=_e||ne,We=We||Te,(re!==y||ye!==C)&&(n.blendEquationSeparate(dt[re],dt[ye]),y=re,C=ye),(ne!==b||Te!==M||_e!==T||We!==_)&&(n.blendFuncSeparate(ae[ne],ae[Te],ae[_e],ae[We]),b=ne,M=Te,T=_e,_=We),(ft.equals(E)===!1||pe!==U)&&(n.blendColor(ft.r,ft.g,ft.b,pe),E.copy(ft),U=pe),g=N,D=!1}function we(N,re){N.side===ln?Ke(n.CULL_FACE):Ae(n.CULL_FACE);let ne=N.side===Rn;re&&(ne=!ne),Oe(ne),N.blending===zr&&N.transparent===!1?Se(Zs):Se(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let Te=N.stencilWrite;o.setTest(Te),Te&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ve(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Ae(n.SAMPLE_ALPHA_TO_COVERAGE):Ke(n.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(N){k!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),k=N)}function Ce(N){N!==Ef?(Ae(n.CULL_FACE),N!==R&&(N===mu?n.cullFace(n.BACK):N===Tf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ke(n.CULL_FACE),R=N}function at(N){N!==L&&(z&&n.lineWidth(N),L=N)}function Ve(N,re,ne){N?(Ae(n.POLYGON_OFFSET_FILL),(A!==re||H!==ne)&&(A=re,H=ne,a.getReversed()&&(re=-re,ne=-ne),n.polygonOffset(re,ne))):Ke(n.POLYGON_OFFSET_FILL)}function lt(N){N?Ae(n.SCISSOR_TEST):Ke(n.SCISSOR_TEST)}function nt(N){N===void 0&&(N=n.TEXTURE0+O-1),W!==N&&(n.activeTexture(N),W=N)}function Tt(N,re,ne){ne===void 0&&(W===null?ne=n.TEXTURE0+O-1:ne=W);let Te=ee[ne];Te===void 0&&(Te={type:void 0,texture:void 0},ee[ne]=Te),(Te.type!==N||Te.texture!==re)&&(W!==ne&&(n.activeTexture(ne),W=ne),n.bindTexture(N,re||Xe[N]),Te.type=N,Te.texture=re)}function G(){let N=ee[W];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Rt(){try{n.compressedTexImage2D(...arguments)}catch(N){rt("WebGLState:",N)}}function st(){try{n.compressedTexImage3D(...arguments)}catch(N){rt("WebGLState:",N)}}function kt(){try{n.texSubImage2D(...arguments)}catch(N){rt("WebGLState:",N)}}function ve(){try{n.texSubImage3D(...arguments)}catch(N){rt("WebGLState:",N)}}function Yt(){try{n.compressedTexSubImage2D(...arguments)}catch(N){rt("WebGLState:",N)}}function $e(){try{n.compressedTexSubImage3D(...arguments)}catch(N){rt("WebGLState:",N)}}function it(){try{n.texStorage2D(...arguments)}catch(N){rt("WebGLState:",N)}}function I(){try{n.texStorage3D(...arguments)}catch(N){rt("WebGLState:",N)}}function S(){try{n.texImage2D(...arguments)}catch(N){rt("WebGLState:",N)}}function Y(){try{n.texImage3D(...arguments)}catch(N){rt("WebGLState:",N)}}function fe(N){return u[N]!==void 0?u[N]:n.getParameter(N)}function oe(N,re){u[N]!==re&&(n.pixelStorei(N,re),u[N]=re)}function be(N){j.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),j.copy(N))}function Me(N){ge.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),ge.copy(N))}function ie(N,re){let ne=c.get(re);ne===void 0&&(ne=new WeakMap,c.set(re,ne));let Te=ne.get(N);Te===void 0&&(Te=n.getUniformBlockIndex(re,N.name),n.uniformBlockBinding(re,Te,Te),ne.set(N,Te))}function se(N,re,ne){let ye=c.get(re).get(N);l[ye]!==ne&&(n.bindBufferBase(n.UNIFORM_BUFFER,ye,ne),l[ye]=ne)}function Ee(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},W=null,ee={},f={},l={},p=new WeakMap,d=[],v=null,m=!1,g=null,y=null,b=null,M=null,C=null,T=null,_=null,E=new Ze(0,0,0),U=0,D=!1,k=null,R=null,L=null,A=null,H=null,j.set(0,0,n.canvas.width,n.canvas.height),ge.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ae,disable:Ke,bindFramebuffer:Vt,drawBuffers:Ye,useProgram:ht,setBlending:Se,setMaterial:we,setFlipSided:Oe,setCullFace:Ce,setLineWidth:at,setPolygonOffset:Ve,setScissorTest:lt,activeTexture:nt,bindTexture:Tt,unbindTexture:G,compressedTexImage2D:Rt,compressedTexImage3D:st,texImage2D:S,texImage3D:Y,pixelStorei:oe,getParameter:fe,updateUBOMapping:ie,uniformBlockBinding:se,texStorage2D:it,texStorage3D:I,texSubImage2D:kt,texSubImage3D:ve,compressedTexSubImage2D:Yt,compressedTexSubImage3D:$e,scissor:be,viewport:Me,reset:Ee}}function kv(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ue,h=new WeakMap,u=new Set,f,p=new WeakMap,d=new Set,v=new FinalizationRegistry(I=>d.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,S){return m?new OffscreenCanvas(I,S):Ca("canvas")}function y(I,S,Y){let fe=1,oe=it(I);if((oe.width>Y||oe.height>Y)&&(fe=Y/Math.max(oe.width,oe.height)),fe<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let be=Math.floor(fe*oe.width),Me=Math.floor(fe*oe.height);f===void 0&&(f=g(be,Me));let ie=S?g(be,Me):f;return ie.width=be,ie.height=Me,ie.getContext("2d").drawImage(I,0,0,be,Me),tt("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+be+"x"+Me+")."),ie}else return"data"in I&&tt("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),I;return I}function b(I){return I.generateMipmaps}function M(I){n.generateMipmap(I)}function C(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(I,S,Y,fe,oe,be=!1){if(I!==null){if(n[I]!==void 0)return n[I];tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Me;fe&&(Me=e.get("EXT_texture_norm16"),Me||tt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=S;if(S===n.RED&&(Y===n.FLOAT&&(ie=n.R32F),Y===n.HALF_FLOAT&&(ie=n.R16F),Y===n.UNSIGNED_BYTE&&(ie=n.R8),Y===n.UNSIGNED_SHORT&&Me&&(ie=Me.R16_EXT),Y===n.SHORT&&Me&&(ie=Me.R16_SNORM_EXT)),S===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ie=n.R8UI),Y===n.UNSIGNED_SHORT&&(ie=n.R16UI),Y===n.UNSIGNED_INT&&(ie=n.R32UI),Y===n.BYTE&&(ie=n.R8I),Y===n.SHORT&&(ie=n.R16I),Y===n.INT&&(ie=n.R32I)),S===n.RG&&(Y===n.FLOAT&&(ie=n.RG32F),Y===n.HALF_FLOAT&&(ie=n.RG16F),Y===n.UNSIGNED_BYTE&&(ie=n.RG8),Y===n.UNSIGNED_SHORT&&Me&&(ie=Me.RG16_EXT),Y===n.SHORT&&Me&&(ie=Me.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ie=n.RG8UI),Y===n.UNSIGNED_SHORT&&(ie=n.RG16UI),Y===n.UNSIGNED_INT&&(ie=n.RG32UI),Y===n.BYTE&&(ie=n.RG8I),Y===n.SHORT&&(ie=n.RG16I),Y===n.INT&&(ie=n.RG32I)),S===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ie=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(ie=n.RGB16UI),Y===n.UNSIGNED_INT&&(ie=n.RGB32UI),Y===n.BYTE&&(ie=n.RGB8I),Y===n.SHORT&&(ie=n.RGB16I),Y===n.INT&&(ie=n.RGB32I)),S===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ie=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(ie=n.RGBA16UI),Y===n.UNSIGNED_INT&&(ie=n.RGBA32UI),Y===n.BYTE&&(ie=n.RGBA8I),Y===n.SHORT&&(ie=n.RGBA16I),Y===n.INT&&(ie=n.RGBA32I)),S===n.RGB&&(Y===n.UNSIGNED_SHORT&&Me&&(ie=Me.RGB16_EXT),Y===n.SHORT&&Me&&(ie=Me.RGB16_SNORM_EXT),Y===n.UNSIGNED_INT_5_9_9_9_REV&&(ie=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(ie=n.R11F_G11F_B10F)),S===n.RGBA){let se=be?Ra:It.getTransfer(oe);Y===n.FLOAT&&(ie=n.RGBA32F),Y===n.HALF_FLOAT&&(ie=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(ie=se===Xt?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT&&Me&&(ie=Me.RGBA16_EXT),Y===n.SHORT&&Me&&(ie=Me.RGBA16_SNORM_EXT),Y===n.UNSIGNED_SHORT_4_4_4_4&&(ie=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(ie=n.RGB5_A1)}return(ie===n.R16F||ie===n.R32F||ie===n.RG16F||ie===n.RG32F||ie===n.RGBA16F||ie===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function _(I,S){let Y;return I?S===null||S===yi||S===js?Y=n.DEPTH24_STENCIL8:S===li?Y=n.DEPTH32F_STENCIL8:S===Gr&&(Y=n.DEPTH24_STENCIL8,tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===yi||S===js?Y=n.DEPTH_COMPONENT24:S===li?Y=n.DEPTH_COMPONENT32F:S===Gr&&(Y=n.DEPTH_COMPONENT16),Y}function E(I,S){return b(I)===!0||I.isFramebufferTexture&&I.minFilter!==Mn&&I.minFilter!==Tn?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function U(I){let S=new WeakRef(I);i.get(I).__ref=S,d.add(S),v.register(I,S,S)}function D(I){let S=i.get(I).__ref;S!==void 0&&(d.delete(S),v.unregister(S))}function k(I){L(I.target)}function R(I){A(I.target)}function L(I){I.removeEventListener("dispose",k),D(I),O(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function A(I){I.removeEventListener("dispose",R),D(I),te(I)}function H(){for(let I of d){let S=I.deref();S!==void 0&&(S.isRenderTarget===!0?A(S):L(S))}d.clear(),u.clear()}function O(I){let S=i.get(I);if(S.__webglInit===void 0)return;let Y=I.source,fe=p.get(Y);if(fe){let oe=fe[S.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&z(I),Object.keys(fe).length===0&&p.delete(Y)}i.remove(I)}function z(I){let S=i.get(I);n.deleteTexture(S.__webglTexture);let Y=I.source,fe=p.get(Y);delete fe[S.__cacheKey],a.memory.textures--}function te(I){let S=i.get(I);S.__depthDisposeCallback&&S.__depthDisposeCallback();let Y=I.depthTexture;if(Y&&Y.renderTarget===I&&L(Y),I.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(S.__webglFramebuffer[oe]))for(let be=0;be<S.__webglFramebuffer[oe].length;be++)n.deleteFramebuffer(S.__webglFramebuffer[oe][be]);else n.deleteFramebuffer(S.__webglFramebuffer[oe]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[oe])}else{if(Array.isArray(S.__webglFramebuffer))for(let oe=0;oe<S.__webglFramebuffer.length;oe++)n.deleteFramebuffer(S.__webglFramebuffer[oe]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let oe=0;oe<S.__webglColorRenderbuffer.length;oe++)S.__webglColorRenderbuffer[oe]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[oe]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let fe=I.textures;for(let oe=0,be=fe.length;oe<be;oe++){let Me=i.get(fe[oe]);Me.__webglTexture&&(n.deleteTexture(Me.__webglTexture),a.memory.textures--),i.remove(fe[oe])}i.remove(I)}let V=0;function W(){V=0}function ee(){return V}function ce(I){V=I}function Re(){let I=V;return I>=s.maxTextures&&tt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,I}function j(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.mipmapsAutoUpdate),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function ge(I,S){let Y=i.get(I);if(I.isVideoTexture&&Yt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&Y.__version!==I.version){let fe=I.image;if(fe===null)tt("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)tt("WebGLRenderer: Texture marked for update but image is incomplete");else{we(Y,I,S);return}}else I.isExternalTexture&&(Y.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+S)}function Pe(I,S){let Y=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){we(Y,I,S);return}else I.isExternalTexture&&(Y.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+S)}function Xe(I,S){let Y=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){we(Y,I,S);return}t.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+S)}function Ae(I,S){let Y=i.get(I);if(I.version>0&&Y.__version!==I.version){Oe(Y,I,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+S)}let Ke={[ri]:n.REPEAT,[Si]:n.CLAMP_TO_EDGE,[xl]:n.MIRRORED_REPEAT},Vt={[Mn]:n.NEAREST,[$f]:n.NEAREST_MIPMAP_NEAREST,[ro]:n.NEAREST_MIPMAP_LINEAR,[Tn]:n.LINEAR,[$l]:n.LINEAR_MIPMAP_NEAREST,[es]:n.LINEAR_MIPMAP_LINEAR},Ye={[jf]:n.NEVER,[Uu]:n.ALWAYS,[Qf]:n.LESS,[Du]:n.LEQUAL,[ep]:n.EQUAL,[Nu]:n.GEQUAL,[tp]:n.GREATER,[np]:n.NOTEQUAL};function ht(I,S){if(S.type===li&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Tn||S.magFilter===$l||S.magFilter===ro||S.magFilter===es||S.minFilter===Tn||S.minFilter===$l||S.minFilter===ro||S.minFilter===es)&&tt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,Ke[S.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,Ke[S.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,Ke[S.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,Vt[S.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,Vt[S.minFilter]),S.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,Ye[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Mn||S.minFilter!==ro&&S.minFilter!==es||S.type===li&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function dt(I,S){let Y=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",k),U(S));let fe=S.source,oe=p.get(fe);oe===void 0&&(oe={},p.set(fe,oe));let be=j(S);if(be!==I.__cacheKey){oe[be]===void 0&&(oe[be]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),oe[be].usedTimes++;let Me=oe[I.__cacheKey];Me!==void 0&&(oe[I.__cacheKey].usedTimes--,Me.usedTimes===0&&z(S)),I.__cacheKey=be,I.__webglTexture=oe[be].texture}return Y}function ae(I,S,Y){return Math.floor(Math.floor(I/Y)/S)}function Se(I,S,Y,fe){let be=I.updateRanges;if(be.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,Y,fe,S.data);else{be.sort((N,re)=>N.start-re.start);let Me=0;for(let N=1;N<be.length;N++){let re=be[Me],ne=be[N],Te=re.start+re.count,ye=ae(ne.start,S.width,4),_e=ae(re.start,S.width,4);ne.start<=Te+1&&ye===_e&&ae(ne.start+ne.count-1,S.width,4)===ye?re.count=Math.max(re.count,ne.start+ne.count-re.start):(++Me,be[Me]=ne)}be.length=Me+1;let ie=t.getParameter(n.UNPACK_ROW_LENGTH),se=t.getParameter(n.UNPACK_SKIP_PIXELS),Ee=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let N=0,re=be.length;N<re;N++){let ne=be[N],Te=Math.floor(ne.start/4),ye=Math.ceil(ne.count/4),_e=Te%S.width,We=Math.floor(Te/S.width),ft=ye,pe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(n.UNPACK_SKIP_ROWS,We),t.texSubImage2D(n.TEXTURE_2D,0,_e,We,ft,pe,Y,fe,S.data)}I.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ie),t.pixelStorei(n.UNPACK_SKIP_PIXELS,se),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ee)}}function we(I,S,Y){let fe=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(fe=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(fe=n.TEXTURE_3D);let oe=dt(I,S),be=S.source;t.bindTexture(fe,I.__webglTexture,n.TEXTURE0+Y);let Me=i.get(be);if(be.version!==Me.__version||oe===!0){if(t.activeTexture(n.TEXTURE0+Y),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let pe=It.getPrimaries(It.workingColorSpace),qe=S.colorSpace===ns?null:It.getPrimaries(S.colorSpace),ut=S.colorSpace===ns||pe===qe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut)}t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let se=y(S.image,!1,s.maxTextureSize);se=$e(S,se);let Ee=r.convert(S.format,S.colorSpace),N=r.convert(S.type),re=T(S.internalFormat,Ee,N,S.normalized,S.colorSpace,S.isVideoTexture);ht(fe,S);let ne,Te=S.mipmaps,ye=S.isVideoTexture!==!0,_e=Me.__version===void 0||oe===!0,We=be.dataReady,ft=E(S,se);if(S.isDepthTexture)re=_(S.format===ts,S.type),_e&&(ye?t.texStorage2D(n.TEXTURE_2D,1,re,se.width,se.height):t.texImage2D(n.TEXTURE_2D,0,re,se.width,se.height,0,Ee,N,null));else if(S.isDataTexture)if(Te.length>0){ye&&_e&&t.texStorage2D(n.TEXTURE_2D,ft,re,Te[0].width,Te[0].height);for(let pe=0,qe=Te.length;pe<qe;pe++)ne=Te[pe],ye?We&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,ne.width,ne.height,Ee,N,ne.data):t.texImage2D(n.TEXTURE_2D,pe,re,ne.width,ne.height,0,Ee,N,ne.data);S.generateMipmaps=!1}else ye?(_e&&t.texStorage2D(n.TEXTURE_2D,ft,re,se.width,se.height),We&&Se(S,se,Ee,N)):t.texImage2D(n.TEXTURE_2D,0,re,se.width,se.height,0,Ee,N,se.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ye&&_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ft,re,Te[0].width,Te[0].height,se.depth);for(let pe=0,qe=Te.length;pe<qe;pe++)if(ne=Te[pe],S.format!==jn)if(Ee!==null)if(ye){if(We)if(S.layerUpdates.size>0){let ut=Xu(ne.width,ne.height,S.format,S.type);for(let Ie of S.layerUpdates){let Nt=ne.data.subarray(Ie*ut/ne.data.BYTES_PER_ELEMENT,(Ie+1)*ut/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,Ie,ne.width,ne.height,1,Ee,Nt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,ne.width,ne.height,se.depth,Ee,ne.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,pe,re,ne.width,ne.height,se.depth,0,ne.data,0,0);else tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ye?We&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,ne.width,ne.height,se.depth,Ee,N,ne.data):t.texImage3D(n.TEXTURE_2D_ARRAY,pe,re,ne.width,ne.height,se.depth,0,Ee,N,ne.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ye&&_e&&t.texStorage2D(n.TEXTURE_2D,ft,re,Te[0].width,Te[0].height);for(let pe=0,qe=Te.length;pe<qe;pe++)ne=Te[pe],S.format!==jn?Ee!==null?ye?We&&t.compressedTexSubImage2D(n.TEXTURE_2D,pe,0,0,ne.width,ne.height,Ee,ne.data):t.compressedTexImage2D(n.TEXTURE_2D,pe,re,ne.width,ne.height,0,ne.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?We&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,ne.width,ne.height,Ee,N,ne.data):t.texImage2D(n.TEXTURE_2D,pe,re,ne.width,ne.height,0,Ee,N,ne.data)}else if(S.isDataArrayTexture)if(ye){if(_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ft,re,se.width,se.height,se.depth),We)if(S.layerUpdates.size>0){let pe=Xu(se.width,se.height,S.format,S.type);for(let qe of S.layerUpdates){let ut=se.data.subarray(qe*pe/se.data.BYTES_PER_ELEMENT,(qe+1)*pe/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,qe,se.width,se.height,1,Ee,N,ut)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,Ee,N,se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,re,se.width,se.height,se.depth,0,Ee,N,se.data);else if(S.isData3DTexture)ye?(_e&&t.texStorage3D(n.TEXTURE_3D,ft,re,se.width,se.height,se.depth),We&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,Ee,N,se.data)):t.texImage3D(n.TEXTURE_3D,0,re,se.width,se.height,se.depth,0,Ee,N,se.data);else if(S.isFramebufferTexture){if(_e)if(ye)t.texStorage2D(n.TEXTURE_2D,ft,re,se.width,se.height);else{let pe=se.width,qe=se.height;for(let ut=0;ut<ft;ut++)t.texImage2D(n.TEXTURE_2D,ut,re,pe,qe,0,Ee,N,null),pe>>=1,qe>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in n){let pe=n.canvas;if(pe.hasAttribute("layoutsubtree")||pe.setAttribute("layoutsubtree","true"),se.parentNode!==pe){pe.appendChild(se),u.add(S),pe.onpaint=qe=>{let ut=qe.changedElements;for(let Ie of u)ut.includes(Ie.image)&&(Ie.needsUpdate=!0)},pe.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,se);else{let ut=n.RGBA,Ie=n.RGBA,Nt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ut,Ie,Nt,se)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Te.length>0){if(ye&&_e){let pe=it(Te[0]);t.texStorage2D(n.TEXTURE_2D,ft,re,pe.width,pe.height)}for(let pe=0,qe=Te.length;pe<qe;pe++)ne=Te[pe],ye?We&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,Ee,N,ne):t.texImage2D(n.TEXTURE_2D,pe,re,Ee,N,ne);S.generateMipmaps=!1}else if(ye){if(_e){let pe=it(se);t.texStorage2D(n.TEXTURE_2D,ft,re,pe.width,pe.height)}We&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ee,N,se)}else t.texImage2D(n.TEXTURE_2D,0,re,Ee,N,se);b(S)&&S.mipmapsAutoUpdate===!0&&M(fe),Me.__version=be.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function Oe(I,S,Y){if(S.image.length!==6)return;let fe=dt(I,S),oe=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+Y);let be=i.get(oe);if(oe.version!==be.__version||fe===!0){t.activeTexture(n.TEXTURE0+Y);let Me=It.getPrimaries(It.workingColorSpace),ie=S.colorSpace===ns?null:It.getPrimaries(S.colorSpace),se=S.colorSpace===ns||Me===ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let Ee=S.isCompressedTexture||S.image[0].isCompressedTexture,N=S.image[0]&&S.image[0].isDataTexture,re=[];for(let Ie=0;Ie<6;Ie++)!Ee&&!N?re[Ie]=y(S.image[Ie],!0,s.maxCubemapSize):re[Ie]=N?S.image[Ie].image:S.image[Ie],re[Ie]=$e(S,re[Ie]);let ne=re[0],Te=r.convert(S.format,S.colorSpace),ye=r.convert(S.type),_e=T(S.internalFormat,Te,ye,S.normalized,S.colorSpace),We=S.isVideoTexture!==!0,ft=be.__version===void 0||fe===!0,pe=oe.dataReady,qe=E(S,ne);ht(n.TEXTURE_CUBE_MAP,S);let ut;if(S.isDepthTexture){if(_e=_(S.format===ts,S.type),ft)if(We)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,_e,ne.width,ne.height);else for(let Ie=0;Ie<6;Ie++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,_e,ne.width,ne.height,0,Te,ye,null)}else if(Ee){We&&ft&&t.texStorage2D(n.TEXTURE_CUBE_MAP,qe,_e,ne.width,ne.height);for(let Ie=0;Ie<6;Ie++){ut=re[Ie].mipmaps;for(let Nt=0;Nt<ut.length;Nt++){let fn=ut[Nt];S.format!==jn?Te!==null?We?pe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Nt,0,0,fn.width,fn.height,Te,fn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Nt,_e,fn.width,fn.height,0,fn.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Nt,0,0,fn.width,fn.height,Te,ye,fn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Nt,_e,fn.width,fn.height,0,Te,ye,fn.data)}}}else{if(ut=S.mipmaps,We&&ft){ut.length>0&&qe++;let Ie=it(re[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,qe,_e,Ie.width,Ie.height)}for(let Ie=0;Ie<6;Ie++)if(N){We?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,re[Ie].width,re[Ie].height,Te,ye,re[Ie].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,_e,re[Ie].width,re[Ie].height,0,Te,ye,re[Ie].data);for(let Nt=0;Nt<ut.length;Nt++){let Mi=ut[Nt].image[Ie].image;We?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Nt+1,0,0,Mi.width,Mi.height,Te,ye,Mi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Nt+1,_e,Mi.width,Mi.height,0,Te,ye,Mi.data)}}else{We?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,Te,ye,re[Ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,_e,Te,ye,re[Ie]);for(let Nt=0;Nt<ut.length;Nt++){let fn=ut[Nt];We?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Nt+1,0,0,Te,ye,fn.image[Ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Nt+1,_e,Te,ye,fn.image[Ie])}}}b(S)&&S.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),be.__version=oe.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function Ce(I,S,Y,fe,oe,be){let Me=r.convert(Y.format,Y.colorSpace),ie=r.convert(Y.type),se=T(Y.internalFormat,Me,ie,Y.normalized,Y.colorSpace),Ee=i.get(S),N=i.get(Y);if(N.__renderTarget=S,!Ee.__hasExternalTextures){let re=Math.max(1,S.width>>be),ne=Math.max(1,S.height>>be);oe===n.TEXTURE_3D||oe===n.TEXTURE_2D_ARRAY?t.texImage3D(oe,be,se,re,ne,S.depth,0,Me,ie,null):t.texImage2D(oe,be,se,re,ne,0,Me,ie,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),ve(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,oe,N.__webglTexture,0,kt(S)):(oe===n.TEXTURE_2D||oe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,fe,oe,N.__webglTexture,be),t.bindFramebuffer(n.FRAMEBUFFER,null)}function at(I,S,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,I),S.depthBuffer){let fe=S.depthTexture,oe=fe&&fe.isDepthTexture?fe.type:null,be=_(S.stencilBuffer,oe),Me=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ve(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,kt(S),be,S.width,S.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,kt(S),be,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,be,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Me,n.RENDERBUFFER,I)}else{let fe=S.textures;for(let oe=0;oe<fe.length;oe++){let be=fe[oe],Me=r.convert(be.format,be.colorSpace),ie=r.convert(be.type),se=T(be.internalFormat,Me,ie,be.normalized,be.colorSpace);ve(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,kt(S),se,S.width,S.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,kt(S),se,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,se,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ve(I,S,Y){let fe=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let oe=i.get(S.depthTexture);oe.__renderTarget=S;let be=fe?S.depthTexture.image[0]:S.depthTexture.image;(!oe.__webglTexture||be.width!==S.width||be.height!==S.height)&&(be.width=S.width,be.height=S.height,S.depthTexture.needsUpdate=!0),fe?Ae(S.depthTexture,0):ge(S.depthTexture,0);let Me=oe.__webglTexture,ie=kt(S),se=fe?n.TEXTURE_CUBE_MAP_POSITIVE_X+Y:n.TEXTURE_2D,Ee=S.depthTexture.format===ts?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===Ki)ve(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ee,se,Me,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,Ee,se,Me,0);else if(S.depthTexture.format===ts)ve(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ee,se,Me,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,Ee,se,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function lt(I){let S=i.get(I),Y=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let fe=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),fe){let oe=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,fe.removeEventListener("dispose",oe)};fe.addEventListener("dispose",oe),S.__depthDisposeCallback=oe}S.__boundDepthTexture=fe}if(I.depthTexture&&!S.__autoAllocateDepthBuffer)if(Y)for(let fe=0;fe<6;fe++)Ve(S.__webglFramebuffer[fe],I,fe);else I.texture.mipmaps.length>0?Ve(S.__webglFramebuffer[0],I,0):Ve(S.__webglFramebuffer,I,0);else if(Y){S.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[fe]),S.__webglDepthbuffer[fe]===void 0)S.__webglDepthbuffer[fe]=n.createRenderbuffer(),at(S.__webglDepthbuffer[fe],I,!1);else{let oe=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=S.__webglDepthbuffer[fe];n.bindRenderbuffer(n.RENDERBUFFER,be),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,be)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),at(S.__webglDepthbuffer,I,!1);else{let oe=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,be),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,be)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function nt(I,S,Y){let fe=i.get(I);S!==void 0&&Ce(fe.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&lt(I)}function Tt(I){let S=I.texture,Y=i.get(I),fe=i.get(S);I.addEventListener("dispose",R),U(I);let oe=I.textures,be=I.isWebGLCubeRenderTarget===!0,Me=oe.length>1;if(Me||(fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture()),fe.__version=S.version,a.memory.textures++),be){Y.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(S.mipmaps.length>0){Y.__webglFramebuffer[ie]=[];for(let se=0;se<S.mipmaps.length;se++)Y.__webglFramebuffer[ie][se]=n.createFramebuffer()}else Y.__webglFramebuffer[ie]=n.createFramebuffer()}else{if(S.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ie=0;ie<S.mipmaps.length;ie++)Y.__webglFramebuffer[ie]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(Me)for(let ie=0,se=oe.length;ie<se;ie++){let Ee=i.get(oe[ie]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&ve(I)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ie=0;ie<oe.length;ie++){let se=oe[ie];Y.__webglColorRenderbuffer[ie]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[ie]);let Ee=r.convert(se.format,se.colorSpace),N=r.convert(se.type),re=T(se.internalFormat,Ee,N,se.normalized,se.colorSpace,I.isXRRenderTarget===!0),ne=kt(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,re,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.RENDERBUFFER,Y.__webglColorRenderbuffer[ie])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),at(Y.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(be){t.bindTexture(n.TEXTURE_CUBE_MAP,fe.__webglTexture),ht(n.TEXTURE_CUBE_MAP,S);for(let ie=0;ie<6;ie++)if(S.mipmaps.length>0)for(let se=0;se<S.mipmaps.length;se++)Ce(Y.__webglFramebuffer[ie][se],I,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,se);else Ce(Y.__webglFramebuffer[ie],I,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);b(S)?M(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(Me){for(let ie=0,se=oe.length;ie<se;ie++){let Ee=oe[ie],N=i.get(Ee),re=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(re=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(re,N.__webglTexture),ht(re,Ee),Ce(Y.__webglFramebuffer,I,Ee,n.COLOR_ATTACHMENT0+ie,re,0),b(Ee)&&M(re)}t.unbindTexture()}else{let ie=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ie=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ie,fe.__webglTexture),ht(ie,S),S.mipmaps.length>0)for(let se=0;se<S.mipmaps.length;se++)Ce(Y.__webglFramebuffer[se],I,S,n.COLOR_ATTACHMENT0,ie,se);else Ce(Y.__webglFramebuffer,I,S,n.COLOR_ATTACHMENT0,ie,0);b(S)?M(ie):S.mipmaps.length>0&&n.texParameteri(ie,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&lt(I)}function G(I){let S=I.textures;for(let Y=0,fe=S.length;Y<fe;Y++){let oe=S[Y];if(b(oe)&&oe.mipmapsAutoUpdate===!0){let be=C(I),Me=i.get(oe).__webglTexture;t.bindTexture(be,Me),M(be),t.unbindTexture()}}}let Rt=[];function st(I){if(I.samples>0){if(ve(I)===!1){let S=I.textures,Y=I.width,fe=I.height,oe=n.COLOR_BUFFER_BIT,be=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=i.get(I),ie=S.length>1;if(ie)for(let Ee=0;Ee<S.length;Ee++)t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let Ee=0;Ee<S.length;Ee++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(oe|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(oe|=n.STENCIL_BUFFER_BIT)),ie){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Me.__webglColorRenderbuffer[Ee]);let N=i.get(S[Ee]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,N,0)}n.blitFramebuffer(0,0,Y,fe,0,0,Y,fe,oe,n.NEAREST),l===!0&&(Rt.length=0,Rt.push(n.COLOR_ATTACHMENT0+Ee),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Rt.push(be),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Rt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ie)for(let Ee=0;Ee<S.length;Ee++){t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,Me.__webglColorRenderbuffer[Ee]);let N=i.get(S[Ee]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,N,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let S=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function kt(I){return Math.min(s.maxSamples,I.samples)}function ve(I){let S=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Yt(I){let S=a.render.frame;h.get(I)!==S&&(h.set(I,S),I.update())}function $e(I,S){let Y=I.colorSpace,fe=I.format,oe=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Y!==Aa&&Y!==ns&&(It.getTransfer(Y)===Xt?(fe!==jn||oe!==Hn)&&tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",Y)),S}function it(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Re,this.resetTextureUnits=W,this.getTextureUnits=ee,this.setTextureUnits=ce,this.setTexture2D=ge,this.setTexture2DArray=Pe,this.setTexture3D=Xe,this.setTextureCube=Ae,this.rebindTextures=nt,this.setupRenderTarget=Tt,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=ve,this.dispose=H}function zv(n,e){function t(i,s=ns){let r,a=It.getTransfer(s);if(i===Hn)return n.UNSIGNED_BYTE;if(i===Jl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Kl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Cu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Pu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Au)return n.BYTE;if(i===Ru)return n.SHORT;if(i===Gr)return n.UNSIGNED_SHORT;if(i===Zl)return n.INT;if(i===yi)return n.UNSIGNED_INT;if(i===li)return n.FLOAT;if(i===_i)return n.HALF_FLOAT;if(i===Iu)return n.ALPHA;if(i===Lu)return n.RGB;if(i===jn)return n.RGBA;if(i===Ki)return n.DEPTH_COMPONENT;if(i===ts)return n.DEPTH_STENCIL;if(i===jl)return n.RED;if(i===Ql)return n.RED_INTEGER;if(i===Es)return n.RG;if(i===ec)return n.RG_INTEGER;if(i===tc)return n.RGBA_INTEGER;if(i===ao||i===oo||i===lo||i===co)if(a===Xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===oo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===co)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===nc||i===ic||i===sc||i===rc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===nc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ic)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===sc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===rc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ac||i===oc||i===lc||i===cc||i===hc||i===ho||i===uc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ac||i===oc)return a===Xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===lc)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===cc)return r.COMPRESSED_R11_EAC;if(i===hc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ho)return r.COMPRESSED_RG11_EAC;if(i===uc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===dc||i===fc||i===pc||i===mc||i===gc||i===xc||i===yc||i===_c||i===vc||i===Mc||i===bc||i===Sc||i===wc||i===Ec)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===dc)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===fc)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===pc)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===mc)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===gc)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xc)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===yc)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_c)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===vc)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Mc)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===bc)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Sc)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===wc)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ec)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Tc||i===Ac||i===Rc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Tc)return a===Xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ac)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Rc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Cc||i===Pc||i===uo||i===Ic)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Cc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Pc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===uo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ic)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===js?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Hv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,rd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ba(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Jn({vertexShader:Hv,fragmentShader:Gv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Lt(new An(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ad=class extends Ei{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,d=null,v=typeof XRWebGLBinding<"u",m=new rd,g={},y=t.getContextAttributes(),b=null,M=null,C=[],T=[],_=new ue,E=null,U=null,D=new En;D.viewport=new Zt;let k=new En;k.viewport=new Zt;let R=[D,k],L=new Vl,A=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ge=C[j];return ge===void 0&&(ge=new Ir,C[j]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(j){let ge=C[j];return ge===void 0&&(ge=new Ir,C[j]=ge),ge.getGripSpace()},this.getHand=function(j){let ge=C[j];return ge===void 0&&(ge=new Ir,C[j]=ge),ge.getHandSpace()};function O(j){let ge=T.indexOf(j.inputSource);if(ge===-1)return;let Pe=C[ge];Pe!==void 0&&(Pe.update(j.inputSource,j.frame,c||a),Pe.dispatchEvent({type:j.type,data:j.inputSource}))}function z(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",te);for(let j=0;j<C.length;j++){let ge=T[j];ge!==null&&(T[j]=null,C[j].disconnect(ge))}A=null,H=null,m.reset();for(let j in g)delete g[j];if(e.setRenderTarget(b),p=null,f=null,u=null,s=null,M=null,Re.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(_.width,_.height,!1),U!==null){let j=U.camera;j.fov=U.fov,j.zoom=U.zoom,j.updateProjectionMatrix(),U=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",z),s.addEventListener("inputsourceschange",te),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pe=null,Xe=null,Ae=null;y.depth&&(Ae=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Pe=y.stencil?ts:Ki,Xe=y.stencil?js:yi);let Ke={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ke),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new $n(f.textureWidth,f.textureHeight,{format:jn,type:Hn,depthTexture:new Qi(f.textureWidth,f.textureHeight,Xe,void 0,void 0,void 0,void 0,void 0,void 0,Pe),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Pe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Pe),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new $n(p.framebufferWidth,p.framebufferHeight,{format:jn,type:Hn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Re.setContext(s),Re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function te(j){for(let ge=0;ge<j.removed.length;ge++){let Pe=j.removed[ge],Xe=T.indexOf(Pe);Xe>=0&&(T[Xe]=null,C[Xe].disconnect(Pe))}for(let ge=0;ge<j.added.length;ge++){let Pe=j.added[ge],Xe=T.indexOf(Pe);if(Xe===-1){for(let Ke=0;Ke<C.length;Ke++)if(Ke>=T.length){T.push(Pe),Xe=Ke;break}else if(T[Ke]===null){T[Ke]=Pe,Xe=Ke;break}if(Xe===-1)break}let Ae=C[Xe];Ae&&Ae.connect(Pe)}}function V(j,ge){ge===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ge.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ge=j.near,Pe=j.far;m.texture!==null&&(m.depthNear>0&&(ge=m.depthNear),m.depthFar>0&&(Pe=m.depthFar)),L.near=k.near=D.near=ge,L.far=k.far=D.far=Pe,(A!==L.near||H!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),A=L.near,H=L.far),L.layers.mask=j.layers.mask|6,D.layers.mask=L.layers.mask&-5,k.layers.mask=L.layers.mask&-3;let Xe=j.parent,Ae=L.cameras;V(L,Xe);for(let Ke=0;Ke<Ae.length;Ke++)V(Ae[Ke],Xe);L.projectionMatrix.copy(D.projectionMatrix),L.projectionMatrixInverse.copy(D.projectionMatrixInverse),U===null&&j.isPerspectiveCamera&&(U={camera:j,fov:j.fov,zoom:j.zoom}),W(j,L,Xe)};function W(j,ge,Pe){Pe===null?j.matrix.copy(ge.matrixWorld):(j.matrix.copy(Pe.matrixWorld),j.matrix.invert(),j.matrix.multiply(ge.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ge.projectionMatrix),j.projectionMatrixInverse.copy(ge.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=zs*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(j){return g[j]};let ee=null;function ce(j,ge){if(h=ge.getViewerPose(c||a),d=ge,h!==null){let Pe=h.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let Xe=!1;Pe.length!==L.cameras.length&&(L.cameras.length=0,Xe=!0);for(let Ye=0;Ye<Pe.length;Ye++){let ht=Pe[Ye],dt=null;if(p!==null)dt=p.getViewport(ht);else{let Se=u.getViewSubImage(f,ht);dt=Se.viewport,Ye===0&&(e.setRenderTargetTextures(M,Se.colorTexture,Se.depthStencilTexture),e.setRenderTarget(M))}let ae=R[Ye];ae===void 0&&(ae=new En,ae.layers.enable(Ye),ae.viewport=new Zt,R[Ye]=ae),ae.matrix.fromArray(ht.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(ht.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(dt.x,dt.y,dt.width,dt.height),Ye===0&&(L.matrix.copy(ae.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Xe===!0&&L.cameras.push(ae)}let Ae=s.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let Ye=u.getDepthInformation(Pe[0]);Ye&&Ye.isValid&&Ye.texture&&m.init(Ye,s.renderState)}if(Ae&&Ae.includes("camera-access")&&v){e.state.unbindTexture(),u=i.getBinding();for(let Ye=0;Ye<Pe.length;Ye++){let ht=Pe[Ye].camera;if(ht){let dt=g[ht];dt||(dt=new Ba,g[ht]=dt);let ae=u.getCameraImage(ht);dt.sourceTexture=ae}}}}for(let Pe=0;Pe<C.length;Pe++){let Xe=T[Pe],Ae=C[Pe];Xe!==null&&Ae!==void 0&&Ae.update(Xe,ge,c||a)}ee&&ee(j,ge),ge.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ge}),d=null}let Re=new kp;Re.setAnimationLoop(ce),this.setAnimationLoop=function(j){ee=j},this.dispose=function(){}}},Vv=new qt,Zp=new ot;Zp.set(-1,0,0,0,1,0,0,0,1);function Wv(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Gu(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,b,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&p(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),d(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,y,b):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Rn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Rn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=e.get(g),b=y.envMap,M=y.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(Vv.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Zp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=b*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Rn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Xv(n,e,t,i){let s={},r={};function a(y,b){let M=b.program;i.uniformBlockBinding(y,M,s[y.id])}function o(y,b){let M=s[y.id];M===void 0&&(d(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",m));let C=b.program;i.updateUBOMapping(y,C);let T=e.render.frame;r[y.id]!==T&&(c(y),r[y.id]=T)}function l(y){let b=n.createBuffer(),M=y.__size,C=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,M,C),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(y){let b=s[y.id],M=y.uniforms,C=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let T=0,_=M.length;T<_;T++){let E=M[T];if(Array.isArray(E))for(let U=0,D=E.length;U<D;U++)h(E[U],T,U,C);else h(E,T,0,C)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,b,M,C){if(f(y,b,M,C)===!0){let T=y.__offset,_=y.value;if(Array.isArray(_)){let E=0;for(let U=0;U<_.length;U++){let D=_[U],k=v(D,!0);u(D,y.__data,E),E+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,y.__data)}}function u(y,b,M){typeof y=="number"||typeof y=="boolean"?b[M]=y:y.isMatrix3?(b[M]=y.elements[0],b[M+1]=y.elements[1],b[M+2]=y.elements[2],b[M+3]=0,b[M+4]=y.elements[3],b[M+5]=y.elements[4],b[M+6]=y.elements[5],b[M+7]=0,b[M+8]=y.elements[6],b[M+9]=y.elements[7],b[M+10]=y.elements[8],b[M+11]=0):ArrayBuffer.isView(y)?b.set(y.subarray(0,b.length-M),M):y.toArray(b,M)}function f(y,b,M,C){let T=y.value,_=b+"_"+M;if(Array.isArray(T)){C[_]===void 0&&(C[_]=[]);let E=C[_],U=!1;for(let D=0;D<T.length;D++)p(T[D],E,D)===!0&&(U=!0);return U}return p(T,C,_)}function p(y,b,M){if(b[M]===void 0)return typeof y=="number"||typeof y=="boolean"?b[M]=y:ArrayBuffer.isView(y)?b[M]=y.slice():b[M]=y.clone(),!0;{let C=b[M];if(typeof y=="number"||typeof y=="boolean"){if(C!==y)return b[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(C.equals(y)===!1)return C.copy(y),!0}}return!1}function d(y){let b=y.uniforms,M=0,C=16;for(let _=0,E=b.length;_<E;_++){let U=Array.isArray(b[_])?b[_]:[b[_]];for(let D=0,k=U.length;D<k;D++){let R=U[D],L=Array.isArray(R.value)?R.value:[R.value],A=Array.isArray(b[_])||Array.isArray(R.value),H=M;for(let z=0,te=L.length;z<te;z++){let V=L[z],W=v(V,A),ee=M%C,ce=ee%W.boundary,Re=ee+ce;M+=ce,Re!==0&&C-Re<W.storage&&(M+=C-Re),z===0&&(H=M),M+=W.storage}let O=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new O((M-H)/Float32Array.BYTES_PER_ELEMENT),R.__offset=H}}let T=M%C;return T>0&&(M+=C-T),y.__size=M,y.__cache={},this}function v(y,b){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?tt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):tt("WebGLRenderer: Unsupported uniform value type.",y),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(y){let b=y.target;b.removeEventListener("dispose",m),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:g}}var qv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Li=null;function Yv(){return Li===null&&(Li=new Gs(qv,16,16,Es,_i),Li.name="DFG_LUT",Li.minFilter=Tn,Li.magFilter=Tn,Li.wrapS=Si,Li.wrapT=Si,Li.generateMipmaps=!1,Li.needsUpdate=!0),Li}var Nc=class{constructor(e={}){let{canvas:t=sp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=Hn}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let v=p,m=new Set([tc,ec,Ql]),g=new Set([Hn,yi,Gr,js,Jl,Kl]),y=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},C=null,T=null,_=[],E=[],U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,k=!1,R=null,L=null,A=null,H=null;this._outputColorSpace=nn;let O=0,z=0,te=null,V=-1,W=null,ee=new Zt,ce=new Zt,Re=null,j=new Ze(0),ge=0,Pe=t.width,Xe=t.height,Ae=1,Ke=null,Vt=null,Ye=new Zt(0,0,Pe,Xe),ht=new Zt(0,0,Pe,Xe),dt=!1,ae=new gs,Se=new bl,we=!1,Oe=!1,Ce=new qt,at=new F,Ve=new Zt,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function Tt(){return te===null?Ae:1}let G=i;function Rt(w,B){return t.getContext(w,B)}let st,kt,ve,Yt,$e,it,I,S,Y,fe,oe,be,Me,ie,se,Ee,N,re,ne,Te,ye,_e,We;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",qe,!1),t.addEventListener("webglcontextrestored",ut,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),G===null){let B="webgl2";if(G=Rt(B,w),G===null)throw Rt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ft()}catch(w){throw t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",ut,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),rt("WebGLRenderer: "+w.message),w}function ft(){st=new s_(G),st.init(),ye=new zv(G,st),kt=new Yy(G,st,e,ye),ve=new Bv(G,st),kt.reversedDepthBuffer&&f&&ve.buffers.depth.setReversed(!0),L=G.createFramebuffer(),A=G.createFramebuffer(),H=G.createFramebuffer(),Yt=new o_(G),$e=new wv,it=new kv(G,st,ve,$e,kt,ye,Yt),I=new i_(D),S=new cg(G),_e=new Xy(G,S),Y=new r_(G,S,Yt,_e),fe=new c_(G,Y,S,_e,Yt),re=new l_(G,kt,it),se=new $y($e),oe=new Sv(D,I,st,kt,_e,se),be=new Wv(D,$e),Me=new Tv,ie=new Lv(st),N=new Wy(D,I,ve,fe,d,l),Ee=new Ov(D,fe,kt),We=new Xv(G,Yt,kt,ve),ne=new qy(G,st,Yt),Te=new a_(G,st,Yt),Yt.programs=oe.programs,D.capabilities=kt,D.extensions=st,D.properties=$e,D.renderLists=Me,D.shadowMap=Ee,D.state=ve,D.info=Yt}v!==Hn&&(U=new u_(v,t.width,t.height,o,s,r));let pe=new ad(D,G);this.xr=pe,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let w=st.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=st.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Ae},this.setPixelRatio=function(w){w!==void 0&&(Ae=w,this.setSize(Pe,Xe,!1))},this.getSize=function(w){return w.set(Pe,Xe)},this.setSize=function(w,B,Q=!0){if(pe.isPresenting){tt("WebGLRenderer: Can't change size while VR device is presenting.");return}Pe=w,Xe=B,t.width=Math.floor(w*Ae),t.height=Math.floor(B*Ae),Q===!0&&(t.style.width=w+"px",t.style.height=B+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(Pe*Ae,Xe*Ae).floor()},this.setDrawingBufferSize=function(w,B,Q){Pe=w,Xe=B,Ae=Q,t.width=Math.floor(w*Q),t.height=Math.floor(B*Q),this.setViewport(0,0,w,B)},this.setEffects=function(w){if(v===Hn){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let B=0;B<w.length;B++)if(w[B].isOutputPass===!0){tt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ee)},this.getViewport=function(w){return w.copy(Ye)},this.setViewport=function(w,B,Q,X){w.isVector4?Ye.set(w.x,w.y,w.z,w.w):Ye.set(w,B,Q,X),ve.viewport(ee.copy(Ye).multiplyScalar(Tt()).round())},this.getScissor=function(w){return w.copy(ht)},this.setScissor=function(w,B,Q,X){w.isVector4?ht.set(w.x,w.y,w.z,w.w):ht.set(w,B,Q,X),ve.scissor(ce.copy(ht).multiplyScalar(Tt()).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(w){ve.setScissorTest(dt=w)},this.setOpaqueSort=function(w){Ke=w},this.setTransparentSort=function(w){Vt=w},this.getClearColor=function(w){return w.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(w=!0,B=!0,Q=!0){let X=0;if(w){let q=!1;if(te!==null){let xe=te.texture.format;q=m.has(xe)}if(q){let xe=te.texture.type,Be=g.has(xe),le=N.getClearColor(),de=N.getClearAlpha(),Le=le.r,Qe=le.g,pt=le.b;Be?(y[0]=Le,y[1]=Qe,y[2]=pt,y[3]=de,G.clearBufferuiv(G.COLOR,0,y)):(b[0]=Le,b[1]=Qe,b[2]=pt,b[3]=de,G.clearBufferiv(G.COLOR,0,b))}else X|=G.COLOR_BUFFER_BIT}B&&(X|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(X|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&G.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),R=w},this.dispose=function(){t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",ut,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),N.dispose(),Me.dispose(),ie.dispose(),it.dispose(),$e.dispose(),I.dispose(),fe.dispose(),Y.dispose(),_e.dispose(),We.dispose(),oe.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",Wn),pe.removeEventListener("sessionend",To),Oi.stop()};function qe(w){w.preventDefault(),Ou("WebGLRenderer: Context Lost."),k=!0}function ut(){Ou("WebGLRenderer: Context Restored."),k=!1;let w=Yt.autoReset,B=Ee.enabled,Q=Ee.autoUpdate,X=Ee.needsUpdate,q=Ee.type;ft(),Yt.autoReset=w,Ee.enabled=B,Ee.autoUpdate=Q,Ee.needsUpdate=X,Ee.type=q}function Ie(w){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Nt(w){let B=w.target;B.removeEventListener("dispose",Nt),fn(B)}function fn(w){Mi(w),$e.remove(w)}function Mi(w){let B=$e.get(w).programs;B!==void 0&&(B.forEach(function(Q){oe.releaseProgram(Q)}),w.isShaderMaterial&&oe.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,Q,X,q,xe){B===null&&(B=lt);let Be=q.isMesh&&q.matrixWorld.determinantAffine()<0,le=Ct(w,B,Q,X,q);ve.setMaterial(X,Be);let de=Q.index,Le=1;if(X.wireframe===!0){if(de=Y.getWireframeAttribute(Q),de===void 0)return;Le=2}let Qe=Q.drawRange,pt=Q.attributes.position,ke=Qe.start*Le,ze=(Qe.start+Qe.count)*Le;xe!==null&&(ke=Math.max(ke,xe.start*Le),ze=Math.min(ze,(xe.start+xe.count)*Le)),de!==null?(ke=Math.max(ke,0),ze=Math.min(ze,de.count)):pt!=null&&(ke=Math.max(ke,0),ze=Math.min(ze,pt.count));let Et=ze-ke;if(Et<0||Et===1/0)return;_e.setup(q,X,le,Q,de);let Pt,tn=ne;if(de!==null&&(Pt=S.get(de),tn=Te,tn.setIndex(Pt)),q.isMesh)X.wireframe===!0?(ve.setLineWidth(X.wireframeLinewidth*Tt()),tn.setMode(G.LINES)):tn.setMode(G.TRIANGLES);else if(q.isLine){let Cn=X.linewidth;Cn===void 0&&(Cn=1),ve.setLineWidth(Cn*Tt()),q.isLineSegments?tn.setMode(G.LINES):q.isLineLoop?tn.setMode(G.LINE_LOOP):tn.setMode(G.LINE_STRIP)}else q.isPoints?tn.setMode(G.POINTS):q.isSprite&&tn.setMode(G.TRIANGLES);if(q.isBatchedMesh)if(st.get("WEBGL_multi_draw"))tn.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Cn=q._multiDrawStarts,Ge=q._multiDrawCounts,Un=q._multiDrawCount,Ht=de?S.get(de).bytesPerElement:1,Ps=$e.get(X).currentProgram.getUniforms();for(let Pn=0;Pn<Un;Pn++)Ps.setValue(G,"_gl_DrawID",Pn),tn.render(Cn[Pn]/Ht,Ge[Pn])}else if(q.isInstancedMesh)tn.renderInstances(ke,Et,q.count);else if(Q.isInstancedBufferGeometry){let Cn=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ge=Math.min(Q.instanceCount,Cn);tn.renderInstances(ke,Et,Ge)}else tn.render(ke,Et)};function or(w,B,Q,X){R!==null&&w.isNodeMaterial&&R.setObject(X,w),we===!0&&se.setState(w,Q,!1),w.transparent===!0&&w.side===ln&&w.forceSinglePass===!1?(w.side=Rn,w.needsUpdate=!0,Ue(w,B,X),w.side=ws,w.needsUpdate=!0,Ue(w,B,X),w.side=ln):Ue(w,B,X)}this.compile=function(w,B,Q=null){Q===null&&(Q=w),R!==null&&R.renderStart(w,B,Q),T=ie.get(Q),T.init(B),E.push(T),Q.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(T.pushLight(q),q.castShadow&&T.pushShadow(q))}),w!==Q&&w.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(T.pushLight(q),q.castShadow&&T.pushShadow(q))}),T.setupLights(),R!==null&&R.updateLights(T.state.lightsArray),Oe=this.localClippingEnabled,we=se.init(this.clippingPlanes,Oe),we===!0&&se.setGlobalState(this.clippingPlanes,B),R!==null&&Ee.render(T.state.shadowsArray,Q,B);let X=new Set;return w.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let xe=q.material;if(xe)if(Array.isArray(xe))for(let Be=0;Be<xe.length;Be++){let le=xe[Be];or(le,Q,B,q),X.add(le)}else or(xe,Q,B,q),X.add(xe)}),T=E.pop(),R!==null&&R.renderEnd(),X},this.compileAsync=function(w,B,Q=null){let X=this.compile(w,B,Q);return new Promise(q=>{function xe(){if(X.forEach(function(Be){let de=$e.get(Be).currentProgram;(de===void 0||de.isReady())&&X.delete(Be)}),X.size===0){q(w);return}setTimeout(xe,10)}st.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let na=null;function nh(w){na&&na(w)}function Wn(){Oi.stop()}function To(){Oi.start()}let Oi=new kp;Oi.setAnimationLoop(nh),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(w){na=w,pe.setAnimationLoop(w),w===null?Oi.stop():Oi.start()},pe.addEventListener("sessionstart",Wn),pe.addEventListener("sessionend",To),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;R!==null&&R.renderStart(w,B);let Q=pe.enabled===!0&&pe.isPresenting===!0,X=U!==null&&(te===null||Q)&&U.begin(D,te);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(B),B=pe.getCamera()),w.isScene===!0&&w.onBeforeRender(D,w,B,te),T=ie.get(w,E.length),T.init(B),T.state.textureUnits=it.getTextureUnits(),E.push(T),Ce.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?Se.setFromArrayCamera(B):ae.setFromProjectionMatrix(Ce,si,B.reversedDepth),Oe=this.localClippingEnabled,we=se.init(this.clippingPlanes,Oe),C=Me.get(w,_.length),C.init(),_.push(C),this.info.render.frame++,pe.enabled===!0&&pe.isPresenting===!0){let Be=D.xr.getDepthSensingMesh();Be!==null&&ia(Be,B,-1/0,D.sortObjects)}ia(w,B,0,D.sortObjects),C.finish(),R!==null&&R.updateLights(T.state.lightsArray),D.sortObjects===!0&&C.sort(Ke,Vt),nt=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,nt&&N.addToRenderList(C,w),this.info.autoReset===!0&&this.info.reset(),we===!0&&se.beginShadows();let q=T.state.shadowsArray;if(Ee.render(q,w,B),we===!0&&se.endShadows(),(X&&U.hasRenderPass())===!1){let Be=C.opaque,le=C.transmissive;if(T.setupLights(),B.isArrayCamera){let de=B.cameras;if(le.length>0)for(let Le=0,Qe=de.length;Le<Qe;Le++){let pt=de[Le];K(Be,le,w,pt)}nt&&N.render(w);for(let Le=0,Qe=de.length;Le<Qe;Le++){let pt=de[Le];J(C,w,pt,pt.viewport)}}else le.length>0&&K(Be,le,w,B),nt&&N.render(w),J(C,w,B)}te!==null&&z===0&&(it.updateMultisampleRenderTarget(te),it.updateRenderTargetMipmap(te)),X&&U.end(D),w.isScene===!0&&w.onAfterRender(D,w,B),_e.resetDefaultState(),V=-1,W=null,E.pop(),E.length>0?(T=E[E.length-1],it.setTextureUnits(T.state.textureUnits),we===!0&&se.setGlobalState(D.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?C=_[_.length-1]:C=null,R!==null&&R.renderEnd()};function ia(w,B,Q,X){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)Q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){let Be=B.isArrayCamera?Se:ae;if(!w.frustumCulled||w.intersectsFrustum(Be)){X&&Ve.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ce);let le=fe.update(w),de=w.material;de.visible&&C.push(w,le,de,Q,Ve.z,null,B)}}else if(w.isMesh||w.isLine||w.isPoints){let Be=B.isArrayCamera?Se:ae;if(!w.frustumCulled||w.intersectsFrustum(Be)){let le=fe.update(w),de=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ve.copy(w.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),Ve.copy(le.boundingSphere.center)),Ve.applyMatrix4(w.matrixWorld).applyMatrix4(Ce)),Array.isArray(de)){let Le=le.groups;for(let Qe=0,pt=Le.length;Qe<pt;Qe++){let ke=Le[Qe],ze=de[ke.materialIndex];ze&&ze.visible&&C.push(w,le,ze,Q,Ve.z,ke,B)}}else de.visible&&C.push(w,le,de,Q,Ve.z,null,B)}}}let xe=w.children;for(let Be=0,le=xe.length;Be<le;Be++)ia(xe[Be],B,Q,X)}function J(w,B,Q,X){let{opaque:q,transmissive:xe,transparent:Be}=w;T.setupLightsView(Q),we===!0&&se.setGlobalState(D.clippingPlanes,Q),X&&ve.viewport(ee.copy(X)),q.length>0&&he(q,B,Q),xe.length>0&&he(xe,B,Q),Be.length>0&&he(Be,B,Q),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function K(w,B,Q,X){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[X.id]===void 0){let ke=st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[X.id]=new $n(1,1,{generateMipmaps:!0,type:ke?_i:Hn,minFilter:es,samples:Math.max(4,kt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:It.workingColorSpace})}let xe=T.state.transmissionRenderTarget[X.id],Be=X.viewport||ee;xe.setSize(Be.z*D.transmissionResolutionScale,Be.w*D.transmissionResolutionScale);let le=D.getRenderTarget(),de=D.getActiveCubeFace(),Le=D.getActiveMipmapLevel();D.setRenderTarget(xe),D.getClearColor(j),ge=D.getClearAlpha(),ge<1&&D.setClearColor(16777215,.5),D.clear(),nt&&N.render(Q);let Qe=D.toneMapping;D.toneMapping=Ii;let pt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),T.setupLightsView(X),we===!0&&se.setGlobalState(D.clippingPlanes,X),he(w,Q,X),it.updateMultisampleRenderTarget(xe),it.updateRenderTargetMipmap(xe),st.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let ze=0,Et=B.length;ze<Et;ze++){let Pt=B[ze],{object:tn,geometry:Cn,material:Ge,group:Un}=Pt;if(Ge.side===ln&&tn.layers.test(X.layers)){let Ht=Ge.side;Ge.side=Rn,Ge.needsUpdate=!0,Ne(tn,Q,X,Cn,Ge,Un),Ge.side=Ht,Ge.needsUpdate=!0,ke=!0}}ke===!0&&(it.updateMultisampleRenderTarget(xe),it.updateRenderTargetMipmap(xe))}D.setRenderTarget(le,de,Le),D.setClearColor(j,ge),pt!==void 0&&(X.viewport=pt),D.toneMapping=Qe}function he(w,B,Q){let X=B.isScene===!0?B.overrideMaterial:null;for(let q=0,xe=w.length;q<xe;q++){let Be=w[q],{object:le,geometry:de,group:Le}=Be,Qe=Be.material;Qe.allowOverride===!0&&X!==null&&(Qe=X),le.layers.test(Q.layers)&&Ne(le,B,Q,de,Qe,Le)}}function Ne(w,B,Q,X,q,xe){R!==null&&q.isNodeMaterial&&R.setObject(w,q),w.onBeforeRender(D,B,Q,X,q,xe),w.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),q.onBeforeRender(D,B,Q,X,w,xe),q.transparent===!0&&q.side===ln&&q.forceSinglePass===!1?(q.side=Rn,q.needsUpdate=!0,D.renderBufferDirect(Q,B,X,q,w,xe),q.side=ws,q.needsUpdate=!0,D.renderBufferDirect(Q,B,X,q,w,xe),q.side=ln):D.renderBufferDirect(Q,B,X,q,w,xe),w.onAfterRender(D,B,Q,X,q,xe)}function Fe(w){let B=0;for(let Q of w)Q.texture!==null&&B++;return B}function Ue(w,B,Q){B.isScene!==!0&&(B=lt);let X=$e.get(w),q=T.state.lights,xe=T.state.shadowsArray,Be=q.state.version,le=oe.getParameters(w,q.state,xe,B,Q,T.state.lightProbeGridArray),de=oe.getProgramCacheKey(le),Le=X.programs;X.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?B.environment:null,X.fog=B.fog;let Qe=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;X.envMap=I.get(w.envMap||X.environment,Qe),X.envMapRotation=X.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,Le===void 0&&(w.addEventListener("dispose",Nt),Le=new Map,X.programs=Le,X.programVariants=new Map);let pt=Le.get(de);if(pt!==void 0){if(X.currentProgram===pt&&X.lightsStateVersion===Be)return me(w,le),pt}else le.uniforms=oe.getUniforms(w),R!==null&&w.isNodeMaterial&&R.build(w,Q,le),w.onBeforeCompile(le,D),pt=oe.acquireProgram(le,de),Le.set(de,pt),X.uniforms=le.uniforms;let ke=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(ke.clippingPlanes=se.uniform),me(w,le),X.needsLights=en(w),X.lightsStateVersion=Be,X.needsLights&&(ke.ambientLightColor.value=q.state.ambient,ke.lightProbe.value=q.state.probe,ke.sunLights.value=q.state.sun,ke.sunLightShadows.value=q.state.sunShadow,ke.directionalLights.value=q.state.directional,ke.directionalLightShadows.value=q.state.directionalShadow,ke.spotLights.value=q.state.spot,ke.spotLightShadows.value=q.state.spotShadow,ke.rectAreaLights.value=q.state.rectArea,ke.ltc_1.value=q.state.rectAreaLTC1,ke.ltc_2.value=q.state.rectAreaLTC2,ke.pointLights.value=q.state.point,ke.pointLightShadows.value=q.state.pointShadow,ke.hemisphereLights.value=q.state.hemi,ke.sunShadowMatrix.value=q.state.sunShadowMatrix,ke.sunShadowCascade.value=q.state.sunShadowCascade,ke.directionalShadowMatrix.value=q.state.directionalShadowMatrix,ke.spotLightMatrix.value=q.state.spotLightMatrix,ke.spotLightMap.value=q.state.spotLightMap,ke.pointShadowMatrix.value=q.state.pointShadowMatrix),X.numLightProbeGrids=Fe(T.state.lightProbeGridArray),X.currentProgram=pt,X.uniformsList=null,pt}function yt(w,B,Q,X,q){let xe=$e.get(w),Be=xe.currentProgram.id+","+X+","+q,le=xe.programVariants.get(Be);return le===void 0?(le=Ue(w,B,Q),xe.programVariants.set(Be,le)):(xe.currentProgram=le,xe.uniformsList=null,xe.outputColorSpace=X,xe.toneMapping=q),le}function _t(w){if(w.uniformsList===null){let B=w.currentProgram.getUniforms();w.uniformsList=Wr.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function me(w,B){let Q=$e.get(w);Q.outputColorSpace=B.outputColorSpace,Q.batching=B.batching,Q.batchingColor=B.batchingColor,Q.instancing=B.instancing,Q.instancingColor=B.instancingColor,Q.instancingMorph=B.instancingMorph,Q.skinning=B.skinning,Q.morphTargets=B.morphTargets,Q.morphNormals=B.morphNormals,Q.morphColors=B.morphColors,Q.morphTargetsCount=B.morphTargetsCount,Q.numClippingPlanes=B.numClippingPlanes,Q.numIntersection=B.numClipIntersection,Q.vertexAlphas=B.vertexAlphas,Q.vertexTangents=B.vertexTangents,Q.toneMapping=B.toneMapping}function Ct(w,B,Q,X,q){B.isScene!==!0&&(B=lt),it.resetTextureUnits();let xe=B.fog,Be=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?B.environment:null,le=te===null?D.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:It.workingColorSpace,de=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Le=I.get(X.envMap||Be,de),Qe=X.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pt=!!Q.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),ke=!!Q.morphAttributes.position,ze=!!Q.morphAttributes.normal,Et=!!Q.morphAttributes.color,Pt=Ii;X.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Pt=D.toneMapping);let tn=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Cn=tn!==void 0?tn.length:0,Ge=$e.get(X),Un=T.state.lights;if(we===!0&&(Oe===!0||w!==W)){let an=w===W&&X.id===V;se.setState(X,w,an)}let Ht=!1,Ps=!1;X.version===Ge.__version?Ge.needsLights&&Ge.lightsStateVersion!==Un.state.version||q.isBatchedMesh&&Ge.batching===!1||!q.isBatchedMesh&&Ge.batching===!0||q.isBatchedMesh&&Ge.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ge.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ge.instancing===!1||!q.isInstancedMesh&&Ge.instancing===!0||q.isSkinnedMesh&&Ge.skinning===!1||!q.isSkinnedMesh&&Ge.skinning===!0||q.isInstancedMesh&&Ge.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ge.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ge.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ge.instancingMorph===!1&&q.morphTexture!==null||Ge.envMap!==Le||X.fog===!0&&Ge.fog!==xe||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==se.numPlanes||Ge.numIntersection!==se.numIntersection)||Ge.vertexAlphas!==Qe||Ge.vertexTangents!==pt||Ge.morphTargets!==ke||Ge.morphNormals!==ze||Ge.morphColors!==Et||Ge.morphTargetsCount!==Cn||Ge.numLightProbeGrids!==Fe(T.state.lightProbeGridArray)?Ht=!0:(Ge.outputColorSpace!==le||Ge.toneMapping!==Pt)&&(Ps=!0):(Ht=!0,Ge.__version=X.version);let Pn=Ge.currentProgram;(Ht===!0||Ps===!0)&&(Pn=Ps===!0?yt(X,B,q,le,Pt):Ue(X,B,q),R&&X.isNodeMaterial&&R.onUpdateProgram(X,Pn,Ge));let Ao=!1,as=!1,Is=!1,Ft=Pn.getUniforms(),wn=Ge.uniforms;if(ve.useProgram(Pn.program)&&(Ao=!0,as=!0,Is=!0),X.id!==V&&(V=X.id,as=!0),Ao||W!==w){ve.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Ft.setValue(G,"projectionMatrix",w.projectionMatrix),Ft.setValue(G,"viewMatrix",w.matrixWorldInverse);let xn=Ft.map.cameraPosition;xn!==void 0&&xn.setValue(G,at.setFromMatrixPosition(w.matrixWorld)),kt.logarithmicDepthBuffer&&Ft.setValue(G,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Ft.setValue(G,"isOrthographic",w.isOrthographicCamera===!0),W!==w&&(W=w,as=!0,Is=!0)}if(Ge.needsLights&&(Un.state.sunShadowMap.length>0&&Ft.setValue(G,"sunShadowMap",Un.state.sunShadowMap,it),Un.state.directionalShadowMap.length>0&&Ft.setValue(G,"directionalShadowMap",Un.state.directionalShadowMap,it),Un.state.spotShadowMap.length>0&&Ft.setValue(G,"spotShadowMap",Un.state.spotShadowMap,it),Un.state.pointShadowMap.length>0&&Ft.setValue(G,"pointShadowMap",Un.state.pointShadowMap,it)),q.isSkinnedMesh){Ft.setOptional(G,q,"bindMatrix"),Ft.setOptional(G,q,"bindMatrixInverse");let an=q.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),Ft.setValue(G,"boneTexture",an.boneTexture,it))}q.isBatchedMesh&&(Ft.setOptional(G,q,"batchingTexture"),Ft.setValue(G,"batchingTexture",q._matricesTexture,it),Ft.setOptional(G,q,"batchingIdTexture"),Ft.setValue(G,"batchingIdTexture",q._indirectTexture,it),Ft.setOptional(G,q,"batchingColorTexture"),q._colorsTexture!==null&&Ft.setValue(G,"batchingColorTexture",q._colorsTexture,it));let fi=Q.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&re.update(q,Q,Pn),(as||Ge.receiveShadow!==q.receiveShadow)&&(Ge.receiveShadow=q.receiveShadow,Ft.setValue(G,"receiveShadow",q.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&B.environment!==null&&(wn.envMapIntensity.value=B.environmentIntensity),wn.dfgLUT!==void 0&&(wn.dfgLUT.value=Yv()),as){if(Ft.setValue(G,"toneMappingExposure",D.toneMappingExposure),Ge.needsLights&&et(wn,Is),xe&&X.fog===!0&&be.refreshFogUniforms(wn,xe),be.refreshMaterialUniforms(wn,X,Ae,Xe,T.state.transmissionRenderTarget[w.id]),Ge.needsLights&&Ge.numLightProbeGrids>0){let an=M,xn=0;for(let Bi of T.state.lightProbeGridArray)Bi.texture!==null&&(an.textures[xn]=Bi.texture,an.min[xn]=Bi.boundingBox.min,an.max[xn]=Bi.boundingBox.max,an.resolution[xn]=Bi.resolution,xn++);for(let Bi in an)an[Bi].length=xn;wn.probesSH.value=an.textures,wn.probesMin.value=an.min,wn.probesMax.value=an.max,wn.probesResolution.value=an.resolution}Wr.upload(G,_t(Ge),wn,it)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Wr.upload(G,_t(Ge),wn,it),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Ft.setValue(G,"center",q.center),Ft.setValue(G,"modelViewMatrix",q.modelViewMatrix),Ft.setValue(G,"normalMatrix",q.normalMatrix),Ft.setValue(G,"modelMatrix",q.matrixWorld),X.uniformsGroups!==void 0){let an=X.uniformsGroups;for(let xn=0,Bi=an.length;xn<Bi;xn++){let Pd=an[xn];We.update(Pd,Pn),We.bind(Pd,Pn)}}return Pn}function et(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.sunLights.needsUpdate=B,w.sunLightShadows.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function en(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(w,B,Q){let X=$e.get(w);X.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),$e.get(w.texture).__webglTexture=B,$e.get(w.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Q,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,B){let Q=$e.get(w);Q.__webglFramebuffer=B,Q.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(w,B=0,Q=0){te=w,O=B,z=Q;let X=null,q=!1,xe=!1;if(w){let le=$e.get(w);if(le.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(G.FRAMEBUFFER,le.__webglFramebuffer),ee.copy(w.viewport),ce.copy(w.scissor),Re=w.scissorTest,ve.viewport(ee),ve.scissor(ce),ve.setScissorTest(Re),V=-1;return}else if(le.__webglFramebuffer===void 0)it.setupRenderTarget(w);else if(le.__hasExternalTextures)it.rebindTextures(w,$e.get(w.texture).__webglTexture,$e.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Qe=w.depthTexture;if(le.__boundDepthTexture!==Qe){if(Qe!==null&&$e.has(Qe)&&(w.width!==Qe.image.width||w.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");it.setupDepthRenderbuffer(w)}}let de=w.texture;(de.isData3DTexture||de.isDataArrayTexture||de.isCompressedArrayTexture)&&(xe=!0);let Le=$e.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Le[B])?X=Le[B][Q]:X=Le[B],q=!0):w.samples>0&&it.useMultisampledRTT(w)===!1?X=$e.get(w).__webglMultisampledFramebuffer:Array.isArray(Le)?X=Le[Q]:X=Le,ee.copy(w.viewport),ce.copy(w.scissor),Re=w.scissorTest}else ee.copy(Ye).multiplyScalar(Ae).floor(),ce.copy(ht).multiplyScalar(Ae).floor(),Re=dt;if(Q!==0&&(X=L),ve.bindFramebuffer(G.FRAMEBUFFER,X)&&ve.drawBuffers(w,X),ve.viewport(ee),ve.scissor(ce),ve.setScissorTest(Re),q){let le=$e.get(w.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+B,le.__webglTexture,Q)}else if(xe){let le=B;for(let de=0;de<w.textures.length;de++){let Le=$e.get(w.textures[de]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+de,Le.__webglTexture,Q,le)}}else if(w!==null&&Q!==0){let le=$e.get(w.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,le.__webglTexture,Q)}V=-1};function zt(w){let B=$e.get(w);return(B.__readFormat!==w.format||B.__readType!==w.type)&&(B.__readFormat=w.format,B.__readType=w.type,B.__formatReadable=kt.textureFormatReadable(w.format),B.__typeReadable=kt.textureTypeReadable(w.type)),B}this.readRenderTargetPixels=function(w,B,Q,X,q,xe,Be,le=0){if(!(w&&w.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let de=$e.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Be!==void 0&&(de=de[Be],Array.isArray(de)&&(de=de[0])),de){ve.bindFramebuffer(G.FRAMEBUFFER,de);try{let Le=w.textures[le],Qe=Le.format,pt=Le.type;w.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+le);let ke=zt(Le);if(ke.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ke.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-X&&Q>=0&&Q<=w.height-q&&G.readPixels(B,Q,X,q,ye.convert(Qe),ye.convert(pt),xe)}finally{let Le=te!==null?$e.get(te).__webglFramebuffer:null;ve.bindFramebuffer(G.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(w,B,Q,X,q,xe,Be,le=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let de=$e.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Be!==void 0&&(de=de[Be],Array.isArray(de)&&(de=de[0])),de)if(B>=0&&B<=w.width-X&&Q>=0&&Q<=w.height-q){ve.bindFramebuffer(G.FRAMEBUFFER,de);let Le=w.textures[le],Qe=Le.format,pt=Le.type;w.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+le);let ke=zt(Le);if(ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ze=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,ze),G.bufferData(G.PIXEL_PACK_BUFFER,xe.byteLength,G.STREAM_READ),G.readPixels(B,Q,X,q,ye.convert(Qe),ye.convert(pt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let Et=te!==null?$e.get(te).__webglFramebuffer:null;ve.bindFramebuffer(G.FRAMEBUFFER,Et);let Pt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await ap(G,Pt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,ze),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,xe),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(ze),G.deleteSync(Pt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,B=null,Q=0){let X=Math.pow(2,-Q),q=Math.floor(w.image.width*X),xe=Math.floor(w.image.height*X),Be=B!==null?B.x:0,le=B!==null?B.y:0;it.setTexture2D(w,0),G.copyTexSubImage2D(G.TEXTURE_2D,Q,0,0,Be,le,q,xe),ve.unbindTexture()},this.copyTextureToTexture=function(w,B,Q=null,X=null,q=0,xe=0){let Be,le,de,Le,Qe,pt,ke,ze,Et,Pt=w.isCompressedTexture?w.mipmaps[xe]:w.image;if(Q!==null)Be=Q.max.x-Q.min.x,le=Q.max.y-Q.min.y,de=Q.isBox3?Q.max.z-Q.min.z:1,Le=Q.min.x,Qe=Q.min.y,pt=Q.isBox3?Q.min.z:0;else{let Ft=Math.pow(2,-q);Be=Math.floor(Pt.width*Ft),le=Math.floor(Pt.height*Ft),w.isDataArrayTexture?de=Pt.depth:w.isData3DTexture?de=Math.floor(Pt.depth*Ft):de=1,Le=0,Qe=0,pt=0}X!==null?(ke=X.x,ze=X.y,Et=X.z):(ke=0,ze=0,Et=0);let tn=ye.convert(B.format),Cn=ye.convert(B.type),Ge;B.isData3DTexture?(it.setTexture3D(B,0),Ge=G.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(it.setTexture2DArray(B,0),Ge=G.TEXTURE_2D_ARRAY):(it.setTexture2D(B,0),Ge=G.TEXTURE_2D),ve.activeTexture(G.TEXTURE0),ve.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,B.flipY),ve.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),ve.pixelStorei(G.UNPACK_ALIGNMENT,B.unpackAlignment);let Un=ve.getParameter(G.UNPACK_ROW_LENGTH),Ht=ve.getParameter(G.UNPACK_IMAGE_HEIGHT),Ps=ve.getParameter(G.UNPACK_SKIP_PIXELS),Pn=ve.getParameter(G.UNPACK_SKIP_ROWS),Ao=ve.getParameter(G.UNPACK_SKIP_IMAGES);ve.pixelStorei(G.UNPACK_ROW_LENGTH,Pt.width),ve.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Pt.height),ve.pixelStorei(G.UNPACK_SKIP_PIXELS,Le),ve.pixelStorei(G.UNPACK_SKIP_ROWS,Qe),ve.pixelStorei(G.UNPACK_SKIP_IMAGES,pt);let as=w.isDataArrayTexture||w.isData3DTexture,Is=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){let Ft=$e.get(w),wn=$e.get(B),fi=$e.get(Ft.__renderTarget),an=$e.get(wn.__renderTarget);ve.bindFramebuffer(G.READ_FRAMEBUFFER,fi.__webglFramebuffer),ve.bindFramebuffer(G.DRAW_FRAMEBUFFER,an.__webglFramebuffer);for(let xn=0;xn<de;xn++)as&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,$e.get(w).__webglTexture,q,pt+xn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,$e.get(B).__webglTexture,xe,Et+xn)),G.blitFramebuffer(Le,Qe,Le+Be,Qe+le,ke,ze,ke+Be,ze+le,G.DEPTH_BUFFER_BIT,G.NEAREST);ve.bindFramebuffer(G.READ_FRAMEBUFFER,null),ve.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(q!==0||w.isRenderTargetTexture||$e.has(w)){let Ft=$e.get(w),wn=$e.get(B);ve.bindFramebuffer(G.READ_FRAMEBUFFER,A),ve.bindFramebuffer(G.DRAW_FRAMEBUFFER,H);for(let fi=0;fi<de;fi++)as?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ft.__webglTexture,q,pt+fi):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ft.__webglTexture,q),Is?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,wn.__webglTexture,xe,Et+fi):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,wn.__webglTexture,xe),q!==0?G.blitFramebuffer(Le,Qe,Le+Be,Qe+le,ke,ze,ke+Be,ze+le,G.COLOR_BUFFER_BIT,G.NEAREST):Is?G.copyTexSubImage3D(Ge,xe,ke,ze,Et+fi,Le,Qe,Be,le):G.copyTexSubImage2D(Ge,xe,ke,ze,Le,Qe,Be,le);ve.bindFramebuffer(G.READ_FRAMEBUFFER,null),ve.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Is?w.isDataTexture||w.isData3DTexture?G.texSubImage3D(Ge,xe,ke,ze,Et,Be,le,de,tn,Cn,Pt.data):B.isCompressedArrayTexture?G.compressedTexSubImage3D(Ge,xe,ke,ze,Et,Be,le,de,tn,Pt.data):G.texSubImage3D(Ge,xe,ke,ze,Et,Be,le,de,tn,Cn,Pt):w.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,xe,ke,ze,Be,le,tn,Cn,Pt.data):w.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,xe,ke,ze,Pt.width,Pt.height,tn,Pt.data):G.texSubImage2D(G.TEXTURE_2D,xe,ke,ze,Be,le,tn,Cn,Pt);ve.pixelStorei(G.UNPACK_ROW_LENGTH,Un),ve.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ht),ve.pixelStorei(G.UNPACK_SKIP_PIXELS,Ps),ve.pixelStorei(G.UNPACK_SKIP_ROWS,Pn),ve.pixelStorei(G.UNPACK_SKIP_IMAGES,Ao),xe===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&G.generateMipmap(Ge),ve.unbindTexture()},this.initRenderTarget=function(w){$e.get(w).__webglFramebuffer===void 0&&it.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?it.setTextureCube(w,0):w.isData3DTexture?it.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?it.setTexture2DArray(w,0):it.setTexture2D(w,0),ve.unbindTexture()},this.resetState=function(){O=0,z=0,te=null,ve.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=It._getDrawingBufferColorSpace(e),t.unpackColorSpace=It._getUnpackColorSpace()}};var Oc=class extends Hs{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Kt;e.deleteAttribute("uv");let t=new vt({side:Rn}),i=new vt,s=new Qa(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Lt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new ai(e,i,6),o=new Jt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Lt(e,Yr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Lt(e,Yr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Lt(e,Yr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Lt(e,Yr(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new Lt(e,Yr(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let p=new Lt(e,Yr(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Yr(n){return new $a({color:0,emissive:16777215,emissiveIntensity:n})}var Jp=[["#9b2226","#1d3557","#f1e6d0","#e0a526","#2b1a12","#2a7f7a"],["#1d3557","#a4161a","#f3ead7","#d9a441","#14110f","#6a994e"],["#7b2d26","#f1e6d0","#e9d8a6","#1d4e89","#2b1a12","#c97b84"],["#264653","#e76f51","#f4e9cd","#e9c46a","#1a1a1a","#2a9d8f"],["#5e1b3d","#efe3c8","#f2c14e","#2f5d8a","#22121a","#7c8c5a"],["#4a2c1d","#c8553d","#f0e2c0","#588157","#1b120c","#dda15e"],["#0f4c5c","#e36414","#fbf3e4","#fb8b24","#1a1a1a","#9a031e"]],$v=["#c62828","#f9c22e","#1e5aa8","#2e8b57","#f57c00","#f5efe0","#1b1b1b"];function ci(n,e=1024){let t=In(n.seed^2654435769),i=e,s=Math.min(2048,Math.round(e*n.h/n.w)),r=document.createElement("canvas");r.width=i,r.height=s;let a=r.getContext("2d",{willReadFrequently:!0}),o=Jp[t.int(Jp.length)].slice();t.chance(.4)&&([o[0],o[1]]=[o[1],o[0]]);let[l,c,h,u,f,p]=o,d=i/100,v=d*11,m=(R,L,A,H=d*.5)=>{a.beginPath(),a.moveTo(R[0],R[1]);for(let O=2;O<R.length;O+=2)a.lineTo(R[O],R[O+1]);a.closePath(),L&&(a.fillStyle=L,a.fill()),A&&(a.strokeStyle=A,a.lineWidth=H,a.lineJoin="round",a.stroke())},g=(R,L,A,H,O)=>{a.fillStyle=O,a.fillRect(R,L,A,H)},y=(R,L,A,H,O,z)=>m([R,L-H,R+A,L,R,L+H,R-A,L],O,z),b=(R,L,A,H,O,z)=>{let te=Math.max(2,Math.round(H/O));a.fillStyle=z;for(let V=-te;V<=te;V++){let W=A*(1-Math.abs(V)/te);W>0&&a.fillRect(R-W,L+V*O-O/2,W*2,O+.5)}},M=(R,L,A,H,O)=>{let z=[];for(let te=0;te<16;te++){let V=te*Math.PI/8-Math.PI/2,W=te%2?A*.55:A;z.push(R+Math.cos(V)*W,L+Math.sin(V)*W)}m(z,H,O,d*.35)},C=(R,L,A,H,O,z)=>{for(let te=0;te<8;te++){let V=te*Math.PI/4;a.fillStyle=H,a.beginPath(),a.ellipse(R+Math.cos(V)*A*.55,L+Math.sin(V)*A*.55,A*.45,A*.22,V,0,7),a.fill()}a.fillStyle=O,a.beginPath(),a.arc(R,L,A*.38,0,7),a.fill(),a.fillStyle=z,a.beginPath(),a.arc(R,L,A*.16,0,7),a.fill()},T=(R,L,A,H)=>{g(R,R,i-2*R,L,A),g(R,s-R-L,i-2*R,L,A),g(R,R,L,s-2*R,A),g(i-R-L,R,L,s-2*R,A),a.fillStyle=H;let O=L*.9;for(let z=R;z<i-R-O;z+=O)m([z,R+L,z+O/2,R+L*.15,z+O,R+L],H),m([z,s-R-L,z+O/2,s-R-L*.15,z+O,s-R-L],H);for(let z=R;z<s-R-O;z+=O)m([R+L,z,R+L*.15,z+O/2,R+L,z+O],H),m([i-R-L,z,i-R-L*.15,z+O/2,i-R-L,z+O],H)},_=(R,L,A,H,O,z)=>{g(R,R,i-2*R,L,A),g(R,s-R-L,i-2*R,L,A),g(R,R,L,s-2*R,A),g(i-R-L,R,L,s-2*R,A);let te=L*1.25,V=Math.max(3,Math.floor((i-2*R)/te)),W=Math.max(3,Math.floor((s-2*R)/te)),ee=(ce,Re,j)=>j%2?b(ce,Re,L*.26,L*.3,d*.7,O):C(ce,Re,L*.33,H,z,O);for(let ce=0;ce<V;ce++){let Re=R+(ce+.5)*(i-2*R)/V;ee(Re,R+L/2,ce),ee(Re,s-R-L/2,ce)}for(let ce=1;ce<W-1;ce++){let Re=R+(ce+.5)*(s-2*R)/W;ee(R+L/2,Re,ce),ee(i-R-L/2,Re,ce)}a.strokeStyle=H,a.lineWidth=d*.35,a.setLineDash([d*1.2,d*.8]),a.strokeRect(R+L*.5,R+L*.5,i-2*R-L,s-2*R-L),a.setLineDash([])},E=R=>(g(0,0,i,s,f),T(d*.8,d*2.2,u,f),_(d*3,v-d*5.5,R===c?l:c,h,u,p),T(v-d*2.5,d*2.2,h,f),v-d*.3),U=n.pattern;if(U==="bursh"){let R=["#d8b878","#cfae6c","#e2c58b"],L=["#9b2226","#1b1b1b","#2e6b3a","#c56a1b"];g(0,0,i,s,R[0]);let A=d*3.2,H=0;for(let O=0;O<s;O+=A,H++){let z=H%9===3||H%9===4?L[(H/9|0)%L.length]:null;for(let te=0,V=0;te<i;te+=A,V++){let W=(V+H)%2===0;a.fillStyle=z||R[(V*7+H*3)%3],a.fillRect(te,O,A,A),a.fillStyle=W?"rgba(255,240,200,.18)":"rgba(60,35,10,.22)",a.fillRect(te,W?O:O+A*.45,A,W?A*.25:A*.55)}if(H%9===6)for(let te=A;te<i;te+=A*4)b(te,O+A/2,A*1.6,A*1.2,A*.4,L[H%L.length])}}else if(U==="stripes"){g(0,0,i,s,h);let R=0,L=0;for(;R<s;){let A=d*t.range(5,13),H=[l,c,u,p,h][L%5];if(g(0,R,i,A,H),A>d*8)for(let O=d*3;O<i;O+=d*6)L%2?y(O,R+A/2,d*1.6,A*.3,h):M(O,R+A/2,A*.28,u);g(0,R+A-d*.6,i,d*.6,f),R+=A,L++}T(0,d*2.4,f,u)}else if(U==="geo"){let R=$v,L=d*14;g(0,0,i,s,R[6]);for(let A=0,H=0;A<s;A+=L,H++)for(let O=0,z=0;O<i;O+=L,z++){let te=R[(z*3+H*2)%5],V=R[(z*3+H*2+2)%5],W=d*.5,ee=(z+2*H+t.int(2))%4;g(O+W,A+W,L-2*W,L-2*W,te),ee===0?m([O+W,A+W,O+L-W,A+W,O+W,A+L-W],V):ee===1?m([O+L/2,A+W,O+L-W,A+L/2,O+L/2,A+L-W,O+W,A+L/2],V):ee===2?(g(O+W,A+L/2,L-2*W,L/2-W,V),a.fillStyle=R[5],a.beginPath(),a.arc(O+L/2,A+L/2,L*.14,0,7),a.fill()):(m([O+L-W,A+W,O+L-W,A+L-W,O+W,A+L-W],V),g(O+L*.38,A+L*.38,L*.24,L*.24,R[5]))}T(0,d*3,R[6],R[1])}else if(U==="kilim"){let R=E(l);g(R,R,i-2*R,s-2*R,h);let L=3,A=(i-2*R)/L,H=Math.max(3,Math.round((s-2*R)/A)),O=(s-2*R)/H;for(let z=0;z<H;z++)for(let te=0;te<L;te++){let V=R+(te+.5)*A,W=R+(z+.5)*O,ee=(te+z)%2;b(V,W,A*.46,O*.46,d*1.1,ee?l:c),b(V,W,A*.32,O*.32,d*1.1,u),b(V,W,A*.2,O*.2,d*1.1,ee?c:l),M(V,W,Math.min(A,O)*.1,h,f);for(let ce of[-1,1])g(V+ce*A*.46-d,W-d*.6,d*2,d*1.2,f)}}else if(U==="prayer"){let R=E(l);g(R,R,i-2*R,s-2*R,c);let L=R+d*4,A=i-R-d*4,H=R+(s-2*R)*.18,O=s-R-d*4;a.fillStyle=l,a.beginPath(),a.moveTo(L,O),a.lineTo(L,H+(A-L)*.35);for(let V=0;V<=6;V++){let W=V/6,ee=L+(A-L)*W*.5,ce=H+(A-L)*.35*(1-Math.sin(W*Math.PI/2));a.lineTo(Math.round(ee/(d*1.5))*d*1.5,Math.round(ce/(d*1.5))*d*1.5)}for(let V=6;V>=0;V--){let W=V/6,ee=A-(A-L)*W*.5,ce=H+(A-L)*.35*(1-Math.sin(W*Math.PI/2));a.lineTo(Math.round(ee/(d*1.5))*d*1.5,Math.round(ce/(d*1.5))*d*1.5)}a.lineTo(A,O),a.closePath(),a.fill(),a.strokeStyle=u,a.lineWidth=d*1.2,a.stroke();let z=i/2,te=H+(A-L)*.5;a.strokeStyle=u,a.lineWidth=d*.5,a.beginPath(),a.moveTo(z,H+d*4),a.lineTo(z,te-d*4),a.stroke(),m([z-d*4,te-d*3,z+d*4,te-d*3,z+d*2.5,te+d*4,z-d*2.5,te+d*4],u,f),g(z-d*1.5,te+d*4,d*3,d*1.5,h);for(let V of[L+d*4,A-d*4])g(V-d*1.2,H+(A-L)*.3,d*2.4,O-H-(A-L)*.3,h),g(V-d*2.2,O-d*2,d*4.4,d*2,u);for(let V=0;V<18;V++)C(t.range(L+d*9,A-d*9),t.range(te+d*10,O-d*6),d*2.2,u,h,p)}else{let R=E(l);g(R,R,i-2*R,s-2*R,l);let L=R,A=R,H=i-2*R,O=s-2*R;if(U==="floral"){a.strokeStyle=u,a.lineWidth=d*.6;for(let ee=0;ee<14;ee++){a.beginPath();let ce=L+t()*H,Re=A+t()*O;a.moveTo(ce,Re);for(let j=0;j<4;j++){let ge=ce+t.range(-1,1)*d*14,Pe=Re+t.range(-1,1)*d*14;a.quadraticCurveTo(ce+t.range(-1,1)*d*10,Re+t.range(-1,1)*d*10,ge,Pe),ce=ge,Re=Pe}a.stroke()}for(let ee=0;ee<46;ee++)C(L+d*4+t()*(H-d*8),A+d*4+t()*(O-d*8),d*t.range(1.6,3.2),[h,u,p][ee%3],c,h)}else for(let ee=A+d*5,ce=0;ee<A+O;ee+=d*9,ce++)for(let Re=L+d*(ce%2?9:4.5),j=0;Re<L+H;Re+=d*9,j++)(j+ce)%3?y(Re,ee,d*1.2,d*1.5,u):M(Re,ee,d*1.8,h,f);let z=i/2,te=s/2,V=Math.min(H*.36,O*.26),W=(ee,ce,Re)=>{let j=[];for(let ge=0;ge<64;ge++){let Pe=ge/64*Math.PI*2,Xe=ee*(1+.09*Math.cos(Pe*8));j.push(z+Math.cos(Pe)*Xe*1.05,te+Math.sin(Pe)*Xe*(O/H>1.2?1.25:1))}m(j,ce,Re,d*.8)};for(let ee of[-1,1])y(z,te+ee*V*1.5,V*.28,V*.34,h,f),M(z,te+ee*V*1.5,V*.12,u,f);W(V,c,u),W(V*.72,h,f),W(V*.46,l,u),M(z,te,V*.3,u,f),C(z,te,V*.15,c,h,l);for(let[ee,ce]of[[0,0],[1,0],[0,1],[1,1]]){let Re=ee?L+H:L,j=ce?A+O:A,ge=V*.7;a.save(),a.beginPath(),a.rect(L,A,H,O),a.clip(),a.fillStyle=c,a.beginPath(),a.arc(Re,j,ge,0,7),a.fill(),a.strokeStyle=u,a.lineWidth=d*.8,a.stroke(),a.fillStyle=h,a.beginPath(),a.arc(Re,j,ge*.6,0,7),a.fill(),a.restore()}}let D=a.getImageData(0,0,i,s),k=D.data;for(let R=0;R<k.length;R+=4){let L=(t()-.5)*10;k[R]+=L,k[R+1]+=L,k[R+2]+=L}return a.putImageData(D,0,0),r}var Zv={500:["#2a9d8f","#e8f6f3"],1e3:["#c47a3d","#fbf0e3"],5e3:["#3d5a80","#e6eef7"],1e4:["#8e1b4a","#fbe9f1"]};function Bc(n,e=t=>String(t)){let t=document.createElement("canvas");t.width=220,t.height=104;let i=t.getContext("2d"),[s,r]=Zv[n]||["#555","#eee"];i.fillStyle=r,i.fillRect(0,0,220,104),i.strokeStyle=s,i.lineWidth=5,i.strokeRect(5,5,210,94),i.lineWidth=1;for(let a=0;a<9;a++)i.beginPath(),i.arc(165,52,8+a*5,0,7),i.globalAlpha=.25,i.stroke();return i.globalAlpha=1,i.fillStyle=s,i.beginPath(),i.moveTo(165,26),i.lineTo(190,52),i.lineTo(165,78),i.lineTo(140,52),i.closePath(),i.fill(),i.fillStyle=r,i.beginPath(),i.moveTo(165,38),i.lineTo(179,52),i.lineTo(165,66),i.lineTo(151,52),i.closePath(),i.fill(),i.fillStyle=s,i.textAlign="left",i.textBaseline="middle",i.font="900 34px Cairo, sans-serif",i.fillText(e(n),16,44),i.font="700 13px Cairo, sans-serif",i.fillText("SDG",16,72),i.font="700 10px Cairo, sans-serif",i.textAlign="center",i.fillText("\u0639\u0645\u0644\u0629 \u0644\u0639\u0628\u0629 \u2022 GAME PROP",110,90),t}var yo=["\u{1F4A7}","\u{1F9F5}","\u2728","\u{1F54C}","\u{1F319}","\u{1FAA3}"];function Ts(n,e=256,t="ar"){let i=document.createElement("canvas");i.width=e*2,i.height=e;let s=i.getContext("2d"),r=Ns[n.palette%Ns.length];s.fillStyle=r[0];let a=n.sign===1?e*.5:n.sign===2?0:e*.16;s.beginPath(),s.roundRect(4,4,e*2-8,e-8,a),s.fill(),s.strokeStyle=r[3],s.lineWidth=e*.035,s.stroke();let o=e*.36,l=e*.5,c=e*.26;s.fillStyle=r[2],s.beginPath(),s.moveTo(o,l-c*1.25),s.bezierCurveTo(o+c*1.3,l,o+c,l+c,o,l+c),s.bezierCurveTo(o-c,l+c,o-c*1.3,l,o,l-c*1.25),s.fill(),s.fillStyle=r[1],s.font=`${e*.26}px sans-serif`,s.textAlign="center",s.textBaseline="middle",s.fillText(yo[n.icon%yo.length],o,l+c*.15);let h=(t==="en"?n.nameEn||n.nameAr:n.nameAr||n.nameEn)||"";s.fillStyle=r[1];let u=e*.2;for(s.font=`900 ${u}px Cairo, sans-serif`;s.measureText(h).width>e*1.15&&u>10;)u-=2,s.font=`900 ${u}px Cairo, sans-serif`;return s.fillText(h,e*1.3,l),i}function ld(n){let t=In(n==="shop"?5:n==="hall"?7:9),i=()=>{let d=document.createElement("canvas");return d.width=d.height=512,[d,d.getContext("2d",{willReadFrequently:!0})]},[s,r]=i(),[a,o]=i(),[l,c]=i();o.fillStyle="#fff",o.fillRect(0,0,512,512),c.fillStyle="#fff",c.fillRect(0,0,512,512);let h=n==="yard"||n==="hall"?2:4,u=512/h,f=n==="shop"?5:n==="hall"?2:7;for(let d=0;d<h;d++)for(let v=0;v<h;v++){let m=v*u,g=d*u,y=t.range(-10,10);if(n==="yard"){r.fillStyle=`rgb(${190+y},${170+y},${142+y})`,r.fillRect(m,g,u,u);for(let b=0;b<700;b++){let M=m+t()*u,C=g+t()*u,T=t.range(.8,3.2);r.fillStyle=t.pick(["#8c7a64","#d9cbb3","#6f5f4c","#b39b7b","#efe6d4"]),r.beginPath(),r.arc(M,C,T,0,7),r.fill()}c.fillStyle=`rgb(${215+y},0,0)`,c.fillRect(m,g,u,u)}else if(n==="shop"){let b=r.createLinearGradient(m,g,m+u,g+u);b.addColorStop(0,`rgb(${236+y/2},${238+y/2},${236+y/2})`),b.addColorStop(1,`rgb(${222+y/2},${226+y/2},${226+y/2})`),r.fillStyle=b,r.fillRect(m,g,u,u),c.fillStyle="#383838",c.fillRect(m,g,u,u)}else{let b=(v+d)%2===1;r.fillStyle=b?"#2c2430":"#e8dfcf",r.fillRect(m,g,u,u),r.strokeStyle=b?"rgba(200,170,120,.25)":"rgba(120,100,80,.28)";for(let M=0;M<7;M++){r.lineWidth=t.range(.6,2.2),r.beginPath();let C=m+t()*u,T=g;r.moveTo(C,T);for(let _=0;_<8;_++)C+=t.range(-u*.15,u*.2),T+=u/8,r.lineTo(C,T);r.stroke()}c.fillStyle="#262626",c.fillRect(m,g,u,u)}o.fillStyle="#000",o.fillRect(m,g,u,f),o.fillRect(m,g,f,u),r.fillStyle=n==="shop"?"#b9bec2":n==="hall"?"#b8954b":"#7d6a55",r.fillRect(m,g,u,f),r.fillRect(m,g,f,u),c.fillStyle="#e6e6e6",c.fillRect(m,g,u,f),c.fillRect(m,g,f,u)}let p=o.getImageData(0,0,512,512);for(let d=0;d<p.data.length;d+=4)if(p.data[d]>0){let v=t()*(n==="yard"?60:18);p.data[d]=p.data[d+1]=p.data[d+2]=255-v}o.putImageData(p,0,0);for(let d=0;d<3e3;d++)r.fillStyle=`rgba(${t.chance(.5)?0:255},${t.chance(.5)?0:255},${t.chance(.5)?0:255},${t.range(.01,.04)})`,r.fillRect(t.int(512),t.int(512),2,2);return{color:s,normal:kc(a,n==="yard"?2.5:1.6),rough:l}}function kc(n,e=2){let t=n.width,i=n.height,s=n.getContext("2d").getImageData(0,0,t,i).data,r=document.createElement("canvas");r.width=t,r.height=i;let a=r.getContext("2d"),o=a.createImageData(t,i),l=o.data,c=(h,u)=>s[((u+i)%i*t+(h+t)%t)*4]/255;for(let h=0;h<i;h++)for(let u=0;u<t;u++){let f=(c(u+1,h)-c(u-1,h))*e,p=(c(u,h+1)-c(u,h-1))*e,d=Math.hypot(f,p,1),v=(h*t+u)*4;l[v]=(-f/d*.5+.5)*255,l[v+1]=(-p/d*.5+.5)*255,l[v+2]=(1/d*.5+.5)*255,l[v+3]=255}return a.putImageData(o,0,0),r}function zc(n="#e6d3b0",e=3){let t=document.createElement("canvas");t.width=t.height=256;let i=t.getContext("2d"),s=In(e);i.fillStyle=n,i.fillRect(0,0,256,256);for(let r=0;r<260;r++)i.fillStyle=`rgba(${s.chance(.5)?255:90},${s.chance(.5)?240:70},${s.chance(.5)?220:50},${s.range(.02,.07)})`,i.beginPath(),i.ellipse(s()*256,s()*256,s.range(6,40),s.range(3,14),s()*3,0,7),i.fill();for(let r=0;r<2e3;r++)i.fillStyle=`rgba(0,0,0,${s.range(.02,.06)})`,i.fillRect(s()*256,s()*256,1,1);return t}function Kp(){let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.45,"rgba(255,255,255,.85)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),n}function jp(){let n=document.createElement("canvas");n.width=64,n.height=256;let e=n.getContext("2d"),t=In(21);e.fillStyle="rgba(190,225,255,.55)",e.fillRect(0,0,64,256);for(let i=0;i<70;i++){let s=t()*64;e.fillStyle=`rgba(255,255,255,${t.range(.3,.9)})`,e.fillRect(s,t()*256,t.range(1,3),t.range(12,60))}return n}var mt=(n,e=.85,t=0,i={})=>new vt({color:n,roughness:e,metalness:t,...i}),jt=(n,e,t=0,i=0,s=0,r=!0)=>{let a=new Lt(n,e);return a.position.set(t,i,s),a.castShadow=r,a.receiveShadow=!0,a},bt=(n,e,t,i,s,r,a)=>jt(new Kt(n,e,t),i,s,r,a),is=(n,e,t,i,s,r,a,o=20)=>jt(new Ut(n,e,t,o),i,s,r,a),Gn=(n,e=1,t=!0)=>{let i=new dn(n);return i.wrapS=i.wrapT=ri,i.repeat.set(e,e),t&&(i.colorSpace=nn),i.anisotropy=8,i},cd={};function Jv(n){if(!cd[n]){let e=ld(n),t=n==="yard"?9:n==="hall"?8:12;cd[n]={map:Gn(e.color,t),normalMap:Gn(e.normal,t,!1),roughnessMap:Gn(e.rough,t,!1)}}return new vt({...cd[n],roughness:1,metalness:0,normalScale:new ue(.8,.8),envMapIntensity:n==="yard"?.25:1})}function _o(n,e,t,i,s,r,a,o=.06){let l=new An(t,i,12,1),c=l.attributes.position;for(let h=0;h<c.count;h++){let u=c.getX(h)/t+.5;c.setZ(h,Math.sin(u*Math.PI)*o)}return l.computeVertexNormals(),jt(l,new vt({map:Gn(ci({seed:n,w:t,h:i,pattern:e,material:"wool"},256)),roughness:.95,side:ln}),s,r,a)}var hi=(n,e,t=24)=>jt(new qs(n.map(([i,s])=>new ue(i,s)),t),e),Qn=(n,e,t,i,s=8)=>{let r=new F().subVectors(e,n),a=jt(new Ut(t,t,r.length(),s),i);return a.position.copy(n).addScaledVector(r,.5),a.quaternion.setFromUnitVectors(new F(0,1,0),r.normalize()),a},Ot=(n,e,t)=>new F(n,e,t),$r=(n,e,t)=>{let i=document.createElement("canvas");return i.width=n,i.height=e,t(i.getContext("2d"),n,e),i},At=(n,e,t,i,s=0)=>(n.position.set(e,t,i),n.rotation.y=s,n);function Kv(){let n=new ct,e=mt(3883592,.5,.6),t=mt(11558975,.92),i=mt(8142632,.75),s=mt(9067058,.8);for(let r of[-.42,.42])for(let a of[-.22,.22])n.add(Qn(Ot(r,0,a),Ot(r*.95,.62,a*.95),.014,e));for(let r of[.25,.6])n.add(Qn(Ot(-.42,r,-.22),Ot(.42,r,-.22),.012,e),Qn(Ot(-.42,r,.22),Ot(.42,r,.22),.012,e));for(let r of[-.21,.21]){let a=hi([[0,0],[.08,.01],[.17,.1],[.2,.25],[.18,.4],[.11,.5],[.09,.53],[.1,.56],[.085,.57],[0,.57]],t,28);n.add(At(a,r,.3,0));let o=hi([[.001,0],[.08,.008],[.165,.09],[.175,.12],[.001,.12]],i,28);o.scale.setScalar(1.02),n.add(At(o,r,.299,0)),n.add(At(jt(new Ut(.13,.13,.018,24),s),r,.88,0))}return n.add(At(jt(new Ut(.035,.03,.08,14,1,!0),mt(13225683,.25,1,{side:ln})),.02,.93,.02)),n}function jv(){let n=new ct,e=mt(8014632,.7);for(let r of[-.9,.9])for(let a of[-.42,.42])n.add(At(hi([[.035,0],[.04,.08],[.03,.16],[.045,.24],[.03,.34],[.038,.46],[0,.47]],e,12),r,0,a));for(let r of[-.42,.42])n.add(Qn(Ot(-.95,.43,r),Ot(.95,.43,r),.03,e,10));for(let r of[-.9,.9])n.add(Qn(Ot(r,.43,-.46),Ot(r,.43,.46),.028,e,10));let t=$r(256,128,r=>{r.fillStyle="#c9a66b",r.fillRect(0,0,256,128),r.lineWidth=4;for(let a=-128;a<384;a+=12)r.strokeStyle="#a88444",r.beginPath(),r.moveTo(a,0),r.lineTo(a+128,128),r.stroke(),r.strokeStyle="#e0c48c",r.beginPath(),r.moveTo(a+128,0),r.lineTo(a,128),r.stroke()}),i=jt(new An(1.8,.84),new vt({map:Gn(t,1),roughness:.95,side:ln}),0,.44,0);i.rotation.x=-Math.PI/2,n.add(i);let s=new Lt(new Pi(.2,16,10),mt(12071466,.9));return s.scale.set(1,.35,.6),n.add(At(s,-.7,.5,0)),n}function Qp(n){let e=new ct,t=mt(n,.45);e.add(At(jt(new Kt(.44,.035,.42),t),0,.44,0));let i=jt(new Kt(.44,.42,.03),t);i.rotation.x=-.15,e.add(At(i,0,.67,-.21));for(let s of[-.19,.19])for(let r of[-.18,.18])e.add(Qn(Ot(s,.44,r),Ot(s*1.12,0,r*1.15),.016,t));for(let s of[-.22,.22])e.add(Qn(Ot(s,.46,.18),Ot(s,.62,-.05),.014,t));return e}function Qv(){let n=new ct,e=mt(3093303,.6,.5);n.add(hi([[.05,0],[.12,.02],[.08,.16],[.1,.18],[.18,.26],[.2,.3],[.17,.3],[0,.22]],e,20));let t=new ai(new Fr(.03,0),new vt({color:2759184,emissive:16734736,emissiveIntensity:.9,roughness:1}),9),i=new Jt,s=In(3);for(let c=0;c<9;c++)i.position.set((s()-.5)*.22,.27,(s()-.5)*.22),i.rotation.set(s()*3,s()*3,0),i.updateMatrix(),t.setMatrixAt(c,i.matrix);n.add(t);let r=mt(2789258,.3,.1);n.add(At(hi([[0,0],[.09,.005],[.11,.06],[.1,.14],[.05,.19],[.03,.2],[0,.2]],r,24),0,.3,0)),n.add(Qn(Ot(.07,.36,0),Ot(.19,.46,0),.012,r,8));let a=jt(new _s(.07,.008,6,16,Math.PI),mt(2236962,.5));n.add(At(a,0,.5,0));let o=new ct;o.add(At(jt(new Kt(.5,.03,.36),mt(9067058,.7)),0,.28,0));for(let c of[-.21,.21])for(let h of[-.14,.14])o.add(Qn(Ot(c,0,h),Ot(c,.27,h),.015,mt(7029795,.7)));o.add(At(jt(new Ut(.2,.2,.012,28),mt(13214283,.3,.9)),0,.302,0));let l=new vt({color:12741150,roughness:.1,transparent:!0,opacity:.75});for(let c=0;c<5;c++){let h=c/5*Math.PI*2;o.add(At(jt(new Ut(.022,.018,.07,10),l),Math.cos(h)*.11,.345,Math.sin(h)*.11))}return n.add(At(o,.6,0,.05)),n}function eM(n){let e=$r(256,512,(i,s,r)=>{i.fillStyle="#fff",i.fillRect(0,0,s,r),i.fillStyle="#000";for(let a=40;a<r;a+=64)for(let o=32;o<s;o+=64)i.beginPath(),i.moveTo(o,a-22),i.lineTo(o+22,a),i.lineTo(o,a+22),i.lineTo(o-22,a),i.closePath(),i.fill();i.fillStyle="#fff";for(let a=40;a<r;a+=64)for(let o=32;o<s;o+=64)i.beginPath(),i.arc(o,a,7,0,7),i.fill()}),t=new dn(e);return jt(new An(.86,2),new vt({color:n,roughness:.45,metalness:.4,alphaMap:t,alphaTest:.5,side:ln}))}function tM(n){let e=new ct,t=mt(6177584,.95);e.add(hi([[.2,0],[.16,.3],[.14,1.2],[.12,1.9],[.06,2.4],[0,2.45]],t,10));let i=[Ot(-.9,2.6,.2),Ot(.8,2.8,-.2),Ot(.1,3.1,-.6),Ot(-.4,2.9,-.7),Ot(.6,2.4,.5)];for(let u of i)e.add(Qn(Ot(0,1.8,0),u,.05,t,6));let s=$r(64,64,u=>{u.fillStyle="#000",u.fillRect(0,0,64,64),u.fillStyle="#fff";for(let f=0;f<7;f++){let p=-.9+f*.3;u.save(),u.translate(32,60),u.rotate(p),u.beginPath(),u.ellipse(0,-26,5,16,0,0,7),u.fill(),u.restore()}}),r=new vt({color:5212725,roughness:.8,alphaMap:new dn(s),alphaTest:.5,side:ln}),a=n===0?220:n===2?900:560,o=new ai(new An(.42,.42),r,a),l=new Jt,c=In(11),h=new Ze;for(let u=0;u<a;u++){let f=i[u%i.length];l.position.set(f.x+(c()-.5)*1.3,f.y+(c()-.4)*.9,f.z+(c()-.5)*1.3),l.rotation.set(c()*3,c()*3,c()*3),l.updateMatrix(),o.setMatrixAt(u,l.matrix),o.setColorAt(u,h.setHSL(.27+c()*.05,.45,.28+c()*.12))}return o.castShadow=!0,e.add(o),e}function e0(n=.18){let e=new ct;e.add(hi([[0,0],[n*.7,0],[n,n*1.4],[n*1.1,n*1.5],[0,n*1.5]],mt(11097914,.9),18));let t=mt(4160047,.9,0,{flatShading:!0});for(let i=0;i<4;i++){let s=jt(new Fr(n*(.7+i*.1),1),t);s.position.set((i%2-.5)*n*.6,n*1.9+i*n*.25,(i>1?.3:-.3)*n),e.add(s)}return e}function nM(n,e){let t=new ct,i=new dn(Ts(n||Ds,256,e==="en"?"en":"ar"));i.colorSpace=nn,t.add(jt(new Kt(2.3,1.2,.08),mt(1844306,.4,.3)));let s=jt(new An(2.16,1.08),new vt({map:i,emissive:16777215,emissiveMap:i,emissiveIntensity:.35,roughness:.4}),0,0,.045);t.add(s);for(let r of[-.8,.8])t.add(Qn(Ot(r,.6,0),Ot(r,.95,-.05),.012,mt(8947848,.4,.8)));return t}function dd(n,e,t,i=14){let s=[[-n/2,0],[-n/2,e]],r=n/2*1.25,a=n/2-r;for(let o=1;o<=i;o++){let l=o/i,c=-n/2+l*(n/2),h=e+(t-e)*Math.sin(l*Math.PI/2)**.85;s.push([c,h])}for(let o=i-1;o>=0;o--){let l=o/i,c=n/2-l*(n/2),h=e+(t-e)*Math.sin(l*Math.PI/2)**.85;s.push([c,h])}return s.push([n/2,0]),s.map(([o,l])=>new ue(o,l))}function iM(n,e,t,i,s,r){let a=new oi(dd(n+i*2,e,t+i)),o=new Ws(dd(n,e,t).reverse());a.holes.push(o);let l=new ys(a,{depth:s,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:6});return jt(l,r)}function sM(n,e,t,i){return jt(new Ya(new oi(dd(n,e,t))),i)}function hd(n,e,t,i=16769712,s=.11){let r=n.y-e,a=$r(32,128,l=>{let c=l.createLinearGradient(0,0,0,128);c.addColorStop(0,"rgba(255,255,255,0.9)"),c.addColorStop(1,"rgba(255,255,255,0)"),l.fillStyle=c,l.fillRect(0,0,32,128)}),o=new Lt(new Ut(.06,t,r,28,1,!0),new Bn({color:i,map:new dn(a),transparent:!0,opacity:s,depthWrite:!1,blending:io,side:ln}));return o.position.set(n.x,e+r/2,n.z),o.renderOrder=5,o}function t0(n,e,t){let i=new ct,s=.07;return i.add(bt(n+2*s,s,.06,t,0,e/2+s/2,0),bt(n+2*s,s,.06,t,0,-e/2-s/2,0),bt(s,e,.06,t,-n/2-s/2,0,0),bt(s,e,.06,t,n/2+s/2,0,0)),i}function rM(n){let e=new ct,t=new vt({color:16765578,emissive:16757575,emissiveIntensity:1.6,roughness:.3,transparent:!0,opacity:.92});e.add(hi([[0,-.3],[.05,-.28],[.12,-.2],[.14,-.1],[.12,.02],[.07,.08],[.02,.12],[0,.13]],t,8)),e.add(hi([[0,-.36],[.03,-.33],[.06,-.3],[.13,-.21],[0,-.21]],n,8),hi([[0,.11],[.08,.09],[.05,.16],[.02,.22],[0,.24]],n,8));for(let i=0;i<8;i++){let s=i/8*Math.PI*2;e.add(Qn(Ot(Math.cos(s)*.06,.09,Math.sin(s)*.06),Ot(Math.cos(s)*.145,-.1,Math.sin(s)*.145),.005,n,4))}return e.add(Qn(Ot(0,.24,0),Ot(0,1.6,0),.006,n,4)),e}function n0(n,e,t,i,s){let r=new ct,a=mt(4860957,.45,.1);r.add(bt(t+.1,.32,i+.1,a,0,.16,0),bt(t+.14,.03,i+.14,s,0,.335,0));let o=.35;for(let l=0;l<e;l++){let c=.06+l%2*.015,h=Gn(ci({seed:n+l,w:1.2,h:1.8,pattern:["kilim","medallion","geo","floral","stripes","prayer"][(n+l)%6]},128),1),u=jt(new Kt(t*(.92+l%3*.03),c,i*(.9+l%2*.05)),new vt({map:h,roughness:.95}),(l%2-.5)*.03,o+c/2,(l*7%3-1)*.02);u.rotation.y=(l*13%5-2)*.03,r.add(u),o+=c}return r}function ud(){let n=new ct;n.add(hi([[0,0],[.17,0],[.24,.42],[.27,.46],[0,.46]],mt(2830138,.35,.3),20));let e=$r(64,128,i=>{i.fillStyle="#000",i.fillRect(0,0,64,128),i.strokeStyle="#fff",i.lineWidth=3,i.beginPath(),i.moveTo(32,128),i.lineTo(32,4),i.stroke();for(let s=12;s<124;s+=7)i.beginPath(),i.moveTo(32,s),i.lineTo(32-28*(1-s/140),s+14),i.moveTo(32,s),i.lineTo(32+28*(1-s/140),s+14),i.stroke()}),t=new vt({color:4161338,alphaMap:new dn(e),alphaTest:.5,side:ln,roughness:.8});for(let i=0;i<9;i++){let s=jt(new An(.45,.95),t,0,.9,0);s.geometry.translate(0,.42,0),s.position.y=.48,s.rotation.set(-.55-i%3*.15,i/9*Math.PI*2,0,"YXZ"),n.add(s)}return n}function aM(n,e){let t=mt(13214283,.22,1),i=mt(15327179,.55),s=new vt({map:Gn(zc("#3b2d3b",7),4),roughness:.85}),r=mt(1976911,.8);n.add(bt(16,5,.3,s,0,2.5,-5.05),bt(.3,5,14,s,-6.5,2.5,0),bt(.3,5,14,s,6.5,2.5,0));let a=$r(512,64,c=>{c.fillStyle="#14234b",c.fillRect(0,0,512,64),c.strokeStyle="#c9a24b",c.lineWidth=3;for(let h=0;h<512;h+=64)c.beginPath(),c.moveTo(h,32),c.lineTo(h+32,6),c.lineTo(h+64,32),c.lineTo(h+32,58),c.closePath(),c.stroke(),c.beginPath(),c.arc(h+32,32,9,0,7),c.stroke();c.fillStyle="#c9a24b",c.fillRect(0,0,512,4),c.fillRect(0,60,512,4)}),o=new vt({map:Gn(a,1),roughness:.5,metalness:.3});o.map.repeat.set(6,1),n.add(bt(16,.45,.05,o,0,4.45,-4.88));for(let c of[-6.33,6.33])n.add(At(bt(14,.45,.05,o,0,4.45,0),c,4.45,0,Math.PI/2));n.add(bt(16,.05,.06,t,0,.95,-4.88));let l=[[-2.6,401,"medallion"],[0,402,"prayer"],[2.6,403,"kilim"]];for(let[c,h,u]of l){let f=iM(1.9,2.3,3.55,.16,.12,i);f.position.set(c,0,-4.88),n.add(f);let p=sM(1.9,2.3,3.55,r);p.position.set(c,0,-4.89),n.add(p),n.add(At(_o(h,u,1.25,1.85,0,0,0,0),c,1.9,-4.84),At(t0(1.25,1.85,t),c,1.9,-4.84)),n.add(hd(Ot(c,4.6,-4.4),.95,.9)),n.add(At(jt(new Ut(.07,.09,.08,16),t),c,4.62,-4.55))}for(let c of[-4.35,-1.3,1.3,4.35])n.add(At(hi([[.2,0],[.2,.12],[.15,.18],[.14,.3],[.13,3.7],[.15,3.8],[.22,3.92],[.24,4],[0,4]],i,24),c,0,-4.7)),n.add(At(bt(.5,.08,.5,t,0,0,0),c,4.03,-4.7));for(let c of[-1,1])for(let[h,u,f]of[[-2.6,411,"floral"],[.2,412,"geo"]]){let p=_o(u+(c>0?10:0),f,1.1,1.6,0,0,0,0),d=t0(1.1,1.6,t);for(let m of[p,d])m.position.set(c*6.32,2,h),m.rotation.y=-c*Math.PI/2,n.add(m);let v=jt(new Pi(.09,14,10),new vt({color:16769712,emissive:16760944,emissiveIntensity:1.4}));v.position.set(c*6.25,3.15,h),n.add(v),n.add(hd(Ot(c*6,3.3,h),1,.75,16769712,.07))}for(let[c,h,u]of[[-2.4,-1.6,3.2],[2.4,-1.6,3.2],[0,-3,3.5]])n.add(At(rM(t),c,u,h));if(n.add(At(n0(501,e===0?3:6,.9,.6,t),-4,0,-1.6,.25),At(n0(511,e===0?3:5,.9,.6,t),4,0,-1.6,-.25)),e>0){let c=new ct;c.add(bt(.06,1.4,.06,t,-.9,.7,0),bt(.06,1.4,.06,t,.9,.7,0),bt(1.9,.04,.5,t,0,.35,0));for(let h=0;h<4;h++){let u=jt(new Ut(.11,.11,1.7,20),new vt({map:Gn(ci({seed:520+h,w:1.4,h:2,pattern:["geo","kilim","medallion","floral"][h]},128),1),roughness:.95}),0,.5+h*.23,(h%2-.5)*.18);u.rotation.z=Math.PI/2,c.add(u)}n.add(At(c,-5.4,0,.9,Math.PI/2),At(ud(),5.4,0,-3.9),At(ud(),-5.5,0,-3.9),At(ud(),5.5,0,1.6))}n.add(is(2.25,2.3,.07,mt(2761264,.25,.1),0,.035,0,56)),n.add(is(1.9,2,.16,mt(3813183,.18,.1),0,.08,0,56)),n.add(jt(new _s(1.95,.03,10,80),new vt({color:13214283,emissive:16758858,emissiveIntensity:.6,metalness:1,roughness:.25}),0,.17,0).rotateX(Math.PI/2)),n.add(hd(Ot(0,4.8,0),.17,2,16773328,.07))}function i0(n,e={}){let t=e.quality??1,i=new ct,s=jt(new An(30,30),Jv(n),0,0,0,!1);if(s.rotation.x=-Math.PI/2,i.add(s),n==="yard"){let r=new vt({map:Gn(zc("#dcc39a",3),3),roughness:.95}),a=mt(2074272,.45,.4);i.add(bt(14,2.6,.25,r,0,1.3,-5.2),bt(.25,2.6,12,r,-6.2,1.3,0),bt(.25,2.6,12,r,6.2,1.3,0)),i.add(bt(14.1,.12,.32,mt(12096618),0,2.66,-5.2),bt(14,.25,.27,mt(11043932),0,.125,-5.18));for(let o of[2.97,3.83])i.add(At(eM(2068362),o,1.1,-5.03));i.add(bt(1.86,.06,.06,a,3.4,2.12,-5.02),bt(1.86,.06,.06,a,3.4,.08,-5.02),bt(.06,2.1,.06,a,2.52,1.1,-5.02),bt(.06,2.1,.06,a,4.28,1.1,-5.02),bt(.04,2.1,.05,a,3.4,1.1,-5)),i.add(bt(1.2,1,.06,mt(7049134,.15,.2),-3.2,1.6,-5.05),bt(1.3,.08,.1,mt(8018490),-3.2,1.05,-5)),i.add(is(.38,.38,1,mt(3108784,.35,.1),-5.3,.5,-4.2),is(.4,.4,.04,mt(2051968,.3),-5.3,1.02,-4.2)),i.add(At(tM(t),5,0,-3.8)),i.add(At(Kv(),-4.3,0,-4.55)),i.add(At(jv(),3.6,0,-3.3,-.12)),t>0&&(i.add(At(Qp(13119786),-2.6,0,-4.2,.3),At(Qp(3120708),-1.9,0,-4.35,-.2)),i.add(At(Qv(),1.6,0,-4.4))),i.add(At(e0(),-5.4,0,-3.2),At(e0(.15),5.6,0,-2.4)),i.add(is(.012,.012,9,mt(5592405,.5,.6),0,2.2,-4.6,6).rotateZ(Math.PI/2)),i.add(_o(101,"kilim",1,1.25,-1.6,1.58,-4.6),_o(102,"medallion",1.1,1.3,.1,1.55,-4.6),_o(103,"bursh",.9,1.1,1.75,1.65,-4.6))}else if(n==="shop"){let r=ld("shop"),a=new vt({map:Gn(r.color,4),normalMap:Gn(r.normal,4,!1),roughness:.25}),o=new vt({map:Gn(zc("#f1efe8",5),3),roughness:.9});i.add(bt(14,3.2,.2,o,0,1.6,-4.6),bt(.2,3.2,12,o,-5.6,1.6,0),bt(.2,3.2,12,o,5.6,1.6,0)),i.add(bt(14,1.2,.22,a,0,.6,-4.58),bt(.22,1.2,12,a,-5.58,.6,0),bt(.22,1.2,12,a,5.58,.6,0)),i.add(bt(14,.06,.24,mt(1844306,.5),0,1.22,-4.57)),i.add(At(nM(e.brand,e.lang),0,2.15,-4.46));for(let l of[-3,3])i.add(is(.018,.018,1.2,new vt({color:16777215,emissive:16054527,emissiveIntensity:1.4}),l,2.95,-4.4,8).rotateZ(Math.PI/2)),i.add(bt(1.25,.04,.08,mt(14540253,.4,.5),l,2.99,-4.43));i.add(bt(2.6,.9,.7,mt(8018490,.55),-3.6,.45,-3.9),bt(2.7,.06,.8,mt(12876349,.35),-3.6,.93,-3.9)),i.add(bt(2.4,.05,.6,mt(9080726,.4,.8),2.85,1.2,-4.2),bt(2.4,.05,.6,mt(9080726,.4,.8),2.85,.4,-4.2));for(let l=0;l<5;l++){let c=jt(new Ut(.14,.14,1.6,24),new vt({map:Gn(ci({seed:200+l,w:1.4,h:2,pattern:["medallion","kilim","geo","floral","stripes"][l]},128)),roughness:.95}),1.95+l*.45,.58,-4.15);c.rotation.z=Math.PI/2,c.rotation.y=Math.PI/2,i.add(c)}i.add(is(.12,.12,.012,mt(10134445,.3,.9),0,.006,-2.2,24)),i.add(is(.3,.26,.42,mt(3108784,.4),4.6,.21,-3.6),is(.32,.32,.02,mt(2051968,.4),4.6,.42,-3.6))}else aM(i,t);return i}var vo=new F;function ui(n,e,t,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;vo.copy(e),vo[i]=0,vo.normalize();let c=.5*a/(a+o),h=1-vo.angleTo(n)/l;return Math.sign(vo[t])===1?h*c:o/(a+o)+c+c*(1-h)}var Hc=class n extends Kt{constructor(e=1,t=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new F,c=new F,h=new F(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,d=u.length/6,v=new F,m=.5/a;for(let g=0,y=0;g<u.length;g+=3,y+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[g+0]=h.x*Math.sign(l.x)+c.x*r,u[g+1]=h.y*Math.sign(l.y)+c.y*r,u[g+2]=h.z*Math.sign(l.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/d)){case 0:v.set(1,0,0),p[y+0]=ui(v,c,"z","y",r,i),p[y+1]=1-ui(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),p[y+0]=1-ui(v,c,"z","y",r,i),p[y+1]=1-ui(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),p[y+0]=1-ui(v,c,"x","z",r,e),p[y+1]=ui(v,c,"z","x",r,i);break;case 3:v.set(0,-1,0),p[y+0]=1-ui(v,c,"x","z",r,e),p[y+1]=1-ui(v,c,"z","x",r,i);break;case 4:v.set(0,0,1),p[y+0]=1-ui(v,c,"x","y",r,e),p[y+1]=1-ui(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),p[y+0]=ui(v,c,"x","y",r,e),p[y+1]=1-ui(v,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var je=(n,e,t)=>new F(n,e,t),oM=je(0,1,0);function ir(n,e,t){let i=document.createElement("canvas");return i.width=n,i.height=e,t(i.getContext("2d"),n,e),i}function ss(n,{srgb:e=!0,repeat:t=[1,1],rotate:i=0}={}){let s=new dn(n);return s.wrapS=s.wrapT=ri,s.repeat.set(t[0],t[1]),i&&(s.center.set(.5,.5),s.rotation=i),e&&(s.colorSpace=nn),s.anisotropy=4,s}var Jr=null;function di(){if(Jr)return Jr;let n=In(77),e=(c,h)=>ir(256,64,(u,f,p)=>{u.fillStyle=c,u.fillRect(0,0,f,p);for(let d=0;d<28;d++){let v=n()*p;u.strokeStyle=h,u.globalAlpha=.1+n()*.28,u.lineWidth=.6+n()*1.8,u.beginPath();for(let m=0;m<=f;m+=6){let g=v+Math.sin(m*.02+d)*3+Math.sin(m*.07+d*1.7)*1.2;m===0?u.moveTo(m,g):u.lineTo(m,g)}u.stroke()}u.globalAlpha=1}),t=c=>ir(c?16:256,c?256:16,(h,u,f)=>{let p=c?f:u;h.fillStyle="#cfa568",h.fillRect(0,0,u,f);for(let d=0;d<40;d++){h.fillStyle=`rgba(${n()<.5?"120,82,40":"240,214,160"},${.15+n()*.2})`;let v=n()*p;c?h.fillRect(0,v,u,1):h.fillRect(v,0,1,f)}for(let d=18;d<p;d+=62+n()*18)h.fillStyle="rgba(105,68,32,.75)",c?h.fillRect(0,d,u,3):h.fillRect(d,0,3,f),h.fillStyle="rgba(250,228,180,.6)",c?h.fillRect(0,d+3,u,1):h.fillRect(d+3,0,1,f)}),i=ir(128,8,(c,h,u)=>{for(let f=0;f<u;f++)for(let p=0;p<h;p+=2){let d=95+Math.floor(n()*70);c.fillStyle=`rgb(${d},${d},${d})`,c.fillRect(p,f,2+Math.floor(n()*6),1)}}),s=ir(64,64,c=>{c.fillStyle="#000",c.fillRect(0,0,64,64),c.strokeStyle="#fff",c.lineWidth=2.2;for(let h=-64;h<128;h+=8)c.beginPath(),c.moveTo(h,0),c.lineTo(h+64,64),c.stroke(),c.beginPath(),c.moveTo(h+64,0),c.lineTo(h,64),c.stroke()}),r=ir(64,16,c=>{for(let h=0;h<64;h++){let u=Math.round(127+127*Math.sin(h/64*Math.PI*2*8));c.fillStyle=`rgb(${u},${u},${u})`,c.fillRect(h,0,1,16)}}),a=ss(kc(s,3),{srgb:!1,repeat:[6,2]}),o=ss(kc(r,4),{srgb:!1,repeat:[24,1]}),l=c=>{let h=new vt(c);return h.userData.shared=!0,h};return Jr={rattanU:l({map:ss(t(!1),{repeat:[3,1]}),roughness:.72}),rattanV:l({map:ss(t(!0),{repeat:[1,3]}),roughness:.72}),beech:l({map:ss(e("#c58a50","#7b4a22")),roughness:.55}),maple:l({map:ss(e("#e2bf8a","#a57844")),roughness:.5}),alu:l({color:13883871,metalness:1,roughness:.34,roughnessMap:ss(i,{srgb:!1,repeat:[1,6]})}),chrome:l({color:15922422,metalness:1,roughness:.1}),steel:l({color:10990011,metalness:.75,roughness:.3}),paintGrey:l({color:10135218,metalness:.55,roughness:.34}),paintBlue:l({color:1920926,metalness:.35,roughness:.32}),blue:l({color:2060241,roughness:.32}),blueDeep:l({color:1724320,roughness:.38}),red:l({color:13119786,roughness:.34}),yellow:l({color:15906565,roughness:.33}),orange:l({color:15756315,roughness:.35}),green:l({color:3120708,roughness:.5}),greenDark:l({color:2060082,roughness:.55}),black:l({color:1776928,roughness:.5}),grey:l({color:6054763,roughness:.45}),greyLight:l({color:12107718,roughness:.4}),white:l({color:15988215,roughness:.3}),rubber:l({color:1250067,roughness:.88}),grip:l({color:1447962,roughness:.75,normalMap:a,normalScale:new ue(.6,.6)}),hoseGreen:l({color:3050298,roughness:.5,normalMap:o}),hoseGrey:l({color:8160138,roughness:.5,normalMap:o}),hoseBlack:l({color:1710618,roughness:.45,normalMap:o}),brass:l({color:13214283,metalness:1,roughness:.27}),bristleDark:l({color:2828068,roughness:.9}),bristleWhite:l({color:15590607,roughness:.85}),bristleGrey:l({color:4013373,roughness:.9}),leather:l({color:7028514,roughness:.7}),clear:(()=>{let c=new vt({color:15135743,roughness:.06,metalness:0,transparent:!0,opacity:.32,depthWrite:!1});return c.userData.shared=!0,c})()},Jr}var Bt=(n,e,t=0,i=0,s=0)=>{let r=new Lt(n,e);return r.position.set(t,i,s),r.castShadow=!0,r.receiveShadow=!0,r},Ni=(n,e,t,i,s,r,a,o)=>Bt(new Hc(n,e,t,3,Math.min(i,n/2,e/2,t/2)),s,r,a,o),tr=(n,e,t,i,s,r,a=16)=>{let o=Bt(new Ut(n,n,e,a),t,i,s,r);return o.rotation.z=Math.PI/2,o},Zr=(n,e,t=32)=>Bt(new qs(n.map(([i,s])=>new ue(i,s)),t),e),Ui=(n,e,t,i=32,s=8,r=!1)=>Bt(new vs(new xs(n,r,"catmullrom",.5),i,e,s,r),t);function bn(n,e,t,i,s=12,r=t){let a=new F().subVectors(e,n),o=a.length(),l=Bt(new Ut(r,t,o,s),i);return l.position.copy(n).addScaledVector(a,.5),l.quaternion.setFromUnitVectors(oM,a.normalize()),l}function nr(n,e,t,i,s){let r=Bt(new _s(t,i,6,20),s);return r.position.copy(n),r.quaternion.setFromUnitVectors(je(0,0,1),e.clone().normalize()),r}function Fi(n,e,t,i=.003){let s=new oi(n.map(([a,o])=>new ue(a,o))),r=new ys(s,{depth:e,bevelEnabled:i>0,bevelSize:i,bevelThickness:i,bevelSegments:2,curveSegments:10});return r.translate(0,0,-e/2),r.rotateY(Math.PI/2),Bt(r,t)}function s0(n,e,t,i,s=.004){let r=new ys(n,{depth:e,bevelEnabled:!0,bevelSize:s,bevelThickness:s,bevelSegments:3,curveSegments:16});return r.rotateX(-Math.PI/2),r.translate(0,i,0),Bt(r,t)}function Gc(n,e,t,i,s=1,r=.07){let a=new Ut(t*.7,t,e,6,1);a.translate(0,-e/2,0);let o=new ai(a,i,n.length);o.castShadow=!0,o.receiveShadow=!0;let l=In(s),c=n.map(([f,p])=>({x:f,z:p,ax:(l()-.5)*r,az:(l()-.5)*r})),h=new Jt,u=(f=0,p=0)=>{for(let d=0;d<c.length;d++){let v=c[d];h.position.set(v.x,e,v.z),h.rotation.set(v.ax+p,0,v.az-f),h.updateMatrix(),o.setMatrixAt(d,h.matrix)}o.instanceMatrix.needsUpdate=!0};return u(),{mesh:o,flex:u}}var sr=n=>je(0,Math.cos(n),Math.sin(n)),Qt=(n,e,t)=>n.clone().addScaledVector(sr(e),t);function r0(n,e,t,i,s,r=.0115){let a=new ct,o=Qt(n,e,t);return a.add(bn(n,Qt(n,e,t*.55),r,i),bn(Qt(n,e,t*.5),o,r*.88,i)),a.add(nr(Qt(n,e,t*.52),sr(e),r*1.15,r*.45,Jr.black)),a.add(bn(Qt(n,e,t*.78),Qt(n,e,t*.98),r*1.35,s,12)),a.add(bn(o,Qt(n,e,t+.025),r*1.1,Jr.blueDeep,10)),{group:a,top:o}}var a0={beater(){let n=di(),e=new ct,t=.0045,i=(h,u,f,p)=>{let d=[];for(let v=0;v<90;v++){let m=v/90*Math.PI*2,g=h+u*Math.cos(3*(m-f));d.push(je(Math.sin(m)*g,t,p+Math.cos(m)*g))}return d};e.add(Ui(i(.112,.03,Math.PI/3,-.01),t,n.rattanU,160,6,!0),Ui(i(.104,.03,Math.PI/3,-.01),t*.8,n.rattanU,160,6,!0)),e.add(Ui(i(.05,.018,0,-.02),t*.9,n.rattanU,90,6,!0));for(let h of[-1,1])e.add(Ui([je(h*.016,t,.07),je(h*.011,.012,.14),je(h*.006,.032,.205),je(h*.003,.046,.245)],.0052,n.rattanU,24,6));let s=1.1,r=je(0,.046,.245),a=Qt(r,s,.58),o=sr(s);e.add(bn(r,a,.011,n.rattanV,12));let l=[];for(let h=0;h<=120;h++){let u=h/120,f=u*Math.PI*2*9,p=Qt(r,s,.04+u*.5),d=je(Math.cos(f),0,0).add(je(0,-Math.sin(f)*o.z,Math.sin(f)*o.y).multiplyScalar(1));l.push(p.addScaledVector(d.normalize(),.0115))}e.add(Ui(l,.0024,n.rattanU,240,5));for(let h=0;h<7;h++)e.add(nr(Qt(r,s,.005+h*.007),o,.0125,.0026,n.rattanU));for(let h=0;h<12;h++)e.add(nr(Qt(r,s,.46+h*.009),o,.0128,.0028,n.leather));e.add(Bt(new Pi(.0135,12,8),n.leather,a.x,a.y,a.z));for(let h=0;h<4;h++)e.add(nr(je(0,.012,.1+h*.012),je(0,.1,1),.02,.0022,n.rattanU));let c=0;return{g:e,hw:.13,hd:.14,round:.12,shadow:.3,sink:.25,orient:"blade",animate({active:h,dt:u}){if(!h)return c=0,{lift:0,pitch:0};let f=c;c+=u*3*Math.PI*2;let p=.5-.5*Math.cos(c),d=.1*p*p;return{lift:d,pitch:d/.7,impact:Math.floor(c/(Math.PI*2))>Math.floor(f/(Math.PI*2))}}}},vacuum(){let n=di(),e=new ct;e.add(Ni(.28,.032,.068,.012,n.grey,0,.018,0),Ni(.23,.007,.036,.003,n.greyLight,0,.036,-.004)),e.add(Bt(new Kt(.262,.008,.006),n.bristleGrey,0,.004,-.031),Bt(new Kt(.262,.004,.004),n.rubber,0,.002,.03));for(let l of[-1,1])e.add(tr(.011,.012,n.black,l*.112,.011,.024,14));e.add(Bt(new Ut(.011,.011,.006,16),n.red,.095,.038,.01)),e.add(Bt(new Pi(.02,16,12),n.grey,0,.04,.03));let t=.95,i=je(0,.05,.035),s=Qt(i,t,.45),r=Qt(i,t,.92);e.add(bn(i,s,.0155,n.chrome,14),bn(Qt(i,t,.42),r,.0175,n.chrome,14),nr(Qt(i,t,.43),sr(t),.019,.005,n.black)),e.add(Ni(.03,.03,.045,.01,n.black,...Qt(i,t,.44).toArray()));let a=r.clone(),o=Qt(i,t,1).add(je(0,.03,.03));return e.add(Ui([a,a.clone().lerp(o,.5).add(je(0,.02,-.01)),o],.02,n.grey,12,10)),e.add(Bt(new Kt(.012,.006,.03),n.red,o.x,o.y+.018,o.z-.02)),{g:e,hw:.14,hd:.035,round:.012,sink:.5,orient:"blade",cable:o.clone(),cableR:.019,cableMat:n.hoseGrey}},bucket(){let n=di(),e=new ct,t=new ct,i=Zr([[0,.004],[.104,.004],[.112,.012],[.117,.05],[.121,.051],[.122,.09],[.126,.091],[.129,.13],[.133,.131],[.139,.2],[.148,.205],[.151,.222],[.145,.226],[.138,.22],[.132,.2],[.103,.014],[0,.014]],n.blue,40);i.material=n.blue,i.geometry.computeVertexNormals(),t.add(i);let s=Bt(new Dr(.118,32),new vt({color:8369888,roughness:.05,transparent:!0,opacity:.7}),0,.12,0);s.rotation.x=-Math.PI/2,t.add(s);for(let o of[-1,1])t.add(Ni(.016,.03,.022,.004,n.blueDeep,o*.146,.195,0));let r=[];for(let o=0;o<=24;o++){let l=Math.PI*o/24;r.push(je(Math.cos(l)*.148,.205+Math.sin(l)*.15,0))}t.add(Ui(r,.0028,n.steel,48,6),tr(.011,.085,n.black,0,.356,0,12)),t.position.set(0,.31,.2),t.rotation.x=-1.95,e.add(t),t.updateMatrix();let a=null;for(let o=0;o<64;o++){let l=o/64*Math.PI*2,c=je(Math.cos(l)*.151,.222,Math.sin(l)*.151).applyMatrix4(t.matrix);(!a||c.y<a.y)&&(a=c)}return{g:e,mode:"held",hw:.09,hd:.09,round:.09,shadow:.35,orient:"fixed",nozzle:a,stream:[.024,.024],streamType:"arc"}},hose(){let n=di(),e=new ct,t=new ct;t.add(Fi([[-.06,.012],[.07,.012],[.07,-.012],[-.02,-.012],[-.045,-.09],[-.07,-.09],[-.065,-.03]],.024,n.black,.004));let i=Fi([[-.043,-.02],[-.022,-.02],[-.046,-.086],[-.066,-.086]],.026,n.green,.003);t.add(i),t.add(Fi([[-.012,-.016],[0,-.016],[-.022,-.075],[-.032,-.07]],.012,n.greyLight,.002));let s=Bt(new Ut(.02,.02,.016,16),n.yellow,0,0,-.078);s.rotation.x=Math.PI/2,t.add(s);let r=Bt(new Ut(.007,.01,.014,12),n.black,0,0,-.092);r.rotation.x=Math.PI/2,t.add(r);let a=Bt(new Ut(.012,.012,.03,14),n.brass,0,-.096,.058);t.add(a);let o=je(0,.33,.25),l=new F().subVectors(je(0,.02,0),o).normalize();return t.position.copy(o),t.quaternion.setFromUnitVectors(je(0,0,-1),l),e.add(t),t.updateMatrix(),{g:e,mode:"held",hw:.05,hd:.05,round:.05,shadow:.35,orient:"fixed",nozzle:je(0,0,-.1).applyMatrix4(t.matrix),stream:[.004,.05],streamType:"jet",cable:je(0,-.11,.058).applyMatrix4(t.matrix),cableR:.011,cableMat:n.hoseGreen}},washer(){let n=di(),e=new ct,t=new ct;t.add(bn(je(0,0,0),je(0,0,-.56),.0075,n.steel,12),bn(je(0,0,-.03),je(0,0,-.16),.015,n.grip,14)),t.add(bn(je(0,0,-.56),je(0,0,-.585),.011,n.brass,10),bn(je(0,0,-.585),je(0,0,-.602),.01,n.green,6)),t.add(Fi([[.02,.022],[-.06,.022],[-.07,0],[-.1,-.12],[-.065,-.12],[-.04,-.03],[.02,-.02]],.03,n.yellow,.005)),t.add(Fi([[-.008,-.025],[0,-.025],[-.03,-.1],[-.04,-.095]],.014,n.black,.002),Fi([[.015,-.02],[.022,-.02],[-.02,-.12],[-.03,-.118]],.01,n.black,.002));let i=je(0,.62,.5),s=new F().subVectors(je(0,0,.02),i).normalize();return t.position.copy(i),t.quaternion.setFromUnitVectors(je(0,0,-1),s),e.add(t),t.updateMatrix(),{g:e,mode:"held",hw:.12,hd:.04,round:.03,shadow:.3,orient:"fixed",nozzle:je(0,0,-.6).applyMatrix4(t.matrix),streamType:"fan",fanWidth:.16,cable:je(0,-.11,.08).applyMatrix4(t.matrix),cableR:.008,cableMat:n.hoseBlack}},chem(){let n=di(),e=new ct,t=new ct,i=Zr([[0,0],[.03,0],[.036,.004],[.038,.012],[.038,.13],[.034,.155],[.022,.172],[.0145,.178],[.0145,.19],[0,.19]],n.clear,32);i.scale.z=.72,i.renderOrder=3,i.castShadow=!1;let s=new vt({color:3842303,roughness:.15,transparent:!0,opacity:.88}),r=Zr([[0,.005],[.033,.005],[.035,.012],[.035,.118],[0,.118]],s,28);r.scale.z=.7;let a=document.createElement("canvas");a.width=512,a.height=160;let o=new dn(a);o.colorSpace=nn,o.anisotropy=4;let l=Bt(new Ut(.0386,.0386,.075,32,1,!0,Math.PI,Math.PI*2),new vt({map:o,roughness:.55}),0,.075,0);l.scale.z=.725,t.add(r,l,i,bn(je(0,.188,0),je(0,.01,-.004),.0022,n.greyLight,6)),t.add(Bt(new Ut(.0175,.0175,.016,20),n.white,0,.196,0));let c=Fi([[.022,.202],[.022,.235],[-.01,.25],[-.055,.248],[-.062,.232],[-.03,.225],[-.018,.204]],.03,n.red,.004);t.add(c);let h=Bt(new Ut(.008,.007,.014,6),n.orange,0,.239,-.069);h.rotation.x=Math.PI/2,t.add(h),t.add(Fi([[-.024,.224],[-.034,.224],[-.03,.17],[-.022,.172]],.016,n.red,.003)),t.position.set(0,.25,.2),t.rotation.x=-.75,e.add(t),t.updateMatrix();let u=(f,p,d)=>{let v=a.getContext("2d"),m=512,g=160,y=/[\u0600-\u06FF]/.test(f);v.fillStyle="#fbfbf8",v.fillRect(0,0,m,g),v.fillStyle=d,v.fillRect(0,0,m,34),v.fillRect(0,g-22,m,22),v.fillStyle="#14234b",v.textAlign="center",v.textBaseline="middle",v.direction=y?"rtl":"ltr";let b=46;for(v.font=`900 ${b}px Cairo, sans-serif`;v.measureText(f).width>230&&b>18;)b-=2,v.font=`900 ${b}px Cairo, sans-serif`;v.fillText(f,m/2,78),v.font="700 26px Cairo, sans-serif",v.direction="ltr",v.fillText(p,m/2,118),v.fillStyle=d,v.beginPath(),v.moveTo(m/2-150,58),v.quadraticCurveTo(m/2-132,92,m/2-150,100),v.quadraticCurveTo(m/2-168,92,m/2-150,58),v.fill(),o.needsUpdate=!0};return u("Shampoo","pH 7","#3aa0ff"),{g:e,mode:"held",hw:.05,hd:.035,round:.03,shadow:.4,orient:"fixed",nozzle:je(0,.239,-.076).applyMatrix4(t.matrix),mist:!0,setVariant({color:f,name:p,ph:d}){s.color.set(f),u(p,d,f)}}},brush(){let n=di(),e=new ct,t=.0375,i=.035,s=new oi;s.moveTo(-.088,-t),s.lineTo(i,-t),s.quadraticCurveTo(.088,-.03,.1,0),s.quadraticCurveTo(.088,.03,i,t),s.lineTo(-.088,t),s.quadraticCurveTo(-.1,t,-.1,.025),s.lineTo(-.1,-.025),s.quadraticCurveTo(-.1,-t,-.088,-t);let r=.03,a=(c,h,u)=>c<i?Math.abs(h)<t-u&&c>-.1+u:Math.abs(h)<(t-u)*(1-Math.pow((c-i)/(.1-i),1.7));e.add(s0(s,.02,n.beech,r)),e.add(Fi([[-.07,.054],[-.07,.06],[-.045,.098],[.035,.1],[.06,.06],[.06,.054],[.045,.054],[.03,.086],[-.035,.084],[-.055,.054]].map(([c,h])=>[-c,h]),.024,n.beech,.004));let o=[];for(let c=-.094,h=0;c<.1;c+=.0105,h++)for(let u=-t;u<=t;u+=.0115){let f=u+(h%2?.0057:0);a(c,f,.006)&&o.push([c,f])}let l=Gc(o,r,.0042,n.bristleDark,3);return e.add(l.mesh),{g:e,hw:.1,hd:.04,round:.02,shadow:.8,sink:.75,orient:"along",flex:l.flex}},softbrush(){let n=di(),e=new ct,t=new oi;t.absellipse(0,0,.092,.042,0,Math.PI*2,!1,0);let i=.034;e.add(s0(t,.022,n.maple,i,.005));let s=[];for(let l=0;l<=20;l++){let c=Math.PI*l/20;s.push(je(Math.cos(c)*.075,i+.026+Math.sin(c)*.03,0))}let r=Ui(s,.006,n.leather,30,6);r.scale.z=3.5,e.add(r);for(let l of[-1,1])e.add(Bt(new Ut(.005,.005,.004,10),n.brass,l*.075,i+.028,0));let a=[];for(let l=-.09,c=0;l<.092;l+=.0095,c++)for(let h=-.042;h<=.042;h+=.0098){let u=h+(c%2?.0049:0);l*l/(.084*.084)+u*u/(.035*.035)<1&&a.push([l,u])}let o=Gc(a,i,.0044,n.bristleWhite,5,.1);return e.add(o.mesh),{g:e,hw:.095,hd:.045,round:.04,shadow:.8,sink:.85,orient:"along",flex:o.flex}},rotary(){let n=di(),e=new ct,t=new ct;t.add(Bt(new Ut(.205,.205,.012,40),n.black,0,.02,0));let i=(d,v)=>{let m=[];for(let g=0;g<v;g++){let y=g/v*Math.PI*2;m.push([Math.cos(y)*d,Math.sin(y)*d])}return m},s=Gc([...i(.198,64),...i(.18,58),...i(.16,52),...i(.135,44),...i(.1,34),...i(.065,22)],.016,.0055,n.bristleGrey,9,.05);t.add(s.mesh);for(let d=0;d<6;d++){let v=d/6*Math.PI*2,m=Bt(new Kt(.11,.004,.014),n.steel,Math.cos(v)*.12,.027,Math.sin(v)*.12);m.rotation.y=-v,t.add(m)}e.add(t);let r=ir(256,256,d=>{let v=d.createRadialGradient(128,128,60,128,128,128);v.addColorStop(0,"rgba(60,60,60,0)"),v.addColorStop(.75,"rgba(70,70,70,.55)"),v.addColorStop(1,"rgba(40,40,40,.0)"),d.fillStyle=v,d.fillRect(0,0,256,256),d.strokeStyle="rgba(200,200,200,.18)";for(let m=0;m<40;m++)d.lineWidth=1+m%3,d.beginPath(),d.arc(128,128,70+m*1.4,m,m+1.2),d.stroke()}),a=Bt(new Dr(.236,40),new Bn({map:ss(r),transparent:!0,depthWrite:!1}),0,.034,0);a.rotation.x=-Math.PI/2,a.castShadow=!1,a.visible=!1,e.add(a);let o=Bt(new Ut(.237,.24,.026,44,1,!0),n.rubber,0,.03,0);o.material.side=ln,e.add(o),e.add(Zr([[.236,.042],[.236,.056],[.226,.074],[.19,.088],[.13,.095],[0,.097]],n.paintGrey,48));let l=[[.105,.095]];for(let d=.1;d<.27;d+=.012)l.push([.112,d],[.118,d+.004],[.118,d+.008],[.112,d+.012]);l.push([.112,.276],[.1,.29],[.072,.305],[.03,.312],[0,.313]),e.add(Zr(l,n.paintBlue,40)),e.add(Zr([[.04,.312],[.04,.322],[.03,.33],[0,.331]],n.paintGrey,24));let c=ir(256,64,d=>{d.fillStyle="#0f2f6b",d.fillRect(0,0,256,64),d.fillStyle="#ffd25e",d.font="900 30px Cairo, sans-serif",d.textAlign="center",d.textBaseline="middle",d.fillText('RUG EMPIRE \xB7 17"',128,33)}),h=Bt(new Ut(.1185,.1185,.04,24,1,!0,-.6,1.2),new vt({map:ss(c),roughness:.4,metalness:.2}),0,.2,0);h.castShadow=!1,e.add(h);for(let d of[-1,1])e.add(tr(.05,.03,n.rubber,d*.15,.06,.2,24),tr(.026,.034,n.greyLight,d*.15,.06,.2,16)),e.add(bn(je(d*.08,.09,.14),je(d*.03,.15,.22),.012,n.steel));e.add(tr(.008,.3,n.steel,0,.06,.2,8));let u=.78,f=je(0,.15,.22),p=Qt(f,u,1.02);e.add(bn(f,p,.017,n.chrome,14),nr(Qt(f,u,.62),sr(u),.02,.004,n.black)),e.add(tr(.016,.5,n.chrome,p.x,p.y,p.z,14));for(let d of[-1,1])e.add(tr(.02,.12,n.grip,d*.19,p.y,p.z,14)),e.add(Ui([je(d*.21,p.y,p.z),je(d*.2,p.y-.045,p.z-.03),je(d*.08,p.y-.055,p.z-.035)],.006,n.red,16,6));return e.add(Ni(.07,.05,.05,.01,n.black,p.x,p.y-.01,p.z+.02),Bt(new Ut(.008,.008,.012,12),n.red,p.x,p.y+.02,p.z+.02)),e.add(Ni(.03,.05,.02,.005,n.black,...Qt(f,u,.45).add(je(0,0,.02)).toArray())),{g:e,hw:.236,hd:.236,round:.236,shadow:.7,sink:.55,orient:"blade",spinner:t,blur:a,cable:p.clone().add(je(0,-.03,.04)),cableR:.007,cableMat:n.black}},squeegee(){let n=di(),e=new ct,t=a=>e.add(Bt(new Kt(.45,.034,.004),n.rubber,0,.017,a));t(-.006),t(.006),e.add(Fi([[-.014,.03],[.014,.03],[.014,.05],[.006,.058],[-.006,.058],[-.014,.05]],.46,n.alu,.002));for(let a of[-1,1])e.add(Ni(.012,.03,.032,.004,n.blueDeep,a*.236,.045,0));let i=1,s=je(0,.07,.012);e.add(bn(je(0,.055,0),s.clone().addScaledVector(sr(i),.06),.016,n.blueDeep,12,.011));let r=r0(Qt(s,i,.05),i,1.18,n.alu,n.blue);return e.add(r.group),{g:e,hw:.225,hd:.012,round:.006,sink:.5,orient:"blade"}},wetvac(){let n=di(),e=new ct;e.add(Ni(.3,.03,.064,.01,n.yellow,0,.022,0));for(let l of[-.031,.031])e.add(Bt(new Kt(.296,.012,.004),n.rubber,0,.006,l));let t=Bt(new Kt(.19,.012,.026),new vt({color:7031340,roughness:.1,transparent:!0,opacity:0}),0,.034,0);e.add(t,Bt(new Kt(.2,.02,.032),n.clear,0,.04,0)),e.add(Bt(new Pi(.02,16,12),n.black,0,.04,.03));let i=.95,s=je(0,.05,.035),r=Qt(s,i,.92);e.add(bn(s,Qt(s,i,.48),.017,n.chrome,14),bn(Qt(s,i,.45),r,.0185,n.chrome,14),nr(Qt(s,i,.46),sr(i),.021,.005,n.black));let a=Qt(s,i,.98).add(je(0,.02,.02));e.add(Ui([r,r.clone().lerp(a,.5).add(je(0,.02,-.01)),a],.022,n.black,12,10));let o=0;return{g:e,hw:.15,hd:.034,round:.01,sink:.5,orient:"blade",cable:a.clone(),cableR:.021,cableMat:n.hoseBlack,animate({active:l,dt:c}){return o+=((l?1:0)-o)*Math.min(1,c*4),t.material.opacity=o*(.6+.25*Math.sin(performance.now()/90)),t.scale.y=.4+o*.6,null}}},comb(){let n=di(),e=new ct;e.add(Ni(.46,.022,.036,.008,n.blue,0,.062,0),Ni(.4,.008,.016,.004,n.blueDeep,0,.076,0));let t=[];for(let o=0;o<30;o++){let l=-.215+o*.0148;t.push([l,-.008],[l+.0074,.008])}let i=Gc(t,.052,.0026,n.white,11,.03);e.add(i.mesh);let s=.95,r=je(0,.08,.012);e.add(bn(je(0,.07,0),Qt(r,s,.05),.016,n.blueDeep,12,.011));let a=r0(Qt(r,s,.04),s,1.12,n.alu,n.blue);return e.add(a.group),{g:e,hw:.23,hd:.012,round:.006,sink:.7,orient:"blade",flex:i.flex}}};function o0(n,e){let t=a0[n];if(!t)return null;let i={id:n,hw:.1,hd:.05,round:.01,shadow:.72,mode:"contact",sink:.6,orient:"blade",...t()};return i.g.visible=!1,i.g.traverse(s=>{s.isMesh&&s.castShadow===void 0&&(s.castShadow=!0)}),e.add(i.g),i}var pw=Object.keys(a0);var lM=`
attribute float aLayer; varying vec2 vUv; varying float vLayer; varying vec3 vWorld;
uniform float uPile;
void main(){ vUv = uv; vLayer = aLayer; vec3 p = position; p.y += aLayer * uPile;
  vec4 w = modelMatrix * vec4(p,1.0); vWorld = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,cM=`
precision highp float;
varying vec2 vUv; varying float vLayer; varying vec3 vWorld;
uniform sampler2D tPattern, tA, tB, tC, tD;
uniform vec2 uSize; uniform float uDensity, uPile, uTime, uOverlay, uFade, uShells, uWeave, uSheen, uFlat;
uniform vec3 uSun, uSunCol, uAmb, uDye, uSky;
uniform vec4 uToolA, uToolB, uToolC; // tool: (x, z, cos yaw, sin yaw) (half width, half depth, lift, press) (corner radius, shadow strength, -, -)
float hash(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
// signed distance (metres) from a world xz point to the tool's footprint, a rounded rectangle
float toolBox(vec2 p){ vec2 d = p - uToolA.xy; vec2 l = vec2(d.x*uToolA.z - d.y*uToolA.w, d.x*uToolA.w + d.y*uToolA.z);
  vec2 q = abs(l) - uToolB.xy + uToolC.x; return length(max(q,0.0)) + min(max(q.x,q.y),0.0) - uToolC.x; }
float lather(vec2 p){ return noise(p*9.0)*0.55 + noise(p*23.0)*0.3 + noise(p*61.0)*0.15; }
// soap bubbles in two sizes: xyz = sphere normal, w = inside a bubble
vec4 bubbles(vec2 p, float dens){
  vec4 best = vec4(0.0);
  for (int s = 0; s < 2; s++){
    float sc = s == 0 ? 48.0 : 118.0;
    vec2 g = p * sc; vec2 id = floor(g); vec2 f = fract(g) - 0.5;
    if (hash(id + float(s)*31.7) > dens * (s == 0 ? 1.1 : 1.35)) continue;
    vec2 o = (vec2(hash(id+5.1), hash(id+9.3)) - 0.5) * 0.35;
    float rr = mix(0.26, 0.47, hash(id+2.7));
    vec2 d = (f - o) / rr; float dd = dot(d,d);
    if (dd < 1.0 && best.w < 0.5) best = vec4(d.x, sqrt(1.0-dd), d.y, 1.0);
  }
  return best;
}
void main(){
  vec4 C0 = texture2D(tC, vUv); vec2 nap = C0.xy*2.0-1.0;
  float wet0 = min(1.0, texture2D(tA, vUv).a*1.5);
  // strands lean with the nap and mat down when wet
  vec2 uv = vUv - nap * vLayer * uPile * (0.8 + wet0) / uSize;
  vec2 P = uv * uSize;
  vec4 A = texture2D(tA, uv), B = texture2D(tB, uv), C = texture2D(tC, uv);
  float dust=A.r, soil=A.g, stain=A.b, wet=min(1.0,A.a*1.5), foam=B.r, soap=B.g, bleed=B.b, stress=B.a, slurry=C.b;
  // lather: patchy clumps whose size follows how much foam there is
  float lat = foam > 0.03 ? lather(P) : 0.0;
  float cover = foam > 0.03 ? smoothstep(0.32, 0.72, foam*1.2 + (lat-0.5)*0.95) : 0.0;
  vec4 bub = cover > 0.05 ? bubbles(P, 0.9) : vec4(0.0);
  float sdf = toolBox(vWorld.xz);
  float press = uToolB.w * (1.0 - smoothstep(-0.005, 0.02, sdf)); // pile squashed under a tool that touches it
  vec2 cell = P * uDensity; float h = hash(floor(cell));
  float foamH = cover * (0.75 + 0.5*lat);            // lather sits on top of the pile, thicker where it clumps
  bool onFoam = cover > 0.02 && uShells < 1.5;
  if (uShells > 1.5 && vLayer > 0.001) {
    float keep = (0.62 + 0.38*h) * (1.0 - stress*0.7) * (1.0 - wet*0.3);       // dense pile: most tufts reach near the top
    vec2 f = fract(cell) - 0.5 - (vec2(hash(floor(cell)+1.3), hash(floor(cell)+4.1)) - 0.5) * 0.35;
    bool strand = keep > vLayer && vLayer < 1.0 - press*0.85 && length(f) < 0.5*(1.3 - vLayer*0.5);
    bool inFoam = vLayer < foamH * (1.0 - press*0.8);
    if (!strand && !inFoam) discard;
    onFoam = inFoam;
  } else if (uShells > 1.5) onFoam = cover > 0.6;
  float tip = uShells > 1.5 ? vLayer : 1.0;
  // --- dyed wool: every knot slightly different, dye-lot banding (abrash), weave for flatweaves
  vec2 kn = P * uWeave; vec2 kc = floor(kn);
  vec3 col = texture2D(tPattern, (kc + 0.5) / (uSize * uWeave)).rgb;
  col *= 0.93 + 0.14 * hash(kc + 3.0);
  col *= 1.0 + 0.09 * (noise(vec2(P.y * 1.6, 0.5)) - 0.5);
  if (uFlat > 0.5) { vec2 wf = fract(kn * vec2(1.0, 2.0)); float ov = mod(kc.x + floor(kn.y*2.0), 2.0); col *= 0.84 + 0.16 * mix(sin(wf.x*3.1416), sin(wf.y*3.1416), ov); }
  col = mix(col, vec3(dot(col, vec3(0.3,0.5,0.2))) * 1.1, uFade*0.6);
  col = mix(col, mix(col, uDye, 0.75), smoothstep(0.03, 0.5, bleed));                         // dye that ran
  // --- dirt
  float clump = noise(P*55.0)*0.6 + noise(P*170.0)*0.4;
  vec3 mud = vec3(0.33,0.25,0.17) * (0.75 + 0.5*clump);
  col = mix(col, mix(col*0.45, mud, 0.55), clamp(soil*1.2*(0.8+0.4*clump), 0.0, 1.0));      // ground-in soil
  vec3 stainCol = texture2D(tD, uv).rgb;
  float tide = smoothstep(0.06, 0.18, stain) * (1.0 - smoothstep(0.22, 0.5, stain));          // dried tide mark at the edge
  col = mix(col, stainCol * (0.6 + 0.4*col), clamp(stain*0.95,0.0,1.0)); col *= 1.0 - tide*0.28;
  float fluff = noise(P*40.0)*0.5 + noise(P*130.0)*0.5;
  col = mix(col, vec3(0.66,0.6,0.5)*(0.88+0.24*fluff), clamp(dust*(0.55+0.45*fluff),0.0,0.82)*(0.7+0.3*tip)); // dust film: the pattern still shows faintly through it
  // --- water: darker, richer colour, dirty water sitting in the pile
  col = mix(col, pow(col, vec3(1.3)) * 0.72, wet);
  col = mix(col, col*vec3(0.55,0.44,0.33), clamp(slurry*1.3,0.0,1.0)*wet);
  // --- light: fibre (Kajiya-Kay) model following the nap
  vec3 V = normalize(cameraPosition - vWorld), L = normalize(uSun);
  vec3 T = normalize(vec3(nap.x*0.75, 1.0, nap.y*0.75));
  float TL = dot(T,L), TV = dot(T,V), sTL = sqrt(max(0.0,1.0-TL*TL)), sTV = sqrt(max(0.0,1.0-TV*TV));
  float diff = mix(0.6, 1.0, sTL);
  float fspec = pow(max(0.0, TL*TV + sTL*sTV), 28.0) * uSheen * (1.0 - wet*0.6);
  float ao = uShells > 1.5 ? 0.78 + 0.22*vLayer : 1.0;
  float fibre = 0.9 + 0.2*hash(floor(cell)+7.0);
  // tool shadow on the pile: soft cast shadow away from the sun + contact darkening where it presses
  vec2 so = -L.xz / max(L.y, 0.3) * uToolB.z;
  float ds = toolBox(vWorld.xz - so), soft = 0.045 + uToolB.z*0.35;
  float castSh = (ds < 0.0 ? 1.0 : exp(-ds / soft)) * uToolC.y * mix(1.0, 0.55, clamp(uToolB.z*3.0, 0.0, 1.0));
  float contact = (1.0 - smoothstep(0.0, 0.02, sdf)) * (press*0.5 + uToolC.y*0.3*(1.0 - clamp(uToolB.z*8.0, 0.0, 1.0)));
  float shade = (1.0 - castSh) * (1.0 - contact);
  vec3 lit = col * fibre * (uAmb * ao * (1.0 - castSh*0.45) * (1.0 - contact) + uSunCol * max(L.y,0.0) * diff * ao * shade);
  lit += uSunCol * fspec * tip * shade * 0.6;
  float fres = 0.04 + 0.5*pow(1.0 - max(V.y, 0.0), 4.0);
  lit += uSky * fres * wet * 0.45 * tip;                                                       // wet pile reflects the sky
  vec3 R = reflect(-L, vec3(0.0,1.0,0.0));
  lit += uSunCol * step(0.972, hash(floor(P*520.0))) * pow(max(dot(R, V), 0.0), 6.0) * wet * 1.5 * shade * tip; // glints
  // --- suds
  if (onFoam || cover > 0.02) {
    // volume from the lather height field, white suds turning brown as dirt comes out
    float e = 0.006; vec2 gr = vec2(lather(P+vec2(e,0.0)) - lather(P-vec2(e,0.0)), lather(P+vec2(0.0,e)) - lather(P-vec2(0.0,e))) / (2.0*e);
    vec3 n = normalize(vec3(-gr.x*0.02, 1.0, -gr.y*0.02));
    vec3 fc = mix(vec3(0.86,0.89,0.93), vec3(0.66,0.55,0.41), clamp(slurry*1.7,0.0,1.0));
    float wrapL = 0.4 + 0.6*max(dot(n,L),0.0);
    float crev = 0.62 + 0.38*smoothstep(0.25, 0.8, lat);                          // darker in the folds between clumps
    vec3 fcol = fc * crev * (uAmb*1.1*(0.8 + 0.2*(uShells > 1.5 ? vLayer/max(foamH,0.01) : 1.0)) + uSunCol*wrapL*0.85) * shade;
    if (bub.w > 0.5) { vec3 bn = normalize(bub.xyz); fcol *= 0.78 + 0.3*bn.y; fcol += uSunCol * pow(max(dot(reflect(-L, bn), V), 0.0), 40.0) * 0.9 * shade; }
    else fcol *= 0.9;
    fcol += uSunCol * pow(max(dot(reflect(-L, n), V), 0.0), 18.0) * 0.18 * shade;
    float edge = smoothstep(0.02, 0.35, cover);                                     // thin, see-through lather at the edges
    lit = mix(lit, fcol, onFoam ? edge : cover*0.6);
  }
  if (uOverlay > 0.5 && uOverlay < 1.5) { float d = clamp(dust+soil+stain,0.0,1.0); lit = mix(lit*0.35, mix(vec3(0.1,0.75,0.3), vec3(0.95,0.15,0.1), d), 0.75); }
  if (uOverlay > 1.5 && uOverlay < 2.5) lit = mix(lit*0.35, mix(vec3(0.95,0.85,0.2), vec3(0.1,0.3,0.95), wet), 0.75);
  if (uOverlay > 2.5) lit = mix(lit*0.3, mix(vec3(0.15,0.15,0.2), vec3(0.6,0.3,1.0), clamp(soap*1.5,0.0,1.0)), 0.8);
  gl_FragColor = vec4(lit, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,hM=`
attribute float aSize; attribute float aAlpha; attribute vec3 aColor; varying float vA; varying vec3 vC; uniform float uScale;
void main(){ vA = aAlpha; vC = aColor; vec4 mv = modelViewMatrix * vec4(position,1.0);
  gl_PointSize = aSize * uScale / max(0.05, -mv.z); gl_Position = projectionMatrix * mv; }`,uM=`
uniform sampler2D tSprite; varying float vA; varying vec3 vC;
void main(){ vec4 t = texture2D(tSprite, gl_PointCoord); float a = t.a * vA; if (a < 0.01) discard; gl_FragColor = vec4(vC, a);
  #include <colorspace_fragment>
}`;function l0(n){let e=new Nc({canvas:n,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1});e.toneMapping=so,e.toneMappingExposure=1,e.shadowMap.enabled=!0,e.shadowMap.type=$s;let t=new Hs,i=new Xr(e);t.environment=i.fromScene(new Oc,.04).texture;let s=new En(42,1,.05,80),r=new Ja(13625087,9071173,.9);t.add(r);let a=new to(16773336,2.4);a.castShadow=!0,a.shadow.mapSize.set(1024,1024),Object.assign(a.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:.5,far:30}),a.shadow.bias=-8e-4,a.shadow.normalBias=.02,t.add(a),t.add(a.target);let o=new ja(16769712,0,14,.55,.65,1.2);o.position.set(0,5,1.5),t.add(o),t.add(o.target);let l={renderer:e,scene:t,camera:s,quality:1,view:"work",envKind:null,rug:null,time:0,sunDir:new F(.4,.8,.3),sunCol:new Ze(1,.95,.85),amb:new Ze(.45,.47,.5),sky:new Ze(.55,.7,.95),hud:{top:120,bottom:210}},c=new ct;t.add(c);let h=new ct;t.add(h);let u=new ct;t.add(u);let f=(J,K=.85,he=0,Ne={})=>new vt({color:J,roughness:K,metalness:he,...Ne}),p=(J,K,he=0,Ne=0,Fe=0,Ue=!0)=>{let yt=new Lt(J,K);return yt.position.set(he,Ne,Fe),yt.castShadow=Ue,yt.receiveShadow=!0,yt},d=(J,K,he,Ne,Fe,Ue,yt)=>p(new Kt(J,K,he),Ne,Fe,Ue,yt),v=(J,K,he,Ne,Fe,Ue,yt,_t=20)=>p(new Ut(J,K,he,_t),Ne,Fe,Ue,yt),m=(J,K=1,he=!0)=>{let Ne=new dn(J);return Ne.wrapS=Ne.wrapT=ri,Ne.repeat.set(K,K),he&&(Ne.colorSpace=nn),Ne.anisotropy=8,Ne};function g(J,K={}){let he=J+"|"+(K.brand?JSON.stringify(K.brand):"");l.envKey!==he&&(l.envKind=J,l.envKey=he,c.traverse(Ne=>{if(Ne.geometry&&Ne.geometry.dispose(),Ne.material)for(let Fe of[].concat(Ne.material))Fe.userData&&Fe.userData.shared||Fe.dispose()}),c.clear(),c.add(i0(J,{quality:l.quality,brand:K.brand,lang:K.lang})))}let y=null,b=J=>.004+J.mat.pile*.011;function M(J,K){if(h.traverse(ze=>{ze.geometry&&ze.geometry.dispose(),ze.material&&ze.material.dispose&&ze.material.dispose()}),h.clear(),y)for(let ze of y.tex)ze.dispose();if(l.rug=J,H(),!J)return;let{w:he,h:Ne}=J.spec,Fe=J.mat.pile,Ue=l.quality===0?1:Fe>1?l.quality===2?22:13:Fe>.3?l.quality===2?12:8:4,yt=[],_t=[],me=[],Ct=[];for(let ze=0;ze<Ue;ze++){let Et=Ue===1?0:ze/(Ue-1),Pt=ze*4;yt.push(-he/2,0,-Ne/2,he/2,0,-Ne/2,he/2,0,Ne/2,-he/2,0,Ne/2),_t.push(0,0,1,0,1,1,0,1),me.push(Et,Et,Et,Et),Ct.push(Pt,Pt+2,Pt+1,Pt,Pt+3,Pt+2)}let et=new un;et.setAttribute("position",new xt(yt,3)),et.setAttribute("uv",new xt(_t,2)),et.setAttribute("aLayer",new xt(me,1)),et.setIndex(Ct);let en=()=>{let ze=new Gs(new Uint8Array(J.n*4),J.W,J.H,jn);return ze.magFilter=ze.minFilter=Tn,ze.needsUpdate=!0,ze};y={tex:[en(),en(),en(),en()]};let zt=y.tex[3].image.data;for(let ze=0;ze<J.n;ze++){let Et=J.stainType[ze]?sa[zi[J.stainType[ze]-1]].color:[.4,.3,.2];zt[ze*4]=Et[0]*255,zt[ze*4+1]=Et[1]*255,zt[ze*4+2]=Et[2]*255,zt[ze*4+3]=255}let w=new dn(K);w.colorSpace=nn,w.anisotropy=8,w.flipY=!1;let B=(ze,Et)=>K.getContext("2d").getImageData(ze,Et,1,1).data,Q=B(K.width>>1,K.height>>3),X=B(2,K.height>>1),q=J.spec.material,xe=new Jn({vertexShader:lM,fragmentShader:cM,uniforms:{tPattern:{value:w},tA:{value:y.tex[0]},tB:{value:y.tex[1]},tC:{value:y.tex[2]},tD:{value:y.tex[3]},uSize:{value:new ue(he,Ne)},uDensity:{value:Fe>1?230:420},uPile:{value:b(J)},uTime:{value:0},uOverlay:{value:0},uFade:{value:0},uShells:{value:Ue},uWeave:{value:q==="handwoven"?360:q==="shag"?140:260},uSheen:{value:q==="wool"||q==="handwoven"?.55:q==="polyester"?.35:q==="polypropylene"?.28:.12},uFlat:{value:Fe<.3?1:0},uSun:{value:l.sunDir},uSunCol:{value:l.sunCol},uAmb:{value:l.amb},uSky:{value:l.sky},uToolA:{value:new Zt(0,-99,1,0)},uToolB:{value:new Zt(.1,.1,0,0)},uToolC:{value:new Zt(.02,0,0,0)},uDye:{value:new Ze().setRGB(Q[0]/255,Q[1]/255,Q[2]/255,nn)}}}),Be=new Lt(et,xe);Be.position.y=.022,Be.frustumCulled=!1,h.add(Be);let le=new Ze().setRGB(X[0]/255,X[1]/255,X[2]/255,nn);h.add(d(he+.006,.022,Ne+.006,f(le.clone().multiplyScalar(.55),1),0,.011,0));for(let ze of[-1,1]){let Et=v(.011,.011,Ne,f(le,.95),ze*(he/2+.002),.02,0,8);Et.rotation.x=Math.PI/2,h.add(Et)}let de=Math.floor(he/.012),Le=new ai(new Ut(.0022,.0022,1,4),f(15656658,1),de*2),Qe=new Jt,pt=C(J.spec.seed),ke=0;for(let ze of[-1,1])for(let Et=0;Et<de;Et++){let Pt=.05+pt()*.025;Qe.position.set(-he/2+(Et+.5)*he/de+(pt()-.5)*.004,.004,ze*(Ne/2+Pt/2)),Qe.rotation.set(Math.PI/2,0,(pt()-.5)*.25),Qe.scale.set(1,Pt,1),Qe.updateMatrix(),Le.setMatrixAt(ke++,Qe.matrix)}Le.castShadow=!0,Le.receiveShadow=!0,h.add(Le),l.rugMat=xe,h.rotation.y=0,h.position.set(0,l.envKind==="hall"?.17:0,0),T(),_e()}function C(J){let K=J>>>0;return()=>{K=K+1831565813>>>0;let he=K;return he=Math.imul(he^he>>>15,he|1),he^=he+Math.imul(he^he>>>7,he|61),((he^he>>>14)>>>0)/4294967296}}function T(){let J=l.rug;if(!J)return;let[K,he,Ne]=y.tex.map(Fe=>Fe.image.data);for(let Fe=0,Ue=0;Fe<J.n;Fe++,Ue+=4)K[Ue]=J.dust[Fe]*255,K[Ue+1]=J.soil[Fe]*255,K[Ue+2]=J.stain[Fe]*255,K[Ue+3]=J.wet[Fe]*170,he[Ue]=J.foam[Fe]*255,he[Ue+1]=J.soap[Fe]*255,he[Ue+2]=J.bleed[Fe]*255,he[Ue+3]=J.stress[Fe]*255,Ne[Ue]=J.napX[Fe]*127+128,Ne[Ue+1]=J.napY[Fe]*127+128,Ne[Ue+2]=J.slurry[Fe]*255,Ne[Ue+3]=255;y.tex[0].needsUpdate=y.tex[1].needsUpdate=y.tex[2].needsUpdate=!0,l.rugMat.uniforms.uFade.value=J.fade||0}function _(J,K,he=0,Ne=0){let Fe=h.position.y;if(!l.rug||l.view==="show")return{y:Fe,cov:0,top:Fe};let{w:Ue,h:yt}=l.rug.spec,_t=Math.max(he,Ne,.005),me=Math.max(0,Math.min(J+_t,Ue/2)-Math.max(J-_t,-Ue/2))/(2*_t),Ct=Math.max(0,Math.min(K+_t,yt/2)-Math.max(K-_t,-yt/2))/(2*_t),et=me*Ct,en=Fe+.022+b(l.rug);return{y:et>.12?en:Fe,cov:et,top:en}}let E=256,U=document.createElement("canvas");U.width=U.height=E;let D=U.getContext("2d"),k=new dn(U);k.colorSpace=nn;let R=6,L=new Lt(new An(R,R),new vt({map:k,transparent:!0,roughness:.04,metalness:0,depthWrite:!1,envMapIntensity:1.6,polygonOffset:!0,polygonOffsetFactor:-2}));L.rotation.x=-Math.PI/2,L.position.y=.003,L.receiveShadow=!0,L.renderOrder=1,t.add(L);let A=!1;function H(){D.clearRect(0,0,E,E),k.needsUpdate=!0,L.visible=l.envKind!=="hall"}function O(J,K,he,Ne=0){let Fe=(J/R+.5)*E,Ue=(K/R+.5)*E,yt=Math.min(28,4+Math.sqrt(he)*40),_t=D.createRadialGradient(Fe,Ue,0,Fe,Ue,yt),me=Ne>.05?`${Math.round(92-Ne*30)},${Math.round(66-Ne*22)},${Math.round(40-Ne*12)}`:"60,62,68";_t.addColorStop(0,`rgba(${me},0.32)`),_t.addColorStop(.7,`rgba(${me},0.18)`),_t.addColorStop(1,`rgba(${me},0)`),D.fillStyle=_t,D.beginPath(),D.ellipse(Fe,Ue,yt*(.8+Math.random()*.5),yt*(.8+Math.random()*.5),Math.random()*3,0,7),D.fill(),A=!0}let z={},te=J=>z[J]||(z[J]=o0(J,u));function V(J,K){let he=te(J);he&&he.setVariant&&he.setVariant(K)}let W=m(jp(),1);W.repeat.set(1,2);let ee=new Lt(new Ut(1,1,1,14,1,!0),new Bn({map:W,transparent:!0,opacity:.78,depthWrite:!1,color:15135999})),ce=new Lt(new ka(1,1,20,1,!0),new Bn({color:15924223,transparent:!0,opacity:.22,depthWrite:!1,side:ln})),Re=document.createElement("canvas");Re.width=Re.height=64;{let J=Re.getContext("2d"),K=J.createRadialGradient(32,32,4,32,32,32);K.addColorStop(0,"rgba(0,0,0,.7)"),K.addColorStop(1,"rgba(0,0,0,0)"),J.fillStyle=K,J.fillRect(0,0,64,64)}let j=new Lt(new An(1,1),new Bn({map:new dn(Re),transparent:!0,depthWrite:!1,opacity:.5}));j.rotation.x=-Math.PI/2,j.renderOrder=2;let ge=document.createElement("canvas");ge.width=256,ge.height=64;{let J=ge.getContext("2d");J.fillStyle="rgba(190,225,255,.6)",J.fillRect(0,0,256,64);for(let K=0;K<60;K++)J.fillStyle=`rgba(255,255,255,${.3+Math.random()*.6})`,J.fillRect(Math.random()*256,Math.random()*64,15+Math.random()*50,1+Math.random()*2)}let Pe=new dn(ge);Pe.wrapS=Pe.wrapT=ri,Pe.colorSpace=nn;let Xe=new Bn({map:Pe,transparent:!0,opacity:.92,depthWrite:!1,color:15923711}),Ae=null;function Ke(J,K,he){Ae&&(u.remove(Ae),Ae.geometry.dispose());let Ne=new F(K.x,J.y+.01,K.z);Ae=new Lt(new vs(new Vs(J.clone(),Ne,K.clone()),20,he,8,!1),Xe),u.add(Ae)}let Vt=new un;Vt.setAttribute("position",new vn(new Float32Array(9),3)),Vt.setAttribute("uv",new vn(new Float32Array([.5,1,0,0,1,0]),2));let Ye=document.createElement("canvas");Ye.width=128,Ye.height=128;{let J=Ye.getContext("2d");J.fillStyle="rgba(210,235,255,.35)",J.fillRect(0,0,128,128);for(let K=0;K<40;K++)J.fillStyle=`rgba(255,255,255,${.25+Math.random()*.5})`,J.fillRect(Math.random()*128,Math.random()*128,1+Math.random()*2,20+Math.random()*60)}let ht=new dn(Ye);ht.wrapS=ht.wrapT=ri;let dt=new Lt(Vt,new Bn({map:ht,transparent:!0,depthWrite:!1,side:ln,opacity:.85}));dt.frustumCulled=!1,dt.visible=!1;let ae=null,Se="";u.add(ee,ce,j,dt),ee.visible=ce.visible=j.visible=!1;let we=new F(0,1,0),Oe=new F,Ce=new F;function at(J,K,he,Ne){let Fe=Oe.subVectors(K,he),Ue=Fe.length();J.position.copy(he).addScaledVector(Fe,.5),J.quaternion.setFromUnitVectors(we,Fe.normalize()),J.scale.set(Ne,Ue,Ne)}{let J=ee.geometry.attributes.position;for(let K=0;K<J.count;K++)J.getY(K)>0&&(J.setX(K,J.getX(K)*.25),J.setZ(K,J.getZ(K)*.25));J.needsUpdate=!0}function Ve(J,K){let he=`${K.x.toFixed(3)},${K.y.toFixed(3)},${K.z.toFixed(3)}`;if(ae&&he===Se&&ae.userData.id===J.id){ae.visible=!0;return}Se=he,ae&&(u.remove(ae),ae.geometry.dispose());let Ne=l.rug?l.rug.spec.h:2,Fe=K.x*.5+.35,Ue=Ne/2+1.6,yt=(zt,w)=>_(zt,w).y+J.cableR+.002,_t=K.x+(Fe-K.x)*.2,me=K.z+.35,Ct=K.x+(Fe-K.x)*.6,et=K.z+.85,en=new xs([K.clone(),new F(K.x,Math.max(yt(K.x,K.z+.12)+.05,K.y*.45),K.z+.14),new F(_t,yt(_t,me),me),new F(Ct,yt(Ct,et),et),new F(Fe,yt(Fe,Ue),Ue)],!1,"centripetal");ae=p(new vs(en,36,J.cableR,7),J.cableMat),ae.userData.id=J.id,u.add(ae)}let lt=null,nt=0,Tt=0;function G(J,K,he,Ne,Fe=0,Ue=0,yt=0,_t=.6){let me=J?te(J):null;for(let le in z)z[le]&&(z[le].g.visible=z[le]===me);ee.visible=ce.visible=dt.visible=!1,ae&&(ae.visible=!1),Ae&&(Ae.visible=!1);let Ct=l.rugMat&&l.rugMat.uniforms;if(!me){lt=null,j.visible=!1,Ct&&Ct.uToolA.value.set(0,-99,1,0);return}let et=me.g,en=lt!==me;lt=me;let zt=Math.hypot(Fe,Ue),w=(le,de)=>{let Le=le-nt;for(;Le>Math.PI;)Le-=2*Math.PI;for(;Le<-Math.PI;)Le+=2*Math.PI;nt+=Le*(en?1:de)};if(me.orient==="along"){if(zt>.002){let le=Math.atan2(-Ue,Fe),de=le-nt;for(;de>Math.PI;)de-=2*Math.PI;for(;de<-Math.PI;)de+=2*Math.PI;Math.abs(de)>Math.PI/2&&(le+=Math.PI),w(le,.22)}}else{let le=(l.rug?l.rug.spec.h/2:1)+.9,de=K*.35;w(Math.atan2(de-K,le-he)*(me.mode==="held"?.5:1),.3)}let B=_(K,he,me.hw,me.hd),Q=l.rug?b(l.rug):0,X=B.y;me.mode==="contact"?X+=Ne?-(me.sink*Q*(.45+_t*.55))*(B.cov>.12?1:0):.012:X+=Ne?0:.05;let q=Math.min(.1,Math.max(0,l.time-(me.lastT??l.time)));me.lastT=l.time;let xe=me.animate?me.animate({active:Ne,dt:q,press:_t}):null;if(xe&&xe.lift&&(X+=xe.lift),xe&&xe.impact&&B.cov>.12&&ne(K,he,"dust",6),en?et.position.set(K,X,he):(et.position.x+=(K-et.position.x)*.6,et.position.z+=(he-et.position.z)*.6,et.position.y=X),Tt+=((Ne?Math.min(1,zt*30):0)-Tt)*.2,et.rotation.order="YXZ",et.rotation.set((me.orient==="blade"?-Tt*.06:0)+(xe&&xe.pitch||0),nt,me.orient==="along"?Math.sin(l.time*18)*Tt*.05:0),me.spinner&&(me.spinner.rotation.y+=yt,Ne&&(et.position.x+=(Math.random()-.5)*.003,et.position.z+=(Math.random()-.5)*.003)),me.blur&&(me.blur.visible=Ne&&yt>.3,me.blur.rotation.z-=yt*.7),me.flex){let le=Fe*Math.cos(nt)-Ue*Math.sin(nt),de=Fe*Math.sin(nt)+Ue*Math.cos(nt),Le=Ne?14:0;me.fx=(me.fx||0)+(Math.max(-.35,Math.min(.35,le*Le))-(me.fx||0))*.3,me.fz=(me.fz||0)+(Math.max(-.35,Math.min(.35,de*Le))-(me.fz||0))*.3,me.flex(me.fx,me.fz)}let Be=me.mode==="held"?me.nozzle.y+(Ne?0:.05):Math.max(0,et.position.y-B.top)+.03;if(Ct&&(Ct.uToolA.value.set(et.position.x,et.position.z,Math.cos(nt),Math.sin(nt)),Ct.uToolB.value.set(me.hw,me.hd,Be,me.mode==="contact"&&Ne&&B.cov>.12?.45+_t*.55:0),Ct.uToolC.value.set(me.round,B.cov>.05?me.shadow:0,0,0)),j.visible=B.cov<.9,j.material.opacity=.5*(1-B.cov)*(me.mode==="held"?.6:1),j.position.set(et.position.x,h.position.y+.004,et.position.z),j.scale.set(me.hw*2.6+.05,me.hd*2.6+.05,1),j.rotation.z=nt,et.updateMatrixWorld(!0),me.mode==="held"&&Ne){let le=et.localToWorld(Ce.copy(me.nozzle)),de=new F(K,B.y+.004,he);if(me.streamType==="arc")Ke(le,de,me.stream[0]),Pe.offset.x=-l.time*2.5;else if(me.streamType==="fan"){let Le=me.fanWidth,Qe=Math.cos(nt)*Le,pt=-Math.sin(nt)*Le,ke=Vt.attributes.position;ke.setXYZ(0,le.x,le.y,le.z),ke.setXYZ(1,de.x-Qe,de.y,de.z-pt),ke.setXYZ(2,de.x+Qe,de.y,de.z+pt),ke.needsUpdate=!0,dt.visible=!0,ht.offset.y=l.time*4}else me.stream&&(ee.visible=!0,at(ee,le,de,me.stream[1]),W.offset.y=-l.time*3);me.mist&&(ce.visible=!0,at(ce,le,de,.16))}me.cable&&Ve(me,et.localToWorld(new F().copy(me.cable)))}let Rt=420,st=new Float32Array(Rt*3),kt=new Float32Array(Rt*3),ve=new Float32Array(Rt*3),Yt=new Float32Array(Rt),$e=new Float32Array(Rt),it=new Float32Array(Rt),I=new Float32Array(Rt),S=new Float32Array(Rt),Y=new Float32Array(Rt),fe=new Float32Array(Rt),oe=new Float32Array(Rt),be=new Float32Array(Rt),Me=new un;Me.setAttribute("position",new vn(st,3)),Me.setAttribute("aColor",new vn(kt,3)),Me.setAttribute("aSize",new vn(it,1)),Me.setAttribute("aAlpha",new vn(Y,1));let ie=new Jn({vertexShader:hM,fragmentShader:uM,transparent:!0,depthWrite:!1,uniforms:{tSprite:{value:new dn(Kp())},uScale:{value:400}}}),se=new Ua(Me,ie);se.frustumCulled=!1,t.add(se);let Ee=0;for(let J=0;J<Rt;J++)st[J*3+1]=-5;let N=Math.random;function re(J,K,he,Ne,Fe,Ue,yt,_t,me,Ct,et,en){let zt=Ee=(Ee+1)%Rt;st[zt*3]=J,st[zt*3+1]=K,st[zt*3+2]=he,ve[zt*3]=Ne,ve[zt*3+1]=Fe,ve[zt*3+2]=Ue,Yt[zt]=$e[zt]=yt,I[zt]=_t,S[zt]=me,fe[zt]=Ct,oe[zt]=en,be[zt]=K-.02,kt[zt*3]=et[0],kt[zt*3+1]=et[1],kt[zt*3+2]=et[2]}function ne(J,K,he,Ne=3){let Fe=_(J,K),Ue=Fe.y+.01;for(let yt=0;yt<Ne;yt++){let _t=N()*Math.PI*2,me=Math.cos(_t),Ct=Math.sin(_t);if(he==="water"){let et=.3+N()*.7;re(J+me*.03,Ue,K+Ct*.03,me*et,.5+N()*.9,Ct*et,.35+N()*.3,.012,.008,.85,[.78,.9,1],-5)}else if(he==="chem")re(J+me*N()*.15,Ue+.12+N()*.1,K+Ct*N()*.15,me*.05,-.25,Ct*.05,.45,.009,.006,.5,[.85,1,.92],-.5);else if(he==="dust")re(J+me*.08,Ue,K+Ct*.08,me*.12+(N()-.5)*.1,.12+N()*.15,Ct*.12,1.1+N()*.7,.04,.13,.32,[.8,.72,.6],.06);else if(he==="drip"){let et=.2+N()*.3;re(J,.01,K,me*et,.3+N()*.4,Ct*et,.4,.01,.007,.8,[.55,.42,.3],-5)}else if(lt&&lt.id==="rotary"){let en=lt.g.position.x+me*.25,zt=lt.g.position.z+Ct*.25;re(en,Ue+.02,zt,-Ct*1.1+me*.4,.35+N()*.5,me*1.1+Ct*.4,.5+N()*.3,.022+N()*.018,.012,.95,[.96,.97,1],-3.5)}else re(J+(N()-.5)*.15,Ue,K+(N()-.5)*.15,0,.08,0,.6,.012,.03,.8,[.97,.98,1],0)}}function Te(J){for(let K=0;K<Rt;K++){if(Yt[K]<=0){Y[K]=0;continue}Yt[K]-=J,ve[K*3+1]+=oe[K]*J,st[K*3]+=ve[K*3]*J,st[K*3+1]+=ve[K*3+1]*J,st[K*3+2]+=ve[K*3+2]*J;let he=1-Yt[K]/$e[K];it[K]=I[K]+(S[K]-I[K])*he,Y[K]=fe[K]*(1-he*he),(Yt[K]<=0||st[K*3+1]<be[K])&&(Yt[K]=0,Y[K]=0,st[K*3+1]=-5)}for(let K of["position","aColor","aSize","aAlpha"])Me.attributes[K].needsUpdate=!0}function ye(){let J=n.clientWidth||innerWidth,K=n.clientHeight||innerHeight,he=Math.min(devicePixelRatio||1,l.quality===0?1:l.quality===1?1.5:2);e.setPixelRatio(he),e.setSize(J,K,!1),s.aspect=J/K,s.updateProjectionMatrix(),ie.uniforms.uScale.value=K*he/(2*Math.tan(Vr.degToRad(s.fov)/2)),_e()}function _e(){let J=l.rug,K=J?J.spec.w:2,he=J?J.spec.h:3,Ne=n.clientHeight||innerHeight,Fe=Math.max(.35,1-(l.hud.top+l.hud.bottom)/Ne),Ue=Vr.degToRad(s.fov),yt=2*Math.atan(Math.tan(Ue/2)*s.aspect);if(l.view==="top"){let et=Math.max(he*1.12/(2*Math.tan(Ue/2)),K*1.12/(2*Math.tan(yt/2)));s.position.set(0,et,.001),s.up.set(0,0,-1),s.lookAt(0,0,0),pe(et);return}if(s.up.set(0,1,0),l.view==="show"){s.position.set(0,2.35,4.2),s.lookAt(0,-.55,.5);return}if(l.view==="tour"){ft();return}let _t=1,me=Math.max(he*Math.sin(_t)*1.1/(2*Math.tan(Ue/2)*Fe),K*1.18/(2*Math.tan(yt/2))),Ct=(l.hud.bottom-l.hud.top)/Ne*me*Math.tan(Ue/2)*1;s.position.set(0,me*Math.sin(_t),me*Math.cos(_t)+Ct),s.lookAt(0,0,Ct),pe(me)}function We(J){l.view=J,_e()}function ft(){let J=Math.sin(l.time*.11)*.45,K=9;s.position.set(Math.sin(J)*K,3.3,Math.cos(J)*K),s.lookAt(Math.sin(J)*.8,-.35,-.6)}function pe(J){if(!l.rugMat||!l.rug)return;let K=e.domElement.height/(2*J*Math.tan(Vr.degToRad(s.fov)/2));l.rugMat.uniforms.uDensity.value=Math.max(60,Math.min(l.rug.mat.pile>1?230:420,K/2.4))}function qe(J,K,he){let Ne=(J-6)/12,Fe=Math.max(0,Math.sin(Math.PI*Math.min(1,Math.max(0,Ne)))),Ue=J<5.5||J>18.5,yt=Math.max(.12,Fe),_t=(Ne-.5)*2.2;l.sunDir.set(Math.sin(_t)*.8,yt*1.1,.45).normalize();let me=1-Fe;l.sunCol.setRGB(1,.93-me*.25,.8-me*.4).multiplyScalar(Ue?.12:(K==="clear"?1.05:.55)*(.5+Fe*.6));let Ct=K==="dust"?new Ze(.85,.66,.42):K==="rain"?new Ze(.5,.55,.62):new Ze(.55,.75,.98),et=l.envKind==="hall"?new Ze(.05,.04,.06):Ue?new Ze(.04,.06,.14):Ct.clone().lerp(new Ze(.98,.62,.35),me*.7);if(t.background=et,t.fog=K==="dust"&&l.envKind==="yard"?new Ia(et,3,16):null,l.sky.copy(he?new Ze(.75,.75,.72):et),l.envKind==="hall")l.amb.setRGB(.3,.27,.25),l.sunCol.setRGB(1.1,.95,.75),l.sunDir.set(0,1,.25).normalize(),o.intensity=60,r.intensity=.25,a.intensity=.2,t.environmentIntensity=.45;else{o.intensity=Ue||he?25:0;let en=Ue?.3:he?.62:.42+Fe*.12;l.amb.setRGB(en,en*(Ue?1.02:1),en*(Ue?1.25:1.05)),he&&!Ue&&l.sunCol.multiplyScalar(.55),r.intensity=Ue?.35:.95,a.intensity=Ue?.25:(K==="clear"?2.5:1.2)*(he?.5:1)*(.4+Fe*.7),t.environmentIntensity=Ue?.15:he?.55:.35}a.color.copy(l.sunCol).multiplyScalar(1/Math.max(.2,Math.max(l.sunCol.r,l.sunCol.g,l.sunCol.b))),a.position.copy(l.sunDir).multiplyScalar(9)}let ut=new no,Ie=new Yn(new F(0,1,0),-.03),Nt=new F,fn=new ue;function Mi(J,K){let he=n.getBoundingClientRect();return fn.set((J-he.left)/he.width*2-1,-((K-he.top)/he.height)*2+1),ut.setFromCamera(fn,s),!ut.ray.intersectPlane(Ie,Nt)||!l.rug?null:{x:Nt.x,z:Nt.z,mx:Nt.x+l.rug.spec.w/2,my:Nt.z+l.rug.spec.h/2}}let or=0;function na(J=.016){l.time+=J,l.rugMat&&(l.rugMat.uniforms.uTime.value=l.time),(l.view==="show"||l.view==="tour")&&(h.rotation.y+=J*.25),l.view==="tour"&&ft(),or-=J,A&&or<=0&&(k.needsUpdate=!0,A=!1,or=.15),Te(J),e.render(t,s)}function nh(J=256){let K=l.view,he=u.visible,Ne=l.rugMat.uniforms.uOverlay.value,Fe=e.getSize(new ue),Ue=e.getPixelRatio(),yt=s.aspect,_t=J,me=Math.round(J*l.rug.spec.h/l.rug.spec.w),Ct=l.rugMat.uniforms.uToolA.value.clone();u.visible=!1,se.visible=!1,L.visible=!1,l.rugMat.uniforms.uOverlay.value=0,l.rugMat.uniforms.uToolA.value.set(0,-99,1,0),e.setPixelRatio(1),e.setSize(_t,me,!1),s.aspect=_t/me,s.updateProjectionMatrix();let et=l.rug.spec.h*1.02/(2*Math.tan(Vr.degToRad(s.fov)/2));s.position.set(0,et,.001),s.up.set(0,0,-1),s.lookAt(0,0,0),e.render(t,s);let en="";try{en=n.toDataURL("image/webp",.8),en.startsWith("data:image/webp")||(en=n.toDataURL("image/jpeg",.8))}catch{}return u.visible=he,se.visible=!0,L.visible=l.envKind!=="hall",l.rugMat.uniforms.uOverlay.value=Ne,l.rugMat.uniforms.uToolA.value.copy(Ct),e.setPixelRatio(Ue),e.setSize(Fe.x,Fe.y,!1),s.aspect=yt,s.updateProjectionMatrix(),l.view=K,_e(),en}let Wn=null;function To(J){if(Wn&&(t.remove(Wn),Wn.material.map.dispose(),Wn.material.dispose(),Wn.geometry.dispose(),Wn=null),!J||!l.rug)return;let K=new dn(J);K.colorSpace=nn;let he=Math.min(.7,l.rug.spec.w*.42);Wn=new Lt(new An(he,he/2),new Bn({map:K,transparent:!0,opacity:.92,toneMapped:!1})),Wn.rotation.x=-Math.PI/2,Wn.position.set(l.rug.spec.w/2-he/2-.03,.09,l.rug.spec.h/2-he/4-.03),t.add(Wn)}let Oi=J=>{l.rugMat&&(l.rugMat.uniforms.uOverlay.value=J)},ia=J=>{l.quality=J,e.shadowMap.enabled=J>0,a.shadow.mapSize.set(J===2?2048:1024,J===2?2048:1024),a.shadow.map&&(a.shadow.map.dispose(),a.shadow.map=null),ye()};return g("yard"),qe(10,"clear",!1),Object.assign(l,{setEnv:g,setRug:M,updateMasks:T,setTool:G,emit:ne,addPuddle:O,surfaceAt:_,resize:ye,fit:_e,setView:We,setLight:qe,pick:Mi,render:na,snapshot:nh,setOverlay:Oi,setQuality:ia,setMark:To,setToolVariant:V,rugGroup:h,tools:z})}var c0={ok:["\u062D\u0633\u0646\u0627\u064B","\u062A\u0645\u0627\u0645","OK"],cancel:["\u0625\u0644\u063A\u0627\u0621","\u062E\u0644\u0651\u064A\u0647\u0627","Cancel"],back:["\u0631\u062C\u0648\u0639","\u0627\u0631\u062C\u0639","Back"],continue:["\u0645\u062A\u0627\u0628\u0639\u0629","\u0648\u0627\u0635\u0644","Continue"],save:["\u062D\u0641\u0638","\u0627\u062D\u0641\u0638","Save"],accept:["\u0642\u0628\u0648\u0644","\u0645\u0648\u0627\u0641\u0642","Accept"],decline:["\u0631\u0641\u0636","\u0645\u0627 \u062F\u0627\u064A\u0631","Decline"],"unit.l":["\u0644\u062A\u0631",null,"L"],"unit.ml":["\u0645\u0644",null,"ml"],"unit.m":["\u0645",null,"m"],"unit.cm":["\u0633\u0645",null,"cm"],"unit.min":["\u062F\u0642\u064A\u0642\u0629",null,"min"],"days.one":["\u064A\u0648\u0645 \u0648\u0627\u062D\u062F",null,"{n} day"],"days.two":["\u064A\u0648\u0645\u0627\u0646","\u064A\u0648\u0645\u064A\u0646","{n} days"],"days.few":["{n} \u0623\u064A\u0627\u0645",null,"{n} days"],"days.many":["{n} \u064A\u0648\u0645\u0627\u064B","{n} \u064A\u0648\u0645","{n} days"],"stains.one":["\u0628\u0642\u0639\u0629 \u0648\u0627\u062D\u062F\u0629",null,"{n} stain"],"stains.two":["\u0628\u0642\u0639\u062A\u0627\u0646","\u0628\u0642\u0639\u062A\u064A\u0646","{n} stains"],"stains.few":["{n} \u0628\u0642\u0639",null,"{n} stains"],"stains.many":["{n} \u0628\u0642\u0639\u0629",null,"{n} stains"],"rugs.one":["\u0633\u062C\u0627\u062F\u0629 \u0648\u0627\u062D\u062F\u0629",null,"{n} rug"],"rugs.two":["\u0633\u062C\u0627\u062F\u062A\u0627\u0646","\u0633\u062C\u0627\u062F\u062A\u064A\u0646","{n} rugs"],"rugs.few":["{n} \u0633\u062C\u0627\u062F\u0627\u062A",null,"{n} rugs"],"rugs.many":["{n} \u0633\u062C\u0627\u062F\u0629",null,"{n} rugs"],"menu.start":["\u0627\u0628\u062F\u0623 \u0627\u0644\u0644\u0639\u0628","\u064A\u0644\u0627 \u0646\u0628\u062F\u0623","Start"],"menu.continue":["\u0645\u062A\u0627\u0628\u0639\u0629","\u0648\u0627\u0635\u0644","Continue"],"menu.new":["\u0644\u0639\u0628\u0629 \u062C\u062F\u064A\u062F\u0629","\u0644\u0639\u0628\u0629 \u062C\u062F\u064A\u062F\u0629","New game"],"menu.newq":["\u0628\u062F\u0621 \u0644\u0639\u0628\u0629 \u062C\u062F\u064A\u062F\u0629\u061F",null,"Start a new game?"],"menu.newwarn":["\u0633\u064A\u064F\u0633\u062A\u0628\u062F\u0644 \u0645\u0644\u0641 \u0627\u0644\u062D\u0641\u0638 \u0627\u0644\u062D\u0627\u0644\u064A. \u0635\u0627\u0644\u0629 \u0627\u0644\u0639\u0631\u0636 \u062A\u0628\u0642\u0649 \u0643\u0645\u0627 \u0647\u064A.",null,"This replaces the current save. Your showroom is kept."],"menu.showroom":["\u0635\u0627\u0644\u0629 \u0627\u0644\u0639\u0631\u0636","\u0635\u0627\u0644\u0629 \u0644\u064E\u0645\u0652\u0639\u0629","Showroom"],"menu.settings":["\u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A",null,"Settings"],"menu.note":["\u0627\u0644\u0623\u0633\u0639\u0627\u0631 \u0642\u064A\u0645 \u0644\u0639\u0628 \u062E\u064A\u0627\u0644\u064A\u0629 \u0628\u0627\u0644\u062C\u0646\u064A\u0647 \u0627\u0644\u0633\u0648\u062F\u0627\u0646\u064A\u060C \u0648\u0627\u0644\u0623\u0648\u0631\u0627\u0642 \u0627\u0644\u0646\u0642\u062F\u064A\u0629 \u0645\u062C\u0633\u0651\u0645\u0627\u062A \u0644\u0639\u0628\u0629.",null,"Prices are fictional game values in SDG; banknotes are game props."],"intro.title":["\u0645\u0646 \u0627\u0644\u062D\u0648\u0634 \u0625\u0644\u0649 \u0627\u0644\u0625\u0645\u0628\u0631\u0627\u0637\u0648\u0631\u064A\u0629",null,"From a courtyard to an empire"],"npc.tayeb":["\u0639\u0645 \u0627\u0644\u0637\u064A\u0628 \u2014 \u0627\u0644\u0623\u0633\u0637\u0649",null,"Uncle Eltayeb \u2014 the master"],"intro.tayeb":["\u064A\u0627 \u0628\u0646\u064A\u060C \u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u062A\u064F\u0641\u0647\u0645 \u0642\u0628\u0644 \u0623\u0646 \u062A\u064F\u063A\u0633\u0644. \u0627\u0646\u0641\u0636 \u063A\u0628\u0627\u0631\u0647\u0627 \u0648\u0647\u064A \u062C\u0627\u0641\u0629\u060C \u062B\u0645 \u0628\u0644\u0651\u0644\u0647\u0627\u060C \u062B\u0645 \u0627\u0644\u0635\u0627\u0628\u0648\u0646 \u0648\u0627\u0644\u0641\u0631\u0643\u060C \u062B\u0645 \u0627\u0634\u0637\u0641 \u0648\u0627\u0633\u062D\u0628 \u0627\u0644\u0645\u0627\u0621.","\u064A\u0627 \u0648\u0644\u062F\u064A\u060C \u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u0628\u062A\u062A\u0641\u0647\u0645 \u0642\u0628\u0644 \u0645\u0627 \u062A\u062A\u063A\u0633\u0644. \u0627\u0646\u0641\u0636 \u063A\u0628\u0627\u0631\u0647\u0627 \u0648\u0647\u064A \u0646\u0627\u0634\u0641\u0629\u060C \u0628\u0639\u062F\u064A\u0646 \u0628\u0644\u0651\u0647\u0627\u060C \u0628\u0639\u062F\u064A\u0646 \u0627\u0644\u0635\u0627\u0628\u0648\u0646 \u0648\u0627\u0644\u0641\u0631\u0643\u060C \u0648\u0628\u0639\u062F\u0647\u0627 \u0627\u0634\u0637\u0641 \u0648\u0627\u0633\u062D\u0628 \u0627\u0644\u0645\u0648\u064A\u0629.","Son, you read a rug before you wash it. Beat the dust out dry, then wet it, soap and scrub, then rinse and pull the water out."],"intro.body":["\u062A\u0628\u062F\u0623 \u0628\u0639\u064F\u062F\u0651\u0629 \u064A\u062F\u0648\u064A\u0629 \u0648\u0632\u064A\u0627\u0631\u0627\u062A \u0645\u0646\u0632\u0644\u064A\u0629. \u0627\u0642\u0628\u0644 \u0627\u0644\u0637\u0644\u0628\u0627\u062A\u060C \u0627\u0641\u062D\u0635 \u0627\u0644\u0633\u062C\u0627\u062F\u0629\u060C \u0627\u062A\u0641\u0642 \u0639\u0644\u0649 \u0627\u0644\u0633\u0639\u0631\u060C \u0648\u0627\u063A\u0633\u0644 \u0628\u0625\u062A\u0642\u0627\u0646. \u0627\u062F\u0651\u062E\u0631 \u0644\u0627\u0633\u062A\u0626\u062C\u0627\u0631 \u0645\u062D\u0644\u060C \u062B\u0645 \u0627\u0634\u062A\u0631\u0650 \u0627\u0644\u0645\u0639\u062F\u0627\u062A \u0648\u0627\u0628\u0646\u0650 \u0635\u0627\u0644\u0629 \u0639\u0631\u0636\u0643.",null,"You start with a hand kit and home visits. Take bookings, inspect the rug, agree a price and clean with care. Save up to rent a shop, then buy machines and build your showroom."],"intro.go":["\u0647\u064A\u0627 \u0628\u0646\u0627","\u064A\u0644\u0627","Let's go"],"set.ui":["\u0644\u063A\u0629 \u0627\u0644\u0648\u0627\u062C\u0647\u0629",null,"Interface language"],"set.dlg":["\u0644\u063A\u0629 \u0627\u0644\u062D\u0648\u0627\u0631",null,"Dialogue language"],"set.sub":["\u062A\u0631\u062C\u0645\u0629 \u0633\u0641\u0644\u064A\u0629 \u0644\u0644\u062D\u0648\u0627\u0631",null,"Dialogue subtitles"],"set.digits":["\u0627\u0644\u0623\u0631\u0642\u0627\u0645",null,"Digits"],"set.sound":["\u0627\u0644\u0635\u0648\u062A",null,"Sound"],"set.quality":["\u062C\u0648\u062F\u0629 \u0627\u0644\u0631\u0633\u0648\u0645",null,"Graphics quality"],"set.on":["\u0645\u0641\u0639\u0651\u0644",null,"On"],"set.off":["\u0628\u062F\u0648\u0646",null,"Off"],"set.privacy":["\u0633\u064A\u0627\u0633\u0629 \u0627\u0644\u062E\u0635\u0648\u0635\u064A\u0629",null,"Privacy policy"],"set.q0":["\u062E\u0641\u064A\u0641\u0629",null,"Low"],"set.q1":["\u0645\u062A\u0648\u0633\u0637\u0629",null,"Medium"],"set.q2":["\u0639\u0627\u0644\u064A\u0629",null,"High"],"set.sample":["\u0645\u062B\u0627\u0644 \u0639\u0644\u0649 \u0627\u0644\u062D\u0648\u0627\u0631:",null,"Dialogue sample:"],"hub.day":["\u0627\u0644\u064A\u0648\u0645",null,"Day"],"hub.endday":["\u0625\u0646\u0647\u0627\u0621 \u0627\u0644\u064A\u0648\u0645","\u0646\u0642\u0641\u0644 \u0627\u0644\u064A\u0648\u0645","End the day"],"hub.endq":["\u062A\u064F\u062F\u0641\u0639 \u0627\u0644\u0623\u062C\u0648\u0631 \u0648\u064A\u0628\u062F\u0623 \u064A\u0648\u0645 \u062C\u062F\u064A\u062F \u0628\u0637\u0644\u0628\u0627\u062A \u062C\u062F\u064A\u062F\u0629.",null,"Wages are paid and a new day starts with new bookings."],"hub.sleep":["\u0625\u0644\u0649 \u0627\u0644\u063A\u062F","\u0644\u064A \u0628\u0643\u0631\u0629","Next day"],"hub.sp":["{n} \u0646\u0642\u0637\u0629 \u0645\u0647\u0627\u0631\u0629",null,"{n} skill point(s)"],"tab.orders":["\u0627\u0644\u0637\u0644\u0628\u0627\u062A",null,"Bookings"],"tab.shop":["\u0627\u0644\u0645\u062A\u062C\u0631","\u0627\u0644\u062F\u0643\u0627\u0646","Store"],"tab.market":["\u0633\u0648\u0642 \u0627\u0644\u0633\u062C\u0627\u062F",null,"Rug market"],"tab.business":["\u0627\u0644\u0645\u062D\u0644",null,"Business"],"orders.title":["\u0637\u0644\u0628\u0627\u062A \u0627\u0644\u064A\u0648\u0645",null,"Today's bookings"],"orders.none":["\u0644\u0627 \u062A\u0648\u062C\u062F \u0637\u0644\u0628\u0627\u062A \u0627\u0644\u0622\u0646. \u0623\u0646\u0647\u0650 \u0627\u0644\u064A\u0648\u0645 \u0644\u062A\u0635\u0644 \u0637\u0644\u0628\u0627\u062A \u062C\u062F\u064A\u062F\u0629.",null,"No bookings right now. End the day for new ones."],"orders.offer":["\u0627\u0644\u0633\u0639\u0631 \u0627\u0644\u0645\u0639\u062A\u0627\u062F",null,"Usual price"],"orders.offers":["\u0645\u0634\u062A\u0631\u0648\u0646 \u0641\u064A \u0627\u0644\u0645\u062D\u0644",null,"Buyers in the shop"],"job.rush":["\u0645\u0633\u062A\u0639\u062C\u0644",null,"Rush"],"job.size":["\u0627\u0644\u0645\u0642\u0627\u0633",null,"Size"],"job.material":["\u0627\u0644\u062E\u0627\u0645\u0629",null,"Fibre"],"job.stains":["\u0627\u0644\u0628\u0642\u0639",null,"Stains"],"job.nostains":["\u0644\u0627 \u0628\u0642\u0639 \u0638\u0627\u0647\u0631\u0629",null,"None visible"],"job.dye":["\u062B\u0628\u0627\u062A \u0627\u0644\u0644\u0648\u0646",null,"Colourfastness"],"job.stable":["\u062B\u0627\u0628\u062A",null,"Stable"],"job.unstable":["\u063A\u064A\u0631 \u062B\u0627\u0628\u062A!",null,"Unstable!"],"job.unstablewarn":["\u0627\u0644\u0635\u0628\u063A\u0629 \u063A\u064A\u0631 \u062B\u0627\u0628\u062A\u0629: \u0645\u0627\u0621 \u0628\u0627\u0631\u062F \u0641\u0642\u0637\u060C \u0645\u0646\u0638\u0641 \u0645\u062A\u0639\u0627\u062F\u0644\u060C \u0648\u0634\u0637\u0641 \u0648\u0633\u062D\u0628 \u0633\u0631\u064A\u0639\u0627\u0646.",null,"Unstable dye: cold water only, neutral detergent, rinse and extract quickly."],"job.deadline":["\u0645\u0647\u0644\u0629 \u0627\u0644\u062A\u0633\u0644\u064A\u0645",null,"Deadline"],"job.hours":["{n} \u0633\u0627\u0639\u0629",null,"{n} h"],"job.travel":["\u0627\u0644\u0645\u0634\u0648\u0627\u0631",null,"Travel"],"job.test":["\u0627\u062E\u062A\u0628\u0627\u0631 \u062B\u0628\u0627\u062A \u0627\u0644\u0644\u0648\u0646 (\u0631\u0628\u0639 \u0633\u0627\u0639\u0629)",null,"Spot-test the dye (15 min)"],"job.quote":["\u0639\u0631\u0636 \u0627\u0644\u0633\u0639\u0631",null,"Your quote"],"job.fair":["\u0627\u0644\u0645\u0639\u062A\u0627\u062F: {n}",null,"Usual: {n}"],"job.budget":["\u0623\u0642\u0635\u0649 \u0645\u064A\u0632\u0627\u0646\u064A\u0629 \u0644\u0644\u0632\u0628\u0648\u0646: {n}",null,"Customer's ceiling: {n}"],"job.offer":["\u0627\u0639\u0631\u0636 \u0627\u0644\u0633\u0639\u0631",null,"Make offer"],"job.toolate":["\u0627\u0644\u0648\u0642\u062A \u062A\u0623\u062E\u0631\u060C \u0623\u0646\u0647\u0650 \u0627\u0644\u064A\u0648\u0645 \u0648\u0627\u0628\u062F\u0623 \u063A\u062F\u0627\u064B.",null,"It is too late today. End the day and start tomorrow."],"job.takecounter":["\u0627\u0642\u0628\u0644 {n}",null,"Take {n}"],"job.firm":["\u0623\u0635\u0631\u0651 \u0639\u0644\u0649 {n}",null,"Hold at {n}"],"hud.cleanliness":["\u0646\u0633\u0628\u0629 \u0627\u0644\u0646\u0638\u0627\u0641\u0629","\u0627\u0644\u0646\u0636\u0627\u0641\u0629","Cleanliness"],"hud.time":["\u0627\u0644\u0648\u0642\u062A",null,"Time"],"hud.water":["\u0627\u0633\u062A\u0647\u0644\u0627\u0643 \u0627\u0644\u0645\u0627\u0621","\u0627\u0644\u0645\u0648\u064A\u0629","Water"],"hud.help":["\u062E\u0637\u0648\u0627\u062A \u0627\u0644\u063A\u0633\u064A\u0644",null,"Washing steps"],"hud.dirtview":["\u062E\u0631\u064A\u0637\u0629 \u0627\u0644\u0623\u0648\u0633\u0627\u062E",null,"Dirt map"],"hud.wetview":["\u062E\u0631\u064A\u0637\u0629 \u0627\u0644\u0631\u0637\u0648\u0628\u0629",null,"Moisture map"],"hud.soapview":["\u0628\u0642\u0627\u064A\u0627 \u0627\u0644\u0645\u0646\u0638\u0641",null,"Detergent residue"],"hud.camera":["\u0627\u0644\u0643\u0627\u0645\u064A\u0631\u0627",null,"Camera"],"hud.coach":["\u0646\u0635\u0627\u0626\u062D \u0627\u0644\u0623\u0633\u0637\u0649",null,"Master tips"],"opt.pressure":["\u0627\u0644\u0636\u063A\u0637",null,"Pressure"],"opt.light":["\u062E\u0641\u064A\u0641",null,"Light"],"opt.medium":["\u0645\u062A\u0648\u0633\u0637",null,"Medium"],"opt.hard":["\u0642\u0648\u064A",null,"Hard"],"opt.speed":["\u0627\u0644\u0633\u0631\u0639\u0629",null,"Speed"],"opt.slow":["\u0647\u0627\u062F\u0626\u0629",null,"Low"],"opt.fast":["\u0639\u0627\u0644\u064A\u0629",null,"High"],"opt.heat":["\u062D\u0631\u0627\u0631\u0629 \u0627\u0644\u0645\u062D\u0631\u0643",null,"Motor heat"],"opt.temp":["\u062D\u0631\u0627\u0631\u0629 \u0627\u0644\u0645\u0627\u0621","\u062D\u0631\u0627\u0631\u0629 \u0627\u0644\u0645\u0648\u064A\u0629","Water"],"opt.cold":["\u0628\u0627\u0631\u062F",null,"Cold"],"opt.warm":["\u062F\u0627\u0641\u0626",null,"Warm"],"opt.hot":["\u062D\u0627\u0631",null,"Hot"],"hint.squeegee":["\u0627\u062F\u0641\u0639 \u0627\u0644\u0645\u0633\u0651\u0627\u062D\u0629 \u0641\u064A \u062E\u0637\u0648\u0637 \u0645\u062A\u0648\u0627\u0632\u064A\u0629 \u062D\u062A\u0649 \u062A\u062E\u0631\u062C \u0627\u0644\u0645\u0627\u0621 \u0627\u0644\u0645\u062A\u0633\u062E \u0645\u0646 \u062D\u0627\u0641\u0629 \u0627\u0644\u0633\u062C\u0627\u062F\u0629.","\u0627\u062F\u0641\u0631 \u0627\u0644\u0645\u0633\u0651\u0627\u062D\u0629 \u0644\u062D\u062F\u064A \u0645\u0627 \u0627\u0644\u0645\u0648\u064A\u0629 \u0627\u0644\u0648\u0633\u062E\u0627\u0646\u0629 \u062A\u0637\u0644\u0639 \u0628\u0631\u0651\u0647 \u0627\u0644\u0633\u062C\u0627\u062F\u0629.","Push the squeegee in parallel lines until the dirty water runs off the edge."],"hint.dry":["\u0627\u0633\u062D\u0628 \u0639\u0644\u0649 \u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u0648\u0647\u064A \u062C\u0627\u0641\u0629 \u0644\u0625\u062E\u0631\u0627\u062C \u0627\u0644\u063A\u0628\u0627\u0631.",null,"Drag over the dry rug to lift loose dust."],"hint.groom":["\u0645\u0634\u0651\u0637 \u0627\u0644\u0648\u0628\u0631 \u0643\u0644\u0647 \u0641\u064A \u0627\u062A\u062C\u0627\u0647 \u0648\u0627\u062D\u062F \u0644\u0644\u0651\u0645\u0633\u0629 \u0627\u0644\u0623\u062E\u064A\u0631\u0629.",null,"Comb the whole pile one way for the finish."],"tool.locked":["{name}: \u062A\u064F\u0634\u062A\u0631\u0649 \u0645\u0646 \u0627\u0644\u0645\u062A\u062C\u0631.",null,"{name}: buy it in the store."],"slot.dry":["\u0646\u0641\u0636",null,"Dust"],"slot.spray":["\u0645\u0627\u0621","\u0645\u0648\u064A\u0629","Water"],"slot.chem":["\u0645\u0646\u0638\u0641",null,"Detergent"],"slot.brush":["\u0641\u0631\u0634\u0627\u0629",null,"Brush"],"slot.rotary":["\u0627\u0644\u0645\u0627\u0643\u064A\u0646\u0629","\u0627\u0644\u0645\u0643\u0646\u0629","Rotary"],"slot.extract":["\u0633\u062D\u0628",null,"Extract"],"slot.groom":["\u062A\u0645\u0634\u064A\u0637",null,"Groom"],"tool.beater":["\u0645\u0646\u0641\u0636\u0629",null,"Beater"],"tool.vacuum":["\u0645\u0643\u0646\u0633\u0629",null,"Vacuum"],"tool.bucket":["\u062C\u0631\u062F\u0644",null,"Bucket"],"tool.hose":["\u062E\u0631\u0637\u0648\u0645",null,"Hose"],"tool.washer":["\u0636\u063A\u0637 \u0639\u0627\u0644\u064D",null,"Jet washer"],"tool.chem":["\u0628\u062E\u0651\u0627\u062E",null,"Sprayer"],"tool.brush":["\u0641\u0631\u0634\u0627\u0629 \u064A\u062F",null,"Hand brush"],"tool.softbrush":["\u0641\u0631\u0634\u0627\u0629 \u0646\u0627\u0639\u0645\u0629",null,"Soft brush"],"tool.rotary":["\u0645\u0627\u0643\u064A\u0646\u0629 \u062F\u0648\u0651\u0627\u0631\u0629","\u0627\u0644\u0645\u0643\u0646\u0629","Rotary"],"tool.squeegee":["\u0645\u0633\u0651\u0627\u062D\u0629",null,"Squeegee"],"tool.wetvac":["\u0634\u0641\u0651\u0627\u0637 \u0645\u0627\u0621","\u0634\u0641\u0651\u0627\u0637 \u0645\u0648\u064A\u0629","Wet vac"],"tool.comb":["\u0645\u0634\u0637 \u0648\u0628\u0631",null,"Pile comb"],"toold.vacuum":["\u062A\u0633\u062D\u0628 \u0627\u0644\u063A\u0628\u0627\u0631 \u0623\u0633\u0631\u0639 \u0628\u062B\u0644\u0627\u062B \u0645\u0631\u0627\u062A \u0645\u0646 \u0627\u0644\u0645\u0646\u0641\u0636\u0629.",null,"Lifts dry soil about three times faster than the beater."],"toold.hose":["\u0645\u0627\u0621 \u0623\u063A\u0632\u0631 \u0648\u0645\u0633\u0627\u062D\u0629 \u0631\u0634 \u0623\u0648\u0633\u0639.",null,"More flow and a wider spray."],"toold.washer":["\u064A\u062E\u0644\u0639 \u0627\u0644\u0623\u0648\u0633\u0627\u062E \u0628\u0642\u0648\u0629 \u0627\u0644\u0645\u0627\u0621 \u0648\u064A\u0633\u062A\u0647\u0644\u0643 \u0645\u0627\u0621 \u0623\u0642\u0644\u060C \u0644\u0643\u0646\u0647 \u0642\u0627\u0633\u064D \u0639\u0644\u0649 \u0627\u0644\u0635\u0648\u0641 \u0648\u0627\u0644\u064A\u062F\u0648\u064A.",null,"Knocks soil loose with less water, but is harsh on wool and handwoven rugs."],"toold.softbrush":["\u0634\u0639\u064A\u0631\u0627\u062A \u0646\u0627\u0639\u0645\u0629 \u0644\u0644\u0635\u0648\u0641 \u0648\u0627\u0644\u0633\u062C\u0627\u062F \u0627\u0644\u064A\u062F\u0648\u064A \u062F\u0648\u0646 \u0625\u062C\u0647\u0627\u062F \u0627\u0644\u0623\u0644\u064A\u0627\u0641.",null,"Soft bristles for wool and handwoven rugs without stressing fibres."],"toold.rotary":["\u0641\u0631\u0634\u0627\u0629 \u062F\u0648\u0651\u0627\u0631\u0629 \u0639\u0631\u064A\u0636\u0629 \u062A\u0635\u0644 \u0644\u0644\u0623\u0648\u0633\u0627\u062E \u0627\u0644\u0639\u0645\u064A\u0642\u0629. \u062A\u062D\u062A\u0627\u062C \u0643\u0647\u0631\u0628\u0627\u0621 \u0648\u062A\u0633\u062E\u0646 \u0645\u0639 \u0627\u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0627\u0644\u0645\u062A\u0648\u0627\u0635\u0644.",null,"Wide rotary brush that reaches deep soil. Needs power and heats up in continuous use."],"toold.wetvac":["\u064A\u0633\u062D\u0628 \u0627\u0644\u0645\u0627\u0621 \u062D\u062A\u0649 \u064A\u0643\u0627\u062F \u0627\u0644\u0648\u0628\u0631 \u064A\u062C\u0641\u060C \u0641\u064A\u0642\u0635\u0631 \u0627\u0644\u062A\u062C\u0641\u064A\u0641 \u0648\u064A\u0645\u0646\u0639 \u0639\u0648\u062F\u0629 \u0627\u0644\u0628\u0642\u0639.",null,"Pulls water out until the pile is nearly dry: faster drying, no wick-back."],"chem.shampoo":["\u0634\u0627\u0645\u0628\u0648 \u0645\u062A\u0639\u0627\u062F\u0644",null,"Neutral shampoo"],"chem.alkaline":["\u0645\u0632\u064A\u0644 \u062F\u0647\u0648\u0646 \u0642\u0644\u0648\u064A",null,"Alkaline degreaser"],"chem.enzyme":["\u0645\u0646\u0638\u0641 \u0625\u0646\u0632\u064A\u0645\u064A",null,"Enzyme cleaner"],"chem.solvent":["\u0645\u0630\u064A\u0628 \u0628\u0642\u0639",null,"Solvent spotter"],"chem.oxy":["\u0645\u0624\u0643\u0633\u062F \u0644\u0637\u064A\u0641",null,"Oxygen booster"],"chem.acid":["\u0634\u0637\u0641 \u062D\u0645\u0636\u064A",null,"Acid rinse"],"chemd.shampoo":["\u0622\u0645\u0646 \u0644\u0643\u0644 \u0627\u0644\u062E\u0627\u0645\u0627\u062A. \u062C\u064A\u062F \u0644\u0644\u0623\u0648\u0633\u0627\u062E \u0627\u0644\u0639\u0627\u0645\u0629 \u0648\u0636\u0639\u064A\u0641 \u0639\u0644\u0649 \u0627\u0644\u0628\u0642\u0639.",null,"Safe on every fibre. Good on general soil, weak on stains."],"chemd.alkaline":["\u0642\u0648\u064A \u0639\u0644\u0649 \u0627\u0644\u062F\u0647\u0648\u0646 \u0648\u0627\u0644\u0637\u064A\u0646. \u064A\u0636\u0631 \u0627\u0644\u0635\u0648\u0641 \u0648\u0627\u0644\u064A\u062F\u0648\u064A \u0648\u064A\u062D\u0631\u0651\u0643 \u0627\u0644\u0623\u0644\u0648\u0627\u0646.",null,"Strong on grease and mud. Damages wool and handwoven rugs and moves dye."],"chemd.enzyme":["\u0644\u0628\u0642\u0639 \u0627\u0644\u062D\u0644\u064A\u0628 \u0648\u0627\u0644\u0637\u0639\u0627\u0645. \u064A\u062D\u062A\u0627\u062C \u0648\u0642\u062A \u0645\u0643\u0648\u062B \u0642\u0628\u0644 \u0627\u0644\u0641\u0631\u0643.",null,"For milk and food stains. Needs dwell time before scrubbing."],"chemd.solvent":["\u0644\u0644\u062D\u0628\u0631 \u0648\u0627\u0644\u062F\u0647\u0648\u0646. \u0628\u0644\u0627 \u0631\u063A\u0648\u0629.",null,"For ink and grease. No foam."],"chemd.oxy":["\u0644\u0644\u0634\u0627\u064A \u0648\u0627\u0644\u0639\u0635\u064A\u0631 \u0648\u0627\u0644\u062D\u0646\u0651\u0629. \u062E\u0637\u0631 \u0639\u0644\u0649 \u0627\u0644\u0635\u0628\u063A\u0627\u062A \u063A\u064A\u0631 \u0627\u0644\u062B\u0627\u0628\u062A\u0629.",null,"For tea, juice and henna. Risky on unstable dyes."],"chemd.acid":["\u0634\u0637\u0641 \u0623\u062E\u064A\u0631 \u064A\u0639\u064A\u062F \u062A\u0648\u0627\u0632\u0646 \u0627\u0644\u0623\u0644\u064A\u0627\u0641 \u0648\u064A\u062B\u0628\u0651\u062A \u0627\u0644\u0644\u0648\u0646.",null,"Final rinse that rebalances fibres and settles dye."],"safety.title":["\u062A\u0646\u0628\u064A\u0647 \u0633\u0644\u0627\u0645\u0629",null,"Safety notice"],"safety.mix":["\u0644\u0627 \u062A\u0636\u0639 \xAB{a}\xBB \u0641\u0648\u0642 \xAB{b}\xBB. \u0627\u0634\u0637\u0641 \u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u0648\u0627\u0633\u062D\u0628 \u0627\u0644\u0645\u0627\u0621 \u0623\u0648\u0644\u0627\u064B.",null,"Never put \u201C{a}\u201D on top of \u201C{b}\u201D. Rinse and extract the rug first."],"help.title":["\u062E\u0637\u0648\u0627\u062A \u0627\u0644\u063A\u0633\u064A\u0644",null,"Washing steps"],"help.s1":["\u0627\u0646\u0641\u0636 \u0627\u0644\u063A\u0628\u0627\u0631 \u0648\u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u062C\u0627\u0641\u0629. \u0627\u0644\u063A\u0628\u0627\u0631 \u0627\u0644\u0645\u0628\u0644\u0648\u0644 \u064A\u0635\u064A\u0631 \u0637\u064A\u0646\u0627\u064B.",null,"Remove dust while the rug is dry. Wet dust turns to mud."],"help.s2":["\u0628\u0644\u0651\u0644 \u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u0628\u0627\u0644\u0645\u0627\u0621. \u0627\u0644\u0641\u0631\u0643 \u0639\u0644\u0649 \u0627\u0644\u062C\u0627\u0641 \u064A\u0624\u0630\u064A \u0627\u0644\u0623\u0644\u064A\u0627\u0641.",null,"Wet the rug. Scrubbing dry fibres damages them."],"help.s3":["\u0636\u0639 \u0627\u0644\u0645\u0646\u0638\u0641 \u0627\u0644\u0645\u0646\u0627\u0633\u0628 \u0644\u0644\u062E\u0627\u0645\u0629 \u0648\u0627\u0644\u0628\u0642\u0639\u0629 \u0648\u0627\u062A\u0631\u0643\u0647 \u064A\u0645\u0643\u062B \u062B\u0648\u0627\u0646\u064A\u064E.",null,"Apply chemistry that suits the fibre and stain, and let it dwell."],"help.s4":["\u0627\u0641\u0631\u0643 \u0628\u062A\u063A\u0637\u064A\u0629 \u0645\u062A\u062F\u0627\u062E\u0644\u0629 \u062A\u0634\u0645\u0644 \u0627\u0644\u0623\u0637\u0631\u0627\u0641. \u0627\u0644\u0636\u063A\u0637 \u0627\u0644\u0642\u0648\u064A \u0644\u0644\u0635\u0646\u0627\u0639\u064A \u0641\u0642\u0637.",null,"Scrub in overlapping passes including the edges. Hard pressure is for synthetics only."],"help.s5":["\u0627\u0634\u0637\u0641 \u0628\u0627\u0644\u0645\u0627\u0621 \u0644\u062A\u062E\u0641\u064A\u0641 \u0627\u0644\u0631\u063A\u0648\u0629 \u0648\u0627\u0644\u0645\u0627\u0621 \u0627\u0644\u0645\u062A\u0633\u062E.",null,"Rinse to dilute foam and dirty water."],"help.s6":["\u0627\u0633\u062D\u0628 \u0627\u0644\u0645\u0627\u0621 \u0628\u0627\u0644\u0645\u0633\u0651\u0627\u062D\u0629 \u0623\u0648 \u0627\u0644\u0634\u0641\u0651\u0627\u0637 \u062D\u062A\u0649 \u064A\u062E\u0641 \u0627\u0644\u0628\u0644\u0644.",null,"Pull the water out with the squeegee or wet vac."],"help.s7":["\u0645\u0634\u0651\u0637 \u0627\u0644\u0648\u0628\u0631 \u0641\u064A \u0627\u062A\u062C\u0627\u0647 \u0648\u0627\u062D\u062F\u060C \u062B\u0645 \u0627\u0636\u063A\u0637 \u2713 \u0648\u0627\u062E\u062A\u0631 \u0637\u0631\u064A\u0642\u0629 \u0627\u0644\u062A\u062C\u0641\u064A\u0641.",null,"Comb the pile one way, then press \u2713 and choose how to dry."],"help.note":["\u0627\u0644\u0633\u0631\u0639\u0629 \u0644\u0627 \u062A\u0632\u064A\u062F \u0627\u0644\u062A\u0646\u0638\u064A\u0641: \u0627\u0644\u0623\u062B\u0631 \u0628\u062D\u0633\u0628 \u0627\u0644\u0648\u0642\u062A \u062A\u062D\u062A \u0627\u0644\u0623\u062F\u0627\u0629.",null,"Moving faster does not clean more: the effect depends on time under the tool."],"coach.dust":["\u0627\u0646\u0641\u0636 \u0627\u0644\u063A\u0628\u0627\u0631 \u0623\u0648\u0644\u0627\u064B \u0648\u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u062C\u0627\u0641\u0629.","\u0627\u0646\u0641\u0636 \u0627\u0644\u063A\u0628\u0627\u0631 \u0623\u0648\u0644 \u0648\u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u0646\u0627\u0634\u0641\u0629.","Beat the dust out first, while it is dry."],"coach.wet":["\u0628\u0644\u0651\u0644\u0647\u0627 \u0628\u0627\u0644\u0645\u0627\u0621 \u0642\u0628\u0644 \u0623\u064A \u0641\u0631\u0643.","\u0628\u0644\u0651\u0647\u0627 \u0628\u0627\u0644\u0645\u0648\u064A\u0629 \u0642\u0628\u0644 \u0623\u064A \u0641\u0631\u0643.","Wet it before any scrubbing."],"coach.soap":["\u0636\u0639 \u0627\u0644\u0645\u0646\u0638\u0641 \u0639\u0644\u0649 \u0627\u0644\u0623\u0648\u0633\u0627\u062E.","\u062E\u062A \u0627\u0644\u0645\u0646\u0638\u0641 \u0639\u0644\u0649 \u0627\u0644\u0648\u0633\u062E.","Put detergent on the soil."],"coach.spot":["\u0639\u0627\u0644\u062C \u0627\u0644\u0628\u0642\u0639 \u0628\u0627\u0644\u0645\u0627\u062F\u0629 \u0627\u0644\u0645\u0646\u0627\u0633\u0628\u0629 \u0648\u062F\u0639\u0647\u0627 \u062A\u0645\u0643\u062B.","\u0639\u0627\u0644\u062C \u0627\u0644\u0628\u0642\u0639 \u0628\u0627\u0644\u0645\u0627\u062F\u0629 \u0627\u0644\u0635\u0627\u062D \u0648\u062E\u0644\u0651\u064A\u0647\u0627 \u062A\u0642\u0639\u062F \u0634\u0648\u064A\u0629.","Treat the stains with the right product and let it dwell."],"coach.scrub":["\u0627\u0641\u0631\u0643 \u0628\u062A\u062F\u0627\u062E\u0644 \u0648\u0644\u0627 \u062A\u0646\u0633\u064E \u0627\u0644\u0623\u0637\u0631\u0627\u0641.","\u0627\u0641\u0631\u0643 \u0648\u0645\u0627 \u062A\u0646\u0633\u0649 \u0627\u0644\u0623\u0637\u0631\u0627\u0641.","Scrub with overlap and do not miss the edges."],"coach.rinse":["\u0627\u0634\u0637\u0641 \u062B\u0645 \u0627\u0633\u062D\u0628 \u0627\u0644\u0645\u0627\u0621 \u0627\u0644\u0645\u062A\u0633\u062E.","\u0627\u0634\u0637\u0641 \u0648\u0628\u0639\u062F\u064A\u0646 \u0627\u0633\u062D\u0628 \u0627\u0644\u0645\u0648\u064A\u0629 \u0627\u0644\u0648\u0633\u062E\u0627\u0646\u0629.","Rinse, then pull the dirty water out."],"coach.extract":["\u0645\u0627 \u0632\u0627\u0644\u062A \u0645\u0628\u0644\u0644\u0629\u060C \u0627\u0633\u062D\u0628 \u0627\u0644\u0645\u0627\u0621.","\u0644\u0633\u0647 \u0645\u0628\u0644\u0648\u0644\u0629\u060C \u0627\u0633\u062D\u0628 \u0627\u0644\u0645\u0648\u064A\u0629.","Still too wet: extract."],"coach.groom":["\u0645\u0634\u0651\u0637 \u0627\u0644\u0648\u0628\u0631 \u0641\u064A \u0627\u062A\u062C\u0627\u0647 \u0648\u0627\u062D\u062F.","\u0645\u0634\u0651\u0637 \u0627\u0644\u0648\u0628\u0631 \u0641\u064A \u0627\u062A\u062C\u0627\u0647 \u0648\u0627\u062D\u062F.","Comb the pile one way."],"coach.done":["\u0645\u0645\u062A\u0627\u0632. \u0627\u0636\u063A\u0637 \u2713 \u0644\u0644\u062A\u062C\u0641\u064A\u0641.","\u0633\u0645\u062D. \u0627\u0636\u063A\u0637 \u2713 \u0644\u0644\u062A\u0646\u0634\u064A\u0641.","Well done. Press \u2713 to dry."],"warn.nopower":["\u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0621 \u0645\u0642\u0637\u0648\u0639\u0629: \u0627\u0644\u0623\u062F\u0648\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u0645\u062A\u0648\u0642\u0641\u0629 \u0627\u0644\u064A\u0648\u0645 (\u0627\u0644\u0645\u0648\u0644\u0651\u062F \u064A\u062D\u0644\u0651\u0647\u0627).",null,"Power cut: electric tools are off today (a generator solves this)."],"warn.nowater":["\u0627\u0644\u0645\u0627\u0621 \u0645\u0642\u0637\u0648\u0639: \u0644\u062F\u064A\u0643 {n} \u0644\u062A\u0631\u0627\u064B \u0645\u062E\u0632\u0651\u0646\u0627\u064B \u0641\u0642\u0637 (\u0627\u0644\u062E\u0632\u0627\u0646 \u064A\u062D\u0644\u0651\u0647\u0627).","\u0627\u0644\u0645\u0648\u064A\u0629 \u0642\u0627\u0637\u0639\u0629: \u0639\u0646\u062F\u0643 {n} \u0644\u062A\u0631 \u0628\u0633.","Water cut: only {n} L of stored water (a tank solves this)."],"warn.haboob":["\u0647\u0628\u0648\u0628 \u0627\u0644\u064A\u0648\u0645: \u0627\u0644\u062A\u062C\u0641\u064A\u0641 \u0641\u064A \u0627\u0644\u062E\u0627\u0631\u062C \u0633\u064A\u062C\u0644\u0628 \u063A\u0628\u0627\u0631\u0627\u064B \u0639\u0644\u0649 \u0627\u0644\u0633\u062C\u0627\u062F\u0629.",null,"Dust storm today: drying outdoors will put dust back on the rug."],"warn.heatset":["\u0627\u0644\u0645\u0627\u0621 \u0627\u0644\u062D\u0627\u0631 \u064A\u062B\u0628\u0651\u062A \u0628\u0642\u0639 \u0627\u0644\u062D\u0644\u064A\u0628 \u0648\u0627\u0644\u062D\u0646\u0651\u0629!",null,"Hot water sets protein and henna stains!"],"warn.shrink":["\u0627\u0644\u0645\u0627\u0621 \u0627\u0644\u062D\u0627\u0631 \u0642\u062F \u064A\u0643\u0645\u0651\u0634 \u0647\u0630\u0647 \u0627\u0644\u062E\u0627\u0645\u0629.",null,"Hot water can shrink this fibre."],"warn.overheat":["\u0627\u0644\u0645\u062D\u0631\u0643 \u0633\u062E\u0646 \u0648\u062A\u0648\u0642\u0641. \u062F\u0639\u0647 \u064A\u0628\u0631\u062F.","\u0627\u0644\u0645\u0643\u0646\u0629 \u0633\u062E\u0646\u062A \u0648\u0648\u0642\u0641\u062A. \u062E\u0644\u0651\u064A\u0647\u0627 \u062A\u0628\u0631\u062F.","The motor overheated and cut out. Let it cool."],"warn.heat":["\u0627\u0644\u0645\u062D\u0631\u0643 \u064A\u0633\u062E\u0646\u060C \u0623\u0631\u0650\u062D\u0647 \u0642\u0644\u064A\u0644\u0627\u064B.",null,"The motor is getting hot. Give it a rest."],"warn.nostock":["\u0646\u0641\u062F \xAB{name}\xBB. \u0627\u0634\u062A\u0631\u0650 \u0645\u0646 \u0627\u0644\u0645\u062A\u062C\u0631.",null,"\u201C{name}\u201D has run out. Buy more in the store."],"warn.mix":["\u0644\u0627 \u062A\u062E\u0644\u0637 \u0647\u0630\u0647 \u0627\u0644\u0645\u0627\u062F\u0629 \u0645\u0639 \u0645\u0627 \u0639\u0644\u0649 \u0627\u0644\u0633\u062C\u0627\u062F\u0629. \u0627\u0634\u0637\u0641 \u0623\u0648\u0644\u0627\u064B.",null,"Do not mix this with what is on the rug. Rinse first."],"warn.dry":["\u062A\u0641\u0631\u0643 \u0639\u0644\u0649 \u0627\u0644\u062C\u0627\u0641: \u0628\u0644\u0651\u0644 \u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u0623\u0648\u0644\u0627\u064B.","\u0628\u062A\u0641\u0631\u0643 \u0639\u0644\u0649 \u0627\u0644\u0646\u0627\u0634\u0641: \u0628\u0644\u0651\u0647\u0627 \u0623\u0648\u0644.","You are scrubbing dry fibres: wet the rug first."],"warn.stress":["\u0627\u0644\u0623\u0644\u064A\u0627\u0641 \u062A\u062A\u0623\u0630\u0649: \u062E\u0641\u0641 \u0627\u0644\u0636\u063A\u0637 \u0623\u0648 \u0627\u0633\u062A\u0639\u0645\u0644 \u0623\u062F\u0627\u0629 \u0623\u0646\u0639\u0645.",null,"Fibres are being damaged: ease the pressure or use a softer tool."],"warn.bleed":["\u0627\u0644\u0623\u0644\u0648\u0627\u0646 \u062A\u0633\u064A\u0644! \u0627\u0634\u0637\u0641 \u0628\u0645\u0627\u0621 \u0628\u0627\u0631\u062F \u0648\u0627\u0633\u062D\u0628 \u0627\u0644\u0645\u0627\u0621 \u0641\u0648\u0631\u0627\u064B.","\u0627\u0644\u0623\u0644\u0648\u0627\u0646 \u0628\u062A\u0633\u064A\u0644! \u0627\u0634\u0637\u0641 \u0628\u0645\u0648\u064A\u0629 \u0628\u0627\u0631\u062F\u0629 \u0648\u0627\u0633\u062D\u0628 \u0633\u0631\u064A\u0639.","Dye is bleeding! Rinse cold and extract right away."],"warn.overwet":["\u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u0645\u0634\u0628\u0639\u0629 \u0628\u0627\u0644\u0645\u0627\u0621: \u0627\u0644\u062A\u062C\u0641\u064A\u0641 \u0633\u064A\u0637\u0648\u0644 \u0648\u0627\u0644\u0623\u0648\u0633\u0627\u062E \u0627\u0644\u0639\u0645\u064A\u0642\u0629 \u0633\u062A\u0635\u0639\u062F.",null,"The rug is flooded: drying will take long and deep soil will wick up."],"warn.chem":["\u0645\u0646\u0638\u0641 \u0632\u0627\u0626\u062F: \u0633\u064A\u0635\u0639\u0628 \u0634\u0637\u0641\u0647 \u0648\u064A\u062A\u0631\u0643 \u0628\u0642\u0627\u064A\u0627.",null,"Too much detergent: it will be hard to rinse and will leave residue."],"warn.mud":["\u0628\u0644\u0651\u0644\u062A \u0627\u0644\u063A\u0628\u0627\u0631 \u0641\u0635\u0627\u0631 \u0637\u064A\u0646\u0627\u064B. \u0627\u0646\u0641\u0636 \u0627\u0644\u062C\u0627\u0641 \u0623\u0648\u0644\u0627\u064B \u0641\u064A \u0627\u0644\u0645\u0631\u0629 \u0627\u0644\u0642\u0627\u062F\u0645\u0629.",null,"You wetted loose dust and made mud. Dust dry first next time."],"finish.title":["\u062C\u0627\u0647\u0632\u0629 \u0644\u0644\u062A\u062C\u0641\u064A\u0641\u061F",null,"Ready to dry?"],"finish.clean":["\u0627\u0644\u0646\u0638\u0627\u0641\u0629",null,"Cleanliness"],"finish.wet":["\u0627\u0644\u0631\u0637\u0648\u0628\u0629 \u0627\u0644\u0628\u0627\u0642\u064A\u0629",null,"Moisture left"],"finish.residue":["\u0628\u0642\u0627\u064A\u0627 \u0645\u0646\u0638\u0641 \u0648\u0645\u0627\u0621 \u0645\u062A\u0633\u062E",null,"Residue and dirty water"],"finish.edges":["\u0627\u0644\u0623\u0637\u0631\u0627\u0641",null,"Edges"],"finish.pick":["\u0627\u062E\u062A\u0631 \u0637\u0631\u064A\u0642\u0629 \u0627\u0644\u062A\u062C\u0641\u064A\u0641:",null,"Choose how to dry it:"],"finish.back":["\u0623\u0643\u0645\u0644 \u0627\u0644\u063A\u0633\u064A\u0644",null,"Keep cleaning"],"lvl.good":["\u062C\u064A\u062F",null,"Good"],"lvl.mid":["\u0645\u0642\u0628\u0648\u0644",null,"Fair"],"lvl.bad":["\u0633\u064A\u0626",null,"Poor"],"dry.sun":["\u0641\u064A \u0627\u0644\u0634\u0645\u0633",null,"In the sun"],"dry.shade":["\u0641\u064A \u0627\u0644\u0638\u0644",null,"In the shade"],"dry.fans":["\u0628\u0627\u0644\u0645\u0631\u0627\u0648\u062D",null,"With fans"],"dry.rack":["\u0639\u0644\u0649 \u062D\u0627\u0645\u0644 \u0627\u0644\u062A\u062C\u0641\u064A\u0641",null,"On the drying rack"],"dryd.sun":["\u0627\u0644\u0623\u0633\u0631\u0639\u060C \u0648\u0642\u062F \u062A\u0628\u0647\u062A \u0627\u0644\u0635\u0628\u063A\u0627\u062A \u0627\u0644\u0636\u0639\u064A\u0641\u0629.",null,"Fastest; weak dyes may fade."],"dryd.shade":["\u0622\u0645\u0646 \u0648\u0628\u0637\u064A\u0621.",null,"Safe and slow."],"dryd.fans":["\u0633\u0631\u064A\u0639 \u0648\u0622\u0645\u0646\u060C \u064A\u0633\u062A\u0647\u0644\u0643 \u0643\u0647\u0631\u0628\u0627\u0621.",null,"Fast and safe; uses power."],"dryd.rack":["\u0627\u0644\u0647\u0648\u0627\u0621 \u064A\u0645\u0631 \u0645\u0646 \u0627\u0644\u062C\u0647\u062A\u064A\u0646.",null,"Air reaches both sides."],"dry.forecast":["\u0646\u062D\u0648 {n} \u0633\u0627\u0639\u0629",null,"About {n} h"],"dry.late":["\u0633\u064A\u062A\u062C\u0627\u0648\u0632 \u0645\u0647\u0644\u0629 \u0627\u0644\u0632\u0628\u0648\u0646",null,"Misses the customer's deadline"],"dry.running":["\u0627\u0644\u062A\u062C\u0641\u064A\u0641\u2026","\u0627\u0644\u062A\u0646\u0634\u064A\u0641\u2026","Drying\u2026"],"band.5":["\u062A\u062D\u0641\u0629",null,"Masterpiece"],"band.4":["\u0645\u0645\u062A\u0627\u0632",null,"Excellent"],"band.3":["\u062C\u064A\u062F",null,"Good"],"band.2":["\u064A\u062D\u062A\u0627\u062C \u062A\u062D\u0633\u064A\u0646\u0627\u064B",null,"Needs improvement"],"band.1":["\u0641\u0634\u0644",null,"Failed"],"sc.clean":["\u0646\u062A\u064A\u062C\u0629 \u0627\u0644\u062A\u0646\u0638\u064A\u0641",null,"Cleaning result"],"sc.safety":["\u0633\u0644\u0627\u0645\u0629 \u0627\u0644\u062E\u0627\u0645\u0629",null,"Material safety"],"sc.coverage":["\u0627\u0644\u062A\u063A\u0637\u064A\u0629 \u0648\u0627\u0644\u062A\u062C\u0627\u0646\u0633",null,"Coverage"],"sc.moisture":["\u0627\u0644\u0631\u0637\u0648\u0628\u0629 \u0648\u0627\u0644\u0633\u062D\u0628",null,"Moisture control"],"sc.time":["\u0627\u0644\u0648\u0642\u062A",null,"Time"],"sc.instr":["\u0637\u0644\u0628\u0627\u062A \u0627\u0644\u0632\u0628\u0648\u0646",null,"Instructions"],"sc.site":["\u0646\u0638\u0627\u0641\u0629 \u0645\u0648\u0642\u0639 \u0627\u0644\u0639\u0645\u0644",null,"Work-area care"],"why.wick":["\u0628\u0642\u064A \u0645\u0627\u0621 \u0643\u062B\u064A\u0631 \u0641\u0635\u0639\u062F\u062A \u0627\u0644\u0623\u0648\u0633\u0627\u062E \u0627\u0644\u0639\u0645\u064A\u0642\u0629 \u0625\u0644\u0649 \u0627\u0644\u0633\u0637\u062D \u0623\u062B\u0646\u0627\u0621 \u0627\u0644\u062A\u062C\u0641\u064A\u0641.",null,"Too much water was left, so deep soil wicked up to the surface while drying."],"why.redeposit":["\u0645\u0627\u0621 \u0645\u062A\u0633\u062E \u0644\u0645 \u064A\u064F\u0633\u062D\u0628 \u0641\u062C\u0641\u0651 \u062F\u0627\u062E\u0644 \u0627\u0644\u0648\u0628\u0631.",null,"Dirty water was not extracted and dried back into the pile."],"why.residue":["\u0628\u0642\u0627\u064A\u0627 \u0645\u0646\u0638\u0641 \u0641\u064A \u0627\u0644\u0623\u0644\u064A\u0627\u0641: \u062A\u062C\u0630\u0628 \u0627\u0644\u0623\u0648\u0633\u0627\u062E \u0644\u0627\u062D\u0642\u0627\u064B.",null,"Detergent residue in the fibres: it will attract soil later."],"why.bleed":["\u0633\u0627\u0644\u062A \u0627\u0644\u0623\u0644\u0648\u0627\u0646 \u0628\u0633\u0628\u0628 \u0645\u0627\u062F\u0629 \u0642\u0648\u064A\u0629 \u0623\u0648 \u0645\u0627\u0621 \u062D\u0627\u0631 \u0623\u0648 \u0628\u0644\u0644 \u0637\u0648\u064A\u0644.",null,"Dye ran because of strong chemistry, hot water or long wetting."],"why.stress":["\u062A\u0636\u0631\u0631\u062A \u0627\u0644\u0623\u0644\u064A\u0627\u0641 \u0645\u0646 \u0636\u063A\u0637 \u0623\u0648 \u0623\u062F\u0627\u0629 \u0623\u0642\u0633\u0649 \u0645\u0645\u0627 \u062A\u062A\u062D\u0645\u0644\u0647 \u0627\u0644\u062E\u0627\u0645\u0629.",null,"Fibres were damaged by more pressure or a harsher tool than the material tolerates."],"why.shrink":["\u0627\u0646\u0643\u0645\u0634\u062A \u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u0628\u0633\u0628\u0628 \u0627\u0644\u0645\u0627\u0621 \u0627\u0644\u062D\u0627\u0631.",null,"The rug shrank because of hot water."],"why.fade":["\u0628\u0647\u062A\u062A \u0627\u0644\u0623\u0644\u0648\u0627\u0646 \u0645\u0646 \u0634\u0645\u0633 \u0637\u0648\u064A\u0644\u0629 \u0639\u0644\u0649 \u0635\u0628\u063A\u0629 \u0636\u0639\u064A\u0641\u0629.",null,"Colours faded from long sun on a weak dye."],"why.late":["\u062A\u0623\u062E\u0631 \u0627\u0644\u062A\u0633\u0644\u064A\u0645 \u0639\u0646 \u0645\u0647\u0644\u0629 \u0627\u0644\u0632\u0628\u0648\u0646.",null,"Delivery missed the customer's deadline."],"why.haboob":["\u0627\u0644\u0647\u0628\u0648\u0628 \u0623\u0639\u0627\u062F \u0627\u0644\u063A\u0628\u0627\u0631 \u0639\u0644\u0649 \u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u0648\u0647\u064A \u062A\u062C\u0641 \u0641\u064A \u0627\u0644\u062E\u0627\u0631\u062C.",null,"The dust storm put dust back on the rug as it dried outside."],"why.stains":["\u0628\u0642\u0639 \u0644\u0645 \u062A\u064F\u0639\u0627\u0644\u062C \u0628\u0627\u0644\u0645\u0627\u062F\u0629 \u0627\u0644\u0645\u0646\u0627\u0633\u0628\u0629.",null,"Stains were not treated with the right product."],"result.collect":["\u0627\u0633\u062A\u0644\u0645 \u0627\u0644\u0645\u0628\u0644\u063A","\u0627\u0633\u062A\u0644\u0645 \u0627\u0644\u0642\u0631\u0648\u0634","Collect payment"],"result.own":["\u0633\u062C\u0627\u062F\u062A\u0643 \u062C\u0627\u0647\u0632\u0629 \u0644\u0644\u0639\u0631\u0636 \u0623\u0648 \u0627\u0644\u0628\u064A\u0639.",null,"Your rug is ready to display or sell."],"result.level":["\u0627\u0631\u062A\u0642\u064A\u062A \u0625\u0644\u0649 \u0627\u0644\u0645\u0633\u062A\u0648\u0649 {n} \u0648\u0643\u0633\u0628\u062A \u0646\u0642\u0637\u0629 \u0645\u0647\u0627\u0631\u0629.",null,"Level {n}: you earned a skill point."],"result.gallery":["\u0623\u064F\u0636\u064A\u0641\u062A \u0625\u0644\u0649 \u0635\u0627\u0644\u0629 \u0627\u0644\u0639\u0631\u0636.",null,"Added to your showroom."],"pay.title":["\u0627\u0644\u062F\u0641\u0639",null,"Payment"],"pay.due":["\u0627\u0644\u0645\u0637\u0644\u0648\u0628",null,"Amount due"],"pay.tip":["\u064A\u0634\u0645\u0644 \u0625\u0643\u0631\u0627\u0645\u064A\u0629 {n}",null,"Includes a {n} tip"],"pay.handed":["\u0627\u0644\u0632\u0628\u0648\u0646 \u0633\u0644\u0651\u0645\u0643 {n}","\u0627\u0644\u0632\u0628\u0648\u0646 \u0623\u062F\u0651\u0627\u0643 {n}","The customer hands you {n}"],"pay.given":["\u0623\u0639\u0637\u064A\u062A\u064E {n}",null,"You gave {n}"],"pay.drawer":["\u0627\u0636\u063A\u0637 \u0627\u0644\u0623\u0648\u0631\u0627\u0642 \u0645\u0646 \u0627\u0644\u062F\u0631\u062C \u0644\u0625\u0631\u062C\u0627\u0639 \u0627\u0644\u0628\u0627\u0642\u064A:",null,"Tap notes from the drawer to give change:"],"pay.auto":["\u0639\u062F\u0651 \u062A\u0644\u0642\u0627\u0626\u064A",null,"Auto count"],"pay.confirm":["\u0633\u0644\u0651\u0645 \u0627\u0644\u0628\u0627\u0642\u064A","\u0633\u0644\u0651\u0645 \u0627\u0644\u0628\u0627\u0642\u064A","Hand over change"],"pay.take":["\u0627\u0633\u062A\u0644\u0645",null,"Take it"],"pay.over":["\u0623\u0639\u0637\u064A\u062A {n} \u0632\u064A\u0627\u062F\u0629!",null,"You gave {n} too much!"],"cash.change":["\u0627\u0644\u0645\u0628\u0644\u063A \u0627\u0644\u0645\u062A\u0628\u0642\u064A","\u0627\u0644\u0628\u0627\u0642\u064A","Change"],"rc.no":["\u0631\u0642\u0645 \u0627\u0644\u0639\u0645\u0644\u064A\u0629",null,"Job no."],"rc.service":["\u0627\u0644\u062E\u062F\u0645\u0629",null,"Service"],"rc.wash":["\u063A\u0633\u064A\u0644 \u0633\u062C\u0627\u062F\u0629 \u2014 {size}",null,"Rug wash \u2014 {size}"],"rc.date":["\u0627\u0644\u062A\u0627\u0631\u064A\u062E",null,"Date"],"rc.total":["\u0627\u0644\u0625\u062C\u0645\u0627\u0644\u064A",null,"Total"],"rc.tip":["\u0625\u0643\u0631\u0627\u0645\u064A\u0629",null,"Tip"],"rc.paid":["\u0627\u0644\u0645\u062F\u0641\u0648\u0639",null,"Paid"],"rc.claim":["\u062A\u0639\u0648\u064A\u0636 \u062A\u0644\u0641",null,"Damage compensation"],"rc.thanks":["\u0633\u062C\u0627\u062F \u0646\u0638\u064A\u0641\u2026 \u0648\u0628\u064A\u062A \u0623\u062C\u0645\u0644",null,"Clean rugs. Fresh homes."],"claim.note":["\u062F\u0641\u0639\u062A\u064E \u062A\u0639\u0648\u064A\u0636\u0627\u064B \u0639\u0646 \u062A\u0644\u0641 \u0627\u0644\u0633\u062C\u0627\u062F\u0629: {n}",null,"You paid compensation for the damaged rug: {n}"],"dlg.ask":["\u064A\u0627 \u0623\u062E\u064A\u060C \u0623\u0631\u064A\u062F \u063A\u0633\u0644 \u0647\u0630\u0647 \u0627\u0644\u0633\u062C\u0627\u062F\u0629\u060C \u0643\u0645 \u0627\u0644\u0633\u0639\u0631\u061F","\u064A\u0627 \u0632\u0648\u0644\u060C \u062F\u0627\u064A\u0631 \u0623\u063A\u0633\u0644 \u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u062F\u064A\u060C \u0628\u064A \u0643\u0645\u061F","Hey, I want this rug washed. How much?"],"dlg.rush":["\u0623\u0631\u062C\u0648\u0643 \u0623\u0646\u0647\u0650\u0647\u0627 \u0642\u0628\u0644 \u0627\u0644\u0645\u063A\u0631\u0628\u060C \u0639\u0646\u062F\u0646\u0627 \u0636\u064A\u0648\u0641.","\u0639\u0644\u064A\u0643 \u0627\u0644\u0644\u0647 \u062E\u0644\u0651\u0635\u0647\u0627 \u0642\u0628\u0644 \u0627\u0644\u0645\u063A\u0631\u0628\u060C \u0639\u0646\u062F\u0646\u0627 \u0636\u064A\u0648\u0641.","Please finish it before sunset, we have guests coming."],"dlg.delicate":["\u0647\u0630\u0647 \u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u063A\u0627\u0644\u064A\u0629 \u0639\u0644\u064A\u0651\u060C \u0627\u0631\u0641\u0642 \u0628\u0647\u0627.","\u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u062F\u064A \u063A\u0627\u0644\u064A\u0629 \u0639\u0644\u064A\u0651 \u0634\u062F\u064A\u062F\u060C \u0623\u0631\u0641\u0642 \u0628\u064A\u0647\u0627.","This rug is dear to me. Be gentle with it."],"dlg.counter":["\u0623\u0646\u0642\u0635 \u0627\u0644\u0633\u0639\u0631 \u0642\u0644\u064A\u0644\u0627\u064B\u060C \u0625\u0646\u0647\u0627 \u063A\u0627\u0644\u064A\u0629 \u062C\u062F\u0627\u064B! \u0623\u062F\u0641\u0639 {n}.","\u0632\u064A\u062F \u0644\u064A \u0634\u0648\u064A\u0629\u060C \u062F\u064A \u063A\u0627\u0644\u064A\u0629 \u0634\u062F\u064A\u062F! \u0628\u062F\u0641\u0639 {n}.","Come on, knock a bit off \u2014 that's too much! I'll pay {n}."],"dlg.fine":["\u062D\u0633\u0646\u0627\u064B\u060C \u0627\u062A\u0641\u0642\u0646\u0627.","\u062E\u0644\u0627\u0635\u060C \u0627\u062A\u0641\u0642\u0646\u0627.","All right, deal."],"dlg.leave":["\u0648\u0627\u0644\u0644\u0647 \u0644\u0627 \u064A\u0635\u062D\u060C \u0633\u0623\u0628\u062D\u062B \u0639\u0646 \u063A\u064A\u0631\u0643.","\u0648\u0627\u0644\u0644\u0647 \u0645\u0627 \u0628\u062A\u062C\u064A\u060C \u0628\u0634\u0648\u0641 \u0644\u064A \u0632\u0648\u0644 \u062A\u0627\u0646\u064A.","I swear that won't do. I'll find someone else."],"dlg.happy":["\u0631\u0627\u0626\u0639\u0629 \u062C\u062F\u0627\u064B! \u0643\u0623\u0646\u0647\u0627 \u062C\u062F\u064A\u062F\u0629\u060C \u0628\u0627\u0631\u0643 \u0627\u0644\u0644\u0647 \u0641\u064A\u0643.","\u0633\u0645\u062D\u0629 \u0634\u062F\u064A\u062F! \u0643\u0623\u0646\u0647\u0627 \u062C\u062F\u064A\u062F\u0629\u060C \u0627\u0644\u0644\u0647 \u064A\u062F\u064A\u0643 \u0627\u0644\u0639\u0627\u0641\u064A\u0629.","Beautiful! Like brand new \u2014 bless you."],"dlg.ok":["\u0639\u0645\u0644 \u062C\u064A\u062F\u060C \u0634\u0643\u0631\u0627\u064B \u0644\u0643.","\u0634\u063A\u0644 \u0643\u0648\u064A\u0633\u060C \u062A\u0633\u0644\u0645.","Good work, thank you."],"dlg.unhappy":["\u0645\u0627 \u0632\u0627\u0644\u062A \u0641\u064A \u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u0628\u0642\u0639\u060C \u0644\u0646 \u0623\u062F\u0641\u0639 \u0627\u0644\u0645\u0628\u0644\u063A \u0643\u0627\u0645\u0644\u0627\u064B.","\u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u0644\u0633\u0647 \u0641\u064A\u0647\u0627 \u0628\u0642\u0639\u060C \u0645\u0627 \u062D \u0623\u062F\u0641\u0639 \u0643\u0627\u0645\u0644.","There are still stains on it. I'm not paying full price."],"dlg.angry":["\u0647\u0630\u0627 \u0644\u064A\u0633 \u063A\u0633\u064A\u0644\u0627\u064B! \u0644\u0646 \u0623\u062F\u0641\u0639 \u0625\u0644\u0627 \u0627\u0644\u0642\u0644\u064A\u0644.","\u062F\u0627 \u0645\u0627 \u063A\u0633\u064A\u0644! \u0645\u0627 \u0628\u062F\u0641\u0639 \u0625\u0644\u0627 \u0634\u0648\u064A\u0629.","You call this washed? You get a fraction."],"dlg.damaged":["\u0644\u0642\u062F \u0623\u062A\u0644\u0641\u062A \u0633\u062C\u0627\u062F\u062A\u064A! \u0623\u0631\u064A\u062F \u062A\u0639\u0648\u064A\u0636\u0627\u064B.","\u062E\u0631\u0651\u0628\u062A \u0644\u064A \u0633\u062C\u0627\u062F\u062A\u064A! \u062F\u0627\u064A\u0631 \u062A\u0639\u0648\u064A\u0636.","You ruined my rug! I want compensation."],"dlg.pay":["\u062A\u0641\u0636\u0644 \u062D\u0633\u0627\u0628\u0643.","\u0647\u0627\u0643 \u0642\u0631\u0648\u0634\u0643.","Here is your money."],"dlg.tip":["\u062A\u0633\u062A\u0627\u0647\u0644\u060C \u0648\u0647\u0630\u0647 \u0632\u064A\u0627\u062F\u0629 \u0645\u0646\u064A.","\u062A\u0633\u062A\u0627\u0647\u0644\u060C \u0648\u062F\u064A \u0632\u064A\u0627\u062F\u0629 \u0645\u0646\u064A.","You earned it \u2014 and a little extra from me."],"dlg.shortchange":["\u0627\u0644\u0628\u0627\u0642\u064A \u0646\u0627\u0642\u0635 \u064A\u0627 \u0623\u062E\u064A.","\u0627\u0644\u0628\u0627\u0642\u064A \u0646\u0627\u0642\u0635 \u064A\u0627 \u0632\u0648\u0644.","That change is short, my friend."],"dlg.buy":["\u0623\u0639\u062C\u0628\u062A\u0646\u064A \u0647\u0630\u0647 \u0627\u0644\u0633\u062C\u0627\u062F\u0629\u060C \u0622\u062E\u0630\u0647\u0627 \u0628\u0640 {n}.","\u0639\u062C\u0628\u062A\u0646\u064A \u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u062F\u064A\u060C \u0628\u0634\u064A\u0644\u0647\u0627 \u0628\u0640 {n}.","I like this rug. I'll take it for {n}."],"dlg.buyhaggle":["\u062C\u0645\u064A\u0644\u0629\u060C \u0644\u0643\u0646 \u0623\u062F\u0641\u0639 {n} \u0641\u0642\u0637.","\u0633\u0645\u062D\u0629\u060C \u0644\u0643\u0646 \u0628\u062F\u0641\u0639 {n} \u0628\u0633.","Lovely, but {n} is my offer."],"shop.supplies":["\u0627\u0644\u0645\u0648\u0627\u062F",null,"Supplies"],"shop.tools":["\u0627\u0644\u0623\u062F\u0648\u0627\u062A",null,"Tools"],"shop.gear":["\u0627\u0644\u062A\u062C\u0647\u064A\u0632\u0627\u062A",null,"Equipment"],"shop.stock":["\u0627\u0644\u0645\u062E\u0632\u0648\u0646 {n} \u0645\u0644",null,"{n} ml in stock"],"shop.owned":["\u062A\u0645\u0644\u0643\u0647","\u0639\u0646\u062F\u0643","Owned"],"shop.nocash":["\u0627\u0644\u0645\u0628\u0644\u063A \u0644\u0627 \u064A\u0643\u0641\u064A.","\u0627\u0644\u0642\u0631\u0648\u0634 \u0645\u0627 \u0628\u062A\u0643\u0641\u064A.","Not enough cash."],"shop.needlevel":["\u0627\u0644\u0645\u0633\u062A\u0648\u0649 {n}",null,"Level {n}"],"shop.needskill":["\u0645\u0647\u0627\u0631\u0629 \u0627\u0644\u0634\u0637\u0641 \u0627\u0644\u062D\u0645\u0636\u064A",null,"Acid-rinse skill"],"shop.service":["\u0635\u064A\u0627\u0646\u0629 \u0627\u0644\u0645\u0627\u0643\u064A\u0646\u0629",null,"Machine service"],"shop.serviced":["\u0627\u0644\u0645\u0627\u0643\u064A\u0646\u0629 \u0627\u0644\u0645\u0647\u0645\u0644\u0629 \u062A\u0636\u0639\u0641 \u0642\u0648\u062A\u0647\u0627.",null,"A neglected machine loses power."],"gear.meter":["\u0645\u0642\u064A\u0627\u0633 \u0631\u0637\u0648\u0628\u0629",null,"Moisture meter"],"gear.fans":["\u0645\u0631\u0627\u0648\u062D \u062A\u062C\u0641\u064A\u0641",null,"Drying fans"],"gear.trolley":["\u0639\u0631\u0628\u0629 \u064A\u062F",null,"Hand trolley"],"gear.tuktuk":["\u0631\u0643\u0634\u0629 \u0628\u0636\u0627\u0639\u0629",null,"Cargo tuk-tuk"],"gear.generator":["\u0645\u0648\u0644\u0651\u062F \u0643\u0647\u0631\u0628\u0627\u0621",null,"Generator"],"gear.tank":["\u062E\u0632\u0627\u0646 \u0645\u0627\u0621","\u062E\u0632\u0627\u0646 \u0645\u0648\u064A\u0629","Water tank"],"gear.loupe":["\u0639\u062F\u0633\u0629 \u0645\u0643\u0628\u0651\u0631\u0629",null,"Loupe"],"geard.meter":["\u064A\u0641\u062A\u062D \u062E\u0631\u064A\u0637\u062A\u064A \u0627\u0644\u0631\u0637\u0648\u0628\u0629 \u0648\u0628\u0642\u0627\u064A\u0627 \u0627\u0644\u0645\u0646\u0638\u0641 \u0623\u062B\u0646\u0627\u0621 \u0627\u0644\u063A\u0633\u064A\u0644.",null,"Unlocks moisture and residue views while cleaning."],"geard.fans":["\u062A\u062C\u0641\u064A\u0641 \u0633\u0631\u064A\u0639 \u0648\u0622\u0645\u0646 \u0641\u064A \u0623\u064A \u0637\u0642\u0633.",null,"Fast, safe drying in any weather."],"geard.trolley":["\u064A\u0642\u0635\u0651\u0631 \u0645\u0634\u0648\u0627\u0631 \u0627\u0644\u0632\u064A\u0627\u0631\u0627\u062A \u0627\u0644\u0645\u0646\u0632\u0644\u064A\u0629.",null,"Shortens home-visit trips."],"geard.tuktuk":["\u0645\u0634\u0627\u0648\u064A\u0631 \u0623\u0633\u0631\u0639 \u0628\u0643\u062B\u064A\u0631 \u0648\u0627\u0633\u062A\u0644\u0627\u0645 \u0645\u0646 \u0627\u0644\u0632\u0628\u0627\u0626\u0646. \u062A\u062F\u0641\u0639 \u0648\u0642\u0648\u062F\u0627\u064B \u0644\u0643\u0644 \u0645\u0634\u0648\u0627\u0631.",null,"Much faster trips and customer pickup. You pay fuel per trip."],"geard.generator":["\u062A\u0639\u0645\u0644 \u0623\u062F\u0648\u0627\u062A\u0643 \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u0639\u0646\u062F \u0627\u0646\u0642\u0637\u0627\u0639 \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0621.",null,"Electric tools keep working during power cuts."],"geard.tank":["\u0645\u0627\u0621 \u0643\u0627\u0641\u064D \u0639\u0646\u062F \u0627\u0646\u0642\u0637\u0627\u0639 \u0627\u0644\u0645\u0627\u0621.",null,"Enough water during water cuts."],"geard.loupe":["\u062A\u0639\u0631\u0641 \u0627\u0644\u062E\u0627\u0645\u0629 \u0628\u062F\u0642\u0629 \u0639\u0646\u062F \u0627\u0644\u0641\u062D\u0635.",null,"Identifies the exact fibre on inspection."],"market.locked":["\u0633\u0648\u0642 \u0627\u0644\u0633\u062C\u0627\u062F \u064A\u062D\u062A\u0627\u062C \u0645\u062D\u0644\u0627\u064B",null,"The rug market needs premises"],"market.lockedd":["\u0627\u0633\u062A\u0623\u062C\u0631 \u0643\u0634\u0643\u0627\u064B \u0623\u0648 \u0648\u0631\u0634\u0629 \u0644\u062A\u062E\u0632\u064A\u0646 \u0627\u0644\u0633\u062C\u0627\u062F \u0627\u0644\u0645\u0633\u062A\u0639\u0645\u0644 \u0648\u063A\u0633\u0644\u0647 \u0648\u0628\u064A\u0639\u0647.",null,"Rent a stall or workshop to store, clean and sell used rugs."],"market.buy":["\u0633\u062C\u0627\u062F \u0645\u0633\u062A\u0639\u0645\u0644 \u0644\u0644\u0628\u064A\u0639 \u0627\u0644\u064A\u0648\u0645",null,"Used rugs on offer today"],"market.none":["\u0644\u0627 \u0639\u0631\u0648\u0636 \u0627\u0644\u064A\u0648\u0645.",null,"Nothing on offer today."],"market.value":["\u0642\u064A\u0645\u062A\u0647\u0627 \u0646\u0638\u064A\u0641\u0629 \u0646\u062D\u0648 {n}",null,"Worth about {n} when clean"],"market.mine":["\u0633\u062C\u0627\u062F\u064A",null,"My rugs"],"market.empty":["\u0644\u0627 \u062A\u0645\u0644\u0643 \u0633\u062C\u0627\u062F\u0627\u064B \u0628\u0639\u062F.",null,"You own no rugs yet."],"market.clean":["\u0627\u063A\u0633\u0644\u0647\u0627",null,"Clean it"],"market.unlist":["\u0627\u0633\u062D\u0628 \u0627\u0644\u0639\u0631\u0636",null,"Unlist"],"market.listed":["\u0645\u0639\u0631\u0648\u0636\u0629 \u0628\u0640 {n}",null,"Listed at {n}"],"market.suggest":["\u0627\u0644\u0633\u0639\u0631 \u0627\u0644\u0645\u0642\u062A\u0631\u062D {n}",null,"Suggested {n}"],"market.dirty":["\u0645\u062A\u0633\u062E\u0629 \u2022 \u0627\u0634\u062A\u0631\u064A\u062A\u0647\u0627 \u0628\u0640 {n}",null,"Dirty \u2022 bought for {n}"],"biz.rank":["\u0627\u0644\u0631\u062A\u0628\u0629",null,"Rank"],"biz.level":["\u0627\u0644\u0645\u0633\u062A\u0648\u0649 \u0648\u0627\u0644\u062E\u0628\u0631\u0629",null,"Level / XP"],"biz.brand":["\u0627\u0644\u0627\u0633\u0645 \u0648\u0627\u0644\u0634\u0639\u0627\u0631",null,"Name and logo"],"biz.premises":["\u0627\u0644\u0645\u0642\u0631",null,"Premises"],"biz.rent":["\u0625\u064A\u062C\u0627\u0631 {r} \u0643\u0644 {n} \u0623\u064A\u0627\u0645 \u2022 \u0639\u0631\u0628\u0648\u0646 {d}",null,"Rent {r} every {n} days \u2022 deposit {d}"],"biz.here":["\u0645\u0642\u0631\u0643 \u0627\u0644\u062D\u0627\u0644\u064A",null,"Current"],"biz.due":["\u0627\u0644\u0625\u064A\u062C\u0627\u0631 \u0628\u0639\u062F {n} \u064A\u0648\u0645",null,"rent due in {n} d"],"biz.needrep":["\u0633\u0645\u0639\u0629 {n}",null,"Reputation {n}"],"biz.staff":["\u0627\u0644\u0639\u0645\u0627\u0644",null,"Staff"],"biz.finance":["\u0627\u0644\u062A\u0645\u0648\u064A\u0644",null,"Finance"],"biz.skills":["\u0627\u0644\u0645\u0647\u0627\u0631\u0627\u062A",null,"Skills"],"biz.nosp":["\u0644\u0627 \u062A\u0643\u0641\u064A \u0646\u0642\u0627\u0637 \u0627\u0644\u0645\u0647\u0627\u0631\u0629.",null,"Not enough skill points."],"biz.ach":["\u0627\u0644\u0625\u0646\u062C\u0627\u0632\u0627\u062A",null,"Achievements"],"biz.ledger":["\u062F\u0641\u062A\u0631 \u0627\u0644\u062D\u0633\u0627\u0628\u0627\u062A",null,"Ledger"],"prem.home":["\u0632\u064A\u0627\u0631\u0627\u062A \u0645\u0646\u0632\u0644\u064A\u0629",null,"Home visits"],"prem.stall":["\u0643\u0634\u0643 \u0641\u064A \u0627\u0644\u0633\u0648\u0642",null,"Market stall"],"prem.workshop":["\u0648\u0631\u0634\u0629 \u063A\u0633\u064A\u0644",null,"Wash workshop"],"prem.centre":["\u0645\u0631\u0643\u0632 \u0627\u0644\u0639\u0646\u0627\u064A\u0629 \u0628\u0627\u0644\u0633\u062C\u0627\u062F",null,"Rug-care centre"],"premd.home":["\u062A\u063A\u0633\u0644 \u0641\u064A \u062D\u0648\u0634 \u0627\u0644\u0632\u0628\u0648\u0646. \u0637\u0644\u0628\u0627\u0646 \u0641\u064A \u0627\u0644\u064A\u0648\u0645.",null,"You work in the customer's courtyard. Two bookings a day."],"premd.stall":["\u0645\u0643\u0627\u0646 \u0645\u0633\u0642\u0648\u0641 \u0648\u062A\u062E\u0632\u064A\u0646\u060C \u0648\u064A\u0641\u062A\u062D \u0633\u0648\u0642 \u0627\u0644\u0633\u062C\u0627\u062F. \u062B\u0644\u0627\u062B\u0629 \u0637\u0644\u0628\u0627\u062A.",null,"Covered space with storage; opens the rug market. Three bookings."],"premd.workshop":["\u062D\u0648\u0636 \u063A\u0633\u064A\u0644 \u0648\u062D\u0648\u0627\u0645\u0644 \u062A\u062C\u0641\u064A\u0641 \u0648\u0639\u0645\u0627\u0644. \u0623\u0631\u0628\u0639\u0629 \u0637\u0644\u0628\u0627\u062A.",null,"Wash bay, drying racks and staff. Four bookings."],"premd.centre":["\u0635\u0627\u0644\u0629 \u0639\u0631\u0636 \u062A\u062C\u0630\u0628 \u0645\u0634\u062A\u0631\u064A\u0646 \u0623\u0643\u062B\u0631. \u062E\u0645\u0633\u0629 \u0637\u0644\u0628\u0627\u062A.",null,"A showroom that draws more buyers. Five bookings."],"staff.helper":["\u0635\u0628\u064A \u0645\u0633\u0627\u0639\u062F",null,"Apprentice"],"staff.cleaner":["\u063A\u0633\u0651\u0627\u0644 \u0645\u062A\u0645\u0631\u0633",null,"Trained cleaner"],"staffd.helper":["\u064A\u0646\u062C\u0632 \u0637\u0644\u0628\u0627\u064B \u0635\u063A\u064A\u0631\u0627\u064B \u0643\u0644 \u064A\u0648\u0645 \u0648\u064A\u062A\u0639\u0644\u0645 \u0645\u0639 \u0627\u0644\u0648\u0642\u062A. \u0627\u0644\u0623\u062C\u0631 {w} \u064A\u0648\u0645\u064A\u0627\u064B.",null,"Does one small job a day and learns over time. Wage {w} a day."],"staffd.cleaner":["\u064A\u0646\u062C\u0632 \u0637\u0644\u0628\u0627\u064B \u0645\u062A\u0648\u0633\u0637\u0627\u064B \u0643\u0644 \u064A\u0648\u0645 \u0628\u062C\u0648\u062F\u0629 \u0623\u0639\u0644\u0649. \u0627\u0644\u0623\u062C\u0631 {w} \u064A\u0648\u0645\u064A\u0627\u064B.",null,"Does one medium job a day at higher quality. Wage {w} a day."],"staff.fire":["\u0627\u0633\u062A\u063A\u0646\u0627\u0621",null,"Let go"],"staff.need":["\u064A\u062D\u062A\u0627\u062C \u0648\u0631\u0634\u0629",null,"Needs a workshop"],"fin.sandouq":["\u0627\u0644\u0635\u0646\u062F\u0648\u0642",null,"Sandouq (savings circle)"],"fin.sandouqd":["{m} \u062A\u062C\u0627\u0631 \u064A\u062F\u0641\u0639 \u0643\u0644\u064C\u0651 {n} \u0645\u0639 \u0643\u0644 \u0625\u064A\u062C\u0627\u0631\u060C \u0648\u064A\u0633\u062A\u0644\u0645 \u0648\u0627\u062D\u062F \u0645\u0646\u0647\u0645 {tot} \u0641\u064A \u062F\u0648\u0631\u0647. \u062A\u0645\u0648\u064A\u0644 \u0628\u0644\u0627 \u0641\u0648\u0627\u0626\u062F.",null,"{m} traders each pay {n} every rent period; one member collects {tot} on their turn. Interest-free finance."],"fin.sandouqs":["\u062F\u0641\u0639\u062A {p} \u0645\u0646 {m} \u2022 \u062F\u0648\u0631\u0643 \u0639\u0646\u062F \u0627\u0644\u0642\u0633\u0637 {k}",null,"Paid {p} of {m} \u2022 your turn at share {k}"],"fin.join":["\u0627\u0646\u0636\u0645",null,"Join"],"fin.received":["\u0627\u0633\u062A\u0644\u0645\u062A \u062F\u0648\u0631\u0643",null,"Collected"],"fin.insurance":["\u062A\u0623\u0645\u064A\u0646 \u0627\u0644\u0633\u062C\u0627\u062F \u0641\u064A \u0627\u0644\u0639\u0647\u062F\u0629",null,"Rugs-in-care insurance"],"fin.insuranced":["{n} \u0645\u0639 \u0643\u0644 \u0625\u064A\u062C\u0627\u0631\u060C \u0648\u064A\u063A\u0637\u064A \u0667\u0660\u066A \u0645\u0646 \u062A\u0639\u0648\u064A\u0636\u0627\u062A \u0627\u0644\u062A\u0644\u0641.",null,"{n} every rent period; covers 70% of damage claims."],"fin.buy":["\u0627\u0634\u062A\u0631\u0643",null,"Insure"],"fin.cancel":["\u0623\u0644\u063A\u0650",null,"Cancel"],"brand.ar":["\u0627\u0644\u0627\u0633\u0645 \u0628\u0627\u0644\u0639\u0631\u0628\u064A\u0629",null,"Arabic name"],"brand.en":["\u0627\u0644\u0627\u0633\u0645 \u0628\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629",null,"English name"],"brand.icon":["\u0627\u0644\u0631\u0645\u0632",null,"Icon"],"brand.palette":["\u0627\u0644\u0623\u0644\u0648\u0627\u0646",null,"Colours"],"brand.sign":["\u0634\u0643\u0644 \u0627\u0644\u0644\u0627\u0641\u062A\u0629",null,"Sign shape"],"skill.fibre":["\u062A\u0645\u064A\u064A\u0632 \u0627\u0644\u0623\u0644\u064A\u0627\u0641",null,"Fibre identification"],"skill.diagnosis":["\u062A\u0634\u062E\u064A\u0635 \u0627\u0644\u0628\u0642\u0639",null,"Stain diagnosis"],"skill.acidrinse":["\u0627\u0644\u0634\u0637\u0641 \u0627\u0644\u062D\u0645\u0636\u064A",null,"Acid rinse"],"skill.haggle":["\u0627\u0644\u0645\u0633\u0627\u0648\u0645\u0629",null,"Negotiation"],"skill.marketing":["\u0627\u0644\u062A\u0633\u0648\u064A\u0642",null,"Marketing"],"skill.suppliers":["\u0639\u0644\u0627\u0642\u0627\u062A \u0627\u0644\u0645\u0648\u0631\u0651\u062F\u064A\u0646",null,"Supplier relations"],"skill.upkeep":["\u0635\u064A\u0627\u0646\u0629 \u0627\u0644\u0645\u0639\u062F\u0627\u062A",null,"Equipment upkeep"],"skill.drying":["\u062A\u0642\u062F\u064A\u0631 \u0627\u0644\u062A\u062C\u0641\u064A\u0641",null,"Drying forecast"],"skilld.fibre":["\u062A\u0639\u0631\u0641 \u0627\u0644\u062E\u0627\u0645\u0629 \u0628\u062F\u0642\u0629 \u0642\u0628\u0644 \u0642\u0628\u0648\u0644 \u0627\u0644\u0637\u0644\u0628.",null,"See the exact fibre before you accept a job."],"skilld.diagnosis":["\u062A\u0639\u0631\u0641 \u0646\u0648\u0639 \u0643\u0644 \u0628\u0642\u0639\u0629 \u0648\u0627\u0644\u0645\u0627\u062F\u0629 \u0627\u0644\u0623\u0646\u0633\u0628 \u0644\u0647\u0627.",null,"See each stain type and the best product for it."],"skilld.acidrinse":["\u064A\u0641\u062A\u062D \u0645\u0627\u062F\u0629 \u0627\u0644\u0634\u0637\u0641 \u0627\u0644\u062D\u0645\u0636\u064A \u0641\u064A \u0627\u0644\u0645\u062A\u062C\u0631.",null,"Unlocks the acid rinse in the store."],"skilld.haggle":["\u062A\u0631\u0649 \u0623\u0642\u0635\u0649 \u0645\u0627 \u064A\u062F\u0641\u0639\u0647 \u0627\u0644\u0632\u0628\u0648\u0646.",null,"See the customer's real ceiling."],"skilld.marketing":["\u0637\u0644\u0628 \u0625\u0636\u0627\u0641\u064A \u0643\u0644 \u064A\u0648\u0645.",null,"One extra booking every day."],"skilld.suppliers":["\u062E\u0635\u0645 \u0661\u0665\u066A \u0639\u0644\u0649 \u0627\u0644\u0645\u0648\u0627\u062F.",null,"15% off supplies."],"skilld.upkeep":["\u0627\u0644\u0645\u0627\u0643\u064A\u0646\u0629 \u062A\u0633\u062E\u0646 \u0648\u062A\u062A\u0622\u0643\u0644 \u0623\u0628\u0637\u0623.",null,"The machine heats and wears more slowly."],"skilld.drying":["\u062A\u0631\u0649 \u0633\u0627\u0639\u0627\u062A \u0627\u0644\u062A\u062C\u0641\u064A\u0641 \u0627\u0644\u0645\u062A\u0648\u0642\u0639\u0629 \u0644\u0643\u0644 \u0637\u0631\u064A\u0642\u0629.",null,"See expected drying hours for each method."],"track.household":["\u0627\u0644\u0623\u0633\u0631",null,"Households"],"track.premium":["\u0623\u0635\u062D\u0627\u0628 \u0627\u0644\u0633\u062C\u0627\u062F \u0627\u0644\u062B\u0645\u064A\u0646",null,"Premium owners"],"track.commercial":["\u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u0627\u0644\u062A\u062C\u0627\u0631\u064A\u0648\u0646",null,"Commercial clients"],"track.community":["\u0623\u0647\u0644 \u0627\u0644\u062D\u064A",null,"Neighbourhood"],"rank.0":["\u0645\u0628\u062A\u062F\u0626",null,"Beginner"],"rank.1":["\u0635\u0628\u064A",null,"Apprentice"],"rank.2":["\u063A\u0633\u0651\u0627\u0644",null,"Washer"],"rank.3":["\u0623\u0633\u0637\u0649",null,"Craftsman"],"rank.4":["\u0645\u0639\u0644\u0651\u0645",null,"Master"],"rank.5":["\u062A\u0627\u062C\u0631",null,"Merchant"],"rank.6":["\u0643\u0628\u064A\u0631 \u0627\u0644\u062A\u062C\u0627\u0631","\u0634\u064A\u062E \u0627\u0644\u0633\u0648\u0642","Market Master"],"ach.first":["\u0623\u0648\u0644 \u0633\u062C\u0627\u062F\u0629",null,"First rug"],"ach.five":["\u062A\u062D\u0641\u0629: 95 \u0641\u0623\u0643\u062B\u0631",null,"Masterpiece: 95 or more"],"ach.ten":["\u0639\u0634\u0631 \u0633\u062C\u0627\u062F\u0627\u062A",null,"Ten rugs"],"ach.shop":["\u0623\u0648\u0644 \u0645\u0642\u0631",null,"First premises"],"ach.sold":["\u0623\u0648\u0644 \u0628\u064A\u0639\u0629",null,"First sale"],"ach.master":["\u0634\u064A\u062E \u0627\u0644\u0633\u0648\u0642",null,"Market Master"],"tx.start":["\u0631\u0623\u0633 \u0627\u0644\u0645\u0627\u0644",null,"Starting capital"],"tx.job":["\u063A\u0633\u064A\u0644",null,"Job"],"tx.claim":["\u062A\u0639\u0648\u064A\u0636",null,"Claim"],"tx.fuel":["\u0648\u0642\u0648\u062F",null,"Fuel"],"tx.power":["\u0643\u0647\u0631\u0628\u0627\u0621",null,"Power"],"tx.wage":["\u0623\u062C\u0631",null,"Wage"],"tx.staffjob":["\u0634\u063A\u0644 \u0627\u0644\u0639\u0645\u0627\u0644",null,"Staff job"],"tx.rent":["\u0625\u064A\u062C\u0627\u0631",null,"Rent"],"tx.insurance":["\u062A\u0623\u0645\u064A\u0646",null,"Insurance"],"tx.sandouq":["\u0627\u0644\u0635\u0646\u062F\u0648\u0642",null,"Sandouq"],"tx.supplies":["\u0645\u0648\u0627\u062F",null,"Supplies"],"tx.equipment":["\u0645\u0639\u062F\u0627\u062A",null,"Equipment"],"tx.service":["\u0635\u064A\u0627\u0646\u0629",null,"Service"],"tx.deposit":["\u0639\u0631\u0628\u0648\u0646 \u0648\u0625\u064A\u062C\u0627\u0631",null,"Deposit + rent"],"tx.hire":["\u062A\u0648\u0638\u064A\u0641",null,"Hiring"],"tx.brand":["\u062A\u063A\u064A\u064A\u0631 \u0627\u0644\u0647\u0648\u064A\u0629",null,"Rebrand"],"tx.stock":["\u0634\u0631\u0627\u0621 \u0633\u062C\u0627\u062F",null,"Rug stock"],"tx.sale":["\u0628\u064A\u0639 \u0633\u062C\u0627\u062F\u0629",null,"Rug sale"],"tx.change":["\u0628\u0627\u0642\u064D \u0632\u0627\u0626\u062F",null,"Over-change"],"rep.staff":["\u062F\u062E\u0644 \u0627\u0644\u0639\u0645\u0627\u0644",null,"Staff income"],"rep.wages":["\u0627\u0644\u0623\u062C\u0648\u0631",null,"Wages"],"rep.rent":["\u0627\u0644\u0625\u064A\u062C\u0627\u0631",null,"Rent"],"rep.insurance":["\u0627\u0644\u062A\u0623\u0645\u064A\u0646",null,"Insurance"],"rep.sandouq":["\u0642\u0633\u0637 \u0627\u0644\u0635\u0646\u062F\u0648\u0642",null,"Sandouq share"],"rep.payout":["\u0627\u0633\u062A\u0644\u0627\u0645 \u0627\u0644\u0635\u0646\u062F\u0648\u0642",null,"Sandouq payout"],"rep.missed":["\u0644\u0645 \u062A\u062F\u0641\u0639 \u0627\u0644\u0625\u064A\u062C\u0627\u0631! \u0625\u0646 \u062A\u0643\u0631\u0631 \u0630\u0644\u0643 \u0633\u062A\u064F\u062E\u0644\u064A \u0627\u0644\u0645\u062D\u0644.",null,"Rent unpaid! Miss it again and you lose the premises."],"rep.evicted":["\u0623\u064F\u062E\u0644\u064A\u062A \u0645\u0646 \u0627\u0644\u0645\u062D\u0644 \u0648\u0639\u062F\u062A \u0644\u0644\u0632\u064A\u0627\u0631\u0627\u062A \u0627\u0644\u0645\u0646\u0632\u0644\u064A\u0629.",null,"You were evicted and are back to home visits."],"rep.quit":["\u062A\u0631\u0643 \u0623\u062D\u062F \u0627\u0644\u0639\u0645\u0627\u0644 \u0627\u0644\u0639\u0645\u0644 \u0644\u0623\u0646\u0643 \u0644\u0645 \u062A\u062F\u0641\u0639 \u0623\u062C\u0631\u0647.",null,"A worker left because you could not pay the wage."],"season.cool":["\u0634\u062A\u0627\u0621 \u062C\u0627\u0641",null,"Cool dry season"],"season.hot":["\u0635\u064A\u0641 \u062C\u0627\u0641",null,"Hot dry season"],"season.prerain":["\u062D\u0631 \u0645\u0627 \u0642\u0628\u0644 \u0627\u0644\u062E\u0631\u064A\u0641",null,"Pre-rain heat"],"season.rainy":["\u0627\u0644\u062E\u0631\u064A\u0641 (\u0645\u0648\u0633\u0645 \u0627\u0644\u0623\u0645\u0637\u0627\u0631)",null,"Rainy season"],"weather.clear":["\u0635\u062D\u0648",null,"Clear"],"weather.dust":["\u0647\u0628\u0648\u0628",null,"Dust storm"],"weather.rain":["\u0645\u0637\u0631",null,"Rain"],"weatherd.dust":["\u0627\u0644\u0647\u0628\u0648\u0628 \u064A\u0639\u064A\u062F \u0627\u0644\u063A\u0628\u0627\u0631 \u0639\u0644\u0649 \u0645\u0627 \u064A\u062C\u0641 \u0641\u064A \u0627\u0644\u062E\u0627\u0631\u062C.",null,"A dust storm puts dust back on anything drying outside."],"weatherd.rain":["\u0627\u0644\u0645\u0637\u0631 \u064A\u0645\u0646\u0639 \u0627\u0644\u0634\u0645\u0633 \u0648\u064A\u0637\u064A\u0644 \u0627\u0644\u062A\u062C\u0641\u064A\u0641.",null,"Rain rules out sun drying and slows everything."],"occ.preEid":["\u0632\u062D\u0645\u0629 \u0645\u0627 \u0642\u0628\u0644 \u0627\u0644\u0639\u064A\u062F",null,"Pre-Eid rush"],"occ.ramadan":["\u0631\u0645\u0636\u0627\u0646",null,"Ramadan"],"occ.eid":["\u0627\u0644\u0639\u064A\u062F",null,"Eid"],"occ.preAdha":["\u0642\u0628\u0644 \u0639\u064A\u062F \u0627\u0644\u0623\u0636\u062D\u0649",null,"Before Eid al-Adha"],"ev.powercut":["\u0642\u0637\u0639 \u0643\u0647\u0631\u0628\u0627\u0621 \u0627\u0644\u064A\u0648\u0645: \u0627\u0644\u0623\u062F\u0648\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u0645\u062A\u0648\u0642\u0641\u0629 \u062F\u0648\u0646 \u0645\u0648\u0644\u0651\u062F.",null,"Power cut today: electric tools are off without a generator."],"ev.watercut":["\u0642\u0637\u0639 \u0645\u0627\u0621 \u0627\u0644\u064A\u0648\u0645: \u0662\u0665 \u0644\u062A\u0631\u0627\u064B \u0641\u0642\u0637 \u0644\u0643\u0644 \u0633\u062C\u0627\u062F\u0629 \u062F\u0648\u0646 \u062E\u0632\u0627\u0646.",null,"Water cut today: only 25 L per rug without a tank."],"ev.discount":["\u0623\u0633\u0628\u0648\u0639 \u062E\u0635\u0645 \u0639\u0646\u062F \u0627\u0644\u0645\u0648\u0631\u0651\u062F: \u0627\u0644\u0645\u0648\u0627\u062F \u0623\u0631\u062E\u0635 \u0662\u0665\u066A \u0627\u0644\u064A\u0648\u0645.",null,"Supplier discount: supplies are 25% cheaper today."],"ev.referral":["\u062C\u0627\u0631 \u0645\u062F\u062D \u0634\u063A\u0644\u0643: \u0637\u0644\u0628\u0627\u062A \u0623\u0643\u062B\u0631 \u0627\u0644\u064A\u0648\u0645.",null,"A neighbour praised your work: more bookings today."],"ev.puncture":["\u0625\u0637\u0627\u0631 \u0627\u0644\u0631\u0643\u0634\u0629 \u0645\u062B\u0642\u0648\u0628: \u0627\u0644\u0645\u0634\u0627\u0648\u064A\u0631 \u062A\u0623\u062E\u0630 \u0636\u0639\u0641 \u0627\u0644\u0648\u0642\u062A.",null,"Tuk-tuk puncture: trips take twice as long."],"req.nochem":["\u0628\u0644\u0627 \u0645\u0648\u0627\u062F \u0642\u0644\u0648\u064A\u0629 \u0642\u0648\u064A\u0629",null,"No strong alkaline products"],"req.savewater":["\u0627\u0642\u062A\u0635\u062F \u0641\u064A \u0627\u0644\u0645\u0627\u0621","\u0627\u0642\u062A\u0635\u062F \u0641\u064A \u0627\u0644\u0645\u0648\u064A\u0629","Go easy on water"],"req.gentle":["\u063A\u0633\u064A\u0644 \u0631\u0641\u064A\u0642 \u0628\u0644\u0627 \u0645\u0627\u0621 \u062D\u0627\u0631",null,"Gentle wash, no hot water"],"req.stainfree":["\u0623\u0632\u0644 \u0627\u0644\u0628\u0642\u0639 \u062A\u0645\u0627\u0645\u0627\u064B",null,"Remove the stains completely"],"req.dryfast":["\u062A\u062C\u0641\u064A\u0641 \u0633\u0631\u064A\u0639",null,"Dry it fast"],"req.tidy":["\u0644\u0627 \u062A\u0631\u0634\u0651 \u0627\u0644\u0623\u0631\u0636\u064A\u0629",null,"Keep the floor dry"],"mat.polypropylene":["\u0628\u0648\u0644\u064A \u0628\u0631\u0648\u0628\u0644\u064A\u0646",null,"Polypropylene"],"mat.polyester":["\u0628\u0648\u0644\u064A\u0633\u062A\u0631",null,"Polyester"],"mat.cotton":["\u0642\u0637\u0646 \u0645\u0646\u0633\u0648\u062C",null,"Cotton flatweave"],"mat.wool":["\u0635\u0648\u0641",null,"Wool"],"mat.handwoven":["\u064A\u062F\u0648\u064A \u062A\u0642\u0644\u064A\u062F\u064A",null,"Handwoven"],"mat.shag":["\u0648\u0628\u0631 \u0637\u0648\u064A\u0644",null,"Shag pile"],"matguess.syn":["\u0635\u0646\u0627\u0639\u064A \u0639\u0644\u0649 \u0627\u0644\u0623\u063A\u0644\u0628",null,"Probably synthetic"],"matguess.nat":["\u0637\u0628\u064A\u0639\u064A \u0639\u0644\u0649 \u0627\u0644\u0623\u063A\u0644\u0628",null,"Probably natural fibre"],"stain.tea":["\u0634\u0627\u064A",null,"Tea"],"stain.grease":["\u062F\u0647\u0648\u0646",null,"Grease"],"stain.juice":["\u0639\u0635\u064A\u0631",null,"Juice"],"stain.ink":["\u062D\u0628\u0631",null,"Ink"],"stain.henna":["\u062D\u0646\u0651\u0629",null,"Henna"],"stain.protein":["\u062D\u0644\u064A\u0628 \u0648\u0637\u0639\u0627\u0645",null,"Milk / food"],"stain.old":["\u0628\u0642\u0639\u0629 \u0642\u062F\u064A\u0645\u0629",null,"Old stain"],"size.prayer":["\u0633\u062C\u0627\u062F\u0629 \u0635\u0644\u0627\u0629",null,"Prayer rug"],"size.small":["\u0635\u063A\u064A\u0631\u0629",null,"Small"],"size.runner":["\u0645\u0645\u0631",null,"Runner"],"size.medium":["\u0645\u062A\u0648\u0633\u0637\u0629",null,"Medium"],"size.large":["\u0643\u0628\u064A\u0631\u0629",null,"Large"],"size.hall":["\u0635\u0627\u0644\u0629",null,"Hall rug"],"pat.medallion":["\u0646\u0642\u0634 \u0627\u0644\u062C\u0627\u0645\u0629",null,"Medallion"],"pat.kilim":["\u0643\u0644\u064A\u0645",null,"Kilim"],"pat.geo":["\u0647\u0646\u062F\u0633\u064A \u062D\u062F\u064A\u062B",null,"Modern geometric"],"pat.prayer":["\u0645\u062D\u0631\u0627\u0628",null,"Mihrab"],"pat.stripes":["\u0645\u0642\u0644\u0651\u0645",null,"Striped"],"pat.bursh":["\u0628\u064F\u0631\u0634",null,"Bursh mat"],"pat.floral":["\u0645\u0634\u062C\u0651\u0631",null,"Floral"],"arch.budget":["\u0623\u0633\u0631\u0629 \u0645\u0642\u062A\u0635\u062F\u0629",null,"Budget household"],"arch.family":["\u0623\u0633\u0631\u0629 \u062A\u0633\u062A\u0639\u062F \u0644\u0645\u0646\u0627\u0633\u0628\u0629",null,"Family before a gathering"],"arch.professional":["\u0645\u0648\u0638\u0641 \u0645\u0634\u063A\u0648\u0644",null,"Busy professional"],"arch.repeat":["\u0632\u0628\u0648\u0646 \u062F\u0627\u0626\u0645",null,"Regular customer"],"arch.collector":["\u0645\u0642\u062A\u0646\u064A \u0633\u062C\u0627\u062F",null,"Collector"],"arch.office":["\u0645\u062F\u064A\u0631 \u0645\u0643\u062A\u0628",null,"Office manager"],"arch.hotel":["\u0645\u062F\u064A\u0631 \u0646\u064F\u0632\u0644",null,"Guesthouse manager"],"arch.mosque":["\u0644\u062C\u0646\u0629 \u0627\u0644\u0645\u0633\u062C\u062F",null,"Mosque committee"],"story.budget":["\u0633\u062C\u0627\u062F\u0629 \u063A\u0631\u0641\u0629 \u0627\u0644\u0645\u0639\u064A\u0634\u0629 \u0644\u0623\u0633\u0631\u0629 \u062A\u062D\u0633\u0628 \u0643\u0644 \u062C\u0646\u064A\u0647.",null,"The living-room rug of a family that counts every pound."],"story.family":["\u0641\u064F\u0631\u0634\u062A \u0644\u0627\u0633\u062A\u0642\u0628\u0627\u0644 \u0627\u0644\u0636\u064A\u0648\u0641.",null,"Laid out to welcome guests."],"story.professional":["\u0633\u062C\u0627\u062F\u0629 \u0634\u0642\u0629 \u062D\u062F\u064A\u062B\u0629 \u0644\u0635\u0627\u062D\u0628 \u0648\u0642\u062A\u0647 \u0636\u064A\u0642.",null,"From a modern flat whose owner has no time."],"story.repeat":["\u0632\u0628\u0648\u0646 \u064A\u0639\u0648\u062F \u0625\u0644\u064A\u0643 \u0644\u0623\u0646\u0647 \u064A\u062B\u0642 \u0628\u0634\u063A\u0644\u0643.",null,"A customer who returns because they trust your work."],"story.collector":["\u0642\u0637\u0639\u0629 \u062B\u0645\u064A\u0646\u0629 \u0645\u0646 \u0645\u062C\u0645\u0648\u0639\u0629 \u062E\u0627\u0635\u0629.",null,"A valued piece from a private collection."],"story.office":["\u0633\u062C\u0627\u062F\u0629 \u0645\u062F\u062E\u0644 \u0645\u0643\u062A\u0628 \u064A\u0645\u0631 \u0639\u0644\u064A\u0647\u0627 \u0627\u0644\u0646\u0627\u0633 \u0637\u0648\u0627\u0644 \u0627\u0644\u064A\u0648\u0645.",null,"An office entrance rug walked on all day."],"story.hotel":["\u0645\u0646 \u0628\u0647\u0648 \u0646\u064F\u0632\u0644 \u064A\u0633\u062A\u0642\u0628\u0644 \u0627\u0644\u0645\u0633\u0627\u0641\u0631\u064A\u0646.",null,"From a guesthouse lobby."],"story.mosque":["\u0645\u0646 \u0633\u062C\u0627\u062F \u0627\u0644\u0645\u0633\u062C\u062F\u060C \u063A\u064F\u0633\u0644\u062A \u0628\u0639\u0646\u0627\u064A\u0629.",null,"From the mosque, washed with care."],"dist.nakheel":["\u062D\u064A \u0627\u0644\u0646\u062E\u064A\u0644",null,"Al-Nakheel quarter"],"dist.souq":["\u0633\u0648\u0642 \u0627\u0644\u0638\u0644\u0627\u0644",null,"Shade Market"],"dist.abraj":["\u0623\u0628\u0631\u0627\u062C \u0627\u0644\u0645\u0644\u062A\u0642\u0649",null,"Confluence Towers"],"dist.wersha":["\u062D\u064A \u0627\u0644\u0648\u0631\u0634",null,"Workshop district"],"dist.daffa":["\u0636\u0641\u0629 \u0627\u0644\u0646\u0647\u0631",null,"Riverside"],"dist.atraf":["\u0627\u0644\u0623\u0637\u0631\u0627\u0641",null,"The outskirts"],"showroom.title":["\u0635\u0627\u0644\u0629 \u0644\u064E\u0645\u0652\u0639\u0629 \u0644\u0644\u0639\u0631\u0636","\u0635\u0627\u0644\u0629 \u0644\u064E\u0645\u0652\u0639\u0629","Lamaa Showroom"],"showroom.myWork":["\u0645\u0639\u0631\u0636 \u0623\u0639\u0645\u0627\u0644\u064A","\u0634\u063A\u0644\u064A","My Work"],"showroom.market":["\u0633\u0648\u0642 \u0627\u0644\u0635\u0627\u0644\u0629","\u0627\u0644\u0633\u0648\u0642","Market"],"showroom.wardrobe":["\u0627\u0644\u062E\u0632\u0627\u0646\u0629","\u0627\u0644\u062F\u0648\u0644\u0627\u0628","Wardrobe"],"showroom.community":["\u0645\u0639\u0631\u0636 \u0627\u0644\u0645\u062C\u062A\u0645\u0639","\u0634\u063A\u0644 \u0627\u0644\u0646\u0627\u0633","Community"],"showroom.before":["\u0642\u0628\u0644",null,"Before"],"showroom.after":["\u0628\u0639\u062F",null,"After"],"showroom.watch":["\u0634\u0627\u0647\u062F \u0627\u0644\u062A\u0627\u064A\u0645 \u0644\u0627\u0628\u0633","\u0634\u0648\u0641 \u0627\u0644\u063A\u0633\u064A\u0644","Watch time-lapse"],"showroom.sell":["\u0627\u0639\u0631\u0636\u0647\u0627 \u0644\u0644\u0628\u064A\u0639","\u0628\u064A\u0639\u0647\u0627","List for sale"],"showroom.sold":["\u0628\u0650\u064A\u0639\u062A","\u0627\u062A\u0628\u0627\u0639\u062A","Sold"],"showroom.golden":["\u0627\u0644\u062C\u0646\u0627\u062D \u0627\u0644\u0630\u0647\u0628\u064A","\u0627\u0644\u062C\u0646\u0627\u062D \u0627\u0644\u062F\u0647\u0628\u064A","Golden Wing"],"showroom.empty":["\u0644\u0645 \u062A\u064F\u0643\u0645\u0644 \u0623\u064A \u0633\u062C\u0627\u062F\u0629 \u0628\u0639\u062F\u060C \u0644\u0646\u0628\u062F\u0623!","\u0644\u0633\u0647 \u0645\u0627 \u063A\u0633\u0644\u062A \u0648\u0644\u0627 \u0633\u062C\u0627\u062F\u0629\u060C \u064A\u0644\u0627 \u0646\u0628\u062F\u0623!","No rugs finished yet \u2014 let's get started!"],"showroom.nomarket":["\u0627\u0634\u062A\u0631\u0650 \u0633\u062C\u0627\u062F\u0629 \u0645\u0633\u062A\u0639\u0645\u0644\u0629 \u0648\u0627\u063A\u0633\u0644\u0647\u0627 \u0644\u062A\u0639\u0631\u0636\u0647\u0627 \u0647\u0646\u0627.",null,"Buy a used rug and clean it to list it here."],"showroom.wardrobed":["\u0623\u0632\u064A\u0627\u0621 \u0648\u0623\u0644\u0648\u0627\u0646 \u0644\u0644\u0623\u062F\u0648\u0627\u062A. \u0645\u062E\u0637\u0637 \u0644\u0625\u0635\u062F\u0627\u0631 \u0642\u0627\u062F\u0645.",null,"Outfits and tool colours. Planned for a later release."],"showroom.communityd":["\u0623\u0639\u0645\u0627\u0644 \u0627\u0644\u0644\u0627\u0639\u0628\u064A\u0646 \u0627\u0644\u0622\u062E\u0631\u064A\u0646 \u0648\u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u0627\u0644\u064A\u0648\u0645\u064A\u0629. \u064A\u062D\u062A\u0627\u062C \u062D\u0641\u0638\u0627\u064B \u0633\u062D\u0627\u0628\u064A\u0627\u064B\u060C \u0645\u062E\u0637\u0637 \u0644\u0625\u0635\u062F\u0627\u0631 \u0642\u0627\u062F\u0645.",null,"Other players' work and the daily rug. Needs cloud saves; planned for a later release."],"showroom.score":["\u0627\u0644\u062F\u0631\u062C\u0629 {n}",null,"Score {n}"],"showroom.customer":["\u0627\u0644\u0632\u0628\u0648\u0646",null,"Customer"],"showroom.owned":["\u0645\u0646 \u0645\u062E\u0632\u0648\u0646\u0643",null,"From your own stock"],"tl.export":["\u062A\u0635\u062F\u064A\u0631 \u0641\u064A\u062F\u064A\u0648",null,"Export video"],"tl.recording":["\u064A\u064F\u0633\u062C\u064E\u0651\u0644 \u0627\u0644\u0641\u064A\u062F\u064A\u0648\u2026",null,"Recording\u2026"],"tl.saved":["\u062D\u064F\u0641\u0638 \u0627\u0644\u0641\u064A\u062F\u064A\u0648.",null,"Video saved."],"tl.unsupported":["\u0627\u0644\u062A\u0635\u062F\u064A\u0631 \u063A\u064A\u0631 \u0645\u062F\u0639\u0648\u0645 \u0639\u0644\u0649 \u0647\u0630\u0627 \u0627\u0644\u062C\u0647\u0627\u0632.",null,"Export is not supported on this device."]};var pd=["ar","ar-SD","en"];var dM={ar:[0,2],"ar-SD":[1,0,2],en:[2,0]},$t={ui:"ar",dlg:"ar-SD",sub:"off",digits:"latn"};function Mo(n){Object.assign($t,n),typeof document<"u"&&(document.documentElement.lang=$t.ui,document.documentElement.dir=$t.ui==="en"?"ltr":"rtl")}function fM(n,e){let t=c0[n];if(!t)return null;for(let i of dM[e])if(t[i])return t[i];return null}function pM(n,e){return e?n.replace(/\{(\w+)\}/g,(t,i)=>e[i]!==void 0?e[i]:t):n}function fd(n,e,t){let i=fM(e,n);return i===null?e:pM(i,t)}var P=(n,e)=>fd($t.ui,n,e);function ei(n,e){let t=fd($t.dlg,n,e),i=$t.sub!=="off"&&$t.sub!==$t.dlg?fd($t.sub,n,e):null;return{text:t,sub:i&&i!==t?i:null,rtl:$t.dlg!=="en"}}var mM="\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669";function Je(n,e=0){let t=Number(n).toLocaleString("en-US",{minimumFractionDigits:e,maximumFractionDigits:e});return $t.ui!=="en"&&$t.digits==="arab"&&(t=t.replace(/\d/g,i=>mM[i]).replace(/,/g,"\u066C").replace(".","\u066B")),t}var St=n=>$t.ui==="en"?`SDG ${Je(n)}`:`${Je(n)} \u062C.\u0633`;function Vc(n,e){let t="many";return $t.ui==="en"?t=n===1?"one":"many":n===1?t="one":n===2?t="two":n%100>=3&&n%100<=10&&(t="few"),P(`${e}.${t}`,{n:Je(n)})}function h0(n){let e=$t.ui==="en"?"en-GB":"ar-EG",t=$t.ui!=="en"&&$t.digits==="arab"?"arab":"latn";try{let i=new Intl.DateTimeFormat(`${e}-u-nu-${t}`,{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"}).format(n),s=new Intl.DateTimeFormat(`${$t.ui==="en"?"en":"ar-SA"}-u-ca-islamic-umalqura-nu-${t}`,{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"}).format(n);return{g:i,h:s}}catch{return{g:n.toISOString().slice(0,10),h:""}}}var Dt=null,As,md;var u0,d0,bo,So;var f0,Xc,Yc=null,$c=!0,qc=0,Wc=[220,261.6,293.7,329.6,392,440,523.3,587.3];function p0(){if(Dt||!$c)return;let n=window.AudioContext||window.webkitAudioContext;if(!n)return;Dt=new n,As=Dt.createGain(),As.gain.value=.7,As.connect(Dt.destination),md=Dt.createBuffer(1,Dt.sampleRate*2,Dt.sampleRate);let e=md.getChannelData(0);for(let s=0;s<e.length;s++)e[s]=Math.random()*2-1;let t=(s,r,a)=>{let o=Dt.createBufferSource();o.buffer=md,o.loop=!0;let l=Dt.createBiquadFilter();l.type=s,l.frequency.value=r,l.Q.value=a;let c=Dt.createGain();return c.gain.value=0,o.connect(l),l.connect(c),c.connect(As),o.start(),[l,c]};[d0,u0]=t("bandpass",1800,.8),[,f0]=t("highpass",3500,.5),bo=Dt.createOscillator(),bo.type="sawtooth",bo.frequency.value=55;let i=Dt.createBiquadFilter();i.type="lowpass",i.frequency.value=320,So=Dt.createGain(),So.gain.value=0,bo.connect(i),i.connect(So),So.connect(As),bo.start(),Xc=Dt.createGain(),Xc.gain.value=.12,Xc.connect(As)}function xd(n){$c=n,Dt&&(As.gain.value=n?.7:0)}function yd(){Dt&&Dt.state==="suspended"&&Dt.resume()}var gd=(n,e)=>{Dt&&n.gain.setTargetAtTime(e,Dt.currentTime,.06)};function wo(n,e=0,t=0){Dt&&(gd(u0,n==="scrub"||n==="motor"?.16:n==="squeegee"?.1:0),gd(So,n==="motor"?.09:0),gd(f0,n==="water"?.12:0),n&&d0.frequency.setTargetAtTime(n==="squeegee"?700+e*900:2600-e*1300-t*700,Dt.currentTime,.1))}function Kr(n=660,e=.12,t="sine",i=.18){if(!Dt||!$c)return;let s=Dt.createOscillator(),r=Dt.createGain();s.type=t,s.frequency.value=n,r.gain.setValueAtTime(i,Dt.currentTime),r.gain.exponentialRampToValueAtTime(.001,Dt.currentTime+e),s.connect(r),r.connect(As),s.start(),s.stop(Dt.currentTime+e)}var Sn={tap:()=>Kr(520,.06,"triangle",.1),coin:()=>{Kr(880,.08),setTimeout(()=>Kr(1320,.14),70)},bad:()=>Kr(160,.25,"sawtooth",.12),good:()=>[523,659,784,1046].forEach((n,e)=>setTimeout(()=>Kr(n,.22),e*110)),note:()=>Kr(300+Math.random()*80,.05,"square",.05)};function _d(n){qc=n}function m0(){if(!Dt||Yc)return;let n=0;Yc=setInterval(()=>{if(!$c||Dt.state!=="running")return;n++;let e=(t,i,s,r="sine")=>{let a=Dt.createOscillator(),o=Dt.createGain();a.type=r,a.frequency.value=t,o.gain.setValueAtTime(1e-4,Dt.currentTime),o.gain.linearRampToValueAtTime(s,Dt.currentTime+.03),o.gain.exponentialRampToValueAtTime(.001,Dt.currentTime+i),a.connect(o),o.connect(Xc),a.start(),a.stop(Dt.currentTime+i)};n%4===0&&e(Wc[0]/2,1.2,.5,"triangle"),qc>.25&&n%2===0&&e(Wc[n*3%5],.5,.25),qc>.55&&e(Wc[(n*5+2)%8],.3,.18,"triangle"),qc>.85&&n%4===2&&e(Wc[7]*2,.8,.12)},300)}function g0(){clearInterval(Yc),Yc=null}var Gt=(n,e=document)=>e.querySelector(n);function x(n,e,...t){let[i,...s]=n.split("."),[r,a]=i.split("#"),o=document.createElement(r||"div");a&&(o.id=a),s.length&&(o.className=s.join(" ")),e&&(typeof e!="object"||e instanceof Node||Array.isArray(e))&&(t.unshift(e),e=null);for(let c in e||{}){let h=e[c];h==null||h===!1||(c.startsWith("on")?o.addEventListener(c.slice(2),c==="onclick"?u=>{Sn.tap(),h(u)}:h):c==="style"&&typeof h=="object"?Object.assign(o.style,h):c in o&&c!=="list"?o[c]=h:o.setAttribute(c,h))}let l=c=>{c==null||c===!1||(Array.isArray(c)?c.forEach(l):o.append(c instanceof Node?c:String(c)))};return t.forEach(l),o}function ti(n,e={}){let t=x("div.modal-wrap"+(e.cls?"."+e.cls:""),x("div.modal",n));return e.dismiss&&t.addEventListener("click",i=>{i.target===t&&(t.remove(),e.onclose&&e.onclose())}),document.getElementById("ui").append(t),{el:t,close:()=>t.remove()}}var Zc;function sn(n,e="",t=3200){Zc=document.getElementById("toasts");let i=x("div.toast"+(e?"."+e:""),n);for(Zc.append(i);Zc.children.length>3;)Zc.firstChild.remove();setTimeout(()=>i.classList.add("out"),t-400),setTimeout(()=>i.remove(),t)}var rs=(n,e="")=>x("div.bar"+(e?"."+e:""),x("i",{style:{width:Math.round(Math.max(0,Math.min(1,n))*100)+"%"}}));var cn="var(--icon-accent, #f3c64f)",x0={beater:`<path d="M20 20 13.5 13.5"/><path d="M13.5 13.5c-1.6-2.4-5.6-1.4-6.4-4.3C6.4 6.6 9.3 3.6 11.9 4.3c2.9.8 1.9 4.8 4.3 6.4 2.4 1.6 3.8 3.9 1.7 5.2"/><path d="M11 8.3c.9-.6 2-.2 2.3.8.3 1-.6 2-1.6 1.8" stroke="${cn}"/>`,vacuum:`<path d="M19 3 9.5 15"/><rect x="3" y="15" width="11" height="4" rx="1.6"/><circle cx="5.5" cy="20.2" r="1" fill="${cn}" stroke="none"/><circle cx="11.5" cy="20.2" r="1" fill="${cn}" stroke="none"/><path d="M19 3c2 1.5 2 3 .5 4.5"/>`,bucket:`<path d="M5 8h12l-1.5 11a1.5 1.5 0 0 1-1.5 1.3H8a1.5 1.5 0 0 1-1.5-1.3Z"/><path d="M5 8a6 4.5 0 0 1 12 0" /><path d="M6.5 12h9" opacity=".55"/><path d="M19.5 10.5c1 1.4 1.5 2.4 1.5 3.2a1.5 1.5 0 0 1-3 0c0-.8.5-1.8 1.5-3.2Z" fill="${cn}" stroke="none"/>`,hose:`<path d="M3 21c3-1 3-5 6-6"/><path d="M9 15h3l1-4h6v3h-4l-1 4"/><path d="M13 11V9.5h5V11"/><path d="M20.5 7.5 22 6M20.5 10H22.5M20.5 12.5 22 14" stroke="${cn}"/>`,washer:`<path d="M4 20 8 13"/><path d="M8 13l1.5-3.5h3L11 13Z"/><path d="M11 11.5 19 4"/><path d="M19 4l1.5 4.5M19 4l3.5 2" stroke="${cn}"/><path d="M19 4l2.8 3.6" stroke="${cn}"/>`,chem:`<path d="M9 9h5v1.5l1.5 2v7.5a1 1 0 0 1-1 1H8.5a1 1 0 0 1-1-1v-7.5l1.5-2Z"/><path d="M9 9V6.5h6.5L18 8.5h-3"/><rect x="9" y="13.5" width="5" height="3.5" rx=".6" fill="${cn}" stroke="none"/><path d="M20 6.5h.01M21.5 8.5h.01M20.5 10.5h.01" stroke-width="2.4"/>`,brush:`<path d="M3 15h13.5c2.3 0 4.2-1.2 4.5-3.2H5.5A2.5 2.5 0 0 0 3 14.3Z"/><path d="M7.5 11.8c.3-2.6 1.8-4 4-4h3c1.6 0 2.6 1.4 2.6 4"/><path d="M5 15v4M8 15v4.5M11 15v4.5M14 15v4M17 15v3.2" stroke="${cn}"/>`,softbrush:`<ellipse cx="12" cy="12.5" rx="8.5" ry="3"/><path d="M6.5 10.2c1.5-4.3 9.5-4.3 11 0"/><path d="M5 15.5v3.5M8 15.8v3.7M11 16v3.7M14 16v3.7M17 15.7v3.5M19.5 15v3" stroke="${cn}"/>`,rotary:`<path d="M13 14 19 3"/><path d="M17 3h4"/><path d="M8.5 9.5h5v4h-5Z"/><ellipse cx="11" cy="17" rx="8" ry="2.6"/><path d="M3 17v1.2c0 1.5 3.6 2.7 8 2.7s8-1.2 8-2.7V17" stroke="${cn}"/>`,squeegee:`<path d="M18 3 12 15"/><path d="M4 15.5h16"/><path d="M5 18h14" stroke="${cn}" stroke-width="2.2"/><path d="M6 21.5h.01M10 21.5h.01M14 21.5h.01M18 21.5h.01" stroke-width="2.4" opacity=".8"/>`,wetvac:`<path d="M19 3 9.5 15"/><rect x="3" y="15" width="12" height="4.2" rx="1.4"/><rect x="5.5" y="16.2" width="6" height="1.8" rx=".6" fill="${cn}" stroke="none"/><path d="M17.5 12.5c.8 1.1 1.2 1.9 1.2 2.5a1.2 1.2 0 0 1-2.4 0c0-.6.4-1.4 1.2-2.5Z"/>`,comb:`<path d="M18 3 12 13"/><rect x="3.5" y="13" width="17" height="3" rx="1.2"/><path d="M5 16v4M7.5 16v4M10 16v4M12.5 16v4M15 16v4M17.5 16v4M20 16v3.5" stroke="${cn}"/>`,dirt:`<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5.5 5.5"/><path d="M8 9.5h.01M11.5 8h.01M10 12.5h.01M13 11.5h.01" stroke="${cn}" stroke-width="2.4"/>`,wet:`<path d="M12 3.5c3.2 4.4 5.5 7.6 5.5 10.6a5.5 5.5 0 0 1-11 0c0-3 2.3-6.2 5.5-10.6Z"/><path d="M9.3 14.5a2.8 2.8 0 0 0 2.7 2.7" stroke="${cn}"/>`,soap:`<circle cx="9" cy="14" r="5"/><circle cx="16.5" cy="8.5" r="3.2"/><circle cx="18" cy="16.5" r="1.8"/><path d="M6.8 12.2a2.6 2.6 0 0 1 2.2-1.1" stroke="${cn}"/>`,camera:`<path d="M3 8.5a2 2 0 0 1 2-2h2l1.5-2h7L17 6.5h2a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><circle cx="12" cy="13" r="3.6"/><path d="M17.5 9.5h.01" stroke="${cn}" stroke-width="2.4"/>`,coach:`<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.6.5.9 1.2.9 2V16h5.4v-.2c0-.8.3-1.5.9-2A6 6 0 0 0 12 3Z"/><path d="M12 6.5a3 3 0 0 1 3 3" stroke="${cn}"/>`,orders:`<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 3h6v3H9Z" fill="${cn}" stroke="none"/><path d="M8.5 11h7M8.5 14.5h7M8.5 18h4"/>`,shop:`<path d="M3 4h2.5l2.2 10.5h10.5L20.5 7H7"/><circle cx="9.5" cy="19" r="1.5"/><circle cx="16.5" cy="19" r="1.5"/><path d="M10 10.5h8" stroke="${cn}"/>`,market:`<path d="M4 7.5C4 5.6 5.6 4 7.5 4H20v12H7.5A3.5 3.5 0 0 0 4 19.5Z"/><circle cx="7.5" cy="19.5" r="3.5" fill="${cn}" stroke="none" opacity=".9"/><circle cx="7.5" cy="19.5" r="1.2"/><path d="M9 8h8M9 11h8"/>`,business:`<path d="M4 10v10h16V10"/><path d="M3 10 5 4h14l2 6c0 1.4-1.2 2.4-2.5 2.4S16 11.4 16 10c0 1.4-1.2 2.4-2.5 2.4S11 11.4 11 10c0 1.4-1.2 2.4-2.5 2.4S6 11.4 6 10c0 1.4-1.2 2.4-2.5 2.4"/><path d="M10 20v-5h4v5" stroke="${cn}"/>`};function vi(n,e="ic"){let t=document.createElement("span");return t.className=e,t.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${x0[n]||x0.brush}</svg>`,t}var jr=1/30,gM={dry:"beater",spray:"bucket",chem:"chem",brush:"brush",rotary:"rotary",extract:"squeegee",groom:"comb"};function Md(n,e,t){if(t){let i=e.last?t[0]-e.last[0]:0,s=e.last?t[1]-e.last[1]:0;Uo(n,e.tools[e.slot],t[0],t[1],jr,{pressure:e.set.pressure,temp:e.set.temp,chem:e.set.chem,fast:e.set.fast,dx:i,dy:s}),e.last=t}else e.last=null;Fo(n,jr)}function xM(n){let e={};for(let t of Ro){let i=null;for(let s in kn)kn[s].slot===t&&n.tools[s]&&(!i||kn[s].tier>kn[i].tier)&&(i=s);i&&(e[t]={...kn[i],id:i},i==="rotary"&&n.machine.cond<.3&&(e[t].power*=.65))}return e}var $=null,bd=()=>$;function ea(n){let e=Z.state,t=lh(e),i=fa(n.spec),s=xM(e);$={job:n,rug:i,e:t,c:{tools:s,slot:"dry",set:{pressure:.6,temp:0,chem:"shampoo",fast:!1},last:null},rec:{tools:s,ev:[],dry:null},heat:0,locked:!1,acc:0,down:!1,pt:null,prev:null,paused:!1,hudT:0,warnT:{},lastM:Wi(i),overlay:0,used:{machine:!1,electric:!1},waterCap:t.water?1/0:25,coach:e.stats.jobs<3||Z.settings.coach},Qr("slot","dry"),Z.scene.setEnv(n.own||e.premises!=="home"?"shop":"yard",{brand:e.brand,lang:$t.ui==="en"?"en":"ar"}),Z.scene.setLight(Math.min(19,e.hour),t.weather,e.premises!=="home"),Z.scene.hud={top:118,bottom:214},Z.scene.setView("work"),Z.scene.setRug(i,ci(n.spec)),Z.scene.render(0),$.before=Z.scene.snapshot(256),Z.mode="clean",_M(),M0($.c.set.chem),m0(),_d(0),t.power||sn(P("warn.nopower"),"warn",5e3),t.water||sn(P("warn.nowater",{n:Je(25)}),"warn",5e3),t.weather==="dust"&&e.premises==="home"&&sn(P("warn.haboob"),"warn",5e3)}function Qr(n,e){$.rec.ev.push({[n]:e})}function yM(n){let e=$.rec.ev;n?e.push([Math.round(n[0]*100),Math.round(n[1]*100)]):typeof e[e.length-1]=="number"?e[e.length-1]++:e.push(1)}function v0(n,e){if(!e.drain.length)return;let{w:t,h:i}=e.spec;for(let[s,r,a,o]of e.drain)n.addPuddle(s-t/2,r-i/2,a,o),Math.random()<.3&&n.emit(s-t/2,r-i/2,"drip",1);e.drain.length=0}function _M(){let n=Gt("#ui");n.replaceChildren();let e=$.job,t=x("div.hud-top",x("div.hud-row",x("div.stat",x("small",P("hud.cleanliness")),x("b#h-clean","0%"),rs(0,"clean")),x("div.stat",x("small",P("hud.time")),x("b#h-time","0:00")),x("div.stat",x("small",P("hud.water")),x("b#h-water","0")),x("button.icon-btn",{onclick:SM,title:P("hud.help")},"?"),x("button.icon-btn.go",{onclick:AM},"\u2713")),x("div.chips",e.requests.map(r=>x("span.chip","\u{1F4CC} "+P("req."+r))),e.rush?x("span.chip.hot","\u23F1 "+P("job.rush")):null,x("span.chip",Z.matLabel(e))),x("div#coach.coach",{style:{display:$.coach?"":"none"}})),i=x("div.hud-side",x("button.icon-btn",{id:"ov-dirt",onclick:()=>vd($.overlay===1?0:1),title:P("hud.dirtview")},vi("dirt")),Fn(Z.state,"meter")?x("button.icon-btn",{id:"ov-wet",onclick:()=>vd($.overlay===2?0:2),title:P("hud.wetview")},vi("wet")):null,Fn(Z.state,"meter")?x("button.icon-btn",{id:"ov-soap",onclick:()=>vd($.overlay===3?0:3),title:P("hud.soapview")},vi("soap")):null,x("button.icon-btn",{onclick:()=>{Z.scene.setView(Z.scene.view==="top"?"work":"top")},title:P("hud.camera")},vi("camera")),x("button.icon-btn",{onclick:()=>{$.coach=!$.coach,Z.settings.coach=$.coach,Z.saveSettings(),Gt("#coach").style.display=$.coach?"":"none"},title:P("hud.coach")},vi("coach"))),s=x("div.hud-bottom",x("div#tool-opts.tool-opts"),x("div.toolbar",Ro.map(r=>{let a=$.c.tools[r];return x("button.tool"+(a?"":".locked"),{id:"tool-"+r,onclick:()=>a?Jc(r):sn(P("tool.locked",{name:P("slot."+r)}))},vi(a?a.id:gM[r],"ti"),x("span.tn",a?P("tool."+a.id):P("slot."+r)))})));n.append(t,i,s,x("div#toasts.toasts")),Jc("dry"),w0(!0)}function vd(n){$.overlay=n,Z.scene.setOverlay(n);for(let[e,t]of[["ov-dirt",1],["ov-wet",2],["ov-soap",3]]){let i=Gt("#"+e);i&&i.classList.toggle("on",n===t)}}function Jc(n){$.c.slot=n,Qr("slot",n);for(let r of Ro)Gt("#tool-"+r).classList.toggle("on",r===n);let e=Gt("#tool-opts");e.replaceChildren();let t=$.c.tools[n],i=$.c.set,s=(r,a,o,l)=>x("div.seg",x("small",r),a.map(([c,h])=>x("button"+(c===o?".on":""),{onclick:()=>{l(c),Jc(n)}},h)));(t.kind==="agitate"||t.kind==="extract")&&e.append(s(P("opt.pressure"),[[.3,P("opt.light")],[.6,P("opt.medium")],[1,P("opt.hard")]],i.pressure,r=>{i.pressure=r,Qr("pressure",r)})),t.machine&&(e.append(s(P("opt.speed"),[[!1,P("opt.slow")],[!0,P("opt.fast")]],i.fast,r=>{i.fast=r,Qr("fast",r)})),e.append(x("div.seg",x("small",P("opt.heat")),x("div#h-heat",rs($.heat,"heat"))))),t.kind==="spray"&&e.append(s(P("opt.temp"),[[0,"\u2744 "+P("opt.cold")],[1,P("opt.warm")],[2,"\u{1F525} "+P("opt.hot")]],i.temp,r=>{i.temp=r,Qr("temp",r),r===2&&bM()})),t.kind==="chem"&&e.append(x("div.chems",ni.filter(r=>Us(Z.state,r)).map(r=>{let a=Math.max(0,(Z.state.stock[r]||0)-($.rug.stats.chemMl[r]||0));return x("button.chem"+(r===i.chem?".on":"")+(a<=0?".empty":""),{onclick:()=>MM(r)},x("b",P("chem."+r)),x("small",`pH ${Je(yn[r].ph,yn[r].ph%1?1:0)} \u2022 ${Je(Math.round(a))} ${P("unit.ml")}`))}))),(t.kind==="dry"||t.kind==="groom")&&e.append(x("div.hint",P("hint."+t.kind))),t.kind==="extract"&&t.push&&e.append(x("div.hint",P("hint.squeegee")))}var vM={shampoo:"#3aa0ff",alkaline:"#ff8a1f",enzyme:"#3fbf5f",solvent:"#9b5de5",oxy:"#e9eef2",acid:"#f2d33b"};function M0(n){Z.scene.setToolVariant("chem",{color:vM[n]||"#3aa0ff",name:P("chem."+n),ph:"pH "+Je(yn[n].ph,yn[n].ph%1?1:0)})}function MM(n){let e=Rh($.rug,n);if(e){Sn.bad(),ti([x("h3","\u26A0\uFE0F "+P("safety.title")),x("p",P("safety.mix",{a:P("chem."+n),b:P("chem."+e)})),x("button.btn",{onclick:t=>t.target.closest(".modal-wrap").remove()},P("ok"))]);return}$.c.set.chem=n,Qr("chem",n),M0(n),Jc("chem")}function bM(){let n=new Set($.job.spec.stains.map(e=>e.type));(n.has("protein")||n.has("henna"))&&(zn(Z.state,"diagnosis")||$.job.inspected)?sn(P("warn.heatset"),"warn",5e3):$.rug.mat.shrink>.4&&sn(P("warn.shrink"),"warn",5e3)}function SM(){$.paused=!0;let n=ti([x("h3",P("help.title")),x("ol.steps",[1,2,3,4,5,6,7].map(e=>x("li",P("help.s"+e)))),x("p.muted",P("help.note")),x("button.btn",{onclick:()=>{n.close(),$.paused=!1}},P("ok"))])}function b0(n,e,t){if(!$||Z.mode!=="clean"||$.paused)return;if(n==="up"){$.down=!1;return}let i=Z.scene.pick(e,t);i&&($.pt=i,n==="down"&&($.down=!0))}function wM(){let n=$.c.tools[$.c.slot],e=$.rug.stats,t=(i,s)=>($.warnT[i]>$.rug.time||($.warnT[i]=$.rug.time+6,sn(P("warn."+i,s),"warn"),Sn.bad()),!1);if(n.electric&&!$.e.power)return t("nopower");if(n.machine&&$.locked)return t("overheat");if(n.kind==="spray"&&e.waterL>=$.waterCap)return t("nowater",{n:Je(25)});if(n.kind==="chem"){let i=$.c.set.chem;if((Z.state.stock[i]||0)-(e.chemMl[i]||0)<=0)return t("nostock",{name:P("chem."+i)});if(Rh($.rug,i))return t("mix")}return!0}function S0(n){if(!$)return;let e=Z.scene,t=$.c.tools[$.c.slot];if(!$.paused&&Z.mode==="clean"){for($.acc+=Math.min(n,.1);$.acc>=jr;){$.acc-=jr;let i=null;if($.down&&$.pt&&wM()){let{w:s,h:r}=$.rug.spec,a=t.radius;$.pt.mx>-a&&$.pt.my>-a&&$.pt.mx<s+a&&$.pt.my<r+a&&(i=[Math.round($.pt.mx*100)/100,Math.round($.pt.my*100)/100])}i&&t.machine?($.heat=Math.min(1,$.heat+jr/(zn(Z.state,"upkeep")?70:42)),$.heat>=1&&($.locked=!0),$.used.machine=!0):($.heat=Math.max(0,$.heat-jr/22),$.locked&&$.heat<.45&&($.locked=!1)),i&&t.electric&&($.used.electric=!0),Md($.rug,$.c,i),yM(i),$.active=!!i}v0(e,$.rug),e.updateMasks()}if($.pt&&Z.mode==="clean"){let i=$.prev||$.pt,s=$.down&&$.active;if(e.setTool(t.id,$.pt.x,$.pt.z,s,$.pt.x-i.x,$.pt.z-i.z,s?$.c.set.fast?.9:.55:0,$.c.set.pressure),s){let r=t.kind,a=EM($.pt.mx,$.pt.my),o=a<0?0:Math.min(1,$.rug.wet[a]),l=a<0?0:$.rug.foam[a];if(r==="spray"?(e.emit($.pt.x,$.pt.z,"water",4),a<0&&e.addPuddle($.pt.x,$.pt.z,.004,0)):r==="chem"?e.emit($.pt.x,$.pt.z,"chem",2):r==="dry"&&a>=0&&$.rug.dust[a]>.05?e.emit($.pt.x,$.pt.z,"dust",2):r==="agitate"&&l>.3&&(t.machine||Math.random()<.5)&&e.emit($.pt.x+(Math.random()-.5)*t.radius,$.pt.z+(Math.random()-.5)*t.radius,"foam",1),wo(r==="spray"||r==="chem"?"water":t.machine?"motor":r==="extract"?"squeegee":"scrub",o,l),r==="agitate"&&o<.15&&a>=0&&$.rug.soil[a]+$.rug.stain[a]>.2&&rr("dry"),t.machine&&Z.settings.haptics!==!1&&window.AndroidBridge&&Math.random()<.1)try{window.AndroidBridge.vibrate(15)}catch{}}else wo(null);$.prev=$.pt}else wo(null);$.hudT-=n,$.hudT<=0&&Z.mode==="clean"&&($.hudT=.3,w0())}function EM(n,e){let t=Math.floor(n*pi),i=Math.floor(e*pi);return t<0||i<0||t>=$.rug.W||i>=$.rug.H?-1:i*$.rug.W+t}function rr(n,e=4200){$.warnT[n]>$.rug.time||($.warnT[n]=$.rug.time+9,sn(P("warn."+n),"warn",e))}function w0(n){let e=Wi($.rug),t=$.lastM,i=Ih($.rug);Gt("#h-clean").textContent=Je(Math.round(i*100))+"%",Gt(".bar.clean i").style.width=i*100+"%";let s=Math.floor($.rug.time);Gt("#h-time").textContent=`${Je(Math.floor(s/60))}:${String(s%60).padStart(2,"0")}`,Gt("#h-time").classList.toggle("late",$.rug.time>$.job.par),Gt("#h-water").textContent=Je(Math.round($.rug.stats.waterL))+" "+P("unit.l");let r=Gt("#h-heat i");r&&(r.style.width=$.heat*100+"%",r.parentElement.classList.toggle("hot",$.locked)),_d(i),n||(e.stress-t.stress>8e-4&&rr("stress"),e.bleed>.004&&e.bleed-t.bleed>4e-4&&rr("bleed",6e3),e.wet>1.05&&rr("overwet"),e.soap>.7&&rr("chem"),t.dust-e.dust>.01&&e.soil>t.soil+.005&&rr("mud",6e3),$.heat>.82&&!$.locked&&rr("heat")),$.lastM=e,$.coach&&(Gt("#coach").textContent="\u{1F473}\u{1F3FE}\u200D\u2642\uFE0F "+ei("coach."+TM(e)).text)}function TM(n){let e=$.rug.stats;return n.dust>.06&&n.wet<.1?"dust":n.dirt>$.rug.initial.dirt*.25||n.stain>$.rug.initial.stain*.3?n.wet<.35?"wet":n.soap<.18&&n.soil+n.stain>.05?n.stain>.03&&n.soil<.08?"spot":"soap":"scrub":n.slurry>.03||n.soap>.06?e.waterL<1?"wet":"rinse":n.wet>.45?"extract":n.nap<.6?"groom":"done"}function AM(){$.paused=!0,wo(null);let n=Z.state,e=$.e,t=Wi($.rug),i=Ih($.rug),s=n.premises==="home"&&!$.job.own,r=[];e.weather!=="rain"&&n.hour<17.5&&r.push("sun"),r.push("shade"),Fn(n,"fans")&&e.power&&r.push("fans"),gt.premises[n.premises].racks&&r.push("rack");let a=(c,h,u)=>c<h?"good":c<u?"mid":"bad",o=(c,h,u)=>x("div.check."+h,x("span",c),x("b",u)),l=ti([x("h3",P("finish.title")),o(P("finish.clean"),a(1-i,.08,.25),Je(Math.round(i*100))+"%"),o(P("finish.wet"),a(t.wet,.4,.75),P("lvl."+a(t.wet,.4,.75))),o(P("finish.residue"),a(t.soap+t.slurry,.05,.15),P("lvl."+a(t.soap+t.slurry,.05,.15))),o(P("finish.edges"),a(t.edgeDirt-t.dirt,.04,.12),P("lvl."+a(t.edgeDirt-t.dirt,.04,.12))),x("p.muted",P("finish.pick")),x("div.methods",r.map(c=>{let h=Ch($.rug,{method:c,temp:e.temp,humid:e.humid});return x("button.method",{onclick:()=>{l.close(),RM(c,h)}},x("b",P("dry."+c)),x("small",zn(n,"drying")?P("dry.forecast",{n:Je(h,1)}):P("dryd."+c)),$.job.own?null:x("small"+(h>$.job.deadline?".bad":""),zn(n,"drying")&&h>$.job.deadline?P("dry.late"):""))})),x("button.btn.ghost",{onclick:()=>{l.close(),$.paused=!1}},P("finish.back"))])}function RM(n,e){let t=Z.state,i=$.e,s=Z.scene;Z.mode="drying",Gt("#ui").replaceChildren(x("div.banner",x("b",P("dry.running")),x("span",P("dry."+n))),x("div#toasts.toasts")),s.setTool(null),s.setOverlay(0),s.setView("top");let r=Wi($.rug),a=24,o=t.premises==="home"&&!$.job.own&&n!=="fans",l={method:n,temp:i.temp,humid:i.humid,hours:e,dust:o&&i.weather==="dust"?.3:0};$.rec.dry=l;let c=0,h=setInterval(()=>{Ph($.rug,l,c,a),s.updateMasks(),c++,c>=a&&(clearInterval(h),setTimeout(()=>CM(r,e,n),500))},120)}function CM(n,e,t){let i=Z.state,s=$.job,r=Z.scene,a=!s.own&&e>s.deadline,o=Hd($.rug,n,{par:s.par,requests:s.requests,waterBudget:s.waterBudget,late:a});r.render(0);let l=r.snapshot(256);g0(),(o.total>=70?Sn.good:Sn.bad)();let c=dh(i,s,o,$.rug.time,e,{chemMl:$.rug.stats.chemMl,waterL:$.rug.stats.waterL,machine:$.used.machine,electric:$.used.electric}),h=Z.addGallery(s,o,$.rug,$.before,l,$.rec,a);Z.mode="result";let u=[];n.wet>.6&&$.rug.initial.deep>.1&&u.push("wick"),n.slurry>.04&&u.push("redeposit"),n.soap>.08&&u.push("residue"),o.m.bleed>.01&&u.push("bleed"),o.m.stress>.02&&u.push("stress"),o.m.shrink>.03&&u.push("shrink"),o.m.fade>.05&&u.push("fade"),a&&u.push("late"),$.rec.dry.dust&&u.push("haboob"),o.stainLeft>.3&&u.push("stains");let f=[["clean",30],["safety",20],["coverage",15],["moisture",10],["time",10],["instr",10],["site",5]],p=s.own?null:ei("dlg."+(o.damaged?"damaged":o.total>=85?"happy":o.total>=70?"ok":o.total>=55?"unhappy":"angry"));Gt("#ui").replaceChildren(x("div.panel.result",x("div.score",x("div.ring",{style:{"--p":o.total}},x("b",Je(o.total))),x("div",x("div.stars","\u2605".repeat(o.stars)+"\u2606".repeat(5-o.stars)),x("h2",P("band."+o.stars)))),Sd($.before,l,s.spec),x("div.cats",f.map(([d,v])=>x("div.cat",x("span",P("sc."+d)),rs(o[d]/v,o[d]/v>.75?"good":o[d]/v>.45?"mid":"bad"),x("b",`${Je(o[d],1)}/${Je(v)}`)))),o.failed.length?x("div.notes",o.failed.map(d=>x("div.note.bad","\u2717 "+P("req."+d)))):null,u.length?x("div.notes",u.map(d=>x("div.note","\u2022 "+P("why."+d)))):null,p?Rs(s,p):x("p.muted",P("result.own")),c.leveled?x("div.note.good","\u2B06 "+P("result.level",{n:Je(i.level)})):null,h?x("div.note.good","\u{1F5BC} "+P("result.gallery")):null,x("button.btn",{onclick:()=>s.own?wd(c):PM(c,o)},s.own?P("continue"):c.pay+c.tip>0?P("result.collect"):P("continue"))),x("div#toasts.toasts"))}function Rs(n,e){let t=($t.ui==="en"?os[n.g+"En"]:os[n.g])[n.name];return x("div.speech",x("span.av",n.g==="m"?"\u{1F473}\u{1F3FE}\u200D\u2642\uFE0F":"\u{1F9D5}\u{1F3FE}"),x("div",x("small",t),x("p",{dir:e.rtl?"rtl":"ltr"},e.text),e.sub?x("p.sub",e.sub):null))}function Sd(n,e,t){let i=x("div.ba",{style:{aspectRatio:`${t.w} / ${t.h}`}},x("img",{src:e,draggable:!1}),x("img.ba-top",{src:n,draggable:!1}),x("div.ba-knob"),x("span.ba-l",P("showroom.before")),x("span.ba-r",P("showroom.after"))),s=r=>{let a=i.getBoundingClientRect();i.style.setProperty("--f",Math.max(0,Math.min(1,(r.clientX-a.left)/a.width))*100+"%"),r.preventDefault()};return i.addEventListener("pointerdown",r=>{i.setPointerCapture(r.pointerId),s(r),i.onpointermove=s}),i.addEventListener("pointerup",()=>{i.onpointermove=null}),i}function y0(n){let e=[];for(let t of gt.notes)for(;n>=t;)e.push(t),n-=t;return e}function PM(n,e){let t=Z.state,i=$.job,s=n.pay+n.tip;if(s<=0)return da(t,i,n),wd(n);let r=i.id*2654435761>>>0,a=r%3===0?s:Math.ceil(s/(r%2?1e4:5e3))*(r%2?1e4:5e3),o=a-s,l=[],c=u=>Je(u),h=()=>{let u=l.reduce((f,p)=>f+p,0);Gt("#ui").replaceChildren(x("div.panel.pay",x("h2",P("pay.title")),Rs(i,ei(n.tip?"dlg.tip":"dlg.pay")),x("div.due",x("span",P("pay.due")),x("b",St(s)),n.tip?x("small",P("pay.tip",{n:St(n.tip)})):null),x("small.muted",P("pay.handed",{n:St(a)})),x("div.notes-row",y0(a).map(f=>Bc(f,c))),o>0?[x("div.due",x("span",P("cash.change")),x("b",St(o)),x("small",P("pay.given",{n:St(u)}))),x("div.notes-row.given",l.map((f,p)=>{let d=Bc(f,c);return d.onclick=()=>{l.splice(p,1),h()},d})),x("small.muted",P("pay.drawer")),x("div.notes-row.drawer",gt.notes.slice().reverse().map(f=>{let p=Bc(f,c);return p.onclick=()=>{Sn.note(),l.push(f),h()},p})),x("div.row",x("button.btn.ghost",{onclick:()=>{l=y0(o),h()}},P("pay.auto")),x("button.btn",{onclick:()=>{if(u<o){Sn.bad(),sn(ei("dlg.shortchange").text,"warn");return}da(t,i,n),u>o?(hn(t,"change",-Math.min(t.cash,u-o),"#"+i.id),sn(P("pay.over",{n:St(u-o)}),"warn",4500)):l.length&&(t.rep.community+=.1),_0(n,a,o)}},P("pay.confirm")))]:x("button.btn",{onclick:()=>{da(t,i,n),_0(n,a,0)}},P("pay.take"))),x("div#toasts.toasts"))};h()}function _0(n,e,t){let i=Z.state,s=$.job;Sn.coin();let r=Vi(i.day),a=$t.ui==="en"?"en":"ar";Gt("#ui").replaceChildren(x("div.panel.pay",x("div.receipt",x("img",{src:Ts(i.brand,128,a).toDataURL(),alt:""}),x("div.rl",x("span",P("rc.no")),x("b","#"+Je(s.id))),x("div.rl",x("span",P("rc.service")),x("b",P("rc.wash",{size:P("size."+s.spec.sizeKey)}))),x("div.rl",x("span",P("rc.date")),x("b",Z.dateLabel(r))),x("div.rl",x("span",P("rc.total")),x("b",St(n.pay))),n.tip?x("div.rl",x("span",P("rc.tip")),x("b",St(n.tip))):null,x("div.rl",x("span",P("rc.paid")),x("b",St(e))),x("div.rl",x("span",P("cash.change")),x("b",St(t))),n.claim?x("div.rl.bad",x("span",P("rc.claim")),x("b","\u2212"+St(n.claim))):null,x("small",P("rc.thanks"))),x("button.btn",{onclick:()=>wd(n)},P("continue"))),x("div#toasts.toasts"))}function wd(n){let e=Z.state,t=$.job,i=$.rec,s=t.spec;$=null,Z.scene.setTool(null),Z.saveGame(),Z.checkAchievements(),Z.showHub("orders"),n.claim&&sn(P("claim.note",{n:St(n.claim)}),"warn",6e3),Z.lastReplay={spec:s,rec:i}}var He=null;function Ed(n,e,t){let i=Z.scene,s=Z.state,r=e.ev.reduce((l,c)=>l+(typeof c=="number"?c:Array.isArray(c)?1:0),0);He={spec:n,rec:e,i:0,idle:0,total:r,done:0,c:null,rug:null,speed:Math.max(4,Math.ceil(r/1080)),mul:1,dryK:-1,recorder:null,onClose:t},document.body.classList.add("tl"),Z.mode="timelapse",i.setEnv("shop",{brand:s&&s.brand||Ds,lang:$t.ui==="en"?"en":"ar"}),i.setLight(11,"clear",!0),i.hud={top:0,bottom:0};let a=()=>{He.rug=fa(n),He.c={tools:e.tools,slot:"dry",set:{pressure:.6,temp:0,chem:"shampoo",fast:!1},last:null},He.i=0,He.idle=0,He.done=0,He.dryK=-1,He.hold=0,i.setView("top"),i.setRug(He.rug,ci(n)),i.resize()};He.restart=a,a(),i.setMark(Ts(s&&s.brand||Ds,128,$t.ui==="en"?"en":"ar"));let o=!!(window.MediaRecorder&&i.renderer.domElement.captureStream);Gt("#ui").replaceChildren(x("div.tl-ui",x("div.tl-bar",rs(0,"clean")),x("div.tl-ctl",x("button.btn.ghost",{onclick:()=>{He.mul=He.mul===1?2:He.mul===2?.5:1,Gt("#tl-speed").textContent="\xD7"+Je(He.mul,He.mul<1?1:0)},id:"tl-speed"},"\xD71"),x("button.btn.ghost",{onclick:a},"\u21BA"),o?x("button.btn",{id:"tl-rec",onclick:IM},"\u2B07 "+P("tl.export")):null,x("button.btn.ghost",{onclick:Td},"\u2715"))),x("div#toasts.toasts"))}function E0(){if(!He)return;let n=Z.scene,e=He.rec.ev,t=Math.max(1,Math.round(He.speed*He.mul));for(;t-- >0&&He.i<e.length;){let s=e[He.i];if(typeof s=="number")Md(He.rug,He.c,null),He.done++,++He.idle>=s&&(He.idle=0,He.i++);else if(Array.isArray(s)){let r=[s[0]/100,s[1]/100];Md(He.rug,He.c,r),He.done++,He.i++,He.pt=r}else{let r=Object.keys(s)[0];r==="slot"?He.c.slot=s[r]:He.c.set[r]=s[r],He.i++}}if(He.i>=e.length)He.rec.dry&&He.dryK<24?(He.dryK>=0&&He.hold++%4===0&&Ph(He.rug,He.rec.dry,He.dryK,24),(He.hold%4===1||He.dryK<0)&&He.dryK++,n.setTool(null)):He.recorder&&He.hold++>150&&T0();else if(He.pt){let s=He.spec.w,r=He.spec.h;n.setTool(He.c.tools[He.c.slot].id,He.pt[0]-s/2,He.pt[1]-r/2,!0,0,0,.8,He.c.set.pressure)}v0(n,He.rug),n.updateMasks();let i=Gt(".tl-bar i");i&&(i.style.width=Math.min(100,He.done/Math.max(1,He.total)*100)+"%")}function IM(){let n=Z.scene.renderer.domElement;try{let e=["video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm","video/mp4"].find(r=>MediaRecorder.isTypeSupported(r)),t=n.captureStream(30),i=[],s=new MediaRecorder(t,{mimeType:e,videoBitsPerSecond:4e6});s.ondataavailable=r=>{r.data.size&&i.push(r.data)},s.onstop=()=>Z.download(new Blob(i,{type:e.split(";")[0]}),`rug-empire-timelapse.${e.includes("mp4")?"mp4":"webm"}`),He.recorder=s,He.restart(),s.start(),Gt("#tl-rec").disabled=!0,sn(P("tl.recording"))}catch{sn(P("tl.unsupported"),"warn")}}function T0(){let n=He.recorder;He.recorder=null;try{n.stop()}catch{}let e=Gt("#tl-rec");e&&(e.disabled=!1),sn(P("tl.saved"))}function Td(){if(!He)return;He.recorder&&T0();let n=He.onClose;He=null,Z.scene.setMark(null),document.body.classList.remove("tl"),Z.scene.setTool(null),Z.scene.resize(),n&&n()}var C0="rugempire.settings",A0="rugempire.gallery",Kc="rugempire.replay.",Cs={get(n){try{return localStorage.getItem(n)}catch{return null}},set(n,e){try{return localStorage.setItem(n,e),!0}catch{return!1}},del(n){try{localStorage.removeItem(n)}catch{}}},LM=["first","five","ten","shop","sold","master"],Z={state:null,scene:null,mode:"menu",tab:"orders",lastReplay:null,settings:{ui:"ar",dlg:"ar-SD",sub:"off",digits:"latn",sound:!0,quality:1,coach:!0,first:!0},saveSettings(){Cs.set(C0,JSON.stringify(Z.settings))},saveGame(){Z.state&&wh(Z.state,localStorage)},dateLabel(n){let e=h0(n);return e.h?`${e.g} \u2022 ${e.h}`:e.g},matLabel(n){return n.inspected||zn(Z.state,"fibre")||Fn(Z.state,"loupe")?P("mat."+n.spec.material):P(ki[n.spec.material].delicate||n.spec.material==="cotton"?"matguess.nat":"matguess.syn")},gallery(){try{return JSON.parse(Cs.get(A0)||"[]")}catch{return[]}},setGallery(n){for(;!Cs.set(A0,JSON.stringify(n))&&n.length>1;)n.splice(n.findIndex(e=>e.score.stars<5)>=0?n.findIndex(e=>e.score.stars<5):0,1)},addGallery(n,e,t,i,s,r,a){if(e.stars<3)return null;let o=Z.state,l=Vi(o.day),c=Z.gallery(),h={id:"r"+Date.now().toString(36),seed:n.spec.seed,spec:n.spec,pattern:n.spec.pattern,material:n.spec.material,sizeCm:{w:Math.round(n.spec.w*100),h:Math.round(n.spec.h*100)},ownership:n.own?"owned":"customer",rugId:n.rugId||null,before:i,after:s,score:{total:e.total,stars:e.stars,clean:e.clean,safety:e.safety,coverage:e.coverage,time:e.time,resources:e.moisture,instr:e.instr,site:e.site},stats:{minutes:Math.round(t.time/6)/10,waterL:Math.round(t.stats.waterL),late:a},customer:n.own?null:{g:n.g,name:n.name,arch:n.arch},completedAt:{gameDay:o.day,season:ls(o.day),gregorian:l.toISOString().slice(0,10),hijri:ua(l)},status:"gallery"};for(c.push(h);c.length>36;)c.splice(c.findIndex(f=>f.score.stars<5),1);Z.setGallery(c);let u=JSON.stringify(r);if(u.length<4e5&&Cs.set(Kc+h.id,u)){let f=c.filter(p=>Cs.get(Kc+p.id)).map(p=>p.id);for(;f.length>4;)Cs.del(Kc+f.shift())}return h},download(n,e){if(window.AndroidBridge&&window.AndroidBridge.saveFile){let i=new FileReader;i.onload=()=>{try{window.AndroidBridge.saveFile(String(i.result).split(",")[1],e,n.type)}catch{sn(P("tl.unsupported"),"warn")}},i.readAsDataURL(n);return}let t=x("a",{href:URL.createObjectURL(n),download:e});document.body.append(t),t.click(),setTimeout(()=>{URL.revokeObjectURL(t.href),t.remove()},2e3)},checkAchievements(){let n=Z.state,e=n.ach,t=i=>{e[i]||(e[i]=n.day,sn("\u{1F3C6} "+P("ach."+i),"good",4500),Sn.good())};n.stats.jobs>=1&&t("first"),n.stats.bestScore>=95&&t("five"),n.stats.jobs>=10&&t("ten"),n.premises!=="home"&&t("shop"),n.stats.sold>=1&&t("sold"),lr(n)>=6&&t("master")},showHub(n){Z.mode="hub",n&&(Z.tab=n),Vn()}};function eh(){try{Object.assign(Z.settings,JSON.parse(Cs.get(C0)||"{}"))}catch{}Mo(Z.settings),xd(Z.settings.sound);let n=Gt("#gl");try{Z.scene=l0(n),Z.scene.setQuality(Z.settings.quality)}catch(r){Gt("#ui").replaceChildren(x("div.panel",x("h2","WebGL"),x("p",String(r))));return}addEventListener("resize",()=>Z.scene.resize());let e=r=>a=>{Z.mode==="clean"&&(r==="down"&&(yd(),n.setPointerCapture(a.pointerId)),b0(r,a.clientX,a.clientY),a.preventDefault())};n.addEventListener("pointerdown",e("down")),n.addEventListener("pointermove",e("move")),n.addEventListener("pointerup",e("up")),n.addEventListener("pointercancel",e("up")),document.addEventListener("pointerdown",()=>{p0(),yd()},{once:!1,passive:!0}),document.addEventListener("visibilitychange",()=>{document.hidden&&Z.saveGame()}),window.onAndroidBack=()=>{let r=document.querySelector(".modal-wrap");if(r){r.remove();let a=bd();return a&&(a.paused=!1),!0}return Z.mode==="timelapse"?(Td(),!0):Z.mode==="hub"||Z.mode==="showroom"||Z.mode==="settings"?(ta(),!0):Z.mode!=="menu"};let t=performance.now(),i=0,s=r=>{let a=Math.min(.1,(r-t)/1e3);if(t=r,Z.mode==="clean"||Z.mode==="drying"||Z.mode==="result"||Z.mode==="timelapse"||Z.mode==="show3d"){try{Z.mode==="timelapse"?E0():S0(a),Z.scene.render(a)}catch(o){console.error(o)}Z.mode==="clean"&&!window.__noAdapt&&(i=a>.045?i+1:Math.max(0,i-2),i>90&&Z.scene.quality>0&&(i=0,Z.settings.quality=Z.scene.quality-1,Z.scene.setQuality(Z.settings.quality),Z.saveSettings()))}requestAnimationFrame(s)};requestAnimationFrame(s),/[?&]debug/.test(location.search)&&(window.__dbg={app:Z,G:Th,startJob:ea,applyTool:Uo,step:Fo,TOOLS:kn,activeSession:bd}),Z.settings.first?DM():ta()}function DM(){Z.mode="menu";let n=(e,t,i)=>{Object.assign(Z.settings,{ui:e,dlg:t,sub:i,first:!1}),Mo(Z.settings),Z.saveSettings(),ta()};Gt("#ui").replaceChildren(x("div.panel.menu",x("img.logo",{src:"logo.webp",alt:"Rug Empire"}),x("h2","\u0627\u062E\u062A\u0631 \u0627\u0644\u0644\u063A\u0629 \u2022 Choose language"),x("button.btn",{onclick:()=>n("ar","ar-SD","off")},"\u0627\u0644\u0639\u0631\u0628\u064A\u0629 + \u062D\u0648\u0627\u0631 \u0633\u0648\u062F\u0627\u0646\u064A"),x("button.btn",{onclick:()=>n("ar-SD","ar-SD","off")},"\u0633\u0648\u062F\u0627\u0646\u064A \u0643\u0627\u0645\u0644"),x("button.btn",{onclick:()=>n("ar","ar","off")},"\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0627\u0644\u0641\u0635\u062D\u0649"),x("button.btn",{onclick:()=>n("en","ar-SD","en")},"English + Sudanese dialogue (subtitled)"),x("button.btn",{onclick:()=>n("en","en","off")},"English")))}function ta(){Z.mode="menu";let n=Eh(localStorage),e=t=>{Z.state=t,Z.saveGame(),Z.showHub("orders"),t.stats.jobs===0&&t.day===1&&NM()};Gt("#ui").replaceChildren(x("div.panel.menu",x("img.logo",{src:"logo.webp",alt:"Rug Empire"}),n?x("button.btn",{onclick:()=>e(n)},P("menu.continue")):null,x("button.btn"+(n?".ghost":""),{onclick:()=>{if(!n)return e(ha());let t=ti([x("h3",P("menu.newq")),x("p",P("menu.newwarn")),x("div.row",x("button.btn.ghost",{onclick:()=>t.close()},P("cancel")),x("button.btn",{onclick:()=>{t.close(),e(ha())}},P("menu.start")))])}},n?P("menu.new"):P("menu.start")),x("button.btn.ghost",{onclick:()=>th("work")},"\u{1F5BC} "+P("menu.showroom")),x("button.btn.ghost",{onclick:Rd},"\u2699 "+P("menu.settings")),x("small.muted",P("menu.note"))),x("div#toasts.toasts"))}function NM(){let n=ti([x("h3",P("intro.title")),x("div.speech",x("span.av","\u{1F473}\u{1F3FE}\u200D\u2642\uFE0F"),x("div",x("small",P("npc.tayeb")),(()=>{let e=ei("intro.tayeb");return[x("p",{dir:e.rtl?"rtl":"ltr"},e.text),e.sub?x("p.sub",e.sub):null]})())),x("p",P("intro.body")),x("button.btn",{onclick:()=>n.close()},P("intro.go"))])}function Rd(){Z.mode="settings";let n=Z.settings,e=()=>{Mo(n),Z.saveSettings(),Z.state&&Z.prev==="hub"?Z.showHub():ta()},t=(s,r,a)=>x("label.field",x("span",s),x("select",{onchange:o=>{let l=o.target.value;r==="quality"&&(l=+l),r==="sound"&&(l=l==="true"),n[r]=l,Mo(n),xd(n.sound),r==="quality"&&Z.scene.setQuality(l),Z.saveSettings(),Rd()}},a.map(([o,l])=>x("option",{value:String(o),selected:String(n[r])===String(o)},l)))),i={ar:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0627\u0644\u0641\u0635\u062D\u0649","ar-SD":"\u0627\u0644\u0633\u0648\u062F\u0627\u0646\u064A\u0629",en:"English"};Gt("#ui").replaceChildren(x("div.panel",x("h2","\u2699 "+P("menu.settings")),t(P("set.ui"),"ui",pd.map(s=>[s,i[s]])),t(P("set.dlg"),"dlg",pd.map(s=>[s,i[s]])),t(P("set.sub"),"sub",[["off",P("set.off")],["ar",i.ar],["en",i.en]]),t(P("set.digits"),"digits",[["latn","123"],["arab","\u0661\u0662\u0663"]]),t(P("set.sound"),"sound",[[!0,P("set.on")],[!1,P("set.off")]]),t(P("set.quality"),"quality",[[0,P("set.q0")],[1,P("set.q1")],[2,P("set.q2")]]),x("p.muted",P("set.sample")),Rs({g:"f",name:0},ei("dlg.ask")),x("a.btn.ghost",{href:"privacy.html",style:{textAlign:"center",textDecoration:"none"}},P("set.privacy")),x("button.btn",{onclick:e},P("back"))),x("div#toasts.toasts"))}var Cd={clear:"\u2600\uFE0F",dust:"\u{1F32A}\uFE0F",rain:"\u{1F327}\uFE0F"};function Vn(){let n=Z.state;Z.prev="hub";let e=[["orders","orders"],["shop","shop"],["market","market"],["business","business"]],t=x("div.hub-body");({orders:OM,shop:kM,market:zM,business:HM})[Z.tab](t,n),Gt("#ui").replaceChildren(x("div.hub",x("div.hub-top",x("div.cash","\u{1F4B5} "+St(n.cash)),x("div.meta",x("span",`${P("hub.day")} ${Je(n.day)}`),x("span",`${Cd[n.today.weather]} ${P("season."+ls(n.day))}`),x("span","\u2B50 "+P("rank."+lr(n)))),x("div.hub-btns",x("button.icon-btn",{onclick:()=>th("work")},"\u{1F5BC}"),x("button.icon-btn",{onclick:Rd},"\u2699"),x("button.icon-btn",{onclick:()=>{Z.saveGame(),ta()}},"\u23CF"))),t,x("div.tabs",e.map(([i,s])=>x("button"+(i===Z.tab?".on":""),{onclick:()=>Z.showHub(i)},vi(s,"tab-ic"),x("small",P("tab."+i)))))),x("div#toasts.toasts"))}var UM=n=>($t.ui==="en"?os[n.g+"En"]:os[n.g])[n.name],Eo=(n,e=72)=>{let t=ci(n,96);return t.className="thumb",t.style.width=e+"px",t},jc=n=>`${P("size."+n.sizeKey)} ${Je(n.w,1)}\xD7${Je(n.h,1)} ${P("unit.m")}`,FM=n=>`${Je(Math.floor(n))}:${String(Math.round(n%1*60)).padStart(2,"0")}`;function OM(n,e){let t=Vi(e.day),i=cr(e.day),s=e.hour>=gt.dayEnd-1;n.append(x("div.card.day",x("b",Z.dateLabel(t)),x("div.chips",x("span.chip","\u{1F550} "+FM(Math.min(e.hour,23.75))),x("span.chip",Cd[e.today.weather]+" "+P("weather."+e.today.weather)),i?x("span.chip.hot","\u{1F319} "+P("occ."+i)):null,e.sp>0?x("span.chip.hot",{onclick:()=>Z.showHub("business")},"\u{1F393} "+P("hub.sp",{n:Je(e.sp)})):null),e.today.weather!=="clear"?x("small",P("weatherd."+e.today.weather)):null,e.today.events.map(r=>x("small.ev","\u2022 "+P("ev."+r))))),e.offers.length&&n.append(x("h3",P("orders.offers")),e.offers.map((r,a)=>{let o=e.rugs.find(l=>l.id===r.rugId);return x("div.card.row",Eo(o.spec,56),x("div.grow",Rs({g:r.g,name:r.buyer},ei(r.haggle?"dlg.buyhaggle":"dlg.buy",{n:St(r.price)})),x("small.muted",P("market.listed",{n:St(o.price)}))),x("div.col",x("button.btn.sm",{onclick:()=>{Sh(e,a),Sn.coin(),Qc(o),Z.saveGame(),Z.checkAchievements(),Vn()}},P("accept")),x("button.btn.sm.ghost",{onclick:()=>{e.offers.splice(a,1),Vn()}},P("decline"))))})),n.append(x("h3",P("orders.title"))),e.orders.length||n.append(x("p.muted",P("orders.none")));for(let r of e.orders)n.append(x("div.card.row.order",{onclick:()=>Ad(r)},Eo(r.spec),x("div.grow",x("b",`${r.g==="m"?"\u{1F473}\u{1F3FE}\u200D\u2642\uFE0F":"\u{1F9D5}\u{1F3FE}"} ${UM(r)}`),x("small",`${P("arch."+r.arch)} \u2022 ${P("dist."+r.district)}`),x("small",jc(r.spec)),x("div.chips",r.rush?x("span.chip.hot","\u23F1 "+P("job.rush")):null,x("span.chip",Vc(r.expires,"days")))),x("div.price",x("small",P("orders.offer")),x("b",St(r.fair)))));n.append(x("button.btn.end",{onclick:BM},(s?"\u{1F319} ":"")+P("hub.endday"))),Z.lastReplay&&n.append(x("button.btn.ghost",{onclick:()=>Ed(Z.lastReplay.spec,Z.lastReplay.rec,()=>Z.showHub())},"\u{1F3AC} "+P("showroom.watch")))}function Ad(n){let e=Z.state,t=ki[n.spec.material],i=ca(e,n),s=n.fair,r=zn(e,"diagnosis"),a=h=>ni.filter(u=>Us(e,u)).sort((u,f)=>yn[f].compat[h]-yn[u].compat[h])[0],o=ei(n.rush?"dlg.rush":t.delicate?"dlg.delicate":"dlg.ask"),l=x("b",St(s)),c=ti([Rs(n,o),x("div.info",Eo(n.spec,84),x("div.grow",x("div.rl",x("span",P("job.size")),x("b",jc(n.spec))),x("div.rl",x("span",P("job.material")),x("b",Z.matLabel(n))),x("div.rl",x("span",P("job.stains")),x("b",n.spec.stains.length?r?n.spec.stains.map(h=>`${P("stain."+h.type)} \u2192 ${P("chem."+a(h.type))}`).join("\u060C "):Vc(n.spec.stains.length,"stains"):P("job.nostains"))),x("div.rl",x("span",P("job.dye")),x("b"+(n.tested&&n.spec.unstable?".bad":""),n.tested?P(n.spec.unstable?"job.unstable":"job.stable"):"\u061F")),x("div.rl",x("span",P("job.deadline")),x("b",P("job.hours",{n:Je(n.deadline)}))),i?x("div.rl",x("span",P("job.travel")),x("b",P("job.hours",{n:Je(i,2)}))):null)),n.requests.length?x("div.chips",n.requests.map(h=>x("span.chip","\u{1F4CC} "+P("req."+h)))):null,n.tested?null:x("button.btn.ghost.sm",{onclick:()=>{n.tested=!0,n.inspected=!0,e.hour+=.25,c.close(),Ad(n),n.spec.unstable&&(Sn.bad(),sn(P("job.unstablewarn"),"warn",6e3))}},"\u{1F9EA} "+P("job.test")),x("div.quote",x("span",P("job.quote")),l,zn(e,"haggle")?x("small",P("job.budget",{n:St(n.maxBudget)})):x("small",P("job.fair",{n:St(n.fair)}))),x("input",{type:"range",min:Math.round(n.fair*.6/500)*500,max:Math.round(n.fair*1.7/500)*500,step:500,value:s,oninput:h=>{s=+h.target.value,l.textContent=St(s)}}),x("div.row",x("button.btn.ghost",{onclick:()=>c.close()},P("back")),x("button.btn.ghost",{onclick:()=>{e.orders=e.orders.filter(h=>h!==n),c.close(),Vn()}},P("decline")),x("button.btn",{onclick:()=>{if(e.hour>=gt.dayEnd-1){sn(P("job.toolate"),"warn");return}let h=Io(e,n,s);if(c.close(),h.result==="accept")n.price=h.price,ea(n);else if(h.result==="leave")R0(n);else{let u=ti([Rs(n,ei("dlg.counter",{n:St(h.price)})),x("div.col",x("button.btn",{onclick:()=>{u.close(),n.price=h.price,ea(n)}},P("job.takecounter",{n:St(h.price)})),x("button.btn.ghost",{onclick:()=>{u.close(),Io(e,n,s,!0).result==="accept"?(sn(ei("dlg.fine").text,"good"),n.price=s,ea(n)):R0(n)}},P("job.firm",{n:St(s)})),x("button.btn.ghost",{onclick:()=>{u.close(),Ad(n)}},P("back")))])}}},P("job.offer")))],{dismiss:!0})}function R0(n){let e=Z.state;e.orders=e.orders.filter(t=>t!==n),e.rep[Hi[n.arch].track]-=.3,Sn.bad(),Vn(),ti([Rs(n,ei("dlg.leave")),x("button.btn",{onclick:t=>t.target.closest(".modal-wrap").remove()},P("ok"))]),Z.saveGame()}function BM(){let n=Z.state,e=ti([x("h3",P("hub.endday")),x("p",P("hub.endq")),x("div.row",x("button.btn.ghost",{onclick:()=>e.close()},P("cancel")),x("button.btn",{onclick:()=>{e.close();let t=fh(n);Z.saveGame(),Z.checkAchievements(),Vn();let i=[];t.staffIncome&&i.push(["rep.staff",t.staffIncome]),t.wages&&i.push(["rep.wages",-t.wages]),t.rent&&i.push(["rep.rent",-t.rent]),t.insurance&&i.push(["rep.insurance",-t.insurance]),t.sandouq&&i.push(["rep.sandouq",-t.sandouq]),t.payout&&i.push(["rep.payout",t.payout]);let s=ti([x("h3",`${P("hub.day")} ${Je(n.day)}`),x("p",Z.dateLabel(Vi(n.day))),i.map(([r,a])=>x("div.rl"+(a<0?".bad":""),x("span",P(r)),x("b",(a<0?"\u2212":"+")+St(Math.abs(a))))),t.rentMissed?x("div.note.bad",P("rep.missed")):null,t.evicted?x("div.note.bad",P("rep.evicted")):null,t.quit?x("div.note.bad",P("rep.quit")):null,x("div.chips",x("span.chip",Cd[n.today.weather]+" "+P("weather."+n.today.weather))),n.today.events.map(r=>x("small.ev","\u2022 "+P("ev."+r))),x("button.btn",{onclick:()=>s.close()},P("continue"))])}},P("hub.sleep")))])}function ar(n,e,t,i){let s=Z.state;return x("button.btn.sm"+(s.cash>=n&&e?"":".off"),{onclick:()=>{e&&(t()?(Sn.coin(),Z.saveGame(),Z.checkAchievements(),Vn()):(Sn.bad(),sn(P("shop.nocash"),"warn")))}},i||St(n))}function kM(n,e){n.append(x("h3",P("shop.supplies")),e.today.events.includes("discount")?x("div.note.good",P("ev.discount")):null);for(let t of ni){let i=Us(e,t);n.append(x("div.card.row",vi("chem","big ic-card"),x("div.grow",x("b",P("chem."+t)),x("small",P("chemd."+t)),x("small.muted",`pH ${Je(yn[t].ph,yn[t].ph%1?1:0)} \u2022 ${P("shop.stock",{n:Je(Math.round(e.stock[t]||0))})}`)),i?ar(Lo(e,t),!0,()=>ph(e,t)):x("small.lock","\u{1F512} "+(t==="acid"?P("shop.needskill"):P("shop.needlevel",{n:Je(yn[t].unlock)})))))}n.append(x("h3",P("shop.tools")));for(let t in kn)kn[t].price&&n.append(x("div.card.row",vi(t,"big ic-card"),x("div.grow",x("b",P("tool."+t)),x("small",P("toold."+t))),e.tools[t]?x("small.own","\u2713 "+P("shop.owned")):ar(kn[t].price,!0,()=>Do(e,t))));e.tools.rotary&&n.append(x("div.card.row",x("span.big","\u{1F527}"),x("div.grow",x("b",P("shop.service")),rs(e.machine.cond,e.machine.cond>.5?"good":e.machine.cond>.3?"mid":"bad"),x("small",P("shop.serviced"))),ar(gt.machineService,e.machine.cond<.95,()=>mh(e)))),n.append(x("h3",P("shop.gear")));for(let t in ra)n.append(x("div.card.row",x("span.big","\u{1F4E6}"),x("div.grow",x("b",P("gear."+t)),x("small",P("geard."+t))),e.gear[t]?x("small.own","\u2713 "+P("shop.owned")):ar(ra[t].price,!0,()=>Do(e,t))))}function Qc(n){let e=Z.gallery(),t=e.find(i=>i.rugId===n.id);t&&(t.status=n.status,t.price=n.soldFor||n.price,Z.setGallery(e))}function zM(n,e){if(e.premises==="home"){n.append(x("div.card",x("b",P("market.locked")),x("small",P("market.lockedd"))));return}n.append(x("h3",P("market.buy"))),e.market.length||n.append(x("p.muted",P("market.none")));for(let i of e.market)n.append(x("div.card.row",Eo(i.spec,56),x("div.grow",x("b",`${P("pat."+i.spec.pattern)} \u2022 ${P("mat."+i.spec.material)}`),x("small",jc(i.spec)),x("small.muted",P("market.value",{n:St(i.value)}))),ar(i.cost,!0,()=>bh(e,i.id))));n.append(x("h3",P("market.mine")));let t=e.rugs.filter(i=>i.status!=="sold");t.length||n.append(x("p.muted",P("market.empty")));for(let i of t){let s;if(!i.clean)s=x("button.btn.sm",{onclick:()=>{if(e.hour>=gt.dayEnd-1)return sn(P("job.toolate"),"warn");let r=i.spec.w*i.spec.h;ea({id:++e.jobNo,own:!0,rugId:i.id,spec:i.spec,requests:[],rush:!1,par:Po(i.spec),waterBudget:Math.round(r*9),deadline:99,value:i.value,arch:"budget",g:"m",name:0,district:"nakheel",inspected:!0})}},P("market.clean"));else if(i.status==="for-sale")s=x("button.btn.sm.ghost",{onclick:()=>{i.status="gallery",Qc(i),Z.saveGame(),Vn()}},P("market.unlist"));else{let r=hr(e,i),a=r,o=x("input.price-in",{type:"number",step:500,min:500,value:r,oninput:l=>{a=Math.round(+l.target.value/500)*500}});s=x("div.col",o,x("button.btn.sm",{onclick:()=>{No(e,i.id,a)&&(Qc(i),Z.saveGame(),Vn())}},P("showroom.sell")))}n.append(x("div.card.row",Eo(i.spec,56),x("div.grow",x("b",`${P("pat."+i.spec.pattern)} \u2022 ${P("mat."+i.spec.material)}`),x("small",jc(i.spec)),x("small.muted",i.clean?`${"\u2605".repeat(i.stars||1)} \u2022 ${i.status==="for-sale"?P("market.listed",{n:St(i.price)}):P("market.suggest",{n:St(hr(e,i))})}`:P("market.dirty",{n:St(i.cost)}))),s))}}function HM(n,e){let t=$t.ui==="en"?"en":"ar",i=x("img.brand",{src:Ts(e.brand,128,t).toDataURL(),alt:""});n.append(x("div.card",i,x("div.rl",x("span",P("biz.rank")),x("b",P("rank."+lr(e)))),rs(Gi(e)/(aa[Math.min(6,lr(e)+1)]||1)),["household","premium","commercial","community"].map(a=>x("div.rl",x("span",P("track."+a)),x("b",Je(e.rep[a],1)))),x("div.rl",x("span",P("biz.level")),x("b",`${Je(e.level)} \u2022 ${Je(e.xp)}/${Je(150*(e.level+1))}`)),x("button.btn.sm.ghost",{onclick:GM},"\u{1F3A8} "+P("biz.brand")))),n.append(x("h3",P("biz.premises")));for(let a in gt.premises){let o=gt.premises[a],l=a===e.premises,c=Gi(e)>=(o.needRep||0);n.append(x("div.card.row",x("span.big",a==="home"?"\u{1F3E0}":a==="stall"?"\u{1F3DA}":a==="workshop"?"\u{1F3ED}":"\u{1F3EC}"),x("div.grow",x("b",P("prem."+a)),x("small",P("premd."+a)),o.rent?x("small.muted",P("biz.rent",{r:St(o.rent),d:St(o.deposit),n:Je(gt.rentEveryDays)})):null),l?x("small.own","\u2713 "+P("biz.here")+(o.rent?` \u2022 ${P("biz.due",{n:Je(Math.max(0,e.rentDue-e.day))})}`:"")):a==="home"?null:c?ar(o.deposit+o.rent,!0,()=>gh(e,a)):x("small.lock","\u{1F512} "+P("biz.needrep",{n:Je(o.needRep)}))))}n.append(x("h3",P("biz.staff")));let s=gt.premises[e.premises].racks;for(let a of["helper","cleaner"])n.append(x("div.card.row",x("span.big",a==="helper"?"\u{1F9D1}\u{1F3FE}\u200D\u{1F527}":"\u{1F477}\u{1F3FE}"),x("div.grow",x("b",P("staff."+a)),x("small",P("staffd."+a,{w:St(gt[a+"Wage"])})),e.staff[a]?rs(e.staff[a].skill/100,"good"):null),e.staff[a]?x("button.btn.sm.ghost",{onclick:()=>{delete e.staff[a],Z.saveGame(),Vn()}},P("staff.fire")):s?ar(gt[a+"Hire"],!0,()=>xh(e,a)):x("small.lock","\u{1F512} "+P("staff.need"))));n.append(x("h3",P("biz.finance")));let r=e.sandouq;n.append(x("div.card.row",x("span.big","\u{1F91D}"),x("div.grow",x("b",P("fin.sandouq")),x("small",P("fin.sandouqd",{n:St(5e4),m:Je(6),tot:St(3e5)})),r?x("small.muted",P("fin.sandouqs",{p:Je(r.paid),m:Je(r.members),k:Je(r.turn)})):null),r?x("small.own",r.received?"\u2713 "+P("fin.received"):"\u23F3"):e.premises==="home"?x("small.lock","\u{1F512} "+P("staff.need")):x("button.btn.sm",{onclick:()=>{_h(e),Z.saveGame(),Vn()}},P("fin.join")))),n.append(x("div.card.row",x("span.big","\u{1F6E1}"),x("div.grow",x("b",P("fin.insurance")),x("small",P("fin.insuranced",{n:St(gt.insurance)}))),e.premises==="home"?x("small.lock","\u{1F512} "+P("staff.need")):x("button.btn.sm"+(e.insured?".ghost":""),{onclick:()=>{vh(e),Z.saveGame(),Vn()}},e.insured?P("fin.cancel"):P("fin.buy")))),n.append(x("h3",`${P("biz.skills")} (${Je(e.sp)})`));for(let a in Ls)n.append(x("div.card.row",x("span.big",{craft:"\u{1F9F5}",business:"\u{1F4BC}",ops:"\u2699\uFE0F"}[Ls[a].tree]),x("div.grow",x("b",P("skill."+a)),x("small",P("skilld."+a))),e.skills[a]?x("small.own","\u2713"):x("button.btn.sm"+(e.sp>=Ls[a].cost?"":".off"),{onclick:()=>{yh(e,a)?(Sn.good(),Z.saveGame(),Vn()):sn(P("biz.nosp"),"warn")}},"\u{1F393} "+Je(Ls[a].cost))));n.append(x("h3",P("biz.ach")),x("div.card",LM.map(a=>x("div.rl"+(e.ach[a]?"":".dim"),x("span",(e.ach[a]?"\u{1F3C6} ":"\u25AB ")+P("ach."+a)),x("b",e.ach[a]?`${P("hub.day")} ${Je(e.ach[a])}`:""))))),n.append(x("h3",P("biz.ledger")),x("div.card.ledger",e.ledger.slice(-25).reverse().map(a=>x("div.rl"+(a.a<0?".bad":""),x("span",`${Je(a.d)} \u2022 ${P("tx."+a.t)} ${a.r&&a.r[0]==="#"?a.r:""}`),x("b",(a.a<0?"\u2212":"+")+Je(Math.abs(a.a))),x("small",Je(a.b))))))}function GM(){let n=Z.state,e={...n.brand},t=x("img.brand"),i=()=>{t.src=Ts(e,128,$t.ui==="en"?"en":"ar").toDataURL()},s=(o,l,c,h)=>x("div.seg",x("small",o),Array.from({length:l},(u,f)=>x("button"+(e[c]===f?".on":""),{onclick:p=>{e[c]=f,[...p.target.parentElement.querySelectorAll("button")].forEach((d,v)=>d.classList.toggle("on",v===f)),i()}},h(f))));i();let r=n.stats.jobs===0,a=ti([x("h3","\u{1F3A8} "+P("biz.brand")),t,x("label.field",x("span",P("brand.ar")),x("input",{value:e.nameAr,maxLength:24,dir:"rtl",oninput:o=>{e.nameAr=o.target.value,i()}})),x("label.field",x("span",P("brand.en")),x("input",{value:e.nameEn,maxLength:24,dir:"ltr",oninput:o=>{e.nameEn=o.target.value,i()}})),s(P("brand.icon"),yo.length,"icon",o=>yo[o]),s(P("brand.palette"),Ns.length,"palette",o=>x("i.sw",{style:{background:`linear-gradient(135deg, ${Ns[o][0]} 50%, ${Ns[o][2]} 50%)`}})),s(P("brand.sign"),3,"sign",o=>["\u25A2","\u2B2D","\u25AD"][o]),x("div.row",x("button.btn.ghost",{onclick:()=>a.close()},P("cancel")),x("button.btn",{onclick:()=>{Mh(n,e,r)?(a.close(),Z.saveGame(),Vn()):sn(P("shop.nocash"),"warn")}},r?P("save"):`${P("save")} \u2022 ${St(gt.rebrandFee)}`))])}function P0(n){let e=fa({...n,dust:0,soil:0,deep:0,stains:[]});for(let t=0;t<e.n;t++)e.napX[t]=0,e.napY[t]=.8;return e}function th(n){Z.mode="show3d";let e=Z.gallery().reverse(),t=()=>(Z.scene.setView("work"),Z.state&&Z.prev==="hub"?Z.showHub():ta()),i=Z.scene,s=e[0]?e[0].spec:{seed:7,w:1.6,h:2.3,pattern:"medallion",material:"wool"};i.setEnv("hall"),i.setLight(12,"clear",!0),i.setTool(null),i.setRug(P0(s),ci(s)),i.setView("tour"),i.resize();let r=["work","market","wardrobe","community"],a=x("div.hub-body");if(n==="work"||n==="market"){let o=n==="market"?e.filter(u=>u.ownership==="owned"):e,l=o.filter(u=>u.score.stars===5),c=o.filter(u=>u.score.stars<5),h=u=>x("button.gcard"+(u.score.stars===5?".gold":""),{onclick:()=>I0(u,n)},x("img",{src:u.after,alt:""}),x("span.stars","\u2605".repeat(u.score.stars)),u.status==="sold"?x("span.sold",P("showroom.sold")):u.status==="for-sale"?x("span.sale",St(u.price)):null);o.length||a.append(x("p.muted.center",P(n==="market"?"showroom.nomarket":"showroom.empty"))),l.length&&a.append(x("h3.goldh","\u2726 "+P("showroom.golden")),x("div.grid",l.map(h))),c.length&&a.append(l.length?x("h3",P("showroom.myWork")):null,x("div.grid",c.map(h)))}else a.append(x("div.card",x("b",P("showroom."+n)),x("small",P("showroom."+n+"d"))));Gt("#ui").replaceChildren(x("div.hub.hall3d",x("div.hub-top",x("div.cash","\u{1F5BC} "+P("showroom.title")),x("div.meta",x("span",Vc(e.length,"rugs"))),x("div.hub-btns",x("button.icon-btn",{onclick:t},"\u2715"))),x("div.spacer"),a,x("div.tabs",r.map(o=>x("button"+(o===n?".on":""),{onclick:()=>th(o)},x("span",{work:"\u{1F5BC}",market:"\u{1F4B0}",wardrobe:"\u{1F454}",community:"\u{1F30D}"}[o]),x("small",P("showroom."+(o==="work"?"myWork":o))))))),x("div#toasts.toasts"))}function I0(n,e){let t=Z.scene;Z.mode="show3d";let i=P0(n.spec);t.setEnv("hall"),t.setLight(12,"clear",!0),t.setView("show"),t.setTool(null),t.setRug(i,ci(n.spec)),t.resize();let s=Cs.get(Kc+n.id),r=Z.state,a=r&&n.rugId?r.rugs.find(h=>h.id===n.rugId):null,o=n.customer?($t.ui==="en"?os[n.customer.g+"En"]:os[n.customer.g])[n.customer.name]:null,l=new Date(n.completedAt.gregorian+"T00:00:00Z"),c=()=>th(e);Gt("#ui").replaceChildren(x("div.show-card",x("div.row",x("b.grow",`${P("pat."+n.pattern)} \u2022 ${P("mat."+n.material)}`),x("span.stars","\u2605".repeat(n.score.stars)),x("button.icon-btn",{onclick:c},"\u2715")),x("small",`${Je(n.sizeCm.w)}\xD7${Je(n.sizeCm.h)} ${P("unit.cm")} \u2022 ${P("showroom.score",{n:Je(n.score.total)})} \u2022 ${Je(n.stats.minutes,1)} ${P("unit.min")} \u2022 ${Je(n.stats.waterL)} ${P("unit.l")}`),x("small.muted",`${Z.dateLabel(l)} \u2022 ${P("hub.day")} ${Je(n.completedAt.gameDay)} \u2022 ${P("season."+n.completedAt.season)}`),o?x("small",`${P("showroom.customer")}: ${o} \u2014 ${P("story."+n.customer.arch)}`):x("small",P("showroom.owned")),Sd(n.before,n.after,n.spec),x("div.row",s?x("button.btn.sm",{onclick:()=>{try{Ed(n.spec,JSON.parse(s),()=>I0(n,e))}catch{sn(P("tl.unsupported"),"warn")}}},"\u{1F3AC} "+P("showroom.watch")):null,a&&a.clean&&a.status==="gallery"?x("button.btn.sm",{onclick:()=>{No(r,a.id,hr(r,a)),Qc(a),Z.saveGame(),sn(P("market.listed",{n:St(a.price)}),"good"),c()}},"\u{1F4B0} "+P("showroom.sell")):null,n.status==="sold"?x("span.sold",P("showroom.sold")):null)),x("div#toasts.toasts"))}document.fonts&&document.fonts.ready?document.fonts.ready.then(eh,eh):eh();"serviceWorker"in navigator&&location.protocol==="https:"&&!window.AndroidBridge&&navigator.serviceWorker.register("sw.js").catch(()=>{});})();
