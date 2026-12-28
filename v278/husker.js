/* DREADKNELL: verden husker dig. En prøve i Gravmarken og lejren (27. december). Intet her åbner et vindue, og alt kan man gå forbi.
   1. Folk taler om dig (HUSKORD): en sejr, din yndlingskraft, mange fald samme sted og dine valg. Hver person siger en ting én gang (H.husk.s), højst HUSKT.tur ting for hvert besøg.
   2. De reddede vender tilbage: kvinden på Offerstenen er Dagmar. Hun venter ved Abbedens sal med et råd og to eliksirer, og siden bor hun i lejren.
   3. Landet ændrer sig (HLAND): når landets herre er faldet, er der huse med lys i vinduerne, folk på hovedvejen og færre fjender ved den.
   4. Et valg får en følge: Joar giver op midt i en kamp (VALG.frafald). Lader man ham gå, kommer han, når man selv er presset. Gør man ikke, leder hans bror Halfred efter en.
   H.husk: s det, der er sagt ('person:ting'), art hvor tit hver slags evne har ramt, fald hvor mange gange man er faldet i hvert område, dag hvor langt Dagmar er kommet (1 reddet, 2 har givet sin gave), land de lande, man har set forandret, og huse hvor husene står.
   Et nyt land: en linje i HLAND og ord til dets folk i HUSKORD. Ordene skal have engelsk i en.js og en stemme (husLinjer i fort_linjer.js finder dem selv). Prøves i tools/t-husker.js. */
const HUSKT={naer:4.6,tur:2,mellem:14,art:{fra:150,del:.45},fald:3,
  vej:{fri:10,del:.7,ryd:/^(trae|trae2|sten|sten2|stub)$/,huse:5,hus:[3.5,9],luft:6,skridt:5,fart:1.5,ses:30},
  frafald:{lv:4,sted:27,fri:12,vej:[3.5,8],liv:.3,vent:2.5,hjaelp:{taet:5,liv:.45,r:9,tid:60},bror:{efter:14,liv:1.5}}};
/* landets herre, det fortælleren siger, første gang man ser det, og dem, der går på vejen */
const HLAND={mark:{boss:'boss',hus:['hus_b','hus_a'],ord:'Der er lys i vinduerne på Gravmarken. Nogen er begyndt at kalde det hjem.',folk:['merete','terkel']}};
Object.assign(PPL,{dagmar:{n:'Dagmar',look:'witch',tint:[.42,.4,.5,.75]},joar:{n:'Joar',look:'knight',tint:[.36,.4,.42,.75]},halfred:{n:'Halfred',look:'knight',tint:[.46,.24,.2,.8]},merete:{n:'Merete',look:'witch',tint:[.46,.34,.24,.75]},terkel:{n:'Terkel',look:'cult',tint:[.34,.36,.3,.75]}});
if(typeof PERS!=='undefined')Object.assign(PERS,{joar:'ridder',halfred:'ridder'});
LIVET.bliver.push('dagmar');

