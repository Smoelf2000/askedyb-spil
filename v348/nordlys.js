/* DREADKNELL: nordlys. En sjælden nat bølger grønt og violet lys hen over jorden i Hvidvidden, på Krystaltinderne og i lejren, og musikken bliver stille.
   Kameraet ser ned, så nordlyset ses dér, hvor det rammer: på sneen, i isen, på skyerne under tinderne og i krystallerne, som gløder svagt med. Det er regnet ind i verdens egne flader (NORDGL i gfx.js), så der er intet ekstra at tegne.
   Lyset selv er kun stemning og giver intet, og det må aldrig ligne et farefelt eller lys fra et fund. Monstrene, der kun kommer imens, ligger i nordfolk.js.
   Alle tal for, hvor tit og hvor længe, står i NORDLYS. DB.nord husker det for spilleren og ikke for hver helt. Slås fra under Spil, Grafik (grafDel('nordlys')). Så er lyset og musikken væk, men natten kommer stadig ude i landene, så monstrene ikke går tabt.
   Regler: tools/t-nordlys.js. I en rigtig browser: node tools/nordlys.js MAPPE */
const NORDLYS={hvor:{vidde:8,tinder:12,camp:20},   // cirka hver ottende nat i Hvidvidden, hver tolvte på tinderne og hver tyvende aften i lejren
  senest:5,          // har spilleren aldrig set det, kommer det senest den femte nat i Hvidvidden
  varer:[120,180],   // sekunder, fra det begynder, til det er helt væk
  vent:[8,20],       // sekunder, man er der, før det begynder
  ind:16,ud:22,      // så blidt kommer og går det
  kamp:.55,boss:.3,  // så meget er der tilbage, mens man kæmper, så intet på jorden er svært at se
  is:{vidde:1,tinder:.5,camp:.25},krystal:{tinder:1},   // hvor meget isen spejler, og om krystallerne gløder
  styrke:{vidde:.66,tinder:.95,camp:1.15},daemp:{vidde:.52,tinder:.4,camp:.35},   // daemp: så meget viger nattens eget lys, så farverne kan ses på sneen
  musik:['taarn',.7], // stykket og hvor højt det spiller
  folk:{fra:.3,naer:16,tid:26,mellem:4.6,n:3,op:.75}};  // folk i lejren standser og ser op, og tre af dem siger noget
/* det, folk siger. Hver stemme har indtalt et par af linjerne (FORTALLE i fort_linjer.js) */
const NORDORD=['Se op. Himlen brænder, og den er kold.','Min mor sagde, at det er de døde, der danser.','Grønt lys. Og for én gangs skyld vil det os ikke noget ondt.','Jeg har set det én gang før. Da var jeg barn.','Stille. Bare et øjeblik.','Så er himlen der altså endnu.'];
/* natten hører til den dag, den begyndte: klokken to om natten er stadig i går */
const nordDag=(t=Date.now())=>{const d=new Date(t-432e5);return d.getFullYear()*1e4+(d.getMonth()+1)*100+d.getDate()};
const nordH=()=>DB.nord&&typeof DB.nord==='object'?DB.nord:DB.nord={set:0,dag:0,n:0,aften:0};
/* a: hvor det er lige nu, t og l: hvor langt det er, og hvor længe det varer, s: styrken fra 0 til 1, talt: de lande, hvor natten er talt med */
let NORD=null;const nordNul=()=>NORD={a:'',vent:0,t:0,l:0,s:0,k:1,talt:{},helt:H,sagt:[],folk:0,ordT:0,proeve:0};nordNul();
/* kan det komme her og nu? */
const nordKan=()=>!!H&&!H.laan&&!!NORDLYS.hvor[G.area]&&erNat()&&(G.area!=='camp'||grafDel('nordlys'))&&!rolig()&&!G.vagt&&!(G.area==='camp'&&H.dag==='fest')&&!(typeof FILM!=='undefined'&&FILM);
/* kaster lod én gang for hver nat i et land og for hver aften i lejren. Svaret er 1, når det kommer */
function nordKast(a,dag=nordDag(),r=Math.random()){const D=nordH();if(a==='camp')D.aften=dag;else NORD.talt[a]=1;if(a==='vidde'&&!D.set)D.n++;
  if(D.dag===dag)return 0;return a==='vidde'&&!D.set&&D.n>=NORDLYS.senest||r<1/NORDLYS.hvor[a]?1:0}
