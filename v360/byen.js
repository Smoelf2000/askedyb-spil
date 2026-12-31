/* DREADKNELL: lejren, der vokser fra et bål i ruinerne til en lille befæstet by. Selve pladsen lægges ud i lejrby.js, tingene er lavet i lejrting.js, og alt det, der ændrer sig, står her.
   1. Trin (BYTRIN): hver stor sejr rejser mere af byen. Trinnet gemmes ikke, det læses af H.boss (byTrin). H.byS er det sidste trin, spilleren har fået at se.
   2. Bygninger (BYG): smedje, torv, kro og tårn i tre trin hver, for guld og jernstøv. Spilleren vælger rækkefølgen hos Grethe eller ved bygningen. Gemmes i H.byg.
   3. Dele, der åbner senere (AABNER): de kan ses fra starten bag en knækket bro eller en låst port.
   4. Folk fra landene (BEBOERE): når landets herre falder, flytter en derfra ind, har en gave med og taler om det, der lige er sket. Andre filer kan kalde beboerInd(id).
   6. Altid noget nyt (NYHED): hver gang man kommer hjem fra en rigtig tur, venter der én ting ved bålet. Den bliver liggende, til man har brugt den (H.nyt).
   Intet her åbner et vindue af sig selv. Helte fra før v112 har H.byGl og beholder alt det, der stod i lejren. Prøves i tools/t-byen.js. */
const bygT=id=>H&&H.byg&&H.byg[id]||0;
const BYTRIN=[
  {n:'Et bål i ruinerne'},
  {b:'boss',n:'Lejren rejser sig',s:'Muren står igen, og Øvepladsen er åben'},
  {b:'demon',n:'Lejren bliver en landsby',s:'Broen til Den gamle by er repareret'},
  {b:'stemme',n:'Landsbyen får en port',s:'Vejen til Den øvre by er åben'},
  {b:'ysra',n:'Landsbyen bliver til en by',s:'Nye huse bag muren, og lys i alle vinduer'},
  {b:'lytter',n:'Askeporten står igen',s:'Byen er hel. Statuen på pladsen ligner nogen'}];
const byTrin=()=>{let t=0;BYTRIN.forEach((B,i)=>{if(B.b&&H&&(H.boss||{})[B.b])t=i});return t},byHar=n=>byTrin()>=n||!!(H&&H.byGl);
/* hvornår en del er åben, og hvad der står på spærringen */
const AABNER={
  oeve:[()=>byHar(1),'Broen er faldet i dybet. Når Abbed Morvar er væk, tør vi hente tømmer til en ny.'],
  lund:[()=>byHar(1)||folk('odd')>0||Object.keys(H.boss||{}).length>0,'Derovre ligger Mindelunden. Vi bygger broen, når der er en sejr at mindes.'],
  gamle:[()=>byTrin()>1,'Den gamle by. Halvdelen af broen ligger i dybet. Så længe Kharn lever, går ingen derover.'],
  hjem:[()=>byAaben('oeve'),''],
  oevre:[()=>byTrin()>2,'Låst indefra. Edda siger, at den åbner sig, når Stemmen tier.']};
const byAaben=id=>!AABNER[id]||AABNER[id][0]();
/* tre trin hver. giver: det, trinnet gør. plet: hvor man står for at bygge */
const BYG={
  smedje:{n:'Smedjen',plet:[35.6,16.6],giver:['Alt hos Brok koster 10 % mindre.','Alt hos Brok koster 20 % mindre, og nyt udstyr fra ham er +1 fra starten.','Alt hos Brok koster 30 % mindre, nyt udstyr er +2, og han kan forstærke én gang mere.']},
  torv:{n:'Torvet',plet:[9.2,16.6],giver:['Ylva har to varer mere.','Ylva har fire varer mere, og én af dem hører altid til et sæt.','Alt hos Ylva koster 15 % mindre.']},
  kro:{n:'Kroen',plet:[19.6,40],giver:['Du går mæt ud ad porten: 6 % mere liv i 10 minutter.','Du går mæt ud ad porten: 9 % mere liv i 15 minutter.','Du går mæt ud ad porten: 12 % mere liv i 20 minutter.']},
  taarn:{n:'Tårnet',plet:[39.4,30.6],giver:['Når du går ud, står den nærmeste kiste på dit kort.','Når du går ud, står de to nærmeste kister på dit kort.','Når du går ud, står de tre nærmeste kister på dit kort.']},
  hjem:{n:'Dit hjem',plet:[35.4,45.4],giver:['En hytte med plads til fire våben på væggen. En nat i sengen giver 10 % mere erfaring i 15 minutter.','Et rigtigt hus med plads til seks våben. En nat i sengen giver 15 % mere erfaring i 15 minutter.','Din egen gård med plads til otte våben. En nat i sengen giver 20 % mere erfaring i 20 minutter.']}};
const BYPRIS=[[250,0],[3000,40],[12000,120]],BYKRAV=[0,1,3],MAETTE=[[6,600],[9,900],[12,1200]],BYTUR={drab:12,foerst:40};
/* må den bygges nu? ellers en grund */
const bygNej=id=>{const l=bygT(id);if(l>2)return'Færdig';if((id==='taarn'||id==='hjem')&&!byAaben('oeve')||byTrin()<BYKRAV[l]&&!(H.byGl&&BYKRAV[l]<2))return'Når '+(BYKRAV[l]>1?'Stemmen':'Abbed Morvar')+' er faldet';return''};
function bygOp(id){const l=bygT(id);if(l>2||bygNej(id)||!betalt(...BYPRIS[l]))return false;H.byg[id]=l+1;if(id==='torv')stock.length=0;byHaendt('byg');calc();ev('bygget',id);persist();return true}

