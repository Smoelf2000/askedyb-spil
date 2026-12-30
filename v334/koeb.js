/* DREADKNELL: den gratis del og det ene køb, der åbner resten.
   Gratis: begyndelsen, lejren, Gravmarken med alt, hvad der hører til, og alle helte. En helt kan nå niveau KOEB.niv. Resten åbnes med ét køb i App Store, som gælder alle helte. Der er intet andet at købe.
   LÅSEN ER SLÅET FRA, når der ikke er nogen butik. Den findes kun, når iPhone-appen har lagt window.APPKOEB ind, før spillets filer hentes, så i webudgaven er alt åbent:
     APPKOEB.ejer    true, når spillerens Apple-konto har købet. Appen spørger Apple ved hver start (også uden net) og retter den selv
     APPKOEB.pris    prisen, som Apple skriver den, fx '39,00 kr.'. Den må aldrig stå i spillets tekster. Mangler den, vises knappen uden pris
     APPKOEB.mangler true, når Apple ikke kender købet endnu (de første testudgaver). Så siger vinduet det i stedet for at vise en knap, der ikke virker
     APPKOEB.koeb()  åbner Apples betaling og svarer 'ja', 'nej' (fortrudt) eller 'venter' (en forælder skal godkende). En fejl kastes
     APPKOEB.gendan() svarer 'ja' eller 'intet'. En fejl kastes
     Appen kalder window.koebNyt(), når ejer eller pris har ændret sig af sig selv.
   INTET GÅR TABT: niveau, udstyr og fundne steder røres aldrig. Men er pengene betalt tilbage, er kun den gratis del åben igen, også for en helt, der har været længere ude. Står han i et låst land, fører næste vej hjem til lejren.
   Kun i udgaver med testknapperne (hop.js sætter KOEB.gamle) spiller helte, der er længere fremme, videre, som om købet var der (koebUde).
   Vinduerne ligger i koeb_ui.js. Intet vindue åbner af sig selv, og intet kommer, mens der kæmpes. Reglerne prøves i tools/t-koeb.js */
const KOEB={niv:10,fri:['camp','mark'],
  syn:3.6,fjende:9,                    // så tæt på porten kommer hånden frem, og så langt væk skal fjenderne være
  kald:[9,16],hoer:12,                 // sekunder mellem lydene bag porten, og hvor tæt på man skal være
  ro:3,                                // sekunders ro, før linjen på niveau 10 kommer
  ord:.28,                             // hvor tit folk i lejren taler om stederne længere ude
  fund:{fra:4,chance:.05,maks:2,plus:15,lande:['skov','lund','slagge']},   // våbnet, der er stærkest i et låst land: kun fra udvalgte fjender, og højst to pr. helt
  uden:['e4','t7']};                   // opgaver til Dybet, som ikke selv siger, hvor de foregår
const KOEBORD={tove:['I Den døde skov går sporene op ad træerne. Aldrig ned igen.','Bag Slaggemarken lugter vinden af salt. Så langt har jeg aldrig jaget.'],
  brok:['I Slaggemarken ligger malmen oven på jorden. Den er bedre end min.','Der kom engang en klinge fra Det store sand. Den blev aldrig sløv.'],
  ylva:['I Vindeby betalte de med blåt glas. Jeg savner den by.','Jeg solgte engang en sten fra Krystaltinderne. Den sang hele vejen.'],
  edda:['Når vinden står rigtigt, kan jeg høre Sangskoven hertil.','Der er så stille i Hvidvidden, at man kan høre sneen falde.'],
  aske:['Klostret sendte brød til kroen i Tågemosen. Nu svarer ingen.','Mine brødre gik mod Den døde skov. De bad mig ikke vente.']};

