/* DREADKNELL: Silas, kræmmeren, der går fra land til land. En sjælden gang holder han ved vejen med sin vogn og sin lygte og sælger én ting, som ikke findes andre steder.
   Han må ikke ligne dagens gæst (dagens.js) eller købmanden på vejen, der kan være falsk (handler i liv.js): han er ude i landene, aldrig i lejren, han er aldrig falsk, og de to står der aldrig samtidig.
   Hvor tit: der kastes lod højst hvert tiende minut, når man kommer til et land, man har været i før (saRul). Kommer han, bliver han i det land i tolv timer (Z.til), så man kan nå hjem efter guld. Bagefter går der mindst otte timer, før han kan komme igen.
   H.saelg = {n: lodtrækninger siden sidst, rul: hvornår sidst, a: landet, til: hvornår han går, naeste: hvornår han tidligst kommer igen, fro og q: hans plads, v: tingen, solgt, moedt, k: det, man har købt, set: hvor mange gange han har været der}
   Køber man den ikke, gemmer han den til næste gang og kommer lidt før. Man kan også bede om noget andet. Prisen er altid guld fra spillet.
   Tingene står i SAVARER og ligger i UNI med from:'saelger', så de aldrig falder eller kan laves i terningen. Kræfterne hedder sa_..., og tallene står i SAK. Prøves i tools/t-saelger.js */
const SAELG={til:1,lvl:7,hver:12,senest:[6,14],pause:600e3,bliver:12*36e5,vent:20*36e5,pris:1.2,lv:2,op:2,
  vej:[2,5],luft:11,start:28,ryd:10,ro:7,hej:6,hoer:30,klokke:9};
const SAK={moent:{r:7,n:3,mul:1,hver:.2},tid:{hver:12},vej:{t:3.5,mul:2,fra:1},lomme:{hver:2},haand:{hver:2,r:4.5,mul:1.1},hat:{t:1.3},lygte:{r:3.6,mul:1.2},laan:{liv:.05,mindst:.1}};
Object.assign(POW,{
  sa_moent:'Når du samler guld op, springer mønterne videre og rammer op til tre fjender.',
  sa_tid:'Hver tolvte fjende, du fælder, gør alle dine evner klar igen.',
  sa_vej:'Jo længere du løber uden at stoppe, jo hårdere rammer dit næste slag. Op til tre gange så hårdt.',
  sa_lomme:'Hver anden eliksir, du drikker, er der stadig noget i flasken. Den bliver ikke brugt op.',
  sa_haand:'En hånd, ingen kan se, slår hvert andet sekund den svageste fjende tæt på dig.',
  sa_hat:'Fjender, der får øje på dig, hilser først. De står stille et øjeblik. Bosser hilser ikke.',
  sa_lygte:'En lille lygte svæver efter dig. Fjender i dens lys tager 20 % mere skade.',
  sa_laan:'Har du ikke mana nok til en evne, betaler du resten med lidt af dit liv.'});
const SAVARER=[
  {k:'r',n:'Den sidste mønt',s:{ed:18,crit:5,gf:30},pw:'sa_moent'},{k:'m',n:'Timeglasset uden bund',s:{cdr:8,ed:16,hp:50},pw:'sa_tid'},
  {k:'b',n:'Støvler, der har gået for langt',s:{arm:20,ms:13,hp:45},pw:'sa_vej'},{k:'a',n:'Kappen med de mange lommer',s:{arm:44,hp:70,vit:8},pw:'sa_lomme'},
  {k:'g',n:'Handsker med en hånd for meget',s:{arm:20,as:10,ed:18},pw:'sa_haand'},{k:'h',n:'Hatten, der hilser',s:{arm:28,hp:60,dodge:4},pw:'sa_hat'},
  {k:'m',n:'Lygten, der ikke var til salg',s:{ed:20,mf:15,hp:45},pw:'sa_lygte'},{k:'r',n:'Blodets kvittering',s:{ed:18,mp:35,leech:2},pw:'sa_laan'}];
