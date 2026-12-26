/* DREADFALL: de andre vide lande, bygget som Gravmarken (marken.js). Hvert land beholder sine pletter, veje og porte, men det hele flytter ud på 96 felter på hver led,
   jorden gror sammen til én flade, og klipper, søer, lava eller hav former den. Hvert land har sin hovedvej, sine egne syv steder og sine egne pejlemærker.
   VIDT[a]: hoved: hovedvejene i de gamle mål (nr. 0 går gennem landet, de andre går ud fra et af dens punkter). klip: [antal, mindste, største radius]. soe: søer i de nye mål.
   steder: k siger, hvem der er der (stedFolk i marken.js), og byg stiller pejlemærket op med hjælperne i byg_(). sidst: det, der er spredt over hele landet */
const byg_=f=>o=>{const{x,y,g,P,lamp}=o,til=(m,dx,dy,s=1,b=0,r=0,e={})=>{P(m,x+dx+.5,y+dy+.5,{s,r,...e});if(b>=0)spaer(g,x+Math.round(dx),y+Math.round(dy),b)};
  f({...o,til,
    kreds:(m,n,q,s=1,b=0,v=.3)=>{for(let i=0;i<n;i++){const a=i/n*TAU+v;til(Array.isArray(m)?m[i%m.length]:m,Math.round(Math.cos(a)*q),Math.round(Math.sin(a)*q),s*rnd(.92,1.08),b,Math.atan2(-Math.cos(a),-Math.sin(a)))}},
    lys:(dx,dy,e={})=>{const m=e.m||'candles';P(m,x+dx,y+dy,{r:0,s:e.s||1});if(m!=='candles')spaer(g,Math.floor(x+dx),Math.floor(y+dy));lamp(x+dx,y+dy,{s:m==='candles'?.38:1,h:m==='candles'?.38:1.2,lr:e.lr||5,li:e.li||1,cold:e.cold})},
    baal:(dx=0,dy=0)=>{til('baalsted',dx,dy,1.3);lamp(x+dx+.5,y+dy+.5,{h:.5,s:1.5,lr:8,li:1.25})},
    /* to høje mure i en vinkel, som resten af et tårn. n: hvor lange, h: hvor høje */
    taarn:(n=2,h=5.4)=>{for(let i=-n;i<=n;i++)for(const[a,b]of[[i,-n],[-n,i]]){const k=(y+b)*N+x+a;g[k]=3;G.hgt[k]=Math.max(1,h-(i+n)*h*.14+((a*7+b*5)&1)*.5)}P('rubble',x+n+1.4,y-.6,{s:1.4});P('torch',x+.5,y-n+1.02,{r:0,h:1.35});lamp(x+.5,y-n+1.25,{h:1.5,s:.7,lr:7,li:1.1})},
    bunke:(dx,dy,n=5,t=['kasse','toende','saek'])=>heap(x+dx,y+dy,n,t)})};
