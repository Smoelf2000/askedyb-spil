/* Askedyb: alt indhold og al balance. Tal kan ændres her uden at røre resten. */
'use strict';
/* Spillets navn, som det står på forsiden og i slutningen. Skiftes det, så ret også index.html, en.js, og app/. De tekniske navne askedyb2 bliver */
const SPILNAVN='DREADKNELL';
/* ---------- Temaer (farver på afgrund, ild og sten) ---------- */
const THEMES={
  camp:{murtop:['sten2','sten2_b'],fog:[.032,.1,.115],warm:[1,.5,.2],amb:[.056,.068,.085],floor:[.95,.95,.87],wall:[.9,.95,.9],fall:[.42,.85,.9],mote:[[1,.45,.12],[.2,.6,.7]]},
  kloster:{fog:[.032,.1,.112],warm:[1,.47,.18],amb:[.042,.056,.072],floor:[.92,.95,.88],wall:[.88,.95,.9],fall:[.42,.85,.9],mote:[[1,.4,.1],[.1,.35,.4]]},
  glod:{fog:[.2,.045,.012],warm:[1,.4,.12],amb:[.075,.052,.05],floor:[.86,.74,.7],wall:[.82,.7,.66],fall:[1.6,.62,.16],mote:[[1,.35,.06],[1,.55,.15]],lava:1},
  dyb:{fog:[.075,.03,.17],warm:[.62,.36,1],amb:[.065,.055,.1],floor:[.82,.8,.95],wall:[.8,.78,.95],fall:[.7,.45,1.2],mote:[[.6,.25,1],[.2,.4,1]]}};

/* ---------- Fjender ---------- */
const FOES={
  skel:{n:'Sjæleløs',ro:2.6,hp:26,dmg:8,spd:2.1,r:.32,reach:1.15,wind:.45,cd:1.1,xp:12,gore:['#cdbb98','#8a4dff']},
  imp:{n:'Glødeedderkop',ro:1.2,hp:15,dmg:5,spd:3.1,r:.34,reach:1.05,wind:.3,cd:.9,xp:8,gore:['#ff7a20','#5a1c10']},
  cult:{n:'Kultist',ro:1.8,hp:22,dmg:9,spd:1.6,r:.32,reach:6.5,range:1,keep:4.4,wind:.6,cd:2.3,xp:15,gore:['#6b3a78','#b07bff']},
  archer:{n:'Gravskytte',ro:1.8,hp:20,dmg:9,spd:1.9,r:.32,reach:7.5,range:1,keep:5.5,wind:.75,cd:1.9,xp:15,gore:['#cdbb98','#8c7a5c']},
  wraith:{n:'Klagegenfærd',rolle:'svind',ro:2.2,hp:24,dmg:9,spd:2.7,r:.32,reach:1.1,wind:.4,cd:1.2,xp:16,fly:1,gore:['#5affc0','#2a6a60']},
  brute:{n:'Gravvogter',ro:7,hp:92,dmg:20,spd:1.4,r:.52,reach:1.6,wind:.85,cd:1.7,xp:38,slam:1.8,heavy:1,gore:['#94876f','#2a9dff']},
  golem:{n:'Smeltegolem',ro:8,hp:120,dmg:23,spd:1.2,r:.55,reach:1.7,wind:.95,cd:1.8,xp:46,slam:2,heavy:1,gore:['#3a302d','#ff6a1a']},
  // fjender med en opgave (reglerne står i fjender.js). ny er figuren i det nye look, look er den gamle
  aander:{n:'Dødemaner',look:'cult',ny:'aander',tint:[.2,.5,.3,.7],rolle:'maner',ro:2,hp:30,dmg:8,spd:1.6,r:.32,reach:6.2,range:1,keep:5,wind:.7,cd:2.6,xp:24,gore:['#3a6a4a','#7affb0']},
  vaern:{n:'Skjolddrager',look:'skel',ny:'vaern',rolle:'skjold',modig:1,ro:5,hp:44,dmg:10,spd:1.7,r:.36,reach:1.2,wind:.55,cd:1.5,xp:22,gore:['#cdbb98','#6a4b38']},
  jager:{n:'Gravløber',look:'skel',ny:'jager',tint:[.7,.2,.14,.45],rolle:'jager',ro:2.4,hp:24,dmg:9,spd:2.8,r:.32,reach:1.1,wind:.35,cd:1.1,xp:17,gore:['#cdbb98','#a02a20']},
  byld:{n:'Slaggebarn',look:'golem',ny:'byld',sc:.52,rolle:'byld',ro:9,hp:17,dmg:12,spd:2.9,r:.3,reach:.4,wind:.3,cd:1,xp:14,gore:['#ff7a20','#3a302d']},
  sanger:{n:'Klagesanger',look:'cult',ny:'sanger',tint:[.7,.52,.16,.6],rolle:'sang',ro:2,hp:28,dmg:7,spd:1.6,r:.32,reach:6.5,range:1,keep:5.6,wind:.7,cd:3,xp:24,gore:['#c7a24a','#5a3a12']},
  tyv:{n:'Skattetyven',look:'imp',tint:[1,.72,.2,.75],sc:1.25,modig:1,ro:3,hp:62,dmg:0,spd:4.7,r:.34,reach:1,wind:.3,cd:9,xp:40,gore:['#ffd75e','#8a6a1c']},
  boss:{n:'Abbed Morvar',ro:34,hp:2700,dmg:22,spd:1.6,r:.75,reach:2.3,wind:.9,cd:1.4,xp:260,boss:1,slam:2.6,gore:['#b07bff','#cdbb98']},
  demon:{n:'Kharn Smeltefyrste',ro:36,hp:2900,dmg:26,spd:1.7,r:.85,reach:2.5,wind:.9,cd:1.3,xp:420,boss:1,slam:2.9,fc:[1,.35,.06],lc:0xff5a1a,gore:['#ff6a1a','#3d1f1a']},
  stemme:{n:'Stemmen i dybet',ro:40,hp:3500,dmg:28,spd:2.1,r:.8,reach:2.3,wind:.85,cd:1.2,xp:520,boss:1,slam:2.8,gore:['#b07bff','#2a1450']},
  // herrer over de korte dungeons
  moder:{n:'Æggemoderen',look:'imp',sc:2.5,ro:24,hp:1500,dmg:17,spd:2,r:.95,reach:2.4,wind:.8,cd:1.3,xp:170,boss:1,lille:1,fc:[1,.45,.1],lc:0xff6a1a,gore:['#ff7a20','#5a1c10']},
  hald:{n:'Kong Hald',look:'brute',sc:1.22,ro:30,hp:1800,dmg:20,spd:1.6,r:.7,reach:2.2,wind:.9,cd:1.35,xp:210,boss:1,lille:1,fc:[.25,.6,1],lc:0x3a8cff,gore:['#94876f','#2a9dff']},
  skygge:{n:'Skyggen af dig',look:'weaver',sc:1.12,tint:[.12,.05,.3,.8],ro:22,hp:1300,dmg:18,spd:3,r:.4,reach:1.8,wind:.6,cd:1,xp:230,boss:1,lille:1,gore:['#8a4dff','#1a0f2e']}};
const MODS={hurtig:['Lynhurtig',{spd:1.45,cd:.65}],staerk:['Knusende',{dmg:1.45}],sej:['Ubøjelig',{hp:1.6}],ild:['Brændende',{},'#ff8a3a'],frost:['Frostbidt',{},'#7fc4ff'],vamp:['Blodsugende',{},'#ff5a6a'],lyn:['Tordnende',{},'#9ad0ff'],skjold:['Skærmet',{hp:.9},'#7ab8ff'],spring:['Flygtig',{},'#b07bff'],brag:['Sprængfarlig',{},'#ff8a3a'],
  straale:['Strålende',{},'#ffe08a'],sump:['Giftig',{},'#8be04a'],magnet:['Dragende',{},'#c05bff'],mangfold:['Mangfoldig',{hp:.85},'#9adfff'],helende:['Helende',{},'#5dff9a'],opild:['Opildnende',{},'#ffcf5a'],genfoedt:['Genfødt',{hp:.8},'#ff9ad0'],regn:['Regnende',{},'#ff7a4a'],laenket:['Lænket',{},'#cfd6e4']};
/* Udvalgte kommer på tre måder: én alene i en flok, en hel flok med samme kraft, eller en anfører med navn og flere kræfter.
   Kræfternes tal: v er varslet, cd er ventetid, skade ganges på fjendens slag */
/* Revner: små dungeons, der er nye hver gang. trin er stenen i lejren, hvor hvert trin er et niveau sværere. hurtig: tider i sekunder og hvor mange trin man springer */
const REVNE={fra:6,grund:9,rum:[6,5],hurtig:[[180,3],[300,2],[1e9,1]],liv:3.2,skade:1.15,sc:1.75,stoev:[4,1],belob:55,
  sten:{cd:4.2,n:3,v:1.1,r:1.35,skade:.55,fjender:.18},tyve:2};
const UDV={flok:.3,flokFra:3,anf:.26,anfFra:7,flokLiv:.42,flokAntal:[3,4],anfLiv:1.55,anfSkade:1.12,anfSc:1.42,krefter:[[1,1],[9,2],[18,3]],naer:11,
  straale:{cd:6.5,n:7,hver:.36,v:.85,r:5.2,b:.38,drej:.46,skade:.8},sump:{hver:.75,r:1,l:4.5,skade:.22,max:8},magnet:{cd:6,v:.8,r:6.5,traek:3.4},mangfold:{ved:.55,n:2,liv:.22},helende:{cd:3.4,r:5,del:.12},opild:{r:4.6},
  genfoedt:{t:1.5,liv:.45},regn:{cd:4.8,n:4,v:1,r:1.15,spred:2.2,skade:1.1},laenket:{r:7,b:.45,skade:.55,hver:.55}};
const ANFN=['Ulkar','Morrod','Skarn','Veth','Gruul','Ymra','Osk','Drevna','Harg','Nidd','Torsk','Velda','Brann','Isgrim','Ravna','Kettil','Sigrun','Holm','Aske-Ane','Bodil','Grim','Tyra','Orm','Runa'];
const ANFT=['Knogletand','Stenhjerte','Ravneklo','Asketunge','Blodskæg','Nattesang','Kædebryder','Gravøje','Ormebid','Frostånd','Lysslukker','Klokkedøv','Halvhoved','Sjælebid','Jernlunge','Tusindsår','Mosefod','Tågegænger','Benknuser','Sidstebørn'];

/* ---------- Områder ---------- */
const AREAS={
  camp:{n:'Askeporten',theme:'camp',safe:1,d:'Den sidste lejr før dybet.'},
  kloster:{n:'Askeklostret',theme:'kloster',boss:'boss',d:'Brændte ruiner over vandfaldene.',floors:[
    {n:'De knuste haller',lv:5,rooms:6,mix:['skel','skel','imp','imp','imp','cult']},{n:'Vandfaldsbroen',lv:6,rooms:7,mix:['skel','skel','imp','cult','archer','brute']},{n:'Klagegangen',lv:7,rooms:7,mix:['skel','wraith','imp','cult','archer','brute']},{n:'Abbedens krypt',lv:8,rooms:5,mix:['skel','wraith','cult','brute'],boss:1}]},
  glod:{n:'Glødedybet',theme:'glod',boss:'demon',need:'kloster',d:'Smedjen under verden.',floors:[
    {n:'Slaggebroerne',lv:13,rooms:7,mix:['imp','imp','imp','archer','golem','skel']},{n:'Essen',lv:14,rooms:7,mix:['imp','imp','cult','golem','archer','wraith']},{n:'Lænkeværket',lv:15,rooms:8,mix:['imp','cult','golem','brute','archer']},{n:'Smeltetronen',lv:16,rooms:5,mix:['imp','golem','cult'],boss:1}]},
  hjerte:{n:'Klokkens bund',theme:'dyb',boss:'stemme',need:'glod',d:'Her begyndte det.',floors:[{n:'Klokkens bund',lv:17,rooms:4,mix:['wraith','cult','skel','archer'],boss:1}]},
  dyb:{n:'Det endeløse dyb',theme:'dyb',endless:1,d:'Ingen historie, ingen bund. Hver etage er sværere og giver bedre bytte.'}};
/* de former, en etage kan have, foruden rum og gange. Tegnes i revner.js */
const DYBFORM=[0,'grotte','ring',0,0,'oeer','labyrint','sal',0,0];
const DYBMIX=['skel','imp','imp','cult','archer','wraith','brute','golem'];
function floorOf(a,f){if(a==='camp')return{n:'Askeporten',lv:1};if(a==='bane')return{n:'Prøvebanen',lv:H?H.lvl:1,rooms:1,mix:['skel','imp','cult']};if(a!=='dyb'){const q=AREAS[a].floors[f];return{...q,boss:q.boss?AREAS[a].boss:0}}const b=(f+1)%5===0,s=[...DYBMIX.slice(0,Math.min(8,4+f))];return{n:'Etage '+(f+1),lv:1+Math.round(f*1.05),rooms:b?5:6+Math.min(2,f>>2),mix:s,form:DYBFORM[f%10],boss:b?((f+1)%10===0?'demon':'boss'):0}}
const HPM=l=>1.15*(1+.5*(l-1)+.11*(l-1)**2),DMM=l=>1.55*(1+.34*(l-1)+.034*(l-1)**2),DMB=l=>1.55*(1+.29*(l-1)+.022*(l-1)**2),XPM=l=>1+.42*(l-1),NEED=l=>Math.round(50*Math.pow(l,1.65));
/* KRAV er den erfaring, der skal til for at forlade et niveau. NEED er målestokken, belønninger regnes i, og den røres ikke.
   NIVT er farten: [til og med niveau, så mange gange NEED koster et niveau]. De første tre er hurtige, så begyndelsen er fuld af belønninger, og niveau 10 kommer omkring Abbed Morvar, hvor den gratis del slutter. Fra SENT.fra ganges også med SENT.krav, så 30 til 40 tager omtrent lige så lang tid som 1 til 30. Mål med tools/niveautid.js.
   Ændres tallene, skal save.js have et trin, så en helt, der er i gang, beholder sit stykke af vejen til næste niveau */
const NIVT=[[3,1],[4,1.4],[5,2],[9,3.2],[29,2.2],[99,1.5]],nivFart=l=>NIVT.find(q=>l<=q[0])[1],SENT={fra:30,krav:4.2},KRAV=l=>Math.round(NEED(l)*nivFart(l)*(l<SENT.fra?1:SENT.krav));

