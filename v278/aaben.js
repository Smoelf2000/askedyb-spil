/* DREADKNELL: de åbne lande. Før var et land pletter i en afgrund med stier imellem. Nu gror jorden ud fra pletterne og stierne, til landet hænger sammen,
   og der kun er huller i den hist og her: en sø, en kløft eller en lomme af lava. Stierne ligger der stadig og viser vej, men man kan gå, hvor man vil.
   LAND[a].aaben: {r: hvor langt jorden gror ud, i felter, vand: om det nye er vand i stedet for jord, bred: hvor bred bredden er, før vandet begynder, sti: hvor jordet vejen er (0 er fliser), flok: flere flokke, kister: flere kister}
   G.vand er de felter, hvor der er vand. Ingen kan gå i det: feltet i G.g er 4 (vandSpaer), undtagen helt inde ved bredden, hvor sandet stadig er tørt. Man kan se, skyde og flyve hen over det, og på en gangbro (G.bro) går man tørt.
   Formen kommer af landets eget frø og er altid den samme, så man kan lære landet at kende. */
const AABEN={kant:5,hul:7,   // så langt fra kortets rand holder jorden op, og huller med færre felter end det her bliver fyldt
  vand:{bund:.42,rand:2.9,bugt:.42,toer:.13,sopp:.25}};   // hvor dybt man går i det lave vand, hvor mange felter det er om at blive så dybt, hvor bugtet vandkanten er, hvor dybt der må være, før et felt er vand, man ikke kan gå i, og hvor dybt helten selv kan gå ud og soppe (vandfladen ligger ved .12)
