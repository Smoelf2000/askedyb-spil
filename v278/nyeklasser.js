/* Askedyb: Sjælebinderens og Falkejægerens evner. Tal og tekster står i data.js (CLS, GUARD, ULT og POW).
   NYE[id] kaldes, når manaen er betalt. Giver den 1, er evnen klaret her. Ellers gør den almindelige evne også sit. */
const BENC=[.85,1,.88],GIFTC=[.25,1,.3],LUFTC=[.3,.75,1],DOEDC=[.2,.95,.5],BANDC=[.6,1,.3];
const FALKJ={fart:21,kreds:1.7,h:2.35,cd:1.9,mul:.5,rang:.07,syn:6.5};   // falken på egen hånd: fart i dykket, afstand, højde, pause, skade og hvad en rang i evnen giver
const FORB=1.3,MAERK=1.2;                                              // så meget mere skade tager en forbandet og en mærket fjende

/* ---------- Lig ---------- */
const ligOk=c=>!c.kz&&!c.boss&&!c.brugt&&!c.fald&&!c.friend&&c.dead>.1&&c.dead<12&&c.T;
const ligVed=(o,r,n)=>G.corpses.filter(c=>ligOk(c)&&dist(c,o)<r).sort((a,b)=>dist(a,o)-dist(b,o)).slice(0,n);
const brugLig=c=>{c.brugt=1;c.dead=99};
let ligNu=null;   // det brag, der er i gang, så de, der dør af det, kan springe videre
function ligBrag(c,m,k,led=0){brugLig(c);const o={x:c.x,y:c.y},n=ligNu={l:[]};slam(o,k.r,m,{w:2.1},GIFTC,1.1);ligNu=null;burst(o,16,c.T.gore,4,60);
  if(k.dunst)G.zones.push({...o,r:k.r*.85,l:k.dunst,m:k.dunst,own:1,mul:m*.13,tick:.25,c:GIFTC,fire:5,d:5,st:{w:.3,slow:.5}});
  if(k.kaede&&led<k.kaede)n.l.filter(q=>!q.boss&&!q.kz).slice(0,4).forEach((q,i)=>om(.13+i*.07,()=>{if(!q.brugt)ligBrag(q,m*.8,k,led+1)}))}
/* en falden rejser sig i sin egen skikkelse */
const DOEDT=[.15,.85,.45,.55],andLook=c=>c.T.ny||c.T.look||c.look||c.k;
function rejsLig(c,id,l,mul,x={}){const p=G.p,h=c&&c.T.heavy?1.5:1,o=c?{x:c.x,y:c.y,a:p.a}:p;if(c)brugLig(c);
  const q={...faelle(o,id,c?andLook(c):'skel',DOEDT),k:c?c.k:'skel',a:p.a,l,mul:mul*(h>1?1.35:1),hp:S.hp*.7*h,max:S.hp*.7*h,...x};if(c&&/^(archer|cult)$/.test(c.k))q.skyd=1;if(c&&c.sc)q.sc=Math.min(1.4,c.sc);G.allies.push(q);burst(o,14,'#7dffb0',3);ring(o.x,o.y,1.1,DOEDC,0x3aff90,1,.35);return q}
/* højst n af samme slags. Den ældste må gå først */
const pladsTil=(id,n)=>{const L=G.allies.filter(a=>a.id===id&&a.l>0);while(L.length>=n&&L.length)L.shift().l=0};

/* ---------- Pile, fælder og falken ---------- */
/* en pil, der falder fra himlen */
const pilNed=(x,y,r,m,st,brand)=>G.zones.push({x,y,r,l:.3,m:.3,own:1,tavs:1,pilfald:brand?2:1,mul:m,st,d:5,a:.4,c:brand?ILDC:LUFTC,sd:R()*9});
/* flyver videre til den nærmeste, der ikke er ramt */
function pilVidere(s,f){let b=null,bd=5;for(const q of omkring(f,bd))if(!s.hit.has(q)&&los(f,q)){const d=dist(q,f);if(d<bd){bd=d;b=q}}if(!b)return false;const d=dist(b,s)||1,v=Math.hypot(s.vx,s.vy);s.vx=(b.x-s.x)/d*v;s.vy=(b.y-s.y)/d*v;s.l=Math.max(s.l,.4);s.pierce=1;return true}
const faelder=()=>G.zones.filter(z=>z.fk&&z.l>0);
function laegFaelde(o,k,m,x={}){const mx=(k.miner?6:3)*(S.pw.has('faeldeflok')?2:1),L=faelder();while(L.length>=mx)L.shift().l=0;
  const z={x:o.x,y:o.y,r:.62,l:k.dur,m:k.dur,own:1,tavs:1,fk:k,mul:m,klar:G.t+.25,d:5,a:.55,c:k.frost?ISC:LUFTC,...x};if(at(z.x,z.y)!==1){z.x=G.p.x;z.y=G.p.y}G.zones.push(z);return z}
