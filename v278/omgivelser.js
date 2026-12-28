/* Askedyb: omgivelser, man kan bruge i kampen.
   Tønder og krukker med ladning ruller væk, når man slår til dem, og springer i luften. Revnede søjler og mure vælter væk fra den, der slår.
   Pigge, rødder, flammer og gejsere rammer alle, også fjenderne. Svage broer falder, når helten er ovre og fjenderne følger efter.
   Et tungt slag ved kanten sender en fjende i dybet. Tallene står i OMGIV i data.js. */
const LADET=OMGIV.spraeng,ladet=o=>o.k in LADET;
const omgTom=()=>({faelder:[],vaelt:[],broer:[],rul:[],brokker:[]});
const tael=(k,n=1)=>{if(G.area!=='bane')H.tael[k]=(H.tael[k]||0)+n};   // små tal, som mål på lang sigt kan bruge
const skub=(e,o,m,st={})=>{const d=dist(e,o)+.1;return hitFoe(e,m,(e.x-o.x)/d*.9,(e.y-o.y)/d*.9,st)};
const svid=(del,z,kraft)=>{const p=G.p;if(!p.dead&&p.hp>0){hurt(S.hp*del,null,'gulv');if(kraft)p.slow=Math.max(p.slow||0,kraft)}};

/* ---------- Tønder og krukker med ladning ---------- */
const smashO=smash;
smash=function(o,fra){if(!ladet(o))return smashO(o);if(o.gone)return;o.gone=1;GFX.skjul(o);SFX.smash('kasse');
  const q=OMGIV.rul,p=G.p,f=fra||p,d=dist(o,f),a=d>.05?Math.atan2(o.y-f.y,o.x-f.x):p.a,egen=f===p;
  G.omg.rul.push({k:o.k,x:o.x,y:o.y,a,v:egen?q.fart:q.anden,t:egen?q.tid:q.antaend,s:o.s,rul:0});if(G.combo.n)G.combo.t=Math.max(G.combo.t,2.6);ev('ladning',o)};
function brist(o){const L=LADET[o.k],p=G.p;SFX.boom();if(o.k==='frost'||o.k==='gift')SFX.smash('urn');shake=Math.max(shake,L.st.w>2?12:7);ring(o.x,o.y,L.r,L.c,L.lc,1,.42);burst(o,L.st.w>2?22:14,o.k==='krudt'?['#ffb050','#ff5a20','#4a4038']:o.k==='gift'?['#7aff4a','#3a8a2a']:['#bfe6ff','#7ad0ff'],4,25);
  G.fx.push({bolt:1,x:o.x,y:o.y,x2:o.x+.01,y2:o.y,l:.22,sd:1,c3:L.c,lc:L.lc});G.marks.push({x:o.x,y:o.y,r:L.r*.55,a:R()*TAU});GFX.stoev(o.x,o.y,L.r*.5);
  crush(o.x,o.y,L.r);let n=0;for(const e of omkring(o,L.r)){skub(e,o,L.mul,L.st);n++;if(L.frys&&!e.boss&&e.hp>0){e.frz=L.frys*(e.el||e.T.heavy?.5:1);e.wind=0;e.tele=0}}
  if(L.gren)chain(o,...L.gren,L.c);if(L.sky)G.zones.push({x:o.x,y:o.y,r:L.r,l:L.sky.l,m:L.sky.l,own:1,tick:.3,mul:L.sky.mul,c:L.c,st:{w:.1},d:5,giftsky:1});
  if(L.helt&&dist(p,o)<L.r*.72)svid(L.helt);tael('sprængt');if(n>2)tael('storbrag');ev('sprængt',{k:o.k,n});}

