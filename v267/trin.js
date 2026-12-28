/* DREADKNELL: samme rolige opbygning i resten af spillet som på Gravmarken (rolig.js), og korte ord om, hvor man er.
   1. Første gang i Den døde skov, Slaggemarken, Den druknede kyst og Hvidvidden kommer fjenderne i tre trin: først én slags i små flokke, så én til, så dem alle.
      Hændelser, huler, valg, fanger, rival og fremmede venter så længe. Trinnene følger opgaven eller antallet af fældede, så historien stadig er frivillig.
   2. Et stedkort: navnet og én sætning om stedet, første gang man kommer. Det ligger øverst, stopper intet og går væk af sig selv.
   3. En ny slags fjende med et kneb får én linje i siden, første gang man møder den.
   H.trin[område] er antal fældede, mens det er roligt, og -1, når det er åbent. H.kort er de kort, der er vist, og DB.kendt de fjender, man har hørt om. */
const TRIN={
  mix:{skov:[['skel','imp','imp'],['imp','skel','wraith']],slagge:[['skel','imp','imp'],['imp','skel','archer','cult']],kyst:[['druknet'],['druknet','druknet','krabbe']],vidde:[['rimulv'],['rimulv','rimulv','praest']]},
  opg:{skov:'n2',slagge:'n3',kyst:'h2',vidde:'i2'},
  loft:4,flokke:[8,11],fald:[14,34,60],syn:15,        // største flok i trin 1, antal flokke, antal fældede til næste trin, og hvor langt væk nye flokke kommer
  hint:{r:7.5,ro:14,tid:6.5}};
const STEDKORT={
  mark:'De døde herude taler alle med den samme stemme.',
  kloster:'Munkene ringede med klokken her. Nu er den tavs, og abbeden lukker ingen ind.',
  rede:'Noget har lagt æg under det gamle kapel.',
  skov:'Stemmen får folk til at gå i ring herude. Smedjen ligger på den anden side.',
  hoj:'En konge ligger begravet her. Han ligger bare ikke stille.',
  dyb:'Ingen historie og ingen bund. Gå, så langt du tør.',
  slagge:'Her løb smedjen over. Porten ned til Kharn er for enden af vejen.',
  spejl:'Glasset husker alle, der går forbi. Også dig.',
  glod:'Brok og Kharns gamle smedje. I bunden smeder Kharn en mund til Stemmen.',
  hjerte:'Her ligger Stemmen. Den vil tale gennem den knebel, du bærer.',
  kyst:'Havet stiger hver nat, og de druknede går i land.',
  vrag:'Skibet sank for længe siden. Kaptajnen har ikke opdaget det.',
  by:'Byen lå på havets bund. Dronning Ysra har løftet den op for at lede efter Stemmen.',
  vidde:'Her er nat hele døgnet. Det, der lytter, tager dem, der går alene.',
  ulvehi:'Flokken kommer herfra. Den største er stadig kun en unge.',
  taarn:'Øverst bor Lytteren. Den hører alt, hvad du siger.'};
const AKTKORT={1:['Stemmen i dybet'],2:['De druknede','Stemmen er tavs. Nu stiger havet, og noget derude leder efter den.'],3:['Den lange nat','Havet har lagt sig. Men i morges stod solen ikke op.']};
const aktAf=a=>(AREAS[a]||{}).akt||(AREAS[landAf(a)]||{}).akt||1;

/* ---------- Trinnene ---------- */
const trinRo=()=>!!(H&&!H.laan&&G.land&&H.trin&&H.trin[G.area]>=0);
const landTrin=()=>{const a=G.area,k=H.trin[a],q=Q[TRIN.opg[a]],n=q.type==='touch'?(H.q[q.id]||{}).n||0:0;return Math.min(2,Math.max(n,k>=TRIN.fald[1]?2:k>=TRIN.fald[0]?1:0))};
const trinSlut=()=>{const a=G.area;return qdone(TRIN.opg[a])||H.trin[a]>=TRIN.fald[2]||H.lvl>AREAS[a].floors[0].til+1};
/* kaldes, før landet fyldes. Den, der har været her før, eller er for stærk, mærker intet */
function trinStart(a){if(!TRIN.mix[a]||H.laan)return;const HT_=H.trin||(H.trin={});if(HT_[a]===undefined)HT_[a]=(H.sted||{})[a]||qdone(TRIN.opg[a])?-1:0;if(HT_[a]>=0&&trinSlut())HT_[a]=-1}
const flokTr=flokHer,folgeTr=folge;let trinEne=0;
folge=function(...a){return trinEne?undefined:folgeTr(...a)};
flokHer=function(c,o){const m=trinRo()&&!(o&&o.mix)&&TRIN.mix[G.area][landTrin()];if(!m)return flokTr(c,o);
  const ene=!landTrin(),mor=G.mor;if(ene){trinEne=1;G.mor=-9}   // i første trin er der ingen udvalgte og ingen følge
  try{flokTr(c,{mix:m})}finally{trinEne=0;G.mor=mor}
  if(ene){const v=c.foes.filter((e,i)=>!m.includes(e.k)||i>=TRIN.loft);c.foes=c.foes.filter(e=>!v.includes(e));G.foes=G.foes.filter(e=>!v.includes(e))}};
