/* Askedyb: Gravridderens og Askeheksens valg på evnerne og deres legendariske kræfter. Tal og tekster står i data.js.
   saer() kaldes af useSkill, når manaen er betalt. Giver den 1, er evnen klaret her. Ellers gør den almindelige evne også sit. */
const LYS=[1,.72,.28],ILDC=[1,.4,.1],ISC=[.2,.6,1],LYNC=[.35,.7,1];
const hexOf=c=>new THREE.Color(...c.map(v=>Math.min(1,v))).getHex();
const omkring=(o,r)=>G.foes.filter(e=>e.hp>0&&!e.friend&&e.born<=0&&dist(e,o)<r+e.T.r);
/* noget, der sker lidt senere og på et bestemt sted */
const om=(t,f)=>G.acts.push({t,f(){if(!G.p.dead)f()}});
/* et slag i jorden i en bestemt farve */
function slam(o,r,m,st,c,x=1){ring(o.x,o.y,r,c,hexOf(c),6,.45);SFX.boom();shake=Math.max(shake,5*x);crush(o.x,o.y,r);for(const e of omkring(o,r)){const d=dist(e,o);hitFoe(e,m,(e.x-o.x)/(d+.1)*.6,(e.y-o.y)/(d+.1)*.6,st)}}
const kugle=(o,z)=>{const q={x:o.x,y:o.y,own:1,tavs:1,d:5,m:z.l,tick:0,...z};G.zones.push(q);return q};

