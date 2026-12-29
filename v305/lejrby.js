/* DREADKNELL: lejren som et lille sted med seks dele. Midt i ligger Ildpladsen med porten, vejstenen og Edda. Mod vest Torvet, mod øst Smedjen, mod syd Teltene, og længst væk Mindelunden og Øvepladsen.
   Alle steder i lejren står her: delene i LEJRBY.omr, hvem der står hvor i LEJRBY.staa, og broerne i LEJRBY.broer. x går ned mod højre på skærmen og y ned mod venstre, så det, der skal ses, står op ad muren mod nord (lavt y) eller vest (lavt x).
   Tingene, man kan røre ved, er G.pletter: et navn, en linje og det, der sker (enc). Intet åbner sig af sig selv. Det, helten har fundet, ligger i H.lejrF. Prøves i tools/t-lejrby.js. */
const LEJRBY={
  n:76,   // kortets side, når lejren er strakt
  // luft: [tegningens tal, lejrens tal] langs x og y. Imellem dem strækkes der jævnt. Hvor de to vokser lige meget (mure, broer, porten), bliver intet strakt
  luft:{x:[[0,0],[4,4],[12,15],[16,19],[27,35],[31,39],[40,51],[45,56],[54,67],[64,77]],y:[[0,0],[17,17],[28,33],[33,38],[41,48],[47,54],[55,64],[64,73]]},
  // id, navn, en kort linje, felt fra x,y til x,y, og hvor navnet står
  omr:[{id:'plads',n:'Ildpladsen',x0:15,y0:16,x1:28,y1:29},
    {id:'torv',n:'Torvet',s:'Køb og sælg',x0:3,y0:13,x1:13,y1:27,skilt:[14.4,21.8]},
    {id:'smedje',n:'Smedjen',s:'Våben og rustning',x0:30,y0:14,x1:40,y1:25,skilt:[29.4,20.6]},
    {id:'telte',n:'Teltene',s:'Venner og hvile',x0:16,y0:33,x1:28,y1:42,skilt:[22,31.6]},
    {id:'lund',n:'Mindelunden',s:'Støtter og sejre',x0:3,y0:31,x1:13,y1:41,skilt:[8,29.6]},
    {id:'oeve',n:'Øvepladsen',s:'Prøv dine evner',x0:32,y0:29,x1:42,y1:39,skilt:[37,27.6]},
    {id:'gamle',n:'Den gamle by',s:'Folk fra landene',x0:16,y0:46,x1:30,y1:56,skilt:[22.5,44.4]},
    {id:'oevre',n:'Den øvre by',s:'Hvor man kan se langt',x0:44,y0:15,x1:55,y1:26,skilt:[42.4,21.4]},
    {id:'hjem',n:'Dit hjem',s:'Seng, skab og våben',x0:32,y0:42,x1:42,y1:52,skilt:[34,40.6]}],
  broer:[[20,30,23,32],[36,26,37,28,'oeve'],[29,36,31,37,'oeve'],[14,36,15,37,'lund'],[7,28,8,30,'lund'],[21,43,23,45,'gamle'],[41,20,43,22,'oevre'],[33,40,34,41,'hjem']],   // en bro med et navn er først hel, når delen er åben (byen.js)
  staa:{ylva:[14.9,20.3,.3],brok:[31.2,19.3,2.2],edda:[18.6,21.8,.2],tove:[26.6,24.6,2.6],aske:[25.7,19.1,1.2]},
  vis:{skilt:5.5,ting:3.2},   // så tæt på skal man være, før et skilt eller en ting får navn på
  revne:[27.4,27.6],svende:[[20.4,38.6,.3],[24.6,37.2,3.6],[20.8,41.2,-.6],[26.6,40.4,2.4]],
  folk:[[24.4,26.4,2.4],[17,24.6,.2],[6.4,22,.8],[26.6,36.8,2.8],[33.4,23.2,3],[19.3,41.6,.9],[11.2,22.6,3.6]],
  brand:{tid:300,held:12,svar:.05,flyv:.55,trin:[66,333,666],hvisk:['Den ramte bunden. Kast en til.','Du bliver ved. Det gør jeg også.','Det var ikke nok.']},   // ønskebrønden: heldet i sekunder og procent, hvor tit en mønt får svar, og hvor længe mønten er i luften
  kig:{tid:6.4},
  bane:[36.6,33.2],
  hund:{gang:1.7,loeb:5.2,foelg:14,naer:1.9,drej:5.5},barn:{fart:3.1}};
/* det, der står på sokkelen for hver stor fjende, man har slået: ting, størrelse, navn, linje */
const TROFAE={boss:['klokke',.34,'Abbed Morvar','Et skår af klokken, han døde ved.'],demon:['hammer',.9,'Kharn','Hammeren er stadig varm.'],stemme:['hvisk',.42,'Stemmen','Stenen er tavs. Man lytter alligevel.'],kolos:['klokke',.42,'Klokkekolossen','Den mindste af klokkerne fra dens kæde.'],
  rod:['stub',.36,'Den gamle rod','Den er skåret over. Den spirer.'],slagge:['gejser',.42,'Slaggekongen','Et stykke af kronen. Det drypper ikke mere.'],hald:['kors',.5,'Kong Hald','Lad ham ligge denne gang.'],skipper:['baad',.24,'Kaptajn Rorik','Skibet, som han huskede det.'],
  ysra:['frost',.85,'Dronning Ysra','Havet lukkede sig om den.'],urulv:['torn',.62,'Fenrisungen','En mælketand.'],lytter:['lyn',.8,'Lytteren','Tal frit.'],
  solkonge:['solsoejle',.2,'Solkongen Amrek','Solen står op uden ham nu.'],rodkonge:['roedder',.4,'Rodkongen','Fuglene synger over ham.'],krofatter:['toende',.55,'Krofatter Muld','Der er lukket.'],borgmester:['book',1.1,'Borgmester Tavs','Mødet er hævet.'],stenklang:['krystal_l',.35,'Stenklangen','Bank på den. Den synger.']};
