/* DREADKNELL: veje, nedgange og porte, der ser ud som det sted, de fører hen, og det land, de ligger i.
   1. FARVEN siger altid, hvad det er, i alle lande og på begge kort (PORTF): blå er vejen videre til et nyt land og vejen op eller hjem, grøn er en nedgang, rød er en dødsport, lilla er en revne, og orange er en kæmpe. Kun en port, der åbnes med købet (q.koeb), er gylden (PORTKOEB).
      portSlags(q) er det eneste sted, der afgør det. Giv aldrig en port sin egen farve; q.c bliver sat herfra (portFarve). Rødt på jorden er fare i kamp (overblik.js), så en dødsport har aldrig rødt på jorden, kun rød røg i luften.
   2. FORMEN følger landet (NEDFORM): [navn på figuren i nedting.js, hvad der ellers hører til]. Et land uden en linje har de gamle buer. Et nyt land er en linje her og en figur i nedting.js; intet sted i landene skal ændres.
   3. PLADSEN: nedgangen står skråt, så man ser lige ned ad trappen, og kan stilles hvor som helst. NEDC er de felter, den spærrer. Er der ikke plads, hvor en tilfældig hule er lagt, rykker den hen til det nærmeste sted med plads (nedRyk).
      Hullet i jorden er kun en tegning: gulvet, og havet under det, tegnes ikke inden for NEDMAAL (uHul i gfx.js og bund.js), og skakten bliver tegnet nedenunder.
   En skjult hule får først sit hul og spærrer først sine felter, når den er fundet. Prøves i tools/t-nedgange.js; hop.js har en side med dem alle. */
const PORTF={
  land:{c:[.42,.7,1],hex:'#8fb8ff',tx:'#c4d8ff',lc:0x7ab0ff},
  ned:{c:[.16,1,.52],hex:'#5fe39a',tx:'#b4f5cd',lc:0x3affa0},
  doed:{c:[1,.09,.05],jord:[.8,.68,.52],hex:'#ff5648',tx:'#ffb0a6',lc:0xff2a18},
  revne:{c:[.7,.3,1],hex:'#c07bff',tx:'#dfc0ff',lc:0xa050ff},
  kaempe:{c:[1,.6,.18],hex:'#ffa94a',tx:'#ffd2a0',lc:0xffa040}};
const NEDFORM={mark:{rede:'ned_krypt',hule:'ned_krypt'},kyst:{by:'ned_vand',vrag:'ned_vrag',hule:'ned_vand'},
  skov:{hoj:'ned_hoej',dyb:'ned_dyb',hule:'ned_rodhul'},lund:{rod:'ned_rod',hule:'ned_stub'},mose:{kro:'ned_kro',hule:'ned_toerv'},oerken:{soltempel:'ned_sol',hule:'ned_sandgrav'},
  slagge:{glod:'ned_esse',spejl:'ned_spejl',hjerte:'ned_klokke',hule:'ned_skakt'},vindeby:{raadhus:'ned_raadhus',hule:'ned_kaelder'},
  vidde:{taarn:'ned_taarn',ulvehi:'ned_ulvehi',hule:'ned_isrev'},tinder:{grotte:'ned_syng',hule:'ned_mine'}};
