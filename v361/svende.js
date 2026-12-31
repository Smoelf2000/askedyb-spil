/* Askedyb: følgesvende. Man finder dem i verden, vælger én i lejren, og giver dem udstyr i deres egen fane.
   En svend er en fælle (G.allies) med sine egne tal: skaden kommer fra svendens eget våben, ikke fra heltens. Tallene står i SVENDE og SVREG i data.js. */
for(const k in SVENDE)PPL[k]={n:SVENDE[k].n,look:SVENDE[k].look,tint:SVENDE[k].tint};
const svende=()=>H.svende||(H.svende={}),svNu=()=>H&&H.svend&&svende()[H.svend]?H.svend:null,svUd=id=>(svende()[id]||{}).gear||{};
/* den slags våben, en ting er. Et våben kan kun bruges af den klasse, det er lavet til */
const vaabenSlags=it=>it&&it.k==='w'?[...Object.keys(CLS),...(H&&CLS[H.cls]?[H.cls]:[])].map(c=>CLS[c].wp).find(w=>BASES[w].some(b=>b[1]===it.ic)):null,egen=it=>!it||it.k!=='w'||vaabenSlags(it)===CLS[H.cls].wp;
const svKan=(id,it)=>!!it&&it.k!=='gem'&&SVENDE[id].plads.includes(it.k)&&(it.k!=='w'||vaabenSlags(it)===SVENDE[id].wp);
const svScore=it=>{if(!it)return 0;const s=istat(it);let a=0;for(const k in s)a+=s[k]*(SVVAL[k]||0);return a+(it.q>=4?40:0)};
const svBedre=(it,id=svNu())=>!!id&&svKan(id,it)&&svScore(it)>svScore(svUd(id)[it.k])*1.02+.5;
function svTal(id){const D=SVENDE[id],s={dmg:0,ed:0,as:0,crit:5,hp:0,hpp:0,arm:0,cdm:200},g=svUd(id),l=H.lvl;let leg=0;for(const it of Object.values(g))if(it){const q=istat(it);for(const k in q)s[k]=(s[k]||0)+q[k];if(it.q>=4)leg=1}
  const tb=BASES[D.wp||'blade'],b=tb[clamp(Math.floor((l+1)/3),0,tb.length-1)][2]*(1+.27*(l-1));if(!g.w)s.dmg+=b*(D.wp?.55:.95);
  const hel=(s.str||0)+(s.dex||0)+(s.ene||0),dmg=(3+s.dmg+(l-1)*.6)*(1+s.ed/100+hel*.008+(l-1)*.03)*(1+Math.min(60,s.crit)/100*(s.cdm/100-1)),red=(s.arm+l*3)/(s.arm+l*3+45+11*l),liv=Math.round((70+(l-1)*15+s.hp+(s.vit||0)*3)*(1+s.hpp/100)*D.liv);
  return{dmg:dmg*D.mul,as:s.as,liv,red,max:Math.round(liv/(1-red)),leg,dps:dmg*D.mul/(.77/(1+s.as/100))}}

/* ---------- Svenden på banen ---------- */
function svFrem(vis){const id=svNu();G.svend=null;G.allies=G.allies.filter(a=>a.id!=='svend');if(!id||G.safe||G.area==='bane'||!G.p)return;const D=SVENDE[id],p=G.p,t=svTal(id);let x=p.x,y=p.y;for(let i=0;i<12;i++){const a=p.a+Math.PI+rnd(-1.2,1.2),u=p.x+Math.cos(a)*1.2,v=p.y+Math.sin(a)*1.2;if(open(u,v)&&walkable(p,{x:u,y:v})){x=u;y=v;break}}
  const a=G.svend={id:'svend',sid:id,k:'skel',look:D.look,tint:D.tint,sc:D.sc,skyd:D.skyd,cc:D.cc,lc:D.lc,x,y,a:p.a,T:{...FOES.skel,r:.32},seed:id.length*1.7,walk:0,mv:0,wind:0,cd:.4,hurt:0,born:0,l:99,hp:t.max,max:t.max,mul:t.dmg/S.dmg,leg:t.leg,as:t.as,ecd:3,uro:0};
  G.allies.push(a);if(vis){ring(x,y,1.6,[1,.75,.3],0xffc060,6,.5);burst(a,12,'#ffd75e',2.4);SFX.item()}}
