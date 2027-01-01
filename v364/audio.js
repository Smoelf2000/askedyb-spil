/* DREADKNELL: lydkanalerne og effekterne. Alt er optagede lyde. Musik, omgivelser og stemmer ligger i musik.js. */
'use strict';
let AC=null,busS,busM,busA,busV,verb,verbG,verbUd,effUd,lydUd,lydLoft;
/* EFFEKT: effekterne ned til det halve af det, de er afstemt til i STYRKE. DAEMP: så meget er der tilbage af resten, mens en stemme taler */
const EFFEKT=.5,DAEMP={s:.32,m:.3,o:.4};
/* kanalerne: effekterne og deres rum har én kompressor, musik og omgivelser en anden og stemmerne en tredje. Ellers trykker et stort slag stemmen ned */
function lydnet(){
  const cmp=AC.createDynamicsCompressor();cmp.threshold.value=-16;cmp.ratio.value=5;lydUd=AC.createGain();lydUd.gain.value=.8;
  const loft=lydLoft=AC.createDynamicsCompressor();loft.threshold.value=-4;loft.knee.value=0;loft.ratio.value=20;loft.attack.value=.001;loft.release.value=.08;lydUd.connect(loft);loft.connect(AC.destination);   // stemme og slag til sammen må ikke skratte. Loftet løfter selv 2 dB, derfor .8
  cmp.connect(lydUd);
  const cS=AC.createDynamicsCompressor();cS.threshold.value=-16;cS.ratio.value=5;effUd=AC.createGain();effUd.gain.value=EFFEKT;cS.connect(effUd);effUd.connect(lydUd);
  const cV=AC.createDynamicsCompressor();cV.threshold.value=-20;cV.ratio.value=4;cV.attack.value=.005;cV.connect(lydUd);busV=AC.createGain();busV.connect(cV);
  busS=AC.createGain();busM=AC.createGain();busA=AC.createGain();busS.connect(cS);busM.connect(cmp);busA.connect(cmp);
  verb=AC.createConvolver();const n=AC.sampleRate*2.4,ir=AC.createBuffer(2,n,AC.sampleRate);for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.8)}verb.buffer=ir;verbG=AC.createGain();verbG.gain.value=.55;verb.connect(verbG);verbUd=AC.createGain();verbG.connect(verbUd);verbUd.connect(cS);
  varme=AC.createWaveShaper();const kv=new Float32Array(1025);for(let i=0;i<1025;i++){const x=i/512-1;kv[i]=Math.tanh(x*2.4)/2.4*1.25}varme.curve=kv;varme.oversample='2x';varme.connect(busS);kanaler={};
  lysere=AC.createBiquadFilter();lysere.type='lowshelf';lysere.frequency.value=230;lysere.gain.value=-9;lysere.connect(varme); // dybden dæmpes lidt, så slaget ligger højere oppe
  volume();
}
const stille_=p=>{if(p&&p.catch)p.catch(()=>{});return p};   // telefonen kan sige nej til at tænde lyden. Det er ikke en fejl, vagten prøver igen
function lydNy(){const c=AC=new(window.AudioContext||window.webkitAudioContext)();lydnet();c.addEventListener('statechange',()=>{if(c!==AC)return;if(c.state!=='running')LYDVAGT.brudt();if(c.state==='interrupted'&&!document.hidden&&!G.safe)PAUSE.stop(1)});stille_(c.resume())}
function audio(){
  if(AC){if(AC.state!=='running')stille_(AC.resume());return}
  try{lydNy();setInterval(()=>{if(!STUDIE.paa)MUSIK.tik()},90);LYDVAGT.begynd()}catch(e){AC=null}
}
/* Vagten over lyden. Går man ud af spillet og ind igen, eller kommer der et opkald, kan iPhone lade lyden ligge død: den siger måske "running", men uret (currentTime) står stille, og resume() hjælper ikke (WebKit-fejl 240646, 263627, 281566, 243727).
   Derfor ser vagten på uret. Står det, slukkes og tændes lyden, og er den stadig død, laves den helt forfra med de samme optagelser, så intet hentes igen.
   I iPhone-appen laves den altid forfra, når man har været ude af spillet. Appen siger til med lydAktiv(), når den er helt fremme (App.swift), og når høretelefoner sættes i eller tages fra. En browser kræver et tryk til en ny lyd.
   Prøves med node tools/lydvagt.js. Selve telefonens fejl kan kun prøves på en telefon */
