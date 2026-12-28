/* DREADKNELL: spillet lærer fra sig, mens man spiller. Reglerne ligger her, det, man ser, ligger i laer_ui.js.
   1. Gaver: en ny helt begynder med slag, én evne og eliksir. Resten kommer én ting ad gangen (GAVER), aldrig midt i en kamp. H.aab er det, helten har fået.
      Helte uden H.aab (alle fra før v93) har det hele fra starten. H.aab må derfor aldrig stå i newHero.
   2. Ørkenen: første fjende lærer slaget, den næste rullet, flokken evnen.
   3. Belønninger: et våben, der ser nyt ud, et stykke udstyr for hvert lys, aldrig længe uden noget bedre, og en legendarisk ting fra den første boss.
   4. Bosser: første gang møder man en boss med få, tydelige angreb (FOERSTE), og hver fase bygger ét oven på. Når den er fældet én gang, er den sig selv. Falder man, står der, hvad der ramte, og hvad man gør ved det.
   5. Næste mål: naestMaal() er den ene ting, der er tættest på.
   6. Segl: kister, man kan se fra vejen, men først kan åbne senere (SEGL). */
const LAER={ro:25,fri:9,stille:3,ny:12,laengst:8,nyt:7,                  // sekunder mellem to gaver, så langt væk skal fjenderne være, og så mange niveauer bagefter kommer en gave uden besked. ny: under dette niveau venter beskeder på tur. laengst: så mange sekunder venter en gave højst på, at nogen har talt ud. nyt: så længe går der på et nyt sted, før der kommer en
  uheld:200,uheldTil:12,uheldSent:120,             // sekunders kamp uden noget bedre, før det næste drab giver det, til hvilket niveau, og hvor længe bagefter
  rul:{liv:.8,skade:.3,slo:1.1},maal:14};          // vogteren i ørkenen, og hvor længe det samme mål bliver stående
const kan=id=>!H||!H.aab||!!H.laan||!!H.hop||!!H.aab[id];
/* det, der én gang er vist i menuen eller på skærmen, bliver der. H.aab husker det, så en regel, der ikke længere passer, aldrig kan tage noget væk igen */
const bliver=(id,nu)=>{if(!H||!H.aab||H.laan||H.hop||H.aab[id])return true;if(!nu)return false;H.aab[id]=1;return true};
/* fanerne i menuen kommer, når der er noget i dem. Evnerne er der fra det første point, og den fane, man står i, er der altid */
const faneKan=k=>k==='tree'||k==='char'||k==='quest'||k==='builds'?bliver('fane_'+k,k===tab||(k==='tree'?kan('evner')||H.lvl>1||H.sp>0:k==='char'?H.lvl>3:k==='builds'?H.lvl>=BUILDS.fra:G.area!=='start')):true;
const udenFjender=()=>!G.foes.some(e=>e.hp>0&&e.awake&&!e.passive&&!e.friend&&dist(e,G.p)<LAER.fri);
/* ---------- Ro på skærmen for en ny helt ---------- */
/* de første niveauer beder kun én ting om opmærksomhed ad gangen. besked() er en besked, der kan vente (en bedrift, en prøvesten): den kommer, når skærmen er stille (laer_ui.js).
   her: beskeden hører til stedet og bortfalder, når man går. Det, man skal vide nu (bytte, niveau, en fjendes kneb, en låst port), bruger stadig toast() */
