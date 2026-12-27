/* DREADKNELL: vejen fra niveau 30 til 40 på evnesiden. Rækken under evnerne viser de seks trin, og hvert trin har sin egen side til højre. Reglerne står i veje.js.
   Rækken er der først, når det nærmer sig (VEJT.vis). Intet her åbner sig selv. */
let vejSe=null;
const vejBil=(n,ic)=>KNAP.maleri(n,ic)[0];
/* de trin, helten har. En klasse uden veje har kun de to former og toppen */
function vejTrin(){const v=vejAf(),V=vejeFor().length,b=H.beg||[],L=[];
  if(V)L.push({l:VEJT.vej,n:v?v.n:'Din vej',b:v?'vej_'+v.id:'laas',ny:!v,s:'v30'},{l:VEJT.evne,n:v?v.ev.n:'Egen evne',b:v?'ev_'+v.id:'laas',s:v&&H.lvl>=VEJT.evne?v.id:'v32'});
  const f=i=>({l:VEJT.begge[i],n:'Begge former',b:b[i]?'ev_'+b[i]:'begge',ny:i<begMax()&&!b[i],s:'v'+VEJT.begge[i]});
  L.push(f(0));if(V)L.push({l:VEJT.ult,n:v?v.ult.n:'Egen ultimativ',b:v?'ult_'+v.id:'laas',s:v&&H.lvl>=VEJT.ult?'ult':'v36'});L.push(f(1),{l:MEST.top,n:'Mesterpoint',b:'top40',s:'v40'});return L}
function vejRaekke(){if(H.lvl<VEJT.vis)return'';return`<div class="vejr" role="group" aria-label="Vejen til niveau 40">${vejTrin().map(q=>{const o=H.lvl>=q.l;return`<button data-sk="${q.s}" class="${o?'har':''}${q.ny&&o?' ny':''}${selSk===q.s?' sel':''}" aria-label="${q.n}">${vejBil(q.b)}<b>${q.l}</b></button>`}).join('')}</div>`}
/* vejens egen evne står også sammen med forsvaret og den ultimative, så den er at finde, hvor man leder efter sine evner */
function vejNode(){const v=vejAf();if(!v||H.lvl<VEJT.evne)return'';const r=H.sk[v.id]||0;return`<button class="node act has${selSk===v.id?' sel':''}${H.sp&&r<RANK?' kan':''}" data-sk="${v.id}" aria-label="${v.ev.n}">${vejBil('ev_'+v.id)}</button><small>Din vej</small>`}
const vejAab=l=>H.lvl<l?`<p class="sub">Åbner på niveau ${l}</p>`:'';
function vejDet(l){
  if(l===VEJT.vej)return vejSide();
  if(l===VEJT.evne||l===VEJT.ult){const v=vejAf(),e=v&&(l===VEJT.ult?v.ult:v.ev);return e?`${evneTop(l===VEJT.ult?'ult:'+v.id:v.id,e.n)}${vejAab(l)}<p>${e.d}</p><p class="hint">Den kommer af sig selv og koster intet point.</p>`:`<h3>${l===VEJT.ult?'Egen ultimativ evne':'Egen evne'}</h3>${vejAab(l)}<p>${H.lvl<VEJT.vej?`Den følger med den vej, du vælger på niveau ${VEJT.vej}.`:'Den følger med den vej, du vælger.'}</p>`}
  if(l===MEST.top)return`<h3>Mesterpoint</h3>${vejAab(l)}<p>Niveauerne stopper her. Derefter giver erfaring mesterpoint, som aldrig hører op. Du giver dem ud under Karakter.</p>`;
  const i=VEJT.begge.indexOf(l),id=(H.beg||[])[i],K=C.sk.filter(k=>k.valg&&(H.sk[k.id]||0)>=VALGRANG);
  return`<h3>Begge former</h3>${vejAab(l)}<p class="detx">${i?'Endnu en evne får begge sine former på én gang.':'Vælg en evne, der skal have begge sine former på én gang.'} Du kan altid flytte det til en anden.</p>${H.lvl<l?'':K.length?`<div class="begl">${K.map(k=>`<button data-begge="${k.id}" class="${begge(k)?'on':''}">${KNAP.maleri(k,k.ic)[0]}<span><b>${k.n}</b>${(BEGGE[k.id]||{}).d||k.d}</span></button>`).join('')}</div>`:`<p class="ny">Ingen af dine evner har rang ${VALGRANG} endnu.</p>`}`}