/* ---------- Bygmesteren ---------- */
PPL.grethe={n:'Grethe',look:'knight',tint:[.46,.34,.16,.8]};FAG.grethe=['byg','#e0b070'];LIVET.bliver.push('grethe');
HILS.grethe=['Den mur holder. Den næste holder længere.','Giv mig tømmer, så giver jeg dig et tag.','Rør ikke ved snoren. Den er lige.'];
const GRETHE=[23.4,27.4,-2.2];
function grethe(){if(!kan('byg'))return tale('Grethe','grethe','Kom igen, når du har prøvet lidt mere. Så taler vi om tømmer.',1);
  dialog({who:'Grethe',face:'grethe',title:'Grethe, bygmester',text:Object.keys(BYG).every(k=>bygT(k)>2)?'Jeg har ikke mere at bygge. Det har jeg aldrig sagt før.':'Du bestemmer, hvad der kommer først. Jeg bestemmer, om det er i vater.',
    opts:[...Object.keys(BYG).map(k=>{const nej=bygNej(k),l=bygT(k);return[nej?`${BYG[k].n}: ${nej.toLowerCase().replace('stemmen','Stemmen').replace('abbed morvar','Abbed Morvar')}`:`${BYG[k].n} trin ${l+1}: ${kost(BYPRIS[l])}`,()=>bygVis(k),nej?1:0]}),['Farvel',null,1]]})}
function bygVis(id){if(!kan('byg'))return grethe();const B=BYG[id],l=bygT(id),nej=bygNej(id);
  if(l>2)return tale('Grethe','grethe','Den er færdig. Klap den på muren, når du går forbi.',1);
  if(nej)return tale('Grethe','grethe',BYKRAV[l]>1?'Mere kan jeg ikke bygge, så længe Stemmen hvisker i stenene.':'Ikke før Abbed Morvar er væk. Jeg bygger ikke noget, han kan brænde af.',1);
  dialog({who:'Grethe',face:'grethe',title:`${B.n}, trin ${l+1} af 3`,text:B.giver[l],opts:[[`Byg for ${kost(BYPRIS[l])}`,()=>{if(!bygOp(id))return;const p={x:G.p.x,y:G.p.y,a:G.p.a};go('camp',0);if(open(p.x,p.y))Object.assign(G.p,p);SFX.forge();SFX.lvl();
    const{x,y}=luft(...B.plet);for(let i=0;i<3;i++)om(i*.18,()=>{burst({x:x+rnd(-1,1),y:y+rnd(-1.4,.2)},16,['#c9a868','#8d8478'],2.4,40);SFX.crack&&SFX.crack()});ring(x,y,3,[1,.75,.3],0xffc060,1,.7);shake=Math.max(shake,5);toast(`${B.n} er på trin ${l+1}`,B.giver[l],'#ffd75e')}],['Ikke nu',null,1]]})}

/* ---------- Sådan ser bygningerne ud (kaldes fra camp() i lejrby.js). K er de små hjælpere derfra ---------- */
const V90=Math.PI/2,grund=(K,x,y,r=0)=>{K.P('byggeplads',x,y,{r});K.B(x|0,y|0)};
function byTorv({P,B,skaer,lygte}){const l=bygT('torv');
  if(l>0){P('bod',12.2,18.9,{r:V90});B(11,17,12,20);skaer(13.6,18.9,5.5,1.25)}else{P('vogn',12.2,18.9,{r:.2});B(11,17,12,20);P('kasse',12.6,17.4,{s:.9});P('saek',11.6,17.6);P('lygte',13.2,20.6,{r:Math.PI});skaer(13,19.6,5,1.1)}
  if(l>1||H.byGl){P('bod_b',9.6,14.4);B(8,13,11,14);skaer(9.6,15.8,5.5,1.2);P('saek',12.2,14.5);P('saek',12.7,15.1,{r:1.6,s:.85})}else grund({P,B},9.8,14.6);
  if(l>2){P('fane',7.6,17.4);P('fane',12.9,16.7);lygte(8.6,18.6);lygte(10.4,24.2,2);P('toende',13,15.9,{s:.8});P('kasse',12.4,14,{s:.8})}}
function byEsse({P,B,lamp,skaer,lygte,lys}){const l=bygT('smedje');
  if(l>0){P('esse',32.6,15.1);B(31,14,33,15);lamp(32.6,15.6,{s:1.1,h:.95,lr:8,li:1.4});P('toende',34.2,16.2,{s:.95});P('fane',30.5,16.8)}else{P('brazier',32.5,15.7);B(32,15);lamp(32.5,15.7,{s:1,h:.9,lr:7,li:1.2});grund({P,B},35.4,14.8)}
  if(l>1){P('hus_b',38.6,15.7);B(37,14,40,16);skaer(39.2,18,4.4,1.1);P('vaabenstativ',35.6,14.7);B(34,14,36,14);P('slibesten',34.8,18.6,{r:.5});B(34,18)}else if(l){P('laerred',38.6,15.6,{r:.2});B(37,14,39,16);grund({P,B},35.4,14.8)}else{P('rubble',38.4,15.4);P('kasse',39.4,16.2,{r:.6})}
  if(l>2){P('vaabenstativ',40.4,18.3,{r:-V90,s:.9});B(40,18);P('fane',36.7,14.3);P('fane',34.2,14.3);P('brazier',36.6,18.9,{s:.8});B(36,18);lamp(36.6,18.9,{s:1,h:.75,lr:6,li:1.1})}}
