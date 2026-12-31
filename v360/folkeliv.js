/* Askedyb: livet i lejren. Smeden hamrer, bålet knitrer, folk går rundt og taler sammen, og de har noget at sige, når man kommer forbi.
   Ordene står over hovedet på den, der taler, og forsvinder af sig selv. Intet her åbner et vindue eller venter på et svar. Tallene står i LIVET, og ordene i HILS, BOSSORD og SNAKKE. */
const LIVET={gang:1.25,naer:3,hils:3.6,igen:100,mellem:6,snak:[9,20],hoer:6,
  steder:[[23.8,22.9],[20.3,22.7],[23.9,19.4],[20.5,19.2],[22.6,17.9],[25.4,25.4],[19.6,26.4],[16.6,22.4],[27.6,20.2],[14.6,22.6],[10.6,17.4],[7.2,19],[10.6,23.4],[6.6,26.2],[34.6,20.6],[37,19.4],[33.2,22.4],[22.4,36.6],[24.4,35.4],[20.4,37],[24.2,41.6],[7,34.6],[9.6,36.6],[36.2,34.6],[39.6,36.4]],
  bliver:['ylva','brok','sigrid','ib','vigga','kaare','odd','liv'],get ambolt(){return luft(32.3,18.3)},get essen(){return luft(32.5,15.7)},get baal(){return luft(22,21)},slag:1.05};
/* det første, man hører, når man kommer hjem fra en boss. De første tre, man går forbi, siger hver sit */
const BOSSORD={
  boss:['Klokken har stået stille siden i går. Tak for det.','Morvar døbte min søn. Jeg er glad for, at det blev dig.','Så abbeden er borte. Hvem holder nu døren?'],
  demon:['Kharn var min bror. Du gjorde det, jeg ikke kunne.','Der er ingen røg over Glødkløften i dag.','De siger, at du slog en dæmon. Du ser mindre ud, end jeg troede.'],
  stemme:['Jeg sov hele natten. Det har jeg ikke gjort i syv år.','Hør. Der er ingen, der hvisker.','Du er kommet op igen. Det gør folk ellers ikke.'],
  kolos:['Jorden rystede, og så blev der stille. Var det ham med klokken?','Så stor som en bakke, siger de. Og du slog den ned.','Jeg så den gå forbi som barn. Nu går den ikke mere.'],
  rod:['Skoven lugter af regn igen.','De gamle træer knirker anderledes i dag.','Så den kunne altså dø. Godt at vide.'],
  slagge:['Noget stort væltede ude ved karrene. Vi kunne høre det her.','Slaggekongen? Ham skræmte min mor os med.','Du har aske i håret. Det klæder dig.'],
  hald:['En konge mindre. Det er sjældent en dårlig dag.','Hald lå i sin grav, til nogen kaldte. Nu ligger han der igen.'],
  skipper:['Færgen ligger stille. Endelig.','Rorik skyldte mig for tre tønder sild. Det er glemt nu.'],
  ysra:['Man siger, at havet gik ud i nat.','En dronning. Du har slået en dronning ihjel.'],
  urulv:['Ulvene hyler ikke mere om natten.','Er det dens tand, du går med?'],
  lytter:['Man kan tænke højt igen.','Den hørte alt. Jeg håber, den ikke nåede at sige det videre.']};
