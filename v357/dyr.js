/* DREADKNELL: vilde dyr i landene. Hjorte, ræve, krager og fisk, der passer sig selv og flygter, når helten kommer.
   De er kun stemning: ingen erfaring, fund eller styrke, de kan ikke rammes eller dø, ingen fjende ser dem, og de er aldrig i vejen for helten. De ligger i G.dyr og aldrig i G.foes eller G.npcs. De bruger deres eget tilfælde (tilfD) og aldrig spillets R.
   DYR.land siger, hvem der bor hvor. Dyrene kommer uden for billedet i nærheden af helten, så man møder dem jævnligt uden at hele landet skal regnes. Der er aldrig nogen i kamp, tæt på fjender eller i den rolige begyndelse.
   Går man langsomt (pinden halvt ude), kommer man tættere på, før de løber. Hjorten løfter hovedet og ser på helten først, og ræven standser én gang og ser sig tilbage.
   Hjort og ræv er vores egne figurer (tools/look/dyr.js laver dyr_fig.js) og går på samme måde som hunden (hundPose i gfx.js), så fødderne aldrig glider. Kragerne er ravnens to net (ravn3d.js), og fiskene laves her.
   De døde skove har ingen krager, for historien siger, at træerne er uden fugle. Regler: tools/t-dyr.js. I en rigtig browser: node tools/dyr.js MAPPE */
const DYR={
  // vægten af hver slags i landet: hjort, raev, krage. fisk: stimer, hvor der er vand. ton: farven på pelsen, ganget på
  land:{mark:{raev:2,krage:4,fisk:1},skov:{hjort:4,raev:2,fisk:1},slagge:{krage:1},kyst:{raev:1,krage:3,fisk:1},vidde:{hjort:3,raev:3,krage:1,ton:{hjort:[1.5,1.6,1.75],raev:[1.35,2.6,6]}},oerken:{raev:3,krage:2,fisk:1,ton:{raev:[1.25,1.75,2.6]}},
    lund:{hjort:4,raev:2,krage:1,fisk:1},mose:{krage:3,raev:1},tinder:{hjort:3,krage:2,raev:1,ton:{hjort:[1.25,1.3,1.4],raev:[1.35,2.6,6]}},vindeby:{krage:4,raev:1}},
  flok:{hjort:[2,4],raev:[1,1],krage:[3,6],fisk:[4,7]},
  grupper:3,stimer:2,             // så mange flokke er der højst omkring helten på én gang
  ny:[17,30],foerst:[9,26],       // så langt fra helten kommer de: undervejs og lige efter ankomsten (billedet er mørkt)
  vaek:42,imellem:13,fjende:10,   // længere væk end det glemmes de. imellem: afstand mellem to flokke. fjende: så langt er der til den nærmeste fjende
  hvert:3,pause:[9,18],           // sekunder mellem hvert forsøg, og efter en flok er flygtet
  ser:{hjort:9.5,raev:7.5},flygt:{hjort:6.6,raev:5,krage:4.3,fisk:3.2},liste:.6,   // felter. liste: så meget tættere kommer man, når man går langsomt
  fart:{hjort:[1.1,9.2],raev:[1.5,8.4],krage:.8,fisk:[.45,4.6]},skala:{hjort:1.02,raev:1.3,krage:1.15,fisk:1},
  nervoes:[1.3,2.6],              // så længe ser en hjort på helten, før den løber, også selv om han ikke kommer nærmere
  let:.6};                        // på Flydende er der færre
const tilfD=Math.random,mellemD=(a,b)=>a+(b-a)*tilfD(),vaelgD=L=>L[tilfD()*L.length|0],drejD=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a));
const dyrHer=()=>!!(H&&!H.laan&&G.land&&DYR.land[G.area]&&!rolig()&&!G.vagt&&G.naas);
/* er der ro omkring stedet: ingen fjender, folk eller porte, og for kragerne heller ikke den tavse eg */
function dyrRo(q,k){if(G.foes.some(e=>e.hp>0&&!e.friend&&dist(e,q)<DYR.fjende)||(G.npcs||[]).some(n=>!n.foelger&&dist(n,q)<6)||(G.gates||[]).some(g=>dist(g,q)<5))return false;
  if(k==='krage'&&((VIDDER[G.area]||{}).steder||[]).some(s=>s.n==='Den tavse eg'&&Math.hypot(s.x-q.x,s.y-q.y)<16))return false;return!G.dyr.L.some(f=>dist(f,q)<DYR.imellem)}
