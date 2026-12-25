/* Askedyb: udvalgte fjender og deres kræfter. Navne og tal står i MODS og UDV i data.js. De ældste kræfter ligger i fjender.js (udvalgt).
   e.el er 1 for en enlig udvalgt, 2 for en i en flok med samme kraft og 3 for en anfører med navn. */
const udvAntal=l=>{let n=1;for(const[lv,k]of UDV.krefter)if(l>=lv)n=k;return n};
/* lænket giver kun mening i en flok, og en flok skal ikke dele sig */
function udvMods(l,el){const L=Object.keys(MODS).filter(k=>el===2||k!=='laenket').filter(k=>el!==2||k!=='mangfold'&&k!=='opild').sort(()=>R()-.5);return L.slice(0,el===3?Math.min(4,udvAntal(l)+1):el===2?1:udvAntal(l)>1?2:1)}
function udvSlags(lv,tung){const x=R();if(lv>=UDV.anfFra&&x<UDV.anf)return{el:3,n:1,mods:udvMods(lv,3)};
  if(lv>=UDV.flokFra&&x<UDV.anf+UDV.flok)return{el:2,n:tung?2:ri(...UDV.flokAntal),mods:udvMods(lv,2)};return{el:1,n:1}}
const midtFrit=(x,y)=>open(x,y)&&at(x,y)===1;
/* kaldes fra rolle, når den udvalgte er vågen. Svarer sand, hvis den har brugt sin tur */
function udvKraft(e,dt,d){const m=e.mods,p=G.p,T=e.kt=e.kt||{};
  if(e.falden>0){e.falden-=dt;e.mv=0;if(e.falden<=0){e.hp=e.max*UDV.genfoedt.liv;e.oppe=1;ring(e.x,e.y,2.2,[1,.5,.75],0xff7ab8,6,.5);burst(e,20,['#ff9ad0','#fff'],4,50);SFX.lvl&&SFX.lvl()}return true}
  const klar=(k,foerst)=>{T[k]=(T[k]??foerst)-dt;if(T[k]>0||d>9.5||e.stun>0||e.stag>0)return false;T[k]=UDV[k].cd*rnd(.9,1.15);return true};
  if(m.includes('straale')&&klar('straale',2.2)){const u=UDV.straale,a0=R()*TAU,dr=R()<.5?1:-1;for(let i=0;i<u.n;i++)snart(e,.01+i*u.hver,()=>{for(const q of[0,Math.PI])varsl(e,{form:'linje',x:e.x,y:e.y,a:a0+dr*i*u.drej+q,r:u.r,b:u.b,l:u.v,skade:u.skade,c:[1,.85,.4],lc:0xffd060})})}
  if(m.includes('sump')&&(T.sump=(T.sump??1)-dt)<=0){const u=UDV.sump;T.sump=u.hver;if(G.zones.filter(z=>z.gift).length<u.max*2)G.zones.push({x:e.x,y:e.y,r:u.r,l:u.l,m:u.l,dmg:e.dmg*u.skade,tick:.5,c:[.4,1,.15],d:5,gift:1})}
  if(m.includes('magnet')&&d>2&&klar('magnet',2.5)&&los(e,p)){const u=UDV.magnet;G.zones.push({type:'tele',form:'cirkel',x:e.x,y:e.y,r:1.7,l:u.v,m:u.v,dmg:0,af:e,tavs:1,c:[.6,.25,1],lc:0x9a4dff});for(let i=0;i<4;i++)snart(e,.05+i*.2,()=>G.fx.push({bolt:1,x:e.x,y:e.y,x2:p.x,y2:p.y,l:.16,sd:i+e.seed,c3:[.7,.3,1],lc:0x9a4dff}));
    snart(e,u.v,()=>{const q=dist(e,p);if(q>u.r+2.5||q<1.6||p.dash>0||p.guard>0||p.dead)return;const k=Math.min(u.traek,q-1.3)/q/(15*.2);p.push={x:(e.x-p.x)*k,y:(e.y-p.y)*k,t:.2};say(p,'Trukket ind','#d0a0ff',16,2.2);SFX.spin()})}
  if(m.includes('regn')&&klar('regn',1.8)){const u=UDV.regn;for(let i=0;i<u.n;i++){const a=R()*TAU,q=i?rnd(.6,u.spred):0,x=p.x+Math.cos(a)*q,y=p.y+Math.sin(a)*q;if(midtFrit(x,y))varsl(e,{x,y,r:u.r,l:u.v+i*.16,skade:u.skade,c:[1,.4,.1],lc:0xff6a20})}}
  if(m.includes('helende')&&klar('helende',1.5)){const u=UDV.helende,L=[...andre(e,u.r)].filter(q=>q.hp<q.max);if(L.length){ring(e.x,e.y,u.r,[.3,1,.55],0x40ff90,1,.5);for(const q of L){q.hp=Math.min(q.max,q.hp+q.max*u.del*(q.el?.5:1));q.seenT=G.t;burst(q,3,'#5dff9a',1.4,60)}}else T.helende=.6}
  if(m.includes('opild')&&(T.opild=(T.opild||0)-dt)<=0){T.opild=.4;for(const q of andre(e,UDV.opild.r))if(!q.el)q.sang=.7}
  if(m.includes('laenket')&&(T.laenket=(T.laenket||0)-dt)<=0){T.laenket=.09;const u=UDV.laenket,q=e.lk;
    if(!q||q.hp<=0||q.falden>0){e.lk=G.foes.find(o=>o!==e&&o.hp>0&&o.mods&&o.mods.includes('laenket')&&o.lk!==e&&dist(o,e)<u.r)||null}
    else if(dist(q,e)<u.r+2){G.fx.push({bolt:1,x:e.x,y:e.y,x2:q.x,y2:q.y,l:.1,sd:e.seed+G.t*.4,c3:[1,.55,.2],lc:0xff9a40});
      const dx=q.x-e.x,dy=q.y-e.y,l2=dx*dx+dy*dy||1,k=clamp(((p.x-e.x)*dx+(p.y-e.y)*dy)/l2,0,1),o=Math.hypot(p.x-e.x-dx*k,p.y-e.y-dy*k);if(k>.08&&k<.92&&o<u.b&&G.t>(p.lkT||0)){p.lkT=G.t+u.hver;hurt(e.dmg*u.skade,null,'gulv')}}}
  return false}