function byKro({P,B,skaer,lygte,lys}){const l=bygT('kro');
  if(!l){P('laerred',17.6,39.8,{r:1.9});B(17,39,17,40);grund({P,B},18.4,38,V90);return}
  P('hus_c',17.5,39.7,{r:V90,s:l>2?1.12:1});B(16,38,18,41);skaer(19.6,39.6,5,1.2);if(l>1){P('toende',19.3,38.2,{s:.9});P('toende',19.2,41.7,{s:.8});P('bench',20,37.4,{r:.2})}if(l>2){P('fane',19.3,37.5);lygte(20.6,42.2,V90)}}
function byTaarn({P,B,lamp}){const l=bygT('taarn');if(!byAaben('oeve'))return;if(!l)return grund({P,B},40.4,30);
  P('vagt'+l,40.5,30.1);B(39,29,41,30);if(l>1)lamp(40.5,30.1,{s:.5,h:l>2?4.6:4.1,lr:9,li:1.2})}

/* ---------- Det, trinnene rejser, og de to nye dele ---------- */
const SPAER=[['oeve',37,25.5,0,37,24.6],['oeve',28.6,37,V90,27.7,37.1],['lund',8,27.6,0,7.7,26.9],['lund',15.9,37,-V90,16.9,36.6],['gamle',22.5,42.6,0,22.5,41.7]];
function byKvarter(K){const{P,B,lamp,lys,skaer,lygte,jord}=K,t=byTrin(),g=G.g;
  // palisaden bag muren, tårnene ved porten og husene, der kommer til bagved
  if(byHar(1)){for(const x of[16,18,20,26,28])P('palisade',x,14.6);for(let x=3;x<14;x+=2)P('palisade',x,11.6);for(let x=31;x<42;x+=2)P('palisade',x,12.6);for(let y=14;y<24;y+=2)P('palisade',1.6,y,{r:V90})}
  // selve pladsen: mudder og telte i begyndelsen, så brosten, tårne ved porten og lys på snore
  if(!byHar(1)){jord(15,16,28,29,1);P('laerred',27,24.9,{r:-1.9});B(26,24,27,25);P('laerred',25.6,28.5,{r:-.5});B(25,28,26,28);P('rubble',26.6,19.4);P('rubble',20,28.8);P('graes',24.9,18.6);P('graes',17.2,21.6)}else if(t<2&&!H.byGl)jord(15,16,28,29,.5);
  if(t>2)for(const x of[20.2,25.9]){P('porttaarn',x,15.7,{s:t>4?1.15:1});B(x-.6|0,16,x+.4|0,16);skaer(x,17.2,4.5,1)}
  if(t>1){P('lyssnor',18.6,20.4,{r:1.1});skaer(18.4,20.8,4,.7)}if(t>3){P('lyssnor',26.2,21,{r:1.9});P('lyssnor',22.4,26.4,{r:.15});skaer(26,21,4,.7);skaer(22.4,26.2,4.5,.8)}if(t>4){P('fane',18.9,17);P('fane',27.9,19.6);P('fane',15.7,24.8);skaer(27,23.4,4,1)}
  if(t>1)P('hus_b',17.4,13,{s:1.05});if(t>3){P('hus_a',28.4,12.9);P('hus_b',8.4,10,{s:1.1});P('hus_a',35.4,10.9)}if(t>4){P('hus_c',12.4,10);P('vagt3',30.2,11.6);P('vagt3',14.6,12.8,{s:.95})}
  // det, der ikke er åbent endnu
  for(const[id,x,y,r,px,py]of SPAER)if(!byAaben(id)){P('spaerring',x,y,{r});const u=id==='gamle'?[0,.5]:[Math.sin(r)*.6,Math.cos(r)*.6];P('brostump',x+u[0],y+u[1],{r});plet('spaer_'+id+x,px,py,LEJRBY.omr.find(o=>o.id===id).n,'Broen er væk',()=>tale('','',AABNER[id][1],1))}
  P(byAaben('oevre')?'jernport_op':'jernport',41.5,21.5,{r:V90});if(!byAaben('oevre')){B(41,20,41,22);plet('spaer_oevre',40.2,21.5,'Den øvre by','Porten er låst',()=>tale('','',AABNER.oevre[1],1))}
  /* Den gamle by: huse om et alter */
  jord(16,46,30,56,.6);const A=byAaben('gamle');P(A?'hus_a':'rubble',19,47.6);P(A?'hus_b':'rubble',27.6,47.5);P(A?'hus_b':'rubble',17.4,52.4,{r:V90});if(A){B(17,46,20,48);B(26,46,28,48);B(16,51,18,53)}else P('laerred',27.4,48,{r:.6});
  P('alter',23.3,50.9);B(22,50,23,51);P('trae',29,55.2,{s:1.1});B(28,54,29,55);for(const[x,y]of[[21.2,55.4],[27.4,53],[24.8,47],[17,50]])P('graes',x,y);lamp(22,51.6,{s:.3,h:.36,lr:6,li:.9,cold:!A});P('candles',22,51.6);
  if(A){skaer(19,49.8,5,1.2);skaer(27.6,49.6,4.6,1.1);skaer(19.6,52.4,4.6,1);lygte(24.8,46.8,0);lygte(21,53.6,0);P('toende',28.7,50.4,{s:.9});P('kasse',29.4,51.3,{s:.9});P('bench',25.2,52.6,{r:.4});P('braende',21.3,47);
    plet('alter',23.4,52.3,'Det gamle alter',H.byA?'Stenen er kold':'En velsignelse venter',alteret,1.5)}else{P('rubble',20.4,52);P('rubble',25.6,54);G.lights.push({x:23,y:48,r:9,i:.8,c:'cold'})}
  /* Den øvre by: kikkerten, springbrønden og stjernerne */
  jord(44,15,55,26,.4);const O=byAaben('oevre');P('hus_a',47.2,16.6);B(45,15,49,17);P('porttaarn',53.6,16.2);B(52,15,54,16);P('broend',48.6,21.6,{s:1.2});B(48,21,48,22);P('statue',54.6,24.4,{r:-V90});B(54,24);
  if(O){skaer(47.2,18.8,5,1.2);lygte(50,18.6);lygte(45,24.6);lygte(53.8,21.4,Math.PI);lys(49.8,22.4);P('kikkert',51.2,17.4,{r:.4});B(51,17);P('bench',46.6,25.2,{r:Math.PI});
    plet('kikkert',51.2,18.8,'Stjernekikkerten',H.byKi?'Skyerne er i vejen':'Se efter noget sjældent',kikkerten);
    if(!fund('oevre')){P('chest',54.4,19.6,{r:-V90});plet('oevre',53.6,19.7,'Vogterens kiste','Den har ventet på dig',vogterKiste,1.2)}}
  else G.lights.push({x:47,y:20,r:9,i:.9,c:'cold'});
  hjemStil(K);
  plet('statue',26.7,22.8,'Statuen',H.byStat?STATUE.giver[H.byStat][0]:byTrin()>4&&slutValgt()?'Læg hånden på den':'Læs på soklen',statuen,1.3);
  for(const id in BYG)if(id!=='taarn'&&id!=='hjem'||byAaben('oeve'))plet('byg_'+id,...BYG[id].plet,BYG[id].n,bygT(id)>2?'Færdig':`Trin ${bygT(id)} af 3`,()=>bygVis(id),id==='hjem'?1.25:1.4);
}
/* statuen ved bålet: navnet står der, når Stemmen er faldet. heltNavn() er heltens eget navn, hvis den har et */
/* Når byen er hel, giver statuen lidt styrke: ét af tre, tilfældigt, én gang hver gang man er hjemme. H.byStat er det, man har fået. Tiden begynder først, når man går ud, og så er statuen klar igen, næste gang man kommer hjem */
const slutValgt=()=>!!(H.ch||{})[STORY[STORY.length-1].id];   // det sidste valg i historien er truffet
const STATUE={tid:120,giver:{skade:['5 % mere skade',{ed:5},'blade'],fart:['5 % hurtigere løb',{ms:5},'boot'],skaan:['5 % mindre skade taget',{skaan:5},'bash']}},statueKlar=()=>byTrin()>4&&slutValgt()&&!H.byStat;
function statuen(){if(statueKlar()){const k=pick(Object.keys(STATUE.giver).filter(k=>k!=='fart'||S.ms+5<=BAL.caps.ms)),p=G.p,o=G.pletter.find(q=>q.id==='plet_statue');H.byStat=k;if(o)o.sub=STATUE.giver[k][0];SFX.lvl();ring(p.x,p.y,2,[1,.85,.4],0xffd070,1,.6);burst(p,18,['#ffd75e','#fff2b0'],2.2,60);toast(STATUE.giver[k][0],'I 2 minutter, fra du går ud af lejren','#ffd75e');persist();return}
  const n=byTrin()<3?'':typeof window.heltNavn==='function'&&heltNavn()||tr(CLS[H.cls].n);tale(n,'',n?'I soklen er der hugget nye ord: Gik ned. Kom op igen.':'Ansigtet er slidt væk. Nogen har gjort soklen ren, som om de venter på et nyt navn.',1)}
