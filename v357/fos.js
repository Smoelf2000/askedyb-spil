/* DREADKNELL: hemmelige døre bag vandfald. Ét vandfald i hvert af de ti lande, altid samme sted. Går man helt ind i vandet, deler det sig, en dør af sten synker i jorden, og bag den ligger en grotte.
   REGEL: hemmeligheder står aldrig på hjemmesiden, i nyheder, wiki eller hjælp. Intet i spillet siger på forhånd, at der er noget bag vandet: ikke quests, procenten (fremgang.js) eller kortet. Et fundet vandfald står på kortet, og antallet står under Hemmeligheder.
   1. STEDET (fosPlads): regnes ud af landet selv, så det er ens hver gang. Klippen rykker ikke på noget andet fast: glemte lys, steder, folk og dødsporten bliver, hvor de er. Filen skal ligge før nedgange.js, så de faste nedgange er lagt, når stedet bliver valgt.
   2. DØREN (fosTik): FOSR.aabn sekunder om at gå op. Først den rolige begyndelse (rolig) skal være slut. Når den er fundet, står den åben.
   3. GROTTEN (fosByg) låner det område, de skjulte huler bruger (AREAS.hule), så musik, lyd og vejen op virker af sig selv. fosNu er det land, man kom fra. Der er ingen fjender. Første gang er der en kiste (LOOT.fosskat), en indskrift (FOSORD, i den rækkefølge man finder dem) og en slurk af kilden, der giver liv for altid. Kilden fylder liv og mana, hver gang man kommer.
   4. FIGUREN (NEDFORMER.fos_LAND) følger landet (FOSSTIL). Vandet er sin egen flade med åbning i midten. Gemt i H.hemm.fos[land]={n:nummer, k:kisten er tømt, d:der er drukket}. Prøves i tools/t-fos.js, og hop.js har en testside. */
const FOSR={naer:1.05,ind:.8,vent:.3,aabn:1.4,se:.6,luft:8,vej:[6,24],drik:{r:1.5,t:.7},buff:120,giver:{hpp:1}};
const FOSB={ed:15,ms:10};
Object.assign(LOOT,{fosskat:[{q:[.25,4,3],item:{},lv:1},{gem:1},{rune:1},{n:4,gold:[10,20,1.2]}]});
const FOSORD=['Ridset i væggen: "Vandet taler højere end os. Her kan ingen høre, at vi er her."','Ridset i væggen: "Vi var ni, da jeg huggede den første dør. Vi lukkede den efter os og sov hele natten."','Ridset i væggen: "Den finder dem, der er alene. Derfor hugger jeg aldrig et rum til kun én."',
  'Ridset i væggen: "Min datter spørger, hvorfor vi altid bor bag vand. Jeg siger, at vi er fisk."','Ridset i væggen: "Drik af kilden. Den var her før dørene, og den er her, når vi er væk."','Ridset i væggen: "Vi er syv nu. Anders gik ud for at høre, om det var holdt op."',
  'Ridset i væggen: "Hun hugger selv døre nu. Hendes er pænere end mine."','Ridset i væggen: "I nat sagde vandet mit navn. Jeg svarede ikke."','Ridset i væggen: "Jeg bliver her. Hun tog hammeren med. To døre endnu, sagde hun."','Ridset i væggen: "Far. Det her er den sidste. Der er ingen tilbage at gemme, så den er til dig, der fandt den."'];
THEMES.fosrum={fog:[.012,.06,.075],warm:[1,.6,.28],amb:[.075,.11,.125],floor:[.82,.95,1],wall:[.74,.88,.92],fall:[.4,.85,.95],mote:[[.4,.85,1],[1,.75,.4]],vaad:.75};

