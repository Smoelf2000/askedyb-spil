/* DREADKNELL: tre legendariske kræfter mere til hver helt. De gør ikke tallene højere, de laver om på, hvordan en evne bruges.
   Tallene står i KRAFT, teksterne i POW, tingene i UNI og hvilken evne en kraft hører til i POWSK. 'vaern_knight' er Gravridderens forsvar, som alle riddere har.
   Filen lægger sig uden om funktionerne i game.js, kamp.js, evner.js, klassevner.js og nyeklasser.js og gør intet uden kraften. Regler: tools/t-kraefter.js. */
const KRAFT={
  sidder:{max:12,t:7,mul:.55},                       // dolke, der sidder i en fjende: højst, sekunder, og hvad hver er værd, når de rives ud
  retur:{t:3,fra:.45,mul:.8},                       // tid til at springe tilbage, hvor tidligt, og bragets del af springets skade
  skjul:{t:2.5,mul:3},                              // sekunder i skyggen, og det første slag
  mur:{max:8,mul:.9,pr:.55,r:2.6,rpr:.22},          // braget: grundskade, mere pr. gemt slag, radius
  plov:{mur:1.1,kast:.35,fart:11},                  // knust mod en mur, ellers kastet, som del af stormløbets skade
  evigild:{l:.7,r:.04,vokser:1.5,naer:1.4},         // sekunder og størrelse pr. slag, største størrelse, og hvor tæt på ilden den ramte skal stå
  isild:{r:2.1,mul:.5,max:3},                       // isens brag, og højst så mange pr. kugle
  rytter:{stun:.9},prisme:{v:.3,mul:.4},
  horn:{r:8,mul:1},krog:{til:1.3,stun:.8},laenke:{del:.5,max:5},
  snor:{hver:.3,r:7,b:.42,mul:.18,slow:.5,rest:4,max:5},venter:{hver:.5,max:5,smal:.75},bytte:{r:10,hver:1.3,mul:.7}};
Object.assign(POW,{
  sidder:'Dolkene bliver siddende i fjenderne. Rammer du med noget andet, bliver de alle revet ud på én gang.',
  retur:'Du kan springe tilbage til det sted, du kom fra, hvis du bruger evnen igen inden for tre sekunder.',
  skjul:'Novaen skjuler dig i to et halvt sekund. Dit første slag bryder skyggen og rammer tre gange så hårdt. Bosser ser dig stadig.',
  mur:'Muren gemmer hvert slag, den tager. Når du sænker skjoldet, slår den dem alle tilbage i ét brag.',
  plov:'Du skubber fjenderne foran dig og kaster dem til sidst. Står der en mur, bliver de knust mod den.',
  evigild:'Ilden går ikke ud, så længe du bliver ved med at slå, og den vokser for hvert slag.',
  isild:'Rammer ildkuglen en kold eller frossen fjende, springer isen og river alle omkring den.',
  rytter:'Du rider selv på meteoren. Intet kan ramme dig, før du lander sammen med den.',
  prisme:'Hvert skud, der flyver gennem isen, deler sig i tre.',
  horn:'Rammer du en fjende, springer alle dine faldne hen til den og slår med det samme.',
  krog:'Spyddet har modhager og river alle, det rammer, ind til dig.',
  laenke:'Forbandede fjender er lænket sammen. Rammer du én, mærker de andre det halve.',
  snor:'Der løber et lyn mellem dine fælder, også lige efter at de er klappet. Det brænder alle, der går igennem.',
  venter:'Står du stille, får viften en pil mere for hvert halve sekund, op til fem.',
  bytte:'Jagten udpeger ét bytte, som falken bliver ved med at slå ned på. Fælder du det, begynder jagten forfra.'});
