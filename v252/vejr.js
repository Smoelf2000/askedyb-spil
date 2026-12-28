/* Askedyb: dag, nat og vejr ude i landet og i lejren. Nede i jorden er alt, som det plejer.
   Regler: lysNu() giver farverne til gfx.js, og vejret gør én ting ved kampen ad gangen. Tallene står i DOGN og VEJR i data.js. */
const UDE={camp:1,mark:1,skov:1,slagge:1},ude=()=>!!G&&!!UDE[G.area]&&!!H,FASER=Object.keys(DOGN.faser);
const fase=(u=H.ur??DOGN.start)=>{let f=FASER[0];for(const k of FASER)if(u>=DOGN.faser[k].fra)f=k;return f},erNat=()=>ude()&&fase()==='nat';
/* hvert land har sit eget vejr, som bliver ved, selv om man går en tur ned i jorden */
const himmel={},vejret=()=>ude()&&himmel[G.area]&&himmel[G.area].k||'klar',vejrD=()=>VEJR[vejret()]||{};
function nytVejr(a,k){const L=VEJR.hvor[a];himmel[a]={k:k||(himmel[a]&&himmel[a].k!=='klar'||Math.random()<VEJR.klar?'klar':L[Math.random()*L.length|0]),t:VEJR.tid[0]+Math.random()*(VEJR.tid[1]-VEJR.tid[0])};return himmel[a].k}
const sigVejr=()=>{const D=vejrD();if(D.n)besked(D.n,D.t,D.c,0,1)};
/* farverne lige nu. De glider, så både skumring og regn kommer lidt efter lidt */
const HLYS={amb:[1,1,1],fog:[1,1,1],warm:1,maane:[.95,.83,.86,1],taage:1,vaad:0,sne:0,styrke:0,ned:-1,lyn:0,klar:0};
function lysMaal(){const u=H.ur??DOGN.start,i=FASER.indexOf(fase(u)),A=DOGN.faser[FASER[i]],B=DOGN.faser[FASER[(i+1)%4]],slut=i<3?DOGN.faser[FASER[i+1]].fra:1,q=clamp(1-(slut-u)/DOGN.blod,0,1),b=(x,y)=>x+(y-x)*q*q*(3-2*q),D=vejrD();
  return{amb:A.amb.map((v,j)=>b(v,B.amb[j])*(D.amb||1)),fog:A.fog.map((v,j)=>b(v,B.fog[j])*(D.fog||1)),warm:b(A.warm,B.warm)*(D.sne&&G.vejAf?.5:1),maane:A.maane.map((v,j)=>b(v,B.maane[j])*(j===3?D.maane||1:1)),taage:b(A.taage,B.taage)*(D.taage||1)*(G.theme.taage||1),vaad:Math.max(D.vaad||0,G.theme.vaad||0),sne:Math.max(D.sne||0,G.theme.sne||0)}}
window.lysNu=dt=>{if(!ude())return null;const M=lysMaal(),k=HLYS.klar===G.area?1-Math.exp(-dt*1.1):1,gl=(a,b)=>a+(b-a)*k;HLYS.klar=G.area;for(const n of['amb','fog','maane'])for(let i=0;i<M[n].length;i++)HLYS[n][i]=gl(HLYS[n][i],M[n][i]);for(const n of['warm','taage'])HLYS[n]=gl(HLYS[n],M[n]);
  const l=(a,b,v)=>a+Math.sign(b-a)*Math.min(Math.abs(b-a),v);HLYS.vaad=k===1?M.vaad:l(HLYS.vaad,M.vaad,dt/9);HLYS.sne=k===1?M.sne*.8:l(HLYS.sne,M.sne,dt/14);HLYS.lyn=Math.max(0,HLYS.lyn-dt*3.2);
  const D=vejrD(),n=D.ned??-1;if(HLYS.ned!==n&&(HLYS.styrke<=.01||k===1)){HLYS.ned=n;HLYS.styrke=k===1&&n>=0?1:0}HLYS.styrke=l(HLYS.styrke,HLYS.ned===n&&n>=0?1:0,dt/3.5);return HLYS};