/* ---------- Ikoner til evner (24x24) ---------- */
const IC={
  rune:'<path fill-rule="evenodd" d="M8 2h8l4 6-1.500 10L14 22H8l-4-6L5.500 6zM10 6v12h2v-4.500l3.500-3L12 7.500V6zm2 3.500l1 1-1 1z"/>',
  laas:'<path d="M7 10V7a5 5 0 0 1 10 0v3h2v11H5V10zm2.500 0h5V7a2.500 2.500 0 0 0-5 0zM11 14v4h2v-4z"/>',
  portal:'<path d="M5 22V11a7 7 0 0 1 14 0v11h-2.500V11a4.500 4.500 0 0 0-9 0v11zM12 9l4 5h-2.500v6h-3v-6H8z"/>',
  spin:'<path d="M12 2a10 10 0 0 1 9.800 8c-2-3.500-5-5-8.300-4.700C9 5.700 6.500 9 7 12.500c.4 3 3 4.700 5.500 4.300 2-.3 3.200-1.900 3-3.600-.2-1.400-1.400-2.300-2.700-2.100 2.300-1.500 5.200.1 5.400 3 .3 3.600-2.800 6.700-6.700 6.900C5.900 21.300 2 17 2 12A10 10 0 0 1 12 2z"/>',
  knives:'<path d="M3 21l2-5L15 4l2 2L7 18zM9 21l2-4 8-9 2 2-8 8zM3 13l1-4 6-7 2 2-6 7z"/>',
  leap:'<path d="M15 3a2 2 0 1 1-.1 4zM9 8l5-1 3 4 4 1-1 2-5-1-1.500-1.500L12 15l4 3-1 5-2-.5.500-3.500-5-3-3 4-4 1-.5-2 3-1zM1 9h5v1.500H1zM2 13h4v1.500H2z"/>',
  nova:'<path d="M12 1l2.200 6.800L21 5l-3.500 6L23 13l-6.400 1.500L18 21l-5-4-4 5-.5-6.500L2 17l4-5-5-4 6.500.5L8 2l3.500 4z"/>',
  twin:'<path d="M8 3a3 3 0 1 1-.1 6zM3 21c0-7 1-11 5-11s5 4 5 11z"/><path opacity=".5" d="M16 5a3 3 0 1 1-.1 6zM12.500 12c5-2 8.500 2 8.500 10h-6.500c0-4-.5-7-2-10z"/>',
  storm:'<path d="M3 5h18l-2 3H5zM5 10h14l-2 3H7zM8 15h9l-2 3h-5zM10.500 20h4l-2 3z"/>',
  bash:'<path d="M12 2l8 3v6c0 6-4 9-8 11-4-2-8-5-8-11V5zm0 4l-4 1.500V11c0 3 2 5 4 6.500 2-1.500 4-3.500 4-6.500V7.500z"/>',
  fire:'<path d="M12 1c1 5 8 7 8 14a8 8 0 0 1-16 0c0-4 3-5 3-9 2 1 3 2 3 4 2-2 3-5 2-9zm0 12c0 2-3 3-3 5a3 3 0 0 0 6 0c0-2-3-3-3-5z"/>',
  hammer:'<path d="M4 3h13v4l3 1-3 2v2h-5v10H9V12H4z"/>',
  charge:'<path d="M2 11h9V6l11 6-11 6v-5H2zM2 7h6v1.500H2zM2 15.500h6V17H2z"/>',
  shout:'<path d="M3 9h4l7-5v16l-7-5H3zM16 8c2.500 2 2.500 6 0 8zM18.500 5c5 4 5 10 0 14l-1-1.500c3.500-3 3.500-8 0-11z"/>',
  sun:'<path d="M12 6.500a5.500 5.500 0 1 1-.1 11zM11 1h2v4h-2zM11 19h2v4h-2zM1 11h4v2H1zM19 11h4v2h-4zM4 5.500L5.500 4 8 6.500 6.500 8zM16 17.500l1.500-1.500L20 18.500 18.500 20zM18.500 4L20 5.500 17.500 8 16 6.500zM6.500 16L8 17.500 5.500 20 4 18.500z"/>',
  ice:'<path d="M11 1h2v4l3-2 1 1.500-4 3V11l3-2 .5-5 2 .3-.3 3.400 3.300-1.700 1 1.700-3.300 2 3.300 1.300-.7 1.800-4.700-1.500L13 13v3.500l4 3-1 1.500-3-2v4h-2v-4l-3 2-1-1.500 4-3V13l-3 2-.5 5-2-.3.300-3.400L2.500 18l-1-1.700 3.300-2L1.500 13l.7-1.800L7 12.700 11 11V7.500l-4-3L8 3l3 2z"/>',
  bolt:'<path d="M14 1L4 14h6l-2 9L20 9h-7z"/>',
  meteor:'<path d="M22 2l-8.500 6.500a6.500 6.500 0 1 0 3 4zM8 13a2 2 0 1 1-.1 4z"/>',
  skull:'<path d="M12 2c5 0 8 3.500 8 8 0 3-1 4.500-3 6v4h-2v-2h-2v2h-2v-2H9v2H7v-4c-2-1.500-3-3-3-6 0-4.500 3-8 8-8zM8.500 9a2 2 0 1 0 .1 4zM15.500 9a2 2 0 1 0 .1 4z"/>',
  blade:'<path d="M21 2l-1 5L10 17l-3-3L17 4zM4 12l8 8-1.500 1.500-3-3L4 22l-2-2 3.500-3.500-3-3z"/>',
  drop:'<path d="M12 1c4 6 7 9 7 13a7 7 0 0 1-14 0c0-4 3-7 7-13zm-3 13c0 2 1 3.500 3 4v-2c-1 0-1.500-1-1.500-2z"/>',
  wind:'<path d="M2 8h12a2.500 2.500 0 1 0-2.500-2.500h2A4.500 4.500 0 1 1 14 10H2zM2 12h16a3.500 3.500 0 1 1-3.500 3.500h2A1.500 1.500 0 1 0 18 14H2zM2 16h8a3 3 0 1 1-3 3h2a1 1 0 1 0 1-1H2z"/>',
  boot:'<path d="M7 2h7v10l6 3c2 1 2 3 2 5H7zM2 5h3v1.500H2zM1 9h4v1.500H1zM2 13h3v1.500H2z"/>',
  eye:'<path d="M12 5c5 0 9 4 11 7-2 3-6 7-11 7S3 15 1 12c2-3 6-7 11-7zm0 3a4 4 0 1 0 .1 8zm0 2.500a1.500 1.500 0 1 1-.1 3z"/>',
  combo:'<path d="M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/>',
  heart:'<path d="M12 21C5 15 2 12 2 7.500A5 5 0 0 1 12 6a5 5 0 0 1 10 1.500C22 12 19 15 12 21z"/>',
  thorn:'<path d="M12 1l2 7 6-4-4 6 7 2-7 2 4 6-6-4-2 7-2-7-6 4 4-6-7-2 7-2-4-6 6 4z"/>',
  helm:'<path d="M12 2c5 0 8 4 8 9v7l-4 4v-8h-3v7h-2v-7H8v8l-4-4v-7c0-5 3-9 8-9z"/>',
  orb:'<path d="M12 3a9 9 0 1 1-.1 18zm-3 4a5 5 0 0 0-1 6l2-1a3 3 0 0 1 1-4z"/>',
  byg:'<path d="M12 3L2 11.5h3V21h5.500v-6h3v6H19v-9.500h3z"/>',gave:'<path d="M3 8h8v4H3zM13 8h8v4h-8zM4 13.500h7V21H4zM13 13.500h7V21h-7zM12 7C9 7 6.500 6 7 4s4-1.500 5 1.500C13 2.500 16.500 2 17 4s-2 3-5 3z"/>',
  hourglass:'<path d="M5 2h14v3l-5 7 5 7v3H5v-3l5-7-5-7zm3.500 3l3.500 5 3.500-5z"/>',
  pot:'<path d="M9 2h6v3l-1 1v3c4 2 6 5 5 9a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4c-1-4 1-7 5-9V6L9 5z"/>',
  moent:'<path d="M9 4c4 0 7 1.300 7 3s-3 3-7 3-7-1.300-7-3 3-3 7-3zM2 9.200C3.500 10.600 6 11.300 9 11.300s5.500-.7 7-2.100V11c0 1.700-3 3-7 3s-7-1.300-7-3zM2 13.200c1.500 1.400 4 2.100 7 2.100l1 0V18l-1 0c-4 0-7-1.300-7-3zM16.500 12c3.300 0 5.500 1.100 5.500 2.500S19.800 17 16.500 17 11 15.900 11 14.500 13.200 12 16.500 12zM11 16.700c1.300 1 3.200 1.500 5.500 1.500s4.200-.5 5.500-1.500v2c0 1.400-2.200 2.500-5.500 2.500S11 20.100 11 18.700z"/>',
  terning:'<path fill-rule="evenodd" d="M12 1.500l9.500 5.200v10.600L12 22.500l-9.500-5.200V6.700zm0 2.300L6.200 7 12 10.100 17.800 7zM4.500 8.900v7.200l6.500 3.600v-7.300zm15 0L13 12.400v7.300l6.500-3.600z"/>',
  hjul:'<path fill-rule="evenodd" d="M10.500 1h3l-1.500 3.500zM12 4a9 9 0 1 1-.1 0zm-1 2.600a6.500 6.500 0 0 0-3.600 1.500l2.600 2.600 1-.5zm2 0v3.600l1 .5 2.600-2.600A6.500 6.500 0 0 0 13 6.600zm5 2.900l-2.600 2.600.4.900h3.600a6.500 6.500 0 0 0-1.400-3.500zm-12 0A6.500 6.500 0 0 0 4.600 13h3.600l.4-.9zM4.700 15a6.500 6.500 0 0 0 1.700 2.900L9 15.300 8.700 15zm10.600 0l-.3.300 2.600 2.600a6.500 6.500 0 0 0 1.700-2.900zM11 16v3.400a6.500 6.500 0 0 0 2 0V16z"/>',
  kiste:'<path d="M6 4h12a4 4 0 0 1 4 4v3h-8v-1h-4v1H2V8a4 4 0 0 1 4-4zM2 12.500h8V15h4v-2.500h8V20H2z"/>',
  node:'<path d="M9 4l11-2v14a3.200 3.200 0 1 1-2-3V7L11 8.300V18a3.200 3.200 0 1 1-2-3z"/>',
  menu:'<path d="M3 5h18v2.600H3zM3 10.700h18v2.600H3zM3 16.400h18V19H3z"/>',
  builds:'<path d="M12 2l10 5-10 5L2 7zM4.300 10.700L12 14.500l7.700-3.800L22 12l-10 5L2 12zM4.300 15.700L12 19.500l7.700-3.800L22 17l-10 5L2 17z"/>',
  bag:'<path d="M8 7a4 4 0 0 1 8 0h3l2 12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2L5 7zm2 0h4a2 2 0 0 0-4 0z"/>',
  tree:'<path d="M12 1l4 5-4 5-4-5zM5 13l3.500 4.500L5 22l-3.500-4.500zM19 13l3.500 4.500L19 22l-3.500-4.500zM11 11h2v3l5 0v2h-5v-1h-2v1H6v-2h5z"/>',
  valg:'<path d="M2 2.500h8.500L7.700 5.300 12 9.600l4.300-4.300L13.500 2.500H22V11l-2.800-2.800-5.500 5.500V22h-3.400v-8.300L4.800 8.200 2 11z"/>',
  man:'<path d="M12 2a4 4 0 1 1-.1 8zM4 22c0-7 3-10 8-10s8 3 8 10z"/>',
  gear:'<path d="M10 1h4l.6 3 2 1 2.700-1.500 2.800 2.800L20.500 9l1 2 3 .6v4l-3 .6-1 2 1.600 2.700-2.800 2.800-2.700-1.600-2 1L14 24h-4l-.6-3-2-1-2.700 1.600L2 18.800 3.500 16l-1-2-3-.6v-4l3-.6 1-2L2 4.300 4.700 1.500 7.500 3l2-1zM12 8.500a4 4 0 1 0 .1 8z" transform="scale(.92) translate(1 0)"/>',
  map:'<path d="M2 5l6-3 8 3 6-3v17l-6 3-8-3-6 3zm7 0v12l6 2.300V7.300z"/>',
  quest:'<path d="M5 2h13v3h-2v14a3 3 0 0 1-3 3H4a3 3 0 0 0 3-3V5a3 3 0 0 1-2-3zm5 5h4v2h-4zm0 4h4v2h-4z"/>',
  spyd:'<path d="M21 3l-2 7-2-2L6 19l2 2-5 0 0-5 2 2L16 7l-2-2z"/>',ribben:'<path d="M11 3h2v18h-2zM10 5C6 5 4 8 4 12h2c0-3 1-5 4-5zM10 10c-3 0-5 2-5 6h2c0-2 1-4 3-4zM14 5c4 0 6 3 6 7h-2c0-3-1-5-4-5zM14 10c3 0 5 2 5 6h-2c0-2-1-4-3-4z"/>',
le:'<path d="M15 5L6 22H4L13 5zM3 7c4-5 12-6 18-1-6-1-11 0-15 4z"/>',forband:'<path d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 2.200a7.800 7.800 0 110 15.600 7.800 7.800 0 010-15.600z"/><path d="M12 6l1.700 4.200L18 9l-2.600 3.500L18 16l-4.300-1.200L12 19l-1.700-4.200L6 16l2.600-3.500L6 9l4.300 1.200z"/>',
haand:'<path d="M7 21v-6L4 10l1.500-1L8 12V5h1.700v6h.8V3h1.700v8h.8V4h1.700v8h.8V7H17v8l-2 6z"/><path d="M2 22h20v1.500H2z"/>',haer:'<path d="M6 8a3 3 0 016 0v2H6zM12 6a3 3 0 016 0v3h-6zM5 11h8v10H5zM14 10h6v11h-6z"/>',
lig:'<path d="M12 1l2 6 5-4-2 6 6 1-5 3 4 5-6-1-1 6-3-5-3 5-1-6-6 1 4-5-5-3 6-1-2-6 5 4z"/>',multi:'<path d="M12 21L5 5l3 1L7 2l3 2-1 2 3 11 3-11-1-2 3-2-1 4 3-1zM12 21L11 3l1-2 1 2z"/>',
gennem:'<path d="M2 21l12-12-3-3L22 2l-4 11-3-3L4 22z"/><path d="M8 4l2 4-4-2zM16 20l-2-4 4 2z"/>',regn:'<path d="M5 2h2v8h2l-3 5-3-5h2zM11 6h2v8h2l-3 5-3-5h2zM17 2h2v8h2l-3 5-3-5h2z"/><path d="M3 21h18v1.500H3z"/>',
faelde:'<path d="M2 16c0-6 4-10 10-10s10 4 10 10l-3-3-1 3-2-4-2 4-2-4-2 4-2-4-2 4-1-3zM3 18h18v2H3z"/>',spring:'<path d="M3 12l7-7v4c6 0 10 3 11 9-3-4-6-5-11-5v4z"/>',
falk:'<path d="M12 8c1-4 6-6 11-5-2 1-3 2-3 4-1 4-4 6-6 7l-1 5-1 3-1-3-1-5C8 13 5 11 4 7 4 5 3 4 1 3c5-1 10 1 11 5z"/>',jagt:'<path d="M4 3c10 0 16 6 16 16l-2 2C18 11 13 5 3 5zM3 20L17 6l1 1L4 21z"/><path d="M20 2l-1 6-4-4z"/>',
krog:'<path d="M13 1h3v3h-3zM13.500 5h2v10a5.500 5.500 0 0 1-11 0v-4l4 4-2 .500a3.500 3.500 0 0 0 7-.500z"/>',
hand:'<path d="M8 11V4a1.500 1.500 0 0 1 3 0v6V2.500a1.500 1.500 0 0 1 3 0V10V4a1.500 1.500 0 0 1 3 0v11c0 5-2 7-6 7-3 0-5-1-6.500-4L2 13c-1-2 1.500-3 3-1z"/>'};

/* ---------- Klasser og færdigheder ----------
   use: hvad evnen gør. Skade er en andel af din skade og vokser 16 % pr. rang. p: bonus pr. rang for passive evner.
   valg: fra rang 2 vælger man én af to måder, evnen virker på. m er de tal og kendetegn, der lægges oven i evnen (se evner.js). Det første valg tages hvor som helst, og derefter skiftes der i lejren (valgFri i veje.js). */