/* Bageren kommer med torvets anden bod, og Frej øver sig, når der er en plads til det */
const byHer=n=>n==='Bodil'?bygT('torv')>1||!!H.byGl:n==='Frej'?byAaben('oeve'):true;
/* ét ønske, hver gang man har været ude */
const VELSIGN=[['Styrke','8 % mere skade i 15 minutter',{ed:8}],['Liv','8 % mere liv i 15 minutter',{hpp:8}],['Rigdom','15 % mere guld og fund i 15 minutter',{gf:15,mf:15}]];
function alteret(){if(H.byA)return tale('','','Stenen er kold. Den varmes op igen, mens du er ude.',1);
  dialog({who:'Det gamle alter',title:'Det gamle alter',text:'Navnene er slidt væk, men stenen er varm. Du kan bede om én ting.',opts:[...VELSIGN.map(([n,s,b])=>[`${n}: ${s}`,()=>{if(H.byA)return;H.byA=1;addBuff('alter',900,b,'sun');SFX.lvl();ring(luft(23.3,50.9).x,luft(23.3,50.9).y,2.4,[1,.85,.4],0xffd070,1,.7);toast(n,s,'#ffd75e');persist()}]),['Ikke nu',null,1]]})}
/* kikkerten viser vej til et sjældent væsen eller et skattekort, én gang for hver tur */
function kikkerten(){if(H.byKi)return tale('','','Skyerne er i vejen. Prøv igen, når du har været ude.',1);const h=hem(),L=Object.keys(SJAELDNE).filter(k=>SJAELDNE[k].omr.length&&!SJAELDNE[k].nord&&!h.sjael[k]&&LANDE.concat('kloster','glod','dyb').includes(SJAELDNE[k].omr[0])&&naaet(SJAELDNE[k].omr[0]));
  if(!H.rygte&&L.length){H.rygte=pick(L);const S=SJAELDNE[H.rygte];tale('','',S.n+' er set ved '+AREAS[S.omr[0]].n+'.',1)}else if(h.kort.length<HEMM.kort.max){faaKort();tale('','','Et kryds, ridset i en klippe langt ude. Du tegner det af.',1)}else return tale('','','Du har allerede nok at lede efter.',1);H.byKi=1;SFX.item();persist()}
