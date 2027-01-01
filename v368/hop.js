/* DREADKNELL: testknapperne. De er kun med i testudgaven og ligger bag en kode: hold fingeren på udgavens nummer nederst på forsiden i fem sekunder, og tast koden (HOPLAAS nederst i filen). Så står de under Menu, Spil, "Test: alle testknapper".
   APP STORE: spillet må ikke have skjulte funktioner dér. `python3 tools/app.py vN MAPPE --butik` bygger udgaven helt uden denne fil og dens tekster. Intet andet i spillet kender filen, så alt om test, også indgangen og koden, skal blive ved med at ligge her.
   Man hopper med en prøvehelt (H.hop) på stedets niveau. Den rigtige helt ligger urørt i DB.heroes imens, og intet fra prøven gemmes. Den hedder Testhelt, så ingen tager den for sin egen (26. december lignede den en helt, der var rullet tilbage). Fundne vejsten og kort følger med fra hop til hop: ikke helten, kisten, udseendet eller andet i DB, kun indstillingerne. */
const HOPT={over:7,udstyr:{w:3,h:2,a:2,g:2,b:2,m:2,r:2,r2:2},lande:['mark','lund','skov','mose','slagge','oerken','kyst','vindeby','vidde','tinder'],sidst:['dyb']};
let hopKopi=null,hopUdoed=0,hopGrad=null;
const iHop=()=>!!(H&&H.hop);

/* ---------- Prøvehelten ---------- */
const hopNiv=(a,f)=>a==='camp'?0:Math.min(MEST.top,((AREAS[a].floors||[])[f]||{lv:12}).lv+1);
function hopHelt(a,f){const foer=iHop()?H:null;if(foer&&H.hopLv){if(hopGrad)H.grad=hopGrad;return H}   // testhelten fra niveauknappen (nederst) beholder sit niveau
  const id=hid(H),egen=DB.heroes[id]&&JSON.parse(JSON.stringify(DB.heroes[id])),lv=hopNiv(a,f),cls=H.cls;
  const brug=egen&&egen.lvl>=lv&&(a==='camp'||egen.lvl<=lv+HOPT.over);let h=brug?egen:newHero(cls);if(id!==cls)h.id=id;h.navn=tr('Testhelt');
  h.hop=1;h.grad=hopGrad||(egen&&egen.grad)||'blood';for(const k of['intro','rolig','laan'])delete h[k];h.story=1;H=h;
  if(!brug){
    h.lvl=Math.max(1,lv||(egen?egen.lvl:1));h.sp=h.lvl-1;h.ap=3*(h.lvl-1);h.pots=8;h.gold=500;fordel();
    // evnerne fordeles jævnt: først dem, man bruger, så resten
    const L=CLS[cls].sk.filter(s=>!s.vej).sort((x,y)=>!!y.use-!!x.use);for(let r=1;r<=RANK;r++)for(const s of L)if(h.sp>0&&h.lvl>=TIER[s.t]&&(h.sk[s.id]||0)<r){h.sk[s.id]=(h.sk[s.id]||0)+1;h.sp--}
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
  closeAll();hopHelt(a,f);tales=[];telling();calc();G.p=null;G.mode='load';if(LAND[a])ankom='sten';go(a,f);G.p.hp=S.hp;G.p.mp=S.mp;hopGud();toast('Du spiller med en testhelt','Den bliver ikke gemt','#ffb84d')}
/* tilbage til den rigtige helt, præcis som den var */
function hopSlut(){if(!iHop())return;const c=hid(H),k0=H.cls,rest=JSON.parse(hopKopi||'{}');for(const k in DB)if(k!=='heroes'&&k!=='opt')delete DB[k];Object.assign(DB,rest);hopKopi=null;tales=[];H=DB.heroes[c]||newHero(k0);calc();G.p=null;G.mode='load'}
const hopGud=()=>{if(iHop())G.god=hopUdoed};
HOOK.push(t=>{if(t==='enter')hopGud()});
const goHop=go;go=function(a,f){const r=goHop(a,f);hopGud();return r};
const persistH=persist;persist=function(){if(OPTAG.til)return;if(!iHop())return persistH();const rest=JSON.parse(hopKopi||'{}');store.put(SAVED,JSON.stringify({...rest,heroes:DB.heroes,opt:DB.opt}))};
const titleH=title;title=function(){hopSlut();hopFaneVaek();return titleH()};

/* ---------- Vinduet ---------- */
/* øverst alle landene, så man er af sted med to tryk, og derunder stederne under jorden, etage for etage */
function hopVindue(){show('way');const g=hopGrad||(H.grad&&GRAD[H.grad]?H.grad:'blood'),knap=(a,f,n)=>`<button data-hop="${a},${f}">${n}</button>`;
  const kort=a=>{const s=Object.keys(AREAS).filter(k=>AREAS[k].hjem===a&&!['hule','revne','kaempe','doedsport','dyb','spoegskib'].includes(k)&&AREAS[k].floors.length);
    return`<article class="${a}"><h3>${AREAS[a].n}</h3>${s.map(k=>`<p>${AREAS[k].n}</p><div class="fl">${AREAS[k].floors.map((F,i)=>knap(k,i,i+1+'. '+F.n)).join('')}</div>`).join('')}</article>`};
  $('way').innerHTML=`<div class="panel big">${head('Test: hop til en verden')}<div class="dif" role="group" aria-label="Sværhed">${Object.keys(GRAD).map(k=>`<button data-hopgrad="${k}" class="${k===g?'on':''}">${GRAD[k].n}</button>`).join('')}<button data-do="hopgud" class="${hopUdoed?'on':''}" aria-pressed="${!!hopUdoed}">Kan ikke dø</button>${iHop()?'<button data-do="hopslut">Tilbage til min helt</button>':''}</div><div class="areas"><p class="hint" style="grid-column:1/-1;margin:0">Du spiller med en testhelt på stedets niveau, og den bliver ikke gemt. Din egen helt venter uændret på forsiden.</p><div class="rejs" style="grid-column:1/-1;padding:0">${HOPT.lande.map(a=>knap(a,0,`<b>${AREAS[a].n}</b><span>Niveau ${AREAS[a].floors[0].lv}</span>`)).join('')}</div>${HOPT.lande.map(kort).join('')}<article class="dyb"><h3>Andre steder</h3><div class="fl">${knap('camp',0,AREAS.camp.n)}${HOPT.sidst.map(a=>knap(a,0,AREAS[a].n)).join('')}</div></article></div></div>`}
/* alle testknapperne ligger på deres egen side, som man kommer til fra bunden af Spil. De er kun fremme, når koden er tastet (nederst i filen) */
window.testKnap=()=>hopLaast()||typeof indst!=='undefined'&&indst?'':'<button class="btn alt" data-fane="test">Test: alle testknapper</button>';
const optH=window.testOpt;window.testOpt=()=>`<button class="btn" data-do="hop">Test: hop til en verden</button>`+(optH?optH():'');
const uiH=window.uiHook;window.uiHook=(b,d)=>{
  if(d.hop){const[a,f]=d.hop.split(',');SFX.ui();hopTil(a,+f);return true}
  if(d.hopgrad){SFX.ui();hopGrad=d.hopgrad;if(iHop())H.grad=hopGrad;hopVindue();return true}
  if(d.do==='hop'){SFX.ui();hopVindue();return true}
  if(d.do==='hopgud'){SFX.ui();hopUdoed=hopUdoed?0:1;hopGud();hopVindue();return true}
  if(d.do==='hopslut'){closeAll();hopSlut();go('camp',0);return true}
  return uiH?uiH(b,d):false};

/* ---------- Test: spring til et niveau ----------
   Lavet 27. december, så niveau 30 til 40 kan prøves (veje.js). Det er den samme prøvehelt som ovenfor, så den rigtige helt røres ikke, og intet gemmes. */
const HOPLV={niveau:[30,32,34,36,38,40],dif:1};
let hopCls=null;
function hopLevel(cls,lv,oev=0){if(!iHop()){persist();const{heroes,opt,...rest}=DB;hopKopi=JSON.stringify(rest)}
  const id=hid(H),foer=iHop()&&H.hopLv&&H.cls===cls?H:null;closeAll();
  // en ny prøvehelt af den klasse på det niveau. Går man videre fra en, man lige har prøvet, følger vejen og valgene med
  const h=newHero(cls);h.id=id;h.navn=tr('Testhelt');h.hop=1;h.hopLv=lv;h.hopOev=oev;h.grad=hopGrad||(H.grad&&GRAD[H.grad]?H.grad:'blood');h.story=1;H=h;h.lvl=lv;h.sp=lv-1+6;h.ap=3*(lv-1);h.pots=12;h.gold=50000;h.dif=HOPLV.dif;h.tier=2;fordel();
  const L=CLS[cls].sk.filter(s=>!s.vej).sort((x,y)=>!!y.use-!!x.use);for(let r=1;r<=RANK;r++)for(const s of L)if(h.sp>0&&(h.sk[s.id]||0)<r){h.sk[s.id]=(h.sk[s.id]||0)+1;h.sp--}
  h.slots=L.filter(s=>s.use).slice(0,3).map(s=>s.id);for(const s of L)if(s.valg)h.mod[s.id]=0;
  if(foer){h.mod={...h.mod,...foer.mod};h.slots=[...foer.slots];h.vej=foer.vej;h.vejU=foer.vejU;h.beg=[...foer.beg||[]];h.vejLagt=foer.vejLagt;h.vejUlt=foer.vejUlt;h.vejFor=foer.vejFor;h.vejNy=[...foer.vejNy||[]];if(lv<VEJT.evne)h.slots=h.slots.map(s=>CLS[cls].sk.some(q=>q.id===s&&q.vej)?null:s)}
  for(const q of STORY)h.q[q.id]={s:3,n:0};for(const k in AREAS)if(AREAS[k].floors&&k!=='start')h.open[k]=AREAS[k].floors.length||1;for(const k of HOPT.lande)h.sted[k]=1;for(const k of['boss','demon','stemme','ysra'])if(FOES[k])h.boss[k]=1;h.film=Object.fromEntries(Object.keys(FOES).map(k=>[k,1]));
  calc();const lvT=Math.max(30,lv-1);for(const k in HOPT.udstyr)h.gear[k]=makeItem(lvT,{k:k==='r2'?'r':k,q:HOPT.udstyr[k]});
  tales=[];calc();vejGiv();calc();vejKoe=[];H.ult=100;G.p=null;G.mode='load';go(oev?'mark':'camp',0);G.p.hp=S.hp;G.p.mp=S.mp;hopGud();if(oev)hopOev();toast('Testhelt på niveau '+lv,'Din egen helt venter uændret','#ffb84d');
  // er vejen ikke valgt endnu, står man lige foran valget. Ellers siger linjen, hvad der er nyt på niveauet, som når man selv når det
  if(vejeFor().length&&!H.vej){selSk='v30';menu('tree')}else if(VEJT.begge.includes(lv)){selSk='v'+VEJT.begge[0];menu('tree')}else if(lv===VEJT.evne)vejIgenNy(['ev']);else if(lv===VEJT.ult)vejIgenNy(['ult']);else if(vejKort('niv'))vejMeld('niv')}
/* I lejren kan man ikke slå, så niveauknappen stiller testhelten i Gravmarken med en flok, der står stille, til man slår. Den kan ikke dø, den ultimative lader sig selv op på otte sekunder, og er flokken væk, kommer der en ny */
if(window.kortVis){const kortVisH=kortVis;kortVis=o=>kortVisH(H&&H.hop&&H.hopOev&&G.area==='mark'?null:o)}   // stedets navn viger for kortet med det nye
const HOPO={liv:9,lad:12.5,ny:2.5};let hopOevT=0;
function hopOev(){G.god=1;hopOevT=0;G.foes=G.foes.filter(e=>dist(e,G.p)>16);HOPN.antal=6;hopFlok('skel');HOPN.antal=4;for(const e of G.foes)if(e.hopSe){e.max*=HOPO.liv;e.hp=e.max;e.oev=1}}
HOOK.push((t,d)=>{if(t!=='tick'||!H||!H.hop||!H.hopOev||G.area!=='mark'||G.mode!=='play'||!G.p)return;const p=G.p;if(!(p.ulT>0||p.vejU>0||p.form))H.ult=Math.min(100,(H.ult||0)+d*HOPO.lad);if(G.foes.some(e=>e.oev&&e.hp>0&&dist(e,p)<20))hopOevT=0;else if((hopOevT+=d)>HOPO.ny)hopOev()});
/* hvad niveauet giver, med navnet på det nye, når testhelten har valgt sin vej */
const hopHvad=(c,l)=>{const v=iHop()&&H.hopLv&&H.cls===c&&vejAf();return l===30?'Vælg din vej':l===32?v?'Ny evne: '+v.ev.n:'Ny evne':l===34?'Begge former':l===36?v?'Ny ultimativ: '+v.ult.n:'Ny ultimativ':l===38?'Begge former igen':'Mesterpoint'};
function hopLvVindue(){show('way');const c=hopCls||(iHop()&&H.cls)||'witch';hopCls=c;
  $('way').innerHTML=`<div class="panel big">${head('Test: spring til et niveau')}<div class="dif" role="group" aria-label="Helt">${Object.keys(CLS).map(k=>`<button data-hopcls="${k}" class="${k===c?'on':''}">${CLS[k].n}</button>`).join('')}</div><div class="areas"><p class="hint" style="grid-column:1/-1;margin:0">Du spiller med en testhelt, og intet bliver gemt. Din egen helt venter uændret. Du lander ved en flok, der står stille, til du slår, og testhelten husker sin vej.</p><div class="rejs" style="grid-column:1/-1;padding:0">${HOPLV.niveau.map(l=>`<button data-hoplv="${l}" class="${iHop()&&H.hopLv===l&&H.cls===c?'on':''}"><b>Niveau ${l}</b><span>${hopHvad(c,l)}</span></button>`).join('')}</div>${iHop()?'<div class="row" style="grid-column:1/-1"><button class="btn alt" data-do="hopslut">Tilbage til min helt</button></div>':''}</div></div>`}
const optHL=window.testOpt;window.testOpt=()=>`<button class="btn" data-do="hoplv">Test: spring til et niveau</button>`+(optHL?optHL():'');
const uiHL=window.uiHook;window.uiHook=(b,d)=>{
  if(d.do==='hoplv'){SFX.ui();hopLvVindue();return true}
  if(d.hopcls){SFX.ui();hopCls=d.hopcls;hopLvVindue();return true}
  if(d.hoplv){SFX.ui();hopLevel(hopCls||'witch',+d.hoplv,1);return true}
  return uiHL?uiHL(b,d):false};

/* ---------- Test: ting til terningen ----------
   Lavet 27. december, så alle opskrifter i den sorte terning (terning.js) kan prøves med det samme. Det er prøvehelten på niveau 30 igen, stillet ved terningen med de rigtige ting til hver opskrift i tasken.
   Trykker man igen, bliver tasken fyldt op på ny, og det, prøvehelten har fundet ud af, huskes. Den rigtige helt røres ikke, og intet gemmes. */
function hopTernTing(){const lv=H.lvl,sten=(g,t=0)=>({k:'gem',ic:'gem',g,t,q:1,lv}),rune=g=>({k:'gem',ic:'tomb',g,t:0,q:2,lv:1}),I=(k,q,l=lv)=>makeItem(l,{k,q}),
  U=UNI.filter(u=>!u.from&&u.lv<=lv-6&&fits(u)&&u.k!=='w'),navn=[...new Set(U.map(u=>u.n))],N=(n,l=lv)=>makeItem(l,{q:4,uni:navn[n]}),set=mineSaet()[0],del=Object.keys(SETS[set].p)[0],S3=()=>makeItem(lv,{q:3,set,k:del}),R_=Object.keys(RUNER),G_=Object.keys(GEMS);
  return[...['h','h','h'].map(k=>I(k,1)),...['w','a','g','b','m'].map(k=>I(k,1)),...[...HEL].map(k=>I(k,2)),S3(),S3(),I('r',2),N(0,lv-6),I('m',1),I('m',2),S3(),N(1),N(2),N(2),N(3),N(4),N(5),
    ...G_.map(g=>sten(g)),rune(R_[0]),rune(R_[0]),rune(R_[1]),sten(G_[0],1)]}
function hopTern(){const cls=H.cls,tern=iHop()?H.tern:null;hopLevel(cls,30);if(tern)H.tern=tern;H.hemm.kort=[];H.bag=hopTernTing();calc();
  const q=luft(...TERNR.sted);let b=null,m=99;for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++){const x=(q.x+i|0)+.5,y=(q.y+j|0)+.5,d=Math.hypot(x-q.x,y-q.y-1);if(G.g[(y|0)*N+(x|0)]===1&&d<m){m=d;b={x,y}}}
  if(b){G.p.x=b.x;G.p.y=b.y}toast('Ting til terningen','Du spiller med en testhelt','#ffb84d')}
