/* Askedyb: smag på magten, og kæmpen i det fjerne.
   En ny helt begynder midt i en sandstorm som den, helten var: fuldt udstyr, fire stærke evner og døde fra alle sider. Efter et halvt minut tager Stemmen kræfterne, og helten vågner i sandet (start.js).
   Den stærke helt er kun lånt (H.laan): han gemmes aldrig, tæller ikke med i noget og taber intet. Den rigtige helt ligger i DB.heroes imens. H.intro er 1 før stormen og 2 efter. */
// tag: kræfterne tages. synk: så længe efter synker helten sammen, og så længe tager det. oejne: så længe efter lukker øjnene sig. slut: stormen er forbi
const MAGT={lvl:24,rang:5,tag:27,slut:30.6,synk:[.9,1.15],oejne:2.05,flest:17,skade:.12,ord:['Syv nætter ledte du efter mig. Nu står du her, uden en skramme.','Sikke mange kræfter. Dem tager jeg.'],
  sol:{amb:[.72,.62,.6],fog:[1.15,.9,.8],warm:1.1,maane:[1.2,.66,.4,.3],taage:.7,vaad:0,sne:0,lyn:0,ned:5,styrke:1}};
const iStorm=()=>!!H&&!!H.laan&&G.area==='start'&&G.f===1;
function stormHelt(k){
  const id=H&&H.id,navn=H&&H.navn,h=newHero(k),c=CLS[k],a=c.sk.filter(s=>s.use&&!s.vej);h.laan=1;if(id)h.id=id;if(navn)h.navn=navn;h.lvl=MAGT.lvl;h.pots=9;h.ult=100;h.at[c.main]+=60;h.at.vit+=30;
  for(const s of c.sk)if(!s.vej){h.sk[s.id]=MAGT.rang;h.mod[s.id]=0}h.slots=[a[0],...a.slice(1).filter(s=>s.use!=='buff').slice(-2)].map(s=>s.id);while(h.slots.length<3)h.slots.push(null);
  H=h;for(const p of['w','h','a','g','b','m'])h.gear[p]=makeItem(MAGT.lvl,{k:p,q:p==='w'?4:2});return h}
function storm(){persist();G.p=null;G.mode='load';stormHelt(H.cls);calc();go('start',1);G.p.hp=S.hp;G.p.mp=S.mp}
const lysM=window.lysNu;window.lysNu=dt=>G&&iStorm()?MAGT.sol:lysM(dt);
const goalM=goal;goal=function(){if(iStorm()){G.goal=['Stormens hjerte','Fæld dem alle'];G.markers=[];return}return goalM()};
function stormSlut(){const k=hid(H),c=H.cls,navn=H.navn;H=DB.heroes[k]&&!DB.heroes[k].laan?DB.heroes[k]:newHero(c);if(k!==c)H.id=k;if(navn)H.navn=navn;H.intro=2;DB.heroes[k]=H;tales=[];telling();calc();G.p=null;G.mode='load';go('start',0)}
HOOK.push((t,d)=>{if(!H||!iStorm())return;const p=G.p;
  if(t==='build'){G.st=null;G.foes=[];G.gates=[];G.markers=[];G.exit=null;G.earth=new Float32Array(N*N).fill(1);klitSten();G.magt={t:0,n:0,vent:.2,fald:0,tunge:0};G.lights.push({...G.start,r:9,i:.8,c:'warm'});return}
  if(t==='enter'){H.ult=100;SFX.boom();shake=10;later(1.4,()=>taleHer('Stemmen','stemme',MAGT.ord[0]),1);return}
  if(t!=='tick'||!G.magt)return;const M=G.magt;M.t+=d;G.loot=[];
  p.hp=Math.max(p.hp,S.hp*.6);p.mp=S.mp;for(const k in p.cds)p.cds[k]-=d;H.ult=Math.min(100,H.ult+d*6);
  if(M.fald){M.fald+=d;p.hp=Math.max(1,S.hp*(.6-M.fald*.17));
    for(let i=0;i<2;i++){const a=R()*TAU;G.fx.push({x:p.x+Math.cos(a)*.3,y:p.y+Math.sin(a)*.3,z:30,vx:Math.cos(a)*3-2,vy:Math.sin(a)*3-2,vz:240,l:.9,m:.9,c:pick(['#b58aff','#fff','#7a4ae0']),s:3})}
    // helten synker sammen og bliver liggende. Så falder øjnene i (vaagn.js)
    held.hit=0;if(M.fald>MAGT.synk[0]){M.sted=M.sted||{x:p.x,y:p.y};p.x=M.sted.x;p.y=M.sted.y;p.ligger=clamp((M.fald-MAGT.synk[0])/MAGT.synk[1],0,1)}
    if(M.fald>MAGT.oejne&&!M.lukket){M.lukket=1;if(window.VAAGN)VAAGN.luk()}if(M.t>=MAGT.slut)stormSlut();return}
  if(M.t>=MAGT.tag){M.fald=.01;held.hit=0;SFX.zap();shake=18;slo=1.1;G.shots=[];for(const e of G.foes)if(e.hp>0){e.stun=9;e.wind=0;e.tele=0}
    for(const r of[3,8])ring(p.x,p.y,r,[.28,.16,.55],0x8a4dff,1,.5+r*.08);taleHer('Stemmen','stemme',MAGT.ord[1],1);return}
  // de bliver ved med at komme op af sandet, hurtigere og hurtigere
  if((M.vent-=d)<0){const l=G.foes.filter(e=>e.hp>0).length;M.vent=l<6?.12:.5;for(let i=0;i<3&&l+i<MAGT.flest;i++){const a=R()*TAU,r=rnd(4.5,8),x=p.x+Math.cos(a)*r,y=p.y+Math.sin(a)*r;if(!open(x,y))continue;const tung=M.n&&M.n%16===0&&M.tunge<3;if(tung)M.tunge++;const e=foe(tung?'brute':R()<.72?'skel':'imp',x,y,{born:.45,awake:true});e.dmg*=MAGT.skade;M.n++}}});

