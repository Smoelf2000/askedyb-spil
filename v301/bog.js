/* Askedyb: mål på lang sigt. Monsterbogen og bedrifterne ligger under Opgaver, mesterskabet under Karakter.
   Intet her åbner noget af sig selv: en ny side eller en ny bedrift giver én stille linje i siden af skærmen. Tallene står i BOG, BEDR, HAEDER og MEST i data.js. */
const bogen=()=>H.bog||(H.bog={}),bogTrin=k=>BOGREG.trin[BOG[k][0]],bogSider=k=>{const n=bogen()[k]||0;return bogTrin(k).filter(v=>n>=v).length},bogAlle=()=>Object.keys(BOG).reduce((a,k)=>a+bogSider(k),0),rekord=(k,v)=>{const t=H.tael||(H.tael={});if(v>(t[k]||0))t[k]=v};
const BEDF={kills:()=>H.kills||0,kaemper:()=>Object.keys(KAEMPER).filter(k=>H.boss[k]).length,sjael:()=>Object.keys((H.hemm||{}).sjael||{}).length,rev:()=>(H.rev||{}).bedst||0,dyb:()=>H.best||0,smadret:()=>H.smashed||0,folk:()=>Object.keys(FOLK).filter(folk).length,svend:()=>Object.keys(H.svende||{}).length,
  side:()=>SIDE.filter(q=>qdone(q.id)).length,hist:()=>H.end?1:0,helte:()=>Object.values(DB.heroes).filter(h=>h.lvl>=10).length,sider:bogAlle,mester:()=>mester().n};
const bedTal=b=>BEDF[b[4]]?BEDF[b[4]]():(H.tael||{})[b[4]]||0,bedTrin=b=>(H.bedr||{})[b[0]]||0,haeder=()=>BEDR.reduce((a,b)=>{const n=bedTrin(b);return a+n*(n+1)/2},0),haederMax=BEDR.reduce((a,b)=>a+b[5].length*(b[5].length+1)/2,0),haederTrin=()=>H.hrang||0;
/* det første trin er tit kun én, og så hedder det ikke "Fæld 1 forskellige kæmper" */
const BEDEN={kaempe:'Fæld en kæmpe',doedsport:'Saml et dødsmærke',ren:'Fæld en boss uden at blive ramt',taend:'Fæld en boss med under en tiendedel af dit liv tilbage',skat:'Grav en skat op',bro:'Lad en bro falde under dine fjender',roed:'Saml en legendarisk ting op',ord:'Lav et runeord',svend:'Find en følgesvend',dag:'Klar dagens prøve'};
const bedTekst=(b,n=Math.min(bedTrin(b),b[5].length-1))=>b[5][n]===1&&BEDEN[b[0]]||b[3].replace('{0}',fmt(b[5][n]));
/* ser efter, om noget er nået. Kaldes én gang i sekundet */
function bogTjek(){const nye=[];H.bedr=H.bedr||{};for(const b of BEDR){let n=bedTrin(b);const v=bedTal(b);while(n<b[5].length&&v>=b[5][n]){n++;H.bedr[b[0]]=n;nye.push(b)}}
  if(nye.length){SFX.lvl();if(nye.length>2)besked(nye.length+' bedrifter klaret','Se dem under Opgaver','#ffd75e');else for(const b of nye)besked(b[2],bedTekst(b,bedTrin(b)-1),'#ffd75e')}
  const h=haeder();while(haederTrin()<HAEDER.length&&h>=HAEDER[haederTrin()][0]){const[,t,g,s]=HAEDER[haederTrin()];H.hrang=haederTrin()+1;H.titel=t;if(g.sp)H.sp+=g.sp;if(g.ap){H.ap+=g.ap;if(autoFordel())calc()}if(g.guld)H.gold+=g.guld;if(g.stoev)H.stoev=(H.stoev||0)+g.stoev;for(let i=0;i<(g.leg||0);i++)H.bag.push(makeItem(Math.max(H.lvl,1),{q:4}));toast(t,'Ny titel og '+s,'#ffb347');nye.push(t)}
  if(nye.length)persist();return nye.length}