/* figurer med hul i jorden, og de felter, en figur spærrer ud over NEDC */
const NEDHUL={};for(const a in NEDFORM)for(const t in NEDFORM[a])if(NEDFORM[a][t]!=='ned_vrag')NEDHUL[NEDFORM[a][t]]=1;
const NEDEKS={ned_vrag:[[1,-2],[-2,1],[1,-3],[-3,1]]},DOEDF=[[-1,0],[0,-1],[-1,-1]];
/* felterne, nedgangen spærrer, set fra det felt, man går ind i, og hvor tæt på midten man skal være, før man er på vej ned */
const NEDC=[[-1,0],[0,-1],[-1,-1],[-2,-1],[-1,-2],[-2,-2],[0,-2],[-2,0],[1,-1],[-1,1]],NEDT={port:.5,ryk:7,doed:3,hul:4,vand:-.52};
const portSlags=q=>q.grad?null:q.til==='doedsport'?'doed':q.til==='revne'?'revne':q.til==='kaempe'?'kaempe':q.ud||q.op||LAND[q.til]||q.til==='camp'?'land':'ned',PORTKOEB={c:[1,.7,.22],hex:'#ffcf6a',tx:'#ffe3a6',lc:0xffc861},portFarve=q=>q.koeb?PORTKOEB:PORTF[portSlags(q)]||null;   // en port, der hører til købet, er gylden som købsknappen, til den er låst op
const nedForm=(q,a=G.area)=>G.land&&portSlags(q)==='ned'&&!G.laan&&NEDFORM[a]?NEDFORM[a][q.til]||null:null;
/* et punkt set fra nedgangen: u er til siden, w er ud mod den, der kommer */
const nedUW=(q,o)=>{const x=o.x-q.x,y=o.y-q.y;return[(x-y)*Math.SQRT1_2,(x+y)*Math.SQRT1_2]};
const nedInde=(q,o,l=0)=>{const[u,w]=nedUW(q,o);return Math.abs(u)<NEDMAAL.b+l&&w<NEDMAAL.fra+l&&w>NEDMAAL.til-l};
/* er der plads til en nedgang i det felt? Hele hullet skal ligge på åbent, tørt gulv, og de felter omkring, man kunne gå på før, skal stadig hænge sammen uden om det. Så kan den aldrig lukke en vej */
function nedFri(x,y){if(x<6||y<6||x>N-6||y>N-6)return false;const fri=(i,j)=>{const k=(y+j)*N+x+i;return G.g[k]===1&&(!G.naas||!!G.naas[k])&&!iVand(x+i,y+j)},hul=(i,j)=>NEDC.some(c=>c[0]===i&&c[1]===j);
  if(!NEDC.every(c=>fri(...c))||!fri(0,0)||!fri(1,0)||!fri(0,1)||!fri(1,1))return false;const set=new Set(['0,0']),L=[[0,0]];
  for(let n=0;n<L.length;n++)for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const i=L[n][0]+a,j=L[n][1]+b,k=i+','+j;if(i<-4||j<-4||i>3||j>3||set.has(k)||hul(i,j)||G.g[(y+j)*N+x+i]!==1)continue;set.add(k);L.push([i,j])}
  for(let j=-4;j<=3;j++)for(let i=-4;i<=3;i++)if(!hul(i,j)&&fri(i,j)&&!set.has(i+','+j))return false;return true}
/* så meget fylder figuren til hver side og bagud, og der må ikke stå et træ midt i den */
const NEDBAG={ned_krypt:[1.35,3.1],ned_vrag:[2.7,2.4]};for(const n in NEDHUL)if(!NEDBAG[n]&&n!=='ned_vand')NEDBAG[n]=[1.9,3.5];
/* gør plads: spær felterne, og fjern det, der stod, hvor hullet er. fast: en port fra kortet, hvor den gamle bue og dens mur skal væk */
/* G.naas ændres kun af de faste porte: de tilfældige ligger ikke ens hver gang, og så ville de glemte lys flytte sig */
function nedLaeg(q,fast){const x=q.x|0,y=q.y|0;
  if(!fast&&[G.p,...G.foes,...G.allies||[],...G.npcs].some(e=>e&&NEDC.some(([i,j])=>Math.abs(e.x-x-i-.5)<.75&&Math.abs(e.y-y-j-.5)<.75)))return false;
  for(const[i,j]of[...NEDC,...NEDEKS[q.ned]||[]]){const k=(y+j)*N+x+i;G.g[k]=2;if(fast&&G.naas)G.naas[k]=0;if(NEDC.some(c=>c[0]===i&&c[1]===j)){if(G.vand)G.vand[k]=0;if(G.hgt)G.hgt[k]=0}}
  // ved en fast nedgang brænder faklerne varmt, så det grønne lys nedefra er det eneste farvede. Ved vraget står der kun én, for skroget fylder
  if(fast){if(q.ned==='ned_vrag'){const v=o=>Math.abs(o.x-q.x+2)<.3&&Math.abs(o.y-q.y)<.9;G.lamps=G.lamps.filter(o=>!v(o));G.props=G.props.filter(o=>!(o.m==='brazier'&&v(o)))}for(const l of G.lamps)if(dist(l,q)<3)l.cold=l.vio=0;for(const l of G.lights)if(dist(l,q)<3&&(l.c==='cold'||l.c==='vio'))l.c='warm'}
  q.nedA=1;nedRyd(q,fast);
  for(const[i,j]of[[0,0],[1,0],[0,1],[1,1]]){const k=(y+j)*N+x+i,c={x:x+i+.5,y:y+j+.5};if(G.g[k]===2&&![...G.props,...G.chests,...G.shrines].some(o=>dist(o,c)<.8)&&!((G.omg||{}).vaelt||[]).some(v=>(v.celler||[]).some(([a,b])=>a===x+i&&b===y+j)))G.g[k]=1}   // det, der stod foran, er ryddet væk, så feltet må ikke blive ved med at spærre
  return true}