const nyHelt=()=>!!H&&!!H.aab&&!H.laan&&!H.hop&&H.lvl<LAER.ny;
function besked(a,b='',c='',t=0,her=0){if(nyHelt()&&window.beskedVent)beskedVent([a,b,c,t],her);else toast(a,b,c,t)}
/* en linje, der kun giver mening, hvor man er. Går man videre, tier den i stedet for at følge med ind på det næste sted */
function taleHer(who,face,text,now){tale(who,face,text,now);for(const l of tales)if(text.split('\n').includes(l.t))l.her=1}
const harTing=f=>[...H.bag,...Object.values(H.gear)].some(i=>i&&f(i));
/* id, navn, én sætning, billede, knappen, der lyser, niveauet det følger, og hvad der ellers åbner det. hjem: den hører til i lejren og kommer først, når man er der og kan bruge den */
const GAVER=[
  {id:'rul',n:'Rul',d:'Kom væk, når gulvet bliver rødt',ic:'wind',at:'bDash',lv:2},
  {id:'evner',n:'Nye evner',d:'Hvert niveau giver et point til en evne',ic:'tree',at:'port',lv:2},
  {id:'ult',n:'Ultimativ evne',d:'Den fyldes, når du slår. Nu er den klar',ic:'sun',at:'s3',lv:3,giv(){H.ult=100}},
  {id:'smed',n:'Broks esse',d:'Smeden i lejren gør dit udstyr stærkere for guld',ic:'hammer',at:'',lv:4,naar:()=>((H.q.n1||{}).n||0)>0},
  {id:'portal',n:'Portal hjem',d:'Gå hjem og sælg, og kom tilbage til samme sted',ic:'portal',at:'hjemB',lv:4,naar:()=>iTasken()>BAL.bag*.7},
  {id:'parade',n:'Parade',d:'Tryk lige før et slag, så vakler fjenden',ic:'bash',at:'bGuard',lv:4},
  {id:'sten',n:'Ædelsten',d:'Sæt dem i huller i dit udstyr. Her er den første',ic:'orb',bil:'rubin',at:'port',lv:5,naar:()=>harTing(i=>i.k==='gem'&&!isRune(i)),
    giv(){if(!harTing(i=>i.so&&i.so.includes(null))&&H.gear.w)(H.gear.w.so=H.gear.w.so||[]).push(null);if(!harTing(i=>i.k==='gem'))drop(G.p,{item:makeGem(H.lvl)})}},
  {id:'byg',n:'Bygmesteren',d:'Grethe i lejren kan bygge smedjen, torvet og kroen større for guld',ic:'byg',at:'',lv:5,hjem:1},
  {id:'kiste',n:'Din kiste',d:'Gem dine bedste ting i kisten ved bålet i lejren',ic:'kiste',at:'',lv:6,hjem:1},
  {id:'bog',n:'Monsterbogen',d:'Den husker alt, du fælder. Se under Opgaver',ic:'quest',at:'port',lv:6},
  {id:'fund',n:'Dagens fund',d:'Ylva har fået noget sjældent hjem i lejren',ic:'moent',at:'',lv:7,hjem:1},
  {id:'hjul',n:'Lykkehjulet',d:'Skæve Sune i lejren lader dig satse guld. Det er svært at vinde',ic:'hjul',at:'',lv:8,hjem:1},
  {id:'runer',n:'Runer',d:'To runer i det rigtige udstyr bliver til et ord. Spørg Brok',ic:'rune',bil:'ild',at:'',lv:9,naar:()=>H.boss.boss||harTing(i=>i.k==='gem'&&isRune(i)),giv(){if(!harTing(i=>i.k==='gem'&&isRune(i)))drop(G.p,{item:makeRune()})}},
  {id:'form',n:'Skikkelser',d:'Fæld nok af en slags, så kan du blive til den. Se under Evner',ic:'skull',at:'port',lv:10,naar:()=>Object.keys(SKIKK).some(harForm)},
  {id:'terning',n:'Den sorte terning',d:'Læg gamle ting i den ved bålet i lejren, og prøv dig frem',ic:'terning',at:'',lv:10,hjem:1},
  {id:'kraft',n:'Broks bog',d:'Han kan flytte kraften fra en legendarisk ting til en anden',ic:'quest',at:'',lv:11,naar:()=>harTing(i=>i.q===4)&&H.lvl>5},
  {id:'ny',n:'Smed nyt',d:'Brok kan nu lave udstyr til dig fra bunden',ic:'hammer',at:'',lv:12},
  {id:'dag',n:'Dagens prøve',d:'Tove har tre etager til dig, og de er nye hver dag',ic:'map',at:'',lv:13}];
