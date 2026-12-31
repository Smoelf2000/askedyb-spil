/* DREADKNELL: heltens egen kiste i lejren. Hver helt har sin (H.kiste), og den følger helten i skyen, i koden til en anden telefon og i skraldespanden, for den er en del af ham.
   H.kiste    tingene. En ting er altid ét af to steder: tasken eller kisten. kisteTraek flytter den og gemmer begge dele i det samme stykke tekst, så den hverken kan forsvinde eller blive til to
   H.kisteN   så mange gange pladsen er købt større
   Alt, der sælger, smadrer, ofrer eller bytter (Ylva, Rusty, terningen, Brok), ser kun i tasken, så det, der ligger her, er i fred. Et build siger, at tingen er i kisten (buildMangler).
   Før v215 var kisten fælles for alle helte og stod hos Gamle Ib (DB.kiste). delKiste i save.js deler den ud én gang. Prøves af tools/t-kiste.js og node tools/kiste.js */
const KISTER={plads:12,ib:12,step:6,   // pladser fra starten, dem Gamle Ib giver, når han er reddet, og dem, man får for hvert køb
  // Målt 27. december (tools/loot.js og farm.js): 17.000 guld er tjent på niveau 12, 120.000 på niveau 20, 390.000 gennem hele historien, og bagefter kommer der cirka 10.000 i minuttet. De tre første kan nås i historien, de sidste er noget at spare op til
  pris:[2500,7500,20000,50000,100000,175000,275000,400000],
  sted:[21,26.2]};
let kSel=null,kKoeb=0,kFl=null;   // kKoeb: der er trykket én gang på køb, og spillet spørger. kFl: der vælges flere ting på én gang, {s: siden 'k' eller 't', A: tingene i den rækkefølge, de blev valgt}
const kistePl=(h=H)=>KISTER.plads+((h.folk||{}).ib?KISTER.ib:0)+(h.kisteN||0)*KISTER.step,kistePris=()=>KISTER.pris[H.kisteN||0]||0;
const kisteTing=()=>kSel?(kSel[0]==='k'?H.kiste:H.bag)[+kSel.slice(1)]:null;
function kiste(){H.kiste=(H.kiste||[]).filter(okItem);if(H.aab)H.aab.kiste=1;kSel=null;kFl=null;kKoeb=0;show('kiste');tegnKiste()}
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
/* Flere på én gang. De valgte huskes som ting og ikke som pladser, så et træk imens ikke kan få valget til at pege på noget andet. Alle ligger i den samme side, og er de væk fra den, er de ikke valgt mere */
const kisteValgt=()=>{if(!kFl)return[];if(kFl.s){const L=kisteL(kFl.s);kFl.A=kFl.A.filter(i=>L.includes(i));if(!kFl.A.length)kFl.s=''}return kFl.A};
/* dem af tingene A i siden s, der er plads til i den anden, og hvorfor resten ikke kan være der. Tasken og pungen har hver sin plads */
function kisteRum(s,A){const ud=[],nej=new Set(),gem=H.bag.filter(i=>i.k==='gem').length,fri=s==='k'?{t:BAL.bag-H.bag.length+gem,g:BAL.pung-gem}:{t:kistePl()-H.kiste.length};
  for(const i of A){const k=s==='k'&&i.k==='gem'?'g':'t';if(fri[k]>0){fri[k]--;ud.push(i)}else nej.add(s==='k'?kisteFuld(i):'Kisten er fuld')}return{ud,nej:[...nej]}}
