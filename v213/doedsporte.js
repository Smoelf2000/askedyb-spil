/* DREADKNELL: dødsporte. I hvert af de ti lande står der én port til en herre, der er for hård til den almindelige vej. Den er altid frivillig, og ingen opgave kræver den.
   Porten siger, hvilket niveau den kræver. Den er ikke låst: er man for svag, siger den det første gang, og så kan man gå ind alligevel.
   Hver sejr løfter porten et trin: niveauet går op, herren får nye angreb, og stedet får regler. Sådan er der altid én, der er hårdere end sidst.
   De tre første sejre i en port giver hver et dødsmærke, som gør helten stærkere for altid. Første sejr giver også en legendarisk ting.
   Alle tal står i DOEDSP. H.porte[land]={n: sejre, lv: det næste trins niveau, s: hvor den står}. En ny herre skrives i PORTE med navn, sted og angreb fra TRAEK i bosser.js. */
const DOEDSP={liv:1.9,skade:1.4,trin:{liv:.12,skade:.06},op:2,maerker:3,giver:{ed:1,hpp:1},rum:3,luft:9,c:[1,.12,.08],tx:'#ff7a6a',
  regler:['mange','ild','valgt','frost','kaemper','lyn'],regel:[1,3],sidst:{ned:.22,cd:.58,fra:2},cd:.94,bund:.7};
LOOT.doedsport=[{q:[.45,4,3],item:{luck:2},lv:2},{q:[.5,3,2],item:{luck:2},lv:1},{gem:3},{p:.6,rune:1},{n:5,gold:[8,16,1.2]}];
const PORTE={
  mark:{lv:9,k:'d_ulrik',sted:'Den første krypt',theme:'kloster',mix:['skel','skel','archer','vaern']},
  lund:{lv:11,k:'d_fader',sted:'Rodens underside',theme:'rod',mix:['loevkryb','loevkryb','skovaand','rodskytte']},
  mose:{lv:16,k:'d_kok',sted:'Køkkenet under kroen',theme:'kro',mix:['mosefolk','mosefolk','mosekrabbe','lygtemand']},
  skov:{lv:17,k:'d_haengt',sted:'Galgehulen',theme:'hoj',mix:['skel','jager','archer','wraith']},
  oerken:{lv:20,k:'d_sol',sted:'Den sorte sols kammer',theme:'soltempel',mix:['mumie','mumie','skarab','solpraest']},
  slagge:{lv:21,k:'d_hammer',sted:'Den nederste esse',theme:'glod',mix:['imp','imp','cult','golem']},
  kyst:{lv:26,k:'d_soester',sted:'Under tidevandet',theme:'hav',mix:['druknet','druknet','krabbe','sirene']},
  vindeby:{lv:27,k:'d_vagt',sted:'Den tolvte time',theme:'raadhus',mix:['byboer','byboer','byvagt','byskygge']},
  vidde:{lv:30,k:'d_is',sted:'Isens hjerte',theme:'ishule',mix:['rimulv','rimulv','praest','isgolem']},
  tinder:{lv:30,k:'d_tone',sted:'Den knuste tone',theme:'grotte',mix:['krystalkryb','krystalkryb','toneprast','klippeulv']}};

/* ---------- Herrerne ---------- */
/* slut er de angreb, der først kommer med på de højere trin */
const DSLUT={},nyDoed=(k,o)=>{DSLUT[k]=o.slut;nyHerre(k,{...o,tal:{look:FOES[o.over].look||o.over,farve:undefined,lille:undefined,ansigt:undefined,xp:420,...o.tal}})};
nyDoed('d_ulrik',{over:'boss',tal:{n:'Abbed Ulrik den Glemte',ny:undefined,fig:'boss',tint:[.5,.06,.05,.3],hp:2700,dmg:22,fc:[1,.25,.15],lc:0xff3a20,hex:'#ff8a70'},roest:'sten',start:'Morvar fik klokken efter mig. Jeg fik aldrig lov at dø.',
  faser:[{ned:1,t:['fej','klokke','vifte','leslag'],cd:1},{ned:.5,t:['klokke2','grave','fej','klokker','vifte'],cd:.8,sig:'Ring igen. Ring, til de kommer op.'}],slut:['klokke3','straaler','klokker','fej'],
  bog:['Klostrets første abbed. Hans navn blev hugget ud af alle bøger.','Når klokken slår, er midten farlig først og kanten bagefter.']});
