/* DREADKNELL: de vide lande. Gravmarken er det første: én stor flade, man kan løbe på kryds og tværs af, i stedet for pletter med gange imellem.
   1. Hovedvejen (LAND[a].hoved) er brolagt, har ild langs kanten og går til det næste mål. De andre veje er jordstier.
   2. Landet er større end de andre (LAND[a].n felter på hver led). Klipper, søer og ruiner former landet (aaben.klip og aaben.soe). Uden om er der bakker og ikke en afgrund.
   3. Syv steder at finde, to af dem uden fjender (VIDDER[a].steder), hver med sit pejlemærke og en søjle af lys, der kan ses på afstand. Man tager dem, i den rækkefølge man vil.
   4. Vejen er rolig. Jo længere man går fra den, jo stærkere er fjenderne, og jo bedre er kisterne (niveau() og sted() i verden.js læser G.vejAf).
   5. Der er luft mellem flokkene (FUND.luft), og en fjende slipper helten, når han er kommet væk (FUND.slip), så man kan flygte uden at løbe ind i den næste kamp.
   6. Kortet husker, hvor helten har været (H.set), viser resten af landet svagt og sætter et "?" ved et sted, der er i nærheden, men ikke fundet (minimap i ui.js).
   Et nyt vidt land: giv det hoved, klip og soe i LAND, en indgang i VIDDER og en bygger pr. sted i STEDER. H.fund[a] er de steder, helten har fundet. */
const VIDDER={mark:{
  steder:[{id:'lejr',k:'lejr',n:'Knoglelejren',x:15,y:55,ord:'De døde har slået lejr og venter på nogen'},{id:'trae',k:'navn',n:'Hængetræet',x:20,y:23,ord:'Én af dem hænger der ikke mere'},{id:'taarn',k:'taarn',n:'Klokkerens tårn',x:72,y:17,ord:'Klokken er væk. Vogteren blev'},
    {id:'noed',k:'fange',n:'Offerstenen',x:67,y:83,ord:'Nogen ligger bundet og er stadig i live'},{id:'hul',k:'hul',n:'Smuglernes hul',x:85,y:50,ord:'Der er en vej ned under stenene'},
    {id:'vogn',k:'last',n:'Den tabte last',x:47,y:85,ro:1,ord:'Kuskene løb. Kasserne blev'},{id:'broend',k:'ro',n:'Den stille grav',x:64,y:55,ro:1,ord:'Her er der ingen, der følger efter dig'}]}};
const FUND={r:5.2,spor:34,xp:.05,alle:3,vagt:[2,3],luft:19,nat:12,   // hvor tæt på man finder et sted, hvor langt væk der er et "?", erfaring for et fund, hvor god gaven er for dem alle, hvor mange der passer på (rolig, ellers), og hvor langt der mindst er fra et sted eller en flok til den næste
  slip:{hjem:12,vaek:9.5,set:3.4,fart:.75}};   // en fjende giver op, når den er så langt hjemmefra, eller helten er så langt væk. På vej hjem ser den kun helten, hvis han er helt tæt på

/* ---------- Formen ---------- */
/* Landet er 96 felter på hver led, hvor de andre er 64. Alt, der blev sat, da det var lille, flytter med ud */
const VID=v=>v<4?v:v>=60?v+32:Math.round(v*1.5),VIDP=([x,y,...r])=>[VID(x),VID(y),...r];
{const L=LAND.mark;L.n=96;L.pletter=L.pletter.map(([x,y,r,e])=>[...VIDP([x,y]),r*1.5,e]);L.plads=L.plads.map(VIDP);
  for(const q of[...L.ud,...L.porte]){q.x=VID(q.x);q.y=VID(q.y)}for(const s of SEGL)if(s.a==='mark'){s.x=VID(s.x);s.y=VID(s.y)}
  const lund=L.veje.find(v=>v[v.length-1][0]===61&&v[v.length-1][1]===49);
  const til=[[27,92],[27,77],[49,67],[54,38],[47,20],[47,15]],skov=[[54,38],[79,40],[93,33]];
  L.hoved=[til,skov];L.veje=[til,skov,[[49,67],[75,72],[78,59]],[[27,77],[18,57],[31,46],[54,38]],[[31,46],[21,27],[47,20]],[[79,40],[72,21]],[[75,72],[68,81]],[[49,67],[48,82]],...(lund?[lund.map(VIDP)]:[])];
  L.sten=[46,52];
  L.aaben={r:44,flok:0,kister:3,soe:[[35,58,5],[67,48,5.4],[84,63,3.6]],klip:[[41,44,3.8],[32,31,4.6],[64,27,4.4],[11,42,3.6],[61,64,3.6],[88,57,3.2],[39,81,3.8],[56,79,3],[84,25,3.8],[11,71,3.2],[58,12,3.4],[33,15,3.2],[80,82,3.4],[23,66,2.6],[66,37,2.6]]};
  L.bakke={h:.8,l:19};
  Object.assign(THEMES.mark,{amb:[.21,.245,.3],fall:[.1,.3,.34],bund:{k:'hav',y:-.12,strand:1},klit:{h:.8,ting:[[['grav','kors'],3,.8,1.2],[['trae','trae2'],2.6,1.1,1.8],[['sten2','sten'],5,.9,1.9],[['graes'],13,.8,1.5],[['stub'],1.5,.8,1.2]]}})}
