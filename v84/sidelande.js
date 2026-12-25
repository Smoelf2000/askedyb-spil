/* DREADFALL: sidelandene. Hvert af de fem lande på den gamle vej har fået en nabo, som er sin helt egen verden. Ingen af dem er nødvendige for historien.
   Sangskoven ved Gravmarken, Tågemosen ved Den døde skov, Det store sand ved Slaggemarken, Vindeby ved Den druknede kyst og Krystaltinderne ved Hvidvidden.
   Et land er: et tema, en form i LAND, pynt i PYNT, fjender i egne farver, et kort sted under jorden med sin egen herre og et par opgaver. nytLand() skriver det ind alle de steder, spillet spørger. */
Object.assign(STEDKORT,{
  lund:'Her synger fuglene stadig. Ingen har fortalt dem om Stemmen.',
  rod:'Under den ældste eg gror der noget, som ikke er et træ.',
  mose:'Mosen giver aldrig noget tilbage. Men den husker det hele.',
  kro:'Kroen sank en vinternat. Gæsterne sidder her endnu og venter på maden.',
  oerken:'Sandet dækkede en by, et folk og en sol. Solen brænder stadig dernede.',
  soltempel:'Trappen går ned, og varmen kommer nedefra.',
  vindeby:'Alle døre er låst indefra. Ingen svarer, når du banker.',
  raadhus:'Borgmesteren holder stadig møde. Første punkt er dig.',
  tinder:'Stien er smal, og bjerget lytter. Træd varsomt.',
  grotte:'Hver krystal holder på en tone. Nogen er begyndt at slå dem i stykker.'});
/* fjender i egne farver: de opfører sig som den, de er bygget over, og tæller med på dens side i Monsterbogen. farve er den tone, figuren får */
const SLAEGT={},SIDELANDE=[];
const nySlags=(k,over,o)=>{SLAEGT[k]=over;FOES[k]={...FOES[over],...o};ROESTER[k]=ROESTER[over]};
const foeSl=foe;foe=function(k,...a){const e=foeSl(k,...a);if(e&&SLAEGT[k])e.k=SLAEGT[k];if(e&&e.T.farve)e.toning=e.T.farve;return e};
function nytLand(id,o){THEMES[id]=o.tema;AREAS[id]={n:o.n,theme:id,land:1,hidden:1,akt:o.akt,d:o.d,floors:[{n:o.n,lv:o.lv[0],til:o.lv[1],rooms:1,mix:o.mix}]};LAND[id]=o.land;PYNT[id]=o.pynt;
  UDE[id]=1;VEJ.push(id);LANDE.push(id);JUNK[id]=o.junk;HULER[id]=o.huler;OMGIV.tema[id]=o.faelder;VEJR.hvor[id]=o.vejr;STYKKER[id]=o.musik;KLANG[id]=o.klang;LYDTEMA[id]=id;if(window.VERDEN3D)VERDEN3D.SAET[id]=o.flader;
  // vejen dertil fra nabolandet: en gren på en af pletterne ud til kanten af kortet
  const N_=LAND[o.fra];N_.veje.push(o.vej);const s=o.vej[o.vej.length-1];N_.ud.push({til:id,x:s[0],y:s[1]})}
function nytSted(id,o){SIDELANDE.push({id:o.hjem,fra:LAND[o.hjem].start,sted:id,herre:o.boss});THEMES[id]=o.tema;AREAS[id]={n:o.n,theme:id,kort:1,hidden:1,hjem:o.hjem,boss:o.boss,akt:o.akt,d:o.d,floors:o.etager};JUNK[id]=o.junk;OMGIV.tema[id]=o.faelder;STYKKER[id]=o.musik;KLANG[id]=o.klang;LYDTEMA[id]=id;if(window.VERDEN3D)VERDEN3D.SAET[id]=o.flader;if(o.drys)DRYS[id]=o.drys}
function nyHerre(k,o){FOES[k]={...FOES[o.over],...o.tal};BOSS[k]={faser:o.faser,start:o.start,...(o.aaben?{aaben:o.aaben}:{})};BOG[k]=['herre',...o.bog];ROESTER[k]=o.roest||'sten'}
const nyeOpgaver=(...L)=>{SIDE.push(...L);for(const q of L)Q[q.id]=q};
HOOK.push(t=>{if(t==='enter'&&H&&!H.laan&&G.land&&!(H.open[G.area]>0))H.open[G.area]=1});   // opgaverne om et land kommer, når man har set det

