/* DREADKNELL: henter i forvejen, så spillet ikke hakker, når man rejser og når en kamp begynder. Tallene står i FORUDR.
   1. Nær en port hentes det næste lands figurer, flader og musik i ro, én ting ad gangen. De ligger klar i telefonens hukommelse, men ikke på grafikkortet.
   2. Når man kommer til et nyt sted, er billedet mørkt et øjeblik, og spillet står stille. Så lægges alt på grafikkortet, og alt det nye tegnes én gang, også bossen, dem han kalder på, og effekterne.
   3. Det land, man forlod, slippes ud af grafikkortet. Filerne ligger der stadig, så det går hurtigt at komme tilbage.
   Kommer noget senere, fordi nettet er langsomt, lægges det op ét billede ad gangen (laeg). Hvor det hakker, måles med tools/hak.js. */
'use strict';
// naer: så tæt på en port (felter), før det næste land hentes. ro: sekunder på et nyt sted, før historiens næste sted hentes. figur og flade: så længe ventes der højst i mørket (ms). ind: så længe toner billedet frem (s). bid: så længe må der arbejdes pr. billede i mørket (ms). lejr: så længe ventes der højst på lejrens filer på startskærmen (ms)
const FORUDR={naer:17,hvert:.5,ro:12,figur:1500,flade:5000,ind:.35,bid:12,lejr:9000};
/* de slags fjender, et sted kan vise: dem, der hører til, bossen, og dem, han kan kalde på */
function forudFjender(a,f=0){if(!AREAS[a]||a==='camp'||a==='bane'||a==='revne'&&!(G&&G.area===a))return[];
  let F;const r=R;R=Math.random;try{F=floorOf(a,f)}catch(e){}finally{R=r}if(!F)return[];   // spillets eget tilfælde røres ikke
  const L=new Set(['skel',...(F.mix||[])]);if(F.boss)L.add(F.boss);if(F.vogter)L.add(F.vogter);for(const k of[...L]){const T=FOES[k];if(T&&T.boss){if(T.kalder)L.add(T.kalder);if(k==='moder'||k==='urulv')L.add(k==='moder'?'imp':'rimulv')}}
  return[...L].filter(k=>FOES[k])}
