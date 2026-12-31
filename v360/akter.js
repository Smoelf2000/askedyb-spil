/* Askedyb: akt 2 og 3. Når Stemmen tier, er der andre, der hører det.
   Akt 2, De druknede: Dronning Ysra kommer op af havet for at finde den, hun plejede at synge med. Kysten, vraget og Den sunkne by.
   Akt 3, Den lange nat: Lytteren i Stjernetårnet kan kun finde dem, der er alene. Hvidvidden, ulvehiet og tårnet.
   Filen lægger områder, fjender, bosser og kapitler til dem, der allerede er der. Alle tal står i AKTR øverst. */
const AKTR={
  greb:1.1,                                                        // den druknedes slag gør helten langsom så længe
  skal:{skade:.45,vaegt:1.7,ryg:2.4},                              // krabben: skade gennem skallen, ekstra vægt mod den, og sekunder på ryggen
  sang:{cd:6.5,v:1.15,r:5.6,traek:.23},                            // sirenen: ventetid, varsel, radius og hvor langt hun trækker
  kaede:{cd:5.4,v:.85,l:7.6,b:.42,fra:2.8,skade:.8},               // ankerbæreren
  splint:{r:1.9,v:.75,n:8,skade:.8,kugle:.45},                     // isgolemen, når den falder
  straale:{cd:6.2,t:2.7,fart:3.3,r:.85,skade:.3,v:.7},             // stjernepræstens stråle er langsommere end helten
  sug:{t:3.2,r:3.3,kraft:2.7},                                     // Ysras malstrøm
  tavs:4.5,                                                        // så længe tager Lytteren en evne
  flod:{hver:5,r:4.4,b:1.5,mul:1.3},ekko:{t:.5,r:2.5,mul:1.1},ankerkaede:{r:6.5}};

/* ---------- Områder ---------- */
Object.assign(THEMES,{
  kyst:{sprk:[.06,.7,.6],fog:[.02,.1,.13],warm:[1,.52,.22],amb:[.15,.22,.26],floor:[.78,.95,.92],wall:[.76,.92,.94],fall:[.3,.9,.95],mote:[[.25,.9,.9],[1,.5,.18]],vaad:.55},
  hav:{sprk:[.06,.75,.55],fog:[.008,.105,.125],warm:[.28,.9,.78],amb:[.038,.082,.092],floor:[.98,1.05,1.04],wall:[.8,.9,.9],fall:[.25,1,.95],mote:[[.2,1,.85],[.1,.5,.9]],vaad:.85},
  skib:{sprk:[.06,.75,.55],fog:[.008,.06,.085],warm:[1,.56,.22],amb:[.06,.078,.09],floor:[1.05,.98,.9],wall:[.92,.86,.8],fall:[.25,.8,.9],mote:[[1,.6,.25],[.2,.7,.75]],vaad:.75},
  vidde:{sprk:[.1,.42,1],taage:.62,fog:[.05,.085,.155],warm:[1,.55,.24],amb:[.2,.25,.34],floor:[.92,.98,1.08],wall:[.88,.95,1.08],fall:[.5,.8,1.15],mote:[[.6,.8,1],[.35,.5,1]],sne:.8},
  ishule:{sprk:[.1,.42,1],fog:[.03,.075,.15],warm:[.5,.75,1],amb:[.07,.1,.15],floor:[1.3,1.12,.98],wall:[1.05,1.08,1.08],fall:[.45,.8,1.2],mote:[[.6,.85,1],[.3,.5,1]],sne:.5},
  stjerne:{sprk:[.3,.32,1.2],fog:[.022,.028,.12],warm:[.6,.64,1],amb:[.062,.07,.13],floor:[1.2,1.2,1.24],wall:[.95,.97,1.08],fall:[.45,.55,1.5],mote:[[.75,.82,1],[1,.8,.42]],sne:.2}});
Object.assign(AREAS,{
  kyst:{n:'Den druknede kyst',theme:'kyst',land:1,hidden:1,akt:2,d:'Vandet står højere, end det må.',floors:[{n:'Den druknede kyst',lv:18,til:20,rooms:1,mix:['druknet','druknet','krabbe','druknet','sirene','archer']}]},
  vrag:{n:'Morgenrøden',theme:'skib',kort:1,hidden:1,hjem:'kyst',boss:'skipper',akt:2,d:'Et skib, der sejler videre uden hav.',floors:[{n:'Lastrummet',lv:20,rooms:4,form:'skib',mix:['druknet','druknet','krabbe','sirene']},{n:'Agterdækket',lv:20,rooms:3,form:'skib',mix:['druknet','krabbe'],boss:1}]},
  by:{n:'Den sunkne by',theme:'hav',hjem:'kyst',boss:'ysra',need:'hjerte',akt:2,d:'Tårnene stikker op af vandet igen.',floors:[
    {n:'Havneporten',lv:20,rooms:6,form:'oeer',mix:['druknet','druknet','krabbe','sirene']},{n:'De druknede gader',lv:21,rooms:7,form:'labyrint',mix:['druknet','krabbe','sirene','anker','wraith']},{n:'Klokkegården',lv:22,rooms:6,form:'ring',mix:['druknet','druknet','krabbe','anker','sirene']},{n:'Dronningens sal',lv:23,rooms:5,mix:['druknet','sirene','krabbe'],boss:1}]},
  vidde:{n:'Hvidvidden',theme:'vidde',land:1,hidden:1,akt:3,d:'Solen er ikke stået op i dag.',floors:[{n:'Hvidvidden',lv:23,til:25,rooms:1,mix:['rimulv','rimulv','rimulv','praest','isgolem','archer']}]},
  ulvehi:{n:'Ulvenes hi',theme:'ishule',kort:1,hidden:1,hjem:'vidde',boss:'urulv',akt:3,d:'Sporene går kun ind.',floors:[{n:'Den blå gang',lv:25,rooms:4,form:'isgrotte',mix:['rimulv','rimulv','isgolem','wraith']},{n:'Hiet',lv:25,rooms:2,form:'isgrotte',mix:['rimulv'],boss:1}]},
  taarn:{n:'Stjernetårnet',theme:'stjerne',hjem:'vidde',boss:'lytter',need:'by',akt:3,d:'Ingen har bygget det.',floors:[
    {n:'Foden af tårnet',lv:26,rooms:6,mix:['praest','rimulv','rimulv','isgolem','wraith']},{n:'Linsegangen',lv:27,rooms:6,form:'ring',mix:['praest','praest','wraith','jager','isgolem']},{n:'Uret i skyerne',lv:28,rooms:7,form:'oeer',mix:['praest','rimulv','sanger','isgolem','wraith']},{n:'Det lyttende rum',lv:29,rooms:5,mix:['praest','wraith','sanger'],boss:1}]}});
