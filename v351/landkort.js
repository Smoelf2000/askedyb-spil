/* DREADKNELL: landkortet. Et tryk på det lille kort åbner et malet kort over det sted, man er, mens spillet holder pause. Man trækker med én finger, zoomer med to og trykker for at sætte sit eget mærke.
   Kortet males af banen selv (G.g, G.vand, G.vejAf og G.props), så nye steder kommer med uden videre. Kun temaets farver står i LKFARVE; mangler et tema, får det de grå. Det, man ikke har set, ligger i tåge.
   Maleriet laves lidt ad gangen, første gang kortet åbnes på et sted, og gemmes, til man går et andet sted hen.
   Heltens mærke er G.mrk = {x,y}. I landene, som altid er ens, huskes det også i H.mrk = {a,x,y}. Det lille kort peger mod det (mrkMini), og det går væk, når man er fremme. */
const LANDK={felt:8,skraa:.62,top:44,   // punkter på maleriet pr. halvt felt (ved 96 felter), hvor fladt det ses, og plads til det høje øverst
  zoom:[.8,3.2],naer:1.15,tryk:9,fang:3.5,frem:1.7,groen:'#6fe3b4'};
/* jord, dens anden tone, vej, klippekant og træer */
const LKFARVE={
  mark:[[78,84,50],[112,100,60],[176,154,114],[112,88,62],[52,66,44]],camp:[[104,94,66],[128,112,76],[176,154,114],[104,84,62],[62,74,46]],
  skov:[[42,66,56],[62,82,60],[134,134,112],[70,78,66],[28,58,50]],slagge:[[74,54,46],[104,70,54],[146,116,98],[96,52,34],[56,42,38]],
  kyst:[[104,118,74],[88,112,84],[184,170,132],[108,100,80],[70,98,72]],vidde:[[196,208,224],[164,182,206],[134,146,168],[104,124,156],[58,84,88]],
  oerken:[[196,152,92],[214,174,112],[232,204,150],[146,98,56],[92,112,54]],sand:[[190,146,92],[208,168,110],[226,196,146],[140,94,56],[92,104,54]],
  lund:[[96,116,44],[140,134,54],[196,172,118],[112,86,52],[74,110,40]],mose:[[62,80,42],[84,92,48],[142,126,88],[66,62,40],[50,78,42]],
  tinder:[[128,128,148],[156,154,176],[186,180,186],[92,88,116],[62,84,82]],vindeby:[[104,104,104],[122,118,112],[168,156,138],[86,80,80],[66,88,66]],
  glod:[[92,68,58],[114,80,64],[150,118,98],[110,52,30],[56,42,38]],dyb:[[82,74,104],[100,86,124],[140,126,160],[60,48,88],[62,52,88]],
  spejl:[[112,82,132],[136,96,152],[166,136,180],[78,50,104],[80,58,112]],hav:[[92,124,122],[108,138,130],[150,160,140],[50,86,92],[46,98,86]],
  spoegskib:[[70,92,92],[84,110,108],[104,134,130],[40,62,64],[44,86,82]],skib:[[116,88,60],[134,102,68],[156,124,86],[74,54,38],[62,72,50]],ishule:[[142,172,200],[168,192,214],[196,208,220],[82,114,150],[62,96,112]],
  stjerne:[[112,116,148],[130,132,168],[168,166,190],[66,68,112],[70,72,120]],soltempel:[[172,122,70],[194,144,86],[216,176,118],[124,72,38],[92,98,50]],
  rede:[[108,98,56],[126,108,58],[150,136,92],[82,72,38],[72,78,36]],hoj:[[110,102,78],[126,116,86],[156,144,112],[80,72,52],[60,72,46]],
  rod:[[80,82,46],[98,92,52],[138,120,80],[70,56,34],[58,82,36]],grotte:[[92,86,112],[108,96,130],[146,134,156],[64,56,86],[62,80,86]],
  kro:[[112,88,54],[130,104,64],[158,130,88],[70,54,34],[62,78,42]],raadhus:[[116,96,82],[132,110,92],[160,138,114],[76,64,62],[66,78,56]],
  '':[[98,96,86],[116,112,98],[158,146,122],[80,74,64],[58,68,50]]};
const LKUND={hav:[[34,108,118],[9,27,40]],lava:[[222,96,28],[58,18,10]],is:[[120,168,202],[28,48,76]],himmel:[[62,54,118],[12,12,30]],skyer:[[132,142,168],[36,42,60]],'':[[30,34,44],[9,11,17]]};   // under kanten: tæt på land og længere ude

