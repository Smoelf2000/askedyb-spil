/* DREADKNELL: træk ting med fingeren eller musen. Selve trækket er TRAEKKER i traek.js, og her står kun, hvad der kan løftes, hvor det kan lande, og hvad der sker.
   Intet bliver ændret, før tingen slippes, og hvert vindue bruger den samme regel som trykket. Der kan ikke smadres med et træk. Hos købmanden kan man sælge og købe, og begge dele kan fortrydes. Reglerne prøves af tools/t-traekting.js, og de rigtige fingre er i tools/traekting.js og tools/kiste.js */
const tingBil=i=>`<img src="${img(i)}" alt="">`;
/* ruden under fingeren i et felt. Rammer man mellemrummet mellem to ruder, er det den nærmeste */
function rudeVed(t,felt){const n=TRAEKKER.under(t),b=n&&n.closest('.it[data-i]');if(b&&felt.contains(b))return b;if(!n||!n.closest('.grid')||!felt.contains(n))return null;
  let r=null,bd=30*UI;for(const e of felt.querySelectorAll('.it[data-i]')){const q=grect(e),d=Math.hypot((q.left+q.right)/2-t.x,(q.top+q.bottom)/2-t.y);if(d<bd){bd=d;r=e}}return r}

/* et lille glimt, hvor tingen landede */
const lagtNed=(rod,sel)=>{const b=$(rod).querySelector(sel);if(b)b.classList.add('lagt')};
const nejLyd=n=>{SFX.ui();toast('',n)};

/* Kisten: mellem de to sider, eller rundt i den samme. Reglen er kisteTraek i kiste.js */
TRAEKKER.til({rod:'kiste',ting:1,
  fat(m){const b=m.closest('[data-side] .it[data-i]'),s=b&&b.dataset.i,i=s&&kisteL(s)[+s.slice(1)];return i?{e:b,s,i,sel:`[data-side] .it[data-i="${s}"]`}:null},
  kan:()=>'',billede:t=>tingBil(t.i),
  maal(t){const n=TRAEKKER.under(t),side=n&&n.closest('#kiste [data-side]');if(!side)return null;const b=rudeVed(t,side),egen_=side.dataset.side===t.s[0];
    return b===t.e?null:b&&(egen_||!b.matches('.none'))?b:egen_?null:side},
  slip(t,n){if(kisteL(t.s)[+t.s.slice(1)]!==t.i)return;const nej=kisteTraek(t.s,n.dataset.side||n.dataset.i);if(nej)nejLyd(nej);else if(nej===''){kKoeb=0;kisteIgen();const k=H.kiste.indexOf(t.i);lagtNed('kiste',`[data-i="${k<0?'t'+H.bag.indexOf(t.i):'k'+k}"]`)}}});

/* Menuen tegnes igen, og hver side bliver, hvor man har rullet hen */
function menuIgen(){const L=()=>[...$('menu').querySelectorAll('.body,.body>section')],y=L().map(e=>e.scrollTop);draw();L().forEach((e,i)=>{if(!e.matches('.det'))e.scrollTop=y[i]||0})}
/* Tasken og helten: gear på og af, og sten og runer i det, man har på. Pladserne, tingen passer til, lyser, og slippes den et andet sted på helten, finder den selv sin plads.
   En sten skal slippes på selve tingen, for den kommer ikke ud igen */