nyDoed('d_fader',{over:'rodkonge',tal:{n:'Rodfader',fig:'rodkonge',kalder:'loevkryb',hp:2500,dmg:21,fc:[.85,1,.2],lc:0xc8ff50,hex:'#e0ff8a'},roest:'sten',start:'Alt, hvad du går på, er mig.',
  faser:[{ned:1,t:['hug','revner','grave'],cd:1},{ned:.5,t:['tramp','revner','spyt','hug','grave'],cd:.8,sig:'Jeg har drukket kongers blod. Dit er tyndt.'}],slut:['storm','revner','tramp','ildregn'],
  bog:['Rodkongen var kun et skud på ham.','Bliv ikke stående, hvor jorden slår revner.']});
nyDoed('d_kok',{over:'krofatter',tal:{n:'Kokken Slam',fig:'krofatter',kalder:'mosefolk',hp:2700,dmg:23,fc:[1,.5,.15],lc:0xff8a30,hex:'#ffb870'},roest:'boble',start:'Gryden mangler noget. Den mangler altid noget.',
  faser:[{ned:1,t:['hug','spyt','tramp'],cd:1},{ned:.5,t:['storm','spyt','ildregn','hug'],cd:.8,sig:'Rør rundt! Rør rundt!'}],slut:['hvirvl','storm2','ildregn'],
  bog:['Han lavede mad til kroen. Så slap maden op, men ikke gæsterne.','Han kan ikke dreje, når han løber. Træd til siden.']});
nyDoed('d_haengt',{over:'skygge',tal:{n:'Den Hængte',tint:[.45,.05,.05,.6],hp:2500,dmg:21,fc:[1,.2,.2],lc:0xff3030,hex:'#ff8a8a'},roest:'sten',start:'De tog ned rebet. De tog ikke mig ned.',
  faser:[{ned:1,t:['snit','knive','spring'],cd:.95},{ned:.5,t:['spring','snit','spejle','knive','leslag'],cd:.75,sig:'Du er ikke den første, der kom for sent.'}],slut:['spejle','spring','straaler','snit'],
  bog:['Dømt for noget, en anden gjorde. Den anden er død nu.','Han lander, hvor du står. Rul, når ringen kommer.']});
nyDoed('d_sol',{over:'solkonge',tal:{n:'Den Sorte Sol',fig:'solkonge',kalder:'mumie',hp:2900,dmg:23,fc:[.75,.2,1],lc:0xb040ff,hex:'#d8a0ff'},roest:'sten',start:'Amrek tog lyset med sig. Jeg er resten.',
  faser:[{ned:1,t:['hug','vifte','straaler'],cd:1},{ned:.5,t:['straaler2','grave','tramp','vifte'],cd:.8,sig:'Se ikke op. Der er ikke noget deroppe mere.'}],slut:['straaler2','kugler','klokke3'],
  bog:['Solens bagside har også en konge.','Strålerne drejer. Gå med dem rundt.']});
nyDoed('d_hammer',{over:'demon',tal:{n:'Hammerfader Dorn',fig:'demon',tint:[.1,.12,.2,.35],hp:2900,dmg:25,fc:[.4,.7,1],lc:0x60a8ff,hex:'#a8d0ff'},roest:'sten',start:'Kharn var min lærling. Han var den blide.',
  faser:[{ned:1,t:['hug','tramp','storm'],cd:1},{ned:.5,t:['revner','hug','hvirvl','storm','tramp'],cd:.8,sig:'Koldt jern knækker. Lad os se, hvad du er.'}],slut:['storm2','revner','hvirvl','tramp'],
  bog:['Den første smed under klostret. Hans ild gik ud, og han smedede videre.','Lok ham ind i en mur, når han løber. Så er han åben.']});
nyDoed('d_soester',{over:'ysra',tal:{n:'Den Druknede Søster',fig:'ysra',ny:undefined,tint:[.4,.05,.15,.35],kalder:'druknet',hp:3300,dmg:25,fc:[1,.25,.45],lc:0xff4a78,hex:'#ffa0b8'},roest:'boble',start:'Min søster fik kronen. Jeg fik havet på hovedet.',
  faser:[{ned:1,t:['leslag','kugler','spyt'],cd:1},{ned:.5,t:['spring','kugler','leslag','straaler','grave'],cd:.8,sig:'Træk vejret. Bare én gang. Så er det overstået.'}],slut:['stilhed','spring','klokke3','kugler'],
  bog:['Ysra havde en søster. Det står der ingen steder.','Kuglerne følger dig, men de er langsomme. Løb i en bue.']});
