/* DREADFALL: opgaver, man har lyst til at følge. Reglerne for selve opgaverne ligger i quests.js.
   1. Fokus: man følger én opgave ad gangen (H.fokus, ellers historien). Skærmen, pilen på jorden og ruten på kortet viser kun den. Et tryk på linjen skifter.
   2. Højst tre i alt: historien tæller som én, så der er plads til to sideopgaver ved siden af den, og tre, når historien er slut (sideMaks). Har en helt flere fra før, bliver resten lagt til side (H.q[id].vent) med alt, hvad de er nået til, og kommer selv frem igen, når der er plads. Den, man selv lægger til side (selv), bliver liggende, til man tager den frem.
   3. Nye opgaver dukker op ude i verden, én ad gangen: en seddel på et lig, et sendebud eller et sendebud i nød. Man går forbi, hvis man ikke vil.
   4. Ruten: fokusMaal() finder målet ud fra det, spillet selv ved (G.markers, G.gates, G.exit), aldrig ud fra faste steder. Landene må gerne ændre sig.
   5. Belønninger: LOEN er historiens. Sideopgaver giver altid noget, der gør helten stærkere, passer til klassen eller flytter en ny person ind i lejren. Aldrig kun guld.
   6. Slutningen (afslut): lys, lyd og belønning, dér hvor man står. Det, man ser, ligger i klaret() i fokus_ui.js. */
const FOKUS={maks:3,                                  // så mange opgaver ad gangen i alt, historien talt med
  bud:{foerst:30,ro:75,efter:18,fra:9,til:17,frit:7}, // sekunder, før det første dukker op, mellem to, og efter en klaret opgave. Hvor langt fra helten, og så langt væk skal fjenderne være
  felt:3,rute:.3,vej:2,jord:3};                       // sekunder mellem at ruten regnes helt forfra, og at den rettes til. Hvad et skridt koster på hovedvejen og ved siden af den

/* ---------- Farverne ----------
   De følger bannerne over folk (maerker.js): historien er rødt stof med guld, sideopgaver er blåt stof med lyseblåt. Det gælder overalt: siderne i menuen, linjen på skærmen, kortene, verdenskortet og beskederne.
   c er tegn og tekst (aldrig rød, for rød tekst er fare), m den mørke flade, s stoffet, l er tekst på en mørk flade. fokus_ui.js giver dem videre til style.css som --hist og --side. Farverne må ikke være de samme som portalernes (PORTF) eller sjældenhedens (QC) */
const OPGF={hist:{c:'#ffd23e',m:'#46090a',s:'#76150f',l:'#ffe6a0'},side:{c:'#8fd0ff',m:'#0b2849',s:'#194d85',l:'#cfe9ff'}};
const opgSlags=q=>STORY.includes(q)?'hist':'side',opgC=q=>q?OPGF[opgSlags(q)].c:OPGF.hist.c;

