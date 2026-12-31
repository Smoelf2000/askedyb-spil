/* DREADKNELL: portalen hjem. Et tryk på den lille portal ved portrættet åbner en port til lejren ved siden af helten, når der er ro. I lejren står den åben den anden vej, og man kommer tilbage til præcis samme sted.
   1. portalNej(): grunden til, at det ikke kan lade sig gøre lige nu. Den spørges både, når porten åbnes, og når man går ind i den, så den aldrig er en flugtvej fra en boss, en prøve eller en flok fjender.
   2. Stedet lægges til side, som det er (rejse.s er en flad kopi af G; base() laver nye lister hver gang, så kopien bliver ikke rørt i lejren). Døde fjender er stadig døde, og det, der ligger på jorden, ligger der endnu.
   3. Er spillet lukket imens, er kopien væk. Så husker H.hport stedet, og porten fører til den samme plet i landet eller til begyndelsen af den samme etage.
   Porten hjem gælder, til man har brugt den eller er gået et andet sted hen. Prøvebanen lukker den ikke.
   4. Bosser: portBoss() og portLeder() finder dem, man slås mod (boss, kæmpe, anfører, dusør, rival, revnens vogter), og bossRum() holder den også lukket i bossens rum, før kampen er begyndt. En port, der allerede står åben, falder sammen, når bossen vågner.
   5. Ventetid: HPORT.vent sekunder, fra porten åbnes, og forfra, når man er ude af lejren igen (portHvil). Så længe den tæller, kan der ikke åbnes en ny, men man kan altid gå gennem den, der står åben (portStaar). H.portT er klokkeslættet, den er klar, så den tæller videre, når spillet er lukket, og kan ikke nulstilles. Turen tilbage fra lejren har aldrig ventetid.
   Nyt, der skal tegnes eller hentes, når et sted bygges, skal også ske ved ev('enter') med G.retur=1, for her kommer der ingen ev('build'). Prøves i tools/t-portal.js. */
const HPORT={c:[.25,.6,1],lc:0x4a9aff,tx:'#9fd0ff',ro:9,vent:180,herre:22,rum:13,lejr:[30.5,21.5],ude:['camp','start','bane','dag','doedsport','kaempe','spoegskib'],glemt:['hule','revne']};
let rejse=null,portalKom=0;
const portalKan=()=>!!H&&!H.laan&&!!G.p&&!G.safe&&!HPORT.ude.includes(G.area)&&!rolig()&&kan('portal');
/* sekunder, til den er klar. Aldrig mere end hele ventetiden, heller ikke hvis telefonens ur er stillet tilbage */
const portVent=()=>{if(!H||!H.portT)return 0;const nu=Date.now(),s=Math.ceil((H.portT-nu)/1000);if(s<=0){delete H.portT;return 0}if(s>HPORT.vent){H.portT=nu+HPORT.vent*1000;return HPORT.vent}return s};
const iKampMod=e=>e.hp>0&&e.awake&&!e.friend&&!e.gone,portBoss=()=>!!G.boss&&iKampMod(G.boss)||G.foes.some(e=>e.boss&&iKampMod(e)),
  portLeder=()=>G.foes.some(e=>(e.el===3||e.vogter||e.bounty||e.rival||e.sjael)&&iKampMod(e)&&dist(e,G.p)<HPORT.herre),
  rumAf=o=>G.room&&!G.land?G.room[(o.y|0)*N+(o.x|0)]:0,
  bossRum=()=>{const b=G.boss;return!!b&&b.hp>0&&(dist(b,G.p)<HPORT.rum||rumAf(b)>0&&rumAf(b)===rumAf(G.p))};
/* den port til lejren, der står åben her */
const portStaar=()=>G.safe?null:(G.gates||[]).find(q=>q.hport)||null,portHvil=()=>{H.portT=Date.now()+HPORT.vent*1000;persist()};
/* aaben: porten står her allerede, så ventetiden tæller ikke med */
function portalNej(aaben){
  if(portBoss())return'Ikke midt i en kamp mod en boss';
  if(portLeder())return'Ikke midt i en kamp mod en leder';
  if(bossRum())return'Ikke så tæt på en boss';
  if(G.proev&&G.proev.l||G.hold)return'Ikke midt i en prøve';
  if(G.ritual&&G.ritual.paa)return'Ikke, mens ritualet er i gang';
  if(G.foes.some(e=>e.hp>0&&e.awake&&!e.passive&&!e.friend&&dist(e,G.p)<HPORT.ro))return'Ikke, mens der er fjender på dig';
  const v=aaben?0:portVent();if(v)return'Klar igen om '+clock(v);
  return''}
/* porten stiller sig et par skridt fra helten, hvor der er plads */
function portalAaben(){if(!portalKan()||G.p.dead)return false;const nej=portalNej();if(nej){toast(portStaar()&&nej.startsWith('Klar')?'Portalen står allerede åben':'Portalen åbner sig ikke',nej,HPORT.tx);return false}
  const p=G.p,fri=c=>naa(c.x,c.y)&&walkable(p,c)&&![...G.gates,...G.chests,...G.npcs,...G.things].some(o=>!o.hport&&dist(o,c)<1.6);let c=null;
  for(const r of[2.3,1.9,2.8,1.5])for(let i=0;i<16&&!c;i++){const a=p.a+(i%2?1:-1)*Math.ceil(i/2)*TAU/16,q={x:p.x+Math.cos(a)*r,y:p.y+Math.sin(a)*r};if(fri(q))c=q}
  if(!c)c={x:p.x,y:p.y};G.gates=G.gates.filter(q=>!q.hport);G.gates.push({x:c.x,y:c.y,til:'camp',op:1,hport:1,klar:1,n:'Portal til lejren',c:HPORT.c});
  ring(c.x,c.y,2,HPORT.c,HPORT.lc,6,.6);burst(c,16,[HPORT.tx,'#4a9aff'],2.2);SFX.rune();portHvil();return true}
