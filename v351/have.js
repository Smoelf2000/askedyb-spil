/* DREADKNELL del 2, akt 5: Nattens have. Landet under havbunden, hvor planterne lyser og vågner af larm, og Bedet under det.
   Alt lægges ind af hvInd(), som del 2's grundlag (del2.js) kalder, når en testhelt til del 2 begynder, og tager ud igen bagefter. Uden for hvInd() står kun regler, der ser efter, om stedet er havens (hvHer), så resten af spillet ikke mærker filen.
   have_ting.js har figurerne, have_boss.js Natsværmeren og Den Ældste Kande, have_historie.js kapitlerne, opgaverne og slutningen. Prøves i tools/t-have.js.
   Larm: G.hvL er, hvor langt helten kan høres lige nu, i felter. Løb, slag, evner og rul larmer. Går man stille (pinden halvt ude) eller står man, er man næsten ikke til at høre.
   Klokkeblomsten (T.hv 'klokke') har et mål, e.vk, der stiger af larm og falder i stilhed. Er det fuldt, slår den tre slag og ét. Fældes den før det fjerde slag, når den ikke at kalde. */
const HVX={lyd:{loeb:5.6,gang:1.3,slag:7,evne:9,rul:6.5,fald:7},              // felter, og hvor hurtigt larmen lægger sig pr. sekund
  syn:{stille:.42,larm:.95},                                                    // hvor langt de sovende ser, i forhold til andre lande
  klokke:{op:.95,ned:.4,slag:[0,.42,.84,1.75],r:2.9,skade:1.05,kald:11,ro:3.2,igen:4.5},
  stoev:{r:1.75,l:3.4,v:.7,slow:.35},vand:{krukke:.6,r:3.3,v:1.15,l:5,skade:.8,slow:.4},
  c:[.1,.85,.8],c2:[.3,.35,1],lc:0x3ae0d0};
const hvHer=()=>typeof G!=='undefined'&&!!G&&!!G.p&&(G.area==='have'||G.area==='bedet'||G.area==='lygtekaelder');
const hvArt=e=>e&&e.T?e.T.hv:'';
const hvByg=f=>byg_(o=>f({...o,lysende:(m,dx,dy,s=1)=>{o.til(m,dx,dy,s,-1);o.lamp(o.x+dx+.5,o.y+dy+.5,{cold:1,skjult:1,lr:4.6,li:1.05})}}));