/* flytter dem, der er plads til, og gemmer én gang. Resten bliver, hvor de er, og er stadig valgt */
function kisteFlere(){const A=kisteValgt();if(!A.length)return null;const s=kFl.s,n=A.length,{ud,nej}=kisteRum(s,A);if(!ud.length)return{n:0,af:n,nej,ud};
  const V=new Set(ud),fra=kisteL(s),til=s==='k'?H.bag:H.kiste,rest=fra.filter(i=>!V.has(i));fra.splice(0,fra.length,...rest);til.push(...ud);
  kSel=null;delete H.kisteGl;if(nej.length){const L=kisteValgt();kSel=s+fra.indexOf(L[L.length-1])}else kFl=null;SFX.laeg(ud[0]);persist();return{n:ud.length,af:n,nej,ud}}
/* et tryk på en ting, mens der vælges flere: til eller fra, og tallene følger den sidste valgte */
function kisteVaelg(s){const i=kisteL(s)[+s.slice(1)];if(!i)return'';const A=kisteValgt();if(kFl.s&&kFl.s!==s[0])return'Vælg kun ting fra én side ad gangen';
  if(A.includes(i))A.splice(A.indexOf(i),1);else{kFl.s=s[0];A.push(i)}const x=A[A.length-1];if(!x)kFl.s='';kSel=x?kFl.s+kisteL(kFl.s).indexOf(x):null;return''}
function kisteKoeb(){const p=kistePris();if(!p||!betalt(p))return false;H.kisteN=(H.kisteN||0)+1;persist();return true}
function kisteOrd(){const gl=H.kisteGl;return`<p class="hint">${gl===1?'Tingene fra den gamle fælles kiste ligger her nu.':gl===2?'Tingene fra den gamle fælles kiste ligger hos den af dine helte, du har spillet mest.':'Kun denne helt kan åbne kisten.'}</p><p class="hint">Træk en ting over i den anden side. Du kan også trykke på den to gange.</p>`}
// en rude med flueben. Den og knappen bruges også, når man sælger hos købmanden (butik.js)
const flCelle=c=>c.replace('class="it','class="it flv').replace('</button>','<i class="flm"></i></button>');
const kFlKnap='<button class="btn alt" data-do="kfl">Vælg flere</button>';
function tegnKiste(){const K=H.kiste,A=kisteValgt(),i=kisteTing(),p=kistePris(),raad=H.gold>=p,nej=kisteNej(),n=kistePl();
  const celler=(L,b,fra)=>Array.from({length:Math.max(fra,L.length)},(_,j)=>{const c=cell(L[j],b+j,kSel===b+j,'',L[j]?pilTil(L[j]):'');return L[j]&&A.includes(L[j])?flCelle(c):c}).join('');
  const lukket=s=>kFl&&kFl.s&&kFl.s!==s?' class="flx"':'',rum=A.length?kisteRum(kFl.s,A):null,m=rum?rum.ud.length:0,
    knapper=kFl?`<div class="row flr"><button class="btn alt" data-do="kalle" ${A.length&&A.length<kisteL(kFl.s).length?'':'disabled'}>Vælg alle</button><button class="btn alt" data-do="kstop">Annuller</button><button class="btn" data-do="kflyt" ${m?'':'disabled'}>${!rum?'Ingen valgt':!m?rum.nej[0]:kFl.s==='k'?`Tag ${m} op`:`Læg ${m} i kisten`}</button></div>`
      :i?`<div class="row">${kFlKnap}<button class="btn" data-do="kflyt" ${nej?'disabled':''}>${nej||(kSel[0]==='k'?'Tag op':'Læg i kisten')}</button></div>`:K.length+H.bag.length?`<div class="row">${kFlKnap}</div>`:'';
  const flOrd=kFl?rum&&m&&m<A.length?`<p class="hint flp">Der er kun plads til ${m} af de ${A.length} valgte</p>`:`<p class="hint flp">${A.length?`${A.length} valgt`:'Tryk på de ting, du vil flytte.'}</p>`:'';
  tegnVindue('kiste',`<div class="panel big">${head('Din kiste',`<span class="gold">${K.length} af ${n}</span>`,H.cls)}<div class="body"><section data-side="k"${lukket('k')}><h3>Kisten</h3><div class="grid shopg">${celler(K,'k',n)}${p?`<span class="it none klaas" aria-hidden="true">${svg('laas')}</span>`.repeat(KISTER.step):''}</div>
  <div class="kfod">${p?`<button class="btn alt" data-do="kop" ${raad?'':'disabled'}>${kKoeb?`Betal ${fmt(p)} guld?`:`6 pladser: ${fmt(p)} guld`}</button>${raad?'':`<p class="hint kspar">Du har ${fmt(H.gold)} af ${fmt(p)} guld</p><i class="kbar"><b style="width:${Math.floor(H.gold/p*100)}%"></b></i>`}`:'<p class="hint">Din kiste er så stor, som den kan blive.</p>'}</div></section>
  <section data-side="t"${lukket('t')}><h3>Tasken</h3><div class="grid shopg">${celler(H.bag,'t',20)}</div></section><section class="det">${flOrd}${i?modHinanden(i,kSel[0]==='k'?'I kisten':'I tasken')+(iBuild(i)&&kSel[0]==='t'?'<p class="hint">Den er i et af dine builds. Tag den op igen, før du skifter til det.</p>':''):kFl?'':kisteOrd()}${knapper}</section></div></div>`)}