for(const v of SAVARER)UNI.push({...v,lv:SAELG.lvl,from:'saelger'});
PPL.silas={n:'Silas',look:'p_mads',tint:[.5,.34,.12,.8]};
const SAORD={hej:'Godt, du kom. Jeg var ved at pakke.',
  foerste:'Jeg kommer ikke tit, og jeg har aldrig mere end én ting med. Til gengæld finder du den ikke andre steder.',
  igen:'Så mødes vi igen. Vognen er tom, på nær én ting.',gemt:'Jeg gemte den til dig. Der var andre, der spurgte.',
  larm:'Vent, til de er væk. Jeg handler ikke i larm.',tak:'Pas godt på den. Der kommer ikke en til.',andet:'Som du vil. Så finder jeg noget andet til næste gang.',
  efter:['Jeg har ikke mere. Sådan er det at have én ting.','Vi ses på en anden vej. Jeg ved ikke hvilken.','Der går en rundt og ligner mig. Han har for mange tænder.'],
  ved:['Jeg bliver her lidt endnu. Hent dit guld, hvis du mangler noget.','Den løber ingen steder. Det gør jeg, men ikke i dag.']};

/* ---------- Hvornår ---------- */
const saZ=()=>H.saelg&&typeof H.saelg==='object'?H.saelg:H.saelg={n:0,set:0,k:[]};
const saKan=a=>!!(SAELG.til&&H&&!H.laan&&!H.hop&&G.land&&LAND[a]&&H.lvl>=SAELG.lvl&&(H.sted||{})[a]&&!rolig()&&!trinRo());
/* er han her nu? */
const saHer=(a=G.area,nu=Date.now())=>{const Z=H&&H.saelg;return!!(Z&&Z.a===a&&!Z.solgt&&Z.til>nu&&G.land)};
/* en ting, helten ikke har købt, helst en, der er bedre end det, han har på. Har man købt dem alle, begynder han forfra */
function saVaelg(ikke=''){const Z=saZ(),har=SAVARER.filter(v=>!Z.k.includes(v.n)&&v.n!==ikke),L=har.length?har:SAVARER.filter(v=>v.n!==ikke),god=L.filter(v=>rigtigGod(saTing(v.n))),V=god.length?god:L;return V[Math.random()*V.length|0].n}
const saTing=n=>{const i=makeItem(H.lvl+SAELG.lv,{q:4,uni:n});delete H.boss.saelgeru;i.up=SAELG.op;return i},saPris=()=>Math.round(HANDEL.fund.pris(H.lvl)*SAELG.pris/50)*50;
function saRul(a,nu=Date.now(),r=Math.random()){const Z=saZ();
  if(!(Z.til<=nu+SAELG.bliver))Z.til=0;if(!(Z.naeste<=nu+SAELG.vent))Z.naeste=0;if(!(Z.rul<=nu))Z.rul=0;   // uret på telefonen er stillet tilbage
  if(Z.a&&Z.til>nu)return;Z.a='';if(nu<Z.naeste||nu-Z.rul<SAELG.pause)return;
  Z.rul=nu;Z.n++;if(Z.n>=SAELG.senest[Z.set?1:0]||r<(Z.v?2:1)/SAELG.hver)saKom(a,nu)}
function saKom(a,nu=Date.now()){const Z=saZ();Object.assign(Z,{a,til:nu+SAELG.bliver,naeste:nu+SAELG.vent,n:0,solgt:0,moedt:0,q:null,fro:Math.random()*1e9|0,set:(Z.set||0)+1});if(!SAVARER.some(v=>v.n===Z.v))Z.v=saVaelg()}

/* ---------- Hvor ---------- */
/* et sted lige ved vejen med plads til vognen. Pladsen huskes i Z.q, så han står der igen, når man kommer tilbage. Er der kommet noget andet lige dér, står han ved siden af. Lodtrækningen er hans egen, så resten af landet er, som det plejer */
function saPlads(){const Q=saZ().q;if(Q&&naa(Q.x,Q.y)){if(udFri3(Q.x|0,Q.y|0)&&!udOptaget().some(q=>dist(q,Q)<3))return{x:Q.x,y:Q.y};const c=udNaer(Q,3);if(c)return c}const r=rng(saZ().fro||1),Y=SAELG,F=[...G.gates,G.way,...G.plads,...G.npcs,...G.things,...G.chests,...G.hs,...(VIDDER[G.area]||{steder:[]}).steder.map(s=>({x:s.x+.5,y:s.y+.5})),...lfFaste()].filter(q=>q&&isFinite(q.x));
  for(let n=0,l=1;n<9000;n++){if(n%900===899)l*=.8;const x=5+Math.floor(r()*(N-11)),y=5+Math.floor(r()*(N-11)),v=G.vejAf[y*N+x],c={x:x+.5,y:y+.5};if(v<Y.vej[0]||v>Y.vej[1]||dist(c,G.start)<Y.start*l)continue;let fri=1;
    for(let j=-2;j<=2&&fri;j++)for(let i=-3;i<=2;i++){const k=(y+j)*N+x+i;if(G.g[k]!==1||!G.naas[k]||G.vand&&G.vand[k]||G.bro&&G.bro[k]){fri=0;break}}if(fri&&!F.some(q=>dist(q,c)<Y.luft*l))return c}return null}