const VALGRANG=2;
const CLS={
  weaver:{n:'Skyggevæver',look:'weaver',d:'Hurtig snigmorder med to krumme klinger. Rammer mange gange og forsvinder i skyggerne.',col:'#a978ff',fxc:[.5,.2,1],lc:0x8a4dff,main:'dex',base:{str:10,dex:18,vit:13,ene:12},hp:76,hpl:10.5,leech:2.5,tough:.9,mp:46,mpl:3,atk:{t:.4,reach:1.65,arc:1.25,mul:1},wp:'blade',
    br:['Klinge','Skygge','Instinkt'],sk:[
    {id:'spin',b:0,t:0,n:'Skyggehvirvel',ic:'spin',cost:14,cd:1.4,use:'spin',r:2.05,dur:.6,mul:.8,d:'Drej rundt og skær alle omkring dig.',valg:[
      {n:'Sugende hvirvel',d:'Trækker fjender ind til dig og heler dig, når du rammer.',m:{sug:6.5,heler:.006,dur:.8,mul:.95}},
      {n:'Kastet hvirvel',d:'Hvirvlen flyver frem og bliver stående i to sekunder, mens du selv kæmper videre.',m:{kast:4,dur:2,mul:.55}}]},
    {id:'knives',b:0,t:1,n:'Dolkeregn',ic:'knives',cost:13,cd:1,use:'proj',cnt:5,spread:.17,mul:.75,spd:12,pierce:2,s:.7,d:'Kast en vifte af dolke, der går gennem fjender.',valg:[
      {n:'Nålekrans',d:'Dolkene flyver ud til alle sider på én gang.',m:{alle:1,cnt:12,mul:.7}},
      {n:'Hjemvendte dolke',d:'Dolkene vender om og rammer igen på vejen tilbage. Hver dolk, du griber, giver mana.',m:{vend:.42,pierce:9,mul:.68,grib:2}}]},
    {id:'storm',b:0,t:3,n:'Klingestorm',ic:'storm',cost:34,cd:11,use:'spin',r:2.7,dur:3.2,mul:.95,d:'En lang hvirvel, hvor du frit kan gå.',valg:[
      {n:'Stormens øje',d:'Trækker fjender ind. Hvert drab gør stormen længere.',m:{sug:7,mere:.45,mul:1.1}},
      {n:'Løssluppen storm',d:'Stormen jager selv fjenderne i fem sekunder, mens du gør noget andet.',m:{kast:1,jagt:4.5,dur:5,mul:.7}}]},
    {id:'sharp',b:0,t:1,n:'Hvæssede klinger',ic:'blade',p:{ed:7},d:'+7 % skade pr. rang.'},{id:'fast',b:0,t:2,n:'Hurtige hænder',ic:'wind',p:{as:6},d:'+6 % angrebsfart pr. rang.'},
    {id:'leap',b:1,t:0,n:'Skyggespring',ic:'leap',cost:12,cd:3.5,use:'leap',range:6,r:1.7,mul:1.6,d:'Spring til en fjende, og ram alle ved landingen.',valg:[
      {n:'Blodspring',d:'Dræber du en fjende, når du lander, kan du springe igen med det samme.',m:{igen:1}},
      {n:'Efterladt skygge',d:'En skygge bliver stående, hvor du var. Den lokker fjenderne til sig og eksploderer.',m:{spor:3.5}}]},
    {id:'nova',b:1,t:2,n:'Mørk nova',ic:'nova',cost:22,cd:5,use:'nova',r:3.2,mul:1.7,slow:2.5,d:'En bølge af mørke, der gør fjender langsomme.',valg:[
      {n:'Frossen nat',d:'Fjenderne fryser helt fast i halvandet sekund.',m:{stun:1.6}},
      {n:'Tre bølger',d:'Tre bølger efter hinanden. Hver er større end den forrige.',m:{bolger:3,mul:.85}}]},
    {id:'twin',b:1,t:3,n:'Skyggetvilling',ic:'twin',cost:30,cd:16,use:'summon',look:'weaver',tint:[.35,.12,.8,.85],num:1,dur:12,mul:.9,d:'En skygge af dig selv kæmper med i 12 sekunder.',valg:[
      {n:'To skygger',d:'To tvillinger i stedet for én. De slår lidt svagere.',m:{antal:2,num:2,mul:.65}},
      {n:'Spejlbillede',d:'Tvillingen gør dine andre evner efter med halv styrke.',m:{spejl:.5,mul:.6}}]},
    {id:'mark',b:1,t:1,n:'Dødsmærke',ic:'skull',p:{cdm:14},d:'+14 % kritisk skade pr. rang.'},
    {id:'agile',b:2,t:0,n:'Smidighed',ic:'boot',p:{dodge:3,ms:2},d:'+3 % undvigelse og +2 % fart pr. rang.'},{id:'leech',b:2,t:1,n:'Blodtørst',ic:'drop',p:{leech:1},d:'Du heles for 1 % af din skade pr. rang.'},{id:'combo',b:2,t:2,n:'Rusens mester',ic:'combo',p:{combo:12},d:'Din combo giver 12 % mere skadebonus pr. rang.'},{id:'eye',b:2,t:3,n:'Dræberblik',ic:'eye',p:{crit:4},d:'+4 % kritisk chance pr. rang.'}]},
  knight:{n:'Gravridder',look:'knight',d:'Tungt pansret kriger med skjold og hellig ild. Tåler meget og slår hårdt.',col:'#ffb24a',fxc:[1,.55,.14],lc:0xffa040,main:'str',base:{str:18,dex:10,vit:17,ene:8},hp:98,hpl:13,tough:.92,mp:38,mpl:2,atk:{t:.52,reach:1.75,arc:1.35,mul:1.5},wp:'heavy',
    br:['Våben','Tro','Panser'],sk:[
    {id:'bash',b:0,t:0,n:'Skjoldstød',ic:'bash',cost:9,cd:2.4,use:'cone',r:2.3,arc:1.1,mul:1.3,stun:1.4,d:'Stød skjoldet frem, og lam fjenderne foran dig.',valg:[
      {n:'Brydende bølge',d:'Stødet fortsætter som en bølge gennem jorden og lammer alt på en lang linje.',m:{bane:6}},
      {n:'Kastet skjold',d:'Skjoldet flyver ud, springer mellem op til fem fjender og kommer tilbage til dig.',m:{skjold:5,mul:1.05}}]},
    {id:'charge',b:0,t:1,n:'Stormløb',ic:'charge',cost:12,cd:4,use:'charge',mul:1.6,d:'Løb gennem fjenderne, og vælt dem omkuld.',valg:[
      {n:'Flammespor',d:'Du efterlader et spor af ild, som fjenderne må gå igennem.',m:{flamme:.2}},
      {n:'Tre stormløb',d:'Du kan storme tre gange lige efter hinanden. De to sidste er gratis.',m:{gange:3,mul:1.15}}]},
    {id:'quake',b:0,t:3,n:'Gravhammer',ic:'hammer',cost:30,cd:8,use:'nova',r:4,mul:3.4,stun:1.2,fire:0,d:'Et slag i jorden, der ryster hele rummet.',valg:[
      {n:'Efterskælv',d:'Jorden ryster tre gange mere på det samme sted.',m:{efter:3}},
      {n:'Revnen',d:'Slaget åbner en lang, brændende revne foran dig.',m:{revne:7,mul:2.1}}]},
    {id:'power',b:0,t:1,n:'Tunge slag',ic:'blade',p:{ed:8},d:'+8 % skade pr. rang.'},{id:'rage',b:0,t:2,n:'Kampraseri',ic:'wind',p:{as:5,crit:2},d:'+5 % angrebsfart og +2 % kritisk pr. rang.'},
    {id:'holy',b:1,t:0,n:'Hellig ild',ic:'fire',cost:18,cd:6,use:'zone',r:2.1,dur:4,mul:.42,c:[1,.55,.14],flames:10,follow:1,d:'Flammer brænder omkring dig og følger med.',valg:[
      {n:'Viet jord',d:'Ilden bliver på stedet, fylder mere og heler dig, så længe du står i den. Den er længere om at blive klar igen.',m:{cd:14,cdMin:11,follow:0,r:3,dur:7,vier:.022,flames:16,mul:.5}},
      {n:'Tre sole',d:'Tre kugler af ild kredser om dig og brænder alt, de rører.',m:{sole:3,dur:7,mul:.62}}]},
    {id:'cry',b:1,t:2,n:'Krigsråb',ic:'shout',cost:20,cd:16,use:'buff',dur:9,bf:{ed:30,arm:30,as:10},d:'Mere skade, rustning og fart i 9 sekunder.',valg:[
      {n:'Skrækråb',d:'Fjenderne omkring dig stivner i to sekunder, og du heles for hver af dem.',m:{skraek:2}},
      {n:'De gamle riddere',d:'To riddere af lys rejser sig og kæmper ved din side, så længe råbet varer.',m:{riddere:2}}]},
    {id:'pillar',b:1,t:3,n:'Himmelsøjle',ic:'sun',cost:32,cd:9,use:'rain',num:5,r:1.9,area:3,mul:1.7,delay:.35,c:[1,.75,.3],d:'Lyssøjler slår ned over fjenderne.',valg:[
      {n:'Dommens søjle',d:'Én kæmpe søjle, der bliver ved med at brænde i fire sekunder.',m:{num:1,area:0,r:3,mul:3,delay:.5,straale:4}},
      {n:'Lyskors',d:'Søjlerne marcherer ud fra dig i fire retninger.',m:{kors:4,mul:1.35}}]},
    {id:'brand',b:1,t:1,n:'Helligt våben',ic:'sun',p:{burn:8},d:'Dine slag brænder for 8 % af skaden pr. rang.'},
    {id:'iron',b:2,t:0,n:'Jernhud',ic:'helm',p:{arm:7},d:'+7 rustning pr. rang.'},{id:'vital',b:2,t:1,n:'Stålvilje',ic:'heart',p:{hpp:7},d:'+7 % liv pr. rang.'},{id:'thorn',b:2,t:2,n:'Tornepanser',ic:'thorn',p:{thorn:25},d:'Fjender, der rammer dig, tager 25 % af din skade pr. rang.'},{id:'regen',b:2,t:3,n:'Genopretning',ic:'drop',p:{reg:1.5},d:'+1,5 liv i sekundet pr. rang.'}]},
  witch:{n:'Askeheks',look:'witch',d:'Kaster ild, is og lyn på afstand og kalder de døde til hjælp. Stærk, men skrøbelig.',col:'#ff8a4a',fxc:[1,.4,.1],lc:0xff7a30,main:'ene',base:{str:8,dex:11,vit:11,ene:20},hp:78,hpl:9,tough:.9,mp:72,mpl:5,atk:{t:.48,ranged:1,mul:.95,spd:15,l:.65},wp:'staff',
    br:['Ild','Is og lyn','Død'],sk:[
    {id:'ball',b:0,t:0,n:'Ildkugle',ic:'fire',cost:13,cd:.9,use:'proj',cnt:1,spread:.25,mul:1.1,spd:10,aoe:1.7,burn:.3,s:1.3,d:'En kugle af ild, der eksploderer.',valg:[
      {n:'Splintret kugle',d:'Kuglen springer i fem mindre kugler, når den rammer.',m:{klynge:5}},
      {n:'Den lille sol',d:'En stor, langsom sol ruller fremad og brænder alt omkring sig.',m:{sol:2.7,mul:.42,cost:16,cd:2.2}}]},
    {id:'meteor',b:0,t:2,n:'Meteor',ic:'meteor',cost:28,cd:6,use:'rain',num:1,r:2.6,area:0,mul:3,delay:.8,burn:.4,c:[1,.4,.1],d:'Kald en brændende sten ned fra mørket.',valg:[
      {n:'Tre sten',d:'Tre mindre meteorer falder efter hinanden.',m:{num:3,area:2,r:2,mul:1.5,delay:.6,every:.22}},
      {n:'Krater',d:'Stenen efterlader et krater af lava, der brænder i fem sekunder.',m:{straale:5}}]},
    {id:'ashes',b:0,t:3,n:'Askestorm',ic:'storm',cost:36,cd:12,use:'rain',num:14,r:1.4,area:4,mul:1.2,delay:.2,every:.2,burn:.2,c:[1,.4,.1],d:'Ild regner over et stort område.',valg:[
      {n:'Stormens herre',d:'Ilden falder omkring dig og følger med, hvor du går.',m:{medfoelg:26,mul:1.05}},
      {n:'Askens øje',d:'Al ilden falder på ét sted og trækker fjenderne ind.',m:{area:1.5,num:18,every:.13,oeje:5,mul:1}}]},
    {id:'glow',b:0,t:1,n:'Glød',ic:'fire',p:{ed:6,burn:4},d:'+6 % skade og 4 % brandskade pr. rang.'},{id:'cast',b:0,t:2,n:'Hurtig tunge',ic:'hourglass',p:{as:5,cdr:4},d:'+5 % kastefart og 4 % kortere ventetid pr. rang.'},
    {id:'ice',b:1,t:0,n:'Isnova',ic:'ice',cost:16,cd:4,use:'nova',r:3,mul:1.2,slow:3,c:[.2,.6,1],d:'En ring af is, der gør fjender langsomme.',valg:[
      {n:'Dybfrost',d:'Fjenderne fryser helt fast i halvandet sekund.',m:{stun:1.6}},
      {n:'Istapper',d:'Tolv istapper skyder ud fra dig og går gennem fjender.',m:{skaar:12}}]},
    {id:'chain',b:1,t:1,n:'Kædelyn',ic:'bolt',cost:15,cd:1.6,use:'chain',num:4,mul:1.05,d:'Lyn, der springer fra fjende til fjende.',valg:[
      {n:'Kuglelyn',d:'En kugle af lyn driver langsomt fremad og rammer alt, den kommer nær.',m:{kuglelyn:4,mul:.62,cost:20,cd:3}},
      {n:'Voksende lyn',d:'Lynet springer dobbelt så langt og slår hårdere for hvert hop.',m:{num:9,vokser:.13,mul:.85}}]},
    {id:'prison',b:1,t:3,n:'Isgrav',ic:'orb',cost:30,cd:12,use:'zone',at:1,r:3,dur:5,mul:.6,slow:1.2,c:[.2,.6,1],d:'Et felt af is, der bremser og skader.',valg:[
      {n:'Isfængsel',d:'Fjenderne fryser fast fra start, og isen sprænges, når den slipper.',m:{fast:1.8,sprang:4}},
      {n:'Snestorm',d:'Kulden følger med dig i otte sekunder.',m:{at:0,follow:1,dur:8,r:3.3,mul:.45}}]},
    {id:'cold',b:1,t:1,n:'Isnende blik',ic:'eye',p:{crit:3,cdm:6},d:'+3 % kritisk chance og +6 % kritisk skade pr. rang.'},
    {id:'raise',b:2,t:0,n:'Rejs knogler',ic:'skull',cost:20,cd:7,use:'summon',look:'skel',tint:[.1,.8,.5,.55],num:1,dur:22,mul:.55,max:4,d:'Et skelet kæmper for dig i 22 sekunder.',valg:[
      {n:'Knoglekæmpe',d:'Ét kæmpe skelet i stedet for flere små. Det slår i jorden og tåler meget.',m:{stor:1.75,max:0,mul:1.5}},
      {n:'Skeletskytter',d:'Skeletterne skyder på afstand og bliver tæt på dig.',m:{look:'archer',skyd:1,mul:.5}}]},
    {id:'well',b:2,t:1,n:'Sjælebrønd',ic:'orb',p:{mp:14,mreg:1},d:'+14 mana og +1 mana i sekundet pr. rang.'},{id:'ward',b:2,t:2,n:'Askeskjold',ic:'bash',p:{hpp:5,arm:5},d:'+5 % liv og +5 rustning pr. rang.'},{id:'harvest',b:2,t:3,n:'Dødshøst',ic:'drop',p:{kill:3},d:'Hvert drab giver 3 liv og 3 mana pr. rang.'}]}};
/* De to klasser, der kom til sidst. Reglerne for deres evner står i nyeklasser.js, og deres figurer i helt3d.js */
Object.assign(CLS,{
  binder:{n:'Sjælebinder',look:'binder',d:'Høster med en lang le og rejser de fjender, der falder, til sin egen hær. Jo flere der dør, jo stærkere bliver du.',col:'#5affa0',fxc:[.2,.95,.5],lc:0x3aff90,main:'ene',base:{str:12,dex:10,vit:14,ene:18},hp:82,hpl:10.5,leech:1.5,tough:.9,mp:60,mpl:4,atk:{t:.52,reach:2.15,arc:1.65,mul:1.2},wp:'scythe',
    br:['Knogler','Blod','De døde'],sk:[
    {id:'spyd',b:0,t:0,n:'Knoglespyd',ic:'spyd',cost:10,cd:.9,use:'proj',cnt:1,spread:.2,mul:1.9,spd:16,pierce:9,s:1,d:'Et spyd af ben, der går gennem alle på en lang linje.',valg:[
      {n:'Splintrende spyd',d:'Hver fjende, spyddet rammer, sender tre splinter videre.',m:{splint:3,mul:1.55}},
      {n:'Tre spyd',d:'Tre spyd på én gang i en smal vifte.',m:{cnt:3,mul:.92}}]},
    {id:'ribben',b:0,t:2,n:'Knoglefængsel',ic:'ribben',cost:18,cd:7,use:'zone',at:1,r:2.1,dur:3,mul:.4,d:'Ribben skyder op af jorden, holder fjenderne fast og klemmer dem.',valg:[
      {n:'Tornekrans',d:'Knoglerne kredser om dig i syv sekunder og flår alt, de rører.',m:{at:0,krans:7,dur:7,mul:.5}},
      {n:'Sammenbrud',d:'Fængslet falder sammen til sidst og knuser alle, der er inde i det.',m:{klem:3.4}}]},
    {id:'hvaes',b:0,t:1,n:'Slebet ben',ic:'blade',p:{ed:7},d:'+7 % skade pr. rang.'},{id:'marv',b:0,t:3,n:'Marvknuser',ic:'skull',p:{crit:3,cdm:8},d:'+3 % kritisk chance og +8 % kritisk skade pr. rang.'},
    {id:'draen',b:1,t:0,n:'Blodhøst',ic:'le',cost:8,cd:1.8,use:'cone',r:3,arc:1.3,mul:1.75,hoest:.022,d:'Et langt sving med leen, der heler dig for hver fjende, du rammer.',valg:[
      {n:'Rund høst',d:'Leen svinger hele vejen rundt og når længere ud.',m:{rund:1,arc:9,r:3.1,mul:1.5}},
      {n:'Kastet le',d:'Leen flyver ud, skærer alle på vejen og kommer tilbage til din hånd.',m:{kast:7,mul:1.25,cost:11}}]},
    {id:'forband',b:1,t:1,n:'Forbandelse',ic:'forband',cost:14,cd:6,use:'rain',num:0,r:3,area:0,mul:.35,dur:8,d:'Et mærke på alle i området. De tager 30 % mere skade af alt i otte sekunder.',valg:[
      {n:'Livets tyv',d:'Når du rammer en forbandet fjende, heler du dig.',m:{tyv:.009}},
      {n:'Smitte',d:'Dør en forbandet fjende, springer forbandelsen videre til alle omkring den.',m:{smit:3.6}}]},
    {id:'haand',b:1,t:3,n:'Gravens hænder',ic:'haand',cost:30,cd:12,use:'zone',at:1,r:3,dur:5,mul:.62,slow:1,d:'Hænder griber op af jorden, holder fjenderne og river i dem.',valg:[
      {n:'Massegrav',d:'Graven er meget større og trækker alle ind mod midten.',m:{r:4.1,suger:5}},
      {n:'Vandrende grav',d:'Hænderne følger dig i otte sekunder.',m:{at:0,follow:1,dur:8,r:2.8,mul:.48}}]},
    {id:'rovblod',b:1,t:1,n:'Tykt blod',ic:'heart',p:{hpp:6,leech:.5},d:'+6 % liv og 0,5 % livsdræn pr. rang.'},
    {id:'haer',b:2,t:0,n:'Rejs de faldne',ic:'haer',cost:14,cd:3,use:'summon',num:2,max:3,dur:22,mul:.62,d:'De sidste to, der faldt, rejser sig og kæmper for dig i 22 sekunder. Er der ingen lig, kommer der skeletter op af jorden.',valg:[
      {n:'Knoglegolem',d:'Ligene samles til én kæmpe, der slår i jorden og tager slagene for dig.',m:{golem:1.7,max:0,mul:1.9,cd:9,cost:22}},
      {n:'Blodofre',d:'Dine faldne eksploderer, når de falder igen eller tiden går ud.',m:{ofre:2.6,dur:11}}]},
    {id:'lig',b:2,t:2,n:'Ligsprængning',ic:'lig',cost:12,cd:1.1,use:'rain',num:0,r:2.2,area:0,mul:2,d:'Et lig eksploderer. Er der ingen, springer det mindre brag i fjenden selv.',valg:[
      {n:'Kædesprængning',d:'Dør nogen af braget, eksploderer de også.',m:{kaede:6,mul:1.75}},
      {n:'Ligdunst',d:'Hvert brag efterlader en grøn sky, der æder af fjenderne i fire sekunder.',m:{dunst:4}}]},
    {id:'haerf',b:2,t:1,n:'De dødes herre',ic:'skull',p:{fg:14},d:'+14 % skade fra dem, der kæmper for dig, pr. rang.'},{id:'sjaele',b:2,t:3,n:'Sjælehøst',ic:'orb',p:{kill:3,mreg:.6},d:'Hvert drab giver 3 liv og 3 mana, og du får 0,6 mana i sekundet, pr. rang.'}]},
  falk:{n:'Falkejæger',look:'falk',d:'Skyder hurtigt på lang afstand, lægger fælder og har en falk, der selv finder sit bytte.',col:'#8fe0ff',fxc:[.3,.75,1],lc:0x6ad0ff,main:'dex',base:{str:9,dex:19,vit:12,ene:12},hp:70,hpl:8.5,mp:50,mpl:3.4,atk:{t:.42,ranged:1,pil:1,mul:.8,spd:18},wp:'bow',
    br:['Bue','Fælder','Falk'],sk:[
    {id:'multi',b:0,t:0,n:'Pilevifte',ic:'multi',cost:11,cd:.9,use:'proj',cnt:5,spread:.13,mul:.62,spd:18,pierce:0,s:.9,d:'Fem pile i en vifte.',valg:[
      {n:'Søgende pile',d:'Pilene drejer selv efter fjenderne.',m:{soeger:7,mul:.6}},
      {n:'Splintpile',d:'Hver pil springer i stumper, der rammer alle tæt på.',m:{aoe:1.15,cnt:4,mul:.62}}]},
    {id:'gennem',b:0,t:1,n:'Gennemborer',ic:'gennem',cost:15,cd:3,use:'proj',cnt:1,spread:.2,mul:2.5,spd:25,pierce:99,s:1.7,d:'En tung pil, der går gennem alt på sin vej.',valg:[
      {n:'Lynpil',d:'Hver fjende, pilen rammer, sender et lyn videre til to andre.',m:{lynpil:2,mul:2.1}},
      {n:'Eksplosiv pil',d:'Pilen eksploderer i den første, den rammer.',m:{aoe:2.5,mul:2.7,pierce:0}}]},
    {id:'regn',b:0,t:3,n:'Himmel af pile',ic:'regn',cost:30,cd:10,use:'rain',num:20,r:1.15,area:2.5,mul:.85,delay:.2,every:.09,d:'Pile falder tæt over et stort område.',valg:[
      {n:'Skyen følger med',d:'Pilene falder omkring dig i fire sekunder, hvor du end går.',m:{medfoelg:34,mul:.8}},
      {n:'Brændende himmel',d:'Pilene brænder, og ilden bliver liggende.',m:{brand:1,num:16,burn:.3}}]},
    {id:'streng',b:0,t:1,n:'Stram streng',ic:'blade',p:{ed:7},d:'+7 % skade pr. rang.'},{id:'haandr',b:0,t:2,n:'Rolig hånd',ic:'eye',p:{crit:3,as:3},d:'+3 % kritisk chance og +3 % angrebsfart pr. rang.'},
    {id:'faelde',b:1,t:0,n:'Klingefælde',ic:'faelde',cost:9,cd:2.2,use:'zone',at:1,r:1.9,dur:14,mul:1.9,stun:1.1,kast:0,d:'En fælde, der klapper sammen om den første, der træder i den. Du kan have tre.',valg:[
      {n:'Frostfælde',d:'Fælden fryser alle omkring den i to sekunder.',m:{frost:2.1,r:2.5,mul:1.4}},
      {n:'Kasteminer',d:'Tre små miner, der også springer af sig selv efter et øjeblik.',m:{miner:3,mul:1.15,r:1.6,dur:1.6,cd:3}}]},
    {id:'spring',b:1,t:1,n:'Baglæns spring',ic:'spring',cost:8,cd:4,use:'spring',cnt:3,spread:.16,mul:.85,spd:18,s:.9,d:'Spring væk fra fjenden, og send tre pile af sted i luften.',valg:[
      {n:'Efterladt fælde',d:'Der ligger en klingefælde, hvor du stod.',m:{lagt:1}},
      {n:'Dobbeltspring',d:'Du kan springe to gange i træk, og du skyder hurtigere bagefter.',m:{gange:2}}]},
    {id:'letfod',b:1,t:1,n:'Let til bens',ic:'boot',p:{dodge:3,ms:2},d:'+3 % undvigelse og +2 % fart pr. rang.'},{id:'snild',b:1,t:2,n:'Jægerens snilde',ic:'hourglass',p:{cdr:4,mreg:.5},d:'4 % kortere ventetid og 0,5 mana i sekundet pr. rang.'},{id:'overlev',b:1,t:3,n:'Overlever',ic:'heart',p:{hpp:7},d:'+7 % liv pr. rang.'},
    {id:'falk',b:2,t:0,n:'Falkens angreb',ic:'falk',cost:12,cd:4,use:'falk',r:1.7,mul:2.1,dur:6,d:'Falken styrtdykker. Den ramte bliver mærket og tager 20 % mere skade i seks sekunder.',valg:[
      {n:'Falkens runde',d:'Falken flyver tæt om dig i seks sekunder og rammer alt, der kommer nær.',m:{runde:6,mul:.62,cd:9,cost:16}},
      {n:'To falke',d:'En falk mere jager med dig i 15 sekunder, og de styrter begge.',m:{to:15,mul:1.6}}]},
    {id:'jagt',b:2,t:3,n:'Jagtens time',ic:'jagt',cost:20,cd:18,use:'buff',dur:10,bf:{as:30,crit:8,ms:8},d:'Hurtigere, skarpere og lettere til bens i ti sekunder.',valg:[
      {n:'Skyggejagt',d:'Røg skjuler dig. Fjenderne mister dig af syne i to sekunder, og du slår 25 % hårdere.',m:{roeg:2.2,bf:{as:30,crit:8,ms:8,ed:25}}},
      {n:'Åndeflokken',d:'Tre åndefalke jager med dig, så længe jagten varer.',m:{flok:3}}]},
    {id:'kloer',b:2,t:1,n:'Skarpe kløer',ic:'skull',p:{fg:16},d:'+16 % skade fra din falk pr. rang.'},{id:'oerne',b:2,t:2,n:'Ørneblik',ic:'eye',p:{cdm:14},d:'+14 % kritisk skade pr. rang.'}]}});
