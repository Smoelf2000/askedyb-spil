/* DREADKNELL: verden husker dig i de andre lande (husker.js har reglerne og Gravmarken). Hvert land har sin egen person (HPERS), et valg i to cirkler (VALG) og sin egen følge, så ingen af dem er en kopi af en anden.
   hvor: hvor mange skridt inde ad hovedvejen personen står. Pladsen regnes ud fra vejen, så landet gerne må få en ny form. Navnet står på det store kort, og personen er der fra første besøg, til man har valgt.
   A og B: følgen, når man har valgt den første eller den anden cirkel. De bygges, hver gang man kommer til landet. foerste er sand, til man har set følgen. tik: det, der sker undervejs.
   ord: replikker ud over dem i VALG. Alle nye ord skal have engelsk i en.js og en stemme (LEJRSTEMME i fort_linjer.js). Prøves i tools/t-husker_lande.js. */
const HPT={lv:4,ryd:6,hvor:27,foelge:44,boder:34,redning:{liv:.35,heler:.5,r:6},flaske:25,hilser:4.6,klods:{mul:1.3},tyv:{ser:7.5,t:7,fart:5.8,traet:2.2,naa:1.3,hjemme:12,guld:.35},venner:3,baal:{r:4.6,heler:.07,buff:300,hpp:10}};   // klods: hans styrke. baal: så tæt på, liv i sekundet, og varmen med på vejen. tyv: ser helten så langt væk, løber så mange sekunder, før han er træt, fart, chancen for guld bagefter. venner: så mange kommer til grotten
const HPERS={};
/* ---------- Fælles ---------- */
const hpFoelge=()=>{const D=HPERS[G.area],v=D&&(H.valg||{})[D.id];return v?[D,v[0],!v[1]]:null};
const hpMaerke=(o,navn)=>G.markers.push(o.hp===undefined?{x:o.x,y:o.y,navn}:{x:o.x,y:o.y,e:o,navn});
/* personen og de to cirkler */
function hpStil(D){const s=vejPlads(D.hvor||HPT.hvor);if(!s)return;const q0=frafaldPlads(s);if(!q0)return;lfRydFjender(q0,HPT.ryd);const V=VALG[D.id],q={id:D.id,V,...q0,sagt:0,nej:-9,npc:[]};
  if(D.ting)D.ting(q);const n=npcAt(V.ppl||D.figur,q.x,q.y-(D.op||0),'enc','Lyt');n.a=Math.PI/3;if(D.navn)n.n=D.navn;n.enc=()=>{q.sagt=1;tale(V.ppl?n.n:'',V.ppl||'',V.kald,1)};q.npc=[n];hpMaerke(n,n.n);G.lights.push({x:q.x,y:q.y,r:6,i:1,c:D.kold?'cold':'warm'});if(G.hs)G.hs.push(q);
  if(G.valgsted)G.valgGemt=q;else G.valgsted=q;return q}
/* en, der står ved vejen og venter på helten bagefter */
function hpVed(k,l,enc,sub){const s=vejPlads(l);if(!s)return null;lfRydFjender(s,HPT.ryd);const n=npcAt(k,s.x,s.y,'enc',sub||'Husker dig');n.a=Math.PI/3;n.enc=enc;n.hp_=1;hpMaerke(n,n.n);G.lights.push({x:s.x,y:s.y,r:6,i:1,c:'warm'});return n}
/* den, man gjorde uret, står ved vejen med sine folk. Det sker kun, til man har fældet ham */
function hpVred(D,k,navn,o){const s=vejPlads(HPT.foelge,8)||vejPlads(HPT.hvor);const e=s&&vFjende(k,navn,{liv:1.6,foelge:3,...o,sag:D.id,s});if(e){if(o.look)e.T=somPerson(VALG[D.id].ppl,e.T);e.tint=(PPL[VALG[D.id].ppl]||{}).tint||e.tint;for(const m of G.markers)if(m.e===e)m.navn=navn.split(',')[0]}}
const hpFoerste=(f,t=2.2)=>later(t,()=>{const u=hpFoelge();if(u&&u[2]){vSket(u[0].id);f()}});

/* ---------- Sangskoven: Vagn i sin egen snare ---------- */
VALG.vagn={a:'',f:0,n:'Manden i snaren',ppl:'vagn',kald:'Grin bare. Jeg satte selv den snare, og jeg glemte hvor. Den holder. Det gør mine altid.',
  o:[{n:'Skær ham fri',s:'Han kender alle fugle',m:1,ord:'Tak. Fuglene her fortæller mig alt. Nu fortæller de også dig det.',nu:'Du skar snaresætteren fri.',siden:'Vagns fugle leder for dig i Sangskoven: Alle kister står på kortet fra starten.'},
    {n:'Tag hans fangst',s:'Guld og et godt skind',giv(){H.gold+=opgGuld(60);valgTing(()=>makeItem(H.lvl+1,{k:'b',q:2}))},m:-1,ord:'Så gå. Men se dig godt for. Jeg har sat flere, end jeg kan huske.',nu:'Du tog fangsten og lod ham hænge.',siden:'Vagn kom selv ned. Han ventede ved vejen i Sangskoven med sine venner.'}]};
HPERS.lund={id:'vagn',ting(q){G.props.push({m:'post',x:q.x+.2,y:q.y-1.5,r:0,s:1.2},{m:'saek',x:q.x-.8,y:q.y-1.3,r:1,s:.9});const k=((q.y-1.5)|0)*N+(q.x+.2|0);if(G.g[k]===1)G.g[k]=2},
  A(){for(const c of G.chests)if(!c.open&&!c.skjult)for(let y=-3;y<=3;y++)for(let x=-3;x<=3;x++)if(x*x+y*y<11&&at(c.x+x,c.y+y))G.seen[((c.y|0)+y)*N+(c.x|0)+x]=1;hpFoerste(()=>{toast('Vagns fugle har set efter','Alle kister står på kortet','#7dffb0');tale(PPL.vagn.n,'vagn',HPERS.lund.ord[0])})},
  B(ny){if(ny)hpVred(this,'archer','Vagn, der kom ned igen',{foelge:4,fk:'archer',look:'cult',ord:['vagn',this.ord[1]],ud:['vagn',this.ord[2]]})},
  ord:['Hører du dem? De siger, hvor kisterne er. De siger også, at du går for tungt.','Der var du! Det tog mig to dage at komme ned. Jeg brugte dem på at tænke på dig.','Du gik lige i den. Nej, vent. Det var mig igen.']};