/* ---------- Søjler og mure, der kan vælte ---------- */
const crushO=crush;
crush=function(x,y,r,a,arc){const T=G.pots;let L=null;for(const o of T)if(!o.gone&&ladet(o)&&Math.abs(o.x-x)<r+.3&&Math.abs(o.y-y)<r+.3)(L=L||[]).push(o);
  if(L)for(const o of L)if(ramt(o,x,y,r,a,arc,.25))smash(o,{x,y});
  crushO(x,y,r,a,arc);for(const o of G.omg.vaelt)if(!o.f&&ramt(o,x,y,r,a,arc,o.mur?.8:.5))stoed(o,{x,y})};
function ramt(o,x,y,r,a,arc,m){const dx=o.x-x,dy=o.y-y,d=Math.hypot(dx,dy);if(d>r+m)return false;if(arc&&d>.5){let q=Math.abs(Math.atan2(dy,dx)-a)%TAU;if(q>Math.PI)q=TAU-q;if(q>arc)return false}return true}
function stoed(o,f,k=1){if(o.f||G.t-(o.sidst||-9)<.16)return;o.sidst=G.t;o.liv-=k;o.ryst=.3;SFX.crack();shake=Math.max(shake,3);burst(o,6,['#8d8478','#5a544c'],2.4,60);GFX.stoev(o.x,o.y,.5);if(o.liv<=0)vaelt(o,f)}
function vaelt(o,f){const K=OMGIV[o.k];let a=Math.atan2(o.y-f.y,o.x-f.x);if(o.mur){const n=o.a;a=Math.cos(a-n)>=0?n:n+Math.PI}   // muren falder den ene eller den anden vej
  o.f=1;o.fa=a;o.t=o.m=K.fald;G.zones.push({type:'tele',form:'linje',tavs:1,vaelt:1,x:o.x,y:o.y,a,r:K.l,b:K.b,l:K.fald,m:K.fald,c:[1,.6,.25],tynd:0});ev('vælter',o)}
function ned(o){const K=OMGIV[o.k],p=G.p,c=Math.cos(o.fa),s=Math.sin(o.fa),z={form:'linje',x:o.x,y:o.y,a:o.fa,r:K.l,b:K.b};o.f=2;for(const[i,j]of o.celler)G.g[j*N+i]=1;
  SFX.boom();SFX.crack();shake=Math.max(shake,13);let n=0;for(const e of G.foes)if(e.hp>0&&!e.friend&&e.born<=0&&inde(z,e,e.T.r)){n++;const d=(e.x-o.x)*-s+(e.y-o.y)*c;hitFoe(e,K.mul,-s*Math.sign(d)*.7,c*Math.sign(d)*.7,{w:3.2,stun:K.stun})}
  for(let i=.6;i<K.l;i+=1.1){const x=o.x+c*i,y=o.y+s*i;crushO(x,y,K.b);for(const q of G.pots)if(!q.gone&&ladet(q)&&dist(q,{x,y})<K.b+.2)smash(q,o);burst({x,y},5,['#8d8478','#5a544c','#3a3630'],2.6,15);GFX.stoev(x,y,K.b);if(at(x,y))G.omg.brokker.push({x:x+rnd(-.3,.3),y:y+rnd(-.3,.3),r:R()*6,s:rnd(.8,1.25)})}
  for(const q of G.omg.vaelt)if(q!==o&&!q.f&&inde(z,q,.5))stoed(q,o,9);   // den ene kan vælte den næste
  if(inde(z,p,-.1))svid(K.helt);GFX.brag(o,K.l,o.fa);tael('væltet');if(n>2)tael('storbrag');ev('væltet',{o,n})}