const HILS={
  fald:['Du ser ud, som om du har været død.','Rejs dig, børst støvet af, og gå derned igen.','Vi hørte dig falde helt herop.'],
  tom:['Dit bælte er tomt. Gå ikke ud sådan.','Ingen eliksirer? Du er modig. Eller glemsom.'],
  regn:['Regn igen. Bålet hader det.','Søg ly, før du ruster.'],sne:['Kom hen til bålet. Du fryser jo.'],
  nat:['Du burde sove.','Om natten går de tættere på muren.','Hold dig i lyset.'],
  stor:['Dér går den, der gik hele vejen ned.','Flyt jer. Lad vores helt komme til ilden.','Min datter vil være som dig. Jeg har sagt nej.'],
  ny:['Et nyt ansigt. De plejer ikke at komme gående.','Du har sand i støvlerne. Kom du den vej?','Sæt dig ved ilden, hvis du vil.'],
  ylva:['Se dig om. Det koster kun noget, hvis du tager det med.','Har du tasken fuld igen?'],brok:['Vis mig klingen. Nej, den anden side.','Jernet er varmt. Sig til, hvis du skal bruge noget.'],
  edda:['Jeg kendte dine skridt.','Klokken er stille. Det er værre, end når den ringer.'],tove:['Du går for højt. De kan høre dig.','Der er spor ude ved porten. Friske.'],aske:['Må asken falde let på dig.','Jeg bad for dig. Det hjalp vist.'],
  alle:['Godt at se dig på benene.','Hej igen.','Er der mange af dem derude?','Pas på dig selv derude.']};
/* følgesvendene i lejren siger deres egne ord */
for(const k in SVENDE)HILS[k]=SVENDE[k].hvile;
/* folk, der taler sammen: a og b er bestemte personer, eller ingen for hvem som helst */
const SNAKKE=[
  {a:'brok',b:'ylva',l:['Du tager for meget for de pile.','Du tager for lidt for dine sværd.','Mine sværd knækker ikke.','Nej. Derfor kommer ingen igen.']},
  {a:'edda',b:'aske',l:['Hører du klokken?','Den ringer ikke.','Nej. Det er det, jeg mener.']},
  {a:'tove',b:'brok',l:['Du larmer, Brok. De kan høre dig helt ude i skoven.','Godt. Så ved de, at vi har våben.']},
  {a:'aske',b:'ylva',l:['En lille gave til klostret?','Klostret er fuldt af døde.','Så en lille gave til mig.']},
  {a:'tove',b:'edda',l:['Der var tre ved porten i nat.','Fire. Den ene trak ikke vejret.']},
  {l:['Er suppen færdig?','Den har været færdig siden i går.']},
  {l:['Hvem har taget min kande?','Den står, hvor du stillede den.','Det var dér, den ikke var.']},
  {l:['Tror du, vi kommer hjem igen?','Jeg tror, vi får spist i aften. Længere er jeg ikke nået.']},
  {l:['Den nye helt spiser for tre.','Og slår for ti. Lad være med at tælle.']},
  {l:['Jeg drømte om havet.','Så vågn op. Det kommer her aldrig.']},
  {l:['Du snorker.','Jeg holder dem væk.']}];

/* når helten har fået et navn. {0} er navnet */
const HILSNAVN={alle:['Der er du jo, {0}.','Godt at se dig, {0}.','{0}! Kom og varm dig.','Pas på dig selv, {0}.','Se, det er {0}.','Vi talte lige om dig, {0}.'],
  brok:['{0}. Vis mig klingen.'],ylva:['{0}! Min bedste kunde. Sig det ikke til de andre.'],edda:['Jeg kendte dine skridt, {0}.'],aske:['Jeg bad for dig, {0}.'],tove:['Du går for højt, {0}.'],stor:['Dér går {0}, der gik hele vejen ned.','Min datter leger, at hun er {0}.']};
/* navnet må ikke oversættes, så sætningen oversættes først */
const medNavn=s=>{const r=tr(s).replace('{0}',H.navn);if(typeof FORTSOM!=='undefined')FORTSOM.set(r,s);TR.mem.set(r,r);return r};
const FAST=[{n:'Stig',look:'knight',x:23.5,y:17.6,tint:[.34,.38,.44,.75],sub:'Portvagt',ord:['Porten er åben. Det er dem derude, der er lukkede.','Jeg tæller dem, der går ud. Jeg tæller igen, når de kommer hjem.','Stille nat. Det kan jeg ikke lide.']},
  {n:'Gerda',look:'witch',x:21.3,y:38.2,tint:[.42,.3,.24,.8],sub:'Holder ilden',ord:['Et stykke brænde til, så holder den til i morgen.','Rør ikke gryden.','Sæt dig. Ilden er for alle.']}];
