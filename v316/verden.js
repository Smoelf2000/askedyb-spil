/* Askedyb: landet uden for lejren. Man går ud ad porten, og derfra hænger alt sammen: Gravmarken, Den døde skov og Slaggemarken.
   Formen er tegnet i LAND og er altid den samme. Fjender, kister, hændelser og den skjulte hule er nye, hver gang man kommer. */
Object.assign(THEMES,{
  mark:{fog:[.028,.075,.105],warm:[1,.5,.2],amb:[.17,.2,.25],floor:[.95,.98,.92],wall:[.9,.95,.92],fall:[.42,.85,.9],mote:[[1,.45,.12],[.25,.5,.6]]},
  skov:{fog:[.012,.095,.085],warm:[1,.55,.22],amb:[.12,.2,.19],floor:[.82,.95,.88],wall:[.8,.95,.88],fall:[.3,.95,.8],mote:[[.2,.95,.7],[.1,.5,.55]]},
  rede:{fog:[.075,.09,.02],warm:[1,.62,.2],amb:[.075,.085,.045],floor:[.98,.93,.74],wall:[.88,.87,.7],fall:[.6,.8,.2],mote:[[.8,.9,.25],[1,.55,.15]],nowater:1},
  hoj:{fog:[.05,.075,.06],warm:[1,.6,.24],amb:[.055,.066,.058],floor:[1,.96,.82],wall:[1,.97,.84],fall:[.6,.9,.7],mote:[[1,.75,.3],[.4,.7,.5]],nowater:1},
  spejl:{fog:[.09,.035,.17],warm:[.72,.42,1],amb:[.075,.06,.115],floor:[1.25,.8,1.3],wall:[1.1,.72,1.2],fall:[.8,.45,1.2],mote:[[.75,.35,1],[.35,.5,1]],vaad:.8},
  slagge:{fog:[.15,.036,.012],warm:[1,.4,.12],amb:[.21,.145,.125],floor:[.86,.74,.7],wall:[.82,.7,.66],fall:[1.6,.62,.16],mote:[[1,.35,.06],[1,.55,.15]],lava:1}});
Object.assign(AREAS,{
  mark:{n:'Gravmarken',theme:'mark',land:1,hidden:1,d:'Grave, kapeller og vejen op til klostret.',floors:[{n:'Gravmarken',lv:1,til:3,rooms:1,mix:['skel','skel','imp','archer']}]},
  skov:{n:'Den døde skov',theme:'skov',land:1,hidden:1,d:'Træerne gror stadig. Bare ikke opad.',floors:[{n:'Den døde skov',lv:8,til:10,rooms:1,mix:['imp','imp','wraith','cult','brute']}]},
  slagge:{n:'Slaggemarken',theme:'slagge',land:1,hidden:1,d:'Her løb smedjen over.',floors:[{n:'Slaggemarken',lv:11,til:13,rooms:1,mix:['imp','golem','cult','archer','skel']}]},
  rede:{n:'Rugehulen',theme:'rede',kort:1,hidden:1,hjem:'mark',boss:'moder',d:'Noget har lagt æg under kapellet.',floors:[{n:'Rugehulen',lv:4,rooms:4,mix:['imp','imp','imp','skel']},{n:'Æggekammeret',lv:4,rooms:3,mix:['imp'],boss:1}]},
  hoj:{n:'Kong Halds høj',theme:'hoj',kort:1,hidden:1,hjem:'skov',boss:'hald',d:'En konge, der aldrig lagde sig ned.',floors:[{n:'Højens gang',lv:10,rooms:4,mix:['skel','skel','archer','vaern','wraith']},{n:'Kongens kammer',lv:10,rooms:3,mix:['skel','vaern'],boss:1}]},
  spejl:{n:'Spejlsalen',theme:'spejl',kort:1,hidden:1,hjem:'slagge',boss:'skygge',d:'Du er her allerede.',floors:[{n:'Glasgangen',lv:13,rooms:4,mix:['wraith','cult','jager','skel']},{n:'Spejlsalen',lv:13,rooms:3,mix:['wraith','cult'],boss:1}]},
  hule:{n:'Skjult hule',theme:'dyb',kort:1,hidden:1,hjem:'mark',d:'',floors:[{n:'Skjult hule',lv:1,rooms:3,mix:['skel','imp']}]}});
Object.assign(AREAS.kloster,{hjem:'mark'});Object.assign(AREAS.glod,{hjem:'slagge'});Object.assign(AREAS.hjerte,{hjem:'slagge'});Object.assign(AREAS.dyb,{hjem:'skov'});
Object.assign(JUNK,{mark:['krukke','krukke','kasse','urn'],skov:['krukke','urn','saek'],slagge:['toende','kasse','toende'],rede:['krukke','saek','kasse'],hoj:['urn','urn','krukke'],spejl:['urn','krukke'],hule:['krukke','kasse','urn','toende']});
const VEJ=['camp','mark','skov','slagge'];   // rækkefølgen, man møder dem i
const HULER={mark:['Den druknede kælder','Smuglernes hul','Rævens grav'],skov:['Rodkælderen','Svampegrotten','Under den væltede eg'],slagge:['Den kolde skorsten','Slaggelommen','Smedens gemme']};
/* landets tal */
const BANEUD={x:26.5,y:16.1};
const VERDEN={fri:{vej:3.5,port:.6,langt:33,flok:20,syn:.78},staa:.55,flok:{afstand:7.2,start:9,antal:13},genkom:{tid:30,fra:17,del:.6},haendelser:3,port:.85,klar:1.7,tyv:{t:15,guld:.55},ritual:{t:13,r:9.5},navn:{liv:1.7}};
/* pletter: [x, y, radius, hvor meget jord]. veje: punkter, vejen går igennem. porte står for enden af en vej og vender ned mod skærmen */
const LAND={
  mark:{fro:4107,start:'camp',sten:[21,31],
    pletter:[[18,51,7.5,.75],[33,45,8.5,.95],[50,48,7.5,.7],[20,30,7,.6],[36,25,8,.55],[31,13,5.5,.25],[53,27,7.5,.8],[47,11,5.5,.9]],
    veje:[[[18,60],[18,51],[33,45],[36,25],[31,13]],[[33,45],[50,48],[52,39]],[[18,51],[20,30],[36,25]],[[36,25],[53,27],[61,22]],[[53,27],[47,11]]],
    ud:[{til:'camp',x:18,y:60},{til:'skov',x:61,y:22}],porte:[{a:'kloster',x:31,y:9,c:[.1,.42,1],stor:1},{a:'rede',x:52,y:39,c:[1,.38,.08]}]},
  skov:{fro:911,start:'mark',sten:[36,37],
    pletter:[[11,38,7.5,.95],[25,46,8,1],[23,25,7.5,1],[39,35,8.5,.9],[37,15,6.5,.7],[53,47,7.5,.95],[53,21,7.5,1]],
    veje:[[[3,38],[11,38],[25,46],[39,35],[53,21],[61,17]],[[11,38],[23,25],[39,35]],[[23,25],[37,15],[37,8]],[[39,35],[53,47],[55,39]],[[53,21],[37,15]]],
    ud:[{til:'mark',x:3,y:38},{til:'slagge',x:61,y:17}],porte:[{a:'hoj',x:37,y:7,c:[.25,.6,1]},{a:'dyb',x:55,y:39,c:[.5,.2,1],stor:1}]},
  slagge:{fro:2203,start:'skov',sten:[38,26],
    pletter:[[11,24,7.5,.5],[24,13,7,.5],[25,37,8.5,.6],[40,25,8.5,.35],[41,48,7.5,.55],[55,38,7,.5],[53,13,7.5,.4]],
    veje:[[[3,24],[11,24],[24,13],[40,25],[53,13],[53,7]],[[11,24],[25,37],[40,25]],[[25,37],[41,48],[42,40]],[[40,25],[55,38],[57,31]],[[41,48],[55,38]]],
    ud:[{til:'skov',x:3,y:24}],porte:[{a:'glod',x:53,y:6,c:[1,.38,.08],stor:1},{a:'spejl',x:42,y:40,c:[.55,.3,1]},{a:'hjerte',x:57,y:31,c:[1,.12,.2],stor:1}]}};