function nedRyd(q,fast){const[B,D]=NEDBAG[q.ned]||[0,0],bag=o=>{const[u,w]=nedUW(q,o);return Math.abs(u)<B&&w<0&&w>-D},bort=o=>o.m!=='waystone'&&bag(o)||nedInde(q,o,o.m==='graes'||o.m==='candles'?.1:.42)||nedInde({x:q.x-.55,y:q.y-.55},o,.3);
  G.props=G.props.filter(o=>!(bort(o)||fast&&/^(arch|pillar|stub)$/.test(o.m)&&dist(o,q)<2.6&&o.y<q.y+.2));G.lamps=G.lamps.filter(o=>!bort(o));G.pots=G.pots.filter(o=>!bort(o)&&dist(o,q)>1.5)}
/* en tilfældig hule rykker hen til det nærmeste felt, hvor der er plads. Stenene omkring den følger med */
function nedRyk(q){const x0=q.x|0,y0=q.y|0;if(nedFri(x0,y0))return true;const taget=[...G.gates.filter(o=>o!==q),G.way,G.start,...G.chests,...G.shrines,...G.things,...G.npcs,...G.plads,G.fos].filter(Boolean);let b=null,m=99;
  for(let j=-NEDT.ryk;j<=NEDT.ryk;j++)for(let i=-NEDT.ryk;i<=NEDT.ryk;i++){const d=Math.hypot(i,j),o={x:x0+i+.5,y:y0+j+.5};if(d<m&&nedFri(x0+i,y0+j)&&!taget.some(t=>dist(t,o)<3.2)){m=d;b=o}}
  if(!b)return false;const dx=b.x-q.x,dy=b.y-q.y;for(const o of G.props)if(q.skjult&&(o.m==='rubble'||o.m==='sten2')&&Math.abs(dist(o,q)-.95)<.02){o.x+=dx;o.y+=dy}q.x=b.x;q.y=b.y;return true}
/* et træ foran porten ville dække den, set fra kameraet. Det bliver fældet, og man kan gå, hvor det stod */
const NEDTRAE=/^(trae2?|loevtrae2?|pil|gran|palme)$/;
function nedUdsyn(q){G.props=G.props.filter(o=>{if(!NEDTRAE.test(o.m))return true;const[u,w]=nedUW(q,o);if(Math.abs(u)>2.6||w<-2.6||w>4.6)return true;const k=(o.y|0)*N+(o.x|0);if(G.g[k]===2&&!NEDC.some(([i,j])=>(q.y|0)+j===(o.y|0)&&(q.x|0)+i===(o.x|0)))G.g[k]=1;return false})}
/* et alter eller en kiste, der tilfældigvis ligger op ad en dødsport, rykker et stykke væk sammen med sin sten og sit lys. Porten selv står altid samme sted */
function nedFlyt(o,q){let b=null,m=99;for(let j=-8;j<=8;j++)for(let i=-8;i<=8;i++){const c={x:(o.x|0)+i+.5,y:(o.y|0)+j+.5},d=dist(c,o);if(d<m&&dist(c,q)>=NEDT.doed+.6&&naa(c.x,c.y)&&fri4(c.x,c.y)&&!iVand(c.x,c.y)&&![...G.gates,G.way,...G.shrines,...G.chests,...G.npcs,...G.things].some(t=>t&&t!==o&&dist(t,c)<2)){m=d;b=c}}
  if(!b)return;const x=o.x,y=o.y;for(const l of[G.props,G.lights,G.lamps])for(const p of l)if(p!==o&&Math.abs(p.x-x)<.05&&Math.abs(p.y-y)<.05){p.x=b.x;p.y=b.y}o.x=b.x;o.y=b.y}