let livT={hils:0,snak:6,snakker:null,slag:0,n:0,pop:0,gnist:0};
const sig=(n,s,ekstra=0)=>{n.siger={s,t:0,d:1.5+s.length*.06+ekstra};const l=window.sigHoejt?sigHoejt(n,s):0;if(l)n.siger.d=Math.max(n.siger.d,l+.4)};
/* taler personen med indtalt stemme, vælges der kun ord, som er indtalt (fortael.js) */
/* det, historien er gået forbi: klokken havde tiet i syv nætter, før Morvar faldt, den ringer igen, hvis helten valgte det, og havet kommer faktisk (h1) */
const FORBI={'Klokken har stået stille siden i går. Tak for det.':()=>1,'Klokken er stille. Det er værre, end når den ringer.':()=>qdone('m9'),'Hører du klokken?':()=>qdone('m9'),'Jeg drømte om havet.':()=>qdone('h1'),
  'Folk tror, jeg savner at se. Jeg savner at høre klokken.':()=>(H.ch||{}).m9==='ring','Klokken er tavs. Det er den bedste lyd, jeg ved.':()=>(H.ch||{}).m9==='ring',
  'Vaks er en god hund. For varm, men god.':()=>hundVaek(),'Min bror gik ind i skoven for tre dage siden. Han hedder Anton. Hvis du møder ham, så sig, at jeg er hjemme.':()=>qdone('l_anton')};
const forbi=s=>!!FORBI[s]&&FORBI[s](),kanSiges=(n,s)=>!forbi(s)&&(!window.stumLinje||!stumLinje(n,s));
/* nærmeste vej mellem to steder i lejren */
function vejTil(a,b){const s=(a.y|0)*N+(a.x|0),m=(b.y|0)*N+(b.x|0),f=new Map([[m,m]]),q=[m];if(G.g[m]!==1)return null;for(let i=0;i<q.length&&!f.has(s);i++)for(const d of[1,-1,N,-N]){const k=q[i]+d;if(G.g[k]===1&&!f.has(k)){f.set(k,q[i]);q.push(k)}}
  if(!f.has(s))return null;const l=[];for(let k=s;k!==m;){k=f.get(k);l.push({x:k%N+.5,y:(k/N|0)+.5})}if(l.length)l[l.length-1]={x:b.x,y:b.y};return l}
const optagetSted=(p,n)=>G.npcs.some(q=>q!==n&&(dist(q,p)<1.3||q.maal&&dist(q.maal,p)<1.3));
const ovenI=n=>G.npcs.some(q=>q!==n&&!q.jag&&!q.mark&&dist(q,n)<.7);
function hilsen(n){
  if(n.id==='noegle')return n.sidst=pick(HILS.noegle.filter(x=>x!==n.sidst));
  const s=H.sidst,mig=n.id==='landsby'?n.n:n.id;
  if(s&&s.af.length<3&&!s.af.includes(mig)){const L=BOSSORD[s.k];if(L&&s.af.length<L.length){const t=s.k==='demon'&&mig==='brok'?L[0]:L.find((x,i)=>!(s.sagt||[]).includes(i)&&!(s.k==='demon'&&i===0)&&kanSiges(n,x));if(t){s.af.push(mig);(s.sagt=s.sagt||[]).push(L.indexOf(t));return t}}}
  if(n.ord&&R()<.6)return n.sidst=pick(n.ord.filter(x=>x!==n.sidst&&x.length<=70));
  if(H.faldt){H.faldt=0;return pick(HILS.fald)}
  if(H.navn&&n.id!=='dyr'&&R()<.45){const L=[...HILSNAVN.alle,...(HILSNAVN[n.id]||[]),...(HILSNAVN[n.id]||[]),...((H.boss||{}).stemme?HILSNAVN.stor:[])].filter(x=>x!==n.sidst&&kanSiges(n,x));if(L.length)return medNavn(n.sidst=pick(L))}
  const v=typeof vejret==='function'?vejret():'klar',L=[...(H.pots<1?HILS.tom:[]),...(H.kills<60?HILS.ny:[]),...((H.boss||{}).stemme?HILS.stor:[]),...(v==='regn'||v==='torden'?HILS.regn:v==='sne'?HILS.sne:[]),...(typeof erNat==='function'&&erNat()?HILS.nat:[]),...HILS.alle,...(HILS[n.id]||[]),...(HILS[n.id]||[])].filter(x=>x!==n.sidst&&kanSiges(n,x));
  return n.sidst=pick(L)}
