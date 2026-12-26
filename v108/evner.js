/* Askedyb: det, der får to helte med samme evner til at spille forskelligt. Valgene står i data.js (valg), kræfterne på udstyret i POW. */

/* ---------- Fælles for hvirvler, dolke og bølger ---------- */
/* trækker fjender mod o. Bosser rører sig ikke, og de tunge kun lidt */
function suck(o,r,f){for(const e of G.foes){const d=dist(e,o);if(e.hp<=0||e.boss||e.friend||d>r||d<.8||!los(o,e))continue;const v=f*(e.T.heavy?.35:1)*Math.min(1,d-.6);e.kx=(o.x-e.x)/d*v;e.ky=(o.y-e.y)/d*v}}
/* ét snit af en hvirvel. o er midten: helten, en kastet hvirvel eller en skygge. Giver antal ramte */
function slice(o,r,m,k){
  let n=0;crush(o.x,o.y,r);for(const e of[...G.foes]){const d=dist(e,o);if(e.hp>0&&d<r+e.T.r&&los(o,e)){n++;hitFoe(e,m*.72,(e.x-o.x)/(d+.1)*.35,(e.y-o.y)/(d+.1)*.35,{w:BAL.weight.spin})}}
  if(k.sug)suck(o,r+2,k.sug);if(k.heler&&n)heal(S.hp*k.heler*Math.min(4,n));
  if(S.pw.has('dolkedans'))for(let i=0;i<2;i++)shoot(o,R()*TAU,11,0,{mine:1,mul:m*.45,pierce:1,l:.55,s:.5,cc:C.fxc,lc:C.lc,st:{w:.3}});return n;
}
/* en hvirvel, der har forladt helten. Den bliver kastet, jager selv eller følger en skygge */
function vortex(o,k,m,e,x={}){
  if(o===G.p&&e&&!e.pt)aim(e);const a=o.a,t=k.jagt?0:.22,far=k.jagt?0:Math.min(k.kast||0,e?dist(e,o):9);
  G.zones.push({x:o.x,y:o.y,r:k.r,l:k.dur+t,m:k.dur+t,own:1,hv:k,mul:m,tick:0,n:0,c:C.fxc,lc:C.lc,d:5,vt:t,vx:t?Math.cos(a)*far/t:0,vy:t?Math.sin(a)*far/t:0,jagt:k.jagt,...x});if(o===G.p)o.cast=.2}
function whirl(z,dt){
  if(z.vt>0){z.vt-=dt;step(z,z.vx*dt,z.vy*dt,.2,true)}
  else if(z.jagt){let b=null,q=9;for(const e of G.foes)if(e.hp>0&&!e.friend&&e.born<=0){const d=dist(e,z);if(d<q&&los(z,e)){q=d;b=e}}if(!b&&dist(z,G.p)>1.6){b=G.p;q=dist(z,b)}if(b&&q>.5)step(z,(b.x-z.x)/q*z.jagt*dt,(b.y-z.y)/q*z.jagt*dt,.2,true)}
  if((z.tick-=dt)<=0){z.tick=.2;z.n+=slice(z,z.r,z.mul,z.hv);if(z.l>.3)SFX.swing()}
  if(z.l<=0)calmed(z.hv,z,z.mul,z.n)}