/* ---------- Den døde skov: Aslaug, som ingen husker ---------- */
VALG.aslaug={a:'',f:0,n:'Stenen uden navn',ppl:'aslaug',kald:'Kan du se mig? Der står intet navn på min sten. Jeg hed Aslaug. Jeg tror nok, at jeg hed Aslaug.',
  o:[{n:'Rids hendes navn',s:'Så er hun husket',m:1,ord:'Aslaug. Der står det. Så glemmer jeg heller ikke dig.',nu:'Du ridsede Aslaugs navn i stenen.',siden:'Aslaug går med dig i Den døde skov. Når du er ved at falde, løfter hun dig op, én gang for hvert besøg.'},
    {n:'Tag ringen',s:'Den ligger på stenen',giv(){valgTing(()=>makeItem(H.lvl+1,{k:'r',q:3}))},m:-1,ord:'Den ring var det eneste, jeg kunne huske.',nu:'Du tog ringen fra stenen uden navn.',siden:'Aslaug ledte efter sin ring. Hun fandt dig.'}]};
HPERS.skov={id:'aslaug',kold:1,op:.4,ting(q){G.props.push({m:'grav',x:q.x,y:q.y-1.5,r:0,s:1.3},{m:'candles',x:q.x+.8,y:q.y-1.2,r:1});const k=((q.y-1.5)|0)*N+(q.x|0);if(G.g[k]===1)G.g[k]=2;G.lamps.push({x:q.x+.8,y:q.y-1.2,s:.4,h:.36,lr:3,li:.8})},
  A(){hpFoerste(()=>tale(PPL.aslaug.n,'aslaug',HPERS.skov.ord[0]))},
  vis:{1(){G.p.hp=S.hp*.3}},   // testknappen (hop.js): så ser man hende med det samme
  tik(){const p=G.p,Y=HPT.redning;if(G.aslaug||p.dead||p.hp>S.hp*Y.liv||!harValgt('aslaug',1))return;G.aslaug=1;p.hp=Math.min(S.hp,p.hp+S.hp*Y.heler);ring(p.x,p.y,Y.r,[.55,.8,1],0x9ad0ff,1,.7);burst(p,34,['#cfe8ff','#8ab8ff'],4,40);SFX.rare(1);for(const e of G.foes)if(e.hp>0&&!e.boss&&dist(e,p)<Y.r)e.stun=Math.max(e.stun||0,2);toast('Aslaug løfter dig op','','#9ad0ff');tale(PPL.aslaug.n,'aslaug',HPERS.skov.ord[1],1)},
  B(ny){if(ny)hpVred(this,'wraith','Aslaug, som ingen husker',{foelge:3,fk:'wraith',ord:['aslaug',this.ord[2]],ud:['aslaug',this.ord[3]]})},
  ord:['Jeg går ved siden af dig herinde. Du kan ikke høre mig, men det gør skoven.','Ikke endnu. Der er ikke plads til dit navn her.','Du har noget på fingeren. Det er mit. Det er alt det, der er mig.','Nu kan jeg ikke engang huske, hvorfor jeg var vred.']};

/* ---------- Tågemosen: Mette og kisten ---------- */
VALG.mette={a:'',f:0,n:'Mette og kisten',ppl:'mette',kald:'Stå ikke bare der! Mosen har mit ene ben, og min kiste har det andet. Du når kun at trække én af os op!',
  o:[{n:'Træk Mette op',s:'Kisten synker',m:1,ord:'Der røg ti års varer. Men jeg har benet endnu. Kom forbi, så giver jeg en flaske.',nu:'Du trak Mette op og lod kisten synke.',siden:'Mette har en bod ved vejen i Tågemosen. Hun fylder dit bælte, når du har kæmpet for det.'},
    {n:'Træk kisten op',s:'Den er tung af guld',giv(){H.gold+=opgGuld(130);valgTing(()=>makeItem(H.lvl+1,{q:3}))},m:-1,ord:'Kisten? Du tager kisten?',nu:'Du trak kisten op og lod mosen beholde Mette.',siden:'Mosen gav Mette tilbage. Hun ventede på dig ved vejen i Tågemosen.'}]};
HPERS.mose={id:'mette',ting(q){G.props.push({m:'chest',x:q.x+.1,y:q.y-1.7,r:.4,s:.9});const k=((q.y-1.7)|0)*N+(q.x+.1|0);if(G.g[k]===1)G.g[k]=2},
  A(){const D=this,n=hpVed('mette',HPT.boder,()=>{const v=H.kills-(huskH().mette??-99)>=HPT.flaske,mangler=H.pots<potMax();if(v&&mangler){huskH().mette=H.kills;H.pots=potMax();SFX.pot();toast('','Bæltet er fyldt','#ff8a7a');persist()}n.nr=v&&mangler?0:n.nr===1?2:1;tale(n.n,'mette',D.ord[n.nr],1)},'Fylder dit bælte');
    if(n){G.props.push({m:'bod_b',x:n.x,y:n.y-1.5,r:0,s:1});for(const i of[-1,0,1]){const k=((n.y-1.5)|0)*N+(n.x|0)+i;if(G.g[k]===1)G.g[k]=2}hpFoerste(()=>{},.5)}},
  B(ny){if(ny)hpVred(this,'mosefolk','Mette fra mosen',{foelge:4,fk:'mosefolk',ord:['mette',this.ord[3]],ud:['mette',this.ord[4]]})},
  ord:['Her. Drik den ikke på én gang. Jo, gør bare det. Det er derfor, de er små.','Dit bælte er jo fuldt. Kom igen, når du har slået på noget.','Jeg har fået en ny kiste. Den er af træ, der flyder. Man lærer jo.','Kisten flød. Det gjorde jeg ikke.','Behold den. Bunden var alligevel fuld af vand.']};