Object.assign(JUNK,{kyst:['kasse','toende','kasse','krukke'],vrag:['kasse','toende','saek'],by:['urn','krukke','urn','kasse'],vidde:['kasse','saek','krukke'],ulvehi:['saek','krukke'],taarn:['urn','urn','krukke']});
Object.assign(HULER,{kyst:['Smuglernes sidste gemme','Den tørre lomme','Under kølen'],vidde:['Den sovende sprække','Jægerens sidste lejr','Under isen']});
Object.assign(OMGIV.tema,{kyst:['gift','lyn','krudt'],vrag:['krudt','gift'],by:['lyn','frost','gift'],vidde:['frost','frost','krudt'],ulvehi:['frost'],taarn:['lyn','frost','lyn']});
Object.assign(VEJR.hvor,{kyst:['regn','torden','taage','regn'],vidde:['sne','rimstoev','sne','taage']});
VEJR.rimstoev={n:'Rimstøv',t:'Du får mana hurtigere tilbage',c:'#cfeaff',mana:6,amb:1.16,fog:1.35,taage:.8,ned:8};   // hed Nordlys til og med v278. Det rigtige nordlys er sjældent og ligger i nordlys.js
UDE.kyst=UDE.vidde=1;VEJ.push('kyst','vidde');LANDE.push('kyst','vidde');
/* vejen fra Slaggemarken går videre, når Stemmen er tavs, og kysten fører mod nord, når dronningen er faldet */
LAND.slagge.veje.push([[55,38],[61,38]]);LAND.slagge.ud.push({til:'kyst',x:61,y:38});
LAND.kyst={fro:5309,start:'slagge',sten:[35,41],
  pletter:[[10,41,7.5,.5],[23,49,7.5,.55],[24,30,7.5,.45],[38,38,8.5,.5],[40,18,7.5,.3],[53,28,7.5,.55],[53,49,7,.5]],
  veje:[[[3,41],[10,41],[23,49],[38,38],[53,28],[61,26]],[[10,41],[24,30],[38,38]],[[24,30],[40,18],[53,28]],[[40,18],[40,10]],[[38,38],[53,49],[55,41]]],
  ud:[{til:'slagge',x:3,y:41},{til:'vidde',x:61,y:26}],porte:[{a:'by',x:40,y:8,c:[.12,.85,.78],stor:1},{a:'vrag',x:55,y:40,c:[.3,.7,1]}],
  plads:[[22,48],[24,29],[52,29],[41,21]]};
LAND.vidde={fro:7717,start:'kyst',sten:[27,35],
  pletter:[[10,22,7.5,.6],[24,32,8.5,.7],[12,47,7,.7],[31,50,7.5,.6],[40,21,8,.55],[47,39,8,.7],[54,13,6.5,.2]],
  veje:[[[3,22],[10,22],[24,32],[40,21],[54,13],[54,8]],[[24,32],[12,47],[31,50],[47,39]],[[40,21],[47,39],[56,33]]],
  ud:[{til:'kyst',x:3,y:22}],porte:[{a:'taarn',x:54,y:6,c:[.45,.5,1],stor:1},{a:'ulvehi',x:57,y:32,c:[.4,.8,1]}],
  plads:[[13,45],[31,49],[47,38],[41,19]]};
Object.assign(PYNT,{
  kyst({Z,put,house,jars,g,P}){baade(Z,g,P);for(const z of Z){put(z,'Q_busk',5,{s:[.8,1.35]});put(z,'Q_vifte',3,{s:[.9,1.4],lamp:{cold:1,skjult:1,lr:3.6,li:.9}});put(z,'bones',2,{soft:1});put(z,'sten',2)}
    for(const i of[1,2,3,6])put(Z[i],'Q_spant',i===3?3:2,{gap:2,s:[.9,1.25]});house(Z[3],6,4,{hi:1.8});house(Z[5],5,4,{hi:1.6});house(Z[0],4,4);put(Z[4],'pillar',5,{r:0});put(Z[4],'statue',2,{gap:1});for(const z of Z)put(z,'brazier',1,{lamp:{lr:7.5}});put(Z[3],'post',3,{r:0});jars(Z[3],3,[3,6]);jars(Z[6],2,[3,5])},
  vidde({Z,put,house,jars}){for(const z of Z){put(z,'Q_krystal',z.i===4?6:4,{s:[.7,1.35],lamp:{cold:1,skjult:1,lr:3.8,li:.9}});put(z,'Q_drive',6,{s:[.9,1.6]});put(z,['trae','trae2'],z.i===1||z.i===5?7:4,{s:[.9,1.3]});put(z,'bones',1,{soft:1})}
    house(Z[1],5,4,{hi:1.6});house(Z[3],5,4,{hi:1.7});house(Z[0],4,3);put(Z[2],['grav','kors'],7,{r:0});put(Z[6],'pillar',4,{r:0});put(Z[4],'statue',2,{gap:1});for(const z of Z)put(z,'brazier',z.i%2?1:2,{lamp:{lr:8}});jars(Z[1],2,[3,5])}});
/* koral, is og stjernekort langs væggene nede i områdernes dungeons */
const DRYS={vrag:[['Q_busk',5],['Q_vifte',4,'cold'],['Q_spant',4]],by:[['Q_busk',9],['Q_vifte',9,'cold'],['statue',3]],ulvehi:[['Q_krystal',9,'cold'],['Q_drive',7],['bones',5]],taarn:[['Q_ringkort',5,'cold'],['Q_krystal',5,'cold'],['statue',3]]};
function drys(D){const g=G.g,taget=[...G.props,...G.chests,...G.things,...G.npcs,...G.shrines,...(G.gates||[]),...G.pots,...((G.omg||{}).faelder||[]),...((G.omg||{}).vaelt||[]),G.start,G.exit].filter(Boolean),L=[];
  for(let y=3;y<N-3;y++)for(let x=3;x<N-3;x++){if(g[y*N+x]!==1||!G.room[y*N+x])continue;let v=0,f=0;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const q=at(x+i,y+j);if(q===3)v++;else if(q===1)f++}if(v>=2&&v<=4&&v+f===9)L.push({x:x+.5,y:y+.5})}
  L.sort(()=>R()-.5);for(const[m,n,lys]of D)for(let i=0;i<n;i++){const k=L.findIndex(c=>!taget.some(q=>dist(q,c)<(m==='Q_spant'?2.2:1.5))&&!G.foes.some(q=>dist(q,c)<1.1));if(k<0)return;const[c]=L.splice(k,1);taget.push(c);g[(c.y|0)*N+(c.x|0)]=2;G.props.push({m,x:c.x,y:c.y,r:R()*6,s:rnd(.75,1.15)});if(lys)G.lights.push({x:c.x,y:c.y,r:3.8,i:.95,c:lys})}}
HOOK.push(t=>{if(t==='build'&&DRYS[G.area])drys(DRYS[G.area])});