/* ---------- Ordene: [ting, hvornår, {person: linje}] ---------- */
const herreFaldet=k=>!!(H.boss||{})[k],huskH=()=>H.husk=H.husk||{},faldI=()=>Math.max(0,...Object.values(huskH().fald||{}));
/* den slags evne, helten bruger mest, når den er brugt nok til at sige noget om */
function yndling(){const A=huskH().art||{},n=Object.values(A).reduce((a,b)=>a+b,0),k=Object.keys(A).sort((a,b)=>A[b]-A[a])[0];return n>=HUSKT.art.fra&&A[k]/n>=HUSKT.art.del?k:''}
const HUSKORD=[
  ['morvar',()=>herreFaldet('boss'),{oluf:'Abbeden er kommet i jorden. Jeg gravede selv, og jeg gravede dybt.',sidsel:'De siger, at du gik ind i klostret alene. Jeg turde ikke engang gå hjem alene.',kirsten:'I nat sov jeg hele natten. Nu, hvor Morvar er væk, er klokken bare en klokke igen.',jeppe:'Vandet er klart, efter at abbeden faldt. Jeg kan se fiskene. De kan også se mig.',mogens:'Fårene sover liggende nu. Det har de ikke gjort, så længe Morvar levede.'}],
  ['kolos',()=>herreFaldet('kolos'),{oluf:'Da kæmpen væltede, sprang to af mine grave op. Jeg klager ikke. Jeg siger det bare.',mogens:'Kæmpen gik hen over min mark hvert efterår. I år kan jeg så noget.'}],
  ['moder',()=>herreFaldet('moder'),{jeppe:'Var det dig, der var nede i Rugehulen? Der er ikke flere ben i mit net.'}],
  ['stemme',()=>herreFaldet('stemme'),{kirsten:'Der er ingen, der hvisker mere. Nu må jeg selv holde gang i samtalen.'}],
  ['fald',()=>(huskH().fald||{}).mark>=HUSKT.fald,{oluf:'Jeg er begyndt på din grav tre gange nu. Hver gang rejser du dig. Bliv endelig ved med det.'}],
  ['fald',()=>faldI()>=HUSKT.fald,{edda:'Du er faldet det samme sted igen og igen. Det sted er ikke klogere end dig. Det er bare mere tålmodigt.',tove:'Du bliver ved med at falde det samme sted. Gå udenom, eller kom stærkere igen. Begge dele er i orden.'}],
  ['ild',()=>yndling()==='ild',{edda:'Jeg kan lugte røgen, før du når porten. Du er glad for ild.',brok:'Al den ild. Du skulle have været smed.'}],
  ['is',()=>yndling()==='is',{tove:'Der var rim på sporet bag dig. Så ved jeg, hvem der har gået der.'}],
  ['lyn',()=>yndling()==='lyn',{brok:'Mine tænger synger, når du går forbi. Hold de lyn uden for smedjen.'}],
  ['skygge',()=>yndling()==='skygge',{edda:'Din skygge kom ind ad porten før dig. Den har lettere trin, end du har.'}],
  ['doede',()=>/^(ben|gift)$/.test(yndling()),{ylva:'Folk siger, at de døde følger efter dig. Bare de også betaler.'}],
  ['snit',()=>yndling()==='snit',{brok:'Den klinge er slidt på begge sider. Du skærer hurtigere, end du tænker.'}],
  ['knus',()=>yndling()==='knus',{tove:'Jeg kan høre dig helt ude fra skoven. Det lyder, som om nogen vælter huse.'}],
  ['pil',()=>yndling()==='pil',{tove:'Jeg fandt elleve af dine pile i dag. De ti sad, hvor de skulle.'}],
  ['lys',()=>yndling()==='lys',{edda:'Der bliver varmt i mit ansigt, når du løfter hånden. Det er længe siden, jeg har mærket lys.'}],
  ['fred',()=>(H.ch||{}).m4==='fred',{aske:'Du gav Morvar fred. Jeg har bedt for jer begge to.'}],
  ['kraft',()=>(H.ch||{}).m4==='kraft',{aske:'Du tog Morvars kraft. Jeg kan høre ham i dine skridt.'}],
  ['skaanet',()=>harValgt('frafald',1),{tove:'En af Morvars vagter hilste på mig i dag. Han sagde, at du lod ham gå.'}],
  ['bror',()=>harValgt('frafald',2)&&vNy('frafald'),{edda:'Der stod en mand ved porten i nat. Han spurgte, hvem der slog hans bror ihjel.'}]];
/* det næste, personen kan sige om helten, eller intet. brug: skriv det ned som sagt */
function huskOrd(id,n){if(!H||H.laan||typeof rolig==='function'&&rolig())return null;const S=huskH().s||{};for(const[k,naar,L]of HUSKORD)if(L[id]&&!S[id+':'+k]&&naar()&&(!n||kanSiges(n,L[id])))return[k,L[id]];return null}
function huskSagt(id,k){(huskH().s=huskH().s||{})[id+':'+k]=1;G.husket=(G.husket||0)+1;G.huskT=G.t;persist()}
/* i lejren kommer det som en hilsen, når man går forbi */
const hilsenHu=hilsen;hilsen=function(n){const o=G.area==='camp'&&(G.husket||0)<HUSKT.tur&&!(H.sidst&&H.sidst.af.length<3)&&huskOrd(n.id,n);if(!o)return hilsenHu(n);huskSagt(n.id,o[0]);return n.sidst=o[1]};
/* ude i landet siger de det selv, når man går forbi, eller når man taler til dem og de ikke har andet på hjerte */
const lfTalHu=lfTal;lfTal=function(p,n){const o=!n.tegn&&!lfVenter(p)&&!(p.q&&(H.q[p.q.id]||{}).s===1)&&!(p.q&&(H.q[p.q.id]||{}).s===3&&!H.q[p.q.id].h)&&huskOrd(p.id,n);if(!o)return lfTalHu(p,n);n.a=Math.atan2(G.p.y-n.y,G.p.x-n.x);n.siger=null;huskSagt(p.id,o[0]);lfSig(p,o[1])};
function huskGaaForbi(){if(G.t-(G.huskT??-99)<HUSKT.mellem||tales.length||vaagne(G.p,9).length)return;
  for(const n of G.npcs){if(!n.lf||n.gaar||n.siger||n.husket||n.tegn&&n.tegn!=='igang'||dist(n,G.p)>HUSKT.naer)continue;const o=huskOrd(n.lf,n);if(!o)continue;n.husket=1;huskSagt(n.lf,o[0]);n.gest=['n_tale',2,0];sig(n,o[1],.5);return}}