function hvInd(){
/* ---------- Fjender ---------- */
nySlags('hv_klokke','cult',{hv:'klokke',n:'Klokkeblomst',sc:.02,spd:0,r:.42,reach:0,range:0,keep:0,hp:46,dmg:13,xp:26,ro:30,cd:99,gore:['#3ae0d0','#1d5a6a']});
nySlags('hv_stoev','imp',{hv:'stoev',n:'Støvsværmer',sc:.02,fly:1,spd:2.5,r:.36,reach:3.4,wind:.55,cd:2.6,hp:22,dmg:7,xp:19,gore:['#a8e8ff','#5a7a9a']});
nySlags('hv_vand','brute',{hv:'vand',fig:'muddergolem',n:'Vandbærer',farve:[.22,.75,.85,.8],glod:[.2,.9,1],glodL:0x3ad8e8,spd:1.15,hp:122,dmg:21,xp:52,gore:['#3a8a90','#8ff0ff']});
nySlags('hv_kryb','imp',{fig:'loevkryb',ton:.3,glod:[.2,.9,1],n:'Dugkryb',farve:[.15,.55,.75,.85],hp:24,dmg:8,xp:16,gore:['#3ab0c0','#16404a']});
nySlags('hv_aand','wraith',{fig:'skovaand',glod:[.45,.5,1],n:'Drømmerest',farve:[.5,.6,1.7,.8],hp:30,xp:22,gore:['#a0b0ff','#3a4a8a']});
Object.assign(BOG,{hv_klokke:['let','Den sover, til nogen larmer. Så slår den tre slag og ét, og alt i nærheden rejser sig.','Gå stille forbi, eller fæld den før det fjerde slag. Så når den ikke at kalde.'],
  hv_stoev:['let','Små møl, der bærer søvnen rundt på vingerne.','Støvet gør alle tunge i kroppen, også dens egne. Lok de andre ind i skyen.'],
  hv_vand:['tung','Den vander haven med det sidste af havet. Den har glemt, at den må sætte krukken fra sig.','Slå krukken i stykker, og gå så væk. Alt omkring den begynder at gro.'],
  hv_kryb:['let','Den drikker dug og bider dem, der træder på bladene.','Kommer altid i flok og tåler næsten intet.'],
  hv_aand:['let','En drøm, som ingen vågnede fra.','Bliver usynlig og dukker op bag dig. Vent, og slå så.']});

/* ---------- Landet ---------- */
const mix=['hv_kryb','hv_klokke','hv_stoev','hv_kryb','hv_aand','hv_klokke','hv_vand'],fra=LAND.vragkyst?'vragkyst':'vidde';
THEMES.have={fog:[.012,.045,.075],warm:[.5,.62,.5],amb:[.155,.235,.3],floor:[.5,.72,.74],wall:[.55,.75,.85],figur:[.13,.17,.2,.3],fall:[.15,.75,.85],mote:[[.3,1,.85],[.5,.5,1]],taage:.75,vaad:.5,ro:1.05,bund:{k:'hav',y:-.12,strand:1},
  klit:{h:.65,ting:[[['hv_svamp','hv_vifte'],7,.9,1.7],[['hv_graes'],16,1,1.7],[['hv_trae'],2.6,.9,1.25],[['sten2','sten'],2,.9,1.6]]}};
AREAS.have={n:'Nattens have',theme:'have',land:1,hidden:1,akt:5,d:'Gå stille. De er lige faldet i søvn.',floors:[{n:'Nattens have',lv:33,til:35,rooms:1,mix}]};
Object.assign(STEDKORT,{have:'Gå stille. De er lige faldet i søvn.',bedet:'Nogen har redt op til flere, end der er kommet.',lygtekaelder:'Her gemmer den alt det lys, den har slugt.'});
AKTKORT[5]=['Det, der gror i stilhed','Klokken er væk, men den nåede at så noget. Gå ned, hvor havet løb hen.'];
const F=FORMT.have={start:fra,n:204,midt:[302,190],maal:.325,luft:37,fyld:1.8,udg:1,kam:{m:['hv_trae','sten2','hv_trae','hv_svamp'],s:[1.7,2.5],hver:3.3},
  land:[[[70,110],[96,66],[150,48],[204,62],[250,36],[312,24],[372,40],[416,68],[470,56],[524,84],[548,134],[530,180],[556,228],[540,284],[486,316],[428,304],[384,332],[318,348],[250,334],[204,304],[146,314],[90,284],[66,234],[88,186],[60,148]]],
  soer:[[300,196,9],[456,150,4.6],[166,224,4.4]],
  sten:[188,112],
  pletter:[[166,150,12,.9],[272,96,12,1],[392,104,12,1],[486,206,12,1],[410,254,12,1],[268,282,12,1],[122,250,11,1]],
  hoved:[[[104,96],[166,140],[262,104],[382,104],[470,176],[486,232],[420,262],[352,250],[372,216]]],
  veje:[[[352,250],[276,284],[190,272],[126,240],[140,180],[166,140]],[[262,104],[232,170],[226,232],[276,284]]],
  ud:[{til:fra,x:104,y:96,ind:[1,0]}],porte:[{a:'bedet',x:374,y:204},{a:'lygtekaelder',x:104,y:210}],
  plads:[[330,72],[506,262],[330,312],[214,196],[500,120]],doed:[214,78],
  steder:[[318,134],[498,92],[454,290],[96,152],[340,290],[196,250],[424,162]],klip:[13,2.2,3.8]};
LAND.have={fro:12011,start:fra,form:1,tael:2,sten:[0,0],pletter:[],veje:[],ud:[{til:fra,x:0,y:0}],porte:[{a:'bedet',x:0,y:0,c:[.2,.95,.8],stor:1},{a:'lygtekaelder',x:0,y:0,c:[.6,.5,1]}],plads:[],aaben:{r:44,sti:.97,flok:0,kister:3},bakke:{h:1.5,l:24}};
VIDT.have={hoved:[],tael:2,ild:'hv_lygte',kold:1,steder:[
  {k:'lejr',n:'Søvngængernes lejr',ord:'De slog telt. Så lagde de sig et andet sted',byg:hvByg(({til,baal,bunke,lysende})=>{til('telt',-3,-2,1.2,0,.8);til('telt',2,-3,1.2,0,2.4);baal();lysende('hv_smaa',-3,2,1.5);bunke(3.4,-.6,5,['saek','kasse'])})},
  {k:'navn',n:'Modertræet',ord:'De andre er groet fra det. Læg øret til stammen',byg:hvByg(({til,kreds,lysende})=>{til('hv_trae',0,-1,2.1,1,.4);kreds('hv_svamp',7,4,1.4,-1);lysende('hv_smaa',2,1,1.7);lysende('hv_smaa',-2,2,1.7)})},
  {k:'taarn',n:'Dykkerens tårn',ord:'Han byggede nedad. Det var den forkerte vej',byg:hvByg(({taarn,til})=>{taarn(2,6);til('hv_vifte',4,3,1.6,-1)})},
  {k:'fange',n:'Slyngbedet',ord:'Planterne holder fast i den, der sover uroligt',byg:hvByg(({kreds,lysende})=>{kreds(['hv_trae','sten2'],7,4,1);kreds('hv_smaa',6,2.8,1.3,-1);lysende('hv_svamp',2,-1);lysende('hv_svamp',-2,-1)})},
  {k:'hul',n:'Det dybe rodhul',ord:'Rødderne har drukket sig vej',byg:hvByg(({til,kreds})=>{til('rodbue',0,-3,1.9,-1);kreds('hv_svamp',6,3.4,1.3,-1);til('sten2',-4,-2,2);til('sten',4,-2,2)})},
  {k:'last',n:'Gartnerens vogn',ord:'Frø, spader og en liste med navne',byg:hvByg(({til,lysende,bunke})=>{til('vogn',-1,-1,1.15,1,.7);til('hv_kasse',3,-1,1);lysende('hv_smaa',1.6,.4,1.3);bunke(2.4,2.4,6,['kasse','saek','krukke'])})},
  {k:'ro',n:'Den stille dam',ord:'Her er ingen klokker. Du må gerne sukke',byg:hvByg(({kreds,til,lysende})=>{kreds('hv_vifte',8,4,1.5,-1);kreds('hv_lygte',4,4.4,1.2,0,.8);til('bench',0,-2,1.1);lysende('hv_svamp',2.6,1.4);lysende('hv_smaa',-2,1.4,1.6)})}],
  sidst(o){spredt(o,'hv_trae',22,{gap:1,s:[1,1.5]});spredt(o,'hv_lygte',26,{s:[.95,1.35],lamp:{cold:1,skjult:1,lr:5.2,li:1.05}});spredt(o,'hv_svamp',46,{soft:1,s:[.8,1.5],lamp:{cold:1,skjult:1,lr:3.6,li:.85}});spredt(o,'hv_vifte',60,{soft:1,s:[.9,1.6]});spredt(o,'hv_smaa',70,{soft:1,s:[1,1.6]});spredt(o,'hv_graes',230,{soft:1,s:[1,1.7]});spredt(o,['sten','sten2'],26,{s:[.9,1.7]})}};
PYNT.have=({Z,put,jars,g,P})=>{for(const z of Z){put(z,'hv_lygte',2,{s:[1,1.4],lamp:{cold:1,skjult:1,lr:6,li:1.15}});put(z,'hv_svamp',3,{soft:1,s:[1,1.6],lamp:{cold:1,skjult:1,lr:3.8,li:.9}});put(z,'hv_vifte',3,{soft:1,s:[1,1.6]})}for(const i of[1,3,5])put(Z[i],'hv_trae',1,{gap:2,s:[1.3,1.6]});for(const i of[2,4,6])put(Z[i],'hv_kasse',2,{gap:1});for(const i of[3,4])put(Z[i],'hv_sengtom',2,{gap:1});jars(Z[2],3,[3,6]);jars(Z[6],2,[3,5])};
UDE.have=1;VEJ.push('have');LANDE.push('have');JUNK.have=['krukke','saek','krukke','urn'];HULER.have=['Rodens lomme','Den druknede vinkælder','Under bladene'];OMGIV.tema.have=['gift','frost','lyn'];VEJR.hvor.have=['hv_dryp','taage','hv_dryp'];
VEJR.hv_dryp={n:'Havdryp',t:'Havet drypper fra loftet, og dryppene dækker dine skridt',c:'#8fe8ff',amb:1,fog:1.15,taage:.7,ned:1,hvLyd:.75};
STYKKER.have='vidde';KLANG.have={r:.55,l:{drone:.5,vand:.35},e:[['dryp',5],['hvisk',14],['glas',26]]};LYDTEMA.have='have';
if(window.VERDEN3D)VERDEN3D.SAET.have={g:'klost',j:'jord',m:'mur',mos:.8,mosC:[.02,.1,.1]};
vidLand('have');

/* ---------- Under jorden: Bedet og Lygtekælderen ---------- */
const etage=(n,lv,rooms,x)=>({n,lv,rooms,...x});
THEMES.bedet={fog:[.012,.05,.065],warm:[.55,.7,.55],amb:[.12,.19,.22],floor:[.6,.8,.78],wall:[.55,.78,.82],fall:[.15,.85,.8],mote:[[.3,1,.85],[.55,.5,1]],bund:{k:'hav',y:-3.2}};
AREAS.bedet={n:'Bedet',theme:'bedet',hjem:'have',boss:'natsvaermer',...(AREAS.flaaden?{need:'flaaden'}:{}),akt:5,d:'Række efter række af små senge.',floors:[
  etage('Stien med lygter',35,6,{mix:['hv_kryb','hv_klokke','hv_kryb','hv_stoev','hv_aand']}),etage('Sovesalen',36,7,{form:'ring',mix:['hv_aand','hv_stoev','hv_klokke','hv_aand','hv_kryb']}),
  etage('Drivhuset',37,6,{mix:['hv_vand','hv_kryb','hv_klokke','hv_kryb','hv_stoev']}),etage('Det store bed',38,5,{mix:['hv_stoev','hv_aand','hv_klokke'],boss:1})]};
JUNK.bedet=['krukke','urn','kasse'];OMGIV.tema.bedet=['gift','frost'];DRYS.bedet=[['hv_lygte',14,'cold'],['hv_smaa',22,'cold'],['hv_seng',9],['hv_kasse',5],['hv_svamp',12,'cold'],['hv_vifte',16]];STYKKER.bedet='taarn';KLANG.bedet={r:.75,l:{drone:.45,vand:.2},e:[['dryp',5],['hvisk',9]]};LYDTEMA.bedet='bedet';
nytSted('lygtekaelder',{n:'Lygtekælderen',hjem:'have',boss:'hv_kande',akt:5,d:'Alt lys, der er blevet væk, er her.',
  tema:{fog:[.02,.03,.06],warm:[.9,.75,.45],amb:[.08,.11,.15],floor:[.55,.65,.72],wall:[.55,.66,.76],fall:[.3,.5,.9],mote:[[1,.85,.5],[.4,.7,1]],bund:{k:'hav',y:-3.2}},flader:{g:'jord',j:'skov',m:'mur',mos:.7,mosC:[.02,.09,.1]},
  etager:[etage('Rodtrappen',35,5,{mix:['hv_kryb','hv_stoev','hv_klokke','hv_aand']}),etage('Den slugte lygte',35,3,{mix:['hv_kryb','hv_stoev'],boss:1})],junk:['krukke','urn'],faelder:['gift','lyn'],musik:'krypt',klang:{r:.7,l:{drone:.4},e:[['dryp',6],['hvisk',15]]},drys:[['hv_lygte',5,'cold'],['hv_svamp',7,'cold'],['hv_vifte',5]]});
SIDELANDE[SIDELANDE.length-1].fra=fra;
Object.assign(OMRIDS,{hv_graes:0,hv_smaa:0,hv_vifte:0,hv_svamp:[0,0,.22],hv_lygte:[0,0,.12],hv_trae:[0,0,.3],hv_seng:[0,.55,.55],hv_sengtom:[0,.55,.55],hv_kasse:[.45,0,.4],hv_ildsted:[0,0,.6],hv_stor:[0,0,.3],hv_gulerod:0});
if(typeof LKFARVE!=='undefined')Object.assign(LKFARVE,{have:[[38,78,88],[52,104,112],[112,146,140],[34,58,78],[40,150,146]],bedet:[[52,84,84],[66,104,98],[112,142,132],[34,60,70],[44,140,132]],lygtekaelder:[[62,76,92],[78,92,106],[132,136,132],[42,50,70],[70,120,120]]});
DOEDLYS.have=[.45,.85,.95];
if(window.VERDEN3D)VERDEN3D.SAET.bedet={g:'jord',j:'skov',m:'mur',mos:.9,mosC:[.02,.13,.1]};

/* ---------- Vejen dertil: fra Vragkysten, eller fra Hvidvidden, så længe kysten ikke er bygget ---------- */
{const L=LAND[fra],V=HVVEJ[fra];if(V&&!L.ud.some(q=>q.til==='have')){const[x,y]=fp(fra,...V.sted);L.ud.push({til:'have',x,y,ind:V.ind});L.veje.push(V.vej.map(p=>fp(fra,...p)))}
  if(FOES.lods)LAAS.have={k:'lods',som:'have',t:['Vejen er et hul fuldt af hav','Vandet løber væk, når Lodsen er faldet']}}
Object.assign(STREJF.land,{have:{gaar:['hv_kryb','hv_aand'],par:['hv_kryb','hv_kryb'],ved:/^(hv_svamp|hv_trae)$/,rejs:1}});
NEDFORM.have={bedet:'ned_rod',lygtekaelder:'ned_stub',hule:'ned_stub'};
if(typeof KORTV!=='undefined'){KORTV.sted.have=[1258,842];KORTV.klar.have=165}
GAVELYS.have={reg:2};
Object.assign(SJAELDNE,{hv_dronning:{n:'Dugdronningen',k:'hv_kryb',mods:['mangfold','sej'],sc:1.7,farve:[.6,.9,1.3,.8],omr:['have','bedet'],ord:'Alle dugkryb i haven er hendes børn. Hun kender dem ikke fra hinanden.'}});
if(typeof HLAND!=='undefined')HLAND.have={boss:'natsvaermer',hus:['hus_b'],ord:'Haven sover stadig. Men nu er det kun planterne.',folk:[]};
PORTE.have={lv:36,k:'d_fader',sted:'Haven, som ingen passer',theme:'bedet',mix:['hv_kryb','hv_kryb','hv_aand','hv_stoev']};
hvBoss();hvHistorie();
}
del2Med(hvInd);
/* når Lodsen falder, løber vandet væk, og vejen ned til haven er åben. De gamle lande åbnes på samme måde i game.js */
HOOK.push((t,e)=>{if(t==='kill'&&e.k==='lods'&&del2()&&!(H.open.have>0))H.open.have=1});
/* vejen fra nabolandet i tegningens mål: hvor porten står, hvilken vej man kommer ud af den, og stien hen til den */
const HVVEJ={vragkyst:{sted:[618,304],ind:[-.7,-.7],vej:[[598,262],[618,304]]},vidde:{sted:[140,322],ind:[0,-1],vej:[[140,272],[140,322]]}};

