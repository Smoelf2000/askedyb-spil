/* Askedyb: smag på magten, og kæmpen i det fjerne.
   En ny helt begynder midt i en sandstorm som den, helten var: fuldt udstyr, fire stærke evner og døde fra alle sider. Efter et halvt minut tager Stemmen kræfterne, og helten vågner i sandet (start.js).
   Den stærke helt er kun lånt (H.laan): han gemmes aldrig, tæller ikke med i noget og taber intet. Den rigtige helt ligger i DB.heroes imens. H.intro er 1 før stormen og 2 efter. */
// tag: kræfterne tages. synk: så længe efter synker helten sammen, og så længe tager det. oejne: så længe efter lukker øjnene sig. slut: stormen er forbi
const MAGT={lvl:24,rang:5,tag:27,slut:30.6,synk:[.9,1.15],oejne:2.05,flest:17,skade:.12,ord:['Syv nætter ledte du efter mig. Nu står du her, uden en skramme.','Sikke mange kræfter. Dem tager jeg.'],
  // smuldr: så længe efter, at kræfterne er taget, begynder de døde at falde fra hinanden, og så langt er der imellem dem. lyn: sekunder mellem lynene
  smuldr:[.3,.05],lyn:[1.8,3.6],
  sol:{amb:[.42,.36,.56],fog:[.62,.42,.6],warm:1.25,maane:[.66,.56,1,.42],taage:1.3,vaad:0,sne:0,lyn:0,ned:5,styrke:1}};
/* stormens hjerte: resterne af en gammel helligdom, som stormen har blæst fri. [ting, x, y, størrelse, drejning] om midten af pladsen. ild: fade, der brænder */
const RUIN={ting:[['pillar',-6.5,-4.5,1.15,0],['stub',-3,-6.4,1.1,.2],['pillar',3.4,-6.2,1.1,.1],['statue',7.2,-3.6,1.35,-.8],['stub',8.4,1.6,1.1,0],['pillar',5.4,5.6,1,.1],['stub',-2.4,6.4,1,.3],['statue',-8,2,1.3,.9],['pillar',-6.2,5.5,1,0]],
  ild:[[-5,-6],[5.6,-5.4],[8.4,4],[-8.4,-1.4]],loest:[['bones',-3.8,-3,1],['bones',4.4,2.8,1.1],['rubble',2.2,-4.4,1.2],['rubble',-5.2,3.4,1.2],['kors',-9,-3.6,1.4],['grav',9.2,-1.2,1.3],['kors',2.6,7,1.3]]};
function ruin(){const c=G.start,E=G.earth,P=(m,x,y,s,r)=>G.props.push({m,x:c.x+x,y:c.y+y,s,r}),spaer=(x,y)=>{const k=(c.y+y|0)*N+(c.x+x|0);if(G.g[k]===1)G.g[k]=2};
  for(const[m,x,y,s,r]of RUIN.ting){P(m,x,y,s,r);spaer(x,y)}for(const[m,x,y,s]of RUIN.loest)P(m,x,y,s,R()*6);
  for(const[x,y]of RUIN.ild){P('brazier',x,y,1,0);spaer(x,y);G.lamps.push({x:c.x+x,y:c.y+y,h:.95,s:1,lr:5,li:.9});G.lights.push({x:c.x+x,y:c.y+y,r:5.5,i:.85,c:'warm'})}
  // gulvet: en rund plads af sten med revner af sand
  for(let y=-10;y<=10;y++)for(let x=-10;x<=10;x++){const d=Math.hypot(x,y);if(d<9.5)E[(c.y+y|0)*N+(c.x+x|0)]=d<3.4||d>4.6&&d<7?R()*.16:.12+R()*(.3+d*.07)}
  G.lights.push({...c,r:6,i:.5,c:'cold'})}