function nordStart(a,vent){const V=NORDLYS.varer;Object.assign(NORD,{a,vent:vent??rnd(...NORDLYS.vent),t:0,l:V[0]+Math.random()*(V[1]-V[0]),folk:0,ordT:0,sagt:[]})}
/* det begynder: himlen klarer op, og det er talt med for i dag */
function nordBegynd(){const V=himmel[G.area]||(himmel[G.area]={}),D=nordH();if(V.k!=='klar'){V.k='klar';G.syn=1;G.vejrSig=0;calc()}V.t=Math.max(V.t||0,NORD.l+10);if(!NORD.proeve&&!H.hop){D.set=1;D.dag=nordDag();persist()}}
const nordSlut=()=>{NORD.a='';NORD.proeve=0};
function nordTik(d){if(NORD.helt!==H)nordNul();const a=G.area,K=NORDLYS;
  if(fase(landUr())!=='nat')NORD.talt={};
  const kan=nordKan();
  // en nat, der næsten er slut, tæller ikke med
  if(kan&&!NORD.a&&!H.hop&&(a==='camp'?nordH().aften!==nordDag():!NORD.talt[a]&&(1-landUr())*DOGN.laengde>K.varer[0]+K.vent[1])){const ja=nordKast(a);if(ja)nordStart(a);persist()}
  let maal=0;if(NORD.a===a){if(!kan){if(NORD.s<=0)nordSlut()}
    else if(NORD.t<=0&&(NORD.vent>0||G.boss&&G.boss.awake||vejret()==='snestorm'))NORD.vent-=d;
    else{if(NORD.t<=0)nordBegynd();NORD.t+=d;maal=NORD.t<NORD.l-K.ud?1:0;if(!maal&&NORD.s<=0)nordSlut()}}
  NORD.s=clamp(NORD.s+(maal?d/K.ind:-d/K.ud),0,1);
  let k=1;if(NORD.s>0){if(G.boss&&G.boss.awake)k=K.boss;else for(const e of G.foes)if(e.awake&&e.hp>0&&!e.friend&&dist(e,G.p)<12){k=K.kamp;break}}NORD.k+=(k-NORD.k)*Math.min(1,d*1.2);
  if(a==='camp')nordFolk(d)}
/* en linje, ingen har sagt endnu under dette nordlys, og som personen kan sige */
const nordOrd=(n,s)=>!NORD.sagt.some(q=>q[1]===s)&&kanSiges(n,s);
/* folk i lejren standser, vender sig mod lyset og ser op. Smeden og den, der taler med helten, bliver ved */
function nordFolk(d){const K=NORDLYS.folk,p=G.p;if(!NORD.folk&&NORD.s>K.fra&&NORD.t<NORD.l/2){NORD.folk=K.tid;NORD.ordT=1.5}
  const ser=NORD.folk>0;if(ser)NORD.folk=(NORD.folk-d)||-1;
  for(const n of G.npcs){if(!n.hjem||n.id==='dyr'||n.hund||n.foelger)continue;const med=ser&&n.act!=='smith'&&!samNuMed(n);n.op=(n.op||0)+((med?K.op:0)-(n.op||0))*Math.min(1,d*1.6);if(n.op<.01)n.op=0;
    // de, der bliver på deres plads, vender sig tilbage bagefter
    if(!med){if(n.nA!==undefined){const v=Math.atan2(Math.sin(n.nA-n.a),Math.cos(n.nA-n.a));n.a+=v*Math.min(1,d*2);if(Math.abs(v)<.03||samNuMed(n))delete n.nA}continue}if(!n.rund&&n.nA===undefined)n.nA=n.a;n.vej=null;n.maal=null;n.hvil=Math.max(n.hvil||0,2);n.mv*=Math.max(0,1-d*8);const m=-2.36+((n.x*7+n.y*3)%1-.5)*.7,v=Math.atan2(Math.sin(m-n.a),Math.cos(m-n.a));n.a+=v*Math.min(1,d*1.8);n.va=null}
  if(!ser||(NORD.ordT-=d)>0||NORD.sagt.length>=K.n||tales.length||typeof samNu!=='undefined'&&samNu)return;
  const L=G.npcs.filter(n=>n.hjem&&n.id!=='dyr'&&!n.hund&&!n.barn&&!n.siger&&!NORD.sagt.some(q=>q[0]===n)&&dist(n,p)<LIVET.hoer+1&&NORDORD.some(s=>nordOrd(n,s))).sort((x,y)=>dist(x,p)-dist(y,p));if(!L.length)return;
  const s=pick(NORDORD.filter(s=>nordOrd(L[0],s)));NORD.sagt.push([L[0],s]);sig(L[0],s,1.2);NORD.ordT=K.mellem;livT.hils=Math.max(livT.hils,K.mellem+1)}
/* styrken til gfx.js: [lys på jorden, krystaller, is, hvor meget nattens lys viger] */
const NORDU=[0,0,0,0];window.nordLys=()=>{const a=NORD.a===G.area||NORD.s>0?G.area:'',s=a&&NORDLYS.styrke[a]&&grafDel('nordlys')&&!(typeof FILM!=='undefined'&&FILM)?NORD.s*NORD.s*(3-2*NORD.s)*NORD.k*NORDLYS.styrke[a]:0;NORDU[0]=s;NORDU[1]=s*(NORDLYS.krystal[a]||0);NORDU[2]=s*(NORDLYS.is[a]||0);NORDU[3]=s?Math.min(1,s/NORDLYS.styrke[a])*NORDLYS.daemp[a]:0;return NORDU};
/* den stille musik (musik.js), når det er begyndt, og til det toner ud */
window.nordMusik=()=>NORD.a===G.area&&NORD.t>0&&NORD.t<NORD.l-NORDLYS.ud&&grafDel('nordlys')?NORDLYS.musik:null;
HOOK.push((t,d)=>{if(!H)return;if(t==='enter'){NORD.s=0;for(const n of G.npcs)n.op=0;return}if(t==='tick'&&G.mode==='play')nordTik(d)});
