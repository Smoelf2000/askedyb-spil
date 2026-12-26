/* DREADFALL: de vide lande. Gravmarken er det første: én stor flade, man kan løbe på kryds og tværs af, i stedet for pletter med gange imellem.
   1. Hovedvejen (LAND[a].hoved) er brolagt, har ild langs kanten og går til det næste mål. De andre veje er jordstier.
   2. Klipper, en sø og ruiner former landet (aaben.klip og aaben.soe). Uden om er der bakker og ikke en afgrund.
   3. Fem steder at finde (VIDDER[a].steder), hver med sit pejlemærke og en søjle af lys, der kan ses på afstand. Man tager dem, i den rækkefølge man vil.
   4. Vejen er rolig. Jo længere man går fra den, jo stærkere er fjenderne, og jo bedre er kisterne (niveau() og sted() i verden.js læser G.vejAf).
   5. Kortet husker, hvor helten har været (H.set), viser resten af landet svagt og sætter et "?" ved et sted, der er i nærheden, men ikke fundet (minimap i ui.js).
   Et nyt vidt land: giv det hoved, klip og soe i LAND, en indgang i VIDDER og en bygger pr. sted i STEDER. H.fund[a] er de steder, helten har fundet. */
const VIDDER={mark:{
  steder:[{id:'lejr',n:'Knoglelejren',x:10,y:37,ord:'De døde har slået lejr og venter på nogen'},{id:'trae',n:'Hængetræet',x:14,y:16,ord:'Én af dem hænger der ikke mere'},{id:'taarn',n:'Klokkerens tårn',x:48,y:12,ord:'Klokken er væk. Vogteren blev'},
    {id:'noed',n:'Offerstenen',x:44,y:55,ord:'Nogen ligger bundet og er stadig i live'},{id:'hul',n:'Smuglernes hul',x:56,y:33,ord:'Der er en vej ned under stenene'}]}};
const FUND={r:5.2,spor:26,xp:.05,alle:3,vagt:[2,3],luft:7.5};   // hvor tæt på man finder et sted, hvor langt væk der er et "?", erfaring for et fund, hvor god gaven er for dem alle, og hvor mange der passer på (rolig, ellers)

/* ---------- Formen ---------- */
{const L=LAND.mark,lund=L.veje.find(v=>v[v.length-1][0]===61&&v[v.length-1][1]===49);
  const til=[[18,60],[18,51],[33,45],[36,25],[31,13],[31,10]],skov=[[36,25],[53,27],[61,22]];
  L.hoved=[til,skov];L.veje=[til,skov,[[33,45],[50,48],[52,39]],[[18,51],[12,38],[21,31],[36,25]],[[21,31],[14,18],[31,13]],[[53,27],[48,14]],[[50,48],[45,54]],...(lund?[lund]:[])];
  L.sten=[31,35];
  L.aaben={r:30,flok:2,kister:1,soe:[[23,39,3.6],[45,34,4]],klip:[[27,29,2.7],[22,20,3.2],[43,19,3],[8,27,2.6],[41,44,2.5],[57,40,2.6],[27,54,2.7],[36,54,2.2],[55,17,2.6],[8,47,2.3],[39,9,2.4]]};
  L.bakke={h:.8,l:17};
  Object.assign(THEMES.mark,{amb:[.21,.245,.3],fall:[.1,.3,.34],bund:{k:'hav',y:-.12,strand:1},klit:{h:.8,ting:[[['grav','kors'],3,.8,1.2],[['trae','trae2'],2.6,1.1,1.8],[['sten2','sten'],5,.9,1.9],[['graes'],13,.8,1.5],[['stub'],1.5,.8,1.2]]}})}

