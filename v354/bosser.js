/* Askedyb: bosser. Hver boss har faser med egne angreb, og hvert angreb vises på jorden, før det rammer. Bagefter er bossen åben et øjeblik.
   Alle tal står i BOSS her øverst: v er varslet i sekunder, skade ganges på bossens slag, aaben er sekunder, hvor den er åben bagefter. */
const BOSS={
  regler:{skift:1.25,ro:.55,mareridt:.86,aabenRo:1.2},      // urørlig under faseskift, pause mellem angreb, varsler på højere sværhed, ro efter en åbning
  boss:{ // Abbed Morvar: klokken styrer kampen
    faser:[{ned:1,t:['fej','klokke','vifte','klokke2'],cd:1},{ned:.68,t:['fej','straaler','grave','klokke2','vifte','straaler'],cd:.85,sig:'Rejs jer, brødre. Den her vil lukke jeres øjne igen.'},{ned:.34,t:['spring','klokker','straaler2','klokke3','klokker'],cd:.65,sig:'Hør den. Den har aldrig tiet. Den har kun ventet på dig.'}],
    start:'Du hørte klokken og kom alligevel. Stemmen sagde, at du ville.'},
  demon:{ // Kharn: tung, brænder gulvet, kan lokkes ind i en mur
    faser:[{ned:1,t:['hug','tramp','storm','hug'],cd:1},{ned:.66,t:['hug','revner','storm','ildregn','tramp'],cd:.85,sig:'Gulvet er mit. Stå, hvor du kan.'},{ned:.33,t:['storm2','hvirvl','revner','ildregn','storm2'],cd:.65,sig:'Kæderne brast for hans skyld! For hans skyld!'}],
    start:'Endnu et stykke jern til hans klokke.'},
  stemme:{ // Stemmen i dybet: er aldrig der, hvor man tror
    faser:[{ned:1,t:['leslag','kugler','spring','leslag'],cd:1},{ned:.7,t:['spejle','spring','straaler','kugler','leslag'],cd:.85,sig:'Hvem af os er dig?'},{ned:.36,t:['stilhed','spring','klokke3','spejle','straaler2'],cd:.65,sig:'Bliv stille. Bliv her. Bliv min.'}],
    start:'Endelig. Jeg har kaldt på dig, siden du fik dit navn.'},
  // herrer over de korte dungeons
  moder:{aaben:{aeg:1.6,spring:1.4},faser:[{ned:1,t:['bid','spyt','aeg'],cd:1},{ned:.5,t:['spring','spyt','aeg','spind'],cd:.7,sig:'Den hvæser, og gulvet svarer.'}]},
  hald:{faser:[{ned:1,t:['hug','tramp','grave'],cd:1.05},{ned:.5,t:['storm','tramp','revner','hug'],cd:.8,sig:'Jeg var konge, da jeres sten var sand.'}],start:'Hvem løfter låget på min kiste?'},
  skygge:{aaben:{spring:1.3},faser:[{ned:1,t:['snit','knive','spring'],cd:.85},{ned:.5,t:['spring','snit','spejle','knive'],cd:.6,sig:'Jeg kender dit næste skridt.'}],start:'Jeg er den, du var, før du gik herned.'}};
const RUM=6;                                               // så langt fra midten rækker de store angreb
const varsl=(e,z)=>{const m=z.l??e.wind;const q={type:'tele',m,l:m,dmg:e.dmg*(z.skade??1),af:e,n:e.mode,form:'cirkel',a:0,...z};q.l=q.m=m;G.zones.push(q);return q};
/* står p inde i varslet? */
function inde(z,p,r=.15){const dx=p.x-z.x,dy=p.y-z.y,d=Math.hypot(dx,dy);switch(z.form){
  case'linje':{const c=Math.cos(z.a),s=Math.sin(z.a),u=dx*c+dy*s,v=-dx*s+dy*c;return u>-(z.bag||0)-r&&u<z.r+r&&Math.abs(v)<z.b+r}
  case'kegle':{let q=Math.abs(Math.atan2(dy,dx)-z.a)%TAU;if(q>Math.PI)q=TAU-q;return d<z.r+r&&(q<z.v||d<.5)}
  case'ring':return d<z.r+r&&d>z.ri-r*.3;
  case'sikker':return d<z.r&&!z.hul.some(h=>dist(h,p)<h.r+.1);
  default:return d<z.r+r}}