let gaveT=0;
/* alt åbent: for den, der kender spillet, eller vil have det hele med det samme */
const aabnAlt=()=>{delete H.aab;persist()};
function skaenk(g){H.aab[g.id]=1;const stille=H.lvl>=g.lv+LAER.stille;if(g.giv)g.giv();gaveT=stille?LAER.ro-1:0;if(!stille){SFX.rare(3);ring(G.p.x,G.p.y,2.2,[1,.75,.3],0xffc060,1,.6);window.gaveVis&&gaveVis(g)}ev('gave',g);persist();return g}
function naesteGave(){return GAVER.find(g=>!H.aab[g.id]&&(!g.hjem||G.area==='camp')&&(H.lvl>=g.lv||g.naar&&g.naar()))}
const beginL=window.onBegin;window.onBegin=fresh=>{if(fresh){H.aab={};DB.tips=DB.tips&&DB.tips.off?{off:1}:{}}gaveT=LAER.ro-6;return beginL?beginL(fresh):false};
/* sten og runer falder først, når man ved, hvad de er */
const dropLa=drop;drop=function(o,it){const i=it.item;if(i&&i.k==='gem'&&H.aab&&!kan(isRune(i)?'runer':'sten'))it={gold:Math.round(12*(1+.6*H.lvl))};return dropLa(o,it)};
/* Broks esse er kold, til man har brug for den. Er gaven fortjent, men ikke nået frem, fordi skærmen har været optaget, tænder han den, når man taler med ham: historien går gennem ham (m5) og må aldrig vente på en besked */
const talkL=window.talkTo;window.talkTo=u=>{const g=u.id==='brok'&&!kan('smed')&&GAVER.find(g=>g.id==='smed');if(g&&(H.lvl>=g.lv||g.naar())){H.aab.smed=1;ev('gave',g);persist()}if(u.id==='brok'&&!kan('smed')&&!u.quest){tale('Brok','brok','Essen er kold. Sluk et af de sorte lys derude, så tænder jeg den for dig.',1);return true}return talkL(u)};

/* ---------- En evne læres under Evner i menuen ---------- */
function laerEvne(id){const k=C.sk.find(s=>s.id===id);if(!kanLaeres(k))return false;H.sp--;H.sk[id]=(H.sk[id]||0)+1;if(k.use&&H.sk[id]===1&&!H.slots.includes(id)){const i=H.slots.indexOf(null);if(i>=0)H.slots[i]=id}if(!H.sp)delete H.traeNy;traeHusk(id);SFX.lvl();return true}
/* evnen, hvis den kan ligge på en knap */
const kanTraekkes=id=>{const k=id&&C.sk.find(s=>s.id===id);return k&&k.use&&H.sk[id]?k:null};
/* lægger evnen på knap i. Lå den på en anden knap, bytter de to plads, så der ikke bliver et hul */
function laegEvne(id,i){if(!kanTraekkes(id)||!(i>=0&&i<3)||H.slots[i]===id)return false;const fra=H.slots.indexOf(id),ud=H.slots[i];H.slots[i]=id;if(fra>=0)H.slots[fra]=ud;persist();return true}