function klap(z){const k=z.fk;z.l=0;z.fk=null;slam(z,k.r,z.mul,k.frost?{stun:k.frost,slow:3,w:1.6}:{stun:k.stun,w:2.6},k.frost?ISC:LUFTC,1.1)}
const falkFg=()=>1+(S.fg||0)/100;
function dyk(f,e,o){f.st='dyk';f.e=e;f.o=o;f.t=0;f.sid=0;f.ramt=[]}
/* falken dykker for en evne eller en parade. Er der ingen falk endnu, slår den bare ned */
function falkSlag(e,o){const F=(G.falke||[]).filter(f=>!f.aand);if(!F.length)return ramFalk({x:e.x,y:e.y,o,e,ramt:[]});F.forEach(f=>dyk(f,e,{...o}))}
function ramFalk(f){const o=f.o,e=f.e;f.ramt.push(e);if(o.r){slam(e,o.r,o.mul,{w:2.3},LUFTC,.9);SFX.spin()}else if(e.hp>0)hitFoe(e,o.mul,Math.cos(f.a||0)*.3,Math.sin(f.a||0)*.3,{ally:1,w:.5});if(o.maerk&&e.hp>0)e.maerk=o.maerk;
  if(--o.n>0){const q=omkring(e,6).filter(q=>!f.ramt.includes(q)).sort((a,b)=>dist(a,e)-dist(b,e))[0];if(q&&f.st){f.e=q;f.t=0;return}}if(f.st){f.st='op';f.t=.38;f.cd=FALKJ.cd*(f.aand?.7:1)}}
function falkTid(p,dt){
  if(H.cls!=='falk'){if(G.falke&&G.falke.length)G.falke=[];return}
  let F=G.falke||(G.falke=[]);if(!F.some(f=>f.tid===undefined))F.unshift({x:p.x,y:p.y,h:1.62,a:p.a,va:0,st:'kreds',cd:1.2,t:0,slag:0,sid:1});
  G.falke=F=F.filter(f=>f.tid===undefined||(f.tid-=dt)>0||f.st==='dyk');const uro=G.foes.some(e=>e.hp>0&&e.awake&&!e.friend&&dist(e,p)<11);p.ro=p.mv>0||uro||p.atk>0?0:(p.ro||0)+dt;
  F.forEach((f,i)=>{const x0=f.x,y0=f.y;
    if(f.st==='dyk'){const e=f.e,d=dist(e,f)||.01,v=FALKJ.fart*dt;f.t+=dt;if(d<v+.35||f.t>.8){f.x=e.x;f.y=e.y;f.h=.95;ramFalk(f)}else{f.x+=(e.x-f.x)/d*v;f.y+=(e.y-f.y)/d*v;f.h+=(.95-f.h)*(1-Math.exp(-dt*9));f.a=Math.atan2(e.y-f.y,e.x-f.x)}f.slag=.15;return}
    if(f.runde>0){f.runde-=dt;f.va+=dt*5.4;f.x=p.x+Math.cos(f.va)*2;f.y=p.y+Math.sin(f.va)*2;f.h+=(1.05-f.h)*(1-Math.exp(-dt*8));f.a=f.va+Math.PI/2;f.slag=.35;f.sid=0;crush(f.x,f.y,.5);if((f.t-=dt)<=0){f.t=.28;for(const e of omkring(p,2.75))hitFoe(e,f.rm,0,0,{w:.55})}return}
    if(f.st==='op'){f.x+=Math.cos(f.a)*7*dt;f.y+=Math.sin(f.a)*7*dt;f.h+=(FALKJ.h-f.h)*(1-Math.exp(-dt*6));f.slag=1;if((f.t-=dt)<=0)f.st='kreds';return}
    f.cd-=dt;const hvil=!f.aand&&i===0&&!p.dead&&(G.safe?p.mv===0:p.ro>2.5),hs=1.62-(p.hvilS||0)*.84;   // skulderen, også når hun sidder (hvil.js)
    if(hvil){const a=p.a-Math.PI/2,tx=p.x+Math.cos(a)*.21,ty=p.y+Math.sin(a)*.21,d=Math.hypot(tx-f.x,ty-f.y);if(f.sid||d<.12&&Math.abs(f.h-hs)<.12){f.sid=1;f.x=tx;f.y=ty;f.h=hs;f.a=p.a;f.slag=0;return}const k=1-Math.exp(-dt*6);f.x+=(tx-f.x)*k;f.y+=(ty-f.y)*k;f.h+=(hs-f.h)*k;f.slag=1}
    else{f.sid=0;f.va+=dt*1.5;const v=f.va+i*2.2,k=1-Math.exp(-dt*4.2);f.x+=(p.x+Math.cos(v)*FALKJ.kreds-f.x)*k;f.y+=(p.y+Math.sin(v)*FALKJ.kreds-f.y)*k;f.h+=(FALKJ.h+Math.sin(G.t*2+i)*.15-f.h)*k;f.slag=.7;
      if(f.cd<=0&&!p.dead&&!G.safe){let e=null,b=FALKJ.syn;for(const q of omkring(p,FALKJ.syn))if(q.awake&&!(q.usyn>0)&&los(p,q)){const d=dist(q,f)-(q.maerk>0?2:0);if(d<b){b=d;e=q}}if(e)dyk(f,e,{mul:FALKJ.mul*(1+FALKJ.rang*rank('falk')),n:f.aand?1:S.pw.has('trefang')?2:1})}}
    if(Math.hypot(f.x-x0,f.y-y0)>.01)f.a=Math.atan2(f.y-y0,f.x-x0)})}