const LYDV={hvert:500,staar:3,fremme:700,loft:30000};   // ms mellem hvert kig, antal kig med stille ur før der gøres noget, ms der højst ventes på appen, ms der højst går mellem to forsøg
const LYDVAGT=(()=>{
  let ur=-1,staar=0,gang=0,igen=0,forsoeg=0,tidligst=0,doed=0,brud=0,ude=0,fremme=null,trykket=0;
  const vent=ms=>new Promise(r=>setTimeout(r,ms)),frist=(p,ms)=>Promise.race([Promise.resolve(p).catch(()=>{}),vent(ms)]),app=()=>!!window.appSend;
  const gaar=async ms=>{let c=AC,t=c.currentTime;for(let n=0;n<ms;n+=50){await vent(50);if(c!==AC){c=AC;t=c.currentTime;continue}if(c.currentTime>t)return true}return false};
  const rask=()=>{forsoeg=tidligst=doed=brud=staar=0};
  /* en helt ny lyd. Alt, der husker det gamle ur eller den gamle lyds dele, skal glemme dem her */
  function forfra(){const g=AC;if(typeof FORTAEL!=='undefined')FORTAEL.stop();MUSIK.glem();try{lydNy()}catch(e){AC=g;return}for(const k in lastS)delete lastS[k];stoenT=-9;ur=-1;stille_(g.close())}
  async function ret(ny){
    if(!AC)return;if(gang){igen=Math.max(igen,ny?2:1);return}gang=1;
    try{do{const n=ny||igen===2;igen=0;ny=trykket=0;if(document.hidden)return;
      if(!(n&&app())){await frist(AC.suspend(),400);await vent(200);if(document.hidden)return;await frist(AC.resume(),600);if(await gaar(500)){rask();continue}}
      if(document.hidden)return;if(!app()){doed=1}else{forfra();if(await gaar(1200)){rask();continue}}
      tidligst=performance.now()+Math.min(LYDV.loft,1000*2**forsoeg++)}while(igen)}finally{gang=0;staar=0;ur=AC?AC.currentTime:-1}}   // uret læses her, ellers ligner et dødt ur et nyt og "doed" bliver glemt
  function kig(){if(!AC||document.hidden||gang||ude)return;const t=AC.currentTime;if(t!==ur){ur=t;staar=doed=forsoeg=tidligst=0;return}if(++staar>=LYDV.staar&&performance.now()>=tidligst)ret()}
  return{begynd(){setInterval(kig,LYDV.hvert)},ret,brudt(){if(!gang&&!ude)brud=1},
    /* siden bliver skjult og vist igen (ui.js) */
    skjul(){ude=1;clearTimeout(fremme);if(AC)stille_(AC.suspend())},
    vis(){if(!ude)return;const f=()=>{clearTimeout(fremme);if(document.hidden||!ude)return;ude=0;tidligst=forsoeg=0;ret(1)};if(app())fremme=setTimeout(f,LYDV.fremme);else f()},
    /* appen er fremme. ny: lyden har fået en anden højttaler */
    aktiv(ny){if(document.hidden)return;if(ude){clearTimeout(fremme);ude=0;tidligst=forsoeg=0;ret(1)}else if(ny||brud||staar>1)ret(1)},
    /* et tryk: i en browser er det kun her, en ny lyd må laves */
    tryk(){if(!AC)return;if(gang){if(!app()&&!trykket){trykket=1;forfra()}return}   // midt i et forsøg: et tryk er den eneste chance i en browser, så det bruges med det samme
      if(doed){doed=0;forfra()}else if(AC.state!=='running')stille_(AC.resume());tidligst=0}}})();