/* ---------- Kæmpen i det fjerne: Klokkekolossen, som man møder på Klokkeskrænten ved Gravmarken ---------- */
/* Den går bag klitterne, mens kameraet sænker sig lidt. Her er det uden film (den er slået fra): man kan gå videre imens, og et slag eller en fjende retter det op med det samme */
const VANDR={tid:12,fra:[-3,24],til:[18,-10],kam:6.6,skridt:1.7,s:2.2};   // s: hvor stor han er i forhold til den figur, man møder
function vandrNy(){H.saaKolos=1;return G.vandrer={t:0,x:VANDR.fra[0],y:VANDR.fra[1],a:Math.atan2(VANDR.til[0]-VANDR.fra[0],VANDR.til[1]-VANDR.fra[1]),n:0,kig:0,gang:.35,s:VANDR.s,sk:Math.hypot(VANDR.til[0]-VANDR.fra[0],VANDR.til[1]-VANDR.fra[1])/VANDR.tid*VANDR.skridt}}
let kaempeGaar=function(){if(!iStart()||G.vandrer)return;vandrNy();later(1.1,()=>taleHer('Stemmen','stemme',STARTT.ord[1],1),1)};   // film.js gør det til en scene
/* et stykke af hans vej. Svarer med, hvor langt han er: 1 er forbi */
function vandrTik(V,d){V.t+=d;const k=V.t/VANDR.tid;V.x=VANDR.fra[0]+(VANDR.til[0]-VANDR.fra[0])*k;V.y=VANDR.fra[1]+(VANDR.til[1]-VANDR.fra[1])*k;V.gang=.35+V.t/VANDR.skridt;
  if(Math.floor(V.gang)>V.n){V.n=Math.floor(V.gang);{const d=(V.n%2?1:-1)*1.75*V.s,s=Math.sin(V.a),c=Math.cos(V.a);UDSYN.brag(V.x+s*V.sk*.5+c*d,1,V.y+c*V.sk*.5-s*d,V.s)}shake=Math.max(shake,V.n<7?8:4);SFX.boom();if(V.n%2&&SFX.klokke)SFX.klokke()}return k}
HOOK.push((t,d)=>{if(t==='build')G.vandrer=null;const V=G.vandrer;
  if(V&&t==='tick'){const k=vandrTik(V,d),p=G.p;
    if(p.atk>0||G.foes.some(e=>e.hp>0&&e.awake&&dist(e,p)<6))V.afbrudt=1;
    const vil=V.t>.3&&V.t<VANDR.kam&&!V.afbrudt?1:0;V.kig+=clamp(vil-V.kig,-d*(V.afbrudt?2.2:.75),d*.75);if(k>=1&&V.kig<=0)G.vandrer=null}
  // første gang man ser stedet, hvor den står
  if(t==='tick'&&H&&H.saaKolos===1&&G.area==='mark'&&!G.safe&&!H.boss.kolos){const q=G.gates.find(q=>q.kz==='kolos');if(q&&dist(q,G.p)<7){H.saaKolos=2;tale('Stemmen','stemme','Dér står han. Kan du huske klangen fra sandet?')}}});
/* kameraet: samme retning, så styrepinden passer, men lavere, så man ser hen over klitterne */
{const f=GFX.frame;GFX.frame=(g,dt,o={})=>{const V=g.vandrer||g.udsigt;if(V&&V.kig>0&&!o.film&&typeof kamMix==='function'){const k=V.kig*V.kig*(3-2*V.kig),a=GFX.kamNu(),p=g.p;a.x=o.fx??p.x;a.y=o.fz??p.y;a.h=o.lift??.5;const st=V.lejr?'nat':g.vandrer?'storm':'aften';if(V.lejr||!g.vandrer)UDSYN.kloster(p,V.lejr);UDSYN.saet(st,k);UDSYN.tik(dt);V.lys=1;
    o={...o,film:kamMix(a,V.lejr?{x:a.x-5,y:a.y-5,h:4.4,hv:14,el:.1,az:a.az,fov:46,fri:0}:{x:a.x-5.6,y:a.y-5.6,h:4,hv:14,el:-.12,az:a.az,fov:50,fri:.7},k)};o.film.vr=60}else if(V&&V.lys&&!o.film){V.lys=0;UDSYN.saet()}return f(g,dt,o)}}
