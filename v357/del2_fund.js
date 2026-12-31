/* DREADKNELL del 2: mere at finde i Vragkysten og De sorte marker, så de er lige så fyldte som de gamle lande.
   1. Legendariske ting. Fem våben fra Lodsen og et panser fra Skibsormen (from), og seks, der kan falde overalt i del 2. Kræfterne hedder d2k_..., tallene står i D2K, og de virker kun, når tingen er på.
   2. Sjældne væsner: fire i Vragkysten og tre mere på markerne, lavet af landenes egne fjender. Sporene hen til dem kommer af sig selv (udforsk.js).
   3. Små hændelser, der hører til landet. Vragkysten: den tilgroede kiste, som kun havet kan åbne, og flaskeposten, der peger på et anker. Markerne: kredsen af sovende klokker om en kiste, og lysfrøene, der flyver fra larm.
      Begge er der ved hvert besøg, langt fra vejen, og ingen af dem kan tabes: er man for højlydt, får man bare lidt mindre eller skal prøve igen.
   4. Det, kysten manglede: en forseglet kiste, en dødsport (Den Hængte er lånt) og lys i vinduerne, når Lodsen er faldet. De sorte marker får også sin forseglede kiste.
   Alt i lister lægges ind af del2Med. Resten gør kun noget i de to lande eller med en ting, der kun findes i del 2. Prøves i tools/t-del2fund.js. */
const D2K={
  fald:{hver:7,v:.32,r:1.9,mul:1.35,stun:.7},skal:{ved:.5,t:3,igen:20,del:.35},stille:{t:1.2,mul:1.5,stun:.5},klang:{hver:4,r:3.4,mul:.9,stun:.8},
  fro:{hver:3,max:4,l:14,naer:1.2,r:2,mul:1.1,slow:1.6},lys:{igen:2.5,t:1.1,naer:4.2,fart:3.4,r:2.2,mul:1.2},fire:{hver:4,r:3.6,mul:1.1,mana:.15},
  luft:9,kiste:{syn:7,vent:25},post:{skridt:[26,60],grav:1,ro:6},kreds:{r:2.7,n:4},froe:{n:5,r:3.4,larm:3,syn:4.6,fart:6,flugt:3}};
const D2KPOST=['Vi spurgte, om der var land forude. Det var der. Jeg har gravet min løn ned ved ankeret.','Til den, der finder den her: Havet venter ikke på mig. Tag det, der ligger ved ankeret.',
  'Kaptajnen siger, at klokken kalder os hjem. Jeg graver min ring ned ved ankeret, til jeg er sikker.','Kære mor. Jeg kan gå hele vejen hjem nu. Jeg skal bare hente det, jeg gemte ved ankeret.'];