window.lydAktiv=ny=>LYDVAGT.aktiv(ny);
for(const n of['pointerup','click'])document.addEventListener(n,()=>LYDVAGT.tryk(),true);
/* al styrke sættes her. glid: sekunder, skiftet tager */
const talerNu=new Set();
function volume(glid){if(!AC)return;const o=DB.opt,m=o.mute?0:1,d=talerNu.size?DAEMP:{s:1,m:1,o:1},t=AC.currentTime;
  for(const[b,v]of[[busS,o.vol*d.s],[verbUd,Math.min(1,o.vol/.7)*d.s],[busM,o.music*.8*d.m],[busA,o.omg*d.o],[busV,o.tale??1]]){b.gain.cancelScheduledValues(glid?t:0);if(glid)b.gain.setTargetAtTime(v*m,t,glid);else b.gain.value=v*m}}
/* en stemme begynder eller holder op: hvem er 'fort' (fortælleren og Stemmen i dybet) eller 'laes' (telefonens egen) */
function lydDaemp(hvem,til){if(talerNu.has(hvem)===!!til)return;til?talerNu.add(hvem):talerNu.delete(hvem);volume(til?.1:.5)}
/* Optagede lyde. lyd_1.js (LYDE: effekter, stemmer og enkeltlyde) og lyd_2.js (LYDRING: omgivelser i ring) er bygget af tools/lyd/byg.py.
   De korte pakkes ud, når siden er hentet, resten første gang de skal bruges. En lyd, der ikke er klar, bliver bare ikke hørt */
const LYDBANK=(()=>{
  const bank=n=>window.LYDE&&LYDE[n]||window.LYDBOSS&&LYDBOSS[n];
  const klar={},gang={},sidst={},HZ=32000;
  const kilde=(n,i)=>i==='ring'?window.LYDRING&&LYDRING[n]:(bank(n)||[])[i];
  const rum={},tekst=b64=>{const s=atob(b64),b=new Uint8Array(s.length);for(let i=0;i<s.length;i++)b[i]=s.charCodeAt(i);return b.buffer};
  const rumTil=hz=>{if(!rum[hz]){const O=window.OfflineAudioContext||window.webkitOfflineAudioContext;try{rum[hz]=new O(1,1,hz)}catch(e){rum[hz]=AC||new O(1,1,44100)}}return rum[hz]};
  function pakUd(b,hz=HZ){return new Promise((ok,nej)=>{const p=rumTil(hz).decodeAudioData(b,ok,nej);if(p&&p.catch)p.catch(nej)})}
  // mp3 lægger lidt stilhed forrest. Et slag skal kunne høres med det samme, så den springes over
  function start(B){const d=B.getChannelData(0),m=Math.min(d.length,B.sampleRate*.12|0);for(let i=0;i<m;i++)if(Math.abs(d[i])>.004)return Math.max(0,i/B.sampleRate-.001);return 0}
  // en ring klippes i begge ender, og enden blandes ind i starten, så samlingen ikke kan høres
  function ring(B){const r=B.sampleRate,k=r*.06|0,x=r*.4|0,a=B.getChannelData(0).subarray(k,B.length-k),n=a.length-x,R=rumTil(HZ).createBuffer(1,n,r),d=R.getChannelData(0);
    d.set(a.subarray(0,n));for(let i=0;i<x;i++){const q=i/x*Math.PI/2;d[i]=a[i]*Math.sin(q)+a[n+i]*Math.cos(q)}return R}
  // svarer telefonen aldrig på en udpakning, må lyden prøves igen næste gang, den skal bruges. Ellers var den tavs, til spillet blev lukket
  const frist=p=>new Promise((ok,nej)=>{p.then(ok,nej);setTimeout(()=>nej(Error('udpakningen svarer ikke')),8000)});
  function hent(n,i){const id=n+i;if(klar[id]||gang[id])return gang[id]||Promise.resolve(klar[id]);const q=kilde(n,i);if(!q||!q[0])return Promise.resolve(null);
    return gang[id]=frist(pakUd(tekst(q[0]))).then(B=>{const L=i==='ring'?{B:ring(B),fra:0}:{B,fra:start(B)};q[0]=null;delete gang[id];return klar[id]=L},()=>{delete gang[id];delete rum[HZ];return null})}
  function afspil(L,o){const s=AC.createBufferSource(),g=AC.createGain();s.buffer=L.B;s.playbackRate.value=o.r||1;g.gain.value=o.v??1;s.connect(g);g.connect(o.bus||busS);let w=null;if(o.rum){w=AC.createGain();w.gain.value=o.rum;g.connect(w);w.connect(verb)}s.onended=()=>{g.disconnect();if(w)w.disconnect()};s.start(o.t||AC.currentTime,L.fra)}
  return{hent,pakUd,er:(n,i)=>!!klar[n+i],
    /* n navn, o: {v styrke, r hastighed, t hvornår, bus, rum, i bestemt udgave, sen: må gerne komme lidt senere} */
    spil(n,o={}){const U=bank(n);if(!U)return false;let i=o.i??(Math.random()*U.length|0);if(o.i==null&&i===sidst[n]&&U.length>1)i=(i+1)%U.length;sidst[n]=i=Math.min(i,U.length-1);
      const L=klar[n+i],ctx=AC,t=AC.currentTime;if(L){afspil(L,o);return true}
      hent(n,i).then(L=>{const d=AC?AC.currentTime-t:9;if(L&&AC===ctx&&(o.sen||d<.25))afspil(L,o.t?{...o,t:o.t+d}:o)});return true},
    ring:n=>klar[n+'ring']||null,
    async korte(){for(const n in window.LYDE||{})for(let i=0;i<LYDE[n].length;i++)if(LYDE[n][i][1]<1.65&&!/^p_/.test(n))await hent(n,i)},
    async alle(){for(const n in window.LYDE||{})for(let i=0;i<LYDE[n].length;i++)await hent(n,i);for(const n in window.LYDRING||{})await hent(n,'ring')}}
})();
/* Lydfilerne er store og hentes for sig selv. Glipper nettet midt i en af dem, starter spillet alligevel, og så var alle effekter tavse, til det blev åbnet igen, mens musik og stemmer lød som altid.
   Derfor ser spillet efter, om de er her, og henter dem igen, til de er. Prøves med node tools/lydhent.js */
