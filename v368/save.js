/* Askedyb: gemte helte. En helt, der er gemt i en ældre udgave, bliver ført op til den nye trin for trin og går aldrig tabt.
   askedyb2        det, der spilles på
   askedyb2-kopi   sådan så det ud, sidste gang spillet blev åbnet uden problemer
   askedyb2-gemt   noget, der ikke kunne læses. Det bliver lagt til side og ikke slettet
   askedyb2-kiste  den gamle fælles kiste, som den var, da den blev delt ud til heltene (v215)
   askedyb2-slettet den helt, man sidst har slettet, så det kan fortrydes
   DB.heroes er heltene efter id. Helte fra før v114, hvor der var én pr. klasse, har klassens navn som id og bliver liggende præcis, hvor de lå, både her og i skyen: der er intet at flytte, og derfor intet, der kan gå galt halvvejs.
   Nye helte får et tilfældigt id (nyId). hid(h) er heltens id, h.navn hans navn og h.cls hans klasse. DB.slet er slettede helte og hvornår, så skyen får det at vide */
const SAVED='askedyb2';
/* Trin nr. n fører en helt fra udgave n til n+1. Nye trin føjes til sidst, og gamle ændres ikke. */
const STEPS=[
  h=>{if(!h.at||typeof h.at!=='object'){h.at={...CLS[h.cls].base};h.ap=3*(h.lvl-1);if(!(h.xp>=0))h.xp=0}},
  // den fjerde plads er blevet til den ultimative evne. Evnen flyttes, hvis der er plads til den
  h=>{const s=h.slots||[];if(s[3]&&!s.slice(0,3).includes(s[3])){const i=s.slice(0,3).indexOf(null);if(i>=0)s[i]=s[3]}h.slots=s.slice(0,3);h.ult=0},
  // historien er ikke længere noget, man slår til og fra. Den ligger der, og man følger den, når man har lyst
  h=>{h.story=1},
  // hver evne kan virke på to måder. Gamle helte har ikke valgt endnu, så deres evner virker som før
  h=>{h.mod={}},
  // vejstenene i landet er nye. En helt, der allerede er nået langt, har fundet dem på vejen
  h=>{const o=h.open||{};h.sted={};if(o.kloster>1||o.glod>0)h.sted.mark=1;if(o.glod>0)h.sted.skov=h.sted.slagge=1},
  // historien har fået et mål i hvert område. Det, en gammel helt allerede er gået forbi, regnes som klaret
  h=>{const q=h.q=h.q&&typeof h.q==='object'?h.q:{},f=id=>q[id]&&q[id].s===3,o=h.open||{},ok=id=>{if(!f(id))q[id]={s:3,n:0}};if(f('m1')||o.kloster>1||o.glod>0)ok('n1');if(f('m6')||o.glod>1||o.hjerte>0){ok('n2');ok('n3')}},
  // smedjen har fået jernstøv og en bog med kræfter
  h=>{h.stoev=0;h.kraft=[]},
  // revnestenen i lejren og antal fældede anførere
  h=>{h.rev={trin:0,bedst:0,antal:0,tid:0};h.anf=h.anf||0},
  // små tal om det, man har brugt omgivelserne til
  h=>{h.tael=h.tael&&typeof h.tael==='object'?h.tael:{}},
  // hemmeligheder: skjulte rum, gåder, skattekort og sjældne væsner
  h=>{h.hemm={rum:0,gaader:0,skatte:0,kort:[],sjael:{},sten:{}}},
  // folk, der er flyttet ind i lejren, støtterne, sangen og dusørerne
  h=>{h.folk={};h.minde={};h.dus=[]},
  // følgesvende og deres udstyr
  h=>{h.svend=null;h.svende={}},
  // monsterbogen, bedrifterne og mesterskabet. Bosser, der allerede er faldet, står i bogen fra starten
  h=>{h.bog={};for(const k in h.boss||{})if(BOG[k])h.bog[k]=h.boss[k];h.bedr={};h.hrang=0;h.titel='';h.mest={n:0,g:{}}},
  // uret, der går, mens man spiller
  h=>{h.ur=DOGN.start},
  // det udseende, helten har valgt
  h=>{h.look={}},
  // skikkelser: den valgte, drab i hver, og hvilke man har fået besked om
  h=>{h.form=null;h.former={};h.formNy={}},
  // akt 2 og 3: har helten allerede fået Stemmen til at tie, er vejen til kysten åben
  h=>{if((h.boss||{}).stemme||h.q&&h.q.m9&&h.q.m9.s===3)(h.open=h.open||{...newHero(h.cls).open}).kyst=1},
  // valg ude i verden og deres følger
  h=>{h.valg={};h.gaveK=0},
  // filmscener, helten har set. De bosser, der allerede er faldet, får ingen
  h=>{h.film={};for(const k in h.boss||{})h.film[k]=1},
  // rivalen, de steder i landet, der er ryddet, og hvor mange falske købmænd man har mødt
  h=>{h.rival={ro:1};h.rivaler=0;h.ryddet={};h.falsk=0},
  // lejren vokser (byen.js). En helt fra før beholder alle de boder og folk, der var, og har smedjen og torvet på andet trin
  h=>{h.byGl=1;h.byg={smedje:2,torv:2,kro:(h.boss||{}).stemme?1:0};h.byF={};h.byS=0},
  // dagene i lejren (byliv.js) og heltens eget hjem (hjem.js). De sejre, der allerede er vundet, får ingen fest
  h=>{h.dag=null;h.dagN=0;h.festN=Object.keys(h.boss||{}).length;h.vaeg=[]},
  // toppen er flyttet fra niveau 30 til 40 (veje.js). Mesterpointene bliver, hvor de er, og virker stadig. Det stykke, helten var nået mod det næste point, bliver det samme stykke mod niveau 31
  h=>{h.vej=null;h.beg=[];if(h.lvl>=30){const n=(h.mest||{}).n||0;h.xp=Math.floor(clamp((h.xp||0)/(NEED(30)*(1+MEST.vokser*n)),0,.99)*NEED(30)*4.2)}},   // KRAV(30), som den var dengang
  // hver helt har sin egen kiste (kiste.js). Det, der er betalt for hos Gamle Ib, bliver til købte pladser. Tingene i den fælles kiste deler delKiste ud
  h=>{const n=(h.folk||{}).ib||0;h.kiste=[];h.kisteN=Math.max(0,n-1);if(n>1)h.folk.ib=1},
  // liv i sekundet på almindeligt udstyr er halveret (AFF.reg i data.js), også på det, helten allerede har. De legendariske ting har faste tal og beholder dem
  h=>{for(const i of new Set(altHos({...h,bag:h.bag||[],gear:h.gear||{}})))if(i&&i.s&&i.s.reg>0&&i.q!==4)i.s.reg=Math.max(.1,Math.round(i.s.reg*5)/10)},
  // hvert niveau koster mere erfaring (NIVT i data.js). Helten beholder sit niveau og er lige så langt på vej mod det næste som før
  h=>{const l=h.lvl||1;if(l<40)h.xp=Math.min(Math.floor((h.xp||0)*nivFart(l)),KRAV(l)-1)}];