/* hvad helten bruger: kun evner, ikke det almindelige slag */
const slagHu=window.slagRamt;window.slagRamt=(e,d,cr,w,fx,fy,o)=>{if(H&&!H.laan&&!o.ally&&!G.safe){const a=artAf(o);if(a&&a.k){const A=huskH().art=huskH().art||{};A[a.k]=(A[a.k]||0)+1}}return slagHu(e,d,cr,w,fx,fy,o)};

/* ---------- Dagmar ---------- */
const DAGMARORD={tak:'Dagmar. Sådan hedder jeg. Husk det, for jeg husker dit ansigt.',raad:'Du bandt mig op. Nu er det min tur. Når ringen er rød, så gå ud af den. Når den er væk, så slå til. Og tag de her med.',
  gave:'Jeg nåede aldrig at sige ordentligt tak. Den her lå under stenen sammen med mig. Den er din.',ord:['Jeg lå på den sten i to dage. Nu sover jeg på siden.','Hvis du finder flere bundet derude, så send dem herhen. Jeg har suppe.','Jeg tæller dem, der kommer hjem. Du er altid nummer ét.']};
const fangeHu=fangeHer;fangeHer=function(p,vagt){const n=fangeHu(p,vagt);if(G.area!=='mark'||huskH().dag||rolig())return n;const v=VIDDER.mark.steder.find(s=>s.k==='fange');if(Math.hypot(v.x+.5-p.x,v.y+.5-p.y)>7)return n;
  const foer=n.enc;Object.assign(n,{id:'dagmar',n:PPL.dagmar.n,look:PPL.dagmar.look,tint:PPL.dagmar.tint});n.enc=()=>{if(G.foes.some(e=>dist(e,n)<6))return foer();foer();huskH().dag=1;tale(n.n,'dagmar',DAGMARORD.tak,1);persist()};return n};
/* ved døren til Abbedens sal. Hun står lige inden for, hvor man kommer ind */
function dagmarRaad(){let b=null,m=9;for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++){const q={x:(G.start.x|0)+i+.5,y:(G.start.y|0)+j+.5},d=Math.abs(dist(q,G.start)-2.4);if(d<m&&fire4(q.x,q.y)&&walkable(G.start,q)&&![...G.chests,...G.things,...G.npcs,...G.shrines,...(G.gates||[])].some(o=>dist(o,q)<1.4)){m=d;b=q}}
  if(!b)return;const n=npcAt('dagmar',b.x,b.y,'enc','Du bandt hende op');n.a=Math.atan2(G.start.y-b.y,G.start.x-b.x);n.enc=()=>{if(huskH().dag===1){huskH().dag=2;const f=Math.min(2,potMax()-H.pots);if(f>0){H.pots+=f;SFX.pot();toast('',f>1?'+2 eliksirer':'+1 eliksir','#7dffb0')}else byGave('stoev');persist()}tale(n.n,'dagmar',DAGMARORD.raad,1)};G.dagmar=n}
/* i lejren: det nærmeste frie felt vest for bålet. Stederne er skrevet i lejrens gamle tal, som alt andet i build */
function dagmarHjem(){let b=null,m=1e9;for(let y=17.5;y<30;y++)for(let x=12.5;x<30;x++){const q={x,y},d=dist(q,{x:18,y:22.4});if(d<m&&fire4(x,y)&&!G.npcs.some(n=>dist(n,q)<1.5)&&!(G.pletter||[]).some(o=>dist(o,q)<1.6)){m=d;b=q}}
  if(!b)return;const n=npcAt('dagmar',b.x,b.y,'enc','Reddet af dig');n.a=Math.atan2(21-b.y,22-b.x);n.gave=huskH().dag===1?1:0;n.enc=()=>{if(huskH().dag===1){huskH().dag=2;n.gave=0;giv(makeItem(H.lvl+1,{q:3}));persist();return tale(n.n,'dagmar',DAGMARORD.gave,1)}n.nr=((n.nr??-1)+1)%DAGMARORD.ord.length;tale(n.n,'dagmar',DAGMARORD.ord[n.nr],1)}}

