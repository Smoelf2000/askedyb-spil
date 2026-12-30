/* DREADKNELL: vejen fra niveau 30 til 40 på evnesiden: valget mellem de to veje (vejSide), linjen under evnerne (vejRaekke) og siden for begge former. Reglerne står i veje.js.
   Linjen er der først, når det nærmer sig (VEJT.vis). */
let vejSe=null;   // det, klippet på valgsiden viser: vejens evne eller 'ult:' og vejen
let vejSenere=0;   // man har set valget og gået tilbage: så åbner det ikke af sig selv igen
const vejVent=()=>H.lvl>=VEJT.vej&&vejeFor().length>0&&!H.vej&&!vejSenere;
const vejBil=(n,ic)=>KNAP.maleri(n,ic)[0];
/* på knappen: vejens mærke i hjørnet af den nye ultimative, så den aldrig ligner den gamle, og et lille Ny, til den er brugt (.vejny). I menuen vises Ny kun med ny */
const vejPynt=(k,ny)=>{const v=vejAf();return!v||k==='ult'&&!(H.lvl>=VEJT.ult&&H.vejU!==0)?'':(k==='ult'?`<i class="vejm" style="--v:${v.col}">${vejBil('vej_'+v.id)}</i>`:'')+`<em class="vejnyt${ny?' vis':''}">${tr('Ny')}</em>`};
/* linjen under evnerne: din vej, og fra niveau 34 de evner, der har begge former. To knapper med ord på, så man ikke skal gætte */
function vejRaekke(){const V=vejeFor().length&&H.lvl>=VEJT.vis,v=vejAf(),m=begMax(),n=(H.beg||[]).slice(0,m).length;if(!V&&!m)return'';
  const knap=(s,b,t,u,ny)=>`<button data-sk="${s}" class="${ny?'ny vent':''}${selSk===s?' sel':''}">${b.map(q=>vejBil(q)).join('')}<span><b>${t}</b><small>${u}</small></span>${vTegn(ny)}</button>`;
  return`<div class="vejr">${V?knap('v30',v?['vej_'+v.id]:H.lvl<VEJT.vej?['laas']:vejeFor().map(q=>'vej_'+q.id),v?v.n:'Vælg din vej',!v?(H.lvl<VEJT.vej?'Niveau '+VEJT.vej:'To veje venter'):H.lvl<VEJT.evne?'Ny evne på niveau '+VEJT.evne:H.lvl<VEJT.ult?'Ny ultimativ på niveau '+VEJT.ult:'Din vej',vejMgl()):''}${m?knap('v'+VEJT.begge[0],['begge'],'Begge former',n+' af '+m+' brugt',begMgl()):''}</div>`}
/* vejens egen evne står også sammen med forsvaret og den ultimative, så den er at finde, hvor man leder efter sine evner */
function vejNode(){const v=vejAf();if(!v||H.lvl<VEJT.evne)return'';const r=H.sk[v.id]||0;return`<button class="node act has${selSk===v.id?' sel':''}${H.sp&&r<RANK?' kan':''}" data-sk="${v.id}" aria-label="${v.ev.n}">${vejBil('ev_'+v.id)}</button><small>Din vej</small>`}
/* siden for de evner, der får begge former */
function vejDet(){const m=begMax(),n=(H.beg||[]).slice(0,m).length,K=C.sk.filter(k=>k.valg&&(H.sk[k.id]||0)>=VALGRANG);
  return`<h3>Begge former</h3><p class="detx">Vælg ${m===2?'to evner, der':'en evne, der'} skal have begge sine former på én gang. Før måtte du nøjes med den ene. Du kan flytte det i lejren.</p><p class="sub">${n} af ${m} brugt</p>${K.some(k=>!begFri(k))?laasLinje():''}${K.length?`<div class="begl">${K.map(k=>`<button data-begge="${k.id}" class="${begge(k)?'on':begFri(k)?'':'laas'}">${KNAP.maleri(k,k.ic)[0]}<span><b>${k.n}</b>${(BEGGE[k.id]||{}).d||k.d}</span></button>`).join('')}</div>`:`<p class="ny">Ingen af dine evner har rang ${VALGRANG} endnu.</p>`}`}
/* valget af vej fylder hele siden: de to veje ved siden af hinanden med et billede, én sætning og det, man får på 32 og 36.
   Der kører ét klip ad gangen. Et tryk på det, man får, viser det i vejens eget billede. Et tryk på billedet går tilbage til evnerne ligesom Tilbage og vælger ikke noget. Man vælger én gang, og resten kommer af sig selv */