/* ---------- Fælder ---------- */
const nogen=(f,r)=>dist(G.p,f)<r&&!G.p.dead||G.foes.some(e=>e.hp>0&&e.awake&&e.born<=0&&!e.T.fly&&!e.friend&&dist(e,f)<r);
function faelde(f,dt){const K=OMGIV[f.k],p=G.p;f.t-=dt;if(f.st===0){if(f.t>0)return;
    if(f.k==='gejser'?dist(p,f)<9:f.k==='flamme'?dist(p,f)<10:nogen(f,K.r*.8)){f.st=1;f.t=K.varsel;if(f.k==='pigge'||f.k==='roedder')SFX.ui();const l={type:'tele',tavs:1,x:f.x,y:f.y,l:K.varsel,m:K.varsel};G.zones.push(f.k==='flamme'?{...l,form:'linje',a:f.a,r:K.l,b:K.b}:{...l,form:'cirkel',r:K.r})}return}
  if(f.st===1){if(f.t>0)return;f.st=2;f.t=K.oppe;f.n=0;if(dist(p,f)<11){f.k==='roedder'?SFX.smash('saek'):f.k==='pigge'?SFX.crack():SFX.boom();if(f.k==='gejser')shake=Math.max(shake,5)}if(f.k==='gejser')burst(f,18,['#ffb050','#ff5a20'],3,30);bid(f,K);return}
  if(f.k==='flamme'&&(f.n+=dt)>.33){f.n=0;bid(f,K)}if(f.t<=0){f.st=0;f.t=K.ro*(f.k==='flamme'||f.k==='gejser'?rnd(.8,1.2):1)}}
function bid(f,K){const p=G.p,z=f.k==='flamme'?{form:'linje',x:f.x,y:f.y,a:f.a,r:K.l,b:K.b}:{form:'cirkel',x:f.x,y:f.y,r:K.r};let n=0;
  for(const e of G.foes)if(e.hp>0&&!e.friend&&e.born<=0&&!(e.T.fly&&f.k!=='flamme'&&f.k!=='gejser')&&inde(z,e,e.T.r*.6)){n++;hitFoe(e,K.mul,0,0,{w:1.4,ally:1,stun:K.hold||0,burn:f.k==='flamme'||f.k==='gejser'?.3:0});if(e.hp<=0)tael('fælde')}
  crush(f.x,f.y,f.k==='flamme'?.1:K.r*.8);if(inde(z,p,.05))svid(K.helt,z,K.hold?.8:0);return n}

/* ---------- Svage broer ---------- */
const paaBro=(b,o,m=0)=>o.x>b.x-m&&o.x<b.x+b.w+m&&o.y>b.y-m&&o.y<b.y+b.h+m;
function broen(b,dt){const K=OMGIV.bro,p=G.p,her=paaBro(b,p,.32);if(her)b.over=G.t;
  if(b.st===0){if(!her&&b.over&&G.t-b.over<4&&G.t-b.over>K.vent*.3&&G.foes.some(e=>e.hp>0&&e.awake&&e.born<=0&&paaBro(b,e))){b.st=1;b.t=K.ryst;SFX.crack();shake=Math.max(shake,4)}return}
  b.t-=dt;if(b.st===1){if(her){b.st=0;return}if(b.t<=0){b.st=2;b.t=K.vaek;b.fald=0;SFX.boom();shake=Math.max(shake,11);let n=0;for(const e of[...G.foes])if(e.hp>0&&!e.boss&&!e.T.fly&&paaBro(b,e,.1)){n++;ud(e,b,'Faldt i dybet',K.elite)}
      for(const l of G.loot)if(paaBro(b,l)){const q=bred(b,l);l.x=q.x;l.y=q.y}for(const[x,y]of b.celler){G.g[y*N+x]=0;burst({x:x+.5,y:y+.5},4,['#8d8478','#5a544c'],1.5,5)}if(n){tael('bro');ev('bro',n)}G.flowT=0}return}
  if(b.st===2){b.fald+=dt;if(b.t<=0){b.st=3;b.t=.6;SFX.spin()}return}
  if(b.t<=0){b.st=0;b.over=0;for(const[x,y]of b.celler)G.g[y*N+x]=1;G.flowT=0;ring(b.x+b.w/2,b.y+b.h/2,2,[.4,.6,1],0x7a9aff,1,.4)}}
