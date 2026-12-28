/* DREADKNELL: heltens egen kiste i lejren. Hver helt har sin (H.kiste), og den følger helten i skyen, i koden til en anden telefon og i skraldespanden, for den er en del af ham.
   H.kiste    tingene. En ting er altid ét af to steder: tasken eller kisten. kisteTraek flytter den og gemmer begge dele i det samme stykke tekst, så den hverken kan forsvinde eller blive til to
   H.kisteN   så mange gange pladsen er købt større
   Alt, der sælger, smadrer, ofrer eller bytter (Ylva, Rusty, terningen, Brok), ser kun i tasken, så det, der ligger her, er i fred. Et build siger, at tingen er i kisten (buildMangler).
   Før v215 var kisten fælles for alle helte og stod hos Gamle Ib (DB.kiste). delKiste i save.js deler den ud én gang. Prøves af tools/t-kiste.js og node tools/kiste.js */
const KISTER={plads:12,ib:12,step:6,   // pladser fra starten, dem Gamle Ib giver, når han er reddet, og dem, man får for hvert køb
  // Målt 27. december (tools/loot.js og farm.js): 17.000 guld er tjent på niveau 12, 120.000 på niveau 20, 390.000 gennem hele historien, og bagefter kommer der cirka 10.000 i minuttet. De tre første kan nås i historien, de sidste er noget at spare op til
  pris:[2500,7500,20000,50000,100000,175000,275000,400000],
  sted:[21,26.2]};
let kSel=null,kKoeb=0;   // kKoeb: der er trykket én gang på køb, og spillet spørger
const kistePl=(h=H)=>KISTER.plads+((h.folk||{}).ib?KISTER.ib:0)+(h.kisteN||0)*KISTER.step,kistePris=()=>KISTER.pris[H.kisteN||0]||0;
const kisteTing=()=>kSel?(kSel[0]==='k'?H.kiste:H.bag)[+kSel.slice(1)]:null;
function kiste(){H.kiste=(H.kiste||[]).filter(okItem);if(H.aab)H.aab.kiste=1;kSel=null;kKoeb=0;show('kiste');tegnKiste()}
const kisteL=s=>s[0]==='k'?H.kiste:H.bag;
/* hvorfor kan tingen på pladsen s ikke flyttes over? Tom, når den kan */
const kisteFuld=i=>i.k==='gem'?'Pungen er fuld':'Tasken er fuld';
const kisteNej=(s=kSel)=>{const i=s&&kisteL(s)[+s.slice(1)];return!i?'':s[0]==='k'?plads(i)?'':kisteFuld(i):H.kiste.length<kistePl()?'':'Kisten er fuld'};
/* Den eneste vej mellem taske og kiste. fra er en plads ('t3'), og til er en plads eller hele siden ('k'). Ligger der noget på pladsen, bytter de to. Svarer '' når det er sket, ellers hvorfor ikke, og null når der ikke var noget at gøre.
   Tingene bliver flyttet, aldrig kopieret, og begge lister gemmes i samme skrivning */
function kisteTraek(fra,til){const A=kisteL(fra),B=kisteL(til),n=+fra.slice(1),m=til.length>1?+til.slice(1):-1,i=A[n],o=B[m];if(!i||i===o)return null;
  if(A===B){if(o){A[n]=o;A[m]=i}else{if(n===A.length-1)return null;A.splice(n,1);A.push(i)}}
  else if(o){const ind=A===H.bag?o:i,ud=A===H.bag?i:o;if((ind.k==='gem')!==(ud.k==='gem')&&!plads(ind))return kisteFuld(ind);A[n]=o;B[m]=i}
  else{const nej=kisteNej(fra);if(nej)return nej;A.splice(n,1);B.push(i)}
  kSel=null;delete H.kisteGl;SFX.laeg(i);persist();return''}