del2Med(()=>{
  /* ---------- Legendariske ting ---------- */
  Object.assign(POW,{d2k_fald:'Hvert syvende slag kaster et anker ned over den, du rammer.',
    d2k_skal:'Kommer du under halvt liv, lukker en skal sig om dig i tre sekunder. Den er klar igen efter tyve.',
    d2k_stille:'Har du stået eller gået stille et øjeblik, rammer dit næste slag en ekstra gang, og fjenden svimler.',
    d2k_klang:'Hver fjerde fjende, du fælder, slår en klokke. Klangen rammer alle i nærheden og gør dem svimle.',
    d2k_fro:'Hver tredje fjende, du fælder, efterlader et frø. Det springer ud, når den næste kommer for tæt på.',
    d2k_lys:'Når du ruller, bliver der et falsk lys tilbage. Det trækker fjenderne til sig, og så brister det.',
    d2k_fire:'Hver fjerde evne sender en bølge ud til alle sider og giver dig noget af din mana igen.'});
  const V=(from,pw,lv,L)=>{for(const[c,n,s]of L)if(BASES[c])UNI.push({k:'w',c,n,s,pw,lv,from})};
  V('lods','d2k_fald',34,[['blade','Lodsens kniv',{dmg:20,ed:70,as:12,leech:2}],['heavy','Ankeret, der aldrig kom op',{dmg:24,ed:74,str:18,vit:16}],['staff','Pejlestaven',{dmg:19,ed:71,ene:18,mp:40}],['scythe','Kølens krumning',{dmg:20,ed:71,ene:16,leech:3}],['bow','Den sidste kurs',{dmg:18,ed:68,dex:18,crit:9}],['harpoon','Den, der fandt havn',{dmg:20,ed:70,str:16,as:10}],['flask','Lodsens lampeglas',{dmg:19,ed:70,ene:18,as:10}]]);
  V('natsvaermer','hv_drys',35,[['harpoon','Sugesnablen',{dmg:21,ed:72,as:11,crit:9}],['flask','Nektarkolben',{dmg:20,ed:71,ene:17,crit:9}]]);
  UNI.push({k:'a',n:'Den udhulede skal',s:{arm:52,hp:110,vit:14},pw:'d2k_skal',lv:32,from:'vk_orm'},
    {k:'r',n:'Det falske fyr',s:{ed:20,dodge:4,mf:22},pw:'d2k_lys',lv:30},{k:'h',n:'Hætten fra havets bund',s:{arm:34,hp:90,cdr:8},pw:'d2k_fire',lv:31},{k:'m',n:'Klokkens tunge',s:{sk:1,crit:8,hp:90},pw:'d2k_klang',lv:32},
    {k:'b',n:'Listesko',s:{arm:25,ms:14,dodge:5,dex:10},pw:'d2k_stille',lv:33},{k:'g',n:'Gartnerens fingre',s:{arm:26,as:12,ed:22},pw:'d2k_fro',lv:33},{k:'a',n:'Kappen, der holder vejret',s:{arm:46,hp:100,cdr:7},pw:'d2k_stille',lv:35});

  /* ---------- Sjældne væsner ---------- */
  Object.assign(SJAELDNE,{
    vk_vagt:{n:'Den sidste udkig',k:'vk_mand',mods:['staerk','sej','brag'],sc:1.5,farve:[.75,.62,.4,.8],omr:['vragkyst'],ord:'Han råbte, at der var land. Så blev der for meget af det.'},
    vk_fyrpige:{n:'Fyrpigen',k:'vk_lygte',mods:['straale','spring','hurtig'],sc:1.6,farve:[1,.78,.35,.7],omr:['vragkyst'],nat:1,ord:'Hun holdt lyset tændt hver nat. Hun sagde aldrig til nogen, at det stod det forkerte sted.'},
    vk_ankerkonge:{n:'Ankerkongen',k:'vk_krav',mods:['laenket','skjold','sej'],sc:1.45,farve:[.8,.35,.22,.8],omr:['vragkyst','hval'],ord:'Hvert skib, der sank, gav den et anker mere at bære.'},
    vk_brudgom:{n:'Den våde brudgom',k:'druknet',mods:['vamp','frost','mangfold'],sc:1.5,farve:[.55,.85,.8,.7],omr:['vragkyst','flaaden'],nat:1,ord:'Han sejlede hjem til sit bryllup. Nogen venter på ham i mosen.'},
    hv_gartner:{n:'Den, der vandede for meget',k:'hv_vand',mods:['sump','sej','helende'],sc:1.4,farve:[.2,.95,.55,.8],omr:['have'],ord:'Den får besked på at stoppe, når marken siger til. Marken siger aldrig til.'},
    hv_drom:{n:'Drømmen uden ejer',k:'hv_aand',mods:['spring','frost','vamp'],sc:1.7,farve:[1.3,.7,1.6,.8],omr:['have','bedet'],nat:1,ord:'Den leder efter den, der drømte den. De skiltes på et godt sted.'},
    hv_svaerm:{n:'Den hvide sværm',k:'hv_stoev',mods:['mangfold','hurtig','lyn'],sc:1.6,farve:[1,1,1,.6],omr:['have','lygtekaelder'],ord:'De fandt et lys, der ikke brændte dem. Nu passer de på det.'}});

  /* ---------- Bytte fra hændelserne ---------- */
  Object.assign(LOOT,{d2k_tilgroet:[{q:[.4,3,2],item:{},lv:1},{gem:2},{p:.4,rune:1},{n:4,gold:[8,16,1.2]}],d2k_post:[{q:[.45,3,2],item:{},lv:1},{p:.5,gem:1},{n:5,gold:[8,16,1.2]}],
    d2k_stille:[{q:[.5,3,2],item:{luck:2},lv:1},{gem:2},{p:.5,rune:1},{n:4,gold:[8,16,1.2]}],d2k_kreds:[{q:[.6,2],item:{luck:1.8}},{n:2,gold:[8,16,1.2]}],d2k_froe:[{q:[.4,3,2],item:{},lv:1},{gem:1},{p:.35,rune:1},{n:3,gold:[8,16,1.2]}]});

  /* ---------- Det, landene manglede ---------- */
  const segl=(a,k,x,y)=>{const[X,Y]=fp(a,x,y);SEGL.push({id:'d2k_'+a,a,x:X|0,y:Y|0,k})};segl('vragkyst','lods',300,184);segl('have','natsvaermer',452,216);
  PORTE.vragkyst={lv:33,k:'d_haengt',sted:'Den øverste rå',theme:'flaaden',mix:['vk_mand','druknet','druknet','vk_lygte']};
  if(typeof DOEDLYS!=='undefined')DOEDLYS.vragkyst=[.35,.9,.75];
  if(typeof HLAND!=='undefined')HLAND.vragkyst={boss:'lods',hus:['hus_b'],ord:'Der er lys langs vejen på Vragkysten. Nogen har bygget huse af skibene.',folk:[]};
});