/* stormen er forbi */
function calmed(k,o,m,n){if(k.id==='storm'&&S.pw.has('stormbrag')&&n)wave(o,4,m*Math.min(7,1.5+n*.12),{w:4})}
/* dolke og kugler fra o i retningen a */
function fan(o,a,n,k,m,x){const w=k.alle?TAU/n:k.spread;for(let i=0;i<n;i++)shoot(o,a+(i-(n-1)/2)*w,k.spd,0,{mine:1,mul:m,pierce:k.pierce,aoe:k.aoe,l:k.vend?1.6:k.alle?.6:1.1,s:k.s,vend:k.vend,grib:k.grib,sprak:k.id==='knives'&&S.pw.has('sprak'),...x})}
function homing(s,dt){if(s.vend>0){if((s.vend-=dt)<=0){s.hit=null}else return}const p=G.p,d=dist(s,p);if(d<.6){s.l=0;if(s.grib)p.mp=Math.min(S.mp,p.mp+s.grib);return}s.vx=(p.x-s.x)/d*15;s.vy=(p.y-s.y)/d*15}
function pop(e,s){if(every('sprak',.03)){ring(e.x,e.y,1.3,[1,.5,.2],0xff8a3a,1,.25);SFX.hit(1)}for(const q of[...G.foes])if(q.hp>0&&dist(q,e)<1.3+q.T.r)hitFoe(q,s.mul*.45,0,0,{w:.4})}
/* flere bølger efter hinanden, der følger med helten */
function waves(o,k,m,st){for(let i=0;i<k.bolger;i++)G.acts.push({t:i*.38,f(){if(!G.p.dead)wave(o,k.r*(.78+.32*i),m,st)}})}

/* ---------- Skyggespring ---------- */
function trace(p,k,m){G.allies.push({id:'spor',k:'skel',look:'weaver',tint:[.35,.12,.8,.6],x:p.x,y:p.y,a:p.a,l:k.spor,mul:m*.3,brag:m*.9,T:FOES.skel,seed:R()*9,walk:0,mv:0,wind:0,cd:.1,hurt:0,born:0,hp:S.hp*.5,max:S.hp*.5,lk:{...p.lk}})}
function landed(k,m,fell){const p=G.p;
  if(k.igen&&fell){p.cds[k.id]=.12;p.mp=Math.min(S.mp,p.mp+k.cost);say(p,'Igen!','#c79bff',19,2.4)}
  if(S.pw.has('springnova')){const n=SK('nova');wave(p,n.r*.85,n.mul*(1+.16*Math.max(0,rank('nova')-1))*.65,{slow:n.slow,stun:n.stun,w:1.8})}}

/* ---------- Skyggetvilling ---------- */
/* spejlbilledet gør de andre evner efter */
function mirror(k,m,st){
  for(const a of G.allies)if(a.spejl&&a.l>0&&k.id!=='twin'){const f=m*a.spejl;let e=null,b=8;for(const q of G.foes)if(q.hp>0&&!q.friend&&dist(q,a)<b){b=dist(q,a);e=q}if(!e)continue;a.a=Math.atan2(e.y-a.y,e.x-a.x);a.wm=a.wind=.22;
    if(k.use==='spin')vortex(a,{...k,kast:0,jagt:k.jagt},f,e,k.kast?{}:{follow:a,vt:0});
    else if(k.use==='proj')fan(a,a.a,Math.max(3,k.cnt*.6|0),k,f,{cc:C.fxc,lc:C.lc,st});
    else if(k.use==='nova')wave(a,k.r,f,st);
    else if(k.use==='leap'){const x=e.x-Math.cos(a.a)*.7,y=e.y-Math.sin(a.a)*.7;if(open(x,y)){a.x=x;a.y=y}wave(a,k.r,f,st)}}}

HOOK.push((t,d)=>{const p=G.p;if(!p||!H)return;
  if(t==='tick'){if(p.spinK&&!(p.spin>0)){const k=p.spinK;p.spinK=null;if(!p.dead)calmed(k,p,p.spinM,p.spinN)}}
  if(t==='kill'){if(p.spin>0&&p.spinK&&p.spinK.mere&&p.spinX<4){p.spin+=p.spinK.mere;p.spinX+=p.spinK.mere}}
  // den evige tvilling følger med ned på næste etage
  if(t==='enter'&&!G.safe&&S.pw.has('evig')&&H.slots.includes('twin')&&!G.allies.some(a=>a.id==='twin')){const mp=p.mp;p.mp=S.mp;useSkill('twin');p.mp=mp;p.cds.twin=0}});