LAND.mark.plads=[[29,47],[50,45],[38,28]];LAND.skov.plads=[[27,44],[21,27],[41,32]];LAND.slagge.plads=[[41,27]];   // steder til den røde tråd, i den rækkefølge man kommer forbi dem
const landAf=a=>VEJ.includes(a)?a:AREAS[a]&&AREAS[a].hjem||'camp';

/* ---------- Terrænet ---------- */
/* hvor langt der er fra hvert felt til en hovedvej */
function vejAfstand(D){const W=Math.SQRT2,til=(k,q,v)=>{if(D[q]+v<D[k])D[k]=D[q]+v};for(let y=1;y<N-1;y++)for(let x=1;x<N-1;x++){const k=y*N+x;til(k,k-1,1);til(k,k-N,1);til(k,k-N-1,W);til(k,k-N+1,W)}for(let y=N-2;y>0;y--)for(let x=N-2;x>0;x--){const k=y*N+x;til(k,k+1,1);til(k,k+N,1);til(k,k+N+1,W);til(k,k+N-1,W)}}
const flokLuft=()=>G.vejAf?Math.max(VERDEN.fri.flok,(LAND[G.area]||{}).luft||0):VERDEN.flok.afstand;   // på de vide lande er der mere luft mellem flokkene
let ankom=null;const senest={},kort={};   // hvor man kommer fra, sidste indgang pr. område, og det kort, man har set i dag
function land(a){
  const L=LAND[a],r0=R;base(a,0);const g=G.g=new Uint8Array(N*N),room=G.room=new Uint8Array(N*N),E=G.earth=new Float32Array(N*N),T=G.hgt=new Float32Array(N*N),res=new Uint8Array(N*N),pl=new Uint8Array(N*N);G.land=1;G.vand=G.slugt=null;G.bakke=landBakke(L);G.ruiner=G.uruin=0;G.gates=[];G.rooms=[];R=rng(L.fro);
  const Z=L.pletter.map(([x,y,r,e],i)=>({x,y,r,e,i}));
  try{
    const h=(i,j,s)=>{let v=Math.imul(i*374761393^j*668265263^s*69069^L.fro,1274126177);v^=v>>>15;return((Math.imul(v,1103515245)>>>8)&65535)/65535},ns=(x,y,s)=>{const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,p=u*u*(3-2*u),q=v*v*(3-2*v);return(h(i,j,s)*(1-p)+h(i+1,j,s)*p)*(1-q)+(h(i,j+1,s)*(1-p)+h(i+1,j+1,s)*p)*q};
    for(const z of Z)for(let y=3;y<N-3;y++)for(let x=3;x<N-3;x++){const d=Math.hypot(x+.5-z.x,y+.5-z.y),k=y*N+x;if(g[k]||d+(ns(x*.17,y*.17,1)-.5)*7+(ns(x*.5,y*.5,2)-.5)*2.4>z.r)continue;if(d>4&&ns(x*.24,y*.24,3)>.82)continue;g[k]=1;room[k]=1;pl[k]=z.i+1;E[k]=z.e*(.75+.5*ns(x*.3,y*.3,4))}
    // veje er brolagte, og hvor der ingen jord er, bliver de til broer
    const vej=G.vejAf=L.hoved?new Float32Array(N*N).fill(99):null;   // felter til hovedveje (LAND[a].hoved), kun i de vide lande (marken.js)
    const way=(x,y,b=1,e)=>{for(let j=-1;j<=b;j++)for(let i=-1;i<=b;i++){const p=Math.floor(x)+i,q=Math.floor(y)+j,k=q*N+p;if(p<1||q<1||p>N-2||q>N-2)continue;if(!g[k])g[k]=1;E[k]=e!==undefined?res[k]?Math.min(E[k],e):e:room[k]?.26:0;res[k]=1;if(vej&&b)vej[k]=0}};
    for(const v of L.veje)for(let i=1;i<v.length;i++){const[ax,ay]=v[i-1],[bx,by]=v[i],n=Math.ceil(Math.hypot(bx-ax,by-ay)*2.5),mx=(ax+bx)/2+rnd(-2.5,2.5),my=(ay+by)/2+rnd(-2.5,2.5),kort=n<26;for(let s=0;s<=n;s++){const t=s/n,u=1-t,q=!vej||L.hoved.includes(v);way(kort?ax+(bx-ax)*t:u*u*ax+2*u*t*mx+t*t*bx,kort?ay+(by-ay)*t:u*u*ay+2*u*t*my+t*t*by,q?1:0,vej?q?.1:.6:undefined)}}
    if(vej)vejAfstand(vej);
    landAaben(L,{g,room,E,pl,Z,ns,res});
    for(let n=0;n<2;n++)for(let y=2;y<N-2;y++)for(let x=2;x<N-2;x++){const k=y*N+x;if(g[k]===1&&!res[k]&&(g[k+1]?1:0)+(g[k-1]?1:0)+(g[k+N]?1:0)+(g[k-N]?1:0)<2)g[k]=pl[k]=0}
    const flood=()=>{const[sx,sy]=L.veje[0][0],s=sy*N+sx,q=[s],ok=new Uint8Array(N*N);ok[s]=1;for(let i=0;i<q.length;i++)for(const d of[1,-1,N,-N])if(g[q[i]+d]===1&&!ok[q[i]+d]){ok[q[i]+d]=1;q.push(q[i]+d)}return ok};
    {const ok=flood();for(let k=0;k<N*N;k++)if(g[k]===1&&!ok[k])g[k]=pl[k]=room[k]=0}
    const P=(m,x,y,o={})=>G.props.push({m,x,y,r:R()*6,...o}),lamp=(x,y,o={})=>{G.lamps.push({x,y,...o});G.lights.push({x,y,r:o.lr||6.8,i:o.li||1,c:o.cold?'cold':'warm'})};
    const clear=(x,y,r,v=1)=>{for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){const k=(y+j)*N+x+i;if(g[k]!==1||G.vand&&G.vand[k]||v&&res[k])return false}return true},take=(x,y,r)=>{for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)res[(y+j)*N+x+i]=1};
    const cell=(z,r,t=60)=>{while(t--){const p=R()*TAU,d=Math.sqrt(R())*z.r*(z.v||1.15),x=z.x+Math.cos(p)*d|0,y=z.y+Math.sin(p)*d|0;if(pl[y*N+x]&&clear(x,y,r))return[x,y]}return null};
    const M=L.tael||1,put=(z,m,n,o={})=>{n=Math.round(n*M);for(let i=0;i<n;i++){const c=cell(z,o.gap??1);if(!c)continue;const[x,y]=c;if(!o.soft)g[y*N+x]=2;take(x,y,o.soft?0:o.gap??1);P(Array.isArray(m)?pick(m):m,x+.5+(o.soft?rnd(-.3,.3):0),y+.5+(o.soft?rnd(-.3,.3):0),{s:rnd(...(o.s||[.9,1.15])),...(o.r!==undefined?{r:o.r+rnd(-.12,.12)}:{})});if(o.lamp)lamp(x+.5,y+.5,o.lamp)}};
    const HOME=['krukke','krukke','kasse','toende','saek'],jars=(z,n,k,kinds)=>{for(let i=0;i<n;i++){const c=cell(z,0);if(c)heap(c[0]+.5,c[1]+.5,ri(...k),kinds||JUNK[a])}};
    /* en ruin: to mure med rester af de to andre */
    const steder=z=>{const l=[];for(let j=-z.r|0;j<z.r;j++)for(let i=-z.r|0;i<z.r;i++)l.push([(z.x|0)+i,(z.y|0)+j]);for(let i=l.length;i--;){const k=ri(0,i);[l[i],l[k]]=[l[k],l[i]]}return l};
    const house=(z,w,d,o={})=>{for(;w>2||d>2;w>=d?w--:d--)for(const[x,y]of steder(z)){let ok=1;for(let j=-1;j<=d&&ok;j++)for(let i=-1;i<=w;i++){const k=(y+j)*N+x+i,kant=i<0||j<0;if(res[k]===2||!kant&&(g[k]!==1||!room[k]||G.vand&&G.vand[k]||res[k]&&(!i||!j||i===w&&j===d))){ok=0;break}}if(!ok)continue; // vejen må gerne gå gennem ruinen, bare ikke gennem murene, og ryggen må stå ud til kanten
     
      for(let j=-1;j<=d+1;j++)for(let i=-1;i<=w+1;i++){const k=(y+j)*N+x+i;if(g[k])res[k]=2;if(i>=0&&j>=0&&i<=w&&j<=d)E[k]*=.25}const W=(p,q,i)=>{const k=q*N+p;if(i>1&&R()<.17){P('rubble',p+.5,q+.5,{s:rnd(.9,1.2)});return}g[k]=3;T[k]=(o.hi||1.05)+R()*(o.hi?.7:1)};for(let i=0;i<=w;i++)W(x+i,y,i);for(let j=1;j<=d;j++)W(x,y+j,j);
      if(R()<.8){g[(y+d)*N+x+w]=2;P('stub',x+w+.5,y+d+.5,{r:0,s:.9})}if(R()<.75)P('bjaelke',x+w/2+.5,y+d/2+.5);if(R()<.7){lamp(x+2.5,y+1.25,{h:1.5,s:.62,lr:5.5,li:.95});P('torch',x+2.5,y+1,{r:0,h:1.35})}
      heap(x+1.6,y+1.6,ri(3,6),HOME);if(R()<.7)heap(x+w-.4,y+1.7,ri(2,4),HOME);G.ruiner++;return}G.uruin++};
    // portene ned: en bue med ild på begge sider
    for(const q of L.porte){const{x,y}=q,A=AREAS[q.a];for(let j=-1;j<=3;j++)for(let i=-2;i<=2;i++){const k=(y+j)*N+x+i;if(j<2||Math.abs(i)<2){if(!g[k])g[k]=1;E[k]=0;res[k]=1}}
      const s=q.stor?1.6:1.2;P('arch',x+.5,y-.45,{r:0,s});for(const i of[-2,2]){g[(y-1)*N+x+i]=2;P(q.stor?'pillar':'stub',x+.5+i,y-.5,{r:0});g[y*N+x+i]=2;P('brazier',x+.5+i,y+.5,{r:0,s:.85});lamp(x+.5+i,y+.5,{cold:q.c[2]>.8&&q.c[0]<.4,vio:q.c[2]>.8&&q.c[0]>.4,li:1.1})}for(let i=-1;i<=1;i++)g[(y-1)*N+x+i]=3,T[(y-1)*N+x+i]=.2;
      G.gates.push({x:x+.5,y:y+.45,til:q.a,c:q.c,n:A.n,laas:laast(q.a)})}
    for(const q of L.ud){const e={x:q.x+.5,y:q.y+.5,til:q.til,n:AREAS[q.til].n,ud:1,laas:laast(q.til),c:[.55,.75,1]};G.gates.push(e);const hor=q.x<5||q.x>N-6,I=q.ind;e.ind=I;for(const s of[-1,1]){const x=q.x+.5+(I?I[0]*1.6-I[1]*s*1.55:hor?(q.x<5?1.6:-1.6):s*1.55),y=q.y+.5+(I?I[1]*1.6+I[0]*s*1.55:hor?s*1.55:q.y<5?1.6:-1.6);P('brazier',x,y,{r:0,s:.7});lamp(x,y,{h:.8,s:.8,lr:6,li:1})}}
    {const[x,y]=L.sten;take(x,y,2);for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const k=(y+j)*N+x+i;g[k]=1;E[k]=0}G.way={x:x+.5,y:y+.5,a,paa:(H.sted||{})[a]};P('waystone',x+.5,y+.5,{r:0});G.lights.push({x:x+.5,y:y+.5,r:5,i:1,c:'cold'})}
    // ruinerne først, for de skal bruge mest plads. Før blev de sat sidst, og 17 af dem fandt aldrig et sted at stå
    {const ting={Z,put,house,jars,cell,lamp,P,take,clear,g,HOME},nej=()=>null;PYNT[a]({...ting,put:nej,jars:nej,cell:nej,P:nej,lamp:nej});PYNT[a]({...ting,house:nej})}
    for(const z of Z){put(z,'sten2',5,{soft:1,s:[.8,1.4]});put(z,'rubble',3,{soft:1});for(let i=0;i<z.e*42*M;i++){const c=cell(z,0,8);if(c&&E[c[1]*N+c[0]]>.35){const q=ri(1,3);for(let k=0;k<q;k++)P('graes',c[0]+rnd(.1,.9),c[1]+rnd(.1,.9),{s:rnd(.8,1.5)})}}jars(z,2,[2,4])}
    for(let k=0;k<N*N;k++)if(g[k]===1&&!room[k]&&R()<.03){const x=k%N+.5,y=(k/N|0)+.5;if(R()<.5)heap(x,y,ri(1,3),HOME);else{P('candles',x,y);lamp(x,y,{s:.3,h:.36,lr:3,li:.8})}}
    vandSpaer(g);G.naas=flood();lommer(g);
    G.plads=(L.plads||[]).map(([x,y])=>{let b=null,m=99;for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++){const k=(y+j)*N+x+i,d=Math.hypot(i,j);if(d<m&&G.naas[k]&&[1,-1,N,-N].every(q=>g[k+q]===1)){m=d;b={x:x+i+.5,y:y+j+.5}}}return b}).filter(Boolean);
  }finally{R=r0}
  G.pots=G.pots.filter(o=>G.naas[(o.y|0)*N+(o.x|0)]&&!iVand(o.x,o.y)&&!G.plads.some(q=>dist(q,o)<1.2)&&!G.gates.some(q=>dist(q,o)<1.6)&&dist(G.way,o)>1.3);
  G.rooms=Z.map(z=>({x:Math.max(3,z.x-z.r*.75|0),y:Math.max(3,z.y-z.r*.75|0),w:z.r*1.5|0,h:z.r*1.5|0,cx:z.x,cy:z.y,z}));
  // hvor helten kommer ind
  const fra=ankom||senest[a]||L.start;ankom=null;senest[a]=fra;const q=G.gates.find(q=>q.til===fra);let s;if(fra==='sten'||!q)s={x:G.way.x+.9,y:G.way.y+1.1};else s=q.ind?{x:q.x+q.ind[0]*2.4,y:q.y+q.ind[1]*2.4}:q.ud?{x:q.x+(q.x<6?2.2:q.x>N-7?-2.2:0),y:q.y+(q.y<6?2.2:q.y>N-7?-2.2:0)}:{x:q.x,y:q.y+1.5};
  // står der noget lige inden for porten, så det nærmeste frie felt, man kan gå videre fra
  if(!open(s.x,s.y)&&q){let b=null,m=99;for(let y=(q.y|0)-5;y<=q.y+5;y++)for(let x=(q.x|0)-5;x<=q.x+5;x++){const e=dist(q,{x:x+.5,y:y+.5});if(e>1.9&&e<m&&open(x+.5,y+.5)&&G.naas[y*N+x]){m=e;b={x:x+.5,y:y+.5}}}if(b)s=b}
  if(!open(s.x,s.y))s={x:L.veje[0][0][0]+.5,y:L.veje[0][0][1]+.5};G.start=s;
  liv(a,Z,s);const seen=kort[a];if(seen)G.seen=seen;kort[a]=G.seen;
  player(s.x,s.y,Math.atan2(N/2-1-s.y,N/2-1-s.x));ev('build')}