/* ---------- Belønninger i den første time ---------- */
/* noget, der er bedre end det, man har på. Aldrig et våben, der ligner det gamle */
function bedre(lv,k){let b=null;for(let n=0;n<30;n++){const sent=lv>LAER.uheldTil+1,i=fundOp(makeItem(lv,{k:k||pick(['w','h','a','g','b','m','r']),q:sent?n<18?2:3:n<18?1:2}));if(!egen(i)||!(sent?rigtigGod(i):better(i)))continue;b=i;if(i.k!=='w'||!H.gear.w||i.ic+i.q!==H.gear.w.ic+H.gear.w.q)break}return b}
/* første våben i ørkenen: helst en anden form end det, man har i hånden, og altid sjældent, så klingen og lyset er et andet */
function nytVaaben(lv){let i;for(let n=0;n<24;n++){i=makeItem(lv,{k:'w',q:2});if(!H.gear.w||(n>9||i.ic!==H.gear.w.ic)&&better(i))break}return i}
const LYSGAVE=['a','h','g'];
const progLa=progress;progress=function(q,n){const f=(H.q[q.id]||{}).n||0;progLa(q,n);const nu=(H.q[q.id]||{}).n||0;if(H.aab&&q.id==='n1'&&nu>f&&nu<=3){const i=bedre(H.lvl+1,LYSGAVE[nu-1]);if(i)drop(G.p,{item:i})}};
let uheldT=0;
HOOK.push((t,d)=>{if(!H||H.laan||!G.p||!H.aab)return;
  if(t==='build'&&nyHelt()){gaveT=Math.min(gaveT,LAER.ro-LAER.nyt);return}   // et nyt sted får lov at være det eneste nye
  if(t==='tick'){
    if(G.mode!=='play'||G.p.dead)return;gaveT+=d;if(!G.safe&&!udenFjender())uheldT+=d*fundK(G.lv);
    if(gaveT>=LAER.ro&&!/^(bane|start)$/.test(G.area)&&!roEdda()&&(!window.skaermRo||skaermRo(gaveT>LAER.ro+LAER.laengst))&&every('gave',.5)&&udenFjender()&&!(G.boss&&G.boss.awake)&&!(typeof kortT!=='undefined'&&kortT>0)){const g=naesteGave();if(g)skaenk(g)}return}
  if(t==='item'&&d&&d.k!=='gem'&&(H.lvl>LAER.uheldTil?rigtigGod(d):better(d))){uheldT=0;return}
  if(t==='kill'&&uheldT>(H.lvl>LAER.uheldTil?LAER.uheldSent:LAER.uheld)&&!d.boss&&!iStart()&&fundK(d.lv||G.lv)>=1){const i=bedre(Math.max(H.lvl,d.lv||1)+1);if(i){uheldT=0;drop(d,{item:i})}return}
  // den første boss har altid en legendarisk ting med
  if(t==='boss'&&!H.aab.sagn){H.aab.sagn=1;if(!G.loot.some(l=>l.item&&l.item.q===4))drop(d,{item:makeItem(Math.max(H.lvl,d.lv||1),{q:4})})}});

/* ---------- Ørkenen lærer én ting ad gangen ---------- */
function sandVogter(){const s=G.st;if(!s||s.vogter)return;const e=foe('brute',29.5,28.5,{born:1.1,awake:1});e.hp=e.max*=STARTT.liv*LAER.rul.liv;e.dmg*=LAER.rul.skade;e.name='';s.vogter=e;SFX.crack();burst(e,18,['#e0b37a','#8d8478'],2.6,30);GFX.stoev&&GFX.stoev(e.x,e.y,1)}
const gaaL=gaa;gaa=function(q){if(iStart()&&G.st&&G.st.vogter&&G.st.vogter.hp>0&&G.st.flok.every(e=>e.hp<=0)){if(!q.sagt||G.t-q.sagt>6){q.sagt=G.t;toast('','De døde holder på dig')}return}return gaaL(q)};
HOOK.push((t,d)=>{if(!H||H.laan||!iStart()||!G.st)return;const s=G.st;
  if(t==='kill'&&d===s.en){later(2.2,sandVogter,1);return}
  if(t!=='tick')return;
  if(!s.vogter&&s.en.hp<=0&&G.p.y<29.5){sandVogter();return}
  const e=s.vogter;if(!e||e.hp<=0)return;
  if(H.aab&&!H.aab.rul&&!(e.born>0))skaenk(GAVER[0]);
  // første gang den løfter armen, går tiden langsomt, så man når at se ringen og rulle
  if(!s.langsom&&e.wind>0&&dist(e,G.p)<4){s.langsom=1;slo=LAER.rul.slo}});