/* ---------- Kræfterne ---------- */
const d2kRamt=()=>{const p=G.p;let b=null,m=9;for(const e of G.foes)if(e.hp>0&&e.hurt>.1&&!e.friend){const d=dist(e,p);if(d<m){m=d;b=e}}return b};
const d2kSlag=(o,r,mul,st={},skub=0)=>{for(const e of[...G.foes])if(e.hp>0&&!e.friend&&dist(e,o)<r+e.T.r){const a=Math.atan2(e.y-o.y,e.x-o.x);hitFoe(e,mul,Math.cos(a)*skub,Math.sin(a)*skub,{ally:1,w:1.6,...st})}};
const d2kKraft=(t,d)=>{const p=G.p,w=S.pw;
  if(t==='comboHit'){
    if(w.has('d2k_fald')&&(p.d2kF=(p.d2kF||0)+1)%D2K.fald.hver===0){const K=D2K.fald,e=d2kRamt();if(e){const q={x:e.x,y:e.y,t:G.t,til:G.t+K.v};(G.d2kA=G.d2kA||[]).push(q);om(K.v,()=>{SFX.boom();shake=Math.max(shake,8);ring(q.x,q.y,K.r,[.3,.85,.75],0x35d8c0,1,.4);if(typeof vand==='function')vand(q.x,q.y);crush(q.x,q.y,K.r);d2kSlag(q,K.r,K.mul,{stun:K.stun,w:2.2})})}}
    if(w.has('d2k_stille')&&(p.d2kR||0)>=D2K.stille.t){const e=d2kRamt();if(e){p.d2kR=0;say(e,'Lydløst','#bfe6ff',19,2.6);ring(e.x,e.y,1.3,[.6,.8,1],0xa8d8ff,6,.35);hitFoe(e,D2K.stille.mul,0,0,{ally:1,w:2,stun:D2K.stille.stun})}}}
  else if(t==='kill'){
    if(w.has('d2k_klang')&&(p.d2kK=(p.d2kK||0)+1)%D2K.klang.hver===0){const K=D2K.klang,q={x:d.x,y:d.y};om(.12,()=>{if(SFX.klokke)SFX.klokke();ring(q.x,q.y,K.r,[.95,.8,.4],0xffd070,1,.55);d2kSlag(q,K.r,K.mul,{stun:K.stun})})}
    if(w.has('d2k_fro')&&(p.d2kN=(p.d2kN||0)+1)%D2K.fro.hver===0){const L=G.d2kF=G.d2kF||[];L.push({x:d.x,y:d.y,l:D2K.fro.l,ny:.5});if(L.length>D2K.fro.max)L.shift()}}
  else if(t==='dash'){if(w.has('d2k_lys')&&every('d2k_lys',D2K.lys.igen))G.d2kL={x:p.x,y:p.y,t:D2K.lys.t}}
  else if(t==='skill'){if(w.has('d2k_fire')&&(p.d2kE=(p.d2kE||0)+1)%D2K.fire.hver===0){const K=D2K.fire;p.mp=Math.min(S.mp,p.mp+S.mp*K.mana);SFX.boom();shake=Math.max(shake,7);ring(p.x,p.y,K.r,[.2,.8,.85],0x2ad8c8,1,.5);if(typeof vand==='function')for(let i=0;i<6;i++)vand(p.x+Math.cos(i*TAU/6)*2,p.y+Math.sin(i*TAU/6)*2);crush(p.x,p.y,K.r);d2kSlag(p,K.r,K.mul,{},1.4)}}
  else if(t==='hurt'){if(w.has('d2k_skal')&&p.hp>0&&p.hp<S.hp*D2K.skal.ved&&every('d2k_skal',D2K.skal.igen)){p.d2kS=G.t+D2K.skal.t;SFX.guard&&SFX.guard();say(p,'Skallen lukker sig','#ffd8b8',20,2.8);ring(p.x,p.y,1.5,[1,.8,.6],0xffc0a0,6,.5)}}
  else if(t==='tick'){
    if(w.has('d2k_stille')){const r=p.d2kR||0;if(!(p.atk>0))p.d2kR=p.mv>.7||p.dash>0?Math.max(0,r-d*2):Math.min(9,r+d)}
    const L=G.d2kL;if(L){const K=D2K.lys;for(const e of G.foes)if(e.hp>0&&!e.boss&&!e.kz&&!e.friend&&!(e.born>0)&&!e.passive&&e.T.spd>0){const q=dist(e,L);if(q<K.naer&&q>.5){const v=K.fart*d*(e.T.heavy||e.el?.45:1)/q;step(e,(L.x-e.x)*v,(L.y-e.y)*v,Math.min(.3,e.T.r),e.T.fly)}}
      if((L.t-=d)<=0){G.d2kL=null;SFX.boom();ring(L.x,L.y,K.r,[1,.8,.35],0xffc060,1,.4);burst(L,18,['#ffd98a','#fff3c8'],3.4,40);d2kSlag(L,K.r,K.mul)}}
    const F=G.d2kF;if(F&&F.length)for(const q of[...F]){q.l-=d;q.ny-=d;if(q.l<=0){F.splice(F.indexOf(q),1);continue}if(q.ny>0||!G.foes.some(e=>e.hp>0&&!e.friend&&!(e.born>0)&&dist(e,q)<D2K.fro.naer+e.T.r))continue;
      F.splice(F.indexOf(q),1);SFX.crack();ring(q.x,q.y,D2K.fro.r,[.2,.95,.6],0x3ae08a,1,.4);burst(q,16,['#5af0b0','#c8ffe8'],3,40);d2kSlag(q,D2K.fro.r,D2K.fro.mul,{slow:D2K.fro.slow})}}};