const optHT=window.testOpt;window.testOpt=()=>`<button class="btn" data-do="hoptern">Test: ting til terningen</button>`+(optHT?optHT():'');
const uiHT=window.uiHook;window.uiHook=(b,d)=>{if(d.do==='hoptern'){SFX.ui();hopTern();return true}return uiHT?uiHT(b,d):false};

/* ---------- Test: se de nye monstre ----------
   Lavet 27. december. Fører prøvehelten hen til de figurer, der skal ses efter, med en lille flok lige ved siden af. En ny figur er en linje mere i HOPM: [fjende, land]. 
   En kæmpe står på sin egen afsats, og en ven fra lejren (PPL) venter på sin plads dér. */
const HOPM=[['d_ulrik','mark'],['d_fader','lund'],['d_kok','mose'],['d_haengt','skov'],['d_sol','oerken'],['d_hammer','slagge'],['d_soester','kyst'],['d_vagt','vindeby'],['d_is','vidde'],['d_tone','tinder'],
  ['rodskytte','lund'],['solpraest','oerken'],['klippeulv','tinder'],['toneprast','tinder'],['lygtemand','mose'],['muddergolem','mose'],['byskygge','vindeby'],['sodkryb','vindeby'],['lejren2','camp'],
  ['loevkryb','lund'],['skovaand','lund'],['barktrold','lund'],['mosefolk','mose'],['mosekrabbe','mose'],['mumie','oerken'],['skarab','oerken'],['sandgolem','oerken'],
  ['byboer','vindeby'],['byvagt','vindeby'],['klokkesvend','vindeby'],['krystalkryb','tinder'],['krystalgolem','tinder'],['kolos','mark'],['rod','skov'],['slagge','slagge'],['odd','camp'],['sigrid','camp'],['lejren','camp']],HOPNAVN={lejren2:'Thyra, Esben, Frej og Gerda',lejren:'Vaks, Samira, Vips og Lærke'},HOPN={antal:4,fra:4,til:6.5};
/* pladserne: åbent gulv i en kreds om helten, som han kan gå lige hen til, og ikke oven i hinanden */
function hopFlok(k){const p=G.p,L=[];for(let r=HOPN.fra;r<=HOPN.til;r+=.5)for(let i=0;i<20;i++){const q={x:p.x+Math.cos(i/20*TAU)*r,y:p.y+Math.sin(i/20*TAU)*r};if(L.length<(FOES[k].boss?1:HOPN.antal)&&fri4(q.x,q.y)&&walkable(p,q)&&L.every(o=>dist(o,q)>1.3))L.push(q)}
  for(const q of L){const e=foe(k,q.x,q.y);if(e)e.passive=e.hopSe=1}return L.length}
/* flokken står stille med livsbjælke over hovedet, til helten slår eller går helt hen til en af dem, så man kan nå at se på dem */
HOOK.push(t=>{if(t!=='tick'||!H||!H.hop||!G.p)return;const F=G.foes.filter(e=>e.hopSe&&e.hp>0);if(!F.length)return;const v=F.some(e=>e.hp<e.max||dist(e,G.p)<1.6);for(const e of F){e.seenT=G.t;if(v){e.passive=e.hopSe=0;e.awake=true}}});
function hopMonster(k,a){hopUdoed=1;hopTil(a,0);
  if(KAEMPER[k]){aabnKaempe(k,a);G.p=null;G.mode='load';go('kaempe',0);toast(FOES[k].n+' venter på dig','Hænderne og brystet kan slås i stykker','#ffb84d');return}
  if(k==='lejren'||k==='lejren2'){G.p=null;G.mode='load';go('camp',0);const v=(id,look,n,tint,o)=>({id,k:'npc',look,n,tint,a:.8,T:{r:.4},seed:3,walk:0,mv:0,lk:{wr:null,wl:null},wind:0,hurt:0,fast:1,rund:false,...o}),p=G.p,L=[];
    for(const q of k==='lejren2'?[v('sv','falk','Thyra',null,{sid:'thyra'}),v('landsby','cult','Esben'),v('landsby','knight','Frej'),v('landsby','witch','Gerda')]:[v('landsby','witch','Samira',[.3,.4,.2,.8]),v('landsby','cult','Vips',BOERN[0].tint,{sc:.66}),v('landsby','witch','Lærke',BOERN[1].tint,{sc:.66}),v('dyr','ulv','Vaks',null,{sc:.6,hund:1,baand:1,foelger:1})]){let b=null,m=99;for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++){const c={x:(p.x|0)+i+.5,y:(p.y|0)+j+.5},d=dist(c,p);if(d>1.5&&d<m&&fri4(c.x,c.y)&&walkable(p,c)&&L.every(o=>dist(o,c)>1.2)&&G.npcs.every(o=>dist(o,c)>1)){m=d;b=c}}if(b)L.push(Object.assign(q,b))}
    G.npcs=G.npcs.filter(n=>!n.hund);G.npcs.push(...L);if(window.M3&&M3.ogsaa)M3.ogsaa(L.map(M3.slags));toast(HOPNAVN[k]+' står lige ved siden af dig','','#ffb84d');return}
  if(FOLK[k]){H.folk={...H.folk,[k]:Math.max(1,folk(k))};G.p=null;G.mode='load';go('camp',0);const n=G.npcs.find(n=>n.id===k);let b=null,m=9;for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++){const q={x:(n.x+i|0)+.5,y:(n.y+j|0)+.5},d=dist(q,n);if(fri4(q.x,q.y)&&d>1.4&&d<m){m=d;b=q}}if(b)Object.assign(G.p,b);toast(PPL[k].n+' står lige ved siden af dig','','#ffb84d');return}
  hopFlok(k);toast(FOES[k].n+' står lige ved siden af dig','De står stille, til du slår','#ffb84d')}
function hopMVindue(){show('way');$('way').innerHTML=`<div class="panel big">${head('Test: se de nye monstre')}<div class="areas"><p class="hint" style="grid-column:1/-1;margin:0">Du spiller med en testhelt, der ikke kan dø, og intet bliver gemt. Din egen helt venter uændret.</p><div class="rejs" style="grid-column:1/-1;padding:0">${HOPM.map(([k,a])=>`<button data-hopm="${k},${a}"><b>${HOPNAVN[k]||(FOES[k]||PPL[k]).n}</b><span>${AREAS[a].n}</span></button>`).join('')}</div>${iHop()?'<div class="row" style="grid-column:1/-1"><button class="btn alt" data-do="hopslut">Tilbage til min helt</button></div>':''}</div></div>`}
const optHM=window.testOpt;window.testOpt=()=>`<button class="btn" data-do="hopm">Test: se de nye monstre</button>`+(optHM?optHM():'');
const uiHM=window.uiHook;window.uiHook=(b,d)=>{
  if(d.do==='hopm'){SFX.ui();hopMVindue();return true}
  if(d.hopm){const[k,a]=d.hopm.split(',');SFX.ui();hopMonster(k,a);return true}
  return uiHM?uiHM(b,d):false};