/* en helt fra før landet blev større: de befriede steder flytter med, og det gamle kort passer ikke mere */
const landM=land;land=function(a){const K=a==='mark'?'vid':'vid_'+a;const U=landUdg(a);if(VIDDER[a]&&H&&(H[K]||0)<U){if(U>2)formFlyt(a,H[K]);else{const D=(H.ryddet||{})[a];for(const k in D||{})D[k]=VIDP(D[k]);if(H.set)delete H.set[a];delete kort[a]}H[K]=U}return landM(a)};

/* ---------- Det, der står fast ---------- */
/* et pejlemærke spærrer de felter, det står på */
const spaer=(g,x,y,r=0)=>{for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(g[(y+j)*N+x+i]===1)g[(y+j)*N+x+i]=2};
const STEDER={
  lejr({x,y,g,P,lamp}){for(const[i,j,r]of[[-3,-2,.8],[1,-3,2.2],[-3,2,-.3]]){P('telt',x+i+.5,y+j+.5,{r,s:1.25});spaer(g,x+i,y+j)}P('baalsted',x+.5,y+.5,{r:0,s:1.3});spaer(g,x,y);lamp(x+.5,y+.5,{h:.5,s:1.5,lr:8,li:1.3});for(const[i,j]of[[3,-1],[3,2],[-1,4]]){P('fane',x+i+.5,y+j+.5,{r:.8,s:1.2});spaer(g,x+i,y+j)}heap(x+3.4,y+.6,4,['kasse','toende','saek'])},
  trae({x,y,g,P,lamp}){P('trae2',x+.5,y+.5,{r:.6,s:3.1});spaer(g,x,y,1);for(const[i,j]of[[-3,1],[3,-2],[2,3],[-2,-3],[0,4]]){P('grav',x+i+.5,y+j+.5,{r:0,s:1.1});spaer(g,x+i,y+j)}for(const[i,j]of[[2.3,1.2],[-1.6,2.4],[1.2,-2.2]]){P('candles',x+i,y+j);lamp(x+i,y+j,{s:.3,h:.36,lr:3.4,li:.9,cold:1})}},
  taarn({x,y,g,P,lamp}){const T=G.hgt;for(let i=-2;i<=2;i++)for(const[a,b]of[[i,-2],[-2,i]]){const k=(y+b)*N+x+a;g[k]=3;T[k]=5.4-(Math.abs(i-(-2))*.75)+((a*7+b*5)&1)*.5}for(const[a,b]of[[2,2]]){const k=(y+b)*N+x+a;g[k]=3;T[k]=1.7}P('rubble',x+3.4,y-.6,{s:1.4});P('rubble',x-.4,y+3.3,{s:1.3});P('torch',x+.5,y-.98,{r:0,h:1.35});lamp(x+.5,y-.75,{h:1.5,s:.7,lr:7,li:1.1})},
  noed({x,y,g,P,lamp}){P('tomb',x+.5,y-1.5,{r:0,s:1.1});g[(y-2)*N+x]=2;g[(y-2)*N+x+1]=2;for(let i=0;i<6;i++){const a=i/6*TAU+.3,X=x+.5+Math.cos(a)*4,Y=y+.5+Math.sin(a)*4;P(i%2?'pillar':'obelisk',X|0?(X|0)+.5:X,(Y|0)+.5,{r:0,s:i%2?1:1.5});spaer(g,X|0,Y|0)}for(const s of[-2,2]){P('candles',x+.5+s,y-1);lamp(x+.5+s,y-1,{s:.4,h:.4,lr:4,li:1})}},
  hul({x,y,g,P}){for(const[i,j,s]of[[-3,-3,2.4],[2,-4,2.9],[4,-1,2],[-4,1,1.8]]){P('sten',x+i+.5,y+j+.5,{s});spaer(g,x+i,y+j)}},
  vogn({x,y,g,P,lamp}){P('baad',x-1,y-.6,{r:.5,s:.8});spaer(g,x-2,y-1);spaer(g,x-1,y-1);spaer(g,x,y-1);for(const[i,j]of[[-3,2],[3,-1]]){P('fane',x+i+.5,y+j+.5,{r:.6,s:1});spaer(g,x+i,y+j)}heap(x+2,y+1.6,6,['kasse','toende','saek']);heap(x-2,y+3,5,['kasse','saek','krukke']);P('candles',x+1.4,y-1.2);lamp(x+1.4,y-1.2,{s:.4,h:.4,lr:5.5,li:1.05})},
  broend({x,y,g,P,lamp}){P('tomb',x+.5,y+.5,{r:0,s:1});spaer(g,x,y);spaer(g,x+1,y);spaer(g,x-1,y);for(let i=0;i<5;i++){const a=i/5*TAU+.6,X=(x+.5+Math.cos(a)*3.6|0)+.5,Y=(y+.5+Math.sin(a)*3.6|0)+.5;P('statue',X,Y,{r:Math.atan2(x-X,y-Y),s:1.15});spaer(g,X|0,Y|0)}for(const s of[-1.8,2.8]){P('candles',x+s,y+1.3);lamp(x+s,y+1.3,{s:.4,h:.4,lr:5,li:1,cold:1})}}};