/* ---------- Hvad er låst ---------- */
const laasPaa=()=>!!window.APPKOEB&&!APPKOEB.ejer;
const koebDel=a=>!KOEB.fri.includes(landAf(a));
/* en helt, der har været længere ude */
const koebUde=h=>!h||!!KOEB.gamle&&(h.lvl>KOEB.niv||((h.q||{}).n2||{}).s===3||VEJ.some(a=>koebDel(a)&&((h.sted||{})[a]||(h.set||{})[a])));
function koebLaast(a){return laasPaa()&&koebDel(a)&&!koebUde(H)}
const koebHelt=()=>laasPaa()&&!koebUde(H),nivTop=()=>koebHelt()?KOEB.niv:MEST.top;
/* sidste sikring: går noget uden om porten, bliver helten, hvor han er */
const goKo=go;go=function(a,f){if(H&&koebLaast(a)){if(G.p&&G.mode!=='load'&&!koebLaast(G.area))return;a='camp';f=0}return goKo(a,f)};
const gaaKo=gaa;gaa=function(q){if(!q.ro&&koebLaast(q.til)){if(koebLaast(G.area))return go('camp',0);if(!q.sagt||G.t-q.sagt>8){q.sagt=G.t;toast('Vejen er låst','Tryk på hånden for at se, hvad der ligger bag')}return}return gaaKo(q)};
/* portene i landet får deres lås af eller på. Kaldes, når man kommer, og når købet er gået igennem */
function koebPorte(){for(const q of G.gates||[]){if(q.ro||!LAND[q.til])continue;const l=koebLaast(q.til)?1:0;if(l===(q.koeb||0))continue;q.koeb=l;q.laas=laast(q.til);delete q.ku;const f=portFarve(q);if(f)q.c=f.c;
  if(!l&&G.p&&dist(q,G.p)<KOEB.hoer){ring(q.x,q.y,3.2,[.55,.75,1],0x8ac0ff,1,.9);burst(q,26,['#bfe0ff','#fff0c0'],3,50);SFX.frit()}}}
/* hånden ved porten. Den kommer kun, når der er ro */
function koebBrug(){if(!G.land||!laasPaa())return;const p=G.p,q=G.gates.find(q=>q.koeb&&dist(q,p)<KOEB.syn);if(!q||G.foes.some(e=>e.hp>0&&e.awake&&!e.passive&&!e.friend&&dist(e,p)<KOEB.fjende))return;
  G.use=q.ku=q.ku||{id:'koebport',ic:'laas',x:q.x,y:q.y,h:1.7,n:AREAS[q.til].n,sub:'Se, hvad der ligger bag',enc:()=>window.koebVindue&&koebVindue('spil',q.til)}}
/* opgaver, der kun kan klares i et låst land, bliver ikke budt frem. Historien peger på porten, som den skal */
const koebSpaer=q=>koebHelt()&&(KOEB.uden.includes(q.id)||[q.a,q.land,q.open].some(a=>a&&koebDel(a)));   // bruges i canTake (quests.js) og lfKan (landfolk.js)
/* målet på skærmen lover ikke et niveau, man ikke kan nå */
const budKo=maalBud;maalBud=function(){const L=budKo();return H.lvl>=nivTop()&&H.lvl<MEST.top?L.filter(q=>q[2]!=='niv'):L};

/* ---------- De blide påmindelser ---------- */
let koebRo=0,koebKald=0,koebSe=0;
HOOK.push((t,d)=>{if(!H||H.laan)return;
  if(t==='enter'){koebPorte();koebRo=0;koebKald=KOEB.kald[0]/3;if(H.gear.w&&H.gear.w.land)calc();return}
  if(t==='kill'){koebFund(d);return}
  if(t!=='tick'||G.mode!=='play'||!G.p||G.p.dead||!koebHelt())return;const p=G.p;
  if((koebSe-=d)<0){koebSe=1;koebPorte()}   // porte, der har ventet på noget andet (rolig.js), får deres lås bagefter
  // én gang for hver helt, når der er ro
  if(H.lvl>=KOEB.niv&&!H.koebSagt){koebRo=udenFjender()&&!tales.length?koebRo+d:0;if(koebRo>KOEB.ro){H.koebSagt=1;toast('Du er klar til mere','Den næste erfaring venter i Den døde skov','#ffd75e',8);persist()}}
  if(G.land&&(koebKald-=d)<0){koebKald=rnd(...KOEB.kald);const q=G.gates.find(q=>q.koeb&&dist(q,p)<KOEB.hoer);if(q&&udenFjender())SFX.bagport(q.til,1-dist(q,p)/KOEB.hoer*.7)}});
