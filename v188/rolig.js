/* DREADKNELL: den rolige begyndelse og den røde tråd.
   En ny helt går fra ørkenen ad en kort, stille vej med udsigt til klostret, møder Edda ved lejrens port og kommer så ud på en Gravmark, der vokser i tre trin.
   H.rolig er sat fra ørkenen, til de tre sorte lys er slukket. Så længe venter hændelser, huler, sideopgaver, fremmede og de store veje. Den, der hellere vil slås end følge historien, kommer videre på antallet af fældede.
   Helte uden H.rolig mærker intet til det. Tallene står i ROLIG. */
const ROLIG={
  str:[[1,2],[3,3],[5,7]],                    // hvor mange der går sammen i hvert trin
  mix:[['skel','skel','imp'],['skel','skel','imp','archer'],['skel','imp','archer']],
  flokke:[8,9,13],lys:[2,3,6],                // antal flokke, og hvor mange der kommer op, når et lys går ud
  fald:[18,42,75],lvl:7,                      // så mange skal man fælde for næste trin uden at røre lysene. Det sidste åbner det hele
  veje:['kloster','rede','skov','lund'],syn:15,liv:.8,skade:.55,
  sol:{amb:[.86,.84,.98],fog:[.95,.8,.85],warm:1.15,maane:[1.1,.62,.42,.3],taage:.3,vaad:0,sne:0,lyn:0,ned:5,styrke:.65}};
const rolig=()=>!!H&&!!H.rolig&&!H.laan,iMark=()=>G.area==='mark'&&!!G.land,iVej=()=>!!G&&G.area==='start'&&G.f===2;
const roTrin=()=>{const k=H.roK||0,l=(H.q.n1||{}).n||0;return Math.min(2,Math.max(l,k>=ROLIG.fald[1]?2:k>=ROLIG.fald[0]?1:0))};

/* ---------- Hvorfor: én kort grund til hvert mål i historien ---------- */
const HVORFOR={
  n1:'Stemmen ser dig gennem dem.',m1:'Han så, hvordan Stemmen kom op.',m2:'De druknede spærrer vejen, til de får fred.',m3:'Klangen kan måske holde Stemmen nede.',
  m4:'Han gav Stemmen klokkens knebel.',m5:'Brok kan se, hvem der har smedet den.',n2:'De leder folk i ring, så ingen når smedjen.',n3:'Han taler for Stemmen og vogter vejen.',
  m6:'De viser, hvad Kharn smeder dernede.',m7:'De spærrer vejen ned til Kharn.',m8:'Han smeder en mund til Stemmen.',m9:'Du bærer knebelen. Nu vil den tale gennem dig.',
  h1:'Noget ude i havet svarer Stemmen.',h2:'Uden lys går folk ud i vandet.',h3:'Han holder den druknede by lukket.',h4:'Vandet holder de druknede fast.',
  h5:'Klangen kan få dronningen til at huske.',h6:'Havet stiger, så længe hun kalder.',i1:'Solen stod ikke op i morges.',i2:'Lytteren tager kun den, der er alene.',
  i3:'Hun åbnede døren for det, der lytter.',i4:'Gennem dem hører den alt, hvad I siger.',i5:'Uret kan få solen op igen.',i6:'Mørket varer, så længe den lytter.'};
const goalR=goal;goal=function(){if(iVej()){const q=G.gates[0];G.goal=['Vejen til Askeporten','Følg vejen op til lejren'];G.markers=q?[{x:q.x,y:q.y}]:[];return}
  if(roEdda()){const n=roEdda();G.goal=['Askeporten','Hør, hvad Edda vil dig'];G.markers=[{x:n.x,y:n.y}];return}
  goalR();const m=storyOn()&&mainQ();if(m&&G.goal&&G.goal[0]===m.n&&HVORFOR[m.id])G.goal=[G.goal[0],G.goal[1],HVORFOR[m.id]]};