function saByg(){const c=saPlads();G.silas=null;if(!c)return;if(!saZ().q)saZ().q=c;const n=npcAt('silas',c.x,c.y,'enc','Kræmmer');lfRydFjender(c,SAELG.ryd);
  G.props=G.props.filter(o=>dist(o,c)>3||/^(vaeg|mur)/.test(o.m));G.pots=G.pots.filter(o=>dist(o,c)>3);G.hs.push(c);
  const P=(m,i,j,o={},b)=>{const x=c.x+i,y=c.y+j;G.props.push({m,x,y,r:0,...o});if(b)G.g[(y|0)*N+(x|0)]=2};
  P('vogn',-1.6,-.9,{r:1.35},1);G.g[(c.y-1|0)*N+(c.x-1|0)]=G.g[(c.y-1|0)*N+(c.x-3|0)]=2;P('kasse',.9,-1.1,{r:.4,s:.8},1);P('saek',-.2,-1.35,{s:.9},1);
  P('lygte',1.7,-.1,{r:Math.PI},1);G.lamps.push({x:c.x+1.7,y:c.y-.1,h:1.7,s:1.1,lr:7});G.lights.push({x:c.x+.4,y:c.y,r:8,i:1.25,c:'warm'});
  n.a=Math.PI/4;n.a0=n.a;n.enc=()=>saTal(n);G.silas=n;if(window.M3&&M3.ogsaa&&M3.slags)M3.ogsaa([M3.slags(n)])}

/* ---------- Handlen ---------- */
const saSig=t=>tale(PPL.silas.n,'silas',t,1);
function saTal(n){const Z=saZ(),p=G.p;n.a=Math.atan2(p.y-n.y,p.x-n.x);n.siger=null;SFX.talk&&SFX.talk();
  if(vaagne(n,SAELG.ro).length)return saSig(SAORD.larm);
  if(Z.solgt||!Z.v){n.nr=((n.nr??-1)+1)%SAORD.efter.length;return saSig(SAORD.efter[n.nr])}
  const v=Z.v,text=Z.gemt===v?SAORD.gemt:Z.set>1?SAORD.igen:SAORD.foerste;if(!Z.moedt){Z.moedt=1;persist()}
  dialog({who:PPL.silas.n,face:'silas',title:PPL.silas.n,text,opts:[['Se, hvad han har med',()=>{if(Z.solgt||Z.v!==v)return;const i=saTing(v),pris=saPris();
      udstil({hvem:PPL.silas.n,L:[i],pris,tag(){if(Z.solgt||Z.v!==v||H.gold<pris||!plads(i))return 0;H.gold-=pris;giv(i);saSolgt(i);return 1}})}],
    ...(Z.gemt===v?[['Find noget andet til næste gang',()=>{if(Z.solgt||Z.v!==v)return;Z.v=saVaelg(v);Z.gemt='';Z.solgt=1;saSig(SAORD.andet);persist()}]]:[]),
    ['Ikke lige nu',()=>{Z.gemt=v;saSig(SAORD.ved[(Z.ved=(Z.ved||0)+1)%SAORD.ved.length]);persist()},1]]})}
