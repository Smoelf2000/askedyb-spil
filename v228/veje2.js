/* DREADKNELL: de to veje for ridderen, væveren, knoglebinderen og falkejægeren. Teksterne og tallene står i VEJE i veje.js, og her står, hvad de gør, og hvordan de ser ud.
   Evnen står i NYE med vejens id. Den ultimative varer lidt tid og står i VEJULT: start én gang, tik hvert øjeblik og slut til sidst. u er tallene fra VEJE, q er det, den husker undervejs (q.t er, hvornår den slår igen).
   Imens er p.vej2 sat, u.vaern tager en del af slagene, og u.fart giver fart. Den faste kraft er i lytterne nedenfor. */
const BLODC=[1,.1,.16],JERNC=[.55,.72,.95],VIOLC=[.62,.25,1],SKYGC=[.16,.85,.75],RAVC=[1,.66,.2],RODPIL=[1,.25,.18],GROENC=[.25,.95,.5];
const v2Lig=o=>Math.atan2(o.y-G.p.y,o.x-G.p.x);
/* alle fjender på en linje fra o, l lang og b til hver side */
const paaLinje=(o,a,l,b)=>{const c=Math.cos(a),s=Math.sin(a);return G.foes.filter(e=>{if(!(e.hp>0)||e.friend||e.born>0)return false;const dx=e.x-o.x,dy=e.y-o.y,u=dx*c+dy*s;return u>-e.T.r&&u<l+e.T.r&&Math.abs(dy*c-dx*s)<b+e.T.r})};
const tilMur=(o,a,l)=>{for(let d=.2;d<l;d+=.2)if(at(o.x+Math.cos(a)*d,o.y+Math.sin(a)*d)===3)return d;return l};
/* den fjende, der har flest omkring sig */
const midtI=(o,l,r)=>{let b=null,n=0;for(const e of omkring(o,l)){const m=omkring(e,r).length-dist(e,o)*.05;if(!b||m>n){b=e;n=m}}return b};
const maalEl=(p,e,l)=>e?{x:e.x,y:e.y}:{x:p.x+Math.cos(p.a)*l,y:p.y+Math.sin(p.a)*l};
const drik=(andel,n)=>{if(n)heal(S.hp*andel*Math.min(5,n))};
/* det, der kun skal ses et øjeblik */
const syn2=(k,o,l,x={})=>G.zones.push({x:o.x,y:o.y,r:.1,l,m:l,own:1,tavs:1,d:5,a:.01,v2:k,...x});
/* en skygge af væveren, der kæmper */
function skygge2(id,o,l,mul,x={}){const p=G.p,q={...faelle(p,id,'weaver',[.2,.85,.78,.62]),lk:{...p.lk},a:p.a,l,mul,...x};if(open(o.x,o.y)){q.x=o.x;q.y=o.y}G.allies.push(q);burst(q,10,['#2ad8c8','#123a40'],2.5,40);return q}

const FLOK2=/^(foelge|tvilling|haer2|naeve|bud)$/;