/* lyn i stormen: langt nok fra helten til, at de kun er til at se på */
function stormLyn(M,d){M.glimt=Math.max(0,(M.glimt||0)-d*3.2);if((M.lynT=(M.lynT??1.2)-d)>0)return;M.lynT=rnd(...MAGT.lyn);const a=R()*TAU,r=rnd(6,9);G.fx.push({lyn:1,x:G.p.x+Math.cos(a)*r,y:G.p.y+Math.sin(a)*r,l:.32,m:.32,sd:R()*9,c3:[.66,.6,1],lc:0x9a8aff});M.glimt=.85;SFX.torden(R()<.5?1:.6)}
const iStorm=()=>!!H&&!!H.laan&&G.area==='start'&&G.f===1;
function stormHelt(k){
  const id=H&&H.id,navn=H&&H.navn,h=newHero(k),c=CLS[k],a=c.sk.filter(s=>s.use&&!s.vej);h.laan=1;if(id)h.id=id;if(navn)h.navn=navn;h.lvl=MAGT.lvl;h.pots=9;h.ult=100;h.at[c.main]+=60;h.at.vit+=30;
  for(const s of c.sk)if(!s.vej){h.sk[s.id]=MAGT.rang;h.mod[s.id]=0}h.slots=[a[0],...a.slice(1).filter(s=>s.use!=='buff').slice(-2)].map(s=>s.id);while(h.slots.length<3)h.slots.push(null);
  H=h;for(const p of['w','h','a','g','b','m'])h.gear[p]=makeItem(MAGT.lvl,{k:p,q:p==='w'?4:2});return h}
function storm(){persist();G.p=null;G.mode='load';stormHelt(H.cls);calc();go('start',1);G.p.hp=S.hp;G.p.mp=S.mp}
const lysM=window.lysNu;window.lysNu=dt=>G&&iStorm()?{...MAGT.sol,lyn:DB.opt.shake!==false&&G.magt&&G.magt.glimt||0}:lysM(dt);
const goalM=goal;goal=function(){if(iStorm()){G.goal=['Stormens hjerte','Fæld dem alle'];G.markers=[];return}return goalM()};
function stormSlut(){const k=hid(H),c=H.cls,navn=H.navn;H=DB.heroes[k]&&!DB.heroes[k].laan?DB.heroes[k]:newHero(c);if(k!==c)H.id=k;if(navn)H.navn=navn;H.intro=2;DB.heroes[k]=H;tales=[];telling();calc();G.p=null;G.mode='load';go('start',0)}
HOOK.push((t,d)=>{if(!H||!iStorm())return;const p=G.p;
  if(t==='build'){G.st=null;G.foes=[];G.gates=[];G.markers=[];G.exit=null;G.earth=new Float32Array(N*N).fill(1);klitSten();ruin();G.magt={t:0,n:0,vent:.2,fald:0,tunge:0};return}
  if(t==='enter'){H.ult=100;SFX.boom();shake=10;later(1.4,()=>taleHer('Stemmen','stemme',MAGT.ord[0]),1);return}
  if(t!=='tick'||!G.magt)return;const M=G.magt;M.t+=d;G.loot=[];stormLyn(M,d);
  p.hp=Math.max(p.hp,S.hp*.6);p.mp=S.mp;for(const k in p.cds)p.cds[k]-=d;H.ult=Math.min(100,H.ult+d*6);
  if(M.fald){M.fald+=d;p.hp=Math.max(1,S.hp*(.6-M.fald*.17));
    for(let i=0;i<2;i++){const a=R()*TAU;G.fx.push({x:p.x+Math.cos(a)*.3,y:p.y+Math.sin(a)*.3,z:30,vx:Math.cos(a)*3-2,vy:Math.sin(a)*3-2,vz:240,l:.9,m:.9,c:pick(['#b58aff','#fff','#7a4ae0']),s:3})}
    // de døde smuldrer til sand, én efter én
    if(M.fald>MAGT.smuldr[0]+(M.sm||0)*MAGT.smuldr[1]){M.sm=(M.sm||0)+1;const e=G.foes.shift();if(e){GFX.stoev(e.x,e.y,.8);burst(e,8,['#8a6a42','#5a442c','#b58aff'],1.6,30)}}
    // helten synker sammen og bliver liggende. Så falder øjnene i (vaagn.js)
    held.hit=0;if(M.fald>MAGT.synk[0]){M.sted=M.sted||{x:p.x,y:p.y};p.x=M.sted.x;p.y=M.sted.y;p.ligger=clamp((M.fald-MAGT.synk[0])/MAGT.synk[1],0,1)}
    if(M.fald>MAGT.oejne&&!M.lukket){M.lukket=1;if(window.VAAGN)VAAGN.luk()}if(M.t>=MAGT.slut)stormSlut();return}
  if(M.t>=MAGT.tag){M.fald=.01;held.hit=0;SFX.zap();SFX.vindstoed();shake=18;slo=1.1;G.shots=[];for(const e of G.foes)if(e.hp>0){e.stun=9;e.wind=0;e.tele=0}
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
