/* DREADKNELL: mere at finde i landene. Alt herinde er valgfrit, intet af det står på vejen, og intet åbner et vindue.
   1. De glemte lys. I hvert land står der tre kolde fyrfade, altid de samme steder. Det ene står frit, det andet er gemt under krukker, og til det tredje viser en lygtemand vej.
      Et fyrfad tændes ved at gå hen til det. Det tredje lys i et land giver landets gave, som gør helten stærkere for altid (GAVELYS). H.hemm.lys[land] er de tændte.
   2. Små hændelser. To pr. besøg ud af fire (UHAEND): kisten, der flytter sig, blodstenen, den sovende og ilden, der skal bæres. De sætter ingen nye fjender på vejen.
   3. Spor. Et sjældent væsen i et land (SJAELDNE i data.js) har efterladt spor fra vejen og ud til det. nat:1 på et væsen betyder, at det kun går om natten.
   Den rolige begyndelse (rolig) og de rolige trin (trinRo) er der først ingen hændelser i. Alle tal står i UDF. Tilfældet kommer fra sin egen strøm, så resten af landet er det samme som før. */
const UDF={
  lys:{vej:7,luft:11,imellem:24,plads:2.6,ryd:5,taend:1.4,xp:.03,krukker:8,rest:3,vaette:{skridt:[16,30],naer:5,fart:7.4,vej:2.5}},
  haend:2,luft:9,
  drille:{naer:2.4,spring:2,skridt:[8,15]},
  blod:{r:1.8,hvert:.55,liv:.06,bund:.25,trin:10,ro:8},
  sover:{bunker:5,r:1.9,fare:.06,buff:45},
  ild:{skridt:[34,60],fart:6.4,luft:1.6,ekstra:3,naa:1.5,xp:.04,buff:45},
  spor:{hvert:4,slut:5,skridt:[16,46],naer:2.4,syn:11,max:9}};
const GAVELYS={mark:{hpp:3},skov:{reg:1.5},slagge:{ed:3},kyst:{ms:3},vidde:{cdr:3},lund:{mreg:1},mose:{dodge:2},oerken:{gf:15},vindeby:{mf:10},tinder:{crit:2}};
Object.assign(LOOT,{
  glemtlys:[{gem:1},{p:.35,rune:1},{n:3,gold:[6,12,1.1]}],
  drillekiste:[{q:[.4,3,2],item:{},lv:1},{gem:1},{n:3,gold:[8,16,1.2]}],
  sovende:[{p:.3,item:{luck:1.8}},{p:.35,gem:1},{n:2,gold:[6,12,1.1]}],
  baaret:[{q:[.45,3,2],item:{},lv:1},{p:.6,rune:1},{gem:1},{n:3,gold:[8,16,1.2]}]});

/* ti sjældne væsner mere, mindst ét i hvert land. De er lavet af landets egne fjender, så deres figurer allerede er hentet */
Object.assign(SJAELDNE,{
  hvidedame:{n:'Den hvide dame',k:'wraith',mods:['frost','spring','vamp'],sc:1.5,farve:[.92,.95,1,.75],omr:['mark'],nat:1,ord:'Hun går den samme vej hver nat. Hun har glemt hvorhen.'},
  kulkonge:{n:'Kulkongen',k:'brute',mods:['ild','sej','brag'],sc:1.35,farve:[.08,.05,.04,.8],omr:['skov'],ord:'Han brændte skoven én gang. Den har ikke glemt det.'},
  gnist:{n:'Gnistmoderen',k:'imp',mods:['ild','mangfold','hurtig'],sc:2.1,farve:[1,.62,.12,.65],omr:['slagge'],nat:1,ord:'Hver gnist herude er et af hendes børn.'},
  maane:{n:'Månesangeren',k:'sirene',mods:['regn','helende','spring'],sc:1.45,farve:[.85,.9,1,.6],omr:['kyst'],nat:1,ord:'Hun synger kun, når månen hører efter.'},
  seer:{n:'Den blinde stjerneseer',k:'praest',mods:['straale','skjold','sej'],sc:1.45,farve:[.95,.85,.5,.55],omr:['vidde'],ord:'Han så for længe på den forkerte stjerne.'},
  sangmoder:{n:'Sangmoderen',k:'skovaand',mods:['helende','lyn','spring'],sc:1.5,farve:[1,.8,.3,.5],omr:['lund'],ord:'Alle viser i skoven begyndte med hende.'},
  brud:{n:'Mosebruden',k:'mosefolk',mods:['vamp','sump','staerk'],sc:1.5,farve:[.88,.9,.82,.65],omr:['mose'],nat:1,ord:'Brylluppet blev udsat. Hun venter stadig.'},
  guldskarab:{n:'Den gyldne skarabæ',k:'skarab',mods:['skjold','sej','ild'],sc:2,farve:[1,.72,.15,.7],omr:['oerken'],ord:'Den rullede solen op hver morgen. Så tabte den den.'},
  lygte:{n:'Lygtetænderen',k:'byvagt',mods:['ild','staerk','laenket'],sc:1.35,farve:[1,.7,.25,.45],omr:['vindeby'],nat:1,ord:'Han tændte hver lygte i byen. Ingen slukkede ham.'},
  tusind:{n:'Tusindklang',k:'krystalgolem',mods:['regn','brag','sej'],sc:1.3,farve:[.6,1,.95,.5],omr:['tinder'],ord:'Slå på den, og hele bjerget svarer.'}});