/* ---------- Vejenes evner ---------- */
Object.assign(NYE,{
  solridder(p,k,m,e,st,c,lc,man){if(!man)aim(e);p.cast=.35;SFX.bolt('lys');G.zones.push({...maalEl(p,e,3),r:k.r,l:k.dur,m:k.dur,own:1,tavs:1,d:5,a:.4,c,v2:'sol',k,mul:m,pt:.3,st:{burn:k.burn,w:.5}});return 1},
  jernfaestning(p,k,m){p.cast=.2;SFX.guard();p.mur={k,m,l:k.dur,t:.12};ring(p.x,p.y,k.r,JERNC,0x9fc4ff,6,.4);burst(p,14,['#dfe8f4','#ff7a50'],4,60);return 1},
  bladdanser(p,k,m){p.cast=.15;SFX.spin();for(const z of G.zones)if(z.v2==='klinger')z.l=0;G.zones.push({x:p.x,y:p.y,r:k.r,l:k.dur,m:k.dur,own:1,tavs:1,d:5,a:.3,c:VIOLC,v2:'klinger',follow:1,k,mul:m,va:p.a,hit2:new Map()});return 1},
  genganger(p,k,m,e,st,c,lc,man){if(!man)aim(e);p.cast=.35;SFX.crack();const t=maalEl(p,e,2.5);syn2('haand',t,1.3,{r:k.r,c});
    om(.3,()=>{slam(t,k.r,m,{stun:k.stun,w:2.4},SKYGC,1.4);pladsTil('tvilling',k.max);skygge2('tvilling',t,k.dur,m/k.mul*k.slaar,{sc:1.15})});return 1},
  knoglekonge(p,k,m,e,st,c,lc,man){if(!man)aim(e);p.cast=.35;SFX.crack();const t=maalEl(p,e,2.5);syn2('naeve',t,1.35,{r:k.r,c});
    om(.3,()=>{slam(t,k.r,m,{stun:k.stun,w:3.2},BENC,2);burst(t,20,['#e8e0c8','#7dffb0'],5,120);for(let i=0;i<k.rejs;i++){pladsTil('naeve',k.max);const q=rejsLig(null,'naeve',k.dur,m/k.mul*k.slaar),x=t.x+(i?.7:-.7),y=t.y+(i?-.5:.5);if(open(x,y)){q.x=x;q.y=y}}});return 1},
  blodfyrste(p,k,m,e,st,c,lc,man){if(!man)aim(e);p.cast=.3;SFX.crack();if(!G.free)p.hp=Math.max(Math.min(p.hp,S.hp*.05),p.hp-S.hp*k.liv);burst(p,10,['#e0203a','#7a0a18'],3,60);const a=p.a,o={x:p.x,y:p.y},hit=new Set();let n=0;
    for(let i=1;i<=k.num;i++)om(i*.09,()=>{const q={x:o.x+Math.cos(a)*i*k.led,y:o.y+Math.sin(a)*i*k.led};if(at(q.x,q.y)===3)return;syn2('pigge',q,.75,{r:k.r,va:a});SFX.boom();shake=Math.max(shake,6);crush(q.x,q.y,k.r);ring(q.x,q.y,k.r,BLODC,0xff2038,1,.35);
      for(const f of omkring(q,k.r-.2))if(!hit.has(f)){hit.add(f);hitFoe(f,m,Math.cos(a)*.3,Math.sin(a)*.3,{stun:k.stun,w:2.4});if(n++<5)drik(k.heler,1)}});return 1},
  skarpskytte(p,k,m,e,st,c,lc,man){if(!man)aim(e);p.cast=k.vent+.12;const a=p.a;syn2('sigter',p,k.vent,{va:a,laeng:k.range,follow:1});SFX.item();
    om(k.vent,()=>{const o={x:p.x,y:p.y},l=tilMur(o,a,k.range);syn2('straale',o,.38,{va:a,laeng:l,c:RODPIL});SFX.swing(1,1);SFX.boom('pil');shake=Math.max(shake,9);let faldt=0;for(const f of paaLinje(o,a,l,k.r-.15)){hitFoe(f,m,Math.cos(a)*.8,Math.sin(a)*.8,{w:3.2});if(f.hp<=0)faldt=1}
      for(let d=1;d<l;d+=1.4)crush(o.x+Math.cos(a)*d,o.y+Math.sin(a)*d,k.r);if(faldt&&p.cds.skarpskytte>0)p.cds.skarpskytte*=.5});return 1},
  flokfoerer(p,k,m,e,st,c,lc,man){if(!man)aim(e);p.cast=.25;SFX.spin();const t={...maalEl(p,e,3),hp:0,T:{r:0}};
    for(let i=0;i<k.num;i++)om(i*.13,()=>{const a=p.a+(i-1)*.8+Math.PI,f={x:p.x+Math.cos(a)*1.3,y:p.y+Math.sin(a)*1.3,h:2.9,a:p.a,va:0,cd:9,slag:1,tid:1.1,aand:1,dyk3:1,c:RAVC};(G.falke=G.falke||[]).push(f);dyk(f,t,{mul:m*falkFg(),r:k.r-.15,n:1})});
    om(.75,()=>{for(const f of omkring(t,k.r+.4))f.maerk=Math.max(f.maerk||0,k.maerk)});return 1}});
Object.assign(PROEVE.evne,{solfald:'svaerm',mur:'svaerm',klinger:'svaerm',skyggehaand:'svaerm',naeve:'svaerm',blodpigge:'raekke',mesterskud:'raekke',tredyk:'kreds'});