/* mangfoldig deler sig, og genfødt rejser sig én gang. Den, der ligger ned, kan ikke rammes */
const hitU=hitFoe;hitFoe=function(e,mul,fx=0,fy=0,o={}){if(e.falden>0)return 0;const h=hitU(e,mul,fx,fy,o);
  if(e.mods&&e.mods.includes('mangfold')&&!e.delt&&!e.spejl&&e.hp>0&&e.hp<e.max*UDV.mangfold.ved){e.delt=1;ring(e.x,e.y,1.6,[.5,.8,1],0x7ac8ff,6,.4);SFX.bolt();
    for(let i=0;i<UDV.mangfold.n;i++){let x=e.x,y=e.y;for(let k=0;k<8;k++){const a=R()*TAU,u=e.x+Math.cos(a)*1.4,v=e.y+Math.sin(a)*1.4;if(midtFrit(u,v)){x=u;y=v;break}}const q=foe(e.k,x,y,{awake:1,born:.3});q.hp=q.max=Math.max(1,e.max*UDV.mangfold.liv);q.dmg=e.dmg*.55;q.spejl=1;q.sc=(e.sc||1)*.86;q.name=e.name;q.tint=q.tint||[.35,.6,.9,.35]}}
  return h};
const slayU=slay;slay=function(e){if(e.mods&&e.mods.includes('genfoedt')&&!e.oppe&&!e.spejl&&!e.boss&&!e.selv){e.oppe=0;e.hp=1;if(!(e.falden>0)){e.falden=UDV.genfoedt.t;e.wind=0;e.tele=0;e.stun=0;e.burn=0;e.poi=0;say(e,'Genfødt','#ff9ad0',18,2.6);G.zones.push({type:'tele',form:'cirkel',x:e.x,y:e.y,r:1.3,l:e.falden,m:e.falden,dmg:0,af:e,tavs:1,c:[1,.4,.7],lc:0xff7ab8});burst(e,14,['#ff9ad0'],3,30)}return}
  return slayU(e)};
HOOK.push((t,e)=>{if(t==='kill'&&e&&e.el===3&&!e.spejl){H.anf=(H.anf||0)+1;say(e,'Anfører fældet','#ffb24a',22,3);SFX.crack()}});