function saSolgt(i){const Z=saZ();if(!Z.k.includes(Z.v))Z.k.push(Z.v);Z.solgt=1;Z.v=Z.gemt='';calc();SFX.rare(4);SFX.lvl();ring(G.p.x,G.p.y,2.6,[1,.8,.35],0xffc860,1,.7);saSig(SAORD.tak);ev('saelger',i.n);persist()}
/* købmanden på vejen, den ægte og den falske, bliver væk, når Silas er her */
const handlerSa=handler;handler=function(){if(!saHer())return handlerSa()};
HOOK.unshift(t=>{if(t==='build'&&H&&G){G.silas=null;if(saKan(G.area))saRul(G.area)}});   // først, så de andre ved, at han kommer
HOOK.push((t,d)=>{if(!H||!G)return;
  if(t==='build'){if(saHer()&&!H.laan&&G.naas&&G.vejAf)saByg();return}
  if(t==='enter'){const n=G.silas,Z=H.saelg;if(n&&Z&&!Z.solgt)later(G.retur?2:7,()=>{if(G.silas!==n||Z.solgt)return;n.hoert=1;if(G.retur)return;SFX.kraemmer(1);besked('Du hører en lille klokke','En kræmmer holder ved vejen et sted i landet','#f2c14e',6)},1);return}
  if(t!=='tick'||G.mode!=='play'||!G.silas)return;const n=G.silas,p=G.p,Z=saZ(),l=dist(n,p);if(n.siger&&(n.siger.t+=d)>n.siger.d)n.siger=null;if(l>SAELG.hoer)return;
  if(l<SAELG.hej){hundDrej(n,Math.atan2(p.y-n.y,p.x-n.x),d);if(!n.hilst&&!Z.solgt&&!tales.length&&!vaagne(p,8).length){n.hilst=1;n.gest=['n_tale',2,0];sig(n,SAORD.hej)}}
  else if(!Z.solgt&&!vaagne(p,8).length&&every('saKlokke',SAELG.klokke))SFX.kraemmer(1-l/SAELG.hoer*.8)});

/* ---------- Kræfterne ---------- */
const hitSa=hitFoe;hitFoe=(e,mul,fx,fy,o={})=>{const w=S.pw,p=G.p;
  if(p&&w.has('sa_lygte')&&dist(e,p)<SAK.lygte.r+e.T.r)mul*=SAK.lygte.mul;
  if(p&&w.has('sa_vej')&&p.saV>=SAK.vej.fra&&!o.ally&&!o.dot&&e.hp>0){const K=SAK.vej,v=Math.min(1,p.saV/K.t);p.saV=0;mul*=1+K.mul*v;o={...o,w:(o.w||1)+v};if(v>.6)ring(e.x,e.y,1.2,[1,.8,.5],0xffc880,6,.3)}
  return hitSa(e,mul,fx,fy,o)};
const skillSa=useSkill;useSkill=(id,sigt)=>{const p=G.p,k=id&&SK(id),K=SAK.laan;
  if(!p||!k||!k.use||!S.pw.has('sa_laan')||S.pw.has('blodpagt')||G.free||G.safe||p.dead||p.gratis>G.t||p.mp>=k.cost||(p.cds[id]||0)>0||p.hp<S.hp*K.mindst)return skillSa(id,sigt);
  const mp=p.mp;p.mp=k.cost;const ok=skillSa(id,sigt),brugt=(p.cds[id]||0)>0||p.mp<k.cost;p.mp=Math.min(p.mp,mp);if(brugt){p.hp=Math.max(1,p.hp-S.hp*K.liv);say(p,'På kredit','#ff9a8a',16,2.4)}return ok};