/* ---------- Stedet ---------- */
const fosUW=(i,j)=>[(i-j)*Math.SQRT1_2,(i+j)*Math.SQRT1_2],FOSF={klippe:[],mund:[],foran:[],bag:[]};   // felterne set fra det felt, man går ind i. u er til siden, w er ud mod den, der kommer
for(let j=-7;j<=5;j++)for(let i=-7;i<=5;i++){const[u,w]=fosUW(i,j),b=Math.abs(u);if(b<2.3&&w<-.65&&w>-3.3){FOSF.klippe.push([i,j]);if(w>-2.2)FOSF.mund.push([i,j])}else if(b<2.2&&w>=-.65&&w<4)FOSF.foran.push([i,j]);else if(b<3&&w<=-3.3&&w>-6.5)FOSF.bag.push([i,j])}
const fosGemt=a=>(H&&H.hemm&&H.hemm.fos||{})[a],fosAntal=()=>Object.keys(H&&H.hemm&&H.hemm.fos||{}).length;
const fosNaa=()=>{const s=(G.way.y|0)*N+(G.way.x|0),f=new Uint8Array(N*N),L=[s,s+1,s+N,s+N+1].filter(k=>G.g[k]===1);for(const k of L)f[k]=1;for(let i=0;i<L.length;i++)for(const d of[1,-1,N,-N]){const k=L[i]+d;if(G.g[k]===1&&!f[k]){f[k]=1;L.push(k)}}return f};
function fosPlads(a){const V=G.vejAf,g=G.g,ok=(x,y)=>G.naas[y*N+x]===1&&!(G.vand&&G.vand[y*N+x]),r=rng(seedOf('vandfald'+a)),L=[],
    F=[...G.gates,G.way,...G.plads,...(GAVELYS[a]&&V?lysSteder(a):[]),...(PORTE[a]?[portPlads(a)]:[]),...(window.lfSteder||typeof lfSteder==="function"?Object.values(lfSteder(a)).flat():[]),...(VIDDER[a]||{steder:[]}).steder.map(s=>({x:s.x+.5,y:s.y+.5}))].filter(Boolean);
  for(let y=8;y<N-7;y++)for(let x=8;x<N-7;x++){const v=V?V[y*N+x]:9,t=r();if(v<FOSR.vej[0]||v>FOSR.vej[1]||!ok(x,y)||F.some(q=>Math.hypot(q.x-x-.5,q.y-y-.5)<FOSR.luft))continue;
    if(!FOSF.foran.every(([i,j])=>ok(x+i,y+j))||!FOSF.mund.every(([i,j])=>{const k=(y+j)*N+x+i;return(g[k]===1||g[k]===2)&&!(G.vand&&G.vand[k])})||FOSF.klippe.some(([i,j])=>g[(y+j)*N+x+i]===3||G.vand&&G.vand[(y+j)*N+x+i]))continue;
    L.push([FOSF.bag.filter(([i,j])=>!ok(x+i,y+j)).length/FOSF.bag.length+t*.35,x,y])}
  return L.sort((p,q)=>q[0]-p[0])}
function fosLaeg(a){G.fos=null;if(!FOSSTIL[a]||!G.naas||!G.way)return null;const foer=fosNaa();
  for(const[,x,y]of fosPlads(a).slice(0,40)){const gl=FOSF.klippe.map(([i,j])=>{const k=(y+j)*N+x+i,v=G.g[k];if(v===1)G.g[k]=2;return[k,v]}),nu=fosNaa(),egne=new Set(gl.map(q=>q[0]));let tabt=0;for(let k=0;k<N*N;k++)if(foer[k]&&!nu[k]&&!egne.has(k))tabt++;
    if(tabt){for(const[k,v]of gl)G.g[k]=v;continue}
    for(const[k]of gl)G.naas[k]=0;const q=G.fos={x:x+.5,y:y+.5,a,t:fosGemt(a)?1:0},inde=o=>{const u=(o.x-q.x-o.y+q.y)*Math.SQRT1_2,w=(o.x-q.x+o.y-q.y)*Math.SQRT1_2;return Math.abs(u)<2.5&&w<.2&&w>-3.6||Math.abs(u)<1.3&&w<1.4&&w>0};
    G.props=G.props.filter(o=>!inde(o));G.lamps=G.lamps.filter(o=>!inde(o));G.pots=G.pots.filter(o=>!inde(o)&&dist(o,q)>1.6);if(window.nedUdsyn||typeof nedUdsyn==='function')nedUdsyn(q);G.lights.push({x:q.x,y:q.y,r:5,i:.8,c:'cold'});return q}
  return null}
