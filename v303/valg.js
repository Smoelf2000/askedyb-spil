/* Askedyb: valg med følger. Otte valg ligger ude i verden. Man træffer dem ved at stille sig i den ene eller den anden cirkel,
   så der kommer aldrig et vindue. Går man forbi, sker der ingenting. Hvert valg får en følge senere, og de fem store valg i
   historien ændrer nu også verden. H.valg[id]=[1 eller 2, følgen er sket]. Alle tal står i VREG. */
const VREG={
  r:.95,tid:.95,ro:6,afstand:2.15,hoer:5.5,        // cirklernes størrelse, sekunder i cirklen, ingen fjender så tæt på, afstand, hvor tæt man skal være for at høre
  guld:55,stoev:60,syn:.68,skov:.8,rabat:.85,      // pungen, støvet fra ovnen, hvor langt de druknede ser, skovens fjender efter branden, Torbens hjælp hos Brok
  vred:1.18,ulv:1.2,mildt:3,haardt:-3,gave:.4,gaveDrab:50,haard:1.12,haardLiv:.35};
const harValgt=(id,i)=>!!H&&((H.valg||{})[id]||[])[0]===i;
const VALG={
  roever:{a:'mark',f:0,n:'Røveren ved vejen',ppl:'halvdan',kald:'Vent. Jeg ved godt, hvad jeg er. Men det gør ondt.',
    o:[{n:'Forbind ham',s:'Koster en eliksir',kan:()=>H.pots>0,nej:'Du har ingen eliksir',giv(){H.pots--},m:1,ord:'Halvdan. Sådan hedder jeg. Jeg glemmer det ikke. Det her, mener jeg.',
        nu:'Du brugte din eliksir på en røver.',siden:'Halvdan stod ved vejen i Slaggemarken, da du kom. Nu bor han i lejren og passer på alles punge.'},
      {n:'Tag hans pung',s:'Guld',giv(){const g=opgGuld(VREG.guld);H.gold+=g;toast('+'+fmt(g)+' guld','','#ffd75e');SFX.gold()},m:-1,ord:'Min søster finder dig. Hun finder altid folk.',
        nu:'Du tog hans pung og gik.',siden:'Signe ventede på dig i Den døde skov. Hun ville have sin brors pung tilbage.'}]},
  fanger:{a:'kloster',f:1,n:'To bure, én nøgle',prop:'post',kald:'To bure. Én nøgle, og den er rustet næsten igennem. Den holder til én lås.',
    folk:['agnes','torben'],o:[{n:'Agnes',s:'Hun kan brygge',m:0,ord:'Tak. Jeg brygger det stærkeste, jeg kan. Det skal jo bruges til noget, at det blev mig.',ordNavn:'agnes',
        nu:'Du låste Agnes ud. Nøglen knækkede.',siden:'Agnes brygger i lejren: +1 eliksir. Torben gik igen i Glødedybet, til du fandt ham.'},
      {n:'Torben',s:'Han kan smede',m:0,ord:'Jeg er stærk. Jeg kan bære. Sig, hvad jeg skal bære.',ordNavn:'torben',
        nu:'Du låste Torben ud. Nøglen knækkede.',siden:'Torben hjælper Brok: smedjen er 15 % billigere. Agnes gik igen i Glødedybet, til du fandt hende.'}]},
  eg:{a:'skov',f:0,n:'Den gamle eg',prop:'trae',ps:1.7,kald:'Egen lever stadig. Den er den eneste herinde, der gør.',
    o:[{n:'Vand den',s:'Koster en eliksir',kan:()=>H.pots>0,nej:'Du har ingen eliksir',giv(){H.pots--},m:1,ord:'Et enkelt blad folder sig ud. Resten af skoven holder vejret.',
        nu:'Du gav den gamle eg din eliksir.',siden:'Under egen står der nu altid et alter, og lysende sporer driver gennem skoven.'},
      {n:'Brænd den',s:'Ilden tager skoven med',giv(){shake=14;G.brand=2.2},m:-1,ord:'Ilden springer fra træ til træ. Det hvisker ikke længere. Det skriger.',
        nu:'Du brændte den gamle eg.',siden:'Den døde skov brænder stadig. Alt derinde har mistet en femtedel af sit liv.'}]},
  ovn:{a:'slagge',f:0,n:'Folkene ved ovnen',prop:'brazier',ps:1.5,lys:1,ppl:'traelle',kald:'Vi må ikke gå. Går ilden ud, kommer han op efter os.',
    o:[{n:'Sluk ovnen',s:'Så kan de gå',m:1,ord:'Er det sandt? Bare gå? Hvilken vej er der, hvor det ikke er varmt?',
        nu:'Du slukkede ovnen, og de gik.',siden:'Folkene fra ovnen bor i lejren. Tre af dem fulgte med dig ned til Klokkens bund.'},
      {n:'Tag jernet',s:'Støv og en rune',giv(){H.stoev=(H.stoev||0)+VREG.stoev;toast('+'+VREG.stoev+' støv','','#cfd6e4');valgTing(()=>makeRune(H.lvl))},m:-1,ord:'Nå. Så fortsætter vi. Der er jo ild endnu.',
        nu:'Du tog jernet og lod ovnen brænde.',siden:'Kharn gav dem rustning på. De stod i Glødedybet og kendte dig igen.'}]},
  faerge:{a:'kyst',f:0,n:'Den sidste passager',ppl:'passager',kald:'Undskyld. Er det her, man venter på færgen?',
    o:[{n:'Giv hende en lygte',s:'Så kan hun finde hjem',m:1,ord:'Så lys! Nu kan jeg se gaden. Jeg bor lige derhenne, under vandet.',
        nu:'Du gav hende en lygte.',siden:'Hun gik foran dig i Den sunkne by. Hvor hun har været, kan du se hele kortet.'},
      {n:'Vis hende vandet',s:'Der kommer ingen færge',m:-1,ord:'Nå. Det var det, jeg var bange for.',giv(){spillVed(2)},
        nu:'Du sagde, at der ikke kom nogen færge.',siden:'Hun lærte at synge. Hun ventede på dig i Klokkegården.'}]},
  daase:{a:'by',f:1,n:'Spilledåsen',prop:'chest',ps:.7,lys:2,kald:'En spilledåse på bunden af en by. Den spiller stadig, meget langsomt.',
    o:[{n:'Lad den spille',s:'Byen lytter til den',m:1,ord:'Oppe over dig bliver der stille i gaderne. De lytter.',
        nu:'Du trak spilledåsen op og lod den stå.',siden:'De druknede i byen ser dig først, når du er tæt på. De hører efter noget andet.'},
      {n:'Knus den',s:'Der er perler i låget',giv(){spillVed(3);SFX.crack()},m:-1,ord:'Den sagde aldrig den sidste tone. Et sted oppe i byen rejser nogen sig.',
        nu:'Du knuste spilledåsen og tog perlerne.',siden:'Det var Ysras. Hun havde mere liv, da du nåede op til hende, og hun gav mere fra sig.'}]},
  saks:{a:'vidde',f:0,n:'Ulven i saksen',dyr:1,kald:'En ung rimulv sidder fast i en saks. Den knurrer, men den kigger på dine hænder.',
    o:[{n:'Åbn saksen',s:'Den kan bide',m:1,ord:'Den slikker poten. Så kigger den på dig, længere end en ulv plejer.',
        nu:'Du åbnede saksen.',siden:'Den fulgte dig ind i Ulvenes hi og hele vejen op i tårnet.'},
      {n:'Tag skindet',s:'Rimulvens poter',giv(){valgTing(()=>makeItem(H.lvl+1,{q:4,uni:'Rimulvens poter'}))},m:-1,ord:'Det er varme støvler. Langt væk bliver der hylet, længe.',
        nu:'Du tog skindet og fik et par gode støvler.',siden:'Fenrisungen kunne lugte støvlerne. Den havde mere liv og ventede ikke på dig.'}]},
  billede:{a:'taarn',f:1,n:'Din egen stemme',prop:'Q_linse',ps:1.2,lys:2,egen:1,kald:'"Er du der stadig? Svar mig. Jeg er jo bare dig."',
    o:[{n:'Svar den',s:'Så kender den dig',m:0,ord:'"Tak. Nu ved jeg, hvordan du lyder."',
        nu:'Du svarede din egen stemme.',siden:'Dit eget billede ventede i Uret i skyerne. Men Lytteren kunne ikke længere tage dine evner fra dig.'},
      {n:'Sig ingenting',s:'Et evnepoint',giv(){H.sp++;toast('+1 evnepoint','','#ffd75e')},m:0,ord:'Linsen drejer lidt på hovedet. Så ser den væk.',
        nu:'Du lod den spørge.',siden:'Du lærte noget af stilheden. Det gjorde Lytteren også: Den tog dine evner i længere tid.'}]}};