const vinkel=(a,b)=>Math.atan2(b.y-a.y,b.x-a.x),frit=(x,y)=>[[.4,.4],[-.4,.4],[.4,-.4],[-.4,-.4]].every(([i,j])=>open(x+i,y+j));
const aabn=(e,t)=>{if(e.hp<=0)return;e.wind=0;e.stag=e.stagM=t;e.steady=t+BOSS.regler.aabenRo+4;e.cd=Math.max(e.cd,t+.4);e.rk=0;say(e,'Åben!','#ffd75e',28,3.4);SFX.crack();ev('open',e)};
const snart=(e,t,f)=>G.acts.push({t,af:e,f(){if(e.hp>0)f()}});
const farve=e=>e.fc||[.55,.25,1],lys=e=>e.lc||0x8a4dff,hex2=e=>e.T.hex?e.T.hex:e.k==='demon'||e.k==='moder'?'#ff7a2a':e.k==='hald'?'#6fb8ff':'#b07bff';
/* flytter bossen hen til et sted, hvor der er plads */
function hop(e,x,y){for(let i=0;i<14;i++){const a=R()*TAU,q=i?i*.18:0,u=x+Math.cos(a)*q,v=y+Math.sin(a)*q;if(frit(u,v)){burst(e,14,[hex2(e),'#ffffff'],3,30);ring(e.x,e.y,1.4,farve(e),lys(e),6,.4);e.x=u;e.y=v;ring(u,v,1.6,farve(e),lys(e),6,.4);return true}}return false}
const kald=(e,k,x,y,liv=.7)=>{const m=foe(k,x,y,{awake:1,born:.7});m.hp=m.max*=liv;m.hjaelp=1;return m};
const brag=(e,r,c)=>{SFX.boom();shake=Math.max(shake,10);crush(e.x,e.y,r);ring(e.x,e.y,r,c||farve(e),lys(e),1,.45);burst(e,14,['#8a7265',hex2(e)],4,8)};
const ild=(x,y,r,l,e,s=.22)=>G.zones.push({x,y,r,l,m:l,dmg:e.dmg*s,tick:.4,c:[1,.35,.06],fire:Math.round(4+r*2),d:5});
/* angreb. v: varsel. start tegner varslet, slut sker, når det rammer. krav: hvornår det giver mening */
const TRAEK={
  fej:{v:.85,klip:'slam',krav:(e,d)=>d<4.6,start(e,g){varsl(e,{form:'kegle',x:e.x,y:e.y,a:e.a,r:3.9,v:.95,skade:1.05})},slut(e){SFX.swing();shake=Math.max(shake,7)}},
  hug:{v:.9,klip:'slam',krav:(e,d)=>d<4.8,start(e,g){varsl(e,{form:'kegle',x:e.x,y:e.y,a:e.a,r:4.1,v:.8,skade:1.15})},slut(e){brag(e,1.6);const x=e.x+Math.cos(e.a)*2.2,y=e.y+Math.sin(e.a)*2.2;if(e.k==='demon')ild(x,y,1.3,2.6,e)}},
  leslag:{v:.8,klip:'spin',krav:(e,d)=>d<4.6,start(e){varsl(e,{form:'ring',x:e.x,y:e.y,r:4.2,ri:1.5,skade:1.1})},slut(e){SFX.swing();ring(e.x,e.y,4.2,farve(e),lys(e),6,.4)}},
  bid:{v:.6,klip:'slam',krav:(e,d)=>d<3.8,start(e){varsl(e,{form:'kegle',x:e.x,y:e.y,a:e.a,r:3.2,v:.7,skade:1})},slut(e){SFX.swing();step(e,Math.cos(e.a)*.8,Math.sin(e.a)*.8,.4)}},
  snit:{v:.55,klip:'slam',krav:(e,d)=>d<6,start(e){varsl(e,{form:'linje',x:e.x,y:e.y,a:e.a,r:5.2,b:.75,skade:1})},slut(e){for(let i=0;i<26;i++)step(e,Math.cos(e.a)*.18,Math.sin(e.a)*.18,.35);SFX.swing();G.fx.push({bolt:1,x:e.x-Math.cos(e.a)*4,y:e.y-Math.sin(e.a)*4,x2:e.x,y2:e.y,l:.3,sd:3,c3:farve(e),lc:lys(e)})}},
  tramp:{v:1,klip:'slam',krav:(e,d)=>d<4.2,start(e){varsl(e,{x:e.x,y:e.y,r:3.1,skade:1.2})},slut(e){brag(e,3.1);G.zones.push({type:'tele',form:'ring',x:e.x,y:e.y,r:5.6,ri:3.1,l:.75,m:.75,dmg:e.dmg*.8,af:e});if(e.k==='demon')ild(e.x,e.y,1.9,3,e)}},
  // klokken: skiftevis tæt på og langt fra. Et slag pr. klokkeklang
  klokke:{v:1.05,klip:'ring',start(e){varsl(e,{x:e.x,y:e.y,r:3.2,skade:1});varsl(e,{form:'ring',x:e.x,y:e.y,r:RUM+1,ri:3.2,skade:1,l:e.wind+.8})},slut(e){brag(e,3.2);snart(e,.8,()=>{SFX.boom();ring(e.x,e.y,RUM+1,farve(e),lys(e),1,.5)})}},
  klokke2:{v:1,klip:'ring',start(e){varsl(e,{form:'ring',x:e.x,y:e.y,r:RUM+1,ri:2.6,skade:1});varsl(e,{x:e.x,y:e.y,r:2.6,skade:1.1,l:e.wind+.75})},slut(e){brag(e,RUM);const n=10,o=R();for(let i=0;i<n;i++)shoot(e,o+i/n*TAU,3.4,e.dmg*.5,{c:hex2(e)})},aaben:1.3},
  klokke3:{v:.95,klip:'ring',start(e){const R_=[[0,2.2],[2.2,4.3],[4.3,RUM+1.2]];R_.forEach(([a,b],i)=>varsl(e,a?{form:'ring',x:e.x,y:e.y,r:b,ri:a,skade:1,l:e.wind+i*.42}:{x:e.x,y:e.y,r:b,skade:1}));},slut(e){brag(e,2.2);for(let i=1;i<3;i++)snart(e,i*.42,()=>{SFX.boom();shake=Math.max(shake,8);ring(e.x,e.y,[0,4.3,RUM+1.2][i],farve(e),lys(e),1,.4)})},aaben:1.6},
  vifte:{v:.75,klip:'fan',start(e){for(const i of[-2,-1,0,1,2])varsl(e,{form:'linje',x:e.x,y:e.y,a:e.a+i*.27,r:7,b:.22,skade:0,tynd:1})},slut(e){for(let i=-2;i<=2;i++)shoot(e,e.a+i*.27,7,e.dmg*.6,{c:hex2(e),s:1.2});SFX.bolt()}},
  knive:{v:.5,klip:'fan',start(e){for(const i of[-1,0,1])varsl(e,{form:'linje',x:e.x,y:e.y,a:e.a+i*.2,r:7,b:.18,skade:0,tynd:1})},slut(e){for(let i=-1;i<=1;i++)shoot(e,e.a+i*.2,9.5,e.dmg*.55,{c:hex2(e),s:.9});SFX.bolt()}},
  straaler:{v:1.1,klip:'ring',start(e){const o=e.a+.39;for(let i=0;i<4;i++)varsl(e,{form:'linje',x:e.x,y:e.y,a:o+i*Math.PI/2,r:RUM+2,b:.6,skade:1.05})},slut(e){straale(e,e.a+.39,4);const o=e.a+.39+Math.PI/4;for(let i=0;i<4;i++)G.zones.push({type:'tele',form:'linje',x:e.x,y:e.y,a:o+i*Math.PI/2,r:RUM+2,b:.6,l:.9,m:.9,dmg:e.dmg*1.05,af:e});snart(e,.9,()=>straale(e,o,4))},aaben:1.5},
  straaler2:{v:1.05,klip:'ring',start(e){for(let i=0;i<6;i++)varsl(e,{form:'linje',x:e.x,y:e.y,a:e.a+i*Math.PI/3,r:RUM+2,b:.5,skade:1})},slut(e){straale(e,e.a,6);for(let k=1;k<3;k++){const o=e.a+k*.35;for(let i=0;i<6;i++)G.zones.push({type:'tele',form:'linje',x:e.x,y:e.y,a:o+i*Math.PI/3,r:RUM+2,b:.5,l:k*.62+.1,m:k*.62+.1,dmg:e.dmg,af:e});snart(e,k*.62+.1,()=>straale(e,o,6))}},aaben:2},
  revner:{v:1.05,klip:'slam',start(e){e.rv=[0,1,2,3,4].map(i=>e.a+(i-2)*.62);for(const a of e.rv)varsl(e,{form:'linje',x:e.x,y:e.y,a,r:RUM+1.5,b:.55,skade:1.1})},slut(e){brag(e,2);for(const a of e.rv)for(let i=1;i<5;i++){const x=e.x+Math.cos(a)*i*1.5,y=e.y+Math.sin(a)*i*1.5;if(open(x,y))ild(x,y,.75,2.6,e,.18)}},aaben:1.4},
  grave:{v:1,klip:'call',krav:e=>G.foes.filter(q=>q.hjaelp&&q.hp>0).length<5,start(e){e.gr=[];for(let i=0;i<4;i++){const a=e.a+.8+i*TAU/4,x=e.x+Math.cos(a)*3.4,y=e.y+Math.sin(a)*3.4;if(frit(x,y)){e.gr.push([x,y]);varsl(e,{x,y,r:.95,skade:.7})}}},slut(e){for(const[x,y]of e.gr){ring(x,y,1.1,farve(e),lys(e),6,.4);kald(e,e.T.kalder||'skel',x,y)}SFX.boom()}},
  aeg:{v:.9,klip:'call',krav:e=>G.foes.filter(q=>q.hjaelp&&q.hp>0).length<8,start(e){e.gr=[];for(let i=0;i<3;i++){const a=e.a+1+i*2,x=e.x+Math.cos(a)*3,y=e.y+Math.sin(a)*3;if(frit(x,y)){e.gr.push([x,y]);varsl(e,{x,y,r:1.1,skade:.5})}}},slut(e){for(const[x,y]of e.gr){burst({x,y},10,['#ff7a20','#ffd090'],3);for(let i=0;i<2;i++)kald(e,'imp',x+rnd(-.4,.4),y+rnd(-.4,.4),.6)}SFX.crack()}},
  spyt:{v:.7,klip:'fan',start(e,g){for(let i=0;i<4;i++){const x=g.x+(i?rnd(-2.4,2.4):0),y=g.y+(i?rnd(-2.4,2.4):0);varsl(e,{x,y,r:1.15,skade:.7,l:e.wind+.25+i*.12,sidst:i=>ild(x,y,1.1,2.4,e,.16),c:[1,.4,.08],lc:0xff5a1a})}},slut(e){SFX.bolt()}},
  spind:{v:.9,klip:'ring',start(e){varsl(e,{form:'ring',x:e.x,y:e.y,r:6,ri:2.4,skade:.6,slow:2.2})},slut(e){SFX.swing();ring(e.x,e.y,6,[.9,.8,.7],0xffe0c0,1,.5)}},
  klokker:{v:.6,klip:'rain',start(e){},slut(e){const p=G.p;for(let i=0;i<9;i++){const m=.85+i*.24;snart(e,i*.24,()=>{const q=i%3===2?{x:p.x+rnd(-2.6,2.6),y:p.y+rnd(-2.6,2.6)}:{x:p.x+rnd(-.5,.5),y:p.y+rnd(-.5,.5)};G.zones.push({type:'tele',form:'cirkel',...q,r:1.35,l:.85,m:.85,dmg:e.dmg*.8,c:farve(e),lc:lys(e),af:e})})}}},
  ildregn:{v:.6,klip:'rain',start(e){},slut(e){const p=G.p;for(let i=0;i<10;i++)snart(e,i*.2,()=>{const n=i%2,x=p.x+rnd(-1,1)*(n?3:.4),y=p.y+rnd(-1,1)*(n?3:.4);G.zones.push({type:'tele',form:'cirkel',x,y,r:1.3,l:.9,m:.9,dmg:e.dmg*.8,c:[1,.4,.08],lc:0xff5a1a,af:e,sidst(){ild(x,y,1,2,e,.16)}})})}},
  // løber i en lige linje. Rammer den en mur, er den åben længe
  storm:{v:1.05,klip:'raab',krav:(e,d)=>d>2.4,start(e){varsl(e,{form:'linje',x:e.x,y:e.y,a:e.a,r:9,b:1,skade:0})},slut(e){e.loeb={a:e.a,l:9,v:15,ramt:0};SFX.roar&&SFX.roar()}},
  storm2:{v:.8,klip:'raab',start(e){varsl(e,{form:'linje',x:e.x,y:e.y,a:e.a,r:9,b:1,skade:0})},slut(e){e.loeb={a:e.a,l:9,v:17,ramt:0,igen:e.igen?0:1};e.igen=!e.igen}},
  hvirvl:{v:.8,klip:'spin',start(e){varsl(e,{x:e.x,y:e.y,r:2.7,skade:.8})},slut(e){e.snur=3.2;e.snurT=0;SFX.swing()}},
  kugler:{v:.7,klip:'fan',start(e){},slut(e){for(let i=0;i<5;i++)shoot(e,e.a+(i-2)*.5,3.1,e.dmg*.6,{c:hex2(e),s:1.7,soeg:1.1,l:5});SFX.bolt()}},
  spring:{v:.75,klip:'ring',start(e,g){const a=R()*TAU;e.maal=null;for(let i=0;i<10;i++){const x=g.x+Math.cos(a+i)*1.1,y=g.y+Math.sin(a+i)*1.1;if(frit(x,y)){e.maal=[x,y];break}}const m=e.maal||(e.maal=[e.x,e.y]);varsl(e,{x:m[0],y:m[1],r:2.3,skade:1.1})},slut(e){hop(e,...e.maal);brag(e,2.3)}},
  // to kopier, der falder for ét slag og kun gør lidt skade
  spejle:{v:.8,klip:'call',krav:e=>!G.foes.some(q=>q.spejl===e&&q.hp>0),start(e){},slut(e){for(let i=0;i<2;i++){const a=e.a+(i?2.1:-2.1),x=e.x+Math.cos(a)*3,y=e.y+Math.sin(a)*3;if(!frit(x,y))continue;const m=foe('skel',x,y,{awake:1,born:.3,set:{look:e.look||e.k,sc:.92*(e.sc||1)*(e.k==='stemme'?.62:1),tint:[.3,.12,.6,.55],spejl:e,hjaelp:1}});m.hp=m.max=e.max*.045;m.dmg=e.dmg*.4;m.spd=2.6}hop(e,G.p.x+rnd(-4,4),G.p.y+rnd(-4,4))}},
  // alt bliver mørkt undtagen få steder. Find lyset
  stilhed:{v:2.1,klip:'ring',start(e){const H_=[],r=G.rooms&&G.rooms.find(r=>e.x>=r.x&&e.x<r.x+r.w&&e.y>=r.y&&e.y<r.y+r.h)||{x:e.x-5,y:e.y-5,w:10,h:10};for(let i=0;i<60&&H_.length<3;i++){const x=rnd(r.x+1.2,r.x+r.w-1.2),y=rnd(r.y+1.2,r.y+r.h-1.2);if(frit(x,y)&&!H_.some(h=>dist(h,{x,y})<3.4))H_.push({x,y,r:1.35})}varsl(e,{form:'sikker',x:e.x,y:e.y,r:RUM+6,hul:H_,skade:1.9})},slut(e){SFX.boom();shake=Math.max(shake,18);ring(e.x,e.y,RUM+3,farve(e),lys(e),6,.8)},aaben:2.6}};