const udStroem=f=>{const r=R;R=rng((G.seed||Math.random()*1e9)^0x2b7c9d1);try{return f()}finally{R=r}};
const udLys=a=>{const h=hem();h.lys=h.lys||{};return h.lys[a]||[]};
const udSted=()=>!!(H&&!H.laan&&G.land&&LAND[G.area]&&G.naas);

/* ---------- Veje gennem landet ---------- */
/* skridt til m fra hvert felt, uden om dem, der sover (luft felter) */
function udFelt(m,luft=0,uden){const D=new Int16Array(N*N).fill(-1),s=(m.y|0)*N+(m.x|0),q=[s],spaerret=new Uint8Array(N*N);
  if(luft)for(const e of G.foes)if(e.hp>0&&e!==uden&&!e.friend&&dist(e,m)>luft)for(let y=Math.max(0,e.y-luft|0);y<=Math.min(N-1,e.y+luft);y++)for(let x=Math.max(0,e.x-luft|0);x<=Math.min(N-1,e.x+luft);x++)if(Math.hypot(x+.5-e.x,y+.5-e.y)<luft)spaerret[y*N+x]=1;
  D[s]=0;for(let i=0;i<q.length;i++)for(const d of[1,-1,N,-N]){const k=q[i]+d;if(D[k]<0&&G.g[k]===1&&!spaerret[k]){D[k]=D[q[i]]+1;q.push(k)}}return D}
/* punkterne fra (x,y) ned til målet */
function udNed(D,x,y){const L=[];let k=(y|0)*N+(x|0);while(D[k]>0){L.push({x:k%N+.5,y:(k/N|0)+.5});const n=[1,-1,N,-N].sort(()=>R()-.5).find(d=>D[k+d]===D[k]-1);if(!n)break;k+=n}L.push({x:k%N+.5,y:(k/N|0)+.5});return L}
const udOptaget=()=>[...G.gates,...G.chests,...G.shrines,...G.things,...G.npcs,...G.plads,...G.hs||[],G.way,G.start].filter(Boolean);
const udFri3=(x,y)=>{for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)if(at(x+i,y+j)!==1||G.vand&&G.vand[(y+j)*N+x+i])return false;return true};
/* et tilfældigt frit felt med D mellem a og b skridt */
function udFelter(D,a,b,vej=0){const O=udOptaget(),L=[];for(let k=0;k<N*N;k++)if(D[k]>=a&&D[k]<=b&&(!G.vejAf||G.vejAf[k]>=vej))L.push(k);
  for(let n=0;n<160&&L.length;n++){const k=L[ri(0,L.length-1)],x=k%N,y=k/N|0,s={x:x+.5,y:y+.5};if(udFri3(x,y)&&!O.some(q=>dist(q,s)<2.4)&&!G.foes.some(e=>e.hp>0&&dist(e,s)<5))return s}return null}