/* VEJENE MELLEM LANDENE (vej_land i nedting2.js): figuren vælges af det land, vejen fører HEN til, og vender efter q.ind eller efter den kant, vejen ligger ved. En vej kan derfor flyttes uden at ændre noget her.
   Ligger landet bag porten, set fra kameraet, ville det øverste dække helten, og så bruges den lave udgave */
const VEJP={ud:.9,bred:3.4,trae:4.2};   // så langt ude porten står, hvor bred den er til hver side, og hvor langt væk træer bliver fældet
const vejRet=q=>q.ind||(q.x<5?[1,0]:q.x>N-6?[-1,0]:q.y<5?[0,1]:[0,-1]);
function vejLaeg(q){const R=vejRet(q),l=Math.hypot(...R)||1;q.vejR=[R[0]/l,R[1]/l];q.vej='vej_'+q.til+(q.vejR[0]+q.vejR[1]<-.2?'_lav':'');nedUdsyn(q);
  // det, der stod, hvor stolperne er, er væk. De gamle fakler ved vejen bliver stående længere inde
  const[ix,iy]=q.vejR,i=o=>{const x=o.x-q.x,y=o.y-q.y,u=-x*iy+y*ix,w=x*ix+y*iy;return Math.abs(u)<VEJP.bred&&w<.75&&w>-3};
  // et træ ved porten ville dække den. Stod det inde på landet, kan man nu gå der
  G.props=G.props.filter(o=>{if(o.m==='waystone')return true;if(NEDTRAE.test(o.m)&&dist(o,q)<VEJP.trae){const x=o.x|0,y=o.y|0,k=y*N+x,w=(o.x-q.x)*ix+(o.y-q.y)*iy;if(w>1&&G.g[k]===2&&[1,-1,N,-N].some(d=>G.g[k+d]===1))G.g[k]=1;return false}return!i(o)});
  // et enkelt hul i selve vejen bliver fyldt, så man ikke skal uden om det for at komme gennem porten
  for(let w=0;w<4;w++)for(let u=-1;u<2;u++){const x=Math.floor(q.x+ix*w-iy*u),y=Math.floor(q.y+iy*w+ix*u),k=y*N+x;if(x>1&&y>1&&x<N-2&&y<N-2&&G.g[k]===0)G.g[k]=1}
  G.lamps=G.lamps.filter(o=>!i(o));G.pots=G.pots.filter(o=>!i(o))}
/* de faste porte lægges, før fjender og kister får deres pladser, og hulerne lige bagefter. Terrænet er bygget færdigt inden, så det er det samme land som før */
const livNed=liv;liv=function(a,Z,s){
  for(const q of G.gates)if(nedForm(q,a)){q.ned=nedForm(q,a);nedLaeg(q,1);nedUdsyn(q)}
  livNed(a,Z,s);
  for(const q of G.gates){const f=!q.nedA&&nedForm(q,a);if(!f||!nedRyk(q))continue;q.ned=f;nedUdsyn(q);
    // stenene om en skjult hule ligger i en kreds, og hullet kommer først, når den er fundet. Det løse, der ville hænge i luften, er væk fra starten
    if(q.skjult)G.props=G.props.filter(o=>!((o.m==='graes'||o.m==='candles'||o.m==='bones')&&nedInde(q,o,.15)));else nedLaeg(q)}
  for(const q of G.gates){if(q.ud&&(LAND[q.til]||q.til==='camp'))vejLaeg(q);const f=portFarve(q);if(f)q.c=f.c}};
/* porte, der kommer til senere (revner, genveje, portalen hjem), får farven, første gang de ses her. En fundet hule åbner sit hul, så snart ingen står i vejen */
HOOK.push(t=>{if(t==='build'&&G.land){const q=G.gates.find(q=>q.til==='doedsport');if(q){nedUdsyn(q);for(const[i,j]of DOEDF)G.g[((q.y|0)+j)*N+(q.x|0)+i]=2;for(const o of[...G.shrines,...G.chests])if(dist(o,q)<NEDT.doed)nedFlyt(o,q)}}   // G.naas røres ikke: andre faste ting i landet finder deres plads efter den, og den skal være ens hver gang
  // figurerne bliver lavet, mens skærmen er mørk, så det ikke hakker, når man når frem til dem
  if(t==='build'&&G.land&&window.NEDTING&&NEDTING.byg)for(const q of G.gates)if(q.vej||q.ned)NEDTING.byg(q.vej||q.ned);
  if(t!=='tick'&&t!=='enter'&&t!=='build'||!G.gates)return;
  for(const q of G.gates){if(!q.fv){q.fv=1;const f=portFarve(q);if(f)q.c=f.c}if(q.ned&&!q.nedA&&!q.skjult&&t==='tick'&&nedLaeg(q))GFX.igen()}});