/* de to veje ved siden af hinanden. Tryk på en for at se den, og vælg den med knappen nederst */
function vejSide(){const L=vejeFor(),h=vejAf(),v=L.find(q=>q.id===vejSe)||h||L[0],ok=H.lvl>=VEJT.vej,pris=vejPris(),nu=h===v,A=window.KLIP&&KLIP.aaben&&KLIP.nu.id;
  const del=(l,b,e,kl)=>`<li${l===VEJT.vej?' class="fast"':''}><i>${b}</i><span><b>${e.n}</b> <small>niveau ${l}</small><br>${e.d}${kl&&A!==kl?`<button class="klipk" data-klip="se:${kl}"><i></i>Se den i brug</button>`:''}${kl&&A===kl?KLIP.html(kl):''}</span></li>`;
  return`<div class="vejv">${L.map(q=>`<button data-vejse="${q.id}" class="${q===v?'on':''}" style="--v:${q.col}">${vejBil('vej_'+q.id)}<b>${q.n}</b>${q===h?'<small>Din vej</small>':''}</button>`).join('')}</div><p>${v.d}</p><ul class="vejl">${del(VEJT.vej,svg(v.pas.ic),v.pas,'pas:'+v.id)}${del(VEJT.evne,vejBil('ev_'+v.id),v.ev,v.id)}${del(VEJT.ult,vejBil('ult_'+v.id),v.ult,'ult:'+v.id)}</ul>
  <div class="row"><button class="btn" data-vejvalg="${v.id}" ${ok&&!nu&&(!h||G.safe&&H.gold>=pris)?'':'disabled'}>${!ok?'Åbner på niveau '+VEJT.vej:nu?'Din vej':!h?'Vælg '+v.n:!G.safe?'Skiftes i lejren':`Skift for ${fmt(pris)} guld`}</button></div>${ok&&!h?`<p class="hint">Du kan skifte vej i lejren for guld.</p>`:''}`}
/* det tredje kort under en evnes to former, fra niveau 34 */
function beggeKort(k,r){if(H.lvl<VEJT.begge[0])return'';const paa=begge(k),n=(H.beg||[]).slice(0,begMax()).length,fuld=!paa&&n>=begMax();
  return`<button data-begge="${k.id}" class="beg${paa?' on':r<VALGRANG?seKlip(k.id,2)?' laas vis':' laas':''}">${vejBil('begge')}<span><b>Begge på én gang</b> <small>${n} af ${begMax()} brugt</small><br>${(BEGGE[k.id]||{}).d||''}${fuld?` <em>Flyttes hertil fra ${C.sk.find(s=>s.id===H.beg[0]).n}.</em>`:''}</span></button>`}
const uiV=window.uiHook;window.uiHook=(b,d)=>{
  if(d.vejse){SFX.ui();vejSe=d.vejse;draw();return true}
  if(d.vejvalg){if(vejVaelg(d.vejvalg)){SFX.lvl();last={};persist();tegnRul()}return true}
  if(d.vejult!==undefined){H.vejU=+d.vejult;H.form=null;formSel=null;last={};SFX.lvl();persist();draw();return true}
  if(d.begge&&(H.sk[d.begge]||0)<VALGRANG){SFX.ui();KLIP.aabn(d.begge,2);tegnRul();return true}
  if(d.begge){if(!begge(C.sk.find(k=>k.id===d.begge))||selSk===d.begge||/^v/.test(selSk)){begVaelg(d.begge);SFX.lvl();calc();last={};persist();tegnRul()}return true}
  return uiV?uiV(b,d):false};
