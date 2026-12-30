/* DREADKNELL: evnerne som et træ. Der skal være mindst ét point i evnen lige ovenover (traeOver), før den nedenunder kan læres. Niveauet i TIER gælder stadig.
   Hver gren har to baner: til venstre de evner, man selv bruger, og til højre dem, der altid virker. Grenens øverste evne er begyndelsen på begge. Derfor skal man aldrig købe en evne af den ene slags for at nå en af den anden, bortset fra den øverste.
   Banerne regnes ud af b, t og use i data.js, så en ny evne finder selv sin plads. Vejens egen evne (b:-1) står uden for træet.
   traeRens   tager de evner ud, der mangler den ovenover. Kaldes af mend i save.js, så en helt fra før træet får sine point igen, også når han kommer fra en telefon med en gammel udgave
   traeFyld   sætter i stedet det manglende point ind. Bruges på gemte builds, så de stadig kan bruges
   H.traeNy   de point, helten fik igen, til de er brugt. H.traeFri: én gratis nulstilling. Prøves af tools/t-trae.js */
const traeAlle=cls=>CLS[cls||H.cls].sk,traeOver=(k,cls)=>{if(!k||k.b<0||!k.t)return null;const L=traeAlle(cls).filter(s=>s.b===k.b&&s.t<k.t);return L.filter(s=>s.t&&!s.use===!k.use).sort((a,b)=>b.t-a.t)[0]||L.find(s=>!s.t)};
/* evnen ovenover, hvis den mangler, ellers null */
const traeMangler=(k,sk=H.sk,cls)=>{const o=traeOver(k,cls);return o&&!sk[o.id]?o:null};
const kanLaeres=k=>!!k&&H.sp>0&&(k.b>=0||k.id===H.vej)&&H.lvl>=TIER[k.t]&&(H.sk[k.id]||0)<RANK&&!traeMangler(k);
function traeRens(sk,cls){let n=0;for(const k of[...traeAlle(cls)].sort((a,b)=>a.t-b.t))if(sk[k.id]&&traeMangler(k,sk,cls)){n+=sk[k.id];delete sk[k.id]}return n}
/* pointet tages fra den evne, der har flest, så buildet ikke bliver dyrere */
function traeFyld(sk,cls){const A=traeAlle(cls);for(const k of A)if(sk[k.id])for(let o=traeMangler(k,sk,cls);o;o=traeMangler(o,sk,cls)){const m=A.filter(s=>s.b>=0&&sk[s.id]>1).sort((a,b)=>sk[b.id]-sk[a.id])[0];if(m)sk[m.id]--;sk[o.id]=1}return sk}
/* kan der tages et point fra evnen, uden at en evne nedenunder står alene? */
const traeKanAf=(id,sk=H.sk)=>sk[id]>1||!traeAlle().some(k=>sk[k.id]&&(traeOver(k)||{}).id===id);
/* en helt fra før træet. Evnerne på knapperne følger med, og er der ingen tilbage, kommer en, han kan, på den første */
function traeHelt(h){const n=traeRens(h.sk,h.cls);if(!n)return;h.sp+=n;h.traeNy=n;h.traeFri=1;h.slots=[0,1,2].map(i=>h.sk[(h.slots||[])[i]]?h.slots[i]:null);if(!h.slots.some(Boolean))h.slots[0]=(traeAlle(h.cls).find(s=>s.use&&h.sk[s.id])||{}).id||null}
const traeOrd=n=>n===1?'Du har fået 1 evnepoint tilbage':`Du har fået ${n} evnepoint tilbage`;
HOOK.push(t=>{if(t!=='tick'||!H||!H.traeNy||H.traeSagt||G.mode!=='play'||G.t<2)return;H.traeSagt=1;besked('Evnerne bygger nu på hinanden',traeOrd(H.traeNy)+'. Brug dem under Evner','#ffd75e',8)});
/* ---------- Point til overs ----------
   Man kan finde flere evnepoint i verden, end træet kan bruge. Dem, der aldrig bliver plads til, bliver til mesterpoint (H.mest.f, bog.js). Pladserne til vejens evne tæller med, også før niveau 32, så man altid har point til den.
   Det gør ingen forskel, om pointene er brugt endnu: en nulstilling eller et andet build ændrer ikke, hvor mange der er til overs. Det sker ude i spillet og aldrig i menuen, så fortryd ikke bliver forstyrret */