/* ---------- Fjender ---------- */
Object.assign(FOES,{
  druknet:{n:'Druknet',look:'skel',ny:'druknet',tint:[.12,.42,.4,.6],greb:AKTR.greb,modig:1,ro:3.6,hp:38,dmg:10,spd:1.8,r:.34,reach:1.35,wind:.6,cd:1.4,xp:19,gore:['#3f8f86','#cdbb98']},
  krabbe:{n:'Klippekrabbe',rolle:'skal',modig:1,ro:4.6,hp:40,dmg:12,spd:2.3,r:.46,reach:1.25,wind:.6,cd:1.5,xp:24,gore:['#8f4a32','#3affd8']},
  sirene:{n:'Sirene',look:'wraith',ny:'sirene',rolle:'sirene',ro:2.4,hp:34,dmg:9,spd:1.9,r:.32,reach:6.8,range:1,keep:5.2,wind:.7,cd:2.5,xp:28,fly:1,gore:['#7dffe8','#2a7a86']},
  anker:{n:'Ankerbærer',look:'brute',ny:'anker',tint:[.12,.4,.42,.55],rolle:'kaede',ro:9,hp:125,dmg:23,spd:1.35,r:.55,reach:1.75,wind:.95,cd:1.8,xp:54,slam:2,heavy:1,gore:['#5a4436','#3affd8']},
  rimulv:{n:'Rimulv',look:'ulv',rolle:'jager',ro:1.8,hp:25,dmg:9,spd:3.5,r:.36,reach:1.15,wind:.32,cd:1.1,xp:20,gore:['#8f9aa8','#9fe4ff']},
  isgolem:{n:'Isgolem',look:'golem',ny:'isgolem',tint:[.35,.6,.95,.65],rolle:'splint',ro:9,hp:130,dmg:24,spd:1.2,r:.56,reach:1.7,wind:.95,cd:1.8,xp:58,slam:2,heavy:1,gore:['#9fd0ff','#4a7fb0']},
  praest:{n:'Stjernepræst',look:'cult',ny:'stjerne',tint:[.35,.45,.95,.6],rolle:'straale',ro:2.2,hp:32,dmg:10,spd:1.6,r:.32,reach:7,range:1,keep:5.4,wind:.65,cd:2.4,xp:28,gore:['#3a4a8a','#dfe9ff']},
  skipper:{n:'Kaptajn Rorik',look:'brute',ny:'anker',sc:1.24,ansigt:'skipper',kalder:'druknet',ro:32,hp:2000,dmg:21,spd:1.6,r:.75,reach:2.3,wind:.9,cd:1.35,xp:240,boss:1,lille:1,fc:[.15,.8,.75],lc:0x2ad0c0,hex:'#5affe0',gore:['#5a4436','#3affd8']},
  urulv:{n:'Fenrisungen',look:'ulv',sc:2.05,ansigt:'urulv',ro:26,hp:1900,dmg:20,spd:2.9,r:.8,reach:2.3,wind:.7,cd:1.15,xp:260,boss:1,lille:1,fc:[.45,.8,1],lc:0x8ad0ff,hex:'#bfe6ff',gore:['#8f9aa8','#9fe4ff']},
  ysra:{n:'Dronning Ysra',look:'stemme',ny:'ysra',tint:[.1,.6,.58,.7],kalder:'druknet',ro:40,hp:3500,dmg:27,spd:2,r:.8,reach:2.4,wind:.85,cd:1.2,xp:560,boss:1,slam:2.8,fc:[.12,.85,.8],lc:0x2ad8c8,hex:'#5affe0',gore:['#5affe0','#134048']},
  lytter:{n:'Lytteren',look:'stemme',ny:'lytter',tint:[.5,.6,1,.7],ro:44,hp:4000,dmg:21,spd:2.1,r:.85,reach:2.4,wind:.85,cd:1.15,xp:700,boss:1,slam:2.8,fc:[.55,.66,1],lc:0x90a8ff,hex:'#dfe9ff',gore:['#dfe9ff','#141a4a']}});
Object.assign(FOLGE,{druknet:[['sirene',18,.22],['krabbe',18,.3]],krabbe:[['druknet',18,.4]],rimulv:[['praest',23,.2]],praest:[['rimulv',23,.4]]});
/* de særlige slag, som begynder med et varsel og kan afbrydes */
const SAER={
  sirene(e){const p=G.p,A=AKTR.sang,d=dist(e,p);SFX.bolt();ring(e.x,e.y,A.r,[.3,1,.9],0x5affe0,5,.6);if(d<A.r&&d>1.4&&!p.dead&&!(p.dash>0)&&!(p.ulT>0)){const a=vinkel(p,e);p.push={x:Math.cos(a),y:Math.sin(a),t:Math.min(A.traek,(d-1.1)/15)};p.slow=1.2;say(p,'Lokket','#8ffff0',18,2.4)}e.cd=.6},
  kaede(e){const p=G.p,A=AKTR.kaede,a=e.a,z={form:'linje',x:e.x,y:e.y,a,r:A.l,b:A.b},x2=e.x+Math.cos(a)*A.l,y2=e.y+Math.sin(a)*A.l;SFX.boom();shake=Math.max(shake,6);for(const o of[-.06,.06])G.fx.push({bolt:1,x:e.x,y:e.y,x2:x2+o,y2:y2+o,l:.3,sd:3+o*9,c3:[.3,.8,.8],lc:0x4ad0c8});
    if(inde(z,p)&&!p.dead&&!(p.dash>0)&&!(p.ulT>0)){hurt(e.dmg*A.skade,e);const d=dist(e,p);p.push={x:-Math.cos(a),y:-Math.sin(a),t:clamp((d-1.3)/15,.04,.42)}}e.cd=.35},
  straale(e){const p=G.p,A=AKTR.straale,a=R()*TAU;SFX.bolt();G.zones.push({x:p.x+Math.cos(a)*2.6,y:p.y+Math.sin(a)*2.6,r:A.r,l:A.t,m:A.t,dmg:e.dmg*A.skade,tick:.35,c:[.55,.68,1],jag:A.fart,af:e,d:5});e.cd=1}};
const aktSlag=(e,k,v)=>{const p=G.p;e.saer=k;e.a=vinkel(e,p);e.wm=e.wind=v;e.tele=0};
const rolleA=rolle;rolle=function(e,dt){if(rolleA(e,dt))return true;const k=e.T.rolle;if(e.saer&&!(e.wind>0))e.saer=0;if(!SAER[k]||e.wind>0)return false;const p=G.p,A=k==='sirene'?AKTR.sang:AKTR[k],d=dist(e,p);
  if((e.scd=(e.scd??rnd(1.2,3))-dt)>0||d>(k==='sirene'?A.r-.3:k==='kaede'?A.l-.6:8)||d<(A.fra||0)||!los(e,p)||!myTurn())return false;
  e.scd=A.cd*(1+R()*.3);aktSlag(e,k,A.v);if(k==='sirene')G.zones.push({type:'tele',form:'cirkel',x:e.x,y:e.y,r:A.r,l:A.v,m:A.v,dmg:0,af:e,tavs:1,c:[.25,.9,.8]});if(k==='kaede')G.zones.push({type:'tele',form:'linje',x:e.x,y:e.y,a:e.a,r:A.l,b:A.b,l:A.v,m:A.v,dmg:0,af:e});return false};