function vogterKiste(){fund('oevre',1);fjernPlet('oevre');SFX.chest();SFX.rare(4);burst(luft(54.4,19.6),26,'#ffb050',2.6);giv(makeItem(H.lvl+2,{q:4}));tale('','','I låget er der ridset et tal for hver vinter. Der er plads til én til.',1)}

/* ---------- Folk fra landene ----------
   b: den, der skal falde. sted: hvor de bor. gave: det, de har med, første gang man taler med dem */
const BEBOERE={
  esben:{b:'kolos',n:'Esben',sub:'Graver fra Gravmarken',look:'cult',tint:[.36,.34,.3,.8],sted:[21.6,49.4,1.2],gave:'rune',tak:'Klokkekolossen gik hen over min have i elleve år. Her. Den lå i dens fodspor.',ord:['Jeg har gravet for alle andre. Nu graver jeg en kælder.','Der er stille i Gravmarken. Rigtig stille.','God jord, det her. Lidt aske, men god.']},
  ravna:{b:'rod',n:'Ravna',sub:'Skovkone fra Den døde skov',look:'witch',tint:[.2,.34,.16,.8],sted:[6.4,34.6,.4],gave:'sten',tak:'Skoven slap os, da roden døde. Den lagde den her i min hånd.',ord:['Jeg har plantet noget bag støtterne. Sig det ikke til Odd.','Træerne derude har fået blade. Tre, sidst jeg talte.','Lyt. Fugle.']},
  torkil:{b:'slagge',n:'Torkil',sub:'Kulsvier fra Slaggemarken',look:'knight',tint:[.2,.17,.15,.8],sted:[25.2,49.4,1.9],gave:'stoev',tak:'Slaggekongen er kold nu. Vi skrabede ham af. Det er godt jern.',ord:['Broks kul er for vådt. Jeg har sagt det til ham.','Mine hænder bliver aldrig rene. Det er fint nok.','Røgen herfra er hvid. Det er god røg.']},
  samira:{b:'solkonge',n:'Samira',sub:'Krydderihandler fra Det store sand',look:'witch',tint:[.55,.34,.1,.8],sted:[20.4,51.6,.3],gave:'guld',tak:'Amrek tog told af hvert et frø. Her er din del af det, han ikke fik.',ord:['Smag. Nej, kun lidt. Nu skal du have vand.','I skal have noget i den gryde. Alt andet end det, Gerda kommer i.','Her er koldt. Men her er ingen konger.']},
  alvilde:{b:'rodkonge',n:'Alvilde',sub:'Fuglefanger fra Sangskoven',look:'witch',tint:[.24,.4,.36,.8],sted:[12.4,37,3],gave:'ting',tak:'Rodkongen havde stjålet sangen. De bar det her med hjem i næbbet.',ord:['Jeg fanger dem ikke mere. Jeg fodrer dem.','Den lille grå dér. Den synger falsk, men den synger.','Vips har lovet at lade rederne være.']},
  bertel:{b:'krofatter',n:'Bertel',sub:'Ølbrygger fra Tågemosen',look:'cult',tint:[.44,.28,.12,.8],sted:[27.2,52,2.6],gave:'pot',tak:'Muld blandede mosevand i øllet. I tyve år. Drik det her i stedet.',ord:['Det skal stå en uge. Kom igen om en uge.','Ingen frøer i den her. Det lover jeg.','En kro uden mand bag disken er bare et rum.']},
  karla:{b:'skipper',n:'Karla',sub:'Fisker fra Den druknede kyst',look:'witch',tint:[.2,.3,.44,.8],sted:[20.6,54.8,-.4],gave:'kort',tak:'Rorik sejlede hen over mit net hver nat. Han smed det her over bord.',ord:['Der er ikke meget at fiske her. Men man vænner sig til det.','Jeg binder net. Børnene bruger dem som gynge.','Vinden er i vest. Det er den altid.']},
  poul:{b:'borgmester',n:'Poul',sub:'Skriver fra Vindeby',look:'cult',tint:[.3,.24,.42,.8],sted:[25.8,54.2,-1.6],gave:'guld',tak:'Borgmesterens regnskab gik ikke op. Det her er dit. Skriv under her. Nej, vent, det behøver du ikke.',ord:['Jeg skriver alles navne ned. Så glemmer vi ingen igen.','Vindeby har holdt sit første møde uden Tavs. Det varede ti minutter.','Du står på side ét, to og fire.']},
  maren:{b:'ysra',n:'Maren',sub:'Dykker fra Den sunkne by',look:'witch',tint:[.12,.36,.42,.8],sted:[46.4,19.8,.6],gave:'saet',tak:'Da Ysra faldt, kunne vi se bunden. Den her lå foran tronen.',ord:['Jeg holder stadig vejret, når jeg sover.','Der er gader dernede. Jeg kunne vise dig vej.','Tørre sko. Jeg havde glemt, hvordan det føles.']},
  yrsa:{b:'stenklang',n:'Yrsa',sub:'Stensliber fra Krystaltinderne',look:'witch',tint:[.46,.32,.56,.8],sted:[50.4,24.2,-1.2],gave:'sten',tak:'Stenklangen sprang i tusind stykker. Jeg har slebet det største.',ord:['Slå let på den. Hører du? Et a.','En god sten vil gerne ses. En dårlig vil gerne sælges.','Luften er tyk hernede. Som suppe.']},
  iver:{b:'urulv',n:'Iver',sub:'Slædefører fra Hvidvidden',look:'knight',tint:[.5,.54,.6,.8],sted:[46.6,23.6,.2],gave:'ting',tak:'Fenrisungen tog mine hunde. Du tog den. Så er du også min flok.',ord:['Vaks er en god hund. For varm, men god.','Kalder I det her kulde?','Jeg har hængt slæden op. Det er første gang.']},
  runa:{b:'lytter',n:'Runa',sub:'Stjernekigger fra Stjernetårnet',look:'witch',tint:[.16,.18,.42,.8],sted:[52.4,18.6,2.4],gave:'legende',tak:'Lytteren samlede på alt, der var værd at høre om. Det her er værd at eje.',ord:['Der er en ny stjerne over porten. Jeg har ikke givet den navn endnu.','Man kan tænke højt heroppe nu.','Kikkerten er din, når du vil. Tør linsen af bagefter.']}};