/* mens landet fyldes, holder en port, der ikke findes bagefter, fjender og kister væk fra vandet */
const livFos=liv;liv=function(a,Z,s){const q=fosLaeg(a),v=q&&{x:q.x,y:q.y,til:'fos'};if(v)G.gates.push(v);livFos(a,Z,s);if(v){G.gates=G.gates.filter(o=>o!==v);G.hs.push({x:q.x,y:q.y})}};

/* ---------- Døren ---------- */
let fosNu=null;
const gaaFos=gaa;gaa=function(q){if(q.til==='hule')fosNu=q.fos?q.fos:null;return gaaFos(q)};
function fosTik(d){const q=G.fos,p=G.p,e=dist(q,p);if(!q.klar&&e>1.2&&!(portRet&&portRet.til==='hule'))q.klar=1;if(p.dead||H.laan||rolig())return;
  if(q.t<1){if(!q.paa){if(e<FOSR.naer&&!(p.ulT>0)){if((q.v=(q.v||0)+d)>FOSR.vent){q.paa=1;SFX.boom();SFX.plask(q.x,q.y);shake=Math.max(shake,7)}}else q.v=0}
    else{if((q.lyd=(q.lyd||0)-d)<0){q.lyd=.35;SFX.crack();shake=Math.max(shake,3)}if((q.t+=d/FOSR.aabn)>=1){q.t=1;fosFundet(q)}}return}
  // den åbne dør skal nå at blive set
  if(q.set>0){q.set-=d;return}if(q.klar&&e<FOSR.ind&&!(p.ulT>0))fosInd(q)}
function fosFundet(q){const h=hem(),F=h.fos=h.fos||{};q.klar=1;q.set=FOSR.se;if(!F[q.a]){F[q.a]={n:Object.keys(F).length};h.rum++;tael('rum');ev('hemmelig','fos')}ring(q.x,q.y,2.6,[.4,.85,1],0x7ad0ff,1,.7);SFX.rare(4);toast('Du fandt en hemmelig dør','Den stod bag vandet hele tiden','#8fe8ff');persist()}
const fosInd=q=>gaa({til:'hule',fos:q.a,x:q.x,y:q.y,n:'Rummet bag vandet',lv:niveau(q,LANDPORT())});

/* ---------- Grotten ---------- */
const byggFos=build;build=function(a,f){return a==='hule'&&fosNu?fosByg(fosNu):byggFos(a,f)};
function fosByg(land){AREAS.hule.theme='fosrum';base('hule',0);const g=G.g=new Uint8Array(N*N),room=G.room=new Uint8Array(N*N),T=G.hgt=new Float32Array(N*N),r=rng(seedOf('grotte'+land)),c={x:29.5,y:27.5};
  const fri=(x,y,n)=>{g[y*N+x]=1;room[y*N+x]=n};
  for(let y=20;y<36;y++)for(let x=20;x<38;x++){const u=(x+.5-c.x)/6.3,v=(y+.5-c.y)/5.4;if(u*u+v*v+(Math.sin(x*1.7+y)+Math.sin(y*2.3-x*.7))*.06<1)fri(x,y,2)}
  for(let y=30;y<37;y++)for(let x=31;x<33;x++)fri(x,y,2);for(let y=36;y<41;y++)for(let x=30;x<35;x++)if(!((x===30||x===34)&&(y===36||y===40)))fri(x,y,1);
  G.rooms=[{x:30,y:36,w:5,h:5,cx:32,cy:38},{x:23,y:22,w:13,h:11,cx:29,cy:27,last:true}];
  // klippen rejser sig bag grotten og til venstre, hvor den ikke dækker for kameraet
  const mur=[];for(let y=16;y<41;y++)for(let x=16;x<39;x++){if(g[y*N+x])continue;let n=9;for(let k=1;k<4;k++)if(at(x+k,y)===1||at(x,y+k)===1||at(x+k,y+k)===1){n=k;break}if(n<4)mur.push([x,y,n])}for(const[x,y,n]of mur){g[y*N+x]=3;T[y*N+x]=2.1+n*.55+r()*.9}
  const q=G.fosInde={x:26.5,y:25.5,a:land,t:0};for(const[i,j]of FOSF.klippe){const k=(q.y+j|0)*N+(q.x+i|0);if(g[k]===1)g[k]=2;else if(g[k]===3)T[k]=1.2}
  const P=(m,x,y,o={})=>{if(o.fast)g[(y|0)*N+(x|0)]=2;G.props.push({m,x,y,r:r()*6,...o})},lamp=(x,y,o={})=>{G.lamps.push({x,y,...o});G.lights.push({x,y,r:o.lr||6.5,i:o.li||1,c:o.cold?'cold':'warm'})};
  G.lights.push({x:q.x+.5,y:q.y+.5,r:8,i:1.3,c:'cold'});
  P('brazier',33.5,24.5,{fast:1,s:.9});lamp(33.5,24.5);P('brazier',25.5,30.5,{fast:1,s:.9});lamp(25.5,30.5);
  for(const[x,y]of[[30.4,37],[33.6,39.4],[33.9,30.2],[29,23.4],[24.2,28.3]]){P('candles',x,y);lamp(x,y,{s:.3,h:.36,lr:3.2,li:.75})}
  // stenhuggerens ting: bænken, ambolten og stenen, han ikke blev færdig med
  P('bench',32.5,22.9,{r:0,s:1});P('anvil',34.5,27.5,{fast:1,r:.6});P('sten2',34.2,29,{s:1.2});for(const[x,y]of[[31.2,23.3],[33.7,28.8],[27.3,31.4],[31.5,32.4],[24.6,29.5]])P('rubble',x,y,{s:.7+r()*.4});
  for(let i=0;i<9;i++){const x=24+r()*10,y=23+r()*8;if(open(x,y)&&Math.hypot(x-q.x,y-q.y)>1.6)P('svamp',x,y,{s:.6+r()*.7});}
  const F=fosGemt(land)||{};G.chests.push({x:30.5,y:26.5,open:F.k?1:0,r:Math.PI/4,fos:1});if(!F.k)heap(33.3,31.2,3,['urn','krukke','kasse']);
  G.start={x:32.5,y:37.5};G.pots=G.pots.filter(o=>open(o.x,o.y));player(32.5,37.5,-Math.PI/2);ev('build')}