/* ---------- Slaggemarken: Klods, som gik i stå ---------- */
VALG.klods={a:'',f:0,n:'Den, der gik i stå',kald:'En smeltegolem står midt i et skridt. Den gik i stå på vej et sted hen. Inde i brystet er der en enkelt glød tilbage.',
  o:[{n:'Pust til gløden',s:'Koster halvdelen af dit liv lige nu',giv(){G.p.hp=Math.max(1,G.p.hp*.5);later(1.4,()=>klodsMed(),1)},m:1,ord:'Gløden vokser. Den tager det skridt, den begyndte på for hundrede år siden. Så går den efter dig.',nu:'Du pustede til gløden i den golem, der var gået i stå.',siden:'Klods går med dig i Slaggemarken, hver gang du kommer. Han er ikke hurtig. Han er bare med.'},
    {n:'Tag kernen',s:'Støv og en rune',giv(){H.stoev=(H.stoev||0)+VREG.stoev;toast('+'+VREG.stoev+' støv','','#cfd6e4');valgTing(()=>makeRune(H.lvl))},m:-1,ord:'Kernen er lun i hånden. Længere henne ad vejen er der noget tungt, der vender sig om.',nu:'Du tog kernen ud af den golem, der var gået i stå.',siden:'Den havde en bror. Han gik ikke i stå.'}]};
const klodsMed=()=>{if(G.area!=='slagge'||G.allies.some(a=>a.id==='valgklods'))return;const u=vVen('klods','golem',null,HPT.klods.mul,{k:'golem',T:FOES.golem});ring(u.x,u.y,1.8,[1,.5,.15],0xff7a20,1,.6)};
HPERS.slagge={id:'klods',navn:'Klods',figur:'klods',
  A(){later(1.2,klodsMed,1);hpFoerste(()=>{toast('Klods går med dig','','#ffb070');tale('','',HPERS.slagge.ord[0])},2)},
  B(ny){if(ny)hpVred(this,'golem','Klods\' bror, der vågnede',{foelge:2,fk:'byld',ord:['',this.ord[1]],ud:['',this.ord[2]]})},
  ord:['Klods har stået og ventet på dig. Der er en lille kreds af varme rundt om fødderne.','Den ser på din taske. Den kan høre, hvad der ligger i den.','Den falder på knæ først. Så bliver den til sten igen, med hånden rakt frem.']};

/* ---------- De gyldne sande: Zahra, som kæmper mod dig, til hun giver op ---------- */
VALG.zahra={a:'',f:0,n:'Røvernes dronning',ppl:'zahra',kald:'Stop. Du vinder. Mine folk får intet at spise, hvis jeg dør her. Så sig, hvad det skal koste.',
  o:[{n:'Tag hendes løfte',s:'Røverne lader dig gå fri',m:1,ord:'Så hør mit løfte. Min lejr er din. Mit vand er dit. Det lover jeg kun én gang.',nu:'Du lod Zahra gå og tog hendes løfte.',siden:'Røverne på Det store sand er dine venner. I deres lejr er der ingen, der slår, og kisten er din.'},
    {n:'Tag hendes skat',s:'Guld og en sjælden ting',giv(){H.gold+=opgGuld(130);valgTing(()=>makeItem(H.lvl+1,{q:3}))},m:-1,ord:'Tag den. Men du har lige taget brødet fra fyrre mennesker.',nu:'Du tog røvernes skat.',siden:'Zahra kom efter skatten. Hun havde alle dem med, der var sultne.'}]};
HPERS.oerken={id:'zahra',hen:()=>G.foes.find(e=>e.frafald==='zahra'),moede(){giverOp(this.hen())},ny(){duelStil('zahra','vaern',{name:'Zahra, røvernes dronning'})},
  A(){const s=VIDDER.oerken.steder.find(s=>s.k==='lejr'),c={x:s.x+.5,y:s.y+.5},vaek=new Set(G.flokke.filter(f=>f.sted===s.id).flatMap(f=>f.foes));G.flokke=G.flokke.filter(f=>f.sted!==s.id);G.foes=G.foes.filter(e=>!vaek.has(e));lfRydFjender(c,9);
    const D=this,m=[[0,2.5],[2.5,1],[-2,1.5]].map(([x,y])=>{const L=[];for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++){const q={x:s.x+i+.5,y:s.y+j+.5};if(naa(q.x,q.y)&&fri4(q.x,q.y,.4))L.push(q)}return L.sort((a,b)=>Math.hypot(a.x-c.x-x,a.y-c.y-y)-Math.hypot(b.x-c.x-x,b.y-c.y-y))[0]||c});
    const n=npcAt('zahra',m[0].x,m[0].y,'enc','Husker dig');n.a=Math.PI/3;n.hp_=1;n.enc=()=>{n.nr=n.nr===undefined?0:1;tale(n.n,'zahra',D.ord[n.nr],1)};hpMaerke(n,n.n);
    for(const i of[1,2]){const r=npcAt('zahra',m[i].x,m[i].y,'enc','Hils');Object.assign(r,{id:'zroever',look:'falk',n:'Ørkenrøver',tint:[.5,.36,.2,.75],enc(){tale('','',D.ord[2],1)}})}
    hpFoerste(()=>toast('Røvernes lejr er din','Der er ingen, der slår derinde','#7dffb0'))},
  B(ny){if(ny)hpVred(this,'vaern','Zahra, røvernes dronning',{foelge:4,fk:'archer',fn:'Ørkenrøver',look:'witch',ord:['zahra',this.ord[3]],ud:['zahra',this.ord[4]]})},
  ord:['Der er du. Tag af kisten. Vi har allerede talt den, så lad som om du ikke ved det.','Sov her, hvis du vil. Mine folk stjæler kun fra dem, de ikke kender.','Han nikker til dig. Det er mere, end karavanerne nogensinde har fået.','Skatten var ikke min. Den var deres. Se dem i øjnene denne gang.','Så giv dem i det mindste vand. Jeg beder dig.']};

