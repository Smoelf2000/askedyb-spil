/* Askedyb: hemmeligheder. Intet af det bliver vist på forhånd. Man finder det ved at se sig for.
   Skjulte rum ligger bag en revnet mur i dungeons. Gåder står i landet. Skattekort falder fra udvalgte fjender og viser et kryds i ét område.
   Sjældne væsner har hver deres navn og kræfter, og de tæller i samlingen under Opgaver. Tallene står i HEMM i data.js. */
const hem=()=>H.hemm||(H.hemm={rum:0,gaader:0,skatte:0,kort:[],sjael:{},sten:{}});
const LANDE=['mark','skov','slagge'];

/* ---------- Skjulte rum ---------- */
function gemRum(){const g=G.g,L=[],B=HEMM.rum.b,D=HEMM.rum.l;
  // vaeg 0: muren står til venstre for rummet, vaeg 1: muren står bag rummet. Kun de to sider kan ses fra kameraet
  for(let y=8;y<N-9;y++)for(let x=8;x<N-9;x++)for(const v of[0,1]){const c=(i,j)=>v?at(x+j,y-i):at(x-i,y+j);   // i er dybden ind i muren, j langs med den
    if(c(0,0)!==1||c(0,1)!==1||c(-1,0)!==1||c(-1,1)!==1||[-1,0,1,2].some(j=>c(1,j)!==3))continue;let fri=true;for(let i=2;i<=D+3&&fri;i++)for(let j=-3;j<=B-1;j++)if(c(i,j)!==0){fri=false;break}if(!fri)continue;
    const p=v?{x:x+1,y:y+.05}:{x:x+.05,y:y+1};if(G.props.some(q=>/torch|arch/.test(q.m)&&Math.hypot(q.x-p.x,q.y-p.y)<1.5)||G.lamps.some(q=>dist(q,p)<1.2)||dist(p,G.start)<4||(G.exit&&dist(p,G.exit)<2)||G.omg.faelder.some(f=>dist(f,p)<1.6))continue;L.push({x,y,v,p})}
  if(!L.length)return;const q=pick(L);G.omg.vaelt.push({k:'vaeg',x:q.p.x,y:q.p.y,v:q.v,cx:q.x,cy:q.y,a:0,celler:[],liv:HEMM.rum.liv,f:0,t:0,mur:true,r:0});
  // tingene foran muren må ikke skjule den
  G.pots=G.pots.filter(o=>dist(o,q.p)>1)}
function aabnVaeg(o){const g=G.g,B=HEMM.rum.b,D=HEMM.rum.l,v=o.v,c=(i,j)=>v?[o.cx+j,o.cy-i]:[o.cx-i,o.cy+j],nr=G.room[o.cy*N+o.cx]||1,set=(i,j,k)=>{const[x,y]=c(i,j);g[y*N+x]=k;if(k===1){G.room[y*N+x]=nr;G.seen[y*N+x]=1}},pt=(i,j)=>{const[x,y]=c(i,j);return{x:x+.5,y:y+.5}};o.f=2;
  for(let i=2;i<=D+1;i++)for(let j=-2;j<B-2;j++)set(i,j,1);for(let j=-3;j<B-2;j++)set(D+2,j,3);for(let i=2;i<=D+2;i++)set(i,-3,3);set(1,0,1);set(1,1,1);
  SFX.boom();SFX.chest();shake=Math.max(shake,14);for(const j of[.2,.8]){const q=pt(1,j);GFX.stoev(q.x,q.y,1);burst(q,14,['#8d8478','#5a544c'],3,30)}
  const lamp=(q,s={})=>{G.lamps.push({x:q.x,y:q.y,...s});G.lights.push({x:q.x,y:q.y,r:s.lr||6,i:s.li||1.1,c:s.cold?'cold':'warm'})},P=(m,q,x={})=>G.props.push({m,x:q.x,y:q.y,r:0,...x});
  const bag=pt(D+1,.5),ved=[pt(D+1,-2),pt(D+1,B-3)],h=hem();for(const q of ved){P('candles',q);lamp(q,{s:.34,h:.36,lr:4.5,li:1})}
  G.chests.push({x:bag.x,y:bag.y,open:0,r:v?0:Math.PI/2,skjult:1});for(const[i,j]of[[2,-2],[3,-2],[2,B-3],[4,B-3]]){const q=pt(i,j);heap(q.x,q.y,ri(2,3),['urn','krukke','kasse'])}
  P(pick(['reol','bones','statue']),pt(D,B-3),{r:v?0:Math.PI/2,s:.9});G.fresh=2;h.rum++;tael('rum');const id=G.area+G.f;
  besked('Du fandt et skjult rum',pick(RUMNAVN),'#8fe8cf');
  // første gang i hvert rum i historiens dungeons ligger der en mindesten, som gør helten stærkere for altid
  const s=pt(3,.5);if((G.area==='kloster'||G.area==='glod')&&!h.sten[id])G.things.push({x:s.x,y:s.y,m:'book',s:1.4,lab:'Mindebog',on(){G.things=G.things.filter(q=>q!==this);h.sten[id]=1;H.sp++;SFX.lvl();ring(G.p.x,G.p.y,3,[.6,.45,1],0x8a5aff,1,.6);say(G.p,'+1 evnepoint','#c79bff',20,2.6);tale('','',RIDSER[Object.keys(h.sten).length%RIDSER.length]);persist()}});
  else if(R()<HEMM.kort.rum)faaKort();if(R()<.3)tale('','',pick(RIDSER));ev('hemmelig','rum');persist()}