/* ---------- Hvem følger man, og hvem venter ---------- */
const iHist=()=>storyOn()&&mainQ()?1:0,sideMaks=()=>FOKUS.maks-iHist(),iGang=()=>iHist()+active().length;
const fyldt=()=>active().length>=sideMaks(),ventende=()=>SIDE.filter(q=>{const s=H.q[q.id];return!!s&&s.s===1&&s.vent}).sort((a,b)=>H.q[a.id].vent-H.q[b.id].vent);
const foelgbare=()=>{const m=storyOn()&&mainQ();return[...(m?[m]:[]),...active()]};
const fokusQ=()=>{if(!H||!H.q)return null;const L=foelgbare();return L.find(q=>q.id===H.fokus)||L[0]||null};
function foelg(q){H.fokus=q&&!STORY.includes(q)?q.id:null;ruteT=-99;goal()}
/* næste opgave på listen. Er der kun én, giver den falsk */
function skiftFokus(){const L=foelgbare();if(L.length<2||!G.goal||G.hold)return false;foelg(L[(L.indexOf(fokusQ())+1)%L.length]);return true}
const ventNr=()=>1+Math.max(0,...SIDE.map(q=>(H.q[q.id]||{}).vent||0));
function laegTilSide(q,selv){const s=qs(q.id);s.vent=ventNr();if(selv)s.selv=1;if(H.fokus===q.id)H.fokus=null;ruteT=-99;goal();marks();persist()}
const vigerFor=()=>{const A=active();return A.find(a=>a.id!==H.fokus)||A[0]};   // den, der viger, når der er fuldt: helst ikke den, man følger
function tagFrem(q){if(fyldt())laegTilSide(vigerFor());delete qs(q.id).vent;delete qs(q.id).selv;if(G.g)place(q);if(q.a)foelg(q);goal();marks();persist()}
/* en opgave, man siger ja til. Har den et sted, følger man den med det samme. Ellers bliver den bare løst undervejs */
function tagOpgave(q){const s=qs(q.id);s.s=1;s.n=0;delete s.nej;if((q.foerst||q.land)&&active().length>sideMaks()){const A=active().filter(a=>a!==q);laegTilSide(A.find(a=>a.id!==H.fokus)||A[0])}if(fyldt()&&!active().includes(q)||active().length>sideMaks())s.vent=ventNr();else if(q.a)foelg(q);toast('Ny opgave',q.n,opgC(q));if(q.ev==='gear'&&q.ok())progress(q);goal();marks();if(G.g)place(q);persist()}
/* helte fra før grænsen: de to, man er nået længst med, bliver, og resten venter. Folk, der allerede er reddet, giver ingen opgave */
function sorter(){for(const q of SIDE)if(q.folk&&folk(q.folk)&&!qdone(q.id))H.q[q.id]={s:3,n:0,h:1,forbi:1};
  const A=active();if(A.length>sideMaks()){const naaet_=q=>Math.min(1,qs(q.id).n/need(q)),B=A.map((q,i)=>[naaet_(q),-i,q]).sort((a,b)=>b[0]-a[0]||b[1]-a[1]).slice(sideMaks());let n=ventNr();for(const[,,q]of B)qs(q.id).vent=n++;toast('',B.length===1?'1 opgave er lagt til side, til der er plads':B.length+' opgaver er lagt til side, til der er plads','#ffd75e',6)}
  if(H.fokus&&!active().some(q=>q.id===H.fokus))H.fokus=null}

/* ---------- Hvilken opgave passer nu ---------- */
/* lavt tal er godt: stedets niveau er tæt på heltens, man har været der, og man har ikke lige sagt nej */
const passer=q=>{const s=H.q[q.id]||{},F=q.a&&AREAS[q.a].floors[q.f];return(F?Math.abs(F.lv-H.lvl)+(F.lv>H.lvl+3?12:0)+(naaet(landAf(q.a))?0:6):3)+(s.nej||0)*20-(q.foerst?50:0)};
/* de opgaver i lejren, der får et blåt udråbstegn: ikke flere, end der er plads til */
const budNu=()=>fyldt()?SIDE.filter(q=>q.foerst&&canTake(q)).slice(0,1):[...new Set(SIDE.map(q=>q.who))].flatMap(offers).sort((a,b)=>passer(a)-passer(b)).slice(0,sideMaks()-active().length);

/* ---------- Belønninger ---------- */
/* historien: et evnepoint, udstyr til klassen, sten eller et stærkere våben. sp: evnepoint. up: våbnet forstærkes */
const LOEN={n1:{item:it(2,'w')},m1:{gem:1,pots:2},m2:{sp:1},m3:{item:it(2,'a')},m4:{item:it(3)},m5:{up:1},n2:{sp:1},n3:{item:it(2,'r')},m6:{gem:2},m7:{item:it(3)},m8:{item:it(3,'w')},m9:{item:it(4)},
  h1:{gem:2},h2:{sp:1},h3:{item:it(3)},h4:{up:1,gem:1},h5:{item:it(3)},h6:{item:it(4)},i1:{gem:2},i2:{sp:1},i3:{item:it(3)},i4:{up:1,gem:1},i5:{sp:1},i6:{item:it(4)}};