Object.assign(POWSK,{sidder:'knives',retur:'leap',skjul:'nova',mur:'vaern_knight',plov:'charge',evigild:'holy',isild:'ball',rytter:'meteor',prisme:'prison',horn:'draen',krog:'spyd',laenke:'forband',snor:'faelde',venter:'multi',bytte:'jagt'});
UNI.push(
  {k:'w',c:'blade',n:'De, der bliver siddende',s:{dmg:7,ed:30,as:8,crit:5},pw:'sidder',lv:6},{k:'r',n:'Vejen tilbage',s:{ed:18,ms:5,cdr:7},pw:'retur',lv:10},{k:'a',n:'Kåben, ingen så',s:{arm:34,hp:55,dodge:6,cdm:20},pw:'skjul',lv:14},
  {k:'h',n:'Vædderens pande',s:{arm:20,hp:50,str:7},pw:'plov',lv:6},{k:'a',n:'Muren, der husker',s:{arm:52,hp:65,vit:8},pw:'mur',lv:10},{k:'w',c:'heavy',n:'Ilden, der ikke sover',s:{dmg:13,ed:46,as:10,burn:20},pw:'evigild',lv:14},
  {k:'w',c:'staff',n:'Gnisten i isen',s:{dmg:7,ed:30,ene:9,crit:5},pw:'isild',lv:6},{k:'r',n:'Det brudte lys',s:{ed:18,mp:24,cdr:7},pw:'prisme',lv:10},{k:'b',n:'Stjernerytterens støvler',s:{arm:20,ms:13,cdr:8,hp:40},pw:'rytter',lv:14},
  {k:'b',n:'Lænkede skridt',s:{arm:14,ms:10,ene:8,hp:35},pw:'laenke',lv:6},{k:'w',c:'scythe',n:'Krogen fra graven',s:{dmg:9,ed:38,ene:11,leech:2},pw:'krog',lv:10},{k:'m',n:'Hornet, de døde hører',s:{ed:20,fg:22,hp:45},pw:'horn',lv:14},
  {k:'w',c:'bow',n:'Den summende streng',s:{dmg:7,ed:30,dex:9,cdr:6},pw:'snor',lv:6},{k:'a',n:'Den, der venter',s:{arm:28,hp:50,crit:5,dodge:5},pw:'venter',lv:10},{k:'r',n:'Byttets navn',s:{ed:20,crit:6,fg:18},pw:'bytte',lv:14});

const harK=k=>!!(S&&S.pw&&S.pw.has(k));
/* et slag, helten selv slår: ikke ild, der brænder, ikke hjælpere og ikke en flade på jorden */
const egetSlag=o=>!o.ally&&!o.dot&&!o.nob&&!o.delt;
let dolkNu=0;                                         // et brag fra en dolk må ikke rive de andre dolke ud

/* ---------- Skyggevæver ---------- */
const fanLeg=fan;fan=(o,a,n,k,m,x)=>{const i=G.shots.length;fanLeg(o,a,n,k,m,x);
  if(k.id==='knives'&&harK('sidder'))for(const s of G.shots.slice(i))s.ved=(f,q)=>{if(f.hp<=0)return;f.dolke=Math.min(KRAFT.sidder.max,(f.dolke||0)+1);f.dolkM=q.mul;f.dolkT=G.t+KRAFT.sidder.t}};
const popLeg=pop;pop=(e,s)=>{dolkNu++;try{popLeg(e,s)}finally{dolkNu--}};
function rivUd(e){const n=e.dolke,m=e.dolkM;e.dolke=0;if(!n||e.dolkT<G.t||e.hp<=0)return;const a=vinkel(G.p,e);burst(e,6+n,[C.col,'#fff',...e.T.gore],5,60);say(e,n+' dolke','#c79bff',19,2.7);SFX.crack();dolkNu++;try{hitFoe(e,m*KRAFT.sidder.mul*n,Math.cos(a)*.4,Math.sin(a)*.4,{w:1+n*.25})}finally{dolkNu--}}
const landedLeg=landed;landed=(k,m,fell)=>{landedLeg(k,m,fell);const p=G.p;if(p.sprFra){const z={x:p.sprFra.x,y:p.sprFra.y,r:.8,l:KRAFT.retur.t,m:KRAFT.retur.t,own:1,tavs:1,d:5,a:.6,c:C.fxc,lc:C.lc};G.zones.push(z);p.retur={z,k,m,fri:p.cds[k.id]<.3,cd:p.sprFra.cd,t:G.t};p.sprFra=null;p.cds[k.id]=KRAFT.retur.fra}};
/* springet hjem. Ventetiden begynder først her, eller når tiden er gået */
function hjemSpring(){const p=G.p,q=p.retur,z=q.z;p.retur=null;z.l=0;G.fx.push({bolt:1,x:p.x,y:p.y,x2:z.x,y2:z.y,l:.28,sd:3,c3:C.fxc,lc:C.lc});burst(p,12,C.col,3);if(open(z.x,z.y)){p.x=z.x;p.y=z.y}p.atk=p.cdm=.3;p.n++;p.swing=1;p.hitDone=1;SFX.spin();wave(p,q.k.r,q.m*KRAFT.retur.mul,{w:1.6});returCd(q)}
function returCd(q){const p=G.p;p.cds.leap=q.fri?.12:Math.max(.12,q.cd-(G.t-q.t));p.cdMax=p.cdMax||{};p.cdMax.leap=q.cd}
const skjult=()=>G.p&&G.p.skjul>G.t;
const thinkLeg=think;think=(e,dt)=>{if(skjult()&&!e.boss&&!e.kz&&!G.allies.some(a=>a.hp>0&&dist(a,e)<4)){e.stun=Math.max(e.stun,dt*1.5);e.wind=0;e.tele=0}return thinkLeg(e,dt)};