nyDoed('d_vagt',{over:'borgmester',tal:{n:'Natvægter Tolv',fig:'borgmester',kalder:'byvagt',hp:3000,dmg:25,fc:[1,.75,.3],lc:0xffb040,hex:'#ffd8a0'},roest:'sten',start:'Klokken er tolv. Den har været tolv længe.',
  faser:[{ned:1,t:['fej','klokke','vifte'],cd:1},{ned:.5,t:['klokke2','storm','fej','klokker'],cd:.8,sig:'Alle skal være inde nu. Alle.'}],slut:['klokke3','klokker','storm2'],
  bog:['Han gik runden hver nat. Så blev det ikke morgen.','Tæl slagene. Der er altid en pause efter det sidste.']});
nyDoed('d_is',{over:'lytter',tal:{n:'Isjomfruen',fig:'lytter',ny:undefined,tint:[.5,.8,1,.4],hp:3500,dmg:25,fc:[.7,.95,1],lc:0xb0e8ff,hex:'#e0f6ff'},roest:'sten',start:'Stå stille. Så gør det ikke ondt.',
  faser:[{ned:1,t:['straaler','kugler','spring'],cd:1},{ned:.5,t:['straaler2','spring','klokke','spejle'],cd:.8,sig:'Du er varm endnu. Det går over.'}],slut:['stilhed','straaler2','spejle','klokke3'],
  bog:['Hun frøs ihjel, mens hun ventede på nogen. Hun venter endnu.','Når alt bliver mørkt, så find en af de lyse pletter.']});
nyDoed('d_tone',{over:'stenklang',tal:{n:'Den Knuste Tone',fig:'stenklang',kalder:'krystalkryb',hp:3300,dmg:26,fc:[1,.35,.9],lc:0xff50e0,hex:'#ffb0f0'},roest:'sten',start:'Bjerget sang engang. Jeg er der, hvor det holdt op.',
  faser:[{ned:1,t:['hug','klokke','tramp'],cd:1},{ned:.5,t:['revner','klokke2','storm','tramp'],cd:.8,sig:'En tone til. Den, der flækker alt.'}],slut:['klokke3','straaler2','revner','storm2'],
  bog:['Et stykke af bjerget, som slog sig løs, da sangen stoppede.','Bølgerne kommer indefra og ud. Gå ind, når den første er slået.']});
Object.assign(BOSSORD,{d_ulrik:['Ulrik? Det navn har jeg kun set som et hul i en bog.'],d_fader:['Skoven sover tungt i dag. Var det dig?'],d_kok:['Jeg har spist på den kro. Sig ikke mere.'],d_haengt:['Rebet hænger stille nu. Tak.'],
  d_sol:['Der var en skygge på solen i går. Den er væk.'],d_hammer:['Dorn lærte min farfars farfar at slå. Og du slog ham.'],d_soester:['Så Ysra havde en søster. Stakkels begge to.'],d_vagt:['Klokken slog ét i nat. For første gang i mange år.'],
  d_is:['Det er mildere i dag. Mærker I det?'],d_tone:['Bjerget nynnede i morges. Jeg svarede.']});

/* ---------- Porten ---------- */
let portNu=null;
AREAS.doedsport={n:'Dødsporten',theme:'dyb',kort:1,hidden:1,hjem:'mark',d:'',floors:[{n:'Dødsporten',lv:1,rooms:DOEDSP.rum,mix:['skel','imp']}]};
const portGemt=a=>(H.porte||{})[a]||{n:0,lv:0},portLv=a=>Math.max(PORTE[a].lv,portGemt(a).lv),portKrav=a=>Math.min(MEST.top,portLv(a)),portKamp=a=>Math.max(portLv(a),H.lvl),portTrin=a=>portGemt(a).n+1;
const doedsMaerker=()=>Object.keys(PORTE).reduce((n,a)=>n+Math.min(DOEDSP.maerker,portGemt(a).n),0),doedsMaks=Object.keys(PORTE).length*DOEDSP.maerker;
const portRegler=a=>{const t=portTrin(a)-1,L=DOEDSP.regler,o=Object.keys(PORTE).indexOf(a);return DOEDSP.regel.filter(n=>t>=n).map((_,i)=>L[(o+t+i*2)%L.length])};
function portHerre(a){const k=PORTE[a].k,t=portTrin(a)-1,B=BOSS[k],F=B.grund||(B.grund=B.faser),S_=DOEDSP.sidst,cd=Math.max(DOEDSP.bund,DOEDSP.cd**t);
  B.faser=[...F,...(t>=S_.fra?[{ned:S_.ned,t:DSLUT[k],cd:S_.cd}]:[])].map(f=>({...f,cd:f.cd*cd}));return k}