/* ---------- Maleriet ---------- */
/* en flade af blød støj, der gentager sig. Opslag i den er langt billigere end at regne støjen ud for hvert punkt */
let lkStoej=null;
function lkStoejLav(){if(lkStoej)return lkStoej;const n=256,A=lkStoej=new Float32Array(n*n);let a=7;const r=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  for(const[s,v]of[[16,.55],[8,.3],[4,.15]]){const m=n/s,P=Float32Array.from({length:m*m},r);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=x/s|0,j=y/s|0,u=x/s-i,w=y/s-j,p=u*u*(3-2*u),q=w*w*(3-2*w),I=(i+1)%m,J=(j+1)%m;A[y*n+x]+=v*((P[j*m+i]*(1-p)+P[j*m+I]*p)*(1-q)+(P[J*m+i]*(1-p)+P[J*m+I]*p)*q)}}return A}
const lkZ=()=>LANDK.felt*96/N,lkPt=(x,y,z=lkZ())=>[(x-y+N)*z,(x+y)*z*LANDK.skraa+LANDK.top];
const lkLaerred=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const lkSum=()=>{let s=0;const g=G.g;for(let k=0;k<g.length;k++)if(g[k])s+=g[k]*(k%97+1);return s};   // en væg, der åbner sig, ændrer tallet
/* maler hele stedet og giver plads til andet undervejs (yield) */
function*lkMal(c){const X=c.getContext('2d'),w=c.width,h=c.height,z=lkZ(),sk=LANDK.skraa,g=G.g,vand=G.vand,KY=(LAND[G.area]||{}).form&&FORMT[G.area].sand&&formAf(G.area).kyst,SAND=[206,184,134],V=G.vejAf,A=lkStoejLav(),T=G.theme,navn=Object.keys(THEMES).find(k=>THEMES[k]===T),[F,F2,FV,FK]=LKFARVE[navn]||LKFARVE[''],BAKKE=(LAND[G.area]||{}).form&&!FORMT[G.area].vand&&T.klit&&T.klit.h>0,[U1,U2]=BAKKE?[F.map(v=>v*.62),[10,12,18]]:LKUND[(T.bund||{}).k||'']||LKUND[''],DYB=(LAND[G.area]||{}).form&&formAf(G.area).dyb,LAVA=(T.bund||{}).k==='lava',GADE=(LAND[G.area]||{}).form&&FORMT[G.area].by&&new Uint8Array(N*N),u=z/10;if(GADE)for(const v of LAND[G.area].veje)for(let i=1;i<v.length;i++){const[ax,ay]=v[i-1],[bx,by]=v[i],n=Math.hypot(bx-ax,by-ay);for(let t=0;t<=n;t+=.5)for(let q=-1;q<=1;q++)for(let p=-1;p<=1;p++)GADE[(ay+(by-ay)*t/n+q|0)*N+(ax+(bx-ax)*t/n+p|0)]=1}   // går landet over i bakker, er kanten jord og ikke vand
  // GADE: gaderne i en by, der har sin egen form
  // hvor langt der er til land, så kun det, man kan komme til at se, bliver malet
  const D=new Uint8Array(N*N).fill(9),K=[];for(let k=0;k<N*N;k++)if(g[k]){D[k]=0;K.push(k)}for(let i=0;i<K.length;i++){const k=K[i],d=D[k];if(d>5)continue;const x=k%N;for(const q of[x?k-1:-1,x<N-1?k+1:-1,k-N,k+N])if(q>=0&&q<N*N&&D[q]>d+1){D[q]=d+1;K.push(q)}}
  const st=(x,y)=>A[((y&255)<<8)|(x&255)],felt=(px,py)=>{const a=px/z-N,b=(py-LANDK.top)/(z*sk),x=(a+b)/2,y=(b-a)/2,q=(st(px*.8|0,py*1.3|0)-.5)*2.2,r=(st(py*1.3+90|0,px*.8+40|0)-.5)*2.2,i=Math.floor(x+q),j=Math.floor(y+r);return i<0||j<0||i>=N||j>=N?-1:j*N+i};
  const B=16,fald=Math.round(26*u/.8);
  for(let y0=0;y0<h;y0+=B){const n=Math.min(B,h-y0),I=X.createImageData(w,n),O=I.data;
    for(let y=0;y<n;y++){const py=y0+y;for(let px=0;px<w;px++){const k=felt(px,py);if(k<0||D[k]>6&&!(DYB&&DYB[k]))continue;let r,s,b;const fin=A[((py*7&255)<<8)|(px*5&255)],bred=st(px>>1,py*.8|0);
      if(g[k]){if(vand&&vand[k]){const m=.8+bred*.45;r=30*m;s=104*m;b=116*m}
        else if(V&&V[k]===0){const m=.68+fin*.64;r=FV[0]*m;s=FV[1]*m;b=FV[2]*m}
        else if(GADE&&GADE[k]){const m=.58+fin*.44;r=F2[0]*m*1.1;s=F2[1]*m*1.05;b=F2[2]*m}
        else{const m=.66+fin*.44+st(px*2,py*3)*.24,t=bred*1.3-.15,e=KY?clamp(1.25-KY[k]/5.5,0,1):0,B_=(a,i)=>(a+(SAND[i]-a)*e)*m;r=B_(F[0]+(F2[0]-F[0])*t,0);s=B_(F[1]+(F2[1]-F[1])*t,1);b=B_(F[2]+(F2[2]-F[2])*t,2);if(V&&V[k]<1.5){r+=14;s+=10;b+=4}}
        const o=felt(px,py-3);if(o<0||!g[o]){r*=1.3;s*=1.27;b*=1.2}}
      else{let d=0;for(let t=3;t<=fald;t+=3){const o=felt(px,py-t);if(o>=0&&g[o]){d=t;break}}
        if(d){const m=(1-d/(fald*1.25))*(.6+fin*.7);r=FK[0]*m;s=FK[1]*m;b=FK[2]*m}
        else if(DYB&&DYB[k]){const t=clamp((6-D[k])/6,0,1),m=LAVA?.5+t*.45+(bred-.5)*.9:1;[r,s,b]=LAVA?[212*m,84*m*m,24*m*m]:[9+t*20+bred*7,12+t*21+bred*7,18+t*24+bred*8]}   // helt fyldt ud, også midt i
        else{const t=clamp((5.5-D[k])/5,0,1)**2*(.75+bred*.5);r=U2[0]+(U1[0]-U2[0])*t;s=U2[1]+(U1[1]-U2[1])*t;b=U2[2]+(U1[2]-U2[2])*t}}
      const o=(y*w+px)*4;O[o]=r;O[o+1]=s;O[o+2]=b;O[o+3]=255}}
    X.putImageData(I,0,y0);yield}
  lkTing(X,z,u,navn);yield}