/* ---------- Gravridder ---------- */
const parryLeg=parry;parry=(d,from)=>{const r=parryLeg(d,from),p=G.p;if(d>0&&H.cls==='knight'&&harK('mur')){p.murN=Math.min(KRAFT.mur.max,(p.murN||0)+1);ring(p.x,p.y,1+p.murN*.12,C.fxc,C.lc,1,.25)}return r};
function murSlip(){const p=G.p,K=KRAFT.mur,n=p.murN;p.murN=0;if(p.dead)return;shake=Math.max(shake,6+n);wave(p,K.r+K.rpr*n,K.mul+K.pr*n,{w:3,stun:.5});say(p,n>1?n+' slag tilbage':'Slaget tilbage','#ffd75e',19,2.5)}
/* alle, stormløbet har ramt, bliver foran skjoldet. Bosser og de tunge kan ikke flyttes */
function plovTid(p){const c=Math.cos(p.da),s=Math.sin(p.da);for(const e of p.charge.hit)if(e.hp>0&&!e.boss&&!e.kz&&!e.T.heavy){const L=p.plov||(p.plov=new Map());if(!L.has(e))L.set(e,clamp(-(e.x-p.x)*s+(e.y-p.y)*c,-.8,.8));const w=L.get(e),dx=p.x+c*1.05-s*w-e.x,dy=p.y+s*1.05+c*w-e.y,n=Math.min(12,Math.ceil(Math.hypot(dx,dy)/.2));for(let i=0;i<n;i++)step(e,dx/n,dy/n,Math.min(.3,e.T.r));e.kx=e.ky=0}}
function plovSlut(p){const L=p.plov,K=KRAFT.plov,c=Math.cos(p.da),s=Math.sin(p.da),m=p.plovM;p.plov=null;let mur=0;
  for(const[e]of L){if(e.hp<=0)continue;const v=[.5,.9,1.3].some(q=>[2,3].includes(at(e.x+c*q,e.y+s*q)));if(v){mur=1;hitFoe(e,m*K.mur,0,0,{w:3,stun:1})}else{hitFoe(e,m*K.kast,c*.5,s*.5,{w:1.6});if(e.hp>0){e.kx=c*K.fart;e.ky=s*K.fart}}}
  if(mur){SFX.boom();shake=Math.max(shake,11);ring(p.x+c*1.4,p.y+s*1.4,1.8,C.fxc,C.lc,6,.35)}}
/* ilden fra Hellig ild får mere tid og fylder mere */
function naerIld(e){const K=KRAFT.evigild;if(!every('evigild',.15))return;for(const z of G.zones)if((z.hellig&&dist(z,e)<z.r+K.naer)||(z.sol&&dist(G.p,e)<3.6)){if(z.l<=0)continue;if(!z.l0){z.l0=z.m||z.l;z.r0=z.r}z.l=Math.min(z.l0,z.l+K.l);z.r=Math.min(z.r0*K.vokser,z.r+K.r)}}