/* fisk går kun, hvor vandet er dybt nok til at skjule dem, for ved bredden ligger stenene oven for vandet */
const dyrVand=(x,y)=>iVand(x,y)&&(!G.dyb||G.dyb(x,y)<-.17),dyrStime=(x,y)=>{for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)if(!dyrVand(x+i*.8,y+j*.8))return false;return true},
  dyrJord=(x,y)=>x>2&&y>2&&x<N-3&&y<N-3&&at(x,y)===1&&!iVand(x,y),dyrLand=(x,y)=>dyrJord(x,y)&&G.naas[(y|0)*N+(x|0)]===1&&udFri3(x|0,y|0);
/* et sted til en flok i ringen om helten. Undervejs helst dér, hvor han er på vej hen */
function dyrSted(k,[a,b]){const p=G.p,v0=p.mdir??p.a;for(let i=0;i<50;i++){const v=i<30&&p.mv>.3?v0+mellemD(-1.2,1.2):tilfD()*TAU,r=mellemD(a,b),q={x:p.x+Math.cos(v)*r,y:p.y+Math.sin(v)*r};if((k==='fisk'?q.x>3&&q.y>3&&q.x<N-4&&q.y<N-4&&dyrStime(q.x,q.y):dyrLand(q.x,q.y))&&dyrRo(q,k))return q}return null}
function dyrFlok(k,q){const F=DYR.flok[k],T=DYR.land[G.area].ton,n=Math.round(mellemD(F[0]-.49,F[1]+.49)),f={k,x:q.x,y:q.y,L:[],st:'ro',t:0,nerv:0};
  for(let i=0;i<n;i++){let s=null;for(let j=0;j<14&&!s;j++){const r=i?mellemD(.9,k==='hjort'?3.6:2.4):0,v=tilfD()*TAU,o={x:q.x+Math.cos(v)*r,y:q.y+Math.sin(v)*r};if((k==='fisk'?dyrVand(o.x,o.y):dyrJord(o.x,o.y))&&!f.L.some(e=>dist(e,o)<(k==='hjort'?1.3:.6)))s=o}if(!s)continue;
    const han=k==='hjort'&&!i&&n>1&&tilfD()<.75;f.L.push({k,...s,hx:s.x,hy:s.y,a:tilfD()*TAU,v:0,walk:tilfD(),trin:.6,mv:0,seed:tilfD()*9,sc:DYR.skala[k]*(han?1.14:mellemD(.9,1.03)),han,ton:T&&T[k],t:mellemD(0,4),ned:0,op:0,h:0,f:tilfD()*TAU})}
  G.dyr.L.push(f);return f}
function dyrNy(k,ring){const q=dyrSted(k,ring);return q&&dyrFlok(k,q)}
const dyrAntal=v=>v&&Math.max(1,Math.round(v*(typeof grafDel!=='function'||grafDel('effekter')?1:DYR.let)));
function dyrFyld(ring){const D=G.dyr,A=DYR.land[G.area],land=D.L.filter(f=>f.k!=='fisk').length;if(A.fisk&&G.vand&&D.L.length-land<dyrAntal(DYR.stimer))dyrNy('fisk',ring);
  if(land<dyrAntal(DYR.grupper)){const V=['hjort','raev','krage'].filter(k=>A[k]&&!(k==='krage'&&erNat())).flatMap(k=>Array(A[k]).fill(k));if(V.length)dyrNy(vaelgD(V),ring)}}
/* vejen væk: alle felter, dyret kan nå inden for 15 skridt uden om helten, og så den, der bringer det længst væk */
function dyrVej(e,fra,R_=15){const s=(e.y|0)*N+(e.x|0),D=new Map([[s,0]]),F=new Map(),q=[s];let b=s,m=-1e9;const d0=dist(e,fra);for(let i=0;i<q.length;i++){const k=q[i],n=D.get(k),x=k%N+.5,y=(k/N|0)+.5,l=Math.hypot(x-fra.x,y-fra.y),v=l*1.5-n*.35+(k*7919%13)*.05;if(v>m&&n>2){m=v;b=k}if(n>=R_)continue;
    for(const d of[1,-1,N,-N]){const z=k+d;if(D.has(z)||!dyrJord(z%N+.5,(z/N|0)+.5)||Math.hypot(z%N+.5-fra.x,(z/N|0)+.5-fra.y)<Math.min(2.2,d0*.7))continue;D.set(z,n+1);F.set(z,k);q.push(z)}}
  const L=[];for(let k=b;k!==s&&k!==undefined;k=F.get(k))L.unshift({x:k%N+.5,y:(k/N|0)+.5});return L}