const hurtD2k=hurt;hurt=(d,...x)=>hurtD2k(G.p&&G.p.d2kS>G.t?d*D2K.skal.del:d,...x);

/* ---------- Små hændelser ---------- */
const d2kLand=()=>del2()&&!H.laan&&!!G.land&&!!G.naas&&(G.area==='vragkyst'||G.area==='have');
/* et frit sted med luft til fjenderne, uden for vejen. På kysten aldrig i en rende eller under et skib */
function d2kFrit(){const f=iFjender;iFjender=D2K.luft;try{for(let i=0;i<8;i++){const c=sted(5,{start:14});if(!c)return null;if(udFri3(c.x|0,c.y|0)&&!d2kVaadt(c)){c.lv=niveau(c,LANDPORT());return c}}return null}finally{iFjender=f}}
const d2kVaadt=c=>G.area==='vragkyst'&&vkBaand(c.x,c.y)<6;
const D2KH={vragkyst:{
  kiste(c){const k={x:c.x,y:c.y,open:0,laas:1,r:R()*3,d2k:'tilgroet'};G.chests.push(k);G.d2kKiste={k,lv:c.lv,set:0}},
  post(c){const D=udFelt(c),m=udFelter(D,...D2K.post.skridt,2);if(!m||d2kVaadt(m))return false;G.props.push({m:'vk_anker',x:m.x-.9,y:m.y-.9,r:R()*6,s:1});G.hs.push(m);G.pots=G.pots.filter(o=>dist(o,m)>1.8);const q=G.d2kPost={m,lv:c.lv,t:0,laest:0},o={x:c.x,y:c.y,m:'book',s:1.1,lab:'Flaskepost',on(){if(o.used)return;o.used=1;G.things=G.things.filter(x=>x!==o);q.laest=1;SFX.item();ring(o.x,o.y,1.8,[.4,.9,.85],0x6ae0d8,1,.5);tale('Flaskepost','',D2KPOST[ri(0,D2KPOST.length-1)],1);toast('Flaskepost','Ankeret står på dit lille kort','#8fe6e0',5);G.markers.push({x:m.x,y:m.y,d2k:1})}};G.things.push(o);q.o=o}},
have:{
  kreds(c){const K=D2K.kreds,L=[],lv=G.lv;for(let i=0;i<K.n;i++){const a=i*TAU/K.n+.78,x=c.x+Math.cos(a)*K.r,y=c.y+Math.sin(a)*K.r;if(!frit(x,y)||!walkable(c,{x,y}))return false;L.push([x,y])}
    G.lv=c.lv;try{const F=L.map(([x,y])=>{const e=foe('hv_klokke',x,y);e.lv=c.lv;return e}),k={x:c.x,y:c.y,open:0,r:R()*3,d2k:'kreds'};G.chests.push(k);G.d2kKreds={k,F,lv:c.lv,set:0}}finally{G.lv=lv}},
  froe(c){const K=D2K.froe,L=[];for(let i=0;i<K.n;i++){const a=i*TAU/K.n+R()*.5,r=K.r*(.7+R()*.3),x=c.x+Math.cos(a)*r,y=c.y+Math.sin(a)*r;if(!frit(x,y)||!walkable(c,{x,y}))return false;L.push({x,y,n:0,s:R()*9})}G.d2kFroe={x:c.x,y:c.y,lv:c.lv,L,tal:0,set:0}}}};
