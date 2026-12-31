/* DREADKNELL: enkelte fjender og par på de lange stræk ude i landene, mellem flokkene.
   Strejfere går rundt på en lille rute, til de får øje på helten. Par står ved noget, man alligevel går hen til: en kiste, en helligdom, en grav eller en bunke krukker.
   I nogle lande ligger parret gemt og rejser sig, når man kommer nær (rejs).
   De fylder de største huller først og holder altid afstand til flokkene, så der stadig er plads at flygte på, og er helten i forvejen i kamp, bliver de væk (vaegring).
   De står i G.foes, men aldrig i G.flokke. Et nyt land skal have en post i STREJF.land. Prøves i tools/t-strejf.js */
const STREJF={antal:8,par:4,alene:.68,        // strejfere (steder), par, og hvor tit en strejfer går alene
  flok:18,rute:15.5,egne:15,ting:9,start:15,sted:13,parLuft:16.5,   // felter til flokke, fra ruten til flokke, til andre små, til porte og folk, til indgangen, til landets steder, og fra et par til andre fjender
  gang:.42,hvil:[1.2,4],syn:42,xp:.65,rejs:6.2,kamp:[3,13],
  land:{mark:{gaar:['skel','skel','imp'],par:['skel','skel'],ved:/^(grav|kors|tomb)$/,rejs:1},skov:{gaar:['imp','wraith','imp'],par:['imp','imp'],ved:/^(stub|svamp)$/},
    slagge:{gaar:['skel','imp'],par:['imp','imp'],ved:/^(anvil|tomb)$/},kyst:{gaar:['druknet','krabbe'],par:['krabbe','krabbe'],ved:/^(baad|Q_spant)$/,rejs:1},
    vidde:{gaar:['rimulv'],par:['rimulv','rimulv'],ved:/^Q_krystal$/},oerken:{gaar:['skarab','mumie'],par:['mumie','skarab'],ved:/^(obelisk|kolos|Q_spant)$/,rejs:1},
    lund:{gaar:['loevkryb','skovaand'],par:['loevkryb','loevkryb'],ved:/^(stub|svamp)$/},mose:{gaar:['mosefolk','lygtemand'],par:['mosekrabbe','mosefolk'],ved:/^(stub|pil)$/,rejs:1},
    vindeby:{gaar:['byboer','sodkryb'],par:['byboer','byboer'],ved:/^(vogn|broend|bod.*)$/},tinder:{gaar:['klippeulv','krystalkryb'],par:['krystalkryb','krystalkryb'],ved:/^krystal_/,rejs:1}}};
const strejfVent=()=>rolig()||trinRo()&&!landTrin();   // en ny helt får først landet i ro
/* en lille fjende af den slags, landet har. Den giver lidt mindre erfaring, så de ekstra fjender ikke løfter helten for hurtigt. Bærer helten havets krone (valg.js), bøjer den hovedet som de andre druknede */
function strejfFjende(k,c,o={}){const lv=G.lv;G.lv=c.lv=c.lv||niveau(c,LANDPORT());try{const e=foe(k,c.x,c.y,o);e.T={...e.T,xp:e.T.xp*STREJF.xp};e.lv=c.lv;e.strejf=1;if(k==='druknet'&&G.area==='kyst'&&(H.ch||{}).h6==='krone')e.passive=e.bukker=1;return e}finally{G.lv=lv}}
/* alt det, de små skal holde sig fra */
function strejfFast(){const V=(VIDDER[G.area]||{steder:[]}).steder,L=[];for(const q of[...G.gates,G.way,...G.npcs,...G.things,...G.plads,...G.markers,...(G.fiskS||[]),...(G.lysU||[]),G.valgsted,G.valgGemt,G.gaade,G.vaette,G.ritual,G.stjerne,G.sover,G.drille&&G.drille.k,G.blod,G.ildU,G.ildU&&G.ildU.m,G.handler])if(q&&isFinite(q.x))L.push([q.x,q.y,STREJF.ting]);
  for(const s of V)L.push([s.x+.5,s.y+.5,STREJF.sted]);for(const q of Object.values((H.ryddet||{})[G.area]||{}))L.push([q[0],q[1],STREJF.sted]);return L}   // en lysning, helten har befriet, bliver ved med at være fredelig