const LEJRFOLK=[{n:'Bodil',look:'witch',x:11.3,y:16.3,a:1.2,tint:[.52,.4,.22,.8],sub:'Bager',ord:['Brødet er fra i går. Jeg er fra i forgårs.','Tag et. Du ser tynd ud under alt det jern.','Mel, salt og aske. Mest mel.']},
  {n:'Frej',look:'knight',x:34.5,y:33.1,a:-1.57,tint:[.34,.3,.42,.75],sub:'Øver sig',oev:1,ord:['Hundrede slag om dagen. Jeg er nået til elleve.','Dukken fører. Men kun lidt.','Vil du prøve banen? Jeg skal nok kigge væk.']}];
const BOERN=[{n:'Vips',x:17.2,y:27.3,tint:[.5,.26,.16,.8],look:'cult'},{n:'Lærke',x:21.2,y:28.2,tint:[.24,.36,.5,.8],look:'witch'}];
const BARNORD=['Du kan ikke fange mig!','Jeg er Klokkekolossen! Bom! Bom!','Er det et rigtigt sværd?','Tove siger, at jeg må få en bue, når jeg er ti.','Har du set en drage?','Hunden sover i min seng.'];
const VARSEL=['Falsk alarm!','Hvem ringer?','Er de her? Er de her nu?','Ti stille med den klokke!'];

/* ---------- Luft mellem tingene ----------
   Alle tal om lejren, her og i de andre filer, er skrevet i tegningens mål. Når alt er stillet op, strækker lejrLuft() det hele ud: pladserne bliver større, og der kommer mere plads mellem huse, folk og ting,
   mens hver ting beholder sin størrelse. Det, der bliver stillet op under 'build', flytter med af sig selv. Bruger man et sted i lejren bagefter, skal det gennem luft(x,y) */
const strak=(L,v)=>{let i=1;while(i<L.length-1&&v>L[i][0])i++;const[a,A]=L[i-1],[b,B]=L[i];return A+(v-a)*(B-A)/(b-a)},luft=(x,y)=>({x:strak(LEJRBY.luft.x,x),y:strak(LEJRBY.luft.y,y)}),luftL=l=>l.map(([x,y])=>luft(x,y));
function lejrLuft(){const g=G.g,L=LEJRBY.luft,om=l=>l.map(([a,b])=>[b,a]),fra=l=>Array.from({length:N},(_,i)=>Math.min(N-1,Math.floor(strak(om(l),i+.5)))),fx=fra(L.x),fy=fra(L.y),S_=G.spaer.slice(),taget=new Set();
  for(const[a,b,c,d]of S_)for(let y=b;y<=d;y++)for(let x=a;x<=c;x++)taget.add(y*N+x);for(let k=0;k<N*N;k++)if(g[k]===2){if(!taget.has(k))S_.push([k%N,k/N|0,k%N,k/N|0]);g[k]=1}
  for(const k of['g','room','hgt','earth']){const A=G[k].slice(),Z=G[k];for(let y=0;y<N;y++)for(let x=0;x<N;x++)Z[y*N+x]=A[fy[y]*N+fx[x]]}
  for(const[a,b,c,d]of S_){const cx=(a+c+1)/2,cy=(b+d+1)/2;let q={x:cx,y:cy},m=9;for(const p of G.props)if(!p.h&&!/^(candles|graes|rubble|lygte)$/.test(p.m)&&p.x>=a-.3&&p.x<=c+1.3&&p.y>=b-.3&&p.y<=d+1.3){const l=Math.hypot(p.x-cx,p.y-cy);if(l<m){m=l;q=p}}   // feltet følger den ting, der står på det
    const v=luft(q.x,q.y),hen=(a,c,q,v)=>c-a<2?Math.floor(v)-Math.floor(q)+a:Math.round(v+a-q),X=hen(a,c,q.x,v.x),Y=hen(b,d,q.y,v.y);for(let y=Y;y<=Y+d-b;y++)for(let x=X;x<=X+c-a;x++)if(g[y*N+x]===1)g[y*N+x]=2}
  G.rooms=G.rooms.map(r=>{const a=luft(r.x,r.y),b=luft(r.x+r.w,r.y+r.h),x=Math.round(a.x),y=Math.round(a.y),w=Math.round(b.x)-x,h=Math.round(b.y)-y;return{...r,x,y,w,h,cx:x+(w>>1),cy:y+(h>>1)}});
  // det, der ligger oven på noget, følger det, det ligger på
  const paa=new Map();for(const p of G.props)if(p.h&&p.m!=='torch'){let b=null,m=1.3;for(const q of G.props)if(!q.h){const d=dist(p,q);if(d<m){m=d;b=q}}if(b)paa.set(p,[b,p.x-b.x,p.y-b.y])}
  const set_=new Set();for(const l of[G.props,G.lamps,G.lights,G.npcs,G.gates||[],G.pletter,G.hoens||[],[G.way,G.start,G.p]])for(const o of l)if(o&&!set_.has(o)){set_.add(o);const q=luft(o.x,o.y);if(o.hx!==undefined){const h=luft(o.hx,o.hy);o.hx=h.x;o.hy=h.y}o.x=q.x;o.y=q.y}
  for(const[p,[b,x,y]]of paa){p.x=b.x+x;p.y=b.y+y}
  // palisaden må ikke få huller
  G.props=G.props.filter(p=>p.m!=='palisade');if(byHar(1)){const P=(x,y,r=0)=>G.props.push({m:'palisade',x,y,r}),rk=(a,b,f)=>{const n=Math.round((b-a)/2);for(let i=0;i<=n;i++)f(a+(b-a)*i/n)};for(const[a,b,y]of[[16,20,14.6],[26,28,14.6],[3,13,11.6],[31,41,12.6]]){const A=luft(a,y),B=luft(b,y);rk(A.x,B.x,x=>P(x,A.y))}const A=luft(1.6,14),B=luft(1.6,22);rk(A.y,B.y,y=>P(A.x,y,Math.PI/2))}
}