/* ---------- Hvidvidden: gamle Arne ved det bål, der går ud ---------- */
VALG.arne={a:'',f:0,n:'Det sidste bål',ppl:'arne',kald:'Sæt dig, hvis du vil. Der er til en halv time endnu. Jeg har lyst til at se det gå ud sammen med nogen.',
  o:[{n:'Hæld en eliksir på ilden',s:'Koster en eliksir',kan:()=>H.pots>0,nej:'Du har ingen eliksir',giv(){H.pots--},m:1,ord:'Se nu der! Så højt har det ikke brændt, siden min kone levede. Kom igen. Der er altid plads.',nu:'Du gav din eliksir til den gamle mands bål.',siden:'Arnes bål brænder ved vejen i Hvidvidden. Det heler dig og giver varme med på vejen.'},
    {n:'Tag hans pels',s:'Den er tyk og varm',giv(){valgTing(()=>makeItem(H.lvl+1,{k:'a',q:3}))},m:-1,ord:'Ja. Du skal jo også videre. Hundene forstår det nok ikke.',nu:'Du tog pelsen fra den gamle mand ved bålet.',siden:'Arnes hunde kunne lugte pelsen. De fandt dig ved vejen.'}]};
const arneBaal=(q,stor)=>{G.props.push({m:'braende',x:q.x+1.5,y:q.y-1,r:.6,s:.8});G.lamps.push({x:q.x+.1,y:q.y-1.6,s:stor?1.5:.7,h:stor?.9:.45,lr:stor?8:4.5,li:stor?1.3:.8});G.lights.push({x:q.x,y:q.y-1.4,r:stor?8:5,i:1.1,c:'warm'})};
HPERS.vidde={id:'arne',ting(q){arneBaal(q)},
  A(){const D=this,n=hpVed('arne',HPT.boder,()=>{n.nr=n.nr===undefined?0:n.nr%2+1;tale(n.n,'arne',D.ord[n.nr],1)},'Varm dig ved bålet');if(!n)return;G.arne=n;n.varm=0;arneBaal(n,1);hpFoerste(()=>{},.5)},
  tik(d){const n=G.arne,p=G.p,Y=HPT.baal;if(!n||!G.npcs.includes(n)||p.dead||dist(n,p)>Y.r||vaagne(p,9).length)return;p.hp=Math.min(S.hp,p.hp+S.hp*Y.heler*d);if(!n.varm){n.varm=1;const f=p.hp/S.hp;addBuff('arne',Y.buff,{hpp:Y.hpp},'sun');p.hp=S.hp*f;SFX.lvl();ring(p.x,p.y,2.4,[1,.7,.3],0xffa040,1,.6);toast('Varme med på vejen',Y.hpp+' % mere liv i 5 minutter','#ffc070')}},
  B(ny){if(ny)hpVred(this,'rimulv','Bamse, Arnes gamle hund',{foelge:3,fk:'rimulv',fn:'Arnes hund',ord:['',this.ord[3]],ud:['',this.ord[4]]})},
  ord:['Jeg har holdt pladsen varm. Bogstaveligt talt.','Stræk hænderne frem. Man taler bedre, når man kan mærke dem.','I nat så jeg tre rejsende ved lyset fra mit bål. De troede, at jeg var et sted.','Hundene er sultne, og du lugter af ham. De er ikke vrede. De leder bare efter ham.','Den lægger hovedet på pelsen. Så er den hjemme.']};

/* ---------- Vindeby: Mikkel, som skal fanges først ---------- */
VALG.mikkel={a:'',f:0,n:'Tyven med de hurtige ben',ppl:'mikkel',kald:'Okay, okay! Her er din pung. Jeg har ikke åbnet den. Jo, jeg har åbnet den. Skal vi ikke bare sige, at du fandt den?',
  o:[{n:'Lad ham løbe',s:'Han ved, hvor byen gemmer sit guld',m:1,ord:'Virkelig? Så skal du få noget at vide. De har guld i støvlerne. Alle sammen. Ryst dem.',nu:'Du lod tyven i Vindeby løbe.',siden:'Mikkel har fortalt dig, hvor de gemmer det. Fjenderne i Vindeby taber mere guld til dig.'},
    {n:'Giv ham til vægteren',s:'Der er en dusør',giv(){H.gold+=opgGuld(150);SFX.gold()},m:-1,ord:'Nej, ikke ham! Han låser alle inde! Han har aldrig låst nogen ud igen!',nu:'Du gav tyven i Vindeby til vægteren og fik dusøren.',siden:'Mikkel brød ud. Han ventede på dig med dem, der sad inde i de andre celler.'}]};
const mikFang=n=>{const q=frafaldPlads(n);n.tyv=0;n.sti=null;G.markers=(G.markers||[]).filter(m=>m.navn!==n.n);if(!q){n.x=G.p.x;n.y=G.p.y;return}n.x=q.x;n.y=q.y;n.sub='Fanget';SFX.item();burst(n,10,'#ffd75e',2);n.enc=()=>tale(n.n,'mikkel',VALG.mikkel.kald,1);G.valgGemt=G.valgsted&&!G.valgsted.slut?G.valgsted:null;G.valgsted={id:'mikkel',V:VALG.mikkel,...q,sagt:0,nej:-9,npc:[n]}};
HPERS.vindeby={id:'mikkel',hen:()=>G.npcs.find(n=>n.id==='mikkel'&&n.tyv),moede(){mikFang(this.hen())},
  ny(){const s=vejPlads(HPT.hvor);if(!s)return;lfRydFjender(s,HPT.ryd+3);const n=npcAt('mikkel',s.x,s.y,'enc','Kigger på din pung');Object.assign(n,{a:Math.PI/3,tyv:1,acc:14,hjem:s,v:0,sti:null,enc(){n.flT=n.flT||HPT.tyv.t}});hpMaerke(n,n.n);G.lights.push({x:s.x,y:s.y,r:6,i:1,c:'warm'})},
  foer(d){const n=this.hen(),p=G.p,Y=HPT.tyv;if(!n||p.dead)return;const l=dist(n,p);if(!n.flT){if(l<Y.ser&&!vaagne(p,9).length){n.flT=Y.t;SFX.gold();toast('Din pung er væk','Løb efter ham','#ffd75e');tale('','',this.ord[0])}return}
    n.flT-=d;for(const m of G.markers)if(m.navn===n.n){m.x=n.x;m.y=n.y}if(l<Y.naa)return mikFang(n);
    if(!n.maal||dist(n,n.maal)<3||l<3&&every('mikV',.5)){const L=[];for(let k=0;k<16;k++)for(const r of[6,10]){const a=k/16*TAU,m={x:(n.x+Math.cos(a)*r|0)+.5,y:(n.y+Math.sin(a)*r|0)+.5};if(naa(m.x,m.y)&&walkable(n,m))L.push([dist(m,p)-Math.max(0,dist(m,n.hjem)-Y.hjemme)*2-(G.foes.some(e=>e.hp>0&&dist(e,m)<8)?9:0),m])}n.maal=(L.sort((a,b)=>b[0]-a[0])[0]||[0,n.hjem])[1];n.sti=null;if(!n.v)n.a=Math.atan2(n.maal.y-n.y,n.maal.x-n.x)}
    hundGaa(n,n.maal,n.flT>0?Y.fart:Y.traet,d)},
  A(){const D=this;G.mikkel=1;const n=hpVed('mikkel',HPT.boder,()=>{n.nr=n.nr===undefined?0:1;tale(n.n,'mikkel',D.ord[1+n.nr],1)},'Holder øje for dig');hpFoerste(()=>toast('De har guld i støvlerne','Fjenderne i Vindeby taber mere guld','#ffd75e'),1)},
  B(ny){if(ny)hpVred(this,'archer','Mikkel, der brød ud',{foelge:4,fk:'byboer',look:'falk',ord:['mikkel',this.ord[3]],ud:['mikkel',this.ord[4]]})},
  ord:['En hånd i din lomme, og så er pungen væk. Ejeren af hånden løber allerede ned ad gaden.','Rystede du dem? Det klirrer, ikke? Jeg sagde det jo.','Jeg stjæler ikke fra dig mere. Du løber for hurtigt.','Jeg talte mursten i tre uger! Nu kender jeg dem alle sammen. Der er en til dig!','Okay, okay. Du fangede mig. Igen.']};