const strikeA=strike;strike=function(e,g,d){if(e.saer){const k=e.saer;e.saer=0;e.sw=.2;SAER[k](e,g);return}return strikeA(e,g,d)};
/* krabben: skallen holder, til et tungt slag eller en parade vender den om på ryggen */
const hitFoeA=hitFoe;hitFoe=function(e,mul,fx=0,fy=0,o={}){const skal=e.T.rolle==='skal',s0=e.stag>0,A=AKTR.skal;let h;
  if(skal&&!s0&&!o.dot&&!(e.stun>0)&&e.hp>0){h=hitFoeA(e,mul*A.skade,fx*.4,fy*.4,{...o,w:(o.w??1)*A.vaegt});if(e.stag>0&&e.hp>0){e.stag=e.stagM=A.ryg;e.wind=0;say(e,'På ryggen!','#ffd75e',20,2);SFX.crack()}else if(!(G.t-(e.uT||-9)<.5)){e.uT=G.t;SFX.guard()}}
  else h=hitFoeA(e,mul,fx,fy,o);
  if(e.saer&&(e.stag>0||e.hp<=0||e.stun>0)){e.saer=0;ryd(e)}return h};
HOOK.push((t,d)=>{
  if(t==='kill'){if(d.T.rolle==='splint'&&!d.selv){const A=AKTR.splint,x=d.x,y=d.y,dmg=d.dmg;G.zones.push({type:'tele',form:'cirkel',x,y,r:A.r,l:A.v,m:A.v,dmg:dmg*A.skade,c:[.45,.8,1],lc:0x8ad0ff,sidst(){for(let i=0;i<A.n;i++)shoot({x,y},i/A.n*TAU,5.2,dmg*A.kugle,{c:'#bfe6ff',l:1.1,s:.9,slow:1})}})}
    if(d.T.rolle==='straale')G.zones=G.zones.filter(z=>!(z.jag&&z.af===d));return}
  if(t!=='tick'||!G.p)return;const p=G.p;
  for(const z of G.zones){if(z.jag){const q=dist(z,p);if(q>.05&&!p.dead){z.x+=(p.x-z.x)/q*Math.min(q,z.jag*d);z.y+=(p.y-z.y)/q*Math.min(q,z.jag*d)}if((z.ly=(z.ly||0)-d)<=0){z.ly=.09;G.fx.push({bolt:1,x:z.x,y:z.y,x2:z.x+.01,y2:z.y,l:.14,sd:R()*9,c3:[.6,.72,1],lc:0x90a8ff})}}
    if(z.sug&&z.l>0&&!p.dead){const q=dist(z,p);if((z.ly=(z.ly||0)-d)<=0){z.ly=.3;ring(z.x,z.y,6.5,[.15,.8,.75],0x2ad8c8,5,.55)}if(q>.5&&q<9&&!(p.dash>0)&&!(p.ulT>0))step(p,(z.x-p.x)/q*z.sug*d,(z.y-p.y)/q*z.sug*d,.28)}}});

/* ---------- Bosser ---------- */
Object.assign(BOSS,{
  skipper:{aaben:{kast:1},faser:[{ned:1,t:['hug','kast','tramp','kast'],cd:1},{ned:.5,t:['kast','grave','storm','tramp'],cd:.75,sig:'Alle mand på dæk. Også dem uden ben.'}],start:'Passagerer betaler forud. Har du ikke mønt, tager jeg vejret fra dig.'},
  urulv:{aaben:{spring:1.2},faser:[{ned:1,t:['bid','storm','bid','spring'],cd:.9},{ned:.5,t:['hyl','storm2','spring','bid','spring'],cd:.65}]},
  ysra:{ // vandet styrer kampen: stå i hullet i bølgen, og løb væk fra strømmen
    faser:[{ned:1,t:['snit','boelge','vifte','boelge'],cd:1},{ned:.68,t:['malstroem','vifte','grave','boelge','snit'],cd:.85,sig:'Han sang for mig, før jeres første sten blev lagt.'},{ned:.35,t:['boelge2','malstroem','klokker','boelge2','straaler2'],cd:.65,sig:'Hør, hvor stille her er. Hør det!'}],
    start:'Du lugter af aske og klokkemetal. Hvad gjorde du ved ham?'},
  lytter:{ // den hører heltens fodtrin og svarer med ord, andre har sagt
    faser:[{ned:1,t:['fodspor','billede','leslag','tavsk'],cd:1},{ned:.7,t:['spring','fodspor','straaler','tavsk','billede'],cd:.85,sig:'"Hvem af os er dig?"'},{ned:.36,t:['stilhed','billede','fodspor','spejle','straaler2','spring'],cd:.65,sig:'"Bliv stille. Bliv her. Bliv min."'}],
    start:'"Der er du. Jeg har holdt en plads."'}});