/* ---------- Bosser, man kan lære ---------- */
TRAEK.slag1={v:1.5,klip:'ring',start(e,g){varsl(e,{x:g.x,y:g.y,r:2.5,skade:1})},slut(e){SFX.boom();shake=Math.max(shake,8)},aaben:1.2};
/* første gang: ét tydeligt angreb, og så ét mere for hver fase. Replikkerne er de samme som ellers */
const FOERSTE={
  boss:[['slag1'],['slag1','klokke'],['slag1','klokke','vifte']],
  demon:[['hug','tramp'],['hug','storm','tramp'],['storm','revner','hug','ildregn']],
  stemme:[['leslag','kugler'],['leslag','spejle','kugler'],['leslag','stilhed','kugler','klokke3']],
  moder:[['bid'],['bid','spyt']],
  hald:[['hug'],['hug','tramp','storm']],
  skygge:[['snit'],['snit','knive','spring']]};
const LETAABEN={moder:{bid:1},hald:{hug:1,tramp:1},skygge:{snit:.9},demon:{hug:.9,tramp:1.1},stemme:{leslag:1}};   // så længe er den åben efter angrebet
const letBoss={},laererBoss=e=>!!(H&&e&&FOERSTE[e.k]&&!(H.boss||{})[e.k]&&!(H.dif>0)&&H.grad!=='bone'&&G.area!=='bane');
window.laerBoss=e=>{if(!laererBoss(e))return null;const B=BOSS[e.k];return letBoss[e.k]||(letBoss[e.k]={...B,aaben:{...B.aaben,...LETAABEN[e.k]},faser:FOERSTE[e.k].map((t,i)=>({...B.faser[Math.min(i,B.faser.length-1)],t}))})};
/* ét råd for hvert angreb. Det samme råd vises, første gang bossen bruger det, og når det er det, der fældede en */
const RAAD={
  slag1:'Gå ud af den røde ring. Bagefter er den åben',klokke:'Gå først ud af ringen og så ind til den igen',klokke2:'Gå helt ind til den, og løb så ud',klokke3:'Ringen vokser. Følg efter den indad',
  vifte:'Stil dig mellem de røde streger',knive:'Stil dig mellem de røde streger',fej:'Gå om bag den, når den løfter armen',hug:'Gå om bag den, når den løfter armen',bid:'Gå om bag den, når den krummer sig',
  leslag:'Gå helt ind til den. Inderst rammer den ikke',tramp:'Løb væk fra den, til begge ringe er brugt',storm:'Gå til siden. Løber den ind i en mur, er den åben',storm2:'Gå til siden to gange. Den kommer igen',
  snit:'Gå til siden, når stregen kommer',spring:'Gå ud af ringen. Dér lander den',kugler:'Kuglerne følger dig. Rul forbi dem',spyt:'Bliv ved med at gå, så rammer det ikke',
  revner:'Stil dig mellem de røde streger',ildregn:'Bliv ved med at gå, til det holder op',klokker:'Bliv ved med at gå, til det holder op',straaler:'Stil dig mellem strålerne, og flyt dig så ét skridt',straaler2:'Stil dig mellem strålerne, og følg dem rundt',
  spejle:'To af dem er billeder. De falder for ét slag',stilhed:'Løb ind i lyset. Kun dér er du i sikkerhed',hvirvl:'Løb væk, til den holder op med at snurre',grave:'Fæld dem, den kalder på, først',aeg:'Fæld dem, den kalder på, først',spind:'Gå helt ind til den. Inderst rammer den ikke'};
const RAADE={gulv:'Ild og fælder gør ondt, så længe du står i dem',skud:'Gå til siden, når nogen sigter på dig',roedt:'Rødt på gulvet betyder flyt dig, før ringen er fuld',flok:'Lok dem til dig få ad gangen, så de ikke står om dig'};
HOOK.push((t,e)=>{if(t!=='varsel'||!H||H.laan||!laererBoss(e)||!RAAD[e.mode]||DB.tips&&DB.tips.off)return;const K=G.raadVist||(G.raadVist={});if(K[e.mode])return;K[e.mode]=1;toast('',RAAD[e.mode],'#ffd75e',5)});
HOOK.push(t=>{if(t==='build')G.raadVist=G.ramt=G.kilde=null});

