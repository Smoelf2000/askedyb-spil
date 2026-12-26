/* DREADFALL: den rolige begyndelse og den røde tråd.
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
  goalR();const m=storyOn()&&mainQ();if(m&&G.goal&&G.goal[0]===m.n&&HVORFOR[m.id])G.goal=[G.goal[0],G.goal[1],HVORFOR[m.id]]};

/* ---------- Den stille vej: tre små møder, og midtvejs ser man klostret ---------- */
AREAS.start.floors.push({n:'Vejen til Askeporten',lv:1,rooms:3,mix:['skel','imp']});
PLAN.start.push({rum:[
  {n:'Bag den gamle port',x:26,y:48,k:[
   '   ......',
   ' .........',
   '...........',
   '..........o',
   '.....@.....',
   ' .........',
   '  .......']},
  {n:'Udsigten',x:19,y:27,k:[
   '       ........',
   '    ............',
   '  ..............o',
   ' ................',
   '....*............',
   '.................',
   ' ................',
   '  .....k........',
   '     .........']},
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
  bro:[[29,35,4,14],[29,15,4,13]]});
const UDSIGT={tid:7.6,ned:5.6,fra:[-25,-27]};   // hvor længe man ser, hvornår kameraet går op igen, og hvor klostret ligger fra udsigten
const lysR=window.lysNu;window.lysNu=dt=>G&&H&&iVej()?ROLIG.sol:lysR?lysR(dt):null;
function vejStil(){
  const g=G.g,E=G.earth=new Float32Array(N*N).fill(1),P=(m,x,y,o={})=>G.props.push({m,x,y,r:R()*6,...o}),lys=(x,y)=>{P('brazier',x,y,{r:0,s:.75});g[(y|0)*N+(x|0)]=2;G.lamps.push({x,y,h:.85,s:.7,lr:3,li:.3});G.lights.push({x,y,r:4.5,i:.3,c:'warm'})};
  for(let y=8;y<53;y++)for(let x=29;x<33;x++)if(R()<.36+(53-y)*.012)E[y*N+x]=.05+R()*.3;   // mere og mere brolægning, jo tættere man kommer på folk
  G.foes=[];G.chests=[];G.gates=[];for(const[x,y]of gradPlads())lys(x,y);lys(28.5,19.5);
  for(const[m,x,y,s,r]of[['stub',27.5,44.5,1,0],['pillar',35.5,42.5,1,.1],['statue',36.500,35,1.2,-.7],['stub',26,20.5,1.1,0],['pillar',36.5,22.5,1,0],['kors',21.5,37.5,1.3,.1],['grav',23.2,37.8,1.2,0],['grav',37.8,17.5,1.2,.1]])P(m,x,y,{s,r,klit:1});
  klitSten();for(const[x,y]of[[24.5,44],[38.5,28],[23.5,14.5],[40.5,12.5]])P(R()<.5?'trae':'trae2',x,y,{s:rnd(.75,.95),klit:1});
  heap(35,52,3,JUNK.start);heap(34.2,28.8,3,JUNK.start);heap(37.2,12.8,3,JUNK.start);
  for(const[k,x,y]of[['skel',31,43.5],['skel',30.3,24],['imp',31.7,23],['skel',30,20.5],['imp',31.8,20]]){const e=foe(k,x,y);e.hp=e.max*=ROLIG.liv;e.dmg*=ROLIG.skade}
  G.vej={sted:G.plads&&G.plads[0]||{x:23.5,y:31.5}};goal()}
/* klostret i det fjerne: en mørk silhuet på et bjerg. Tårnet har en bue, hvor klokken skulle hænge, og den er tom */
let fjernt=null;
function fjernKloster(){
  if(fjernt)return fjernt;const T=THREE,p=[],c=[],nat=[.03,.016,.022],sol=[.42,.17,.075],dis=[.33,.18,.1];
  const flade=(q,n,moerk=1)=>{const l=Math.max(0,n[0]*-.35+n[2]*.8+n[1]*.35);for(const i of[0,1,2,0,2,3]){const v=q[i],h=Math.max(0,Math.min(1,1-(v[1]+1)/9.5)),d=h*h*.94+.06;p.push(...v);for(let k=0;k<3;k++)c.push(((nat[k]+(sol[k]-nat[k])*l*.42)*moerk)*(1-d)+dis[k]*d)}};
  const boks=(x,y,z,w,h,b,m)=>{const a=x-w/2,e=x+w/2,f=z-b/2,g=z+b/2,t=y+h;flade([[a,y,g],[e,y,g],[e,t,g],[a,t,g]],[0,0,1],m);flade([[e,y,g],[e,y,f],[e,t,f],[e,t,g]],[1,0,0],m);flade([[a,y,f],[a,y,g],[a,t,g],[a,t,f]],[-1,0,0],m);flade([[a,t,g],[e,t,g],[e,t,f],[a,t,f]],[0,1,0],m)};
  const spids=(x,y,z,w,h,m)=>{const a=w/2,H_=[[-a,a],[a,a],[a,-a],[-a,-a]];for(let i=0;i<4;i++){const q=H_[i],r=H_[(i+1)%4],n=[[0,.4,.9],[.9,.4,0],[0,.4,-.9],[-.9,.4,0]][i];flade([[x+q[0],y,z+q[1]],[x+r[0],y,z+r[1]],[x,y+h,z],[x,y+h,z]],n,m)}};
  const tag=(x,y,z,w,h,b)=>{const a=x-w/2,e=x+w/2,f=z-b/2,g=z+b/2,t=y+h;flade([[a,y,g],[e,y,g],[e,t,z],[a,t,z]],[0,.6,.8]);flade([[e,y,g],[e,y,f],[e,t,z],[e,t,z]],[1,0,0]);flade([[a,y,f],[a,y,g],[a,t,z],[a,t,z]],[-1,0,0])};
  // bjerget
  let s=5;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(const[x,z,w,h]of[[0,0,17,6.4],[-9,1,13,4.6],[9,-1,14,5],[-17,-2,14,3.2],[18,-2,15,3.4],[3,3,11,4.4]]){const n=9,L=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2,q=w*(.8+r()*.35);L.push([x+Math.cos(a)*q,-3,z+Math.sin(a)*q*.6])}for(let i=0;i<n;i++){const a=L[i],b=L[(i+1)%n],t=.3,m=(a,k)=>[x+(a[0]-x)*t,h,z+(a[2]-z)*t],nx=(a[0]+b[0])/2-x,nz=(a[2]+b[2])/2-z,l=Math.hypot(nx,nz)||1;flade([b,a,m(a),m(b)],[nx/l*.7,.6,nz/l*.7],.8);flade([m(b),m(a),[x,h+.2,z],[x,h+.2,z]],[0,1,0],.8)}}
  // skibet, murene og de små tårne
  boks(-1.2,6,0,9.5,3.4,3.4);tag(-1.2,9.4,0,9.9,2.3,3.8);boks(-8.2,4.4,.6,5.5,2.6,2.6);tag(-8.2,7,.6,5.9,1.5,3);boks(8.8,4.6,-.4,5,2.2,2.4);
  for(const[x,z,w,h,k]of[[-6.4,1.4,1.5,6.2,2.6],[3.2,2,1.1,4.4,1.8],[-11.4,1,1.7,4.6,2.2],[11.6,.2,1.6,5.2,0]]){boks(x,4.6,z,w,h,w);if(k)spids(x,4.6+h,z,w*1.35,k);else{boks(x-.5,4.600+h,z,.5,.8,w);boks(x+.55,4.6+h,z,.4,.4,w)}}
  for(let i=0;i<9;i++)boks(-5+i*1,4.6,1.75+.2,.34,4.4,.5);
  // klokketårnet med den tomme bue
  boks(5.4,5,.2,4,7.2,4);boks(5.4,12.2,.2,4.6,.5,4.6);for(const x of[-1.75,1.75])boks(5.4+x,12.7,.2,.7,4.4,3.6);for(const[x,y,w]of[[1.2,16,.5],[.85,16.5,1.2]])for(const s of[-1,1])boks(5.4+s*x,y,.2,w,1.1,3.4);boks(5.4,17.1,.2,4.8,.6,4.6);spids(5.4,17.7,.2,5,6.4);boks(5.4,16.7,.2,3,.22,.3,.5);boks(5.2,15.3,.2,.11,1.5,.11,.4);
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));
  const m=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,fog:false}));m.frustumCulled=false;m.castShadow=m.receiveShadow=false;m.rotation.y=Math.PI/4;m.scale.setScalar(.74);
  const w=[],lb=(x,y,z,b,h)=>w.push(x-b,y,z,x+b,y,z,x+b,y+h,z,x-b,y,z,x+b,y+h,z,x-b,y+h,z);for(const[x,y,z,b,h]of[[-3.4,7,1.72,.13,.9],[-1.4,7,1.72,.13,.9],[.6,7,1.72,.13,.9],[-6.4,8.9,2.17,.11,.5],[5.4,9.6,1.92,.12,.7]])lb(x,y,z,b,h);
  const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(w,3));const v=new T.Mesh(q,new T.MeshBasicMaterial({color:new T.Color(.25,.75,1.1),side:T.DoubleSide,fog:false}));v.frustumCulled=false;m.add(v);
  return fjernt=m}
{const f=GFX.frame;GFX.frame=(g,dt,o)=>{const U=g.udsigt;if(U&&U.kig>0||fjernt&&fjernt.parent){const m=fjernKloster(),s=GFX.inner.scene;if(U&&U.kig>0){if(!m.parent)s.add(m);const L=U.lejr,F=L?LEJRBY.kig:UDSIGT;m.position.set(U.x+F.fra[0],L?-9:-2.9,U.y+F.fra[1]);m.scale.setScalar(L?1.15:.74);L?m.material.color.setRGB(.2,.48,.95):m.material.color.setRGB(1,1,1);m.visible=true}else m.visible=false}return f(g,dt,o)}}
let udsigtVej=function(){G.udsigt={t:0,kig:0,x:G.p.x,y:G.p.y};SFX.vindstoed&&SFX.vindstoed();later(.5,()=>tale('','',STARTT.oppe,1),1)};   // film.js gør det til en scene
HOOK.push((t,d)=>{if(!H||H.laan)return;
  if(t==='build')G.vej=G.udsigt=null;if(!iVej())return;
  if(t==='build'){vejStil();return}
  if(t==='enter'){later(1.2,()=>tale('Stemmen','stemme','Gå bare. Jeg ved, hvor vejen ender.'),1);return}
  if(t!=='tick'||!G.vej)return;const p=G.p,V=G.vej;
  if(!V.set&&p.y<34.5&&p.y>27&&!p.atk&&!G.foes.some(e=>e.hp>0&&e.awake&&dist(e,p)<7)){V.set=1;udsigtVej()}
  // går man bare forbi, hører man det alligevel
  if(!V.set&&p.y<26){V.set=1;later(.3,()=>tale('','',STARTT.oppe))}
  const U=G.udsigt;if(U&&!U.film){U.t+=d;if(p.atk>0||p.y<25.5||G.foes.some(e=>e.hp>0&&e.awake&&dist(e,p)<6))U.afbrudt=1;const vil=U.t<UDSIGT.ned&&!U.afbrudt?1:0;U.kig+=clamp(vil-U.kig,-d*(U.afbrudt?2.2:.75),d*.75);if(U.t>1&&U.kig<=0)G.udsigt=null}});