/* bedene: hver etage får sine rækker. En seng står kun, hvor alle felter omkring den er frie, og med plads imellem, så den aldrig kan spærre en vej. Planterne går man lige igennem */
const HVBEDE={bedet:[{hv_lygte:16,hv_kasse:3},{hv_seng:34,hv_lygte:7},{hv_glas:9,hv_kasse:22,hv_lygte:6},{hv_seng:12,hv_sengtom:4}],lygtekaelder:[{hv_lygte:9},{hv_lygte:3}]};
function hvBede(){const D=(HVBEDE[G.area]||[])[G.f];if(!D)return;const g=G.g,fri=(x,y,r)=>{for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(at(x+i,y+j)!==1)return false;return true},T=[...G.props,...G.chests,...G.things,...G.npcs,...G.shrines,...G.gates,...G.pots,...((G.omg||{}).faelder||[]),...((G.omg||{}).vaelt||[]),...G.foes,G.start,G.exit,G.p].filter(o=>o&&isFinite(o.x)),L=[];
  for(let y=4;y<N-4;y++)for(let x=4;x<N-4;x++)if(g[y*N+x]===1&&G.room[y*N+x]&&fri(x,y,1))L.push({x:x+.5,y:y+.5,r:(x%3===0)+(y%4===0)+R()*.6});L.sort((a,b)=>b.r-a.r);   // de står på linje, når der er plads
  for(const m in D){let n=D[m];const b=G.boss;for(const c of L){if(!n)break;if(b&&dist(b,c)<6.5||g[(c.y|0)*N+(c.x|0)]!==1||!fri(c.x|0,c.y|0,1)||T.some(o=>dist(o,c)<(o.hvB?2.1:1.5)))continue;n--;const o={m,x:c.x,y:c.y,r:/seng|glas/.test(m)?0:R()*6,s:m==='hv_glas'?1:rnd(.95,1.1),hvB:1};g[(c.y|0)*N+(c.x|0)]=2;G.props.push(o);T.push(o);if(m==='hv_lygte'){G.lights.push({x:c.x,y:c.y,r:5,i:1.05,c:'cold'})}}}
  for(let i=0,n=0;i<900&&n<170;i++){const x=ri(3,N-4),y=ri(3,N-4);if(g[y*N+x]!==1)continue;n++;G.props.push({m:pick(['hv_graes','hv_graes','hv_smaa','hv_vifte']),x:x+R(),y:y+R(),r:R()*6,s:rnd(.8,1.5)})}}