/* ---------- Askeheks ---------- */
const saerLeg=saer;saer=(p,k,m,e,st,c,lc,man,r)=>{
  if(k.id==='meteor'&&harK('rytter')){const t=e||{x:p.x+Math.cos(p.a)*3,y:p.y+Math.sin(p.a)*3},T=k.delay+.02;st.stun=Math.max(st.stun||0,KRAFT.rytter.stun);burst(p,16,['#ffb050','#ff5a20'],4,60);ring(p.x,p.y,1.3,ILDC,0xff6a20,1,.3);p.ulT=Math.max(p.ulT,T+.1);p.usyn=T;p.rid={x:t.x,y:t.y,t:G.t+T}}
  if(k.id==='multi'&&harK('venter')){const K=KRAFT.venter,n=Math.min(K.max,Math.floor((p.stil||0)/K.hver));if(n)k={...k,cnt:k.cnt+n,spread:k.spread*K.smal}}
  const i=G.shots.length,ud=saerLeg(p,k,m,e,st,c,lc,man,r);
  if(k.id==='spyd'&&harK('krog'))for(const s of G.shots.slice(i)){const v=s.ved;s.ved=(f,q)=>{if(v)v(f,q);krog(f)}}
  if(k.id==='draen'&&harK('horn'))hornet(p,e,k);
  if(k.id==='jagt'&&harK('bytte')){p.jagtL=k.dur;nytBytte(k.dur)}
  return ud};
function landRytter(p){const q=p.rid;p.rid=null;p.usyn=0;for(let i=0;i<30;i++){const a=i*2.4,d=i*.06,x=q.x+Math.cos(a)*d,y=q.y+Math.sin(a)*d;if(fits4(x,y)){p.x=x;p.y=y;break}}p.atk=0;p.hitDone=1;shake=Math.max(shake,12);burst(p,18,['#ffb050','#ff5a20','#fff'],5,30)}
/* isen er et prisme: de skud, der kommer ind i den, bliver til tre */
function prisme(){for(const z of G.zones){if(!z.isgrav||z.l<=0)continue;for(const s of[...G.shots])if(s.mine&&!s.delt&&s.l>0&&dist(s,z)<z.r){s.delt=1;if(G.shots.length>90)continue;const v=Math.hypot(s.vx,s.vy),a=Math.atan2(s.vy,s.vx),K=KRAFT.prisme;for(const q of[-1,1])G.shots.push({...s,vx:Math.cos(a+q*K.v)*v,vy:Math.sin(a+q*K.v)*v,mul:s.mul*K.mul,hit:new Set(s.hit||[]),basic:0,l:Math.max(s.l,.35)});if(every('prisme',.12))G.fx.push({stjerne:1,x:s.x,y:s.y,z:1,l:.2,m:.2,s:1.3,a:G.t*31%3,c3:ISC})}}}
function isild(e){const K=KRAFT.isild;if(G.t-(proc.isildT||-9)>.12||G.t<proc.isildT){proc.isildT=G.t;proc.isildN=0}if(++proc.isildN>K.max)return;const o={x:e.x,y:e.y},m=e.isM;om(.05,()=>{slam(o,K.r,m*K.mul,{w:1.4},ISC,.9);burst(o,14,['#dff4ff','#7ad0ff'],5,60)})}

/* ---------- Sjælebinder ---------- */
function hornet(p,e,k){let t=omkring(p,k.kast||k.r).sort((a,b)=>dist(a,p)-dist(b,p))[0];if(e&&!e.pt&&e.hp>0&&dist(e,p)<(k.kast||k.r)+e.T.r)t=e;if(!t)return;const K=KRAFT.horn,L=G.allies.filter(a=>a.hp>0&&a.l>0&&/^(haer|band|kor|march)$/.test(a.id)&&dist(a,p)<K.r+2);if(!L.length)return;SFX.roar();
  L.forEach((a,i)=>om(.06+i*.05,()=>{if(a.hp<=0||a.l<=0)return;if(t.hp<=0)t=omkring(p,K.r).sort((x,y)=>dist(x,p)-dist(y,p))[0]||t;if(t.hp<=0)return;const v=i*2.4,x=t.x+Math.cos(v)*(t.T.r+.6),y=t.y+Math.sin(v)*(t.T.r+.6);G.fx.push({bolt:1,x:a.x,y:a.y,x2:x,y2:y,l:.2,sd:i,c3:DOEDC,lc:0x3aff90});if(open(x,y)){a.x=x;a.y=y}a.a=Math.atan2(t.y-a.y,t.x-a.x);a.sw=.2;a.wind=0;a.cd=.5;hitFoe(t,a.mul*K.mul,0,0,{ally:1,w:1.3})}))}