/* ---------- Test: se slutningen ----------
   Lavet 27. december. Slutfilmen (film.js) med en prøvehelt, der har klaret historien, så man kan se, hvad de forskellige valg gør. Tre færdige udgaver øverst og hvert valg for sig nedenunder.
   Når filmen er slut eller sprunget over, kommer vinduet igen, så man kan se en udgave mere. Den rigtige helt røres ikke, og intet gemmes. */
/* tallet er svaret: 1 eller 2, og 0 er et valg, man gik forbi. De store valg i historien kan ikke gås forbi */
const HOPSL={mild:['Mild slutning','Du hjalp alle, du mødte',{m4:1,roever:1,eg:1,ovn:1,m8:1,m9:1,h6:1,faerge:1,saks:1,billede:1,fanger:1,i6:1}],
  haard:['Hård slutning','Du tog alt for dig selv',{m4:2,roever:2,eg:2,ovn:2,m8:2,m9:2,h6:2,faerge:2,saks:2,billede:2,fanger:2,i6:2}],
  blandet:['Blandet slutning','Lidt af hvert, og noget gik du forbi',{m4:1,roever:2,eg:0,ovn:1,m8:1,m9:2,h6:2,faerge:2,saks:0,billede:2,fanger:2,i6:2}]};
let hopSV={...HOPSL.mild[2]},hopSk=0;
const hopSNavn=k=>{const q=STORY.find(q=>q.id===k&&q.valg);return q?[q.valg.n,q.valg.o.map(o=>o[0])]:[VALG[k].n,VALG[k].o.map(o=>o.n)]};
const hopValg=V=>{H.ch={};H.valg={};for(const k in V){const q=STORY.find(q=>q.id===k&&q.valg);if(q)H.ch[k]=q.valg.o[(V[k]||1)-1][1];else if(V[k])H.valg[k]=[V[k],1]}H.end=H.ch.m9};
function hopSlutfilm(V){hopLevel(H.cls,30);closeAll();tales=[];H.time=5e4;H.kills=6200;hopValg(V);H.boss={...H.boss,lytter:1};calc();filmEpilog();hopSk=1}
function hopSVindue(){show('way');const ens=V=>Object.keys(V).every(k=>V[k]===hopSV[k]);
  $('way').innerHTML=`<div class="panel big">${head('Test: se slutningen')}<div class="areas"><p class="hint" style="grid-column:1/-1;margin:0">Tryk på en udgave for at se den. Du ser den med en testhelt, og intet bliver gemt. Din egen helt venter uændret.</p><div class="rejs" style="grid-column:1/-1;padding:0">${Object.keys(HOPSL).map(k=>`<button data-hopsl="${k}" class="${ens(HOPSL[k][2])?'on':''}"><b>${HOPSL[k][0]}</b><span>${HOPSL[k][1]}</span></button>`).join('')}</div>
  <div class="row" style="grid-column:1/-1;align-items:center"><p class="hint" style="flex:1;margin:0">Eller vælg selv svarene herunder.</p><button class="btn" data-do="hopslse">Se slutningen med mine valg</button></div>
  ${Object.keys(hopSV).map(k=>{const[n,o]=hopSNavn(k),L=[[1,o[0]],[2,o[1]],...(VALG[k]?[[0,'Gik forbi']]:[])];return`<div class="dif" role="group" aria-label="${n}" style="grid-column:1/-1;padding:0"><span style="flex:0 0 11em">${n}</span>${L.map(([i,t])=>`<button data-hopsv="${k},${i}" class="${hopSV[k]===i?'on':''}" aria-pressed="${hopSV[k]===i}">${t}</button>`).join('')}</div>`}).join('')}
  ${iHop()?'<div class="row" style="grid-column:1/-1"><button class="btn alt" data-do="hopslut">Tilbage til min helt</button></div>':''}</div></div>`}
HOOK.push(t=>{if(t!=='tick'||!hopSk||FILM)return;hopSk=0;if(iHop()&&G.area==='camp'&&G.mode==='play')hopSVindue()});
const optHS=window.testOpt;window.testOpt=()=>`<button class="btn" data-do="hopsl">Test: se slutningen</button>`+(optHS?optHS():'');
const uiHS=window.uiHook;window.uiHook=(b,d)=>{
  if(d.do==='hopsl'){SFX.ui();hopSVindue();return true}
  if(d.do==='hopslse'){SFX.ui();hopSlutfilm(hopSV);return true}
  if(d.hopsl){SFX.ui();hopSV={...HOPSL[d.hopsl][2]};hopSlutfilm(hopSV);return true}
  if(d.hopsv){const[k,i]=d.hopsv.split(','),y=$('way').querySelector('.areas').scrollTop;SFX.ui();hopSV[k]=+i;hopSVindue();$('way').querySelector('.areas').scrollTop=y;return true}
  return uiHS?uiHS(b,d):false};

/* ---------- Test: verden, der husker dig ----------
   Lavet 27. december til husker.js og husker_lande.js. Et vindue med alle lande: mød personen, se hver af de to følger, og se landet, efter at dets herre er faldet. Den rigtige helt røres ikke, og intet gemmes. */
const hopHuskId=a=>a==='mark'?'frafald':HPERS[a].id,hopHuskNavn=a=>{const V=VALG[hopHuskId(a)];return V.ppl?PPL[V.ppl].n:HPERS[a].navn};
/* trin: 0 før valget, 1 og 2 følgen af den første og den anden cirkel, 3 landet uden sin herre */
function hopHusk(a,trin){const D=HPERS[a],id=hopHuskId(a);hopTil('kloster',AREAS.kloster.floors.length-1);const h=H,herre=HLAND[a]&&HLAND[a].boss,lv=AREAS[a].floors[0].lv;
  if(!h.hopLv&&h.lvl<lv){h.lvl=lv+1;for(const k in HOPT.udstyr)h.gear[k]=makeItem(h.lvl,{k:k==='r2'?'r':k,q:HOPT.udstyr[k]})}
  h.valg={roever:[2,1],eg:[1,1],ovn:[1,1],faerge:[1,1],saks:[1,1]};h.husk={dag:1};h.boss={...h.boss};h.q={...h.q,n1:{s:3,n:0}};for(const l of LANDE)h.open[l]=1;if(trin===1||trin===2)h.valg[id]=[trin,0];
  if(herre){if(trin===3)h.boss[herre]=1;else delete h.boss[herre]}
  tales=[];telling();calc();G.p=null;G.mode='load';ankom='sten';const om=D&&D.andetSted&&trin&&trin<3?D.andetSted:[a,0];go(...om);G.p.hp=S.hp;G.p.mp=S.mp;hopGud();
  const m=trin===3?(G.huse||[])[0]||G.npcs.find(n=>n.vejg):trin?G.foes.find(e=>e.gammel&&e.gammel.sag===id)||G.npcs.find(n=>n.hp_)||null:a==='mark'?G.foes.find(e=>e.frafald):D.hen?D.hen():[G.valgsted,G.valgGemt].find(q=>q&&q.id===id);
  let b=null,d0=99;if(m)for(let y=-7;y<=7;y++)for(let x=-7;x<=7;x++){const q={x:(m.x|0)+x+.5,y:(m.y|0)+y+.5},d=Math.abs(dist(q,m)-4.5)+(q.x+q.y<m.x+m.y+4?6:0)+Math.abs((q.x-m.x)-(q.y-m.y))*.3;if(d<d0&&naa(q.x,q.y)&&fri4(q.x,q.y)&&(trin===3||walkable(m,q))){d0=d;b=q}}
  if(!m&&!(D&&D.andetSted)){const s=vejPlads(HPT.hvor);if(s){G.p.x=s.x;G.p.y=s.y}}   // ved vejstenen er der fred, og så sker følgen ikke
  if(a==='mark'&&trin===1)ambush(G.p,HUSKT.frafald.hjaelp.taet);   // Joar kommer først, når man er presset
  if(a==='mark'&&trin===2){G.brorT=HUSKT.frafald.bror.efter-3;G.foes=G.foes.filter(e=>dist(e,G.p)>16)}   // og hans bror først efter lidt tid
  if(b){G.p.x=b.x;G.p.y=b.y;G.p.a=Math.atan2(m.y-b.y,m.x-b.x)}if(D&&D.vis&&D.vis[trin])D.vis[trin]();toast(AREAS[a].n,trin===3?'Efter at landets herre er faldet':trin?VALG[id].o[trin-1].n:hopHuskNavn(a)+' står lige foran dig','#ffb84d')}
function hopHVindue(){show('way');const L=['mark',...HOPT.lande.filter(a=>HPERS[a])];$('way').innerHTML=`<div class="panel big">${head('Test: verden, der husker dig')}<div class="areas"><p class="hint" style="grid-column:1/-1;margin:0">Du spiller med en testhelt, og intet bliver gemt. Din egen helt venter uændret. Tag hvert land fra venstre: mød personen, se de to følger, og se landet bagefter.</p>${L.map(a=>{const V=VALG[hopHuskId(a)];
    return`<article class="${a}"><h3>${AREAS[a].n}</h3><div class="fl"><button data-hophusk="${a},0">Mød: ${tr(hopHuskNavn(a))}</button>${[1,2].map(i=>`<button data-hophusk="${a},${i}">${V.o[i-1].n}</button>`).join('')}${HLAND[a]?`<button data-hophusk="${a},3">Landet bagefter</button>`:''}</div></article>`}).join('')}${iHop()?'<div class="row" style="grid-column:1/-1"><button class="btn alt" data-do="hopslut">Tilbage til min helt</button></div>':''}</div></div>`}
const optHH=window.testOpt;window.testOpt=()=>`<button class="btn" data-do="hophusk">Test: verden, der husker dig</button>`+(optHH?optHH():'');
const uiHH=window.uiHook;window.uiHook=(b,d)=>{if(d.do==='hophusk'){SFX.ui();hopHVindue();return true}if(d.hophusk){const[a,i]=d.hophusk.split(',');SFX.ui();hopHusk(a,+i);return true}return uiHH?uiHH(b,d):false};

/* ---------- Test: bosser, der husker dig ----------
   Lavet 31. december til gensyn.js. Testhelten står lige uden for bossens rum, enten lige efter et nederlag eller efter en sejr. Et tryk mere giver den næste linje. Den rigtige helt røres ikke, og intet gemmes. */
let hopGsN={};
const hopGsSted=()=>Object.keys(AREAS).filter(a=>!['kaempe','doedsport','revne','dag','dyb','bane'].includes(a)&&GENSYN[AREAS[a].boss]&&(AREAS[a].floors||[]).some(f=>f.boss)).map(a=>[AREAS[a].boss,a,AREAS[a].floors.findIndex(f=>f.boss)]);
function hopGensyn(k,u){const[,a,f]=hopGsSted().find(q=>q[0]===k);hopTil(a,f);H.film[k]=1;const n=hopGsN[k+u]||0;hopGsN[k+u]=n+1;H.gensyn={[k]:{u,[u]:n}};igenSted={a,f};igenGo();G.p.hp=S.hp;G.p.mp=S.mp;hopGud();if(window.GFX&&GFX.igen)GFX.igen();toast('Gå ind til bossen',GENSYN[k][u].length+' linjer. Tryk igen i testvinduet for at få den næste','#ffb84d')}
function hopGsVindue(){show('way');$('way').innerHTML=`<div class="panel big">${head('Test: bosser, der husker dig')}<div class="areas"><p class="hint" style="grid-column:1/-1;margin:0">Du spiller med en testhelt, og intet bliver gemt. Din egen helt venter uændret. Du starter lige uden for bossens rum.</p>${hopGsSted().map(([k,a])=>`<article class="${a}"><h3>${FOES[k].n}</h3><div class="fl"><button data-hopgs="${k},tab">Den slog dig sidst</button><button data-hopgs="${k},sejr">Du slog den sidst</button></div></article>`).join('')}${iHop()?'<div class="row" style="grid-column:1/-1"><button class="btn alt" data-do="hopslut">Tilbage til min helt</button></div>':''}</div></div>`}
const optHGs=window.testOpt;window.testOpt=()=>`<button class="btn" data-do="hopgs">Test: bosser, der husker dig</button>`+(optHGs?optHGs():'');
const uiHGs=window.uiHook;window.uiHook=(b,d)=>{
  if(d.do==='hopgs'){SFX.ui();hopGsVindue();return true}
  if(d.hopgs){const[k,u]=d.hopgs.split(',');SFX.ui();hopGensyn(k,u);return true}
  return uiHGs?uiHGs(b,d):false};