/* det, man er tættest på at nå */
const taetPaa=n=>[...BEDR.filter(b=>bedTrin(b)<b[5].length).map(b=>{const m=b[5][bedTrin(b)],v=bedTal(b);return{n:b[2],t:bedTekst(b),v,m,p:v/m}}),...Object.keys(BOG).filter(k=>(bogen()[k]||0)>0&&bogSider(k)<3).map(k=>{const s=bogSider(k),m=bogTrin(k)[s],v=bogen()[k];return{n:FOES[k].n,t:`Side ${s+1} i monsterbogen`,v,m,p:v/m}})].sort((a,b)=>b.p-a.p).slice(0,n);

/* ---------- Mesterskab ----------
   H.mest: n = point fra erfaring efter det sidste niveau, f = evnepoint, der ikke var plads til i træet (trae.js), g = hvor de er givet. f gør ikke det næste point dyrere og tæller ikke som mesterskab */
const mester=()=>H.mest||(H.mest={n:0,g:{}}),mestG=k=>mester().g[k]||0,mestAlle=()=>mester().n+(mester().f||0),mestFri=()=>mestAlle()-Object.values(mester().g).reduce((a,b)=>a+b,0),har=(k,n)=>!!H&&!!H.mest&&mestG(k)>=n,naeste=()=>H.lvl>=MEST.top?Math.round(NEED(MEST.top)*(1+MEST.vokser*mester().n)):KRAV(H.lvl);
function mestOp(){let up=0;while(H.lvl>=MEST.top&&H.xp>=naeste()){H.xp-=naeste();mester().n++;up++}if(up){ev('mester',mester().n);niveauOp('Mesterskab '+mester().n)}}
const gaveB=window.giftStats;window.giftStats=()=>{const o=gaveB();if(H&&H.mest)for(const k in MEST.grene){const n=mestG(k);if(n)o.push(Object.fromEntries(Object.entries(MEST.grene[k].s).map(([a,v])=>[a,v*n])))}if(har('kamp',5))o.push({crit:6});if(har('vaern',5))o.push({arm:3*H.lvl});if(har('faerd',5))o.push({mreg:3});return o};
const hitFoeB=hitFoe;hitFoe=function(e,mul,...a){let m=mul;if(H.bog&&BOG[e.k]&&H.bog[e.k])m*=1+bogSider(e.k)*BOGREG.skade/100;if(e.hp>=e.max&&har('kamp',10))m*=1.35;return hitFoeB(e,m,...a)};
const makeItemB=makeItem;makeItem=function(lv,o={}){if(o.q===undefined&&har('held',20)&&R()/(o.luck||1)/(1+(S?S.mf:0)/100)<RARE.find(r=>r[0]===4)[1])o={...o,q:4};return makeItemB(lv,o)};

HOOK.push((t,d)=>{if(!H||H.laan||G.area==='bane')return;
  if(t==='build')G.bossRamt=0;
  else if(t==='kill'){if(!(d.genrejst||d.spejl||d.hjaelp||d.selv)&&BOG[d.k]){const a=bogSider(d.k);bogen()[d.k]=(H.bog[d.k]||0)+1;const b=bogSider(d.k);if(b>a){H.stoev=(H.stoev||0)+BOGREG.stoev*b;if(kan('bog'))besked(FOES[d.k].n,b===1?'Første side i monsterbogen er åben':`Side ${b} i monsterbogen er åben`,'#c79bff');SFX.rune&&SFX.rune()}}
    const F=G.flokT=(G.flokT||[]).filter(x=>G.t-x<3);F.push(G.t);rekord('flok',F.length);if(d.boss){if(!G.bossRamt)tael('ren');if(G.p.hp<S.hp*.1)tael('taend')}
    if(har('held',10)&&(d.el===3||d.boss))dropLet(d,{item:makeItem(d.lv||G.lv,{luck:1.6})},d.lv)}
  else if(t==='hurt'){if(G.boss)G.bossRamt=1;const p=G.p;if(p.hp<=0&&har('vaern',20)&&!(G.t-(G.aandeT??-999)<120)){G.aandeT=G.t;p.hp=S.hp*.3;ring(p.x,p.y,3.4,[1,.8,.35],0xffc060,1,.6);toast('','Værnet holdt dig oppe','#ffd75e')}}
  else if(t==='combo')rekord('kæde',d||0);
  else if(t==='parry'){if(d)tael('parade')}
  else if(t==='runeord')tael('runeord');
  else if(t==='forge')tael('smed');
  else if(t==='gold')tael('guld',d||0);
  else if(t==='item'){if(d&&d.q>=4)tael('legende')}
  else if(t==='wear'){if(Object.values(S.sets||{}).some(n=>n>3))rekord('saet',1)}
  else if(t==='dash'){if(har('faerd',20))G.p.dashM=G.p.dashCd*=.75;if(har('faerd',10))addBuff('vind',2,{ed:25},'boot')}
  else if(t==='potion'){if(har('vaern',10)){heal(S.hp*.15);addBuff('slurk',4,{arm:H.lvl*4},'helm')}}
  else if(t==='tick'){if((G.bogT=(G.bogT||0)-d)<=0&&!G.p.dead){G.bogT=1;if(G.combo.n>0)rekord('kæde',G.combo.n);bogTjek()}}});

