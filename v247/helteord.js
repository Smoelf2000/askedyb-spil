/* DREADKNELL: heltenes egne ord. Korte råb i kamp, når de finder noget stort, og når de møder en boss. Stemmerne er engelske ligesom alle de andre (fortael.js), og teksten står over heltens hoved.
   Reglerne står i HELTOR: en helt siger sjældent noget, aldrig oven i andre og aldrig det samme to gange i træk. Er stemmerne slået fra under Lyd, siger helten intet, og der står heller ingen tekst.
   En ny klasse skal have mindst to linjer af hver slags her (niveau kan nøjes med én), engelsk i en.js og en stemme (helt_KLASSE) i kilder/stemmer/roller.json. Prøves i tools/t-helteord.js. */
'use strict';
const HELTEORD={
  weaver:{
    ult:['Nu ser du mig!','Blink, og du er død!'],
    mange:['For langsomme. Alle sammen.','Hvem er den næste?'],
    lavt:['Jeg bløder. Lad os få det overstået.','Ikke her. Ikke sådan her.'],
    fund:['Åh, du skal med mig.','Nogen døde for den her. Heldigt for mig.'],
    boss:['De store falder på samme måde.','Alle har et blødt punkt. Jeg finder dit.','Du hørte mig ikke komme. Det gør de aldrig.'],
    sejr:['Hvad sagde jeg? Et blødt punkt.','Ned med dig.'],
    niveau:['Hurtigere. Jeg kan mærke det.']},
  knight:{
    ult:['Hør klokken!','Fald på knæ!'],
    mange:['Muren står endnu!','Kom bare! Alle sammen!'],
    lavt:['Jeg står stadig op!','Så hårdt slår du altså.'],
    fund:['Godt stål. Det skal bæres med ære.','Nogen passede godt på den her.'],
    boss:['Du kommer ikke forbi mig.','Jeg har begravet større end dig.','Løft dit våben. Jeg slår ingen bagfra.'],
    sejr:['Hvil nu. Det er forbi.','Endnu en grav at passe.'],
    niveau:['Skjoldet føles lettere.']},
  witch:{
    ult:['Lad himlen brænde!','Aske til aske!'],
    mange:['Nogen skal feje op efter mig.','Var det varmt nok?'],
    lavt:['Ilden er ved at gå ud!','Hold dem væk fra mig!'],
    fund:['Den gløder jo. Den er min.','Sikke en smuk lille ting.'],
    boss:['Du ser ud til at kunne brænde.','Jeg er blevet brændt før. Nu er det din tur.','Store ord. Er du også brændbar?'],
    sejr:['Og så var der kun aske.','Du brændte længere end de fleste.'],
    niveau:['Den brænder klarere nu.']},
  binder:{
    ult:['Op med jer! Alle sammen!','De døde går med mig!'],
    mange:['Tak. Jeg manglede folk.','Læg jer ned. Eller rejs jer igen.'],
    lavt:['Ikke endnu. Jeg har ikke gravet min egen.','Så tæt på plejer jeg ikke at stå.'],
    fund:['Den døde får ikke brug for den.','Man finder altid noget, når man graver.'],
    boss:['Jeg skal bruge en større kiste.','Jeg har allerede taget mål af dig.','Du har mange sjæle. Dem tager jeg med.'],
    sejr:['Seks fod ned. Måske syv.','Velkommen i flokken.'],
    niveau:['De hører mig tydeligere nu.']},
  falk:{
    ult:['Slip dem alle løs!','Se op!'],
    mange:['Ingen slipper væk!','Jeg ramte dem alle. Talte du?'],
    lavt:['Jeg må have afstand!','Den ramte. Det sker ikke igen.'],
    fund:['Falken så den først.','Godt fund. Den tager vi.'],
    boss:['Stort mål. Svært at ramme ved siden af.','Jagten er slut. Der står du.','Falken er sulten, og du er langsom.'],
    sejr:['Rent skud.','Godt bytte. Kom, lad os gå videre.'],
    niveau:['Jeg ser længere nu.']}};
/* hver slags: ch er chancen, igen er sekunder, før den slags kan komme igen, vent er pausen før ordene, og frist er, hvor længe helten venter på, at andre har talt færdig. Den med højest pri vinder.
   mellem: mindst så længe mellem to linjer. straks: dem, der må komme lidt før (et møde med en boss og et stort fund er sjældne nok i sig selv) */
