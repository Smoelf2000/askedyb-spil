/* Askedyb: kampfølelse. Vaklen, parade, ultimative evner, ting der kan smadres, og prøvebanen. Tallene står i BAL, GUARD, ULT og LOOT i data.js. */

/* ---------- Vægt i slagene ---------- */
let slo=0,biteT=-9;                       // slo: sekunder med langsom tid
/* hele spillet står kun stille ved de helt store øjeblikke og aldrig to gange lige efter hinanden. Ellers er det kun den, der bliver ramt, der fryser (e.frz) */
const bite=s=>{if(G.t-biteT<.4&&G.t>=biteT)return;biteT=G.t;stop=Math.max(stop,s)};
const charge=n=>{if(H.lvl>=ULT[H.cls].lv&&!(G.p.ulT>0)&&!(G.p.vejU>0)&&!G.p.form)H.ult=Math.min(100,(H.ult||0)+n*(S.pw.has('utaalmodig')?1.6:1)*(har('kamp',20)?1.3:1))};
/* Hvert slag har en vægt. Når de er tunge nok tilsammen, vakler fjenden og mister sit slag. Bagefter står den fast et øjeblik og når at slå igen */
function rock(e,w){
  if(e.hp<=0||e.stag>0||e.steady>0||e.passive)return;e.rk=(e.rk||0)+w;if(e.rk<e.ro)return;const V=BAL.vakl;
  e.rk=0;e.wind=0;e.tele=0;e.stag=e.stagM=e.boss?V.boss:V.t;e.steady=e.stag+(e.boss?V.bossRo:V.ro*(e.el?V.el:1));e.cd=Math.max(e.cd,e.stag+.1);
  if(e.boss){say(e,'Åben!','#ffd75e',28,3.4);SFX.crack();slo=.35;shake=Math.max(shake,12);ring(e.x,e.y,2.6,[1,.7,.2],0xffc060,6,.5);ev('open',e)}else if(e.T.heavy||e.el){SFX.crack();burst(e,8,e.T.gore,3,60)}
}
/* kun nogle få må slå på samme tid. Resten går i ring og venter. Skytter har deres egen grænse, så en hel flok ikke sigter samtidig */
const myTurn=e=>{let n=0,s=0;for(const o of G.foes)if(o.wind>0&&!o.boss){n++;if(o.T.range)s++}return n<BAL.tur[H.dif||0]+(window.gradTur?gradTur():0)&&!(e&&e.T.range&&s>=BAL.skytter)};

/* ---------- Forsvar ---------- */
function guard(){
  const p=G.p,g=GUARD[H.cls];if(p.dead||G.safe)return true;if(p.guardCd>0||p.guard>0||p.dash>0||p.ulT>0)return false;
  p.spin=0;p.atk=0;p.cd=0;p.hitDone=1;p.cast=0;p.lg=null;p.guard=p.guardM=g.t;p.okd=0;p.guardCd=p.guardCM=(G.free?.6:g.cd)*(1-S.cdr/100);aim(target(3.5));SFX.guard();ev('guard');return true;
}
/* et slag rammer, mens man er dækket. Giver den skade, der slipper igennem */
function parry(d,from){
  const p=G.p,g=GUARD[H.cls],fine=p.guardM-p.guard<=g.fine;
  if(!p.okd){p.okd=1;p.guardCd=p.guardCM=(G.free?.3:g.ok)*(1-S.cdr/100);p.mp=Math.min(S.mp,p.mp+(fine?14:7));charge(BAL.ult.parade*(fine?1.6:1));
    say(p,fine?'Perfekt!':'Pareret',fine?'#ffe9a8':'#cfe0ff',fine?25:19,2.5);SFX.parry(fine);ring(p.x,p.y,g.r,fine?[1,.8,.4]:C.fxc,fine?0xffd080:C.lc,6,.4);burst(p,fine?18:9,['#fff','#ffe0a0',C.col],4,60);shake=Math.max(shake,fine?9:5);bite(.05);if(fine)slo=.2;
    for(const e of[...G.foes]){const q=dist(e,p);if(e.hp<=0||e.friend||e!==from&&q>g.r+e.T.r||q>4)continue;if(!e.boss)e.steady=0;hitFoe(e,g.mul*(fine?2:1),(e.x-p.x)/(q+.1)*(g.push||.8),(e.y-p.y)/(q+.1)*(g.push||.8),{w:e.boss?fine?14:7:99})}
    ev('parry',fine)}
  return fine?0:d*(1-g.cut);
}
/* et skud, der bliver slået tilbage */
function turnShot(s){
  let b=null,m=9;for(const e of G.foes)if(e.hp>0&&!e.friend){const d=dist(e,s);if(d<m){m=d;b=e}}const v=Math.max(9,Math.hypot(s.vx,s.vy)*1.4),a=b?Math.atan2(b.y-s.y,b.x-s.x):Math.atan2(-s.vy,-s.vx);
  parry(0,null);Object.assign(s,{mine:1,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1.6,mul:1.8,cc:C.fxc,lc:C.lc,st:{w:2.5},hit:null,basic:0,aoe:0,pierce:0});
}