/* en ting som belønning er altid til heltens klasse og helst bedre end det, helten har på */
function loenTing(lv,o){let b=null;for(let n=0;n<30;n++){const i=fundOp(makeItem(lv,{q:o.q,k:o.k||(n<6&&R()<.4?'w':undefined)}));if(!egen(i))continue;if(better(i))return i;if(!b||score(i)-score(H.gear[slotFor(i)])>score(b)-score(H.gear[slotFor(b)]))b=i}return b||makeItem(lv,{q:o.q,k:'a'})}
/* åbner historien en vej, står den blandt belønningerne */
function aabner(q,r){for(const a in LAAS)if(q.type==='boss'&&LAAS[a].k===q.k)r.push('vejen til '+AREAS[a].n)}
/* seks opgaver, hvor belønningen er en ny person i lejren. De peger på fangerne, der allerede er i verden (FOLK) */
const REDNING={sigrid:['edda','Urtekonen','Sigrid gik ud efter urter og kom ikke hjem. De døde på Gravmarken har taget hende. Vi kunne bruge hende her i lejren.','Så er der endelig nogen, der kan koge andet end vand.'],
  ib:['brok','Manden med nøglerne','Gamle Ib har passet på alles kister i fyrre år. Nu sidder han fast i Den døde skov. Hent ham, før han giver nøglerne fra sig.','Han talte nøglerne to gange. De var der alle.'],
  vigga:['ylva','Kortmageren','Vigga tegner kort over Slaggemarken. Jeg har ikke fået et i tre uger. Det ligner hende ikke. Find hende.','Hun er allerede i gang med et nyt.'],
  kaare:['tove','Fire mod én','Kåre skylder mig en jagt. Han gik ind på Vandfaldsbroen og kom ikke ud. Få ham med hjem.','Han siger, at han havde styr på det. Det havde han ikke.'],
  odd:['aske','Stenhuggeren','Odd huggede vores helgener. Nu holder de ham i Klagegangen og vil have et andet ansigt. Få ham ud.','Han ser på stenene igen. Det er et godt tegn.'],
  liv:['edda','Den, der tier','Liv synger, så man glemmer mørket. Hun sidder på Slaggebroerne og tier, fordi Stemmen beder hende synge. Hent hende hjem.','Hør. Hun synger. Det er længe siden, her lød sådan.']};
nyeOpgaver(...Object.entries(REDNING).map(([k,[who,n,t,d]])=>({id:'f_'+k,who,n,t,d,type:'folk',folk:k,a:FOLK[k].a,f:FOLK[k].f,...(FOLK[k].a==='mark'?{}:{open:FOLK[k].a}),go:'Befri '+FOLK[k].n,r:{folk:k,gem:1,xp:1}})));
/* reglen for alle sideopgaver: guld, eliksirer og erfaring er noget ved siden af. Mangler der andet, kommer der en sjælden ting til klassen */
const loenOk=r=>!!(r.item&&r.item.q>=2||r.up||r.sp||r.folk);
for(const q of SIDE)if(q.r&&!loenOk(q.r))q.r={...q.r,item:it(2,q.r.item&&q.r.item.k)};
Q.y6.ch2[0][2]={gold:900,item:it(3)};

/* ---------- En god slutning, dér hvor man står ---------- */
function afslut(q,r){const p=G.p;SFX.rare(3);SFX.lvl();if(p){G.sejr={x:p.x,y:p.y,t:2.6};ring(p.x,p.y,4.6,[1,.78,.32],0xffc860,1,.9);burst(p,34,['#ffd75e','#fff2b0','#ffb84a'],3.6,46)}
  G.budT=Math.min(G.budT??1e9,G.t+FOKUS.bud.efter);if(H.fokus===q.id)H.fokus=null;ruteT=-99;if(window.klaret)klaret(q,r)}
/* perlen i slaggen: valget træffes på stedet ved at gå hen til det ene eller det andet. Går man sin vej, venter det i lejren */
function valgHer(q){const p=G.p,L=q.ch2.map((c,i)=>{let b=null,m=-1;for(let k=0;k<16;k++){const a=k/16*TAU,o={x:p.x+Math.cos(a)*2.3,y:p.y+Math.sin(a)*2.3};if(!open(o.x,o.y)||!walkable(p,o))continue;const v=i?Math.cos(a):-Math.cos(a);if(v>m||!b){m=v;b=o}}return b&&{...b,m:i?'chest':'candles',s:1,lab:c[0],valg:q.id,on(){G.things=G.things.filter(t=>t.valg!==q.id);tale(i?'':PPL[q.who].n,q.who,c[1],1);finish(q,c[2])}}});
  if(L.some(o=>!o)||dist(...L)<2)return tale('',q.who,fundLinje(q));for(const o of L)o.used=1;later(.8,()=>{for(const o of L)o.used=0},1);G.things.push(...L);tale('',q.who,q.lab+' er varm og tungere, end den ser ud. Hvad gør du med den?')}

