/* Askedyb: det, der gør kampene og verden levende. Filen lægger sig uden om de gamle regler og kan tages ud igen.
   1 store fund      et kort stop, en lyd og en høj stråle, når noget legendarisk falder
   2 tunge slag      dyb lyd, et lille skub til kameraet i slagets retning, og vibration på de telefoner, der kan, og i iPhone-appen
   3 drabsserier     mange drab hurtigt efter hinanden giver fart, lys og flere fund (G.serie)
   4 rivalen         en fjende, der flygter, husker dig og kommer stærkere tilbage (H.rival)
   5 ryddede steder  folk, lys og ild vender tilbage, og der er færre fjender næste gang (H.ryddet)
   6 det uventede    sandstorm, baghold og en købmand, der måske ikke er det (G.uv)
   Ingen af delene åbner et vindue af sig selv. Alle tal står i LIVT. */
const LIVT={
  fund:{stop:.12,slo:.22,hver:4},                                   // sekunder verden står stille, sekunder i langsom tid, og mindst så længe imellem
  slag:{skub:.085,falder:15,tung:1.5,vib:.18},                      // hvor langt kameraet skubbes (felter), hvor hurtigt det er tilbage, hvornår et slag er tungt, tid mellem to rystelser
  serie:{t:3.2,trin:[                                               // sekunder til næste drab, og trinene: [drab, navn, egenskaber]
    [6,'Blodsmag',{ms:6,as:5,mf:15}],[13,'Rasende',{ms:10,as:9,mf:30}],[22,'Ustoppelig',{ms:14,as:13,mf:50}],[35,'Dødens høst',{ms:18,as:18,mf:80}]],
    c:['#ffcf8a','#ff9a4a','#ff5a3a','#d08aff']},
  rival:{fra:3,p:.6,ro:[2,4],ny:5,flugter:2,ved:.24,liv:[.7,.22],skade:[.9,.07],lv:4,flugt:{t:1.5,fart:2.3},foelge:3},   // ro: steder imellem. liv og skade: første gang, og mere for hver gang den er sluppet væk
  ryddet:{drab:3,tilbage:.65,ro:5,lys:.2,hilse:3.4},                 // drab, før et sted tæller, den del af flokkene, der bliver, afstand fra ilden til dem, og hvor meget lysere et frit land bliver
  uventet:{ny:6,p:.5,tid:[14,36],storm:{t:26,flok:8.5,n:5,luft:[.3,.19,.1]},baghold:{n:5,v:.9,r:[2.8,4.4]},aegte:.35}};

DB.opt.vib=true;
/* bruger sine egne tilfældige tal, så resten af banen bliver lagt, som den plejer */
let livFroe=0;const livR=f=>{const r=R;R=rng(((G.seed||1)^0x51f15e)+(livFroe=livFroe+7919|0));try{return f()}finally{R=r}};
const livSted=()=>G.p&&!G.safe&&!G.fosInde&&!G.kz&&!G.F.boss&&!G.F.vogter&&!/^(bane|start|dag|revne|kaempe|camp)$/.test(G.area);

/* starten har sin egen historie, og den stærke helt dér er kun lånt (magt.js) */
const udenFor=()=>G.area==='start'||G.area==='bane'||!!(H&&H.laan);

/* ---------- 1 og 2: vibration, kameraets skub og store fund ---------- */
/* en iPhone kan ikke vibrere fra en hjemmeside, kun i appen. Den siger selv til, om telefonen kan (APP.ryst), for en iPad kan ikke, og så får den slagene som [[ventetid i ms, styrke 0 til 1, tungt],..].
   m er som i navigator.vibrate: millisekunder, eller en række med skiftevis ryst og pause. En række er et stort øjeblik: den kommer altid igennem, og små slag venter, til den er slut. Batterispareren holder pause med det hele.
   Spiller man med en controller, der kan ryste, er det den, der ryster (controller.js), og ikke telefonen på bordet */
const appRyst=()=>!!(window.APP&&window.APP.ryst&&window.appSend),kanVib=()=>appRyst()||typeof navigator!=='undefined'&&typeof navigator.vibrate==='function'&&typeof touch!=='undefined'&&touch;
const rystSlag=m=>{const L=[];let t=0;[].concat(m).forEach((v,i)=>{if(!(i%2))L.push([t,Math.min(1,.35+v/60),v>=24]);t+=v});return L};
let vibT=-9,vibL=0;const vib=m=>{const pk=!!window.padKan&&padKan();if(!pk&&(DB.opt.vib===false||!kanVib())||typeof sparNu==='function'&&sparNu())return;const stor=Array.isArray(m);if(!stor&&G.t>=vibT&&G.t-vibT<vibL)return;vibT=G.t;vibL=Math.max(LIVT.slag.vib,stor?m.reduce((a,b)=>a+b,0)/1000:0);
  try{if(pk)padRyst(rystSlag(m));else if(appRyst())window.appSend({hvad:'ryst',slag:rystSlag(m)}).catch(()=>{});else navigator.vibrate(m)}catch(_){}};