/* de fem store valg i historien: hvad de ændrer i verden bagefter, og om de var milde eller hårde */
const VSTORE={
  m4:{fred:[1,'Abbedens sal er stille. Der brænder lys, og der står altid et alter.'],kraft:[-1,'Morvars skygge går igen i Abbedens sal. Den vil have sin kraft tilbage.']},
  m8:{brok:[1,'Brok tager halv pris og nynner, når han tror, at ingen hører det.'],moerke:[-1,'Brok ved det godt. Han venter på, at du selv siger det.']},
  m9:{ring:[1,'Klokken ringer over Askeporten hver aften, når solen går ned.'],knus:[-1,'Stjernerne står tættere over Askeporten nu, og der falder flere af dem.']},
  h6:{hav:[1,'Havet er roligt. På kysten er en tredjedel af de druknede gået hjem.'],krone:[-1,'De druknede på kysten bøjer hovedet for dig. De slår kun, hvis du slår først.']},
  i6:{fortael:[1,'Hver nat er der nogen langt mod nord, der holder vejret, når I fortæller historier.'],tavshed:[-1,'Natten er kun en nat. Du hører selv, hvor stille den er.']}};
Object.assign(PPL,{halvdan:{n:'Halvdan',look:'falk',tint:[.45,.36,.28,.7]},signe:{n:'Signe',look:'falk',tint:[.5,.2,.16,.7]},agnes:{n:'Agnes',look:'witch',tint:[.5,.58,.52,.8]},torben:{n:'Torben',look:'knight',tint:[.42,.36,.28,.75]},
  traelle:{n:'Folkene ved ovnen',look:'cult',tint:[.46,.34,.24,.85]},passager:{n:'Passageren',look:'witch',tint:[.3,.55,.6,.8]}});