const VIDT={
  skov:{hoved:[[[3,38],[11,38],[25,46],[39,35],[53,21],[61,17]],[[39,35],[53,47],[55,39]],[[39,35],[37,15],[37,8]]],tael:2.1,klip:[17,2.6,4.8],soe:[[30,22,4.2],[66,84,4.6]],
    tema:{amb:1.2,bund:{k:'hav',y:-.12,strand:1}},
    steder:[{k:'lejr',n:'Kulsviernes lejr',ord:'Milerne ryger endnu. Folkene gør ikke',byg:byg_(({til,baal,bunke})=>{til('telt',-3,-2,1.2,0,.8);til('telt',2,-3,1.2,0,2.4);baal();for(const[a,b]of[[-3,2],[3,1],[0,4]]){til('stub',a,b,1.7);til('rubble',a+.4,b-.3,.9,-1)}bunke(3.4,-.6,5,['saek','saek','kasse'])})},
      {k:'navn',n:'Kongeegen',ord:'Den døde sidst. Noget bor i den',byg:byg_(({til,lys,kreds})=>{til('trae',0,0,3.4,1,.4);kreds('svamp',7,3,1.8,-1);kreds('stub',4,5,1.3);lys(2.2,1.4,{cold:1});lys(-1.6,2.4,{cold:1})})},
      {k:'taarn',n:'Skovridertårnet',ord:'Han så det komme. Det hjalp ikke',byg:byg_(({taarn,til})=>{taarn();til('trae2',4,3,1.5)})},
      {k:'fange',n:'Ulvegraven',ord:'Nogen faldt i. Nogen råber',byg:byg_(({kreds,lys})=>{kreds(['sten2','stub','sten'],8,4,1.7);kreds('bones',4,2.4,1.1,-1);lys(2,-1);lys(-2,-1)})},
      {k:'hul',n:'Rodgabet',ord:'Rødderne har åbnet en vej ned',byg:byg_(({til,kreds})=>{til('rodbue',0,-3,1.9,-1);kreds('svamp',6,3.4,1.7,-1);til('trae2',-4,-2,2);til('trae',4,-2,2)})},
      {k:'last',n:'Den væltede brændevogn',ord:'Brænde til en vinter, der ikke hørte op',byg:byg_(({til,lys,bunke})=>{til('vogn',-1,-1,1.2,1,.7);til('braende',2,-1,1.2);til('braende',-3,2,1.1);lys(1.6,.4);bunke(2.4,2.4,6,['kasse','saek','krukke'])})},
      {k:'ro',n:'Svamperingen',ord:'Træd ind. Her er der stille',byg:byg_(({kreds,lys})=>{kreds('svamp',11,4,2.2,-1);lys(-1.8,-1,{cold:1});lys(2.8,-1,{cold:1})})}],
    sidst(o){spredt(o,['trae','trae2'],46,{s:[1,1.6]});spredt(o,['sten','sten2'],26,{s:[.9,1.7]});spredt(o,'stub',14);spredt(o,'svamp',46,{soft:1,s:[1,1.8]});spredt(o,'candles',14,{soft:1,lamp:{s:.3,h:.36,lr:3.4,li:.85}});spredGraes(o,300)}},
  slagge:{hoved:[[[3,24],[11,24],[24,13],[40,25],[53,13],[53,7]],[[40,25],[55,38],[57,31]],[[40,25],[55,38],[61,38]],[[11,24],[25,37],[41,48],[42,40]]],tael:2.1,klip:[19,2.6,5],
    steder:[{k:'lejr',n:'Minefolkenes lejr',ord:'De graver stadig. De har bare glemt hvorfor',byg:byg_(({til,baal,bunke})=>{til('telt',-3,-2,1.2,0,.8);til('telt',2,-3,1.2,0,2.4);baal();til('anvil',-3,2,1.4);til('stub',3,2,1.2);bunke(3.4,-.6,5)})},
      {k:'navn',n:'Den kolde ovn',ord:'Ilden gik ud. Fyrbøderen blev stående',byg:byg_(({til,kreds,lys})=>{til('arch',0,-2,1.5,-1);til('pillar',-2,-2,1.4);til('pillar',2,-2,1.4);kreds('anvil',3,4,1.3);kreds('rubble',5,3,1.3,-1);lys(-.6,-.6);lys(1.6,-.6)})},
      {k:'taarn',n:'Skorstenen',ord:'Den ses fra hele marken. Det ved de godt',byg:byg_(({taarn,til})=>{taarn(2,7);til('anvil',3,3,1.3)})},
      {k:'fange',n:'Lænkepladsen',ord:'Én af lænkerne rasler endnu',byg:byg_(({kreds,lys})=>{kreds(['pillar','stub'],6,4,1.15);lys(2.4,-1);lys(-1.6,-1)})},
      {k:'hul',n:'Den glemte skakt',ord:'Stigen er væk. Vejen er der endnu',byg:byg_(({til})=>{til('bjaelke',-2,-3,1.3);til('bjaelke',3,-2,1.3,0,1.2);til('sten',-4,-1,2.4);til('sten',4,1,2);til('rubble',2,3,1.3,-1)})},
      {k:'last',n:'Malmvognen',ord:'Ingen kom efter den sidste last',byg:byg_(({til,lys,bunke})=>{til('vogn',-1,-1,1.2,1,.7);til('sten2',2,-2,1.4);til('sten2',-3,2,1.2);lys(1.6,.4);bunke(2.4,2.4,6,['kasse','toende','krukke'])})},
      {k:'ro',n:'Smedens hvil',ord:'En ambolt og lidt skygge',byg:byg_(({til,lys,kreds})=>{til('anvil',0,0,1.7);til('bench',-2,1,1.1,0,1.2);til('statue',0,-3,1.5);kreds('pillar',4,4,1.1,0,.8);lys(1.9,.6);lys(-1.4,-.8)})}],
    sidst(o){spredt(o,['sten','sten2'],46,{s:[.9,1.8]});spredt(o,'stub',14,{r:0});spredt(o,'rubble',36,{soft:1,s:[.8,1.4]});spredt(o,'trae2',8,{s:[.8,1.1]});spredt(o,'pillar',9,{r:0});spredt(o,'brazier',7,{lamp:{lr:7}});for(let i=0,t=0;i<34&&t<400;t++){const x=ri(5,N-6),y=ri(5,N-6);if(!o.clear(x,y,0))continue;i++;G.lights.push({x:x+.5,y:y+.5,r:rnd(1.8,3.6),i:1.1,c:'lava'})}}},
  kyst:{hoved:[[[3,41],[10,41],[23,49],[38,38],[53,28],[61,26]],[[10,41],[24,30],[40,18],[40,10]],[[38,38],[53,49],[55,41]]],tael:2,klip:[13,2.4,4.2],
    steder:[{k:'lejr',n:'Strandrøvernes lejr',ord:'De tændte falske blus. Nu venter de på dig',byg:byg_(({til,baal,bunke})=>{til('telt',-3,-2,1.2,0,.8);til('telt',2,-3,1.2,0,2.4);baal();til('baad',-3,3,.9,0,.9);til('fane',3,2,1.2);bunke(3.4,-.6,5,['toende','kasse'])})},
      {k:'navn',n:'Skibsribbene',ord:'Et skib døde her. Noget andet flyttede ind',byg:byg_(({til,kreds,lys})=>{for(let i=-2;i<=2;i++)til('Q_spant',i*1.6,-1+(i%2),2.1-Math.abs(i)*.25,0,.1*i);kreds('bones',6,3,1.5,-1);lys(1.4,1.8,{cold:1})})},
      {k:'taarn',n:'Fyrpasserens tårn',ord:'Lyset gik ud. Vagten gjorde ikke',byg:byg_(({taarn,til})=>{taarn(2,6.4);til('baad',3,4,.9,0,.5)})},
      {k:'fange',n:'Tidevandspælen',ord:'Bundet til lavvande. Vandet stiger',byg:byg_(({kreds,til,lys})=>{kreds('post',7,4,1.5);til('Q_busk',3,-3,1.3);lys(2,-1,{cold:1});lys(-1.6,-1,{cold:1})})},
      {k:'hul',n:'Smuglerkløften',ord:'Tovet hænger der endnu',byg:byg_(({til})=>{til('sten',-3,-3,2.4);til('sten',2,-4,2.9);til('sten2',4,-1,2.4);til('post',-3,1,1.4);til('kasse',3,2,1.1)})},
      {k:'last',n:'Den strandede båd',ord:'Lasten er tør. Næsten',byg:byg_(({til,lys,bunke})=>{til('baad',-1,-1,1.35,1,.5);til('post',3,-1,1.3);lys(1.7,.6);bunke(2.4,2.4,6,['toende','kasse','saek'])})},
      {k:'ro',n:'Muslingehaven',ord:'Havet kommer herop for at hvile',byg:byg_(({kreds,lys})=>{kreds(['Q_vifte','Q_busk'],8,4,1.5);lys(-1.2,-.6,{cold:1,lr:6});lys(2.2,-.6,{cold:1,lr:6})})}],
    sidst(o){spredt(o,'Q_busk',20,{s:[.8,1.4]});spredt(o,'Q_vifte',9,{s:[.9,1.4]});spredt(o,['sten','sten2'],24,{s:[.9,1.7]});spredt(o,'post',9);spredt(o,'Q_spant',5,{gap:2,s:[1,1.4]});const V=G.vand;for(let i=0,t=0;V&&i<34&&t<900;t++){const x=ri(6,N-7),y=ri(6,N-7),k=y*N+x;if(!V[k]||o.g[k]!==1||G.vejAf[k]<4)continue;i++;const m=pick(['sten2','sten','Q_busk']);o.P(m,x+.5,y+.5,{s:rnd(.8,1.5),h:-.35});o.g[k]=2}}},
  vidde:{hoved:[[[3,22],[10,22],[24,32],[40,21],[54,13],[54,8]],[[40,21],[47,39],[56,33]]],tael:2.1,klip:[18,2.6,5],
    steder:[{k:'lejr',n:'Pelsjægernes lejr',ord:'Bålet brænder. Ingen fryser mere',byg:byg_(({til,baal,bunke})=>{til('telt',-3,-2,1.25,0,.8);til('telt',2,-3,1.25,0,2.4);til('telt',-3,2,1.1,0,-.3);baal();til('fane',3,2,1.2);bunke(3.4,-.6,5,['saek','kasse'])})},
      {k:'navn',n:'Frostkongens sæde',ord:'Han satte sig for at hvile. Så kom sneen',byg:byg_(({til,kreds,lys})=>{til('Q_krystal',0,-2,2.6,1);til('Q_krystal',-2,-2,1.9);til('Q_krystal',2,-2,1.9);kreds('statue',4,4,1.2,0,.8);lys(-.8,.4,{cold:1,lr:7});lys(1.8,.4,{cold:1})})},
      {k:'taarn',n:'Stjernekiggerens tårn',ord:'Kikkerten peger stadig opad',byg:byg_(({taarn,til})=>{taarn(2,6);til('Q_krystal',4,3,1.4)})},
      {k:'fange',n:'Isgrebet',ord:'Frosset fast, men ikke færdig',byg:byg_(({kreds,lys})=>{kreds('Q_krystal',7,4,1.5);lys(2,-1,{cold:1});lys(-1.6,-1,{cold:1})})},
      {k:'hul',n:'Den blå sprække',ord:'Vinden kommer nedefra',byg:byg_(({til})=>{til('Q_krystal',-3,-2,2.2);til('sten2',2,-4,3);til('Q_krystal',4,-1,1.8);til('Q_drive',-4,2,2,-1)})},
      {k:'last',n:'Den tabte slæde',ord:'Hundene løb hjem. Slæden blev',byg:byg_(({til,lys,bunke})=>{til('vogn',-1,-1,1.15,1,.7);til('Q_drive',2,-2,1.8,-1);til('Q_drive',-3,2,1.6,-1);lys(1.6,.4);bunke(2.4,2.4,6,['saek','kasse'])})},
      {k:'ro',n:'De varme sten',ord:'Her smelter sneen. Ingen ved hvorfor',byg:byg_(({kreds,baal})=>{kreds('sten2',8,4,1.6);baal(0,-1)})}],
    sidst(o){spredt(o,['trae','trae2'],26,{s:[1,1.4]});spredt(o,'Q_krystal',16,{s:[.8,1.4]});spredt(o,'Q_drive',34,{soft:1,s:[1.1,2]});spredt(o,['sten','sten2'],30,{s:[1,1.8]});spredt(o,['grav','kors'],8,{r:0})}}};