const skatFos=skat;skat=function(){if(G.fosInde)return;return skatFos()};
// ingen tilfældige møder i grotten, og målet er ikke et skattekammer
const moedFos=encounter;encounter=function(t){if(G.fosInde)return;return moedFos(t)};
const vaesenFos=gemVaesen;gemVaesen=function(){if(!G.fosInde)return vaesenFos()};
const goalFos=goal;goal=function(){if(!G.fosInde)return goalFos();G.goal=['Rummet bag vandet',(fosGemt(G.fosInde.a)||{}).k?'Gå op igen, når du er klar':'Se dig omkring'];G.markers=[]};
function kildeTik(d){const q=G.fosInde,p=G.p,K=FOSR.drik;if(q.drukket||p.dead)return;if(dist(p,{x:q.x+.5,y:q.y+.5})>K.r){q.v=0;return}if((q.v=(q.v||0)+d)<K.t)return;
  q.drukket=1;p.hp=S.hp;p.mp=S.mp;addBuff('kilde',FOSR.buff,FOSB,'sun');SFX.pot();SFX.plask(p.x,p.y);ring(p.x,p.y,2,[.4,.85,1],0x7ad0ff,1,.7);const h=hem(),F=(h.fos||{})[q.a];
  if(F&&!F.d){F.d=1;calc();p.hp=S.hp;SFX.lvl();toast('Du drak af kilden','+1 % liv for altid','#8fe8ff')}else toast('Du drak af kilden','Liv og mana er fyldt','#8fe8ff');persist()}
const gaveFos=window.giftStats;window.giftStats=()=>{const o=gaveFos();for(const a in H&&H.hemm&&H.hemm.fos||{})if(H.hemm.fos[a].d)o.push(FOSR.giver);return o};