/* tingene på banen som små figurer, bagfra og frem */
const LKTING=[[/^(trae2?|pil)$/,'bar'],[/^loevtrae/,'loev'],[/^gran$/,'gran'],[/^palme$/,'palme'],[/^(busk|bregne|Q_busk)$/,'busk'],[/^sten2?$/,'sten'],[/^(Q_krystal|krystal_.*)$/,'krystal'],[/^Q_drive$/,'drive'],[/^(grav|kors|tomb)$/,'grav'],[/^(pillar|obelisk|statue|arch|stub|solsoejle|kolos|sokkel|porttaarn(?:_m)?|rodbue|klokkestol)$/,'soejle'],[/^(hus_[ab]|bod.*)$/,'hus'],[/^telt$/,'telt'],[/^(braende|brazier|torch|lygtepael)$/,'ild'],[/^baad$/,'baad'],[/^rubble$/,'grus'],[/^svamp$/,'svamp']];
function lkTing(X,z,u,navn){const F=[],[,,,,TR]=LKFARVE[navn]||LKFARVE[''],W=(G.theme.wall||[1,1,1]).map(v=>Math.min(1.25,v)),f=(c,m=1)=>`rgb(${c.map(v=>clamp(v*m,0,255)|0).join()})`,mur=W.map((v,i)=>v*[164,152,130][i]);
  for(const q of G.props){const t=LKTING.find(t=>t[0].test(q.m));if(t)F.push([q.x+q.y,t[1],q.x,q.y,clamp(q.s||1,.6,2),q.m])}for(let k=0;k<N*N;k++)if(G.g[k]===3)F.push([k%N+(k/N|0)+1,'mur',k%N,k/N|0,1]);F.sort((a,b)=>a[0]-b[0]);
  const poly=(c,...L)=>{X.fillStyle=c;X.beginPath();L.forEach((q,i)=>i?X.lineTo(...q):X.moveTo(...q));X.fill()},rund=(c,x,y,r,s=1)=>{X.fillStyle=c;X.beginPath();X.ellipse(x,y,r,r*s,0,0,TAU);X.fill()};
  for(const[,m,x,y,s,navnP]of F){const[a,b]=lkPt(x,y,z);
    if(m==='mur'){const h=12*u,B=lkPt(x+1,y,z),C=lkPt(x+1,y+1,z),D=lkPt(x,y+1,z),op=q=>[q[0],q[1]-h];poly(f(mur,.42),op(D),op(C),C,D);poly(f(mur,.62),op(C),op(B),B,C);poly(f(mur),op([a,b]),op(B),op(C),op(D));continue}
    if(m!=='ild')rund('#0005',a+2*u,b+.6*u,7*u*s,.42);
    if(m==='bar'){X.strokeStyle=f(TR,.62);X.lineWidth=2.2*u;X.lineCap='round';const t=19*u*s;X.beginPath();X.moveTo(a,b);X.lineTo(a+u,b-t);for(const[p,d]of[[.45,-7],[.6,7],[.78,-5],[.9,5]]){X.moveTo(a+u*p,b-t*p);X.lineTo(a+d*u*s,b-t*(p+.3))}X.stroke();X.strokeStyle=f(TR,1.35);X.lineWidth=.8*u;X.beginPath();X.moveTo(a-.5*u,b);X.lineTo(a+.4*u,b-t);X.stroke()}
    else if(m==='loev'){const t=9*u*s,h=(x*7.3+y*3.1)%1,C=h<.18?[176,106,44]:h<.36?[186,144,54]:TR;X.fillStyle='#3a2a1c';X.fillRect(a-1.2*u,b-t,2.4*u,t);rund(f(C,.62),a,b-t*1.5,t*.95);rund(f(C),a-u,b-t*1.75,t*.72);rund(f(C,1.32),a-2*u,b-t*2,t*.36)}
    else if(m==='gran'){const w=8*u*s,t=24*u*s;for(const[q,l]of[[0,.6],[.26,.85],[.5,1.15]])poly(f(TR,l),[a-w*(1-q),b-t*(.12+q*.62)],[a+w*(1-q),b-t*(.12+q*.62)],[a,b-t*(.6+q*.68)])}
    else if(m==='palme'){const t=17*u*s;X.lineCap='round';X.strokeStyle='#6a4c2c';X.lineWidth=2*u;X.beginPath();X.moveTo(a,b);X.lineTo(a+2*u,b-t);X.stroke();X.strokeStyle=f(TR,1.05);X.lineWidth=2.4*u;X.beginPath();for(const[i,j]of[[-9,1],[-7,-5],[0,-7],[9,-4],[10,2]]){X.moveTo(a+2*u,b-t);X.lineTo(a+2*u+i*u*s,b-t+j*u*s)}X.stroke()}
    else if(m==='busk'){rund(f(TR,.75),a,b-2*u,4.4*u*s,.75);rund(f(TR,1.2),a-u,b-3.4*u,2.6*u*s,.75)}
    else if(m==='sten'){const w=5.5*u*s;poly(f(mur,.5),[a-w,b],[a-w*.6,b-w],[a+w*.3,b-w*1.25],[a+w,b-w*.4],[a+w*.8,b+u]);poly(f(mur,.95),[a-w*.6,b-w],[a+w*.3,b-w*1.25],[a+w*.2,b-w*.5],[a-w*.5,b-w*.3])}
    else if(m==='krystal'){const t=13*u*s,C=navnP==='krystal_r'?[226,92,110]:navnP==='krystal_b'?[92,152,240]:[164,128,240];poly(f(C,.6),[a-3*u*s,b],[a-3.4*u*s,b-t*.7],[a,b-t],[a+3.2*u*s,b-t*.6],[a+2.6*u*s,b]);poly(f(C,1.35),[a-3*u*s,b],[a-3.4*u*s,b-t*.7],[a,b-t],[a-.4*u,b])}
    else if(m==='drive')rund('#f2f7ffb0',a,b-u,7*u*s,.45);
    else if(m==='grav'){X.fillStyle=f(mur,.62);X.fillRect(a-2.2*u,b-6.5*u,4.4*u,6.5*u);X.fillStyle=f(mur,1.15);X.fillRect(a-2.2*u,b-6.5*u,4.4*u,1.8*u)}
    else if(m==='soejle'){const t=(/stub|sokkel/.test(navnP)?7:/kolos|porttaarn/.test(navnP)?30:17)*u*Math.min(s,1.3);X.fillStyle=f(mur,.5);X.fillRect(a-2.6*u,b-t,5.2*u,t);X.fillStyle=f(mur,.95);X.fillRect(a-2.6*u,b-t,2.4*u,t);X.fillRect(a-3.5*u,b-t,7*u,2.2*u)}
    else if(m==='hus'){const w=13*u*s,t=10*u*s;poly('#5a4836',[a-w,b-3*u],[a,b+3*u],[a,b-t+3*u],[a-w,b-t-3*u]);poly('#7c654a',[a,b+3*u],[a+w,b-3*u],[a+w,b-t-3*u],[a,b-t+3*u]);poly('#8a3f2c',[a-w*1.12,b-t-2*u],[a,b-t+4*u],[a+w*.5,b-t-11*u],[a-w*.55,b-t-15*u]);poly('#5f2a20',[a,b-t+4*u],[a+w*1.12,b-t-2*u],[a+w*.5,b-t-11*u])}
    else if(m==='telt'){poly('#7a5c3a',[a-8*u*s,b],[a+8*u*s,b],[a,b-11*u*s]);poly('#a98352',[a-8*u*s,b],[a-u,b],[a,b-11*u*s])}
    else if(m==='ild'){X.globalAlpha=.3;rund('#ffab4a',a,b-3*u,6*u);X.globalAlpha=1;rund('#ffd98a',a,b-3*u,1.8*u)}
    else if(m==='baad')poly('#6b4a2e',[a-10*u,b-4*u],[a+10*u,b-4*u],[a+6*u,b+2*u],[a-6*u,b+2*u]);
    else if(m==='grus'){X.fillStyle=f(mur,.7);X.fillRect(a-3*u,b-3*u,3*u,3*u);X.fillRect(a+u,b-2*u,2.4*u,2*u)}
    else if(m==='svamp'){X.fillStyle='#d8ccb4';X.fillRect(a-u,b-5*u,2*u,5*u);rund('#b8543c',a,b-5.5*u,3.6*u*s,.6)}}}