/* ---------- Det, der står fast ---------- */
/* et pejlemærke spærrer de felter, det står på */
const spaer=(g,x,y,r=0)=>{for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(g[(y+j)*N+x+i]===1)g[(y+j)*N+x+i]=2};
const STEDER={
  lejr({x,y,g,P,lamp}){for(const[i,j,r]of[[-3,-2,.8],[1,-3,2.2],[-3,2,-.3]]){P('telt',x+i+.5,y+j+.5,{r,s:1.25});spaer(g,x+i,y+j)}P('baalsted',x+.5,y+.5,{r:0,s:1.3});spaer(g,x,y);lamp(x+.5,y+.5,{h:.5,s:1.5,lr:8,li:1.3});for(const[i,j]of[[3,-1],[3,2],[-1,4]]){P('fane',x+i+.5,y+j+.5,{r:.8,s:1.2});spaer(g,x+i,y+j)}heap(x+3.4,y+.6,4,['kasse','toende','saek'])},
  trae({x,y,g,P,lamp}){P('trae2',x+.5,y+.5,{r:.6,s:3.1});spaer(g,x,y,1);for(const[i,j]of[[-3,1],[3,-2],[2,3],[-2,-3],[0,4]]){P('grav',x+i+.5,y+j+.5,{r:0,s:1.1});spaer(g,x+i,y+j)}for(const[i,j]of[[2.3,1.2],[-1.6,2.4],[1.2,-2.2]]){P('candles',x+i,y+j);lamp(x+i,y+j,{s:.3,h:.36,lr:3.4,li:.9,cold:1})}},
  taarn({x,y,g,P,lamp}){const T=G.hgt;for(let i=-2;i<=2;i++)for(const[a,b]of[[i,-2],[-2,i]]){const k=(y+b)*N+x+a;g[k]=3;T[k]=5.4-(Math.abs(i-(-2))*.75)+((a*7+b*5)&1)*.5}for(const[a,b]of[[2,2]]){const k=(y+b)*N+x+a;g[k]=3;T[k]=1.7}P('rubble',x+3.4,y-.6,{s:1.4});P('rubble',x-.4,y+3.3,{s:1.3});P('torch',x+.5,y-.98,{r:0,h:1.35});lamp(x+.5,y-.75,{h:1.5,s:.7,lr:7,li:1.1})},
  noed({x,y,g,P,lamp}){P('tomb',x+.5,y-1.5,{r:0,s:1.1});g[(y-2)*N+x]=2;g[(y-2)*N+x+1]=2;for(let i=0;i<6;i++){const a=i/6*TAU+.3,X=x+.5+Math.cos(a)*4,Y=y+.5+Math.sin(a)*4;P(i%2?'pillar':'obelisk',X|0?(X|0)+.5:X,(Y|0)+.5,{r:0,s:i%2?1:1.5});spaer(g,X|0,Y|0)}for(const s of[-2,2]){P('candles',x+.5+s,y-1);lamp(x+.5+s,y-1,{s:.4,h:.4,lr:4,li:1})}},
  hul({x,y,g,P}){for(const[i,j,s]of[[-3,-3,2.4],[2,-4,2.9],[4,-1,2],[-4,1,1.8]]){P('sten',x+i+.5,y+j+.5,{s});spaer(g,x+i,y+j)}}};
