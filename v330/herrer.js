/* DREADKNELL: fire herrer, der ikke længere står alene: Æggemoderen, Kong Hald, Rodkongen og Krofatter Muld.
   Valgt efter en måling af alle bosser (tools/bosser.js). De var for lette af samme grund som Abbed Morvar: langsomme, alene og med få angreb. Ligesom hos ham er der hverken mere liv eller mere skade.
   1. Hver har fået et eget angreb, der følger helten, og som vises med en rød ring, før det rammer:
      Æggemoderen springer op og lander, hvor du står, og æg falder ned fra loftet efter dig (nedslag). Kong Hald træder gennem kulden, og frosten breder sig om ham (kuldeskridt). Rodkongen graver sig ned og skyder op bag dig, og rødderne følger efter (roddyk). Krofatter kaster krus efter dig (krus).
   2. De har tre faser i stedet for to. Ved hvert skift rejser hjælperne sig om helten, vist på gulvet først (hjaelp).
   3. I sidste fase følger to angreb lige efter hinanden (par), og først bagefter er bossen åben.
   Alle tal står i HERRER. Falder den første tredjedel af livet hurtigt, er helten stærk, og så kommer der flere hjælpere, kortere pauser og flere par (vild), ligesom HAARD hos Morvar.
   Første gang man møder dem (ikke på Bone), er angrebene dem i foerste. Prøver: tools/t-herrer.js. Mål dem: node tools/bosser.js 3 moder,hald,rodkonge,krofatter */
const HERRER={af:3.3,liv:.8,vild:{hast:[3,7],flere:2,pause:.5,aaben:.5},
  iron:{hj:2,maks:3,varsel:1,aaben:1.4},blood:{hj:3,maks:3,varsel:.95,aaben:1.2},bone:{hj:3,maks:3,varsel:.95,aaben:1.1},
  moder:{ned:[1,.67,.34],cd:[.6,.45,.4],hj:['imp'],fler:2,navn:'Nyklækket unge',duk:{k:'nedslag',r:2.5,bag:0,v:1,skud:{n:4,t:.32,r:1.3,v:.75,skade:.85}},
    foerste:[['nedslag','bid'],['loft','nedslag','spyt','hjaelp'],['nedslag','spyt','loft','bid','hjaelp']],
    siden:[['bid','nedslag','spyt'],['loft','nedslag','spyt','bid','hjaelp'],['nedslag','spyt','loft','spind','bid','hjaelp']],
    par:{iron:{nedslag:'bid',spyt:'nedslag'},blood:{nedslag:'bid',spyt:'nedslag'},vild:{bid:'nedslag',spyt:'nedslag'}}},
  hald:{ned:[1,.67,.34],cd:[.85,.6,.45],hj:['skel','archer'],navn:'Halds vagt',duk:{k:'kuldeskridt',r:2.2,bag:1.3,v:1,frost:{r:4,v:.85,skade:.6,slow:1.5}},
    foerste:[['hug','kuldeskridt'],['krone','kuldeskridt','hug','hjaelp'],['kuldeskridt','hug','krone','tramp','hjaelp']],
    siden:[['hug','kuldeskridt','tramp'],['krone','kuldeskridt','storm','hug','revner','hjaelp'],['kuldeskridt','revner','krone','storm','hug','hjaelp']],
    par:{iron:{krone:'storm'},blood:{krone:'storm',hug:'kuldeskridt'},vild:{hug:'kuldeskridt',tramp:'kuldeskridt',krone:'storm'}}},
  rodkonge:{ned:[1,.67,.34],cd:[.8,.55,.42],hj:['loevkryb','rodskytte'],duk:{k:'roddyk',r:2.2,bag:1.3,v:1,skud:{n:4,t:.36,r:1.2,v:.8,skade:.75}},
    siden:[['hug','roddyk','tramp'],['jagrod','roddyk','revner','hug','hjaelp'],['roddyk','revner','jagrod','hug','storm','hjaelp']],
    par:{iron:{hug:'roddyk'},blood:{hug:'roddyk',revner:'roddyk'},vild:{hug:'roddyk',revner:'roddyk',tramp:'roddyk'}}},
  krofatter:{ned:[1,.67,.34],cd:[.85,.6,.45],hj:['mosefolk','lygtemand'],navn:'Stamgæst',krus:{n:4,t:.4,r:1.25,v:.85,skade:.75},
    siden:[['fej','krus','storm'],['toender','krus','fej','storm','kugler','hjaelp'],['krus','storm2','toender','hvirvl','fej','hjaelp']],
    par:{iron:{fej:'krus'},blood:{fej:'krus',tramp:'krus',krus:'storm'},vild:{fej:'krus',kugler:'krus',krus:'storm'}}}};