const TIER=[1,3,6,10],RANK=5;

/* ---------- Udstyr ---------- */
const QN=['Almindelig','Magisk','Sjælden','Sæt','Unik'],QC=['#d9d2c8','#7fa4ff','#f4d04e','#4fdc7a','#f08a3c'];
const SLOTS={w:'Våben',h:'Hjelm',a:'Rustning',g:'Handsker',b:'Støvler',m:'Amulet',r:'Ring',r2:'Ring'};
const BASES={
  blade:[['Krumme dolke','sabre',7],['Natklinger','sabre',8],['Afgrundssabler','sabre',9]],heavy:[['Langsværd','sword',8],['Stridsøkse','axe',9],['Bøddelsværd','great',10]],staff:[['Askestav','staffh',7],['Runestav','staffh',8],['Dybets stav','staffh',9]],
  scythe:[['Høstle','N_w0',8],['Sjælele','N_w1',9],['Dybets le','N_w2',10]],bow:[['Jagtbue','F_w0',7],['Langbue','F_w1',8],['Dybets bue','F_w2',9]],
  h:[['Læderhætte','helm',4],['Jernhjelm','helm',6],['Kronehjelm','helm',8]],a:[['Læderkofte','mail',8],['Ringbrynje','mail',12],['Pladepanser','mail',16]],g:[['Læderhandsker','glove',3],['Jernhandsker','glove',5]],b:[['Rejsestøvler','boot',3],['Jernstøvler','boot',5]],m:[['Amulet','amulet',0]],r:[['Ring','ring',0]]};
/* nøgle: [forstavelse, efterstavelse, min, max, vægt, hvor] */
const AFF={ed:['Grusomme','af vrede',8,18,3,'wmrg'],dmg:['Skarpe','af skade',1,3,3,'wrg'],hp:['Bjørnens','af liv',10,22,4,'hagbmr'],mp:['Månens','af sjæle',8,16,3,'hmrwa'],arm:['Hærdede','af sten',4,9,3,'hagb'],crit:['Falkens','af præcision',3,6,3,'wgmr'],cdm:['Bødlens','af mord',10,24,2,'wmg'],leech:['Vampyrens','af blod',1,3,1.500,'wrm'],as:['Vindens','af hast',5,11,3,'wgr'],ms:['Hjortens','af flugt',4,9,2,'b'],str:['Kæmpens','af styrke',3,7,2,'whagmr'],dex:['Kattens','af snilde',3,7,2,'whgbmr'],vit:['Oksens','af udholdenhed',3,7,2,'habmr'],ene:['Lærdes','af visdom',3,7,2,'whmr'],reg:['Troldens','af heling',.5,1.250,1.500,'hamr'],mf:['Heldige','af fund',8,20,1.500,'hmrgb'],cdr:['Tidløse','af ro',3,7,1.200,'hmr'],burn:['Flammende','af ild',6,14,1.500,'wmr'],dodge:['Spøgelsets','af tåge',2,4,1.200,'bma'],thorn:['Tornede','af torne',15,35,1,'ahg'],sk:['Mesterens','af mestring',1,1,.4,'mwh']};
const LAB={dmg:'skade',ed:'% skade',hp:'liv',hpp:'% liv',mp:'mana',arm:'rustning',crit:'% kritisk chance',cdm:'% kritisk skade',leech:'% livsdræn',as:'% angrebsfart',ms:'% fart',str:'styrke',dex:'behændighed',vit:'udholdenhed',ene:'energi',reg:'liv i sekundet',mf:'% flere fund',cdr:'% kortere ventetid',burn:'% brandskade',dodge:'% undvigelse',thorn:'% torne',sk:'til alle lærte evner',gf:'% guld',mreg:'mana i sekundet',combo:'% combo-bonus',kill:'liv og mana pr. drab',fg:'% skade fra hjælpere'};
const VAL={dmg:5,ed:1.500,hp:.7,hpp:4,mp:.4,arm:1.300,crit:2.500,cdm:.6,leech:6,as:1.600,ms:1.500,str:1.500,dex:1.500,vit:2,ene:1.400,reg:4,mf:.5,cdr:2,burn:1.200,dodge:2.500,thorn:.25,sk:16,gf:.3,fg:1.2};
const RNA=['Sorg','Aske','Blod','Nat','Knogle','Skygge','Døds','Vinter','Grav','Jern','Sjæle','Torne','Løgn','Måne'],RNB=['bid','klo','sang','skær','vogter','hvisken','ed','favn','flamme','krone','tand','kald','sværm','vrede'];
/* unikke ting har en kraft, som ændrer spillet */
const POW={nova:'Kritiske slag udløser nogle gange en skyggenova.',firedash:'Du efterlader ild, når du ruller.',chain:'Dine slag kaster nogle gange lyn mod tre fjender.',extra:'Dine projektiler får følge af et ekstra.',boom:'Fjender eksploderer, når de dør.',potion:'Eliksirer udløser en brændende nova.',freeze:'Dine slag gør fjender langsomme.',execute:'Fjender under 15 % liv dør med det samme. Gælder ikke bosser.',phoenix:'Én gang pr. etage rejser du dig igen med halvt liv.',greed:'Guld heler dig.'};
/* kræfter, der laver om på én bestemt evne. De falder kun til den klasse, der har evnen, og oftest til den evne, man bruger */
Object.assign(POW,{dolkedans:'Mens hvirvlen drejer, flyver der dolke ud til alle sider.',sprak:'Dolkene eksploderer i alt, de rammer.',springnova:'Når du lander, slår en Mørk nova ud fra dig.',novatraek:'Novaen trækker fjender ind og sætter ild til dem.',evig:'Tvillingen forsvinder aldrig, og dens slag heler dig.',stormbrag:'Når stormen slutter, slipper den al sin kraft i ét brag.'});
Object.assign(POW,{treslag:'Skjoldstødet slår tre gange, og hvert slag når længere.',braglob:'Stormløbet ender i et brag, der vælter alle.',soejleslag:'Gravhammeren kalder fem lyssøjler ned over fjenderne.',ligbaal:'Fjender, der dør i din hellige ild, eksploderer.',klarraab:'Krigsråbet gør dine andre evner klar igen med det samme.',velsignet:'Hver lyssøjle, der rammer, heler dig og giver mana.',
  tresol:'Hver tredje ildkugle er kæmpestor.',stjerneregn:'Meteoren får følge af fire små.',askegave:'Mens askestormen raser, koster dine evner ingen mana.',isblomst:'Fjender, der dør af din isnova, springer i en ny isnova.',uvejr:'Kædelynet slår to gange og giver mana for hver, det rammer.',vintergreb:'Fjender i isgraven tager 40 % mere skade af alt.',knoglekonge:'Dine skeletter eksploderer, når de falder, og rejser sig én gang mere.'});
Object.assign(POW,{genlyd:'Hvert tiende slag sender en trykbølge ud omkring dig.',blodpagt:'Dine evner koster liv i stedet for mana, og du slår 20 % hårdere.',skytsaand:'Står du stille et øjeblik, får du et skjold, der tager det næste slag.',jagt:'Du slår 30 % hårdere mod udvalgte fjender og bosser.',sidstemand:'Jo færre fjender omkring dig, jo hårdere slår du. Op til 40 % mod en enkelt.',gravroever:'Krukker, kasser og tønder eksploderer, når de går i stykker.',lygte:'Fjender tæt på dig brænder.',tidslomme:'Når du parerer, går alle fjender i stå et øjeblik.',utaalmodig:'Din ultimative evne fyldes 60 % hurtigere.',vaegter:'Under halvt liv heler hvert drab dig.',
  spydben:'Dræber dit knoglespyd, eksploderer den døde.',ligkor:'Ligsprængning tager tre lig på én gang.',benrust:'Mens knoglerne er ude, tager du 35 % mindre skade.',blodrus:'Hver fjende, Blodhøst rammer, giver dig 5 % mere skade i seks sekunder.',evigband:'Forbandede fjender, der dør, rejser sig og kæmper for dig i ti sekunder.',haerfoerer:'Du kan have to faldne mere, og de slår 25 % hårdere.',
  pilehop:'Hver pil i viften springer videre til én fjende mere.',lanse:'Gennemborer slår 25 % hårdere for hver fjende, den går igennem.',stjernehimmel:'Mens pilene falder, angriber du 40 % hurtigere.',faeldeflok:'Du lægger tre klingefælder på én gang.',luftpile:'Når du springer baglæns, skyder du en pil mod alle nær dig.',trefang:'Falken slår ned på tre fjender i træk.',
  gravkor:'Hvert ottende drab rejser den faldne af sig selv.',vindjaeger:'Hvert tredje skud med buen sender falken af sted.',
  natdans:'Når du ruller, flyver der tre dolke mod de nærmeste fjender.',portvagt:'Når du parerer, slår en lyssøjle ned på fjenden.',doetre:'Hver femte evne er gratis og slår dobbelt så hårdt.',arvegods:'Bosser og kister giver altid jernstøv, og alt guld tæller 25 % mere.'});
/* Runer sættes i de samme huller som ædelsten. To bestemte runer i samme ting bliver til et runeord.
   [navn, farve, virkning i våben, virkning i andet, tal i våben, tal i andet, hvor almindelig] */
const RUNER={ild:['Ild','#ff7a3a','burn','thorn',22,50,5],is:['Is','#8fd6ff','cdm','arm',24,26,5],jern:['Jern','#b9c2d0','dmg','hp',8,60,5],vind:['Vind','#c8ffe4','as','ms',10,6,5],
  torden:['Torden','#7aa8ff','crit','cdr',7,6,3],blod:['Blod','#e04058','leech','reg',3,2,3],nat:['Nat','#9a6cff','ed','dodge',24,5,3],sol:['Sol','#ffe08a','ed','hpp',32,10,1],sjael:['Sjæl','#7dffc0','mp','mreg',45,5,1]};
const RUNEORD=[
  {n:'Smedens vrede',k:'w',r:['ild','jern'],s:{ed:40,burn:30},pw:'boom'},{n:'Stormkald',k:'w',r:['torden','vind'],s:{as:20,crit:6},pw:'chain'},{n:'Natterov',k:'w',r:['blod','nat'],s:{ed:35,leech:3},pw:'execute'},
  {n:'Himlens dom',k:'w',r:['sol','torden'],s:{ed:70,crit:10},pw:'meteor'},{n:'Det sidste ord',k:'w',r:['nat','sjael'],s:{sk:2,cdr:12},pw:'echo'},
  {n:'Vinterens mur',k:'a',r:['is','jern'],s:{arm:60,hpp:12},pw:'freeze'},{n:'Kødets ed',k:'a',r:['blod','jern'],s:{hp:120,reg:6},pw:'vaegter'},{n:'Skyggegang',k:'a',r:['nat','vind'],s:{dodge:10,ms:10},pw:'firedash'},{n:'Daggry',k:'a',r:['sjael','sol'],s:{hpp:20,sk:1,mreg:8},pw:'phoenix'},
  {n:'Dæmonens blik',k:'h',r:['ild','nat'],s:{ed:30,crit:8},pw:'lygte'},{n:'Rasende kald',k:'h',r:['blod','torden'],s:{as:15,leech:3},pw:'last'},{n:'Klart hoved',k:'h',r:['is','sjael'],s:{cdr:14,mp:70},pw:'tidslomme'}];
/* op2: fra +9 koster hvert trin guld gange prisen på det sidste trin før, og så meget støv mere for hvert trin. */
/* smedjen: jernstøv for ting, der smadres (efter sjældenhed), og hvad arbejdet koster. guld ganges med niveauet */
const SMEDJE={stoev:[1,2,6,20,30],max:9,max2:15,op2:{lv:15,stoev:100,guld:.25},udtraek:{guld:60},indgraver:{guld:220,stoev:25},ny:{guld:95,stoev:12,uni:.12,saet:.14},del:{guld:260,stoev:40},rune:{guld:40},tom:{guld:25},flyt:{del:.1,gab:10,pr:.3,mindst:50}};   // flyt: del af prisen for selv at forstærke den nye ting, og så meget mere for hvert niveau over gab, den gamle ting er bagud
const POWSK={dolkedans:'spin',sprak:'knives',springnova:'leap',novatraek:'nova',evig:'twin',stormbrag:'storm',
  treslag:'bash',braglob:'charge',soejleslag:'quake',ligbaal:'holy',klarraab:'cry',velsignet:'pillar',tresol:'ball',stjerneregn:'meteor',askegave:'ashes',isblomst:'ice',uvejr:'chain',vintergreb:'prison',knoglekonge:'raise',
  spydben:'spyd',ligkor:'lig',benrust:'ribben',blodrus:'draen',evigband:'forband',haerfoerer:'haer',pilehop:'multi',lanse:'gennem',stjernehimmel:'regn',faeldeflok:'faelde',luftpile:'spring',trefang:'falk'};
const UNI=[
  {k:'m',n:'Tusind nåle',s:{dmg:2,crit:5,mp:12},pw:'sprak',lv:1},{k:'g',n:'Danserens fangarme',s:{arm:7,as:12,crit:4},pw:'dolkedans',lv:1},{k:'b',n:'Den, der falder',s:{arm:9,ms:12,cdr:8},pw:'springnova',lv:3},
  {k:'r',n:'Sugende mørke',s:{ed:16,mp:18,cdr:6},pw:'novatraek',lv:5},{k:'h',n:'Den andens ansigt',s:{arm:18,ed:15,hp:35},pw:'evig',lv:8},{k:'a',n:'Kappen fra stormens øje',s:{arm:36,hp:50,as:8},pw:'stormbrag',lv:8},
  {k:'g',n:'Den tredje hånd',s:{arm:11,as:9,str:6},pw:'treslag',lv:1},{k:'b',n:'Stormens hove',s:{arm:12,ms:12,cdr:6},pw:'braglob',lv:2},{k:'w',c:'heavy',n:'Klokkerens hammer',s:{dmg:7,ed:28,str:7},pw:'soejleslag',lv:7},
  {k:'m',n:'Ligbålets glød',s:{ed:12,hp:35,burn:12},pw:'ligbaal',lv:1},{k:'h',n:'Råbets maske',s:{arm:18,hp:45,str:6},pw:'klarraab',lv:5},{k:'a',n:'Søjlebærerens kåbe',s:{arm:44,hp:55,reg:2.500},pw:'velsignet',lv:8},
  {k:'g',n:'Tre brændte fingre',s:{arm:6,as:10,ene:6},pw:'tresol',lv:1},{k:'r',n:'Faldet stjernesten',s:{ed:15,burn:14,mp:18},pw:'stjerneregn',lv:4},{k:'a',n:'Kåben af aske',s:{arm:28,hp:40,cdr:7},pw:'askegave',lv:8},
  {k:'b',n:'Vinterskridt',s:{arm:9,ms:12,mp:18},pw:'isblomst',lv:1},{k:'m',n:'Fanget torden',s:{crit:5,mp:22,as:6},pw:'uvejr',lv:2},{k:'h',n:'Isdronningens krone',s:{arm:13,ene:9,cdm:20},pw:'vintergreb',lv:8},{k:'w',c:'staff',n:'Knoglekongens scepter',s:{dmg:5,ed:24,ene:8},pw:'knoglekonge',lv:3},
  {k:'g',n:'Ti nøgne fingre',s:{arm:8,as:9,ene:6},pw:'spydben',lv:1},{k:'r',n:'Kirkegårdens ring',s:{ed:14,mp:18,fg:12},pw:'ligkor',lv:4},{k:'a',n:'Ribbenskåben',s:{arm:38,hp:55,ene:8},pw:'benrust',lv:7},
  {k:'m',n:'Hjerteblod',s:{hp:35,leech:2,ed:10},pw:'blodrus',lv:1},{k:'h',n:'Den forbandedes maske',s:{arm:15,ene:8,cdr:7},pw:'evigband',lv:5},{k:'w',c:'scythe',n:'Hærførerens le',s:{dmg:6,ed:24,fg:20},pw:'haerfoerer',lv:3},
  {k:'g',n:'Fire fjedre',s:{arm:7,as:11,crit:4},pw:'pilehop',lv:1},{k:'r',n:'Pilens øje',s:{crit:5,cdm:22,mp:14},pw:'lanse',lv:3},{k:'a',n:'Stjernekappen',s:{arm:30,hp:45,as:8},pw:'stjernehimmel',lv:8},
  {k:'m',n:'Krybskyttens nøgle',s:{ed:12,cdr:7,mp:16},pw:'faeldeflok',lv:1},{k:'b',n:'Den, der aldrig lander',s:{arm:9,ms:13,dodge:5},pw:'luftpile',lv:2},{k:'h',n:'Falkonerens hætte',s:{arm:14,dex:9,fg:20},pw:'trefang',lv:5},
  {k:'r',n:'Den ellevte klang',s:{as:9,crit:4,hp:20},pw:'genlyd',lv:2},{k:'a',n:'Blodpagten',s:{arm:24,hp:70,leech:2},pw:'blodpagt',lv:6},{k:'h',n:'Den stilles krone',s:{arm:15,hp:35,mreg:2},pw:'skytsaand',lv:4},{k:'m',n:'Jægerens hjørnetand',s:{crit:6,ed:12,dex:6},pw:'jagt',lv:3},
  {k:'g',n:'Den sidste mands greb',s:{arm:10,ed:14,vit:6},pw:'sidstemand',lv:5},{k:'b',n:'Gravrøverens støvler',s:{arm:7,ms:10,gf:35},pw:'gravroever',lv:1},{k:'a',n:'Fakkelbærerens dragt',s:{arm:30,hp:45,burn:12},pw:'lygte',lv:4},{k:'r',n:'Det stoppede ur',s:{cdr:7,mp:20,hp:20},pw:'tidslomme',lv:4},
  {k:'m',n:'Utålmodighed',s:{as:8,cdr:6,ene:6},pw:'utaalmodig',lv:6},{k:'h',n:'Vægterens blik',s:{arm:17,hp:55,vit:8},pw:'vaegter',lv:7},
  {k:'w',c:'blade',n:'Morvars sidste bøn',s:{dmg:6,ed:25,crit:8,leech:2},pw:'nova',lv:4,from:'boss'},{k:'w',c:'heavy',n:'Klokkeknuser',s:{dmg:8,ed:30,str:8},pw:'chain',lv:4,from:'boss'},{k:'w',c:'staff',n:'Den tavse abbeds stav',s:{dmg:6,ed:28,ene:10,mp:25},pw:'extra',lv:4,from:'boss'},
  {k:'w',c:'scythe',n:'Klokkerens høst',s:{dmg:7,ed:28,ene:9,leech:2},pw:'nova',lv:4,from:'boss'},{k:'w',c:'bow',n:'Klokkestrengen',s:{dmg:6,ed:26,dex:9,as:8},pw:'extra',lv:4,from:'boss'},
  {k:'w',c:'scythe',n:'Smeltedigelens le',s:{dmg:10,ed:42,vit:10,burn:20},pw:'boom',lv:9,from:'demon'},{k:'w',c:'bow',n:'Glødestreng',s:{dmg:8,ed:40,crit:8,burn:25},pw:'chain',lv:9,from:'demon'},
  {k:'w',c:'blade',n:'Kharns hjørnetænder',s:{dmg:9,ed:40,as:14,burn:20},pw:'boom',lv:9,from:'demon'},{k:'w',c:'heavy',n:'Smeltefyrstens dom',s:{dmg:12,ed:45,vit:12,burn:25},pw:'boom',lv:9,from:'demon'},{k:'w',c:'staff',n:'Essens hjerte',s:{dmg:9,ed:42,cdr:10,burn:30},pw:'boom',lv:9,from:'demon'},
  {k:'h',n:'Den hule krone',s:{arm:14,ene:8,sk:1,mp:20},pw:'potion',lv:3},{k:'h',n:'Druknet ansigt',s:{arm:16,hp:45,reg:2.500},pw:'phoenix',lv:5},{k:'a',n:'Nattens hud',s:{arm:26,dodge:6,dex:10,hp:35},pw:'freeze',lv:3},{k:'a',n:'Glødekappen',s:{arm:34,hp:60,thorn:60,vit:10},pw:'firedash',lv:7},
  {k:'g',n:'Tyvens sidste greb',s:{arm:8,as:14,mf:35,gf:60},pw:'greed',lv:2},{k:'g',n:'Bødlens håndtryk',s:{arm:12,crit:7,cdm:40},pw:'execute',lv:6},{k:'b',n:'Askefjed',s:{arm:8,ms:14,dodge:5},pw:'firedash',lv:2},{k:'b',n:'Vandfaldets skridt',s:{arm:13,ms:12,mp:30,reg:2},pw:'freeze',lv:6},
  {k:'m',n:'Dybets øje',s:{sk:1,crit:6,cdr:8},pw:'nova',lv:4},{k:'m',n:'Lænken fra smedjen',s:{ed:22,hp:40,burn:15},pw:'chain',lv:7},{k:'r',n:'Sjælebryder',s:{ed:18,leech:3,mp:20},pw:'execute',lv:3},{k:'r',n:'Skillingen fra det hinsides',s:{mf:50,hp:30,ms:5},pw:'greed',lv:5}];
