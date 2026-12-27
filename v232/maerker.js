/* DREADFALL: questmærkerne. De skal kunne ses på et øjekast og må ikke ligne mærkerne for butikker.
   Tre tegn over hovedet på folk (tegnAf): 'ny' er et udråbstegn, 'igang' et gråt spørgsmålstegn, og 'klar' et gyldent spørgsmålstegn hos den, hvor noget kan afsluttes nu.
   Over personer og i skærmens kant sidder tegnet i præget guld på et lille banner: rødt er en ny opgave i historien, guld er noget, der kan afsluttes, blåt er sideopgaver, gråt er i gang, og grønt er butikker og fag.
   På det lille kort er tegnet alene, og dér er gult historien og blåt sideopgaver. n.tegn sættes af marks() i quests.js. Fanger og sendebud i landene sætter kun n.mark og får deres tegn her.
   De samme tegn står på det lille kort og i skærmens kant. Navne og fagmærker er små og stille, til man er tæt på. */
// h: tegnets højde over hovedet, kant: i skærmens kant, kort: på det lille kort (som er dobbelt så fint). 46 og 34 var for stort på en iPhone
const TEGN={h:38,op:15,sving:2,kort:22,kant:31,navn:[5,7],lejr:3.6,ude:[9,12],fag:[29,34],maks:3,linje:4600};
const TEGNF={gul:['#fff6cf','#ffd23e','#e08a12','255,196,60'],blaa:['#f2fbff','#8fd0ff','#3d86d8','120,190,255'],graa:['#e4e2dc','#a9a7a2','#6f6d69','0,0,0']};
const klarHos=u=>{const m=storyOn()&&mainQ();return!!(u.quest||m&&m.who===u.id&&(m.type==='talk'&&G.area===m.a||m.type==='npc'&&G.safe)||G.safe&&(choices().some(q=>q.valg.who===u.id)||SIDE.some(q=>q.who===u.id&&q.ch2&&(H.q[q.id]||{}).s===2)))};
const tegnFor=(u,T)=>klarHos(u)?'klar':T.some(t=>t[3])?'ny':active().some(q=>q.who===u.id)?'igang':'';
const tegnAf=n=>n.id==='ulv'&&n.mark||n.fange&&active().some(q=>q.folk===n.fange)?'klar':n.tegn||(n.mark?'ny':'');
const tegnFarve=n=>{const t=tegnAf(n);return t==='igang'?'graa':t==='klar'||n.hoved||!G.safe&&!n.bud&&!n.lf?'gul':'blaa'};

/* tegnene males én gang og bruges igen, så gløden ikke koster noget i hvert billede. Skrifterne skal være hentet først */
const tegnB={};let tegnKlar=false;
function tegnBillede(s,f,gloed=1){const k=s+f+gloed;if(tegnB[k])return tegnB[k];const c=document.createElement('canvas'),z=192;c.width=c.height=z;const x=c.getContext('2d'),[a,b,d,g]=TEGNF[f];
  if(gloed&&f!=='graa'){const r=x.createRadialGradient(z/2,z/2,6,z/2,z/2,z/2);r.addColorStop(0,`rgba(${g},.8)`);r.addColorStop(.45,`rgba(${g},.32)`);r.addColorStop(1,`rgba(${g},0)`);x.fillStyle=r;x.fillRect(0,0,z,z)}
  x.font='700 150px Grenze,Georgia,serif';x.textAlign='center';x.textBaseline='alphabetic';x.lineJoin='round';const m=x.measureText(s),y=z/2+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2;
  x.lineWidth=26;x.strokeStyle='#080604';x.strokeText(s,z/2,y);x.lineWidth=9;x.strokeStyle=d;x.strokeText(s,z/2,y);const q=x.createLinearGradient(0,z*.2,0,z*.8);q.addColorStop(0,a);q.addColorStop(.45,b);q.addColorStop(1,d);x.fillStyle=q;x.fillText(s,z/2,y);
  if(tegnKlar)tegnB[k]=c;return c}