const herreD=e=>e&&e.boss&&['moder','hald','rodkonge','krofatter'].includes(e.k)?HERRER[e.k]:null,herreG=()=>HERRER[H&&!H.laan&&H.grad]||HERRER.blood,
  herreHj=()=>G.foes.filter(q=>q.herrehj&&q.hp>0).length,herreVild=e=>e.vild||0;

/* ---------- Angrebene ---------- */
/* skud mod helten, ét ad gangen dér, hvor helten er lige nu. Går man, rammer de ikke */
function herreSkud(e,K,f){const l=saerTid(K.v);for(let i=0;i<K.n;i++)naesteSlag(e,.02+i*K.t,()=>{const p=G.p;if(p.dead)return;const x=p.x,y=p.y;varsl(e,{x,y,r:K.r,l,skade:K.skade});naesteSlag(e,l,()=>f(x,y))})}
const herreStoev={moder:['#8a7265','#ff7a2a'],hald:['#bfe6ff','#6fb8ff'],rodkonge:['#6a4a2a','#9fe070']};
const herreSky=e=>{burst(e,24,herreStoev[e.k],3,40);ring(e.x,e.y,1.6,farve(e),lys(e),6,.4)};
const dukOp=k=>({v:.55,klip:k==='nedslag'?'raab':'call',start(e){if(k!=='nedslag')herreSky(e)},slut(e){SFX.swing();e.saerL={k:'herre',t:0,op:k==='nedslag'?.35:0};if(!e.saerL.op){herreSky(e);e.usyn=1}}});
Object.assign(TRAEK,{nedslag:dukOp('nedslag'),kuldeskridt:dukOp('kuldeskridt'),roddyk:dukOp('roddyk'),
  krus:{v:.6,klip:'fan',start(){},slut(e){const K=HERRER.krofatter.krus;SFX.swing();herreSkud(e,K,(x,y)=>{SFX.crack();burst({x,y},10,['#c98a4a','#ffe0a0'],3.2,20)});daek(e,(K.n-1)*K.t+saerTid(K.v)+.05)},aaben:1.1},
  /* de rejser sig på den anden side af helten, set fra bossen */
  hjaelp:{v:1.1,klip:'call',krav:()=>herreHj()<herreG().maks,start(e){const p=G.p,n=herreG().hj+(HERRER[e.k].fler||0)+Math.round(HERRER.vild.flere*herreVild(e)),a=vinkel(e,p);e.gr=[];
      const proev=(x,y)=>frit(x,y)&&walkable(p,{x,y})&&e.gr.every(g=>Math.hypot(g[0]-x,g[1]-y)>1)&&(e.gr.push([x,y]),varsl(e,{x,y,r:.8,skade:.5}),true);
      for(let i=0;i<n;i++)for(let q=HERRER.af;q>1.6;q-=.4){const v=a+(i-(n-1)/2)*.75;if(proev(p.x+Math.cos(v)*q,p.y+Math.sin(v)*q))break}
      for(let i=0;i<40&&e.gr.length<n;i++){const v=R()*TAU,q=rnd(2.6,4.4);proev(p.x+Math.cos(v)*q,p.y+Math.sin(v)*q)}},
    slut(e){const D=HERRER[e.k];SFX.boom();e.gr.forEach(([x,y],i)=>{ring(x,y,1.1,farve(e),lys(e),6,.4);burst({x,y},10,herreStoev[e.k]||['#c98a4a','#8a7265'],2.6,30);const m=kald(e,D.hj[i%D.hj.length],x,y,HERRER.liv);m.herrehj=1;if(D.navn)m.name=D.navn})}}});