/* ---------- De ultimative evner ---------- */
const VEJULT={
  solridder:{start(p,u){wave(p,3.4,1.6,{w:3,stun:.6,burn:.3});heal(S.hp*.1)},
    tik(p,u,q,d){heal(S.hp*u.heler*d);if((q.t-=d)>0)return;q.t=u.every;const L=omkring(p,u.r).sort(()=>R()-.5).slice(0,u.num);for(const e of L){syn2('soejle',e,.35,{c:LYS,r:u.slagR});crush(e.x,e.y,u.slagR);for(const f of omkring(e,u.slagR-.4))if(f===e||!L.includes(f))hitFoe(f,u.mul*(f===e?1:.6),0,0,{burn:.2,w:1.4})}if(L.length&&every('solS',.3))SFX.boom('lys')},
    slut(p,u){slam(p,u.slutR,u.slut,{burn:.5,w:4},LYS,3);burst(p,30,['#fff4c8','#ffc24a'],7,90)}},
  jernfaestning:{start(p,u){wave(p,3.4,1.6,{w:4,stun:.8})},
    tik(p,u,q,d){if((q.t-=d)>0)return;q.t=u.every;q.n=(q.n||0)+1;slam(p,u.r,u.mul,{w:2.2,stun:.35},JERNC,1.7);q.slag=.3},
    slut(p,u){slam(p,u.slutR,u.slut,{stun:1.2,w:5},JERNC,3);burst(p,30,['#dfe8f4','#6a7a90'],7,90)}},
  bladdanser:{start(p){wave(p,3,1.4,{w:2})},
    tik(p,u,q,d){p.hvir=.12;p.hvirC=BLODC;q.va=(q.va||0)+d*17;if((q.t-=d)>0)return;q.t=u.every;crush(p.x,p.y,u.r);for(const e of omkring(p,u.r)){const l=dist(e,p)+.1;hitFoe(e,u.mul,(e.x-p.x)/l*.1,(e.y-p.y)/l*.1,{w:.6})}if(every('dansS',.36))SFX.spin()},
    slut(p,u){p.hvir=0;p.hvirC=null;slam(p,u.r+.6,u.slut*2,{w:3},BLODC,2);bladUd(p,u.ud,u.slut,BLODC)}},
  genganger:{start(p,u){wave(p,3,1.2,{w:2,stun:.6});for(let i=0;i<u.num;i++){const a=i*TAU/u.num;om(.05+i*.05,()=>skygge2('haer2',{x:p.x+Math.cos(a)*1.9,y:p.y+Math.sin(a)*1.9},u.dur+i*.04,u.mul,{brag:u.brag}))}},tik(){},slut(){}},
  knoglekonge:{start(p,u,q){wave(p,3.2,1.6,{w:3,stun:.8});const o={x:p.x+Math.cos(p.a)*1.7,y:p.y+Math.sin(p.a)*1.7},g=rejsLig(null,'konge',u.dur,u.slaar,{stort:1,sc:u.sc,brag:u.brag,hp:1e9,max:1e9});if(open(o.x,o.y)){g.x=o.x;g.y=o.y}q.g=g;q.t=.7;syn2('naeve',g,1,{r:2,c:BENC})},
    tik(p,u,q,d){const g=q.g;if(!g||g.l<=0)return;g.l=Math.max(g.l,.1);g.hp=g.max;if((q.t-=d)>0||!omkring(g,u.r).length)return;q.t=u.every;g.sw=.25;slam(g,u.r,u.mul*falkFg(),{w:2.4,stun:.4},DOEDC,2);for(let i=0;i<7;i++){const a=i*TAU/7;syn2('ben',{x:g.x+Math.cos(a)*u.r*.75,y:g.y+Math.sin(a)*u.r*.75},.5,{va:a})}},
    slut(p,u,q){if(q.g)q.g.l=0}},
  blodfyrste:{start(p,u){wave(p,3,1.4,{w:2})},
    tik(p,u,q,d){if((q.t-=d)>0)return;q.t=u.every;SFX.boom();G.zones.push({x:p.x,y:p.y,r:.1,l:.6,m:.6,own:1,tavs:1,d:5,a:.2,c:BLODC,v2:'boelge',u,hit:new Set()})},
    slut(p,u){const n=omkring(p,u.slutR).length;slam(p,u.slutR,u.slut,{w:4},BLODC,3);drik(.04,n);burst(p,36,['#ff3a4a','#8a0a18'],7,120)}},
  skarpskytte:{start(p,u,q){wave(p,2.6,1.2,{w:3});q.z={x:p.x,y:p.y,r:u.r,l:u.dur+1,m:u.dur+1,own:1,tavs:1,d:5,a:.2,c:LYS,v2:'himpil',va:p.a,rest:0,hit:new Set(),n:0};G.zones.push(q.z)},
    tik(p,u,q,d){const z=q.z;if(!z||z.l<=0)return;
      if(z.rest<=0){if(z.n>=u.ture){p.vejU=0;return}z.n++;z.hit.clear();const L=omkring(p,9);let b=null,bn=-1;for(const e of L){const a=Math.atan2(e.y-z.y,e.x-z.x),n=paaLinje(z,a,u.laengde,u.r-.3).length+R()*.5;if(n>bn){bn=n;b=a}}
        z.va=b??Math.atan2(p.y-z.y,p.x-z.x);const f=L.length?Math.max(...paaLinje(z,z.va,u.laengde,u.r).map(e=>dist(e,z)),2)+3:4;z.rest=Math.min(u.laengde,f);SFX.swing(1,1)}
      const l=Math.min(z.rest,u.fart*d),x=z.x+Math.cos(z.va)*l,y=z.y+Math.sin(z.va)*l;z.rest-=l;if(at(x,y)===3)z.rest=0;else{z.x=x;z.y=y}crush(z.x,z.y,u.r);for(const e of omkring(z,u.r))if(!z.hit.has(e)){z.hit.add(e);hitFoe(e,u.mul,Math.cos(z.va)*.4,Math.sin(z.va)*.4,{w:2.2})}},
    slut(p,u,q){if(q.z){q.z.l=0;slam(q.z,3.2,u.mul,{w:4},[.8,.92,1],2.4)}}},
  flokfoerer:{start(p,u,q){wave(p,3,1.4,{w:2.5,stun:.5});q.t=.35},
    tik(p,u,q,d){const F=G.falke||(G.falke=[]);if(!q.f||!F.includes(q.f))F.push(q.f={x:p.x,y:p.y,h:3.4,a:p.a,va:0,st:'kreds',cd:9,t:0,slag:1,tid:99,aand:1,stor:1,sc:u.sc,c:GROENC});q.f.cd=9;if((q.t-=d)>0)return;const e=midtI(p,7.5,u.r);if(!e)return;q.t=u.every;dyk(q.f,{x:e.x,y:e.y,hp:0,T:{r:0}},{mul:u.mul*falkFg(),r:u.r,n:1});SFX.spin()},
    slut(p,u,q){const e=midtI(p,7.5,u.r)||p;if(q.f)q.f.tid=.3;slam(e,u.r+1,u.slut*falkFg(),{w:4,stun:.6},GROENC,3)}}};