PYNT.mark=function(o){const{P,put,house,jars,g,lamp,take,clear,Z}=o,E=G.earth;
  // første gang tegnes kun murene. Alt andet kommer i anden omgang
  const V=VIDDER.mark.steder;if(!P.length){for(const s of V)for(let j=-5;j<=5;j++)for(let i=-5;i<=5;i++)if(g[(s.y+j)*N+s.x+i]===1&&!G.vand[(s.y+j)*N+s.x+i])take(s.x+i,s.y+j,0);
    house({x:30,y:22,r:4},6,5,{hi:2.6});house({x:15,y:27,r:5},5,4,{hi:1.8});house({x:40,y:36,r:4},5,4,{hi:1.6});house({x:51,y:23,r:3},5,4,{hi:1.7});house({x:50,y:52,r:4},5,4,{hi:1.7});house({x:12,y:53,r:4},4,4);return}
  for(const s of V){for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++)if(E[(s.y+j)*N+s.x+i]>.3)E[(s.y+j)*N+s.x+i]*=.7;STEDER[s.id]({...o,x:s.x,y:s.y})}
  // porten til klostret: en mur med to tårne, der kan ses fra korsvejen
  for(let x=24;x<=38;x++){const t=x===27||x===28||x===34||x===35;for(const y of t?[7,8]:[8])if(Math.abs(x-31)>2){g[y*N+x]=3;G.hgt[y*N+x]=t?5.2:2.2+((x*5)%3)*.35}}
  // ild langs hovedvejen, skiftevis på hver side. Den brænder på den vej, der fører til det næste mål
  const ma=typeof mainQ==='function'&&H?mainQ():null,q=ma&&ma.a!=='mark'?vejNaeste('mark',landAf(ma.a)):null,mod=q&&q!=='mark'&&q!=='camp'?1:0;
  LAND.mark.hoved.forEach((v,n)=>{let l=0,side=1;for(let i=1;i<v.length;i++){const[ax,ay]=v[i-1],[bx,by]=v[i],d=Math.hypot(bx-ax,by-ay);for(let t=0;t<d;t+=.5){if((l+=.5)<5.5)continue;const X=ax+(bx-ax)*t/d,Y=ay+(by-ay)*t/d;let b=null,m=99;
      for(let j=-6;j<=6;j++)for(let k=-6;k<=6;k++){const x=(X|0)+k,y=(Y|0)+j,f=y*N+x,s=((x-X)*(by-ay)-(y-Y)*(bx-ax))*side;if(s<=0||G.vejAf[f]<1||G.vejAf[f]>1.5||!clear(x,y,0))continue;const e=Math.hypot(k,j);if(e<m){m=e;b=[x,y]}}
      if(!b)continue;l=0;side=-side;const[x,y]=b;P('brazier',x+.5,y+.5,{r:0,s:1.2});g[y*N+x]=2;take(x,y,1);if(n===mod||!n&&i<4&&mod)lamp(x+.5,y+.5,{h:1.2,s:1.15,lr:7.5,li:.95})}}});
  // klipperne har store sten på toppen, så man ser dem på afstand
  for(const[X,Y,q]of LAND.mark.aaben.klip)for(let i=0;i<4;i++){const a=i*1.9+X,x=X+Math.cos(a)*q*.42*(i?1:0),y=Y+Math.sin(a)*q*.42*(i?1:0);if(!g[(y|0)*N+(x|0)])P(i%2?'sten2':'sten',x,y,{s:i?rnd(1.5,2.2):rnd(2.4,3),klit:1})}
  // gravpladserne: rækker af grave, som man kan løbe igennem
  for(const[X,Y,w,h]of[[25,46,9,5],[37,48,8,4],[52,44,6,5],[37,29,7,5],[16,44,5,4]])for(let y=Y;y<Y+h*2;y+=2)for(let x=X;x<X+w*2-4;x+=2)if(R()<.62&&clear(x,y,0)){g[y*N+x]=2;take(x,y,0);P(pick(['grav','grav','grav','kors']),x+.5,y+.5,{r:rnd(-.12,.12),s:rnd(.95,1.15)})}
  // resten er spredt over hele landet, så ingen flade er tom, og ingen er lukket
  const spredt=(m,n,o={})=>{for(let i=0,t=0;i<n&&t<n*12;t++){const x=ri(5,N-6),y=ri(5,N-6);if(!clear(x,y,o.gap??1))continue;i++;if(!o.soft)g[y*N+x]=2;take(x,y,o.soft?0:o.gap??1);P(Array.isArray(m)?pick(m):m,x+.5,y+.5,{s:rnd(...(o.s||[.9,1.15])),...(o.r!==undefined?{r:o.r}:{})});if(o.lamp)lamp(x+.5,y+.5,o.lamp)}};
  spredt(['trae','trae2'],30,{s:[.95,1.45]});spredt(['sten','sten2'],20,{s:[.9,1.7]});spredt('statue',5,{gap:2,s:[1,1.3]});spredt('tomb',3,{gap:2,r:0});spredt('pillar',6,{r:0});spredt('candles',16,{soft:1,lamp:{s:.3,h:.36,lr:3.4,li:.85}});spredt('bones',12,{soft:1});spredt('brazier',4,{lamp:{lr:7}});
  for(let i=0;i<190;i++){const x=ri(5,N-6),y=ri(5,N-6);if(g[y*N+x]===1&&E[y*N+x]>.4&&!iVand(x,y))for(let k=0,n=ri(1,3);k<n;k++)P('graes',x+rnd(.1,.9),y+rnd(.1,.9),{s:rnd(.8,1.5)})}
  jars(Z[0],2,[3,5]);jars(Z[2],2,[3,6])};