/* ---------- Krystaltinderne: Iselin, som skriver navnene i bjerget ---------- */
VALG.iselin={a:'',f:0,n:'Navnene i bjerget',ppl:'iselin',kald:'Stå stille. Jeg hugger alle dem ind, du har mødt på vejen. Skal jeg skrive det, som det var? Eller kun det gode?',
  o:[{n:'Skriv det hele',s:'Også det, du fortryder',m:1,ord:'Godt. Bjerget glemmer ikke, og det lyver ikke. Dem, du hjalp, kan finde dig nu.',nu:'Du lod Iselin skrive det hele i bjerget.',siden:'Dem, du hjalp på vejen, læste dit navn i bjerget. De kom til Den syngende grotte og kæmpede ved din side.'},
    {n:'Skriv kun det gode',s:'3 egenskabspoint',giv(){H.ap+=3;toast('+3 egenskabspoint','','#ffd75e')},m:-1,ord:'Som du vil. Det bliver smukt. Men grotten synger efter det, der står, og nu synger den falsk.',nu:'Du fik Iselin til kun at skrive det gode.',siden:'Stenklangen hørte den falske tone. Han havde mere liv, da du nåede ned til ham, og han gav mere fra sig.'}]};
/* dem, man var god ved, og som selv kan gå. Er der ingen, kommer Iselin alene med mejslen */
const iselinVenner=()=>{const L=Object.entries(H.valg||{}).filter(([k,v])=>v[0]===1&&VALG[k]&&VALG[k].ppl&&PPL[VALG[k].ppl]&&VALG[k].o[0].m>0).map(([k])=>VALG[k].ppl).filter(k=>k!=='traelle');return[...L.filter(k=>k!=='iselin').slice(-HPT.venner+1),'iselin']};
HPERS.tinder={id:'iselin',andetSted:['grotte',1],egenB:1,
  altid(){const D=this,n=hpVed('iselin',HPT.boder,()=>{n.nr=n.nr===undefined?0:1;tale(n.n,'iselin',D.ord[harValgt('iselin',1)?n.nr:2],1)},'Hugger navne');if(n){G.props.push({m:'obelisk',x:n.x,y:n.y-1.7,r:0,s:1.1});const k=((n.y-1.7)|0)*N+(n.x|0);if(G.g[k]===1)G.g[k]=2}},
  A(){this.altid()},B(){this.altid()},
  ting(q){G.props.push({m:'obelisk',x:q.x,y:q.y-1.8,r:0,s:1.2});const k=((q.y-1.8)|0)*N+(q.x|0);if(G.g[k]===1)G.g[k]=2},
  grotte(){const D=this;if(harValgt('iselin',1))later(1.2,()=>{for(const k of iselinVenner()){const P=PPL[k];vVen(k,P.look,P.tint,.8,{T:somPerson(k,FOES.skel)})}G.valgNavne=1;if(vNy('iselin')){vSket('iselin');tale(PPL.iselin.n,'iselin',D.ord[3])}},1);
    if(harValgt('iselin',2)&&G.boss&&vNy('iselin')){G.boss.hp=G.boss.max*=VREG.vred;G.boss.gammel={sag:'iselin',ekstra:1,ord:['iselin',D.ord[4]]}}},
  ord:['Jeg er nået til dit navn. Det er langt. Ikke navnet. Alt det, der står under det.','Bjerget rystede i nat. Jeg tror, at det læste.','Det er smukt, ikke? Ingen har grædt foran det endnu. Det plejer de.','Vi læste dit navn i bjerget. Så gik vi herned alle sammen.','Kan du høre det? Den tone passer ikke. Det er den, du bad mig skrive.']};

/* ---------- Den druknede kyst: Ebbe og det falske blus ---------- */
VALG.ebbe={a:'',f:0,n:'Det falske blus',ppl:'ebbe',kald:'Rolig nu. Det er bare en lygte. Skibene ser den, de sejler herind, og så ligger der varer på stranden. Der er et på vej lige nu.',
  o:[{n:'Flyt lygten',s:'Så går skibet fri',m:1,ord:'Der sejlede hun. Fuldt lastet. Nå. Så må jeg lære at vinke rigtigt.',nu:'Du flyttede det falske blus, og skibet gik fri.',siden:'Skibene på Den druknede kyst kaster en kiste i land til dig. Ebbe passer på den, til du kommer.'},
    {n:'Del lasten med ham',s:'Guld og en sjælden ting',giv(){H.gold+=opgGuld(130);valgTing(()=>makeItem(H.lvl+1,{q:3}));shake=12},m:-1,ord:'Hør, nu rammer hun. Vi venter bare, til de holder op med at råbe.',nu:'Du lod skibet gå på grund og delte lasten.',siden:'Skibet havde en kaptajn. Han gik i land.'}]};
