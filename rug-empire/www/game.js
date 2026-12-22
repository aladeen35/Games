(()=>{var cp=Object.defineProperty;var hp=(n,e)=>{for(var t in e)cp(n,t,{get:e[t],enumerable:!0})};var fi={polypropylene:{tolerance:.9,release:1,maxPH:12,absorb:.55,dry:1.4,fast:.95,shrink:0,pile:.5,deep:.5,value:1},polyester:{tolerance:.8,release:.95,maxPH:11,absorb:.65,dry:1.2,fast:.9,shrink:0,pile:.65,deep:.6,value:1.1},cotton:{tolerance:.6,release:.85,maxPH:10,absorb:1,dry:.8,fast:.6,shrink:.3,pile:.12,deep:.35,value:1.2},wool:{tolerance:.45,release:.75,maxPH:8.6,absorb:1.2,dry:.6,fast:.55,shrink:.6,pile:.75,deep:.8,value:1.8,delicate:!0},handwoven:{tolerance:.32,release:.7,maxPH:8.2,absorb:1.1,dry:.6,fast:.35,shrink:.5,pile:.4,deep:.6,value:3,delicate:!0},shag:{tolerance:.7,release:.6,maxPH:11,absorb:1.4,dry:.5,fast:.9,shrink:0,pile:1.7,deep:1,value:1.4}},pi=["tea","grease","juice","ink","henna","protein","old"],gr={tea:{color:[.42,.25,.1],heatSets:!1,maxRemove:1},grease:{color:[.3,.27,.16],heatSets:!1,maxRemove:1,warmHelps:!0},juice:{color:[.75,.2,.35],heatSets:!1,maxRemove:1},ink:{color:[.1,.12,.4],heatSets:!1,maxRemove:.95},henna:{color:[.55,.22,.05],heatSets:!0,maxRemove:.85},protein:{color:[.62,.55,.4],heatSets:!0,maxRemove:1},old:{color:[.33,.28,.22],heatSets:!1,maxRemove:.75}},Bn=["shampoo","alkaline","enzyme","solvent","oxy","acid"],dn={shampoo:{ph:7,soil:1,foam:1,dwellOpt:4,dwellMax:1200,price:3e3,unlock:0,compat:{tea:.25,grease:.35,juice:.3,ink:.05,henna:.05,protein:.3,old:.15}},alkaline:{ph:11,soil:1.35,foam:.7,dwellOpt:6,dwellMax:45,price:4500,unlock:0,compat:{tea:.3,grease:.9,juice:.25,ink:.15,henna:.05,protein:.35,old:.4}},enzyme:{ph:8,soil:.5,foam:.2,dwellOpt:14,dwellMax:90,price:6e3,unlock:1,compat:{tea:.5,grease:.3,juice:.3,ink:.02,henna:.05,protein:.95,old:.5}},solvent:{ph:7,soil:.2,foam:0,dwellOpt:5,dwellMax:40,price:7e3,unlock:1,compat:{tea:.05,grease:.8,juice:.05,ink:.9,henna:.3,protein:.05,old:.3}},oxy:{ph:9.5,soil:.6,foam:.3,dwellOpt:10,dwellMax:50,price:6500,unlock:2,compat:{tea:.9,grease:.1,juice:.85,ink:.1,henna:.55,protein:.2,old:.5}},acid:{ph:4.5,soil:0,foam:0,dwellOpt:2,dwellMax:120,price:5e3,unlock:3,rinseAid:!0,compat:{tea:.1,grease:0,juice:.05,ink:0,henna:0,protein:0,old:.05}}},Au=[["oxy","acid"],["alkaline","acid"],["oxy","solvent"]],Ru=1e3,Mn={beater:{slot:"dry",kind:"dry",radius:.16,power:.8,price:0,tier:0},vacuum:{slot:"dry",kind:"dry",radius:.2,power:2.2,price:6e4,tier:1,electric:!0},bucket:{slot:"spray",kind:"spray",radius:.2,flow:.35,rate:1.1,wash:0,price:0,tier:0},hose:{slot:"spray",kind:"spray",radius:.24,flow:.5,rate:1.8,wash:.05,price:35e3,tier:1},washer:{slot:"spray",kind:"spray",radius:.17,flow:.3,rate:1.6,wash:.5,price:22e4,tier:2,electric:!0},chem:{slot:"chem",kind:"chem",radius:.2,rate:1.4,mlps:22,price:0,tier:0},brush:{slot:"brush",kind:"agitate",radius:.13,power:.55,harsh:.55,deep:.25,price:0,tier:0},softbrush:{slot:"brush",kind:"agitate",radius:.15,power:.6,harsh:.25,deep:.25,price:4e4,tier:1},rotary:{slot:"rotary",kind:"agitate",radius:.24,power:1.5,harsh:.85,deep:1,price:18e4,tier:1,electric:!0,machine:!0},squeegee:{slot:"extract",kind:"extract",radius:.2,rate:1.6,floor:.38,push:.7,price:0,tier:0},wetvac:{slot:"extract",kind:"extract",radius:.2,rate:2.4,floor:.14,price:15e4,tier:1,electric:!0},comb:{slot:"groom",kind:"groom",radius:.22,price:0,tier:0}},La=["dry","spray","chem","brush","rotary","extract","groom"],xr={meter:{price:3e4},fans:{price:9e4},trolley:{price:25e3},tuktuk:{price:65e4},generator:{price:26e4},tank:{price:7e4},loupe:{price:2e4}},it={startCash:6e4,jobBase:{S:8e3,M:15e3,L:25e3},delicateFee:5e3,rushPct:30,rentDeposit:5e5,premises:{home:{rent:0,deposit:0,jobsPerDay:2,indoor:!1},stall:{rent:6e4,deposit:2e5,jobsPerDay:3,indoor:!0,needRep:15},workshop:{rent:12e4,deposit:5e5,jobsPerDay:4,indoor:!0,needRep:40,racks:!0},centre:{rent:26e4,deposit:12e5,jobsPerDay:5,indoor:!0,needRep:90,racks:!0,showroom:!0}},rentEveryDays:10,fuelPerTrip:1200,electricityPerJob:600,machineService:15e3,helperWage:4500,helperHire:3e4,cleanerWage:9e3,cleanerHire:9e4,notes:[1e4,5e3,1e3,500],rebrandFee:5e3,insurance:8e3,calendarStep:3,dayStart:8,dayEnd:20},_r=[0,10,25,45,75,110,160],yr={prayer:{w:.7,h:1.1,cls:"S"},small:{w:1.2,h:1.7,cls:"S"},runner:{w:.8,h:2.6,cls:"M"},medium:{w:1.6,h:2.3,cls:"M"},large:{w:2,h:2.9,cls:"L"},hall:{w:2.5,h:3.4,cls:"L"}},Cu=["medallion","kilim","geo","prayer","stripes","bursh","floral"],mi={budget:{track:"household",budget:.85,patience:.8,expect:65,sizes:["small","medium","runner"],mats:["polypropylene","polyester","cotton"],weight:5,minRep:0},family:{track:"household",budget:1.1,patience:.5,expect:75,sizes:["medium","large","hall"],mats:["polypropylene","polyester","shag","wool"],weight:4,minRep:0,rush:.6},professional:{track:"household",budget:1.25,patience:.4,expect:80,sizes:["small","medium","large"],mats:["polyester","shag","wool"],weight:3,minRep:5},repeat:{track:"community",budget:1,patience:.9,expect:70,sizes:["prayer","small","medium"],mats:["polypropylene","cotton","polyester"],weight:3,minRep:8},collector:{track:"premium",budget:2.2,patience:.6,expect:90,sizes:["prayer","small","medium"],mats:["handwoven","wool"],weight:2,minRep:20},office:{track:"commercial",budget:1.4,patience:.6,expect:75,sizes:["runner","large","hall"],mats:["polypropylene","polyester"],weight:2,minRep:30},hotel:{track:"commercial",budget:1.8,patience:.5,expect:85,sizes:["large","hall"],mats:["wool","polyester","shag"],weight:1.5,minRep:55},mosque:{track:"community",budget:1.2,patience:.8,expect:80,sizes:["runner","hall","prayer"],mats:["polypropylene","wool"],weight:1.5,minRep:35}},Fi={m:["\u0639\u062B\u0645\u0627\u0646","\u0627\u0644\u0637\u064A\u0628","\u0645\u062D\u0645\u062F \u0623\u062D\u0645\u062F","\u0628\u0643\u0631\u064A","\u0627\u0644\u0635\u0627\u062F\u0642","\u0639\u0628\u062F \u0627\u0644\u0631\u062D\u064A\u0645","\u0645\u062C\u062F\u064A","\u0647\u0627\u0634\u0645","\u0623\u0646\u0648\u0631","\u0625\u0628\u0631\u0627\u0647\u064A\u0645","\u062E\u0627\u0644\u062F","\u0627\u0644\u0641\u0627\u062A\u062D"],f:["\u0641\u0627\u0637\u0645\u0629","\u0622\u0645\u0646\u0629","\u0633\u0644\u0645\u0649","\u0625\u062E\u0644\u0627\u0635","\u0646\u0641\u064A\u0633\u0629","\u0647\u062F\u0649","\u0633\u0627\u0631\u0629","\u0645\u0647\u0627","\u0632\u064A\u0646\u0628","\u0631\u062D\u0627\u0628","\u0633\u0645\u064A\u0629","\u0639\u0648\u0627\u0637\u0641"],mEn:["Osman","Eltayeb","Mohamed Ahmed","Bakri","Elsadig","Abdelrahim","Magdi","Hashim","Anwar","Ibrahim","Khalid","Elfatih"],fEn:["Fatima","Amna","Salma","Ikhlas","Nafisa","Huda","Sara","Maha","Zeinab","Rihab","Sumaya","Awatif"]},Da={nakheel:{travel:.5,minRep:0},souq:{travel:.75,minRep:0},abraj:{travel:1,minRep:10},wersha:{travel:.75,minRep:20},daffa:{travel:1.25,minRep:30},atraf:{travel:1.5,minRep:0}},vr={cool:{months:[11,12,1,2],temp:.9,humid:.2,rain:0,dust:.08,demand:1},hot:{months:[3,4],temp:1.25,humid:.15,rain:0,dust:.18,demand:.9},prerain:{months:[5,6],temp:1.4,humid:.35,rain:.08,dust:.3,demand:1},rainy:{months:[7,8,9,10],temp:1.05,humid:.75,rain:.4,dust:.1,demand:1.25}},ac={powercut:{p:.1},watercut:{p:.08},discount:{p:.08},referral:{p:.08},puncture:{p:.05,needs:"tuktuk"}},Pu=["nochem","savewater","gentle","stainfree","dryfast","tidy"],is={fibre:{tree:"craft",cost:1},diagnosis:{tree:"craft",cost:1},acidrinse:{tree:"craft",cost:2},haggle:{tree:"business",cost:1},marketing:{tree:"business",cost:2},suppliers:{tree:"business",cost:1},upkeep:{tree:"ops",cost:1},drying:{tree:"ops",cost:2}},Iu={buy:.35,sell:1},Lu=9e3,Na={nameAr:"\u0646\u0633\u064A\u062C \u0627\u0644\u062E\u0631\u0637\u0648\u0645",nameEn:"Khartoum Weave",icon:0,palette:0,sign:0},ss=[["#1c2452","#f1e3c6","#1fa6a0","#c47a3d"],["#5a1622","#f6e7cf","#d4a23a","#1d3b4f"],["#0f3d3a","#f3ecd9","#e08a2c","#7b2d26"],["#2b2b2b","#f4efe6","#c9a24b","#3d6b8c"]];var Cc={};hp(Cc,{CHEM_IDS:()=>Bn,SAVE_KEY:()=>cc,SAVE_VERSION:()=>lc,acceptOffer:()=>Ec,bookPayment:()=>wr,buyChem:()=>xc,buyItem:()=>Ba,buyUsedRug:()=>Tc,canAfford:()=>fp,chemAvailable:()=>rs,dateOf:()=>xi,endDay:()=>gc,env:()=>uc,genJob:()=>Du,genSpec:()=>fc,has:()=>_n,hijri:()=>Sr,hire:()=>vc,joinSandouq:()=>bc,learnSkill:()=>Mc,listRug:()=>ka,load:()=>Rc,migrate:()=>Nu,negotiate:()=>Fa,newGame:()=>br,occasion:()=>Ts,parTime:()=>Ua,rank:()=>ws,rebrand:()=>wc,rentPremises:()=>yc,rugValue:()=>pc,save:()=>Ac,seasonOf:()=>Oi,serviceMachine:()=>_c,settleJob:()=>mc,skill:()=>bn,startDay:()=>dc,suggestedPrice:()=>Es,supplyPrice:()=>Oa,toggleInsurance:()=>Sc,totalRep:()=>gi,travelHours:()=>Mr,tx:()=>kt});function jn(n){let e=n>>>0,t=()=>{e=e+1831565813>>>0;let i=e;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return t.int=i=>Math.floor(t()*i),t.pick=i=>i[Math.floor(t()*i.length)],t.range=(i,s)=>i+t()*(s-i),t.chance=i=>t()<i,t.weighted=(i,s)=>{let r=0;for(let o of i)r+=s(o);let a=t()*r;for(let o of i)if(a-=s(o),a<=0)return o;return i[i.length-1]},t}var bt=(n,e=0,t=1)=>n<e?e:n>t?t:n;var lc=3,cc="rugempire.save.v1",up=864e5,dp=Date.UTC(2027,0,1);function br(n=Date.now()&2147483647){let e={v:lc,seed:n,rngState:n,cash:0,ledger:[],day:1,hour:it.dayStart,rep:{household:0,premium:0,commercial:0,community:0},xp:0,level:0,sp:0,skills:{},tools:{beater:1,bucket:1,chem:1,brush:1,squeegee:1,comb:1},gear:{},stock:{shampoo:1e3,alkaline:300},machine:{cond:1},premises:"home",rentDue:0,missedRent:0,insured:!1,staff:{},brand:{...Na},orders:[],jobNo:0,rugs:[],market:[],offers:[],sandouq:null,today:{events:[],weather:"clear"},news:[],stats:{jobs:0,perfect:0,earned:0,damaged:0,sold:0,water:0,bestScore:0},ach:{},tutorial:0};return kt(e,"start",it.startCash,"capital"),dc(e,!0),e}function kt(n,e,t,i=""){if(!Number.isInteger(t))throw new Error("SDG amounts must be integers");return n.cash+t<0?!1:(n.cash+=t,n.ledger.push({d:n.day,t:e,a:t,b:n.cash,r:i}),n.ledger.length>300&&n.ledger.splice(0,n.ledger.length-300),t>0&&e!=="start"&&e!=="sandouq"&&(n.stats.earned+=t),!0)}var fp=(n,e)=>n.cash>=e;function hc(n){let e=jn(n.rngState);return n.rngState=n.rngState*1664525+1013904223>>>0,e}var gi=n=>Math.max(0,n.rep.household+n.rep.premium+n.rep.commercial+n.rep.community);function ws(n){let e=gi(n),t=0;for(let i=0;i<_r.length;i++)e>=_r[i]&&(t=i);return t}var _n=(n,e)=>!!(n.tools[e]||n.gear[e]),bn=(n,e)=>!!n.skills[e];function xi(n){return new Date(dp+(n-1)*it.calendarStep*up)}var oc;function Sr(n){try{oc||(oc=new Intl.DateTimeFormat("en-u-ca-islamic-umalqura",{month:"numeric",day:"numeric",year:"numeric",timeZone:"UTC"}));let e={};for(let t of oc.formatToParts(n))e[t.type]=parseInt(t.value,10);if(e.month)return{y:e.year,m:e.month,d:e.day}}catch{}return{y:1448,m:1,d:1}}function Oi(n){let e=xi(n).getUTCMonth()+1;for(let t in vr)if(vr[t].months.includes(e))return t;return"cool"}function Ts(n){let e=Sr(xi(n));return e.m===9&&e.d>=15?"preEid":e.m===9?"ramadan":e.m===10&&e.d<=3?"eid":e.m===12&&e.d<=9?"preAdha":e.m===12&&e.d<=13?"eid":null}function uc(n){let e=vr[Oi(n.day)],t=n.today.weather;return{season:Oi(n.day),weather:t,temp:e.temp*(t==="rain"?.85:1),humid:t==="rain"?.9:e.humid,indoor:it.premises[n.premises].indoor,power:!n.today.events.includes("powercut")||_n(n,"generator"),water:!n.today.events.includes("watercut")||_n(n,"tank")}}function dc(n,e=!1){let t=hc(n),i=vr[Oi(n.day)];if(n.hour=it.dayStart,n.today={events:[],weather:t.chance(i.rain)?"rain":t.chance(i.dust)?"dust":"clear"},!e)for(let o in ac){let l=ac[o];(!l.needs||_n(n,l.needs))&&t.chance(l.p)&&n.today.events.push(o)}let s=Ts(n.day),r=i.demand*(s==="preEid"||s==="preAdha"?1.7:s==="ramadan"?.8:1)*(n.today.events.includes("referral")?1.5:1);n.orders=n.orders.filter(o=>(o.expires-=1)>0);let a=Math.round((it.premises[n.premises].jobsPerDay+(bn(n,"marketing")?1:0))*r*bt(.85+gi(n)/150,.5,1.3));e&&(a=2);for(let o=0;o<a&&n.orders.length<7;o++)n.orders.push(Du(n,t,e&&o===0));if(n.market=[],n.premises!=="home")for(let o=0;o<2+(s?1:0);o++)n.market.push(pp(n,t));n.offers=[];for(let o of n.rugs)if(o.status==="for-sale"){let l=Es(n,o),c=o.price/l,h=(it.premises[n.premises].showroom?.6:.35)*(s?1.4:1);if(!t.chance(h))continue;c<=.9||t.chance(bt(1.5-c))?n.offers.push({rugId:o.id,price:o.price,buyer:t.int(12),g:t.chance(.5)?"m":"f"}):c<1.6&&n.offers.push({rugId:o.id,price:Math.round(Math.min(o.price,l)*t.range(.8,.95)/500)*500,buyer:t.int(12),g:t.chance(.5)?"m":"f",haggle:!0})}}function fc(n,e={}){let t=e.size||n.pick(Object.keys(yr)),i=yr[t],s=e.material||n.pick(Object.keys(fi)),r=e.stains??n.weighted([0,1,2,3],l=>[2,4,3,1][l]),a=[];for(let l=0;l<r;l++)a.push({type:n.weighted(pi,c=>c==="tea"||c==="grease"?3:c==="old"||c==="henna"?1:2),u:n.range(.15,.85),v:n.range(.12,.88),r:n.range(.14,.28),sev:n.range(.55,1)});let o={handwoven:.5,wool:.3,cotton:.25}[s]??.03;return{seed:n.int(1e9),sizeKey:t,w:i.w,h:i.h,material:s,pattern:e.pattern||(t==="prayer"?"prayer":n.pick(Cu)),dust:n.range(.25,.9),soil:n.range(.3,.85),deep:n.range(.15,.7),stains:a,unstable:n.chance(o)}}function Du(n,e,t=!1){let i=gi(n),s=t?"budget":e.weighted(Object.keys(mi).filter(y=>mi[y].minRep<=i),y=>mi[y].weight),r=mi[s],a=fc(e,t?{size:"small",material:"polypropylene",stains:1}:{size:e.pick(r.sizes),material:e.pick(r.mats)});t&&(a.unstable=!1,a.stains[0].type="tea");let o=fi[a.material],l=yr[a.sizeKey].cls,c=Ts(n.day),h=!t&&e.chance((r.rush||.15)+(c==="preEid"||c==="preAdha"?.35:0)),d=it.jobBase[l]+(o.delicate?it.delicateFee:0)+a.stains.length*800;d=Math.round(d*r.budget*(h?1+it.rushPct/100:1)/500)*500;let u=[];if(!t){let y=Pu.filter(g=>(g!=="stainfree"||a.stains.length)&&(g!=="dryfast"||h));if(o.delicate&&e.chance(.6)&&u.push("gentle"),e.chance(.55)){let g=e.pick(y);u.includes(g)||u.push(g)}}let p=a.w*a.h,f=Object.keys(Da).filter(y=>Da[y].minRep<=i);return{id:++n.jobNo,arch:s,g:e.chance(.5)?"m":"f",name:e.int(12),district:t?"nakheel":e.pick(f),spec:a,rush:h,fair:d,maxBudget:Math.round(d*e.range(1.05,1.35)/500)*500,requests:u,deadline:h?8:30,expires:h?1:3,par:Ua(a),waterBudget:Math.round(p*9),value:pc(a),price:0,inspected:!1,tested:!1}}function Ua(n){return Math.round(n.w*n.h*60+n.stains.length*15+40)}function pc(n){return Math.round(n.w*n.h*Lu*fi[n.material].value/500)*500}function Fa(n,e,t,i=!1){let s=mi[e.arch],r=jn(e.id*7919+t+(i?13:0));if(t<=e.maxBudget)return{result:"accept",price:t};let a=t/e.maxBudget-1;if(i){let o=bt(s.patience*.6+gi(n)/200-a*2.2);return r.chance(o)?{result:"accept",price:t}:{result:"leave"}}return a>.15&&r.chance(Math.min(.85,a*(1.6-s.patience)))?{result:"leave"}:{result:"counter",price:Math.round(e.fair*.95/500)*500}}function Mr(n,e){if(e.own||n.premises!=="home"&&!_n(n,"tuktuk"))return 0;let t=_n(n,"tuktuk")?.35:_n(n,"trolley")?.8:1;return Math.round(Da[e.district].travel*2*t*(n.today.events.includes("puncture")?2:1)*4)/4}function mc(n,e,t,i,s,r){let a=mi[e.arch];for(let d in r.chemMl)n.stock[d]=Math.max(0,Math.round((n.stock[d]||0)-r.chemMl[d]));n.stats.water+=Math.round(r.waterL),r.machine&&(n.machine.cond=Math.max(0,n.machine.cond-(bn(n,"upkeep")?.012:.025))),n.hour+=Mr(n,e)+Math.max(.75,i/100),_n(n,"tuktuk")&&Mr(n,e)>0&&kt(n,"fuel",-Math.min(n.cash,it.fuelPerTrip),"#"+e.id),r.electric&&kt(n,"power",-Math.min(n.cash,it.electricityPerJob),"#"+e.id);let o=0,l=0,c=0;if(e.own){let d=n.rugs.find(u=>u.id===e.rugId);d&&(d.clean=!0,d.score=t.total,d.stars=t.stars,d.status="gallery",d.damaged=t.damaged)}else{let d=t.damaged?0:t.total>=70?100:t.total>=55?60:30;o=Math.round(e.price*d/100/500)*500,t.total>=85&&(c=Math.round(e.price*(t.total>=95?.15:.08)/500)*500),t.damaged&&(l=Math.round(e.value*.5*(n.insured?.3:1)/500)*500,n.stats.damaged++);let u=bt((t.total-a.expect)/(t.total<a.expect?5:8),-5,3.5)-(t.damaged?3:0)+(t.total>=70?.3:0);n.rep[a.track]=Math.max(-5,n.rep[a.track]+u)}n.stats.jobs++,t.total>=95&&n.stats.perfect++,n.stats.bestScore=Math.max(n.stats.bestScore,t.total),n.xp+=t.total;let h=!1;for(;n.xp>=150*(n.level+1);)n.xp-=150*(n.level+1),n.level++,n.sp++,h=!0;return n.orders=n.orders.filter(d=>d.id!==e.id),{pay:o,tip:c,claim:l,leveled:h,dryHours:s}}function wr(n,e,t){t.pay+t.tip>0&&kt(n,"job",t.pay+t.tip,"#"+e.id),t.claim>0&&kt(n,"claim",-Math.min(n.cash,t.claim),"#"+e.id)}function gc(n){let e={wages:0,staffIncome:0,rent:0,evicted:!1,sandouq:0,payout:0,insurance:0},t=hc(n);for(let i of["helper","cleaner"])if(n.staff[i]){let s=it[i+"Wage"];if(kt(n,"wage",-s,i)){e.wages+=s;let r=n.staff[i],a=bt(r.skill+t.range(-8,8),40,96),o=Math.round(it.jobBase[i==="helper"?"S":"M"]*(a>=70?1:.7)/500)*500;kt(n,"staffjob",o,i),e.staffIncome+=o,n.rep.household=Math.max(-5,n.rep.household+(a-72)/40),r.skill=Math.min(92,r.skill+.4)}else delete n.staff[i],e.quit=i}if(n.day++,n.premises!=="home"&&n.day>=n.rentDue){let i=it.premises[n.premises];if(kt(n,"rent",-i.rent,n.premises))e.rent=i.rent,n.missedRent=0;else if(++n.missedRent>=2){n.premises="home",n.staff={},n.missedRent=0,e.evicted=!0;for(let s of n.rugs)s.status==="for-sale"&&(s.status="gallery")}else e.rentMissed=!0;if(n.rentDue=n.day+it.rentEveryDays,n.insured&&(kt(n,"insurance",-it.insurance,"")?e.insurance=it.insurance:n.insured=!1),n.sandouq&&n.sandouq.paid<n.sandouq.members){let s=n.sandouq;kt(n,"sandouq",-s.share,"share "+(s.paid+1))?(s.paid++,e.sandouq=s.share):s.missed=(s.missed||0)+1,s.paid===s.turn&&!s.received&&(kt(n,"sandouq",s.share*s.members,"payout"),s.received=!0,e.payout=s.share*s.members),s.paid>=s.members&&(n.sandouq=null)}}return dc(n),e}function Oa(n,e){return Math.round(dn[e].price*(bn(n,"suppliers")?.85:1)*(n.today.events.includes("discount")?.75:1)/50)*50}function rs(n,e){return n.level>=dn[e].unlock&&(e!=="acid"||bn(n,"acidrinse"))}function xc(n,e){return!rs(n,e)||!kt(n,"supplies",-Oa(n,e),e)?!1:(n.stock[e]=(n.stock[e]||0)+Ru,!0)}function Ba(n,e){let t=Mn[e]||xr[e];return!t||_n(n,e)||!kt(n,"equipment",-t.price,e)?!1:(Mn[e]?n.tools[e]=1:n.gear[e]=1,!0)}function _c(n){return kt(n,"service",-it.machineService,"rotary")?(n.machine.cond=1,!0):!1}function yc(n,e){let t=it.premises[e];return!t||e===n.premises||gi(n)<(t.needRep||0)||!kt(n,"deposit",-(t.deposit+t.rent),e)?!1:(n.premises=e,n.rentDue=n.day+it.rentEveryDays,n.missedRent=0,!0)}function vc(n,e){return n.staff[e]||!it.premises[n.premises].racks||!kt(n,"hire",-it[e+"Hire"],e)?!1:(n.staff[e]={skill:e==="helper"?62:76},!0)}function Mc(n,e){let t=is[e];return!t||n.skills[e]||n.sp<t.cost?!1:(n.sp-=t.cost,n.skills[e]=1,!0)}function bc(n,e=5e4){if(n.sandouq||n.premises==="home")return!1;let t=hc(n);return n.sandouq={share:e,members:6,paid:0,turn:2+t.int(3),received:!1},!0}function Sc(n){return n.insured=!n.insured,n.insured}function wc(n,e,t=!1){return!t&&!kt(n,"brand",-it.rebrandFee,"rebrand")?!1:(n.brand={...n.brand,...e},!0)}function pp(n,e){let t=fc(e);t.dust=Math.max(t.dust,.6),t.soil=Math.max(t.soil,.55);let i=pc(t);return{id:"u"+n.day+"-"+e.int(1e6),spec:t,value:i,cost:Math.round(i*Iu.buy*e.range(.8,1.2)/500)*500}}function Tc(n,e){let t=n.market.findIndex(s=>s.id===e);if(t<0)return!1;let i=n.market[t];return kt(n,"stock",-i.cost,i.id)?(n.market.splice(t,1),n.rugs.push({id:i.id,spec:i.spec,value:i.value,cost:i.cost,clean:!1,status:"stock",ownership:"owned",day:n.day}),!0):!1}function Es(n,e){let t=Ts(n.day),i=e.damaged?.4:.55+(e.score||0)/100*.65;return Math.round(e.value*i*(t==="preEid"||t==="preAdha"?1.2:1)/500)*500}function ka(n,e,t){let i=n.rugs.find(s=>s.id===e);return!i||!i.clean||i.ownership!=="owned"||i.status==="sold"||!Number.isInteger(t)||t<=0?!1:(i.status="for-sale",i.price=t,!0)}function Ec(n,e){let t=n.offers[e];if(!t)return!1;let i=n.rugs.find(s=>s.id===t.rugId);return!i||i.status!=="for-sale"?!1:(kt(n,"sale",t.price,i.id),i.status="sold",i.soldFor=t.price,n.stats.sold++,n.offers=n.offers.filter(s=>s.rugId!==t.rugId),n.rep.premium+=.3,!0)}function Ac(n,e){try{return e.setItem(cc,JSON.stringify(n)),!0}catch{return!1}}function Rc(n){let e;try{e=n.getItem(cc)}catch{return null}if(!e)return null;try{return Nu(JSON.parse(e))}catch{return null}}function Nu(n){if(!n||typeof n!="object"||!Number.isInteger(n.cash)||!Array.isArray(n.ledger))return null;let e=br(n.seed||1);for(let t in e)n[t]===void 0&&(n[t]=e[t]);for(let t in e.stats)n.stats[t]===void 0&&(n.stats[t]=e.stats[t]);for(let t in e.rep)typeof n.rep[t]!="number"&&(n.rep[t]=0);return n.v=lc,n}var Wn=28,mp=["dust","soil","deep","stain","setf","wet","soap","foam","slurry","stress","bleed","heat","dwell","pass","napX","napY"];function Uu(n,e,t){let i=new Float32Array(e*t);for(let s=0;s<i.length;s++)i[s]=n();return(s,r)=>{let a=s*(e-1),o=r*(t-1),l=Math.floor(a),c=Math.floor(o),h=Math.min(e-1,l+1),d=Math.min(t-1,c+1),u=a-l,p=o-c,f=i[c*e+l],y=i[c*e+h],g=i[d*e+l],m=i[d*e+h];return(f+(y-f)*u)*(1-p)+(g+(m-g)*u)*p}}function Tr(n){let e=Math.max(8,Math.round(n.w*Wn)),t=Math.max(8,Math.round(n.h*Wn)),i=e*t,s={spec:n,W:e,H:t,n:i,mat:fi[n.material],time:0,shrink:0,diffuseT:0,stainType:new Uint8Array(i),chem:new Uint8Array(i),stats:{waterL:0,spillL:0,drainL:0,chemMl:{},strokes:0,hot:!1,harshChem:!1},drain:[]};for(let c of mp)s[c]=new Float32Array(i);let r=jn(n.seed),a=Uu(r,6,8),o=Uu(r,14,18),l=r();for(let c=0;c<t;c++)for(let h=0;h<e;h++){let d=c*e+h,u=h/(e-1),p=c/(t-1),f=a(u,p)*.65+o(u,p)*.35,y=Math.exp(-Math.pow((u-.25-l*.5)*3,2));s.dust[d]=bt(n.dust*(.55+f*.9)),s.soil[d]=bt(n.soil*(.3+f*.6+y*.6)),s.deep[d]=bt(n.deep*s.mat.deep*(.3+y*.7+f*.3));let g=r()*6.283;s.napX[d]=Math.cos(g)*.6,s.napY[d]=Math.sin(g)*.6}for(let c of n.stains||[]){let h=pi.indexOf(c.type)+1,d=3+Math.floor(r()*3);for(let u=0;u<d;u++){let p=(c.u+(r()-.5)*c.r*.9/n.w)*(e-1),f=(c.v+(r()-.5)*c.r*.9/n.h)*(t-1),y=c.r*Wn*(.45+r()*.55);Bi(s,p,f,y,(g,m)=>{let v=c.sev*Math.min(1,m*2.2);v>s.stain[g]&&(s.stain[g]=v,s.stainType[g]=h)})}}return s.initial=_i(s),s}function Bi(n,e,t,i,s){let r=Math.max(0,Math.floor(e-i)),a=Math.min(n.W-1,Math.ceil(e+i)),o=Math.max(0,Math.floor(t-i)),l=Math.min(n.H-1,Math.ceil(t+i)),c=i*i;for(let h=o;h<=l;h++)for(let d=r;d<=a;d++){let u=(d-e)*(d-e)+(h-t)*(h-t);u<c&&s(h*n.W+d,1-u/c,d,h)}}function Ic(n,e){let t={};for(let i=0;i<n.n;i+=3)n.soap[i]>.15&&n.chem[i]&&(t[n.chem[i]]=(t[n.chem[i]]||0)+1);for(let[i,s]of Au){let r=i===e?s:s===e?i:null;if(r&&(t[Bn.indexOf(r)+1]||0)>n.n/3*.02)return r}return null}function za(n,e,t,i,s,r={}){let a=t*Wn,o=i*Wn,l=e.radius*Wn,c=n.mat,h=n.stats,d=r.pressure??.6,u=r.dx||0,p=r.dy||0,f=Math.hypot(u,p);f>1e-6&&(u/=f,p/=f);let y=bt((Math.min(a+l,n.W)-Math.max(a-l,0))/(2*l))*bt((Math.min(o+l,n.H)-Math.max(o-l,0))/(2*l));if(h.strokes+=s,e.kind==="dry")Bi(n,a,o,l,(g,m)=>{let v=n.wet[g]<.15?1:.08;n.dust[g]=Math.max(0,n.dust[g]-e.power*m*s*2.6*v),n.pass[g]+=m*s*.3});else if(e.kind==="spray"){let g=r.temp||0;h.waterL+=e.flow*s,h.spillL+=e.flow*s*(1-y),g===2&&(h.hot=!0),Bi(n,a,o,l,(m,v)=>{let w=e.rate*v*s;if(n.wet[m]=Math.min(1.5,n.wet[m]+w),n.dust[m]>.001){let P=Math.min(n.dust[m],w*4);n.dust[m]-=P,n.soil[m]=Math.min(1,n.soil[m]+P*.9)}let b=1-Math.min(.9,w*1.3);if(n.soap[m]*=b,n.slurry[m]*=b,n.foam[m]*=1-Math.min(.9,w*1.2),e.wash){let P=Math.min(n.soil[m],e.wash*v*s*c.release);n.soil[m]-=P,n.slurry[m]=Math.min(1,n.slurry[m]+P);let R=e.wash*1.5-c.tolerance;R>0&&(n.stress[m]=Math.min(1,n.stress[m]+R*v*s*.35))}g&&(n.heat[m]=Math.max(n.heat[m],g===2?1:.5))})}else if(e.kind==="chem"){let g=Bn.indexOf(r.chem)+1;if(!g)return;let m=dn[r.chem];h.chemMl[r.chem]=(h.chemMl[r.chem]||0)+e.mlps*s,m.ph>9&&(h.harshChem=!0),Bi(n,a,o,l,(v,w)=>{n.chem[v]!==g&&(n.chem[v]=g,n.dwell[v]=0,n.soap[v]*=.5),n.soap[v]=Math.min(1,n.soap[v]+e.rate*w*s),n.wet[v]=Math.min(1.5,n.wet[v]+.12*w*s)})}else if(e.kind==="agitate"){let g=r.fast?1.3:1,m=e.harsh*(r.fast?1.2:1)*(.4+d*.6),v=0;if(Bi(n,a,o,l,(w,b,P,R)=>{let _=Math.min(1,n.wet[w]*2),T=Math.min(1,n.soap[w]*1.6),F=n.chem[w]?dn[Bn[n.chem[w]-1]]:null,D=e.power*g*(.35+d*.9)*b*s,z=Math.min(n.soil[w],D*(.015+.985*_*(.2+.8*T*(F?F.soil:0)))*c.release*3.4);n.soil[w]-=z;let A=Math.min(n.deep[w],D*e.deep*_*T*(F?F.soil:0)*1.6);n.deep[w]-=A;let L=0;if(n.stain[w]>n.setf[w]&&F&&n.stainType[w]){let k=pi[n.stainType[w]-1],U=gr[k],G=bt(n.dwell[w]/F.dwellOpt,.2,1),ee=U.warmHelps&&n.heat[w]>.3?1.4:1;L=Math.min(n.stain[w]-n.setf[w],D*F.compat[k]*G*_*T*ee*6),n.stain[w]-=L}n.slurry[w]=Math.min(1,n.slurry[w]+(z+A+L)*.6),F&&(n.foam[w]=Math.min(1,n.foam[w]+D*T*_*F.foam*5)),n.dust[w]>0&&_<.15&&(n.dust[w]=Math.max(0,n.dust[w]-D*.15));let E=m-c.tolerance*(_>.25?1:.6);if(E>0&&(n.stress[w]=Math.min(1,n.stress[w]+E*b*s*1.2)),n.pass[w]+=b*s,e.machine&&b<.25&&n.foam[w]>.2&&(v+=n.foam[w]*s),e.machine){let k=P-a,U=R-o,G=Math.hypot(k,U)||1;n.napX[w]+=(-U/G-n.napX[w])*Math.min(1,b*s*6),n.napY[w]+=(k/G-n.napY[w])*Math.min(1,b*s*6)}else f>1e-6&&(n.napX[w]+=(u-n.napX[w])*Math.min(1,b*s*8),n.napY[w]+=(p-n.napY[w])*Math.min(1,b*s*8))}),v>0){let w=Math.min(.5,v/(l*l)*2);Bi(n,a,o,l*1.45,(b,P)=>{P<.52&&(n.foam[b]=Math.min(1,n.foam[b]+w*(.52-P)))})}}else if(e.kind==="extract"){let g=e.push&&f>1e-6?e.push:0,m=0,v=0,w=0;if(Bi(n,a,o,l,(b,P,R,_)=>{if(g&&(R-a)*u+(_-o)*p>l*.55)return;let T=n.wet[b];if(T<=e.floor){Pc(n,b,u,p,P,s,f);return}let F=Math.max(e.floor,T-e.rate*(.5+d*.7)*P*s),D=(T-F)/T;m+=T-F,v+=n.slurry[b]*D,w+=n.foam[b]*Math.min(1,D*2.5),n.wet[b]=F,n.slurry[b]*=1-D,n.soap[b]*=1-D*.85,n.foam[b]*=1-Math.min(1,D*2.5),n.bleed[b]<.3&&(n.bleed[b]*=1-D*.6),Pc(n,b,u,p,P,s,f)}),g&&m>0){let b=a+u*(l+1.5),P=o+p*(l+1.5),R=Math.max(1,Math.round(l*1.6)),_=0;for(let T=-R;T<=R;T++){let F=Math.round(b-p*T*l/R),D=Math.round(P+u*T*l/R),z=1/(2*R+1);if(F<0||D<0||F>=n.W||D>=n.H){_+=z;continue}let A=D*n.W+F;n.wet[A]=Math.min(1.5,n.wet[A]+m*g*z),n.slurry[A]=Math.min(1,n.slurry[A]+v*g*z),n.foam[A]=Math.min(1,n.foam[A]+w*.5*z)}if(_>0){let T=m*g*_*.02;n.stats.drainL+=T,n.drain.push([b/Wn,P/Wn,T,Math.min(1,v/Math.max(1e-6,m)*2)])}}}else e.kind==="groom"&&Bi(n,a,o,l,(g,m)=>Pc(n,g,u,p,m*1.5,s,f))}function Pc(n,e,t,i,s,r,a){if(a<1e-6)return;let o=Math.min(1,s*r*9);n.napX[e]+=(t-n.napX[e])*o,n.napY[e]+=(i-n.napY[e])*o}function Ga(n,e){let t=n.mat,i=n.spec.unstable;n.time+=e;let s=Math.exp(-e*.12),r=Math.exp(-e/25),a=0;for(let o=0;o<n.n;o++){n.foam[o]*=s,n.heat[o]*=r;let l=n.wet[o];if(l>.1&&n.soap[o]>.05&&n.chem[o]){n.dwell[o]+=e;let c=dn[Bn[n.chem[o]-1]];if(n.dwell[o]>c.dwellMax&&(n.stress[o]=Math.min(1,n.stress[o]+e*.0025*n.soap[o]*(c.ph>8?1.5:1))),c.ph>t.maxPH){let h=(c.ph-t.maxPH)*n.soap[o];n.stress[o]=Math.min(1,n.stress[o]+h*e*.004),n.bleed[o]=Math.min(1,n.bleed[o]+h*(1-t.fast)*e*(i?.03:.008))}c.rinseAid&&n.bleed[o]<.5&&(n.bleed[o]=Math.max(0,n.bleed[o]-e*.01))}n.heat[o]>.7&&l>.2?(a++,n.stainType[o]&&gr[pi[n.stainType[o]-1]].heatSets&&(n.setf[o]=Math.min(n.stain[o],n.setf[o]+e*.25*n.stain[o])),n.bleed[o]=Math.min(1,n.bleed[o]+(1-t.fast)*e*(i?.05:.006))):i&&l>.6&&(n.bleed[o]=Math.min(1,n.bleed[o]+(1-t.fast)*e*.0012))}t.shrink&&a&&(n.shrink=Math.min(1,n.shrink+t.shrink*(a/n.n)*e*.03)),n.diffuseT+=e,n.diffuseT>.3&&(n.diffuseT=0,Fu(n,n.bleed,.18,.2))}function Fu(n,e,t,i){let{W:s,H:r,wet:a}=n;for(let o=1;o<r-1;o++)for(let l=1;l<s-1;l++){let c=o*s+l;if(a[c]<i)continue;let h=Math.max(e[c-1],e[c+1],e[c-s],e[c+s]);h>e[c]&&(e[c]+=(h-e[c])*t*.5)}}function Lc(n,e){let t=_i(n),i={sun:1.7,shade:1,fans:2.3,rack:1.5}[e.method]||1,s=e.temp*(1-e.humid*.65);return Math.max(.5,t.wet*n.mat.absorb*16/(i*s*n.mat.dry))}function Dc(n,e,t,i){let s=1/(i-t),{W:r,H:a}=n,o=e.hours??Lc(n,e);for(let l=0;l<a;l++)for(let c=0;c<r;c++){let h=l*r+c,d=Math.min(c,l,r-1-c,a-1-l)<3?1.6:1,u=n.wet[h],p=Math.max(0,u*(1-Math.min(1,s*d))),f=u-p,y=Math.min(n.deep[h],n.deep[h]*f*.75);n.deep[h]-=y,n.soil[h]=Math.min(1,n.soil[h]+y*.9);let g=n.slurry[h]*Math.min(1,s);n.slurry[h]-=g,n.soil[h]=Math.min(1,n.soil[h]+g*.75),n.foam[h]*=.5,n.spec.unstable&&u>.5&&o>8&&(n.bleed[h]=Math.min(1,n.bleed[h]+(1-n.mat.fast)*.02)),n.wet[h]=p}if(e.method==="sun"&&n.mat.fast<.5&&o>6&&(n.fade=Math.min(1,(n.fade||0)+.25/i)),e.dust&&t===i-1)for(let l=0;l<n.n;l++)n.dust[l]=Math.min(1,n.dust[l]+e.dust*.6);Fu(n,n.bleed,.2,.3)}function _i(n){let e={dust:0,soil:0,deep:0,stain:0,wet:0,soap:0,slurry:0,stress:0,bleed:0,foam:0,maxStress:0,dirt:0,edgeDirt:0,napX:0,napY:0,stainCells:0},{W:t,H:i,n:s}=n,r=0,a=4,o=6,l=new Float32Array(a*o),c=new Float32Array(a*o);for(let d=0;d<i;d++)for(let u=0;u<t;u++){let p=d*t+u;e.dust+=n.dust[p],e.soil+=n.soil[p],e.deep+=n.deep[p],e.stain+=n.stain[p],e.wet+=n.wet[p],e.soap+=n.soap[p],e.slurry+=n.slurry[p],e.stress+=n.stress[p],e.bleed+=n.bleed[p],e.foam+=n.foam[p],e.napX+=n.napX[p],e.napY+=n.napY[p],n.stress[p]>e.maxStress&&(e.maxStress=n.stress[p]),n.stain[p]>.12&&e.stainCells++;let f=Math.min(1,n.dust[p]+n.soil[p]+n.stain[p]*1.2);e.dirt+=f;let y=Math.min(o-1,Math.floor(d/i*o))*a+Math.min(a-1,Math.floor(u/t*a));l[y]+=f,c[y]++,Math.min(u,d,t-1-u,i-1-d)<3&&(e.edgeDirt+=f,r++)}for(let d of["dust","soil","deep","stain","wet","soap","slurry","stress","bleed","foam","dirt","napX","napY"])e[d]/=s;e.edgeDirt/=r||1,e.stainCells/=s;let h=0;for(let d=0;d<l.length;d++)h=Math.max(h,l[d]/(c[d]||1));return e.worstRegion=h,e.nap=Math.hypot(e.napX,e.napY),e.shrink=n.shrink,e.fade=n.fade||0,e}function Nc(n){let e=_i(n);return bt(1-e.dirt/Math.max(.02,n.initial.dirt))}function Ou(n,e,t){let i=_i(n),s=n.initial,r=bt(i.dirt/Math.max(.02,s.dirt)),a=s.stain>.002?bt(i.stain/s.stain):0,o=30*bt(1-r*.8-a*.35)**1.3,l=bt(i.stress*4+i.maxStress*.35+i.bleed*7+i.shrink*2.5+i.fade*.8),c=20*(1-l),d=15*(1-bt((i.worstRegion-i.dirt)*3.5+Math.max(0,i.edgeDirt-i.dirt)*2.5))*bt(1.15-r),u=bt(10*(1-bt((e.wet-.3)/.6))-bt(e.soap*12)*5-bt(e.slurry*10)*3,0,10),p=n.time/Math.max(1,t.par)-1,f=bt(10*(1-bt(p))-(t.late?5:0),0,10),y=10,g=[];for(let P of t.requests||[]){let R=!0;P==="nochem"?R=!n.stats.harshChem:P==="savewater"?R=n.stats.waterL<=t.waterBudget:P==="gentle"?R=i.stress<.01&&!n.stats.hot:P==="stainfree"?R=a<.12:P==="dryfast"?R=!t.late&&e.wet<.45:P==="tidy"&&(R=n.stats.spillL<3),R||(y-=10/t.requests.length,g.push(P))}let m=bt(5-bt(n.stats.spillL/12)*4-(1-bt(i.nap*1.4))*1.5,0,5),v=o+c+d+u+f+y+m;c<8?v=Math.min(v,54):c<14&&(v=Math.min(v,69)),v=Math.round(bt(v,0,100));let w=v>=95?5:v>=85?4:v>=70?3:v>=55?2:1,b=P=>Math.round(P*10)/10;return{total:v,stars:w,clean:b(o),safety:b(c),coverage:b(d),moisture:b(u),time:b(f),instr:b(Math.max(0,y)),site:b(m),failed:g,remain:r,stainLeft:a,harm:l,damaged:c<8,m:i}}var xd=0,mh=1,_d=2;var gs=1,yd=2,Qs=3,Ji=0,cn=1,Nn=2,xs=0,er=1,gh=2,xh=3,_h=4,vd=5;var _s=100,Md=101,bd=102,Sd=103,wd=104,Td=200,Ed=201,Ad=202,Rd=203,yh=204,vh=205,Cd=206,Pd=207,Id=208,Ld=209,Dd=210,Nd=211,Ud=212,Fd=213,Od=214,po=0,mo=1,go=2,Hs=3,xo=4,_o=5,yo=6,vo=7,Ko=0,Bd=1,kd=2,ci=0,Mh=1,bh=2,Sh=3,ua=4,wh=5,Th=6,Eh=7;var Ah=300,ys=301,tr=302,jo=303,Qo=304,Vs=1e3,ei=1001,Mo=1002,Kt=1003,zd=1004;var da=1005;var an=1006,el=1007;var Ci=1008;var Sn=1009,Rh=1010,Ch=1011,nr=1012,tl=1013,Zn=1014,Hn=1015,Jn=1016,nl=1017,il=1018,vs=1020,Ph=35902,Ih=35899,Lh=1021,Dh=1022,Un=1023,Ti=1026,Pi=1027,sl=1028,rl=1029,Ki=1030,al=1031;var ol=1033,fa=33776,pa=33777,ma=33778,ga=33779,ll=35840,cl=35841,hl=35842,ul=35843,dl=36196,fl=37492,pl=37496,ml=37488,gl=37489,xa=37490,xl=37491,_l=37808,yl=37809,vl=37810,Ml=37811,bl=37812,Sl=37813,wl=37814,Tl=37815,El=37816,Al=37817,Rl=37818,Cl=37819,Pl=37820,Il=37821,Ll=36492,Dl=36494,Nl=36495,Ul=36283,Fl=36284,_a=36285,Ol=36286;var Fr=2300,bo=2301,uo=2302,sh=2303,rh=2400,ah=2401,oh=2402;var Gd=3200;var ya=0,Hd=1,Ii="",Wt="srgb",Or="srgb-linear",Br="linear",St="srgb";var fo=7680;var Vd=519,Wd=512,Xd=513,qd=514,Nh=515,Yd=516,$d=517,Uh=518,Fh=519,Zd=35044;var Oh="300 es",zn=2e3,Ws=2001;function gp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function xp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function kr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Jd(){let n=kr("canvas");return n.style.display="block",n}var Bu={},Xs=null;function Bh(...n){let e="THREE."+n.shift();Xs?Xs("log",e,...n):console.log(e,...n)}function Kd(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ze(...n){n=Kd(n);let e="THREE."+n.shift();if(Xs)Xs("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Qe(...n){n=Kd(n);let e="THREE."+n.shift();if(Xs)Xs("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function hs(...n){let e=n.join(" ");e in Bu||(Bu[e]=!0,Ze(...n))}function jd(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Qd={[po]:po,[go]:yo,[xo]:xo,[Hs]:_o,[mo]:mo,[yo]:go,[vo]:vo,[_o]:Hs},ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ku=1234567,Lr=Math.PI/180,us=180/Math.PI;function ir(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]+"-"+fn[e&255]+fn[e>>8&255]+"-"+fn[e>>16&15|64]+fn[e>>24&255]+"-"+fn[t&63|128]+fn[t>>8&255]+"-"+fn[t>>16&255]+fn[t>>24&255]+fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]).toLowerCase()}function ot(n,e,t){return Math.max(e,Math.min(t,n))}function kh(n,e){return(n%e+e)%e}function _p(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function yp(n,e,t){return n!==e?(t-n)/(e-n):0}function Dr(n,e,t){return(1-t)*n+t*e}function vp(n,e,t,i){return Dr(n,e,1-Math.exp(-t*i))}function Mp(n,e=1){return e-Math.abs(kh(n,e*2)-e)}function bp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Sp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function wp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Tp(n,e){return n+Math.random()*(e-n)}function Ep(n){return n*(.5-Math.random())}function Ap(n){n!==void 0&&(ku=n);let e=ku+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Rp(n){return n*Lr}function Cp(n){return n*us}function Pp(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Ip(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function zh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Lp(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),d=r((e-i)/2),u=a((e-i)/2),p=r((i-e)/2),f=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*d,l*u,o*c);break;case"YZY":n.set(l*u,o*h,l*d,o*c);break;case"ZXZ":n.set(l*d,l*u,o*h,o*c);break;case"XZX":n.set(o*h,l*f,l*p,o*c);break;case"YXY":n.set(l*p,o*h,l*f,o*c);break;case"ZYZ":n.set(l*f,l*p,o*h,o*c);break;default:Ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Gh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ef(n,e){if(e.constructor===Float32Array)return n;let t=Gh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function tf(n,e){if(e.constructor===Float32Array)return n;let t=Gh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var sr={DEG2RAD:Lr,RAD2DEG:us,generateUUID:ir,clamp:ot,euclideanModulo:kh,mapLinear:_p,inverseLerp:yp,lerp:Dr,damp:vp,pingpong:Mp,smoothstep:bp,smootherstep:Sp,randInt:wp,randFloat:Tp,randFloatSpread:Ep,seededRandom:Ap,degToRad:Rp,radToDeg:Cp,isPowerOfTwo:Pp,ceilPowerOfTwo:Ip,floorPowerOfTwo:zh,setQuaternionFromProperEuler:Lp,normalize:tf,denormalize:ef},Yh=class Yh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Yh.prototype.isVector2=!0;var Oe=Yh,ni=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],p=r[a+1],f=r[a+2],y=r[a+3];if(d!==y||l!==u||c!==p||h!==f){let g=l*u+c*p+h*f+d*y;g<0&&(u=-u,p=-p,f=-f,y=-y,g=-g);let m=1-o;if(g<.9995){let v=Math.acos(g),w=Math.sin(v);m=Math.sin(m*v)/w,o=Math.sin(o*v)/w,l=l*m+u*o,c=c*m+p*o,h=h*m+f*o,d=d*m+y*o}else{l=l*m+u*o,c=c*m+p*o,h=h*m+f*o,d=d*m+y*o;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],p=r[a+2],f=r[a+3];return e[t]=o*f+h*d+l*p-c*u,e[t+1]=l*f+h*u+c*d-o*p,e[t+2]=c*f+h*p+o*u-l*d,e[t+3]=h*f-o*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),u=l(i/2),p=l(s/2),f=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d-u*p*f;break;case"YXZ":this._x=u*h*d+c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d+u*p*f;break;case"ZXY":this._x=u*h*d-c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d-u*p*f;break;case"ZYX":this._x=u*h*d-c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d+u*p*f;break;case"YZX":this._x=u*h*d+c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d-u*p*f;break;case"XZY":this._x=u*h*d-c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d+u*p*f;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$h=class $h{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Uc.copy(this).projectOnVector(e),this.sub(Uc)}reflect(e){return this.sub(Uc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};$h.prototype.isVector3=!0;var B=$h,Uc=new B,zu=new ni,Zh=class Zh{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],p=i[5],f=i[8],y=s[0],g=s[3],m=s[6],v=s[1],w=s[4],b=s[7],P=s[2],R=s[5],_=s[8];return r[0]=a*y+o*v+l*P,r[3]=a*g+o*w+l*R,r[6]=a*m+o*b+l*_,r[1]=c*y+h*v+d*P,r[4]=c*g+h*w+d*R,r[7]=c*m+h*b+d*_,r[2]=u*y+p*v+f*P,r[5]=u*g+p*w+f*R,r[8]=u*m+p*b+f*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,p=c*r-a*l,f=t*d+i*u+s*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/f;return e[0]=d*y,e[1]=(s*c-h*i)*y,e[2]=(o*i-s*a)*y,e[3]=u*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=p*y,e[7]=(i*l-c*t)*y,e[8]=(a*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return hs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fc.makeScale(e,t)),this}rotate(e){return hs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fc.makeRotation(-e)),this}translate(e,t){return hs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Zh.prototype.isMatrix3=!0;var et=Zh,Fc=new et,Gu=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hu=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dp(){let n={enabled:!0,workingColorSpace:Or,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===St&&(s.r=wi(s.r),s.g=wi(s.g),s.b=wi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===St&&(s.r=Gs(s.r),s.g=Gs(s.g),s.b=Gs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ii?Br:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Or]:{primaries:e,whitePoint:i,transfer:Br,toXYZ:Gu,fromXYZ:Hu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:e,whitePoint:i,transfer:St,toXYZ:Gu,fromXYZ:Hu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}}),n}var ut=Dp();function wi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Gs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var As,So=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{As===void 0&&(As=kr("canvas")),As.width=e.width,As.height=e.height;let s=As.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=As}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=kr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=wi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(wi(t[i]/255)*255):t[i]=wi(t[i]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Np=0,qs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=ir(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Oc(s[a].image)):r.push(Oc(s[a]))}else r=Oc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Oc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?So.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}var Up=0,Bc=new B,yn=class n extends ti{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ei,s=ei,r=an,a=Ci,o=Un,l=Sn,c=n.DEFAULT_ANISOTROPY,h=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=ir(),this.name="",this.source=new qs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bc).x}get height(){return this.source.getSize(Bc).y}get depth(){return this.source.getSize(Bc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ah)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vs:e.x=e.x-Math.floor(e.x);break;case ei:e.x=e.x<0?0:1;break;case Mo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vs:e.y=e.y-Math.floor(e.y);break;case ei:e.y=e.y<0?0:1;break;case Mo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=Ah;yn.DEFAULT_ANISOTROPY=1;var Jh=class Jh{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],f=l[9],y=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(f-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(f+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,b=(p+1)/2,P=(m+1)/2,R=(h+u)/4,_=(d+y)/4,T=(f+g)/4;return w>b&&w>P?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=R/i,r=_/i):b>P?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=R/s,r=T/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=_/r,s=T/r),this.set(i,s,r,t),this}let v=Math.sqrt((g-f)*(g-f)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(g-f)/v,this.y=(d-y)/v,this.z=(u-h)/v,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Jh.prototype.isVector4=!0;var Et=Jh,wo=class extends ti{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new yn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:an,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new qs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},In=class extends wo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},zr=class extends yn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var To=class extends yn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Jo=class Jo{constructor(e,t,i,s,r,a,o,l,c,h,d,u,p,f,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,d,u,p,f,y,g)}set(e,t,i,s,r,a,o,l,c,h,d,u,p,f,y,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=p,m[7]=f,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Jo().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Rs.setFromMatrixColumn(e,0).length(),r=1/Rs.setFromMatrixColumn(e,1).length(),a=1/Rs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,p=a*d,f=o*h,y=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+f*c,t[5]=u-y*c,t[9]=-o*l,t[2]=y-u*c,t[6]=f+p*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,p=l*d,f=c*h,y=c*d;t[0]=u+y*o,t[4]=f*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-f,t[6]=y+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,p=l*d,f=c*h,y=c*d;t[0]=u-y*o,t[4]=-a*d,t[8]=f+p*o,t[1]=p+f*o,t[5]=a*h,t[9]=y-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,p=a*d,f=o*h,y=o*d;t[0]=l*h,t[4]=f*c-p,t[8]=u*c+y,t[1]=l*d,t[5]=y*c+u,t[9]=p*c-f,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*c,f=o*l,y=o*c;t[0]=l*h,t[4]=y-u*d,t[8]=f*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*d+f,t[10]=u-y*d}else if(e.order==="XZY"){let u=a*l,p=a*c,f=o*l,y=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+y,t[5]=a*h,t[9]=p*d-f,t[2]=f*d-p,t[6]=o*h,t[10]=y*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Fp,e,Op)}lookAt(e,t,i){let s=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),ki.crossVectors(i,Rn),ki.lengthSq()===0&&(Math.abs(i.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),ki.crossVectors(i,Rn)),ki.normalize(),Ha.crossVectors(Rn,ki),s[0]=ki.x,s[4]=Ha.x,s[8]=Rn.x,s[1]=ki.y,s[5]=Ha.y,s[9]=Rn.y,s[2]=ki.z,s[6]=Ha.z,s[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],p=i[13],f=i[2],y=i[6],g=i[10],m=i[14],v=i[3],w=i[7],b=i[11],P=i[15],R=s[0],_=s[4],T=s[8],F=s[12],D=s[1],z=s[5],A=s[9],L=s[13],E=s[2],k=s[6],U=s[10],G=s[14],ee=s[3],V=s[7],q=s[11],W=s[15];return r[0]=a*R+o*D+l*E+c*ee,r[4]=a*_+o*z+l*k+c*V,r[8]=a*T+o*A+l*U+c*q,r[12]=a*F+o*L+l*G+c*W,r[1]=h*R+d*D+u*E+p*ee,r[5]=h*_+d*z+u*k+p*V,r[9]=h*T+d*A+u*U+p*q,r[13]=h*F+d*L+u*G+p*W,r[2]=f*R+y*D+g*E+m*ee,r[6]=f*_+y*z+g*k+m*V,r[10]=f*T+y*A+g*U+m*q,r[14]=f*F+y*L+g*G+m*W,r[3]=v*R+w*D+b*E+P*ee,r[7]=v*_+w*z+b*k+P*V,r[11]=v*T+w*A+b*U+P*q,r[15]=v*F+w*L+b*G+P*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14],f=e[3],y=e[7],g=e[11],m=e[15],v=l*p-c*u,w=o*p-c*d,b=o*u-l*d,P=a*p-c*h,R=a*u-l*h,_=a*d-o*h;return t*(y*v-g*w+m*b)-i*(f*v-g*P+m*R)+s*(f*w-y*P+m*_)-r*(f*b-y*R+g*_)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],f=e[12],y=e[13],g=e[14],m=e[15],v=t*o-i*a,w=t*l-s*a,b=t*c-r*a,P=i*l-s*o,R=i*c-r*o,_=s*c-r*l,T=h*y-d*f,F=h*g-u*f,D=h*m-p*f,z=d*g-u*y,A=d*m-p*y,L=u*m-p*g,E=v*L-w*A+b*z+P*D-R*F+_*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/E;return e[0]=(o*L-l*A+c*z)*k,e[1]=(s*A-i*L-r*z)*k,e[2]=(y*_-g*R+m*P)*k,e[3]=(u*R-d*_-p*P)*k,e[4]=(l*D-a*L-c*F)*k,e[5]=(t*L-s*D+r*F)*k,e[6]=(g*b-f*_-m*w)*k,e[7]=(h*_-u*b+p*w)*k,e[8]=(a*A-o*D+c*T)*k,e[9]=(i*D-t*A-r*T)*k,e[10]=(f*R-y*b+m*v)*k,e[11]=(d*b-h*R-p*v)*k,e[12]=(o*F-a*z-l*T)*k,e[13]=(t*z-i*F+s*T)*k,e[14]=(y*w-f*P-g*v)*k,e[15]=(h*P-d*w+u*v)*k,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,p=r*h,f=r*d,y=a*h,g=a*d,m=o*d,v=l*c,w=l*h,b=l*d,P=i.x,R=i.y,_=i.z;return s[0]=(1-(y+m))*P,s[1]=(p+b)*P,s[2]=(f-w)*P,s[3]=0,s[4]=(p-b)*R,s[5]=(1-(u+m))*R,s[6]=(g+v)*R,s[7]=0,s[8]=(f+w)*_,s[9]=(g-v)*_,s[10]=(1-(u+y))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Rs.set(s[0],s[1],s[2]).length(),o=Rs.set(s[4],s[5],s[6]).length(),l=Rs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Xn.copy(this);let c=1/a,h=1/o,d=1/l;return Xn.elements[0]*=c,Xn.elements[1]*=c,Xn.elements[2]*=c,Xn.elements[4]*=h,Xn.elements[5]*=h,Xn.elements[6]*=h,Xn.elements[8]*=d,Xn.elements[9]*=d,Xn.elements[10]*=d,t.setFromRotationMatrix(Xn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=zn,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(i-s),u=(t+e)/(t-e),p=(i+s)/(i-s),f,y;if(l)f=r/(a-r),y=a*r/(a-r);else if(o===zn)f=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Ws)f=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=zn,l=!1){let c=this.elements,h=2/(t-e),d=2/(i-s),u=-(t+e)/(t-e),p=-(i+s)/(i-s),f,y;if(l)f=1/(a-r),y=a/(a-r);else if(o===zn)f=-2/(a-r),y=-(a+r)/(a-r);else if(o===Ws)f=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=f,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Jo.prototype.isMatrix4=!0;var wt=Jo,Rs=new B,Xn=new wt,Fp=new B(0,0,0),Op=new B(1,1,1),ki=new B,Ha=new B,Rn=new B,Vu=new wt,Wu=new ni,ii=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ot(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Vu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wu.setFromEuler(this),this.setFromQuaternion(Wu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ii.DEFAULT_ORDER="XYZ";var Ys=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Bp=0,Xu=new B,Cs=new ni,yi=new wt,Va=new B,Er=new B,kp=new B,zp=new ni,qu=new B(1,0,0),Yu=new B(0,1,0),$u=new B(0,0,1),Zu={type:"added"},Gp={type:"removed"},Ps={type:"childadded",child:null},kc={type:"childremoved",child:null},Ft=class n extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new B,t=new ii,i=new ni,s=new B(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new wt},normalMatrix:{value:new et}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ys,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cs.setFromAxisAngle(e,t),this.quaternion.multiply(Cs),this}rotateOnWorldAxis(e,t){return Cs.setFromAxisAngle(e,t),this.quaternion.premultiply(Cs),this}rotateX(e){return this.rotateOnAxis(qu,e)}rotateY(e){return this.rotateOnAxis(Yu,e)}rotateZ(e){return this.rotateOnAxis($u,e)}translateOnAxis(e,t){return Xu.copy(e).applyQuaternion(this.quaternion),this.position.add(Xu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qu,e)}translateY(e){return this.translateOnAxis(Yu,e)}translateZ(e){return this.translateOnAxis($u,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Va.copy(e):Va.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(Er,Va,this.up):yi.lookAt(Va,Er,this.up),this.quaternion.setFromRotationMatrix(yi),s&&(yi.extractRotation(s.matrixWorld),Cs.setFromRotationMatrix(yi),this.quaternion.premultiply(Cs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zu),Ps.child=e,this.dispatchEvent(Ps),Ps.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gp),kc.child=e,this.dispatchEvent(kc),kc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zu),Ps.child=e,this.dispatchEvent(Ps),Ps.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,e,kp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,zp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),f=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),f.length>0&&(i.nodes=f)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ft.DEFAULT_UP=new B(0,1,0);Ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var rn=class extends Ft{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hp={type:"move"},$s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,i),m=this._getHandJoint(c,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,f=.005;c.inputState.pinching&&u>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Hp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new rn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},nf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},Wa={h:0,s:0,l:0};function zc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var We=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ut.workingColorSpace){if(e=kh(e,1),t=ot(t,0,1),i=ot(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=zc(a,r,e+1/3),this.g=zc(a,r,e),this.b=zc(a,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=Wt){function i(r){r!==void 0&&parseFloat(r)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){let i=nf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wi(e.r),this.g=wi(e.g),this.b=wi(e.b),this}copyLinearToSRGB(e){return this.r=Gs(e.r),this.g=Gs(e.g),this.b=Gs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return ut.workingToColorSpace(pn.copy(this),e),Math.round(ot(pn.r*255,0,255))*65536+Math.round(ot(pn.g*255,0,255))*256+Math.round(ot(pn.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(pn.copy(this),t);let i=pn.r,s=pn.g,r=pn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(pn.copy(this),t),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=Wt){ut.workingToColorSpace(pn.copy(this),e);let t=pn.r,i=pn.g,s=pn.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(zi),this.setHSL(zi.h+e,zi.s+t,zi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(zi),e.getHSL(Wa);let i=Dr(zi.h,Wa.h,t),s=Dr(zi.s,Wa.s,t),r=Dr(zi.l,Wa.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new We;We.NAMES=nf;var Gr=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new We(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ds=class extends Ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},qn=new B,vi=new B,Gc=new B,Mi=new B,Is=new B,Ls=new B,Ju=new B,Hc=new B,Vc=new B,Wc=new B,Xc=new Et,qc=new Et,Yc=new Et,Wi=class n{constructor(e=new B,t=new B,i=new B){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),qn.subVectors(e,t),s.cross(qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){qn.subVectors(s,t),vi.subVectors(i,t),Gc.subVectors(e,t);let a=qn.dot(qn),o=qn.dot(vi),l=qn.dot(Gc),c=vi.dot(vi),h=vi.dot(Gc),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(c*l-o*h)*u,f=(a*h-o*l)*u;return r.set(1-p-f,f,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Mi.x),l.addScaledVector(a,Mi.y),l.addScaledVector(o,Mi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Xc.setScalar(0),qc.setScalar(0),Yc.setScalar(0),Xc.fromBufferAttribute(e,t),qc.fromBufferAttribute(e,i),Yc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Xc,r.x),a.addScaledVector(qc,r.y),a.addScaledVector(Yc,r.z),a}static isFrontFacing(e,t,i,s){return qn.subVectors(i,t),vi.subVectors(e,t),qn.cross(vi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),qn.cross(vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Is.subVectors(s,i),Ls.subVectors(r,i),Hc.subVectors(e,i);let l=Is.dot(Hc),c=Ls.dot(Hc);if(l<=0&&c<=0)return t.copy(i);Vc.subVectors(e,s);let h=Is.dot(Vc),d=Ls.dot(Vc);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(Is,a);Wc.subVectors(e,r);let p=Is.dot(Wc),f=Ls.dot(Wc);if(f>=0&&p<=f)return t.copy(r);let y=p*c-l*f;if(y<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(i).addScaledVector(Ls,o);let g=h*f-p*d;if(g<=0&&d-h>=0&&p-f>=0)return Ju.subVectors(r,s),o=(d-h)/(d-h+(p-f)),t.copy(s).addScaledVector(Ju,o);let m=1/(g+y+u);return a=y*m,o=u*m,t.copy(i).addScaledVector(Is,a).addScaledVector(Ls,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},si=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Yn):Yn.fromBufferAttribute(r,a),Yn.applyMatrix4(e.matrixWorld),this.expandByPoint(Yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Xa.copy(i.boundingBox)),Xa.applyMatrix4(e.matrixWorld),this.union(Xa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yn),Yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ar),qa.subVectors(this.max,Ar),Ds.subVectors(e.a,Ar),Ns.subVectors(e.b,Ar),Us.subVectors(e.c,Ar),Gi.subVectors(Ns,Ds),Hi.subVectors(Us,Ns),as.subVectors(Ds,Us);let t=[0,-Gi.z,Gi.y,0,-Hi.z,Hi.y,0,-as.z,as.y,Gi.z,0,-Gi.x,Hi.z,0,-Hi.x,as.z,0,-as.x,-Gi.y,Gi.x,0,-Hi.y,Hi.x,0,-as.y,as.x,0];return!$c(t,Ds,Ns,Us,qa)||(t=[1,0,0,0,1,0,0,0,1],!$c(t,Ds,Ns,Us,qa))?!1:(Ya.crossVectors(Gi,Hi),t=[Ya.x,Ya.y,Ya.z],$c(t,Ds,Ns,Us,qa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},bi=[new B,new B,new B,new B,new B,new B,new B,new B],Yn=new B,Xa=new si,Ds=new B,Ns=new B,Us=new B,Gi=new B,Hi=new B,as=new B,Ar=new B,qa=new B,Ya=new B,os=new B;function $c(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){os.fromArray(n,r);let o=s.x*Math.abs(os.x)+s.y*Math.abs(os.y)+s.z*Math.abs(os.z),l=e.dot(os),c=t.dot(os),h=i.dot(os);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Vt=new B,$a=new Oe,Vp=0,mn=class extends ti{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Zd,this.updateRanges=[],this.gpuType=Hn,this.version=0,this._normalizationScale=e!==void 0?Gh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)$a.fromBufferAttribute(this,t),$a.applyMatrix3(e),this.setXY(t,$a.x,$a.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ef(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):tf(e,this.array)}};var Hr=class extends mn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Vr=class extends mn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var yt=class extends mn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Wp=new si,Rr=new B,Zc=new B,Ei=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Wp.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Rr.subVectors(e,this.center);let t=Rr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Rr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Rr.copy(e.center).add(Zc)),this.expandByPoint(Rr.copy(e.center).sub(Zc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Xp=0,kn=new wt,Jc=new Ft,Fs=new B,Cn=new si,Cr=new si,Jt=new B,on=class n extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gp(e)?Vr:Hr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new et().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return kn.makeRotationFromQuaternion(e),this.applyMatrix4(kn),this}rotateX(e){return kn.makeRotationX(e),this.applyMatrix4(kn),this}rotateY(e){return kn.makeRotationY(e),this.applyMatrix4(kn),this}rotateZ(e){return kn.makeRotationZ(e),this.applyMatrix4(kn),this}translate(e,t,i){return kn.makeTranslation(e,t,i),this.applyMatrix4(kn),this}scale(e,t,i){return kn.makeScale(e,t,i),this.applyMatrix4(kn),this}lookAt(e){return Jc.lookAt(e),Jc.updateMatrix(),this.applyMatrix4(Jc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new yt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let i=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Cr.setFromBufferAttribute(o),this.morphTargetsRelative?(Jt.addVectors(Cn.min,Cr.min),Cn.expandByPoint(Jt),Jt.addVectors(Cn.max,Cr.max),Cn.expandByPoint(Jt)):(Cn.expandByPoint(Cr.min),Cn.expandByPoint(Cr.max))}Cn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Jt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Jt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Jt.fromBufferAttribute(o,c),l&&(Fs.fromBufferAttribute(e,c),Jt.add(Fs)),s=Math.max(s,i.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new mn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let F=0;F<i.count;F++)o[F]=new B,l[F]=new B;let h=new B,d=new B,u=new B,p=new Oe,f=new Oe,y=new Oe,g=new B,m=new B;function v(F,D,z){c[F]=c[D]=c[z]=1,h.fromBufferAttribute(i,F),d.fromBufferAttribute(i,D),u.fromBufferAttribute(i,z),p.fromBufferAttribute(r,F),f.fromBufferAttribute(r,D),y.fromBufferAttribute(r,z),d.sub(h),u.sub(h),f.sub(p),y.sub(p);let A=1/(f.x*y.y-y.x*f.y);isFinite(A)&&(g.copy(d).multiplyScalar(y.y).addScaledVector(u,-f.y).multiplyScalar(A),m.copy(u).multiplyScalar(f.x).addScaledVector(d,-y.x).multiplyScalar(A),o[F].add(g),o[D].add(g),o[z].add(g),l[F].add(m),l[D].add(m),l[z].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let F=0,D=w.length;F<D;++F){let z=w[F],A=z.start,L=z.count;for(let E=A,k=A+L;E<k;E+=3)v(e.getX(E+0),e.getX(E+1),e.getX(E+2))}let b=new B,P=new B,R=new B,_=new B;function T(F){R.fromBufferAttribute(s,F),_.copy(R);let D=o[F];b.copy(D),b.sub(R.multiplyScalar(R.dot(D))).normalize(),P.crossVectors(_,D);let A=P.dot(l[F])<0?-1:1;a.setXYZW(F,b.x,b.y,b.z,A)}for(let F=0,D=i.count;F<D;++F)c[F]&&T(F);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new mn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,d=new B;if(e)for(let u=0,p=e.count;u<p;u+=3){let f=e.getX(u+0),y=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,f),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,f),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),p=0,f=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*h;for(let m=0;m<h;m++)u[f++]=c[p++]}return new mn(u,h,d)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=e(u,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Kc=new B,qp=new B,Yp=new et,Pn=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Kc.subVectors(i,t).cross(qp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Kc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Yp.getNormalMatrix(e),s=this.coplanarPoint(Kc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},$p=0,ri=class extends ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=ir(),this.name="",this.type="Material",this.blending=er,this.side=Ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yh,this.blendDst=vh,this.blendEquation=_s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=Hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fo,this.stencilZFail=fo,this.stencilZPass=fo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new We().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Pn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Oe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Oe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Si=new B,jc=new B,Za=new B,Ja=new B,Zs=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Si.copy(this.origin).addScaledVector(this.direction,t),Si.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){jc.copy(e).add(t).multiplyScalar(.5),Za.copy(t).sub(e).normalize(),Ja.copy(this.origin).sub(jc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Za),o=Ja.dot(this.direction),l=-Ja.dot(Za),c=Ja.lengthSq(),h=Math.abs(1-a*a),d,u,p,f;if(h>0)if(d=a*l-o,u=a*o-l,f=r*h,d>=0)if(u>=-f)if(u<=f){let y=1/h;d*=y,u*=y,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-f?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=f?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(jc).addScaledVector(Za,u),p}intersectSphere(e,t){if(e.radius<0)return null;Si.subVectors(e.center,this.origin);let i=Si.dot(this.direction),s=Si.dot(Si)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Si)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,p=e.z-a.z,f=t.x-a.x,y=t.y-a.y,g=t.z-a.z,m=i.x-a.x,v=i.y-a.y,w=i.z-a.z,b=Math.abs(l),P=Math.abs(c),R=Math.abs(h),_,T,F,D,z,A,L,E,k,U,G,ee;if(b>=P&&b>=R?(F=l,A=d,k=f,ee=m,l>=0?(_=c,T=h,D=u,z=p,L=y,E=g,U=v,G=w):(_=h,T=c,D=p,z=u,L=g,E=y,U=w,G=v)):P>=R?(F=c,A=u,k=y,ee=v,c>=0?(_=h,T=l,D=p,z=d,L=g,E=f,U=w,G=m):(_=l,T=h,D=d,z=p,L=f,E=g,U=m,G=w)):(F=h,A=p,k=g,ee=w,h>=0?(_=l,T=c,D=d,z=u,L=f,E=y,U=m,G=v):(_=c,T=l,D=u,z=d,L=y,E=f,U=v,G=m)),F===0)return null;let V=_/F,q=T/F,W=1/F,le=D-V*A,Pe=z-q*A,ne=L-V*k,pe=E-q*k,we=U-V*ee,Ve=G-q*ee,Ee=we*pe-Ve*ne,Ke=le*Ve-Pe*we,Dt=ne*Pe-pe*le;if(s){if(Ee<0||Ke<0||Dt<0)return null}else if((Ee<0||Ke<0||Dt<0)&&(Ee>0||Ke>0||Dt>0))return null;let ze=Ee+Ke+Dt;if(ze===0)return null;let st=W*(Ee*A+Ke*k+Dt*ee);return(ze>0?st<0:st>0)?null:this.at(st/ze,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ai=class extends ri{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=Ko,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ku=new wt,ls=new Zs,Ka=new Ei,ju=new B,ja=new B,Qa=new B,eo=new B,Qc=new B,to=new B,Qu=new B,no=new B,At=class extends Ft{constructor(e=new on,t=new Ai){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){to.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(Qc.fromBufferAttribute(d,e),a?to.addScaledVector(Qc,h):to.addScaledVector(Qc.sub(t),h))}t.add(to)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ka.copy(i.boundingSphere),Ka.applyMatrix4(r),ls.copy(e.ray).recast(e.near),!(Ka.containsPoint(ls.origin)===!1&&(ls.intersectSphere(Ka,ju)===null||ls.origin.distanceToSquared(ju)>(e.far-e.near)**2))&&(Ku.copy(r).invert(),ls.copy(e.ray).applyMatrix4(Ku),!(i.boundingBox!==null&&ls.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ls)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,y=u.length;f<y;f++){let g=u[f],m=a[g.materialIndex],v=Math.max(g.start,p.start),w=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let b=v,P=w;b<P;b+=3){let R=o.getX(b),_=o.getX(b+1),T=o.getX(b+2);s=io(this,m,e,i,c,h,d,R,_,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let f=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let g=f,m=y;g<m;g+=3){let v=o.getX(g),w=o.getX(g+1),b=o.getX(g+2);s=io(this,a,e,i,c,h,d,v,w,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,y=u.length;f<y;f++){let g=u[f],m=a[g.materialIndex],v=Math.max(g.start,p.start),w=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let b=v,P=w;b<P;b+=3){let R=b,_=b+1,T=b+2;s=io(this,m,e,i,c,h,d,R,_,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let f=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let g=f,m=y;g<m;g+=3){let v=g,w=g+1,b=g+2;s=io(this,a,e,i,c,h,d,v,w,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Zp(n,e,t,i,s,r,a,o){let l;if(e.side===cn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Ji,o),l===null)return null;no.copy(o),no.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(no);return c<t.near||c>t.far?null:{distance:c,point:no.clone(),object:n}}function io(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,ja),n.getVertexPosition(l,Qa),n.getVertexPosition(c,eo);let h=Zp(n,e,t,i,ja,Qa,eo,Qu);if(h){let d=new B;Wi.getBarycoord(Qu,ja,Qa,eo,d),s&&(h.uv=Wi.getInterpolatedAttribute(s,o,l,c,d,new Oe)),r&&(h.uv1=Wi.getInterpolatedAttribute(r,o,l,c,d,new Oe)),a&&(h.normal=Wi.getInterpolatedAttribute(a,o,l,c,d,new B),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new B,materialIndex:0};Wi.getNormal(ja,Qa,eo,u.normal),h.face=u,h.barycoord=d}return h}var fs=class extends yn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Kt,h=Kt,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wr=class extends mn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Os=new wt,ed=new wt,so=[],td=new si,Jp=new wt,Pr=new At,Ir=new Ei,Xi=class extends At{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Wr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Jp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Os),td.copy(e.boundingBox).applyMatrix4(Os),this.boundingBox.union(td)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ei),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Os),Ir.copy(e.boundingSphere).applyMatrix4(Os),this.boundingSphere.union(Ir)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Pr.geometry=this.geometry,Pr.material=this.material,Pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ir.copy(this.boundingSphere),Ir.applyMatrix4(i),e.ray.intersectsSphere(Ir)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Os),ed.multiplyMatrices(i,Os),Pr.matrixWorld=ed,Pr.raycast(e,so);for(let a=0,o=so.length;a<o;a++){let l=so[a];l.instanceId=r,l.object=this,t.push(l)}so.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Wr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new fs(new Float32Array(s*this.count),s,this.count,sl,Hn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},cs=new Ei,Kp=new Oe(.5,.5),ro=new B,qi=class{constructor(e=new Pn,t=new Pn,i=new Pn,s=new Pn,r=new Pn,a=new Pn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=zn,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],p=r[7],f=r[8],y=r[9],g=r[10],m=r[11],v=r[12],w=r[13],b=r[14],P=r[15];if(s[0].setComponents(c-a,p-h,m-f,P-v).normalize(),s[1].setComponents(c+a,p+h,m+f,P+v).normalize(),s[2].setComponents(c+o,p+d,m+y,P+w).normalize(),s[3].setComponents(c-o,p-d,m-y,P-w).normalize(),i)s[4].setComponents(l,u,g,b).normalize(),s[5].setComponents(c-l,p-u,m-g,P-b).normalize();else if(s[4].setComponents(c-l,p-u,m-g,P-b).normalize(),t===zn)s[5].setComponents(c+l,p+u,m+g,P+b).normalize();else if(t===Ws)s[5].setComponents(l,u,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cs)}intersectsSprite(e){cs.center.set(0,0,0);let t=Kp.distanceTo(e.center);return cs.radius=.7071067811865476+t,cs.applyMatrix4(e.matrixWorld),this.intersectsSphere(cs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ro.x=s.normal.x>0?e.max.x:e.min.x,ro.y=s.normal.y>0?e.max.y:e.min.y,ro.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ro)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},nd=new wt,Eo=class n{constructor(){this.coordinateSystem=zn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];nd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new qi),i[s].setFromProjectionMatrix(nd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new qi),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Ao=class extends ri{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},id=new wt,lh=new Zs,ao=new Ei,oo=new B,Xr=class extends Ft{constructor(e=new on,t=new Ao){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ao.copy(i.boundingSphere),ao.applyMatrix4(s),ao.radius+=r,e.ray.intersectsSphere(ao)===!1)return;id.copy(s).invert(),lh.copy(e.ray).applyMatrix4(id);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let f=u,y=p;f<y;f++){let g=c.getX(f);oo.fromBufferAttribute(d,g),sd(oo,g,l,s,e,t,this)}}else{let u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let f=u,y=p;f<y;f++)oo.fromBufferAttribute(d,f),sd(oo,f,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function sd(n,e,t,i,s,r,a){let o=lh.distanceSqToPoint(n);if(o<t){let l=new B;lh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var qr=class extends yn{constructor(e=[],t=ys,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ai=class extends yn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ri=class extends yn{constructor(e,t,i=Zn,s,r,a,o=Kt,l=Kt,c,h=Ti,d=1){if(h!==Ti&&h!==Pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Yr=class extends Ri{constructor(e,t=Zn,i=ys,s,r,a=Kt,o=Kt,l,c=Ti){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},$r=class extends yn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},oi=class n extends on{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,p=0;f("z","y","x",-1,-1,i,t,e,a,r,0),f("z","y","x",1,-1,i,t,-e,a,r,1),f("x","z","y",1,1,e,i,t,s,a,2),f("x","z","y",1,-1,e,i,-t,s,a,3),f("x","y","z",1,-1,e,t,i,s,r,4),f("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new yt(c,3)),this.setAttribute("normal",new yt(h,3)),this.setAttribute("uv",new yt(d,2));function f(y,g,m,v,w,b,P,R,_,T,F){let D=b/_,z=P/T,A=b/2,L=P/2,E=R/2,k=_+1,U=T+1,G=0,ee=0,V=new B;for(let q=0;q<U;q++){let W=q*z-L;for(let le=0;le<k;le++){let Pe=le*D-A;V[y]=Pe*v,V[g]=W*w,V[m]=E,c.push(V.x,V.y,V.z),V[y]=0,V[g]=0,V[m]=R>0?1:-1,h.push(V.x,V.y,V.z),d.push(le/_),d.push(1-q/T),G+=1}}for(let q=0;q<T;q++)for(let W=0;W<_;W++){let le=u+W+k*q,Pe=u+W+k*(q+1),ne=u+(W+1)+k*(q+1),pe=u+(W+1)+k*q;l.push(le,Pe,pe),l.push(Pe,ne,pe),ee+=6}o.addGroup(p,ee,F),p+=ee,u+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var li=class n extends on{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],p=[],f=0,y=[],g=i/2,m=0;v(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new yt(d,3)),this.setAttribute("normal",new yt(u,3)),this.setAttribute("uv",new yt(p,2));function v(){let b=new B,P=new B,R=0,_=(t-e)/i;for(let T=0;T<=r;T++){let F=[],D=T/r,z=D*(t-e)+e;for(let A=0;A<=s;A++){let L=A/s,E=L*l+o,k=Math.sin(E),U=Math.cos(E);P.x=z*k,P.y=-D*i+g,P.z=z*U,d.push(P.x,P.y,P.z),b.set(k,_,U).normalize(),u.push(b.x,b.y,b.z),p.push(L,1-D),F.push(f++)}y.push(F)}for(let T=0;T<s;T++)for(let F=0;F<r;F++){let D=y[F][T],z=y[F+1][T],A=y[F+1][T+1],L=y[F][T+1];(e>0||F!==0)&&(h.push(D,z,L),R+=3),(t>0||F!==r-1)&&(h.push(z,A,L),R+=3)}c.addGroup(m,R,0),m+=R}function w(b){let P=f,R=new Oe,_=new B,T=0,F=b===!0?e:t,D=b===!0?1:-1;for(let A=1;A<=s;A++)d.push(0,g*D,0),u.push(0,D,0),p.push(.5,.5),f++;let z=f;for(let A=0;A<=s;A++){let E=A/s*l+o,k=Math.cos(E),U=Math.sin(E);_.x=F*U,_.y=g*D,_.z=F*k,d.push(_.x,_.y,_.z),u.push(0,D,0),R.x=k*.5+.5,R.y=U*.5*D+.5,p.push(R.x,R.y),f++}for(let A=0;A<s;A++){let L=P+A,E=z+A;b===!0?h.push(E,E+1,L):h.push(E+1,E,L),T+=3}c.addGroup(m,T,b===!0?1:2),m+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Zr=class n extends li{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ro=class n extends on{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new yt(r,3)),this.setAttribute("normal",new yt(r.slice(),3)),this.setAttribute("uv",new yt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let w=new B,b=new B,P=new B;for(let R=0;R<t.length;R+=3)p(t[R+0],w),p(t[R+1],b),p(t[R+2],P),l(w,b,P,v)}function l(v,w,b,P){let R=P+1,_=[];for(let T=0;T<=R;T++){_[T]=[];let F=v.clone().lerp(b,T/R),D=w.clone().lerp(b,T/R),z=R-T;for(let A=0;A<=z;A++)A===0&&T===R?_[T][A]=F:_[T][A]=F.clone().lerp(D,A/z)}for(let T=0;T<R;T++)for(let F=0;F<2*(R-T)-1;F++){let D=Math.floor(F/2);F%2===0?(u(_[T][D+1]),u(_[T+1][D]),u(_[T][D])):(u(_[T][D+1]),u(_[T+1][D+1]),u(_[T+1][D]))}}function c(v){let w=new B;for(let b=0;b<r.length;b+=3)w.x=r[b+0],w.y=r[b+1],w.z=r[b+2],w.normalize().multiplyScalar(v),r[b+0]=w.x,r[b+1]=w.y,r[b+2]=w.z}function h(){let v=new B;for(let w=0;w<r.length;w+=3){v.x=r[w+0],v.y=r[w+1],v.z=r[w+2];let b=g(v)/2/Math.PI+.5,P=m(v)/Math.PI+.5;a.push(b,1-P)}f(),d()}function d(){for(let v=0;v<a.length;v+=6){let w=a[v+0],b=a[v+2],P=a[v+4],R=Math.max(w,b,P),_=Math.min(w,b,P);R>.9&&_<.1&&(w<.2&&(a[v+0]+=1),b<.2&&(a[v+2]+=1),P<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function p(v,w){let b=v*3;w.x=e[b+0],w.y=e[b+1],w.z=e[b+2]}function f(){let v=new B,w=new B,b=new B,P=new B,R=new Oe,_=new Oe,T=new Oe;for(let F=0,D=0;F<r.length;F+=9,D+=6){v.set(r[F+0],r[F+1],r[F+2]),w.set(r[F+3],r[F+4],r[F+5]),b.set(r[F+6],r[F+7],r[F+8]),R.set(a[D+0],a[D+1]),_.set(a[D+2],a[D+3]),T.set(a[D+4],a[D+5]),P.copy(v).add(w).add(b).divideScalar(3);let z=g(P);y(R,D+0,v,z),y(_,D+2,w,z),y(T,D+4,b,z)}}function y(v,w,b,P){P<0&&v.x===1&&(a[w]=v.x-1),b.x===0&&b.z===0&&(a[w]=P/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,p=(a-h)/u;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Oe:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new B,s=[],r=[],a=[],o=new B,l=new wt;for(let p=0;p<=e;p++){let f=p/e;s[p]=this.getTangentAt(f,new B)}r[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(ot(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,f))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(ot(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let f=1;f<=e;f++)r[f].applyMatrix4(l.makeRotationAxis(s[f],p*f)),a[f].crossVectors(s[f],r[f])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Jr=class extends Gn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Oe){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Co=class extends Jr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Hh(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,p*=h,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var rd=new B,ad=new B,eh=new Hh,th=new Hh,nh=new Hh,Js=class extends Gn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new B){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(ad.subVectors(s[0],s[1]).add(s[0]),c=ad);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(rd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=rd),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(c.distanceToSquared(d),p),y=Math.pow(d.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(h),p);y<1e-4&&(y=1),f<1e-4&&(f=y),g<1e-4&&(g=y),eh.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,f,y,g),th.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,f,y,g),nh.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,f,y,g)}else this.curveType==="catmullrom"&&(eh.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),th.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),nh.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(eh.calc(l),th.calc(l),nh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new B().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function od(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function jp(n,e){let t=1-n;return t*t*e}function Qp(n,e){return 2*(1-n)*n*e}function em(n,e){return n*n*e}function Nr(n,e,t,i){return jp(n,e)+Qp(n,t)+em(n,i)}function tm(n,e){let t=1-n;return t*t*t*e}function nm(n,e){let t=1-n;return 3*t*t*n*e}function im(n,e){return 3*(1-n)*n*n*e}function sm(n,e){return n*n*n*e}function Ur(n,e,t,i,s){return tm(n,e)+nm(n,t)+im(n,i)+sm(n,s)}var Po=class extends Gn{constructor(e=new Oe,t=new Oe,i=new Oe,s=new Oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Oe){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ur(e,s.x,r.x,a.x,o.x),Ur(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Io=class extends Gn{constructor(e=new B,t=new B,i=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new B){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ur(e,s.x,r.x,a.x,o.x),Ur(e,s.y,r.y,a.y,o.y),Ur(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Lo=class extends Gn{constructor(e=new Oe,t=new Oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Oe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Do=class extends Gn{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},No=class extends Gn{constructor(e=new Oe,t=new Oe,i=new Oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Oe){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Nr(e,s.x,r.x,a.x),Nr(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Kr=class extends Gn{constructor(e=new B,t=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new B){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Nr(e,s.x,r.x,a.x),Nr(e,s.y,r.y,a.y),Nr(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Uo=class extends Gn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Oe){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(od(o,l.x,c.x,h.x,d.x),od(o,l.y,c.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Oe().fromArray(s))}return this}},rm=Object.freeze({__proto__:null,ArcCurve:Co,CatmullRomCurve3:Js,CubicBezierCurve:Po,CubicBezierCurve3:Io,EllipseCurve:Jr,LineCurve:Lo,LineCurve3:Do,QuadraticBezierCurve:No,QuadraticBezierCurve3:Kr,SplineCurve:Uo});var jr=class n extends Ro{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var $n=class n extends on{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,p=[],f=[],y=[],g=[];for(let m=0;m<h;m++){let v=m*u-a;for(let w=0;w<c;w++){let b=w*d-r;f.push(b,-v,0),y.push(0,0,1),g.push(w/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let w=v+c*m,b=v+c*(m+1),P=v+1+c*(m+1),R=v+1+c*m;p.push(w,b,R),p.push(b,P,R)}this.setIndex(p),this.setAttribute("position",new yt(f,3)),this.setAttribute("normal",new yt(y,3)),this.setAttribute("uv",new yt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Qr=class n extends on{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new B,u=new B,p=[],f=[],y=[],g=[];for(let m=0;m<=i;m++){let v=[],w=m/i,b=a+w*o,P=e*Math.cos(b),R=Math.sqrt(e*e-P*P),_=0;m===0&&a===0?_=.5/t:m===i&&l===Math.PI&&(_=-.5/t);for(let T=0;T<=t;T++){let F=T/t,D=s+F*r;d.x=-R*Math.cos(D),d.y=P,d.z=R*Math.sin(D),f.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),g.push(F+_,1-w),v.push(c++)}h.push(v)}for(let m=0;m<i;m++)for(let v=0;v<t;v++){let w=h[m][v+1],b=h[m][v],P=h[m+1][v],R=h[m+1][v+1];(m!==0||a>0)&&p.push(w,b,R),(m!==i-1||l<Math.PI)&&p.push(b,P,R)}this.setIndex(p),this.setAttribute("position",new yt(f,3)),this.setAttribute("normal",new yt(y,3)),this.setAttribute("uv",new yt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ps=class n extends on{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new B,p=new B,f=new B;for(let y=0;y<=i;y++){let g=a+y/i*o;for(let m=0;m<=s;m++){let v=m/s*r;p.x=(e+t*Math.cos(g))*Math.cos(v),p.y=(e+t*Math.cos(g))*Math.sin(v),p.z=t*Math.sin(g),c.push(p.x,p.y,p.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),f.subVectors(p,u).normalize(),h.push(f.x,f.y,f.z),d.push(m/s),d.push(y/i)}}for(let y=1;y<=i;y++)for(let g=1;g<=s;g++){let m=(s+1)*y+g-1,v=(s+1)*(y-1)+g-1,w=(s+1)*(y-1)+g,b=(s+1)*y+g;l.push(m,v,b),l.push(v,w,b)}this.setIndex(l),this.setAttribute("position",new yt(c,3)),this.setAttribute("normal",new yt(h,3)),this.setAttribute("uv",new yt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var ea=class n extends on{constructor(e=new Kr(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new B,l=new B,c=new Oe,h=new B,d=[],u=[],p=[],f=[];y(),this.setIndex(f),this.setAttribute("position",new yt(d,3)),this.setAttribute("normal",new yt(u,3)),this.setAttribute("uv",new yt(p,2));function y(){for(let w=0;w<t;w++)g(w);g(r===!1?t:0),v(),m()}function g(w){h=e.getPointAt(w/t,h);let b=a.normals[w],P=a.binormals[w];for(let R=0;R<=s;R++){let _=R/s*Math.PI*2,T=Math.sin(_),F=-Math.cos(_);l.x=F*b.x+T*P.x,l.y=F*b.y+T*P.y,l.z=F*b.z+T*P.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,d.push(o.x,o.y,o.z)}}function m(){for(let w=1;w<=t;w++)for(let b=1;b<=s;b++){let P=(s+1)*(w-1)+(b-1),R=(s+1)*w+(b-1),_=(s+1)*w+b,T=(s+1)*(w-1)+b;f.push(P,R,T),f.push(R,_,T)}}function v(){for(let w=0;w<=t;w++)for(let b=0;b<=s;b++)c.x=w/t,c.y=b/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new rm[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Ms(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(ld(s))s.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(ld(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function gn(n){let e={};for(let t=0;t<n.length;t++){let i=Ms(n[t]);for(let s in i)e[s]=i[s]}return e}function ld(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function am(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Vh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var sf={clone:Ms,merge:gn},om=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ln=class extends ri{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=om,this.fragmentShader=lm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ms(e.uniforms),this.uniformsGroups=am(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new We().setHex(s.value);break;case"v2":this.uniforms[i].value=new Oe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new B().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Et().fromArray(s.value);break;case"m3":this.uniforms[i].value=new et().fromArray(s.value);break;case"m4":this.uniforms[i].value=new wt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Fo=class extends Ln{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ln=class extends ri{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ya,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ta=class extends ln{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Oe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ot(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new We(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new We(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new We(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return hs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){hs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var na=class extends ri{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ya,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=Ko,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Oo=class extends ri{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Bo=class extends ri{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Bs(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function lo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Yi=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ko=class extends Yi{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rh,endingEnd:rh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ah:r=e,o=2*t-i;break;case oh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ah:a=e,l=2*i-t;break;case oh:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,f=(i-t)/(s-t),y=f*f,g=y*f,m=-u*g+2*u*y-u*f,v=(1+u)*g+(-1.5-2*u)*y+(-.5+u)*f+1,w=(-1-p)*g+(1.5+p)*y+.5*f,b=p*g-p*y;for(let P=0;P!==o;++P)r[P]=m*a[h+P]+v*a[c+P]+w*a[l+P]+b*a[d+P];return r}},zo=class extends Yi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Go=class extends Yi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ho=class extends Yi{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let f=(i-t)/(s-t),y=1-f;for(let g=0;g!==o;++g)r[g]=a[c+g]*y+a[l+g]*f;return r}let u=o*2,p=e-1;for(let f=0;f!==o;++f){let y=a[c+f],g=a[l+f],m=p*u+f*2,v=d[m],w=d[m+1],b=e*u+f*2,P=h[b],R=h[b+1],_=hm(i,t,v,P,s);r[f]=rf(_,y,w,R,g)}return r}};function rf(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function cm(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function hm(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=rf(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=cm(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Dn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Bs(t,this.TimeBufferType),this.values=Bs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Bs(e.times,Array),values:Bs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),lo(e.settings)&&(i.settings={inTangents:Bs(e.settings.inTangents,Array),outTangents:Bs(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ho(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Fr:t=this.InterpolantFactoryMethodDiscrete;break;case bo:t=this.InterpolantFactoryMethodLinear;break;case uo:t=this.InterpolantFactoryMethodSmooth;break;case sh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ze("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fr;case this.InterpolantFactoryMethodLinear:return bo;case this.InterpolantFactoryMethodSmooth:return uo;case this.InterpolantFactoryMethodBezier:return sh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;lo(this.settings)&&(cd(this.settings.inTangents,e),cd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;lo(this.settings)&&(hd(this.settings.inTangents,e),hd(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Qe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Qe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&xp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Qe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===uo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*i,u=d-i,p=d+i;for(let f=0;f!==i;++f){let y=t[d+f];if(y!==t[u+f]||y!==t[p+f]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,u=a*i;for(let p=0;p!==i;++p)t[u+p]=t[d+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,lo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function cd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function hd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=bo;var $i=class extends Dn{constructor(e,t,i){super(e,t,i)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Fr;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Vo=class extends Dn{constructor(e,t,i,s){super(e,t,i,s)}};Vo.prototype.ValueTypeName="color";var Wo=class extends Dn{constructor(e,t,i,s){super(e,t,i,s)}};Wo.prototype.ValueTypeName="number";var Xo=class extends Yi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)ni.slerpFlat(r,0,a,c-o,a,c,l);return r}},ia=class extends Dn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Xo(this.times,this.values,this.getValueSize(),e)}};ia.prototype.ValueTypeName="quaternion";ia.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends Dn{constructor(e,t,i){super(e,t,i)}};Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Fr;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var qo=class extends Dn{constructor(e,t,i,s){super(e,t,i,s)}};qo.prototype.ValueTypeName="vector";var Yo=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],f=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},af=new Yo,$o=class{constructor(e){this.manager=e!==void 0?e:af,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};$o.DEFAULT_MATERIAL_NAME="__DEFAULT";var ms=class extends Ft{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},sa=class extends ms{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ih=new wt,ud=new B,dd=new B,Ks=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Oe(512,512),this.mapType=Sn,this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qi,this._frameExtents=new Oe(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ud.setFromMatrixPosition(e.matrixWorld),t.position.copy(ud),dd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(dd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){ih.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(ih,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ws||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ih)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},co=new B,ho=new ni,Qn=new B,ra=class extends Ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(co,ho,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(co,ho,Qn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(co,ho,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(co,ho,Qn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Vi=new B,fd=new Oe,pd=new Oe,sn=class extends ra{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=us*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Lr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return us*2*Math.atan(Math.tan(Lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z)}getViewSize(e,t){return this.getViewBounds(e,fd,pd),t.subVectors(pd,fd)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Lr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ch=class extends Ks{constructor(){super(new sn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=us*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},aa=class extends ms{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new ch}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},hh=class extends Ks{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0}},oa=class extends ms{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new hh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},la=class extends ra{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},uh=class extends Ks{constructor(){super(new la(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ca=class extends ms{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.shadow=new uh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ks=-90,zs=1,js=class extends Ft{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(ks,zs,e,t);s.layers=this.layers,this.add(s);let r=new sn(ks,zs,e,t);r.layers=this.layers,this.add(r);let a=new sn(ks,zs,e,t);a.layers=this.layers,this.add(a);let o=new sn(ks,zs,e,t);o.layers=this.layers,this.add(o);let l=new sn(ks,zs,e,t);l.layers=this.layers,this.add(l);let c=new sn(ks,zs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===zn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ws)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},Zo=class extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Wh="\\[\\]\\.:\\/",um=new RegExp("["+Wh+"]","g"),Xh="[^"+Wh+"]",dm="[^"+Wh.replace("\\.","")+"]",fm=/((?:WC+[\/:])*)/.source.replace("WC",Xh),pm=/(WCOD+)?/.source.replace("WCOD",dm),mm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xh),gm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xh),xm=new RegExp("^"+fm+pm+mm+gm+"$"),_m=["material","materials","bones","map"],dh=class{constructor(e,t,i){let s=i||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ut=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(um,"")}static parseTrackName(e){let t=xm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);_m.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=dh;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Qy=new Float32Array(1);var md=new wt,ha=class{constructor(e,t,i=0,s=1/0){this.ray=new Zs(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Ys,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Qe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return md.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(md),this}intersectObject(e,t=!0,i=[]){return fh(e,this,i,t),i.sort(gd),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)fh(e[s],this,i,t);return i.sort(gd),i}};function gd(n,e){return n.distance-e.distance}function fh(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)fh(r[a],e,t,!0)}}var Kh=class Kh{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Kh.prototype.isMatrix2=!0;var ph=Kh;function qh(n,e,t,i){let s=ym(i);switch(t){case Lh:return n*e;case sl:return n*e/s.components*s.byteLength;case rl:return n*e/s.components*s.byteLength;case Ki:return n*e*2/s.components*s.byteLength;case al:return n*e*2/s.components*s.byteLength;case Dh:return n*e*3/s.components*s.byteLength;case Un:return n*e*4/s.components*s.byteLength;case ol:return n*e*4/s.components*s.byteLength;case fa:case pa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ma:case ga:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case cl:case ul:return Math.max(n,16)*Math.max(e,8)/4;case ll:case hl:return Math.max(n,8)*Math.max(e,8)/2;case dl:case fl:case ml:case gl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case pl:case xa:case xl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _l:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case vl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case bl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Sl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case wl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Tl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case El:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Al:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Rl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Cl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Pl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Il:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ll:case Dl:case Nl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ul:case Fl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case _a:case Ol:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ym(n){switch(n){case Sn:case Rh:return{byteLength:1,components:1};case nr:case Ch:case Jn:return{byteLength:2,components:1};case nl:case il:return{byteLength:2,components:4};case Zn:case tl:case Hn:return{byteLength:4,components:1};case Ph:case Ih:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Rf(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Mm(n){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let h=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,h);else{d.sort((p,f)=>p.start-f.start);let u=0;for(let p=1;p<d.length;p++){let f=d[u],y=d[p];y.start<=f.start+f.count+1?f.count=Math.max(f.count,y.start+y.count-f.start):(++u,d[u]=y)}d.length=u+1;for(let p=0,f=d.length;p<f;p++){let y=d[p];n.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var bm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sm=`#ifdef USE_ALPHAHASH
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
#endif`,wm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Em=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Am=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rm=`#ifdef USE_AOMAP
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
#endif`,Cm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pm=`#ifdef USE_BATCHING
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
#endif`,Im=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Um=`#ifdef USE_IRIDESCENCE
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
#endif`,Fm=`#ifdef USE_BUMPMAP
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
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Xm=`#define PI 3.141592653589793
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
} // validated`,qm=`vec3 transformedNormal = objectNormal;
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
#endif`,Ym=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$m=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Km="gl_FragColor = linearToOutputTexel( gl_FragColor );",jm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qm=`#ifdef USE_ENVMAP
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
#endif`,e0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,t0=`#ifdef USE_ENVMAP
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
#endif`,n0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,i0=`#ifdef USE_ENVMAP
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
#endif`,s0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,r0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,a0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,o0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,l0=`#ifdef USE_GRADIENTMAP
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
}`,c0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,h0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,u0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,d0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,f0=`#ifdef USE_ENVMAP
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
#endif`,p0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,m0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,g0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,x0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_0=`PhysicalMaterial material;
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
#endif`,y0=`uniform sampler2D dfgLUT;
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
}`,v0=`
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
#endif`,M0=`#if defined( RE_IndirectDiffuse )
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
#endif`,b0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,S0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,w0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,T0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,R0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,C0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,P0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,I0=`#if defined( USE_POINTS_UV )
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
#endif`,L0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,D0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,N0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,U0=`#if defined( USE_MORPHCOLORS )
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
#endif`,F0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O0=`#ifdef USE_MORPHTARGETS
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
#endif`,B0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,z0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,G0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,W0=`#ifdef USE_NORMALMAP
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
#endif`,X0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,q0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Y0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Z0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,J0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,K0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,j0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Q0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,eg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ng=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ag=`float getShadowMask() {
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
}`,og=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lg=`#ifdef USE_SKINNING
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
#endif`,cg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hg=`#ifdef USE_SKINNING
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
#endif`,ug=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mg=`#ifdef USE_TRANSMISSION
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
#endif`,gg=`#ifdef USE_TRANSMISSION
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
#endif`,xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bg=`uniform sampler2D t2D;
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
}`,Sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wg=`uniform float backgroundBlurriness;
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ag=`#include <common>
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
}`,Rg=`#if DEPTH_PACKING == 3200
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
}`,Cg=`#define DISTANCE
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
}`,Pg=`#define DISTANCE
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
}`,Ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dg=`uniform float scale;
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
}`,Ng=`uniform vec3 diffuse;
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
}`,Ug=`#include <common>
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
}`,Fg=`uniform vec3 diffuse;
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
}`,Og=`#define LAMBERT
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
}`,Bg=`#define LAMBERT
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
}`,kg=`#define MATCAP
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
}`,zg=`#define MATCAP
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
}`,Gg=`#define NORMAL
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
}`,Hg=`#define NORMAL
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
}`,Vg=`#define PHONG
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
}`,Wg=`#define PHONG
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
}`,Xg=`#define STANDARD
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
}`,qg=`#define STANDARD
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
}`,Yg=`#define TOON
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
}`,$g=`#define TOON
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
}`,Zg=`uniform float size;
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
}`,Jg=`uniform vec3 diffuse;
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
}`,Kg=`#include <common>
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
}`,jg=`uniform vec3 color;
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
}`,Qg=`uniform float rotation;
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
}`,ex=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:bm,alphahash_pars_fragment:Sm,alphamap_fragment:wm,alphamap_pars_fragment:Tm,alphatest_fragment:Em,alphatest_pars_fragment:Am,aomap_fragment:Rm,aomap_pars_fragment:Cm,batching_pars_vertex:Pm,batching_vertex:Im,begin_vertex:Lm,beginnormal_vertex:Dm,bsdfs:Nm,iridescence_fragment:Um,bumpmap_pars_fragment:Fm,clipping_planes_fragment:Om,clipping_planes_pars_fragment:Bm,clipping_planes_pars_vertex:km,clipping_planes_vertex:zm,color_fragment:Gm,color_pars_fragment:Hm,color_pars_vertex:Vm,color_vertex:Wm,common:Xm,defaultnormal_vertex:qm,displacementmap_pars_vertex:Ym,displacementmap_vertex:$m,emissivemap_fragment:Zm,emissivemap_pars_fragment:Jm,colorspace_fragment:Km,colorspace_pars_fragment:jm,envmap_fragment:Qm,envmap_common_pars_fragment:e0,envmap_pars_fragment:t0,envmap_pars_vertex:n0,envmap_physical_pars_fragment:f0,envmap_vertex:i0,fog_vertex:s0,fog_pars_vertex:r0,fog_fragment:a0,fog_pars_fragment:o0,gradientmap_pars_fragment:l0,lightmap_pars_fragment:c0,lights_lambert_fragment:h0,lights_lambert_pars_fragment:u0,lights_pars_begin:d0,lights_toon_fragment:p0,lights_toon_pars_fragment:m0,lights_phong_fragment:g0,lights_phong_pars_fragment:x0,lights_physical_fragment:_0,lights_physical_pars_fragment:y0,lights_fragment_begin:v0,lights_fragment_maps:M0,lights_fragment_end:b0,lightprobes_pars_fragment:S0,logdepthbuf_fragment:w0,logdepthbuf_pars_fragment:T0,logdepthbuf_pars_vertex:E0,logdepthbuf_vertex:A0,map_fragment:R0,map_pars_fragment:C0,map_particle_fragment:P0,map_particle_pars_fragment:I0,metalnessmap_fragment:L0,metalnessmap_pars_fragment:D0,morphinstance_vertex:N0,morphcolor_vertex:U0,morphnormal_vertex:F0,morphtarget_pars_vertex:O0,morphtarget_vertex:B0,normal_fragment_begin:k0,normal_fragment_maps:z0,normal_pars_fragment:G0,normal_pars_vertex:H0,normal_vertex:V0,normalmap_pars_fragment:W0,clearcoat_normal_fragment_begin:X0,clearcoat_normal_fragment_maps:q0,clearcoat_pars_fragment:Y0,iridescence_pars_fragment:$0,opaque_fragment:Z0,packing:J0,premultiplied_alpha_fragment:K0,project_vertex:j0,dithering_fragment:Q0,dithering_pars_fragment:eg,roughnessmap_fragment:tg,roughnessmap_pars_fragment:ng,shadowmap_pars_fragment:ig,shadowmap_pars_vertex:sg,shadowmap_vertex:rg,shadowmask_pars_fragment:ag,skinbase_vertex:og,skinning_pars_vertex:lg,skinning_vertex:cg,skinnormal_vertex:hg,specularmap_fragment:ug,specularmap_pars_fragment:dg,tonemapping_fragment:fg,tonemapping_pars_fragment:pg,transmission_fragment:mg,transmission_pars_fragment:gg,uv_pars_fragment:xg,uv_pars_vertex:_g,uv_vertex:yg,worldpos_vertex:vg,background_vert:Mg,background_frag:bg,backgroundCube_vert:Sg,backgroundCube_frag:wg,cube_vert:Tg,cube_frag:Eg,depth_vert:Ag,depth_frag:Rg,distance_vert:Cg,distance_frag:Pg,equirect_vert:Ig,equirect_frag:Lg,linedashed_vert:Dg,linedashed_frag:Ng,meshbasic_vert:Ug,meshbasic_frag:Fg,meshlambert_vert:Og,meshlambert_frag:Bg,meshmatcap_vert:kg,meshmatcap_frag:zg,meshnormal_vert:Gg,meshnormal_frag:Hg,meshphong_vert:Vg,meshphong_frag:Wg,meshphysical_vert:Xg,meshphysical_frag:qg,meshtoon_vert:Yg,meshtoon_frag:$g,points_vert:Zg,points_frag:Jg,shadow_vert:Kg,shadow_frag:jg,sprite_vert:Qg,sprite_frag:ex},Ie={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},ui={basic:{uniforms:gn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:gn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new We(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:gn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:gn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:gn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new We(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:gn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:gn([Ie.points,Ie.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:gn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:gn([Ie.common,Ie.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:gn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:gn([Ie.sprite,Ie.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:gn([Ie.common,Ie.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:gn([Ie.lights,Ie.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};ui.physical={uniforms:gn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var Bl={r:0,b:0,g:0},tx=new wt,Cf=new et;Cf.set(-1,0,0,0,1,0,0,0,1);function nx(n,e,t,i,s,r){let a=new We(0),o=s===!0?0:1,l,c,h=null,d=0,u=null;function p(v){let w=v.isScene===!0?v.background:null;if(w&&w.isTexture){let b=v.backgroundBlurriness>0;w=e.get(w,b)}return w}function f(v){let w=!1,b=p(v);b===null?g(a,o):b&&b.isColor&&(g(b,1),w=!0);let P=n.xr.getEnvironmentBlendMode();P==="additive"?t.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(v,w){let b=p(w);b&&b.isCubeTexture?(c===void 0&&(c=new At(new oi(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:Ms(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(P,R,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(tx.makeRotationFromEuler(w.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Cf),c.material.toneMapped=ut.getTransfer(b.colorSpace)!==St,(h!==b||d!==b.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=b,d=b.version,u=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new At(new $n(2,2),new Ln({name:"BackgroundMaterial",uniforms:Ms(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:Ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ut.getTransfer(b.colorSpace)!==St,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||d!==b.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=b,d=b.version,u=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,w){v.getRGB(Bl,Vh(n)),t.buffers.color.setClear(Bl.r,Bl.g,Bl.b,w,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,w=1){a.set(v),o=w,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,g(a,o)},render:f,addToRenderList:y,dispose:m}}function ix(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(z,A,L,E,k){let U=!1,G=d(z,E,L,A);r!==G&&(r=G,c(r.object)),U=p(z,E,L,k),U&&f(z,E,L,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,b(z,A,L,E),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return n.createVertexArray()}function c(z){return n.bindVertexArray(z)}function h(z){return n.deleteVertexArray(z)}function d(z,A,L,E){let k=E.wireframe===!0,U=i[A.id];U===void 0&&(U={},i[A.id]=U);let G=z.isInstancedMesh===!0?z.id:0,ee=U[G];ee===void 0&&(ee={},U[G]=ee);let V=ee[L.id];V===void 0&&(V={},ee[L.id]=V);let q=V[k];return q===void 0&&(q=u(l()),V[k]=q),q}function u(z){let A=[],L=[],E=[];for(let k=0;k<t;k++)A[k]=0,L[k]=0,E[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:L,attributeDivisors:E,object:z,attributes:{},index:null}}function p(z,A,L,E){let k=r.attributes,U=A.attributes,G=0,ee=L.getAttributes();for(let V in ee)if(ee[V].location>=0){let W=k[V],le=U[V];if(le===void 0&&(V==="instanceMatrix"&&z.instanceMatrix&&(le=z.instanceMatrix),V==="instanceColor"&&z.instanceColor&&(le=z.instanceColor)),W===void 0||W.attribute!==le||le&&W.data!==le.data)return!0;G++}return r.attributesNum!==G||r.index!==E}function f(z,A,L,E){let k={},U=A.attributes,G=0,ee=L.getAttributes();for(let V in ee)if(ee[V].location>=0){let W=U[V];W===void 0&&(V==="instanceMatrix"&&z.instanceMatrix&&(W=z.instanceMatrix),V==="instanceColor"&&z.instanceColor&&(W=z.instanceColor));let le={};le.attribute=W,W&&W.data&&(le.data=W.data),k[V]=le,G++}r.attributes=k,r.attributesNum=G,r.index=E}function y(){let z=r.newAttributes;for(let A=0,L=z.length;A<L;A++)z[A]=0}function g(z){m(z,0)}function m(z,A){let L=r.newAttributes,E=r.enabledAttributes,k=r.attributeDivisors;L[z]=1,E[z]===0&&(n.enableVertexAttribArray(z),E[z]=1),k[z]!==A&&(n.vertexAttribDivisor(z,A),k[z]=A)}function v(){let z=r.newAttributes,A=r.enabledAttributes;for(let L=0,E=A.length;L<E;L++)A[L]!==z[L]&&(n.disableVertexAttribArray(L),A[L]=0)}function w(z,A,L,E,k,U,G){G===!0?n.vertexAttribIPointer(z,A,L,k,U):n.vertexAttribPointer(z,A,L,E,k,U)}function b(z,A,L,E){y();let k=E.attributes,U=L.getAttributes(),G=A.defaultAttributeValues;for(let ee in U){let V=U[ee];if(V.location>=0){let q=k[ee];if(q===void 0&&(ee==="instanceMatrix"&&z.instanceMatrix&&(q=z.instanceMatrix),ee==="instanceColor"&&z.instanceColor&&(q=z.instanceColor)),q!==void 0){let W=q.normalized,le=q.itemSize,Pe=e.get(q);if(Pe===void 0)continue;let ne=Pe.buffer,pe=Pe.type,we=Pe.bytesPerElement,Ve=pe===n.INT||pe===n.UNSIGNED_INT||q.gpuType===tl;if(q.isInterleavedBufferAttribute){let Ee=q.data,Ke=Ee.isInterleavedBuffer===!0?Ee.stride:Ee.itemSize,Dt=q.offset;if(Ee.isInstancedInterleavedBuffer||Ee.isInstancedBufferAttribute){for(let ze=0;ze<V.locationSize;ze++)m(V.location+ze,Ee.meshPerAttribute);z.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=Ee.meshPerAttribute*Ee.count)}else for(let ze=0;ze<V.locationSize;ze++)g(V.location+ze);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let ze=0;ze<V.locationSize;ze++)w(V.location+ze,le/V.locationSize,pe,W,Ke*we,(Dt+le/V.locationSize*ze)*we,Ve)}else{if(q.isInstancedBufferAttribute){for(let Ee=0;Ee<V.locationSize;Ee++)m(V.location+Ee,q.meshPerAttribute);z.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Ee=0;Ee<V.locationSize;Ee++)g(V.location+Ee);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let Ee=0;Ee<V.locationSize;Ee++)w(V.location+Ee,le/V.locationSize,pe,W,le*we,le/V.locationSize*Ee*we,Ve)}}else if(G!==void 0){let W=G[ee];if(W!==void 0)switch(W.length){case 2:n.vertexAttrib2fv(V.location,W);break;case 3:n.vertexAttrib3fv(V.location,W);break;case 4:n.vertexAttrib4fv(V.location,W);break;default:n.vertexAttrib1fv(V.location,W)}}}}v()}function P(){F();for(let z in i){let A=i[z];for(let L in A){let E=A[L];for(let k in E){let U=E[k];for(let G in U)h(U[G].object),delete U[G];delete E[k]}}delete i[z]}}function R(z){if(i[z.id]===void 0)return;let A=i[z.id];for(let L in A){let E=A[L];for(let k in E){let U=E[k];for(let G in U)h(U[G].object),delete U[G];delete E[k]}}delete i[z.id]}function _(z){for(let A in i){let L=i[A];for(let E in L){let k=L[E];if(k[z.id]===void 0)continue;let U=k[z.id];for(let G in U)h(U[G].object),delete U[G];delete k[z.id]}}}function T(z){for(let A in i){let L=i[A],E=z.isInstancedMesh===!0?z.id:0,k=L[E];if(k!==void 0){for(let U in k){let G=k[U];for(let ee in G)h(G[ee].object),delete G[ee];delete k[U]}delete L[E],Object.keys(L).length===0&&delete i[A]}}}function F(){D(),a=!0,r!==s&&(r=s,c(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:D,dispose:P,releaseStatesOfGeometry:R,releaseStatesOfObject:T,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:g,disableUnusedAttributes:v}}function sx(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function rx(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Un&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let T=_===Jn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Sn&&_!==Hn&&!T&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ze("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=n.getParameter(n.MAX_SAMPLES),R=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:f,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:b,maxSamples:P,samples:R}}function ax(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Pn,o=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||i!==0||s;return s=u,i=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,p){let f=d.clippingPlanes,y=d.clipIntersection,g=d.clipShadows,m=n.get(d);if(!s||f===null||f.length===0||r&&!g)r?h(null):c();else{let v=r?0:i,w=v*4,b=m.clippingState||null;l.value=b,b=h(f,u,w,p);for(let P=0;P!==w;++P)b[P]=t[P];m.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,p,f){let y=d!==null?d.length:0,g=null;if(y!==0){if(g=l.value,f!==!0||g===null){let m=p+y*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let w=0,b=p;w!==y;++w,b+=4)a.copy(d[w]).applyMatrix4(v,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}var ba=class extends In{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new qr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new oi(5,5,5),r=new Ln({name:"CubemapFromEquirect",uniforms:Ms(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:cn,blending:xs});r.uniforms.tEquirect.value=t;let a=new At(s,r),o=t.minFilter;return t.minFilter===Ci&&(t.minFilter=an),new js(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},of=256,ox=3,lx=20,Pf=256,If=16,cx=3,hx=new B,ux=new We,ar=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new js(1,10,null),this._boxMesh=new At(new oi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=hx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,f=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(ux));let g=new js(i,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=f,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(of,zh(e))}_fromTexture(e,t){e.mapping===ys||e.mapping===tr?this._setSize(e.image.length===0?of:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=lf(e,!1,!1),i=Math.log2(e)-ox;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=lf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ys||e.mapping===tr?(this._cubemapMaterial===null&&(this._cubemapMaterial=hf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=cf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=dx(),this._integrationMaterial=fx());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/If);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-cx)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Pf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=px());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function lf(n,e,t){return new ba(n,{minFilter:Ci,generateMipmaps:e,type:Jn,colorSpace:Or,depthBuffer:t})}function Sa(n,e,t){return new Ln({name:n,uniforms:e,vertexShader:rt.cube_vert,fragmentShader:t,side:cn,blending:xs,depthTest:!1,depthWrite:!1})}function dx(){return Sa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Pf}u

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
	`)}function fx(){return Sa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:If}},`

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
	`)}function px(){return Sa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${lx}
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
	`)}function cf(){return Sa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function hf(){return Sa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function mx(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===jo||p===Qo)if(e.has(u)){let f=e.get(u).texture;return o(f,u.mapping)}else{let f=u.image;if(f&&f.height>0){let y=new ba(f.height);return y.fromEquirectangularTexture(n,u),e.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,f=p===jo||p===Qo,y=p===ys||p===tr;if(f||y){let g=t.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new ar(n)),g=f?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let v=u.image;return f&&v&&v.height>0||y&&v&&l(v)?(i===null&&(i=new ar(n)),g=f?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,p){return p===jo?u.mapping=ys:p===Qo&&(u.mapping=tr),u}function l(u){let p=0,f=6;for(let y=0;y<f;y++)u[y]!==void 0&&p++;return p===f}function c(u){let p=u.target;p.removeEventListener("dispose",c);let f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function gx(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&hs("WebGLRenderer: "+i+" extension not supported."),s}}}function xx(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(f=>delete s[f]);function o(f){l(f.target)}function l(f){f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id],a.unregister(f);let y=r.get(f);y&&(e.remove(y),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function c(f,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function h(f){let y=f.attributes;for(let g in y)e.update(y[g],n.ARRAY_BUFFER)}function d(f){let y=f.index,g=f.attributes.position,m=0;if(g===void 0)return;let v=y!==null?y.array.length:g.array.length/3-1,w=g.count>=65535?Vr:Hr,b=new w(Math.ceil(v/3)*6,1),P=b.array;if(y!==null){let _=y.array;m=y.version;for(let T=0,F=0;T<v;T+=3){let D=_[T+0],z=_[T+1],A=_[T+2];P[F++]=D,P[F++]=z,P[F++]=z,P[F++]=A,P[F++]=A,P[F++]=D}}else{m=g.version;for(let _=0,T=0;_<v;_+=3){let F=_+0,D=_+1,z=_+2;P[T++]=F,P[T++]=D,P[T++]=D,P[T++]=z,P[T++]=z,P[T++]=F}}b.version=m;let R=r.get(f);R&&e.remove(R),r.set(f,b)}function u(f){let y=r.get(f);if(y){let g=f.index;g!==null&&y.version<g.version&&d(f)}else d(f);return r.get(f)}function p(){for(let f in s){let y=s[f].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function _x(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*a),t.update(u,i,1)}function c(d,u,p){p!==0&&(n.drawElementsInstanced(i,u,r,d*a,p),t.update(u,i,p))}function h(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,p);let y=0;for(let g=0;g<p;g++)y+=u[g];t.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function yx(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Qe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function vx(n,e,t){let i=new WeakMap,s=new Et;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let F=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",F)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],w=0;p===!0&&(w=1),f===!0&&(w=2),y===!0&&(w=3);let b=o.attributes.position.count*w,P=1;b>e.maxTextureSize&&(P=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let R=new Float32Array(b*P*4*d),_=new zr(R,b,P,d);_.type=Hn,_.needsUpdate=!0;let T=w*4;for(let D=0;D<d;D++){let z=g[D],A=m[D],L=v[D],E=b*P*4*D;for(let k=0;k<z.count;k++){let U=k*T;p===!0&&(s.fromBufferAttribute(z,k),R[E+U+0]=s.x,R[E+U+1]=s.y,R[E+U+2]=s.z,R[E+U+3]=0),f===!0&&(s.fromBufferAttribute(A,k),R[E+U+4]=s.x,R[E+U+5]=s.y,R[E+U+6]=s.z,R[E+U+7]=0),y===!0&&(s.fromBufferAttribute(L,k),R[E+U+8]=s.x,R[E+U+9]=s.y,R[E+U+10]=s.z,R[E+U+11]=L.itemSize===4?s.w:1)}}u={count:d,texture:_,size:new Oe(b,P)},i.set(o,u),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let f=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",f),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Mx(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var bx={[Mh]:"LINEAR_TONE_MAPPING",[bh]:"REINHARD_TONE_MAPPING",[Sh]:"CINEON_TONE_MAPPING",[ua]:"ACES_FILMIC_TONE_MAPPING",[Th]:"AGX_TONE_MAPPING",[Eh]:"NEUTRAL_TONE_MAPPING",[wh]:"CUSTOM_TONE_MAPPING"};function Sx(n,e,t,i,s,r){let a=new In(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new on;h.setAttribute("position",new yt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new yt([0,2,0,0,2,0],2));let d=new Fo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new At(h,d),p=new la(-1,1,1,-1,0,1),f=null,y=null,g=!1,m,v=null,w=[],b=!1;this.setSize=function(P,R){a.setSize(P,R),o!==null&&o.setSize(P,R),l!==null&&l.setSize(P,R);for(let _=0;_<w.length;_++){let T=w[_];T.setSize&&T.setSize(P,R)}},this.setEffects=function(P){w=P,b=w.length>0&&w[0].isRenderPass===!0;let R=a.width,_=a.height;w.length>0&&o===null&&(o=new In(R,_,{type:Jn,depthBuffer:!1,stencilBuffer:!1}),l=new In(R,_,{type:Jn,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&w.some(F=>F.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&c===null&&(c=new Ri(R,_),r===!0&&(c.format=Pi,c.type=vs)),a.dispose(),a.depthTexture=T?c:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let F=0;F<w.length;F++){let D=w[F];D.setSize&&D.setSize(R,_),T&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(P,R){if(g||P.toneMapping===ci&&w.length===0)return!1;if(v=R,R!==null){let _=R.width,T=R.height;(a.width!==_||a.height!==T)&&this.setSize(_,T)}return b===!1&&P.setRenderTarget(a),m=P.toneMapping,P.toneMapping=ci,!0},this.hasRenderPass=function(){return b},this.end=function(P,R){P.toneMapping=m,g=!0;let _=a,T=o;for(let F=0;F<w.length;F++){let D=w[F];D.enabled!==!1&&(D.render(P,T,_,R),D.needsSwap!==!1&&(_=T,T=T===o?l:o))}if(f!==P.outputColorSpace||y!==P.toneMapping){f=P.outputColorSpace,y=P.toneMapping,d.defines={},ut.getTransfer(f)===St&&(d.defines.SRGB_TRANSFER="");let F=bx[y];F&&(d.defines[F]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,P.setRenderTarget(v),P.render(u,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Lf=new yn,Df=new Ri(1,1),Nf=new Yr(1),Uf=new zr,Ff=new To,Of=new qr,uf=[],df=[],ff=new Float32Array(16),pf=new Float32Array(9),mf=new Float32Array(4);function or(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=uf[s];if(r===void 0&&(r=new Float32Array(s),uf[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Yt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Gl(n,e){let t=df[e];t===void 0&&(t=new Int32Array(e),df[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function wx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Tx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2fv(this.addr,e),Yt(t,e)}}function Ex(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;n.uniform3fv(this.addr,e),Yt(t,e)}}function Ax(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4fv(this.addr,e),Yt(t,e)}}function Rx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,i))return;mf.set(i),n.uniformMatrix2fv(this.addr,!1,mf),Yt(t,i)}}function Cx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,i))return;pf.set(i),n.uniformMatrix3fv(this.addr,!1,pf),Yt(t,i)}}function Px(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,i))return;ff.set(i),n.uniformMatrix4fv(this.addr,!1,ff),Yt(t,i)}}function Ix(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Lx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2iv(this.addr,e),Yt(t,e)}}function Dx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3iv(this.addr,e),Yt(t,e)}}function Nx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4iv(this.addr,e),Yt(t,e)}}function Ux(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Fx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2uiv(this.addr,e),Yt(t,e)}}function Ox(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3uiv(this.addr,e),Yt(t,e)}}function Bx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4uiv(this.addr,e),Yt(t,e)}}function Hl(n){return n.version===0&&(n.compareFunction=Fh,n.needsUpdate=!0),n}function kx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Hl(Df):r=Lf,t.setTexture2D(e||r,s)}function zx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Ff,s)}function Gx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Hl(Nf):r=Of,t.setTextureCube(e||r,s)}function Hx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Uf,s)}function Vx(n){switch(n){case 5126:return wx;case 35664:return Tx;case 35665:return Ex;case 35666:return Ax;case 35674:return Rx;case 35675:return Cx;case 35676:return Px;case 5124:case 35670:return Ix;case 35667:case 35671:return Lx;case 35668:case 35672:return Dx;case 35669:case 35673:return Nx;case 5125:return Ux;case 36294:return Fx;case 36295:return Ox;case 36296:return Bx;case 35678:case 36198:case 36298:case 36306:case 35682:return kx;case 35679:case 36299:case 36307:return zx;case 35680:case 36300:case 36308:case 36293:return Gx;case 36289:case 36303:case 36311:case 36292:return Hx}}function Wx(n,e){n.uniform1fv(this.addr,e)}function Xx(n,e){let t=or(e,this.size,2);n.uniform2fv(this.addr,t)}function qx(n,e){let t=or(e,this.size,3);n.uniform3fv(this.addr,t)}function Yx(n,e){let t=or(e,this.size,4);n.uniform4fv(this.addr,t)}function $x(n,e){let t=or(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Zx(n,e){let t=or(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Jx(n,e){let t=or(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Kx(n,e){n.uniform1iv(this.addr,e)}function jx(n,e){n.uniform2iv(this.addr,e)}function Qx(n,e){n.uniform3iv(this.addr,e)}function e_(n,e){n.uniform4iv(this.addr,e)}function t_(n,e){n.uniform1uiv(this.addr,e)}function n_(n,e){n.uniform2uiv(this.addr,e)}function i_(n,e){n.uniform3uiv(this.addr,e)}function s_(n,e){n.uniform4uiv(this.addr,e)}function r_(n,e,t){let i=this.cache,s=e.length,r=Gl(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Hl(Df):a=Lf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function a_(n,e,t){let i=this.cache,s=e.length,r=Gl(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ff,r[a])}function o_(n,e,t){let i=this.cache,s=e.length,r=Gl(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Hl(Nf):a=Of;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function l_(n,e,t){let i=this.cache,s=e.length,r=Gl(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Uf,r[a])}function c_(n){switch(n){case 5126:return Wx;case 35664:return Xx;case 35665:return qx;case 35666:return Yx;case 35674:return $x;case 35675:return Zx;case 35676:return Jx;case 5124:case 35670:return Kx;case 35667:case 35671:return jx;case 35668:case 35672:return Qx;case 35669:case 35673:return e_;case 5125:return t_;case 36294:return n_;case 36295:return i_;case 36296:return s_;case 35678:case 36198:case 36298:case 36306:case 35682:return r_;case 35679:case 36299:case 36307:return a_;case 35680:case 36300:case 36308:case 36293:return o_;case 36289:case 36303:case 36311:case 36292:return l_}}var eu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Vx(t.type)}},tu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=c_(t.type)}},nu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},jh=/(\w+)(\])?(\[|\.)?/g;function gf(n,e){n.seq.push(e),n.map[e.id]=e}function h_(n,e,t){let i=n.name,s=i.length;for(jh.lastIndex=0;;){let r=jh.exec(i),a=jh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){gf(t,c===void 0?new eu(o,n,e):new tu(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new nu(o),gf(t,d)),t=d}}}var rr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);h_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function xf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var u_=37297,d_=0;function f_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var _f=new et;function p_(n){ut._getMatrix(_f,ut.workingColorSpace,n);let e=`mat3( ${_f.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(n)){case Br:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function yf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+f_(n.getShaderSource(e),o)}else return r}function m_(n,e){let t=p_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var g_={[Mh]:"Linear",[bh]:"Reinhard",[Sh]:"Cineon",[ua]:"ACESFilmic",[Th]:"AgX",[Eh]:"Neutral",[wh]:"Custom"};function x_(n,e){let t=g_[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var kl=new B;function __(){ut.getLuminanceCoefficients(kl);let n=kl.x.toFixed(4),e=kl.y.toFixed(4),t=kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function y_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ma).join(`
`)}function v_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function M_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Ma(n){return n!==""}function vf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Mf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var b_=/^[ \t]*#include +<([\w\d./]+)>/gm;function iu(n){return n.replace(b_,S_)}function S_(n,e){let t=rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return iu(t)}var w_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bf(n){return n.replace(w_,T_)}function T_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var E_={[gs]:"SHADOWMAP_TYPE_PCF",[Qs]:"SHADOWMAP_TYPE_VSM"};function A_(n){return E_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var R_={[tr]:"ENVMAP_MODE_REFRACTION"};function C_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":R_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var P_={[Ko]:"ENVMAP_BLENDING_MULTIPLY",[Bd]:"ENVMAP_BLENDING_MIX",[kd]:"ENVMAP_BLENDING_ADD"};function I_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":P_[n.combine]||"ENVMAP_BLENDING_NONE"}function L_(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=A_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=C_(t),d=I_(t),u=y_(t),p=v_(r),f=s.createProgram(),y,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ma).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ma).join(`
`),g.length>0&&(g+=`
`)):(y=[Sf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ma).join(`
`),g=[Sf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ci?"#define TONE_MAPPING":"",t.toneMapping!==ci?rt.tonemapping_pars_fragment:"",t.toneMapping!==ci?x_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,m_("linearToOutputTexel",t.outputColorSpace),__(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ma).join(`
`)),a=iu(a),a=vf(a,t),a=Mf(a,t),o=iu(o),o=vf(o,t),o=Mf(o,t),a=bf(a),o=bf(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===Oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+y+a,w=m+g+o,b=xf(s,s.VERTEX_SHADER,v),P=xf(s,s.FRAGMENT_SHADER,w);s.attachShader(f,b),s.attachShader(f,P),t.index0AttributeName!==void 0?s.bindAttribLocation(f,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function R(D){if(n.debug.checkShaderErrors){let z=s.getProgramInfoLog(f)||"",A=s.getShaderInfoLog(b)||"",L=s.getShaderInfoLog(P)||"",E=z.trim(),k=A.trim(),U=L.trim(),G=!0,ee=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,f,b,P);else{let V=yf(s,b,"vertex"),q=yf(s,P,"fragment");Qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+E+`
`+V+`
`+q)}else E!==""?Ze("WebGLProgram: Program Info Log:",E):(k===""||U==="")&&(ee=!1);ee&&(D.diagnostics={runnable:G,programLog:E,vertexShader:{log:k,prefix:y},fragmentShader:{log:U,prefix:g}})}s.deleteShader(b),s.deleteShader(P),_=new rr(s,f),T=M_(s,f)}let _;this.getUniforms=function(){return _===void 0&&R(this),_};let T;this.getAttributes=function(){return T===void 0&&R(this),T};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(f,u_)),F},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=d_++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=b,this.fragmentShader=P,this}var D_=0,su=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ru(e),t.set(e,i)),i}},ru=class{constructor(e){this.id=D_++,this.code=e,this.usedTimes=0}};function N_(n){return n===Ki||n===xa||n===_a}function U_(n,e,t,i,s,r){let a=new Ys,o=new su,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function f(_,T,F,D,z,A){let L=D.fog,E=z.geometry,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?D.environment:null,U=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,G=e.get(_.envMap||k,U),ee=u[_.type],V=i.precision;_.precision!==null&&(V=i.getMaxPrecision(_.precision),V!==_.precision&&Ze("WebGLProgram.getParameters:",_.precision,"not supported, using",V,"instead."));let q=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,W=q!==void 0?q.length:0,le=0;E.morphAttributes.position!==void 0&&(le=1),E.morphAttributes.normal!==void 0&&(le=2),E.morphAttributes.color!==void 0&&(le=3);let Pe,ne,pe,we;if(ee){let Ae=ui[ee];Pe=Ae.vertexShader,ne=Ae.fragmentShader}else{Pe=_.vertexShader,ne=_.fragmentShader;let Ae=o.getVertexShaderStage(_),pt=o.getFragmentShaderStage(_);o.update(_,Ae,pt),pe=Ae.id,we=pt.id}let Ve=n.getRenderTarget(),Ee=n.state.buffers.depth.getReversed(),Ke=z.isInstancedMesh===!0,Dt=z.isBatchedMesh===!0,ze=!!_.map,st=!!_.matcap,Mt=!!G,lt=Mt&&G.isPMREMTexture===!0,Xt=!!_.aoMap,zt=!!_.lightMap,Qt=!!_.bumpMap&&_.wireframe===!1,Nt=!!_.normalMap,$t=!!_.displacementMap,It=!!_.emissiveMap,en=!!_.metalnessMap,vn=!!_.roughnessMap,Tt=_.anisotropy>0,H=_.clearcoat>0,tn=_.diffuseRoughness>0,gt=_.dispersion>0,xt=_.retroreflectivity>0,Te=_.iridescence>0,Bt=_.sheen>0,Xe=_.transmission>0,je=Tt&&!!_.anisotropyMap,I=H&&!!_.clearcoatMap,M=H&&!!_.clearcoatNormalMap,K=H&&!!_.clearcoatRoughnessMap,ce=tn&&!!_.diffuseRoughnessMap,ae=Te&&!!_.iridescenceMap,ve=Te&&!!_.iridescenceThicknessMap,be=Bt&&!!_.sheenColorMap,se=Bt&&!!_.sheenRoughnessMap,te=!!_.specularMap,de=!!_.specularColorMap,N=!!_.specularIntensityMap,oe=Xe&&!!_.transmissionMap,ie=Xe&&!!_.thicknessMap,me=!!_.gradientMap,fe=!!_.alphaMap,Me=_.alphaTest>0,Ge=!!_.alphaHash,nt=!!_.extensions,ue=ci;_.toneMapped&&(Ve===null||Ve.isXRRenderTarget===!0)&&(ue=n.toneMapping);let He=lt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,tt={shaderID:ee,shaderType:_.type,shaderName:_.name,vertexShader:Pe,fragmentShader:ne,defines:_.defines,customVertexShaderID:pe,customFragmentShaderID:we,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:V,batching:Dt,batchingColor:Dt&&z._colorsTexture!==null,instancing:Ke,instancingColor:Ke&&z.instanceColor!==null,instancingMorph:Ke&&z.morphTexture!==null,outputColorSpace:Ve===null?n.outputColorSpace:Ve.isXRRenderTarget===!0?Ve.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:ze,matcap:st,envMap:Mt,envMapMode:Mt&&G.mapping,envMapPMREM:lt,envMapMaxLod:lt?He.length-1:null,envMapSize:lt?He[0].width:null,aoMap:Xt,lightMap:zt,bumpMap:Qt,normalMap:Nt,displacementMap:$t,emissiveMap:It,normalMapObjectSpace:Nt&&_.normalMapType===Hd,normalMapTangentSpace:Nt&&_.normalMapType===ya,packedNormalMap:Nt&&_.normalMapType===ya&&N_(_.normalMap.format),metalnessMap:en,roughnessMap:vn,anisotropy:Tt,anisotropyMap:je,clearcoat:H,clearcoatMap:I,clearcoatNormalMap:M,clearcoatRoughnessMap:K,diffuseRoughness:tn,diffuseRoughnessMap:ce,dispersion:gt,retroreflection:xt,iridescence:Te,iridescenceMap:ae,iridescenceThicknessMap:ve,sheen:Bt,sheenColorMap:be,sheenRoughnessMap:se,specularMap:te,specularColorMap:de,specularIntensityMap:N,transmission:Xe,transmissionMap:oe,thicknessMap:ie,gradientMap:me,opaque:_.transparent===!1&&_.blending===er&&_.alphaToCoverage===!1,alphaMap:fe,alphaTest:Me,alphaHash:Ge,combine:_.combine,mapUv:ze&&p(_.map.channel),aoMapUv:Xt&&p(_.aoMap.channel),lightMapUv:zt&&p(_.lightMap.channel),bumpMapUv:Qt&&p(_.bumpMap.channel),normalMapUv:Nt&&p(_.normalMap.channel),displacementMapUv:$t&&p(_.displacementMap.channel),emissiveMapUv:It&&p(_.emissiveMap.channel),metalnessMapUv:en&&p(_.metalnessMap.channel),roughnessMapUv:vn&&p(_.roughnessMap.channel),anisotropyMapUv:je&&p(_.anisotropyMap.channel),clearcoatMapUv:I&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:M&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:be&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:se&&p(_.sheenRoughnessMap.channel),specularMapUv:te&&p(_.specularMap.channel),specularColorMapUv:de&&p(_.specularColorMap.channel),specularIntensityMapUv:N&&p(_.specularIntensityMap.channel),transmissionMapUv:oe&&p(_.transmissionMap.channel),thicknessMapUv:ie&&p(_.thicknessMap.channel),alphaMapUv:fe&&p(_.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(Nt||Tt),vertexNormals:!!E.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!E.attributes.uv&&(ze||fe),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||E.attributes.normal===void 0&&Nt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Ee,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:E.attributes.position!==void 0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:le,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:A.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:ue,decodeVideoTexture:ze&&_.map.isVideoTexture===!0&&ut.getTransfer(_.map.colorSpace)===St,decodeVideoTextureEmissive:It&&_.emissiveMap.isVideoTexture===!0&&ut.getTransfer(_.emissiveMap.colorSpace)===St,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Nn,flipSided:_.side===cn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:nt&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&_.extensions.multiDraw===!0||Dt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return tt.vertexUv1s=l.has(1),tt.vertexUv2s=l.has(2),tt.vertexUv3s=l.has(3),l.clear(),tt}function y(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let F in _.defines)T.push(F),T.push(_.defines[F]);return _.isRawShaderMaterial===!1&&(g(T,_),m(T,_),T.push(n.outputColorSpace)),T.push(_.customProgramCacheKey),T.join()}function g(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapPMREM),_.push(T.envMapMaxLod),_.push(T.envMapSize),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.diffuseRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbes),_.push(T.numLightProbeGrids),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function m(_,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let T=u[_.type],F;if(T){let D=ui[T];F=sf.clone(D.uniforms)}else F=_.uniforms;return F}function w(_,T){let F=h.get(T);return F!==void 0?++F.usedTimes:(F=new L_(n,T,_,s),c.push(F),h.set(T,F)),F}function b(_){if(--_.usedTimes===0){let T=c.indexOf(_);c[T]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function P(_){o.remove(_)}function R(){o.dispose()}return{getParameters:f,getProgramCacheKey:y,getUniforms:v,acquireProgram:w,releaseProgram:b,releaseShaderCache:P,programs:c,dispose:R}}function F_(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function O_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function wf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Tf(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,f,y,g,m){let v=n[e];return v===void 0?(v={id:u.id,object:u,geometry:p,material:f,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:g,group:m},n[e]=v):(v.id=u.id,v.object=u,v.geometry=p,v.material=f,v.materialVariant=a(u),v.groupOrder=y,v.renderOrder=u.renderOrder,v.z=g,v.group=m),e++,v}function l(u,p,f,y,g,m,v){v.reversedDepth===!0&&(g=-g);let w=o(u,p,f,y,g,m);f.transmission>0?i.push(w):f.transparent===!0?s.push(w):t.push(w)}function c(u,p,f,y,g,m){let v=o(u,p,f,y,g,m);f.transmission>0?i.unshift(v):f.transparent===!0?s.unshift(v):t.unshift(v)}function h(u,p){t.length>1&&t.sort(u||O_),i.length>1&&i.sort(p||wf),s.length>1&&s.sort(p||wf)}function d(){for(let u=e,p=n.length;u<p;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function B_(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Tf,n.set(i,[a])):s>=r.length?(a=new Tf,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function k_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new We};break;case"SpotLight":t={position:new B,direction:new B,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new B,halfWidth:new B,halfHeight:new B};break}return n[e.id]=t,t}}}function z_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var G_=0;function H_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function V_(n){let e=new k_,t=z_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new B);let s=new B,r=new wt,a=new wt;function o(c){let h=0,d=0,u=0;for(let A=0;A<9;A++)i.probe[A].set(0,0,0);let p=0,f=0,y=0,g=0,m=0,v=0,w=0,b=0,P=0,R=0,_=0,T=0,F=0,D=0;c.sort(H_);for(let A=0,L=c.length;A<L;A++){let E=c[A],k=E.color,U=E.intensity,G=E.distance,ee=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===Ki?ee=E.shadow.map.texture:ee=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)h+=k.r*U,d+=k.g*U,u+=k.b*U;else if(E.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(E.sh.coefficients[V],U);D++}else if(E.isSunLight){let V=e.get(E);if(V.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let q=E.shadow,W=t.get(E);W.shadowIntensity=q.intensity,W.shadowBias=q.bias,W.shadowNormalBias=q.normalBias,W.shadowRadius=q.radius,W.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[f]=W,i.sunShadowMap[f]=ee;let le=q.getViewportCount();for(let Pe=0;Pe<le;Pe++)i.sunShadowMatrix[y+Pe]=q.getMatrix(Pe),i.sunShadowCascade[y+Pe]=q._cascadeData[Pe];y+=le,f++}i.sun[p]=V,p++}else if(E.isDirectionalLight){let V=e.get(E);if(V.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let q=E.shadow,W=t.get(E);W.shadowIntensity=q.intensity,W.shadowBias=q.bias,W.shadowNormalBias=q.normalBias,W.shadowRadius=q.radius,W.shadowMapSize=q.mapSize,i.directionalShadow[g]=W,i.directionalShadowMap[g]=ee,i.directionalShadowMatrix[g]=E.shadow.matrix,P++}i.directional[g]=V,g++}else if(E.isSpotLight){let V=e.get(E);V.position.setFromMatrixPosition(E.matrixWorld),V.color.copy(k).multiplyScalar(U),V.distance=G,V.coneCos=Math.cos(E.angle),V.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),V.decay=E.decay,i.spot[v]=V;let q=E.shadow;if(E.map&&(i.spotLightMap[T]=E.map,T++,q.updateMatrices(E),E.castShadow&&F++),i.spotLightMatrix[v]=q.matrix,E.castShadow){let W=t.get(E);W.shadowIntensity=q.intensity,W.shadowBias=q.bias,W.shadowNormalBias=q.normalBias,W.shadowRadius=q.radius,W.shadowMapSize=q.mapSize,i.spotShadow[v]=W,i.spotShadowMap[v]=ee,_++}v++}else if(E.isRectAreaLight){let V=e.get(E);V.color.copy(k).multiplyScalar(U),V.halfWidth.set(E.width*.5,0,0),V.halfHeight.set(0,E.height*.5,0),i.rectArea[w]=V,w++}else if(E.isPointLight){let V=e.get(E);if(V.color.copy(E.color).multiplyScalar(E.intensity),V.distance=E.distance,V.decay=E.decay,E.castShadow){let q=E.shadow,W=t.get(E);W.shadowIntensity=q.intensity,W.shadowBias=q.bias,W.shadowNormalBias=q.normalBias,W.shadowRadius=q.radius,W.shadowMapSize=q.mapSize,W.shadowCameraNear=q.camera.near,W.shadowCameraFar=q.camera.far,i.pointShadow[m]=W,i.pointShadowMap[m]=ee,i.pointShadowMatrix[m]=E.shadow.matrix,R++}i.point[m]=V,m++}else if(E.isHemisphereLight){let V=e.get(E);V.skyColor.copy(E.color).multiplyScalar(U),V.groundColor.copy(E.groundColor).multiplyScalar(U),i.hemi[b]=V,b++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ie.LTC_FLOAT_1,i.rectAreaLTC2=Ie.LTC_FLOAT_2):(i.rectAreaLTC1=Ie.LTC_HALF_1,i.rectAreaLTC2=Ie.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let z=i.hash;(z.sunLength!==p||z.directionalLength!==g||z.pointLength!==m||z.spotLength!==v||z.rectAreaLength!==w||z.hemiLength!==b||z.numSunShadows!==f||z.numDirectionalShadows!==P||z.numPointShadows!==R||z.numSpotShadows!==_||z.numSpotMaps!==T||z.numLightProbes!==D)&&(i.sun.length=p,i.directional.length=g,i.spot.length=v,i.rectArea.length=w,i.point.length=m,i.hemi.length=b,i.sunShadow.length=f,i.sunShadowMap.length=f,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=P,i.directionalShadowMap.length=P,i.directionalShadowMatrix.length=P,i.pointShadow.length=R,i.pointShadowMap.length=R,i.pointShadowMatrix.length=R,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+T-F,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=F,i.numLightProbes=D,z.sunLength=p,z.directionalLength=g,z.pointLength=m,z.spotLength=v,z.rectAreaLength=w,z.hemiLength=b,z.numSunShadows=f,z.numDirectionalShadows=P,z.numPointShadows=R,z.numSpotShadows=_,z.numSpotMaps=T,z.numLightProbes=D,i.version=G_++)}function l(c,h){let d=0,u=0,p=0,f=0,y=0,g=0,m=h.matrixWorldInverse;for(let v=0,w=c.length;v<w;v++){let b=c[v];if(b.isSunLight){let P=i.sun[d];P.direction.setFromMatrixPosition(b.matrixWorld),P.direction.transformDirection(m),d++}else if(b.isDirectionalLight){let P=i.directional[u];P.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(m),u++}else if(b.isSpotLight){let P=i.spot[f];P.position.setFromMatrixPosition(b.matrixWorld),P.position.applyMatrix4(m),P.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(m),f++}else if(b.isRectAreaLight){let P=i.rectArea[y];P.position.setFromMatrixPosition(b.matrixWorld),P.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),P.halfWidth.set(b.width*.5,0,0),P.halfHeight.set(0,b.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),y++}else if(b.isPointLight){let P=i.point[p];P.position.setFromMatrixPosition(b.matrixWorld),P.position.applyMatrix4(m),p++}else if(b.isHemisphereLight){let P=i.hemi[g];P.direction.setFromMatrixPosition(b.matrixWorld),P.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function Ef(n){let e=new V_(n),t=[],i=[],s=[];function r(d){h.camera=d,t.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function W_(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Ef(n),e.set(s,[o])):r>=a.length?(o=new Ef(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var X_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,q_=`uniform sampler2D shadow_pass;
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
}`,Y_=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],$_=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Af=new wt,va=new B,Qh=new B;function Z_(n,e,t){let i=new qi,s=new Oe,r=new Oe,a=new Et,o=new Oo,l=new Bo,c={},h=t.maxTextureSize,d={[Ji]:cn,[cn]:Ji,[Nn]:Nn},u=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:X_,fragmentShader:q_}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let f=new on;f.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new At(f,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gs;let m=this.type;this.render=function(R,_,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;this.type===yd&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=gs);let F=n.getRenderTarget(),D=n.getActiveCubeFace(),z=n.getActiveMipmapLevel(),A=n.state;A.setBlending(xs),A.buffers.depth.getReversed()===!0?A.buffers.color.setClear(0,0,0,0):A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);let L=m!==this.type;L&&_.traverse(function(E){E.material&&(Array.isArray(E.material)?E.material.forEach(k=>k.needsUpdate=!0):E.material.needsUpdate=!0)});for(let E=0,k=R.length;E<k;E++){let U=R[E],G=U.shadow;if(G===void 0){Ze("WebGLShadowMap:",U,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let ee=G.getFrameExtents();s.multiply(ee),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ee.x),s.x=r.x*ee.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ee.y),s.y=r.y*ee.y,G.mapSize.y=r.y));let V=n.state.buffers.depth.getReversed();if(G.camera._reversedDepth=V,G.map===null||L===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Qs){if(U.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new In(s.x,s.y,{format:Ki,type:Jn,minFilter:an,magFilter:an,generateMipmaps:!1}),G.map.texture.name=U.name+".shadowMap",G.map.depthTexture=new Ri(s.x,s.y,Hn),G.map.depthTexture.name=U.name+".shadowMapDepth",G.map.depthTexture.format=Ti,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Kt,G.map.depthTexture.magFilter=Kt}else U.isPointLight?(G.map=new ba(s.x),G.map.depthTexture=new Yr(s.x,Zn)):(G.map=new In(s.x,s.y),G.map.depthTexture=new Ri(s.x,s.y,Zn)),G.map.depthTexture.name=U.name+".shadowMap",G.map.depthTexture.format=Ti,this.type===gs?(G.map.depthTexture.compareFunction=V?Uh:Nh,G.map.depthTexture.minFilter=an,G.map.depthTexture.magFilter=an):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Kt,G.map.depthTexture.magFilter=Kt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let q=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();U.isPointLight!==!0&&G.updateMatrices(U,T);let W=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:T.layers;for(let le=0;le<q;le++){let Pe=G.getCamera(le);if(U.isPointLight){let ne=G.camera,pe=G.matrix,we=U.distance||ne.far;we!==ne.far&&(ne.far=we,ne.updateProjectionMatrix()),va.setFromMatrixPosition(U.matrixWorld),ne.position.copy(va),Qh.copy(ne.position),Qh.add(Y_[le]),ne.up.copy($_[le]),ne.lookAt(Qh),ne.updateMatrixWorld(),pe.makeTranslation(-va.x,-va.y,-va.z),Af.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Af,ne.coordinateSystem,ne.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)n.setRenderTarget(G.map,le),n.clear();else{le===0&&(n.setRenderTarget(G.map),n.clear());let ne=G.getViewport(le);a.set(r.x*ne.x,r.y*ne.y,r.x*ne.z,r.y*ne.w),A.viewport(a)}i=G.getFrustum(le),b(_,T,Pe,U,W,this.type)}G.isPointLightShadow!==!0&&this.type===Qs&&v(G,T),G.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(F,D,z)};function v(R,_){let T=e.update(y);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null?R.mapPass=new In(s.x,s.y,{format:Ki,type:Jn}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),u.uniforms.shadow_pass.value=R.map.depthTexture,u.uniforms.resolution.value.set(R.map.width,R.map.height),u.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(_,null,T,u,y,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value.set(R.map.width,R.map.height),p.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(_,null,T,p,y,null)}function w(R,_,T,F){let D=null,z=T.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(z!==void 0)D=z;else if(D=T.isPointLight===!0?l:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let A=D.uuid,L=_.uuid,E=c[A];E===void 0&&(E={},c[A]=E);let k=E[L];k===void 0&&(k=D.clone(),E[L]=k,_.addEventListener("dispose",P)),D=k}if(D.visible=_.visible,D.wireframe=_.wireframe,F===Qs?D.side=_.shadowSide!==null?_.shadowSide:_.side:D.side=_.shadowSide!==null?_.shadowSide:d[_.side],D.alphaMap=_.alphaMap,D.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,D.map=_.map,D.clipShadows=_.clipShadows,D.clippingPlanes=_.clippingPlanes,D.clipIntersection=_.clipIntersection,D.displacementMap=_.displacementMap,D.displacementScale=_.displacementScale,D.displacementBias=_.displacementBias,D.wireframeLinewidth=_.wireframeLinewidth,D.linewidth=_.linewidth,T.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let A=n.properties.get(D);A.light=T}return D}function b(R,_,T,F,D,z){if(R.visible===!1)return;if(R.layers.test(D)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&z===Qs)&&(!R.frustumCulled||R.intersectsFrustum(i))){R.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,R.matrixWorld);let E=e.update(R),k=R.material;if(Array.isArray(k)){let U=E.groups;for(let G=0,ee=U.length;G<ee;G++){let V=U[G],q=k[V.materialIndex];if(q&&q.visible){let W=w(R,q,F,z);R.onBeforeShadow(n,R,_,T,E,W,V),n.renderBufferDirect(T,null,E,W,R,V),R.onAfterShadow(n,R,_,T,E,W,V)}}}else if(k.visible){let U=w(R,k,F,z);R.onBeforeShadow(n,R,_,T,E,U,null),n.renderBufferDirect(T,null,E,U,R,null),R.onAfterShadow(n,R,_,T,E,U,null)}}let L=R.children;for(let E=0,k=L.length;E<k;E++)b(L[E],_,T,F,D,z)}function P(R){R.target.removeEventListener("dispose",P);for(let T in c){let F=c[T],D=R.target.uuid;D in F&&(F[D].dispose(),delete F[D])}}}function J_(n,e){function t(){let N=!1,oe=new Et,ie=null,me=new Et(0,0,0,0);return{setMask:function(fe){ie!==fe&&!N&&(n.colorMask(fe,fe,fe,fe),ie=fe)},setLocked:function(fe){N=fe},setClear:function(fe,Me,Ge,nt,ue){ue===!0&&(fe*=nt,Me*=nt,Ge*=nt),oe.set(fe,Me,Ge,nt),me.equals(oe)===!1&&(n.clearColor(fe,Me,Ge,nt),me.copy(oe))},reset:function(){N=!1,ie=null,me.set(-1,0,0,0)}}}function i(){let N=!1,oe=!1,ie=null,me=null,fe=null;return{setReversed:function(Me){if(oe!==Me){let Ge=e.get("EXT_clip_control");Me?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),oe=Me;let nt=fe;fe=null,this.setClear(nt)}},getReversed:function(){return oe},setTest:function(Me){Me?Ee(n.DEPTH_TEST):Ke(n.DEPTH_TEST)},setMask:function(Me){ie!==Me&&!N&&(n.depthMask(Me),ie=Me)},setFunc:function(Me){if(oe&&(Me=Qd[Me]),me!==Me){switch(Me){case po:n.depthFunc(n.NEVER);break;case mo:n.depthFunc(n.ALWAYS);break;case go:n.depthFunc(n.LESS);break;case Hs:n.depthFunc(n.LEQUAL);break;case xo:n.depthFunc(n.EQUAL);break;case _o:n.depthFunc(n.GEQUAL);break;case yo:n.depthFunc(n.GREATER);break;case vo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}me=Me}},setLocked:function(Me){N=Me},setClear:function(Me){fe!==Me&&(fe=Me,oe&&(Me=1-Me),n.clearDepth(Me))},reset:function(){N=!1,ie=null,me=null,fe=null,oe=!1}}}function s(){let N=!1,oe=null,ie=null,me=null,fe=null,Me=null,Ge=null,nt=null,ue=null;return{setTest:function(He){N||(He?Ee(n.STENCIL_TEST):Ke(n.STENCIL_TEST))},setMask:function(He){oe!==He&&!N&&(n.stencilMask(He),oe=He)},setFunc:function(He,tt,Ae){(ie!==He||me!==tt||fe!==Ae)&&(n.stencilFunc(He,tt,Ae),ie=He,me=tt,fe=Ae)},setOp:function(He,tt,Ae){(Me!==He||Ge!==tt||nt!==Ae)&&(n.stencilOp(He,tt,Ae),Me=He,Ge=tt,nt=Ae)},setLocked:function(He){N=He},setClear:function(He){ue!==He&&(n.clearStencil(He),ue=He)},reset:function(){N=!1,oe=null,ie=null,me=null,fe=null,Me=null,Ge=null,nt=null,ue=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,h={},d={},u={},p=new WeakMap,f=[],y=null,g=!1,m=null,v=null,w=null,b=null,P=null,R=null,_=null,T=new We(0,0,0),F=0,D=!1,z=null,A=null,L=null,E=null,k=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,ee=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(V)[1]),G=ee>=1):V.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),G=ee>=2);let q=null,W={},le=n.getParameter(n.SCISSOR_BOX),Pe=n.getParameter(n.VIEWPORT),ne=new Et().fromArray(le),pe=new Et().fromArray(Pe);function we(N,oe,ie,me){let fe=new Uint8Array(4),Me=n.createTexture();n.bindTexture(N,Me),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ge=0;Ge<ie;Ge++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(oe,0,n.RGBA,1,1,me,0,n.RGBA,n.UNSIGNED_BYTE,fe):n.texImage2D(oe+Ge,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,fe);return Me}let Ve={};Ve[n.TEXTURE_2D]=we(n.TEXTURE_2D,n.TEXTURE_2D,1),Ve[n.TEXTURE_CUBE_MAP]=we(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ve[n.TEXTURE_2D_ARRAY]=we(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ve[n.TEXTURE_3D]=we(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ee(n.DEPTH_TEST),a.setFunc(Hs),Qt(!1),Nt(mh),Ee(n.CULL_FACE),Xt(xs);function Ee(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function Ke(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Dt(N,oe){return u[N]!==oe?(n.bindFramebuffer(N,oe),u[N]=oe,N===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=oe),N===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=oe),!0):!1}function ze(N,oe){let ie=f,me=!1;if(N){ie=p.get(oe),ie===void 0&&(ie=[],p.set(oe,ie));let fe=N.textures;if(ie.length!==fe.length||ie[0]!==n.COLOR_ATTACHMENT0){for(let Me=0,Ge=fe.length;Me<Ge;Me++)ie[Me]=n.COLOR_ATTACHMENT0+Me;ie.length=fe.length,me=!0}}else ie[0]!==n.BACK&&(ie[0]=n.BACK,me=!0);me&&n.drawBuffers(ie)}function st(N){return y!==N?(n.useProgram(N),y=N,!0):!1}let Mt={[_s]:n.FUNC_ADD,[Md]:n.FUNC_SUBTRACT,[bd]:n.FUNC_REVERSE_SUBTRACT};Mt[Sd]=n.MIN,Mt[wd]=n.MAX;let lt={[Td]:n.ZERO,[Ed]:n.ONE,[Ad]:n.SRC_COLOR,[yh]:n.SRC_ALPHA,[Dd]:n.SRC_ALPHA_SATURATE,[Id]:n.DST_COLOR,[Cd]:n.DST_ALPHA,[Rd]:n.ONE_MINUS_SRC_COLOR,[vh]:n.ONE_MINUS_SRC_ALPHA,[Ld]:n.ONE_MINUS_DST_COLOR,[Pd]:n.ONE_MINUS_DST_ALPHA,[Nd]:n.CONSTANT_COLOR,[Ud]:n.ONE_MINUS_CONSTANT_COLOR,[Fd]:n.CONSTANT_ALPHA,[Od]:n.ONE_MINUS_CONSTANT_ALPHA};function Xt(N,oe,ie,me,fe,Me,Ge,nt,ue,He){if(N===xs){g===!0&&(Ke(n.BLEND),g=!1);return}if(g===!1&&(Ee(n.BLEND),g=!0),N!==vd){if(N!==m||He!==D){if((v!==_s||P!==_s)&&(n.blendEquation(n.FUNC_ADD),v=_s,P=_s),He)switch(N){case er:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gh:n.blendFunc(n.ONE,n.ONE);break;case xh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case _h:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Qe("WebGLState: Invalid blending: ",N);break}else switch(N){case er:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case xh:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _h:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",N);break}w=null,b=null,R=null,_=null,T.set(0,0,0),F=0,m=N,D=He}return}fe=fe||oe,Me=Me||ie,Ge=Ge||me,(oe!==v||fe!==P)&&(n.blendEquationSeparate(Mt[oe],Mt[fe]),v=oe,P=fe),(ie!==w||me!==b||Me!==R||Ge!==_)&&(n.blendFuncSeparate(lt[ie],lt[me],lt[Me],lt[Ge]),w=ie,b=me,R=Me,_=Ge),(nt.equals(T)===!1||ue!==F)&&(n.blendColor(nt.r,nt.g,nt.b,ue),T.copy(nt),F=ue),m=N,D=!1}function zt(N,oe){N.side===Nn?Ke(n.CULL_FACE):Ee(n.CULL_FACE);let ie=N.side===cn;oe&&(ie=!ie),Qt(ie),N.blending===er&&N.transparent===!1?Xt(xs):Xt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let me=N.stencilWrite;o.setTest(me),me&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),It(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Ee(n.SAMPLE_ALPHA_TO_COVERAGE):Ke(n.SAMPLE_ALPHA_TO_COVERAGE)}function Qt(N){z!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),z=N)}function Nt(N){N!==xd?(Ee(n.CULL_FACE),N!==A&&(N===mh?n.cullFace(n.BACK):N===_d?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ke(n.CULL_FACE),A=N}function $t(N){N!==L&&(G&&n.lineWidth(N),L=N)}function It(N,oe,ie){N?(Ee(n.POLYGON_OFFSET_FILL),(E!==oe||k!==ie)&&(E=oe,k=ie,a.getReversed()&&(oe=-oe,ie=-ie),n.polygonOffset(oe,ie))):Ke(n.POLYGON_OFFSET_FILL)}function en(N){N?Ee(n.SCISSOR_TEST):Ke(n.SCISSOR_TEST)}function vn(N){N===void 0&&(N=n.TEXTURE0+U-1),q!==N&&(n.activeTexture(N),q=N)}function Tt(N,oe,ie){ie===void 0&&(q===null?ie=n.TEXTURE0+U-1:ie=q);let me=W[ie];me===void 0&&(me={type:void 0,texture:void 0},W[ie]=me),(me.type!==N||me.texture!==oe)&&(q!==ie&&(n.activeTexture(ie),q=ie),n.bindTexture(N,oe||Ve[N]),me.type=N,me.texture=oe)}function H(){let N=W[q];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function tn(){try{n.compressedTexImage2D(...arguments)}catch(N){Qe("WebGLState:",N)}}function gt(){try{n.compressedTexImage3D(...arguments)}catch(N){Qe("WebGLState:",N)}}function xt(){try{n.texSubImage2D(...arguments)}catch(N){Qe("WebGLState:",N)}}function Te(){try{n.texSubImage3D(...arguments)}catch(N){Qe("WebGLState:",N)}}function Bt(){try{n.compressedTexSubImage2D(...arguments)}catch(N){Qe("WebGLState:",N)}}function Xe(){try{n.compressedTexSubImage3D(...arguments)}catch(N){Qe("WebGLState:",N)}}function je(){try{n.texStorage2D(...arguments)}catch(N){Qe("WebGLState:",N)}}function I(){try{n.texStorage3D(...arguments)}catch(N){Qe("WebGLState:",N)}}function M(){try{n.texImage2D(...arguments)}catch(N){Qe("WebGLState:",N)}}function K(){try{n.texImage3D(...arguments)}catch(N){Qe("WebGLState:",N)}}function ce(N){return d[N]!==void 0?d[N]:n.getParameter(N)}function ae(N,oe){d[N]!==oe&&(n.pixelStorei(N,oe),d[N]=oe)}function ve(N){ne.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),ne.copy(N))}function be(N){pe.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),pe.copy(N))}function se(N,oe){let ie=c.get(oe);ie===void 0&&(ie=new WeakMap,c.set(oe,ie));let me=ie.get(N);me===void 0&&(me=n.getUniformBlockIndex(oe,N.name),n.uniformBlockBinding(oe,me,me),ie.set(N,me))}function te(N,oe,ie){let fe=c.get(oe).get(N);l[fe]!==ie&&(n.bindBufferBase(n.UNIFORM_BUFFER,fe,ie),l[fe]=ie)}function de(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},q=null,W={},u={},l={},p=new WeakMap,f=[],y=null,g=!1,m=null,v=null,w=null,b=null,P=null,R=null,_=null,T=new We(0,0,0),F=0,D=!1,z=null,A=null,L=null,E=null,k=null,ne.set(0,0,n.canvas.width,n.canvas.height),pe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ee,disable:Ke,bindFramebuffer:Dt,drawBuffers:ze,useProgram:st,setBlending:Xt,setMaterial:zt,setFlipSided:Qt,setCullFace:Nt,setLineWidth:$t,setPolygonOffset:It,setScissorTest:en,activeTexture:vn,bindTexture:Tt,unbindTexture:H,compressedTexImage2D:tn,compressedTexImage3D:gt,texImage2D:M,texImage3D:K,pixelStorei:ae,getParameter:ce,updateUBOMapping:se,uniformBlockBinding:te,texStorage2D:je,texStorage3D:I,texSubImage2D:xt,texSubImage3D:Te,compressedTexSubImage2D:Bt,compressedTexSubImage3D:Xe,scissor:ve,viewport:be,reset:de}}function K_(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Oe,h=new WeakMap,d=new Set,u,p=new WeakMap,f=new Set,y=new FinalizationRegistry(I=>f.delete(I)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,M){return g?new OffscreenCanvas(I,M):kr("canvas")}function v(I,M,K){let ce=1,ae=je(I);if((ae.width>K||ae.height>K)&&(ce=K/Math.max(ae.width,ae.height)),ce<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ve=Math.floor(ce*ae.width),be=Math.floor(ce*ae.height);u===void 0&&(u=m(ve,be));let se=M?m(ve,be):u;return se.width=ve,se.height=be,se.getContext("2d").drawImage(I,0,0,ve,be),Ze("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+ve+"x"+be+")."),se}else return"data"in I&&Ze("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),I;return I}function w(I){return I.generateMipmaps}function b(I){n.generateMipmap(I)}function P(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function R(I,M,K,ce,ae,ve=!1){if(I!==null){if(n[I]!==void 0)return n[I];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let be;ce&&(be=e.get("EXT_texture_norm16"),be||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=M;if(M===n.RED&&(K===n.FLOAT&&(se=n.R32F),K===n.HALF_FLOAT&&(se=n.R16F),K===n.UNSIGNED_BYTE&&(se=n.R8),K===n.UNSIGNED_SHORT&&be&&(se=be.R16_EXT),K===n.SHORT&&be&&(se=be.R16_SNORM_EXT)),M===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(se=n.R8UI),K===n.UNSIGNED_SHORT&&(se=n.R16UI),K===n.UNSIGNED_INT&&(se=n.R32UI),K===n.BYTE&&(se=n.R8I),K===n.SHORT&&(se=n.R16I),K===n.INT&&(se=n.R32I)),M===n.RG&&(K===n.FLOAT&&(se=n.RG32F),K===n.HALF_FLOAT&&(se=n.RG16F),K===n.UNSIGNED_BYTE&&(se=n.RG8),K===n.UNSIGNED_SHORT&&be&&(se=be.RG16_EXT),K===n.SHORT&&be&&(se=be.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(se=n.RG8UI),K===n.UNSIGNED_SHORT&&(se=n.RG16UI),K===n.UNSIGNED_INT&&(se=n.RG32UI),K===n.BYTE&&(se=n.RG8I),K===n.SHORT&&(se=n.RG16I),K===n.INT&&(se=n.RG32I)),M===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&(se=n.RGB8UI),K===n.UNSIGNED_SHORT&&(se=n.RGB16UI),K===n.UNSIGNED_INT&&(se=n.RGB32UI),K===n.BYTE&&(se=n.RGB8I),K===n.SHORT&&(se=n.RGB16I),K===n.INT&&(se=n.RGB32I)),M===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&(se=n.RGBA8UI),K===n.UNSIGNED_SHORT&&(se=n.RGBA16UI),K===n.UNSIGNED_INT&&(se=n.RGBA32UI),K===n.BYTE&&(se=n.RGBA8I),K===n.SHORT&&(se=n.RGBA16I),K===n.INT&&(se=n.RGBA32I)),M===n.RGB&&(K===n.UNSIGNED_SHORT&&be&&(se=be.RGB16_EXT),K===n.SHORT&&be&&(se=be.RGB16_SNORM_EXT),K===n.UNSIGNED_INT_5_9_9_9_REV&&(se=n.RGB9_E5),K===n.UNSIGNED_INT_10F_11F_11F_REV&&(se=n.R11F_G11F_B10F)),M===n.RGBA){let te=ve?Br:ut.getTransfer(ae);K===n.FLOAT&&(se=n.RGBA32F),K===n.HALF_FLOAT&&(se=n.RGBA16F),K===n.UNSIGNED_BYTE&&(se=te===St?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT&&be&&(se=be.RGBA16_EXT),K===n.SHORT&&be&&(se=be.RGBA16_SNORM_EXT),K===n.UNSIGNED_SHORT_4_4_4_4&&(se=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(se=n.RGB5_A1)}return(se===n.R16F||se===n.R32F||se===n.RG16F||se===n.RG32F||se===n.RGBA16F||se===n.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function _(I,M){let K;return I?M===null||M===Zn||M===vs?K=n.DEPTH24_STENCIL8:M===Hn?K=n.DEPTH32F_STENCIL8:M===nr&&(K=n.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Zn||M===vs?K=n.DEPTH_COMPONENT24:M===Hn?K=n.DEPTH_COMPONENT32F:M===nr&&(K=n.DEPTH_COMPONENT16),K}function T(I,M){return w(I)===!0||I.isFramebufferTexture&&I.minFilter!==Kt&&I.minFilter!==an?Math.log2(Math.max(M.width,M.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?M.mipmaps.length:1}function F(I){let M=new WeakRef(I);i.get(I).__ref=M,f.add(M),y.register(I,M,M)}function D(I){let M=i.get(I).__ref;M!==void 0&&(f.delete(M),y.unregister(M))}function z(I){L(I.target)}function A(I){E(I.target)}function L(I){I.removeEventListener("dispose",z),D(I),U(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&d.delete(I)}function E(I){I.removeEventListener("dispose",A),D(I),ee(I)}function k(){for(let I of f){let M=I.deref();M!==void 0&&(M.isRenderTarget===!0?E(M):L(M))}f.clear(),d.clear()}function U(I){let M=i.get(I);if(M.__webglInit===void 0)return;let K=I.source,ce=p.get(K);if(ce){let ae=ce[M.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&G(I),Object.keys(ce).length===0&&p.delete(K)}i.remove(I)}function G(I){let M=i.get(I);n.deleteTexture(M.__webglTexture);let K=I.source,ce=p.get(K);delete ce[M.__cacheKey],a.memory.textures--}function ee(I){let M=i.get(I);M.__depthDisposeCallback&&M.__depthDisposeCallback();let K=I.depthTexture;if(K&&K.renderTarget===I&&L(K),I.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(M.__webglFramebuffer[ae]))for(let ve=0;ve<M.__webglFramebuffer[ae].length;ve++)n.deleteFramebuffer(M.__webglFramebuffer[ae][ve]);else n.deleteFramebuffer(M.__webglFramebuffer[ae]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[ae])}else{if(Array.isArray(M.__webglFramebuffer))for(let ae=0;ae<M.__webglFramebuffer.length;ae++)n.deleteFramebuffer(M.__webglFramebuffer[ae]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ae=0;ae<M.__webglColorRenderbuffer.length;ae++)M.__webglColorRenderbuffer[ae]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[ae]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ce=I.textures;for(let ae=0,ve=ce.length;ae<ve;ae++){let be=i.get(ce[ae]);be.__webglTexture&&(n.deleteTexture(be.__webglTexture),a.memory.textures--),i.remove(ce[ae])}i.remove(I)}let V=0;function q(){V=0}function W(){return V}function le(I){V=I}function Pe(){let I=V;return I>=s.maxTextures&&Ze("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,I}function ne(I){let M=[];return M.push(I.wrapS),M.push(I.wrapT),M.push(I.wrapR||0),M.push(I.magFilter),M.push(I.minFilter),M.push(I.anisotropy),M.push(I.internalFormat),M.push(I.format),M.push(I.type),M.push(I.generateMipmaps),M.push(I.mipmapsAutoUpdate),M.push(I.premultiplyAlpha),M.push(I.flipY),M.push(I.unpackAlignment),M.push(I.colorSpace),M.join()}function pe(I,M){let K=i.get(I);if(I.isVideoTexture&&Bt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&K.__version!==I.version){let ce=I.image;if(ce===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{zt(K,I,M);return}}else I.isExternalTexture&&(K.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+M)}function we(I,M){let K=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&K.__version!==I.version){zt(K,I,M);return}else I.isExternalTexture&&(K.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+M)}function Ve(I,M){let K=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&K.__version!==I.version){zt(K,I,M);return}t.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+M)}function Ee(I,M){let K=i.get(I);if(I.version>0&&K.__version!==I.version){Qt(K,I,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+M)}let Ke={[Vs]:n.REPEAT,[ei]:n.CLAMP_TO_EDGE,[Mo]:n.MIRRORED_REPEAT},Dt={[Kt]:n.NEAREST,[zd]:n.NEAREST_MIPMAP_NEAREST,[da]:n.NEAREST_MIPMAP_LINEAR,[an]:n.LINEAR,[el]:n.LINEAR_MIPMAP_NEAREST,[Ci]:n.LINEAR_MIPMAP_LINEAR},ze={[Wd]:n.NEVER,[Fh]:n.ALWAYS,[Xd]:n.LESS,[Nh]:n.LEQUAL,[qd]:n.EQUAL,[Uh]:n.GEQUAL,[Yd]:n.GREATER,[$d]:n.NOTEQUAL};function st(I,M){if(M.type===Hn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===an||M.magFilter===el||M.magFilter===da||M.magFilter===Ci||M.minFilter===an||M.minFilter===el||M.minFilter===da||M.minFilter===Ci)&&Ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,Ke[M.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,Ke[M.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,Ke[M.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,Dt[M.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,Dt[M.minFilter]),M.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,ze[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Kt||M.minFilter!==da&&M.minFilter!==Ci||M.type===Hn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Mt(I,M){let K=!1;I.__webglInit===void 0&&(I.__webglInit=!0,M.addEventListener("dispose",z),F(M));let ce=M.source,ae=p.get(ce);ae===void 0&&(ae={},p.set(ce,ae));let ve=ne(M);if(ve!==I.__cacheKey){ae[ve]===void 0&&(ae[ve]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,K=!0),ae[ve].usedTimes++;let be=ae[I.__cacheKey];be!==void 0&&(ae[I.__cacheKey].usedTimes--,be.usedTimes===0&&G(M)),I.__cacheKey=ve,I.__webglTexture=ae[ve].texture}return K}function lt(I,M,K){return Math.floor(Math.floor(I/K)/M)}function Xt(I,M,K,ce){let ve=I.updateRanges;if(ve.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,K,ce,M.data);else{ve.sort((N,oe)=>N.start-oe.start);let be=0;for(let N=1;N<ve.length;N++){let oe=ve[be],ie=ve[N],me=oe.start+oe.count,fe=lt(ie.start,M.width,4),Me=lt(oe.start,M.width,4);ie.start<=me+1&&fe===Me&&lt(ie.start+ie.count-1,M.width,4)===fe?oe.count=Math.max(oe.count,ie.start+ie.count-oe.start):(++be,ve[be]=ie)}ve.length=be+1;let se=t.getParameter(n.UNPACK_ROW_LENGTH),te=t.getParameter(n.UNPACK_SKIP_PIXELS),de=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let N=0,oe=ve.length;N<oe;N++){let ie=ve[N],me=Math.floor(ie.start/4),fe=Math.ceil(ie.count/4),Me=me%M.width,Ge=Math.floor(me/M.width),nt=fe,ue=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ge),t.texSubImage2D(n.TEXTURE_2D,0,Me,Ge,nt,ue,K,ce,M.data)}I.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,se),t.pixelStorei(n.UNPACK_SKIP_PIXELS,te),t.pixelStorei(n.UNPACK_SKIP_ROWS,de)}}function zt(I,M,K){let ce=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ce=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ce=n.TEXTURE_3D);let ae=Mt(I,M),ve=M.source;t.bindTexture(ce,I.__webglTexture,n.TEXTURE0+K);let be=i.get(ve);if(ve.version!==be.__version||ae===!0){if(t.activeTexture(n.TEXTURE0+K),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ue=ut.getPrimaries(ut.workingColorSpace),He=M.colorSpace===Ii?null:ut.getPrimaries(M.colorSpace),tt=M.colorSpace===Ii||ue===He?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt)}t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let te=v(M.image,!1,s.maxTextureSize);te=Xe(M,te);let de=r.convert(M.format,M.colorSpace),N=r.convert(M.type),oe=R(M.internalFormat,de,N,M.normalized,M.colorSpace,M.isVideoTexture);st(ce,M);let ie,me=M.mipmaps,fe=M.isVideoTexture!==!0,Me=be.__version===void 0||ae===!0,Ge=ve.dataReady,nt=T(M,te);if(M.isDepthTexture)oe=_(M.format===Pi,M.type),Me&&(fe?t.texStorage2D(n.TEXTURE_2D,1,oe,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,oe,te.width,te.height,0,de,N,null));else if(M.isDataTexture)if(me.length>0){fe&&Me&&t.texStorage2D(n.TEXTURE_2D,nt,oe,me[0].width,me[0].height);for(let ue=0,He=me.length;ue<He;ue++)ie=me[ue],fe?Ge&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,ie.width,ie.height,de,N,ie.data):t.texImage2D(n.TEXTURE_2D,ue,oe,ie.width,ie.height,0,de,N,ie.data);M.generateMipmaps=!1}else fe?(Me&&t.texStorage2D(n.TEXTURE_2D,nt,oe,te.width,te.height),Ge&&Xt(M,te,de,N)):t.texImage2D(n.TEXTURE_2D,0,oe,te.width,te.height,0,de,N,te.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){fe&&Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,nt,oe,me[0].width,me[0].height,te.depth);for(let ue=0,He=me.length;ue<He;ue++)if(ie=me[ue],M.format!==Un)if(de!==null)if(fe){if(Ge)if(M.layerUpdates.size>0){let tt=qh(ie.width,ie.height,M.format,M.type);for(let Ae of M.layerUpdates){let pt=ie.data.subarray(Ae*tt/ie.data.BYTES_PER_ELEMENT,(Ae+1)*tt/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,Ae,ie.width,ie.height,1,de,pt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,ie.width,ie.height,te.depth,de,ie.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ue,oe,ie.width,ie.height,te.depth,0,ie.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?Ge&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,ie.width,ie.height,te.depth,de,N,ie.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ue,oe,ie.width,ie.height,te.depth,0,de,N,ie.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{fe&&Me&&t.texStorage2D(n.TEXTURE_2D,nt,oe,me[0].width,me[0].height);for(let ue=0,He=me.length;ue<He;ue++)ie=me[ue],M.format!==Un?de!==null?fe?Ge&&t.compressedTexSubImage2D(n.TEXTURE_2D,ue,0,0,ie.width,ie.height,de,ie.data):t.compressedTexImage2D(n.TEXTURE_2D,ue,oe,ie.width,ie.height,0,ie.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?Ge&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,ie.width,ie.height,de,N,ie.data):t.texImage2D(n.TEXTURE_2D,ue,oe,ie.width,ie.height,0,de,N,ie.data)}else if(M.isDataArrayTexture)if(fe){if(Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,nt,oe,te.width,te.height,te.depth),Ge)if(M.layerUpdates.size>0){let ue=qh(te.width,te.height,M.format,M.type);for(let He of M.layerUpdates){let tt=te.data.subarray(He*ue/te.data.BYTES_PER_ELEMENT,(He+1)*ue/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,He,te.width,te.height,1,de,N,tt)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,de,N,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,oe,te.width,te.height,te.depth,0,de,N,te.data);else if(M.isData3DTexture)fe?(Me&&t.texStorage3D(n.TEXTURE_3D,nt,oe,te.width,te.height,te.depth),Ge&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,de,N,te.data)):t.texImage3D(n.TEXTURE_3D,0,oe,te.width,te.height,te.depth,0,de,N,te.data);else if(M.isFramebufferTexture){if(Me)if(fe)t.texStorage2D(n.TEXTURE_2D,nt,oe,te.width,te.height);else{let ue=te.width,He=te.height;for(let tt=0;tt<nt;tt++)t.texImage2D(n.TEXTURE_2D,tt,oe,ue,He,0,de,N,null),ue>>=1,He>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in n){let ue=n.canvas;if(ue.hasAttribute("layoutsubtree")||ue.setAttribute("layoutsubtree","true"),te.parentNode!==ue){ue.appendChild(te),d.add(M),ue.onpaint=He=>{let tt=He.changedElements;for(let Ae of d)tt.includes(Ae.image)&&(Ae.needsUpdate=!0)},ue.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,te);else{let tt=n.RGBA,Ae=n.RGBA,pt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,tt,Ae,pt,te)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(me.length>0){if(fe&&Me){let ue=je(me[0]);t.texStorage2D(n.TEXTURE_2D,nt,oe,ue.width,ue.height)}for(let ue=0,He=me.length;ue<He;ue++)ie=me[ue],fe?Ge&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,de,N,ie):t.texImage2D(n.TEXTURE_2D,ue,oe,de,N,ie);M.generateMipmaps=!1}else if(fe){if(Me){let ue=je(te);t.texStorage2D(n.TEXTURE_2D,nt,oe,ue.width,ue.height)}Ge&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,de,N,te)}else t.texImage2D(n.TEXTURE_2D,0,oe,de,N,te);w(M)&&M.mipmapsAutoUpdate===!0&&b(ce),be.__version=ve.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function Qt(I,M,K){if(M.image.length!==6)return;let ce=Mt(I,M),ae=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+K);let ve=i.get(ae);if(ae.version!==ve.__version||ce===!0){t.activeTexture(n.TEXTURE0+K);let be=ut.getPrimaries(ut.workingColorSpace),se=M.colorSpace===Ii?null:ut.getPrimaries(M.colorSpace),te=M.colorSpace===Ii||be===se?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let de=M.isCompressedTexture||M.image[0].isCompressedTexture,N=M.image[0]&&M.image[0].isDataTexture,oe=[];for(let Ae=0;Ae<6;Ae++)!de&&!N?oe[Ae]=v(M.image[Ae],!0,s.maxCubemapSize):oe[Ae]=N?M.image[Ae].image:M.image[Ae],oe[Ae]=Xe(M,oe[Ae]);let ie=oe[0],me=r.convert(M.format,M.colorSpace),fe=r.convert(M.type),Me=R(M.internalFormat,me,fe,M.normalized,M.colorSpace),Ge=M.isVideoTexture!==!0,nt=ve.__version===void 0||ce===!0,ue=ae.dataReady,He=T(M,ie);st(n.TEXTURE_CUBE_MAP,M);let tt;if(M.isDepthTexture){if(Me=_(M.format===Pi,M.type),nt)if(Ge)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Me,ie.width,ie.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Me,ie.width,ie.height,0,me,fe,null)}else if(de){Ge&&nt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,He,Me,ie.width,ie.height);for(let Ae=0;Ae<6;Ae++){tt=oe[Ae].mipmaps;for(let pt=0;pt<tt.length;pt++){let Gt=tt[pt];M.format!==Un?me!==null?Ge?ue&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,pt,0,0,Gt.width,Gt.height,me,Gt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,pt,Me,Gt.width,Gt.height,0,Gt.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,pt,0,0,Gt.width,Gt.height,me,fe,Gt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,pt,Me,Gt.width,Gt.height,0,me,fe,Gt.data)}}}else{if(tt=M.mipmaps,Ge&&nt){tt.length>0&&He++;let Ae=je(oe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,He,Me,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(N){Ge?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,oe[Ae].width,oe[Ae].height,me,fe,oe[Ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Me,oe[Ae].width,oe[Ae].height,0,me,fe,oe[Ae].data);for(let pt=0;pt<tt.length;pt++){let Kn=tt[pt].image[Ae].image;Ge?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,pt+1,0,0,Kn.width,Kn.height,me,fe,Kn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,pt+1,Me,Kn.width,Kn.height,0,me,fe,Kn.data)}}else{Ge?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,me,fe,oe[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Me,me,fe,oe[Ae]);for(let pt=0;pt<tt.length;pt++){let Gt=tt[pt];Ge?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,pt+1,0,0,me,fe,Gt.image[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,pt+1,Me,me,fe,Gt.image[Ae])}}}w(M)&&M.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),ve.__version=ae.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function Nt(I,M,K,ce,ae,ve){let be=r.convert(K.format,K.colorSpace),se=r.convert(K.type),te=R(K.internalFormat,be,se,K.normalized,K.colorSpace),de=i.get(M),N=i.get(K);if(N.__renderTarget=M,!de.__hasExternalTextures){let oe=Math.max(1,M.width>>ve),ie=Math.max(1,M.height>>ve);ae===n.TEXTURE_3D||ae===n.TEXTURE_2D_ARRAY?t.texImage3D(ae,ve,te,oe,ie,M.depth,0,be,se,null):t.texImage2D(ae,ve,te,oe,ie,0,be,se,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),Te(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,ae,N.__webglTexture,0,xt(M)):(ae===n.TEXTURE_2D||ae>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ce,ae,N.__webglTexture,ve),t.bindFramebuffer(n.FRAMEBUFFER,null)}function $t(I,M,K){if(n.bindRenderbuffer(n.RENDERBUFFER,I),M.depthBuffer){let ce=M.depthTexture,ae=ce&&ce.isDepthTexture?ce.type:null,ve=_(M.stencilBuffer,ae),be=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Te(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xt(M),ve,M.width,M.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,xt(M),ve,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,ve,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,be,n.RENDERBUFFER,I)}else{let ce=M.textures;for(let ae=0;ae<ce.length;ae++){let ve=ce[ae],be=r.convert(ve.format,ve.colorSpace),se=r.convert(ve.type),te=R(ve.internalFormat,be,se,ve.normalized,ve.colorSpace);Te(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xt(M),te,M.width,M.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,xt(M),te,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,te,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function It(I,M,K){let ce=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ae=i.get(M.depthTexture);ae.__renderTarget=M;let ve=ce?M.depthTexture.image[0]:M.depthTexture.image;(!ae.__webglTexture||ve.width!==M.width||ve.height!==M.height)&&(ve.width=M.width,ve.height=M.height,M.depthTexture.needsUpdate=!0),ce?Ee(M.depthTexture,0):pe(M.depthTexture,0);let be=ae.__webglTexture,se=xt(M),te=ce?n.TEXTURE_CUBE_MAP_POSITIVE_X+K:n.TEXTURE_2D,de=M.depthTexture.format===Pi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===Ti)Te(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,te,be,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,de,te,be,0);else if(M.depthTexture.format===Pi)Te(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,te,be,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,de,te,be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function en(I){let M=i.get(I),K=I.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==I.depthTexture){let ce=I.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ce){let ae=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ce.removeEventListener("dispose",ae)};ce.addEventListener("dispose",ae),M.__depthDisposeCallback=ae}M.__boundDepthTexture=ce}if(I.depthTexture&&!M.__autoAllocateDepthBuffer)if(K)for(let ce=0;ce<6;ce++)It(M.__webglFramebuffer[ce],I,ce);else I.texture.mipmaps.length>0?It(M.__webglFramebuffer[0],I,0):It(M.__webglFramebuffer,I,0);else if(K){M.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[ce]),M.__webglDepthbuffer[ce]===void 0)M.__webglDepthbuffer[ce]=n.createRenderbuffer(),$t(M.__webglDepthbuffer[ce],I,!1);else{let ae=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=M.__webglDepthbuffer[ce];n.bindRenderbuffer(n.RENDERBUFFER,ve),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,ve)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),$t(M.__webglDepthbuffer,I,!1);else{let ae=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ve),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,ve)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function vn(I,M,K){let ce=i.get(I);M!==void 0&&Nt(ce.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&en(I)}function Tt(I){let M=I.texture,K=i.get(I),ce=i.get(M);I.addEventListener("dispose",A),F(I);let ae=I.textures,ve=I.isWebGLCubeRenderTarget===!0,be=ae.length>1;if(be||(ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture()),ce.__version=M.version,a.memory.textures++),ve){K.__webglFramebuffer=[];for(let se=0;se<6;se++)if(M.mipmaps.length>0){K.__webglFramebuffer[se]=[];for(let te=0;te<M.mipmaps.length;te++)K.__webglFramebuffer[se][te]=n.createFramebuffer()}else K.__webglFramebuffer[se]=n.createFramebuffer()}else{if(M.mipmaps.length>0){K.__webglFramebuffer=[];for(let se=0;se<M.mipmaps.length;se++)K.__webglFramebuffer[se]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(be)for(let se=0,te=ae.length;se<te;se++){let de=i.get(ae[se]);de.__webglTexture===void 0&&(de.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&Te(I)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let se=0;se<ae.length;se++){let te=ae[se];K.__webglColorRenderbuffer[se]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[se]);let de=r.convert(te.format,te.colorSpace),N=r.convert(te.type),oe=R(te.internalFormat,de,N,te.normalized,te.colorSpace,I.isXRRenderTarget===!0),ie=xt(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,oe,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,K.__webglColorRenderbuffer[se])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),$t(K.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ve){t.bindTexture(n.TEXTURE_CUBE_MAP,ce.__webglTexture),st(n.TEXTURE_CUBE_MAP,M);for(let se=0;se<6;se++)if(M.mipmaps.length>0)for(let te=0;te<M.mipmaps.length;te++)Nt(K.__webglFramebuffer[se][te],I,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,te);else Nt(K.__webglFramebuffer[se],I,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);w(M)?b(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(be){for(let se=0,te=ae.length;se<te;se++){let de=ae[se],N=i.get(de),oe=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(oe=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(oe,N.__webglTexture),st(oe,de),Nt(K.__webglFramebuffer,I,de,n.COLOR_ATTACHMENT0+se,oe,0),w(de)&&b(oe)}t.unbindTexture()}else{let se=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(se=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(se,ce.__webglTexture),st(se,M),M.mipmaps.length>0)for(let te=0;te<M.mipmaps.length;te++)Nt(K.__webglFramebuffer[te],I,M,n.COLOR_ATTACHMENT0,se,te);else Nt(K.__webglFramebuffer,I,M,n.COLOR_ATTACHMENT0,se,0);w(M)?b(se):M.mipmaps.length>0&&n.texParameteri(se,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&en(I)}function H(I){let M=I.textures;for(let K=0,ce=M.length;K<ce;K++){let ae=M[K];if(w(ae)&&ae.mipmapsAutoUpdate===!0){let ve=P(I),be=i.get(ae).__webglTexture;t.bindTexture(ve,be),b(ve),t.unbindTexture()}}}let tn=[];function gt(I){if(I.samples>0){if(Te(I)===!1){let M=I.textures,K=I.width,ce=I.height,ae=n.COLOR_BUFFER_BIT,ve=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=i.get(I),se=M.length>1;if(se)for(let de=0;de<M.length;de++)t.bindFramebuffer(n.FRAMEBUFFER,be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let de=0;de<M.length;de++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ae|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ae|=n.STENCIL_BUFFER_BIT)),se){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,be.__webglColorRenderbuffer[de]);let N=i.get(M[de]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,N,0)}n.blitFramebuffer(0,0,K,ce,0,0,K,ce,ae,n.NEAREST),l===!0&&(tn.length=0,tn.push(n.COLOR_ATTACHMENT0+de),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&tn.push(ve),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,tn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),se)for(let de=0;de<M.length;de++){t.bindFramebuffer(n.FRAMEBUFFER,be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,be.__webglColorRenderbuffer[de]);let N=i.get(M[de]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,N,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let M=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function xt(I){return Math.min(s.maxSamples,I.samples)}function Te(I){let M=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Bt(I){let M=a.render.frame;h.get(I)!==M&&(h.set(I,M),I.update())}function Xe(I,M){let K=I.colorSpace,ce=I.format,ae=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||K!==Or&&K!==Ii&&(ut.getTransfer(K)===St?(ce!==Un||ae!==Sn)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",K)),M}function je(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Pe,this.resetTextureUnits=q,this.getTextureUnits=W,this.setTextureUnits=le,this.setTexture2D=pe,this.setTexture2DArray=we,this.setTexture3D=Ve,this.setTextureCube=Ee,this.rebindTextures=vn,this.setupRenderTarget=Tt,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=en,this.setupFrameBufferTexture=Nt,this.useMultisampledRTT=Te,this.dispose=k}function j_(n,e){function t(i,s=Ii){let r,a=ut.getTransfer(s);if(i===Sn)return n.UNSIGNED_BYTE;if(i===nl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===il)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ph)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ih)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Rh)return n.BYTE;if(i===Ch)return n.SHORT;if(i===nr)return n.UNSIGNED_SHORT;if(i===tl)return n.INT;if(i===Zn)return n.UNSIGNED_INT;if(i===Hn)return n.FLOAT;if(i===Jn)return n.HALF_FLOAT;if(i===Lh)return n.ALPHA;if(i===Dh)return n.RGB;if(i===Un)return n.RGBA;if(i===Ti)return n.DEPTH_COMPONENT;if(i===Pi)return n.DEPTH_STENCIL;if(i===sl)return n.RED;if(i===rl)return n.RED_INTEGER;if(i===Ki)return n.RG;if(i===al)return n.RG_INTEGER;if(i===ol)return n.RGBA_INTEGER;if(i===fa||i===pa||i===ma||i===ga)if(a===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===fa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===fa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ll||i===cl||i===hl||i===ul)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ll)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===cl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===hl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ul)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===dl||i===fl||i===pl||i===ml||i===gl||i===xa||i===xl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===dl||i===fl)return a===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===pl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ml)return r.COMPRESSED_R11_EAC;if(i===gl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===xa)return r.COMPRESSED_RG11_EAC;if(i===xl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===_l||i===yl||i===vl||i===Ml||i===bl||i===Sl||i===wl||i===Tl||i===El||i===Al||i===Rl||i===Cl||i===Pl||i===Il)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===_l)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===yl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===vl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ml)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===bl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Sl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===wl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Tl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===El)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Al)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Rl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Cl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Pl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Il)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ll||i===Dl||i===Nl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ll)return a===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Dl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Nl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ul||i===Fl||i===_a||i===Ol)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ul)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Fl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===_a)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ol)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===vs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Q_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ey=`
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

}`,au=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new $r(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ln({vertexShader:Q_,fragmentShader:ey,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new At(new $n(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ou=class extends ti{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,f=null,y=typeof XRWebGLBinding<"u",g=new au,m={},v=t.getContextAttributes(),w=null,b=null,P=[],R=[],_=new Oe,T=null,F=null,D=new sn;D.viewport=new Et;let z=new sn;z.viewport=new Et;let A=[D,z],L=new Zo,E=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let pe=P[ne];return pe===void 0&&(pe=new $s,P[ne]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(ne){let pe=P[ne];return pe===void 0&&(pe=new $s,P[ne]=pe),pe.getGripSpace()},this.getHand=function(ne){let pe=P[ne];return pe===void 0&&(pe=new $s,P[ne]=pe),pe.getHandSpace()};function U(ne){let pe=R.indexOf(ne.inputSource);if(pe===-1)return;let we=P[pe];we!==void 0&&(we.update(ne.inputSource,ne.frame,c||a),we.dispatchEvent({type:ne.type,data:ne.inputSource}))}function G(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",ee);for(let ne=0;ne<P.length;ne++){let pe=R[ne];pe!==null&&(R[ne]=null,P[ne].disconnect(pe))}E=null,k=null,g.reset();for(let ne in m)delete m[ne];if(e.setRenderTarget(w),p=null,u=null,d=null,s=null,b=null,Pe.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(_.width,_.height,!1),F!==null){let ne=F.camera;ne.fov=F.fov,ne.zoom=F.zoom,ne.updateProjectionMatrix(),F=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){r=ne,i.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){o=ne,i.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ne){c=ne},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(ne){if(s=ne,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",G),s.addEventListener("inputsourceschange",ee),v.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Ve=null,Ee=null;v.depth&&(Ee=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=v.stencil?Pi:Ti,Ve=v.stencil?vs:Zn);let Ke={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ke),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new In(u.textureWidth,u.textureHeight,{format:Un,type:Sn,depthTexture:new Ri(u.textureWidth,u.textureHeight,Ve,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let we={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new In(p.framebufferWidth,p.framebufferHeight,{format:Un,type:Sn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Pe.setContext(s),Pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ee(ne){for(let pe=0;pe<ne.removed.length;pe++){let we=ne.removed[pe],Ve=R.indexOf(we);Ve>=0&&(R[Ve]=null,P[Ve].disconnect(we))}for(let pe=0;pe<ne.added.length;pe++){let we=ne.added[pe],Ve=R.indexOf(we);if(Ve===-1){for(let Ke=0;Ke<P.length;Ke++)if(Ke>=R.length){R.push(we),Ve=Ke;break}else if(R[Ke]===null){R[Ke]=we,Ve=Ke;break}if(Ve===-1)break}let Ee=P[Ve];Ee&&Ee.connect(we)}}function V(ne,pe){pe===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(pe.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(s===null)return;let pe=ne.near,we=ne.far;g.texture!==null&&(g.depthNear>0&&(pe=g.depthNear),g.depthFar>0&&(we=g.depthFar)),L.near=z.near=D.near=pe,L.far=z.far=D.far=we,(E!==L.near||k!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),E=L.near,k=L.far),L.layers.mask=ne.layers.mask|6,D.layers.mask=L.layers.mask&-5,z.layers.mask=L.layers.mask&-3;let Ve=ne.parent,Ee=L.cameras;V(L,Ve);for(let Ke=0;Ke<Ee.length;Ke++)V(Ee[Ke],Ve);L.projectionMatrix.copy(D.projectionMatrix),L.projectionMatrixInverse.copy(D.projectionMatrixInverse),F===null&&ne.isPerspectiveCamera&&(F={camera:ne,fov:ne.fov,zoom:ne.zoom}),q(ne,L,Ve)};function q(ne,pe,we){we===null?ne.matrix.copy(pe.matrixWorld):(ne.matrix.copy(we.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(pe.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(pe.projectionMatrix),ne.projectionMatrixInverse.copy(pe.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=us*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(ne){l=ne,u!==null&&(u.fixedFoveation=ne),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ne)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(ne){return m[ne]};let W=null;function le(ne,pe){if(h=pe.getViewerPose(c||a),f=pe,h!==null){let we=h.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let Ve=!1;we.length!==L.cameras.length&&(L.cameras.length=0,Ve=!0);for(let ze=0;ze<we.length;ze++){let st=we[ze],Mt=null;if(p!==null)Mt=p.getViewport(st);else{let Xt=d.getViewSubImage(u,st);Mt=Xt.viewport,ze===0&&(e.setRenderTargetTextures(b,Xt.colorTexture,Xt.depthStencilTexture),e.setRenderTarget(b))}let lt=A[ze];lt===void 0&&(lt=new sn,lt.layers.enable(ze),lt.viewport=new Et,A[ze]=lt),lt.matrix.fromArray(st.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(st.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),ze===0&&(L.matrix.copy(lt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ve===!0&&L.cameras.push(lt)}let Ee=s.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=i.getBinding();let ze=d.getDepthInformation(we[0]);ze&&ze.isValid&&ze.texture&&g.init(ze,s.renderState)}if(Ee&&Ee.includes("camera-access")&&y){e.state.unbindTexture(),d=i.getBinding();for(let ze=0;ze<we.length;ze++){let st=we[ze].camera;if(st){let Mt=m[st];Mt||(Mt=new $r,m[st]=Mt);let lt=d.getCameraImage(st);Mt.sourceTexture=lt}}}}for(let we=0;we<P.length;we++){let Ve=R[we],Ee=P[we];Ve!==null&&Ee!==void 0&&Ee.update(Ve,pe,c||a)}W&&W(ne,pe),pe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pe}),f=null}let Pe=new Rf;Pe.setAnimationLoop(le),this.setAnimationLoop=function(ne){W=ne},this.dispose=function(){}}},ty=new wt,Bf=new et;Bf.set(-1,0,0,0,1,0,0,0,1);function ny(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Vh(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,w,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&p(g,m,b)):m.isMeshMatcapMaterial?(r(g,m),f(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),y(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,v,w):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===cn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===cn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=e.get(m),w=v.envMap,b=v.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(ty.makeRotationFromEuler(b)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Bf),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,w){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=w*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===cn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function f(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let v=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function iy(n,e,t,i){let s={},r={};function a(v,w){let b=w.program;i.uniformBlockBinding(v,b,s[v.id])}function o(v,w){let b=s[v.id];b===void 0&&(f(v),b=l(v),s[v.id]=b,v.addEventListener("dispose",g));let P=w.program;i.updateUBOMapping(v,P);let R=e.render.frame;r[v.id]!==R&&(c(v),r[v.id]=R)}function l(v){let w=n.createBuffer(),b=v.__size,P=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,b,P),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(v){let w=s[v.id],b=v.uniforms,P=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let R=0,_=b.length;R<_;R++){let T=b[R];if(Array.isArray(T))for(let F=0,D=T.length;F<D;F++)h(T[F],R,F,P);else h(T,R,0,P)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,w,b,P){if(u(v,w,b,P)===!0){let R=v.__offset,_=v.value;if(Array.isArray(_)){let T=0;for(let F=0;F<_.length;F++){let D=_[F],z=y(D,!0);d(D,v.__data,T),T+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,R,v.__data)}}function d(v,w,b){typeof v=="number"||typeof v=="boolean"?w[b]=v:v.isMatrix3?(w[b]=v.elements[0],w[b+1]=v.elements[1],w[b+2]=v.elements[2],w[b+3]=0,w[b+4]=v.elements[3],w[b+5]=v.elements[4],w[b+6]=v.elements[5],w[b+7]=0,w[b+8]=v.elements[6],w[b+9]=v.elements[7],w[b+10]=v.elements[8],w[b+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-b),b):v.toArray(w,b)}function u(v,w,b,P){let R=v.value,_=w+"_"+b;if(Array.isArray(R)){P[_]===void 0&&(P[_]=[]);let T=P[_],F=!1;for(let D=0;D<R.length;D++)p(R[D],T,D)===!0&&(F=!0);return F}return p(R,P,_)}function p(v,w,b){if(w[b]===void 0)return typeof v=="number"||typeof v=="boolean"?w[b]=v:ArrayBuffer.isView(v)?w[b]=v.slice():w[b]=v.clone(),!0;{let P=w[b];if(typeof v=="number"||typeof v=="boolean"){if(P!==v)return w[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(P.equals(v)===!1)return P.copy(v),!0}}return!1}function f(v){let w=v.uniforms,b=0,P=16;for(let _=0,T=w.length;_<T;_++){let F=Array.isArray(w[_])?w[_]:[w[_]];for(let D=0,z=F.length;D<z;D++){let A=F[D],L=Array.isArray(A.value)?A.value:[A.value],E=Array.isArray(w[_])||Array.isArray(A.value),k=b;for(let G=0,ee=L.length;G<ee;G++){let V=L[G],q=y(V,E),W=b%P,le=W%q.boundary,Pe=W+le;b+=le,Pe!==0&&P-Pe<q.storage&&(b+=P-Pe),G===0&&(k=b),b+=q.storage}let U=A.type==="int"?Int32Array:A.type==="uint"?Uint32Array:Float32Array;A.__data=new U((b-k)/Float32Array.BYTES_PER_ELEMENT),A.__offset=k}}let R=b%P;return R>0&&(b+=P-R),v.__size=b,v.__cache={},this}function y(v,w){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=16,b.storage=48):v.isMatrix4?(b.boundary=16,b.storage=64):v.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(v){let w=v.target;w.removeEventListener("dispose",g),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var sy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hi=null;function ry(){return hi===null&&(hi=new fs(sy,16,16,Ki,Jn),hi.name="DFG_LUT",hi.minFilter=an,hi.magFilter=an,hi.wrapS=ei,hi.wrapT=ei,hi.generateMipmaps=!1,hi.needsUpdate=!0),hi}var zl=class{constructor(e={}){let{canvas:t=Jd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Sn}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let y=p,g=new Set([ol,al,rl]),m=new Set([Sn,Zn,nr,vs,nl,il]),v=new Uint32Array(4),w=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},P=null,R=null,_=[],T=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,z=!1,A=null,L=null,E=null,k=null;this._outputColorSpace=Wt;let U=0,G=0,ee=null,V=-1,q=null,W=new Et,le=new Et,Pe=null,ne=new We(0),pe=0,we=t.width,Ve=t.height,Ee=1,Ke=null,Dt=null,ze=new Et(0,0,we,Ve),st=new Et(0,0,we,Ve),Mt=!1,lt=new qi,Xt=new Eo,zt=!1,Qt=!1,Nt=new wt,$t=new B,It=new Et,en={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},vn=!1;function Tt(){return ee===null?Ee:1}let H=i;function tn(S,O){return t.getContext(S,O)}let gt,xt,Te,Bt,Xe,je,I,M,K,ce,ae,ve,be,se,te,de,N,oe,ie,me,fe,Me,Ge;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",He,!1),t.addEventListener("webglcontextrestored",tt,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),H===null){let O="webgl2";if(H=tn(O,S),H===null)throw tn(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}nt()}catch(S){throw t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),Qe("WebGLRenderer: "+S.message),S}function nt(){gt=new gx(H),gt.init(),fe=new j_(H,gt),xt=new rx(H,gt,e,fe),Te=new J_(H,gt),xt.reversedDepthBuffer&&u&&Te.buffers.depth.setReversed(!0),L=H.createFramebuffer(),E=H.createFramebuffer(),k=H.createFramebuffer(),Bt=new yx(H),Xe=new F_,je=new K_(H,gt,Te,Xe,xt,fe,Bt),I=new mx(D),M=new Mm(H),Me=new ix(H,M),K=new xx(H,M,Bt,Me),ce=new Mx(H,K,M,Me,Bt),oe=new vx(H,xt,je),te=new ax(Xe),ae=new U_(D,I,gt,xt,Me,te),ve=new ny(D,Xe),be=new B_,se=new W_(gt),N=new nx(D,I,Te,ce,f,l),de=new Z_(D,ce,xt),Ge=new iy(H,Bt,xt,Te),ie=new sx(H,gt,Bt),me=new _x(H,gt,Bt),Bt.programs=ae.programs,D.capabilities=xt,D.extensions=gt,D.properties=Xe,D.renderLists=be,D.shadowMap=de,D.state=Te,D.info=Bt}y!==Sn&&(F=new Sx(y,t.width,t.height,o,s,r));let ue=new ou(D,H);this.xr=ue,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let S=gt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=gt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Ee},this.setPixelRatio=function(S){S!==void 0&&(Ee=S,this.setSize(we,Ve,!1))},this.getSize=function(S){return S.set(we,Ve)},this.setSize=function(S,O,j=!0){if(ue.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}we=S,Ve=O,t.width=Math.floor(S*Ee),t.height=Math.floor(O*Ee),j===!0&&(t.style.width=S+"px",t.style.height=O+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,S,O)},this.getDrawingBufferSize=function(S){return S.set(we*Ee,Ve*Ee).floor()},this.setDrawingBufferSize=function(S,O,j){we=S,Ve=O,Ee=j,t.width=Math.floor(S*j),t.height=Math.floor(O*j),this.setViewport(0,0,S,O)},this.setEffects=function(S){if(y===Sn){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let O=0;O<S.length;O++)if(S[O].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(W)},this.getViewport=function(S){return S.copy(ze)},this.setViewport=function(S,O,j,X){S.isVector4?ze.set(S.x,S.y,S.z,S.w):ze.set(S,O,j,X),Te.viewport(W.copy(ze).multiplyScalar(Tt()).round())},this.getScissor=function(S){return S.copy(st)},this.setScissor=function(S,O,j,X){S.isVector4?st.set(S.x,S.y,S.z,S.w):st.set(S,O,j,X),Te.scissor(le.copy(st).multiplyScalar(Tt()).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(S){Te.setScissorTest(Mt=S)},this.setOpaqueSort=function(S){Ke=S},this.setTransparentSort=function(S){Dt=S},this.getClearColor=function(S){return S.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(S=!0,O=!0,j=!0){let X=0;if(S){let Z=!1;if(ee!==null){let Se=ee.texture.format;Z=g.has(Se)}if(Z){let Se=ee.texture.type,Ne=m.has(Se),ye=N.getClearColor(),Re=N.getClearAlpha(),ke=ye.r,Ce=ye.g,Ye=ye.b;Ne?(v[0]=ke,v[1]=Ce,v[2]=Ye,v[3]=Re,H.clearBufferuiv(H.COLOR,0,v)):(w[0]=ke,w[1]=Ce,w[2]=Ye,w[3]=Re,H.clearBufferiv(H.COLOR,0,w))}else X|=H.COLOR_BUFFER_BIT}O&&(X|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(X|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&H.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),A=S},this.dispose=function(){t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),N.dispose(),be.dispose(),se.dispose(),je.dispose(),Xe.dispose(),I.dispose(),ce.dispose(),K.dispose(),Me.dispose(),Ge.dispose(),ae.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",Pa),ue.removeEventListener("sessionend",$),Y.stop()};function He(S){S.preventDefault(),Bh("WebGLRenderer: Context Lost."),z=!0}function tt(){Bh("WebGLRenderer: Context Restored."),z=!1;let S=Bt.autoReset,O=de.enabled,j=de.autoUpdate,X=de.needsUpdate,Z=de.type;nt(),Bt.autoReset=S,de.enabled=O,de.autoUpdate=j,de.needsUpdate=X,de.type=Z}function Ae(S){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function pt(S){let O=S.target;O.removeEventListener("dispose",pt),Gt(O)}function Gt(S){Kn(S),Xe.remove(S)}function Kn(S){let O=Xe.get(S).programs;O!==void 0&&(O.forEach(function(j){ae.releaseProgram(j)}),S.isShaderMaterial&&ae.releaseShaderCache(S))}this.renderBufferDirect=function(S,O,j,X,Z,Se){O===null&&(O=en);let Ne=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,ye=ft(S,O,j,X,Z);Te.setMaterial(X,Ne);let Re=j.index,ke=1;if(X.wireframe===!0){if(Re=K.getWireframeAttribute(j),Re===void 0)return;ke=2}let Ce=j.drawRange,Ye=j.attributes.position,Le=Ce.start*ke,ht=(Ce.start+Ce.count)*ke;Se!==null&&(Le=Math.max(Le,Se.start*ke),ht=Math.min(ht,(Se.start+Se.count)*ke)),Re!==null?(Le=Math.max(Le,0),ht=Math.min(ht,Re.count)):Ye!=null&&(Le=Math.max(Le,0),ht=Math.min(ht,Ye.count));let Ht=ht-Le;if(Ht<0||Ht===1/0)return;Me.setup(Z,X,ye,j,Re);let Lt,Rt=ie;if(Re!==null&&(Lt=M.get(Re),Rt=me,Rt.setIndex(Lt)),Z.isMesh)X.wireframe===!0?(Te.setLineWidth(X.wireframeLinewidth*Tt()),Rt.setMode(H.LINES)):Rt.setMode(H.TRIANGLES);else if(Z.isLine){let hn=X.linewidth;hn===void 0&&(hn=1),Te.setLineWidth(hn*Tt()),Z.isLineSegments?Rt.setMode(H.LINES):Z.isLineLoop?Rt.setMode(H.LINE_LOOP):Rt.setMode(H.LINE_STRIP)}else Z.isPoints?Rt.setMode(H.POINTS):Z.isSprite&&Rt.setMode(H.TRIANGLES);if(Z.isBatchedMesh)if(gt.get("WEBGL_multi_draw"))Rt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let hn=Z._multiDrawStarts,Be=Z._multiDrawCounts,xn=Z._multiDrawCount,_t=Re?M.get(Re).bytesPerElement:1,ts=Xe.get(X).currentProgram.getUniforms();for(let un=0;un<xn;un++)ts.setValue(H,"_gl_DrawID",un),Rt.render(hn[un]/_t,Be[un])}else if(Z.isInstancedMesh)Rt.renderInstances(Le,Ht,Z.count);else if(j.isInstancedBufferGeometry){let hn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Be=Math.min(j.instanceCount,hn);Rt.renderInstances(Le,Ht,Be)}else Rt.render(Le,Ht)};function Tn(S,O,j,X){A!==null&&S.isNodeMaterial&&A.setObject(X,S),zt===!0&&te.setState(S,j,!1),S.transparent===!0&&S.side===Nn&&S.forceSinglePass===!1?(S.side=cn,S.needsUpdate=!0,_e(S,O,X),S.side=Ji,S.needsUpdate=!0,_e(S,O,X),S.side=Nn):_e(S,O,X)}this.compile=function(S,O,j=null){j===null&&(j=S),A!==null&&A.renderStart(S,O,j),R=se.get(j),R.init(O),T.push(R),j.traverseVisible(function(Z){Z.isLight&&Z.layers.test(O.layers)&&(R.pushLight(Z),Z.castShadow&&R.pushShadow(Z))}),S!==j&&S.traverseVisible(function(Z){Z.isLight&&Z.layers.test(O.layers)&&(R.pushLight(Z),Z.castShadow&&R.pushShadow(Z))}),R.setupLights(),A!==null&&A.updateLights(R.state.lightsArray),Qt=this.localClippingEnabled,zt=te.init(this.clippingPlanes,Qt),zt===!0&&te.setGlobalState(this.clippingPlanes,O),A!==null&&de.render(R.state.shadowsArray,j,O);let X=new Set;return S.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Se=Z.material;if(Se)if(Array.isArray(Se))for(let Ne=0;Ne<Se.length;Ne++){let ye=Se[Ne];Tn(ye,j,O,Z),X.add(ye)}else Tn(Se,j,O,Z),X.add(Se)}),R=T.pop(),A!==null&&A.renderEnd(),X},this.compileAsync=function(S,O,j=null){let X=this.compile(S,O,j);return new Promise(Z=>{function Se(){if(X.forEach(function(Ne){let Re=Xe.get(Ne).currentProgram;(Re===void 0||Re.isReady())&&X.delete(Ne)}),X.size===0){Z(S);return}setTimeout(Se,10)}gt.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let mr=null;function rc(S){mr&&mr(S)}function Pa(){Y.stop()}function $(){Y.start()}let Y=new Rf;Y.setAnimationLoop(rc),typeof self<"u"&&Y.setContext(self),this.setAnimationLoop=function(S){mr=S,ue.setAnimationLoop(S),S===null?Y.stop():Y.start()},ue.addEventListener("sessionstart",Pa),ue.addEventListener("sessionend",$),this.render=function(S,O){if(O!==void 0&&O.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;A!==null&&A.renderStart(S,O);let j=ue.enabled===!0&&ue.isPresenting===!0,X=F!==null&&(ee===null||j)&&F.begin(D,ee);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(O),O=ue.getCamera()),S.isScene===!0&&S.onBeforeRender(D,S,O,ee),R=se.get(S,T.length),R.init(O),R.state.textureUnits=je.getTextureUnits(),T.push(R),Nt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Xt.setFromArrayCamera(O):lt.setFromProjectionMatrix(Nt,zn,O.reversedDepth),Qt=this.localClippingEnabled,zt=te.init(this.clippingPlanes,Qt),P=be.get(S,_.length),P.init(),_.push(P),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let Ne=D.xr.getDepthSensingMesh();Ne!==null&&re(Ne,O,-1/0,D.sortObjects)}re(S,O,0,D.sortObjects),P.finish(),A!==null&&A.updateLights(R.state.lightsArray),D.sortObjects===!0&&P.sort(Ke,Dt),vn=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,vn&&N.addToRenderList(P,S),this.info.autoReset===!0&&this.info.reset(),zt===!0&&te.beginShadows();let Z=R.state.shadowsArray;if(de.render(Z,S,O),zt===!0&&te.endShadows(),(X&&F.hasRenderPass())===!1){let Ne=P.opaque,ye=P.transmissive;if(R.setupLights(),O.isArrayCamera){let Re=O.cameras;if(ye.length>0)for(let ke=0,Ce=Re.length;ke<Ce;ke++){let Ye=Re[ke];xe(Ne,ye,S,Ye)}vn&&N.render(S);for(let ke=0,Ce=Re.length;ke<Ce;ke++){let Ye=Re[ke];he(P,S,Ye,Ye.viewport)}}else ye.length>0&&xe(Ne,ye,S,O),vn&&N.render(S),he(P,S,O)}ee!==null&&G===0&&(je.updateMultisampleRenderTarget(ee),je.updateRenderTargetMipmap(ee)),X&&F.end(D),S.isScene===!0&&S.onAfterRender(D,S,O),Me.resetDefaultState(),V=-1,q=null,T.pop(),T.length>0?(R=T[T.length-1],je.setTextureUnits(R.state.textureUnits),zt===!0&&te.setGlobalState(D.clippingPlanes,R.state.camera)):R=null,_.pop(),_.length>0?P=_[_.length-1]:P=null,A!==null&&A.renderEnd()};function re(S,O,j,X){if(S.visible===!1)return;if(S.layers.test(O.layers)){if(S.isGroup)j=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(O);else if(S.isLight)R.pushLight(S),S.castShadow&&R.pushShadow(S);else if(S.isSprite){let Ne=O.isArrayCamera?Xt:lt;if(!S.frustumCulled||S.intersectsFrustum(Ne)){X&&It.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Nt);let ye=ce.update(S),Re=S.material;Re.visible&&P.push(S,ye,Re,j,It.z,null,O)}}else if(S.isMesh||S.isLine||S.isPoints){let Ne=O.isArrayCamera?Xt:lt;if(!S.frustumCulled||S.intersectsFrustum(Ne)){let ye=ce.update(S),Re=S.material;if(X&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),It.copy(S.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),It.copy(ye.boundingSphere.center)),It.applyMatrix4(S.matrixWorld).applyMatrix4(Nt)),Array.isArray(Re)){let ke=ye.groups;for(let Ce=0,Ye=ke.length;Ce<Ye;Ce++){let Le=ke[Ce],ht=Re[Le.materialIndex];ht&&ht.visible&&P.push(S,ye,ht,j,It.z,Le,O)}}else Re.visible&&P.push(S,ye,Re,j,It.z,null,O)}}}let Se=S.children;for(let Ne=0,ye=Se.length;Ne<ye;Ne++)re(Se[Ne],O,j,X)}function he(S,O,j,X){let{opaque:Z,transmissive:Se,transparent:Ne}=S;R.setupLightsView(j),zt===!0&&te.setGlobalState(D.clippingPlanes,j),X&&Te.viewport(W.copy(X)),Z.length>0&&ge(Z,O,j),Se.length>0&&ge(Se,O,j),Ne.length>0&&ge(Ne,O,j),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function xe(S,O,j,X){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[X.id]===void 0){let Le=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[X.id]=new In(1,1,{generateMipmaps:!0,type:Le?Jn:Sn,minFilter:Ci,samples:Math.max(4,xt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let Se=R.state.transmissionRenderTarget[X.id],Ne=X.viewport||W;Se.setSize(Ne.z*D.transmissionResolutionScale,Ne.w*D.transmissionResolutionScale);let ye=D.getRenderTarget(),Re=D.getActiveCubeFace(),ke=D.getActiveMipmapLevel();D.setRenderTarget(Se),D.getClearColor(ne),pe=D.getClearAlpha(),pe<1&&D.setClearColor(16777215,.5),D.clear(),vn&&N.render(j);let Ce=D.toneMapping;D.toneMapping=ci;let Ye=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),R.setupLightsView(X),zt===!0&&te.setGlobalState(D.clippingPlanes,X),ge(S,j,X),je.updateMultisampleRenderTarget(Se),je.updateRenderTargetMipmap(Se),gt.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let ht=0,Ht=O.length;ht<Ht;ht++){let Lt=O[ht],{object:Rt,geometry:hn,material:Be,group:xn}=Lt;if(Be.side===Nn&&Rt.layers.test(X.layers)){let _t=Be.side;Be.side=cn,Be.needsUpdate=!0,Ue(Rt,j,X,hn,Be,xn),Be.side=_t,Be.needsUpdate=!0,Le=!0}}Le===!0&&(je.updateMultisampleRenderTarget(Se),je.updateRenderTargetMipmap(Se))}D.setRenderTarget(ye,Re,ke),D.setClearColor(ne,pe),Ye!==void 0&&(X.viewport=Ye),D.toneMapping=Ce}function ge(S,O,j){let X=O.isScene===!0?O.overrideMaterial:null;for(let Z=0,Se=S.length;Z<Se;Z++){let Ne=S[Z],{object:ye,geometry:Re,group:ke}=Ne,Ce=Ne.material;Ce.allowOverride===!0&&X!==null&&(Ce=X),ye.layers.test(j.layers)&&Ue(ye,O,j,Re,Ce,ke)}}function Ue(S,O,j,X,Z,Se){A!==null&&Z.isNodeMaterial&&A.setObject(S,Z),S.onBeforeRender(D,O,j,X,Z,Se),S.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),Z.onBeforeRender(D,O,j,X,S,Se),Z.transparent===!0&&Z.side===Nn&&Z.forceSinglePass===!1?(Z.side=cn,Z.needsUpdate=!0,D.renderBufferDirect(j,O,X,Z,S,Se),Z.side=Ji,Z.needsUpdate=!0,D.renderBufferDirect(j,O,X,Z,S,Se),Z.side=Nn):D.renderBufferDirect(j,O,X,Z,S,Se),S.onAfterRender(D,O,j,X,Z,Se)}function $e(S){let O=0;for(let j of S)j.texture!==null&&O++;return O}function _e(S,O,j){O.isScene!==!0&&(O=en);let X=Xe.get(S),Z=R.state.lights,Se=R.state.shadowsArray,Ne=Z.state.version,ye=ae.getParameters(S,Z.state,Se,O,j,R.state.lightProbeGridArray),Re=ae.getProgramCacheKey(ye),ke=X.programs;X.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?O.environment:null,X.fog=O.fog;let Ce=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;X.envMap=I.get(S.envMap||X.environment,Ce),X.envMapRotation=X.environment!==null&&S.envMap===null?O.environmentRotation:S.envMapRotation,ke===void 0&&(S.addEventListener("dispose",pt),ke=new Map,X.programs=ke,X.programVariants=new Map);let Ye=ke.get(Re);if(Ye!==void 0){if(X.currentProgram===Ye&&X.lightsStateVersion===Ne)return ct(S,ye),Ye}else ye.uniforms=ae.getUniforms(S),A!==null&&S.isNodeMaterial&&A.build(S,j,ye),S.onBeforeCompile(ye,D),Ye=ae.acquireProgram(ye,Re),ke.set(Re,Ye),X.uniforms=ye.uniforms;let Le=X.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Le.clippingPlanes=te.uniform),ct(S,ye),X.needsLights=An(S),X.lightsStateVersion=Ne,X.needsLights&&(Le.ambientLightColor.value=Z.state.ambient,Le.lightProbe.value=Z.state.probe,Le.sunLights.value=Z.state.sun,Le.sunLightShadows.value=Z.state.sunShadow,Le.directionalLights.value=Z.state.directional,Le.directionalLightShadows.value=Z.state.directionalShadow,Le.spotLights.value=Z.state.spot,Le.spotLightShadows.value=Z.state.spotShadow,Le.rectAreaLights.value=Z.state.rectArea,Le.ltc_1.value=Z.state.rectAreaLTC1,Le.ltc_2.value=Z.state.rectAreaLTC2,Le.pointLights.value=Z.state.point,Le.pointLightShadows.value=Z.state.pointShadow,Le.hemisphereLights.value=Z.state.hemi,Le.sunShadowMatrix.value=Z.state.sunShadowMatrix,Le.sunShadowCascade.value=Z.state.sunShadowCascade,Le.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Le.spotLightMatrix.value=Z.state.spotLightMatrix,Le.spotLightMap.value=Z.state.spotLightMap,Le.pointShadowMatrix.value=Z.state.pointShadowMatrix),X.numLightProbeGrids=$e(R.state.lightProbeGridArray),X.currentProgram=Ye,X.uniformsList=null,Ye}function Je(S,O,j,X,Z){let Se=Xe.get(S),Ne=Se.currentProgram.id+","+X+","+Z,ye=Se.programVariants.get(Ne);return ye===void 0?(ye=_e(S,O,j),Se.programVariants.set(Ne,ye)):(Se.currentProgram=ye,Se.uniformsList=null,Se.outputColorSpace=X,Se.toneMapping=Z),ye}function De(S){if(S.uniformsList===null){let O=S.currentProgram.getUniforms();S.uniformsList=rr.seqWithValue(O.seq,S.uniforms)}return S.uniformsList}function ct(S,O){let j=Xe.get(S);j.outputColorSpace=O.outputColorSpace,j.batching=O.batching,j.batchingColor=O.batchingColor,j.instancing=O.instancing,j.instancingColor=O.instancingColor,j.instancingMorph=O.instancingMorph,j.skinning=O.skinning,j.morphTargets=O.morphTargets,j.morphNormals=O.morphNormals,j.morphColors=O.morphColors,j.morphTargetsCount=O.morphTargetsCount,j.numClippingPlanes=O.numClippingPlanes,j.numIntersection=O.numClipIntersection,j.vertexAlphas=O.vertexAlphas,j.vertexTangents=O.vertexTangents,j.toneMapping=O.toneMapping}function ft(S,O,j,X,Z){O.isScene!==!0&&(O=en),je.resetTextureUnits();let Se=O.fog,Ne=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?O.environment:null,ye=ee===null?D.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:ut.workingColorSpace,Re=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,ke=I.get(X.envMap||Ne,Re),Ce=X.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Ye=!!j.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Le=!!j.morphAttributes.position,ht=!!j.morphAttributes.normal,Ht=!!j.morphAttributes.color,Lt=ci;X.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Lt=D.toneMapping);let Rt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,hn=Rt!==void 0?Rt.length:0,Be=Xe.get(X),xn=R.state.lights;if(zt===!0&&(Qt===!0||S!==q)){let Ot=S===q&&X.id===V;te.setState(X,S,Ot)}let _t=!1,ts=!1;X.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==xn.state.version||Z.isBatchedMesh&&Be.batching===!1||!Z.isBatchedMesh&&Be.batching===!0||Z.isBatchedMesh&&Be.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Be.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Be.instancing===!1||!Z.isInstancedMesh&&Be.instancing===!0||Z.isSkinnedMesh&&Be.skinning===!1||!Z.isSkinnedMesh&&Be.skinning===!0||Z.isInstancedMesh&&Be.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Be.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Be.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Be.instancingMorph===!1&&Z.morphTexture!==null||Be.envMap!==ke||X.fog===!0&&Be.fog!==Se||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==te.numPlanes||Be.numIntersection!==te.numIntersection)||Be.vertexAlphas!==Ce||Be.vertexTangents!==Ye||Be.morphTargets!==Le||Be.morphNormals!==ht||Be.morphColors!==Ht||Be.morphTargetsCount!==hn||Be.numLightProbeGrids!==$e(R.state.lightProbeGridArray)?_t=!0:(Be.outputColorSpace!==ye||Be.toneMapping!==Lt)&&(ts=!0):(_t=!0,Be.__version=X.version);let un=Be.currentProgram;(_t===!0||ts===!0)&&(un=ts===!0?Je(X,O,Z,ye,Lt):_e(X,O,Z),A&&X.isNodeMaterial&&A.onUpdateProgram(X,un,Be));let Ia=!1,Ui=!1,ns=!1,mt=un.getUniforms(),nn=Be.uniforms;if(Te.useProgram(un.program)&&(Ia=!0,Ui=!0,ns=!0),X.id!==V&&(V=X.id,Ui=!0),Ia||q!==S){Te.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),mt.setValue(H,"projectionMatrix",S.projectionMatrix),mt.setValue(H,"viewMatrix",S.matrixWorldInverse);let Zt=mt.map.cameraPosition;Zt!==void 0&&Zt.setValue(H,$t.setFromMatrixPosition(S.matrixWorld)),xt.logarithmicDepthBuffer&&mt.setValue(H,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&mt.setValue(H,"isOrthographic",S.isOrthographicCamera===!0),q!==S&&(q=S,Ui=!0,ns=!0)}if(Be.needsLights&&(xn.state.sunShadowMap.length>0&&mt.setValue(H,"sunShadowMap",xn.state.sunShadowMap,je),xn.state.directionalShadowMap.length>0&&mt.setValue(H,"directionalShadowMap",xn.state.directionalShadowMap,je),xn.state.spotShadowMap.length>0&&mt.setValue(H,"spotShadowMap",xn.state.spotShadowMap,je),xn.state.pointShadowMap.length>0&&mt.setValue(H,"pointShadowMap",xn.state.pointShadowMap,je)),Z.isSkinnedMesh){mt.setOptional(H,Z,"bindMatrix"),mt.setOptional(H,Z,"bindMatrixInverse");let Ot=Z.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),mt.setValue(H,"boneTexture",Ot.boneTexture,je))}Z.isBatchedMesh&&(mt.setOptional(H,Z,"batchingTexture"),mt.setValue(H,"batchingTexture",Z._matricesTexture,je),mt.setOptional(H,Z,"batchingIdTexture"),mt.setValue(H,"batchingIdTexture",Z._indirectTexture,je),mt.setOptional(H,Z,"batchingColorTexture"),Z._colorsTexture!==null&&mt.setValue(H,"batchingColorTexture",Z._colorsTexture,je));let Vn=j.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&oe.update(Z,j,un),(Ui||Be.receiveShadow!==Z.receiveShadow)&&(Be.receiveShadow=Z.receiveShadow,mt.setValue(H,"receiveShadow",Z.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&O.environment!==null&&(nn.envMapIntensity.value=O.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=ry()),Ui){if(mt.setValue(H,"toneMappingExposure",D.toneMappingExposure),Be.needsLights&&En(nn,ns),Se&&X.fog===!0&&ve.refreshFogUniforms(nn,Se),ve.refreshMaterialUniforms(nn,X,Ee,Ve,R.state.transmissionRenderTarget[S.id]),Be.needsLights&&Be.numLightProbeGrids>0){let Ot=b,Zt=0;for(let di of R.state.lightProbeGridArray)di.texture!==null&&(Ot.textures[Zt]=di.texture,Ot.min[Zt]=di.boundingBox.min,Ot.max[Zt]=di.boundingBox.max,Ot.resolution[Zt]=di.resolution,Zt++);for(let di in Ot)Ot[di].length=Zt;nn.probesSH.value=Ot.textures,nn.probesMin.value=Ot.min,nn.probesMax.value=Ot.max,nn.probesResolution.value=Ot.resolution}rr.upload(H,De(Be),nn,je)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(rr.upload(H,De(Be),nn,je),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&mt.setValue(H,"center",Z.center),mt.setValue(H,"modelViewMatrix",Z.modelViewMatrix),mt.setValue(H,"normalMatrix",Z.normalMatrix),mt.setValue(H,"modelMatrix",Z.matrixWorld),X.uniformsGroups!==void 0){let Ot=X.uniformsGroups;for(let Zt=0,di=Ot.length;Zt<di;Zt++){let Eu=Ot[Zt];Ge.update(Eu,un),Ge.bind(Eu,un)}}return un}function En(S,O){S.ambientLightColor.needsUpdate=O,S.lightProbe.needsUpdate=O,S.sunLights.needsUpdate=O,S.sunLightShadows.needsUpdate=O,S.directionalLights.needsUpdate=O,S.directionalLightShadows.needsUpdate=O,S.pointLights.needsUpdate=O,S.pointLightShadows.needsUpdate=O,S.spotLights.needsUpdate=O,S.spotLightShadows.needsUpdate=O,S.rectAreaLights.needsUpdate=O,S.hemisphereLights.needsUpdate=O}function An(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(S,O,j){let X=Xe.get(S);X.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Xe.get(S.texture).__webglTexture=O,Xe.get(S.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:j,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,O){let j=Xe.get(S);j.__webglFramebuffer=O,j.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(S,O=0,j=0){ee=S,U=O,G=j;let X=null,Z=!1,Se=!1;if(S){let ye=Xe.get(S);if(ye.__useDefaultFramebuffer!==void 0){Te.bindFramebuffer(H.FRAMEBUFFER,ye.__webglFramebuffer),W.copy(S.viewport),le.copy(S.scissor),Pe=S.scissorTest,Te.viewport(W),Te.scissor(le),Te.setScissorTest(Pe),V=-1;return}else if(ye.__webglFramebuffer===void 0)je.setupRenderTarget(S);else if(ye.__hasExternalTextures)je.rebindTextures(S,Xe.get(S.texture).__webglTexture,Xe.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ce=S.depthTexture;if(ye.__boundDepthTexture!==Ce){if(Ce!==null&&Xe.has(Ce)&&(S.width!==Ce.image.width||S.height!==Ce.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(S)}}let Re=S.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(Se=!0);let ke=Xe.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(ke[O])?X=ke[O][j]:X=ke[O],Z=!0):S.samples>0&&je.useMultisampledRTT(S)===!1?X=Xe.get(S).__webglMultisampledFramebuffer:Array.isArray(ke)?X=ke[j]:X=ke,W.copy(S.viewport),le.copy(S.scissor),Pe=S.scissorTest}else W.copy(ze).multiplyScalar(Ee).floor(),le.copy(st).multiplyScalar(Ee).floor(),Pe=Mt;if(j!==0&&(X=L),Te.bindFramebuffer(H.FRAMEBUFFER,X)&&Te.drawBuffers(S,X),Te.viewport(W),Te.scissor(le),Te.setScissorTest(Pe),Z){let ye=Xe.get(S.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+O,ye.__webglTexture,j)}else if(Se){let ye=O;for(let Re=0;Re<S.textures.length;Re++){let ke=Xe.get(S.textures[Re]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Re,ke.__webglTexture,j,ye)}}else if(S!==null&&j!==0){let ye=Xe.get(S.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ye.__webglTexture,j)}V=-1};function Ni(S){let O=Xe.get(S);return(O.__readFormat!==S.format||O.__readType!==S.type)&&(O.__readFormat=S.format,O.__readType=S.type,O.__formatReadable=xt.textureFormatReadable(S.format),O.__typeReadable=xt.textureTypeReadable(S.type)),O}this.readRenderTargetPixels=function(S,O,j,X,Z,Se,Ne,ye=0){if(!(S&&S.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Xe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ne!==void 0&&(Re=Re[Ne],Array.isArray(Re)&&(Re=Re[0])),Re){Te.bindFramebuffer(H.FRAMEBUFFER,Re);try{let ke=S.textures[ye],Ce=ke.format,Ye=ke.type;S.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+ye);let Le=Ni(ke);if(Le.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Le.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=S.width-X&&j>=0&&j<=S.height-Z&&H.readPixels(O,j,X,Z,fe.convert(Ce),fe.convert(Ye),Se)}finally{let ke=ee!==null?Xe.get(ee).__webglFramebuffer:null;Te.bindFramebuffer(H.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(S,O,j,X,Z,Se,Ne,ye=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Xe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ne!==void 0&&(Re=Re[Ne],Array.isArray(Re)&&(Re=Re[0])),Re)if(O>=0&&O<=S.width-X&&j>=0&&j<=S.height-Z){Te.bindFramebuffer(H.FRAMEBUFFER,Re);let ke=S.textures[ye],Ce=ke.format,Ye=ke.type;S.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+ye);let Le=Ni(ke);if(Le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ht=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,ht),H.bufferData(H.PIXEL_PACK_BUFFER,Se.byteLength,H.STREAM_READ),H.readPixels(O,j,X,Z,fe.convert(Ce),fe.convert(Ye),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let Ht=ee!==null?Xe.get(ee).__webglFramebuffer:null;Te.bindFramebuffer(H.FRAMEBUFFER,Ht);let Lt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await jd(H,Lt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,ht),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Se),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(ht),H.deleteSync(Lt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,O=null,j=0){let X=Math.pow(2,-j),Z=Math.floor(S.image.width*X),Se=Math.floor(S.image.height*X),Ne=O!==null?O.x:0,ye=O!==null?O.y:0;je.setTexture2D(S,0),H.copyTexSubImage2D(H.TEXTURE_2D,j,0,0,Ne,ye,Z,Se),Te.unbindTexture()},this.copyTextureToTexture=function(S,O,j=null,X=null,Z=0,Se=0){let Ne,ye,Re,ke,Ce,Ye,Le,ht,Ht,Lt=S.isCompressedTexture?S.mipmaps[Se]:S.image;if(j!==null)Ne=j.max.x-j.min.x,ye=j.max.y-j.min.y,Re=j.isBox3?j.max.z-j.min.z:1,ke=j.min.x,Ce=j.min.y,Ye=j.isBox3?j.min.z:0;else{let mt=Math.pow(2,-Z);Ne=Math.floor(Lt.width*mt),ye=Math.floor(Lt.height*mt),S.isDataArrayTexture?Re=Lt.depth:S.isData3DTexture?Re=Math.floor(Lt.depth*mt):Re=1,ke=0,Ce=0,Ye=0}X!==null?(Le=X.x,ht=X.y,Ht=X.z):(Le=0,ht=0,Ht=0);let Rt=fe.convert(O.format),hn=fe.convert(O.type),Be;O.isData3DTexture?(je.setTexture3D(O,0),Be=H.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(je.setTexture2DArray(O,0),Be=H.TEXTURE_2D_ARRAY):(je.setTexture2D(O,0),Be=H.TEXTURE_2D),Te.activeTexture(H.TEXTURE0),Te.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,O.flipY),Te.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),Te.pixelStorei(H.UNPACK_ALIGNMENT,O.unpackAlignment);let xn=Te.getParameter(H.UNPACK_ROW_LENGTH),_t=Te.getParameter(H.UNPACK_IMAGE_HEIGHT),ts=Te.getParameter(H.UNPACK_SKIP_PIXELS),un=Te.getParameter(H.UNPACK_SKIP_ROWS),Ia=Te.getParameter(H.UNPACK_SKIP_IMAGES);Te.pixelStorei(H.UNPACK_ROW_LENGTH,Lt.width),Te.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Lt.height),Te.pixelStorei(H.UNPACK_SKIP_PIXELS,ke),Te.pixelStorei(H.UNPACK_SKIP_ROWS,Ce),Te.pixelStorei(H.UNPACK_SKIP_IMAGES,Ye);let Ui=S.isDataArrayTexture||S.isData3DTexture,ns=O.isDataArrayTexture||O.isData3DTexture;if(S.isDepthTexture){let mt=Xe.get(S),nn=Xe.get(O),Vn=Xe.get(mt.__renderTarget),Ot=Xe.get(nn.__renderTarget);Te.bindFramebuffer(H.READ_FRAMEBUFFER,Vn.__webglFramebuffer),Te.bindFramebuffer(H.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let Zt=0;Zt<Re;Zt++)Ui&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Xe.get(S).__webglTexture,Z,Ye+Zt),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Xe.get(O).__webglTexture,Se,Ht+Zt)),H.blitFramebuffer(ke,Ce,ke+Ne,Ce+ye,Le,ht,Le+Ne,ht+ye,H.DEPTH_BUFFER_BIT,H.NEAREST);Te.bindFramebuffer(H.READ_FRAMEBUFFER,null),Te.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(Z!==0||S.isRenderTargetTexture||Xe.has(S)){let mt=Xe.get(S),nn=Xe.get(O);Te.bindFramebuffer(H.READ_FRAMEBUFFER,E),Te.bindFramebuffer(H.DRAW_FRAMEBUFFER,k);for(let Vn=0;Vn<Re;Vn++)Ui?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,mt.__webglTexture,Z,Ye+Vn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,mt.__webglTexture,Z),ns?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,nn.__webglTexture,Se,Ht+Vn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,nn.__webglTexture,Se),Z!==0?H.blitFramebuffer(ke,Ce,ke+Ne,Ce+ye,Le,ht,Le+Ne,ht+ye,H.COLOR_BUFFER_BIT,H.NEAREST):ns?H.copyTexSubImage3D(Be,Se,Le,ht,Ht+Vn,ke,Ce,Ne,ye):H.copyTexSubImage2D(Be,Se,Le,ht,ke,Ce,Ne,ye);Te.bindFramebuffer(H.READ_FRAMEBUFFER,null),Te.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else ns?S.isDataTexture||S.isData3DTexture?H.texSubImage3D(Be,Se,Le,ht,Ht,Ne,ye,Re,Rt,hn,Lt.data):O.isCompressedArrayTexture?H.compressedTexSubImage3D(Be,Se,Le,ht,Ht,Ne,ye,Re,Rt,Lt.data):H.texSubImage3D(Be,Se,Le,ht,Ht,Ne,ye,Re,Rt,hn,Lt):S.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Se,Le,ht,Ne,ye,Rt,hn,Lt.data):S.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Se,Le,ht,Lt.width,Lt.height,Rt,Lt.data):H.texSubImage2D(H.TEXTURE_2D,Se,Le,ht,Ne,ye,Rt,hn,Lt);Te.pixelStorei(H.UNPACK_ROW_LENGTH,xn),Te.pixelStorei(H.UNPACK_IMAGE_HEIGHT,_t),Te.pixelStorei(H.UNPACK_SKIP_PIXELS,ts),Te.pixelStorei(H.UNPACK_SKIP_ROWS,un),Te.pixelStorei(H.UNPACK_SKIP_IMAGES,Ia),Se===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&H.generateMipmap(Be),Te.unbindTexture()},this.initRenderTarget=function(S){Xe.get(S).__webglFramebuffer===void 0&&je.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?je.setTextureCube(S,0):S.isData3DTexture?je.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?je.setTexture2DArray(S,0):je.setTexture2D(S,0),Te.unbindTexture()},this.resetState=function(){U=0,G=0,ee=null,Te.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var Vl=class extends ds{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new oi;e.deleteAttribute("uv");let t=new ln({side:cn}),i=new ln,s=new oa(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new At(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Xi(e,i,6),o=new Ft;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new At(e,lr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new At(e,lr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new At(e,lr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new At(e,lr(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let u=new At(e,lr(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let p=new At(e,lr(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function lr(n){return new na({color:0,emissive:16777215,emissiveIntensity:n})}var kf=[["#9b2226","#1d3557","#f1e6d0","#e0a526","#2b1a12","#2a7f7a"],["#1d3557","#a4161a","#f3ead7","#d9a441","#14110f","#6a994e"],["#7b2d26","#f1e6d0","#e9d8a6","#1d4e89","#2b1a12","#c97b84"],["#264653","#e76f51","#f4e9cd","#e9c46a","#1a1a1a","#2a9d8f"],["#5e1b3d","#efe3c8","#f2c14e","#2f5d8a","#22121a","#7c8c5a"],["#4a2c1d","#c8553d","#f0e2c0","#588157","#1b120c","#dda15e"],["#0f4c5c","#e36414","#fbf3e4","#fb8b24","#1a1a1a","#9a031e"]],oy=["#c62828","#f9c22e","#1e5aa8","#2e8b57","#f57c00","#f5efe0","#1b1b1b"];function Li(n,e=1024){let t=jn(n.seed^2654435769),i=e,s=Math.min(2048,Math.round(e*n.h/n.w)),r=document.createElement("canvas");r.width=i,r.height=s;let a=r.getContext("2d",{willReadFrequently:!0}),o=kf[t.int(kf.length)].slice();t.chance(.4)&&([o[0],o[1]]=[o[1],o[0]]);let[l,c,h,d,u,p]=o,f=i/100,y=f*11,g=(A,L,E,k=f*.5)=>{a.beginPath(),a.moveTo(A[0],A[1]);for(let U=2;U<A.length;U+=2)a.lineTo(A[U],A[U+1]);a.closePath(),L&&(a.fillStyle=L,a.fill()),E&&(a.strokeStyle=E,a.lineWidth=k,a.lineJoin="round",a.stroke())},m=(A,L,E,k,U)=>{a.fillStyle=U,a.fillRect(A,L,E,k)},v=(A,L,E,k,U,G)=>g([A,L-k,A+E,L,A,L+k,A-E,L],U,G),w=(A,L,E,k,U,G)=>{let ee=Math.max(2,Math.round(k/U));a.fillStyle=G;for(let V=-ee;V<=ee;V++){let q=E*(1-Math.abs(V)/ee);q>0&&a.fillRect(A-q,L+V*U-U/2,q*2,U+.5)}},b=(A,L,E,k,U)=>{let G=[];for(let ee=0;ee<16;ee++){let V=ee*Math.PI/8-Math.PI/2,q=ee%2?E*.55:E;G.push(A+Math.cos(V)*q,L+Math.sin(V)*q)}g(G,k,U,f*.35)},P=(A,L,E,k,U,G)=>{for(let ee=0;ee<8;ee++){let V=ee*Math.PI/4;a.fillStyle=k,a.beginPath(),a.ellipse(A+Math.cos(V)*E*.55,L+Math.sin(V)*E*.55,E*.45,E*.22,V,0,7),a.fill()}a.fillStyle=U,a.beginPath(),a.arc(A,L,E*.38,0,7),a.fill(),a.fillStyle=G,a.beginPath(),a.arc(A,L,E*.16,0,7),a.fill()},R=(A,L,E,k)=>{m(A,A,i-2*A,L,E),m(A,s-A-L,i-2*A,L,E),m(A,A,L,s-2*A,E),m(i-A-L,A,L,s-2*A,E),a.fillStyle=k;let U=L*.9;for(let G=A;G<i-A-U;G+=U)g([G,A+L,G+U/2,A+L*.15,G+U,A+L],k),g([G,s-A-L,G+U/2,s-A-L*.15,G+U,s-A-L],k);for(let G=A;G<s-A-U;G+=U)g([A+L,G,A+L*.15,G+U/2,A+L,G+U],k),g([i-A-L,G,i-A-L*.15,G+U/2,i-A-L,G+U],k)},_=(A,L,E,k,U,G)=>{m(A,A,i-2*A,L,E),m(A,s-A-L,i-2*A,L,E),m(A,A,L,s-2*A,E),m(i-A-L,A,L,s-2*A,E);let ee=L*1.25,V=Math.max(3,Math.floor((i-2*A)/ee)),q=Math.max(3,Math.floor((s-2*A)/ee)),W=(le,Pe,ne)=>ne%2?w(le,Pe,L*.26,L*.3,f*.7,U):P(le,Pe,L*.33,k,G,U);for(let le=0;le<V;le++){let Pe=A+(le+.5)*(i-2*A)/V;W(Pe,A+L/2,le),W(Pe,s-A-L/2,le)}for(let le=1;le<q-1;le++){let Pe=A+(le+.5)*(s-2*A)/q;W(A+L/2,Pe,le),W(i-A-L/2,Pe,le)}a.strokeStyle=k,a.lineWidth=f*.35,a.setLineDash([f*1.2,f*.8]),a.strokeRect(A+L*.5,A+L*.5,i-2*A-L,s-2*A-L),a.setLineDash([])},T=A=>(m(0,0,i,s,u),R(f*.8,f*2.2,d,u),_(f*3,y-f*5.5,A===c?l:c,h,d,p),R(y-f*2.5,f*2.2,h,u),y-f*.3),F=n.pattern;if(F==="bursh"){let A=["#d8b878","#cfae6c","#e2c58b"],L=["#9b2226","#1b1b1b","#2e6b3a","#c56a1b"];m(0,0,i,s,A[0]);let E=f*3.2,k=0;for(let U=0;U<s;U+=E,k++){let G=k%9===3||k%9===4?L[(k/9|0)%L.length]:null;for(let ee=0,V=0;ee<i;ee+=E,V++){let q=(V+k)%2===0;a.fillStyle=G||A[(V*7+k*3)%3],a.fillRect(ee,U,E,E),a.fillStyle=q?"rgba(255,240,200,.18)":"rgba(60,35,10,.22)",a.fillRect(ee,q?U:U+E*.45,E,q?E*.25:E*.55)}if(k%9===6)for(let ee=E;ee<i;ee+=E*4)w(ee,U+E/2,E*1.6,E*1.2,E*.4,L[k%L.length])}}else if(F==="stripes"){m(0,0,i,s,h);let A=0,L=0;for(;A<s;){let E=f*t.range(5,13),k=[l,c,d,p,h][L%5];if(m(0,A,i,E,k),E>f*8)for(let U=f*3;U<i;U+=f*6)L%2?v(U,A+E/2,f*1.6,E*.3,h):b(U,A+E/2,E*.28,d);m(0,A+E-f*.6,i,f*.6,u),A+=E,L++}R(0,f*2.4,u,d)}else if(F==="geo"){let A=oy,L=f*14;m(0,0,i,s,A[6]);for(let E=0,k=0;E<s;E+=L,k++)for(let U=0,G=0;U<i;U+=L,G++){let ee=A[(G*3+k*2)%5],V=A[(G*3+k*2+2)%5],q=f*.5,W=(G+2*k+t.int(2))%4;m(U+q,E+q,L-2*q,L-2*q,ee),W===0?g([U+q,E+q,U+L-q,E+q,U+q,E+L-q],V):W===1?g([U+L/2,E+q,U+L-q,E+L/2,U+L/2,E+L-q,U+q,E+L/2],V):W===2?(m(U+q,E+L/2,L-2*q,L/2-q,V),a.fillStyle=A[5],a.beginPath(),a.arc(U+L/2,E+L/2,L*.14,0,7),a.fill()):(g([U+L-q,E+q,U+L-q,E+L-q,U+q,E+L-q],V),m(U+L*.38,E+L*.38,L*.24,L*.24,A[5]))}R(0,f*3,A[6],A[1])}else if(F==="kilim"){let A=T(l);m(A,A,i-2*A,s-2*A,h);let L=3,E=(i-2*A)/L,k=Math.max(3,Math.round((s-2*A)/E)),U=(s-2*A)/k;for(let G=0;G<k;G++)for(let ee=0;ee<L;ee++){let V=A+(ee+.5)*E,q=A+(G+.5)*U,W=(ee+G)%2;w(V,q,E*.46,U*.46,f*1.1,W?l:c),w(V,q,E*.32,U*.32,f*1.1,d),w(V,q,E*.2,U*.2,f*1.1,W?c:l),b(V,q,Math.min(E,U)*.1,h,u);for(let le of[-1,1])m(V+le*E*.46-f,q-f*.6,f*2,f*1.2,u)}}else if(F==="prayer"){let A=T(l);m(A,A,i-2*A,s-2*A,c);let L=A+f*4,E=i-A-f*4,k=A+(s-2*A)*.18,U=s-A-f*4;a.fillStyle=l,a.beginPath(),a.moveTo(L,U),a.lineTo(L,k+(E-L)*.35);for(let V=0;V<=6;V++){let q=V/6,W=L+(E-L)*q*.5,le=k+(E-L)*.35*(1-Math.sin(q*Math.PI/2));a.lineTo(Math.round(W/(f*1.5))*f*1.5,Math.round(le/(f*1.5))*f*1.5)}for(let V=6;V>=0;V--){let q=V/6,W=E-(E-L)*q*.5,le=k+(E-L)*.35*(1-Math.sin(q*Math.PI/2));a.lineTo(Math.round(W/(f*1.5))*f*1.5,Math.round(le/(f*1.5))*f*1.5)}a.lineTo(E,U),a.closePath(),a.fill(),a.strokeStyle=d,a.lineWidth=f*1.2,a.stroke();let G=i/2,ee=k+(E-L)*.5;a.strokeStyle=d,a.lineWidth=f*.5,a.beginPath(),a.moveTo(G,k+f*4),a.lineTo(G,ee-f*4),a.stroke(),g([G-f*4,ee-f*3,G+f*4,ee-f*3,G+f*2.5,ee+f*4,G-f*2.5,ee+f*4],d,u),m(G-f*1.5,ee+f*4,f*3,f*1.5,h);for(let V of[L+f*4,E-f*4])m(V-f*1.2,k+(E-L)*.3,f*2.4,U-k-(E-L)*.3,h),m(V-f*2.2,U-f*2,f*4.4,f*2,d);for(let V=0;V<18;V++)P(t.range(L+f*9,E-f*9),t.range(ee+f*10,U-f*6),f*2.2,d,h,p)}else{let A=T(l);m(A,A,i-2*A,s-2*A,l);let L=A,E=A,k=i-2*A,U=s-2*A;if(F==="floral"){a.strokeStyle=d,a.lineWidth=f*.6;for(let W=0;W<14;W++){a.beginPath();let le=L+t()*k,Pe=E+t()*U;a.moveTo(le,Pe);for(let ne=0;ne<4;ne++){let pe=le+t.range(-1,1)*f*14,we=Pe+t.range(-1,1)*f*14;a.quadraticCurveTo(le+t.range(-1,1)*f*10,Pe+t.range(-1,1)*f*10,pe,we),le=pe,Pe=we}a.stroke()}for(let W=0;W<46;W++)P(L+f*4+t()*(k-f*8),E+f*4+t()*(U-f*8),f*t.range(1.6,3.2),[h,d,p][W%3],c,h)}else for(let W=E+f*5,le=0;W<E+U;W+=f*9,le++)for(let Pe=L+f*(le%2?9:4.5),ne=0;Pe<L+k;Pe+=f*9,ne++)(ne+le)%3?v(Pe,W,f*1.2,f*1.5,d):b(Pe,W,f*1.8,h,u);let G=i/2,ee=s/2,V=Math.min(k*.36,U*.26),q=(W,le,Pe)=>{let ne=[];for(let pe=0;pe<64;pe++){let we=pe/64*Math.PI*2,Ve=W*(1+.09*Math.cos(we*8));ne.push(G+Math.cos(we)*Ve*1.05,ee+Math.sin(we)*Ve*(U/k>1.2?1.25:1))}g(ne,le,Pe,f*.8)};for(let W of[-1,1])v(G,ee+W*V*1.5,V*.28,V*.34,h,u),b(G,ee+W*V*1.5,V*.12,d,u);q(V,c,d),q(V*.72,h,u),q(V*.46,l,d),b(G,ee,V*.3,d,u),P(G,ee,V*.15,c,h,l);for(let[W,le]of[[0,0],[1,0],[0,1],[1,1]]){let Pe=W?L+k:L,ne=le?E+U:E,pe=V*.7;a.save(),a.beginPath(),a.rect(L,E,k,U),a.clip(),a.fillStyle=c,a.beginPath(),a.arc(Pe,ne,pe,0,7),a.fill(),a.strokeStyle=d,a.lineWidth=f*.8,a.stroke(),a.fillStyle=h,a.beginPath(),a.arc(Pe,ne,pe*.6,0,7),a.fill(),a.restore()}}let D=a.getImageData(0,0,i,s),z=D.data;for(let A=0;A<z.length;A+=4){let L=(t()-.5)*10;z[A]+=L,z[A+1]+=L,z[A+2]+=L}return a.putImageData(D,0,0),r}var ly={500:["#2a9d8f","#e8f6f3"],1e3:["#c47a3d","#fbf0e3"],5e3:["#3d5a80","#e6eef7"],1e4:["#8e1b4a","#fbe9f1"]};function Wl(n,e=t=>String(t)){let t=document.createElement("canvas");t.width=220,t.height=104;let i=t.getContext("2d"),[s,r]=ly[n]||["#555","#eee"];i.fillStyle=r,i.fillRect(0,0,220,104),i.strokeStyle=s,i.lineWidth=5,i.strokeRect(5,5,210,94),i.lineWidth=1;for(let a=0;a<9;a++)i.beginPath(),i.arc(165,52,8+a*5,0,7),i.globalAlpha=.25,i.stroke();return i.globalAlpha=1,i.fillStyle=s,i.beginPath(),i.moveTo(165,26),i.lineTo(190,52),i.lineTo(165,78),i.lineTo(140,52),i.closePath(),i.fill(),i.fillStyle=r,i.beginPath(),i.moveTo(165,38),i.lineTo(179,52),i.lineTo(165,66),i.lineTo(151,52),i.closePath(),i.fill(),i.fillStyle=s,i.textAlign="left",i.textBaseline="middle",i.font="900 34px Cairo, sans-serif",i.fillText(e(n),16,44),i.font="700 13px Cairo, sans-serif",i.fillText("SDG",16,72),i.font="700 10px Cairo, sans-serif",i.textAlign="center",i.fillText("\u0639\u0645\u0644\u0629 \u0644\u0639\u0628\u0629 \u2022 GAME PROP",110,90),t}var wa=["\u{1F4A7}","\u{1F9F5}","\u2728","\u{1F54C}","\u{1F319}","\u{1FAA3}"];function cr(n,e=256,t="ar"){let i=document.createElement("canvas");i.width=e*2,i.height=e;let s=i.getContext("2d"),r=ss[n.palette%ss.length];s.fillStyle=r[0];let a=n.sign===1?e*.5:n.sign===2?0:e*.16;s.beginPath(),s.roundRect(4,4,e*2-8,e-8,a),s.fill(),s.strokeStyle=r[3],s.lineWidth=e*.035,s.stroke();let o=e*.36,l=e*.5,c=e*.26;s.fillStyle=r[2],s.beginPath(),s.moveTo(o,l-c*1.25),s.bezierCurveTo(o+c*1.3,l,o+c,l+c,o,l+c),s.bezierCurveTo(o-c,l+c,o-c*1.3,l,o,l-c*1.25),s.fill(),s.fillStyle=r[1],s.font=`${e*.26}px sans-serif`,s.textAlign="center",s.textBaseline="middle",s.fillText(wa[n.icon%wa.length],o,l+c*.15);let h=(t==="en"?n.nameEn||n.nameAr:n.nameAr||n.nameEn)||"";s.fillStyle=r[1];let d=e*.2;for(s.font=`900 ${d}px Cairo, sans-serif`;s.measureText(h).width>e*1.15&&d>10;)d-=2,s.font=`900 ${d}px Cairo, sans-serif`;return s.fillText(h,e*1.3,l),i}function lu(n){let t=jn(n==="shop"?5:n==="hall"?7:9),i=()=>{let f=document.createElement("canvas");return f.width=f.height=512,[f,f.getContext("2d",{willReadFrequently:!0})]},[s,r]=i(),[a,o]=i(),[l,c]=i();o.fillStyle="#fff",o.fillRect(0,0,512,512),c.fillStyle="#fff",c.fillRect(0,0,512,512);let h=n==="yard"||n==="hall"?2:4,d=512/h,u=n==="shop"?5:n==="hall"?2:7;for(let f=0;f<h;f++)for(let y=0;y<h;y++){let g=y*d,m=f*d,v=t.range(-10,10);if(n==="yard"){r.fillStyle=`rgb(${190+v},${170+v},${142+v})`,r.fillRect(g,m,d,d);for(let w=0;w<700;w++){let b=g+t()*d,P=m+t()*d,R=t.range(.8,3.2);r.fillStyle=t.pick(["#8c7a64","#d9cbb3","#6f5f4c","#b39b7b","#efe6d4"]),r.beginPath(),r.arc(b,P,R,0,7),r.fill()}c.fillStyle=`rgb(${215+v},0,0)`,c.fillRect(g,m,d,d)}else if(n==="shop"){let w=r.createLinearGradient(g,m,g+d,m+d);w.addColorStop(0,`rgb(${236+v/2},${238+v/2},${236+v/2})`),w.addColorStop(1,`rgb(${222+v/2},${226+v/2},${226+v/2})`),r.fillStyle=w,r.fillRect(g,m,d,d),c.fillStyle="#383838",c.fillRect(g,m,d,d)}else{let w=(y+f)%2===1;r.fillStyle=w?"#2c2430":"#e8dfcf",r.fillRect(g,m,d,d),r.strokeStyle=w?"rgba(200,170,120,.25)":"rgba(120,100,80,.28)";for(let b=0;b<7;b++){r.lineWidth=t.range(.6,2.2),r.beginPath();let P=g+t()*d,R=m;r.moveTo(P,R);for(let _=0;_<8;_++)P+=t.range(-d*.15,d*.2),R+=d/8,r.lineTo(P,R);r.stroke()}c.fillStyle="#262626",c.fillRect(g,m,d,d)}o.fillStyle="#000",o.fillRect(g,m,d,u),o.fillRect(g,m,u,d),r.fillStyle=n==="shop"?"#b9bec2":n==="hall"?"#b8954b":"#7d6a55",r.fillRect(g,m,d,u),r.fillRect(g,m,u,d),c.fillStyle="#e6e6e6",c.fillRect(g,m,d,u),c.fillRect(g,m,u,d)}let p=o.getImageData(0,0,512,512);for(let f=0;f<p.data.length;f+=4)if(p.data[f]>0){let y=t()*(n==="yard"?60:18);p.data[f]=p.data[f+1]=p.data[f+2]=255-y}o.putImageData(p,0,0);for(let f=0;f<3e3;f++)r.fillStyle=`rgba(${t.chance(.5)?0:255},${t.chance(.5)?0:255},${t.chance(.5)?0:255},${t.range(.01,.04)})`,r.fillRect(t.int(512),t.int(512),2,2);return{color:s,normal:cy(a,n==="yard"?2.5:1.6),rough:l}}function cy(n,e=2){let t=n.width,i=n.height,s=n.getContext("2d").getImageData(0,0,t,i).data,r=document.createElement("canvas");r.width=t,r.height=i;let a=r.getContext("2d"),o=a.createImageData(t,i),l=o.data,c=(h,d)=>s[((d+i)%i*t+(h+t)%t)*4]/255;for(let h=0;h<i;h++)for(let d=0;d<t;d++){let u=(c(d+1,h)-c(d-1,h))*e,p=(c(d,h+1)-c(d,h-1))*e,f=Math.hypot(u,p,1),y=(h*t+d)*4;l[y]=(-u/f*.5+.5)*255,l[y+1]=(-p/f*.5+.5)*255,l[y+2]=(1/f*.5+.5)*255,l[y+3]=255}return a.putImageData(o,0,0),r}function Xl(n="#e6d3b0",e=3){let t=document.createElement("canvas");t.width=t.height=256;let i=t.getContext("2d"),s=jn(e);i.fillStyle=n,i.fillRect(0,0,256,256);for(let r=0;r<260;r++)i.fillStyle=`rgba(${s.chance(.5)?255:90},${s.chance(.5)?240:70},${s.chance(.5)?220:50},${s.range(.02,.07)})`,i.beginPath(),i.ellipse(s()*256,s()*256,s.range(6,40),s.range(3,14),s()*3,0,7),i.fill();for(let r=0;r<2e3;r++)i.fillStyle=`rgba(0,0,0,${s.range(.02,.06)})`,i.fillRect(s()*256,s()*256,1,1);return t}function zf(){let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.45,"rgba(255,255,255,.85)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),n}function Gf(){let n=document.createElement("canvas");n.width=64,n.height=256;let e=n.getContext("2d"),t=jn(21);e.fillStyle="rgba(190,225,255,.55)",e.fillRect(0,0,64,256);for(let i=0;i<70;i++){let s=t()*64;e.fillStyle=`rgba(255,255,255,${t.range(.3,.9)})`,e.fillRect(s,t()*256,t.range(1,3),t.range(12,60))}return n}var hy=`
attribute float aLayer; varying vec2 vUv; varying float vLayer; varying vec3 vWorld;
uniform float uPile;
void main(){ vUv = uv; vLayer = aLayer; vec3 p = position; p.y += aLayer * uPile;
  vec4 w = modelMatrix * vec4(p,1.0); vWorld = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,uy=`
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
}`,dy=`
attribute float aSize; attribute float aAlpha; attribute vec3 aColor; varying float vA; varying vec3 vC; uniform float uScale;
void main(){ vA = aAlpha; vC = aColor; vec4 mv = modelViewMatrix * vec4(position,1.0);
  gl_PointSize = aSize * uScale / max(0.05, -mv.z); gl_Position = projectionMatrix * mv; }`,fy=`
uniform sampler2D tSprite; varying float vA; varying vec3 vC;
void main(){ vec4 t = texture2D(tSprite, gl_PointCoord); float a = t.a * vA; if (a < 0.01) discard; gl_FragColor = vec4(vC, a);
  #include <colorspace_fragment>
}`;function Hf(n){let e=new zl({canvas:n,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1});e.toneMapping=ua,e.toneMappingExposure=1,e.shadowMap.enabled=!0,e.shadowMap.type=gs;let t=new ds,i=new ar(e);t.environment=i.fromScene(new Vl,.04).texture;let s=new sn(42,1,.05,80),r=new sa(13625087,9071173,.9);t.add(r);let a=new ca(16773336,2.4);a.castShadow=!0,a.shadow.mapSize.set(1024,1024),Object.assign(a.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:.5,far:30}),a.shadow.bias=-8e-4,a.shadow.normalBias=.02,t.add(a),t.add(a.target);let o=new aa(16769712,0,14,.55,.65,1.2);o.position.set(0,5,1.5),t.add(o),t.add(o.target);let l={renderer:e,scene:t,camera:s,quality:1,view:"work",envKind:null,rug:null,time:0,sunDir:new B(.4,.8,.3),sunCol:new We(1,.95,.85),amb:new We(.45,.47,.5),sky:new We(.55,.7,.95),hud:{top:120,bottom:210}},c=new rn;t.add(c);let h=new rn;t.add(h);let d=new rn;t.add(d);let u=($,Y=.85,re=0,he={})=>new ln({color:$,roughness:Y,metalness:re,...he}),p=($,Y,re=0,he=0,xe=0,ge=!0)=>{let Ue=new At($,Y);return Ue.position.set(re,he,xe),Ue.castShadow=ge,Ue.receiveShadow=!0,Ue},f=($,Y,re,he,xe,ge,Ue)=>p(new oi($,Y,re),he,xe,ge,Ue),y=($,Y,re,he,xe,ge,Ue,$e=20)=>p(new li($,Y,re,$e),he,xe,ge,Ue),g=($,Y=1,re=!0)=>{let he=new ai($);return he.wrapS=he.wrapT=Vs,he.repeat.set(Y,Y),re&&(he.colorSpace=Wt),he.anisotropy=8,he},m={};function v($){if(!m[$]){let re=lu($),he=$==="yard"?9:$==="hall"?8:12;m[$]={map:g(re.color,he),normalMap:g(re.normal,he,!1),roughnessMap:g(re.rough,he,!1)}}let Y=m[$];return new ln({...Y,roughness:1,metalness:0,normalScale:new Oe(.8,.8),envMapIntensity:$==="yard"?.25:1})}function w($,Y,re,he,xe,ge,Ue,$e=.06){let _e={seed:$,w:re,h:he,pattern:Y,material:"wool"},Je=new $n(re,he,12,1),De=Je.attributes.position;for(let ft=0;ft<De.count;ft++){let En=De.getX(ft)/re+.5;De.setZ(ft,Math.sin(En*Math.PI)*$e)}Je.computeVertexNormals();let ct=p(Je,new ln({map:g(Li(_e,256)),roughness:.95,side:Nn}),xe,ge,Ue);return ct.material.map.repeat.set(1,1),ct}function b($){if(l.envKind===$)return;l.envKind=$,c.traverse(re=>{re.geometry&&re.geometry.dispose()}),c.clear();let Y=p(new $n(30,30),v($),0,0,0,!1);if(Y.rotation.x=-Math.PI/2,c.add(Y),$==="yard"){let re=new ln({map:g(Xl("#dcc39a",3),3),roughness:.95}),he=u(2074272,.45,.4);c.add(f(14,2.6,.25,re,0,1.3,-5.2),f(.25,2.6,12,re,-6.2,1.3,0),f(.25,2.6,12,re,6.2,1.3,0)),c.add(f(14.1,.12,.32,u(12096618),0,2.66,-5.2),f(14,.25,.27,u(11043932),0,.125,-5.18));let xe=f(1.9,2.2,.06,he,3.4,1.1,-5.05);c.add(xe);for(let Ue=0;Ue<9;Ue++)c.add(f(.025,2.1,.03,u(1011562,.4,.5),2.55+Ue*.21,1.1,-5));c.add(f(1.2,1,.06,u(7049134,.15,.2),-3.2,1.6,-5.05),f(1.3,.08,.1,u(8018490),-3.2,1.05,-5)),c.add(y(.38,.38,1,u(3108784,.35,.1),-5.3,.5,-4.2),y(.4,.4,.04,u(2051968,.3),-5.3,1.02,-4.2)),c.add(y(.16,.22,2.2,u(7031339,.95),5,1.1,-3.8,9));let ge=u(5209402,.9,0,{flatShading:!0});for(let[Ue,$e,_e,Je]of[[5,2.7,-3.8,1.2],[4.4,2.3,-3.3,.8],[5.6,2.4,-4.2,.9],[4.8,3.2,-4.3,.7]])c.add(p(new jr(Je,1),ge,Ue,$e,_e));for(let Ue of[-5.2,-4.5])c.add(p(new Qr(.3,18,14),u(11887946,.92),Ue,.42,-4.5),y(.2,.26,.12,u(5913130),Ue,.06,-4.5));c.add(y(.012,.012,9,u(5592405,.5,.6),0,2.2,-4.6,6).rotateZ(Math.PI/2)),c.add(w(101,"kilim",1,1.25,-1.6,1.58,-4.6),w(102,"medallion",1.1,1.3,.1,1.55,-4.6),w(103,"bursh",.9,1.1,1.75,1.65,-4.6))}else if($==="shop"){let re=lu("shop"),he=new ln({map:g(re.color,4),normalMap:g(re.normal,4,!1),roughness:.25}),xe=new ln({map:g(Xl("#f1efe8",5),3),roughness:.9});c.add(f(14,3.2,.2,xe,0,1.6,-4.6),f(.2,3.2,12,xe,-5.6,1.6,0),f(.2,3.2,12,xe,5.6,1.6,0)),c.add(f(14,1.2,.22,he,0,.6,-4.58),f(.22,1.2,12,he,-5.58,.6,0),f(.22,1.2,12,he,5.58,.6,0)),c.add(f(14,.06,.24,u(1844306,.5),0,1.22,-4.57)),c.add(f(2.6,.9,.7,u(8018490,.55),-3.6,.45,-3.9),f(2.7,.06,.8,u(12876349,.35),-3.6,.93,-3.9)),c.add(f(2.4,.05,.6,u(9080726,.4,.8),2.85,1.2,-4.2),f(2.4,.05,.6,u(9080726,.4,.8),2.85,.4,-4.2));for(let ge=0;ge<5;ge++){let Ue=p(new li(.14,.14,1.6,24),new ln({map:g(Li({seed:200+ge,w:1.4,h:2,pattern:["medallion","kilim","geo","floral","stripes"][ge]},128)),roughness:.95}),1.95+ge*.45,.58,-4.15);Ue.rotation.z=Math.PI/2,Ue.rotation.y=Math.PI/2,c.add(Ue)}c.add(y(.12,.12,.012,u(10134445,.3,.9),0,.006,-2.2,24)),c.add(y(.3,.26,.42,u(3108784,.4),4.6,.21,-3.6),y(.32,.32,.02,u(2051968,.4),4.6,.42,-3.6))}else{let re=new ln({map:g(Xl("#3a2c38",7),4),roughness:.85}),he=u(13214283,.25,1);c.add(f(16,5,.3,re,0,2.5,-5),f(.3,5,14,re,-6.5,2.5,0),f(.3,5,14,re,6.5,2.5,0)),c.add(f(16,.08,.32,he,0,.9,-4.98),f(16,.08,.32,he,0,4.2,-4.98));for(let xe of[-4.2,4.2])c.add(y(.18,.22,4.2,u(15260868,.35),xe,2.1,-4.4,24),f(.55,.14,.55,he,xe,4.25,-4.4),f(.55,.14,.55,he,xe,.07,-4.4));for(let[xe,ge,Ue]of[[-2.1,301,"medallion"],[0,302,"prayer"],[2.1,303,"kilim"]])c.add(w(ge,Ue,1.3,1.9,xe,2.45,-4.78,.02));c.add(y(1.9,2,.16,u(3813183,.18,.1),0,.08,0,48),p(new ps(1.95,.03,10,72),he,0,.17,0).rotateX(Math.PI/2))}}let P=null,R=$=>.004+$.mat.pile*.011;function _($,Y){if(h.traverse(Ce=>{Ce.geometry&&Ce.geometry.dispose(),Ce.material&&Ce.material.dispose&&Ce.material.dispose()}),h.clear(),P)for(let Ce of P.tex)Ce.dispose();if(l.rug=$,ee(),!$)return;let{w:re,h:he}=$.spec,xe=$.mat.pile,ge=l.quality===0?1:xe>1?l.quality===2?22:13:xe>.3?l.quality===2?12:8:4,Ue=[],$e=[],_e=[],Je=[];for(let Ce=0;Ce<ge;Ce++){let Ye=ge===1?0:Ce/(ge-1),Le=Ce*4;Ue.push(-re/2,0,-he/2,re/2,0,-he/2,re/2,0,he/2,-re/2,0,he/2),$e.push(0,0,1,0,1,1,0,1),_e.push(Ye,Ye,Ye,Ye),Je.push(Le,Le+2,Le+1,Le,Le+3,Le+2)}let De=new on;De.setAttribute("position",new yt(Ue,3)),De.setAttribute("uv",new yt($e,2)),De.setAttribute("aLayer",new yt(_e,1)),De.setIndex(Je);let ct=()=>{let Ce=new fs(new Uint8Array($.n*4),$.W,$.H,Un);return Ce.magFilter=Ce.minFilter=an,Ce.needsUpdate=!0,Ce};P={tex:[ct(),ct(),ct(),ct()]};let ft=P.tex[3].image.data;for(let Ce=0;Ce<$.n;Ce++){let Ye=$.stainType[Ce]?gr[pi[$.stainType[Ce]-1]].color:[.4,.3,.2];ft[Ce*4]=Ye[0]*255,ft[Ce*4+1]=Ye[1]*255,ft[Ce*4+2]=Ye[2]*255,ft[Ce*4+3]=255}let En=new ai(Y);En.colorSpace=Wt,En.anisotropy=8,En.flipY=!1;let An=(Ce,Ye)=>Y.getContext("2d").getImageData(Ce,Ye,1,1).data,Ni=An(Y.width>>1,Y.height>>3),S=An(2,Y.height>>1),O=$.spec.material,j=new Ln({vertexShader:hy,fragmentShader:uy,uniforms:{tPattern:{value:En},tA:{value:P.tex[0]},tB:{value:P.tex[1]},tC:{value:P.tex[2]},tD:{value:P.tex[3]},uSize:{value:new Oe(re,he)},uDensity:{value:xe>1?230:420},uPile:{value:R($)},uTime:{value:0},uOverlay:{value:0},uFade:{value:0},uShells:{value:ge},uWeave:{value:O==="handwoven"?360:O==="shag"?140:260},uSheen:{value:O==="wool"||O==="handwoven"?.55:O==="polyester"?.35:O==="polypropylene"?.28:.12},uFlat:{value:xe<.3?1:0},uSun:{value:l.sunDir},uSunCol:{value:l.sunCol},uAmb:{value:l.amb},uSky:{value:l.sky},uToolA:{value:new Et(0,-99,1,0)},uToolB:{value:new Et(.1,.1,0,0)},uToolC:{value:new Et(.02,0,0,0)},uDye:{value:new We().setRGB(Ni[0]/255,Ni[1]/255,Ni[2]/255,Wt)}}}),X=new At(De,j);X.position.y=.022,X.frustumCulled=!1,h.add(X);let Z=new We().setRGB(S[0]/255,S[1]/255,S[2]/255,Wt);h.add(f(re+.006,.022,he+.006,u(Z.clone().multiplyScalar(.55),1),0,.011,0));for(let Ce of[-1,1]){let Ye=y(.011,.011,he,u(Z,.95),Ce*(re/2+.002),.02,0,8);Ye.rotation.x=Math.PI/2,h.add(Ye)}let Se=Math.floor(re/.012),Ne=new Xi(new li(.0022,.0022,1,4),u(15656658,1),Se*2),ye=new Ft,Re=T($.spec.seed),ke=0;for(let Ce of[-1,1])for(let Ye=0;Ye<Se;Ye++){let Le=.05+Re()*.025;ye.position.set(-re/2+(Ye+.5)*re/Se+(Re()-.5)*.004,.004,Ce*(he/2+Le/2)),ye.rotation.set(Math.PI/2,0,(Re()-.5)*.25),ye.scale.set(1,Le,1),ye.updateMatrix(),Ne.setMatrixAt(ke++,ye.matrix)}Ne.castShadow=!0,Ne.receiveShadow=!0,h.add(Ne),l.rugMat=j,h.rotation.y=0,h.position.set(0,l.envKind==="hall"?.17:0,0),F(),me()}function T($){let Y=$>>>0;return()=>{Y=Y+1831565813>>>0;let re=Y;return re=Math.imul(re^re>>>15,re|1),re^=re+Math.imul(re^re>>>7,re|61),((re^re>>>14)>>>0)/4294967296}}function F(){let $=l.rug;if(!$)return;let[Y,re,he]=P.tex.map(xe=>xe.image.data);for(let xe=0,ge=0;xe<$.n;xe++,ge+=4)Y[ge]=$.dust[xe]*255,Y[ge+1]=$.soil[xe]*255,Y[ge+2]=$.stain[xe]*255,Y[ge+3]=$.wet[xe]*170,re[ge]=$.foam[xe]*255,re[ge+1]=$.soap[xe]*255,re[ge+2]=$.bleed[xe]*255,re[ge+3]=$.stress[xe]*255,he[ge]=$.napX[xe]*127+128,he[ge+1]=$.napY[xe]*127+128,he[ge+2]=$.slurry[xe]*255,he[ge+3]=255;P.tex[0].needsUpdate=P.tex[1].needsUpdate=P.tex[2].needsUpdate=!0,l.rugMat.uniforms.uFade.value=$.fade||0}function D($,Y,re=0,he=0){let xe=h.position.y;if(!l.rug||l.view==="show")return{y:xe,cov:0,top:xe};let{w:ge,h:Ue}=l.rug.spec,$e=Math.max(re,he,.005),_e=Math.max(0,Math.min($+$e,ge/2)-Math.max($-$e,-ge/2))/(2*$e),Je=Math.max(0,Math.min(Y+$e,Ue/2)-Math.max(Y-$e,-Ue/2))/(2*$e),De=_e*Je,ct=xe+.022+R(l.rug);return{y:De>.12?ct:xe,cov:De,top:ct}}let z=256,A=document.createElement("canvas");A.width=A.height=z;let L=A.getContext("2d"),E=new ai(A);E.colorSpace=Wt;let k=6,U=new At(new $n(k,k),new ln({map:E,transparent:!0,roughness:.04,metalness:0,depthWrite:!1,envMapIntensity:1.6,polygonOffset:!0,polygonOffsetFactor:-2}));U.rotation.x=-Math.PI/2,U.position.y=.003,U.receiveShadow=!0,U.renderOrder=1,t.add(U);let G=!1;function ee(){L.clearRect(0,0,z,z),E.needsUpdate=!0,U.visible=l.envKind!=="hall"}function V($,Y,re,he=0){let xe=($/k+.5)*z,ge=(Y/k+.5)*z,Ue=Math.min(28,4+Math.sqrt(re)*40),$e=L.createRadialGradient(xe,ge,0,xe,ge,Ue),_e=he>.05?`${Math.round(92-he*30)},${Math.round(66-he*22)},${Math.round(40-he*12)}`:"60,62,68";$e.addColorStop(0,`rgba(${_e},0.32)`),$e.addColorStop(.7,`rgba(${_e},0.18)`),$e.addColorStop(1,`rgba(${_e},0)`),L.fillStyle=$e,L.beginPath(),L.ellipse(xe,ge,Ue*(.8+Math.random()*.5),Ue*(.8+Math.random()*.5),Math.random()*3,0,7),L.fill(),G=!0}let q={},W={metal:u(12963027,.25,1),chrome:u(15265007,.12,1),dark:u(2764082,.55,.1),rubber:u(1381653,.8),wood:u(10117682,.6),woodL:u(13210970,.55),straw:u(13214300,.95),bristle:u(2829099,.9),bristleW:u(15327695,.9),blue:u(1857208,.35,.05),red:u(13121325,.35),yellow:u(15774761,.35),green:u(3050298,.55),white:u(16054008,.3),clear:new ta({color:12576511,roughness:.05,transmission:.6,thickness:.02,transparent:!0,opacity:.6})},le=(...$)=>{let Y=new rn;return Y.add(...$),Y.visible=!1,d.add(Y),Y},Pe=($,Y,re=.06,he=0,xe=.013,ge=W.metal)=>{let Ue=y(xe,xe,$,ge,0,re+Math.cos(Y)*$/2,he+Math.sin(Y)*$/2,10);return Ue.rotation.x=Y,Ue},ne=($,Y,re=.06,he=0)=>new B(0,re+Math.cos(Y)*$,he+Math.sin(Y)*$),pe=($,Y,re,he,xe,ge,Ue=.005)=>{let $e=new Xi(new li(Ue*.8,Ue,xe,5),ge,$*Y),_e=new Ft,Je=0;for(let De=0;De<$;De++)for(let ct=0;ct<Y;ct++)_e.position.set(-re/2+(De+.5)*re/$,xe/2,-he/2+(ct+.5)*he/Y),_e.rotation.set((ct/(Y-1||1)-.5)*.25,0,(De/($-1)-.5)*.2),_e.updateMatrix(),$e.setMatrixAt(Je++,_e.matrix);return $e.castShadow=!0,$e},we=($,Y,re)=>{q[$]={g:Y,id:$,hw:.1,hd:.05,round:.01,shadow:.72,mode:"contact",sink:.6,orient:"blade",...re}};{we("beater",le(pe(18,3,.32,.05,.075,W.straw,.0075),f(.34,.035,.06,W.wood,0,.09,0),f(.36,.012,.064,W.red,0,.073,0),Pe(1.15,.9,.1,0,.012,W.woodL)),{hw:.17,hd:.035}),we("vacuum",le(f(.3,.035,.075,W.dark,0,.0175,0),f(.3,.006,.02,W.rubber,0,.003,-.03),y(.025,.03,.06,W.dark,0,.05,.02,12),Pe(.95,.75,.07,.025,.017,W.chrome)),{hw:.15,hd:.04,cable:ne(.95,.75,.07,.025),cableR:.018,cableMat:u(7238520,.6)});let $=new rn;$.add(y(.07,.078,.17,W.blue,0,0,0,20),y(.032,.05,.05,W.blue,0,.105,0,14),p(new ps(.045,.01,8,16,Math.PI),W.blue,0,.03,.075).rotateY(Math.PI/2).rotateZ(-Math.PI/2)),$.position.set(0,.37,-.075),$.rotation.x=2.3,we("bucket",le($),{mode:"held",hw:.07,hd:.07,round:.07,shadow:.4,orient:"fixed",nozzle:new B(0,.3,0),stream:[.014,.05]});let Y=new rn;Y.add(y(.012,.018,.09,u(13214283,.3,1),0,0,0,12),y(.02,.02,.05,W.green,0,.06,0,12)),Y.position.set(0,.3,.06),Y.rotation.x=-.45,we("hose",le(Y),{mode:"held",hw:.05,hd:.05,round:.05,shadow:.35,orient:"fixed",nozzle:new B(0,.26,.04),stream:[.005,.06],cable:new B(0,.34,.08),cableR:.011,cableMat:W.green});let re=new rn;re.add(y(.007,.007,.5,W.metal,0,.25,0,8),f(.04,.12,.06,W.yellow,0,.53,.03),f(.035,.08,.03,W.dark,0,.47,.07),y(.01,.01,.03,W.dark,0,.005,0,8)),re.position.set(0,.17,.02),re.rotation.x=.55,we("washer",le(re),{mode:"held",hw:.04,hd:.04,round:.04,shadow:.35,orient:"fixed",nozzle:new B(0,.17,.02),stream:[.003,.09],cable:new B(0,.6,.35),cableR:.008,cableMat:W.dark});let he=new rn,xe=y(.045,.05,.17,u(15922423,.25),0,0,0,18);xe.scale.z=.62,he.add(xe,y(.046,.051,.07,u(2792847,.4),0,-.02,0,18).translateY(0),y(.018,.022,.04,W.dark,0,.105,0,10),f(.03,.035,.07,W.red,0,.14,-.02),f(.015,.05,.015,W.red,0,.1,-.045)),he.children[1].scale.z=.63,he.position.set(0,.36,.14),he.rotation.x=-.5,we("chem",le(he),{mode:"held",hw:.05,hd:.035,round:.03,shadow:.4,orient:"fixed",nozzle:new B(0,.46,.03),mist:!0});let ge=(Je,De)=>le(pe(10,4,.19,.07,.035,Je,.0055),f(.2,.022,.08,De,0,.046,0),f(.12,.028,.035,De,0,.07,0),f(.02,.03,.035,De,-.05,.06,0),f(.02,.03,.035,De,.05,.06,0));we("brush",ge(W.bristle,W.wood),{hw:.1,hd:.042,orient:"along",sink:.75,shadow:.8}),we("softbrush",ge(W.bristleW,W.woodL),{hw:.1,hd:.042,orient:"along",sink:.85,shadow:.8});let Ue=new rn;Ue.add(y(.232,.232,.014,W.bristle,0,.02,0,32),pe(12,12,.4,.4,.016,u(3815994,.9),.008));for(let Je=0;Je<8;Je++){let De=Je/8*Math.PI*2;Ue.add(f(.07,.006,.012,u(13685976,.4,.6),Math.cos(De)*.15,.03,Math.sin(De)*.15).rotateY(-De))}let $e=le(Ue,y(.25,.25,.045,W.metal,0,.052,0,36),p(new ps(.25,.012,8,40),W.rubber,0,.035,0).rotateX(Math.PI/2),y(.13,.15,.17,W.blue,0,.16,0,24),y(.1,.13,.05,u(12107462,.3,.8),0,.27,0,24),y(.045,.045,.05,W.rubber,-.19,.045,.2,16).rotateZ(Math.PI/2),y(.045,.045,.05,W.rubber,.19,.045,.2,16).rotateZ(Math.PI/2),Pe(1.05,.6,.27,.05,.018,W.metal),y(.016,.016,.46,W.dark,0,0,0,10)),_e=ne(1.05,.6,.27,.05);$e.children[$e.children.length-1].position.copy(_e),$e.children[$e.children.length-1].rotation.z=Math.PI/2,we("rotary",$e,{hw:.24,hd:.24,round:.24,orient:"fixed",sink:.55,spinner:Ue,cable:_e.clone(),cableR:.007,cableMat:u(1118481,.5)}),we("squeegee",le(f(.42,.035,.01,W.rubber,0,.0175,0),f(.43,.02,.03,W.metal,0,.045,0),y(.02,.02,.04,W.dark,0,.07,.01,10),Pe(1.2,.95,.075,.015,.012,W.yellow)),{hw:.21,hd:.012,sink:.5}),we("wetvac",le(f(.3,.03,.07,W.dark,0,.015,0),f(.26,.022,.04,W.clear,0,.04,0),f(.3,.006,.012,W.rubber,0,.003,-.03),Pe(.95,.75,.05,.025,.017,W.chrome)),{hw:.15,hd:.04,cable:ne(.95,.75,.05,.025),cableR:.02,cableMat:u(8028037,.5)}),we("comb",le(pe(26,1,.42,.01,.055,W.metal,.0028),f(.44,.02,.03,W.woodL,0,.064,0),Pe(1.15,.9,.074,0,.012,W.woodL)),{hw:.21,hd:.012,sink:.7})}let Ve=g(Gf(),1);Ve.repeat.set(1,2);let Ee=new At(new li(1,1,1,14,1,!0),new Ai({map:Ve,transparent:!0,opacity:.78,depthWrite:!1,color:15135999})),Ke=new At(new Zr(1,1,20,1,!0),new Ai({color:15924223,transparent:!0,opacity:.22,depthWrite:!1,side:Nn})),Dt=document.createElement("canvas");Dt.width=Dt.height=64;{let $=Dt.getContext("2d"),Y=$.createRadialGradient(32,32,4,32,32,32);Y.addColorStop(0,"rgba(0,0,0,.7)"),Y.addColorStop(1,"rgba(0,0,0,0)"),$.fillStyle=Y,$.fillRect(0,0,64,64)}let ze=new At(new $n(1,1),new Ai({map:new ai(Dt),transparent:!0,depthWrite:!1,opacity:.5}));ze.rotation.x=-Math.PI/2,ze.renderOrder=2;let st=null,Mt="";d.add(Ee,Ke,ze),Ee.visible=Ke.visible=ze.visible=!1;let lt=new B(0,1,0),Xt=new B,zt=new B;function Qt($,Y,re,he){let xe=Xt.subVectors(Y,re),ge=xe.length();$.position.copy(re).addScaledVector(xe,.5),$.quaternion.setFromUnitVectors(lt,xe.normalize()),$.scale.set(he,ge,he)}{let $=Ee.geometry.attributes.position;for(let Y=0;Y<$.count;Y++)$.getY(Y)>0&&($.setX(Y,$.getX(Y)*.25),$.setZ(Y,$.getZ(Y)*.25));$.needsUpdate=!0}function Nt($,Y){let re=`${Y.x.toFixed(3)},${Y.y.toFixed(3)},${Y.z.toFixed(3)}`;if(st&&re===Mt&&st.userData.id===$.id){st.visible=!0;return}Mt=re,st&&(d.remove(st),st.geometry.dispose());let he=l.rug?l.rug.spec.h:2,xe=Y.x*.5+.35,ge=he/2+1.6,Ue=(ft,En)=>D(ft,En).y+$.cableR+.002,$e=Y.x+(xe-Y.x)*.2,_e=Y.z+.35,Je=Y.x+(xe-Y.x)*.6,De=Y.z+.85,ct=new Js([Y.clone(),new B(Y.x,Math.max(Ue(Y.x,Y.z+.12)+.05,Y.y*.45),Y.z+.14),new B($e,Ue($e,_e),_e),new B(Je,Ue(Je,De),De),new B(xe,Ue(xe,ge),ge)],!1,"centripetal");st=p(new ea(ct,36,$.cableR,7),$.cableMat),st.userData.id=$.id,d.add(st)}let $t=null,It=0,en=0;function vn($,Y,re,he,xe=0,ge=0,Ue=0,$e=.6){let _e=$?q[$]:null;for(let j in q)q[j].g.visible=q[j]===_e;Ee.visible=Ke.visible=!1,st&&(st.visible=!1);let Je=l.rugMat&&l.rugMat.uniforms;if(!_e){$t=null,ze.visible=!1,Je&&Je.uToolA.value.set(0,-99,1,0);return}let De=_e.g,ct=$t!==_e;$t=_e;let ft=Math.hypot(xe,ge),En=(j,X)=>{let Z=j-It;for(;Z>Math.PI;)Z-=2*Math.PI;for(;Z<-Math.PI;)Z+=2*Math.PI;It+=Z*(ct?1:X)};if(_e.orient==="along"){if(ft>.002){let j=Math.atan2(-ge,xe),X=j-It;for(;X>Math.PI;)X-=2*Math.PI;for(;X<-Math.PI;)X+=2*Math.PI;Math.abs(X)>Math.PI/2&&(j+=Math.PI),En(j,.22)}}else{let j=(l.rug?l.rug.spec.h/2:1)+.9,X=Y*.35;En(Math.atan2(X-Y,j-re)*(_e.mode==="held"?.5:1),.3)}let An=D(Y,re,_e.hw,_e.hd),Ni=l.rug?R(l.rug):0,S=An.y;_e.mode==="contact"?S+=he?-(_e.sink*Ni*(.45+$e*.55))*(An.cov>.12?1:0):.012:S+=he?0:.05,ct?De.position.set(Y,S,re):(De.position.x+=(Y-De.position.x)*.6,De.position.z+=(re-De.position.z)*.6,De.position.y=S),en+=((he?Math.min(1,ft*30):0)-en)*.2,De.rotation.order="YXZ",De.rotation.set(_e.orient==="blade"?-en*.06:0,It,_e.orient==="along"?Math.sin(l.time*18)*en*.05:0),_e.spinner&&(_e.spinner.rotation.y+=Ue,he&&(De.position.x+=(Math.random()-.5)*.003,De.position.z+=(Math.random()-.5)*.003));let O=_e.mode==="held"?_e.nozzle.y+(he?0:.05):Math.max(0,De.position.y-An.top)+.03;if(Je&&(Je.uToolA.value.set(De.position.x,De.position.z,Math.cos(It),Math.sin(It)),Je.uToolB.value.set(_e.hw,_e.hd,O,_e.mode==="contact"&&he&&An.cov>.12?.45+$e*.55:0),Je.uToolC.value.set(_e.round,An.cov>.05?_e.shadow:0,0,0)),ze.visible=An.cov<.9,ze.material.opacity=.5*(1-An.cov)*(_e.mode==="held"?.6:1),ze.position.set(De.position.x,h.position.y+.004,De.position.z),ze.scale.set(_e.hw*2.6+.05,_e.hd*2.6+.05,1),ze.rotation.z=It,De.updateMatrixWorld(!0),_e.mode==="held"&&he){let j=De.localToWorld(zt.copy(_e.nozzle)),X=new B(Y,An.y+.004,re);_e.stream&&(Ee.visible=!0,Qt(Ee,j,X,_e.stream[1]),Ve.offset.y=-l.time*3),_e.mist&&(Ke.visible=!0,Qt(Ke,j,X,.16))}_e.cable&&Nt(_e,De.localToWorld(new B().copy(_e.cable)))}let Tt=420,H=new Float32Array(Tt*3),tn=new Float32Array(Tt*3),gt=new Float32Array(Tt*3),xt=new Float32Array(Tt),Te=new Float32Array(Tt),Bt=new Float32Array(Tt),Xe=new Float32Array(Tt),je=new Float32Array(Tt),I=new Float32Array(Tt),M=new Float32Array(Tt),K=new Float32Array(Tt),ce=new Float32Array(Tt),ae=new on;ae.setAttribute("position",new mn(H,3)),ae.setAttribute("aColor",new mn(tn,3)),ae.setAttribute("aSize",new mn(Bt,1)),ae.setAttribute("aAlpha",new mn(I,1));let ve=new Ln({vertexShader:dy,fragmentShader:fy,transparent:!0,depthWrite:!1,uniforms:{tSprite:{value:new ai(zf())},uScale:{value:400}}}),be=new Xr(ae,ve);be.frustumCulled=!1,t.add(be);let se=0;for(let $=0;$<Tt;$++)H[$*3+1]=-5;let te=Math.random;function de($,Y,re,he,xe,ge,Ue,$e,_e,Je,De,ct){let ft=se=(se+1)%Tt;H[ft*3]=$,H[ft*3+1]=Y,H[ft*3+2]=re,gt[ft*3]=he,gt[ft*3+1]=xe,gt[ft*3+2]=ge,xt[ft]=Te[ft]=Ue,Xe[ft]=$e,je[ft]=_e,M[ft]=Je,K[ft]=ct,ce[ft]=Y-.02,tn[ft*3]=De[0],tn[ft*3+1]=De[1],tn[ft*3+2]=De[2]}function N($,Y,re,he=3){let xe=D($,Y),ge=xe.y+.01;for(let Ue=0;Ue<he;Ue++){let $e=te()*Math.PI*2,_e=Math.cos($e),Je=Math.sin($e);if(re==="water"){let De=.3+te()*.7;de($+_e*.03,ge,Y+Je*.03,_e*De,.5+te()*.9,Je*De,.35+te()*.3,.012,.008,.85,[.78,.9,1],-5)}else if(re==="chem")de($+_e*te()*.15,ge+.12+te()*.1,Y+Je*te()*.15,_e*.05,-.25,Je*.05,.45,.009,.006,.5,[.85,1,.92],-.5);else if(re==="dust")de($+_e*.08,ge,Y+Je*.08,_e*.12+(te()-.5)*.1,.12+te()*.15,Je*.12,1.1+te()*.7,.04,.13,.32,[.8,.72,.6],.06);else if(re==="drip"){let De=.2+te()*.3;de($,.01,Y,_e*De,.3+te()*.4,Je*De,.4,.01,.007,.8,[.55,.42,.3],-5)}else if($t&&$t.id==="rotary"){let ct=$t.g.position.x+_e*.25,ft=$t.g.position.z+Je*.25;de(ct,ge+.02,ft,-Je*1.1+_e*.4,.35+te()*.5,_e*1.1+Je*.4,.5+te()*.3,.022+te()*.018,.012,.95,[.96,.97,1],-3.5)}else de($+(te()-.5)*.15,ge,Y+(te()-.5)*.15,0,.08,0,.6,.012,.03,.8,[.97,.98,1],0)}}function oe($){for(let Y=0;Y<Tt;Y++){if(xt[Y]<=0){I[Y]=0;continue}xt[Y]-=$,gt[Y*3+1]+=K[Y]*$,H[Y*3]+=gt[Y*3]*$,H[Y*3+1]+=gt[Y*3+1]*$,H[Y*3+2]+=gt[Y*3+2]*$;let re=1-xt[Y]/Te[Y];Bt[Y]=Xe[Y]+(je[Y]-Xe[Y])*re,I[Y]=M[Y]*(1-re*re),(xt[Y]<=0||H[Y*3+1]<ce[Y])&&(xt[Y]=0,I[Y]=0,H[Y*3+1]=-5)}for(let Y of["position","aColor","aSize","aAlpha"])ae.attributes[Y].needsUpdate=!0}function ie(){let $=n.clientWidth||innerWidth,Y=n.clientHeight||innerHeight,re=Math.min(devicePixelRatio||1,l.quality===0?1:l.quality===1?1.5:2);e.setPixelRatio(re),e.setSize($,Y,!1),s.aspect=$/Y,s.updateProjectionMatrix(),ve.uniforms.uScale.value=Y*re/(2*Math.tan(sr.degToRad(s.fov)/2)),me()}function me(){let $=l.rug,Y=$?$.spec.w:2,re=$?$.spec.h:3,he=n.clientHeight||innerHeight,xe=Math.max(.35,1-(l.hud.top+l.hud.bottom)/he),ge=sr.degToRad(s.fov),Ue=2*Math.atan(Math.tan(ge/2)*s.aspect);if(l.view==="top"){let De=Math.max(re*1.12/(2*Math.tan(ge/2)),Y*1.12/(2*Math.tan(Ue/2)));s.position.set(0,De,.001),s.up.set(0,0,-1),s.lookAt(0,0,0),Me(De);return}if(s.up.set(0,1,0),l.view==="show"){s.position.set(0,2.6,4.6),s.lookAt(0,.3,0);return}let $e=1,_e=Math.max(re*Math.sin($e)*1.1/(2*Math.tan(ge/2)*xe),Y*1.18/(2*Math.tan(Ue/2))),Je=(l.hud.bottom-l.hud.top)/he*_e*Math.tan(ge/2)*1;s.position.set(0,_e*Math.sin($e),_e*Math.cos($e)+Je),s.lookAt(0,0,Je),Me(_e)}function fe($){l.view=$,me()}function Me($){if(!l.rugMat||!l.rug)return;let Y=e.domElement.height/(2*$*Math.tan(sr.degToRad(s.fov)/2));l.rugMat.uniforms.uDensity.value=Math.max(60,Math.min(l.rug.mat.pile>1?230:420,Y/2.4))}function Ge($,Y,re){let he=($-6)/12,xe=Math.max(0,Math.sin(Math.PI*Math.min(1,Math.max(0,he)))),ge=$<5.5||$>18.5,Ue=Math.max(.12,xe),$e=(he-.5)*2.2;l.sunDir.set(Math.sin($e)*.8,Ue*1.1,.45).normalize();let _e=1-xe;l.sunCol.setRGB(1,.93-_e*.25,.8-_e*.4).multiplyScalar(ge?.12:(Y==="clear"?1.05:.55)*(.5+xe*.6));let Je=Y==="dust"?new We(.85,.66,.42):Y==="rain"?new We(.5,.55,.62):new We(.55,.75,.98),De=l.envKind==="hall"?new We(.05,.04,.06):ge?new We(.04,.06,.14):Je.clone().lerp(new We(.98,.62,.35),_e*.7);if(t.background=De,t.fog=Y==="dust"&&l.envKind==="yard"?new Gr(De,3,16):null,l.sky.copy(re?new We(.75,.75,.72):De),l.envKind==="hall")l.amb.setRGB(.3,.27,.25),l.sunCol.setRGB(1.1,.95,.75),l.sunDir.set(0,1,.25).normalize(),o.intensity=60,r.intensity=.25,a.intensity=.2,t.environmentIntensity=.45;else{o.intensity=ge||re?25:0;let ct=ge?.3:re?.62:.42+xe*.12;l.amb.setRGB(ct,ct*(ge?1.02:1),ct*(ge?1.25:1.05)),re&&!ge&&l.sunCol.multiplyScalar(.55),r.intensity=ge?.35:.95,a.intensity=ge?.25:(Y==="clear"?2.5:1.2)*(re?.5:1)*(.4+xe*.7),t.environmentIntensity=ge?.15:re?.55:.35}a.color.copy(l.sunCol).multiplyScalar(1/Math.max(.2,Math.max(l.sunCol.r,l.sunCol.g,l.sunCol.b))),a.position.copy(l.sunDir).multiplyScalar(9)}let nt=new ha,ue=new Pn(new B(0,1,0),-.03),He=new B,tt=new Oe;function Ae($,Y){let re=n.getBoundingClientRect();return tt.set(($-re.left)/re.width*2-1,-((Y-re.top)/re.height)*2+1),nt.setFromCamera(tt,s),!nt.ray.intersectPlane(ue,He)||!l.rug?null:{x:He.x,z:He.z,mx:He.x+l.rug.spec.w/2,my:He.z+l.rug.spec.h/2}}let pt=0;function Gt($=.016){l.time+=$,l.rugMat&&(l.rugMat.uniforms.uTime.value=l.time),l.view==="show"&&(h.rotation.y+=$*.25),pt-=$,G&&pt<=0&&(E.needsUpdate=!0,G=!1,pt=.15),oe($),e.render(t,s)}function Kn($=256){let Y=l.view,re=d.visible,he=l.rugMat.uniforms.uOverlay.value,xe=e.getSize(new Oe),ge=e.getPixelRatio(),Ue=s.aspect,$e=$,_e=Math.round($*l.rug.spec.h/l.rug.spec.w),Je=l.rugMat.uniforms.uToolA.value.clone();d.visible=!1,be.visible=!1,U.visible=!1,l.rugMat.uniforms.uOverlay.value=0,l.rugMat.uniforms.uToolA.value.set(0,-99,1,0),e.setPixelRatio(1),e.setSize($e,_e,!1),s.aspect=$e/_e,s.updateProjectionMatrix();let De=l.rug.spec.h*1.02/(2*Math.tan(sr.degToRad(s.fov)/2));s.position.set(0,De,.001),s.up.set(0,0,-1),s.lookAt(0,0,0),e.render(t,s);let ct="";try{ct=n.toDataURL("image/webp",.8),ct.startsWith("data:image/webp")||(ct=n.toDataURL("image/jpeg",.8))}catch{}return d.visible=re,be.visible=!0,U.visible=l.envKind!=="hall",l.rugMat.uniforms.uOverlay.value=he,l.rugMat.uniforms.uToolA.value.copy(Je),e.setPixelRatio(ge),e.setSize(xe.x,xe.y,!1),s.aspect=Ue,s.updateProjectionMatrix(),l.view=Y,me(),ct}let Tn=null;function mr($){if(Tn&&(t.remove(Tn),Tn.material.map.dispose(),Tn.material.dispose(),Tn.geometry.dispose(),Tn=null),!$||!l.rug)return;let Y=new ai($);Y.colorSpace=Wt;let re=Math.min(.7,l.rug.spec.w*.42);Tn=new At(new $n(re,re/2),new Ai({map:Y,transparent:!0,opacity:.92,toneMapped:!1})),Tn.rotation.x=-Math.PI/2,Tn.position.set(l.rug.spec.w/2-re/2-.03,.09,l.rug.spec.h/2-re/4-.03),t.add(Tn)}let rc=$=>{l.rugMat&&(l.rugMat.uniforms.uOverlay.value=$)},Pa=$=>{l.quality=$,e.shadowMap.enabled=$>0,a.shadow.mapSize.set($===2?2048:1024,$===2?2048:1024),a.shadow.map&&(a.shadow.map.dispose(),a.shadow.map=null),ie()};return b("yard"),Ge(10,"clear",!1),Object.assign(l,{setEnv:b,setRug:_,updateMasks:F,setTool:vn,emit:N,addPuddle:V,surfaceAt:D,resize:ie,fit:me,setView:fe,setLight:Ge,pick:Ae,render:Gt,snapshot:Kn,setOverlay:rc,setQuality:Pa,setMark:mr,rugGroup:h,tools:q})}var Vf={ok:["\u062D\u0633\u0646\u0627\u064B","\u062A\u0645\u0627\u0645","OK"],cancel:["\u0625\u0644\u063A\u0627\u0621","\u062E\u0644\u0651\u064A\u0647\u0627","Cancel"],back:["\u0631\u062C\u0648\u0639","\u0627\u0631\u062C\u0639","Back"],continue:["\u0645\u062A\u0627\u0628\u0639\u0629","\u0648\u0627\u0635\u0644","Continue"],save:["\u062D\u0641\u0638","\u0627\u062D\u0641\u0638","Save"],accept:["\u0642\u0628\u0648\u0644","\u0645\u0648\u0627\u0641\u0642","Accept"],decline:["\u0631\u0641\u0636","\u0645\u0627 \u062F\u0627\u064A\u0631","Decline"],"unit.l":["\u0644\u062A\u0631",null,"L"],"unit.ml":["\u0645\u0644",null,"ml"],"unit.m":["\u0645",null,"m"],"unit.cm":["\u0633\u0645",null,"cm"],"unit.min":["\u062F\u0642\u064A\u0642\u0629",null,"min"],"days.one":["\u064A\u0648\u0645 \u0648\u0627\u062D\u062F",null,"{n} day"],"days.two":["\u064A\u0648\u0645\u0627\u0646","\u064A\u0648\u0645\u064A\u0646","{n} days"],"days.few":["{n} \u0623\u064A\u0627\u0645",null,"{n} days"],"days.many":["{n} \u064A\u0648\u0645\u0627\u064B","{n} \u064A\u0648\u0645","{n} days"],"stains.one":["\u0628\u0642\u0639\u0629 \u0648\u0627\u062D\u062F\u0629",null,"{n} stain"],"stains.two":["\u0628\u0642\u0639\u062A\u0627\u0646","\u0628\u0642\u0639\u062A\u064A\u0646","{n} stains"],"stains.few":["{n} \u0628\u0642\u0639",null,"{n} stains"],"stains.many":["{n} \u0628\u0642\u0639\u0629",null,"{n} stains"],"rugs.one":["\u0633\u062C\u0627\u062F\u0629 \u0648\u0627\u062D\u062F\u0629",null,"{n} rug"],"rugs.two":["\u0633\u062C\u0627\u062F\u062A\u0627\u0646","\u0633\u062C\u0627\u062F\u062A\u064A\u0646","{n} rugs"],"rugs.few":["{n} \u0633\u062C\u0627\u062F\u0627\u062A",null,"{n} rugs"],"rugs.many":["{n} \u0633\u062C\u0627\u062F\u0629",null,"{n} rugs"],"menu.start":["\u0627\u0628\u062F\u0623 \u0627\u0644\u0644\u0639\u0628","\u064A\u0644\u0627 \u0646\u0628\u062F\u0623","Start"],"menu.continue":["\u0645\u062A\u0627\u0628\u0639\u0629","\u0648\u0627\u0635\u0644","Continue"],"menu.new":["\u0644\u0639\u0628\u0629 \u062C\u062F\u064A\u062F\u0629","\u0644\u0639\u0628\u0629 \u062C\u062F\u064A\u062F\u0629","New game"],"menu.newq":["\u0628\u062F\u0621 \u0644\u0639\u0628\u0629 \u062C\u062F\u064A\u062F\u0629\u061F",null,"Start a new game?"],"menu.newwarn":["\u0633\u064A\u064F\u0633\u062A\u0628\u062F\u0644 \u0645\u0644\u0641 \u0627\u0644\u062D\u0641\u0638 \u0627\u0644\u062D\u0627\u0644\u064A. \u0635\u0627\u0644\u0629 \u0627\u0644\u0639\u0631\u0636 \u062A\u0628\u0642\u0649 \u0643\u0645\u0627 \u0647\u064A.",null,"This replaces the current save. Your showroom is kept."],"menu.showroom":["\u0635\u0627\u0644\u0629 \u0627\u0644\u0639\u0631\u0636","\u0635\u0627\u0644\u0629 \u0644\u064E\u0645\u0652\u0639\u0629","Showroom"],"menu.settings":["\u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A",null,"Settings"],"menu.note":["\u0627\u0644\u0623\u0633\u0639\u0627\u0631 \u0642\u064A\u0645 \u0644\u0639\u0628 \u062E\u064A\u0627\u0644\u064A\u0629 \u0628\u0627\u0644\u062C\u0646\u064A\u0647 \u0627\u0644\u0633\u0648\u062F\u0627\u0646\u064A\u060C \u0648\u0627\u0644\u0623\u0648\u0631\u0627\u0642 \u0627\u0644\u0646\u0642\u062F\u064A\u0629 \u0645\u062C\u0633\u0651\u0645\u0627\u062A \u0644\u0639\u0628\u0629.",null,"Prices are fictional game values in SDG; banknotes are game props."],"intro.title":["\u0645\u0646 \u0627\u0644\u062D\u0648\u0634 \u0625\u0644\u0649 \u0627\u0644\u0625\u0645\u0628\u0631\u0627\u0637\u0648\u0631\u064A\u0629",null,"From a courtyard to an empire"],"npc.tayeb":["\u0639\u0645 \u0627\u0644\u0637\u064A\u0628 \u2014 \u0627\u0644\u0623\u0633\u0637\u0649",null,"Uncle Eltayeb \u2014 the master"],"intro.tayeb":["\u064A\u0627 \u0628\u0646\u064A\u060C \u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u062A\u064F\u0641\u0647\u0645 \u0642\u0628\u0644 \u0623\u0646 \u062A\u064F\u063A\u0633\u0644. \u0627\u0646\u0641\u0636 \u063A\u0628\u0627\u0631\u0647\u0627 \u0648\u0647\u064A \u062C\u0627\u0641\u0629\u060C \u062B\u0645 \u0628\u0644\u0651\u0644\u0647\u0627\u060C \u062B\u0645 \u0627\u0644\u0635\u0627\u0628\u0648\u0646 \u0648\u0627\u0644\u0641\u0631\u0643\u060C \u062B\u0645 \u0627\u0634\u0637\u0641 \u0648\u0627\u0633\u062D\u0628 \u0627\u0644\u0645\u0627\u0621.","\u064A\u0627 \u0648\u0644\u062F\u064A\u060C \u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u0628\u062A\u062A\u0641\u0647\u0645 \u0642\u0628\u0644 \u0645\u0627 \u062A\u062A\u063A\u0633\u0644. \u0627\u0646\u0641\u0636 \u063A\u0628\u0627\u0631\u0647\u0627 \u0648\u0647\u064A \u0646\u0627\u0634\u0641\u0629\u060C \u0628\u0639\u062F\u064A\u0646 \u0628\u0644\u0651\u0647\u0627\u060C \u0628\u0639\u062F\u064A\u0646 \u0627\u0644\u0635\u0627\u0628\u0648\u0646 \u0648\u0627\u0644\u0641\u0631\u0643\u060C \u0648\u0628\u0639\u062F\u0647\u0627 \u0627\u0634\u0637\u0641 \u0648\u0627\u0633\u062D\u0628 \u0627\u0644\u0645\u0648\u064A\u0629.","Son, you read a rug before you wash it. Beat the dust out dry, then wet it, soap and scrub, then rinse and pull the water out."],"intro.body":["\u062A\u0628\u062F\u0623 \u0628\u0639\u064F\u062F\u0651\u0629 \u064A\u062F\u0648\u064A\u0629 \u0648\u0632\u064A\u0627\u0631\u0627\u062A \u0645\u0646\u0632\u0644\u064A\u0629. \u0627\u0642\u0628\u0644 \u0627\u0644\u0637\u0644\u0628\u0627\u062A\u060C \u0627\u0641\u062D\u0635 \u0627\u0644\u0633\u062C\u0627\u062F\u0629\u060C \u0627\u062A\u0641\u0642 \u0639\u0644\u0649 \u0627\u0644\u0633\u0639\u0631\u060C \u0648\u0627\u063A\u0633\u0644 \u0628\u0625\u062A\u0642\u0627\u0646. \u0627\u062F\u0651\u062E\u0631 \u0644\u0627\u0633\u062A\u0626\u062C\u0627\u0631 \u0645\u062D\u0644\u060C \u062B\u0645 \u0627\u0634\u062A\u0631\u0650 \u0627\u0644\u0645\u0639\u062F\u0627\u062A \u0648\u0627\u0628\u0646\u0650 \u0635\u0627\u0644\u0629 \u0639\u0631\u0636\u0643.",null,"You start with a hand kit and home visits. Take bookings, inspect the rug, agree a price and clean with care. Save up to rent a shop, then buy machines and build your showroom."],"intro.go":["\u0647\u064A\u0627 \u0628\u0646\u0627","\u064A\u0644\u0627","Let's go"],"set.ui":["\u0644\u063A\u0629 \u0627\u0644\u0648\u0627\u062C\u0647\u0629",null,"Interface language"],"set.dlg":["\u0644\u063A\u0629 \u0627\u0644\u062D\u0648\u0627\u0631",null,"Dialogue language"],"set.sub":["\u062A\u0631\u062C\u0645\u0629 \u0633\u0641\u0644\u064A\u0629 \u0644\u0644\u062D\u0648\u0627\u0631",null,"Dialogue subtitles"],"set.digits":["\u0627\u0644\u0623\u0631\u0642\u0627\u0645",null,"Digits"],"set.sound":["\u0627\u0644\u0635\u0648\u062A",null,"Sound"],"set.quality":["\u062C\u0648\u062F\u0629 \u0627\u0644\u0631\u0633\u0648\u0645",null,"Graphics quality"],"set.on":["\u0645\u0641\u0639\u0651\u0644",null,"On"],"set.off":["\u0628\u062F\u0648\u0646",null,"Off"],"set.privacy":["\u0633\u064A\u0627\u0633\u0629 \u0627\u0644\u062E\u0635\u0648\u0635\u064A\u0629",null,"Privacy policy"],"set.q0":["\u062E\u0641\u064A\u0641\u0629",null,"Low"],"set.q1":["\u0645\u062A\u0648\u0633\u0637\u0629",null,"Medium"],"set.q2":["\u0639\u0627\u0644\u064A\u0629",null,"High"],"set.sample":["\u0645\u062B\u0627\u0644 \u0639\u0644\u0649 \u0627\u0644\u062D\u0648\u0627\u0631:",null,"Dialogue sample:"],"hub.day":["\u0627\u0644\u064A\u0648\u0645",null,"Day"],"hub.endday":["\u0625\u0646\u0647\u0627\u0621 \u0627\u0644\u064A\u0648\u0645","\u0646\u0642\u0641\u0644 \u0627\u0644\u064A\u0648\u0645","End the day"],"hub.endq":["\u062A\u064F\u062F\u0641\u0639 \u0627\u0644\u0623\u062C\u0648\u0631 \u0648\u064A\u0628\u062F\u0623 \u064A\u0648\u0645 \u062C\u062F\u064A\u062F \u0628\u0637\u0644\u0628\u0627\u062A \u062C\u062F\u064A\u062F\u0629.",null,"Wages are paid and a new day starts with new bookings."],"hub.sleep":["\u0625\u0644\u0649 \u0627\u0644\u063A\u062F","\u0644\u064A \u0628\u0643\u0631\u0629","Next day"],"hub.sp":["{n} \u0646\u0642\u0637\u0629 \u0645\u0647\u0627\u0631\u0629",null,"{n} skill point(s)"],"tab.orders":["\u0627\u0644\u0637\u0644\u0628\u0627\u062A",null,"Bookings"],"tab.shop":["\u0627\u0644\u0645\u062A\u062C\u0631","\u0627\u0644\u062F\u0643\u0627\u0646","Store"],"tab.market":["\u0633\u0648\u0642 \u0627\u0644\u0633\u062C\u0627\u062F",null,"Rug market"],"tab.business":["\u0627\u0644\u0645\u062D\u0644",null,"Business"],"orders.title":["\u0637\u0644\u0628\u0627\u062A \u0627\u0644\u064A\u0648\u0645",null,"Today's bookings"],"orders.none":["\u0644\u0627 \u062A\u0648\u062C\u062F \u0637\u0644\u0628\u0627\u062A \u0627\u0644\u0622\u0646. \u0623\u0646\u0647\u0650 \u0627\u0644\u064A\u0648\u0645 \u0644\u062A\u0635\u0644 \u0637\u0644\u0628\u0627\u062A \u062C\u062F\u064A\u062F\u0629.",null,"No bookings right now. End the day for new ones."],"orders.offer":["\u0627\u0644\u0633\u0639\u0631 \u0627\u0644\u0645\u0639\u062A\u0627\u062F",null,"Usual price"],"orders.offers":["\u0645\u0634\u062A\u0631\u0648\u0646 \u0641\u064A \u0627\u0644\u0645\u062D\u0644",null,"Buyers in the shop"],"job.rush":["\u0645\u0633\u062A\u0639\u062C\u0644",null,"Rush"],"job.size":["\u0627\u0644\u0645\u0642\u0627\u0633",null,"Size"],"job.material":["\u0627\u0644\u062E\u0627\u0645\u0629",null,"Fibre"],"job.stains":["\u0627\u0644\u0628\u0642\u0639",null,"Stains"],"job.nostains":["\u0644\u0627 \u0628\u0642\u0639 \u0638\u0627\u0647\u0631\u0629",null,"None visible"],"job.dye":["\u062B\u0628\u0627\u062A \u0627\u0644\u0644\u0648\u0646",null,"Colourfastness"],"job.stable":["\u062B\u0627\u0628\u062A",null,"Stable"],"job.unstable":["\u063A\u064A\u0631 \u062B\u0627\u0628\u062A!",null,"Unstable!"],"job.unstablewarn":["\u0627\u0644\u0635\u0628\u063A\u0629 \u063A\u064A\u0631 \u062B\u0627\u0628\u062A\u0629: \u0645\u0627\u0621 \u0628\u0627\u0631\u062F \u0641\u0642\u0637\u060C \u0645\u0646\u0638\u0641 \u0645\u062A\u0639\u0627\u062F\u0644\u060C \u0648\u0634\u0637\u0641 \u0648\u0633\u062D\u0628 \u0633\u0631\u064A\u0639\u0627\u0646.",null,"Unstable dye: cold water only, neutral detergent, rinse and extract quickly."],"job.deadline":["\u0645\u0647\u0644\u0629 \u0627\u0644\u062A\u0633\u0644\u064A\u0645",null,"Deadline"],"job.hours":["{n} \u0633\u0627\u0639\u0629",null,"{n} h"],"job.travel":["\u0627\u0644\u0645\u0634\u0648\u0627\u0631",null,"Travel"],"job.test":["\u0627\u062E\u062A\u0628\u0627\u0631 \u062B\u0628\u0627\u062A \u0627\u0644\u0644\u0648\u0646 (\u0631\u0628\u0639 \u0633\u0627\u0639\u0629)",null,"Spot-test the dye (15 min)"],"job.quote":["\u0639\u0631\u0636 \u0627\u0644\u0633\u0639\u0631",null,"Your quote"],"job.fair":["\u0627\u0644\u0645\u0639\u062A\u0627\u062F: {n}",null,"Usual: {n}"],"job.budget":["\u0623\u0642\u0635\u0649 \u0645\u064A\u0632\u0627\u0646\u064A\u0629 \u0644\u0644\u0632\u0628\u0648\u0646: {n}",null,"Customer's ceiling: {n}"],"job.offer":["\u0627\u0639\u0631\u0636 \u0627\u0644\u0633\u0639\u0631",null,"Make offer"],"job.toolate":["\u0627\u0644\u0648\u0642\u062A \u062A\u0623\u062E\u0631\u060C \u0623\u0646\u0647\u0650 \u0627\u0644\u064A\u0648\u0645 \u0648\u0627\u0628\u062F\u0623 \u063A\u062F\u0627\u064B.",null,"It is too late today. End the day and start tomorrow."],"job.takecounter":["\u0627\u0642\u0628\u0644 {n}",null,"Take {n}"],"job.firm":["\u0623\u0635\u0631\u0651 \u0639\u0644\u0649 {n}",null,"Hold at {n}"],"hud.cleanliness":["\u0646\u0633\u0628\u0629 \u0627\u0644\u0646\u0638\u0627\u0641\u0629","\u0627\u0644\u0646\u0636\u0627\u0641\u0629","Cleanliness"],"hud.time":["\u0627\u0644\u0648\u0642\u062A",null,"Time"],"hud.water":["\u0627\u0633\u062A\u0647\u0644\u0627\u0643 \u0627\u0644\u0645\u0627\u0621","\u0627\u0644\u0645\u0648\u064A\u0629","Water"],"hud.help":["\u062E\u0637\u0648\u0627\u062A \u0627\u0644\u063A\u0633\u064A\u0644",null,"Washing steps"],"hud.dirtview":["\u062E\u0631\u064A\u0637\u0629 \u0627\u0644\u0623\u0648\u0633\u0627\u062E",null,"Dirt map"],"hud.wetview":["\u062E\u0631\u064A\u0637\u0629 \u0627\u0644\u0631\u0637\u0648\u0628\u0629",null,"Moisture map"],"hud.soapview":["\u0628\u0642\u0627\u064A\u0627 \u0627\u0644\u0645\u0646\u0638\u0641",null,"Detergent residue"],"hud.camera":["\u0627\u0644\u0643\u0627\u0645\u064A\u0631\u0627",null,"Camera"],"hud.coach":["\u0646\u0635\u0627\u0626\u062D \u0627\u0644\u0623\u0633\u0637\u0649",null,"Master tips"],"opt.pressure":["\u0627\u0644\u0636\u063A\u0637",null,"Pressure"],"opt.light":["\u062E\u0641\u064A\u0641",null,"Light"],"opt.medium":["\u0645\u062A\u0648\u0633\u0637",null,"Medium"],"opt.hard":["\u0642\u0648\u064A",null,"Hard"],"opt.speed":["\u0627\u0644\u0633\u0631\u0639\u0629",null,"Speed"],"opt.slow":["\u0647\u0627\u062F\u0626\u0629",null,"Low"],"opt.fast":["\u0639\u0627\u0644\u064A\u0629",null,"High"],"opt.heat":["\u062D\u0631\u0627\u0631\u0629 \u0627\u0644\u0645\u062D\u0631\u0643",null,"Motor heat"],"opt.temp":["\u062D\u0631\u0627\u0631\u0629 \u0627\u0644\u0645\u0627\u0621","\u062D\u0631\u0627\u0631\u0629 \u0627\u0644\u0645\u0648\u064A\u0629","Water"],"opt.cold":["\u0628\u0627\u0631\u062F",null,"Cold"],"opt.warm":["\u062F\u0627\u0641\u0626",null,"Warm"],"opt.hot":["\u062D\u0627\u0631",null,"Hot"],"hint.squeegee":["\u0627\u062F\u0641\u0639 \u0627\u0644\u0645\u0633\u0651\u0627\u062D\u0629 \u0641\u064A \u062E\u0637\u0648\u0637 \u0645\u062A\u0648\u0627\u0632\u064A\u0629 \u062D\u062A\u0649 \u062A\u062E\u0631\u062C \u0627\u0644\u0645\u0627\u0621 \u0627\u0644\u0645\u062A\u0633\u062E \u0645\u0646 \u062D\u0627\u0641\u0629 \u0627\u0644\u0633\u062C\u0627\u062F\u0629.","\u0627\u062F\u0641\u0631 \u0627\u0644\u0645\u0633\u0651\u0627\u062D\u0629 \u0644\u062D\u062F\u064A \u0645\u0627 \u0627\u0644\u0645\u0648\u064A\u0629 \u0627\u0644\u0648\u0633\u062E\u0627\u0646\u0629 \u062A\u0637\u0644\u0639 \u0628\u0631\u0651\u0647 \u0627\u0644\u0633\u062C\u0627\u062F\u0629.","Push the squeegee in parallel lines until the dirty water runs off the edge."],"hint.dry":["\u0627\u0633\u062D\u0628 \u0639\u0644\u0649 \u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u0648\u0647\u064A \u062C\u0627\u0641\u0629 \u0644\u0625\u062E\u0631\u0627\u062C \u0627\u0644\u063A\u0628\u0627\u0631.",null,"Drag over the dry rug to lift loose dust."],"hint.groom":["\u0645\u0634\u0651\u0637 \u0627\u0644\u0648\u0628\u0631 \u0643\u0644\u0647 \u0641\u064A \u0627\u062A\u062C\u0627\u0647 \u0648\u0627\u062D\u062F \u0644\u0644\u0651\u0645\u0633\u0629 \u0627\u0644\u0623\u062E\u064A\u0631\u0629.",null,"Comb the whole pile one way for the finish."],"tool.locked":["{name}: \u062A\u064F\u0634\u062A\u0631\u0649 \u0645\u0646 \u0627\u0644\u0645\u062A\u062C\u0631.",null,"{name}: buy it in the store."],"slot.dry":["\u0646\u0641\u0636",null,"Dust"],"slot.spray":["\u0645\u0627\u0621","\u0645\u0648\u064A\u0629","Water"],"slot.chem":["\u0645\u0646\u0638\u0641",null,"Detergent"],"slot.brush":["\u0641\u0631\u0634\u0627\u0629",null,"Brush"],"slot.rotary":["\u0627\u0644\u0645\u0627\u0643\u064A\u0646\u0629","\u0627\u0644\u0645\u0643\u0646\u0629","Rotary"],"slot.extract":["\u0633\u062D\u0628",null,"Extract"],"slot.groom":["\u062A\u0645\u0634\u064A\u0637",null,"Groom"],"tool.beater":["\u0645\u0646\u0641\u0636\u0629",null,"Beater"],"tool.vacuum":["\u0645\u0643\u0646\u0633\u0629",null,"Vacuum"],"tool.bucket":["\u062C\u0631\u062F\u0644",null,"Bucket"],"tool.hose":["\u062E\u0631\u0637\u0648\u0645",null,"Hose"],"tool.washer":["\u0636\u063A\u0637 \u0639\u0627\u0644\u064D",null,"Jet washer"],"tool.chem":["\u0628\u062E\u0651\u0627\u062E",null,"Sprayer"],"tool.brush":["\u0641\u0631\u0634\u0627\u0629 \u064A\u062F",null,"Hand brush"],"tool.softbrush":["\u0641\u0631\u0634\u0627\u0629 \u0646\u0627\u0639\u0645\u0629",null,"Soft brush"],"tool.rotary":["\u0645\u0627\u0643\u064A\u0646\u0629 \u062F\u0648\u0651\u0627\u0631\u0629","\u0627\u0644\u0645\u0643\u0646\u0629","Rotary"],"tool.squeegee":["\u0645\u0633\u0651\u0627\u062D\u0629",null,"Squeegee"],"tool.wetvac":["\u0634\u0641\u0651\u0627\u0637 \u0645\u0627\u0621","\u0634\u0641\u0651\u0627\u0637 \u0645\u0648\u064A\u0629","Wet vac"],"tool.comb":["\u0645\u0634\u0637 \u0648\u0628\u0631",null,"Pile comb"],"toold.vacuum":["\u062A\u0633\u062D\u0628 \u0627\u0644\u063A\u0628\u0627\u0631 \u0623\u0633\u0631\u0639 \u0628\u062B\u0644\u0627\u062B \u0645\u0631\u0627\u062A \u0645\u0646 \u0627\u0644\u0645\u0646\u0641\u0636\u0629.",null,"Lifts dry soil about three times faster than the beater."],"toold.hose":["\u0645\u0627\u0621 \u0623\u063A\u0632\u0631 \u0648\u0645\u0633\u0627\u062D\u0629 \u0631\u0634 \u0623\u0648\u0633\u0639.",null,"More flow and a wider spray."],"toold.washer":["\u064A\u062E\u0644\u0639 \u0627\u0644\u0623\u0648\u0633\u0627\u062E \u0628\u0642\u0648\u0629 \u0627\u0644\u0645\u0627\u0621 \u0648\u064A\u0633\u062A\u0647\u0644\u0643 \u0645\u0627\u0621 \u0623\u0642\u0644\u060C \u0644\u0643\u0646\u0647 \u0642\u0627\u0633\u064D \u0639\u0644\u0649 \u0627\u0644\u0635\u0648\u0641 \u0648\u0627\u0644\u064A\u062F\u0648\u064A.",null,"Knocks soil loose with less water, but is harsh on wool and handwoven rugs."],"toold.softbrush":["\u0634\u0639\u064A\u0631\u0627\u062A \u0646\u0627\u0639\u0645\u0629 \u0644\u0644\u0635\u0648\u0641 \u0648\u0627\u0644\u0633\u062C\u0627\u062F \u0627\u0644\u064A\u062F\u0648\u064A \u062F\u0648\u0646 \u0625\u062C\u0647\u0627\u062F \u0627\u0644\u0623\u0644\u064A\u0627\u0641.",null,"Soft bristles for wool and handwoven rugs without stressing fibres."],"toold.rotary":["\u0641\u0631\u0634\u0627\u0629 \u062F\u0648\u0651\u0627\u0631\u0629 \u0639\u0631\u064A\u0636\u0629 \u062A\u0635\u0644 \u0644\u0644\u0623\u0648\u0633\u0627\u062E \u0627\u0644\u0639\u0645\u064A\u0642\u0629. \u062A\u062D\u062A\u0627\u062C \u0643\u0647\u0631\u0628\u0627\u0621 \u0648\u062A\u0633\u062E\u0646 \u0645\u0639 \u0627\u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0627\u0644\u0645\u062A\u0648\u0627\u0635\u0644.",null,"Wide rotary brush that reaches deep soil. Needs power and heats up in continuous use."],"toold.wetvac":["\u064A\u0633\u062D\u0628 \u0627\u0644\u0645\u0627\u0621 \u062D\u062A\u0649 \u064A\u0643\u0627\u062F \u0627\u0644\u0648\u0628\u0631 \u064A\u062C\u0641\u060C \u0641\u064A\u0642\u0635\u0631 \u0627\u0644\u062A\u062C\u0641\u064A\u0641 \u0648\u064A\u0645\u0646\u0639 \u0639\u0648\u062F\u0629 \u0627\u0644\u0628\u0642\u0639.",null,"Pulls water out until the pile is nearly dry: faster drying, no wick-back."],"chem.shampoo":["\u0634\u0627\u0645\u0628\u0648 \u0645\u062A\u0639\u0627\u062F\u0644",null,"Neutral shampoo"],"chem.alkaline":["\u0645\u0632\u064A\u0644 \u062F\u0647\u0648\u0646 \u0642\u0644\u0648\u064A",null,"Alkaline degreaser"],"chem.enzyme":["\u0645\u0646\u0638\u0641 \u0625\u0646\u0632\u064A\u0645\u064A",null,"Enzyme cleaner"],"chem.solvent":["\u0645\u0630\u064A\u0628 \u0628\u0642\u0639",null,"Solvent spotter"],"chem.oxy":["\u0645\u0624\u0643\u0633\u062F \u0644\u0637\u064A\u0641",null,"Oxygen booster"],"chem.acid":["\u0634\u0637\u0641 \u062D\u0645\u0636\u064A",null,"Acid rinse"],"chemd.shampoo":["\u0622\u0645\u0646 \u0644\u0643\u0644 \u0627\u0644\u062E\u0627\u0645\u0627\u062A. \u062C\u064A\u062F \u0644\u0644\u0623\u0648\u0633\u0627\u062E \u0627\u0644\u0639\u0627\u0645\u0629 \u0648\u0636\u0639\u064A\u0641 \u0639\u0644\u0649 \u0627\u0644\u0628\u0642\u0639.",null,"Safe on every fibre. Good on general soil, weak on stains."],"chemd.alkaline":["\u0642\u0648\u064A \u0639\u0644\u0649 \u0627\u0644\u062F\u0647\u0648\u0646 \u0648\u0627\u0644\u0637\u064A\u0646. \u064A\u0636\u0631 \u0627\u0644\u0635\u0648\u0641 \u0648\u0627\u0644\u064A\u062F\u0648\u064A \u0648\u064A\u062D\u0631\u0651\u0643 \u0627\u0644\u0623\u0644\u0648\u0627\u0646.",null,"Strong on grease and mud. Damages wool and handwoven rugs and moves dye."],"chemd.enzyme":["\u0644\u0628\u0642\u0639 \u0627\u0644\u062D\u0644\u064A\u0628 \u0648\u0627\u0644\u0637\u0639\u0627\u0645. \u064A\u062D\u062A\u0627\u062C \u0648\u0642\u062A \u0645\u0643\u0648\u062B \u0642\u0628\u0644 \u0627\u0644\u0641\u0631\u0643.",null,"For milk and food stains. Needs dwell time before scrubbing."],"chemd.solvent":["\u0644\u0644\u062D\u0628\u0631 \u0648\u0627\u0644\u062F\u0647\u0648\u0646. \u0628\u0644\u0627 \u0631\u063A\u0648\u0629.",null,"For ink and grease. No foam."],"chemd.oxy":["\u0644\u0644\u0634\u0627\u064A \u0648\u0627\u0644\u0639\u0635\u064A\u0631 \u0648\u0627\u0644\u062D\u0646\u0651\u0629. \u062E\u0637\u0631 \u0639\u0644\u0649 \u0627\u0644\u0635\u0628\u063A\u0627\u062A \u063A\u064A\u0631 \u0627\u0644\u062B\u0627\u0628\u062A\u0629.",null,"For tea, juice and henna. Risky on unstable dyes."],"chemd.acid":["\u0634\u0637\u0641 \u0623\u062E\u064A\u0631 \u064A\u0639\u064A\u062F \u062A\u0648\u0627\u0632\u0646 \u0627\u0644\u0623\u0644\u064A\u0627\u0641 \u0648\u064A\u062B\u0628\u0651\u062A \u0627\u0644\u0644\u0648\u0646.",null,"Final rinse that rebalances fibres and settles dye."],"safety.title":["\u062A\u0646\u0628\u064A\u0647 \u0633\u0644\u0627\u0645\u0629",null,"Safety notice"],"safety.mix":["\u0644\u0627 \u062A\u0636\u0639 \xAB{a}\xBB \u0641\u0648\u0642 \xAB{b}\xBB. \u0627\u0634\u0637\u0641 \u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u0648\u0627\u0633\u062D\u0628 \u0627\u0644\u0645\u0627\u0621 \u0623\u0648\u0644\u0627\u064B.",null,"Never put \u201C{a}\u201D on top of \u201C{b}\u201D. Rinse and extract the rug first."],"help.title":["\u062E\u0637\u0648\u0627\u062A \u0627\u0644\u063A\u0633\u064A\u0644",null,"Washing steps"],"help.s1":["\u0627\u0646\u0641\u0636 \u0627\u0644\u063A\u0628\u0627\u0631 \u0648\u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u062C\u0627\u0641\u0629. \u0627\u0644\u063A\u0628\u0627\u0631 \u0627\u0644\u0645\u0628\u0644\u0648\u0644 \u064A\u0635\u064A\u0631 \u0637\u064A\u0646\u0627\u064B.",null,"Remove dust while the rug is dry. Wet dust turns to mud."],"help.s2":["\u0628\u0644\u0651\u0644 \u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u0628\u0627\u0644\u0645\u0627\u0621. \u0627\u0644\u0641\u0631\u0643 \u0639\u0644\u0649 \u0627\u0644\u062C\u0627\u0641 \u064A\u0624\u0630\u064A \u0627\u0644\u0623\u0644\u064A\u0627\u0641.",null,"Wet the rug. Scrubbing dry fibres damages them."],"help.s3":["\u0636\u0639 \u0627\u0644\u0645\u0646\u0638\u0641 \u0627\u0644\u0645\u0646\u0627\u0633\u0628 \u0644\u0644\u062E\u0627\u0645\u0629 \u0648\u0627\u0644\u0628\u0642\u0639\u0629 \u0648\u0627\u062A\u0631\u0643\u0647 \u064A\u0645\u0643\u062B \u062B\u0648\u0627\u0646\u064A\u064E.",null,"Apply chemistry that suits the fibre and stain, and let it dwell."],"help.s4":["\u0627\u0641\u0631\u0643 \u0628\u062A\u063A\u0637\u064A\u0629 \u0645\u062A\u062F\u0627\u062E\u0644\u0629 \u062A\u0634\u0645\u0644 \u0627\u0644\u0623\u0637\u0631\u0627\u0641. \u0627\u0644\u0636\u063A\u0637 \u0627\u0644\u0642\u0648\u064A \u0644\u0644\u0635\u0646\u0627\u0639\u064A \u0641\u0642\u0637.",null,"Scrub in overlapping passes including the edges. Hard pressure is for synthetics only."],"help.s5":["\u0627\u0634\u0637\u0641 \u0628\u0627\u0644\u0645\u0627\u0621 \u0644\u062A\u062E\u0641\u064A\u0641 \u0627\u0644\u0631\u063A\u0648\u0629 \u0648\u0627\u0644\u0645\u0627\u0621 \u0627\u0644\u0645\u062A\u0633\u062E.",null,"Rinse to dilute foam and dirty water."],"help.s6":["\u0627\u0633\u062D\u0628 \u0627\u0644\u0645\u0627\u0621 \u0628\u0627\u0644\u0645\u0633\u0651\u0627\u062D\u0629 \u0623\u0648 \u0627\u0644\u0634\u0641\u0651\u0627\u0637 \u062D\u062A\u0649 \u064A\u062E\u0641 \u0627\u0644\u0628\u0644\u0644.",null,"Pull the water out with the squeegee or wet vac."],"help.s7":["\u0645\u0634\u0651\u0637 \u0627\u0644\u0648\u0628\u0631 \u0641\u064A \u0627\u062A\u062C\u0627\u0647 \u0648\u0627\u062D\u062F\u060C \u062B\u0645 \u0627\u0636\u063A\u0637 \u2713 \u0648\u0627\u062E\u062A\u0631 \u0637\u0631\u064A\u0642\u0629 \u0627\u0644\u062A\u062C\u0641\u064A\u0641.",null,"Comb the pile one way, then press \u2713 and choose how to dry."],"help.note":["\u0627\u0644\u0633\u0631\u0639\u0629 \u0644\u0627 \u062A\u0632\u064A\u062F \u0627\u0644\u062A\u0646\u0638\u064A\u0641: \u0627\u0644\u0623\u062B\u0631 \u0628\u062D\u0633\u0628 \u0627\u0644\u0648\u0642\u062A \u062A\u062D\u062A \u0627\u0644\u0623\u062F\u0627\u0629.",null,"Moving faster does not clean more: the effect depends on time under the tool."],"coach.dust":["\u0627\u0646\u0641\u0636 \u0627\u0644\u063A\u0628\u0627\u0631 \u0623\u0648\u0644\u0627\u064B \u0648\u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u062C\u0627\u0641\u0629.","\u0627\u0646\u0641\u0636 \u0627\u0644\u063A\u0628\u0627\u0631 \u0623\u0648\u0644 \u0648\u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u0646\u0627\u0634\u0641\u0629.","Beat the dust out first, while it is dry."],"coach.wet":["\u0628\u0644\u0651\u0644\u0647\u0627 \u0628\u0627\u0644\u0645\u0627\u0621 \u0642\u0628\u0644 \u0623\u064A \u0641\u0631\u0643.","\u0628\u0644\u0651\u0647\u0627 \u0628\u0627\u0644\u0645\u0648\u064A\u0629 \u0642\u0628\u0644 \u0623\u064A \u0641\u0631\u0643.","Wet it before any scrubbing."],"coach.soap":["\u0636\u0639 \u0627\u0644\u0645\u0646\u0638\u0641 \u0639\u0644\u0649 \u0627\u0644\u0623\u0648\u0633\u0627\u062E.","\u062E\u062A \u0627\u0644\u0645\u0646\u0638\u0641 \u0639\u0644\u0649 \u0627\u0644\u0648\u0633\u062E.","Put detergent on the soil."],"coach.spot":["\u0639\u0627\u0644\u062C \u0627\u0644\u0628\u0642\u0639 \u0628\u0627\u0644\u0645\u0627\u062F\u0629 \u0627\u0644\u0645\u0646\u0627\u0633\u0628\u0629 \u0648\u062F\u0639\u0647\u0627 \u062A\u0645\u0643\u062B.","\u0639\u0627\u0644\u062C \u0627\u0644\u0628\u0642\u0639 \u0628\u0627\u0644\u0645\u0627\u062F\u0629 \u0627\u0644\u0635\u0627\u062D \u0648\u062E\u0644\u0651\u064A\u0647\u0627 \u062A\u0642\u0639\u062F \u0634\u0648\u064A\u0629.","Treat the stains with the right product and let it dwell."],"coach.scrub":["\u0627\u0641\u0631\u0643 \u0628\u062A\u062F\u0627\u062E\u0644 \u0648\u0644\u0627 \u062A\u0646\u0633\u064E \u0627\u0644\u0623\u0637\u0631\u0627\u0641.","\u0627\u0641\u0631\u0643 \u0648\u0645\u0627 \u062A\u0646\u0633\u0649 \u0627\u0644\u0623\u0637\u0631\u0627\u0641.","Scrub with overlap and do not miss the edges."],"coach.rinse":["\u0627\u0634\u0637\u0641 \u062B\u0645 \u0627\u0633\u062D\u0628 \u0627\u0644\u0645\u0627\u0621 \u0627\u0644\u0645\u062A\u0633\u062E.","\u0627\u0634\u0637\u0641 \u0648\u0628\u0639\u062F\u064A\u0646 \u0627\u0633\u062D\u0628 \u0627\u0644\u0645\u0648\u064A\u0629 \u0627\u0644\u0648\u0633\u062E\u0627\u0646\u0629.","Rinse, then pull the dirty water out."],"coach.extract":["\u0645\u0627 \u0632\u0627\u0644\u062A \u0645\u0628\u0644\u0644\u0629\u060C \u0627\u0633\u062D\u0628 \u0627\u0644\u0645\u0627\u0621.","\u0644\u0633\u0647 \u0645\u0628\u0644\u0648\u0644\u0629\u060C \u0627\u0633\u062D\u0628 \u0627\u0644\u0645\u0648\u064A\u0629.","Still too wet: extract."],"coach.groom":["\u0645\u0634\u0651\u0637 \u0627\u0644\u0648\u0628\u0631 \u0641\u064A \u0627\u062A\u062C\u0627\u0647 \u0648\u0627\u062D\u062F.","\u0645\u0634\u0651\u0637 \u0627\u0644\u0648\u0628\u0631 \u0641\u064A \u0627\u062A\u062C\u0627\u0647 \u0648\u0627\u062D\u062F.","Comb the pile one way."],"coach.done":["\u0645\u0645\u062A\u0627\u0632. \u0627\u0636\u063A\u0637 \u2713 \u0644\u0644\u062A\u062C\u0641\u064A\u0641.","\u0633\u0645\u062D. \u0627\u0636\u063A\u0637 \u2713 \u0644\u0644\u062A\u0646\u0634\u064A\u0641.","Well done. Press \u2713 to dry."],"warn.nopower":["\u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0621 \u0645\u0642\u0637\u0648\u0639\u0629: \u0627\u0644\u0623\u062F\u0648\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u0645\u062A\u0648\u0642\u0641\u0629 \u0627\u0644\u064A\u0648\u0645 (\u0627\u0644\u0645\u0648\u0644\u0651\u062F \u064A\u062D\u0644\u0651\u0647\u0627).",null,"Power cut: electric tools are off today (a generator solves this)."],"warn.nowater":["\u0627\u0644\u0645\u0627\u0621 \u0645\u0642\u0637\u0648\u0639: \u0644\u062F\u064A\u0643 {n} \u0644\u062A\u0631\u0627\u064B \u0645\u062E\u0632\u0651\u0646\u0627\u064B \u0641\u0642\u0637 (\u0627\u0644\u062E\u0632\u0627\u0646 \u064A\u062D\u0644\u0651\u0647\u0627).","\u0627\u0644\u0645\u0648\u064A\u0629 \u0642\u0627\u0637\u0639\u0629: \u0639\u0646\u062F\u0643 {n} \u0644\u062A\u0631 \u0628\u0633.","Water cut: only {n} L of stored water (a tank solves this)."],"warn.haboob":["\u0647\u0628\u0648\u0628 \u0627\u0644\u064A\u0648\u0645: \u0627\u0644\u062A\u062C\u0641\u064A\u0641 \u0641\u064A \u0627\u0644\u062E\u0627\u0631\u062C \u0633\u064A\u062C\u0644\u0628 \u063A\u0628\u0627\u0631\u0627\u064B \u0639\u0644\u0649 \u0627\u0644\u0633\u062C\u0627\u062F\u0629.",null,"Dust storm today: drying outdoors will put dust back on the rug."],"warn.heatset":["\u0627\u0644\u0645\u0627\u0621 \u0627\u0644\u062D\u0627\u0631 \u064A\u062B\u0628\u0651\u062A \u0628\u0642\u0639 \u0627\u0644\u062D\u0644\u064A\u0628 \u0648\u0627\u0644\u062D\u0646\u0651\u0629!",null,"Hot water sets protein and henna stains!"],"warn.shrink":["\u0627\u0644\u0645\u0627\u0621 \u0627\u0644\u062D\u0627\u0631 \u0642\u062F \u064A\u0643\u0645\u0651\u0634 \u0647\u0630\u0647 \u0627\u0644\u062E\u0627\u0645\u0629.",null,"Hot water can shrink this fibre."],"warn.overheat":["\u0627\u0644\u0645\u062D\u0631\u0643 \u0633\u062E\u0646 \u0648\u062A\u0648\u0642\u0641. \u062F\u0639\u0647 \u064A\u0628\u0631\u062F.","\u0627\u0644\u0645\u0643\u0646\u0629 \u0633\u062E\u0646\u062A \u0648\u0648\u0642\u0641\u062A. \u062E\u0644\u0651\u064A\u0647\u0627 \u062A\u0628\u0631\u062F.","The motor overheated and cut out. Let it cool."],"warn.heat":["\u0627\u0644\u0645\u062D\u0631\u0643 \u064A\u0633\u062E\u0646\u060C \u0623\u0631\u0650\u062D\u0647 \u0642\u0644\u064A\u0644\u0627\u064B.",null,"The motor is getting hot. Give it a rest."],"warn.nostock":["\u0646\u0641\u062F \xAB{name}\xBB. \u0627\u0634\u062A\u0631\u0650 \u0645\u0646 \u0627\u0644\u0645\u062A\u062C\u0631.",null,"\u201C{name}\u201D has run out. Buy more in the store."],"warn.mix":["\u0644\u0627 \u062A\u062E\u0644\u0637 \u0647\u0630\u0647 \u0627\u0644\u0645\u0627\u062F\u0629 \u0645\u0639 \u0645\u0627 \u0639\u0644\u0649 \u0627\u0644\u0633\u062C\u0627\u062F\u0629. \u0627\u0634\u0637\u0641 \u0623\u0648\u0644\u0627\u064B.",null,"Do not mix this with what is on the rug. Rinse first."],"warn.dry":["\u062A\u0641\u0631\u0643 \u0639\u0644\u0649 \u0627\u0644\u062C\u0627\u0641: \u0628\u0644\u0651\u0644 \u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u0623\u0648\u0644\u0627\u064B.","\u0628\u062A\u0641\u0631\u0643 \u0639\u0644\u0649 \u0627\u0644\u0646\u0627\u0634\u0641: \u0628\u0644\u0651\u0647\u0627 \u0623\u0648\u0644.","You are scrubbing dry fibres: wet the rug first."],"warn.stress":["\u0627\u0644\u0623\u0644\u064A\u0627\u0641 \u062A\u062A\u0623\u0630\u0649: \u062E\u0641\u0641 \u0627\u0644\u0636\u063A\u0637 \u0623\u0648 \u0627\u0633\u062A\u0639\u0645\u0644 \u0623\u062F\u0627\u0629 \u0623\u0646\u0639\u0645.",null,"Fibres are being damaged: ease the pressure or use a softer tool."],"warn.bleed":["\u0627\u0644\u0623\u0644\u0648\u0627\u0646 \u062A\u0633\u064A\u0644! \u0627\u0634\u0637\u0641 \u0628\u0645\u0627\u0621 \u0628\u0627\u0631\u062F \u0648\u0627\u0633\u062D\u0628 \u0627\u0644\u0645\u0627\u0621 \u0641\u0648\u0631\u0627\u064B.","\u0627\u0644\u0623\u0644\u0648\u0627\u0646 \u0628\u062A\u0633\u064A\u0644! \u0627\u0634\u0637\u0641 \u0628\u0645\u0648\u064A\u0629 \u0628\u0627\u0631\u062F\u0629 \u0648\u0627\u0633\u062D\u0628 \u0633\u0631\u064A\u0639.","Dye is bleeding! Rinse cold and extract right away."],"warn.overwet":["\u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u0645\u0634\u0628\u0639\u0629 \u0628\u0627\u0644\u0645\u0627\u0621: \u0627\u0644\u062A\u062C\u0641\u064A\u0641 \u0633\u064A\u0637\u0648\u0644 \u0648\u0627\u0644\u0623\u0648\u0633\u0627\u062E \u0627\u0644\u0639\u0645\u064A\u0642\u0629 \u0633\u062A\u0635\u0639\u062F.",null,"The rug is flooded: drying will take long and deep soil will wick up."],"warn.chem":["\u0645\u0646\u0638\u0641 \u0632\u0627\u0626\u062F: \u0633\u064A\u0635\u0639\u0628 \u0634\u0637\u0641\u0647 \u0648\u064A\u062A\u0631\u0643 \u0628\u0642\u0627\u064A\u0627.",null,"Too much detergent: it will be hard to rinse and will leave residue."],"warn.mud":["\u0628\u0644\u0651\u0644\u062A \u0627\u0644\u063A\u0628\u0627\u0631 \u0641\u0635\u0627\u0631 \u0637\u064A\u0646\u0627\u064B. \u0627\u0646\u0641\u0636 \u0627\u0644\u062C\u0627\u0641 \u0623\u0648\u0644\u0627\u064B \u0641\u064A \u0627\u0644\u0645\u0631\u0629 \u0627\u0644\u0642\u0627\u062F\u0645\u0629.",null,"You wetted loose dust and made mud. Dust dry first next time."],"finish.title":["\u062C\u0627\u0647\u0632\u0629 \u0644\u0644\u062A\u062C\u0641\u064A\u0641\u061F",null,"Ready to dry?"],"finish.clean":["\u0627\u0644\u0646\u0638\u0627\u0641\u0629",null,"Cleanliness"],"finish.wet":["\u0627\u0644\u0631\u0637\u0648\u0628\u0629 \u0627\u0644\u0628\u0627\u0642\u064A\u0629",null,"Moisture left"],"finish.residue":["\u0628\u0642\u0627\u064A\u0627 \u0645\u0646\u0638\u0641 \u0648\u0645\u0627\u0621 \u0645\u062A\u0633\u062E",null,"Residue and dirty water"],"finish.edges":["\u0627\u0644\u0623\u0637\u0631\u0627\u0641",null,"Edges"],"finish.pick":["\u0627\u062E\u062A\u0631 \u0637\u0631\u064A\u0642\u0629 \u0627\u0644\u062A\u062C\u0641\u064A\u0641:",null,"Choose how to dry it:"],"finish.back":["\u0623\u0643\u0645\u0644 \u0627\u0644\u063A\u0633\u064A\u0644",null,"Keep cleaning"],"lvl.good":["\u062C\u064A\u062F",null,"Good"],"lvl.mid":["\u0645\u0642\u0628\u0648\u0644",null,"Fair"],"lvl.bad":["\u0633\u064A\u0626",null,"Poor"],"dry.sun":["\u0641\u064A \u0627\u0644\u0634\u0645\u0633",null,"In the sun"],"dry.shade":["\u0641\u064A \u0627\u0644\u0638\u0644",null,"In the shade"],"dry.fans":["\u0628\u0627\u0644\u0645\u0631\u0627\u0648\u062D",null,"With fans"],"dry.rack":["\u0639\u0644\u0649 \u062D\u0627\u0645\u0644 \u0627\u0644\u062A\u062C\u0641\u064A\u0641",null,"On the drying rack"],"dryd.sun":["\u0627\u0644\u0623\u0633\u0631\u0639\u060C \u0648\u0642\u062F \u062A\u0628\u0647\u062A \u0627\u0644\u0635\u0628\u063A\u0627\u062A \u0627\u0644\u0636\u0639\u064A\u0641\u0629.",null,"Fastest; weak dyes may fade."],"dryd.shade":["\u0622\u0645\u0646 \u0648\u0628\u0637\u064A\u0621.",null,"Safe and slow."],"dryd.fans":["\u0633\u0631\u064A\u0639 \u0648\u0622\u0645\u0646\u060C \u064A\u0633\u062A\u0647\u0644\u0643 \u0643\u0647\u0631\u0628\u0627\u0621.",null,"Fast and safe; uses power."],"dryd.rack":["\u0627\u0644\u0647\u0648\u0627\u0621 \u064A\u0645\u0631 \u0645\u0646 \u0627\u0644\u062C\u0647\u062A\u064A\u0646.",null,"Air reaches both sides."],"dry.forecast":["\u0646\u062D\u0648 {n} \u0633\u0627\u0639\u0629",null,"About {n} h"],"dry.late":["\u0633\u064A\u062A\u062C\u0627\u0648\u0632 \u0645\u0647\u0644\u0629 \u0627\u0644\u0632\u0628\u0648\u0646",null,"Misses the customer's deadline"],"dry.running":["\u0627\u0644\u062A\u062C\u0641\u064A\u0641\u2026","\u0627\u0644\u062A\u0646\u0634\u064A\u0641\u2026","Drying\u2026"],"band.5":["\u062A\u062D\u0641\u0629",null,"Masterpiece"],"band.4":["\u0645\u0645\u062A\u0627\u0632",null,"Excellent"],"band.3":["\u062C\u064A\u062F",null,"Good"],"band.2":["\u064A\u062D\u062A\u0627\u062C \u062A\u062D\u0633\u064A\u0646\u0627\u064B",null,"Needs improvement"],"band.1":["\u0641\u0634\u0644",null,"Failed"],"sc.clean":["\u0646\u062A\u064A\u062C\u0629 \u0627\u0644\u062A\u0646\u0638\u064A\u0641",null,"Cleaning result"],"sc.safety":["\u0633\u0644\u0627\u0645\u0629 \u0627\u0644\u062E\u0627\u0645\u0629",null,"Material safety"],"sc.coverage":["\u0627\u0644\u062A\u063A\u0637\u064A\u0629 \u0648\u0627\u0644\u062A\u062C\u0627\u0646\u0633",null,"Coverage"],"sc.moisture":["\u0627\u0644\u0631\u0637\u0648\u0628\u0629 \u0648\u0627\u0644\u0633\u062D\u0628",null,"Moisture control"],"sc.time":["\u0627\u0644\u0648\u0642\u062A",null,"Time"],"sc.instr":["\u0637\u0644\u0628\u0627\u062A \u0627\u0644\u0632\u0628\u0648\u0646",null,"Instructions"],"sc.site":["\u0646\u0638\u0627\u0641\u0629 \u0645\u0648\u0642\u0639 \u0627\u0644\u0639\u0645\u0644",null,"Work-area care"],"why.wick":["\u0628\u0642\u064A \u0645\u0627\u0621 \u0643\u062B\u064A\u0631 \u0641\u0635\u0639\u062F\u062A \u0627\u0644\u0623\u0648\u0633\u0627\u062E \u0627\u0644\u0639\u0645\u064A\u0642\u0629 \u0625\u0644\u0649 \u0627\u0644\u0633\u0637\u062D \u0623\u062B\u0646\u0627\u0621 \u0627\u0644\u062A\u062C\u0641\u064A\u0641.",null,"Too much water was left, so deep soil wicked up to the surface while drying."],"why.redeposit":["\u0645\u0627\u0621 \u0645\u062A\u0633\u062E \u0644\u0645 \u064A\u064F\u0633\u062D\u0628 \u0641\u062C\u0641\u0651 \u062F\u0627\u062E\u0644 \u0627\u0644\u0648\u0628\u0631.",null,"Dirty water was not extracted and dried back into the pile."],"why.residue":["\u0628\u0642\u0627\u064A\u0627 \u0645\u0646\u0638\u0641 \u0641\u064A \u0627\u0644\u0623\u0644\u064A\u0627\u0641: \u062A\u062C\u0630\u0628 \u0627\u0644\u0623\u0648\u0633\u0627\u062E \u0644\u0627\u062D\u0642\u0627\u064B.",null,"Detergent residue in the fibres: it will attract soil later."],"why.bleed":["\u0633\u0627\u0644\u062A \u0627\u0644\u0623\u0644\u0648\u0627\u0646 \u0628\u0633\u0628\u0628 \u0645\u0627\u062F\u0629 \u0642\u0648\u064A\u0629 \u0623\u0648 \u0645\u0627\u0621 \u062D\u0627\u0631 \u0623\u0648 \u0628\u0644\u0644 \u0637\u0648\u064A\u0644.",null,"Dye ran because of strong chemistry, hot water or long wetting."],"why.stress":["\u062A\u0636\u0631\u0631\u062A \u0627\u0644\u0623\u0644\u064A\u0627\u0641 \u0645\u0646 \u0636\u063A\u0637 \u0623\u0648 \u0623\u062F\u0627\u0629 \u0623\u0642\u0633\u0649 \u0645\u0645\u0627 \u062A\u062A\u062D\u0645\u0644\u0647 \u0627\u0644\u062E\u0627\u0645\u0629.",null,"Fibres were damaged by more pressure or a harsher tool than the material tolerates."],"why.shrink":["\u0627\u0646\u0643\u0645\u0634\u062A \u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u0628\u0633\u0628\u0628 \u0627\u0644\u0645\u0627\u0621 \u0627\u0644\u062D\u0627\u0631.",null,"The rug shrank because of hot water."],"why.fade":["\u0628\u0647\u062A\u062A \u0627\u0644\u0623\u0644\u0648\u0627\u0646 \u0645\u0646 \u0634\u0645\u0633 \u0637\u0648\u064A\u0644\u0629 \u0639\u0644\u0649 \u0635\u0628\u063A\u0629 \u0636\u0639\u064A\u0641\u0629.",null,"Colours faded from long sun on a weak dye."],"why.late":["\u062A\u0623\u062E\u0631 \u0627\u0644\u062A\u0633\u0644\u064A\u0645 \u0639\u0646 \u0645\u0647\u0644\u0629 \u0627\u0644\u0632\u0628\u0648\u0646.",null,"Delivery missed the customer's deadline."],"why.haboob":["\u0627\u0644\u0647\u0628\u0648\u0628 \u0623\u0639\u0627\u062F \u0627\u0644\u063A\u0628\u0627\u0631 \u0639\u0644\u0649 \u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u0648\u0647\u064A \u062A\u062C\u0641 \u0641\u064A \u0627\u0644\u062E\u0627\u0631\u062C.",null,"The dust storm put dust back on the rug as it dried outside."],"why.stains":["\u0628\u0642\u0639 \u0644\u0645 \u062A\u064F\u0639\u0627\u0644\u062C \u0628\u0627\u0644\u0645\u0627\u062F\u0629 \u0627\u0644\u0645\u0646\u0627\u0633\u0628\u0629.",null,"Stains were not treated with the right product."],"result.collect":["\u0627\u0633\u062A\u0644\u0645 \u0627\u0644\u0645\u0628\u0644\u063A","\u0627\u0633\u062A\u0644\u0645 \u0627\u0644\u0642\u0631\u0648\u0634","Collect payment"],"result.own":["\u0633\u062C\u0627\u062F\u062A\u0643 \u062C\u0627\u0647\u0632\u0629 \u0644\u0644\u0639\u0631\u0636 \u0623\u0648 \u0627\u0644\u0628\u064A\u0639.",null,"Your rug is ready to display or sell."],"result.level":["\u0627\u0631\u062A\u0642\u064A\u062A \u0625\u0644\u0649 \u0627\u0644\u0645\u0633\u062A\u0648\u0649 {n} \u0648\u0643\u0633\u0628\u062A \u0646\u0642\u0637\u0629 \u0645\u0647\u0627\u0631\u0629.",null,"Level {n}: you earned a skill point."],"result.gallery":["\u0623\u064F\u0636\u064A\u0641\u062A \u0625\u0644\u0649 \u0635\u0627\u0644\u0629 \u0627\u0644\u0639\u0631\u0636.",null,"Added to your showroom."],"pay.title":["\u0627\u0644\u062F\u0641\u0639",null,"Payment"],"pay.due":["\u0627\u0644\u0645\u0637\u0644\u0648\u0628",null,"Amount due"],"pay.tip":["\u064A\u0634\u0645\u0644 \u0625\u0643\u0631\u0627\u0645\u064A\u0629 {n}",null,"Includes a {n} tip"],"pay.handed":["\u0627\u0644\u0632\u0628\u0648\u0646 \u0633\u0644\u0651\u0645\u0643 {n}","\u0627\u0644\u0632\u0628\u0648\u0646 \u0623\u062F\u0651\u0627\u0643 {n}","The customer hands you {n}"],"pay.given":["\u0623\u0639\u0637\u064A\u062A\u064E {n}",null,"You gave {n}"],"pay.drawer":["\u0627\u0636\u063A\u0637 \u0627\u0644\u0623\u0648\u0631\u0627\u0642 \u0645\u0646 \u0627\u0644\u062F\u0631\u062C \u0644\u0625\u0631\u062C\u0627\u0639 \u0627\u0644\u0628\u0627\u0642\u064A:",null,"Tap notes from the drawer to give change:"],"pay.auto":["\u0639\u062F\u0651 \u062A\u0644\u0642\u0627\u0626\u064A",null,"Auto count"],"pay.confirm":["\u0633\u0644\u0651\u0645 \u0627\u0644\u0628\u0627\u0642\u064A","\u0633\u0644\u0651\u0645 \u0627\u0644\u0628\u0627\u0642\u064A","Hand over change"],"pay.take":["\u0627\u0633\u062A\u0644\u0645",null,"Take it"],"pay.over":["\u0623\u0639\u0637\u064A\u062A {n} \u0632\u064A\u0627\u062F\u0629!",null,"You gave {n} too much!"],"cash.change":["\u0627\u0644\u0645\u0628\u0644\u063A \u0627\u0644\u0645\u062A\u0628\u0642\u064A","\u0627\u0644\u0628\u0627\u0642\u064A","Change"],"rc.no":["\u0631\u0642\u0645 \u0627\u0644\u0639\u0645\u0644\u064A\u0629",null,"Job no."],"rc.service":["\u0627\u0644\u062E\u062F\u0645\u0629",null,"Service"],"rc.wash":["\u063A\u0633\u064A\u0644 \u0633\u062C\u0627\u062F\u0629 \u2014 {size}",null,"Rug wash \u2014 {size}"],"rc.date":["\u0627\u0644\u062A\u0627\u0631\u064A\u062E",null,"Date"],"rc.total":["\u0627\u0644\u0625\u062C\u0645\u0627\u0644\u064A",null,"Total"],"rc.tip":["\u0625\u0643\u0631\u0627\u0645\u064A\u0629",null,"Tip"],"rc.paid":["\u0627\u0644\u0645\u062F\u0641\u0648\u0639",null,"Paid"],"rc.claim":["\u062A\u0639\u0648\u064A\u0636 \u062A\u0644\u0641",null,"Damage compensation"],"rc.thanks":["\u0633\u062C\u0627\u062F \u0646\u0638\u064A\u0641\u2026 \u0648\u0628\u064A\u062A \u0623\u062C\u0645\u0644",null,"Clean rugs. Fresh homes."],"claim.note":["\u062F\u0641\u0639\u062A\u064E \u062A\u0639\u0648\u064A\u0636\u0627\u064B \u0639\u0646 \u062A\u0644\u0641 \u0627\u0644\u0633\u062C\u0627\u062F\u0629: {n}",null,"You paid compensation for the damaged rug: {n}"],"dlg.ask":["\u064A\u0627 \u0623\u062E\u064A\u060C \u0623\u0631\u064A\u062F \u063A\u0633\u0644 \u0647\u0630\u0647 \u0627\u0644\u0633\u062C\u0627\u062F\u0629\u060C \u0643\u0645 \u0627\u0644\u0633\u0639\u0631\u061F","\u064A\u0627 \u0632\u0648\u0644\u060C \u062F\u0627\u064A\u0631 \u0623\u063A\u0633\u0644 \u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u062F\u064A\u060C \u0628\u064A \u0643\u0645\u061F","Hey, I want this rug washed. How much?"],"dlg.rush":["\u0623\u0631\u062C\u0648\u0643 \u0623\u0646\u0647\u0650\u0647\u0627 \u0642\u0628\u0644 \u0627\u0644\u0645\u063A\u0631\u0628\u060C \u0639\u0646\u062F\u0646\u0627 \u0636\u064A\u0648\u0641.","\u0639\u0644\u064A\u0643 \u0627\u0644\u0644\u0647 \u062E\u0644\u0651\u0635\u0647\u0627 \u0642\u0628\u0644 \u0627\u0644\u0645\u063A\u0631\u0628\u060C \u0639\u0646\u062F\u0646\u0627 \u0636\u064A\u0648\u0641.","Please finish it before sunset, we have guests coming."],"dlg.delicate":["\u0647\u0630\u0647 \u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u063A\u0627\u0644\u064A\u0629 \u0639\u0644\u064A\u0651\u060C \u0627\u0631\u0641\u0642 \u0628\u0647\u0627.","\u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u062F\u064A \u063A\u0627\u0644\u064A\u0629 \u0639\u0644\u064A\u0651 \u0634\u062F\u064A\u062F\u060C \u0623\u0631\u0641\u0642 \u0628\u064A\u0647\u0627.","This rug is dear to me. Be gentle with it."],"dlg.counter":["\u0623\u0646\u0642\u0635 \u0627\u0644\u0633\u0639\u0631 \u0642\u0644\u064A\u0644\u0627\u064B\u060C \u0625\u0646\u0647\u0627 \u063A\u0627\u0644\u064A\u0629 \u062C\u062F\u0627\u064B! \u0623\u062F\u0641\u0639 {n}.","\u0632\u064A\u062F \u0644\u064A \u0634\u0648\u064A\u0629\u060C \u062F\u064A \u063A\u0627\u0644\u064A\u0629 \u0634\u062F\u064A\u062F! \u0628\u062F\u0641\u0639 {n}.","Come on, knock a bit off \u2014 that's too much! I'll pay {n}."],"dlg.fine":["\u062D\u0633\u0646\u0627\u064B\u060C \u0627\u062A\u0641\u0642\u0646\u0627.","\u062E\u0644\u0627\u0635\u060C \u0627\u062A\u0641\u0642\u0646\u0627.","All right, deal."],"dlg.leave":["\u0648\u0627\u0644\u0644\u0647 \u0644\u0627 \u064A\u0635\u062D\u060C \u0633\u0623\u0628\u062D\u062B \u0639\u0646 \u063A\u064A\u0631\u0643.","\u0648\u0627\u0644\u0644\u0647 \u0645\u0627 \u0628\u062A\u062C\u064A\u060C \u0628\u0634\u0648\u0641 \u0644\u064A \u0632\u0648\u0644 \u062A\u0627\u0646\u064A.","I swear that won't do. I'll find someone else."],"dlg.happy":["\u0631\u0627\u0626\u0639\u0629 \u062C\u062F\u0627\u064B! \u0643\u0623\u0646\u0647\u0627 \u062C\u062F\u064A\u062F\u0629\u060C \u0628\u0627\u0631\u0643 \u0627\u0644\u0644\u0647 \u0641\u064A\u0643.","\u0633\u0645\u062D\u0629 \u0634\u062F\u064A\u062F! \u0643\u0623\u0646\u0647\u0627 \u062C\u062F\u064A\u062F\u0629\u060C \u0627\u0644\u0644\u0647 \u064A\u062F\u064A\u0643 \u0627\u0644\u0639\u0627\u0641\u064A\u0629.","Beautiful! Like brand new \u2014 bless you."],"dlg.ok":["\u0639\u0645\u0644 \u062C\u064A\u062F\u060C \u0634\u0643\u0631\u0627\u064B \u0644\u0643.","\u0634\u063A\u0644 \u0643\u0648\u064A\u0633\u060C \u062A\u0633\u0644\u0645.","Good work, thank you."],"dlg.unhappy":["\u0645\u0627 \u0632\u0627\u0644\u062A \u0641\u064A \u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u0628\u0642\u0639\u060C \u0644\u0646 \u0623\u062F\u0641\u0639 \u0627\u0644\u0645\u0628\u0644\u063A \u0643\u0627\u0645\u0644\u0627\u064B.","\u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u0644\u0633\u0647 \u0641\u064A\u0647\u0627 \u0628\u0642\u0639\u060C \u0645\u0627 \u062D \u0623\u062F\u0641\u0639 \u0643\u0627\u0645\u0644.","There are still stains on it. I'm not paying full price."],"dlg.angry":["\u0647\u0630\u0627 \u0644\u064A\u0633 \u063A\u0633\u064A\u0644\u0627\u064B! \u0644\u0646 \u0623\u062F\u0641\u0639 \u0625\u0644\u0627 \u0627\u0644\u0642\u0644\u064A\u0644.","\u062F\u0627 \u0645\u0627 \u063A\u0633\u064A\u0644! \u0645\u0627 \u0628\u062F\u0641\u0639 \u0625\u0644\u0627 \u0634\u0648\u064A\u0629.","You call this washed? You get a fraction."],"dlg.damaged":["\u0644\u0642\u062F \u0623\u062A\u0644\u0641\u062A \u0633\u062C\u0627\u062F\u062A\u064A! \u0623\u0631\u064A\u062F \u062A\u0639\u0648\u064A\u0636\u0627\u064B.","\u062E\u0631\u0651\u0628\u062A \u0644\u064A \u0633\u062C\u0627\u062F\u062A\u064A! \u062F\u0627\u064A\u0631 \u062A\u0639\u0648\u064A\u0636.","You ruined my rug! I want compensation."],"dlg.pay":["\u062A\u0641\u0636\u0644 \u062D\u0633\u0627\u0628\u0643.","\u0647\u0627\u0643 \u0642\u0631\u0648\u0634\u0643.","Here is your money."],"dlg.tip":["\u062A\u0633\u062A\u0627\u0647\u0644\u060C \u0648\u0647\u0630\u0647 \u0632\u064A\u0627\u062F\u0629 \u0645\u0646\u064A.","\u062A\u0633\u062A\u0627\u0647\u0644\u060C \u0648\u062F\u064A \u0632\u064A\u0627\u062F\u0629 \u0645\u0646\u064A.","You earned it \u2014 and a little extra from me."],"dlg.shortchange":["\u0627\u0644\u0628\u0627\u0642\u064A \u0646\u0627\u0642\u0635 \u064A\u0627 \u0623\u062E\u064A.","\u0627\u0644\u0628\u0627\u0642\u064A \u0646\u0627\u0642\u0635 \u064A\u0627 \u0632\u0648\u0644.","That change is short, my friend."],"dlg.buy":["\u0623\u0639\u062C\u0628\u062A\u0646\u064A \u0647\u0630\u0647 \u0627\u0644\u0633\u062C\u0627\u062F\u0629\u060C \u0622\u062E\u0630\u0647\u0627 \u0628\u0640 {n}.","\u0639\u062C\u0628\u062A\u0646\u064A \u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u062F\u064A\u060C \u0628\u0634\u064A\u0644\u0647\u0627 \u0628\u0640 {n}.","I like this rug. I'll take it for {n}."],"dlg.buyhaggle":["\u062C\u0645\u064A\u0644\u0629\u060C \u0644\u0643\u0646 \u0623\u062F\u0641\u0639 {n} \u0641\u0642\u0637.","\u0633\u0645\u062D\u0629\u060C \u0644\u0643\u0646 \u0628\u062F\u0641\u0639 {n} \u0628\u0633.","Lovely, but {n} is my offer."],"shop.supplies":["\u0627\u0644\u0645\u0648\u0627\u062F",null,"Supplies"],"shop.tools":["\u0627\u0644\u0623\u062F\u0648\u0627\u062A",null,"Tools"],"shop.gear":["\u0627\u0644\u062A\u062C\u0647\u064A\u0632\u0627\u062A",null,"Equipment"],"shop.stock":["\u0627\u0644\u0645\u062E\u0632\u0648\u0646 {n} \u0645\u0644",null,"{n} ml in stock"],"shop.owned":["\u062A\u0645\u0644\u0643\u0647","\u0639\u0646\u062F\u0643","Owned"],"shop.nocash":["\u0627\u0644\u0645\u0628\u0644\u063A \u0644\u0627 \u064A\u0643\u0641\u064A.","\u0627\u0644\u0642\u0631\u0648\u0634 \u0645\u0627 \u0628\u062A\u0643\u0641\u064A.","Not enough cash."],"shop.needlevel":["\u0627\u0644\u0645\u0633\u062A\u0648\u0649 {n}",null,"Level {n}"],"shop.needskill":["\u0645\u0647\u0627\u0631\u0629 \u0627\u0644\u0634\u0637\u0641 \u0627\u0644\u062D\u0645\u0636\u064A",null,"Acid-rinse skill"],"shop.service":["\u0635\u064A\u0627\u0646\u0629 \u0627\u0644\u0645\u0627\u0643\u064A\u0646\u0629",null,"Machine service"],"shop.serviced":["\u0627\u0644\u0645\u0627\u0643\u064A\u0646\u0629 \u0627\u0644\u0645\u0647\u0645\u0644\u0629 \u062A\u0636\u0639\u0641 \u0642\u0648\u062A\u0647\u0627.",null,"A neglected machine loses power."],"gear.meter":["\u0645\u0642\u064A\u0627\u0633 \u0631\u0637\u0648\u0628\u0629",null,"Moisture meter"],"gear.fans":["\u0645\u0631\u0627\u0648\u062D \u062A\u062C\u0641\u064A\u0641",null,"Drying fans"],"gear.trolley":["\u0639\u0631\u0628\u0629 \u064A\u062F",null,"Hand trolley"],"gear.tuktuk":["\u0631\u0643\u0634\u0629 \u0628\u0636\u0627\u0639\u0629",null,"Cargo tuk-tuk"],"gear.generator":["\u0645\u0648\u0644\u0651\u062F \u0643\u0647\u0631\u0628\u0627\u0621",null,"Generator"],"gear.tank":["\u062E\u0632\u0627\u0646 \u0645\u0627\u0621","\u062E\u0632\u0627\u0646 \u0645\u0648\u064A\u0629","Water tank"],"gear.loupe":["\u0639\u062F\u0633\u0629 \u0645\u0643\u0628\u0651\u0631\u0629",null,"Loupe"],"geard.meter":["\u064A\u0641\u062A\u062D \u062E\u0631\u064A\u0637\u062A\u064A \u0627\u0644\u0631\u0637\u0648\u0628\u0629 \u0648\u0628\u0642\u0627\u064A\u0627 \u0627\u0644\u0645\u0646\u0638\u0641 \u0623\u062B\u0646\u0627\u0621 \u0627\u0644\u063A\u0633\u064A\u0644.",null,"Unlocks moisture and residue views while cleaning."],"geard.fans":["\u062A\u062C\u0641\u064A\u0641 \u0633\u0631\u064A\u0639 \u0648\u0622\u0645\u0646 \u0641\u064A \u0623\u064A \u0637\u0642\u0633.",null,"Fast, safe drying in any weather."],"geard.trolley":["\u064A\u0642\u0635\u0651\u0631 \u0645\u0634\u0648\u0627\u0631 \u0627\u0644\u0632\u064A\u0627\u0631\u0627\u062A \u0627\u0644\u0645\u0646\u0632\u0644\u064A\u0629.",null,"Shortens home-visit trips."],"geard.tuktuk":["\u0645\u0634\u0627\u0648\u064A\u0631 \u0623\u0633\u0631\u0639 \u0628\u0643\u062B\u064A\u0631 \u0648\u0627\u0633\u062A\u0644\u0627\u0645 \u0645\u0646 \u0627\u0644\u0632\u0628\u0627\u0626\u0646. \u062A\u062F\u0641\u0639 \u0648\u0642\u0648\u062F\u0627\u064B \u0644\u0643\u0644 \u0645\u0634\u0648\u0627\u0631.",null,"Much faster trips and customer pickup. You pay fuel per trip."],"geard.generator":["\u062A\u0639\u0645\u0644 \u0623\u062F\u0648\u0627\u062A\u0643 \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u0639\u0646\u062F \u0627\u0646\u0642\u0637\u0627\u0639 \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0621.",null,"Electric tools keep working during power cuts."],"geard.tank":["\u0645\u0627\u0621 \u0643\u0627\u0641\u064D \u0639\u0646\u062F \u0627\u0646\u0642\u0637\u0627\u0639 \u0627\u0644\u0645\u0627\u0621.",null,"Enough water during water cuts."],"geard.loupe":["\u062A\u0639\u0631\u0641 \u0627\u0644\u062E\u0627\u0645\u0629 \u0628\u062F\u0642\u0629 \u0639\u0646\u062F \u0627\u0644\u0641\u062D\u0635.",null,"Identifies the exact fibre on inspection."],"market.locked":["\u0633\u0648\u0642 \u0627\u0644\u0633\u062C\u0627\u062F \u064A\u062D\u062A\u0627\u062C \u0645\u062D\u0644\u0627\u064B",null,"The rug market needs premises"],"market.lockedd":["\u0627\u0633\u062A\u0623\u062C\u0631 \u0643\u0634\u0643\u0627\u064B \u0623\u0648 \u0648\u0631\u0634\u0629 \u0644\u062A\u062E\u0632\u064A\u0646 \u0627\u0644\u0633\u062C\u0627\u062F \u0627\u0644\u0645\u0633\u062A\u0639\u0645\u0644 \u0648\u063A\u0633\u0644\u0647 \u0648\u0628\u064A\u0639\u0647.",null,"Rent a stall or workshop to store, clean and sell used rugs."],"market.buy":["\u0633\u062C\u0627\u062F \u0645\u0633\u062A\u0639\u0645\u0644 \u0644\u0644\u0628\u064A\u0639 \u0627\u0644\u064A\u0648\u0645",null,"Used rugs on offer today"],"market.none":["\u0644\u0627 \u0639\u0631\u0648\u0636 \u0627\u0644\u064A\u0648\u0645.",null,"Nothing on offer today."],"market.value":["\u0642\u064A\u0645\u062A\u0647\u0627 \u0646\u0638\u064A\u0641\u0629 \u0646\u062D\u0648 {n}",null,"Worth about {n} when clean"],"market.mine":["\u0633\u062C\u0627\u062F\u064A",null,"My rugs"],"market.empty":["\u0644\u0627 \u062A\u0645\u0644\u0643 \u0633\u062C\u0627\u062F\u0627\u064B \u0628\u0639\u062F.",null,"You own no rugs yet."],"market.clean":["\u0627\u063A\u0633\u0644\u0647\u0627",null,"Clean it"],"market.unlist":["\u0627\u0633\u062D\u0628 \u0627\u0644\u0639\u0631\u0636",null,"Unlist"],"market.listed":["\u0645\u0639\u0631\u0648\u0636\u0629 \u0628\u0640 {n}",null,"Listed at {n}"],"market.suggest":["\u0627\u0644\u0633\u0639\u0631 \u0627\u0644\u0645\u0642\u062A\u0631\u062D {n}",null,"Suggested {n}"],"market.dirty":["\u0645\u062A\u0633\u062E\u0629 \u2022 \u0627\u0634\u062A\u0631\u064A\u062A\u0647\u0627 \u0628\u0640 {n}",null,"Dirty \u2022 bought for {n}"],"biz.rank":["\u0627\u0644\u0631\u062A\u0628\u0629",null,"Rank"],"biz.level":["\u0627\u0644\u0645\u0633\u062A\u0648\u0649 \u0648\u0627\u0644\u062E\u0628\u0631\u0629",null,"Level / XP"],"biz.brand":["\u0627\u0644\u0627\u0633\u0645 \u0648\u0627\u0644\u0634\u0639\u0627\u0631",null,"Name and logo"],"biz.premises":["\u0627\u0644\u0645\u0642\u0631",null,"Premises"],"biz.rent":["\u0625\u064A\u062C\u0627\u0631 {r} \u0643\u0644 {n} \u0623\u064A\u0627\u0645 \u2022 \u0639\u0631\u0628\u0648\u0646 {d}",null,"Rent {r} every {n} days \u2022 deposit {d}"],"biz.here":["\u0645\u0642\u0631\u0643 \u0627\u0644\u062D\u0627\u0644\u064A",null,"Current"],"biz.due":["\u0627\u0644\u0625\u064A\u062C\u0627\u0631 \u0628\u0639\u062F {n} \u064A\u0648\u0645",null,"rent due in {n} d"],"biz.needrep":["\u0633\u0645\u0639\u0629 {n}",null,"Reputation {n}"],"biz.staff":["\u0627\u0644\u0639\u0645\u0627\u0644",null,"Staff"],"biz.finance":["\u0627\u0644\u062A\u0645\u0648\u064A\u0644",null,"Finance"],"biz.skills":["\u0627\u0644\u0645\u0647\u0627\u0631\u0627\u062A",null,"Skills"],"biz.nosp":["\u0644\u0627 \u062A\u0643\u0641\u064A \u0646\u0642\u0627\u0637 \u0627\u0644\u0645\u0647\u0627\u0631\u0629.",null,"Not enough skill points."],"biz.ach":["\u0627\u0644\u0625\u0646\u062C\u0627\u0632\u0627\u062A",null,"Achievements"],"biz.ledger":["\u062F\u0641\u062A\u0631 \u0627\u0644\u062D\u0633\u0627\u0628\u0627\u062A",null,"Ledger"],"prem.home":["\u0632\u064A\u0627\u0631\u0627\u062A \u0645\u0646\u0632\u0644\u064A\u0629",null,"Home visits"],"prem.stall":["\u0643\u0634\u0643 \u0641\u064A \u0627\u0644\u0633\u0648\u0642",null,"Market stall"],"prem.workshop":["\u0648\u0631\u0634\u0629 \u063A\u0633\u064A\u0644",null,"Wash workshop"],"prem.centre":["\u0645\u0631\u0643\u0632 \u0627\u0644\u0639\u0646\u0627\u064A\u0629 \u0628\u0627\u0644\u0633\u062C\u0627\u062F",null,"Rug-care centre"],"premd.home":["\u062A\u063A\u0633\u0644 \u0641\u064A \u062D\u0648\u0634 \u0627\u0644\u0632\u0628\u0648\u0646. \u0637\u0644\u0628\u0627\u0646 \u0641\u064A \u0627\u0644\u064A\u0648\u0645.",null,"You work in the customer's courtyard. Two bookings a day."],"premd.stall":["\u0645\u0643\u0627\u0646 \u0645\u0633\u0642\u0648\u0641 \u0648\u062A\u062E\u0632\u064A\u0646\u060C \u0648\u064A\u0641\u062A\u062D \u0633\u0648\u0642 \u0627\u0644\u0633\u062C\u0627\u062F. \u062B\u0644\u0627\u062B\u0629 \u0637\u0644\u0628\u0627\u062A.",null,"Covered space with storage; opens the rug market. Three bookings."],"premd.workshop":["\u062D\u0648\u0636 \u063A\u0633\u064A\u0644 \u0648\u062D\u0648\u0627\u0645\u0644 \u062A\u062C\u0641\u064A\u0641 \u0648\u0639\u0645\u0627\u0644. \u0623\u0631\u0628\u0639\u0629 \u0637\u0644\u0628\u0627\u062A.",null,"Wash bay, drying racks and staff. Four bookings."],"premd.centre":["\u0635\u0627\u0644\u0629 \u0639\u0631\u0636 \u062A\u062C\u0630\u0628 \u0645\u0634\u062A\u0631\u064A\u0646 \u0623\u0643\u062B\u0631. \u062E\u0645\u0633\u0629 \u0637\u0644\u0628\u0627\u062A.",null,"A showroom that draws more buyers. Five bookings."],"staff.helper":["\u0635\u0628\u064A \u0645\u0633\u0627\u0639\u062F",null,"Apprentice"],"staff.cleaner":["\u063A\u0633\u0651\u0627\u0644 \u0645\u062A\u0645\u0631\u0633",null,"Trained cleaner"],"staffd.helper":["\u064A\u0646\u062C\u0632 \u0637\u0644\u0628\u0627\u064B \u0635\u063A\u064A\u0631\u0627\u064B \u0643\u0644 \u064A\u0648\u0645 \u0648\u064A\u062A\u0639\u0644\u0645 \u0645\u0639 \u0627\u0644\u0648\u0642\u062A. \u0627\u0644\u0623\u062C\u0631 {w} \u064A\u0648\u0645\u064A\u0627\u064B.",null,"Does one small job a day and learns over time. Wage {w} a day."],"staffd.cleaner":["\u064A\u0646\u062C\u0632 \u0637\u0644\u0628\u0627\u064B \u0645\u062A\u0648\u0633\u0637\u0627\u064B \u0643\u0644 \u064A\u0648\u0645 \u0628\u062C\u0648\u062F\u0629 \u0623\u0639\u0644\u0649. \u0627\u0644\u0623\u062C\u0631 {w} \u064A\u0648\u0645\u064A\u0627\u064B.",null,"Does one medium job a day at higher quality. Wage {w} a day."],"staff.fire":["\u0627\u0633\u062A\u063A\u0646\u0627\u0621",null,"Let go"],"staff.need":["\u064A\u062D\u062A\u0627\u062C \u0648\u0631\u0634\u0629",null,"Needs a workshop"],"fin.sandouq":["\u0627\u0644\u0635\u0646\u062F\u0648\u0642",null,"Sandouq (savings circle)"],"fin.sandouqd":["{m} \u062A\u062C\u0627\u0631 \u064A\u062F\u0641\u0639 \u0643\u0644\u064C\u0651 {n} \u0645\u0639 \u0643\u0644 \u0625\u064A\u062C\u0627\u0631\u060C \u0648\u064A\u0633\u062A\u0644\u0645 \u0648\u0627\u062D\u062F \u0645\u0646\u0647\u0645 {tot} \u0641\u064A \u062F\u0648\u0631\u0647. \u062A\u0645\u0648\u064A\u0644 \u0628\u0644\u0627 \u0641\u0648\u0627\u0626\u062F.",null,"{m} traders each pay {n} every rent period; one member collects {tot} on their turn. Interest-free finance."],"fin.sandouqs":["\u062F\u0641\u0639\u062A {p} \u0645\u0646 {m} \u2022 \u062F\u0648\u0631\u0643 \u0639\u0646\u062F \u0627\u0644\u0642\u0633\u0637 {k}",null,"Paid {p} of {m} \u2022 your turn at share {k}"],"fin.join":["\u0627\u0646\u0636\u0645",null,"Join"],"fin.received":["\u0627\u0633\u062A\u0644\u0645\u062A \u062F\u0648\u0631\u0643",null,"Collected"],"fin.insurance":["\u062A\u0623\u0645\u064A\u0646 \u0627\u0644\u0633\u062C\u0627\u062F \u0641\u064A \u0627\u0644\u0639\u0647\u062F\u0629",null,"Rugs-in-care insurance"],"fin.insuranced":["{n} \u0645\u0639 \u0643\u0644 \u0625\u064A\u062C\u0627\u0631\u060C \u0648\u064A\u063A\u0637\u064A \u0667\u0660\u066A \u0645\u0646 \u062A\u0639\u0648\u064A\u0636\u0627\u062A \u0627\u0644\u062A\u0644\u0641.",null,"{n} every rent period; covers 70% of damage claims."],"fin.buy":["\u0627\u0634\u062A\u0631\u0643",null,"Insure"],"fin.cancel":["\u0623\u0644\u063A\u0650",null,"Cancel"],"brand.ar":["\u0627\u0644\u0627\u0633\u0645 \u0628\u0627\u0644\u0639\u0631\u0628\u064A\u0629",null,"Arabic name"],"brand.en":["\u0627\u0644\u0627\u0633\u0645 \u0628\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629",null,"English name"],"brand.icon":["\u0627\u0644\u0631\u0645\u0632",null,"Icon"],"brand.palette":["\u0627\u0644\u0623\u0644\u0648\u0627\u0646",null,"Colours"],"brand.sign":["\u0634\u0643\u0644 \u0627\u0644\u0644\u0627\u0641\u062A\u0629",null,"Sign shape"],"skill.fibre":["\u062A\u0645\u064A\u064A\u0632 \u0627\u0644\u0623\u0644\u064A\u0627\u0641",null,"Fibre identification"],"skill.diagnosis":["\u062A\u0634\u062E\u064A\u0635 \u0627\u0644\u0628\u0642\u0639",null,"Stain diagnosis"],"skill.acidrinse":["\u0627\u0644\u0634\u0637\u0641 \u0627\u0644\u062D\u0645\u0636\u064A",null,"Acid rinse"],"skill.haggle":["\u0627\u0644\u0645\u0633\u0627\u0648\u0645\u0629",null,"Negotiation"],"skill.marketing":["\u0627\u0644\u062A\u0633\u0648\u064A\u0642",null,"Marketing"],"skill.suppliers":["\u0639\u0644\u0627\u0642\u0627\u062A \u0627\u0644\u0645\u0648\u0631\u0651\u062F\u064A\u0646",null,"Supplier relations"],"skill.upkeep":["\u0635\u064A\u0627\u0646\u0629 \u0627\u0644\u0645\u0639\u062F\u0627\u062A",null,"Equipment upkeep"],"skill.drying":["\u062A\u0642\u062F\u064A\u0631 \u0627\u0644\u062A\u062C\u0641\u064A\u0641",null,"Drying forecast"],"skilld.fibre":["\u062A\u0639\u0631\u0641 \u0627\u0644\u062E\u0627\u0645\u0629 \u0628\u062F\u0642\u0629 \u0642\u0628\u0644 \u0642\u0628\u0648\u0644 \u0627\u0644\u0637\u0644\u0628.",null,"See the exact fibre before you accept a job."],"skilld.diagnosis":["\u062A\u0639\u0631\u0641 \u0646\u0648\u0639 \u0643\u0644 \u0628\u0642\u0639\u0629 \u0648\u0627\u0644\u0645\u0627\u062F\u0629 \u0627\u0644\u0623\u0646\u0633\u0628 \u0644\u0647\u0627.",null,"See each stain type and the best product for it."],"skilld.acidrinse":["\u064A\u0641\u062A\u062D \u0645\u0627\u062F\u0629 \u0627\u0644\u0634\u0637\u0641 \u0627\u0644\u062D\u0645\u0636\u064A \u0641\u064A \u0627\u0644\u0645\u062A\u062C\u0631.",null,"Unlocks the acid rinse in the store."],"skilld.haggle":["\u062A\u0631\u0649 \u0623\u0642\u0635\u0649 \u0645\u0627 \u064A\u062F\u0641\u0639\u0647 \u0627\u0644\u0632\u0628\u0648\u0646.",null,"See the customer's real ceiling."],"skilld.marketing":["\u0637\u0644\u0628 \u0625\u0636\u0627\u0641\u064A \u0643\u0644 \u064A\u0648\u0645.",null,"One extra booking every day."],"skilld.suppliers":["\u062E\u0635\u0645 \u0661\u0665\u066A \u0639\u0644\u0649 \u0627\u0644\u0645\u0648\u0627\u062F.",null,"15% off supplies."],"skilld.upkeep":["\u0627\u0644\u0645\u0627\u0643\u064A\u0646\u0629 \u062A\u0633\u062E\u0646 \u0648\u062A\u062A\u0622\u0643\u0644 \u0623\u0628\u0637\u0623.",null,"The machine heats and wears more slowly."],"skilld.drying":["\u062A\u0631\u0649 \u0633\u0627\u0639\u0627\u062A \u0627\u0644\u062A\u062C\u0641\u064A\u0641 \u0627\u0644\u0645\u062A\u0648\u0642\u0639\u0629 \u0644\u0643\u0644 \u0637\u0631\u064A\u0642\u0629.",null,"See expected drying hours for each method."],"track.household":["\u0627\u0644\u0623\u0633\u0631",null,"Households"],"track.premium":["\u0623\u0635\u062D\u0627\u0628 \u0627\u0644\u0633\u062C\u0627\u062F \u0627\u0644\u062B\u0645\u064A\u0646",null,"Premium owners"],"track.commercial":["\u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u0627\u0644\u062A\u062C\u0627\u0631\u064A\u0648\u0646",null,"Commercial clients"],"track.community":["\u0623\u0647\u0644 \u0627\u0644\u062D\u064A",null,"Neighbourhood"],"rank.0":["\u0645\u0628\u062A\u062F\u0626",null,"Beginner"],"rank.1":["\u0635\u0628\u064A",null,"Apprentice"],"rank.2":["\u063A\u0633\u0651\u0627\u0644",null,"Washer"],"rank.3":["\u0623\u0633\u0637\u0649",null,"Craftsman"],"rank.4":["\u0645\u0639\u0644\u0651\u0645",null,"Master"],"rank.5":["\u062A\u0627\u062C\u0631",null,"Merchant"],"rank.6":["\u0643\u0628\u064A\u0631 \u0627\u0644\u062A\u062C\u0627\u0631","\u0634\u064A\u062E \u0627\u0644\u0633\u0648\u0642","Market Master"],"ach.first":["\u0623\u0648\u0644 \u0633\u062C\u0627\u062F\u0629",null,"First rug"],"ach.five":["\u062A\u062D\u0641\u0629: 95 \u0641\u0623\u0643\u062B\u0631",null,"Masterpiece: 95 or more"],"ach.ten":["\u0639\u0634\u0631 \u0633\u062C\u0627\u062F\u0627\u062A",null,"Ten rugs"],"ach.shop":["\u0623\u0648\u0644 \u0645\u0642\u0631",null,"First premises"],"ach.sold":["\u0623\u0648\u0644 \u0628\u064A\u0639\u0629",null,"First sale"],"ach.master":["\u0634\u064A\u062E \u0627\u0644\u0633\u0648\u0642",null,"Market Master"],"tx.start":["\u0631\u0623\u0633 \u0627\u0644\u0645\u0627\u0644",null,"Starting capital"],"tx.job":["\u063A\u0633\u064A\u0644",null,"Job"],"tx.claim":["\u062A\u0639\u0648\u064A\u0636",null,"Claim"],"tx.fuel":["\u0648\u0642\u0648\u062F",null,"Fuel"],"tx.power":["\u0643\u0647\u0631\u0628\u0627\u0621",null,"Power"],"tx.wage":["\u0623\u062C\u0631",null,"Wage"],"tx.staffjob":["\u0634\u063A\u0644 \u0627\u0644\u0639\u0645\u0627\u0644",null,"Staff job"],"tx.rent":["\u0625\u064A\u062C\u0627\u0631",null,"Rent"],"tx.insurance":["\u062A\u0623\u0645\u064A\u0646",null,"Insurance"],"tx.sandouq":["\u0627\u0644\u0635\u0646\u062F\u0648\u0642",null,"Sandouq"],"tx.supplies":["\u0645\u0648\u0627\u062F",null,"Supplies"],"tx.equipment":["\u0645\u0639\u062F\u0627\u062A",null,"Equipment"],"tx.service":["\u0635\u064A\u0627\u0646\u0629",null,"Service"],"tx.deposit":["\u0639\u0631\u0628\u0648\u0646 \u0648\u0625\u064A\u062C\u0627\u0631",null,"Deposit + rent"],"tx.hire":["\u062A\u0648\u0638\u064A\u0641",null,"Hiring"],"tx.brand":["\u062A\u063A\u064A\u064A\u0631 \u0627\u0644\u0647\u0648\u064A\u0629",null,"Rebrand"],"tx.stock":["\u0634\u0631\u0627\u0621 \u0633\u062C\u0627\u062F",null,"Rug stock"],"tx.sale":["\u0628\u064A\u0639 \u0633\u062C\u0627\u062F\u0629",null,"Rug sale"],"tx.change":["\u0628\u0627\u0642\u064D \u0632\u0627\u0626\u062F",null,"Over-change"],"rep.staff":["\u062F\u062E\u0644 \u0627\u0644\u0639\u0645\u0627\u0644",null,"Staff income"],"rep.wages":["\u0627\u0644\u0623\u062C\u0648\u0631",null,"Wages"],"rep.rent":["\u0627\u0644\u0625\u064A\u062C\u0627\u0631",null,"Rent"],"rep.insurance":["\u0627\u0644\u062A\u0623\u0645\u064A\u0646",null,"Insurance"],"rep.sandouq":["\u0642\u0633\u0637 \u0627\u0644\u0635\u0646\u062F\u0648\u0642",null,"Sandouq share"],"rep.payout":["\u0627\u0633\u062A\u0644\u0627\u0645 \u0627\u0644\u0635\u0646\u062F\u0648\u0642",null,"Sandouq payout"],"rep.missed":["\u0644\u0645 \u062A\u062F\u0641\u0639 \u0627\u0644\u0625\u064A\u062C\u0627\u0631! \u0625\u0646 \u062A\u0643\u0631\u0631 \u0630\u0644\u0643 \u0633\u062A\u064F\u062E\u0644\u064A \u0627\u0644\u0645\u062D\u0644.",null,"Rent unpaid! Miss it again and you lose the premises."],"rep.evicted":["\u0623\u064F\u062E\u0644\u064A\u062A \u0645\u0646 \u0627\u0644\u0645\u062D\u0644 \u0648\u0639\u062F\u062A \u0644\u0644\u0632\u064A\u0627\u0631\u0627\u062A \u0627\u0644\u0645\u0646\u0632\u0644\u064A\u0629.",null,"You were evicted and are back to home visits."],"rep.quit":["\u062A\u0631\u0643 \u0623\u062D\u062F \u0627\u0644\u0639\u0645\u0627\u0644 \u0627\u0644\u0639\u0645\u0644 \u0644\u0623\u0646\u0643 \u0644\u0645 \u062A\u062F\u0641\u0639 \u0623\u062C\u0631\u0647.",null,"A worker left because you could not pay the wage."],"season.cool":["\u0634\u062A\u0627\u0621 \u062C\u0627\u0641",null,"Cool dry season"],"season.hot":["\u0635\u064A\u0641 \u062C\u0627\u0641",null,"Hot dry season"],"season.prerain":["\u062D\u0631 \u0645\u0627 \u0642\u0628\u0644 \u0627\u0644\u062E\u0631\u064A\u0641",null,"Pre-rain heat"],"season.rainy":["\u0627\u0644\u062E\u0631\u064A\u0641 (\u0645\u0648\u0633\u0645 \u0627\u0644\u0623\u0645\u0637\u0627\u0631)",null,"Rainy season"],"weather.clear":["\u0635\u062D\u0648",null,"Clear"],"weather.dust":["\u0647\u0628\u0648\u0628",null,"Dust storm"],"weather.rain":["\u0645\u0637\u0631",null,"Rain"],"weatherd.dust":["\u0627\u0644\u0647\u0628\u0648\u0628 \u064A\u0639\u064A\u062F \u0627\u0644\u063A\u0628\u0627\u0631 \u0639\u0644\u0649 \u0645\u0627 \u064A\u062C\u0641 \u0641\u064A \u0627\u0644\u062E\u0627\u0631\u062C.",null,"A dust storm puts dust back on anything drying outside."],"weatherd.rain":["\u0627\u0644\u0645\u0637\u0631 \u064A\u0645\u0646\u0639 \u0627\u0644\u0634\u0645\u0633 \u0648\u064A\u0637\u064A\u0644 \u0627\u0644\u062A\u062C\u0641\u064A\u0641.",null,"Rain rules out sun drying and slows everything."],"occ.preEid":["\u0632\u062D\u0645\u0629 \u0645\u0627 \u0642\u0628\u0644 \u0627\u0644\u0639\u064A\u062F",null,"Pre-Eid rush"],"occ.ramadan":["\u0631\u0645\u0636\u0627\u0646",null,"Ramadan"],"occ.eid":["\u0627\u0644\u0639\u064A\u062F",null,"Eid"],"occ.preAdha":["\u0642\u0628\u0644 \u0639\u064A\u062F \u0627\u0644\u0623\u0636\u062D\u0649",null,"Before Eid al-Adha"],"ev.powercut":["\u0642\u0637\u0639 \u0643\u0647\u0631\u0628\u0627\u0621 \u0627\u0644\u064A\u0648\u0645: \u0627\u0644\u0623\u062F\u0648\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u0645\u062A\u0648\u0642\u0641\u0629 \u062F\u0648\u0646 \u0645\u0648\u0644\u0651\u062F.",null,"Power cut today: electric tools are off without a generator."],"ev.watercut":["\u0642\u0637\u0639 \u0645\u0627\u0621 \u0627\u0644\u064A\u0648\u0645: \u0662\u0665 \u0644\u062A\u0631\u0627\u064B \u0641\u0642\u0637 \u0644\u0643\u0644 \u0633\u062C\u0627\u062F\u0629 \u062F\u0648\u0646 \u062E\u0632\u0627\u0646.",null,"Water cut today: only 25 L per rug without a tank."],"ev.discount":["\u0623\u0633\u0628\u0648\u0639 \u062E\u0635\u0645 \u0639\u0646\u062F \u0627\u0644\u0645\u0648\u0631\u0651\u062F: \u0627\u0644\u0645\u0648\u0627\u062F \u0623\u0631\u062E\u0635 \u0662\u0665\u066A \u0627\u0644\u064A\u0648\u0645.",null,"Supplier discount: supplies are 25% cheaper today."],"ev.referral":["\u062C\u0627\u0631 \u0645\u062F\u062D \u0634\u063A\u0644\u0643: \u0637\u0644\u0628\u0627\u062A \u0623\u0643\u062B\u0631 \u0627\u0644\u064A\u0648\u0645.",null,"A neighbour praised your work: more bookings today."],"ev.puncture":["\u0625\u0637\u0627\u0631 \u0627\u0644\u0631\u0643\u0634\u0629 \u0645\u062B\u0642\u0648\u0628: \u0627\u0644\u0645\u0634\u0627\u0648\u064A\u0631 \u062A\u0623\u062E\u0630 \u0636\u0639\u0641 \u0627\u0644\u0648\u0642\u062A.",null,"Tuk-tuk puncture: trips take twice as long."],"req.nochem":["\u0628\u0644\u0627 \u0645\u0648\u0627\u062F \u0642\u0644\u0648\u064A\u0629 \u0642\u0648\u064A\u0629",null,"No strong alkaline products"],"req.savewater":["\u0627\u0642\u062A\u0635\u062F \u0641\u064A \u0627\u0644\u0645\u0627\u0621","\u0627\u0642\u062A\u0635\u062F \u0641\u064A \u0627\u0644\u0645\u0648\u064A\u0629","Go easy on water"],"req.gentle":["\u063A\u0633\u064A\u0644 \u0631\u0641\u064A\u0642 \u0628\u0644\u0627 \u0645\u0627\u0621 \u062D\u0627\u0631",null,"Gentle wash, no hot water"],"req.stainfree":["\u0623\u0632\u0644 \u0627\u0644\u0628\u0642\u0639 \u062A\u0645\u0627\u0645\u0627\u064B",null,"Remove the stains completely"],"req.dryfast":["\u062A\u062C\u0641\u064A\u0641 \u0633\u0631\u064A\u0639",null,"Dry it fast"],"req.tidy":["\u0644\u0627 \u062A\u0631\u0634\u0651 \u0627\u0644\u0623\u0631\u0636\u064A\u0629",null,"Keep the floor dry"],"mat.polypropylene":["\u0628\u0648\u0644\u064A \u0628\u0631\u0648\u0628\u0644\u064A\u0646",null,"Polypropylene"],"mat.polyester":["\u0628\u0648\u0644\u064A\u0633\u062A\u0631",null,"Polyester"],"mat.cotton":["\u0642\u0637\u0646 \u0645\u0646\u0633\u0648\u062C",null,"Cotton flatweave"],"mat.wool":["\u0635\u0648\u0641",null,"Wool"],"mat.handwoven":["\u064A\u062F\u0648\u064A \u062A\u0642\u0644\u064A\u062F\u064A",null,"Handwoven"],"mat.shag":["\u0648\u0628\u0631 \u0637\u0648\u064A\u0644",null,"Shag pile"],"matguess.syn":["\u0635\u0646\u0627\u0639\u064A \u0639\u0644\u0649 \u0627\u0644\u0623\u063A\u0644\u0628",null,"Probably synthetic"],"matguess.nat":["\u0637\u0628\u064A\u0639\u064A \u0639\u0644\u0649 \u0627\u0644\u0623\u063A\u0644\u0628",null,"Probably natural fibre"],"stain.tea":["\u0634\u0627\u064A",null,"Tea"],"stain.grease":["\u062F\u0647\u0648\u0646",null,"Grease"],"stain.juice":["\u0639\u0635\u064A\u0631",null,"Juice"],"stain.ink":["\u062D\u0628\u0631",null,"Ink"],"stain.henna":["\u062D\u0646\u0651\u0629",null,"Henna"],"stain.protein":["\u062D\u0644\u064A\u0628 \u0648\u0637\u0639\u0627\u0645",null,"Milk / food"],"stain.old":["\u0628\u0642\u0639\u0629 \u0642\u062F\u064A\u0645\u0629",null,"Old stain"],"size.prayer":["\u0633\u062C\u0627\u062F\u0629 \u0635\u0644\u0627\u0629",null,"Prayer rug"],"size.small":["\u0635\u063A\u064A\u0631\u0629",null,"Small"],"size.runner":["\u0645\u0645\u0631",null,"Runner"],"size.medium":["\u0645\u062A\u0648\u0633\u0637\u0629",null,"Medium"],"size.large":["\u0643\u0628\u064A\u0631\u0629",null,"Large"],"size.hall":["\u0635\u0627\u0644\u0629",null,"Hall rug"],"pat.medallion":["\u0646\u0642\u0634 \u0627\u0644\u062C\u0627\u0645\u0629",null,"Medallion"],"pat.kilim":["\u0643\u0644\u064A\u0645",null,"Kilim"],"pat.geo":["\u0647\u0646\u062F\u0633\u064A \u062D\u062F\u064A\u062B",null,"Modern geometric"],"pat.prayer":["\u0645\u062D\u0631\u0627\u0628",null,"Mihrab"],"pat.stripes":["\u0645\u0642\u0644\u0651\u0645",null,"Striped"],"pat.bursh":["\u0628\u064F\u0631\u0634",null,"Bursh mat"],"pat.floral":["\u0645\u0634\u062C\u0651\u0631",null,"Floral"],"arch.budget":["\u0623\u0633\u0631\u0629 \u0645\u0642\u062A\u0635\u062F\u0629",null,"Budget household"],"arch.family":["\u0623\u0633\u0631\u0629 \u062A\u0633\u062A\u0639\u062F \u0644\u0645\u0646\u0627\u0633\u0628\u0629",null,"Family before a gathering"],"arch.professional":["\u0645\u0648\u0638\u0641 \u0645\u0634\u063A\u0648\u0644",null,"Busy professional"],"arch.repeat":["\u0632\u0628\u0648\u0646 \u062F\u0627\u0626\u0645",null,"Regular customer"],"arch.collector":["\u0645\u0642\u062A\u0646\u064A \u0633\u062C\u0627\u062F",null,"Collector"],"arch.office":["\u0645\u062F\u064A\u0631 \u0645\u0643\u062A\u0628",null,"Office manager"],"arch.hotel":["\u0645\u062F\u064A\u0631 \u0646\u064F\u0632\u0644",null,"Guesthouse manager"],"arch.mosque":["\u0644\u062C\u0646\u0629 \u0627\u0644\u0645\u0633\u062C\u062F",null,"Mosque committee"],"story.budget":["\u0633\u062C\u0627\u062F\u0629 \u063A\u0631\u0641\u0629 \u0627\u0644\u0645\u0639\u064A\u0634\u0629 \u0644\u0623\u0633\u0631\u0629 \u062A\u062D\u0633\u0628 \u0643\u0644 \u062C\u0646\u064A\u0647.",null,"The living-room rug of a family that counts every pound."],"story.family":["\u0641\u064F\u0631\u0634\u062A \u0644\u0627\u0633\u062A\u0642\u0628\u0627\u0644 \u0627\u0644\u0636\u064A\u0648\u0641.",null,"Laid out to welcome guests."],"story.professional":["\u0633\u062C\u0627\u062F\u0629 \u0634\u0642\u0629 \u062D\u062F\u064A\u062B\u0629 \u0644\u0635\u0627\u062D\u0628 \u0648\u0642\u062A\u0647 \u0636\u064A\u0642.",null,"From a modern flat whose owner has no time."],"story.repeat":["\u0632\u0628\u0648\u0646 \u064A\u0639\u0648\u062F \u0625\u0644\u064A\u0643 \u0644\u0623\u0646\u0647 \u064A\u062B\u0642 \u0628\u0634\u063A\u0644\u0643.",null,"A customer who returns because they trust your work."],"story.collector":["\u0642\u0637\u0639\u0629 \u062B\u0645\u064A\u0646\u0629 \u0645\u0646 \u0645\u062C\u0645\u0648\u0639\u0629 \u062E\u0627\u0635\u0629.",null,"A valued piece from a private collection."],"story.office":["\u0633\u062C\u0627\u062F\u0629 \u0645\u062F\u062E\u0644 \u0645\u0643\u062A\u0628 \u064A\u0645\u0631 \u0639\u0644\u064A\u0647\u0627 \u0627\u0644\u0646\u0627\u0633 \u0637\u0648\u0627\u0644 \u0627\u0644\u064A\u0648\u0645.",null,"An office entrance rug walked on all day."],"story.hotel":["\u0645\u0646 \u0628\u0647\u0648 \u0646\u064F\u0632\u0644 \u064A\u0633\u062A\u0642\u0628\u0644 \u0627\u0644\u0645\u0633\u0627\u0641\u0631\u064A\u0646.",null,"From a guesthouse lobby."],"story.mosque":["\u0645\u0646 \u0633\u062C\u0627\u062F \u0627\u0644\u0645\u0633\u062C\u062F\u060C \u063A\u064F\u0633\u0644\u062A \u0628\u0639\u0646\u0627\u064A\u0629.",null,"From the mosque, washed with care."],"dist.nakheel":["\u062D\u064A \u0627\u0644\u0646\u062E\u064A\u0644",null,"Al-Nakheel quarter"],"dist.souq":["\u0633\u0648\u0642 \u0627\u0644\u0638\u0644\u0627\u0644",null,"Shade Market"],"dist.abraj":["\u0623\u0628\u0631\u0627\u062C \u0627\u0644\u0645\u0644\u062A\u0642\u0649",null,"Confluence Towers"],"dist.wersha":["\u062D\u064A \u0627\u0644\u0648\u0631\u0634",null,"Workshop district"],"dist.daffa":["\u0636\u0641\u0629 \u0627\u0644\u0646\u0647\u0631",null,"Riverside"],"dist.atraf":["\u0627\u0644\u0623\u0637\u0631\u0627\u0641",null,"The outskirts"],"showroom.title":["\u0635\u0627\u0644\u0629 \u0644\u064E\u0645\u0652\u0639\u0629 \u0644\u0644\u0639\u0631\u0636","\u0635\u0627\u0644\u0629 \u0644\u064E\u0645\u0652\u0639\u0629","Lamaa Showroom"],"showroom.myWork":["\u0645\u0639\u0631\u0636 \u0623\u0639\u0645\u0627\u0644\u064A","\u0634\u063A\u0644\u064A","My Work"],"showroom.market":["\u0633\u0648\u0642 \u0627\u0644\u0635\u0627\u0644\u0629","\u0627\u0644\u0633\u0648\u0642","Market"],"showroom.wardrobe":["\u0627\u0644\u062E\u0632\u0627\u0646\u0629","\u0627\u0644\u062F\u0648\u0644\u0627\u0628","Wardrobe"],"showroom.community":["\u0645\u0639\u0631\u0636 \u0627\u0644\u0645\u062C\u062A\u0645\u0639","\u0634\u063A\u0644 \u0627\u0644\u0646\u0627\u0633","Community"],"showroom.before":["\u0642\u0628\u0644",null,"Before"],"showroom.after":["\u0628\u0639\u062F",null,"After"],"showroom.watch":["\u0634\u0627\u0647\u062F \u0627\u0644\u062A\u0627\u064A\u0645 \u0644\u0627\u0628\u0633","\u0634\u0648\u0641 \u0627\u0644\u063A\u0633\u064A\u0644","Watch time-lapse"],"showroom.sell":["\u0627\u0639\u0631\u0636\u0647\u0627 \u0644\u0644\u0628\u064A\u0639","\u0628\u064A\u0639\u0647\u0627","List for sale"],"showroom.sold":["\u0628\u0650\u064A\u0639\u062A","\u0627\u062A\u0628\u0627\u0639\u062A","Sold"],"showroom.golden":["\u0627\u0644\u062C\u0646\u0627\u062D \u0627\u0644\u0630\u0647\u0628\u064A","\u0627\u0644\u062C\u0646\u0627\u062D \u0627\u0644\u062F\u0647\u0628\u064A","Golden Wing"],"showroom.empty":["\u0644\u0645 \u062A\u064F\u0643\u0645\u0644 \u0623\u064A \u0633\u062C\u0627\u062F\u0629 \u0628\u0639\u062F\u060C \u0644\u0646\u0628\u062F\u0623!","\u0644\u0633\u0647 \u0645\u0627 \u063A\u0633\u0644\u062A \u0648\u0644\u0627 \u0633\u062C\u0627\u062F\u0629\u060C \u064A\u0644\u0627 \u0646\u0628\u062F\u0623!","No rugs finished yet \u2014 let's get started!"],"showroom.nomarket":["\u0627\u0634\u062A\u0631\u0650 \u0633\u062C\u0627\u062F\u0629 \u0645\u0633\u062A\u0639\u0645\u0644\u0629 \u0648\u0627\u063A\u0633\u0644\u0647\u0627 \u0644\u062A\u0639\u0631\u0636\u0647\u0627 \u0647\u0646\u0627.",null,"Buy a used rug and clean it to list it here."],"showroom.wardrobed":["\u0623\u0632\u064A\u0627\u0621 \u0648\u0623\u0644\u0648\u0627\u0646 \u0644\u0644\u0623\u062F\u0648\u0627\u062A. \u0645\u062E\u0637\u0637 \u0644\u0625\u0635\u062F\u0627\u0631 \u0642\u0627\u062F\u0645.",null,"Outfits and tool colours. Planned for a later release."],"showroom.communityd":["\u0623\u0639\u0645\u0627\u0644 \u0627\u0644\u0644\u0627\u0639\u0628\u064A\u0646 \u0627\u0644\u0622\u062E\u0631\u064A\u0646 \u0648\u0627\u0644\u0633\u062C\u0627\u062F\u0629 \u0627\u0644\u064A\u0648\u0645\u064A\u0629. \u064A\u062D\u062A\u0627\u062C \u062D\u0641\u0638\u0627\u064B \u0633\u062D\u0627\u0628\u064A\u0627\u064B\u060C \u0645\u062E\u0637\u0637 \u0644\u0625\u0635\u062F\u0627\u0631 \u0642\u0627\u062F\u0645.",null,"Other players' work and the daily rug. Needs cloud saves; planned for a later release."],"showroom.score":["\u0627\u0644\u062F\u0631\u062C\u0629 {n}",null,"Score {n}"],"showroom.customer":["\u0627\u0644\u0632\u0628\u0648\u0646",null,"Customer"],"showroom.owned":["\u0645\u0646 \u0645\u062E\u0632\u0648\u0646\u0643",null,"From your own stock"],"tl.export":["\u062A\u0635\u062F\u064A\u0631 \u0641\u064A\u062F\u064A\u0648",null,"Export video"],"tl.recording":["\u064A\u064F\u0633\u062C\u064E\u0651\u0644 \u0627\u0644\u0641\u064A\u062F\u064A\u0648\u2026",null,"Recording\u2026"],"tl.saved":["\u062D\u064F\u0641\u0638 \u0627\u0644\u0641\u064A\u062F\u064A\u0648.",null,"Video saved."],"tl.unsupported":["\u0627\u0644\u062A\u0635\u062F\u064A\u0631 \u063A\u064A\u0631 \u0645\u062F\u0639\u0648\u0645 \u0639\u0644\u0649 \u0647\u0630\u0627 \u0627\u0644\u062C\u0647\u0627\u0632.",null,"Export is not supported on this device."]};var hu=["ar","ar-SD","en"];var py={ar:[0,2],"ar-SD":[1,0,2],en:[2,0]},Ct={ui:"ar",dlg:"ar-SD",sub:"off",digits:"latn"};function Ta(n){Object.assign(Ct,n),typeof document<"u"&&(document.documentElement.lang=Ct.ui,document.documentElement.dir=Ct.ui==="en"?"ltr":"rtl")}function my(n,e){let t=Vf[n];if(!t)return null;for(let i of py[e])if(t[i])return t[i];return null}function gy(n,e){return e?n.replace(/\{(\w+)\}/g,(t,i)=>e[i]!==void 0?e[i]:t):n}function cu(n,e,t){let i=my(e,n);return i===null?e:gy(i,t)}var C=(n,e)=>cu(Ct.ui,n,e);function Fn(n,e){let t=cu(Ct.dlg,n,e),i=Ct.sub!=="off"&&Ct.sub!==Ct.dlg?cu(Ct.sub,n,e):null;return{text:t,sub:i&&i!==t?i:null,rtl:Ct.dlg!=="en"}}var xy="\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669";function qe(n,e=0){let t=Number(n).toLocaleString("en-US",{minimumFractionDigits:e,maximumFractionDigits:e});return Ct.ui!=="en"&&Ct.digits==="arab"&&(t=t.replace(/\d/g,i=>xy[i]).replace(/,/g,"\u066C").replace(".","\u066B")),t}var at=n=>Ct.ui==="en"?`SDG ${qe(n)}`:`${qe(n)} \u062C.\u0633`;function ql(n,e){let t="many";return Ct.ui==="en"?t=n===1?"one":"many":n===1?t="one":n===2?t="two":n%100>=3&&n%100<=10&&(t="few"),C(`${e}.${t}`,{n:qe(n)})}function Wf(n){let e=Ct.ui==="en"?"en-GB":"ar-EG",t=Ct.ui!=="en"&&Ct.digits==="arab"?"arab":"latn";try{let i=new Intl.DateTimeFormat(`${e}-u-nu-${t}`,{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"}).format(n),s=new Intl.DateTimeFormat(`${Ct.ui==="en"?"en":"ar-SA"}-u-ca-islamic-umalqura-nu-${t}`,{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"}).format(n);return{g:i,h:s}}catch{return{g:n.toISOString().slice(0,10),h:""}}}var dt=null,ji,uu;var Xf,qf,Ea,Aa;var Yf,$l,Jl=null,Kl=!0,Zl=0,Yl=[220,261.6,293.7,329.6,392,440,523.3,587.3];function $f(){if(dt||!Kl)return;let n=window.AudioContext||window.webkitAudioContext;if(!n)return;dt=new n,ji=dt.createGain(),ji.gain.value=.7,ji.connect(dt.destination),uu=dt.createBuffer(1,dt.sampleRate*2,dt.sampleRate);let e=uu.getChannelData(0);for(let s=0;s<e.length;s++)e[s]=Math.random()*2-1;let t=(s,r,a)=>{let o=dt.createBufferSource();o.buffer=uu,o.loop=!0;let l=dt.createBiquadFilter();l.type=s,l.frequency.value=r,l.Q.value=a;let c=dt.createGain();return c.gain.value=0,o.connect(l),l.connect(c),c.connect(ji),o.start(),[l,c]};[qf,Xf]=t("bandpass",1800,.8),[,Yf]=t("highpass",3500,.5),Ea=dt.createOscillator(),Ea.type="sawtooth",Ea.frequency.value=55;let i=dt.createBiquadFilter();i.type="lowpass",i.frequency.value=320,Aa=dt.createGain(),Aa.gain.value=0,Ea.connect(i),i.connect(Aa),Aa.connect(ji),Ea.start(),$l=dt.createGain(),$l.gain.value=.12,$l.connect(ji)}function fu(n){Kl=n,dt&&(ji.gain.value=n?.7:0)}function pu(){dt&&dt.state==="suspended"&&dt.resume()}var du=(n,e)=>{dt&&n.gain.setTargetAtTime(e,dt.currentTime,.06)};function Ra(n,e=0,t=0){dt&&(du(Xf,n==="scrub"||n==="motor"?.16:n==="squeegee"?.1:0),du(Aa,n==="motor"?.09:0),du(Yf,n==="water"?.12:0),n&&qf.frequency.setTargetAtTime(n==="squeegee"?700+e*900:2600-e*1300-t*700,dt.currentTime,.1))}function hr(n=660,e=.12,t="sine",i=.18){if(!dt||!Kl)return;let s=dt.createOscillator(),r=dt.createGain();s.type=t,s.frequency.value=n,r.gain.setValueAtTime(i,dt.currentTime),r.gain.exponentialRampToValueAtTime(.001,dt.currentTime+e),s.connect(r),r.connect(ji),s.start(),s.stop(dt.currentTime+e)}var jt={tap:()=>hr(520,.06,"triangle",.1),coin:()=>{hr(880,.08),setTimeout(()=>hr(1320,.14),70)},bad:()=>hr(160,.25,"sawtooth",.12),good:()=>[523,659,784,1046].forEach((n,e)=>setTimeout(()=>hr(n,.22),e*110)),note:()=>hr(300+Math.random()*80,.05,"square",.05)};function mu(n){Zl=n}function Zf(){if(!dt||Jl)return;let n=0;Jl=setInterval(()=>{if(!Kl||dt.state!=="running")return;n++;let e=(t,i,s,r="sine")=>{let a=dt.createOscillator(),o=dt.createGain();a.type=r,a.frequency.value=t,o.gain.setValueAtTime(1e-4,dt.currentTime),o.gain.linearRampToValueAtTime(s,dt.currentTime+.03),o.gain.exponentialRampToValueAtTime(.001,dt.currentTime+i),a.connect(o),o.connect($l),a.start(),a.stop(dt.currentTime+i)};n%4===0&&e(Yl[0]/2,1.2,.5,"triangle"),Zl>.25&&n%2===0&&e(Yl[n*3%5],.5,.25),Zl>.55&&e(Yl[(n*5+2)%8],.3,.18,"triangle"),Zl>.85&&n%4===2&&e(Yl[7]*2,.8,.12)},300)}function Jf(){clearInterval(Jl),Jl=null}var vt=(n,e=document)=>e.querySelector(n);function x(n,e,...t){let[i,...s]=n.split("."),[r,a]=i.split("#"),o=document.createElement(r||"div");a&&(o.id=a),s.length&&(o.className=s.join(" ")),e&&(typeof e!="object"||e instanceof Node||Array.isArray(e))&&(t.unshift(e),e=null);for(let c in e||{}){let h=e[c];h==null||h===!1||(c.startsWith("on")?o.addEventListener(c.slice(2),c==="onclick"?d=>{jt.tap(),h(d)}:h):c==="style"&&typeof h=="object"?Object.assign(o.style,h):c in o&&c!=="list"?o[c]=h:o.setAttribute(c,h))}let l=c=>{c==null||c===!1||(Array.isArray(c)?c.forEach(l):o.append(c instanceof Node?c:String(c)))};return t.forEach(l),o}function On(n,e={}){let t=x("div.modal-wrap"+(e.cls?"."+e.cls:""),x("div.modal",n));return e.dismiss&&t.addEventListener("click",i=>{i.target===t&&(t.remove(),e.onclose&&e.onclose())}),document.getElementById("ui").append(t),{el:t,close:()=>t.remove()}}var jl;function Pt(n,e="",t=3200){jl=document.getElementById("toasts");let i=x("div.toast"+(e?"."+e:""),n);for(jl.append(i);jl.children.length>3;)jl.firstChild.remove();setTimeout(()=>i.classList.add("out"),t-400),setTimeout(()=>i.remove(),t)}var Di=(n,e="")=>x("div.bar"+(e?"."+e:""),x("i",{style:{width:Math.round(Math.max(0,Math.min(1,n))*100)+"%"}}));var ur=1/30,_y={dry:"\u{1F9F9}",spray:"\u{1F4A6}",chem:"\u{1F9F4}",brush:"\u{1FAA5}",rotary:"\u2699\uFE0F",extract:"\u{1F9FD}",groom:"\u224B"};function xu(n,e,t){if(t){let i=e.last?t[0]-e.last[0]:0,s=e.last?t[1]-e.last[1]:0;za(n,e.tools[e.slot],t[0],t[1],ur,{pressure:e.set.pressure,temp:e.set.temp,chem:e.set.chem,fast:e.set.fast,dx:i,dy:s}),e.last=t}else e.last=null;Ga(n,ur)}function yy(n){let e={};for(let t of La){let i=null;for(let s in Mn)Mn[s].slot===t&&n.tools[s]&&(!i||Mn[s].tier>Mn[i].tier)&&(i=s);i&&(e[t]={...Mn[i],id:i},i==="rotary"&&n.machine.cond<.3&&(e[t].power*=.65))}return e}var J=null,_u=()=>J;function fr(n){let e=Q.state,t=uc(e),i=Tr(n.spec),s=yy(e);J={job:n,rug:i,e:t,c:{tools:s,slot:"dry",set:{pressure:.6,temp:0,chem:"shampoo",fast:!1},last:null},rec:{tools:s,ev:[],dry:null},heat:0,locked:!1,acc:0,down:!1,pt:null,prev:null,paused:!1,hudT:0,warnT:{},lastM:_i(i),overlay:0,used:{machine:!1,electric:!1},waterCap:t.water?1/0:25,coach:e.stats.jobs<3||Q.settings.coach},dr("slot","dry"),Q.scene.setEnv(n.own||e.premises!=="home"?"shop":"yard"),Q.scene.setLight(Math.min(19,e.hour),t.weather,e.premises!=="home"),Q.scene.hud={top:118,bottom:214},Q.scene.setView("work"),Q.scene.setRug(i,Li(n.spec)),Q.scene.render(0),J.before=Q.scene.snapshot(256),Q.mode="clean",My(),Zf(),mu(0),t.power||Pt(C("warn.nopower"),"warn",5e3),t.water||Pt(C("warn.nowater",{n:qe(25)}),"warn",5e3),t.weather==="dust"&&e.premises==="home"&&Pt(C("warn.haboob"),"warn",5e3)}function dr(n,e){J.rec.ev.push({[n]:e})}function vy(n){let e=J.rec.ev;n?e.push([Math.round(n[0]*100),Math.round(n[1]*100)]):typeof e[e.length-1]=="number"?e[e.length-1]++:e.push(1)}function Qf(n,e){if(!e.drain.length)return;let{w:t,h:i}=e.spec;for(let[s,r,a,o]of e.drain)n.addPuddle(s-t/2,r-i/2,a,o),Math.random()<.3&&n.emit(s-t/2,r-i/2,"drip",1);e.drain.length=0}function My(){let n=vt("#ui");n.replaceChildren();let e=J.job,t=x("div.hud-top",x("div.hud-row",x("div.stat",x("small",C("hud.cleanliness")),x("b#h-clean","0%"),Di(0,"clean")),x("div.stat",x("small",C("hud.time")),x("b#h-time","0:00")),x("div.stat",x("small",C("hud.water")),x("b#h-water","0")),x("button.icon-btn",{onclick:wy,title:C("hud.help")},"?"),x("button.icon-btn.go",{onclick:Ry},"\u2713")),x("div.chips",e.requests.map(r=>x("span.chip","\u{1F4CC} "+C("req."+r))),e.rush?x("span.chip.hot","\u23F1 "+C("job.rush")):null,x("span.chip",Q.matLabel(e))),x("div#coach.coach",{style:{display:J.coach?"":"none"}})),i=x("div.hud-side",x("button.icon-btn",{id:"ov-dirt",onclick:()=>gu(J.overlay===1?0:1),title:C("hud.dirtview")},"\u{1F50D}"),_n(Q.state,"meter")?x("button.icon-btn",{id:"ov-wet",onclick:()=>gu(J.overlay===2?0:2),title:C("hud.wetview")},"\u{1F4A7}"):null,_n(Q.state,"meter")?x("button.icon-btn",{id:"ov-soap",onclick:()=>gu(J.overlay===3?0:3),title:C("hud.soapview")},"\u{1FAE7}"):null,x("button.icon-btn",{onclick:()=>{Q.scene.setView(Q.scene.view==="top"?"work":"top")},title:C("hud.camera")},"\u{1F3A5}"),x("button.icon-btn",{onclick:()=>{J.coach=!J.coach,Q.settings.coach=J.coach,Q.saveSettings(),vt("#coach").style.display=J.coach?"":"none"},title:C("hud.coach")},"\u{1F473}\u{1F3FE}\u200D\u2642\uFE0F")),s=x("div.hud-bottom",x("div#tool-opts.tool-opts"),x("div.toolbar",La.map(r=>{let a=J.c.tools[r];return x("button.tool"+(a?"":".locked"),{id:"tool-"+r,onclick:()=>a?Ql(r):Pt(C("tool.locked",{name:C("slot."+r)}))},x("span.ti",_y[r]),x("span.tn",a?C("tool."+a.id):C("slot."+r)))})));n.append(t,i,s,x("div#toasts.toasts")),Ql("dry"),np(!0)}function gu(n){J.overlay=n,Q.scene.setOverlay(n);for(let[e,t]of[["ov-dirt",1],["ov-wet",2],["ov-soap",3]]){let i=vt("#"+e);i&&i.classList.toggle("on",n===t)}}function Ql(n){J.c.slot=n,dr("slot",n);for(let r of La)vt("#tool-"+r).classList.toggle("on",r===n);let e=vt("#tool-opts");e.replaceChildren();let t=J.c.tools[n],i=J.c.set,s=(r,a,o,l)=>x("div.seg",x("small",r),a.map(([c,h])=>x("button"+(c===o?".on":""),{onclick:()=>{l(c),Ql(n)}},h)));(t.kind==="agitate"||t.kind==="extract")&&e.append(s(C("opt.pressure"),[[.3,C("opt.light")],[.6,C("opt.medium")],[1,C("opt.hard")]],i.pressure,r=>{i.pressure=r,dr("pressure",r)})),t.machine&&(e.append(s(C("opt.speed"),[[!1,C("opt.slow")],[!0,C("opt.fast")]],i.fast,r=>{i.fast=r,dr("fast",r)})),e.append(x("div.seg",x("small",C("opt.heat")),x("div#h-heat",Di(J.heat,"heat"))))),t.kind==="spray"&&e.append(s(C("opt.temp"),[[0,"\u2744 "+C("opt.cold")],[1,C("opt.warm")],[2,"\u{1F525} "+C("opt.hot")]],i.temp,r=>{i.temp=r,dr("temp",r),r===2&&Sy()})),t.kind==="chem"&&e.append(x("div.chems",Bn.filter(r=>rs(Q.state,r)).map(r=>{let a=Math.max(0,(Q.state.stock[r]||0)-(J.rug.stats.chemMl[r]||0));return x("button.chem"+(r===i.chem?".on":"")+(a<=0?".empty":""),{onclick:()=>by(r)},x("b",C("chem."+r)),x("small",`pH ${qe(dn[r].ph,dn[r].ph%1?1:0)} \u2022 ${qe(Math.round(a))} ${C("unit.ml")}`))}))),(t.kind==="dry"||t.kind==="groom")&&e.append(x("div.hint",C("hint."+t.kind))),t.kind==="extract"&&t.push&&e.append(x("div.hint",C("hint.squeegee")))}function by(n){let e=Ic(J.rug,n);if(e){jt.bad(),On([x("h3","\u26A0\uFE0F "+C("safety.title")),x("p",C("safety.mix",{a:C("chem."+n),b:C("chem."+e)})),x("button.btn",{onclick:t=>t.target.closest(".modal-wrap").remove()},C("ok"))]);return}J.c.set.chem=n,dr("chem",n),Ql("chem")}function Sy(){let n=new Set(J.job.spec.stains.map(e=>e.type));(n.has("protein")||n.has("henna"))&&(bn(Q.state,"diagnosis")||J.job.inspected)?Pt(C("warn.heatset"),"warn",5e3):J.rug.mat.shrink>.4&&Pt(C("warn.shrink"),"warn",5e3)}function wy(){J.paused=!0;let n=On([x("h3",C("help.title")),x("ol.steps",[1,2,3,4,5,6,7].map(e=>x("li",C("help.s"+e)))),x("p.muted",C("help.note")),x("button.btn",{onclick:()=>{n.close(),J.paused=!1}},C("ok"))])}function ep(n,e,t){if(!J||Q.mode!=="clean"||J.paused)return;if(n==="up"){J.down=!1;return}let i=Q.scene.pick(e,t);i&&(J.pt=i,n==="down"&&(J.down=!0))}function Ty(){let n=J.c.tools[J.c.slot],e=J.rug.stats,t=(i,s)=>(J.warnT[i]>J.rug.time||(J.warnT[i]=J.rug.time+6,Pt(C("warn."+i,s),"warn"),jt.bad()),!1);if(n.electric&&!J.e.power)return t("nopower");if(n.machine&&J.locked)return t("overheat");if(n.kind==="spray"&&e.waterL>=J.waterCap)return t("nowater",{n:qe(25)});if(n.kind==="chem"){let i=J.c.set.chem;if((Q.state.stock[i]||0)-(e.chemMl[i]||0)<=0)return t("nostock",{name:C("chem."+i)});if(Ic(J.rug,i))return t("mix")}return!0}function tp(n){if(!J)return;let e=Q.scene,t=J.c.tools[J.c.slot];if(!J.paused&&Q.mode==="clean"){for(J.acc+=Math.min(n,.1);J.acc>=ur;){J.acc-=ur;let i=null;if(J.down&&J.pt&&Ty()){let{w:s,h:r}=J.rug.spec,a=t.radius;J.pt.mx>-a&&J.pt.my>-a&&J.pt.mx<s+a&&J.pt.my<r+a&&(i=[Math.round(J.pt.mx*100)/100,Math.round(J.pt.my*100)/100])}i&&t.machine?(J.heat=Math.min(1,J.heat+ur/(bn(Q.state,"upkeep")?70:42)),J.heat>=1&&(J.locked=!0),J.used.machine=!0):(J.heat=Math.max(0,J.heat-ur/22),J.locked&&J.heat<.45&&(J.locked=!1)),i&&t.electric&&(J.used.electric=!0),xu(J.rug,J.c,i),vy(i),J.active=!!i}Qf(e,J.rug),e.updateMasks()}if(J.pt&&Q.mode==="clean"){let i=J.prev||J.pt,s=J.down&&J.active;if(e.setTool(t.id,J.pt.x,J.pt.z,s,J.pt.x-i.x,J.pt.z-i.z,s?J.c.set.fast?.9:.55:0,J.c.set.pressure),s){let r=t.kind,a=Ey(J.pt.mx,J.pt.my),o=a<0?0:Math.min(1,J.rug.wet[a]),l=a<0?0:J.rug.foam[a];if(r==="spray"?(e.emit(J.pt.x,J.pt.z,"water",4),a<0&&e.addPuddle(J.pt.x,J.pt.z,.004,0)):r==="chem"?e.emit(J.pt.x,J.pt.z,"chem",2):r==="dry"&&a>=0&&J.rug.dust[a]>.05?e.emit(J.pt.x,J.pt.z,"dust",2):r==="agitate"&&l>.3&&(t.machine||Math.random()<.5)&&e.emit(J.pt.x+(Math.random()-.5)*t.radius,J.pt.z+(Math.random()-.5)*t.radius,"foam",1),Ra(r==="spray"||r==="chem"?"water":t.machine?"motor":r==="extract"?"squeegee":"scrub",o,l),r==="agitate"&&o<.15&&a>=0&&J.rug.soil[a]+J.rug.stain[a]>.2&&bs("dry"),t.machine&&Q.settings.haptics!==!1&&window.AndroidBridge&&Math.random()<.1)try{window.AndroidBridge.vibrate(15)}catch{}}else Ra(null);J.prev=J.pt}else Ra(null);J.hudT-=n,J.hudT<=0&&Q.mode==="clean"&&(J.hudT=.3,np())}function Ey(n,e){let t=Math.floor(n*Wn),i=Math.floor(e*Wn);return t<0||i<0||t>=J.rug.W||i>=J.rug.H?-1:i*J.rug.W+t}function bs(n,e=4200){J.warnT[n]>J.rug.time||(J.warnT[n]=J.rug.time+9,Pt(C("warn."+n),"warn",e))}function np(n){let e=_i(J.rug),t=J.lastM,i=Nc(J.rug);vt("#h-clean").textContent=qe(Math.round(i*100))+"%",vt(".bar.clean i").style.width=i*100+"%";let s=Math.floor(J.rug.time);vt("#h-time").textContent=`${qe(Math.floor(s/60))}:${String(s%60).padStart(2,"0")}`,vt("#h-time").classList.toggle("late",J.rug.time>J.job.par),vt("#h-water").textContent=qe(Math.round(J.rug.stats.waterL))+" "+C("unit.l");let r=vt("#h-heat i");r&&(r.style.width=J.heat*100+"%",r.parentElement.classList.toggle("hot",J.locked)),mu(i),n||(e.stress-t.stress>8e-4&&bs("stress"),e.bleed>.004&&e.bleed-t.bleed>4e-4&&bs("bleed",6e3),e.wet>1.05&&bs("overwet"),e.soap>.7&&bs("chem"),t.dust-e.dust>.01&&e.soil>t.soil+.005&&bs("mud",6e3),J.heat>.82&&!J.locked&&bs("heat")),J.lastM=e,J.coach&&(vt("#coach").textContent="\u{1F473}\u{1F3FE}\u200D\u2642\uFE0F "+Fn("coach."+Ay(e)).text)}function Ay(n){let e=J.rug.stats;return n.dust>.06&&n.wet<.1?"dust":n.dirt>J.rug.initial.dirt*.25||n.stain>J.rug.initial.stain*.3?n.wet<.35?"wet":n.soap<.18&&n.soil+n.stain>.05?n.stain>.03&&n.soil<.08?"spot":"soap":"scrub":n.slurry>.03||n.soap>.06?e.waterL<1?"wet":"rinse":n.wet>.45?"extract":n.nap<.6?"groom":"done"}function Ry(){J.paused=!0,Ra(null);let n=Q.state,e=J.e,t=_i(J.rug),i=Nc(J.rug),s=n.premises==="home"&&!J.job.own,r=[];e.weather!=="rain"&&n.hour<17.5&&r.push("sun"),r.push("shade"),_n(n,"fans")&&e.power&&r.push("fans"),it.premises[n.premises].racks&&r.push("rack");let a=(c,h,d)=>c<h?"good":c<d?"mid":"bad",o=(c,h,d)=>x("div.check."+h,x("span",c),x("b",d)),l=On([x("h3",C("finish.title")),o(C("finish.clean"),a(1-i,.08,.25),qe(Math.round(i*100))+"%"),o(C("finish.wet"),a(t.wet,.4,.75),C("lvl."+a(t.wet,.4,.75))),o(C("finish.residue"),a(t.soap+t.slurry,.05,.15),C("lvl."+a(t.soap+t.slurry,.05,.15))),o(C("finish.edges"),a(t.edgeDirt-t.dirt,.04,.12),C("lvl."+a(t.edgeDirt-t.dirt,.04,.12))),x("p.muted",C("finish.pick")),x("div.methods",r.map(c=>{let h=Lc(J.rug,{method:c,temp:e.temp,humid:e.humid});return x("button.method",{onclick:()=>{l.close(),Cy(c,h)}},x("b",C("dry."+c)),x("small",bn(n,"drying")?C("dry.forecast",{n:qe(h,1)}):C("dryd."+c)),J.job.own?null:x("small"+(h>J.job.deadline?".bad":""),bn(n,"drying")&&h>J.job.deadline?C("dry.late"):""))})),x("button.btn.ghost",{onclick:()=>{l.close(),J.paused=!1}},C("finish.back"))])}function Cy(n,e){let t=Q.state,i=J.e,s=Q.scene;Q.mode="drying",vt("#ui").replaceChildren(x("div.banner",x("b",C("dry.running")),x("span",C("dry."+n))),x("div#toasts.toasts")),s.setTool(null),s.setOverlay(0),s.setView("top");let r=_i(J.rug),a=24,o=t.premises==="home"&&!J.job.own&&n!=="fans",l={method:n,temp:i.temp,humid:i.humid,hours:e,dust:o&&i.weather==="dust"?.3:0};J.rec.dry=l;let c=0,h=setInterval(()=>{Dc(J.rug,l,c,a),s.updateMasks(),c++,c>=a&&(clearInterval(h),setTimeout(()=>Py(r,e,n),500))},120)}function Py(n,e,t){let i=Q.state,s=J.job,r=Q.scene,a=!s.own&&e>s.deadline,o=Ou(J.rug,n,{par:s.par,requests:s.requests,waterBudget:s.waterBudget,late:a});r.render(0);let l=r.snapshot(256);Jf(),(o.total>=70?jt.good:jt.bad)();let c=mc(i,s,o,J.rug.time,e,{chemMl:J.rug.stats.chemMl,waterL:J.rug.stats.waterL,machine:J.used.machine,electric:J.used.electric}),h=Q.addGallery(s,o,J.rug,J.before,l,J.rec,a);Q.mode="result";let d=[];n.wet>.6&&J.rug.initial.deep>.1&&d.push("wick"),n.slurry>.04&&d.push("redeposit"),n.soap>.08&&d.push("residue"),o.m.bleed>.01&&d.push("bleed"),o.m.stress>.02&&d.push("stress"),o.m.shrink>.03&&d.push("shrink"),o.m.fade>.05&&d.push("fade"),a&&d.push("late"),J.rec.dry.dust&&d.push("haboob"),o.stainLeft>.3&&d.push("stains");let u=[["clean",30],["safety",20],["coverage",15],["moisture",10],["time",10],["instr",10],["site",5]],p=s.own?null:Fn("dlg."+(o.damaged?"damaged":o.total>=85?"happy":o.total>=70?"ok":o.total>=55?"unhappy":"angry"));vt("#ui").replaceChildren(x("div.panel.result",x("div.score",x("div.ring",{style:{"--p":o.total}},x("b",qe(o.total))),x("div",x("div.stars","\u2605".repeat(o.stars)+"\u2606".repeat(5-o.stars)),x("h2",C("band."+o.stars)))),yu(J.before,l,s.spec),x("div.cats",u.map(([f,y])=>x("div.cat",x("span",C("sc."+f)),Di(o[f]/y,o[f]/y>.75?"good":o[f]/y>.45?"mid":"bad"),x("b",`${qe(o[f],1)}/${qe(y)}`)))),o.failed.length?x("div.notes",o.failed.map(f=>x("div.note.bad","\u2717 "+C("req."+f)))):null,d.length?x("div.notes",d.map(f=>x("div.note","\u2022 "+C("why."+f)))):null,p?Qi(s,p):x("p.muted",C("result.own")),c.leveled?x("div.note.good","\u2B06 "+C("result.level",{n:qe(i.level)})):null,h?x("div.note.good","\u{1F5BC} "+C("result.gallery")):null,x("button.btn",{onclick:()=>s.own?vu(c):Iy(c,o)},s.own?C("continue"):c.pay+c.tip>0?C("result.collect"):C("continue"))),x("div#toasts.toasts"))}function Qi(n,e){let t=(Ct.ui==="en"?Fi[n.g+"En"]:Fi[n.g])[n.name];return x("div.speech",x("span.av",n.g==="m"?"\u{1F473}\u{1F3FE}\u200D\u2642\uFE0F":"\u{1F9D5}\u{1F3FE}"),x("div",x("small",t),x("p",{dir:e.rtl?"rtl":"ltr"},e.text),e.sub?x("p.sub",e.sub):null))}function yu(n,e,t){let i=x("div.ba",{style:{aspectRatio:`${t.w} / ${t.h}`}},x("img",{src:e,draggable:!1}),x("img.ba-top",{src:n,draggable:!1}),x("div.ba-knob"),x("span.ba-l",C("showroom.before")),x("span.ba-r",C("showroom.after"))),s=r=>{let a=i.getBoundingClientRect();i.style.setProperty("--f",Math.max(0,Math.min(1,(r.clientX-a.left)/a.width))*100+"%"),r.preventDefault()};return i.addEventListener("pointerdown",r=>{i.setPointerCapture(r.pointerId),s(r),i.onpointermove=s}),i.addEventListener("pointerup",()=>{i.onpointermove=null}),i}function Kf(n){let e=[];for(let t of it.notes)for(;n>=t;)e.push(t),n-=t;return e}function Iy(n,e){let t=Q.state,i=J.job,s=n.pay+n.tip;if(s<=0)return wr(t,i,n),vu(n);let r=i.id*2654435761>>>0,a=r%3===0?s:Math.ceil(s/(r%2?1e4:5e3))*(r%2?1e4:5e3),o=a-s,l=[],c=d=>qe(d),h=()=>{let d=l.reduce((u,p)=>u+p,0);vt("#ui").replaceChildren(x("div.panel.pay",x("h2",C("pay.title")),Qi(i,Fn(n.tip?"dlg.tip":"dlg.pay")),x("div.due",x("span",C("pay.due")),x("b",at(s)),n.tip?x("small",C("pay.tip",{n:at(n.tip)})):null),x("small.muted",C("pay.handed",{n:at(a)})),x("div.notes-row",Kf(a).map(u=>Wl(u,c))),o>0?[x("div.due",x("span",C("cash.change")),x("b",at(o)),x("small",C("pay.given",{n:at(d)}))),x("div.notes-row.given",l.map((u,p)=>{let f=Wl(u,c);return f.onclick=()=>{l.splice(p,1),h()},f})),x("small.muted",C("pay.drawer")),x("div.notes-row.drawer",it.notes.slice().reverse().map(u=>{let p=Wl(u,c);return p.onclick=()=>{jt.note(),l.push(u),h()},p})),x("div.row",x("button.btn.ghost",{onclick:()=>{l=Kf(o),h()}},C("pay.auto")),x("button.btn",{onclick:()=>{if(d<o){jt.bad(),Pt(Fn("dlg.shortchange").text,"warn");return}wr(t,i,n),d>o?(kt(t,"change",-Math.min(t.cash,d-o),"#"+i.id),Pt(C("pay.over",{n:at(d-o)}),"warn",4500)):l.length&&(t.rep.community+=.1),jf(n,a,o)}},C("pay.confirm")))]:x("button.btn",{onclick:()=>{wr(t,i,n),jf(n,a,0)}},C("pay.take"))),x("div#toasts.toasts"))};h()}function jf(n,e,t){let i=Q.state,s=J.job;jt.coin();let r=xi(i.day),a=Ct.ui==="en"?"en":"ar";vt("#ui").replaceChildren(x("div.panel.pay",x("div.receipt",x("img",{src:cr(i.brand,128,a).toDataURL(),alt:""}),x("div.rl",x("span",C("rc.no")),x("b","#"+qe(s.id))),x("div.rl",x("span",C("rc.service")),x("b",C("rc.wash",{size:C("size."+s.spec.sizeKey)}))),x("div.rl",x("span",C("rc.date")),x("b",Q.dateLabel(r))),x("div.rl",x("span",C("rc.total")),x("b",at(n.pay))),n.tip?x("div.rl",x("span",C("rc.tip")),x("b",at(n.tip))):null,x("div.rl",x("span",C("rc.paid")),x("b",at(e))),x("div.rl",x("span",C("cash.change")),x("b",at(t))),n.claim?x("div.rl.bad",x("span",C("rc.claim")),x("b","\u2212"+at(n.claim))):null,x("small",C("rc.thanks"))),x("button.btn",{onclick:()=>vu(n)},C("continue"))),x("div#toasts.toasts"))}function vu(n){let e=Q.state,t=J.job,i=J.rec,s=t.spec;J=null,Q.scene.setTool(null),Q.saveGame(),Q.checkAchievements(),Q.showHub("orders"),n.claim&&Pt(C("claim.note",{n:at(n.claim)}),"warn",6e3),Q.lastReplay={spec:s,rec:i}}var Fe=null;function Mu(n,e,t){let i=Q.scene,s=Q.state,r=e.ev.reduce((l,c)=>l+(typeof c=="number"?c:Array.isArray(c)?1:0),0);Fe={spec:n,rec:e,i:0,idle:0,total:r,done:0,c:null,rug:null,speed:Math.max(4,Math.ceil(r/1080)),mul:1,dryK:-1,recorder:null,onClose:t},document.body.classList.add("tl"),Q.mode="timelapse",i.setEnv("shop"),i.setLight(11,"clear",!0),i.hud={top:0,bottom:0};let a=()=>{Fe.rug=Tr(n),Fe.c={tools:e.tools,slot:"dry",set:{pressure:.6,temp:0,chem:"shampoo",fast:!1},last:null},Fe.i=0,Fe.idle=0,Fe.done=0,Fe.dryK=-1,Fe.hold=0,i.setView("top"),i.setRug(Fe.rug,Li(n)),i.resize()};Fe.restart=a,a(),i.setMark(cr(s&&s.brand||Na,128,Ct.ui==="en"?"en":"ar"));let o=!!(window.MediaRecorder&&i.renderer.domElement.captureStream);vt("#ui").replaceChildren(x("div.tl-ui",x("div.tl-bar",Di(0,"clean")),x("div.tl-ctl",x("button.btn.ghost",{onclick:()=>{Fe.mul=Fe.mul===1?2:Fe.mul===2?.5:1,vt("#tl-speed").textContent="\xD7"+qe(Fe.mul,Fe.mul<1?1:0)},id:"tl-speed"},"\xD71"),x("button.btn.ghost",{onclick:a},"\u21BA"),o?x("button.btn",{id:"tl-rec",onclick:Ly},"\u2B07 "+C("tl.export")):null,x("button.btn.ghost",{onclick:bu},"\u2715"))),x("div#toasts.toasts"))}function ip(){if(!Fe)return;let n=Q.scene,e=Fe.rec.ev,t=Math.max(1,Math.round(Fe.speed*Fe.mul));for(;t-- >0&&Fe.i<e.length;){let s=e[Fe.i];if(typeof s=="number")xu(Fe.rug,Fe.c,null),Fe.done++,++Fe.idle>=s&&(Fe.idle=0,Fe.i++);else if(Array.isArray(s)){let r=[s[0]/100,s[1]/100];xu(Fe.rug,Fe.c,r),Fe.done++,Fe.i++,Fe.pt=r}else{let r=Object.keys(s)[0];r==="slot"?Fe.c.slot=s[r]:Fe.c.set[r]=s[r],Fe.i++}}if(Fe.i>=e.length)Fe.rec.dry&&Fe.dryK<24?(Fe.dryK>=0&&Fe.hold++%4===0&&Dc(Fe.rug,Fe.rec.dry,Fe.dryK,24),(Fe.hold%4===1||Fe.dryK<0)&&Fe.dryK++,n.setTool(null)):Fe.recorder&&Fe.hold++>150&&sp();else if(Fe.pt){let s=Fe.spec.w,r=Fe.spec.h;n.setTool(Fe.c.tools[Fe.c.slot].id,Fe.pt[0]-s/2,Fe.pt[1]-r/2,!0,0,0,.8,Fe.c.set.pressure)}Qf(n,Fe.rug),n.updateMasks();let i=vt(".tl-bar i");i&&(i.style.width=Math.min(100,Fe.done/Math.max(1,Fe.total)*100)+"%")}function Ly(){let n=Q.scene.renderer.domElement;try{let e=["video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm","video/mp4"].find(r=>MediaRecorder.isTypeSupported(r)),t=n.captureStream(30),i=[],s=new MediaRecorder(t,{mimeType:e,videoBitsPerSecond:4e6});s.ondataavailable=r=>{r.data.size&&i.push(r.data)},s.onstop=()=>Q.download(new Blob(i,{type:e.split(";")[0]}),`rug-empire-timelapse.${e.includes("mp4")?"mp4":"webm"}`),Fe.recorder=s,Fe.restart(),s.start(),vt("#tl-rec").disabled=!0,Pt(C("tl.recording"))}catch{Pt(C("tl.unsupported"),"warn")}}function sp(){let n=Fe.recorder;Fe.recorder=null;try{n.stop()}catch{}let e=vt("#tl-rec");e&&(e.disabled=!1),Pt(C("tl.saved"))}function bu(){if(!Fe)return;Fe.recorder&&sp();let n=Fe.onClose;Fe=null,Q.scene.setMark(null),document.body.classList.remove("tl"),Q.scene.setTool(null),Q.scene.resize(),n&&n()}var op="rugempire.settings",rp="rugempire.gallery",ec="rugempire.replay.",es={get(n){try{return localStorage.getItem(n)}catch{return null}},set(n,e){try{return localStorage.setItem(n,e),!0}catch{return!1}},del(n){try{localStorage.removeItem(n)}catch{}}},Dy=["first","five","ten","shop","sold","master"],Q={state:null,scene:null,mode:"menu",tab:"orders",lastReplay:null,settings:{ui:"ar",dlg:"ar-SD",sub:"off",digits:"latn",sound:!0,quality:1,coach:!0,first:!0},saveSettings(){es.set(op,JSON.stringify(Q.settings))},saveGame(){Q.state&&Ac(Q.state,localStorage)},dateLabel(n){let e=Wf(n);return e.h?`${e.g} \u2022 ${e.h}`:e.g},matLabel(n){return n.inspected||bn(Q.state,"fibre")||_n(Q.state,"loupe")?C("mat."+n.spec.material):C(fi[n.spec.material].delicate||n.spec.material==="cotton"?"matguess.nat":"matguess.syn")},gallery(){try{return JSON.parse(es.get(rp)||"[]")}catch{return[]}},setGallery(n){for(;!es.set(rp,JSON.stringify(n))&&n.length>1;)n.splice(n.findIndex(e=>e.score.stars<5)>=0?n.findIndex(e=>e.score.stars<5):0,1)},addGallery(n,e,t,i,s,r,a){if(e.stars<3)return null;let o=Q.state,l=xi(o.day),c=Q.gallery(),h={id:"r"+Date.now().toString(36),seed:n.spec.seed,spec:n.spec,pattern:n.spec.pattern,material:n.spec.material,sizeCm:{w:Math.round(n.spec.w*100),h:Math.round(n.spec.h*100)},ownership:n.own?"owned":"customer",rugId:n.rugId||null,before:i,after:s,score:{total:e.total,stars:e.stars,clean:e.clean,safety:e.safety,coverage:e.coverage,time:e.time,resources:e.moisture,instr:e.instr,site:e.site},stats:{minutes:Math.round(t.time/6)/10,waterL:Math.round(t.stats.waterL),late:a},customer:n.own?null:{g:n.g,name:n.name,arch:n.arch},completedAt:{gameDay:o.day,season:Oi(o.day),gregorian:l.toISOString().slice(0,10),hijri:Sr(l)},status:"gallery"};for(c.push(h);c.length>36;)c.splice(c.findIndex(u=>u.score.stars<5),1);Q.setGallery(c);let d=JSON.stringify(r);if(d.length<4e5&&es.set(ec+h.id,d)){let u=c.filter(p=>es.get(ec+p.id)).map(p=>p.id);for(;u.length>4;)es.del(ec+u.shift())}return h},download(n,e){if(window.AndroidBridge&&window.AndroidBridge.saveFile){let i=new FileReader;i.onload=()=>{try{window.AndroidBridge.saveFile(String(i.result).split(",")[1],e,n.type)}catch{Pt(C("tl.unsupported"),"warn")}},i.readAsDataURL(n);return}let t=x("a",{href:URL.createObjectURL(n),download:e});document.body.append(t),t.click(),setTimeout(()=>{URL.revokeObjectURL(t.href),t.remove()},2e3)},checkAchievements(){let n=Q.state,e=n.ach,t=i=>{e[i]||(e[i]=n.day,Pt("\u{1F3C6} "+C("ach."+i),"good",4500),jt.good())};n.stats.jobs>=1&&t("first"),n.stats.bestScore>=95&&t("five"),n.stats.jobs>=10&&t("ten"),n.premises!=="home"&&t("shop"),n.stats.sold>=1&&t("sold"),ws(n)>=6&&t("master")},showHub(n){Q.mode="hub",n&&(Q.tab=n),wn()}};function ic(){try{Object.assign(Q.settings,JSON.parse(es.get(op)||"{}"))}catch{}Ta(Q.settings),fu(Q.settings.sound);let n=vt("#gl");try{Q.scene=Hf(n),Q.scene.setQuality(Q.settings.quality)}catch(r){vt("#ui").replaceChildren(x("div.panel",x("h2","WebGL"),x("p",String(r))));return}addEventListener("resize",()=>Q.scene.resize());let e=r=>a=>{Q.mode==="clean"&&(r==="down"&&(pu(),n.setPointerCapture(a.pointerId)),ep(r,a.clientX,a.clientY),a.preventDefault())};n.addEventListener("pointerdown",e("down")),n.addEventListener("pointermove",e("move")),n.addEventListener("pointerup",e("up")),n.addEventListener("pointercancel",e("up")),document.addEventListener("pointerdown",()=>{$f(),pu()},{once:!1,passive:!0}),document.addEventListener("visibilitychange",()=>{document.hidden&&Q.saveGame()}),window.onAndroidBack=()=>{let r=document.querySelector(".modal-wrap");if(r){r.remove();let a=_u();return a&&(a.paused=!1),!0}return Q.mode==="timelapse"?(bu(),!0):Q.mode==="hub"||Q.mode==="showroom"||Q.mode==="settings"?(pr(),!0):Q.mode!=="menu"};let t=performance.now(),i=0,s=r=>{let a=Math.min(.1,(r-t)/1e3);if(t=r,Q.mode==="clean"||Q.mode==="drying"||Q.mode==="result"||Q.mode==="timelapse"||Q.mode==="show3d"){try{Q.mode==="timelapse"?ip():tp(a),Q.scene.render(a)}catch(o){console.error(o)}Q.mode==="clean"&&(i=a>.045?i+1:Math.max(0,i-2),i>90&&Q.scene.quality>0&&(i=0,Q.settings.quality=Q.scene.quality-1,Q.scene.setQuality(Q.settings.quality),Q.saveSettings()))}requestAnimationFrame(s)};requestAnimationFrame(s),/[?&]debug/.test(location.search)&&(window.__dbg={app:Q,G:Cc,startJob:fr,applyTool:za,step:Ga,TOOLS:Mn,activeSession:_u}),Q.settings.first?Ny():pr()}function Ny(){Q.mode="menu";let n=(e,t,i)=>{Object.assign(Q.settings,{ui:e,dlg:t,sub:i,first:!1}),Ta(Q.settings),Q.saveSettings(),pr()};vt("#ui").replaceChildren(x("div.panel.menu",x("img.logo",{src:"logo.webp",alt:"Rug Empire"}),x("h2","\u0627\u062E\u062A\u0631 \u0627\u0644\u0644\u063A\u0629 \u2022 Choose language"),x("button.btn",{onclick:()=>n("ar","ar-SD","off")},"\u0627\u0644\u0639\u0631\u0628\u064A\u0629 + \u062D\u0648\u0627\u0631 \u0633\u0648\u062F\u0627\u0646\u064A"),x("button.btn",{onclick:()=>n("ar-SD","ar-SD","off")},"\u0633\u0648\u062F\u0627\u0646\u064A \u0643\u0627\u0645\u0644"),x("button.btn",{onclick:()=>n("ar","ar","off")},"\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0627\u0644\u0641\u0635\u062D\u0649"),x("button.btn",{onclick:()=>n("en","ar-SD","en")},"English + Sudanese dialogue (subtitled)"),x("button.btn",{onclick:()=>n("en","en","off")},"English")))}function pr(){Q.mode="menu";let n=Rc(localStorage),e=t=>{Q.state=t,Q.saveGame(),Q.showHub("orders"),t.stats.jobs===0&&t.day===1&&Uy()};vt("#ui").replaceChildren(x("div.panel.menu",x("img.logo",{src:"logo.webp",alt:"Rug Empire"}),n?x("button.btn",{onclick:()=>e(n)},C("menu.continue")):null,x("button.btn"+(n?".ghost":""),{onclick:()=>{if(!n)return e(br());let t=On([x("h3",C("menu.newq")),x("p",C("menu.newwarn")),x("div.row",x("button.btn.ghost",{onclick:()=>t.close()},C("cancel")),x("button.btn",{onclick:()=>{t.close(),e(br())}},C("menu.start")))])}},n?C("menu.new"):C("menu.start")),x("button.btn.ghost",{onclick:()=>sc("work")},"\u{1F5BC} "+C("menu.showroom")),x("button.btn.ghost",{onclick:wu},"\u2699 "+C("menu.settings")),x("small.muted",C("menu.note"))),x("div#toasts.toasts"))}function Uy(){let n=On([x("h3",C("intro.title")),x("div.speech",x("span.av","\u{1F473}\u{1F3FE}\u200D\u2642\uFE0F"),x("div",x("small",C("npc.tayeb")),(()=>{let e=Fn("intro.tayeb");return[x("p",{dir:e.rtl?"rtl":"ltr"},e.text),e.sub?x("p.sub",e.sub):null]})())),x("p",C("intro.body")),x("button.btn",{onclick:()=>n.close()},C("intro.go"))])}function wu(){Q.mode="settings";let n=Q.settings,e=()=>{Ta(n),Q.saveSettings(),Q.state&&Q.prev==="hub"?Q.showHub():pr()},t=(s,r,a)=>x("label.field",x("span",s),x("select",{onchange:o=>{let l=o.target.value;r==="quality"&&(l=+l),r==="sound"&&(l=l==="true"),n[r]=l,Ta(n),fu(n.sound),r==="quality"&&Q.scene.setQuality(l),Q.saveSettings(),wu()}},a.map(([o,l])=>x("option",{value:String(o),selected:String(n[r])===String(o)},l)))),i={ar:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0627\u0644\u0641\u0635\u062D\u0649","ar-SD":"\u0627\u0644\u0633\u0648\u062F\u0627\u0646\u064A\u0629",en:"English"};vt("#ui").replaceChildren(x("div.panel",x("h2","\u2699 "+C("menu.settings")),t(C("set.ui"),"ui",hu.map(s=>[s,i[s]])),t(C("set.dlg"),"dlg",hu.map(s=>[s,i[s]])),t(C("set.sub"),"sub",[["off",C("set.off")],["ar",i.ar],["en",i.en]]),t(C("set.digits"),"digits",[["latn","123"],["arab","\u0661\u0662\u0663"]]),t(C("set.sound"),"sound",[[!0,C("set.on")],[!1,C("set.off")]]),t(C("set.quality"),"quality",[[0,C("set.q0")],[1,C("set.q1")],[2,C("set.q2")]]),x("p.muted",C("set.sample")),Qi({g:"f",name:0},Fn("dlg.ask")),x("a.btn.ghost",{href:"privacy.html",style:{textAlign:"center",textDecoration:"none"}},C("set.privacy")),x("button.btn",{onclick:e},C("back"))),x("div#toasts.toasts"))}var Tu={clear:"\u2600\uFE0F",dust:"\u{1F32A}\uFE0F",rain:"\u{1F327}\uFE0F"};function wn(){let n=Q.state;Q.prev="hub";let e=[["orders","\u{1F4CB}"],["shop","\u{1F6D2}"],["market","\u{1F9F6}"],["business","\u{1F3EA}"]],t=x("div.hub-body");({orders:By,shop:zy,market:Gy,business:Hy})[Q.tab](t,n),vt("#ui").replaceChildren(x("div.hub",x("div.hub-top",x("div.cash","\u{1F4B5} "+at(n.cash)),x("div.meta",x("span",`${C("hub.day")} ${qe(n.day)}`),x("span",`${Tu[n.today.weather]} ${C("season."+Oi(n.day))}`),x("span","\u2B50 "+C("rank."+ws(n)))),x("div.hub-btns",x("button.icon-btn",{onclick:()=>sc("work")},"\u{1F5BC}"),x("button.icon-btn",{onclick:wu},"\u2699"),x("button.icon-btn",{onclick:()=>{Q.saveGame(),pr()}},"\u23CF"))),t,x("div.tabs",e.map(([i,s])=>x("button"+(i===Q.tab?".on":""),{onclick:()=>Q.showHub(i)},x("span",s),x("small",C("tab."+i)))))),x("div#toasts.toasts"))}var Fy=n=>(Ct.ui==="en"?Fi[n.g+"En"]:Fi[n.g])[n.name],Ca=(n,e=72)=>{let t=Li(n,96);return t.className="thumb",t.style.width=e+"px",t},tc=n=>`${C("size."+n.sizeKey)} ${qe(n.w,1)}\xD7${qe(n.h,1)} ${C("unit.m")}`,Oy=n=>`${qe(Math.floor(n))}:${String(Math.round(n%1*60)).padStart(2,"0")}`;function By(n,e){let t=xi(e.day),i=Ts(e.day),s=e.hour>=it.dayEnd-1;n.append(x("div.card.day",x("b",Q.dateLabel(t)),x("div.chips",x("span.chip","\u{1F550} "+Oy(Math.min(e.hour,23.75))),x("span.chip",Tu[e.today.weather]+" "+C("weather."+e.today.weather)),i?x("span.chip.hot","\u{1F319} "+C("occ."+i)):null,e.sp>0?x("span.chip.hot",{onclick:()=>Q.showHub("business")},"\u{1F393} "+C("hub.sp",{n:qe(e.sp)})):null),e.today.weather!=="clear"?x("small",C("weatherd."+e.today.weather)):null,e.today.events.map(r=>x("small.ev","\u2022 "+C("ev."+r))))),e.offers.length&&n.append(x("h3",C("orders.offers")),e.offers.map((r,a)=>{let o=e.rugs.find(l=>l.id===r.rugId);return x("div.card.row",Ca(o.spec,56),x("div.grow",Qi({g:r.g,name:r.buyer},Fn(r.haggle?"dlg.buyhaggle":"dlg.buy",{n:at(r.price)})),x("small.muted",C("market.listed",{n:at(o.price)}))),x("div.col",x("button.btn.sm",{onclick:()=>{Ec(e,a),jt.coin(),nc(o),Q.saveGame(),Q.checkAchievements(),wn()}},C("accept")),x("button.btn.sm.ghost",{onclick:()=>{e.offers.splice(a,1),wn()}},C("decline"))))})),n.append(x("h3",C("orders.title"))),e.orders.length||n.append(x("p.muted",C("orders.none")));for(let r of e.orders)n.append(x("div.card.row.order",{onclick:()=>Su(r)},Ca(r.spec),x("div.grow",x("b",`${r.g==="m"?"\u{1F473}\u{1F3FE}\u200D\u2642\uFE0F":"\u{1F9D5}\u{1F3FE}"} ${Fy(r)}`),x("small",`${C("arch."+r.arch)} \u2022 ${C("dist."+r.district)}`),x("small",tc(r.spec)),x("div.chips",r.rush?x("span.chip.hot","\u23F1 "+C("job.rush")):null,x("span.chip",ql(r.expires,"days")))),x("div.price",x("small",C("orders.offer")),x("b",at(r.fair)))));n.append(x("button.btn.end",{onclick:ky},(s?"\u{1F319} ":"")+C("hub.endday"))),Q.lastReplay&&n.append(x("button.btn.ghost",{onclick:()=>Mu(Q.lastReplay.spec,Q.lastReplay.rec,()=>Q.showHub())},"\u{1F3AC} "+C("showroom.watch")))}function Su(n){let e=Q.state,t=fi[n.spec.material],i=Mr(e,n),s=n.fair,r=bn(e,"diagnosis"),a=h=>Bn.filter(d=>rs(e,d)).sort((d,u)=>dn[u].compat[h]-dn[d].compat[h])[0],o=Fn(n.rush?"dlg.rush":t.delicate?"dlg.delicate":"dlg.ask"),l=x("b",at(s)),c=On([Qi(n,o),x("div.info",Ca(n.spec,84),x("div.grow",x("div.rl",x("span",C("job.size")),x("b",tc(n.spec))),x("div.rl",x("span",C("job.material")),x("b",Q.matLabel(n))),x("div.rl",x("span",C("job.stains")),x("b",n.spec.stains.length?r?n.spec.stains.map(h=>`${C("stain."+h.type)} \u2192 ${C("chem."+a(h.type))}`).join("\u060C "):ql(n.spec.stains.length,"stains"):C("job.nostains"))),x("div.rl",x("span",C("job.dye")),x("b"+(n.tested&&n.spec.unstable?".bad":""),n.tested?C(n.spec.unstable?"job.unstable":"job.stable"):"\u061F")),x("div.rl",x("span",C("job.deadline")),x("b",C("job.hours",{n:qe(n.deadline)}))),i?x("div.rl",x("span",C("job.travel")),x("b",C("job.hours",{n:qe(i,2)}))):null)),n.requests.length?x("div.chips",n.requests.map(h=>x("span.chip","\u{1F4CC} "+C("req."+h)))):null,n.tested?null:x("button.btn.ghost.sm",{onclick:()=>{n.tested=!0,n.inspected=!0,e.hour+=.25,c.close(),Su(n),n.spec.unstable&&(jt.bad(),Pt(C("job.unstablewarn"),"warn",6e3))}},"\u{1F9EA} "+C("job.test")),x("div.quote",x("span",C("job.quote")),l,bn(e,"haggle")?x("small",C("job.budget",{n:at(n.maxBudget)})):x("small",C("job.fair",{n:at(n.fair)}))),x("input",{type:"range",min:Math.round(n.fair*.6/500)*500,max:Math.round(n.fair*1.7/500)*500,step:500,value:s,oninput:h=>{s=+h.target.value,l.textContent=at(s)}}),x("div.row",x("button.btn.ghost",{onclick:()=>c.close()},C("back")),x("button.btn.ghost",{onclick:()=>{e.orders=e.orders.filter(h=>h!==n),c.close(),wn()}},C("decline")),x("button.btn",{onclick:()=>{if(e.hour>=it.dayEnd-1){Pt(C("job.toolate"),"warn");return}let h=Fa(e,n,s);if(c.close(),h.result==="accept")n.price=h.price,fr(n);else if(h.result==="leave")ap(n);else{let d=On([Qi(n,Fn("dlg.counter",{n:at(h.price)})),x("div.col",x("button.btn",{onclick:()=>{d.close(),n.price=h.price,fr(n)}},C("job.takecounter",{n:at(h.price)})),x("button.btn.ghost",{onclick:()=>{d.close(),Fa(e,n,s,!0).result==="accept"?(Pt(Fn("dlg.fine").text,"good"),n.price=s,fr(n)):ap(n)}},C("job.firm",{n:at(s)})),x("button.btn.ghost",{onclick:()=>{d.close(),Su(n)}},C("back")))])}}},C("job.offer")))],{dismiss:!0})}function ap(n){let e=Q.state;e.orders=e.orders.filter(t=>t!==n),e.rep[mi[n.arch].track]-=.3,jt.bad(),wn(),On([Qi(n,Fn("dlg.leave")),x("button.btn",{onclick:t=>t.target.closest(".modal-wrap").remove()},C("ok"))]),Q.saveGame()}function ky(){let n=Q.state,e=On([x("h3",C("hub.endday")),x("p",C("hub.endq")),x("div.row",x("button.btn.ghost",{onclick:()=>e.close()},C("cancel")),x("button.btn",{onclick:()=>{e.close();let t=gc(n);Q.saveGame(),Q.checkAchievements(),wn();let i=[];t.staffIncome&&i.push(["rep.staff",t.staffIncome]),t.wages&&i.push(["rep.wages",-t.wages]),t.rent&&i.push(["rep.rent",-t.rent]),t.insurance&&i.push(["rep.insurance",-t.insurance]),t.sandouq&&i.push(["rep.sandouq",-t.sandouq]),t.payout&&i.push(["rep.payout",t.payout]);let s=On([x("h3",`${C("hub.day")} ${qe(n.day)}`),x("p",Q.dateLabel(xi(n.day))),i.map(([r,a])=>x("div.rl"+(a<0?".bad":""),x("span",C(r)),x("b",(a<0?"\u2212":"+")+at(Math.abs(a))))),t.rentMissed?x("div.note.bad",C("rep.missed")):null,t.evicted?x("div.note.bad",C("rep.evicted")):null,t.quit?x("div.note.bad",C("rep.quit")):null,x("div.chips",x("span.chip",Tu[n.today.weather]+" "+C("weather."+n.today.weather))),n.today.events.map(r=>x("small.ev","\u2022 "+C("ev."+r))),x("button.btn",{onclick:()=>s.close()},C("continue"))])}},C("hub.sleep")))])}function Ss(n,e,t,i){let s=Q.state;return x("button.btn.sm"+(s.cash>=n&&e?"":".off"),{onclick:()=>{e&&(t()?(jt.coin(),Q.saveGame(),Q.checkAchievements(),wn()):(jt.bad(),Pt(C("shop.nocash"),"warn")))}},i||at(n))}function zy(n,e){n.append(x("h3",C("shop.supplies")),e.today.events.includes("discount")?x("div.note.good",C("ev.discount")):null);for(let t of Bn){let i=rs(e,t);n.append(x("div.card.row",x("span.big","\u{1F9F4}"),x("div.grow",x("b",C("chem."+t)),x("small",C("chemd."+t)),x("small.muted",`pH ${qe(dn[t].ph,dn[t].ph%1?1:0)} \u2022 ${C("shop.stock",{n:qe(Math.round(e.stock[t]||0))})}`)),i?Ss(Oa(e,t),!0,()=>xc(e,t)):x("small.lock","\u{1F512} "+(t==="acid"?C("shop.needskill"):C("shop.needlevel",{n:qe(dn[t].unlock)})))))}n.append(x("h3",C("shop.tools")));for(let t in Mn)Mn[t].price&&n.append(x("div.card.row",x("span.big","\u{1F6E0}"),x("div.grow",x("b",C("tool."+t)),x("small",C("toold."+t))),e.tools[t]?x("small.own","\u2713 "+C("shop.owned")):Ss(Mn[t].price,!0,()=>Ba(e,t))));e.tools.rotary&&n.append(x("div.card.row",x("span.big","\u{1F527}"),x("div.grow",x("b",C("shop.service")),Di(e.machine.cond,e.machine.cond>.5?"good":e.machine.cond>.3?"mid":"bad"),x("small",C("shop.serviced"))),Ss(it.machineService,e.machine.cond<.95,()=>_c(e)))),n.append(x("h3",C("shop.gear")));for(let t in xr)n.append(x("div.card.row",x("span.big","\u{1F4E6}"),x("div.grow",x("b",C("gear."+t)),x("small",C("geard."+t))),e.gear[t]?x("small.own","\u2713 "+C("shop.owned")):Ss(xr[t].price,!0,()=>Ba(e,t))))}function nc(n){let e=Q.gallery(),t=e.find(i=>i.rugId===n.id);t&&(t.status=n.status,t.price=n.soldFor||n.price,Q.setGallery(e))}function Gy(n,e){if(e.premises==="home"){n.append(x("div.card",x("b",C("market.locked")),x("small",C("market.lockedd"))));return}n.append(x("h3",C("market.buy"))),e.market.length||n.append(x("p.muted",C("market.none")));for(let i of e.market)n.append(x("div.card.row",Ca(i.spec,56),x("div.grow",x("b",`${C("pat."+i.spec.pattern)} \u2022 ${C("mat."+i.spec.material)}`),x("small",tc(i.spec)),x("small.muted",C("market.value",{n:at(i.value)}))),Ss(i.cost,!0,()=>Tc(e,i.id))));n.append(x("h3",C("market.mine")));let t=e.rugs.filter(i=>i.status!=="sold");t.length||n.append(x("p.muted",C("market.empty")));for(let i of t){let s;if(!i.clean)s=x("button.btn.sm",{onclick:()=>{if(e.hour>=it.dayEnd-1)return Pt(C("job.toolate"),"warn");let r=i.spec.w*i.spec.h;fr({id:++e.jobNo,own:!0,rugId:i.id,spec:i.spec,requests:[],rush:!1,par:Ua(i.spec),waterBudget:Math.round(r*9),deadline:99,value:i.value,arch:"budget",g:"m",name:0,district:"nakheel",inspected:!0})}},C("market.clean"));else if(i.status==="for-sale")s=x("button.btn.sm.ghost",{onclick:()=>{i.status="gallery",nc(i),Q.saveGame(),wn()}},C("market.unlist"));else{let r=Es(e,i),a=r,o=x("input.price-in",{type:"number",step:500,min:500,value:r,oninput:l=>{a=Math.round(+l.target.value/500)*500}});s=x("div.col",o,x("button.btn.sm",{onclick:()=>{ka(e,i.id,a)&&(nc(i),Q.saveGame(),wn())}},C("showroom.sell")))}n.append(x("div.card.row",Ca(i.spec,56),x("div.grow",x("b",`${C("pat."+i.spec.pattern)} \u2022 ${C("mat."+i.spec.material)}`),x("small",tc(i.spec)),x("small.muted",i.clean?`${"\u2605".repeat(i.stars||1)} \u2022 ${i.status==="for-sale"?C("market.listed",{n:at(i.price)}):C("market.suggest",{n:at(Es(e,i))})}`:C("market.dirty",{n:at(i.cost)}))),s))}}function Hy(n,e){let t=Ct.ui==="en"?"en":"ar",i=x("img.brand",{src:cr(e.brand,128,t).toDataURL(),alt:""});n.append(x("div.card",i,x("div.rl",x("span",C("biz.rank")),x("b",C("rank."+ws(e)))),Di(gi(e)/(_r[Math.min(6,ws(e)+1)]||1)),["household","premium","commercial","community"].map(a=>x("div.rl",x("span",C("track."+a)),x("b",qe(e.rep[a],1)))),x("div.rl",x("span",C("biz.level")),x("b",`${qe(e.level)} \u2022 ${qe(e.xp)}/${qe(150*(e.level+1))}`)),x("button.btn.sm.ghost",{onclick:Vy},"\u{1F3A8} "+C("biz.brand")))),n.append(x("h3",C("biz.premises")));for(let a in it.premises){let o=it.premises[a],l=a===e.premises,c=gi(e)>=(o.needRep||0);n.append(x("div.card.row",x("span.big",a==="home"?"\u{1F3E0}":a==="stall"?"\u{1F3DA}":a==="workshop"?"\u{1F3ED}":"\u{1F3EC}"),x("div.grow",x("b",C("prem."+a)),x("small",C("premd."+a)),o.rent?x("small.muted",C("biz.rent",{r:at(o.rent),d:at(o.deposit),n:qe(it.rentEveryDays)})):null),l?x("small.own","\u2713 "+C("biz.here")+(o.rent?` \u2022 ${C("biz.due",{n:qe(Math.max(0,e.rentDue-e.day))})}`:"")):a==="home"?null:c?Ss(o.deposit+o.rent,!0,()=>yc(e,a)):x("small.lock","\u{1F512} "+C("biz.needrep",{n:qe(o.needRep)}))))}n.append(x("h3",C("biz.staff")));let s=it.premises[e.premises].racks;for(let a of["helper","cleaner"])n.append(x("div.card.row",x("span.big",a==="helper"?"\u{1F9D1}\u{1F3FE}\u200D\u{1F527}":"\u{1F477}\u{1F3FE}"),x("div.grow",x("b",C("staff."+a)),x("small",C("staffd."+a,{w:at(it[a+"Wage"])})),e.staff[a]?Di(e.staff[a].skill/100,"good"):null),e.staff[a]?x("button.btn.sm.ghost",{onclick:()=>{delete e.staff[a],Q.saveGame(),wn()}},C("staff.fire")):s?Ss(it[a+"Hire"],!0,()=>vc(e,a)):x("small.lock","\u{1F512} "+C("staff.need"))));n.append(x("h3",C("biz.finance")));let r=e.sandouq;n.append(x("div.card.row",x("span.big","\u{1F91D}"),x("div.grow",x("b",C("fin.sandouq")),x("small",C("fin.sandouqd",{n:at(5e4),m:qe(6),tot:at(3e5)})),r?x("small.muted",C("fin.sandouqs",{p:qe(r.paid),m:qe(r.members),k:qe(r.turn)})):null),r?x("small.own",r.received?"\u2713 "+C("fin.received"):"\u23F3"):e.premises==="home"?x("small.lock","\u{1F512} "+C("staff.need")):x("button.btn.sm",{onclick:()=>{bc(e),Q.saveGame(),wn()}},C("fin.join")))),n.append(x("div.card.row",x("span.big","\u{1F6E1}"),x("div.grow",x("b",C("fin.insurance")),x("small",C("fin.insuranced",{n:at(it.insurance)}))),e.premises==="home"?x("small.lock","\u{1F512} "+C("staff.need")):x("button.btn.sm"+(e.insured?".ghost":""),{onclick:()=>{Sc(e),Q.saveGame(),wn()}},e.insured?C("fin.cancel"):C("fin.buy")))),n.append(x("h3",`${C("biz.skills")} (${qe(e.sp)})`));for(let a in is)n.append(x("div.card.row",x("span.big",{craft:"\u{1F9F5}",business:"\u{1F4BC}",ops:"\u2699\uFE0F"}[is[a].tree]),x("div.grow",x("b",C("skill."+a)),x("small",C("skilld."+a))),e.skills[a]?x("small.own","\u2713"):x("button.btn.sm"+(e.sp>=is[a].cost?"":".off"),{onclick:()=>{Mc(e,a)?(jt.good(),Q.saveGame(),wn()):Pt(C("biz.nosp"),"warn")}},"\u{1F393} "+qe(is[a].cost))));n.append(x("h3",C("biz.ach")),x("div.card",Dy.map(a=>x("div.rl"+(e.ach[a]?"":".dim"),x("span",(e.ach[a]?"\u{1F3C6} ":"\u25AB ")+C("ach."+a)),x("b",e.ach[a]?`${C("hub.day")} ${qe(e.ach[a])}`:""))))),n.append(x("h3",C("biz.ledger")),x("div.card.ledger",e.ledger.slice(-25).reverse().map(a=>x("div.rl"+(a.a<0?".bad":""),x("span",`${qe(a.d)} \u2022 ${C("tx."+a.t)} ${a.r&&a.r[0]==="#"?a.r:""}`),x("b",(a.a<0?"\u2212":"+")+qe(Math.abs(a.a))),x("small",qe(a.b))))))}function Vy(){let n=Q.state,e={...n.brand},t=x("img.brand"),i=()=>{t.src=cr(e,128,Ct.ui==="en"?"en":"ar").toDataURL()},s=(o,l,c,h)=>x("div.seg",x("small",o),Array.from({length:l},(d,u)=>x("button"+(e[c]===u?".on":""),{onclick:p=>{e[c]=u,[...p.target.parentElement.querySelectorAll("button")].forEach((f,y)=>f.classList.toggle("on",y===u)),i()}},h(u))));i();let r=n.stats.jobs===0,a=On([x("h3","\u{1F3A8} "+C("biz.brand")),t,x("label.field",x("span",C("brand.ar")),x("input",{value:e.nameAr,maxLength:24,dir:"rtl",oninput:o=>{e.nameAr=o.target.value,i()}})),x("label.field",x("span",C("brand.en")),x("input",{value:e.nameEn,maxLength:24,dir:"ltr",oninput:o=>{e.nameEn=o.target.value,i()}})),s(C("brand.icon"),wa.length,"icon",o=>wa[o]),s(C("brand.palette"),ss.length,"palette",o=>x("i.sw",{style:{background:`linear-gradient(135deg, ${ss[o][0]} 50%, ${ss[o][2]} 50%)`}})),s(C("brand.sign"),3,"sign",o=>["\u25A2","\u2B2D","\u25AD"][o]),x("div.row",x("button.btn.ghost",{onclick:()=>a.close()},C("cancel")),x("button.btn",{onclick:()=>{wc(n,e,r)?(a.close(),Q.saveGame(),wn()):Pt(C("shop.nocash"),"warn")}},r?C("save"):`${C("save")} \u2022 ${at(it.rebrandFee)}`))])}function sc(n){Q.mode="showroom";let e=Q.gallery().reverse(),t=()=>Q.state&&Q.prev==="hub"?Q.showHub():pr(),i=["work","market","wardrobe","community"],s=x("div.hub-body");if(n==="work"||n==="market"){let r=n==="market"?e.filter(c=>c.ownership==="owned"):e,a=r.filter(c=>c.score.stars===5),o=r.filter(c=>c.score.stars<5),l=c=>x("button.gcard"+(c.score.stars===5?".gold":""),{onclick:()=>lp(c,n)},x("img",{src:c.after,alt:""}),x("span.stars","\u2605".repeat(c.score.stars)),c.status==="sold"?x("span.sold",C("showroom.sold")):c.status==="for-sale"?x("span.sale",at(c.price)):null);r.length||s.append(x("p.muted.center",C(n==="market"?"showroom.nomarket":"showroom.empty"))),a.length&&s.append(x("h3.goldh","\u2726 "+C("showroom.golden")),x("div.grid",a.map(l))),o.length&&s.append(a.length?x("h3",C("showroom.myWork")):null,x("div.grid",o.map(l)))}else s.append(x("div.card",x("b",C("showroom."+n)),x("small",C("showroom."+n+"d"))));vt("#ui").replaceChildren(x("div.hub.hall",x("div.hub-top",x("div.cash","\u{1F5BC} "+C("showroom.title")),x("div.meta",x("span",ql(e.length,"rugs"))),x("div.hub-btns",x("button.icon-btn",{onclick:t},"\u2715"))),s,x("div.tabs",i.map(r=>x("button"+(r===n?".on":""),{onclick:()=>sc(r)},x("span",{work:"\u{1F5BC}",market:"\u{1F4B0}",wardrobe:"\u{1F454}",community:"\u{1F30D}"}[r]),x("small",C("showroom."+(r==="work"?"myWork":r))))))),x("div#toasts.toasts"))}function lp(n,e){let t=Q.scene;Q.mode="show3d";let i=Tr({...n.spec,dust:0,soil:0,deep:0,stains:[]});for(let h=0;h<i.n;h++)i.napX[h]=0,i.napY[h]=.8;t.setEnv("hall"),t.setLight(12,"clear",!0),t.setView("show"),t.setTool(null),t.setRug(i,Li(n.spec)),t.resize();let s=es.get(ec+n.id),r=Q.state,a=r&&n.rugId?r.rugs.find(h=>h.id===n.rugId):null,o=n.customer?(Ct.ui==="en"?Fi[n.customer.g+"En"]:Fi[n.customer.g])[n.customer.name]:null,l=new Date(n.completedAt.gregorian+"T00:00:00Z"),c=()=>sc(e);vt("#ui").replaceChildren(x("div.show-card",x("div.row",x("b.grow",`${C("pat."+n.pattern)} \u2022 ${C("mat."+n.material)}`),x("span.stars","\u2605".repeat(n.score.stars)),x("button.icon-btn",{onclick:c},"\u2715")),x("small",`${qe(n.sizeCm.w)}\xD7${qe(n.sizeCm.h)} ${C("unit.cm")} \u2022 ${C("showroom.score",{n:qe(n.score.total)})} \u2022 ${qe(n.stats.minutes,1)} ${C("unit.min")} \u2022 ${qe(n.stats.waterL)} ${C("unit.l")}`),x("small.muted",`${Q.dateLabel(l)} \u2022 ${C("hub.day")} ${qe(n.completedAt.gameDay)} \u2022 ${C("season."+n.completedAt.season)}`),o?x("small",`${C("showroom.customer")}: ${o} \u2014 ${C("story."+n.customer.arch)}`):x("small",C("showroom.owned")),yu(n.before,n.after,n.spec),x("div.row",s?x("button.btn.sm",{onclick:()=>{try{Mu(n.spec,JSON.parse(s),()=>lp(n,e))}catch{Pt(C("tl.unsupported"),"warn")}}},"\u{1F3AC} "+C("showroom.watch")):null,a&&a.clean&&a.status==="gallery"?x("button.btn.sm",{onclick:()=>{ka(r,a.id,Es(r,a)),nc(a),Q.saveGame(),Pt(C("market.listed",{n:at(a.price)}),"good"),c()}},"\u{1F4B0} "+C("showroom.sell")):null,n.status==="sold"?x("span.sold",C("showroom.sold")):null)),x("div#toasts.toasts"))}document.fonts&&document.fonts.ready?document.fonts.ready.then(ic,ic):ic();"serviceWorker"in navigator&&location.protocol==="https:"&&!window.AndroidBridge&&navigator.serviceWorker.register("sw.js").catch(()=>{});})();
