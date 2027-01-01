/* DREADKNELL: folk, der bor ude i landene, og deres opgaver. Selve personerne og ordene står i landfolk_data.js. Her er reglerne:
   1. Hver person står altid det samme sted. Man går selv hen og taler. Siger man "Ikke nu", står personen der stadig, og intet åbner af sig selv. Mens den rolige begyndelse varer (rolig), er de der ikke.
   2. En opgave (id'er begynder med l_, q.land er landet) er en række trin. H.q[id].trin er det trin, man er nået til, har er det, man har fundet eller hørt på trinnet, og km er, hvor langt en, man følger, er kommet.
      Intet kan mislykkes: går man, dør man eller lukker spillet, bygges trinnet op igen, når man kommer tilbage. Et forkert valg slutter også opgaven, bare med andre ord.
   3. Trinnene (k): spor: følg sporene til et sted. jagt: fæld én bestemt fjende. find: rør ved en eller flere ting. foelg: følg en person, der selv går forrest. vagt: hold vagt ved et sted, mens natten går.
      hoer: tal med flere, i den rækkefølge man vil. tal: tal med én, også i et andet land. dom: vælg, hvem der lyver.
      Flere slags trin kan lægges i LFK fra andre filer: LFK.navn={byg(r),tik(r,d),maerker(r,til),fjern(r)}. r er trinnet i gang (q, T, i), til(m) sætter et mærke, og T.antal er, hvor mange gange noget skal ske. ved må være ét sted eller en liste.
   4. Er der allerede to sideopgaver, lægges en af de gamle til side (tagOpgave i fokus.js), aldrig den nye.
   lfTik holder øje med, hvilke trin der hører til her og nu, og bygger dem op og fjerner dem igen. Alle tal står i LFT. Prøves i tools/t-landfolk.js. */
const LFT={ryd:9,luft:{port:8,sted:9,plads:7,lys:6,folk:9},naer:1.5,hils:5.5,kom:15,
  spor:{station:10,naer:4.4,fremme:4.5,ses:13},
  foelg:{fart:4.7,vent:8.5,fare:6.5,fremme:1.6,husk:6},
  vagt:{fra:.02}};
const LFK={};
const LFOLK={};                                      // id -> personen
/* skriver et lands folk ind: PPL, stemme og opgaver. who er altid den, der giver opgaven */
function landFolk(a,...L){for(const p of L){LFOLK[p.id]=p;p.a=a;PPL[p.id]={n:p.n,look:p.look,tint:p.tint||[.4,.35,.3,.7]};if(!p.q)continue;const q=p.q;q.who=p.id;q.land=a;q.f=0;q.type='land';
  Object.defineProperty(q,'a',{get(){const T=lfTrin(q);return T&&lfOmr(q,T)||a},enumerable:true});
  Object.defineProperty(q,'go',{get(){const T=lfTrin(q)||q.trin[0],n=lfAntal(T);return T.go+(n>1?` (${Math.min(lfTael(q),n)} af ${n})`:'')},enumerable:true});nyeOpgaver(q)}}
const lfTrin=q=>{const s=typeof H!=='undefined'&&H&&H.q&&H.q[q.id];return s&&s.s===1?q.trin[Math.min(s.trin||0,q.trin.length-1)]:null};
const lfOmr=(q,T)=>T.a||T.hos&&LFOLK[T.hos].a||q.land,lfAntal=T=>T.antal?T.antal:T.k==='find'?T.ved.length:T.k==='hoer'?Object.keys(T.hvem).length:1;
const lfTael=q=>{let n=0;for(let h=qs(q.id).har||0;h;h>>=1)n+=h&1;return n};
const lfHer=()=>!!(H&&!H.laan&&G.land&&G.naas&&G.vejAf&&!rolig()),lfKan=q=>!rolig()&&!koebSpaer(q)&&!(H.q[q.id]||{}).s,lfNpc=id=>(G.npcs||[]).find(n=>n.lf===id)||null;