/* våbnet er et almindeligt sjældent våben til klassen med en gave mere. Tallet virker for alle, også efter købet */
function koebFund(e){const F=KOEB.fund;if(!koebHelt()||!e||!(e.el||e.boss)||e.genrejst||e.spejl||G.area==='bane'||H.lvl<F.fra||(H.koebV||0)>=F.maks||R()>=F.chance)return;H.koebV=(H.koebV||0)+1;drop(e,{item:koebVaaben()})}
function koebVaaben(){const i=loenTing(H.lvl+1,{q:2,k:'w'});if(i.k==='w')i.land=KOEB.fund.lande[(H.koebV||1)-1]||KOEB.fund.lande[0];return i}
const koebTing=it=>it.land&&AREAS[it.land]?`<p class="pw">Stærkest i ${AREAS[it.land].n}: ${KOEB.fund.plus} % mere skade dér.</p>`:'';
const giftKo=window.giftStats;window.giftStats=()=>{const o=giftKo(),w=H&&H.gear&&H.gear.w;if(w&&w.land&&w.land===landAf(G.area))o.push({ed:KOEB.fund.plus});return o};
/* folk i lejren. Linjerne er indtalt (folkLinjer i fort_linjer.js) */
const hilsenKo=hilsen;hilsen=function(n){const L=KOEBORD[n.id];if(L&&koebHelt()&&!rolig()&&R()<KOEB.ord){const s=pick(L.filter(x=>x!==n.sidst&&kanSiges(n,x)));if(s)return n.sidst=s}return hilsenKo(n)};
/* lyset om porten: et roligt, gyldent åndedræt */
const tegnKo=window.livTegn;window.livTegn=(X,t)=>{if(tegnKo)tegnKo(X,t);if(!G||!G.land||G.mode==='title'||!G.p||!laasPaa())return;const{bb,dd,part,light}=X;
  for(const q of G.gates||[]){if(!q.koeb||dist(q,G.p)>26)continue;const v=.55+.45*Math.sin(t*1.1+q.x),c=PORTKOEB.c;bb.add(q.x,1.3,q.y,2.3,2.6,c,1,.2+.2*v,q.x);bb.add(q.x,2.2,q.y,.9,4.4,c,2,.16+.16*v,q.y);dd.add(q.x,.05,q.y,1.9,0,c,4,.25+.3*v,t*.2);light(q.x,1.4,q.y,PORTKOEB.lc,1.4+1.6*v);
    if(Math.random()<.18)part.add(q.x+Math.random()*2-1,Math.random()*2.4,q.y+Math.random()*2-1,c,.07)}};

/* ---------- Selve købet ---------- */
/* koebNu: '' klar, 'gang' Apple er spurgt, og ellers det, der skal stå i vinduet: 'venter', 'intet', 'fejl' eller 'tak' */
let koebNu='',koebVar=laasPaa();
/* kaldes af appen, og når et køb er gået igennem */
window.koebNyt=()=>{const l=laasPaa(),nyt=l!==koebVar;koebVar=l;if(nyt){if(!l)koebNu='tak';else if(koebNu==='tak')koebNu='';if(H&&G.g)koebPorte();if(!l&&G.mode==='play'){SFX.lvl();toast('Hele spillet er låst op','Vejen til Den døde skov er åben','#ffd75e',7)}}if(window.koebTegn)koebTegn(nyt)};
async function koebSpoerg(hvad){if(koebNu==='gang'||!window.APPKOEB||hvad==='koeb'&&!laasPaa())return;koebNu='gang';koebTegn();let r='fejl';try{r=await APPKOEB[hvad]()}catch(e){}koebSvar(r)}
function koebSvar(r){  if(r==='ja'){if(!laasPaa()){if(koebNu==='gang'){koebNu='har';koebTegn()}return}APPKOEB.ejer=true;koebNu='';koebNyt();return}
  if(!laasPaa()&&koebNu!=='gang')return;   // appen nåede selv at sige til imens
  koebNu=r==='nej'?'':r==='venter'||r==='intet'?r:'fejl';if(r==='nej')return koebLuk();koebTegn()}