/* ---------- Det store sand: klitter, oaser og et begravet tempel (niveau 14 til 16, syd for Slaggemarken) ---------- */
nySlags('mumie','druknet',{n:'Sandsvøbt',farve:[2,1.55,.95,.88],gore:['#c9a56a','#7a5a34'],hp:34,xp:17});
nySlags('skarab','krabbe',{n:'Skarabæ',farve:[.5,1.1,.75,.85],gore:['#2f6a5a','#ffcf5a'],hp:36,xp:21});
nySlags('solpraest','cult',{n:'Solpræst',farve:[2,1.2,.35,.8]});
nySlags('sandgolem','golem',{n:'Sandgolem',farve:[1.7,1.2,.65,.85],gore:['#c9a56a','#8a6a3a']});
nytLand('oerken',{n:'Det store sand',akt:1,fra:'slagge',vej:[[25,37],[27,48],[24,60]],lv:[14,16],d:'Et hav uden vand.',mix:['mumie','mumie','skarab','mumie','solpraest','sandgolem'],
  tema:{sand:1,nowater:1,sprk:[1.3,.8,.2],fog:[.2,.125,.075],warm:[.48,.28,.13],amb:[.17,.135,.112],floor:[.7,.62,.51],wall:[2.2,1.65,1.12],fall:[.25,.8,.78],mote:[[1,.75,.4],[.8,.55,.3]],taage:.6,bund:{k:'hav',y:-.12,strand:1}},
  flader:{g:'klost',j:'sand',m:'mur',mos:0,mosC:[0,0,0]},
  land:{fro:3307,start:'slagge',sten:[33,37],pletter:[[30,12,9,1],[13,25,8.5,1],[47,18,9,1],[30,33,9.5,1],[13,46,8.5,1],[49,42,9,1],[31,52,8,1]],
    veje:[[[30,3],[30,12],[30,33],[31,52]],[[30,12],[13,25],[13,46],[31,52]],[[30,12],[47,18],[49,42],[46,33]],[[30,33],[49,42]]],
    ud:[{til:'slagge',x:30,y:3}],porte:[{a:'soltempel',x:46,y:31,c:[1,.62,.15],stor:1}],plads:[[14,44],[47,17],[30,50]],
    aaben:{r:8,sti:.97,flok:4,kister:3,soe:[[19,33,4.3],[42,53,3.7]]},bakke:{h:1.9,l:21,skarp:1}},
  pynt({Z,put,house,jars,g,P}){oaser('oerken',g,P,'palme');for(const z of Z){put(z,'sten',2,{s:[.9,1.6]});put(z,'bones',3,{soft:1});put(z,'solsoejle',z.i%3?1:3,{gap:1,s:[.8,1.1]});put(z,'brazier',1,{lamp:{lr:7}})}
    for(const i of[0,2,5])put(Z[i],'obelisk',2,{gap:1,r:0});for(const i of[1,3,6])put(Z[i],'kolos',1,{gap:2,r:.8,s:[1.1,1.4]});for(const i of[3,4,6])put(Z[i],'Q_spant',2,{gap:2,s:[1,1.4]});put(Z[4],'telt',3,{gap:1});put(Z[1],'telt',2,{gap:1});house(Z[5],6,5,{hi:2});house(Z[2],5,4,{hi:1.7});house(Z[3],4,4);jars(Z[4],3,[3,6])},
  junk:['krukke','krukke','urn','saek'],huler:['Skorpionens hul','Den tørre brønd','Karavanens sidste nat'],faelder:['krudt','lyn','gift'],vejr:['sandstorm','sandstorm','gloed'],musik:'slagge',klang:{r:.2,l:{vind:.75},e:[['krage',22,'dag'],['ulv',30,'nat']]}});
VEJR.sandstorm={n:'Sandstorm',t:'Fjenderne ser dig først, når du er tæt på',c:'#ffd79a',syn:.55,amb:.95,fog:1.5,maane:.85,taage:2,ned:2};
nytSted('soltempel',{n:'Det begravede soltempel',hjem:'oerken',boss:'solkonge',akt:1,d:'Trappen går ned, og varmen kommer nedefra.',
  tema:{sprk:[1.5,.85,.2],fog:[.11,.055,.02],warm:[1,.62,.24],amb:[.12,.09,.065],floor:[1.6,1.15,.72],wall:[1.5,1.15,.78],fall:[1.6,.9,.25],mote:[[1,.75,.3],[1,.5,.15]],bund:{k:'lava',y:-3.4,taarn:1}},flader:{g:'klost',j:'sand',m:'mur',mos:0,mosC:[0,0,0]},
  etager:[{n:'De svøbtes sal',lv:16,rooms:5,form:'ring',mix:['mumie','mumie','skarab','solpraest']},{n:'Solens grav',lv:16,rooms:3,mix:['mumie','solpraest'],boss:1}],
  junk:['urn','urn','krukke'],faelder:['krudt','lyn'],musik:'krypt',klang:{r:.6,l:{ild:.4,vind:.2},e:[['kaede',20]]},drys:[['obelisk',3],['kolos',2],['statue',2]]});