function krog(e){const p=G.p,K=KRAFT.krog;if(e.hp<=0||e.boss||e.kz)return;const a=Math.atan2(p.y-e.y,p.x-e.x),l=Math.max(0,dist(e,p)-K.til-e.T.r)*(e.T.heavy?.5:1);e.kx=Math.cos(a)*l*11;e.ky=Math.sin(a)*l*11;e.stun=Math.max(e.stun,K.stun);e.frz=0;e.wind=0;e.tele=0;G.fx.push({bolt:1,x:p.x,y:p.y,x2:e.x,y2:e.y,l:.22,sd:R()*9,c3:BENC,lc:0x9affc0})}
function laenken(e,d){if(!every('laenke',.1))return;const K=KRAFT.laenke,m=d*K.del/(S.dmg*FORB*(1+comboBonus()));let n=0;for(const q of[...G.foes])if(q!==e&&q.hp>0&&q.forb>0&&!q.friend&&dist(q,e)<8&&n<K.max){if(n++<4)G.fx.push({bolt:1,x:e.x,y:e.y,x2:q.x,y2:q.y,l:.16,sd:R()*99,c3:BANDC,lc:0x9aff50});hitFoe(q,m,0,0,{dot:1,delt:1,w:.4})}}

/* ---------- Falkejæger ---------- */
/* en fælde, der er klappet, holder snoren lidt endnu, ellers var der sjældent to på én gang midt i en kamp */
const klapLeg=klap;klap=z=>{const m=z.mul;klapLeg(z);if(harK('snor'))G.zones.push({x:z.x,y:z.y,r:.4,l:KRAFT.snor.rest,m:KRAFT.snor.rest,own:1,tavs:1,pael:1,mul:m,d:5,a:.4,c:LUFTC,lc:0x6ad0ff})};
function snoren(){const K=KRAFT.snor,L=G.zones.filter(z=>(z.fk||z.pael)&&z.l>0).slice(-K.max);if(L.length<2)return;const ramt=new Set();for(let i=0;i<(L.length>2?L.length:1);i++){const a=L[i],b=L[(i+1)%L.length],dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy);if(l>K.r||l<.3||!los(a,b))continue;G.fx.push({bolt:1,x:a.x,y:a.y,x2:b.x,y2:b.y,l:K.hver*.8,sd:R()*99,c3:LUFTC,lc:0x6ad0ff});
  for(const e of G.foes){if(e.hp<=0||e.friend||e.born>0||ramt.has(e))continue;const t=clamp(((e.x-a.x)*dx+(e.y-a.y)*dy)/(l*l),0,1);if(Math.hypot(e.x-a.x-dx*t,e.y-a.y-dy*t)<K.b+e.T.r)ramt.add(e)}}
  const m=L[0].mul*K.mul;for(const e of ramt)hitFoe(e,m,0,0,{nob:1,w:.4,slow:K.slow});if(ramt.size&&every('snorlyd',.6))SFX.zap()}
/* byttet: helst en boss, så en udvalgt, ellers den nærmeste */
function nytBytte(l){const p=G.p,e=omkring(p,KRAFT.bytte.r).filter(e=>e.awake&&!(e.usyn>0)).sort((a,b)=>(b.boss?2:b.el?1:0)-(a.boss?2:a.el?1:0)||dist(a,p)-dist(b,p))[0];p.bytte=e||null;if(!e)return;e.maerk=l;say(e,'Byttet','#ffd75e',21,e.boss?3.6:2.8);ring(e.x,e.y,1.3,LUFTC,0x6ad0ff,6,.5)}
const jagtB=()=>(G.buffs||[]).find(b=>b.k===C.sk.find(s=>s.id==='jagt').n);
function bytteTid(p){const b=jagtB(),K=KRAFT.bytte;if(!b){p.bytte=null;return}let e=p.bytte;if(e&&e.hp<=0){b.l=b.m;p.bytte=e=null;SFX.lvl()}
  if(!e){if(every('bytte',.3))nytBytte(b.l);return}e.maerk=Math.max(e.maerk||0,.5);if(every('bytteR',.8))ring(e.x,e.y,e.T.r+.6,LUFTC,0x6ad0ff,1,.4);
  if(dist(e,p)<K.r&&every('bytteF',K.hver)){const f=(G.falke||[]).find(f=>!f.aand&&f.st==='kreds'&&!(f.runde>0));if(f)dyk(f,e,{mul:K.mul*falkFg(),n:1})}}

