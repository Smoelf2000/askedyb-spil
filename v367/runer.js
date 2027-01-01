/* Askedyb: runer, sætkræfter, de almene legendariske kræfter og det arbejde, Brok kan gøre i smedjen. Tallene står i data.js (RUNER, RUNEORD, SMEDJE). */

/* ---------- Kræfter, der gælder alle klasser ---------- */
const kraftT={skyts:0,ro:0,ny:0,faa:0,faaT:-9,evne:0};
const faa=()=>{if(G.t-kraftT.faaT>.25||G.t<kraftT.faaT){kraftT.faaT=G.t;let n=0;for(const e of G.foes)if(e.hp>0&&!e.friend&&e.born<=0&&dist(e,G.p)<8)n++;kraftT.faa=[0,.4,.3,.2,.1][n]||0}return kraftT.faa};
const hitR=hitFoe;hitFoe=(e,mul,fx,fy,o={})=>{const w=S.pw;
  if(w.has('blodpagt')&&!o.ally)mul*=1.2;if(w.has('jagt')&&(e.el||e.boss))mul*=1.3;if(w.has('sidstemand')&&!o.ally)mul*=1+faa();
  return hitR(e,mul,fx,fy,o)};
const hurtR=hurt;hurt=(d,from,src)=>{if(kraftT.skyts&&S.pw.has('skytsaand')&&src!=='gulv'){kraftT.skyts=0;kraftT.ro=-1.5;const p=G.p;say(p,'Skærmet','#9ad0ff',19,2.4);ring(p.x,p.y,1.6,[.5,.8,1],0x9ad0ff,6,.4);SFX.guard&&SFX.guard();return}return hurtR(d,from,src)};
const skillR=useSkill;useSkill=(id,sigt)=>{const p=G.p,k=id&&SK(id);if(!k||!k.use||G.free)return skillR(id,sigt);
  const blod=S.pw.has('blodpagt'),femte=S.pw.has('doetre')&&(p.femte||0)>=4;if(!blod&&!femte)
    {const c0=p.cds[id]||0,ok=skillR(id,sigt);if(S.pw.has('doetre')&&(p.cds[id]||0)>c0)p.femte=(p.femte||0)+1;return ok}
  const mp=p.mp,c0=p.cds[id]||0;p.mp=1e6;if(femte)p.stor=2;const ok=skillR(id,sigt);p.stor=0;p.mp=mp;
  if((p.cds[id]||0)>c0){if(femte){p.femte=0;say(p,'Gratis','#ffb24a',17,2.4)}else{p.hp=Math.max(1,p.hp-S.hp*.035);p.femte=(p.femte||0)+1}}return ok};
kampHook((t,d)=>{const p=G.p;if(!p||!H||!S||G.safe)return;const w=S.pw;
  if(t==='tick'&&G.mode==='play'&&!p.dead){
    if(w.has('skytsaand')&&!kraftT.skyts){if(p.mv>.05||p.dash>0)kraftT.ro=Math.min(0,kraftT.ro);else if((kraftT.ro+=d)>1){kraftT.skyts=1;ring(p.x,p.y,1.4,[.5,.8,1],0x9ad0ff,6,.5)}}
    if(w.has('lygte')&&(kraftT.ny-=d)<=0){kraftT.ny=.5;for(const e of omkring(p,2.7)){hitFoe(e,.16,0,0,{ally:1,dot:1});e.burn=Math.max(e.burn,1);e.burnD=Math.max(e.burnD||0,S.dmg*.1)}}}
  if(t==='comboHit'&&w.has('genlyd')&&d%10===0)om(.01,()=>{ring(p.x,p.y,2.9,[.8,.7,1],0xc79bff,6,.4);for(const e of omkring(p,2.9))hitFoe(e,1.2,0,0,{ally:1,w:2})});
  if(t==='smash'&&w.has('gravroever')&&d&&every('gravr',.05))om(.02,()=>{ring(d.x,d.y,1.9,[1,.5,.2],0xff8a3a,1,.35);SFX.boom();for(const e of omkring(d,1.9))hitFoe(e,1.3,0,0,{ally:1,burn:.2,w:1.6})});
  if(t==='kill'&&w.has('vaegter')&&p.hp<S.hp*.5)heal(S.hp*.04);
  if(t==='parry'){if(w.has('tidslomme'))for(const e of omkring(p,8))if(!e.boss)e.stun=Math.max(e.stun,1.1);
    if(w.has('portvagt')){const e=target(5);if(e)G.rain.push({t:0,x:e.x,y:e.y,r:1.7,m:2.2,delay:.2,c:LYS,lc:hexOf(LYS),st:{stun:.8,w:2.4}})}}
  if(t==='dash'&&w.has('natdans'))for(const e of omkring(p,8).sort((a,b)=>dist(a,p)-dist(b,p)).slice(0,3))shoot(p,Math.atan2(e.y-p.y,e.x-p.x),14,0,{mine:1,mul:.9,pierce:1,l:.7,s:.7,cc:C.fxc,lc:C.lc,st:{w:.6}});
  if((t==='chest'||t==='boss')&&w.has('arvegods'))stoev(4+Math.ceil(H.lvl/4))});