const vand=(x,y)=>{burst({x,y},7,['#5affe0','#bffff4','#2a9a94'],3.2,30)};
function baner(e,a,v,skade){const n=[-Math.sin(a),Math.cos(a)],hul=ri(-1,1);for(let k=-3;k<=3;k++)if(k!==hul)varsl(e,{form:'linje',x:e.x-Math.cos(a)*3+n[0]*k*1.95,y:e.y-Math.sin(a)*3+n[1]*k*1.95,a,r:14,b:.92,skade,l:v});return{a,n,hul}}
function skyl(e,B){SFX.boom();shake=Math.max(shake,11);for(let k=-3;k<=3;k++)if(k!==B.hul){const x=e.x+B.n[0]*k*1.95,y=e.y+B.n[1]*k*1.95;G.fx.push({bolt:1,x:x-Math.cos(B.a)*3,y:y-Math.sin(B.a)*3,x2:x+Math.cos(B.a)*11,y2:y+Math.sin(B.a)*11,l:.4,sd:k*3+1,c3:[.15,.85,.8],lc:0x2ad8c8});for(let i=0;i<5;i++)vand(x+Math.cos(B.a)*i*2.2,y+Math.sin(B.a)*i*2.2)}}
Object.assign(TRAEK,{
  // en bølge skyller gennem salen. Der er ét hul i den
  boelge:{v:1.3,klip:'ring',start(e,g){e.bo=[baner(e,vinkel(e,g),e.wind,1.05)]},slut(e){skyl(e,e.bo[0])},aaben:.9},
  boelge2:{v:1.25,klip:'ring',start(e,g){const a=vinkel(e,g);e.bo=[baner(e,a,e.wind,1),baner(e,a+Math.PI/2,e.wind+1.05,1)]},slut(e){skyl(e,e.bo[0]);snart(e,1.05,()=>skyl(e,e.bo[1]))},aaben:1.7},
  malstroem:{v:.7,klip:'call',start(e){varsl(e,{x:e.x,y:e.y,r:AKTR.sug.r,skade:0,tynd:1})},slut(e){const A=AKTR.sug;SFX.roar&&SFX.roar();varsl(e,{x:e.x,y:e.y,r:A.r,l:A.t,skade:1.35,sug:A.kraft,c:farve(e),lc:lys(e)});e.cd=A.t+.4;e.steady=A.t}},
  // kæden kan man rulle igennem
  kast:{v:.8,klip:'slam',krav:(e,d)=>d>2.2&&d<9.5,start(e){varsl(e,{form:'linje',x:e.x,y:e.y,a:e.a,r:9.5,b:.5,skade:.9})},slut(e){const p=G.p,z={form:'linje',x:e.x,y:e.y,a:e.a,r:9.5,b:.5};SFX.boom();shake=Math.max(shake,8);for(const o of[-.08,.08])G.fx.push({bolt:1,x:e.x,y:e.y,x2:e.x+Math.cos(e.a+o*.1)*9.5,y2:e.y+Math.sin(e.a+o*.1)*9.5,l:.35,sd:o*40,c3:farve(e),lc:lys(e)});
    if(inde(z,p)&&!p.dead&&!(p.dash>0)&&!(p.ulT>0))p.push={x:-Math.cos(e.a),y:-Math.sin(e.a),t:clamp((dist(e,p)-1.8)/15,.04,.5)}}},
  hyl:{v:.8,klip:'raab',krav:e=>G.foes.filter(q=>q.hjaelp&&q.hp>0).length<4,start(e){},slut(e){SFX.roar&&SFX.roar();ring(e.x,e.y,6,farve(e),lys(e),5,.7);for(let i=0;i<3;i++){const a=e.a+1.2+i*1.9,x=e.x+Math.cos(a)*4.2,y=e.y+Math.sin(a)*4.2;if(frit(x,y)){ring(x,y,1.1,farve(e),lys(e),6,.4);kald(e,'rimulv',x,y,.6)}}}},
  // den svarer på hvert skridt: bliv i bevægelse
  fodspor:{v:.55,klip:'rain',start(e){},slut(e){for(let i=0;i<11;i++)snart(e,i*.24,()=>{const p=G.p;if(!p.dead)G.zones.push({type:'tele',form:'cirkel',x:p.x,y:p.y,r:1.1,l:.72,m:.72,dmg:e.dmg*.72,c:farve(e),lc:lys(e),af:e})});e.cd=1.6},aaben:.9},
  // et stjernebillede: fem streger, og så en eksplosion i hver spids
  billede:{v:1.2,klip:'ring',start(e,g){const a0=R()*TAU,r=4.3;e.sb=Array.from({length:5},(_,i)=>({x:g.x+Math.cos(a0+i*TAU/5)*r,y:g.y+Math.sin(a0+i*TAU/5)*r}));for(let i=0;i<5;i++){const p=e.sb[i],q=e.sb[(i+2)%5];varsl(e,{form:'linje',x:p.x,y:p.y,a:vinkel(p,q),r:dist(p,q),b:.42,skade:1})}},
    slut(e){SFX.boom();shake=Math.max(shake,8);for(let i=0;i<5;i++){const p=e.sb[i],q=e.sb[(i+2)%5];G.fx.push({bolt:1,x:p.x,y:p.y,x2:q.x,y2:q.y,l:.34,sd:i*3,c3:farve(e),lc:lys(e)});G.zones.push({type:'tele',form:'cirkel',x:p.x,y:p.y,r:1.7,l:.85,m:.85,dmg:e.dmg*.85,c:farve(e),lc:lys(e),af:e})}},aaben:1.1},
  // tre langsomme kugler. Den, der bliver ramt, mister en evne et øjeblik
  tavsk:{v:.7,klip:'fan',start(e){},slut(e){for(const i of[-1,0,1])shoot(e,e.a+i*.7,3.3,e.dmg*.45,{c:'#dfe9ff',s:2,soeg:1.3,l:4.6,ramt:tagEvne});SFX.bolt()}}});
function tagEvne(){if(harValgt('billede',1))return;const p=G.p,l=(H.slots||[]).filter(id=>id&&rank(id)&&!(p.cds[id]>0)),id=l.length?pick(l):null;if(!id)return;p.cdMax=p.cdMax||{};p.cds[id]=p.cdMax[id]=AKTR.tavs*(harValgt('billede',2)?1.5:1);say(p,'Tavs: '+SK(id).n,'#dfe9ff',20,2.5);ring(p.x,p.y,1.6,[.6,.7,1],0x90a8ff,5,.5)}

/* ---------- Den røde tråd går videre ---------- */
Object.assign(PPL,{ysra:{n:'Dronning Ysra',look:'ysra'},lytter:{n:'Lytteren',look:'lytter'},skipper:{n:'Kaptajn Rorik',look:'anker'},urulv:{n:'Fenrisungen',look:'ulv'}});
/* Edda siger det kun, når helten valgte at ringe med klokken. Så ved man, hvorfor klokken ikke er nok i resten af historien */
const KLOKKEORD='Vi ringer hver aften. Men én klokke er ikke nok mere.';
const AKT2=[
  {id:'h1',n:'Salt i brønden',a:'camp',f:0,akt:2,go:'Smag på vandet sammen med Edda',type:'talk',who:'edda',
    say:'Hør på brønden. Den plejer at tie. I nat har den skvulpet.\nSmag på vandet. Salt. Vi bor fem dage fra havet.\nStemmen talte ikke kun til os. Langt ude under vandet var der én, der sang tilbage. Nu hører hun ham ikke mere, og så kommer hun selv op for at finde ham. Vejen går gennem Slaggemarken og ned til kysten.'},
  {id:'h2',n:'Tre slukkede fyr',a:'kyst',f:0,akt:2,mund:'ysra',go:'Tænd de tre fyr på kysten',type:'touch',m:'Q_fyr',s:1.1,bliv:1,lab:'Slukket fyr',num:3,amb:4,
    ord:['Hvem tænder lys på min kyst? Er det dig, der har gjort ham tavs?','Han sang for mig hver nat i tusind år. Hvad sagde du til ham?'],
    end:['tove','Jeg kan se fyrene helt herfra. Folk er begyndt at gå væk fra vandet i stedet for ned i det.\nDer ligger en by derude. Den har ligget på bunden, siden længe før min oldemor blev født. Nu stikker tårnene op.']},
  {id:'h3',n:'Havnefogeden',a:'kyst',f:0,akt:2,pl:3,go:'Fæld Havnefogeden ved byens port',type:'bounty',k:'anker',name:'Havnefogeden',mods:['sej','magnet'],sc:1.3,hp:2.5,
    end:['ysra','Min havnefoged. Han holdt porten lukket i tre hundrede år, og det var for jeres skyld.\nKom så ned. Jeg vil se den, der har bragt tavsheden.']},
  {id:'h4',n:'De tre sluser',a:'by',f:1,akt:2,mund:'ysra',go:'Luk de tre sluser i de druknede gader',type:'touch',m:'post',s:1.5,lab:'Slusehåndtag',num:3,amb:4,
    ord:['Vandet gør ikke ondt på dem. Det holder dem sammen.','Vi ringede også med klokker engang. Så holdt vi op. Så kom havet. Tænk over det.'],
    end:['edda','Brønden er faldet en alen. Børnene danser omkring den.\nMen hørte du, hvad hun sagde? De holdt op med at ringe, og så kom havet. Det var ikke hende, der sendte det.']},
  {id:'h5',n:'Den druknede klokke',a:'by',f:2,akt:2,go:'Ring med den druknede klokke, og hold stand',type:'hold',m:'klokke',s:.5,lab:'Den druknede klokke',sec:30,
    end:['ysra','Den klang. Jeg havde glemt den klang.\nKom op i min sal, og sig det til mig selv. Hvorfor måtte han ikke tale mere?']},
  {id:'h6',n:'Dronningen under havet',a:'by',f:3,akt:2,go:'Fæld Dronning Ysra',type:'boss',k:'ysra',
    end:['ysra','Han bad ikke om at måtte sove. Han larmede. Det var for jeres skyld.\nHan ville have en mund, så han kunne råbe højere. Noget var begyndt at lytte.\nDer er noget i nord, som lytter. Det kan kun finde den, der er alene. Så længe han talte, og jeg sang, og I ringede, kunne det ikke skelne os fra hinanden.\nNu er her helt stille. Hør selv. Det er ikke en god stilhed.'],
      valg:{who:'edda',n:'Havets krone',get t(){return(H&&H.ch&&H.ch.m9==='ring'?KLOKKEORD+'\n':'')+this.t0},t0:'Du har hendes krone med. Den drypper stadig.\nHavet vil altid have en, der bærer den. Det behøver ikke være dig.',o:[
      ['Giv havet kronen tilbage','hav','Kronen synker, og for første gang i tusind år går tidevandet ud til tiden. De druknede lægger sig ned, én efter én.\nHavets fred: +3 liv i sekundet for altid.'],['Behold kronen','krone','Den passer. Det er næsten det værste ved den.\nHavets magt: +8 % skade og +20 mana for altid.']]}}];
