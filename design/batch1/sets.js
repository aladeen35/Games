"use strict";
/* رسومات الضمنة والكشتينة — SVG مولّد بالكود، بلا صور خارجية (عدا شعار الجوكر والظهر) */
let _id = 0;
/* ---------- الضمنة: حجر 100×200 ---------- */
const DOM = {
  ivory:{a:'#fffaf0', b:'#ecdcbd', edge:'#b99a68', pip:'#14233b', pin:'#e0a52f'},
  ebony:{a:'#4a2a17', b:'#26130a', edge:'#120803', pip:'#fff3da', pin:'#e0a52f'},
  navy :{a:'#1d4f86', b:'#0c2443', edge:'#061226', pip:'#ffffff', pin:'#f3b33e'},
};
const PIPS = {0:[],1:[[50,50]],2:[[27,27],[73,73]],3:[[25,25],[50,50],[75,75]],4:[[27,27],[73,27],[27,73],[73,73]],5:[[26,26],[74,26],[50,50],[26,74],[74,74]],6:[[27,23],[73,23],[27,50],[73,50],[27,77],[73,77]]};
function tile(a, b, style='ivory', w=60){
  const s = DOM[style], g = 'g'+(++_id);
  const half = (n, dy) => PIPS[n].map(([x,y]) => `<circle cx="${x}" cy="${y+dy+1.6}" r="10.5" fill="#fff" opacity=".45"/><circle cx="${x}" cy="${y+dy}" r="10.5" fill="${s.pip}"/><circle cx="${x-3}" cy="${y+dy-3.4}" r="2.6" fill="#fff" opacity=".28"/>`).join('');
  return `<svg class="tile" width="${w}" height="${w*2.08}" viewBox="0 0 100 208"><defs><linearGradient id="${g}" x1="0" y1="0" x2=".5" y2="1"><stop stop-color="${s.a}"/><stop offset="1" stop-color="${s.b}"/></linearGradient></defs>
  <rect y="6" width="100" height="202" rx="17" fill="${s.edge}"/><rect width="100" height="201" rx="17" fill="url(#${g})"/><rect x="2" y="2" width="96" height="197" rx="15" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>
  ${a==null ? `<g transform="translate(50 100)" fill="none" stroke="${s.pin}" stroke-width="3"><path d="M0-62 34 0 0 62-34 0Z"/><path d="M0-38 21 0 0 38-21 0Z"/><path d="M0-15 8 0 0 15-8 0Z" fill="${s.pin}"/></g>`
  : `<path d="M14 100H86" stroke="${s.pip}" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/><circle cx="50" cy="100" r="7.5" fill="${s.pin}"/><circle cx="48" cy="98" r="2.4" fill="#fff" opacity=".7"/>${half(a,0)}${half(b,100)}`}</svg>`;
}
/* ---------- الكشتينة: ورقة 250×350 ---------- */
const SUIT = {
  h:{c:'#c8202b', p:'<path d="M50 90C18 64 7 47 7 30 7 16 17 7 29 7c10 0 17 6 21 14C54 13 61 7 71 7c12 0 22 9 22 23 0 17-11 34-43 60Z"/>'},
  d:{c:'#c8202b', p:'<path d="M50 4Q66 30 88 50 66 70 50 96 34 70 12 50 34 30 50 4Z"/>'},
  s:{c:'#14233b', p:'<path d="M50 5c9 20 41 34 41 57 0 13-10 20-20 20-8 0-13-3-17-8 1 9 5 16 11 21H35c6-5 10-12 11-21-4 5-9 8-17 8-10 0-20-7-20-20C9 39 41 25 50 5Z"/>'},
  c:{c:'#14233b', p:'<circle cx="50" cy="26" r="20"/><circle cx="27" cy="58" r="20"/><circle cx="73" cy="58" r="20"/><path d="M42 40h16v20H42zM47 55h6c0 20 4 32 12 40H35c8-8 12-20 12-40Z"/>'},
};
const sym = (s, x, y, z, flip) => `<g transform="translate(${x} ${y}) ${flip?'rotate(180)':''} scale(${z/100}) translate(-50 -50)" fill="${SUIT[s].c}">${SUIT[s].p}</g>`;
const L=82, M=125, R=168;
const LAY = {2:[[M,80]],3:[[M,80]],4:[[L,80],[R,80]],5:[[L,80],[R,80]],6:[[L,80],[R,80]],7:[[L,80],[R,80]],8:[[L,80],[R,80]],9:[[L,80],[R,80],[L,143],[R,143]],10:[[L,80],[R,80],[L,143],[R,143]]};
const MID = {3:[[M,175]],5:[[M,175]],6:[[L,175],[R,175]],7:[[L,175],[R,175],[M,127]],8:[[L,175],[R,175],[M,127]],9:[[M,175]],10:[[M,111]]};
/* ألوان الثياب لكل نقشة */
const CLOTH = {h:['#c8202b','#8e1119'], d:['#e08a1e','#a85e0a'], s:['#1d4f86','#0c2443'], c:['#12805a','#0a5239']};
const SKIN = {h:'#8a5535', d:'#a56a43', s:'#6f4128', c:'#7c4a2e'};
function face(sk, brow='#1c100a'){
  return `<path d="M112 128h26v26h-26z" fill="${sk}"/><path d="M112 134q13 11 26 0v8q-13 9-26 0z" opacity=".22"/>
  <ellipse cx="125" cy="110" rx="25" ry="30" fill="${sk}"/><path d="M125 80a25 30 0 0 1 0 60 34 34 0 0 0 0-60z" opacity=".1"/>
  <path d="M107 100q7-5 13-1M130 99q7-4 13 1" stroke="${brow}" stroke-width="3" fill="none" stroke-linecap="round"/>
  <ellipse cx="114" cy="108" rx="4.6" ry="3.4" fill="#fff"/><ellipse cx="136" cy="108" rx="4.6" ry="3.4" fill="#fff"/><circle cx="114.6" cy="108" r="2.6" fill="#1c100a"/><circle cx="136.6" cy="108" r="2.6" fill="#1c100a"/>
  <path d="M125 108l-3.6 11q3.6 3 7.2 0" fill="none" stroke="#000" stroke-opacity=".32" stroke-width="2" stroke-linecap="round"/>`;
}
const SHOULD = 'M56 178C58 152 82 148 104 143L125 158 146 143C168 148 192 152 194 178Z';
const FIG = {
  /* الشايب: عِمّة ولحية وشال */
  K:(s,[a,b],sk)=>`<path d="${SHOULD}" fill="#fbf7ee"/><path d="M104 143 125 158 146 143 143 178H107Z" fill="#e9e0cd"/>
   <path d="M88 146q-12 14-12 32h24q-2-18 6-33zM162 146q12 14 12 32h-24q2-18-6-33z" fill="${a}"/><path d="M82 178q1-14 8-26M168 178q-1-14-8-26" stroke="#f3b33e" stroke-width="2.6" fill="none"/>
   ${face(sk,'#d9d3c7')}
   <path d="M100 112q0 44 25 50 25-6 25-50-4 11-12 11-13-5-26 0-8 0-12-11z" fill="#efeae0"/><path d="M113 124q12-6 24 0-12 7-24 0z" fill="#fff"/><path d="M118 130q7 4 14 0" stroke="#7a3b2a" stroke-width="2.4" fill="none" stroke-linecap="round"/>
   <path d="M92 92q-6-34 33-37 39 3 33 37-9-13-33-13t-33 13z" fill="#fffdf7"/><path d="M93 86q28-24 63-10M95 74q30-20 56-9M99 90q26-19 58-4M106 63q20-9 36-2" stroke="#cfc4ae" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M92 92q9-13 33-13t33 13q2 4-1 5-10-10-32-10t-32 10q-3-1-1-5z" fill="#efe7d6"/>`,
  /* البنت: توب سوداني وحلق دهب */
  Q:(s,[a,b],sk)=>`<path d="M125 54c-36 0-42 34-41 60 0 20-9 32-28 40v24h138v-24c-19-8-28-20-28-40 1-26-5-60-41-60z" fill="${b}"/>
   ${face(sk)}<path d="M100 108q-1-32 25-32t25 32q-3-20-25-23-22 3-25 23z" fill="#1c100a"/><path d="M125 77v9" stroke="${sk}" stroke-width="1.6"/>
   <path d="M116 126q9-5 18 0-9 9-18 0z" fill="#a62a32"/><circle cx="131" cy="118" r="1.9" fill="#f3b33e"/>
   <g fill="none" stroke="#f3b33e" stroke-width="3.2"><circle cx="99" cy="126" r="6.5"/><circle cx="151" cy="126" r="6.5"/></g>
   <path d="M125 58c-31 0-36 30-35 56 0 22-10 34-34 42v22h52c-8-18-12-36-11-60 1-28 8-43 28-43s27 15 28 43c0 11-1 21-4 30l45 30v-22c-24-8-34-20-34-42 1-26-4-56-35-56z" fill="${a}"/>
   <path d="M62 178c22-10 66-14 91-46 3 24 24 32 41 38v8z" fill="${a}"/><path d="M64 176c22-9 64-14 88-42M125 63c-26 0-31 27-30 51M125 63c26 0 31 27 30 51" stroke="#ffd98a" stroke-width="2.6" fill="none" stroke-linecap="round"/>
   <g fill="#ffd98a"><circle cx="80" cy="161" r="2.4"/><circle cx="102" cy="169" r="2.4"/><circle cx="168" cy="160" r="2.4"/><circle cx="182" cy="171" r="2.4"/></g>`,
  /* الولد: طاقية وجلابية */
  J:(s,[a,b],sk)=>`<path d="${SHOULD}" fill="${a}"/><path d="M108 142 125 160 142 142 147 146 129 172V178H121V172L103 146Z" fill="${b}"/><path d="M121 160h8v18h-8z" fill="#ffd98a"/><circle cx="125" cy="167" r="1.7" fill="${b}"/>
   <ellipse cx="99.500" cy="111" rx="4.500" ry="7" fill="${sk}"/><ellipse cx="150.500" cy="111" rx="4.500" ry="7" fill="${sk}"/>${face(sk)}
   <path d="M99 104q0-14 5-18h42q5 4 5 18-4-9-7-12h-38q-3 3-7 12z" fill="#1c100a"/><path d="M114 125q11 10 22 0-3 3-11 3t-11-3z" fill="#fff" stroke="#7a3b2a" stroke-width="1.8" stroke-linejoin="round"/>
   <path d="M99 90q-1-31 26-31t26 31q-26-8-52 0z" fill="#fffdf7"/><path d="M99 90q26-8 52 0l-.6-8q-25-8-50.800 0z" fill="${a}"/><path d="M103 84l5-5 5 4 5-5 5 4 5-4 5 4 5-4 5 5 4-3" stroke="#ffd98a" stroke-width="2.200" fill="none" stroke-linejoin="round"/><path d="M125 59v13M113 62l4 11M137 62l-4 11" stroke="#d8cdb6" stroke-width="2" stroke-linecap="round"/>`,
};
const CARD0 = `<rect x="1.500" y="1.500" width="247" height="347" rx="20" fill="#fffdf8" stroke="#cdbf9f" stroke-width="3"/>`;
function card(r, s, w=100, art){
  let g = CARD0; const id = 'c'+(++_id);
  if(r==='back') g = `<rect x="1.500" y="1.500" width="247" height="347" rx="20" fill="#fffdf8" stroke="#cdbf9f" stroke-width="3"/><defs><pattern id="${id}" width="36" height="36" patternUnits="userSpaceOnUse"><path d="M18 1 35 18 18 35 1 18Z" fill="none" stroke="#f3b33e" stroke-opacity=".6" stroke-width="2"/><path d="M18 11 25 18 18 25 11 18Z" fill="#f3b33e" fill-opacity=".45"/></pattern></defs>
    <rect x="13" y="13" width="224" height="324" rx="12" fill="#0f3158"/><rect x="13" y="13" width="224" height="324" rx="12" fill="url(#${id})"/><rect x="21" y="21" width="208" height="308" rx="8" fill="none" stroke="#f3b33e" stroke-width="3"/><circle cx="125" cy="175" r="62" fill="#0c2443" stroke="#f3b33e" stroke-width="4"/><image href="/assets/logo-main.png" x="70" y="120" width="110" height="110"/>`;
  else if(r==='joker') g += `<rect x="20" y="20" width="210" height="310" rx="12" fill="#0f3158"/><path d="M125 50 210 175 125 300 40 175Z" fill="#17457a"/><image href="/assets/ui/nut.webp" x="32" y="92" width="186" height="166"/><g fill="#f3b33e" font-family="AJ" font-weight="900" font-size="34" text-anchor="middle"><text x="125" y="66">جوكر</text><text transform="translate(125 284) rotate(180)">جوكر</text></g>`;
  else {
    const col = SUIT[s].c, idx = `<text x="29" y="50" font-family="AJ" font-weight="800" font-size="${r==='10'?40:46}" ${r==='10'?'letter-spacing="-4"':''} text-anchor="middle" fill="${col}">${r}</text>${sym(s,29,79,30)}`;
    const cor = idx+`<g transform="rotate(180 125 175)">${idx}</g>`;
    if(FIG[r]){
      const cl = CLOTH[s], half = art===false ? '' : FIG[r](s, cl, SKIN[s]);
      g += `<defs><clipPath id="${id}"><rect x="54" y="34" width="142" height="141"/></clipPath></defs><rect x="54" y="34" width="142" height="282" rx="10" fill="${cl[0]}" fill-opacity=".13"/>
       ${[0,180].map(a=>`<g transform="rotate(${a} 125 175)"><g clip-path="url(#${id})">${half}</g>${sym(s,73,55,25)}</g>`).join('')}
       <rect x="54" y="169" width="142" height="12" fill="${cl[1]}"/><path d="M58 175l6-4 6 4 6-4 6 4 6-4 6 4 6-4 6 4 6-4 6 4 6-4 6 4 6-4 6 4 6-4 6 4 6-4 6 4 6-4 6 4 6-4 6 4" stroke="#ffd98a" stroke-width="2" fill="none"/><rect x="54" y="34" width="142" height="282" rx="10" fill="none" stroke="${cl[1]}" stroke-width="3"/>`;
    } else if(r==='A') g += `<path d="M125 96 188 175 125 254 62 175Z" fill="none" stroke="#e0a52f" stroke-width="3"/><path d="M125 82 199 175 125 268 51 175Z" fill="none" stroke="#e0a52f" stroke-opacity=".45" stroke-width="2"/>${sym(s,125,175,84)}`;
    else { g += LAY[r].map(([x,y])=>sym(s,x,y,42)+sym(s,250-x,350-y,42,1)).join('')+(MID[r]||[]).map(([x,y])=>sym(s,x,y,42)).join('');
      if(r==='8') g += sym(s,M,223,42,1); if(r==='10') g += sym(s,M,239,42,1); }
    g += cor;
  }
  return `<svg class="card" width="${w}" height="${w*1.4}" viewBox="0 0 250 350">${g}</svg>`;
}
const RANKS = ['A','2','3','4','5','6','7','8','9','10','J','Q','K'];