const PYNT={
  mark({Z,put,house,jars,g}){for(const i of[0,1,4,6])put(Z[i],['grav','grav','grav','kors'],i===1?20:9,{r:0,s:[.95,1.15]});put(Z[1],'tomb',2,{gap:2,r:0});put(Z[1],'statue',2,{gap:2});house(Z[2],6,5,{hi:2.1});house(Z[2],4,3,{hi:1.4});house(Z[0],4,4);house(Z[3],5,4,{hi:1.7});house(Z[6],5,4,{hi:1.5});put(Z[4],'pillar',4,{r:0});put(Z[5],'statue',2,{gap:1});put(Z[4],'brazier',3,{lamp:{lr:7.5}});
    for(const z of Z){put(z,['trae','trae2'],z.i===7?10:3,{s:[.8,1.1]});put(z,'candles',4,{soft:1,lamp:{s:.3,h:.36,lr:3,li:.75}});put(z,'bones',2,{soft:1})}jars(Z[0],3,[3,5]);jars(Z[2],3,[3,6])},
  skov({Z,put,house,jars,P,lamp}){for(const z of Z){put(z,['trae','trae2'],z.i===3?7:11,{s:[.9,1.4]});put(z,'svamp',7,{soft:1,s:[.9,1.7]});put(z,'sten',2);put(z,'bones',2,{soft:1})}for(const p of G.props)if(p.m==='svamp'&&R()<.85)G.lights.push({x:p.x,y:p.y,r:3.2,i:.8,c:'cold'});house(Z[1],4,4);house(Z[5],5,4,{hi:1.6});put(Z[4],'pillar',4,{r:0});put(Z[4],'statue',2);put(Z[3],'brazier',2,{lamp:{lr:7.5}});put(Z[5],'stub',4,{r:0});for(const i of[1,3,5])put(Z[i],'candles',3,{soft:1,lamp:{s:.3,h:.36,lr:3.6,li:.9}})},
  slagge({Z,put,house,jars,cell}){for(const z of Z){for(let i=0;i<6;i++){const c=cell(z,0);if(c)G.lights.push({x:c[0]+.5,y:c[1]+.5,r:rnd(1.8,3.6),i:1.1,c:'lava'})}put(z,'sten',3);put(z,'stub',2,{r:0});put(z,'rubble',3,{soft:1})}put(Z[3],'brazier',4,{lamp:{}});put(Z[3],'anvil',3);house(Z[3],5,4,{hi:1.8});house(Z[2],5,4,{hi:1.6});house(Z[4],5,3,{hi:1.7});house(Z[0],4,3);put(Z[5],'pillar',3,{r:0});put(Z[5],'statue',2,{gap:2});put(Z[6],'pillar',4,{r:0});put(Z[1],'tomb',1,{gap:2,r:0});for(const i of[0,1,2,4,5,6])put(Z[i],'brazier',1,{lamp:{}});for(const z of Z)put(z,'trae2',1,{s:[.8,1]})}};