/* ---------- Den stille vej: fire små møder, og et stykke inde ser man klostret ---------- */
/* Vejen snor sig, så den er lang nok til, at fortælleren og Stemmen kan tale ud, også når man går lige på (tools/vejtid.js måler det, og tools/t-rolig.js holder øje) */
AREAS.start.floors.push({n:'Vejen til Askeporten',lv:1,rooms:3,mix:['skel','imp']});
PLAN.start.push({rum:[
  {n:'Bag den gamle port',x:51,y:47,k:[
   '   ......',
   ' .........',
   '...........',
   '..........o',
   '.....@.....',
   ' .........',
   '  .......']},
  {n:'Udsigten',x:22,y:45,k:[
   '       ........',
   '    ............',
   '  ..............o',
   ' ................',
   '....*............',
   '.................',
   ' ................',
   '  .....k........',
   '     .........']},
  {n:'Læsiden',x:4,y:40,k:[
   '  .....',
   ' ........',
   '..........',
   '.........',
   '..........',
   '..........',
   ' ..........',
   '  .........',
   '   .......',
   '     ....']},
  {n:'Den sunkne mur',x:4,y:28,k:[
   '   ......',
   ' .........',
   '...........',
   '..........',
   '..........',
   ' .........',
   '  .......']},
  {n:'Midt i klitterne',x:26,y:28,k:[
   '    ......',
   '  ..........',
   ' ...........',
   '.............',
   '.............',
   ' ............',
   '   ........']},
  {n:'Vejens knæk',x:49,y:27,k:[
   '   .....',
   ' ........',
   '..........',
   '..........',
   '..........',
   ' .........',
   '   ......']},
  {n:'Det sidste sving',x:48,y:15,k:[
   '   .....',
   ' ........',
   '..........',
   '..........',
   '..........',
   ' .........',
   '   ......']},
  // pladsen med de tre portaler: Iron, Blood og Bone (grad.js)
  {n:'De tre porte',x:24,y:4,k:[
   '    .......',
   '   .........',
   '  ...........',
   ' .............',
   ' .............',
   '...............',
   '...............',
   '...............',
   '...............',
   ' .............',
   ' .............',
   '  ...........',
   '   .........',
   '    .......']}],
  bro:[[38,49,8,4],[45,48,7,4],[13,46,6,4],[18,48,7,4],[7,34,4,8],[13,30,8,4],[19,31,9,4],[37,30,7,4],[42,29,9,4],[53,21,4,7],[43,15,7,4],[40,16,4,7],[34,20,8,4],[29,16,6,7]]});
/* midten af vejen, fra start til pladsen: her ligger de gamle sten, og her står der en gang imellem noget ved siden af */
const STILM=[[56,51],[41,51],[31,50],[17,49],[9,45],[9,33],[16,32],[23,33],[32,31],[44,31],[54,31],[55,24],[53,18],[44,17],[41,21],[34,21.5],[31.5,18.5],[31.5,11]];
/* vis: her ser man klostret (x). ord: her siger Stemmen sit om portene, så den er færdig, når man når dem (y og x) */
const STILV={vis:38,ord:[25,56]};
const UDSIGT={tid:7.6,ned:5.6};   // hvor længe man ser, og hvornår kameraet går op igen
const lysR=window.lysNu;window.lysNu=dt=>G&&H&&iVej()?ROLIG.sol:lysR?lysR(dt):null;
function vejStil(){
  const g=G.g,E=G.earth=new Float32Array(N*N).fill(1),P=(m,x,y,o={})=>G.props.push({m,x,y,r:R()*6,...o}),lys=(x,y)=>{P('brazier',x,y,{r:0,s:.75});g[(y|0)*N+(x|0)]=2;G.lamps.push({x,y,h:.85,s:.7,lr:3,li:.3});G.lights.push({x,y,r:4.5,i:.3,c:'warm'})};
  // mere og mere brolægning, jo tættere man kommer på folk
  STILM.forEach(([bx,by],i)=>{if(!i)return;const[ax,ay]=STILM[i-1],l=Math.hypot(bx-ax,by-ay);for(let q=0;q<l;q+=.5)for(let b=-2;b<=2;b++)for(let a=-2;a<=2;a++){const x=ax+(bx-ax)*q/l+a|0,y=ay+(by-ay)*q/l+b|0;if(Math.hypot(a,b)<2.2&&R()<.09+i*.012)E[y*N+x]=.05+R()*.3}});
  G.foes=[];G.chests=[];G.gates=[];for(const[x,y]of gradPlads())lys(x,y);lys(28.5,23.5);lys(52.5,15.5);
  for(const[m,x,y,s,r]of[['stub',47.5,46.5,1,0],['pillar',41.5,54.500,1,.1],['statue',40.5,46.5,1.2,-.7],['stub',14.5,45.5,1.1,0],['pillar',5.5,37.5,1,0],['kors',24.5,55.5,1.3,.1],['grav',26.2,55.8,1.2,0],['stub',20.5,29.5,1.1,.2],['pillar',22.5,36.5,1,0],['statue',40.5,28.2,1.2,-.7],['stub',46.500,35.2,1,0],['pillar',51.500,24.5,1,.1],['grav',58.5,24.8,1.2,.1],['pillar',45.5,20.5,1,0],['kors',39,18.4,1.3,.1],['stub',36.5,25,1.1,0]])P(m,x,y,{s,r,klit:1});
  klitSten();klitSten([46,60],[13,56]);klitSten([3,14],[26,56]);for(const[x,y]of[[45.5,55],[17.5,43.5],[25.5,27.5],[47.5,27],[23.5,14.5],[40.5,12.5]])P(R()<.5?'trae':'trae2',x,y,{s:rnd(.75,.95),klit:1});
  heap(60,49,3,JUNK.start);heap(5.5,43,3,JUNK.start);heap(37,33,3,JUNK.start);heap(57,17.5,3,JUNK.start);heap(37.2,12.8,3,JUNK.start);
  for(const[k,x,y]of[['skel',44,51],['skel',9,42.5],['imp',8,41.5],['skel',31.5,32],['imp',33,31],['skel',33.5,33],['skel',54.5,24.5],['imp',55.5,23.500]]){const e=foe(k,x,y);e.hp=e.max*=ROLIG.liv;e.dmg*=ROLIG.skade}
  G.vej={sted:G.plads&&G.plads[0]||{x:26.5,y:49.5}};goal()}
