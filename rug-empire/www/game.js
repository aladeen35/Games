(()=>{var Em=Object.defineProperty;var Tm=(n,e)=>{for(var t in e)Em(n,t,{get:e[t],enumerable:!0})};var Ui={polypropylene:{tolerance:.9,release:1,maxPH:12,absorb:.55,dry:1.4,fast:.95,shrink:0,pile:.5,deep:.5,value:1},polyester:{tolerance:.8,release:.95,maxPH:11,absorb:.65,dry:1.2,fast:.9,shrink:0,pile:.65,deep:.6,value:1.1},cotton:{tolerance:.6,release:.85,maxPH:10,absorb:1,dry:.8,fast:.6,shrink:.3,pile:.12,deep:.35,value:1.2},wool:{tolerance:.45,release:.75,maxPH:8.6,absorb:1.2,dry:.6,fast:.55,shrink:.6,pile:.75,deep:.8,value:1.8,delicate:!0},handwoven:{tolerance:.32,release:.7,maxPH:8.2,absorb:1.1,dry:.6,fast:.35,shrink:.5,pile:.4,deep:.6,value:3,delicate:!0},shag:{tolerance:.7,release:.6,maxPH:11,absorb:1.4,dry:.5,fast:.9,shrink:0,pile:1.7,deep:1,value:1.4}},Fi=["tea","grease","juice","ink","henna","protein","old"],ta={tea:{color:[.42,.25,.1],heatSets:!1,maxRemove:1},grease:{color:[.3,.27,.16],heatSets:!1,maxRemove:1,warmHelps:!0},juice:{color:[.75,.2,.35],heatSets:!1,maxRemove:1},ink:{color:[.1,.12,.4],heatSets:!1,maxRemove:.95},henna:{color:[.55,.22,.05],heatSets:!0,maxRemove:.85},protein:{color:[.62,.55,.4],heatSets:!0,maxRemove:1},old:{color:[.33,.28,.22],heatSets:!1,maxRemove:.75}},ni=["shampoo","alkaline","enzyme","solvent","oxy","acid"],yn={shampoo:{ph:7,soil:1,foam:1,dwellOpt:4,dwellMax:1200,price:3e3,unlock:0,compat:{tea:.25,grease:.35,juice:.3,ink:.05,henna:.05,protein:.3,old:.15}},alkaline:{ph:11,soil:1.35,foam:.7,dwellOpt:6,dwellMax:45,price:4500,unlock:0,compat:{tea:.3,grease:.9,juice:.25,ink:.15,henna:.05,protein:.35,old:.4}},enzyme:{ph:8,soil:.5,foam:.2,dwellOpt:14,dwellMax:90,price:6e3,unlock:1,compat:{tea:.5,grease:.3,juice:.3,ink:.02,henna:.05,protein:.95,old:.5}},solvent:{ph:7,soil:.2,foam:0,dwellOpt:5,dwellMax:40,price:7e3,unlock:1,compat:{tea:.05,grease:.8,juice:.05,ink:.9,henna:.3,protein:.05,old:.3}},oxy:{ph:9.5,soil:.6,foam:.3,dwellOpt:10,dwellMax:50,price:6500,unlock:2,compat:{tea:.9,grease:.1,juice:.85,ink:.1,henna:.55,protein:.2,old:.5}},acid:{ph:4.5,soil:0,foam:0,dwellOpt:2,dwellMax:120,price:5e3,unlock:3,rinseAid:!0,compat:{tea:.1,grease:0,juice:.05,ink:0,henna:0,protein:0,old:.05}}},Ad=[["oxy","acid"],["alkaline","acid"],["oxy","solvent"]],Rd=1e3,Bn={beater:{slot:"dry",kind:"dry",radius:.16,power:.8,price:0,tier:0},vacuum:{slot:"dry",kind:"dry",radius:.2,power:2.2,price:6e4,tier:1,electric:!0},bucket:{slot:"spray",kind:"spray",radius:.2,flow:.35,rate:1.1,wash:0,price:0,tier:0},hose:{slot:"spray",kind:"spray",radius:.24,flow:.5,rate:1.8,wash:.05,price:35e3,tier:1},washer:{slot:"spray",kind:"spray",radius:.17,flow:.3,rate:1.6,wash:.5,price:22e4,tier:2,electric:!0},chem:{slot:"chem",kind:"chem",radius:.2,rate:1.4,mlps:22,price:0,tier:0},brush:{slot:"brush",kind:"agitate",radius:.13,power:.55,harsh:.55,deep:.25,price:0,tier:0},softbrush:{slot:"brush",kind:"agitate",radius:.15,power:.6,harsh:.25,deep:.25,price:4e4,tier:1},rotary:{slot:"rotary",kind:"agitate",radius:.24,power:1.5,harsh:.85,deep:1,price:18e4,tier:1,electric:!0,machine:!0},squeegee:{slot:"extract",kind:"extract",radius:.2,rate:1.6,floor:.38,push:.7,price:0,tier:0},wetvac:{slot:"extract",kind:"extract",radius:.2,rate:2.4,floor:.14,price:15e4,tier:1,electric:!0},comb:{slot:"groom",kind:"groom",radius:.22,price:0,tier:0}},Eo=["dry","spray","chem","brush","rotary","extract","groom"],na={meter:{price:3e4},fans:{price:9e4},trolley:{price:25e3},tuktuk:{price:65e4},generator:{price:26e4},tank:{price:7e4},loupe:{price:2e4}},mt={startCash:6e4,jobBase:{S:8e3,M:15e3,L:25e3},delicateFee:5e3,rushPct:30,rentDeposit:5e5,premises:{home:{rent:0,deposit:0,jobsPerDay:2,indoor:!1},stall:{rent:6e4,deposit:2e5,jobsPerDay:3,indoor:!0,needRep:15},workshop:{rent:12e4,deposit:5e5,jobsPerDay:4,indoor:!0,needRep:40,racks:!0},centre:{rent:26e4,deposit:12e5,jobsPerDay:5,indoor:!0,needRep:90,racks:!0,showroom:!0}},rentEveryDays:10,fuelPerTrip:1200,electricityPerJob:600,machineService:15e3,helperWage:4500,helperHire:3e4,cleanerWage:9e3,cleanerHire:9e4,notes:[1e4,5e3,1e3,500],rebrandFee:5e3,insurance:8e3,calendarStep:3,dayStart:8,dayEnd:20},ia=[0,10,25,45,75,110,160],sa={prayer:{w:.7,h:1.1,cls:"S"},small:{w:1.2,h:1.7,cls:"S"},runner:{w:.8,h:2.6,cls:"M"},medium:{w:1.6,h:2.3,cls:"M"},large:{w:2,h:2.9,cls:"L"},hall:{w:2.5,h:3.4,cls:"L"}},Cd=["medallion","kilim","geo","prayer","stripes","bursh","floral"],Oi={budget:{track:"household",budget:.85,patience:.8,expect:65,sizes:["small","medium","runner"],mats:["polypropylene","polyester","cotton"],weight:5,minRep:0},family:{track:"household",budget:1.1,patience:.5,expect:75,sizes:["medium","large","hall"],mats:["polypropylene","polyester","shag","wool"],weight:4,minRep:0,rush:.6},professional:{track:"household",budget:1.25,patience:.4,expect:80,sizes:["small","medium","large"],mats:["polyester","shag","wool"],weight:3,minRep:5},repeat:{track:"community",budget:1,patience:.9,expect:70,sizes:["prayer","small","medium"],mats:["polypropylene","cotton","polyester"],weight:3,minRep:8},collector:{track:"premium",budget:2.2,patience:.6,expect:90,sizes:["prayer","small","medium"],mats:["handwoven","wool"],weight:2,minRep:20},office:{track:"commercial",budget:1.4,patience:.6,expect:75,sizes:["runner","large","hall"],mats:["polypropylene","polyester"],weight:2,minRep:30},hotel:{track:"commercial",budget:1.8,patience:.5,expect:85,sizes:["large","hall"],mats:["wool","polyester","shag"],weight:1.5,minRep:55},mosque:{track:"community",budget:1.2,patience:.8,expect:80,sizes:["runner","hall","prayer"],mats:["polypropylene","wool"],weight:1.5,minRep:35}},rs={m:["\u0639\u062B\u0645\u0627\u0646","\u0627\u0644\u0637\u064A\u0628","\u0645\u062D\u0645\u062F \u0623\u062D\u0645\u062F","\u0628\u0643\u0631\u064A","\u0627\u0644\u0635\u0627\u062F\u0642","\u0639\u0628\u062F \u0627\u0644\u0631\u062D\u064A\u0645","\u0645\u062C\u062F\u064A","\u0647\u0627\u0634\u0645","\u0623\u0646\u0648\u0631","\u0625\u0628\u0631\u0627\u0647\u064A\u0645","\u062E\u0627\u0644\u062F","\u0627\u0644\u0641\u0627\u062A\u062D"],f:["\u0641\u0627\u0637\u0645\u0629","\u0622\u0645\u0646\u0629","\u0633\u0644\u0645\u0649","\u0625\u062E\u0644\u0627\u0635","\u0646\u0641\u064A\u0633\u0629","\u0647\u062F\u0649","\u0633\u0627\u0631\u0629","\u0645\u0647\u0627","\u0632\u064A\u0646\u0628","\u0631\u062D\u0627\u0628","\u0633\u0645\u064A\u0629","\u0639\u0648\u0627\u0637\u0641"],mEn:["Osman","Eltayeb","Mohamed Ahmed","Bakri","Elsadig","Abdelrahim","Magdi","Hashim","Anwar","Ibrahim","Khalid","Elfatih"],fEn:["Fatima","Amna","Salma","Ikhlas","Nafisa","Huda","Sara","Maha","Zeinab","Rihab","Sumaya","Awatif"]},To={nakheel:{travel:.5,minRep:0},souq:{travel:.75,minRep:0},abraj:{travel:1,minRep:10},wersha:{travel:.75,minRep:20},daffa:{travel:1.25,minRep:30},atraf:{travel:1.5,minRep:0}},ra={cool:{months:[11,12,1,2],temp:.9,humid:.2,rain:0,dust:.08,demand:1},hot:{months:[3,4],temp:1.25,humid:.15,rain:0,dust:.18,demand:.9},prerain:{months:[5,6],temp:1.4,humid:.35,rain:.08,dust:.3,demand:1},rainy:{months:[7,8,9,10],temp:1.05,humid:.75,rain:.4,dust:.1,demand:1.25}},eh={powercut:{p:.1},watercut:{p:.08},discount:{p:.08},referral:{p:.08},puncture:{p:.05,needs:"tuktuk"}},Pd=["nochem","savewater","gentle","stainfree","dryfast","tidy"],Ps={fibre:{tree:"craft",cost:1},diagnosis:{tree:"craft",cost:1},acidrinse:{tree:"craft",cost:2},haggle:{tree:"business",cost:1},marketing:{tree:"business",cost:2},suppliers:{tree:"business",cost:1},upkeep:{tree:"ops",cost:1},drying:{tree:"ops",cost:2}},Id={buy:.35,sell:1},Ld=9e3,Is={nameAr:"\u0646\u0633\u064A\u062C \u0627\u0644\u062E\u0631\u0637\u0648\u0645",nameEn:"Khartoum Weave",icon:0,palette:0,sign:0},Ls=[["#1c2452","#f1e3c6","#1fa6a0","#c47a3d"],["#5a1622","#f6e7cf","#d4a23a","#1d3b4f"],["#0f3d3a","#f3ecd9","#e08a2c","#7b2d26"],["#2b2b2b","#f4efe6","#c9a24b","#3d6b8c"]];var Sh={};Tm(Sh,{CHEM_IDS:()=>ni,SAVE_KEY:()=>ih,SAVE_VERSION:()=>nh,acceptOffer:()=>vh,bookPayment:()=>ca,buyChem:()=>uh,buyItem:()=>Po,buyUsedRug:()=>_h,canAfford:()=>Cm,chemAvailable:()=>Ds,dateOf:()=>ki,endDay:()=>hh,env:()=>rh,genJob:()=>Dd,genSpec:()=>oh,has:()=>Fn,hijri:()=>la,hire:()=>ph,joinSandouq:()=>gh,learnSkill:()=>mh,listRug:()=>Io,load:()=>bh,migrate:()=>Nd,negotiate:()=>Ro,newGame:()=>oa,occasion:()=>or,parTime:()=>Ao,rank:()=>ar,rebrand:()=>yh,rentPremises:()=>fh,rugValue:()=>lh,save:()=>Mh,seasonOf:()=>as,serviceMachine:()=>dh,settleJob:()=>ch,skill:()=>kn,startDay:()=>ah,suggestedPrice:()=>lr,supplyPrice:()=>Co,toggleInsurance:()=>xh,totalRep:()=>Bi,travelHours:()=>aa,tx:()=>ln});function Pn(n){let e=n>>>0,t=()=>{e=e+1831565813>>>0;let i=e;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return t.int=i=>Math.floor(t()*i),t.pick=i=>i[Math.floor(t()*i.length)],t.range=(i,s)=>i+t()*(s-i),t.chance=i=>t()<i,t.weighted=(i,s)=>{let r=0;for(let o of i)r+=s(o);let a=t()*r;for(let o of i)if(a-=s(o),a<=0)return o;return i[i.length-1]},t}var Ht=(n,e=0,t=1)=>n<e?e:n>t?t:n;var nh=3,ih="rugempire.save.v1",Am=864e5,Rm=Date.UTC(2027,0,1);function oa(n=Date.now()&2147483647){let e={v:nh,seed:n,rngState:n,cash:0,ledger:[],day:1,hour:mt.dayStart,rep:{household:0,premium:0,commercial:0,community:0},xp:0,level:0,sp:0,skills:{},tools:{beater:1,bucket:1,chem:1,brush:1,squeegee:1,comb:1},gear:{},stock:{shampoo:1e3,alkaline:300},machine:{cond:1},premises:"home",rentDue:0,missedRent:0,insured:!1,staff:{},brand:{...Is},orders:[],jobNo:0,rugs:[],market:[],offers:[],sandouq:null,today:{events:[],weather:"clear"},news:[],stats:{jobs:0,perfect:0,earned:0,damaged:0,sold:0,water:0,bestScore:0},ach:{},tutorial:0};return ln(e,"start",mt.startCash,"capital"),ah(e,!0),e}function ln(n,e,t,i=""){if(!Number.isInteger(t))throw new Error("SDG amounts must be integers");return n.cash+t<0?!1:(n.cash+=t,n.ledger.push({d:n.day,t:e,a:t,b:n.cash,r:i}),n.ledger.length>300&&n.ledger.splice(0,n.ledger.length-300),t>0&&e!=="start"&&e!=="sandouq"&&(n.stats.earned+=t),!0)}var Cm=(n,e)=>n.cash>=e;function sh(n){let e=Pn(n.rngState);return n.rngState=n.rngState*1664525+1013904223>>>0,e}var Bi=n=>Math.max(0,n.rep.household+n.rep.premium+n.rep.commercial+n.rep.community);function ar(n){let e=Bi(n),t=0;for(let i=0;i<ia.length;i++)e>=ia[i]&&(t=i);return t}var Fn=(n,e)=>!!(n.tools[e]||n.gear[e]),kn=(n,e)=>!!n.skills[e];function ki(n){return new Date(Rm+(n-1)*mt.calendarStep*Am)}var th;function la(n){try{th||(th=new Intl.DateTimeFormat("en-u-ca-islamic-umalqura",{month:"numeric",day:"numeric",year:"numeric",timeZone:"UTC"}));let e={};for(let t of th.formatToParts(n))e[t.type]=parseInt(t.value,10);if(e.month)return{y:e.year,m:e.month,d:e.day}}catch{}return{y:1448,m:1,d:1}}function as(n){let e=ki(n).getUTCMonth()+1;for(let t in ra)if(ra[t].months.includes(e))return t;return"cool"}function or(n){let e=la(ki(n));return e.m===9&&e.d>=15?"preEid":e.m===9?"ramadan":e.m===10&&e.d<=3?"eid":e.m===12&&e.d<=9?"preAdha":e.m===12&&e.d<=13?"eid":null}function rh(n){let e=ra[as(n.day)],t=n.today.weather;return{season:as(n.day),weather:t,temp:e.temp*(t==="rain"?.85:1),humid:t==="rain"?.9:e.humid,indoor:mt.premises[n.premises].indoor,power:!n.today.events.includes("powercut")||Fn(n,"generator"),water:!n.today.events.includes("watercut")||Fn(n,"tank")}}function ah(n,e=!1){let t=sh(n),i=ra[as(n.day)];if(n.hour=mt.dayStart,n.today={events:[],weather:t.chance(i.rain)?"rain":t.chance(i.dust)?"dust":"clear"},!e)for(let o in eh){let l=eh[o];(!l.needs||Fn(n,l.needs))&&t.chance(l.p)&&n.today.events.push(o)}let s=or(n.day),r=i.demand*(s==="preEid"||s==="preAdha"?1.7:s==="ramadan"?.8:1)*(n.today.events.includes("referral")?1.5:1);n.orders=n.orders.filter(o=>(o.expires-=1)>0);let a=Math.round((mt.premises[n.premises].jobsPerDay+(kn(n,"marketing")?1:0))*r*Ht(.85+Bi(n)/150,.5,1.3));e&&(a=2);for(let o=0;o<a&&n.orders.length<7;o++)n.orders.push(Dd(n,t,e&&o===0));if(n.market=[],n.premises!=="home")for(let o=0;o<2+(s?1:0);o++)n.market.push(Pm(n,t));n.offers=[];for(let o of n.rugs)if(o.status==="for-sale"){let l=lr(n,o),c=o.price/l,h=(mt.premises[n.premises].showroom?.6:.35)*(s?1.4:1);if(!t.chance(h))continue;c<=.9||t.chance(Ht(1.5-c))?n.offers.push({rugId:o.id,price:o.price,buyer:t.int(12),g:t.chance(.5)?"m":"f"}):c<1.6&&n.offers.push({rugId:o.id,price:Math.round(Math.min(o.price,l)*t.range(.8,.95)/500)*500,buyer:t.int(12),g:t.chance(.5)?"m":"f",haggle:!0})}}function oh(n,e={}){let t=e.size||n.pick(Object.keys(sa)),i=sa[t],s=e.material||n.pick(Object.keys(Ui)),r=e.stains??n.weighted([0,1,2,3],l=>[2,4,3,1][l]),a=[];for(let l=0;l<r;l++)a.push({type:n.weighted(Fi,c=>c==="tea"||c==="grease"?3:c==="old"||c==="henna"?1:2),u:n.range(.15,.85),v:n.range(.12,.88),r:n.range(.14,.28),sev:n.range(.55,1)});let o={handwoven:.5,wool:.3,cotton:.25}[s]??.03;return{seed:n.int(1e9),sizeKey:t,w:i.w,h:i.h,material:s,pattern:e.pattern||(t==="prayer"?"prayer":n.pick(Cd)),dust:n.range(.25,.9),soil:n.range(.3,.85),deep:n.range(.15,.7),stains:a,unstable:n.chance(o)}}function Dd(n,e,t=!1){let i=Bi(n),s=t?"budget":e.weighted(Object.keys(Oi).filter(_=>Oi[_].minRep<=i),_=>Oi[_].weight),r=Oi[s],a=oh(e,t?{size:"small",material:"polypropylene",stains:1}:{size:e.pick(r.sizes),material:e.pick(r.mats)});t&&(a.unstable=!1,a.stains[0].type="tea");let o=Ui[a.material],l=sa[a.sizeKey].cls,c=or(n.day),h=!t&&e.chance((r.rush||.15)+(c==="preEid"||c==="preAdha"?.35:0)),u=mt.jobBase[l]+(o.delicate?mt.delicateFee:0)+a.stains.length*800;u=Math.round(u*r.budget*(h?1+mt.rushPct/100:1)/500)*500;let f=[];if(!t){let _=Pd.filter(m=>(m!=="stainfree"||a.stains.length)&&(m!=="dryfast"||h));if(o.delicate&&e.chance(.6)&&f.push("gentle"),e.chance(.55)){let m=e.pick(_);f.includes(m)||f.push(m)}}let p=a.w*a.h,d=Object.keys(To).filter(_=>To[_].minRep<=i);return{id:++n.jobNo,arch:s,g:e.chance(.5)?"m":"f",name:e.int(12),district:t?"nakheel":e.pick(d),spec:a,rush:h,fair:u,maxBudget:Math.round(u*e.range(1.05,1.35)/500)*500,requests:f,deadline:h?8:30,expires:h?1:3,par:Ao(a),waterBudget:Math.round(p*9),value:lh(a),price:0,inspected:!1,tested:!1}}function Ao(n){return Math.round(n.w*n.h*60+n.stains.length*15+40)}function lh(n){return Math.round(n.w*n.h*Ld*Ui[n.material].value/500)*500}function Ro(n,e,t,i=!1){let s=Oi[e.arch],r=Pn(e.id*7919+t+(i?13:0));if(t<=e.maxBudget)return{result:"accept",price:t};let a=t/e.maxBudget-1;if(i){let o=Ht(s.patience*.6+Bi(n)/200-a*2.2);return r.chance(o)?{result:"accept",price:t}:{result:"leave"}}return a>.15&&r.chance(Math.min(.85,a*(1.6-s.patience)))?{result:"leave"}:{result:"counter",price:Math.round(e.fair*.95/500)*500}}function aa(n,e){if(e.own||n.premises!=="home"&&!Fn(n,"tuktuk"))return 0;let t=Fn(n,"tuktuk")?.35:Fn(n,"trolley")?.8:1;return Math.round(To[e.district].travel*2*t*(n.today.events.includes("puncture")?2:1)*4)/4}function ch(n,e,t,i,s,r){let a=Oi[e.arch];for(let u in r.chemMl)n.stock[u]=Math.max(0,Math.round((n.stock[u]||0)-r.chemMl[u]));n.stats.water+=Math.round(r.waterL),r.machine&&(n.machine.cond=Math.max(0,n.machine.cond-(kn(n,"upkeep")?.012:.025))),n.hour+=aa(n,e)+Math.max(.75,i/100),Fn(n,"tuktuk")&&aa(n,e)>0&&ln(n,"fuel",-Math.min(n.cash,mt.fuelPerTrip),"#"+e.id),r.electric&&ln(n,"power",-Math.min(n.cash,mt.electricityPerJob),"#"+e.id);let o=0,l=0,c=0;if(e.own){let u=n.rugs.find(f=>f.id===e.rugId);u&&(u.clean=!0,u.score=t.total,u.stars=t.stars,u.status="gallery",u.damaged=t.damaged)}else{let u=t.damaged?0:t.total>=70?100:t.total>=55?60:30;o=Math.round(e.price*u/100/500)*500,t.total>=85&&(c=Math.round(e.price*(t.total>=95?.15:.08)/500)*500),t.damaged&&(l=Math.round(e.value*.5*(n.insured?.3:1)/500)*500,n.stats.damaged++);let f=Ht((t.total-a.expect)/(t.total<a.expect?5:8),-5,3.5)-(t.damaged?3:0)+(t.total>=70?.3:0);n.rep[a.track]=Math.max(-5,n.rep[a.track]+f)}n.stats.jobs++,t.total>=95&&n.stats.perfect++,n.stats.bestScore=Math.max(n.stats.bestScore,t.total),n.xp+=t.total;let h=!1;for(;n.xp>=150*(n.level+1);)n.xp-=150*(n.level+1),n.level++,n.sp++,h=!0;return n.orders=n.orders.filter(u=>u.id!==e.id),{pay:o,tip:c,claim:l,leveled:h,dryHours:s}}function ca(n,e,t){t.pay+t.tip>0&&ln(n,"job",t.pay+t.tip,"#"+e.id),t.claim>0&&ln(n,"claim",-Math.min(n.cash,t.claim),"#"+e.id)}function hh(n){let e={wages:0,staffIncome:0,rent:0,evicted:!1,sandouq:0,payout:0,insurance:0},t=sh(n);for(let i of["helper","cleaner"])if(n.staff[i]){let s=mt[i+"Wage"];if(ln(n,"wage",-s,i)){e.wages+=s;let r=n.staff[i],a=Ht(r.skill+t.range(-8,8),40,96),o=Math.round(mt.jobBase[i==="helper"?"S":"M"]*(a>=70?1:.7)/500)*500;ln(n,"staffjob",o,i),e.staffIncome+=o,n.rep.household=Math.max(-5,n.rep.household+(a-72)/40),r.skill=Math.min(92,r.skill+.4)}else delete n.staff[i],e.quit=i}if(n.day++,n.premises!=="home"&&n.day>=n.rentDue){let i=mt.premises[n.premises];if(ln(n,"rent",-i.rent,n.premises))e.rent=i.rent,n.missedRent=0;else if(++n.missedRent>=2){n.premises="home",n.staff={},n.missedRent=0,e.evicted=!0;for(let s of n.rugs)s.status==="for-sale"&&(s.status="gallery")}else e.rentMissed=!0;if(n.rentDue=n.day+mt.rentEveryDays,n.insured&&(ln(n,"insurance",-mt.insurance,"")?e.insurance=mt.insurance:n.insured=!1),n.sandouq&&n.sandouq.paid<n.sandouq.members){let s=n.sandouq;ln(n,"sandouq",-s.share,"share "+(s.paid+1))?(s.paid++,e.sandouq=s.share):s.missed=(s.missed||0)+1,s.paid===s.turn&&!s.received&&(ln(n,"sandouq",s.share*s.members,"payout"),s.received=!0,e.payout=s.share*s.members),s.paid>=s.members&&(n.sandouq=null)}}return ah(n),e}function Co(n,e){return Math.round(yn[e].price*(kn(n,"suppliers")?.85:1)*(n.today.events.includes("discount")?.75:1)/50)*50}function Ds(n,e){return n.level>=yn[e].unlock&&(e!=="acid"||kn(n,"acidrinse"))}function uh(n,e){return!Ds(n,e)||!ln(n,"supplies",-Co(n,e),e)?!1:(n.stock[e]=(n.stock[e]||0)+Rd,!0)}function Po(n,e){let t=Bn[e]||na[e];return!t||Fn(n,e)||!ln(n,"equipment",-t.price,e)?!1:(Bn[e]?n.tools[e]=1:n.gear[e]=1,!0)}function dh(n){return ln(n,"service",-mt.machineService,"rotary")?(n.machine.cond=1,!0):!1}function fh(n,e){let t=mt.premises[e];return!t||e===n.premises||Bi(n)<(t.needRep||0)||!ln(n,"deposit",-(t.deposit+t.rent),e)?!1:(n.premises=e,n.rentDue=n.day+mt.rentEveryDays,n.missedRent=0,!0)}function ph(n,e){return n.staff[e]||!mt.premises[n.premises].racks||!ln(n,"hire",-mt[e+"Hire"],e)?!1:(n.staff[e]={skill:e==="helper"?62:76},!0)}function mh(n,e){let t=Ps[e];return!t||n.skills[e]||n.sp<t.cost?!1:(n.sp-=t.cost,n.skills[e]=1,!0)}function gh(n,e=5e4){if(n.sandouq||n.premises==="home")return!1;let t=sh(n);return n.sandouq={share:e,members:6,paid:0,turn:2+t.int(3),received:!1},!0}function xh(n){return n.insured=!n.insured,n.insured}function yh(n,e,t=!1){return!t&&!ln(n,"brand",-mt.rebrandFee,"rebrand")?!1:(n.brand={...n.brand,...e},!0)}function Pm(n,e){let t=oh(e);t.dust=Math.max(t.dust,.6),t.soil=Math.max(t.soil,.55);let i=lh(t);return{id:"u"+n.day+"-"+e.int(1e6),spec:t,value:i,cost:Math.round(i*Id.buy*e.range(.8,1.2)/500)*500}}function _h(n,e){let t=n.market.findIndex(s=>s.id===e);if(t<0)return!1;let i=n.market[t];return ln(n,"stock",-i.cost,i.id)?(n.market.splice(t,1),n.rugs.push({id:i.id,spec:i.spec,value:i.value,cost:i.cost,clean:!1,status:"stock",ownership:"owned",day:n.day}),!0):!1}function lr(n,e){let t=or(n.day),i=e.damaged?.4:.55+(e.score||0)/100*.65;return Math.round(e.value*i*(t==="preEid"||t==="preAdha"?1.2:1)/500)*500}function Io(n,e,t){let i=n.rugs.find(s=>s.id===e);return!i||!i.clean||i.ownership!=="owned"||i.status==="sold"||!Number.isInteger(t)||t<=0?!1:(i.status="for-sale",i.price=t,!0)}function vh(n,e){let t=n.offers[e];if(!t)return!1;let i=n.rugs.find(s=>s.id===t.rugId);return!i||i.status!=="for-sale"?!1:(ln(n,"sale",t.price,i.id),i.status="sold",i.soldFor=t.price,n.stats.sold++,n.offers=n.offers.filter(s=>s.rugId!==t.rugId),n.rep.premium+=.3,!0)}function Mh(n,e){try{return e.setItem(ih,JSON.stringify(n)),!0}catch{return!1}}function bh(n){let e;try{e=n.getItem(ih)}catch{return null}if(!e)return null;try{return Nd(JSON.parse(e))}catch{return null}}function Nd(n){if(!n||typeof n!="object"||!Number.isInteger(n.cash)||!Array.isArray(n.ledger))return null;let e=oa(n.seed||1);for(let t in e)n[t]===void 0&&(n[t]=e[t]);for(let t in e.stats)n.stats[t]===void 0&&(n.stats[t]=e.stats[t]);for(let t in e.rep)typeof n.rep[t]!="number"&&(n.rep[t]=0);return n.v=nh,n}var ui=28,Im=["dust","soil","deep","stain","setf","wet","soap","foam","slurry","stress","bleed","heat","dwell","pass","napX","napY"];function Ud(n,e,t){let i=new Float32Array(e*t);for(let s=0;s<i.length;s++)i[s]=n();return(s,r)=>{let a=s*(e-1),o=r*(t-1),l=Math.floor(a),c=Math.floor(o),h=Math.min(e-1,l+1),u=Math.min(t-1,c+1),f=a-l,p=o-c,d=i[c*e+l],_=i[c*e+h],m=i[u*e+l],g=i[u*e+h];return(d+(_-d)*f)*(1-p)+(m+(g-m)*f)*p}}function ha(n){let e=Math.max(8,Math.round(n.w*ui)),t=Math.max(8,Math.round(n.h*ui)),i=e*t,s={spec:n,W:e,H:t,n:i,mat:Ui[n.material],time:0,shrink:0,diffuseT:0,stainType:new Uint8Array(i),chem:new Uint8Array(i),stats:{waterL:0,spillL:0,drainL:0,chemMl:{},strokes:0,hot:!1,harshChem:!1},drain:[]};for(let c of Im)s[c]=new Float32Array(i);let r=Pn(n.seed),a=Ud(r,6,8),o=Ud(r,14,18),l=r();for(let c=0;c<t;c++)for(let h=0;h<e;h++){let u=c*e+h,f=h/(e-1),p=c/(t-1),d=a(f,p)*.65+o(f,p)*.35,_=Math.exp(-Math.pow((f-.25-l*.5)*3,2));s.dust[u]=Ht(n.dust*(.55+d*.9)),s.soil[u]=Ht(n.soil*(.3+d*.6+_*.6)),s.deep[u]=Ht(n.deep*s.mat.deep*(.3+_*.7+d*.3));let m=r()*6.283;s.napX[u]=Math.cos(m)*.6,s.napY[u]=Math.sin(m)*.6}for(let c of n.stains||[]){let h=Fi.indexOf(c.type)+1,u=3+Math.floor(r()*3);for(let f=0;f<u;f++){let p=(c.u+(r()-.5)*c.r*.9/n.w)*(e-1),d=(c.v+(r()-.5)*c.r*.9/n.h)*(t-1),_=c.r*ui*(.45+r()*.55);os(s,p,d,_,(m,g)=>{let v=c.sev*Math.min(1,g*2.2);v>s.stain[m]&&(s.stain[m]=v,s.stainType[m]=h)})}}return s.initial=zi(s),s}function os(n,e,t,i,s){let r=Math.max(0,Math.floor(e-i)),a=Math.min(n.W-1,Math.ceil(e+i)),o=Math.max(0,Math.floor(t-i)),l=Math.min(n.H-1,Math.ceil(t+i)),c=i*i;for(let h=o;h<=l;h++)for(let u=r;u<=a;u++){let f=(u-e)*(u-e)+(h-t)*(h-t);f<c&&s(h*n.W+u,1-f/c,u,h)}}function Eh(n,e){let t={};for(let i=0;i<n.n;i+=3)n.soap[i]>.15&&n.chem[i]&&(t[n.chem[i]]=(t[n.chem[i]]||0)+1);for(let[i,s]of Ad){let r=i===e?s:s===e?i:null;if(r&&(t[ni.indexOf(r)+1]||0)>n.n/3*.02)return r}return null}function Lo(n,e,t,i,s,r={}){let a=t*ui,o=i*ui,l=e.radius*ui,c=n.mat,h=n.stats,u=r.pressure??.6,f=r.dx||0,p=r.dy||0,d=Math.hypot(f,p);d>1e-6&&(f/=d,p/=d);let _=Ht((Math.min(a+l,n.W)-Math.max(a-l,0))/(2*l))*Ht((Math.min(o+l,n.H)-Math.max(o-l,0))/(2*l));if(h.strokes+=s,e.kind==="dry")os(n,a,o,l,(m,g)=>{let v=n.wet[m]<.15?1:.08;n.dust[m]=Math.max(0,n.dust[m]-e.power*g*s*2.6*v),n.pass[m]+=g*s*.3});else if(e.kind==="spray"){let m=r.temp||0;h.waterL+=e.flow*s,h.spillL+=e.flow*s*(1-_),m===2&&(h.hot=!0),os(n,a,o,l,(g,v)=>{let b=e.rate*v*s;if(n.wet[g]=Math.min(1.5,n.wet[g]+b),n.dust[g]>.001){let P=Math.min(n.dust[g],b*4);n.dust[g]-=P,n.soil[g]=Math.min(1,n.soil[g]+P*.9)}let M=1-Math.min(.9,b*1.3);if(n.soap[g]*=M,n.slurry[g]*=M,n.foam[g]*=1-Math.min(.9,b*1.2),e.wash){let P=Math.min(n.soil[g],e.wash*v*s*c.release);n.soil[g]-=P,n.slurry[g]=Math.min(1,n.slurry[g]+P);let T=e.wash*1.5-c.tolerance;T>0&&(n.stress[g]=Math.min(1,n.stress[g]+T*v*s*.35))}m&&(n.heat[g]=Math.max(n.heat[g],m===2?1:.5))})}else if(e.kind==="chem"){let m=ni.indexOf(r.chem)+1;if(!m)return;let g=yn[r.chem];h.chemMl[r.chem]=(h.chemMl[r.chem]||0)+e.mlps*s,g.ph>9&&(h.harshChem=!0),os(n,a,o,l,(v,b)=>{n.chem[v]!==m&&(n.chem[v]=m,n.dwell[v]=0,n.soap[v]*=.5),n.soap[v]=Math.min(1,n.soap[v]+e.rate*b*s),n.wet[v]=Math.min(1.5,n.wet[v]+.12*b*s)})}else if(e.kind==="agitate"){let m=r.fast?1.3:1,g=e.harsh*(r.fast?1.2:1)*(.4+u*.6),v=0;if(os(n,a,o,l,(b,M,P,T)=>{let y=Math.min(1,n.wet[b]*2),E=Math.min(1,n.soap[b]*1.6),U=n.chem[b]?yn[ni[n.chem[b]-1]]:null,D=e.power*m*(.35+u*.9)*M*s,B=Math.min(n.soil[b],D*(.015+.985*y*(.2+.8*E*(U?U.soil:0)))*c.release*3.4);n.soil[b]-=B;let R=Math.min(n.deep[b],D*e.deep*y*E*(U?U.soil:0)*1.6);n.deep[b]-=R;let L=0;if(n.stain[b]>n.setf[b]&&U&&n.stainType[b]){let z=Fi[n.stainType[b]-1],O=ta[z],k=Ht(n.dwell[b]/U.dwellOpt,.2,1),te=O.warmHelps&&n.heat[b]>.3?1.4:1;L=Math.min(n.stain[b]-n.setf[b],D*U.compat[z]*k*y*E*te*6),n.stain[b]-=L}n.slurry[b]=Math.min(1,n.slurry[b]+(B+R+L)*.6),U&&(n.foam[b]=Math.min(1,n.foam[b]+D*E*y*U.foam*5)),n.dust[b]>0&&y<.15&&(n.dust[b]=Math.max(0,n.dust[b]-D*.15));let A=g-c.tolerance*(y>.25?1:.6);if(A>0&&(n.stress[b]=Math.min(1,n.stress[b]+A*M*s*1.2)),n.pass[b]+=M*s,e.machine&&M<.25&&n.foam[b]>.2&&(v+=n.foam[b]*s),e.machine){let z=P-a,O=T-o,k=Math.hypot(z,O)||1;n.napX[b]+=(-O/k-n.napX[b])*Math.min(1,M*s*6),n.napY[b]+=(z/k-n.napY[b])*Math.min(1,M*s*6)}else d>1e-6&&(n.napX[b]+=(f-n.napX[b])*Math.min(1,M*s*8),n.napY[b]+=(p-n.napY[b])*Math.min(1,M*s*8))}),v>0){let b=Math.min(.5,v/(l*l)*2);os(n,a,o,l*1.45,(M,P)=>{P<.52&&(n.foam[M]=Math.min(1,n.foam[M]+b*(.52-P)))})}}else if(e.kind==="extract"){let m=e.push&&d>1e-6?e.push:0,g=0,v=0,b=0;if(os(n,a,o,l,(M,P,T,y)=>{if(m&&(T-a)*f+(y-o)*p>l*.55)return;let E=n.wet[M];if(E<=e.floor){wh(n,M,f,p,P,s,d);return}let U=Math.max(e.floor,E-e.rate*(.5+u*.7)*P*s),D=(E-U)/E;g+=E-U,v+=n.slurry[M]*D,b+=n.foam[M]*Math.min(1,D*2.5),n.wet[M]=U,n.slurry[M]*=1-D,n.soap[M]*=1-D*.85,n.foam[M]*=1-Math.min(1,D*2.5),n.bleed[M]<.3&&(n.bleed[M]*=1-D*.6),wh(n,M,f,p,P,s,d)}),m&&g>0){let M=a+f*(l+1.5),P=o+p*(l+1.5),T=Math.max(1,Math.round(l*1.6)),y=0;for(let E=-T;E<=T;E++){let U=Math.round(M-p*E*l/T),D=Math.round(P+f*E*l/T),B=1/(2*T+1);if(U<0||D<0||U>=n.W||D>=n.H){y+=B;continue}let R=D*n.W+U;n.wet[R]=Math.min(1.5,n.wet[R]+g*m*B),n.slurry[R]=Math.min(1,n.slurry[R]+v*m*B),n.foam[R]=Math.min(1,n.foam[R]+b*.5*B)}if(y>0){let E=g*m*y*.02;n.stats.drainL+=E,n.drain.push([M/ui,P/ui,E,Math.min(1,v/Math.max(1e-6,g)*2)])}}}else e.kind==="groom"&&os(n,a,o,l,(m,g)=>wh(n,m,f,p,g*1.5,s,d))}function wh(n,e,t,i,s,r,a){if(a<1e-6)return;let o=Math.min(1,s*r*9);n.napX[e]+=(t-n.napX[e])*o,n.napY[e]+=(i-n.napY[e])*o}function Do(n,e){let t=n.mat,i=n.spec.unstable;n.time+=e;let s=Math.exp(-e*.12),r=Math.exp(-e/25),a=0;for(let o=0;o<n.n;o++){n.foam[o]*=s,n.heat[o]*=r;let l=n.wet[o];if(l>.1&&n.soap[o]>.05&&n.chem[o]){n.dwell[o]+=e;let c=yn[ni[n.chem[o]-1]];if(n.dwell[o]>c.dwellMax&&(n.stress[o]=Math.min(1,n.stress[o]+e*.0025*n.soap[o]*(c.ph>8?1.5:1))),c.ph>t.maxPH){let h=(c.ph-t.maxPH)*n.soap[o];n.stress[o]=Math.min(1,n.stress[o]+h*e*.004),n.bleed[o]=Math.min(1,n.bleed[o]+h*(1-t.fast)*e*(i?.03:.008))}c.rinseAid&&n.bleed[o]<.5&&(n.bleed[o]=Math.max(0,n.bleed[o]-e*.01))}n.heat[o]>.7&&l>.2?(a++,n.stainType[o]&&ta[Fi[n.stainType[o]-1]].heatSets&&(n.setf[o]=Math.min(n.stain[o],n.setf[o]+e*.25*n.stain[o])),n.bleed[o]=Math.min(1,n.bleed[o]+(1-t.fast)*e*(i?.05:.006))):i&&l>.6&&(n.bleed[o]=Math.min(1,n.bleed[o]+(1-t.fast)*e*.0012))}t.shrink&&a&&(n.shrink=Math.min(1,n.shrink+t.shrink*(a/n.n)*e*.03)),n.diffuseT+=e,n.diffuseT>.3&&(n.diffuseT=0,Fd(n,n.bleed,.18,.2))}function Fd(n,e,t,i){let{W:s,H:r,wet:a}=n;for(let o=1;o<r-1;o++)for(let l=1;l<s-1;l++){let c=o*s+l;if(a[c]<i)continue;let h=Math.max(e[c-1],e[c+1],e[c-s],e[c+s]);h>e[c]&&(e[c]+=(h-e[c])*t*.5)}}function Th(n,e){let t=zi(n),i={sun:1.7,shade:1,fans:2.3,rack:1.5}[e.method]||1,s=e.temp*(1-e.humid*.65);return Math.max(.5,t.wet*n.mat.absorb*16/(i*s*n.mat.dry))}function Ah(n,e,t,i){let s=1/(i-t),{W:r,H:a}=n,o=e.hours??Th(n,e);for(let l=0;l<a;l++)for(let c=0;c<r;c++){let h=l*r+c,u=Math.min(c,l,r-1-c,a-1-l)<3?1.6:1,f=n.wet[h],p=Math.max(0,f*(1-Math.min(1,s*u))),d=f-p,_=Math.min(n.deep[h],n.deep[h]*d*.75);n.deep[h]-=_,n.soil[h]=Math.min(1,n.soil[h]+_*.9);let m=n.slurry[h]*Math.min(1,s);n.slurry[h]-=m,n.soil[h]=Math.min(1,n.soil[h]+m*.75),n.foam[h]*=.5,n.spec.unstable&&f>.5&&o>8&&(n.bleed[h]=Math.min(1,n.bleed[h]+(1-n.mat.fast)*.02)),n.wet[h]=p}if(e.method==="sun"&&n.mat.fast<.5&&o>6&&(n.fade=Math.min(1,(n.fade||0)+.25/i)),e.dust&&t===i-1)for(let l=0;l<n.n;l++)n.dust[l]=Math.min(1,n.dust[l]+e.dust*.6);Fd(n,n.bleed,.2,.3)}function zi(n){let e={dust:0,soil:0,deep:0,stain:0,wet:0,soap:0,slurry:0,stress:0,bleed:0,foam:0,maxStress:0,dirt:0,edgeDirt:0,napX:0,napY:0,stainCells:0},{W:t,H:i,n:s}=n,r=0,a=4,o=6,l=new Float32Array(a*o),c=new Float32Array(a*o);for(let u=0;u<i;u++)for(let f=0;f<t;f++){let p=u*t+f;e.dust+=n.dust[p],e.soil+=n.soil[p],e.deep+=n.deep[p],e.stain+=n.stain[p],e.wet+=n.wet[p],e.soap+=n.soap[p],e.slurry+=n.slurry[p],e.stress+=n.stress[p],e.bleed+=n.bleed[p],e.foam+=n.foam[p],e.napX+=n.napX[p],e.napY+=n.napY[p],n.stress[p]>e.maxStress&&(e.maxStress=n.stress[p]),n.stain[p]>.12&&e.stainCells++;let d=Math.min(1,n.dust[p]+n.soil[p]+n.stain[p]*1.2);e.dirt+=d;let _=Math.min(o-1,Math.floor(u/i*o))*a+Math.min(a-1,Math.floor(f/t*a));l[_]+=d,c[_]++,Math.min(f,u,t-1-f,i-1-u)<3&&(e.edgeDirt+=d,r++)}for(let u of["dust","soil","deep","stain","wet","soap","slurry","stress","bleed","foam","dirt","napX","napY"])e[u]/=s;e.edgeDirt/=r||1,e.stainCells/=s;let h=0;for(let u=0;u<l.length;u++)h=Math.max(h,l[u]/(c[u]||1));return e.worstRegion=h,e.nap=Math.hypot(e.napX,e.napY),e.shrink=n.shrink,e.fade=n.fade||0,e}function Rh(n){let e=zi(n);return Ht(1-e.dirt/Math.max(.02,n.initial.dirt))}function Od(n,e,t){let i=zi(n),s=n.initial,r=Ht(i.dirt/Math.max(.02,s.dirt)),a=s.stain>.002?Ht(i.stain/s.stain):0,o=30*Ht(1-r*.8-a*.35)**1.3,l=Ht(i.stress*4+i.maxStress*.35+i.bleed*7+i.shrink*2.5+i.fade*.8),c=20*(1-l),u=15*(1-Ht((i.worstRegion-i.dirt)*3.5+Math.max(0,i.edgeDirt-i.dirt)*2.5))*Ht(1.15-r),f=Ht(10*(1-Ht((e.wet-.3)/.6))-Ht(e.soap*12)*5-Ht(e.slurry*10)*3,0,10),p=n.time/Math.max(1,t.par)-1,d=Ht(10*(1-Ht(p))-(t.late?5:0),0,10),_=10,m=[];for(let P of t.requests||[]){let T=!0;P==="nochem"?T=!n.stats.harshChem:P==="savewater"?T=n.stats.waterL<=t.waterBudget:P==="gentle"?T=i.stress<.01&&!n.stats.hot:P==="stainfree"?T=a<.12:P==="dryfast"?T=!t.late&&e.wet<.45:P==="tidy"&&(T=n.stats.spillL<3),T||(_-=10/t.requests.length,m.push(P))}let g=Ht(5-Ht(n.stats.spillL/12)*4-(1-Ht(i.nap*1.4))*1.5,0,5),v=o+c+u+f+d+_+g;c<8?v=Math.min(v,54):c<14&&(v=Math.min(v,69)),v=Math.round(Ht(v,0,100));let b=v>=95?5:v>=85?4:v>=70?3:v>=55?2:1,M=P=>Math.round(P*10)/10;return{total:v,stars:b,clean:M(o),safety:M(c),coverage:M(u),moisture:M(f),time:M(d),instr:M(Math.max(0,_)),site:M(g),failed:m,remain:r,stainLeft:a,harm:l,damaged:c<8,m:i}}var Mf=0,du=1,bf=2;var qs=1,Sf=2,Br=3,bs=0,An=1,hn=2,Ys=0,kr=1,fu=2,pu=3,mu=4,wf=5;var $s=100,Ef=101,Tf=102,Af=103,Rf=104,Cf=200,Pf=201,If=202,Lf=203,gu=204,xu=205,Df=206,Nf=207,Uf=208,Ff=209,Of=210,Bf=211,kf=212,zf=213,Hf=214,ol=0,ll=1,cl=2,wr=3,hl=4,ul=5,dl=6,fl=7,Gl=0,Gf=1,Vf=2,Ai=0,yu=1,_u=2,vu=3,eo=4,Mu=5,bu=6,Su=7;var wu=300,Zs=301,zr=302,Vl=303,Wl=304,ri=1e3,Mi=1001,pl=1002,Mn=1003,Wf=1004;var to=1005;var Tn=1006,Xl=1007;var Ki=1008;var zn=1009,Eu=1010,Tu=1011,Hr=1012,ql=1013,mi=1014,oi=1015,gi=1016,Yl=1017,$l=1018,Js=1020,Au=35902,Ru=35899,Cu=1021,Pu=1022,Jn=1023,Yi=1026,ji=1027,Zl=1028,Jl=1029,Ss=1030,Kl=1031;var jl=1033,no=33776,io=33777,so=33778,ro=33779,Ql=35840,ec=35841,tc=35842,nc=35843,ic=36196,sc=37492,rc=37496,ac=37488,oc=37489,ao=37490,lc=37491,cc=37808,hc=37809,uc=37810,dc=37811,fc=37812,pc=37813,mc=37814,gc=37815,xc=37816,yc=37817,_c=37818,vc=37819,Mc=37820,bc=37821,Sc=36492,wc=36494,Ec=36495,Tc=36283,Ac=36284,oo=36285,Rc=36286;var Sa=2300,ml=2301,rl=2302,jh=2303,Qh=2400,eu=2401,tu=2402;var Xf=3200;var lo=0,qf=1,Qi="",Kt="srgb",wa="srgb-linear",Ea="linear",Gt="srgb";var al=7680;var Yf=519,$f=512,Zf=513,Jf=514,Iu=515,Kf=516,jf=517,Lu=518,Du=519,Qf=35044;var Nu="300 es",si=2e3,Er=2001;function Lm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Dm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ta(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ep(){let n=Ta("canvas");return n.style.display="block",n}var Bd={},Tr=null;function Uu(...n){let e="THREE."+n.shift();Tr?Tr("log",e,...n):console.log(e,...n)}function tp(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function tt(...n){n=tp(n);let e="THREE."+n.shift();if(Tr)Tr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function rt(...n){n=tp(n);let e="THREE."+n.shift();if(Tr)Tr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ya(...n){let e=n.join(" ");e in Bd||(Bd[e]=!0,tt(...n))}function np(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var ip={[ol]:ol,[cl]:dl,[hl]:hl,[wr]:ul,[ll]:ll,[dl]:cl,[fl]:fl,[ul]:wr},bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kd=1234567,_a=Math.PI/180,ks=180/Math.PI;function Ks(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[t&63|128]+In[t>>8&255]+"-"+In[t>>16&255]+In[t>>24&255]+In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]).toLowerCase()}function vt(n,e,t){return Math.max(e,Math.min(t,n))}function Fu(n,e){return(n%e+e)%e}function Nm(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Um(n,e,t){return n!==e?(t-n)/(e-n):0}function va(n,e,t){return(1-t)*n+t*e}function Fm(n,e,t,i){return va(n,e,1-Math.exp(-t*i))}function Om(n,e=1){return e-Math.abs(Fu(n,e*2)-e)}function Bm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function km(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function zm(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Hm(n,e){return n+Math.random()*(e-n)}function Gm(n){return n*(.5-Math.random())}function Vm(n){n!==void 0&&(kd=n);let e=kd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Wm(n){return n*_a}function Xm(n){return n*ks}function qm(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Ym(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ou(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function $m(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),f=a((e-i)/2),p=r((i-e)/2),d=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*u,l*f,o*c);break;case"YZY":n.set(l*f,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*f,o*h,o*c);break;case"XZX":n.set(o*h,l*d,l*p,o*c);break;case"YXY":n.set(l*p,o*h,l*d,o*c);break;case"ZYZ":n.set(l*d,l*p,o*h,o*c);break;default:tt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Bu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sp(n,e){if(e.constructor===Float32Array)return n;let t=Bu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function rp(n,e){if(e.constructor===Float32Array)return n;let t=Bu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Gr={DEG2RAD:_a,RAD2DEG:ks,generateUUID:Ks,clamp:vt,euclideanModulo:Fu,mapLinear:Nm,inverseLerp:Um,lerp:va,damp:Fm,pingpong:Om,smoothstep:Bm,smootherstep:km,randInt:zm,randFloat:Hm,randFloatSpread:Gm,seededRandom:Vm,degToRad:Wm,radToDeg:Xm,isPowerOfTwo:qm,ceilPowerOfTwo:Ym,floorPowerOfTwo:Ou,setQuaternionFromProperEuler:$m,normalize:rp,denormalize:sp},Wu=class Wu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Wu.prototype.isVector2=!0;var de=Wu,Si=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[a+0],p=r[a+1],d=r[a+2],_=r[a+3];if(u!==_||l!==f||c!==p||h!==d){let m=l*f+c*p+h*d+u*_;m<0&&(f=-f,p=-p,d=-d,_=-_,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),b=Math.sin(v);g=Math.sin(g*v)/b,o=Math.sin(o*v)/b,l=l*g+f*o,c=c*g+p*o,h=h*g+d*o,u=u*g+_*o}else{l=l*g+f*o,c=c*g+p*o,h=h*g+d*o,u=u*g+_*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],f=r[a+1],p=r[a+2],d=r[a+3];return e[t]=o*d+h*u+l*p-c*f,e[t+1]=l*d+h*f+c*u-o*p,e[t+2]=c*d+h*p+o*f-l*u,e[t+3]=h*d-o*u-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),f=l(i/2),p=l(s/2),d=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"YXZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"ZXY":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"ZYX":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"YZX":this._x=f*h*u+c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u-f*p*d;break;case"XZY":this._x=f*h*u-c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u+f*p*d;break;default:tt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=i+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Xu=class Xu{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ch.copy(this).projectOnVector(e),this.sub(Ch)}reflect(e){return this.sub(Ch.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Xu.prototype.isVector3=!0;var F=Xu,Ch=new F,zd=new Si,qu=class qu{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],p=i[5],d=i[8],_=s[0],m=s[3],g=s[6],v=s[1],b=s[4],M=s[7],P=s[2],T=s[5],y=s[8];return r[0]=a*_+o*v+l*P,r[3]=a*m+o*b+l*T,r[6]=a*g+o*M+l*y,r[1]=c*_+h*v+u*P,r[4]=c*m+h*b+u*T,r[7]=c*g+h*M+u*y,r[2]=f*_+p*v+d*P,r[5]=f*m+p*b+d*T,r[8]=f*g+p*M+d*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,p=c*r-a*l,d=t*u+i*f+s*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/d;return e[0]=u*_,e[1]=(s*c-h*i)*_,e[2]=(o*i-s*a)*_,e[3]=f*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=p*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ya("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ph.makeScale(e,t)),this}rotate(e){return ya("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ph.makeRotation(-e)),this}translate(e,t){return ya("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ph.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};qu.prototype.isMatrix3=!0;var ot=qu,Ph=new ot,Hd=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gd=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zm(){let n={enabled:!0,workingColorSpace:wa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Gt&&(s.r=qi(s.r),s.g=qi(s.g),s.b=qi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Gt&&(s.r=Sr(s.r),s.g=Sr(s.g),s.b=Sr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qi?Ea:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[wa]:{primaries:e,whitePoint:i,transfer:Ea,toXYZ:Hd,fromXYZ:Gd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Kt},outputColorSpaceConfig:{drawingBufferColorSpace:Kt}},[Kt]:{primaries:e,whitePoint:i,transfer:Gt,toXYZ:Hd,fromXYZ:Gd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Kt}}}),n}var Tt=Zm();function qi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Sr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var cr,gl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{cr===void 0&&(cr=Ta("canvas")),cr.width=e.width,cr.height=e.height;let s=cr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=cr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ta("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=qi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(qi(t[i]/255)*255):t[i]=qi(t[i]);return{data:t,width:e.width,height:e.height}}else return tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Jm=0,Ar=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=Ks(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ih(s[a].image)):r.push(Ih(s[a]))}else r=Ih(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Ih(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?gl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(tt("Texture: Unable to serialize Texture."),{})}var Km=0,Lh=new F,On=class n extends bi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Mi,s=Mi,r=Tn,a=Ki,o=Jn,l=zn,c=n.DEFAULT_ANISOTROPY,h=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=Ks(),this.name="",this.source=new Ar(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Lh).x}get height(){return this.source.getSize(Lh).y}get depth(){return this.source.getSize(Lh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){tt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ri:e.x=e.x-Math.floor(e.x);break;case Mi:e.x=e.x<0?0:1;break;case pl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ri:e.y=e.y-Math.floor(e.y);break;case Mi:e.y=e.y<0?0:1;break;case pl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=wu;On.DEFAULT_ANISOTROPY=1;var Yu=class Yu{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],d=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(d-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(d+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,M=(p+1)/2,P=(g+1)/2,T=(h+f)/4,y=(u+_)/4,E=(d+m)/4;return b>M&&b>P?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=T/i,r=y/i):M>P?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=T/s,r=E/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=y/r,s=E/r),this.set(i,s,r,t),this}let v=Math.sqrt((m-d)*(m-d)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-d)/v,this.y=(u-_)/v,this.z=(f-h)/v,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this.w=vt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this.w=vt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Yu.prototype.isVector4=!0;var qt=Yu,xl=class extends bi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new qt(0,0,e,t),this.scissorTest=!1,this.viewport=new qt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new On({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ar(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xn=class extends xl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Aa=class extends On{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var yl=class extends On{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Hl=class Hl{constructor(e,t,i,s,r,a,o,l,c,h,u,f,p,d,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,u,f,p,d,_,m)}set(e,t,i,s,r,a,o,l,c,h,u,f,p,d,_,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=p,g[7]=d,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Hl().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/hr.setFromMatrixColumn(e,0).length(),r=1/hr.setFromMatrixColumn(e,1).length(),a=1/hr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,p=a*u,d=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+d*c,t[5]=f-_*c,t[9]=-o*l,t[2]=_-f*c,t[6]=d+p*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,p=l*u,d=c*h,_=c*u;t[0]=f+_*o,t[4]=d*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-d,t[6]=_+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,p=l*u,d=c*h,_=c*u;t[0]=f-_*o,t[4]=-a*u,t[8]=d+p*o,t[1]=p+d*o,t[5]=a*h,t[9]=_-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,p=a*u,d=o*h,_=o*u;t[0]=l*h,t[4]=d*c-p,t[8]=f*c+_,t[1]=l*u,t[5]=_*c+f,t[9]=p*c-d,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,p=a*c,d=o*l,_=o*c;t[0]=l*h,t[4]=_-f*u,t[8]=d*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+d,t[10]=f-_*u}else if(e.order==="XZY"){let f=a*l,p=a*c,d=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+_,t[5]=a*h,t[9]=p*u-d,t[2]=d*u-p,t[6]=o*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jm,e,Qm)}lookAt(e,t,i){let s=this.elements;return Gn.subVectors(e,t),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),ls.crossVectors(i,Gn),ls.lengthSq()===0&&(Math.abs(i.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),ls.crossVectors(i,Gn)),ls.normalize(),No.crossVectors(Gn,ls),s[0]=ls.x,s[4]=No.x,s[8]=Gn.x,s[1]=ls.y,s[5]=No.y,s[9]=Gn.y,s[2]=ls.z,s[6]=No.z,s[10]=Gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],p=i[13],d=i[2],_=i[6],m=i[10],g=i[14],v=i[3],b=i[7],M=i[11],P=i[15],T=s[0],y=s[4],E=s[8],U=s[12],D=s[1],B=s[5],R=s[9],L=s[13],A=s[2],z=s[6],O=s[10],k=s[14],te=s[3],V=s[7],W=s[11],ee=s[15];return r[0]=a*T+o*D+l*A+c*te,r[4]=a*y+o*B+l*z+c*V,r[8]=a*E+o*R+l*O+c*W,r[12]=a*U+o*L+l*k+c*ee,r[1]=h*T+u*D+f*A+p*te,r[5]=h*y+u*B+f*z+p*V,r[9]=h*E+u*R+f*O+p*W,r[13]=h*U+u*L+f*k+p*ee,r[2]=d*T+_*D+m*A+g*te,r[6]=d*y+_*B+m*z+g*V,r[10]=d*E+_*R+m*O+g*W,r[14]=d*U+_*L+m*k+g*ee,r[3]=v*T+b*D+M*A+P*te,r[7]=v*y+b*B+M*z+P*V,r[11]=v*E+b*R+M*O+P*W,r[15]=v*U+b*L+M*k+P*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],p=e[14],d=e[3],_=e[7],m=e[11],g=e[15],v=l*p-c*f,b=o*p-c*u,M=o*f-l*u,P=a*p-c*h,T=a*f-l*h,y=a*u-o*h;return t*(_*v-m*b+g*M)-i*(d*v-m*P+g*T)+s*(d*b-_*P+g*y)-r*(d*M-_*T+m*y)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],p=e[11],d=e[12],_=e[13],m=e[14],g=e[15],v=t*o-i*a,b=t*l-s*a,M=t*c-r*a,P=i*l-s*o,T=i*c-r*o,y=s*c-r*l,E=h*_-u*d,U=h*m-f*d,D=h*g-p*d,B=u*m-f*_,R=u*g-p*_,L=f*g-p*m,A=v*L-b*R+M*B+P*D-T*U+y*E;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/A;return e[0]=(o*L-l*R+c*B)*z,e[1]=(s*R-i*L-r*B)*z,e[2]=(_*y-m*T+g*P)*z,e[3]=(f*T-u*y-p*P)*z,e[4]=(l*D-a*L-c*U)*z,e[5]=(t*L-s*D+r*U)*z,e[6]=(m*M-d*y-g*b)*z,e[7]=(h*y-f*M+p*b)*z,e[8]=(a*R-o*D+c*E)*z,e[9]=(i*D-t*R-r*E)*z,e[10]=(d*T-_*M+g*v)*z,e[11]=(u*M-h*T-p*v)*z,e[12]=(o*U-a*B-l*E)*z,e[13]=(t*B-i*U+s*E)*z,e[14]=(_*b-d*P-m*v)*z,e[15]=(h*P-u*b+f*v)*z,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,p=r*h,d=r*u,_=a*h,m=a*u,g=o*u,v=l*c,b=l*h,M=l*u,P=i.x,T=i.y,y=i.z;return s[0]=(1-(_+g))*P,s[1]=(p+M)*P,s[2]=(d-b)*P,s[3]=0,s[4]=(p-M)*T,s[5]=(1-(f+g))*T,s[6]=(m+v)*T,s[7]=0,s[8]=(d+b)*y,s[9]=(m-v)*y,s[10]=(1-(f+_))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=hr.set(s[0],s[1],s[2]).length(),o=hr.set(s[4],s[5],s[6]).length(),l=hr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),di.copy(this);let c=1/a,h=1/o,u=1/l;return di.elements[0]*=c,di.elements[1]*=c,di.elements[2]*=c,di.elements[4]*=h,di.elements[5]*=h,di.elements[6]*=h,di.elements[8]*=u,di.elements[9]*=u,di.elements[10]*=u,t.setFromRotationMatrix(di),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=si,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),p=(i+s)/(i-s),d,_;if(l)d=r/(a-r),_=a*r/(a-r);else if(o===si)d=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Er)d=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=si,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),f=-(t+e)/(t-e),p=-(i+s)/(i-s),d,_;if(l)d=1/(a-r),_=a/(a-r);else if(o===si)d=-2/(a-r),_=-(a+r)/(a-r);else if(o===Er)d=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Hl.prototype.isMatrix4=!0;var Vt=Hl,hr=new F,di=new Vt,jm=new F(0,0,0),Qm=new F(1,1,1),ls=new F,No=new F,Gn=new F,Vd=new Vt,Wd=new Si,wi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(vt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-vt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Vd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wd.setFromEuler(this),this.setFromQuaternion(Wd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wi.DEFAULT_ORDER="XYZ";var Rr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},e0=0,Xd=new F,ur=new Si,Hi=new Vt,Uo=new F,ua=new F,t0=new F,n0=new Si,qd=new F(1,0,0),Yd=new F(0,1,0),$d=new F(0,0,1),Zd={type:"added"},i0={type:"removed"},dr={type:"childadded",child:null},Dh={type:"childremoved",child:null},Yt=class n extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=Ks(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new F,t=new wi,i=new Si,s=new F(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Vt},normalMatrix:{value:new ot}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ur.setFromAxisAngle(e,t),this.quaternion.multiply(ur),this}rotateOnWorldAxis(e,t){return ur.setFromAxisAngle(e,t),this.quaternion.premultiply(ur),this}rotateX(e){return this.rotateOnAxis(qd,e)}rotateY(e){return this.rotateOnAxis(Yd,e)}rotateZ(e){return this.rotateOnAxis($d,e)}translateOnAxis(e,t){return Xd.copy(e).applyQuaternion(this.quaternion),this.position.add(Xd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qd,e)}translateY(e){return this.translateOnAxis(Yd,e)}translateZ(e){return this.translateOnAxis($d,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Uo.copy(e):Uo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ua.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(ua,Uo,this.up):Hi.lookAt(Uo,ua,this.up),this.quaternion.setFromRotationMatrix(Hi),s&&(Hi.extractRotation(s.matrixWorld),ur.setFromRotationMatrix(Hi),this.quaternion.premultiply(ur.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zd),dr.child=e,this.dispatchEvent(dr),dr.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(i0),Dh.child=e,this.dispatchEvent(Dh),Dh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zd),dr.child=e,this.dispatchEvent(dr),dr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,e,t0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,n0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),p=a(e.animations),d=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),d.length>0&&(i.nodes=d)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Yt.DEFAULT_UP=new F(0,1,0);Yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gt=class extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},s0={type:"move"},Cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,i),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,d=.005;c.inputState.pinching&&f>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(s0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new gt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},ap={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cs={h:0,s:0,l:0},Fo={h:0,s:0,l:0};function Nh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var $e=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Tt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Tt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Tt.workingColorSpace){if(e=Fu(e,1),t=vt(t,0,1),i=vt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Nh(a,r,e+1/3),this.g=Nh(a,r,e),this.b=Nh(a,r,e-1/3)}return Tt.colorSpaceToWorking(this,s),this}setStyle(e,t=Kt){function i(r){r!==void 0&&parseFloat(r)<1&&tt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:tt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kt){let i=ap[e.toLowerCase()];return i!==void 0?this.setHex(i,t):tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}copyLinearToSRGB(e){return this.r=Sr(e.r),this.g=Sr(e.g),this.b=Sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kt){return Tt.workingToColorSpace(Ln.copy(this),e),Math.round(vt(Ln.r*255,0,255))*65536+Math.round(vt(Ln.g*255,0,255))*256+Math.round(vt(Ln.b*255,0,255))}getHexString(e=Kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Tt.workingColorSpace){Tt.workingToColorSpace(Ln.copy(this),t);let i=Ln.r,s=Ln.g,r=Ln.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Tt.workingColorSpace){return Tt.workingToColorSpace(Ln.copy(this),t),e.r=Ln.r,e.g=Ln.g,e.b=Ln.b,e}getStyle(e=Kt){Tt.workingToColorSpace(Ln.copy(this),e);let t=Ln.r,i=Ln.g,s=Ln.b;return e!==Kt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(cs),this.setHSL(cs.h+e,cs.s+t,cs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(cs),e.getHSL(Fo);let i=va(cs.h,Fo.h,t),s=va(cs.s,Fo.s,t),r=va(cs.l,Fo.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new $e;$e.NAMES=ap;var Ra=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new $e(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},zs=class extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wi,this.environmentIntensity=1,this.environmentRotation=new wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},fi=new F,Gi=new F,Uh=new F,Vi=new F,fr=new F,pr=new F,Jd=new F,Fh=new F,Oh=new F,Bh=new F,kh=new qt,zh=new qt,Hh=new qt,fs=class n{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),fi.subVectors(e,t),s.cross(fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){fi.subVectors(s,t),Gi.subVectors(i,t),Uh.subVectors(e,t);let a=fi.dot(fi),o=fi.dot(Gi),l=fi.dot(Uh),c=Gi.dot(Gi),h=Gi.dot(Uh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-o*h)*f,d=(a*h-o*l)*f;return r.set(1-p-d,d,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vi.x),l.addScaledVector(a,Vi.y),l.addScaledVector(o,Vi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return kh.setScalar(0),zh.setScalar(0),Hh.setScalar(0),kh.fromBufferAttribute(e,t),zh.fromBufferAttribute(e,i),Hh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(kh,r.x),a.addScaledVector(zh,r.y),a.addScaledVector(Hh,r.z),a}static isFrontFacing(e,t,i,s){return fi.subVectors(i,t),Gi.subVectors(e,t),fi.cross(Gi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fi.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),fi.cross(Gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;fr.subVectors(s,i),pr.subVectors(r,i),Fh.subVectors(e,i);let l=fr.dot(Fh),c=pr.dot(Fh);if(l<=0&&c<=0)return t.copy(i);Oh.subVectors(e,s);let h=fr.dot(Oh),u=pr.dot(Oh);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(fr,a);Bh.subVectors(e,r);let p=fr.dot(Bh),d=pr.dot(Bh);if(d>=0&&p<=d)return t.copy(r);let _=p*c-l*d;if(_<=0&&c>=0&&d<=0)return o=c/(c-d),t.copy(i).addScaledVector(pr,o);let m=h*d-p*u;if(m<=0&&u-h>=0&&p-d>=0)return Jd.subVectors(r,s),o=(u-h)/(u-h+(p-d)),t.copy(s).addScaledVector(Jd,o);let g=1/(m+_+f);return a=_*g,o=f*g,t.copy(i).addScaledVector(fr,a).addScaledVector(pr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ei=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,pi):pi.fromBufferAttribute(r,a),pi.applyMatrix4(e.matrixWorld),this.expandByPoint(pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Oo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Oo.copy(i.boundingBox)),Oo.applyMatrix4(e.matrixWorld),this.union(Oo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pi),pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(da),Bo.subVectors(this.max,da),mr.subVectors(e.a,da),gr.subVectors(e.b,da),xr.subVectors(e.c,da),hs.subVectors(gr,mr),us.subVectors(xr,gr),Ns.subVectors(mr,xr);let t=[0,-hs.z,hs.y,0,-us.z,us.y,0,-Ns.z,Ns.y,hs.z,0,-hs.x,us.z,0,-us.x,Ns.z,0,-Ns.x,-hs.y,hs.x,0,-us.y,us.x,0,-Ns.y,Ns.x,0];return!Gh(t,mr,gr,xr,Bo)||(t=[1,0,0,0,1,0,0,0,1],!Gh(t,mr,gr,xr,Bo))?!1:(ko.crossVectors(hs,us),t=[ko.x,ko.y,ko.z],Gh(t,mr,gr,xr,Bo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Wi=[new F,new F,new F,new F,new F,new F,new F,new F],pi=new F,Oo=new Ei,mr=new F,gr=new F,xr=new F,hs=new F,us=new F,Ns=new F,da=new F,Bo=new F,ko=new F,Us=new F;function Gh(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Us.fromArray(n,r);let o=s.x*Math.abs(Us.x)+s.y*Math.abs(Us.y)+s.z*Math.abs(Us.z),l=e.dot(Us),c=t.dot(Us),h=i.dot(Us);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var fn=new F,zo=new de,r0=0,vn=class extends bi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:r0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Qf,this.updateRanges=[],this.gpuType=oi,this.version=0,this._normalizationScale=e!==void 0?Bu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)zo.fromBufferAttribute(this,t),zo.applyMatrix3(e),this.setXY(t,zo.x,zo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix3(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):sp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):rp(e,this.array)}};var Ca=class extends vn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Pa=class extends vn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Mt=class extends vn{constructor(e,t,i){super(new Float32Array(e),t,i)}},a0=new Ei,fa=new F,Vh=new F,$i=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):a0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fa.subVectors(e,this.center);let t=fa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(fa,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fa.copy(e.center).add(Vh)),this.expandByPoint(fa.copy(e.center).sub(Vh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},o0=0,ii=new Vt,Wh=new Yt,yr=new F,Vn=new Ei,pa=new Ei,_n=new F,cn=class n extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=Ks(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Lm(e)?Pa:Ca)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ot().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,i){return ii.makeTranslation(e,t,i),this.applyMatrix4(ii),this}scale(e,t,i){return ii.makeScale(e,t,i),this.applyMatrix4(ii),this}lookAt(e){return Wh.lookAt(e),Wh.updateMatrix(),this.applyMatrix4(Wh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yr).negate(),this.translate(yr.x,yr.y,yr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Mt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Vn.setFromBufferAttribute(r),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,Vn.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let i=this.boundingSphere.center;if(Vn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];pa.setFromBufferAttribute(o),this.morphTargetsRelative?(_n.addVectors(Vn.min,pa.min),Vn.expandByPoint(_n),_n.addVectors(Vn.max,pa.max),Vn.expandByPoint(_n)):(Vn.expandByPoint(pa.min),Vn.expandByPoint(pa.max))}Vn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)_n.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(_n));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)_n.fromBufferAttribute(o,c),l&&(yr.fromBufferAttribute(e,c),_n.add(yr)),s=Math.max(s,i.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new vn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let U=0;U<i.count;U++)o[U]=new F,l[U]=new F;let h=new F,u=new F,f=new F,p=new de,d=new de,_=new de,m=new F,g=new F;function v(U,D,B){c[U]=c[D]=c[B]=1,h.fromBufferAttribute(i,U),u.fromBufferAttribute(i,D),f.fromBufferAttribute(i,B),p.fromBufferAttribute(r,U),d.fromBufferAttribute(r,D),_.fromBufferAttribute(r,B),u.sub(h),f.sub(h),d.sub(p),_.sub(p);let R=1/(d.x*_.y-_.x*d.y);isFinite(R)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(f,-d.y).multiplyScalar(R),g.copy(f).multiplyScalar(d.x).addScaledVector(u,-_.x).multiplyScalar(R),o[U].add(m),o[D].add(m),o[B].add(m),l[U].add(g),l[D].add(g),l[B].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let U=0,D=b.length;U<D;++U){let B=b[U],R=B.start,L=B.count;for(let A=R,z=R+L;A<z;A+=3)v(e.getX(A+0),e.getX(A+1),e.getX(A+2))}let M=new F,P=new F,T=new F,y=new F;function E(U){T.fromBufferAttribute(s,U),y.copy(T);let D=o[U];M.copy(D),M.sub(T.multiplyScalar(T.dot(D))).normalize(),P.crossVectors(y,D);let R=P.dot(l[U])<0?-1:1;a.setXYZW(U,M.x,M.y,M.z,R)}for(let U=0,D=i.count;U<D;++U)c[U]&&E(U);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new vn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(e)for(let f=0,p=e.count;f<p;f+=3){let d=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,d),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,d),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(d,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)_n.fromBufferAttribute(e,t),_n.normalize(),e.setXYZ(t,_n.x,_n.y,_n.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),p=0,d=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*h;for(let g=0;g<h;g++)f[d++]=c[p++]}return new vn(f,h,u)}if(this.index===null)return tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=e(f,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Xh=new F,l0=new F,c0=new ot,Wn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Xh.subVectors(i,t).cross(l0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Xh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||c0.getNormalMatrix(e),s=this.coplanarPoint(Xh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},h0=0,Ti=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:h0++}),this.uuid=Ks(),this.name="",this.type="Material",this.blending=kr,this.side=bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gu,this.blendDst=xu,this.blendEquation=$s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=al,this.stencilZFail=al,this.stencilZPass=al,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){tt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new $e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Wn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new de().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new de().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Xi=new F,qh=new F,Ho=new F,Go=new F,Pr=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xi.copy(this.origin).addScaledVector(this.direction,t),Xi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){qh.copy(e).add(t).multiplyScalar(.5),Ho.copy(t).sub(e).normalize(),Go.copy(this.origin).sub(qh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ho),o=Go.dot(this.direction),l=-Go.dot(Ho),c=Go.lengthSq(),h=Math.abs(1-a*a),u,f,p,d;if(h>0)if(u=a*l-o,f=a*o-l,d=r*h,u>=0)if(f>=-d)if(f<=d){let _=1/h;u*=_,f*=_,p=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-d?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=d?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(qh).addScaledVector(Ho,f),p}intersectSphere(e,t){if(e.radius<0)return null;Xi.subVectors(e.center,this.origin);let i=Xi.dot(this.direction),s=Xi.dot(Xi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Xi)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,f=e.y-a.y,p=e.z-a.z,d=t.x-a.x,_=t.y-a.y,m=t.z-a.z,g=i.x-a.x,v=i.y-a.y,b=i.z-a.z,M=Math.abs(l),P=Math.abs(c),T=Math.abs(h),y,E,U,D,B,R,L,A,z,O,k,te;if(M>=P&&M>=T?(U=l,R=u,z=d,te=g,l>=0?(y=c,E=h,D=f,B=p,L=_,A=m,O=v,k=b):(y=h,E=c,D=p,B=f,L=m,A=_,O=b,k=v)):P>=T?(U=c,R=f,z=_,te=v,c>=0?(y=h,E=l,D=p,B=u,L=m,A=d,O=b,k=g):(y=l,E=h,D=u,B=p,L=d,A=m,O=g,k=b)):(U=h,R=p,z=m,te=b,h>=0?(y=l,E=c,D=u,B=f,L=d,A=_,O=g,k=v):(y=c,E=l,D=f,B=u,L=_,A=d,O=v,k=g)),U===0)return null;let V=y/U,W=E/U,ee=1/U,ce=D-V*R,Pe=B-W*R,j=L-V*z,ge=A-W*z,De=O-V*te,We=k-W*te,Ce=De*ge-We*j,Je=ce*We-Pe*De,Bt=j*Pe-ge*ce;if(s){if(Ce<0||Je<0||Bt<0)return null}else if((Ce<0||Je<0||Bt<0)&&(Ce>0||Je>0||Bt>0))return null;let qe=Ce+Je+Bt;if(qe===0)return null;let ht=ee*(Ce*R+Je*z+Bt*te);return(qe>0?ht<0:ht>0)?null:this.at(ht/qe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qn=class extends Ti{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.combine=Gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Kd=new Vt,Fs=new Pr,Vo=new $i,jd=new F,Wo=new F,Xo=new F,qo=new F,Yh=new F,Yo=new F,Qd=new F,$o=new F,Rt=class extends Yt{constructor(e=new cn,t=new qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Yo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Yh.fromBufferAttribute(u,e),a?Yo.addScaledVector(Yh,h):Yo.addScaledVector(Yh.sub(t),h))}t.add(Yo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Vo.copy(i.boundingSphere),Vo.applyMatrix4(r),Fs.copy(e.ray).recast(e.near),!(Vo.containsPoint(Fs.origin)===!1&&(Fs.intersectSphere(Vo,jd)===null||Fs.origin.distanceToSquared(jd)>(e.far-e.near)**2))&&(Kd.copy(r).invert(),Fs.copy(e.ray).applyMatrix4(Kd),!(i.boundingBox!==null&&Fs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Fs)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,_=f.length;d<_;d++){let m=f[d],g=a[m.materialIndex],v=Math.max(m.start,p.start),b=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let M=v,P=b;M<P;M+=3){let T=o.getX(M),y=o.getX(M+1),E=o.getX(M+2);s=Zo(this,g,e,i,c,h,u,T,y,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let d=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=d,g=_;m<g;m+=3){let v=o.getX(m),b=o.getX(m+1),M=o.getX(m+2);s=Zo(this,a,e,i,c,h,u,v,b,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,_=f.length;d<_;d++){let m=f[d],g=a[m.materialIndex],v=Math.max(m.start,p.start),b=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=v,P=b;M<P;M+=3){let T=M,y=M+1,E=M+2;s=Zo(this,g,e,i,c,h,u,T,y,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let d=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=d,g=_;m<g;m+=3){let v=m,b=m+1,M=m+2;s=Zo(this,a,e,i,c,h,u,v,b,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function u0(n,e,t,i,s,r,a,o){let l;if(e.side===An?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===bs,o),l===null)return null;$o.copy(o),$o.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo($o);return c<t.near||c>t.far?null:{distance:c,point:$o.clone(),object:n}}function Zo(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Wo),n.getVertexPosition(l,Xo),n.getVertexPosition(c,qo);let h=u0(n,e,t,i,Wo,Xo,qo,Qd);if(h){let u=new F;fs.getBarycoord(Qd,Wo,Xo,qo,u),s&&(h.uv=fs.getInterpolatedAttribute(s,o,l,c,u,new de)),r&&(h.uv1=fs.getInterpolatedAttribute(r,o,l,c,u,new de)),a&&(h.normal=fs.getInterpolatedAttribute(a,o,l,c,u,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new F,materialIndex:0};fs.getNormal(Wo,Xo,qo,f.normal),h.face=f,h.barycoord=u}return h}var Hs=class extends On{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Mn,h=Mn,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ia=class extends vn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_r=new Vt,ef=new Vt,Jo=[],tf=new Ei,d0=new Vt,ma=new Rt,ga=new $i,ai=class extends Rt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ia(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,d0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ei),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,_r),tf.copy(e.boundingBox).applyMatrix4(_r),this.boundingBox.union(tf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new $i),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,_r),ga.copy(e.boundingSphere).applyMatrix4(_r),this.boundingSphere.union(ga)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(ma.geometry=this.geometry,ma.material=this.material,ma.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ga.copy(this.boundingSphere),ga.applyMatrix4(i),e.ray.intersectsSphere(ga)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_r),ef.multiplyMatrices(i,_r),ma.matrixWorld=ef,ma.raycast(e,Jo);for(let a=0,o=Jo.length;a<o;a++){let l=Jo[a];l.instanceId=r,l.object=this,t.push(l)}Jo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ia(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Hs(new Float32Array(s*this.count),s,this.count,Zl,oi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Os=new $i,f0=new de(.5,.5),Ko=new F,ps=class{constructor(e=new Wn,t=new Wn,i=new Wn,s=new Wn,r=new Wn,a=new Wn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=si,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],p=r[7],d=r[8],_=r[9],m=r[10],g=r[11],v=r[12],b=r[13],M=r[14],P=r[15];if(s[0].setComponents(c-a,p-h,g-d,P-v).normalize(),s[1].setComponents(c+a,p+h,g+d,P+v).normalize(),s[2].setComponents(c+o,p+u,g+_,P+b).normalize(),s[3].setComponents(c-o,p-u,g-_,P-b).normalize(),i)s[4].setComponents(l,f,m,M).normalize(),s[5].setComponents(c-l,p-f,g-m,P-M).normalize();else if(s[4].setComponents(c-l,p-f,g-m,P-M).normalize(),t===si)s[5].setComponents(c+l,p+f,g+m,P+M).normalize();else if(t===Er)s[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Os)}intersectsSprite(e){Os.center.set(0,0,0);let t=f0.distanceTo(e.center);return Os.radius=.7071067811865476+t,Os.applyMatrix4(e.matrixWorld),this.intersectsSphere(Os)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ko.x=s.normal.x>0?e.max.x:e.min.x,Ko.y=s.normal.y>0?e.max.y:e.min.y,Ko.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ko)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},nf=new Vt,_l=class n{constructor(){this.coordinateSystem=si,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];nf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ps),i[s].setFromProjectionMatrix(nf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ps),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var vl=class extends Ti{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},sf=new Vt,nu=new Pr,jo=new $i,Qo=new F,La=class extends Yt{constructor(e=new cn,t=new vl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),jo.copy(i.boundingSphere),jo.applyMatrix4(s),jo.radius+=r,e.ray.intersectsSphere(jo)===!1)return;sf.copy(s).invert(),nu.copy(e.ray).applyMatrix4(sf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let d=f,_=p;d<_;d++){let m=c.getX(d);Qo.fromBufferAttribute(u,m),rf(Qo,m,l,s,e,t,this)}}else{let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let d=f,_=p;d<_;d++)Qo.fromBufferAttribute(u,d),rf(Qo,d,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function rf(n,e,t,i,s,r,a){let o=nu.distanceSqToPoint(n);if(o<t){let l=new F;nu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Da=class extends On{constructor(e=[],t=Zs,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},pn=class extends On{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Zi=class extends On{constructor(e,t,i=mi,s,r,a,o=Mn,l=Mn,c,h=Yi,u=1){if(h!==Yi&&h!==ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ar(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Na=class extends Zi{constructor(e,t=mi,i=Zs,s,r,a=Mn,o=Mn,l,c=Yi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ua=class extends On{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},jt=class n extends cn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,p=0;d("z","y","x",-1,-1,i,t,e,a,r,0),d("z","y","x",1,-1,i,t,-e,a,r,1),d("x","z","y",1,1,e,i,t,s,a,2),d("x","z","y",1,-1,e,i,-t,s,a,3),d("x","y","z",1,-1,e,t,i,s,r,4),d("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(u,2));function d(_,m,g,v,b,M,P,T,y,E,U){let D=M/y,B=P/E,R=M/2,L=P/2,A=T/2,z=y+1,O=E+1,k=0,te=0,V=new F;for(let W=0;W<O;W++){let ee=W*B-L;for(let ce=0;ce<z;ce++){let Pe=ce*D-R;V[_]=Pe*v,V[m]=ee*b,V[g]=A,c.push(V.x,V.y,V.z),V[_]=0,V[m]=0,V[g]=T>0?1:-1,h.push(V.x,V.y,V.z),u.push(ce/y),u.push(1-W/E),k+=1}}for(let W=0;W<E;W++)for(let ee=0;ee<y;ee++){let ce=f+ee+z*W,Pe=f+ee+z*(W+1),j=f+(ee+1)+z*(W+1),ge=f+(ee+1)+z*W;l.push(ce,Pe,ge),l.push(Pe,j,ge),te+=6}o.addGroup(p,te,U),p+=te,f+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ir=class n extends cn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new F,h=new de;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let p=i+u/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Mt(a,3)),this.setAttribute("normal",new Mt(o,3)),this.setAttribute("uv",new Mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Nt=class n extends cn{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],d=0,_=[],m=i/2,g=0;v(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Mt(u,3)),this.setAttribute("normal",new Mt(f,3)),this.setAttribute("uv",new Mt(p,2));function v(){let M=new F,P=new F,T=0,y=(t-e)/i;for(let E=0;E<=r;E++){let U=[],D=E/r,B=D*(t-e)+e;for(let R=0;R<=s;R++){let L=R/s,A=L*l+o,z=Math.sin(A),O=Math.cos(A);P.x=B*z,P.y=-D*i+m,P.z=B*O,u.push(P.x,P.y,P.z),M.set(z,y,O).normalize(),f.push(M.x,M.y,M.z),p.push(L,1-D),U.push(d++)}_.push(U)}for(let E=0;E<s;E++)for(let U=0;U<r;U++){let D=_[U][E],B=_[U+1][E],R=_[U+1][E+1],L=_[U][E+1];(e>0||U!==0)&&(h.push(D,B,L),T+=3),(t>0||U!==r-1)&&(h.push(B,R,L),T+=3)}c.addGroup(g,T,0),g+=T}function b(M){let P=d,T=new de,y=new F,E=0,U=M===!0?e:t,D=M===!0?1:-1;for(let R=1;R<=s;R++)u.push(0,m*D,0),f.push(0,D,0),p.push(.5,.5),d++;let B=d;for(let R=0;R<=s;R++){let A=R/s*l+o,z=Math.cos(A),O=Math.sin(A);y.x=U*O,y.y=m*D,y.z=U*z,u.push(y.x,y.y,y.z),f.push(0,D,0),T.x=z*.5+.5,T.y=O*.5*D+.5,p.push(T.x,T.y),d++}for(let R=0;R<s;R++){let L=P+R,A=B+R;M===!0?h.push(A,A+1,L):h.push(A+1,A,L),E+=3}c.addGroup(g,E,M===!0?1:2),g+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Fa=class n extends Nt{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ml=class n extends cn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Mt(r,3)),this.setAttribute("normal",new Mt(r.slice(),3)),this.setAttribute("uv",new Mt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let b=new F,M=new F,P=new F;for(let T=0;T<t.length;T+=3)p(t[T+0],b),p(t[T+1],M),p(t[T+2],P),l(b,M,P,v)}function l(v,b,M,P){let T=P+1,y=[];for(let E=0;E<=T;E++){y[E]=[];let U=v.clone().lerp(M,E/T),D=b.clone().lerp(M,E/T),B=T-E;for(let R=0;R<=B;R++)R===0&&E===T?y[E][R]=U:y[E][R]=U.clone().lerp(D,R/B)}for(let E=0;E<T;E++)for(let U=0;U<2*(T-E)-1;U++){let D=Math.floor(U/2);U%2===0?(f(y[E][D+1]),f(y[E+1][D]),f(y[E][D])):(f(y[E][D+1]),f(y[E+1][D+1]),f(y[E+1][D]))}}function c(v){let b=new F;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(v),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function h(){let v=new F;for(let b=0;b<r.length;b+=3){v.x=r[b+0],v.y=r[b+1],v.z=r[b+2];let M=m(v)/2/Math.PI+.5,P=g(v)/Math.PI+.5;a.push(M,1-P)}d(),u()}function u(){for(let v=0;v<a.length;v+=6){let b=a[v+0],M=a[v+2],P=a[v+4],T=Math.max(b,M,P),y=Math.min(b,M,P);T>.9&&y<.1&&(b<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),P<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function p(v,b){let M=v*3;b.x=e[M+0],b.y=e[M+1],b.z=e[M+2]}function d(){let v=new F,b=new F,M=new F,P=new F,T=new de,y=new de,E=new de;for(let U=0,D=0;U<r.length;U+=9,D+=6){v.set(r[U+0],r[U+1],r[U+2]),b.set(r[U+3],r[U+4],r[U+5]),M.set(r[U+6],r[U+7],r[U+8]),T.set(a[D+0],a[D+1]),y.set(a[D+2],a[D+3]),E.set(a[D+4],a[D+5]),P.copy(v).add(b).add(M).divideScalar(3);let B=m(P);_(T,D+0,v,B),_(y,D+2,b,B),_(E,D+4,M,B)}}function _(v,b,M,P){P<0&&v.x===1&&(a[b]=v.x-1),M.x===0&&M.z===0&&(a[b]=P/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){tt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],f=i[s+1]-h,p=(a-h)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new de:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new F,s=[],r=[],a=[],o=new F,l=new Vt;for(let p=0;p<=e;p++){let d=p/e;s[p]=this.getTangentAt(d,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(vt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,d))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(vt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let d=1;d<=e;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],p*d)),a[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Lr=class extends Yn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new de){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},bl=class extends Lr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ku(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,p*=h,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var af=new F,of=new F,$h=new ku,Zh=new ku,Jh=new ku,ms=class extends Yn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new F){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(of.subVectors(s[0],s[1]).add(s[0]),c=of);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(af.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=af),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);_<1e-4&&(_=1),d<1e-4&&(d=_),m<1e-4&&(m=_),$h.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,d,_,m),Zh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,d,_,m),Jh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,d,_,m)}else this.curveType==="catmullrom"&&($h.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Zh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Jh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set($h.calc(l),Zh.calc(l),Jh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function lf(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function p0(n,e){let t=1-n;return t*t*e}function m0(n,e){return 2*(1-n)*n*e}function g0(n,e){return n*n*e}function Ma(n,e,t,i){return p0(n,e)+m0(n,t)+g0(n,i)}function x0(n,e){let t=1-n;return t*t*t*e}function y0(n,e){let t=1-n;return 3*t*t*n*e}function _0(n,e){return 3*(1-n)*n*n*e}function v0(n,e){return n*n*n*e}function ba(n,e,t,i,s){return x0(n,e)+y0(n,t)+_0(n,i)+v0(n,s)}var Oa=class extends Yn{constructor(e=new de,t=new de,i=new de,s=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new de){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ba(e,s.x,r.x,a.x,o.x),ba(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sl=class extends Yn{constructor(e=new F,t=new F,i=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new F){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ba(e,s.x,r.x,a.x,o.x),ba(e,s.y,r.y,a.y,o.y),ba(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ba=class extends Yn{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wl=class extends Yn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ka=class extends Yn{constructor(e=new de,t=new de,i=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new de){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Ma(e,s.x,r.x,a.x),Ma(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gs=class extends Yn{constructor(e=new F,t=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new F){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Ma(e,s.x,r.x,a.x),Ma(e,s.y,r.y,a.y),Ma(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},za=class extends Yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(lf(o,l.x,c.x,h.x,u.x),lf(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new de().fromArray(s))}return this}},El=Object.freeze({__proto__:null,ArcCurve:bl,CatmullRomCurve3:ms,CubicBezierCurve:Oa,CubicBezierCurve3:Sl,EllipseCurve:Lr,LineCurve:Ba,LineCurve3:wl,QuadraticBezierCurve:ka,QuadraticBezierCurve3:Gs,SplineCurve:za}),Tl=class extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new El[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new El[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ha=class extends Tl{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ba(this.currentPoint.clone(),new de(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new ka(this.currentPoint.clone(),new de(e,t),new de(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Oa(this.currentPoint.clone(),new de(e,t),new de(i,s),new de(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new za(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new Lr(e,t,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},gs=class extends Ha{constructor(e){super(e),this.uuid=Ks(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Ha().fromJSON(s))}return this}};function M0(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=op(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=T0(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let h=o,u=l;for(let f=t;f<s;f+=t){let p=n[f],d=n[f+1];p<o&&(o=p),d<l&&(l=d),p>h&&(h=p),d>u&&(u=d)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Ga(r,a,t,o,l,c,0),a}function op(n,e,t,i,s){let r;if(s===O0(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=cf(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=cf(a/i|0,n[a],n[a+1],r);return r&&Dr(r,r.next)&&(Wa(r),r=r.next),r}function Vs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Dr(t,t.next)||an(t.prev,t,t.next)===0)){if(Wa(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ga(n,e,t,i,s,r,a){if(!n)return;!a&&r&&I0(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?S0(n,i,s,r):b0(n)){e.push(l.i,n.i,c.i),Wa(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=w0(Vs(n),e),Ga(n,e,t,i,s,r,2)):a===2&&E0(n,e,t,i,s,r):Ga(Vs(n),e,t,i,s,r,1);break}}}function b0(n){let e=n.prev,t=n,i=n.next;if(an(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),p=Math.max(o,l,c),d=i.next;for(;d!==e;){if(d.x>=h&&d.x<=f&&d.y>=u&&d.y<=p&&xa(s,o,r,l,a,c,d.x,d.y)&&an(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function S0(n,e,t,i){let s=n.prev,r=n,a=n.next;if(an(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,p=Math.min(o,l,c),d=Math.min(h,u,f),_=Math.max(o,l,c),m=Math.max(h,u,f),g=iu(p,d,e,t,i),v=iu(_,m,e,t,i),b=n.prevZ,M=n.nextZ;for(;b&&b.z>=g&&M&&M.z<=v;){if(b.x>=p&&b.x<=_&&b.y>=d&&b.y<=m&&b!==s&&b!==a&&xa(o,h,l,u,c,f,b.x,b.y)&&an(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=p&&M.x<=_&&M.y>=d&&M.y<=m&&M!==s&&M!==a&&xa(o,h,l,u,c,f,M.x,M.y)&&an(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=g;){if(b.x>=p&&b.x<=_&&b.y>=d&&b.y<=m&&b!==s&&b!==a&&xa(o,h,l,u,c,f,b.x,b.y)&&an(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=v;){if(M.x>=p&&M.x<=_&&M.y>=d&&M.y<=m&&M!==s&&M!==a&&xa(o,h,l,u,c,f,M.x,M.y)&&an(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function w0(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Dr(i,s)&&cp(i,t,t.next,s)&&Va(i,s)&&Va(s,i)&&(e.push(i.i,t.i,s.i),Wa(t),Wa(t.next),t=n=s),t=t.next}while(t!==n);return Vs(t)}function E0(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&N0(a,o)){let l=hp(a,o);a=Vs(a,a.next),l=Vs(l,l.next),Ga(a,e,t,i,s,r,0),Ga(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function T0(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=op(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(D0(c))}s.sort(A0);for(let r=0;r<s.length;r++)t=R0(s[r],t);return t}function A0(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function R0(n,e){let t=C0(n,e);if(!t)return e;let i=hp(t,n);return Vs(i,i.next),Vs(t,t.next)}function C0(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(Dr(n,t))return t;do{if(Dr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&lp(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);Va(t,n)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&P0(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function P0(n,e){return an(n.prev,n,e.prev)<0&&an(e.next,n,n.next)<0}function I0(n,e,t,i){let s=n;do s.z===0&&(s.z=iu(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,L0(s)}function L0(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function iu(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function D0(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function lp(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function xa(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&lp(n,e,t,i,s,r,a,o)}function N0(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!U0(n,e)&&(Va(n,e)&&Va(e,n)&&F0(n,e)&&(an(n.prev,n,e.prev)||an(n,e.prev,e))||Dr(n,e)&&an(n.prev,n,n.next)>0&&an(e.prev,e,e.next)>0)}function an(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Dr(n,e){return n.x===e.x&&n.y===e.y}function cp(n,e,t,i){let s=tl(an(n,e,t)),r=tl(an(n,e,i)),a=tl(an(t,i,n)),o=tl(an(t,i,e));return!!(s!==r&&a!==o||s===0&&el(n,t,e)||r===0&&el(n,i,e)||a===0&&el(t,n,i)||o===0&&el(t,e,i))}function el(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function tl(n){return n>0?1:n<0?-1:0}function U0(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&cp(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Va(n,e){return an(n.prev,n,n.next)<0?an(n,e,n.next)>=0&&an(n,n.prev,e)>=0:an(n,e,n.prev)<0||an(n,n.next,e)<0}function F0(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function hp(n,e){let t=su(n.i,n.x,n.y),i=su(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function cf(n,e,t,i){let s=su(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Wa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function su(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function O0(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var ru=class{static triangulate(e,t,i=2){return M0(e,t,i)}},Bs=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];hf(e),uf(i,e);let a=e.length;t.forEach(hf);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,uf(i,t[l]);let o=ru.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function hf(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function uf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Nr=class n extends cn{constructor(e=new gs([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Mt(s,3)),this.setAttribute("uv",new Mt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,d=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:B0,b,M=!1,P,T,y,E;if(g){b=g.getSpacedPoints(h),M=!0,f=!1;let ae=g.isCatmullRomCurve3?g.closed:!1;P=g.computeFrenetFrames(h,ae),T=new F,y=new F,E=new F}f||(m=0,p=0,d=0,_=0);let U=o.extractPoints(c),D=U.shape,B=U.holes;if(!Bs.isClockWise(D)){D=D.reverse();for(let ae=0,Ee=B.length;ae<Ee;ae++){let Te=B[ae];Bs.isClockWise(Te)&&(B[ae]=Te.reverse())}}function L(ae){let Te=10000000000000001e-36,Oe=ae[0];for(let Ie=1;Ie<=ae.length;Ie++){let at=Ie%ae.length,Ge=ae[at],lt=Ge.x-Oe.x,nt=Ge.y-Oe.y,St=lt*lt+nt*nt,G=Math.max(Math.abs(Ge.x),Math.abs(Ge.y),Math.abs(Oe.x),Math.abs(Oe.y)),Et=Te*G*G;if(St<=Et){ae.splice(at,1),Ie--;continue}Oe=Ge}}L(D),B.forEach(L);let A=B.length,z=D;for(let ae=0;ae<A;ae++){let Ee=B[ae];D=D.concat(Ee)}function O(ae,Ee,Te){return Ee||rt("ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(Ee,Te)}let k=D.length;function te(ae,Ee,Te){let Oe,Ie,at,Ge=ae.x-Ee.x,lt=ae.y-Ee.y,nt=Te.x-ae.x,St=Te.y-ae.y,G=Ge*Ge+lt*lt,Et=Ge*St-lt*nt;if(Math.abs(Et)>Number.EPSILON){let st=Math.sqrt(G),Lt=Math.sqrt(nt*nt+St*St),ve=Ee.x-lt/st,Wt=Ee.y+Ge/st,Ye=Te.x-St/Lt,it=Te.y+nt/Lt,I=((Ye-ve)*St-(it-Wt)*nt)/(Ge*St-lt*nt);Oe=ve+Ge*I-ae.x,Ie=Wt+lt*I-ae.y;let S=Oe*Oe+Ie*Ie;if(S<=2)return new de(Oe,Ie);at=Math.sqrt(S/2)}else{let st=!1;Ge>Number.EPSILON?nt>Number.EPSILON&&(st=!0):Ge<-Number.EPSILON?nt<-Number.EPSILON&&(st=!0):Math.sign(lt)===Math.sign(St)&&(st=!0),st?(Oe=-lt,Ie=Ge,at=Math.sqrt(G)):(Oe=Ge,Ie=lt,at=Math.sqrt(G/2))}return new de(Oe/at,Ie/at)}let V=[];for(let ae=0,Ee=z.length,Te=Ee-1,Oe=ae+1;ae<Ee;ae++,Te++,Oe++)Te===Ee&&(Te=0),Oe===Ee&&(Oe=0),V[ae]=te(z[ae],z[Te],z[Oe]);let W=[],ee,ce=V.concat();for(let ae=0,Ee=A;ae<Ee;ae++){let Te=B[ae];ee=[];for(let Oe=0,Ie=Te.length,at=Ie-1,Ge=Oe+1;Oe<Ie;Oe++,at++,Ge++)at===Ie&&(at=0),Ge===Ie&&(Ge=0),ee[Oe]=te(Te[Oe],Te[at],Te[Ge]);W.push(ee),ce=ce.concat(ee)}let Pe;if(m===0)Pe=Bs.triangulateShape(z,B);else{let ae=[],Ee=[];for(let Te=0;Te<m;Te++){let Oe=Te/m,Ie=p*Math.cos(Oe*Math.PI/2),at=d*Math.sin(Oe*Math.PI/2)+_;for(let Ge=0,lt=z.length;Ge<lt;Ge++){let nt=O(z[Ge],V[Ge],at);Je(nt.x,nt.y,-Ie),Oe===0&&ae.push(nt)}for(let Ge=0,lt=A;Ge<lt;Ge++){let nt=B[Ge];ee=W[Ge];let St=[];for(let G=0,Et=nt.length;G<Et;G++){let st=O(nt[G],ee[G],at);Je(st.x,st.y,-Ie),Oe===0&&St.push(st)}Oe===0&&Ee.push(St)}}Pe=Bs.triangulateShape(ae,Ee)}let j=Pe.length,ge=d+_;for(let ae=0;ae<k;ae++){let Ee=f?O(D[ae],ce[ae],ge):D[ae];M?(y.copy(P.normals[0]).multiplyScalar(Ee.x),T.copy(P.binormals[0]).multiplyScalar(Ee.y),E.copy(b[0]).add(y).add(T),Je(E.x,E.y,E.z)):Je(Ee.x,Ee.y,0)}for(let ae=1;ae<=h;ae++)for(let Ee=0;Ee<k;Ee++){let Te=f?O(D[Ee],ce[Ee],ge):D[Ee];M?(y.copy(P.normals[ae]).multiplyScalar(Te.x),T.copy(P.binormals[ae]).multiplyScalar(Te.y),E.copy(b[ae]).add(y).add(T),Je(E.x,E.y,E.z)):Je(Te.x,Te.y,u/h*ae)}for(let ae=m-1;ae>=0;ae--){let Ee=ae/m,Te=p*Math.cos(Ee*Math.PI/2),Oe=d*Math.sin(Ee*Math.PI/2)+_;for(let Ie=0,at=z.length;Ie<at;Ie++){let Ge=O(z[Ie],V[Ie],Oe);Je(Ge.x,Ge.y,u+Te)}for(let Ie=0,at=B.length;Ie<at;Ie++){let Ge=B[Ie];ee=W[Ie];for(let lt=0,nt=Ge.length;lt<nt;lt++){let St=O(Ge[lt],ee[lt],Oe);M?Je(St.x,St.y+b[h-1].y,b[h-1].x+Te):Je(St.x,St.y,u+Te)}}}De(),We();function De(){let ae=s.length/3;if(f){let Ee=0,Te=k*Ee;for(let Oe=0;Oe<j;Oe++){let Ie=Pe[Oe];Bt(Ie[2]+Te,Ie[1]+Te,Ie[0]+Te)}Ee=h+m*2,Te=k*Ee;for(let Oe=0;Oe<j;Oe++){let Ie=Pe[Oe];Bt(Ie[0]+Te,Ie[1]+Te,Ie[2]+Te)}}else{for(let Ee=0;Ee<j;Ee++){let Te=Pe[Ee];Bt(Te[2],Te[1],Te[0])}for(let Ee=0;Ee<j;Ee++){let Te=Pe[Ee];Bt(Te[0]+k*h,Te[1]+k*h,Te[2]+k*h)}}i.addGroup(ae,s.length/3-ae,0)}function We(){let ae=s.length/3,Ee=0;Ce(z,Ee),Ee+=z.length;for(let Te=0,Oe=B.length;Te<Oe;Te++){let Ie=B[Te];Ce(Ie,Ee),Ee+=Ie.length}i.addGroup(ae,s.length/3-ae,1)}function Ce(ae,Ee){let Te=ae.length;for(;--Te>=0;){let Oe=Te,Ie=Te-1;Ie<0&&(Ie=ae.length-1);for(let at=0,Ge=h+m*2;at<Ge;at++){let lt=k*at,nt=k*(at+1),St=Ee+Oe+lt,G=Ee+Ie+lt,Et=Ee+Ie+nt,st=Ee+Oe+nt;qe(St,G,Et,st)}}}function Je(ae,Ee,Te){l.push(ae),l.push(Ee),l.push(Te)}function Bt(ae,Ee,Te){ht(ae),ht(Ee),ht(Te);let Oe=s.length/3,Ie=v.generateTopUV(i,s,Oe-3,Oe-2,Oe-1);ut(Ie[0]),ut(Ie[1]),ut(Ie[2])}function qe(ae,Ee,Te,Oe){ht(ae),ht(Ee),ht(Oe),ht(Ee),ht(Te),ht(Oe);let Ie=s.length/3,at=v.generateSideWallUV(i,s,Ie-6,Ie-3,Ie-2,Ie-1);ut(at[0]),ut(at[1]),ut(at[3]),ut(at[1]),ut(at[2]),ut(at[3])}function ht(ae){s.push(l[ae*3+0]),s.push(l[ae*3+1]),s.push(l[ae*3+2])}function ut(ae){r.push(ae.x),r.push(ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return k0(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new El[s.type]().fromJSON(s)),new n(i,e.options)}},B0={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new de(r,a),new de(o,l),new de(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],f=e[s*3],p=e[s*3+1],d=e[s*3+2],_=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new de(a,1-l),new de(c,1-u),new de(f,1-d),new de(_,1-g)]:[new de(o,1-l),new de(h,1-u),new de(p,1-d),new de(m,1-g)]}};function k0(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ur=class n extends Ml{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Ws=class n extends cn{constructor(e=[new de(0,-.5),new de(.5,0),new de(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=vt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new F,f=new de,p=new F,d=new F,_=new F,m=0,g=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,p.x=g*1,p.y=-m,p.z=g*0,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,p.x=g*1,p.y=-m,p.z=g*0,d.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(d)}for(let v=0;v<=t;v++){let b=i+v*h*s,M=Math.sin(b),P=Math.cos(b);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*M,u.y=e[T].y,u.z=e[T].x*P,a.push(u.x,u.y,u.z),f.x=v/t,f.y=T/(e.length-1),o.push(f.x,f.y);let y=l[3*T+0]*M,E=l[3*T+1],U=l[3*T+0]*P;c.push(y,E,U)}}for(let v=0;v<t;v++)for(let b=0;b<e.length-1;b++){let M=b+v*e.length,P=M,T=M+e.length,y=M+e.length+1,E=M+1;r.push(P,T,E),r.push(y,E,T)}this.setIndex(r),this.setAttribute("position",new Mt(a,3)),this.setAttribute("uv",new Mt(o,2)),this.setAttribute("normal",new Mt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Dn=class n extends cn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,p=[],d=[],_=[],m=[];for(let g=0;g<h;g++){let v=g*f-a;for(let b=0;b<c;b++){let M=b*u-r;d.push(M,-v,0),_.push(0,0,1),m.push(b/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let b=v+c*g,M=v+c*(g+1),P=v+1+c*(g+1),T=v+1+c*g;p.push(b,M,T),p.push(M,P,T)}this.setIndex(p),this.setAttribute("position",new Mt(d,3)),this.setAttribute("normal",new Mt(_,3)),this.setAttribute("uv",new Mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ji=class n extends cn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new F,f=new F,p=[],d=[],_=[],m=[];for(let g=0;g<=i;g++){let v=[],b=g/i,M=a+b*o,P=e*Math.cos(M),T=Math.sqrt(e*e-P*P),y=0;g===0&&a===0?y=.5/t:g===i&&l===Math.PI&&(y=-.5/t);for(let E=0;E<=t;E++){let U=E/t,D=s+U*r;u.x=-T*Math.cos(D),u.y=P,u.z=T*Math.sin(D),d.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(U+y,1-b),v.push(c++)}h.push(v)}for(let g=0;g<i;g++)for(let v=0;v<t;v++){let b=h[g][v+1],M=h[g][v],P=h[g+1][v],T=h[g+1][v+1];(g!==0||a>0)&&p.push(b,M,T),(g!==i-1||l<Math.PI)&&p.push(M,P,T)}this.setIndex(p),this.setAttribute("position",new Mt(d,3)),this.setAttribute("normal",new Mt(_,3)),this.setAttribute("uv",new Mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var xs=class n extends cn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new F,p=new F,d=new F;for(let _=0;_<=i;_++){let m=a+_/i*o;for(let g=0;g<=s;g++){let v=g/s*r;p.x=(e+t*Math.cos(m))*Math.cos(v),p.y=(e+t*Math.cos(m))*Math.sin(v),p.z=t*Math.sin(m),c.push(p.x,p.y,p.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),d.subVectors(p,f).normalize(),h.push(d.x,d.y,d.z),u.push(g/s),u.push(_/i)}}for(let _=1;_<=i;_++)for(let m=1;m<=s;m++){let g=(s+1)*_+m-1,v=(s+1)*(_-1)+m-1,b=(s+1)*(_-1)+m,M=(s+1)*_+m;l.push(g,v,M),l.push(v,b,M)}this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var ys=class n extends cn{constructor(e=new Gs(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,l=new F,c=new de,h=new F,u=[],f=[],p=[],d=[];_(),this.setIndex(d),this.setAttribute("position",new Mt(u,3)),this.setAttribute("normal",new Mt(f,3)),this.setAttribute("uv",new Mt(p,2));function _(){for(let b=0;b<t;b++)m(b);m(r===!1?t:0),v(),g()}function m(b){h=e.getPointAt(b/t,h);let M=a.normals[b],P=a.binormals[b];for(let T=0;T<=s;T++){let y=T/s*Math.PI*2,E=Math.sin(y),U=-Math.cos(y);l.x=U*M.x+E*P.x,l.y=U*M.y+E*P.y,l.z=U*M.z+E*P.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let b=1;b<=t;b++)for(let M=1;M<=s;M++){let P=(s+1)*(b-1)+(M-1),T=(s+1)*b+(M-1),y=(s+1)*b+M,E=(s+1)*(b-1)+M;d.push(P,T,E),d.push(T,y,E)}}function v(){for(let b=0;b<=t;b++)for(let M=0;M<=s;M++)c.x=b/t,c.y=M/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new El[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function js(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(df(s))s.isRenderTargetTexture?(tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(df(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Nn(n){let e={};for(let t=0;t<n.length;t++){let i=js(n[t]);for(let s in i)e[s]=i[s]}return e}function df(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function z0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function zu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Tt.workingColorSpace}var up={clone:js,merge:Nn},H0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,G0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$n=class extends Ti{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=H0,this.fragmentShader=G0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=js(e.uniforms),this.uniformsGroups=z0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new $e().setHex(s.value);break;case"v2":this.uniforms[i].value=new de().fromArray(s.value);break;case"v3":this.uniforms[i].value=new F().fromArray(s.value);break;case"v4":this.uniforms[i].value=new qt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ot().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Vt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Al=class extends $n{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Pt=class extends Ti{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lo,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Xa=class extends Ti{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lo,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.combine=Gl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Rl=class extends Ti{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Cl=class extends Ti{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function vr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function nl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var _s=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Pl=class extends _s{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qh,endingEnd:Qh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case eu:r=e,o=2*t-i;break;case tu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case eu:a=e,l=2*i-t;break;case tu:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,d=(i-t)/(s-t),_=d*d,m=_*d,g=-f*m+2*f*_-f*d,v=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*d+1,b=(-1-p)*m+(1.5+p)*_+.5*d,M=p*m-p*_;for(let P=0;P!==o;++P)r[P]=g*a[h+P]+v*a[c+P]+b*a[l+P]+M*a[u+P];return r}},Il=class extends _s{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Ll=class extends _s{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Dl=class extends _s{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let d=(i-t)/(s-t),_=1-d;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*d;return r}let f=o*2,p=e-1;for(let d=0;d!==o;++d){let _=a[c+d],m=a[l+d],g=p*f+d*2,v=u[g],b=u[g+1],M=e*f+d*2,P=h[M],T=h[M+1],y=W0(i,t,v,P,s);r[d]=dp(y,_,b,T,m)}return r}};function dp(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function V0(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function W0(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=dp(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=V0(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Zn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vr(t,this.TimeBufferType),this.values=vr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:vr(e.times,Array),values:vr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),nl(e.settings)&&(i.settings={inTangents:vr(e.settings.inTangents,Array),outTangents:vr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Dl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Sa:t=this.InterpolantFactoryMethodDiscrete;break;case ml:t=this.InterpolantFactoryMethodLinear;break;case rl:t=this.InterpolantFactoryMethodSmooth;break;case jh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return tt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sa;case this.InterpolantFactoryMethodLinear:return ml;case this.InterpolantFactoryMethodSmooth:return rl;case this.InterpolantFactoryMethodBezier:return jh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;nl(this.settings)&&(ff(this.settings.inTangents,e),ff(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;nl(this.settings)&&(pf(this.settings.inTangents,e),pf(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(rt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(rt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){rt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){rt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Dm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){rt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===rl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*i,f=u-i,p=u+i;for(let d=0;d!==i;++d){let _=t[u+d];if(_!==t[f+d]||_!==t[p+d]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,f=a*i;for(let p=0;p!==i;++p)t[f+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,nl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ff(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function pf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Zn.prototype.ValueTypeName="";Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=ml;var vs=class extends Zn{constructor(e,t,i){super(e,t,i)}};vs.prototype.ValueTypeName="bool";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=Sa;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Nl=class extends Zn{constructor(e,t,i,s){super(e,t,i,s)}};Nl.prototype.ValueTypeName="color";var Ul=class extends Zn{constructor(e,t,i,s){super(e,t,i,s)}};Ul.prototype.ValueTypeName="number";var Fl=class extends _s{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Si.slerpFlat(r,0,a,c-o,a,c,l);return r}},qa=class extends Zn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Fl(this.times,this.values,this.getValueSize(),e)}};qa.prototype.ValueTypeName="quaternion";qa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends Zn{constructor(e,t,i){super(e,t,i)}};Ms.prototype.ValueTypeName="string";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=Sa;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Ol=class extends Zn{constructor(e,t,i,s){super(e,t,i,s)}};Ol.prototype.ValueTypeName="vector";var Bl=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],d=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},fp=new Bl,kl=class{constructor(e){this.manager=e!==void 0?e:fp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};kl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xs=class extends Yt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ya=class extends Xs{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Kh=new Vt,mf=new F,gf=new F,Fr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new Vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ps,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;mf.setFromMatrixPosition(e.matrixWorld),t.position.copy(mf),gf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Kh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Kh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Er||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Kh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},il=new F,sl=new Si,vi=new F,$a=class extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(il,sl,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(il,sl,vi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(il,sl,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(il,sl,vi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ds=new F,xf=new de,yf=new de,En=class extends $a{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ks*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_a*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ks*2*Math.atan(Math.tan(_a*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ds.x,ds.y).multiplyScalar(-e/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ds.x,ds.y).multiplyScalar(-e/ds.z)}getViewSize(e,t){return this.getViewBounds(e,xf,yf),t.subVectors(yf,xf)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_a*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},au=class extends Fr{constructor(){super(new En(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=ks*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Za=class extends Xs{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new au}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},ou=class extends Fr{constructor(){super(new En(90,1,.5,500)),this.isPointLightShadow=!0}},Ja=class extends Xs{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new ou}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ka=class extends $a{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},lu=class extends Fr{constructor(){super(new Ka(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ja=class extends Xs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.shadow=new lu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Mr=-90,br=1,Or=class extends Yt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new En(Mr,br,e,t);s.layers=this.layers,this.add(s);let r=new En(Mr,br,e,t);r.layers=this.layers,this.add(r);let a=new En(Mr,br,e,t);a.layers=this.layers,this.add(a);let o=new En(Mr,br,e,t);o.layers=this.layers,this.add(o);let l=new En(Mr,br,e,t);l.layers=this.layers,this.add(l);let c=new En(Mr,br,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===si)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Er)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=d,i.texture.needsPMREMUpdate=!0}},zl=class extends En{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Hu="\\[\\]\\.:\\/",X0=new RegExp("["+Hu+"]","g"),Gu="[^"+Hu+"]",q0="[^"+Hu.replace("\\.","")+"]",Y0=/((?:WC+[\/:])*)/.source.replace("WC",Gu),$0=/(WCOD+)?/.source.replace("WCOD",q0),Z0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gu),J0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gu),K0=new RegExp("^"+Y0+$0+Z0+J0+"$"),j0=["material","materials","bones","map"],cu=class{constructor(e,t,i){let s=i||nn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},nn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(X0,"")}static parseTrackName(e){let t=K0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);j0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){tt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;rt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};nn.Composite=cu;nn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};nn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};nn.prototype.GetterByBindingType=[nn.prototype._getValue_direct,nn.prototype._getValue_array,nn.prototype._getValue_arrayElement,nn.prototype._getValue_toArray];nn.prototype.SetterByBindingTypeAndVersioning=[[nn.prototype._setValue_direct,nn.prototype._setValue_direct_setNeedsUpdate,nn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_array,nn.prototype._setValue_array_setNeedsUpdate,nn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_arrayElement,nn.prototype._setValue_arrayElement_setNeedsUpdate,nn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_fromArray,nn.prototype._setValue_fromArray_setNeedsUpdate,nn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zM=new Float32Array(1);var _f=new Vt,Qa=class{constructor(e,t,i=0,s=1/0){this.ray=new Pr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Rr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):rt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return _f.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_f),this}intersectObject(e,t=!0,i=[]){return hu(e,this,i,t),i.sort(vf),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)hu(e[s],this,i,t);return i.sort(vf),i}};function vf(n,e){return n.distance-e.distance}function hu(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)hu(r[a],e,t,!0)}}var $u=class $u{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};$u.prototype.isMatrix2=!0;var uu=$u;function Vu(n,e,t,i){let s=Q0(i);switch(t){case Cu:return n*e;case Zl:return n*e/s.components*s.byteLength;case Jl:return n*e/s.components*s.byteLength;case Ss:return n*e*2/s.components*s.byteLength;case Kl:return n*e*2/s.components*s.byteLength;case Pu:return n*e*3/s.components*s.byteLength;case Jn:return n*e*4/s.components*s.byteLength;case jl:return n*e*4/s.components*s.byteLength;case no:case io:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case so:case ro:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ec:case nc:return Math.max(n,16)*Math.max(e,8)/4;case Ql:case tc:return Math.max(n,8)*Math.max(e,8)/2;case ic:case sc:case ac:case oc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case rc:case ao:case lc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case cc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case hc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case uc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case dc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case fc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case pc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case mc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case gc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case xc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case yc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case _c:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case vc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Mc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case bc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Sc:case wc:case Ec:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Tc:case Ac:return Math.ceil(n/4)*Math.ceil(e/4)*8;case oo:case Rc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Q0(n){switch(n){case zn:case Eu:return{byteLength:1,components:1};case Hr:case Tu:case gi:return{byteLength:2,components:1};case Yl:case $l:return{byteLength:2,components:4};case mi:case ql:case oi:return{byteLength:4,components:1};case Au:case Ru:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Up(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function tg(n){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((p,d)=>p.start-d.start);let f=0;for(let p=1;p<u.length;p++){let d=u[f],_=u[p];_.start<=d.start+d.count+1?d.count=Math.max(d.count,_.start+_.count-d.start):(++f,u[f]=_)}u.length=f+1;for(let p=0,d=u.length;p<d;p++){let _=u[p];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var ng=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ig=`#ifdef USE_ALPHAHASH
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
#endif`,sg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ag=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,og=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lg=`#ifdef USE_AOMAP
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
#endif`,cg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hg=`#ifdef USE_BATCHING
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
#endif`,ug=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mg=`#ifdef USE_IRIDESCENCE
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
#endif`,gg=`#ifdef USE_BUMPMAP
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
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_g=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Eg=`#define PI 3.141592653589793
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
} // validated`,Tg=`vec3 transformedNormal = objectNormal;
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
#endif`,Ag=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ig="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dg=`#ifdef USE_ENVMAP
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
#endif`,Ng=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ug=`#ifdef USE_ENVMAP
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
#endif`,Fg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Og=`#ifdef USE_ENVMAP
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
#endif`,Bg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gg=`#ifdef USE_GRADIENTMAP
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
}`,Vg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Yg=`#ifdef USE_ENVMAP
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
#endif`,$g=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jg=`PhysicalMaterial material;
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
#endif`,Qg=`uniform sampler2D dfgLUT;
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
}`,ex=`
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
#endif`,tx=`#if defined( RE_IndirectDiffuse )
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
#endif`,nx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ix=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,sx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ax=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ox=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ux=`#if defined( USE_POINTS_UV )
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
#endif`,dx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,px=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mx=`#if defined( USE_MORPHCOLORS )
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
#endif`,gx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xx=`#ifdef USE_MORPHTARGETS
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
#endif`,yx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_x=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,wx=`#ifdef USE_NORMALMAP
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
#endif`,Ex=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ax=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Px=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ix=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ux=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ox=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zx=`float getShadowMask() {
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
}`,Hx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gx=`#ifdef USE_SKINNING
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
#endif`,Vx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wx=`#ifdef USE_SKINNING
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
#endif`,Xx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$x=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zx=`#ifdef USE_TRANSMISSION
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
#endif`,Jx=`#ifdef USE_TRANSMISSION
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
#endif`,Kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ey=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ty=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ny=`uniform sampler2D t2D;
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
}`,iy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sy=`uniform float backgroundBlurriness;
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
}`,ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ay=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oy=`#include <common>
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
}`,ly=`#if DEPTH_PACKING == 3200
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
}`,cy=`#define DISTANCE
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
}`,hy=`#define DISTANCE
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
}`,uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fy=`uniform float scale;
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
}`,py=`uniform vec3 diffuse;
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
}`,my=`#include <common>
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
}`,gy=`uniform vec3 diffuse;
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
}`,xy=`#define LAMBERT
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
}`,yy=`#define LAMBERT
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
}`,_y=`#define MATCAP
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
}`,vy=`#define MATCAP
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
}`,My=`#define NORMAL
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
}`,by=`#define NORMAL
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
}`,Sy=`#define PHONG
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
}`,wy=`#define PHONG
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
}`,Ey=`#define STANDARD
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
}`,Ty=`#define STANDARD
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
}`,Ay=`#define TOON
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
}`,Ry=`#define TOON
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
}`,Cy=`uniform float size;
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
}`,Py=`uniform vec3 diffuse;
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
}`,Iy=`#include <common>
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
}`,Ly=`uniform vec3 color;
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
}`,Dy=`uniform float rotation;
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
}`,Ny=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:ng,alphahash_pars_fragment:ig,alphamap_fragment:sg,alphamap_pars_fragment:rg,alphatest_fragment:ag,alphatest_pars_fragment:og,aomap_fragment:lg,aomap_pars_fragment:cg,batching_pars_vertex:hg,batching_vertex:ug,begin_vertex:dg,beginnormal_vertex:fg,bsdfs:pg,iridescence_fragment:mg,bumpmap_pars_fragment:gg,clipping_planes_fragment:xg,clipping_planes_pars_fragment:yg,clipping_planes_pars_vertex:_g,clipping_planes_vertex:vg,color_fragment:Mg,color_pars_fragment:bg,color_pars_vertex:Sg,color_vertex:wg,common:Eg,defaultnormal_vertex:Tg,displacementmap_pars_vertex:Ag,displacementmap_vertex:Rg,emissivemap_fragment:Cg,emissivemap_pars_fragment:Pg,colorspace_fragment:Ig,colorspace_pars_fragment:Lg,envmap_fragment:Dg,envmap_common_pars_fragment:Ng,envmap_pars_fragment:Ug,envmap_pars_vertex:Fg,envmap_physical_pars_fragment:Yg,envmap_vertex:Og,fog_vertex:Bg,fog_pars_vertex:kg,fog_fragment:zg,fog_pars_fragment:Hg,gradientmap_pars_fragment:Gg,lightmap_pars_fragment:Vg,lights_lambert_fragment:Wg,lights_lambert_pars_fragment:Xg,lights_pars_begin:qg,lights_toon_fragment:$g,lights_toon_pars_fragment:Zg,lights_phong_fragment:Jg,lights_phong_pars_fragment:Kg,lights_physical_fragment:jg,lights_physical_pars_fragment:Qg,lights_fragment_begin:ex,lights_fragment_maps:tx,lights_fragment_end:nx,lightprobes_pars_fragment:ix,logdepthbuf_fragment:sx,logdepthbuf_pars_fragment:rx,logdepthbuf_pars_vertex:ax,logdepthbuf_vertex:ox,map_fragment:lx,map_pars_fragment:cx,map_particle_fragment:hx,map_particle_pars_fragment:ux,metalnessmap_fragment:dx,metalnessmap_pars_fragment:fx,morphinstance_vertex:px,morphcolor_vertex:mx,morphnormal_vertex:gx,morphtarget_pars_vertex:xx,morphtarget_vertex:yx,normal_fragment_begin:_x,normal_fragment_maps:vx,normal_pars_fragment:Mx,normal_pars_vertex:bx,normal_vertex:Sx,normalmap_pars_fragment:wx,clearcoat_normal_fragment_begin:Ex,clearcoat_normal_fragment_maps:Tx,clearcoat_pars_fragment:Ax,iridescence_pars_fragment:Rx,opaque_fragment:Cx,packing:Px,premultiplied_alpha_fragment:Ix,project_vertex:Lx,dithering_fragment:Dx,dithering_pars_fragment:Nx,roughnessmap_fragment:Ux,roughnessmap_pars_fragment:Fx,shadowmap_pars_fragment:Ox,shadowmap_pars_vertex:Bx,shadowmap_vertex:kx,shadowmask_pars_fragment:zx,skinbase_vertex:Hx,skinning_pars_vertex:Gx,skinning_vertex:Vx,skinnormal_vertex:Wx,specularmap_fragment:Xx,specularmap_pars_fragment:qx,tonemapping_fragment:Yx,tonemapping_pars_fragment:$x,transmission_fragment:Zx,transmission_pars_fragment:Jx,uv_pars_fragment:Kx,uv_pars_vertex:jx,uv_vertex:Qx,worldpos_vertex:ey,background_vert:ty,background_frag:ny,backgroundCube_vert:iy,backgroundCube_frag:sy,cube_vert:ry,cube_frag:ay,depth_vert:oy,depth_frag:ly,distance_vert:cy,distance_frag:hy,equirect_vert:uy,equirect_frag:dy,linedashed_vert:fy,linedashed_frag:py,meshbasic_vert:my,meshbasic_frag:gy,meshlambert_vert:xy,meshlambert_frag:yy,meshmatcap_vert:_y,meshmatcap_frag:vy,meshnormal_vert:My,meshnormal_frag:by,meshphong_vert:Sy,meshphong_frag:wy,meshphysical_vert:Ey,meshphysical_frag:Ty,meshtoon_vert:Ay,meshtoon_frag:Ry,points_vert:Cy,points_frag:Py,shadow_vert:Iy,shadow_frag:Ly,sprite_vert:Dy,sprite_frag:Ny},Ue={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},Ci={basic:{uniforms:Nn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:Nn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new $e(0)},envMapIntensity:{value:1}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:Nn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:Nn([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:Nn([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new $e(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:Nn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:Nn([Ue.points,Ue.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:Nn([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:Nn([Ue.common,Ue.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:Nn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:Nn([Ue.sprite,Ue.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distance:{uniforms:Nn([Ue.common,Ue.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distance_vert,fragmentShader:xt.distance_frag},shadow:{uniforms:Nn([Ue.lights,Ue.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};Ci.physical={uniforms:Nn([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};var Cc={r:0,b:0,g:0},Uy=new Vt,Fp=new ot;Fp.set(-1,0,0,0,1,0,0,0,1);function Fy(n,e,t,i,s,r){let a=new $e(0),o=s===!0?0:1,l,c,h=null,u=0,f=null;function p(v){let b=v.isScene===!0?v.background:null;if(b&&b.isTexture){let M=v.backgroundBlurriness>0;b=e.get(b,M)}return b}function d(v){let b=!1,M=p(v);M===null?m(a,o):M&&M.isColor&&(m(M,1),b=!0);let P=n.xr.getEnvironmentBlendMode();P==="additive"?t.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(v,b){let M=p(b);M&&M.isCubeTexture?(c===void 0&&(c=new Rt(new jt(1,1,1),new $n({name:"BackgroundCubeMaterial",uniforms:js(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(P,T,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Uy.makeRotationFromEuler(b.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Fp),c.material.toneMapped=Tt.getTransfer(M.colorSpace)!==Gt,(h!==M||u!==M.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,f=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Rt(new Dn(2,2),new $n({name:"BackgroundMaterial",uniforms:js(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Tt.getTransfer(M.colorSpace)!==Gt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,f=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,b){v.getRGB(Cc,zu(n)),t.buffers.color.setClear(Cc.r,Cc.g,Cc.b,b,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,b=1){a.set(v),o=b,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:d,addToRenderList:_,dispose:g}}function Oy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(B,R,L,A,z){let O=!1,k=u(B,A,L,R);r!==k&&(r=k,c(r.object)),O=p(B,A,L,z),O&&d(B,A,L,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,M(B,R,L,A),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return n.createVertexArray()}function c(B){return n.bindVertexArray(B)}function h(B){return n.deleteVertexArray(B)}function u(B,R,L,A){let z=A.wireframe===!0,O=i[R.id];O===void 0&&(O={},i[R.id]=O);let k=B.isInstancedMesh===!0?B.id:0,te=O[k];te===void 0&&(te={},O[k]=te);let V=te[L.id];V===void 0&&(V={},te[L.id]=V);let W=V[z];return W===void 0&&(W=f(l()),V[z]=W),W}function f(B){let R=[],L=[],A=[];for(let z=0;z<t;z++)R[z]=0,L[z]=0,A[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:A,object:B,attributes:{},index:null}}function p(B,R,L,A){let z=r.attributes,O=R.attributes,k=0,te=L.getAttributes();for(let V in te)if(te[V].location>=0){let ee=z[V],ce=O[V];if(ce===void 0&&(V==="instanceMatrix"&&B.instanceMatrix&&(ce=B.instanceMatrix),V==="instanceColor"&&B.instanceColor&&(ce=B.instanceColor)),ee===void 0||ee.attribute!==ce||ce&&ee.data!==ce.data)return!0;k++}return r.attributesNum!==k||r.index!==A}function d(B,R,L,A){let z={},O=R.attributes,k=0,te=L.getAttributes();for(let V in te)if(te[V].location>=0){let ee=O[V];ee===void 0&&(V==="instanceMatrix"&&B.instanceMatrix&&(ee=B.instanceMatrix),V==="instanceColor"&&B.instanceColor&&(ee=B.instanceColor));let ce={};ce.attribute=ee,ee&&ee.data&&(ce.data=ee.data),z[V]=ce,k++}r.attributes=z,r.attributesNum=k,r.index=A}function _(){let B=r.newAttributes;for(let R=0,L=B.length;R<L;R++)B[R]=0}function m(B){g(B,0)}function g(B,R){let L=r.newAttributes,A=r.enabledAttributes,z=r.attributeDivisors;L[B]=1,A[B]===0&&(n.enableVertexAttribArray(B),A[B]=1),z[B]!==R&&(n.vertexAttribDivisor(B,R),z[B]=R)}function v(){let B=r.newAttributes,R=r.enabledAttributes;for(let L=0,A=R.length;L<A;L++)R[L]!==B[L]&&(n.disableVertexAttribArray(L),R[L]=0)}function b(B,R,L,A,z,O,k){k===!0?n.vertexAttribIPointer(B,R,L,z,O):n.vertexAttribPointer(B,R,L,A,z,O)}function M(B,R,L,A){_();let z=A.attributes,O=L.getAttributes(),k=R.defaultAttributeValues;for(let te in O){let V=O[te];if(V.location>=0){let W=z[te];if(W===void 0&&(te==="instanceMatrix"&&B.instanceMatrix&&(W=B.instanceMatrix),te==="instanceColor"&&B.instanceColor&&(W=B.instanceColor)),W!==void 0){let ee=W.normalized,ce=W.itemSize,Pe=e.get(W);if(Pe===void 0)continue;let j=Pe.buffer,ge=Pe.type,De=Pe.bytesPerElement,We=ge===n.INT||ge===n.UNSIGNED_INT||W.gpuType===ql;if(W.isInterleavedBufferAttribute){let Ce=W.data,Je=Ce.isInterleavedBuffer===!0?Ce.stride:Ce.itemSize,Bt=W.offset;if(Ce.isInstancedInterleavedBuffer||Ce.isInstancedBufferAttribute){for(let qe=0;qe<V.locationSize;qe++)g(V.location+qe,Ce.meshPerAttribute);B.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=Ce.meshPerAttribute*Ce.count)}else for(let qe=0;qe<V.locationSize;qe++)m(V.location+qe);n.bindBuffer(n.ARRAY_BUFFER,j);for(let qe=0;qe<V.locationSize;qe++)b(V.location+qe,ce/V.locationSize,ge,ee,Je*De,(Bt+ce/V.locationSize*qe)*De,We)}else{if(W.isInstancedBufferAttribute){for(let Ce=0;Ce<V.locationSize;Ce++)g(V.location+Ce,W.meshPerAttribute);B.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let Ce=0;Ce<V.locationSize;Ce++)m(V.location+Ce);n.bindBuffer(n.ARRAY_BUFFER,j);for(let Ce=0;Ce<V.locationSize;Ce++)b(V.location+Ce,ce/V.locationSize,ge,ee,ce*De,ce/V.locationSize*Ce*De,We)}}else if(k!==void 0){let ee=k[te];if(ee!==void 0)switch(ee.length){case 2:n.vertexAttrib2fv(V.location,ee);break;case 3:n.vertexAttrib3fv(V.location,ee);break;case 4:n.vertexAttrib4fv(V.location,ee);break;default:n.vertexAttrib1fv(V.location,ee)}}}}v()}function P(){U();for(let B in i){let R=i[B];for(let L in R){let A=R[L];for(let z in A){let O=A[z];for(let k in O)h(O[k].object),delete O[k];delete A[z]}}delete i[B]}}function T(B){if(i[B.id]===void 0)return;let R=i[B.id];for(let L in R){let A=R[L];for(let z in A){let O=A[z];for(let k in O)h(O[k].object),delete O[k];delete A[z]}}delete i[B.id]}function y(B){for(let R in i){let L=i[R];for(let A in L){let z=L[A];if(z[B.id]===void 0)continue;let O=z[B.id];for(let k in O)h(O[k].object),delete O[k];delete z[B.id]}}}function E(B){for(let R in i){let L=i[R],A=B.isInstancedMesh===!0?B.id:0,z=L[A];if(z!==void 0){for(let O in z){let k=z[O];for(let te in k)h(k[te].object),delete k[te];delete z[O]}delete L[A],Object.keys(L).length===0&&delete i[R]}}}function U(){D(),a=!0,r!==s&&(r=s,c(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:D,dispose:P,releaseStatesOfGeometry:T,releaseStatesOfObject:E,releaseStatesOfProgram:y,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function By(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let p=0;p<h;p++)f+=c[p];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ky(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==Jn&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let E=y===gi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==zn&&y!==oi&&!E&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(tt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&tt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&tt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:d,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:M,maxSamples:P,samples:T}}function zy(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Wn,o=new ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||i!==0||s;return s=f,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){let d=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,g=n.get(u);if(!s||d===null||d.length===0||r&&!m)r?h(null):c();else{let v=r?0:i,b=v*4,M=g.clippingState||null;l.value=M,M=h(d,f,b,p);for(let P=0;P!==b;++P)M[P]=t[P];g.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,p,d){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,d!==!0||m===null){let g=p+_*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,M=p;b!==_;++b,M+=4)a.copy(u[b]).applyMatrix4(v,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var uo=class extends Xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Da(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new jt(5,5,5),r=new $n({name:"CubemapFromEquirect",uniforms:js(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:An,blending:Ys});r.uniforms.tEquirect.value=t;let a=new Rt(s,r),o=t.minFilter;return t.minFilter===Ki&&(t.minFilter=Tn),new Or(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},pp=256,Hy=3,Gy=20,Op=256,Bp=16,Vy=3,Wy=new F,Xy=new $e,Wr=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Or(1,10,null),this._boxMesh=new Rt(new jt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=Wy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(Xy));let m=new Or(i,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=d,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(pp,Ou(e))}_fromTexture(e,t){e.mapping===Zs||e.mapping===zr?this._setSize(e.image.length===0?pp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=mp(e,!1,!1),i=Math.log2(e)-Hy;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=mp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Zs||e.mapping===zr?(this._cubemapMaterial===null&&(this._cubemapMaterial=xp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=qy(),this._integrationMaterial=Yy());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Bp);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Vy)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Op*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=$y());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function mp(n,e,t){return new uo(n,{minFilter:Ki,generateMipmaps:e,type:gi,colorSpace:wa,depthBuffer:t})}function fo(n,e,t){return new $n({name:n,uniforms:e,vertexShader:xt.cube_vert,fragmentShader:t,side:An,blending:Ys,depthTest:!1,depthWrite:!1})}function qy(){return fo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Op}u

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
	`)}function Yy(){return fo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bp}},`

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
	`)}function $y(){return fo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Gy}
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
	`)}function gp(){return fo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function xp(){return fo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Zy(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===Vl||p===Wl)if(e.has(f)){let d=e.get(f).texture;return o(d,f.mapping)}else{let d=f.image;if(d&&d.height>0){let _=new uo(d.height);return _.fromEquirectangularTexture(n,f),e.set(f,_),f.addEventListener("dispose",c),o(_.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,d=p===Vl||p===Wl,_=p===Zs||p===zr;if(d||_){let m=t.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new Wr(n)),m=d?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let v=f.image;return d&&v&&v.height>0||_&&v&&l(v)?(i===null&&(i=new Wr(n)),m=d?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,p){return p===Vl?f.mapping=Zs:p===Wl&&(f.mapping=zr),f}function l(f){let p=0,d=6;for(let _=0;_<d;_++)f[_]!==void 0&&p++;return p===d}function c(f){let p=f.target;p.removeEventListener("dispose",c);let d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function Jy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&ya("WebGLRenderer: "+i+" extension not supported."),s}}}function Ky(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(d=>delete s[d]);function o(d){l(d.target)}function l(d){d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id],a.unregister(d);let _=r.get(d);_&&(e.remove(_),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function c(d,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(d){let _=d.attributes;for(let m in _)e.update(_[m],n.ARRAY_BUFFER)}function u(d){let _=d.index,m=d.attributes.position,g=0;if(m===void 0)return;let v=_!==null?_.array.length:m.array.length/3-1,b=m.count>=65535?Pa:Ca,M=new b(Math.ceil(v/3)*6,1),P=M.array;if(_!==null){let y=_.array;g=_.version;for(let E=0,U=0;E<v;E+=3){let D=y[E+0],B=y[E+1],R=y[E+2];P[U++]=D,P[U++]=B,P[U++]=B,P[U++]=R,P[U++]=R,P[U++]=D}}else{g=m.version;for(let y=0,E=0;y<v;y+=3){let U=y+0,D=y+1,B=y+2;P[E++]=U,P[E++]=D,P[E++]=D,P[E++]=B,P[E++]=B,P[E++]=U}}M.version=g;let T=r.get(d);T&&e.remove(T),r.set(d,M)}function f(d){let _=r.get(d);if(_){let m=d.index;m!==null&&_.version<m.version&&u(d)}else u(d);return r.get(d)}function p(){for(let d in s){let _=s[d].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:f,dispose:p}}function jy(n,e,t){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*a),t.update(f,i,1)}function c(u,f,p){p!==0&&(n.drawElementsInstanced(i,f,r,u*a,p),t.update(f,i,p))}function h(u,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,p);let _=0;for(let m=0;m<p;m++)_+=f[m];t.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Qy(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:rt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function e_(n,e,t){let i=new WeakMap,s=new qt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let U=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",U)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],b=0;p===!0&&(b=1),d===!0&&(b=2),_===!0&&(b=3);let M=o.attributes.position.count*b,P=1;M>e.maxTextureSize&&(P=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let T=new Float32Array(M*P*4*u),y=new Aa(T,M,P,u);y.type=oi,y.needsUpdate=!0;let E=b*4;for(let D=0;D<u;D++){let B=m[D],R=g[D],L=v[D],A=M*P*4*D;for(let z=0;z<B.count;z++){let O=z*E;p===!0&&(s.fromBufferAttribute(B,z),T[A+O+0]=s.x,T[A+O+1]=s.y,T[A+O+2]=s.z,T[A+O+3]=0),d===!0&&(s.fromBufferAttribute(R,z),T[A+O+4]=s.x,T[A+O+5]=s.y,T[A+O+6]=s.z,T[A+O+7]=0),_===!0&&(s.fromBufferAttribute(L,z),T[A+O+8]=s.x,T[A+O+9]=s.y,T[A+O+10]=s.z,T[A+O+11]=L.itemSize===4?s.w:1)}}f={count:u,texture:y,size:new de(M,P)},i.set(o,f),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let d=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",d),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function t_(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var n_={[yu]:"LINEAR_TONE_MAPPING",[_u]:"REINHARD_TONE_MAPPING",[vu]:"CINEON_TONE_MAPPING",[eo]:"ACES_FILMIC_TONE_MAPPING",[bu]:"AGX_TONE_MAPPING",[Su]:"NEUTRAL_TONE_MAPPING",[Mu]:"CUSTOM_TONE_MAPPING"};function i_(n,e,t,i,s,r){let a=new Xn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new cn;h.setAttribute("position",new Mt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Mt([0,2,0,0,2,0],2));let u=new Al({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Rt(h,u),p=new Ka(-1,1,1,-1,0,1),d=null,_=null,m=!1,g,v=null,b=[],M=!1;this.setSize=function(P,T){a.setSize(P,T),o!==null&&o.setSize(P,T),l!==null&&l.setSize(P,T);for(let y=0;y<b.length;y++){let E=b[y];E.setSize&&E.setSize(P,T)}},this.setEffects=function(P){b=P,M=b.length>0&&b[0].isRenderPass===!0;let T=a.width,y=a.height;b.length>0&&o===null&&(o=new Xn(T,y,{type:gi,depthBuffer:!1,stencilBuffer:!1}),l=new Xn(T,y,{type:gi,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&b.some(U=>U.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new Zi(T,y),r===!0&&(c.format=ji,c.type=Js)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let U=0;U<b.length;U++){let D=b[U];D.setSize&&D.setSize(T,y),E&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(P,T){if(m||P.toneMapping===Ai&&b.length===0)return!1;if(v=T,T!==null){let y=T.width,E=T.height;(a.width!==y||a.height!==E)&&this.setSize(y,E)}return M===!1&&P.setRenderTarget(a),g=P.toneMapping,P.toneMapping=Ai,!0},this.hasRenderPass=function(){return M},this.end=function(P,T){P.toneMapping=g,m=!0;let y=a,E=o;for(let U=0;U<b.length;U++){let D=b[U];D.enabled!==!1&&(D.render(P,E,y,T),D.needsSwap!==!1&&(y=E,E=E===o?l:o))}if(d!==P.outputColorSpace||_!==P.toneMapping){d=P.outputColorSpace,_=P.toneMapping,u.defines={},Tt.getTransfer(d)===Gt&&(u.defines.SRGB_TRANSFER="");let U=n_[_];U&&(u.defines[U]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,P.setRenderTarget(v),P.render(f,p),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var kp=new On,zp=new Zi(1,1),Hp=new Na(1),Gp=new Aa,Vp=new yl,Wp=new Da,yp=[],_p=[],vp=new Float32Array(16),Mp=new Float32Array(9),bp=new Float32Array(4);function Xr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=yp[s];if(r===void 0&&(r=new Float32Array(s),yp[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function mn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function gn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Lc(n,e){let t=_p[e];t===void 0&&(t=new Int32Array(e),_p[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function s_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function r_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;n.uniform2fv(this.addr,e),gn(t,e)}}function a_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mn(t,e))return;n.uniform3fv(this.addr,e),gn(t,e)}}function o_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;n.uniform4fv(this.addr,e),gn(t,e)}}function l_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(mn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,i))return;bp.set(i),n.uniformMatrix2fv(this.addr,!1,bp),gn(t,i)}}function c_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(mn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,i))return;Mp.set(i),n.uniformMatrix3fv(this.addr,!1,Mp),gn(t,i)}}function h_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(mn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,i))return;vp.set(i),n.uniformMatrix4fv(this.addr,!1,vp),gn(t,i)}}function u_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function d_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;n.uniform2iv(this.addr,e),gn(t,e)}}function f_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;n.uniform3iv(this.addr,e),gn(t,e)}}function p_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;n.uniform4iv(this.addr,e),gn(t,e)}}function m_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function g_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;n.uniform2uiv(this.addr,e),gn(t,e)}}function x_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;n.uniform3uiv(this.addr,e),gn(t,e)}}function y_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;n.uniform4uiv(this.addr,e),gn(t,e)}}function Dc(n){return n.version===0&&(n.compareFunction=Du,n.needsUpdate=!0),n}function __(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Dc(zp):r=kp,t.setTexture2D(e||r,s)}function v_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Vp,s)}function M_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Dc(Hp):r=Wp,t.setTextureCube(e||r,s)}function b_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Gp,s)}function S_(n){switch(n){case 5126:return s_;case 35664:return r_;case 35665:return a_;case 35666:return o_;case 35674:return l_;case 35675:return c_;case 35676:return h_;case 5124:case 35670:return u_;case 35667:case 35671:return d_;case 35668:case 35672:return f_;case 35669:case 35673:return p_;case 5125:return m_;case 36294:return g_;case 36295:return x_;case 36296:return y_;case 35678:case 36198:case 36298:case 36306:case 35682:return __;case 35679:case 36299:case 36307:return v_;case 35680:case 36300:case 36308:case 36293:return M_;case 36289:case 36303:case 36311:case 36292:return b_}}function w_(n,e){n.uniform1fv(this.addr,e)}function E_(n,e){let t=Xr(e,this.size,2);n.uniform2fv(this.addr,t)}function T_(n,e){let t=Xr(e,this.size,3);n.uniform3fv(this.addr,t)}function A_(n,e){let t=Xr(e,this.size,4);n.uniform4fv(this.addr,t)}function R_(n,e){let t=Xr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function C_(n,e){let t=Xr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function P_(n,e){let t=Xr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function I_(n,e){n.uniform1iv(this.addr,e)}function L_(n,e){n.uniform2iv(this.addr,e)}function D_(n,e){n.uniform3iv(this.addr,e)}function N_(n,e){n.uniform4iv(this.addr,e)}function U_(n,e){n.uniform1uiv(this.addr,e)}function F_(n,e){n.uniform2uiv(this.addr,e)}function O_(n,e){n.uniform3uiv(this.addr,e)}function B_(n,e){n.uniform4uiv(this.addr,e)}function k_(n,e,t){let i=this.cache,s=e.length,r=Lc(t,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Dc(zp):a=kp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function z_(n,e,t){let i=this.cache,s=e.length,r=Lc(t,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Vp,r[a])}function H_(n,e,t){let i=this.cache,s=e.length,r=Lc(t,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Dc(Hp):a=Wp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function G_(n,e,t){let i=this.cache,s=e.length,r=Lc(t,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Gp,r[a])}function V_(n){switch(n){case 5126:return w_;case 35664:return E_;case 35665:return T_;case 35666:return A_;case 35674:return R_;case 35675:return C_;case 35676:return P_;case 5124:case 35670:return I_;case 35667:case 35671:return L_;case 35668:case 35672:return D_;case 35669:case 35673:return N_;case 5125:return U_;case 36294:return F_;case 36295:return O_;case 36296:return B_;case 35678:case 36198:case 36298:case 36306:case 35682:return k_;case 35679:case 36299:case 36307:return z_;case 35680:case 36300:case 36308:case 36293:return H_;case 36289:case 36303:case 36311:case 36292:return G_}}var Ku=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=S_(t.type)}},ju=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=V_(t.type)}},Qu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Zu=/(\w+)(\])?(\[|\.)?/g;function Sp(n,e){n.seq.push(e),n.map[e.id]=e}function W_(n,e,t){let i=n.name,s=i.length;for(Zu.lastIndex=0;;){let r=Zu.exec(i),a=Zu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Sp(t,c===void 0?new Ku(o,n,e):new ju(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new Qu(o),Sp(t,u)),t=u}}}var Vr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);W_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function wp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var X_=37297,q_=0;function Y_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Ep=new ot;function $_(n){Tt._getMatrix(Ep,Tt.workingColorSpace,n);let e=`mat3( ${Ep.elements.map(t=>t.toFixed(4))} )`;switch(Tt.getTransfer(n)){case Ea:return[e,"LinearTransferOETF"];case Gt:return[e,"sRGBTransferOETF"];default:return tt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Tp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Y_(n.getShaderSource(e),o)}else return r}function Z_(n,e){let t=$_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var J_={[yu]:"Linear",[_u]:"Reinhard",[vu]:"Cineon",[eo]:"ACESFilmic",[bu]:"AgX",[Su]:"Neutral",[Mu]:"Custom"};function K_(n,e){let t=J_[e];return t===void 0?(tt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Pc=new F;function j_(){Tt.getLuminanceCoefficients(Pc);let n=Pc.x.toFixed(4),e=Pc.y.toFixed(4),t=Pc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Q_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ho).join(`
`)}function ev(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function tv(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ho(n){return n!==""}function Ap(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Rp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var nv=/^[ \t]*#include +<([\w\d./]+)>/gm;function ed(n){return n.replace(nv,iv)}function iv(n,e){let t=xt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ed(t)}var sv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cp(n){return n.replace(sv,rv)}function rv(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var av={[qs]:"SHADOWMAP_TYPE_PCF",[Br]:"SHADOWMAP_TYPE_VSM"};function ov(n){return av[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var lv={[zr]:"ENVMAP_MODE_REFRACTION"};function cv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":lv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var hv={[Gl]:"ENVMAP_BLENDING_MULTIPLY",[Gf]:"ENVMAP_BLENDING_MIX",[Vf]:"ENVMAP_BLENDING_ADD"};function uv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":hv[n.combine]||"ENVMAP_BLENDING_NONE"}function dv(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=ov(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=cv(t),u=uv(t),f=Q_(t),p=ev(r),d=s.createProgram(),_,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ho).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ho).join(`
`),m.length>0&&(m+=`
`)):(_=[Pp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ho).join(`
`),m=[Pp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ai?"#define TONE_MAPPING":"",t.toneMapping!==Ai?xt.tonemapping_pars_fragment:"",t.toneMapping!==Ai?K_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,Z_("linearToOutputTexel",t.outputColorSpace),j_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ho).join(`
`)),a=ed(a),a=Ap(a,t),a=Rp(a,t),o=ed(o),o=Ap(o,t),o=Rp(o,t),a=Cp(a),o=Cp(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===Nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+_+a,b=g+m+o,M=wp(s,s.VERTEX_SHADER,v),P=wp(s,s.FRAGMENT_SHADER,b);s.attachShader(d,M),s.attachShader(d,P),t.index0AttributeName!==void 0?s.bindAttribLocation(d,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function T(D){if(n.debug.checkShaderErrors){let B=s.getProgramInfoLog(d)||"",R=s.getShaderInfoLog(M)||"",L=s.getShaderInfoLog(P)||"",A=B.trim(),z=R.trim(),O=L.trim(),k=!0,te=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,d,M,P);else{let V=Tp(s,M,"vertex"),W=Tp(s,P,"fragment");rt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+A+`
`+V+`
`+W)}else A!==""?tt("WebGLProgram: Program Info Log:",A):(z===""||O==="")&&(te=!1);te&&(D.diagnostics={runnable:k,programLog:A,vertexShader:{log:z,prefix:_},fragmentShader:{log:O,prefix:m}})}s.deleteShader(M),s.deleteShader(P),y=new Vr(s,d),E=tv(s,d)}let y;this.getUniforms=function(){return y===void 0&&T(this),y};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(d,X_)),U},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=q_++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=M,this.fragmentShader=P,this}var fv=0,td=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new nd(e),t.set(e,i)),i}},nd=class{constructor(e){this.id=fv++,this.code=e,this.usedTimes=0}};function pv(n){return n===Ss||n===ao||n===oo}function mv(n,e,t,i,s,r){let a=new Rr,o=new td,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return l.add(y),y===0?"uv":`uv${y}`}function d(y,E,U,D,B,R){let L=D.fog,A=B.geometry,z=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?D.environment:null,O=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,k=e.get(y.envMap||z,O),te=f[y.type],V=i.precision;y.precision!==null&&(V=i.getMaxPrecision(y.precision),V!==y.precision&&tt("WebGLProgram.getParameters:",y.precision,"not supported, using",V,"instead."));let W=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,ee=W!==void 0?W.length:0,ce=0;A.morphAttributes.position!==void 0&&(ce=1),A.morphAttributes.normal!==void 0&&(ce=2),A.morphAttributes.color!==void 0&&(ce=3);let Pe,j,ge,De;if(te){let Le=Ci[te];Pe=Le.vertexShader,j=Le.fragmentShader}else{Pe=y.vertexShader,j=y.fragmentShader;let Le=o.getVertexShaderStage(y),Dt=o.getFragmentShaderStage(y);o.update(y,Le,Dt),ge=Le.id,De=Dt.id}let We=n.getRenderTarget(),Ce=n.state.buffers.depth.getReversed(),Je=B.isInstancedMesh===!0,Bt=B.isBatchedMesh===!0,qe=!!y.map,ht=!!y.matcap,ut=!!k,ae=ut&&k.isPMREMTexture===!0,Ee=!!y.aoMap,Te=!!y.lightMap,Oe=!!y.bumpMap&&y.wireframe===!1,Ie=!!y.normalMap,at=!!y.displacementMap,Ge=!!y.emissiveMap,lt=!!y.metalnessMap,nt=!!y.roughnessMap,St=y.anisotropy>0,G=y.clearcoat>0,Et=y.diffuseRoughness>0,st=y.dispersion>0,Lt=y.retroreflectivity>0,ve=y.iridescence>0,Wt=y.sheen>0,Ye=y.transmission>0,it=St&&!!y.anisotropyMap,I=G&&!!y.clearcoatMap,S=G&&!!y.clearcoatNormalMap,Y=G&&!!y.clearcoatRoughnessMap,ue=Et&&!!y.diffuseRoughnessMap,oe=ve&&!!y.iridescenceMap,Se=ve&&!!y.iridescenceThicknessMap,Me=Wt&&!!y.sheenColorMap,ie=Wt&&!!y.sheenRoughnessMap,se=!!y.specularMap,Ae=!!y.specularColorMap,N=!!y.specularIntensityMap,re=Ye&&!!y.transmissionMap,ne=Ye&&!!y.thicknessMap,Re=!!y.gradientMap,xe=!!y.alphaMap,ye=y.alphaTest>0,Ve=!!y.alphaHash,dt=!!y.extensions,pe=Ai;y.toneMapped&&(We===null||We.isXRRenderTarget===!0)&&(pe=n.toneMapping);let Xe=ae?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,ft={shaderID:te,shaderType:y.type,shaderName:y.name,vertexShader:Pe,fragmentShader:j,defines:y.defines,customVertexShaderID:ge,customFragmentShaderID:De,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:V,batching:Bt,batchingColor:Bt&&B._colorsTexture!==null,instancing:Je,instancingColor:Je&&B.instanceColor!==null,instancingMorph:Je&&B.morphTexture!==null,outputColorSpace:We===null?n.outputColorSpace:We.isXRRenderTarget===!0?We.texture.colorSpace:Tt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:qe,matcap:ht,envMap:ut,envMapMode:ut&&k.mapping,envMapPMREM:ae,envMapMaxLod:ae?Xe.length-1:null,envMapSize:ae?Xe[0].width:null,aoMap:Ee,lightMap:Te,bumpMap:Oe,normalMap:Ie,displacementMap:at,emissiveMap:Ge,normalMapObjectSpace:Ie&&y.normalMapType===qf,normalMapTangentSpace:Ie&&y.normalMapType===lo,packedNormalMap:Ie&&y.normalMapType===lo&&pv(y.normalMap.format),metalnessMap:lt,roughnessMap:nt,anisotropy:St,anisotropyMap:it,clearcoat:G,clearcoatMap:I,clearcoatNormalMap:S,clearcoatRoughnessMap:Y,diffuseRoughness:Et,diffuseRoughnessMap:ue,dispersion:st,retroreflection:Lt,iridescence:ve,iridescenceMap:oe,iridescenceThicknessMap:Se,sheen:Wt,sheenColorMap:Me,sheenRoughnessMap:ie,specularMap:se,specularColorMap:Ae,specularIntensityMap:N,transmission:Ye,transmissionMap:re,thicknessMap:ne,gradientMap:Re,opaque:y.transparent===!1&&y.blending===kr&&y.alphaToCoverage===!1,alphaMap:xe,alphaTest:ye,alphaHash:Ve,combine:y.combine,mapUv:qe&&p(y.map.channel),aoMapUv:Ee&&p(y.aoMap.channel),lightMapUv:Te&&p(y.lightMap.channel),bumpMapUv:Oe&&p(y.bumpMap.channel),normalMapUv:Ie&&p(y.normalMap.channel),displacementMapUv:at&&p(y.displacementMap.channel),emissiveMapUv:Ge&&p(y.emissiveMap.channel),metalnessMapUv:lt&&p(y.metalnessMap.channel),roughnessMapUv:nt&&p(y.roughnessMap.channel),anisotropyMapUv:it&&p(y.anisotropyMap.channel),clearcoatMapUv:I&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:S&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&p(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&p(y.diffuseRoughnessMap.channel),iridescenceMapUv:oe&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:ie&&p(y.sheenRoughnessMap.channel),specularMapUv:se&&p(y.specularMap.channel),specularColorMapUv:Ae&&p(y.specularColorMap.channel),specularIntensityMapUv:N&&p(y.specularIntensityMap.channel),transmissionMapUv:re&&p(y.transmissionMap.channel),thicknessMapUv:ne&&p(y.thicknessMap.channel),alphaMapUv:xe&&p(y.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(Ie||St),vertexNormals:!!A.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!A.attributes.uv&&(qe||xe),fog:!!L,useFog:y.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||A.attributes.normal===void 0&&Ie===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ce,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:ce,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:R.filter(Le=>Le.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:pe,decodeVideoTexture:qe&&y.map.isVideoTexture===!0&&Tt.getTransfer(y.map.colorSpace)===Gt,decodeVideoTextureEmissive:Ge&&y.emissiveMap.isVideoTexture===!0&&Tt.getTransfer(y.emissiveMap.colorSpace)===Gt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===hn,flipSided:y.side===An,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:dt&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(dt&&y.extensions.multiDraw===!0||Bt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ft.vertexUv1s=l.has(1),ft.vertexUv2s=l.has(2),ft.vertexUv3s=l.has(3),l.clear(),ft}function _(y){let E=[];if(y.shaderID?E.push(y.shaderID):(E.push(y.customVertexShaderID),E.push(y.customFragmentShaderID)),y.defines!==void 0)for(let U in y.defines)E.push(U),E.push(y.defines[U]);return y.isRawShaderMaterial===!1&&(m(E,y),g(E,y),E.push(n.outputColorSpace)),E.push(y.customProgramCacheKey),E.join()}function m(y,E){y.push(E.precision),y.push(E.outputColorSpace),y.push(E.envMapMode),y.push(E.envMapPMREM),y.push(E.envMapMaxLod),y.push(E.envMapSize),y.push(E.mapUv),y.push(E.alphaMapUv),y.push(E.lightMapUv),y.push(E.aoMapUv),y.push(E.bumpMapUv),y.push(E.normalMapUv),y.push(E.displacementMapUv),y.push(E.emissiveMapUv),y.push(E.metalnessMapUv),y.push(E.roughnessMapUv),y.push(E.anisotropyMapUv),y.push(E.clearcoatMapUv),y.push(E.clearcoatNormalMapUv),y.push(E.clearcoatRoughnessMapUv),y.push(E.diffuseRoughnessMapUv),y.push(E.iridescenceMapUv),y.push(E.iridescenceThicknessMapUv),y.push(E.sheenColorMapUv),y.push(E.sheenRoughnessMapUv),y.push(E.specularMapUv),y.push(E.specularColorMapUv),y.push(E.specularIntensityMapUv),y.push(E.transmissionMapUv),y.push(E.thicknessMapUv),y.push(E.combine),y.push(E.fogExp2),y.push(E.sizeAttenuation),y.push(E.morphTargetsCount),y.push(E.numSunLights),y.push(E.numDirLights),y.push(E.numPointLights),y.push(E.numSpotLights),y.push(E.numSpotLightMaps),y.push(E.numHemiLights),y.push(E.numRectAreaLights),y.push(E.numSunLightShadows),y.push(E.numDirLightShadows),y.push(E.numPointLightShadows),y.push(E.numSpotLightShadows),y.push(E.numSpotLightShadowsWithMaps),y.push(E.numLightProbes),y.push(E.numLightProbeGrids),y.push(E.shadowMapType),y.push(E.toneMapping),y.push(E.numClippingPlanes),y.push(E.numClipIntersection),y.push(E.depthPacking)}function g(y,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function v(y){let E=f[y.type],U;if(E){let D=Ci[E];U=up.clone(D.uniforms)}else U=y.uniforms;return U}function b(y,E){let U=h.get(E);return U!==void 0?++U.usedTimes:(U=new dv(n,E,y,s),c.push(U),h.set(E,U)),U}function M(y){if(--y.usedTimes===0){let E=c.indexOf(y);c[E]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function P(y){o.remove(y)}function T(){o.dispose()}return{getParameters:d,getProgramCacheKey:_,getUniforms:v,acquireProgram:b,releaseProgram:M,releaseShaderCache:P,programs:c,dispose:T}}function gv(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function xv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Ip(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Lp(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,d,_,m,g){let v=n[e];return v===void 0?(v={id:f.id,object:f,geometry:p,material:d,materialVariant:a(f),groupOrder:_,renderOrder:f.renderOrder,z:m,group:g},n[e]=v):(v.id=f.id,v.object=f,v.geometry=p,v.material=d,v.materialVariant=a(f),v.groupOrder=_,v.renderOrder=f.renderOrder,v.z=m,v.group=g),e++,v}function l(f,p,d,_,m,g,v){v.reversedDepth===!0&&(m=-m);let b=o(f,p,d,_,m,g);d.transmission>0?i.push(b):d.transparent===!0?s.push(b):t.push(b)}function c(f,p,d,_,m,g){let v=o(f,p,d,_,m,g);d.transmission>0?i.unshift(v):d.transparent===!0?s.unshift(v):t.unshift(v)}function h(f,p){t.length>1&&t.sort(f||xv),i.length>1&&i.sort(p||Ip),s.length>1&&s.sort(p||Ip)}function u(){for(let f=e,p=n.length;f<p;f++){let d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function yv(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Lp,n.set(i,[a])):s>=r.length?(a=new Lp,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function _v(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new $e};break;case"SpotLight":t={position:new F,direction:new F,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function vv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Mv=0;function bv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Sv(n){let e=new _v,t=vv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);let s=new F,r=new Vt,a=new Vt;function o(c){let h=0,u=0,f=0;for(let R=0;R<9;R++)i.probe[R].set(0,0,0);let p=0,d=0,_=0,m=0,g=0,v=0,b=0,M=0,P=0,T=0,y=0,E=0,U=0,D=0;c.sort(bv);for(let R=0,L=c.length;R<L;R++){let A=c[R],z=A.color,O=A.intensity,k=A.distance,te=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===Ss?te=A.shadow.map.texture:te=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)h+=z.r*O,u+=z.g*O,f+=z.b*O;else if(A.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(A.sh.coefficients[V],O);D++}else if(A.isSunLight){let V=e.get(A);if(V.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let W=A.shadow,ee=t.get(A);ee.shadowIntensity=W.intensity,ee.shadowBias=W.bias,ee.shadowNormalBias=W.normalBias,ee.shadowRadius=W.radius,ee.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[d]=ee,i.sunShadowMap[d]=te;let ce=W.getViewportCount();for(let Pe=0;Pe<ce;Pe++)i.sunShadowMatrix[_+Pe]=W.getMatrix(Pe),i.sunShadowCascade[_+Pe]=W._cascadeData[Pe];_+=ce,d++}i.sun[p]=V,p++}else if(A.isDirectionalLight){let V=e.get(A);if(V.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let W=A.shadow,ee=t.get(A);ee.shadowIntensity=W.intensity,ee.shadowBias=W.bias,ee.shadowNormalBias=W.normalBias,ee.shadowRadius=W.radius,ee.shadowMapSize=W.mapSize,i.directionalShadow[m]=ee,i.directionalShadowMap[m]=te,i.directionalShadowMatrix[m]=A.shadow.matrix,P++}i.directional[m]=V,m++}else if(A.isSpotLight){let V=e.get(A);V.position.setFromMatrixPosition(A.matrixWorld),V.color.copy(z).multiplyScalar(O),V.distance=k,V.coneCos=Math.cos(A.angle),V.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),V.decay=A.decay,i.spot[v]=V;let W=A.shadow;if(A.map&&(i.spotLightMap[E]=A.map,E++,W.updateMatrices(A),A.castShadow&&U++),i.spotLightMatrix[v]=W.matrix,A.castShadow){let ee=t.get(A);ee.shadowIntensity=W.intensity,ee.shadowBias=W.bias,ee.shadowNormalBias=W.normalBias,ee.shadowRadius=W.radius,ee.shadowMapSize=W.mapSize,i.spotShadow[v]=ee,i.spotShadowMap[v]=te,y++}v++}else if(A.isRectAreaLight){let V=e.get(A);V.color.copy(z).multiplyScalar(O),V.halfWidth.set(A.width*.5,0,0),V.halfHeight.set(0,A.height*.5,0),i.rectArea[b]=V,b++}else if(A.isPointLight){let V=e.get(A);if(V.color.copy(A.color).multiplyScalar(A.intensity),V.distance=A.distance,V.decay=A.decay,A.castShadow){let W=A.shadow,ee=t.get(A);ee.shadowIntensity=W.intensity,ee.shadowBias=W.bias,ee.shadowNormalBias=W.normalBias,ee.shadowRadius=W.radius,ee.shadowMapSize=W.mapSize,ee.shadowCameraNear=W.camera.near,ee.shadowCameraFar=W.camera.far,i.pointShadow[g]=ee,i.pointShadowMap[g]=te,i.pointShadowMatrix[g]=A.shadow.matrix,T++}i.point[g]=V,g++}else if(A.isHemisphereLight){let V=e.get(A);V.skyColor.copy(A.color).multiplyScalar(O),V.groundColor.copy(A.groundColor).multiplyScalar(O),i.hemi[M]=V,M++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ue.LTC_FLOAT_1,i.rectAreaLTC2=Ue.LTC_FLOAT_2):(i.rectAreaLTC1=Ue.LTC_HALF_1,i.rectAreaLTC2=Ue.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let B=i.hash;(B.sunLength!==p||B.directionalLength!==m||B.pointLength!==g||B.spotLength!==v||B.rectAreaLength!==b||B.hemiLength!==M||B.numSunShadows!==d||B.numDirectionalShadows!==P||B.numPointShadows!==T||B.numSpotShadows!==y||B.numSpotMaps!==E||B.numLightProbes!==D)&&(i.sun.length=p,i.directional.length=m,i.spot.length=v,i.rectArea.length=b,i.point.length=g,i.hemi.length=M,i.sunShadow.length=d,i.sunShadowMap.length=d,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=P,i.directionalShadowMap.length=P,i.directionalShadowMatrix.length=P,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+E-U,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=U,i.numLightProbes=D,B.sunLength=p,B.directionalLength=m,B.pointLength=g,B.spotLength=v,B.rectAreaLength=b,B.hemiLength=M,B.numSunShadows=d,B.numDirectionalShadows=P,B.numPointShadows=T,B.numSpotShadows=y,B.numSpotMaps=E,B.numLightProbes=D,i.version=Mv++)}function l(c,h){let u=0,f=0,p=0,d=0,_=0,m=0,g=h.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let M=c[v];if(M.isSunLight){let P=i.sun[u];P.direction.setFromMatrixPosition(M.matrixWorld),P.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let P=i.directional[f];P.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(g),f++}else if(M.isSpotLight){let P=i.spot[d];P.position.setFromMatrixPosition(M.matrixWorld),P.position.applyMatrix4(g),P.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(g),d++}else if(M.isRectAreaLight){let P=i.rectArea[_];P.position.setFromMatrixPosition(M.matrixWorld),P.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),P.halfWidth.set(M.width*.5,0,0),P.halfHeight.set(0,M.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){let P=i.point[p];P.position.setFromMatrixPosition(M.matrixWorld),P.position.applyMatrix4(g),p++}else if(M.isHemisphereLight){let P=i.hemi[m];P.direction.setFromMatrixPosition(M.matrixWorld),P.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function Dp(n){let e=new Sv(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){i.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function wv(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Dp(n),e.set(s,[o])):r>=a.length?(o=new Dp(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Ev=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tv=`uniform sampler2D shadow_pass;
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
}`,Av=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Rv=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Np=new Vt,co=new F,Ju=new F;function Cv(n,e,t){let i=new ps,s=new de,r=new de,a=new qt,o=new Rl,l=new Cl,c={},h=t.maxTextureSize,u={[bs]:An,[An]:bs,[hn]:hn},f=new $n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:Ev,fragmentShader:Tv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let d=new cn;d.setAttribute("position",new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Rt(d,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qs;let g=this.type;this.render=function(T,y,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Sf&&(tt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qs);let U=n.getRenderTarget(),D=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),R=n.state;R.setBlending(Ys),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let L=g!==this.type;L&&y.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(z=>z.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,z=T.length;A<z;A++){let O=T[A],k=O.shadow;if(k===void 0){tt("WebGLShadowMap:",O,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let te=k.getFrameExtents();s.multiply(te),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/te.x),s.x=r.x*te.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/te.y),s.y=r.y*te.y,k.mapSize.y=r.y));let V=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=V,k.map===null||L===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Br){if(O.isPointLight){tt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Xn(s.x,s.y,{format:Ss,type:gi,minFilter:Tn,magFilter:Tn,generateMipmaps:!1}),k.map.texture.name=O.name+".shadowMap",k.map.depthTexture=new Zi(s.x,s.y,oi),k.map.depthTexture.name=O.name+".shadowMapDepth",k.map.depthTexture.format=Yi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Mn,k.map.depthTexture.magFilter=Mn}else O.isPointLight?(k.map=new uo(s.x),k.map.depthTexture=new Na(s.x,mi)):(k.map=new Xn(s.x,s.y),k.map.depthTexture=new Zi(s.x,s.y,mi)),k.map.depthTexture.name=O.name+".shadowMap",k.map.depthTexture.format=Yi,this.type===qs?(k.map.depthTexture.compareFunction=V?Lu:Iu,k.map.depthTexture.minFilter=Tn,k.map.depthTexture.magFilter=Tn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Mn,k.map.depthTexture.magFilter=Mn);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let W=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();O.isPointLight!==!0&&k.updateMatrices(O,E);let ee=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:E.layers;for(let ce=0;ce<W;ce++){let Pe=k.getCamera(ce);if(O.isPointLight){let j=k.camera,ge=k.matrix,De=O.distance||j.far;De!==j.far&&(j.far=De,j.updateProjectionMatrix()),co.setFromMatrixPosition(O.matrixWorld),j.position.copy(co),Ju.copy(j.position),Ju.add(Av[ce]),j.up.copy(Rv[ce]),j.lookAt(Ju),j.updateMatrixWorld(),ge.makeTranslation(-co.x,-co.y,-co.z),Np.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Np,j.coordinateSystem,j.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,ce),n.clear();else{ce===0&&(n.setRenderTarget(k.map),n.clear());let j=k.getViewport(ce);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),R.viewport(a)}i=k.getFrustum(ce),M(y,E,Pe,O,ee,this.type)}k.isPointLightShadow!==!0&&this.type===Br&&v(k,E),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(U,D,B)};function v(T,y){let E=e.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new Xn(s.x,s.y,{format:Ss,type:gi}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(y,null,E,f,_,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(y,null,E,p,_,null)}function b(T,y,E,U){let D=null,B=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(B!==void 0)D=B;else if(D=E.isPointLight===!0?l:o,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let R=D.uuid,L=y.uuid,A=c[R];A===void 0&&(A={},c[R]=A);let z=A[L];z===void 0&&(z=D.clone(),A[L]=z,y.addEventListener("dispose",P)),D=z}if(D.visible=y.visible,D.wireframe=y.wireframe,U===Br?D.side=y.shadowSide!==null?y.shadowSide:y.side:D.side=y.shadowSide!==null?y.shadowSide:u[y.side],D.alphaMap=y.alphaMap,D.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,D.map=y.map,D.clipShadows=y.clipShadows,D.clippingPlanes=y.clippingPlanes,D.clipIntersection=y.clipIntersection,D.displacementMap=y.displacementMap,D.displacementScale=y.displacementScale,D.displacementBias=y.displacementBias,D.wireframeLinewidth=y.wireframeLinewidth,D.linewidth=y.linewidth,E.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let R=n.properties.get(D);R.light=E}return D}function M(T,y,E,U,D,B){if(T.visible===!1)return;if(T.layers.test(D)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&B===Br)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);let A=e.update(T),z=T.material;if(Array.isArray(z)){let O=A.groups;for(let k=0,te=O.length;k<te;k++){let V=O[k],W=z[V.materialIndex];if(W&&W.visible){let ee=b(T,W,U,B);T.onBeforeShadow(n,T,y,E,A,ee,V),n.renderBufferDirect(E,null,A,ee,T,V),T.onAfterShadow(n,T,y,E,A,ee,V)}}}else if(z.visible){let O=b(T,z,U,B);T.onBeforeShadow(n,T,y,E,A,O,null),n.renderBufferDirect(E,null,A,O,T,null),T.onAfterShadow(n,T,y,E,A,O,null)}}let L=T.children;for(let A=0,z=L.length;A<z;A++)M(L[A],y,E,U,D,B)}function P(T){T.target.removeEventListener("dispose",P);for(let E in c){let U=c[E],D=T.target.uuid;D in U&&(U[D].dispose(),delete U[D])}}}function Pv(n,e){function t(){let N=!1,re=new qt,ne=null,Re=new qt(0,0,0,0);return{setMask:function(xe){ne!==xe&&!N&&(n.colorMask(xe,xe,xe,xe),ne=xe)},setLocked:function(xe){N=xe},setClear:function(xe,ye,Ve,dt,pe){pe===!0&&(xe*=dt,ye*=dt,Ve*=dt),re.set(xe,ye,Ve,dt),Re.equals(re)===!1&&(n.clearColor(xe,ye,Ve,dt),Re.copy(re))},reset:function(){N=!1,ne=null,Re.set(-1,0,0,0)}}}function i(){let N=!1,re=!1,ne=null,Re=null,xe=null;return{setReversed:function(ye){if(re!==ye){let Ve=e.get("EXT_clip_control");ye?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),re=ye;let dt=xe;xe=null,this.setClear(dt)}},getReversed:function(){return re},setTest:function(ye){ye?Ce(n.DEPTH_TEST):Je(n.DEPTH_TEST)},setMask:function(ye){ne!==ye&&!N&&(n.depthMask(ye),ne=ye)},setFunc:function(ye){if(re&&(ye=ip[ye]),Re!==ye){switch(ye){case ol:n.depthFunc(n.NEVER);break;case ll:n.depthFunc(n.ALWAYS);break;case cl:n.depthFunc(n.LESS);break;case wr:n.depthFunc(n.LEQUAL);break;case hl:n.depthFunc(n.EQUAL);break;case ul:n.depthFunc(n.GEQUAL);break;case dl:n.depthFunc(n.GREATER);break;case fl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Re=ye}},setLocked:function(ye){N=ye},setClear:function(ye){xe!==ye&&(xe=ye,re&&(ye=1-ye),n.clearDepth(ye))},reset:function(){N=!1,ne=null,Re=null,xe=null,re=!1}}}function s(){let N=!1,re=null,ne=null,Re=null,xe=null,ye=null,Ve=null,dt=null,pe=null;return{setTest:function(Xe){N||(Xe?Ce(n.STENCIL_TEST):Je(n.STENCIL_TEST))},setMask:function(Xe){re!==Xe&&!N&&(n.stencilMask(Xe),re=Xe)},setFunc:function(Xe,ft,Le){(ne!==Xe||Re!==ft||xe!==Le)&&(n.stencilFunc(Xe,ft,Le),ne=Xe,Re=ft,xe=Le)},setOp:function(Xe,ft,Le){(ye!==Xe||Ve!==ft||dt!==Le)&&(n.stencilOp(Xe,ft,Le),ye=Xe,Ve=ft,dt=Le)},setLocked:function(Xe){N=Xe},setClear:function(Xe){pe!==Xe&&(n.clearStencil(Xe),pe=Xe)},reset:function(){N=!1,re=null,ne=null,Re=null,xe=null,ye=null,Ve=null,dt=null,pe=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,h={},u={},f={},p=new WeakMap,d=[],_=null,m=!1,g=null,v=null,b=null,M=null,P=null,T=null,y=null,E=new $e(0,0,0),U=0,D=!1,B=null,R=null,L=null,A=null,z=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,te=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(V)[1]),k=te>=1):V.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),k=te>=2);let W=null,ee={},ce=n.getParameter(n.SCISSOR_BOX),Pe=n.getParameter(n.VIEWPORT),j=new qt().fromArray(ce),ge=new qt().fromArray(Pe);function De(N,re,ne,Re){let xe=new Uint8Array(4),ye=n.createTexture();n.bindTexture(N,ye),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ve=0;Ve<ne;Ve++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(re,0,n.RGBA,1,1,Re,0,n.RGBA,n.UNSIGNED_BYTE,xe):n.texImage2D(re+Ve,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xe);return ye}let We={};We[n.TEXTURE_2D]=De(n.TEXTURE_2D,n.TEXTURE_2D,1),We[n.TEXTURE_CUBE_MAP]=De(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),We[n.TEXTURE_2D_ARRAY]=De(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),We[n.TEXTURE_3D]=De(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ce(n.DEPTH_TEST),a.setFunc(wr),Oe(!1),Ie(du),Ce(n.CULL_FACE),Ee(Ys);function Ce(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function Je(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Bt(N,re){return f[N]!==re?(n.bindFramebuffer(N,re),f[N]=re,N===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=re),N===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=re),!0):!1}function qe(N,re){let ne=d,Re=!1;if(N){ne=p.get(re),ne===void 0&&(ne=[],p.set(re,ne));let xe=N.textures;if(ne.length!==xe.length||ne[0]!==n.COLOR_ATTACHMENT0){for(let ye=0,Ve=xe.length;ye<Ve;ye++)ne[ye]=n.COLOR_ATTACHMENT0+ye;ne.length=xe.length,Re=!0}}else ne[0]!==n.BACK&&(ne[0]=n.BACK,Re=!0);Re&&n.drawBuffers(ne)}function ht(N){return _!==N?(n.useProgram(N),_=N,!0):!1}let ut={[$s]:n.FUNC_ADD,[Ef]:n.FUNC_SUBTRACT,[Tf]:n.FUNC_REVERSE_SUBTRACT};ut[Af]=n.MIN,ut[Rf]=n.MAX;let ae={[Cf]:n.ZERO,[Pf]:n.ONE,[If]:n.SRC_COLOR,[gu]:n.SRC_ALPHA,[Of]:n.SRC_ALPHA_SATURATE,[Uf]:n.DST_COLOR,[Df]:n.DST_ALPHA,[Lf]:n.ONE_MINUS_SRC_COLOR,[xu]:n.ONE_MINUS_SRC_ALPHA,[Ff]:n.ONE_MINUS_DST_COLOR,[Nf]:n.ONE_MINUS_DST_ALPHA,[Bf]:n.CONSTANT_COLOR,[kf]:n.ONE_MINUS_CONSTANT_COLOR,[zf]:n.CONSTANT_ALPHA,[Hf]:n.ONE_MINUS_CONSTANT_ALPHA};function Ee(N,re,ne,Re,xe,ye,Ve,dt,pe,Xe){if(N===Ys){m===!0&&(Je(n.BLEND),m=!1);return}if(m===!1&&(Ce(n.BLEND),m=!0),N!==wf){if(N!==g||Xe!==D){if((v!==$s||P!==$s)&&(n.blendEquation(n.FUNC_ADD),v=$s,P=$s),Xe)switch(N){case kr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fu:n.blendFunc(n.ONE,n.ONE);break;case pu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case mu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:rt("WebGLState: Invalid blending: ",N);break}else switch(N){case kr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case pu:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mu:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",N);break}b=null,M=null,T=null,y=null,E.set(0,0,0),U=0,g=N,D=Xe}return}xe=xe||re,ye=ye||ne,Ve=Ve||Re,(re!==v||xe!==P)&&(n.blendEquationSeparate(ut[re],ut[xe]),v=re,P=xe),(ne!==b||Re!==M||ye!==T||Ve!==y)&&(n.blendFuncSeparate(ae[ne],ae[Re],ae[ye],ae[Ve]),b=ne,M=Re,T=ye,y=Ve),(dt.equals(E)===!1||pe!==U)&&(n.blendColor(dt.r,dt.g,dt.b,pe),E.copy(dt),U=pe),g=N,D=!1}function Te(N,re){N.side===hn?Je(n.CULL_FACE):Ce(n.CULL_FACE);let ne=N.side===An;re&&(ne=!ne),Oe(ne),N.blending===kr&&N.transparent===!1?Ee(Ys):Ee(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let Re=N.stencilWrite;o.setTest(Re),Re&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ge(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Ce(n.SAMPLE_ALPHA_TO_COVERAGE):Je(n.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(N){B!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),B=N)}function Ie(N){N!==Mf?(Ce(n.CULL_FACE),N!==R&&(N===du?n.cullFace(n.BACK):N===bf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Je(n.CULL_FACE),R=N}function at(N){N!==L&&(k&&n.lineWidth(N),L=N)}function Ge(N,re,ne){N?(Ce(n.POLYGON_OFFSET_FILL),(A!==re||z!==ne)&&(A=re,z=ne,a.getReversed()&&(re=-re,ne=-ne),n.polygonOffset(re,ne))):Je(n.POLYGON_OFFSET_FILL)}function lt(N){N?Ce(n.SCISSOR_TEST):Je(n.SCISSOR_TEST)}function nt(N){N===void 0&&(N=n.TEXTURE0+O-1),W!==N&&(n.activeTexture(N),W=N)}function St(N,re,ne){ne===void 0&&(W===null?ne=n.TEXTURE0+O-1:ne=W);let Re=ee[ne];Re===void 0&&(Re={type:void 0,texture:void 0},ee[ne]=Re),(Re.type!==N||Re.texture!==re)&&(W!==ne&&(n.activeTexture(ne),W=ne),n.bindTexture(N,re||We[N]),Re.type=N,Re.texture=re)}function G(){let N=ee[W];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Et(){try{n.compressedTexImage2D(...arguments)}catch(N){rt("WebGLState:",N)}}function st(){try{n.compressedTexImage3D(...arguments)}catch(N){rt("WebGLState:",N)}}function Lt(){try{n.texSubImage2D(...arguments)}catch(N){rt("WebGLState:",N)}}function ve(){try{n.texSubImage3D(...arguments)}catch(N){rt("WebGLState:",N)}}function Wt(){try{n.compressedTexSubImage2D(...arguments)}catch(N){rt("WebGLState:",N)}}function Ye(){try{n.compressedTexSubImage3D(...arguments)}catch(N){rt("WebGLState:",N)}}function it(){try{n.texStorage2D(...arguments)}catch(N){rt("WebGLState:",N)}}function I(){try{n.texStorage3D(...arguments)}catch(N){rt("WebGLState:",N)}}function S(){try{n.texImage2D(...arguments)}catch(N){rt("WebGLState:",N)}}function Y(){try{n.texImage3D(...arguments)}catch(N){rt("WebGLState:",N)}}function ue(N){return u[N]!==void 0?u[N]:n.getParameter(N)}function oe(N,re){u[N]!==re&&(n.pixelStorei(N,re),u[N]=re)}function Se(N){j.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),j.copy(N))}function Me(N){ge.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),ge.copy(N))}function ie(N,re){let ne=c.get(re);ne===void 0&&(ne=new WeakMap,c.set(re,ne));let Re=ne.get(N);Re===void 0&&(Re=n.getUniformBlockIndex(re,N.name),n.uniformBlockBinding(re,Re,Re),ne.set(N,Re))}function se(N,re,ne){let xe=c.get(re).get(N);l[xe]!==ne&&(n.bindBufferBase(n.UNIFORM_BUFFER,xe,ne),l[xe]=ne)}function Ae(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},W=null,ee={},f={},l={},p=new WeakMap,d=[],_=null,m=!1,g=null,v=null,b=null,M=null,P=null,T=null,y=null,E=new $e(0,0,0),U=0,D=!1,B=null,R=null,L=null,A=null,z=null,j.set(0,0,n.canvas.width,n.canvas.height),ge.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ce,disable:Je,bindFramebuffer:Bt,drawBuffers:qe,useProgram:ht,setBlending:Ee,setMaterial:Te,setFlipSided:Oe,setCullFace:Ie,setLineWidth:at,setPolygonOffset:Ge,setScissorTest:lt,activeTexture:nt,bindTexture:St,unbindTexture:G,compressedTexImage2D:Et,compressedTexImage3D:st,texImage2D:S,texImage3D:Y,pixelStorei:oe,getParameter:ue,updateUBOMapping:ie,uniformBlockBinding:se,texStorage2D:it,texStorage3D:I,texSubImage2D:Lt,texSubImage3D:ve,compressedTexSubImage2D:Wt,compressedTexSubImage3D:Ye,scissor:Se,viewport:Me,reset:Ae}}function Iv(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new de,h=new WeakMap,u=new Set,f,p=new WeakMap,d=new Set,_=new FinalizationRegistry(I=>d.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,S){return m?new OffscreenCanvas(I,S):Ta("canvas")}function v(I,S,Y){let ue=1,oe=it(I);if((oe.width>Y||oe.height>Y)&&(ue=Y/Math.max(oe.width,oe.height)),ue<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Se=Math.floor(ue*oe.width),Me=Math.floor(ue*oe.height);f===void 0&&(f=g(Se,Me));let ie=S?g(Se,Me):f;return ie.width=Se,ie.height=Me,ie.getContext("2d").drawImage(I,0,0,Se,Me),tt("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+Se+"x"+Me+")."),ie}else return"data"in I&&tt("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),I;return I}function b(I){return I.generateMipmaps}function M(I){n.generateMipmap(I)}function P(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(I,S,Y,ue,oe,Se=!1){if(I!==null){if(n[I]!==void 0)return n[I];tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Me;ue&&(Me=e.get("EXT_texture_norm16"),Me||tt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=S;if(S===n.RED&&(Y===n.FLOAT&&(ie=n.R32F),Y===n.HALF_FLOAT&&(ie=n.R16F),Y===n.UNSIGNED_BYTE&&(ie=n.R8),Y===n.UNSIGNED_SHORT&&Me&&(ie=Me.R16_EXT),Y===n.SHORT&&Me&&(ie=Me.R16_SNORM_EXT)),S===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ie=n.R8UI),Y===n.UNSIGNED_SHORT&&(ie=n.R16UI),Y===n.UNSIGNED_INT&&(ie=n.R32UI),Y===n.BYTE&&(ie=n.R8I),Y===n.SHORT&&(ie=n.R16I),Y===n.INT&&(ie=n.R32I)),S===n.RG&&(Y===n.FLOAT&&(ie=n.RG32F),Y===n.HALF_FLOAT&&(ie=n.RG16F),Y===n.UNSIGNED_BYTE&&(ie=n.RG8),Y===n.UNSIGNED_SHORT&&Me&&(ie=Me.RG16_EXT),Y===n.SHORT&&Me&&(ie=Me.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ie=n.RG8UI),Y===n.UNSIGNED_SHORT&&(ie=n.RG16UI),Y===n.UNSIGNED_INT&&(ie=n.RG32UI),Y===n.BYTE&&(ie=n.RG8I),Y===n.SHORT&&(ie=n.RG16I),Y===n.INT&&(ie=n.RG32I)),S===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ie=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(ie=n.RGB16UI),Y===n.UNSIGNED_INT&&(ie=n.RGB32UI),Y===n.BYTE&&(ie=n.RGB8I),Y===n.SHORT&&(ie=n.RGB16I),Y===n.INT&&(ie=n.RGB32I)),S===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ie=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(ie=n.RGBA16UI),Y===n.UNSIGNED_INT&&(ie=n.RGBA32UI),Y===n.BYTE&&(ie=n.RGBA8I),Y===n.SHORT&&(ie=n.RGBA16I),Y===n.INT&&(ie=n.RGBA32I)),S===n.RGB&&(Y===n.UNSIGNED_SHORT&&Me&&(ie=Me.RGB16_EXT),Y===n.SHORT&&Me&&(ie=Me.RGB16_SNORM_EXT),Y===n.UNSIGNED_INT_5_9_9_9_REV&&(ie=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(ie=n.R11F_G11F_B10F)),S===n.RGBA){let se=Se?Ea:Tt.getTransfer(oe);Y===n.FLOAT&&(ie=n.RGBA32F),Y===n.HALF_FLOAT&&(ie=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(ie=se===Gt?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT&&Me&&(ie=Me.RGBA16_EXT),Y===n.SHORT&&Me&&(ie=Me.RGBA16_SNORM_EXT),Y===n.UNSIGNED_SHORT_4_4_4_4&&(ie=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(ie=n.RGB5_A1)}return(ie===n.R16F||ie===n.R32F||ie===n.RG16F||ie===n.RG32F||ie===n.RGBA16F||ie===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function y(I,S){let Y;return I?S===null||S===mi||S===Js?Y=n.DEPTH24_STENCIL8:S===oi?Y=n.DEPTH32F_STENCIL8:S===Hr&&(Y=n.DEPTH24_STENCIL8,tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===mi||S===Js?Y=n.DEPTH_COMPONENT24:S===oi?Y=n.DEPTH_COMPONENT32F:S===Hr&&(Y=n.DEPTH_COMPONENT16),Y}function E(I,S){return b(I)===!0||I.isFramebufferTexture&&I.minFilter!==Mn&&I.minFilter!==Tn?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function U(I){let S=new WeakRef(I);i.get(I).__ref=S,d.add(S),_.register(I,S,S)}function D(I){let S=i.get(I).__ref;S!==void 0&&(d.delete(S),_.unregister(S))}function B(I){L(I.target)}function R(I){A(I.target)}function L(I){I.removeEventListener("dispose",B),D(I),O(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function A(I){I.removeEventListener("dispose",R),D(I),te(I)}function z(){for(let I of d){let S=I.deref();S!==void 0&&(S.isRenderTarget===!0?A(S):L(S))}d.clear(),u.clear()}function O(I){let S=i.get(I);if(S.__webglInit===void 0)return;let Y=I.source,ue=p.get(Y);if(ue){let oe=ue[S.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&k(I),Object.keys(ue).length===0&&p.delete(Y)}i.remove(I)}function k(I){let S=i.get(I);n.deleteTexture(S.__webglTexture);let Y=I.source,ue=p.get(Y);delete ue[S.__cacheKey],a.memory.textures--}function te(I){let S=i.get(I);S.__depthDisposeCallback&&S.__depthDisposeCallback();let Y=I.depthTexture;if(Y&&Y.renderTarget===I&&L(Y),I.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(S.__webglFramebuffer[oe]))for(let Se=0;Se<S.__webglFramebuffer[oe].length;Se++)n.deleteFramebuffer(S.__webglFramebuffer[oe][Se]);else n.deleteFramebuffer(S.__webglFramebuffer[oe]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[oe])}else{if(Array.isArray(S.__webglFramebuffer))for(let oe=0;oe<S.__webglFramebuffer.length;oe++)n.deleteFramebuffer(S.__webglFramebuffer[oe]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let oe=0;oe<S.__webglColorRenderbuffer.length;oe++)S.__webglColorRenderbuffer[oe]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[oe]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ue=I.textures;for(let oe=0,Se=ue.length;oe<Se;oe++){let Me=i.get(ue[oe]);Me.__webglTexture&&(n.deleteTexture(Me.__webglTexture),a.memory.textures--),i.remove(ue[oe])}i.remove(I)}let V=0;function W(){V=0}function ee(){return V}function ce(I){V=I}function Pe(){let I=V;return I>=s.maxTextures&&tt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,I}function j(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.mipmapsAutoUpdate),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function ge(I,S){let Y=i.get(I);if(I.isVideoTexture&&Wt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&Y.__version!==I.version){let ue=I.image;if(ue===null)tt("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)tt("WebGLRenderer: Texture marked for update but image is incomplete");else{Te(Y,I,S);return}}else I.isExternalTexture&&(Y.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+S)}function De(I,S){let Y=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){Te(Y,I,S);return}else I.isExternalTexture&&(Y.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+S)}function We(I,S){let Y=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){Te(Y,I,S);return}t.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+S)}function Ce(I,S){let Y=i.get(I);if(I.version>0&&Y.__version!==I.version){Oe(Y,I,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+S)}let Je={[ri]:n.REPEAT,[Mi]:n.CLAMP_TO_EDGE,[pl]:n.MIRRORED_REPEAT},Bt={[Mn]:n.NEAREST,[Wf]:n.NEAREST_MIPMAP_NEAREST,[to]:n.NEAREST_MIPMAP_LINEAR,[Tn]:n.LINEAR,[Xl]:n.LINEAR_MIPMAP_NEAREST,[Ki]:n.LINEAR_MIPMAP_LINEAR},qe={[$f]:n.NEVER,[Du]:n.ALWAYS,[Zf]:n.LESS,[Iu]:n.LEQUAL,[Jf]:n.EQUAL,[Lu]:n.GEQUAL,[Kf]:n.GREATER,[jf]:n.NOTEQUAL};function ht(I,S){if(S.type===oi&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Tn||S.magFilter===Xl||S.magFilter===to||S.magFilter===Ki||S.minFilter===Tn||S.minFilter===Xl||S.minFilter===to||S.minFilter===Ki)&&tt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,Je[S.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,Je[S.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,Je[S.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,Bt[S.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,Bt[S.minFilter]),S.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,qe[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Mn||S.minFilter!==to&&S.minFilter!==Ki||S.type===oi&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function ut(I,S){let Y=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",B),U(S));let ue=S.source,oe=p.get(ue);oe===void 0&&(oe={},p.set(ue,oe));let Se=j(S);if(Se!==I.__cacheKey){oe[Se]===void 0&&(oe[Se]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),oe[Se].usedTimes++;let Me=oe[I.__cacheKey];Me!==void 0&&(oe[I.__cacheKey].usedTimes--,Me.usedTimes===0&&k(S)),I.__cacheKey=Se,I.__webglTexture=oe[Se].texture}return Y}function ae(I,S,Y){return Math.floor(Math.floor(I/Y)/S)}function Ee(I,S,Y,ue){let Se=I.updateRanges;if(Se.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,Y,ue,S.data);else{Se.sort((N,re)=>N.start-re.start);let Me=0;for(let N=1;N<Se.length;N++){let re=Se[Me],ne=Se[N],Re=re.start+re.count,xe=ae(ne.start,S.width,4),ye=ae(re.start,S.width,4);ne.start<=Re+1&&xe===ye&&ae(ne.start+ne.count-1,S.width,4)===xe?re.count=Math.max(re.count,ne.start+ne.count-re.start):(++Me,Se[Me]=ne)}Se.length=Me+1;let ie=t.getParameter(n.UNPACK_ROW_LENGTH),se=t.getParameter(n.UNPACK_SKIP_PIXELS),Ae=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let N=0,re=Se.length;N<re;N++){let ne=Se[N],Re=Math.floor(ne.start/4),xe=Math.ceil(ne.count/4),ye=Re%S.width,Ve=Math.floor(Re/S.width),dt=xe,pe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ve),t.texSubImage2D(n.TEXTURE_2D,0,ye,Ve,dt,pe,Y,ue,S.data)}I.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ie),t.pixelStorei(n.UNPACK_SKIP_PIXELS,se),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ae)}}function Te(I,S,Y){let ue=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ue=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ue=n.TEXTURE_3D);let oe=ut(I,S),Se=S.source;t.bindTexture(ue,I.__webglTexture,n.TEXTURE0+Y);let Me=i.get(Se);if(Se.version!==Me.__version||oe===!0){if(t.activeTexture(n.TEXTURE0+Y),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let pe=Tt.getPrimaries(Tt.workingColorSpace),Xe=S.colorSpace===Qi?null:Tt.getPrimaries(S.colorSpace),ft=S.colorSpace===Qi||pe===Xe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft)}t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let se=v(S.image,!1,s.maxTextureSize);se=Ye(S,se);let Ae=r.convert(S.format,S.colorSpace),N=r.convert(S.type),re=T(S.internalFormat,Ae,N,S.normalized,S.colorSpace,S.isVideoTexture);ht(ue,S);let ne,Re=S.mipmaps,xe=S.isVideoTexture!==!0,ye=Me.__version===void 0||oe===!0,Ve=Se.dataReady,dt=E(S,se);if(S.isDepthTexture)re=y(S.format===ji,S.type),ye&&(xe?t.texStorage2D(n.TEXTURE_2D,1,re,se.width,se.height):t.texImage2D(n.TEXTURE_2D,0,re,se.width,se.height,0,Ae,N,null));else if(S.isDataTexture)if(Re.length>0){xe&&ye&&t.texStorage2D(n.TEXTURE_2D,dt,re,Re[0].width,Re[0].height);for(let pe=0,Xe=Re.length;pe<Xe;pe++)ne=Re[pe],xe?Ve&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,ne.width,ne.height,Ae,N,ne.data):t.texImage2D(n.TEXTURE_2D,pe,re,ne.width,ne.height,0,Ae,N,ne.data);S.generateMipmaps=!1}else xe?(ye&&t.texStorage2D(n.TEXTURE_2D,dt,re,se.width,se.height),Ve&&Ee(S,se,Ae,N)):t.texImage2D(n.TEXTURE_2D,0,re,se.width,se.height,0,Ae,N,se.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){xe&&ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,dt,re,Re[0].width,Re[0].height,se.depth);for(let pe=0,Xe=Re.length;pe<Xe;pe++)if(ne=Re[pe],S.format!==Jn)if(Ae!==null)if(xe){if(Ve)if(S.layerUpdates.size>0){let ft=Vu(ne.width,ne.height,S.format,S.type);for(let Le of S.layerUpdates){let Dt=ne.data.subarray(Le*ft/ne.data.BYTES_PER_ELEMENT,(Le+1)*ft/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,Le,ne.width,ne.height,1,Ae,Dt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,ne.width,ne.height,se.depth,Ae,ne.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,pe,re,ne.width,ne.height,se.depth,0,ne.data,0,0);else tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?Ve&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,ne.width,ne.height,se.depth,Ae,N,ne.data):t.texImage3D(n.TEXTURE_2D_ARRAY,pe,re,ne.width,ne.height,se.depth,0,Ae,N,ne.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{xe&&ye&&t.texStorage2D(n.TEXTURE_2D,dt,re,Re[0].width,Re[0].height);for(let pe=0,Xe=Re.length;pe<Xe;pe++)ne=Re[pe],S.format!==Jn?Ae!==null?xe?Ve&&t.compressedTexSubImage2D(n.TEXTURE_2D,pe,0,0,ne.width,ne.height,Ae,ne.data):t.compressedTexImage2D(n.TEXTURE_2D,pe,re,ne.width,ne.height,0,ne.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?Ve&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,ne.width,ne.height,Ae,N,ne.data):t.texImage2D(n.TEXTURE_2D,pe,re,ne.width,ne.height,0,Ae,N,ne.data)}else if(S.isDataArrayTexture)if(xe){if(ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,dt,re,se.width,se.height,se.depth),Ve)if(S.layerUpdates.size>0){let pe=Vu(se.width,se.height,S.format,S.type);for(let Xe of S.layerUpdates){let ft=se.data.subarray(Xe*pe/se.data.BYTES_PER_ELEMENT,(Xe+1)*pe/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Xe,se.width,se.height,1,Ae,N,ft)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,Ae,N,se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,re,se.width,se.height,se.depth,0,Ae,N,se.data);else if(S.isData3DTexture)xe?(ye&&t.texStorage3D(n.TEXTURE_3D,dt,re,se.width,se.height,se.depth),Ve&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,Ae,N,se.data)):t.texImage3D(n.TEXTURE_3D,0,re,se.width,se.height,se.depth,0,Ae,N,se.data);else if(S.isFramebufferTexture){if(ye)if(xe)t.texStorage2D(n.TEXTURE_2D,dt,re,se.width,se.height);else{let pe=se.width,Xe=se.height;for(let ft=0;ft<dt;ft++)t.texImage2D(n.TEXTURE_2D,ft,re,pe,Xe,0,Ae,N,null),pe>>=1,Xe>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in n){let pe=n.canvas;if(pe.hasAttribute("layoutsubtree")||pe.setAttribute("layoutsubtree","true"),se.parentNode!==pe){pe.appendChild(se),u.add(S),pe.onpaint=Xe=>{let ft=Xe.changedElements;for(let Le of u)ft.includes(Le.image)&&(Le.needsUpdate=!0)},pe.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,se);else{let ft=n.RGBA,Le=n.RGBA,Dt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ft,Le,Dt,se)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Re.length>0){if(xe&&ye){let pe=it(Re[0]);t.texStorage2D(n.TEXTURE_2D,dt,re,pe.width,pe.height)}for(let pe=0,Xe=Re.length;pe<Xe;pe++)ne=Re[pe],xe?Ve&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,Ae,N,ne):t.texImage2D(n.TEXTURE_2D,pe,re,Ae,N,ne);S.generateMipmaps=!1}else if(xe){if(ye){let pe=it(se);t.texStorage2D(n.TEXTURE_2D,dt,re,pe.width,pe.height)}Ve&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ae,N,se)}else t.texImage2D(n.TEXTURE_2D,0,re,Ae,N,se);b(S)&&S.mipmapsAutoUpdate===!0&&M(ue),Me.__version=Se.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function Oe(I,S,Y){if(S.image.length!==6)return;let ue=ut(I,S),oe=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+Y);let Se=i.get(oe);if(oe.version!==Se.__version||ue===!0){t.activeTexture(n.TEXTURE0+Y);let Me=Tt.getPrimaries(Tt.workingColorSpace),ie=S.colorSpace===Qi?null:Tt.getPrimaries(S.colorSpace),se=S.colorSpace===Qi||Me===ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let Ae=S.isCompressedTexture||S.image[0].isCompressedTexture,N=S.image[0]&&S.image[0].isDataTexture,re=[];for(let Le=0;Le<6;Le++)!Ae&&!N?re[Le]=v(S.image[Le],!0,s.maxCubemapSize):re[Le]=N?S.image[Le].image:S.image[Le],re[Le]=Ye(S,re[Le]);let ne=re[0],Re=r.convert(S.format,S.colorSpace),xe=r.convert(S.type),ye=T(S.internalFormat,Re,xe,S.normalized,S.colorSpace),Ve=S.isVideoTexture!==!0,dt=Se.__version===void 0||ue===!0,pe=oe.dataReady,Xe=E(S,ne);ht(n.TEXTURE_CUBE_MAP,S);let ft;if(S.isDepthTexture){if(ye=y(S.format===ji,S.type),dt)if(Ve)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ye,ne.width,ne.height);else for(let Le=0;Le<6;Le++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,ye,ne.width,ne.height,0,Re,xe,null)}else if(Ae){Ve&&dt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Xe,ye,ne.width,ne.height);for(let Le=0;Le<6;Le++){ft=re[Le].mipmaps;for(let Dt=0;Dt<ft.length;Dt++){let dn=ft[Dt];S.format!==Jn?Re!==null?Ve?pe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Dt,0,0,dn.width,dn.height,Re,dn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Dt,ye,dn.width,dn.height,0,dn.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Dt,0,0,dn.width,dn.height,Re,xe,dn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Dt,ye,dn.width,dn.height,0,Re,xe,dn.data)}}}else{if(ft=S.mipmaps,Ve&&dt){ft.length>0&&Xe++;let Le=it(re[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Xe,ye,Le.width,Le.height)}for(let Le=0;Le<6;Le++)if(N){Ve?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,re[Le].width,re[Le].height,Re,xe,re[Le].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,ye,re[Le].width,re[Le].height,0,Re,xe,re[Le].data);for(let Dt=0;Dt<ft.length;Dt++){let Qn=ft[Dt].image[Le].image;Ve?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Dt+1,0,0,Qn.width,Qn.height,Re,xe,Qn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Dt+1,ye,Qn.width,Qn.height,0,Re,xe,Qn.data)}}else{Ve?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,Re,xe,re[Le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,ye,Re,xe,re[Le]);for(let Dt=0;Dt<ft.length;Dt++){let dn=ft[Dt];Ve?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Dt+1,0,0,Re,xe,dn.image[Le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Dt+1,ye,Re,xe,dn.image[Le])}}}b(S)&&S.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),Se.__version=oe.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function Ie(I,S,Y,ue,oe,Se){let Me=r.convert(Y.format,Y.colorSpace),ie=r.convert(Y.type),se=T(Y.internalFormat,Me,ie,Y.normalized,Y.colorSpace),Ae=i.get(S),N=i.get(Y);if(N.__renderTarget=S,!Ae.__hasExternalTextures){let re=Math.max(1,S.width>>Se),ne=Math.max(1,S.height>>Se);oe===n.TEXTURE_3D||oe===n.TEXTURE_2D_ARRAY?t.texImage3D(oe,Se,se,re,ne,S.depth,0,Me,ie,null):t.texImage2D(oe,Se,se,re,ne,0,Me,ie,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),ve(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,oe,N.__webglTexture,0,Lt(S)):(oe===n.TEXTURE_2D||oe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ue,oe,N.__webglTexture,Se),t.bindFramebuffer(n.FRAMEBUFFER,null)}function at(I,S,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,I),S.depthBuffer){let ue=S.depthTexture,oe=ue&&ue.isDepthTexture?ue.type:null,Se=y(S.stencilBuffer,oe),Me=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ve(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Lt(S),Se,S.width,S.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt(S),Se,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Se,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Me,n.RENDERBUFFER,I)}else{let ue=S.textures;for(let oe=0;oe<ue.length;oe++){let Se=ue[oe],Me=r.convert(Se.format,Se.colorSpace),ie=r.convert(Se.type),se=T(Se.internalFormat,Me,ie,Se.normalized,Se.colorSpace);ve(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Lt(S),se,S.width,S.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt(S),se,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,se,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ge(I,S,Y){let ue=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let oe=i.get(S.depthTexture);oe.__renderTarget=S;let Se=ue?S.depthTexture.image[0]:S.depthTexture.image;(!oe.__webglTexture||Se.width!==S.width||Se.height!==S.height)&&(Se.width=S.width,Se.height=S.height,S.depthTexture.needsUpdate=!0),ue?Ce(S.depthTexture,0):ge(S.depthTexture,0);let Me=oe.__webglTexture,ie=Lt(S),se=ue?n.TEXTURE_CUBE_MAP_POSITIVE_X+Y:n.TEXTURE_2D,Ae=S.depthTexture.format===ji?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===Yi)ve(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ae,se,Me,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,Ae,se,Me,0);else if(S.depthTexture.format===ji)ve(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ae,se,Me,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,Ae,se,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function lt(I){let S=i.get(I),Y=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let ue=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ue){let oe=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ue.removeEventListener("dispose",oe)};ue.addEventListener("dispose",oe),S.__depthDisposeCallback=oe}S.__boundDepthTexture=ue}if(I.depthTexture&&!S.__autoAllocateDepthBuffer)if(Y)for(let ue=0;ue<6;ue++)Ge(S.__webglFramebuffer[ue],I,ue);else I.texture.mipmaps.length>0?Ge(S.__webglFramebuffer[0],I,0):Ge(S.__webglFramebuffer,I,0);else if(Y){S.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[ue]),S.__webglDepthbuffer[ue]===void 0)S.__webglDepthbuffer[ue]=n.createRenderbuffer(),at(S.__webglDepthbuffer[ue],I,!1);else{let oe=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=S.__webglDepthbuffer[ue];n.bindRenderbuffer(n.RENDERBUFFER,Se),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,Se)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),at(S.__webglDepthbuffer,I,!1);else{let oe=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Se),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,Se)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function nt(I,S,Y){let ue=i.get(I);S!==void 0&&Ie(ue.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&lt(I)}function St(I){let S=I.texture,Y=i.get(I),ue=i.get(S);I.addEventListener("dispose",R),U(I);let oe=I.textures,Se=I.isWebGLCubeRenderTarget===!0,Me=oe.length>1;if(Me||(ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture()),ue.__version=S.version,a.memory.textures++),Se){Y.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(S.mipmaps.length>0){Y.__webglFramebuffer[ie]=[];for(let se=0;se<S.mipmaps.length;se++)Y.__webglFramebuffer[ie][se]=n.createFramebuffer()}else Y.__webglFramebuffer[ie]=n.createFramebuffer()}else{if(S.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ie=0;ie<S.mipmaps.length;ie++)Y.__webglFramebuffer[ie]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(Me)for(let ie=0,se=oe.length;ie<se;ie++){let Ae=i.get(oe[ie]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&ve(I)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ie=0;ie<oe.length;ie++){let se=oe[ie];Y.__webglColorRenderbuffer[ie]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[ie]);let Ae=r.convert(se.format,se.colorSpace),N=r.convert(se.type),re=T(se.internalFormat,Ae,N,se.normalized,se.colorSpace,I.isXRRenderTarget===!0),ne=Lt(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,re,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.RENDERBUFFER,Y.__webglColorRenderbuffer[ie])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),at(Y.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Se){t.bindTexture(n.TEXTURE_CUBE_MAP,ue.__webglTexture),ht(n.TEXTURE_CUBE_MAP,S);for(let ie=0;ie<6;ie++)if(S.mipmaps.length>0)for(let se=0;se<S.mipmaps.length;se++)Ie(Y.__webglFramebuffer[ie][se],I,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,se);else Ie(Y.__webglFramebuffer[ie],I,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);b(S)?M(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(Me){for(let ie=0,se=oe.length;ie<se;ie++){let Ae=oe[ie],N=i.get(Ae),re=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(re=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(re,N.__webglTexture),ht(re,Ae),Ie(Y.__webglFramebuffer,I,Ae,n.COLOR_ATTACHMENT0+ie,re,0),b(Ae)&&M(re)}t.unbindTexture()}else{let ie=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ie=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ie,ue.__webglTexture),ht(ie,S),S.mipmaps.length>0)for(let se=0;se<S.mipmaps.length;se++)Ie(Y.__webglFramebuffer[se],I,S,n.COLOR_ATTACHMENT0,ie,se);else Ie(Y.__webglFramebuffer,I,S,n.COLOR_ATTACHMENT0,ie,0);b(S)?M(ie):S.mipmaps.length>0&&n.texParameteri(ie,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&lt(I)}function G(I){let S=I.textures;for(let Y=0,ue=S.length;Y<ue;Y++){let oe=S[Y];if(b(oe)&&oe.mipmapsAutoUpdate===!0){let Se=P(I),Me=i.get(oe).__webglTexture;t.bindTexture(Se,Me),M(Se),t.unbindTexture()}}}let Et=[];function st(I){if(I.samples>0){if(ve(I)===!1){let S=I.textures,Y=I.width,ue=I.height,oe=n.COLOR_BUFFER_BIT,Se=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=i.get(I),ie=S.length>1;if(ie)for(let Ae=0;Ae<S.length;Ae++)t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let Ae=0;Ae<S.length;Ae++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(oe|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(oe|=n.STENCIL_BUFFER_BIT)),ie){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Me.__webglColorRenderbuffer[Ae]);let N=i.get(S[Ae]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,N,0)}n.blitFramebuffer(0,0,Y,ue,0,0,Y,ue,oe,n.NEAREST),l===!0&&(Et.length=0,Et.push(n.COLOR_ATTACHMENT0+Ae),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Et.push(Se),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Et))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ie)for(let Ae=0;Ae<S.length;Ae++){t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,Me.__webglColorRenderbuffer[Ae]);let N=i.get(S[Ae]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,N,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let S=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Lt(I){return Math.min(s.maxSamples,I.samples)}function ve(I){let S=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Wt(I){let S=a.render.frame;h.get(I)!==S&&(h.set(I,S),I.update())}function Ye(I,S){let Y=I.colorSpace,ue=I.format,oe=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Y!==wa&&Y!==Qi&&(Tt.getTransfer(Y)===Gt?(ue!==Jn||oe!==zn)&&tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",Y)),S}function it(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Pe,this.resetTextureUnits=W,this.getTextureUnits=ee,this.setTextureUnits=ce,this.setTexture2D=ge,this.setTexture2DArray=De,this.setTexture3D=We,this.setTextureCube=Ce,this.rebindTextures=nt,this.setupRenderTarget=St,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=Ie,this.useMultisampledRTT=ve,this.dispose=z}function Lv(n,e){function t(i,s=Qi){let r,a=Tt.getTransfer(s);if(i===zn)return n.UNSIGNED_BYTE;if(i===Yl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===$l)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Au)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ru)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Eu)return n.BYTE;if(i===Tu)return n.SHORT;if(i===Hr)return n.UNSIGNED_SHORT;if(i===ql)return n.INT;if(i===mi)return n.UNSIGNED_INT;if(i===oi)return n.FLOAT;if(i===gi)return n.HALF_FLOAT;if(i===Cu)return n.ALPHA;if(i===Pu)return n.RGB;if(i===Jn)return n.RGBA;if(i===Yi)return n.DEPTH_COMPONENT;if(i===ji)return n.DEPTH_STENCIL;if(i===Zl)return n.RED;if(i===Jl)return n.RED_INTEGER;if(i===Ss)return n.RG;if(i===Kl)return n.RG_INTEGER;if(i===jl)return n.RGBA_INTEGER;if(i===no||i===io||i===so||i===ro)if(a===Gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===no)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===no)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===so)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ql||i===ec||i===tc||i===nc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ql)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ec)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===tc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===nc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ic||i===sc||i===rc||i===ac||i===oc||i===ao||i===lc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ic||i===sc)return a===Gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===rc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ac)return r.COMPRESSED_R11_EAC;if(i===oc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ao)return r.COMPRESSED_RG11_EAC;if(i===lc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===cc||i===hc||i===uc||i===dc||i===fc||i===pc||i===mc||i===gc||i===xc||i===yc||i===_c||i===vc||i===Mc||i===bc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===cc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===hc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===uc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===dc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===pc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===mc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===gc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===xc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===yc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===_c)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===vc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Mc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===bc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Sc||i===wc||i===Ec)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Sc)return a===Gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===wc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ec)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Tc||i===Ac||i===oo||i===Rc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Tc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===oo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Rc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Js?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Dv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Nv=`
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

}`,id=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ua(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new $n({vertexShader:Dv,fragmentShader:Nv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Rt(new Dn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sd=class extends bi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,d=null,_=typeof XRWebGLBinding<"u",m=new id,g={},v=t.getContextAttributes(),b=null,M=null,P=[],T=[],y=new de,E=null,U=null,D=new En;D.viewport=new qt;let B=new En;B.viewport=new qt;let R=[D,B],L=new zl,A=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ge=P[j];return ge===void 0&&(ge=new Cr,P[j]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(j){let ge=P[j];return ge===void 0&&(ge=new Cr,P[j]=ge),ge.getGripSpace()},this.getHand=function(j){let ge=P[j];return ge===void 0&&(ge=new Cr,P[j]=ge),ge.getHandSpace()};function O(j){let ge=T.indexOf(j.inputSource);if(ge===-1)return;let De=P[ge];De!==void 0&&(De.update(j.inputSource,j.frame,c||a),De.dispatchEvent({type:j.type,data:j.inputSource}))}function k(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",te);for(let j=0;j<P.length;j++){let ge=T[j];ge!==null&&(T[j]=null,P[j].disconnect(ge))}A=null,z=null,m.reset();for(let j in g)delete g[j];if(e.setRenderTarget(b),p=null,f=null,u=null,s=null,M=null,Pe.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(y.width,y.height,!1),U!==null){let j=U.camera;j.fov=U.fov,j.zoom=U.zoom,j.updateProjectionMatrix(),U=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",k),s.addEventListener("inputsourceschange",te),v.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(y),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let De=null,We=null,Ce=null;v.depth&&(Ce=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,De=v.stencil?ji:Yi,We=v.stencil?Js:mi);let Je={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Je),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new Xn(f.textureWidth,f.textureHeight,{format:Jn,type:zn,depthTexture:new Zi(f.textureWidth,f.textureHeight,We,void 0,void 0,void 0,void 0,void 0,void 0,De),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let De={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,De),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Xn(p.framebufferWidth,p.framebufferHeight,{format:Jn,type:zn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Pe.setContext(s),Pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function te(j){for(let ge=0;ge<j.removed.length;ge++){let De=j.removed[ge],We=T.indexOf(De);We>=0&&(T[We]=null,P[We].disconnect(De))}for(let ge=0;ge<j.added.length;ge++){let De=j.added[ge],We=T.indexOf(De);if(We===-1){for(let Je=0;Je<P.length;Je++)if(Je>=T.length){T.push(De),We=Je;break}else if(T[Je]===null){T[Je]=De,We=Je;break}if(We===-1)break}let Ce=P[We];Ce&&Ce.connect(De)}}function V(j,ge){ge===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ge.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ge=j.near,De=j.far;m.texture!==null&&(m.depthNear>0&&(ge=m.depthNear),m.depthFar>0&&(De=m.depthFar)),L.near=B.near=D.near=ge,L.far=B.far=D.far=De,(A!==L.near||z!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),A=L.near,z=L.far),L.layers.mask=j.layers.mask|6,D.layers.mask=L.layers.mask&-5,B.layers.mask=L.layers.mask&-3;let We=j.parent,Ce=L.cameras;V(L,We);for(let Je=0;Je<Ce.length;Je++)V(Ce[Je],We);L.projectionMatrix.copy(D.projectionMatrix),L.projectionMatrixInverse.copy(D.projectionMatrixInverse),U===null&&j.isPerspectiveCamera&&(U={camera:j,fov:j.fov,zoom:j.zoom}),W(j,L,We)};function W(j,ge,De){De===null?j.matrix.copy(ge.matrixWorld):(j.matrix.copy(De.matrixWorld),j.matrix.invert(),j.matrix.multiply(ge.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ge.projectionMatrix),j.projectionMatrixInverse.copy(ge.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ks*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(j){return g[j]};let ee=null;function ce(j,ge){if(h=ge.getViewerPose(c||a),d=ge,h!==null){let De=h.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let We=!1;De.length!==L.cameras.length&&(L.cameras.length=0,We=!0);for(let qe=0;qe<De.length;qe++){let ht=De[qe],ut=null;if(p!==null)ut=p.getViewport(ht);else{let Ee=u.getViewSubImage(f,ht);ut=Ee.viewport,qe===0&&(e.setRenderTargetTextures(M,Ee.colorTexture,Ee.depthStencilTexture),e.setRenderTarget(M))}let ae=R[qe];ae===void 0&&(ae=new En,ae.layers.enable(qe),ae.viewport=new qt,R[qe]=ae),ae.matrix.fromArray(ht.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(ht.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(ut.x,ut.y,ut.width,ut.height),qe===0&&(L.matrix.copy(ae.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),We===!0&&L.cameras.push(ae)}let Ce=s.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let qe=u.getDepthInformation(De[0]);qe&&qe.isValid&&qe.texture&&m.init(qe,s.renderState)}if(Ce&&Ce.includes("camera-access")&&_){e.state.unbindTexture(),u=i.getBinding();for(let qe=0;qe<De.length;qe++){let ht=De[qe].camera;if(ht){let ut=g[ht];ut||(ut=new Ua,g[ht]=ut);let ae=u.getCameraImage(ht);ut.sourceTexture=ae}}}}for(let De=0;De<P.length;De++){let We=T[De],Ce=P[De];We!==null&&Ce!==void 0&&Ce.update(We,ge,c||a)}ee&&ee(j,ge),ge.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ge}),d=null}let Pe=new Up;Pe.setAnimationLoop(ce),this.setAnimationLoop=function(j){ee=j},this.dispose=function(){}}},Uv=new Vt,Xp=new ot;Xp.set(-1,0,0,0,1,0,0,0,1);function Fv(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,zu(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,b,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&p(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),d(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,b):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===An&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===An&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=e.get(g),b=v.envMap,M=v.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(Uv.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Xp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=b*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===An&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ov(n,e,t,i){let s={},r={};function a(v,b){let M=b.program;i.uniformBlockBinding(v,M,s[v.id])}function o(v,b){let M=s[v.id];M===void 0&&(d(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",m));let P=b.program;i.updateUBOMapping(v,P);let T=e.render.frame;r[v.id]!==T&&(c(v),r[v.id]=T)}function l(v){let b=n.createBuffer(),M=v.__size,P=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,M,P),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(v){let b=s[v.id],M=v.uniforms,P=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let T=0,y=M.length;T<y;T++){let E=M[T];if(Array.isArray(E))for(let U=0,D=E.length;U<D;U++)h(E[U],T,U,P);else h(E,T,0,P)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,b,M,P){if(f(v,b,M,P)===!0){let T=v.__offset,y=v.value;if(Array.isArray(y)){let E=0;for(let U=0;U<y.length;U++){let D=y[U],B=_(D,!0);u(D,v.__data,E),E+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,v.__data)}}function u(v,b,M){typeof v=="number"||typeof v=="boolean"?b[M]=v:v.isMatrix3?(b[M]=v.elements[0],b[M+1]=v.elements[1],b[M+2]=v.elements[2],b[M+3]=0,b[M+4]=v.elements[3],b[M+5]=v.elements[4],b[M+6]=v.elements[5],b[M+7]=0,b[M+8]=v.elements[6],b[M+9]=v.elements[7],b[M+10]=v.elements[8],b[M+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-M),M):v.toArray(b,M)}function f(v,b,M,P){let T=v.value,y=b+"_"+M;if(Array.isArray(T)){P[y]===void 0&&(P[y]=[]);let E=P[y],U=!1;for(let D=0;D<T.length;D++)p(T[D],E,D)===!0&&(U=!0);return U}return p(T,P,y)}function p(v,b,M){if(b[M]===void 0)return typeof v=="number"||typeof v=="boolean"?b[M]=v:ArrayBuffer.isView(v)?b[M]=v.slice():b[M]=v.clone(),!0;{let P=b[M];if(typeof v=="number"||typeof v=="boolean"){if(P!==v)return b[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(P.equals(v)===!1)return P.copy(v),!0}}return!1}function d(v){let b=v.uniforms,M=0,P=16;for(let y=0,E=b.length;y<E;y++){let U=Array.isArray(b[y])?b[y]:[b[y]];for(let D=0,B=U.length;D<B;D++){let R=U[D],L=Array.isArray(R.value)?R.value:[R.value],A=Array.isArray(b[y])||Array.isArray(R.value),z=M;for(let k=0,te=L.length;k<te;k++){let V=L[k],W=_(V,A),ee=M%P,ce=ee%W.boundary,Pe=ee+ce;M+=ce,Pe!==0&&P-Pe<W.storage&&(M+=P-Pe),k===0&&(z=M),M+=W.storage}let O=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new O((M-z)/Float32Array.BYTES_PER_ELEMENT),R.__offset=z}}let T=M%P;return T>0&&(M+=P-T),v.__size=M,v.__cache={},this}function _(v,b){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?tt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):tt("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){let b=v.target;b.removeEventListener("dispose",m),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}var Bv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ri=null;function kv(){return Ri===null&&(Ri=new Hs(Bv,16,16,Ss,gi),Ri.name="DFG_LUT",Ri.minFilter=Tn,Ri.magFilter=Tn,Ri.wrapS=Mi,Ri.wrapT=Mi,Ri.generateMipmaps=!1,Ri.needsUpdate=!0),Ri}var Ic=class{constructor(e={}){let{canvas:t=ep(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=zn}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let _=p,m=new Set([jl,Kl,Jl]),g=new Set([zn,mi,Hr,Js,Yl,$l]),v=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},P=null,T=null,y=[],E=[],U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,B=!1,R=null,L=null,A=null,z=null;this._outputColorSpace=Kt;let O=0,k=0,te=null,V=-1,W=null,ee=new qt,ce=new qt,Pe=null,j=new $e(0),ge=0,De=t.width,We=t.height,Ce=1,Je=null,Bt=null,qe=new qt(0,0,De,We),ht=new qt(0,0,De,We),ut=!1,ae=new ps,Ee=new _l,Te=!1,Oe=!1,Ie=new Vt,at=new F,Ge=new qt,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function St(){return te===null?Ce:1}let G=i;function Et(w,H){return t.getContext(w,H)}let st,Lt,ve,Wt,Ye,it,I,S,Y,ue,oe,Se,Me,ie,se,Ae,N,re,ne,Re,xe,ye,Ve;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Xe,!1),t.addEventListener("webglcontextrestored",ft,!1),t.addEventListener("webglcontextcreationerror",Le,!1),G===null){let H="webgl2";if(G=Et(H,w),G===null)throw Et(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}dt()}catch(w){throw t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",ft,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),rt("WebGLRenderer: "+w.message),w}function dt(){st=new Jy(G),st.init(),xe=new Lv(G,st),Lt=new ky(G,st,e,xe),ve=new Pv(G,st),Lt.reversedDepthBuffer&&f&&ve.buffers.depth.setReversed(!0),L=G.createFramebuffer(),A=G.createFramebuffer(),z=G.createFramebuffer(),Wt=new Qy(G),Ye=new gv,it=new Iv(G,st,ve,Ye,Lt,xe,Wt),I=new Zy(D),S=new tg(G),ye=new Oy(G,S),Y=new Ky(G,S,Wt,ye),ue=new t_(G,Y,S,ye,Wt),re=new e_(G,Lt,it),se=new zy(Ye),oe=new mv(D,I,st,Lt,ye,se),Se=new Fv(D,Ye),Me=new yv,ie=new wv(st),N=new Fy(D,I,ve,ue,d,l),Ae=new Cv(D,ue,Lt),Ve=new Ov(G,Wt,Lt,ve),ne=new By(G,st,Wt),Re=new jy(G,st,Wt),Wt.programs=oe.programs,D.capabilities=Lt,D.extensions=st,D.properties=Ye,D.renderLists=Me,D.shadowMap=Ae,D.state=ve,D.info=Wt}_!==zn&&(U=new i_(_,t.width,t.height,o,s,r));let pe=new sd(D,G);this.xr=pe,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let w=st.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=st.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Ce},this.setPixelRatio=function(w){w!==void 0&&(Ce=w,this.setSize(De,We,!1))},this.getSize=function(w){return w.set(De,We)},this.setSize=function(w,H,J=!0){if(pe.isPresenting){tt("WebGLRenderer: Can't change size while VR device is presenting.");return}De=w,We=H,t.width=Math.floor(w*Ce),t.height=Math.floor(H*Ce),J===!0&&(t.style.width=w+"px",t.style.height=H+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,w,H)},this.getDrawingBufferSize=function(w){return w.set(De*Ce,We*Ce).floor()},this.setDrawingBufferSize=function(w,H,J){De=w,We=H,Ce=J,t.width=Math.floor(w*J),t.height=Math.floor(H*J),this.setViewport(0,0,w,H)},this.setEffects=function(w){if(_===zn){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let H=0;H<w.length;H++)if(w[H].isOutputPass===!0){tt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ee)},this.getViewport=function(w){return w.copy(qe)},this.setViewport=function(w,H,J,X){w.isVector4?qe.set(w.x,w.y,w.z,w.w):qe.set(w,H,J,X),ve.viewport(ee.copy(qe).multiplyScalar(St()).round())},this.getScissor=function(w){return w.copy(ht)},this.setScissor=function(w,H,J,X){w.isVector4?ht.set(w.x,w.y,w.z,w.w):ht.set(w,H,J,X),ve.scissor(ce.copy(ht).multiplyScalar(St()).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(w){ve.setScissorTest(ut=w)},this.setOpaqueSort=function(w){Je=w},this.setTransparentSort=function(w){Bt=w},this.getClearColor=function(w){return w.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(w=!0,H=!0,J=!0){let X=0;if(w){let q=!1;if(te!==null){let we=te.texture.format;q=m.has(we)}if(q){let we=te.texture.type,be=g.has(we),le=N.getClearColor(),_e=N.getClearAlpha(),ke=le.r,et=le.g,pt=le.b;be?(v[0]=ke,v[1]=et,v[2]=pt,v[3]=_e,G.clearBufferuiv(G.COLOR,0,v)):(b[0]=ke,b[1]=et,b[2]=pt,b[3]=_e,G.clearBufferiv(G.COLOR,0,b))}else X|=G.COLOR_BUFFER_BIT}H&&(X|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(X|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&G.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),R=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",ft,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),N.dispose(),Me.dispose(),ie.dispose(),it.dispose(),Ye.dispose(),I.dispose(),ue.dispose(),Y.dispose(),ye.dispose(),Ve.dispose(),oe.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",bo),pe.removeEventListener("sessionend",So),Di.stop()};function Xe(w){w.preventDefault(),Uu("WebGLRenderer: Context Lost."),B=!0}function ft(){Uu("WebGLRenderer: Context Restored."),B=!1;let w=Wt.autoReset,H=Ae.enabled,J=Ae.autoUpdate,X=Ae.needsUpdate,q=Ae.type;dt(),Wt.autoReset=w,Ae.enabled=H,Ae.autoUpdate=J,Ae.needsUpdate=X,Ae.type=q}function Le(w){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Dt(w){let H=w.target;H.removeEventListener("dispose",Dt),dn(H)}function dn(w){Qn(w),Ye.remove(w)}function Qn(w){let H=Ye.get(w).programs;H!==void 0&&(H.forEach(function(J){oe.releaseProgram(J)}),w.isShaderMaterial&&oe.releaseShaderCache(w))}this.renderBufferDirect=function(w,H,J,X,q,we){H===null&&(H=lt);let be=q.isMesh&&q.matrixWorld.determinantAffine()<0,le=Qe(w,H,J,X,q);ve.setMaterial(X,be);let _e=J.index,ke=1;if(X.wireframe===!0){if(_e=Y.getWireframeAttribute(J),_e===void 0)return;ke=2}let et=J.drawRange,pt=J.attributes.position,fe=et.start*ke,je=(et.start+et.count)*ke;we!==null&&(fe=Math.max(fe,we.start*ke),je=Math.min(je,(we.start+we.count)*ke)),_e!==null?(fe=Math.max(fe,0),je=Math.min(je,_e.count)):pt!=null&&(fe=Math.max(fe,0),je=Math.min(je,pt.count));let zt=je-fe;if(zt<0||zt===1/0)return;ye.setup(q,X,le,J,_e);let en,Jt=ne;if(_e!==null&&(en=S.get(_e),Jt=Re,Jt.setIndex(en)),q.isMesh)X.wireframe===!0?(ve.setLineWidth(X.wireframeLinewidth*St()),Jt.setMode(G.LINES)):Jt.setMode(G.TRIANGLES);else if(q.isLine){let Rn=X.linewidth;Rn===void 0&&(Rn=1),ve.setLineWidth(Rn*St()),q.isLineSegments?Jt.setMode(G.LINES):q.isLineLoop?Jt.setMode(G.LINE_LOOP):Jt.setMode(G.LINE_STRIP)}else q.isPoints?Jt.setMode(G.POINTS):q.isSprite&&Jt.setMode(G.TRIANGLES);if(q.isBatchedMesh)if(st.get("WEBGL_multi_draw"))Jt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Rn=q._multiDrawStarts,He=q._multiDrawCounts,Un=q._multiDrawCount,Ut=_e?S.get(_e).bytesPerElement:1,Rs=Ye.get(X).currentProgram.getUniforms();for(let Cn=0;Cn<Un;Cn++)Rs.setValue(G,"_gl_DrawID",Cn),Jt.render(Rn[Cn]/Ut,He[Cn])}else if(q.isInstancedMesh)Jt.renderInstances(fe,zt,q.count);else if(J.isInstancedBufferGeometry){let Rn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,He=Math.min(J.instanceCount,Rn);Jt.renderInstances(fe,zt,He)}else Jt.render(fe,zt)};function Mo(w,H,J,X){R!==null&&w.isNodeMaterial&&R.setObject(X,w),Te===!0&&se.setState(w,J,!1),w.transparent===!0&&w.side===hn&&w.forceSinglePass===!1?(w.side=An,w.needsUpdate=!0,ct(w,H,X),w.side=bs,w.needsUpdate=!0,ct(w,H,X),w.side=hn):ct(w,H,X)}this.compile=function(w,H,J=null){J===null&&(J=w),R!==null&&R.renderStart(w,H,J),T=ie.get(J),T.init(H),E.push(T),J.traverseVisible(function(q){q.isLight&&q.layers.test(H.layers)&&(T.pushLight(q),q.castShadow&&T.pushShadow(q))}),w!==J&&w.traverseVisible(function(q){q.isLight&&q.layers.test(H.layers)&&(T.pushLight(q),q.castShadow&&T.pushShadow(q))}),T.setupLights(),R!==null&&R.updateLights(T.state.lightsArray),Oe=this.localClippingEnabled,Te=se.init(this.clippingPlanes,Oe),Te===!0&&se.setGlobalState(this.clippingPlanes,H),R!==null&&Ae.render(T.state.shadowsArray,J,H);let X=new Set;return w.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let we=q.material;if(we)if(Array.isArray(we))for(let be=0;be<we.length;be++){let le=we[be];Mo(le,J,H,q),X.add(le)}else Mo(we,J,H,q),X.add(we)}),T=E.pop(),R!==null&&R.renderEnd(),X},this.compileAsync=function(w,H,J=null){let X=this.compile(w,H,J);return new Promise(q=>{function we(){if(X.forEach(function(be){let _e=Ye.get(be).currentProgram;(_e===void 0||_e.isReady())&&X.delete(be)}),X.size===0){q(w);return}setTimeout(we,10)}st.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let ea=null;function ei(w){ea&&ea(w)}function bo(){Di.stop()}function So(){Di.start()}let Di=new Up;Di.setAnimationLoop(ei),typeof self<"u"&&Di.setContext(self),this.setAnimationLoop=function(w){ea=w,pe.setAnimationLoop(w),w===null?Di.stop():Di.start()},pe.addEventListener("sessionstart",bo),pe.addEventListener("sessionend",So),this.render=function(w,H){if(H!==void 0&&H.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;R!==null&&R.renderStart(w,H);let J=pe.enabled===!0&&pe.isPresenting===!0,X=U!==null&&(te===null||J)&&U.begin(D,te);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(H),H=pe.getCamera()),w.isScene===!0&&w.onBeforeRender(D,w,H,te),T=ie.get(w,E.length),T.init(H),T.state.textureUnits=it.getTextureUnits(),E.push(T),Ie.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?Ee.setFromArrayCamera(H):ae.setFromProjectionMatrix(Ie,si,H.reversedDepth),Oe=this.localClippingEnabled,Te=se.init(this.clippingPlanes,Oe),P=Me.get(w,y.length),P.init(),y.push(P),this.info.render.frame++,pe.enabled===!0&&pe.isPresenting===!0){let be=D.xr.getDepthSensingMesh();be!==null&&K(be,H,-1/0,D.sortObjects)}K(w,H,0,D.sortObjects),P.finish(),R!==null&&R.updateLights(T.state.lightsArray),D.sortObjects===!0&&P.sort(Je,Bt),nt=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,nt&&N.addToRenderList(P,w),this.info.autoReset===!0&&this.info.reset(),Te===!0&&se.beginShadows();let q=T.state.shadowsArray;if(Ae.render(q,w,H),Te===!0&&se.endShadows(),(X&&U.hasRenderPass())===!1){let be=P.opaque,le=P.transmissive;if(T.setupLights(),H.isArrayCamera){let _e=H.cameras;if(le.length>0)for(let ke=0,et=_e.length;ke<et;ke++){let pt=_e[ke];he(be,le,w,pt)}nt&&N.render(w);for(let ke=0,et=_e.length;ke<et;ke++){let pt=_e[ke];Q(P,w,pt,pt.viewport)}}else le.length>0&&he(be,le,w,H),nt&&N.render(w),Q(P,w,H)}te!==null&&k===0&&(it.updateMultisampleRenderTarget(te),it.updateRenderTargetMipmap(te)),X&&U.end(D),w.isScene===!0&&w.onAfterRender(D,w,H),ye.resetDefaultState(),V=-1,W=null,E.pop(),E.length>0?(T=E[E.length-1],it.setTextureUnits(T.state.textureUnits),Te===!0&&se.setGlobalState(D.clippingPlanes,T.state.camera)):T=null,y.pop(),y.length>0?P=y[y.length-1]:P=null,R!==null&&R.renderEnd()};function K(w,H,J,X){if(w.visible===!1)return;if(w.layers.test(H.layers)){if(w.isGroup)J=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(H);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){let be=H.isArrayCamera?Ee:ae;if(!w.frustumCulled||w.intersectsFrustum(be)){X&&Ge.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ie);let le=ue.update(w),_e=w.material;_e.visible&&P.push(w,le,_e,J,Ge.z,null,H)}}else if(w.isMesh||w.isLine||w.isPoints){let be=H.isArrayCamera?Ee:ae;if(!w.frustumCulled||w.intersectsFrustum(be)){let le=ue.update(w),_e=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ge.copy(w.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),Ge.copy(le.boundingSphere.center)),Ge.applyMatrix4(w.matrixWorld).applyMatrix4(Ie)),Array.isArray(_e)){let ke=le.groups;for(let et=0,pt=ke.length;et<pt;et++){let fe=ke[et],je=_e[fe.materialIndex];je&&je.visible&&P.push(w,le,je,J,Ge.z,fe,H)}}else _e.visible&&P.push(w,le,_e,J,Ge.z,null,H)}}}let we=w.children;for(let be=0,le=we.length;be<le;be++)K(we[be],H,J,X)}function Q(w,H,J,X){let{opaque:q,transmissive:we,transparent:be}=w;T.setupLightsView(J),Te===!0&&se.setGlobalState(D.clippingPlanes,J),X&&ve.viewport(ee.copy(X)),q.length>0&&Ne(q,H,J),we.length>0&&Ne(we,H,J),be.length>0&&Ne(be,H,J),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function he(w,H,J,X){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[X.id]===void 0){let fe=st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[X.id]=new Xn(1,1,{generateMipmaps:!0,type:fe?gi:zn,minFilter:Ki,samples:Math.max(4,Lt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Tt.workingColorSpace})}let we=T.state.transmissionRenderTarget[X.id],be=X.viewport||ee;we.setSize(be.z*D.transmissionResolutionScale,be.w*D.transmissionResolutionScale);let le=D.getRenderTarget(),_e=D.getActiveCubeFace(),ke=D.getActiveMipmapLevel();D.setRenderTarget(we),D.getClearColor(j),ge=D.getClearAlpha(),ge<1&&D.setClearColor(16777215,.5),D.clear(),nt&&N.render(J);let et=D.toneMapping;D.toneMapping=Ai;let pt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),T.setupLightsView(X),Te===!0&&se.setGlobalState(D.clippingPlanes,X),Ne(w,J,X),it.updateMultisampleRenderTarget(we),it.updateRenderTargetMipmap(we),st.has("WEBGL_multisampled_render_to_texture")===!1){let fe=!1;for(let je=0,zt=H.length;je<zt;je++){let en=H[je],{object:Jt,geometry:Rn,material:He,group:Un}=en;if(He.side===hn&&Jt.layers.test(X.layers)){let Ut=He.side;He.side=An,He.needsUpdate=!0,Fe(Jt,J,X,Rn,He,Un),He.side=Ut,He.needsUpdate=!0,fe=!0}}fe===!0&&(it.updateMultisampleRenderTarget(we),it.updateRenderTargetMipmap(we))}D.setRenderTarget(le,_e,ke),D.setClearColor(j,ge),pt!==void 0&&(X.viewport=pt),D.toneMapping=et}function Ne(w,H,J){let X=H.isScene===!0?H.overrideMaterial:null;for(let q=0,we=w.length;q<we;q++){let be=w[q],{object:le,geometry:_e,group:ke}=be,et=be.material;et.allowOverride===!0&&X!==null&&(et=X),le.layers.test(J.layers)&&Fe(le,H,J,_e,et,ke)}}function Fe(w,H,J,X,q,we){R!==null&&q.isNodeMaterial&&R.setObject(w,q),w.onBeforeRender(D,H,J,X,q,we),w.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),q.onBeforeRender(D,H,J,X,w,we),q.transparent===!0&&q.side===hn&&q.forceSinglePass===!1?(q.side=An,q.needsUpdate=!0,D.renderBufferDirect(J,H,X,q,w,we),q.side=bs,q.needsUpdate=!0,D.renderBufferDirect(J,H,X,q,w,we),q.side=hn):D.renderBufferDirect(J,H,X,q,w,we),w.onAfterRender(D,H,J,X,q,we)}function Be(w){let H=0;for(let J of w)J.texture!==null&&H++;return H}function ct(w,H,J){H.isScene!==!0&&(H=lt);let X=Ye.get(w),q=T.state.lights,we=T.state.shadowsArray,be=q.state.version,le=oe.getParameters(w,q.state,we,H,J,T.state.lightProbeGridArray),_e=oe.getProgramCacheKey(le),ke=X.programs;X.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?H.environment:null,X.fog=H.fog;let et=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;X.envMap=I.get(w.envMap||X.environment,et),X.envMapRotation=X.environment!==null&&w.envMap===null?H.environmentRotation:w.envMapRotation,ke===void 0&&(w.addEventListener("dispose",Dt),ke=new Map,X.programs=ke,X.programVariants=new Map);let pt=ke.get(_e);if(pt!==void 0){if(X.currentProgram===pt&&X.lightsStateVersion===be)return wt(w,le),pt}else le.uniforms=oe.getUniforms(w),R!==null&&w.isNodeMaterial&&R.build(w,J,le),w.onBeforeCompile(le,D),pt=oe.acquireProgram(le,_e),ke.set(_e,pt),X.uniforms=le.uniforms;let fe=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(fe.clippingPlanes=se.uniform),wt(w,le),X.needsLights=kt(w),X.lightsStateVersion=be,X.needsLights&&(fe.ambientLightColor.value=q.state.ambient,fe.lightProbe.value=q.state.probe,fe.sunLights.value=q.state.sun,fe.sunLightShadows.value=q.state.sunShadow,fe.directionalLights.value=q.state.directional,fe.directionalLightShadows.value=q.state.directionalShadow,fe.spotLights.value=q.state.spot,fe.spotLightShadows.value=q.state.spotShadow,fe.rectAreaLights.value=q.state.rectArea,fe.ltc_1.value=q.state.rectAreaLTC1,fe.ltc_2.value=q.state.rectAreaLTC2,fe.pointLights.value=q.state.point,fe.pointLightShadows.value=q.state.pointShadow,fe.hemisphereLights.value=q.state.hemi,fe.sunShadowMatrix.value=q.state.sunShadowMatrix,fe.sunShadowCascade.value=q.state.sunShadowCascade,fe.directionalShadowMatrix.value=q.state.directionalShadowMatrix,fe.spotLightMatrix.value=q.state.spotLightMatrix,fe.spotLightMap.value=q.state.spotLightMap,fe.pointShadowMatrix.value=q.state.pointShadowMatrix),X.numLightProbeGrids=Be(T.state.lightProbeGridArray),X.currentProgram=pt,X.uniformsList=null,pt}function _t(w,H,J,X,q){let we=Ye.get(w),be=we.currentProgram.id+","+X+","+q,le=we.programVariants.get(be);return le===void 0?(le=ct(w,H,J),we.programVariants.set(be,le)):(we.currentProgram=le,we.uniformsList=null,we.outputColorSpace=X,we.toneMapping=q),le}function me(w){if(w.uniformsList===null){let H=w.currentProgram.getUniforms();w.uniformsList=Vr.seqWithValue(H.seq,w.uniforms)}return w.uniformsList}function wt(w,H){let J=Ye.get(w);J.outputColorSpace=H.outputColorSpace,J.batching=H.batching,J.batchingColor=H.batchingColor,J.instancing=H.instancing,J.instancingColor=H.instancingColor,J.instancingMorph=H.instancingMorph,J.skinning=H.skinning,J.morphTargets=H.morphTargets,J.morphNormals=H.morphNormals,J.morphColors=H.morphColors,J.morphTargetsCount=H.morphTargetsCount,J.numClippingPlanes=H.numClippingPlanes,J.numIntersection=H.numClipIntersection,J.vertexAlphas=H.vertexAlphas,J.vertexTangents=H.vertexTangents,J.toneMapping=H.toneMapping}function Qe(w,H,J,X,q){H.isScene!==!0&&(H=lt),it.resetTextureUnits();let we=H.fog,be=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?H.environment:null,le=te===null?D.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Tt.workingColorSpace,_e=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,ke=I.get(X.envMap||be,_e),et=X.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pt=!!J.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),fe=!!J.morphAttributes.position,je=!!J.morphAttributes.normal,zt=!!J.morphAttributes.color,en=Ai;X.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(en=D.toneMapping);let Jt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Rn=Jt!==void 0?Jt.length:0,He=Ye.get(X),Un=T.state.lights;if(Te===!0&&(Oe===!0||w!==W)){let rn=w===W&&X.id===V;se.setState(X,w,rn)}let Ut=!1,Rs=!1;X.version===He.__version?He.needsLights&&He.lightsStateVersion!==Un.state.version||q.isBatchedMesh&&He.batching===!1||!q.isBatchedMesh&&He.batching===!0||q.isBatchedMesh&&He.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&He.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&He.instancing===!1||!q.isInstancedMesh&&He.instancing===!0||q.isSkinnedMesh&&He.skinning===!1||!q.isSkinnedMesh&&He.skinning===!0||q.isInstancedMesh&&He.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&He.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&He.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&He.instancingMorph===!1&&q.morphTexture!==null||He.envMap!==ke||X.fog===!0&&He.fog!==we||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==se.numPlanes||He.numIntersection!==se.numIntersection)||He.vertexAlphas!==et||He.vertexTangents!==pt||He.morphTargets!==fe||He.morphNormals!==je||He.morphColors!==zt||He.morphTargetsCount!==Rn||He.numLightProbeGrids!==Be(T.state.lightProbeGridArray)?Ut=!0:(He.outputColorSpace!==le||He.toneMapping!==en)&&(Rs=!0):(Ut=!0,He.__version=X.version);let Cn=He.currentProgram;(Ut===!0||Rs===!0)&&(Cn=Rs===!0?_t(X,H,q,le,en):ct(X,H,q),R&&X.isNodeMaterial&&R.onUpdateProgram(X,Cn,He));let wo=!1,ss=!1,Cs=!1,Ct=Cn.getUniforms(),wn=He.uniforms;if(ve.useProgram(Cn.program)&&(wo=!0,ss=!0,Cs=!0),X.id!==V&&(V=X.id,ss=!0),wo||W!==w){ve.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Ct.setValue(G,"projectionMatrix",w.projectionMatrix),Ct.setValue(G,"viewMatrix",w.matrixWorldInverse);let xn=Ct.map.cameraPosition;xn!==void 0&&xn.setValue(G,at.setFromMatrixPosition(w.matrixWorld)),Lt.logarithmicDepthBuffer&&Ct.setValue(G,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Ct.setValue(G,"isOrthographic",w.isOrthographicCamera===!0),W!==w&&(W=w,ss=!0,Cs=!0)}if(He.needsLights&&(Un.state.sunShadowMap.length>0&&Ct.setValue(G,"sunShadowMap",Un.state.sunShadowMap,it),Un.state.directionalShadowMap.length>0&&Ct.setValue(G,"directionalShadowMap",Un.state.directionalShadowMap,it),Un.state.spotShadowMap.length>0&&Ct.setValue(G,"spotShadowMap",Un.state.spotShadowMap,it),Un.state.pointShadowMap.length>0&&Ct.setValue(G,"pointShadowMap",Un.state.pointShadowMap,it)),q.isSkinnedMesh){Ct.setOptional(G,q,"bindMatrix"),Ct.setOptional(G,q,"bindMatrixInverse");let rn=q.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),Ct.setValue(G,"boneTexture",rn.boneTexture,it))}q.isBatchedMesh&&(Ct.setOptional(G,q,"batchingTexture"),Ct.setValue(G,"batchingTexture",q._matricesTexture,it),Ct.setOptional(G,q,"batchingIdTexture"),Ct.setValue(G,"batchingIdTexture",q._indirectTexture,it),Ct.setOptional(G,q,"batchingColorTexture"),q._colorsTexture!==null&&Ct.setValue(G,"batchingColorTexture",q._colorsTexture,it));let hi=J.morphAttributes;if((hi.position!==void 0||hi.normal!==void 0||hi.color!==void 0)&&re.update(q,J,Cn),(ss||He.receiveShadow!==q.receiveShadow)&&(He.receiveShadow=q.receiveShadow,Ct.setValue(G,"receiveShadow",q.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&H.environment!==null&&(wn.envMapIntensity.value=H.environmentIntensity),wn.dfgLUT!==void 0&&(wn.dfgLUT.value=kv()),ss){if(Ct.setValue(G,"toneMappingExposure",D.toneMappingExposure),He.needsLights&&Zt(wn,Cs),we&&X.fog===!0&&Se.refreshFogUniforms(wn,we),Se.refreshMaterialUniforms(wn,X,Ce,We,T.state.transmissionRenderTarget[w.id]),He.needsLights&&He.numLightProbeGrids>0){let rn=M,xn=0;for(let Ni of T.state.lightProbeGridArray)Ni.texture!==null&&(rn.textures[xn]=Ni.texture,rn.min[xn]=Ni.boundingBox.min,rn.max[xn]=Ni.boundingBox.max,rn.resolution[xn]=Ni.resolution,xn++);for(let Ni in rn)rn[Ni].length=xn;wn.probesSH.value=rn.textures,wn.probesMin.value=rn.min,wn.probesMax.value=rn.max,wn.probesResolution.value=rn.resolution}Vr.upload(G,me(He),wn,it)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Vr.upload(G,me(He),wn,it),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Ct.setValue(G,"center",q.center),Ct.setValue(G,"modelViewMatrix",q.modelViewMatrix),Ct.setValue(G,"normalMatrix",q.normalMatrix),Ct.setValue(G,"modelMatrix",q.matrixWorld),X.uniformsGroups!==void 0){let rn=X.uniformsGroups;for(let xn=0,Ni=rn.length;xn<Ni;xn++){let Td=rn[xn];Ve.update(Td,Cn),Ve.bind(Td,Cn)}}return Cn}function Zt(w,H){w.ambientLightColor.needsUpdate=H,w.lightProbe.needsUpdate=H,w.sunLights.needsUpdate=H,w.sunLightShadows.needsUpdate=H,w.directionalLights.needsUpdate=H,w.directionalLightShadows.needsUpdate=H,w.pointLights.needsUpdate=H,w.pointLightShadows.needsUpdate=H,w.spotLights.needsUpdate=H,w.spotLightShadows.needsUpdate=H,w.rectAreaLights.needsUpdate=H,w.hemisphereLights.needsUpdate=H}function kt(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(w,H,J){let X=Ye.get(w);X.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Ye.get(w.texture).__webglTexture=H,Ye.get(w.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:J,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,H){let J=Ye.get(w);J.__webglFramebuffer=H,J.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(w,H=0,J=0){te=w,O=H,k=J;let X=null,q=!1,we=!1;if(w){let le=Ye.get(w);if(le.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(G.FRAMEBUFFER,le.__webglFramebuffer),ee.copy(w.viewport),ce.copy(w.scissor),Pe=w.scissorTest,ve.viewport(ee),ve.scissor(ce),ve.setScissorTest(Pe),V=-1;return}else if(le.__webglFramebuffer===void 0)it.setupRenderTarget(w);else if(le.__hasExternalTextures)it.rebindTextures(w,Ye.get(w.texture).__webglTexture,Ye.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let et=w.depthTexture;if(le.__boundDepthTexture!==et){if(et!==null&&Ye.has(et)&&(w.width!==et.image.width||w.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");it.setupDepthRenderbuffer(w)}}let _e=w.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(we=!0);let ke=Ye.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ke[H])?X=ke[H][J]:X=ke[H],q=!0):w.samples>0&&it.useMultisampledRTT(w)===!1?X=Ye.get(w).__webglMultisampledFramebuffer:Array.isArray(ke)?X=ke[J]:X=ke,ee.copy(w.viewport),ce.copy(w.scissor),Pe=w.scissorTest}else ee.copy(qe).multiplyScalar(Ce).floor(),ce.copy(ht).multiplyScalar(Ce).floor(),Pe=ut;if(J!==0&&(X=L),ve.bindFramebuffer(G.FRAMEBUFFER,X)&&ve.drawBuffers(w,X),ve.viewport(ee),ve.scissor(ce),ve.setScissorTest(Pe),q){let le=Ye.get(w.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+H,le.__webglTexture,J)}else if(we){let le=H;for(let _e=0;_e<w.textures.length;_e++){let ke=Ye.get(w.textures[_e]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+_e,ke.__webglTexture,J,le)}}else if(w!==null&&J!==0){let le=Ye.get(w.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,le.__webglTexture,J)}V=-1};function ti(w){let H=Ye.get(w);return(H.__readFormat!==w.format||H.__readType!==w.type)&&(H.__readFormat=w.format,H.__readType=w.type,H.__formatReadable=Lt.textureFormatReadable(w.format),H.__typeReadable=Lt.textureTypeReadable(w.type)),H}this.readRenderTargetPixels=function(w,H,J,X,q,we,be,le=0){if(!(w&&w.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Ye.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&be!==void 0&&(_e=_e[be],Array.isArray(_e)&&(_e=_e[0])),_e){ve.bindFramebuffer(G.FRAMEBUFFER,_e);try{let ke=w.textures[le],et=ke.format,pt=ke.type;w.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+le);let fe=ti(ke);if(fe.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(fe.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=w.width-X&&J>=0&&J<=w.height-q&&G.readPixels(H,J,X,q,xe.convert(et),xe.convert(pt),we)}finally{let ke=te!==null?Ye.get(te).__webglFramebuffer:null;ve.bindFramebuffer(G.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(w,H,J,X,q,we,be,le=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Ye.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&be!==void 0&&(_e=_e[be],Array.isArray(_e)&&(_e=_e[0])),_e)if(H>=0&&H<=w.width-X&&J>=0&&J<=w.height-q){ve.bindFramebuffer(G.FRAMEBUFFER,_e);let ke=w.textures[le],et=ke.format,pt=ke.type;w.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+le);let fe=ti(ke);if(fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,je),G.bufferData(G.PIXEL_PACK_BUFFER,we.byteLength,G.STREAM_READ),G.readPixels(H,J,X,q,xe.convert(et),xe.convert(pt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let zt=te!==null?Ye.get(te).__webglFramebuffer:null;ve.bindFramebuffer(G.FRAMEBUFFER,zt);let en=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await np(G,en,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,je),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,we),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(je),G.deleteSync(en),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,H=null,J=0){let X=Math.pow(2,-J),q=Math.floor(w.image.width*X),we=Math.floor(w.image.height*X),be=H!==null?H.x:0,le=H!==null?H.y:0;it.setTexture2D(w,0),G.copyTexSubImage2D(G.TEXTURE_2D,J,0,0,be,le,q,we),ve.unbindTexture()},this.copyTextureToTexture=function(w,H,J=null,X=null,q=0,we=0){let be,le,_e,ke,et,pt,fe,je,zt,en=w.isCompressedTexture?w.mipmaps[we]:w.image;if(J!==null)be=J.max.x-J.min.x,le=J.max.y-J.min.y,_e=J.isBox3?J.max.z-J.min.z:1,ke=J.min.x,et=J.min.y,pt=J.isBox3?J.min.z:0;else{let Ct=Math.pow(2,-q);be=Math.floor(en.width*Ct),le=Math.floor(en.height*Ct),w.isDataArrayTexture?_e=en.depth:w.isData3DTexture?_e=Math.floor(en.depth*Ct):_e=1,ke=0,et=0,pt=0}X!==null?(fe=X.x,je=X.y,zt=X.z):(fe=0,je=0,zt=0);let Jt=xe.convert(H.format),Rn=xe.convert(H.type),He;H.isData3DTexture?(it.setTexture3D(H,0),He=G.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(it.setTexture2DArray(H,0),He=G.TEXTURE_2D_ARRAY):(it.setTexture2D(H,0),He=G.TEXTURE_2D),ve.activeTexture(G.TEXTURE0),ve.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,H.flipY),ve.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),ve.pixelStorei(G.UNPACK_ALIGNMENT,H.unpackAlignment);let Un=ve.getParameter(G.UNPACK_ROW_LENGTH),Ut=ve.getParameter(G.UNPACK_IMAGE_HEIGHT),Rs=ve.getParameter(G.UNPACK_SKIP_PIXELS),Cn=ve.getParameter(G.UNPACK_SKIP_ROWS),wo=ve.getParameter(G.UNPACK_SKIP_IMAGES);ve.pixelStorei(G.UNPACK_ROW_LENGTH,en.width),ve.pixelStorei(G.UNPACK_IMAGE_HEIGHT,en.height),ve.pixelStorei(G.UNPACK_SKIP_PIXELS,ke),ve.pixelStorei(G.UNPACK_SKIP_ROWS,et),ve.pixelStorei(G.UNPACK_SKIP_IMAGES,pt);let ss=w.isDataArrayTexture||w.isData3DTexture,Cs=H.isDataArrayTexture||H.isData3DTexture;if(w.isDepthTexture){let Ct=Ye.get(w),wn=Ye.get(H),hi=Ye.get(Ct.__renderTarget),rn=Ye.get(wn.__renderTarget);ve.bindFramebuffer(G.READ_FRAMEBUFFER,hi.__webglFramebuffer),ve.bindFramebuffer(G.DRAW_FRAMEBUFFER,rn.__webglFramebuffer);for(let xn=0;xn<_e;xn++)ss&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ye.get(w).__webglTexture,q,pt+xn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ye.get(H).__webglTexture,we,zt+xn)),G.blitFramebuffer(ke,et,ke+be,et+le,fe,je,fe+be,je+le,G.DEPTH_BUFFER_BIT,G.NEAREST);ve.bindFramebuffer(G.READ_FRAMEBUFFER,null),ve.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(q!==0||w.isRenderTargetTexture||Ye.has(w)){let Ct=Ye.get(w),wn=Ye.get(H);ve.bindFramebuffer(G.READ_FRAMEBUFFER,A),ve.bindFramebuffer(G.DRAW_FRAMEBUFFER,z);for(let hi=0;hi<_e;hi++)ss?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ct.__webglTexture,q,pt+hi):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ct.__webglTexture,q),Cs?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,wn.__webglTexture,we,zt+hi):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,wn.__webglTexture,we),q!==0?G.blitFramebuffer(ke,et,ke+be,et+le,fe,je,fe+be,je+le,G.COLOR_BUFFER_BIT,G.NEAREST):Cs?G.copyTexSubImage3D(He,we,fe,je,zt+hi,ke,et,be,le):G.copyTexSubImage2D(He,we,fe,je,ke,et,be,le);ve.bindFramebuffer(G.READ_FRAMEBUFFER,null),ve.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Cs?w.isDataTexture||w.isData3DTexture?G.texSubImage3D(He,we,fe,je,zt,be,le,_e,Jt,Rn,en.data):H.isCompressedArrayTexture?G.compressedTexSubImage3D(He,we,fe,je,zt,be,le,_e,Jt,en.data):G.texSubImage3D(He,we,fe,je,zt,be,le,_e,Jt,Rn,en):w.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,we,fe,je,be,le,Jt,Rn,en.data):w.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,we,fe,je,en.width,en.height,Jt,en.data):G.texSubImage2D(G.TEXTURE_2D,we,fe,je,be,le,Jt,Rn,en);ve.pixelStorei(G.UNPACK_ROW_LENGTH,Un),ve.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ut),ve.pixelStorei(G.UNPACK_SKIP_PIXELS,Rs),ve.pixelStorei(G.UNPACK_SKIP_ROWS,Cn),ve.pixelStorei(G.UNPACK_SKIP_IMAGES,wo),we===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&G.generateMipmap(He),ve.unbindTexture()},this.initRenderTarget=function(w){Ye.get(w).__webglFramebuffer===void 0&&it.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?it.setTextureCube(w,0):w.isData3DTexture?it.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?it.setTexture2DArray(w,0):it.setTexture2D(w,0),ve.unbindTexture()},this.resetState=function(){O=0,k=0,te=null,ve.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Tt._getUnpackColorSpace()}};var Nc=class extends zs{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new jt;e.deleteAttribute("uv");let t=new Pt({side:An}),i=new Pt,s=new Ja(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Rt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new ai(e,i,6),o=new Yt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Rt(e,qr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Rt(e,qr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Rt(e,qr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Rt(e,qr(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new Rt(e,qr(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let p=new Rt(e,qr(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function qr(n){return new Xa({color:0,emissive:16777215,emissiveIntensity:n})}var qp=[["#9b2226","#1d3557","#f1e6d0","#e0a526","#2b1a12","#2a7f7a"],["#1d3557","#a4161a","#f3ead7","#d9a441","#14110f","#6a994e"],["#7b2d26","#f1e6d0","#e9d8a6","#1d4e89","#2b1a12","#c97b84"],["#264653","#e76f51","#f4e9cd","#e9c46a","#1a1a1a","#2a9d8f"],["#5e1b3d","#efe3c8","#f2c14e","#2f5d8a","#22121a","#7c8c5a"],["#4a2c1d","#c8553d","#f0e2c0","#588157","#1b120c","#dda15e"],["#0f4c5c","#e36414","#fbf3e4","#fb8b24","#1a1a1a","#9a031e"]],zv=["#c62828","#f9c22e","#1e5aa8","#2e8b57","#f57c00","#f5efe0","#1b1b1b"];function es(n,e=1024){let t=Pn(n.seed^2654435769),i=e,s=Math.min(2048,Math.round(e*n.h/n.w)),r=document.createElement("canvas");r.width=i,r.height=s;let a=r.getContext("2d",{willReadFrequently:!0}),o=qp[t.int(qp.length)].slice();t.chance(.4)&&([o[0],o[1]]=[o[1],o[0]]);let[l,c,h,u,f,p]=o,d=i/100,_=d*11,m=(R,L,A,z=d*.5)=>{a.beginPath(),a.moveTo(R[0],R[1]);for(let O=2;O<R.length;O+=2)a.lineTo(R[O],R[O+1]);a.closePath(),L&&(a.fillStyle=L,a.fill()),A&&(a.strokeStyle=A,a.lineWidth=z,a.lineJoin="round",a.stroke())},g=(R,L,A,z,O)=>{a.fillStyle=O,a.fillRect(R,L,A,z)},v=(R,L,A,z,O,k)=>m([R,L-z,R+A,L,R,L+z,R-A,L],O,k),b=(R,L,A,z,O,k)=>{let te=Math.max(2,Math.round(z/O));a.fillStyle=k;for(let V=-te;V<=te;V++){let W=A*(1-Math.abs(V)/te);W>0&&a.fillRect(R-W,L+V*O-O/2,W*2,O+.5)}},M=(R,L,A,z,O)=>{let k=[];for(let te=0;te<16;te++){let V=te*Math.PI/8-Math.PI/2,W=te%2?A*.55:A;k.push(R+Math.cos(V)*W,L+Math.sin(V)*W)}m(k,z,O,d*.35)},P=(R,L,A,z,O,k)=>{for(let te=0;te<8;te++){let V=te*Math.PI/4;a.fillStyle=z,a.beginPath(),a.ellipse(R+Math.cos(V)*A*.55,L+Math.sin(V)*A*.55,A*.45,A*.22,V,0,7),a.fill()}a.fillStyle=O,a.beginPath(),a.arc(R,L,A*.38,0,7),a.fill(),a.fillStyle=k,a.beginPath(),a.arc(R,L,A*.16,0,7),a.fill()},T=(R,L,A,z)=>{g(R,R,i-2*R,L,A),g(R,s-R-L,i-2*R,L,A),g(R,R,L,s-2*R,A),g(i-R-L,R,L,s-2*R,A),a.fillStyle=z;let O=L*.9;for(let k=R;k<i-R-O;k+=O)m([k,R+L,k+O/2,R+L*.15,k+O,R+L],z),m([k,s-R-L,k+O/2,s-R-L*.15,k+O,s-R-L],z);for(let k=R;k<s-R-O;k+=O)m([R+L,k,R+L*.15,k+O/2,R+L,k+O],z),m([i-R-L,k,i-R-L*.15,k+O/2,i-R-L,k+O],z)},y=(R,L,A,z,O,k)=>{g(R,R,i-2*R,L,A),g(R,s-R-L,i-2*R,L,A),g(R,R,L,s-2*R,A),g(i-R-L,R,L,s-2*R,A);let te=L*1.25,V=Math.max(3,Math.floor((i-2*R)/te)),W=Math.max(3,Math.floor((s-2*R)/te)),ee=(ce,Pe,j)=>j%2?b(ce,Pe,L*.26,L*.3,d*.7,O):P(ce,Pe,L*.33,z,k,O);for(let ce=0;ce<V;ce++){let Pe=R+(ce+.5)*(i-2*R)/V;ee(Pe,R+L/2,ce),ee(Pe,s-R-L/2,ce)}for(let ce=1;ce<W-1;ce++){let Pe=R+(ce+.5)*(s-2*R)/W;ee(R+L/2,Pe,ce),ee(i-R-L/2,Pe,ce)}a.strokeStyle=z,a.lineWidth=d*.35,a.setLineDash([d*1.2,d*.8]),a.strokeRect(R+L*.5,R+L*.5,i-2*R-L,s-2*R-L),a.setLineDash([])},E=R=>(g(0,0,i,s,f),T(d*.8,d*2.2,u,f),y(d*3,_-d*5.5,R===c?l:c,h,u,p),T(_-d*2.5,d*2.2,h,f),_-d*.3),U=n.pattern;if(U==="bursh"){let R=["#d8b878","#cfae6c","#e2c58b"],L=["#9b2226","#1b1b1b","#2e6b3a","#c56a1b"];g(0,0,i,s,R[0]);let A=d*3.2,z=0;for(let O=0;O<s;O+=A,z++){let k=z%9===3||z%9===4?L[(z/9|0)%L.length]:null;for(let te=0,V=0;te<i;te+=A,V++){let W=(V+z)%2===0;a.fillStyle=k||R[(V*7+z*3)%3],a.fillRect(te,O,A,A),a.fillStyle=W?"rgba(255,240,200,.18)":"rgba(60,35,10,.22)",a.fillRect(te,W?O:O+A*.45,A,W?A*.25:A*.55)}if(z%9===6)for(let te=A;te<i;te+=A*4)b(te,O+A/2,A*1.6,A*1.2,A*.4,L[z%L.length])}}else if(U==="stripes"){g(0,0,i,s,h);let R=0,L=0;for(;R<s;){let A=d*t.range(5,13),z=[l,c,u,p,h][L%5];if(g(0,R,i,A,z),A>d*8)for(let O=d*3;O<i;O+=d*6)L%2?v(O,R+A/2,d*1.6,A*.3,h):M(O,R+A/2,A*.28,u);g(0,R+A-d*.6,i,d*.6,f),R+=A,L++}T(0,d*2.4,f,u)}else if(U==="geo"){let R=zv,L=d*14;g(0,0,i,s,R[6]);for(let A=0,z=0;A<s;A+=L,z++)for(let O=0,k=0;O<i;O+=L,k++){let te=R[(k*3+z*2)%5],V=R[(k*3+z*2+2)%5],W=d*.5,ee=(k+2*z+t.int(2))%4;g(O+W,A+W,L-2*W,L-2*W,te),ee===0?m([O+W,A+W,O+L-W,A+W,O+W,A+L-W],V):ee===1?m([O+L/2,A+W,O+L-W,A+L/2,O+L/2,A+L-W,O+W,A+L/2],V):ee===2?(g(O+W,A+L/2,L-2*W,L/2-W,V),a.fillStyle=R[5],a.beginPath(),a.arc(O+L/2,A+L/2,L*.14,0,7),a.fill()):(m([O+L-W,A+W,O+L-W,A+L-W,O+W,A+L-W],V),g(O+L*.38,A+L*.38,L*.24,L*.24,R[5]))}T(0,d*3,R[6],R[1])}else if(U==="kilim"){let R=E(l);g(R,R,i-2*R,s-2*R,h);let L=3,A=(i-2*R)/L,z=Math.max(3,Math.round((s-2*R)/A)),O=(s-2*R)/z;for(let k=0;k<z;k++)for(let te=0;te<L;te++){let V=R+(te+.5)*A,W=R+(k+.5)*O,ee=(te+k)%2;b(V,W,A*.46,O*.46,d*1.1,ee?l:c),b(V,W,A*.32,O*.32,d*1.1,u),b(V,W,A*.2,O*.2,d*1.1,ee?c:l),M(V,W,Math.min(A,O)*.1,h,f);for(let ce of[-1,1])g(V+ce*A*.46-d,W-d*.6,d*2,d*1.2,f)}}else if(U==="prayer"){let R=E(l);g(R,R,i-2*R,s-2*R,c);let L=R+d*4,A=i-R-d*4,z=R+(s-2*R)*.18,O=s-R-d*4;a.fillStyle=l,a.beginPath(),a.moveTo(L,O),a.lineTo(L,z+(A-L)*.35);for(let V=0;V<=6;V++){let W=V/6,ee=L+(A-L)*W*.5,ce=z+(A-L)*.35*(1-Math.sin(W*Math.PI/2));a.lineTo(Math.round(ee/(d*1.5))*d*1.5,Math.round(ce/(d*1.5))*d*1.5)}for(let V=6;V>=0;V--){let W=V/6,ee=A-(A-L)*W*.5,ce=z+(A-L)*.35*(1-Math.sin(W*Math.PI/2));a.lineTo(Math.round(ee/(d*1.5))*d*1.5,Math.round(ce/(d*1.5))*d*1.5)}a.lineTo(A,O),a.closePath(),a.fill(),a.strokeStyle=u,a.lineWidth=d*1.2,a.stroke();let k=i/2,te=z+(A-L)*.5;a.strokeStyle=u,a.lineWidth=d*.5,a.beginPath(),a.moveTo(k,z+d*4),a.lineTo(k,te-d*4),a.stroke(),m([k-d*4,te-d*3,k+d*4,te-d*3,k+d*2.5,te+d*4,k-d*2.5,te+d*4],u,f),g(k-d*1.5,te+d*4,d*3,d*1.5,h);for(let V of[L+d*4,A-d*4])g(V-d*1.2,z+(A-L)*.3,d*2.4,O-z-(A-L)*.3,h),g(V-d*2.2,O-d*2,d*4.4,d*2,u);for(let V=0;V<18;V++)P(t.range(L+d*9,A-d*9),t.range(te+d*10,O-d*6),d*2.2,u,h,p)}else{let R=E(l);g(R,R,i-2*R,s-2*R,l);let L=R,A=R,z=i-2*R,O=s-2*R;if(U==="floral"){a.strokeStyle=u,a.lineWidth=d*.6;for(let ee=0;ee<14;ee++){a.beginPath();let ce=L+t()*z,Pe=A+t()*O;a.moveTo(ce,Pe);for(let j=0;j<4;j++){let ge=ce+t.range(-1,1)*d*14,De=Pe+t.range(-1,1)*d*14;a.quadraticCurveTo(ce+t.range(-1,1)*d*10,Pe+t.range(-1,1)*d*10,ge,De),ce=ge,Pe=De}a.stroke()}for(let ee=0;ee<46;ee++)P(L+d*4+t()*(z-d*8),A+d*4+t()*(O-d*8),d*t.range(1.6,3.2),[h,u,p][ee%3],c,h)}else for(let ee=A+d*5,ce=0;ee<A+O;ee+=d*9,ce++)for(let Pe=L+d*(ce%2?9:4.5),j=0;Pe<L+z;Pe+=d*9,j++)(j+ce)%3?v(Pe,ee,d*1.2,d*1.5,u):M(Pe,ee,d*1.8,h,f);let k=i/2,te=s/2,V=Math.min(z*.36,O*.26),W=(ee,ce,Pe)=>{let j=[];for(let ge=0;ge<64;ge++){let De=ge/64*Math.PI*2,We=ee*(1+.09*Math.cos(De*8));j.push(k+Math.cos(De)*We*1.05,te+Math.sin(De)*We*(O/z>1.2?1.25:1))}m(j,ce,Pe,d*.8)};for(let ee of[-1,1])v(k,te+ee*V*1.5,V*.28,V*.34,h,f),M(k,te+ee*V*1.5,V*.12,u,f);W(V,c,u),W(V*.72,h,f),W(V*.46,l,u),M(k,te,V*.3,u,f),P(k,te,V*.15,c,h,l);for(let[ee,ce]of[[0,0],[1,0],[0,1],[1,1]]){let Pe=ee?L+z:L,j=ce?A+O:A,ge=V*.7;a.save(),a.beginPath(),a.rect(L,A,z,O),a.clip(),a.fillStyle=c,a.beginPath(),a.arc(Pe,j,ge,0,7),a.fill(),a.strokeStyle=u,a.lineWidth=d*.8,a.stroke(),a.fillStyle=h,a.beginPath(),a.arc(Pe,j,ge*.6,0,7),a.fill(),a.restore()}}let D=a.getImageData(0,0,i,s),B=D.data;for(let R=0;R<B.length;R+=4){let L=(t()-.5)*10;B[R]+=L,B[R+1]+=L,B[R+2]+=L}return a.putImageData(D,0,0),r}var Hv={500:["#2a9d8f","#e8f6f3"],1e3:["#c47a3d","#fbf0e3"],5e3:["#3d5a80","#e6eef7"],1e4:["#8e1b4a","#fbe9f1"]};function Uc(n,e=t=>String(t)){let t=document.createElement("canvas");t.width=220,t.height=104;let i=t.getContext("2d"),[s,r]=Hv[n]||["#555","#eee"];i.fillStyle=r,i.fillRect(0,0,220,104),i.strokeStyle=s,i.lineWidth=5,i.strokeRect(5,5,210,94),i.lineWidth=1;for(let a=0;a<9;a++)i.beginPath(),i.arc(165,52,8+a*5,0,7),i.globalAlpha=.25,i.stroke();return i.globalAlpha=1,i.fillStyle=s,i.beginPath(),i.moveTo(165,26),i.lineTo(190,52),i.lineTo(165,78),i.lineTo(140,52),i.closePath(),i.fill(),i.fillStyle=r,i.beginPath(),i.moveTo(165,38),i.lineTo(179,52),i.lineTo(165,66),i.lineTo(151,52),i.closePath(),i.fill(),i.fillStyle=s,i.textAlign="left",i.textBaseline="middle",i.font="900 34px Cairo, sans-serif",i.fillText(e(n),16,44),i.font="700 13px Cairo, sans-serif",i.fillText("SDG",16,72),i.font="700 10px Cairo, sans-serif",i.textAlign="center",i.fillText("\u0639\u0645\u0644\u0629 \u0644\u0639\u0628\u0629 \u2022 GAME PROP",110,90),t}var po=["\u{1F4A7}","\u{1F9F5}","\u2728","\u{1F54C}","\u{1F319}","\u{1FAA3}"];function ws(n,e=256,t="ar"){let i=document.createElement("canvas");i.width=e*2,i.height=e;let s=i.getContext("2d"),r=Ls[n.palette%Ls.length];s.fillStyle=r[0];let a=n.sign===1?e*.5:n.sign===2?0:e*.16;s.beginPath(),s.roundRect(4,4,e*2-8,e-8,a),s.fill(),s.strokeStyle=r[3],s.lineWidth=e*.035,s.stroke();let o=e*.36,l=e*.5,c=e*.26;s.fillStyle=r[2],s.beginPath(),s.moveTo(o,l-c*1.25),s.bezierCurveTo(o+c*1.3,l,o+c,l+c,o,l+c),s.bezierCurveTo(o-c,l+c,o-c*1.3,l,o,l-c*1.25),s.fill(),s.fillStyle=r[1],s.font=`${e*.26}px sans-serif`,s.textAlign="center",s.textBaseline="middle",s.fillText(po[n.icon%po.length],o,l+c*.15);let h=(t==="en"?n.nameEn||n.nameAr:n.nameAr||n.nameEn)||"";s.fillStyle=r[1];let u=e*.2;for(s.font=`900 ${u}px Cairo, sans-serif`;s.measureText(h).width>e*1.15&&u>10;)u-=2,s.font=`900 ${u}px Cairo, sans-serif`;return s.fillText(h,e*1.3,l),i}function ad(n){let t=Pn(n==="shop"?5:n==="hall"?7:9),i=()=>{let d=document.createElement("canvas");return d.width=d.height=512,[d,d.getContext("2d",{willReadFrequently:!0})]},[s,r]=i(),[a,o]=i(),[l,c]=i();o.fillStyle="#fff",o.fillRect(0,0,512,512),c.fillStyle="#fff",c.fillRect(0,0,512,512);let h=n==="yard"||n==="hall"?2:4,u=512/h,f=n==="shop"?5:n==="hall"?2:7;for(let d=0;d<h;d++)for(let _=0;_<h;_++){let m=_*u,g=d*u,v=t.range(-10,10);if(n==="yard"){r.fillStyle=`rgb(${190+v},${170+v},${142+v})`,r.fillRect(m,g,u,u);for(let b=0;b<700;b++){let M=m+t()*u,P=g+t()*u,T=t.range(.8,3.2);r.fillStyle=t.pick(["#8c7a64","#d9cbb3","#6f5f4c","#b39b7b","#efe6d4"]),r.beginPath(),r.arc(M,P,T,0,7),r.fill()}c.fillStyle=`rgb(${215+v},0,0)`,c.fillRect(m,g,u,u)}else if(n==="shop"){let b=r.createLinearGradient(m,g,m+u,g+u);b.addColorStop(0,`rgb(${236+v/2},${238+v/2},${236+v/2})`),b.addColorStop(1,`rgb(${222+v/2},${226+v/2},${226+v/2})`),r.fillStyle=b,r.fillRect(m,g,u,u),c.fillStyle="#383838",c.fillRect(m,g,u,u)}else{let b=(_+d)%2===1;r.fillStyle=b?"#2c2430":"#e8dfcf",r.fillRect(m,g,u,u),r.strokeStyle=b?"rgba(200,170,120,.25)":"rgba(120,100,80,.28)";for(let M=0;M<7;M++){r.lineWidth=t.range(.6,2.2),r.beginPath();let P=m+t()*u,T=g;r.moveTo(P,T);for(let y=0;y<8;y++)P+=t.range(-u*.15,u*.2),T+=u/8,r.lineTo(P,T);r.stroke()}c.fillStyle="#262626",c.fillRect(m,g,u,u)}o.fillStyle="#000",o.fillRect(m,g,u,f),o.fillRect(m,g,f,u),r.fillStyle=n==="shop"?"#b9bec2":n==="hall"?"#b8954b":"#7d6a55",r.fillRect(m,g,u,f),r.fillRect(m,g,f,u),c.fillStyle="#e6e6e6",c.fillRect(m,g,u,f),c.fillRect(m,g,f,u)}let p=o.getImageData(0,0,512,512);for(let d=0;d<p.data.length;d+=4)if(p.data[d]>0){let _=t()*(n==="yard"?60:18);p.data[d]=p.data[d+1]=p.data[d+2]=255-_}o.putImageData(p,0,0);for(let d=0;d<3e3;d++)r.fillStyle=`rgba(${t.chance(.5)?0:255},${t.chance(.5)?0:255},${t.chance(.5)?0:255},${t.range(.01,.04)})`,r.fillRect(t.int(512),t.int(512),2,2);return{color:s,normal:Fc(a,n==="yard"?2.5:1.6),rough:l}}function Fc(n,e=2){let t=n.width,i=n.height,s=n.getContext("2d").getImageData(0,0,t,i).data,r=document.createElement("canvas");r.width=t,r.height=i;let a=r.getContext("2d"),o=a.createImageData(t,i),l=o.data,c=(h,u)=>s[((u+i)%i*t+(h+t)%t)*4]/255;for(let h=0;h<i;h++)for(let u=0;u<t;u++){let f=(c(u+1,h)-c(u-1,h))*e,p=(c(u,h+1)-c(u,h-1))*e,d=Math.hypot(f,p,1),_=(h*t+u)*4;l[_]=(-f/d*.5+.5)*255,l[_+1]=(-p/d*.5+.5)*255,l[_+2]=(1/d*.5+.5)*255,l[_+3]=255}return a.putImageData(o,0,0),r}function Oc(n="#e6d3b0",e=3){let t=document.createElement("canvas");t.width=t.height=256;let i=t.getContext("2d"),s=Pn(e);i.fillStyle=n,i.fillRect(0,0,256,256);for(let r=0;r<260;r++)i.fillStyle=`rgba(${s.chance(.5)?255:90},${s.chance(.5)?240:70},${s.chance(.5)?220:50},${s.range(.02,.07)})`,i.beginPath(),i.ellipse(s()*256,s()*256,s.range(6,40),s.range(3,14),s()*3,0,7),i.fill();for(let r=0;r<2e3;r++)i.fillStyle=`rgba(0,0,0,${s.range(.02,.06)})`,i.fillRect(s()*256,s()*256,1,1);return t}function Yp(){let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.45,"rgba(255,255,255,.85)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),n}function $p(){let n=document.createElement("canvas");n.width=64,n.height=256;let e=n.getContext("2d"),t=Pn(21);e.fillStyle="rgba(190,225,255,.55)",e.fillRect(0,0,64,256);for(let i=0;i<70;i++){let s=t()*64;e.fillStyle=`rgba(255,255,255,${t.range(.3,.9)})`,e.fillRect(s,t()*256,t.range(1,3),t.range(12,60))}return n}var bt=(n,e=.85,t=0,i={})=>new Pt({color:n,roughness:e,metalness:t,...i}),un=(n,e,t=0,i=0,s=0,r=!0)=>{let a=new Rt(n,e);return a.position.set(t,i,s),a.castShadow=r,a.receiveShadow=!0,a},Ft=(n,e,t,i,s,r,a)=>un(new jt(n,e,t),i,s,r,a),ts=(n,e,t,i,s,r,a,o=20)=>un(new Nt(n,e,t,o),i,s,r,a),xi=(n,e=1,t=!0)=>{let i=new pn(n);return i.wrapS=i.wrapT=ri,i.repeat.set(e,e),t&&(i.colorSpace=Kt),i.anisotropy=8,i},od={};function Gv(n){if(!od[n]){let e=ad(n),t=n==="yard"?9:n==="hall"?8:12;od[n]={map:xi(e.color,t),normalMap:xi(e.normal,t,!1),roughnessMap:xi(e.rough,t,!1)}}return new Pt({...od[n],roughness:1,metalness:0,normalScale:new de(.8,.8),envMapIntensity:n==="yard"?.25:1})}function Bc(n,e,t,i,s,r,a,o=.06){let l=new Dn(t,i,12,1),c=l.attributes.position;for(let h=0;h<c.count;h++){let u=c.getX(h)/t+.5;c.setZ(h,Math.sin(u*Math.PI)*o)}return l.computeVertexNormals(),un(l,new Pt({map:xi(es({seed:n,w:t,h:i,pattern:e,material:"wool"},256)),roughness:.95,side:hn}),s,r,a)}var Qs=(n,e,t=24)=>un(new Ws(n.map(([i,s])=>new de(i,s)),t),e),yi=(n,e,t,i,s=8)=>{let r=new F().subVectors(e,n),a=un(new Nt(t,t,r.length(),s),i);return a.position.copy(n).addScaledVector(r,.5),a.quaternion.setFromUnitVectors(new F(0,1,0),r.normalize()),a},tn=(n,e,t)=>new F(n,e,t),ld=(n,e,t)=>{let i=document.createElement("canvas");return i.width=n,i.height=e,t(i.getContext("2d"),n,e),i},sn=(n,e,t,i,s=0)=>(n.position.set(e,t,i),n.rotation.y=s,n);function Vv(){let n=new gt,e=bt(3883592,.5,.6),t=bt(11558975,.92),i=bt(8142632,.75),s=bt(9067058,.8);for(let r of[-.42,.42])for(let a of[-.22,.22])n.add(yi(tn(r,0,a),tn(r*.95,.62,a*.95),.014,e));for(let r of[.25,.6])n.add(yi(tn(-.42,r,-.22),tn(.42,r,-.22),.012,e),yi(tn(-.42,r,.22),tn(.42,r,.22),.012,e));for(let r of[-.21,.21]){let a=Qs([[0,0],[.08,.01],[.17,.1],[.2,.25],[.18,.4],[.11,.5],[.09,.53],[.1,.56],[.085,.57],[0,.57]],t,28);n.add(sn(a,r,.3,0));let o=Qs([[.001,0],[.08,.008],[.165,.09],[.175,.12],[.001,.12]],i,28);o.scale.setScalar(1.02),n.add(sn(o,r,.299,0)),n.add(sn(un(new Nt(.13,.13,.018,24),s),r,.88,0))}return n.add(sn(un(new Nt(.035,.03,.08,14,1,!0),bt(13225683,.25,1,{side:hn})),.02,.93,.02)),n}function Wv(){let n=new gt,e=bt(8014632,.7);for(let r of[-.9,.9])for(let a of[-.42,.42])n.add(sn(Qs([[.035,0],[.04,.08],[.03,.16],[.045,.24],[.03,.34],[.038,.46],[0,.47]],e,12),r,0,a));for(let r of[-.42,.42])n.add(yi(tn(-.95,.43,r),tn(.95,.43,r),.03,e,10));for(let r of[-.9,.9])n.add(yi(tn(r,.43,-.46),tn(r,.43,.46),.028,e,10));let t=ld(256,128,r=>{r.fillStyle="#c9a66b",r.fillRect(0,0,256,128),r.lineWidth=4;for(let a=-128;a<384;a+=12)r.strokeStyle="#a88444",r.beginPath(),r.moveTo(a,0),r.lineTo(a+128,128),r.stroke(),r.strokeStyle="#e0c48c",r.beginPath(),r.moveTo(a+128,0),r.lineTo(a,128),r.stroke()}),i=un(new Dn(1.8,.84),new Pt({map:xi(t,1),roughness:.95,side:hn}),0,.44,0);i.rotation.x=-Math.PI/2,n.add(i);let s=new Rt(new Ji(.2,16,10),bt(12071466,.9));return s.scale.set(1,.35,.6),n.add(sn(s,-.7,.5,0)),n}function Zp(n){let e=new gt,t=bt(n,.45);e.add(sn(un(new jt(.44,.035,.42),t),0,.44,0));let i=un(new jt(.44,.42,.03),t);i.rotation.x=-.15,e.add(sn(i,0,.67,-.21));for(let s of[-.19,.19])for(let r of[-.18,.18])e.add(yi(tn(s,.44,r),tn(s*1.12,0,r*1.15),.016,t));for(let s of[-.22,.22])e.add(yi(tn(s,.46,.18),tn(s,.62,-.05),.014,t));return e}function Xv(){let n=new gt,e=bt(3093303,.6,.5);n.add(Qs([[.05,0],[.12,.02],[.08,.16],[.1,.18],[.18,.26],[.2,.3],[.17,.3],[0,.22]],e,20));let t=new ai(new Ur(.03,0),new Pt({color:2759184,emissive:16734736,emissiveIntensity:.9,roughness:1}),9),i=new Yt,s=Pn(3);for(let c=0;c<9;c++)i.position.set((s()-.5)*.22,.27,(s()-.5)*.22),i.rotation.set(s()*3,s()*3,0),i.updateMatrix(),t.setMatrixAt(c,i.matrix);n.add(t);let r=bt(2789258,.3,.1);n.add(sn(Qs([[0,0],[.09,.005],[.11,.06],[.1,.14],[.05,.19],[.03,.2],[0,.2]],r,24),0,.3,0)),n.add(yi(tn(.07,.36,0),tn(.19,.46,0),.012,r,8));let a=un(new xs(.07,.008,6,16,Math.PI),bt(2236962,.5));n.add(sn(a,0,.5,0));let o=new gt;o.add(sn(un(new jt(.5,.03,.36),bt(9067058,.7)),0,.28,0));for(let c of[-.21,.21])for(let h of[-.14,.14])o.add(yi(tn(c,0,h),tn(c,.27,h),.015,bt(7029795,.7)));o.add(sn(un(new Nt(.2,.2,.012,28),bt(13214283,.3,.9)),0,.302,0));let l=new Pt({color:12741150,roughness:.1,transparent:!0,opacity:.75});for(let c=0;c<5;c++){let h=c/5*Math.PI*2;o.add(sn(un(new Nt(.022,.018,.07,10),l),Math.cos(h)*.11,.345,Math.sin(h)*.11))}return n.add(sn(o,.6,0,.05)),n}function qv(n){let e=ld(256,512,(i,s,r)=>{i.fillStyle="#fff",i.fillRect(0,0,s,r),i.fillStyle="#000";for(let a=40;a<r;a+=64)for(let o=32;o<s;o+=64)i.beginPath(),i.moveTo(o,a-22),i.lineTo(o+22,a),i.lineTo(o,a+22),i.lineTo(o-22,a),i.closePath(),i.fill();i.fillStyle="#fff";for(let a=40;a<r;a+=64)for(let o=32;o<s;o+=64)i.beginPath(),i.arc(o,a,7,0,7),i.fill()}),t=new pn(e);return un(new Dn(.86,2),new Pt({color:n,roughness:.45,metalness:.4,alphaMap:t,alphaTest:.5,side:hn}))}function Yv(n){let e=new gt,t=bt(6177584,.95);e.add(Qs([[.2,0],[.16,.3],[.14,1.2],[.12,1.9],[.06,2.4],[0,2.45]],t,10));let i=[tn(-.9,2.6,.2),tn(.8,2.8,-.2),tn(.1,3.1,-.6),tn(-.4,2.9,-.7),tn(.6,2.4,.5)];for(let u of i)e.add(yi(tn(0,1.8,0),u,.05,t,6));let s=ld(64,64,u=>{u.fillStyle="#000",u.fillRect(0,0,64,64),u.fillStyle="#fff";for(let f=0;f<7;f++){let p=-.9+f*.3;u.save(),u.translate(32,60),u.rotate(p),u.beginPath(),u.ellipse(0,-26,5,16,0,0,7),u.fill(),u.restore()}}),r=new Pt({color:5212725,roughness:.8,alphaMap:new pn(s),alphaTest:.5,side:hn}),a=n===0?220:n===2?900:560,o=new ai(new Dn(.42,.42),r,a),l=new Yt,c=Pn(11),h=new $e;for(let u=0;u<a;u++){let f=i[u%i.length];l.position.set(f.x+(c()-.5)*1.3,f.y+(c()-.4)*.9,f.z+(c()-.5)*1.3),l.rotation.set(c()*3,c()*3,c()*3),l.updateMatrix(),o.setMatrixAt(u,l.matrix),o.setColorAt(u,h.setHSL(.27+c()*.05,.45,.28+c()*.12))}return o.castShadow=!0,e.add(o),e}function Jp(n=.18){let e=new gt;e.add(Qs([[0,0],[n*.7,0],[n,n*1.4],[n*1.1,n*1.5],[0,n*1.5]],bt(11097914,.9),18));let t=bt(4160047,.9,0,{flatShading:!0});for(let i=0;i<4;i++){let s=un(new Ur(n*(.7+i*.1),1),t);s.position.set((i%2-.5)*n*.6,n*1.9+i*n*.25,(i>1?.3:-.3)*n),e.add(s)}return e}function $v(n,e){let t=new gt,i=new pn(ws(n||Is,256,e==="en"?"en":"ar"));i.colorSpace=Kt,t.add(un(new jt(2.3,1.2,.08),bt(1844306,.4,.3)));let s=un(new Dn(2.16,1.08),new Pt({map:i,emissive:16777215,emissiveMap:i,emissiveIntensity:.35,roughness:.4}),0,0,.045);t.add(s);for(let r of[-.8,.8])t.add(yi(tn(r,.6,0),tn(r,.95,-.05),.012,bt(8947848,.4,.8)));return t}function Kp(n,e={}){let t=e.quality??1,i=new gt,s=un(new Dn(30,30),Gv(n),0,0,0,!1);if(s.rotation.x=-Math.PI/2,i.add(s),n==="yard"){let r=new Pt({map:xi(Oc("#dcc39a",3),3),roughness:.95}),a=bt(2074272,.45,.4);i.add(Ft(14,2.6,.25,r,0,1.3,-5.2),Ft(.25,2.6,12,r,-6.2,1.3,0),Ft(.25,2.6,12,r,6.2,1.3,0)),i.add(Ft(14.1,.12,.32,bt(12096618),0,2.66,-5.2),Ft(14,.25,.27,bt(11043932),0,.125,-5.18));for(let o of[2.97,3.83])i.add(sn(qv(2068362),o,1.1,-5.03));i.add(Ft(1.86,.06,.06,a,3.4,2.12,-5.02),Ft(1.86,.06,.06,a,3.4,.08,-5.02),Ft(.06,2.1,.06,a,2.52,1.1,-5.02),Ft(.06,2.1,.06,a,4.28,1.1,-5.02),Ft(.04,2.1,.05,a,3.4,1.1,-5)),i.add(Ft(1.2,1,.06,bt(7049134,.15,.2),-3.2,1.6,-5.05),Ft(1.3,.08,.1,bt(8018490),-3.2,1.05,-5)),i.add(ts(.38,.38,1,bt(3108784,.35,.1),-5.3,.5,-4.2),ts(.4,.4,.04,bt(2051968,.3),-5.3,1.02,-4.2)),i.add(sn(Yv(t),5,0,-3.8)),i.add(sn(Vv(),-4.3,0,-4.55)),i.add(sn(Wv(),3.6,0,-3.3,-.12)),t>0&&(i.add(sn(Zp(13119786),-2.6,0,-4.2,.3),sn(Zp(3120708),-1.9,0,-4.35,-.2)),i.add(sn(Xv(),1.6,0,-4.4))),i.add(sn(Jp(),-5.4,0,-3.2),sn(Jp(.15),5.6,0,-2.4)),i.add(ts(.012,.012,9,bt(5592405,.5,.6),0,2.2,-4.6,6).rotateZ(Math.PI/2)),i.add(Bc(101,"kilim",1,1.25,-1.6,1.58,-4.6),Bc(102,"medallion",1.1,1.3,.1,1.55,-4.6),Bc(103,"bursh",.9,1.1,1.75,1.65,-4.6))}else if(n==="shop"){let r=ad("shop"),a=new Pt({map:xi(r.color,4),normalMap:xi(r.normal,4,!1),roughness:.25}),o=new Pt({map:xi(Oc("#f1efe8",5),3),roughness:.9});i.add(Ft(14,3.2,.2,o,0,1.6,-4.6),Ft(.2,3.2,12,o,-5.6,1.6,0),Ft(.2,3.2,12,o,5.6,1.6,0)),i.add(Ft(14,1.2,.22,a,0,.6,-4.58),Ft(.22,1.2,12,a,-5.58,.6,0),Ft(.22,1.2,12,a,5.58,.6,0)),i.add(Ft(14,.06,.24,bt(1844306,.5),0,1.22,-4.57)),i.add(sn($v(e.brand,e.lang),0,2.15,-4.46));for(let l of[-3,3])i.add(ts(.018,.018,1.2,new Pt({color:16777215,emissive:16054527,emissiveIntensity:1.4}),l,2.95,-4.4,8).rotateZ(Math.PI/2)),i.add(Ft(1.25,.04,.08,bt(14540253,.4,.5),l,2.99,-4.43));i.add(Ft(2.6,.9,.7,bt(8018490,.55),-3.6,.45,-3.9),Ft(2.7,.06,.8,bt(12876349,.35),-3.6,.93,-3.9)),i.add(Ft(2.4,.05,.6,bt(9080726,.4,.8),2.85,1.2,-4.2),Ft(2.4,.05,.6,bt(9080726,.4,.8),2.85,.4,-4.2));for(let l=0;l<5;l++){let c=un(new Nt(.14,.14,1.6,24),new Pt({map:xi(es({seed:200+l,w:1.4,h:2,pattern:["medallion","kilim","geo","floral","stripes"][l]},128)),roughness:.95}),1.95+l*.45,.58,-4.15);c.rotation.z=Math.PI/2,c.rotation.y=Math.PI/2,i.add(c)}i.add(ts(.12,.12,.012,bt(10134445,.3,.9),0,.006,-2.2,24)),i.add(ts(.3,.26,.42,bt(3108784,.4),4.6,.21,-3.6),ts(.32,.32,.02,bt(2051968,.4),4.6,.42,-3.6))}else{let r=new Pt({map:xi(Oc("#3a2c38",7),4),roughness:.85}),a=bt(13214283,.25,1);i.add(Ft(16,5,.3,r,0,2.5,-5),Ft(.3,5,14,r,-6.5,2.5,0),Ft(.3,5,14,r,6.5,2.5,0)),i.add(Ft(16,.08,.32,a,0,.9,-4.98),Ft(16,.08,.32,a,0,4.2,-4.98));for(let o of[-4.2,4.2])i.add(ts(.18,.22,4.2,bt(15260868,.35),o,2.1,-4.4,24),Ft(.55,.14,.55,a,o,4.25,-4.4),Ft(.55,.14,.55,a,o,.07,-4.4));for(let[o,l,c]of[[-2.1,301,"medallion"],[0,302,"prayer"],[2.1,303,"kilim"]])i.add(Bc(l,c,1.3,1.9,o,2.45,-4.78,.02));i.add(ts(1.9,2,.16,bt(3813183,.18,.1),0,.08,0,48),un(new xs(1.95,.03,10,72),a,0,.17,0).rotateX(Math.PI/2))}return i}var mo=new F;function li(n,e,t,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;mo.copy(e),mo[i]=0,mo.normalize();let c=.5*a/(a+o),h=1-mo.angleTo(n)/l;return Math.sign(mo[t])===1?h*c:o/(a+o)+c+c*(1-h)}var kc=class n extends jt{constructor(e=1,t=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new F,c=new F,h=new F(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,d=u.length/6,_=new F,m=.5/a;for(let g=0,v=0;g<u.length;g+=3,v+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[g+0]=h.x*Math.sign(l.x)+c.x*r,u[g+1]=h.y*Math.sign(l.y)+c.y*r,u[g+2]=h.z*Math.sign(l.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/d)){case 0:_.set(1,0,0),p[v+0]=li(_,c,"z","y",r,i),p[v+1]=1-li(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),p[v+0]=1-li(_,c,"z","y",r,i),p[v+1]=1-li(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),p[v+0]=1-li(_,c,"x","z",r,e),p[v+1]=li(_,c,"z","x",r,i);break;case 3:_.set(0,-1,0),p[v+0]=1-li(_,c,"x","z",r,e),p[v+1]=1-li(_,c,"z","x",r,i);break;case 4:_.set(0,0,1),p[v+0]=1-li(_,c,"x","y",r,e),p[v+1]=1-li(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),p[v+0]=li(_,c,"x","y",r,e),p[v+1]=1-li(_,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var Ke=(n,e,t)=>new F(n,e,t),Zv=Ke(0,1,0);function nr(n,e,t){let i=document.createElement("canvas");return i.width=n,i.height=e,t(i.getContext("2d"),n,e),i}function ns(n,{srgb:e=!0,repeat:t=[1,1],rotate:i=0}={}){let s=new pn(n);return s.wrapS=s.wrapT=ri,s.repeat.set(t[0],t[1]),i&&(s.center.set(.5,.5),s.rotation=i),e&&(s.colorSpace=Kt),s.anisotropy=4,s}var $r=null;function ci(){if($r)return $r;let n=Pn(77),e=(c,h)=>nr(256,64,(u,f,p)=>{u.fillStyle=c,u.fillRect(0,0,f,p);for(let d=0;d<28;d++){let _=n()*p;u.strokeStyle=h,u.globalAlpha=.1+n()*.28,u.lineWidth=.6+n()*1.8,u.beginPath();for(let m=0;m<=f;m+=6){let g=_+Math.sin(m*.02+d)*3+Math.sin(m*.07+d*1.7)*1.2;m===0?u.moveTo(m,g):u.lineTo(m,g)}u.stroke()}u.globalAlpha=1}),t=c=>nr(c?16:256,c?256:16,(h,u,f)=>{let p=c?f:u;h.fillStyle="#cfa568",h.fillRect(0,0,u,f);for(let d=0;d<40;d++){h.fillStyle=`rgba(${n()<.5?"120,82,40":"240,214,160"},${.15+n()*.2})`;let _=n()*p;c?h.fillRect(0,_,u,1):h.fillRect(_,0,1,f)}for(let d=18;d<p;d+=62+n()*18)h.fillStyle="rgba(105,68,32,.75)",c?h.fillRect(0,d,u,3):h.fillRect(d,0,3,f),h.fillStyle="rgba(250,228,180,.6)",c?h.fillRect(0,d+3,u,1):h.fillRect(d+3,0,1,f)}),i=nr(128,8,(c,h,u)=>{for(let f=0;f<u;f++)for(let p=0;p<h;p+=2){let d=95+Math.floor(n()*70);c.fillStyle=`rgb(${d},${d},${d})`,c.fillRect(p,f,2+Math.floor(n()*6),1)}}),s=nr(64,64,c=>{c.fillStyle="#000",c.fillRect(0,0,64,64),c.strokeStyle="#fff",c.lineWidth=2.2;for(let h=-64;h<128;h+=8)c.beginPath(),c.moveTo(h,0),c.lineTo(h+64,64),c.stroke(),c.beginPath(),c.moveTo(h+64,0),c.lineTo(h,64),c.stroke()}),r=nr(64,16,c=>{for(let h=0;h<64;h++){let u=Math.round(127+127*Math.sin(h/64*Math.PI*2*8));c.fillStyle=`rgb(${u},${u},${u})`,c.fillRect(h,0,1,16)}}),a=ns(Fc(s,3),{srgb:!1,repeat:[6,2]}),o=ns(Fc(r,4),{srgb:!1,repeat:[24,1]}),l=c=>{let h=new Pt(c);return h.userData.shared=!0,h};return $r={rattanU:l({map:ns(t(!1),{repeat:[3,1]}),roughness:.72}),rattanV:l({map:ns(t(!0),{repeat:[1,3]}),roughness:.72}),beech:l({map:ns(e("#c58a50","#7b4a22")),roughness:.55}),maple:l({map:ns(e("#e2bf8a","#a57844")),roughness:.5}),alu:l({color:13883871,metalness:1,roughness:.34,roughnessMap:ns(i,{srgb:!1,repeat:[1,6]})}),chrome:l({color:15922422,metalness:1,roughness:.1}),steel:l({color:10990011,metalness:.75,roughness:.3}),paintGrey:l({color:10135218,metalness:.55,roughness:.34}),paintBlue:l({color:1920926,metalness:.35,roughness:.32}),blue:l({color:2060241,roughness:.32}),blueDeep:l({color:1724320,roughness:.38}),red:l({color:13119786,roughness:.34}),yellow:l({color:15906565,roughness:.33}),orange:l({color:15756315,roughness:.35}),green:l({color:3120708,roughness:.5}),greenDark:l({color:2060082,roughness:.55}),black:l({color:1776928,roughness:.5}),grey:l({color:6054763,roughness:.45}),greyLight:l({color:12107718,roughness:.4}),white:l({color:15988215,roughness:.3}),rubber:l({color:1250067,roughness:.88}),grip:l({color:1447962,roughness:.75,normalMap:a,normalScale:new de(.6,.6)}),hoseGreen:l({color:3050298,roughness:.5,normalMap:o}),hoseGrey:l({color:8160138,roughness:.5,normalMap:o}),hoseBlack:l({color:1710618,roughness:.45,normalMap:o}),brass:l({color:13214283,metalness:1,roughness:.27}),bristleDark:l({color:2828068,roughness:.9}),bristleWhite:l({color:15590607,roughness:.85}),bristleGrey:l({color:4013373,roughness:.9}),leather:l({color:7028514,roughness:.7}),clear:(()=>{let c=new Pt({color:15135743,roughness:.06,metalness:0,transparent:!0,opacity:.32,depthWrite:!1});return c.userData.shared=!0,c})()},$r}var It=(n,e,t=0,i=0,s=0)=>{let r=new Rt(n,e);return r.position.set(t,i,s),r.castShadow=!0,r.receiveShadow=!0,r},Pi=(n,e,t,i,s,r,a,o)=>It(new kc(n,e,t,3,Math.min(i,n/2,e/2,t/2)),s,r,a,o),er=(n,e,t,i,s,r,a=16)=>{let o=It(new Nt(n,n,e,a),t,i,s,r);return o.rotation.z=Math.PI/2,o},Yr=(n,e,t=32)=>It(new Ws(n.map(([i,s])=>new de(i,s)),t),e),Ii=(n,e,t,i=32,s=8,r=!1)=>It(new ys(new ms(n,r,"catmullrom",.5),i,e,s,r),t);function bn(n,e,t,i,s=12,r=t){let a=new F().subVectors(e,n),o=a.length(),l=It(new Nt(r,t,o,s),i);return l.position.copy(n).addScaledVector(a,.5),l.quaternion.setFromUnitVectors(Zv,a.normalize()),l}function tr(n,e,t,i,s){let r=It(new xs(t,i,6,20),s);return r.position.copy(n),r.quaternion.setFromUnitVectors(Ke(0,0,1),e.clone().normalize()),r}function Li(n,e,t,i=.003){let s=new gs(n.map(([a,o])=>new de(a,o))),r=new Nr(s,{depth:e,bevelEnabled:i>0,bevelSize:i,bevelThickness:i,bevelSegments:2,curveSegments:10});return r.translate(0,0,-e/2),r.rotateY(Math.PI/2),It(r,t)}function jp(n,e,t,i,s=.004){let r=new Nr(n,{depth:e,bevelEnabled:!0,bevelSize:s,bevelThickness:s,bevelSegments:3,curveSegments:16});return r.rotateX(-Math.PI/2),r.translate(0,i,0),It(r,t)}function zc(n,e,t,i,s=1,r=.07){let a=new Nt(t*.7,t,e,6,1);a.translate(0,-e/2,0);let o=new ai(a,i,n.length);o.castShadow=!0,o.receiveShadow=!0;let l=Pn(s),c=n.map(([f,p])=>({x:f,z:p,ax:(l()-.5)*r,az:(l()-.5)*r})),h=new Yt,u=(f=0,p=0)=>{for(let d=0;d<c.length;d++){let _=c[d];h.position.set(_.x,e,_.z),h.rotation.set(_.ax+p,0,_.az-f),h.updateMatrix(),o.setMatrixAt(d,h.matrix)}o.instanceMatrix.needsUpdate=!0};return u(),{mesh:o,flex:u}}var ir=n=>Ke(0,Math.cos(n),Math.sin(n)),$t=(n,e,t)=>n.clone().addScaledVector(ir(e),t);function Qp(n,e,t,i,s,r=.0115){let a=new gt,o=$t(n,e,t);return a.add(bn(n,$t(n,e,t*.55),r,i),bn($t(n,e,t*.5),o,r*.88,i)),a.add(tr($t(n,e,t*.52),ir(e),r*1.15,r*.45,$r.black)),a.add(bn($t(n,e,t*.78),$t(n,e,t*.98),r*1.35,s,12)),a.add(bn(o,$t(n,e,t+.025),r*1.1,$r.blueDeep,10)),{group:a,top:o}}var em={beater(){let n=ci(),e=new gt,t=.0045,i=(h,u,f,p)=>{let d=[];for(let _=0;_<90;_++){let m=_/90*Math.PI*2,g=h+u*Math.cos(3*(m-f));d.push(Ke(Math.sin(m)*g,t,p+Math.cos(m)*g))}return d};e.add(Ii(i(.112,.03,Math.PI/3,-.01),t,n.rattanU,160,6,!0),Ii(i(.104,.03,Math.PI/3,-.01),t*.8,n.rattanU,160,6,!0)),e.add(Ii(i(.05,.018,0,-.02),t*.9,n.rattanU,90,6,!0));for(let h of[-1,1])e.add(Ii([Ke(h*.016,t,.07),Ke(h*.011,.012,.14),Ke(h*.006,.032,.205),Ke(h*.003,.046,.245)],.0052,n.rattanU,24,6));let s=1.1,r=Ke(0,.046,.245),a=$t(r,s,.58),o=ir(s);e.add(bn(r,a,.011,n.rattanV,12));let l=[];for(let h=0;h<=120;h++){let u=h/120,f=u*Math.PI*2*9,p=$t(r,s,.04+u*.5),d=Ke(Math.cos(f),0,0).add(Ke(0,-Math.sin(f)*o.z,Math.sin(f)*o.y).multiplyScalar(1));l.push(p.addScaledVector(d.normalize(),.0115))}e.add(Ii(l,.0024,n.rattanU,240,5));for(let h=0;h<7;h++)e.add(tr($t(r,s,.005+h*.007),o,.0125,.0026,n.rattanU));for(let h=0;h<12;h++)e.add(tr($t(r,s,.46+h*.009),o,.0128,.0028,n.leather));e.add(It(new Ji(.0135,12,8),n.leather,a.x,a.y,a.z));for(let h=0;h<4;h++)e.add(tr(Ke(0,.012,.1+h*.012),Ke(0,.1,1),.02,.0022,n.rattanU));let c=0;return{g:e,hw:.13,hd:.14,round:.12,shadow:.3,sink:.25,orient:"blade",animate({active:h,dt:u}){if(!h)return c=0,{lift:0,pitch:0};let f=c;c+=u*3*Math.PI*2;let p=.5-.5*Math.cos(c),d=.1*p*p;return{lift:d,pitch:d/.7,impact:Math.floor(c/(Math.PI*2))>Math.floor(f/(Math.PI*2))}}}},vacuum(){let n=ci(),e=new gt;e.add(Pi(.28,.032,.068,.012,n.grey,0,.018,0),Pi(.23,.007,.036,.003,n.greyLight,0,.036,-.004)),e.add(It(new jt(.262,.008,.006),n.bristleGrey,0,.004,-.031),It(new jt(.262,.004,.004),n.rubber,0,.002,.03));for(let l of[-1,1])e.add(er(.011,.012,n.black,l*.112,.011,.024,14));e.add(It(new Nt(.011,.011,.006,16),n.red,.095,.038,.01)),e.add(It(new Ji(.02,16,12),n.grey,0,.04,.03));let t=.95,i=Ke(0,.05,.035),s=$t(i,t,.45),r=$t(i,t,.92);e.add(bn(i,s,.0155,n.chrome,14),bn($t(i,t,.42),r,.0175,n.chrome,14),tr($t(i,t,.43),ir(t),.019,.005,n.black)),e.add(Pi(.03,.03,.045,.01,n.black,...$t(i,t,.44).toArray()));let a=r.clone(),o=$t(i,t,1).add(Ke(0,.03,.03));return e.add(Ii([a,a.clone().lerp(o,.5).add(Ke(0,.02,-.01)),o],.02,n.grey,12,10)),e.add(It(new jt(.012,.006,.03),n.red,o.x,o.y+.018,o.z-.02)),{g:e,hw:.14,hd:.035,round:.012,sink:.5,orient:"blade",cable:o.clone(),cableR:.019,cableMat:n.hoseGrey}},bucket(){let n=ci(),e=new gt,t=new gt,i=Yr([[0,.004],[.104,.004],[.112,.012],[.117,.05],[.121,.051],[.122,.09],[.126,.091],[.129,.13],[.133,.131],[.139,.2],[.148,.205],[.151,.222],[.145,.226],[.138,.22],[.132,.2],[.103,.014],[0,.014]],n.blue,40);i.material=n.blue,i.geometry.computeVertexNormals(),t.add(i);let s=It(new Ir(.118,32),new Pt({color:8369888,roughness:.05,transparent:!0,opacity:.7}),0,.12,0);s.rotation.x=-Math.PI/2,t.add(s);for(let o of[-1,1])t.add(Pi(.016,.03,.022,.004,n.blueDeep,o*.146,.195,0));let r=[];for(let o=0;o<=24;o++){let l=Math.PI*o/24;r.push(Ke(Math.cos(l)*.148,.205+Math.sin(l)*.15,0))}t.add(Ii(r,.0028,n.steel,48,6),er(.011,.085,n.black,0,.356,0,12)),t.position.set(0,.31,.2),t.rotation.x=-1.95,e.add(t),t.updateMatrix();let a=null;for(let o=0;o<64;o++){let l=o/64*Math.PI*2,c=Ke(Math.cos(l)*.151,.222,Math.sin(l)*.151).applyMatrix4(t.matrix);(!a||c.y<a.y)&&(a=c)}return{g:e,mode:"held",hw:.09,hd:.09,round:.09,shadow:.35,orient:"fixed",nozzle:a,stream:[.024,.024],streamType:"arc"}},hose(){let n=ci(),e=new gt,t=new gt;t.add(Li([[-.06,.012],[.07,.012],[.07,-.012],[-.02,-.012],[-.045,-.09],[-.07,-.09],[-.065,-.03]],.024,n.black,.004));let i=Li([[-.043,-.02],[-.022,-.02],[-.046,-.086],[-.066,-.086]],.026,n.green,.003);t.add(i),t.add(Li([[-.012,-.016],[0,-.016],[-.022,-.075],[-.032,-.07]],.012,n.greyLight,.002));let s=It(new Nt(.02,.02,.016,16),n.yellow,0,0,-.078);s.rotation.x=Math.PI/2,t.add(s);let r=It(new Nt(.007,.01,.014,12),n.black,0,0,-.092);r.rotation.x=Math.PI/2,t.add(r);let a=It(new Nt(.012,.012,.03,14),n.brass,0,-.096,.058);t.add(a);let o=Ke(0,.33,.25),l=new F().subVectors(Ke(0,.02,0),o).normalize();return t.position.copy(o),t.quaternion.setFromUnitVectors(Ke(0,0,-1),l),e.add(t),t.updateMatrix(),{g:e,mode:"held",hw:.05,hd:.05,round:.05,shadow:.35,orient:"fixed",nozzle:Ke(0,0,-.1).applyMatrix4(t.matrix),stream:[.004,.05],streamType:"jet",cable:Ke(0,-.11,.058).applyMatrix4(t.matrix),cableR:.011,cableMat:n.hoseGreen}},washer(){let n=ci(),e=new gt,t=new gt;t.add(bn(Ke(0,0,0),Ke(0,0,-.56),.0075,n.steel,12),bn(Ke(0,0,-.03),Ke(0,0,-.16),.015,n.grip,14)),t.add(bn(Ke(0,0,-.56),Ke(0,0,-.585),.011,n.brass,10),bn(Ke(0,0,-.585),Ke(0,0,-.602),.01,n.green,6)),t.add(Li([[.02,.022],[-.06,.022],[-.07,0],[-.1,-.12],[-.065,-.12],[-.04,-.03],[.02,-.02]],.03,n.yellow,.005)),t.add(Li([[-.008,-.025],[0,-.025],[-.03,-.1],[-.04,-.095]],.014,n.black,.002),Li([[.015,-.02],[.022,-.02],[-.02,-.12],[-.03,-.118]],.01,n.black,.002));let i=Ke(0,.62,.5),s=new F().subVectors(Ke(0,0,.02),i).normalize();return t.position.copy(i),t.quaternion.setFromUnitVectors(Ke(0,0,-1),s),e.add(t),t.updateMatrix(),{g:e,mode:"held",hw:.12,hd:.04,round:.03,shadow:.3,orient:"fixed",nozzle:Ke(0,0,-.6).applyMatrix4(t.matrix),streamType:"fan",fanWidth:.16,cable:Ke(0,-.11,.08).applyMatrix4(t.matrix),cableR:.008,cableMat:n.hoseBlack}},chem(){let n=ci(),e=new gt,t=new gt,i=Yr([[0,0],[.03,0],[.036,.004],[.038,.012],[.038,.13],[.034,.155],[.022,.172],[.0145,.178],[.0145,.19],[0,.19]],n.clear,32);i.scale.z=.72,i.renderOrder=3,i.castShadow=!1;let s=new Pt({color:3842303,roughness:.15,transparent:!0,opacity:.88}),r=Yr([[0,.005],[.033,.005],[.035,.012],[.035,.118],[0,.118]],s,28);r.scale.z=.7;let a=document.createElement("canvas");a.width=512,a.height=160;let o=new pn(a);o.colorSpace=Kt,o.anisotropy=4;let l=It(new Nt(.0386,.0386,.075,32,1,!0,Math.PI,Math.PI*2),new Pt({map:o,roughness:.55}),0,.075,0);l.scale.z=.725,t.add(r,l,i,bn(Ke(0,.188,0),Ke(0,.01,-.004),.0022,n.greyLight,6)),t.add(It(new Nt(.0175,.0175,.016,20),n.white,0,.196,0));let c=Li([[.022,.202],[.022,.235],[-.01,.25],[-.055,.248],[-.062,.232],[-.03,.225],[-.018,.204]],.03,n.red,.004);t.add(c);let h=It(new Nt(.008,.007,.014,6),n.orange,0,.239,-.069);h.rotation.x=Math.PI/2,t.add(h),t.add(Li([[-.024,.224],[-.034,.224],[-.03,.17],[-.022,.172]],.016,n.red,.003)),t.position.set(0,.25,.2),t.rotation.x=-.75,e.add(t),t.updateMatrix();let u=(f,p,d)=>{let _=a.getContext("2d"),m=512,g=160,v=/[\u0600-\u06FF]/.test(f);_.fillStyle="#fbfbf8",_.fillRect(0,0,m,g),_.fillStyle=d,_.fillRect(0,0,m,34),_.fillRect(0,g-22,m,22),_.fillStyle="#14234b",_.textAlign="center",_.textBaseline="middle",_.direction=v?"rtl":"ltr";let b=46;for(_.font=`900 ${b}px Cairo, sans-serif`;_.measureText(f).width>230&&b>18;)b-=2,_.font=`900 ${b}px Cairo, sans-serif`;_.fillText(f,m/2,78),_.font="700 26px Cairo, sans-serif",_.direction="ltr",_.fillText(p,m/2,118),_.fillStyle=d,_.beginPath(),_.moveTo(m/2-150,58),_.quadraticCurveTo(m/2-132,92,m/2-150,100),_.quadraticCurveTo(m/2-168,92,m/2-150,58),_.fill(),o.needsUpdate=!0};return u("Shampoo","pH 7","#3aa0ff"),{g:e,mode:"held",hw:.05,hd:.035,round:.03,shadow:.4,orient:"fixed",nozzle:Ke(0,.239,-.076).applyMatrix4(t.matrix),mist:!0,setVariant({color:f,name:p,ph:d}){s.color.set(f),u(p,d,f)}}},brush(){let n=ci(),e=new gt,t=.0375,i=.035,s=new gs;s.moveTo(-.088,-t),s.lineTo(i,-t),s.quadraticCurveTo(.088,-.03,.1,0),s.quadraticCurveTo(.088,.03,i,t),s.lineTo(-.088,t),s.quadraticCurveTo(-.1,t,-.1,.025),s.lineTo(-.1,-.025),s.quadraticCurveTo(-.1,-t,-.088,-t);let r=.03,a=(c,h,u)=>c<i?Math.abs(h)<t-u&&c>-.1+u:Math.abs(h)<(t-u)*(1-Math.pow((c-i)/(.1-i),1.7));e.add(jp(s,.02,n.beech,r)),e.add(Li([[-.07,.054],[-.07,.06],[-.045,.098],[.035,.1],[.06,.06],[.06,.054],[.045,.054],[.03,.086],[-.035,.084],[-.055,.054]].map(([c,h])=>[-c,h]),.024,n.beech,.004));let o=[];for(let c=-.094,h=0;c<.1;c+=.0105,h++)for(let u=-t;u<=t;u+=.0115){let f=u+(h%2?.0057:0);a(c,f,.006)&&o.push([c,f])}let l=zc(o,r,.0042,n.bristleDark,3);return e.add(l.mesh),{g:e,hw:.1,hd:.04,round:.02,shadow:.8,sink:.75,orient:"along",flex:l.flex}},softbrush(){let n=ci(),e=new gt,t=new gs;t.absellipse(0,0,.092,.042,0,Math.PI*2,!1,0);let i=.034;e.add(jp(t,.022,n.maple,i,.005));let s=[];for(let l=0;l<=20;l++){let c=Math.PI*l/20;s.push(Ke(Math.cos(c)*.075,i+.026+Math.sin(c)*.03,0))}let r=Ii(s,.006,n.leather,30,6);r.scale.z=3.5,e.add(r);for(let l of[-1,1])e.add(It(new Nt(.005,.005,.004,10),n.brass,l*.075,i+.028,0));let a=[];for(let l=-.09,c=0;l<.092;l+=.0095,c++)for(let h=-.042;h<=.042;h+=.0098){let u=h+(c%2?.0049:0);l*l/(.084*.084)+u*u/(.035*.035)<1&&a.push([l,u])}let o=zc(a,i,.0044,n.bristleWhite,5,.1);return e.add(o.mesh),{g:e,hw:.095,hd:.045,round:.04,shadow:.8,sink:.85,orient:"along",flex:o.flex}},rotary(){let n=ci(),e=new gt,t=new gt;t.add(It(new Nt(.205,.205,.012,40),n.black,0,.02,0));let i=(d,_)=>{let m=[];for(let g=0;g<_;g++){let v=g/_*Math.PI*2;m.push([Math.cos(v)*d,Math.sin(v)*d])}return m},s=zc([...i(.198,64),...i(.18,58),...i(.16,52),...i(.135,44),...i(.1,34),...i(.065,22)],.016,.0055,n.bristleGrey,9,.05);t.add(s.mesh);for(let d=0;d<6;d++){let _=d/6*Math.PI*2,m=It(new jt(.11,.004,.014),n.steel,Math.cos(_)*.12,.027,Math.sin(_)*.12);m.rotation.y=-_,t.add(m)}e.add(t);let r=nr(256,256,d=>{let _=d.createRadialGradient(128,128,60,128,128,128);_.addColorStop(0,"rgba(60,60,60,0)"),_.addColorStop(.75,"rgba(70,70,70,.55)"),_.addColorStop(1,"rgba(40,40,40,.0)"),d.fillStyle=_,d.fillRect(0,0,256,256),d.strokeStyle="rgba(200,200,200,.18)";for(let m=0;m<40;m++)d.lineWidth=1+m%3,d.beginPath(),d.arc(128,128,70+m*1.4,m,m+1.2),d.stroke()}),a=It(new Ir(.236,40),new qn({map:ns(r),transparent:!0,depthWrite:!1}),0,.034,0);a.rotation.x=-Math.PI/2,a.castShadow=!1,a.visible=!1,e.add(a);let o=It(new Nt(.237,.24,.026,44,1,!0),n.rubber,0,.03,0);o.material.side=hn,e.add(o),e.add(Yr([[.236,.042],[.236,.056],[.226,.074],[.19,.088],[.13,.095],[0,.097]],n.paintGrey,48));let l=[[.105,.095]];for(let d=.1;d<.27;d+=.012)l.push([.112,d],[.118,d+.004],[.118,d+.008],[.112,d+.012]);l.push([.112,.276],[.1,.29],[.072,.305],[.03,.312],[0,.313]),e.add(Yr(l,n.paintBlue,40)),e.add(Yr([[.04,.312],[.04,.322],[.03,.33],[0,.331]],n.paintGrey,24));let c=nr(256,64,d=>{d.fillStyle="#0f2f6b",d.fillRect(0,0,256,64),d.fillStyle="#ffd25e",d.font="900 30px Cairo, sans-serif",d.textAlign="center",d.textBaseline="middle",d.fillText('RUG EMPIRE \xB7 17"',128,33)}),h=It(new Nt(.1185,.1185,.04,24,1,!0,-.6,1.2),new Pt({map:ns(c),roughness:.4,metalness:.2}),0,.2,0);h.castShadow=!1,e.add(h);for(let d of[-1,1])e.add(er(.05,.03,n.rubber,d*.15,.06,.2,24),er(.026,.034,n.greyLight,d*.15,.06,.2,16)),e.add(bn(Ke(d*.08,.09,.14),Ke(d*.03,.15,.22),.012,n.steel));e.add(er(.008,.3,n.steel,0,.06,.2,8));let u=.78,f=Ke(0,.15,.22),p=$t(f,u,1.02);e.add(bn(f,p,.017,n.chrome,14),tr($t(f,u,.62),ir(u),.02,.004,n.black)),e.add(er(.016,.5,n.chrome,p.x,p.y,p.z,14));for(let d of[-1,1])e.add(er(.02,.12,n.grip,d*.19,p.y,p.z,14)),e.add(Ii([Ke(d*.21,p.y,p.z),Ke(d*.2,p.y-.045,p.z-.03),Ke(d*.08,p.y-.055,p.z-.035)],.006,n.red,16,6));return e.add(Pi(.07,.05,.05,.01,n.black,p.x,p.y-.01,p.z+.02),It(new Nt(.008,.008,.012,12),n.red,p.x,p.y+.02,p.z+.02)),e.add(Pi(.03,.05,.02,.005,n.black,...$t(f,u,.45).add(Ke(0,0,.02)).toArray())),{g:e,hw:.236,hd:.236,round:.236,shadow:.7,sink:.55,orient:"blade",spinner:t,blur:a,cable:p.clone().add(Ke(0,-.03,.04)),cableR:.007,cableMat:n.black}},squeegee(){let n=ci(),e=new gt,t=a=>e.add(It(new jt(.45,.034,.004),n.rubber,0,.017,a));t(-.006),t(.006),e.add(Li([[-.014,.03],[.014,.03],[.014,.05],[.006,.058],[-.006,.058],[-.014,.05]],.46,n.alu,.002));for(let a of[-1,1])e.add(Pi(.012,.03,.032,.004,n.blueDeep,a*.236,.045,0));let i=1,s=Ke(0,.07,.012);e.add(bn(Ke(0,.055,0),s.clone().addScaledVector(ir(i),.06),.016,n.blueDeep,12,.011));let r=Qp($t(s,i,.05),i,1.18,n.alu,n.blue);return e.add(r.group),{g:e,hw:.225,hd:.012,round:.006,sink:.5,orient:"blade"}},wetvac(){let n=ci(),e=new gt;e.add(Pi(.3,.03,.064,.01,n.yellow,0,.022,0));for(let l of[-.031,.031])e.add(It(new jt(.296,.012,.004),n.rubber,0,.006,l));let t=It(new jt(.19,.012,.026),new Pt({color:7031340,roughness:.1,transparent:!0,opacity:0}),0,.034,0);e.add(t,It(new jt(.2,.02,.032),n.clear,0,.04,0)),e.add(It(new Ji(.02,16,12),n.black,0,.04,.03));let i=.95,s=Ke(0,.05,.035),r=$t(s,i,.92);e.add(bn(s,$t(s,i,.48),.017,n.chrome,14),bn($t(s,i,.45),r,.0185,n.chrome,14),tr($t(s,i,.46),ir(i),.021,.005,n.black));let a=$t(s,i,.98).add(Ke(0,.02,.02));e.add(Ii([r,r.clone().lerp(a,.5).add(Ke(0,.02,-.01)),a],.022,n.black,12,10));let o=0;return{g:e,hw:.15,hd:.034,round:.01,sink:.5,orient:"blade",cable:a.clone(),cableR:.021,cableMat:n.hoseBlack,animate({active:l,dt:c}){return o+=((l?1:0)-o)*Math.min(1,c*4),t.material.opacity=o*(.6+.25*Math.sin(performance.now()/90)),t.scale.y=.4+o*.6,null}}},comb(){let n=ci(),e=new gt;e.add(Pi(.46,.022,.036,.008,n.blue,0,.062,0),Pi(.4,.008,.016,.004,n.blueDeep,0,.076,0));let t=[];for(let o=0;o<30;o++){let l=-.215+o*.0148;t.push([l,-.008],[l+.0074,.008])}let i=zc(t,.052,.0026,n.white,11,.03);e.add(i.mesh);let s=.95,r=Ke(0,.08,.012);e.add(bn(Ke(0,.07,0),$t(r,s,.05),.016,n.blueDeep,12,.011));let a=Qp($t(r,s,.04),s,1.12,n.alu,n.blue);return e.add(a.group),{g:e,hw:.23,hd:.012,round:.006,sink:.7,orient:"blade",flex:i.flex}}};function tm(n,e){let t=em[n];if(!t)return null;let i={id:n,hw:.1,hd:.05,round:.01,shadow:.72,mode:"contact",sink:.6,orient:"blade",...t()};return i.g.visible=!1,i.g.traverse(s=>{s.isMesh&&s.castShadow===void 0&&(s.castShadow=!0)}),e.add(i.g),i}var iw=Object.keys(em);var Jv=`
attribute float aLayer; varying vec2 vUv; varying float vLayer; varying vec3 vWorld;
uniform float uPile;
void main(){ vUv = uv; vLayer = aLayer; vec3 p = position; p.y += aLayer * uPile;
  vec4 w = modelMatrix * vec4(p,1.0); vWorld = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,Kv=`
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
}`,jv=`
attribute float aSize; attribute float aAlpha; attribute vec3 aColor; varying float vA; varying vec3 vC; uniform float uScale;
void main(){ vA = aAlpha; vC = aColor; vec4 mv = modelViewMatrix * vec4(position,1.0);
  gl_PointSize = aSize * uScale / max(0.05, -mv.z); gl_Position = projectionMatrix * mv; }`,Qv=`
uniform sampler2D tSprite; varying float vA; varying vec3 vC;
void main(){ vec4 t = texture2D(tSprite, gl_PointCoord); float a = t.a * vA; if (a < 0.01) discard; gl_FragColor = vec4(vC, a);
  #include <colorspace_fragment>
}`;function nm(n){let e=new Ic({canvas:n,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1});e.toneMapping=eo,e.toneMappingExposure=1,e.shadowMap.enabled=!0,e.shadowMap.type=qs;let t=new zs,i=new Wr(e);t.environment=i.fromScene(new Nc,.04).texture;let s=new En(42,1,.05,80),r=new Ya(13625087,9071173,.9);t.add(r);let a=new ja(16773336,2.4);a.castShadow=!0,a.shadow.mapSize.set(1024,1024),Object.assign(a.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:.5,far:30}),a.shadow.bias=-8e-4,a.shadow.normalBias=.02,t.add(a),t.add(a.target);let o=new Za(16769712,0,14,.55,.65,1.2);o.position.set(0,5,1.5),t.add(o),t.add(o.target);let l={renderer:e,scene:t,camera:s,quality:1,view:"work",envKind:null,rug:null,time:0,sunDir:new F(.4,.8,.3),sunCol:new $e(1,.95,.85),amb:new $e(.45,.47,.5),sky:new $e(.55,.7,.95),hud:{top:120,bottom:210}},c=new gt;t.add(c);let h=new gt;t.add(h);let u=new gt;t.add(u);let f=(K,Q=.85,he=0,Ne={})=>new Pt({color:K,roughness:Q,metalness:he,...Ne}),p=(K,Q,he=0,Ne=0,Fe=0,Be=!0)=>{let ct=new Rt(K,Q);return ct.position.set(he,Ne,Fe),ct.castShadow=Be,ct.receiveShadow=!0,ct},d=(K,Q,he,Ne,Fe,Be,ct)=>p(new jt(K,Q,he),Ne,Fe,Be,ct),_=(K,Q,he,Ne,Fe,Be,ct,_t=20)=>p(new Nt(K,Q,he,_t),Ne,Fe,Be,ct),m=(K,Q=1,he=!0)=>{let Ne=new pn(K);return Ne.wrapS=Ne.wrapT=ri,Ne.repeat.set(Q,Q),he&&(Ne.colorSpace=Kt),Ne.anisotropy=8,Ne};function g(K,Q={}){let he=K+"|"+(Q.brand?JSON.stringify(Q.brand):"");l.envKey!==he&&(l.envKind=K,l.envKey=he,c.traverse(Ne=>{if(Ne.geometry&&Ne.geometry.dispose(),Ne.material)for(let Fe of[].concat(Ne.material))Fe.userData&&Fe.userData.shared||Fe.dispose()}),c.clear(),c.add(Kp(K,{quality:l.quality,brand:Q.brand,lang:Q.lang})))}let v=null,b=K=>.004+K.mat.pile*.011;function M(K,Q){if(h.traverse(fe=>{fe.geometry&&fe.geometry.dispose(),fe.material&&fe.material.dispose&&fe.material.dispose()}),h.clear(),v)for(let fe of v.tex)fe.dispose();if(l.rug=K,z(),!K)return;let{w:he,h:Ne}=K.spec,Fe=K.mat.pile,Be=l.quality===0?1:Fe>1?l.quality===2?22:13:Fe>.3?l.quality===2?12:8:4,ct=[],_t=[],me=[],wt=[];for(let fe=0;fe<Be;fe++){let je=Be===1?0:fe/(Be-1),zt=fe*4;ct.push(-he/2,0,-Ne/2,he/2,0,-Ne/2,he/2,0,Ne/2,-he/2,0,Ne/2),_t.push(0,0,1,0,1,1,0,1),me.push(je,je,je,je),wt.push(zt,zt+2,zt+1,zt,zt+3,zt+2)}let Qe=new cn;Qe.setAttribute("position",new Mt(ct,3)),Qe.setAttribute("uv",new Mt(_t,2)),Qe.setAttribute("aLayer",new Mt(me,1)),Qe.setIndex(wt);let Zt=()=>{let fe=new Hs(new Uint8Array(K.n*4),K.W,K.H,Jn);return fe.magFilter=fe.minFilter=Tn,fe.needsUpdate=!0,fe};v={tex:[Zt(),Zt(),Zt(),Zt()]};let kt=v.tex[3].image.data;for(let fe=0;fe<K.n;fe++){let je=K.stainType[fe]?ta[Fi[K.stainType[fe]-1]].color:[.4,.3,.2];kt[fe*4]=je[0]*255,kt[fe*4+1]=je[1]*255,kt[fe*4+2]=je[2]*255,kt[fe*4+3]=255}let ti=new pn(Q);ti.colorSpace=Kt,ti.anisotropy=8,ti.flipY=!1;let w=(fe,je)=>Q.getContext("2d").getImageData(fe,je,1,1).data,H=w(Q.width>>1,Q.height>>3),J=w(2,Q.height>>1),X=K.spec.material,q=new $n({vertexShader:Jv,fragmentShader:Kv,uniforms:{tPattern:{value:ti},tA:{value:v.tex[0]},tB:{value:v.tex[1]},tC:{value:v.tex[2]},tD:{value:v.tex[3]},uSize:{value:new de(he,Ne)},uDensity:{value:Fe>1?230:420},uPile:{value:b(K)},uTime:{value:0},uOverlay:{value:0},uFade:{value:0},uShells:{value:Be},uWeave:{value:X==="handwoven"?360:X==="shag"?140:260},uSheen:{value:X==="wool"||X==="handwoven"?.55:X==="polyester"?.35:X==="polypropylene"?.28:.12},uFlat:{value:Fe<.3?1:0},uSun:{value:l.sunDir},uSunCol:{value:l.sunCol},uAmb:{value:l.amb},uSky:{value:l.sky},uToolA:{value:new qt(0,-99,1,0)},uToolB:{value:new qt(.1,.1,0,0)},uToolC:{value:new qt(.02,0,0,0)},uDye:{value:new $e().setRGB(H[0]/255,H[1]/255,H[2]/255,Kt)}}}),we=new Rt(Qe,q);we.position.y=.022,we.frustumCulled=!1,h.add(we);let be=new $e().setRGB(J[0]/255,J[1]/255,J[2]/255,Kt);h.add(d(he+.006,.022,Ne+.006,f(be.clone().multiplyScalar(.55),1),0,.011,0));for(let fe of[-1,1]){let je=_(.011,.011,Ne,f(be,.95),fe*(he/2+.002),.02,0,8);je.rotation.x=Math.PI/2,h.add(je)}let le=Math.floor(he/.012),_e=new ai(new Nt(.0022,.0022,1,4),f(15656658,1),le*2),ke=new Yt,et=P(K.spec.seed),pt=0;for(let fe of[-1,1])for(let je=0;je<le;je++){let zt=.05+et()*.025;ke.position.set(-he/2+(je+.5)*he/le+(et()-.5)*.004,.004,fe*(Ne/2+zt/2)),ke.rotation.set(Math.PI/2,0,(et()-.5)*.25),ke.scale.set(1,zt,1),ke.updateMatrix(),_e.setMatrixAt(pt++,ke.matrix)}_e.castShadow=!0,_e.receiveShadow=!0,h.add(_e),l.rugMat=q,h.rotation.y=0,h.position.set(0,l.envKind==="hall"?.17:0,0),T(),ye()}function P(K){let Q=K>>>0;return()=>{Q=Q+1831565813>>>0;let he=Q;return he=Math.imul(he^he>>>15,he|1),he^=he+Math.imul(he^he>>>7,he|61),((he^he>>>14)>>>0)/4294967296}}function T(){let K=l.rug;if(!K)return;let[Q,he,Ne]=v.tex.map(Fe=>Fe.image.data);for(let Fe=0,Be=0;Fe<K.n;Fe++,Be+=4)Q[Be]=K.dust[Fe]*255,Q[Be+1]=K.soil[Fe]*255,Q[Be+2]=K.stain[Fe]*255,Q[Be+3]=K.wet[Fe]*170,he[Be]=K.foam[Fe]*255,he[Be+1]=K.soap[Fe]*255,he[Be+2]=K.bleed[Fe]*255,he[Be+3]=K.stress[Fe]*255,Ne[Be]=K.napX[Fe]*127+128,Ne[Be+1]=K.napY[Fe]*127+128,Ne[Be+2]=K.slurry[Fe]*255,Ne[Be+3]=255;v.tex[0].needsUpdate=v.tex[1].needsUpdate=v.tex[2].needsUpdate=!0,l.rugMat.uniforms.uFade.value=K.fade||0}function y(K,Q,he=0,Ne=0){let Fe=h.position.y;if(!l.rug||l.view==="show")return{y:Fe,cov:0,top:Fe};let{w:Be,h:ct}=l.rug.spec,_t=Math.max(he,Ne,.005),me=Math.max(0,Math.min(K+_t,Be/2)-Math.max(K-_t,-Be/2))/(2*_t),wt=Math.max(0,Math.min(Q+_t,ct/2)-Math.max(Q-_t,-ct/2))/(2*_t),Qe=me*wt,Zt=Fe+.022+b(l.rug);return{y:Qe>.12?Zt:Fe,cov:Qe,top:Zt}}let E=256,U=document.createElement("canvas");U.width=U.height=E;let D=U.getContext("2d"),B=new pn(U);B.colorSpace=Kt;let R=6,L=new Rt(new Dn(R,R),new Pt({map:B,transparent:!0,roughness:.04,metalness:0,depthWrite:!1,envMapIntensity:1.6,polygonOffset:!0,polygonOffsetFactor:-2}));L.rotation.x=-Math.PI/2,L.position.y=.003,L.receiveShadow=!0,L.renderOrder=1,t.add(L);let A=!1;function z(){D.clearRect(0,0,E,E),B.needsUpdate=!0,L.visible=l.envKind!=="hall"}function O(K,Q,he,Ne=0){let Fe=(K/R+.5)*E,Be=(Q/R+.5)*E,ct=Math.min(28,4+Math.sqrt(he)*40),_t=D.createRadialGradient(Fe,Be,0,Fe,Be,ct),me=Ne>.05?`${Math.round(92-Ne*30)},${Math.round(66-Ne*22)},${Math.round(40-Ne*12)}`:"60,62,68";_t.addColorStop(0,`rgba(${me},0.32)`),_t.addColorStop(.7,`rgba(${me},0.18)`),_t.addColorStop(1,`rgba(${me},0)`),D.fillStyle=_t,D.beginPath(),D.ellipse(Fe,Be,ct*(.8+Math.random()*.5),ct*(.8+Math.random()*.5),Math.random()*3,0,7),D.fill(),A=!0}let k={},te=K=>k[K]||(k[K]=tm(K,u));function V(K,Q){let he=te(K);he&&he.setVariant&&he.setVariant(Q)}let W=m($p(),1);W.repeat.set(1,2);let ee=new Rt(new Nt(1,1,1,14,1,!0),new qn({map:W,transparent:!0,opacity:.78,depthWrite:!1,color:15135999})),ce=new Rt(new Fa(1,1,20,1,!0),new qn({color:15924223,transparent:!0,opacity:.22,depthWrite:!1,side:hn})),Pe=document.createElement("canvas");Pe.width=Pe.height=64;{let K=Pe.getContext("2d"),Q=K.createRadialGradient(32,32,4,32,32,32);Q.addColorStop(0,"rgba(0,0,0,.7)"),Q.addColorStop(1,"rgba(0,0,0,0)"),K.fillStyle=Q,K.fillRect(0,0,64,64)}let j=new Rt(new Dn(1,1),new qn({map:new pn(Pe),transparent:!0,depthWrite:!1,opacity:.5}));j.rotation.x=-Math.PI/2,j.renderOrder=2;let ge=document.createElement("canvas");ge.width=256,ge.height=64;{let K=ge.getContext("2d");K.fillStyle="rgba(190,225,255,.6)",K.fillRect(0,0,256,64);for(let Q=0;Q<60;Q++)K.fillStyle=`rgba(255,255,255,${.3+Math.random()*.6})`,K.fillRect(Math.random()*256,Math.random()*64,15+Math.random()*50,1+Math.random()*2)}let De=new pn(ge);De.wrapS=De.wrapT=ri,De.colorSpace=Kt;let We=new qn({map:De,transparent:!0,opacity:.92,depthWrite:!1,color:15923711}),Ce=null;function Je(K,Q,he){Ce&&(u.remove(Ce),Ce.geometry.dispose());let Ne=new F(Q.x,K.y+.01,Q.z);Ce=new Rt(new ys(new Gs(K.clone(),Ne,Q.clone()),20,he,8,!1),We),u.add(Ce)}let Bt=new cn;Bt.setAttribute("position",new vn(new Float32Array(9),3)),Bt.setAttribute("uv",new vn(new Float32Array([.5,1,0,0,1,0]),2));let qe=document.createElement("canvas");qe.width=128,qe.height=128;{let K=qe.getContext("2d");K.fillStyle="rgba(210,235,255,.35)",K.fillRect(0,0,128,128);for(let Q=0;Q<40;Q++)K.fillStyle=`rgba(255,255,255,${.25+Math.random()*.5})`,K.fillRect(Math.random()*128,Math.random()*128,1+Math.random()*2,20+Math.random()*60)}let ht=new pn(qe);ht.wrapS=ht.wrapT=ri;let ut=new Rt(Bt,new qn({map:ht,transparent:!0,depthWrite:!1,side:hn,opacity:.85}));ut.frustumCulled=!1,ut.visible=!1;let ae=null,Ee="";u.add(ee,ce,j,ut),ee.visible=ce.visible=j.visible=!1;let Te=new F(0,1,0),Oe=new F,Ie=new F;function at(K,Q,he,Ne){let Fe=Oe.subVectors(Q,he),Be=Fe.length();K.position.copy(he).addScaledVector(Fe,.5),K.quaternion.setFromUnitVectors(Te,Fe.normalize()),K.scale.set(Ne,Be,Ne)}{let K=ee.geometry.attributes.position;for(let Q=0;Q<K.count;Q++)K.getY(Q)>0&&(K.setX(Q,K.getX(Q)*.25),K.setZ(Q,K.getZ(Q)*.25));K.needsUpdate=!0}function Ge(K,Q){let he=`${Q.x.toFixed(3)},${Q.y.toFixed(3)},${Q.z.toFixed(3)}`;if(ae&&he===Ee&&ae.userData.id===K.id){ae.visible=!0;return}Ee=he,ae&&(u.remove(ae),ae.geometry.dispose());let Ne=l.rug?l.rug.spec.h:2,Fe=Q.x*.5+.35,Be=Ne/2+1.6,ct=(kt,ti)=>y(kt,ti).y+K.cableR+.002,_t=Q.x+(Fe-Q.x)*.2,me=Q.z+.35,wt=Q.x+(Fe-Q.x)*.6,Qe=Q.z+.85,Zt=new ms([Q.clone(),new F(Q.x,Math.max(ct(Q.x,Q.z+.12)+.05,Q.y*.45),Q.z+.14),new F(_t,ct(_t,me),me),new F(wt,ct(wt,Qe),Qe),new F(Fe,ct(Fe,Be),Be)],!1,"centripetal");ae=p(new ys(Zt,36,K.cableR,7),K.cableMat),ae.userData.id=K.id,u.add(ae)}let lt=null,nt=0,St=0;function G(K,Q,he,Ne,Fe=0,Be=0,ct=0,_t=.6){let me=K?te(K):null;for(let be in k)k[be]&&(k[be].g.visible=k[be]===me);ee.visible=ce.visible=ut.visible=!1,ae&&(ae.visible=!1),Ce&&(Ce.visible=!1);let wt=l.rugMat&&l.rugMat.uniforms;if(!me){lt=null,j.visible=!1,wt&&wt.uToolA.value.set(0,-99,1,0);return}let Qe=me.g,Zt=lt!==me;lt=me;let kt=Math.hypot(Fe,Be),ti=(be,le)=>{let _e=be-nt;for(;_e>Math.PI;)_e-=2*Math.PI;for(;_e<-Math.PI;)_e+=2*Math.PI;nt+=_e*(Zt?1:le)};if(me.orient==="along"){if(kt>.002){let be=Math.atan2(-Be,Fe),le=be-nt;for(;le>Math.PI;)le-=2*Math.PI;for(;le<-Math.PI;)le+=2*Math.PI;Math.abs(le)>Math.PI/2&&(be+=Math.PI),ti(be,.22)}}else{let be=(l.rug?l.rug.spec.h/2:1)+.9,le=Q*.35;ti(Math.atan2(le-Q,be-he)*(me.mode==="held"?.5:1),.3)}let w=y(Q,he,me.hw,me.hd),H=l.rug?b(l.rug):0,J=w.y;me.mode==="contact"?J+=Ne?-(me.sink*H*(.45+_t*.55))*(w.cov>.12?1:0):.012:J+=Ne?0:.05;let X=Math.min(.1,Math.max(0,l.time-(me.lastT??l.time)));me.lastT=l.time;let q=me.animate?me.animate({active:Ne,dt:X,press:_t}):null;if(q&&q.lift&&(J+=q.lift),q&&q.impact&&w.cov>.12&&ne(Q,he,"dust",6),Zt?Qe.position.set(Q,J,he):(Qe.position.x+=(Q-Qe.position.x)*.6,Qe.position.z+=(he-Qe.position.z)*.6,Qe.position.y=J),St+=((Ne?Math.min(1,kt*30):0)-St)*.2,Qe.rotation.order="YXZ",Qe.rotation.set((me.orient==="blade"?-St*.06:0)+(q&&q.pitch||0),nt,me.orient==="along"?Math.sin(l.time*18)*St*.05:0),me.spinner&&(me.spinner.rotation.y+=ct,Ne&&(Qe.position.x+=(Math.random()-.5)*.003,Qe.position.z+=(Math.random()-.5)*.003)),me.blur&&(me.blur.visible=Ne&&ct>.3,me.blur.rotation.z-=ct*.7),me.flex){let be=Fe*Math.cos(nt)-Be*Math.sin(nt),le=Fe*Math.sin(nt)+Be*Math.cos(nt),_e=Ne?14:0;me.fx=(me.fx||0)+(Math.max(-.35,Math.min(.35,be*_e))-(me.fx||0))*.3,me.fz=(me.fz||0)+(Math.max(-.35,Math.min(.35,le*_e))-(me.fz||0))*.3,me.flex(me.fx,me.fz)}let we=me.mode==="held"?me.nozzle.y+(Ne?0:.05):Math.max(0,Qe.position.y-w.top)+.03;if(wt&&(wt.uToolA.value.set(Qe.position.x,Qe.position.z,Math.cos(nt),Math.sin(nt)),wt.uToolB.value.set(me.hw,me.hd,we,me.mode==="contact"&&Ne&&w.cov>.12?.45+_t*.55:0),wt.uToolC.value.set(me.round,w.cov>.05?me.shadow:0,0,0)),j.visible=w.cov<.9,j.material.opacity=.5*(1-w.cov)*(me.mode==="held"?.6:1),j.position.set(Qe.position.x,h.position.y+.004,Qe.position.z),j.scale.set(me.hw*2.6+.05,me.hd*2.6+.05,1),j.rotation.z=nt,Qe.updateMatrixWorld(!0),me.mode==="held"&&Ne){let be=Qe.localToWorld(Ie.copy(me.nozzle)),le=new F(Q,w.y+.004,he);if(me.streamType==="arc")Je(be,le,me.stream[0]),De.offset.x=-l.time*2.5;else if(me.streamType==="fan"){let _e=me.fanWidth,ke=Math.cos(nt)*_e,et=-Math.sin(nt)*_e,pt=Bt.attributes.position;pt.setXYZ(0,be.x,be.y,be.z),pt.setXYZ(1,le.x-ke,le.y,le.z-et),pt.setXYZ(2,le.x+ke,le.y,le.z+et),pt.needsUpdate=!0,ut.visible=!0,ht.offset.y=l.time*4}else me.stream&&(ee.visible=!0,at(ee,be,le,me.stream[1]),W.offset.y=-l.time*3);me.mist&&(ce.visible=!0,at(ce,be,le,.16))}me.cable&&Ge(me,Qe.localToWorld(new F().copy(me.cable)))}let Et=420,st=new Float32Array(Et*3),Lt=new Float32Array(Et*3),ve=new Float32Array(Et*3),Wt=new Float32Array(Et),Ye=new Float32Array(Et),it=new Float32Array(Et),I=new Float32Array(Et),S=new Float32Array(Et),Y=new Float32Array(Et),ue=new Float32Array(Et),oe=new Float32Array(Et),Se=new Float32Array(Et),Me=new cn;Me.setAttribute("position",new vn(st,3)),Me.setAttribute("aColor",new vn(Lt,3)),Me.setAttribute("aSize",new vn(it,1)),Me.setAttribute("aAlpha",new vn(Y,1));let ie=new $n({vertexShader:jv,fragmentShader:Qv,transparent:!0,depthWrite:!1,uniforms:{tSprite:{value:new pn(Yp())},uScale:{value:400}}}),se=new La(Me,ie);se.frustumCulled=!1,t.add(se);let Ae=0;for(let K=0;K<Et;K++)st[K*3+1]=-5;let N=Math.random;function re(K,Q,he,Ne,Fe,Be,ct,_t,me,wt,Qe,Zt){let kt=Ae=(Ae+1)%Et;st[kt*3]=K,st[kt*3+1]=Q,st[kt*3+2]=he,ve[kt*3]=Ne,ve[kt*3+1]=Fe,ve[kt*3+2]=Be,Wt[kt]=Ye[kt]=ct,I[kt]=_t,S[kt]=me,ue[kt]=wt,oe[kt]=Zt,Se[kt]=Q-.02,Lt[kt*3]=Qe[0],Lt[kt*3+1]=Qe[1],Lt[kt*3+2]=Qe[2]}function ne(K,Q,he,Ne=3){let Fe=y(K,Q),Be=Fe.y+.01;for(let ct=0;ct<Ne;ct++){let _t=N()*Math.PI*2,me=Math.cos(_t),wt=Math.sin(_t);if(he==="water"){let Qe=.3+N()*.7;re(K+me*.03,Be,Q+wt*.03,me*Qe,.5+N()*.9,wt*Qe,.35+N()*.3,.012,.008,.85,[.78,.9,1],-5)}else if(he==="chem")re(K+me*N()*.15,Be+.12+N()*.1,Q+wt*N()*.15,me*.05,-.25,wt*.05,.45,.009,.006,.5,[.85,1,.92],-.5);else if(he==="dust")re(K+me*.08,Be,Q+wt*.08,me*.12+(N()-.5)*.1,.12+N()*.15,wt*.12,1.1+N()*.7,.04,.13,.32,[.8,.72,.6],.06);else if(he==="drip"){let Qe=.2+N()*.3;re(K,.01,Q,me*Qe,.3+N()*.4,wt*Qe,.4,.01,.007,.8,[.55,.42,.3],-5)}else if(lt&&lt.id==="rotary"){let Zt=lt.g.position.x+me*.25,kt=lt.g.position.z+wt*.25;re(Zt,Be+.02,kt,-wt*1.1+me*.4,.35+N()*.5,me*1.1+wt*.4,.5+N()*.3,.022+N()*.018,.012,.95,[.96,.97,1],-3.5)}else re(K+(N()-.5)*.15,Be,Q+(N()-.5)*.15,0,.08,0,.6,.012,.03,.8,[.97,.98,1],0)}}function Re(K){for(let Q=0;Q<Et;Q++){if(Wt[Q]<=0){Y[Q]=0;continue}Wt[Q]-=K,ve[Q*3+1]+=oe[Q]*K,st[Q*3]+=ve[Q*3]*K,st[Q*3+1]+=ve[Q*3+1]*K,st[Q*3+2]+=ve[Q*3+2]*K;let he=1-Wt[Q]/Ye[Q];it[Q]=I[Q]+(S[Q]-I[Q])*he,Y[Q]=ue[Q]*(1-he*he),(Wt[Q]<=0||st[Q*3+1]<Se[Q])&&(Wt[Q]=0,Y[Q]=0,st[Q*3+1]=-5)}for(let Q of["position","aColor","aSize","aAlpha"])Me.attributes[Q].needsUpdate=!0}function xe(){let K=n.clientWidth||innerWidth,Q=n.clientHeight||innerHeight,he=Math.min(devicePixelRatio||1,l.quality===0?1:l.quality===1?1.5:2);e.setPixelRatio(he),e.setSize(K,Q,!1),s.aspect=K/Q,s.updateProjectionMatrix(),ie.uniforms.uScale.value=Q*he/(2*Math.tan(Gr.degToRad(s.fov)/2)),ye()}function ye(){let K=l.rug,Q=K?K.spec.w:2,he=K?K.spec.h:3,Ne=n.clientHeight||innerHeight,Fe=Math.max(.35,1-(l.hud.top+l.hud.bottom)/Ne),Be=Gr.degToRad(s.fov),ct=2*Math.atan(Math.tan(Be/2)*s.aspect);if(l.view==="top"){let Qe=Math.max(he*1.12/(2*Math.tan(Be/2)),Q*1.12/(2*Math.tan(ct/2)));s.position.set(0,Qe,.001),s.up.set(0,0,-1),s.lookAt(0,0,0),dt(Qe);return}if(s.up.set(0,1,0),l.view==="show"){s.position.set(0,2.6,4.6),s.lookAt(0,.3,0);return}let _t=1,me=Math.max(he*Math.sin(_t)*1.1/(2*Math.tan(Be/2)*Fe),Q*1.18/(2*Math.tan(ct/2))),wt=(l.hud.bottom-l.hud.top)/Ne*me*Math.tan(Be/2)*1;s.position.set(0,me*Math.sin(_t),me*Math.cos(_t)+wt),s.lookAt(0,0,wt),dt(me)}function Ve(K){l.view=K,ye()}function dt(K){if(!l.rugMat||!l.rug)return;let Q=e.domElement.height/(2*K*Math.tan(Gr.degToRad(s.fov)/2));l.rugMat.uniforms.uDensity.value=Math.max(60,Math.min(l.rug.mat.pile>1?230:420,Q/2.4))}function pe(K,Q,he){let Ne=(K-6)/12,Fe=Math.max(0,Math.sin(Math.PI*Math.min(1,Math.max(0,Ne)))),Be=K<5.5||K>18.5,ct=Math.max(.12,Fe),_t=(Ne-.5)*2.2;l.sunDir.set(Math.sin(_t)*.8,ct*1.1,.45).normalize();let me=1-Fe;l.sunCol.setRGB(1,.93-me*.25,.8-me*.4).multiplyScalar(Be?.12:(Q==="clear"?1.05:.55)*(.5+Fe*.6));let wt=Q==="dust"?new $e(.85,.66,.42):Q==="rain"?new $e(.5,.55,.62):new $e(.55,.75,.98),Qe=l.envKind==="hall"?new $e(.05,.04,.06):Be?new $e(.04,.06,.14):wt.clone().lerp(new $e(.98,.62,.35),me*.7);if(t.background=Qe,t.fog=Q==="dust"&&l.envKind==="yard"?new Ra(Qe,3,16):null,l.sky.copy(he?new $e(.75,.75,.72):Qe),l.envKind==="hall")l.amb.setRGB(.3,.27,.25),l.sunCol.setRGB(1.1,.95,.75),l.sunDir.set(0,1,.25).normalize(),o.intensity=60,r.intensity=.25,a.intensity=.2,t.environmentIntensity=.45;else{o.intensity=Be||he?25:0;let Zt=Be?.3:he?.62:.42+Fe*.12;l.amb.setRGB(Zt,Zt*(Be?1.02:1),Zt*(Be?1.25:1.05)),he&&!Be&&l.sunCol.multiplyScalar(.55),r.intensity=Be?.35:.95,a.intensity=Be?.25:(Q==="clear"?2.5:1.2)*(he?.5:1)*(.4+Fe*.7),t.environmentIntensity=Be?.15:he?.55:.35}a.color.copy(l.sunCol).multiplyScalar(1/Math.max(.2,Math.max(l.sunCol.r,l.sunCol.g,l.sunCol.b))),a.position.copy(l.sunDir).multiplyScalar(9)}let Xe=new Qa,ft=new Wn(new F(0,1,0),-.03),Le=new F,Dt=new de;function dn(K,Q){let he=n.getBoundingClientRect();return Dt.set((K-he.left)/he.width*2-1,-((Q-he.top)/he.height)*2+1),Xe.setFromCamera(Dt,s),!Xe.ray.intersectPlane(ft,Le)||!l.rug?null:{x:Le.x,z:Le.z,mx:Le.x+l.rug.spec.w/2,my:Le.z+l.rug.spec.h/2}}let Qn=0;function Mo(K=.016){l.time+=K,l.rugMat&&(l.rugMat.uniforms.uTime.value=l.time),l.view==="show"&&(h.rotation.y+=K*.25),Qn-=K,A&&Qn<=0&&(B.needsUpdate=!0,A=!1,Qn=.15),Re(K),e.render(t,s)}function ea(K=256){let Q=l.view,he=u.visible,Ne=l.rugMat.uniforms.uOverlay.value,Fe=e.getSize(new de),Be=e.getPixelRatio(),ct=s.aspect,_t=K,me=Math.round(K*l.rug.spec.h/l.rug.spec.w),wt=l.rugMat.uniforms.uToolA.value.clone();u.visible=!1,se.visible=!1,L.visible=!1,l.rugMat.uniforms.uOverlay.value=0,l.rugMat.uniforms.uToolA.value.set(0,-99,1,0),e.setPixelRatio(1),e.setSize(_t,me,!1),s.aspect=_t/me,s.updateProjectionMatrix();let Qe=l.rug.spec.h*1.02/(2*Math.tan(Gr.degToRad(s.fov)/2));s.position.set(0,Qe,.001),s.up.set(0,0,-1),s.lookAt(0,0,0),e.render(t,s);let Zt="";try{Zt=n.toDataURL("image/webp",.8),Zt.startsWith("data:image/webp")||(Zt=n.toDataURL("image/jpeg",.8))}catch{}return u.visible=he,se.visible=!0,L.visible=l.envKind!=="hall",l.rugMat.uniforms.uOverlay.value=Ne,l.rugMat.uniforms.uToolA.value.copy(wt),e.setPixelRatio(Be),e.setSize(Fe.x,Fe.y,!1),s.aspect=ct,s.updateProjectionMatrix(),l.view=Q,ye(),Zt}let ei=null;function bo(K){if(ei&&(t.remove(ei),ei.material.map.dispose(),ei.material.dispose(),ei.geometry.dispose(),ei=null),!K||!l.rug)return;let Q=new pn(K);Q.colorSpace=Kt;let he=Math.min(.7,l.rug.spec.w*.42);ei=new Rt(new Dn(he,he/2),new qn({map:Q,transparent:!0,opacity:.92,toneMapped:!1})),ei.rotation.x=-Math.PI/2,ei.position.set(l.rug.spec.w/2-he/2-.03,.09,l.rug.spec.h/2-he/4-.03),t.add(ei)}let So=K=>{l.rugMat&&(l.rugMat.uniforms.uOverlay.value=K)},Di=K=>{l.quality=K,e.shadowMap.enabled=K>0,a.shadow.mapSize.set(K===2?2048:1024,K===2?2048:1024),a.shadow.map&&(a.shadow.map.dispose(),a.shadow.map=null),xe()};return g("yard"),pe(10,"clear",!1),Object.assign(l,{setEnv:g,setRug:M,updateMasks:T,setTool:G,emit:ne,addPuddle:O,surfaceAt:y,resize:xe,fit:ye,setView:Ve,setLight:pe,pick:dn,render:Mo,snapshot:ea,setOverlay:So,setQuality:Di,setMark:bo,setToolVariant:V,rugGroup:h,tools:k})}var im={ok:["\u062D\u0633\u0646\u0627\u064B","\u062A\u0645\u0627\u0645","OK"],cancel:["\u0625\u0644\u063A\u0627\u0621","\u062E\u0644\u0651\u064A\u0647\u0627","Cancel"],back:["\u0631\u062C\u0648\u0639","\u0627\u0631\u062C\u0639","Back"],continue:["\u0645\u062A\u0627\u0628\u0639\u0629","\u0648\u0627\u0635\u0644","Continue"],save:["\u062D\u0641\u0638","\u0627\u062D\u0641\u0638","Save"],accept:["\u0642\u0628\u0648\u0644","\u0645\u0648\u0627\u0641\u0642","Accept"],decline:["\u0631\u0641\u0636","\u0645\u0627 \u062F\u0627\u064A\u0631","Decline"],"unit.l":["\u0644\u062A\u0631",null,"L"],"unit.ml":["\u0645\u0644",null,"ml"],"unit.m":["\u0645",null,"m"],"unit.cm":["\u0633\u0645",null,"cm"],"unit.min":["\u062F\u0642\u064A\u0642\u0629",null,"min"],"days.one":["\u064A\u0648\u0645 \u0648\u0627\u062D\u062F",null,"{n} day"],"days.two":["\u064A\u0648\u0645\u0627\u0646","\u064A\u0648\u0645\u064A\u0646","{n} days"],"days.few":["{n} \u0623\u064A\u0627\u0645",null,"{n} days"],"days.many":["{n} \u064A\u0648\u0645\u0627\u064B","{n} \u064A\u0648\u0645","{n} days"],"stains.one":["\u0628\u0642\u0639\u0629 \u0648\u0627\u062D\u062F\u0629",null,"{n} stain"],"stains.two":["\u0628\u0642\u0639\u062A\u0627\u0646","\u0628\u0642\u0639\u062A\u064A\u0646","{n} stains"],"stains.few":["{n} \u0628\u0642\u0639",null,"{n} stains"],"stains.many":["{n} \u0628\u0642\u0639\u0629",null,"{n} stains"],"rugs.one":["\u0633\u062C\u0627\u062F\u0629 \u0648\u0627\u062D\u062F\u0629",null,"{n} rug"],"rugs.two":["\u0633\u062C\u0627\u062F\u062A\u0627\u0646","\u0633\u062C\u0627\u062F\u062A\u064A\u0646","{n} rugs"],"rugs.few":["{n} \u0633\u062C\u0627\u062F\u0627\u062A",null,"{n} rugs"],"rugs.many":["{n} \u0633\u062C\u0627\u062F\u0629",null,"{n} rugs"],"menu.start":["\u0627\u0628\u062F\u0623 \u0627\u0644\u0644\u0639\u0628","\u064A\u0644\u0627 \u0646\u0628\u062F\u0623","Start"],"menu.continue":["\u0645\u062A\u0627\u0628\u0639\u0629","\u0648\u0627\u0635\u0644","Continue"],"menu.new":["\u0644\u0639\u0628\u0629 \u062C\u062F\u064A\u062F\u0629","\u0644\u0639\u0628\u0629 \u062C\u062F\u064A\u062F\u0629","New game"],"menu.newq":["\u0628\u062F\u0621 \u0644\u0639\u0628\u0629 \u062C\u062F\u064A\u062F\u0629\u061F",null,"Start a new game?"],"menu.newwarn":["\u0633\u064A\u064F\u0633\u062A\u0628\u062F\u0644 \u0645\u0644\u0641 \u0627\u0644\u062D\u0641\u0638 \u0627\u0644\u062D\u0627\u0644\u064A. \u0635\u0627\u0644\u0629 \u0627\u0644\u0639\u0631\u0636 \u062A\u0628\u0642\u0649 \u0643\u0645\u0627 \u0647\u064A.",null,"This replaces the current save. Your showroom is kept."],"menu.showroom":["\u0635\u0627\u0644\u0629 \u0627\u0644\u0639\u0631\u0636","\u0635\u0627\u0644\u0629 \u0644\u064E\u0645\u0652\u0639\u0629","Showroom"],"menu.settings":["\u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A",null,"Settings"],"menu.note":["\u0627\u0644\u0623\u0633\u0639\u0627\u0631 \u0642\u064A\u0645 \u0644\u0639\u0628 \u062E\u064A\u0627\u0644\u064A\u0629 \u0628\u0627\u0644\u062C\u0646\u064A\u0647 \u0627\u0644\u0633\u0648\u062F\u0627\u0646\u064A\u060C \u0648\u0627\u0644\u0623\u0648\u0631\u0627\u0642 \u0627\u0644\u0646\u0642\u062F\u064A\u0629 \u0645\u062C\u0633\u0651\u0645\u0627\u062A \u0644\u0639\u0628\u0629.",null,"Prices are fictional game values in SDG; banknotes are game props."],"intro.title":["\u0645\u0646 \u0627\u0644\u062D\u0648\u0634 \u0625\u0644\u0649 \u0627\u0644\u0625\u0645\u0628\u0631\u0627\u0637\u0648\u0631\u064A\u0629",null,"From a courtyard to an empire"],"npc.tayeb":["\u0639\u0645 \u0627\u0644\u0637\u064A\u0628 \u2014 \u0627\u0644\u0623\u0633\u0637\u0649",null,"Uncle Eltayeb \u2014 the master"],"intro.tayeb":["\u064A\u0627 \u0628\u0646\u064A\u060C \u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u062A\u064F\u0641\u0647\u0645 \u0642\u0628\u0644 \u0623\u0646 \u062A\u064F\u063A\u0633\u0644. \u0627\u0646\u0641\u0636 \u063A\u0628\u0627\u0631\u0647\u0627 \u0648\u0647\u064A \u062C\u0627\u0641\u0629\u060C \u062B\u0645 \u0628\u0644\u0651\u0644\u0647\u0627\u060C \u062B\u0645 \u0627\u0644\u0635\u0627\u0628\u0648\u0646 \u0648\u0627\u0644\u0641\u0631\u0643\u060C \u062B\u0645 \u0627\u0634\u0637\u0641 \u0648\u0627\u0633\u062D\u0628 \u0627\u0644\u0645\u0627\u0621.","\u064A\u0627 \u0648\u0644\u062F\u064A\u060C \u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u0628\u062A\u062A\u0641\u0647\u0645 \u0642\u0628\u0644 \u0645\u0627 \u062A\u062A\u063A\u0633\u0644. \u0627\u0646\u0641\u0636 \u063A\u0628\u0627\u0631\u0647\u0627 \u0648\u0647\u064A \u0646\u0627\u0634\u0641\u0629\u060C \u0628\u0639\u062F\u064A\u0646 \u0628\u0644\u0651\u0647\u0627\u060C \u0628\u0639\u062F\u064A\u0646 \u0627\u0644\u0635\u0627\u0628\u0648\u0646 \u0648\u0627\u0644\u0641\u0631\u0643\u060C \u0648\u0628\u0639\u062F\u0647\u0627 \u0627\u0634\u0637\u0641 \u0648\u0627\u0633\u062D\u0628 \u0627\u0644\u0645\u0648\u064A\u0629.","Son, you read a rug before you wash it. Beat the dust out dry, then wet it, soap and scrub, then rinse and pull the water out."],"intro.body":["\u062A\u0628\u062F\u0623 \u0628\u0639\u064F\u062F\u0651\u0629 \u064A\u062F\u0648\u064A\u0629 \u0648\u0632\u064A\u0627\u0631\u0627\u062A \u0645\u0646\u0632\u0644\u064A\u0629. \u0627\u0642\u0628\u0644 \u0627\u0644\u0637\u0644\u0628\u0627\u062A\u060C \u0627\u0641\u062D\u0635 \u0627\u0644\u0633\u062C\u0627\u062F\u0629\u060C \u0627\u062A\u0641\u0642 \u0639\u0644\u0649 \u0627\u0644\u0633\u0639\u0631\u060C \u0648\u0627\u063A\u0633\u0644 \u0628\u0625\u062A\u0642\u0627\u0646. \u0627\u062F\u0651\u062E\u0631 \u0644\u0627\u0633\u062A\u0626\u062C\u0627\u0631 \u0645\u062D\u0644\u060C \u062B\u0645 \u0627\u0634\u062A\u0631\u0650 \u0627\u0644\u0645\u0639\u062F\u0627\u062A \u0648\u0627\u0628\u0646\u0650 \u0635\u0627\u0644\u0629 \u0639\u0631\u0636\u0643.",null,"You start with a hand kit and home visits. Take bookings, inspect the rug, agree a price and clean with care. Save up to rent a shop, then buy machines and build your showroom."],"intro.go":["\u0647\u064A\u0627 \u0628\u0646\u0627","\u064A\u0644\u0627","Let's go"],"set.ui":["\u0644\u063A\u0629 \u0627\u0644\u0648\u0627\u062C\u0647\u0629",null,"Interface language"],"set.dlg":["\u0644\u063A\u0629 \u0627\u0644\u062D\u0648\u0627\u0631",null,"Dialogue language"],"set.sub":["\u062A\u0631\u062C\u0645\u0629 \u0633\u0641\u0644\u064A\u0629 \u0644\u0644\u062D\u0648\u0627\u0631",null,"Dialogue subtitles"],"set.digits":["\u0627\u0644\u0623\u0631\u0642\u0627\u0645",null,"Digits"],"set.sound":["\u0627\u0644\u0635\u0648\u062A",null,"Sound"],"set.quality":["\u062C\u0648\u062F\u0629 \u0627\u0644\u0631\u0633\u0648\u0645",null,"Graphics quality"],"set.on":["\u0645\u0641\u0639\u0651\u0644",null,"On"],"set.off":["\u0628\u062F\u0648\u0646",null,"Off"],"set.privacy":["\u0633\u064A\u0627\u0633\u0629 \u0627\u0644\u062E\u0635\u0648\u0635\u064A\u0629",null,"Privacy policy"],"set.q0":["\u062E\u0641\u064A\u0641\u0629",null,"Low"],"set.q1":["\u0645\u062A\u0648\u0633\u0637\u0629",null,"Medium"],"set.q2":["\u0639\u0627\u0644\u064A\u0629",null,"High"],"set.sample":["\u0645\u062B\u0627\u0644 \u0639\u0644\u0649 \u0627\u0644\u062D\u0648\u0627\u0631:",null,"Dialogue sample:"],"hub.day":["\u0627\u0644\u064A\u0648\u0645",null,"Day"],"hub.endday":["\u0625\u0646\u0647\u0627\u0621 \u0627\u0644\u064A\u0648\u0645","\u0646\u0642\u0641\u0644 \u0627\u0644\u064A\u0648\u0645","End the day"],"hub.endq":["\u062A\u064F\u062F\u0641\u0639 \u0627\u0644\u0623\u062C\u0648\u0631 \u0648\u064A\u0628\u062F\u0623 \u064A\u0648\u0645 \u062C\u062F\u064A\u062F \u0628\u0637\u0644\u0628\u0627\u062A \u062C\u062F\u064A\u062F\u0629.",null,"Wages are paid and a new day starts with new bookings."],"hub.sleep":["\u0625\u0644\u0649 \u0627\u0644\u063A\u062F","\u0644\u064A \u0628\u0643\u0631\u0629","Next day"],"hub.sp":["{n} \u0646\u0642\u0637\u0629 \u0645\u0647\u0627\u0631\u0629",null,"{n} skill point(s)"],"tab.orders":["\u0627\u0644\u0637\u0644\u0628\u0627\u062A",null,"Bookings"],"tab.shop":["\u0627\u0644\u0645\u062A\u062C\u0631","\u0627\u0644\u062F\u0643\u0627\u0646","Store"],"tab.market":["\u0633\u0648\u0642 \u0627\u0644\u0633\u062C\u0627\u062F",null,"Rug market"],"tab.business":["\u0627\u0644\u0645\u062D\u0644",null,"Business"],"orders.title":["\u0637\u0644\u0628\u0627\u062A \u0627\u0644\u064A\u0648\u0645",null,"Today's bookings"],"orders.none":["\u0644\u0627 \u062A\u0648\u062C\u062F \u0637\u0644\u0628\u0627\u062A \u0627\u0644\u0622\u0646. \u0623\u0646\u0647\u0650 \u0627\u0644\u064A\u0648\u0645 \u0644\u062A\u0635\u0644 \u0637\u0644\u0628\u0627\u062A \u062C\u062F\u064A\u062F\u0629.",null,"No bookings right now. End the day for new ones."],"orders.offer":["\u0627\u0644\u0633\u0639\u0631 \u0627\u0644\u0645\u0639\u062A\u0627\u062F",null,"Usual price"],"orders.offers":["\u0645\u0634\u062A\u0631\u0648\u0646 \u0641\u064A \u0627\u0644\u0645\u062D\u0644",null,"Buyers in the shop"],"job.rush":["\u0645\u0633\u062A\u0639\u062C\u0644",null,"Rush"],"job.size":["\u0627\u0644\u0645\u0642\u0627\u0633",null,"Size"],"job.material":["\u0627\u0644\u062E\u0627\u0645\u0629",null,"Fibre"],"job.stains":["\u0627\u0644\u0628\u0642\u0639",null,"Stains"],"job.nostains":["\u0644\u0627 \u0628\u0642\u0639 \u0638\u0627\u0647\u0631\u0629",null,"None visible"],"job.dye":["\u062B\u0628\u0627\u062A \u0627\u0644\u0644\u0648\u0646",null,"Colourfastness"],"job.stable":["\u062B\u0627\u0628\u062A",null,"Stable"],"job.unstable":["\u063A\u064A\u0631 \u062B\u0627\u0628\u062A!",null,"Unstable!"],"job.unstablewarn":["\u0627\u0644\u0635\u0628\u063A\u0629 \u063A\u064A\u0631 \u062B\u0627\u0628\u062A\u0629: \u0645\u0627\u0621 \u0628\u0627\u0631\u062F \u0641\u0642\u0637\u060C \u0645\u0646\u0638\u0641 \u0645\u062A\u0639\u0627\u062F\u0644\u060C \u0648\u0634\u0637\u0641 \u0648\u0633\u062D\u0628 \u0633\u0631\u064A\u0639\u0627\u0646.",null,"Unstable dye: cold water only, neutral detergent, rinse and extract quickly."],"job.deadline":["\u0645\u0647\u0644\u0629 \u0627\u0644\u062A\u0633\u0644\u064A\u0645",null,"Deadline"],"job.hours":["{n} \u0633\u0627\u0639\u0629",null,"{n} h"],"job.travel":["\u0627\u0644\u0645\u0634\u0648\u0627\u0631",null,"Travel"],"job.test":["\u0627\u062E\u062A\u0628\u0627\u0631 \u062B\u0628\u0627\u062A \u0627\u0644\u0644\u0648\u0646 (\u0631\u0628\u0639 \u0633\u0627\u0639\u0629)",null,"Spot-test the dye (15 min)"],"job.quote":["\u0639\u0631\u0636 \u0627\u0644\u0633\u0639\u0631",null,"Your quote"],"job.fair":["\u0627\u0644\u0645\u0639\u062A\u0627\u062F: {n}",null,"Usual: {n}"],"job.budget":["\u0623\u0642\u0635\u0649 \u0645\u064A\u0632\u0627\u0646\u064A\u0629 \u0644\u0644\u0632\u0628\u0648\u0646: {n}",null,"Customer's ceiling: {n}"],"job.offer":["\u0627\u0639\u0631\u0636 \u0627\u0644\u0633\u0639\u0631",null,"Make offer"],"job.toolate":["\u0627\u0644\u0648\u0642\u062A \u062A\u0623\u062E\u0631\u060C \u0623\u0646\u0647\u0650 \u0627\u0644\u064A\u0648\u0645 \u0648\u0627\u0628\u062F\u0623 \u063A\u062F\u0627\u064B.",null,"It is too late today. End the day and start tomorrow."],"job.takecounter":["\u0627\u0642\u0628\u0644 {n}",null,"Take {n}"],"job.firm":["\u0623\u0635\u0631\u0651 \u0639\u0644\u0649 {n}",null,"Hold at {n}"],"hud.cleanliness":["\u0646\u0633\u0628\u0629 \u0627\u0644\u0646\u0638\u0627\u0641\u0629","\u0627\u0644\u0646\u0636\u0627\u0641\u0629","Cleanliness"],"hud.time":["\u0627\u0644\u0648\u0642\u062A",null,"Time"],"hud.water":["\u0627\u0633\u062A\u0647\u0644\u0627\u0643 \u0627\u0644\u0645\u0627\u0621","\u0627\u0644\u0645\u0648\u064A\u0629","Water"],"hud.help":["\u062E\u0637\u0648\u0627\u062A \u0627\u0644\u063A\u0633\u064A\u0644",null,"Washing steps"],"hud.dirtview":["\u062E\u0631\u064A\u0637\u0629 \u0627\u0644\u0623\u0648\u0633\u0627\u062E",null,"Dirt map"],"hud.wetview":["\u062E\u0631\u064A\u0637\u0629 \u0627\u0644\u0631\u0637\u0648\u0628\u0629",null,"Moisture map"],"hud.soapview":["\u0628\u0642\u0627\u064A\u0627 \u0627\u0644\u0645\u0646\u0638\u0641",null,"Detergent residue"],"hud.camera":["\u0627\u0644\u0643\u0627\u0645\u064A\u0631\u0627",null,"Camera"],"hud.coach":["\u0646\u0635\u0627\u0626\u062D \u0627\u0644\u0623\u0633\u0637\u0649",null,"Master tips"],"opt.pressure":["\u0627\u0644\u0636\u063A\u0637",null,"Pressure"],"opt.light":["\u062E\u0641\u064A\u0641",null,"Light"],"opt.medium":["\u0645\u062A\u0648\u0633\u0637",null,"Medium"],"opt.hard":["\u0642\u0648\u064A",null,"Hard"],"opt.speed":["\u0627\u0644\u0633\u0631\u0639\u0629",null,"Speed"],"opt.slow":["\u0647\u0627\u062F\u0626\u0629",null,"Low"],"opt.fast":["\u0639\u0627\u0644\u064A\u0629",null,"High"],"opt.heat":["\u062D\u0631\u0627\u0631\u0629 \u0627\u0644\u0645\u062D\u0631\u0643",null,"Motor heat"],"opt.temp":["\u062D\u0631\u0627\u0631\u0629 \u0627\u0644\u0645\u0627\u0621","\u062D\u0631\u0627\u0631\u0629 \u0627\u0644\u0645\u0648\u064A\u0629","Water"],"opt.cold":["\u0628\u0627\u0631\u062F",null,"Cold"],"opt.warm":["\u062F\u0627\u0641\u0626",null,"Warm"],"opt.hot":["\u062D\u0627\u0631",null,"Hot"],"hint.squeegee":["\u0627\u062F\u0641\u0639 \u0627\u0644\u0645\u0633\u0651\u0627\u062D\u0629 \u0641\u064A \u062E\u0637\u0648\u0637 \u0645\u062A\u0648\u0627\u0632\u064A\u0629 \u062D\u062A\u0649 \u062A\u062E\u0631\u062C \u0627\u0644\u0645\u0627\u0621 \u0627\u0644\u0645\u062A\u0633\u062E \u0645\u0646 \u062D\u0627\u0641\u0629 \u0627\u0644\u0633\u062C\u0627\u062F\u0629.","\u0627\u062F\u0641\u0631 \u0627\u0644\u0645\u0633\u0651\u0627\u062D\u0629 \u0644\u062D\u062F\u064A \u0645\u0627 \u0627\u0644\u0645\u0648\u064A\u0629 \u0627\u0644\u0648\u0633\u062E\u0627\u0646\u0629 \u062A\u0637\u0644\u0639 \u0628\u0631\u0651\u0647 \u0627\u0644\u0633\u062C\u0627\u062F\u0629.","Push the squeegee in parallel lines until the dirty water runs off the edge."],"hint.dry":["\u0627\u0633\u062D\u0628 \u0639\u0644\u0649 \u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u0648\u0647\u064A \u062C\u0627\u0641\u0629 \u0644\u0625\u062E\u0631\u0627\u062C \u0627\u0644\u063A\u0628\u0627\u0631.",null,"Drag over the dry rug to lift loose dust."],"hint.groom":["\u0645\u0634\u0651\u0637 \u0627\u0644\u0648\u0628\u0631 \u0643\u0644\u0647 \u0641\u064A \u0627\u062A\u062C\u0627\u0647 \u0648\u0627\u062D\u062F \u0644\u0644\u0651\u0645\u0633\u0629 \u0627\u0644\u0623\u062E\u064A\u0631\u0629.",null,"Comb the whole pile one way for the finish."],"tool.locked":["{name}: \u062A\u064F\u0634\u062A\u0631\u0649 \u0645\u0646 \u0627\u0644\u0645\u062A\u062C\u0631.",null,"{name}: buy it in the store."],"slot.dry":["\u0646\u0641\u0636",null,"Dust"],"slot.spray":["\u0645\u0627\u0621","\u0645\u0648\u064A\u0629","Water"],"slot.chem":["\u0645\u0646\u0638\u0641",null,"Detergent"],"slot.brush":["\u0641\u0631\u0634\u0627\u0629",null,"Brush"],"slot.rotary":["\u0627\u0644\u0645\u0627\u0643\u064A\u0646\u0629","\u0627\u0644\u0645\u0643\u0646\u0629","Rotary"],"slot.extract":["\u0633\u062D\u0628",null,"Extract"],"slot.groom":["\u062A\u0645\u0634\u064A\u0637",null,"Groom"],"tool.beater":["\u0645\u0646\u0641\u0636\u0629",null,"Beater"],"tool.vacuum":["\u0645\u0643\u0646\u0633\u0629",null,"Vacuum"],"tool.bucket":["\u062C\u0631\u062F\u0644",null,"Bucket"],"tool.hose":["\u062E\u0631\u0637\u0648\u0645",null,"Hose"],"tool.washer":["\u0636\u063A\u0637 \u0639\u0627\u0644\u064D",null,"Jet washer"],"tool.chem":["\u0628\u062E\u0651\u0627\u062E",null,"Sprayer"],"tool.brush":["\u0641\u0631\u0634\u0627\u0629 \u064A\u062F",null,"Hand brush"],"tool.softbrush":["\u0641\u0631\u0634\u0627\u0629 \u0646\u0627\u0639\u0645\u0629",null,"Soft brush"],"tool.rotary":["\u0645\u0627\u0643\u064A\u0646\u0629 \u062F\u0648\u0651\u0627\u0631\u0629","\u0627\u0644\u0645\u0643\u0646\u0629","Rotary"],"tool.squeegee":["\u0645\u0633\u0651\u0627\u062D\u0629",null,"Squeegee"],"tool.wetvac":["\u0634\u0641\u0651\u0627\u0637 \u0645\u0627\u0621","\u0634\u0641\u0651\u0627\u0637 \u0645\u0648\u064A\u0629","Wet vac"],"tool.comb":["\u0645\u0634\u0637 \u0648\u0628\u0631",null,"Pile comb"],"toold.vacuum":["\u062A\u0633\u062D\u0628 \u0627\u0644\u063A\u0628\u0627\u0631 \u0623\u0633\u0631\u0639 \u0628\u062B\u0644\u0627\u062B \u0645\u0631\u0627\u062A \u0645\u0646 \u0627\u0644\u0645\u0646\u0641\u0636\u0629.",null,"Lifts dry soil about three times faster than the beater."],"toold.hose":["\u0645\u0627\u0621 \u0623\u063A\u0632\u0631 \u0648\u0645\u0633\u0627\u062D\u0629 \u0631\u0634 \u0623\u0648\u0633\u0639.",null,"More flow and a wider spray."],"toold.washer":["\u064A\u062E\u0644\u0639 \u0627\u0644\u0623\u0648\u0633\u0627\u062E \u0628\u0642\u0648\u0629 \u0627\u0644\u0645\u0627\u0621 \u0648\u064A\u0633\u062A\u0647\u0644\u0643 \u0645\u0627\u0621 \u0623\u0642\u0644\u060C \u0644\u0643\u0646\u0647 \u0642\u0627\u0633\u064D \u0639\u0644\u0649 \u0627\u0644\u0635\u0648\u0641 \u0648\u0627\u0644\u064A\u062F\u0648\u064A.",null,"Knocks soil loose with less water, but is harsh on wool and handwoven rugs."],"toold.softbrush":["\u0634\u0639\u064A\u0631\u0627\u062A \u0646\u0627\u0639\u0645\u0629 \u0644\u0644\u0635\u0648\u0641 \u0648\u0627\u0644\u0633\u062C\u0627\u062F \u0627\u0644\u064A\u062F\u0648\u064A \u062F\u0648\u0646 \u0625\u062C\u0647\u0627\u062F \u0627\u0644\u0623\u0644\u064A\u0627\u0641.",null,"Soft bristles for wool and handwoven rugs without stressing fibres."],"toold.rotary":["\u0641\u0631\u0634\u0627\u0629 \u062F\u0648\u0651\u0627\u0631\u0629 \u0639\u0631\u064A\u0636\u0629 \u062A\u0635\u0644 \u0644\u0644\u0623\u0648\u0633\u0627\u062E \u0627\u0644\u0639\u0645\u064A\u0642\u0629. \u062A\u062D\u062A\u0627\u062C \u0643\u0647\u0631\u0628\u0627\u0621 \u0648\u062A\u0633\u062E\u0646 \u0645\u0639 \u0627\u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0627\u0644\u0645\u062A\u0648\u0627\u0635\u0644.",null,"Wide rotary brush that reaches deep soil. Needs power and heats up in continuous use."],"toold.wetvac":["\u064A\u0633\u062D\u0628 \u0627\u0644\u0645\u0627\u0621 \u062D\u062A\u0649 \u064A\u0643\u0627\u062F \u0627\u0644\u0648\u0628\u0631 \u064A\u062C\u0641\u060C \u0641\u064A\u0642\u0635\u0631 \u0627\u0644\u062A\u062C\u0641\u064A\u0641 \u0648\u064A\u0645\u0646\u0639 \u0639\u0648\u062F\u0629 \u0627\u0644\u0628\u0642\u0639.",null,"Pulls water out until the pile is nearly dry: faster drying, no wick-back."],"chem.shampoo":["\u0634\u0627\u0645\u0628\u0648 \u0645\u062A\u0639\u0627\u062F\u0644",null,"Neutral shampoo"],"chem.alkaline":["\u0645\u0632\u064A\u0644 \u062F\u0647\u0648\u0646 \u0642\u0644\u0648\u064A",null,"Alkaline degreaser"],"chem.enzyme":["\u0645\u0646\u0638\u0641 \u0625\u0646\u0632\u064A\u0645\u064A",null,"Enzyme cleaner"],"chem.solvent":["\u0645\u0630\u064A\u0628 \u0628\u0642\u0639",null,"Solvent spotter"],"chem.oxy":["\u0645\u0624\u0643\u0633\u062F \u0644\u0637\u064A\u0641",null,"Oxygen booster"],"chem.acid":["\u0634\u0637\u0641 \u062D\u0645\u0636\u064A",null,"Acid rinse"],"chemd.shampoo":["\u0622\u0645\u0646 \u0644\u0643\u0644 \u0627\u0644\u062E\u0627\u0645\u0627\u062A. \u062C\u064A\u062F \u0644\u0644\u0623\u0648\u0633\u0627\u062E \u0627\u0644\u0639\u0627\u0645\u0629 \u0648\u0636\u0639\u064A\u0641 \u0639\u0644\u0649 \u0627\u0644\u0628\u0642\u0639.",null,"Safe on every fibre. Good on general soil, weak on stains."],"chemd.alkaline":["\u0642\u0648\u064A \u0639\u0644\u0649 \u0627\u0644\u062F\u0647\u0648\u0646 \u0648\u0627\u0644\u0637\u064A\u0646. \u064A\u0636\u0631 \u0627\u0644\u0635\u0648\u0641 \u0648\u0627\u0644\u064A\u062F\u0648\u064A \u0648\u064A\u062D\u0631\u0651\u0643 \u0627\u0644\u0623\u0644\u0648\u0627\u0646.",null,"Strong on grease and mud. Damages wool and handwoven rugs and moves dye."],"chemd.enzyme":["\u0644\u0628\u0642\u0639 \u0627\u0644\u062D\u0644\u064A\u0628 \u0648\u0627\u0644\u0637\u0639\u0627\u0645. \u064A\u062D\u062A\u0627\u062C \u0648\u0642\u062A \u0645\u0643\u0648\u062B \u0642\u0628\u0644 \u0627\u0644\u0641\u0631\u0643.",null,"For milk and food stains. Needs dwell time before scrubbing."],"chemd.solvent":["\u0644\u0644\u062D\u0628\u0631 \u0648\u0627\u0644\u062F\u0647\u0648\u0646. \u0628\u0644\u0627 \u0631\u063A\u0648\u0629.",null,"For ink and grease. No foam."],"chemd.oxy":["\u0644\u0644\u0634\u0627\u064A \u0648\u0627\u0644\u0639\u0635\u064A\u0631 \u0648\u0627\u0644\u062D\u0646\u0651\u0629. \u062E\u0637\u0631 \u0639\u0644\u0649 \u0627\u0644\u0635\u0628\u063A\u0627\u062A \u063A\u064A\u0631 \u0627\u0644\u062B\u0627\u0628\u062A\u0629.",null,"For tea, juice and henna. Risky on unstable dyes."],"chemd.acid":["\u0634\u0637\u0641 \u0623\u062E\u064A\u0631 \u064A\u0639\u064A\u062F \u062A\u0648\u0627\u0632\u0646 \u0627\u0644\u0623\u0644\u064A\u0627\u0641 \u0648\u064A\u062B\u0628\u0651\u062A \u0627\u0644\u0644\u0648\u0646.",null,"Final rinse that rebalances fibres and settles dye."],"safety.title":["\u062A\u0646\u0628\u064A\u0647 \u0633\u0644\u0627\u0645\u0629",null,"Safety notice"],"safety.mix":["\u0644\u0627 \u062A\u0636\u0639 \xAB{a}\xBB \u0641\u0648\u0642 \xAB{b}\xBB. \u0627\u0634\u0637\u0641 \u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u0648\u0627\u0633\u062D\u0628 \u0627\u0644\u0645\u0627\u0621 \u0623\u0648\u0644\u0627\u064B.",null,"Never put \u201C{a}\u201D on top of \u201C{b}\u201D. Rinse and extract the rug first."],"help.title":["\u062E\u0637\u0648\u0627\u062A \u0627\u0644\u063A\u0633\u064A\u0644",null,"Washing steps"],"help.s1":["\u0627\u0646\u0641\u0636 \u0627\u0644\u063A\u0628\u0627\u0631 \u0648\u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u062C\u0627\u0641\u0629. \u0627\u0644\u063A\u0628\u0627\u0631 \u0627\u0644\u0645\u0628\u0644\u0648\u0644 \u064A\u0635\u064A\u0631 \u0637\u064A\u0646\u0627\u064B.",null,"Remove dust while the rug is dry. Wet dust turns to mud."],"help.s2":["\u0628\u0644\u0651\u0644 \u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u0628\u0627\u0644\u0645\u0627\u0621. \u0627\u0644\u0641\u0631\u0643 \u0639\u0644\u0649 \u0627\u0644\u062C\u0627\u0641 \u064A\u0624\u0630\u064A \u0627\u0644\u0623\u0644\u064A\u0627\u0641.",null,"Wet the rug. Scrubbing dry fibres damages them."],"help.s3":["\u0636\u0639 \u0627\u0644\u0645\u0646\u0638\u0641 \u0627\u0644\u0645\u0646\u0627\u0633\u0628 \u0644\u0644\u062E\u0627\u0645\u0629 \u0648\u0627\u0644\u0628\u0642\u0639\u0629 \u0648\u0627\u062A\u0631\u0643\u0647 \u064A\u0645\u0643\u062B \u062B\u0648\u0627\u0646\u064A\u064E.",null,"Apply chemistry that suits the fibre and stain, and let it dwell."],"help.s4":["\u0627\u0641\u0631\u0643 \u0628\u062A\u063A\u0637\u064A\u0629 \u0645\u062A\u062F\u0627\u062E\u0644\u0629 \u062A\u0634\u0645\u0644 \u0627\u0644\u0623\u0637\u0631\u0627\u0641. \u0627\u0644\u0636\u063A\u0637 \u0627\u0644\u0642\u0648\u064A \u0644\u0644\u0635\u0646\u0627\u0639\u064A \u0641\u0642\u0637.",null,"Scrub in overlapping passes including the edges. Hard pressure is for synthetics only."],"help.s5":["\u0627\u0634\u0637\u0641 \u0628\u0627\u0644\u0645\u0627\u0621 \u0644\u062A\u062E\u0641\u064A\u0641 \u0627\u0644\u0631\u063A\u0648\u0629 \u0648\u0627\u0644\u0645\u0627\u0621 \u0627\u0644\u0645\u062A\u0633\u062E.",null,"Rinse to dilute foam and dirty water."],"help.s6":["\u0627\u0633\u062D\u0628 \u0627\u0644\u0645\u0627\u0621 \u0628\u0627\u0644\u0645\u0633\u0651\u0627\u062D\u0629 \u0623\u0648 \u0627\u0644\u0634\u0641\u0651\u0627\u0637 \u062D\u062A\u0649 \u064A\u062E\u0641 \u0627\u0644\u0628\u0644\u0644.",null,"Pull the water out with the squeegee or wet vac."],"help.s7":["\u0645\u0634\u0651\u0637 \u0627\u0644\u0648\u0628\u0631 \u0641\u064A \u0627\u062A\u062C\u0627\u0647 \u0648\u0627\u062D\u062F\u060C \u062B\u0645 \u0627\u0636\u063A\u0637 \u2713 \u0648\u0627\u062E\u062A\u0631 \u0637\u0631\u064A\u0642\u0629 \u0627\u0644\u062A\u062C\u0641\u064A\u0641.",null,"Comb the pile one way, then press \u2713 and choose how to dry."],"help.note":["\u0627\u0644\u0633\u0631\u0639\u0629 \u0644\u0627 \u062A\u0632\u064A\u062F \u0627\u0644\u062A\u0646\u0638\u064A\u0641: \u0627\u0644\u0623\u062B\u0631 \u0628\u062D\u0633\u0628 \u0627\u0644\u0648\u0642\u062A \u062A\u062D\u062A \u0627\u0644\u0623\u062F\u0627\u0629.",null,"Moving faster does not clean more: the effect depends on time under the tool."],"coach.dust":["\u0627\u0646\u0641\u0636 \u0627\u0644\u063A\u0628\u0627\u0631 \u0623\u0648\u0644\u0627\u064B \u0648\u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u062C\u0627\u0641\u0629.","\u0627\u0646\u0641\u0636 \u0627\u0644\u063A\u0628\u0627\u0631 \u0623\u0648\u0644 \u0648\u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u0646\u0627\u0634\u0641\u0629.","Beat the dust out first, while it is dry."],"coach.wet":["\u0628\u0644\u0651\u0644\u0647\u0627 \u0628\u0627\u0644\u0645\u0627\u0621 \u0642\u0628\u0644 \u0623\u064A \u0641\u0631\u0643.","\u0628\u0644\u0651\u0647\u0627 \u0628\u0627\u0644\u0645\u0648\u064A\u0629 \u0642\u0628\u0644 \u0623\u064A \u0641\u0631\u0643.","Wet it before any scrubbing."],"coach.soap":["\u0636\u0639 \u0627\u0644\u0645\u0646\u0638\u0641 \u0639\u0644\u0649 \u0627\u0644\u0623\u0648\u0633\u0627\u062E.","\u062E\u062A \u0627\u0644\u0645\u0646\u0638\u0641 \u0639\u0644\u0649 \u0627\u0644\u0648\u0633\u062E.","Put detergent on the soil."],"coach.spot":["\u0639\u0627\u0644\u062C \u0627\u0644\u0628\u0642\u0639 \u0628\u0627\u0644\u0645\u0627\u062F\u0629 \u0627\u0644\u0645\u0646\u0627\u0633\u0628\u0629 \u0648\u062F\u0639\u0647\u0627 \u062A\u0645\u0643\u062B.","\u0639\u0627\u0644\u062C \u0627\u0644\u0628\u0642\u0639 \u0628\u0627\u0644\u0645\u0627\u062F\u0629 \u0627\u0644\u0635\u0627\u062D \u0648\u062E\u0644\u0651\u064A\u0647\u0627 \u062A\u0642\u0639\u062F \u0634\u0648\u064A\u0629.","Treat the stains with the right product and let it dwell."],"coach.scrub":["\u0627\u0641\u0631\u0643 \u0628\u062A\u062F\u0627\u062E\u0644 \u0648\u0644\u0627 \u062A\u0646\u0633\u064E \u0627\u0644\u0623\u0637\u0631\u0627\u0641.","\u0627\u0641\u0631\u0643 \u0648\u0645\u0627 \u062A\u0646\u0633\u0649 \u0627\u0644\u0623\u0637\u0631\u0627\u0641.","Scrub with overlap and do not miss the edges."],"coach.rinse":["\u0627\u0634\u0637\u0641 \u062B\u0645 \u0627\u0633\u062D\u0628 \u0627\u0644\u0645\u0627\u0621 \u0627\u0644\u0645\u062A\u0633\u062E.","\u0627\u0634\u0637\u0641 \u0648\u0628\u0639\u062F\u064A\u0646 \u0627\u0633\u062D\u0628 \u0627\u0644\u0645\u0648\u064A\u0629 \u0627\u0644\u0648\u0633\u062E\u0627\u0646\u0629.","Rinse, then pull the dirty water out."],"coach.extract":["\u0645\u0627 \u0632\u0627\u0644\u062A \u0645\u0628\u0644\u0644\u0629\u060C \u0627\u0633\u062D\u0628 \u0627\u0644\u0645\u0627\u0621.","\u0644\u0633\u0647 \u0645\u0628\u0644\u0648\u0644\u0629\u060C \u0627\u0633\u062D\u0628 \u0627\u0644\u0645\u0648\u064A\u0629.","Still too wet: extract."],"coach.groom":["\u0645\u0634\u0651\u0637 \u0627\u0644\u0648\u0628\u0631 \u0641\u064A \u0627\u062A\u062C\u0627\u0647 \u0648\u0627\u062D\u062F.","\u0645\u0634\u0651\u0637 \u0627\u0644\u0648\u0628\u0631 \u0641\u064A \u0627\u062A\u062C\u0627\u0647 \u0648\u0627\u062D\u062F.","Comb the pile one way."],"coach.done":["\u0645\u0645\u062A\u0627\u0632. \u0627\u0636\u063A\u0637 \u2713 \u0644\u0644\u062A\u062C\u0641\u064A\u0641.","\u0633\u0645\u062D. \u0627\u0636\u063A\u0637 \u2713 \u0644\u0644\u062A\u0646\u0634\u064A\u0641.","Well done. Press \u2713 to dry."],"warn.nopower":["\u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0621 \u0645\u0642\u0637\u0648\u0639\u0629: \u0627\u0644\u0623\u062F\u0648\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u0645\u062A\u0648\u0642\u0641\u0629 \u0627\u0644\u064A\u0648\u0645 (\u0627\u0644\u0645\u0648\u0644\u0651\u062F \u064A\u062D\u0644\u0651\u0647\u0627).",null,"Power cut: electric tools are off today (a generator solves this)."],"warn.nowater":["\u0627\u0644\u0645\u0627\u0621 \u0645\u0642\u0637\u0648\u0639: \u0644\u062F\u064A\u0643 {n} \u0644\u062A\u0631\u0627\u064B \u0645\u062E\u0632\u0651\u0646\u0627\u064B \u0641\u0642\u0637 (\u0627\u0644\u062E\u0632\u0627\u0646 \u064A\u062D\u0644\u0651\u0647\u0627).","\u0627\u0644\u0645\u0648\u064A\u0629 \u0642\u0627\u0637\u0639\u0629: \u0639\u0646\u062F\u0643 {n} \u0644\u062A\u0631 \u0628\u0633.","Water cut: only {n} L of stored water (a tank solves this)."],"warn.haboob":["\u0647\u0628\u0648\u0628 \u0627\u0644\u064A\u0648\u0645: \u0627\u0644\u062A\u062C\u0641\u064A\u0641 \u0641\u064A \u0627\u0644\u062E\u0627\u0631\u062C \u0633\u064A\u062C\u0644\u0628 \u063A\u0628\u0627\u0631\u0627\u064B \u0639\u0644\u0649 \u0627\u0644\u0633\u062C\u0627\u062F\u0629.",null,"Dust storm today: drying outdoors will put dust back on the rug."],"warn.heatset":["\u0627\u0644\u0645\u0627\u0621 \u0627\u0644\u062D\u0627\u0631 \u064A\u062B\u0628\u0651\u062A \u0628\u0642\u0639 \u0627\u0644\u062D\u0644\u064A\u0628 \u0648\u0627\u0644\u062D\u0646\u0651\u0629!",null,"Hot water sets protein and henna stains!"],"warn.shrink":["\u0627\u0644\u0645\u0627\u0621 \u0627\u0644\u062D\u0627\u0631 \u0642\u062F \u064A\u0643\u0645\u0651\u0634 \u0647\u0630\u0647 \u0627\u0644\u062E\u0627\u0645\u0629.",null,"Hot water can shrink this fibre."],"warn.overheat":["\u0627\u0644\u0645\u062D\u0631\u0643 \u0633\u062E\u0646 \u0648\u062A\u0648\u0642\u0641. \u062F\u0639\u0647 \u064A\u0628\u0631\u062F.","\u0627\u0644\u0645\u0643\u0646\u0629 \u0633\u062E\u0646\u062A \u0648\u0648\u0642\u0641\u062A. \u062E\u0644\u0651\u064A\u0647\u0627 \u062A\u0628\u0631\u062F.","The motor overheated and cut out. Let it cool."],"warn.heat":["\u0627\u0644\u0645\u062D\u0631\u0643 \u064A\u0633\u062E\u0646\u060C \u0623\u0631\u0650\u062D\u0647 \u0642\u0644\u064A\u0644\u0627\u064B.",null,"The motor is getting hot. Give it a rest."],"warn.nostock":["\u0646\u0641\u062F \xAB{name}\xBB. \u0627\u0634\u062A\u0631\u0650 \u0645\u0646 \u0627\u0644\u0645\u062A\u062C\u0631.",null,"\u201C{name}\u201D has run out. Buy more in the store."],"warn.mix":["\u0644\u0627 \u062A\u062E\u0644\u0637 \u0647\u0630\u0647 \u0627\u0644\u0645\u0627\u062F\u0629 \u0645\u0639 \u0645\u0627 \u0639\u0644\u0649 \u0627\u0644\u0633\u062C\u0627\u062F\u0629. \u0627\u0634\u0637\u0641 \u0623\u0648\u0644\u0627\u064B.",null,"Do not mix this with what is on the rug. Rinse first."],"warn.dry":["\u062A\u0641\u0631\u0643 \u0639\u0644\u0649 \u0627\u0644\u062C\u0627\u0641: \u0628\u0644\u0651\u0644 \u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u0623\u0648\u0644\u0627\u064B.","\u0628\u062A\u0641\u0631\u0643 \u0639\u0644\u0649 \u0627\u0644\u0646\u0627\u0634\u0641: \u0628\u0644\u0651\u0647\u0627 \u0623\u0648\u0644.","You are scrubbing dry fibres: wet the rug first."],"warn.stress":["\u0627\u0644\u0623\u0644\u064A\u0627\u0641 \u062A\u062A\u0623\u0630\u0649: \u062E\u0641\u0641 \u0627\u0644\u0636\u063A\u0637 \u0623\u0648 \u0627\u0633\u062A\u0639\u0645\u0644 \u0623\u062F\u0627\u0629 \u0623\u0646\u0639\u0645.",null,"Fibres are being damaged: ease the pressure or use a softer tool."],"warn.bleed":["\u0627\u0644\u0623\u0644\u0648\u0627\u0646 \u062A\u0633\u064A\u0644! \u0627\u0634\u0637\u0641 \u0628\u0645\u0627\u0621 \u0628\u0627\u0631\u062F \u0648\u0627\u0633\u062D\u0628 \u0627\u0644\u0645\u0627\u0621 \u0641\u0648\u0631\u0627\u064B.","\u0627\u0644\u0623\u0644\u0648\u0627\u0646 \u0628\u062A\u0633\u064A\u0644! \u0627\u0634\u0637\u0641 \u0628\u0645\u0648\u064A\u0629 \u0628\u0627\u0631\u062F\u0629 \u0648\u0627\u0633\u062D\u0628 \u0633\u0631\u064A\u0639.","Dye is bleeding! Rinse cold and extract right away."],"warn.overwet":["\u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u0645\u0634\u0628\u0639\u0629 \u0628\u0627\u0644\u0645\u0627\u0621: \u0627\u0644\u062A\u062C\u0641\u064A\u0641 \u0633\u064A\u0637\u0648\u0644 \u0648\u0627\u0644\u0623\u0648\u0633\u0627\u062E \u0627\u0644\u0639\u0645\u064A\u0642\u0629 \u0633\u062A\u0635\u0639\u062F.",null,"The rug is flooded: drying will take long and deep soil will wick up."],"warn.chem":["\u0645\u0646\u0638\u0641 \u0632\u0627\u0626\u062F: \u0633\u064A\u0635\u0639\u0628 \u0634\u0637\u0641\u0647 \u0648\u064A\u062A\u0631\u0643 \u0628\u0642\u0627\u064A\u0627.",null,"Too much detergent: it will be hard to rinse and will leave residue."],"warn.mud":["\u0628\u0644\u0651\u0644\u062A \u0627\u0644\u063A\u0628\u0627\u0631 \u0641\u0635\u0627\u0631 \u0637\u064A\u0646\u0627\u064B. \u0627\u0646\u0641\u0636 \u0627\u0644\u062C\u0627\u0641 \u0623\u0648\u0644\u0627\u064B \u0641\u064A \u0627\u0644\u0645\u0631\u0629 \u0627\u0644\u0642\u0627\u062F\u0645\u0629.",null,"You wetted loose dust and made mud. Dust dry first next time."],"finish.title":["\u062C\u0627\u0647\u0632\u0629 \u0644\u0644\u062A\u062C\u0641\u064A\u0641\u061F",null,"Ready to dry?"],"finish.clean":["\u0627\u0644\u0646\u0638\u0627\u0641\u0629",null,"Cleanliness"],"finish.wet":["\u0627\u0644\u0631\u0637\u0648\u0628\u0629 \u0627\u0644\u0628\u0627\u0642\u064A\u0629",null,"Moisture left"],"finish.residue":["\u0628\u0642\u0627\u064A\u0627 \u0645\u0646\u0638\u0641 \u0648\u0645\u0627\u0621 \u0645\u062A\u0633\u062E",null,"Residue and dirty water"],"finish.edges":["\u0627\u0644\u0623\u0637\u0631\u0627\u0641",null,"Edges"],"finish.pick":["\u0627\u062E\u062A\u0631 \u0637\u0631\u064A\u0642\u0629 \u0627\u0644\u062A\u062C\u0641\u064A\u0641:",null,"Choose how to dry it:"],"finish.back":["\u0623\u0643\u0645\u0644 \u0627\u0644\u063A\u0633\u064A\u0644",null,"Keep cleaning"],"lvl.good":["\u062C\u064A\u062F",null,"Good"],"lvl.mid":["\u0645\u0642\u0628\u0648\u0644",null,"Fair"],"lvl.bad":["\u0633\u064A\u0626",null,"Poor"],"dry.sun":["\u0641\u064A \u0627\u0644\u0634\u0645\u0633",null,"In the sun"],"dry.shade":["\u0641\u064A \u0627\u0644\u0638\u0644",null,"In the shade"],"dry.fans":["\u0628\u0627\u0644\u0645\u0631\u0627\u0648\u062D",null,"With fans"],"dry.rack":["\u0639\u0644\u0649 \u062D\u0627\u0645\u0644 \u0627\u0644\u062A\u062C\u0641\u064A\u0641",null,"On the drying rack"],"dryd.sun":["\u0627\u0644\u0623\u0633\u0631\u0639\u060C \u0648\u0642\u062F \u062A\u0628\u0647\u062A \u0627\u0644\u0635\u0628\u063A\u0627\u062A \u0627\u0644\u0636\u0639\u064A\u0641\u0629.",null,"Fastest; weak dyes may fade."],"dryd.shade":["\u0622\u0645\u0646 \u0648\u0628\u0637\u064A\u0621.",null,"Safe and slow."],"dryd.fans":["\u0633\u0631\u064A\u0639 \u0648\u0622\u0645\u0646\u060C \u064A\u0633\u062A\u0647\u0644\u0643 \u0643\u0647\u0631\u0628\u0627\u0621.",null,"Fast and safe; uses power."],"dryd.rack":["\u0627\u0644\u0647\u0648\u0627\u0621 \u064A\u0645\u0631 \u0645\u0646 \u0627\u0644\u062C\u0647\u062A\u064A\u0646.",null,"Air reaches both sides."],"dry.forecast":["\u0646\u062D\u0648 {n} \u0633\u0627\u0639\u0629",null,"About {n} h"],"dry.late":["\u0633\u064A\u062A\u062C\u0627\u0648\u0632 \u0645\u0647\u0644\u0629 \u0627\u0644\u0632\u0628\u0648\u0646",null,"Misses the customer's deadline"],"dry.running":["\u0627\u0644\u062A\u062C\u0641\u064A\u0641\u2026","\u0627\u0644\u062A\u0646\u0634\u064A\u0641\u2026","Drying\u2026"],"band.5":["\u062A\u062D\u0641\u0629",null,"Masterpiece"],"band.4":["\u0645\u0645\u062A\u0627\u0632",null,"Excellent"],"band.3":["\u062C\u064A\u062F",null,"Good"],"band.2":["\u064A\u062D\u062A\u0627\u062C \u062A\u062D\u0633\u064A\u0646\u0627\u064B",null,"Needs improvement"],"band.1":["\u0641\u0634\u0644",null,"Failed"],"sc.clean":["\u0646\u062A\u064A\u062C\u0629 \u0627\u0644\u062A\u0646\u0638\u064A\u0641",null,"Cleaning result"],"sc.safety":["\u0633\u0644\u0627\u0645\u0629 \u0627\u0644\u062E\u0627\u0645\u0629",null,"Material safety"],"sc.coverage":["\u0627\u0644\u062A\u063A\u0637\u064A\u0629 \u0648\u0627\u0644\u062A\u062C\u0627\u0646\u0633",null,"Coverage"],"sc.moisture":["\u0627\u0644\u0631\u0637\u0648\u0628\u0629 \u0648\u0627\u0644\u0633\u062D\u0628",null,"Moisture control"],"sc.time":["\u0627\u0644\u0648\u0642\u062A",null,"Time"],"sc.instr":["\u0637\u0644\u0628\u0627\u062A \u0627\u0644\u0632\u0628\u0648\u0646",null,"Instructions"],"sc.site":["\u0646\u0638\u0627\u0641\u0629 \u0645\u0648\u0642\u0639 \u0627\u0644\u0639\u0645\u0644",null,"Work-area care"],"why.wick":["\u0628\u0642\u064A \u0645\u0627\u0621 \u0643\u062B\u064A\u0631 \u0641\u0635\u0639\u062F\u062A \u0627\u0644\u0623\u0648\u0633\u0627\u062E \u0627\u0644\u0639\u0645\u064A\u0642\u0629 \u0625\u0644\u0649 \u0627\u0644\u0633\u0637\u062D \u0623\u062B\u0646\u0627\u0621 \u0627\u0644\u062A\u062C\u0641\u064A\u0641.",null,"Too much water was left, so deep soil wicked up to the surface while drying."],"why.redeposit":["\u0645\u0627\u0621 \u0645\u062A\u0633\u062E \u0644\u0645 \u064A\u064F\u0633\u062D\u0628 \u0641\u062C\u0641\u0651 \u062F\u0627\u062E\u0644 \u0627\u0644\u0648\u0628\u0631.",null,"Dirty water was not extracted and dried back into the pile."],"why.residue":["\u0628\u0642\u0627\u064A\u0627 \u0645\u0646\u0638\u0641 \u0641\u064A \u0627\u0644\u0623\u0644\u064A\u0627\u0641: \u062A\u062C\u0630\u0628 \u0627\u0644\u0623\u0648\u0633\u0627\u062E \u0644\u0627\u062D\u0642\u0627\u064B.",null,"Detergent residue in the fibres: it will attract soil later."],"why.bleed":["\u0633\u0627\u0644\u062A \u0627\u0644\u0623\u0644\u0648\u0627\u0646 \u0628\u0633\u0628\u0628 \u0645\u0627\u062F\u0629 \u0642\u0648\u064A\u0629 \u0623\u0648 \u0645\u0627\u0621 \u062D\u0627\u0631 \u0623\u0648 \u0628\u0644\u0644 \u0637\u0648\u064A\u0644.",null,"Dye ran because of strong chemistry, hot water or long wetting."],"why.stress":["\u062A\u0636\u0631\u0631\u062A \u0627\u0644\u0623\u0644\u064A\u0627\u0641 \u0645\u0646 \u0636\u063A\u0637 \u0623\u0648 \u0623\u062F\u0627\u0629 \u0623\u0642\u0633\u0649 \u0645\u0645\u0627 \u062A\u062A\u062D\u0645\u0644\u0647 \u0627\u0644\u062E\u0627\u0645\u0629.",null,"Fibres were damaged by more pressure or a harsher tool than the material tolerates."],"why.shrink":["\u0627\u0646\u0643\u0645\u0634\u062A \u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u0628\u0633\u0628\u0628 \u0627\u0644\u0645\u0627\u0621 \u0627\u0644\u062D\u0627\u0631.",null,"The rug shrank because of hot water."],"why.fade":["\u0628\u0647\u062A\u062A \u0627\u0644\u0623\u0644\u0648\u0627\u0646 \u0645\u0646 \u0634\u0645\u0633 \u0637\u0648\u064A\u0644\u0629 \u0639\u0644\u0649 \u0635\u0628\u063A\u0629 \u0636\u0639\u064A\u0641\u0629.",null,"Colours faded from long sun on a weak dye."],"why.late":["\u062A\u0623\u062E\u0631 \u0627\u0644\u062A\u0633\u0644\u064A\u0645 \u0639\u0646 \u0645\u0647\u0644\u0629 \u0627\u0644\u0632\u0628\u0648\u0646.",null,"Delivery missed the customer's deadline."],"why.haboob":["\u0627\u0644\u0647\u0628\u0648\u0628 \u0623\u0639\u0627\u062F \u0627\u0644\u063A\u0628\u0627\u0631 \u0639\u0644\u0649 \u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u0648\u0647\u064A \u062A\u062C\u0641 \u0641\u064A \u0627\u0644\u062E\u0627\u0631\u062C.",null,"The dust storm put dust back on the rug as it dried outside."],"why.stains":["\u0628\u0642\u0639 \u0644\u0645 \u062A\u064F\u0639\u0627\u0644\u062C \u0628\u0627\u0644\u0645\u0627\u062F\u0629 \u0627\u0644\u0645\u0646\u0627\u0633\u0628\u0629.",null,"Stains were not treated with the right product."],"result.collect":["\u0627\u0633\u062A\u0644\u0645 \u0627\u0644\u0645\u0628\u0644\u063A","\u0627\u0633\u062A\u0644\u0645 \u0627\u0644\u0642\u0631\u0648\u0634","Collect payment"],"result.own":["\u0633\u062C\u0627\u062F\u062A\u0643 \u062C\u0627\u0647\u0632\u0629 \u0644\u0644\u0639\u0631\u0636 \u0623\u0648 \u0627\u0644\u0628\u064A\u0639.",null,"Your rug is ready to display or sell."],"result.level":["\u0627\u0631\u062A\u0642\u064A\u062A \u0625\u0644\u0649 \u0627\u0644\u0645\u0633\u062A\u0648\u0649 {n} \u0648\u0643\u0633\u0628\u062A \u0646\u0642\u0637\u0629 \u0645\u0647\u0627\u0631\u0629.",null,"Level {n}: you earned a skill point."],"result.gallery":["\u0623\u064F\u0636\u064A\u0641\u062A \u0625\u0644\u0649 \u0635\u0627\u0644\u0629 \u0627\u0644\u0639\u0631\u0636.",null,"Added to your showroom."],"pay.title":["\u0627\u0644\u062F\u0641\u0639",null,"Payment"],"pay.due":["\u0627\u0644\u0645\u0637\u0644\u0648\u0628",null,"Amount due"],"pay.tip":["\u064A\u0634\u0645\u0644 \u0625\u0643\u0631\u0627\u0645\u064A\u0629 {n}",null,"Includes a {n} tip"],"pay.handed":["\u0627\u0644\u0632\u0628\u0648\u0646 \u0633\u0644\u0651\u0645\u0643 {n}","\u0627\u0644\u0632\u0628\u0648\u0646 \u0623\u062F\u0651\u0627\u0643 {n}","The customer hands you {n}"],"pay.given":["\u0623\u0639\u0637\u064A\u062A\u064E {n}",null,"You gave {n}"],"pay.drawer":["\u0627\u0636\u063A\u0637 \u0627\u0644\u0623\u0648\u0631\u0627\u0642 \u0645\u0646 \u0627\u0644\u062F\u0631\u062C \u0644\u0625\u0631\u062C\u0627\u0639 \u0627\u0644\u0628\u0627\u0642\u064A:",null,"Tap notes from the drawer to give change:"],"pay.auto":["\u0639\u062F\u0651 \u062A\u0644\u0642\u0627\u0626\u064A",null,"Auto count"],"pay.confirm":["\u0633\u0644\u0651\u0645 \u0627\u0644\u0628\u0627\u0642\u064A","\u0633\u0644\u0651\u0645 \u0627\u0644\u0628\u0627\u0642\u064A","Hand over change"],"pay.take":["\u0627\u0633\u062A\u0644\u0645",null,"Take it"],"pay.over":["\u0623\u0639\u0637\u064A\u062A {n} \u0632\u064A\u0627\u062F\u0629!",null,"You gave {n} too much!"],"cash.change":["\u0627\u0644\u0645\u0628\u0644\u063A \u0627\u0644\u0645\u062A\u0628\u0642\u064A","\u0627\u0644\u0628\u0627\u0642\u064A","Change"],"rc.no":["\u0631\u0642\u0645 \u0627\u0644\u0639\u0645\u0644\u064A\u0629",null,"Job no."],"rc.service":["\u0627\u0644\u062E\u062F\u0645\u0629",null,"Service"],"rc.wash":["\u063A\u0633\u064A\u0644 \u0633\u062C\u0627\u062F\u0629 \u2014 {size}",null,"Rug wash \u2014 {size}"],"rc.date":["\u0627\u0644\u062A\u0627\u0631\u064A\u062E",null,"Date"],"rc.total":["\u0627\u0644\u0625\u062C\u0645\u0627\u0644\u064A",null,"Total"],"rc.tip":["\u0625\u0643\u0631\u0627\u0645\u064A\u0629",null,"Tip"],"rc.paid":["\u0627\u0644\u0645\u062F\u0641\u0648\u0639",null,"Paid"],"rc.claim":["\u062A\u0639\u0648\u064A\u0636 \u062A\u0644\u0641",null,"Damage compensation"],"rc.thanks":["\u0633\u062C\u0627\u062F \u0646\u0638\u064A\u0641\u2026 \u0648\u0628\u064A\u062A \u0623\u062C\u0645\u0644",null,"Clean rugs. Fresh homes."],"claim.note":["\u062F\u0641\u0639\u062A\u064E \u062A\u0639\u0648\u064A\u0636\u0627\u064B \u0639\u0646 \u062A\u0644\u0641 \u0627\u0644\u0633\u062C\u0627\u062F\u0629: {n}",null,"You paid compensation for the damaged rug: {n}"],"dlg.ask":["\u064A\u0627 \u0623\u062E\u064A\u060C \u0623\u0631\u064A\u062F \u063A\u0633\u0644 \u0647\u0630\u0647 \u0627\u0644\u0633\u062C\u0627\u062F\u0629\u060C \u0643\u0645 \u0627\u0644\u0633\u0639\u0631\u061F","\u064A\u0627 \u0632\u0648\u0644\u060C \u062F\u0627\u064A\u0631 \u0623\u063A\u0633\u0644 \u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u062F\u064A\u060C \u0628\u064A \u0643\u0645\u061F","Hey, I want this rug washed. How much?"],"dlg.rush":["\u0623\u0631\u062C\u0648\u0643 \u0623\u0646\u0647\u0650\u0647\u0627 \u0642\u0628\u0644 \u0627\u0644\u0645\u063A\u0631\u0628\u060C \u0639\u0646\u062F\u0646\u0627 \u0636\u064A\u0648\u0641.","\u0639\u0644\u064A\u0643 \u0627\u0644\u0644\u0647 \u062E\u0644\u0651\u0635\u0647\u0627 \u0642\u0628\u0644 \u0627\u0644\u0645\u063A\u0631\u0628\u060C \u0639\u0646\u062F\u0646\u0627 \u0636\u064A\u0648\u0641.","Please finish it before sunset, we have guests coming."],"dlg.delicate":["\u0647\u0630\u0647 \u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u063A\u0627\u0644\u064A\u0629 \u0639\u0644\u064A\u0651\u060C \u0627\u0631\u0641\u0642 \u0628\u0647\u0627.","\u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u062F\u064A \u063A\u0627\u0644\u064A\u0629 \u0639\u0644\u064A\u0651 \u0634\u062F\u064A\u062F\u060C \u0623\u0631\u0641\u0642 \u0628\u064A\u0647\u0627.","This rug is dear to me. Be gentle with it."],"dlg.counter":["\u0623\u0646\u0642\u0635 \u0627\u0644\u0633\u0639\u0631 \u0642\u0644\u064A\u0644\u0627\u064B\u060C \u0625\u0646\u0647\u0627 \u063A\u0627\u0644\u064A\u0629 \u062C\u062F\u0627\u064B! \u0623\u062F\u0641\u0639 {n}.","\u0632\u064A\u062F \u0644\u064A \u0634\u0648\u064A\u0629\u060C \u062F\u064A \u063A\u0627\u0644\u064A\u0629 \u0634\u062F\u064A\u062F! \u0628\u062F\u0641\u0639 {n}.","Come on, knock a bit off \u2014 that's too much! I'll pay {n}."],"dlg.fine":["\u062D\u0633\u0646\u0627\u064B\u060C \u0627\u062A\u0641\u0642\u0646\u0627.","\u062E\u0644\u0627\u0635\u060C \u0627\u062A\u0641\u0642\u0646\u0627.","All right, deal."],"dlg.leave":["\u0648\u0627\u0644\u0644\u0647 \u0644\u0627 \u064A\u0635\u062D\u060C \u0633\u0623\u0628\u062D\u062B \u0639\u0646 \u063A\u064A\u0631\u0643.","\u0648\u0627\u0644\u0644\u0647 \u0645\u0627 \u0628\u062A\u062C\u064A\u060C \u0628\u0634\u0648\u0641 \u0644\u064A \u0632\u0648\u0644 \u062A\u0627\u0646\u064A.","I swear that won't do. I'll find someone else."],"dlg.happy":["\u0631\u0627\u0626\u0639\u0629 \u062C\u062F\u0627\u064B! \u0643\u0623\u0646\u0647\u0627 \u062C\u062F\u064A\u062F\u0629\u060C \u0628\u0627\u0631\u0643 \u0627\u0644\u0644\u0647 \u0641\u064A\u0643.","\u0633\u0645\u062D\u0629 \u0634\u062F\u064A\u062F! \u0643\u0623\u0646\u0647\u0627 \u062C\u062F\u064A\u062F\u0629\u060C \u0627\u0644\u0644\u0647 \u064A\u062F\u064A\u0643 \u0627\u0644\u0639\u0627\u0641\u064A\u0629.","Beautiful! Like brand new \u2014 bless you."],"dlg.ok":["\u0639\u0645\u0644 \u062C\u064A\u062F\u060C \u0634\u0643\u0631\u0627\u064B \u0644\u0643.","\u0634\u063A\u0644 \u0643\u0648\u064A\u0633\u060C \u062A\u0633\u0644\u0645.","Good work, thank you."],"dlg.unhappy":["\u0645\u0627 \u0632\u0627\u0644\u062A \u0641\u064A \u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u0628\u0642\u0639\u060C \u0644\u0646 \u0623\u062F\u0641\u0639 \u0627\u0644\u0645\u0628\u0644\u063A \u0643\u0627\u0645\u0644\u0627\u064B.","\u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u0644\u0633\u0647 \u0641\u064A\u0647\u0627 \u0628\u0642\u0639\u060C \u0645\u0627 \u062D \u0623\u062F\u0641\u0639 \u0643\u0627\u0645\u0644.","There are still stains on it. I'm not paying full price."],"dlg.angry":["\u0647\u0630\u0627 \u0644\u064A\u0633 \u063A\u0633\u064A\u0644\u0627\u064B! \u0644\u0646 \u0623\u062F\u0641\u0639 \u0625\u0644\u0627 \u0627\u0644\u0642\u0644\u064A\u0644.","\u062F\u0627 \u0645\u0627 \u063A\u0633\u064A\u0644! \u0645\u0627 \u0628\u062F\u0641\u0639 \u0625\u0644\u0627 \u0634\u0648\u064A\u0629.","You call this washed? You get a fraction."],"dlg.damaged":["\u0644\u0642\u062F \u0623\u062A\u0644\u0641\u062A \u0633\u062C\u0627\u062F\u062A\u064A! \u0623\u0631\u064A\u062F \u062A\u0639\u0648\u064A\u0636\u0627\u064B.","\u062E\u0631\u0651\u0628\u062A \u0644\u064A \u0633\u062C\u0627\u062F\u062A\u064A! \u062F\u0627\u064A\u0631 \u062A\u0639\u0648\u064A\u0636.","You ruined my rug! I want compensation."],"dlg.pay":["\u062A\u0641\u0636\u0644 \u062D\u0633\u0627\u0628\u0643.","\u0647\u0627\u0643 \u0642\u0631\u0648\u0634\u0643.","Here is your money."],"dlg.tip":["\u062A\u0633\u062A\u0627\u0647\u0644\u060C \u0648\u0647\u0630\u0647 \u0632\u064A\u0627\u062F\u0629 \u0645\u0646\u064A.","\u062A\u0633\u062A\u0627\u0647\u0644\u060C \u0648\u062F\u064A \u0632\u064A\u0627\u062F\u0629 \u0645\u0646\u064A.","You earned it \u2014 and a little extra from me."],"dlg.shortchange":["\u0627\u0644\u0628\u0627\u0642\u064A \u0646\u0627\u0642\u0635 \u064A\u0627 \u0623\u062E\u064A.","\u0627\u0644\u0628\u0627\u0642\u064A \u0646\u0627\u0642\u0635 \u064A\u0627 \u0632\u0648\u0644.","That change is short, my friend."],"dlg.buy":["\u0623\u0639\u062C\u0628\u062A\u0646\u064A \u0647\u0630\u0647 \u0627\u0644\u0633\u062C\u0627\u062F\u0629\u060C \u0622\u062E\u0630\u0647\u0627 \u0628\u0640 {n}.","\u0639\u062C\u0628\u062A\u0646\u064A \u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u062F\u064A\u060C \u0628\u0634\u064A\u0644\u0647\u0627 \u0628\u0640 {n}.","I like this rug. I'll take it for {n}."],"dlg.buyhaggle":["\u062C\u0645\u064A\u0644\u0629\u060C \u0644\u0643\u0646 \u0623\u062F\u0641\u0639 {n} \u0641\u0642\u0637.","\u0633\u0645\u062D\u0629\u060C \u0644\u0643\u0646 \u0628\u062F\u0641\u0639 {n} \u0628\u0633.","Lovely, but {n} is my offer."],"shop.supplies":["\u0627\u0644\u0645\u0648\u0627\u062F",null,"Supplies"],"shop.tools":["\u0627\u0644\u0623\u062F\u0648\u0627\u062A",null,"Tools"],"shop.gear":["\u0627\u0644\u062A\u062C\u0647\u064A\u0632\u0627\u062A",null,"Equipment"],"shop.stock":["\u0627\u0644\u0645\u062E\u0632\u0648\u0646 {n} \u0645\u0644",null,"{n} ml in stock"],"shop.owned":["\u062A\u0645\u0644\u0643\u0647","\u0639\u0646\u062F\u0643","Owned"],"shop.nocash":["\u0627\u0644\u0645\u0628\u0644\u063A \u0644\u0627 \u064A\u0643\u0641\u064A.","\u0627\u0644\u0642\u0631\u0648\u0634 \u0645\u0627 \u0628\u062A\u0643\u0641\u064A.","Not enough cash."],"shop.needlevel":["\u0627\u0644\u0645\u0633\u062A\u0648\u0649 {n}",null,"Level {n}"],"shop.needskill":["\u0645\u0647\u0627\u0631\u0629 \u0627\u0644\u0634\u0637\u0641 \u0627\u0644\u062D\u0645\u0636\u064A",null,"Acid-rinse skill"],"shop.service":["\u0635\u064A\u0627\u0646\u0629 \u0627\u0644\u0645\u0627\u0643\u064A\u0646\u0629",null,"Machine service"],"shop.serviced":["\u0627\u0644\u0645\u0627\u0643\u064A\u0646\u0629 \u0627\u0644\u0645\u0647\u0645\u0644\u0629 \u062A\u0636\u0639\u0641 \u0642\u0648\u062A\u0647\u0627.",null,"A neglected machine loses power."],"gear.meter":["\u0645\u0642\u064A\u0627\u0633 \u0631\u0637\u0648\u0628\u0629",null,"Moisture meter"],"gear.fans":["\u0645\u0631\u0627\u0648\u062D \u062A\u062C\u0641\u064A\u0641",null,"Drying fans"],"gear.trolley":["\u0639\u0631\u0628\u0629 \u064A\u062F",null,"Hand trolley"],"gear.tuktuk":["\u0631\u0643\u0634\u0629 \u0628\u0636\u0627\u0639\u0629",null,"Cargo tuk-tuk"],"gear.generator":["\u0645\u0648\u0644\u0651\u062F \u0643\u0647\u0631\u0628\u0627\u0621",null,"Generator"],"gear.tank":["\u062E\u0632\u0627\u0646 \u0645\u0627\u0621","\u062E\u0632\u0627\u0646 \u0645\u0648\u064A\u0629","Water tank"],"gear.loupe":["\u0639\u062F\u0633\u0629 \u0645\u0643\u0628\u0651\u0631\u0629",null,"Loupe"],"geard.meter":["\u064A\u0641\u062A\u062D \u062E\u0631\u064A\u0637\u062A\u064A \u0627\u0644\u0631\u0637\u0648\u0628\u0629 \u0648\u0628\u0642\u0627\u064A\u0627 \u0627\u0644\u0645\u0646\u0638\u0641 \u0623\u062B\u0646\u0627\u0621 \u0627\u0644\u063A\u0633\u064A\u0644.",null,"Unlocks moisture and residue views while cleaning."],"geard.fans":["\u062A\u062C\u0641\u064A\u0641 \u0633\u0631\u064A\u0639 \u0648\u0622\u0645\u0646 \u0641\u064A \u0623\u064A \u0637\u0642\u0633.",null,"Fast, safe drying in any weather."],"geard.trolley":["\u064A\u0642\u0635\u0651\u0631 \u0645\u0634\u0648\u0627\u0631 \u0627\u0644\u0632\u064A\u0627\u0631\u0627\u062A \u0627\u0644\u0645\u0646\u0632\u0644\u064A\u0629.",null,"Shortens home-visit trips."],"geard.tuktuk":["\u0645\u0634\u0627\u0648\u064A\u0631 \u0623\u0633\u0631\u0639 \u0628\u0643\u062B\u064A\u0631 \u0648\u0627\u0633\u062A\u0644\u0627\u0645 \u0645\u0646 \u0627\u0644\u0632\u0628\u0627\u0626\u0646. \u062A\u062F\u0641\u0639 \u0648\u0642\u0648\u062F\u0627\u064B \u0644\u0643\u0644 \u0645\u0634\u0648\u0627\u0631.",null,"Much faster trips and customer pickup. You pay fuel per trip."],"geard.generator":["\u062A\u0639\u0645\u0644 \u0623\u062F\u0648\u0627\u062A\u0643 \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u0639\u0646\u062F \u0627\u0646\u0642\u0637\u0627\u0639 \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0621.",null,"Electric tools keep working during power cuts."],"geard.tank":["\u0645\u0627\u0621 \u0643\u0627\u0641\u064D \u0639\u0646\u062F \u0627\u0646\u0642\u0637\u0627\u0639 \u0627\u0644\u0645\u0627\u0621.",null,"Enough water during water cuts."],"geard.loupe":["\u062A\u0639\u0631\u0641 \u0627\u0644\u062E\u0627\u0645\u0629 \u0628\u062F\u0642\u0629 \u0639\u0646\u062F \u0627\u0644\u0641\u062D\u0635.",null,"Identifies the exact fibre on inspection."],"market.locked":["\u0633\u0648\u0642 \u0627\u0644\u0633\u062C\u0627\u062F \u064A\u062D\u062A\u0627\u062C \u0645\u062D\u0644\u0627\u064B",null,"The rug market needs premises"],"market.lockedd":["\u0627\u0633\u062A\u0623\u062C\u0631 \u0643\u0634\u0643\u0627\u064B \u0623\u0648 \u0648\u0631\u0634\u0629 \u0644\u062A\u062E\u0632\u064A\u0646 \u0627\u0644\u0633\u062C\u0627\u062F \u0627\u0644\u0645\u0633\u062A\u0639\u0645\u0644 \u0648\u063A\u0633\u0644\u0647 \u0648\u0628\u064A\u0639\u0647.",null,"Rent a stall or workshop to store, clean and sell used rugs."],"market.buy":["\u0633\u062C\u0627\u062F \u0645\u0633\u062A\u0639\u0645\u0644 \u0644\u0644\u0628\u064A\u0639 \u0627\u0644\u064A\u0648\u0645",null,"Used rugs on offer today"],"market.none":["\u0644\u0627 \u0639\u0631\u0648\u0636 \u0627\u0644\u064A\u0648\u0645.",null,"Nothing on offer today."],"market.value":["\u0642\u064A\u0645\u062A\u0647\u0627 \u0646\u0638\u064A\u0641\u0629 \u0646\u062D\u0648 {n}",null,"Worth about {n} when clean"],"market.mine":["\u0633\u062C\u0627\u062F\u064A",null,"My rugs"],"market.empty":["\u0644\u0627 \u062A\u0645\u0644\u0643 \u0633\u062C\u0627\u062F\u0627\u064B \u0628\u0639\u062F.",null,"You own no rugs yet."],"market.clean":["\u0627\u063A\u0633\u0644\u0647\u0627",null,"Clean it"],"market.unlist":["\u0627\u0633\u062D\u0628 \u0627\u0644\u0639\u0631\u0636",null,"Unlist"],"market.listed":["\u0645\u0639\u0631\u0648\u0636\u0629 \u0628\u0640 {n}",null,"Listed at {n}"],"market.suggest":["\u0627\u0644\u0633\u0639\u0631 \u0627\u0644\u0645\u0642\u062A\u0631\u062D {n}",null,"Suggested {n}"],"market.dirty":["\u0645\u062A\u0633\u062E\u0629 \u2022 \u0627\u0634\u062A\u0631\u064A\u062A\u0647\u0627 \u0628\u0640 {n}",null,"Dirty \u2022 bought for {n}"],"biz.rank":["\u0627\u0644\u0631\u062A\u0628\u0629",null,"Rank"],"biz.level":["\u0627\u0644\u0645\u0633\u062A\u0648\u0649 \u0648\u0627\u0644\u062E\u0628\u0631\u0629",null,"Level / XP"],"biz.brand":["\u0627\u0644\u0627\u0633\u0645 \u0648\u0627\u0644\u0634\u0639\u0627\u0631",null,"Name and logo"],"biz.premises":["\u0627\u0644\u0645\u0642\u0631",null,"Premises"],"biz.rent":["\u0625\u064A\u062C\u0627\u0631 {r} \u0643\u0644 {n} \u0623\u064A\u0627\u0645 \u2022 \u0639\u0631\u0628\u0648\u0646 {d}",null,"Rent {r} every {n} days \u2022 deposit {d}"],"biz.here":["\u0645\u0642\u0631\u0643 \u0627\u0644\u062D\u0627\u0644\u064A",null,"Current"],"biz.due":["\u0627\u0644\u0625\u064A\u062C\u0627\u0631 \u0628\u0639\u062F {n} \u064A\u0648\u0645",null,"rent due in {n} d"],"biz.needrep":["\u0633\u0645\u0639\u0629 {n}",null,"Reputation {n}"],"biz.staff":["\u0627\u0644\u0639\u0645\u0627\u0644",null,"Staff"],"biz.finance":["\u0627\u0644\u062A\u0645\u0648\u064A\u0644",null,"Finance"],"biz.skills":["\u0627\u0644\u0645\u0647\u0627\u0631\u0627\u062A",null,"Skills"],"biz.nosp":["\u0644\u0627 \u062A\u0643\u0641\u064A \u0646\u0642\u0627\u0637 \u0627\u0644\u0645\u0647\u0627\u0631\u0629.",null,"Not enough skill points."],"biz.ach":["\u0627\u0644\u0625\u0646\u062C\u0627\u0632\u0627\u062A",null,"Achievements"],"biz.ledger":["\u062F\u0641\u062A\u0631 \u0627\u0644\u062D\u0633\u0627\u0628\u0627\u062A",null,"Ledger"],"prem.home":["\u0632\u064A\u0627\u0631\u0627\u062A \u0645\u0646\u0632\u0644\u064A\u0629",null,"Home visits"],"prem.stall":["\u0643\u0634\u0643 \u0641\u064A \u0627\u0644\u0633\u0648\u0642",null,"Market stall"],"prem.workshop":["\u0648\u0631\u0634\u0629 \u063A\u0633\u064A\u0644",null,"Wash workshop"],"prem.centre":["\u0645\u0631\u0643\u0632 \u0627\u0644\u0639\u0646\u0627\u064A\u0629 \u0628\u0627\u0644\u0633\u062C\u0627\u062F",null,"Rug-care centre"],"premd.home":["\u062A\u063A\u0633\u0644 \u0641\u064A \u062D\u0648\u0634 \u0627\u0644\u0632\u0628\u0648\u0646. \u0637\u0644\u0628\u0627\u0646 \u0641\u064A \u0627\u0644\u064A\u0648\u0645.",null,"You work in the customer's courtyard. Two bookings a day."],"premd.stall":["\u0645\u0643\u0627\u0646 \u0645\u0633\u0642\u0648\u0641 \u0648\u062A\u062E\u0632\u064A\u0646\u060C \u0648\u064A\u0641\u062A\u062D \u0633\u0648\u0642 \u0627\u0644\u0633\u062C\u0627\u062F. \u062B\u0644\u0627\u062B\u0629 \u0637\u0644\u0628\u0627\u062A.",null,"Covered space with storage; opens the rug market. Three bookings."],"premd.workshop":["\u062D\u0648\u0636 \u063A\u0633\u064A\u0644 \u0648\u062D\u0648\u0627\u0645\u0644 \u062A\u062C\u0641\u064A\u0641 \u0648\u0639\u0645\u0627\u0644. \u0623\u0631\u0628\u0639\u0629 \u0637\u0644\u0628\u0627\u062A.",null,"Wash bay, drying racks and staff. Four bookings."],"premd.centre":["\u0635\u0627\u0644\u0629 \u0639\u0631\u0636 \u062A\u062C\u0630\u0628 \u0645\u0634\u062A\u0631\u064A\u0646 \u0623\u0643\u062B\u0631. \u062E\u0645\u0633\u0629 \u0637\u0644\u0628\u0627\u062A.",null,"A showroom that draws more buyers. Five bookings."],"staff.helper":["\u0635\u0628\u064A \u0645\u0633\u0627\u0639\u062F",null,"Apprentice"],"staff.cleaner":["\u063A\u0633\u0651\u0627\u0644 \u0645\u062A\u0645\u0631\u0633",null,"Trained cleaner"],"staffd.helper":["\u064A\u0646\u062C\u0632 \u0637\u0644\u0628\u0627\u064B \u0635\u063A\u064A\u0631\u0627\u064B \u0643\u0644 \u064A\u0648\u0645 \u0648\u064A\u062A\u0639\u0644\u0645 \u0645\u0639 \u0627\u0644\u0648\u0642\u062A. \u0627\u0644\u0623\u062C\u0631 {w} \u064A\u0648\u0645\u064A\u0627\u064B.",null,"Does one small job a day and learns over time. Wage {w} a day."],"staffd.cleaner":["\u064A\u0646\u062C\u0632 \u0637\u0644\u0628\u0627\u064B \u0645\u062A\u0648\u0633\u0637\u0627\u064B \u0643\u0644 \u064A\u0648\u0645 \u0628\u062C\u0648\u062F\u0629 \u0623\u0639\u0644\u0649. \u0627\u0644\u0623\u062C\u0631 {w} \u064A\u0648\u0645\u064A\u0627\u064B.",null,"Does one medium job a day at higher quality. Wage {w} a day."],"staff.fire":["\u0627\u0633\u062A\u063A\u0646\u0627\u0621",null,"Let go"],"staff.need":["\u064A\u062D\u062A\u0627\u062C \u0648\u0631\u0634\u0629",null,"Needs a workshop"],"fin.sandouq":["\u0627\u0644\u0635\u0646\u062F\u0648\u0642",null,"Sandouq (savings circle)"],"fin.sandouqd":["{m} \u062A\u062C\u0627\u0631 \u064A\u062F\u0641\u0639 \u0643\u0644\u064C\u0651 {n} \u0645\u0639 \u0643\u0644 \u0625\u064A\u062C\u0627\u0631\u060C \u0648\u064A\u0633\u062A\u0644\u0645 \u0648\u0627\u062D\u062F \u0645\u0646\u0647\u0645 {tot} \u0641\u064A \u062F\u0648\u0631\u0647. \u062A\u0645\u0648\u064A\u0644 \u0628\u0644\u0627 \u0641\u0648\u0627\u0626\u062F.",null,"{m} traders each pay {n} every rent period; one member collects {tot} on their turn. Interest-free finance."],"fin.sandouqs":["\u062F\u0641\u0639\u062A {p} \u0645\u0646 {m} \u2022 \u062F\u0648\u0631\u0643 \u0639\u0646\u062F \u0627\u0644\u0642\u0633\u0637 {k}",null,"Paid {p} of {m} \u2022 your turn at share {k}"],"fin.join":["\u0627\u0646\u0636\u0645",null,"Join"],"fin.received":["\u0627\u0633\u062A\u0644\u0645\u062A \u062F\u0648\u0631\u0643",null,"Collected"],"fin.insurance":["\u062A\u0623\u0645\u064A\u0646 \u0627\u0644\u0633\u062C\u0627\u062F \u0641\u064A \u0627\u0644\u0639\u0647\u062F\u0629",null,"Rugs-in-care insurance"],"fin.insuranced":["{n} \u0645\u0639 \u0643\u0644 \u0625\u064A\u062C\u0627\u0631\u060C \u0648\u064A\u063A\u0637\u064A \u0667\u0660\u066A \u0645\u0646 \u062A\u0639\u0648\u064A\u0636\u0627\u062A \u0627\u0644\u062A\u0644\u0641.",null,"{n} every rent period; covers 70% of damage claims."],"fin.buy":["\u0627\u0634\u062A\u0631\u0643",null,"Insure"],"fin.cancel":["\u0623\u0644\u063A\u0650",null,"Cancel"],"brand.ar":["\u0627\u0644\u0627\u0633\u0645 \u0628\u0627\u0644\u0639\u0631\u0628\u064A\u0629",null,"Arabic name"],"brand.en":["\u0627\u0644\u0627\u0633\u0645 \u0628\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629",null,"English name"],"brand.icon":["\u0627\u0644\u0631\u0645\u0632",null,"Icon"],"brand.palette":["\u0627\u0644\u0623\u0644\u0648\u0627\u0646",null,"Colours"],"brand.sign":["\u0634\u0643\u0644 \u0627\u0644\u0644\u0627\u0641\u062A\u0629",null,"Sign shape"],"skill.fibre":["\u062A\u0645\u064A\u064A\u0632 \u0627\u0644\u0623\u0644\u064A\u0627\u0641",null,"Fibre identification"],"skill.diagnosis":["\u062A\u0634\u062E\u064A\u0635 \u0627\u0644\u0628\u0642\u0639",null,"Stain diagnosis"],"skill.acidrinse":["\u0627\u0644\u0634\u0637\u0641 \u0627\u0644\u062D\u0645\u0636\u064A",null,"Acid rinse"],"skill.haggle":["\u0627\u0644\u0645\u0633\u0627\u0648\u0645\u0629",null,"Negotiation"],"skill.marketing":["\u0627\u0644\u062A\u0633\u0648\u064A\u0642",null,"Marketing"],"skill.suppliers":["\u0639\u0644\u0627\u0642\u0627\u062A \u0627\u0644\u0645\u0648\u0631\u0651\u062F\u064A\u0646",null,"Supplier relations"],"skill.upkeep":["\u0635\u064A\u0627\u0646\u0629 \u0627\u0644\u0645\u0639\u062F\u0627\u062A",null,"Equipment upkeep"],"skill.drying":["\u062A\u0642\u062F\u064A\u0631 \u0627\u0644\u062A\u062C\u0641\u064A\u0641",null,"Drying forecast"],"skilld.fibre":["\u062A\u0639\u0631\u0641 \u0627\u0644\u062E\u0627\u0645\u0629 \u0628\u062F\u0642\u0629 \u0642\u0628\u0644 \u0642\u0628\u0648\u0644 \u0627\u0644\u0637\u0644\u0628.",null,"See the exact fibre before you accept a job."],"skilld.diagnosis":["\u062A\u0639\u0631\u0641 \u0646\u0648\u0639 \u0643\u0644 \u0628\u0642\u0639\u0629 \u0648\u0627\u0644\u0645\u0627\u062F\u0629 \u0627\u0644\u0623\u0646\u0633\u0628 \u0644\u0647\u0627.",null,"See each stain type and the best product for it."],"skilld.acidrinse":["\u064A\u0641\u062A\u062D \u0645\u0627\u062F\u0629 \u0627\u0644\u0634\u0637\u0641 \u0627\u0644\u062D\u0645\u0636\u064A \u0641\u064A \u0627\u0644\u0645\u062A\u062C\u0631.",null,"Unlocks the acid rinse in the store."],"skilld.haggle":["\u062A\u0631\u0649 \u0623\u0642\u0635\u0649 \u0645\u0627 \u064A\u062F\u0641\u0639\u0647 \u0627\u0644\u0632\u0628\u0648\u0646.",null,"See the customer's real ceiling."],"skilld.marketing":["\u0637\u0644\u0628 \u0625\u0636\u0627\u0641\u064A \u0643\u0644 \u064A\u0648\u0645.",null,"One extra booking every day."],"skilld.suppliers":["\u062E\u0635\u0645 \u0661\u0665\u066A \u0639\u0644\u0649 \u0627\u0644\u0645\u0648\u0627\u062F.",null,"15% off supplies."],"skilld.upkeep":["\u0627\u0644\u0645\u0627\u0643\u064A\u0646\u0629 \u062A\u0633\u062E\u0646 \u0648\u062A\u062A\u0622\u0643\u0644 \u0623\u0628\u0637\u0623.",null,"The machine heats and wears more slowly."],"skilld.drying":["\u062A\u0631\u0649 \u0633\u0627\u0639\u0627\u062A \u0627\u0644\u062A\u062C\u0641\u064A\u0641 \u0627\u0644\u0645\u062A\u0648\u0642\u0639\u0629 \u0644\u0643\u0644 \u0637\u0631\u064A\u0642\u0629.",null,"See expected drying hours for each method."],"track.household":["\u0627\u0644\u0623\u0633\u0631",null,"Households"],"track.premium":["\u0623\u0635\u062D\u0627\u0628 \u0627\u0644\u0633\u062C\u0627\u062F \u0627\u0644\u062B\u0645\u064A\u0646",null,"Premium owners"],"track.commercial":["\u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u0627\u0644\u062A\u062C\u0627\u0631\u064A\u0648\u0646",null,"Commercial clients"],"track.community":["\u0623\u0647\u0644 \u0627\u0644\u062D\u064A",null,"Neighbourhood"],"rank.0":["\u0645\u0628\u062A\u062F\u0626",null,"Beginner"],"rank.1":["\u0635\u0628\u064A",null,"Apprentice"],"rank.2":["\u063A\u0633\u0651\u0627\u0644",null,"Washer"],"rank.3":["\u0623\u0633\u0637\u0649",null,"Craftsman"],"rank.4":["\u0645\u0639\u0644\u0651\u0645",null,"Master"],"rank.5":["\u062A\u0627\u062C\u0631",null,"Merchant"],"rank.6":["\u0643\u0628\u064A\u0631 \u0627\u0644\u062A\u062C\u0627\u0631","\u0634\u064A\u062E \u0627\u0644\u0633\u0648\u0642","Market Master"],"ach.first":["\u0623\u0648\u0644 \u0633\u062C\u0627\u062F\u0629",null,"First rug"],"ach.five":["\u062A\u062D\u0641\u0629: 95 \u0641\u0623\u0643\u062B\u0631",null,"Masterpiece: 95 or more"],"ach.ten":["\u0639\u0634\u0631 \u0633\u062C\u0627\u062F\u0627\u062A",null,"Ten rugs"],"ach.shop":["\u0623\u0648\u0644 \u0645\u0642\u0631",null,"First premises"],"ach.sold":["\u0623\u0648\u0644 \u0628\u064A\u0639\u0629",null,"First sale"],"ach.master":["\u0634\u064A\u062E \u0627\u0644\u0633\u0648\u0642",null,"Market Master"],"tx.start":["\u0631\u0623\u0633 \u0627\u0644\u0645\u0627\u0644",null,"Starting capital"],"tx.job":["\u063A\u0633\u064A\u0644",null,"Job"],"tx.claim":["\u062A\u0639\u0648\u064A\u0636",null,"Claim"],"tx.fuel":["\u0648\u0642\u0648\u062F",null,"Fuel"],"tx.power":["\u0643\u0647\u0631\u0628\u0627\u0621",null,"Power"],"tx.wage":["\u0623\u062C\u0631",null,"Wage"],"tx.staffjob":["\u0634\u063A\u0644 \u0627\u0644\u0639\u0645\u0627\u0644",null,"Staff job"],"tx.rent":["\u0625\u064A\u062C\u0627\u0631",null,"Rent"],"tx.insurance":["\u062A\u0623\u0645\u064A\u0646",null,"Insurance"],"tx.sandouq":["\u0627\u0644\u0635\u0646\u062F\u0648\u0642",null,"Sandouq"],"tx.supplies":["\u0645\u0648\u0627\u062F",null,"Supplies"],"tx.equipment":["\u0645\u0639\u062F\u0627\u062A",null,"Equipment"],"tx.service":["\u0635\u064A\u0627\u0646\u0629",null,"Service"],"tx.deposit":["\u0639\u0631\u0628\u0648\u0646 \u0648\u0625\u064A\u062C\u0627\u0631",null,"Deposit + rent"],"tx.hire":["\u062A\u0648\u0638\u064A\u0641",null,"Hiring"],"tx.brand":["\u062A\u063A\u064A\u064A\u0631 \u0627\u0644\u0647\u0648\u064A\u0629",null,"Rebrand"],"tx.stock":["\u0634\u0631\u0627\u0621 \u0633\u062C\u0627\u062F",null,"Rug stock"],"tx.sale":["\u0628\u064A\u0639 \u0633\u062C\u0627\u062F\u0629",null,"Rug sale"],"tx.change":["\u0628\u0627\u0642\u064D \u0632\u0627\u0626\u062F",null,"Over-change"],"rep.staff":["\u062F\u062E\u0644 \u0627\u0644\u0639\u0645\u0627\u0644",null,"Staff income"],"rep.wages":["\u0627\u0644\u0623\u062C\u0648\u0631",null,"Wages"],"rep.rent":["\u0627\u0644\u0625\u064A\u062C\u0627\u0631",null,"Rent"],"rep.insurance":["\u0627\u0644\u062A\u0623\u0645\u064A\u0646",null,"Insurance"],"rep.sandouq":["\u0642\u0633\u0637 \u0627\u0644\u0635\u0646\u062F\u0648\u0642",null,"Sandouq share"],"rep.payout":["\u0627\u0633\u062A\u0644\u0627\u0645 \u0627\u0644\u0635\u0646\u062F\u0648\u0642",null,"Sandouq payout"],"rep.missed":["\u0644\u0645 \u062A\u062F\u0641\u0639 \u0627\u0644\u0625\u064A\u062C\u0627\u0631! \u0625\u0646 \u062A\u0643\u0631\u0631 \u0630\u0644\u0643 \u0633\u062A\u064F\u062E\u0644\u064A \u0627\u0644\u0645\u062D\u0644.",null,"Rent unpaid! Miss it again and you lose the premises."],"rep.evicted":["\u0623\u064F\u062E\u0644\u064A\u062A \u0645\u0646 \u0627\u0644\u0645\u062D\u0644 \u0648\u0639\u062F\u062A \u0644\u0644\u0632\u064A\u0627\u0631\u0627\u062A \u0627\u0644\u0645\u0646\u0632\u0644\u064A\u0629.",null,"You were evicted and are back to home visits."],"rep.quit":["\u062A\u0631\u0643 \u0623\u062D\u062F \u0627\u0644\u0639\u0645\u0627\u0644 \u0627\u0644\u0639\u0645\u0644 \u0644\u0623\u0646\u0643 \u0644\u0645 \u062A\u062F\u0641\u0639 \u0623\u062C\u0631\u0647.",null,"A worker left because you could not pay the wage."],"season.cool":["\u0634\u062A\u0627\u0621 \u062C\u0627\u0641",null,"Cool dry season"],"season.hot":["\u0635\u064A\u0641 \u062C\u0627\u0641",null,"Hot dry season"],"season.prerain":["\u062D\u0631 \u0645\u0627 \u0642\u0628\u0644 \u0627\u0644\u062E\u0631\u064A\u0641",null,"Pre-rain heat"],"season.rainy":["\u0627\u0644\u062E\u0631\u064A\u0641 (\u0645\u0648\u0633\u0645 \u0627\u0644\u0623\u0645\u0637\u0627\u0631)",null,"Rainy season"],"weather.clear":["\u0635\u062D\u0648",null,"Clear"],"weather.dust":["\u0647\u0628\u0648\u0628",null,"Dust storm"],"weather.rain":["\u0645\u0637\u0631",null,"Rain"],"weatherd.dust":["\u0627\u0644\u0647\u0628\u0648\u0628 \u064A\u0639\u064A\u062F \u0627\u0644\u063A\u0628\u0627\u0631 \u0639\u0644\u0649 \u0645\u0627 \u064A\u062C\u0641 \u0641\u064A \u0627\u0644\u062E\u0627\u0631\u062C.",null,"A dust storm puts dust back on anything drying outside."],"weatherd.rain":["\u0627\u0644\u0645\u0637\u0631 \u064A\u0645\u0646\u0639 \u0627\u0644\u0634\u0645\u0633 \u0648\u064A\u0637\u064A\u0644 \u0627\u0644\u062A\u062C\u0641\u064A\u0641.",null,"Rain rules out sun drying and slows everything."],"occ.preEid":["\u0632\u062D\u0645\u0629 \u0645\u0627 \u0642\u0628\u0644 \u0627\u0644\u0639\u064A\u062F",null,"Pre-Eid rush"],"occ.ramadan":["\u0631\u0645\u0636\u0627\u0646",null,"Ramadan"],"occ.eid":["\u0627\u0644\u0639\u064A\u062F",null,"Eid"],"occ.preAdha":["\u0642\u0628\u0644 \u0639\u064A\u062F \u0627\u0644\u0623\u0636\u062D\u0649",null,"Before Eid al-Adha"],"ev.powercut":["\u0642\u0637\u0639 \u0643\u0647\u0631\u0628\u0627\u0621 \u0627\u0644\u064A\u0648\u0645: \u0627\u0644\u0623\u062F\u0648\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u0645\u062A\u0648\u0642\u0641\u0629 \u062F\u0648\u0646 \u0645\u0648\u0644\u0651\u062F.",null,"Power cut today: electric tools are off without a generator."],"ev.watercut":["\u0642\u0637\u0639 \u0645\u0627\u0621 \u0627\u0644\u064A\u0648\u0645: \u0662\u0665 \u0644\u062A\u0631\u0627\u064B \u0641\u0642\u0637 \u0644\u0643\u0644 \u0633\u062C\u0627\u062F\u0629 \u062F\u0648\u0646 \u062E\u0632\u0627\u0646.",null,"Water cut today: only 25 L per rug without a tank."],"ev.discount":["\u0623\u0633\u0628\u0648\u0639 \u062E\u0635\u0645 \u0639\u0646\u062F \u0627\u0644\u0645\u0648\u0631\u0651\u062F: \u0627\u0644\u0645\u0648\u0627\u062F \u0623\u0631\u062E\u0635 \u0662\u0665\u066A \u0627\u0644\u064A\u0648\u0645.",null,"Supplier discount: supplies are 25% cheaper today."],"ev.referral":["\u062C\u0627\u0631 \u0645\u062F\u062D \u0634\u063A\u0644\u0643: \u0637\u0644\u0628\u0627\u062A \u0623\u0643\u062B\u0631 \u0627\u0644\u064A\u0648\u0645.",null,"A neighbour praised your work: more bookings today."],"ev.puncture":["\u0625\u0637\u0627\u0631 \u0627\u0644\u0631\u0643\u0634\u0629 \u0645\u062B\u0642\u0648\u0628: \u0627\u0644\u0645\u0634\u0627\u0648\u064A\u0631 \u062A\u0623\u062E\u0630 \u0636\u0639\u0641 \u0627\u0644\u0648\u0642\u062A.",null,"Tuk-tuk puncture: trips take twice as long."],"req.nochem":["\u0628\u0644\u0627 \u0645\u0648\u0627\u062F \u0642\u0644\u0648\u064A\u0629 \u0642\u0648\u064A\u0629",null,"No strong alkaline products"],"req.savewater":["\u0627\u0642\u062A\u0635\u062F \u0641\u064A \u0627\u0644\u0645\u0627\u0621","\u0627\u0642\u062A\u0635\u062F \u0641\u064A \u0627\u0644\u0645\u0648\u064A\u0629","Go easy on water"],"req.gentle":["\u063A\u0633\u064A\u0644 \u0631\u0641\u064A\u0642 \u0628\u0644\u0627 \u0645\u0627\u0621 \u062D\u0627\u0631",null,"Gentle wash, no hot water"],"req.stainfree":["\u0623\u0632\u0644 \u0627\u0644\u0628\u0642\u0639 \u062A\u0645\u0627\u0645\u0627\u064B",null,"Remove the stains completely"],"req.dryfast":["\u062A\u062C\u0641\u064A\u0641 \u0633\u0631\u064A\u0639",null,"Dry it fast"],"req.tidy":["\u0644\u0627 \u062A\u0631\u0634\u0651 \u0627\u0644\u0623\u0631\u0636\u064A\u0629",null,"Keep the floor dry"],"mat.polypropylene":["\u0628\u0648\u0644\u064A \u0628\u0631\u0648\u0628\u0644\u064A\u0646",null,"Polypropylene"],"mat.polyester":["\u0628\u0648\u0644\u064A\u0633\u062A\u0631",null,"Polyester"],"mat.cotton":["\u0642\u0637\u0646 \u0645\u0646\u0633\u0648\u062C",null,"Cotton flatweave"],"mat.wool":["\u0635\u0648\u0641",null,"Wool"],"mat.handwoven":["\u064A\u062F\u0648\u064A \u062A\u0642\u0644\u064A\u062F\u064A",null,"Handwoven"],"mat.shag":["\u0648\u0628\u0631 \u0637\u0648\u064A\u0644",null,"Shag pile"],"matguess.syn":["\u0635\u0646\u0627\u0639\u064A \u0639\u0644\u0649 \u0627\u0644\u0623\u063A\u0644\u0628",null,"Probably synthetic"],"matguess.nat":["\u0637\u0628\u064A\u0639\u064A \u0639\u0644\u0649 \u0627\u0644\u0623\u063A\u0644\u0628",null,"Probably natural fibre"],"stain.tea":["\u0634\u0627\u064A",null,"Tea"],"stain.grease":["\u062F\u0647\u0648\u0646",null,"Grease"],"stain.juice":["\u0639\u0635\u064A\u0631",null,"Juice"],"stain.ink":["\u062D\u0628\u0631",null,"Ink"],"stain.henna":["\u062D\u0646\u0651\u0629",null,"Henna"],"stain.protein":["\u062D\u0644\u064A\u0628 \u0648\u0637\u0639\u0627\u0645",null,"Milk / food"],"stain.old":["\u0628\u0642\u0639\u0629 \u0642\u062F\u064A\u0645\u0629",null,"Old stain"],"size.prayer":["\u0633\u062C\u0627\u062F\u0629 \u0635\u0644\u0627\u0629",null,"Prayer rug"],"size.small":["\u0635\u063A\u064A\u0631\u0629",null,"Small"],"size.runner":["\u0645\u0645\u0631",null,"Runner"],"size.medium":["\u0645\u062A\u0648\u0633\u0637\u0629",null,"Medium"],"size.large":["\u0643\u0628\u064A\u0631\u0629",null,"Large"],"size.hall":["\u0635\u0627\u0644\u0629",null,"Hall rug"],"pat.medallion":["\u0646\u0642\u0634 \u0627\u0644\u062C\u0627\u0645\u0629",null,"Medallion"],"pat.kilim":["\u0643\u0644\u064A\u0645",null,"Kilim"],"pat.geo":["\u0647\u0646\u062F\u0633\u064A \u062D\u062F\u064A\u062B",null,"Modern geometric"],"pat.prayer":["\u0645\u062D\u0631\u0627\u0628",null,"Mihrab"],"pat.stripes":["\u0645\u0642\u0644\u0651\u0645",null,"Striped"],"pat.bursh":["\u0628\u064F\u0631\u0634",null,"Bursh mat"],"pat.floral":["\u0645\u0634\u062C\u0651\u0631",null,"Floral"],"arch.budget":["\u0623\u0633\u0631\u0629 \u0645\u0642\u062A\u0635\u062F\u0629",null,"Budget household"],"arch.family":["\u0623\u0633\u0631\u0629 \u062A\u0633\u062A\u0639\u062F \u0644\u0645\u0646\u0627\u0633\u0628\u0629",null,"Family before a gathering"],"arch.professional":["\u0645\u0648\u0638\u0641 \u0645\u0634\u063A\u0648\u0644",null,"Busy professional"],"arch.repeat":["\u0632\u0628\u0648\u0646 \u062F\u0627\u0626\u0645",null,"Regular customer"],"arch.collector":["\u0645\u0642\u062A\u0646\u064A \u0633\u062C\u0627\u062F",null,"Collector"],"arch.office":["\u0645\u062F\u064A\u0631 \u0645\u0643\u062A\u0628",null,"Office manager"],"arch.hotel":["\u0645\u062F\u064A\u0631 \u0646\u064F\u0632\u0644",null,"Guesthouse manager"],"arch.mosque":["\u0644\u062C\u0646\u0629 \u0627\u0644\u0645\u0633\u062C\u062F",null,"Mosque committee"],"story.budget":["\u0633\u062C\u0627\u062F\u0629 \u063A\u0631\u0641\u0629 \u0627\u0644\u0645\u0639\u064A\u0634\u0629 \u0644\u0623\u0633\u0631\u0629 \u062A\u062D\u0633\u0628 \u0643\u0644 \u062C\u0646\u064A\u0647.",null,"The living-room rug of a family that counts every pound."],"story.family":["\u0641\u064F\u0631\u0634\u062A \u0644\u0627\u0633\u062A\u0642\u0628\u0627\u0644 \u0627\u0644\u0636\u064A\u0648\u0641.",null,"Laid out to welcome guests."],"story.professional":["\u0633\u062C\u0627\u062F\u0629 \u0634\u0642\u0629 \u062D\u062F\u064A\u062B\u0629 \u0644\u0635\u0627\u062D\u0628 \u0648\u0642\u062A\u0647 \u0636\u064A\u0642.",null,"From a modern flat whose owner has no time."],"story.repeat":["\u0632\u0628\u0648\u0646 \u064A\u0639\u0648\u062F \u0625\u0644\u064A\u0643 \u0644\u0623\u0646\u0647 \u064A\u062B\u0642 \u0628\u0634\u063A\u0644\u0643.",null,"A customer who returns because they trust your work."],"story.collector":["\u0642\u0637\u0639\u0629 \u062B\u0645\u064A\u0646\u0629 \u0645\u0646 \u0645\u062C\u0645\u0648\u0639\u0629 \u062E\u0627\u0635\u0629.",null,"A valued piece from a private collection."],"story.office":["\u0633\u062C\u0627\u062F\u0629 \u0645\u062F\u062E\u0644 \u0645\u0643\u062A\u0628 \u064A\u0645\u0631 \u0639\u0644\u064A\u0647\u0627 \u0627\u0644\u0646\u0627\u0633 \u0637\u0648\u0627\u0644 \u0627\u0644\u064A\u0648\u0645.",null,"An office entrance rug walked on all day."],"story.hotel":["\u0645\u0646 \u0628\u0647\u0648 \u0646\u064F\u0632\u0644 \u064A\u0633\u062A\u0642\u0628\u0644 \u0627\u0644\u0645\u0633\u0627\u0641\u0631\u064A\u0646.",null,"From a guesthouse lobby."],"story.mosque":["\u0645\u0646 \u0633\u062C\u0627\u062F \u0627\u0644\u0645\u0633\u062C\u062F\u060C \u063A\u064F\u0633\u0644\u062A \u0628\u0639\u0646\u0627\u064A\u0629.",null,"From the mosque, washed with care."],"dist.nakheel":["\u062D\u064A \u0627\u0644\u0646\u062E\u064A\u0644",null,"Al-Nakheel quarter"],"dist.souq":["\u0633\u0648\u0642 \u0627\u0644\u0638\u0644\u0627\u0644",null,"Shade Market"],"dist.abraj":["\u0623\u0628\u0631\u0627\u062C \u0627\u0644\u0645\u0644\u062A\u0642\u0649",null,"Confluence Towers"],"dist.wersha":["\u062D\u064A \u0627\u0644\u0648\u0631\u0634",null,"Workshop district"],"dist.daffa":["\u0636\u0641\u0629 \u0627\u0644\u0646\u0647\u0631",null,"Riverside"],"dist.atraf":["\u0627\u0644\u0623\u0637\u0631\u0627\u0641",null,"The outskirts"],"showroom.title":["\u0635\u0627\u0644\u0629 \u0644\u064E\u0645\u0652\u0639\u0629 \u0644\u0644\u0639\u0631\u0636","\u0635\u0627\u0644\u0629 \u0644\u064E\u0645\u0652\u0639\u0629","Lamaa Showroom"],"showroom.myWork":["\u0645\u0639\u0631\u0636 \u0623\u0639\u0645\u0627\u0644\u064A","\u0634\u063A\u0644\u064A","My Work"],"showroom.market":["\u0633\u0648\u0642 \u0627\u0644\u0635\u0627\u0644\u0629","\u0627\u0644\u0633\u0648\u0642","Market"],"showroom.wardrobe":["\u0627\u0644\u062E\u0632\u0627\u0646\u0629","\u0627\u0644\u062F\u0648\u0644\u0627\u0628","Wardrobe"],"showroom.community":["\u0645\u0639\u0631\u0636 \u0627\u0644\u0645\u062C\u062A\u0645\u0639","\u0634\u063A\u0644 \u0627\u0644\u0646\u0627\u0633","Community"],"showroom.before":["\u0642\u0628\u0644",null,"Before"],"showroom.after":["\u0628\u0639\u062F",null,"After"],"showroom.watch":["\u0634\u0627\u0647\u062F \u0627\u0644\u062A\u0627\u064A\u0645 \u0644\u0627\u0628\u0633","\u0634\u0648\u0641 \u0627\u0644\u063A\u0633\u064A\u0644","Watch time-lapse"],"showroom.sell":["\u0627\u0639\u0631\u0636\u0647\u0627 \u0644\u0644\u0628\u064A\u0639","\u0628\u064A\u0639\u0647\u0627","List for sale"],"showroom.sold":["\u0628\u0650\u064A\u0639\u062A","\u0627\u062A\u0628\u0627\u0639\u062A","Sold"],"showroom.golden":["\u0627\u0644\u062C\u0646\u0627\u062D \u0627\u0644\u0630\u0647\u0628\u064A","\u0627\u0644\u062C\u0646\u0627\u062D \u0627\u0644\u062F\u0647\u0628\u064A","Golden Wing"],"showroom.empty":["\u0644\u0645 \u062A\u064F\u0643\u0645\u0644 \u0623\u064A \u0633\u062C\u0627\u062F\u0629 \u0628\u0639\u062F\u060C \u0644\u0646\u0628\u062F\u0623!","\u0644\u0633\u0647 \u0645\u0627 \u063A\u0633\u0644\u062A \u0648\u0644\u0627 \u0633\u062C\u0627\u062F\u0629\u060C \u064A\u0644\u0627 \u0646\u0628\u062F\u0623!","No rugs finished yet \u2014 let's get started!"],"showroom.nomarket":["\u0627\u0634\u062A\u0631\u0650 \u0633\u062C\u0627\u062F\u0629 \u0645\u0633\u062A\u0639\u0645\u0644\u0629 \u0648\u0627\u063A\u0633\u0644\u0647\u0627 \u0644\u062A\u0639\u0631\u0636\u0647\u0627 \u0647\u0646\u0627.",null,"Buy a used rug and clean it to list it here."],"showroom.wardrobed":["\u0623\u0632\u064A\u0627\u0621 \u0648\u0623\u0644\u0648\u0627\u0646 \u0644\u0644\u0623\u062F\u0648\u0627\u062A. \u0645\u062E\u0637\u0637 \u0644\u0625\u0635\u062F\u0627\u0631 \u0642\u0627\u062F\u0645.",null,"Outfits and tool colours. Planned for a later release."],"showroom.communityd":["\u0623\u0639\u0645\u0627\u0644 \u0627\u0644\u0644\u0627\u0639\u0628\u064A\u0646 \u0627\u0644\u0622\u062E\u0631\u064A\u0646 \u0648\u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u0627\u0644\u064A\u0648\u0645\u064A\u0629. \u064A\u062D\u062A\u0627\u062C \u062D\u0641\u0638\u0627\u064B \u0633\u062D\u0627\u0628\u064A\u0627\u064B\u060C \u0645\u062E\u0637\u0637 \u0644\u0625\u0635\u062F\u0627\u0631 \u0642\u0627\u062F\u0645.",null,"Other players' work and the daily rug. Needs cloud saves; planned for a later release."],"showroom.score":["\u0627\u0644\u062F\u0631\u062C\u0629 {n}",null,"Score {n}"],"showroom.customer":["\u0627\u0644\u0632\u0628\u0648\u0646",null,"Customer"],"showroom.owned":["\u0645\u0646 \u0645\u062E\u0632\u0648\u0646\u0643",null,"From your own stock"],"tl.export":["\u062A\u0635\u062F\u064A\u0631 \u0641\u064A\u062F\u064A\u0648",null,"Export video"],"tl.recording":["\u064A\u064F\u0633\u062C\u064E\u0651\u0644 \u0627\u0644\u0641\u064A\u062F\u064A\u0648\u2026",null,"Recording\u2026"],"tl.saved":["\u062D\u064F\u0641\u0638 \u0627\u0644\u0641\u064A\u062F\u064A\u0648.",null,"Video saved."],"tl.unsupported":["\u0627\u0644\u062A\u0635\u062F\u064A\u0631 \u063A\u064A\u0631 \u0645\u062F\u0639\u0648\u0645 \u0639\u0644\u0649 \u0647\u0630\u0627 \u0627\u0644\u062C\u0647\u0627\u0632.",null,"Export is not supported on this device."]};var hd=["ar","ar-SD","en"];var eM={ar:[0,2],"ar-SD":[1,0,2],en:[2,0]},Xt={ui:"ar",dlg:"ar-SD",sub:"off",digits:"latn"};function go(n){Object.assign(Xt,n),typeof document<"u"&&(document.documentElement.lang=Xt.ui,document.documentElement.dir=Xt.ui==="en"?"ltr":"rtl")}function tM(n,e){let t=im[n];if(!t)return null;for(let i of eM[e])if(t[i])return t[i];return null}function nM(n,e){return e?n.replace(/\{(\w+)\}/g,(t,i)=>e[i]!==void 0?e[i]:t):n}function cd(n,e,t){let i=tM(e,n);return i===null?e:nM(i,t)}var C=(n,e)=>cd(Xt.ui,n,e);function Kn(n,e){let t=cd(Xt.dlg,n,e),i=Xt.sub!=="off"&&Xt.sub!==Xt.dlg?cd(Xt.sub,n,e):null;return{text:t,sub:i&&i!==t?i:null,rtl:Xt.dlg!=="en"}}var iM="\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669";function Ze(n,e=0){let t=Number(n).toLocaleString("en-US",{minimumFractionDigits:e,maximumFractionDigits:e});return Xt.ui!=="en"&&Xt.digits==="arab"&&(t=t.replace(/\d/g,i=>iM[i]).replace(/,/g,"\u066C").replace(".","\u066B")),t}var yt=n=>Xt.ui==="en"?`SDG ${Ze(n)}`:`${Ze(n)} \u062C.\u0633`;function Hc(n,e){let t="many";return Xt.ui==="en"?t=n===1?"one":"many":n===1?t="one":n===2?t="two":n%100>=3&&n%100<=10&&(t="few"),C(`${e}.${t}`,{n:Ze(n)})}function sm(n){let e=Xt.ui==="en"?"en-GB":"ar-EG",t=Xt.ui!=="en"&&Xt.digits==="arab"?"arab":"latn";try{let i=new Intl.DateTimeFormat(`${e}-u-nu-${t}`,{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"}).format(n),s=new Intl.DateTimeFormat(`${Xt.ui==="en"?"en":"ar-SA"}-u-ca-islamic-umalqura-nu-${t}`,{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"}).format(n);return{g:i,h:s}}catch{return{g:n.toISOString().slice(0,10),h:""}}}var At=null,Es,ud;var rm,am,xo,yo;var om,Vc,Xc=null,qc=!0,Wc=0,Gc=[220,261.6,293.7,329.6,392,440,523.3,587.3];function lm(){if(At||!qc)return;let n=window.AudioContext||window.webkitAudioContext;if(!n)return;At=new n,Es=At.createGain(),Es.gain.value=.7,Es.connect(At.destination),ud=At.createBuffer(1,At.sampleRate*2,At.sampleRate);let e=ud.getChannelData(0);for(let s=0;s<e.length;s++)e[s]=Math.random()*2-1;let t=(s,r,a)=>{let o=At.createBufferSource();o.buffer=ud,o.loop=!0;let l=At.createBiquadFilter();l.type=s,l.frequency.value=r,l.Q.value=a;let c=At.createGain();return c.gain.value=0,o.connect(l),l.connect(c),c.connect(Es),o.start(),[l,c]};[am,rm]=t("bandpass",1800,.8),[,om]=t("highpass",3500,.5),xo=At.createOscillator(),xo.type="sawtooth",xo.frequency.value=55;let i=At.createBiquadFilter();i.type="lowpass",i.frequency.value=320,yo=At.createGain(),yo.gain.value=0,xo.connect(i),i.connect(yo),yo.connect(Es),xo.start(),Vc=At.createGain(),Vc.gain.value=.12,Vc.connect(Es)}function fd(n){qc=n,At&&(Es.gain.value=n?.7:0)}function pd(){At&&At.state==="suspended"&&At.resume()}var dd=(n,e)=>{At&&n.gain.setTargetAtTime(e,At.currentTime,.06)};function _o(n,e=0,t=0){At&&(dd(rm,n==="scrub"||n==="motor"?.16:n==="squeegee"?.1:0),dd(yo,n==="motor"?.09:0),dd(om,n==="water"?.12:0),n&&am.frequency.setTargetAtTime(n==="squeegee"?700+e*900:2600-e*1300-t*700,At.currentTime,.1))}function Zr(n=660,e=.12,t="sine",i=.18){if(!At||!qc)return;let s=At.createOscillator(),r=At.createGain();s.type=t,s.frequency.value=n,r.gain.setValueAtTime(i,At.currentTime),r.gain.exponentialRampToValueAtTime(.001,At.currentTime+e),s.connect(r),r.connect(Es),s.start(),s.stop(At.currentTime+e)}var Sn={tap:()=>Zr(520,.06,"triangle",.1),coin:()=>{Zr(880,.08),setTimeout(()=>Zr(1320,.14),70)},bad:()=>Zr(160,.25,"sawtooth",.12),good:()=>[523,659,784,1046].forEach((n,e)=>setTimeout(()=>Zr(n,.22),e*110)),note:()=>Zr(300+Math.random()*80,.05,"square",.05)};function md(n){Wc=n}function cm(){if(!At||Xc)return;let n=0;Xc=setInterval(()=>{if(!qc||At.state!=="running")return;n++;let e=(t,i,s,r="sine")=>{let a=At.createOscillator(),o=At.createGain();a.type=r,a.frequency.value=t,o.gain.setValueAtTime(1e-4,At.currentTime),o.gain.linearRampToValueAtTime(s,At.currentTime+.03),o.gain.exponentialRampToValueAtTime(.001,At.currentTime+i),a.connect(o),o.connect(Vc),a.start(),a.stop(At.currentTime+i)};n%4===0&&e(Gc[0]/2,1.2,.5,"triangle"),Wc>.25&&n%2===0&&e(Gc[n*3%5],.5,.25),Wc>.55&&e(Gc[(n*5+2)%8],.3,.18,"triangle"),Wc>.85&&n%4===2&&e(Gc[7]*2,.8,.12)},300)}function hm(){clearInterval(Xc),Xc=null}var Ot=(n,e=document)=>e.querySelector(n);function x(n,e,...t){let[i,...s]=n.split("."),[r,a]=i.split("#"),o=document.createElement(r||"div");a&&(o.id=a),s.length&&(o.className=s.join(" ")),e&&(typeof e!="object"||e instanceof Node||Array.isArray(e))&&(t.unshift(e),e=null);for(let c in e||{}){let h=e[c];h==null||h===!1||(c.startsWith("on")?o.addEventListener(c.slice(2),c==="onclick"?u=>{Sn.tap(),h(u)}:h):c==="style"&&typeof h=="object"?Object.assign(o.style,h):c in o&&c!=="list"?o[c]=h:o.setAttribute(c,h))}let l=c=>{c==null||c===!1||(Array.isArray(c)?c.forEach(l):o.append(c instanceof Node?c:String(c)))};return t.forEach(l),o}function jn(n,e={}){let t=x("div.modal-wrap"+(e.cls?"."+e.cls:""),x("div.modal",n));return e.dismiss&&t.addEventListener("click",i=>{i.target===t&&(t.remove(),e.onclose&&e.onclose())}),document.getElementById("ui").append(t),{el:t,close:()=>t.remove()}}var Yc;function Qt(n,e="",t=3200){Yc=document.getElementById("toasts");let i=x("div.toast"+(e?"."+e:""),n);for(Yc.append(i);Yc.children.length>3;)Yc.firstChild.remove();setTimeout(()=>i.classList.add("out"),t-400),setTimeout(()=>i.remove(),t)}var is=(n,e="")=>x("div.bar"+(e?"."+e:""),x("i",{style:{width:Math.round(Math.max(0,Math.min(1,n))*100)+"%"}}));var on="var(--icon-accent, #f3c64f)",um={beater:`<path d="M20 20 13.5 13.5"/><path d="M13.5 13.5c-1.6-2.4-5.6-1.4-6.4-4.3C6.4 6.6 9.3 3.6 11.9 4.3c2.9.8 1.9 4.8 4.3 6.4 2.4 1.6 3.8 3.9 1.7 5.2"/><path d="M11 8.3c.9-.6 2-.2 2.3.8.3 1-.6 2-1.6 1.8" stroke="${on}"/>`,vacuum:`<path d="M19 3 9.5 15"/><rect x="3" y="15" width="11" height="4" rx="1.6"/><circle cx="5.5" cy="20.2" r="1" fill="${on}" stroke="none"/><circle cx="11.5" cy="20.2" r="1" fill="${on}" stroke="none"/><path d="M19 3c2 1.5 2 3 .5 4.5"/>`,bucket:`<path d="M5 8h12l-1.5 11a1.5 1.5 0 0 1-1.5 1.3H8a1.5 1.5 0 0 1-1.5-1.3Z"/><path d="M5 8a6 4.5 0 0 1 12 0" /><path d="M6.5 12h9" opacity=".55"/><path d="M19.5 10.5c1 1.4 1.5 2.4 1.5 3.2a1.5 1.5 0 0 1-3 0c0-.8.5-1.8 1.5-3.2Z" fill="${on}" stroke="none"/>`,hose:`<path d="M3 21c3-1 3-5 6-6"/><path d="M9 15h3l1-4h6v3h-4l-1 4"/><path d="M13 11V9.5h5V11"/><path d="M20.5 7.5 22 6M20.5 10H22.5M20.5 12.5 22 14" stroke="${on}"/>`,washer:`<path d="M4 20 8 13"/><path d="M8 13l1.5-3.5h3L11 13Z"/><path d="M11 11.5 19 4"/><path d="M19 4l1.5 4.5M19 4l3.5 2" stroke="${on}"/><path d="M19 4l2.8 3.6" stroke="${on}"/>`,chem:`<path d="M9 9h5v1.5l1.5 2v7.5a1 1 0 0 1-1 1H8.5a1 1 0 0 1-1-1v-7.5l1.5-2Z"/><path d="M9 9V6.5h6.5L18 8.5h-3"/><rect x="9" y="13.5" width="5" height="3.5" rx=".6" fill="${on}" stroke="none"/><path d="M20 6.5h.01M21.5 8.5h.01M20.5 10.5h.01" stroke-width="2.4"/>`,brush:`<path d="M3 15h13.5c2.3 0 4.2-1.2 4.5-3.2H5.5A2.5 2.5 0 0 0 3 14.3Z"/><path d="M7.5 11.8c.3-2.6 1.8-4 4-4h3c1.6 0 2.6 1.4 2.6 4"/><path d="M5 15v4M8 15v4.5M11 15v4.5M14 15v4M17 15v3.2" stroke="${on}"/>`,softbrush:`<ellipse cx="12" cy="12.5" rx="8.5" ry="3"/><path d="M6.5 10.2c1.5-4.3 9.5-4.3 11 0"/><path d="M5 15.5v3.5M8 15.8v3.7M11 16v3.7M14 16v3.7M17 15.7v3.5M19.5 15v3" stroke="${on}"/>`,rotary:`<path d="M13 14 19 3"/><path d="M17 3h4"/><path d="M8.5 9.5h5v4h-5Z"/><ellipse cx="11" cy="17" rx="8" ry="2.6"/><path d="M3 17v1.2c0 1.5 3.6 2.7 8 2.7s8-1.2 8-2.7V17" stroke="${on}"/>`,squeegee:`<path d="M18 3 12 15"/><path d="M4 15.5h16"/><path d="M5 18h14" stroke="${on}" stroke-width="2.2"/><path d="M6 21.5h.01M10 21.5h.01M14 21.5h.01M18 21.5h.01" stroke-width="2.4" opacity=".8"/>`,wetvac:`<path d="M19 3 9.5 15"/><rect x="3" y="15" width="12" height="4.2" rx="1.4"/><rect x="5.5" y="16.2" width="6" height="1.8" rx=".6" fill="${on}" stroke="none"/><path d="M17.5 12.5c.8 1.1 1.2 1.9 1.2 2.5a1.2 1.2 0 0 1-2.4 0c0-.6.4-1.4 1.2-2.5Z"/>`,comb:`<path d="M18 3 12 13"/><rect x="3.5" y="13" width="17" height="3" rx="1.2"/><path d="M5 16v4M7.5 16v4M10 16v4M12.5 16v4M15 16v4M17.5 16v4M20 16v3.5" stroke="${on}"/>`,dirt:`<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5.5 5.5"/><path d="M8 9.5h.01M11.5 8h.01M10 12.5h.01M13 11.5h.01" stroke="${on}" stroke-width="2.4"/>`,wet:`<path d="M12 3.5c3.2 4.4 5.5 7.6 5.5 10.6a5.5 5.5 0 0 1-11 0c0-3 2.3-6.2 5.5-10.6Z"/><path d="M9.3 14.5a2.8 2.8 0 0 0 2.7 2.7" stroke="${on}"/>`,soap:`<circle cx="9" cy="14" r="5"/><circle cx="16.5" cy="8.5" r="3.2"/><circle cx="18" cy="16.5" r="1.8"/><path d="M6.8 12.2a2.6 2.6 0 0 1 2.2-1.1" stroke="${on}"/>`,camera:`<path d="M3 8.5a2 2 0 0 1 2-2h2l1.5-2h7L17 6.5h2a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><circle cx="12" cy="13" r="3.6"/><path d="M17.5 9.5h.01" stroke="${on}" stroke-width="2.4"/>`,coach:`<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.6.5.9 1.2.9 2V16h5.4v-.2c0-.8.3-1.5.9-2A6 6 0 0 0 12 3Z"/><path d="M12 6.5a3 3 0 0 1 3 3" stroke="${on}"/>`,orders:`<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 3h6v3H9Z" fill="${on}" stroke="none"/><path d="M8.5 11h7M8.5 14.5h7M8.5 18h4"/>`,shop:`<path d="M3 4h2.5l2.2 10.5h10.5L20.5 7H7"/><circle cx="9.5" cy="19" r="1.5"/><circle cx="16.5" cy="19" r="1.5"/><path d="M10 10.5h8" stroke="${on}"/>`,market:`<path d="M4 7.5C4 5.6 5.6 4 7.5 4H20v12H7.5A3.5 3.5 0 0 0 4 19.5Z"/><circle cx="7.5" cy="19.5" r="3.5" fill="${on}" stroke="none" opacity=".9"/><circle cx="7.5" cy="19.5" r="1.2"/><path d="M9 8h8M9 11h8"/>`,business:`<path d="M4 10v10h16V10"/><path d="M3 10 5 4h14l2 6c0 1.4-1.2 2.4-2.5 2.4S16 11.4 16 10c0 1.4-1.2 2.4-2.5 2.4S11 11.4 11 10c0 1.4-1.2 2.4-2.5 2.4S6 11.4 6 10c0 1.4-1.2 2.4-2.5 2.4"/><path d="M10 20v-5h4v5" stroke="${on}"/>`};function _i(n,e="ic"){let t=document.createElement("span");return t.className=e,t.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${um[n]||um.brush}</svg>`,t}var Jr=1/30,sM={dry:"beater",spray:"bucket",chem:"chem",brush:"brush",rotary:"rotary",extract:"squeegee",groom:"comb"};function xd(n,e,t){if(t){let i=e.last?t[0]-e.last[0]:0,s=e.last?t[1]-e.last[1]:0;Lo(n,e.tools[e.slot],t[0],t[1],Jr,{pressure:e.set.pressure,temp:e.set.temp,chem:e.set.chem,fast:e.set.fast,dx:i,dy:s}),e.last=t}else e.last=null;Do(n,Jr)}function rM(n){let e={};for(let t of Eo){let i=null;for(let s in Bn)Bn[s].slot===t&&n.tools[s]&&(!i||Bn[s].tier>Bn[i].tier)&&(i=s);i&&(e[t]={...Bn[i],id:i},i==="rotary"&&n.machine.cond<.3&&(e[t].power*=.65))}return e}var $=null,yd=()=>$;function jr(n){let e=Z.state,t=rh(e),i=ha(n.spec),s=rM(e);$={job:n,rug:i,e:t,c:{tools:s,slot:"dry",set:{pressure:.6,temp:0,chem:"shampoo",fast:!1},last:null},rec:{tools:s,ev:[],dry:null},heat:0,locked:!1,acc:0,down:!1,pt:null,prev:null,paused:!1,hudT:0,warnT:{},lastM:zi(i),overlay:0,used:{machine:!1,electric:!1},waterCap:t.water?1/0:25,coach:e.stats.jobs<3||Z.settings.coach},Kr("slot","dry"),Z.scene.setEnv(n.own||e.premises!=="home"?"shop":"yard",{brand:e.brand,lang:Xt.ui==="en"?"en":"ar"}),Z.scene.setLight(Math.min(19,e.hour),t.weather,e.premises!=="home"),Z.scene.hud={top:118,bottom:214},Z.scene.setView("work"),Z.scene.setRug(i,es(n.spec)),Z.scene.render(0),$.before=Z.scene.snapshot(256),Z.mode="clean",oM(),mm($.c.set.chem),cm(),md(0),t.power||Qt(C("warn.nopower"),"warn",5e3),t.water||Qt(C("warn.nowater",{n:Ze(25)}),"warn",5e3),t.weather==="dust"&&e.premises==="home"&&Qt(C("warn.haboob"),"warn",5e3)}function Kr(n,e){$.rec.ev.push({[n]:e})}function aM(n){let e=$.rec.ev;n?e.push([Math.round(n[0]*100),Math.round(n[1]*100)]):typeof e[e.length-1]=="number"?e[e.length-1]++:e.push(1)}function pm(n,e){if(!e.drain.length)return;let{w:t,h:i}=e.spec;for(let[s,r,a,o]of e.drain)n.addPuddle(s-t/2,r-i/2,a,o),Math.random()<.3&&n.emit(s-t/2,r-i/2,"drip",1);e.drain.length=0}function oM(){let n=Ot("#ui");n.replaceChildren();let e=$.job,t=x("div.hud-top",x("div.hud-row",x("div.stat",x("small",C("hud.cleanliness")),x("b#h-clean","0%"),is(0,"clean")),x("div.stat",x("small",C("hud.time")),x("b#h-time","0:00")),x("div.stat",x("small",C("hud.water")),x("b#h-water","0")),x("button.icon-btn",{onclick:uM,title:C("hud.help")},"?"),x("button.icon-btn.go",{onclick:mM},"\u2713")),x("div.chips",e.requests.map(r=>x("span.chip","\u{1F4CC} "+C("req."+r))),e.rush?x("span.chip.hot","\u23F1 "+C("job.rush")):null,x("span.chip",Z.matLabel(e))),x("div#coach.coach",{style:{display:$.coach?"":"none"}})),i=x("div.hud-side",x("button.icon-btn",{id:"ov-dirt",onclick:()=>gd($.overlay===1?0:1),title:C("hud.dirtview")},_i("dirt")),Fn(Z.state,"meter")?x("button.icon-btn",{id:"ov-wet",onclick:()=>gd($.overlay===2?0:2),title:C("hud.wetview")},_i("wet")):null,Fn(Z.state,"meter")?x("button.icon-btn",{id:"ov-soap",onclick:()=>gd($.overlay===3?0:3),title:C("hud.soapview")},_i("soap")):null,x("button.icon-btn",{onclick:()=>{Z.scene.setView(Z.scene.view==="top"?"work":"top")},title:C("hud.camera")},_i("camera")),x("button.icon-btn",{onclick:()=>{$.coach=!$.coach,Z.settings.coach=$.coach,Z.saveSettings(),Ot("#coach").style.display=$.coach?"":"none"},title:C("hud.coach")},_i("coach"))),s=x("div.hud-bottom",x("div#tool-opts.tool-opts"),x("div.toolbar",Eo.map(r=>{let a=$.c.tools[r];return x("button.tool"+(a?"":".locked"),{id:"tool-"+r,onclick:()=>a?$c(r):Qt(C("tool.locked",{name:C("slot."+r)}))},_i(a?a.id:sM[r],"ti"),x("span.tn",a?C("tool."+a.id):C("slot."+r)))})));n.append(t,i,s,x("div#toasts.toasts")),$c("dry"),ym(!0)}function gd(n){$.overlay=n,Z.scene.setOverlay(n);for(let[e,t]of[["ov-dirt",1],["ov-wet",2],["ov-soap",3]]){let i=Ot("#"+e);i&&i.classList.toggle("on",n===t)}}function $c(n){$.c.slot=n,Kr("slot",n);for(let r of Eo)Ot("#tool-"+r).classList.toggle("on",r===n);let e=Ot("#tool-opts");e.replaceChildren();let t=$.c.tools[n],i=$.c.set,s=(r,a,o,l)=>x("div.seg",x("small",r),a.map(([c,h])=>x("button"+(c===o?".on":""),{onclick:()=>{l(c),$c(n)}},h)));(t.kind==="agitate"||t.kind==="extract")&&e.append(s(C("opt.pressure"),[[.3,C("opt.light")],[.6,C("opt.medium")],[1,C("opt.hard")]],i.pressure,r=>{i.pressure=r,Kr("pressure",r)})),t.machine&&(e.append(s(C("opt.speed"),[[!1,C("opt.slow")],[!0,C("opt.fast")]],i.fast,r=>{i.fast=r,Kr("fast",r)})),e.append(x("div.seg",x("small",C("opt.heat")),x("div#h-heat",is($.heat,"heat"))))),t.kind==="spray"&&e.append(s(C("opt.temp"),[[0,"\u2744 "+C("opt.cold")],[1,C("opt.warm")],[2,"\u{1F525} "+C("opt.hot")]],i.temp,r=>{i.temp=r,Kr("temp",r),r===2&&hM()})),t.kind==="chem"&&e.append(x("div.chems",ni.filter(r=>Ds(Z.state,r)).map(r=>{let a=Math.max(0,(Z.state.stock[r]||0)-($.rug.stats.chemMl[r]||0));return x("button.chem"+(r===i.chem?".on":"")+(a<=0?".empty":""),{onclick:()=>cM(r)},x("b",C("chem."+r)),x("small",`pH ${Ze(yn[r].ph,yn[r].ph%1?1:0)} \u2022 ${Ze(Math.round(a))} ${C("unit.ml")}`))}))),(t.kind==="dry"||t.kind==="groom")&&e.append(x("div.hint",C("hint."+t.kind))),t.kind==="extract"&&t.push&&e.append(x("div.hint",C("hint.squeegee")))}var lM={shampoo:"#3aa0ff",alkaline:"#ff8a1f",enzyme:"#3fbf5f",solvent:"#9b5de5",oxy:"#e9eef2",acid:"#f2d33b"};function mm(n){Z.scene.setToolVariant("chem",{color:lM[n]||"#3aa0ff",name:C("chem."+n),ph:"pH "+Ze(yn[n].ph,yn[n].ph%1?1:0)})}function cM(n){let e=Eh($.rug,n);if(e){Sn.bad(),jn([x("h3","\u26A0\uFE0F "+C("safety.title")),x("p",C("safety.mix",{a:C("chem."+n),b:C("chem."+e)})),x("button.btn",{onclick:t=>t.target.closest(".modal-wrap").remove()},C("ok"))]);return}$.c.set.chem=n,Kr("chem",n),mm(n),$c("chem")}function hM(){let n=new Set($.job.spec.stains.map(e=>e.type));(n.has("protein")||n.has("henna"))&&(kn(Z.state,"diagnosis")||$.job.inspected)?Qt(C("warn.heatset"),"warn",5e3):$.rug.mat.shrink>.4&&Qt(C("warn.shrink"),"warn",5e3)}function uM(){$.paused=!0;let n=jn([x("h3",C("help.title")),x("ol.steps",[1,2,3,4,5,6,7].map(e=>x("li",C("help.s"+e)))),x("p.muted",C("help.note")),x("button.btn",{onclick:()=>{n.close(),$.paused=!1}},C("ok"))])}function gm(n,e,t){if(!$||Z.mode!=="clean"||$.paused)return;if(n==="up"){$.down=!1;return}let i=Z.scene.pick(e,t);i&&($.pt=i,n==="down"&&($.down=!0))}function dM(){let n=$.c.tools[$.c.slot],e=$.rug.stats,t=(i,s)=>($.warnT[i]>$.rug.time||($.warnT[i]=$.rug.time+6,Qt(C("warn."+i,s),"warn"),Sn.bad()),!1);if(n.electric&&!$.e.power)return t("nopower");if(n.machine&&$.locked)return t("overheat");if(n.kind==="spray"&&e.waterL>=$.waterCap)return t("nowater",{n:Ze(25)});if(n.kind==="chem"){let i=$.c.set.chem;if((Z.state.stock[i]||0)-(e.chemMl[i]||0)<=0)return t("nostock",{name:C("chem."+i)});if(Eh($.rug,i))return t("mix")}return!0}function xm(n){if(!$)return;let e=Z.scene,t=$.c.tools[$.c.slot];if(!$.paused&&Z.mode==="clean"){for($.acc+=Math.min(n,.1);$.acc>=Jr;){$.acc-=Jr;let i=null;if($.down&&$.pt&&dM()){let{w:s,h:r}=$.rug.spec,a=t.radius;$.pt.mx>-a&&$.pt.my>-a&&$.pt.mx<s+a&&$.pt.my<r+a&&(i=[Math.round($.pt.mx*100)/100,Math.round($.pt.my*100)/100])}i&&t.machine?($.heat=Math.min(1,$.heat+Jr/(kn(Z.state,"upkeep")?70:42)),$.heat>=1&&($.locked=!0),$.used.machine=!0):($.heat=Math.max(0,$.heat-Jr/22),$.locked&&$.heat<.45&&($.locked=!1)),i&&t.electric&&($.used.electric=!0),xd($.rug,$.c,i),aM(i),$.active=!!i}pm(e,$.rug),e.updateMasks()}if($.pt&&Z.mode==="clean"){let i=$.prev||$.pt,s=$.down&&$.active;if(e.setTool(t.id,$.pt.x,$.pt.z,s,$.pt.x-i.x,$.pt.z-i.z,s?$.c.set.fast?.9:.55:0,$.c.set.pressure),s){let r=t.kind,a=fM($.pt.mx,$.pt.my),o=a<0?0:Math.min(1,$.rug.wet[a]),l=a<0?0:$.rug.foam[a];if(r==="spray"?(e.emit($.pt.x,$.pt.z,"water",4),a<0&&e.addPuddle($.pt.x,$.pt.z,.004,0)):r==="chem"?e.emit($.pt.x,$.pt.z,"chem",2):r==="dry"&&a>=0&&$.rug.dust[a]>.05?e.emit($.pt.x,$.pt.z,"dust",2):r==="agitate"&&l>.3&&(t.machine||Math.random()<.5)&&e.emit($.pt.x+(Math.random()-.5)*t.radius,$.pt.z+(Math.random()-.5)*t.radius,"foam",1),_o(r==="spray"||r==="chem"?"water":t.machine?"motor":r==="extract"?"squeegee":"scrub",o,l),r==="agitate"&&o<.15&&a>=0&&$.rug.soil[a]+$.rug.stain[a]>.2&&sr("dry"),t.machine&&Z.settings.haptics!==!1&&window.AndroidBridge&&Math.random()<.1)try{window.AndroidBridge.vibrate(15)}catch{}}else _o(null);$.prev=$.pt}else _o(null);$.hudT-=n,$.hudT<=0&&Z.mode==="clean"&&($.hudT=.3,ym())}function fM(n,e){let t=Math.floor(n*ui),i=Math.floor(e*ui);return t<0||i<0||t>=$.rug.W||i>=$.rug.H?-1:i*$.rug.W+t}function sr(n,e=4200){$.warnT[n]>$.rug.time||($.warnT[n]=$.rug.time+9,Qt(C("warn."+n),"warn",e))}function ym(n){let e=zi($.rug),t=$.lastM,i=Rh($.rug);Ot("#h-clean").textContent=Ze(Math.round(i*100))+"%",Ot(".bar.clean i").style.width=i*100+"%";let s=Math.floor($.rug.time);Ot("#h-time").textContent=`${Ze(Math.floor(s/60))}:${String(s%60).padStart(2,"0")}`,Ot("#h-time").classList.toggle("late",$.rug.time>$.job.par),Ot("#h-water").textContent=Ze(Math.round($.rug.stats.waterL))+" "+C("unit.l");let r=Ot("#h-heat i");r&&(r.style.width=$.heat*100+"%",r.parentElement.classList.toggle("hot",$.locked)),md(i),n||(e.stress-t.stress>8e-4&&sr("stress"),e.bleed>.004&&e.bleed-t.bleed>4e-4&&sr("bleed",6e3),e.wet>1.05&&sr("overwet"),e.soap>.7&&sr("chem"),t.dust-e.dust>.01&&e.soil>t.soil+.005&&sr("mud",6e3),$.heat>.82&&!$.locked&&sr("heat")),$.lastM=e,$.coach&&(Ot("#coach").textContent="\u{1F473}\u{1F3FE}\u200D\u2642\uFE0F "+Kn("coach."+pM(e)).text)}function pM(n){let e=$.rug.stats;return n.dust>.06&&n.wet<.1?"dust":n.dirt>$.rug.initial.dirt*.25||n.stain>$.rug.initial.stain*.3?n.wet<.35?"wet":n.soap<.18&&n.soil+n.stain>.05?n.stain>.03&&n.soil<.08?"spot":"soap":"scrub":n.slurry>.03||n.soap>.06?e.waterL<1?"wet":"rinse":n.wet>.45?"extract":n.nap<.6?"groom":"done"}function mM(){$.paused=!0,_o(null);let n=Z.state,e=$.e,t=zi($.rug),i=Rh($.rug),s=n.premises==="home"&&!$.job.own,r=[];e.weather!=="rain"&&n.hour<17.5&&r.push("sun"),r.push("shade"),Fn(n,"fans")&&e.power&&r.push("fans"),mt.premises[n.premises].racks&&r.push("rack");let a=(c,h,u)=>c<h?"good":c<u?"mid":"bad",o=(c,h,u)=>x("div.check."+h,x("span",c),x("b",u)),l=jn([x("h3",C("finish.title")),o(C("finish.clean"),a(1-i,.08,.25),Ze(Math.round(i*100))+"%"),o(C("finish.wet"),a(t.wet,.4,.75),C("lvl."+a(t.wet,.4,.75))),o(C("finish.residue"),a(t.soap+t.slurry,.05,.15),C("lvl."+a(t.soap+t.slurry,.05,.15))),o(C("finish.edges"),a(t.edgeDirt-t.dirt,.04,.12),C("lvl."+a(t.edgeDirt-t.dirt,.04,.12))),x("p.muted",C("finish.pick")),x("div.methods",r.map(c=>{let h=Th($.rug,{method:c,temp:e.temp,humid:e.humid});return x("button.method",{onclick:()=>{l.close(),gM(c,h)}},x("b",C("dry."+c)),x("small",kn(n,"drying")?C("dry.forecast",{n:Ze(h,1)}):C("dryd."+c)),$.job.own?null:x("small"+(h>$.job.deadline?".bad":""),kn(n,"drying")&&h>$.job.deadline?C("dry.late"):""))})),x("button.btn.ghost",{onclick:()=>{l.close(),$.paused=!1}},C("finish.back"))])}function gM(n,e){let t=Z.state,i=$.e,s=Z.scene;Z.mode="drying",Ot("#ui").replaceChildren(x("div.banner",x("b",C("dry.running")),x("span",C("dry."+n))),x("div#toasts.toasts")),s.setTool(null),s.setOverlay(0),s.setView("top");let r=zi($.rug),a=24,o=t.premises==="home"&&!$.job.own&&n!=="fans",l={method:n,temp:i.temp,humid:i.humid,hours:e,dust:o&&i.weather==="dust"?.3:0};$.rec.dry=l;let c=0,h=setInterval(()=>{Ah($.rug,l,c,a),s.updateMasks(),c++,c>=a&&(clearInterval(h),setTimeout(()=>xM(r,e,n),500))},120)}function xM(n,e,t){let i=Z.state,s=$.job,r=Z.scene,a=!s.own&&e>s.deadline,o=Od($.rug,n,{par:s.par,requests:s.requests,waterBudget:s.waterBudget,late:a});r.render(0);let l=r.snapshot(256);hm(),(o.total>=70?Sn.good:Sn.bad)();let c=ch(i,s,o,$.rug.time,e,{chemMl:$.rug.stats.chemMl,waterL:$.rug.stats.waterL,machine:$.used.machine,electric:$.used.electric}),h=Z.addGallery(s,o,$.rug,$.before,l,$.rec,a);Z.mode="result";let u=[];n.wet>.6&&$.rug.initial.deep>.1&&u.push("wick"),n.slurry>.04&&u.push("redeposit"),n.soap>.08&&u.push("residue"),o.m.bleed>.01&&u.push("bleed"),o.m.stress>.02&&u.push("stress"),o.m.shrink>.03&&u.push("shrink"),o.m.fade>.05&&u.push("fade"),a&&u.push("late"),$.rec.dry.dust&&u.push("haboob"),o.stainLeft>.3&&u.push("stains");let f=[["clean",30],["safety",20],["coverage",15],["moisture",10],["time",10],["instr",10],["site",5]],p=s.own?null:Kn("dlg."+(o.damaged?"damaged":o.total>=85?"happy":o.total>=70?"ok":o.total>=55?"unhappy":"angry"));Ot("#ui").replaceChildren(x("div.panel.result",x("div.score",x("div.ring",{style:{"--p":o.total}},x("b",Ze(o.total))),x("div",x("div.stars","\u2605".repeat(o.stars)+"\u2606".repeat(5-o.stars)),x("h2",C("band."+o.stars)))),_d($.before,l,s.spec),x("div.cats",f.map(([d,_])=>x("div.cat",x("span",C("sc."+d)),is(o[d]/_,o[d]/_>.75?"good":o[d]/_>.45?"mid":"bad"),x("b",`${Ze(o[d],1)}/${Ze(_)}`)))),o.failed.length?x("div.notes",o.failed.map(d=>x("div.note.bad","\u2717 "+C("req."+d)))):null,u.length?x("div.notes",u.map(d=>x("div.note","\u2022 "+C("why."+d)))):null,p?Ts(s,p):x("p.muted",C("result.own")),c.leveled?x("div.note.good","\u2B06 "+C("result.level",{n:Ze(i.level)})):null,h?x("div.note.good","\u{1F5BC} "+C("result.gallery")):null,x("button.btn",{onclick:()=>s.own?vd(c):yM(c,o)},s.own?C("continue"):c.pay+c.tip>0?C("result.collect"):C("continue"))),x("div#toasts.toasts"))}function Ts(n,e){let t=(Xt.ui==="en"?rs[n.g+"En"]:rs[n.g])[n.name];return x("div.speech",x("span.av",n.g==="m"?"\u{1F473}\u{1F3FE}\u200D\u2642\uFE0F":"\u{1F9D5}\u{1F3FE}"),x("div",x("small",t),x("p",{dir:e.rtl?"rtl":"ltr"},e.text),e.sub?x("p.sub",e.sub):null))}function _d(n,e,t){let i=x("div.ba",{style:{aspectRatio:`${t.w} / ${t.h}`}},x("img",{src:e,draggable:!1}),x("img.ba-top",{src:n,draggable:!1}),x("div.ba-knob"),x("span.ba-l",C("showroom.before")),x("span.ba-r",C("showroom.after"))),s=r=>{let a=i.getBoundingClientRect();i.style.setProperty("--f",Math.max(0,Math.min(1,(r.clientX-a.left)/a.width))*100+"%"),r.preventDefault()};return i.addEventListener("pointerdown",r=>{i.setPointerCapture(r.pointerId),s(r),i.onpointermove=s}),i.addEventListener("pointerup",()=>{i.onpointermove=null}),i}function dm(n){let e=[];for(let t of mt.notes)for(;n>=t;)e.push(t),n-=t;return e}function yM(n,e){let t=Z.state,i=$.job,s=n.pay+n.tip;if(s<=0)return ca(t,i,n),vd(n);let r=i.id*2654435761>>>0,a=r%3===0?s:Math.ceil(s/(r%2?1e4:5e3))*(r%2?1e4:5e3),o=a-s,l=[],c=u=>Ze(u),h=()=>{let u=l.reduce((f,p)=>f+p,0);Ot("#ui").replaceChildren(x("div.panel.pay",x("h2",C("pay.title")),Ts(i,Kn(n.tip?"dlg.tip":"dlg.pay")),x("div.due",x("span",C("pay.due")),x("b",yt(s)),n.tip?x("small",C("pay.tip",{n:yt(n.tip)})):null),x("small.muted",C("pay.handed",{n:yt(a)})),x("div.notes-row",dm(a).map(f=>Uc(f,c))),o>0?[x("div.due",x("span",C("cash.change")),x("b",yt(o)),x("small",C("pay.given",{n:yt(u)}))),x("div.notes-row.given",l.map((f,p)=>{let d=Uc(f,c);return d.onclick=()=>{l.splice(p,1),h()},d})),x("small.muted",C("pay.drawer")),x("div.notes-row.drawer",mt.notes.slice().reverse().map(f=>{let p=Uc(f,c);return p.onclick=()=>{Sn.note(),l.push(f),h()},p})),x("div.row",x("button.btn.ghost",{onclick:()=>{l=dm(o),h()}},C("pay.auto")),x("button.btn",{onclick:()=>{if(u<o){Sn.bad(),Qt(Kn("dlg.shortchange").text,"warn");return}ca(t,i,n),u>o?(ln(t,"change",-Math.min(t.cash,u-o),"#"+i.id),Qt(C("pay.over",{n:yt(u-o)}),"warn",4500)):l.length&&(t.rep.community+=.1),fm(n,a,o)}},C("pay.confirm")))]:x("button.btn",{onclick:()=>{ca(t,i,n),fm(n,a,0)}},C("pay.take"))),x("div#toasts.toasts"))};h()}function fm(n,e,t){let i=Z.state,s=$.job;Sn.coin();let r=ki(i.day),a=Xt.ui==="en"?"en":"ar";Ot("#ui").replaceChildren(x("div.panel.pay",x("div.receipt",x("img",{src:ws(i.brand,128,a).toDataURL(),alt:""}),x("div.rl",x("span",C("rc.no")),x("b","#"+Ze(s.id))),x("div.rl",x("span",C("rc.service")),x("b",C("rc.wash",{size:C("size."+s.spec.sizeKey)}))),x("div.rl",x("span",C("rc.date")),x("b",Z.dateLabel(r))),x("div.rl",x("span",C("rc.total")),x("b",yt(n.pay))),n.tip?x("div.rl",x("span",C("rc.tip")),x("b",yt(n.tip))):null,x("div.rl",x("span",C("rc.paid")),x("b",yt(e))),x("div.rl",x("span",C("cash.change")),x("b",yt(t))),n.claim?x("div.rl.bad",x("span",C("rc.claim")),x("b","\u2212"+yt(n.claim))):null,x("small",C("rc.thanks"))),x("button.btn",{onclick:()=>vd(n)},C("continue"))),x("div#toasts.toasts"))}function vd(n){let e=Z.state,t=$.job,i=$.rec,s=t.spec;$=null,Z.scene.setTool(null),Z.saveGame(),Z.checkAchievements(),Z.showHub("orders"),n.claim&&Qt(C("claim.note",{n:yt(n.claim)}),"warn",6e3),Z.lastReplay={spec:s,rec:i}}var ze=null;function Md(n,e,t){let i=Z.scene,s=Z.state,r=e.ev.reduce((l,c)=>l+(typeof c=="number"?c:Array.isArray(c)?1:0),0);ze={spec:n,rec:e,i:0,idle:0,total:r,done:0,c:null,rug:null,speed:Math.max(4,Math.ceil(r/1080)),mul:1,dryK:-1,recorder:null,onClose:t},document.body.classList.add("tl"),Z.mode="timelapse",i.setEnv("shop",{brand:s&&s.brand||Is,lang:Xt.ui==="en"?"en":"ar"}),i.setLight(11,"clear",!0),i.hud={top:0,bottom:0};let a=()=>{ze.rug=ha(n),ze.c={tools:e.tools,slot:"dry",set:{pressure:.6,temp:0,chem:"shampoo",fast:!1},last:null},ze.i=0,ze.idle=0,ze.done=0,ze.dryK=-1,ze.hold=0,i.setView("top"),i.setRug(ze.rug,es(n)),i.resize()};ze.restart=a,a(),i.setMark(ws(s&&s.brand||Is,128,Xt.ui==="en"?"en":"ar"));let o=!!(window.MediaRecorder&&i.renderer.domElement.captureStream);Ot("#ui").replaceChildren(x("div.tl-ui",x("div.tl-bar",is(0,"clean")),x("div.tl-ctl",x("button.btn.ghost",{onclick:()=>{ze.mul=ze.mul===1?2:ze.mul===2?.5:1,Ot("#tl-speed").textContent="\xD7"+Ze(ze.mul,ze.mul<1?1:0)},id:"tl-speed"},"\xD71"),x("button.btn.ghost",{onclick:a},"\u21BA"),o?x("button.btn",{id:"tl-rec",onclick:_M},"\u2B07 "+C("tl.export")):null,x("button.btn.ghost",{onclick:bd},"\u2715"))),x("div#toasts.toasts"))}function _m(){if(!ze)return;let n=Z.scene,e=ze.rec.ev,t=Math.max(1,Math.round(ze.speed*ze.mul));for(;t-- >0&&ze.i<e.length;){let s=e[ze.i];if(typeof s=="number")xd(ze.rug,ze.c,null),ze.done++,++ze.idle>=s&&(ze.idle=0,ze.i++);else if(Array.isArray(s)){let r=[s[0]/100,s[1]/100];xd(ze.rug,ze.c,r),ze.done++,ze.i++,ze.pt=r}else{let r=Object.keys(s)[0];r==="slot"?ze.c.slot=s[r]:ze.c.set[r]=s[r],ze.i++}}if(ze.i>=e.length)ze.rec.dry&&ze.dryK<24?(ze.dryK>=0&&ze.hold++%4===0&&Ah(ze.rug,ze.rec.dry,ze.dryK,24),(ze.hold%4===1||ze.dryK<0)&&ze.dryK++,n.setTool(null)):ze.recorder&&ze.hold++>150&&vm();else if(ze.pt){let s=ze.spec.w,r=ze.spec.h;n.setTool(ze.c.tools[ze.c.slot].id,ze.pt[0]-s/2,ze.pt[1]-r/2,!0,0,0,.8,ze.c.set.pressure)}pm(n,ze.rug),n.updateMasks();let i=Ot(".tl-bar i");i&&(i.style.width=Math.min(100,ze.done/Math.max(1,ze.total)*100)+"%")}function _M(){let n=Z.scene.renderer.domElement;try{let e=["video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm","video/mp4"].find(r=>MediaRecorder.isTypeSupported(r)),t=n.captureStream(30),i=[],s=new MediaRecorder(t,{mimeType:e,videoBitsPerSecond:4e6});s.ondataavailable=r=>{r.data.size&&i.push(r.data)},s.onstop=()=>Z.download(new Blob(i,{type:e.split(";")[0]}),`rug-empire-timelapse.${e.includes("mp4")?"mp4":"webm"}`),ze.recorder=s,ze.restart(),s.start(),Ot("#tl-rec").disabled=!0,Qt(C("tl.recording"))}catch{Qt(C("tl.unsupported"),"warn")}}function vm(){let n=ze.recorder;ze.recorder=null;try{n.stop()}catch{}let e=Ot("#tl-rec");e&&(e.disabled=!1),Qt(C("tl.saved"))}function bd(){if(!ze)return;ze.recorder&&vm();let n=ze.onClose;ze=null,Z.scene.setMark(null),document.body.classList.remove("tl"),Z.scene.setTool(null),Z.scene.resize(),n&&n()}var Sm="rugempire.settings",Mm="rugempire.gallery",Zc="rugempire.replay.",As={get(n){try{return localStorage.getItem(n)}catch{return null}},set(n,e){try{return localStorage.setItem(n,e),!0}catch{return!1}},del(n){try{localStorage.removeItem(n)}catch{}}},vM=["first","five","ten","shop","sold","master"],Z={state:null,scene:null,mode:"menu",tab:"orders",lastReplay:null,settings:{ui:"ar",dlg:"ar-SD",sub:"off",digits:"latn",sound:!0,quality:1,coach:!0,first:!0},saveSettings(){As.set(Sm,JSON.stringify(Z.settings))},saveGame(){Z.state&&Mh(Z.state,localStorage)},dateLabel(n){let e=sm(n);return e.h?`${e.g} \u2022 ${e.h}`:e.g},matLabel(n){return n.inspected||kn(Z.state,"fibre")||Fn(Z.state,"loupe")?C("mat."+n.spec.material):C(Ui[n.spec.material].delicate||n.spec.material==="cotton"?"matguess.nat":"matguess.syn")},gallery(){try{return JSON.parse(As.get(Mm)||"[]")}catch{return[]}},setGallery(n){for(;!As.set(Mm,JSON.stringify(n))&&n.length>1;)n.splice(n.findIndex(e=>e.score.stars<5)>=0?n.findIndex(e=>e.score.stars<5):0,1)},addGallery(n,e,t,i,s,r,a){if(e.stars<3)return null;let o=Z.state,l=ki(o.day),c=Z.gallery(),h={id:"r"+Date.now().toString(36),seed:n.spec.seed,spec:n.spec,pattern:n.spec.pattern,material:n.spec.material,sizeCm:{w:Math.round(n.spec.w*100),h:Math.round(n.spec.h*100)},ownership:n.own?"owned":"customer",rugId:n.rugId||null,before:i,after:s,score:{total:e.total,stars:e.stars,clean:e.clean,safety:e.safety,coverage:e.coverage,time:e.time,resources:e.moisture,instr:e.instr,site:e.site},stats:{minutes:Math.round(t.time/6)/10,waterL:Math.round(t.stats.waterL),late:a},customer:n.own?null:{g:n.g,name:n.name,arch:n.arch},completedAt:{gameDay:o.day,season:as(o.day),gregorian:l.toISOString().slice(0,10),hijri:la(l)},status:"gallery"};for(c.push(h);c.length>36;)c.splice(c.findIndex(f=>f.score.stars<5),1);Z.setGallery(c);let u=JSON.stringify(r);if(u.length<4e5&&As.set(Zc+h.id,u)){let f=c.filter(p=>As.get(Zc+p.id)).map(p=>p.id);for(;f.length>4;)As.del(Zc+f.shift())}return h},download(n,e){if(window.AndroidBridge&&window.AndroidBridge.saveFile){let i=new FileReader;i.onload=()=>{try{window.AndroidBridge.saveFile(String(i.result).split(",")[1],e,n.type)}catch{Qt(C("tl.unsupported"),"warn")}},i.readAsDataURL(n);return}let t=x("a",{href:URL.createObjectURL(n),download:e});document.body.append(t),t.click(),setTimeout(()=>{URL.revokeObjectURL(t.href),t.remove()},2e3)},checkAchievements(){let n=Z.state,e=n.ach,t=i=>{e[i]||(e[i]=n.day,Qt("\u{1F3C6} "+C("ach."+i),"good",4500),Sn.good())};n.stats.jobs>=1&&t("first"),n.stats.bestScore>=95&&t("five"),n.stats.jobs>=10&&t("ten"),n.premises!=="home"&&t("shop"),n.stats.sold>=1&&t("sold"),ar(n)>=6&&t("master")},showHub(n){Z.mode="hub",n&&(Z.tab=n),Hn()}};function jc(){try{Object.assign(Z.settings,JSON.parse(As.get(Sm)||"{}"))}catch{}go(Z.settings),fd(Z.settings.sound);let n=Ot("#gl");try{Z.scene=nm(n),Z.scene.setQuality(Z.settings.quality)}catch(r){Ot("#ui").replaceChildren(x("div.panel",x("h2","WebGL"),x("p",String(r))));return}addEventListener("resize",()=>Z.scene.resize());let e=r=>a=>{Z.mode==="clean"&&(r==="down"&&(pd(),n.setPointerCapture(a.pointerId)),gm(r,a.clientX,a.clientY),a.preventDefault())};n.addEventListener("pointerdown",e("down")),n.addEventListener("pointermove",e("move")),n.addEventListener("pointerup",e("up")),n.addEventListener("pointercancel",e("up")),document.addEventListener("pointerdown",()=>{lm(),pd()},{once:!1,passive:!0}),document.addEventListener("visibilitychange",()=>{document.hidden&&Z.saveGame()}),window.onAndroidBack=()=>{let r=document.querySelector(".modal-wrap");if(r){r.remove();let a=yd();return a&&(a.paused=!1),!0}return Z.mode==="timelapse"?(bd(),!0):Z.mode==="hub"||Z.mode==="showroom"||Z.mode==="settings"?(Qr(),!0):Z.mode!=="menu"};let t=performance.now(),i=0,s=r=>{let a=Math.min(.1,(r-t)/1e3);if(t=r,Z.mode==="clean"||Z.mode==="drying"||Z.mode==="result"||Z.mode==="timelapse"||Z.mode==="show3d"){try{Z.mode==="timelapse"?_m():xm(a),Z.scene.render(a)}catch(o){console.error(o)}Z.mode==="clean"&&!window.__noAdapt&&(i=a>.045?i+1:Math.max(0,i-2),i>90&&Z.scene.quality>0&&(i=0,Z.settings.quality=Z.scene.quality-1,Z.scene.setQuality(Z.settings.quality),Z.saveSettings()))}requestAnimationFrame(s)};requestAnimationFrame(s),/[?&]debug/.test(location.search)&&(window.__dbg={app:Z,G:Sh,startJob:jr,applyTool:Lo,step:Do,TOOLS:Bn,activeSession:yd}),Z.settings.first?MM():Qr()}function MM(){Z.mode="menu";let n=(e,t,i)=>{Object.assign(Z.settings,{ui:e,dlg:t,sub:i,first:!1}),go(Z.settings),Z.saveSettings(),Qr()};Ot("#ui").replaceChildren(x("div.panel.menu",x("img.logo",{src:"logo.webp",alt:"Rug Empire"}),x("h2","\u0627\u062E\u062A\u0631 \u0627\u0644\u0644\u063A\u0629 \u2022 Choose language"),x("button.btn",{onclick:()=>n("ar","ar-SD","off")},"\u0627\u0644\u0639\u0631\u0628\u064A\u0629 + \u062D\u0648\u0627\u0631 \u0633\u0648\u062F\u0627\u0646\u064A"),x("button.btn",{onclick:()=>n("ar-SD","ar-SD","off")},"\u0633\u0648\u062F\u0627\u0646\u064A \u0643\u0627\u0645\u0644"),x("button.btn",{onclick:()=>n("ar","ar","off")},"\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0627\u0644\u0641\u0635\u062D\u0649"),x("button.btn",{onclick:()=>n("en","ar-SD","en")},"English + Sudanese dialogue (subtitled)"),x("button.btn",{onclick:()=>n("en","en","off")},"English")))}function Qr(){Z.mode="menu";let n=bh(localStorage),e=t=>{Z.state=t,Z.saveGame(),Z.showHub("orders"),t.stats.jobs===0&&t.day===1&&bM()};Ot("#ui").replaceChildren(x("div.panel.menu",x("img.logo",{src:"logo.webp",alt:"Rug Empire"}),n?x("button.btn",{onclick:()=>e(n)},C("menu.continue")):null,x("button.btn"+(n?".ghost":""),{onclick:()=>{if(!n)return e(oa());let t=jn([x("h3",C("menu.newq")),x("p",C("menu.newwarn")),x("div.row",x("button.btn.ghost",{onclick:()=>t.close()},C("cancel")),x("button.btn",{onclick:()=>{t.close(),e(oa())}},C("menu.start")))])}},n?C("menu.new"):C("menu.start")),x("button.btn.ghost",{onclick:()=>Qc("work")},"\u{1F5BC} "+C("menu.showroom")),x("button.btn.ghost",{onclick:wd},"\u2699 "+C("menu.settings")),x("small.muted",C("menu.note"))),x("div#toasts.toasts"))}function bM(){let n=jn([x("h3",C("intro.title")),x("div.speech",x("span.av","\u{1F473}\u{1F3FE}\u200D\u2642\uFE0F"),x("div",x("small",C("npc.tayeb")),(()=>{let e=Kn("intro.tayeb");return[x("p",{dir:e.rtl?"rtl":"ltr"},e.text),e.sub?x("p.sub",e.sub):null]})())),x("p",C("intro.body")),x("button.btn",{onclick:()=>n.close()},C("intro.go"))])}function wd(){Z.mode="settings";let n=Z.settings,e=()=>{go(n),Z.saveSettings(),Z.state&&Z.prev==="hub"?Z.showHub():Qr()},t=(s,r,a)=>x("label.field",x("span",s),x("select",{onchange:o=>{let l=o.target.value;r==="quality"&&(l=+l),r==="sound"&&(l=l==="true"),n[r]=l,go(n),fd(n.sound),r==="quality"&&Z.scene.setQuality(l),Z.saveSettings(),wd()}},a.map(([o,l])=>x("option",{value:String(o),selected:String(n[r])===String(o)},l)))),i={ar:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0627\u0644\u0641\u0635\u062D\u0649","ar-SD":"\u0627\u0644\u0633\u0648\u062F\u0627\u0646\u064A\u0629",en:"English"};Ot("#ui").replaceChildren(x("div.panel",x("h2","\u2699 "+C("menu.settings")),t(C("set.ui"),"ui",hd.map(s=>[s,i[s]])),t(C("set.dlg"),"dlg",hd.map(s=>[s,i[s]])),t(C("set.sub"),"sub",[["off",C("set.off")],["ar",i.ar],["en",i.en]]),t(C("set.digits"),"digits",[["latn","123"],["arab","\u0661\u0662\u0663"]]),t(C("set.sound"),"sound",[[!0,C("set.on")],[!1,C("set.off")]]),t(C("set.quality"),"quality",[[0,C("set.q0")],[1,C("set.q1")],[2,C("set.q2")]]),x("p.muted",C("set.sample")),Ts({g:"f",name:0},Kn("dlg.ask")),x("a.btn.ghost",{href:"privacy.html",style:{textAlign:"center",textDecoration:"none"}},C("set.privacy")),x("button.btn",{onclick:e},C("back"))),x("div#toasts.toasts"))}var Ed={clear:"\u2600\uFE0F",dust:"\u{1F32A}\uFE0F",rain:"\u{1F327}\uFE0F"};function Hn(){let n=Z.state;Z.prev="hub";let e=[["orders","orders"],["shop","shop"],["market","market"],["business","business"]],t=x("div.hub-body");({orders:EM,shop:AM,market:RM,business:CM})[Z.tab](t,n),Ot("#ui").replaceChildren(x("div.hub",x("div.hub-top",x("div.cash","\u{1F4B5} "+yt(n.cash)),x("div.meta",x("span",`${C("hub.day")} ${Ze(n.day)}`),x("span",`${Ed[n.today.weather]} ${C("season."+as(n.day))}`),x("span","\u2B50 "+C("rank."+ar(n)))),x("div.hub-btns",x("button.icon-btn",{onclick:()=>Qc("work")},"\u{1F5BC}"),x("button.icon-btn",{onclick:wd},"\u2699"),x("button.icon-btn",{onclick:()=>{Z.saveGame(),Qr()}},"\u23CF"))),t,x("div.tabs",e.map(([i,s])=>x("button"+(i===Z.tab?".on":""),{onclick:()=>Z.showHub(i)},_i(s,"tab-ic"),x("small",C("tab."+i)))))),x("div#toasts.toasts"))}var SM=n=>(Xt.ui==="en"?rs[n.g+"En"]:rs[n.g])[n.name],vo=(n,e=72)=>{let t=es(n,96);return t.className="thumb",t.style.width=e+"px",t},Jc=n=>`${C("size."+n.sizeKey)} ${Ze(n.w,1)}\xD7${Ze(n.h,1)} ${C("unit.m")}`,wM=n=>`${Ze(Math.floor(n))}:${String(Math.round(n%1*60)).padStart(2,"0")}`;function EM(n,e){let t=ki(e.day),i=or(e.day),s=e.hour>=mt.dayEnd-1;n.append(x("div.card.day",x("b",Z.dateLabel(t)),x("div.chips",x("span.chip","\u{1F550} "+wM(Math.min(e.hour,23.75))),x("span.chip",Ed[e.today.weather]+" "+C("weather."+e.today.weather)),i?x("span.chip.hot","\u{1F319} "+C("occ."+i)):null,e.sp>0?x("span.chip.hot",{onclick:()=>Z.showHub("business")},"\u{1F393} "+C("hub.sp",{n:Ze(e.sp)})):null),e.today.weather!=="clear"?x("small",C("weatherd."+e.today.weather)):null,e.today.events.map(r=>x("small.ev","\u2022 "+C("ev."+r))))),e.offers.length&&n.append(x("h3",C("orders.offers")),e.offers.map((r,a)=>{let o=e.rugs.find(l=>l.id===r.rugId);return x("div.card.row",vo(o.spec,56),x("div.grow",Ts({g:r.g,name:r.buyer},Kn(r.haggle?"dlg.buyhaggle":"dlg.buy",{n:yt(r.price)})),x("small.muted",C("market.listed",{n:yt(o.price)}))),x("div.col",x("button.btn.sm",{onclick:()=>{vh(e,a),Sn.coin(),Kc(o),Z.saveGame(),Z.checkAchievements(),Hn()}},C("accept")),x("button.btn.sm.ghost",{onclick:()=>{e.offers.splice(a,1),Hn()}},C("decline"))))})),n.append(x("h3",C("orders.title"))),e.orders.length||n.append(x("p.muted",C("orders.none")));for(let r of e.orders)n.append(x("div.card.row.order",{onclick:()=>Sd(r)},vo(r.spec),x("div.grow",x("b",`${r.g==="m"?"\u{1F473}\u{1F3FE}\u200D\u2642\uFE0F":"\u{1F9D5}\u{1F3FE}"} ${SM(r)}`),x("small",`${C("arch."+r.arch)} \u2022 ${C("dist."+r.district)}`),x("small",Jc(r.spec)),x("div.chips",r.rush?x("span.chip.hot","\u23F1 "+C("job.rush")):null,x("span.chip",Hc(r.expires,"days")))),x("div.price",x("small",C("orders.offer")),x("b",yt(r.fair)))));n.append(x("button.btn.end",{onclick:TM},(s?"\u{1F319} ":"")+C("hub.endday"))),Z.lastReplay&&n.append(x("button.btn.ghost",{onclick:()=>Md(Z.lastReplay.spec,Z.lastReplay.rec,()=>Z.showHub())},"\u{1F3AC} "+C("showroom.watch")))}function Sd(n){let e=Z.state,t=Ui[n.spec.material],i=aa(e,n),s=n.fair,r=kn(e,"diagnosis"),a=h=>ni.filter(u=>Ds(e,u)).sort((u,f)=>yn[f].compat[h]-yn[u].compat[h])[0],o=Kn(n.rush?"dlg.rush":t.delicate?"dlg.delicate":"dlg.ask"),l=x("b",yt(s)),c=jn([Ts(n,o),x("div.info",vo(n.spec,84),x("div.grow",x("div.rl",x("span",C("job.size")),x("b",Jc(n.spec))),x("div.rl",x("span",C("job.material")),x("b",Z.matLabel(n))),x("div.rl",x("span",C("job.stains")),x("b",n.spec.stains.length?r?n.spec.stains.map(h=>`${C("stain."+h.type)} \u2192 ${C("chem."+a(h.type))}`).join("\u060C "):Hc(n.spec.stains.length,"stains"):C("job.nostains"))),x("div.rl",x("span",C("job.dye")),x("b"+(n.tested&&n.spec.unstable?".bad":""),n.tested?C(n.spec.unstable?"job.unstable":"job.stable"):"\u061F")),x("div.rl",x("span",C("job.deadline")),x("b",C("job.hours",{n:Ze(n.deadline)}))),i?x("div.rl",x("span",C("job.travel")),x("b",C("job.hours",{n:Ze(i,2)}))):null)),n.requests.length?x("div.chips",n.requests.map(h=>x("span.chip","\u{1F4CC} "+C("req."+h)))):null,n.tested?null:x("button.btn.ghost.sm",{onclick:()=>{n.tested=!0,n.inspected=!0,e.hour+=.25,c.close(),Sd(n),n.spec.unstable&&(Sn.bad(),Qt(C("job.unstablewarn"),"warn",6e3))}},"\u{1F9EA} "+C("job.test")),x("div.quote",x("span",C("job.quote")),l,kn(e,"haggle")?x("small",C("job.budget",{n:yt(n.maxBudget)})):x("small",C("job.fair",{n:yt(n.fair)}))),x("input",{type:"range",min:Math.round(n.fair*.6/500)*500,max:Math.round(n.fair*1.7/500)*500,step:500,value:s,oninput:h=>{s=+h.target.value,l.textContent=yt(s)}}),x("div.row",x("button.btn.ghost",{onclick:()=>c.close()},C("back")),x("button.btn.ghost",{onclick:()=>{e.orders=e.orders.filter(h=>h!==n),c.close(),Hn()}},C("decline")),x("button.btn",{onclick:()=>{if(e.hour>=mt.dayEnd-1){Qt(C("job.toolate"),"warn");return}let h=Ro(e,n,s);if(c.close(),h.result==="accept")n.price=h.price,jr(n);else if(h.result==="leave")bm(n);else{let u=jn([Ts(n,Kn("dlg.counter",{n:yt(h.price)})),x("div.col",x("button.btn",{onclick:()=>{u.close(),n.price=h.price,jr(n)}},C("job.takecounter",{n:yt(h.price)})),x("button.btn.ghost",{onclick:()=>{u.close(),Ro(e,n,s,!0).result==="accept"?(Qt(Kn("dlg.fine").text,"good"),n.price=s,jr(n)):bm(n)}},C("job.firm",{n:yt(s)})),x("button.btn.ghost",{onclick:()=>{u.close(),Sd(n)}},C("back")))])}}},C("job.offer")))],{dismiss:!0})}function bm(n){let e=Z.state;e.orders=e.orders.filter(t=>t!==n),e.rep[Oi[n.arch].track]-=.3,Sn.bad(),Hn(),jn([Ts(n,Kn("dlg.leave")),x("button.btn",{onclick:t=>t.target.closest(".modal-wrap").remove()},C("ok"))]),Z.saveGame()}function TM(){let n=Z.state,e=jn([x("h3",C("hub.endday")),x("p",C("hub.endq")),x("div.row",x("button.btn.ghost",{onclick:()=>e.close()},C("cancel")),x("button.btn",{onclick:()=>{e.close();let t=hh(n);Z.saveGame(),Z.checkAchievements(),Hn();let i=[];t.staffIncome&&i.push(["rep.staff",t.staffIncome]),t.wages&&i.push(["rep.wages",-t.wages]),t.rent&&i.push(["rep.rent",-t.rent]),t.insurance&&i.push(["rep.insurance",-t.insurance]),t.sandouq&&i.push(["rep.sandouq",-t.sandouq]),t.payout&&i.push(["rep.payout",t.payout]);let s=jn([x("h3",`${C("hub.day")} ${Ze(n.day)}`),x("p",Z.dateLabel(ki(n.day))),i.map(([r,a])=>x("div.rl"+(a<0?".bad":""),x("span",C(r)),x("b",(a<0?"\u2212":"+")+yt(Math.abs(a))))),t.rentMissed?x("div.note.bad",C("rep.missed")):null,t.evicted?x("div.note.bad",C("rep.evicted")):null,t.quit?x("div.note.bad",C("rep.quit")):null,x("div.chips",x("span.chip",Ed[n.today.weather]+" "+C("weather."+n.today.weather))),n.today.events.map(r=>x("small.ev","\u2022 "+C("ev."+r))),x("button.btn",{onclick:()=>s.close()},C("continue"))])}},C("hub.sleep")))])}function rr(n,e,t,i){let s=Z.state;return x("button.btn.sm"+(s.cash>=n&&e?"":".off"),{onclick:()=>{e&&(t()?(Sn.coin(),Z.saveGame(),Z.checkAchievements(),Hn()):(Sn.bad(),Qt(C("shop.nocash"),"warn")))}},i||yt(n))}function AM(n,e){n.append(x("h3",C("shop.supplies")),e.today.events.includes("discount")?x("div.note.good",C("ev.discount")):null);for(let t of ni){let i=Ds(e,t);n.append(x("div.card.row",_i("chem","big ic-card"),x("div.grow",x("b",C("chem."+t)),x("small",C("chemd."+t)),x("small.muted",`pH ${Ze(yn[t].ph,yn[t].ph%1?1:0)} \u2022 ${C("shop.stock",{n:Ze(Math.round(e.stock[t]||0))})}`)),i?rr(Co(e,t),!0,()=>uh(e,t)):x("small.lock","\u{1F512} "+(t==="acid"?C("shop.needskill"):C("shop.needlevel",{n:Ze(yn[t].unlock)})))))}n.append(x("h3",C("shop.tools")));for(let t in Bn)Bn[t].price&&n.append(x("div.card.row",_i(t,"big ic-card"),x("div.grow",x("b",C("tool."+t)),x("small",C("toold."+t))),e.tools[t]?x("small.own","\u2713 "+C("shop.owned")):rr(Bn[t].price,!0,()=>Po(e,t))));e.tools.rotary&&n.append(x("div.card.row",x("span.big","\u{1F527}"),x("div.grow",x("b",C("shop.service")),is(e.machine.cond,e.machine.cond>.5?"good":e.machine.cond>.3?"mid":"bad"),x("small",C("shop.serviced"))),rr(mt.machineService,e.machine.cond<.95,()=>dh(e)))),n.append(x("h3",C("shop.gear")));for(let t in na)n.append(x("div.card.row",x("span.big","\u{1F4E6}"),x("div.grow",x("b",C("gear."+t)),x("small",C("geard."+t))),e.gear[t]?x("small.own","\u2713 "+C("shop.owned")):rr(na[t].price,!0,()=>Po(e,t))))}function Kc(n){let e=Z.gallery(),t=e.find(i=>i.rugId===n.id);t&&(t.status=n.status,t.price=n.soldFor||n.price,Z.setGallery(e))}function RM(n,e){if(e.premises==="home"){n.append(x("div.card",x("b",C("market.locked")),x("small",C("market.lockedd"))));return}n.append(x("h3",C("market.buy"))),e.market.length||n.append(x("p.muted",C("market.none")));for(let i of e.market)n.append(x("div.card.row",vo(i.spec,56),x("div.grow",x("b",`${C("pat."+i.spec.pattern)} \u2022 ${C("mat."+i.spec.material)}`),x("small",Jc(i.spec)),x("small.muted",C("market.value",{n:yt(i.value)}))),rr(i.cost,!0,()=>_h(e,i.id))));n.append(x("h3",C("market.mine")));let t=e.rugs.filter(i=>i.status!=="sold");t.length||n.append(x("p.muted",C("market.empty")));for(let i of t){let s;if(!i.clean)s=x("button.btn.sm",{onclick:()=>{if(e.hour>=mt.dayEnd-1)return Qt(C("job.toolate"),"warn");let r=i.spec.w*i.spec.h;jr({id:++e.jobNo,own:!0,rugId:i.id,spec:i.spec,requests:[],rush:!1,par:Ao(i.spec),waterBudget:Math.round(r*9),deadline:99,value:i.value,arch:"budget",g:"m",name:0,district:"nakheel",inspected:!0})}},C("market.clean"));else if(i.status==="for-sale")s=x("button.btn.sm.ghost",{onclick:()=>{i.status="gallery",Kc(i),Z.saveGame(),Hn()}},C("market.unlist"));else{let r=lr(e,i),a=r,o=x("input.price-in",{type:"number",step:500,min:500,value:r,oninput:l=>{a=Math.round(+l.target.value/500)*500}});s=x("div.col",o,x("button.btn.sm",{onclick:()=>{Io(e,i.id,a)&&(Kc(i),Z.saveGame(),Hn())}},C("showroom.sell")))}n.append(x("div.card.row",vo(i.spec,56),x("div.grow",x("b",`${C("pat."+i.spec.pattern)} \u2022 ${C("mat."+i.spec.material)}`),x("small",Jc(i.spec)),x("small.muted",i.clean?`${"\u2605".repeat(i.stars||1)} \u2022 ${i.status==="for-sale"?C("market.listed",{n:yt(i.price)}):C("market.suggest",{n:yt(lr(e,i))})}`:C("market.dirty",{n:yt(i.cost)}))),s))}}function CM(n,e){let t=Xt.ui==="en"?"en":"ar",i=x("img.brand",{src:ws(e.brand,128,t).toDataURL(),alt:""});n.append(x("div.card",i,x("div.rl",x("span",C("biz.rank")),x("b",C("rank."+ar(e)))),is(Bi(e)/(ia[Math.min(6,ar(e)+1)]||1)),["household","premium","commercial","community"].map(a=>x("div.rl",x("span",C("track."+a)),x("b",Ze(e.rep[a],1)))),x("div.rl",x("span",C("biz.level")),x("b",`${Ze(e.level)} \u2022 ${Ze(e.xp)}/${Ze(150*(e.level+1))}`)),x("button.btn.sm.ghost",{onclick:PM},"\u{1F3A8} "+C("biz.brand")))),n.append(x("h3",C("biz.premises")));for(let a in mt.premises){let o=mt.premises[a],l=a===e.premises,c=Bi(e)>=(o.needRep||0);n.append(x("div.card.row",x("span.big",a==="home"?"\u{1F3E0}":a==="stall"?"\u{1F3DA}":a==="workshop"?"\u{1F3ED}":"\u{1F3EC}"),x("div.grow",x("b",C("prem."+a)),x("small",C("premd."+a)),o.rent?x("small.muted",C("biz.rent",{r:yt(o.rent),d:yt(o.deposit),n:Ze(mt.rentEveryDays)})):null),l?x("small.own","\u2713 "+C("biz.here")+(o.rent?` \u2022 ${C("biz.due",{n:Ze(Math.max(0,e.rentDue-e.day))})}`:"")):a==="home"?null:c?rr(o.deposit+o.rent,!0,()=>fh(e,a)):x("small.lock","\u{1F512} "+C("biz.needrep",{n:Ze(o.needRep)}))))}n.append(x("h3",C("biz.staff")));let s=mt.premises[e.premises].racks;for(let a of["helper","cleaner"])n.append(x("div.card.row",x("span.big",a==="helper"?"\u{1F9D1}\u{1F3FE}\u200D\u{1F527}":"\u{1F477}\u{1F3FE}"),x("div.grow",x("b",C("staff."+a)),x("small",C("staffd."+a,{w:yt(mt[a+"Wage"])})),e.staff[a]?is(e.staff[a].skill/100,"good"):null),e.staff[a]?x("button.btn.sm.ghost",{onclick:()=>{delete e.staff[a],Z.saveGame(),Hn()}},C("staff.fire")):s?rr(mt[a+"Hire"],!0,()=>ph(e,a)):x("small.lock","\u{1F512} "+C("staff.need"))));n.append(x("h3",C("biz.finance")));let r=e.sandouq;n.append(x("div.card.row",x("span.big","\u{1F91D}"),x("div.grow",x("b",C("fin.sandouq")),x("small",C("fin.sandouqd",{n:yt(5e4),m:Ze(6),tot:yt(3e5)})),r?x("small.muted",C("fin.sandouqs",{p:Ze(r.paid),m:Ze(r.members),k:Ze(r.turn)})):null),r?x("small.own",r.received?"\u2713 "+C("fin.received"):"\u23F3"):e.premises==="home"?x("small.lock","\u{1F512} "+C("staff.need")):x("button.btn.sm",{onclick:()=>{gh(e),Z.saveGame(),Hn()}},C("fin.join")))),n.append(x("div.card.row",x("span.big","\u{1F6E1}"),x("div.grow",x("b",C("fin.insurance")),x("small",C("fin.insuranced",{n:yt(mt.insurance)}))),e.premises==="home"?x("small.lock","\u{1F512} "+C("staff.need")):x("button.btn.sm"+(e.insured?".ghost":""),{onclick:()=>{xh(e),Z.saveGame(),Hn()}},e.insured?C("fin.cancel"):C("fin.buy")))),n.append(x("h3",`${C("biz.skills")} (${Ze(e.sp)})`));for(let a in Ps)n.append(x("div.card.row",x("span.big",{craft:"\u{1F9F5}",business:"\u{1F4BC}",ops:"\u2699\uFE0F"}[Ps[a].tree]),x("div.grow",x("b",C("skill."+a)),x("small",C("skilld."+a))),e.skills[a]?x("small.own","\u2713"):x("button.btn.sm"+(e.sp>=Ps[a].cost?"":".off"),{onclick:()=>{mh(e,a)?(Sn.good(),Z.saveGame(),Hn()):Qt(C("biz.nosp"),"warn")}},"\u{1F393} "+Ze(Ps[a].cost))));n.append(x("h3",C("biz.ach")),x("div.card",vM.map(a=>x("div.rl"+(e.ach[a]?"":".dim"),x("span",(e.ach[a]?"\u{1F3C6} ":"\u25AB ")+C("ach."+a)),x("b",e.ach[a]?`${C("hub.day")} ${Ze(e.ach[a])}`:""))))),n.append(x("h3",C("biz.ledger")),x("div.card.ledger",e.ledger.slice(-25).reverse().map(a=>x("div.rl"+(a.a<0?".bad":""),x("span",`${Ze(a.d)} \u2022 ${C("tx."+a.t)} ${a.r&&a.r[0]==="#"?a.r:""}`),x("b",(a.a<0?"\u2212":"+")+Ze(Math.abs(a.a))),x("small",Ze(a.b))))))}function PM(){let n=Z.state,e={...n.brand},t=x("img.brand"),i=()=>{t.src=ws(e,128,Xt.ui==="en"?"en":"ar").toDataURL()},s=(o,l,c,h)=>x("div.seg",x("small",o),Array.from({length:l},(u,f)=>x("button"+(e[c]===f?".on":""),{onclick:p=>{e[c]=f,[...p.target.parentElement.querySelectorAll("button")].forEach((d,_)=>d.classList.toggle("on",_===f)),i()}},h(f))));i();let r=n.stats.jobs===0,a=jn([x("h3","\u{1F3A8} "+C("biz.brand")),t,x("label.field",x("span",C("brand.ar")),x("input",{value:e.nameAr,maxLength:24,dir:"rtl",oninput:o=>{e.nameAr=o.target.value,i()}})),x("label.field",x("span",C("brand.en")),x("input",{value:e.nameEn,maxLength:24,dir:"ltr",oninput:o=>{e.nameEn=o.target.value,i()}})),s(C("brand.icon"),po.length,"icon",o=>po[o]),s(C("brand.palette"),Ls.length,"palette",o=>x("i.sw",{style:{background:`linear-gradient(135deg, ${Ls[o][0]} 50%, ${Ls[o][2]} 50%)`}})),s(C("brand.sign"),3,"sign",o=>["\u25A2","\u2B2D","\u25AD"][o]),x("div.row",x("button.btn.ghost",{onclick:()=>a.close()},C("cancel")),x("button.btn",{onclick:()=>{yh(n,e,r)?(a.close(),Z.saveGame(),Hn()):Qt(C("shop.nocash"),"warn")}},r?C("save"):`${C("save")} \u2022 ${yt(mt.rebrandFee)}`))])}function Qc(n){Z.mode="showroom";let e=Z.gallery().reverse(),t=()=>Z.state&&Z.prev==="hub"?Z.showHub():Qr(),i=["work","market","wardrobe","community"],s=x("div.hub-body");if(n==="work"||n==="market"){let r=n==="market"?e.filter(c=>c.ownership==="owned"):e,a=r.filter(c=>c.score.stars===5),o=r.filter(c=>c.score.stars<5),l=c=>x("button.gcard"+(c.score.stars===5?".gold":""),{onclick:()=>wm(c,n)},x("img",{src:c.after,alt:""}),x("span.stars","\u2605".repeat(c.score.stars)),c.status==="sold"?x("span.sold",C("showroom.sold")):c.status==="for-sale"?x("span.sale",yt(c.price)):null);r.length||s.append(x("p.muted.center",C(n==="market"?"showroom.nomarket":"showroom.empty"))),a.length&&s.append(x("h3.goldh","\u2726 "+C("showroom.golden")),x("div.grid",a.map(l))),o.length&&s.append(a.length?x("h3",C("showroom.myWork")):null,x("div.grid",o.map(l)))}else s.append(x("div.card",x("b",C("showroom."+n)),x("small",C("showroom."+n+"d"))));Ot("#ui").replaceChildren(x("div.hub.hall",x("div.hub-top",x("div.cash","\u{1F5BC} "+C("showroom.title")),x("div.meta",x("span",Hc(e.length,"rugs"))),x("div.hub-btns",x("button.icon-btn",{onclick:t},"\u2715"))),s,x("div.tabs",i.map(r=>x("button"+(r===n?".on":""),{onclick:()=>Qc(r)},x("span",{work:"\u{1F5BC}",market:"\u{1F4B0}",wardrobe:"\u{1F454}",community:"\u{1F30D}"}[r]),x("small",C("showroom."+(r==="work"?"myWork":r))))))),x("div#toasts.toasts"))}function wm(n,e){let t=Z.scene;Z.mode="show3d";let i=ha({...n.spec,dust:0,soil:0,deep:0,stains:[]});for(let h=0;h<i.n;h++)i.napX[h]=0,i.napY[h]=.8;t.setEnv("hall"),t.setLight(12,"clear",!0),t.setView("show"),t.setTool(null),t.setRug(i,es(n.spec)),t.resize();let s=As.get(Zc+n.id),r=Z.state,a=r&&n.rugId?r.rugs.find(h=>h.id===n.rugId):null,o=n.customer?(Xt.ui==="en"?rs[n.customer.g+"En"]:rs[n.customer.g])[n.customer.name]:null,l=new Date(n.completedAt.gregorian+"T00:00:00Z"),c=()=>Qc(e);Ot("#ui").replaceChildren(x("div.show-card",x("div.row",x("b.grow",`${C("pat."+n.pattern)} \u2022 ${C("mat."+n.material)}`),x("span.stars","\u2605".repeat(n.score.stars)),x("button.icon-btn",{onclick:c},"\u2715")),x("small",`${Ze(n.sizeCm.w)}\xD7${Ze(n.sizeCm.h)} ${C("unit.cm")} \u2022 ${C("showroom.score",{n:Ze(n.score.total)})} \u2022 ${Ze(n.stats.minutes,1)} ${C("unit.min")} \u2022 ${Ze(n.stats.waterL)} ${C("unit.l")}`),x("small.muted",`${Z.dateLabel(l)} \u2022 ${C("hub.day")} ${Ze(n.completedAt.gameDay)} \u2022 ${C("season."+n.completedAt.season)}`),o?x("small",`${C("showroom.customer")}: ${o} \u2014 ${C("story."+n.customer.arch)}`):x("small",C("showroom.owned")),_d(n.before,n.after,n.spec),x("div.row",s?x("button.btn.sm",{onclick:()=>{try{Md(n.spec,JSON.parse(s),()=>wm(n,e))}catch{Qt(C("tl.unsupported"),"warn")}}},"\u{1F3AC} "+C("showroom.watch")):null,a&&a.clean&&a.status==="gallery"?x("button.btn.sm",{onclick:()=>{Io(r,a.id,lr(r,a)),Kc(a),Z.saveGame(),Qt(C("market.listed",{n:yt(a.price)}),"good"),c()}},"\u{1F4B0} "+C("showroom.sell")):null,n.status==="sold"?x("span.sold",C("showroom.sold")):null)),x("div#toasts.toasts"))}document.fonts&&document.fonts.ready?document.fonts.ready.then(jc,jc):jc();"serviceWorker"in navigator&&location.protocol==="https:"&&!window.AndroidBridge&&navigator.serviceWorker.register("sw.js").catch(()=>{});})();