/* ---------- Test: din egen kiste ----------
   Lavet 27. december til kiste.js. Prøvehelten på niveau 30 står ved kisten med noget i tasken, noget i kisten og guld til alle udvidelserne. Den rigtige helts kiste røres ikke, og intet gemmes. */
function hopKiste(){hopLevel(H.cls,30);const T=(n,q)=>Array.from({length:n},(_,i)=>makeItem(30,{q:q+i%3}));H.bag=[...T(12,2),makeGem(30),makeGem(30),makeRune()];H.kiste=T(7,2);H.kisteN=0;H.gold=KISTER.pris.reduce((a,b)=>a+b,0)+5e4;calc();
  const o=G.pletter.find(p=>p.id==='plet_kiste');let b=null,m=99;for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++){const x=(o.x+i|0)+.5,y=(o.y+j|0)+.5,d=Math.hypot(x-o.x,y-o.y-1);if(open(x,y)&&d<m){m=d;b={x,y}}}
  if(b){G.p.x=b.x;G.p.y=b.y}closeAll();toast('Du har guld til al pladsen','Du spiller med en testhelt','#ffb84d')}
const optHK=window.testOpt;window.testOpt=()=>`<button class="btn" data-do="hopkiste">Test: din egen kiste</button>`+(optHK?optHK():'');
const uiHK=window.uiHook;window.uiHook=(b,d)=>{if(d.do==='hopkiste'){SFX.ui();hopKiste();return true}return uiHK?uiHK(b,d):false};

/* ---------- Test: den nye kyst ----------
   Lavet 27. december til landform.js. Prøvehelten kommer ind i landet samme vej, som man gør i historien, og hele kortet er åbent. Et nyt land med egen form får sin egen knap ved at stå i HOPF. */
const HOPF={mark:'Test: den nye Gravmark',skov:'Test: den nye skov',slagge:'Test: den nye Slaggemark',vidde:'Test: det nye Hvidvidden',lund:'Test: den nye Sangskov',mose:'Test: den nye Tågemose',oerken:'Test: det nye store sand',vindeby:'Test: det nye Vindeby',tinder:'Test: de nye Krystaltinder',kyst:'Test: den store kyst'};
function hopForm(a){hopTil(a,0);G.p=null;G.mode='load';ankom=FORMT[a].start;go(a,0);G.p.hp=S.hp;G.p.mp=S.mp;hopGud();G.seen.fill(1);toast('Du spiller med en testhelt','Tryk på det lille kort for at se hele landet','#ffb84d')}
const optHF=window.testOpt;window.testOpt=()=>Object.keys(HOPF).map(a=>`<button class="btn" data-hopform="${a}">${HOPF[a]}</button>`).join('')+(optHF?optHF():'');
const uiHF=window.uiHook;window.uiHook=(b,d)=>{if(d.hopform){SFX.ui();hopForm(d.hopform);return true}return uiHF?uiHF(b,d):false};

/* ---------- Test: se nedgangene ----------
   Lavet 27. december til nedgange.js. Stiller prøvehelten foran en af de nye nedgange eller en dødsport. Den rigtige helt røres ikke, og intet gemmes. */
const HOPG=[...HOPT.lande.flatMap(a=>Object.keys(NEDFORM[a]).map(t=>[a,t,t==='hule'?'Skjult hule':AREAS[t].n,'Nedgange'])),
  // en vej til hvert land, for porten ser ud som det land, den fører hen til
  ...[['mark','camp'],['skov','mark'],['mose','skov'],['mark','lund'],['oerken','mose'],['vindeby','oerken'],['kyst','slagge'],['vindeby','kyst'],['tinder','vindeby'],['kyst','vidde'],['vidde','tinder']].map(([a,t])=>[a,t,AREAS[t].n,'Veje til andre lande']),
  ...HOPT.lande.map(a=>[a,'doedsport','Dødsport','Dødsporte'])];
function hopPort(a,til){hopUdoed=1;for(let n=0;n<4;n++){hopTil(a,0);const q=G.gates.find(q=>q.til===til&&(til!=='hule'||q.ned)&&(!LAND[til]&&til!=='camp'||q.vej)),R=q&&q.vej?q.vejR:null;if(!q)continue;let b=null,m=99;for(let y=R?-5:0;y<6;y++)for(let x=R?-5:0;x<6;x++){const o={x:(q.x|0)+x+.5,y:(q.y|0)+y+.5},d=R?Math.hypot(x-R[0]*3,y-R[1]*3):Math.hypot(x-2,y-2);if(d<m&&dist(o,q)>1.9&&fri4(o.x,o.y)&&(til==='hule'||naa(o.x,o.y))){m=d;b=o}}
    if(!b)continue;q.skjult=0;q.klar=0;G.p.x=b.x;G.p.y=b.y;G.p.a=Math.atan2(q.y-b.y,q.x-b.x);G.foes=G.foes.filter(e=>dist(e,b)>9);if(window.GFX&&GFX.igen)GFX.igen();toast('Gå selv ind, hvis du vil se, hvor den fører hen','Du kan ikke dø, og intet bliver gemt','#ffb84d');return true}return false}
function hopGVindue(){show('way');$('way').innerHTML=`<div class="panel big">${head('Test: se nedgangene')}<div class="areas"><p class="hint" style="grid-column:1/-1;margin:0">Du spiller med en testhelt, der ikke kan dø, og intet bliver gemt. Din egen helt venter uændret.</p><div class="rejs" style="grid-column:1/-1;padding:0">${HOPG.map(([a,t,n,g],i)=>(i&&HOPG[i-1][3]===g?'':`<h3 style="flex:1 0 100%;grid-column:1/-1;margin:10px 0 0">${g}</h3>`)+`<button data-hopg="${a},${t}"><b>${n}</b><span>${AREAS[a].n}</span></button>`).join('')}</div>${iHop()?'<div class="row" style="grid-column:1/-1"><button class="btn alt" data-do="hopslut">Tilbage til min helt</button></div>':''}</div></div>`}
const optHG=window.testOpt;window.testOpt=()=>`<button class="btn" data-do="hopg">Test: se nedgangene</button>`+(optHG?optHG():'');
const uiHG=window.uiHook;window.uiHook=(b,d)=>{
  if(d.do==='hopg'){SFX.ui();hopGVindue();return true}
  if(d.hopg){const[a,t]=d.hopg.split(',');SFX.ui();hopPort(a,t);return true}
  return uiHG?uiHG(b,d):false};

/* ---------- Test: lejren efter slutningen ----------
   Lavet 27. december til slutlejr.js og statuens styrke (STATUE i byen.js). Prøvehelten har klaret det hele og står ved statuen om aftenen. Svarene er dem fra HOPSL. Den rigtige helt røres ikke, og intet gemmes. */
function hopLejr(k){hopLevel(H.cls,30);Object.assign(H,{kills:6200,byK:6200,saved:20,folk:Object.fromEntries(Object.keys(FOLK).map(f=>[f,3])),byg:Object.fromEntries(Object.keys(BYG).map(b=>[b,3])),dag:null,sidst:null,byStat:0});for(const b in TROFAE)H.boss[b]=1;H.festN=sejre();H.byT=byTrin();hopValg(HOPSL[k][2]);
  tales=[];calc();G.p=null;G.mode='load';H.ur=DOGN.faser.skumring.fra+.01;go('camp',0);H.dag=null;closeAll();G.p.hp=S.hp;G.p.mp=S.mp;hopGud();
  const o=G.pletter.find(p=>p.id==='plet_statue');let b=null,m=99;for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++){const q={x:(o.x+i|0)+.5,y:(o.y+j|0)+.5},d=dist(q,{x:o.x-.6,y:o.y+.4});if(open(q.x,q.y)&&d<m&&!G.npcs.some(n=>dist(n,q)<1)){m=d;b=q}}
  if(b){G.p.x=b.x;G.p.y=b.y}toast('Statuen står lige ved siden af dig','Tryk på den, og gå så ud ad porten','#ffb84d')}
function hopLVindue(){show('way');$('way').innerHTML=`<div class="panel big">${head('Test: lejren efter slutningen')}<div class="areas"><p class="hint" style="grid-column:1/-1;margin:0">Du ser lejren med en testhelt, der har klaret historien, og intet bliver gemt. Din egen helt venter uændret.</p><div class="rejs" style="grid-column:1/-1;padding:0">${Object.keys(HOPSL).map(k=>`<button data-hoplejr="${k}"><b>${HOPSL[k][0]}</b><span>${HOPSL[k][1]}</span></button>`).join('')}</div>${iHop()?'<div class="row" style="grid-column:1/-1"><button class="btn alt" data-do="hopslut">Tilbage til min helt</button></div>':''}</div></div>`}
const optHL2=window.testOpt;window.testOpt=()=>`<button class="btn" data-do="hoplejr">Test: lejren efter slutningen</button>`+(optHL2?optHL2():'');
const uiHL2=window.uiHook;window.uiHook=(b,d)=>{
  if(d.do==='hoplejr'){SFX.ui();hopLVindue();return true}
  if(d.hoplejr){SFX.ui();hopLejr(d.hoplejr);return true}
  return uiHL2?uiHL2(b,d):false};

/* ---------- Test: ravnens daglige bonus ----------
   Lavet 27. december til ravn.js. Prøvehelten står i lejren, og ravnen flyver ind med det, den har med på den valgte dag. DB.ravn hentes igen fra hopKopi, når prøven slutter, så den rigtige bonus er urørt. */
const HOPR={niv:[0,5,12,20,30,40]};let hopRlv=0;
/* n: den dag, ravnen kommer med. glip: en dag er glemt undervejs. glemt: man var på vej til dag 5 og kom en dag for sent. -1: dagen efter den, man lige har taget */
function hopRavn(n,glip,glemt){const foer=iHop()&&n<0?ravnRens(DB.ravn):null,cls=H.cls,t=ravnNu();
  const saet=()=>{if(n<0)DB.ravn=foer?{...foer,d:t-1}:{d:t-1,n:1,glip:0};else if(glemt)DB.ravn={d:t-2,n:4,glip:0};else DB.ravn={d:t-1,n:n>1?n-1:7,glip:glip?1:0};ravnSet=0};
  if(hopRlv){hopLevel(cls,hopRlv);closeAll();if(hopRlv<30){delete H.gear.r2;for(const k in H.gear)H.gear[k]=makeItem(Math.max(1,hopRlv-1),{k,q:2})}H.gold=1000;calc()}else hopTil('camp');
  saet();G.p=null;G.mode='load';go('camp',0);G.p.hp=S.hp;G.p.mp=S.mp;toast('Du spiller med en testhelt','Den bliver ikke gemt','#ffb84d')}
function hopRVindue(){show('way');const k=(v,a,b)=>`<button data-hopr="${v}"><b>${a}</b><span>${b}</span></button>`,g=ravnGuld;
  $('way').innerHTML=`<div class="panel big">${head('Test: ravnens daglige bonus')}<div class="dif" role="group" aria-label="Heltens niveau">${HOPR.niv.map(l=>`<button data-hoprl="${l}" class="${l===hopRlv?'on':''}">${l?'Niveau '+l:'Mit eget'}</button>`).join('')}</div><div class="areas"><p class="hint" style="grid-column:1/-1;margin:0">Du spiller med en testhelt, og intet bliver gemt. Tryk på en dag, så flyver ravnen ind med det, den har med den dag. Din egen bonus er urørt.</p><div class="rejs" style="grid-column:1/-1;padding:0">${[1,2,3,4,5,6].map(n=>k(n,'Dag '+n,fmt(g(n))+' guld')).join('')}${k(7,'Dag 7','Alle syv dage i streg')}${k('7,1','Dag 7','Med en glemt dag undervejs')}${k('4,0,1','Du glemte en dag','Fra dag 5 tilbage til dag 4')}${k(-1,'Næste dag','Efter den, du lige har taget')}</div>${iHop()?'<div class="row" style="grid-column:1/-1"><button class="btn alt" data-do="hopslut">Tilbage til min helt</button></div>':''}</div></div>`}