Object.assign(LAND.mark,{aaben:{r:2.6,flok:2}});
Object.assign(LAND.skov,{aaben:{r:4.6,sti:.72,flok:3,kister:2}});
Object.assign(LAND.slagge,{aaben:{r:3.6,sti:.4,flok:3,kister:2}});
Object.assign(LAND.kyst,{aaben:{r:4.8,sti:.86,vand:1,bred:4.6,flok:3,kister:2}});
Object.assign(LAND.vidde,{aaben:{r:4.8,sti:.66,flok:3,kister:2}});
/* kaldes af land(), når pletter og stier er lagt, og før noget bliver stillet op */
function landAaben(L,{g,room,E,pl,Z,ns,res}){const A=L.aaben;if(!A)return;
  const D=new Float32Array(N*N).fill(99),W=Math.SQRT2;for(let k=0;k<N*N;k++)if(g[k])D[k]=0;
  const til=(k,q,v)=>{if(D[q]+v<D[k])D[k]=D[q]+v};
  for(let y=1;y<N-1;y++)for(let x=1;x<N-1;x++){const k=y*N+x;til(k,k-1,1);til(k,k-N,1);til(k,k-N-1,W);til(k,k-N+1,W)}
  for(let y=N-2;y>0;y--)for(let x=N-2;x>0;x--){const k=y*N+x;til(k,k+1,1);til(k,k+N,1);til(k,k+N+1,W);til(k,k+N-1,W)}
  const naermest=(x,y)=>Z.reduce((b,z)=>{const d=Math.hypot(z.x-x,z.y-y)-z.r;return d<b[0]?[d,z]:b},[99])[1],V=A.vand?G.vand=new Uint8Array(N*N):null;
  const ny=(x,y)=>{const k=y*N+x,z=naermest(x,y);g[k]=1;room[k]=1;pl[k]=z.i+1;E[k]=A.vand?.9:Math.min(1,z.e*(.8+.6*ns(x*.3,y*.3,4)));if(V&&D[k]>A.bred+ns(x*.22,y*.22,5)*1.6-.8&&!toer.some(([a,b,r=3.4])=>Math.hypot(a-x,b-y)<r))V[k]=1},
    toer=[...L.porte,...L.ud].map(q=>[q.x,q.y+(L.ud.includes(q)?0:1)]).concat([L.sten],(VIDDER[G.area]||{steder:[]}).steder.map(s=>[s.x,s.y,6.5]));   // porte, vejsten og stederne i de vide lande står altid tørt
  if(A.sti)for(let k=0;k<N*N;k++)if(g[k]&&(!room[k]||Math.abs(E[k]-.26)<.001))E[k]=A.sti;
  const K=AABEN.kant,form=L.form&&formAf(G.area);
  // et land med sin egen form (landform.js): jord inden for omridset, og uden for hav med en stribe lavt vand langs stranden, bakker, lava eller ingenting
  if(form){const F=FORMT[G.area],b=F.vand||0,V=b||form.vd.includes(1)?G.vand=new Uint8Array(N*N):null;G.slugt=form.dyb;for(let y=K;y<N-K;y++)for(let x=K;x<N-K;x++){const k=y*N+x,d=form.kyst[k];
    if(d>0){if(!g[k])ny(x,y);if(V)V[k]=0;if(F.sand)E[k]=res[k]?E[k]:d<4?.12:Math.min(1,.2+(d-4)*.09)*(.7+.6*ns(x*.2,y*.2,4))}
    else if(!res[k]||form.dyb[k]){g[k]=room[k]=pl[k]=0;if(V&&!form.dyb[k]&&(d>-b||form.vd[k])){g[k]=room[k]=1;V[k]=1;E[k]=.1}}}}
  else for(let y=K;y<N-K;y++)for(let x=K;x<N-K;x++){const k=y*N+x;if(!g[k]&&D[k]<A.r*(.2+1.5*ns(x*.1,y*.1,7)))ny(x,y)}
  // søer midt i landet: [x, y, radius]
  for(const[X,Y,q]of form?[]:A.soe||[])for(let y=K;y<N-K;y++)for(let x=K;x<N-K;x++){const k=y*N+x;if(Math.hypot(x+.5-X,y+.5-Y)+(ns(x*.22,y*.22,9)-.5)*3.2>q||toer.some(([a,b,r=3.4])=>Math.hypot(a-x,b-y)<r))continue;if(!g[k])ny(x,y);G.vand=G.vand||new Uint8Array(N*N);G.vand[k]=1}
  // klipper: [x, y, radius]. De rejser sig af jorden, og vejene går altid fri af dem
  for(const[X,Y,q]of A.klip||[])for(let y=K;y<N-K;y++)for(let x=K;x<N-K;x++){const k=y*N+x;if(Math.hypot(x+.5-X,y+.5-Y)+(ns(x*.3,y*.3,11)-.5)*2.6>q||toer.some(([a,b])=>Math.hypot(a-x,b-y)<4))continue;let vej=0;for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++)vej|=res[k+j*N+i];if(!vej){g[k]=0;if(G.vand)G.vand[k]=0}}
  // små huller er bare i vejen
  const set=new Uint8Array(N*N);for(let s=0;s<N*N;s++){if(g[s]||set[s])continue;const q=[s];set[s]=1;for(let i=0;i<q.length;i++){const x=q[i]%N;for(const d of[1,-1,N,-N]){const k=q[i]+d;if(k<0||k>=N*N||d===1&&x===N-1||d===-1&&!x||g[k]||set[k])continue;set[k]=1;q.push(k)}}if(q.length<AABEN.hul)for(const k of q)ny(k%N,k/N|0)}
  if(THEMES[G.area].sand)for(let k=0;k<N*N;k++)if(!g[k])E[k]=1;   // der er også sand uden om banen
  // en plet, der har fået mere jord, skal også have sine ting spredt ud over den
  for(const z of Z)z.v=1.3}
/* bakkerne: højderne for banen og 16 felter uden om. Spillet er stadig fladt; det er kun billedet, der løfter sig (hoj() i gfx.js).
   LAND[a].bakke: {h: hvor høje, l: hvor lange i felter, skarp: om de er spidse som klitter, trin: hvor mange afsatser bjerget har, fod: [x, y, radius] steder, der er flade}. Omkring søer er der altid fladt */