const SETS={vogter:{n:'Askevogterens',p:{h:'hjelm',a:'brynje',g:'handsker',b:'støvler'},lv:2,two:{hpp:12,arm:20},four:{ed:35,reg:4,thorn:80}},hvisken:{n:'Dybets hviskende',p:{h:'maske',g:'greb',m:'tegn',r:'segl'},lv:4,two:{crit:8,mp:30},four:{sk:2,cdr:12,ed:20}},
  danser:{n:'Nattens dansers',cl:'weaver',p:{h:'slør',a:'dragt',g:'fingre',b:'sko',r:'ring'},lv:3,two:{as:12,crit:4},four:{ed:25,ms:6},pw:'natdans'},
  portvagt:{n:'Den sidste portvagts',cl:'knight',p:{h:'visir',a:'plade',g:'næver',b:'trin',m:'nøgle'},lv:3,two:{hpp:10,arm:25},four:{ed:25,thorn:60},pw:'portvagt'},
  doetre:{n:'Askens døtres',cl:'witch',p:{h:'diadem',a:'kåbe',b:'sandaler',m:'tåre',r:'løfte'},lv:3,two:{cdr:8,mp:40},four:{ed:28,burn:20},pw:'doetre'},
  gravkor:{n:'Gravkorets',cl:'binder',p:{h:'kranie',a:'dragt',g:'fingre',b:'fødder',r:'ring'},lv:3,two:{fg:25,hpp:8},four:{ed:25,arm:30},pw:'gravkor'},
  vindjaeger:{n:'Vindjægerens',cl:'falk',p:{h:'hætte',a:'vams',g:'greb',b:'støvler',m:'fjer'},lv:3,two:{as:10,crit:4},four:{ed:25,ms:6},pw:'vindjaeger'},
  arv:{n:'Smedeslægtens',p:{a:'forklæde',g:'handsker',m:'kæde',r:'signet'},lv:6,two:{gf:40,mf:25},four:{ed:30,dodge:6},pw:'arvegods'}};
const GEMS={rubin:['Rubin','#ff4055','burn','hp',[8,14,24,32,42],[15,30,55,75,100]],safir:['Safir','#4a86ff','mp','mreg',[15,28,50,66,85],[1,1.800,3,3.800,4.800]],topas:['Topas','#ffc93a','crit','mf',[3,5,8,10,13],[10,18,30,38,48]],smaragd:['Smaragd','#3adf7a','leech','dodge',[1,2,3,4,5],[2,3,5,6,7]],ametyst:['Ametyst','#b36bff','ed','arm',[8,14,24,32,42],[6,12,22,29,38]]},GQ=['Flækket','Klar','Fejlfri','Strålende','Kongelig'];   // de to sidste falder aldrig; man får dem kun ved at samle tre ens
const SHRINES={kamp:['Kampens alter','+40 % skade',{ed:40}],vind:['Vindens alter','+25 % fart og angrebsfart',{as:25,ms:20}],sten:['Stenens alter','+60 rustning',{arm:60}],sjael:['Sjælens alter','Meget hurtig mana',{mreg:14}],guld:['Rigdommens alter','Flere fund og mere guld',{mf:80,gf:120}]};

/* ---------- Balance ----------
   Alle tal, der styrer kamp, tempo og bytte, står her. Ret dem her og ikke i reglerne. */
const BAL={
  pots:12,bag:30,pung:60,                                   // plads til eliksirer og ting
  potion:{hp:.45,blod:.22,mp:.4,cd:1.2,start:4},    // andel af liv og mana, ventetid
  med:{op:6,bag:1}, // områdernes niveau følger helten: højst så mange niveauer op, og altid så langt bag helten
  loeb:{v:6.4,lejr:1.2,slag:.8,vaern:.7,kulde:.72,fuld:.38,gaa:.5,takt:13.6,hjoerne:.85,spark:.18}, // løb: felter i sekundet, hvor meget hurtigere hjemme i lejren (den er stor, og man skal hurtigt ind og ud), andel under slag, bag parade og i kulde, hvor langt tommelen skal ud for fuldt løb, gang, skridttakt, hjælp om hjørner
  fjendefart:1.35,                                   // ganger alle fjenders fart, så forholdet til helten er som i Diablo 2
  // sigte uden at trække: hvem slaget går efter. Point i felter, og den med færrest bliver valgt. vend: hvad det koster at stå vinkelret på eller bag den vej, styrepinden peger, staar: det samme, når helten står stille og bare ser den vej,
  // sover: en, der ikke har set helten, holde: det sidste mål beholdes, og resten er, hvor meget nærmere en farlig fjende tæller. De lægges sammen, men aldrig over loft. taet: faren tæller kun mellem dem, der står så tæt på. vifte: så langt ude rammer en vifte af pile stadig godt
  sigte:{vend:5,staar:1,sover:6,holde:.4,husk:1.2,slaar:.8,hjaelper:.8,skytte:.3,udvalgt:.4,boss:.4,brag:.5,loft:1,taet:1.5,vifte:3.5},
  dash:{t:.17,v:20,cd:1.5},                         // rul: varighed, fart, ventetid
  combo:{t:3.5,per:.004,max:.4,xp:.003,xpMax:.5},   // rus: tid mellem slag, bonus pr. slag, loft
  spread:[.88,1.12],                                // tilfældig variation i skade
  champ:{fra:2,p:.28,per:.012,loft:22,xp:3.5},      // chance for udvalgte fjender og deres erfaring
  xpDrop:{per:.2,min:.06,max:1.15},                // erfaring falder, når helten er højere end banen
  slag:[{mul:.75,t:.78,w:.7},{mul:.75,t:.78,w:.7},{mul:1.35,t:1,w:1.9,arc:.35,reach:.2,kb:1.5,big:1}],slagTid:.7,ram:.16, // tre slag i træk: skade, tid, vægt. Det tredje er tungt. ram: hvor tidligt i slaget det rammer
  foerst:{vaagen:9,sover:4,efter:.8},   // slaaFoerst i game.js: så tæt på en vågen og en sovende fjende slår knappen i stedet for at tale (felter), og så længe efter den sidste (sekunder)
  husk:.3,dobbelt:.45,                              // så længe huskes et tryk, der kom lidt for tidligt. dobbelt: så længe efter blinker knappen ikke, hvis man trykker en gang til
  vakl:{t:.6,ro:1.6,el:1.7,boss:2.6,bossRo:9,aaben:1.25}, // vaklen, ro bagefter, udvalgtes ekstra ro, bossens åbning og skaden i den
  weight:{spin:.5,proj:.8,leap:2,nova:1.8,cone:2.8,charge:2.2,zone:.2,rain:1.6,chain:.7,summon:.4},
  flok:{imp:[6,8],andre:[4,6],spred:1.8,liv:2.1,xp:.66},   // små fjender kommer i store flokke: antal, spredning, liv (ganges på som liv herunder) og erfaring for hver
  tur:[3,4,5],                                      // så mange må slå på samme tid, pr. sværhedsgrad
  skytter:2,                                        // så mange af dem må være skytter, der sigter på samme tid
  ult:{slag:.33,drab:1.1,el:5,parade:4,ramt:1},      // sådan fyldes den ultimative evne, af 100
  liv:3.2,elLiv:1.1,bossLiv:2.3,                    // ganger fjendernes liv
  // sværhed gennem historien: ganger på fjendernes skade og liv efter stedets niveau. Der er en jævn overgang mellem tallene, og de første niveauer er uændrede
  kurve:{lv:[2,6,12,18,28],skade:[1,1.2,1.5,1.75,1.9],liv:[1,1,1.08,1.18,1.25],el:[1,1.15,1.35,1.55,1.7],boss:[1,1.15,1.55,1.95,2.2],kaempe:[1,1,1.1,1.2,1.2],kaempeSkade:[1,1,1.1,1.2,1.25]},
  traet:{efter:50,pr:.02,max:2},                     // en boss, man har kæmpet med så længe (sekunder), tager så meget mere skade for hvert sekund, højst så meget. Så varer en kamp aldrig evigt
  slagloft:.7,                                       // så stor en del af heltens fulde liv kan ét slag højst tage, så ingen dør fra fuldt liv uden at nå at reagere. 1 er uden loft
  sug:{fra:0,ved:0,top:.04,trin:0},             // loft over livsdræn: efter niveau fra kan slag højst give så stor en del af fuldt liv i sekundet (top ved niveau ved, og trin mere for hvert niveau under). fra:99 er uden loft
  byge:{t:.3,del:.35},                               // slag inden for så kort tid tæller som ét: det største helt og resten så meget. {t:0,del:1} er uden
  caps:{crit:75,dodge:45,cdr:50,ms:50}};            // lofter over egenskaber

/* ---------- Bytte ----------
   En række: p er chancen (uden p falder det altid), n er antal, lv er niveauer over banen.
   gold: [min, max, vækst pr. niveau, gange]. item: valg til makeItem. gem: niveauer ekstra. pot: en eliksir.
   q: [chance, sjældenhed hvis ja, sjældenhed hvis nej]. first: falder altid første gang. dif: kun på Mareridt og derover. */
const LOOT={
  fjende:[{p:.26,gold:[4,9,.7]},{p:.009,item:{}},{p:.006,gem:0},{p:.045,pot:1}],                             // de fleste taber intet eller kun guld
  tung:[{p:.6,gold:[5,10,.7]},{p:.09,item:{luck:1.5}},{p:.02,gem:0},{p:.005,rune:1},{p:.1,pot:1}],
  udvalgt:[{p:1,gold:[4,9,.7,3]},{p:.7,q:[.35,2],item:{luck:1.8}},{p:.15,gem:0},{p:.06,rune:1},{p:.4,pot:1}],
  flokudv:[{p:.7,gold:[3,6,.6,2]},{p:.13,q:[.2,2],item:{luck:1.5}},{p:.06,gem:0},{p:.02,rune:1},{p:.25,pot:1}],
  anfoerer:[{n:3,gold:[4,9,.7,3]},{q:[.3,3,2],item:{luck:2.2}},{p:.35,q:[.35,2],item:{luck:2}},{p:.14,item:{q:4},lv:1},{p:.5,gem:1},{p:.22,rune:1},{pot:1}],
  revne:[{q:[.3,4,3],item:{},lv:1},{n:2,q:[.6,2],item:{luck:2.2},lv:1},{gem:2},{p:.5,rune:1},{n:6,gold:[8,16,1.2]},{pot:1}],
  boss:[{p:.45,first:1,item:{q:4,from:1},lv:1},{n:2,q:[.7,2,3],item:{},lv:1},{gem:3},{p:.6,rune:1},{n:9,gold:[8,16,1.2]},{pot:1},{dif:1,q:[.4,3,4],item:{},lv:1}],
  skrald:[{p:.32,gold:[1,3,.4]},{p:.035,pot:1},{p:.008,q:[.5,0,1],item:{}}],  // krukker, kasser og tønder: altid småt
  kiste:[{p:.75,q:[.65,undefined,2],item:{luck:1.8}},{p:.3,gem:0},{p:.05,rune:1},{gold:[8,16,1.2]},{p:.6,pot:1}],
  forbandet:[{q:[.75,2,3],item:{},lv:1},{p:.35,item:{q:4}},{gem:2},{p:.4,rune:1},{n:5,gold:[8,16,1.2]}],
  fange:[{q:[.6,2],item:{luck:2}},{gold:[8,16,1.2]}],
  tyv:[{n:6,gold:[8,16,1.2]},{p:.75,q:[.55,2,3],item:{},lv:1},{p:.5,gem:1},{p:.3,rune:1}],
  haendelse:[{q:[.7,undefined,2],item:{luck:2.2},lv:1},{p:.4,gem:0},{p:.18,rune:1},{n:2,gold:[8,16,1.2]},{p:.5,pot:1}],
  stjerne:[{gem:1},{p:.35,rune:1},{n:3,gold:[6,12,1]}]};
/* STENDEL: så stor en del af ædelstenene i LOOT, der faktisk falder (sat ned 1. januar 2027, for der var for mange). Runer, opgavers sten og gaver i lejren er ikke med. */
/* hvor tit hver sjældenhed falder: [sjældenhed, op til]. Resten er almindelige ting. Få ting, men hver af dem skal være værd at samle op */
const RARE=[[4,.035],[3,.085],[2,.34],[1,.94]],SOCKET=.3,STENDEL=.5,GEMUP=[[2,22,.2],[2,15,.1],[2,9,.12],[1,20,.4],[1,12,.25],[1,4,.3]];
/* Sent i historien har helten forstærket sit udstyr mange gange, så nye ting skal komme med plusser for at være værd at samle op.
   op: fra dette niveau, ét plus mere for hvert så mange niveauer (fundOp i handel.js). sten: så meget mere en ædelsten er værd for hvert niveau. rune: det samme for en rune, for hvert af heltens niveauer over 9. opg: opgavers guld for hvert niveau og for hvert niveau over 6 i anden. gave: lejrens gaver for hvert niveau over 10 */
const FUNDV={op:{fra:14,hver:4},sten:.35,rune:.25,opg:[.12,.02],gave:.1,
  /* gamle lande er lette, men gode fund skal komme fra lande, der passer til helten (fundK i handel.js). fri: så mange niveauer må helten være foran, uden at det mærkes. ned: så meget falder det for hvert niveau derefter. ting og guld: det mindste, der er tilbage.
     fuld: bytte, der altid gives helt, fordi man kun får det én gang eller har kæmpet for det */
  let:{fri:6,ned:.13,ting:.08,guld:.3,fuld:['doedsport','glemtlys','skat','revne']}};

/* ---------- Forsvar og ultimativ evne ----------
   Forsvar: t er, hvor længe man er dækket, fine er det perfekte øjeblik, cut er den del af skaden, der tages, cd ventetid, ok ventetid efter en god parade.
   Den ultimative evne fyldes af kamp (BAL.ult) og koster ikke mana. lv er det niveau, den åbner på. */
const GUARD={
  weaver:{n:'Skyggeparade',ic:'cross',t:.45,fine:.17,cd:4.5,ok:1.2,cut:1,mul:1.5,r:2.2,d:'Løft klingerne lige før et slag. Slaget preller af, fjenden vakler, og du slår igen. Skud flyver tilbage.'},
  knight:{n:'Skjoldmur',ic:'bash',t:1.1,fine:.22,cd:6,ok:3,cut:.85,mul:1.1,r:2.3,d:'Stå bag skjoldet et øjeblik og tag næsten ingen skade. Løfter du det lige før et slag, vakler fjenden.'},
  witch:{n:'Askeslør',ic:'orb',t:.55,fine:.17,cd:6,ok:2.5,cut:1,mul:.9,r:2.8,push:1.6,d:'Et slør af aske tager næste slag og kaster fjenderne tilbage. Skud flyver tilbage.'},
  binder:{n:'Knoglepanser',ic:'ribben',t:.8,fine:.2,cd:6,ok:2.6,cut:.9,mul:1,r:2.3,splint:9,d:'Ben vokser op omkring dig og tager slaget. Så springer panseret, og splinterne flyver ud i fjenderne.'},
  falk:{n:'Sidespring',ic:'falk',t:.5,fine:.18,cd:5,ok:1.6,cut:1,mul:.9,r:2,push:1.2,hug:1.6,d:'Vig uden om slaget i sidste øjeblik. Falken slår straks ned på den, der prøvede. Skud flyver tilbage.'}};
const ULT={
  weaver:{n:'Tusind skygger',ic:'thousand',lv:3,use:'shadows',hits:16,every:.115,r:7,mul:1.25,end:3.4,endR:3.6,d:'Du bliver til skygge og skærer dig gennem alle fjender omkring dig. Intet kan ramme dig imens.'},
  knight:{n:'Dommens klokke',ic:'sun',lv:3,use:'waves',waves:[[3.2,2.4],[4.6,3],[6.2,4.4]],every:.55,heal:.3,d:'Tre klokkeslag ryster jorden, hvert større end det forrige. Du heles for 30 % af dit liv.'},
  witch:{n:'Askens time',ic:'meteor',lv:3,use:'fall',num:24,every:.12,r:1.7,mul:1.9,d:'Himlen falder ned. Ild rammer fjenderne omkring dig i tre sekunder.'},
  binder:{n:'De dødes march',ic:'haer',lv:3,use:'march',num:9,dur:7,mul:1.05,brag:2.6,r:6,d:'Ni faldne rejser sig på én gang og kaster sig over fjenderne. Efter syv sekunder eksploderer de.'},
  falk:{n:'Tusind pile',ic:'multi',lv:3,use:'pile',num:42,every:.07,r:8,mul:1.05,d:'Pile flyver til alle sider i tre sekunder og finder selv fjenderne, mens du løber frit.'}};