HOOK.push(t=>{if(t==='build'&&HVBEDE[G.area])hvBede()});

/* ---------- Larm ---------- */
const hvLarm=(r,x)=>{if(!hvHer())return;const V=typeof vejrD==='function'&&G.land?vejrD().hvLyd||1:1;G.hvL=Math.max(G.hvL||0,r*V);if(x)G.hvR=G.t};
{const think0=think;think=function(e,dt){if(!hvHer())return think0(e,dt);const h=hvArt(e);if(h==='klokke')return hvKlokke(e,dt,think0);
  if(e.awake||e.boss)return think0(e,dt);const s=G.syn;G.syn=(s||1)*((G.hvL||0)>3?HVX.syn.larm:HVX.syn.stille);try{return think0(e,dt)}finally{G.syn=s}};
const strike0=strike;strike=function(e,g,d){const h=hvArt(e);if(h==='stoev'){hvPust(e,g);return}return strike0(e,g,d)};
const hitFoe0=hitFoe;hitFoe=function(e,...a){const h=hitFoe0(e,...a);if(hvArt(e)==='klokke'&&e.hp>0){e.vk=Math.min(1,(e.vk||0)+.5);e.kx=e.ky=0}if(hvArt(e)==='vand'&&!e.krukke&&e.hp<e.max*HVX.vand.krukke)hvKrukke(e);return h}}