/* ---------- De glemte lys ---------- */
/* lodtrækningen er fast og ser kun på det, der altid er ens i landet, så lysene bliver, hvor de er */
function lysSteder(a){const r=rng(seedOf('glemte lys'+a)),V=G.vejAf,Y=UDF.lys,F=[...G.gates.filter(q=>q.ud||LAND[a].porte.some(p=>p.a===q.til)),G.way,...G.plads,...(VIDDER[a]||{steder:[]}).steder.map(s=>({x:s.x+.5,y:s.y+.5}))],L=[];
  for(let n=0,l=1;L.length<3&&n<6000;n++){if(n%700===699)l*=.82;const x=6+Math.floor(r()*(N-13)),y=6+Math.floor(r()*(N-13)),s={x:x+.5,y:y+.5};let fri=V[y*N+x]>=Y.vej*l;for(let j=-1;j<=1&&fri;j++)for(let i=-1;i<=1;i++)if(G.naas[(y+j)*N+x+i]!==1||G.vand&&G.vand[(y+j)*N+x+i])fri=false;
    if(fri&&!F.some(q=>dist(q,s)<Y.luft*l)&&!L.some(q=>dist(q,s)<Y.imellem*l))L.push(s)}return L}
/* står der noget nyt lige dér i dag, så det nærmeste frie felt */
function udNaer(s,plads){const O=udOptaget();let b=null,m=99;for(let j=-9;j<=9;j++)for(let i=-9;i<=9;i++){const x=(s.x|0)+i,y=(s.y|0)+j,d=Math.hypot(i,j),q={x:x+.5,y:y+.5};if(d<m&&x>2&&y>2&&x<N-3&&y<N-3&&G.naas[y*N+x]&&udFri3(x,y)&&!O.some(o=>dist(o,q)<plads)){m=d;b=q}}return b}
const lysLampe=q=>G.lamps.push({x:q.x,y:q.y,h:.95,s:.85,cold:1});
function lysByg(a){const T=udLys(a),Y=UDF.lys,alm=new Set(G.flokke.flatMap(c=>c.sted?[]:c.foes||[]).filter(e=>!e.el));G.lysU=[];   // kun almindelige flokke viger for et lys, aldrig en, som en opgave eller et valg har sat
  lysSteder(a).forEach((s,i)=>{const c=udNaer(s,Y.plads);if(!c)return;const q={...c,i,t:T.includes(i)};G.lysU.push(q);G.hs.push(c);
    G.pots=G.pots.filter(o=>dist(o,c)>1.7);G.foes=G.foes.filter(e=>dist(e,c)>Y.ryd||!alm.has(e));
    G.props.push({m:'brazier',x:c.x,y:c.y,r:i,s:i===1?.7:.95});
    for(const e of G.foes)if((e.x|0)===(c.x|0)&&(e.y|0)===(c.y|0))e.x=c.x+1;   // en, der bliver, står ved siden af fadet, ikke inde i det
    if(q.t||i!==1)G.g[(c.y|0)*N+(c.x|0)]=2;if(q.t){lysLampe(q);G.lights.push({x:c.x,y:c.y,r:6,i:1,c:'cold'});return}
    if(i===1)for(let n=0;n<Y.krukker;n++){const v=n/Y.krukker*TAU,r=n%2?.62:.95,x=c.x+Math.cos(v)*r,y=c.y+Math.sin(v)*r;if(!iVand(x,y))G.pots.push({x,y,k:pick(['krukke','urn','kasse','saek']),s:rnd(.95,1.2),r:R()*6})}
    if(i===2){G.g[(c.y|0)*N+(c.x|0)]=1;let D=udFelt(c,5),v=Y.vaette,p=udFelter(D,...v.skridt,v.vej)||(D=udFelt(c),udFelter(D,8,v.skridt[1]));G.g[(c.y|0)*N+(c.x|0)]=2;if(p){const vej=udNed(D,p.x,p.y).slice(0,-1);G.vaette={x:p.x,y:p.y,vej,i:0,q}}}})}