/* ---------- Ultimativ evne ---------- */
function runActs(dt){for(const a of G.acts)a.t-=dt;for(const a of G.acts)if(a.t<=0&&!a.x){a.x=1;a.f()}G.acts=G.acts.filter(a=>!a.x)}
function wave(o,r,m,st,t=6){ring(o.x,o.y,r,C.fxc,C.lc,t,.5);SFX.boom();crush(o.x,o.y,r);for(const e of[...G.foes]){const d=dist(e,o);if(e.hp>0&&d<r+e.T.r)hitFoe(e,m,(e.x-o.x)/(d+.1),(e.y-o.y)/(d+.1),st)}}
function ultimate(){
  const p=G.p,u=ULT[H.cls];if(p.dead||G.safe)return true;if(p.ulT>0||p.dash>0)return false;
  if(!G.free){if(H.lvl<u.lv){say(p,'Åbner på niveau '+u.lv,'#c9b0ff',17);return true}if((H.ult||0)<100){say(p,'Ikke klar endnu','#c9b0ff',17);return true}}
  if(!G.foes.some(e=>e.hp>0&&!e.friend&&dist(e,p)<(u.r>3?u.r:7))){ingen('s3');return true} // ingen at ramme: den bliver ikke brugt op
  H.ult=0;p.spin=0;p.guard=0;p.atk=0;p.hitDone=1;p.lg=null;SFX.ult();slo=.3;shake=Math.max(shake,14);ev('ult');
  if(ULTF[u.use]){ULTF[u.use](p,u);return true}
  if(u.use==='waves'){p.ulT=.5;p.cast=.6;heal(S.hp*u.heal);u.waves.forEach(([r,m],i)=>G.acts.push({t:.12+i*u.every,f(){if(p.dead)return;shake=Math.max(shake,14+i*3);wave(p,r,m,{w:5,stun:1.1})}}));return true}
  if(u.use==='fall'){p.ulT=.5;p.cast=.7;for(let i=0;i<u.num;i++)G.rain.push({t:.25+i*u.every,x:p.x+rnd(-1,1)*4.5,y:p.y+rnd(-1,1)*4.5,r:u.r,m:u.mul,delay:.3,c:[1,.4,.1],lc:0xff6a20,st:{burn:.3,w:2},home:i%4<3});return true}
  // skygger: helten springer fra fjende til fjende
  const at0={x:p.x,y:p.y},n=new Map(),near=()=>G.foes.filter(e=>e.hp>0&&!e.friend&&e.born<=0&&dist(e,at0)<u.r),end=()=>{G.acts=[];p.ulT=.12;G.focus=null;shake=Math.max(shake,16);wave(p,u.endR,u.end,{w:6})};
  p.ulT=u.hits*u.every+.6;G.focus=at0;for(const e of near()){e.stun=Math.max(e.stun,p.ulT);e.wind=0;e.tele=0}
  for(let i=0;i<u.hits;i++)G.acts.push({t:.18+i*u.every,f(){
    const e=near().sort((a,b)=>(n.get(a)||0)-(n.get(b)||0)||dist(a,p)-dist(b,p))[0];if(!e)return end();n.set(e,(n.get(e)||0)+1);
    const x0=p.x,y0=p.y,a=R()*TAU;for(const q of[a,a+2,a+4,null]){const x=e.x+(q===null?0:Math.cos(q)*(.75+e.T.r)),y=e.y+(q===null?0:Math.sin(q)*(.75+e.T.r));if(open(x-.28,y-.28)&&open(x+.28,y-.28)&&open(x-.28,y+.28)&&open(x+.28,y+.28)){p.x=x;p.y=y;break}}
    p.a=Math.atan2(e.y-p.y,e.x-p.x);p.atk=p.cdm=.2;p.n++;p.swing=1;p.big=0;p.hitDone=1;G.fx.push({bolt:1,x:x0,y:y0,x2:p.x,y2:p.y,l:.28,sd:i,c3:C.fxc,lc:C.lc});SFX.swing();crush(p.x,p.y,1);
    hitFoe(e,u.mul,Math.cos(p.a)*.3,Math.sin(p.a)*.3,{w:.9})}});
  G.acts.push({t:.3+u.hits*u.every,f:end});return true;
}