const VSNAK={halvdan:['Jeg passer på pungene. Ja, jeg kan selv høre det.','Signe skriver, at jeg er blevet kedelig. Det er det pæneste, hun har skrevet.','Hvis nogen mangler en ske, så er det ikke mig.'],
  agnes:['Torben havde en bror. Jeg tænker på det hver dag.','Drik det hurtigt. Det er bedst, hvis man ikke når at smage det.'],torben:['Brok siger, at jeg slår skævt. Han siger det hver dag. Han siger det pænt.','Agnes sang for mig dernede. Gennem tremmerne.'],
  traelle:['Her er koldt om morgenen. Det er vidunderligt.','Vi vågner stadig for at passe ilden. Så husker vi det.','Ingen har råbt ad os i dag.']};
/* mildt eller hårdt: lagt sammen af alt, hvad man har valgt */
const vMild=()=>{if(!H)return 0;let n=0;for(const k in H.valg||{})if(VALG[k])n+=VALG[k].o[H.valg[k][0]-1].m;for(const k in H.ch||{}){const v=VSTORE[k]&&VSTORE[k][H.ch[k]];if(v)n+=v[0]}return n};
function valgTing(f){const i=f();if(!i)return;if(plads(i))H.bag.push(i);else drop(G.p,{item:i});toast('Du fik '+iname(i),'','#ffd75e')}
function spillVed(n){const c=G.valgsted||G.p;for(let i=0;i<n;i++)drop(c,{item:makeGem(H.lvl+2)})}