/* ---------- Det, man har set ---------- */
let lkM=null,lkNr=0,lkPrik=null;   // lkM: {g,sum,c: maleriet, faerdig, vist: maleriet uden det, man ikke har set}
function lkVist(){const c=lkM.c,q=4,m=lkM.maske=lkM.maske||lkLaerred(Math.ceil(c.width/q),Math.ceil(c.height/q)),X=m.getContext('2d'),z=lkZ(),r=z*2.7/q;X.clearRect(0,0,m.width,m.height);
  if(!lkPrik){lkPrik=lkLaerred(32,32);const P=lkPrik.getContext('2d'),g=P.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,'#000');g.addColorStop(.35,'#000b');g.addColorStop(1,'#0000');P.fillStyle=g;P.fillRect(0,0,32,32)}
  const FA=(LAND[G.area]||{}).form&&formAf(G.area),nd=k=>FA&&(FA.dyb[k]||FA.vd[k])&&[-9,9,-9*N,9*N,-6*N-6,6*N+6,6*N-6,-6*N+6,-15,15,-15*N,15*N].some(d=>G.seen[k+d]);   // en slugt eller en sø er set, når man har stået ved den
  for(let k=0;k<N*N;k++)if(G.seen[k]&&G.g[k]||nd(k)){const[x,y]=lkPt(k%N+.5,(k/N|0)+.5,z);X.drawImage(lkPrik,x/q-r,y/q-r*.72,2*r,1.44*r)}
  const v=lkM.vist=lkM.vist||lkLaerred(c.width,c.height),Y=v.getContext('2d');Y.globalCompositeOperation='copy';Y.drawImage(c,0,0);Y.globalCompositeOperation='destination-in';Y.drawImage(m,0,0,m.width*q,m.height*q);Y.globalCompositeOperation='source-over'}