if(document.fonts&&document.fonts.load)document.fonts.load('700 40px Grenze').then(()=>{tegnKlar=true},()=>{tegnKlar=true});else tegnKlar=true;
/* h er tegnets højde. Billedet er større, fordi gløden skal have plads */
function tegnQ(c,n,x,y,h,{a=1,gloed=1}={}){const t=tegnAf(n);if(!t)return;const s=h*1.75,A=c.globalAlpha;c.globalAlpha=A*a;c.drawImage(tegnBillede(t==='ny'?'!':'?',tegnFarve(n),gloed),x-s/2,y-s/2,s,s);c.globalAlpha=A}

/* ---------- Bannerne ----------
   Et stykke stof på en guldstang med tegnet i præget guld. Farven siger, hvad det er, og hvert fag har sit eget tegn (ark e10 til e12 i ikoner.js). Hvert banner males én gang, når arket er hentet. Indtil da vises de gamle tegn */
const KLUD={rod:['#b02b22','#76150f','#46090a'],guld:['#d19a2e','#8f6014','#573607'],blaa:['#327bbf','#194d85','#0b2849'],graa:['#6a6761','#45433f','#272523'],groen:['#527040','#314823','#192812']};
const FAGG={moent:'moenter',hammer:'hammer',pot:'flaske',kiste:'kiste',map:'landkort',jagt:'bue',bash:'skjold',node:'lut',gave:'gave',hjul:'hjul',byg:'hus',krog:'krog',portal:'port'};
const bannerB={};
function bannerBillede(klud,ind){const k=klud+ind;if(bannerB[k])return bannerB[k];const i=IKON.felt('gu_'+ind);if(!i)return null;const c=document.createElement('canvas');c.width=128;c.height=160;const x=c.getContext('2d'),K=KLUD[klud],g=(x0,y0,x1,y1,...f)=>{const q=x.createLinearGradient(x0,y0,x1,y1);f.forEach((v,n)=>q.addColorStop(n/(f.length-1),v));return q};
  const stof=()=>{x.beginPath();x.moveTo(14,14);x.lineTo(114,14);x.lineTo(114,154);x.lineTo(64,130);x.lineTo(14,154);x.closePath()};
  x.lineJoin='round';stof();x.lineWidth=12;x.strokeStyle='#070504';x.stroke();x.fillStyle=g(14,0,114,0,K[1],K[0],K[1],K[0],K[2]);x.fill();x.fillStyle=g(0,14,0,150,'#0007','#0000','#0000','#0008');x.fill();x.lineWidth=4.5;x.strokeStyle='#d9ae62';x.stroke();
  x.fillStyle='#070504';x.fillRect(0,2,128,21);x.fillStyle=g(0,5,0,20,'#fbe7b4','#b58a42','#5a3d1c');x.fillRect(4,6,120,13);
  const u=document.createElement('canvas'),y=u.getContext('2d');u.width=u.height=102;y.drawImage(...i,0,0,102,102);
  if(klud==='graa'){y.globalCompositeOperation='saturation';y.fillStyle='#808080';y.fillRect(0,0,102,102);y.globalCompositeOperation='destination-in';y.drawImage(...i,0,0,102,102)}   // canvas-filtre findes ikke på alle iPhones
  x.drawImage(u,13,21);return bannerB[k]=c}
/* h er bannerets højde, og (x,y) er midten */
function banner(c,klud,ind,x,y,h,a=1){const b=bannerBillede(klud,ind);if(!b)return false;const A=c.globalAlpha;c.globalAlpha=A*a;c.drawImage(b,x-h*.4,y-h/2,h*.8,h);c.globalAlpha=A;return true}
const bannerQ=(c,n,x,y,h,a=1)=>{const t=tegnAf(n),f=tegnFarve(n);if(t&&!banner(c,t==='klar'?'guld':t==='igang'?'graa':f==='blaa'?'blaa':'rod',t==='ny'?'ud':'sp',x,y,h,a))tegnQ(c,n,x,y,h*.7,{a})};
const bannerF=(c,x,y,h,F)=>{if(!banner(c,'groen',FAGG[F[0]],x,y,h))maerke(c,x,y,h*.4,F)};

/* ---------- Over hovedet ----------
   I lejren står tegnet enten over personen eller i kanten (lejrMaal i lejrby.js), aldrig begge steder. Det må ikke gemme sig bag knapperne eller helten i hjørnet */