/* helten går et trin ned, før han er væk */
const nedSynk=(x,y)=>{if(G.land)for(const q of G.gates)if(q.nedA&&NEDHUL[q.ned]&&Math.abs(q.x-x)<2&&Math.abs(q.y-y)<2){const[u,w]=nedUW(q,{x,y});if(Math.abs(u)<NEDMAAL.b&&w<NEDMAAL.fra)return-Math.min(.75,(NEDMAAL.fra-w)*NEDMAAL.dyb/(NEDMAAL.fra-NEDMAAL.til))}return 0};

/* ---------- Mærkerne på kortene ---------- */
const MKORT={port:9};   // mærkets halve bredde på det lille kort
/* samme form på det lille og det store kort: pil for en vej, trappe for en nedgang, kranie for en dødsport, revne for en revne og krone af sten for en kæmpe. r er halvdelen af mærkets bredde */
function portMaerke(c,q,x,y,r){const s=portSlags(q),F=portFarve(q);if(!F){c.fillStyle='rgb('+(q.c||[1,.6,.3]).map(v=>Math.min(255,v*255)|0)+')';c.beginPath();c.arc(x,y,r*.75,0,TAU);c.fill();return}const a=q.laas?.5:1;c.save();c.translate(x,y);c.scale(r/10,r/10);c.globalAlpha*=a;c.lineJoin=c.lineCap='round';
  const sti=(...L)=>{c.beginPath();L.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y))},fyld=()=>{c.closePath();c.strokeStyle='#07090d';c.lineWidth=5;c.stroke();c.fillStyle=F.hex;c.fill()};
  if(s==='land'){sti([0,-10],[10,1],[4.5,1],[4.5,10],[-4.5,10],[-4.5,1],[-10,1]);fyld()}
  else if(s==='ned'){sti([-10,-9],[-3.5,-9],[-3.5,-3],[3,-3],[3,3],[9.5,3],[9.5,10],[-10,10]);fyld()}
  else if(s==='revne'){sti([2,-12],[7,-3],[3,-1],[7,11],[-3,1],[1,-1],[-5,-10]);fyld()}
  else if(s==='kaempe'){sti([-10,9],[-10,-6],[-5,0],[0,-10],[5,0],[10,-6],[10,9]);fyld()}
  else{c.beginPath();c.arc(0,-2,9.5,Math.PI*.82,Math.PI*2.18);c.lineTo(5.5,10);c.lineTo(-5.5,10);fyld();c.fillStyle='#160605';for(const d of[-1,1]){c.beginPath();c.arc(d*3.9,-1.2,2.7,0,TAU);c.fill()}c.fillRect(-2.6,5.6,1.7,4.4);c.fillRect(.9,5.6,1.7,4.4)}
  c.restore()}