/* ---------- Stederne ---------- */
/* det nærmeste gode felt til ved. Alle landets steder findes på én gang og i samme rækkefølge, så de altid er de samme */
function lfSteder(a){if(lfGemt&&lfGemt.g===G.g)return lfGemt.S;const Y=LFT.luft,S={},T=[],F=[...G.gates.filter(q=>q.ud||LAND[a].porte.some(p=>p.a===q.til)).map(q=>[q,Y.port]),[G.way,Y.plads],...(VIDDER[a]||{steder:[]}).steder.map(s=>[{x:s.x+.5,y:s.y+.5},Y.sted]),...G.plads.map(p=>[p,Y.plads]),...lysSteder(a).map(p=>[p,Y.lys])];
  const plads5=(x,y)=>{for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++)if(G.g[(y+j)*N+x+i]!==1)return false;return true};   // plads til det, de stiller op
  const find=(ved,folk,bred=folk)=>{for(let l=1;l>.15;l*=.75){let b=null,m=13;for(let j=-12;j<=12;j++)for(let i=-12;i<=12;i++){const x=ved[0]+i,y=ved[1]+j,d=Math.hypot(i,j);if(d>=m||x<4||y<4||x>N-5||y>N-5)continue;const k=y*N+x,s={x:x+.5,y:y+.5};if(!G.naas[k]||!udFri3(x,y)||bred&&l>.5&&!plads5(x,y)||G.vejAf[k]<(folk?2:3)*l||F.some(([o,r])=>dist(o,s)<r*l)||T.some(o=>dist(o,s)<(folk?Y.folk:4)*l))continue;m=d;b=s}if(b){T.push(b);return b}}return{...G.start}};
  const P=Object.values(LFOLK);for(const p of P)if(p.a===a)S[p.id]=find(p.ved,1);
  for(const p of P)if(p.q)p.q.trin.forEach((t,i)=>{if(lfOmr(p.q,t)!==a||!t.ved)return;const L=Array.isArray(t.ved[0])?t.ved:[t.ved];S[p.q.id+i]=L.map(v=>find(v,0,t.k==='foelg'))});lfGemt={g:G.g,S};return S}
/* revner, huler, kæmper og hændelser lodtrækkes, hver gang man kommer. De holder sig fra dem, der bor her */
const lfFaste=()=>lfHer()&&lfNogen()?Object.values(lfSteder(G.area)).flat():[],stedLf=sted;sted=function(min,o={}){const F=lfFaste();if(!F.length)return stedLf(min,o);const u={...o,fra:[...(o.fra||[]),...F]};let c=null;for(let i=0;i<12;i++){c=stedLf(min,u)||c;if(!c||!F.some(q=>dist(q,c)<LFT.ryd))break}return c};
let lfGemt=null;const lfNogen=()=>Object.values(LFOLK).some(p=>p.a===G.area);
const lfSted=(q,i,n=0)=>(G.lf.S[q.id+i]||[])[n]||G.start;
/* den, man har fulgt hjem, bliver boende der */
const lfHjem=p=>{const q=p.q,i=q&&qdone(q.id)?q.trin.findIndex(t=>t.k==='foelg'):-1;return i<0?G.lf.S[p.id]:lfSted(q,i)};
/* kun landets egne flokke viger. Sjældne dyr og dem, der hører til et fund eller en hændelse, bliver */
function lfRydFjender(m,r=LFT.ryd){const alm=new Set((G.flokke||[]).flatMap(c=>c.sted?[]:c.foes||[]));G.foes=G.foes.filter(e=>dist(e,m)>r||!alm.has(e)||e.awake)}