const BYFOER=[[13,25.4],[26.4,41.4],[18.4,28.6],[16.2,19],[10.4,18.4],[33,23.6],[25.8,28.4],[39.2,17.6],[10.8,24.6],[25,33.6],[34.6,20.6],[7.4,20.4]];
const bor=id=>!!((H.byF||{})[id]||BEBOERE[id].b&&(H.boss||{})[BEBOERE[id].b]);
/* en person flytter ind af en anden grund end en boss, for eksempel efter en opgave */
function beboerInd(id){if(!BEBOERE[id]||bor(id))return false;(H.byF=H.byF||{})[id]=1;persist();return true}
function byGave(k){const lv=H.lvl+1;if(k==='guld'){const g=gaveGuld(150,60);H.gold+=g;SFX.gold();toast('',`+${fmt(g)} guld`,'#ffd75e')}else if(k==='stoev')stoevHer(10+H.lvl);else if(k==='pot'){H.pots=potMax();SFX.pot();toast('','Bæltet er fyldt','#ff8a7a')}else if(k==='kort'){if(hem().kort.length>=HEMM.kort.max)byGave('guld');else faaKort()}else giv(k==='rune'?makeRune():k==='sten'?makeGem(lv):makeItem(lv,{q:k==='legende'?4:k==='saet'?3:2}))}
const stoevHer=n=>{H.stoev=(H.stoev||0)+n;SFX.item();toast('',`+${n} jernstøv`,'#b9c2d0')};
function beboTal(n,id){const B=BEBOERE[id];if((H.byF||{})[id]!==2){(H.byF=H.byF||{})[id]=2;n.gave=0;tale(B.n,'landsby',B.tak,1);byGave(B.gave);persist()}else tale(B.n,'landsby',n.sidst=pick(B.ord.filter(o=>o!==n.sidst)),1)}
function beboere(){let i=0;for(const id in BEBOERE){if(!bor(id))continue;const B=BEBOERE[id],fri=(x,y)=>open(x,y)&&!G.npcs.some(n=>dist(n,{x,y})<1.1);let[x,y,a]=B.sted;const hjemme=x>44?byAaben('oevre'):y>46?byAaben('gamle'):byAaben('lund');
    if(!hjemme){while(i<BYFOER.length&&!fri(...BYFOER[i]))i++;if(i>=BYFOER.length)continue;[x,y]=BYFOER[i++];a=Math.atan2(21-y,22-x)}
    const n=npcAt('landsby',x,y,'enc',B.sub);Object.assign(n,{n:B.n,look:B.look,tint:B.tint,a,ord:B.ord,bebo:id,gave:H.byF[id]===2?0:1});n.enc=()=>beboTal(n,id)}}
const gaveBy=window.giftStats;window.giftStats=()=>{const o=gaveBy();if(H){const n=Object.keys(BEBOERE).filter(bor).length;if(n)o.push({gf:n})}return o};

/* ---------- De taler om det, du lige har gjort ---------- */
Object.assign(BOSSORD,{solkonge:['Solen stod op i sandet i dag. Helt af sig selv.','Amrek? Ham med solen? Du er altså ikke bange for noget.'],rodkonge:['Der synges i skoven igen. Falsk, men højt.','En konge af rødder. Hvad er det næste, en dronning af sten?'],
  krofatter:['Så er der lukket på Den sunkne kro. Det var på tide.','Du drak vel ikke noget dernede?'],borgmester:['Vindeby har åbnet skodderne. Alle på én gang.','En borgmester? Ja, ja. Nogen skulle jo gøre det.'],stenklang:['Vi kunne høre tinderne synge helt herned i nat.','Du har krystal i skægget. Eller i håret. Overalt.']});