const HV=STEPS.length,KISTEV=24;   // KISTEV: den første udgave af en helt, der har sin egen kiste
/* ---------- Pladser og navne ---------- */
const PLADSER=8,NAVNL=14;
const hid=h=>h.id||h.cls;
const nyId=()=>{let i;do i='h'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);while(DB.heroes[i]);return i};
/* bogstaver, tal, mellemrum, bindestreg og apostrof. Alt andet falder ud, så et navn aldrig kan blive til kode på siden */
const rensNavn=s=>[...String(s??'').normalize('NFC').replace(/[^\p{L}\p{M}\p{N} '’-]/gu,'').replace(/\s+/g,' ').trimStart()].slice(0,NAVNL).join('').trimEnd();
/* heltens navn uden ekstra ord. En helt uden navn hedder det samme som sin klasse */
function heltNavn(h=H){return h?h.navn||tr(CLS[h.cls].n):''}
const helteListe=()=>Object.entries(DB.heroes).map(([id,h])=>({id,h})).sort((a,b)=>(b.h.sv||0)-(a.h.sv||0));
const sidsteKlasse=()=>(DB.heroes[DB.last]||{}).cls||null;
const okItem=i=>i&&typeof i==='object'&&(i.k==='gem'?!!(GEMS[i.g]||RUNER[i.g]):!!i.s&&!!(BASES[i.k]||i.k==='w'));
function mend(h){
  if((h.v||0)<HV)for(let n=h.v||0;n<HV;n++)STEPS[n](h);h.v=Math.max(h.v||0,HV);
  const d=newHero(h.cls);for(const k in d)if(h[k]===undefined||h[k]===null)h[k]=d[k];for(const k of['at','open','hemm','mest'])if(d[k])for(const j in d[k])if(h[k][j]===undefined||h[k][j]===null)h[k][j]=d[k][j];for(const k of['lvl','xp','gold','pots','ap','sp','kills','time','deaths'])if(!Number.isFinite(h[k]))h[k]=k==='lvl'?1:0;
  h.bag=h.bag.filter(okItem);h.kiste=Array.isArray(h.kiste)?h.kiste.filter(okItem):[];h.kisteN=clamp(h.kisteN|0,0,KISTER.pris.length);if(h.jord)h.jord=Array.isArray(h.jord)?h.jord.filter(okItem):[];for(const k in h.gear)if(!okItem(h.gear[k]))delete h.gear[k];if(!h.gear.w)h.gear.w=d.gear.w;
  for(const i of[...h.bag,...h.kiste,...Object.values(h.gear)]){if(i.set&&!SETS[i.set])delete i.set;if(i.pw&&!POW[i.pw])delete i.pw;if(i.pw2&&!POW[i.pw2])delete i.pw2;if(i.so)i.so=i.so.map(g=>g&&(GEMS[g.g]||RUNER[g.g])?g:null)}
  const know=id=>CLS[h.cls].sk.some(s=>s.id===id);for(const id in h.sk)if(!know(id)){h.sp+=h.sk[id];delete h.sk[id]}   // en evne, der ikke findes mere, giver point tilbage
  stenFraKort(h);fundFraKort(h);traeHelt(h);buildRens(h);
  if(h.navn!==undefined&&!(h.navn=rensNavn(h.navn)))delete h.navn;
  h.slots=[0,1,2].map(i=>h.slots[i]&&know(h.slots[i])?h.slots[i]:null);return h}
/* ---------- Den fælles kiste fra før v215 ---------- */
/* Den bliver delt ud én gang. Hver ting går til den helt, der har den i et build, ellers til en, der kan bruge våbnet, og ellers til den, der er spillet mest. Det er det samme svar på to telefoner med de samme helte.
   t er, hvornår kisten sidst blev rørt. Alle helte får h.kisteFra=t, så den samme kiste aldrig bliver delt ud igen. Kommer der en nyere fra en telefon med den gamle udgave, gives kun det, ingen har i forvejen.
   Svaret er de helte, der har fået noget. null: der er ingen helte endnu, så kisten må vente */
const tingSpor=i=>{const{kendt,laas,bid,...r}=i;return JSON.stringify(r)},altHos=h=>[...h.bag,...h.kiste||[],...Object.values(h.gear),...h.vaeg||[],...h.jord||[],...Object.values(h.svende||{}).flatMap(s=>Object.values(s&&s.gear||{}))].filter(Boolean);
function delKiste(L,t,heroes=DB.heroes){L=(Array.isArray(L)?L:[]).filter(okItem);t=t||1;const A=Object.entries(heroes).filter(([,h])=>h&&!h.hop).sort((a,b)=>(b[1].time||0)-(a[1].time||0)||(a[0]<b[0]?-1:1)).map(x=>x[1]),faaet=new Set();
  if(!L.length)return faaet;if(!A.length)return null;if(A.some(h=>h.kisteFra>=t))return faaet;
  if(A.some(h=>h.kisteFra)){const S=new Set(A.flatMap(altHos).map(tingSpor));L=L.filter(i=>!S.has(tingSpor(i)))}
  for(const i of L){const w=vaabenSlags(i),h=i.bid&&A.find(h=>buildHar(h,i.bid))||A.find(h=>!w||CLS[h.cls].wp===w)||A[0];(h.kiste=h.kiste||[]).push(i);faaet.add(h)}
  for(const h of A){h.kisteFra=t;if(L.length)h.kisteGl=faaet.has(h)?1:2}return faaet}
/* kommer en nyere helt fra den gamle udgave (v er hans) i stedet for den her, kender han ikke sin kiste, og så følger den med over */
function kisteMed(ny,gl,v){if(!gl||v>=KISTEV||!gl.kiste)return;const S=new Set(altHos(ny).map(tingSpor));ny.kiste=[...ny.kiste||[],...gl.kiste.filter(i=>!S.has(tingSpor(i)))];ny.kisteN=Math.max(ny.kisteN||0,gl.kisteN||0);for(const k of['kisteFra','kisteGl'])if(gl[k])ny[k]=gl[k]}
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},put(k,v){if(window.MANGLER)return false;try{localStorage.setItem(k,v);return true}catch(e){return false}},slet(k){try{localStorage.removeItem(k)}catch(e){}}};
const readSave=s=>{try{const d=JSON.parse(s);return d&&d.v===2&&d.heroes&&typeof d.heroes==='object'?d:null}catch(e){return null}};
let cloud=null;
/* må en helt fra skyen bruges (cloud.js)? En prøvehelt (H.hop, hop.js) kommer aldrig i stedet for en rigtig. Findes der ingen rigtig, beholdes den som en almindelig helt */
const skyHelt=(c,h)=>{if(!h||hid(h)!==c||!CLS[h.cls]||!(h.lvl>0)||!h.gear||!Array.isArray(h.bag)||h.hop&&DB.heroes[c])return false;delete h.hop;return true};
/* Er telefonen fuld, viger kopierne, for det, der spilles på, er vigtigst. Det, der ikke kunne læses (-gemt), røres aldrig. Lykkes det stadig ikke, siger window.gemFuld det til spilleren (trygt.js) */
let gemSidst=null;
function gemDB(){andenSide();const s=JSON.stringify(DB);let ok=store.put(SAVED,s);
  for(const k of['-kopi','-foer','-slettet','-kiste'])if(!ok){store.slet(SAVED+k);ok=store.put(SAVED,s)}
  if(ok)gemSidst=s;if(window.gemFuld)gemFuld(!ok);return ok}
/* Er spillet åbent to steder på samme telefon, vinder den helt, der er gemt sidst. Ellers skrev en gammel side oven i den nye, når den blev lukket. Svaret er 1, hvis helten i spil er blevet ældre end den gemte: så er H byttet ud, og siden skal til forsiden */
function andenSide(){const raw=store.get(SAVED);if(!raw||gemSidst===null||raw===gemSidst)return 0;const d=readSave(raw);gemSidst=raw;if(!d)return 0;const nu=H&&!H.proeve&&!H.laan&&!H.hop?hid(H):null;let bytte=0;
  for(const c in d.heroes){const h=d.heroes[c],l=DB.heroes[c];if(!h||!CLS[h.cls]||(DB.slet||{})[c]>=(h.sv||0)||l&&(l.sv||0)>=(h.sv||0))continue;
    try{if(c!==h.cls)h.id=c;const v=h.v||0,ny=mend(h);kisteMed(ny,l,v);DB.heroes[c]=ny;if(c===nu){H=DB.heroes[c];bytte=1}}catch(e){}}
  for(const c in d.slet||{})if(DB.heroes[c]&&c!==nu&&(DB.heroes[c].sv||0)<=d.slet[c]){delete DB.heroes[c];(DB.slet=DB.slet||{})[c]=d.slet[c]}
  delKiste(d.kiste,d.kisteT);   // den anden side er den gamle udgave
  if(d.ravn)DB.ravn=ravnNyest(DB.ravn,d.ravn);   // ravnens pose er taget på den anden side
  if(d.skab)DB.skab={...d.skab,...DB.skab};if(!DB.heroes[DB.last])DB.last=(helteListe()[0]||{}).id||null;
  return bytte}
/* Godt bytte, der ligger på jorden, når spillet lukkes. Det ligger i tasken næste gang (trygt.js) */
const jordNu=()=>G.p&&!G.p.dead&&G.area!=='bane'&&!H.hop?[...G.loot||[],...typeof rejseNu==='function'&&rejseNu()?rejse.s.loot:[]].filter(l=>l.item&&!l.got&&!springOver(l)&&(l.item.q>1||l.item.k==='gem')).map(l=>l.item).slice(0,40):[];
function persist(){if(!H||H.laan)return;   // en lånt helt (magt.js) gemmes aldrig
  if(H.proeve||G.mode==='title'){gemDB();return}   // på forsiden er der ikke spillet, så helten bliver ikke nyere end den på en anden telefon. En prøvehelt er slet ikke lavet endnu
  if(andenSide()){if(window.nyereHelt)nyereHelt();return}
  const j=jordNu();if(j.length)H.jord=j;else delete H.jord;
  DB.heroes[hid(H)]=H;DB.last=hid(H);H.sv=Math.max(Date.now(),(H.sv||0)+1);   // også når telefonens ur er stillet tilbage, er det nyeste altid nyest
  gemDB();if(cloud)cloud()}
/* Sletter en helt. Han lægges til side først, og sletHelt.fortryd henter ham igen */
function sletHelt(id){const h=DB.heroes[id];if(!h)return false;if(!store.put(SAVED+'-slettet',JSON.stringify({id,h})))return false;
  delete DB.heroes[id];(DB.slet=DB.slet||{})[id]=Math.max(Date.now(),(h.sv||0)+1);if(DB.last===id)DB.last=(helteListe()[0]||{}).id||null;gemDB();if(window.skySlet)skySlet();return true}
function hentSlettet(){let d=null;try{d=JSON.parse(store.get(SAVED+'-slettet'))}catch(e){}if(!d||!d.h||!CLS[d.h.cls]||DB.heroes[d.id])return null;
  const h=mend(d.h);h.sv=Date.now();DB.heroes[d.id]=h;if(DB.slet)delete DB.slet[d.id];DB.last=d.id;gemDB();if(window.skySlet)skySlet();return d.id}
/* v92 til v98 på Claude-linket gemte prøvehelten (H.hop, hop.js) oven i den rigtige, når siden blev lukket midt i en prøve. Er det sket, hentes den rigtige og kisten fra
   kopien fra sidste start. Det skal ske her: ui.js kalder load(), før hop.js er læst ind. Må blive, når hop.js fjernes */
function rigtigIgen(){const d=readSave(store.get(SAVED)),k=readSave(store.get(SAVED+'-kopi'));let n=0;
  for(const c in d&&d.heroes){const h=d.heroes[c],g=k&&k.heroes[c];if(!h||!h.hop)continue;n++;if(!g||g.hop){delete h.hop;continue}
    d.heroes[c]=g;if(k.kiste||d.kiste){d.kiste=k.kiste||[];d.kisteT=Date.now()}}   // tiden, så den også vinder over den i skyen
  if(n)store.put(SAVED,JSON.stringify(d))}
function load(){
  rigtigIgen();
  const raw=store.get(SAVED);let d=readSave(raw);if(raw&&!d){store.put(SAVED+'-gemt',raw);d=readSave(store.get(SAVED+'-kopi'))}else if(d)store.put(SAVED+'-kopi',raw);gemSidst=store.get(SAVED);if(!d)return grafFlyt(0);
  const heroes={};for(const c in d.heroes){const s=JSON.stringify(d.heroes[c]);try{const h=d.heroes[c];if(!CLS[h.cls])throw 0;if(c!==h.cls)h.id=c;heroes[c]=mend(h)}catch(e){store.put(SAVED+'-gemt-'+c,s)}}
  Object.assign(DB,d,{heroes,opt:{...DB.opt,...d.opt}});for(const k of['look','helt','monstre','verden'])delete DB.opt[k];grafFlyt(Object.keys(heroes).length);   // valgene mellem den gamle og den nye grafik er væk
  if(!heroes[DB.last])DB.last=Object.keys(heroes)[0]||null;
  // den gamle fælles kiste er i DB, til den er delt ud. Det er først gemt, når heltene bliver det, og det sker i ét, så lukkes spillet her, begynder det bare forfra
  if(DB.kiste){if(DB.kiste.length)store.put(SAVED+'-kiste',JSON.stringify(DB.kiste));if(delKiste(DB.kiste,DB.kisteT)){delete DB.kiste;delete DB.kisteT}}}