function camp(){
  base('camp',0);const L=LEJRBY,g=G.g=new Uint8Array(N*N),room=G.room=new Uint8Array(N*N),T=G.hgt=new Float32Array(N*N),E=G.earth=new Float32Array(N*N);
  G.rooms=L.omr.map(o=>({x:o.x0,y:o.y0,w:o.x1-o.x0+1,h:o.y1-o.y0+1,cx:(o.x0+o.x1)>>1,cy:(o.y0+o.y1)>>1,hall:1}));G.pletter=[];
  L.omr.forEach((o,n)=>{for(let y=o.y0;y<=o.y1;y++)for(let x=o.x0;x<=o.x1;x++){g[y*N+x]=1;room[y*N+x]=n+1}});
  for(let y=17;y<=27;y++){g[y*N+14]=1;room[y*N+14]=1}for(let y=17;y<=24;y++){g[y*N+29]=1;room[y*N+29]=1}   // de brede åbninger til Torvet og Smedjen
  for(const[x0,y0,x1,y1,id]of L.broer)if(!id||byAaben(id))for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)g[y*N+x]=1;
  // hjørnerne er knækket af ud mod dybet
  for(const[x,y]of[[28,29],[15,29],[13,27],[3,27],[40,25],[40,14],[16,42],[28,42],[28,33],[3,41],[13,41],[13,31],[42,29],[42,39],[32,39],[16,56],[30,56],[30,46],[55,26],[44,26],[55,15],[32,52],[42,52],[42,42]]){g[y*N+x]=0;room[y*N+x]=0}
  const mur=(x,y,h)=>{if(g[y*N+x]!==1||y===15||y===12){g[y*N+x]=3;room[y*N+x]=0}if(h)T[y*N+x]=h};
  for(let x=2;x<=14;x++)mur(x,12);for(let y=13;y<=27;y++)mur(2,y,y>24?1.2+(y%2)*.35:0);for(let y=13;y<=16;y++)mur(14,y,1.15+y%2*.2);
  for(let x=14;x<=29;x++)mur(x,15);for(let x=29;x<=41;x++)mur(x,13);for(const y of[14,15,16])mur(29,y,1.2+y%2*.25);
  for(let y=46;y<=55;y++)mur(15,y,y%3?0:1.3);for(let x=16;x<=29;x++)if(x<20||x>24)mur(x,45,.7+x%3*.2);for(let x=44;x<=54;x++)mur(x,14);for(let y=15;y<=18;y++)mur(43,y,1+y%2*.3);
  if(!byHar(1))for(let k=0;k<N*N;k++)if(g[k]===3)T[k]=.35+(k*37%11)*.085;   // i begyndelsen er murene kun stumper
  for(let y=10;y<=15;y++)for(const x of[22,23]){g[y*N+x]=1;room[y*N+x]=0}   // porten ud til landet
  const P=(m,x,y,o={})=>G.props.push({m,x,y,r:0,...o}),B=(x0,y0,x1=x0,y1=y0)=>{G.spaer.push([x0,y0,x1,y1]);for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)if(g[y*N+x]===1)g[y*N+x]=2},lamp=(x,y,o={})=>{G.lamps.push({x,y,...o});G.lights.push({x,y,r:o.lr||6.8,i:o.li||1,c:o.cold?'cold':'warm'})},
    lys=(x,y,o)=>{P('candles',x,y,{r:x});lamp(x,y,{s:.3,h:.36,lr:2.8,li:.6,...o})},skaer=(x,y,r,i=1)=>G.lights.push({x,y,r,i,c:'warm'}),lygte=(x,y,r=0)=>{if(!byHar(1))return;P('lygte',x,y,{r});skaer(x+Math.cos(r)*.4,y-Math.sin(r)*.4,5,.95)},fakkel=(x,y,v)=>{if(!byHar(1))return;P('torch',x,y,{r:v?Math.PI/2:0,h:1.35});lamp(v?x+.22:x,v?y:y+.22,{h:1.5,s:.62,lr:5.5,li:.8})},jord=(x0,y0,x1,y1,k=1)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)if(g[y*N+x])E[y*N+x]=k*(.75+((x*7+y*13)%5)*.06)};G.spaer=[];
  const PI2=Math.PI/2;

  /* Ildpladsen: bålet, bænkene, porten med fanerne, portklokken og vejviseren */
  P('baalsted',22,21);B(21,20,22,21);lamp(22,21,{s:2.3,h:.75,lr:10.5,li:1.5});P('bench',22,23.6,{r:Math.PI});P('bench',19.5,20.4,{r:PI2});P('bench',24.4,22.4,{r:-PI2-.5});P('braende',24.6,20.2,{r:.5});
  P('waystone',18.5,25);G.lights.push({x:18.5,y:25,r:4.5,i:1.1,c:'cold'});P('arch',23,15.6,{s:1.5});for(const x of[21,24]){P('brazier',x+.5,16.6,{s:.85});g[16*N+x]=2;lamp(x+.5,16.6,{lr:6,li:1})}if(byHar(1)){if(byTrin()<3){P('fane',20.4,16.5);P('fane',25.7,16.5)}}
  P(window.udenKlokke&&udenKlokke()?'klokkestol_tom':'klokkestol',27.2,17.2);B(26,17,27,17);lygte(25.2,17.4,Math.PI);fakkel(16.5,16);fakkel(18.7,16);P('tavle',17.6,16.7);B(16,16,18,16);P('vejviser',19.7,18.4);window.STENHELT&&STENHELT.min()?P('sokkel',27.6,22.2,{r:-.38,s:STENHELT.SKALA,helt:1}):P('statue',27.6,22.2,{r:-2.2,s:byTrin()>4?1.5:1});B(27,22);
  P('kasse',15.6,17.5,{r:.3});P('toende',15.5,18.5,{s:.9});for(const[x,y]of[[15.6,28.3],[24.6,28.9],[27.8,25.6]])lys(x,y);P('graes',27.9,28.4);P('graes',17.8,29.3);

  /* Torvet: Ylvas bod ved indgangen, bageren, byens gamle hus og ønskebrønden */
  const K={P,B,lamp,lys,skaer,lygte,fakkel,jord};byTorv(K);lygte(13.6,21.8,Math.PI*.75);P('kasse',12.6,21.6,{r:.4,s:.9});P('saek',11.7,21.9);P('toende',12.2,16.2,{s:.9});
  if(byHar(2)){P('hus_a',5.3,15.1);B(3,13,7,16);skaer(5.6,17.4,4.6,1.1)}else{P('laerred',5.2,15,{r:.3});B(4,14,5,15);P('rubble',3.6,13.8);P('kasse',7,14.2,{r:.4})}P('kasse',7.9,15.6,{s:.9});P('broend',8.6,20.8,{s:1.15});B(8,20,8,21);lys(9.7,21.7);lygte(6.8,18.2,-.6);
  P('vogn',11.8,25.6,{r:2.5});B(11,25,12,25);fakkel(3,17.7,1);fakkel(3,21.7,1);P('rubble',3.6,26.4);lys(12.6,24.2);

  /* Smedjen: den store esse, ambolten, slibestenen og våbnene */
  byEsse(K);P('anvil',32.3,18.3,{r:.6});B(32,18);P('braende',30.7,15.9,{r:PI2});B(30,15);P('toende',34.2,16.2,{s:.95});
  P('kasse',36.4,16.6,{r:.5});P('kasse',36.9,17.5,{s:.75,r:1.1});lygte(36.6,20.8,Math.PI);P('chest',38.8,19.4,{r:-.5});lys(39.4,23.6);lys(31,24.4);P('rubble',39.6,24.6);jord(31,16,35,19,.55);

  /* Teltene: gryden, soveteltene og bænkene */
  jord(16,33,28,42,.8);P('gryde',22.6,38.7);B(22,38);lamp(22.6,38.7,{s:.8,h:.2,lr:8,li:1.25});P('laerred',18.2,35.2,{r:.5});B(17,34,18,35);P('laerred',25.9,34.8,{r:-.3});B(25,34,26,35);byKro(K);
  P('bench',24.6,40.4,{r:-2.4});P('bench',20.6,40.2,{r:2.6});P('braende',27.4,38.2,{r:PI2});B(27,38);lygte(23.9,33.6);lys(19.8,36.6);lys(27.4,41.4);P('saek',19.4,34.2);P('toende',27.4,36.4,{s:.9});P('graes',28,41);P('graes',24.4,42.5);

  /* Mindelunden: gamle træer, Odds støtter og soklerne til de store sejre */
  jord(3,31,13,41);P('trae',3.8,32,{s:1.2});B(3,31);for(const[x,y]of[[4.6,33.4],[10.4,31.5],[3.5,34.8],[3.6,40],[12.4,37.7],[8.2,41.4],[10.4,40.9],[6.4,41.2]])P('graes',x,y,{r:x*3,s:1.1});
  Object.keys(TROFAE).forEach((k,i)=>{const oest=i>10,x=oest?13.4:i<6?8.2:10.9,y=oest?[32.6,33.9,35.2,38.5,39.8][i-11]:(i<6?32.4:33.1)+(i%6)*1.45,ud=oest?-1:1;   // den sidste række vender ind mod stien og lader broen mod øst være fri
    const t=TROFAE[k],har=(H.boss||{})[k];P('sokkel',x,y,{r:PI2*ud,s:har?1:.74});B(x|0,y|0);if(har){P(t[0],x,y,{h:.84,s:t[1],r:.7});lys(x+.6*ud,y+.35,{lr:2.4,li:.65})}if(byAaben('lund'))plet('trofae',x+.7*ud,y,har?t[2]:'En tom sokkel',har?'Slået af dig':'Den venter på nogen',()=>tale('','',har?t[3]:'Navnet er ikke hugget endnu.',1),1.15)});
  P('sten2',3.7,40.9,{s:.8});P('grav',5.6,33,{r:PI2,s:.9});P('grav',6.6,31.7,{s:.85,r:.1});lamp(4.4,37,{s:.3,h:.36,lr:4,li:.7,cold:1});P('candles',4.4,37);lys(6.8,40.4);P('brazier',5.4,31.9,{s:.8});B(5,31);lamp(5.4,31.9,{s:1,h:.9,lr:8,li:1.15});lygte(9.6,41,PI2);lygte(12.6,32.4,Math.PI);

  /* Øvepladsen: dukker, skive og udsigten mod klostret */
  jord(32,29,42,39,.9);byTaarn(K);if(byAaben('oeve'))for(const x of[34.5,36.6,38.7]){P('dukke',x,31.2+(x%2)*.2,{r:x});B(x|0,31)}P('maalskive',41.1,31.2,{r:-.5});B(41,31);P('vaabenstativ',33.4,29.6,{r:.15});lygte(39.8,33.4);lygte(33,34.6,0);P('bench',40.2,38.2,{r:Math.PI});P('fane',41.5,36);lys(41.4,38.4);lys(35.4,38.6);P('graes',32.8,38);P('graes',42,33);P('bones',38.9,32.6,{r:2});

  byKvarter(K);

  /* det, man kan røre ved */
  plet('opslag',17.6,17.8,'Opslagstavlen','Se dine opgaver',()=>menu('quest'));
  plet('klokken',27.2,18.4,'Portklokken','Ring med den',portKlokke);
  plet('broend',9.9,20.9,'Ønskebrønden','Kast guld i den',oenske);
  if(byAaben('oeve'))plet('bane',...L.bane,'Prøvebanen','Øv dig, og se din skade',()=>go('bane',0));
  if(byAaben('oeve'))plet('kig',41,37.2,'Udsigten','Se ud over Askedalen',udsigten);
  if(!fund('sten')&&byAaben('lund'))plet('sten',4.5,40.4,'En løs sten','Der er hult bag den',loesSten,1.1);
  if(!fund('kasse'))plet('kasse',39.4,20.3,'En glemt kiste','Låget står på klem',glemtKiste,1.1);

  const npc=(id,n,look,tint,sub,act)=>{const[x,y,a]=L.staa[id];G.npcs.push({id,k:'npc',look,n,x,y,a,tint,sub,act,T:{r:.3},seed:x,walk:0,mv:0,lk:{wr:null,wl:null},wind:0,hurt:0})};
  npc('ylva','Ylva','witch',[.5,.42,.3,.75],'Købmand','shop');npc('brok','Brok','knight',[.5,.3,.2,.7],'Smed','smith');
  G.way={x:18.5,y:25};G.start={x:21.6,y:24.6};player(21.6,24.6,-2);G.p.a=-2.2;ev('build');lejrLuft();fiskDam();
}