const lysDaekket=q=>q.i===1&&G.pots.filter(o=>!o.gone&&dist(o,q)<1.35).length>=UDF.lys.rest;
function lysTaend(q){const a=G.area,h=hem(),T=h.lys[a]=[...udLys(a),q.i],lv=niveau(q,LANDPORT());q.t=1;q.ny=G.t;if(G.vaette&&G.vaette.q===q)G.vaette=null;
  lysLampe(q);ring(q.x,q.y,2.6,[.35,.75,1],0x7ad0ff,1,.7);burst(q,22,['#9fd8ff','#e8f6ff'],2.6,40);SFX.rare(T.length+1);spill(taet(q,1.3),'glemtlys',lv);gain(NEED(H.lvl)*UDF.lys.xp);tael('glemtlys');ev('hemmelig','lys');
  if(T.length<3)toast('Et glemt lys brænder igen',`${T.length} af 3 i ${AREAS[a].n}`,'#9fd8ff');
  else{const[k,v]=Object.entries(GAVELYS[a])[0];calc();SFX.lvl();SFX.frit&&SFX.frit();shake=Math.max(shake,8);ring(G.p.x,G.p.y,3.6,[1,.85,.5],0xffd890,1,.9);drop(taet(q,1.3),{item:makeItem(lv+1,{q:3})});toast('De tre lys i '+AREAS[a].n+' brænder',`+${String(v).replace(".",",")} ${LAB[k]} for altid`,'#ffd75e',6);
    if(!h.lysAlle&&Object.keys(GAVELYS).every(b=>udLys(b).length>=3)){h.lysAlle=1;drop(taet(q,1.3),{item:makeItem(H.lvl+1,{q:4})});later(3,()=>toast('Alle glemte lys brænder','Ingen har set det i hundrede år','#ff8a2a',6))}}
  persist()}
function lysTik(d){const p=G.p,Y=UDF.lys;for(const q of G.lysU)if(!q.t&&dist(q,p)<Y.taend&&!lysDaekket(q))lysTaend(q);
  const w=G.vaette;if(!w)return;const e=dist(w,p),v=Y.vaette;if(!w.set&&e<9&&los(w,p)){w.set=1;toast('Et lille lys','Det vil have dig med','#9fd8ff')}
  if(!w.set||w.i>=w.vej.length||e>v.naer)return;let l=v.fart*d;while(l>0&&w.i<w.vej.length){const c=w.vej[w.i],m=dist(w,c);if(m<=l){w.x=c.x;w.y=c.y;w.i++;l-=m}else{w.x+=(c.x-w.x)/m*l;w.y+=(c.y-w.y)/m*l;l=0}}}
const gaveUd=window.giftStats;window.giftStats=()=>{const o=gaveUd();if(H&&H.hemm&&H.hemm.lys)for(const a in GAVELYS)if((H.hemm.lys[a]||[]).length>=3)o.push(GAVELYS[a]);return o};