/* ---------- Landet, efter at herren er faldet ---------- */
const landFri=(a=G.area)=>!!(H&&!H.laan&&HLAND[a]&&herreFaldet(HLAND[a].boss)&&!rolig());
const VEJORD={merete:['Vi er på vej hjem. Jeg havde glemt, hvor kort der egentlig er.','Se, der er lys i vinduet. Det er mit vindue.'],terkel:['Jeg går på vejen om aftenen nu. Bare fordi jeg kan.','Før løb vi her. Nu går vi. Det er dig, vi kan takke for det.'],joar:['Jeg holder øje med vejen. Det er ærligt arbejde.','Vi er lige nu. Men jeg bliver her alligevel.']};
/* faste punkter på hovedvejen, så de samme huse altid står det samme sted */
function vejPunkter(a,hver){const V=LAND[a].hoved[0],U=[];let l=0;for(let i=1;i<V.length;i++){const[ax,ay]=V[i-1],[bx,by]=V[i],d=Math.hypot(bx-ax,by-ay);for(let t=0;t<d;t+=.5){if((l+=.5)<hver)continue;l=0;const x=ax+(bx-ax)*t/d,y=ay+(by-ay)*t/d;let b=null,m=5;for(let j=-4;j<=4;j++)for(let k=-4;k<=4;k++){const q={x:(x|0)+k+.5,y:(y|0)+j+.5},e=dist(q,{x,y});if(e<m&&naa(q.x,q.y)&&G.vejAf[(q.y|0)*N+(q.x|0)]<1.5){m=e;b=q}}if(b)U.push(b)}}return U}
function vejHuse(a){const D=HLAND[a],Y={...HUSKT.vej,...D.plads},P=vejPunkter(a,1),ud=[],F=[...G.gates,G.way,...G.plads,...VIDDER[a].steder.map(s=>({x:s.x+.5,y:s.y+.5})),...lfFaste(),...lysSteder(a)];
  // et træ eller en sten på grunden kan fældes og flyttes. Alt andet bliver stående
  const loes=new Set(G.props.filter(o=>HUSKT.vej.ryd.test(o.m)).map(o=>(o.y|0)*N+(o.x|0))),fri=(x,y)=>{for(let j=-2;j<=3;j++)for(let i=-3;i<=3;i++)if(G.g[(y+j)*N+x+i]!==1&&!(G.g[(y+j)*N+x+i]===2&&loes.has((y+j)*N+x+i))||iVand(x+i,y+j)||G.vejAf[(y+j)*N+x+i]<1)return false;return true};
  for(let n=0;n<Y.huse;n++){const p=P[Math.round((n+.6)/Y.huse*(P.length-1))];let b=null,m=1e9;if(!p)continue;for(let j=-20;j<=20;j++)for(let i=-20;i<=20;i++){const x=(p.x|0)+i,y=(p.y|0)+j;if(x<6||y<6||x>N-7||y>N-7)continue;const v=G.vejAf[y*N+x],d=Math.hypot(i,j)+(j>0?5:0);if(v<Y.hus[0]||v>Y.hus[1]||d>=m||!fri(x,y))continue;const q={x:x+.5,y:y+.5};if(F.some(o=>o&&dist(o,q)<Y.luft)||ud.some(o=>dist(o,q)<Y.luft*1.6))continue;m=d;b=q}if(b)ud.push(b)}
  return ud}