function gaaTur(n){
  // hver tredje gang går man hen til en anden for at tale
  const ven=R()<.6?pick(G.npcs.filter(q=>q!==n&&!q.vej&&q.id!=='dyr'&&!q.egne&&!q.laant)):null,L=ven?[[ven.x+1.5,ven.y+.8],[ven.x-1.5,ven.y+.8],[ven.x+.8,ven.y+1.5],[ven.x-.8,ven.y-1.5]].map(([x,y])=>({x,y})):[...luftL(LIVET.steder),n.hjem,n.hjem],m=pick(L.filter(p=>open(p.x,p.y)&&!optagetSted(p,n)&&dist(p,n)>1));
  if(!m)return;const v=vejTil(n,m);if(v&&v.length<46){n.vej=v;n.maal=m;n.ven=ven;n.bord=ven?1:0}}
function livFolk(n,d){const p=G.p,taler=samNuMed(n),dp=dist(n,p);
  if(n.siger&&dist(n,G.p)>LIVET.hoer+2.5){n.siger.d=Math.min(n.siger.d,n.siger.t+.4);if(window.sigHoejt)sigHoejt()}if(n.siger&&(n.siger.t+=d*(window.taleK||1))>n.siger.d)n.siger=null;
  if(n.id==='brok')return smeden(n,d,taler||dp<2.4);
  if(!n.rund)return;
  // to, der mødes, standser ikke præcis samme sted. Den, der er på vej, går et skridt til
  if(taler||(dp<LIVET.naer||livT.snakker&&livT.snakker.f.includes(n))&&!(n.vej&&ovenI(n))){n.mv+=(0-n.mv)*Math.min(1,d*8);n.hvil=Math.max(n.hvil,1.5);return}
  if(n.vej){const q=n.vej[0],dx=q.x-n.x,dy=q.y-n.y,l=Math.hypot(dx,dy),s=LIVET.gang*d;n.mv+=(.42-n.mv)*Math.min(1,d*6);const a=Math.atan2(dy,dx),v=Math.atan2(Math.sin(a-n.a),Math.cos(a-n.a));n.a+=v*Math.min(1,d*7);
    if(l<=s+.02){n.x=q.x;n.y=q.y;n.vej.shift();if(!n.vej.length){n.vej=null;n.maal=null;n.hvil=rnd(6,16);if(n.ven){n.a=Math.atan2(n.ven.y-n.y,n.ven.x-n.x);livT.snak=Math.min(livT.snak,1)}else n.va=dist(n,LIVET.baal)<3.4?Math.atan2(LIVET.baal.y-n.y,LIVET.baal.x-n.x):null}}
    else{n.x+=dx/l*s;n.y+=dy/l*s}return}
  n.mv*=Math.max(0,1-d*8);if(n.mv<.02)n.mv=0;if(n.va!=null){const v=Math.atan2(Math.sin(n.va-n.a),Math.cos(n.va-n.a));n.a+=v*Math.min(1,d*4)}
  // står man oven i en anden, går man videre med det samme
  if(n.hvil>.6&&!n.mark&&n.mv<.05&&ovenI(n))n.hvil=rnd(.1,.6);
  if((n.hvil-=d)<0){if(n.mark){n.hvil=3;return}gaaTur(n);n.hvil=4}}