/* gravindgangen, der rejser sig bag en fundet hule, er i vejen, men kun hvis der er fri plads hele vejen rundt om den */
function kryptMur(q){if(!window.GFX||!GFX.inner)return;const x=q.x|0,y=q.y|0,g=G.g;for(let j=-3;j<=0;j++)for(let i=-2;i<=2;i++)if(g[(y+j)*N+x+i]!==1)return;if([G.p,...G.foes,...G.allies||[]].some(e=>Math.abs(e.x-q.x)<2&&e.y>y-2.6&&e.y<y+.4))return;for(let j=-2;j<0;j++)for(let i=-1;i<=1;i++)g[(y+j)*N+x+i]=2}
/* ---------- Fjender, kister og hændelser: nye, hver gang man kommer ---------- */
/* et lille stykke jord midt i vandet eller klippen, som ingen kan gå hen til, bliver til vand eller klippe. Ellers kunne et spring ende dér, og så var der ingen vej tilbage.
   En plet inde mellem træer og sten bliver stående, for dem går helten rundt om */
function lommer(g){for(let k=N;k<N*N-N;k++){if(g[k]!==1||G.naas[k])continue;const L=[k],S=new Set(L);let ting=0,vand=0;for(let i=0;i<L.length&&i<40;i++)for(const d of[1,-1,N,-N]){const q=L[i]+d,v=g[q];if(v===1&&!S.has(q)){S.add(q);L.push(q)}else if(v===2)ting=1;else if(v===4)vand=1}
  if(ting||L.length>=40)continue;for(const q of L){g[q]=vand?4:0;if(vand&&G.vand)G.vand[q]=1}}}
