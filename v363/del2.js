/* DREADKNELL: det fælles grundlag for del 2, "Svaret". Akt 4 (Vragkysten) står i vrag*.js og akt 5 i have*.js.
   Del 2 er ikke udgivet. Den kan kun prøves i webudgaven bag testkoden, og ingen almindelig helt ser noget til den: ikke i procenten, bogen, byttet, kortet eller historien.
   Sådan holdes den for sig selv:
   1. Alt, der skal stå i spillets lister (AREAS, LAND, FOES, STORY, SIDE, PPL ...), skrives i en funktion, og funktionen meldes ind med del2Med(f). Skriv aldrig i en liste uden for den.
   2. Når en testhelt til del 2 starter (H.del2), gemmer del2Til en kopi af listerne (D2LISTER) og kører funktionerne i filernes rækkefølge. Går man tilbage til sin egen helt eller en anden testhelt, lægger del2Fra alt præcis tilbage.
      Mangler en liste i D2LISTER, så skriv den ind dér. Tallet er, hvor mange lag ned der kan være ændret noget: 1 er selve listen, 2 er også det, der står i den.
   3. Kapitlerne lægges ind med del2Historie(...). De står før det sidste i STORY, for flere filer læser det sidste kapitel som historiens slutvalg.
   HOOK.push og omviklede funktioner må gerne stå uden for, når de kun gør noget i del 2's egne områder.
   APPEN: filerne står i tools/del2.json. tools/app.py tager dem og deres tekster ud af alle iPhone-udgaver og stopper, hvis der er et spor tilbage. Intet andet i spillet må nævne dem. Prøves i tools/t-del2.js.
   UDGIVELSE en dag: kald del2Til() for alle, fjern filerne fra tools/del2.json, og flyt knappen væk. */
const D2={med:[],start:[],gem:null,valg:{m9:0,h6:0,m8:0,i6:0},cls:null,niveau:30};
const del2Med=f=>{D2.med.push(f);if(D2.gem)f()},del2=()=>!!(H&&H.del2&&D2.gem);
const D2LISTER=()=>{const ud=[],til=(n,...L)=>{for(const f of L){let o;try{o=f()}catch(e){D2.mangler.add(String(f).slice(4));continue}ud.push([o,n])}};D2.mangler=new Set();
  til(1,()=>STORY,()=>SIDE,()=>Q,()=>KENDT,()=>PPL,()=>HVISK,()=>GIFT,()=>LOEN,()=>HVORFOR,()=>VSTORE,()=>VALG,()=>VSNAK,
    ()=>THEMES,()=>PYNT,()=>UDE,()=>VEJ,()=>LANDE,()=>HULER,()=>LAAS,()=>JUNK,()=>SIDELANDE,()=>SIDEVEJE,()=>STEDKORT,
    ()=>AKTKORT,()=>DRYS,()=>FORMT,()=>VIDT,()=>VIDDER,()=>VIDSTED,()=>SEGL,()=>GAVELYS,()=>NEDFORM,()=>NEDHUL,()=>NEDEKS,()=>NEDBAG,
    ()=>NEDMAAL,()=>VEJP,()=>PORTF,()=>MKORT,()=>DOEDLYS,()=>LKFARVE,()=>UDSIGT,()=>KAEMPER,()=>PORTE,()=>STYKKER,()=>KLANG,()=>LYDTEMA,
    ()=>ROEST,()=>ROESTER,()=>HAEND,()=>FOES,()=>SLAEGT,()=>BOSS,()=>TRAEK,()=>SAERSLAG,()=>SAERT,()=>RAAD,()=>RAADE,()=>AKTSIG,
    ()=>AKTFALD,()=>SKURK,()=>BOG,()=>SJAELDNE,()=>DUSOER,()=>FILMBOSS,()=>GENSYN,()=>FORTBOSS,()=>FORTFOLK,()=>FORTFIL,()=>BOSSORD,()=>BEBOERE,()=>LFOLK,()=>HLAND,()=>HPERS,()=>MINDER,
    ()=>SANGE,()=>KLIPSAER,()=>UNI,()=>POW,()=>POWSK,()=>BASES,()=>SETS,()=>OMRIDS,()=>LOOT);
  til(2,()=>AREAS,()=>CHAT,()=>OMGIV,()=>VEJR,()=>STREJF,()=>AFTRYK,()=>SLIDR,()=>LANDK,()=>KORTV,()=>TRIN,()=>ROLLE,()=>SVENDE);
  til(3,()=>LAND);
  if(window.VERDEN3D&&VERDEN3D.SAET)ud.push([VERDEN3D.SAET,1]);return ud};   // D2.mangler: lister, der ikke findes (i prøverne er skærmens filer ikke med)