const samNuMed=n=>typeof samNu!=='undefined'&&!!samNu&&samNu.u===n;
/* smeden: seks slag på ambolten, et øjeblik ved essen, og forfra */
function smeden(n,d,stop){const A=LIVET.ambolt;if(stop||livT.snakker&&livT.snakker.f.includes(n)){livT.slag=1;return}
  const m=livT.n>=6?LIVET.essen:A,v0=Math.atan2(m.y-n.y,m.x-n.x),v=Math.atan2(Math.sin(v0-n.a),Math.cos(v0-n.a));n.a+=v*Math.min(1,d*6);livT.slag-=d;
  if(livT.n>=6){if(livT.slag<0){livT.n=0;livT.slag=.5}else if(R()<d*14)G.fx.push({x:LIVET.essen.x+rnd(-.2,.2),y:LIVET.essen.y+rnd(-.2,.2),z:70,vx:rnd(-.5,.5),vy:rnd(-.5,.5),vz:rnd(60,130),l:rnd(.4,.8),c:'#ffb050',s:2});return}
  if(livT.slag<0){livT.slag=LIVET.slag;n.gest=['b_a1',.95,0];n.ram=.42}
  if(n.ram>0&&(n.ram-=d)<=0){livT.n++;burst(A,livT.n%3?7:12,['#ffd98a','#ff9a3a','#fff2c8'],2.6,52);const l=dist(A,G.p);if(l<15)SFX.ambolt&&SFX.ambolt(Math.pow(1-l/15,1.6));if(livT.n>=6)livT.slag=4.5}}
/* to, der står sammen, taler, når man er tæt nok på til at høre det */
function livSnak(d){const p=G.p,S=livT.snakker;
  if(S){if(S.f.some(n=>dist(n,p)<1.7||samNuMed(n)||n.hilser)){for(const n of S.f)n.siger=null;if(window.sigHoejt)sigHoejt();livT.snakker=null;livT.snak=rnd(...LIVET.snak);return}
    if(!S.f.some(n=>n.siger)){if((S.v-=d)>0)return;S.v=.35;const s=S.l[S.i];if(!s){livT.snakker=null;livT.snak=rnd(...LIVET.snak);return}const n=S.f[S.i%2],q=S.f[1-S.i%2];if(n.id!=='brok')n.gest=['n_tale',2.2,0];n.a=Math.atan2(q.y-n.y,q.x-n.x);sig(n,s);S.i++}return}
  if((livT.snak-=d)>0||typeof samNu!=='undefined'&&samNu||tales.length)return;livT.snak=2.5;
  const L=G.npcs.filter(n=>!n.vej&&!n.siger&&n.id!=='dyr'&&!n.egne&&dist(n,p)<LIVET.hoer&&dist(n,p)>2),par=[];for(const a of L)for(const b of L)if(a!==b&&dist(a,b)<5)par.push([a,b]);if(!par.length)return;
  const sagt=livT.sagt=livT.sagt||[],valg=[];for(const s of SNAKKE)if(!sagt.includes(s))for(const f of par)if(!forbi(s.l[0])&&(!s.a||s.a===f[0].id)&&(!s.b||s.b===f[1].id)&&(s.a||dist(f[0],f[1])<3.2&&kanSiges(f[0],s.l[0])&&kanSiges(f[1],s.l[1])))valg.push([s,f]);
  if(!valg.length){if(sagt.length>6)sagt.length=0;return}const[s,f]=pick(valg.some(v=>v[0].a)?valg.filter(v=>v[0].a):valg);sagt.push(s);livT.snakker={l:s.l,f,i:0,v:.1}}