/* det samme for et hak inde i en klynge huse. Først når alt står, kan man se, hvad helten kan gå rundt om */
HOOK.push(t=>{if(t!=='enter'||!G.land||!G.naas||G.retur)return;const g=G.g,R_=runde(),S=new Uint8Array(N*N),L=[(G.p.y|0)*N+(G.p.x|0)];S[L[0]]=1;for(const k of L)for(const d of[1,-1,N,-N]){const q=k+d;if(!S[q]&&(g[q]===1||g[q]===2&&R_.has(q))){S[q]=1;L.push(q)}}
  if(L.length>N)for(let k=N;k<N*N-N;k++)if(g[k]===1&&!S[k]&&!G.naas[k])g[k]=2});
const naa=(x,y)=>(!G.land||!G.naas||G.naas[(y|0)*N+(x|0)]===1)&&open(x,y);   // lejren og etagerne har intet kort over, hvad der kan nås
const niveau=(z,s)=>{const F=G.F,V=G.vejAf,t=V?clamp((dist(z,s)-10)/57*VERDEN.fri.port+V[(z.y|0)*N+(z.x|0)]/VERDEN.fri.langt*clamp((dist(z,s)-10)/14,0,1),0,1):clamp((dist(z,s)-8)/38,0,1);return F.lv+Math.round((F.til+(F.lv-AREAS[G.area].floors[0].lv)-F.lv)*t)};
function sted(min,o={}){const V=!o.z&&G.vejAf;for(let t=0;t<(V?LAND[G.area].form?1100:260:120);t++){let z=o.z||pick(G.rooms).z,x,y;if(V){x=ri(5,N-6)+.5;y=ri(5,N-6)+.5;if(V[(y|0)*N+(x|0)]<VERDEN.fri.vej)continue;z=G.rooms.reduce((b,q)=>dist(q.z,{x,y})-q.z.r<dist(b,{x,y})-b.r?q.z:b,G.rooms[0].z)}else{const a=R()*TAU,d=Math.sqrt(R())*z.r*(z.v||1);x=(z.x+Math.cos(a)*d|0)+.5;y=(z.y+Math.sin(a)*d|0)+.5}if(!naa(x,y)||[1,-1,N,-N].some(k=>G.g[(y|0)*N+(x|0)+k]!==1)||!o.vand&&iVand(x,y))continue;const s={x,y};if([...G.gates,G.way,...G.plads,...(o.fra||[]),...G.chests,...G.things,...G.npcs,...G.hs].some(q=>dist(q,s)<min)||dist(G.start,s)<(o.start||VERDEN.flok.start))continue;s.z=z;return s}return null}
const taet=(c,m)=>{for(let i=0;i<24;i++){const x=c.x+rnd(-m,m),y=c.y+rnd(-m,m);if(naa(x,y)&&walkable(c,{x,y}))return{x,y}}return{x:c.x,y:c.y}};
function flokHer(c,o={}){const lv=G.lv;G.lv=c.lv=c.lv||niveau(c,LANDPORT());try{const n=G.foes.length;flok(c,o.mix||G.F.mix,m=>taet(c,3-m));c.foes=G.foes.slice(n);for(const e of c.foes)e.lv=G.lv}finally{G.lv=lv}}
const LANDPORT=()=>{const L=LAND[G.area],q=L.ud[0];return{x:q.x,y:q.y}};
function liv(a,Z,s){
  G.hs=[];G.flokke=[];G.genT=0;const L=LAND[a];
  // den første flok står, så man møder den med det samme
  if(a==='mark'&&fraLejr(s)){const c={...markInd(17),lv:G.F.lv};for(const[k,x,y]of[['skel',-1.5,0],['skel',.5,-1],['imp',-2.5,-2],['imp',0,-2.5],['skel',-3.5,-.5]])if(naa(c.x+x,c.y+y))foe(k,c.x+x,c.y+y);c.foes=G.foes.slice();G.flokke.push(c);markKrukker()}
  for(let i=0,n=4+((L.aaben||{}).kister||0);i<n;i++){const c=sted(7);if(c)G.chests.push({x:c.x,y:c.y,open:0,r:pick([0,Math.PI/2,Math.PI/4])})}
  for(let i=0;i<2;i++){const c=sted(7);if(c){G.shrines.push({x:c.x,y:c.y,k:pick(Object.keys(SHRINES))});G.props.push({m:'waystone',x:c.x,y:c.y,s:.62,r:0});G.lights.push({x:c.x,y:c.y,r:3,i:.8,c:'cold'});G.hs.push({x:c.x,y:c.y})}}
  // den skjulte hule: den kan først ses, når man er tæt på
  {const c=sted(6,{start:14});if(c){const q={x:c.x,y:c.y,til:'hule',n:pick(HULER[a]),c:[.35,.8,.7],skjult:1,lv:niveau(c,LANDPORT())};G.gates.push(q);G.hs.push(c);for(let i=0;i<5;i++){const b=i/5*TAU+R();G.props.push({m:i%2?'rubble':'sten2',x:c.x+Math.cos(b)*.95,y:c.y+Math.sin(b)*.95,r:R()*6,s:rnd(.8,1.1)})}}}
  const v=Object.keys(HAEND).sort(()=>R()-.5);if((H.ch||{}).m9==='knus')v.unshift(...v.splice(v.indexOf('stjerne'),1));for(let i=0,n=0;i<v.length&&n<VERDEN.haendelser;i++){const c=sted(9,{start:13});if(!c)break;c.lv=niveau(c,LANDPORT());G.hs.push(c);HAEND[v[i]](c);n++}
  for(let i=0,n=flokAntal();i<n*3&&G.flokke.length<n;i++){const c=sted(3.2,{fra:G.flokke.map(q=>q),vand:1});if(c&&!G.flokke.some(q=>dist(q,c)<flokLuft())){G.flokke.push(c);flokHer(c)}}
  G.nFoes=G.foes.length;G.pots=G.pots.filter(o=>![...G.chests,...G.shrines,...G.gates,...G.hs].some(q=>dist(q,o)<1.2))}