/* går ad stien i e.sti. Den drejer blødt, og kroppen peger altid den vej, den går. Svaret er sandt, når den er fremme */
function dyrGaa(e,fart,d){const S_=e.sti;if(e.knap>0)e.knap-=d;while(S_&&S_.length>1&&(!(e.knap>0)&&walkable(e,S_[1])||dist(e,S_[0])<(e.knap>0?.12:.4)))S_.shift();const q=S_&&S_[0];let maal=0,dr=0;
  if(q){dr=drejD(e.a,Math.atan2(q.y-e.y,q.x-e.x));e.a+=clamp(dr*Math.min(1,d*9),-7*d,7*d);maal=fart*Math.max(.25,Math.cos(dr))*(S_.length<2?Math.min(1,dist(e,q)*.9+.2):1)}
  e.v+=clamp(maal-e.v,-16*d,16*d);const s=e.v*d,x=e.x+Math.cos(e.a)*s,y=e.y+Math.sin(e.a)*s;if(dyrJord(x,y)){e.x=x;e.y=y}else if(q){const l=dist(e,q)||1,k=Math.min(1,s/l),a=e.x+(q.x-e.x)*k,b=e.y+(q.y-e.y)*k;if(dyrJord(a,b)){e.x=a;e.y=b}else{e.sti=null;e.v=0;e.knap=.7}}   // et hjørne i vejen: så går den felt for felt et øjeblik
  else e.v=0;
  // en omgang af benene bliver længere, jo hurtigere det går. Målt på hundens og ganget op til dyrets størrelse
  const g=(e.k==='hjort'?1.75:1)*e.sc;e.trin=g*(e.v<1.7?.42+.16*e.v:.7+(Math.min(e.v,9)-1.7)*.2);e.walk+=s/e.trin;e.mv=Math.min(1,e.v/5);if(q&&dist(e,q)<.35)S_.shift();return!S_||!S_.length}