/* væk fra sin plads og op igen ved helten. Imens kan bossen ikke rammes */
saerGang.herre=(e,L)=>{const p=G.p,D=HERRER[e.k],K=D.duk;
  if(L.op){e.hojt=Math.min(9,L.t*L.t*75);if(L.t<L.op)return;L.op=0;e.usyn=1}
  if(!L.z){let q=null;if(K.bag)for(let i=0;i<12&&!q;i++){const a=p.a+Math.PI+(i>>1)*(i&1?.5:-.5),x=p.x+Math.cos(a)*K.bag,y=p.y+Math.sin(a)*K.bag;if(frit(x,y)&&walkable(p,{x,y}))q=[x,y]}q=q||friVed(p.x,p.y)||[e.x,e.y];
    L.w=saerTid(K.v*herreG().varsel);[e.x,e.y]=q;L.t=0;L.z=varsl(e,{x:e.x,y:e.y,r:K.r,l:L.w,skade:1});if(!K.bag)L.s=lever(e,{form:'intet',tegn:'skygge',x:e.x,y:e.y,r:1.4,l:L.w});return}
  const rest=L.w-L.t;if(!K.bag&&rest<.25){e.usyn=0;e.hojt=Math.max(0,rest/.25*9)}
  if(rest>0)return;
  saerSlut(e);e.a=vinkel(e,p);herreSky(e);brag(e,K.r);
  let efter=0;
  if(K.frost){const F=K.frost;efter=saerTid(F.v);varsl(e,{form:'ring',x:e.x,y:e.y,r:F.r,ri:K.r,l:efter,skade:F.skade,slow:F.slow});naesteSlag(e,efter,()=>{SFX.crack();ring(e.x,e.y,F.r,farve(e),lys(e),1,.45)})}
  if(K.skud){const S_=K.skud;efter=(S_.n-1)*S_.t+saerTid(S_.v);herreSkud(e,S_,(x,y)=>{SFX.crack();burst({x,y},9,herreStoev[e.k],3,20)})}
  if(herrePar(e))e.cd=.25;else if(efter)aabnSnart(e,herreG().aaben);else aabn(e,herreG().aaben);
  if(efter)e.staa=G.t+efter+.1};

/* ---------- Par, pauser og faser ---------- */
/* er angrebet det første i et par, kommer det andet straks i stedet for at bossen står åben */
const herrePar=e=>{const D=herreD(e),v=herreVild(e)>=.5;if(!D||e.led||!(e.fase===2||v&&e.fase===1))return false;const k={...v?D.par.vild:{},...D.par[H.grad==='iron'?'iron':'blood']}[e.mode];if(k)e.kaede=k;return!!k};
const strikeHe=strike;strike=function(e,...a){strikeHe(e,...a);if(herreD(e)&&!e.saerL&&herrePar(e)){e.efter=0;if(e.mode==='krone')e.staa=0}};
const bossPickHe=bossPick;bossPick=function(e,d){if(herreD(e)){const k=e.kaede;e.kaede=null;e.led=k?1:0;if(k)return bossAngreb(e,k)}return bossPickHe(e,d)};
const thinkHe=think;think=function(e,dt){const w=e.wind;thinkHe(e,dt);if(!herreD(e)||e.uroer>0||e.hp<=0)return;
  if(w>0&&!(e.wind>0)&&!(e.stag>0))e.cd*=1-HERRER.vild.pause*herreVild(e);
  // vakler bossen, mens den kalder, prøver den igen
  if(e.stag>0){e.kaede=e.fase&&e.kaldt!==e.fase?'hjaelp':null;return}
  if(e.kaede&&!(e.wind>0)&&!e.saerL&&!e.loeb&&!(e.staa>G.t))e.cd=Math.min(e.cd,.25)};
HOOK.push((t,e)=>{
  if(t==='tick'){const b=G.boss;if(b&&b.awake&&herreD(b))b.kamptid=(b.kamptid||0)+e;return}
  if(t==='open'&&herreD(e)){e.stag*=1-HERRER.vild.aaben*herreVild(e);return}
  if(t==='fase'&&herreD(e)){if(e.fase===1){const[a,b]=HERRER.vild.hast;e.vild=clamp((b-(e.kamptid||0))/(b-a),0,1)}e.kaede='hjaelp'}});
const slutHj=TRAEK.hjaelp.slut;TRAEK.hjaelp.slut=function(e,g){e.kaldt=e.fase;slutHj(e,g)};
for(const k of['moder','hald','rodkonge','krofatter']){const D=HERRER[k],F=BOSS[k].faser;BOSS[k].faser=D.ned.map((ned,i)=>({ned,cd:D.cd[i],t:D.siden[i],...(i===1?{sig:F[1].sig}:{})}));if(D.foerste)FOERSTE[k]=D.foerste}
/* første gang står de åbne lidt længere efter de helt enkle slag, men ikke så længe som før */
Object.assign(LETAABEN,{moder:{bid:.6},hald:{hug:.6,tramp:.7}});
Object.assign(RAAD,{nedslag:'Hun lander, hvor du står. Gå ud af ringen, og bliv ved med at gå',kuldeskridt:'Gå ud af ringen, og bliv væk, til frosten har bredt sig',roddyk:'Gå ud af ringen, og bliv ved med at gå. Rødderne følger efter',krus:'Krusene falder, hvor du står. Bliv ved med at gå',hjaelp:RAAD.grave});