const tingPaa=s=>/^\d+$/.test(s)?H.bag[+s]:H.gear[s];
TRAEKKER.til({rod:'menu',ting:1,
  fat(m){const b=tab==='gear'&&m.closest('.doll .it[data-i],.bagg .it[data-i]'),s=b&&b.dataset.i,i=b&&s!=='fisk'&&tingPaa(s);return i?{e:b,s,i,paa:!/^\d+$/.test(s),sel:`.body>section:not(.det) .it[data-i="${s}"]`}:null},
  kan:t=>t.i.k==='gem'?Object.values(H.gear).some(tomtHul)?'':'Du har ingen tomme huller i dit udstyr.':t.paa||egen(t.i)?'':'Til en anden klasse',
  billede:t=>tingBil(t.i),
  passer:(t,k)=>t.i.k==='gem'?tomtHul(H.gear[k]):k!==t.s&&passerPaa(t.i,k),
  op(t){for(const e of $('menu').querySelectorAll('.doll .it[data-i]'))e.classList.toggle('passer',this.passer(t,e.dataset.i))},
  maal(t){const n=TRAEKKER.under(t),v=n&&n.closest('#menu .doll,#menu .bagg');if(!v)return null;const b=v.matches('.doll')?n.closest('.it[data-i]'):rudeVed(t,v);
    if(v.matches('.doll'))return b&&this.passer(t,b.dataset.i)?b:t.paa?null:v;
    if(!t.paa)return null;const x=b&&tingPaa(b.dataset.i);return x&&passerPaa(x,t.s)&&egen(x)?b:v},
  slip(t,n){if(tingPaa(t.s)!==t.i)return;const til=n.dataset.i;let nej,k=t.s;
    if(t.i.k==='gem'){if(til===undefined)return nejLyd('Slip den på en ting med et tomt hul');nej=saetSten(+t.s,k=til)}
    else if(!t.paa)nej=gearPaa(+t.s,k=til||slotFor(t.i));
    else if(n.closest('.doll')){const o=H.gear[til];H.gear[til]=t.i;if(o)H.gear[t.s]=o;else delete H.gear[t.s];k=til;nej=''}
    else nej=gearAf(t.s,til===undefined?-1:+til);
    if(nej)return nejLyd(nej);if(nej!=='')return;
    if(t.i.k==='gem'){SFX.forge();calc();sel=k}else{harPaa(k,t.i);sel=t.paa?null:k}persist();menuIgen();
    const p=H.bag.indexOf(t.i);lagtNed('menu',`.body>section:not(.det) .it[data-i="${t.i.k==='gem'?k:p<0?Object.keys(H.gear).find(q=>H.gear[q]===t.i):p}"]`)}});

/* Svenden: giv ham noget fra tasken, og tag det tilbage */
TRAEKKER.til({rod:'menu',ting:1,
  fat(m){const b=tab==='svend'&&svSel&&m.closest('.svg3 .it[data-i],.svg5 .it[data-i]'),s=b&&b.dataset.i,i=s&&(s[0]==='g'?svUd(svSel)[s.slice(1)]:H.bag[+s.slice(1)]);return i?{e:b,s,i,sel:`.grid .it[data-i="${s}"]`}:null},
  kan:()=>'',billede:t=>tingBil(t.i),
  maal(t){const n=TRAEKKER.under(t),v=n&&n.closest('#menu .body>section'),g=t.s[0]==='g';return v&&(g?v.matches('.det'):v.querySelector('.svg3'))?v:null},
  slip(t){const k=t.s.slice(1),U=svUd(svSel);if(t.s[0]==='g'){if(U[k]!==t.i)return;if(!plads(t.i))return nejLyd('Tasken er fuld');H.bag.push(t.i);delete U[k];svOpdater()}else{if(H.bag[+k]!==t.i)return;svGiv(svSel,+k)}
    svTing=null;SFX.laeg(t.i);persist();menuIgen()}});