/* ---------- Evnerne ---------- */
const hoestet=(k,n)=>{if(!n)return;heal(S.hp*k.hoest*Math.min(5,n));if(S.pw.has('blodrus'))addBuff('Blodrus',6,{ed:5*Math.min(8,n)},'drop')};
const NYE={
  spyd(p,k,m,e,st,c,lc,man){if(!man)aim(e);p.cast=.25;SFX.bolt();
    fan(p,p.a,k.cnt+(S.pw.has('extra')?1:0),k,m,{ben:1,cc:c,lc,st:{w:1.1},l:.85,ved(f,s){
      if(S.pw.has('spydben')&&f.hp<=0&&!f.boss&&!f.kz)om(.06,()=>{if(!f.brugt)ligBrag(f,m*.6,{r:1.9})});
      if(k.splint&&(s.sp=(s.sp||0)+1)<6){const a=Math.atan2(s.vy,s.vx);for(let i=0;i<k.splint;i++)shoot(f,a+(i-(k.splint-1)/2)*.75,13,0,{mine:1,mul:m*.36,pierce:1,l:.32,s:.55,ben:1,cc:c,lc,st:{w:.4},hit:new Set([f])})}}});return 1},
  ribben(p,k,m,e,st,c){p.cast=.3;SFX.crack();
    if(k.krans){for(const z of G.zones)if(z.krans)z.l=0;G.zones.push({x:p.x,y:p.y,r:2.35,l:k.krans,m:k.krans,own:1,tavs:1,krans:1,benz:1,follow:1,va:0,mul:m,hit2:new Map(),d:5,a:.35,c});return 1}
    const t=e||{x:p.x+Math.cos(p.a)*2.5,y:p.y+Math.sin(p.a)*2.5},z={x:t.x,y:t.y,r:k.r,l:k.dur,m:k.dur,own:1,mul:m,tick:.05,ribben:1,benz:1,holder:1,d:5,a:.7,c,st:{w:.4}};G.zones.push(z);shake=Math.max(shake,5);
    if(k.klem){om(k.dur-.45,()=>suck(z,k.r+.8,10));om(k.dur-.04,()=>slam(z,k.r+.3,m*k.klem,{w:3.2},BENC,1.7))}return 1},
  draen(p,k,m,e,st,c,lc,man){if(!man)aim(e);
    if(k.kast){p.cast=.3;let n=0;shoot(p,p.a,16,0,{mine:1,mul:m,pierce:99,l:1.8,vend:k.kast/16,s:1.6,le:1,cc:c,lc,st:{w:1.2},ved(){if(++n<7)hoestet(k,1)}});SFX.spin();return 1}
    p.atk=p.cdm=.44;p.ch=2;p.n++;p.big=1;p.swing=1;p.hitDone=1;if(k.rund){p.hvir=.3;ring(p.x,p.y,k.r,c,lc,6,.35)}SFX.spin();crush(p.x,p.y,k.r,p.a,k.arc);let n=0;
    for(const q of omkring(p,k.r)){let d=Math.abs(Math.atan2(q.y-p.y,q.x-p.x)-p.a);if(d>Math.PI)d=TAU-d;if((d<k.arc||dist(q,p)<.8)&&los(p,q)){n++;hitFoe(q,m,Math.cos(p.a)*.5,Math.sin(p.a)*.5,{w:1.7});if(n<6)G.fx.push({bolt:1,x:q.x,y:q.y,x2:p.x,y2:p.y,l:.2,sd:n,c3:[1,.15,.22],lc:0xff3048})}}hoestet(k,n);return 1},
  forband(p,k,m,e,st,c,lc,man,r){const t=e||{x:p.x+Math.cos(p.a)*3,y:p.y+Math.sin(p.a)*3},l=k.dur*(1+.08*(r-1));p.cast=.35;SFX.zap();ring(t.x,t.y,k.r,BANDC,0x9aff50,6,.6);G.zones.push({x:t.x,y:t.y,r:k.r,l:.7,m:.7,own:1,tavs:1,d:5,c:BANDC});
    for(const f of omkring(t,k.r)){hitFoe(f,m,0,0,{w:.4});f.forb=l;f.forbK=k}return 1},
  haand(p,k,m,e,st,c){const t=e&&k.at?e:p;p.cast=.35;SFX.crack();shake=Math.max(shake,6);G.zones.push({x:t.x,y:t.y,r:k.r,l:k.dur,m:k.dur,own:1,mul:m,tick:.05,haender:1,holder:1,suger:k.suger,follow:k.follow,d:5,a:.5,c:DOEDC,st:{slow:k.slow,w:.4}});return 1},
  haer(p,k,m,e,st,c,lc,man,r){p.cast=.35;SFX.bolt();const hf=S.pw.has('haerfoerer'),mm=m*(hf?1.25:1);
    if(k.golem){const L=ligVed(p,9,6),n=L.length;for(const a of G.allies)if(a.id==='haer')a.l=0;for(const q of L){G.fx.push({bolt:1,x:q.x,y:q.y,x2:p.x,y2:p.y,l:.35,sd:n,c3:DOEDC,lc:0x3aff90});brugLig(q)}
      const v=p.a,o={x:p.x+Math.cos(v)*.9,y:p.y+Math.sin(v)*.9},h=S.hp*(2+.35*n);const g=rejsLig(null,'haer',k.dur*1.5,mm*(1+.12*n),{stort:1,sc:k.golem*(1+n*.04),hp:h,max:h,lokker:1});if(open(o.x,o.y)){g.x=o.x;g.y=o.y}shake=Math.max(shake,8);return 1}
    const mx=k.max+Math.floor((r-1)/2)+(hf?2:0),L=ligVed(p,9,k.num);while(L.length<k.num)L.push(null);for(const q of L){pladsTil('haer',mx);rejsLig(q,'haer',k.dur,mm,k.ofre?{brag:mm*k.ofre}:{})}return 1},
  lig(p,k,m,e){p.cast=.22;const o=e||{x:p.x+Math.cos(p.a)*3,y:p.y+Math.sin(p.a)*3},n=S.pw.has('ligkor')?3:1;
    // det lig, der rammer flest, inden for rækkevidde af målet
    let L=ligVed(o,k.r+(e&&e.pt?1.2:1.6),9);if(!L.length&&!(e&&e.pt))L=ligVed(p,7,9).filter(q=>omkring(q,k.r).length);
    if(n>1)for(const q of ligVed(p,7,9))if(!L.includes(q)&&omkring(q,k.r).length)L.push(q);
    L=L.map(q=>[omkring(q,k.r).length,q]).sort((a,b)=>b[0]-a[0]).slice(0,n).map(q=>q[1]);
    if(L.length)L.forEach((q,i)=>om(.05+i*.12,()=>{if(!q.brugt)ligBrag(q,m,k)}));else if(e&&!e.pt)om(.05,()=>slam(e,1.5,m*.9,{w:1.2},GIFTC,.6));else{p.cds.lig=.3;p.mp=Math.min(S.mp,p.mp+k.cost)}return 1},
  multi(p,k,m,e,st,c,lc,man,r){if(!man)aim(e);p.cast=.25;SFX.swing(1,1);const hop=S.pw.has('pilehop'),n=k.cnt+Math.floor((r-1)/2)+(S.pw.has('extra')?1:0);
    fan(p,p.a,n,k,m,{pil:1,cc:c,lc,st:{w:.7},l:.75,jag:k.soeger,ved:hop&&!k.aoe?(f,s)=>{if(!s.hoppet&&pilVidere(s,f))s.hoppet=1}:null,klynge:hop&&k.aoe?2:0});
    // de søgende pile fordeler sig, så de ikke alle tager den samme
    if(k.soeger){const L=omkring(p,9).filter(q=>los(p,q)).sort((a,b)=>dist(a,p)-dist(b,p));if(L.length)G.shots.slice(-n).forEach((s,i)=>s.maal=L[i%L.length])}return 1},
  gennem(p,k,m,e,st,c,lc,man){if(!man)aim(e);p.cast=.3;SFX.swing(1,1);shake=Math.max(shake,3);let n=0;
    fan(p,p.a,1+(S.pw.has('extra')?1:0),k,m,{pil:2,cc:c,lc,st:{w:2.6},l:.7,ved(f,s){if(S.pw.has('lanse')&&++n<8)s.mul*=1.25;if(k.lynpil){chain(f,k.lynpil,m*.4,LYNC,{w:.5});SFX.zap()}}});return 1},
  regn(p,k,m,e,st,c,lc,man,r){p.cast=.4;SFX.swing(1,1);const t=e?{x:e.x,y:e.y}:{x:p.x+Math.cos(p.a)*3,y:p.y+Math.sin(p.a)*3},s={w:.8,burn:k.burn},n=(k.medfoelg||k.num)+Math.floor((r-1)*1.5);if(S.pw.has('stjernehimmel'))addBuff('Stjernehimmel',4.5,{as:40},'wind');
    for(let i=0;i<n;i++)om(k.delay+i*(k.medfoelg?.118:k.every),()=>{const o=k.medfoelg?p:t,ar=k.medfoelg?4:k.area,L=i%2?[]:omkring(o,ar+.6),f=L.length?pick(L):null,a=R()*TAU,q=Math.sqrt(R())*ar;pilNed(f?f.x:o.x+Math.cos(a)*q,f?f.y:o.y+Math.sin(a)*q,k.r,m,s,k.brand)});return 1},
  faelde(p,k,m,e,st,c,lc,man){p.cast=.2;SFX.item();const t=e&&dist(e,p)<6.3?e:{x:p.x+Math.cos(p.a)*1.6,y:p.y+Math.sin(p.a)*1.6},n=(k.miner||1)*(S.pw.has('faeldeflok')?k.miner?2:3:1);
    for(let i=0;i<n;i++){const a=i*TAU/Math.max(1,n-1)+p.a+1.2,q=i?1.4:0;laegFaelde({x:t.x+Math.cos(a)*q,y:t.y+Math.sin(a)*q},k,m,k.miner?{l:k.dur+i*.12}:{})}return 1},
  spring(p,k,m,e,st,c,lc,man,r){const f=sigteMaal(8);if(f)aim(f);const n=k.cnt+Math.floor((r-1)/2);
    if(k.lagt){const q=SK('faelde');laegFaelde(p,q.miner?{...q,miner:0,dur:12,r:1.9}:q,q.mul*(1+.16*Math.max(0,rank('faelde')-1)))}
    fan(p,p.a,n,k,m,{pil:1,cc:c,lc,st:{w:1},l:.6});if(S.pw.has('luftpile'))for(const q of omkring(p,7).slice(0,8))shoot(p,Math.atan2(q.y-p.y,q.x-p.x),19,0,{mine:1,mul:m*.8,pierce:0,l:.5,s:.8,pil:1,cc:c,lc,st:{w:.6}});
    p.atk=0;p.hitDone=1;p.dash=.2;p.dashV=19;p.da=f||p.mdir==null?p.a+Math.PI:p.mdir;p.hopB=1;p.charge=null;SFX.dash();burst(p,8,C.col,2);
    if(k.gange){p.sprN=(p.sprT>G.t&&p.sprN||0)+1;p.sprT=G.t+2.4;p.sprCd=p.cds.spring;if(p.sprN<k.gange)p.cds.spring=.28;else{p.sprN=0;addBuff('Dobbeltspring',4,{as:20},'wind')}}return 1},
  falk(p,k,m,e){p.cast=.2;const q=m*falkFg(),F=G.falke||[];
    if(k.runde){const f=F.find(f=>f.tid===undefined);if(f){f.runde=k.runde;f.rm=q;f.st='kreds';f.t=0}SFX.spin();return 1}
    if(k.to){for(const f of F)if(f.to)f.tid=0;F.push({x:p.x,y:p.y,h:2.6,a:p.a,va:R()*6,st:'kreds',cd:.6,t:0,slag:1,tid:k.to,to:1})}
    if(e)falkSlag(e,{mul:q,r:k.r,maerk:k.dur,n:S.pw.has('trefang')?3:1});else{p.cds.falk=.3;p.mp=Math.min(S.mp,p.mp+k.cost)}SFX.spin();return 1},
  jagt(p,k){if(k.roeg)for(const f of omkring(p,9))if(!f.boss){f.stun=Math.max(f.stun,k.roeg);f.wind=0;f.tele=0}
    if(k.roeg)burst(p,26,['#4a5a70','#8fe0ff'],3);if(k.flok){G.falke=(G.falke||[]).filter(f=>!f.aand);for(let i=0;i<k.flok;i++)G.falke.push({x:p.x,y:p.y,h:2.6,a:p.a,va:i*2.1,st:'kreds',cd:.3+i*.3,t:0,slag:1,tid:k.dur,aand:1})}return 0}};