/* af sted. x,y er stedet, man kommer tilbage til */
function portalUd(x=G.p.x,y=G.p.y){const nej=portalNej(portStaar());if(nej){toast('Portalen slipper dig ikke ind',nej,HPORT.tx);return false}
  G.gates=G.gates.filter(q=>!q.hport);const{p,buffs,...s}=G;rejse={h:H,a:G.area,f:G.f,x,y,v:p.a,s};
  if(HPORT.glemt.includes(G.area))delete H.hport;else H.hport={a:G.area,f:G.f,x:Math.round(x*10)/10,y:Math.round(y*10)/10};
  ankom=null;H.portUde=1;portHvil();portalKom=1;SFX.swing();go('camp',0);portalKom=0;return true}
const rejseNu=()=>rejse&&rejse.h===H?rejse:null,
  hportNu=()=>{const r=rejseNu(),q=H.hport;if(r)return r;return q&&AREAS[q.a]&&!HPORT.ude.includes(q.a)&&!HPORT.glemt.includes(q.a)&&(q.a==='dyb'||(AREAS[q.a].floors||[])[q.f])?q:null};
function portalHjem(){const r=rejseNu(),q=hportNu();if(!q||koebLaast(q.a))return false;SFX.swing();ankom=null;
  if(!r){const{a,f,x,y}=q;go(a,f);if(G.land){const c=naa(x,y)?{x,y}:taet({x,y},2);if(naa(c.x,c.y)){G.p.x=c.x;G.p.y=c.y}}return true}
  const p=G.p,k=[p.hp/S.hp,p.mp/S.mp],behold={t:G.t,buffs:G.buffs,mode:'play'};
  for(const n in G)if(!(n in r.s)&&n!=='p')delete G[n];
  Object.assign(G,r.s,behold,{fresh:1,shots:[],zones:[],fx:[],txt:[],rain:[],use:null,focus:null,god:0,free:0,flowT:0});kortStr(r.a);
  G.allies=G.allies.filter(a=>a.id!=='svend');for(const e of G.foes)if(!e.boss)e.awake=false;if(!erNat())G.foes=G.foes.filter(e=>!e.nat);
  // opgaver kan være afleveret i lejren imens
  const vaek=o=>{const id=o&&o.q;return typeof id==='string'&&Q[id]&&(H.q[id]||{}).s!==1};G.things=G.things.filter(o=>!vaek(o));G.markers=G.markers.filter(m=>!vaek(m)&&!vaek(m.o));
  calc();player(r.x,r.y,r.v);G.p.hp=S.hp*k[0];G.p.mp=S.mp*k[1];
  G.retur=1;persist();music(r.a);closeAll();toast(G.F.n);if(storyOn())startMain();for(const o of active())place(o);goal();marks();ev('enter',r.a);calc();delete G.retur;return true}
const gaaPt=gaa;gaa=function(q){if(!q.hport)return gaaPt(q);if(G.area==='camp')portalHjem();else if(!portalUd()){q.klar=0;q.staa=0}};
HOOK.push(t=>{if(!H||H.laan)return;
  if(t==='build'&&G.area==='camp'){const q=hportNu();if(!q)return;const[x,y]=HPORT.lejr;G.gates.push({x,y,til:q.a,op:1,hport:1,n:'Tilbage til '+(G.land||q.a==='dyb'?AREAS[q.a].n:floorOf(q.a,q.f).n),c:HPORT.c});G.lights.push({x,y,r:4.5,i:1,c:'cold'});
    if(portalKom){const p=G.p;p.x=G.start.x=x-1;p.y=G.start.y=y+1.1;p.a=2.2}return}
  if(t==='tick'&&!G.safe){const q=G.gates.find(q=>q.hport);if(q&&portBoss()){G.gates=G.gates.filter(o=>o!==q);ring(q.x,q.y,1.6,HPORT.c,HPORT.lc,6,.5);toast('Portalen falder sammen','Ikke midt i en kamp mod en boss',HPORT.tx)}}
  if(t==='enter'&&G.area!=='camp'&&G.area!=='bane'){rejse=null;delete H.hport;if(H.portUde){delete H.portUde;portHvil()}}});

/* ---------- Knappen ---------- */
if(typeof KNAP!=='undefined'){$('hjemB').innerHTML=svg('portal')+'<b></b>';
  $('hjemB').onclick=()=>{audio();if(!portalAaben())SFX.ui()};
  // 0 skjult (også i en bosskamp, hvor bossens liv står på samme sted), 1 lukket lige nu, 2 klar, ellers den tid, der er igen
  let knapV=0;const hudP=hud;hud=function(){hudP();if(!portalKan()||portBoss())knapV=0;else{const v=portVent();knapV=v?clock(v):portalNej()?1:2}
    set('hjemB',knapV,v=>{const b=$('hjemB'),t=typeof v==='string';b.hidden=!v;b.classList.toggle('nej',v===1||t);b.classList.toggle('vent',t);b.lastChild.textContent=t?v:''});
    if(typeof knapV==='string')set('hjemP',Math.round(portVent()/HPORT.vent*100),v=>$('hjemB').style.setProperty('--v',v+'%'))}}