/* ---------- Selve valget ude i verden ---------- */
function valgPlads(V){const vej=reach(),L=[];   // alle felter prøves i tilfældig orden, så der altid er plads
  for(let i=0;i<N*N;i++)if(vej[i]>(G.land?16:6)&&!(G.vand&&G.vand[i]))L.push([R(),i]);L.sort((a,b)=>a[0]-b[0]);
  const optaget=[...G.things,...G.npcs,...G.chests,...G.shrines,...(G.gates||[]),...(G.plads||[]),G.exit].filter(Boolean),ting=[...(G.hs||[]),G.gaade].filter(Boolean),bor=typeof lfFaste==='function'?[...lfFaste(),...(G.vejAf?lysSteder(G.area):[])]:[],fri=(q,r)=>!optaget.some(o=>dist(o,q)<r)&&!ting.some(o=>dist(o,q)<r*2.4)&&!bor.some(o=>dist(o,q)<r*3.6)&&!G.props.some(o=>dist(o,q)<r*.6);
  for(const fr of[1.7,1.3,.8])for(const[,i]of L){const c={x:i%N+.5,y:(i/N|0)+.5};if(!fri(c,fr))continue;
    for(const a of fr>1.5?[-Math.PI/4]:[-Math.PI/4,0,Math.PI/2,Math.PI/4]){const D=VREG.afstand,C=[-1,1].map(s=>({x:c.x+Math.cos(a)*D*s,y:c.y+Math.sin(a)*D*s,f:0}));
      if(C.every(q=>fri(q,fr)&&[[0,0],[.6,0],[-.6,0],[0,.6],[0,-.6]].every(([u,v])=>open(q.x+u,q.y+v))&&walkable(c,q)))return{...c,c:C}}}return null}
function valgStil(id){const V=VALG[id],s=valgPlads(V);if(!s)return;const q=G.valgsted={id,V,...s,sagt:0,nej:-9};if(G.hs)G.hs.push(s);
  if(V.prop)G.props.push({m:V.prop,x:s.x,y:s.y,r:0,s:V.ps||1});if(V.lys){const h=V.prop==='brazier';if(h)G.lamps.push({x:s.x,y:s.y,s:1.5,h:1.4,lr:7,li:1.2});G.lights.push({x:s.x,y:s.y,r:6,i:1,c:V.lys===2?'cold':'warm'})}
  if(V.ppl){const n=npcAt(V.ppl,s.x,s.y,'enc','Lyt');n.enc=()=>tale(n.n,V.ppl,V.kald,1);q.npc=[n]}
  if(V.folk)q.npc=V.folk.map((k,i)=>{const n=npcAt(k,s.c[i].x,s.c[i].y-.9,'enc','Lyt');n.enc=()=>tale('','',V.kald,1);n.a=Math.PI/2;return n});
  if(V.dyr){const n={id:'dyr',k:'npc',look:'ulv',n:'Rimulv',x:s.x,y:s.y,a:R()*6,T:{r:.4},seed:3,walk:0,mv:0,lk:{wr:null,wl:null},wind:0,hurt:0,enc(){tale('','',V.kald,1)}};G.npcs.push(n);q.npc=[n]}}
function valgTik(q,d){const p=G.p;if(q.slut){q.slut-=d;if(q.slut<=0)G.valgsted=null;return}if(p.dead)return;const e=dist(q,p);if(e>9)return;const ro=!G.foes.some(f=>f.hp>0&&f.awake&&!f.passive&&!f.friend&&dist(f,q)<VREG.ro+2);
  if(!q.sagt&&e<VREG.hoer&&ro){q.sagt=1;tale(q.V.ppl?PPL[q.V.ppl].n:q.V.egen?CLS[H.cls].n:'',q.V.ppl||(q.V.egen?H.cls:''),q.V.kald)}
  q.c.forEach((c,i)=>{const o=q.V.o[i],paa=ro&&dist(c,p)<VREG.r&&!(p.dash>0);
    if(paa&&o.kan&&!o.kan()){c.f=0;if(G.t-q.nej>4){q.nej=G.t;toast(o.nej,'','#ff9a7a')}return}
    const f=c.f;c.f=clamp(c.f+(paa?d/VREG.tid:-d*2),0,1);if(paa&&!f)SFX.ui&&SFX.ui();if(c.f>=1&&!q.slut)valgTag(q,i)})}