/* en kopi af o i n lag. Svaret er en funktion, der lægger den tilbage i den samme liste, så alle, der holder på listen, ser det */
function d2Gem(o,n){const L=Array.isArray(o),k=Object.keys(o).map(i=>[i,Object.getOwnPropertyDescriptor(o,i),n>1&&o[i]&&typeof o[i]==='object'?d2Gem(o[i],n-1):null]),l=o.length;
  return()=>{const har=new Set(k.map(q=>q[0]));for(const i of Object.keys(o))if(!har.has(i))delete o[i];if(L)o.length=l;for(const[i,p,f]of k){Object.defineProperty(o,i,p);if(f)f()}}}
function del2Til(){if(D2.gem)return;D2.gem=D2LISTER().map(([o,n])=>d2Gem(o,n));for(const f of D2.med)f()}
function del2Fra(){const G_=D2.gem;if(!G_)return;D2.gem=null;for(const f of G_)f();if(portNu&&!PORTE[portNu.a])portNu=null}   // en dødsport i del 2 må ikke stå åben for den næste helt
/* kapitlerne til del 2, sat ind før historiens sidste kapitel. Et kapitel med gave (belønning) og hvorfor skriver dem ind i LOEN og HVORFOR */
function del2Historie(...L){STORY.splice(STORY.length-1,0,...L);for(const q of L){Q[q.id]=q;if(q.gave)LOEN[q.id]=q.gave;if(q.hvorfor)HVORFOR[q.id]=q.hvorfor;if(q.valg)for(const o of q.valg.o)if(o[3])GIFT[o[1]]=o[3]}}
const d2Kap=()=>STORY.filter(q=>q.akt>3);
/* en almindelig helt eller en anden testhelt må aldrig gå rundt, mens listerne er fyldt */
const goD2=go;go=function(...a){if(D2.gem&&!(H&&H.del2))del2Fra();return goD2(...a)};

/* Heltene i del 2 skal have det næsten lige svært. D2HELT[grad][klasse]: skade er det, helten tager, og liv er fjendernes, begge ganget på, og kun i del 2's egne steder. En klasse, der ikke står der, får 1.
   Del 1 har sine egne tal (helt i GRAD, grad.js) og ændres ikke her. Målt med tools/del2spil.js, 12 ture pr. helt på Bone: 1,5 til 3,3 døde og 34 til 50 minutter for alle syv (før 1 til 22). På Iron og Blood var de allerede tæt på hinanden.
   Mål altid med mindst 12 ture: den samme helt går fra 0 til 17 */
const D2HELT={iron:{},blood:{},bone:{knight:{skade:.8,liv:.72},harpun:{skade:.74,liv:.72},binder:{skade:.62,liv:.65},witch:{skade:.9}}};
const d2Lige=()=>{if(!d2Sted())return null;const g=D2HELT[H.grad||'blood'];return g&&g[H.cls]||null};
/* så stor en del af heltens liv ét slag højst tager i del 2. De tunge fjender slår så hårdt dér, at næsten hvert slag ramte loftet, og så hjælper hverken rustning eller tallene i D2HELT den, der kæmper tæt på */
const D2LOFT={bone:.34},loftD2=window.slagLoft;window.slagLoft=()=>Math.min(loftD2(),d2Sted()&&D2LOFT[H.grad]||1);
const foeD2=foe;foe=(k,x,y,o)=>{const e=foeD2(k,x,y,o),q=d2Lige();if(q&&q.liv)e.hp=e.max=e.max*q.liv;return e};
/* Nåden i del 2: vejen til Flåden går over kysten, så den, der falder skiftevis de to steder, fik aldrig den hjælp, grad.js giver, når man falder flere gange samme sted. Her tæller faldene derfor i hele kapitlet.
   Fra det andet fald slår fjenderne D2NAADE.trin mildere for hvert, dog højst D2NAADE.max. Det nulstilles, når kapitlet er klaret. Den største af de to hjælper gælder, aldrig begge */