/* ---------- Små hændelser ---------- */
/* c er et frit sted med luft omkring. Hver af dem ligger stille, til helten kommer */
const UHAEND={
  /* en kiste, der flytter sig to gange, før den giver op. laas:1 gør, at den ikke åbner som en almindelig kiste */
  drille(c){const k={x:c.x,y:c.y,open:0,laas:1,r:R()*3,drille:1};G.chests.push(k);G.drille={k,n:0,lv:c.lv}},
  /* stenen tager liv og giver fund. Man bliver stående, så længe man tør */
  blod(c){G.props.push({m:'obelisk',x:c.x,y:c.y,r:.4,s:.95});G.g[(c.y|0)*N+(c.x|0)]=2;for(let i=0;i<4;i++)G.props.push({m:'bones',x:c.x+Math.cos(i*1.6+.4)*1.4,y:c.y+Math.sin(i*1.6+.4)*1.4,r:i,s:.8});G.blod={x:c.x,y:c.y,lv:c.lv,n:0,t:0}},
  /* en stor fjende sover på sin skat. Hver bunke, man tager, kan vække den */
  sover(c){const U=UDF.sover,tung=G.F.mix.filter(m=>FOES[m].heavy&&!FOES[m].fly),lv=G.lv;G.lv=c.lv;let e;try{e=foe(tung.length?pick(tung):'brute',c.x,c.y,{el:1})}finally{G.lv=lv}e.lv=c.lv;e.name='Den sovende';e.navn=1;e.passive=1;e.sover=1;const S_={e,x:c.x,y:c.y,n:0,l:[],z:1};
    for(let i=0;i<U.bunker;i++){const v=i/U.bunker*TAU+.6,x=c.x+Math.cos(v)*U.r,y=c.y+Math.sin(v)*U.r;if(!open(x,y))continue;const o={x,y,m:'gem',s:1.5,lab:i?'':'Den sovendes skat',on(){soverTag(o)}};S_.l.push(o);G.things.push(o)}G.sover=S_},
  /* ild fra det ene fyrfad skal hen til det andet, før den går ud */
  ild(c){const I=UDF.ild,D=udFelt(c,5.5),m=udFelter(D,...I.skridt,2);if(!m)return false;for(const q of[c,m]){G.props.push({m:'brazier',x:q.x,y:q.y,r:1,s:1.1});G.g[(q.y|0)*N+(q.x|0)]=2}G.lamps.push({x:c.x,y:c.y,h:1.1,s:1});G.lights.push({x:c.x,y:c.y,r:6,i:1,c:'warm'});G.hs.push(m);
    G.ildU={x:c.x,y:c.y,m,lv:c.lv,l:D[(m.y|0)*N+(m.x|0)]/I.fart*I.luft+I.ekstra,t:0}}};
const udRo=r=>!G.foes.some(e=>e.hp>0&&e.awake&&!e.passive&&!e.friend&&dist(e,G.p)<r);

function drilTik(){const q=G.drille,D_=UDF.drille,k=q.k,p=G.p;if(q.n>=D_.spring||dist(k,p)>D_.naer||p.dead)return;
  const D=udFelt(k),n=udFelter(D,...D_.skridt);if(!q.n)toast('Kisten flyttede sig','','#ffd75e');q.n++;burst(k,20,['#f2d35c','#c9b27a'],3,40);ring(k.x,k.y,1.6,[1,.8,.4],0xffc060,6,.4);SFX.swing();if(!n){q.n=D_.spring;k.laas=0;return}
  G.chests=G.chests.filter(c=>c!==k);q.k={...k,x:n.x,y:n.y,r:R()*3,laas:q.n<D_.spring?1:0};G.chests.push(q.k);burst(n,20,['#f2d35c','#fff2b0'],2.6,50);ring(n.x,n.y,1.8,[1,.8,.4],0xffc060,6,.6);SFX.gold();if(q.n===D_.spring)toast('Nu er kisten træt','Den bliver stående','#ffd75e')}
function blodTik(d){const q=G.blod,B=UDF.blod,p=G.p,e=dist(q,p);if(q.slut)return;
  if(!q.set&&e<5&&los(q,p)){q.set=1;toast('Blodstenen','Den tager af dit liv og giver igen. Gå, når du har fået nok','#ff8a8a',5)}
  if(e>B.r||p.dead||!udRo(B.ro)){if(q.n&&(e>B.r+.6||p.dead))blodSlut();return}
  if((q.t+=d)<B.hvert)return;q.t=0;if(p.hp<=S.hp*(B.bund+B.liv)){if(q.n)blodSlut();else if(!(G.t-q.sagt<6)){q.sagt=G.t;toast('','Du har ikke liv nok at give af','#ff8a8a')}return}
  p.hp-=S.hp*B.liv;q.n++;SFX.hjerte&&SFX.hjerte();G.fx.push({bolt:1,x:p.x,y:p.y,x2:q.x,y2:q.y,l:.3,sd:q.n,c3:[1,.1,.12],lc:0xff2030});ring(q.x,q.y,1+q.n*.14,[1,.12,.12],0xff2030,6,.4);say(p,'-'+Math.round(S.hp*B.liv),'#ff6a6a',15);
  const c=taet(q,1.7);dropLet(c,{gold:Math.round(rnd(5,9)*(1+.4*q.lv))},q.lv);if(q.n===3)dropLet(c,{item:makeItem(q.lv,{q:2})},q.lv);if(q.n===6){dropLet(c,{item:makeGem(q.lv+1)},q.lv);dropLet(c,{item:makeRune(q.lv)},q.lv)}if(q.n>=B.trin)blodSlut()}