const kisteFlyt=()=>!!kSel&&kisteTraek(kSel,kSel[0]==='k'?'t':'k')==='';
function kisteKoeb(){const p=kistePris();if(!p||!betalt(p))return false;H.kisteN=(H.kisteN||0)+1;persist();return true}
function kisteOrd(){const gl=H.kisteGl;return`<p class="hint">${gl===1?'Tingene fra den gamle fælles kiste ligger her nu.':gl===2?'Tingene fra den gamle fælles kiste ligger hos den af dine helte, du har spillet mest.':'Kun denne helt kan åbne kisten.'}</p><p class="hint">Træk en ting over i den anden side. Du kan også trykke på den to gange.</p>`}
function tegnKiste(){const K=H.kiste,i=kisteTing(),p=kistePris(),raad=H.gold>=p,nej=kisteNej(),n=kistePl();
  const celler=(L,b,fra)=>Array.from({length:Math.max(fra,L.length)},(_,j)=>cell(L[j],b+j,kSel===b+j)).join('');
  $('kiste').innerHTML=`<div class="panel big">${head('Din kiste',`<span class="gold">${K.length} af ${n}</span>`,H.cls)}<div class="body"><section data-side="k"><h3>Kisten</h3><div class="grid shopg">${celler(K,'k',n)}${p?`<span class="it none klaas" aria-hidden="true">${svg('laas')}</span>`.repeat(KISTER.step):''}</div>
  <div class="kfod">${p?`<button class="btn alt" data-do="kop" ${raad?'':'disabled'}>${kKoeb?`Betal ${fmt(p)} guld?`:`6 pladser: ${fmt(p)} guld`}</button>${raad?'':`<p class="hint kspar">Du har ${fmt(H.gold)} af ${fmt(p)} guld</p><i class="kbar"><b style="width:${Math.floor(H.gold/p*100)}%"></b></i>`}`:'<p class="hint">Din kiste er så stor, som den kan blive.</p>'}</div></section>
  <section data-side="t"><h3>Tasken</h3><div class="grid shopg">${celler(H.bag,'t',20)}</div></section><section class="det">${i?modHinanden(i,kSel[0]==='k'?'I kisten':'I tasken')+(iBuild(i)&&kSel[0]==='t'?'<p class="hint">Den er i et af dine builds. Tag den op igen, før du skifter til det.</p>':'')+`<div class="row"><button class="btn" data-do="kflyt" ${nej?'disabled':''}>${nej||(kSel[0]==='k'?'Tag op':'Læg i kisten')}</button></div>`:kisteOrd()}</section></div></div>`}
/* tegner igen og bliver, hvor man har rullet hen */
function kisteIgen(){const s=[...$('kiste').querySelectorAll('.body>section')].map(e=>e.scrollTop);tegnKiste();[...$('kiste').querySelectorAll('.body>section')].forEach((e,n)=>{if(n<2)e.scrollTop=s[n]||0})}
const uiK=window.uiHook;window.uiHook=(b,d)=>{if(!b.closest('#kiste'))return uiK?uiK(b,d):false;
  if(d.i!==undefined){kKoeb=0;const i=(d.i[0]==='k'?H.kiste:H.bag)[+d.i.slice(1)];if(i&&kSel===d.i){if(!kisteFlyt()){SFX.ui();toast('',kisteNej())}}else{kSel=i?d.i:null;SFX.ui()}}
  else if(d.do==='kflyt'){kKoeb=0;kisteFlyt()}
  else if(d.do==='kop'){if(!kKoeb){kKoeb=1;SFX.ui()}else{kKoeb=0;if(kisteKoeb()){SFX.chest();SFX.lvl();toast('Din kiste er blevet større',`${kistePl()} pladser`,'#ffd75e')}}}
  else return false;kisteIgen();return true};

/* ---------- Kisten i lejren ---------- */
HOOK.push(t=>{if(t!=='build'||!H||H.laan||G.area!=='camp'||!G.pletter)return;const[x,y]=KISTER.sted,k=(y|0)*N+(x|0);
  const r=Math.PI/4,s=1.35;G.props.push({m:'chest',x,y,r,s},{m:'lid',x:x-.22*s*Math.sin(r),y:y-.22*s*Math.cos(r),h:.34*s,r,s});if(G.g[k]===1)G.g[k]=2;G.lights.push({x,y,r:3.6,i:.9,c:'warm'});plet('kiste',x,y,'Din kiste','Gem dine ting',kiste,1.7,1.5)});
FAG.plet_kiste=FAG.ib;