function hvKlokke(e,dt,think0){const K=HVX.klokke,p=G.p,laas=e.passive;e.kx=e.ky=0;e.passive=1;try{think0(e,dt)}finally{e.passive=laas}
  if(e.falden>0&&!laas){e.syng=-1;udvKraft(e,dt,99);return}   // en Genfødt klokke rejser sig igen. Uden den her linje lå den med ét liv og kunne aldrig dø
  if(e.hp<=0||e.born>0||laas||p.dead)return;if(e.frz>0||e.stun>0||e.stag>0){if(e.syng>=0){e.syng=-1;e.vk=.4;e.igen=1.5;say(e,'Tavs!','#8ff0e0',20,2.4)}return}
  const d=dist(e,p),r=G.hvL||0,larm=d<r;e.vk=clamp((e.vk||0)+(larm?dt/K.op*(1.25-.6*d/r):-dt*K.ned),0,1);e.igen=Math.max(0,(e.igen||0)-dt);
  if(e.syng>=0){const s=e.syng;e.syng+=dt;K.slag.forEach((t,i)=>{if(s<=t&&e.syng>t)hvSlag(e,i)});if(e.syng>K.slag[3]+.1){e.syng=-1;e.igen=K.igen;e.vk=.2}return}
  if(e.vk>=1&&!e.igen){e.awake=true;e.syng=0;e.ro_=0;G.zones.push({type:'tele',form:'cirkel',x:e.x,y:e.y,r:K.r,l:K.slag[3],m:K.slag[3],dmg:e.dmg*K.skade,af:e,c:HVX.c,lc:HVX.lc});return}
  if(e.awake){e.ro_=larm?0:(e.ro_||0)+dt;if(e.ro_>K.ro&&e.hp>=e.max*.999){e.awake=false;e.ro_=0}}}