/* ---------- Personerne ---------- */
function lfInd(p){const m=lfHjem(p),n=npcAt(p.id,m.x,m.y,'enc','Tal');Object.assign(n,{lf:p.id,a:Math.atan2(G.way.y-m.y,G.way.x-m.x),enc:()=>lfTal(p,n)});if(window.M3&&M3.ogsaa&&M3.slags)M3.ogsaa([M3.slags(n)]);return n}
/* det, de har stillet op omkring sig: [ting, dx, dy, størrelse, spærrer]. Sættes kun, når landet bygges */
function lfTing(p){lfStil(G.lf.S[p.id],p.ting);if(p.hjem)lfStil(lfSted(p.q,p.q.trin.findIndex(t=>t.k==='foelg')),p.hjem)}
function lfStil(m,L){G.props=G.props.filter(o=>!/^(Q_drive|Q_busk|busk|Q_vifte|bregne)$/.test(o.m)||dist(o,m)>LFT.naer+.6);for(const[t,dx,dy,s=1,b=0]of L||[]){const x=m.x+dx,y=m.y+dy,k=(y|0)*N+(x|0);if(G.g[k]!==1)continue;if(b)G.g[k]=2;G.props.push({m:t,x,y,r:(dx*7+dy*3)%6,s});if(/^(baalsted|candles|lygte)$/.test(t)){const stor=t!=='candles';G.lamps.push({x,y,h:t==='lygte'?1.7:stor?.5:.36,s:stor?1.1:.4,lr:6});G.lights.push({x,y,r:stor?7:4,i:1.1,c:'warm'})}}G.pots=G.pots.filter(o=>dist(o,m)>1.8)}
/* det trin, der venter på netop denne person */
function lfVenter(p){for(const o of Object.values(LFOLK)){const q=o.q,T=q&&!(H.q[q.id]||{}).vent&&lfTrin(q);if(!T)continue;if((T.k==='tal'||T.k==='dom')&&(T.hos||q.who)===p.id)return{q,T};if(T.k==='hoer'&&T.hvem[p.id]){const i=Object.keys(T.hvem).indexOf(p.id);if(!(qs(q.id).har>>i&1))return{q,T,i}}}return null}
const lfSig=(p,t,now=1)=>tale(p.n,p.id,t,now);
function lfTal(p,n){const q=p.q,s=q&&(H.q[q.id]||{}),V=lfVenter(p);n.a=Math.atan2(G.p.y-n.y,G.p.x-n.x);n.siger=null;SFX.talk&&SFX.talk();
  if(V){const{q,T,i}=V,til=()=>{if(lfTrin(q)===T)lfVidere(q)};
    if(T.k==='hoer'){const S=qs(q.id);S.har=(S.har||0)|1<<i;lfSig(p,T.hvem[p.id]);if(lfTael(q)>=lfAntal(T))til();else{lfMaerker(q);goal();persist()}return}
    if(T.k==='tal')return dialog({who:p.n,face:p.id,title:q.n,text:T.t,opts:[[T.sv,til]]});
    return dialog({who:p.n,face:p.id,title:q.n,text:T.t,opts:[...T.o.map((o,j)=>[o[0],()=>{if(lfTrin(q)!==T)return;qs(q.id).valg=j;til()}]),['Jeg er ikke sikker endnu',null,1]]})}
  if(q&&lfKan(q))return dialog({who:p.n,face:p.id,title:q.n,text:q.t,opts:[['Ja, jeg hjælper',()=>{if(!lfKan(q))return;tagOpgave(q);qs(q.id).trin=0;if(q.ja)lfSig(p,q.ja);lfTik(1)}],['Ikke nu',()=>{lfSig(p,q.nej)},1]]});
  if(s&&s.s===1){if(s.vent)tagFrem(q);const T=lfTrin(q);return lfSig(p,T.imens||q.imens)}
  if(q&&s.s===3&&!s.h){s.h=1;persist();return lfSig(p,lfTak(q))}
  const L=(q&&s.s!==3?p.ord:lfEfter(p)?p.efter:p.ord).filter(s=>!forbi(s));n.nr=((n.nr??-1)+1)%L.length;lfSig(p,L[n.nr])}
/* en uden egen opgave siger noget nyt, når den opgave, personen er en del af, er klaret */
const lfEfter=p=>!!p.efter&&(p.q?qdone(p.q.id):p.med?qdone(p.med):true);
const lfTak=q=>{const d=q.trin.find(t=>t.k==='dom'),v=qs(q.id).valg;return d&&d.o[v]?d.o[v][1]:q.d};

/* ---------- Trinnene ---------- */
function lfMaerke(q,m){const k={x:m.x,y:m.y,q:q.id};if(m.k)k.lfn=m;G.markers.push(k);return k}
/* mærkerne siger, hvor ruten går hen */
function lfMaerker(q){const r=G.lf.r[q.id];if(!r)return;G.markers=(G.markers||[]).filter(m=>m.q!==q.id);const T=r.T,S=qs(q.id),til=m=>m&&lfMaerke(q,m);
  if(T.k==='spor')til(r.L[r.n]||r.m);else if(T.k==='find')for(const o of r.O)til(o);else if(T.k==='jagt'){if(r.e)G.markers.push({x:r.e.x,y:r.e.y,q:q.id,e:r.e})}else if(T.k==='foelg')til(r.v);else if(T.k==='vagt')til(r.m);else if(LFK[T.k])LFK[T.k].maerker(r,til);
  else if(T.k==='hoer')Object.keys(T.hvem).forEach((id,i)=>S.har>>i&1||til(lfNpc(id)));else til(lfNpc(T.hos||q.who));if(typeof ruteT!=='undefined')ruteT=-99}