function straale(e,a,n){SFX.boom();shake=Math.max(shake,8);for(let i=0;i<n;i++){const q=a+i*TAU/n;for(const o of[-.12,.12])G.fx.push({bolt:1,x:e.x,y:e.y,x2:e.x+Math.cos(q)*(RUM+2),y2:e.y+Math.sin(q)*(RUM+2),l:.32,sd:i+o*9,c3:farve(e),lc:lys(e)})}}
const bossSig=(e,t)=>{if(t&&typeof tale==='function'&&G.area!=='bane')tale(e.name||e.T.n,PPL[e.T.ansigt||e.k]?e.T.ansigt||e.k:'',t,1,1)};
const bossDef=e=>window.laerBoss&&laerBoss(e)||BOSS[e.k]||BOSS.boss,bossFase=e=>{const F=bossDef(e).faser,h=e.hp/e.max;let f=0;F.forEach((q,i)=>{if(h<=q.ned)f=i});return f};
/* vælger næste angreb. Aldrig det samme to gange i træk, hvis der er andet at vælge */
bossPick=function(e,d){const D=bossDef(e),F=D.faser[e.fase||0],n=F.t.length;let k=null;for(let i=0;i<n;i++){const q=F.t[e.n++%n],T=TRAEK[q];if((!T.krav||T.krav(e,d))&&(q!==e.mode||i===n-1)){k=q;break}}
  bossAngreb(e,k||F.t.find(q=>!TRAEK[q].krav)||F.t[0])};