const traePlads=()=>C.sk.reduce((n,k)=>n+(k.b<0?0:RANK-(H.sk[k.id]||0)),0)+RANK-(H.vej&&H.sk[H.vej]||1);
const traeFuldt=()=>C.sk.every(k=>k.b<0||H.sk[k.id]>=RANK)&&!C.sk.some(kanLaeres);
/* de point, der kan bruges lige nu. Er træet fyldt før niveau 32, venter resten på vejens evne, og så lyser der ikke noget */
const evneFri=()=>H.sp>0&&!traeFuldt()?H.sp:0;
function traeOverskud(){const n=H.sp-traePlads();if(!(n>0))return 0;H.sp-=n;mester().f=(mester().f||0)+n;return n}
let traeUr=0;
HOOK.push((t,d)=>{if(t!=='tick'||!H||H.laan||G.mode!=='play'||G.t<2||(traeUr-=d)>0)return;traeUr=1;const n=traeOverskud();if(!n)return;
  besked('Evnepoint til overs',n===1?'Et evnepoint blev til et mesterpoint. Brug det under Karakter':`${n} evnepoint blev til mesterpoint. Brug dem under Karakter`,'#ffd75e',8);SFX.lvl();persist()});
/* ---------- Nulstil og fortryd ---------- */
const nulstilPris=()=>H.traeFri?0:H.lvl*40;
function nulstil(){const c=nulstilPris();if(H.gold<c)return false;H.gold-=c;delete H.traeFri;delete H.traeNy;const f=C.sk.find(s=>s.use).id;H.sp+=Object.values(H.sk).reduce((a,b)=>a+b,0)-1;H.sk={[f]:1};H.slots=[f,null,null];vejIgen();return true}
/* de point, der er brugt, siden menuen blev åbnet. Det sidste tages først, så en evne nedenunder aldrig mister den ovenover. Er evnerne ændret på en anden måde imens (nulstillet, et andet build), er der ikke noget at fortryde */
let traeTryk=[];
const traeNu=()=>JSON.stringify([H.sk,H.sp]);
const traeSidste=()=>{const q=traeTryk[traeTryk.length-1];return q&&q.h===H&&q.nu===traeNu()?q:null};
const traeHusk=id=>{traeTryk.push({h:H,id,nu:traeNu()})};
function fortrydEvne(){const q=traeSidste();if(!q)return null;traeTryk.pop();const id=q.id;H.sp++;if(--H.sk[id]<1){delete H.sk[id];H.slots=H.slots.map(s=>s===id?null:s);if(H.beg)H.beg=H.beg.filter(b=>b!==id)}return id}
/* ---------- Tallene før og efter det næste point ---------- */
/* rækker af [navn, nu, bagefter]. En evne, der altid virker, prøves på helten selv, så tallene er hans egne */
function traeTal(k){const L=traeTalAlle(k),n=L.filter(q=>q[1]!==q[2]);return n.length?n:L}   // et tal, der ikke ændrer sig, står der kun, når der ikke er andre
function traeTalAlle(k){const r=H.sk[k.id]||0;if(r>=RANK)return[];const pct=v=>talKort(v)+' %';
  if(k.p){const L=Object.keys(k.p).filter(q=>KLIPTAL[q]),maal=()=>{calc();return L.map(q=>KLIPTAL[q][1](S))},foer={...H.sk};let a,b;try{a=maal();H.sk={...foer,[k.id]:r+1};b=maal()}finally{H.sk=foer;calc()}
    return L.map((q,i)=>[KLIPTAL[q][0],...[a[i],b[i]].map(v=>KLIPTAL[q][2]?pct(v):talKort(v))])}
  const n=r&&r+S.sk,m=r+1+S.sk,rk=(navn,f)=>L.push([navn,n?f(n):'0',f(m)]),L=[],x=q=>1+.16*(q-1);
  if(k.mul)rk('Skade',q=>pct(Math.round(k.mul*x(q)*100)));
  if(k.bf){for(const s in k.bf)rk({ed:'Skade',arm:'Rustning',as:'Angrebsfart',crit:'Kritisk chance',ms:'Løbefart'}[s],q=>'+'+(s==='arm'?talKort(k.bf[s]*x(q)):pct(k.bf[s]*x(q))))}
  if(k.bf||k.id==='forband')rk('Varighed',q=>talKort(k.dur*(1+.08*(q-1)))+' sek.');
  if(k.cnt&&!/^(gennem|spyd)$/.test(k.id)&&!k.sol&&!k.alle)rk('Skud',q=>String(k.cnt+Math.floor((q-1)/2)+(S.pw.has('extra')?1:0)));
  if(k.use==='chain'&&!k.kuglelyn)rk('Spring',q=>String(k.num+Math.floor(q/2)));
  if(k.use==='summon'&&k.max)rk('På én gang',q=>String(k.max+Math.floor((q-1)/2)));
  return L}
const talKort=v=>v>=100?fmt(Math.round(v)):String(Math.round(v*10)/10).replace('.',',');