/* ---------- Tegningen ---------- */
/* X er tegningens hjælpere fra gfx.js. nedHuller fylder uHul: de fire nærmeste huller, x, y og halve mål, målt fra midten af hullet */
function nedHuller(G,U,hx,hz){const V=U.uHul.value;let n=0;if(G.land)for(const q of G.gates||[])if(q.nedA&&NEDHUL[q.ned]&&!q.skjult&&n<NEDT.hul&&Math.hypot(q.x-hx,q.y-hz)<26){const m=(NEDMAAL.fra+NEDMAAL.til)/2*Math.SQRT1_2;V[n++].set(q.x+m,q.y+m,NEDMAAL.b,(NEDMAAL.fra-NEDMAAL.til)/2)}while(n<NEDT.hul)V[n++].set(0,0,-1,-1)}
let nedVM=null;
/* de færdige figurer (ting3d.js) og hvordan de står i nedgangen: x, y, z, hældning, drejning og størrelse. De sættes på, når de er hentet */
const NEDFIG={ned_krypt:['kapel',0,-.12,-2.15,0,0,1],ned_vrag:['vrag',-1,-.95,-.95,-.42,-.35,1.38],doed:['doed',0,-.05,-.35,0,0,.92]};
const DOEDLYS={mark:[.8,.8,.85],lund:[.8,.68,.5],mose:[.62,.72,.52],skov:[.8,.62,.5],oerken:[1.5,1.15,.75],slagge:[.5,.45,.45],kyst:[1.05,1.05,.9],vindeby:[.95,.75,.65],vidde:[.95,1.15,1.4],tinder:[.85,.88,1.15]};   // stenens farve i hvert land
window.nedTing=G=>G.land?[...new Set((G.gates||[]).map(q=>(NEDFIG[q.til==='doedsport'?'doed':q.ned]||[])[0]).filter(Boolean))]:[];
function nedFigur(n,k){const F=NEDFIG[k];if(!F||n.figur)return;const f=TING.har(F[0]);if(!f)return;const m=n.figur=new THREE.Mesh(f.geo,f.mat);if(k==='doed'){const c=DOEDLYS[G.area]||[1,1,1];f.mat.color.setRGB(...c)}m.position.set(F[1],F[2],F[3]);m.rotation.set(F[4],F[5],0);m.scale.setScalar(F[6]);m.castShadow=m.receiveShadow=true;n.g.add(m)}
/* vandet i trappen på kysten: klart ved det øverste trin og dybere nede, med skum i kanten og lys fra bunden */
function nedVand(X){if(nedVM)return nedVM;const T=THREE;return nedVM=new T.ShaderMaterial({uniforms:X.U,transparent:true,depthWrite:false,vertexShader:'uniform sampler2D uHt;uniform float uHk;varying vec2 vU;varying vec3 vW;void main(){vU=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;if(uHk>0.)w.y+=texture2D(uHt,(modelMatrix[3].xz+16.5)/uHk).r;gl_Position=projectionMatrix*viewMatrix*w;}',
  fragmentShader:`uniform sampler2D uFx;uniform float uT;uniform vec3 uAmb;varying vec2 vU;varying vec3 vW;void main(){float d=1.-vU.y,a=texture2D(uFx,vW.xz*.23+vec2(uT*.02,-uT*.013)).b,b=texture2D(uFx,vW.xz*.61-vec2(uT*.03,uT*.021)).b,h=a*.6+b*.4;
    vec3 c=mix(vec3(.05,.24,.23),vec3(.01,.1,.1),smoothstep(0.,.7,d));c*=.7+h*.7;c+=vec3(.1,.85,.5)*smoothstep(.35,1.,d)*(.12+.5*h*h);
    float k=min(min(vU.x,1.-vU.x)*1.7,min(vU.y,1.-vU.y)*2.6),sk=smoothstep(.09,.0,k+(h-.5)*.12);c+=vec3(.5,.62,.6)*sk*.4+vec3(.55,.8,.75)*smoothstep(.62,.72,h)*.16;gl_FragColor=vec4(c,mix(.5,.9,smoothstep(0.,.6,d))+sk*.1);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`})}