const dyrLangt=()=>(+GFX.view||16)+1.5;
/* hele flokken ser helten, eller den hører en kamp */
function dyrSkraemt(f,r){const p=G.p,l=Math.min(...f.L.map(e=>dist(e,p)));if(!p.dead&&l<r*(p.mv>0&&p.mv<.55||p.mv<=.05?DYR.liste:1))return p;const u=G.foes.find(e=>e.hp>0&&e.awake&&!e.friend&&f.L.some(q=>dist(q,e)<r+1.5));return u||null}
function dyrFlugt(f,fra){f.st='flugt';f.t=0;f.fra=fra;if(!f.talt){f.talt=1;G.dyr.vent=mellemD(...DYR.pause)}}
/* videre ad vejen væk. Er der ingen steder at løbe hen, og er helten ikke tæt på, falder flokken til ro der, hvor den er */
function dyrVaek(e,f,k,d){const p=G.p;if(!e.sti||!e.sti.length){e.sti=dyrVej(e,p);if(e.knap>0)e.sti.unshift({x:(e.x|0)+.5,y:(e.y|0)+.5});const m=e.sti[e.sti.length-1];if((!m||dist(m,p)<dist(e,p)+2)&&f.t>1&&dist(e,p)>DYR.ser[k]){f.st='ro';for(const q of f.L){q.sti=null;q.hx=q.x;q.hy=q.y;q.op=0;q.t=mellemD(1,4)}return}}dyrGaa(e,DYR.fart[k][1]*(e.han?.94:1),d)}
const GANGDYR={
  hjort(f,d){const p=G.p,l=Math.min(...f.L.map(e=>dist(e,p)));f.t+=d;
    if(f.st!=='flugt'){const fra=dyrSkraemt(f,DYR.flygt.hjort);if(fra)dyrFlugt(f,fra);else if(l<DYR.ser.hjort){if(f.st!=='ser'){f.st='ser';f.nerv=mellemD(...DYR.nervoes)}if(p.mv>.55&&(f.nerv-=d)<0)dyrFlugt(f,p)}else if(f.st==='ser'&&l>DYR.ser.hjort+1.5)f.st='ro'}
    f.L.forEach((e,i)=>{if(f.st==='flugt'){e.ned=0;e.op=.4;if(f.t<i*.09)return;dyrVaek(e,f,'hjort',d);return}
      if(f.st==='ser'){e.sti=null;dyrGaa(e,0,d);e.ned=0;e.op=1;return}
      e.op=0;if(e.sti){e.ned=.25;if(dyrGaa(e,DYR.fart.hjort[0],d)){e.sti=null;e.t=mellemD(3,8)}return}dyrGaa(e,0,d);if((e.t-=d)>0)return;
      // græsser, ser sig om, eller flytter sig lidt
      const v=tilfD();if(v<.5){e.ned=1;e.t=mellemD(3,8)}else if(v<.72){e.ned=0;e.t=mellemD(1.2,3)}else{const o={x:e.hx+mellemD(-2.4,2.4),y:e.hy+mellemD(-2.4,2.4)};if(dyrJord(o.x,o.y)&&walkable(e,o)&&!f.L.some(q=>q!==e&&dist(q,o)<1.3))e.sti=[o];else e.t=.6}})},
  raev(f,d){const p=G.p,e=f.L[0],l=dist(e,p);f.t+=d;
    if(f.st!=='flugt'&&f.st!=='stop'){const fra=dyrSkraemt(f,DYR.flygt.raev);if(fra)dyrFlugt(f,fra);else if(l<DYR.ser.raev){f.st='ser'}else if(f.st==='ser'&&l>DYR.ser.raev+1.5)f.st='ro'}
    if(f.st==='flugt'){e.ned=0;e.op=0;dyrVaek(e,f,'raev',d);if(f.st==='flugt'&&!f.kig&&l>DYR.flygt.raev+3&&f.t>.8&&!G.foes.some(q=>q.awake&&q.hp>0&&dist(q,p)<12)){f.kig=1;f.st='stop';f.t=0;e.sti=null}return}
    if(f.st==='stop'){dyrGaa(e,0,d);e.op=1;const dr=drejD(e.a,Math.atan2(p.y-e.y,p.x-e.x));if(e.v<.3&&Math.abs(dr)>1.1)e.a+=clamp(dr,-3*d,3*d);if(f.t>1.5||l<DYR.flygt.raev+.8){f.st='flugt';f.t=0;e.op=0}return}
    if(f.st==='ser'){e.sti=null;dyrGaa(e,0,d);e.ned=0;e.op=1;return}
    e.op=0;if(e.sti){e.ned=.35;if(dyrGaa(e,DYR.fart.raev[0],d)){e.sti=null;e.t=mellemD(1,4);e.ned=tilfD()<.7?1:0}return}dyrGaa(e,0,d);if((e.t-=d)>0)return;const v=e.a+mellemD(-1.3,1.3),r=mellemD(2,5),o={x:e.x+Math.cos(v)*r,y:e.y+Math.sin(v)*r};if(dyrJord(o.x,o.y)&&walkable(e,o)&&Math.hypot(o.x-e.hx,o.y-e.hy)<9)e.sti=[o];else e.t=.2},
  krage(f,d){const p=G.p;f.t+=d;if(f.st!=='flugt'){const fra=dyrSkraemt(f,DYR.flygt.krage);if(fra){dyrFlugt(f,fra);const v=Math.atan2(f.y-fra.y,f.x-fra.x);for(const e of f.L){e.vt=tilfD()*.45;e.va=v+mellemD(-.7,.7);e.vs=mellemD(.85,1.15)}if(SFX.kragelet)SFX.kragelet(Math.min(1,1.25-dist(f,p)/22))}}
    for(const e of f.L){if(f.st==='flugt'){if(f.t<e.vt)continue;const t=f.t-e.vt;if(!e.luft){e.luft=1;e.a=e.va}e.a+=Math.sin(t*1.3+e.seed)*.35*d;e.v=Math.min(6.8,2.2+t*5)*e.vs;e.x+=Math.cos(e.a)*e.v*d;e.y+=Math.sin(e.a)*e.v*d;e.h+=(1.9+Math.min(2.2,t*1.6))*d;e.f+=d*(t<1.2?21:14);continue}
      // går og hakker i jorden
      if(e.hop>0){e.hop-=d;const x=e.x+Math.cos(e.a)*DYR.fart.krage*d,y=e.y+Math.sin(e.a)*DYR.fart.krage*d;if(dyrJord(x,y)){e.x=x;e.y=y}e.h=Math.abs(Math.sin(e.hop*13))*.045;if(e.hop<=0)e.h=0;continue}e.ned=Math.max(0,e.ned-d);if((e.t-=d)>0)continue;const v=tilfD();if(v<.5){e.ned=mellemD(.5,1.3);e.t=e.ned+mellemD(.2,1.2)}else if(v<.75){e.a+=mellemD(-1.2,1.2);const b=Math.hypot(e.x-e.hx,e.y-e.hy);if(b>1.8)e.a=Math.atan2(e.hy-e.y,e.hx-e.x);e.hop=Math.PI/13*(1+(tilfD()*4|0));e.t=mellemD(.2,1.4)}else{e.kig=mellemD(-1,1);e.t=mellemD(.4,1.8)}}},
  fisk(f,d){const p=G.p;f.t+=d;if(f.st!=='flugt'){const fra=dyrSkraemt(f,DYR.flygt.fisk);if(fra){dyrFlugt(f,fra);for(const e of f.L)e.va=Math.atan2(e.y-fra.y,e.x-fra.x)+mellemD(-.6,.6)}
      else f.va=(f.va??tilfD()*TAU)+Math.sin(f.t*.4+f.x)*.5*d}
    for(const e of f.L){const vild=f.st==='flugt',F=DYR.fart.fisk;if(e.spring!==undefined){e.spring+=d;if(e.spring>.75)delete e.spring}
      const til=Math.hypot(e.hx-e.x,e.hy-e.y);let m=vild?e.va:til>1.6?Math.atan2(e.hy-e.y,e.hx-e.x):f.va+Math.sin(f.t*.9+e.seed*3)*.6;const maal=vild?F[1]*Math.exp(-Math.max(0,f.t-.7)*.9)+F[0]:F[0]*(1+.5*Math.sin(f.t*1.7+e.seed));e.v+=(maal-e.v)*Math.min(1,d*(vild?9:2));
      for(const v of[0,.7,-.7,1.5,-1.5,2.6,-2.6]){const q=.35+e.v*.12;if(dyrVand(e.x+Math.cos(m+v)*q,e.y+Math.sin(m+v)*q)){m+=v;break}}e.a+=clamp(drejD(e.a,m),-(vild?11:2.2)*d,(vild?11:2.2)*d);
      const x=e.x+Math.cos(e.a)*e.v*d,y=e.y+Math.sin(e.a)*e.v*d;if(dyrVand(x,y)){e.x=x;e.y=y}else{e.a+=3*d;e.v*=.8}e.f+=d*(4+e.v*5);
      if(!vild&&e.spring===undefined&&(e.t-=d)<0){e.t=mellemD(9,26);const l=dist(e,p);if(l<13&&l>4.5&&tilfD()<.6){e.spring=0;if(SFX.plask)SFX.plask(.3*(1-l/16))}}}}};