/* klinger ud til alle sider */
const bladUd=(p,n,m,c)=>{for(let i=0;i<n;i++)shoot(p,i*TAU/n+p.a,15,0,{mine:1,mul:m,pierce:5,l:.42,s:1,cc:c,lc:hexOf(c),st:{w:.8}})};
for(const id in VEJULT){ULTF[id]=(p,u)=>{p.ulT=.3;p.cast=.3;p.vejU=u.dur;const q=p.vej2={id,u,t:.3};if(u.fart)addBuff(u.n,u.dur,{ms:u.fart},u.ic);VEJULT[id].start(p,u,q)}}
Object.assign(ARTER,{solridder:'lys',jernfaestning:'knus',bladdanser:'snit',genganger:'skygge',knoglekonge:'ben',blodfyrste:'snit',skarpskytte:'pil',flokfoerer:'snit'});
for(const c in VEJE)for(const v of VEJE[c]){artTil[v.id]={k:ARTER[v.id],id:v.id};if(!ULTFOEL[v.id])ULTFOEL[v.id]={k:ARTER[v.id],l:v.ult.dur+.1,sidst:v.id==='skarpskytte'?3:v.ult.dur}}

/* ---------- De faste kræfter ---------- */
/* det, der hører til vejen uden at være et tryk, slår med vejens slags */
const medVej=(id,f)=>medArt(artTil[id],f);
const hitV2=hitFoe;hitFoe=(e,mul,fx,fy,o={})=>{if(!o.ally){let I;if(H.cls==='binder'&&(I=vejPas('blodfyrste')))mul*=1+Math.max(I.mod,I.top*Math.min(1,(1-G.p.hp/S.hp)*1.25));
  else if(H.cls==='falk'&&(I=vejPas('skarpskytte'))){const d=dist(e,G.p);if(d>I.fra)mul*=1+I.min+(I.top-I.min)*clamp((d-I.fra)/(I.til-I.fra),0,1)}}return hitV2(e,mul,fx,fy,o)};
const vaern2=()=>{const p=G.p,I=vejPas('jernfaestning'),u=p.vejU>0&&p.vej2&&p.vej2.u;return(I?1-I.vaern:1)*(u&&u.vaern?1-u.vaern:1)*(p.mur?1-p.mur.k.vaern:1)};
const hurtV2=hurt;hurt=(d,...x)=>{const p=G.p,h=p.hp,r=hurtV2(d*vaern2(),...x),I=p.hp<h&&!p.dead&&vejPas('jernfaestning');
  if(I&&!((p.splT||-9)>G.t-I.ro)){p.splT=G.t;medVej('jernfaestning',()=>{ring(p.x,p.y,I.r,JERNC,0x9fc4ff,1,.25);syn2('splint',p,.3,{r:I.r,va:R()*6});for(const e of omkring(p,I.r)){const l=dist(e,p)+.1;hitFoe(e,I.mul,(e.x-p.x)/l*.3,(e.y-p.y)/l*.3,{w:1})}})}return r};