/* første gang bliver pladserne valgt og husket, for lidt af landet lodtrækkes hver gang. Står der tilfældigt noget på en af dem, mangler huset, til man kommer igen */
function huseHer(a){const M=huskH().huse=huskH().huse||{};if(!M[a])M[a]=vejHuse(a).map(h=>[h.x,h.y]);return M[a].map(([x,y])=>({x,y})).filter(h=>![...G.chests,...G.shrines,...G.things,...G.npcs,...(G.gates||[]),...(G.valgsted?[G.valgsted]:[])].some(o=>Math.abs(o.x-h.x)<3&&Math.abs(o.y-h.y)<3))}
/* en by har allerede sine huse. Så bliver der tændt lys i dem, der ligger ved hovedvejen */
function byensHuse(a){const P=vejPunkter(a,1),Y=HUSKT.vej,L=G.props.filter(o=>/^hus_/.test(o.m)).map(o=>[Math.min(...P.map(p=>dist(p,o))),o]).filter(([d])=>d<8).map(([,o])=>o),ud=[];for(const h of L)if(!ud.some(o=>dist(o,h)<Y.luft)&&ud.length<Y.huse*2){ud.push(h);const r=h.r||0,x=h.x+Math.sin(r)*2.6,y=h.y+Math.cos(r)*2.6;G.lights.push({x,y,r:6.5,i:1.25,c:'warm'});if(at(x,y)===1)G.lamps.push({x:x+Math.cos(r)*1.3,y:y-Math.sin(r)*1.3,s:.7,h:1.7,lr:6})}return ud}
function landByg(a){const D=HLAND[a],Y=HUSKT.vej,H_=D.byen?[]:(G.huse=huseHer(a)),vaek=o=>H_.some(h=>Math.abs(h.x-o.x)<3.2&&Math.abs(h.y-o.y)<3.2);
  // hovedvejen er til at gå på igen. Længere ude er alt, som det var
  const bort=new Set();G.flokke=G.flokke.filter(c=>{if(c.sted||G.vejAf[(c.y|0)*N+(c.x|0)]>Y.fri&&!vaek(c)||!vaek(c)&&R()>Y.del)return true;for(const e of c.foes||[])bort.add(e);return false});
  G.foes=G.foes.filter(e=>!bort.has(e)&&!(vaek(e)&&!e.boss&&!e.navn&&!e.lfq&&!e.bounty));G.nFoes=G.foes.length;G.pots=G.pots.filter(o=>!vaek(o));G.props=G.props.filter(o=>!(vaek(o)&&/^(graes|candles|bones|rubble)$/.test(o.m)));
  for(const o of G.props)if(vaek(o)&&Y.ryd.test(o.m)){const k=(o.y|0)*N+(o.x|0);if(G.g[k]===2)G.g[k]=1;o.vaek=1}G.props=G.props.filter(o=>!o.vaek);
  H_.forEach((h,i)=>{for(let y=-1;y<=0;y++)for(let x=-1;x<=1;x++)G.g[((h.y|0)+y)*N+(h.x|0)+x]=2;G.props.push({m:D.hus[i%D.hus.length],x:h.x,y:h.y,r:0,s:1});G.lights.push({x:h.x,y:h.y+1.9,r:6.5,i:1.25,c:'warm'});
    const l={x:h.x+1.7,y:h.y+1.6};G.g[(l.y|0)*N+(l.x|0)]=2;G.props.push({m:'lygte',...l,r:0});G.lamps.push({...l,s:.7,h:1.7,lr:6});G.props.push({m:i%2?'braende':'toende',x:h.x-1.8,y:h.y+1.1,r:i,s:.9});G.baal&&G.baal.push({x:h.x,y:h.y+1.6,ild:0})});
  if(D.byen)G.huse=byensHuse(a);
  // dem, der går på vejen
  const V=vejPunkter(a,Y.skridt),L=[...D.folk,...(harValgt('frafald',1)&&!vNy('frafald')?['joar']:[])];if(V.length<4)return;
  L.forEach((id,i)=>{const k=Math.round((i+.7)/(L.length+.4)*(V.length-1)),n=npcAt(id,V[k].x,V[k].y,'enc',id==='joar'?'Holder øje med vejen':'På vej hjem');Object.assign(n,{vejg:V,vk:k,vr:i%2?1:-1,v:0,sti:null});n.enc=()=>{n.nr=((n.nr??-1)+1)%VEJORD[id].length;tale(n.n,id,VEJORD[id][n.nr],1)}})}
/* de går fra punkt til punkt, stopper, når helten er tæt på, eller når der er fjender, og vender ved enden */
function vejgTik(n,d){const p=G.p,l=dist(n,p),Y=HUSKT.vej;if(l>Y.ses)return;if(l<2.8||vaagne(n,8).length){hundGaa(n,null,0,d);n.sti=null;if(l<2.8)hundDrej(n,Math.atan2(p.y-n.y,p.x-n.x),d);return}
  if(dist(n,n.vejg[n.vk])<.9){if(!n.vejg[n.vk+n.vr])n.vr=-n.vr;n.vk+=n.vr;n.sti=null}hundGaa(n,n.vejg[n.vk],Y.fart,d)}
/* et frit land er en anelse lysere og varmere */
const lysHu=window.lysNu;window.lysNu=dt=>{const Y=lysHu?lysHu(dt):null;return Y&&Y.amb&&G&&G.land&&landFri()?{...Y,amb:Y.amb.map((v,i)=>v*[1.16,1.12,1.04][i])}:Y};

