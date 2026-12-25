/* Askedyb: starten. En ny helt vågner i sin egen grav og kæmper sig op til Gravmarken på under et minut.
   Der er ingen, man skal tale med, og intet, der forklarer. Rummene gør det selv: gå hen til muren, slå den ned, slå én ihjel, slå en flok ihjel, tag det bedste fra kisten og gå op.
   Undervejs taler Stemmen. H.intro er 1, til helten er oppe, så man kan lægge spillet fra sig midt i det. */
AREAS.start={n:'Graven',theme:'kloster',kort:1,hidden:1,d:'',floors:[{n:'Graven',lv:1,rooms:3,mix:['skel','imp']}]};
STYKKER.start='krypt';JUNK.start=['urn','krukke','urn'];
const STARTT={vaegge:[[29.5,41.5]],liv:.7,skade:.3,   // de første fjender er lidt svagere end dem på Gravmarken
  ord:['Der er du. De lagde dig i jorden, men du trækker stadig vejret.','Ham dér lå også stille. Så spurgte jeg pænt.','Gå bare op. Vi ses dernede.'],
  oppe:'Klokken i Askeklostret har ringet hver nat i tusind år. For syv nætter siden holdt den op.\nNu går de døde, og de taler alle med den samme stemme.'};
PLAN.start=[{rum:[
  {n:'Din grav',x:24,y:42,k:[
   '#####...###',
   '#.t.....t..',
   '#..........',
   '#...c......',
   '#......TT..',
   '#..@.......',
   '#..........',
   ' .r....k.. ']},
  {n:'Knoglerummet',x:23,y:27,k:[
   '#####...#####',
   '#.t.......t..',
   '#TT.......TT.',
   '#............',
   '#............',
   '#TT.......TT.',
   '#............',
   '#o..........o',
   ' ........... ']},
  {n:'Trappen op',x:21,y:8,k:[
   '################',
   '#..t...u....t...',
   '#P............P.',
   '#...............',
   '#..............o',
   '#b...........b..',
   '#...............',
   '#...............',
   '#P............P.',
   '#o............oo',
   ' .............. ']}],
  bro:[[28,36,3,7],[28,18,3,10]]}];
const baseS=base;base=function(a,f){baseS(a,f);G.st=null};
const iStart=()=>G.area==='start';
function startStil(){const X=G.start,lv=1,sk=(k,x,y,o={})=>{const e=foe(k,x,y,o);e.hp=e.max*=STARTT.liv;e.dmg*=STARTT.skade;return e};
  G.foes=[];G.gates=[{x:29.5,y:9.6,til:'mark',ud:1,n:'Op i lyset',c:[.55,.75,1]}];G.lights.push({x:29.5,y:9.6,r:6,i:1.2,c:'cold'});
  // muren mellem graven og de andre. Bag den står der en
  for(const[x,y]of STARTT.vaegge){const celler=[-1,0,1].map(i=>[(x|0)+i,y|0]);for(const[i,j]of celler)G.g[j*N+i]=2;G.omg.vaelt.push({k:'mur',mur:true,x,y,a:Math.PI/2,celler,liv:OMGIV.mur.liv,f:0,t:0,r:0});G.pots=G.pots.filter(o=>dist(o,{x,y})>2)}
  heap(26.6,45,3,JUNK.start);
  G.st={trin:0,en:sk('skel',29.5,31.5),flok:[['skel',27,15],['skel',32,14.5],['imp',28.4,13],['imp',30.8,12.6],['imp',29.6,14]].map(q=>sk(...q))};
  G.chests=[{x:32.5,y:11.5,open:0,r:0}];G.markers=[];startMaal()}
/* målet og pilen følger med: først muren, så trappen */
function startMaal(){const s=G.st;G.goal=['Graven',s.trin?'Find vejen op':'Kom ud'];const m=s.trin?G.gates[0]:{x:STARTT.vaegge[0][0],y:STARTT.vaegge[0][1]+1};G.markers=[{x:m.x,y:m.y}]}
const goalS=goal;goal=function(){if(iStart()&&G.st)return startMaal();return goalS()};
const gaaS=gaa;gaa=function(q){if(!iStart())return gaaS(q);if(G.st.flok.some(e=>e.hp>0)){if(!q.sagt||G.t-q.sagt>6){q.sagt=G.t;toast('','De døde holder på dig')}return}
  delete H.intro;ankom='camp';SFX.swing();go('mark',0);tale('','',STARTT.oppe,1)};
HOOK.push((t,d)=>{if(!H||!iStart())return;const s=G.st;
  if(t==='build'){startStil();return}
  if(t==='enter'){shake=12;SFX.crack();burst(G.p,20,['#8d8478','#5a544c'],2.6,30);GFX.stoev(G.p.x,G.p.y,1);later(.9,()=>tale('Stemmen','stemme',STARTT.ord[0]),1);return}
  if(!s)return;
  if(t==='vælter'&&!s.trin){s.trin=1;startMaal();return}
  if(t==='kill'&&d===s.en){later(.5,()=>tale('Stemmen','stemme',STARTT.ord[1],1),1);return}
  // den sidste i flokken giver altid det første niveau, så man har et valg at tage med op
  if(t==='kill'&&s.flok.includes(d)&&!s.flok.some(e=>e.hp>0)){if(H.lvl<2){H.xp=Math.max(H.xp,NEED(1)-1);gain(2)}later(1,()=>tale('Stemmen','stemme',STARTT.ord[2],1),1);return}
  if(t==='chest'){const it=makeItem(3,{q:2,k:'w'});drop(d,{item:it})}});
const beginS=window.onBegin;window.onBegin=fresh=>{if(!fresh&&!H.intro)return beginS(false);H.intro=1;go('start',0);return true};
