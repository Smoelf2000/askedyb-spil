/* DREADKNELL: kampknapperne i højre side. Hver evne har sit eget maleri og sin egen farve (IKON, arkene e1-e3 og e8), slagknappen viser det våben, helten har i hånden,
   og rammerne er af sten og metal (knapramme.webp). KNAP.maleri giver indholdet til en knap, KNAP.saet lægger det på og giver knappen skæret. */
'use strict';
window.KNAP=(()=>{
/* skikkelsernes evner låner det maleri, der ligner: tegn i IC til navn på arket */
const LAAN={spring:'ev_leap',shout:'ev_cry',le:'ev_draen',meteor:'ev_meteor',bash:'ev_quake',forband:'ev_forband',multi:'ev_lig',faelde:'ev_faelde',orb:'ev_raise',charge:'ev_charge',spin:'ev_storm',fire:'ev_ball',sun:'ult_knight',haer:'ev_haer',hammer:'ev_pillar',nova:'ev_nova',twin:'ev_twin',hourglass:'ev_prison'};
const hex=c=>'#'+c.map(v=>Math.round(Math.min(1,v)*255).toString(16).padStart(2,'0')).join('');
/* den store knap, når der er nogen at tale med eller noget at bruge: fagets maleri. Alt uden et fag får den åbne hånd med lyset */
const FAGB={moent:'kn_moent',hammer:'kn_hammer',pot:'kn_pot',kiste:'kn_kiste',map:'kn_map',node:'kn_node',byg:'kn_byg',hjul:'kn_hjul',krog:'kn_krog',jagt:'ev_jagt',bash:'vaern_knight',hand:'kn_haand',gave:'kn_haand'};
/* navnet på maleriet: en evne, en skikkelses evne eller et fast navn */
const navn=k=>!k?'tom':typeof k==='string'?k:k.id&&IKON.PLADS['ev_'+k.id]?'ev_'+k.id:LAAN[k.ic];
/* [indhold, farve]. Er arket ikke hentet, bruges det gamle tegn */
function maleri(k,ic,f){const n=navn(k),u=IKON.bil(n);return u?[`<img class="fl" src="${u}" alt="">`,IKON.farve(n)]:[tegn(ic||k&&k.ic,f),f||'#9a7bea']}
const tegn=(ic,f)=>IC[ic]?`<span class="tg" style="--f:${f||'#9a7bea'}">${svg(ic)}</span>`:'<i class="lock"></i>';
function saet(id,[h,f],mere=''){const b=$(id);b.innerHTML=h+mere;b.style.setProperty('--f',f)}
const RESERVE={weaver:'sabre0',knight:'sword0',witch:'staffh0',binder:'N_w00',falk:'F_w00'};
/* slagknappen: våbnet i hånden på en bund i tingens farve, en klo i en skikkelse, og fagets tegn, når der er nogen at tale med */
function slag(fag,form){if(fag)return maleri(FAGB[fag]||'kn_haand',fag,'#4fdc9a');if(form)return maleri('klo','le',hex(form.F.c));
  const w=H.gear.w,u=w?img(w):IKON.bil(RESERVE[H.cls]),f=w&&w.q?QC[w.q]:'#d98a4a';return u?[`<span class="vb"><img src="${u}" alt=""></span>`,f]:[tegn('blade',f),f]}
return{LAAN,FAGB,navn,maleri,saet,slag,tegn,hex}})();