/* ---------- Ting, der kan smadres ---------- */
function heap(cx,cy,n,kinds,r){for(let i=0;i<n;i++){const x=cx+(i?rnd(-.95,.95):0),y=cy+(i?rnd(-.95,.95):0),k=pick(kinds);
  if(r&&(x<r.x+.3||y<r.y+.3||x>r.x+r.w-.3||y>r.y+r.h-.3)||![[.3,.3],[-.3,.3],[.3,-.3],[-.3,-.3]].every(([a,b])=>open(x+a,y+b))||G.pots.some(o=>dist(o,{x,y})<.56))continue;G.pots.push({x,y,k,s:rnd(.88,1.14),r:R()*6})}}
function smash(o){
  if(o.gone)return;o.gone=1;GFX.smash(o);SFX.smash(o.k);shake=Math.max(shake,2.5);if(G.combo.n)G.combo.t=Math.max(G.combo.t,2.6);if(G.area==='bane')return;
  H.smashed=(H.smashed||0)+1;ev('smash',o);if(H.smashed===1)drop(o,{gold:ri(5,9)});else spill(o,'skrald');
}
/* alt i en cirkel, eller i et udsnit af den, går i stykker */
function crush(x,y,r,a,arc){for(const o of G.pots)if(!o.gone){const dx=o.x-x,dy=o.y-y;if(Math.abs(dx)>r+.3||Math.abs(dy)>r+.3)continue;const d=Math.hypot(dx,dy);if(d>r+.25)continue;if(arc&&d>.5){let q=Math.abs(Math.atan2(dy,dx)-a)%TAU;if(q>Math.PI)q=TAU-q;if(q>arc)continue}smash(o)}}
const nearPot=r=>{let b=null;for(const o of G.pots)if(!o.gone){const d=dist(o,G.p);if(d<r){r=d;b=o}}if(G.omg)for(const o of G.omg.vaelt)if(!o.f){const d=dist(o,G.p)-(o.mur?.7:.3);if(d<r){r=d;b=o}}return b};
/* man glider uden om tingene og går ikke igennem dem. Kommer man ingen vegne, sparker helten dem i stykker */
function bump(p,dt=0,l=0){let ramt=null;
  for(const o of G.pots)if(!o.gone){const dx=p.x-o.x,dy=p.y-o.y;if(Math.abs(dx)>.58||Math.abs(dy)>.58)continue;const d=Math.hypot(dx,dy);if(d>=.58||d<.01)continue;if(d>=.52){ramt=ramt||o;continue}
    const nx=dx/d,ny=dy/d,mx=Math.cos(p.mdir),my=Math.sin(p.mdir),q=nx*my-ny*mx,s=q>=0?1:-1,g=Math.min(.52-d,l)*(Math.abs(q)>.15?.8:.55);ramt=o;
    for(const k of[s*g,-s*g*.6,0]){const x=o.x+nx*.52-ny*k,y=o.y+ny*.52+nx*k;if(fri4(x,y)&&!rundVed(x,y)){p.x=x;p.y=y;break}}}
  if(!dt)return;const k=p.skub;if(!ramt){if(k&&(k.fri+=dt)>.4)p.skub=null;return}
  if(!k||Math.hypot(p.x-k.x,p.y-k.y)>.6){p.skub={x:p.x,y:p.y,t:0,fri:0};return}k.fri=0;if((k.t+=dt)>BAL.loeb.spark){p.skub=null;smash(ramt)}}