const uiK=window.uiHook;window.uiHook=(b,d)=>{if(!b.closest('#kiste'))return uiK?uiK(b,d):false;
  if(d.i!==undefined&&kFl){kKoeb=0;SFX.ui();const nej=kisteVaelg(d.i);if(nej)toast('',nej)}
  else if(d.do==='kfl'){kKoeb=0;SFX.ui();kFl={s:'',A:[]};if(kSel)kisteVaelg(kSel)}
  else if(d.do==='kstop'){kKoeb=0;SFX.ui();kFl=null;kSel=null}
  else if(d.do==='kalle'){kKoeb=0;SFX.ui();const A=kisteValgt();if(A.length)A.push(...kisteL(kFl.s).filter(i=>!A.includes(i)))}
  else if(d.i!==undefined){kKoeb=0;const i=(d.i[0]==='k'?H.kiste:H.bag)[+d.i.slice(1)];if(i&&kSel===d.i){if(!kisteFlyt()){SFX.ui();toast('',kisteNej())}}else{kSel=i?d.i:null;SFX.ui()}}
  else if(d.do==='kflyt'&&kFl){kKoeb=0;const r=kisteFlere();if(!r)return true;tegnKiste();for(const i of r.ud){const k=H.kiste.indexOf(i);lagtNed('kiste',`[data-i="${k<0?'t'+H.bag.indexOf(i):'k'+k}"]`)}if(r.nej.length)toast(`${r.n} af ${r.af} flyttet`,r.nej.join('. '));return true}
  else if(d.do==='kflyt'){kKoeb=0;kisteFlyt()}
  else if(d.do==='kop'){if(!kKoeb){kKoeb=1;SFX.ui()}else{kKoeb=0;if(kisteKoeb()){SFX.chest();SFX.lvl();toast('Din kiste er blevet større',`${kistePl()} pladser`,'#ffd75e')}}}
  else return false;tegnKiste();return true};

/* ---------- Kisten i lejren ---------- */
HOOK.push(t=>{if(t!=='build'||!H||H.laan||G.area!=='camp'||!G.pletter)return;const[x,y]=KISTER.sted,k=(y|0)*N+(x|0);
  const r=Math.PI/4,s=1.35;G.props.push({m:'chest',x,y,r,s},{m:'lid',x:x-.22*s*Math.sin(r),y:y-.22*s*Math.cos(r),h:.34*s,r,s});if(G.g[k]===1)G.g[k]=2;G.lights.push({x,y,r:3.6,i:.9,c:'warm'});plet('kiste',x,y,'Din kiste','Gem dine ting',kiste,1.7,1.5)});
FAG.plet_kiste=FAG.ib;