/* ---------- Ting, man kan røre ved ---------- */
function plet(id,x,y,n,sub,enc,r=1.45,h){G.pletter.push({id:'plet_'+id,plet:1,x,y,n,sub,enc,r,h})}
/* den nærmeste ting, hvis ingen person står nærmere (kaldes fra game.js) */
function pletBrug(){const p=G.p;let b=G.use?dist(G.use.way?G.way:G.use,p):9;for(const o of G.pletter){const l=dist(o,p);if(l<o.r&&l<b){b=l;G.use=o}}}
const fund=(k,v)=>{const f=H.lejrF=H.lejrF||{};if(v!==undefined){f[k]=v;persist()}return f[k]};
const giv=it=>{if(plads(it))H.bag.push(it);else drop(G.p,{item:it});toast('Du fandt '+iname(it),'','#ffd75e');SFX.item()};
const fjernPlet=id=>{G.pletter=G.pletter.filter(p=>p.id!=='plet_'+id);G.use=null};
function loesSten(){fund('sten',1);fjernPlet('sten');SFX.chest();burst(luft(3.9,40.6),16,'#ffd98a',2);giv(makeItem(H.lvl+1,{q:3}));tale('','','Bag stenen lå en seddel: "Til den, der bliver længere end jeg."',1)}
function glemtKiste(){fund('kasse',1);fjernPlet('kasse');SFX.chest();burst(luft(38.8,19.4),14,'#ffd98a',2);giv(H.lvl>=8?makeRune():makeGem(H.lvl+1));tale('Brok','brok','Den kiste har jeg ledt efter i to år. Behold det, der var i.',1)}
/* ønskebrønden: ét tryk er én guld. H.broend er alle de mønter, helten nogensinde har kastet. En gang imellem svarer brønden med lidt held i fem minutter, men aldrig oven i det held, man har */
let broendGem=0;
function oenske(){const B=LEJRBY.brand,p=G.p,q=luft(8.6,20.8);if(H.gold<1){toast('','Du mangler guld');SFX.ui();return}
  H.gold--;H.broend=(H.broend||0)+1;broendGem=1.2;p.a=Math.atan2(q.y-p.y,q.x-p.x);SFX.gold();
  G.fx.push({x:p.x,y:p.y,z:45,vx:(q.x-p.x)/B.flyv,vy:(q.y-p.y)/B.flyv,vz:42,l:B.flyv,c:'#ffd24a',s:10});
  const h=H;later(B.flyv,()=>{if(H!==h||G.area!=='camp')return;SFX.plask&&SFX.plask(.5);ring(q.x,q.y,.7,[.4,.7,1],0x6ac0ff,1,.35);burst(q,5,['#cfe6e8','#8fb8c0'],.8,22);
    if(broendSvar(q))return;
    if((G.buffs||[]).some(b=>b.k==='broend')||R()>=B.svar)return;ring(q.x,q.y,1.6,[.4,.7,1],0x6ac0ff,1,.5);addBuff('broend',B.tid,{mf:B.held},'drop');toast('Brønden hørte dig',`+${B.held} % held med fund i fem minutter`,'#9fc9ff');
    if(!fund('broend')){fund('broend',1);later(2.4,()=>tale('Stemmen','stemme','Hvad ønskede du dig? Jeg hørte det ikke helt.'))}},1)}
