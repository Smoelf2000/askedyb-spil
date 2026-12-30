/* DREADKNELL: batterispareren. Én kontakt under Menu, Grafik (DB.opt.spar, som før kun låste spillet til 30 billeder i sekundet).
   Mens den er tændt: 30 billeder i sekundet, billedet er som Flydende (grafik.js), verden bag et vindue tegnes kun to gange i sekundet, og rører ingen skærmen i to minutter, bliver den mørk og går langsomt, til man trykker.
   Spillerens eget grafikvalg bliver liggende og gælder igen bagefter. Fjender, farefelter, skadetal og reglerne rører den aldrig.
   I iPhone-appen tænder den selv, når telefonen går i strømsparetilstand (window.appSpar, Spil.swift), og slukker igen bagefter. En browser får det ikke at vide.
   Regler: tools/t-spar.js. I en rigtig browser: node tools/spar.js */
const SPARR={ms:30,hvil:120,hvilMs:80,stille:.5};   // ms: korteste tid mellem to billeder. hvil: sekunder uden tryk. hvilMs: pausen mellem billederne i hvilen. stille: sekunder mellem to billeder af verden bag et vindue
/* tlf: telefonen sparer selv. nej: spilleren har slukket alligevel, og det gælder, til telefonen holder op med at spare */
const SPAR=(()=>{
  let tlf=!!(window.APP&&window.APP.spar),nej=false,ro=0,hviler=false,fingre=0,ur=0;
  const kender=!!window.APP&&'spar'in window.APP,til=()=>!!DB.opt.spar||tlf&&!nej;
  const nyt=foer=>{if(til()===foer)return;ro=0;if(hviler)vaek();grafNy()};
  function tryk(){const f=til();if(f){DB.opt.spar=false;nej=tlf}else{DB.opt.spar=true;nej=false}nyt(f)}
  function telefon(v){const f=til();tlf=!!v;if(!tlf)nej=false;nyt(f)}
  /* står verden stille bag et vindue, behøver den ikke tegnes hele tiden. Svaret er 1, når billedet kan springes over */
  function stille(dt){if(G.mode!=='pause'||!til()){ur=0;return 0}ur-=dt;if(ur>0)return 1;ur=SPARR.stille;return 0}
  const lag=()=>$('hvil');
  function vaek(){hviler=false;const e=lag();e.classList.remove('paa')}
  const maa=()=>til()&&!document.hidden&&!fingre&&!(typeof FILM!=='undefined'&&FILM)&&!(typeof maalNu!=='undefined'&&maalNu)&&$('load').hidden&&!iFare();
  function tik(raw){if(!maa()){ro=0;if(hviler)vaek();return}ro+=Math.min(raw,1000)/1000;if(!hviler&&ro>=SPARR.hvil){hviler=true;lag().classList.add('paa','tager')}}
  /* det første tryk vækker kun: laget tager imod det, så man ikke kommer til at trykke på noget, man ikke kunne se */
  const roert=e=>{ro=0;if(!hviler)return;vaek();if(e.type==='keydown'){lag().classList.remove('tager');e.stopImmediatePropagation();e.preventDefault()}};
  for(const n of['pointerdown','pointermove','keydown','wheel'])addEventListener(n,roert,{capture:true,passive:false});
  for(const n of['touchstart','touchend','touchcancel'])addEventListener(n,e=>{fingre=e.touches.length;ro=0;if(e.cancelable&&e.target===lag())e.preventDefault()},{capture:true,passive:false});
  for(const n of['pointerup','pointercancel','pointermove'])addEventListener(n,e=>{if(!hviler&&!(n==='pointermove'&&e.buttons))setTimeout(()=>{if(!hviler)lag().classList.remove('tager')},50)},true);
  document.addEventListener('visibilitychange',()=>{fingre=0;ro=0});
  window.appSpar=telefon;
  return{til,tryk,telefon,stille,tik,tegn:()=>{ur=0},get hviler(){return hviler},get tlf(){return tlf},kender}})();
const sparNu=()=>SPAR.til();
const sparValg=()=>`<button class="tog${sparNu()?' on':''}" data-tog="spar" role="switch" aria-checked="${sparNu()}">Batterisparer<i></i></button><p class="hint">${SPAR.tlf&&sparNu()&&!DB.opt.spar?'Tændt, fordi din telefon sparer på strømmen.':'Roligere billede og færre effekter. Skærmen hviler, når du holder pause.'}${SPAR.kender&&!sparNu()?' <span>Tænder selv, når telefonen sparer på strømmen.</span>':''}</p>`;