/* den bred, der er nærmest helten */
function bred(b,o){const p=G.p,E=b.lang?[{x:b.x-.6,y:b.y+b.h/2},{x:b.x+b.w+.6,y:b.y+b.h/2}]:[{x:b.x+b.w/2,y:b.y-.6},{x:b.x+b.w/2,y:b.y+b.h+.6}];return dist(E[0],p)<dist(E[1],p)?E[0]:E[1]}

/* ---------- Ud over kanten ---------- */
function ud(e,b,ord,elite,vx=0,vy=0){const dyr=e.el&&e.hp>0;if(dyr){const q=b?bred(b,e):e;e.x=q.x;e.y=q.y;e.kx=e.ky=0;const d=e.max*elite;e.hp-=d;say(e,fmt(d),'#9ad0ff',20,2.6,'Greb fat');if(e.hp>0){e.stun=Math.max(e.stun,1.2);e.wind=0;return}}
  const x=e.x,y=e.y;if(b){const q=bred(b,e);e.x=q.x;e.y=q.y}e.hp=0;say({x:e.x,y:e.y},ord,'#9ad0ff',17,1.6);slay(e);if(e.dead){e.x=x;e.y=y;e.fald=1;e.kx=e.ky=0;e.fx=vx;e.fy=vy;e.fz=b?0:1.6}}
kant=function(e){if(G.theme.sand||G.theme.klit&&G.area!=='kaempe')return false;const v=Math.hypot(e.kx,e.ky);if(v<OMGIV.kant.fart||e.boss||e.T.fly||e.passive||e.friend||e.falden>0)return false;const nx=e.kx/v,ny=e.ky/v,r=e.T.r+.22,x=e.x+nx*r,y=e.y+ny*r;
  if(at(x,y)!==0||at(x+nx*.4,y+ny*.4)!==0)return false;if(e.el&&G.t-(e.kantT||-9)<3)return false;e.kantT=G.t;GFX.gelaender(x,y);SFX.smash('kasse');burst({x,y},6,['#8d8478','#5a544c'],2,20);tael('kant');ud(e,null,'Ud over kanten',OMGIV.kant.elite,nx*Math.min(4.5,v*.6),ny*Math.min(4.5,v*.6));ev('kant',e);return e.hp<=0};
kantLig=function(c){if(G.theme.sand||G.theme.klit&&G.area!=='kaempe')return;const v=Math.hypot(c.kx,c.ky);if(v<4||c.boss||c.T.fly||c.fald)return;const nx=c.kx/v,ny=c.ky/v;if(at(c.x+nx*.45,c.y+ny*.45)===0&&at(c.x+nx*.85,c.y+ny*.85)===0){GFX.gelaender(c.x+nx*.5,c.y+ny*.5);c.fald=1;c.fx=nx*Math.min(4.5,v*.6);c.fy=ny*Math.min(4.5,v*.6);c.fz=1.6;c.kx=c.ky=0}};