/* ---------- Den næste opgave dukker op ude i verden ---------- */
Object.assign(PPL,{bud:{n:'Et sendebud',look:'cult',tint:[.36,.42,.5,.8]}});
const budHer=()=>!H.laan&&!G.safe&&!rolig()&&!G.F.boss&&!/^(start|bane|dag|revne)$/.test(G.area);
/* passer til stedet: målet er her, tingene falder her, eller den kan løses overalt */
const herNu=q=>q.a?q.a===G.area&&(G.land||q.f>=G.f)?-8:0:q.type==='drop'?G.F.mix.includes(q.k)?-6:9:/^(gear|forge|enter|floorDry)$/.test(q.ev)?9:-1;
function naesteBud(){const L=SIDE.filter(q=>canTake(q)&&!q.lejr&&!(q.a&&AREAS[q.a].floors[q.f].lv>H.lvl+3)&&!(q.ev==='forge'&&!kan('smed'))&&herNu(q)<9&&!(H.q[q.id]||{}).nej).sort((a,b)=>passer(a)+herNu(a)-passer(b)-herNu(b));return L.length?L[Math.min(L.length-1,ri(0,2))]:null}
/* et frit sted foran helten, helst langs den vej, man alligevel følger */
function budPlads(){const p=G.p,B=FOKUS.bud,F=ruteFelt(p),R_=ruteNu(),v=R_&&R_.v[Math.min(9,R_.v.length-1)],fra=v?Math.atan2(v.y-p.y,v.x-p.x):p.a,ting=[...G.things,...G.chests,...G.shrines,...G.npcs,...(G.gates||[]),...(G.plads||[]),...(G.hs||[]),G.way,G.exit].filter(Boolean);let b=null,m=1e9;
  for(let k=0;k<90;k++){const a=R()*TAU,d=rnd(B.fra,B.til),x=(p.x+Math.cos(a)*d|0)+.5,y=(p.y+Math.sin(a)*d|0)+.5,i=(y|0)*N+(x|0);if(x<2||y<2||x>N-2||y>N-2||F[i]<0||F[i]>d*FOKUS.jord*3.6||[0,1,-1,N,-N].some(j=>G.g[i+j]!==1)||iVand(x,y))continue;const o={x,y};if(ting.some(t=>dist(t,o)<2.4)||G.foes.some(e=>e.hp>0&&dist(e,o)<B.frit))continue;const w=Math.abs(Math.atan2(Math.sin(a-fra),Math.cos(a-fra)));if(w<m){m=w;b=o}}return b}
function budStil(q,slags){const c=budPlads();if(!c)return false;const g=PPL[q.who];slags=slags||pick(G.lv>2&&H.lvl>4?['lig','bud','noed']:['lig','bud']);
  const tag=(navn)=>{if(!canTake(q)||fyldt())return;G.bud=null;G.budT=G.t+FOKUS.bud.ro;SFX.talk();tagOpgave(q);tale(navn+' fra '+g.n,q.who,q.t,1)};
  if(slags==='lig'){const o={...c,m:'bones',s:1.2,lab:'Et lig med en seddel',on(){G.things=G.things.filter(t=>t!==o);SFX.item();tag('Seddel')}};G.things.push(o)}
  else{const n=npcAt('bud',c.x,c.y,'enc','Hør budskabet');n.mark='!';n.bud=1;if(slags==='noed')ambushQuiet(c,2);n.enc=()=>{if(G.foes.some(e=>e.hp>0&&dist(e,n)<6))return tale(n.n,'bud','Hjælp mig først! De er her stadig!',1);n.enc=()=>tale(n.n,'bud','Jeg finder selv hjem herfra.',1);n.mark='';tag('Bud');later(6,()=>{burst(n,12,'#c9d4e6',2);G.npcs=G.npcs.filter(x=>x!==n)},1)}}
  G.bud={x:c.x,y:c.y,q:q.id,slags};return true}