const floorDp=floorOf;floorOf=(a,f)=>{if(a!=='doedsport')return floorDp(a,f);const q=portNu||{a:'mark',lv:portKamp('mark')},D=PORTE[q.a];return{n:D.sted,lv:q.lv,rooms:DOEDSP.rum,mix:D.mix,boss:D.k}};
const modsDp=window.floorMods;window.floorMods=(a,f)=>{const o=modsDp(a,f);if(a==='doedsport'&&portNu){const L=portNu.regler;o.rules=L;o.mor=L.includes('valgt')?.4:.05;o.mob=L.includes('mange')?2:0}return o};
function aabnPort(a){portHerre(a);portNu={a,lv:portKamp(a),trin:portTrin(a),regler:portRegler(a)};Object.assign(AREAS.doedsport,{hjem:a,theme:PORTE[a].theme,n:PORTE[a].sted,boss:PORTE[a].k})}
const gaaDp=gaa;gaa=function(q){if(q.til!=='doedsport')return gaaDp(q);const a=G.area,n=portKrav(a);
  if(H.lvl<n&&!q.advaret){q.advaret=1;q.klar=0;toast('Porten kræver niveau '+n,'Gå ind igen, hvis du tør alligevel',DOEDSP.tx);SFX.roar();return}
  if(!H.laan&&!portFundet(a))(H.porte=H.porte||{})[a]={n:0,lv:0,s:[q.x,q.y]};aabnPort(a);gaaDp(q)};
/* porten står samme sted hver gang, så man kan huske den og komme tilbage: lodtrækningen er fast, kun det, der hører til landet selv, ser den efter, og når porten er fundet, husker helten stedet (s) */
function portPlads(a){const r=rng(seedOf('doedsport'+a)),V=G.vejAf,S_=window.VIDDER_?(VIDDER_()[a]||{steder:[]}).steder:[],fast=[...G.gates,G.way,...S_],h=portGemt(a).s;if(h&&naa(...h))return{x:h[0],y:h[1]};
  const D=(LAND[a]||{}).doed;if(D&&G.naas)for(let m=0;m<=10;m++)for(let j=-m;j<=m;j++)for(let i=-m;i<=m;i++){if(Math.max(Math.abs(i),Math.abs(j))!==m)continue;const x=D[0]+i,y=D[1]+j;let fri=naa(x+.5,y+.5)&&!iVand(x,y);for(let v=-2;v<=2&&fri;v++)for(let u=-2;u<=2;u++)if(G.g[(y+v)*N+x+u]!==1){fri=false;break}if(fri)return{x:x+.5,y:y+.5}}   // et land med sin egen form siger selv hvor
 
  for(let l=DOEDSP.luft,n=0;n<2400;n++){if(n%600===599)l*=.75;const x=5+Math.floor(r()*(N-11)),y=5+Math.floor(r()*(N-11)),s={x:x+.5,y:y+.5};if(!naa(s.x,s.y)||V&&V[y*N+x]<VERDEN.fri.vej||iVand(s.x,s.y))continue;let fri=1;for(let v=-2;v<=2&&fri;v++)for(let u=-2;u<=2;u++)if(G.g[(y+v)*N+x+u]!==1){fri=0;break}
    if(fri&&!fast.some(q=>dist(q,s)<l*(q.ud?2:1))&&!lfFaste().some(q=>dist(q,s)<6))return s}return null}