function vejSide(){const L=vejeFor(),h=vejAf(),ok=H.lvl>=VEJT.vej,pris=vejPris(),ro=calm||!window.KLIP||KLIP.gik,A=vejSe||(ro?'':(h||L[0]).id);
  if(A&&window.KLIP&&!KLIP.gik&&(!KLIP.aaben||KLIP.nu.id!==A))KLIP.vis(A);const klip=A&&window.KLIP&&KLIP.aaben;
  const faar=(id,b,l,n,t)=>`<button data-vejse="${id}" class="${klip&&A===id?'on':''}" aria-label="Se ${n}">${vejBil(b)}<span><small>${t}</small><b>${n}</b></span></button>`;
  const kort=v=>{const top=[v.n,v.ord,1],her=klip&&(A===v.id||A==='ult:'+v.id),nu=h===v;return`<article class="vejc${nu?' min':''}" style="--v:${v.col}"><button class="vejp" data-vejud="1" aria-label="Tilbage til evnerne">${her?KLIP.html(A,top):`<div class="klip top vejb">${vejBil('vej_'+v.id)}<h3>${top[0]}</h3><p class="sub">${top[1]}</p></div>`}</button><p>${v.d}</p>
    <div class="vejf">${faar(v.id,'ev_'+v.id,VEJT.evne,v.ev.n,'Evne på niveau '+VEJT.evne)}${faar('ult:'+v.id,'ult_'+v.id,VEJT.ult,v.ult.n,'Ultimativ på niveau '+VEJT.ult)}</div>
    ${nu?'<p class="vejn">Din vej</p>':`<button class="btn${h?' alt':''}" data-vejvalg="${v.id}" ${ok&&(!h||vejSkift()&&H.gold>=pris)?'':'disabled'}>${!ok?'Åbner på niveau '+VEJT.vej:!h?'Vælg '+v.n:!vejSkift()?'Skiftes i lejren':pris?`Skift for ${fmt(pris)} guld`:'Vælg '+v.n}</button>`}</article>`};
  return`<section class="vejs"><header><button class="link" data-vejud="1">Tilbage</button><p>${h?'Det nye kommer af sig selv.':'Vælg én. Du beholder alle dine evner, og det nye kommer af sig selv.'}</p></header><div class="vejto">${L.map(kort).join('')}</div></section>`}
/* det tredje kort under en evnes to former, fra niveau 34 */
function beggeKort(k,r){if(H.lvl<VEJT.begge[0])return'';const paa=begge(k),n=(H.beg||[]).slice(0,begMax()).length,fuld=!paa&&n>=begMax(),fri=begFri(k);
  return`<button data-begge="${k.id}" class="beg${paa?' on':r<VALGRANG||!fri?seKlip(k.id,2)?' laas vis':' laas':''}">${vejBil('begge')}<span><b>Begge på én gang</b> <small>${n} af ${begMax()} brugt</small><br>${(BEGGE[k.id]||{}).d||''}${fuld&&fri?` <em>Flyttes hertil fra ${C.sk.find(s=>s.id===H.beg[0]).n}.</em>`:''}</span>${!fri&&!paa&&r>=VALGRANG?`<i class="laast">${svg('laas')}</i>`:''}</button>`}
const uiV=window.uiHook;window.uiHook=(b,d)=>{
  if(d.vejse){SFX.ui();vejSe=d.vejse;if(window.KLIP&&!KLIP.gik)KLIP.aabn(vejSe);draw();return true}
  if(d.vejud){SFX.ui();vejSe=null;selSk=null;vejSenere=1;draw();return true}
  if(d.vejvalg){if(vejVaelg(d.vejvalg)){SFX.lvl();last={};persist();vejSe=null;selSk=H.sk[H.vej]?H.vej:null;draw()}return true}   // valget er taget: tilbage til evnerne, hvor det nye ligger
  if(d.vejult!==undefined){H.vejU=+d.vejult;H.form=null;formSel=null;last={};SFX.lvl();persist();draw();return true}
  if(d.begge&&(H.sk[d.begge]||0)<VALGRANG){SFX.ui();KLIP.aabn(d.begge,2);draw();return true}
  if(d.begge){if(!begge(C.sk.find(k=>k.id===d.begge))||selSk===d.begge||/^v/.test(selSk)){if(!begTryk(d.begge)){SFX.ui();if(!/^v/.test(selSk))KLIP.aabn(d.begge,2);draw();return true}SFX.lvl();calc();last={};persist();draw()}return true}
  return uiV?uiV(b,d):false};