HOOK.push((t,d)=>{if(!H||!G.p)return;
  if(t==='build'){G.bud=G.sejr=null;G.budT=G.t+FOKUS.bud.foerst;ruteT=-99;return}
  if(t==='folk'){const q=Q['f_'+d];if(q&&!qdone(q.id)){if((H.q[q.id]||{}).s===1)finish(q,{gem:1,xp:1,folk:d});else H.q[q.id]={s:3,n:0,h:1,forbi:1}}goal();return}
  if(t!=='tick'||G.mode!=='play'||G.p.dead)return;
  if(G.sejr&&(G.sejr.t-=d)<=0)G.sejr=null;
  if(H.laan||!every('bud',.5)||fyldt())return;
  // først dem, der er lagt til side
  const w=ventende().find(q=>!qs(q.id).selv);if(w&&G.t>=(G.budT??0)-(G.safe?1e9:0)&&!G.foes.some(e=>e.awake&&!e.passive&&dist(e,G.p)<9)){delete qs(w.id).vent;place(w);toast('Tilbage på listen',w.n,opgC(w));G.budT=G.t+FOKUS.bud.ro;goal();marks();persist();return}
  if(w||G.bud||!budHer()||G.t<G.budT||G.hold||G.foes.some(e=>e.awake&&!e.passive&&dist(e,G.p)<9))return;
  const q=naesteBud();if(!q||!budStil(q))G.budT=G.t+12});

/* ---------- Målet ---------- */
const taettest=L=>{let b=null,m=1e9;for(const o of L){const d=dist(o,G.p);if(d<m){m=d;b=o}}return b};
const maerkeQ=m=>m.q||m.o&&m.o.q||m.e&&m.e.bounty||null,opgKort=m=>Q[maerkeQ(m)]?opgC(Q[maerkeQ(m)]):'#f4e6c4',iFokus=m=>{const k=maerkeQ(m),q=fokusQ();return!k||!!q&&k===q.id};
const udgang=()=>G.exit&&!(G.exit.wait>0)?G.exit:G.boss&&G.boss.hp>0?G.boss:null;
const levende=f=>taettest(G.foes.filter(e=>e.hp>0&&!e.passive&&!e.friend&&f(e)));
/* det nærmeste sted, man har været, hvor den slags fjende bor */
const hvorBor=k=>{const L=Object.keys(AREAS).filter(a=>(AREAS[a].floors||[]).some(f=>(f.mix||[]).includes(k))&&naaet(a)&&landAf(a)!=='camp'&&!/^(hule|revne|start)$/.test(a));return L.map(retning).find(Boolean)||null};
function maalFor(q){const a=q.type==='npc'&&askeHome()?'camp':q.a;
  if(a){if(a===G.area&&(q.f===G.f||G.land||G.safe)){if(q.type==='boss')return G.boss||udgang();const L=(G.markers||[]).filter(m=>maerkeQ(m)===q.id&&!(m.e&&m.e.hp<=0));if(L.length)return taettest(L);
      return q.type==='folk'?G.npcs.find(n=>n.fange===q.folk)||null:q.who&&G.safe?G.npcs.find(n=>n.id===q.who)||null:null}
    return G.land||G.safe?retning(a):udgang()}
  if(q.type==='drop')return G.safe?hvorBor(q.k):levende(e=>e.k===q.k)||(G.land?hvorBor(q.k):udgang());
  if(q.ev==='forge')return G.safe?G.npcs.find(n=>n.id==='brok')||null:retning('camp');
  if(q.ev==='enter')return G.area==='dyb'?udgang():retning('dyb');
  if(q.ev==='revne')return(G.gates||[]).find(g=>g.til==='revne')||(G.land?null:udgang());
  if(G.safe||q.ev==='gear')return null;
  if(q.ev==='chest')return taettest(G.chests.filter(c=>!c.open&&!c.laas))||udgang();
  if(q.ev==='shrine')return taettest(G.shrines.filter(s=>!s.used))||udgang();
  if(/^(kill|clean|comboHit)$/.test(q.ev))return levende(e=>q.ev!=='kill'||!q.ok||q.ok(e))||udgang();
  return udgang()}
