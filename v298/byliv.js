/* DREADKNELL: dagene i lejren er ikke ens. Lejren selv står i lejrby.js og byen.js.
   Aften    når solen går ned, spiller Solveig ved bålet, og musikken skifter. Hun synger om det, helten sidst har gjort, én gang om aftenen (H.byS1 er den sidste, der er hørt).
   DAGE     det særlige, der kan ske, når man kommer hjem fra en rigtig tur: fest efter en ny sejr, markedsdag hver femte gang og et angreb på porten, man selv siger ja til. Ligger i H.dag og bliver til næste tur.
   Angreb   kun, når spilleren ringer med portklokken. Falder man, løber de andre til og jager resten væk. Man mister intet, og ingen i lejren kan dø.
   dagNy() kaldes fra byen.js, når en tur tæller. Intet her åbner et vindue af sig selv. Prøves i tools/t-byliv.js. */
const DAGE={hver:5,marked:3,angreb:0,
  fest:{sted:[20.4,24.2],bord:[19.4,23.4],buff:[1200,{ed:10,hpp:10}],n:8,skud:26},
  boder:{byt:[27.2,21.9,2.9],mad:[17.7,20,.2],pris:.8,smag:[900,{mf:15,gf:15}]},
  vagt:{fra:6,start:2.4,boelger:[[4,0],[6,2],[7,3]],taarn:[3.2,2.2,1.5],
    mix:[[1,['skel','imp','archer','skel']],[12,['skel','cult','vaern','archer']],[20,['jager','wraith','cult','brute']],[28,['jager','aander','wraith','golem']]]}};
const dagEr=k=>!!(H&&H.dag&&H.dag===k&&G.area==='camp');
const sejre=()=>Object.keys(H.boss||{}).length;
/* hvad der sker denne gang. En ny sejr går altid forrest */
function dagNy(){H.dag=null;H.dagB=H.dagU=H.dagS=0;if(H.festN===undefined)H.festN=sejre();if(sejre()>H.festN){H.festN=sejre();H.dag='fest';return}
  if(typeof rolig==='function'&&rolig()||!byHar(1))return;const n=(H.dagN=(H.dagN||0)+1)%DAGE.hver;if(n===DAGE.marked)H.dag='marked';else if(n===DAGE.angreb&&H.lvl>=DAGE.vagt.fra)H.dag='angreb'}
const DAGORD={fest:['Der er fest i lejren','Sæt dig til bords. Den er for dig'],marked:['Det er markedsdag','Fremmede boder ved bålet, og Ylva sælger billigere'],angreb:['Vagten har set fakler ude på vejen','Ring med portklokken, når du er klar til at tage imod dem']};
/* det sted, man skal hen, eller null */
const dagSted=()=>dagEr('fest')&&!H.dagB?luft(...DAGE.fest.sted):dagEr('angreb')&&!G.vagt?luft(27.2,17.6):null;
const markedPris=()=>H&&H.dag==='marked'?DAGE.boder.pris:1;