/* brøndens hemmelighed. Hvert trin kommer én gang pr. helt, første gang antallet er nået ELLER overskredet, for mønter kastet før denne udgave tæller med.
   Ved det sidste får man alle mønterne igen, og derefter brænder ens fodspor. Alt gemmes, før det ses, så intet går tabt, hvis spillet lukkes. Antallet må ikke stå eller antydes noget sted */
function broendSvar(q){const B=LEJRBY.brand,f=fund('dyb')||0;let n=f;while(n<B.trin.length&&H.broend>=B.trin[n])n++;if(n===f)return false;
  const h=H,sig=s=>later(s,()=>{if(H===h&&G.area==='camp')tale('Stemmen','stemme',B.hvisk[n-1])},1);
  if(n<B.trin.length){fund('dyb',n);ring(q.x,q.y,1.3,[.5,.15,1],0x6a30c0,1,.6);sig(.7);return true}
  const g=B.trin[n-1];H.gold+=g;findUd('spor','broend');(H.look=H.look||{}).spor='broend';fund('dyb',n);
  SFX.torden(1);shake=Math.max(shake,9);ring(q.x,q.y,3.2,[1,.3,.06],0xff5010,1,.9);
  for(let i=0;i<16;i++)later(i*.11,()=>{if(H!==h||G.area!=='camp')return;burst(q,5,['#ffd24a','#ffe9a0','#f0a020'],2.4,60);if(i%3===0)SFX.gold()},1);
  later(.5,()=>{if(H===h)toast(`+${fmt(g)} guld`,'','#ffd75e')},1);sig(2.6);later(2.6,()=>{if(H===h)lookNy()},1);return true}
