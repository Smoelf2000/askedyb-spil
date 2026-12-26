/* DREADKNELL: Lykkehjulet i lejren. Man satser guld, man har tjent i spillet, og hjulet afgør resten. Der kan aldrig bruges rigtige penge.
   Hjulet har 30 lige store felter, og hvert felt har samme chance. Det, man ser, er altså også chancen, og intet bliver holdt skjult eller justeret undervejs.
   Alt, der kan justeres, står i HJUL: felterne (hvor mange der er tomme), indsatserne og præmierne. Reglerne er her, vinduet er i hjul_ui.js, og prøverne er i tools/t-hjul.js.
   Indsatsen følger prisen på Dagens fund (HANDEL.fund.pris), så det altid er dyrere at vinde en legendarisk ting end at spare op til den. */
const HJUL={
  // felterne med uret rundt. Den store præmie ligger mellem to tomme
  felter:['tom','top','tom','tom','dob','tom','tom','stoev','tom','igen','tom','tom','ting','tom','tom','fem','tom','tom','dob','tom','rune','tom','tom','igen','tom','sten','tom','tom','dob','tom'],
  mindst:40,del:54,                                 // den lille indsats er en 54. del af Dagens fund, dog mindst 40 guld
  sats:{lille:{n:'Lille',x:1,ting:1,top:3,stoev:6},mellem:{n:'Mellem',x:3,ting:2,top:4,stoev:15},stor:{n:'Stor',x:6,ting:3,top:4,op:3,stoev:35}},   // ting og top er sjældenheden, op er hvor mange gange den store præmie er forstærket
  gang:{igen:1,dob:2,fem:5},
  sted:{hjul:[15.5,26.2,Math.PI/2],mand:[16.6,28.2,-.5]}};
const hjulSats=k=>Math.max(HJUL.mindst,Math.round(HANDEL.fund.pris(H.lvl)/HJUL.del/10)*10)*HJUL.sats[k].x;
const hjulAntal=f=>HJUL.felter.filter(x=>x===f).length;
/* den store præmie på Stor: helst en legendarisk ting, helten ikke har i forvejen, og som er bedre end det, helten har på */
function hjulTop(S){const lv=H.lvl+2;if(S.top<4||!S.op)return makeItem(lv,{q:S.top});let b=null;for(let n=0;n<HANDEL.proev;n++){const i=makeItem(lv,{q:4});i.up=S.op;if(!b)b=i;if(!harTing(x=>x.n===i.n)){b=i;if(better(i))break}}return b}
/* ét tryk: betaler, trækker et felt og giver præmien med det samme, så intet går tabt, hvis man lukker, mens hjulet drejer.
   null, når man ikke har råd, eller tasken er fuld. valgt bruges kun af prøverne */
function hjulDrej(k,valgt){const S=HJUL.sats[k],p=hjulSats(k);if(!S||H.gold<p||iTasken()>=BAL.bag)return null;H.gold-=p;
  const nr=valgt??Math.floor(R()*HJUL.felter.length),f=HJUL.felter[nr],r={nr,f,k,pris:p,guld:0,stoev:0,it:null};
  if(HJUL.gang[f])H.gold+=r.guld=p*HJUL.gang[f];else if(f==='stoev')H.stoev=(H.stoev||0)+(r.stoev=S.stoev);
  else if(f!=='tom'){r.it=f==='sten'?makeGem(H.lvl):f==='rune'?makeRune():f==='ting'?makeItem(H.lvl+1,{q:S.ting}):hjulTop(S);if(plads(r.it))H.bag.push(r.it);else drop(G.p,{item:r.it})}
  tael('hjul');if(f==='top')tael('hjultop');persist();return r}

/* ---------- Skæve Sune ---------- */
Object.assign(PPL,{sune:{n:'Skæve Sune',look:'weaver',tint:[.36,.12,.4,.8]}});
FAG.sune=['hjul','#d79bff'];LIVET.bliver.push('sune');
HILS.sune=['Én tur til. Det siger de alle sammen.','Hjulet er ærligt. Det er mere, end man kan sige om mig.'];
const SUNEORD={lukket:'Hjulet er ikke smurt endnu. Kom igen, når du har noget at tabe.',
  tom:['Tomt. Hjulet er ærligt. Det er bare ikke venligt.','Næsten. Det hedder også ingenting.','Tak for guldet. Det er i gode hænder.','Ingenting. Jeg har set det ske for bedre folk.'],
  vundet:['Se dér. Det kunne jeg have brugt selv.','Et held. Gå nu, mens du er foran.','Hjulet kan lide dig. Jeg er mere i tvivl.'],
  top:'Den store. Jeg har ikke set den falde i årevis. Tag den, før jeg fortryder.'};
HOOK.push(t=>{if(t!=='build'||G.area!=='camp'||!H||H.laan)return;const[x,y,r]=HJUL.sted.hjul,[mx,my,a]=HJUL.sted.mand;
  G.props.push({m:'lykkehjul',x,y,r});for(const v of[y-1,y])if(G.g[(v|0)*N+(x|0)]===1)G.g[(v|0)*N+(x|0)]=2;G.lights.push({x:x+1,y,r:4.6,i:1,c:'warm'});
  const n=npcAt('sune',mx,my,'enc','Lykkehjulet');n.a=a;n.enc=()=>kan('hjul')?hjulVis():tale('Skæve Sune','sune',SUNEORD.lukket,1)});