function saer(p,k,m,e,st,c,lc,man,r){
  const a=p.a,dx=Math.cos,dy=Math.sin,sigt=()=>{if(!man)aim(e);return p.a};
  switch(k.id){
  case'bash':
    if(k.skjold){const v=sigt();p.cast=.3;p.swing=1;shoot(p,v,15,0,{mine:1,mul:m,pierce:9,hop:k.skjold,l:.6,s:1.2,cc:c,lc,st,skjold:1});SFX.dash&&SFX.dash();return 1}
    if(k.bane){const v=sigt(),o={x:p.x,y:p.y},hit=new Set();for(let i=1;i<=k.bane;i++)om(i*.06,()=>{const q={x:o.x+dx(v)*(1+i*1.15),y:o.y+dy(v)*(1+i*1.15)};if(at(q.x,q.y)===3)return;ring(q.x,q.y,1.15,c,lc,1,.3);crush(q.x,q.y,1);for(const f of omkring(q,1))if(!hit.has(f)){hit.add(f);hitFoe(f,m*.8,dx(v)*.5,dy(v)*.5,{stun:1,w:1.6})}})}
    if(S.pw.has('treslag'))for(let i=1;i<3;i++)om(i*.16,()=>{const v=p.a,R0=k.r+i*.6;ring(p.x+dx(v)*(1.1+i*.4),p.y+dy(v)*(1.1+i*.4),1.7+i*.4,c,lc,1,.3);SFX.hit(1);for(const f of omkring(p,R0)){let d=Math.abs(Math.atan2(f.y-p.y,f.x-p.x)-v);if(d>Math.PI)d=TAU-d;if(d<k.arc||dist(f,p)<1)hitFoe(f,m*.6,dx(v),dy(v),{stun:.6,w:1.6})}});
    return 0;
  case'charge':p.lobK=k;p.lobM=m;
    if(k.gange){p.lobN=(p.lobT>G.t&&p.lobN||0)+1;p.lobT=G.t+2.5;if(p.lobN>1&&!G.free)p.mp=Math.min(S.mp,p.mp+k.cost);p.lobCd=p.cds.charge;if(p.lobN<k.gange)p.cds.charge=.3;else p.lobN=0}
    return 0;
  case'quake':
    if(S.pw.has('soejleslag'))for(let i=0;i<5;i++)G.rain.push({t:.25+i*.12,x:p.x+rnd(-3,3),y:p.y+rnd(-3,3),r:1.6,m:m*.35,delay:.3,c:LYS,lc:hexOf(LYS),st:{w:1.5},home:1});
    if(k.efter){const o={x:p.x,y:p.y};for(let i=1;i<=k.efter;i++)om(i*.55,()=>slam(o,k.r*(.8+.12*i),m*.32,{stun:.5,w:1.6},c,1.4))}
    if(k.revne){const v=sigt();p.cast=.35;const o={x:p.x,y:p.y};for(let i=0;i<k.revne;i++)om(i*.07,()=>{const w=Math.sin(i*2.1)*.35,q={x:o.x+dx(v)*(1+i*1.2)-dy(v)*w,y:o.y+dy(v)*(1+i*1.2)+dx(v)*w};if(at(q.x,q.y)!==1&&i>1)return;slam(q,1.5,m,{stun:1.1,w:3},c,1.6);G.zones.push({x:q.x,y:q.y,r:1.1,l:3.2,m:3.2,own:1,mul:m*.09,tick:.3,c:ILDC,fire:4,d:5,st:{w:.3}})});return 1}
    return 0;
  case'holy':{
    // viet jord heler kun, mens den første ild varer, og højst én gang pr. cdMin, også når udstyr gør evnen klar igen, gentager den eller holder ilden i live
    const heler=k.vier&&(H.laan||!(p.vierT>G.t));if(heler)p.vierT=G.t+k.cdMin-.5;
    if(k.sole){for(const z of G.zones)if(z.sol)z.l=0;for(let i=0;i<k.sole;i++)kugle(p,{l:k.dur,r:.95,mul:m,sol:1,va:i*TAU/k.sole,c:LYS,kug:.75,hit:new Map()});p.cast=.3;SFX.bolt();return 1}
    G.zones.push({x:p.x,y:p.y,r:k.r,l:k.dur,m:k.dur,own:1,mul:m,tick:0,c,fire:k.flames,d:5,st,follow:k.follow,hellig:1,vier:heler?k.vier:0,vierL:k.dur});p.cast=.3;SFX.bolt();return 1}
  case'cry':
    if(S.pw.has('klarraab'))for(const q in p.cds)if(q!=='cry')p.cds[q]=0;
    if(k.skraek){const L=omkring(p,5.5);ring(p.x,p.y,5.5,c,lc,6,.6);for(const f of L){if(f.boss)continue;f.stun=Math.max(f.stun,k.skraek*(f.T.heavy?.6:1));f.wind=0;f.tele=0}heal(S.hp*.045*Math.min(6,L.length))}
    if(k.riddere){G.allies=G.allies.filter(q=>q.id!=='ridder');for(let i=0;i<k.riddere;i++)G.allies.push({...faelle(p,'ridder','knight',[1,.75,.3,.7]),a:p.a+i,l:k.dur*(1+.08*(r-1)),mul:.75*(1+.16*(r-1)),hp:S.hp,max:S.hp})}
    return 0;
  case'pillar':
    if(k.kors){p.cast=.4;const o={x:p.x,y:p.y};for(let i=0;i<4;i++)for(let j=0;j<k.kors;j++){const v=a+j*TAU/k.kors,q=1.5+i*1.45;G.rain.push({t:i*.15,x:o.x+dx(v)*q,y:o.y+dy(v)*q,r:1.35,m,delay:.3,c,lc,st,vels:1})}SFX.bolt();return 1}
    return 0;
  case'ball':
    if(k.sol){const v=sigt();p.cast=.3;kugle(p,{l:k.sol,r:1.55,mul:m,rul:1,vx:dx(v)*3.3,vy:dy(v)*3.3,c:ILDC,kug:1.25,st:{burn:.3,w:.4}});SFX.bolt();return 1}
    if(S.pw.has('tresol')&&(p.ballN=(p.ballN||0)+1)%3===0){if(!man)aim(e);fan(p,p.a,1,{...k,s:2.6,aoe:k.aoe*1.9},m*2.2,{cc:c,lc,st:{...st,w:3},klynge:k.klynge});p.cast=.25;SFX.bolt();return 1}
    return 0;
  case'meteor':
    if(S.pw.has('stjerneregn')){const t=e||{x:p.x+dx(a)*3,y:p.y+dy(a)*3};for(let i=0;i<4;i++)G.rain.push({t:.25+i*.13,x:t.x+rnd(-2.4,2.4),y:t.y+rnd(-2.4,2.4),r:1.4,m:m*.35,delay:.5,c,lc,st,home:i<2})}
    return 0;
  case'ashes':
    if(S.pw.has('askegave'))p.gratis=G.t+4;
    if(k.medfoelg){p.cast=.4;for(let i=0;i<k.medfoelg;i++)om(i*.17,()=>{const v=R()*TAU,q=1.2+R()*3.2;G.rain.push({t:0,x:p.x+dx(v)*q,y:p.y+dy(v)*q,r:k.r,m,delay:.25,c,lc,st,home:i%2===0})});SFX.bolt();return 1}
    if(k.oeje){const t=e?{x:e.x,y:e.y}:{x:p.x+dx(a)*3,y:p.y+dy(a)*3};for(let i=0;i<9;i++)om(.1+i*.26,()=>suck(t,k.oeje,6))}
    return 0;
  case'ice':
    if(S.pw.has('isblomst'))p.isT=G.t+.6;
    if(k.skaar)for(let i=0;i<k.skaar;i++)shoot(p,a+i*TAU/k.skaar,12,0,{mine:1,mul:m*.5,pierce:3,l:.7,s:.75,cc:ISC,lc:hexOf(ISC),st:{slow:k.slow,w:.6}});
    return 0;
  case'chain':
    if(k.kuglelyn){const v=sigt();p.cast=.3;kugle(p,{l:k.kuglelyn,r:3.4,mul:m,lyn:1,vx:dx(v)*1.9,vy:dy(v)*1.9,c:LYNC,kug:.85,num:3+Math.floor(r/2)});SFX.zap();return 1}
    p.cast=.25;if(e){if(!man)aim(e);const slag=()=>{if(e.hp<=0&&!omkring(p,8).length)return;const t=e.hp>0?e:omkring(p,8)[0];let n=lyn(p,t,k.num+Math.floor(r/2),m,k.vokser||0,st);if(S.pw.has('uvejr'))p.mp=Math.min(S.mp,p.mp+n*1.5)};slag();if(S.pw.has('uvejr'))om(.22,slag)}SFX.zap();return 1;
  case'prison':{
    const z={x:p.x,y:p.y,r:k.r,l:k.dur,m:k.dur,own:1,mul:m,tick:0,c,fire:0,d:5,st,follow:k.follow,isgrav:1};if(k.at&&e){z.x=e.x;z.y=e.y}G.zones.push(z);p.cast=.3;SFX.bolt();
    if(k.fast){for(const f of omkring(z,z.r))if(!f.boss)f.stun=Math.max(f.stun,k.fast);om(k.dur-.05,()=>slam(z,z.r+.6,m*k.sprang,{slow:2,w:3},ISC,2))}return 1}
  case'raise':
    if(k.stor){p.cast=.4;for(const q of G.allies)if(q.id==='raise')q.l=0;G.allies.push({...faelle(p,'raise','skel',k.tint),l:k.dur*1.4,mul:m,sc:k.stor,stort:1,hp:S.hp*2.2,max:S.hp*2.2});burst(p,30,C.col,4);SFX.bolt();return 1}
    return 0}
  return 0}