/* ---------- Joar, der giver op ---------- */
VALG.frafald={a:'',f:0,n:'Vagten, der gav op',ppl:'joar',kald:'Nok! Jeg smider sværdet. Jeg tog abbedens mønt, fordi min bror skulle have mad. Gør, hvad du vil.',
  o:[{n:'Lad ham gå',s:'Han husker det',m:1,ord:'Så går jeg. Hvis det en dag ser sort ud for dig, så se dig over skulderen.',nu:'Du lod Joar gå.',siden:'Joar kom, da du var omringet, og kæmpede ved din side. Nu holder han øje med vejen på Gravmarken.'},
    {n:'Fæld ham',s:'Guld og hans udstyr',giv(){const c=G.valgsted;SFX.kill&&SFX.kill(1);for(const n of c.npc||[])burst(n,20,'#8a1c14',3.2,50);H.gold+=opgGuld(80);valgTing(()=>makeItem(H.lvl+1,{q:2}))},m:-1,ord:'Halfred. Sig det ikke til Halfred.',nu:'Du fældede Joar, efter at han havde smidt sværdet.',siden:'Hans bror Halfred ledte efter dig på Gravmarken og fandt dig.'}]};
const BRORORD=['Joar havde en bror. Det skulle du have spurgt ham om.','Nu er der ingen tilbage, der leder efter nogen.'],JOARORD='Du lod mig gå. Så nu går jeg ikke!';
/* en fast plads tæt på hovedvejen, så mange skridt inde ad den, så man ser personen fra vejen, men ikke går ind i ham. Landet er ikke helt ens hver gang, og det kan få en ny form, så det er det nærmeste gode felt, regnet ud fra vejen */
function vejFelt(a,l){const V=LAND[a].hoved[0];for(let i=1;i<V.length;i++){const[ax,ay]=V[i-1],[bx,by]=V[i],d=Math.hypot(bx-ax,by-ay);if(l<=d)return[Math.round(ax+(bx-ax)*l/d),Math.round(ay+(by-ay)*l/d)];l-=d}return V[V.length-1]}
function vejPlads(l,ro=5){const Y=HUSKT.frafald,[X,Z]=vejFelt(G.area,l),op=[G.p,G.valgsted,G.way].filter(Boolean),taet=[...G.npcs,...G.things,...G.chests,...G.gates,...lfFaste()],L=[];
  for(let y=Math.max(3,Z-22);y<=Math.min(N-4,Z+22);y++)for(let x=Math.max(3,X-22);x<=Math.min(N-4,X+22);x++){const c={x:x+.5,y:y+.5},v=G.vejAf?G.vejAf[y*N+x]:5;L.push([Math.hypot(x-X,y-Z)+(v<Y.vej[0]||v>Y.vej[1]?40:0),c])}
  L.sort((a,b)=>a[0]-b[0]);const H_=G.props.filter(o=>!/^(rubble|grav|bones|sten2?|graes|candles|krukke|saek|toende|kors|lygte|braende)/.test(o.m));   // intet højt lige ved ham eller foran ham, set fra kameraet, så han ikke står bag et træ
  for(const r of[2.8,0])for(const[,c]of L){if(r&&H_.some(o=>{const u=o.x-c.x,w=o.y-c.y;return dist(o,c)<r||u+w>0&&u+w<6.5&&Math.abs(u-w)<4})||op.some(o=>dist(o,c)<Y.fri)||taet.some(o=>dist(o,c)<ro)||!naa(c.x,c.y)||!fri4(c.x,c.y,.6))continue;const q=frafaldPlads(c);if(q&&dist(q,c)<4){vejRyd(q);return c}}return null}
/* i en tæt skov er der ingen plads uden træer. Så bliver de fældet, der skygger for personen */
function vejRyd(c){G.props=G.props.filter(o=>{const u=o.x-c.x,w=o.y-c.y;if(!/^(trae|loevtrae|pil$|palme|gran|busk|siv|Q_busk|stub)/.test(o.m)||!(dist(o,c)<3.8||u+w>0&&u+w<9&&Math.abs(u-w)<5))return true;const k=(o.y|0)*N+(o.x|0);if(G.g[k]===2)G.g[k]=1;return false})}
const joarStil=()=>duelStil('frafald','vaern',{name:'Joar, abbedens vagt'});
/* en fjende, der er et menneske, får det samme udseende som i samtalen og ikke et skelets */
const somPerson=(k,T)=>({...T,ny:0,fig:window.M3&&M3.slags({k:'npc',id:k,look:PPL[k].look})||T.fig});
/* en, der kæmper ved vejen og giver op (giverOp), når der er HUSKT.frafald.liv tilbage. Bruges også i husker_lande.js */
function duelStil(id,k,o){if(H.lvl<HUSKT.frafald.lv||(H.valg||{})[id])return;const s=vejPlads(HUSKT.frafald.sted,7)||sted(7,{start:18});if(!s)return;const lv=G.lv;
  const b=[[1.6,-.6],[-1.6,-.6],[0,-1.7]].map(([x,y])=>({x:s.x+x,y:s.y+y})).find(q=>fri4(q.x,q.y));if(b){G.lamps.push({...b,s:1.3,h:1.2,lr:7,li:1.1});G.lights.push({...b,r:6.5,i:1.1,c:'warm'})}
  s.lv=G.lv=niveau(s,LANDPORT());try{const e=foe(k,s.x,s.y,{el:1,mods:[]});Object.assign(e,{T:somPerson(VALG[id].ppl,e.T),look:PPL[VALG[id].ppl].look,tint:PPL[VALG[id].ppl].tint,lv:G.lv,frafald:id,hp:e.hp*1.3,max:e.max*1.3,...o});G.markers.push({x:e.x,y:e.y,e,navn:PPL[VALG[id].ppl].n});if(G.hs)G.hs.push(s)}finally{G.lv=lv}const n=G.foes.length,F=lfFaste();ambushAt(s,3);G.foes=G.foes.filter((e,i)=>i<n||!F.some(o=>dist(o,e)<7))}