function blodSlut(){const q=G.blod,fuld=q.n>=UDF.blod.trin,c=taet(q,1.7);q.slut=1;if(fuld)dropLet(c,{item:makeItem(q.lv+1,{q:R()<.2?4:3})},q.lv);SFX.chest();ring(q.x,q.y,2.8,[1,.2,.15],0xff3020,1,.6);tael('blodsten');toast('Blodstenen er stille igen',fuld?'Du gav den alt, den ville have':'','#ff8a8a');persist()}
function soverTag(o){const S_=G.sover;if(o.used||!S_)return;o.used=1;G.things=G.things.filter(q=>q!==o);S_.n++;SFX.gold();burst(o,12,['#f2d35c','#fff2b0'],2,20);spill(o,'sovende',S_.e.lv);if(!S_.e.sover)return;
  if(R()<UDF.sover.fare*S_.n)return soverVaagn(1);if(S_.l.every(q=>q.used)){addBuff('guld',UDF.sover.buff,SHRINES.guld[2],'sun');SFX.lvl();tael('sovende');toast('Den vågnede aldrig','Flere fund og mere guld et stykke tid','#ffd75e');gain(NEED(H.lvl)*.04)}else if(S_.n===1)toast('Den sover endnu','For hver bunke sover den lettere','#ffd75e')}
function soverVaagn(brat){const e=G.sover.e;if(!e.sover)return;e.sover=0;e.passive=0;e.awake=true;e.cd=Math.max(e.cd,.9);SFX.roar();shake=Math.max(shake,8);if(brat)toast('Den vågnede','','#ff9a7a')}
function soverTik(d){const S_=G.sover,e=S_.e;if(!e.sover||e.hp<=0)return;if(e.hp<e.max||e.kx*e.kx+e.ky*e.ky>.5)return soverVaagn();e.passive=1;if((S_.z-=d)<0){S_.z=2.2;if(dist(e,G.p)<11)say(e,'Zzz','#c9d4e8',16,2.4)}}
function ildTik(d){const q=G.ildU,p=G.p;if(q.slut)return;
  if(!q.t){if(dist(q,p)<UDF.ild.naa&&!p.dead&&!(G.t-q.gik<1.5)){q.t=q.l;SFX.bolt&&SFX.bolt();ring(q.x,q.y,1.6,[1,.55,.15],0xff8a30,1,.4);toast('Du bærer ilden','Nå hen til det kolde fyrfad, før den går ud','#ffb060',5)}return}
  if(dist(q.m,p)<UDF.ild.naa){q.slut=1;q.t=0;G.lamps.push({x:q.m.x,y:q.m.y,h:1.1,s:1.15});SFX.rare(3);SFX.lvl();ring(q.m.x,q.m.y,3,[1,.6,.2],0xffa040,1,.7);burst(q.m,24,['#ffb060','#fff0c0'],3,40);const k=pick(Object.keys(SHRINES)),D=SHRINES[k];addBuff(k,UDF.ild.buff,D[2],'sun');gain(NEED(H.lvl)*UDF.ild.xp);spill(taet(q.m,1.3),'baaret',q.lv);tael('baaret');toast('Ilden nåede frem',D[1]+' et stykke tid','#ffd75e');persist();return}
  if((q.t-=d)<=0||p.dead){q.t=0;q.gik=G.t;burst(p,10,['#8a8078','#ff9a4a'],1.6,40);if(!p.dead)toast('Ilden gik ud','Du kan hente den igen','#c9b27a')}}