/* klostret i det fjerne er malet (film_kloster.webp) og står i udsynet (udsyn.js), med sit tomme klokketårn */
let udsigtVej=function(){G.udsigt={t:0,kig:0,x:G.p.x,y:G.p.y};SFX.vindstoed&&SFX.vindstoed();later(.5,()=>taleHer('','',STARTT.oppe,1),1)};   // film.js gør det til en scene
HOOK.push((t,d)=>{if(!H||H.laan)return;
  if(t==='build')G.vej=G.udsigt=null;if(!iVej())return;
  if(t==='build'){vejStil();UDSYN.hent();return}
  if(t==='enter'){later(.5,()=>taleHer('Stemmen','stemme','Gå bare. Jeg ved, hvor vejen ender.'),1);return}
  if(t!=='tick'||!G.vej)return;const p=G.p,V=G.vej;
  if(!V.set&&p.x<STILV.vis&&p.y>44&&!p.atk&&!G.foes.some(e=>e.hp>0&&e.awake&&dist(e,p)<7)){V.set=1;udsigtVej()}
  // går man bare forbi, hører man det alligevel
  if(!V.set&&p.y<41){V.set=1;later(.3,()=>taleHer('','',STARTT.oppe))}
  const U=G.udsigt;if(U&&!U.film){U.t+=d;if(p.atk>0||p.y<41||G.foes.some(e=>e.hp>0&&e.awake&&dist(e,p)<6))U.afbrudt=1;const vil=U.t<UDSIGT.ned&&!U.afbrudt?1:0;U.kig+=clamp(vil-U.kig,-d*(U.afbrudt?2.2:.75),d*.75);if(U.t>1&&U.kig<=0)G.udsigt=null}});
const gaaR=gaa;gaa=function(q){
  if(iVej()){delete H.intro;ankom='mark';SFX.swing();go('camp',0);return}
  if(rolig()&&iMark()&&q.ro){if(!q.sagt||G.t-q.sagt>8){q.sagt=G.t;q.til==='kloster'?toast('Døren giver sig ikke','Den ser dig gennem de sorte lys. Sluk dem først'):toast('Vejen er spærret','Den åbner sig, når de sorte lys er slukket')}return}
  return gaaR(q)};