/* ---------- Prøvebanen: her tæller intet med ---------- */
function arena(){
  base('bane',0);const g=G.g=new Uint8Array(N*N),room=G.room=new Uint8Array(N*N),r={x:14,y:15,w:17,h:13,cx:22,cy:21,hall:1};G.rooms=[r];
  for(let y=r.y;y<r.y+r.h;y++)for(let x=r.x;x<r.x+r.w;x++){g[y*N+x]=1;room[y*N+x]=1}for(let y=r.y-1;y<r.y+r.h;y++)g[y*N+r.x-1]=3;for(let x=r.x-1;x<r.x+r.w;x++)g[(r.y-1)*N+x]=3;
  const P=(m,x,y,o={})=>G.props.push({m,x,y,r:0,...o}),lamp=(x,y,o={})=>{G.lamps.push({x,y,...o});G.lights.push({x,y,r:o.lr||7,i:o.li||1.1,c:o.cold?'cold':'warm'})};
  for(const[x,y]of[[14,15],[30,27],[30,15],[14,27]]){g[y*N+x]=2;P('brazier',x+.5,y+.5);lamp(x+.5,y+.5,{cold:x===30&&y===15||x===14&&y===27})}
  for(const x of[17,20,23,26]){const bue=x===17||x===26;P(bue?'arch':'torch',x+.5,15,{h:bue?0:1.35});if(!bue)lamp(x+.5,15.22,{h:1.5,s:.62,lr:5.5,li:.85})}for(let y=18;y<27;y+=3){P('torch',14,y+.5,{r:Math.PI/2,h:1.35});lamp(14.22,y+.5,{h:1.5,s:.62,lr:5.5,li:.85})}
  G.lights.push({x:22.5,y:21.5,r:9,i:.7,c:'warm'});bringPots();G.start={x:22.5,y:21.5};player(22.5,21.5,-.8);ev('build');G.goal=['Prøvebanen','Intet tæller med her'];
}
const bringPots=()=>{G.pots=G.pots.filter(o=>!o.gone);const r=G.rooms[0];for(const[x,y]of[[15.5,17],[18,26.6],[29.4,19],[22,16.4],[29.3,25.5]])heap(x,y,4,JUNK.bane,r)};
/* henter fjender frem på prøvebanen */
const WAVES={skel:['Sjæleløse',['skel','skel','skel','skel']],imp:['Edderkopper',['imp','imp','imp','imp','imp','imp']],skyt:['Skytter',['cult','cult','archer','archer']],brute:['Gravvogter',['brute','skel','skel']],el:['Udvalgt',['*skel','skel','imp','imp']],boss:['Morvar',['boss']]};
function summon(k){for(const n of WAVES[k][1]){const el=n[0]==='*',t=el?n.slice(1):n;for(let i=0;i<20;i++){const a=R()*TAU,d=rnd(3.4,5.5),x=G.p.x+Math.cos(a)*d,y=G.p.y+Math.sin(a)*d;if(!open(x,y))continue;const e=foe(t,x,y,{awake:1,born:.6,el});if(FOES[t].boss){G.boss=e;music('boss');SFX.roar()}break}}}