const roligt=()=>!DB.opt.shake||typeof calm!=='undefined'&&calm===true;
let skubK={x:0,y:0,l:0};
function kamSkub(dx,dy,k){const d=Math.hypot(dx,dy);if(d<.01)return;const v=LIVT.slag.skub*k;if(v<skubK.l*.8)return;skubK={x:dx/d*v,y:dy/d*v,l:v}}
/* gfx.js spørger for hvert billede, hvor meget kameraet er skubbet */
window.livKam=dt=>{const s=skubK;if(s.l<.002||roligt())return null;const f=Math.exp(-dt*LIVT.slag.falder);s.x*=f;s.y*=f;s.l*=f;return s};
function tungt(e,k,dx,dy){SFX.tung(k);kamSkub(dx,dy,k);vib(Math.round(9+k*13))}
const hitFoeL=hitFoe;hitFoe=function(e,mul,fx=0,fy=0,o={}){
  if(e.flygter>0)return 0;const f=e.frz||0;e.frz=0;const d=hitFoeL(e,mul,fx,fy,o),hug=e.frz>=.09;e.frz=Math.max(f,e.frz||0);   // e.frz er .09, når slaget var tungt eller kritisk
  if(d&&hug&&!o.ally&&!o.dot){const w=o.w??1,k=.55+(w>=LIVT.slag.tung?.35:0)+(e.boss||e.T.heavy?.3:0);tungt(e,k,fx||e.x-G.p.x,fy||e.y-G.p.y)}
  if(d&&e.rival&&!e.sidste&&e.hp>0&&e.hp<e.max*LIVT.rival.ved)flygt(e);return d};
HOOK.push((t,e)=>{if(!H||!G.p)return;
  if(t==='kill'&&(e.T.heavy||e.el&&e.el!==2)){tungt(e,1.15,e.x-G.p.x,e.y-G.p.y)}
  if(t==='boss')vib([40,50,40,50,90]);if(t==='hurt'&&G.p.hp<S.hp*.35)vib(22);if(t==='die')vib([60,40,120]);if(t==='parry'&&e)vib(16)});

const dropL=drop;drop=function(o,it){const n=G.loot.length;dropL(o,it);const l=G.loot[n];if(l&&l.item&&l.item.k!=='gem'&&l.q>=3&&!udenFor())stort(l,!!o.T)};
/* kampen må holde vejret, når en fjende taber noget stort (drab). Kister, krukker og gaver må aldrig stoppe helten: man løber videre, mens de åbner */
function stort(l,drab){const top=l.q>=4;l.stor=top?2:1;l.hex=parseInt(l.c.slice(1),16);const c=[(l.hex>>16)/255,(l.hex>>8&255)/255,(l.hex&255)/255];ring(l.x,l.y,top?3.2:1.8,c,l.hex,1,top?.7:.45);
  if(!top)return;say(l,'Legendarisk',l.c,25,3.3);burst(l,26,[l.c,'#fff3d0'],3.6,40);if(!every('fund',LIVT.fund.hver))return;
  if(drab){stop=Math.max(stop,LIVT.fund.stop);slo=Math.max(slo,LIVT.fund.slo)}if(!roligt())shake=Math.max(shake,8);vib([24,50,60])}

/* ---------- 3: drabsserier ---------- */
Object.assign(LOOT,{serie1:[{gold:[4,9,.7]},{p:.4,pot:1}],serie2:[{n:2,gold:[4,9,.7]},{p:.3,item:{luck:2}},{p:.15,gem:0}],serie3:[{n:3,gold:[4,9,.7]},{q:[.4,2],item:{luck:2}},{p:.15,rune:1}],serie4:[{n:4,gold:[5,10,.8]},{q:[.2,3,2],item:{luck:2.2},lv:1},{gem:1},{p:.3,rune:1}]});
const baseL=base;base=function(a,f){const g=G.foes&&G.foes.find(e=>e.rival&&e.hp>0&&e.hilst&&!(e.flygter>0));if(g&&H&&H.rival&&H.rival.k&&G.p&&!G.p.dead){H.rival.sidst='gik';H.rival.hvor=AREAS[G.area].n;H.rival.ro=1}
  baseL(a,f);Object.assign(G,{serie:null,uv:null,zk:{},baal:[],baghold:null,handler:null})};
const serieTrin=()=>G.serie?G.serie.trin:0;
const gaveL=window.giftStats;window.giftStats=()=>{const o=gaveL?gaveL():[],n=G.serie?G.serie.trin:0;if(n)o.push(LIVT.serie.trin[n-1][2]);return o};
function drab(e){if(e.genrejst||e.spejl||e.hjaelp||e.selv||udenFor())return;const s=G.serie||(G.serie={n:0,t:0,trin:0}),T=LIVT.serie.trin;s.n++;s.t=LIVT.serie.t;rekord('serie',s.n);
  if(s.trin<T.length&&s.n>=T[s.trin][0]){s.trin++;s.pop=.6;const c=LIVT.serie.c[s.trin-1],h=parseInt(c.slice(1),16);calc();SFX.serie(s.trin);spill(e,'serie'+s.trin,e.lv||G.lv);ring(G.p.x,G.p.y,2+s.trin*.4,[(h>>16)/255,(h>>8&255)/255,(h&255)/255],h,1,.5);burst(G.p,10+s.trin*4,[c,'#fff3d0'],3,40);vib(18)}}
HOOK.push((t,d)=>{const s=G.serie;if(t==='kill')return drab(d);if(t!=='tick'||!s)return;if(s.pop>0)s.pop-=d;if((s.t-=d)<=0||G.p.dead){const n=s.trin;G.serie=null;if(n)calc()}});

