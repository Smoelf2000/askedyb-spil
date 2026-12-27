/* DREADKNELL: det, der sker rundt om spillet, må ikke koste noget. Læses ind efter ui.js og forside.js.
   1. Et banner, kontrolcenteret eller Siri tager fokus uden at skjule siden: uden for lejren går spillet på pause (pause.js).
   2. Godt bytte på jorden, da spillet blev lukket (H.jord, save.js), ligger i tasken, når man fortsætter.
   3. Fuld telefon: spilleren får det at vide.
   4. Spillet åbent to steder: den nyeste helt vinder, og den gamle side går til forsiden.
   5. Telefonen tager grafikkortet: pause, og kommer det ikke igen, åbnes spillet forfra.
   Prøves med tools/t-trygt.js og node tools/afbrydelser.js */
const TRYGT={naer:14,sig:300,graf:6};
const iFare=()=>!!G.p&&!G.safe&&(G.foes||[]).some(e=>e.hp>0&&e.awake&&!e.passive&&dist(e,G.p)<TRYGT.naer);
addEventListener('blur',()=>{release();if(touch&&!document.hasFocus()&&!document.hidden&&!G.safe)PAUSE.stop(1)});

/* ---------- Bytte fra sidst ---------- */
function hentJord(L){if(!L||!L.length||!G.p)return 0;for(const i of L)if(plads(i))H.bag.push(i);else drop(G.p,{item:i});
  later(1,()=>{toast('Dit bytte fra sidst er samlet op',L.length===1?iname(L[0]):L.length+' ting','#ffd75e');SFX.item()},1);persist();return L.length}
const beginJ=begin;begin=function(){const L=H.proeve?null:H.jord,h=H;rejse=null;beginJ();if(H===h&&!H.laan)hentJord(L)};

/* ---------- Fuld telefon ---------- */
let fuldT=-1e9;window.gemFuld=v=>{if(!v){fuldT=-1e9;return}const n=performance.now()/1000;if(n-fuldT<TRYGT.sig)return;fuldT=n;toast('Telefonen er fuld','Din helt kan ikke gemmes. Slet noget på telefonen, og åbn spillet igen','#ff9a7a',9)};

/* ---------- Åbent to steder ---------- */
window.nyereHelt=()=>{if(G.mode==='title')return;closeAll();G.p=null;G.mode='load';calc();title()};
const seEfter=()=>{if(H&&!skrivF&&andenSide())G.mode==='title'?title():nyereHelt()};
addEventListener('storage',e=>{if(e.key===SAVED&&!document.hidden)seEfter()});document.addEventListener('visibilitychange',()=>{if(!document.hidden)seEfter()});

/* ---------- Grafikkortet ---------- */
{const c=$('gl');let vent=0,sek=0;
  c.addEventListener('webglcontextlost',()=>{PAUSE.stop();PAUSE.uden(1);persist();sek=0;clearInterval(vent);vent=setInterval(()=>{if(!document.hidden&&++sek>=TRYGT.graf){clearInterval(vent);persist();location.reload()}},1000)});
  c.addEventListener('webglcontextrestored',()=>{clearInterval(vent);PAUSE.uden(0);last={}})}