/* ---------- Smedjen ---------- */
function stoev(n){H.stoev=(H.stoev||0)+n;if(G.p&&!G.safe)toast('','+'+n+' jernstøv','#b9c2d0')}
/* det, en solgt ting giver: guld til pungen og støv til smedjen */
function smadr(i){const g=price(i),s=i.k==='gem'?0:SMEDJE.stoev[i.q]*(i.anc?2:1);H.gold+=g;H.stoev=(H.stoev||0)+s;return[g,s]}
const smedR=()=>(H.ch&&H.ch.m8==='brok'?.5:1)*(((H.valg||{}).fanger||[])[0]===2?.85:1)*(1-.1*bygT('smedje')),gc=n=>Math.round(n*smedR()*H.lvl);
const upC=i=>{const v=i.up||0,o=v>=SMEDJE.max,u=o?SMEDJE.max-1:v;return Math.round((o?SMEDJE.op2.guld:1)*smedR()*(30+i.lv*18)*Math.pow(1.75,Math.min(u,6))*Math.pow(1.35,Math.max(0,u-6))*(1+i.q*.35))},upS=i=>(i.up||0)>=SMEDJE.max?SMEDJE.op2.stoev*((i.up||0)-SMEDJE.max+1):0,soC=i=>150+i.lv*60;
const upMax=()=>(H.lvl>=SMEDJE.op2.lv?SMEDJE.max2:SMEDJE.max)+(bygT('smedje')>2?1:0);
const PRIS={flyt:(fra,til)=>{const F=SMEDJE.flyt;let g=0;for(let n=til.up||0;n<(fra.up||0);n++)g+=upC({...til,up:n});return[Math.max(F.mindst,Math.round(g*F.del*(1+Math.max(0,til.lv-fra.lv-F.gab)*F.pr)/10)*10),0]},ny:()=>[gc(SMEDJE.ny.guld),SMEDJE.ny.stoev],del:()=>[gc(SMEDJE.del.guld),SMEDJE.del.stoev],udtraek:()=>[gc(SMEDJE.udtraek.guld),0],indgraver:()=>[gc(SMEDJE.indgraver.guld),SMEDJE.indgraver.stoev],rune:()=>[gc(SMEDJE.rune.guld),0],tom:()=>[gc(SMEDJE.tom.guld),0],op:i=>H.byG?[0,0]:[upC(i),upS(i)],hul:i=>[soC(i),0]};
const raad=(p,g=0)=>H.gold>=p[0]&&(H.stoev||0)>=p[1],betal=p=>{H.gold-=p[0];H.stoev=(H.stoev||0)-p[1]};
/* hver handling giver tingen eller navnet tilbage, og null, hvis det ikke kan lade sig gøre */
const stenUd=L=>{for(const g of L||[])if(g)H.bag.push(isRune(g)?{k:'gem',ic:'tomb',g:g.g,t:0,q:2,lv:1}:{k:'gem',ic:'gem',g:g.g,t:g.t,q:1,lv:H.lvl})};
const SMED={
  op(i){const p=PRIS.op(i);if(!i||(i.up||0)>=upMax()||!raad(p))return null;betal(p);H.byG=0;i.up=(i.up||0)+1;ev('forge');return i},
  /* de to ting bytter plusser: den nye får dem alle, og den gamle beholder dem, den nye havde. fu gør den gamle til noget, man kan sælge */
  flyt(fra,til){if(!fra||!til||fra===til||fra.k!==til.k||!egen(til)||plusLaast(fra)||(fra.up||0)<=(til.up||0))return null;const p=PRIS.flyt(fra,til),v=til.up||0;if(!raad(p))return null;betal(p);til.up=fra.up;fra.up=fra.fu=v;buildArv(fra,til);return til},
  hul(i){const p=PRIS.hul(i);if(!'wah'.includes(i.k)||(i.so||[]).length>1||!raad(p))return null;betal(p);(i.so=i.so||[]).push(null);return i},
  /* tager stenene ud igen, så de kan bruges et andet sted */
  tom(i){const p=PRIS.tom(),L=(i.so||[]).filter(Boolean);if(!L.length||!raad(p))return null;betal(p);stenUd(L);i.so=i.so.map(()=>null);return i},
  /* en legendarisk ting ofres, og dens kraft skrives i bogen for altid */
  udtraek(n){const i=H.bag[n],p=PRIS.udtraek();if(!i||erLaast(i)||!i.pw||(H.kraft||[]).includes(i.pw)||!raad(p))return null;betal(p);(H.kraft=H.kraft||[]).push(i.pw);H.stoev+=SMEDJE.stoev[i.q]/2;H.bag.splice(n,1);stenUd(i.so);return i.pw},
  /* en kraft fra bogen sættes i en sjælden ting eller bedre. Har tingen selv en kraft, beholder den også den */
  indgraver(i,pw){const p=PRIS.indgraver();if(!i||i.q<2||!(H.kraft||[]).includes(pw)||!powOk(pw)||i.pw===pw||i.pw2===pw||!raad(p))return null;betal(p);i.pw2=pw;return i},
  ny(k){const p=PRIS.ny();if(!raad(p)||iTasken()>=BAL.bag)return null;betal(p);const x=R(),i=makeItem(H.lvl+1,{k,q:x<SMEDJE.ny.uni?4:x<SMEDJE.ny.uni+SMEDJE.ny.saet&&k!=='w'?3:2});if(bygT('smedje')>1)i.up=bygT('smedje')-1;H.bag.push(i);return i},
  del(id){const p=PRIS.del(),z=SETS[id];if(!z||z.cl&&z.cl!==H.cls||z.lv>H.lvl+2||!raad(p)||iTasken()>=BAL.bag)return null;const har=[...H.bag,...Object.values(H.gear)].filter(i=>i&&i.set===id).map(i=>i.k),m=Object.keys(z.p).filter(k=>!har.includes(k));betal(p);const i=makeItem(H.lvl+1,{q:3,set:id,k:pick(m.length?m:Object.keys(z.p))});H.bag.push(i);return i},
  /* tre ens runer smeltes om til én af de sjældnere */
  rune(g){const p=PRIS.rune(),n=H.bag.filter(i=>i.k==='gem'&&i.g===g&&!erLaast(i)).length,w=RUNER[g][6],op=Object.keys(RUNER).filter(k=>RUNER[k][6]<w);if(n<3||!op.length||!raad(p))return null;betal(p);let c=3;H.bag=H.bag.filter(i=>!(c&&i.k==='gem'&&i.g===g&&!erLaast(i)&&c--));const naeste=Math.max(...op.map(k=>RUNER[k][6])),i={k:'gem',ic:'tomb',g:pick(op.filter(k=>RUNER[k][6]===naeste)),t:0,q:2,lv:1};H.bag.push(i);return i},
  /* sætter begge runer til et runeord i på én gang */
  ord(i,o){if(!i||i.k!==o.k||(i.so||[]).length<2||ordI(i)===o||i.so.some(Boolean))return null;const L=o.r.map(g=>H.bag.findIndex(x=>x.k==='gem'&&x.g===g&&!erLaast(x)));if(L.some(x=>x<0))return null;for(const x of L.slice().sort((a,b)=>b-a))H.bag.splice(x,1);i.so=o.r.map(g=>({g,t:0}));return i}};