HPERS.kyst={id:'ebbe',ting(q){hpLygte(q)},
  A(){const D=this,n=hpVed('ebbe',HPT.boder,()=>{n.nr=n.nr===undefined?(n.kiste?0:1):2;tale(n.n,'ebbe',D.ord[n.nr],1)},'Passer på din kiste');if(!n)return;hpLygte(n);
    if(H.kills-(huskH().ebbe??-99)>=HPT.flaske){const L=[[2,.5],[-2,.5],[1.6,-1.4],[-1.6,-1.4],[0,2]].map(([x,y])=>({x:n.x+x,y:n.y+y})).find(q=>naa(q.x,q.y)&&fri4(q.x,q.y,.4));if(L){n.kiste=1;const k={...L,open:0,r:Math.PI/4,ebbe:1};G.chests.push(k);G.lights.push({...L,r:4,i:1,c:'warm'});hpMaerke(k,'Ebbes kiste')}}hpFoerste(()=>{},.5)},
  tik(){const k=G.chests.find(c=>c.ebbe);if(k&&k.open&&!k.talt){k.talt=1;huskH().ebbe=H.kills;G.markers=G.markers.filter(m=>m.navn!=='Ebbes kiste');persist()}},
  B(ny){if(ny)hpVred(this,'druknet','Kaptajnen på det sidste skib',{foelge:4,fk:'druknet',fn:'En af besætningen',ord:['',this.ord[3]],ud:['',this.ord[4]]})},
  ord:['De smed en kiste i land til dig. Jeg har ikke åbnet den. Se på mig. Jeg er en ny mand.','Der er ingen skibe i dag. De kommer, når du har gjort vandet lidt mere sikkert.','Nu vinker de til mig, når de sejler forbi. Jeg vidste ikke, at man kunne savne det.','Han har vand i støvlerne og en lygte i hånden. Den er magen til den, der stod på stranden.','Han sætter lygten fra sig. Ude på vandet er der et skib, der vender om.']};
const hpLygte=q=>{G.props.push({m:'lygtepael',x:q.x-1.4,y:q.y-1.3,r:0,s:1.1});const k=((q.y-1.3)|0)*N+(q.x-1.4|0);if(G.g[k]===1)G.g[k]=2;G.lamps.push({x:q.x-1.4,y:q.y-1.3,s:.8,h:1.9,lr:8,li:1.3})};

/* ---------- Folkene ---------- */
Object.assign(PPL,{ebbe:{n:'Ebbe',look:'falk',tint:[.4,.42,.4,.75]},marie:{n:'Marie',look:'witch',tint:[.34,.44,.48,.75]},soeren:{n:'Søren',look:'cult',tint:[.36,.4,.44,.75]}});
Object.assign(PPL,{mikkel:{n:'Mikkel',look:'falk',tint:[.3,.36,.46,.75]},iselin:{n:'Iselin',look:'witch',tint:[.52,.4,.62,.75]},
  agathe:{n:'Agathe',look:'witch',tint:[.42,.34,.44,.75]},ludvig:{n:'Ludvig',look:'knight',tint:[.3,.34,.46,.75]},folke:{n:'Folke',look:'cult',tint:[.44,.38,.52,.75]},asbjoerg:{n:'Asbjørg',look:'witch',tint:[.36,.44,.5,.75]}});
Object.assign(PPL,{klods:{n:'Klods',look:'golem'},zahra:{n:'Zahra',look:'witch',tint:[.62,.4,.16,.78]},arne:{n:'Arne',look:'cult',tint:[.5,.5,.54,.75]},
  tora:{n:'Tora',look:'witch',tint:[.46,.26,.16,.75]},jens:{n:'Jens',look:'knight',tint:[.4,.3,.24,.75]},idris:{n:'Idris',look:'cult',tint:[.6,.5,.3,.75]},leila:{n:'Leila',look:'witch',tint:[.3,.44,.56,.75]},turid:{n:'Turid',look:'witch',tint:[.44,.5,.6,.75]},viggo:{n:'Viggo',look:'knight',tint:[.36,.4,.48,.75]}});
Object.assign(PPL,{vagn:{n:'Vagn',look:'cult',tint:[.32,.42,.24,.75]},aslaug:{n:'Aslaug',look:'wraith',tint:[.5,.7,.9,.5]},mette:{n:'Mette',look:'witch',tint:[.36,.3,.22,.75]},
  frida:{n:'Frida',look:'witch',tint:[.36,.5,.3,.7]},rolf:{n:'Rolf',look:'knight',tint:[.4,.36,.24,.75]},soelva:{n:'Sølva',look:'witch',tint:[.34,.3,.4,.75]},villum:{n:'Villum',look:'cult',tint:[.4,.3,.22,.75]},kresten:{n:'Kresten',look:'knight',tint:[.3,.4,.34,.75]},abelone:{n:'Abelone',look:'witch',tint:[.44,.4,.5,.7]}});
if(typeof PERS!=='undefined')Object.assign(PERS,{iselin:'p_pige',frida:'p_pige',soelva:'p_vigga',zahra:'p_pige',leila:'p_pige',tora:'p_vigga'});
/* landets herre er faldet: hvem der går på vejen, og hvad fortælleren siger første gang */
Object.assign(HLAND,{lund:{boss:'rodkonge',hus:['hus_b','hus_a'],ord:'Sangskoven synger igen. Den er lidt ude af øvelse.',folk:['frida','rolf']},
  skov:{boss:'hald',hus:['hus_b'],ord:'Der står røg op mellem de døde træer. Det er ikke ild. Det er nogen, der laver mad.',folk:['soelva','villum']},
  mose:{boss:'krofatter',hus:['hus_a','hus_b'],ord:'Der hænger lygter i mosen i aften. Denne gang er det nogen, der vil have dig til at finde hjem.',folk:['kresten','abelone']},
  slagge:{boss:'demon',hus:['hus_b','hus_a'],ord:'Slaggen er holdt op med at løbe. Nogen har sat en stol ud foran den og ser på den, som var det havet.',folk:['tora','jens']},
  oerken:{boss:'solkonge',hus:['hus_a','hus_a'],ord:'Solen går ned på Det store sand. Det har den ikke gjort i tre hundrede år. Folk er kommet ud for at se på det.',folk:['idris','leila']},
  vidde:{boss:'lytter',hus:['hus_b','hus_b'],ord:'Det sner i Hvidvidden, og sneen larmer. Den har fået lov til det igen.',folk:['turid','viggo']},
  vindeby:{boss:'borgmester',byen:1,ord:'Der går en dør op i Vindeby. Så en til. Nogen spørger, om det er slut, og ingen skal stemme om svaret.',folk:['agathe','ludvig']},
  tinder:{boss:'stenklang',hus:['hus_b','hus_a'],ord:'Tinderne synger rent igen. Nogen er begyndt at nynne med.',folk:['folke','asbjoerg']},
  kyst:{boss:'ysra',plads:{hus:[2.5,16],luft:4.5},hus:['hus_b','hus_a'],ord:'Tidevandet trækker sig tilbage og lægger et par sko på stranden. Nogen er kommet for at hente dem.',folk:['marie','soeren']}});