function valgTag(q,i){const V=q.V,o=V.o[i],c=q.c[i];(H.valg=H.valg||{})[q.id]=[i+1,0];q.slut=1.2;q.tog=i;if(o.giv)o.giv();SFX.rare(1);ring(c.x,c.y,2.4,VFARVE[i],i?0x8a7aff:0xffc060,1,.7);burst(c,22,i?'#a99cff':'#ffd75e',3);
  toast(V.n,o.n,'#ffd75e');const n=V.folk?PPL[V.folk[i]]:V.ppl&&PPL[V.ppl];tale(n?n.n:V.egen?CLS[H.cls].n:'',V.folk?V.folk[i]:V.ppl||(V.egen?H.cls:''),o.ord);
  if(q.npc)for(const[k,u]of q.npc.entries())if(!V.folk||k===i)later(V.folk?2.5:3.2,()=>{burst(u,12,'#c9d4e6',2);G.npcs=G.npcs.filter(x=>x!==u)},1);
  calc();ev('valg',q.id);persist()}
const VFARVE=[[1,.72,.28],[.5,.42,1]];
/* har helten set følgen? Så står der noget andet på siden */
const vSket=id=>{const v=(H.valg||{})[id];if(v&&!v[1]){v[1]=1;persist()}},vNy=id=>!((H.valg||{})[id]||[0,1])[1];
const vVen=(k,look,tint,mul,x={})=>{const p=G.p,w=R()*TAU,q={...faelle({x:p.x,y:p.y,a:p.a},'valg'+k,look,tint),l:999,mul,hp:S.hp*3,max:S.hp*3,...x};for(const r of[1.6,1])if(open(p.x+Math.cos(w)*r,p.y+Math.sin(w)*r)){q.x=p.x+Math.cos(w)*r;q.y=p.y+Math.sin(w)*r;break}G.allies.push(q);return q};
const vNaer=(s,r)=>{for(let i=0;i<14;i++){const a=R()*TAU,d=rnd(1,r),q={x:s.x+Math.cos(a)*d,y:s.y+Math.sin(a)*d};if(open(q.x,q.y)&&walkable(s,q))return q}return s};
/* en gammel bekendt, der venter et sted på vejen */
function vFjende(k,navn,o={}){const s=o.s||(G.land?sted(5,{start:18}):spots(1)[0]);if(!s)return null;const lv=G.lv;if(G.land)G.lv=niveau(s,LANDPORT());try{const e=foe(k,s.x,s.y,{el:1});e.lv=G.lv;e.name=navn;e.sc=(e.sc||1)*1.12;e.hp=e.max=e.max*(o.liv||1.7);e.gammel=o;if(o.look)e.look=o.look;G.markers.push({x:e.x,y:e.y,e});for(let i=0;i<(o.foelge||0);i++){const c=vNaer(s,2.4),f=foe(o.fk||'skel',c.x,c.y);f.lv=G.lv;if(o.fn)f.name=o.fn}return e}finally{G.lv=lv}}
/* følgerne, når man kommer til et sted */
function valgFoelger(){const a=G.area,f=G.f;
  if(a==='slagge'&&harValgt('roever',1)&&vNy('roever'))later(1.5,()=>{vVen('halvdan','falk',PPL.halvdan.tint,1.2);vSket('roever');toast('Halvdan går med dig','','#7dffb0');tale('Halvdan','halvdan','Du ser træt ud. Jeg går med her igennem. Så er vi lige.')},1);
  if(a==='skov'&&harValgt('roever',2)&&vNy('roever'))vFjende('jager','Signe',{sag:'roever',foelge:4,fk:'archer',ord:['signe','Du tog min brors pung. Nu tager jeg din.'],ud:['signe','Han var ikke engang en god røver. Han var bare min bror.']});
  if(a==='skov'){if(harValgt('eg',1)){vSket('eg');if(typeof himmel!=='undefined')himmel.skov={k:'sporer',t:999};const s=sted(6,{start:9});if(s){G.shrines.push({x:s.x,y:s.y,k:'sjael'});G.props.push({m:'trae',x:s.x+.9,y:s.y-.6,r:1,s:1.5},{m:'waystone',x:s.x,y:s.y,s:.62,r:0},{m:'svamp',x:s.x-.8,y:s.y+.4,r:2,s:1.3});G.lights.push({x:s.x,y:s.y,r:6,i:1.2,c:'cold'})}}
    if(harValgt('eg',2)){vSket('eg');himmel.skov={k:'gloed',t:999};for(const e of G.foes)if(!e.boss)e.hp=e.max*=VREG.skov;for(let i=0;i<14;i++){const s=sted(2.5,{start:5});if(s)G.lamps.push({x:s.x,y:s.y,s:1.2,h:.25,lr:5,li:1}),G.lights.push({x:s.x,y:s.y,r:5,i:1,c:'warm'})}}}
  if(a==='glod'&&f===1&&H.valg&&H.valg.fanger&&vNy('fanger')){const i=H.valg.fanger[0]===1?1:0,k=['agnes','torben'][i];vFjende(i?'brute':'wraith',PPL[k].n+', der blev tilbage',{sag:'fanger',ord:[k,'Der var kun én nøgle. Jeg har talt det efter mange gange.'],ud:[k,i?'Hils Agnes. Sig, at det var i orden.':'Hils Torben. Sig, at det var i orden.']})}
  if(a==='hjerte'&&harValgt('ovn',1))later(1.2,()=>{for(let i=0;i<3;i++)vVen('traelle','cult',PPL.traelle.tint,.7,{seed:i*3});if(vNy('ovn')){vSket('ovn');tale(PPL.traelle.n,'traelle','Vi holder trappen. Gå du ned og sluk den sidste ild.')}},1);
  if(a==='glod'&&f===2&&harValgt('ovn',2)&&vNy('ovn'))vFjende('vaern','Formanden fra ovnen',{sag:'ovn',foelge:4,fk:'vaern',fn:'En af folkene ved ovnen',ord:['traelle','Det er jer med jernet. Vi husker jeres støvler.'],ud:['traelle','Så fik vi fri alligevel.']});
  if(a==='by'&&harValgt('faerge',1)){G.seen&&G.seen.fill(1);if(vNy('faerge'))later(1.5,()=>{vSket('faerge');tale('Passageren','passager','Kom, jeg går foran. Pas på trinnet. Der er et trin.')})}
  if(a==='by'&&f===2&&harValgt('faerge',2)&&vNy('faerge'))vFjende('sirene','Passageren',{sag:'faerge',foelge:3,fk:'druknet',ord:['passager','Der kom ingen færge. Så lærte jeg at synge efter den.'],ud:['passager','Er det dig? Så kan jeg vist godt gå nu.']});
  if(a==='by'&&f>=1&&harValgt('daase',1)){if(f>1)vSket('daase')}
  if(a==='by'&&f===3&&harValgt('daase',2)&&G.boss&&vNy('daase')){G.boss.hp=G.boss.max*=VREG.vred;G.boss.gammel={sag:'daase',ekstra:1,ord:['ysra','Min fader gav mig den dåse. Den kunne tre melodier.']}}
  if((a==='ulvehi'||a==='taarn')&&harValgt('saks',1))later(1,()=>{const u=vVen('ulv','ulv',null,1.15,{k:'rimulv',T:FOES.rimulv});ring(u.x,u.y,1.6,[.5,.8,1],0x8ad0ff,6,.5);if(vNy('saks')){vSket('saks');tale('','','Et sted bag dig knaser det i sneen. Ulven fra saksen er fulgt med.')}},1);
  if(a==='ulvehi'&&f===1&&harValgt('saks',2)&&G.boss){G.boss.hp=G.boss.max*=VREG.ulv;if(vNy('saks')){vSket('saks');G.boss.gammel={};later(1,()=>{if(G.boss)G.boss.awake=true;tale('','','Den har allerede lugtet dine støvler.')})}}
  if(a==='taarn'&&f===2&&harValgt('billede',1)&&vNy('billede'))vFjende('jager','Dit eget billede',{sag:'billede',liv:2.4,look:null,ord:[H.cls,'"Jeg har øvet mig på dig hele natten."'],ud:[H.cls,'"Så er der kun én tilbage. Hvem af os var det?"']});
  if(a==='taarn'&&f===3&&harValgt('billede',2))vSket('billede');
  // de store valg i historien
  const c=H.ch||{};
  if(a==='kloster'&&f===3&&c.m4){const s=spots(1)[0];if(c.m4==='fred'&&s){G.shrines.push({x:s.x,y:s.y,k:'kamp'});G.props.push({m:'waystone',x:s.x,y:s.y,s:.62,r:0});for(const[u,v]of[[.8,.3],[-.7,.5],[.2,-.8],[-.5,-.6]])G.props.push({m:'candles',x:s.x+u,y:s.y+v,r:u*9}),G.lamps.push({x:s.x+u,y:s.y+v,s:.35,h:.36,lr:3,li:.8});G.lights.push({x:s.x,y:s.y,r:5,i:1.1,c:'warm'})}
    if(c.m4==='kraft')vFjende('wraith','Morvars skygge',{liv:2.2,ord:['morvar','Du har noget, der er mit.']})}
  if(a==='kyst'&&c.h6==='hav'){let n=0;G.foes=G.foes.filter(e=>e.k!=='druknet'||e.el||e.name||n++%3);if(typeof himmel!=='undefined')himmel.kyst={k:'klar',t:999}}
  if(a==='kyst'&&c.h6==='krone')for(const e of G.foes)if(e.k==='druknet'&&!e.name){e.passive=1;e.bukker=1}}