/* ---------- Folk, der kun er der nogle gange ---------- */
Object.assign(PPL,{solveig:{n:'Solveig',look:'witch',tint:[.5,.2,.24,.8]},trine:{n:'Trine',look:'witch',tint:[.2,.36,.3,.8]},holger:{n:'Holger',look:'cult',tint:[.5,.34,.14,.8]}});
Object.assign(FAG,{solveig:['node','#ffb0a0'],trine:['moent','#8fe0c0'],holger:['pot','#ffc070']});LIVET.bliver.push('solveig','trine','holger');
Object.assign(HILS,{solveig:['Sæt dig. Den næste er god.','Strengene er kolde. Giv mig et øjeblik.'],trine:['Tre for én. Bedre bliver det ikke.','Vis mig, hvad du ikke vil have.'],holger:['Smag først. Spørg bagefter.','Det er pølse. Jeg siger ikke af hvad.']});
/* viserne: den sidste store sejr først. {0} er den, der faldt */
const VISER=['Den gik ned, da alle gik hjem. {0} så op og slog blikket ned.','{0} var stor, og natten var lang. Nu er der kun denne sang.','Syv mand sagde: det kan ikke ske. {0} sagde det samme, og faldt ned.','Hæld op for den, der gik derud. {0} blev derude. Her er lys og brød.'];
const VISE0='Der gik en helt ud ad porten i dag. Vi synger resten, når turen er slut.';
/* lejrAften er det, man ser. Solveig synger også, når det er aften ude i landene, så den, der altid spiller om dagen, kan høre hende */
const lejrAften=()=>G.area==='camp'&&typeof fase==='function'&&(fase()==='skumring'||fase()==='nat'),aften=()=>lejrAften()||G.area==='camp'&&typeof landUr==='function'&&['skumring','nat'].includes(fase(landUr()));
/* hver stor fjende har to af viserne, så alle kan være indtalt med navnet i */
const viseOm=(k,n)=>VISER[(Object.keys(TROFAE).indexOf(k)+n%2*2)%VISER.length].replace('{0}',TROFAE[k][2]);
function visen(){const k=[...Object.keys(TROFAE)].filter(k=>(H.boss||{})[k]).pop(),n=(H.viseN||0);tale('Solveig','solveig',k?viseOm(k,n):VISE0,1);
  if(H.viseK!==H.byK){H.viseK=H.byK;H.viseN=n+1;addBuff('vise',600,{reg:1+H.lvl*.12,gf:10},'node');toast('Visen bliver i hovedet','10 % mere guld og mere liv, der kommer igen, i 10 minutter','#ffb0a0');SFX.lvl();persist()}}
function byttet(){const L=[1,2].map(q=>[q,H.bag.filter(i=>i.k!=='gem'&&i.q===q&&!erLaast(i)).sort((a,b)=>score(a)-score(b))]).filter(([,l])=>l.length>2);
  if(!L.length)return tale('Trine','trine','Kom med tre ting af samme slags sjældenhed. Så får du én, der er bedre.',1);
  dialog({who:'Trine',face:'trine',title:'Trine bytter',text:'Tre af dine for én af mine. Jeg tager dem, du har mindst brug for.',opts:[...L.map(([q,l])=>[`Byt: ${l.slice(0,3).map(i=>iname(i)).join(', ')}`,()=>{H.bag=H.bag.filter(i=>!l.slice(0,3).includes(i));giv(makeItem(H.lvl+1,{q:q+1}));SFX.rare(q+1);persist()}]),['Ikke i dag',null,1]]})}
function smagen(){if(H.dagB)return tale('Holger','holger','Du har fået. Lad være med at se på mig på den måde.',1);H.dagB=1;H.pots=potMax();addBuff('smag',...DAGE.boder.smag,'pot');SFX.pot();toast('Det smager af røg og peber','15 % mere guld og fund i 15 minutter, og bæltet er fyldt','#ffc070');persist()}
function festen(){if(H.dagB)return tale('Gerda','landsby','Der er mere, hvis du kan. Det kan ingen.',1);H.dagB=1;const g=gaveGuld(100,40);H.gold+=g;addBuff('fest',...DAGE.fest.buff,'sun');SFX.lvl();ring(luft(19.8,23.8).x,luft(19.8,23.8).y,3,[1,.75,.35],0xffc060,1,.8);
  toast('Mæt og glad',`10 % mere skade og liv i 20 minutter, og ${fmt(g)} guld fra dem alle sammen`,'#ffd75e');for(const n of G.npcs)if(n.id!=='dyr'&&!n.barn&&dist(n,G.p)<6&&R()<.6)n.gest=['h_raise',1.4,0];persist()}