function dyrTik(d){if(!dyrHer()){G.dyr=null;return}let D=G.dyr;if(!D||D.g!==G.g){D=G.dyr={g:G.g,L:[],vent:0,t:DYR.hvert};if(window.DYR3D)DYR3D.hent(DYR.land[G.area]);for(let i=0;i<4;i++)dyrFyld(DYR.foerst)}
  const p=G.p,langt=dyrLangt();for(const f of D.L){GANGDYR[f.k](f,d);let x=0,y=0;for(const e of f.L){x+=e.x;y+=e.y}f.x=x/f.L.length;f.y=y/f.L.length;
    if(f.st==='flugt')f.L=f.L.filter(e=>dist(e,p)<langt&&e.h<9&&!(f.k==='fisk'&&f.t>5));}
  // en flok, der er helt væk, glemmes. Fisk, der er skræmt, samles igen, når der er ro
  D.L=D.L.filter(f=>f.L.length&&dist(f,p)<DYR.vaek);if(D.vent>0)D.vent-=d;if((D.t-=d)<0){D.t=DYR.hvert;if(D.vent<=0&&!G.foes.some(e=>e.hp>0&&e.awake&&!e.friend&&dist(e,p)<12)&&!(G.boss&&G.boss.awake))dyrFyld([Math.max(DYR.ny[0],langt),DYR.ny[1]])}}
HOOK.push((t,d)=>{if(t==='enter')G.dyr=null;else if(t==='tick'&&G.mode==='play'&&G.p)dyrTik(d)});