/* tre ens ædelsten bliver til én på næste trin. Med g og t samles kun tre af dem, ellers alt, der kan, også det, der selv lige er blevet til, de ringeste først.
   Der bliver altid lige så gode sten tilbage til hvert tomt hul i det, man har på: tre gode sten i tre huller er bedre end én, der er lidt bedre. Fra Fejlfri tælles hver farve for sig. Giver {ud, ind}: det, der blev brugt, og det, der kom ud af det. gem=0 regner det kun ud */
function samlSten(g,t,gem=1){const ud=[],ind=[],top=GQ.length-1,hold={},tal=GQ.map(()=>0),huller=Object.values(H.gear).reduce((a,i)=>a+(i&&i.so||[]).filter(x=>!x).length,0);
  for(const i of H.bag)if(i.k==='gem'&&!isRune(i)){tal[i.t||0]++;if(!erLaast(i))(hold[i.g+(i.t||0)]=hold[i.g+(i.t||0)]||[]).push(i)}
  const tre=(q,n)=>{const L=hold[q+n]||[];if(L.length<3)return false;const T=L.splice(0,3),ny={k:'gem',ic:'gem',g:q,t:n+1,q:1,lv:Math.max(...T.map(i=>i.lv||1))};for(const i of T)ind.includes(i)?ind.splice(ind.indexOf(i),1):ud.push(i);ind.push(ny);(hold[q+(n+1)]=hold[q+(n+1)]||[]).push(ny);tal[n]-=3;tal[n+1]++;return true},nok=(q,n)=>(n<2?tal.slice(n).reduce((a,x)=>a+x,0):H.bag.concat(ind).filter(i=>i.g===q&&i.t>=n&&!ud.includes(i)).length)-2>=huller;
  if(g){if(t<top)tre(g,t)}else for(let n=0;n<top;n++)for(const q of Object.keys(GEMS))while(nok(q,n)&&tre(q,n));
  if(!ud.length)return null;if(gem){H.bag=H.bag.filter(i=>!ud.includes(i)).concat(ind);samlet={ud,ind}}return{ud,ind}}