/* der gemmes, når man holder en pause, og ikke for hver mønt */
HOOK.push((t,d)=>{if(broendGem>0&&(t==='build'||t==='tick'&&(broendGem-=d)<=0)){broendGem=0;if(H)persist()}});
/* portklokken: alle ser op, og en af dem brokker sig */
let klokT=-99;function portKlokke(){if(G.t-klokT<6&&G.t>=klokT)return;klokT=G.t;const K=luft(27.2,17.2);SFX.klokke&&SFX.klokke();ring(K.x,K.y,3,[1,.75,.35],0xffc060,1,.8);let b=null,m=99;for(const n of G.npcs){if(n.id==='dyr')continue;n.vej=null;n.hvil=3;n.va=null;n.a=Math.atan2(K.y-n.y,K.x-n.x);const d=dist(n,G.p);if(d>1.5&&d<m&&!n.siger){m=d;b=n}}if(b)later(1.1,()=>sig(b,pick(VARSEL.filter(s=>kanSiges(b,s)).concat(VARSEL.some(s=>kanSiges(b,s))?[]:VARSEL)),.4),1);fund('klokke',(fund('klokke')||0)+1)}
/* udsigten: kameraet går op, og klostret står ude i mørket */
function udsigten(){if(G.udsigt)return;G.udsigt={t:0,kig:0,x:G.p.x,y:G.p.y,lejr:1};UDSYN.banke(G.p,[[48,14,-3,30,5,.8,.3],[44,-18,-3,26,4.5,.7,.25],[40,30,-4,24,5,.8,.35],[34,2,-3.5,22,3.4,.5,.4]]);SFX.vindstoed&&SFX.vindstoed();tale('','',(H.boss||{}).stemme?'Askeklostret. Der er lys i et enkelt vindue. Nogen er flyttet ind igen.':'Askeklostret. Tårnet er tomt, og alligevel lytter man efter klokken.',1)}

/* ---------- Hunden og børnene ---------- */
const hundKan=()=>!window.M3||!M3.klar||!!M3.klar.vaks;
function hundIn(){const n={id:'dyr',hund:1,k:'npc',look:'ulv',n:'Vaks',...luft(20,22.4),a:.4,tint:[.42,.27,.15,.6],sub:'Klø ham bag øret',act:'enc',T:{r:.35},sc:.6,seed:4,walk:0,mv:0,lk:{wr:null,wl:null},wind:0,hurt:0,til:null,t:0,med:0,vent:4};
  n.enc=()=>{const g=(fund('hund')||0)+1;fund('hund',g);n.glad=2.2;SFX.talk&&SFX.talk();burst(n,8,'#ffb0c0',1.4,40);toast(n.n,g===1?'kan lide dig nu':'logrer','#ffb0c0');n.med=LEJRBY.hund.foelg*2};G.npcs.push(n);n.hjem={x:n.x,y:n.y};n.rund=false;return n}
function gaaMod(n,m,fart,d){if(!n.sti||!n.sti.length||n.stiT<G.t){n.sti=vejTil(n,m)||[];n.stiT=G.t+.6}const q=n.sti[0];if(!q){n.mv*=.8;return true}const dx=q.x-n.x,dy=q.y-n.y,l=Math.hypot(dx,dy),s=fart*d,a=Math.atan2(dy,dx),v=Math.atan2(Math.sin(a-n.a),Math.cos(a-n.a));n.a+=v*Math.min(1,d*10);n.mv+=(Math.min(1,fart/5)-n.mv)*Math.min(1,d*8);if(l<=s+.03){n.x=q.x;n.y=q.y;n.sti.shift()}else{n.x+=dx/l*s;n.y+=dy/l*s}return!n.sti.length}
/* hunden går altid den vej, han peger: han drejer i en bue, sætter farten op og ned lidt efter lidt og skyder genvej over åbent gulv. fart 0: stands */
function hundGaa(n,m,fart,d){const B=LEJRBY.hund;let q=null,l=0,v=0;if(m){if(!n.sti||n.stiT<G.t){n.sti=vejTil(n,m)||[];n.stiT=G.t+.6}while(n.sti.length>1&&!(n.knap>G.t)&&walkable(n,n.sti[1]))n.sti.shift();q=n.sti[0]}
  if(q){l=dist(q,n);v=hundDrej(n,Math.atan2(q.y-n.y,q.x-n.x),d)}const sidst=q&&n.sti.length<2,maal=!q?0:Math.abs(v)>1?.3:Math.min(fart*(1-.5*Math.abs(v)),sidst?l*3+.4:9);
  n.v=(n.v||0)+clamp(maal-(n.v||0),-11*d,(n.acc||7)*d);const s=n.v*d,x=n.x+Math.cos(n.a)*s,y=n.y+Math.sin(n.a)*s,X=Math.cos(n.a)*.25,Y=Math.sin(n.a)*.25;
  if(at(x+X,y+Y)===1&&at(x,y)===1){n.x=x;n.y=y}else if(q&&l>.01){if(!(n.knap>G.t)){n.knap=G.t+1;n.stiT=0;n.v=Math.min(n.v,1)}n.v=Math.min(n.v,1.2);const k=Math.min(1,n.v*d/l),a=n.x+(q.x-n.x)*k,b=n.y+(q.y-n.y)*k;if(at(a,b)===1){n.x=a;n.y=b}else n.v=0}else n.v=0;
  n.trin=n.v<1.7?.3+.18*n.v:.6+(Math.min(n.v,7.2)-1.7)*.257;n.walk+=n.v*d/n.trin;n.mv=Math.min(1,n.v/5);if(q&&l<(sidst?.14:.3))n.sti.shift();return!q}