const gaaR=gaa;gaa=function(q){
  if(iVej()){delete H.intro;ankom='mark';SFX.swing();go('camp',0);return}
  if(rolig()&&iMark()&&q.ro){if(!q.sagt||G.t-q.sagt>8){q.sagt=G.t;q.til==='kloster'?toast('Døren giver sig ikke','Den ser dig gennem de sorte lys. Sluk dem først'):toast('Vejen er spærret','Den åbner sig, når de sorte lys er slukket')}return}
  return gaaR(q)};

/* ---------- Lejren: Edda venter ved porten og siger det vigtigste, når man kommer hen til hende ---------- */
const EDDA='Du kom op af sandet. Du er den første i syv nætter.\nJeg ringede med klokken, før jeg blev blind. Nu tier den, og noget taler gennem de døde. Vi kalder det Stemmen.\nDen ser os gennem tre sorte lys ude på Gravmarken. Sluk dem, før den finder herind.';
const eddaSiger=()=>{H.roHoert=1;const n=G.npcs.find(n=>n.id==='edda');if(n)n.a=Math.atan2(G.p.y-n.y,G.p.x-n.x);tale('Edda','edda',EDDA,1);marks();persist()};
const talkR=window.talkExtra;window.talkExtra=u=>{const o=talkR?talkR(u):[];return u.id==='edda'&&!qdone('n1')&&(rolig()||H.roHoert)?[['Hvad er der sket?',eddaSiger,0,H.roHoert?0:1,H.roHoert?0:1],...o]:o};
HOOK.push((t,d)=>{if(!H||H.laan||G.area!=='camp')return;const n=G.npcs.find(n=>n.id==='edda');
  if(t==='enter'&&H.intro){H.rolig=1;if(H.intro===3)delete H.intro;goal();persist()}   // den, der faldt på vejen, er også kommet frem
  if(!rolig()||H.roHoert||!n)return;
  if(t==='enter'){n.x=ROEDDA.x;n.y=ROEDDA.y;n.a=-1.1;n.hjem={x:n.x,y:n.y};n.rund=0;roT=0;marks()}
  if(t==='tick'&&(roT+=d)>1.2&&dist(n,G.p)<5&&(!tales.length||roT>4)&&!(typeof samNu!=='undefined'&&samNu))eddaSiger()});