/* lejren: dem, der er flyttet ind, og små gaver til den milde */
function valgLejr(){const L=[];if(harValgt('roever',1)&&!vNy('roever'))L.push('halvdan');if(harValgt('fanger',1))L.push('agnes');if(harValgt('fanger',2))L.push('torben');if(harValgt('ovn',1))L.push('traelle','traelle');
  let i=0;for(const k of L)for(const[x,y]of VPLADS.slice(i)){i++;if(!open(x,y)||G.npcs.some(n=>dist(n,{x,y})<1.25))continue;const n=npcAt(k,x,y,'enc',k==='traelle'?'Fra ovnen':'Reddet af dig');if(k==='traelle')n.n=i%2?'Karl':'Rigmor';n.a=Math.atan2(23-y,22-x);n.enc=()=>tale(n.n,k,pick(VSNAK[k]),1);break}
  if(vMild()>=VREG.mildt&&H.kills-(H.gaveK||0)>VREG.gaveDrab&&R()<VREG.gave){H.gaveK=H.kills;later(1.4,()=>{const p=G.p;if(R()<.5&&H.pots<potMax()){H.pots=potMax();toast('Nogen har fyldt dine flasker','','#7dffb0')}else{drop(p,{item:R()<.6?makeGem(H.lvl+1):makeItem(H.lvl,{q:2})});toast('Nogen har lagt noget til dig ved ilden','','#7dffb0')}})}}