/* ---------- Dem, der bor der ---------- */
const videNu=()=>G.land?VIDDER[G.area]:null,fundet=(a=G.area)=>(H.fund||{})[a]||[];
/* tomt omkring et sted, så dets egne folk står alene */
function stedFolk(s){const c={x:s.x+.5,y:s.y+.5},ro=rolig(),n=FUND.vagt[ro?0:1],lv=G.lv;
  const fri=(dx,dy)=>{let b=null,m=99;for(let j=-6;j<=6;j++)for(let i=-6;i<=6;i++){const x=s.x+i,y=s.y+j,d=Math.hypot(i-dx,j-dy);if(d<m&&naa(x+.5,y+.5)&&[1,-1,N,-N].every(k=>G.g[y*N+x+k]===1)&&!iVand(x,y)){m=d;b={x:x+.5,y:y+.5}}}return b||c};
  c.lv=ro?Math.min(2,niveau(c,LANDPORT())):niveau(c,LANDPORT())+1;G.lv=c.lv;
  const kiste=(dx,dy)=>{const p=fri(dx,dy);G.chests.push({...p,open:0,r:Math.PI/4,god:s.id});G.lights.push({...p,r:4.5,i:1,c:'warm'})},vagt=(p,k,o)=>{const e=foe(k,p.x,p.y,o);e.lv=c.lv;return e},let_=()=>pick(ro?ROLIG.mix[Math.min(1,roTrin())]:G.F.mix.filter(m=>!FOES[m].heavy));
  try{const f0=G.foes.length;
    if(s.id==='lejr'){for(let i=0;i<n+(ro?0:1);i++){const p=fri(...[[1,2],[-1,1.5],[2,-1],[-1.5,-1]][i]);vagt(p,let_())}kiste(0,-3)}
    else if(s.id==='trae'){const p=fri(0,3),e=vagt(p,'skel',{el:1});e.name=pick(NAVNE);e.sc=(e.sc||1)*1.15;e.hp=e.max=e.max*(ro?1:VERDEN.navn.liv);e.navn=1;if(!ro)for(let i=0;i<2;i++)vagt(fri(i*3-1.5,3.5),let_())}
    else if(s.id==='taarn'){vagt(fri(1,3),ro?'skel':pick(['vaern','skel','brute']),{el:ro?0:1});for(let i=0;i<n-1;i++)vagt(fri(3,i*2),let_());kiste(0,0)}
    else if(s.id==='noed'){const p=fri(0,0);fangeHer(p,n)}
    else if(s.id==='hul'){const p=fri(0,0),q={x:p.x,y:p.y,til:'hule',n:s.n,c:[.35,.8,.7],lv:c.lv,sted:s.id};G.gates.push(q);for(let i=0;i<n-1;i++)vagt(fri(i*4-2,3),let_())}
    const c2={...c,foes:G.foes.slice(f0),sted:s.id};for(const e of c2.foes)e.lv=c.lv;G.flokke.push(c2);G.hs.push(c)}finally{G.lv=lv}}