function hvSlag(e,i){const K=HVX.klokke;if(SFX.klokke)SFX.klokke();ring(e.x,e.y,i<3?1.2+i*.5:K.kald*.6,HVX.c,HVX.lc,i<3?5:1,i<3?.4:.8);if(i<3)return;e.kaldt=1;
  SFX.boom();let n=0;for(const o of G.foes)if(o!==e&&!o.awake&&!o.boss&&o.hp>0&&!o.passive&&!(o.born>0)&&dist(o,e)<K.kald){if(hvArt(o)==='klokke'){o.vk=Math.max(o.vk||0,.55);continue}o.awake=true;n++}if(n)say(e,'De vågner!','#ff9a8a',22,3)}
/* støvet: en sky, der gør alle tunge, både helten og fjenderne */
function hvPust(e,g){const Z=HVX.stoev;SFX.swing();G.zones.push({type:'tele',form:'cirkel',x:g.x,y:g.y,r:Z.r,l:Z.v,m:Z.v,dmg:e.dmg*.7,af:e,c:[.6,.8,1],lc:0xa8d8ff,sidst(){hvSky(this.x??g.x,this.y??g.y,Z.r,Z.l)}})}
const hvSky=(x,y,r,l,slow)=>G.zones.push({type:'hv',hvS:slow||HVX.stoev.slow,form:'intet',x,y,r,l,m:l,dmg:0,tick:99});
/* krukken på ryggen går i stykker, og alt omkring den gror */
function hvKrukke(e){const V=HVX.vand;e.krukke=1;SFX.smash?SFX.smash():SFX.crack();burst(e,20,['#8ff0ff','#3a8a90','#ffffff'],4,40);say(e,'Krukken!','#8ff0ff',22,3);const x=e.x,y=e.y;
  G.zones.push({type:'tele',form:'cirkel',x,y,r:V.r,l:V.v,m:V.v,dmg:e.dmg*V.skade,af:e,c:[.15,.9,.5],lc:0x3ae08a,sidst(){SFX.boom();shake=Math.max(shake,7);G.zones.push({type:'hv',hvG:V.slow,hvS:V.slow,form:'intet',x,y,r:V.r,l:V.l,m:V.l,dmg:0,tick:99});for(const o of G.foes)if(o.hp>0&&o!==e&&!o.boss&&hvArt(o)!=='klokke'&&dist(o,{x,y})<V.r)o.stun=Math.max(o.stun||0,1.2)}})}