/* ---------- Spor efter et sjældent væsen ---------- */
function sporByg(e){const U=UDF.spor,D=udFelt(e,4.5,e);let b=-1,m=1e9;for(let k=0;k<N*N;k++)if(D[k]>=U.skridt[0]&&D[k]<=U.skridt[1]&&G.vejAf[k]<=4){const v=D[k]+G.vejAf[k]*3;if(v<m){m=v;b=k}}
  if(b<0){for(let k=0;k<N*N;k++)if(D[k]>=U.skridt[0]&&D[k]<=U.skridt[1]&&G.vejAf[k]*4-D[k]<m){m=G.vejAf[k]*4-D[k];b=k}if(b<0)return}
  const V=udNed(D,b%N,b/N|0),l=Math.max(U.hvert,Math.ceil((V.length-U.slut)/U.max)),L=[];for(let i=0;i<V.length-U.slut;i+=l){const q=V[i],n=V[Math.min(V.length-1,i+3)];L.push({x:q.x,y:q.y,a:Math.atan2(n.y-q.y,n.x-q.x)})}if(L.length>1)G.sporU={e,L,n:0}}
function sporTik(){const Z=G.sporU,p=G.p;if(Z.e.hp<=0||Z.e.awake){G.sporU=null;return}for(let i=Z.L.length;i-->Z.n;)if(dist(Z.L[i],p)<UDF.spor.naer){if(!Z.n){toast('Friske spor','Noget sjældent er gået den vej','#ff8a2a');SFX.item()}for(let j=Z.n;j<=i;j++)Z.L[j].t=G.t+(j-Z.n)*.08;Z.n=i+1;return}}

/* ---------- Samlet ---------- */
HOOK.push((t,d)=>{if(!H||!G)return;
  if(t==='build'){G.lysU=G.vaette=G.drille=G.blod=G.sover=G.ildU=G.sporU=null;if(!udSted()||!G.vejAf||rolig())return;udStroem(()=>{lysByg(G.area);
      if(!trinRo()){const K=Object.keys(UHAEND).sort(()=>R()-.5),f=iFjender;iFjender=UDF.luft;try{for(let i=0,n=0;i<K.length&&n<UDF.haend;i++){const c=sted(5,{start:14});if(!c)break;c.lv=niveau(c,LANDPORT());if(!udFri3(c.x|0,c.y|0)||UHAEND[K[i]](c)===false)continue;n++;G.hs.push(c);G.pots=G.pots.filter(o=>dist(o,c)>2.6)}}finally{iFjender=f}}
      const e=G.foes.find(e=>e.sjael&&!e.awake);if(e)sporByg(e)});return}
  if(t==='chest'&&d.drille){spill(d,'drillekiste',G.drille?G.drille.lv:G.lv);tael('drillekiste');G.drille=null;persist();return}
  if(t!=='tick'||G.mode!=='play'||!G.p||!G.land)return;
  if(G.lysU&&!G.p.dead)lysTik(d);if(G.drille)drilTik();if(G.blod)blodTik(d);if(G.sover)soverTik(d);if(G.ildU)ildTik(d);if(G.sporU)sporTik()});

/* tændte lys og det fyrfad, ilden skal hen til, står på det lille kort */
const kortUd=window.stederPaaKort;window.stederPaaKort=()=>{const L=kortUd?kortUd():[],I=G.ildU;for(const q of G.lysU||[])if(q.t)L.push({x:q.x,y:q.y,f:1});if(I&&I.t>0)L.push({x:I.m.x,y:I.m.y,f:0});return L};

