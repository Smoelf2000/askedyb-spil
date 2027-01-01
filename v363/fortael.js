/* DREADKNELL: de indtalte stemmer. Fortælleren læser de linjer højt, som ingen person siger: begyndelsen, stederne, hvorfor man skal det næste i historien, bossernes
   linje, følgerne af ens valg, gåder, indskrifter og slutningen. Stemmen i dybet, folkene i lejren, følgesvendene og de fire store fjender har hver sin egen (FORTFOLK i fort_linjer.js). Alle er engelske, også når spillet er på dansk; teksten på skærmen er så underteksten.
   Lydfilerne er fort_*.mp3, og FORT i fort_liste.js siger, hvor hver linje ligger. Begge laves af tools/lyd/fortael.py. En ny eller ændret linje: se LAES-MIG.md.
   Slås fra under Lyd. Mangler en linje sin lyd, vises kun teksten. */
'use strict';
const FORTR={v:1.7,luft:.45,ud:.06,skift:.008,gem:4};   // styrke, pause efter en linje, hvor hurtigt den toner ud, hvor hurtigt farten skifter, antal filer i hukommelsen
/* ---------- Afspilningen ---------- */
const fortTil=()=>DB.opt.fort!==false&&!DB.opt.mute&&(DB.opt.tale??1)>.01;
const FORTAEL=(()=>{
  const klar=new Map(),vej={};let nu=null,koe=[],ejer='';
  /* en fil fylder omkring 5 MB, når den er pakket ud, så kun de sidste bliver liggende */
  function hent(n){if(klar.has(n)){const B=klar.get(n);klar.delete(n);klar.set(n,B);return Promise.resolve(B)}
    return vej[n]=vej[n]||fetch('fort_'+n+'.mp3').then(s=>s.ok?s.arrayBuffer():Promise.reject(Error(s.status))).then(b=>LYDBANK.pakUd(b,24000)).then(B=>{delete vej[n];klar.set(n,B);while(klar.size>FORTR.gem)klar.delete(klar.keys().next().value);return B},()=>{setTimeout(()=>delete vej[n],8000);return null})}
  const daemp=til=>lydDaemp('fort',til);
  /* var filen længe om at komme, bliver linjen stående så meget længere */
  function vent(s){if(s<.25)return;if(ejer==='tale')taleT+=s;else if(ejer==='kort')kortT+=s;else if(ejer==='over'){if(nu.L.n.siger)nu.L.n.siger.d+=s}else if(ejer==='sam'){}else if(FILM&&FILM.klip[FILM.i])FILM.klip[FILM.i].l+=s}
  function stop(){koe=[];const q=nu;if(!q)return;nu=null;if(q.s){q.s.onended=null;const t=AC.currentTime;q.g.gain.setTargetAtTime(0,t,FORTR.ud);q.s.stop(t+FORTR.ud*6)}daemp(0)}
  function naeste(){const L=koe.shift();if(!L){nu=null;daemp(0);return}
    ejer=L.hvem;const[n,fra,dur]=L,q=nu={n,L},ctx=AC,t0=performance.now();daemp(ejer!=='over');
    hent(n).then(B=>{if(nu!==q)return;if(!B||AC!==ctx||performance.now()-t0>(ejer==='over'?1500:9000)){nu=null;koe=[];daemp(0);return}   // kommer filen først længe efter, er linjen væk fra skærmen
      vent((performance.now()-t0)/1000);spil(q,B,fra,dur)})}
  /* spiller resten af en linje i den fart, der gælder nu (taleK i spol.js). glid: den afløser sig selv midt i et ord */
  function spil(q,B,fra,rest,glid){const s=AC.createBufferSource(),g=AC.createGain(),t=AC.currentTime,k=taleK,v=FORTR.v*(q.L.v||1);s.buffer=k===1?B:taleStraek(B,fra,rest+.06,k);if(glid){g.gain.value=0;g.gain.setTargetAtTime(v,t,FORTR.skift)}else g.gain.value=v;
    s.connect(g);g.connect(busV);s.onended=()=>{if(nu===q)naeste()};Object.assign(q,{s,g,B,fra,rest,k,t,til:t+rest/k});if(k===1)s.start(0,fra,rest+.06);else s.start()}
  function fart(k){if(k===taleK)return;window.taleK=k;const q=nu;if(!q||!q.s||!AC)return;const t=AC.currentTime,g=Math.max(0,(t-q.t)*q.k),rest=q.rest-g;if(rest<.1)return;
    q.s.onended=null;q.g.gain.setTargetAtTime(0,t,FORTR.skift);q.s.stop(t+FORTR.skift*6);spil(q,q.B,q.fra+g,rest,1)}
  const linje=(t,hvis)=>{if(!window.FORT)return null;const l=FORT[fortKey(t,hvis)],k=l?'':fortSkab(t);return l||k&&FORT[fortKey(k,hvis)]||null};
  const ord=t=>Array.isArray(t)?linje(...t):linje(t);   // [linje,'stemme'] er Stemmens egen
  const start=(hvem,L)=>{stop();koe=L.map(l=>Object.assign([...l],{hvem}));naeste();return L.reduce((a,l)=>a+l[2]+.1,0)};
  return{hent,stop,linje,fart,
    /* siger linjerne efter hinanden og svarer med, hvor mange sekunder de varer. hvem er 'tale', 'kort' eller 'film'. 0: der er intet at sige */
    sig(hvem,...T){if(!fortTil()||!AC)return 0;const L=T.map(ord).filter(Boolean);if(!L.length)return 0;return start(hvem,L)},
    /* Stemmen i dybet og personerne (g). Er fortælleren midt i et stedkort, venter de, til han er færdig */
    stemme(t,g='stemme'){const l=fortTil()&&AC&&linje(t,g);if(!l)return 0;if(!nu||ejer!=='kort')return start('tale',[l]);
      const rest=nu.s?Math.max(0,nu.til-AC.currentTime)*nu.k:nu.L[2];koe=[...koe.filter(k=>k.hvem==='kort'),Object.assign([...l],{hvem:'tale'})];return rest+koe.reduce((a,k)=>a+k[2]+.1,0)},
    /* ordene over hovedet på en i lejren: kun når ingen anden taler, og svagere længere væk */
    over(n,t,v){const l=!nu&&fortTil()&&AC&&linje(t,fortRolle(n.id,n.n));if(!l)return 0;koe=[Object.assign([...l],{hvem:'over',n,v})];naeste();return l[2]},
    tid(...T){return fortTil()?T.map(ord).filter(Boolean).reduce((a,l)=>a+l[2]+.1,0):0},
    get taler(){return nu?ejer:''},get klar(){return[...klar.keys()]}}
})();
window.FORTAEL_stop=()=>{if(FORTAEL.taler==='tale')FORTAEL.stop()};
/* linjerne nederst på skærmen: linjen bliver stående, til den er sagt. Springer man videre, tier fortælleren */
let fortMig=0;
/* hvem der siger linjen: '' er fortælleren, null er en uden indtalt stemme. Fortæller en person om sig selv udefra, er det fortælleren, der læser */
const fortHvem=l=>{if(l.face==='stemme')return'stemme';const f=l.who&&fortFjende(l.t);if(f)return f==='-'?'':f;if(!(l.who&&l.face))return'';const k=fortRolle(l.face,l.who);return!FORTFOLK[k]?null:FORTAEL.linje(l.t,k)?k:''};
const tellingF=telling;telling=function(){if(FORTAEL.taler==='tale')FORTAEL.stop();const l=tales[0],k=l?fortHvem(l):null,mig=fortMig=k!==null&&FORTAEL.linje(l.t,k)&&fortTil()&&AC?1:0;if(mig&&laesNu)laesStop();tellingF();fortMig=0;if(!mig||tales[0]!==l)return;const s=k?FORTAEL.stemme(l.t,k):FORTAEL.sig('tale',l.t);if(s)taleT=Math.max(taleT,s+FORTR.luft)};
/* en samtale, man selv har åbnet: linjerne siges efter hinanden, og ordene følger stemmen. Lukker man, tier den */
const dialogF=dialog;dialog=function(o){if(FORTAEL.taler==='sam')FORTAEL.stop();const k=!o.ask&&o.face?fortRolle(o.face,o.who):'',T=(o.text||'').split('\n').filter(Boolean),mig=fortMig=FORTFOLK[k]&&fortTil()&&AC&&T.length&&T.every(t=>FORTAEL.linje(t,k))?1:0;if(mig&&laesNu)laesStop();dialogF(o);fortMig=0;if(!mig||!samNu)return;
  const s=FORTAEL.sig('sam',...T.map(t=>[t,k])),r=samNu.r;r.fart=r.tegn/Math.max(s*.6,s-r.ord.reduce((a,x)=>a+x.p,0))};