function fokusMaal(){if(!G.p||!G.g)return null;if(G.hold)return G.hold.o;if(roEdda())return roEdda();
  // steder, der sætter deres egne mærker: begyndelsen, portalerne, prøverne og kæmperne
  if(H.laan||/^(start|bane|dag|revne|hule)$/.test(G.area)||G.kz)return taettest((G.markers||[]).filter(m=>!m.e||m.e.hp>0))||udgang();
  const q=fokusQ();return q?maalFor(q):G.safe?null:taettest((G.markers||[]).filter(m=>!m.e||m.e.hp>0))||udgang()}

/* ---------- Ruten ---------- */
/* hvor langt der er til m fra hvert felt. Hovedvejen er lidt billigere, så ruten hellere følger den. Priserne er små hele tal, så felterne tages i orden uden at blive sorteret */
function ruteFelt(m){const g=G.g,V=G.vejAf,D=new Int32Array(N*N).fill(-1),K=[[]],J=FOKUS.jord,s=(m.y|0)*N+(m.x|0),til=(k,v)=>{if(D[k]<0||v<D[k]){D[k]=v;(K[v]=K[v]||[]).push(k)}};
  til(s,0);if(g[s]!==1)for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++)if(g[s+j*N+i]===1)til(s+j*N+i,(Math.abs(i)+Math.abs(j))*J);
  for(let v=0;v<K.length;v++)for(const k of K[v]||[]){if(D[k]!==v)continue;const p=V&&V[k]===0?FOKUS.vej:J;for(const d of[1,-1,N,-N])if(g[k+d]===1)til(k+d,v+p*2);for(const[a,b]of[[1,N],[1,-N],[-1,N],[-1,-N]])if(g[k+a]===1&&g[k+b]===1&&g[k+a+b]===1)til(k+a+b,v+p*3)}
  return D}
/* punkterne fra helten til m, når D er ruteFelt(m). Bruges også til heltens eget mærke (landkort.js) */
function ruteVej(D,m){
  const p=G.p,L=[{x:p.x,y:p.y}];let c=(p.y|0)*N+(p.x|0);
  if(D[c]<0){let b=-1;for(const d of[1,-1,N,-N,N+1,N-1,-N+1,-N-1])if(D[c+d]>=0&&(b<0||D[c+d]<D[b]))b=c+d;if(b<0)return null;c=b}
  for(let n=0;n<400&&D[c]>0;n++){let b=c;for(const d of[1,-1,N,-N])if(D[c+d]>=0&&D[c+d]<D[b])b=c+d;for(const[a,q]of[[1,N],[1,-N],[-1,N],[-1,-N]])if(D[c+a+q]>=0&&D[c+a+q]<D[b]&&G.g[c+a]===1&&G.g[c+q]===1)b=c+a+q;if(b===c)break;c=b;L.push({x:c%N+.5,y:(c/N|0)+.5})}
  L.push({x:m.x,y:m.y});
  // hjørnerne rundes, så linjen er rolig at se på
  return L.map((q,i)=>{if(!i||i===L.length-1)return q;let x=0,y=0,n=0;const w=Math.min(3,i,L.length-1-i);for(let j=i-w;j<=i+w;j++){x+=L[j].x;y+=L[j].y;n++}return{x:x/n,y:y/n}});}
let ruteT=-99,ruteM=null,ruteF=null,ruteK=-1,ruteG=null,ruteFT=-99,ruteV=null;
/* {m: målet, v: punkterne fra helten til målet}, eller intet. Regnes højst et par gange i sekundet */
function ruteNu(){const t=G.t,p=G.p;if(!p)return null;if(ruteG===G.g&&t>=ruteT&&t-ruteT<FOKUS.rute)return ruteV;ruteT=t;const m=ruteM=fokusMaal();if(!m){ruteG=G.g;return ruteV=null}
  const k=(m.y|0)*N+(m.x|0);if(ruteG!==G.g||k!==ruteK&&t-ruteFT>.9||k!==ruteK&&!m.e&&!m.T||t<ruteFT||t-ruteFT>FOKUS.felt){ruteF=ruteFelt(m);ruteK=k;ruteG=G.g;ruteFT=t}
  const v=ruteVej(ruteF,m);return ruteV=v&&{m,v}}
