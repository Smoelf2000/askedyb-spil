/* DREADKNELL: hvor knapperne og styrepinden sidder. Spilleren kan flytte og skalere knapperne, bytte side og stille på pinden (Spil, Tilpas knapper og joystick).
   DB.opt.styr: {venstre, skjul, alle, pind, foel, k:{knap:[x,y,størrelse]}}. alle, pind, foel og størrelse går fra 0 til 1, og .5 er som spillet er født.
   x og y er knappens midte målt fra hjørnet på knappernes side og nedefra, i samme mål som --kx og --ky i style.css. Derfor passer de på alle skærme, og de spejles af sig selv, når man bytter side.
   Alt, der skal vide, hvor pinden er, eller hvad knapperne dækker, spørger STYR.pind(), STYR.side(x) og bagKnap(x,y). Skriv aldrig W*.5 eller højre hjørne direkte. */
'use strict';
const STYRG={alle:[.75,1.25],knap:[.7,1.5],pind:[.7,1.5],foel:[.6,1.8],luft:2,snap:.04,
  // steder, knapperne ikke må dække: menuen, livet, opgaven, portalen, kortet og bossens liv. fra venstre, oppefra, til højre, nedefra. Minus er målt fra højre
  optaget:[[0,0,304,62],[0,0,246,118],[-140,0,0,94],[0,0,0,46]]};