function dansetrin(p,I){const n=p.trinN=Math.min(I.max,(p.trinT>G.t?p.trinN||0:0)+1);p.trinT=G.t+I.tid;addBuff(I.n,I.tid,{as:I.as*n,ms:I.ms*n},I.ic)}
kampHook((t,d)=>{const p=G.p;if(!p||!H||!S)return;
  if(t==='build'){p.vej2=p.mur=p.hvirC=null;return}
  if(t==='kill'&&d&&!d.kz){let I;if((I=vejPas('bladdanser'))&&every('trin',.12))dansetrin(p,I);
    else if((I=vejPas('genganger'))&&every('foelge',.25)){pladsTil('foelge',I.max);skygge2('foelge',d,I.tid,I.mul)}
    else if(I=vejPas('blodfyrste'))heal(S.hp*I.drab);
    else if((I=vejPas('knoglekonge'))&&!d.boss&&(p.budN=(p.budN||0)+1)%I.hver===0)om(.4,()=>{if(ligOk(d)){pladsTil('bud',I.max);rejsLig(d,'bud',I.tid,I.mul)}});return}
  if(t!=='tick'||G.mode!=='play')return;
  if(p.dead){p.vej2=p.mur=p.hvirC=null;return}
  // skyggerne og de døde står ikke oven i hinanden
  const A=G.allies;for(let i=0;i<A.length;i++)if(FLOK2.test(A[i].id))for(let j=0;j<A.length;j++)if(i!==j){const a=A[i],b=A[j],l=dist(a,b);if(l<.75){const v=l>.02?Math.atan2(a.y-b.y,a.x-b.x):i*2.4;step(a,Math.cos(v)*2.6*d,Math.sin(v)*2.6*d,.25)}}
  // det tredje, tunge slag
  if(p.ch===2&&p.atk>0&&p.hitDone&&p.v2n!==p.chT&&!p.form){p.v2n=p.chT;let I;if(I=vejPas('bladdanser'))dansetrin(p,I);
    else if(I=vejPas('solridder'))medVej('solridder',()=>{const l=tilMur(p,p.a,I.l),L=paaLinje(p,p.a,l,I.b-.1);syn2('straale',p,.3,{va:p.a,laeng:l,c:LYS});for(const e of L)hitFoe(e,I.mul,Math.cos(p.a)*.3,Math.sin(p.a)*.3,{w:1,burn:.15});if(L.length)heal(S.hp*I.heler)})}
  if(vejPas('flokfoerer')){const F=G.falke;if(F&&F.length&&!F.some(f=>f.foelg))F.push({x:p.x,y:p.y,h:2.6,a:p.a,va:3,st:'kreds',cd:.8,t:0,slag:1,tid:1e9,aand:1,foelg:1})}else if(G.falke&&G.falke.some(f=>f.foelg))G.falke=G.falke.filter(f=>!f.foelg);
  if(p.mur){const M=p.mur;M.l-=d;if((M.t-=d)<=0){M.t=M.k.every;medVej('jernfaestning',()=>{crush(p.x,p.y,M.k.r);syn2('splint',p,.28,{r:M.k.r,va:R()*6});for(const e of omkring(p,M.k.r)){const l=dist(e,p)+.1;hitFoe(e,M.m*.5,(e.x-p.x)/l*.2,(e.y-p.y)/l*.2,{w:.9})}});SFX.hit(0,'metal')}
    if(M.l<=0){p.mur=null;medVej('jernfaestning',()=>{slam(p,M.k.r+.8,M.m*M.k.slut,{w:3,stun:.5},JERNC,2);syn2('splint',p,.45,{r:M.k.r+1.4,va:0})})}}
  for(const z of G.zones){
    if(z.v2==='sol'){if((z.pt-=d)<=0&&z.l>.3){z.pt=.3;medVej('solridder',()=>{for(const e of omkring(z,z.r))hitFoe(e,z.mul*z.k.puls,0,0,z.st)})}
      if(z.l<=d*1.01&&!z.slut){z.slut=1;const n=omkring(z,z.r).length;medVej('solridder',()=>slam(z,z.r,z.mul,{burn:.4,w:3.2},LYS,2.2));drik(z.k.heler,n);burst(z,24,['#fff4c8','#ffb040'],6,90)}}
    else if(z.v2==='klinger'){z.va+=d*5.2;for(const e of omkring(z,z.r+.2))if(!((z.hit2.get(e)||0)>G.t)){z.hit2.set(e,G.t+z.k.every);const q=dist(e,z)+.1;medVej('bladdanser',()=>hitFoe(e,z.mul,(e.x-z.x)/q*.12,(e.y-z.y)/q*.12,{w:.6}))}if(every('klingC',.1))crush(z.x,z.y,z.r);if(every('klingS',.5))SFX.swing();
      if(z.l<=d*1.01&&!z.slut){z.slut=1;medVej('bladdanser',()=>bladUd(z.follow?p:z,z.k.ud,z.mul*2.4,VIOLC))}}
    else if(z.v2==='boelge'){z.r=.6+(1-z.l/z.m)*z.u.r;medArt({k:'snit',u:1},()=>{for(const e of omkring(z,z.r))if(!z.hit.has(e)){z.hit.add(e);const q=dist(e,z)+.1;hitFoe(e,z.u.mul,(e.x-z.x)/q*.35,(e.y-z.y)/q*.35,{w:1.6});if(z.hit.size<6)heal(S.hp*z.u.heler)}});crush(z.x,z.y,z.r)}}
  const q=p.vej2;if(q){const U=VEJULT[q.id],a={k:ARTER[q.id],u:1};if(p.vejU>0)medArt(a,()=>U.tik(p,q.u,q,d));if(!(p.vejU>0)){p.vej2=null;medArt(a,()=>U.slut(p,q.u,q))}}});