kampHook((t,d)=>{const p=G.p;if(!p||!H||!S||!S.pw||p.dead)return;const w=S.pw;
  if(t==='gold'&&w.has('sa_moent')&&!G.safe&&every('sa_moent',SAK.moent.hver)){const K=SAK.moent;for(const e of omkring(p,K.r).filter(e=>e.awake).sort((a,b)=>dist(a,p)-dist(b,p)).slice(0,K.n)){G.fx.push({bolt:1,x:p.x,y:p.y,x2:e.x,y2:e.y,l:.2,sd:R()*9,c3:[1,.8,.3],lc:0xffc850});hitFoe(e,K.mul,0,0,{ally:1,w:1.2})}}
  if(t==='kill'&&w.has('sa_tid')&&(p.saT=(p.saT||0)+1)>=SAK.tid.hver){p.saT=0;for(const q in p.cds)p.cds[q]=0;say(p,'Forfra','#ffe6a0',19,2.6);ring(p.x,p.y,1.8,[1,.9,.6],0xffe6a0,6,.5);SFX.rune()}
  if(t==='potion'&&w.has('sa_lomme')&&G.area!=='bane'&&(p.saL=(p.saL||0)+1)%SAK.lomme.hver===0){H.pots=Math.min(potMax(),H.pots+1);say(p,'Der er mere i den','#ffb0a0',16,2.6)}
  if(t!=='tick'||G.mode!=='play'||G.safe)return;
  if(w.has('sa_vej')){const K=SAK.vej;p.saV=p.mv>.7||p.dash>0?Math.min(K.t,(p.saV||0)+d):p.atk>0?p.saV||0:Math.max(0,(p.saV||0)-d*3)}
  if(w.has('sa_haand')&&(p.saH=(p.saH||0)-d)<=0){const K=SAK.haand,e=omkring(p,K.r).filter(e=>e.awake&&!(e.usyn>0)).sort((a,b)=>a.hp-b.hp)[0];if(e){p.saH=K.hver;const a=Math.atan2(e.y-p.y,e.x-p.x);G.fx.push({stjerne:1,x:e.x,y:e.y,z:1,l:.25,m:.25,s:1.5,a,c3:[.85,.8,1]});SFX.swing();hitFoe(e,K.mul,Math.cos(a)*.5,Math.sin(a)*.5,{ally:1,w:1.6})}}
  if(w.has('sa_hat'))for(const e of G.foes)if(e.awake&&!e.saH&&e.hp>0&&!(e.born>0)){e.saH=1;if(!e.boss&&!e.kz&&!e.friend&&!e.passive&&dist(e,p)<14)e.stun=Math.max(e.stun||0,SAK.hat.t)}});

/* ---------- Kort og tegning ---------- */
const kortSa=window.stederPaaKort;window.stederPaaKort=()=>{const L=kortSa?kortSa():[],n=G.silas;if(n&&n.hoert&&!saZ().solgt&&dist(n,G.p)>10)L.push({x:n.x,y:n.y,f:0});return L};
{const f0=window.tegnOrd;window.tegnOrd=(X,f,W,HT)=>{const n=G.mode==='play'&&G.silas;if(n&&!n.siger&&!saZ().solgt&&dist(n,G.p)<16){const[x,y]=GFX.project(n.x,n.y,3.3);if(x>0&&y>0&&x<W&&y<HT)bannerF(X,x,y+Math.sin(G.t*2.4)*2*f,34*f,SALGM)}if(f0)f0(X,f,W,HT)}}
/* vognens små lygter og den lygte, man kan købe. gfx.js kalder denne for hvert billede */
const tegnSa=window.livTegn;window.livTegn=(X,t)=>{if(tegnSa)tegnSa(X,t);if(!G||!G.p||G.mode==='title')return;const{bb,dd,part,light}=X,p=G.p,V=[1,.72,.3],n=G.silas;
  if(n&&dist(n,p)<20){for(const[i,j,h,s]of[[-2.2,-.7,1.5,.9],[-1.1,-.6,1.75,1.1],[-1.7,-1.4,1.95,.8]]){const x=n.x+i+.05*Math.sin(t*1.7+i*3),y=n.y+j;bb.add(x,h,y,.6*s,.6*s,V,1,.5+.08*Math.sin(t*5+i));bb.add(x,h,y,.15*s,.2*s,[1,.93,.7],1,1.4)}dd.add(n.x-.3,.04,n.y-.2,3.2,0,V,6,.22,t*.05);if(Math.random()<.08)part.add(n.x-1.6+Math.random()*1.6-.8,1.4+Math.random(),n.y-.8+Math.random()*.8-.4,V,.05)}
  if(S&&S.pw&&S.pw.has('sa_lygte')&&!p.dead&&!G.safe){const L=p.saLy||(p.saLy={x:p.x-.7,y:p.y-.7});const l=dist(L,p);if(l>8){L.x=p.x-.7;L.y=p.y-.7}else if(l>.95){const k=Math.min(1,(l-.95)*.12);L.x+=(p.x-L.x)*k;L.y+=(p.y-L.y)*k}
    const h=1.75+.12*Math.sin(t*2.3);bb.add(L.x,h,L.y,1,1,V,1,.55);bb.add(L.x,h,L.y,.2,.28,[1,.94,.72],1,1.7);dd.add(p.x,.04,p.y,SAK.lygte.r,0,V,6,.2,t*.1);light(L.x,h,L.y,0xffb850,7)}};