/* ---------- Det, alle vide lande har ---------- */
/* der bliver ikke stillet noget op, hvor stederne skal stå */
const stedPlads=(a,{g,take})=>{for(const s of VIDDER[a].steder)for(let j=-5;j<=5;j++)for(let i=-5;i<=5;i++){const k=(s.y+j)*N+s.x+i;if(g[k]===1&&!(G.vand&&G.vand[k]))take(s.x+i,s.y+j,0)}};
const stedByg=(a,o)=>{const E=G.earth;for(const s of VIDDER[a].steder){for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++){const k=(s.y+j)*N+s.x+i;if(E[k]>.3)E[k]*=.7}(s.byg||STEDER[s.id])({...o,x:s.x,y:s.y})}};
/* den port, der er det næste skridt i historien. Er målet i et andet land, er det porten derhen */
function maalPort(a){const m=typeof mainQ==='function'&&H?mainQ():null;if(!m)return null;return landAf(m.a)===a?m.a:vejNaeste(a,landAf(m.a))}
/* ild langs hovedvejene, skiftevis på hver side. Den brænder på den vej, der fører til det næste mål. Hovedvej 0 går gennem landet, og de andre går ud fra et af dens punkter */
function vejIld(a,{P,lamp,g,take,clear},{ild='brazier',kold=0}={}){const L=LAND[a],V=L.hoved,til=maalPort(a),q=til&&[...L.porte.map(p=>({x:p.x,y:p.y,til:p.a})),...L.ud].find(p=>p.til===til),ende=v=>q?Math.hypot(v[v.length-1][0]-q.x,v[v.length-1][1]-q.y):99;
  let mod=0;V.forEach((v,n)=>{if(ende(v)<8&&ende(v)<ende(V[mod]))mod=n});const knæk=mod?V[0].findIndex(p=>p[0]===V[mod][0][0]&&p[1]===V[mod][0][1]):99;
  V.forEach((v,n)=>{let l=0,side=1;for(let i=1;i<v.length;i++){const[ax,ay]=v[i-1],[bx,by]=v[i],d=Math.hypot(bx-ax,by-ay);for(let t=0;t<d;t+=.5){if((l+=.5)<7)continue;const X=ax+(bx-ax)*t/d,Y=ay+(by-ay)*t/d;let b=null,m=99;if(L.udg&&L.ud.some(q=>Math.hypot(q.x-X,q.y-Y)<11))continue; // porten har sine egne to fakler
      for(let j=-6;j<=6;j++)for(let k=-6;k<=6;k++){const x=(X|0)+k,y=(Y|0)+j,f=y*N+x,s=((x-X)*(by-ay)-(y-Y)*(bx-ax))*side;if(s<=0||!(G.vejAf[f]>=1&&G.vejAf[f]<=1.5)||!clear(x,y,0))continue;const e=Math.hypot(k,j);if(e<m){m=e;b=[x,y]}}
      if(!b)continue;l=0;side=-side;const[x,y]=b;P(ild,x+.5,y+.5,{r:0,s:ild==='krystal_b'?.75:1.2});g[y*N+x]=2;take(x,y,1);if(n===mod||!n&&i<=knæk)lamp(x+.5,y+.5,ild==='brazier'?{h:1.2,s:1.15,lr:7.5,li:.95}:{h:kold?.8:1.9,s:.5,lr:7.5,li:1.1,...(kold?{cold:1,skjult:1}:{})})}}})}