/* ---------- Slag og tid ---------- */
const hitLeg=hitFoe;hitFoe=(e,mul,fx=0,fy=0,o={})=>{
  if(!S||!S.pw||e.hp<=0||o.delt)return hitLeg(e,mul,fx,fy,o);const p=G.p,eget=egetSlag(o);
  if(eget&&p.skjul>G.t&&G.t>=p.skjulF){p.skjul=0;mul*=KRAFT.skjul.mul;say(e,'Fra skyggen','#c79bff',20,2.8);burst(p,14,C.col,3)}
  const id=o.art&&o.art.id||artNu&&artNu.id,kold=eget&&id==='ball'&&harK('isild')&&(e.slow>0||e.stun>0),d=hitLeg(e,mul,fx,fy,o);if(!d||!eget)return d;
  if(kold){e.slow=0;e.isM=mul;isild(e)}
  if(e.dolke&&!dolkNu&&id!=='knives')rivUd(e);
  if((fx||fy)&&harK('evigild'))naerIld(e);
  if(e.forb>0&&harK('laenke'))laenken(e,d);return d};
const skillLeg=useSkill;useSkill=(id,sigt)=>{const p=G.p;
  if(id==='leap'&&harK('retur')&&!p.dead&&!G.safe){if(p.retur){if((p.cds.leap||0)>0||p.dash>0||p.guard>0||p.ulT>0||p.spin>0)return false;hjemSpring();return true}
    if(!((p.cds.leap||0)>0)){p.sprFra={x:p.x,y:p.y,cd:SK('leap').cd*(1-S.cdr/100)};try{return skillLeg(id,sigt)}finally{p.sprFra=null}}}
  return skillLeg(id,sigt)};
kampHook((t,d)=>{const p=G.p;if(!p||!H||!S||!S.pw)return;
  if(t==='skill'&&d==='nova'&&harK('skjul')){const k=SK('nova'),v=k.bolger?.38*(k.bolger-1)+.05:.05;p.skjulF=G.t+v;p.skjul=G.t+v+KRAFT.skjul.t;G.zones.push({x:p.x,y:p.y,r:.9,l:v+KRAFT.skjul.t,m:v+KRAFT.skjul.t,own:1,tavs:1,follow:1,skygge:1,d:5,a:.6,c:C.fxc,lc:C.lc});burst(p,20,[C.col,'#2a1450'],3)}
  if(t!=='tick'||G.mode!=='play')return;
  if(p.usyn>0&&!p.rid)p.usyn=0;if(p.rid&&G.t>=p.rid.t&&!p.dead)landRytter(p);
  if(p.retur&&p.retur.z.l<=0){const q=p.retur;p.retur=null;returCd(q)}
  if(p.skjul&&p.skjul<=G.t||p.skjul===0){p.skjul=undefined;for(const z of G.zones)if(z.skygge)z.l=0}
  if(p.murN&&!(p.guard>0))murSlip();
  if(p.charge&&p.dash>0&&harK('plov')){p.plovM=p.charge.m;plovTid(p)}else if(p.plov)plovSlut(p);
  p.stil=p.mv>0||p.dash>0||p.dead?0:(p.stil||0)+d;
  if(harK('prisme'))prisme();
  if(harK('snor')&&every('snor',KRAFT.snor.hver))snoren();
  if(H.cls==='falk'&&harK('bytte'))bytteTid(p);
  if(harK('sidder')&&every('dolkglimt',.35))for(const e of G.foes)if(e.dolke&&e.dolkT>G.t)G.fx.push({stjerne:1,x:e.x,y:e.y,z:1.1,l:.2,m:.2,s:.5+e.dolke*.06,a:G.t*23%3,c3:C.fxc})});