/* det sidste, der blev samlet, så længe vinduet er åbent. Kan fortrydes, hvis stenene stadig ligger i tasken */
let samlet=null;
function samlFortryd(){const s=samlet;if(!s||!s.ind.every(i=>H.bag.includes(i)))return false;H.bag=H.bag.filter(i=>!s.ind.includes(i)).concat(s.ud);samlet=null;return true}
const samlKnap=()=>{const r=samlSten(0,0,0);return r?`<button class="btn saml" data-saml3="alt">Saml alle<small>${r.ud.length} sten bliver til ${r.ind.length}</small></button>`:''},
  samlEn=(g,t)=>`<button class="btn alt" data-saml3="${g},${t}">Smelt 3 ${GQ[t].toLowerCase()} ${GEMS[g][0].toLowerCase()} til 1 ${GQ[t+1].toLowerCase()}</button>`,
  samlLinje=()=>samlet&&samlet.ind.every(i=>H.bag.includes(i))?`<p class="hint smx"><span>${samlet.ud.length} sten er samlet til ${samlet.ind.length}</span><button class="btn alt" data-saml3="fortryd">Fortryd</button></p>`:'';
/* trykket, både hos Brok og i tasken. Giver stenen, man nu skal se på, eller null */
function stenTryk(v){if(v==='fortryd'){if(samlFortryd())SFX.item();return null}const[g,t]=v.split(','),r=v==='alt'?samlSten():samlSten(g,+t);if(!r)return null;const b=r.ind.slice().sort((a,b)=>b.t-a.t)[0];SFX.forge();SFX.rare(b.t>2?3:2);toast('',iname(b),stenC(b));return b}
const harRuner=o=>o.r.map(g=>H.bag.some(x=>x.k==='gem'&&x.g===g&&!erLaast(x)));
/* hvad der kan flyttes plusser imellem på en plads: fra det, man har på, til noget i tasken, eller den anden vej. De to bedste, og kun når helten kan mærke det */
function flytValg(k){const g=H.gear[k];if(!g)return[];const u=g.up||0,L=[];H.bag.forEach((i,n)=>{if(i.k!==g.k||!egen(i))return;const v=i.up||0;if(u===v)return;const nyt=u>v;if(plusLaast(nyt?g:i))return;const c=compare(nyt?{...i,up:u}:{...g,up:v},k);if(c[0]+c[1]>.01)L.push({n,nyt,c,i,p:PRIS.flyt(nyt?g:i,nyt?i:g)})});return L.sort((a,b)=>b.c[0]+b.c[1]-a.c[0]-a.c[1]).slice(0,2)}