/* ---------- Figurerne ---------- */
window.DYR3D=(()=>{
'use strict';
const T=THREE,I=()=>GFX.inner,FIG={};let henter=null,mPels=null,mFisk=null,brugt=new Map(),sidst=0;const yawD=a=>Math.atan2(Math.cos(a),Math.sin(a));
const script=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>{s.remove();no(Error(u))};document.head.append(s)});
/* samme pakning som i tools/look/dyr.js */
async function net(d){const b=await PAKUD.pust(d);let i0=0;const lag=(C,bred,by,n,f)=>{const a=new C(n*bred);for(let c=0;c<bred;c++){let p=0;for(let i=0;i<n;i++){const v=by>1?b[i0+i]|b[i0+n+i]<<8:b[i0+i];p=f?p+v:v;a[i*bred+c]=p}i0+=n*by}return a};
  const p=lag(Int16Array,3,2,d.n,1),no=lag(Int8Array,3,1,d.n,1),fa=lag(Uint8Array,3,1,d.n,1),si=lag(Uint8Array,4,1,d.n,0),sw=lag(Uint8Array,4,1,d.n,0),ix=lag(Uint16Array,1,2,d.t+d.k,1),g=new T.BufferGeometry(),A=(k,a,n,N_)=>g.setAttribute(k,new T.BufferAttribute(a,n,N_));
  A('position',Float32Array.from(p,v=>v*d.s),3);A('normal',no,3,true);A('color',Float32Array.from(fa,v=>Math.pow(v/255,2.2)*.62),3);A('skinIndex',si,4);A('skinWeight',sw,4,true);
  // den lette udgave til skyggen ligger sidst i listen, som hos de andre figurer (LET.net)
  g.setIndex(new T.BufferAttribute(ix,1));g.setDrawRange(0,d.t);if(d.k)g.userData.let=[[0,d.t],[0,d.t],[d.t,d.k]];return g}