const AKT3=[
  {id:'i1',n:'Solen, der blev væk',a:'camp',f:0,akt:3,go:'Tal med Broder Aske om mørket',type:'talk',who:'aske',
    say:'Solen stod ikke op i morges. Jeg har siddet hele natten med vores gamle salmebog.\n"Syng, til det bliver lyst. Syng, hvis du er alene. Den hører dem, der tier." Vi har sunget det forkert i tusind år. Det er ikke en salme. Det er en advarsel.\nDen tog solen. I mørke går folk hver for sig, og så er de nemme at finde.\nGå mod nord, forbi kysten. Der står et tårn derude, som ingen har bygget.'},
  {id:'i2',n:'De frosne klokker',a:'vidde',f:0,akt:3,mund:'lytter',go:'Ring med de tre frosne klokker på Hvidvidden',type:'touch',m:'Q_frostklokke',s:1.05,bliv:1,klang:1,lab:'Frossen klokke',num:3,amb:4,
    ord:['"Hvorfor hvisker du ikke tilbage? Alle de andre gjorde det."','"Så er vi alene hernede."'],
    end:['tove','Vi kan høre klokkerne helt hertil. Alle ringer med, hvad de har. Gryder, spande, Broks hammer.\nDet er den værste musik, jeg har hørt. Den bliver ved, til du er hjemme.']},
  {id:'i3',n:'Stjernetyderen',a:'vidde',f:0,akt:3,pl:3,go:'Fæld Stjernetyder Ormhild på Hvidvidden',type:'bounty',k:'praest',name:'Stjernetyder Ormhild',mods:['regn','skjold'],sc:1.45,hp:3.2,
    end:['lytter','"Vi ville bare vide, om der var nogen derude." Det sagde hun, den første nat.\nHun talte ikke til mig. Men jeg hørte det.']},
  {id:'i4',n:'Linserne',a:'taarn',f:1,akt:3,mund:'lytter',go:'Vend de tre linser væk fra jorden',type:'touch',m:'Q_linse',s:1.05,lab:'Stjernelinse',num:3,amb:4,
    ord:['"Når du går ned, så tæl trinene. Når du går op, så lad være."','"Jeg savner at høre klokken."'],
    end:['edda','Den sagde mine egne ord til dig. Dem sagde jeg ved bålet for en uge siden.\nDen har hørt alt, hvad vi har sagt til hinanden. Så lad den også høre det her: Vi er stadig mange.']},
  {id:'i5',n:'Uret i skyerne',a:'taarn',f:2,akt:3,go:'Træk stjerneuret op, og hold stand',type:'hold',m:'Q_ringkort',s:1.35,lab:'Stjerneuret',sec:32,
    end:['aske','Solen! Det er kun en stribe, men den er der. Børnene står på taget og råber til den.\nTårnet er kortere nu. Den sidste etage er den, hvor den selv bor.']},
  {id:'i6',n:'Lytteren',a:'taarn',f:3,akt:3,go:'Få Lytteren til at lukke ørerne',type:'boss',k:'lytter',
    end:['lytter','"Er der nogen?"\nDet var det første, jeg sagde, og det var mine egne ord. Ingen svarede. Så begyndte jeg at lytte.\nI var så mange på én gang. Jeg ville bare høre jer én ad gangen.'],
      valg:{who:'edda',n:'Den, der lyttede',t:'Så det var alt. Noget, der råbte ud i mørket og aldrig fik svar.\nDet lytter stadig, meget svagt. Hvad vil du sige til det?',o:[
      ['Fortæl den en historie','fortael','Du sætter dig ved bålet og begynder forfra: Klokken i Askeklostret har ringet hver nat i tusind år. Langt mod nord er der nogen, der holder vejret for at høre resten.\nEn, der lytter: +15 % erfaring og +20 % chance for sjældne fund for altid.'],
      ['Sig ingenting','tavshed','Du siger ikke noget. Efter lang tid lukker det sig som et øje. Natten over Askeporten er igen kun en nat.\nStilhedens styrke: +10 % skade og +4 % kritisk chance for altid.']]}}];
STORY.push(...AKT2,...AKT3);
Object.assign(GIFT,{hav:{reg:3},krone:{ed:8,mp:20},fortael:{mf:20},tavshed:{ed:10,crit:4}});
const xpAkt=window.xpBonus;window.xpBonus=()=>xpAkt()*(H.ch&&H.ch.i6==='fortael'?1.15:1);
KENDT.push(['h1','En dronning under havet sang med Stemmen hver nat i tusind år. Nu er den tavs, og hun leder efter grunden.','Dronning Ysra'],['h4','Byen holdt op med at ringe med sine klokker. Så kom havet. Det var ikke hende, der sendte det.','Dronning Ysra'],
  ['h6','Den kan kun finde den, der er alene. Stemmen, dronningen og klokkerne larmede for at gemme os alle sammen.','Lytteren'],['i2','Den har ingen egne ord. Den gentager kun det, den har hørt andre sige.','Lytteren'],['i5','Den bor øverst i tårnet, og den har hørt alt, hvad I har sagt ved bålet.','Lytteren'],['i6','Den råbte engang ud i mørket, og ingen svarede. Nu venter den på, hvad du vil sige.','Lytteren']);