const VPLADS=[[16.6,20.8],[25.6,26.6],[20.5,26.5],[26.2,21.4],[16.4,26.4],[24.4,18.4],[22.6,28.6],[18.4,28.2]];
{const L=CHAT.brok;CHAT.brok=new Proxy(L,{get:(t,k)=>H&&H.ch&&H.ch.m8==='moerke'&&k==='length'?1:H&&H.ch&&H.ch.m8==='moerke'&&k==='0'?'Du var dernede. Du så ham. Du behøver ikke sige noget.':t[k]})}

HOOK.push((t,d)=>{if(!H)return;
  if(t==='build'){G.valgsted=null;G.brand=0;if(G.area==='camp')return valgLejr();if(G.safe||!AREAS[G.area])return;for(const id in VALG)if(VALG[id].a===G.area&&VALG[id].f===G.f&&!(H.valg||{})[id])valgStil(id);valgFoelger();return}
  if(t==='enter'){if(G.area==='by'&&G.f>=1&&harValgt('daase',1))G.syn=(G.syn||1)*VREG.syn;return}
  if(t==='tick'){if(G.mode!=='play'||!G.p)return;if(G.valgsted)valgTik(G.valgsted,d);
    if(G.brand>0){G.brand-=d;const p=G.p;if(R()<d*26){const x=p.x+rnd(-9,9),y=p.y+rnd(-9,9);if(at(x,y))burst({x,y},14,['#ffb050','#ff5a20'],3.5,20)}if(G.brand<=0){himmel.skov={k:'gloed',t:999};for(const e of G.foes)if(!e.boss)e.hp=Math.min(e.hp,e.max*=VREG.skov)}}
    for(const e of G.foes){if(e.gammel&&e.awake&&!e.hilst){e.hilst=1;const o=e.gammel.ord;if(o)tale(PPL[o[0]]?PPL[o[0]].n:CLS[o[0]]?CLS[o[0]].n:'',o[0],o[1],1)}if(e.bukker&&(e.hp<e.max||G.t<(G.oproer||0))){e.passive=0;e.bukker=0;e.awake=true;if(e.hp<e.max)G.oproer=G.t+.6}}
    return}
  if(t==='kill'&&d.gammel){const o=d.gammel;if(o.sag)vSket(o.sag);if(o.ud)later(.9,()=>tale((PPL[o.ud[0]]||CLS[o.ud[0]]||{n:''}).n,o.ud[0],o.ud[1]),1);if(o.ekstra||o.sag)drop(d,{item:makeItem((d.lv||G.lv)+1,{q:o.ekstra?4:3})})}});