const D2NAADE={trin:.06,max:.5},d2Sted=()=>!!(H&&H.del2&&D2.gem&&G&&AREAS[G.area]&&AREAS[G.area].akt>3);
HOOK.push(t=>{if(t!=='die'||!d2Sted())return;const k=(mainQ()||{}).id||'',q=H.d2n;H.d2n={k,n:q&&q.k===k?q.n+1:1}});
const d2Naade=()=>{const q=H.d2n;return q&&q.k===((mainQ()||{}).id||'')?Math.min(1,(1-Math.min(D2NAADE.max,D2NAADE.trin*(q.n-1)))/naade()):1};
const hurtD2=hurt;hurt=function(d,...a){if(!d2Sted())return hurtD2(d,...a);const q=d2Lige();return hurtD2(d*d2Naade()*(q&&q.skade||1),...a)};

/* skjoldet om en udvalgt kommer igen hvert syvende sekund med over en fjerdedel af dens liv. I del 2 er de så store, at en helt med et svagt våben aldrig nåede igennem. Her er hvert nyt skjold halvt så stort som det sidste */
HOOK.push(t=>{if(t==='tick'&&d2Sted())for(const e of G.foes)if(e.bobM){if(e.bobbel>0)e.d2Bob=0;else if(!e.d2Bob){e.d2Bob=1;e.bobM*=.5}}});

/* Svaret: det, der blev kaldt ad, og som nu svarer. Det taler altid sandt, og det siger aldrig det hele. Det har ingen krop, så billedet er en lånt skikkelse i koldt grønt */
del2Med(()=>{PPL.svaret={n:'Svaret',look:'wraith',tint:[.12,.8,.62,.85]}});
/* stemmerne til bosserne i del 2. De indtalte linjer står i del2_fort.js og fort_d2_1.mp3. D2ORD er dem, hvis linjer ved gensyn er indtalt; resten af del 2 er kun tekst endnu */
const D2ORD=['lods','vk_orm','natsvaermer','hv_kande'];
del2Med(()=>{Object.assign(FORTBOSS,{lods:'f_lods',natsvaermer:'f_natsvaermer',vk_orm:'-',hv_kande:'-'});for(const k of['f_lods','f_natsvaermer']){FORTFOLK[k]=1;FORTFIL[k]='d2'}});
const svaret=(t,now=1)=>tale('Svaret','svaret',t,now);

/* ---------- Teststarten ----------
   del2Start({akt,n,s,kap,a,f,lv,cls,efter}) melder en knap ind i vinduet. n er navnet og s linjen under. kap er det kapitel, der er i gang (alle før er klaret), a og f er stedet, lv niveauet, og efter(H) kaldes til sidst, når stedet er bygget.
   Svarene fra del 1 vælges øverst og lægges på testhelten. Intet gemmes: det er hop.js' testhelt. */