const livM=liv;liv=function(a,Z,s){const V=VIDDER[a];if(!V)return livM(a,Z,s);livM(a,Z,s);
  // ingen flok, kiste eller hændelse må stå oven i et af stederne
  const taet=o=>V.steder.some(s=>Math.hypot(s.x+.5-o.x,s.y+.5-o.y)<FUND.luft),ud=G.flokke.filter(taet),bort=new Set(ud.flatMap(f=>f.foes||[]));G.flokke=G.flokke.filter(f=>!ud.includes(f));G.foes=G.foes.filter(e=>!bort.has(e));
  G.chests=G.chests.filter(c=>!taet(c));
  for(const s of V.steder)stedFolk(s);G.nFoes=G.foes.length;
  G.pots=G.pots.filter(o=>![...G.chests,...G.gates,...G.npcs].some(q=>dist(q,o)<1.2))};
/* flokkene kommer igen i landet, men stedernes egne folk er væk, til man kommer tilbage en anden gang */
const flokM=flokHer;flokHer=function(c,o){return c.sted?undefined:flokM(c,o)};

/* intet andet tilfældigt flytter ind oven i et af stederne */
const stedM=sted;sted=function(min,o={}){const V=!o.z&&videNu();if(!V)return stedM(min,o);for(let t=0;t<9;t++){const c=stedM(min,o);if(!c||!V.steder.some(s=>Math.hypot(s.x+.5-c.x,s.y+.5-c.y)<FUND.luft))return c}return null};

/* ---------- At finde og at huske ---------- */
const pejl=()=>{const F=fundet();G.pejl=videNu().steder.filter(s=>!F.includes(s.id)).map(s=>({x:s.x+.5,y:s.y+.5}))};
const setPak=a=>{let s='';for(let i=0;i<a.length;i+=8){let b=0;for(let j=0;j<8;j++)b|=a[i+j]?1<<j:0;s+=String.fromCharCode(b)}return btoa(s)},setUd=t=>{const a=new Uint8Array(N*N),s=atob(t);for(let i=0;i<s.length*8&&i<a.length;i++)a[i]=s.charCodeAt(i>>3)>>(i&7)&1;return a};
HOOK.push((t,d)=>{const V=H&&!H.laan&&videNu();if(!V)return;const a=G.area;
  if(t==='build'){let s=null;try{s=(H.set||{})[a]&&setUd(H.set[a])}catch(e){}G.seen=kort[a]=s||new Uint8Array(N*N);G.setT=0;pejl();return}
  if(t==='chest'&&d.god){const lv=(d.lv||G.lv)+1;drop(d,{item:makeItem(lv,{q:R()<.25?3:2})});for(let i=0;i<3;i++)drop(d,{gold:Math.round(rnd(4,8)*(1+.5*lv))});return}
  if(t!=='tick'||!G.p||G.p.dead)return;
  if((G.setT=(G.setT||0)+d)>2){G.setT=0;(H.set=H.set||{})[a]=setPak(G.seen)}
  const F=fundet(a);for(const s of V.steder)if(!F.includes(s.id)&&Math.hypot(s.x+.5-G.p.x,s.y+.5-G.p.y)<FUND.r){((H.fund=H.fund||{})[a]=F).push(s.id);pejl();SFX.item();ring(s.x+.5,s.y+.5,3,[1,.8,.4],0xffc060,1,.7);gain(NEED(H.lvl)*FUND.xp);toast(s.n,s.ord,'#ffd75e',5);
      if(F.length===V.steder.length)later(2.5,()=>{toast('Du har fundet alle stederne',AREAS[a].n,'#ffd75e',5);drop(G.p,{item:makeItem(H.lvl+1,{q:FUND.alle})});SFX.rare&&SFX.rare(3)});persist()}});
/* det, kortet viser af stederne: [x, y, fundet] */
window.stederPaaKort=()=>{const V=videNu(),p=G.p;if(!V||!p)return[];const F=fundet();return V.steder.filter(s=>F.includes(s.id)||dist(p,s)<FUND.spor).map(s=>({x:s.x+.5,y:s.y+.5,f:F.includes(s.id)}))};