/* ---------- 4: rivalen ----------
   H.rival: k slags, n navn, m hvor mange gange den er sluppet væk, v hvor mange gange den har fældet dig, mods det den har lært,
   sidst hvordan det gik ('flugt', 'vandt', 'gik'), hvor stedet, ro hvor mange steder der går, før den kan komme igen. Uden k er der ingen rival lige nu, og bror er navnet på den, du slog ihjel */
const RIVALK=['hurtig','staerk','sej','ild','frost','vamp','lyn','skjold','straale','regn'];
const RIVALO={
  ny:['Så det er dig, de hvisker om dernede. Jeg tager dit hoved med hjem.','Stå stille. Så går det hurtigt.','De andre er bange for dig. Jeg ville se hvorfor.'],
  bror:['Du slog {0} ihjel. Vi lå i samme grav.'],
  flugt:['Kan du huske mig? Jeg kan huske dig.','Det, du skar i mig, er groet skævt sammen. Se selv.','Jeg har øvet mig, siden vi sås.'],
  vandt:['Du lå så stille sidst. Læg dig igen.','Jeg har slået dig ihjel én gang. Det er nemmere anden gang.'],
  gik:['Du gik midt i det hele. Det gør man ikke.','Løb du fra mig? Jeg fandt dig igen.'],
  slut:['Jeg er færdig med at løbe. En af os bliver her.'],
  vaek:['Ikke i dag. Men nu ved jeg, hvordan du slår.','Vi er ikke færdige.','Godt. Jeg kommer igen, når det er mørkt.'],
  sejr:['Læg dig ned. Sådan.','Jeg troede, du var større.'],
  doed:['Husk mit navn. Det er alt.','Så blev det dig. Godt.']};
const rivalSiger=(R_,k,x)=>tale(R_.n,'rival',pick(RIVALO[k]).replace('{0}',x||''),1,1);
function nyRival(){const o=H.rival||{},l=H.lvl;H.rival={k:pick(l<8?['skel','jager','vaern']:l<16?['jager','vaern','brute','cult']:['jager','vaern','brute','golem']),n:pick(ANFN)+' '+pick(ANFT),m:0,v:0,mods:[pick(RIVALK)],sidst:'',hvor:'',bror:o.bror||'',ro:0};return H.rival}
function rivalLaer(){const r=H.rival,L=RIVALK.filter(k=>!r.mods.includes(k));if(r.mods.length<4&&L.length)r.mods.push(pick(L))}
/* stedet: ude i landet et stykke fra porten, nede i jorden i et af rummene længere inde */
const livPlads=(min,start)=>G.land?sted(min,{start}):spots(1)[0];
function stilRival(){if(H.lvl<LIVT.rival.fra||!livSted())return;const V=LIVT.rival;let r=H.rival||(H.rival={ro:0});if(r.ro>0){r.ro--;return}if(R()>V.p)return;const c=livPlads(6,16);if(!c)return;if(!r.k)r=nyRival();
  const lv=G.lv,op=Math.min(r.m,V.lv);G.lv=(G.land?niveau(c,LANDPORT()):lv)+op;try{const e=foe(r.k,c.x,c.y,{el:3,mods:[...r.mods]});e.lv=G.lv;e.rival=1;e.name=r.n;e.hp=e.max*=V.liv[0]+V.liv[1]*r.m;e.dmg*=V.skade[0]+V.skade[1]*r.m;e.sc=(e.sc||1)*(1+.04*r.m);e.sidste=r.m>=V.flugter;e.tint=e.T.tint||[.6,.16,.12,.25+.1*Math.min(3,r.m)]}finally{G.lv=lv}
  if(G.land){c.lv=niveau(c,LANDPORT());G.hs.push(c);ambushAt(c,V.foelge)}}   // nede i jorden står den i et rum, hvor der er nogen i forvejen
function rivalHils(e){const r=H.rival;e.hilst=1;SFX.rival();ring(e.x,e.y,2.6,[1,.2,.12],0xff3020,1,.6);
  if(e.sidste&&r.sidst!=='vandt')rivalSiger(r,'slut');else if(r.sidst)rivalSiger(r,r.sidst);else rivalSiger(r,r.bror?'bror':'ny',r.bror);if(r.m)toast(r.n+' er tilbage',r.m>1?'Stærkere end nogensinde':'Stærkere end sidst','#ff8a6a')}
/* den er ved at dø og stikker af i røg. Den kan ikke rammes imens, så man skal ikke løbe efter den */
function flygt(e){if(e.flygter>0)return;const r=H.rival;e.hp=Math.max(1,e.hp);e.flygter=LIVT.rival.flugt.t;Object.assign(e,{friend:1,frz:0,stag:0,stun:0,slow:0,burn:0,poi:0,wind:0,tele:0,kx:0,ky:0,awake:true});G.shots=G.shots.filter(s=>s.mine);
  r.m++;r.sidst='flugt';r.hvor=AREAS[G.area].n;r.ro=ri(...LIVT.rival.ro);rivalLaer();rivalSiger(r,'vaek');spill(e,'udvalgt',e.lv);gain(NEED(H.lvl)*.06);burst(e,24,['#6a6470','#2c2830'],3.4,40);SFX.crack();toast(r.n+' slap væk','Den har lært dig at kende','#ff8a6a');tael('rivalflugt');persist()}