/* klipperne har store sten på toppen, så man ser dem på afstand */
function klipSten(a,{P,g}){for(const[X,Y,q]of LAND[a].aaben.klip)for(let i=0;i<4;i++){const v=i*1.9+X,x=X+Math.cos(v)*q*.42*(i?1:0),y=Y+Math.sin(v)*q*.42*(i?1:0);if(!g[(y|0)*N+(x|0)])P(i%2?'sten2':'sten',x,y,{s:i?rnd(1.5,2.2):rnd(2.4,3),klit:1})}}
/* n ting spredt over hele landet, så ingen flade er tom, og ingen er lukket */
const spredt=({P,g,take,clear,lamp},m,n,o={})=>{n=Math.round(n*((LAND[G.area]||{}).fyld||1));for(let i=0,t=0;i<n&&t<n*12;t++){const x=ri(5,N-6),y=ri(5,N-6);if(!clear(x,y,o.gap??1))continue;i++;if(!o.soft)g[y*N+x]=2;take(x,y,o.soft?0:o.gap??1);P(Array.isArray(m)?pick(m):m,x+.5,y+.5,{s:rnd(...(o.s||[.9,1.15])),...(o.r!==undefined?{r:o.r}:{})});if(o.lamp)lamp(x+.5,y+.5,o.lamp)}};
const spredGraes=({P,g},n)=>{const E=G.earth;for(let i=0;i<n;i++){const x=ri(5,N-6),y=ri(5,N-6);if(g[y*N+x]===1&&E[y*N+x]>.4&&!iVand(x,y))for(let k=0,m=ri(1,3);k<m;k++)P('graes',x+rnd(.1,.9),y+rnd(.1,.9),{s:rnd(.8,1.5)})}};
/* små fund undervejs: en bunke krukker og kasser ved et lys, hvor der ellers ikke er noget */
function smaaFund(a,{P,take,clear,lamp},n=16,ting=['krukke','kasse','saek','toende']){n=Math.round(n*(LAND[a].fyld||1));for(let i=0,t=0;i<n&&t<n*19;t++){const x=ri(8,N-9),y=ri(8,N-9);if(!clear(x,y,2)||G.vejAf[y*N+x]<4||VIDDER[a].steder.some(s=>Math.hypot(s.x-x,s.y-y)<9))continue;i++;take(x,y,2);P('candles',x+.5,y-.4);lamp(x+.5,y-.4,{s:.34,h:.38,lr:4.2,li:.95});heap(x+.5,y+.8,ri(3,5),ting)}}