const livTr=liv;liv=function(a,Z,s){trinStart(a);if(!trinRo())return livTr(a,Z,s);
  G.hs=[];G.flokke=[];G.genT=0;
  for(let i=0;i<4;i++){const c=sted(7);if(c)G.chests.push({x:c.x,y:c.y,open:0,r:pick([0,Math.PI/2,Math.PI/4])})}
  {const c=sted(7);if(c){G.shrines.push({x:c.x,y:c.y,k:pick(Object.keys(SHRINES))});G.props.push({m:'waystone',x:c.x,y:c.y,s:.62,r:0});G.lights.push({x:c.x,y:c.y,r:3,i:.8,c:'cold'});G.hs.push({x:c.x,y:c.y})}}
  roFlokke(TRIN.flokke[landTrin()]||flokAntal());G.nFoes=G.foes.length;G.pots=G.pots.filter(o=>![...G.chests,...G.shrines,...G.gates,...G.hs].some(q=>dist(q,o)<1.2))};
function trinVoks(){const fra=TRIN.syn;for(const c of G.flokke)if(dist(c,G.p)>fra&&!c.foes.some(e=>e.hp>0))flokHer(c);roFlokke(TRIN.flokke[landTrin()]||flokAntal(),fra);G.nFoes=Math.max(G.nFoes,G.foes.length)}
/* alt det, der har ventet, kommer nu, men aldrig dér, hvor man kan se det */
function trinAaben(){const a=G.area;H.trin[a]=-1;trinVoks();const s=G.start;G.start={x:G.p.x,y:G.p.y};
  try{fangeSted();for(const id in VALG)if(VALG[id].a===a&&VALG[id].f===G.f&&!(H.valg||{})[id]&&!G.valgsted)valgStil(id);
    for(const k of['navn','tyv']){const c=sted(7,{start:17});if(c){c.lv=niveau(c,LANDPORT());G.hs.push(c);HAEND[k](c)}}}finally{G.start=s}
  G.nFoes=Math.max(G.nFoes,G.foes.length);G.fresh=2;later(3,()=>besked('Mere at finde','Der er nu fremmede og hemmeligheder i '+AREAS[a].n,'',0,1));persist()}
const trinTjek=f=>{if(!trinRo())return;if(trinSlut())trinAaben();else if(landTrin()>f)trinVoks()};
const progTr=progress;progress=function(q,n){const f=trinRo()?landTrin():9;progTr(q,n);if(f<9&&trinRo()&&q.id===TRIN.opg[G.area])trinTjek(f)};
HOOK.push(t=>{if(t==='kill'&&trinRo()){const f=landTrin();H.trin[G.area]++;trinTjek(f)}});
const trinVent=f=>function(...a){return trinRo()?undefined:f.apply(this,a)};
natfolk=trinVent(natfolk);gemGaade=trinVent(gemGaade);gemVaesen=trinVent(gemVaesen);fangeSted=trinVent(fangeSted);valgStil=trinVent(valgStil);stilRival=trinVent(stilRival);uventet=trinVent(uventet);

/* ---------- Stedkortet ---------- */
let kortT=0;
/* får stedet et kort nu, behøver navnet ikke også at stå i siden */
const kortKommer=(a,f)=>a==='camp'?rolig()&&!H.roHoert:!!STEDKORT[a]&&!(f>0)&&!H.laan&&!(H.kort||{})[a];
function kortFor(){const a=G.area,K=H.kort||(H.kort={});if(H.laan||a==='start')return null;
  if(a==='camp'){const m=mainQ(),n=storyOn()&&m&&m.akt;if(!n||K['akt'+n])return null;K['akt'+n]=1;return{akt:1,over:'Akt '+n,navn:AKTKORT[n][0],ord:AKTKORT[n][1]}}
  if(!STEDKORT[a]||G.f>0||K[a])return null;K[a]=1;return{over:a==='dyb'?'':'Akt '+aktAf(a)+': '+AKTKORT[aktAf(a)][0],navn:AREAS[a].n,ord:STEDKORT[a]}}
HOOK.push((t,d)=>{if(!H||!G.p)return;
  if(t==='build'){kortT=0;window.kortVis&&kortVis(null);return}
  if(t==='enter'){const o=kortFor();if(o)later(.5,()=>{kortT=o.akt?7:5.6;window.kortVis&&kortVis(o)},1);return}
  if(t==='tick'&&kortT>0&&((kortT-=d*(window.taleK||1))<=0||G.boss&&G.boss.awake)){kortT=0;window.kortVis&&kortVis(null)}});

/* ---------- Nye fjender med et kneb ---------- */
let hintT=-99,hintN=0;
HOOK.push((t,d)=>{if(t!=='tick'||!H||H.laan||G.area==='start'||G.area==='bane'||(hintN+=d)<.4)return;hintN=0;if(DB.tips&&DB.tips.off||G.t>=hintT&&G.t-hintT<TRIN.hint.ro)return;
  const K=DB.kendt||(DB.kendt={}),e=G.foes.find(e=>e.hp>0&&e.awake&&!e.passive&&!e.boss&&(e.T.rolle||e.T.heavy)&&BOG[e.k]&&!K[e.k]&&dist(e,G.p)<TRIN.hint.r);if(!e)return;
  if((H.bog||{})[e.k]>5){K[e.k]=1;return}K[e.k]=1;hintT=G.t;toast(e.T.n+':',BOG[e.k][2],'#ff9a5a',TRIN.hint.tid)});