/* pladsen til de to cirkler: så tæt på ham som muligt */
function frafaldPlads(e){let b=null,m=99;for(let j=-9;j<=9;j++)for(let i=-9;i<=9;i++){const c={x:(e.x|0)+i+.5,y:(e.y|0)+j+.5},d=dist(c,e);if(d>=m||!naa(c.x,c.y))continue;for(const a of[-Math.PI/4,0,Math.PI/2,Math.PI/4]){const C=[-1,1].map(s=>({x:c.x+Math.cos(a)*VREG.afstand*s,y:c.y+Math.sin(a)*VREG.afstand*s,f:0}));if(C.every(q=>[[0,0],[.6,0],[-.6,0],[0,.6],[0,-.6]].every(([u,v])=>open(q.x+u,q.y+v))&&walkable(c,q)&&!(G.gates||[]).some(g=>dist(g,q)<2))){m=d;b={...c,c:C};break}}}return b}
function giverOp(e){const id=e.frafald,V=VALG[id],s=frafaldPlads(e);e.hp=1;e.gav=1;e.gone=1;G.foes=G.foes.filter(x=>x!==e);G.markers=(G.markers||[]).filter(m=>m.e!==e);burst(e,16,'#c9d4e6',2.4);SFX.item();if(!s)return;   // ingen plads: han løber, og man møder ham igen en anden gang
  const n=npcAt(V.ppl,s.x,s.y,'enc','Giver op');n.a=Math.atan2(G.p.y-s.y,G.p.x-s.x);n.enc=()=>tale(n.n,V.ppl,V.kald,1);G.valgGemt=G.valgsted&&!G.valgsted.slut?G.valgsted:null;G.valgsted={id,V,...s,sagt:0,nej:-9,npc:[n]};G.joar=n;slo=Math.max(typeof slo==='undefined'?0:slo,.25)}
/* står røverens valg der også, gælder det, man er tættest på */
function valgSkift(){const a=G.valgsted,b=G.valgGemt;if(!b||a&&a.slut)return;if(!a){G.valgsted=b;G.valgGemt=null}else if(dist(b,G.p)<dist(a,G.p)-1){G.valgsted=b;G.valgGemt=a}}
const slayHu=slay;slay=function(e){return e.frafald&&!e.gav?giverOp(e):slayHu(e)};
/* lader man ham gå, løber han sin vej. Ellers er han væk med det samme */
const valgTagHu=valgTag;valgTag=function(q,i){if(q.id!=='frafald')return valgTagHu(q,i);const n=q.npc[0];if(!i)q.npc=[];valgTagHu(q,i);if(i){q.npc=[];G.npcs=G.npcs.filter(x=>x!==n)}else{const p=G.p,L=[];for(let k=0;k<16;k++){const a=k/16*TAU,m={x:(n.x+Math.cos(a)*11|0)+.5,y:(n.y+Math.sin(a)*11|0)+.5};if(naa(m.x,m.y))L.push(m)}n.enc=null;n.flygt=L.sort((a,b)=>dist(b,p)-dist(a,p))[0]||{x:n.x,y:n.y};n.flT=5}G.frafNu=1};
/* han kommer, når helten er presset, og bror Halfred, når der er ro */
function frafaldFoelge(d){const p=G.p,Y=HUSKT.frafald;if(G.frafNu||p.dead||!vNy('frafald')||landAf(G.area)!=='mark'&&G.area!=='kaempe'||G.safe)return;
  if(harValgt('frafald',1)){const n=vaagne(p,Y.hjaelp.r).length;if(n>=Y.hjaelp.taet||n>1&&p.hp<S.hp*Y.hjaelp.liv||G.boss&&G.boss.awake&&G.boss.hp>0&&G.boss.hp<G.boss.max*.7){G.frafNu=1;const u=vVen('joar','ridder',PPL.joar.tint,1.2,{l:Y.hjaelp.tid});ring(u.x,u.y,1.8,[1,.75,.35],0xffc060,1,.5);vSket('frafald');tale('Joar','joar',JOARORD,1);toast('Joar kæmper ved din side','','#7dffb0')}return}
  if(G.area!=='mark'||vaagne(p,10).length||G.valgsted&&dist(G.valgsted,p)<9||G.hold||tales.length)return;if((G.brorT=(G.brorT||0)+d)<Y.bror.efter)return;
  for(let k=0;k<40;k++){const a=R()*TAU,r=rnd(6.5,8.5),x=p.x+Math.cos(a)*r,y=p.y+Math.sin(a)*r;if(!naa(x,y)||!walkable(p,{x,y}))continue;G.frafNu=1;const lv=G.lv;G.lv=niveau({x,y},LANDPORT());try{const e=foe('vaern',x,y,{el:1,awake:1,born:.6});Object.assign(e,{lv:G.lv,name:'Halfred, Joars bror',look:'ridder',tint:PPL.halfred.tint,hp:e.hp*Y.bror.liv,max:e.max*Y.bror.liv,gammel:{sag:'frafald',ord:['halfred',BRORORD[0]],ud:['halfred',BRORORD[1]]}});G.markers.push({x,y,e})}finally{G.lv=lv}SFX.roar&&SFX.roar();return}}