PYNT.mark=function(o){const{P,house,jars,g,take,clear,Z}=o;
  const F=LAND.mark.form&&FORMT.mark,om=([x,y,...r])=>[...fp('mark',x,y),...r];   // med sin egen form har landet sine egne pladser til ruiner og grave (landform.js)
  // første gang tegnes kun murene. Alt andet kommer i anden omgang
  if(!P.length){stedPlads('mark',o);
    for(const[x,y,r,w,d,hi]of F?F.huse.map(om):[[42,28,5,7,5,2.6],[22,40,5,5,4,1.8],[61,45,5,5,4,1.6],[77,33,4,6,4,1.7],[75,79,5,5,4,1.7],[18,82,5,5,4,1.5],[34,71,4,5,4,1.6],[88,75,4,4,4,1.6],[60,72,4,5,4,1.4]])house({x,y,r},w,d,{hi});return}
  stedByg('mark',o);
  // porten til klostret: en mur med to tårne, der kan ses fra korsvejen
  const kp=LAND.mark.porte.find(q=>q.a==='kloster'),kx=kp.x,ky=kp.y-1;
  for(let x=kx-9;x<=kx+9;x++){const m=Math.abs(x-kx),t=m===3||m===4;for(const y of t?[ky-1,ky]:[ky])if(m>2){g[y*N+x]=3;G.hgt[y*N+x]=t?5.2:2.2+((x*5)%3)*.35}}
  vejIld('mark',o);klipSten('mark',o);formKam('mark',o);
  // gravpladserne: rækker af grave, som man kan løbe igennem
  for(const[X,Y,w,h]of F?F.grave.map(om):[[37,68,9,5],[54,68,8,4],[78,65,6,5],[57,42,7,5],[21,62,6,4],[36,38,6,4],[72,57,6,4],[28,20,6,4]])for(let y=Y;y<Y+h*2;y+=2)for(let x=X;x<X+w*2-4;x+=2)if(R()<.62&&clear(x,y,0)){g[y*N+x]=2;take(x,y,0);P(pick(['grav','grav','grav','kors']),x+.5,y+.5,{r:rnd(-.12,.12),s:rnd(.95,1.15)})}
  spredt(o,['trae','trae2'],62,{s:[.95,1.45]});spredt(o,['sten','sten2'],42,{s:[.9,1.7]});spredt(o,'statue',8,{gap:2,s:[1,1.3]});spredt(o,'tomb',5,{gap:2,r:0});spredt(o,'pillar',10,{r:0});spredt(o,'candles',30,{soft:1,lamp:{s:.3,h:.36,lr:3.4,li:.85}});spredt(o,'bones',24,{soft:1});spredt(o,'brazier',9,{lamp:{lr:7}});
  spredGraes(o,400);jars(Z[0],2,[3,5]);jars(Z[2],2,[3,6]);smaaFund('mark',o)};

/* ---------- Dem, der bor der ---------- */
const videNu=()=>G.land?VIDDER[G.area]:null,fundet=(a=G.area)=>(H.fund||{})[a]||[];
/* tomt omkring et sted, så dets egne folk står alene */
function stedFolk(s){const c={x:s.x+.5,y:s.y+.5},ro=rolig(),n=FUND.vagt[ro?0:1],lv=G.lv,slags=s.k;
  const fri=(dx,dy)=>{let b=null,m=99;for(let j=-6;j<=6;j++)for(let i=-6;i<=6;i++){const x=s.x+i,y=s.y+j,d=Math.hypot(i-dx,j-dy);if(d<m&&naa(x+.5,y+.5)&&[1,-1,N,-N].every(k=>G.g[y*N+x+k]===1)&&!iVand(x,y)){m=d;b={x:x+.5,y:y+.5}}}return b||c};
  c.lv=ro?Math.min(2,niveau(c,LANDPORT())):niveau(c,LANDPORT())+1;G.lv=c.lv;
  const kiste=(dx,dy)=>{const p=fri(dx,dy);G.chests.push({...p,open:0,r:Math.PI/4,god:s.id});G.lights.push({...p,r:4.5,i:1,c:'warm'})},vagt=(p,k,o)=>{const e=foe(k,p.x,p.y,o);e.lv=c.lv;return e},faa=ro?ROLIG.mix[Math.min(1,roTrin())]:trinRo()&&TRIN.mix[G.area]?TRIN.mix[G.area][landTrin()]:0,let_=()=>pick(faa||G.F.mix.filter(m=>!FOES[m].heavy));
  const F0=G.F;if(faa)G.F={...F0,mix:faa};   // det rolige trin i et nyt land gælder også stederne
  try{const f0=G.foes.length;
    if(slags==='lejr'){for(let i=0;i<n+(ro?0:1);i++){const p=fri(...[[1,2],[-1,1.5],[2,-1],[-1.5,-1]][i]);vagt(p,let_())}kiste(0,-3)}
    else if(slags==='navn'){const p=fri(0,3),e=vagt(p,G.area==='mark'?'skel':G.F.mix[0],{el:1});e.name=pick(NAVNE);e.sc=(e.sc||1)*1.15;e.hp=e.max=e.max*(ro?1:VERDEN.navn.liv);e.navn=1;if(!ro)for(let i=0;i<2;i++)vagt(fri(i*3-1.5,3.5),let_())}
    else if(slags==='taarn'){vagt(fri(1,3),ro?'skel':G.area==='mark'?pick(['vaern','skel','brute']):pick(G.F.mix),{el:ro?0:1});for(let i=0;i<n-1;i++)vagt(fri(3,i*2),let_());kiste(0,0)}
    else if(slags==='last')kiste(0,1.5);
    else if(slags==='ro'){const p=fri(0,2.4);G.shrines.push({...p,k:pick(Object.keys(SHRINES))});G.props.push({m:'waystone',x:p.x,y:p.y,s:.62,r:0});G.lights.push({...p,r:3,i:.8,c:'cold'})}
    else if(slags==='fange'){const p=fri(0,0);fangeHer(p,n)}
    else if(slags==='hul'){const p=fri(0,0),q={x:p.x,y:p.y,til:'hule',n:s.n,c:[.35,.8,.7],lv:c.lv,sted:s.id};G.gates.push(q);for(let i=0;i<n-1;i++)vagt(fri(i*4-2,3),let_())}
    const c2={...c,foes:G.foes.slice(f0),sted:s.id};for(const e of c2.foes)e.lv=c.lv;if(!s.ro)G.flokke.push(c2);G.hs.push(c)}finally{G.lv=lv;G.F=F0}}