/* den hårde: bange fjender er lettere at fælde */
const hitFoeVa=hitFoe;hitFoe=function(e,mul,...a){return hitFoeVa(e,mul&&!e.boss&&e.hp<e.max*VREG.haardLiv&&vMild()<=VREG.haardt?mul*VREG.haard:mul,...a)};
/* aftenklokken, når man har ringet med den */
let vFase='';HOOK.push(t=>{if(t!=='tick'||!H||G.area!=='camp'||typeof fase!=='function')return;const f=fase();if(f!==vFase){if(vFase&&f===FASER[FASER.length-2]&&(H.ch||{}).m9==='ring'&&SFX.klokke)SFX.klokke();vFase=f}});

/* ---------- Siden "Valg" i menuen ---------- */
function valgTab(){const n=vMild(),V=H.valg||{},L=[],c=H.ch||{},fundet=Object.keys(VALG).filter(k=>V[k]);
  for(const k in VSTORE){const q=STORY.find(q=>q.id===k),v=c[k]&&VSTORE[k][c[k]];if(v)L.push([q.valg.n,q.valg.o.find(o=>o[1]===c[k])[0],v[1]])}
  for(const k of fundet){const o=VALG[k].o[V[k][0]-1];L.push([VALG[k].n,o.nu,V[k][1]?o.siden:'Det er ikke glemt.'])}
  const navn=n>=VREG.mildt?['Den milde','Folk lægger små gaver til dig ved ilden.']:n<=VREG.haardt?['Den hårde','Fjender med under 35 % liv tager 12 % mere skade. De er bange for dig.']:['Midt imellem','Ingen ved helt, hvor de har dig.'];
  return`<section class="col"><h3>Sådan ser de på dig</h3><p><b>${navn[0]}</b> ${navn[1]}</p><div class="vskala" aria-hidden="true"><i style="left:${50+clamp(n,-8,8)*6}%"></i></div><p class="hint vende"><span>Hård</span><span>Mild</span></p><p class="hint">Valg ude i verden træffer du ved at stille dig i en af de to cirkler. ${fundet.length} af ${Object.keys(VALG).length} er truffet.</p></section>
  <section class="col"><h3>Det, du har valgt</h3>${L.length?`<ul class="ql">${L.map(l=>`<li><b>${l[0]}</b><span>${l[1]}</span><span class="vs">${l[2]}</span></li>`).join('')}</ul>`:'<p class="hint">Du har ikke truffet nogen store valg endnu.</p>'}</section>`}