window.FORUD=(()=>{
  const nu=()=>performance.now(),sov=ms=>new Promise(ok=>setTimeout(ok,ms)),her=()=>window.GFX&&window.M3&&window.VERDEN3D&&GFX.inner;
  const slags=k=>M3.slags({k,T:FOES[k],look:FOES[k].look});
  let sort=0,foer='',vent=0,taet=0,hentet={},koe=Promise.resolve(),til='';

  /* ---------- 1. Hent det næste sted, mens man går ---------- */
  function land(a,f=0){const id=a+f;if(!her()||hentet[id]||!AREAS[a]||a==='hule'||a==='revne'||a==='kaempe')return;hentet[id]=1;
    const L=[...new Set(forudFjender(a,f).map(slags))],arb=[()=>VERDEN3D.hent(THEMES[AREAS[a].theme]),...L.map(k=>()=>M3.forvent(k)),()=>MUSIK.forvent(a)];
    if(LAND[a])arb.push(()=>TING.hent('port'));
    for(const j of arb)koe=koe.then(async()=>{while(sort)await sov(200);await j();await sov(120)}).catch(()=>{delete hentet[id]})}
  function kig(){const p=G.p;for(const q of G.gates||[])if(!q.skjult&&Math.hypot(q.x-p.x,q.y-p.y)<FORUDR.naer){if(q.til==='kaempe'){if(window.KAEMPE3D)KAEMPE3D.hent(q.kz)}else land(q.til)}
    if(G.t>vent){vent=1e9;const A=AREAS[G.area];if(A&&!G.land&&!G.safe&&A.floors&&A.floors[G.f+1])land(G.area,G.f+1);const q=typeof mainQ==='function'&&mainQ();if(q&&q.a&&q.a!==G.area)land(q.a,0)}}

  /* ---------- 2. Mørket mellem to steder ---------- */
  const laerred=()=>[GFX.inner.R.domElement,document.getElementById('view')];
  const vis=v=>{for(const c of laerred()){c.style.transition=v?`opacity ${FORUDR.ind}s`:'none';c.style.opacity=v?1:0}};
  /* læg et billede på grafikkortet nu, og ikke midt i det billede, hvor det først skal ses */
  const op=t=>{if(t&&t.image&&t.image.width)GFX.inner.R.initTexture(t)};
  /* et billede ad gangen, når spillet kører. I mørket er der ingen, der ser det, så dér går det hurtigt */
  async function laeg(L){for(const t of L){op(t);if(!sort)await sov(34)}}
  function begynd(){if(!her())return;const id=G.area+'/'+G.f;vent=G.t+FORUDR.ro;taet=0;if(id===foer&&G.area!=='bane'){return}foer=id;til=id;if(window.askedyb&&askedyb.haand&&!FORUD.altid)return;sort={t:nu(),trin:0};vis(0)}
  const klarNu=()=>{const v=nu()-sort.t,sted=VERDEN3D.klar(G.theme),fig=!M3.venter&&TING.klarTil(G)&&!M3.vaabenVenter([...G.foes,...G.allies||[],...G.npcs||[]])&&(G.area!=='kaempe'||!window.KAEMPE3D||KAEMPE3D.klar(kaempeNu.k));return(sted||v>FORUDR.flade)&&(fig||v>FORUDR.figur)};
  /* ét skridt pr. billede. Svaret er 1, så længe det er mørkt */
  function trin(){try{return skridt()}catch(e){console.error('forud',e);slut();return 0}}   // går noget galt, skal billedet altid komme igen
  function skridt(){if(!sort)return 0;if(G.mode!=='play'&&G.mode!=='pause'){slut();return 0}
    if(til!==G.area+'/'+G.f){til=foer=G.area+'/'+G.f;sort={t:nu(),trin:0}}
    if(sort.trin===0){GFX.frame(G,0,{dry:1});slip();sort.trin=1;return 1}   // banen bygges
    if(sort.trin===1){if(!klarNu())return 1;sort.L=[...VERDEN3D.billeder(G.theme),...TING.billeder(),...M3.billeder(),...IKON.billeder(GFX.inner)];sort.trin=2}
    if(sort.trin===2){const t=nu();while(sort.L.length&&nu()-t<FORUDR.bid)op(sort.L.pop());if(sort.L.length)return 1;sort.trin=3;return 1}
    if(sort.trin===3){GFX.frame(G,0,{varm:proever()});sort.trin=4;return 1}
    if(sort.trin===4){GFX.frame(G,0,{});if(G.mode==='play')hud();sort.trin=5;return 1}   // prøverne er væk igen, og portræt og knapper er tegnet
    slut();return 0}
  function slut(){sort=0;vis(1)}
  /* én af hver slags fjende, som de ser ud her */
  function proever(){const S=new Map(),paa=e=>{const k=M3.slags(e)+(e.look||'');if(!S.has(k))S.set(k,e)};for(const e of[...G.foes,...G.allies||[],...G.npcs||[]])paa(e);
    for(const k of forudFjender(G.area,G.f)){const T=FOES[k];paa({k,T,look:T.look,sc:T.sc,seed:1,a:0,walk:0,mv:0,hurt:0,hp:1,max:1,n:0})}return[...S.values()]}

  /* ---------- 3. Slip det, der ikke bruges ---------- */
  function slip(){VERDEN3D.slip(G.theme);TING.slip(G);const c=H&&H.cls;HELT3D.slip(k=>k===c||M3.bruger(k))}

  HOOK.push((t,d)=>{if(t==='enter'){begynd();if(her()&&G.F&&G.boss)MUSIK.forvent(G.area,G.boss.k)}else if(t==='tick'&&her()&&!sort&&(taet-=d)<0){taet=FORUDR.hvert;if(G.mode==='play'&&G.p)kig()}});
  /* ---------- 4. Lejren, mens man ser på startskærmen (skue.js) ---------- */
  /* når helten står der, hentes lejrens ting, og billederne lægges på grafikkortet ét ad gangen, efterhånden som de kommer. Så bygges lejren, dens overflader oversættes, og portrætter og knapper tegnes.
     Trykker man Fortsæt midt i det, springes resten over, og mørket mellem to steder tager det, der mangler */
  let varmet=0;const paaForsiden=()=>G.mode==='title'&&!sort;
  const smaat=()=>[()=>portrait(H.cls),()=>IKON.bil('potion'),()=>KNAP.maleri('rul'),()=>KNAP.maleri('laas'),()=>KNAP.maleri('ult_'+H.cls),()=>KNAP.maleri('vaern_'+H.cls),()=>KNAP.slag(0),...(H.slots||[]).map(id=>()=>id&&KNAP.maleri(SK(id)))];
  async function lejr(){if(varmet||!her()||window.askedyb&&askedyb.haand)return;varmet=1;try{const lagt=new Set,t0=nu();TING.brug(TING.omraade(G));
    for(;;){if(!paaForsiden())return;const t=[...VERDEN3D.billeder(G.theme),GFX.inner.U.uIld.value,...TING.billederTil(G),...M3.billeder()].find(t=>t&&t.image&&t.image.width&&!lagt.has(t));if(t){lagt.add(t);op(t);await sov(20);continue}
      if(nu()-t0>FORUDR.lejr||VERDEN3D.klar(G.theme)&&TING.klarTil(G)&&!M3.venter)break;await sov(80)}
    GFX.frame(G,0,{dry:1});await sov(120);if(!paaForsiden())return;
    GFX.frame(G,0,{dry:1,varm:proever(),oversaet:1});varmet=2;
    for(const f of smaat()){await sov(40);if(!paaForsiden())return;f()}varmet=3}
    catch(e){console.warn('forud lejr',e.message)}}
  return{land,laeg,lejr,get varmet(){return varmet},trin,altid:0,get sort(){return!!sort},ekstra:()=>G.area==='camp'?['ulv']:forudFjender(G.area,G.f).map(slags)}
})();