let iFjender=0;   // den afstand, der gælder, mens der bliver sat fjender ud. Kort, gåder og fremmede må gerne stå tættere på. Natfolket er to flokke ekstra og må også
const landLuft=()=>(LAND[G.area]||{}).luft||FUND.luft,stedLuft=(s,l)=>s.ro&&LAND[G.area].form?Math.min(l,13):l;   // et land med sin egen form kan have mere luft (landform.js)
const natM=natfolk;natfolk=function(){iFjender=FUND.nat+(landLuft()-FUND.luft)*.4;try{return natM()}finally{iFjender=0}};
const livM=liv;liv=function(a,Z,s){const V=VIDDER[a];if(!V)return livM(a,Z,s);iFjender=landLuft();try{livM(a,Z,s)}finally{iFjender=0}
  // ingen flok, kiste eller hændelse må stå oven i et af stederne
  const taet=o=>V.steder.some(s=>Math.hypot(s.x+.5-o.x,s.y+.5-o.y)<stedLuft(s,landLuft())),ud=G.flokke.filter(taet),bort=new Set(ud.flatMap(f=>f.foes||[]));G.flokke=G.flokke.filter(f=>!ud.includes(f));G.foes=G.foes.filter(e=>!bort.has(e));
  G.chests=G.chests.filter(c=>!taet(c));
  for(const s of V.steder)stedFolk(s);G.nFoes=G.foes.length;
  G.pots=G.pots.filter(o=>![...G.chests,...G.gates,...G.npcs].some(q=>dist(q,o)<1.2))};
/* flokkene kommer igen i landet, men stedernes egne folk er væk, til man kommer tilbage en anden gang */
const flokM=flokHer;flokHer=function(c,o){return c.sted?undefined:flokM(c,o)};

/* intet andet tilfældigt flytter ind oven i et af stederne eller for tæt på dem, der allerede står der */
const stedM=sted;sted=function(min,o={}){const V=!o.z&&videNu();if(!V)return stedM(min,o);const form=LAND[G.area].form;for(let t=0;t<(form?70:40);t++){const S=iFjender||(form&&t<50?14:8),F=iFjender?iFjender-1.5:form&&t<50?24:4,c=stedM(min,o);if(!c)return c;if(!V.steder.some(s=>Math.hypot(s.x+.5-c.x,s.y+.5-c.y)<stedLuft(s,S))&&!G.foes.some(e=>e.hp>0&&dist(e,c)<F))return c}return null};