/* ---------- Hvor tingene står ---------- */
function stil(){const O=G.omg=omgTom(),a=G.area,F=G.F||{};if(G.safe||a==='bane'||a==='kaempe'||a==='start')return a==='bane'?baneTing():0;
  const g=G.g,A={...OMGIV.antal,...(G.theme.trae?{vaelt:0}:{}),faelder:OMGIV.tidlig.reduce((n,[l,m])=>(F.lv||1)>=l?m:n,2)},optaget=[...G.chests,...(G.kampe?G.kampe.altre:G.shrines),...G.rooms.map(r=>({x:r.cx+.5,y:r.cy+.5,midt:1})),...G.npcs,...(G.gates||[]),...(G.things||[]),...(G.exit?[G.exit]:[]),...(G.way?[G.way]:[]),G.start||G.p,...(G.hs||[]),...(G.plads||[])];
  const fri=(x,y,r=1)=>{x|=0;y|=0;for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(at(x+i,y+j)!==1||iVand(x+i,y+j))return false;return true};
  const langt=(o,m,l=optaget)=>!l.some(q=>dist(q,o)<m),ting=()=>[...O.faelder,...O.vaelt,...O.broer.map(b=>({x:b.x+b.w/2,y:b.y+b.h/2}))];
  const punkt=(c,r0,r1,ok,n=24)=>{for(let i=0;i<n;i++){const b=R()*TAU,d=rnd(r0,r1),q={x:c.x+Math.cos(b)*d,y:c.y+Math.sin(b)*d};if(ok(q))return q}return null};
  // flokkene er dér, hvor kampene bliver
  const C=(G.kampe||[]).map(c=>({x:c.x,y:c.y}));if(!G.kampe)for(const e of G.foes)if(!e.boss&&!e.passive&&!C.some(c=>dist(c,e)<6))C.push({x:e.x,y:e.y});C.sort(()=>R()-.5);const slags=OMGIV.tema[a]||OMGIV.tema.kloster;
  // broerne først, for de skal ligge på bare gange
  if(!G.theme.klit)broSteder(O,A.broer,optaget);
  const fyr=q=>{const x=q.x,y=q.y,k=pick(slags);if(iVand(x,y)||![[.4,.4],[-.4,.4],[.4,-.4],[-.4,-.4]].every(([i,j])=>open(x+i,y+j))||O.broer.some(b=>paaBro(b,q,.8)))return 0;G.pots=G.pots.filter(o=>dist(o,q)>.6);G.pots.push({x,y,k,s:rnd(.95,1.1),r:R()*6});return 1};
  const nede=(G.gates||[]).filter(q=>!q.ud),veje=(G.gates||[]).filter(q=>q.ud);   // vejene ud af et land skal være åbne lige frem, og en væg må ikke stå foran en nedgang
  function soejle(c,r0,r1,kunSoejle){const mur=!kunSoejle&&R()<.35,q=punkt(c,r0,r1,q=>{q.x=(q.x|0)+.5;q.y=(q.y|0)+.5;if(!langt(q,2)||!langt(q,OMGIV.vej+(mur?1:0),veje)||!langt(q,mur?4:3,nede)||!langt(q,3.4,ting())||!langt(q,3.5,G.start?[G.start]:[]))return false;if(!mur)return fri(q.x,q.y);q.op=R()<.5;for(let i=-2;i<=2;i++)for(let j=-1;j<=1;j++)if(!open(q.x+(q.op?j:i),q.y+(q.op?i:j))||iVand(q.x+(q.op?j:i),q.y+(q.op?i:j)))return false;return true},40);if(!q)return;
    const X=q.x|0,Y=q.y|0,celler=mur?[-1,0,1].map(i=>q.op?[X,Y+i]:[X+i,Y]):[[X,Y]];for(const[i,j]of celler)g[j*N+i]=2;G.pots=G.pots.filter(o=>!celler.some(([i,j])=>Math.abs(o.x-i-.5)<.95&&Math.abs(o.y-j-.5)<.95));
    O.vaelt.push({k:mur?'mur':'soejle',mur,x:q.x,y:q.y,a:mur?q.op?0:Math.PI/2:0,celler,liv:OMGIV[mur?'mur':'soejle'].liv,f:0,t:0,r:R()*6})}
  if(G.boss&&!G.theme.trae)for(let i=0;i<2;i++)soejle(G.boss,3.2,4.8,1);
  for(const c of C){if(O.vaelt.length>=A.vaelt)break;if(R()<.5)soejle(c,1.6,3.6)}
  for(const e of G.foes)if(!open(e.x,e.y)){const w=punkt(e,.8,2.4,w=>fri(w.x,w.y,0),40);if(w){e.x=w.x;e.y=w.y}}
  let n=0;for(const c of C){if(n>=A.toender[1])break;if(R()>A.toender[0])continue;const q=punkt(c,1,2.6,q=>fri(q.x,q.y)&&langt(q,1.6)&&langt(q,3.4,G.start?[G.start]:[]));if(q){n+=fyr(q);if(R()<.4){const w=punkt(q,.9,1.5,w=>open(w.x,w.y)&&langt(w,1.4));if(w)n+=fyr(w)}}}
  if(G.boss){const b=G.boss;for(let i=0;i<A.boss;i++){const q=punkt(b,3,5,q=>fri(q.x,q.y)&&langt(q,1.5)&&!G.pots.some(o=>ladet(o)&&dist(o,q)<3));if(q)fyr(q)}}
  // fælder mellem flokkene, ikke lige der hvor man begynder
  const varm=/glod|hjerte|slagge/.test(a)||G.theme===THEMES.glod,groen=/skov|rede/.test(a);let v=0;
  for(const c of C){if(O.faelder.length>=A.faelder)break;if(R()<.45)continue;const k=varm&&R()<.6?'gejser':groen&&R()<.65?'roedder':'pigge',q=punkt(c,2,5,q=>{q.x=Math.round(q.x);q.y=Math.round(q.y);return![-.5,.5].some(i=>[-.5,.5].some(j=>iVand(q.x+i,q.y+j)))&&open(q.x-.5,q.y-.5)&&open(q.x+.5,q.y-.5)&&open(q.x-.5,q.y+.5)&&open(q.x+.5,q.y+.5)&&langt(q,2)&&langt(q,2.8,ting())&&langt(q,5,G.start?[G.start]:[])});if(q){O.faelder.push({k,x:q.x,y:q.y,st:0,t:rnd(0,2)});G.pots=G.pots.filter(o=>dist(o,q)>1.3)}}
  // flammer ud af væggen
  const V=[];for(let y=2;y<N-7;y++)for(let x=2;x<N-7;x++){if(g[y*N+x]!==1)continue;for(const[dx,dy]of[[1,0],[0,1]])if(at(x-dx,y-dy)===3&&!iVand(x,y)&&!iVand(x+1,y)&&!iVand(x,y+1)&&!iVand(x-1,y)&&!iVand(x,y-1)&&[1,2,3,4].every(i=>at(x+dx*i,y+dy*i)===1)&&!G.props.some(q=>/torch|arch/.test(q.m)&&Math.hypot(q.x-x-.5,q.y-y-.5)<1.1))V.push({x:x+.5-dx*.45,y:y+.5-dy*.45,a:dx?0:Math.PI/2})}
  V.sort(()=>R()-.5);for(const q of V){if(v>=2||O.faelder.length>=A.faelder+2)break;if(!langt(q,2.5)||!langt(q,3.5,ting())||!langt(q,6,G.start?[G.start]:[])||!C.some(c=>dist(c,q)<8))continue;O.faelder.push({k:'flamme',x:q.x,y:q.y,a:q.a,st:0,t:rnd(0,3)});v++}
}
/* en svag bro er de tre midterste felter af en gang med tomrum på begge sider */
function broSteder(O,max,optaget){const g=G.g,L=[];
  for(let y=3;y<N-9;y++)for(let x=3;x<N-9;x++)for(const lang of[1,0])for(const w of[2,3]){const f=(i,j)=>at(lang?x+i:x+j,lang?y+j:y+i);let ok=f(0,-1)===0&&f(0,w)===0;for(let i=0;i<5&&ok;i++){if(f(i,-1)!==0||f(i,w)!==0)ok=false;for(let j=0;j<w&&ok;j++)if(f(i,j)!==1)ok=false}if(ok)L.push({x:lang?x+1:x,y:lang?y:y+1,w:lang?3:w,h:lang?w:3,lang})}
  L.sort(()=>R()-.5);for(const b of L){if(O.broer.length>=max)break;const m={x:b.x+b.w/2,y:b.y+b.h/2};if(optaget.some(q=>dist(q,m)<3.6)||O.broer.some(q=>dist({x:q.x+q.w/2,y:q.y+q.h/2},m)<9)||G.props.some(q=>paaBro(b,q,.3))||!G.kampe&&G.foes.some(e=>paaBro(b,e,1)))continue;
    b.celler=[];for(let j=0;j<b.h;j++)for(let i=0;i<b.w;i++)b.celler.push([b.x+i,b.y+j]);G.pots=G.pots.filter(o=>!paaBro(b,o,.4));Object.assign(b,{st:0,t:0,over:0,fald:0});O.broer.push(b)}
  G.svag=O.broer.length?new Set(O.broer.flatMap(b=>b.celler.map(([x,y])=>y*N+x))):null}