HOOK.push((t,d)=>{if(!H||H.laan)return;
  if(t==='boss'&&d&&BOSSORD[d.k]){H.sidst={k:d.k,af:[],sagt:[]};return}if(t==='die'){H.faldt=1;return}
  if(!G.safe||G.area!=='camp')return;
  if(t==='build'){for(const F of FAST){const n=npcAt('landsby',F.x,F.y,'enc',F.sub);n.n=F.n;n.look=F.look;n.tint=F.tint;n.a=F.n==='Stig'?-1.57:-.6;n.enc=()=>tale(F.n,'landsby',pick(F.ord),1)}return}
  if(t==='enter'){livT={hils:1.4,snak:rnd(5,9),snakker:null,slag:.4,n:0,pop:.5,gnist:0,sagt:livT.sagt};for(const n of G.npcs){n.hjem={x:n.x,y:n.y};n.rund=!LIVET.bliver.includes(n.id)&&n.id!=='dyr';n.hvil=rnd(2,14);n.mv=0;n.va=null;if(n.id==='brok'){n.hammer=1;n.act='smith'}}return}
  if(t!=='tick'||!G.npcs.length||!G.npcs[0].hjem)return;const p=G.p;
  for(const n of G.npcs)if(n.hjem)livFolk(n,d);livSnak(d);
  // hilsner: én ad gangen, og hver person kun en gang imellem
  livT.hils-=d;if(livT.hils<0&&!livT.snakker&&!(typeof samNu!=='undefined'&&samNu)&&!tales.length){let b=LIVET.hils,m=null;for(const n of G.npcs){const l=dist(n,p);if(l<b&&l>1&&n.id!=='dyr'&&!n.egne&&!n.laant&&!n.siger&&!(G.t-(n.hilst??-999)<LIVET.igen)){b=l;m=n}}
    if(m){m.hilst=G.t;livT.hils=LIVET.mellem;if(m.id!=='brok')m.gest=['n_tale',2,0];sig(m,hilsen(m),.5)}}
  // bålet: gnister op i luften og små knald
  const B=LIVET.baal,l=dist(B,p);if((livT.gnist-=d)<0&&l<13){livT.gnist=rnd(.06,.3);G.fx.push({x:B.x+rnd(-.3,.3),y:B.y+rnd(-.3,.3),z:95,vx:rnd(-.5,.5),vy:rnd(-.5,.5),vz:rnd(90,190),l:rnd(.6,1.2),c:pick(['#ffb050','#ff7a2a','#ffe0a0']),s:rnd(1.5,2.6)})}
  if((livT.pop-=d)<0){livT.pop=rnd(.25,1.5);if(l<9&&SFX.knit)SFX.knit(Math.pow(1-l/9,1.3))}});
/* ordene over hovedet: tegnes sammen med navnene (overlay i ui.js) */
window.tegnOrd=(X,f,W,HT)=>{for(const n of G.p&&G.p.siger?[...G.npcs,G.p]:G.npcs){const s=n.siger;if(!s)continue;let[x,y]=GFX.project(n.x,n.y,2.3+(n.hojt||0));if(x<-60||y<-20||x>W+60||y>HT+40)continue;
  const a=clamp(Math.min(s.t*5,(s.d-s.t)*2.5),0,1),ord=tr(s.s).split(' '),vis=Math.ceil(s.t*4.2);X.font=`600 ${15*f}px Grenze,Georgia,serif`;const L=[[]];let w=0;for(const o of ord){const b=X.measureText(o+' ').width;if(w+b>200*f){L.push([]);w=0}L[L.length-1].push(o);w+=b}
  const h=17*f;x=clamp(x,115*f,W-115*f);y=Math.max(y,(L.length+1)*h+6*f);const b2=Math.max(...L.map(l=>X.measureText(l.join(' ')).width))/2,top=y-(L.length+1)*h;
  // ord må ikke stå under liv, opgave eller kort i hjørnerne
  if(top<100*f&&x-b2<215*f||top<88*f&&x+b2>W-125*f)continue;X.lineWidth=3.6*f;X.strokeStyle='#07080cdd';X.textAlign='center';X.globalAlpha=a;const y0=y-L.length*h;X.font=`600 ${13*f}px Grenze,Georgia,serif`;if(n.n){X.strokeText(n.n,x,y0);X.fillStyle='#ffd98a';X.fillText(n.n,x,y0)}
  X.font=`600 ${15*f}px Grenze,Georgia,serif`;let k=0;L.forEach((l,i)=>{const b=X.measureText(l.join(' ')).width;let q=x-b/2;X.textAlign='left';for(const o of l){const v=clamp(vis-k,0,1);k++;if(v){X.strokeText(o,q,y0+(i+1)*h);X.fillStyle='#f6eede';X.fillText(o,q,y0+(i+1)*h)}q+=X.measureText(o+' ').width}});X.textAlign='center';X.globalAlpha=1}};