const LYDFIL={LYDE:'lyd_1.js',LYDRING:'lyd_2.js',LYDBOSS:'lyd_3.js'},LYDIGEN=[1,4,10,30,60];   // sekunder til næste forsøg
const lydHent=(()=>{
  const gang={},forsoeg={};
  // kom filen, men uden lyde i, er det en ødelagt kopi på telefonen. Den skal væk, før der hentes igen
  const glem=async u=>{try{for(const k of await caches.keys())await(await caches.open(k)).delete(u)}catch(e){}};
  function en(k){if(window[k]||gang[k])return;gang[k]=1;const e=document.createElement('script');e.async=true;e.src=LYDFIL[k];
    const igen=()=>{e.remove();const n=forsoeg[k]=(forsoeg[k]||0)+1;setTimeout(()=>{gang[k]=0;en(k)},LYDIGEN[Math.min(n,LYDIGEN.length)-1]*1000)};
    e.onload=()=>{if(!window[k])return glem(e.src).then(igen);gang[k]=0;e.remove();if(k==='LYDE')LYDBANK.korte()};e.onerror=igen;document.body.append(e)}
  return()=>{for(const k in LYDFIL)en(k)}})();
addEventListener('load',()=>setTimeout(()=>{LYDBANK.korte();lydHent()},600));
const lastS={};
/* Hver effekt har sin egen styrke. Tallene er fundet med tools/lyd.js, så slag og eksplosioner også kan høres i en telefons lille
   højttaler, der næsten intet gengiver under 350 Hz. Kanalen "varme" mætter lyden let, og det giver de dybe slag overtoner */