const del2Start=o=>D2.start.push({lv:30,a:'camp',f:0,...o});
if(typeof hopLevel==='function'){
  const slutD2=hopSlut;hopSlut=function(){slutD2();if(!(H&&H.del2))del2Fra()};
  const helte=()=>[...Object.keys(CLS),...Object.getOwnPropertyNames(CLS).filter(k=>!Object.keys(CLS).includes(k)&&CLS[k]&&CLS[k].sk)],D2V=()=>Object.keys(D2.valg).map(k=>[k,STORY.find(q=>q.id===k).valg]);
  window.del2Koer=o=>{const cls=D2.cls||(helte().includes(H.cls)?H.cls:'knight');closeAll();
    if(H.del2)delete H.del2;hopLevel(cls,o.lv);closeAll();H.del2=1;H.dif=0;del2Til();
    const V=vejeFor();if(V.length&&!H.vej)vejVaelg(V[0].id);
    const K=d2Kap(),i=o.kap?K.findIndex(q=>q.id===o.kap):K.length;H.ch={m4:'fred'};H.boss=H.boss||{};
    for(const[k,v]of D2V())H.ch[k]=v.o[D2.valg[k]][1];H.end=H.ch.m9;H.boss.lytter=1;
    K.forEach((q,j)=>{if(j<i&&LAND[q.a])(H.sted=H.sted||{})[q.a]=1;if(j<i){H.q[q.id]={s:3,n:0};if(q.type==='boss')H.boss[q.k]=1;if(q.valg)H.ch[q.id]=q.valg.o[0][1]}else delete H.q[q.id]});
    for(const a in AREAS)if(AREAS[a].akt>3)delete H.open[a];for(const q of K.slice(0,i+1))if(q.a&&q.a!=='camp')H.open[q.a]=Math.max(H.open[q.a]||0,(q.f||0)+1);if(o.a!=='camp')H.open[o.a]=Math.max(H.open[o.a]||0,o.f+1);
    for(const a in LAAS)if(H.boss[LAAS[a].k])H.open[a]=Math.max(H.open[a]||0,1);   // en fældet boss har også åbnet vejen videre
    if(o.foer)o.foer(H);tales=[];telling();calc();G.p=null;G.mode='load';if(LAND[o.a])ankom=o.ankom||'sten';go(o.a,o.f);G.p.hp=S.hp;G.p.mp=S.mp;hopGud();startMain();goal();marks();if(o.efter)o.efter(H);toast('Du spiller med en testhelt','Den bliver ikke gemt','#ffb84d')};
  const vindue=()=>{show('way');const c=D2.cls||H.cls,A=[...new Set(D2.start.map(o=>o.akt))].sort();
    $('way').innerHTML=`<div class="panel big">${head('Test: del 2')}<div class="dif" role="group" aria-label="Helt">${helte().map(k=>`<button data-d2cls="${k}" class="${k===c?'on':''}">${CLS[k].n}</button>`).join('')}</div><div class="areas"><p class="hint" style="grid-column:1/-1;margin:0">Fortsættelsen af historien, akt for akt. Figurerne er lånt, og stemmerne mangler endnu. Du spiller med en testhelt, og intet bliver gemt.</p>
    ${D2V().map(([k,v])=>`<div class="dif" role="group" aria-label="${v.n}" style="grid-column:1/-1;padding:0"><span style="flex:0 0 11em">${v.n}</span>${v.o.map((o,i)=>`<button data-d2valg="${k},${i}" class="${D2.valg[k]===i?'on':''}" aria-pressed="${D2.valg[k]===i}">${o[0]}</button>`).join('')}</div>`).join('')}
    ${A.map(a=>`<h3 style="grid-column:1/-1;margin:10px 0 0">Akt ${a}</h3><div class="rejs" style="grid-column:1/-1;padding:0">${D2.start.map((o,i)=>o.akt!==a?'':`<button data-d2start="${i}"><b>${o.n}</b><span>${o.s||''}</span></button>`).join('')}</div>`).join('')}
    <div class="row" style="grid-column:1/-1"><button class="btn alt" data-do="hopgud" aria-pressed="${!!hopUdoed}">Kan ikke dø</button>${iHop()?'<button class="btn alt" data-do="hopslut">Tilbage til min helt</button>':''}</div></div></div>`};
  const oD2=window.testOpt;window.testOpt=()=>'<button class="btn" data-do="d2">Test: del 2</button>'+(oD2?oD2():'');
  const uD2=window.uiHook;window.uiHook=(b,d)=>{const gem=f=>{const e=$('way').querySelector('.areas'),y=e?e.scrollTop:0;SFX.ui();f();vindue();$('way').querySelector('.areas').scrollTop=y;return true};
    if(d.do==='d2'){SFX.ui();vindue();return true}if(d.d2cls)return gem(()=>D2.cls=d.d2cls);if(d.d2valg)return gem(()=>{const[k,i]=d.d2valg.split(',');D2.valg[k]=+i});
    if(d.d2start){SFX.ui();del2Koer(D2.start[+d.d2start]);return true}return uD2?uD2(b,d):false}}