let roT=0;const ROEDDA={x:22.1,y:19.4};

/* ---------- Gravmarken i tre trin ---------- */
function roFlok(c){const s=roTrin(),lv=G.lv,l=(c.foes||[]).filter(e=>e.hp>0),maal=flokStr(ri(...ROLIG.str[s])),n=G.foes.length;G.lv=c.lv=Math.min(niveau(c,LANDPORT()),1+s);
  try{for(let i=l.length;i<maal;i++){const q=taet(c,.6+maal*.28),e=foe(pick(ROLIG.mix[s]),q.x,q.y);e.lv=G.lv}}finally{G.lv=lv}c.foes=[...l,...G.foes.slice(n)]}
const flokR=flokHer;flokHer=function(c,o){return rolig()&&iMark()&&!o?roFlok(c):flokR(c,o)};
const livRo=liv;liv=function(a,Z,s){if(!rolig()||a!=='mark')return livRo(a,Z,s);
  G.hs=[];G.flokke=[];G.genT=0;
  if(s.y>50){const c={x:20,y:49,lv:1,foes:[]};foe('skel',20,48.6);if(roTrin())foe('skel',18.6,49.4);c.foes=G.foes.slice();G.flokke.push(c);heap(16.4,54.4,3,['krukke','krukke','kasse']);heap(20.6,53.2,3,['krukke','toende'])}
  for(let i=0;i<4;i++){const c=sted(7);if(c)G.chests.push({x:c.x,y:c.y,open:0,r:pick([0,Math.PI/2,Math.PI/4])})}
  {const c=sted(7);if(c){G.shrines.push({x:c.x,y:c.y,k:pick(Object.keys(SHRINES))});G.props.push({m:'waystone',x:c.x,y:c.y,s:.62,r:0});G.lights.push({x:c.x,y:c.y,r:3,i:.8,c:'cold'});G.hs.push({x:c.x,y:c.y})}}
  roFlokke(ROLIG.flokke[roTrin()]);G.nFoes=G.foes.length;G.pots=G.pots.filter(o=>![...G.chests,...G.shrines,...G.gates,...G.hs].some(q=>dist(q,o)<1.2))};