const optHR=window.testOpt;window.testOpt=()=>`<button class="btn" data-do="hopr">Test: ravnens bonus</button>`+(optHR?optHR():'');
const uiHR=window.uiHook;window.uiHook=(b,d)=>{
  if(d.do==='hopr'){SFX.ui();hopRVindue();return true}
  if(d.hoprl){SFX.ui();hopRlv=+d.hoprl;hopRVindue();return true}
  if(d.hopr){SFX.ui();hopRavn(...d.hopr.split(',').map(Number));return true}
  return uiHR?uiHR(b,d):false};

/* ---------- Test: døgnet i lejren ----------
   Lavet 28. december til DOGN.lejr, så man kan se alle fire slags lys uden at vente et døgn. Den sætter kun klokken i DOGNK.time, og intet gemmes. */
const HOPD=[[7,'Morgen','Klokken 7'],[13,'Dag','Klokken 13'],[18.5,'Skumring','Klokken halv syv'],[22,'Nat','Klokken 22'],['','Min egen tid','Som på din telefon']],hopDtid=DOGNK.time;let hopDnu='';
function hopDVindue(){show('way');$('way').innerHTML=`<div class="panel big">${head('Test: døgnet i lejren')}<div class="areas"><p class="hint" style="grid-column:1/-1;margin:0">Vælg, hvad klokken er i lejren. Det gælder, til du lukker spillet eller vælger din egen tid. Din helt bliver ikke rørt.</p><div class="rejs" style="grid-column:1/-1;padding:0">${HOPD.map(([t,n,k])=>`<button data-hopd="${t}"${hopDnu===t?' class="on"':''}><b>${n}</b><span>${k}</span></button>`).join('')}</div></div></div>`}
const optHD=window.testOpt;window.testOpt=()=>(ditDogn()?'<button class="btn" data-do="hopd">Test: døgnet i lejren</button>':'')+(optHD?optHD():'');
const uiHD=window.uiHook;window.uiHook=(b,d)=>{
  if(d.do==='hopd'){SFX.ui();hopDVindue();return true}
  if(d.hopd!==undefined){SFX.ui();const t=hopDnu=d.hopd===''?'':+d.hopd;DOGNK.time=t===''?hopDtid:()=>t;closeAll();return true}
  return uiHD?uiHD(b,d):false};

/* ---------- Test: easter eggs ----------
   Lavet 28. december til aeg.js, så man ikke skal slå 1.000 gange eller vente til midnat. Den røber dem, så den må aldrig komme med i App Store-udgaven. */
const HOPAE={hoens:['De vrede høns','De samler sig efter et øjeblik'],dukke:['Træfiguren','Slå fem gange på den'],stoevle:['Støvlerne','De to næste, der bider, er støvler'],midnat:['Midnatsklokken','13 slag begynder med det samme']};
function hopAeg(k){const cls=H.cls;stNaeste=0;if(k==='midnat'){closeAll();midnatN=AEG.midnat.slag;midnatT=1;return}
  hopLevel(cls,12);H.boss.boss=H.boss.boss||1;H.aeg={};G.p=null;G.mode='load';ankom=null;go(k==='dukke'?'bane':'camp',0);const p=G.p;p.hp=S.hp;p.mp=S.mp;const til=(x,y)=>{const c=taet({x,y},.5);p.x=c.x;p.y=c.y};
  if(k==='dukke'){H.aeg.duk=AEG.dukke.nok-5;til(DUKKE.sted[0]+1.3,DUKKE.sted[1]+.4)}
  else if(k==='stoevle'){stNaeste=2;const s=G.fiskS[0];til(s.x,s.y)}
  else{const h=G.hoens[0];if(h)til(h.x+2.5,h.y+1);later(1.2,()=>{if(G.hoens.length&&!G.haevn)haevnStart()},1)}
  toast('Du spiller med en testhelt','Den bliver ikke gemt','#ffb84d')}
function hopAVindue(){show('way');$('way').innerHTML=`<div class="panel big">${head('Test: easter eggs')}<div class="areas"><p class="hint" style="grid-column:1/-1;margin:0">Du spiller med en testhelt, og intet bliver gemt. De er hemmelige, så denne side er kun med i testudgaven.</p><div class="rejs" style="grid-column:1/-1;padding:0">${Object.keys(HOPAE).map(k=>`<button data-hopaeg="${k}"><b>${HOPAE[k][0]}</b><span>${HOPAE[k][1]}</span></button>`).join('')}</div>${iHop()?'<div class="row" style="grid-column:1/-1"><button class="btn alt" data-do="hopslut">Tilbage til min helt</button></div>':''}</div></div>`}
const optHAe=window.testOpt;window.testOpt=()=>`<button class="btn" data-do="hopaeg">Test: easter eggs</button>`+(optHAe?optHAe():'');
const uiHAe=window.uiHook;window.uiHook=(b,d)=>{
  if(d.do==='hopaeg'){SFX.ui();hopAVindue();return true}
  if(d.hopaeg){SFX.ui();hopAeg(d.hopaeg);return true}
  return uiHAe?uiHAe(b,d):false};

/* ---------- Test: fodspor ----------
   Lavet 28. december til fodaftryk.js. Stiller prøvehelten midt på det største åbne stykke jord i Hvidvidden eller Det store sand, om dagen, i klart vejr og uden fjender tæt på. Den rigtige helt røres ikke, og intet gemmes. */
const HOPFOD={vidde:'Test: fodspor i sne',oerken:'Test: fodspor i sand'},HOPFR={r:7,fri:18,ur:.3,vejr:240};
function hopFod(a){hopUdoed=1;hopTil(a,0);H.ur=HOPFR.ur;himmel[a]={k:'klar',t:HOPFR.vejr};let b=null,m=-1;const R=HOPFR.r;
  for(let y=R+2;y<N-R-2;y+=2)for(let x=R+2;x<N-R-2;x+=2){if(!naa(x+.5,y+.5)||!fri4(x+.5,y+.5)||dist({x,y},G.way)<8||G.gates.some(q=>dist({x,y},q)<R+2))continue;
    let n=0;for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++)if(i*i+j*j<=R*R&&aftrykHer(G,x+i,y+j))n++;if(n>m){m=n;b={x:x+.5,y:y+.5}}}
  if(b){G.p.x=b.x;G.p.y=b.y}G.foes=G.foes.filter(e=>dist(e,G.p)>HOPFR.fri);if(window.GFX&&GFX.igen)GFX.igen();
  if(grafDel('fodspor'))toast('Løb og rul, og se dig tilbage','Du spiller med en testhelt, og intet bliver gemt','#ffb84d');else toast('Fodsporene er slået fra','Slå dem til under Spil, Grafik','#ffb84d')}
const optHFo=window.testOpt;window.testOpt=()=>Object.keys(HOPFOD).map(a=>`<button class="btn" data-hopfod="${a}">${HOPFOD[a]}</button>`).join('')+(optHFo?optHFo():'');
const uiHFo=window.uiHook;window.uiHook=(b,d)=>{if(d.hopfod){SFX.ui();hopFod(d.hopfod);return true}return uiHFo?uiHFo(b,d):false};

/* ---------- Test: nordlys ----------
   Lavet 28. december til nordlys.js. Stiller prøvehelten ude på åben jord i Hvidvidden, mellem krystallerne på tinderne eller ved bålet i lejren, om natten, og nordlyset begynder efter et øjeblik. DB.nord røres ikke, så det rigtige kommer stadig, når det skal. */
const HOPNL={vidde:'Test: nordlys i Hvidvidden',tinder:'Test: nordlys på Krystaltinderne',camp:'Test: nordlys i lejren'};
function hopNord(a){hopUdoed=1;hopTil(a,0);H.ur=DOGN.faser.nat.fra+.02;H.dag=null;himmel[a]={k:'klar',t:HOPFR.vejr};
  if(a==='camp'){if(ditDogn()&&!erNat()){hopDnu=22;DOGNK.time=()=>22}const c=taet({x:LIVET.baal.x+1.8,y:LIVET.baal.y+2.6},.6);G.p.x=c.x;G.p.y=c.y}
  else{const R=HOPFR.r;let b=null,m=-1;for(let y=R+2;y<N-R-2;y+=2)for(let x=R+2;x<N-R-2;x+=2){if(!naa(x+.5,y+.5)||!fri4(x+.5,y+.5)||dist({x,y},G.way)<8||G.gates.some(q=>dist({x,y},q)<R+2))continue;
      let n=0;for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++)if(i*i+j*j<=R*R&&aftrykHer(G,x+i,y+j))n++;if(a==='tinder')n=n/8+G.props.filter(q=>/^krystal_/.test(q.m)&&dist(q,{x,y})<6).length*9;if(n>m){m=n;b={x:x+.5,y:y+.5}}}
    if(b){G.p.x=b.x;G.p.y=b.y}G.foes=G.foes.filter(e=>dist(e,G.p)>HOPFR.fri)}
  if(window.GFX&&GFX.igen)GFX.igen();G.fase=fase();if(H.trin)delete H.trin[a];nordNul();nordfNul();nordStart(a,2);NORD.proeve=1;   // uden de rolige trin kommer monstrene i nordlyset med det samme (nordfolk.js)
 
  if(grafDel('nordlys'))toast('Nordlyset begynder om et øjeblik','Du spiller med en testhelt, og intet bliver gemt','#8affc0');else toast('Nordlyset er slået fra','Slå det til under Spil, Grafik','#ffb84d')}
const optHNl=window.testOpt;window.testOpt=()=>Object.keys(HOPNL).map(a=>`<button class="btn" data-hopnord="${a}">${HOPNL[a]}</button>`).join('')+(optHNl?optHNl():'');
const uiHNl=window.uiHook;window.uiHook=(b,d)=>{if(d.hopnord){SFX.ui();hopNord(d.hopnord);return true}return uiHNl?uiHNl(b,d):false};

/* ---------- Test: kræmmeren Silas ----------
   Lavet 31. december til saelger.js. Stiller prøvehelten på vejen tæt på Silas med guld nok. Hvert tryk giver den næste af hans ting, og fra tasken kan de tages på og prøves med det samme. Intet gemmes. */
let hopSaN=0;
function hopSilas(){hopUdoed=1;hopTil('mark',0);H.gold=Math.max(H.gold,saPris()*3);H.sted={...(H.sted||{}),mark:1};delete H.saelg;saKom('mark');saZ().v=SAVARER[hopSaN++%SAVARER.length].n;ankom='sten';G.p=null;G.mode='load';go('mark',0);G.p.hp=S.hp;G.p.mp=S.mp;
  const n=G.silas;if(!n)return;const c=taet({x:n.x+3.5,y:n.y+3.5},2.5);G.p.x=c.x;G.p.y=c.y;n.hoert=1;SFX.kraemmer(1);if(window.GFX&&GFX.igen)GFX.igen();toast('Silas holder her','Du spiller med en testhelt, og intet bliver gemt','#ffb84d')}
const optHSa=window.testOpt;window.testOpt=()=>'<button class="btn" data-hopsilas="1">Test: kræmmeren Silas</button>'+(optHSa?optHSa():'');
const uiHSa=window.uiHook;window.uiHook=(b,d)=>{if(d.hopsilas){SFX.ui();hopSilas();return true}return uiHSa?uiHSa(b,d):false};