SIDE.push(
  {id:'y8',who:'ylva',open:'kyst',n:'Told',t:'Der ligger tre kister på kysten, som aldrig blev fortoldet. Jeg vil gerne rette op på den fejl.',type:'touch',a:'kyst',f:0,m:'chest',lab:'Ufortoldet kiste',go:'Find de ufortoldede kister',num:3,amb:3,r:{gold:320,item:it(2)},d:'Fuldt lovligt nu. Næsten.'},
  {id:'b8',who:'brok',open:'kyst',n:'Skibsnagler',t:'De druknede har nagler i støvlerne. Det er godt jern, som har været under vand i hundrede år. Skaf mig otte.',type:'drop',k:'druknet',item:'skibsnagle',go:'Tag skibsnagler fra de druknede',num:8,ch:.6,r:{up:1,gold:220},d:'Det ruster ikke mere. Det har rustet færdig.'},
  {id:'e6',who:'edda',open:'kyst',n:'Forsangersken',t:'Der er én, der synger for de andre under vandet. Hun synger rent. Det er derfor, de følger hende ned.',type:'bounty',a:'by',f:0,k:'sirene',name:'Forsangersken',mods:['hurtig','mangfold'],r:{item:it(3),gem:1},d:'Nu synger de hver sin melodi. Det er meget bedre.'},
  {id:'t10',who:'tove',open:'vidde',n:'Den, der gik forrest',t:'Hver flok har en, der går forrest. Jeg har jaget den ulv i elleve vintre. Jeg er for gammel til sneen nu.',type:'bounty',a:'vidde',f:0,k:'rimulv',name:'Elleve Vintre',mods:['hurtig','frost','genfoedt'],sc:1.6,hp:4,r:{item:it(3),gold:260},d:'Hun var smuk, ikke? Sig, at hun var smuk.'},
  {id:'b9',who:'brok',open:'vidde',n:'Is i essen',t:'Jeg har hørt, at isgolemer har en kerne, der ikke kan smelte. Jeg vil se, hvem der giver op først. Den eller min esse.',type:'drop',k:'isgolem',item:'iskerne',go:'Tag iskerner fra isgolemer',num:4,ch:.8,r:{gem:3,gold:300},d:'Uafgjort. Det er første gang.'},
  {id:'a5',who:'aske',open:'vidde',n:'De, der gik først',t:'En lille flok munke gik mod nord for at finde solen. Det er længe siden. Læg en hånd på dem, hvis du ser dem.',type:'touch',a:'vidde',f:0,m:'bones',s:1.2,lab:'En frossen munk',go:'Find munkene i sneen',num:4,amb:2,r:{sp:1,gold:200},d:'De var kun en dagsrejse fra tårnet. Tak, fordi du gik resten af vejen.'});
Object.assign(Q,Object.fromEntries([...STORY,...SIDE].map(q=>[q.id,q])));

/* det, Ysra og Lytteren siger undervejs. Hver linje høres én gang */
const AKTSIG={kyst:['ysra','Det var her, han plejede at svare mig. Nu er der kun måger.'],vrag:['ysra','Rorik sejlede ud for at finde ham. Han leder stadig.'],by:['ysra','Tør dine fødder. Her boede fire tusind.'],
  vidde:['lytter','"Kom ind. Det er kun regnen."'],ulvehi:['lytter','"Stille. Den hører os."'],taarn:['lytter','"Hallo? Hallo?"']};
const AKTFALD={ysra:['Læg dig ned. Vandet bærer dig.','Du kan blive her. Her er plads til alle.','Endnu en, der tier.'],lytter:['"Mor? Er det dig?"','"Det var ikke meningen, at det skulle være sådan."','"Læg dig ned. Jeg skal nok sige det til dem deroppe."']};
const aktMund=()=>{const n=AREAS[landAf(G.area)]&&(AREAS[G.area].akt||AREAS[landAf(G.area)].akt);return n===2&&!qdone('h6')?'ysra':n===3&&!qdone('i6')?'lytter':''};
HOOK.push(t=>{if(!H||!G.p||!storyOn())return;
  if(t==='enter'&&G.f===0&&AKTSIG[G.area]&&aktMund()){const[m,s]=AKTSIG[G.area],id='sted-'+G.area;H.hoert=H.hoert||{};if(!H.hoert[id]){H.hoert[id]=1;later(4,()=>tale(PPL[m].n,m,s))}}
  if(t==='die'&&aktMund()){const m=aktMund();tale(PPL[m].n,m,AKTFALD[m][(H.deaths||0)%3],1)}});

/* ---------- Bytte og kræfter ---------- */
Object.assign(POW,{flod:'Hvert femte slag sender en bølge ud foran dig, som skubber alle væk.',ekko:'Et halvt sekund efter hver evne slår et ekko ned, dér hvor du stod.',ankerkaede:'Når du parerer, trækker kæder alle fjender i nærheden ind til dig.'});
UNI.push({k:'w',c:'blade',n:'Ysras tidevand',s:{dmg:12,ed:46,as:12,leech:2},pw:'flod',lv:19,from:'ysra'},{k:'w',c:'heavy',n:'Havnefogedens anker',s:{dmg:15,ed:50,vit:14,str:10},pw:'ankerkaede',lv:19,from:'ysra'},{k:'w',c:'staff',n:'Trefork af koral',s:{dmg:12,ed:47,ene:14,mp:35},pw:'flod',lv:19,from:'ysra'},{k:'w',c:'scythe',n:'Den, der høster havet',s:{dmg:12,ed:47,ene:12,leech:3},pw:'flod',lv:19,from:'ysra'},{k:'w',c:'bow',n:'Harpens sidste streng',s:{dmg:11,ed:45,dex:14,as:10},pw:'flod',lv:19,from:'ysra'},
  {k:'w',c:'blade',n:'To skår af natten',s:{dmg:15,ed:56,crit:10,cdm:30},pw:'ekko',lv:25,from:'lytter'},{k:'w',c:'heavy',n:'Det sidste klokkeslag',s:{dmg:19,ed:60,str:16,vit:12},pw:'ekko',lv:25,from:'lytter'},{k:'w',c:'staff',n:'Stjernetyderens stav',s:{dmg:15,ed:57,cdr:10,sk:1},pw:'ekko',lv:25,from:'lytter'},{k:'w',c:'scythe',n:'Den tavse måne',s:{dmg:15,ed:57,ene:16,cdr:8},pw:'ekko',lv:25,from:'lytter'},{k:'w',c:'bow',n:'Buen, der lytter',s:{dmg:14,ed:55,dex:16,crit:8},pw:'ekko',lv:25,from:'lytter'},
  {k:'h',n:'Dykkerens hjelm',s:{arm:30,hp:90,reg:4},pw:'flod',lv:18},{k:'g',n:'Rebslagerens greb',s:{arm:24,ed:20,vit:12},pw:'ankerkaede',lv:18},{k:'b',n:'Rimulvens poter',s:{arm:22,ms:14,as:8,dodge:5},pw:'freeze',lv:22},{k:'r',n:'Ringen, der svarer',s:{cdr:8,ed:16,mp:30},pw:'ekko',lv:23},{k:'m',n:'Stjernetyderens øje',s:{sk:1,crit:7,mf:30},pw:'nova',lv:24});