/* klipperne får faste pladser af landets eget frø: aldrig på en hovedvej, ved en port eller et sted */
function klipLaeg(L,S,[n,a,b]){const r=rng(L.fro*7+3),K=[],fast=[...L.ud,...L.porte,...L.plads.map(([x,y])=>({x,y})),{x:L.sten[0],y:L.sten[1]},...SEGL.filter(s=>LAND[s.a]===L)],vej=(x,y)=>{let m=99;for(const v of L.hoved)for(let i=1;i<v.length;i++){const[ax,ay]=v[i-1],[bx,by]=v[i],d=(bx-ax)**2+(by-ay)**2,t=clamp(((x-ax)*(bx-ax)+(y-ay)*(by-ay))/(d||1),0,1);m=Math.min(m,Math.hypot(ax+(bx-ax)*t-x,ay+(by-ay)*t-y))}return m};
  for(let t=0;t<3000&&K.length<n;t++){const x=9+r()*78|0,y=9+r()*78|0,q=a+r()*(b-a);if(vej(x,y)<q+4||S.some(s=>Math.hypot(s.x-x,s.y-y)<q+7.5)||fast.some(s=>Math.hypot(s.x-x,s.y-y)<q+4.5)||(L.aaben.soe||[]).some(s=>Math.hypot(s[0]-x,s[1]-y)<s[2]+q+2)||K.some(k=>Math.hypot(k[0]-x,k[1]-y)<k[2]+q+4.5))continue;K.push([x,y,Math.round(q*10)/10])}return K}