/* ---------- Hvad det betyder i kampen ---------- */
const xpV=window.xpBonus;window.xpBonus=()=>xpV()*(erNat()?DOGN.nat.xp:1);
const gaveV=window.giftStats;window.giftStats=()=>{const o=gaveV();if(ude()&&!G.safe){if(erNat())o.push({mf:DOGN.nat.fund});const D=vejrD();if(D.mana)o.push({mreg:D.mana})}return o};
const hurtV=hurt;hurt=function(d,...a){return hurtV(erNat()&&!G.safe?d*DOGN.nat.skade:d,...a)};
const hitFoeV=hitFoe;hitFoe=function(e,mul,kx,ky,o){const D=ude()?vejrD():0;if(o&&o.burn&&D.ild)o={...o,burn:o.burn*D.ild};return hitFoeV(e,mul,kx,ky,o)};
const moveV=move;move=function(e,dx,dy,dt){return moveV(e,dx,dy,e.mul===undefined&&ude()&&vejrD().fart?dt*vejrD().fart:dt)};
/* natfolket: et par flokke, der kun går om natten. En af dem har en fører */
function natfolk(){if(!G.land)return;let n=0;for(let i=0;i<DOGN.nat.flokke;i++){const c=sted(5,{start:14});if(!c)continue;const lv=G.lv;G.lv=c.lv=niveau(c,LANDPORT());try{for(let j=0;j<4;j++){const s=taet(c,2.2),e=foe(j||i?DOGN.nat.mix[(i+j)%4]:'wraith',s.x,s.y,j||i||c.lv<4?{}:{el:3});e.nat=1;e.lv=c.lv;n++}}finally{G.lv=lv}}return n}
function daggry(){for(const e of G.foes)if(e.nat&&!e.awake&&e.hp>0){e.hp=0;e.gone=1;burst(e,8,['#9fd0ff'],1.6,30)}G.foes=G.foes.filter(e=>!(e.nat&&e.gone))}
/* noget falder fra himlen: ringen viser hvor, og det rammer alle, der står der */
function himmelslag(D){const p=G.p,L=D.lyn,l=G.foes.filter(e=>e.hp>0&&e.awake&&dist(e,p)<9);let q=null;for(let i=0;i<12&&!q;i++){const m=l.length&&R()<.6?pick(l):p,a=R()*TAU,r=m===p?rnd(1.8,6.5):rnd(0,.7),x=m.x+Math.cos(a)*r,y=m.y+Math.sin(a)*r;if(open(x,y))q={x,y}}if(!q)return;const c=L.ild?[1,.45,.1]:[.55,.75,1],lc=L.ild?0xff7a20:0x9ac8ff;
  G.zones.push({type:'tele',form:'cirkel',x:q.x,y:q.y,r:L.r,l:L.v,m:L.v,dmg:16*DMM(G.lv)*L.skade,c,lc,sidst(){let n=0;crush(q.x,q.y,L.r);G.fx.push({lyn:L.ild?2:1,x:q.x,y:q.y,l:.32,m:.32,sd:R()*9,c3:c,lc});if(!L.ild){HLYS.lyn=1;SFX.torden&&SFX.torden(1)}for(const e of G.foes)if(e.hp>0&&!e.friend&&dist(e,q)<L.r+e.T.r){const v=e.max*L.fjender*(e.el||e.boss||e.T.heavy?.35:1);e.hp-=v;e.hurt=.15;e.awake=true;e.seenT=G.t;n++;if(DB.opt.numbers)say(e,fmt(v),L.ild?'#ff9a4a':'#bcd8ff',18,2);if(e.hp<=0)slay(e)}if(n)tael('lyn',n)}})}