/* ---------- Test: spøgelsesskibet ----------
   Lavet 31. december til spoegelsesskib.js. Stiller prøvehelten på Den druknede kyst om natten tæt på et sted, hvor skibet kan lægge til, og klokken ringer efter et øjeblik. DB.spoeg røres ikke, så det rigtige kommer stadig, når det skal. */
function hopSkib(){hopUdoed=1;hopTil('kyst',0);H.ur=DOGN.faser.nat.fra+.02;himmel.kyst={k:'klar',t:HOPFR.vejr};G.fase=fase();skibNul();
  const s=skibSted(G.p);if(s){const c=taet({x:s.x+4,y:s.y+4},2);G.p.x=c.x;G.p.y=c.y;G.foes=G.foes.filter(e=>dist(e,G.p)>HOPFR.fri)}
  if(window.GFX&&GFX.igen)GFX.igen();skibStart(2);SKIB.proeve=1;toast('Vent et øjeblik ved vandet','Du spiller med en testhelt, og intet bliver gemt',SKIBR.tx)}
const optHSk=window.testOpt;window.testOpt=()=>'<button class="btn" data-do="hopskib">Test: spøgelsesskibet</button>'+(optHSk?optHSk():'');
const uiHSk=window.uiHook;window.uiHook=(b,d)=>{if(d.do==='hopskib'){SFX.ui();closeAll();hopSkib();return true}return uiHSk?uiHSk(b,d):false};

/* ---------- Test: den gratis del og købet ----------
   Lavet 28. december til koeb.js. Lægger en falsk butik ind, så spillet ser ud, som når købet mangler. Betalingen er et vindue herfra, og der trækkes aldrig penge. Prisen her er et eksempel, og i appen kommer den fra Apple.
   Appens egen butik lægges tilbage, så snart man går videre (hopKoebVaek). */
const HOPKOEB={port:'Ved porten til Den døde skov',niv:'Lige før niveau 10',lejr:'Lejren og folkene',vaaben:'Et våben til et låst land',kort:'Verdenskortet',front:'Knappen på forsiden',ny:'Ny telefon: købet kan gendannes'},HOPPRIS='39,00 kr.';
let hopEgte,hopFalsk=null;
function hopKoebVaek(){if(!hopFalsk)return;const q=document.getElementById('hopbetal');if(q&&q.remove)q.remove();hopFalsk=null;if(hopEgte)window.APPKOEB=hopEgte;else delete window.APPKOEB;koebVar=laasPaa();koebNu='';if(H&&G.g)koebPorte()}
function hopButik(foer){hopKoebVaek();hopEgte=window.APPKOEB;window.APPKOEB=hopFalsk={ejer:false,pris:HOPPRIS,koeb:hopBetal,gendan:()=>new Promise(r=>setTimeout(()=>r(foer?'ja':'intet'),900))};koebVar=true;koebNu='';if(G.g)koebPorte()}
/* den falske betaling. "Spørg en forælder" svarer af sig selv ja efter seks sekunder, så man også kan se dét */
function hopBetal(){return new Promise(r=>{const q=document.createElement('div'),her=window.APPKOEB;q.id='hopbetal';q.style.cssText='position:fixed;inset:0;z-index:90;display:grid;place-items:center;background:#000a;font-family:Grenze,Georgia,serif';
  q.innerHTML=`<div style="width:min(420px,88%);padding:16px;border-radius:14px;background:#f2f2f5;color:#111;text-align:center"><b style="font-size:var(--t4)">${tr('Test: her kommer Apples betaling')}</b><p style="margin:6px 0 10px;font-size:var(--t3)">${tr('Der bliver ikke trukket penge.')}</p><div style="display:grid;gap:7px">${[['ja','Køb'],['nej','Fortryd'],['venter','Spørg en forælder'],['fejl','Ingen forbindelse']].map(([k,n],i)=>`<button class="btn${i?' alt':''}" style="margin:0" data-svar="${k}">${tr(n)}</button>`).join('')}</div></div>`;
  q.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;e.stopPropagation();q.remove();const k=b.dataset.svar;if(k==='venter')setTimeout(()=>{if(window.APPKOEB===her&&!her.ejer){her.ejer=true;koebNyt()}},6000);r(k)});document.body.appendChild(q)})}
/* en helt på niveau 9, der er færdig med Gravmarken og aldrig har været længere ude */
function hopKoeb(k){if(k==='front'){title();hopButik();return drawTitle()}
  hopTil(k==='lejr'||k==='kort'?'camp':'mark',0);const h=H;h.lvl=9;h.xp=k==='niv'?KRAV(9)-1:0;h.sp=0;for(const n in HOPT.udstyr)if(!h.gear[n]||h.gear[n].lv>10)h.gear[n]=makeItem(9,{k:n==='r2'?'r':n,q:HOPT.udstyr[n]});for(const n of['koebSagt','koebV','mest'])delete h[n];h.sted={camp:1,mark:1};h.set={camp:1,mark:1};
  for(const q of STORY){if(q.id==='n2')break;h.q[q.id]={s:3,n:0}}for(const q of STORY.slice(STORY.findIndex(q=>q.id==='n2')))delete h.q[q.id];h.q.n2={s:0,n:0};calc();hopButik(k==='ny');goal();const p=G.p;p.hp=S.hp;p.mp=S.mp;
  if(k==='port'||k==='ny'){const q=G.gates.find(q=>q.til==='skov'),v=Math.atan2(N/2-q.y,N/2-q.x),c=taet({x:q.x+Math.cos(v)*2.4,y:q.y+Math.sin(v)*2.4},.6);p.x=c.x;p.y=c.y;G.foes=G.foes.filter(e=>dist(e,p)>16)}
  if(k==='vaaben'){G.foes=G.foes.filter(e=>dist(e,p)>12);drop(p,{item:koebVaaben()})}
  if(window.GFX&&GFX.igen)GFX.igen();if(k==='kort')way(1);if(k==='niv')toast('Fæld én fjende','Så når testhelten niveau 10','#ffb84d')}
function hopKoebVindue(){show('way');$('way').innerHTML=`<div class="panel big">${head('Test: den gratis del og købet')}<div class="areas"><p class="hint" style="grid-column:1/-1;margin:0">Spillet ser ud, som når man ikke har købt det. Betalingen er kun til test. Du spiller med en testhelt, og din egen helt bliver ikke rørt.</p><div class="rejs" style="grid-column:1/-1;padding:0">${Object.keys(HOPKOEB).map(k=>`<button data-hopkoeb="${k}"><b>${HOPKOEB[k]}</b></button>`).join('')}</div></div></div>`}
const hopTilKo=hopTil;hopTil=function(a,f){hopKoebVaek();return hopTilKo(a,f)};const hopLevelKo=hopLevel;hopLevel=function(...a){hopKoebVaek();return hopLevelKo(...a)};const hopSlutKo=hopSlut;hopSlut=function(){hopKoebVaek();return hopSlutKo()};
if(typeof begin==='function'){const beginKo=begin;begin=function(){hopKoebVaek();return beginKo()}}   // forsiden findes ikke i prøverne
const optHKo=window.testOpt;window.testOpt=()=>`<button class="btn" data-do="hopkoeb">Test: den gratis del og købet</button><button class="tog${store.get(HOPBUT)==='til'?' on':''}" data-do="hopbutik" role="switch" aria-checked="${store.get(HOPBUT)==='til'}">Spil, som om spillet ikke er købt<i></i></button>`+(optHKo?optHKo():'');
const uiHKo=window.uiHook;window.uiHook=(b,d)=>{if(d.do==='hopbutik'){SFX.ui();hopFast(store.get(HOPBUT)==='til'?'fra':'til');draw();return true}if(d.do==='hopkoeb'){SFX.ui();hopKoebVindue();return true}if(d.hopkoeb){SFX.ui();hopKoeb(d.hopkoeb);return true}return uiHKo?uiHKo(b,d):false};

/* ---------- Spil, som om spillet ikke er købt ----------
   Webudgaven har ingen butik, så dér ville købsknappen aldrig kunne ses med ens egne helte. Når koden er tastet på en telefon, ligger der derfor en fast, falsk butik, også efter en genstart og når knapperne er skjult igen, til man "køber" eller slår den fra.
   Den ligger i telefonens lager: 'til' er ikke købt, 'koebt' er købt, og 'fra' er uden butik som i webudgaven. En rigtig butik fra appen går altid forud, og en telefon uden koden mærker intet.
   I appen kan købet mangle hos Apple (ingen pris, ikke ejet). Så træder den falske til, så hele spillet kan prøves, og Apples egen kommer tilbage af sig selv, når prisen er der */
const HOPBUT='askedyb-butik';let hopApp=null;KOEB.gamle=1;   // egne helte fra før købet fandtes, spiller videre i testudgaven
function hopFast(v){if(v)store.put(HOPBUT,v);hopKoebVaek();const s=window.APPKOEB,k=store.get(HOPBUT);
  if(s&&!s.fast)hopApp=s;if(hopApp&&(!k||hopApp.pris||hopApp.ejer)){window.APPKOEB=hopApp;if(s!==hopApp){koebVar=laasPaa();koebNu='';if(H&&G.g)koebPorte()}return}
  if(k!=='til'&&k!=='koebt')delete window.APPKOEB;else window.APPKOEB={fast:1,pris:HOPPRIS,koeb:hopBetal,get ejer(){return store.get(HOPBUT)==='koebt'},set ejer(x){if(x)store.put(HOPBUT,'koebt')},gendan:()=>new Promise(r=>setTimeout(()=>r(store.get(HOPBUT)==='koebt'?'ja':'intet'),900))};
  koebVar=laasPaa();koebNu='';if(H&&G.g)koebPorte()}

/* ---------- Test: optag trailer ----------
   Lavet 28. december til filmen i App Store, som skal være optaget på en rigtig telefon. Ti scener spiller sig selv to gange, med mørkt imellem, mens telefonens egen skærmoptagelse kører.
   Alt sker med en prøvehelt, og intet gemmes, før det er slut (OPTAG.til). Indstillingerne sættes til filmen, og hele DB lægges tilbage bagefter, præcis som den var. Vises en scene for lyst, for sent eller for kort, står den i OPSC. */
const OPTAG={til:0,s:null,t:0,opt:null,nr:0,laas:null,gange:2,mellem:.7,luft:.5};
const opVent=async(n,dt=1e-4)=>{for(let i=0;i<n&&OPTAG.til;i++){try{tick(dt,i%6)}catch(e){}await new Promise(r=>setTimeout(r,40))}};
const opKor=s=>{for(let i=0;i<s*30;i++)tick(1/30,1)};
const opGaa=(a,s=1)=>{joy.id=null;joy.dx=Math.cos(a)*s;joy.dy=Math.sin(a)*s},opStaa=()=>{joy.id=null;joy.dx=joy.dy=0};
const opHaendt=L=>{let i=0;return t=>{while(i<L.length&&t>=L[i][0])L[i++][1]()}};
const opHelt=async()=>{try{await HELT3D.hent(H.cls)}catch(e){}for(let i=0;i<60&&!HELT3D.til(H.cls)&&OPTAG.til;i++)await opVent(2);await opVent(14)};
const opKlar=(c,lv=24)=>{hopLevel(c,lv);H.dif=0;H.navn='';tales=[];closeAll();G.god=1};
/* åben plads uden mure, gåder og porte */
function opPlads(r=5){const L=LAND[G.area]&&LAND[G.area].pletter,z=L?{x:L[2][0],y:L[2][1]}:G.p,T=[...(G.things||[]),...(G.shrines||[]),...(G.gaade?G.gaade.plader:[]),...G.gates];
  for(let q=0;q<22;q++)for(let i=0;i<24;i++){const x=z.x+Math.cos(i)*q,y=z.y+Math.sin(i)*q;if(T.some(o=>dist(o,{x,y})<r+3))continue;let ok=1;for(let a=0;a<20&&ok;a++)for(const k of[.5,1])if(!open(x+Math.cos(a*.314)*r*k,y+Math.sin(a*.314)*r*k))ok=0;if(ok)return{x,y}}return z}