function vidLand(a){const D=VIDT[a],L=LAND[a],om=v=>v.map(VIDP),ens=(p,q)=>p.length===q.length&&p.every((c,i)=>c[0]===q[i][0]&&c[1]===q[i][1]);L.n=96;L.tael=D.tael;
  L.veje=[...D.hoved,...L.veje.filter(v=>!D.hoved.some(h=>ens(v,h)))].map(om);L.hoved=L.veje.slice(0,D.hoved.length);L.pletter=L.pletter.map(([x,y,r,e])=>[...VIDP([x,y]),r*1.5,e]);L.plads=om(L.plads);L.sten=VIDP(L.sten);
  for(const q of[...L.ud,...L.porte]){q.x=VID(q.x);q.y=VID(q.y)}for(const s of SEGL)if(s.a===a){s.x=VID(s.x);s.y=VID(s.y)}
  const P=VIDSTED[a]||[],S=D.steder.map((s,i)=>({id:s.k,...s,x:(P[i]||[0])[0],y:(P[i]||[0,0])[1],...(s.k==='last'||s.k==='ro'?{ro:1}:{})}));VIDDER[a]={steder:S};
  const A=L.aaben;L.aaben={...A,r:D.r||44,flok:0,kister:3,soe:D.soe||(A.soe||[]).map(([x,y,r])=>[...VIDP([x,y]),r*1.4])};L.aaben.klip=klipLaeg(L,S,D.klip);if(L.bakke)L.bakke={...L.bakke,l:L.bakke.l*1.35};
  const T=THEMES[a];if(D.tema){if(D.tema.amb)T.amb=T.amb.map(v=>v*D.tema.amb);if(D.tema.bund)T.bund=D.tema.bund}
  // en sti hen til hvert sted fra det nærmeste punkt på en vej
  for(const s of S){let b=null,m=99;for(const v of L.veje.slice())for(let i=1;i<v.length;i++)for(let t=0;t<=1;t+=.1){const x=v[i-1][0]+(v[i][0]-v[i-1][0])*t,y=v[i-1][1]+(v[i][1]-v[i-1][1])*t,d=Math.hypot(x-s.x,y-s.y);if(d<m){m=d;b=[Math.round(x),Math.round(y)]}}if(b&&m>5&&m<40&&!D.udenSti)L.veje.push([b,[Math.round(b[0]+(s.x-b[0])*(1-4/m)),Math.round(b[1]+(s.y-b[1])*(1-4/m))]])}
  const pynt=PYNT[a],klit=(T.klit||{}).ting;PYNT[a]=o=>{if(!o.P.length){stedPlads(a,o);return pynt(o)}stedByg(a,o);vejIld(a,o);if(klit&&klit.length||a==='kyst')klipSten(a,o);pynt(o);D.sidst(o);smaaFund(a,o,16,JUNK[a])}}
/* hvor de syv steder ligger, i samme rækkefølge som i VIDT (tools/stedplads.js finder pladser med luft imellem) */
const VIDSTED={
  skov:[[25,76],[66,70],[81,44],[23,14],[68,12],[13,46],[41,37]],
  slagge:[[15,73],[50,76],[82,67],[46,13],[74,39],[13,20],[43,43]],
  kyst:[[20,76],[58,42],[78,21],[37,21],[83,82],[12,45],[53,74]],
  vidde:[[16,54],[40,83],[76,76],[54,54],[76,36],[12,20],[46,19]]};
if(!window.UDEN_VID)for(const a in VIDT)vidLand(a);