const tegnSes=n=>{const f=UI,[x,y]=GFX.project(n.x,n.y,n.look==='imp'?1.3:2.25);return x>24*f&&x<W-24*f&&y>4*f&&y<HT-8*f&&!bagKnap(x,y)&&!(x<235*f&&y<172*f)};
const tegnNaer=(d,[a,b])=>clamp((b-d)/(b-a),0,1);
/* I lejren står der kun ét navn ad gangen: den nærmeste persons, og kun når man er tæt på. Navnet glider ind og ud (n.nv). Questmærker og fagmærker ses stadig langt fra, og hunden får kun navn, når man kan klø ham */
let navnT=-1,navnHos=null;
function navnNaermest(){if(navnT===G.t)return navnHos;navnT=G.t;let b=null,m=TEGN.lejr;for(const n of G.npcs){if(n.tavs||n.siger||n.hund&&n!==G.use)continue;const d=dist(n,G.p)-(n===navnHos?.35:0);if(d<m){m=d;b=n}}return navnHos=G.use&&G.use.k==='npc'&&!G.use.siger?G.use:b}
const navnK=n=>n.nv=clamp((n.nv||0)+(n===navnNaermest()?.09:-.09),0,1);
function folkTegn(n,x,y,f,text){if(!$('hjem').hidden&&Math.abs(x-W/2)<150*f&&y<112*f)return;   // linjen ved hjemkomst står her
  const d=dist(n,G.p),F=fag(n),t=tegnAf(n),k=G.area==='camp'?navnK(n):tegnNaer(d,G.safe?TEGN.navn:TEGN.ude);
  if(k>.02)text(n.n,x,y,15,F?F[1]:'#efe8dc',k,F?700:600);
  if(t&&(!G.safe||!n.mark||tegnSes(n))){const stil=t==='igang',h=(stil?TEGN.h*.84:TEGN.h)*f;bannerQ(X,n,x,Math.max(h*.55,y-TEGN.op*f-h/2+(stil?0:Math.sin(G.t*2.6+n.x)*TEGN.sving*f)),h,stil?.85:1)}
  if(!F)return;
  if(!t){const h=(TEGN.fag[0]+(TEGN.fag[1]-TEGN.fag[0])*k)*f;X.globalAlpha=.8+.2*k;bannerF(X,x,y-16*f*k-h*.45,h,F);X.globalAlpha=1}
  else if(k>.02){X.globalAlpha=k;X.font=`700 ${15*f}px Grenze,Georgia,serif`;maerke(X,x-X.measureText(tr(n.n)).width/2-13*f,y-5*f,9*f,F);X.globalAlpha=1}}

/* ---------- På det lille kort ----------
   Den, der har noget til en, står også i kanten, når personen er uden for kortet */
function kortTegn(c,n,x,y){const t=tegnAf(n);if(!t)return false;if(t==='igang'){tegnQ(c,n,x,y,TEGN.kort*.8,{a:.85,gloed:0});return true}
  const u=Math.hypot(x/RUTEK.x,y/RUTEK.y),ude=u>.84;if(ude&&!G.safe&&t!=='klar'&&!n.bud)return true;if(ude){x*=.84/u;y*=.84/u}tegnQ(c,n,x,y,TEGN.kort*(ude?.85:1),{gloed:0});return true}

/* ---------- Hjemme igen: én kort linje, der går væk af sig selv ---------- */
function hjemOrd(){const K=[],ny=new Set;for(const n of G.npcs){const t=tegnAf(n);if(t==='klar')K.push(n.n);else if(t==='ny'&&!n.hoved&&!n.enc)ny.add(n)}
  return[...K.slice(0,1).map(n=>['klar','?',n+' venter på dig']),...(ny.size?[['ny','!',ny.size>1?ny.size+' nye opgaver i lejren':'1 ny opgave i lejren']]:[])]}
let hjemT=0;
HOOK.push((t,d)=>{if(t==='enter'){hjemT=G.area==='camp'&&H&&!H.laan&&!rolig()?16:0;window.hjemVis&&hjemVis([]);return}
  if(t!=='tick'||hjemT<=0||!window.hjemVis)return;if((hjemT-=d)>14||G.mode!=='play')return;const O=hjemOrd();if(!O.length)hjemT=0;else if(hjemVis(O))hjemT=0});