/* flere flokke, hvor der er plads. fra: aldrig nærmere helten end det */
function roFlokke(antal,fra){for(let i=0;i<antal*4&&G.flokke.length<antal;i++){const c=sted(3.2,{fra:G.flokke,vand:1});if(c&&!(fra&&dist(c,G.p)<fra)&&!G.flokke.some(q=>dist(q,c)<VERDEN.flok.afstand)){G.flokke.push(c);flokHer(c)}}}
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
  later(3,()=>toast('Vejene er åbne','Der er huler, fremmede og folk, der har brug for dig'));goal();marks();persist()}
HOOK.push((t,d)=>{if(!H||H.laan)return;
  if(t==='build'){if(H.rolig&&(qdone('n1')||H.lvl>=ROLIG.lvl&&!iMark()))delete H.rolig;if(iMark()&&rolig()){for(const q of G.gates)if(ROLIG.veje.includes(q.til))q.ro=q.laas=1}Q.n1.amb=rolig()?ROLIG.lys[Math.min(2,(H.q.n1||{}).n||0)]:3;return}
  if(t==='kill'&&rolig()&&iMark()){const f=roTrin();H.roK=(H.roK||0)+1;if(H.roK>=ROLIG.fald[2]||H.lvl>=ROLIG.lvl)roAaben(1);else if(roTrin()>f)roVoks()}});
/* så længe det er roligt, kommer der ingen af de andre ting på Gravmarken */
const vent=f=>function(...a){return rolig()?undefined:f.apply(this,a)};
natfolk=vent(natfolk);gemGaade=vent(gemGaade);gemSkat=vent(gemSkat);gemVaesen=vent(gemVaesen);fangeSted=vent(fangeSted);valgStil=vent(valgStil);valgFoelger=vent(valgFoelger);stilRival=vent(stilRival);uventet=vent(uventet);