function d2kByg(){const r=R;R=rng((G.seed||Math.random()*1e9)^0x51d2c3);try{for(const k in D2KH[G.area])for(let i=0;i<6;i++){const c=d2kFrit();if(!c)break;if(D2KH[G.area][k](c)===false)continue;G.hs.push(c);G.pots=G.pots.filter(o=>dist(o,c)>3.2);break}}finally{R=r}}

function d2kKisteTik(q){const p=G.p,T=G.vkT,K=D2K.kiste;if(!q.k.laas||!T)return;
  if(!q.set&&dist(q.k,p)<K.syn&&los(q.k,p)){q.set=1;toast('Kisten er groet til','Den åbner sig, når vandet kommer','#8fe6e0',5);if(T.fase===''&&T.t>K.vent)T.t=K.vent}
  if(q.set&&T.fase==='oppe'){q.k.laas=0;SFX.crack();SFX.chest();ring(q.k.x,q.k.y,2.2,[.3,.9,.8],0x4ae0d0,1,.6);burst(q.k,22,['#8fe6e0','#5a7a70','#ffffff'],3,30);if(typeof vand==='function')vand(q.k.x,q.k.y);toast('Havet har åbnet kisten','Den bliver ved med at være åben','#8fe6e0')}}
function d2kPostTik(q,d){const p=G.p,K=D2K.post;if(!q.laest||q.slut)return;if(dist(q.m,p)>1.1||p.dead||!udRo(K.ro)){q.t=Math.max(0,q.t-d*2);return}
  if((q.s=(q.s||0)-d)<=0){q.s=.28;SFX.smash&&SFX.smash('saek');burst(q.m,5,['#b8a888','#7a6a50'],2,10)}if((q.t+=d)<K.grav)return;
  q.slut=1;G.markers=G.markers.filter(m=>!m.d2k);SFX.chest();SFX.rare(3);ring(q.m.x,q.m.y,2.4,[1,.8,.4],0xffc060,1,.6);burst(q.m,28,['#ffd75e','#fff2b0'],3.4,40);spill(q.m,'d2k_post',q.lv);toast('Det lå her endnu','Ingen har hentet det','#ffd75e');persist()}