HOOK.push((t,d)=>{if(!hvHer())return;const p=G.p,L=HVX.lyd;
  if(t==='build'||t==='enter'){G.hvL=0;return}
  if(t==='skill'||t==='ult')return hvLarm(L.evne,1);if(t==='dash')return hvLarm(L.rul,1);if(t==='smash')return hvLarm(L.slag,1);
  if(t==='kill'&&hvArt(d)==='vand'&&!d.krukke)return hvKrukke(d);if(t==='kill'&&hvArt(d)==='klokke'){G.zones=G.zones.filter(z=>z.af!==d);return}
  if(t!=='tick')return;
  G.hvL=Math.max(0,(G.hvL||0)-L.fald*d);if(!p.dead){if(p.atk>0)hvLarm(L.slag,1);else if(p.mv>.7)hvLarm(L.loeb);else if(p.mv>.1)hvLarm(L.gang)}
  for(const z of G.zones)if(z.hvS&&z.l>0){if(!p.dead&&!(p.dash>0)&&!(p.ulT>0)&&dist(z,p)<z.r)p.slow=Math.max(p.slow||0,z.hvS);for(const e of G.foes)if(e.hp>0&&!e.boss&&!hvArt(e)&&dist(e,z)<z.r)e.slow=Math.max(e.slow||0,z.hvS)}});