/* på vej ind fra lejren: punktet så mange felter oppe ad vejen, og de to første bunker at slå i stykker */
const fraLejr=s=>{const q=LAND.mark.ud.find(q=>q.til==='camp');return Math.hypot(q.x+.5-s.x,q.y+.5-s.y)<6},
  markInd=(l,til=0)=>{const V=LAND.mark.hoved[0];let i=1,d;for(;i<V.length-1&&l>(d=Math.hypot(V[i][0]-V[i-1][0],V[i][1]-V[i-1][1]));i++)l-=d;const[ax,ay]=V[i-1],[bx,by]=V[i];d=Math.hypot(bx-ax,by-ay);return{x:ax+(bx-ax)*l/d-(by-ay)*til/d+.5,y:ay+(by-ay)*l/d+(bx-ax)*til/d+.5}},
  markKrukker=()=>{const a=markInd(7,-2),b=markInd(9,2.6);heap(a.x,a.y,3,['krukke','krukke','kasse']);heap(b.x,b.y,3,['krukke','toende'])};
const NAVNE=['Den sultne Asger','Rane Knoglekæbe','Søster Sod','Bue-Birthe','Den tredje bror','Halvard Uden Hoved','Mor Mørke','Ligtoget'];
const HAEND={
  /* en lille tyv med en pose guld. Den slår ikke, men den bliver ikke */
  tyv(c){const e=foe('tyv',c.x,c.y);e.lv=c.lv;const s=ambushAt(c,3)},
  /* tre kultister messer. Når de ikke at blive stoppet, kommer noget op */
  ritual(c){G.props.push({m:'brazier',x:c.x,y:c.y,r:0,s:1.1});G.lamps.push({x:c.x,y:c.y,vio:1,lr:6});G.lights.push({x:c.x,y:c.y,r:6,i:1,c:'cold'});G.g[(c.y|0)*N+(c.x|0)]=2;const h={x:c.x,y:c.y,t:VERDEN.ritual.t,l:[],lv:c.lv};for(let i=0;i<3;i++){const a=i/3*TAU+.5,x=c.x+Math.cos(a)*1.5,y=c.y+Math.sin(a)*1.5;if(!open(x,y))continue;const e=foe('cult',x,y);e.passive=1;e.lv=c.lv;e.a=a+Math.PI;e.messer=1;h.l.push(e)}G.ritual=h},
  /* en stjerne falder, når man kommer nær. Den, der når først frem, får kraften */
  stjerne(c){G.stjerne={x:c.x,y:c.y,lv:c.lv}},
  /* en fjende med navn og følge */
  navn(c){const lv=G.lv;G.lv=c.lv;try{const e=foe(pick(c.lv<2?['skel']:['skel','brute','vaern','jager','cult']),c.x,c.y,{el:1});e.name=pick(NAVNE);e.sc=(e.sc||1)*1.12;e.hp=e.max=e.max*VERDEN.navn.liv;e.navn=1;e.lv=c.lv;c.lv=G.lv}finally{G.lv=lv}ambushAt(c,4)},
  moede(){encounter(1)},moede2(){encounter(1)}};
function ambushAt(c,n){const lv=G.lv;G.lv=c.lv;const mix=G.F.mix.filter(m=>!FOES[m].heavy);try{for(let i=0;i<n;i++){const s=taet(c,2.2),e=foe(pick(mix),s.x,s.y);e.lv=c.lv}}finally{G.lv=lv}}
/* skattetyven løber væk og taber guld undervejs */
const rolleF=rolle;rolle=function(e,dt){if(e.k!=='tyv')return rolleF(e,dt);const V=VERDEN.tyv,p=G.p,d=dist(e,p);
  if(e.flugt===undefined){e.flugt=V.t;toast('Skattetyven','Fang den, før den slipper væk','#ffd75e');SFX.gold()}
  if((e.flugt-=dt)<=0){burst(e,20,'#ffd75e',3,50);ring(e.x,e.y,1.4,[1,.75,.3],0xffc060,6,.4);e.hp=0;e.gone=1;toast('','Skattetyven slap væk','#c9b27a');return true}
  if((e.dryp=(e.dryp||0)-dt)<=0){e.dryp=V.guld;dropLet(e,{gold:Math.round(rnd(2,5)*(1+(e.lv||1)*.5))},e.lv)}
  if(d<9){if((e.vt=(e.vt||0)-dt)<=0||!open(e.x+Math.cos(e.va)*.8,e.y+Math.sin(e.va)*.8)){e.vt=.35;const a=Math.atan2(e.y-p.y,e.x-p.x);let b=a,bs=-9;for(let i=0;i<12;i++){const q=i/12*TAU;let l=0;while(l<4&&open(e.x+Math.cos(q)*(l+.7),e.y+Math.sin(q)*(l+.7)))l+=.8;const s=l*.5+Math.cos(q-a)*1.6;if(s>bs){bs=s;b=q}}e.va=b}move(e,Math.cos(e.va),Math.sin(e.va),dt)}return true};

/* de vejsten, en helt har været ved, før de vågnede af at komme på kortet. Kortet (H.set, marken.js) viser det sikkert: feltet med stenen er kun set, hvis helten har været tæt på.
   Kaldes fra mend i save.js. Et kort fra før landet blev vidt (H.vid under 2) passer ikke til stenens plads og springes over */