function svOpdater(){const a=G.svend,id=svNu();if(!a||!id)return;const t=svTal(id),k=a.hp/a.max;a.max=t.max;a.hp=t.max*k;a.mul=t.dmg/S.dmg;a.leg=t.leg;a.as=t.as}
const svSig=(id,s,now)=>{if(s&&(now||!(G.t-(G.svT??-99)<SVREG.snak))){G.svT=G.t;tale(SVENDE[id].n,id,s,0)}};
const allyS=ally;ally=function(a,dt){if(a.id!=='svend')return allyS(a,dt);const p=G.p,D=SVENDE[a.sid],R_=SVREG;a.l=99;a.ecd-=dt;a.uro=(a.uro||0)+dt;if(a.hp<(a.hp0??a.hp))a.uro=0;if(a.uro>R_.ro||G.kz)a.hp=Math.min(a.max,a.hp+a.max*R_.heler*dt);a.hp0=a.hp;
  allyS(a,dt*(1+(a.as||0)/100*(a.wind>0||a.cd>0?1:0)));if(a.ecd<=0&&!p.dead&&svEvne(a,D))a.ecd=D.cd*(a.leg?.8:1)};
function svEvne(a,D){const p=G.p,s=a.leg?SVREG.legende:1,naer=(o,r)=>G.foes.filter(e=>e.hp>0&&e.awake&&e.born<=0&&!e.friend&&!(e.usyn>0)&&dist(e,o)<r+e.T.r);
  if(a.sid==='asger'){const l=naer(a,2.5);if(l.length<2&&!l.some(e=>e.boss||e.el))return false;a.wm=a.wind=.25;a.cd=.8;SFX.boom();shake=Math.max(shake,5);ring(a.x,a.y,2.7,[1,.75,.3],0xffc060,1,.4);crush(a.x,a.y,2.4);for(const e of l)hitFoe(e,a.mul*1.7*s,0,0,{ally:1,stun:1.1*s,w:2});addBuff('skjold',4,{arm:Math.round((30+H.lvl*5)*s)},'helm');return true}
  if(a.sid==='thyra'){const l=naer(a,8).filter(e=>los(a,e));if(!l.length)return false;const e=l.sort((x,y)=>y.max-x.max)[0],v=Math.atan2(e.y-a.y,e.x-a.x);a.a=v;e.maerke=G.t+6*s;say(e,'Mærket','#9ad0ff',15,2.4);for(let i=-2;i<=2;i++)shoot(a,v+i*.12,14,0,{mine:1,mul:a.mul*1.3*s,l:.75,s:.7,pierce:4,cc:D.cc,lc:D.lc,st:{ally:1}});SFX.bolt();return true}
  if(a.sid==='mads'){if(p.hp>S.hp*.6)return false;heal(S.hp*.2*s);say(p,'+'+fmt(S.hp*.2*s),'#ffe08a',20,2.4);SFX.pot();ring(p.x,p.y,2.6,[1,.8,.35],0xffd070,1,.6);for(const e of naer(p,2.6))hitFoe(e,a.mul*1.8*s,0,0,{ally:1,burn:.3});svSig('mads',D.lav);return true}
  const l=naer(a,6.5);if(!l.length)return false;let b=l[0],n=0;for(const e of l){const m=l.filter(q=>dist(q,e)<2.4).length;if(m>n){n=m;b=e}}ring(b.x,b.y,2.5,[.75,.9,1],0xc0e0ff,5,.5);SFX.spin&&SFX.spin();for(const e of l)if(dist(e,b)<2.4+e.T.r)hitFoe(e,a.mul*.8*s,0,0,{ally:1,slow:2.5*s,stun:.6*s});return true}
/* mærkede fjender tager mere skade */
const hitFoeS=hitFoe;hitFoe=function(e,mul,...a){return hitFoeS(e,e.maerke>G.t?mul*1.18:mul,...a)};
/* svenden kan bruge en anden slags våben end helten, så noget af det, der falder, passer til den */
const makeItemS=makeItem;makeItem=function(lv,o={}){const id=svNu(),w=id&&SVENDE[id].wp;if(!w||w===CLS[H.cls].wp||o.k||o.from||o.set||R()>SVREG.vaaben*.22)return makeItemS(lv,o);
  lv=Math.max(1,Math.round(lv));let q=o.q;if(q===undefined){const x=R()/(o.luck||1)/(1+(S?S.mf:0)/100),r=RARE.find(r=>x<r[1]);q=r?r[0]:0}q=Math.min(q,2);const tb=BASES[w],b=tb[clamp(ri(0,Math.floor((lv+1)/3)),0,tb.length-1)],s={dmg:Math.round(b[2]*(1+.27*(lv-1))*rnd(.92,1.12))},r=roll(s,'w',q===2?ri(3,5):q===1?ri(1,2):0,lv),n=b[0].toLowerCase();
  return{k:'w',ic:b[1],q,n:q===2?pick(RNA)+pick(RNB):q===1?AFF[r[0]][0]+' '+n+(r[1]?' '+AFF[r[1]][1]:''):b[0],b:b[0],lv,s,so:[],up:0}};