const vaeltH=vaelt;vaelt=function(o,f){if(o.k==='vaeg')return aabnVaeg(o);return vaeltH(o,f)};

/* ---------- Gåder ---------- */
function gemGaade(){const V=HEMM.gaade;for(let k=0;k<14;k++){const c=sted(5,{start:10});if(!c)return;const pl=[],a0=Math.PI/4;for(let i=0;i<4;i++){const a=a0+i*Math.PI/2,x=c.x+Math.cos(a)*V.r,y=c.y+Math.sin(a)*V.r;if([[.5,.5],[-.5,.5],[.5,-.5],[-.5,-.5]].every(([u,v])=>open(x+u,y+v)))pl.push({x,y})}if(pl.length<4)continue;
    const g=pick(GAADER),navne=Object.keys(PLADER).sort(()=>R()-.5);pl.forEach((p,i)=>{p.s=navne[i];p.t=0});G.g[(c.y|0)*N+(c.x|0)]=2;G.props.push({m:'waystone',x:c.x,y:c.y,r:.4,s:.8});G.lights.push({x:c.x,y:c.y,r:4,i:.7,c:'cold'});G.hs.push(c);
    const fri=o=>dist(o,c)>V.r+1;G.pots=G.pots.filter(fri);G.omg.faelder=G.omg.faelder.filter(f=>dist(f,c)>V.r+1.6);for(const o of G.omg.vaelt.filter(o=>!fri(o)))for(const[i,j]of o.celler)G.g[j*N+i]=1;G.omg.vaelt=G.omg.vaelt.filter(fri);
    for(const e of G.foes)if(dist(e,c)<1.1){const a=R()*TAU;e.x=pl[0].x+Math.cos(a)*.3;e.y=pl[0].y+Math.sin(a)*.3}
    G.gaade={x:c.x,y:c.y,plader:pl,vers:g[0],orden:g[1].split(' '),i:0,paa:null,sagt:-99,fejl:0};return}}
const ro=(o,r)=>!G.foes.some(e=>e.hp>0&&e.awake&&!e.friend&&dist(e,o)<r);
function gaadeTik(q,d){const p=G.p;for(const s of q.plader)if(s.t>0)s.t-=d;if(q.loest||p.dead||p.dash>0)return;
  const e=dist(q,p);if(e<4.4&&G.t-q.sagt>26&&ro(q,HEMM.gaade.ro)){q.sagt=G.t;tale('Gådestenen','',q.vers)}
  const s=q.plader.find(s=>dist(s,p)<.62);if(!s){q.paa=null;return}if(q.paa===s||s.lyst||!ro(q,HEMM.gaade.ro))return;q.paa=s;const P=PLADER[s.s];
  if(q.orden[q.i]===s.s){s.lyst=1;q.i++;SFX.rare(q.i);ring(s.x,s.y,1.2,P[1],P[2],1,.4);if(q.i<4)return;
    q.loest=1;hem().gaader++;tael('gåde');SFX.lvl();SFX.chest();shake=Math.max(shake,8);ring(q.x,q.y,3.2,[1,.8,.4],0xffc060,1,.7);const lv=G.lv;spill(taet(q,1.6),'gaade',niveau?niveau(q,LANDPORT()):lv);toast('Gåden er løst','Stenen åbner sig','#ffd75e');if(R()<HEMM.kort.gaade)faaKort();ev('hemmelig','gåde');persist();return}
  // forkert: lyset går ud, og første gang vågner nogen
  q.i=0;q.sagt=G.t-22;for(const o of q.plader)o.lyst=0;SFX.crack();shake=Math.max(shake,6);ring(q.x,q.y,3,[1,.2,.1],0xff4a2a,6,.5);toast('Forkert rækkefølge',q.fejl?'':'Stenen kalder på nogen','#ff9a7a');if(!q.fejl++)ambush(G.p,HEMM.gaade.vagt)}