function landBakke(L){const EGEN=L.form&&formHoej(G.area);if(!L.bakke&&!EGEN)return null;const B=L.bakke||{h:0,l:20};const M=N+32,kyst=L.form?formAf(G.area).kyst:null;const A=new Float32Array(M*M),q=L.fro%97,s=(x,y,l)=>Math.sin(x/l+q)*Math.cos(y/l*.83-q*1.7)+.5*Math.sin((x*.6+y*.9)/l*1.7+q*2.3)+.35*Math.sin((x*.9-y*.5)/l*2.6-q),
    F=[...(B.fod||[]),...((L.aaben||{}).soe||[]).map(([x,y,r])=>[x,y,r+2.5]),...L.porte.map(p=>[p.x,p.y,2])];
  for(let j=0;j<M;j++)for(let i=0;i<M;i++){const x=i-16,y=j-16;let v=s(x,y,B.l/6.283)/1.85;v=B.skarp?1-Math.abs(v)*1.5:v*.5+.5;v=Math.max(0,Math.min(1,v));v=v*v*(3-2*v);if(B.trin){const q=v*B.trin,f=q%1,u=Math.max(0,Math.min(1,(f-.3)/.4));v=(q-f+u*u*(3-2*u))/B.trin}if(kyst)v*=x<0||y<0||x>=N||y>=N?0:clamp(kyst[y*N+x]/7,0,1);for(const[a,b,r]of F){const d=Math.hypot(x-a,y-b);v*=Math.max(0,Math.min(1,(d-r)/7))}A[j*M+i]=EGEN?EGEN(x,y)+v*Math.min(B.h,.7):v*B.h}return A}
const iVand=(x,y)=>!!G.vand&&G.vand[(y|0)*N+(x|0)]===1&&!(G.bro&&G.bro[(y|0)*N+(x|0)]);   // på en gangbro (G.bro) går man tørt over vandet
/* vandet spærrer. Kaldes af land(), når alt er stillet op, og før der bliver regnet ud, hvad man kan nå, så fjender, kister og folk altid kommer til at stå tørt */
function vandSpaer(g){G.vandH=null;if(!G.vand)return;G.vandH=vandBund(g);for(let k=0;k<N*N;k++)if(g[k]&&g[k]!==3&&G.vand[k]===1&&!(G.bro&&G.bro[k])&&vandDyb(k%N+.5,(k/N|0)+.5)<-AABEN.vand.toer)g[k]=4}
/* Bredden skråner ned i vandet og slår bugter, så det tørre sand går et stykke længere ud end felterne. Det, man ser, og det, man kan gå på, regnes ud af det samme:
   vandHoejde er bundens højde så mange felter ude, klitter() i gfx.js tegner den, vandBund er den i hvert hjørne af felterne, og vandDyb i et punkt. */
const vandHoejde=(d,x,y)=>{const V=AABEN.vand,q=clamp((d+(Math.sin(x*.83+y*.37)+Math.sin(y*.91-x*.44+2.1))*V.bugt-.15)/V.rand,0,1);return-V.bund*q*q*(3-2*q)-.02};
/* i lande, hvor jorden også skråner ned under havet uden for banen (klit.h under 0: kysten og mosen), gælder det samme dér */
const havHoejde=(d,x,y,h)=>(1-Math.exp(-d*.5))*1.7*h+(.5+.5*Math.sin(x*.7-y*.53+1.2))*.06,havUde=()=>{const t=THEMES[AREAS[G.area].theme];return t.klit&&!t.sand&&t.klit.h<0?t.klit.h:0};
function vandBund(g){const V=G.vand,h=G.havU=havUde(),n=N+1,H_=new Float32Array(n*n),toer=(x,y)=>x>=0&&y>=0&&x<N&&y<N&&g[y*N+x]&&!V[y*N+x],vaad=(x,y)=>x>=0&&y>=0&&x<N&&y<N&&V[y*N+x];
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){if(toer(x,y)||toer(x-1,y)||toer(x,y-1)||toer(x-1,y-1))continue;const V_=vaad(x,y)||vaad(x-1,y)||vaad(x,y-1)||vaad(x-1,y-1);if(!V_&&!h)continue;let m=99;for(let j=-5;j<5;j++)for(let i=-5;i<5;i++)if(toer(x+i,y+j)){const u=i+.5,v=j+.5,d=u*u+v*v;if(d<m)m=d}const d=Math.max(0,Math.sqrt(m)-.6);H_[y*n+x]=V_?vandHoejde(d,x,y):havHoejde(d,x,y,h)}return H_}
function vandDyb(X,Y){const H_=G.vandH;if(!H_||X<0||Y<0||X>=N||Y>=N)return 0;const n=N+1,a=X|0,b=Y|0,p=X-a,q=Y-b,k=b*n+a;return(H_[k]*(1-p)+H_[k+1]*p)*(1-q)+(H_[k+n]*(1-p)+H_[k+n+1]*p)*q}
const iVaadt=(x,y)=>iVand(x,y)&&vandDyb(x,y)<-AABEN.vand.toer;   // iVand er hele feltet, hvor intet må stilles; iVaadt er dér, hvor man kan se vand
/* helten kan gå helt ud i vandkanten og sætte fødderne i, men kun ud fra fast grund, så fjender og følgesvende altid kan nå ham */
const soppe=(x,y)=>{const k=(y|0)*N+(x|0),g=G.g;return!!G.vandH&&(g[k]===4||G.havU&&!G.slugt?.[k])&&(g[k-1]===1||g[k+1]===1||g[k-N]===1||g[k+N]===1)&&vandDyb(x,y)>-AABEN.vand.sopp};
/* et større land har flere flokke, men ikke tættere sammen */
const flokAntal=()=>VERDEN.flok.antal+(((LAND[G.area]||{}).aaben||{}).flok||0);
/* både på Den druknede kyst: nogle er trukket op på sandet, og andre ligger ude på det lave vand. De spærrer de tre felter, de fylder. land() kalder to gange, første gang med et tomt P, og så må intet spærres */
function baade(Z,g,P){const V=G.vand;if(!V)return;const L=[[],[]];for(let y=6;y<N-6;y++)for(let x=6;x<N-6;x++){const v=V[y*N+x];let ok=1;for(let j=-2;j<=2&&ok;j++)for(let i=-2;i<=2;i++){const k=(y+j)*N+x+i;if(g[k]!==1||V[k]!==v||!v&&Math.abs(G.earth[k]-LAND.kyst.aaben.sti)<.01){ok=0;break}}if(ok&&![G.way,...G.gates].some(q=>Math.hypot(q.x-x,q.y-y)<4))L[v].push([x,y])}
  const S=[];for(const[v,n]of[[1,5],[0,3]])for(let i=0,t=0;i<n&&t<60&&L[v].length;t++){const[x,y]=L[v][R()*L[v].length|0];if(S.some(q=>Math.hypot(q[0]-x,q[1]-y)<9))continue;S.push([x,y]);i++;const b=R()<.5,r=b?Math.PI/2:0;P('baad',x+.5,y+.5,{r:r+rnd(-.16,.16),h:v?-.24:-.04,s:rnd(1,1.15)});if(P.length)for(let q=-1;q<=1;q++)g[(y+(b?0:q))*N+x+(b?q:0)]=2}}