function lkKlar(){const sum=lkSum(),nr=++lkNr;if(!lkM||lkM.g!==G.g||lkM.sum!==sum){const z=lkZ();lkM={g:G.g,sum,c:lkLaerred(Math.ceil(2*N*z),Math.ceil(2*N*z*LANDK.skraa)+LANDK.top+30),t:0};lkM.mal=lkMal(lkM.c)}
  if(lkM.faerdig){lkVist();lkM.t=performance.now()-1e3;return lkTegn()}
  const trin=()=>{if(nr!==lkNr||$('landkort').hidden)return;const t=performance.now();while(performance.now()-t<14)if(lkM.mal.next().done){lkM.faerdig=true;lkM.mal=null;lkVist();lkM.t=performance.now();break}lkTegn();if(!lkM.faerdig)requestAnimationFrame(trin)};requestAnimationFrame(trin)}

/* ---------- Udsnittet ---------- */
/* k er skærmpunkter pr. punkt på maleriet, x og y er stedet på maleriet midt på skærmen */
const lkU={k:1,x:0,y:0,min:.2,kas:[0,0,1,1]};
const lkSk=(x,y)=>{const[a,b]=lkPt(x,y);return[(a-lkU.x)*lkU.k+W/2,(b-lkU.y)*lkU.k+HT/2]},lkFelt=(sx,sy)=>{const z=lkZ(),a=((sx-W/2)/lkU.k+lkU.x)/z-N,b=((sy-HT/2)/lkU.k+lkU.y-LANDK.top)/(z*LANDK.skraa);return[(a+b)/2,(b-a)/2]};
function lkHold(){lkU.k=clamp(lkU.k,lkU.min,LANDK.zoom[1]);const K=lkU.kas;lkU.x=clamp(lkU.x,K[0],K[2]);lkU.y=clamp(lkU.y,K[1],K[3])}
function lkStart(){let a=1e9,b=1e9,c=-1e9,d=-1e9;for(let k=0;k<N*N;k++)if(G.seen[k]&&G.g[k]){const[x,y]=lkPt(k%N+.5,(k/N|0)+.5);a=Math.min(a,x);c=Math.max(c,x);b=Math.min(b,y);d=Math.max(d,y)}
  const[px,py]=lkPt(G.p.x,G.p.y);if(a>c){a=c=px;b=d=py}lkU.kas=[a,b,c,d];const hele=Math.min(W*.74/(c-a+60),HT*.8/(d-b+60));lkU.min=Math.min(LANDK.zoom[0],hele);
  lkU.k=Math.min(LANDK.naer*UI,hele);lkU.x=(a+c)/2;lkU.y=(b+d)/2;lkHold()}
const lkMigSelv=()=>{[lkU.x,lkU.y]=lkPt(G.p.x,G.p.y);lkU.k=Math.max(lkU.k,LANDK.naer*UI);lkHold();lkTegn()};

/* ---------- Heltens eget mærke ---------- */
let mrkD=null,mrkG=null,mrkK='',mrkV=null,mrkT=-99;
function mrkSaet(m){G.mrk=m;mrkK='';if(videNu()&&!H.laan){if(m){H.mrk={a:G.area,x:m.x,y:m.y};(H.set=H.set||{})[G.area]=setPak(G.seen)}else delete H.mrk;persist()}}
/* vejen til mærket, regnet højst to gange i sekundet, mens man går */
function mrkRute(){const m=G.mrk;if(!m||!G.p)return null;const k=m.x+','+m.y;if(k===mrkK&&mrkG===G.g&&G.t>=mrkT&&G.t-mrkT<.5)return mrkV;if(k!==mrkK||mrkG!==G.g)mrkD=ruteFelt(m);mrkK=k;mrkG=G.g;mrkT=G.t;return mrkV=ruteVej(mrkD,m)}
/* feltet, et tryk rammer: det nærmeste sted, man har set og kan gå hen til. Ellers grunden til, at det ikke går */
function mrkFelt(x,y){const D=ruteFelt(G.p),i0=Math.floor(x),j0=Math.floor(y),r=Math.ceil(LANDK.fang);let b=null,bd=LANDK.fang,set=false;for(let j=j0-r;j<=j0+r;j++)for(let i=i0-r;i<=i0+r;i++){if(i<0||j<0||i>=N||j>=N)continue;const k=j*N+i,d=Math.hypot(i+.5-x,j+.5-y);if(!G.seen[k]||!G.g[k]||d>=LANDK.fang)continue;set=true;if(G.g[k]===1&&D[k]>=0&&d<bd){bd=d;b={x:i+.5,y:j+.5}}}
  return b||(set?'vej':'set')}