function stenFraKort(h){for(const a in h.set||{}){const L=LAND[a];if(!L||!L.n||(h.sted||{})[a]||(h[a==='mark'?'vid':'vid_'+a]||0)<landUdg(a))continue;const k=L.sten[1]*L.n+L.sten[0];
  let b=0;try{b=atob(h.set[a]).charCodeAt(k>>3)>>(k&7)&1}catch(e){}if(b)(h.sted=h.sted||{})[a]=1}}
/* Til og med v173 lå købmandens fund for dagen i samme felt som de fundne steder (H.fund), så stederne blev glemt, hver gang der kom et nyt. Nu har det sit eget felt (H.dagF),
   og en helt, det er sket for, får de steder igen, som hans gemte kort viser, at han har været ved */
function fundFraKort(h){const f=h.fund;if(!f||typeof f!=='object'||f.d===undefined)return;h.dagF={d:f.d,n:f.n,k:f.k||0};const F=h.fund={};for(const a in VIDDER)if(Array.isArray(f[a]))F[a]=f[a];
  for(const a in VIDDER){const s=(h.set||{})[a],n=LAND[a].n;if(!s||(h[a==='mark'?'vid':'vid_'+a]||0)<landUdg(a))continue;let b;try{b=atob(s)}catch(e){continue}
    const set=(x,y)=>{const k=y*n+x;return b.charCodeAt(k>>3)>>(k&7)&1};for(const q of VIDDER[a].steder){let j=0,m=0;for(let y=-2;y<=2;y++)for(let x=-2;x<=2;x++){m++;j+=set(q.x+x,q.y+y)?1:0}if(set(q.x,q.y)&&j>m*.7&&!(F[a]||[]).includes(q.id))(F[a]=F[a]||[]).push(q.id)}}}

/* ---------- Porte og veje mellem områderne ----------
   LAAS: hvad der er lukket til at begynde med, og hvem der åbner det (game.js sætter H.open, når bossen falder) */
const LAAS={hjerte:{k:'demon',t:['Porten er låst','Kharn Smeltefyrste bærer nøglen']},kyst:{k:'stemme',t:['Vejen er skyllet væk','Vandet trækker sig først, når Stemmen i dybet er tavs']},vidde:{k:'ysra',t:['Vejen ligger under vand','Den dukker op, når Dronning Ysra er faldet']}},laast=a=>koebLaast(a)||!!LAAS[a]&&!(H.open[LAAS[a].som||a]>0);
/* helten løber videre, når man kommer frem med fingeren på pinden. Så længe den holdes i samme retning, er porten tilbage lukket, ellers kan man løbe i ring mellem to lande */
let portRet=null;const styrRet=()=>Math.hypot(joy.dx,joy.dy)>.1?Math.atan2(joy.dy,joy.dx):null;
function gaa(q){if(q.lukket)return;const fra=G.area;
  if(q.laas&&laast(q.til)){if(!q.sagt||G.t-q.sagt>8){q.sagt=G.t;toast(...LAAS[q.til].t)}return}
  if(q.til==='hule'){AREAS.hule.hjem=fra;AREAS.hule.theme=THEMES[fra]?fra:'dyb';AREAS.hule.n=AREAS.hule.floors[0].n=q.n;Object.assign(AREAS.hule.floors[0],{lv:q.lv-(dif().lv||0),mix:AREAS[fra].floors[0].mix});senest.hule={x:q.x,y:q.y}}
  if(q.til==='revne'){if(!aabnRevne(q,fra))return}
  SFX.chest&&SFX.swing();ankom=fra==='hule'||AREAS[fra]&&!LAND[fra]&&fra!=='camp'?fra:fra;const v=styrRet();portRet=v===null?null:{v,til:fra};go(q.til,0)}