/* ---------- Det, man ser ---------- */
const livTegnV2=window.livTegn;window.livTegn=(X,t)=>{livTegnV2(X,t);const{bb,dd,part,light}=X,torn=X.torn||(()=>{}),p=G.p;if(!p)return;
  const hx=.7071,hy=-.7071,cs=Math.cos,sn=Math.sin,PI=Math.PI;   // hx,hy: mod højre på skærmen
  /* en lang stribe af lys fra o i retningen a */
  const stribe=(o,a,l,h,b,c,q)=>{const r=skraa(a),n=Math.max(2,Math.ceil(l/1.1));for(let i=0;i<n;i++){const d=(i+.5)/n*l;bb.add(o.x+cs(a)*d,h,o.y+sn(a)*d,1.1,b,c,4,q,0,0,r)}};
  for(const z of G.zones){if(!z.v2)continue;const q=z.l/z.m,ind=Math.min(1,(z.m-z.l)*8),ud=Math.min(1,z.l*6);
    if(z.v2==='sol'){const f=Math.min(1,z.l/.22),h=.5+2.5*f,s=1.15*ind*(1+.06*sn(t*9));
      bb.add(z.x,h,z.y,s*2.6,s*2.6,[1,.55,.12],1,.95);bb.add(z.x,h,z.y,s*1.05,s*1.05,[1,.86,.4],1,2);for(let i=0;i<10;i++){const a=i*PI/5+t*.8,l=s*(i%2?1.05:1.5);bb.add(z.x+hx*cs(a)*l*.95,h+sn(a)*l*.9,z.y+hy*cs(a)*l*.95,l*.62,.13,[1,.72,.22],4,1.6*ind,0,0,a)}
      for(let i=0;i<5;i++){const a=i*1.257+t;bb.add(z.x+cs(a)*z.r*.55,h*.5,z.y+sn(a)*z.r*.55,.34,h*.55,[1,.75,.3],2,.5*ind,i)}
      dd.add(z.x,.06,z.y,z.r,0,LYS,5,1*ind,t*.4);dd.add(z.x,.05,z.y,z.r*.95,0,[1,.5,.12],0,.4*ind,t*.2);for(let i=0;i<2;i++)part.add(z.x+Math.random()*3-1.5,Math.random()*2.6,z.y+Math.random()*3-1.5,[1,.8,.35],.12);light(z.x,h,z.y,0xffb040,16*ind)}
    else if(z.v2==='soejle'){bb.add(z.x,2.3,z.y,.75*q+.15,2.6,[1,.82,.42],2,1.7*q,z.x);bb.add(z.x,.5,z.y,1.5,1,LYS,1,1.2*q);dd.add(z.x,.07,z.y,z.r*(1.2-.4*q),0,LYS,1,1.1*q,0);light(z.x,1.5,z.y,0xffc860,9*q)}
    else if(z.v2==='splint'){const n=12,u=1-q;for(let i=0;i<n;i++){const a=z.va+i/n*TAU,d=.5+u*(z.r-.5);torn(z.x+cs(a)*d,.55+.25*sn(i*2.4),z.y+sn(a)*d,.62,a,1.35,[.5,.56,.66],1.15);if(i%2)bb.add(z.x+cs(a)*d,.65,z.y+sn(a)*d,.5,.09,[1,.45,.2],4,1.3*q,0,0,skraa(a))}}
    else if(z.v2==='klinger'){for(let i=0;i<6;i++){const a=z.va+i*TAU/6,x=z.x+cs(a)*z.r,y=z.y+sn(a)*z.r;torn(x,.95,y,1.15*ind*ud,a+PI/2+.35,1.5,[.6,.5,.8],1.5);torn(x,.95,y,.6*ind*ud,a-PI/2-.2,1.5,[.42,.34,.55],1.2);for(let j=1;j<5;j++){const b=a-j*.13;bb.add(z.x+cs(b)*z.r,.95,z.y+sn(b)*z.r,.36,.2,z.c,1,(1-j*.2)*ud)}}
      dd.add(z.x,.5,z.y,z.r+.4,0,z.c,2,.45*ind*ud,.1,.5,-z.va);dd.add(z.x,.5,z.y,z.r+.4,0,z.c,2,.45*ind*ud,.3,.5,-z.va+PI);bb.add(p.x,.9,p.y,1.5,1.9,z.c,1,.45*ud);light(z.x,1.2,z.y,0xa050ff,8*ud)}
    else if(z.v2==='haand'||z.v2==='naeve'){const n=z.v2==='naeve',up=Math.min(1,(z.m-z.l)*4.5),ned=Math.min(1,z.l*3.2),u=up*ned,c=n?[.6,.55,.42]:[.07,.2,.22],g=n?DOEDC:SKYGC,gr=(z.m-z.l)>.28?1:.25,S_=n?1.25:1;
      // håndled og fem fingre i to led. Næven er lukket, hånden griber
      for(const s of[-1,1])torn(z.x+hx*s*.2*S_,-.5+u*.3,z.y+hy*s*.2*S_,1.5*S_*u,0,0,c,2.6*S_);
      for(let i=0;i<5;i++){const tm=i===4,o=tm?-.85:(i-1.5)*.44,x=z.x+hx*o*S_,y=z.y+hy*o*S_,b=(tm?.55:1+.12*(i===1||i===2))*S_*u,v0=Math.atan2(hy*o,hx*o),h0=.75*S_*u;
        torn(x,h0,y,b*1.05,v0,tm?.8:.14*Math.abs(o)*2,c,2*S_);
        const kn=n?2.35:.9+gr*.75;torn(x+hx*o*.12,h0+b*.82,y+hy*o*.12,b*.85,PI/4,kn,c,1.75*S_);bb.add(x,h0+b*.8,y,.3*S_,.3*S_,g,1,.75*u)}
      bb.add(z.x,.9*S_,z.y,1.9*S_,1.7*S_*u+.1,g,1,(n?.25:.4)*u);dd.add(z.x,.06,z.y,z.r,0,g,n?1:4,.9*q,t);for(let i=0;i<4;i++)bb.add(z.x+cs(i*1.6)*z.r*.6,.3,z.y+sn(i*1.6)*z.r*.6,.9,.6,n?[.45,.42,.34]:[.08,.3,.32],3,.55*q,i+t*.6);light(z.x,1.2,z.y,n?0x7dffb0:0x2ad8c8,(n?5:9)*u)}
    else if(z.v2==='ben'){const u=Math.min(1,(z.m-z.l)*12)*ud;torn(z.x,-.15,z.y,1.5*u,z.va,.5,[1,.97,.86],2)}
    else if(z.v2==='pigge'){const u=Math.min(1,(z.m-z.l)*11)*Math.min(1,z.l*4);for(let i=0;i<5;i++){const a=i*TAU/4,d=i<4?.5:0;torn(z.x+cs(a)*d,-.1,z.y+sn(a)*d,(i<4?1.35:2.3)*u,a,i<4?.42:.1,i<4?[.75,.03,.08]:[1,.07,.13],i<4?1.9:2.7)}
      bb.add(z.x,.9,z.y,1.3,1.7*u+.1,BLODC,1,.75*u);dd.add(z.x,.06,z.y,z.r,0,[.85,.04,.1],0,.75*q,z.x);for(let i=0;i<2;i++)part.add(z.x+Math.random()*1.4-.7,Math.random()*2,z.y+Math.random()*1.4-.7,[1,.12,.16],.14);light(z.x,1.2,z.y,0xff2038,10*u)}
    else if(z.v2==='sigter'){const u=1-q;stribe(z,z.va,z.laeng,.95,.018+.02*u,[1,.2,.15],.5+u);bb.add(z.x+cs(z.va)*.6,.95,z.y+sn(z.va)*.6,.7*u+.2,.7*u+.2,[1,.35,.2],5,1.6*u,0,0,t*3);light(z.x,1.2,z.y,0xff4030,6*u)}
    else if(z.v2==='straale'){const c=z.c;stribe(z,z.va,z.laeng,.95,.55*q,c,1.5*q);stribe(z,z.va,z.laeng,.95,.16*q,[1,.96,.86],2.2*q);for(let i=0;i<z.laeng;i+=1.6)bb.add(z.x+cs(z.va)*i,.95,z.y+sn(z.va)*i,1,.8*q,c,1,.5*q);const e=z.laeng*Math.min(1,(1-q)*3);bb.add(z.x+cs(z.va)*e,.95,z.y+sn(z.va)*e,1.1,1.1,[1,.9,.75],5,1.5*q);light(z.x+cs(z.va)*z.laeng*.4,1.2,z.y+sn(z.va)*z.laeng*.4,hexOf(c),14*q)}
    else if(z.v2==='boelge'){const n=26;for(let i=0;i<n;i++){const a=i*TAU/n+z.m*3,k=1.1+.3*sn(i*2.3+t*6);bb.add(z.x+cs(a)*z.r,.5*k,z.y+sn(a)*z.r,.72,k*(.5+.6*q),i%3?[.85,.04,.1]:[1,.16,.2],0,1.15*Math.min(1,q*2.2),i+t)}dd.add(z.x,.07,z.y,z.r+.3,0,BLODC,1,1.3*q,0);dd.add(z.x,.05,z.y,z.r,0,[.6,.02,.07],0,.6*q,t*.3);light(z.x,1,z.y,0xff2038,10*q)}
    else if(z.v2==='himpil'){const a=z.va,r=skraa(a),W=[1,1,1],B=[.62,.82,1],L=3.1;for(let i=0;i<9;i++){const d=i*L/9;bb.add(z.x-cs(a)*d,1.05,z.y-sn(a)*d,.75,.34*(1-i/12),B,4,1.5-.1*i,0,0,r)}for(let i=0;i<5;i++)bb.add(z.x-cs(a)*i*.55,1.05,z.y-sn(a)*i*.55,.6,.1,W,4,2.2,0,0,r);
      for(const s of[-1,1]){for(let i=0;i<3;i++){const w=a+s*(PI-.5),d=.2+i*.42;bb.add(z.x+cs(a)*.55+cs(w)*d,1.05,z.y+sn(a)*.55+sn(w)*d,.42,.12,W,4,1.9,0,0,skraa(w))}for(let i=0;i<3;i++){const w=a+s*(PI-.7),b=L-.2-i*.35;bb.add(z.x-cs(a)*b+cs(w)*.4,1.05,z.y-sn(a)*b+sn(w)*.4,.42,.07,B,4,1.4,0,0,skraa(w))}}
      bb.add(z.x,1.05,z.y,2.4,2,B,1,.95);dd.add(z.x,.06,z.y,1.7,0,B,0,.45,t);for(let i=0;i<3;i++)part.add(z.x-cs(a)*Math.random()*3+Math.random()-.5,.6+Math.random(),z.y-sn(a)*Math.random()*3+Math.random()-.5,[.85,.95,1],.14);light(z.x,1.4,z.y,0xbfe0ff,18)}}
  /* skjoldet og de ultimative evner sidder på helten */
  const M=p.mur;if(M&&!p.dead){const u=Math.min(1,(M.k.dur-M.l)*7,M.l*6),sl=M.t>M.k.every-.14?.22:0;for(let i=0;i<11;i++){const a=i*TAU/11+t*.7;torn(p.x+cs(a)*(.62+sl),.5+.3*(i%3),p.y+sn(a)*(.62+sl),.68*u,a,1.25,[.4,.47,.58],1.7)}dd.add(p.x,.07,p.y,M.k.r,0,[1,.4,.22],5,.75*u,-t*.5);bb.add(p.x,1,p.y,1.5,1.8,JERNC,1,.4*u);light(p.x,1.2,p.y,0xff7a50,6*u)}
  const Q=p.vej2;if(Q&&p.vejU>0&&!p.dead){const u=Q.u,q=Math.min(1,p.vejU*3,(u.dur-p.vejU)*5),id=Q.id;
    if(id==='solridder'){const fl=sn(t*4.5)*.13;for(const s of[-1,1])for(let i=0;i<8;i++){const a=1.25-i*.235+fl*(1-i/10),l=(1.75-.12*Math.abs(i-2.4))*q,x0=.2;for(let j=0;j<3;j++){const d=l*(.25+j*.33);bb.add(p.x+hx*s*(x0+cs(a)*d)-.25,1.35+sn(a)*d*.95,p.y+hy*s*(x0+cs(a)*d)-.25,l*.3,.15-.03*j,j?[1,.78,.38]:[1,.6,.18],4,.9*q,0,0,s>0?a:PI-a)}}
      bb.add(p.x,1.5,p.y,2.5,1.9,[1,.6,.18],1,.35*q);dd.add(p.x,.06,p.y,2,0,LYS,5,1*q,t*.4);for(let i=0;i<2;i++)part.add(p.x+Math.random()*3-1.5,Math.random()*3,p.y+Math.random()*3-1.5,[1,.88,.5],.12);light(p.x,1.8,p.y,0xffd070,15*q)}
    else if(id==='jernfaestning'){const s=Q.t>u.every-.2?.16:0;for(let i=0;i<10;i++){const a=i*TAU/10+.3;torn(p.x+cs(a)*(.95+s),-.05,p.y+sn(a)*(.95+s),(i%2?1.25:1.75)*q,a,.16+s,[.2,.26,.36],i%2?2.2:3.1)}for(let i=0;i<14;i++){const a=i*TAU/14-t*.25;torn(p.x+cs(a)*1.25,.35,p.y+sn(a)*1.25,.55*q,a,1.15,[.4,.46,.56],1.4)}
      dd.add(p.x,.06,p.y,u.r,0,JERNC,5,.7*q,t*.15);bb.add(p.x,1.1,p.y,2,2,JERNC,1,.5*q);light(p.x,1.6,p.y,0x8ab4ff,11*q)}
    else if(id==='bladdanser'){const v=Q.va||0;for(let i=0;i<2;i++){const a=v+i*PI;for(let j=0;j<4;j++)dd.add(p.x,.55+i*.35+j*.02,p.y,u.r*(1-j*.1),0,j?[1,.1,.2]:[1,.4,.4],2,(1.25-j*.25)*q,j*.15,.95,-a+j*.3);for(let j=1;j<4;j++)torn(p.x+cs(a)*j*u.r*.26,.75+i*.3,p.y+sn(a)*j*u.r*.26,.95,a+.12*j,1.5,[1,.75,.78],1.5)}
      dd.add(p.x,.07,p.y,u.r,0,BLODC,3,.6*q,0,0,-v*.5);bb.add(p.x,1,p.y,1.8,2,BLODC,1,.55*q);for(let i=0;i<2;i++)part.add(p.x+Math.random()*4-2,.3+Math.random()*1.6,p.y+Math.random()*4-2,[1,.2,.3],.13);light(p.x,1.4,p.y,0xff3048,12*q)}
    else if(id==='genganger'){dd.add(p.x,.06,p.y,2.6,0,SKYGC,4,.7*q,t*.4);for(let i=0;i<7;i++){const a=i*.9-t*.7;bb.add(p.x+cs(a)*1.1,.5+.25*sn(t*2+i),p.y+sn(a)*1.1,1.1,.9,[.06,.26,.28],3,.6*q,i+t*.5)}light(p.x,1.3,p.y,0x2ad8c8,6*q)}
    else if(id==='blodfyrste'){dd.add(p.x,.06,p.y,1.9,0,[.8,.03,.1],3,.95*q,0,0,t*2);for(let i=0;i<9;i++){const a=i*.698-t*2.6,h=.4+(i%3)*.55;bb.add(p.x+cs(a)*.85,h,p.y+sn(a)*.85,.42,.62,i%2?[.85,.04,.1]:[1,.2,.24],0,1.05*q,i*2+t)}const v=t*4;dd.add(p.x,1.1,p.y,1.7,0,[1,.3,.3],2,1.1*q,.1,.9,-v);bb.add(p.x,1.1,p.y,1.6,2,BLODC,1,.5*q);light(p.x,1.4,p.y,0xff2038,11*q)}
    else if(id==='knoglekonge'&&Q.g&&Q.g.l>0){const g=Q.g,h=u.sc*1.92;dd.add(g.x,.06,g.y,u.r,0,GROENC,5,.75*q,t*.3);for(let i=0;i<9;i++){const a=i*TAU/9+g.a;torn(g.x+cs(a)*.36,h-.12,g.y+sn(a)*.36,(i%2?.55:.8)*q,a,.28,[1,.96,.82],1.3)}bb.add(g.x,h*.5,g.y,2.2,h*.6,[.4,.9,.35],1,.38*q);bb.add(g.x,h,g.y,1.2,.9,GROENC,1,.7*q);for(let i=0;i<2;i++)part.add(g.x+Math.random()*2.4-1.2,Math.random()*h,g.y+Math.random()*2.4-1.2,[.45,1,.5],.12);light(g.x,2.4,g.y,0x7dff80,12*q)}
    else if(id==='flokfoerer'&&Q.f){const f=Q.f;dd.add(f.x,.07,f.y,1.6,0,GROENC,0,.4*q,t);for(let i=0;i<3;i++)part.add(f.x+Math.random()*3-1.5,f.h+Math.random()-.5,f.y+Math.random()*3-1.5,[.4,1,.6],.15);light(f.x,f.h,f.y,0x4fe08a,11*q)}}
  for(const a of G.allies)if(/^(foelge|tvilling|haer2)$/.test(a.id)){const u=Math.min(1,a.l*2);bb.add(a.x,.5,a.y,1,.9,[.05,.26,.28],3,.55*u,a.seed+t*.5);bb.add(a.x,1.62,a.y,.34,.16,[.4,1,.9],1,1.1*u);dd.add(a.x,.05,a.y,.7,0,SKYGC,5,.5*u,a.seed)}};
