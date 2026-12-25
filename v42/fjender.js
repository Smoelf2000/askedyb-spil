/* Askedyb: fjender med hver sin opgave. De små flygter, når en stor falder. Dødemaneren rejser de faldne. Skjolddrageren skal angribes fra siden.
   Alle tal står i ROLLE øverst. */
const ROLLE={
  frygt:{stor:.65,flok:.4,antal:4,inden:1.5,r:5.5,t:[1,1.7],fart:1.15},   // chance når en stor falder / når mange falder på kort tid, afstand, varighed
  rejs:{r:6,t:1.35,max:3,cd:6.5,liv:.5},                                  // dødemaneren: afstand til lig, tid det tager, hvor mange ad gangen, ventetid
  sang:{r:4.6,skade:1.22,fart:1.28,liv:.03},                              // sangeren gør andre stærkere: skade, fart og liv i sekundet
  byld:{taet:1.55,t:.85,r:2.2,skade:1.9,andre:.4},                         // sprænger sig selv: hvor tæt, varsel, radius, skade på helten og del af livet på andre fjender
  spring:{fra:2.6,til:6.6,v:.55,luft:.26,r:1.15,cd:3.2,skade:1.35},
  skjold:{v:1.05,drej:2.4,cut:.2,vaegt:1.6},                              // halv vinkel skjoldet dækker, hvor hurtigt det drejer (rad/s), skade der slipper igennem, ekstra vægt mod skjoldet
  svind:{p:.35,cd:3.5,t:.55},
  boble:{del:.28,cd:7},hop:{cd:4.2},brag:{t:.9,r:2.3,skade:1.6}};