const lfTingNy=(q,o)=>{const t={s:1,...o,lfq:q.id,q:q.id};G.things.push(t);return t};
function lfByg(q,T){const i=q.trin.indexOf(T),S=qs(q.id),r=G.lf.r[q.id]={q,T,i,n:0,t:0},fra=G.lf.S[T.fra||q.who]||G.start;
  if(T.k==='spor'){const m=r.m=lfSted(q,i),V=udStroem(()=>udNed(udFelt(m),fra.x,fra.y)),Y=LFT.spor;r.V=[];r.L=[];lfRydFjender(m);
    for(let j=3;j<V.length-3;j+=2){const a=V[j],b=V[Math.min(V.length-1,j+3)],o=V[Math.max(0,j-2)];r.V.push({x:(a.x*2+b.x+o.x)/4,y:(a.y*2+b.y+o.y)/4,a:Math.atan2(b.y-o.y,b.x-o.x),i:j})}
    for(let j=Y.station;j<V.length-6;j+=Y.station)r.L.push({x:V[j].x,y:V[j].y,i:j});r.n=Math.min(S.har||0,r.L.length)}
  else if(T.k==='jagt'){const m=T.her?lfSted(q,i-1):lfSted(q,i),lv=G.lv;lfRydFjender(m);G.lv=niveau(m,LANDPORT());try{const e=r.e=foe(T.f,m.x,m.y,{el:1,mods:T.mods||[]});e.lv=G.lv;e.name=T.navn;e.sc=T.sc||1.35;e.max=e.hp=e.hp*(T.hp||1);e.lfq=q.id;if(T.farve)e.toning=T.farve;if(T.her&&dist(m,G.p)<12){e.awake=true;e.born=.7;SFX.roar&&SFX.roar()}}finally{G.lv=lv}if(window.M3&&M3.ogsaa&&M3.slags)M3.ogsaa([M3.slags(r.e)])}
  else if(T.k==='find'){r.O=[];T.ved.forEach((v,j)=>{if(S.har>>j&1)return;const m=lfSted(q,i,j),t=lfTingNy(q,{x:m.x,y:m.y,m:T.m,s:T.s||1,lab:T.lab,on(){if(t.used)return;t.used=1;G.things=G.things.filter(o=>o!==t);r.O=r.O.filter(o=>o!==t);S.har=(S.har||0)|1<<j;const n=lfTael(q);SFX.item();ring(t.x,t.y,2,[1,.75,.3],0xffc060,1,.5);if(T.ord&&T.ord[n-1])tale('','',T.ord[n-1]);if(T.amb)ambush(t,T.amb+(G.lv>5?1:0));if(n>=T.ved.length)lfVidere(q);else{lfMaerker(q);goal();persist()}}});r.O.push(t);lfRydFjender(m,5)})}
  else if(T.k==='foelg'){const m=r.m=lfSted(q,i),n=r.v=lfNpc(q.who)||lfInd(LFOLK[q.who]),V=vejTil(fra,m)||[m];r.V=V;const k=Math.min(S.km||0,V.length-1);if(k>0){n.x=V[k].x;n.y=V[k].y}r.bag=(T.bag||[]).filter(b=>b*V.length>k+4);n.gaar=1;n.v=0;n.sti=null;lfRydFjender(m)}
  else if(T.k==='vagt'){const m=r.m=lfSted(q,i);lfRydFjender(m);const o=r.o=lfTingNy(q,{x:m.x,y:m.y,m:T.m,s:T.s||1,lab:T.lab,hold:1,on(){if(o.used||G.hold)return;o.used=1;if(ude()&&!erNat()){H.ur=DOGN.faser.nat.fra+LFT.vagt.fra;G.fase=fase();calc();besked(...DOGN.skift.nat,'#9fb4ff')}G.hold={lfq:q.id,q:{n:q.n,done(){G.hold=null;if(ude()){H.ur=DOGN.faser.morgen.fra+LFT.vagt.fra;G.fase=fase();calc();besked(...DOGN.skift.dag,'#ffe0a0')}lfVidere(q)}},o,t:T.sek,w:3,stille:1};if(T.ord)tale('','',T.ord);SFX.chest&&SFX.chest();goal()}})}
  else if(LFK[T.k])LFK[T.k].byg(r);
  lfMaerker(q);goal();return r}