/* Ting, der kan smadres, pr. område */
const JUNK={kloster:['krukke','krukke','kasse','toende','urn','saek'],glod:['toende','kasse','toende','krukke'],hjerte:['urn','urn','krukke'],dyb:['urn','urn','krukke','kasse'],dag:['krukke','kasse','toende','urn'],bane:['krukke','kasse','toende','saek','urn']};
AREAS.bane={n:'Prøvebanen',theme:'kloster',hidden:1,d:'Her kan du øve dig. Intet tæller med.',floors:[0]};
Object.assign(IC,{cross:'<path d="M3 2l9 8.500L21 2l1 1-8.300 9.200 4.300 4.300 1.500-1.500 1.500 1.500-2 2L21.500 21 20 22.500l-2.800-2.800-2 2-1.500-1.500 1.500-1.500L12 15.500l-3.200 3.200 1.500 1.500-1.500 1.500-2-2L4 22.500 2.500 21l2.500-2.500-2-2L4.500 15 6 16.500l4.300-4.300L2 3z"/>',
  thousand:'<path d="M12 2a3 3 0 0 1 1 5.800c3 .7 4 3.200 4 6.200l-2 .5V22H9v-7.500L7 14c0-3 1-5.500 4-6.200A3 3 0 0 1 12 2z"/><path opacity=".55" d="M5.500 4.500a2.400 2.400 0 0 1 .6 4.700C4.700 10.500 4.500 13 4.500 15l1.500.5V21H3v-6l-1.500-.5c0-3 .8-4.600 2.700-5.200a2.400 2.400 0 0 1 1.300-4.800zM18.500 4.500a2.400 2.400 0 0 0-.6 4.700c1.400 1.300 1.600 3.800 1.600 5.800l-1.500.5V21h3v-6l1.500-.5c0-3-.8-4.600-2.700-5.200a2.400 2.400 0 0 0-1.300-4.800z"/>'});
/* Omgivelser, man kan bruge i kampen (omgivelser.js). mul er heltens skade gange tallet, helt er del af heltens liv */
const OMGIV={
  vej:4.2,   // så langt fra en vej ud af landet står en søjle, der kan væltes. Så er der åbent lige frem
  spraeng:{krudt:{r:2.3,mul:3.4,helt:.08,c:[1,.45,.1],lc:0xff6a20,st:{burn:.3,w:2.6}},gift:{r:2.1,mul:1.2,helt:0,c:[.35,.95,.2],lc:0x5aff3a,st:{w:1.2},sky:{l:4,mul:.42}},
    frost:{r:2.5,mul:1.4,helt:0,c:[.45,.8,1],lc:0x7ad0ff,st:{slow:3.5,w:1},frys:1.7},lyn:{r:1.4,mul:1.6,helt:.04,c:[.6,.7,1],lc:0x7a9aff,st:{w:1.4},gren:[6,1.5]}},
  rul:{fart:7.5,tid:.62,anden:3.2,antaend:.22},                 // en tønde ruller væk fra den, der slår til den, og springer, når den rammer noget
  tema:{kloster:['krudt','krudt','gift'],glod:['krudt','krudt','lyn'],hjerte:['krudt','lyn'],dyb:['frost','lyn','krudt'],mark:['krudt','krudt','gift'],skov:['gift','gift','frost'],slagge:['krudt','krudt','lyn'],rede:['gift','krudt'],hoj:['frost','krudt'],spejl:['frost','lyn'],hule:['krudt','gift','frost'],revne:['krudt','gift','frost','lyn'],dag:['krudt','gift','frost','lyn'],bane:['krudt','frost','lyn','gift']},
  antal:{toender:[.6,9],faelder:7,vaelt:5,broer:2,boss:4},tidlig:[[1,2],[5,4],[9,7]], // tidlig: fra det niveau højst så mange fælder, så det farlige gulv kommer lidt efter lidt
        // chance pr. flok og loft, og hvor mange af hver der højst er i et område
  pigge:{r:1,varsel:.45,oppe:.8,ro:2.6,mul:2.4,helt:.08},roedder:{r:1.25,varsel:.5,oppe:1.6,ro:4,mul:.8,helt:.03,hold:2},
  flamme:{l:4.6,b:.5,ro:2.6,varsel:.7,oppe:1.1,mul:1.1,helt:.06},gejser:{r:1.25,ro:3.2,varsel:.9,oppe:.5,mul:2.6,helt:.1},
  soejle:{liv:2,l:4.2,b:.75,fald:.55,mul:4.2,helt:.12,stun:1.4},mur:{liv:2,l:2.7,b:1.6,fald:.6,mul:4.6,helt:.14,stun:1.6},
  bro:{vent:.55,ryst:.75,vaek:5,elite:.35},
  kant:{fart:5.6,elite:.22}};                                   // så hårdt skal en fjende skubbes for at ryge ud over kanten. Udvalgte griber fat i kanten
/* Hemmeligheder (hemmeligheder.js): skjulte rum bag revnede mure, gåder i stenen, skattekort og sjældne væsner. p er chancen */
const HEMM={rum:{p:.6,liv:2,b:6,l:5},gaade:{p:.75,r:2.3,ro:7,vagt:4},kort:{max:5,anf:.14,udv:.035,kiste:.025,rum:.4,gaade:.4,grav:1,vagt:.6},sjael:{p:.11,land:.28,liv:1.5},krukke:{fra:22,p:.09}};
const PLADER={is:['Is',[.35,.75,1],0x7ad0ff],ild:['Ild',[1,.42,.1],0xff7a2a],rod:['Rod',[.35,.95,.25],0x5aff3a],skygge:['Skygge',[.62,.3,1],0x9a5aff]};
const GAADER=[['Smeden tændte sin esse, til skoven var væk. Så kom røgen, sort som nat. Til sidst lå jernet koldt.','ild rod skygge is'],
  ['Natten kom først. Et bål holdt den ude, til frosten slukkede det. Kun det, der gror, sov videre.','skygge ild is rod'],
  ['Det grønne brød stenen. Vinteren fyldte sprækken. Flammen åbnede den, og mørket slap ud.','rod is ild skygge'],
  ['Alt var frosset. Så faldt mørket. I mørket groede det, og solen brændte det af.','is skygge rod ild'],
  ['Mørket under et træ, træet under sneen, sneen over gløderne.','skygge rod is ild'],
  ['Ilden døde i sneen. Rødderne drak vandet, og så faldt natten.','ild is rod skygge'],
  ['Først vinter, så forår, så sommerens hede, så lange nætter.','is rod ild skygge'],
  ['Et frø i jorden. Et lyn i træet. En skygge af aske. En tavs frost.','rod ild skygge is']];
/* det, der er ridset i væggen i de skjulte rum */
const RIDSER=['Ridset i væggen: "Abbeden gik ned med knebelen. Han kom op uden skygge."','Ridset i væggen: "Vi murede os inde. Den kan ikke låne en mund, der er lukket."','Ridset i væggen: "Tæl slagene. Når der er tretten, er det ikke klokken, der ringer."','Ridset i væggen: "Brok smedede døren. Han bad os om ikke at sige, hvad den skulle holde ude."','Ridset i væggen: "Den lærte min mors stemme på én nat. Jeg svarede. Undskyld."','Ridset i væggen: "Kong Hald betalte for tavshed. Han fik den."','Ridset i væggen: "Syv dybder. Vi talte kun til fem, før rebet slap op."','Ridset i væggen: "Hvis du læser det her, så grav aldrig ved det sorte kryds om natten."'];
const RUMNAVN=['Munkenes gemme','Det tilmurede kapel','Smedens kammer','Den tavse celle','Relikviekammeret','Kong Halds skatkiste'];
/* væsner, man kun møder en sjælden gang. omr er de områder, de holder til i */
const SJAELDNE={guldkongen:{n:'Guldkongen',k:'skel',mods:['skjold','sej','opild'],sc:1.5,farve:[.75,.5,.1,.75],omr:['mark','kloster'],ord:'Han blev begravet med alt sit guld. Han er vågnet for at tælle det.'},
  hvide:{n:'Den hvide jæger',k:'jager',mods:['hurtig','frost','spring'],sc:1.35,farve:[.85,.95,1,.8],omr:['skov','rede'],ord:'Tove siger, at han jagede her, før skoven døde.'},
  slagge:{n:'Slaggehjertet',k:'golem',mods:['ild','regn','sej'],sc:1.3,farve:[1,.25,.05,.35],omr:['slagge','glod'],ord:'Et stykke af smedjen, der blev ved med at slå.'},
  abbed:{n:'Den trettende munk',k:'cult',mods:['straale','lyn','skjold'],sc:1.4,farve:[.8,.7,.25,.6],omr:['kloster','spejl'],ord:'Klostret havde tolv munke. Ingen ved, hvem han er.'},
  stoeber:{n:'Klokkestøberen',k:'brute',mods:['staerk','brag','magnet'],sc:1.25,farve:[.7,.42,.12,.6],omr:['glod','hoj'],ord:'Han støbte klokken og bad om at blive glemt.'},
  gammel:{n:'Den ældste af de blege',k:'wraith',mods:['vamp','mangfold','hurtig'],sc:1.6,farve:[.7,.9,1,.5],omr:['dyb','spejl','hjerte'],ord:'Den faldt længe før dig.'},
  moerkbyld:{n:'Sorte Signe',k:'jager',mods:['sump','genfoedt','staerk'],sc:1.45,farve:[.1,.06,.16,.85],omr:['skov','hule','hoj'],ord:'Hun solgte kort til skatte, der ikke var der.'},
  edder:{n:'Tusindben',k:'imp',mods:['sump','mangfold','hurtig'],sc:2,farve:[.15,.5,.1,.7],omr:['rede','hule','mark'],ord:'Æggemoderens første barn.'},
  revne:{n:'Den, der gik forkert',k:'vaern',mods:['laenket','skjold','straale'],sc:1.4,farve:[.45,.15,.9,.6],omr:['revne','dyb'],ord:'Den ligner en helt. Den har dit sværd.'},
  krukke:{n:'Krukkeånden',k:'wraith',mods:['regn','skjold','spring'],sc:1.35,farve:[.75,.4,.16,.75],omr:[],ord:'Nogen boede i de krukker.'}};
Object.assign(LOOT,{hemrum:[{q:[.65,2,3],item:{},lv:1},{p:.6,gem:1},{p:.4,rune:1},{n:4,gold:[8,16,1.2]},{p:.5,pot:1}],gaade:[{q:[.6,2,3],item:{},lv:1},{gem:1},{p:.45,rune:1},{n:3,gold:[8,16,1.2]}],
  skat:[{q:[.55,3,4],item:{},lv:1},{n:2,q:[.6,2],item:{luck:2.2},lv:1},{gem:2},{p:.6,rune:1},{n:9,gold:[8,16,1.4]}],sjaelden:[{p:.5,first:1,item:{q:4},lv:1},{q:[.6,3,2],item:{},lv:1},{n:2,gem:1},{rune:1},{n:7,gold:[8,16,1.3]},{pot:1}]});
/* Folk, der kan reddes og flytter ind i lejren (lejr.js). a og f er stedet, plads er boden i lejren, ting er det, der står ved den. op er prisen for at udvide boden */
const FOLK={
  sigrid:{n:'Sigrid',t:'Urtekone',a:'mark',f:0,plads:[5.6,23.6],kald:'Herovre! De tager mine urter, og så tager de mig!',tak:'Jeg kan koge noget stærkt af næsten ingenting. Vis mig bare vejen til jeres lejr.',hej:'Her lugter af aske og våd uld. Jeg får gang i gryden.'},
  ib:{n:'Gamle Ib',t:'Kistevogter',a:'skov',f:0,plads:[5.3,19.7],kald:'Jeg har nøglerne! De får dem ikke! Hører du? De får dem ikke!',tak:'Jeg har passet på andres ting i fyrre år. Jeg kan passe på dine.',hej:'Din kiste er for lille. Jeg har gjort plads til tolv ting mere.'},
  vigga:{n:'Vigga',t:'Kortmager',a:'slagge',f:0,plads:[8.8,24.9],kald:'Du der! Jeg ved, hvor der ligger noget. Få mig ud, så siger jeg det.',tak:'Jeg har tegnet hver sten herude. Også dem, der flytter sig.',hej:'Godt lys her. Kom forbi, hvis du vil vide, hvor du skal grave.'},
  kaare:{n:'Kåre',t:'Dusørjæger',a:'kloster',f:1,plads:[21.4,35],kald:'Fire mod én. Det plejer at være mig, der er de fire.',tak:'Jeg skylder dig. Og jeg betaler altid. Det er hele mit fag.',hej:'Jeg har sat en tavle op. Der er penge i at gøre det, du gør i forvejen.'},
  odd:{n:'Odd',t:'Stenhugger',a:'kloster',f:2,plads:[6.2,36.2],kald:'De vil have mig til at hugge et ansigt. Jeg vil ikke se det ansigt.',tak:'Jeg hugger hellere dit. Sten husker længere end folk.',hej:'Tre blokke, tre støtter. Bring mig guld og jernstøv, så gør stenen dig stærkere.'},
  liv:{n:'Liv',t:'Skjald',a:'glod',f:0,plads:[25.6,39.2],kald:'Den bad mig synge. Jeg har bidt mig i tungen i tre dage.',tak:'Endelig. Jeg har en sang til dig. Du skal bare vælge hvilken.',hej:'Her er stille nok til at synge. Vælg en sang, så følger den dig ned.'}};
const LEJR={op:[[700,25],[2600,80]],eliksir:2,bryg:{t:480,mere:[1,1.3,1.6],pris:l=>40+l*18},kort:l=>180+l*45,rygte:l=>120+l*30,minde:{max:10,pris:n=>[Math.round(300*Math.pow(1.45,n)),12+n*9]},dus:[2,3,4],landsby:2};
const BRYG={klinge:['Klingebryg','mere skade',{ed:12}],bark:['Barkbryg','mere liv',{hpp:15}],guld:['Guldbryg','flere fund og mere guld',{mf:20,gf:20}],nat:['Nattebryg','kritisk chance og angrebsfart',{crit:5,as:8}]};
const MINDER={ulv:['Ulvestøtten','skade',{dpp:1.5}],bjerg:['Bjergstøtten','liv',{hpp:1.5}],krage:['Kragestøtten','fund og guld',{mf:2,gf:2}]};
const SANGE={vej:['Vejsangen','erfaring',{},.08],skat:['Sangen om sølvet','flere fund',{mf:12},0],vagt:['Vagtsangen','liv, der kommer igen',{reg:1.2,hpp:4},0],klinge:['Klingernes vise','kritisk skade',{cdm:14},0]};
/* dusører: [tekst, hvad der tælles, antal, løn i forhold til niveauet] */
const DUSOER={anf:['Fæld anførere med navn','anfører',3,1.3],kant:['Skub fjender ud over kanten','kant',10,1],spraeng:['Spræng tønder i kamp','sprængt',12,.9],revne:['Luk revner','revne',2,1.5],rum:['Find skjulte rum','rum',2,1.4],vaelt:['Vælt søjler og mure','væltet',5,1],gaade:['Løs en gåde','gåde',1,1.2],boss:['Fæld en boss','boss',1,1.4],drab:['Ryd op','drab',150,1.1],flok:['Spræng eller knus tre på én gang','storbrag',5,1.2],bro:['Lad en bro falde under dem','bro',3,1.2],skat:['Grav en skat op','skat',1,1.3]};
/* ---------- Kæmper (kaemper.js) ----------
   En kæmpe står i dybet ved siden af en afsats. Hænderne og det, den bærer på brystet, kan slås i stykker hver for sig, og hver del tager et angreb med sig.
   del: hvor stor en del af kæmpens liv en enkelt del har. nede: hvor længe hovedet ligger på afsatsen efter et hovedstød og efter en knust del. */
const KAEMPER={
  regler:{del:.17,nede:3.4,knust:4.2,haandHvil:1.9,ro:.75,vaagn:12.5,loeft:4.8,skaelv:{r:2.6,mul:.8},rod:{ro:.7,cd:2.6,r:2.8,mul:.9,hold:1},slagge:{cd:1.3,r:2.6,mul:1.1}},
  kolos:{land:'mark',lv:7,theme:'kloster',c:[.35,.65,1],lc:0x5aa8ff,hex:'#8cc4ff',sted:'Klokkeskrænten',dele:{v:'Venstre næve',h:'Højre næve',b:'Den stjålne klokke'},
    start:'Klokken. Jeg bar den op. Lad mig få lov at sætte den.',sidste:'Jeg er træt. Hvorfor er jeg så træt?',doed:'Nu er der stille. Tak.'},
  rod:{land:'skov',lv:11,theme:'skov',c:[.4,1,.3],lc:0x7aff5a,hex:'#b4f08a',sted:'Rodens rand',dele:{v:'Den krumme gren',h:'Den lange gren',b:'Rodhjertet'},
    start:'Den vågner ikke for lyd. Den vågner for varme.',sidste:'Barken åbner sig. Der er nogen derinde.',doed:'Skoven trækker vejret igen.'},
  slagge:{land:'slagge',lv:15,theme:'glod',c:[1,.42,.08],lc:0xff6a20,hex:'#ffb060',sted:'Slaggekongens kar',dele:{v:'Den hule klo',h:'Hammerhånden',b:'Ovnen'},
    start:'Kharn smed mig væk. Jeg blev bare ved med at størkne.',sidste:'Hældt ud. Hældt ud. Altid hældt ud.',doed:'Kold. Endelig kold.'}};
Object.assign(FOES,{
  kolos:{n:'Klokkekolossen',ro:99,hp:5600,dmg:30,spd:0,r:1.25,reach:30,wind:1,cd:1,xp:380,boss:1,kz:1,fc:[.35,.65,1],lc:0x5aa8ff,gore:['#9a958c','#5c5a58']},
  rod:{n:'Den gamle rod',ro:99,hp:6300,dmg:32,spd:0,r:1.25,reach:30,wind:1,cd:1,xp:460,boss:1,kz:1,fc:[.4,1,.3],lc:0x7aff5a,gore:['#6a4a2a','#9fe070']},
  slagge:{n:'Slaggekongen',ro:99,hp:6800,dmg:34,spd:0,r:1.25,reach:30,wind:1,cd:1,xp:560,boss:1,kz:1,fc:[1,.42,.08],lc:0xff6a20,gore:['#ff7a20','#3d1f1a']},
  kdel:{n:'Kæmpens del',ro:99,hp:100,dmg:1,spd:0,r:.95,reach:0,wind:1,cd:9,xp:0,heavy:1,kz:1,gore:['#9a958c','#5c5a58']}});
Object.assign(LOOT,{kaempedel:[{q:[.12,4,3],item:{},lv:1},{q:[.5,2],item:{luck:1.8}},{p:.6,gem:1},{p:.35,rune:1},{n:4,gold:[8,16,1.2]},{pot:1}]});
Object.assign(POW,{skaelv:'Hvert tiende slag i træk får jorden til at skælve.',rodfast:'Står du stille, griber rødder fat i fjenderne omkring dig.',slaggehud:'Når du bliver ramt, sprøjter glohed slagge ud over fjenderne.'});
UNI.push({k:'g',n:'Kolossens greb',s:{arm:20,str:8,hp:40,cdm:14},pw:'skaelv',lv:6,from:'kolos'},{k:'b',n:'Rodens trin',s:{arm:18,hpp:10,reg:5},pw:'rodfast',lv:10,from:'rod'},{k:'h',n:'Slaggekongens krone',s:{arm:30,hp:80,ed:22,burn:20},pw:'slaggehud',lv:14,from:'slagge'});
/* ---------- Følgesvende (svende.js) ----------
   Fire, man finder i verden. Én går med ad gangen, og hver har sit eget udstyr på tre pladser. a og f er stedet, wp er den slags våben, svenden kan bruge.
   mul er slagets styrke i forhold til en helt med samme udstyr, liv er i forhold til en helts liv. */
