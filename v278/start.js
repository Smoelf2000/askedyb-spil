/* Askedyb: starten. En ny helt vågner i sandet efter en storm og kæmper sig ud af sandet på under et minut. Derfra går vejen til lejren (rolig.js).
   Der er ingen, man skal tale med, og intet, der forklarer. Stedet gør det selv: gå hen til muren, slå den ned, slå én ihjel, slå en flok ihjel, tag det bedste fra kisten og gå gennem buen.
   Undervejs taler Stemmen. H.intro er 1 før stormen, 2 i sandet og 3 på vejen til lejren, så man kan lægge spillet fra sig midt i det.
   Banen er under åben himmel: THEMES.sand får klitter i stedet for afgrunden (klitter() i gfx.js) og er altid sidst på eftermiddagen. */
THEMES.sand={sand:1,nowater:1,fog:[.2,.125,.075],warm:[1,.6,.3],amb:[.4,.3,.235],floor:[1.1,.98,.8],wall:[2.6,1.9,1.25],fall:[1,.8,.5],mote:[[1,.75,.4],[.8,.55,.3]]};
AREAS.start={n:'Det tavse sand',theme:'sand',kort:1,hidden:1,d:'',floors:[{n:'Det tavse sand',lv:1,rooms:3,mix:['skel','imp']},{n:'Stormens hjerte',lv:12,rooms:1,mix:['skel','imp']}]};
STYKKER.start='mark';KLANG.start={r:.2,l:{vind:.75},e:[['krage',16]]};JUNK.start=['krukke','kasse','krukke'];
const STARTT={vaegge:[[29.5,41.5]],liv:.7,skade:.3,   // de første fjender er lidt svagere end dem på Gravmarken
  sol:{amb:[1,1,1],fog:[1,1,1],warm:1,maane:[1.25,.84,.55,.42],taage:.2,vaad:0,sne:0,lyn:0,ned:5,styrke:.6},
  ord:['Stadig i live. Kræfterne beholder jeg, men vejret må du gerne trække lidt endnu.','Kan du mærke jorden? Han bærer klokken for mig nu.','Et lille stykke af dine kræfter slap ud. Det sker ikke igen.'],
  oppe:'Klokken i Askeklostret har ringet hver nat i tusind år. For syv nætter siden holdt den op.\nNu går de døde, og de taler alle med den samme stemme.'};
PLAN.start=[{rum:[
  {n:'Hvor du vågnede',x:22,y:42,k:[
   '  %%%%...%%%%',
   '  ..........o',
   ' ............',
   '.............',
   '....@........',
   '.........k...',
   ' ...........',
   '   .......']},
  {n:'De faldnes lejr',x:22,y:27,k:[
   '   ...........',
   ' .......... ..',
   '..............',
   '.k............',
   '..............',
   '..............',
   ' ............o',
   '  ...k......',
   '    .......']},
  {n:'Den gamle port',x:20,y:8,k:[
   '    P  %...%  P',
   '  ...............',
   ' .................',
   '..................',
   '.o................',
   '..................',
   '................o.',
   '.....k............',
   ' ................',
   '  ..............',
   '     .........']}],
  bro:[[28,36,3,7],[28,18,3,10]]},
// stormen lige før: én åben plads. Se magt.js
{rum:[{n:'Stormens hjerte',x:20,y:20,k:[
   '       .......',
   '    .............',
   '  .................',
   ' ...................',
   ' ...................',
   '.....................',
   '.....................',
   '..........@..........',
   '.....................',
   '.....................',
   ' ...................',
   ' ...................',
   '  .................',
   '    .............',
   '       .......']}],bro:[]}];
const baseS=base;base=function(a,f){baseS(a,f);G.st=null};
const iStart=()=>G.area==='start'&&!G.f;
/* sandet over det hele, lidt af den gamle vej, der stikker frem, og sten og rester i kanten af klitterne */
function klitSten(X=[12,46],Y=[3,54]){const g=G.g,P=(m,x,y,o={})=>G.props.push({m,x,y,r:R()*6,...o});for(let i=0;i<240;i++){const x=rnd(...X),y=rnd(...Y),k=(y|0)*N+(x|0);if(g[k])continue;let n=0;for(let b=-2;b<3;b++)for(let a=-2;a<3;a++)if(g[k+b*N+a])n++;if(n>7||x+y>76&&n&&X[0]===12)continue;P(pick(n?['sten2','sten2','rubble','bones']:['sten','sten2','sten2']),x,y,{s:rnd(.7,n?1.2:1.7),klit:1})}}
function pynt(){const g=G.g,E=G.earth=new Float32Array(N*N).fill(1),P=(m,x,y,o={})=>G.props.push({m,x,y,r:R()*6,...o});
  for(let y=9;y<46;y++)for(let x=27;x<32;x++)if(R()<.42)E[y*N+x]=.05+R()*.3;
  P('arch',29.5,8.6,{r:0,s:1.5});for(const[m,x,y,s,r]of[['stub',21,44.5,1,0],['statue',37.5,38,1.2,-.7],['pillar',20,36,1,0],['pillar',38.5,30,.9,.1],['stub',19.5,24,1.1,0],['statue',17,16,1.4,.5],['stub',40,20,1.1,0],['pillar',40.500,13,1,0]])P(m,x,y,{s,r,klit:1});
  klitSten();
  for(const[x,y]of[[21.500,40.500],[36,45.500],[20.500,25.500],[38,24],[17.500,10]])P(R()<.5?'trae':'trae2',x,y,{s:rnd(.7,.95),klit:1})}