HOOK.push((t,d)=>{if(!H)return;
  if(t==='enter'){G.syn=1;if(!ude())return;if(!himmel[G.area])nytVejr(G.area);if(H.ur===undefined)H.ur=DOGN.start;G.fase=fase();G.syn=vejrD().syn||1;if(erNat()&&!G.safe&&!G.retur)natfolk();if(!G.safe){calc();G.vejrSig=2.6}return}
  if(t==='kill'&&erNat()&&!G.safe)tael('nat');
  if(t!=='tick'||G.mode!=='play'||!ude())return;
  H.ur=((H.ur??DOGN.start)+d/DOGN.laengde*(G.hvil>0?0:1))%1;const f=fase();if(f!==G.fase){G.fase=f;calc();const s=DOGN.skift[f==='nat'?'nat':f==='morgen'?'dag':''];if(s)besked(s[0],s[1],f==='nat'?'#9fb4ff':'#ffe0a0');if(f==='nat')natfolk();else if(f==='morgen')daggry()}
  if(G.vejrSig>0&&(G.vejrSig-=d)<=0)sigVejr();
  const V=himmel[G.area];if(V&&!G.boss&&(V.t-=d)<=0){nytVejr(G.area);G.syn=vejrD().syn||1;calc();sigVejr()}
  const D=vejrD();if(D.lyn&&!G.safe&&!G.p.dead&&!G.p.fisk&&(G.lynT=(G.lynT??3)-d)<=0){G.lynT=rnd(...D.lyn.cd);himmelslag(D)}
  if(vejret()==='torden'&&(G.fjernT=(G.fjernT??4)-d)<=0){G.fjernT=rnd(5,12);HLYS.lyn=Math.max(HLYS.lyn,.45);SFX.torden&&SFX.torden(.4)}});
/* hos Tove kan man hvile, til lyset skifter */
const talkV=window.talkExtra;window.talkExtra=u=>{const o=talkV?talkV(u):[];if(u.id!=='tove')return o;const n=erNat()||fase()==='skumring';return[...o,[n?'Hvil til det bliver lyst':'Hvil til det bliver nat',()=>{H.ur=n?DOGN.faser.morgen.fra+.02:DOGN.faser.nat.fra+.01;G.fase=fase();nytVejr('camp');for(const a of['mark','skov','slagge'])nytVejr(a);toast(n?'Morgen':'Nat',n?'Bålet er gået ud':'Bålet er tændt igen','#ffe0a0');persist()}]]};
/* det lille tegn i hjørnet af kortet */
window.vejrIkon=(X,w)=>{if(!ude())return;const x=w-24,y=24,f=fase(),k=vejret(),n=f==='nat';X.save();X.setTransform(1,0,0,1,0,0);X.fillStyle='#07080cb0';X.beginPath();X.arc(x,y,19,0,TAU);X.fill();X.fillStyle=n?'#b9ccff':f==='dag'?'#ffe08a':'#ffa45a';X.beginPath();X.arc(x,y-(k==='klar'?0:4),n?9:7.5,0,TAU);X.fill();
  if(n){X.fillStyle='#0b0d14';X.beginPath();X.arc(x+5,y-(k==='klar'?3:7),8,0,TAU);X.fill()}else{X.strokeStyle=X.fillStyle;X.lineWidth=2;for(let i=0;i<8;i++){const a=i/8*TAU,o=y-(k==='klar'?0:4);X.beginPath();X.moveTo(x+Math.cos(a)*10,o+Math.sin(a)*10);X.lineTo(x+Math.cos(a)*13,o+Math.sin(a)*13);X.stroke()}}
  if(k!=='klar'){X.strokeStyle=X.fillStyle=VEJR[k].c;X.lineWidth=2.5;for(let i=-1;i<2;i++){X.beginPath();if(k==='regn'||k==='torden'){X.moveTo(x+i*7+2,y+7);X.lineTo(x+i*7-1,y+14);X.stroke()}else if(k==='taage'){X.moveTo(x-10,y+9+i*4);X.lineTo(x+10,y+9+i*4);X.stroke()}else{X.arc(x+i*7,y+10+(i?0:3),2.4,0,TAU);X.fill()}}}X.restore()};