const saerG=saer;saer=(p,k,...x)=>NYE[k.id]?NYE[k.id](p,k,...x):saerG(p,k,...x);

/* ---------- Ultimative evner ---------- */
const ULTF={
  march(p,u){p.ulT=.4;p.cast=.6;ring(p.x,p.y,u.r,DOEDC,0x3aff90,6,.7);wave(p,3.2,1.6,{w:3,stun:.8});for(let i=0;i<u.num;i++)om(.08+i*.05,()=>{const a=i*TAU/u.num,o={x:p.x+Math.cos(a)*1.9,y:p.y+Math.sin(a)*1.9},q=rejsLig(null,'march',u.dur+i*.12,u.mul,{brag:u.brag,skyd:i%3===2?1:0,look:i%3===2?'archer':'skel'});if(open(o.x,o.y)){q.x=o.x;q.y=o.y}})},
  pile(p,u){p.ulT=.3;p.cast=.3;for(let i=0;i<u.num;i++)om(.12+i*u.every,()=>{if(i%6===0)SFX.swing(1,1);for(let j=0;j<2;j++)shoot(p,i*.85+j*Math.PI,18,0,{mine:1,mul:u.mul,pierce:1,l:1.1,s:1,pil:1,jag:11,cc:C.fxc,lc:C.lc,st:{w:.9}})})}};