const lysS=window.lysNu;window.lysNu=dt=>G&&iStart()?STARTT.sol:lysS?lysS(dt):null;
function startStil(){const X=G.start,lv=1,sk=(k,x,y,o={})=>{const e=foe(k,x,y,o);e.hp=e.max*=STARTT.liv;e.dmg*=STARTT.skade;return e};
  G.foes=[];G.gates=[{x:29.5,y:9.6,til:'mark',ud:1,n:'Vejen op',c:[.55,.75,1]}];G.lights.push({x:29.5,y:9.6,r:6,i:1.2,c:'cold'});
  pynt();
  // muren mellem helten og de andre. Bag den står der en
  for(const[x,y]of STARTT.vaegge){const celler=[-1,0,1].map(i=>[(x|0)+i,y|0]);for(const[i,j]of celler)G.g[j*N+i]=2;G.omg.vaelt.push({k:'mur',mur:true,x,y,a:Math.PI/2,celler,liv:OMGIV.mur.liv,f:0,t:0,r:0});G.pots=G.pots.filter(o=>dist(o,{x,y})>2)}
  G.pots=G.pots.filter(o=>dist(o,G.start)>2.4);   // der skal være plads til at ligge ned (vaagn.js)
  heap(27.3,45,3,JUNK.start);
  G.st={trin:0,en:sk('skel',29.5,31.5),flok:[['skel',27,15],['skel',32,14.5],['imp',28.4,13],['imp',30.8,12.6],['imp',29.6,14]].map(q=>sk(...q))};
  G.chests=[{x:32.5,y:11.5,open:0,r:0}];G.markers=[];startMaal()}
/* målet og pilen følger med: først muren, så trappen */
function startMaal(){const s=G.st;G.goal=['Det tavse sand',s.trin?'Find den gamle port':'Kom gennem muren'];const m=s.trin?G.gates[0]:{x:STARTT.vaegge[0][0],y:STARTT.vaegge[0][1]+1};G.markers=[{x:m.x,y:m.y}]}
const goalS=goal;goal=function(){if(iStart()&&G.st)return startMaal();return goalS()};
const gaaS=gaa;gaa=function(q){if(!iStart())return gaaS(q);if(G.st.flok.some(e=>e.hp>0)){if(!q.sagt||G.t-q.sagt>6){q.sagt=G.t;toast('','De døde holder på dig')}return}
  H.intro=3;H.rolig=1;SFX.swing();go('start',2)}   // videre ad den stille vej (rolig.js);
HOOK.push((t,d)=>{if(!H||!iStart())return;const s=G.st;
  if(t==='build'){startStil();return}
  if(t==='enter'){const v=window.VAAGN&&VAAGN.start();later(.5,()=>taleHer('Stemmen','stemme',STARTT.ord[0]),1);if(v)return;shake=12;SFX.crack();burst(G.p,20,['#8d8478','#5a544c'],2.6,30);GFX.stoev(G.p.x,G.p.y,1);return}
  if(!s)return;
  if(t==='vælter'&&!s.trin){s.trin=1;startMaal();return}
  if(t==='kill'&&d===s.en){later(.7,()=>kaempeGaar(),1);return}
  // den første ligger ned igen, og så går kæmpen forbi bag klitterne (magt.js)
  // den sidste i flokken giver altid det første niveau, så man har et valg at tage med op
  if(t==='kill'&&s.flok.includes(d)&&!s.flok.some(e=>e.hp>0)){if(H.lvl<2){H.xp=Math.max(H.xp,NEED(1)-1);gain(2)}later(1,()=>taleHer('Stemmen','stemme',STARTT.ord[2],1),1);return}
  if(t==='chest'){const it=nytVaaben(3);drop(d,{item:it})}});
const beginS=window.onBegin;window.onBegin=fresh=>{if(!fresh&&!H.intro)return beginS(false);H.intro=H.intro||1;if(H.intro===1)storm();else go('start',H.intro===3?2:0);return true};