HOOK.push(t=>{if(t==='build')G.mrk=null;else if(t==='enter'){const m=H&&H.mrk;G.mrk=m&&m.a===G.area&&videNu()&&!H.laan&&G.g[(m.y|0)*N+(m.x|0)]===1&&G.seen[(m.y|0)*N+(m.x|0)]?{x:m.x,y:m.y}:null}else if(t==='tick'&&G.mrk&&G.p&&!G.p.dead&&dist(G.mrk,G.p)<LANDK.frem){mrkSaet(null);SFX.item()}});
function lkFlag(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);c.lineJoin=c.lineCap='round';c.fillStyle='#0008';c.beginPath();c.ellipse(0,0,6,2.6,0,0,TAU);c.fill();for(const[f,w]of[['#0b1410',5],['#eafff6',2]]){c.strokeStyle=f;c.lineWidth=w;c.beginPath();c.moveTo(0,0);c.lineTo(0,-25);c.stroke()}c.beginPath();c.moveTo(1,-25);c.lineTo(18,-19.5);c.lineTo(1,-13.500);c.closePath();c.strokeStyle='#0b1410';c.lineWidth=3;c.stroke();c.fillStyle='#4fdca6';c.fill();c.restore()}
window.mrkMini=(c,o)=>{const m=G.mrk;if(!m)return;const v=mrkRute()||[G.p,m];ruteLinje(c,v.map(q=>o(q.x,q.y)),LANDK.groen,(x,y)=>lkFlag(c,x,y,1.15))};