const faelle=(p,id,look,tint)=>({id,k:'skel',look,tint,x:p.x,y:p.y,a:p.a,T:FOES.skel,seed:R()*9,walk:0,mv:0,wind:0,cd:0,hurt:0,born:0,hp:S.hp*.6,max:S.hp*.6});
/* lyn, der husker, hvor mange det ramte, og kan vokse undervejs */
function lyn(fra,e,n,m,voks,st){let a=fra,q=e,i=0;const set=new Set();while(q&&i<=n){G.fx.push({bolt:1,x:a.x,y:a.y,x2:q.x,y2:q.y,l:.22,sd:R()*99,c3:LYNC,lc:0x4aa8ff});set.add(q);hitFoe(q,(i?.85:1)*m*(1+voks*i),0,0,{chain:1,...st});i++;a=q;let b=null,bd=voks?6:4.2;for(const f of omkring(a,bd))if(!set.has(f)&&los(a,f)){const d=dist(f,a);if(d<bd){bd=d;b=f}}q=b}return set.size}
/* skjoldet springer videre til den nærmeste, der ikke er ramt, og vender hjem til sidst */
function hopVidere(s,e){let b=null,bd=5.5;for(const f of omkring(e,bd))if(!s.hit.has(f)&&los(e,f)){const d=dist(f,e);if(d<bd){bd=d;b=f}}
  if(--s.hop>0&&b){const d=dist(b,s);s.vx=(b.x-s.x)/d*16;s.vy=(b.y-s.y)/d*16;s.l=d/16+.25}else{s.hop=0;s.vend=.001;s.l=1.4}}
/* det brænder videre, hvor en søjle eller en sten er faldet */
function nedslag(z){if(z.straale)G.zones.push({x:z.x,y:z.y,r:z.r*.9,l:z.straale,m:z.straale,own:1,mul:z.mul*.11,tick:.2,c:z.c,fire:9,d:5,st:{w:.3}});
  if(z.vels&&S.pw.has('velsignet')&&omkring(z,z.r).length){heal(S.hp*.03);G.p.mp=Math.min(S.mp,G.p.mp+4)}}