/* ---------- Tingene, dagen stiller op ---------- */
function dagStil(){const P=(m,x,y,o={})=>G.props.push({m,x,y,r:0,...o}),B=(x0,y0,x1=x0,y1=y0)=>{G.spaer.push([x0,y0,x1,y1]);for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)if(G.g[y*N+x]===1)G.g[y*N+x]=2},lys=(x,y,r,i=1)=>G.lights.push({x,y,r,i,c:'warm'}),hvem=(id,x,y,a,sub,f)=>{const n=npcAt(id,x,y,'enc',sub);n.a=a;n.enc=f;return n};
  if(H.dag==='fest'){const[x,y]=DAGE.fest.bord;P('bord',x,y,{r:Math.PI/2});B(x|0,(y|0)-1,x|0,(y|0)+1);P('candles',x,y,{h:.62,s:.8});G.lamps.push({x,y,s:.35,h:1});P('krukke',x-.1,y-.8,{h:.62,s:.6});P('krukke',x+.1,y+.8,{h:.62,s:.5});P('toende',18.9,21.9,{s:.8});lys(x,y,6,1.2);P('lyssnor',19,24.8,{r:1.2});plet('fest',...DAGE.fest.sted,'Festbordet','Sæt dig til bords',festen,1.5)}
  if(H.dag==='marked'){const b=DAGE.boder;P('bod_b',28.4,20.2,{r:-Math.PI/2});B(28,19,28,21);lys(27.4,20.2,5.5,1.2);P('bod',16,21.2,{r:Math.PI/2});B(15,20,16,22);lys(17.4,21.2,5.5,1.2);P('fane',28.4,22.6);P('kasse',27.6,18.5,{s:.8,r:.4});P('saek',15.6,23.4);P('lyssnor',22,18.9,{r:.05});
    hvem('trine',...b.byt,'Bytter tre for én',byttet);hvem('holger',...b.mad,'Smag, det er gratis',smagen)}
  if(H.dag==='angreb'&&G.pletter){const k=G.pletter.find(p=>p.id==='plet_klokken');if(k)k.sub='Slå alarm'}
  if(aften()&&byHar(1)){hvem('solveig',24.2,24.3,-2,'Synger ved bålet',visen);P('harpe',23.7,23.7,{r:-.9})}
}
/* alle samles om bålet til festen. Kun dem, der ellers går rundt */
function samles(){const L=G.npcs.filter(n=>n.rund&&!n.mark&&n.id!=='dyr'&&!n.barn&&n.id!=='nyt').slice(0,DAGE.fest.n);const B=LIVET.baal;let i=0;for(const n of L)for(;i<16;){const a=i++*TAU/16+.2,q={x:B.x+Math.cos(a)*4.2,y:B.y+Math.sin(a)*4.2};if(!open(q.x,q.y)||G.npcs.some(m=>m!==n&&dist(m,q)<1.1)||dist(q,G.p)<1.2)continue;n.x=q.x;n.y=q.y;n.hjem=q;n.vej=null;n.va=n.a=Math.atan2(B.y-q.y,B.x-q.x);n.hvil=60+i*3;break}}
function skud(n){const B=luft(22,17),x=B.x+rnd(-8,8),y=B.y+rnd(-6,4),c=pick([['#ffd75e','#ffb050'],['#ff7a6a','#ffd0b0'],['#8fd0ff','#e0f0ff'],['#b58aff','#f0d0ff'],['#7dffb0','#e0ffe8']]);burst({x,y},26,c,5.2,190);if(n<4)SFX.torden&&SFX.torden(.25)}