const HAENDT={sagn:['Hvor har du fundet den? Nej, sig det ikke.','Den dér ting lyser. Er det meningen, at den lyser?','Min mor fortalte om sådan en. Jeg troede, hun løj.'],
  byg:['Hører du? Hammerslag. Det er en god lyd.','Det ligner næsten en by. Næsten.','Grethe har smilet. Én gang. Jeg så det.'],
  revne:['Du kom ud af en revne. Folk plejer kun at gå ind i dem.','Der er noget lilla på din støvle. Rør det ikke.'],trin:['I går var her et bål. Se nu.','Jeg har fået en dør. Jeg har lukket den tolv gange i dag.','Flere kommer hver dag. De spørger alle efter dig.']};
function byHaendt(k){if(H&&!H.laan&&HAENDT[k])H.byH={k,af:[],sagt:[]}}
const hilsenBy=hilsen;hilsen=function(n){const s=H.byH,mig=n.id==='landsby'?n.n:n.id;if(s&&HAENDT[s.k]&&(!H.sidst||H.sidst.af.length>2)&&!s.af.includes(mig)){const i=HAENDT[s.k].findIndex((x,i)=>!s.sagt.includes(i)&&kanSiges(n,x));if(i>=0){s.af.push(mig);s.sagt.push(i);return HAENDT[s.k][i]}}return hilsenBy(n)};

/* ---------- Altid noget nyt ----------
   Én ting ad gangen ved bålet. ting: det, der står der, når det ikke er en person. enc bruger det og kalder nytSlut */
/* det tredje led er det malede mærke (TEGNV i kig.js): gave er gratis, salg koster guld */
const NYTM=['gave','#7dffb0','gave'],SALGM=['moent','#f2c14e','salg'],NYTSTED=[19.6,26.9];
PPL.nyt={n:'Den rejsende',look:'weaver',tint:[.3,.42,.3,.8]};FAG.nyt=NYTM;LIVET.bliver.push('nyt');HILS.nyt=['Dér er du. Jeg har ventet på dig.','Et øjeblik. Det er dig, jeg skal tale med.'];
const nytSlut=()=>{H.nyt=null;G.npcs=G.npcs.filter(n=>n.id!=='nyt');G.props=G.props.filter(p=>!p.nyt);G.fresh=2;fjernPlet('nyt');persist()};
const NYHED={
  handel:{n:'Rasmus',sub:'Omrejsende',look:'weaver',s:'En omrejsende har noget sjældent med til dig',
    lav(){const q=R()<.3?4:3,it=makeItem(H.lvl+2,{q});return{it,pris:Math.round((q===4?HANDEL.fund.pris(H.lvl)*.55:Math.max(200,price(it)*HANDEL.pris*.5))/10)*10}},
    enc(){const v=H.nyt;dialog({who:'Rasmus',face:'nyt',title:'Rasmus, omrejsende',text:'Jeg har kun én ting, og den er god. I morgen er jeg et andet sted.',opts:[[`Køb ${iname(v.it)} for ${fmt(v.pris)} guld`,()=>{if(!plads(v.it))return toast('','Tasken er fuld. Sælg noget først');if(!betalt(v.pris))return;H.bag.push(v.it);SFX.rare(v.it.q);toast(iname(v.it),'Se den i tasken',QC[v.it.q]);nytSlut()}],['Nej tak, gå bare',()=>nytSlut(),1],['Lad mig tænke',null,1]]})}},
  bud:{n:'Asta',sub:'Bud',look:'witch',s:'Et bud har noget til dig',kan:()=>hem().kort.length<HEMM.kort.max,enc(){tale('Asta','nyt','Jeg fandt det her på en, der ikke skulle bruge det mere. Der er et kryds på.',1);faaKort();nytSlut()}},
  noed:{n:'Ejnar',sub:'Har brug for hjælp',look:'cult',s:'En fremmed har brug for hjælp',lav:()=>({g:60+H.lvl*30}),
    enc(){const g=H.nyt.g,ja=v=>{H.byL=v;nytSlut();gain(NEED(H.lvl)*.02);tale('Ejnar','nyt','Tak. Jeg glemmer det ikke. Næste gang du kommer hjem, ligger der noget til dig.',1)};dialog({who:'Ejnar',face:'nyt',title:'Ejnar',text:'De tog alt på vejen herhen. Min datter er syg, og jeg har intet at betale med.',opts:[[`Giv ham ${fmt(g)} guld`,()=>{if(betalt(g))ja(2)}],['Giv ham to eliksirer',()=>{if(H.pots<2)return toast('','Du har ikke to eliksirer');H.pots-=2;SFX.pot();ja(1)}],['Jeg kan ikke hjælpe',()=>nytSlut(),1]]})}},
  pakke:{ting:'kasse',n:'En pakke til dig',s:'Der ligger en pakke ved bålet',enc(){byGave(pick(['ting','sten','stoev']));tale('','','På sedlen står der: "Fra os alle sammen."',1);nytSlut()}},
  hund:{ting:'rubble',n:'Et hul i jorden',s:'Vaks har gravet noget op',kan:()=>!hundVaek(),enc(){byGave(pick(['guld','stoev','sten']));tale('','','Der er tandmærker på. Vaks ser meget stolt ud.',1);nytSlut()}},
  esse:{ting:'braende',n:'Brændet er tørt',s:'Broks esse er rødglødende',kan:()=>kan('smed')&&!H.byG,enc(){H.byG=1;tale('Brok','brok','Essen har aldrig været varmere. Næste forstærkning får du for ingenting. Skynd dig.',1);nytSlut()}},
  tak:{ting:'chest',n:'En gave fra Ejnar',s:'Ejnar har betalt sin gæld',aldrig:1,enc(){const v=H.nyt.v;giv(v>1?makeItem(H.lvl+2,{q:3}):makeRune());tale('','','På låget står der: "Hun er rask. Tak."',1);nytSlut()}}};