const portFundet=a=>!!(H.porte||{})[a];
/* ligger først i rækken, så alt det, der skiftes ud hver gang (revner, huler, folk), finder plads uden om porten */
HOOK.unshift((t,d)=>{if(!H||!G)return;
  if(t==='build'&&G.land&&PORTE[G.area]&&!rolig()){const a=G.area,c=portPlads(a),n=portTrin(a);if(!c)return;const D=PORTE[a];
    G.gates.push({x:c.x,y:c.y,til:'doedsport',op:1,n:'Dødsport: '+D.sted,krav:portKrav(a),trin:n,lv:portKamp(a),c:DOEDSP.c});G.hs.push(c);
    for(const[u,v]of[[1.5,-.9],[-.9,1.5]])G.props.push({m:'candles',x:c.x+u,y:c.y+v,r:u});G.props.push({m:'bones',x:c.x+1.5,y:c.y+.5,r:1,s:.9},{m:'bones',x:c.x-.2,y:c.y+1.7,r:3,s:.8});   // selve porten: nedting.js og nedgange.js
    G.pots=G.pots.filter(o=>dist(o,c)>2);G.foes=G.foes.filter(e=>dist(e,c)>5||e.boss||e.bounty);
    if(senest[a]==='doedsport'&&portNu){const s=taet({x:c.x,y:c.y+1.6},.8),p=G.p;p.x=G.start.x=s.x;p.y=G.start.y=s.y}return}
  if(t==='enter'&&G.area==='doedsport'&&portNu){const q=portNu;G.goal=[FOES[PORTE[q.a].k].n,'Fæld herren, eller gå op igen'];toast(PORTE[q.a].sted,'Trin '+q.trin+(q.regler.length?': '+q.regler.map(k=>RULES[k][0]).join(' og '):''),DOEDSP.tx);if(G.boss){const t=q.trin-1;G.boss.hp=G.boss.max*=DOEDSP.liv*(1+DOEDSP.trin.liv*t);G.boss.dmg*=DOEDSP.skade*(1+DOEDSP.trin.skade*t)}return}
  if(t==='tick'&&G.land&&G.p&&PORTE[G.area]&&!portFundet(G.area)&&!H.laan){const q=(G.gates||[]).find(q=>q.til==='doedsport');if(q&&dist(q,G.p)<7){(H.porte=H.porte||{})[G.area]={n:0,lv:0,s:[q.x,q.y]};toast('Du har fundet en dødsport','Den kræver niveau '+q.krav+'. Den er kun for den, der har lyst',DOEDSP.tx);persist()}return}
  if(t==='boss'&&G.area==='doedsport'&&portNu&&!portNu.slut)portVundet(d)});
function portVundet(e){const q=portNu,a=q.a,P=(H.porte=H.porte||{})[a]=portGemt(a),foer=doedsMaerker();q.slut=1;P.n++;P.lv=Math.max(q.lv,H.lvl)+DOEDSP.op;
  if(P.n===1)drop(e,{item:makeItem(G.lv+1,{q:4})});spill(e,'doedsport',G.lv);const m=doedsMaerker()-foer;calc();G.goal=[FOES[e.k].n,'Den er faldet. Gå gennem lyset'];
  toast(m?'Du har fået et dødsmærke':'Porten er åben til trin '+portTrin(a),m?`+${DOEDSP.giver.ed} % skade og +${DOEDSP.giver.hpp} % liv for altid. ${doedsMaerker()} af ${doedsMaks}`:'',DOEDSP.tx);tael('doedsport');persist()}
const gaveDp=window.giftStats;window.giftStats=()=>{const o=gaveDp(),n=H&&H.porte?doedsMaerker():0;if(n)o.push(Object.fromEntries(Object.entries(DOEDSP.giver).map(([k,v])=>[k,v*n])));return o};
BEDF.doedsmaerker=()=>doedsMaerker();
/* linjen om det næste mål: en port, man har set og nu er stærk nok til */
const budDp=maalBud;maalBud=function(){const L=budDp();if(H.porte)for(const a in PORTE)if(portFundet(a)&&portGemt(a).n<DOEDSP.maerker&&H.lvl>=portLv(a))L.push([a===G.area?.93:.62,`Du er stærk nok til dødsporten i ${AREAS[a].n}`,'port'+a]);return L.sort((a,b)=>b[0]-a[0])};
/* rejsekortets linje om et land, og siden med alle porte blandt opgaverne */
const portLinje=a=>PORTE[a]&&portFundet(a)?`<p class="sub">Dødsport, trin ${portTrin(a)}: kræver niveau ${portKrav(a)}</p>`:'';
const faneDp=window.questTab;window.questTab=()=>{const h=faneDp();if(!H.porte)return h;const L=Object.keys(PORTE).filter(portFundet);return h.replace('<h3>Hemmeligheder</h3>',`<h3>Dødsporte</h3><p class="hint">Dødsmærker: ${doedsMaerker()} af ${doedsMaks}</p><ul class="ql">${L.map(a=>`<li><b>${FOES[PORTE[a].k].n}</b><span>${AREAS[a].n}: trin ${portTrin(a)}, kræver niveau ${portKrav(a)}</span></li>`).join('')}</ul><h3>Hemmeligheder</h3>`)};