/* følgesvende: hvem kan stå i en flok af hvad, fra hvilket niveau og hvor tit */
const FOLGE={skel:[['aander',2,.3],['vaern',2,.32],['jager',3,.3]],archer:[['vaern',2,.6]],imp:[['byld',4,.4]],cult:[['sanger',3,.35],['vaern',2,.3]],wraith:[['sanger',4,.35]],brute:[['aander',4,.35]],golem:[['byld',5,.5]]};
function folge(t,c,r,g,plads){for(const[k,lv,p]of FOLGE[t]||[])if(G.lv>=lv&&R()<p){const s=plads(r,1.2);g(k,s.x,s.y);if(k==='vaern'&&R()<.4){const q=plads(r,1.2);g(k,q.x,q.y)}return}}
const bort=(e,p,v,dt)=>{const a=Math.atan2(e.y-p.y,e.x-p.x);let b=a;for(const o of[0,.7,-.7,1.4,-1.4,2.1,-2.1])if(open(e.x+Math.cos(a+o)*.9,e.y+Math.sin(a+o)*.9)){b=a+o;break}const s=e.spd;e.spd=s*v;move(e,Math.cos(b),Math.sin(b),dt);e.spd=s};
const andre=(e,r)=>G.foes.filter(q=>q!==e&&q.hp>0&&q.born<=0&&!q.boss&&!q.friend&&dist(q,e)<r);
const doedR=e=>e.k==='skel'||e.k==='archer'||e.k==='vaern'||e.k==='jager';
/* kaldes fra think, når fjenden er vågen og kan handle. Svarer sand, hvis den har brugt sin tur */
rolle=function(e,dt){const p=G.p,T=e.T,d=dist(e,p);
  if(e.sang>0){e.sang-=dt;e.hp=Math.min(e.max,e.hp+e.max*ROLLE.sang.liv*dt)}
  if(e.frygt>0){e.frygt-=dt;e.wind=0;e.tele=0;bort(e,p,ROLLE.frygt.fart,dt);return true}
  if(e.mods&&!e.spejl){udvalgt(e,dt,d);if(udvKraft(e,dt,d))return true}
  if(e.luft>0){e.luft-=dt;const s=dt/ROLLE.spring.luft;step(e,e.lx*s,e.ly*s,.25,1);e.hojt=Math.sin(Math.max(0,e.luft)/ROLLE.spring.luft*Math.PI)*1.1;if(e.luft<=0)e.hojt=0;return true}
  if(e.sv>0){e.sv-=dt;e.svk=1-e.sv/ROLLE.byld.t;if(e.sv<=0)spraeng(e);return true}
  switch(T.rolle){
    case'maner':{if(e.maner){const m=e.maner;m.t-=dt;e.a=Math.atan2(p.y-e.y,p.x-e.x);if((m.v-=dt)<0){m.v=.16;for(const c of m.l)if(!c.rejst)G.fx.push({bolt:1,x:e.x,y:e.y,x2:c.x,y2:c.y,l:.2,sd:c.seed+m.t,c3:[.2,1,.5],lc:0x40ff90})}
        if(m.t<=0){e.maner=null;e.cd=1;e.mcd=ROLLE.rejs.cd;for(const c of m.l)if(!c.rejst&&open(c.x,c.y)){c.rejst=1;const n=foe(c.k,c.x,c.y,{awake:1,born:.5});n.hp=n.max=c.max*ROLLE.rejs.liv;n.genrejst=1;ring(c.x,c.y,1.1,[.2,1,.5],0x40ff90,6,.4)}G.corpses=G.corpses.filter(c=>!c.rejst);SFX.bolt()}return true}
      if((e.mcd=(e.mcd??1.2)-dt)<=0&&d<11){const l=G.corpses.filter(c=>doedR(c)&&!c.genrejst&&c.dead>.6&&c.dead<11&&dist(c,e)<ROLLE.rejs.r).slice(-ROLLE.rejs.max);if(l.length){e.maner={t:ROLLE.rejs.t,l,v:0};e.wind=0;e.mv=0;e.klip='call';ev('maner',e);return true}e.mcd=.5}return false}
    case'sang':{if((e.sgt=(e.sgt||0)-dt)<=0){e.sgt=.4;for(const q of andre(e,ROLLE.sang.r))if(q.T.rolle!=='sang')q.sang=.7}return false}
    case'byld':if(d<ROLLE.byld.taet+p.T.r){e.sv=ROLLE.byld.t;e.wind=0;SFX.crack();G.zones.push({type:'tele',form:'cirkel',x:e.x,y:e.y,r:ROLLE.byld.r,l:ROLLE.byld.t,m:ROLLE.byld.t,dmg:0,af:e,tavs:1});return true}return false;
    case'jager':{const S_=ROLLE.spring;if(e.tr>0){e.tr-=dt;e.a=Math.atan2(e.ty-e.y,e.tx-e.x);if(e.tr<=0){e.luft=S_.luft;e.lx=e.tx-e.x;e.ly=e.ty-e.y;SFX.swing()}return true}
      if((e.scd=(e.scd??rnd(.3,1.6))-dt)<=0&&d>S_.fra&&d<S_.til&&los(e,p)&&!(e.wind>0)&&myTurn()){e.scd=S_.cd+R();e.tr=S_.v;e.tx=p.x;e.ty=p.y;e.wm=S_.v;G.zones.push({type:'tele',form:'cirkel',x:p.x,y:p.y,r:S_.r,l:S_.v+S_.luft,m:S_.v+S_.luft,dmg:e.dmg*S_.skade,af:e});return true}return false}
    case'skjold':{const a=Math.atan2(p.y-e.y,p.x-e.x);if(e.va===undefined)e.va=a;let q=Math.atan2(Math.sin(a-e.va),Math.cos(a-e.va));e.va+=clamp(q,-ROLLE.skjold.drej*dt,ROLLE.skjold.drej*dt);return false}
    case'svind':if(e.usyn>0){e.usyn-=dt;if(e.usyn<=0){for(let i=0;i<8;i++){const a=p.a+Math.PI+rnd(-.7,.7),x=p.x+Math.cos(a)*1.9,y=p.y+Math.sin(a)*1.9;if(open(x,y)){e.x=x;e.y=y;break}}e.a=Math.atan2(p.y-e.y,p.x-e.x);e.cd=.3;burst(e,8,['#5affc0','#2a6a60'],2.5,30)}return true}return false}
  return false};
/* evner hos de udvalgte */
function udvalgt(e,dt,d){const p=G.p,m=e.mods;
  if(m.includes('skjold')){if(e.bobbel===undefined){e.bobbel=e.bobM=e.max*ROLLE.boble.del}if(e.bobbel<=0&&(e.bcd-=dt)<=0){e.bobbel=e.bobM;ring(e.x,e.y,1.6,[.4,.7,1],0x7ab8ff,6,.4)}}
  if(m.includes('spring')&&!(e.wind>0)&&(e.hcd=(e.hcd??2)-dt)<=0&&d<8&&d>1.2){e.hcd=ROLLE.hop.cd+R()*1.5;for(let i=0;i<10;i++){const a=R()*TAU,x=p.x+Math.cos(a)*1.7,y=p.y+Math.sin(a)*1.7;if(open(x,y)&&at(x,y)===1){burst(e,10,['#b07bff','#fff'],3,40);ring(e.x,e.y,1.2,[.55,.25,1],0x8a4dff,6,.35);e.x=x;e.y=y;ring(x,y,1.2,[.55,.25,1],0x8a4dff,6,.35);e.cd=Math.max(e.cd,.45);break}}}}