const slayL=slay;slay=function(e){if(e.rival&&!e.sidste&&!e.gone&&H.rival&&H.rival.k){flygt(e);return}return slayL(e)};
const rolleL=rolle;rolle=function(e,dt){if(!(e.flygter>0))return rolleL(e,dt);const p=G.p;e.flygter-=dt;
  if(e.flygter<=0){e.hp=0;e.gone=1;burst(e,34,['#6a6470','#2c2830','#a02a20'],3.8,50);ring(e.x,e.y,1.8,[.6,.15,.1],0xff3020,6,.5);SFX.dash();return true}
  const a=Math.atan2(e.y-p.y,e.x-p.x);let b=a,bs=-9;for(let i=0;i<12;i++){const q=i/12*TAU;let l=0;while(l<3.2&&open(e.x+Math.cos(q)*(l+.7),e.y+Math.sin(q)*(l+.7)))l+=.8;const s=l*.6+Math.cos(q-a)*1.5;if(s>bs){bs=s;b=q}}
  move(e,Math.cos(b),Math.sin(b),dt*Math.max(1,LIVT.rival.flugt.fart*2.4/e.spd));if(every('roeg',.05))burst(e,3,['#6a6470','#2c2830'],1,20);return true};
HOOK.push((t,d)=>{if(!H)return;const r=H.rival;
  if(t==='tick'){for(const e of G.foes)if(e.rival&&!e.hilst&&e.awake&&e.hp>0&&r&&r.k&&dist(e,G.p)<9)rivalHils(e);return}
  if(t==='die'&&r&&r.k&&G.foes.some(e=>e.rival&&e.hp>0&&e.hilst&&dist(e,G.p)<13)){r.v++;r.sidst='vandt';r.hvor=AREAS[G.area].n;r.ro=1;rivalSiger(r,'sejr');return}
  if(t==='kill'&&d.rival&&r&&r.k){rivalSiger(r,'doed');drop(d,{item:makeItem((d.lv||G.lv)+1,{q:4})});spill(d,'haendelse',d.lv);slo=Math.max(slo,.35);toast(r.n+' er besejret','Den kommer ikke igen','#ffd75e');H.rivaler=(H.rivaler||0)+1;H.rival={ro:LIVT.rival.ny,bror:r.n};tael('rival');persist()}});

/* ---------- 5: ryddede steder ----------
   H.ryddet[land][plet] er det felt, folk har tændt ild på. En plet er en af de store lysninger i LAND. Bosser, der er faldet, giver lys og folk i deres egne ruiner */
Object.assign(PPL,{beboer:{n:'Hjemvendt',look:'cult',tint:[.45,.38,.28,.8]},handler:{n:'Omrejsende købmand',look:'cult',tint:[.32,.2,.42,.85]}});
const BEBO={maend:['Birk','Egil','Hakon','Kjeld','Laust','Njal','Palle','Svend','Ulf'],gave:'Her. Det er ikke meget. Det er dit alligevel.',
  navne:['Asta','Birk','Bolette','Egil','Fie','Gudrun','Hakon','Ingrid','Jorun','Kjeld','Laust','Merete','Njal','Oda','Palle','Karoline','Svend','Thyra','Ulf','Vibe'],
  hej:['Der er du!','Godt at se dig.','Kom og få varmen.','Pas på dig selv.','Det er den, der ryddede her!'],
  ord:['Vi gik herfra med det, vi kunne bære. Nu bærer vi det hjem igen.','I går var her kun knogler. I dag er her suppe.','Børnene tør sove igen. Det gør jeg også næsten.','Vi har tændt ild. Kan den ses langt væk? Godt. Så ved de, at vi er her.','Min far er begravet lige derovre. Han blev liggende denne gang.','Man glemmer, hvordan stilhed lyder. Den er god.','Der kommer stadig nogle af dem om natten. Men de er færre.','Jeg så dig slås. Jeg stod bag en sten. Jeg kommer til at fortælle det bedre, end det var.'],
  ruin:['Vi samler brædder og sten. Det kan blive til et tag inden vinteren.','Her stinker stadig af ham. Men døren er åben.','Vi troede, stedet var tabt. Det var det også.'],
  rival:'{0} gik forbi i nat. Den spurgte efter dig.'};
const pletAf=o=>{let b=null,m=1e9;for(const r of G.rooms)if(r.z){const d=dist(r.z,o)-r.z.r;if(d<m){m=d;b=r.z}}return m<((LAND[G.area]||{}).form?12:2.5)?b:null};
const ryddet=(a=G.area)=>(H.ryddet&&H.ryddet[a])||{},friAndel=(a=G.area)=>LAND[a]?Object.keys(ryddet(a)).length/LAND[a].pletter.length:0;
const fire4=(x,y)=>[[0,0],[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]].every(([i,j])=>open(x+i,y+j));
/* en ild, et par lys, et telt eller en bænk, og en eller to, der er kommet hjem */
function lejrplads(c,i,o={}){const P=(m,x,y,q={})=>G.props.push({m,x,y,r:R()*6,...q}),optaget=(x,y)=>[...G.chests,...G.shrines,...(G.gates||[]),...G.things,...G.npcs,G.way,G.start].some(q=>q&&dist(q,{x,y})<1.1)||!fire4(x,y);
  G.pots=G.pots.filter(q=>dist(q,c)>2.4);G.g[(c.y|0)*N+(c.x|0)]=2;P('brazier',c.x,c.y,{r:0});G.lamps.push({x:c.x,y:c.y});G.lights.push({x:c.x,y:c.y,r:8.5,i:1.25,c:'warm'});G.baal.push({x:c.x,y:c.y,ild:1});
  let n=0,telt=0;const a0=R()*TAU;for(let k=0;k<7;k++){const a=a0+k/7*TAU,r=k%2?1.9:2.5,x=(c.x+Math.cos(a)*r|0)+.5,y=(c.y+Math.sin(a)*r|0)+.5;if(optaget(x,y))continue;
    if(k%2&&n<(o.folk||2)){const f=npcAt('beboer',x,y,'enc',o.sub||'Kommet hjem');n++;f.n=BEBO.navne[(i*5+n*3+G.area.length*7)%BEBO.navne.length];f.look=BEBO.maend.includes(f.n)?'cult':'witch';f.tint=[.3+(i+n)%3*.1,.26+(i*2+n)%4*.06,.2+(i+n)%2*.14,.8];f.a=Math.atan2(c.y-y,c.x-x);f.enc=()=>beboer(f,o);if(n===2)f.gaar={x0:x,y0:y,mx:c.x,my:c.y,a,t:rnd(2,5)}}
    else if(!telt&&!(k%2)&&fire4(x+Math.cos(a)*.6,y+Math.sin(a)*.6)&&!o.inde){telt=1;G.g[(y|0)*N+(x|0)]=2;P('tent',x,y,{r:Math.atan2(c.x-x,c.y-y),s:.9})}
    else if(!(k%2)){P(k%4?'candles':'bench',x,y,{r:a});if(k%4){G.lamps.push({x,y,s:.3,h:.36});G.lights.push({x,y,r:3,i:.8,c:'warm'})}}}return n}