const SVREG={op:18,ro:5,heler:.03,vaaben:.3,legende:1.4,langt:9,snak:75};
const SVENDE={
  asger:{n:'Asger',t:'Skjoldbærer',look:'knight',tint:[.55,.44,.2,.5],a:'mark',f:0,wp:'heavy',plads:['w','a','m'],mul:.42,liv:1.5,cd:9,evne:['Skjoldbrag','Slår skjoldet i jorden. Fjender tæt på bliver svimle, og du får mere rustning et øjeblik.'],
    kald:'Tag dem fra venstre! Nej, dit venstre!',tak:'Jeg har båret skjold for fire herrer. De er døde. Du ser ud til at kunne holde dig på benene.',hvile:['Skal vi?','Skjoldet er tungt. Det er meningen.','Jeg går forrest. Det plejer jeg.'],
    ord:{mark:'Min far ligger her et sted. Vi lader ham ligge.',skov:'Træer uden fugle. Hold øje med rødderne.',slagge:'Varmen kryber op gennem støvlerne.',kloster:'Jeg har stået vagt ved den dør. Dengang sang de derinde.',glod:'Smeder. Jeg skylder altid smeder penge.',hjerte:'Hvis den kalder på mig med min mors stemme, så slå mig.',dyb:'Hvor langt ned har du tænkt dig?',revne:'Det her sted findes ikke i morgen. Godt.',kaempe:'Den der er større end mit skjold.',hule:'Lavt til loftet. Pas på hjelmen.'},
    sejr:['Den bliver liggende.','Godt. Næste.'],faldt:'Jeg sætter mig lige lidt.',lav:'Bag mig! Nu!'},
  thyra:{n:'Thyra',t:'Den, der huskede',look:'archer',tint:[.35,.5,.62,.4],a:'skov',f:0,wp:'blade',plads:['w','a','r'],mul:.36,liv:.85,skyd:1,cc:[.5,.8,1],lc:0x7ac0ff,cd:7,evne:['Pilevifte','Skyder fem pile gennem rækken og mærker den stærkeste. Mærkede fjender tager 18 % mere skade.'],
    kald:'Skyd ikke. Jeg er en af dem, men jeg husker mit navn.',tak:'Thyra. Jeg siger det hver morgen, så det bliver siddende. Thyra.',hvile:['Jeg sover ikke. Jeg tæller.','Thyra. Ja, det er mig.','Buen knirker. Det gør jeg også.'],
    ord:{mark:'Jeg vågnede tre rækker derfra. Alene.',skov:'Her blev jeg skudt. Pilen sad i mange år.',slagge:'Det tørrer mine knogler ud. Det er næsten rart.',kloster:'De sang mig ned i jorden herinde.',glod:'Kæder til de levende. Klokker til de døde.',hjerte:'Den siger mit navn. Den siger det forkert.',dyb:'Jo længere ned, jo færre husker noget.',revne:'Det flimrer. Som dengang jeg var ny.',kaempe:'Sigt efter hænderne.',hule:'Stille. Jeg kan høre vand.'},
    sejr:['Hvil. Rigtigt, denne gang.','Den glemte at dukke sig.'],faldt:'Jeg har prøvet det før. Vent på mig.',lav:'Du bløder. Jeg misunder dig lidt.'},
  mads:{n:'Broder Mads',t:'Lægemunk',look:'cult',tint:[.75,.68,.5,.75],a:'kloster',f:0,wp:'staff',plads:['w','a','m'],mul:.3,liv:1,skyd:1,cc:[1,.8,.35],lc:0xffd070,cd:11,evne:['Håndspålæggelse','Heler dig, når du er hårdt såret, og brænder de fjender, der står tæt på dig.'],
    kald:'Bror! Søster! Hvem du end er! Skynd dig!',tak:'Jeg sprang fra, da de begyndte at messe baglæns. Jeg kan lægge forbindinger, og jeg kan bede højt.',hvile:['Har du drukket vand i dag?','Jeg beder for os begge. Mest for dig.','Klokken er tavs. Det er den bedste lyd, jeg ved.'],
    ord:{mark:'Så mange kors, og ingen til at læse navnene.',skov:'Vi samlede urter her om foråret.',slagge:'Asken er fra klostret. Jeg kan lugte røgelsen.',kloster:'Min celle var den tredje til venstre. Lad os ikke kigge.',glod:'Jeg troede, at helvede var et billede.',hjerte:'Morvar hørte den i syv år. Hold dig for ørerne.',dyb:'Jeg har ikke flere bønner til de her etager.',revne:'Skabt i går, væk i morgen. Herren har humor.',kaempe:'Det der er ikke med i bogen.',hule:'Nogen har boet her. Se, et leje.'},
    sejr:['Gå i fred. Eller bare gå.','Amen. Hvem har mere vand?'],faldt:'Åh. Så ondt gør det altså.',lav:'Hold stille, så jeg kan komme til!'},
  noegle:{n:'Nøgle',t:'Tam edderkop',look:'imp',tint:[.12,.42,.5,.75],a:'rede',f:0,wp:null,plads:['m','r','g'],mul:.34,liv:.9,sc:1.25,cd:8,evne:['Spind','Kaster et net, der holder fjender fast. Den henter også guld, sten og eliksirer til dig.'],
    kald:'Klik. Klik klik.',tak:'Klik! (Den lægger en rusten nøgle foran dig og ser stolt ud.)',hvile:['Klik.','Klik klik klik.','(Den sover med alle otte øjne åbne.)'],
    ord:{mark:'Klik. (Den graver. Der er ingenting.)',skov:'(Den gemmer sig bag dit ben.)',slagge:'Klik! Klik! (Den danser på de varme sten.)',kloster:'(Den spinder en tråd fra dør til dør.)',glod:'Klik. (Den er hjemme.)',hjerte:'(Den siger ingenting. Det har den aldrig gjort før.)',dyb:'Klik? (Den kigger ned. Så på dig.)',revne:'(Den prøver at æde væggen.)',kaempe:'(Den måler kæmpen med et forben.)',hule:'Klik klik! (Den har fundet en ske.)'},
    sejr:['Klik!','(Den sætter sig på toppen.)'],faldt:'(Den ruller sig sammen til en kugle.)',lav:'KLIK!'}};
const SVVAL={dmg:5,ed:1.5,as:1.4,crit:1.6,cdm:.4,hp:.6,hpp:3.5,arm:1.2,vit:1.6,str:1,dex:1,ene:1,reg:2,burn:.8};
/* ---------- Mål på lang sigt (bog.js) ----------
   Monsterbogen: hver slags fjende har tre sider, som åbner efter et antal faldne. Hver side giver bog.skade % mere skade mod netop den slags. */
const BOGREG={skade:3,stoev:4,trin:{let:[30,200,800],tung:[12,80,300],sjaelden:[15,100,400],herre:[1,5,15],kaempe:[1,3,8]}};
const BOG={
  skel:['let','En, der blev lagt i jorden og rejst igen. Den ved ikke, hvem den var.','Langsom og modig. Slå flere på én gang, så når den aldrig at løfte armen.'],
  imp:['let','Klækket i varm aske. Den spiser gløder og bider alt, der ikke er en glød.','Kommer altid i flok og tåler næsten intet.'],
  cult:['let','Han meldte sig frivilligt. Det er det værste ved ham.','Kaster på afstand og går baglæns. Rul hen til ham.'],
  archer:['let','Buen er vokset fast i hånden. Pilene laver den af sine egne ribben.','Står stille, når den sigter. Et sidelæns skridt er nok.'],
  wraith:['let','Det, der er tilbage af et skrig, når ingen hørte det.','Bliver usynlig og dukker op bag dig. Vent, og slå så.'],
  brute:['tung','Den vogtede de døde. Nu vogter den dem mod at blive døde igen.','Slår i en ring om sig selv. Gå ud af ringen, og gå så ind igen.'],
  golem:['tung','Slagge i form af en mand. Smedene lavede den for at få fri om søndagen.','Efterlader brændende jord, når den falder. Bliv ikke stående.'],
  aander:['sjaelden','En dødemaner læser navne op, og navnene rejser sig.','Fæld den først, ellers bliver du aldrig færdig.'],
  vaern:['sjaelden','Skjoldet er en kirkedør. Man kan stadig se hængslerne.','Skjoldet dækker forfra. Kom om på siden, eller slå hårdt.'],
  jager:['sjaelden','Den løb hjem fra krigen. Den er ikke holdt op med at løbe.','Springer i en lige linje. Rul til siden, når den dukker sig.'],
  byld:['sjaelden','Et barn af smeltediglen. Den vil bare være tæt på nogen.','Eksploderer. Få den til at gøre det hos sine venner.'],
  sanger:['sjaelden','Hun synger den samme linje, og alle omkring hende bliver stærkere.','Afbryd sangen med et tungt slag eller en svimlende evne.'],
  tyv:['herre','Den stjæler ikke for at blive rig. Den stjæler, fordi det rasler.','Den løber fra dig og taber guld for hvert slag. Skær vejen af.'],
  boss:['herre','Abbed Morvar hørte Stemmen i syv år. Så begyndte han at svare.','Når klokken lyser, så stil dig der, hvor ringen ikke er.'],
  demon:['herre','Kharn smedede kæden, der skulle holde Stemmen fast. Han smedede den for kort.','Efter det store slag sidder hammeren fast. Det er dit øjeblik.'],
  stemme:['herre','Den har aldrig haft en krop før. Den lånte denne af alle, der lyttede.','Den lyver om, hvor den er. Se på gulvet, ikke på den.'],
  moder:['herre','Hver rede har en moder. Denne her har aldrig forladt sin.','Knus æggene, før de klækker.'],
  hald:['herre','Kong Hald tog sin hær med i graven. Ingen spurgte hæren.','Når han kalder på hæren, står han selv stille.'],
  skygge:['herre','Den gør alt det, du gør. Den mener det bare.','Den bruger dine egne evner. Du ved, hvornår de er brugt op.'],
  kolos:['kaempe','Et klokketårn, der rejste sig, da klokken faldt.','Slå hånden, når den ligger på broen. Falder begge, falder hovedet.'],
  rod:['kaempe','Skoven døde. Roden fik ikke besked.','Knus æggene, og bliv ikke stående på det bløde.'],
  slagge:['kaempe','Alt det, smedjen smed væk i hundrede år, smeltet sammen og fornærmet.','Han køler af, når han har spyttet. Slå brystet der.']};
/* Bedrifter: [id, gruppe, navn, tekst, tæller, trin]. Trin nr. n giver n hæder. Tællerne er H.tael, eller en funktion i bog.js */
const BEDR=[
  ['mange','Kamp','Mange af dem','Fæld {0} fjender','kills',[250,1500,6000]],['navn','Kamp','Navnløse nu','Fæld {0} anførere','anfører',[3,20,80]],
  ['fald','Kamp','Høje fald','Fæld {0} bosser','boss',[3,12,40]],['kaempe','Kamp','Tårnfald','Fæld {0} forskellige kæmper','kaemper',[1,3]],
  ['proeve','Kamp','Prøvet og bestået','Bestå {0} styrkeprøver','proeve',[3,15,50]],['doedsport','Kamp','Tilbage fra de døde','Saml {0} dødsmærker','doedsmaerker',[1,10,30]],
  ['kaede','Kamp','Uden at trække vejret','Nå en kæde på {0} slag','kæde',[60,150,400]],['flok','Kamp','Alle på én gang','Fæld {0} fjender på tre sekunder','flok',[8,14,20]],
  ['parade','Kamp','Det så jeg komme','Lav {0} perfekte parader','parade',[15,120]],['ren','Kamp','Ikke en skramme','Fæld {0} bosser uden at blive ramt','ren',[1,5]],['taend','Kamp','På et hængende hår','Fæld {0} bosser med under en tiendedel af dit liv tilbage','taend',[1,5]],
  ['rum','Verden','Nogen har muret en dør til','Find {0} skjulte rum','rum',[3,15]],['gaade','Verden','Svaret er nej','Løs {0} gåder','gåde',[3,12]],['skat','Verden','Kryds på kortet','Grav {0} skatte op','skat',[1,8]],
  ['nat','Verden','Natarbejde','Fæld {0} fjender ude i natten','nat',[50,600]],['sjael','Verden','Sjældne bekendtskaber','Fæld {0} forskellige sjældne væsner','sjael',[3,10]],['rev','Verden','Trin for trin','Nå trin {0} i revnerne','rev',[3,10,25]],['dyb','Verden','Ingen bund','Nå etage {0} i det endeløse dyb','dyb',[5,15,40]],
  ['toende','Omgivelser','Pas på, den er tung','Spræng {0} tønder','sprængt',[15,100]],['brag','Omgivelser','Storbrag','Ram mindst tre fjender med samme brag {0} gange','storbrag',[3,25]],['kant','Omgivelser','Den korte vej ned','Skub {0} fjender ud over kanten','kant',[10,100]],
  ['bro','Omgivelser','Det holder nok','Lad en bro falde under dine fjender {0} gange','bro',[1,10]],['vaelt','Omgivelser','Løst murværk','Vælt {0} søjler og mure','væltet',[5,40]],['lyn','Omgivelser','Himlen hjalp til','Lad himlen ramme {0} fjender','lyn',[5,60]],['krukke','Omgivelser','Husundersøgelse','Smadr {0} krukker, kasser og tønder','smadret',[100,800,3000]],
  ['roed','Bytte','Den orange stråle','Saml {0} legendariske ting op','legende',[1,8,30]],['saet','Bytte','Det passer sammen','Bær fire dele af samme sæt','saet',[1]],['ord','Bytte','Rigtigt stavet','Lav {0} runeord','runeord',[1,6]],
  ['smed','Bytte','Slidte ambolte','Forstærk udstyr {0} gange','smed',[10,60]],['guld','Bytte','Det rasler','Saml {0} guld op','guld',[3000,30000]],['dele','Bytte','Et stykke af en kæmpe','Knus {0} dele af kæmper','kdel',[2,9]],
  ['folk','Folk','Ingen efterlades','Red {0} folk til lejren','folk',[2,6]],['svend','Folk','Ikke alene længere','Find {0} følgesvende','svend',[1,4]],['side','Folk','Småting er også ting','Klar {0} sideopgaver','side',[4,12]],
  ['hist','Folk','Tavshed','Hør Stemmen holde op','hist',[1]],['dag','Folk','Hver sin dag','Klar dagens prøve {0} gange','dag',[1,7]],['trekl','Folk','Flere liv','Hav {0} helte på niveau 10','helte',[2,3]],
  ['bog','Folk','Den, der læser','Åbn {0} sider i monsterbogen','sider',[8,25,50]],['mest','Folk','Efter toppen','Nå mesterskab {0}','mester',[5,25,75]]];
/* Hæder: [hvor meget, titel, gave, tekst]. Titlen kan bæres ved navnet */
const HAEDER=[[5,'Askefødt',{stoev:15},'15 jernstøv'],[12,'Lygtebærer',{sp:1},'et evnepoint'],[22,'Broløber',{guld:1500},'1.500 guld'],[34,'Klokkehører',{sp:1},'et evnepoint'],[48,'Navnekender',{leg:1},'en legendarisk ting'],[64,'Kæmpefælder',{ap:6},'6 egenskabspoint'],[82,'Dybets gæst',{sp:2},'to evnepoint'],[102,'Den, der bliver',{leg:2},'to legendariske ting']];
/* Mesterskab: niveauerne stopper ved top, og derefter giver erfaring mesterpoint. vokser er, hvor meget mere hvert point koster */
const MEST={top:40,vokser:.07,max:50,grene:{
  kamp:{n:'Klinge',d:'+3 % skade',s:{ed:3},trin:[[5,'+6 % kritisk chance'],[10,'35 % mere skade mod fjender, der ikke er såret endnu'],[20,'Den ultimative evne lades 30 % hurtigere']]},
  vaern:{n:'Værn',d:'+2 % liv',s:{hpp:2},trin:[[5,'+3 rustning pr. niveau'],[10,'Eliksirer heler 15 % mere og giver rustning i fire sekunder'],[20,'Et dræbende slag efterlader dig med 30 % liv. Højst hvert andet minut']]},
  faerd:{n:'Færd',d:'+0,5 % fart og hurtigere evner',s:{ms:.5,cdr:.5},trin:[[5,'+3 mana i sekundet'],[10,'25 % mere skade i to sekunder efter et rul'],[20,'Rullet er klar 25 % hurtigere']]},
  held:{n:'Held',d:'+4 % flere fund og 5 % mere guld',s:{mf:4,gf:5},trin:[[5,'Plads til to eliksirer mere'],[10,'Anførere og bosser taber en ting mere'],[20,'Dobbelt så stor chance for legendariske ting']]}}};
/* ---------- Dag, nat og vejr (vejr.js) ----------
   Uret går, mens man spiller. Et døgn er laengde sekunder, og faserne begynder ved fra (0 til 1). Lyset er faktorer ganget på områdets egne farver:
   amb = grundlys, fog = afgrund, warm = fakler, maane = lyset ovenfra og dets styrke, taage = tågen over gulvet. */
const DOGN={laengde:840,start:.52,blod:.07,faser:{
  morgen:{fra:0,n:'Morgen',amb:[1.75,1.45,1.45],fog:[1.7,1.35,1.35],warm:.9,maane:[1,.82,.72,1.1],taage:1.8},
  dag:{fra:.09,n:'Dag',amb:[2.6,2.5,2.3],fog:[1.9,1.8,1.65],warm:.78,maane:[1.05,.96,.84,1.55],taage:.7},
  skumring:{fra:.5,n:'Skumring',amb:[1.12,1,.95],fog:[1.1,1,1],warm:1,maane:[.95,.83,.86,1],taage:1},
  nat:{fra:.6,n:'Nat',amb:[.74,.82,1.06],fog:[.7,.8,1.1],warm:1.14,maane:[.62,.77,1,1.15],taage:1.2}},
  /* lejren, når den følger døgnet hos spilleren (indstillingen "Lejren følger dit døgn"). kl er telefonens klokkeslæt over for uret: [time, ur].
     luft = [r,g,b,hvor meget] er himlens egen farve hen over omgivelserne, sol = hvor lyset står i forhold til helten,
     himmel = skyerne nede omkring lejren, pletter = hvor meget faklerne kun lyser i små øer af lys (0 som i landene). Rør kun ved lyset her, aldrig ved priser eller gaver */
  lejr:{kl:[[0,.76],[6,1],[6,0],[9,.09],[17,.5],[20,.6],[24,.76]],faser:{
    morgen:{amb:[9,4.4,2.3],fog:[2.6,1.3,1],warm:.32,maane:[1.6,.78,.36,3.6],taage:1.1,luft:[.4,.18,.08,.65],sol:[-8.5,8,3],himmel:[.75,.36,.18,.9],pletter:.8},
    dag:{amb:[13,9.8,6.4],fog:[2.4,1.9,1.7],warm:.2,maane:[1.32,1.04,.68,2.9],taage:.2,luft:[.27,.28,.25,.75],sol:[-3.4,13.5,1.8],himmel:[.46,.58,.64,.9],pletter:.8},
    skumring:{amb:[2.6,1.15,1.6],fog:[1.5,.8,.95],warm:.95,maane:[1.25,.58,.5,1.3],taage:.8,luft:[.13,.05,.08,.55],sol:[6.5,10,2.5],himmel:[.2,.075,.12,.8],pletter:.85},
    nat:{amb:[.75,1,1.75],fog:[.4,.5,.85],warm:.8,maane:[.42,.64,1.05,.9],taage:.6,luft:[.008,.016,.045,.5],sol:[-3.4,13.5,1.8],himmel:[.012,.02,.05,.8],pletter:1}}},
  nat:{xp:1.25,fund:25,skade:1.12,flokke:2,mix:['wraith','wraith','skel','jager']},
  skift:{dag:['Det bliver lyst','Nattens væsner går hjem'],nat:['Natten falder på','Fjenderne slår hårdere, men giver mere erfaring og bedre fund']}};