/* kugler, der kredser, ruller eller driver */
function kugler(dt){const p=G.p;for(const z of G.zones){if(!z.kug)continue;
  if(z.sol){z.va+=dt*3.1;z.x=p.x+Math.cos(z.va)*2.2;z.y=p.y+Math.sin(z.va)*2.2;for(const e of omkring(z,z.r))if(!((z.hit.get(e)||0)>G.t)){z.hit.set(e,G.t+.42);hitFoe(e,z.mul,0,0,{burn:.15,w:.6});if(S.pw.has('ligbaal')&&e.hp<=0)baal(e,z.mul)}crush(z.x,z.y,.5)}
  else{if(!step(z,z.vx*dt,z.vy*dt,.2,true)&&z.x===z.gx&&z.y===z.gy)z.l=Math.min(z.l,.05);z.gx=z.x;z.gy=z.y;
    if((z.tick-=dt)<=0){if(z.rul){z.tick=.2;crush(z.x,z.y,1);for(const e of omkring(z,z.r))hitFoe(e,z.mul,z.vx*.04,z.vy*.04,z.st)}
      else if(z.lyn){z.tick=.34;const L=omkring(z,z.r).filter(e=>los(z,e)).sort((a,b)=>dist(a,z)-dist(b,z)).slice(0,z.num);for(const e of L){G.fx.push({bolt:1,x:z.x,y:z.y,x2:e.x,y2:e.y,l:.18,sd:R()*99,c3:LYNC,lc:0x4aa8ff});hitFoe(e,z.mul,0,0,{chain:1,w:.6});if(z.spring)chain(e,z.spring,z.mul*.7,LYNC,{w:.4})}if(L.length){SFX.zap();if(S.pw.has('uvejr'))p.mp=Math.min(S.mp,p.mp+L.length*.6)}}}
    if(z.rul&&z.l<=dt)slam(z,2.3,z.mul*3.2,{burn:.4,w:2.4},ILDC,1.6)}}}
const baal=(e,m)=>{if(every('baal',.12))om(.05,()=>slam(e,2.1,Math.min(2.2,m*2.4),{w:1.4},LYS))};

const hitS=hitFoe;hitFoe=(e,mul,fx,fy,o={})=>{if(S.pw.has('vintergreb')&&!o.dot)for(const z of G.zones)if(z.isgrav&&dist(z,e)<z.r+e.T.r){mul*=1.4;break}return hitS(e,mul,fx,fy,o)};
const blast1=blast;blast=s=>{blast1(s);if(s.klynge)for(let i=0;i<s.klynge;i++)shoot(s,i/s.klynge*TAU+.4,8,0,{mine:1,mul:s.mul*.34,aoe:1.05,l:.34+R()*.1,s:.7,cc:s.cc,lc:s.lc,st:{...s.st,w:.7}})};
kampHook((t,d)=>{const p=G.p;if(!p||!H)return;
  if(t==='tick'&&G.mode==='play'){const k=p.lobK;
    if(k){if(p.dash>0&&p.charge){if(k.flamme&&every('lobf',.045))G.zones.push({x:p.x,y:p.y,r:.95,l:3,m:3,own:1,mul:p.lobM*k.flamme,tick:0,c:ILDC,fire:3,d:5,st:{burn:.2,w:.3}})}
      else if(!(p.dash>0)){p.lobK=null;if(S.pw.has('braglob')&&!p.dead)slam(p,2.8,p.lobM*.8,{stun:.8,w:2.6},C.fxc,1.8)}}
    if(p.lobN&&G.t>p.lobT){p.lobN=0;p.cds.charge=Math.max(p.cds.charge||0,p.lobCd*.7)}
    kugler(d);
    for(const z of G.zones)if(z.vier&&(z.vierL-=d)>0&&dist(z,p)<z.r&&(z.vt2=(z.vt2||0)-d)<=0){z.vt2=.5;heal(S.hp*z.vier)}
    for(const a of G.allies)if(a.id==='raise'&&a.hp<=0&&a.l>0&&S.pw.has('knoglekonge')){slam(a,2.2,a.mul*1.6,{w:1.6},[.2,.9,.5]);if(!a.igen){a.igen=1;a.hp=a.max;burst(a,14,'#7dffb0',2)}}}
  if(t==='kill'&&d){if(S.pw.has('ligbaal')&&G.zones.some(z=>z.hellig&&dist(z,d)<z.r+.5))baal(d,.9);
    if(p.isT>G.t&&every('isbl',.04)){const k=SK('ice');om(.08,()=>slam(d,1.9,mulOf(k)*.5,{slow:2,w:1},ISC))}}});
