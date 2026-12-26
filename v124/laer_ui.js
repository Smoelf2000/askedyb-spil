/* DREADKNELL: det, man ser af laer.js: gaverne øverst på skærmen, knapper, der først kommer, når de kan bruges, det næste mål og rådet, når man falder. */
/* en gave: navnet og én sætning øverst i seks sekunder. Den stopper intet, og en gylden ring viser knappen */
let gaveNr=0,lysKnap=null;const lysVaek=()=>{if(lysKnap){lysKnap.classList.remove('nyknap');lysKnap=null}};
window.gaveVis=g=>{const b=$('gave'),n=++gaveNr;b.hidden=true;b.innerHTML=`${svg(IC[g.ic]?g.ic:'sun')}<span><i>${esc(tr('Nyt'))}</i><b>${esc(tr(g.n))}</b><em>${esc(tr(g.d))}</em></span>`;void b.offsetWidth;b.hidden=false;
  lysVaek();if(g.at){lysKnap=$(g.at);lysKnap.classList.add('nyknap')}setTimeout(()=>{if(n===gaveNr){b.hidden=true;lysVaek()}},6200)};
HOOK.push(t=>{if(t==='build'||t==='die'){$('gave').hidden=true;lysVaek()}});
const hudL=hud;hud=function(){hudL();const u=!!H.aab&&!H.laan&&!H.hop,f=!!G.p.form;
  for(const[id,v]of[['s1',u&&!f&&!bliver('plads1',!!H.slots[1])],['s2',u&&!f&&!bliver('plads2',!!H.slots[2])],['s3',u&&!f&&!kan('ult')],['bDash',u&&!kan('rul')],['bGuard',u&&!kan('parade')]])set('vent'+id,v,v=>$(id).classList.toggle('vent',v));
  if(every('naest',.5)||last.naest===undefined){const m=udenFjender()?naestMaal():'';set('naest',m,v=>{$('qN').textContent=v?tr(v):'';$('qN').classList.toggle('paa',!!v)})}};
/* når vogteren løfter armen, viger det råd, der står, for det om at rulle */
HOOK.push(t=>{if(t==='tick'&&tip&&tip.id!=='rul'&&iStart()&&G.st&&G.st.langsom&&!seenTips().rul&&G.st.vogter.hp>0){endTip(0);tipT=-9;seenTips().gaa=seenTips().slaa=1}});
/* faldet: hvad ramte, og hvad gør man ved det */
const doedKort=()=>{const r=doedRaad();return r?`<div class="raad"><b>Ramt af ${esc(r.hvem)}</b><span>${esc(r.raad)}</span>${r.pots?`<span>${r.pots===1?'Du havde stadig 1 eliksir':`Du havde stadig ${r.pots} eliksirer`}</span>`:''}</div>`:''};
const moreL=window.moreHook;window.moreHook=(b,d)=>{if(d.do==='aabnalt'){aabnAlt();SFX.lvl();last={};toast('Alt er åbent','','#ffd75e');draw();return true}return moreL?moreL(b,d):false};