/* fosInde ryddes, før et nyt sted bygges, og fos, når stedet ikke er et land */
const baseFos=base;base=function(a,f){G.fosInde=null;G.fos=null;return baseFos(a,f)};
HOOK.push((t,d)=>{if(!H||!G)return;
  if(t==='build'){if(G.land&&G.fos&&fosNu&&senest[G.area]==='hule'&&fosNu===G.area){const p=G.p,q=G.fos;p.x=G.start.x=q.x+1.1;p.y=G.start.y=q.y+1.1;p.a=Math.PI/4;q.klar=0}if(G.land)fosNu=null;return}
  if(t==='enter'){const q=G.fosInde,F=q&&fosGemt(q.a);if(F&&!F.set){F.set=1;later(1.4,()=>{if(G.fosInde===q)tale('','',FOSORD[Math.min(F.n,FOSORD.length-1)])});persist()}return}
  if(t==='chest'&&d.fos&&G.fosInde){const h=hem(),F=(h.fos||{})[G.fosInde.a];if(F)F.k=1;spill(d,'fosskat',G.lv);if(!h.fosAlle&&Object.keys(FOSSTIL).every(a=>((h.fos||{})[a]||{}).k)){h.fosAlle=1;drop(d,{item:makeItem(H.lvl+1,{q:4})});later(3,()=>toast('Du har fundet alle ti døre','Nu er der ingen, der gemmer sig mere','#ff8a2a',6))}persist();return}
  if(t!=='tick'||G.mode!=='play'||!G.p)return;if(G.fos)fosTik(d);if(G.fosInde)kildeTik(d)});
const kortFos=window.stederPaaKort;window.stederPaaKort=()=>{const L=kortFos?kortFos():[],q=G.fos;if(q&&fosGemt(q.a))L.push({x:q.x,y:q.y,f:1});return L};
const faneFos=window.questTab;window.questTab=()=>{const h=faneFos(),n=fosAntal();return n?h.replace('<li><b>Gåder</b>',()=>`<li><b>Rum bag vandfald</b><span>${n} fundet</span></li><li><b>Gåder</b>`):h};
/* hvor højt vandet lyder (musik.js) */
window.fosLyd=()=>{const q=G&&(G.fos||G.fosInde),p=G&&G.p;return q&&p?Math.round(clamp(1.15-dist(q,p)/11,0,1)*8)/8*1.3:0};

/* ---------- Figuren ---------- */
/* s: stenen, m: det, der gror eller ligger på den, v: vandet dybt og lyst, og hvad der ellers er */
const FOSSTIL={mark:{s:[.085,.088,.094],m:[.06,.078,.045],v:[[.02,.09,.11],[.5,.72,.76]],gror:1},skov:{s:[.078,.08,.078],m:[.045,.075,.05],v:[[.012,.1,.085],[.4,.75,.66]],gror:1,svamp:1},slagge:{s:[.05,.045,.047],m:[.09,.05,.035],v:[[.03,.07,.08],[.6,.66,.66]],damp:1},
  kyst:{s:[.16,.145,.115],m:[.05,.09,.06],v:[[.02,.13,.15],[.6,.82,.84]],gror:1},vidde:{s:[.12,.14,.17],m:[.36,.42,.5],v:[[.05,.17,.26],[.7,.86,.98]],is:1},lund:{s:[.095,.085,.065],m:[.075,.14,.035],v:[[.03,.13,.11],[.6,.82,.72]],gror:1,blomst:1},
  mose:{s:[.07,.075,.058],m:[.06,.085,.03],v:[[.045,.075,.035],[.5,.6,.38]],gror:1},oerken:{s:[.2,.138,.082],m:[.12,.12,.06],v:[[.02,.15,.17],[.6,.85,.85]],gror:1},vindeby:{s:[.1,.088,.082],m:[.055,.07,.04],v:[[.025,.08,.1],[.52,.68,.74]],gror:1},tinder:{s:[.085,.09,.115],m:[.2,.27,.38],v:[[.04,.12,.24],[.6,.8,1]],is:1,krystal:1}};