const opFlok=(F,o={})=>F.split(',').forEach((k,i,l)=>{const p=G.p,a=(o.a0??-.4)+i/l.length*(o.bue??5.4),r=(o.r??3.2)+(i%3)*.9,e=foe(k,p.x+Math.cos(a)*r,p.y+Math.sin(a)*r,{awake:1});e.a=a+Math.PI;e.max=e.hp*=o.hp??2.6});
const opKamp=(l,c,a,F,sk,o={})=>({l,async klar(){opKlar(c);H.slots=[sk,...CLS[c].sk.filter(k=>k.use&&!k.vej&&k.id!==sk).map(k=>k.id)].slice(0,3);H.ult=60;go(a,0);if(o.ur!=null){H.ur=o.ur;H.dag=null}himmel[a]={k:'klar',t:999};await opVent(30);Object.assign(G.p,opPlads());G.foes=[];await opHelt();opFlok(F,o);G.p.a=.3;await opVent(24);opKor(o.pre??.12);G.p.cds={};this.h=opHaendt(o.h)},trin(t){G.god=1;G.p.mp=S.mp;this.h(t);if(o.trin)o.trin(t)}});
const opForan={a0:-.55,bue:1.9,r:3};
const opHero=c=>({l:1.5,rent:1,async klar(){title();vaelg(proeve(c));H.lvl=21;H.gear.w=makeItem(21,{k:'w',q:3});opstil();for(let i=0;i<140&&OPTAG.til;i++){tick(1/20,1);await new Promise(r=>setTimeout(r,SKUE.klar?8:60));if(SKUE.klar&&i>45)break}},trin(){}});
const OPSC=[
  opKamp(3.5,'weaver','mark','skel,skel,skel,skel,skel,wraith,skel,archer,skel,skel,skel','storm',{hp:3.4,h:[[.12,()=>useSkill('storm')],[1.1,()=>opFlok('skel,skel,skel,skel,skel,skel,skel',{r:3.4,hp:2})],[2.5,()=>useSkill(H.slots[1])]],trin:t=>opGaa(.6+t*3.2,.55)}),
  opKamp(3,'witch','skov','skel,skel,jager,skel,brute,imp,imp,skel,skel','meteor',{...opForan,hp:2.2,ur:.8,h:[[.1,()=>useSkill('meteor')],[2.2,()=>useSkill(H.slots[1])]]}),
  opKamp(3,'knight','slagge','imp,imp,golem,imp,skel,imp,golem,imp,imp','pillar',{...opForan,hp:2.2,h:[[.15,()=>useSkill('pillar')],[1.6,()=>held.hit=1],[2.9,()=>held.hit=0]]}),
  ...['weaver','witch','knight','binder','falk'].map(opHero),
  opKamp(3.5,'binder','mose','skel,skel,mosefolk,skel,mosekrabbe,skel,mosefolk,skel','haand',{...opForan,hp:2.4,h:[[.15,()=>useSkill('haand')],[1.9,()=>useSkill(H.slots[1])]]}),
  {l:3,async klar(){opKlar('knight');go('mark',0);await opVent(24);Object.assign(G.p,opPlads());G.foes=[];await opHelt();const p=G.p,e=foe('brute',p.x+1.7,p.y+.2,{awake:1});e.cd=99;e.max=e.hp=1e6;e.a=Math.PI;p.a=0;await opVent(20);
    this.h=opHaendt([[.15,()=>held.hit=1],[.55,()=>{held.hit=0;e.hp=0;slay(e);[4,2,3,4,1].forEach((q,i)=>{const a=.2+i*1.25;drop({x:e.x-.6+Math.cos(a)*2.7,y:e.y+Math.sin(a)*2.7},{item:makeItem(24,{q,k:['w','h','a','r','b'][i]})})})}]])},trin(t){G.god=1;this.h(t)}},
  {l:2.6,async klar(){opKlar('witch');go('mark',0);await opVent(20);selSk='meteor';menu('tree');await opVent(24);this.h=opHaendt([[1,()=>{const v=[...document.querySelectorAll('#menu [data-valg]')].find(b=>!b.classList.contains('on'));if(v)v.click()}]])},trin(t){this.h(t)}},
  {l:2,async klar(){opKlar('weaver');go('camp',0);for(const k of HOPT.lande)H.sted[k]=1;await opVent(20);way();await opVent(36)},trin(){}},
  {l:4,rent:1,async klar(){opKlar('falk');hopNord('vidde');H.navn='';H.dif=0;closeAll();G.foes=[];H.ur=(DOGN.faser.nat.fra+1)/2;G.fase=fase();await opVent(24);let b=null,m=-1e9;const T=[...G.gates,G.way,...(G.things||[]),...(G.shrines||[])];
    for(let y=12;y<N-12;y+=1.5)for(let x=12;x<N-12;x+=1.5){let n=0;for(let j=-9;j<=9;j+=1.5)for(let i=-9;i<=9;i+=1.5)n+=open(x+i,y+j)?aftrykHer(G,x+i,y+j)?.45:1:0;for(const q of G.props)if(dist(q,{x,y})<5)n-=1.5;for(const q of T)if(q&&dist(q,{x,y})<11)n-=30;if(n>m){m=n;b={x,y}}}
    Object.assign(G.p,b);if(GFX.igen)GFX.igen();await opHelt();Object.assign(NORD,{a:'vidde',vent:0,t:20,l:170,s:1,k:1});G.foes=[];opGaa(.75,.55);opKor(.5)},trin(){G.foes=[];opGaa(.75,.55)}},
  {l:5,async klar(){opKlar('weaver');H.film={};for(const k in FOES)H.film[k]=1;H.boss={};go('glod',3);await opVent(12);const e=G.boss,p=G.p;let bd=99,q=null;for(let i=0;i<N*N;i++){const o={x:i%N+.5,y:(i/N|0)+.5},d=dist(o,e);if(d>4.5&&d<bd&&open(o.x,o.y)&&walkable(o,e)){bd=d;q=o}}Object.assign(p,q);e.awake=true;await opHelt();if(FILM)filmSlut(1);tales=[];telling();opKor(.6);this.r=0},
    trin(t){G.god=1;const p=G.p,e=G.boss;if(!this.r&&t>1&&(t>3.6||e&&e.wind>0&&t>2.6)){this.r=1;let B=0,m=-1;for(let i=0;i<32;i++){const a=i*.196;let l=0;while(l<7&&open(p.x+Math.cos(a)*(l+.4),p.y+Math.sin(a)*(l+.4)))l+=.4;const d=dist({x:p.x+Math.cos(a)*l,y:p.y+Math.sin(a)*l},e)+l*.4;if(d>m){m=d;B=a}}this.a=B;p.mdir=B;p.dashCd=0;dash()}if(this.r)opGaa(this.a);else opStaa()}}];
const tickO=typeof tick==='function'?tick:null;if(tickO)tick=function(dt,dry){const s=OPTAG.s;if(s&&!dry){OPTAG.t+=dt;if(OPTAG.t<s.l+OPTAG.luft)s.trin(OPTAG.t)}return tickO(dt,dry)};
function opSkaerm(h,sort=1){let n=$('optag');if(!n){n=document.createElement('div');n.id='optag';document.body.append(n);const c=document.createElement('style');c.textContent='#optag{position:absolute;inset:0;z-index:999;background:#000;color:#e8dcc0;display:grid;place-content:center;justify-items:center;text-align:center;gap:14px;font:400 18px/1.35 Grenze,Georgia,serif;padding:20px}#optag p{max-width:34em;margin:0}body.optag [data-spol]::after,body.optag [data-spol]::before,body.optag :is(#fps,#serie,#maal,#nyt,#tip,#sted,#lines,#tale,#toast,#feed){display:none!important}body.oprent #hud,body.oprent #hud *,body.oprent #view,body.oprent #title,body.oprent #title *{visibility:hidden!important}';document.head.append(c)}
  n.hidden=!sort;n.style.display=sort?'':'none';n.innerHTML=h||''}
function opVindue(){closeAll();opSkaerm(`<b style="font-size:26px">${tr('Optag trailer')}</b><p>${tr('1. Slå lydløs fra i Kontrolcenter, start skærmoptagelsen samme sted, og kom tilbage hertil.')}</p><p>${tr('2. Tryk på Begynd, og rør ikke skærmen, før der står Færdig. Det tager cirka fire minutter.')}</p><p>${tr('Din egen helt røres ikke. Lad telefonen ligge vandret, og sæt gerne lysstyrken op.')}</p><button class="btn" data-do="opbegynd">${tr('Begynd')}</button><button class="btn alt" data-do="opluk">${tr('Tilbage')}</button>`)}
async function opBegynd(){if(OPTAG.til)return;persist();audio();const m0=askedyb.haand,sprogF=DB.opt.sprog;const{opt,...foer}=DB;Object.assign(OPTAG,{til:1,opt,foer:JSON.stringify(foer),nr:0,s:null});
  DB.opt={...JSON.parse(JSON.stringify(DB.opt)),sprog:'en',fps:false,gfx:'2',nordlys:1,effekter:1,skygger:1,fodspor:1,spar:false,music:0,vol:.7,omg:.5,mute:false,fort:false,tale:0,cam:'normal',film:true};DB.opt.styr={...(DB.opt.styr||{}),skjul:1};
  document.body.classList.add('optag');opSkaerm('');try{OPTAG.laas=await navigator.wakeLock.request('screen')}catch(e){}
  try{await sprog('en')}catch(e){}applyQ();volume();
  for(let g=0;g<OPTAG.gange&&OPTAG.til;g++)for(const s of OPSC){if(!OPTAG.til)break;opSkaerm('');OPTAG.s=null;askedyb.manual(true);opStaa();held.hit=0;document.body.classList.remove('oprent');
    try{await s.klar();DB.tips={off:1};document.body.classList.toggle('oprent',!!s.rent);tick(1/60)}catch(e){console.error(e);continue}
    if(!OPTAG.til)break;OPTAG.nr++;OPTAG.t=0;OPTAG.s=s;askedyb.manual(m0);if(!m0){prev=performance.now();requestAnimationFrame(loop)}opSkaerm('',0);
    await new Promise(r=>{const i=setInterval(()=>{if(!OPTAG.til||OPTAG.t>=s.l+OPTAG.luft){clearInterval(i);r()}},30)});opSkaerm('');await new Promise(r=>setTimeout(r,OPTAG.mellem*500))}
  OPTAG.s=null;opStaa();held.hit=0;closeAll();document.body.classList.remove('oprent','optag');hopSlut();for(const k in DB)delete DB[k];Object.assign(DB,JSON.parse(OPTAG.foer),{opt:OPTAG.opt});H=DB.heroes[DB.last]||H;if(OPTAG.laas)OPTAG.laas.release().catch(()=>{});OPTAG.laas=null;
  try{await sprog(sprogF||'da')}catch(e){}applyQ();volume();title();OPTAG.til=0;askedyb.manual(m0);
  opSkaerm(`<b style="font-size:26px">${tr('Færdig')}</b><p>${tr('Stop skærmoptagelsen nu. Gem filmen i appen Arkiver, og send den derfra, så den beholder sin fulde størrelse.')}</p><button class="btn" data-do="opluk">${tr('Tilbage')}</button>`)}
const optHOp=window.testOpt;window.testOpt=()=>'<button class="btn" data-do="optag">Test: optag trailer</button>'+(optHOp?optHOp():'');
const uiHOp=window.uiHook;window.uiHook=(b,d)=>{if(d.do==='optag'){SFX.ui();opVindue();return true}if(d.do==='opbegynd'){opBegynd();return true}if(d.do==='opluk'){opSkaerm('',0);return true}return uiHOp?uiHOp(b,d):false};

/* ---------- Målere, genveje og Gør til app ----------
   Det, der stod i spillets egne menuer, men ikke hører til hos spilleren. Handlingerne ligger, hvor de altid har ligget: tempo.js måler, tips.js åbner prøvebanen, og laer.js åbner alt. Her er kun knapperne, så de er væk, til koden er tastet, og helt væk i App Store-udgaven.
   Måleren og målingen gælder den rigtige helt. "Åbn alt nu" gemmes på den. */
