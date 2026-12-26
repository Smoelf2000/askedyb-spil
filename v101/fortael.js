/* DREADFALL: fortællerstemmen. Fortælleren læser de linjer højt, som ingen person siger: begyndelsen, stederne, hvorfor man skal det næste i historien, bossernes
   linje, følgerne af ens valg, gåder, indskrifter og slutningen. Stemmen i dybet har sin egen, hviskende stemme. Begge er engelsk, også når spillet er på dansk; teksten på skærmen er så underteksten.
   Lydfilerne er fort_*.mp3, og FORT i fort_liste.js siger, hvor hver linje ligger. Begge laves af tools/lyd/fortael.py. En ny eller ændret linje: se LAES-MIG.md.
   Slås fra under Lyd. Mangler en linje sin lyd, vises kun teksten. */
'use strict';
const FORTR={v:1.7,daemp:.4,daempOmg:.6,luft:.45,ud:.06,gem:3};   // styrke, musik og omgivelser imens, pause efter en linje, hvor hurtigt den toner ud, antal filer i hukommelsen
/* ---------- Afspilningen ---------- */
const fortTil=()=>DB.opt.fort!==false&&!DB.opt.mute&&DB.opt.vol>.01;
const FORTAEL=(()=>{
  const klar=new Map(),vej={};let nu=null,koe=[],ejer='';
  /* en fil fylder omkring 5 MB, når den er pakket ud, så kun de sidste bliver liggende */
  function hent(n){if(klar.has(n)){const B=klar.get(n);klar.delete(n);klar.set(n,B);return Promise.resolve(B)}
    return vej[n]=vej[n]||fetch('fort_'+n+'.mp3').then(s=>s.ok?s.arrayBuffer():Promise.reject(Error(s.status))).then(b=>LYDBANK.pakUd(b,24000)).then(B=>{delete vej[n];klar.set(n,B);while(klar.size>FORTR.gem)klar.delete(klar.keys().next().value);return B},()=>{setTimeout(()=>delete vej[n],8000);return null})}
  function daemp(til){if(!AC||DB.opt.mute)return;const t=AC.currentTime;busM.gain.setTargetAtTime(DB.opt.music*.8*(til?FORTR.daemp:1),t,til?.12:.5);busA.gain.setTargetAtTime(DB.opt.omg*(til?FORTR.daempOmg:1),t,til?.12:.5)}
  function stop(){koe=[];const q=nu;if(!q)return;nu=null;if(q.s){q.s.onended=null;const t=AC.currentTime;q.g.gain.setTargetAtTime(0,t,FORTR.ud);q.s.stop(t+FORTR.ud*6)}daemp(0)}
  function naeste(){const L=koe.shift();if(!L){nu=null;daemp(0);return}
    ejer=L.hvem;const[n,fra,dur]=L,q=nu={n,L},ctx=AC,t0=performance.now();daemp(1);
    hent(n).then(B=>{if(nu!==q)return;if(!B||AC!==ctx||performance.now()-t0>4000){nu=null;koe=[];daemp(0);return}   // kommer filen først længe efter, er linjen væk fra skærmen
      const s=AC.createBufferSource(),g=AC.createGain();s.buffer=B;g.gain.value=FORTR.v*DB.opt.vol;s.connect(g);g.connect(busF());s.onended=()=>{if(nu===q)naeste()};q.s=s;q.g=g;q.til=AC.currentTime+dur;s.start(0,fra,dur+.06)})}
  /* uden om effekternes knap for dybde, men gennem den samme kompressor som resten */
  let F=null,Fc=null;const busF=()=>{if(Fc!==AC){Fc=AC;F=AC.createGain();F.connect(lydUd)}return F};
  const linje=(t,hvis)=>window.FORT&&FORT[fortKey(t,hvis)]||null;
  const ord=t=>Array.isArray(t)?linje(...t):linje(t);   // [linje,'stemme'] er Stemmens egen
  const start=(hvem,L)=>{stop();koe=L.map(l=>Object.assign([...l],{hvem}));naeste();return L.reduce((a,l)=>a+l[2]+.1,0)};
  return{hent,stop,linje,
    /* siger linjerne efter hinanden og svarer med, hvor mange sekunder de varer. hvem er 'tale', 'kort' eller 'film'. 0: der er intet at sige */
    sig(hvem,...T){if(!fortTil()||!AC)return 0;const L=T.map(ord).filter(Boolean);if(!L.length)return 0;return start(hvem,L)},
    /* Stemmen i dybet. Er fortælleren midt i et stedkort, venter den, til han er færdig */
    stemme(t){const l=fortTil()&&AC&&linje(t,'stemme');if(!l)return 0;if(!nu||ejer!=='kort')return start('tale',[l]);
      const rest=nu.s?Math.max(0,nu.til-AC.currentTime):nu.L[2];koe=[...koe.filter(k=>k.hvem==='kort'),Object.assign([...l],{hvem:'tale'})];return rest+koe.reduce((a,k)=>a+k[2]+.1,0)},
    tid(...T){return fortTil()?T.map(ord).filter(Boolean).reduce((a,l)=>a+l[2]+.1,0):0},
    get taler(){return nu?ejer:''},get klar(){return[...klar.keys()]}}
})();
/* linjerne nederst på skærmen: linjen bliver stående, til den er sagt. Springer man videre, tier fortælleren */
let fortMig=0;
const tellingF=telling;telling=function(){if(FORTAEL.taler==='tale')FORTAEL.stop();const l=tales[0],ond=l&&l.face==='stemme',mig=fortMig=l&&(ond||!(l.who&&l.face))&&FORTAEL.linje(l.t,l.face)&&fortTil()&&AC?1:0;if(mig&&laesNu)laesStop();tellingF();fortMig=0;if(!mig||tales[0]!==l)return;const s=ond?FORTAEL.stemme(l.t):FORTAEL.sig('tale',l.t);if(s)taleT=Math.max(taleT,s+FORTR.luft)};
/* telefonens egen stemme læser ikke det, fortælleren har indtalt */
const laesF=laes;laes=function(...a){return fortMig?null:laesF(...a)};
/* stedkortet øverst, første gang man kommer til et sted (trin.js): det bliver, til det er læst */
const kortF=window.kortVis;window.kortVis=function(o){if(FORTAEL.taler==='kort')FORTAEL.stop();if(o&&o.ord){const s=FORTAEL.sig('kort',o.ord);if(s)kortT=Math.max(kortT,s+FORTR.luft*2)}return kortF(o)};
/* filmscenerne: billedet bliver, til linjen er sagt. En scene, man springer over, tier med det samme */
const klipF=filmKlip;filmKlip=function(i){const K=FILM&&FILM.klip[i];if(FILM)FORTAEL.stop();klipF(i);if(!FILM||!K||!K.sig)return;const s=FORTAEL.sig('film',...K.sig);if(s){K.l=Math.max(K.l,s+FORTR.luft);if(FILM.slut&&laesNu)laesStop()}};
const slutF=filmSlut;filmSlut=function(s){if(FILM)FORTAEL.stop();return slutF(s)};
/* et kapitel er klaret: fortælleren siger det næste mål, når personerne har talt ud */
const mainF=finishMain;finishMain=function(q){mainF(q);const n=storyOn()&&mainQ(),t=fortKapitel(n);if(t&&!H.laan)tale('','',t)};
HOOK.push(t=>{if(t==='enter'&&fortTil()&&AC){if(H.laan||G.area==='start')FORTAEL.hent('stemme_1');if(G.area==='start'&&!H.laan)FORTAEL.hent('start_1')}});
const titleF=title;title=function(...a){FORTAEL.stop();return titleF(...a)};
document.addEventListener('visibilitychange',()=>{if(document.hidden)FORTAEL.stop()});
/* knappen under Lyd */
const laesOptF=window.laesOpt;window.laesOpt=()=>{const t=DB.opt.fort!==false;return`<button class="tog${t?' on':''}" data-tog="fort" role="switch" aria-checked="${t}">Fortællerstemme<i></i></button><p class="hint">Fortælleren og Stemmen i dybet taler engelsk. Teksten på skærmen følger spillets sprog.</p>`+(laesOptF?laesOptF():'')};
document.addEventListener('click',e=>{if(e.target.closest('[data-tog=fort]')&&!fortTil())FORTAEL.stop()});