function svGiv(id,i){const it=H.bag[i];if(!svKan(id,it))return false;const g=svende()[id].gear,o=g[it.k];g[it.k]=it;if(o)H.bag[i]=o;else H.bag.splice(i,1);svOpdater();return true}
function svBedst(id=svNu()){let n=0;if(id)for(let k=0;k<9;k++){const i=H.bag.findIndex(x=>svBedre(x,id)&&!iBuild(x));if(i<0)break;svGiv(id,i);n++}return n}
function svTag(id){if(!svende()[id])return;H.svend=H.svend===id?null:id;svFrem(1);persist()}

HOOK.push((t,d)=>{if(!H)return;
  if(t==='build'){
    if(G.area==='camp'){const S_=LEJRBY.svende;Object.keys(SVENDE).forEach((id,i)=>{if(!svende()[id])return;const D=SVENDE[id],n=npcAt(id,S_[i][0],S_[i][1],'enc',H.svend===id?'Går med dig':D.t);n.a=S_[i][2];if(D.sc)n.sc=D.sc;n.enc=()=>{const med=H.svend===id;dialog({who:D.n,face:id,title:D.n+', '+D.t.toLowerCase(),text:pick(D.hvile.filter(s=>!forbi(s))),opts:[[med?'Bliv her':'Gå med mig',()=>{svTag(id);n.sub=H.svend===id?'Går med dig':D.t;for(const q of G.npcs)if(SVENDE[q.id]&&q!==n)q.sub=SVENDE[q.id].t;toast(D.n,H.svend===id?'går med dig nu':'bliver i lejren','#ffd75e');SFX.item()}],['Se udstyr',()=>{svSel=id;menu('svend')}],['Farvel',null,1]]})}})}
    else if(!G.safe&&G.area!=='bane'&&!rolig()&&!(H.trin&&G.land&&H.trin[G.area]>=0))for(const id in SVENDE){const D=SVENDE[id];if(D.a!==G.area||D.f!==G.f||svende()[id])continue;const c=G.land?sted(5,{start:12}):spots(1)[0];if(!c)continue;const n=npcAt(id,c.x,c.y,'enc',id==='noegle'?'Ræk hånden frem':'Bind op');n.svend=id;n.mark='!';if(D.sc)n.sc=D.sc;if(G.land)G.hs.push(c);if(id!=='noegle')ambushQuiet(c,4);
      n.enc=()=>{if(G.foes.some(e=>e.hp>0&&dist(e,n)<6))return tale(D.n,id,D.kald,1);G.npcs=G.npcs.filter(x=>x!==n);svende()[id]={gear:{}};SFX.lvl();burst(n,20,'#ffd75e',2.4);tale(D.n,id,D.tak);if(!svNu()){H.svend=id;svFrem(1);besked(D.n+' går med dig','Giv svenden udstyr under Svend','#ffd75e')}else toast(D.n+' venter i lejren','Du kan have én svend med ad gangen','#ffd75e');ev('svend',id);persist()}}return}
  if(t==='enter'){G.svendT=0;svFrem();const id=svNu();if(id&&!G.safe){const D=SVENDE[id],k=G.area,h=(H.svHoert=H.svHoert||{});const o=D.ord[k];if(o&&!h[id+k]){h[id+k]=1;G.acts.push({t:3.2,f(){svSig(id,o,1)}})}}return}
  if(t==='wear'||t==='level'){svOpdater();return}
  const id=svNu();if(!id||G.safe||G.area==='bane'||G.mode!=='play')return;const a=G.svend,D=SVENDE[id];
  if(t==='potion'&&a)a.hp=Math.min(a.max,a.hp+a.max*.6);
  if(t==='boss')svSig(id,pick(D.sejr),1);
  if(t==='tick'){if(a&&!G.allies.includes(a)){if(a.hp<=0){G.svendT=SVREG.op;svSig(id,D.faldt,1);burst(a,14,'#c9b27a',2.2);SFX.crack()}G.svend=null}
    else if(!a&&!G.p.dead&&(G.svendT-=d)<=0)svFrem(1);
    if(a&&a.sid==='noegle'){const p=G.p;for(const l of G.loot)if((l.gold||l.pot||l.item&&l.item.k==='gem')&&l.t>.7&&!l.full){const q=dist(l,p);if(q<SVREG.langt&&q>.3){const v=11*d/q;l.x+=(p.x-l.x)*v;l.y+=(p.y-l.y)*v}}}}});