/* ---------- Tegningen af det levende ---------- */
{const cos=Math.cos,sin=Math.sin,TA=Math.PI*2,l0=window.livTegn;window.livTegn=(X,t)=>{if(l0)l0(X,t);if(!window.hvModel)return;if(hvHer()&&G.mode!=='title'){const{bb,dd,part,light}=X,p=G.p;
  for(const e of G.foes){const h=hvArt(e);if(!h||Math.hypot(e.x-p.x,e.y-p.y)>26)continue;const op=e.born>0?Math.max(.05,1-e.born):1,d=e.hurt>0?.12:0,s=e.seed||0;
    if(h==='klokke'){const k=e.vk||0,y=-.785+sin(s*7)*.7,kx=cos(y)*.42,kz=-sin(y)*.42,sy=e.syng>=0?sin(t*16)*.55:sin(t*(1.3+k*5)+s)*(.06+k*.16)+d*3,g=.7+k*.7+(e.syng>=0?.5:0);hvModel('stilk',e.x,0,e.y,y,0,1.15*op);
      hvModel('klokke',e.x+kx*1.15,1.72*op,e.y+kz*1.15,y,sy*.5,1.15*op,1+k*.3,sy,g);hvModel('knebel',e.x+kx*1.15,1.72*op,e.y+kz*1.15,y,-sy*.6,1.15*op,1,-sy*.9,g);dd.add(e.x,.05,e.y,.75+k*.4,0,HVX.c,0,.25+k*.6,s);
      if(k>.05&&e.hp>0){dd.add(e.x,.06,e.y,.5+k*.8,0,k>.75?[1,.55,.35]:HVX.c,5,.35+k*.9,t)}light(e.x+kx,1.4,e.y+kz,k>.75?0xffa080:HVX.lc,1.6+k*4)}
    else if(h==='stoev'){for(let i=0;i<9;i++){const a=t*(1.6+i%3*.5)*(i%2?1:-1)+i*2.4+s,r=.28+.32*((i*37%10)/10),x=e.x+cos(a)*r,y=e.y+sin(a)*r,hh=.75+.5*sin(i*1.7+t*2)+.35,v=Math.atan2(-sin(a)*(i%2?1:-1),cos(a)*(i%2?1:-1)),f=sin(t*26+i*2)*.9;hvModel('moelkrop',x,hh,y,v,0,1.5*op);hvModel('moel',x,hh,y,v,0,1.7*op,1,f,1+d*6);hvModel('moel',x,hh,y,v,0,1.7*op,-1,-f,1+d*6)}
      bb.add(e.x,1,e.y,1.5,1.3,[.45,.65,1],1,.1+(e.wind>0?.3:0));if(Math.random()<.35)part.add(e.x+(Math.random()-.5),Math.random()*1.5,e.y+(Math.random()-.5),[.6,.8,1],.09);light(e.x,1,e.y,0x8fb8ff,1.1)}
    else if(h==='vand'&&!e.krukke){const a=e.a,sv=sin((e.walk||0)*2)*.06;hvModel('krukke',e.x-cos(a)*.42,1.15+sv,e.y-sin(a)*.42,Math.PI/2-a,-.22,1.05*op,1,sv,1+d*4);light(e.x-cos(a)*.5,1.9,e.y-sin(a)*.5,0x5ae8ff,4)}
    else if(window.hvBossTegn)hvBossTegn(e,h,X,t,op,d)}
  for(const z of G.zones){if(!z.hvS)continue;const q=Math.min(1,(z.m-z.l)*3,z.l*1.5);if(z.hvG){dd.add(z.x,.05,z.y,z.r,0,[.1,.8,.45],5,.6*q,t*.2);for(let i=0;i<14;i++){const a=i*2.4,r=z.r*Math.sqrt((i+.5)/14);bb.add(z.x+cos(a)*r,.4*q,z.y+sin(a)*r,.7,.9*q,i%2?[.08,.6,.4]:[.1,.75,.7],3,.75*q,i+t)}light(z.x,1,z.y,0x3ae08a,6*q)}
    else{for(let i=0;i<7;i++){const a=i*.9+t*.3,r=z.r*(.3+.6*((i*31%10)/10));bb.add(z.x+cos(a)*r,.55+.2*sin(t+i),z.y+sin(a)*r,1.5,1.1,[.4,.58,.95],1,.3*q,0,i)}dd.add(z.x,.05,z.y,z.r,0,[.45,.65,1],5,.5*q,t*.3);for(let i=0;i<2;i++)part.add(z.x+(Math.random()-.5)*z.r*1.6,Math.random()*1.4,z.y+(Math.random()-.5)*z.r*1.6,[.7,.85,1],.1);light(z.x,.8,z.y,0x8fb8ff,3.5*q)}}
  // larmen: en svag ring om helten, når nogen tæt på kan høre den
  if((G.hvL||0)>2&&!p.dead&&G.foes.some(e=>hvArt(e)==='klokke'&&e.hp>0&&dist(e,p)<G.hvL+3))dd.add(p.x,.05,p.y,G.hvL,0,[.35,.8,.85],5,.22+.12*(G.hvR>G.t-.3?1:0),t*.5);
  // vand fra loftet
  if(G.area==='have'||G.area==='bedet')for(let i=0;i<2;i++){const x=p.x+(Math.random()-.5)*18,y=p.y+(Math.random()-.5)*18;part.add(x,Math.random()*4,y,[.45,.85,1],.055)}}
  if(window.hvSlutTegn)hvSlutTegn(X,t);if(window.hvModeller)hvModeller()}}