/* fra er, hvor langt der skal være til helten: ved ankomsten indgangens afstand, og ellers uden for det, man kan se */
function strejfByg(fra=STREJF.start){const D=STREJF.land[G.area],s=STREJF;if(!D||!G.land||!G.vejAf||!G.naas)return;const del=(trinRo()?.5:1)*(1-.5*Math.min(1,Object.keys((H.ryddet||{})[G.area]||{}).length/G.rooms.length)),F=strejfFast(),n0=G.foes.length;
  const flokke=G.flokke.filter(f=>(f.foes||[]).some(e=>e.hp>0)||!f.foes),andre=G.foes.filter(e=>e.hp>0),smaa=[],luft=(c,l)=>Math.min(99,...flokke.map(f=>dist(f,c)-l),...andre.map(e=>dist(e,c)-l+3),...smaa.map(q=>dist(q,c)-s.egne)),
    fri=(c,l,t=0)=>naa(c.x,c.y)&&!iVand(c.x,c.y)&&dist(G.start,c)>=s.start&&dist(G.p||G.start,c)>=fra&&!F.some(([x,y,r])=>Math.hypot(x-c.x,y-c.y)<r-t)&&luft(c,l)>=0;
  // par ved ting: først kister og helligdomme, så det, landet er fuldt af
  const V=[];const til=(L,m)=>{L=L.filter(o=>!o.open);for(let t=0,n=0;t<L.length*2&&n<m&&V.length<Math.round(s.par*del);t++){const o=L[R()*L.length|0],c={x:o.x,y:o.y};if(V.some(v=>dist(v,c)<s.egne)||G.vejAf[(c.y|0)*N+(c.x|0)]<4||dist(G.start,c)<s.start||dist(G.p||G.start,c)<fra||F.some(([x,y,r])=>Math.hypot(x-c.x,y-c.y)<r)||luft(c,s.parLuft)<0)continue;V.push(c);smaa.push(c);n++}};
  til([...G.chests,...G.shrines],2);til(G.props.filter(o=>D.ved.test(o.m)&&o.x>1&&o.y>1&&o.x<N-1&&o.y<N-1),1);til(G.pots,4);
  G.strejfG=[];for(const c of V){const P=[];for(let i=0,t=0;i<D.par.length&&t<40;t++){const a=R()*TAU,r=rnd(1.5,2.8),q={x:c.x+Math.cos(a)*r,y:c.y+Math.sin(a)*r};if(!naa(q.x,q.y)||iVand(q.x,q.y)||P.some(o=>dist(o,q)<1.1))continue;q.k=D.par[i++];P.push(q)}if(!P.length)continue;
    if(D.rejs)G.strejfG.push({x:c.x,y:c.y,P});else for(const q of P)strejfFjende(q.k,q).a=Math.atan2(q.y-c.y,q.x-c.x)}
  // strejferne: det største hul først
  for(let i=0;i<Math.round(s.antal*del);i++){let b=null,bl=-1;for(let t=0,n=0;t<900&&n<14;t++){const c={x:ri(5,N-6)+.5,y:ri(5,N-6)+.5};if(!fri(c,s.flok))continue;n++;const l=luft(c,s.flok);if(l>bl){bl=l;b=c}}if(!b)break;smaa.push(b);
    const rute=[b];for(let t=0;t<60&&rute.length<4;t++){const q=rute[rute.length-1],a=R()*TAU,r=rnd(4,8),c={x:q.x+Math.cos(a)*r,y:q.y+Math.sin(a)*r};if(naa(c.x,c.y)&&!iVand(c.x,c.y)&&walkable(q,c)&&dist(c,b)<10&&dist(G.start,c)>=s.start&&!F.some(([x,y,r])=>Math.hypot(x-c.x,y-c.y)<r-2)&&![...flokke].some(f=>dist(f,c)<s.rute)&&!andre.some(e=>dist(e,c)<s.rute-3))rute.push(c)}
    const k=pick(D.gaar),e=strejfFjende(k,{x:b.x,y:b.y});e.rute=rute;e.ri=0;e.vent=rnd(0,2);if(R()>s.alene){const p=taet(b,1.4);const q=strejfFjende(k,{x:p.x,y:p.y,lv:e.lv});q.foelg=e}}
  G.nFoes=(G.nFoes||0)+G.foes.length-n0}
/* gangen: kun når de er i fred og så tæt på, at man kan se dem. Stedet, de kom til, er deres hjem, så de går videre derfra, når helten slap væk */
const thinkSt=think;think=function(e,dt){thinkSt(e,dt);if(!e.strejf||e.awake||e.slip||e.hp<=0||e.born>0||e.frz>0||e.stag>0||e.stun>0||!(e.rute||e.foelg)||dist(e,G.p)>STREJF.syn)return;
  let m;if(e.rute){if(e.rute.length<2)return;if(e.vent>0){e.vent-=dt;return}m=e.rute[e.ri];if(dist(e,m)<.5||(e.fast||0)>1.5){e.ri=(e.ri+(e.vej||1));if(e.ri<0||e.ri>=e.rute.length){e.vej=-(e.vej||1);e.ri+=e.vej*2}e.vent=rnd(...STREJF.hvil);e.fast=0;return}}
  else{m=e.foelg;if(m.hp<=0||m.awake||dist(e,m)<1.5||dist(e,m)>12)return}
  const x=e.x,y=e.y,d=dt*STREJF.gang;move(e,m.x-x,m.y-y,d);e.fast=Math.hypot(e.x-x,e.y-y)<e.spd*d*.3?(e.fast||0)+dt:0;e.hjem={x:e.x,y:e.y}};
/* er helten allerede i kamp med flere, kommer der ikke en til, bare fordi flugten gik forbi den */
const vaegring=e=>{let n=0;for(const o of G.foes)if(o.awake&&o.hp>0&&!o.passive&&!o.friend&&!o.strejf&&dist(o,G.p)<STREJF.kamp[1])n++;return n>=STREJF.kamp[0]};
const traengSt=window.traengsel;window.traengsel=(e,d)=>e.strejf&&d>2.4&&vaegring(e)||traengSt(e,d);
HOOK.push((t,d)=>{
  if(t==='build'){G.strejfG=null;G.strejfV=0;if(!G.land||!STREJF.land[G.area])return;if(strejfVent())G.strejfV=1;else strejfByg();return}
  if(t!=='tick'||!G.land||G.mode!=='play'||!G.p||G.p.dead)return;
  if(G.strejfV&&(G.strejfV+=d)>3){G.strejfV=1;if(!strejfVent()){G.strejfV=0;strejfByg(20)}}   // landet er åbnet, mens man er i det
  const L=G.strejfG;if(L&&L.length)for(const c of L){if(c.op||dist(c,G.p)>STREJF.rejs||!los(c,G.p)||vaegring())continue;c.op=1;SFX.swing(0,1);for(const[i,q]of c.P.entries()){if(!open(q.x,q.y)||dist(q,G.p)<1)continue;strejfFjende(q.k,q,{awake:1,born:.7+i*.25});ring(q.x,q.y,1.1,[.7,.6,.45],0xc0a070,1,.5)}G.strejfG=L.filter(o=>!o.op)}});