function beboer(n,o){const r=H.rival;if(!G.gaveUv&&!n.gav&&!o.givet){G.gaveUv=n.gav=o.givet=1;if(H.pots<potMax()){H.pots++;SFX.pot();toast('','+1 eliksir','#7dffb0')}else{drop(n,{gold:Math.round(rnd(8,16)*(1+G.lv*.8))});SFX.gold()}return tale(n.n,'beboer',BEBO.gave,1)}
  if(r&&r.k&&r.sidst&&R()<.35)return tale(n.n,'beboer',BEBO.rival.replace('{0}',r.n),1);const S=G.beboS=G.beboS||[],L=o.ruin&&R()<.5?BEBO.ruin:BEBO.ord,t=pick(L.filter(s=>!S.slice(-Math.min(5,L.length-1)).includes(s)));S.push(t);tale(n.n,'beboer',t,1)}   // to naboer siger ikke det samme
function rydFolk(){const D=ryddet(),L=LAND[G.area];let i=0;for(const k in D){const r=G.rooms[+k],z=r&&r.z;if(!z)continue;let c={x:D[k][0]+.5,y:D[k][1]+.5};if(!fire4(c.x,c.y)||[...G.chests,...G.shrines,...G.gates,...G.plads,...G.hs,...G.npcs].some(q=>dist(q,c)<2.2))c=sted(3,{z,start:4});
    const bort=new Set();G.flokke=G.flokke.filter(f=>{if(pletAf(f)!==z)return true;const ud=R()>LIVT.ryddet.tilbage||c&&dist(f,c)<LIVT.ryddet.ro;if(ud)for(const e of f.foes||[])bort.add(e);return!ud});G.foes=G.foes.filter(e=>!bort.has(e)&&!(c&&!e.rival&&!e.sjael&&!e.bounty&&!e.boss&&!e.passive&&!e.navn&&dist(e,c)<4));if(c)lejrplads(c,i);i++}
  G.nFoes=G.foes.length;
  for(const q of G.gates){const b=AREAS[q.til]&&AREAS[q.til].boss;if(q.ud||q.skjult||!b||!H.boss[b])continue;for(const s of[-2.6,2.6]){const x=q.x+s,y=q.y+1.4;if(!fire4(x,y))continue;G.props.push({m:'candles',x,y,r:s});G.lamps.push({x,y,s:.4,h:.36});G.lights.push({x,y,r:4.5,i:1,c:'warm'})}}}
/* ruiner, hvis herre er faldet: ild ved indgangen og lys i halvdelen af rummene */
function ruinFolk(){const b=AREAS[G.area].boss;if(!b||!H.boss[b]||G.F.boss||!G.rooms.length||G.land)return;const s=G.start,r=G.rooms[0];let c=null,m=1e9;for(let y=r.y+1;y<r.y+r.h-1;y++)for(let x=r.x+1;x<r.x+r.w-1;x++){const q={x:x+.5,y:y+.5},d=Math.abs(dist(q,s)-2.8);if(d<m&&fire4(q.x,q.y)&&[...(G.gates||[]),...G.chests,...G.things,...G.npcs,...G.shrines].every(o=>dist(o,q)>1.9)){m=d;c=q}}
  if(c&&m<1.6&&!G.foes.some(e=>dist(e,c)<6))lejrplads(c,G.f,{ruin:1,inde:1,folk:G.f%2?1:2,sub:'Bygger op igen'});
  G.rooms.forEach((r,i)=>{if(!i||r.last||R()<.5)return;for(let k=0;k<3;k++){const x=rnd(r.x+.8,r.x+r.w-.8),y=rnd(r.y+.8,r.y+r.h-.8);if(!open(x,y))continue;G.props.push({m:'candles',x,y,r:R()*6});G.lamps.push({x,y,s:.3,h:.36});G.lights.push({x,y,r:3.6,i:.85,c:'warm'})}})}