const d2kVaekket=q=>q.F.some(e=>e.hp<=0||e.awake||e.syng>=0||e.kaldt);
function d2kKredsTik(q){if(q.k.open)return;if(!q.set&&dist(q.k,G.p)<7.5&&los(q.k,G.p)){q.set=1;toast('Klokkerne sover','Gå helt stille hen til kisten. Så giver den mere','#ffe0a0',5)}if(!q.larm&&d2kVaekket(q))q.larm=1}
function d2kFroeTik(q,d){const p=G.p,K=D2K.froe;if(q.slut)return;if(!q.set&&dist(q,p)<8&&los(q,p)){q.set=1;toast('Lysfrø','De flyver fra larm. Saml alle fem','#ffe0a0',5)}
  for(const s of q.L){if(s.tog)continue;if(s.til){const l=dist(s,s.til),v=K.fart*d;if(l<=v){s.x=s.til.x;s.y=s.til.y;s.til=null}else{s.x+=(s.til.x-s.x)/l*v;s.y+=(s.til.y-s.y)/l*v}continue}
    const e=dist(s,p);if(!p.dead&&e<1.05){s.tog=1;q.tal++;SFX.rare(Math.min(4,q.tal));ring(s.x,s.y,1.4,[1,.8,.45],0xffc060,1,.4);burst(s,10,['#ffe0a0','#ffffff'],2,40);say(p,q.tal+' / '+K.n,'#fff0c8',20,2.6);continue}
    if(s.n<K.flugt&&e<K.syn&&(G.hvL||0)>K.larm){const a0=Math.atan2(s.y-p.y,s.x-p.x);for(let i=0;i<14;i++){const a=a0+(i%2?1:-1)*(i>>1)*.42,r=3.6+R()*1.6,x=s.x+Math.cos(a)*r,y=s.y+Math.sin(a)*r;if(frit(x,y)&&walkable(s,{x,y})){s.til={x,y};s.n++;SFX.swing&&SFX.swing();break}}}}
  if(q.tal<K.n)return;q.slut=1;SFX.lvl();ring(p.x,p.y,3.2,[1,.8,.45],0xffc060,1,.8);spill(taet(p,1.3),'d2k_froe',q.lv);gain(NEED(H.lvl)*.04);toast('Alle fem lysfrø','De slår rod i din hånd, og så er de væk','#ffd75e');persist()}

HOOK.push((t,d)=>{if(!H||!G||!H.del2)return;
  if(t==='build'){G.d2kKiste=G.d2kPost=G.d2kKreds=G.d2kFroe=G.d2kA=G.d2kF=G.d2kL=null;if(d2kLand()&&G.vejAf&&!rolig())d2kByg();return}
  if(!G.p)return;if(S&&S.pw&&(t!=='tick'||G.mode==='play'))d2kKraft(t,d);
  if(t==='chest'&&d.d2k){if(d.d2k==='tilgroet')spill(d,'d2k_tilgroet',G.d2kKiste?G.d2kKiste.lv:G.lv);else{const q=G.d2kKreds,lv=q?q.lv:G.lv;if(q&&!q.larm){spill(d,'d2k_stille',lv);SFX.rare(4);toast('Ikke en lyd','Klokkerne sover endnu','#ffd75e')}else spill(d,'d2k_kreds',lv)}persist();return}
  if(t!=='tick'||G.mode!=='play'||!d2kLand())return;if(G.d2kKiste)d2kKisteTik(G.d2kKiste);if(G.d2kPost)d2kPostTik(G.d2kPost,d);if(G.d2kKreds)d2kKredsTik(G.d2kKreds);if(G.d2kFroe)d2kFroeTik(G.d2kFroe,d)});