/* ---------- Fanerne ---------- */
let opgFane='opg',bogSel=null,karFane='kar';
const faner=(v,L)=>`<div class="faner" role="tablist">${L.map(([k,n,x])=>`<button data-fane="${k}" role="tab" aria-selected="${v===k}" class="${v===k?'on':''}">${n}${x?'<i></i>':''}</button>`).join('')}</div>`,bar=(v,m)=>`<div class="maal"><i style="width:${clamp(v/m,0,1)*100}%"></i><span>${fmt(Math.min(v,m))} af ${fmt(m)}</span></div>`;
const faneBog=window.questTab;window.questTab=()=>faner(opgFane,[['opg','Historien'],['side','Sideopgaver'],...(kan('bog')?[['bog','Monsterbog'],['bed','Bedrifter']]:[]),...(!H.aab||Object.keys(H.valg||{}).length?[['valg','Valg']]:[])])+(opgFane==='bog'?bogTab():opgFane==='bed'?bedTab():opgFane==='valg'?valgTab():faneBog());
function bogTab(){const L=Object.keys(BOG),k=bogSel&&BOG[bogSel]?bogSel:L.find(k=>bogen()[k])||'skel',n=bogen()[k]||0,s=bogSider(k),T_=bogTrin(k),B=BOG[k],prik=k=>[0,1,2].map(i=>`<u class="${bogSider(k)>i?'on':''}"></u>`).join('');bogSel=k;
  return`<section><p class="hint">${bogAlle()} af ${L.length*3} sider er åbne. Hver side giver ${BOGREG.skade} % mere skade mod netop den slags.</p><div class="bogg">${L.map(q=>`<button data-bog="${q}" class="${q===k?'on':''}${bogen()[q]?'':' ukendt'}" aria-label="${bogen()[q]?FOES[q].n:'Ukendt'}">${bogen()[q]?`<img data-face="${q}" alt="">`:'<b>?</b>'}<span>${prik(q)}</span></button>`).join('')}</div></section>
  <section class="bogd">${n?`<img data-face="${k}" class="stor" alt=""><h3>${FOES[k].n}</h3><p class="sub">${n===1?'Én er faldet':fmt(n)+' er faldet'}${s?`. Du gør ${s*BOGREG.skade} % mere skade mod dem`:''}</p>${s<3?bar(n,T_[s]):'<p class="set">Alle sider er åbne.</p>'}${s?`<p>${B[1]}</p>`:'<p class="hint">Første side fortæller, hvem den var.</p>'}${s>1?`<p><b>Svaghed.</b> ${B[2]}</p>`:s?'<p class="hint">Anden side fortæller, hvordan den fældes lettest.</p>':''}`:'<h3>Ukendt</h3><p class="hint">Du har ikke mødt den endnu.</p>'}</section>`}