/* ---------- Det, der sker af sig selv ---------- */
const hitN=hitFoe;hitFoe=(e,mul,fx,fy,o={})=>{if(e.forb>0)mul*=FORB;if(e.maerk>0)mul*=MAERK;if(o.ally&&S.fg)mul*=falkFg();const d=hitN(e,mul,fx,fy,o);
  if(d&&e.forb>0&&e.forbK.tyv&&!o.ally&&!o.dot&&every('tyv',.12))heal(S.hp*e.forbK.tyv);return d};
const hurtN=hurt;hurt=(d,...x)=>hurtN(S.pw.has('benrust')&&G.zones.some(z=>z.benz)?d*.65:d,...x);
kampHook((t,d)=>{const p=G.p;if(!p||!H)return;
  if(t==='enter')G.falke=[];
  if(t==='tick'){falkTid(p,d);if(p.hvir>0)p.hvir-=d;if(!(p.dash>0))p.hopB=0;if(G.mode!=='play')return;
    if(p.sprN&&G.t>p.sprT){p.sprN=0;p.cds.spring=Math.max(p.cds.spring||0,(p.sprCd||0)*.7)}
    for(const e of G.foes){if(e.forb>0)e.forb-=d;if(e.maerk>0)e.maerk-=d}
    for(const s of G.shots)if(s.jag&&s.mine){const fri=e=>e.hp>0&&!(s.hit&&s.hit.has(e));let b=s.maal&&fri(s.maal)?s.maal:null,bd=b?0:7;if(!b)for(const e of G.foes)if(fri(e)&&e.born<=0&&!e.friend){const q=dist(e,s);if(q<bd){bd=q;b=e}}if(b){const v=Math.hypot(s.vx,s.vy),a=Math.atan2(s.vy,s.vx),w=Math.atan2(b.y-s.y,b.x-s.x)-a,c=a+clamp(Math.atan2(Math.sin(w),Math.cos(w)),-s.jag*d,s.jag*d);s.vx=Math.cos(c)*v;s.vy=Math.sin(c)*v}}
    for(const z of G.zones){
      if(z.pilfald&&z.l<=d*1.01&&!z.x2){z.x2=1;crush(z.x,z.y,z.r);for(const e of omkring(z,z.r))hitFoe(e,z.mul,0,0,z.st);ring(z.x,z.y,z.r*.7,z.c,hexOf(z.c),1,.2);if(z.pilfald>1&&every('brand',.12))G.zones.push({x:z.x,y:z.y,r:1.05,l:2.6,m:2.6,own:1,mul:z.mul*.14,tick:.3,c:ILDC,fire:3,d:5,a:.5,st:{w:.3}})}
      else if(z.fk&&z.klar<G.t){if(omkring(z,.75).length||z.fk.miner&&z.l<=d*1.01)klap(z)}
      else if(z.krans){z.va+=d*3.4;for(const e of omkring(z,z.r+.35))if(dist(e,z)>z.r-1.1&&!((z.hit2.get(e)||0)>G.t)){z.hit2.set(e,G.t+.38);const q=dist(e,z)+.1;hitFoe(e,z.mul,(e.x-z.x)/q*.25,(e.y-z.y)/q*.25,{w:.7})}if(every('krans',.12))crush(z.x+Math.cos(z.va)*z.r,z.y+Math.sin(z.va)*z.r,.5)}
      if(z.holder&&(z.ht=(z.ht||0)-d)<=0){z.ht=.2;for(const e of omkring(z,z.r))if(!e.boss){if(e.el||e.T.heavy)e.slow=Math.max(e.slow,.5);else e.stun=Math.max(e.stun,.3);e.kx*=.3;e.ky*=.3}if(z.suger)suck(z,z.r+1,z.suger)}}
    if(H.cls==='falk'&&S.pw.has('vindjaeger')&&p.ch===2&&p.atk>0&&p.hitDone&&p.vjn!==p.n){p.vjn=p.n;const e=target(9),f=(G.falke||[]).find(f=>f.tid===undefined&&f.st==='kreds'&&!(f.runde>0));if(e&&f)dyk(f,e,{mul:.9*falkFg(),r:1.2,n:1})}}
  if(t==='parry'){if(H.cls==='binder'){const n=GUARD.binder.splint;for(let i=0;i<n;i++)shoot(p,p.a+i*TAU/n,14,0,{mine:1,mul:d?1.6:1,pierce:2,l:.45,s:.7,ben:1,cc:C.fxc,lc:C.lc,st:{w:.8}})}
    if(H.cls==='falk'){const e=target(6);if(e)falkSlag(e,{mul:GUARD.falk.hug*(d?2:1)*falkFg(),r:1.3,n:1})}}
  if(t==='kill'&&d&&!d.kz){if(ligNu)ligNu.l.push(d);
    if(d.forb>0&&d.forbK){const k=d.forbK;if(k.smit){ring(d.x,d.y,k.smit,BANDC,0x9aff50,1,.4);for(const e of omkring(d,k.smit))if(!(e.forb>1)){e.forb=k.dur*.75;e.forbK=k}}
      if(S.pw.has('evigband')&&!d.boss)om(.35,()=>{if(ligOk(d)){pladsTil('band',4);rejsLig(d,'band',10,.55)}})}
    if(S.pw.has('gravkor')&&!d.boss&&(p.gkN=(p.gkN||0)+1)%8===0)om(.4,()=>{if(ligOk(d)){pladsTil('kor',3);rejsLig(d,'kor',16,.6)}})}});