/* grønt omkring en sø: m står på bredden, og strandgræs imellem */
function oaser(a,g,P,m,n=9){const V=G.vand;if(!V)return;
  if(LAND[a].form&&!(FORMT[a].soer||[]).length){const F=formAf(a),L=[];for(let y=6;y<N-6;y++)for(let x=6;x<N-6;x++){const k=y*N+x;if(g[k]===1&&!V[k]&&G.vejAf[k]>2&&[2,-2,2*N,-2*N].some(d=>F.vd[k+d]))L.push([x,y])}const S=[];   // en sø med sit eget omrids: hele vejen langs bredden
    for(let i=0,t=0;i<n*3&&t<400&&L.length;t++){const[x,y]=L[R()*L.length|0],k=y*N+x;if(g[k]!==1||[G.way,...G.gates].some(q=>Math.hypot(q.x-x,q.y-y)<3))continue;if(R()<.55){P('graes',x+.5,y+.5,{s:rnd(1.1,1.8)});continue}if(S.some(q=>Math.hypot(q[0]-x,q[1]-y)<4))continue;S.push([x,y]);i++;P(Array.isArray(m)?pick(m):m,x+.5,y+.5,{s:rnd(.85,1.2)});if(P.length)g[k]=2}return}
 const S=[];for(const[X,Y,r]of LAND[a].aaben.soe)for(let i=0,t=0;i<n&&t<140;t++){const u=R()*TAU,d=r+rnd(.2,2.6),x=X+Math.cos(u)*d|0,y=Y+Math.sin(u)*d|0,k=y*N+x;if(g[k]!==1||V[k]||[G.way,...G.gates].some(q=>Math.hypot(q.x-x,q.y-y)<3))continue;if(R()<.45){P('graes',x+.5,y+.5,{s:rnd(1.1,1.8)});continue}if(S.some(q=>Math.hypot(q[0]-x,q[1]-y)<1.7))continue;S.push([x,y]);i++;P(Array.isArray(m)?pick(m):m,x+.5,y+.5,{s:rnd(.85,1.2)});if(P.length)g[k]=2}}