Object.assign(VEJORD,{frida:['Hør! Nattergalen har fundet sin tone igen. Jeg vidste ikke, at jeg savnede den.','Jeg går bare en tur. Tænk, at man kan sige det her.'],rolf:['Jeg har sat dør i huset. Ikke for at lukke nogen ude. Bare for at kunne åbne den.','Rødderne rykker sig ikke mere, når jeg træder på dem.'],
  soelva:['Kongen i højen er holdt op med at tælle os. Så begyndte vi at blive flere.','Jeg har plantet et træ. Et levende. Sig det ikke til de andre træer.'],villum:['Jeg sov med vinduet åbent i nat. I Den døde skov! Min kone tror ikke på det.','Der er en sti her igen. Den kommer af, at nogen går på den.'],
  kresten:['Kroen er lukket for altid. Så nu drikker vi hjemme, og det er meget bedre.','Hvis en lygte vinker til dig, så er det bare mig.'],abelone:['Tågen letter om morgenen nu. Jeg har opdaget, at jeg har en nabo.','Pas på det tredje bræt. Alt andet kan du stole på.'],
  tora:['Min far smedede lænker. Jeg smeder hængsler. Det er næsten det samme, bare omvendt.','Jorden er stadig varm her. Man kan bage brød i den. Prøv det en dag.'],jens:['Jeg tæller ikke længere slagene fra smedjen. Jeg fløjter i stedet for. Falsk, siger Tora.','Kharn skrev vores navne på væggen. Vi har malet den hvid.'],
  idris:['Skyggen var ulovlig, da Solkongen levede. Nu går jeg på denne side af vejen hele dagen.','Der står vand i brønden igen. Det smager af sand. Det er det bedste, jeg har smagt.'],leila:['Jeg har set stjernerne for første gang. Hvorfor er der ingen, der har sagt, at de er så mange?','Gå bare. Vejen er sikker. Næsten sikker. Den er en vej.'],
  turid:['Vi må tale højt nu. Jeg har råbt hele formiddagen. Bare for at gøre det.','Han lyttede til os alle sammen. Nu må han nøjes med det, stjernerne siger.'],viggo:['Jeg har sat fakler ved vejen. Hvis du ser en, der er gået ud, så er det vinden. Ikke noget andet.','Jeg sang for min datter i aftes. Der kom ingen og tog sangen.'],
  agathe:['Jeg har hilst på hele gaden i dag. Vi har boet her i tyve år, og jeg kendte ikke farven på deres døre.','Mødet er hævet. For altid. Jeg har aldrig været så glad for en dagsorden.'],ludvig:['Jeg låste op i morges. Så låste jeg op igen, bare for at høre det.','Hvis du ser Borgmester Tavs, så sig ingenting. Det ville han hade.'],
  folke:['Jeg stemmer bjerget. Det tager nok hundrede år. Jeg har kun fri om søndagen.','Hør dér. Den tone var væk, da jeg var barn.'],asbjoerg:['Broerne holder. Jeg har hoppet på dem alle sammen. Sig det ikke til min mor.','Man kan råbe herfra og høre sig selv i morgen. Jeg har råbt godmorgen.'],
  marie:['Min mand gik i vandet, da hun sang. I går kom hans hue i land. Jeg har vasket den.','Havet siger bare hav nu. Jeg kan sove med vinduet åbent.'],soeren:['Jeg har bygget en båd. Den er lille. Jeg skal ikke så langt.','Der var krabber til middag. Så er vi lige, krabberne og jeg.']});