window.testMaaler=()=>!hopLaast();
window.testBane=()=>hopLaast()?'':`<button data-bane="mere" class="${baneM?'on':''}">${baneM?'Mindre':'Mere'}</button>${baneM?`<button data-bane="pots">Krukker</button><button data-bane="god" class="${G.god?'on':''}">Udødelig</button><button data-bane="free" class="${G.free?'on':''}">Frie evner</button><button data-bane="maal">Mål en stor kamp</button>`:''}`;
const optHM2=window.testOpt;window.testOpt=()=>(optHM2?optHM2():'')+`${G.safe?'<button class="btn alt" data-do="maal">Mål en stor kamp</button><button class="btn alt" data-do="bane">Prøvebanen</button>':''}${H.aab&&!iHop()?'<button class="btn alt" data-do="aabnalt">Åbn alt nu</button>':''}<button class="tog${DB.opt.fps?' on':''}" data-tog="fps" role="switch" aria-checked="${!!DB.opt.fps}">Vis billeder i sekundet<i></i></button>${DB.maal?`<p class="hint">Sidste måling: ${maalTekst(DB.maal)}</p>`:''}`;
/* webudgaven kan lægges på hjemmeskærmen. Knappen står på forsiden i en almindelig browser, når koden er tastet, og aldrig på Claude-linket (UDGNR) */
if(typeof drawTitle==='function'){const app=navigator.standalone===true||matchMedia('(display-mode:standalone),(display-mode:fullscreen)').matches,ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||/Mac/.test(navigator.platform)&&navigator.maxTouchPoints>1,tegn=drawTitle;
  if(!app&&touch&&UDGAVE&&!window.UDGNR){drawTitle=()=>{tegn();if(FORS.side==='front'&&!hopLaast())$('title').querySelector('.seg').insertAdjacentHTML('beforeend','<button id="appB" style="position:absolute;top:100%;right:0;margin-top:6px;white-space:nowrap">Gør til app</button>')};
    $('title').addEventListener('click',e=>{if(!e.target.closest('#appB'))return;SFX.ui();
      dialog({title:'Gør til app',ask:1,text:ios?'1. Tryk på Del i Safari. Den kan ligge under de tre prikker.\n2. Vælg Føj til hjemmeskærm, og tryk Tilføj.\n3. Åbn DREADKNELL fra det nye ikon.':'Åbn browserens menu, og vælg Føj til startskærm eller Installer app. Åbn så DREADKNELL fra det nye ikon.',opts:[['Luk',()=>title()]]})})}}

/* ---------- Indgangen ----------
   Står til sidst, så "Skjul testknapperne" kommer nederst på siden. Telefonen husker, at koden er tastet, til man selv skjuler knapperne igen. Det ligger for sig selv i telefonens lager og følger hverken med helten eller skyen.
   Koden kan læses i filen. Den holder andre fra at falde over knapperne og er ikke en rigtig lås. */
const HOPLAAS={kode:'666',hold:5000,rand:18,max:8,gem:'askedyb-test'};
let hopTast='',hopFejl=0;
function hopLaast(){return store.get(HOPLAAS.gem)!=='1'}
/* fingeren på nummeret. Feltet er større end teksten, og helten bag det drejer ikke med imens */
{let g=null;const slip=()=>{if(g)clearTimeout(g.t);g=null},paa=e=>{const q=document.querySelector('#title:not([hidden]) .udg');if(!q)return false;const r=q.getBoundingClientRect(),m=HOPLAAS.rand;return e.clientX>r.left-m&&e.clientX<r.right+m&&e.clientY>r.top-m&&e.clientY<r.bottom+m};
  addEventListener('pointerdown',e=>{slip();if(G.mode!=='title'||e.target.closest&&e.target.closest('button')||!paa(e))return;e.stopPropagation();g={id:e.pointerId,t:setTimeout(()=>{g=null;if(G.mode!=='title'||$('title').hidden)return;hopTast='';hopFejl=0;SFX.ui();hopLaasVindue()},HOPLAAS.hold)}},true);
  addEventListener('pointermove',e=>{if(g&&e.pointerId===g.id&&!paa(e))slip()},true);for(const n of['pointerup','pointercancel','blur'])addEventListener(n,slip,true)}
/* skærmen må ikke røbe, hvor mange tal koden har: ingen tomme pladser, og der svares først, når man trykker OK */
function hopLaasVindue(){show('way');const aaben=!hopLaast();
  $('way').innerHTML=`<div class="panel big">${head(aaben?'Testknapperne er fremme':'Tast koden')}${aaben?`<div class="areas"><p style="grid-column:1/-1;margin:0">Gå ind i spillet, og tryk på Menu og Spil. Knappen hedder "Test: alle testknapper".</p><div class="row" style="grid-column:1/-1"><button class="btn" data-hoplaas="luk">Til forsiden</button><button class="btn alt" data-hoplaas="skjul">Skjul testknapperne</button></div></div>`
    :`<div style="flex:1;min-height:0;display:flex;align-items:center;justify-content:center;gap:clamp(20px,6%,60px);padding:8px"><p role="status" style="margin:0;width:200px;text-align:center;font-size:var(--t5);letter-spacing:.15em">${hopFejl?'<span style="letter-spacing:0;font-size:var(--t3);color:#ff9d8c">Forkert kode. Prøv igen.</span>':'●'.repeat(hopTast.length)}</p>
    <div style="display:grid;grid-template-columns:repeat(3,84px);gap:7px">${[1,2,3,4,5,6,7,8,9,'ok',0,'slet'].map(t=>`<button class="btn alt" style="margin:0;min-height:46px;padding:0;font-size:var(--t4)" data-hoplaas="${t}"${t==='slet'?' aria-label="Slet tal"':''}>${t==='slet'?'←':t==='ok'?'OK':t}</button>`).join('')}</div></div>`}</div>`}
/* Indstillinger åbner på den side, man sidst så, og det må ikke være testsiden, når der ingen helt er i gang, eller når knapperne er skjult */
function hopFaneVaek(){if(typeof optFane!=='undefined'&&optFane==='test')optFane='spil'}
function hopSkjul(){if(G.area==='bane'){G.god=G.free=0;baneM=false}hopFaneVaek();store.slet(HOPLAAS.gem);hopUdoed=0;hopGrad=null;hopDnu='';DOGNK.time=hopDtid}
function hopLaasTryk(t){SFX.ui();if(t==='luk')return title();if(t==='skjul'){hopSkjul();return title()}
  if(t==='slet')hopTast=hopTast.slice(0,-1);else if(t!=='ok'){hopFejl=0;if(hopTast.length<HOPLAAS.max)hopTast+=t}
  else if(hopTast){if(hopTast===HOPLAAS.kode){store.put(HOPLAAS.gem,'1');if(!store.get(HOPBUT))hopFast('til');SFX.lvl()}else hopFejl=1;hopTast=''}hopLaasVindue()}
/* på forsiden er der intet spil at vende tilbage til, så krydset og Escape går til forsiden */
document.addEventListener('click',e=>{if(G.mode!=='title'||!e.target.closest)return;const b=e.target.closest('#way button');if(!b)return;const t=b.dataset.hoplaas;if(t===undefined&&b.dataset.do!=='close')return;e.stopPropagation();hopLaasTryk(t===undefined?'luk':t)},true);
document.addEventListener('keydown',e=>{if(G.mode!=='title'||$('way').hidden)return;if(e.key==='Escape'){e.stopPropagation();hopLaasTryk('luk')}else if(hopLaast()&&/^([0-9]|Enter|Backspace)$/.test(e.key)){e.stopPropagation();e.preventDefault();hopLaasTryk({Enter:'ok',Backspace:'slet'}[e.key]||e.key)}},true);
const optHZ=window.testOpt;window.testOpt=()=>(optHZ?optHZ():'')+'<button class="btn alt" data-do="hopskjul">Skjul testknapperne</button>';
const uiHZ=window.uiHook;window.uiHook=(b,d)=>{if(d.do==='hopskjul'){SFX.ui();hopSkjul();if(iHop()){closeAll();hopSlut();go('camp',0)}else menu('opt');toast('Testknapperne er skjult','Hold på udgavens nummer på forsiden for at få dem frem igen','#ffb84d');return true}return uiHZ?uiHZ(b,d):false};
/* en telefon, hvor koden allerede er tastet, får også butikken. Værktøjerne i tools/ vælger selv (webdriver) */
if(!hopLaast()&&!store.get(HOPBUT)&&!(typeof navigator!=='undefined'&&navigator.webdriver))store.put(HOPBUT,'til');
if(store.get(HOPBUT))hopFast();
if(window.appKoeb){const appKo=window.appKoeb;window.appKoeb=(...a)=>{appKo(...a);if(store.get(HOPBUT))hopFast()}}

/* ---------- Test: døre bag vandfald ----------
   Lavet 31. december til fos.js. Prøvehelten står foran vandfaldet, og døren er ikke fundet endnu. Knappen røber hemmeligheden, så den er kun på testsiden. Den rigtige helt røres ikke, og intet gemmes. */
function hopFos(a){hopUdoed=1;hopTil(a,0);const q=G.fos;if(!q)return false;if(H.hemm&&H.hemm.fos)delete H.hemm.fos[a];q.t=0;q.klar=0;const p=G.p;p.x=q.x+2.2;p.y=q.y+2.2;p.a=Math.atan2(-1,-1);G.foes=G.foes.filter(e=>dist(e,q)>9);toast('Gå helt ind i vandet','Du kan ikke dø, og intet bliver gemt','#ffb84d');return true}
function hopFosVindue(){show('way');$('way').innerHTML=`<div class="panel big">${head('Test: døre bag vandfald')}<div class="areas"><p class="hint" style="grid-column:1/-1;margin:0">Du spiller med en testhelt, der ikke kan dø, og intet bliver gemt. Din egen helt venter uændret.</p><div class="rejs" style="grid-column:1/-1;padding:0">${HOPT.lande.filter(a=>FOSSTIL[a]).map(a=>`<button data-hopfos="${a}"><b>${AREAS[a].n}</b><span>Dør bag vandet</span></button>`).join('')}</div>${iHop()?'<div class="row" style="grid-column:1/-1"><button class="btn alt" data-do="hopslut">Tilbage til min helt</button></div>':''}</div></div>`}
const optHVf=window.testOpt;window.testOpt=()=>`<button class="btn" data-do="hopfos">Test: døre bag vandfald</button>`+(optHVf?optHVf():'');
const uiHVf=window.uiHook;window.uiHook=(b,d)=>{
  if(d.do==='hopfos'){SFX.ui();hopFosVindue();return true}
  if(d.hopfos){SFX.ui();hopFos(d.hopfos);return true}
  return uiHVf?uiHVf(b,d):false};

/* ---------- Test: Jake og Gogge ----------
   Lavet 31. december til venner.js. Stiller prøvehelten i lejren ved deres træningsplads. Hvert tryk giver det næste, de løfter: gren, tønde, ambolt og så Brok, som kommer efter det første løft. Intet gemmes. */
let hopVeN=0;
function hopVenner(){hopUdoed=1;VENNER.proev=[0,1,2,4][hopVeN++%4];hopTil('camp',0);const V=G.venner;if(!V)return;V.br=0;const q=venPl(V,-.7,2.6);G.p.x=q.x;G.p.y=q.y;if(window.GFX&&GFX.igen)GFX.igen();toast('Jake og Gogge','De løfter det næste nu','#ffb84d')}
const optHVe=window.testOpt;window.testOpt=()=>'<button class="btn" data-hopvenner="1">Test: Jake og Gogge</button>'+(optHVe?optHVe():'');
const uiHVe=window.uiHook;window.uiHook=(b,d)=>{if(d.hopvenner){SFX.ui();hopVenner();return true}return uiHVe?uiHVe(b,d):false};