const samF=samSlut;samSlut=function(){if(samNu&&FORTAEL.taler==='sam')FORTAEL.stop();return samF()};
/* folkene i lejren (folkeliv.js). Uden noget at sige: den, der var i gang, blev afbrudt */
window.sigHoejt=(n,s)=>{if(!n){if(FORTAEL.taler==='over')FORTAEL.stop();return 0}return FORTFOLK[fortRolle(n.id,n.n)]&&G.p?FORTAEL.over(n,s,clamp(1.15-dist(n,G.p)/9,.3,1)):0};
window.stumLinje=(n,s)=>!!(FORTFOLK[fortRolle(n.id,n.n)]&&fortTil()&&AC&&!FORTAEL.linje(s,fortRolle(n.id,n.n)));
/* Skæve Sune ved lykkehjulet: står hjulet på et tomt felt, siger han det, der står i vinduet. Drejer man igen, tier han */
const hjulF=hjulFaerdig;hjulFaerdig=function(){const i=hjKoerer;hjulF();if(i&&hjR&&hjR.f==='tom'&&!$('hjul').hidden)FORTAEL.sig('hjul',[SUNEORD.tom[hjR.ord],'sune'])};
const hjulK=hjulKoer;hjulKoer=function(r){if(FORTAEL.taler==='hjul')FORTAEL.stop();return hjulK(r)};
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
/* helten selv (helteord.js): kun når ingen andre taler, og ingen linje, samtale eller scene er på skærmen */
window.heltFri=()=>!FORTAEL.taler&&!tales.length&&!samNu&&!FILM&&G.mode==='play';
window.heltSig=s=>{const k='helt_'+H.cls;return!tales.length&&!FILM?FORTAEL.over({id:k,get siger(){return G.p&&G.p.siger}},s,1):0};
HOOK.push((t,a)=>{if(t==='enter'&&fortTil()&&AC&&H&&!H.laan&&G.area!=='camp'){const l=FORTAEL.linje(HELTEORD[H.cls].ult[0],'helt_'+H.cls);if(l)FORTAEL.hent(l[0])}});
const titleF=title;title=function(...a){FORTAEL.stop();return titleF(...a)};
document.addEventListener('visibilitychange',()=>{if(document.hidden)FORTAEL.stop()});
/* knappen under Lyd */
const laesOptF=window.laesOpt;window.laesOpt=()=>{const t=DB.opt.fort!==false;return`<button class="tog${t?' on':''}" data-tog="fort" role="switch" aria-checked="${t}">Indtalte stemmer<i></i></button><p class="hint">Din helt, fortælleren, folkene i lejren og de store fjender taler engelsk. Teksten på skærmen følger spillets sprog.</p>`+(laesOptF?laesOptF():'')};
document.addEventListener('click',e=>{if(e.target.closest('[data-tog=fort]')&&!fortTil())FORTAEL.stop()});