const STYRKE={plask:1,kragelet:1,bagport:1,vaks_goe:1,vaks_glad:1,vaks_pip:1,vaks_suk:1,vaks_bange:1,vaks_brum:1,vaks_klynk:1,hoene_kluk:1,hoene_skrig:1,die:0.68,pot:0.25,ult:1.07,spin:0.66,dash:0.83,guard:0.96,parry:1.83,crack:1.51,smash:1.33,roar:0.87,forge:0.4,ui:0.19,talk:0.34,tung:1.97,vaegt:1.3,legende:0.67,serie:2.09,rival:0.79,frit:0.31,vindstoed:0.35,ambolt:0.84,knit:0.36,torden:1.03,rune:0.63,slag:0.36,klokke:0.36,kraemmer:0.36,midnat:0.3,skridt:0.1,hjerte:0.69,swing:0.28,hit:0.78,kill:0.88,hurt:2.26,gold:0.63,item:0.45,loeft:0.42,laeg:0.35,tilbage:0.35,rare:0.42,combo:1.14,lvl:0.4,niveau:0.5,chest:0.49,bolt:0.9,zap:1.18,boom:1.7,anslag:0.8,itu:1.15,ultstart:0.55,ultbrag:1.28};
/* lyde lavet til spillet (tools/lyd/egne.py), og hvor kraftigt hver spilles. De er færdige, som de er, og går uden om "varme" og "lysere" */
const EGNE={koed:2.6,knogle:.77,kritisk:.84,drab:.97,ildkugle:1.1,eksplosion:1.65,tungt:4.00,stordrab:1.77,storsving:0.51,skal:2.29,sten:2.94,drabsrus:1.08,skjold:0.94,ramt:4.00,magiskud:0.18,kaedelyn:0.67,knaek:4.00,kasse:2.09,tordenbrag:0.96,baalknit:0.30,samtale:0.15,itu_koed:2.50,itu_knogle:2.38,itu_sten:2.29,itu_is:2.25,skud_is:3.90,skud_lys:0.40,skud_gift:0.76,skud_ben:0.67,skud_snit:4.00,ultstart_ild:0.76,ultstart_pil:0.52,ultbrag_pil:1.66,brag_is:1.20,brag_knus:2.99,brag_ben:2.66,brag_lys:1.96,anslag_is:0.95,anslag_ild:2.96,anslag_lyn:0.46,anslag_ben:1.34,anslag_lys:1.14,anslag_gift:1.24,anslag_knus:1.24,anslag_snit:0.67,boss:1.70,vaks_goe:.8,vaks_glad:.7,vaks_pip:.4,vaks_suk:.3,vaks_bange:.65,vaks_brum:.6,vaks_klynk:.5,hoene_kluk:.3,hoene_skrig:.45};
let varme=null,lysere=null,kanaler={};
function kanal(n){if(n.startsWith('boss_'))n='boss';let k=kanaler[n];if(!k){k=kanaler[n]=AC.createGain();k.gain.value=EGNE[n]||STYRKE[n]||1;k.connect(EGNE[n]?busS:lysere)}return k}
/* f får s(navn, styrke, valg), som spiller en optagelse på effektens egen kanal i en lidt ny tonehøjde hver gang */
const sfx=(n,gap,f)=>(...a)=>{if(!AC||DB.opt.mute)return;const t=AC.currentTime;if(t-(lastS[n]||-9)<gap)return;lastS[n]=t;const bus=kanal(n),p=.95+Math.random()*.1;f((navn,v=1,o={})=>LYDBANK.spil(navn,{...o,v,r:p*(o.r||1),t:o.om?t+o.om:0,bus:EGNE[navn]||navn.startsWith('boss_')?kanal(navn):bus}),...a)};
const mand=()=>typeof H!=='undefined'&&H&&/^(weaver|knight|binder)$/.test(H.cls);
let stoenT=-9;
const artK=A=>{const a=A||(typeof artNu!=='undefined'?artNu:null);return a?a.k:''};
/* musikken træder et øjeblik tilbage, så den ultimative evne har pladsen */
function daemp(til,sek){if(!AC||!busM||!AC.createGain||talerNu.size)return;const g=busM.gain,t=AC.currentTime,v=DB.opt.mute?0:DB.opt.music*.8;g.cancelScheduledValues(t);g.setTargetAtTime(v*til,t,.04);g.setTargetAtTime(v,t+sek,.35)}
/* hvad en ting lyder af, når den bliver lagt: ædelsten og smykker, runer, stål, eller læder og træ */
const lydAf=i=>!i?'laegskind':i.k==='gem'?isRune(i)?'laegrune':'laegsten':/^[mr]/.test(i.k)?'laegsten':/^[gb]$/.test(i.k)||/^(staff|bow)$/.test(vaabenSlags(i))?'laegskind':'laegstaal';
const LAGT={laegstaal:1,laegskind:.86,laegsten:1.75,laegrune:1.4};   // så de fire er lige kraftige
const SFX={
  // m: 1 for bue, 2 for magi. Heltens egne skud er pile hos Falkejægeren og magi hos de andre
  swing:sfx('swing',.05,(s,m,b)=>m===2||m&&m!==1&&!(H&&H.cls==='falk')?s('magiskud',1,{rum:.05}):m?s('bue',1,{rum:.05}):s(b?'storsving':'swing',1,{rum:.05})),
  // oven på selve slaget: det, evnen er lavet af. trin 0 almindeligt, 1 tungt, 2 kritisk, 3 ultimativt
  anslag:sfx('anslag',.055,(s,k,q=0)=>{const v=[.6,1,1.45,1.2][q],w=[.32,.55,.85,.7][q];({knus(){s('anslag_knus',v)},ild(){s('anslag_ild',v)},is(){s('anslag_is',v)},lyn(){s('anslag_lyn',v)},skygge(){s('r_aand',w*.6,{r:.8});s('hit',w*.6,{r:.8})},ben(){s('anslag_ben',v)},pil(){s('hitklik',w*.7,{r:1.2})},lys(){s('anslag_lys',v,{rum:.05})},gift(){s('anslag_gift',v)}}[k]||(()=>{if(q>1)s('anslag_snit',v*.7)}))();if(q===2)s('knaek',.35,{r:1.2});if(q===3)s('stordrab',.45,{r:.95})}),
  // en fjende slået i stykker, efter hvad den er lavet af
  itu:sfx('itu',.07,(s,k)=>({is(){s('itu_is',1,{rum:.08})},knogle(){s('itu_knogle',1,{rum:.06})},sten(){s('itu_sten',1,{rum:.1})},aand(){s('killstor',.8,{rum:.15});s('r_aand_d',.9,{r:.8,rum:.3})}}[k]||(()=>s('itu_koed',1,{rum:.06})))()),
  ultstart:sfx('ultstart',.5,(s,k)=>{daemp(.35,1.2);if(k==='ild'||k==='pil')return s('ultstart_'+k,1,{rum:.1,sen:1});s('vindstoed',.7,{r:1.5});s({lys:'klokke',ben:'r_dybt'}[k]||'r_aand',.85,{r:.7,rum:.5})}),
  ultbrag:sfx('ultbrag',.09,(s,k,v=1)=>{if(v>=1)daemp(.3,.9);if(k==='pil')return s('ultbrag_pil',v,{rum:.1,sen:1});s('boom',v,{r:.7,rum:.25});s('tung',v*.9,{r:.75});if(v>=1){s('torden',.8,{rum:.2});s('killstor',.9,{r:.8})}({lys(){s('klokke',.8+.4*v,{r:1.05-.3*v,rum:.4})},ben(){s('hitknogle',v,{r:.65,rum:.2})},skygge(){s('krit',v,{r:.8,rum:.2})},ild(){s('crack',v,{r:.8,rum:.2})}}[k]||(()=>{}))()}),
  hit:sfx('hit',.035,(s,c,k)=>{const n=STOF[k];if(c)s('kritisk',1,{rum:.05});if(!c||n)s(n||'koed',c?.5:k==='aand'?.6:1,{rum:.05})}),
  kill:sfx('kill',.05,(s,b)=>s(b?'stordrab':'drab',1,{rum:.05})),
  hurt:sfx('hurt',.12,s=>{s('ramt',1,{rum:.05});const t=AC.currentTime;if(mand()&&t-stoenT>1.6&&Math.random()<.45){stoenT=t;s('stoen',.8,{om:.03,rum:.08})}}),
  die:sfx('die',.5,s=>s(mand()?'doed':'doedstille',1,{sen:1})),
  tung:sfx('tung',.09,(s,k=1)=>s('tungt',.6+.4*k,{rum:.05})),
  gold:sfx('gold',.05,s=>s('gold')),item:sfx('item',.1,s=>s('item')),
  // ting, der trækkes: løftet, lagt (lydAf vælger efter, hvad tingen er lavet af), og sluppet, uden at den blev flyttet
  loeft:sfx('loeft',.05,s=>s('loeft')),laeg:sfx('laeg',.05,(s,i)=>{const n=lydAf(i);s(n,LAGT[n])}),tilbage:sfx('tilbage',.05,s=>s('laegskind',.45)),
  rare:sfx('rare',.2,(s,q)=>s(q>=4?'rare4':q===3?'rare3':'rare',1,{sen:1})),legende:sfx('legende',1.2,s=>s('legende',1,{sen:1})),
  serie:sfx('serie',.2,(s,n=1)=>s('drabsrus',.8+.1*Math.min(4,n),{r:1.08-.05*Math.min(4,n)})),combo:sfx('combo',.3,s=>s('combo')),lvl:sfx('lvl',.3,s=>s('lvl',1,{sen:1})),
  // et nyt niveau: samme klang som andre gode ting, men større, med et anslag under og en klokke efter
  niveau:sfx('niveau',.3,s=>{daemp(.45,1);s('lvl',1.7,{sen:1,rum:.2});s('anslag_lys',.8,{r:.8,rum:.2});s('klokke',.9,{r:1.3,om:.16,rum:.4,sen:1})}),
  rival:sfx('rival',1,s=>s('rival',1,{sen:1})),frit:sfx('frit',.5,s=>s('frit',1,{sen:1})),vindstoed:sfx('vindstoed',2,s=>s('vindstoed',1,{sen:1})),
  bagport:sfx('bagport',5,(s,a,v)=>{const L={skov:['p_ulv','p_hvisk','p_krage'],lund:['p_krage','p_knirk']}[a]||['p_knirk','vindstoed'],k=L[Math.random()*L.length|0];s(k,(k==='p_hvisk'?.22:.4)*v,{r:.85,rum:.5,sen:1})}),   // det, man kan høre bag den låste port (koeb.js)
  chest:sfx('chest',.2,s=>s('chest',1,{sen:1})),pot:sfx('pot',.1,s=>s('pot')),
  // hver slags evne har sin egen klang (ARTER i tyngde.js)
  bolt:sfx('bolt',.05,(s,A)=>{const k=artK(A);if(k==='pil')s('bue',1.6,{rum:.05});else if(k==='skygge'){s('bolt',.6,{r:.62,rum:.3});s('r_aand',.35,{r:.8})}else s(/^(is|lys|ben|snit|gift)$/.test(k)?'skud_'+k:'ildkugle',1,{rum:.05})}),
  zap:sfx('zap',.05,s=>s('kaedelyn',1,{rum:.05})),
  boom:sfx('boom',.07,(s,A)=>{const k=artK(A);if(k==='skygge'){s('boom',.8,{r:.68,rum:.3});s('r_aand',.4,{r:.7})}else s(/^(is|knus|lys|ben)$/.test(k)?'brag_'+k:'eksplosion',1,{rum:.06,sen:1})}),
  ult:sfx('ult',.5,s=>s('ult',1,{sen:1})),
  spin:sfx('spin',.1,s=>s('spin',1,{rum:.05})),dash:sfx('dash',.1,s=>s('dash')),guard:sfx('guard',.1,s=>s('skjold',1,{rum:.05})),
  parry:sfx('parry',.08,(s,fint)=>{s('parry',fint?1.15:1,{rum:.15});if(fint)s('tung',.5)}),crack:sfx('crack',.15,s=>s('knaek',1,{rum:.06})),
  smash:sfx('smash',.03,(s,k)=>s(k==='kasse'||k==='toende'?'kasse':k==='saek'?'smashsaek':'smashkrukke',1,{rum:.06})),
  roar:sfx('roar',.5,s=>{const b=bossStemme(G.boss);b?s('boss_'+b[0],1,{r:b[1],rum:.1,sen:1}):s('roar',1,{sen:1})}),
  vaegt:sfx('vaegt',.2,(s,v=1)=>s('tungt',v,{rum:.05})),
  ambolt:sfx('ambolt',.2,(s,v=1)=>s('ambolt',v,{rum:.1})),forge:sfx('forge',.1,s=>s('forge')),knit:sfx('knit',.05,(s,v=1)=>s('baalknit',v)),
  ui:sfx('ui',.03,s=>s('ui')),talk:sfx('talk',.1,s=>s('samtale')),
  torden:sfx('torden',.6,(s,v=1)=>s(v>.7?'tordenbrag':'tordenfjern',v>.7?v:v*1.4,{sen:1})),
  rune:sfx('rune',.2,s=>s('rune',1,{sen:1})),
  slag:sfx('slag',.1,s=>s('klokke',1,{r:1,sen:1})),   // ét slag, for det, der ringer i takt med noget, man ser
  klokke:sfx('klokke',6,s=>{for(const om of[0,2.6,5.2])s('klokke',1,{om,r:1,sen:1})}),   // klokken over Askeporten
  kraemmer:sfx('kraemmer',3,(s,v=1)=>{for(const[om,r,k]of[[0,2.9,1],[.19,3.25,.7],[.62,2.9,.8],[.8,3.25,.5]])s('klokke',.3*k*v,{om,r,rum:.15,sen:1})}),   // kræmmerens lille håndklokke (saelger.js)
  midnat:sfx('midnat',1,s=>{daemp(.55,1.6);s('klokke',.7,{r:.74,rum:.8,sen:1})}),   // ét slag langt væk (aeg.js)
  skridt:sfx('skridt',.1,(s,tema,vejr,k)=>{const o={r:k?1.04:.96};if(vejr==='regn'||vejr==='torden')s('skridtvaad',.7,o);s(vejr==='sne'||tema==='vidde'||tema==='ishule'?'skridtsne':/^(mark|skov|camp|sand|kyst)$/.test(tema)?'skridtjord':'skridtsten',1,o)}),
  hjerte:sfx('hjerte',.4,(s,v=1)=>s('hjerte',v)),
  // Vaks og hønsene (rusty.js)
  // vand: snøren, der rammer, og fisken, der bider (fiskeri.js)
  kragelet:sfx('kragelet',1.2,(s,v=1)=>{s('p_krage',.3*v,{r:1.04});s('p_krage',.18*v,{r:.88,om:.5})}),   // en flok krager letter (dyr.js)
  plask:sfx('plask',.08,(s,v=1)=>{s('skridtvaad',v,{r:.8});if(v>.7)s('p_boble',v*.6,{r:1.2})}),
  vaks_goe:sfx('vaks_goe',.25,(s,v=1)=>s('vaks_goe',v,{rum:.05})),vaks_glad:sfx('vaks_glad',.25,(s,v=1)=>s('vaks_glad',v,{rum:.05})),vaks_pip:sfx('vaks_pip',.25,(s,v=1)=>s('vaks_pip',v,{rum:.05})),vaks_suk:sfx('vaks_suk',.25,(s,v=1)=>s('vaks_suk',v,{rum:.05})),vaks_bange:sfx('vaks_bange',.25,(s,v=1)=>s('vaks_bange',v,{rum:.05})),vaks_brum:sfx('vaks_brum',.25,(s,v=1)=>s('vaks_brum',v,{rum:.05})),vaks_klynk:sfx('vaks_klynk',.25,(s,v=1)=>s('vaks_klynk',v,{rum:.05})),hoene_kluk:sfx('hoene_kluk',.25,(s,v=1)=>s('hoene_kluk',v,{rum:.05})),hoene_skrig:sfx('hoene_skrig',.25,(s,v=1)=>s('hoene_skrig',v,{rum:.05}))};
/* det, der bliver ramt, giver slaget sin klang. Resten er kød og stof */
const STOF={knogle:'knogle',klik:'skal',sten:'sten'};
function music(n){MUSIK.spil(n)}