/* ---------- Angrebet på porten ---------- */
const VAGTORD=['De er ved porten!','Ind i teltene! Nu!','Hold dem ude ved porten!','Jeg vidste det. Jeg sagde det.'];
function vagtStart(){if(G.vagt||!dagEr('angreb'))return;const p=G.p;H.dag=null;G.vagt={n:-1,t:DAGE.vagt.start,skudT:3,lv:G.lv,porte:G.gates,dag:1};G.gates=[];G.lv=Math.max(1,H.lvl);G.safe=false;G.use=null;SFX.klokke&&SFX.klokke();SFX.roar&&SFX.roar();ring(luft(27.2,17.2).x,luft(27.2,17.2).y,4,[1,.4,.2],0xff6030,1,1);
  const V0=new Set;let i=0;for(const n of G.npcs){n.act0=n.act;n.act=null;n.vej=null;n.mv=0;if(n.id!=='dyr'&&!n.barn&&i<3&&dist(n,p)<9){const s=VAGTORD.find(s=>!V0.has(s)&&kanSiges(n,s));if(!s)continue;V0.add(s);i++;sig(n,s,1)}}
  if(window.svFrem||typeof svFrem==='function')svFrem();toast('Lejren bliver angrebet','Hold porten','#ff8a6a');calc()}
function vagtBoelge(V){const[n,el]=DAGE.vagt.boelger[V.n],M=DAGE.vagt.mix.filter(m=>H.lvl>=m[0]).pop()[1];for(let i=0;i<n;i++){const e=foe(M[(i+V.n)%M.length],luft(22.4,15).x+(i%2)*1.1,15-Math.floor(i/2)*1.05,{awake:true,...(i===0&&el?{el}:{})});e.lv=G.lv;e.vagt=1;e.seenT=G.t}SFX.roar&&SFX.roar();if(V.n)toast(V.n===2?'Den sidste flok':'Der kommer flere',V.n===2?'Deres fører er med':'','#ff8a6a')}
/* tårnet skyder med, hvis det er bygget */
function vagtTaarn(V,d){const l=bygT('taarn');if(!l||(V.skudT-=d)>0)return;V.skudT=DAGE.vagt.taarn[l-1];const e=G.foes.filter(e=>e.hp>0&&e.vagt).sort((a,b)=>a.hp-b.hp)[0];if(!e)return;const v=e.max*(e.el?.08:.3);e.hp-=v;e.hurt=.15;G.fx.push({bolt:1,...luft(40.5,30.1),x2:e.x,y2:e.y,l:.22,sd:R()*9,c3:[1,.8,.4],lc:0xffc060});burst(e,8,['#ffd98a'],2,50);if(DB.opt.numbers)say(e,fmt(v),'#ffd98a',17,2);if(e.hp<=0)slay(e)}
function vagtSlut(vandt){const V=G.vagt;if(!V)return;G.vagt=null;G.foes=G.foes.filter(e=>!e.vagt||e.gone);G.shots=[];G.zones=[];G.safe=true;G.gates=V.porte;G.lv=V.lv;for(const n of G.npcs){n.act=n.act0||n.act;delete n.act0;n.hvil=2}G.svend=null;G.allies=G.allies.filter(a=>a.id!=='svend');G.p.hp=S.hp;G.pots=G.pots||[];H.byK=H.kills;calc();
  if(vandt){H.vagtN=(H.vagtN||0)+1;SFX.lvl();SFX.klokke&&SFX.klokke();for(let i=0;i<3;i++)later(i*.5+.2,()=>skud(i),1);drop(luft(22.6,18),{item:makeItem(H.lvl+2,{q:H.vagtN%3?3:4})});drop(luft(21.6,18.8),{item:H.lvl>=8?makeRune():makeGem(H.lvl+1)});drop(luft(23.8,18.8),{gold:150+H.lvl*60});stoevHer(8+H.lvl);toast('Porten holdt','Lejren har lagt en tak til dig ved porten','#ffd75e');byHaendt('vagt');
    let i=0;for(const n of G.npcs)if(n.id!=='dyr'&&!n.mark&&i<8&&dist(n,G.p)<10){n.a=Math.atan2(G.p.y-n.y,G.p.x-n.x);n.gest=['h_raise',1.5,0];i++}}
  else{toast('De andre løb til','Resten blev jaget væk. Du er på benene igen','#ffd0a0')}persist()}