/* ---------- Hvad ramte dig? ---------- */
/* game.js lægger zonen eller skuddet i G.kilde lige før slaget. Det sidste, der gjorde ondt, står i G.ramt */
const hurtL=hurt;hurt=function(d,from,src){const k=G.kilde,p=G.p,h=p.hp;G.kilde=null;const e=from||k&&k.af||null,r={e,n:k&&k.n||e&&e.boss&&(e.loeb?'storm':e.snur>0?'hvirvl':'')||'',src:src==='gulv'?'gulv':k&&k.vx!==undefined?'skud':k?'roedt':'slag',om:G.foes.filter(q=>q.hp>0&&q.awake&&dist(q,p)<3).length,pots:H.pots};
  const f=G.ramt;G.ramt=r;hurtL(d,from,src);if(p.hp>=h)G.ramt=f};
/* [hvem eller hvad, hvad man gør ved det] */
function doedRaad(){const r=G.ramt;if(!r)return null;const e=r.e,hvem=e?e.name||e.T.n:r.src==='gulv'?'noget på gulvet':r.src==='skud'?'et skud':'noget rødt på gulvet';
  const raad=r.n&&RAAD[r.n]||r.src==='gulv'&&RAADE.gulv||!(e&&e.boss)&&r.om>4&&RAADE.flok||e&&!e.boss&&BOG[e.k]&&BOG[e.k][2]||RAADE[r.src]||RAADE.roedt;
  return{hvem,raad,pots:r.pots}}

/* ---------- Det næste mål ---------- */
/* hvert bud er [hvor tæt på, 0 til 1, og teksten]. Det tætteste vinder og bliver stående lidt, så linjen ikke hopper */
function maalBud(){const L=[],x=clamp(H.xp/naeste(),0,1),nx=H.lvl+1;
  for(const s of SEGL)if(!(H.segl||{})[s.id]&&seglKlar(s)&&(H.sted||{})[s.a])L.push([1.2,`Et segl i ${AREAS[s.a].n} kan brydes nu`,'segl']);
  if(kan('smed')&&H.gear.w&&(H.gear.w.up||0)<upMax()){const p=PRIS.op(H.gear.w),m=p[0]-H.gold;if(m<=0){if(raad(p))L.push([.95,'Du har råd til et bedre våben hos Brok','guld'])}else if(H.gold/p[0]>.35)L.push([H.gold/p[0]*.9,`${fmt(Math.ceil(m/5)*5)} guld til et bedre våben`,'guld'])}
  if(nx<=MEST.top){const ny=H.lvl===ULT[H.cls].lv-1?'Ultimativ evne':vejKommer(nx)?vejKommer(nx):C.sk.some(s=>s.use&&!s.vej&&!H.sk[s.id]&&TIER[s.t]===nx&&!traeMangler(s))?'Ny evne':(H.aab&&GAVER.find(g=>!H.aab[g.id]&&!g.hjem&&g.lv===nx)||{}).n;
    if(ny)L.push([.45+x*.5,`${ny} på næste niveau`,'niv']);else if(x>.5)L.push([x*.8,`${Math.ceil((1-x)*100)} % til niveau ${nx}`,'niv'])}
  if(kan('form'))for(const k in SKIKK){const n=SKIKK[k].fra[1],f=formTal(k);if(n>1&&f>=n/2&&f<n)L.push([.5+f/n*.4,n-f===1?`1 drab til en ny skikkelse`:`${n-f} drab til en ny skikkelse`,'form'])}
  return L.sort((a,b)=>b[0]-a[0])}
let mlSidst=null;
function naestMaal(){if(!H||H.laan||H.hop||!G.p||/^(start|bane|dag)$/.test(G.area)||G.boss&&G.boss.awake)return'';const B=maalBud(),b=B[0],s=mlSidst;if(!b){mlSidst=null;return''}
  if(s&&s.h===H&&G.t>=s.t&&G.t-s.t<LAER.maal){const q=B.find(q=>q[2]===s.k);if(q)return q[1]}mlSidst={h:H,k:b[2],t:G.t};return b[1]}