/* et sted er frit, når der er fældet nogen på det, og ingen er tilbage */
function rydTjek(e){const z=pletAf(e);if(!z||ryddet()[z.i])return;const k=G.zk[z.i]=(G.zk[z.i]||0)+1;if(k<LIVT.ryddet.drab||G.foes.some(q=>q!==e&&q.hp>0&&!q.friend&&!q.nat&&dist(q,z)<z.r+1.5&&pletAf(q)===z))return;
  const c=livR(()=>sted(3,{z,start:4}))||{x:e.x,y:e.y},A=(H.ryddet=H.ryddet||{})[G.area]=ryddet();A[z.i]=[c.x|0,c.y|0];G.flokke=G.flokke.filter(f=>pletAf(f)!==z);const n=Object.keys(A).length,alle=LAND[G.area].pletter.length;
  G.baal.push({x:c.x,y:c.y,ild:1,t:0});G.lamps.push({x:c.x,y:c.y,h:.12});ring(c.x,c.y,3,[1,.72,.35],0xffb060,1,.9);SFX.frit();
  if(n<alle)besked(AREAS[G.area].n,n+' af '+alle+' steder er fri','#ffd98a',0,1);else{toast(AREAS[G.area].n+' er fri','Folk er på vej hjem','#ffd98a');spill(e,'haendelse',G.lv+1);gain(NEED(H.lvl)*.15)}
  if(n===1)later(1.4,()=>tale('','','Bag dig bliver der tændt en ild. Nogen har holdt øje med dig.'));calc();persist()}
/* et land, der er ved at være frit, er en smule lysere */
let sandK=0;const lysL=window.lysNu;window.lysNu=dt=>{const Y=lysL?lysL(dt):null;if(!Y||!H||!G.land){sandK=0;return Y}const k=1+LIVT.ryddet.lys*friAndel();sandK+=((vejret()==='storm'?1:0)-sandK)*(1-Math.exp(-dt*.9));if(k===1&&sandK<.01)return Y;
  // luften i en sandstorm er gul, uanset hvilken farve tågen ellers har i landet (gfx.js blander luft ind)
  const s=sandK,L=LIVT.uventet.storm.luft;return{...Y,amb:Y.amb.map((v,i)=>v*(i===2?1+(k-1)*.6:k)*(1+([1.5,1.12,.78][i]-1)*s)),luft:s<.01?null:[...L,s]}};
/* de hjemvendte hilser og går lidt omkring ilden */
function folkTik(dt){const p=G.p;for(const n of G.npcs){if(n.id!=='beboer'&&!n.aegte)continue;const d=dist(n,p);if(d<LIVT.ryddet.hilse&&!n.hejst&&!p.dead&&!G.foes.some(e=>e.hp>0&&e.awake&&dist(e,p)<8)){n.hejst=1;if(n.aegte||every('hej',2.5)){const s=n.aegte?HANDLERORD[0]:pick(BEBO.hej);say(n,s,'#ffe2b0',16,2.5);if(window.sigHoejt&&!tales.length)sigHoejt(n,s)}}
    const g=n.gaar;if(d<2.6){n.a=Math.atan2(p.y-n.y,p.x-n.x);n.mv=0;continue}if(!g)continue;if((g.t-=dt)>0){n.mv=0;continue}if(!g.til){const a=g.a+=rnd(.7,1.4)*(R()<.5?-1:1),x=g.mx+Math.cos(a)*2,y=g.my+Math.sin(a)*2;if(!open(x,y)||!walkable(n,{x,y})){g.t=1;continue}g.til={x,y}}
    const q=dist(n,g.til);if(q<.1){g.til=null;g.t=rnd(3,8);n.mv=0;n.a=Math.atan2(g.my-n.y,g.mx-n.x);continue}const v=1.1*dt;n.a=Math.atan2(g.til.y-n.y,g.til.x-n.x);n.x+=(g.til.x-n.x)/q*Math.min(q,v);n.y+=(g.til.y-n.y)/q*Math.min(q,v);n.mv=.5;n.walk+=dt*3.4}}

/* ---------- 6: det uventede ---------- */
VEJR.storm={n:'Sandstorm',t:'Ingen kan se langt. Heller ikke dem',c:'#e8c48a',syn:.42,fart:.92,amb:.92,fog:2.6,maane:.6,taage:2.9,ned:5};
VEJR.snestorm={n:'Snestorm',t:'Ingen kan se langt. Heller ikke dem',c:'#e6f2ff',syn:.42,fart:.86,sne:1,amb:1.1,fog:2.4,maane:.6,taage:2.6,ned:1};
if(typeof VEJRLYD!=='undefined'){VEJRLYD.storm={storm:.9,vind:.6};VEJRLYD.snestorm={storm:.9,vind:.5}}
const uvRo=()=>{const p=G.p;return G.mode==='play'&&!p.dead&&!G.boss&&!G.hold&&!(G.ritual&&G.ritual.paa)&&!(G.valgsted&&dist(G.valgsted,p)<9)&&!(G.gates||[]).some(q=>dist(q,p)<4.5)&&!G.foes.some(e=>e.hp>0&&e.awake&&!e.passive&&dist(e,p)<8)};
const UVENTET={
  storm:{ok:()=>G.land&&ude()&&/^(mark|slagge|kyst|vidde)$/.test(G.area),f(){const V=LIVT.uventet.storm,k=G.area==='vidde'?'snestorm':'storm';himmel[G.area]={k,t:V.t};G.syn=VEJR[k].syn;calc();sigVejr();SFX.vindstoed();G.uv={k:'storm',t:V.flok,trin:1}}},
  baghold:{ok:()=>H.lvl>1,f(){const p=G.p,V=LIVT.uventet.baghold,L=[];for(let i=0,k=0;i<V.n+(G.lv>8?2:0)&&k<60;k++){const a=(i+k*.37)/V.n*TAU+rnd(-.4,.4),r=rnd(V.r[0]-Math.min(1.2,k*.03),V.r[1]),x=p.x+Math.cos(a)*r,y=p.y+Math.sin(a)*r;if(!open(x,y)||!walkable(p,{x,y}))continue;const e=foe(pick(G.F.mix.filter(m=>!FOES[m].heavy)),x,y,{awake:1,born:V.v+i*.07,el:i===0&&G.lv>2});if(G.land)e.lv=niveau(e,LANDPORT());L.push(e);burst(e,12,['#8d8478','#5a544c'],2.4,20);i++}
    if(!L.length)return;G.baghold=L;SFX.roar();shake=Math.max(shake,8);toast('Baghold','De lå og ventede på dig','#ff8a6a')}}};