/* ---------- Tegningen ---------- */
function lkTegn(){const cv=$('landkort').querySelector('canvas');if(!cv)return;const d=Math.min(2,window.devicePixelRatio||1),w=Math.round(W*d),h=Math.round(HT*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
  const c=cv.getContext('2d'),p=G.p,f=UI,U=lkU;c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,W,HT);c.imageSmoothingQuality='high';
  if(lkM&&lkM.vist&&lkM.faerdig){const a=clamp((performance.now()-lkM.t)/260,0,1);c.globalAlpha=a;c.drawImage(lkM.vist,W/2-U.x*U.k,HT/2-U.y*U.k,lkM.c.width*U.k,lkM.c.height*U.k);c.globalAlpha=1;if(a<1)requestAnimationFrame(()=>{if(!$('landkort').hidden)lkTegn()})}
  const set=q=>G.seen[(q.y|0)*N+(q.x|0)],S=q=>lkSk(q.x,q.y),navne=[];
  const navn=(s,x,y,farve,z=14)=>{s=tr(s);z*=f;c.font=`700 ${z}px Grenze,Georgia,serif`;const b=c.measureText(s).width/2;if(navne.some(n=>Math.abs(n[0]-x)<n[2]+b+4&&Math.abs(n[1]-y)<z*.95))return;navne.push([x,y,b]);c.textAlign='center';c.lineJoin='round';c.lineWidth=3.6*f;c.strokeStyle='#07080ce6';c.strokeText(s,x,y);c.fillStyle=farve;c.fillText(s,x,y)};
  const prik=(x,y,r,farve)=>{c.fillStyle='#000b';c.beginPath();c.arc(x,y,r+1.3*f,0,TAU);c.fill();c.fillStyle=farve;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()};
  const linje=(v,farve)=>{const P=v.map(S),e=P[P.length-1],sk=9*f;let n=15*f,l=0;for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],t=Math.hypot(b[0]-a[0],b[1]-a[1]);for(;n<=l+t;n+=sk){const k=(n-l)/t,x=a[0]+(b[0]-a[0])*k,y=a[1]+(b[1]-a[1])*k;if(Math.hypot(x-e[0],y-e[1])>14*f)prik(x,y,2*f,farve)}l+=t}};
  const rude=([x,y],r,a,k)=>{c.save();c.translate(x,y);c.rotate(Math.PI/4);c.fillStyle='#000a';c.fillRect(-r-2.4*f,-r-2.4*f,2*r+4.8*f,2*r+4.8*f);c.fillStyle=a;c.fillRect(-r,-r,2*r,2*r);c.lineWidth=1.4*f;c.strokeStyle=k;c.strokeRect(-r,-r,2*r,2*r);c.restore()};
  const R_=ruteTil()?ruteNu():null,mr=mrkRute();if(R_)linje(R_.v,opgC(fokusQ()));if(mr)linje(mr,LANDK.groen);
  // navnene skrives til sidst, og det vigtigste først, så det altid er det mindst vigtige, der må vige
  const ord=[],V=videNu(),F=V?fundet():[],kendt=V?V.steder.filter(s=>F.includes(s.id)):[];
  for(const q of G.chests)if(!q.open&&set(q)&&!q.skjult){const[x,y]=S(q),s=f;c.fillStyle='#120c06';c.fillRect(x-6.4*s,y-5.400*s,12.8*s,10.8*s);c.fillStyle='#c98f33';c.fillRect(x-5*s,y-4*s,10*s,3.4*s);c.fillStyle='#8a5a20';c.fillRect(x-5*s,y-.1*s,10*s,4*s);c.fillStyle='#ffe9a8';c.fillRect(x-1*s,y-1.700*s,2*s,3.2*s)}
  for(const q of G.shrines)if(!q.used&&set(q))prik(...S(q),4*f,'#6fb4ff');
  for(const s of window.stederPaaKort?stederPaaKort():[]){const[x,y]=S(s);if(s.f){const k=kendt.find(q=>q.x+.5===s.x&&q.y+.5===s.y);rude([x,y],4*f,'#ffe2a0','#1b1206');if(k)ord.push([3,k.n,x,y+17*f,'#f4e6c4'])}else{c.font=`700 ${19*f}px Grenze,Georgia,serif`;c.textAlign='center';c.lineWidth=4*f;c.strokeStyle='#000b';c.strokeText('?',x,y+6*f);c.fillStyle='#fff2cc';c.fillText('?',x,y+6*f)}}
  if(G.way&&(G.safe||set(G.way))){const[x,y]=S(G.way);rude([x,y],5*f,'#a978ff','#fff');ord.push([2,'Vejsten',x,y+19*f,'#dccaff'])}
  const port=([x,y],farve)=>{const r=5.6*f;c.fillStyle='#0b0908';c.strokeStyle=farve;c.lineWidth=2*f;c.beginPath();c.moveTo(x-r,y+r);c.lineTo(x-r,y-r*.3);c.arc(x,y-r*.3,r,Math.PI,0);c.lineTo(x+r,y+r);c.closePath();c.fill();c.stroke()};
  for(const q of G.gates||[])if(!q.skjult&&set(q)){const P=S(q);portMaerke(c,q,P[0],P[1],8*f);if(q.n)ord.push([q.ud?1:2,q.n,P[0],P[1]+19*f,(portFarve(q)||PORTF.ned).tx])}
  if(G.exit&&(set(G.exit)||G.reveal)){const P=S(G.exit);port(P,'#c79bff');ord.push([1,'Udgang',P[0],P[1]+19*f,'#dcc6ff'])}
  for(const n of G.npcs){if(n.skjult||n.tavs||!G.safe&&!set(n))continue;const[x,y]=S(n),t=tegnAf(n),B=fag(n);if(t)bannerQ(c,n,x,y-3*f,25*f,t==='igang'?.85:1);else if(B)bannerF(c,x,y-2*f,21*f,B);else{prik(x,y,2.2*f,'#efe8dc');continue}if(G.safe)ord.push([t?1:2.5,n.n,x,y+19*f,B?B[1]:'#efe8dc'])}
  for(const m of G.markers||[])if(!(R_&&dist(m,R_.m)<.5)&&(!m.e||m.e.hp>0)){const[x,y]=S(m);prik(x,y,3.2*f,iFokus(m)?opgKort(m):opgKort(m)+'a0');if(m.navn)ord.push([1.5,m.navn,x,y+16*f,opgKort(m)])}
  if(R_&&!G.npcs.some(n=>tegnAf(n)&&dist(n,R_.m)<1)){const[x,y]=S(R_.m);if(R_.m===G.exit);else{const q=fokusQ();bannerQ(c,{tegn:'ny',hoved:!q||STORY.includes(q)},x,y-4*f,27*f)}}
  if(G.mrk){const[x,y]=S(G.mrk);lkFlag(c,x,y,1.05*f);ord.push([.5,'Dit mærke',x,y+16*f,'#a9f5d6'])}
  {const[x,y]=S(p),a=p.a,g=c.createRadialGradient(x,y,2,x,y,28*f);g.addColorStop(0,'#c9a8ffb0');g.addColorStop(1,'#a978ff00');c.fillStyle=g;c.beginPath();c.arc(x,y,28*f,0,TAU);c.fill();c.save();c.translate(x,y);c.rotate(Math.atan2((Math.cos(a)+Math.sin(a))*LANDK.skraa,Math.cos(a)-Math.sin(a)));c.scale(f,f);c.fillStyle='#fff';c.strokeStyle='#5a2fae';c.lineWidth=3.4;c.lineJoin='round';c.beginPath();c.moveTo(13,0);c.lineTo(-9,9);c.lineTo(-4,0);c.lineTo(-9,-9);c.closePath();c.stroke();c.fill();c.restore();navne.push([x,y+4*f,12*f]);ord.push([0,'Du er her',x,y-17*f,'#fff'])}
  ord.sort((a,b)=>a[0]-b[0]);for(const o of ord)navn(...o.slice(1))}

/* ---------- Vinduet ---------- */
const lkHint=s=>{const h=$('landkort').querySelector('.lkt');if(h)h.textContent=s||(G.mrk?'Tryk på mærket for at fjerne det':'Tryk på kortet for at sætte dit mærke')};
const lkFundne=()=>{const V=videNu();return V&&V.steder.length?`${V.steder.filter(s=>fundet().includes(s.id)).length} af ${V.steder.length} steder fundet`:''};
function landkort(){const f=lkFundne();show('landkort');const n=AREAS[G.area]?AREAS[G.area].n:G.F.n,under=f?f:G.F&&G.F.n!==n?G.F.n:'',q=$('maal').hidden?'':$('qT').textContent;
  $('landkort').innerHTML=`<img src="kort_taage.webp" alt=""><canvas></canvas><div class="lkh"><h2>${esc(n)}</h2>${under?`<p>${esc(under)}</p>`:''}${q?`<h3 data-tr class="${$('maal').classList.contains('side')?'side':''}">${esc(q)}</h3><p data-tr>${esc($('qS').textContent)}</p>`:''}</div>
  ${H.laan?'':'<button class="btn alt lkv" data-do="verdenskort">Verdenskort</button>'}<p class="lkt" role="status"></p><button class="x lkm" data-do="findmig" aria-label="Find mig">${LKMIG}</button><button class="x" data-do="close" aria-label="Luk">${kryds()}</button>`;
  lkHint();lkFinger($('landkort').querySelector('canvas'));lkStart();lkTegn();lkKlar()}
