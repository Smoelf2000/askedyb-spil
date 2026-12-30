/* DREADKNELL: falder man ved en boss, starter "Prøv igen" lige uden for bossens rum og ikke ved indgangen. Stedet bygges forfra som før, og bossen har fuldt liv.
   Det gælder også revnens vogter. Kæmperne har kun én afsats, og dér står man allerede ved siden af, så de er ikke med.
   Pladsen findes på vejen fra indgangen: så tæt på som muligt, men uden for rummet, hvor bossen ikke ser helten. Flokke og fælder tæt på pladsen er væk, resten af stedet er som altid. Prøves i tools/t-igen.js. */
const IGEN={naer:7,set:10.5,fri:9,faelde:6};   // naer: mindste afstand til bossen, set: mindste afstand, hvis der er frit udsyn (den vågner ved 9), fri: så langt væk er den nærmeste flok, faelde: og den nærmeste fælde (en flamme når 4)
let igenSted=null,igenNu=false;
const igenHerre=()=>G.land||G.safe||G.kz||G.rooms.length<2?null:G.boss&&G.boss.hp>0?G.boss:G.foes.find(e=>e.vogter&&e.hp>0)||null;
const igenVagt=(e,o)=>!!e.vogter&&dist(o,e)<3;   // de tre, der står om revnens vogter
/* kaldes fra died() i ui.js. Var bossen vågnet, eller startede man allerede ved den, gælder det næste forsøg samme sted */
function igenFald(){const e=igenHerre(),s=igenSted;igenSted=e&&(e.awake||s&&s.a===G.area&&s.f===G.f)?{a:G.area,f:G.f}:null;return !!igenSted}
function igenGo(){igenNu=!!igenSted;try{go(G.area,G.f)}finally{igenNu=false}}
/* vejen fra indgangen til bossen, felt for felt */
function igenVej(e){const D=new Int16Array(N*N).fill(-1),m=(e.y|0)*N+(e.x|0),q=[m],L=[];D[m]=0;for(let i=0;i<q.length;i++)for(const d of[1,-1,N,-N])if(G.g[q[i]+d]===1&&D[q[i]+d]<0){D[q[i]+d]=D[q[i]]+1;q.push(q[i]+d)}
  let k=(G.start.y|0)*N+(G.start.x|0);if(D[k]<0)return L;while(D[k]>0){L.push(k);k+=[1,-1,N,-N].find(d=>D[k+d]===D[k]-1)}return L}
function igenPlads(e){const id=G.rooms.length,L=igenVej(e),ind=L.findIndex(k=>G.room[k]===id),V=G.foes.filter(o=>o===e||igenVagt(e,o)),T=[...G.chests,...G.shrines,...G.things,...G.npcs,...G.gates];
  for(let i=(ind<0?L.length:ind)-1;i>0;i--){const c={x:L[i]%N+.5,y:(L[i]/N|0)+.5};if(dist(c,e)<IGEN.naer||V.some(o=>dist(o,c)<IGEN.set&&los(o,c))||!fri4(c.x,c.y)||rundVed(c.x,c.y)||T.some(o=>dist(o,c)<1.2))continue;const n=L[i+1];return{...c,a:Math.atan2((n/N|0)+.5-c.y,n%N+.5-c.x)}}return null}
const buildIg=build;build=function(a,f){buildIg(a,f);if(!igenNu||!igenSted||igenSted.a!==G.area||igenSted.f!==G.f){igenSted=null;return}igenNu=false;
  const e=igenHerre();if(!e)return;const c=igenPlads(e);if(!c)return;
  const p=G.p;p.x=G.start.x=c.x;p.y=G.start.y=c.y;p.a=c.a;G.pots=G.pots.filter(o=>dist(o,c)>1.2);G.foes=G.foes.filter(o=>o===e||igenVagt(e,o)||dist(o,c)>IGEN.fri);if(G.omg)G.omg.faelder=G.omg.faelder.filter(f=>dist(f,c)>IGEN.faelde)};