function nytNy(){if(H.byL){H.nyt={t:'tak',v:H.byL};H.byL=0;return}if(H.kills<BYTUR.foerst||typeof rolig==='function'&&rolig())return;
  const L=Object.keys(NYHED).filter(k=>!NYHED[k].aldrig&&k!==H.nytS&&(!NYHED[k].kan||NYHED[k].kan())),t=pick(L);H.nytS=t;H.nyt={t,...(NYHED[t].lav?NYHED[t].lav():{})}}
function nytSaet(){const v=H.nyt,D=v&&NYHED[v.t];if(!D){H.nyt=null;return}const[x,y]=NYTSTED;if(D.ting){G.props.push({m:D.ting,x,y,r:.4,nyt:1,s:D.ting==='kasse'?.8:1});plet('nyt',x,y,D.n,D.s,D.enc,1.7)}else{const n=npcAt('nyt',x,y,'enc',D.sub);Object.assign(n,{n:D.n,look:D.look,a:.3});n.enc=D.enc}}
/* der, hvor det nye står, eller null */
const byNyt=()=>G.area==='camp'&&H&&H.nyt&&G.pletter?luft(...NYTSTED):null;
{const f0=window.tegnOrd;window.tegnOrd=(X,f,W,HT)=>{if(G.area==='camp'&&G.mode==='play'&&H&&!H.laan){const m=(x0,y0,z)=>{const[x,y]=GFX.project(x0,y0,z);if(x>0&&y>0&&x<W&&y<HT)bannerF(X,x,y+Math.sin(G.t*2.4)*2*f,34*f,NYTM)};
    if(H.nyt&&NYHED[H.nyt.t].ting){const q=byNyt();if(q)m(q.x,q.y,1.5)};for(const n of G.npcs)if(n.gave&&dist(n,G.p)<9)m(n.x,n.y,3.1)}if(f0)f0(X,f,W,HT)}}

/* ---------- Hjem og ud igen ---------- */
let byFra='';
HOOK.push((t,d)=>{if(!H||H.laan)return;
  if(t==='item'&&d&&d.q===4&&!G.safe){byHaendt('sagn');return}
  if(t==='revne'){byHaendt('revne');return}
  if(t==='build'){if(G.area!=='camp')return;H.byg=H.byg||{};H.byF=H.byF||{};
    if(H.kills-(H.byK||0)>=BYTUR.drab){H.byK=H.kills;H.byA=H.byKi=0;H.hvilK=0;dagNy();if(!H.nyt)nytNy()}
    const n=npcAt('grethe',GRETHE[0],GRETHE[1],'enc','Bygmester');n.a=GRETHE[2];n.enc=grethe;nytSaet();beboere();return}
  if(t!=='enter')return;const fra=byFra;byFra=G.area;
  if(G.area==='camp'){let v=1.2;const trin=byTrin(),nye=Object.keys(BEBOERE).filter(k=>bor(k)&&!H.byF[k]);
    if(trin>(H.byS||0)){H.byS=trin;byHaendt('trin');later(v,()=>{toast(BYTRIN[trin].n,BYTRIN[trin].s,'#ffd75e');SFX.lvl();SFX.klokke&&SFX.klokke();const B=luft(22,21);ring(B.x,B.y,4.4,[1,.75,.35],0xffc060,1,1.2);burst(B,40,['#ffb050','#ffe0a0'],3.4,90)},1);v+=3.4}
    if(nye.length){for(const k of nye)H.byF[k]=1;later(v,()=>toast(nye.length>1?`${nye.length} nye folk i lejren`:`${BEBOERE[nye[0]].n} er flyttet ind`,nye.length>1?'De har alle noget med til dig':BEBOERE[nye[0]].sub,'#7dffb0'),1);v+=3}
    if(H.nyt&&!H.nyt.set){H.nyt.set=1;const s=NYHED[H.nyt.t].s;later(v,()=>toast('Nyt i lejren',s,'#7dffb0'),1)}persist();return}
  if(fra!=='camp'||G.safe||['bane','start','vej'].includes(G.area))return;
  const st=STATUE.giver[H.byStat];if(st){H.byStat=0;addBuff('statue',STATUE.tid,st[1],st[2]);later(1.6,()=>toast('Styrke fra statuen',st[0]+' i 2 minutter','#ffd75e'),1);persist()}
  // mæt fra kroen, og det vagten i tårnet kan se
  const k=bygT('kro');if(k){const[p,s]=MAETTE[k-1],f=G.p.hp/S.hp;addBuff('maet',s,{hpp:p},'pot');G.p.hp=S.hp*f}
  const w=bygT('taarn');if(w){const L=G.chests.filter(c=>!c.open&&!c.laas&&!c.skjult).sort((a,b)=>dist(a,G.p)-dist(b,G.p)).slice(0,w);for(const c of L)for(let y=-2;y<3;y++)for(let x=-2;x<3;x++){const X=(c.x|0)+x,Y=(c.y|0)+y;if(X>=0&&Y>=0&&X<N&&Y<N)G.seen[Y*N+X]=1}if(L.length)later(3,()=>toast('Vagten i tårnet',L.length>1?`Har set ${L.length} kister. De står på dit kort`:'Har set en kiste. Den står på dit kort','#ffd75e'),1)}});