/* ---------- At slippe væk ---------- */
/* en almindelig fjende husker, hvor den stod. Er den kommet for langt hjemmefra, eller er helten langt væk, vender den om. Rammer man den, er den med igen */
const thinkM=think;think=function(e,dt){const S=FUND.slip;if(!G.vejAf||e.boss||e.passive||e.friend||e.rival||e.k==='tyv'||!videNu())return thinkM(e,dt);
  const p=G.p,d=dist(e,p);if(!e.hjem)e.hjem={x:e.x,y:e.y};
  if(e.awake){if(e.slip)e.slip=0;else if(!(e.wind>0)&&!p.dead&&(d>S.vaek||dist(e,e.hjem)>S.hjem)&&!(G.t-(e.seenT??-9)<1.2)){e.slip=1;e.awake=false;e.tele=0;e.slipT=0}}
  if(!e.slip)return thinkM(e,dt);
  if(d<S.set&&dist(e,e.hjem)<S.hjem*.8&&los(e,p)){e.slip=0;e.awake=true;return thinkM(e,dt)}
  e.passive=1;try{thinkM(e,dt)}finally{e.passive=0}if(e.hp<=0||e.awake||e.born>0||e.frz>0||e.stag>0||e.stun>0)return;
  const q=e.hjem,x=e.x,y=e.y;if(dist(e,q)<1||e.slipT>2.5){if(e.slipT>2.5)e.hjem={x,y};e.slip=0;return}
  move(e,q.x-x,q.y-y,dt*S.fart);e.slipT=Math.hypot(e.x-x,e.y-y)<e.spd*dt*.25?e.slipT+dt:0};

/* ---------- At finde og at huske ---------- */
const pejl=()=>{const F=fundet();G.pejl=videNu().steder.filter(s=>!F.includes(s.id)).map(s=>({x:s.x+.5,y:s.y+.5}))};
const setPak=a=>{let s='';for(let i=0;i<a.length;i+=8){let b=0;for(let j=0;j<8;j++)b|=a[i+j]?1<<j:0;s+=String.fromCharCode(b)}return btoa(s)},setUd=(t,n=N)=>{const a=new Uint8Array(n*n),s=atob(t);for(let i=0;i<s.length*8&&i<a.length;i++)a[i]=s.charCodeAt(i>>3)>>(i&7)&1;return a};
/* Det, man har set, hænger altid sammen med en vej ind i landet eller vejstenen. Løse pletter er rester af en fejl til og med v159 og ryddes væk, når et gemt kort hentes */
function setRyd(S){const b=new Uint8Array(N*N),q=[],til=k=>{if(k>=0&&k<N*N&&S[k]&&!b[k]){b[k]=1;q.push(k)}};
  for(const o of[...G.gates.filter(g=>g.ud),G.way])if(o)for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++){const x=(o.x|0)+i,y=(o.y|0)+j;if(x>=0&&y>=0&&x<N&&y<N)til(y*N+x)}
  for(let i=0;i<q.length;i++){const x=q[i]%N;for(let n=-2;n<=2;n++)for(let m=-2;m<=2;m++)if(x+m>=0&&x+m<N)til(q[i]+n*N+m)}
  return b}
HOOK.push((t,d)=>{const V=H&&!H.laan&&videNu();if(!V)return;const a=G.area;
  if(t==='build'){let s=null;try{s=(H.set||{})[a]&&setRyd(setUd(H.set[a]))}catch(e){}G.seen=kort[a]=s||new Uint8Array(N*N);G.setT=0;pejl();return}
  if(t==='chest'&&d.god){const lv=(d.lv||G.lv)+1;dropLet(d,{item:makeItem(lv,{q:R()<.25?3:2})},lv);for(let i=0;i<3;i++)dropLet(d,{gold:Math.round(rnd(4,8)*(1+.5*lv))},lv);return}
  if(t!=='tick'||!G.p||G.p.dead)return;
  if((G.setT=(G.setT||0)+d)>2){G.setT=0;(H.set=H.set||{})[a]=setPak(G.seen)}
  const F=fundet(a);for(const s of V.steder)if(!F.includes(s.id)&&Math.hypot(s.x+.5-G.p.x,s.y+.5-G.p.y)<FUND.r){((H.fund=H.fund||{})[a]=F).push(s.id);pejl();SFX.item();ring(s.x+.5,s.y+.5,3,[1,.8,.4],0xffc060,1,.7);gain(NEED(H.lvl)*FUND.xp);toast(s.n,s.ord,'#ffd75e',5);
      if(F.length===V.steder.length){drop(G.p,{item:makeItem(H.lvl+1,{q:FUND.alle})});later(2.5,()=>{toast('Du har fundet alle stederne',AREAS[a].n,'#ffd75e',5);SFX.rare&&SFX.rare(3)})}persist()}});
/* det, kortet viser af stederne: [x, y, fundet] */
window.stederPaaKort=()=>{const V=videNu(),p=G.p;if(!V||!p)return[];const F=fundet();return V.steder.filter(s=>F.includes(s.id)||dist(p,s)<FUND.spor).map(s=>({x:s.x+.5,y:s.y+.5,f:F.includes(s.id)}))};