/* prøvebanen har én af hver, og de kommer igen */
function baneTing(){const O=G.omg;O.igen=0;for(const[x,y,k]of[[17.5,19.5,'krudt'],[27.5,18,'frost'],[17.5,24.5,'lyn'],[26.5,25.8,'gift']])if(open(x,y)){G.pots=G.pots.filter(o=>dist(o,{x,y})>.6);G.pots.push({x,y,k,s:1,r:1})}
  O.vaelt.push({k:'soejle',x:20.5,y:18.5,a:0,celler:[[20,18]],liv:OMGIV.soejle.liv,f:0,t:0,r:1});G.g[18*N+20]=2;O.faelder.push({k:'pigge',x:24,y:25,st:0,t:0});G.svag=null}

G.omg=omgTom();
const baseO=base;base=function(a,f){baseO(a,f);G.omg=omgTom();G.svag=G.kampe=null};
HOOK.push((t,d)=>{
  if(t==='build'){if(!G.kampe)return stil();const r=R;R=rng(G.area.length*97+G.f*13+7);try{stil()}finally{R=r}return}   // de håndtegnede etager er ens hver gang
  if(t!=='tick'||G.mode!=='play'||!G.omg)return;const O=G.omg;
  for(const o of O.rul){o.t-=d;const x=o.x+Math.cos(o.a)*o.v*d,y=o.y+Math.sin(o.a)*o.v*d;o.rul+=o.v*d/.3;const fri=at(x,y)===1&&!O.vaelt.some(q=>q.f<2&&dist(q,{x,y})<(q.mur?1:.6));if(fri){o.x=x;o.y=y}else if(o.v>1)o.t=Math.min(o.t,0);else o.v=0;
    if(o.t<=0||o.v>5&&G.foes.some(e=>e.hp>0&&!e.friend&&e.born<=0&&dist(e,o)<e.T.r+.45)){o.slut=1;brist(o)}}
  if(O.rul.length)O.rul=O.rul.filter(o=>!o.slut);
  for(const o of[...O.vaelt])if(o.f===1&&(o.t-=d)<=0)ned(o);else if(o.ryst>0)o.ryst-=d;
  for(const f of O.faelder)if(f.st||dist(f,G.p)<13)faelde(f,d);for(const b of O.broer)broen(b,d);
  // også fjendernes store slag tænder tønder og vælter søjler
  for(const z of G.zones)if(!z.own&&!z.tavs&&z.dmg&&z.l<=d&&z.l>0&&(z.type==='tele'||z.blast)){for(const o of G.pots)if(!o.gone&&ladet(o)&&(z.form?inde(z,o,.2):dist(o,z)<z.r+.2))smash(o,z);for(const o of O.vaelt)if(!o.f&&(z.form?inde(z,o,.3):dist(o,z)<z.r+.3))stoed(o,z,9)}
  if(G.area==='bane'&&(O.vaelt.some(q=>q.f===2)||O.rul.length||G.pots.some(o=>o.gone&&ladet(o)))&&(O.igen+=d)>7&&!O.rul.length&&dist(G.p,{x:20.5,y:18.5})>1.2){G.pots=G.pots.filter(o=>!o.gone&&!ladet(o));G.omg=omgTom();baneTing();G.fresh=2}
});