HOOK.push((t,d)=>{if(!H)return;
  if(t==='build'){if(G.area==='camp'){G.gates=[{x:23,y:12.4,til:'mark',ud:1,n:'Gravmarken',c:[.55,.75,1]}];if(ankom==='mark'){ankom=null;const p=G.p;p.x=G.start.x=23;p.y=G.start.y=15.6;p.a=1.4}else if(ankom==='bane'&&byAaben('oeve')){/* før broen er bygget, er Øvepladsen en ø uden vej til lejren */const p=G.p;p.x=G.start.x=LEJRBY.bane[0]-.9;p.y=G.start.y=LEJRBY.bane[1]+1.2;p.a=2}ankom=null;return}
    if(!G.land){G.gates=G.area==='bane'?[{...BANEUD,til:'camp',op:1,n:'Tilbage til lejren',c:[1,.72,.3]}]:[];   // buen i muren på prøvebanen er vejen hjem
      const h=AREAS[G.area].hjem;if(h&&G.f===0){const r=G.rooms[0],s=G.start;let b=null,bd=0;for(let y=r.y;y<r.y+r.h;y++)for(let x=r.x;x<r.x+r.w;x++){if(!open(x+.5,y+.5))continue;const o={x:x+.5,y:y+.5},e=dist(o,s)-(at(x,y-1)===3?0:1.4)+(at(x,y+1)===1&&at(x+1,y)===1&&at(x-1,y)===1?1:0)-([...G.chests,...G.shrines].some(c=>dist(c,o)<1.2)?9:0);if(e>bd){bd=e;b=o}}if(b)G.gates.push({...b,til:h,op:1,n:'Op til '+AREAS[h].n,c:[.35,.65,1]})}
      if(G.area==='hule')skat()}return}
  if(t==='enter'){const a=G.area;if(!G.safe&&a!=='bane'&&a!=='dag'&&!G.land&&(H.open[a]||0)<G.f+1&&!AREAS[a].kort)H.open[a]=G.f+1;return}
  if(t!=='tick'||G.mode!=='play'||!G.p||G.p.dead)return;const p=G.p;
  if(portRet){const v=styrRet();if(v===null||Math.cos(v-portRet.v)<.5||G.area===portRet.til)portRet=null}
  for(const q of G.gates||[]){const e=dist(q,p);if(q.skjult){if(e<4.6&&los(q,p)){q.skjult=0;if(!q.ned)kryptMur(q);ring(q.x,q.y,1.8,[.35,.9,.75],0x60ffd0,6,.6);SFX.item();toast('Du fandt en skjult hule',q.n,'#8fe8cf')}continue}if(!q.klar){if(e>VERDEN.klar&&!(portRet&&q.til===portRet.til))q.klar=1;continue}if(q.grad){if(!(p.ulT>0)&&gennemPort(q,p)){gaa(q);return}continue}if(e>=(q.nedA?NEDT.port:VERDEN.port)||p.ulT>0){q.staa=0;continue}
    // op og revner kræver, at man bliver stående et øjeblik, så man ikke ryger ud midt i en kamp
    if((q.op||q.til==='revne')&&(q.staa=(q.staa||0)+d)<VERDEN.staa){if(!q.lyst||G.t-q.lyst>1){q.lyst=G.t;ring(q.x,q.y,1.5,(portFarve(q)||q).jord||q.c||[.5,.3,1],0x8a5aff,5,VERDEN.staa)}continue}
    q.staa=0;gaa(q);return}
  if(!G.land)return;
  // stenen vågner, når den kommer på kortet, og ikke først helt henne ved den. Ellers står den på kortet som fundet, uden at man kan rejse til den
  if(G.way&&!(H.sted||{})[G.area]&&(dist(G.way,p)<4||G.seen[(G.way.y|0)*N+(G.way.x|0)])){(H.sted=H.sted||{})[G.area]=G.way.paa=1;SFX.lvl();ring(G.way.x,G.way.y,2.4,[.5,.3,1],0x8a5aff,6,.7);toast('Vejstenen er vækket','Du kan rejse hertil fra andre vejsten','#c79bff');persist()}
  const r=G.ritual;if(r){const nu=r.l.filter(e=>e.hp>0);for(const e of nu)if(e.passive&&(e.hp<e.max||e.awake&&dist(e,p)<1.6)){e.passive=0;e.awake=true;e.messer=0}if(!r.paa&&dist(r,p)<VERDEN.ritual.r&&los(r,p)){r.paa=1;toast('Et ritual er i gang','Stop dem, før det lykkes','#c79bff')}
    if(r.paa){r.t-=d;if((r.s=(r.s||0)-d)<0){r.s=.7;for(const e of nu)if(e.messer)G.fx.push({bolt:1,x:e.x,y:e.y,x2:r.x,y2:r.y,l:.35,sd:e.seed+r.t,c3:[.6,.3,1],lc:0x8a4dff})}
      if(!nu.length){G.ritual=null;SFX.chest();ring(r.x,r.y,2.4,[1,.75,.3],0xffc060,1,.5);spill(r,'haendelse',r.lv);toast('Ritualet er stoppet','','#ffd75e')}
      else if(r.t<=0){G.ritual=null;for(const e of nu){e.passive=0;e.messer=0;e.awake=true}const lv=G.lv;G.lv=r.lv+1;const s=taet(r,2),e=foe(pick(['golem','brute']),s.x,s.y,{el:1,awake:1,born:.8});e.name='Det kaldte';e.lv=G.lv;e.navn=1;G.lv=lv;SFX.roar();shake=Math.max(shake,14);ring(r.x,r.y,3.4,[.6,.2,1],0x8a4dff,6,.8);toast('Ritualet lykkedes','Noget svarede dem','#ff9a7a')}}}
  const f=G.stjerne;if(f&&!f.t&&dist(f,p)<8.5&&los(f,p)){f.t=1.5;toast('En stjerne falder','Nå den, før gløden dør','#9fd0ff');G.zones.push({type:'tele',form:'cirkel',x:f.x,y:f.y,r:2.1,l:1.5,m:1.5,dmg:16*DMM(f.lv)*.7,c:[.5,.75,1],lc:0x8ac0ff,sidst(){const lv=G.lv;G.lv=f.lv;for(let i=0;i<4;i++){const s=taet(f,2.6);foe('imp',s.x,s.y,{awake:1,born:.4+i*.15}).lv=f.lv}G.lv=lv;G.things.push({x:f.x,y:f.y,m:'gem',s:2,lab:'Faldet stjerne',on(){G.things=G.things.filter(o=>o!==this);H.ult=100;p.hp=S.hp;p.mp=S.mp;const k=pick(Object.keys(SHRINES)),D=SHRINES[k];addBuff(k,30,D[2],'sun');SFX.lvl();ring(p.x,p.y,3,[.5,.75,1],0x8ac0ff,1,.6);spill(f,'stjerne',f.lv);toast('Stjernens kraft',D[1]+', og din store evne er klar','#9fd0ff')}})}});G.stjerne=null}
  // landet fyldes langsomt op igen, men aldrig hvor man kan se det
  if((G.genT+=d)>VERDEN.genkom.tid){G.genT=0;if(G.foes.length<G.nFoes*VERDEN.genkom.del){const c=pick(G.flokke.filter(c=>dist(c,p)>VERDEN.genkom.fra*(G.vejAf?1.5:1)&&!c.foes.some(e=>e.hp>0)).concat(null));if(c)flokHer(c)}}
});
HOOK.push((t,e)=>{if(t==='kill'&&G.area!=='bane'&&e.k==='tyv'){spill(e,'tyv',e.lv);SFX.chest();toast('Skattetyven er fanget','','#ffd75e')}if(t==='kill'&&e.navn)spill(e,'haendelse',e.lv)});
/* sidste rum i en hule er altid et skattekammer */
function skat(){const r=G.rooms[G.rooms.length-1];if(G.exit){G.exit.hjem=1}for(const[x,y]of[[1.5,1.5],[r.w-1.5,1.5]]){const s={x:r.x+x,y:r.y+y};if(open(s.x,s.y))G.chests.push({...s,open:0,r:0})}heap(r.x+1.6,r.y+r.h-1.6,6,JUNK.hule,r);heap(r.x+r.w-1.6,r.y+r.h-1.6,6,JUNK.hule,r);const e=foe(pick(['brute','golem','vaern']),r.cx+.5,r.cy-.8,{el:1});e.navn=1;e.name='Vogteren af '+G.F.n}
/* vejen til et sted: porten dertil, eller den vej, der fører til det næste område */
function retning(til){if(!G.gates||til===G.area)return null;const nu=landAf(G.area),ma=landAf(til);if(!G.land&&!G.safe)return null;if(nu===ma)return G.gates.find(q=>q.til===til)||null;return G.gates.find(q=>q.til===vejNaeste(nu,ma))||null}
/* det næste land på den korteste vej. Landene hænger sammen, som LAND[a].ud siger */
function vejNaeste(fra,til){const F={[fra]:fra},Q_=[fra];for(let i=0;i<Q_.length;i++){const a=Q_[i];if(a===til){let b=a;while(F[b]!==fra)b=F[b];return b}for(const b of a==='camp'?['mark']:((LAND[a]||{}).ud||[]).map(q=>q.til))if(!F[b]){F[b]=a;Q_.push(b)}}return null}