const flade=(ru,o={})=>I().patch(new T.MeshStandardMaterial({roughness:ru,metalness:0,...o}),{cut:1,ravn:1});
/* vingeslaget er lagt i ti faste billeder og hakket i fire, så en hel flok deler dem og intet skal regnes, mens de flyver */
function krager(){const S=RAVN3D.former,k=(src,L)=>L.map(p=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',src.attributes.normal);g.setAttribute('uv',src.attributes.uv);g.setIndex(src.index);return g});
  FIG.krage={flyv:k(S.flyv,Array.from({length:10},(_,i)=>S.flyve(i/10*TAU,.85))),sid:k(S.sid,[S.sidde(0,.05),S.sidde(.75,.05),S.sidde(-.75,.05),S.sidde(0,.75),S.sidde(0,1.15)]),m:S.m}}
/* en lille fisk: ryggen mørk, bugen lys. Halen svinger i otte billeder */
function fiskene(){const n=9,m=6,B=[];for(let q=0;q<8;q++){const p=[],c=[],ix=[];for(let i=0;i<=n;i++){const u=i/n,z=.21-u*.42,r=.052*Math.pow(Math.sin(Math.PI*Math.min(1,.1+u*.86)),.75)+.004,sv=Math.sin(q/8*TAU-u*3.4)*.05*u*u;for(let k=0;k<m;k++){const v=k/m*TAU,y=Math.sin(v);p.push(Math.cos(v)*r*.62+sv,y*r,z);const l=.5+.5*y;c.push(.3-.25*l,.33-.26*l,.3-.24*l)}}
    for(let i=0;i<n;i++)for(let k=0;k<m;k++){const a=i*m+k,b=i*m+(k+1)%m;ix.push(a,b,a+m,b,b+m,a+m)}
    const h=p.length/3,sv=Math.sin(q/8*TAU-3.4)*.05,s2=Math.sin(q/8*TAU-4.2)*.085;p.push(sv,0,-.2,s2+.045,.03,-.32,s2-.045,-.03,-.32,s2,.055,-.31,s2,-.055,-.31);for(let i=0;i<5;i++)c.push(.06,.08,.075);ix.push(h,h+1,h+2,h,h+2,h+1,h,h+3,h+4,h,h+4,h+3);
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setIndex(ix);g.computeVertexNormals();B.push(g)}FIG.fisk={B}}
const hent=A=>{if(!window.RAVN3D||!I()||!I().scene)return Promise.resolve();if(!mPels){mPels=flade(.86,{vertexColors:true});mFisk=flade(.35,{vertexColors:true});fiskene()}
  const L=[];if(A.krage&&!FIG.krage)L.push(RAVN3D.hent().then(()=>{if(RAVN3D.klar&&!FIG.krage)krager()}));if((A.hjort||A.raev)&&!FIG.hjort)L.push(henter||(henter=script('dyr_fig.js').then(async()=>{for(const k of['gevir','raev','hjort'])FIG[k]={geo:await net(DYRFIG[k]),rig:DYRFIG[k].rig}}).catch(()=>{henter=null})));return Promise.all(L)};
/* skelettet er ulvens, men halsen er sit eget led, og forbenene hænger på kroppen, så hovedet kan gå helt ned i græsset */
function lavPels(e){const F=FIG[e.k],{BN,BI,PAR}=GFX.gang,r=F.rig,rest={},V=q=>new T.Vector3(...q),b=BN.map(n=>{const o=new T.Bone();o.name=n;return o}),led=n=>/^arm|^cape$/.test(n)?'hips':PAR[n];
  for(const n of BN){if(n==='root'){rest.root=V([0,0,0]);continue}const q=r[n]||r[n.slice(0,-1)];rest[n]=V([q[0]*(n.endsWith('R')?-1:1),q[1],q[2]])}
  for(const n in PAR){b[BI[led(n)]].add(b[BI[n]]);b[BI[n]].position.copy(rest[n]).sub(rest[led(n)])}
  let m=mPels;if(e.ton){const k=e.ton.join();m=lavPels[k]||(lavPels[k]=flade(.86,{vertexColors:true,color:new T.Color(...e.ton)}))}const mesh=LET.net(new T.SkinnedMesh(F.geo,m));mesh.add(b[0]);mesh.updateMatrixWorld(true);mesh.bind(new T.Skeleton(b));mesh.castShadow=mesh.receiveShadow=true;mesh.frustumCulled=false;
  const g=new T.Group();g.add(mesh);g.scale.setScalar(e.sc);if(e.han){const h=new T.Mesh(FIG.gevir.geo,mPels);h.position.copy(rest.head).negate();h.castShadow=true;h.frustumCulled=false;b[BI.head].add(h)}g.rotation.y=yawD(e.a);
  return{g,mesh,b,rest,P:new Float32Array(BN.length*3),Q:new Float32Array(BN.length*3),hy:0,ned:0,op:0,slip(){mesh.skeleton.dispose()}}}
function pels(c,e,t,dt){const{BN,BI,hund}=GFX.gang,p=G.p,mod=(k,v,f)=>c[k]+=(v-c[k])*(1-Math.exp(-dt*f)),Q=c.Q;let dr=yawD(e.a)-c.g.rotation.y;dr=Math.atan2(Math.sin(dr),Math.cos(dr));c.g.rotation.y+=dr*(1-Math.exp(-dt*14));Q.fill(0);
  const stor=e.k==='hjort',hy=hund(c,e,t,0,dt)*(stor?1.5:1),L=clamp((e.v-2.4)/2.4,0,1),w=e.walk*TAU,s=(n,x,y,z)=>{const i=BI[n]*3;Q[i]=x;Q[i+1]=y;Q[i+2]=z},ned=mod('ned',e.ned,3.2),op=mod('op',e.op,9);
  // hovedet følger helten, når dyret har fået øje på ham, og går ned til jorden, når det spiser eller snuser
  let ky=0;if(op>.02){const q=drejD(e.a,Math.atan2(p.y-e.y,p.x-e.x));ky=-clamp(q,-1.9,1.9)*op}else ky=Math.sin(t*.7+e.seed)*.35*(1-L)*(1-ned);c.ky=(c.ky||0)+(ky-(c.ky||0))*(1-Math.exp(-dt*7));
  const spis=ned>.6?.05*Math.sin(t*5+e.seed):0;if(stor){s('spine',1.62*ned-.12*op+L*(.34+.13*Math.sin(w+.6)),c.ky*.5,0);s('head',-.1*ned+spis-.05*op-L*.2,c.ky*.5,0);s('cape',(L>.3?-1.5:0)*L,Math.sin(t*9+e.seed)*(Math.sin(t*.8+e.seed)>.75?.5:.05),0)}
  else{s('spine',1.05*ned-.1*op+L*(.3+.12*Math.sin(w+.6)),c.ky*.45,0);s('head',-.35*ned+spis-L*.25,c.ky*.55,0);s('cape',.42*L+.1*Math.sin(t*1.7+e.seed)+.12*Math.sin(w)*L,.18*Math.sin(t*1.3+e.seed)*(1-L),0);s('cape2',.12*Math.sin(w-1)*L+.08*Math.sin(t*1.7+e.seed-.8),.22*Math.sin(t*1.3+e.seed-.7)*(1-L),0)}
  const k=1-Math.exp(-dt*60);for(let i=0;i<Q.length;i++)c.P[i]+=(Q[i]-c.P[i])*k;c.hy+=(hy-c.hy)*k;for(let i=0;i<BN.length;i++)c.b[i].rotation.set(c.P[i*3],c.P[i*3+1],c.P[i*3+2]);c.b[1].position.y=c.rest.hips.y+c.hy}
function lavEnkel(e){const F=FIG[e.k],m=new T.Mesh(e.k==='fisk'?F.B[0]:F.sid[0],e.k==='fisk'?mFisk:F.m);m.frustumCulled=false;m.castShadow=e.k==='krage';m.scale.setScalar(e.sc*(e.k==='fisk'?mellemD(.95,1.5):1));m.rotation.order='YXZ';m.rotation.y=yawD(e.a);return{g:m}}
function krage(c,e,t){const F=FIG.krage;c.g.geometry=e.luft?F.flyv[(e.f/TAU*10|0)%10]:F.sid[e.ned>0?3+(Math.sin(t*15+e.seed)>0?1:0):e.kig>.4?1:e.kig<-.4?2:0];if(e.luft)c.g.rotation.x=-.3}
/* fisken er lige under overfladen. I et spring følger den en bue, og der er ringe, hvor den går op og ned */
function fisk(c,e,t,X,bund){const F=FIG.fisk;c.g.geometry=F.B[(e.f/TAU*8|0)%8];let y=Math.max(bund+.07,-.2);c.g.rotation.x=0;if(e.spring!==undefined){const u=e.spring/.75;y+=Math.sin(u*Math.PI)*.75;c.g.rotation.x=-Math.cos(u*Math.PI)*.95}
  if(X&&(e.spring!==undefined||e.v>1.2)){const u=e.spring===undefined?(t*1.6+e.seed)%1:e.spring/.75;X.dd.add(e.x,-.085,e.y,.16+u*.5,0,[.42,.58,.6],5,.7*(1-u),e.seed)}return y}
function tegnDyr(X,t,dt){const D=G&&G.dyr,sc=I().scene;for(const c of brugt.values())c.set=0;
  if(D&&D.g===G.g){const p=G.p,vr=(+GFX.view||16)+2;for(const f of D.L)for(const e of f.L){if(e.k==='krage'?!FIG.krage:e.k==='fisk'?!FIG.fisk:!FIG.hjort)continue;if(dist(e,p)>vr)continue;let c=brugt.get(e);if(!c){c=e.k==='hjort'||e.k==='raev'?lavPels(e):lavEnkel(e);brugt.set(e,c);sc.add(c.g)}else if(c.g.parent!==sc)sc.add(c.g);c.set=1;
    const dyb=G.vand&&G.dyb&&iVand(e.x,e.y)?G.dyb(e.x,e.y):0;let y=e.h||0;if(e.k==='krage')krage(c,e,t);else if(e.k==='fisk')y=fisk(c,e,t,X,dyb);c.g.position.set(e.x,y,e.y);if(e.k==='krage'||e.k==='fisk'){const r=c.g.rotation,v=Math.atan2(Math.sin(yawD(e.a)-r.y),Math.cos(yawD(e.a)-r.y));r.y+=v*(1-Math.exp(-dt*12))}else pels(c,e,t,dt);
    if(e.k!=='fisk')X.db.add(e.x,.012,e.y,(e.k==='hjort'?.62:e.k==='raev'?.36:.24)*e.sc,0,[0,0,0],1,.5*Math.max(0,1-(e.h||0)/3))}}
  for(const[e,c]of brugt)if(!c.set){sc.remove(c.g);if(c.slip)c.slip();brugt.delete(e)}}
const l0=window.livTegn;window.livTegn=(X,t)=>{if(l0)l0(X,t);if(window.KLIP&&KLIP.aaben)return;const dt=clamp(t-sidst,0,.05);sidst=t;if(G&&(G.dyr||brugt.size))tegnDyr(X,t,dt)};
return{hent,FIG,get antal(){return brugt.size}}})();