function bedTab(){const h=haeder(),r=haederTrin(),N=HAEDER[r],gr=[...new Set(BEDR.map(b=>b[1]))];
  return`<section><h3>Hæder</h3>${N?`${bar(h,N[0])}<p class="hint">Næste titel er <b>${N[1]}</b>, og med den følger ${N[3]}.</p>`:`<p>${h} af ${haederMax}. Du har alle titler.</p>`}${titler().length?`<p class="sub">Din titel</p><div class="seg">${titler().map(x=>`<button data-titel="${x}" class="${H.titel===x?'on':''}">${x}</button>`).join('')}</div>`:''}<h3>Tæt på</h3><ul class="ql">${taetPaa(4).map(q=>`<li><b>${q.n}</b><span>${q.t}</span>${bar(q.v,q.m)}</li>`).join('')}</ul></section>
  <section>${gr.map(g=>`<h3>${g}</h3><ul class="ql bed">${BEDR.filter(b=>b[1]===g).map(b=>{const n=bedTrin(b),f=n>=b[5].length;return`<li class="${f?'faerdig':''}"><b>${b[2]} <em>${b[5].map((_,i)=>`<u class="${i<n?'on':''}"></u>`).join('')}</em></b><span>${bedTekst(b)}</span>${f?'':bar(bedTal(b),b[5][n])}</li>`}).join('')}</ul>`).join('')}</section>`}
window.mesterTab=(kar,ud)=>{const F=faner(karFane,[['kar','Karakter'],['ud','Udseende'],...(!H.aab||H.lvl>=MEST.top-5||mestAlle()?[['mest','Mesterskab']]:[])]);if(karFane==='ud')return F+ud();if(karFane!=='mest')return F+kar();const M=mester(),fri=mestFri(),aaben=H.lvl>=MEST.top||M.n>0;
  return F+`<section class="mest"><p class="hint">${M.f&&H.lvl<MEST.top?`Evnepoint, der ikke er plads til i træet, bliver til mesterpoint. ${fri?`Du har ${fri} at give`:`Fra niveau ${MEST.top} giver erfaring dem også`}.`:aaben?`Mesterskab ${M.n}. ${fri?`Du har ${fri} mesterpoint`:H.lvl<MEST.top?`Pointene gælder stadig, og der kommer flere efter niveau ${MEST.top}`:'Næste point kommer af sig selv, når du fælder fjender'}.`:`Niveauerne stopper ved ${MEST.top}. Derefter giver erfaring mesterpoint, som aldrig hører op.`}</p>${H.lvl>=MEST.top?bar(Math.round(H.xp),naeste()):''}<div class="gren">${Object.entries(MEST.grene).map(([k,g])=>{const n=mestG(k);return`<div><h3>${g.n} <em>${n}</em></h3><button class="btn" data-mest="${k}" ${fri&&n<MEST.max?'':'disabled'}>Giv et point</button><p class="sub">${g.d} pr. point</p><ul>${g.trin.map(([v,t])=>`<li class="${n>=v?'on':''}"><b>${v}</b><span>${t}</span></li>`).join('')}</ul></div>`}).join('')}</div>${fri<mestAlle()?'<div class="row"><button class="btn alt" data-do="mestom">Fordel pointene igen</button></div>':''}</section>`};
/* portrætterne tegnes ét ad gangen, så fanen åbner med det samme */
let bogK=0;const billeder=()=>{if(bogK)return;const L=()=>[...document.querySelectorAll('#menu img[data-face]:not([src])')];const naes=()=>{const i=L()[0];if(!i){bogK=0;return}let s='data:,';try{s=portrait(i.dataset.face)}catch(e){console.error(e)}for(const q of L())if(q.dataset.face===i.dataset.face)q.src=s;bogK=requestAnimationFrame(naes)};bogK=requestAnimationFrame(naes)};
const uiB=window.uiHook;window.uiHook=(b,d)=>{if(d.fane){if(tab==='char')karFane=d.fane;else if(tab==='opt')optFane=d.fane;else opgFane=d.fane;SFX.ui()}else if(d.bog){bogSel=d.bog;SFX.ui()}else if(d.titel){H.titel=d.titel;persist();SFX.ui()}else if(d.mest){if(mestFri()>0&&mestG(d.mest)<MEST.max){mester().g[d.mest]=mestG(d.mest)+1;calc();SFX.lvl();persist()}}else if(d.do==='mestom'){mester().g={};calc();SFX.forge();persist()}else return uiB?uiB(b,d):false;draw();return true};
