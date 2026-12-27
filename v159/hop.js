/* DREADKNELL: MIDLERTIDIG testknap. Menu, Spil, "Test: hop til en verden". Lavet 26. december til afprøvning og skal væk igen.
   FJERNES SÅDAN: slet hop.js og tools/t-hop.js, linjen med hop.js i index.html og linjerne under "hop.js" i en.js. Intet andet i spillet kender filen.
   Man hopper med en prøvehelt (H.hop) på stedets niveau. Den rigtige helt ligger urørt i DB.heroes imens, og intet fra prøven gemmes. Den hedder Testhelt, så ingen tager den for sin egen (26. december lignede den en helt, der var rullet tilbage). Fundne vejsten og kort følger med fra hop til hop: ikke helten, kisten, udseendet eller andet i DB, kun indstillingerne. */
const HOPT={over:7,udstyr:{w:3,h:2,a:2,g:2,b:2,m:2,r:2,r2:2},lande:['mark','lund','skov','mose','slagge','oerken','kyst','vindeby','vidde','tinder'],sidst:['dyb']};
let hopKopi=null,hopUdoed=0,hopGrad=null;
const iHop=()=>!!(H&&H.hop);

/* ---------- Prøvehelten ---------- */
const hopNiv=(a,f)=>a==='camp'?0:Math.min(MEST.top,((AREAS[a].floors||[])[f]||{lv:12}).lv+1);
function hopHelt(a,f){const foer=iHop()?H:null;
  const id=hid(H),egen=DB.heroes[id]&&JSON.parse(JSON.stringify(DB.heroes[id])),lv=hopNiv(a,f),cls=H.cls;
  const brug=egen&&egen.lvl>=lv&&(a==='camp'||egen.lvl<=lv+HOPT.over);let h=brug?egen:newHero(cls);if(id!==cls)h.id=id;h.navn=tr('Testhelt');
  h.hop=1;h.grad=hopGrad||(egen&&egen.grad)||'blood';for(const k of['intro','rolig','laan'])delete h[k];h.story=1;H=h;
  if(!brug){
    h.lvl=Math.max(1,lv||(egen?egen.lvl:1));h.sp=h.lvl-1;h.ap=3*(h.lvl-1);h.pots=8;h.gold=500;fordel();
    // evnerne fordeles jævnt: først dem, man bruger, så resten
    const L=[...CLS[cls].sk].sort((x,y)=>!!y.use-!!x.use);for(let r=1;r<=RANK;r++)for(const s of L)if(h.sp>0&&h.lvl>=TIER[s.t]&&(h.sk[s.id]||0)<r){h.sk[s.id]=(h.sk[s.id]||0)+1;h.sp--}
    const U=L.filter(s=>s.use&&h.sk[s.id]).slice(0,3);h.slots=[0,1,2].map(i=>U[i]?U[i].id:null);for(const s of L)if(s.valg)h.mod[s.id]=0;
    if(h.lvl>2)for(const k in HOPT.udstyr)h.gear[k]=makeItem(h.lvl,{k:k==='r2'?'r':k,q:HOPT.udstyr[k]})}
  // historien er nået hertil, så målet på skærmen og portene passer til stedet
  if(a!=='camp'){const s=SIDELANDE.find(s=>s.id===a||s.sted===a),l=s?s.fra:landAf(a);let i=STORY.findIndex(q=>q.a===a&&q.f>=f);if(i<0)i=STORY.findIndex(q=>landAf(q.a)===l&&q.a!=='camp');
    for(const q of STORY.slice(0,Math.max(0,i))){h.q[q.id]={s:3,n:0};if(q.type==='boss'&&q.k)h.boss[q.k]=h.boss[q.k]||1}}
  for(const k in AREAS)if(AREAS[k].floors&&k!=='start')h.open[k]=Math.max(h.open[k]||0,AREAS[k].floors.length||1);
  if(foer){for(const k of['sted','set','fund','vk'])if(foer[k])h[k]={...h[k],...foer[k]};for(const k in foer)if(/^vid(_|$)/.test(k))h[k]=foer[k]}
  return h}