/* vejret skifter hvert tid sekund og er forskelligt fra land til land. Hver slags gør én ting ved kampen */
const VEJR={tid:[110,230],klar:.42,
  hvor:{camp:['regn','sne'],mark:['regn','taage','torden','sne'],skov:['taage','regn','sporer','torden'],slagge:['aske','gloed','aske']},
  regn:{n:'Regn',t:'Ild slukker dobbelt så hurtigt',c:'#9fd0ff',ild:.5,vaad:1,amb:.9,maane:.75,taage:1.3,ned:0},
  torden:{n:'Tordenvejr',t:'Lynet slår ned, hvor ringen lyser. Lok fjenderne derhen',c:'#bcd8ff',ild:.5,vaad:1,amb:.84,maane:.6,taage:1.3,ned:0,lyn:{cd:[4.5,8],v:1.15,r:1.9,skade:.85,fjender:.24}},
  taage:{n:'Tåge',t:'Fjenderne ser dig først, når du er tæt på',c:'#c4d4da',syn:.55,amb:1.08,fog:1.5,maane:.8,taage:2.1,ned:-1},
  sne:{n:'Sne',t:'Fjenderne går langsommere',c:'#e6f2ff',fart:.86,sne:1,amb:1.18,fog:1.25,taage:1.1,ned:1},
  aske:{n:'Askeregn',t:'Ild brænder længere',c:'#c9b8a8',ild:1.5,amb:.94,fog:1.15,taage:1.5,ned:2},
  gloed:{n:'Glødestorm',t:'Gløder falder, hvor ringen lyser. Lok fjenderne derhen',c:'#ffb070',ild:1.5,amb:1.1,fog:1.35,taage:.9,ned:3,lyn:{cd:[3.5,6.5],v:1.1,r:1.5,skade:.7,fjender:.16,ild:1}},
  sporer:{n:'Lysende sporer',t:'Du får mana hurtigere tilbage',c:'#8affd0',mana:5,amb:1.04,fog:1.1,taage:1.5,ned:4}};
/* ---------- Udseende, som findes i spillet (udseende.js) ----------
   Det ændrer kun, hvordan helten ser ud. Alt, der er fundet, kan bruges af alle helte. dele er navne på modeller, hvor * er heltens egen klasse.
   k: hvordan det findes, h: teksten om det, naar: reglen. Farver og kapper uden naar ligger i verden (UDFUND). */
const UDFUND={kiste:.09,anfører:.16,hemmelig:.4,boss:.5};
const UDS={
  hoved:{n:'Hoved',l:{
    skjult:{n:'Uden hjelm',fri:1},
    hjelm:{n:'De dødes hjelm',h:'Åbn første side om de sjæleløse',naar:()=>bogSider('skel')>0},
    hue:{n:'Skyttens hue',h:'Åbn første side om gravskytterne',naar:()=>bogSider('archer')>0},
    horn:{n:'Løberens horn',h:'Åbn første side om gravløberne',naar:()=>bogSider('jager')>0},
    maske:{n:'Kultens maske',h:'Åbn første side om kultisterne',naar:()=>bogSider('cult')>0},
    maner:{n:'Dødemanerens horn',h:'Åbn første side om dødemanerne',naar:()=>bogSider('aander')>0},
    konge:{n:'Kongehjelmen',h:'Fæld Kong Hald',naar:()=>H.boss.hald},
    hat:{n:'Glødehatten',h:'Fæld Kharn Smeltefyrste',naar:()=>H.boss.demon},
    haette:{n:'Den hornede hætte',h:'Fæld Skyggen af dig',naar:()=>H.boss.skygge},
    krone:{n:'Stemmens krone',h:'Fæld Stemmen i dybet',naar:()=>H.boss.stemme}}},
  dragt:{n:'Dragt',l:{
    let:{n:'Rejsetøj',fri:1},
    fuld:{n:'Fuld dragt',h:'Få titlen Lygtebærer',naar:()=>(H.hrang||0)>1},
    knogle:{n:'Knogledragten',h:'Åbn anden side om gravvogterne',naar:()=>bogSider('brute')>1},
    ridder:{n:'Gravridderens panser',h:'Fæld Klokkekolossen',naar:()=>H.boss.kolos},
    vaever:{n:'Skyggevæverens læder',h:'Fæld Den gamle rod',naar:()=>H.boss.rod},
    heks:{n:'Askeheksens klæder',h:'Fæld Slaggekongen',naar:()=>H.boss.slagge}}},
  kappe:{n:'Kappe',l:{
    ingen:{n:'Uden kappe',fri:1},
    fin:{n:'Den lange kappe',h:'Find tre følgesvende',naar:()=>Object.keys(H.svende||{}).length>2},
    las:{n:'Lasekappen',h:'Red to folk til lejren',naar:()=>Object.keys(FOLK).filter(folk).length>1},
    ridderk:{n:'Riddernes skørt',h:'Find fem skjulte rum',naar:()=>(H.tael.rum||0)>4},
    heksek:{n:'Heksens sløjfer',h:'Løs fire gåder',naar:()=>(H.tael['gåde']||0)>3},
    morvar:{n:'Morvars kappe',h:'Fæld Abbed Morvar',naar:()=>H.boss.boss}}},
  farve:{n:'Farve',tekst:'Farver ligger i kister, i skjulte rum og hos anførere',l:{
    blod:{n:'Blod',s:[.2,.012,.014],m:[.36,.26,.23],fund:1},midnat:{n:'Midnat',s:[.03,.05,.2],m:[.3,.36,.55],fund:1},mos:{n:'Mos',s:[.07,.15,.05],m:[.4,.36,.2],fund:1},
    ben:{n:'Ben',s:[.5,.44,.33],m:[.62,.56,.44],fund:1},guld:{n:'Kongeguld',s:[.24,.12,.02],m:[.95,.58,.14],fund:1},ravn:{n:'Ravn',s:[.018,.018,.024],m:[.12,.12,.15],fund:1},
    rust:{n:'Rust',s:[.24,.09,.03],m:[.5,.22,.1],fund:1},hav:{n:'Dybt vand',s:[.02,.2,.22],m:[.3,.5,.5],fund:1},violet:{n:'Munkeviolet',s:[.18,.05,.28],m:[.5,.4,.6],fund:1},
    sne:{n:'Nyfalden sne',s:[.62,.7,.82],m:[.7,.78,.9],h:'Fæld 25 fjender i snevejr',naar:()=>(H.tael.v_sne||0)>24},gloed:{n:'Gløder',s:[.1,.03,.015],m:[.9,.3,.06],lys:.35,h:'Fæld 25 fjender i en glødestorm',naar:()=>(H.tael.v_gloed||0)>24},
    daggry:{n:'Morgenrøde',s:[.42,.13,.16],m:[1,.72,.42],lys:.3,h:'Klar 100 % af verden med en helt',naar:()=>(H.fuld||{}).givet}}},
  magi:{n:'Magi',l:{
    ild:{n:'Ild',c:[1,.4,.1],lc:0xff7a30,col:'#ff8a4a',h:'Spræng 25 tønder',naar:()=>(H.tael['sprængt']||0)>24},is:{n:'Is',c:[.3,.7,1],lc:0x6ab8ff,col:'#8ccfff',h:'Nå trin 3 i revnerne',naar:()=>(H.rev||{}).bedst>2},
    gift:{n:'Gift',c:[.35,1,.2],lc:0x7aff5a,col:'#9dff7a',h:'Fæld Æggemoderen',naar:()=>H.boss.moder},guld:{n:'Helligt lys',c:[1,.75,.28],lc:0xffd070,col:'#ffd980',h:'Lav 20 perfekte parader',naar:()=>(H.tael.parade||0)>19},
    blod:{n:'Blod',c:[1,.1,.12],lc:0xff3040,col:'#ff6a70',h:'Fæld fem bosser',naar:()=>(H.tael.boss||0)>4},sjael:{n:'Sjæle',c:[.1,1,.75],lc:0x4affc8,col:'#7dffd8',h:'Fæld fem sjældne væsner',naar:()=>Object.keys((H.hemm||{}).sjael||{}).length>4},
    skygge:{n:'Skygge',c:[.5,.2,1],lc:0x8a4dff,col:'#a978ff',h:'Fæld 100 fjender ude i natten',naar:()=>(H.tael.nat||0)>99},stjerne:{n:'Stjernelys',c:[.8,.85,1],lc:0xe0e8ff,col:'#e8eeff',h:'Nå mesterskab 5',naar:()=>mester().n>4},
    daggry:{n:'Morgenrøde',c:[1,.5,.42],lc:0xffa088,col:'#ffb8a4',h:'Klar 100 % af verden med en helt',naar:()=>(H.fuld||{}).givet}}},
  spor:{n:'Fodspor',l:{
    aske:{n:'Aske',c:[.35,.3,.28],op:.25,fri:1},gloeder:{n:'Gløder',c:[1,.4,.08],op:.7,h:'Fæld 100 fjender på Slaggemarken',naar:()=>(H.tael.l_slagge||0)>99},frost:{n:'Frost',c:[.35,.7,1],op:.15,h:'Fæld 60 fjender i snevejr',naar:()=>(H.tael.v_sne||0)>59},
    sporer:{n:'Sporer',c:[.2,1,.6],op:.9,h:'Fæld 100 fjender i Den døde skov',naar:()=>(H.tael.l_skov||0)>99},guld:{n:'Guldstøv',c:[1,.75,.2],op:.5,h:'Saml 10.000 guld op',naar:()=>(H.tael.guld||0)>=10000},skygge:{n:'Skygger',c:[.45,.15,1],op:.6,h:'Nå niveau 20',naar:()=>H.lvl>19},
    daggry:{n:'Morgenrøde',c:[1,.55,.4],op:.8,h:'Klar 100 % af verden med en helt',naar:()=>(H.fuld||{}).givet},
    // skjult: nævnes og tælles ingen steder, før det er fundet. ild: aftrykket gløder og brænder (fodspor i gfx.js)
    broend:{n:'Brændende fodspor',c:[1,.17,.02],op:.5,ild:1,fund:1,skjult:1}}}};
/* Forvandlinger (former.js). En skikkelse sidder på knappen til den ultimative evne. fra: det, der skal fældes, og hvor mange.
   slag: grundslaget (t tid, r rækkevidde, m skade, w tyngde), ev: de tre evner, der ligger på knapperne imens, red: del af skaden, der bliver væk, bf: tal lagt oven i heltens */
const FORMREG={tid:12,drab:.35,mere:8,falder:.25,trin:[0,40,120,260,480],trinSkade:.08,trinTid:.6,brag:[1.6,.42],bragR:4};
const SKIKK={
  genf:{n:'Klagegenfærdet',look:'wraith',sc:1.12,ic:'fgenf',c:[.12,1,.72],lc:0x3affc0,fra:['wraith',10],bf:{ms:14,dodge:22},d:'Svæver hurtigt og er svær at ramme. Hvert drab giver liv.',
    slag:{t:.42,r:2.9,m:1.55,w:1,rund:1,liv:.02},
    ev:[{n:'Gennem alt',ic:'spring',cd:3,m:2.2,r:5.5,d:'Far lige igennem fjenderne og skær dem alle.'},{n:'Klagesang',ic:'shout',cd:6,m:1.1,r:4.4,stun:1.9,d:'Et skrig, der lammer alle omkring dig.'},{n:'Høst',ic:'le',cd:5,m:3.4,r:5.4,d:'Træk fjenderne ind, og mej dem ned med ét sving. Hver, du rammer, giver liv.'}]},
  kolos:{n:'Smeltekolossen',look:'golem',sc:1.12,ic:'fkolos',c:[1,.42,.08],lc:0xff6a20,fra:['golem',6],red:.45,d:'Tåler næsten dobbelt så meget og slår, så jorden ryster.',
    slag:{t:.5,r:2.1,m:2.5,w:3,foran:1.35},
    ev:[{n:'Glødende klippe',ic:'meteor',cd:2.5,m:2.9,aoe:2.2,d:'Kast en klippe, der sprænger der, hvor den rammer.'},{n:'Jordskælv',ic:'bash',cd:5,m:1.6,r:2.6,bolger:3,d:'Tre bølger gennem jorden, hver større end den forrige.'},{n:'Hærdet skal',ic:'forband',cd:8,m:3,r:3.4,dur:3.5,d:'Næsten intet kan skade dig i et par sekunder. Så sprænger skallen.'}]},
  moder:{n:'Æggemoderen',look:'imp',sc:2.05,ic:'fmoder',c:[.55,1,.15],lc:0x9aff30,fra:['moder',1],bf:{ms:10},gift:.7,d:'Alt, du rammer, bliver forgiftet, og giften springer videre, når nogen dør.',
    slag:{t:.3,r:2,m:1.15,w:.7},
    ev:[{n:'Giftspyt',ic:'multi',cd:2,m:1.1,n2:5,d:'Fem klatter gift i en vifte.'},{n:'Spind',ic:'faelde',cd:5,m:.9,r:2.9,stun:1.6,d:'Et spind klæber fjenderne fast til gulvet.'},{n:'Udklækning',ic:'orb',cd:7,m:.8,n2:5,dur:8,d:'Fem unger kravler frem og jager for dig. De sprænger til sidst.'}]},
  kharn:{n:'Smeltefyrsten',look:'demon',sc:.86,ic:'fkharn',c:[1,.3,.05],lc:0xff5010,fra:['demon',1],red:.25,ild:.45,d:'Kharns egen krop. Alt, du rammer, brænder.',
    slag:{t:.48,r:2.8,m:2.2,w:2,buet:1.35},
    ev:[{n:'Stormløb',ic:'charge',cd:2.8,m:2.4,d:'Buldr frem gennem alt, og efterlad brændende jord.'},{n:'Økseorkan',ic:'spin',cd:5,m:.75,r:3,dur:1.6,d:'Sving øksen rundt, mens du går, hvorhen du vil.'},{n:'Ildregn',ic:'fire',cd:7,m:1.9,num:14,d:'Smedjens gløder falder ned over fjenderne.'}]},
  morvar:{n:'Klokkeabbeden',look:'boss',sc:.8,ic:'fmorvar',c:[.75,.55,1],lc:0xb080ff,fra:['boss',1],bf:{reg:6},d:'Kæmper på afstand. Hvert tredje slag er et klokkeslag.',
    slag:{t:.42,r:7.5,m:1.05,w:.8,skud:3},
    ev:[{n:'Klokkeslag',ic:'sun',cd:3.5,m:2,r:3.4,stun:.9,bolger:2,d:'Lyden kaster alle væk og lammer dem.'},{n:'Rejs brødrene',ic:'haer',cd:8,m:1.2,n2:4,dur:9,d:'Fire brødre kæmper ved din side.'},{n:'Dommens lys',ic:'hammer',cd:5,m:2,num:6,d:'Seks søjler af lys slår ned i de nærmeste.'}]},
  stemme:{n:'Stemmen',look:'stemme',sc:.74,ic:'fstemme',c:[.62,.3,1],lc:0x9050ff,fra:['stemme',1],bf:{ms:10,ed:20},red:.2,d:'Den, der kaldte. Leen skærer på lang afstand, og alt adlyder.',
    slag:{t:.44,r:2.8,m:1.5,w:1.4,buet:1.4,bolge:1.2},
    ev:[{n:'Kuglespiral',ic:'nova',cd:4,m:.8,num:26,d:'En spiral af mørke kugler ud til alle sider.'},{n:'Stilhed',ic:'hourglass',cd:9,m:.8,r:8,stun:2.6,d:'Alt omkring dig går i stå.'},{n:'Spejle',ic:'twin',cd:8,m:1,n2:3,dur:7,d:'Tre genskær med le høster sammen med dig.'}]}};
Object.assign(IC,{
  fgenf:'<path d="M12 2c4 0 6.500 3 6.500 7v11.500l-2.200-2-2.200 2.500L12 18.700 9.900 21l-2.200-2.500-2.200 2V9C5.500 5 8 2 12 2zM9.300 8.200a1.700 2 0 1 0 0 4 1.700 2 0 0 0 0-4zm5.400 0a1.700 2 0 1 0 0 4 1.700 2 0 0 0 0-4z"/>',
  fkolos:'<path d="M6 4l3-1.500 3 1 3-1L18 4l3.500 4-1 5-3 1 .5 7.500h-4.500L12 16l-1.500 5.500H6l.5-7.500-3-1-1-5L6 4zm3.500 3.500v2h2v-2h-2zm3 0v2h2v-2h-2z"/>',
  fmoder:'<path d="M12 6a3 3 0 0 1 2.900 2.300L18.500 6 18 2h1.500l.8 5-4.300 3 5.500-.5 2 4-1.300.7-1.500-3-4.500.3 4.300 3.500-1 6H18l.6-5.200L15.500 13.500A4.500 4.500 0 0 1 12 21a4.500 4.500 0 0 1-3.500-7.500l-3.100 2.300L6 21H4.500l-1-6 4.300-3.500-4.500-.3-1.500 3L.5 13.500l2-4L8 10 3.700 7l.8-5H6l-.5 4 3.600 2.300A3 3 0 0 1 12 6z"/>',
  fkharn:'<path d="M2 2c1 4 3 5.500 5.500 6A7 7 0 0 1 12 6.500 7 7 0 0 1 16.500 8C19 7.500 21 6 22 2c1.500 5-.5 8.500-3.500 10l-1 5L15 20l-.5-2.500h-5L9 20l-2.500-3-1-5C2.500 10.500.5 7 2 2zm6 10l1 2.500 2-.500L8 12zm8 0l-3 2 2 .500 1-2.500z"/>',
  fmorvar:'<path d="M12 1.500a1.700 1.700 0 0 1 1.700 1.700c3 .8 4.300 3.300 4.300 6.300 0 4 1 6 2.500 7.500v1.500h-17V17C5 15.500 6 13.500 6 9.500c0-3 1.300-5.500 4.300-6.300A1.700 1.700 0 0 1 12 1.500zM9.500 20h5a2.500 2.500 0 0 1-5 0z"/>',
  fstemme:'<path d="M3 3l3.500 3.500L9 2l3 4 3-4 2.500 4.500L21 3l-1.500 7h-15L3 3zm9 8.500c4 0 7 2.500 8.500 4.500-1.500 2-4.500 4.500-8.500 4.500S5 18 3.500 16C5 14 8 11.500 12 11.500zm0 1.500a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/>'});
Object.assign(POW,{langform:'Dine forvandlinger varer fire sekunder længere.',rest:'Når en forvandling slutter, er en tredjedel af den ultimative evne allerede fyldt.',formrul:'Når du ruller som en skikkelse, slår du jorden i stykker dér, hvor du ruller fra.'});
UNI.push({k:'m',n:'Hamskifterens tand',s:{str:7,dex:7,ene:7,hp:35},pw:'langform',lv:6},{k:'r',n:'Tom ham',s:{vit:9,ed:14,leech:2},pw:'rest',lv:9},{k:'b',n:'Såler uden skygge',s:{arm:16,ms:9,dodge:4},pw:'formrul',lv:8});