/* det, landets egne folk siger om helten */
HUSKORD.push(['rodkonge',()=>herreFaldet('rodkonge'),{dagny:'Rodkongen er væk, og fuglene er kommet hjem. De spurgte efter dig. På deres måde.',malthe:'Bierne summer dit navn nu. Det lyder som alt det andet, de summer. Men jeg kan høre det.'}],
  ['vagnfri',()=>harValgt('vagn',1),{dagny:'Vagn siger, at du skar ham ned. Han siger det til alle. Også til træerne.'}],['vagnhaengt',()=>harValgt('vagn',2),{malthe:'Nogen lod Vagn hænge i sin egen snare. Jeg spørger ikke, hvem det var.'}],
  ['hald',()=>herreFaldet('hald'),{henrik:'Kong Hald er faldet? Så har jeg stået vagt mod ingenting siden i tirsdags.',rikke:'Træerne hvisker mindre, efter at kongen faldt. Nu kan jeg høre, hvad de siger. Det er mest om vejret.'}],
  ['aslaug',()=>harValgt('aslaug',1),{anton:'Der står et navn på stenen ved vejen nu. Aslaug. Hun passede børn i min gade. Jeg havde glemt det.'}],['aslaugring',()=>harValgt('aslaug',2),{rikke:'Der græder nogen ved stenen om natten. Hun siger, at hun mangler en ring.'}],
  ['krofatter',()=>herreFaldet('krofatter'),{ditlev:'Krofatter er død, og jeg skyldte ham for tolv krus. Jeg giver dig ét af dem.',bente:'Siden kroen lukkede, bliver mine lygter hængende. Der er ingen, der flytter dem længere.'}],
  ['mettefri',()=>harValgt('mette',1),{ditlev:'Mette solgte mig en flaske i dag. Hun sagde, at du trak hende op. Og at du er stærk, men langsom.'}],['mettevaek',()=>harValgt('mette',2),{bente:'Mettes hat flød forbi i går. Kun hatten. Har du set hende?'}],
  ['kharnfri',()=>herreFaldet('demon'),{kasper:'Kharn er død, og jeg vågner stadig, før klokken ringer. Der er ikke nogen klokke. Jeg bliver liggende alligevel.',regitse:'De siger, at du slukkede Kharn. Så skylder jeg dig en god nats søvn. Jeg har allerede brugt den.'}],
  ['klodsfri',()=>harValgt('klods',1),{bo:'Går der en golem bag dig? Nå. Så længe den går bag dig og ikke bag mig.'}],['klodstom',()=>harValgt('klods',2),{gorm:'Den golem ved vejen har stået der altid. Nu er der hul i brystet på den. Hvem gør sådan noget?'}],
  ['solkonge',()=>herreFaldet('solkonge'),{selim:'Solen gik ned i aftes. Jeg troede, at den var død. Så kom den op igen. Du må gerne sige det på forhånd næste gang.',omar:'Kongen er væk, og sandet er bare sand. Jeg har gået på det med bare fødder.'}],
  ['zahrafri',()=>harValgt('zahra',1),{nadia:'Zahras folk hilste på mig ved brønden. De tog ikke engang min spand. Hvad har du gjort ved dem?'}],['zahratom',()=>harValgt('zahra',2),{selim:'Røverne tigger nu. Det var nemmere at være bange for dem.'}],
  ['lytter',()=>herreFaldet('lytter'),{torgny:'Lytteren er væk. Jeg sagde min kones navn højt i morges. Ingen svarede. Det var dejligt.'}],
  ['arnefri',()=>harValgt('arne',1),{gunhild:'Jeg sad ved Arnes bål i aftes. Han fortalte om dig. Du bliver højere, hver gang han fortæller det.'}],['arnetom',()=>harValgt('arne',2),{gunhild:'Gamle Arne sad ved vejen uden pels. Hans hunde lå oven på ham. Jeg håber, at det var for at varme ham.'}],
  ['borgmester',()=>herreFaldet('borgmester'),{elna:'Borgmesteren er væk, og folk kommer ned og køber brød igen. De siger endda, hvad de hedder.',valdemar:'Jeg råbte, at klokken var ni, og at alt var vel. For første gang var det sandt.'}],
  ['mikkelfri',()=>harValgt('mikkel',1),{elna:'Mikkel betalte for sit brød i dag. Med penge! Jeg bed i mønten for en sikkerheds skyld.'}],['mikkelfanget',()=>harValgt('mikkel',2),{valdemar:'Tak for tyven. Jeg har låst ham inde. Jeg er lidt i tvivl om, hvad jeg så skal.'}],
  ['stenklang',()=>herreFaldet('stenklang'),{eira:'Hører du den tone? Det er stilheden efter Stenklangen. Den er ren.',sindre:'Bjerget skubber ikke længere til mig, når jeg går over broen. Så det må være faldet, det derinde.'}],
  ['iselinalt',()=>harValgt('iselin',1),{eira:'Jeg læste dit navn i bjerget. Jeg læste også det nedenunder. Tak, fordi du lod det stå.'}],['iselingodt',()=>harValgt('iselin',2),{sindre:'Der står kun pæne ting om dig i bjerget. Så ved jeg godt, at der mangler noget.'}],
  ['ysrafri',()=>herreFaldet('ysra'),{villads:'Der er stille på havet efter dronningen. Jeg fangede en fisk i dag. Bare en fisk.',johanne:'Fyret lyser for skibe igen og ikke for hende. Far ville have kunnet lide dig.'}],
  ['ebbefri',()=>harValgt('ebbe',1),{asmus:'Ebbe er blevet ærlig. Det er forfærdeligt for forretningen. Altså for hans. Jeg har jo ingen.'}],['ebbedelt',()=>harValgt('ebbe',2),{johanne:'Der gik et skib på grund i nat. Fyret var tændt. De må have set et andet lys.'}]);

/* ---------- Alt sammen ---------- */
HOOK.push((t,d)=>{if(!H||H.laan||!G)return;if(t==='enter'&&G.area==='grotte'&&G.f===1)return HPERS.tinder.grotte();const D=HPERS[G.area];if(!D||!G.land)return;
  if(t==='build'){G.aslaug=0;G.arne=null;if(rolig()||H.lvl<HPT.lv)return;const u=hpFoelge();if(!u)return void(D.ny?D.ny():hpStil(D));const f=u[1]===1?'A':'B';if(D[f])D[f](u[2])}
  else if(t==='valg'&&d===D.id)G.markers=(G.markers||[]).filter(m=>m.navn!==(D.navn||(PPL[VALG[D.id].ppl]||{}).n));
  else if(t==='kill'&&G.area==='vindeby'&&d&&!d.friend&&harValgt('mikkel',1)&&R()<HPT.tyv.guld)drop(d,{gold:Math.round(rnd(3,7)*(1+(d.lv||G.lv)*.5))});
  else if(t==='tick'&&G.mode==='play'&&G.p&&!(H.valg||{})[D.id]){if(D.foer)D.foer(d)}
  else if(t==='tick'&&G.mode==='play'&&G.p&&(H.valg||{})[D.id]){if(D.tik)D.tik(d);
    if(every('hpGaa',.5))for(const n of G.npcs)if(n.hp_&&!n.hilst&&dist(n,G.p)<HPT.hilser&&!vaagne(G.p,9).length&&!tales.length){n.hilst=1;n.enc()}}});
/* fortælleren siger det, der hører til et dyr, en golem eller en tavs røver */
const HPTAVS={arne:[3,4],zahra:[2],mikkel:[0],ebbe:[3,4]},hpTaler=(D,s)=>!VALG[D.id].ppl||(HPTAVS[D.id]||[]).includes(D.ord.indexOf(s))?'':VALG[D.id].ppl;
const hpLinjer=()=>[...Object.values(HPERS).flatMap(D=>(D.ord||[]).map(s=>[hpTaler(D,s),s]))];