/* ---------- Lejren: Edda venter ved porten og siger det vigtigste, når man kommer hen til hende ---------- */
const EDDA='Du kom op af sandet. Du er den første i syv nætter.\nJeg ringede med klokken, før jeg blev blind. Nu tier den, og noget taler gennem de døde. Vi kalder det Stemmen.\nDen ser os gennem tre sorte lys ude på Gravmarken. Sluk dem, før den finder herind.';
/* hende, man skal hen til, til man har hørt hende. Man må gerne gå uden om hende */
const roEdda=()=>G&&G.area==='camp'&&rolig()&&!H.roHoert&&!H.intro&&(G.npcs||[]).find(n=>n.id==='edda')||null;
const eddaSiger=()=>{H.roHoert=1;goal();const n=G.npcs.find(n=>n.id==='edda');if(n)n.a=Math.atan2(G.p.y-n.y,G.p.x-n.x);tale('Edda','edda',EDDA,1);marks();persist()};
const talkR=window.talkExtra;window.talkExtra=u=>{const o=talkR?talkR(u):[];return u.id==='edda'&&!qdone('n1')&&(rolig()||H.roHoert)?[['Hvad er der sket?',eddaSiger,0,H.roHoert?0:1,H.roHoert?0:1],...o]:o};
HOOK.push((t,d)=>{if(!H||H.laan||G.area!=='camp')return;const n=G.npcs.find(n=>n.id==='edda');
  if(t==='enter'&&H.intro){H.rolig=1;if(H.intro===3)delete H.intro;goal();persist()}   // den, der faldt på vejen, er også kommet frem
  if(!rolig()||H.roHoert||!n)return;
  if(t==='enter'){n.x=ROEDDA.x;n.y=ROEDDA.y;n.a=-1.1;n.hjem={x:n.x,y:n.y};n.rund=0;roT=0;goal();marks()}
  if(t==='tick'&&(roT+=d)>1.2&&dist(n,G.p)<5&&(!tales.length||roT>4)&&!(typeof samNu!=='undefined'&&samNu))eddaSiger()});
/* indbydelsen op til klostret giver kun mening, til man går derind */
const KUNPAA={mark:[(Q.n1.end[1].split('\n')[1])]};
let roT=0;const ROEDDA={get x(){return luft(22.1,18.4).x},get y(){return luft(22.1,18.4).y}};

/* ---------- Gravmarken i tre trin ---------- */
function roFlok(c){const s=roTrin(),lv=G.lv,l=(c.foes||[]).filter(e=>e.hp>0),maal=flokStr(ri(...ROLIG.str[s])),n=G.foes.length;G.lv=c.lv=Math.min(niveau(c,LANDPORT()),1+s);
  try{for(let i=l.length;i<maal;i++){const q=taet(c,.6+maal*.28),e=foe(pick(ROLIG.mix[s]),q.x,q.y);e.lv=G.lv}}finally{G.lv=lv}c.foes=[...l,...G.foes.slice(n)]}
const flokR=flokHer;flokHer=function(c,o){return rolig()&&iMark()&&!o?roFlok(c):flokR(c,o)};
const livRo=liv;liv=function(a,Z,s){if(!rolig()||a!=='mark')return livRo(a,Z,s);
  G.hs=[];G.flokke=[];G.genT=0;
  if(s.y>N-14){const c={x:29,y:78,lv:1,foes:[]};foe('skel',29,77.6);if(roTrin())foe('skel',27.6,78.4);c.foes=G.foes.slice();G.flokke.push(c);heap(25.4,85.4,3,['krukke','krukke','kasse']);heap(29.6,83.2,3,['krukke','toende'])}
  for(let i=0;i<6;i++){const c=sted(7);if(c)G.chests.push({x:c.x,y:c.y,open:0,r:pick([0,Math.PI/2,Math.PI/4])})}
  {const c=sted(7);if(c){G.shrines.push({x:c.x,y:c.y,k:pick(Object.keys(SHRINES))});G.props.push({m:'waystone',x:c.x,y:c.y,s:.62,r:0});G.lights.push({x:c.x,y:c.y,r:3,i:.8,c:'cold'});G.hs.push({x:c.x,y:c.y})}}
  roFlokke(ROLIG.flokke[roTrin()]);G.nFoes=G.foes.length;G.pots=G.pots.filter(o=>![...G.chests,...G.shrines,...G.gates,...G.hs].some(q=>dist(q,o)<1.2))};