function spraeng(e){const B=ROLLE.byld,p=G.p;SFX.boom();shake=Math.max(shake,9);ring(e.x,e.y,B.r,[1,.4,.08],0xff6a1a,1,.4);burst(e,18,['#ffb050','#ff5a20'],4,30);if(dist(e,p)<B.r+.1)hurt(e.dmg*B.skade,e);crush(e.x,e.y,B.r);for(const q of andre(e,B.r)){q.hp-=q.max*B.andre;q.hurt=.15;q.seenT=G.t;if(q.hp<=0)slay(q)}e.hp=0;e.selv=1;slay(e)}
/* skjold og boble tager slag */
const hitFjende=hitFoe;hitFoe=function(e,mul,fx=0,fy=0,o={}){
  if(e.usyn>0||e.hp<=0)return 0;const p=G.p;
  if(e.bobbel>0&&!o.dot){const d=S.dmg*mul*(o.ally?1:1+comboBonus());e.bobbel-=d;e.seenT=G.t;e.hurt=.1;if(e.bobbel<=0){e.bcd=ROLLE.boble.cd;SFX.crack();ring(e.x,e.y,1.8,[.5,.75,1],0x9ad0ff,1,.4);burst(e,16,['#bfe0ff','#7ab8ff'],4,40);say(e,'Skjold brudt','#bfe0ff',18,2.6)}else if(!(G.t-(e.uT||-9)<.4)){e.uT=G.t;SFX.guard()}return 1}
  if(e.T.rolle==='skjold'&&!o.dot&&!(e.stag>0)&&!(e.stun>0)&&!o.ally){let q=Math.abs(Math.atan2(p.y-e.y,p.x-e.x)-(e.va??e.a))%TAU;if(q>Math.PI)q=TAU-q;if(q<ROLLE.skjold.v){if(!(G.t-(e.uT||-9)<.45)){e.uT=G.t;say(e,'Blokeret','#cfd6e4',16,2);SFX.guard()}G.fx.push({stjerne:1,x:e.x+Math.cos(e.va??e.a)*.45,y:e.y+Math.sin(e.va??e.a)*.45,z:1.1,l:.16,m:.16,s:1,a:G.t*41%3,c3:[.8,.88,1]});return hitFjende(e,mul*ROLLE.skjold.cut,fx*.2,fy*.2,{...o,w:(o.w??1)*ROLLE.skjold.vaegt})}}
  const h=hitFjende(e,mul,fx,fy,o);
  if(h&&e.hp>0&&e.T.rolle==='svind'&&!o.dot&&!(e.stag>0)&&!(e.usyn>0)&&G.t>(e.scd||0)&&R()<ROLLE.svind.p){e.scd=G.t+ROLLE.svind.cd;e.usyn=ROLLE.svind.t;e.wind=0;burst(e,10,['#5affc0','#2a6a60'],2.5,30)}
  if(e.maner&&(e.stag>0||e.stun>0)){e.maner=null;e.mcd=2.2}
  return h};
/* frygt og det, der sker, når nogen falder */
let faldt=[];
HOOK.push((t,e)=>{if(t==='build'){faldt=[]}if(t!=='kill'||!e||e.boss)return;const F=ROLLE.frygt;faldt=faldt.filter(q=>G.t-q<F.inden&&G.t>=q);faldt.push(G.t);
  if(e.maner)e.maner=null;
  if(e.T.rolle==='byld'&&!e.selv){ring(e.x,e.y,ROLLE.byld.r*.85,[1,.4,.08],0xff6a1a,1,.35);SFX.boom();for(const q of andre(e,ROLLE.byld.r*.85)){q.hp-=q.max*ROLLE.byld.andre;q.hurt=.15;q.seenT=G.t;if(q.hp<=0)slay(q)}}
  if(e.mods&&e.mods.includes('brag'))G.zones.push({type:'tele',form:'cirkel',x:e.x,y:e.y,r:ROLLE.brag.r,l:ROLLE.brag.t,m:ROLLE.brag.t,dmg:e.dmg*ROLLE.brag.skade,c:[1,.4,.08],lc:0xff5a1a});
  const stor=e.el||e.T.heavy||e.T.rolle==='maner',mange=faldt.length>=F.antal;if(!stor&&!mange)return;
  for(const q of andre(e,F.r))if(!q.el&&!q.T.heavy&&!q.T.range&&!q.T.modig&&!(q.frygt>0)&&!(q.frygtT>G.t)&&R()<(stor?F.stor:F.flok)){q.frygt=rnd(...F.t);q.frygtT=G.t+7;q.wind=0;q.tele=0;q.awake=true}});