/* kaldes fra died() i ui.js: i lejren er man aldrig alene */
function faldVagt(){if(!G.vagt)return false;const p=G.p;p.dead=0;p.mp=S.mp;Object.assign(p,luft(21.6,24.6));G.mode='play';vagtSlut(false);return true}
const klokkeL=portKlokke;portKlokke=function(){if(dagEr('angreb')&&!G.vagt)return vagtStart();if(!G.vagt)klokkeL()};
HAENDT.vagt=['Du stod der bare. Midt i porten.','Jeg gemte mig bag gryden. Fortæl det ikke til nogen.','Hvis de kommer igen, så ring. Så gemmer jeg mig igen.'];

{const f0=window.tegnOrd;window.tegnOrd=(X,f,W,HT)=>{const m=G.mode==='play'&&H&&!H.laan&&dagSted();if(m){const[x,y]=GFX.project(m.x,m.y,m.y<18?3.2:1.7);if(x>0&&y>0&&x<W&&y<HT)bannerF(X,x,y+Math.sin(G.t*2.4)*2*f,34*f,NYTM)}if(f0)f0(X,f,W,HT)}}
const byMusik=()=>H.dag==='fest'?'fest':lejrAften()&&byHar(1)?({mild:'fest',haard:'camp'})[G.stemning]||'aften':'camp';
HOOK.push((t,d)=>{if(!H||H.laan)return;
  if(t==='build'){G.vagt=null;if(G.area==='camp'){if(H.dag==='fest'&&!H.dagU){H.dagU=1;H.ur=DOGN.faser.skumring.fra+.01}dagStil()}return}
  if(G.area!=='camp')return;
  if(t==='enter'){G.skudN=0;G.skudT=2;G.byMus='';if(H.dag&&!H.dagS){H.dagS=1;const[a,b]=DAGORD[H.dag];later(H.dag==='fest'?.6:4.6,()=>toast(a,b,'#ffd75e'),1)}
    if(H.dag==='angreb'&&window.M3&&M3.omraade)later(1,()=>M3.ogsaa(DAGE.vagt.mix.filter(m=>H.lvl>=m[0]).pop()[1]),1);return}
  if(t!=='tick'||G.mode!=='play')return;
  const V=G.vagt;if(V){for(const n of G.npcs){n.mv=0;if(n.siger&&(n.siger.t+=d)>n.siger.d)n.siger=null}if(G.p.dead)return;vagtTaarn(V,d);if((V.t-=d)>0)return;const n=G.foes.filter(e=>e.vagt&&e.hp>0).length;if(V.n>=0&&n>(V.n<2?1:0)&&V.t>-45)return;if(V.n<2){V.n++;V.t=1.2;vagtBoelge(V)}else if(!n)vagtSlut(true);return}
  const m=byMusik();if(m!==G.byMus&&G.t>.5){G.byMus=m;if(MUSIK.omr!==(STYKKER[m]||m))music(m)}
  if(!!G.npcs.some(n=>n.id==='solveig')!==(aften()&&byHar(1))){if(aften())dagStilAften();else{G.npcs=G.npcs.filter(n=>n.id!=='solveig');G.props=G.props.filter(p=>p.m!=='harpe');G.fresh=2}}
  if(H.dag==='fest'){if(!G.samlet&&G.t>.2){G.samlet=1;samles()}if(G.skudN<DAGE.fest.skud&&(G.skudT-=d)<0){G.skudT=rnd(.5,1.9);skud(G.skudN++)}}});
function dagStilAften(){const s=luft(24.2,24.3),h=luft(23.7,23.7),n=npcAt('solveig',s.x,s.y,'enc','Synger ved bålet');n.a=-2;n.enc=visen;G.props.push({m:'harpe',...h,r:-.9});G.fresh=2}