if(typeof NEDFORMER!=='undefined'){
  for(const a in FOSSTIL)NEDFORMER['fos_'+a]=h=>{const L=FOSSTIL[a],{sten,r,ton,T}=h,S_=L.s,st=(t,x,y,z,o)=>sten(t,x,y,z,ton(S_,.18),o),mos=(t,x,y,z,o={})=>sten(t,x,y,z,ton(L.m,.2),{sy:.3,...o,m:[240,0,0,0]});
    // to sider af store sten om en åbning, og en flad sten, som vandet løber ud over
    for(const d of[-1,1]){st(.72,d*1.5,.42,-1.0,{sy:1.05,sx:.85});st(.66,d*1.42,1.42,-1.2,{sy:1.05,sx:.8});st(.62,d*1.36,2.35,-1.35,{sy:.95,sx:.85});st(.55,d*1.32,3.1,-1.6,{sy:.85});st(.85,d*2.05,.5,-1.7,{sy:1.1});st(.8,d*1.95,1.6,-2.1,{sy:1.1});st(.62,d*1.8,2.7,-2.3,{sy:1});
      st(.34,d*1.55,.12,-.15,{sy:.7});st(.26,d*1.9,.08,.2,{sy:.7});st(.2,d*1.35,.05,.5,{sy:.6});st(.45,d*2.4,.2,-.8,{sy:.8});st(.3,d*1.12,2.9,-1.15,{sy:.8});mos(.5,d*1.5,3.55,-1.7);mos(.48,d*2.05,2.42,-1.65);mos(.42,d*1.62,1.18,-.75);mos(.4,d*2.3,.62,-.9)}
    st(.9,0,2.5,-1.95,{sx:1.35,sy:.42,sz:.66,y:.05});st(.8,0,2.2,-2.0,{sx:1.5,sy:.55,sz:.6,y:.1});for(const[x,y,z,t]of[[-.8,3.6,-2.7,.75],[.85,3.75,-2.8,.8],[0,3.0,-2.9,.9],[-1.6,3.0,-3.0,.8],[1.6,3.1,-3.0,.8],[0,1.4,-2.9,1.1],[-1.5,1.3,-2.9,1],[1.5,1.3,-2.9,1]])st(t,x,y,z,{sy:.9});mos(.6,-.85,4.15,-2.65);mos(.6,.9,4.35,-2.75);
    h.k(2.1,2.5,.06,0,1.2,-1.95,[.008,.012,.014],{m:h.MOERK});
    if(L.gror){for(let i=0;i<16;i++){const d=i%2?1:-1,x=d*r(.95,1.7),y=r(2.3,3.4),l=r(.4,1.1),z=-.72-(3.4-y)*.05;h.gren([[x,y,z-.25],[x+d*.05,y-l*.4,z],[x,y-l,z+.03]],.022,.008,ton(L.m,.3));if(L.blomst)h.o(.05,x,y-l,z+.05,1,1,1,[.95,.72,.8],[150,0,60,0],6)}
      for(let i=0;i<22;i++){const d=i%2?1:-1,x=d*r(1.25,2.5),z=r(-.7,.5);h.f(new T.ConeGeometry(.03,r(.2,.5),4).rotateZ(r(-.25,.25)).translate(x,.15,z),ton(L.m,.35),[235,0,0,0])}}
    if(L.svamp)for(let i=0;i<10;i++){const d=i%2?1:-1,x=d*r(1.2,2),z=r(-.4,.35),y=r(.12,.26),t=r(.07,.13);h.s([x,0,z],[x,y,z],.022,.018,[.46,.5,.42]);h.o(t,x,y,z,1,.55,1,[.3,.85,.7],[140,0,90,0],7)}
    if(L.is)for(let i=0;i<26;i++){const x=r(-1.75,1.75),l=r(.25,Math.abs(x)>.9?1.3:.55),z=-.62-r(0,.18);h.f(new T.ConeGeometry(r(.035,.085),l,6).rotateX(Math.PI).translate(x,3.12-Math.abs(x)*.12-l/2,z),[.5,.7,.9],h.IS)}
    if(L.krystal)for(let i=0;i<9;i++){const d=i%2?1:-1;h.krys(d*r(1.5,2.4),0,r(-.5,.4),r(.07,.14),r(.4,1.1),r(-.2,.3),-d*r(0,.5),[.3,.45,.75])}
    if(L.damp)for(let i=0;i<8;i++){const d=i%2?1:-1;h.sten(r(.1,.18),d*r(1.2,2),.04,r(-.3,.5),[.5,.14,.03],{sy:.4,m:[120,0,70,0]})}
    return{}};
  /* døren: en plade af hugget sten med tre bølger og to hænder, en stor og en lille */
  NEDFORMER.fos_doer=h=>{const S_=[.13,.135,.14],{k,ton}=h,G_=[.3,.62,.72],m=[150,0,16,0];for(let i=0;i<4;i++)k(1.62,.52,.2,0,.27+i*.53,-1.28,ton(S_,.1));for(const d of[-1,1])k(.13,2.14,.26,d*.76,1.07,-1.26,ton(S_,.1).map(v=>v*1.3));k(1.64,.14,.27,0,2.14,-1.26,S_.map(v=>v*1.35));
    for(let j=0;j<3;j++)for(let i=0;i<8;i++)k(.15,.028,.02,-.49+i*.14,1.62-j*.13+Math.sin(i*1.57)*.03,-1.17,G_,{z:Math.cos(i*1.57)*.35,m});
    for(const[x,y,s]of[[-.2,.85,1],[.26,.78,.62]]){h.o(.1*s,x,y,-1.17,1,1.1,.15,G_,m,8);for(let i=0;i<5;i++){const a=(i-2)*.38;h.k(.035*s,.17*s,.02,x+Math.sin(a)*.19*s,y+Math.cos(a)*.19*s,-1.17,G_,{z:-a,m})}}return{}}}