function bossAngreb(e,k){const T=TRAEK[k],g=G.p;e.mode=k;e.klip=T.klip;e.wm=e.wind=T.v*(window.gradVarsel?gradVarsel():1)*(H.dif>0?BOSS.regler.mareridt:1)*(1-.06*(e.fase||0));e.tele=0;T.start(e,g);ev('varsel',e)}
const strikeFoer=strike;strike=function(e,g,d){if(!e.T.boss)return strikeFoer(e,g,d);const T=TRAEK[e.mode];if(!T)return;e.sw=.2;T.slut(e,g);const D=bossDef(e);e.efter=T.aaben||D.aaben&&D.aaben[e.mode]||0};
const thinkFoer=think;think=function(e,dt){
  if(!e.T.boss)return thinkFoer(e,dt);
  const p=G.p,D=bossDef(e);
  if(e.awake&&!e.sagt){e.sagt=1;e.fase=0;bossSig(e,window.gensynOrd?gensynOrd(e,D.start):D.start)}
  if(e.uroer>0){e.uroer-=dt;e.hurt=0;e.wind=0;return}
  if(e.awake&&e.hp>0){const f=bossFase(e);if(f>(e.fase||0)){skift(e,f);return}}
  if(e.stag>0&&e.wind>0)ryd(e);
  if(e.loeb&&e.hp>0&&!(e.stag>0)){const L=e.loeb,s=L.v*dt,x=e.x,y=e.y;e.a=L.a;step(e,Math.cos(L.a)*s,Math.sin(L.a)*s,Math.min(.4,e.T.r));e.mv=1;L.l-=s;crush(e.x,e.y,1);if(!L.ramt&&dist(e,p)<1.35){L.ramt=1;hurt(e.dmg*1.2,e);if(!p.dead){const a=vinkel(e,p);p.push={x:Math.cos(a),y:Math.sin(a),t:.12}}}
    if(e.k==='demon'&&(L.sp=(L.sp||0)+s)>1.6){L.sp=0;ild(e.x,e.y,.8,2.4,e,.18)}
    const fast=Math.hypot(e.x-x,e.y-y)<s*.45;if(fast||L.l<=0){e.loeb=null;if(fast){brag(e,2);aabn(e,2.3)}else if(L.igen){e.cd=.1;e.a=vinkel(e,p);e.mode='';e.klip='raab';e.wm=e.wind=.6;e.mode='storm2';TRAEK.storm2.start(e,p)}else e.cd=.9}return}
  if(e.snur>0&&!(e.stag>0)){e.snur-=dt;const a=vinkel(e,p),s=e.spd*1.5*dt;step(e,Math.cos(a)*s,Math.sin(a)*s,Math.min(.4,e.T.r));e.a+=dt*14;e.mv=1;if((e.snurT-=dt)<=0){e.snurT=.4;SFX.swing();ring(e.x,e.y,2.6,farve(e),lys(e),1,.25);crush(e.x,e.y,2.4);if(dist(e,p)<2.6)hurt(e.dmg*.6,e)}if(e.snur<=0){e.snur=0;aabn(e,2)}return}
  const w=e.wind;thinkFoer(e,dt);
  if(w>0&&e.wind<=0&&!(e.stag>0)){e.cd=(window.gradPause?gradPause():1)*(BOSS.regler.ro+e.T.cd*.45)*D.faser[e.fase||0].cd+(e.mode==='klokker'||e.mode==='ildregn'?2.4:0);if(e.efter){aabnSnart(e,e.efter);e.efter=0}}
};
/* bossen er træt, når det store angreb er slut */
function aabnSnart(e,t){const m=G.zones.reduce((a,z)=>z.af===e?Math.max(a,z.l):a,0);e.cd=Math.max(e.cd,m+t+.3);snart(e,m+.08,()=>{if(!(e.uroer>0)&&!(e.stag>0))aabn(e,t)})}
const ryd=e=>{G.zones=G.zones.filter(z=>z.af!==e)};
function skift(e,f){const D=bossDef(e),F=D.faser[f],p=G.p;e.fase=f;e.uroer=BOSS.regler.skift;e.stag=0;e.wind=0;e.loeb=null;e.snur=0;e.n=0;e.efter=0;e.cd=.35;e.rk=0;e.steady=2;e.mode='raab';ryd(e);G.acts=G.acts.filter(a=>a.af!==e);G.shots=G.shots.filter(s=>s.mine);
  e.klip='raab';e.raab=(e.raab||0)+1;SFX.roar&&SFX.roar();slo=.3;shake=Math.max(shake,16);ring(e.x,e.y,5,farve(e),lys(e),1,.7);burst(e,26,[hex2(e),'#ffffff'],4.5,60);if(dist(e,p)<3.4&&!p.dead){const a=vinkel(e,p);p.push={x:Math.cos(a),y:Math.sin(a),t:.16}}
  bossSig(e,F.sig);ev('fase',e)}
/* urørlig under et faseskift */
const hitFoeFoer=hitFoe;hitFoe=function(e,...a){if(e.uroer>0){if(!(G.t-(e.uT||-9)<.35)){e.uT=G.t;say(e,'Urørlig','#cfc4ff',18,3)}return 0}
  if(e.spejl&&e.hp>0){e.hp=0;burst(e,12,['#b07bff','#ffffff'],3);slay(e);return 0}return hitFoeFoer(e,...a)};
/* kugler, der søger langsomt */
HOOK.push((t,d)=>{if(t==='kill'&&d.boss)G.shots=[]});