function lfFjern(id){const r=G.lf.r[id];if(!r)return;delete G.lf.r[id];if(LFK[r.T.k]&&LFK[r.T.k].fjern)LFK[r.T.k].fjern(r);G.things=G.things.filter(t=>t.lfq!==id);G.markers=(G.markers||[]).filter(m=>m.q!==id);G.foes=G.foes.filter(e=>e.lfq!==id||e.hp<=0);if(G.hold&&G.hold.lfq===id)G.hold=null;
  if(r.v){const n=r.v,m=G.lf.S[n.lf];n.gaar=0;n.mv=0;n.v=0;if(!qdone(id)&&dist(n,G.p)>LFT.kom){n.x=m.x;n.y=m.y}}if(typeof ruteT!=='undefined')ruteT=-99}
/* trinnet er klaret. Det sidste giver belønningen, dér hvor man står */
function lfVidere(q){const S=qs(q.id),T=lfTrin(q);if(!T)return;lfFjern(q.id);S.trin=(S.trin||0)+1;delete S.har;delete S.km;if(T.slut)tale('','',T.slut);
  if(S.trin<q.trin.length){lfTik(1);goal();marks();persist();return}
  complete(q);const p=LFOLK[q.who],n=lfNpc(q.who);if(n&&T.k==='foelg')n.hjem=lfHjem(p);if(n&&dist(n,G.p)<9){S.h=1;later(.5,()=>lfSig(p,lfTak(q),0),1)}lfTegn();persist()}

/* ---------- Undervejs ---------- */
function lfSporTik(r){const Y=LFT.spor,p=G.p;for(let i=r.L.length;i-->r.n;)if(dist(r.L[i],p)<Y.naer){if(!r.n&&r.T.ord)tale('','',r.T.ord);r.n=i+1;qs(r.q.id).har=r.n;SFX.item();lfMaerker(r.q);break}if(dist(r.m,p)<Y.fremme)lfVidere(r.q)}
/* personen går forrest, venter på en og står stille, når der er fjender */
function lfFoelgTik(r,d){const n=r.v,p=G.p,Y=LFT.foelg,l=dist(n,p),S=qs(r.q.id);r.mk=r.mk||G.markers.find(m=>m.q===r.q.id);if(r.mk){r.mk.x=n.x;r.mk.y=n.y}
  const fare=vaagne(n,Y.fare).length>0;if(p.dead||fare||l>Y.vent){hundGaa(n,null,0,d);n.sti=null;if(l>.4&&!fare)hundDrej(n,Math.atan2(p.y-n.y,p.x-n.x),d);if(fare&&!r.bange){r.bange=1;if(r.T.bange)lfSig(LFOLK[r.q.who],r.T.bange,0)}return}
  let k=S.km||0;while(k<r.V.length-1&&(dist(r.V[k],n)<1.2||dist(r.V[k+1],n)<dist(r.V[k],n)))k++;if(k-(r.gemt||0)>=Y.husk){r.gemt=k;persist()}S.km=k;hundGaa(n,r.m,Y.fart,d);
  if(r.bag.length&&k>=r.bag[0]*r.V.length){r.bag.shift();ambush(n,(r.T.amb||3)+(G.lv>6?1:0))}
  const L=r.T.snak||[];if(r.n<L.length&&k>=(r.n+.35)/L.length*r.V.length*.9&&!tales.length){lfSig(LFOLK[r.q.who],L[r.n],0);r.n++}
  if(dist(n,r.m)<Y.fremme){n.mv=0;lfVidere(r.q)}}