/* ---------- Skattekort ---------- */
/* lægger et kort i tasken uden at sige noget. Svaret er landet, eller null, når der ikke er plads til flere */
function nytKort(a){const h=hem();if(h.kort.length>=HEMM.kort.max)return null;a=a||pick(LANDE.filter(k=>k==='mark'||(H.sted||{})[k]));h.kort.push(a);return a}
function faaKort(a){a=nytKort(a);if(!a)return;SFX.item();besked('Skattekort','Et kryds på '+AREAS[a].n,'#ffd75e');ev('hemmelig','kort')}
function gemSkat(a){const h=hem();if(!h.kort.includes(a))return;const c=sted(3.4,{start:13});if(!c)return;G.skat={x:c.x,y:c.y,t:0};G.hs.push(c);G.markers.push({x:c.x,y:c.y,skat:1});G.pots=G.pots.filter(o=>dist(o,c)>1.2)}
function skatTik(q,d){const p=G.p;if(dist(q,p)<4&&!q.set){q.set=1;toast('Krydset er her','Bliv stående på det for at grave','#ffd75e')}
  if(dist(q,p)>.95||p.dead||!ro(q,6)){q.t=Math.max(0,q.t-d*2);return}if((q.s=(q.s||0)-d)<=0){q.s=.28;SFX.smash('saek');GFX.stoev(q.x,q.y,.5);burst(q,5,['#6a5a44','#3f3528'],2,10)}
  if((q.t+=d)<HEMM.kort.grav)return;const h=hem(),i=h.kort.indexOf(G.area);if(i>=0)h.kort.splice(i,1);h.skatte++;tael('skat');G.skat=null;G.markers=G.markers.filter(m=>!m.skat);SFX.chest();SFX.rare(4);shake=Math.max(shake,8);ring(q.x,q.y,2.6,[1,.75,.3],0xffc060,1,.6);burst(q,34,['#ffd75e','#fff2b0'],3.6,40);
  const lv=niveau(q,LANDPORT());spill(q,'skat',lv);toast('Skatten er din',h.kort.includes(G.area)?'Du har et kort mere til dette sted':'','#ffd75e');if(R()<HEMM.kort.vagt)om(.7,()=>{ambush(q,4);toast('','Nogen ville også have den','#ff9a7a')});ev('hemmelig','skat');persist()}

/* ---------- Sjældne væsner ---------- */
function vaesen(id,x,y,o={}){const S=SJAELDNE[id],e=foe(S.k,x,y,{el:3,mods:S.mods.slice(0,G.lv<5?1:G.lv<9?2:3),...o});e.name=S.n;e.sjael=id;e.toning=S.farve;e.sc=(FOES[S.k].sc||1)*S.sc;e.hp=e.max=e.max*HEMM.sjael.liv;return e}
function gemVaesen(){const a=G.area,L=Object.keys(SJAELDNE).filter(k=>SJAELDNE[k].omr.includes(a)&&!SJAELDNE[k].nord&&(!SJAELDNE[k].nat||erNat()));if(!L.length||G.lv<2||R()>(G.land?HEMM.sjael.land:HEMM.sjael.p))return;const ny=L.filter(k=>!hem().sjael[k]),id=pick(ny.length&&R()<.7?ny:L);
  const c=G.land?sted(4,{start:14}):spots(1,2)[0];if(!c)return;const lv=G.lv;if(G.land)G.lv=niveau(c,LANDPORT());try{vaesen(id,c.x,c.y).lv=G.lv}finally{G.lv=lv}}