function hundDrej(n,a,d){const v=Math.atan2(Math.sin(a-n.a),Math.cos(a-n.a)),r=LEJRBY.hund.drej*d;n.a+=clamp(v*Math.min(1,d*9),-r,r);return v}
function hundTik(n,d){const p=G.p,B=LEJRBY.hund,dp=dist(n,p),mod=Math.atan2(p.y-n.y,p.x-n.x);n.acc=0;n.bange=0;if(n.goe>0)n.goe-=d;{const h=hoeneJager();if(h&&vaksBange(n,h,d))return;if(n.gemt)n.gemt=0}
  if(n.glad>0){n.glad-=d;hundGaa(n,null,0,d);hundDrej(n,mod+Math.sin(G.t*13)*.12,d);return}
  if(n.med>0){n.med-=d;n.efter=dp>B.naer+(n.efter?0:.9);if(n.efter)hundGaa(n,{x:p.x,y:p.y},clamp((dp-1.3)*2.1,1.1,B.loeb),d);else{hundGaa(n,null,0,d);n.sti=null;if(dp>.4)hundDrej(n,mod,d)}return}
  if(dp<2.6&&p.mv>.4&&(n.vent-=d)<0){n.vent=rnd(14,26);n.med=B.foelg;n.sti=null;return}
  if(n.til){if(hundGaa(n,n.til,B.gang,d)){n.til=null;n.t=rnd(7,18)}return}hundGaa(n,null,0,d);if(dp<2.4&&dp>.4)hundDrej(n,mod,d);if((n.t-=d)<0){const l=[n.hjem,n.hjem,...luftL([[21.4,37.6],[12.6,16.6],[24.4,18.6],[18.4,27.4]])].filter(q=>open(q.x,q.y)&&dist(q,n)>1);n.til=pick(l);n.sti=null}}
/* den ene løber, den anden er efter, og når hun får fat, bytter de */
function barnTik(n,d){const o=G.npcs.find(q=>q.barn&&q!==n),p=G.p;if(!o||n.siger&&dist(n,p)<3){n.mv*=.8;return}if(n.pause>0){n.pause-=d;n.mv*=.8;return}
  if(n.jag){if(dist(n,o)<.9){n.jag=0;o.jag=1;o.pause=rnd(1.4,3);n.til=null;n.sti=null;if(!n.siger&&dist(n,p)<9)sig(n,BARNORD[0]);return}gaaMod(n,{x:o.x,y:o.y},LEJRBY.barn.fart*1.12,d);return}
  if(!n.til||gaaMod(n,n.til,LEJRBY.barn.fart,d)){const l=luftL([[17,23.4],[18.6,28.4],[21,27.6],[25.2,27.6],[26,21],[18.2,19.4],[21.6,34.4],[22,31],[13.6,24.6],[10.4,24]]).filter(q=>open(q.x,q.y)&&dist(q,o)>3.5);n.til=pick(l);n.sti=null;if(R()<.22)n.pause=rnd(.8,2)}}