/* Den sorte terning: tingene ligger stadig i tasken, til terningen lukkes med knappen */
TRAEKKER.til({rod:'terning',ting:1,
  fat(m){if(TERNU.koerer||TERNU.r)return null;const b=m.closest('.tgrid .it[data-i],.tscene .it[data-i]'),s=b&&b.dataset.i,ud=!!s&&s[0]==='t',i=s&&(ud?TERNU.L[+s[1]]:H.bag[+s]);return i&&(ud||!TERNU.L.includes(i))?{e:b,s,i,ud,sel:`.it[data-i="${s}"]`}:null},
  kan:t=>erLaast(t.i)?laastOrd(t.i):'',billede:t=>tingBil(t.i),
  maal(t){const n=TRAEKKER.under(t),v=n&&n.closest('#terning .body>section');if(!v||v.matches('.det')!==t.ud)return null;return!t.ud&&n.closest('.tscene .it[data-i]')||v},
  slip(t,n){if(t.ud){const k=TERNU.L.indexOf(t.i);if(k<0)return;TERNU.L.splice(k,1);SFX.ui();return tegnTern()}
    const nej=ternLaeg(t.i,n.dataset.i?+n.dataset.i[1]:-1);if(nej)return nejLyd(nej);if(nej!=='')return;SFX.laeg(t.i);tegnTern();lagtNed('terning',`.tscene [data-i=t${TERNU.L.indexOf(t.i)}]`)}});

/* Hos købmanden og smeden er målet hele højre side. Mens der trækkes, ligger der et felt over den, som siger, hvad der sker, og hvad det koster */
function slipHer(rod,ord){const d=$(rod).querySelector('.body>.det');if(!d||$(rod).querySelector('.sliph'))return;const f=document.createElement('div');f.className='sliph';f.innerHTML=`<b>${ord}</b>`;d.parentElement.appendChild(f);f.style.cssText=`left:${d.offsetLeft}px;top:${d.offsetTop}px;width:${d.offsetWidth}px;height:${d.offsetHeight}px`}
const sliphVed=t=>{const n=TRAEKKER.under(t);return n&&n.closest('.sliph')};

/* Købmanden: en vare over for at købe den, en ting over for at sælge den. Låste ting kan ikke løftes */
TRAEKKER.til({rod:'shop',ting:1,
  fat(m){if(butFane==='koeb'){const b=m.closest('.vare[data-v],.fund[data-v]'),s=b&&b.dataset.v,f=s==='fund'&&dagensFund(),i=!b||s==='chance'?null:f?f.solgt?null:f.i:stock[+s];return i?{e:b,i,n:f?'fund':+s,p:varePris(f?'fund':+s),sel:`[data-v="${s}"]`}:null}
    const b=butFane==='saelg'&&m.closest('.sgrid .it[data-i]'),i=b&&H.bag[+b.dataset.i];return i?{e:b,i,salg:1,p:price(i),sel:`.sgrid .it[data-i="${b.dataset.i}"]`}:null},
  kan:t=>t.salg?erLaast(t.i)?laastOrd(t.i):'':H.gold<t.p?`Du mangler ${fmt(t.p-H.gold)} guld`:plads(t.i)?'':kisteFuld(t.i),
  billede:t=>tingBil(t.i),op:t=>slipHer('shop',`${t.salg?'Sælg':'Køb'} for ${fmt(t.p)} guld`),maal:sliphVed,
  slip(t){if(t.salg?!H.bag.includes(t.i):t.n!=='fund'&&stock[t.n]!==t.i)return;if(t.salg?butSaelg([t.i]):butKoeb(t.n)){calc();persist();drawShop()}}});

/* Smeden: det, der skal arbejdes på, op på ambolten. Det vælger kun tingen, for det koster først, når man trykker på knappen */
TRAEKKER.til({rod:'smith',ting:1,
  fat(m){const b=(smFane==='op'||smFane==='kraft')&&m.closest('.body>section:not(.det) .it[data-i]'),s=b&&b.dataset.i,i=b&&tingPaa(s);return i?{e:b,s,i,sel:`section:not(.det) .it[data-i="${s}"]`}:null},
  kan:()=>'',billede:t=>tingBil(t.i),op:()=>slipHer('smith','Læg den på ambolten'),maal:sliphVed,
  slip(t){if(tingPaa(t.s)!==t.i)return;mSel=/^\d+$/.test(t.s)?+t.s:t.s;SFX.laeg(t.i);drawSmith();$('smith').querySelector('.det').scrollTop=0}});