nyHerre('solkonge',{over:'hald',tal:{n:'Solkongen Amrek',farve:[1.7,1.1,.3,.75],kalder:'mumie',hp:1900,fc:[1,.62,.15],lc:0xffa030,hex:'#ffc860',gore:['#c9a56a','#ffb040'],xp:225},roest:'sten',
  faser:[{ned:1,t:['hug','tramp','vifte','grave'],cd:1},{ned:.5,t:['storm','straaler2','tramp','grave','hug'],cd:.78,sig:'I har glemt mit navn. Solen har ikke.'}],start:'Hvem lukker nat ind i min grav?',
  bog:['Amrek lod sig begrave med solen, så ingen andre kunne få den.','Strålerne går i lige linjer. Stil dig mellem dem.']});
nyeOpgaver({id:'v1',who:'ylva',open:'oerken',n:'Karavanen',t:'Min bror førte en karavane ind i sandet med tre vandsække og alt for godt humør. Find det, der er tilbage. Jeg vil helst vide det.',type:'touch',a:'oerken',f:0,m:'saek',s:1.4,lab:'En vandsæk',go:'Find karavanens vandsække',num:3,amb:3,r:{gold:280,item:it(2)},d:'De var tomme. Så nåede de da at drikke. Tak.'},
  {id:'v2',who:'brok',open:'oerken',n:'Solens guld',t:'En konge dernede gik i graven med solen på hovedet. Det er ikke guld. Det er noget, der er varmere. Jeg vil se, om han kan undvære den.',type:'bounty',a:'oerken',f:0,k:'sandgolem',name:'Gravens vogter',mods:['sej','ild'],sc:1.35,hp:2.4,r:{up:1,gold:260},d:'Se, den gløder stadig. Den må du have med i essen.'});

/* ---------- Sangskoven: levende skov med høje træer, bregner, bække og sol gennem bladene (niveau 5 til 7, øst for Gravmarken) ---------- */
nySlags('loevkryb','imp',{n:'Løvkryb',farve:[.5,1.25,.3,.85],gore:['#6fae3a','#2c4a1c']});
nySlags('rodskytte','archer',{n:'Rodskytte',farve:[.95,.85,.4,.8],gore:['#7a6a3a','#4a6a2a']});
nySlags('skovaand','wraith',{n:'Skovånd',farve:[.7,1.6,.6,.8],gore:['#a8ff8a','#3a6a30']});
nySlags('barktrold','golem',{n:'Barktrold',farve:[.7,.85,.35,.9],gore:['#5a4a2a','#6fae3a'],hp:88,dmg:19});
nytLand('lund',{n:'Sangskoven',akt:1,fra:'mark',vej:[[50,48],[61,49]],lv:[5,7],d:'Et sted, ingen har nået at slå ihjel.',mix:['loevkryb','loevkryb','rodskytte','skovaand','loevkryb','barktrold'],
  tema:{fog:[.085,.15,.045],warm:[.95,.75,.32],amb:[.5,.56,.26],floor:[1.5,1.7,.8],wall:[1.1,1.3,.75],bund:{k:'hav',y:-.12,strand:1},fall:[.22,.7,.55],mote:[[1,1,.4],[.6,1,.3]],taage:.25,straaler:{n:34,c:[.3,.27,.11]},klit:{h:.7,ting:[[['loevtrae','loevtrae2'],6.2,1.05,1.65],[['busk','bregne'],12,.9,1.6],[['sten2','sten'],2.5,.9,1.6],[['blomst'],7,1,1.5]]}},
  flader:{g:'jord',j:'skov',m:'mur',mos:1,mosC:[.075,.16,.035]},
  land:{fro:5113,start:'mark',sten:[14,40],pletter:[[10,31,7.5,1],[24,42,8.5,1],[24,20,8,1],[39,31,9,1],[38,51,7.5,1],[53,43,8,1],[51,17,8.5,1]],
    veje:[[[3,31],[10,31],[24,42],[39,31],[51,17]],[[10,31],[24,20],[39,31]],[[24,42],[38,51],[53,43],[39,31]],[[24,20],[51,17]],[[51,17],[52,11]]],
    ud:[{til:'mark',x:3,y:31}],porte:[{a:'rod',x:52,y:9,c:[.35,1,.3],stor:1}],plads:[[25,43],[39,30],[52,42]],
    aaben:{r:7,sti:.55,flok:3,kister:3,soe:[[31,37,3],[33,41,2.6],[36,44,2.6],[44,24,3.4]]},bakke:{h:1.1,l:15}},
  pynt({Z,put,house,jars,g,P}){oaser('lund',g,P,['busk','busk','loevtrae2'],7);for(const z of Z){put(z,['loevtrae','loevtrae2'],z.i===3?6:9,{gap:1,s:[.95,1.35]});put(z,'bregne',10,{soft:1,s:[.8,1.4]});put(z,'busk',3,{s:[.8,1.3]});put(z,'blomst',9,{soft:1,s:[.9,1.4]});put(z,'svamp',2,{soft:1,s:[.9,1.4]});put(z,'sten',1)}
    for(const i of[1,3,5,6])put(Z[i],'rodbue',1,{gap:1,s:[1,1.4]});put(Z[3],'statue',1,{gap:2});put(Z[5],'stub',4,{r:0});house(Z[4],4,4);jars(Z[1],3,[3,5])},
  junk:['krukke','saek','kasse'],huler:['Under den syngende eg','Grævlingens stue','Den hule stamme'],faelder:['gift','krudt'],vejr:['blomsterregn','blomsterregn','regn'],musik:'skov',klang:{r:.3,l:{blade:.7,vind:.15},e:[['knirk',26],['krage',34,'dag']]}});