/* ---------- Segl: kister, man ser, før man kan åbne dem ---------- */
/* hver står fast ved vejen i sit land. lv: niveauet, der bryder den. k: bossen, der skal være faldet */
const SEGL=[{id:'mark1',a:'mark',x:25,y:48,lv:5},{id:'mark2',a:'mark',x:39,y:28,k:'boss'},{id:'skov',a:'skov',x:31,y:41,k:'hald'},{id:'slagge',a:'slagge',x:43,y:22,k:'demon'},{id:'kyst',a:'kyst',x:32,y:43,k:'ysra'},{id:'vidde',a:'vidde',x:31,y:27,k:'lytter'}];
const seglKlar=s=>s.lv?H.lvl>=s.lv:!!(H.boss||{})[s.k],seglOrd=s=>s.lv?`Seglet brydes, når du er niveau ${s.lv}`:`Seglet brydes, når ${FOES[s.k].n} er faldet`;
/* den nærmeste frie plads ved punktet, med luft hele vejen rundt */
function seglPlads(s){let b=null,m=99;for(let j=-7;j<=7;j++)for(let i=-7;i<=7;i++){const x=s.x+i,y=s.y+j,d=Math.hypot(i,j);if(d>=m||iVand(x+.5,y+.5))continue;let fri=1;for(let v=-1;v<=1&&fri;v++)for(let u=-1;u<=1;u++)if(G.g[(y+v)*N+x+u]!==1)fri=0;if(!fri||!G.naas[y*N+x])continue;const o={x:x+.5,y:y+.5};if([...G.gates,G.way,...G.plads,...G.chests,...G.shrines,...G.things,...G.npcs].some(q=>q&&dist(q,o)<2.2))continue;m=d;b=o}return b}
function seglStil(){for(const s of SEGL)if(s.a===G.area&&!(H.segl||{})[s.id]){const o=seglPlads(s);if(!o)continue;const c={...o,open:0,r:Math.PI/4,segl:s,laas:!seglKlar(s)};G.chests.push(c);G.lights.push({x:o.x,y:o.y,r:5,i:1.1,c:'cold'});G.hs&&G.hs.push(o);G.pots=G.pots.filter(q=>dist(q,o)>1.4)}}
HOOK.push((t,d)=>{if(!H||H.laan||!G.p)return;
  if(t==='build'){if(G.land)seglStil();return}
  if(t==='level'||t==='boss'){for(const s of SEGL)if(!(H.segl||{})[s.id]&&(H.sted||{})[s.a]&&(s.lv?t==='level'&&s.lv===H.lvl:t==='boss'&&s.k===d.k&&H.boss[s.k]===1))later(3,()=>toast('Et segl er brudt',`Kisten i ${AREAS[s.a].n} kan åbnes nu`,'#ffd75e',6))}
  if(t==='tick'&&G.land)for(const c of G.chests)if(c.segl&&!c.open){c.laas=!seglKlar(c.segl);if(c.laas&&dist(c,G.p)<1.7&&!(G.t-(c.sagt??-99)<9)){c.sagt=G.t;SFX.ui&&SFX.ui();toast('Forseglet kiste',seglOrd(c.segl),'#c79bff',5)}}
  if(t==='chest'&&d.segl){(H.segl=H.segl||{})[d.segl.id]=1;const lv=H.lvl+1;drop(d,{item:d.segl.lv?H.aab&&bedre(lv)||makeItem(lv,{q:2}):makeItem(lv,{q:4})});for(let i=0;i<4;i++)drop(d,{gold:Math.round(rnd(8,14)*(1+.9*H.lvl))});if(!d.segl.lv)drop(d,{item:makeRune()});SFX.rare(4);ring(d.x,d.y,3,[.7,.45,1],0xa070ff,1,.7);persist()}});