const FOSVS={v:`varying vec2 vU;varying float vY;void main(){vU=uv;vY=position.y;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}`,
  // faldet: vU.x på tværs, vU.y er meter ned ad strømmen. uAab trækker det fra hinanden i midten
  fald:`uniform sampler2D uFx;uniform float uT,uAab;uniform vec3 uDyb,uLys,uAmb;varying vec2 vU;varying float vY;void main(){float x=vU.x*2.-1.,a=texture2D(uFx,vec2(vU.x*.42,vU.y*.05-uT*.24)).b,b=texture2D(uFx,vec2(vU.x*1.15+.3,vU.y*.085-uT*.41)).b,h=a*.55+b*.5;
    float kant=1.-smoothstep(.8,1.,abs(x)+(b-.5)*.3),gab=uAab*.74*smoothstep(2.75,1.9,vY),m=abs(x)-gab+(a-.5)*.14*step(.01,uAab),aaben=mix(1.,smoothstep(0.,.05,m),step(.01,uAab)*step(vY,2.75));
    float skum=smoothstep(.5,.78,h)*.75+smoothstep(.55,0.,vY+(b-.5)*.5)*.65+smoothstep(.13,.0,m)*step(.01,uAab)*step(vY,2.6)*.5;vec3 c=mix(uDyb*(.75+h),uLys,clamp(skum,0.,1.))*(.42+uAmb*1.4);
    gl_FragColor=vec4(c,kant*aaben*mix(mix(.95,.72,uAab),.98,clamp(skum,0.,1.)));if(gl_FragColor.a<.01)discard;
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`,
  dam:`uniform sampler2D uFx;uniform float uT,uAab;uniform vec3 uDyb,uLys,uAmb;varying vec2 vU;varying float vY;void main(){vec2 p=vU*2.-1.;float d=length(p),a=texture2D(uFx,p*.33+vec2(uT*.02,uT*.05)).b,b=texture2D(uFx,p*.8+vec2(-uT*.03,uT*.08)).b,h=a*.6+b*.4;float k=1.-smoothstep(.78,.98,d+(a-.5)*.3);if(k<.01)discard;
    float f=length(vec2(p.x*.75,p.y+.62)),r=.5+.5*sin(f*26.-uT*7.+h*5.),skum=smoothstep(.55,.1,f+(b-.5)*.35)*.9+r*smoothstep(1.1,.3,f)*.2+smoothstep(.62,.74,h)*.18+smoothstep(.62,.9,d+(b-.5)*.3)*.16;
    vec3 c=mix(uDyb*(.6+h*.7),uLys,clamp(skum,0.,1.))*(.42+uAmb*1.4);gl_FragColor=vec4(c,k*mix(.72,.93,clamp(skum,0.,1.)));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`};