/* flere flokke, hvor der er plads. fra: aldrig nærmere helten end det */
function roFlokke(antal,fra){for(let i=0;i<antal*4&&G.flokke.length<antal;i++){const c=sted(3.2,{fra:G.flokke,vand:1});if(c&&!(fra&&dist(c,G.p)<fra)&&!G.flokke.some(q=>dist(q,c)<flokLuft())){G.flokke.push(c);flokHer(c)}}}
/* et nyt trin: der kommer flere til alle de steder, man ikke kan se */
function roVoks(){for(const c of G.flokke)if(dist(c,G.p)>ROLIG.syn)flokHer(c);roFlokke(ROLIG.flokke[2]-(roTrin()<2?4:0),ROLIG.syn);G.nFoes=Math.max(G.nFoes,G.foes.length)}
/* ét lys ad gangen */
const stederR=steder;steder=function(n,q){const l=stederR(n,q);return q.id==='n1'&&rolig()?l.slice(0,1):l};
function roLys(){const n=Math.min(2,(H.q.n1||{}).n||0);Q.n1.amb=rolig()?ROLIG.lys[n]:3;if(!iMark()||qdone('n1'))return;G.things=G.things.filter(o=>o.q!=='n1');G.markers=G.markers.filter(k=>(k.o||{}).q!=='n1');if(G.placed)G.placed.delete('n1');place(Q.n1)}
const progR=progress;progress=function(q,n){const f=rolig()?roTrin():9;progR(q,n);if(q.id!=='n1'||!rolig()||!iMark())return;if(qdone('n1'))return roAaben();roLys();if(roTrin()>f)roVoks()};
/* alt det, der har ventet, åbner. Det, man allerede har på marken, bliver, og de første nye ting dukker op uden for synsfeltet */
function roAaben(alene){delete H.rolig;if(alene)roLys();Q.n1.amb=3;
  if(iMark()){for(const q of G.gates)if(q.ro){q.ro=0;q.laas=laast(q.til)}const s=G.start;G.start={x:G.p.x,y:G.p.y};try{for(const k of['navn','tyv']){const c=sted(7,{start:17});if(c){c.lv=niveau(c,LANDPORT());G.hs.push(c);HAEND[k](c)}}}finally{G.start=s}G.nFoes=Math.max(G.nFoes,G.foes.length)}
  if(alene&&!((H.q.n1||{}).n))later(1,()=>tale('Stemmen','stemme','Du rører ikke mine lys. Du slår bare. Så lærer jeg dig at kende på larmen.'));
  G.budT=Math.max(G.budT||0,G.t+FOKUS.bud.foerst);later(3,()=>besked('Vejene er åbne','Der er huler, fremmede og folk, der har brug for dig','',0,1));goal();marks();persist()}
HOOK.push((t,d)=>{if(!H||H.laan)return;
  if(t==='build'){if(H.rolig&&(qdone('n1')||H.lvl>=ROLIG.lvl&&!iMark()))delete H.rolig;if(iMark()&&rolig()){for(const q of G.gates)if(ROLIG.veje.includes(q.til))q.ro=q.laas=1}Q.n1.amb=rolig()?ROLIG.lys[Math.min(2,(H.q.n1||{}).n||0)]:3;return}
  if(t==='kill'&&rolig()&&iMark()){const f=roTrin();H.roK=(H.roK||0)+1;if(H.roK>=ROLIG.fald[2]||H.lvl>=ROLIG.lvl)roAaben(1);else if(roTrin()>f)roVoks()}});
/* så længe det er roligt, kommer der ingen af de andre ting på Gravmarken */
const vent=f=>function(...a){return rolig()?undefined:f.apply(this,a)};
natfolk=vent(natfolk);gemGaade=vent(gemGaade);gemSkat=vent(gemSkat);gemVaesen=vent(gemVaesen);fangeSted=vent(fangeSted);valgStil=vent(valgStil);valgFoelger=vent(valgFoelger);stilRival=vent(stilRival);uventet=vent(uventet);