function uventet(){if(!livSted()||H.lvl<2||nyHelt()&&H.lvl<LIVT.uventet.ny||R()>LIVT.uventet.p)return;if(G.land&&R()<.34)return handler();const L=Object.keys(UVENTET).filter(k=>UVENTET[k].ok());if(L.length)G.uv={k:pick(L),t:rnd(...LIVT.uventet.tid)}}
/* en købmand midt ude i ingenting. Den ægte har varmt lys og kalder på en. Den falske siger ingenting, og hans lys er koldt */
const HANDLERORD=['Varer! Ærlige varer!','Ikke nu. Du har selskab.','Kom nærmere. Jeg har kun én vare. Det er dig.','Alt er til salg. Også dig.','Du spurgte ikke, hvad det koster.'];
function handler(){const c=livPlads(5,11);if(!c)return;const aegte=!!H.falsk&&R()<LIVT.uventet.aegte,n=npcAt('handler',c.x,c.y,'enc','Se varerne');n.aegte=aegte;G.handler=n;if(G.land)G.hs.push(c);G.pots=G.pots.filter(q=>dist(q,c)>1.8);
  for(const[m,i,j]of[['kasse',1,0],['toende',0,-1]])if(open(c.x+i,c.y+j)){G.g[(c.y+j|0)*N+(c.x+i|0)]=2;G.props.push({m,x:c.x+i,y:c.y+j,r:i,s:.9})}
  const x=c.x-.8,y=c.y+.5;G.props.push({m:'candles',x,y,r:0});G.lamps.push({x,y,s:.4,h:.36,cold:!aegte});G.lights.push({x,y,r:5,i:1.1,c:aegte?'warm':'cold'});G.foes=G.foes.filter(e=>e.rival||e.sjael||e.bounty||e.boss||dist(e,c)>5);
  n.enc=()=>{if(G.foes.some(e=>e.hp>0&&e.awake&&dist(e,n)<7))return tale(n.n,'handler',HANDLERORD[1],1);if(aegte){shop();return}if(n.falder)return;n.falder=1;tale(n.n,'handler',pick(HANDLERORD.slice(2)),1);later(.9,()=>falsk(n),1)}}
function falsk(n){if(!G.npcs.includes(n))return;G.npcs=G.npcs.filter(q=>q!==n);H.falsk=(H.falsk||0)+1;const lv=G.lv;G.lv=G.land?niveau(n,LANDPORT()):lv;try{const e=foe(H.lvl<8?'jager':pick(['jager','brute','aander']),n.x,n.y,{el:3,awake:1,born:.25});e.name='Den falske købmand';e.lv=G.lv;e.falsk=1;e.tint=[.5,.2,.7,.4]}finally{G.lv=lv}
  ambush(n,2);burst(n,26,['#8a4dff','#2c2830'],3.6,50);ring(n.x,n.y,2.6,[.6,.25,1],0x8a4dff,6,.6);shake=Math.max(shake,9);G.lamps=G.lamps.filter(l=>dist(l,n)>1.4)}
function uvTik(d){const u=G.uv;if(u&&!(G.p&&G.p.fisk)&&(u.t-=d)<=0){if(!u.trin){if(uvRo()){G.uv=null;UVENTET[u.k].f();H.uv=(H.uv||0)+1}}
    else if(u.trin===1){const p=G.p,V=LIVT.uventet.storm;u.trin=2;u.t=V.t-V.flok;if(!G.boss&&!p.dead){let n=0;const a0=R()*TAU;for(let k=0;k<90&&n<V.n;k++){const w=k<30?.7:3.2,a=a0+rnd(-w,w),r=rnd(k<60?4.8:3,7),x=p.x+Math.cos(a)*r,y=p.y+Math.sin(a)*r;if(!open(x,y))continue;const e=foe(pick(G.F.mix.filter(m=>!FOES[m].heavy)),x,y,{awake:1,born:.4+n*.12,el:n===0&&G.lv>1});e.lv=niveau(e,LANDPORT());n++}if(n){SFX.roar();toast('Noget kommer ud af stormen','','#ff9a7a')}}}
    else{G.uv=null;const p=G.p;let c=null;for(let k=0;k<60&&!c;k++){const a=R()*TAU,r=rnd(2.4,6),q={x:(p.x+Math.cos(a)*r|0)+.5,y:(p.y+Math.sin(a)*r|0)+.5};if(fire4(q.x,q.y)&&walkable(p,q))c=q}if(c){G.chests.push({x:c.x,y:c.y,open:0,r:R()*3});ring(c.x,c.y,2,[1,.8,.45],0xffc870,1,.8);burst(c,16,['#e8c48a','#b89a6a'],2.4,20);toast('Stormen lægger sig','Den har gravet noget frem','#ffd98a')}else toast('Stormen lægger sig','','#ffd98a')}}
  const B=G.baghold;if(B&&!G.p.dead&&!B.some(e=>e.hp>0&&!e.gone)){G.baghold=null;spill(B[B.length-1],'haendelse',G.lv);toast('Du brød bagholdet','','#ffd75e')}}