/* hvad der skal stå over hovedet på dem */
function lfTegn(){for(const n of G.npcs)if(n.lf){const q=LFOLK[n.lf].q;n.tegn=lfVenter(LFOLK[n.lf])?'klar':q&&lfKan(q)?'ny':q&&(H.q[q.id]||{}).s===1?'igang':''}}
function lfTik(nu){if(!G.lf||G.lf.g!==G.g)return;
  for(const p of Object.values(LFOLK))if(p.a===G.area&&!lfNpc(p.id)&&(nu===2||dist(lfHjem(p),G.p)>LFT.kom))lfInd(p);
  for(const p of Object.values(LFOLK)){const q=p.q;if(!q)continue;const s=H.q[q.id]||{},T=!s.vent&&lfTrin(q),her=T&&lfOmr(q,T)===G.area,r=G.lf.r[q.id];if(r&&(!her||r.T!==T))lfFjern(q.id);if(her&&!G.lf.r[q.id])lfByg(q,T)}lfTegn()}
HOOK.push((t,d)=>{if(!H||!G)return;
  if(t==='build'){G.lf=null;if(!lfHer()||!lfNogen())return;G.lf={g:G.g,r:{},S:lfSteder(G.area)};for(const p of Object.values(LFOLK))if(p.a===G.area){lfRydFjender(lfHjem(p));lfTing(p)}lfTik(2);return}
  if(!G.lf||G.lf.g!==G.g){if(t==='tick'&&!G.lf&&every('lfSen',2)&&lfHer()&&lfNogen()){G.lf={g:G.g,r:{},S:lfSteder(G.area)};lfTik()}return}   // den rolige begyndelse sluttede, mens man var her
  if(t==='kill'&&d.lfq){const q=Q[d.lfq],T=q&&lfTrin(q);if(T&&T.k==='jagt')lfVidere(q);return}
  if(t!=='tick'||G.mode!=='play')return;const p=G.p;if(every('lfTik',.4))lfTik();
  for(const id in G.lf.r){const r=G.lf.r[id];if(!p.dead&&r.T.k==='spor')lfSporTik(r);else if(r.T.k==='foelg')lfFoelgTik(r,d);else if(!p.dead&&LFK[r.T.k])LFK[r.T.k].tik(r,d)}
  for(const n of G.npcs){if(!n.lf)continue;if(n.siger&&(n.siger.t+=d)>n.siger.d)n.siger=null;if(n.gaar)continue;const l=dist(n,p);if(n.hjem){if(dist(n,n.hjem)>.4){hundGaa(n,n.hjem,2.2,d);continue}n.hjem=null;n.v=n.mv=0}
    if(l<LFT.kom&&!n.hentet&&typeof FORTAEL!=='undefined'&&fortTil()&&AC){n.hentet=1;const P=LFOLK[n.lf],L=FORTAEL.linje((P.q&&!qdone(P.q.id)?P.q.t:P.ord[0]).split('\n')[0],n.lf);if(L)FORTAEL.hent(L[0])}   // stemmen er klar, når man er henne ved dem
    if(l<LFT.hils)hundDrej(n,Math.atan2(p.y-n.y,p.x-n.x),d);
    if(l<LFT.hils&&!n.hilst&&n.tegn==='ny'&&!tales.length&&!vaagne(p,8).length){n.hilst=1;n.gest=['n_tale',2,0];sig(n,LFOLK[n.lf].hej)}}});

/* sporene på jorden: støvler, der har gået her. gfx.js kalder denne for hvert billede */
const tegnLf=window.livTegn;window.livTegn=(X,t)=>{if(tegnLf)tegnLf(X,t);if(!G||!G.p||!G.lf||G.lf.g!==G.g||G.mode==='title')return;const{dd,db}=X,p=G.p,Y=LFT.spor;
  for(const id in G.lf.r){const r=G.lf.r[id];if(r.T.k!=='spor')continue;const til=(r.L[r.n]||{i:1e9}).i+3,c=r.T.farve||[1,.62,.22];
    for(const q of r.V){const e=dist(q,p);if(q.i>til||e>Y.ses)continue;const v=(q.i>til-Y.station-4?1.1+.25*Math.sin(t*2.4+q.i):.55)*clamp((Y.ses-e)/3,0,1),u=Math.cos(q.a),s=Math.sin(q.a),b=q.i%4<2?.16:-.16;
      for(const[l,z]of[[.13,.15],[-.13,.11]]){const x=q.x+u*l-s*b,y=q.y+s*l+u*b;db.add(x,.02,y,z,0,[.05,.03,.02],1,Math.min(1,v));dd.add(x,.045,y,z*1.7,0,c,6,v*.8,x,.2)}}}};