const LKMIG='<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="5"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg>';
const lkAabn=()=>{if(G.mode!=='play'||!G.p||G.p.dead||samNu||document.body.classList.contains('film'))return;audio();SFX.ui();landkort()};
function lkTryk(sx,sy){if(G.mrk){const[x,y]=lkSk(G.mrk.x,G.mrk.y);if(Math.abs(sx-x)<22*UI&&sy<y+20*UI&&sy>y-34*UI){mrkSaet(null);SFX.ui();lkHint();return lkTegn()}}
  const m=mrkFelt(...lkFelt(sx,sy));if(typeof m==='string')return lkHint(m==='set'?'Der har du ikke været endnu':'Dertil er der ingen vej');mrkSaet(m);SFX.ui();lkHint();lkTegn()}
/* Telefonens egen liste over fingre (e.touches) er facit, så intet hænger, når beskeden om en løftet finger går tabt. Musen har sine egne hændelser */
function lkFinger(cv){let g=null,venter=0;const tegn=()=>{if(!venter)venter=requestAnimationFrame(()=>{venter=0;lkTegn()})},midt=L=>{const x=L.reduce((s,q)=>s+gx(q),0)/L.length,y=L.reduce((s,q)=>s+gy(q),0)/L.length;return{x,y,d:L.length>1?Math.hypot(gx(L[0])-gx(L[1]),gy(L[0])-gy(L[1])):0,n:L.length}};
  const tag=(L,ny)=>{const m=midt(L);g={...m,x0:ny?m.x:g?g.x0:m.x,y0:ny?m.y:g?g.y0:m.y,flyt:ny?0:1}};
  const flyt=L=>{const m=midt(L);if(!g||g.n!==m.n)return tag(L,false);if(!g.flyt&&m.n<2&&Math.hypot(m.x-g.x0,m.y-g.y0)<LANDK.tryk)return;g.flyt=1;lkU.x-=(m.x-g.x)/lkU.k;lkU.y-=(m.y-g.y)/lkU.k;if(m.d&&g.d)lkZoom(m.d/g.d,m.x,m.y);lkHold();Object.assign(g,m);tegn()};
  const paa=e=>[...e.touches].filter(t=>t.target===cv).slice(0,2);
  cv.addEventListener('touchstart',e=>{e.preventDefault();const L=paa(e);tag(L,L.length===1)},{passive:false});
  cv.addEventListener('touchmove',e=>{e.preventDefault();const L=paa(e);if(L.length)flyt(L)},{passive:false});
  cv.addEventListener('touchend',e=>{e.preventDefault();const L=paa(e);if(L.length)return tag(L,false);const q=g;g=null;if(q&&!q.flyt)lkTryk(q.x0,q.y0)},{passive:false});
  cv.addEventListener('touchcancel',()=>{g=null});
  cv.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;tag([e],true);try{cv.setPointerCapture(e.pointerId)}catch(_){}});
  cv.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&g&&e.buttons)flyt([e])});
  cv.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')return;const q=g;g=null;if(q&&!q.flyt)lkTryk(q.x0,q.y0)});
  cv.addEventListener('wheel',e=>{e.preventDefault();lkZoom(Math.exp(-e.deltaY*.0016),gx(e),gy(e));lkHold();tegn()},{passive:false})}
/* zoomer om et punkt på skærmen, så det, der er under fingrene, bliver dér */
function lkZoom(f,sx,sy){const k=clamp(lkU.k*f,lkU.min,LANDK.zoom[1]),a=1/lkU.k-1/k;lkU.x+=(sx-W/2)*a;lkU.y+=(sy-HT/2)*a;lkU.k=k}
if($('mapK'))$('mapK').onclick=lkAabn;
const uiLk=window.uiHook;window.uiHook=(b,d)=>{if(d.do==='verdenskort'){SFX.ui();way(1);return true}if(d.do==='landkort'){SFX.ui();landkort();return true}if(d.do==='findmig'){SFX.ui();lkMigSelv();return true}return uiLk?uiLk(b,d):false};
addEventListener('keydown',e=>{if(e.repeat||e.metaKey||e.ctrlKey||e.altKey||e.key.toLowerCase()!=='m'||/INPUT|TEXTAREA/.test(e.target.tagName||''))return;if(!$('landkort').hidden)closeAll();else lkAabn()});
addEventListener('resize',()=>requestAnimationFrame(()=>{if(!$('landkort').hidden){lkHold();lkTegn()}}));
HOOK.push(t=>{if(t==='build'&&lkM&&lkM.g!==G.g){lkM=null;lkNr++}});