/* tegner en nedgang med egen form. Svaret er 1, når den er tegnet, og 0, når den gamle måde skal bruges */
function nedTegn(e,t,dt,X){if(e.til==='doedsport')return doedTegn(e,t,X);if(e.vej)return vejTegn(e,t,X);if(!e.nedA)return 0;const{bb,part,light,stykke,scene}=X,F=PORTF.ned,k=e.laas?.35:1,s=Math.SQRT1_2,ud=(u,w)=>[e.x+(u+w)*s,e.y+(w-u)*s],n=stykke(e,NEDTING.byg(e.ned),t);nedFigur(n,e.ned);// en skjult hule skyder op af jorden, når den er fundet
  if(e.til==='hule')e.rejst=Math.min(1,(e.rejst||0)+dt*.8);n.g.position.set(e.x,e.til==='hule'?-3*Math.pow(1-e.rejst,2):0,e.y);n.g.rotation.y=Math.PI/4;
  const M=NEDMAAL,vand=e.ned==='ned_vand';if(vand&&!n.vand){const l=M.fra-M.til,z0=M.fra+NEDT.vand*l/M.dyb,z1=M.til+.02,m=n.vand=new THREE.Mesh(new THREE.PlaneGeometry(M.b*2,z0-z1).rotateX(-Math.PI/2),nedVand(X));m.position.set(0,NEDT.vand,(z0+z1)/2);m.renderOrder=1;n.g.add(m);n.slut=()=>m.geometry.dispose()}
  // lyset fra bunden: et skær, der ånder, og støv eller bobler, der stiger
  if(e.ned==='ned_vrag'){const[a,b]=ud(0,-.75),v=.85+.15*Math.sin(t*1.3);bb.add(a,.75,b,1,1.1,F.c,1,.2*k*v);light(...ud(0,.1).flatMap((c,i)=>i?[.8,c]:[c]),F.lc,.9*k*v);if(Math.random()<.2*k){const[x,y]=ud(Math.random()-.5,-.5);part.add(x,.2+Math.random(),y,F.c,.06)}return 1}
  const v=.86+.14*Math.sin(t*1.7+e.x),[bx,by]=ud(0,M.til+.35);
  bb.add(bx,-M.dyb+.75,by,1.15,1.15,F.c,1,.17*k*v);bb.add(bx,-.2,by,.7,1.7,F.c,2,.07*k*v,e.x);light(bx,-.75,by,F.lc,1.5*k*v);
  if(Math.random()<.35*k){const[x,y]=ud(Math.random()*1.4-.7,M.til+Math.random()*2);part.add(x,-M.dyb*.6+Math.random()*2.1,y,F.c,vand?.055:.07)}
  return 1}
/* vejen til et andet land: porten ligner det land, man kommer til, og et blåt skær i åbningen siger, at man kan gå igennem */
function vejTegn(e,t,X){const{bb,dd,part,stykke}=X,F=portFarve(e).c,k=e.laas?.3:1,[ix,iy]=e.vejR,n=stykke(e,NEDTING.byg(e.vej),t);n.g.position.set(e.x-ix*VEJP.ud,0,e.y-iy*VEJP.ud);n.g.rotation.y=Math.atan2(ix,iy);
  const v=.85+.15*Math.sin(t*1.4+e.x),px=e.x-ix*VEJP.ud,py=e.y-iy*VEJP.ud;dd.add(e.x,.05,e.y,1.2,0,F,5,.35*k,e.x);bb.add(px,1.1,py,1.5,1.7,F,1,.13*k*v);bb.add(px,1.4,py,1.1,1.6,F,2,.12*k*v,3);
  if(Math.random()<.35*k){const a=Math.random()*2.4-1.2;part.add(px-iy*a,Math.random()*2.2,py+ix*a,F,.07)}return 1}
/* dødsporten: øjnene gløder, og rød røg vælter ud af åbningen og stiger til vejrs. Der er intet lys på jorden, for rødt på jorden er fare */
function doedTegn(e,t,X){const{bb,part,stykke}=X,F=PORTF.doed.c,k=e.laas?.35:1,s=Math.SQRT1_2,ud=(u,w)=>[e.x+(u+w)*s,e.y+(w-u)*s],n=stykke(e,NEDTING.doed(G.area),t);nedFigur(n,'doed');n.g.position.set(e.x,0,e.y);n.g.rotation.y=Math.PI/4;
  const[mx,my]=ud(0,-.3),v=.8+.2*Math.sin(t*2.1);bb.add(mx,1.25,my,1.2,2,F,1,.07*k*v);
  for(let i=0;i<9;i++){const q=(t*.16+i/9)%1,b=Math.sin(i*2.4+t*.5),[x,y]=ud(b*(.42+q*.5),-.22+q*.25),z=.35+q*3.3,h=.75+q*1.1;bb.add(x,z,y,h,h,[.6,.035,.02],3,.11*k*Math.sin(q*Math.PI)*(1-q*.35),i*1.7+t*.12)}
  for(const d of[-1,1]){const[x,y]=ud(d*.19,.2);bb.add(x,3.16,y,.4,.34,F,1,.6*k*v)}
  if(Math.random()<.4*k){const[x,y]=ud(Math.random()*1.2-.6,-.1);part.add(x,.4+Math.random()*2.6,y,F,.07)}return 1}
/* hvor højt navnet står, så det ikke dækker åbningen */
window.nedHoejde=q=>q.til==='doedsport'?4.5:q.vej?4:q.nedA?q.ned==='ned_vand'?2.2:3.7:0;