/* ---------- Kort og tegning ---------- */
if(window.NEDTING){const L1=NEDTING.lav;NEDTING.lav=o=>{L1(o);const d0=NEDTING.doed;NEDTING.doed=a=>d0(a==='vragkyst'?'kyst':a)}}   // kystens dødsport er bygget som nabolandets
{const k0=window.stederPaaKort;window.stederPaaKort=()=>{const L=k0?k0():[];if(!d2kLand())return L;const P=G.d2kPost,K=G.d2kKiste;if(P&&P.laest&&!P.slut)L.push({x:P.m.x,y:P.m.y,f:0});if(K&&K.set&&!K.k.open)L.push({x:K.k.x,y:K.k.y,f:0});return L};
const l0=window.livTegn;window.livTegn=(X,t)=>{if(l0)l0(X,t);if(!H||!H.del2||!G||!G.p||G.mode==='title')return;const{bb,dd,part,light}=X,p=G.p,naer=(q,r=16)=>Math.abs(q.x-p.x)<r&&Math.abs(q.y-p.y)<r,sin=Math.sin,cos=Math.cos,HAV=[.25,.9,.8],GULD=[1,.8,.35];
  // kræfterne
  if(p.d2kS>G.t){const v=Math.min(1,(p.d2kS-G.t)*2);dd.add(p.x,.05,p.y,1.25,0,[1,.75,.5],5,.7*v,t);bb.add(p.x,1,p.y,2,2.2,[1,.72,.5],1,.35*v)}
  if((p.d2kR||0)>=D2K.stille.t&&S&&S.pw&&S.pw.has('d2k_stille'))dd.add(p.x,.05,p.y,.8,0,[.6,.8,1],5,.4+.12*sin(t*3),t*.4);
  if(G.d2kA){G.d2kA=G.d2kA.filter(q=>q.til>G.t);for(const q of G.d2kA){const v=(q.til-G.t)/D2K.fald.v;dd.add(q.x,.05,q.y,D2K.fald.r*(1-v*.5),0,HAV,5,.8*(1-v),t);bb.add(q.x,.8+v*6,q.y,.9,2,HAV,1,.9)}}
  for(const q of G.d2kF||[]){const v=Math.min(1,q.l),g=[.2,.95,.6];bb.add(q.x,.3+.05*sin(t*3+q.x),q.y,.5,.5,g,1,.9*v);dd.add(q.x,.04,q.y,.6,0,g,5,.45*v,t*.5)}
  const L=G.d2kL;if(L){const v=1-L.t/D2K.lys.t;bb.add(L.x,1,L.y,1+v,1+v,GULD,1,.9);bb.add(L.x,1,L.y,.3,.3,[1,1,.85],1,1.6);dd.add(L.x,.05,L.y,D2K.lys.naer*(1-v*.5),0,GULD,5,.4,-t*2);light(L.x,1.2,L.y,0xffc060,8)}
  if(!d2kLand())return;
  // den tilgroede kiste: tang, der ånder, til havet har været der
  const K=G.d2kKiste;if(K&&!K.k.open&&naer(K.k)){const k=K.k;if(k.laas){for(let i=0;i<7;i++){const a=i*.9;bb.add(k.x+cos(a)*.6,.35+.1*sin(t*1.3+i),k.y+sin(a)*.6,.55,.8,i%2?[.05,.3,.2]:[.08,.38,.3],3,.8,i)}dd.add(k.x,.05,k.y,1.1,0,HAV,5,.35+.15*sin(t*1.6),t*.2)}else{dd.add(k.x,.05,k.y,1.3,0,GULD,5,.7,t*.5);bb.add(k.x,1,k.y,1.4,1.8,GULD,1,.3)}light(k.x,1,k.y,k.laas?0x4ae0d0:0xffc860,4)}
  const P=G.d2kPost;if(P&&!P.slut){if(!P.laest){const o=P.o;if(naer(o)){dd.add(o.x,.05,o.y,.9,0,HAV,5,.5+.15*sin(t*2),t*.4);light(o.x,.9,o.y,0x6ae0d8,4)}}else if(naer(P.m)){dd.add(P.m.x,.06,P.m.y,1.05,0,GULD,5,.7+.2*sin(t*4),t*.4);light(P.m.x,1,P.m.y,0xffc060,5)}}
  const C=G.d2kKreds;if(C&&!C.k.open&&naer(C.k))dd.add(C.k.x,.045,C.k.y,D2K.kreds.r,0,C.larm?[1,.6,.4]:[.95,.8,.45],5,.28,t*.15);
  const F=G.d2kFroe;if(F&&!F.slut)for(const s of F.L)if(!s.tog&&naer(s)){const y=.9+.18*sin(t*2+s.s),g=s.til?[1,1,.85]:[1,.78,.4];bb.add(s.x,y,s.y,.9,.9,g,1,.55);bb.add(s.x,y,s.y,.2,.2,[.95,1,1],1,1.6);dd.add(s.x,.04,s.y,.55,0,g,5,.4,t);light(s.x,y,s.y,0xffc060,2.5);if(Math.random()<.2)part.add(s.x+Math.random()*.4-.2,y-Math.random()*.5,s.y+Math.random()*.4-.2,g,.05)}
  for(const e of G.foes)if(e.sjael==='hv_svaerm'&&e.hp>0&&naer(e)){bb.add(e.x,1.1,e.y,2.6,2.2,[1,1,1],1,.3);dd.add(e.x,.05,e.y,1.3,0,[1,1,1],5,.45,t);light(e.x,1.2,e.y,0xffffff,5)}}}