HOOK.push((t,d)=>{if(!H||G.area==='bane'||G.area==='start')return;
  if(t==='build'){G.gaade=G.skat=null;G.nSmadr=0;if(G.safe)return;hem();if(!G.kampe&&!G.land&&G.area!=='dag'||G.kampe){const r=R;if(G.kampe)R=rng(G.f*31+5);try{if(!G.F.boss&&(G.kampe||R()<HEMM.rum.p))gemRum()}finally{R=r}}
    if(G.land){if(R()<HEMM.gaade.p)gemGaade();gemSkat(G.area)}if(G.area!=='dag')gemVaesen();return}
  if(t==='tick'){if(G.mode!=='play'||!G.p)return;if(G.gaade)gaadeTik(G.gaade,d);if(G.skat)skatTik(G.skat,d);
    for(const e of G.foes)if(e.sjael&&e.awake&&!e.set&&e.hp>0){e.set=1;SFX.roar();const S=SJAELDNE[e.sjael];toast('Et sjældent væsen',S.n,'#ff8a2a');if(!hem().sjael[e.sjael])tale(S.n,'',S.ord,0,1);G.markers.push({x:e.x,y:e.y,e})}return}
  if(t==='smash'&&!G.safe){if(++G.nSmadr>=HEMM.krukke.fra&&!G.krukT&&R()<HEMM.krukke.p){G.nSmadr=-999;const e=vaesen('krukke',d.x,d.y,{born:.9});e.awake=true;e.lv=G.lv;ring(d.x,d.y,2.4,[1,.6,.25],0xffa040,6,.7);shake=Math.max(shake,9)}return}
  if(t==='kill'){const e=d;if(e.sjael){const h=hem(),ny=!h.sjael[e.sjael];h.sjael[e.sjael]=(h.sjael[e.sjael]||0)+1;if(ny)toast(SJAELDNE[e.sjael].n+' er i din samling',Object.keys(h.sjael).length+' af '+Object.keys(SJAELDNE).length,'#ff8a2a');if(e.sjael==='krukke')for(let i=0;i<14;i++)drop(e,{gold:ri(2,6)});G.markers=G.markers.filter(m=>m.e!==e);ev('hemmelig','væsen');persist()}
    if(!e.sjael&&e.el&&!e.spejl&&!e.hjaelp&&R()<(e.el===3?HEMM.kort.anf:e.el===1?HEMM.kort.udv:0))faaKort();return}
  if(t==='chest'&&!d.skjult&&R()<HEMM.kort.kiste*fundK(d.lv||G.lv))faaKort();if(t==='chest'&&d.skjult)spill(d,'hemrum')});

/* ---------- Samlingen under Opgaver ---------- */
const fane0=window.questTab;window.questTab=()=>{if(opgFane!=='side'||opgVis==='hos'&&!rolig())return fane0();const h=hem(),K=Object.keys(SJAELDNE),k={};for(const a of h.kort)k[a]=(k[a]||0)+1;
  return fane0().replace(/<\/section>\s*$/,'')+`<h3>Hemmeligheder</h3><ul class="ql"><li><b>Skjulte rum</b><span>${h.rum} fundet</span></li><li><b>Gåder</b><span>${h.gaader} løst</span></li><li><b>Skatte</b><span>${h.skatte} gravet op</span></li></ul>
  ${h.kort.length?`<h3>Skattekort</h3><ul class="ql">${Object.keys(k).map(a=>`<li><b>${esc(AREAS[a].n)}</b><span>${k[a]>1?k[a]+' kort. ':''}Krydset står på det lille kort, når du er der</span></li>`).join('')}</ul>`:''}
  <h3>Sjældne væsner</h3><p class="hint">${Object.keys(h.sjael).length} af ${K.length} fældet</p><ul class="ql">${K.map(i=>h.sjael[i]?`<li><b>${esc(SJAELDNE[i].n)}</b><span>${esc(SJAELDNE[i].ord)}</span></li>`:`<li class="ukendt"><b>???</b><span>${SJAELDNE[i].omr.length?'Set ved '+esc(AREAS[SJAELDNE[i].omr[0]].n)+(SJAELDNE[i].nord?', kun i nordlys':SJAELDNE[i].nat?', kun om natten':''):'Bor i noget, der kan gå i stykker'}</span></li>`).join('')}</ul></section>`};