/* lys, gløder og spor. gfx.js kalder denne for hvert billede: bb står op, dd ligger ned, part er gnister */
const tegnUd=window.livTegn;window.livTegn=(X,t)=>{if(tegnUd)tegnUd(X,t);if(!G||!G.land||!G.p||G.mode==='title')return;const{bb,dd,part,light}=X,p=G.p,naer=(q,r)=>Math.abs(q.x-p.x)<r&&Math.abs(q.y-p.y)<r,K=[.35,.7,1],I=[1,.5,.14];
  for(const q of G.lysU||[]){if(!naer(q,15))continue;if(q.t){if(q.ny!==undefined)light(q.x,1.4,q.y,0x7ad0ff,7+Math.sin(t*8+q.x))}
    else{const v=.65+.35*Math.sin(t*1.7+q.x),h=q.i===1?.55:.8;bb.add(q.x,h,q.y,1.1,1.1,K,1,.8*v);bb.add(q.x,h,q.y,.26,.26,[.8,.95,1],1,1.3*v);dd.add(q.x,.04,q.y,2,0,K,6,.35*v,q.x,.2);if(Math.random()<.16)part.add(q.x+Math.random()*.6-.3,h+Math.random()*1.1,q.y+Math.random()*.6-.3,K,.06)}}
  const w=G.vaette;if(w&&naer(w,16)){const y=1.25+.22*Math.sin(t*2.6),x=w.x+.16*Math.sin(t*3.1),z=w.y+.16*Math.cos(t*2.3);bb.add(x,y,z,1.1,1.1,K,1,.5);bb.add(x,y,z,.28,.28,[.85,.97,1],1,1.5);dd.add(x,.04,z,1.4,0,K,6,.3,x,.2);light(x,y,z,0x7ad0ff,6);if(Math.random()<.5)part.add(x+Math.random()*.4-.2,y+Math.random()*.4-.3,z+Math.random()*.4-.2,K,.07)}
  const b=G.blod;if(b&&!b.slut&&naer(b,15)){const v=.55+.25*Math.sin(t*2.4);dd.add(b.x,.05,b.y,UDF.blod.r,0,[1,.1,.1],4,v,t*.15);bb.add(b.x,1.1,b.y,.8,1.3,[1,.12,.12],1,.35+b.n*.07);light(b.x,1.4,b.y,0xff2828,4+b.n)}
  const f=G.ildU;if(f){if(!f.slut&&naer(f.m,16)){dd.add(f.m.x,.05,f.m.y,1.5,0,I,4,.35+.2*Math.sin(t*3),t*.2);bb.add(f.m.x,1,f.m.y,.6,.6,I,1,.25)}
    if(f.slut&&naer(f.m,15))light(f.m.x,1.4,f.m.y,0xff9a4a,8+Math.sin(t*9));if(f.t>0){const s=.45+.75*f.t/f.l;bb.add(p.x,2.35+s*.25,p.y,.32*s,.62*s,I,0,1.25,3.1);bb.add(p.x,2.3,p.y,1.4*s,1.4*s,I,1,.4);light(p.x,2.2,p.y,0xff8a30,9*s);if(Math.random()<.5)part.add(p.x+Math.random()*.4-.2,2.3+Math.random()*.7,p.y+Math.random()*.4-.2,I,.07)}}
  const Z=G.sporU;if(Z){const c=[1,.5,.12];Z.L.forEach((q,i)=>{const e=dist(q,p);if(i>Z.n||e>(i<Z.n?14:UDF.spor.syn))return;const lyst=i<Z.n&&t>=q.t,v=lyst?1.5:.75+.3*Math.sin(t*2+i),u=Math.cos(q.a),s=Math.sin(q.a);
      for(const[l,b]of[[-.5,.2],[0,-.2],[.5,.2]]){const x=q.x+u*l-s*b,y=q.y+s*l+u*b;dd.add(x,.045,y,.62,0,c,6,v,x,.2);dd.add(x+u*.24,.045,y+s*.24,.36,0,c,6,v,y,.2)}if(lyst&&Math.random()<.05)part.add(q.x+Math.random()*.6-.3,Math.random()*.8,q.y+Math.random()*.6-.3,c,.06)})}};

/* ---------- Siden med opgaver ---------- */
const UDHINT=['Et koldt fyrfad står frit, langt fra vejen','Noget lyser svagt under en bunke krukker','Et lille lys i luften vil vise vej'];
const faneUd=window.questTab;window.questTab=()=>{const h=faneUd();if(rolig())return h;const L=LANDE.filter(a=>GAVELYS[a]&&(udLys(a).length||(H.sted||{})[a]||a===G.area));if(!L.length)return h;
  return h.replace('<h3>Hemmeligheder</h3>',()=>`<h3>De glemte lys</h3><p class="hint">Tre i hvert land. Når de alle brænder, får du landets gave</p><ul class="ql">${L.map(a=>{const T=udLys(a),[k,v]=Object.entries(GAVELYS[a])[0];return`<li><b>${esc(AREAS[a].n)}: ${T.length} af 3</b><span>${T.length>=3?`+${String(v).replace(".",",")} ${LAB[k]} for altid`:UDHINT[[0,1,2].find(i=>!T.includes(i))]}</span></li>`}).join('')}</ul><h3>Hemmeligheder</h3>`)};