const KNAPNAVN={bHit:'Slagknappen',s0:'Første evne',s1:'Anden evne',s2:'Tredje evne',s3:'Den ultimative evne',bDash:'Rul',bGuard:'Forsvar',bPot:'Eliksir'};
window.STYR=(()=>{
 const skala=(v,[a,b])=>{v=clamp(+v,0,1);if(!(v>=0))v=.5;return v<.5?a+(1-a)*2*v:1+(b-1)*(2*v-1)},ny=()=>({venstre:0,skjul:0,alle:.5,pind:.5,foel:.5,k:{}});
 const o=()=>{const q=DB.opt.styr;return q&&typeof q==='object'?q:DB.opt.styr=ny()},v=k=>o()[k]??.5,venstre=()=>!!o().venstre,skjult=()=>!!o().skjul;
 let K=null,valgt=null,greb=null,pindId=null,aaben=false;
 const knapper=()=>$('hud').querySelectorAll('.pad .act');
 /* lægges på hver gang, noget ændrer sig. Er intet flyttet, er der heller intet sat, og så er det stilarket, der gælder */
 function saet(){K=null;document.body.classList.toggle('vh',venstre());$('hud').style.setProperty('--alle',skala(v('alle'),STYRG.alle));
   for(const b of knapper()){const q=(o().k||{})[b.id],s=b.style,ok=Array.isArray(q)&&q.slice(0,3).every(Number.isFinite);for(const[n,x]of[['--kx',ok&&q[0]+'px'],['--ky',ok&&q[1]+'px'],['--kk',ok&&skala(q[2],STYRG.knap)]])ok?s.setProperty(n,x):s.removeProperty(n)}}
 /* knapperne, som de sidder nu: midte og radius på skærmen */
 const maal=()=>[...knapper()].map(b=>{const q=grect(b);return{id:b.id,x:q.left+q.width/2,y:q.top+q.height/2,r:b.offsetWidth/2}}).filter(q=>q.r>0);
 /* dækker en knap dette punkt? Står de, som spillet er født, er det hele hjørnet, ellers er det knapperne selv */
 function bagKnap(x,y,b=215,h=200){if(!Object.keys(o().k||{}).length){const s=UI*skala(v('alle'),STYRG.alle);return(venstre()?x<b*s:x>W-b*s)&&y>HT-h*s}
   K=K||maal();return K.some(q=>Math.hypot(q.x-x,q.y-y)<q.r+14*UI)}
 /* ---------- Styrepinden ---------- */
 const pindS=()=>skala(v('pind'),STYRG.pind),pindF=()=>skala(v('foel'),STYRG.foel);
 const pind=()=>{const s=pindS(),x=(28+64*s)*UI;return{x:venstre()?W-x:x,y:HT-(26+64*s)*UI,s,r:40*UI*s/pindF(),doed:.14}};
 const side=x=>venstre()?x>W*.5:x<W*.5;
 /* skjult: den tegnes ikke, men en finger på dens side styrer som altid. På siden her står den svagt, så man kan se, hvad man stiller på */
 function tegnPind(){if(!(touch||joy.id!==null||aaben)||skjult()&&!aaben)return;const f=UI,P=pind(),a=joy.id!==null,r=52*f*P.s,x=a?joy.x:P.x,y=a?joy.y:P.y,k=24*f*Math.sqrt(P.s);
   X.globalAlpha=skjult()?.22:a?.9:aaben?.8:.5;X.lineWidth=1.5*f;X.strokeStyle='#8f98a8';X.fillStyle='#0b0d1466';X.beginPath();X.arc(x,y,r*1.22,0,TAU);X.fill();X.stroke();X.strokeStyle='#8f98a866';X.beginPath();X.arc(x,y,r*.82,0,TAU);X.stroke();X.fillStyle='#9aa3b4';
   for(let i=0;i<4;i++){X.save();X.translate(x,y);X.rotate(i*Math.PI/2);X.beginPath();X.moveTo(r*1.1,0);X.lineTo(r*.96,-6*f);X.lineTo(r*.96,6*f);X.fill();X.restore()}
   const kx=x+joy.dx*r*.8,ky=y+joy.dy*r*.8,g=X.createRadialGradient(kx-6*f,ky-8*f,2,kx,ky,k+f);g.addColorStop(0,a?'#d9ccff':'#a7adba');g.addColorStop(1,a?'#5b46a0':'#4a4f5c');X.fillStyle=g;X.beginPath();X.arc(kx,ky,k,0,TAU);X.fill();if(a){X.strokeStyle='#b99cff';X.lineWidth=2;X.stroke()}X.globalAlpha=1}
 /* ---------- Siden, hvor man flytter dem ---------- */
 /* må knappen q sidde her? Ikke oven i en anden og ikke oven i det øverst på skærmen */
 function plads(q,L){const f=UI,h=grect($('hud').querySelector('.pad')),w=h.right-h.left;for(const p of L)if(p.id!==q.id&&Math.hypot(p.x-q.x,p.y-q.y)<p.r+q.r-STYRG.luft*f)return false;
   for(const[a,b,c,d]of STYRG.optaget){const l=h.left+(a<0?w+a*f:a*f),r=c>0?h.left+c*f:h.right;if(Math.hypot(q.x-clamp(q.x,l,r),q.y-clamp(q.y,h.top+b*f,h.top+d*f))<q.r-1)return false}return true}
 const altOk=()=>{const L=maal();return L.every(q=>plads(q,L))};
 /* prøv en ændring. Er der ikke plads, bliver alt, som det var */
 function proev(f){const g=JSON.stringify(o());f(o());saet();if(altOk())return true;DB.opt.styr=JSON.parse(g);saet();return false}
 /* knappens midte i de mål, der gemmes */
 function til(id,x,y){const h=grect($('hud').querySelector('.pad')),s=UI*skala(v('alle'),STYRG.alle),k=o().k=o().k||{},r=$(id).offsetWidth/2,g=n=>Math.round(n/s*10)/10;
   x=clamp(x,h.left+r,h.right-r);y=clamp(y,h.top+r,h.bottom-r);k[id]=[g(venstre()?x-h.left:h.right-x),g(h.bottom-y),(k[id]||[])[2]??.5]}
 const sig=t=>{const n=$('stH');if(n)n.textContent=t};const HJAELP='Træk i en knap for at flytte den. Tryk på en for at ændre dens størrelse.';
 function vaelg(id){valgt=id;for(const b of knapper())b.classList.toggle('valgt',b.id===id);const n=$('stN'),i=$('stK');if(!n)return;n.textContent=id?KNAPNAVN[id]:'Alle knapper';i.value=id?((o().k||{})[id]||[])[2]??.5:v('alle')}
 /* Nulstil, fold og Færdig står øverst, hvor ingen kampknap må ligge, så man altid kan komme videre */
 function tegn(){const tog=(k,t,til)=>`<button class="tog${til?' on':''}" data-styr="${k}" role="switch" aria-checked="${til}">${t}<i></i></button>`,s=(k,t,id)=>`<label><span${id?' id="stN"':''}>${t}</span><input type="range" min="0" max="1" step=".01" value="${v(k)}" data-styr="${k}"${id?' id="stK"':''}></label>`;
   tegnVindue('styring',`<div class="stp"><div class="sth"><button class="btn alt" data-styr="nulstil">Nulstil</button><button class="stf" data-styr="fold" aria-label="Fold sammen">${svg('menu')}</button><button class="btn" data-styr="luk">Færdig</button></div><div class="sti"><p id="stH">${HJAELP}</p>${s('alle','Alle knapper',1)}${s('pind','Joystickets størrelse')}${s('foel','Følsomhed')}${tog('skjul','Skjul joysticket',skjult())}${tog('venstre','Venstrehåndet',venstre())}</div></div>`);vaelg(valgt)}
 function aabn(){show('styring');valgt=null;if(G.mode==='title')$('hud').hidden=false;last={};try{hud()}catch(e){}last={};vis();saet();tegn()}
 function luk(){vaelg(null);persist();const t=G.mode==='title';if(t)$('hud').hidden=true;menu('opt',1)}
 /* kaldes af show og closeAll, så siden altid rydder op efter sig */
 function vis(){const n=!$('styring').hidden;if(aaben&&!n){vaelg(null);greb=null;if(pindId!==null){pindId=null;joySlip()}persist()}aaben=n;document.body.classList.toggle('styrer',n)}
 document.addEventListener('click',e=>{const b=e.target.closest('#styring button');if(!b)return;const k=b.dataset.styr;SFX.ui();
   if(k==='luk')return luk();if(k==='fold')return b.closest('.stp').classList.toggle('lille');
   if(k==='nulstil'){DB.opt.styr=ny();valgt=null;saet();persist();return tegn()}
   if(k==='skjul'){o().skjul=skjult()?0:1;persist();return tegn()}
   if(k==='venstre'){if(!proev(q=>{q.venstre=q.venstre?0:1})){DB.opt.styr={...o(),venstre:venstre()?0:1,k:{}};saet();if(!altOk()){o().alle=.5;saet()}}persist();tegn()}});
 document.addEventListener('input',e=>{const i=e.target,k=i.dataset&&i.dataset.styr;if(!k)return;let x=+i.value;if(Math.abs(x-.5)<STYRG.snap)x=.5;
   if(k!=='alle'){o()[k]=x;return persist()}
   // der, hvor den støder på noget, standser den
   const id=valgt,nu=id?((o().k||{})[id]||[])[2]??.5:v('alle'),sat=y=>proev(q=>{if(!id)q.alle=y;else{const m=maal().find(m=>m.id===id);if(!(q.k||{})[id])til(id,m.x,m.y);q.k[id][2]=y}});
   if(sat(x))sig(HJAELP);else{let a=nu,b=x;for(let n=0;n<6;n++){const m=(a+b)/2;if(sat(m))a=m;else b=m}i.value=a;sig('Der er ikke plads til mere. Flyt en knap lidt væk først.')}persist()});
 // knapperne ligger over panelet og tager selv imod fingeren, så en knap, der er trukket ind over det, kan tages igen. Her bliver de kun flyttet, aldrig brugt
 function ned(e){const b=e.target.closest&&e.target.closest('.pad .act');if(!aaben)return;if(b)e.stopPropagation();if(greb||!b&&e.target.id!=='styring')return;const x=gx(e),y=gy(e),q=maal().map(q=>[Math.hypot(q.x-x,q.y-y)-q.r,q]).sort((a,b)=>a[0]-b[0])[0];e.preventDefault();try{$('styring').setPointerCapture(e.pointerId)}catch(_){}
   if(q&&q[0]<8*UI){greb={id:e.pointerId,b:q[1].id,dx:q[1].x-x,dy:q[1].y-y,x,y,ok:JSON.stringify(o())};vaelg(greb.b);SFX.ui();return}
   if(side(x)&&pindId===null){pindId=e.pointerId;joyStart(e);return}vaelg(null);sig(HJAELP)}
 function flyt(e){if(!aaben)return;if(e.pointerId===pindId)return jmove(e);const g=greb;if(!g||e.pointerId!==g.id)return;const x=gx(e),y=gy(e);if(!g.on&&Math.hypot(x-g.x,y-g.y)<6)return;g.on=1;$('styring').firstElementChild.classList.add('vig');
   til(g.b,x+g.dx,y+g.dy);saet();const L=maal(),ok=plads(L.find(q=>q.id===g.b),L);$(g.b).classList.toggle('nej',!ok);if(ok)g.ok=JSON.stringify(o())}
 function op(e){if(e.pointerId===pindId){pindId=null;joySlip();return}const g=greb;if(!g||e.pointerId!==g.id)return;greb=null;$(g.b).classList.remove('nej');$('styring').firstElementChild?.classList.remove('vig');
   // slippes den et sted uden plads, lander den på det sidste sted, hvor der var
   if(g.on){DB.opt.styr=JSON.parse(g.ok);saet();persist()}}
 addEventListener('pointerdown',ned,true);addEventListener('pointermove',flyt);for(const n of['pointerup','pointercancel'])addEventListener(n,op);
 return{saet,vis,aabn,pind,side,tegnPind,bagKnap,venstre,maal,altOk,ny,get aaben(){return aaben}}})();
 const bagKnap=STYR.bagKnap;