VEJR.blomsterregn={n:'Blomsterregn',t:'Du får mana hurtigere tilbage',c:'#ffd0f0',mana:3,amb:1.12,taage:.8,ned:6};
nytSted('rod',{n:'Den ældste rod',hjem:'lund',boss:'rodkonge',akt:1,d:'Under den ældste eg gror der noget, som ikke er et træ.',
  tema:{fog:[.03,.06,.02],warm:[.8,.75,.3],amb:[.12,.16,.08],floor:[.85,.95,.55],wall:[.8,.85,.5],fall:[.4,.9,.3],mote:[[.7,1,.3],[.4,.8,.2]],klit:{h:1,ting:[[['rodbue'],5,1,1.8],[['svamp'],8,1,1.8],[['bregne'],14,.9,1.5],[['sten2'],5,.9,1.6]]}},flader:{g:'jord',j:'skov',m:'mur',mos:1,mosC:[.075,.16,.035]},
  etager:[{n:'Rodgangene',lv:7,rooms:5,mix:['loevkryb','loevkryb','skovaand','rodskytte']},{n:'Hjertet under egen',lv:7,rooms:3,mix:['loevkryb','skovaand'],boss:1}],
  junk:['krukke','saek'],faelder:['gift'],musik:'slagge',klang:{r:.5,l:{blade:.3},e:[['knirk',9]]},drys:[['rodbue',3],['svamp',9],['bregne',9]]});
nyHerre('rodkonge',{over:'hald',tal:{n:'Rodkongen',farve:[.6,1.05,.3,.9],kalder:'loevkryb',hp:1500,dmg:17,fc:[.4,1,.25],lc:0x7aff50,hex:'#a8ff7a',gore:['#5a4a2a','#8aff5a'],xp:150},roest:'sten',
  faser:[{ned:1,t:['hug','grave','tramp'],cd:1.1},{ned:.5,t:['revner','hug','grave','storm'],cd:.85,sig:'I hugger, og jeg gror. Sådan har det altid været.'}],start:'Hvem træder på mine rødder?',
  bog:['Han var en eg, til nogen begravede en krone under ham.','Rødderne kommer op dér, hvor du står. Bliv ved med at flytte dig.']});
nyeOpgaver({id:'v3',who:'edda',open:'lund',n:'Tre urter',t:'Jeg troede, urterne var væk for altid. Men når de gror et sted endnu, vil jeg have dem i min gryde. Tre slags. Du kan kende dem på, at de er grønne.',type:'touch',a:'lund',f:0,m:'blomst',s:1.7,lab:'En sjælden urt',go:'Pluk tre sjældne urter',num:3,amb:2,r:{gold:140,pots:2,item:it(1)},d:'De dufter af før. Sæt dig lidt, så får du den første skål.'},
  {id:'v4',who:'aske',open:'lund',n:'Den, der tier',t:'Hele skoven synger, undtagen ét sted. Dér går en trold, og hvor den går, holder fuglene op. Jeg kan ikke lide stilhed længere. Ikke den slags.',type:'bounty',a:'lund',f:0,k:'barktrold',name:'Den tavse trold',mods:['sej','helende'],sc:1.3,hp:2,r:{gold:160,item:it(2)},d:'Hør. Nu synger de igen. Tak.'});