const S_flod=()=>{const p=G.p,A=AKTR.flod,c=[.15,.85,.8];SFX.boom();G.fx.push({bolt:1,x:p.x,y:p.y,x2:p.x+Math.cos(p.a)*A.r,y2:p.y+Math.sin(p.a)*A.r,l:.3,sd:R()*9,c3:c,lc:0x2ad8c8});for(let i=1;i<4;i++)vand(p.x+Math.cos(p.a)*i*1.3,p.y+Math.sin(p.a)*i*1.3);crush(p.x+Math.cos(p.a)*2,p.y+Math.sin(p.a)*2,2);
  for(const e of[...G.foes])if(e.hp>0&&inde({form:'linje',x:p.x,y:p.y,a:p.a,r:A.r,b:A.b},e,e.T.r))hitFoe(e,A.mul,Math.cos(p.a)*1.6,Math.sin(p.a)*1.6,{ally:1,w:1.8})};
HOOK.push((t,d)=>{if(!G.p||!S||!S.pw||t==='tick')return;const p=G.p;
  if(t==='comboHit'&&S.pw.has('flod')){p.flodN=(p.flodN||0)+1;if(p.flodN%AKTR.flod.hver===0&&every('flod',.5))S_flod()}
  if(t==='skill'&&S.pw.has('ekko')&&every('ekko',.35)){const x=p.x,y=p.y,A=AKTR.ekko;G.acts.push({t:A.t,f(){ring(x,y,A.r,[.55,.68,1],0x90a8ff,1,.45);SFX.boom();for(const e of[...G.foes])if(e.hp>0&&dist(e,{x,y})<A.r+e.T.r)hitFoe(e,A.mul,0,0,{ally:1,w:1.2})}})}
  if(t==='parry'&&S.pw.has('ankerkaede'))for(const e of G.foes)if(e.hp>0&&!e.boss&&dist(e,p)<AKTR.ankerkaede.r&&los(p,e)){const a=vinkel(e,p),l=Math.max(0,dist(e,p)-1.4),n=Math.ceil(l/.2);G.fx.push({bolt:1,x:p.x,y:p.y,x2:e.x,y2:e.y,l:.25,sd:R()*9,c3:[.3,.8,.8],lc:0x4ad0c8});for(let i=0;i<n;i++)step(e,Math.cos(a)*l/n,Math.sin(a)*l/n,.3);e.wind=0;e.stag=Math.max(e.stag,.5)}});

/* ---------- Monsterbog, sjældne væsner og følgesvendenes ord ---------- */
Object.assign(BOG,{
  druknet:['let','Den gik i land for at finde nogen at holde i hånden.','Får den fat i dig, bliver du langsom. Slå først, eller rul fri.'],
  krabbe:['tung','Den har boet i en rustning. Nu er den en rustning.','Skallen holder til det meste. Et tungt slag eller en parade vender den om på ryggen.'],
  sirene:['sjaelden','Hun synger om et sted, der er varmt. Det passer ikke.','Ringen viser, hvor langt sangen når. Rul, når den lukker sig, så slipper den dig.'],
  anker:['tung','Han kastede anker, da skibet sank. Han har ikke sluppet det siden.','Kæden flyver i en lige linje. Gå til siden, eller rul igennem den.'],
  rimulv:['let','Flokken jager i en ring. Den, du ser, er ikke den, der springer.','Kommer mange på én gang, men tåler ikke meget.'],
  isgolem:['tung','En gletsjer, der huskede, at den engang var en mand.','Når den falder, springer den i stykker. Gå væk fra ringen.'],
  praest:['sjaelden','Han peger på en stjerne, og stjernen ser ned.','Lyset følger efter dig, men det er langsommere, end du er.'],
  skipper:['herre','Kaptajn Rorik har aldrig indrømmet, at Morgenrøden sank.','Rul gennem kæden. Lader du den ramme, står du lige foran ham.'],
  urulv:['herre','Den er kun en unge. Ingen har fundet moderen.','Løber den ind i en mur, har du god tid.'],
  ysra:['herre','Dronning Ysra regerede en by. Så regerede hun en havbund.','Der er altid ét hul i bølgen. Find det, før du slår.'],
  lytter:['herre','Den har hørt alt, hvad der nogensinde er sagt. Ingen har sagt noget til den.','Den slår dér, hvor du lige har stået. Bliv aldrig stående.']});
Object.assign(SJAELDNE,{perle:{n:'Perlekongen',k:'krabbe',mods:['helende','sej'],sc:1.75,farve:[1,.86,.7,.45],omr:['kyst','by'],ord:'Han har samlet på dem hele livet. Den sidste er han selv.'},
  fimbul:{n:'Fimbul',k:'rimulv',mods:['hurtig','frost','mangfold'],sc:1.7,farve:[.75,.9,1,.55],omr:['vidde','ulvehi'],ord:'Vinteren, før den blev til en årstid.'}});
for(const[k,o]of Object.entries({
  asger:{kyst:'Rustning og saltvand. Det bliver en dyr tur.',by:'De har stadig fane på tårnet. Den hænger opad i vandet.',vidde:'Jeg har sovet i sne før. Det gør man kun én gang.',taarn:'Hvem bygger et tårn uden dør? Åh. Der er døren.'},
  thyra:{kyst:'Havet tog dem og gav dem igen. Det kender jeg godt.',by:'Ingen af dem husker deres navn. Jeg har prøvet at spørge.',vidde:'Kulden kan jeg ikke mærke. Det er næsten det værste.',taarn:'Tal lavt. Nej. Tal højt. Hele tiden.'},
  mads:{kyst:'Her plejede vi at velsigne bådene.',by:'Se, de havde et kapel. Bænkene er fulde.',vidde:'Lad os synge. Jeg mener det. Nu.',taarn:'Der står noget på væggen. Det er alt, hvad jeg har sagt i dag.'},
  noegle:{kyst:'(Den prøver at skræmme en krabbe. Krabben vinder.)',by:'(Den går på loftet, hvor der er tørt.)',vidde:'Klik. (Den er kravlet ind under din kappe.)',taarn:'(Den siger ingenting. Det gør den ellers altid.)'}}))Object.assign(SVENDE[k].ord,o);
/* de nye fjender dukker også op i revner og langt nede i Det endeløse dyb */
RMIX.push(['druknet','druknet','krabbe','sirene'],['rimulv','rimulv','praest','isgolem']);
const floorA=floorOf;floorOf=(a,f)=>{const F=floorA(a,f);if(a==='dyb'&&f>=16)F.mix=[...F.mix.slice(f%4),...[['druknet','krabbe','sirene'],['rimulv','rimulv','praest'],['anker','druknet','isgolem']][f%3]];return F};