/* ---------- Vejen til det, man skal bruge: små mærker i kanten, når smeden, købmanden, porten eller historien er uden for billedet ---------- */
const PORTM=['portal','#8fb8ff'];
function lejrMaal(){const h=G.npcs.find(n=>n.hoved&&n.mark),r=n=>tegnAf(n)==='klar'?0:n.hoved?1:2,S_=G.npcs.filter(n=>n.mark).sort((a,b)=>r(a)-r(b)).slice(0,TEGN.maks),L=S_.map(n=>[n,null]);for(const id of['ylva','brok']){const n=G.npcs.find(n=>n.id===id);if(n&&!S_.includes(n))L.push([n,FAG[id]])}const q=(G.gates||[]).find(q=>q.ud);if(q&&!h)L.push([{x:q.x,y:q.y},PORTM]);const w=byNyt()||dagSted();if(w)L.push([w,NYTM]);return L}
/* delene, som de ligger i den strakte lejr */
let omrM=null;const lejrOmr=()=>omrM=omrM||LEJRBY.omr.map(o=>{const a=luft(o.x0,o.y0),b=luft(o.x1+1,o.y1+1),s=o.skilt&&luft(...o.skilt);return{...o,x0:a.x,y0:a.y,x1:b.x,y1:b.y,skilt:s&&[s.x,s.y]}});
{const f0=window.tegnOrd;window.tegnOrd=(X,f,W,HT)=>{if(G.area==='camp'&&G.pletter&&G.mode==='play'){const p=G.p;X.textAlign='center';
    const skriv=(s,x,y,z,c,a,w=600)=>{X.globalAlpha=a;X.font=`${w} ${z*f}px Grenze,Georgia,serif`;X.lineWidth=3.5*f;X.strokeStyle='#07080cdd';s=tr(s);X.strokeText(s,x,y);X.fillStyle=c;X.fillText(s,x,y)};
    // ét skilt og én ting ad gangen: det, der er nærmest. Står man ved en person, er det personens navn, der gælder
    if(!G.udsigt){const V=LEJRBY.vis,dags=G.dagens?luft(...DAGST):null,porte=G.gates.filter(q=>q.hport);let o=null,m=V.skilt;
      for(const q of lejrOmr()){if(!q.skilt)continue;const s={x:q.skilt[0],y:q.skilt[1]},d=dist(s,p);if(d>=m||p.x>=q.x0&&p.x<=q.x1&&p.y>=q.y0&&p.y<=q.y1||[...porte,dags].some(w=>w&&dist(w,s)<3&&dist(w,p)<4))continue;m=d;o=q}
      if(o){const[x,y]=GFX.project(...o.skilt,.5),a=clamp((V.skilt-m)*.7,0,1);skriv(o.n,x,y,19,'#efe3c4',a,700);skriv(byAaben(o.id)?o.s:'Lukket endnu',x,y+15*f,13,'#c9c0ae',a)}
      let t=null,l=V.ting;if(G.use&&G.use.plet)t=G.use;else if(!G.use)for(const q of G.pletter){const d=dist(q,p);if(d<l&&q.r>=1.3){l=d;t=q}}
      if(t&&!t.id.startsWith('plet_spaer')){const d=dist(t,p),[x,y]=GFX.project(t.x,t.y,t.h??1.1);skriv(t.n,x,y,14,'#dfe6f2',t===G.use?.95:clamp((V.ting-d)*1.2,0,.95))}
    const kanter=[];for(const[m,F]of lejrMaal()){const[x,y]=GFX.project(m.x,m.y,1.2);if(F?x>40*f&&x<W-40*f&&y>24*f&&y<HT-14*f&&!bagKnap(x,y,200,190)&&!(x<205*f&&y<100*f):tegnSes(m))continue;const dx=x-W/2,dy=y-HT/2,l=Math.hypot(dx,dy)||1,ux=dx/l,uy=dy/l,k=1/Math.max(Math.abs(ux)/(W/2-(ux>0?uy>.05&&!STYR.venstre()?250:205:uy>.05&&STYR.venstre()?250:235)*f),Math.abs(uy)/(HT/2-(uy>0?26:30)*f)),rum=kanter.some(([a,b])=>Math.hypot(a-W/2-ux*k,b-HT/2-uy*k)<34*f),side=Math.abs(ux)/(W/2)>Math.abs(uy)/(HT/2)?1:0,px=W/2+ux*k+(rum&&!side?36*f:0),py=HT/2+uy*k+(rum&&side?36*f*(uy>0?-1:1):0),v=Math.atan2(uy,ux);
      kanter.push([px,py]);X.globalAlpha=F?.8:1;if(F)bannerF(X,px,py,27*f,F);else bannerQ(X,m,px,py,TEGN.kant*f);X.save();X.translate(px+ux*(F?19:21)*f,py+uy*(F?19:21)*f);X.rotate(v);X.fillStyle=F?F[1]:TEGNF[tegnFarve(m)][1];X.beginPath();X.moveTo(6*f,0);X.lineTo(-3*f,5*f);X.lineTo(-3*f,-5*f);X.fill();X.restore()}}
    X.globalAlpha=1}
  if(f0)f0(X,f,W,HT)}}

HOOK.push((t,d)=>{if(!H||H.laan)return;if(G.area!=='camp'){if(t==='build')G.pletter=null;return}
  if(t==='build'){for(const F of LEJRFOLK){if(!byHer(F.n))continue;const n=npcAt('landsby',F.x,F.y,'enc',F.sub);Object.assign(n,{n:F.n,look:F.look,tint:F.tint,a:F.a,fast:1,oev:F.oev,ord:F.ord});n.enc=()=>tale(F.n,'landsby',pick(F.ord),1)}
    if(byHar(1))BOERN.forEach((F,i)=>{const n=npcAt('landsby',F.x,F.y,'enc','Leger');Object.assign(n,{n:F.n,look:F.look,tint:F.tint,sc:.66,barn:1,jag:i,ord:BARNORD.slice(1),pause:1+i});n.enc=()=>tale(F.n,'landsby',pick(BARNORD.slice(1)),1)});return}
  if(t==='enter'){if(byAaben('oeve'))UDSYN.hent();for(const n of G.npcs)if(n.fast||n.barn)n.rund=false;if(window.M3&&M3.omraade&&!hundKan())later(2.5,()=>M3.ogsaa(['hund']),1);return}
  if(t!=='tick'||G.mode!=='play'||!G.pletter)return;const p=G.p;
  if(!G.npcs.some(n=>n.hund)&&!G.vaksVaek&&hundKan())hundIn();
  for(const n of G.npcs){if(n.hund)hundTik(n,d);else if(n.barn)barnTik(n,d);else if(n.oev&&!n.siger&&dist(n,p)>2.2&&!samNuMed(n)){n.a=-1.57;if((n.slagT=(n.slagT??1)-d)<0){n.slagT=rnd(1.3,2.6);n.gest=['b_a1',.95,0];G.acts.push({t:.42,f(){if(G.area==='camp'){burst(luft(34.5,32),5,'#c9a868',1.4,40)}}})}}}
  // udsigten: kameraet ned igen, når man går
  const U=G.udsigt;if(U&&U.lejr){U.t+=d;if(Math.hypot(p.x-U.x,p.y-U.y)>.6)U.slut=1;const vil=U.t<LEJRBY.kig.tid&&!U.slut?1:0;U.kig+=clamp(vil-U.kig,-d*1.5,d*.75);if(U.t>1&&U.kig<=0)G.udsigt=null}});