/* ---------- Alt sammen ---------- */
HOOK.push((t,d)=>{if(!H||H.laan||!G)return;
  if(t==='build'){G.husket=0;G.huskT=-99;G.dagmar=G.joar=G.valgGemt=null;G.frafNu=0;G.brorT=0;G.huse=null;if(!AREAS[G.area])return;
    if(G.area==='camp'){if(huskH().dag&&herreFaldet('boss'))dagmarHjem();return}
    if(rolig())return;if(G.area==='kloster'&&G.F.boss&&huskH().dag===1&&!herreFaldet('boss'))dagmarRaad();
    if(G.land&&landFri())landByg(G.area);if(G.area==='mark')joarStil();return}
  if(t==='enter'){if(G.land&&landFri()&&!(huskH().land||{})[G.area]){(huskH().land=huskH().land||{})[G.area]=1;later(2.5,()=>tale('','',HLAND[G.area].ord));persist()}return}
  if(t==='die'){if(G.area!=='bane'){const F=huskH().fald=huskH().fald||{};F[G.area]=(F[G.area]||0)+1}return}
  if(t!=='tick'||G.mode!=='play'||!G.p)return;
  for(const e of G.foes)if(e.frafald&&!e.gav&&e.hp>0&&e.hp<e.max*HUSKT.frafald.liv){giverOp(e);break}
  valgSkift();const j=G.joar;if(j&&j.flygt){if((j.flT-=d)<0||dist(j,j.flygt)<.6){burst(j,8,'#c9d4e6',1.6);G.npcs=G.npcs.filter(n=>n!==j);G.joar=null}else hundGaa(j,j.flygt,5,d)}
  for(const n of G.npcs)if(n.vejg)vejgTik(n,d);
  if(!G.safe&&(H.valg||{}).frafald)frafaldFoelge(d);
  if(every('husk',.5)){if(G.land)huskGaaForbi();const n=G.dagmar;if(n&&!n.sagt&&dist(n,G.p)<3.2&&!vaagne(G.p,9).length){n.sagt=1;n.enc()}}
  if(G.land)for(const n of G.npcs)if(n.lf&&n.husket&&n.siger&&!n.gaar&&dist(n,G.p)<5.5)hundDrej(n,Math.atan2(G.p.y-n.y,G.p.x-n.x),d)});
/* alt, der siges her, til indtaling (fort_linjer.js): [hvem, linje] */
const huskLinjer=()=>[...HUSKORD.flatMap(([,,L])=>Object.entries(L)),['dagmar',DAGMARORD.tak],['dagmar',DAGMARORD.raad],['dagmar',DAGMARORD.gave],...DAGMARORD.ord.map(s=>['dagmar',s]),...Object.entries(VEJORD).flatMap(([k,L])=>L.map(s=>[k,s])),...BRORORD.map(s=>['halfred',s]),['joar',JOARORD],...(typeof hpLinjer==='function'?hpLinjer():[])];