function hopTil(a,f=0){
  if(!iHop()){persist();const{heroes,opt,...rest}=DB;hopKopi=JSON.stringify(rest)}
  closeAll();hopHelt(a,f);tales=[];calc();G.p=null;G.mode='load';if(LAND[a])ankom='sten';go(a,f);G.p.hp=S.hp;G.p.mp=S.mp;hopGud();toast('Du spiller med en testhelt','Den bliver ikke gemt','#ffb84d')}
/* tilbage til den rigtige helt, præcis som den var */
function hopSlut(){if(!iHop())return;const c=hid(H),k0=H.cls,rest=JSON.parse(hopKopi||'{}');for(const k in DB)if(k!=='heroes'&&k!=='opt')delete DB[k];Object.assign(DB,rest);hopKopi=null;tales=[];H=DB.heroes[c]||newHero(k0);calc();G.p=null;G.mode='load'}
const hopGud=()=>{if(iHop())G.god=hopUdoed};
HOOK.push(t=>{if(t==='enter')hopGud()});
const goHop=go;go=function(a,f){const r=goHop(a,f);hopGud();return r};
const persistH=persist;persist=function(){if(!iHop())return persistH();const rest=JSON.parse(hopKopi||'{}');store.put(SAVED,JSON.stringify({...rest,heroes:DB.heroes,opt:DB.opt}))};
const titleH=title;title=function(){hopSlut();return titleH()};

/* ---------- Vinduet ---------- */
/* øverst alle landene, så man er af sted med to tryk, og derunder stederne under jorden, etage for etage */
function hopVindue(){show('way');const g=hopGrad||(H.grad&&GRAD[H.grad]?H.grad:'blood'),knap=(a,f,n)=>`<button data-hop="${a},${f}">${n}</button>`;
  const kort=a=>{const s=Object.keys(AREAS).filter(k=>AREAS[k].hjem===a&&!['hule','revne','kaempe','doedsport','dyb'].includes(k)&&AREAS[k].floors.length);
    return`<article class="${a}"><h3>${AREAS[a].n}</h3>${s.map(k=>`<p>${AREAS[k].n}</p><div class="fl">${AREAS[k].floors.map((F,i)=>knap(k,i,i+1+'. '+F.n)).join('')}</div>`).join('')}</article>`};
  $('way').innerHTML=`<div class="panel big">${head('Test: hop til en verden')}<div class="dif" role="group" aria-label="Sværhed">${Object.keys(GRAD).map(k=>`<button data-hopgrad="${k}" class="${k===g?'on':''}">${GRAD[k].n}</button>`).join('')}<button data-do="hopgud" class="${hopUdoed?'on':''}" aria-pressed="${!!hopUdoed}">Kan ikke dø</button>${iHop()?'<button data-do="hopslut">Tilbage til min helt</button>':''}</div><div class="areas"><p class="hint" style="grid-column:1/-1;margin:0">Du spiller med en testhelt på stedets niveau, og den bliver ikke gemt. Din egen helt venter uændret på forsiden.</p><div class="rejs" style="grid-column:1/-1;padding:0">${HOPT.lande.map(a=>knap(a,0,`<b>${AREAS[a].n}</b><span>Niveau ${AREAS[a].floors[0].lv}</span>`)).join('')}</div>${HOPT.lande.map(kort).join('')}<article class="dyb"><h3>Andre steder</h3><div class="fl">${knap('camp',0,AREAS.camp.n)}${HOPT.sidst.map(a=>knap(a,0,AREAS[a].n)).join('')}</div></article></div></div>`}
const optH=window.extraOpt;window.extraOpt=()=>`<button class="btn" data-do="hop">Test: hop til en verden</button>`+(optH?optH():'');
const uiH=window.uiHook;window.uiHook=(b,d)=>{
  if(d.hop){const[a,f]=d.hop.split(',');SFX.ui();hopTil(a,+f);return true}
  if(d.hopgrad){SFX.ui();hopGrad=d.hopgrad;if(iHop())H.grad=hopGrad;hopVindue();return true}
  if(d.do==='hop'){SFX.ui();hopVindue();return true}
  if(d.do==='hopgud'){SFX.ui();hopUdoed=hopUdoed?0:1;hopGud();hopVindue();return true}
  if(d.do==='hopslut'){closeAll();hopSlut();go('camp',0);return true}
  return uiH?uiH(b,d):false};