const HELTOR={mellem:25,straks:6,lavt:.28,flok:[6,3],
  slags:{ult:{ch:.5,igen:45,vent:0,frist:.5,pri:3},mange:{ch:.6,igen:100,vent:.5,frist:1.5,pri:1},lavt:{ch:.8,igen:120,vent:.2,frist:1,pri:2},fund:{ch:1,igen:20,vent:.5,frist:6,pri:4,straks:1},
    boss:{ch:1,igen:20,vent:.6,frist:14,pri:6,straks:1},sejr:{ch:1,igen:20,vent:2.2,frist:14,pri:5,straks:1},niveau:{ch:.6,igen:60,vent:1.2,frist:5,pri:2}}};
const heltT={t:0,sidst:-99,brugt:{},gik:{},koe:null,drab:[],lav:0,stille:0};
const heltNy=()=>Object.assign(heltT,{sidst:-99,brugt:{},gik:{},koe:null,drab:[],lav:0,stille:0});
function heltOrd(k){const L=(HELTEORD[H.cls]||{})[k];if(!L)return'';const i=heltT.gik[H.cls+k],V=L.map((s,j)=>j).filter(j=>j!==i||L.length<2),j=pick(V);heltT.gik[H.cls+k]=j;return L[j]}
/* skærmen sætter disse to (fortael.js): heltSig siger linjen og svarer med sekunder, 0 hvis den ikke kan siges. heltFri: ingen andre taler */
/* noget er sket, som helten kan sige noget om */
function heltVil(k){const R=HELTOR.slags[k],T=heltT;if(!window.heltSig||!H||H.laan||G.safe||G.area==='bane'||!G.p||G.p.dead)return false;
  if(T.koe&&HELTOR.slags[T.koe.k].pri>=R.pri||T.t-(T.brugt[k]??-999)<R.igen||T.t-T.sidst<(R.straks?HELTOR.straks:HELTOR.mellem)||Math.random()>=R.ch)return false;
  T.koe={k,fra:T.t+R.vent,til:T.t+R.vent+R.frist};return true}
function heltTik(d){const T=heltT,p=G.p;T.t+=d;const s=p.siger;if(s&&(s.t+=d*(window.taleK||1))>s.d)p.siger=null;
  if(p.dead||G.safe){T.koe=null;T.lav=0;return}
  const lav=p.hp<S.hp*HELTOR.lavt;if(lav&&!T.lav)heltVil('lavt');T.lav=lav;
  const b=G.boss;if(b&&b.boss&&b.awake&&b.hp>0&&!b.heltHils){b.heltHils=1;heltVil('boss')}
  T.stille=!window.heltFri||heltFri()?T.stille+d:0;const q=T.koe;if(!q||T.t<q.fra)return;
  if(T.t>q.til||q.k==='boss'&&!(G.boss&&G.boss.hp>0)){T.koe=null;return}
  if(T.stille<.35&&q.k!=='ult'||!T.stille)return;
  T.koe=null;const o=heltOrd(q.k),l=o&&heltSig(o);if(!l)return;T.sidst=T.brugt[q.k]=T.t;p.siger={s:o,t:0,d:l+.5}}
const heltHoer=(t,d)=>{if(!H||H.laan||!G.p)return;
  if(t==='tick')heltTik(d);else if(t==='ult')heltVil('ult');else if(t==='level')heltVil('niveau');
  else if(t==='item'){if(d&&d.k!=='gem'&&d.q>=3)heltVil('fund')}
  else if(t==='kill'){if(d.boss){heltVil('sejr');return}const L=heltT.drab,[n,s]=HELTOR.flok;L.push(heltT.t);while(L.length&&L[0]<heltT.t-s)L.shift();if(L.length>=n&&heltVil('mange'))L.length=0}};
HOOK.push(heltHoer);
/* til indtaling (fort_linjer.js): [hvem, linje] */
const heltLinjer=()=>Object.entries(HELTEORD).flatMap(([k,O])=>Object.values(O).flatMap(L=>L.map(s=>['helt_'+k,s])));