function fosVand(n,a,U){const T=THREE,L=FOSSTIL[a],ny=f=>new T.ShaderMaterial({uniforms:{uFx:U.uFx,uT:U.uT,uAmb:U.uAmb,uAab:{value:0},uDyb:{value:new T.Color(...L.v[0])},uLys:{value:new T.Color(...L.v[1])}},vertexShader:FOSVS.v,fragmentShader:FOSVS[f],transparent:true,depthWrite:false,side:T.DoubleSide});
  const S_=[[3.3,-2.3,.7],[3.26,-1.5,.78],[3.2,-1.0,.84],[3.02,-.78,.87],[2.6,-.68,.9],[1.7,-.6,.94],[.8,-.54,.98],[0,-.5,1.03]],p=[],u=[],ix=[],M=8;let l=0;S_.forEach(([y,z,b],i)=>{if(i)l+=Math.hypot(y-S_[i-1][0],z-S_[i-1][1]);for(let j=0;j<=M;j++){const s=j/M*2-1;p.push(s*b,y,z+(1-s*s)*.1);u.push(j/M,l);if(i&&j){const k=i*(M+1)+j;ix.push(k-M-2,k-1,k,k-M-2,k,k-M-1)}}});
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(ix);
  const fald=n.fald=new T.Mesh(g,ny('fald')),dam=n.dam=new T.Mesh(new T.PlaneGeometry(3.1,2.5).rotateX(-Math.PI/2).translate(0,.045,.35),ny('dam'));fald.renderOrder=3;dam.renderOrder=2;n.g.add(dam,fald);n.slut=()=>{for(const m of[fald,dam]){m.geometry.dispose();m.material.dispose()}}}
function fosTegn(q,X,t,inde){const{bb,part,light,stykke,U}=X,n=stykke(q,NEDTING.byg('fos_'+q.a),t),s=Math.SQRT1_2,ud=(u,w)=>[q.x+(u+w)*s,q.y+(w-u)*s],L=FOSSTIL[q.a],k=q.t*q.t*(3-2*q.t);if(!n.fald)fosVand(n,q.a,U);
  n.g.position.set(q.x,0,q.y);n.g.rotation.y=Math.PI/4;n.fald.material.uniforms.uAab.value=k;
  const doer=stykke(q.doer=q.doer||{},NEDTING.byg('fos_doer'),t);doer.g.position.set(q.x,-2.35*Math.max(0,k*1.3-.3),q.y);doer.g.rotation.y=Math.PI/4;doer.g.visible=!inde&&k<1;
  const c=[.45,.62,.68];for(let i=0;i<4;i++){const v=(t*.35+i/4)%1,[x,y]=ud(Math.sin(i*2.6+Math.floor(t*.35+i/4))*.8,-.25+v*.5);bb.add(x,.15+v*.8,y,.5+v*.7,.4+v*.5,c,3,(L.damp?.2:.1)*Math.sin(v*Math.PI),i+t*.05)}
  if(Math.random()<.5){const[x,y]=ud(Math.random()*1.8-.9,-.35);part.add(x,Math.random()*.7,y,[.6,.85,.95],.045)}
  // en svag varme bag vandet er det eneste, der røber døren
  if(!inde){const[x,y]=ud(0,-1.5),v=.85+.15*Math.sin(t*1.9);if(k>.05){bb.add(x,.9,y,1.1,1.5,[1,.6,.25],1,.5*k*v);light(...ud(0,-.6).flatMap((c,i)=>i?[1.1,c]:[c]),0xffa050,5*k*v)}else{const w=Math.max(0,Math.sin(t*.7))**3;const[a,b]=ud(0,-.35);bb.add(a,.95,b,.55,.9,[1,.62,.3],1,.2*w)}}
  else if(!q.drukket){const[x,y]=ud(0,.4),v=.7+.3*Math.sin(t*2);bb.add(x,.35,y,1.2,.7,[.35,.8,1],1,.3*v);light(x,.8,y,0x7ad0ff,4*v);if(Math.random()<.4)part.add(x+Math.random()*1.4-.7,Math.random(),y+Math.random()-.5,[.5,.9,1],.06)}}
const tegnFos=window.livTegn;window.livTegn=(X,t)=>{if(tegnFos)tegnFos(X,t);if(!G||!G.p||G.mode==='title'||!X.stykke)return;const q=G.fos||G.fosInde;if(q&&Math.hypot(q.x-G.p.x,q.y-G.p.y)<19)fosTegn(q,X,t,!G.fos)};