/* ---------- Fanen Svend ---------- */
let svSel=null,svTing=null;
window.svendTab=()=>{const L=Object.keys(SVENDE),har=L.filter(k=>svende()[k]);if(!svSel||!svende()[svSel])svSel=svNu()||har[0];const id=svSel,D=SVENDE[id],g=svUd(id),t=svTal(id),valg=H.bag.map((it,i)=>[it,i]).filter(([it])=>svKan(id,it)).sort((a,b)=>svScore(b[0])-svScore(a[0])),paa=typeof svTing==='string',it=paa?g[svTing]:svTing!==null&&svKan(id,H.bag[svTing])?H.bag[svTing]:null;
  const byt=()=>{const o=g[it.k];g[it.k]=it;const n=svTal(id);if(o)g[it.k]=o;else delete g[it.k];const f=(a,b)=>{const v=Math.round((b/a-1)*100);return`<b class="${v>0?'up':v<0?'dn':''}">${v>0?'+':v<0?'−':''}${Math.abs(v)} %</b>`};return`<p class="cmp"><span>Skade ${f(t.dps,n.dps)}</span><span>Overlevelse ${f(t.max,n.max)}</span></p>`};
  const kort=L.map(k=>{const S_=SVENDE[k],h=svende()[k];return`<button class="svk${k===id?' on':''}${h?'':' lukket'}" data-sv="${k}" ${h?'':'disabled'}>${h?`<img src="${portrait(k)}" alt="">`:'<i class="lock"></i>'}<b>${h?S_.n:'Ikke fundet'}</b><span>${h?H.svend===k?'Går med dig':S_.t:'Skal være i '+AREAS[S_.a].n}</span></button>`}).join('');
  return`<section class="svl">${kort}</section><section><h3>${D.n}</h3><div class="grid svg3">${D.plads.map(k=>cell(g[k],'g'+k,svTing===k,k==='w'?SVVAAB[D.wp]:SLOTS[k])).join('')}</div><dl class="st"><dt>Skade i sekundet</dt><dd>${fmt(t.dps)}</dd><dt>${livOrd('Liv')}</dt><dd>${fmt(t.liv)}</dd><dt>Rustning</dt><dd>${Math.round(t.red*100)} % mindre skade</dd></dl><p><b>${D.evne[0]}</b>. ${D.evne[1]}</p>${t.leg?'<p class="sub">Legendarisk udstyr gør evnen stærkere.</p>':''}<div class="row"><button class="btn" data-do="svmed">${H.svend===id?'Bliv i lejren':'Tag med'}</button><button class="btn alt" data-do="svbedst" ${valg.some(([x])=>svBedre(x,id))?'':'disabled'}>Giv det bedste</button></div></section>
  <section class="det"><div class="grid svg5">${valg.length?valg.map(([x,i])=>cell(x,'t'+i,svTing===i,'',svBedre(x,id)?PILSVEND:'')).join(''):''}</div>${it?`<div class="row"><button class="btn" data-do="svflyt">${paa?'Tag tilbage':'Giv til '+D.n}</button></div>`+(paa?info(it,1):info(it,1).replace('<ul',byt()+'<ul')):`<p class="hint">${valg.length?'Tryk på en ting for at se den.':'Du har intet i tasken, som passer til '+D.n+'.'}</p>`}</section>`};
const SVVAAB={heavy:'Tungt våben',blade:'Klinge',staff:'Stav'};
const uiS=window.uiHook;window.uiHook=(b,d)=>{if(tab!=='svend'||!b.closest('#menu')||!svSel)return uiS?uiS(b,d):false;const id=svSel;
  if(d.sv){svSel=d.sv;svTing=null;SFX.ui()}
  else if(d.i!==undefined){const v=d.i[0]==='g'?d.i.slice(1):+d.i.slice(1);svTing=svTing===v?null:(d.i[0]==='g'?svUd(id)[v]:H.bag[v])?v:null;SFX.ui()}
  else if(d.do==='svmed'){svTag(id);SFX.item()}
  else if(d.do==='svbedst'){svBedst(id);svTing=null;SFX.forge();persist()}
  else if(d.do==='svflyt'){if(typeof svTing==='string'){const it=svUd(id)[svTing];if(it&&plads(it)){H.bag.push(it);delete svUd(id)[svTing];svOpdater()}else if(it)toast('','Tasken er fuld')}else svGiv(id,svTing);svTing=null;SFX.item();persist()}
  else return false;draw();return true};