/* ---------- Samlet ---------- */
HOOK.push((t,d)=>{if(!H)return;
  if(t==='build'){G.gaveUv=0;if(!livSted())return;livR(()=>{if(G.land)rydFolk();else ruinFolk();stilRival();uventet()});return}
  if(t==='tick'&&G.mode==='play'&&!G.safe){folkTik(d);uvTik(d);for(const b of G.baal)if(b.t!==undefined&&b.t<9)b.t+=d;return}
  if(t==='kill'){if(G.land&&livSted())rydTjek(d);if(d.falsk){spill(d,'haendelse',d.lv);spill(d,'haendelse',d.lv);toast('Den falske købmand er faldet','Varerne var ægte nok','#ffd75e');tael('falsk')}}});

/* lys og stråler. gfx.js kalder denne for hvert billede med sine tegnere: bb står op, dd ligger ned, db er skygger, part er gnister */
window.livTegn=(X,t)=>{const{bb,dd,part,light,col}=X,p=G.p;
  for(const l of G.loot)if(l.stor){const c=col(l.c),s=Math.min(1,l.t/.22),q=Math.exp(-l.t*1.5),top=l.stor>1,h=(top?4.6:2.9)*s;bb.add(l.x,h,l.y,(top?.62:.46)+q*.6,h,c,2,(top?1.15:.7)+q*1.5,l.x);if(top){bb.add(l.x,h*.8,l.y,.2+q*.3,h*.8,[1,.94,.8],2,.8+q,l.y);dd.add(l.x,.04,l.y,1.1+q*1.4,0,c,4,.55+q,t*.2);dd.add(l.x,.05,l.y,.8+.08*Math.sin(t*3),0,c,5,.7,l.x);if(Math.random()<.5)part.add(l.x+Math.random()*1.2-.6,Math.random()*4,l.y+Math.random()*1.2-.6,c,.09)}light(l.x,1.5,l.y,l.hex,(top?8:4)+q*(top?12:7))}
  const s=G.serie;if(s&&s.trin&&!p.dead){const n=s.trin,h=LIVT.serie.c[n-1],c=col(h),k=Math.min(1,s.t*1.6),u=1+(s.pop>0?s.pop:0);dd.add(p.x,.05,p.y,(1.05+n*.12)*u,0,c,4,(.3+n*.12)*k,t*.6);bb.add(p.x,.5,p.y,1.2+n*.12,1.1+n*.1,c,1,(.12+n*.05)*k*u);light(p.x,1.1,p.y,parseInt(h.slice(1),16),(3+n*2.2)*k*u);const m=p.mv?.5+n*.12:.12+n*.06;if(Math.random()<m)part.add(p.x+Math.random()*.7-.35,Math.random()*1.5,p.y+Math.random()*.7-.35,c,.08)}
  for(const e of G.foes)if(e.rival&&e.born<=0){dd.add(e.x,.045,e.y,1.75,0,[1,.12,.08],4,.55+.15*Math.sin(t*5),t*.3);light(e.x,1.6,e.y,0xff2a18,5);if(Math.random()<.35)part.add(e.x+Math.random()*.8-.4,Math.random()*2,e.y+Math.random()*.8-.4,[1,.16,.08],.08)}
  for(const b of G.baal){const k=b.t===undefined?1:Math.min(1,b.t);if(b.t!==undefined)bb.add(b.x,.35,b.y,.5*k,.8*k,[1,.5,.16],0,1.1,b.x);light(b.x,1.3,b.y,0xff9a4a,(8+Math.sin(t*9+b.x)*.8)*k)}};
/* knappen under Styring. Den er der kun på telefoner, der kan vibrere */
const optL=window.styrOpt;window.styrOpt=()=>(optL?optL():'')+(kanVib()?`<button class="tog${DB.opt.vib===false?'':' on'}" data-tog="vib" role="switch" aria-checked="${DB.opt.vib!==false}">Vibration ved store slag<i></i></button>${sparNu()&&DB.opt.vib!==false?'<p class="hint">Holder pause, mens batterispareren er tændt.</p>':''}`:'');
/* tælleren under Dybderus: hvor mange drab, og hvor længe der er til det næste */
window.livHud=set=>{const s=G.serie,n=s&&s.n>=3?s.n:0;set('serie',n+'.'+(s?s.trin:0),()=>{const e=document.getElementById('serie');e.hidden=!n;if(!n)return;const T=LIVT.serie.trin[s.trin-1];e.style.color=T?LIVT.serie.c[s.trin-1]:'#d9cfc0';e.querySelector('b').textContent=n+' drab';e.querySelector('span').textContent=T?T[1]:'';if(s.pop>0){e.classList.remove('pop');void e.offsetWidth;e.classList.add('pop')}});if(n)document.getElementById('serieT').style.transform=`scaleX(${clamp(s.t/LIVT.serie.t,0,1)})`};
