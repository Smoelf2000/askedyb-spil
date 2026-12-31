/* Askedyb: færdige 3D-figurer til monstrene. Hver figur er én fil (m3_*.js) og tre billeder, lavet af tools/look/m3_*.py.
   Folk på to ben sidder på spillets eget skelet (look.js) og bruger de samme bevægelser. Edderkoppen har sine egne ben, der sætter fødderne i jorden.
   Flere slags kan dele en figur (TIL). Figurerne er lavet til spillet med Meshy og er vores egne. */
window.M3=(()=>{
'use strict';
const T=THREE,V3=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));let I=null;
// hvilken figur hver slags bruger
const TIL={skel:'skel',archer:'skel',vaern:'skel',jager:'loeber',brute:'brute',imp:'imp',cult:'cult',sanger:'cult',stjerne:'cult',aander:'maner',wraith:'wraith',golem:'golem',byld:'golem',isgolem:'golem',druknet:'hag',anker:'anker',krabbe:'krabbe',ulv:'ulv',hund:'vaks',hoene:'hoene',boss:'abbed',demon:'kharn',stemme:'stemme',lytter:'lytter',ysra:'ysra',sirene:'ysra',hald:'hald',solkonge:'hald',rodkonge:'hald',krofatter:'rorik',stenklang:'kharn',borgmester:'abbed',skipper:'rorik',p_brok:'brok',p_mads:'mads',p_odd:'odd',p_sigrid:'sigrid',p_kone:'kone',p_dreng:'dreng',p_pigebarn:'pigebarn',p_gammel:'gammel',p_karl:'karl',p_bedste:'bedste',p_liv:'liv',p_tove:'tove',p_edda:'edda',p_ylva:'ylva',p_vigga:'vigga',p_pige:'pige',p_sune:'sune',p_jake:'jake',p_gogge:'gogge',sv_asger:'asger',sv_thyra:'thyra',sv_mads:'mads',p_halvdan:'odd',p_signe:'signe',falk:'odd',knight:'ridder',weaver:'skygge',
  // sidelandenes egne. Fjenderne peger selv herhen med fig i sidelande.js
  barktrold:'barktrold',loevkryb:'loevkryb',skovaand:'skovaand',rodkonge:'rodkonge',mosefolk:'mosefolk',mosekrabbe:'mosekrabbe',krofatter:'krofatter',mumie:'mumie',skarab:'skarab',sandgolem:'sandgolem',solkonge:'solkonge',
  byboer:'byboer',byvagt:'byvagt',klokkesvend:'klokkesvend',borgmester:'borgmester',krystalkryb:'krystalkryb',krystalgolem:'krystalgolem',stenklang:'stenklang',
  rodskytte:'rodskytte',solpraest:'solpraest',klippeulv:'klippeulv',toneprast:'toneprast',lygtemand:'lygtemand',byskygge:'byskygge',muddergolem:'muddergolem',sodkryb:'sodkryb',
  d_ulrik:'d_ulrik',d_fader:'d_fader',d_kok:'d_kok',d_haengt:'d_haengt',d_sol:'d_sol',d_hammer:'d_hammer',d_soester:'d_soester',d_vagt:'d_vagt',d_is:'d_is',d_tone:'d_tone'};
// disse har deres egen figur, selv om de ellers låner en andens udseende
const EGNE={rodkonge:1,krofatter:1,solkonge:1,borgmester:1,stenklang:1,hald:1,solkonge:1,rodkonge:1,krofatter:1,stenklang:1,borgmester:1,skipper:1,stemme:1};
// folk i lejren og ude i verden: efter hvem de er (med stort: navnet på en i lejren), ellers efter deres gamle udseende
const PERS={grethe:'p_sigrid',Esben:'p_gammel',Frode:'p_gammel',Rasmus:'p_gammel',Bertel:'p_gammel',Hemming:'p_gammel',ask:'p_gammel',sylfest:'p_gammel',oluf:'p_gammel',Frej:'p_karl',Bjarke:'p_karl',Tyge:'p_karl',eskil:'p_karl',rolf:'p_karl',kasper:'p_karl',sindre:'p_karl',Gerda:'p_bedste',Karla:'p_bedste',Dorte:'p_bedste',abelone:'p_bedste',asbjoerg:'p_bedste',Vips:'p_dreng',Mikkel:'p_dreng',Lærke:'p_pigebarn',Else:'p_pigebarn',Ase:'p_kone',Gyda:'p_kone',Samira:'p_kone',Runa:'p_kone',runa:'p_kone',Maren:'p_kone',passager:'p_kone',trine:'p_kone',hjordis:'p_kone',rikke:'p_kone',dagny:'p_kone',merete:'p_kone',marie:'p_kone',ejer:'knight',sidsel:'p_pige',henrik:'sv_asger',valdemar:'sv_asger',johanne:'p_pige',eira:'p_pige',regitse:'p_vigga',bente:'p_vigga',elna:'p_vigga',nadia:'p_liv',brok:'p_brok',ulv:'cult',liv:'p_liv',tove:'p_tove',edda:'p_edda',ylva:'p_ylva',vigga:'p_vigga',sune:'p_sune',jake:'p_jake',gogge:'p_gogge',asger:'sv_asger',halvdan:'p_halvdan',signe:'p_signe',traelle:'p_mads',solveig:'p_pige',Asta:'p_pige',Alvilde:'p_pige',Inga:'p_pige'},PLOOK={cult:'p_mads',knight:'p_odd',witch:'p_sigrid',weaver:'p_mads'},person=(id,l)=>PERS[id]??PLOOK[l]??0;
const KONGE={idle:'h_idle',run:'h_walk',walk:'h_walk',hit:['s_hit2'],die:['s_die2'],slag:[['k_a1',.35],['s_a1',.62]],takt:1,boss:1},KAP={...KONGE,slag:[['k_a1',.35],['h_a1',.3]],takt:1.15};
// lys: hvor lyst figurens billede tegnes. ben: hvor langt ud benene skubber stoffet. hoved: midten af hovedet på portrættet, og hvor stort et udsnit
const FIG={skel:{lys:.95,ben:.7,hoved:[0,1.66,0],span:.62},brute:{ru:168,lys:.8,ben:1,hoved:[0,1.45,0],span:1.05},imp:{ru:115,lys:1.05,hoved:[0,.62,0],span:1.1,drej:-.6},
  // ru: hvor mat figuren er, 0 til 255, i stedet for et billede. vaab: null betyder, at figuren selv holder sit våben (eller slår med næverne). gloed: farvede sprækker lyser. F: andre bevægelser end den fjende, den afløser
  loeber:{ru:118,lys:.95,ben:.7,vaab:null,hoved:[0,1.35,.35],span:.8},cult:{ru:167,lys:1,ben:.8,gloed:0,hoved:[0,1.6,0],span:.75},maner:{lys:1.05,ben:.8,vaab:null,hoved:[0,1.6,0],span:.85},wraith:{lys:.95,ben:.8,vaab:null,hoved:[0,1.6,.3],span:.85},
  golem:{ru:152,lys:.8,ben:1,vaab:null,gloed:.15,hoved:[0,1.4,.1],span:1.2},hag:{ru:140,lys:1.05,ben:.7,vaab:null,hoved:[0,1.5,.3],span:.75},anker:{ru:159,lys:1.05,ben:1,vaab:null,hoved:[0,1.4,.2],span:1.3},krabbe:{ru:153,lys:1,hoved:[0,.6,0],span:1.4,drej:-.5},ulv:{ru:176,lys:.85,hoved:[0,.72,.5],span:.9,drej:-.7},hoene:{ru:190,lys:.8,hoved:[0,.8,.3],span:.6},
  abbed:{lys:1.05,ben:.8,vaab:null,gloed:.7,hoved:[0,1.65,0],span:.85},kharn:{lys:1.05,ben:.9,gloed:.8,hoved:[0,1.65,0],span:.95},stemme:{lys:1.25,ben:.6,gloed:.3,hoved:[0,1.65,0],span:.85},lytter:{lys:.85,ben:.6,vinger:1,hoved:[0,1.7,0],span:1},
  ysra:{ru:177,lys:1,ben:.6,hoved:[0,1.65,0],span:.75,F:{svaev:.03}},hald:{lys:1.15,ben:.9,vaab:null,hoved:[0,1.65,0],span:.85,F:{idle:'h_idle',run:'h_walk',walk:'h_walk',hit:['s_hit2'],die:['s_die2'],slag:[['k_a1',.35],['s_a1',.62]],takt:1,boss:1}},rorik:{lys:1.1,ben:.8,vaab:null,hoved:[0,1.6,0],span:.85,F:{idle:'h_idle',run:'h_walk',walk:'h_walk',hit:['s_hit2'],die:['s_die2'],slag:[['k_a1',.35],['h_a1',.3]],takt:1.15,boss:1}},
  brok:{ru:160,lys:.95,ben:1,vaab:null,hoved:[0,1.28,0],span:.85,s:1.08,ret:.9},mads:{ru:173,lys:1,ben:.7,hoved:[0,1.62,0],span:.8,s:1.06},odd:{lys:1,ben:.8,hoved:[0,1.7,0],span:.78,s:1.06},vaks:{ru:164,lys:1,hoved:[0,.72,.5],span:.9,drej:-.7},kone:{ru:162,lys:1,ben:.7,hoved:[0,1.54,0],span:.72,s:1.04},thyra:{ru:188,lys:1,ben:.7,hoved:[0,1.56,0],span:.76,s:1.04,F:{rim:[.05,.08,.1],s:1.04,idle:'h_calm',run:'h_run',walk:'h_walk',hit:['s_hit2'],die:['h_die']}},gammel:{ru:195,lys:1,ben:.8,hoved:[0,1.62,0],span:.78,s:1.03},karl:{ru:200,lys:1,ben:.8,hoved:[0,1.62,0],span:.78,s:1.05},bedste:{ru:190,lys:1,ben:.7,hoved:[0,1.54,0],span:.74,s:.98},dreng:{ru:172,lys:1,ben:.8,hoved:[0,1.62,0],span:.85,s:1},pigebarn:{ru:172,lys:1,ben:.8,hoved:[0,1.62,0],span:.85,s:1},sigrid:{lys:1,ben:.7,hoved:[0,1.54,0],span:.74,s:1.04},
  // af: samme figur som karl, men med egne farver (tools/look/venner.py) og en anden krop. krop: hvor meget tykkere hvert led er, og tilføjelser i dybden (z) og bredden (x). Se venner.js
  jake:{af:'karl',ru:200,lys:1,ben:.95,hoved:[0,1.62,0],span:.8,s:.95,krop:{arm:1.5,fore:1.36,sho:1.3,neck:1.26,sp3:[1.17,1.24],sp2:[1.1,1.14],leg:1.2,shin:1.14}},gogge:{af:'karl',ru:200,lys:1,ben:.85,hoved:[0,1.62,0],span:.78,s:1.15,krop:{arm:1.18,fore:1.12,sho:1.1,neck:1.05,sp3:[1.05,1.08],leg:1.04}},
  // helt: lavet over en af heltenes figurer, i egne farver (FOLK3 i helt3d.js)
  liv:{helt:1,hoved:[0,1.68,0],span:.85,s:1},tove:{ru:151,lys:1,ben:.8,hoved:[0,1.62,0],span:.72,s:1},edda:{ru:169,lys:.75,ben:.7,hoved:[0,1.5,0],span:.72,s:1.04},ylva:{lys:1,ben:.8,hoved:[0,1.56,0],span:.75,s:1.04},vigga:{helt:1,hoved:[0,1.6,0],span:.75,s:.95},pige:{helt:1,hoved:[0,1.6,0],span:.75,s:.97},sune:{helt:1,hoved:[0,1.62,0],span:.72,s:1.03},
  asger:{helt:1,hoved:[0,1.66,0],span:.8,s:1.1},ridder:{helt:1,hoved:[0,1.66,0],span:.8},skygge:{helt:1,hoved:[0,1.62,0],span:.72},signe:{helt:1,hoved:[0,1.62,0],span:.72,s:1},
  // land: sidelandenes egne.
  barktrold:{land:1,ru:187,lys:.95,ben:1,vaab:null,hoved:[0,1.4,.2],span:1.3},loevkryb:{land:1,ru:143,lys:1.05,hoved:[0,.62,0],span:1.1,drej:-.6,rim:[.45,.2,.06]},skovaand:{land:1,ru:156,lys:1.05,ben:.8,vaab:null,hoved:[0,1.6,.3],span:.95},
  rodkonge:{land:1,ru:175,lys:1.1,ben:.8,vaab:null,gloed:.6,hoved:[0,1.75,0],span:1.2,F:{rim:[.12,.3,.06]}},
  mosefolk:{land:1,ru:153,lys:1.05,ben:.7,vaab:null,hoved:[0,1.35,.35],span:.8},mosekrabbe:{land:1,ru:139,lys:1,hoved:[0,.6,0],span:1.4,drej:-.5,rim:[.14,.16,.05]},krofatter:{land:1,lys:1,ben:1,vaab:null,hoved:[0,1.35,0],span:.95,F:{...KAP,s:1.45}},
  mumie:{land:1,lys:.95,ben:.7,vaab:null,hoved:[0,1.55,.2],span:.8},skarab:{land:1,lys:1,hoved:[0,.62,0],span:1.4,drej:-.5,rim:[.3,.2,.06]},sandgolem:{land:1,ru:173,lys:.85,ben:1,vaab:null,gloed:.3,hoved:[0,1.5,0],span:1.3},solkonge:{land:1,lys:1.1,ben:.9,vaab:null,gloed:.25,hoved:[0,1.75,0],span:1.2,F:KONGE},
  byboer:{land:1,ru:167,lys:1,ben:.8,vaab:null,hoved:[0,1.62,0],span:.75},byvagt:{land:1,lys:1.05,ben:.7,vaab:null,hoved:[0,1.6,0],span:.8,F:{vaern:0,idle:'h_idle',run:'h_walk',walk:'h_walk',slag:[['k_a1',.35]]}},klokkesvend:{land:1,lys:.95,ben:1,vaab:null,gloed:.4,hoved:[0,1.6,0],span:1.2},
  borgmester:{land:1,lys:1.2,ben:.8,vaab:null,gloed:.3,hoved:[0,1.75,0],span:1,F:{stav:0,...KONGE}},
  krystalkryb:{land:1,lys:.95,gloed:.08,hoved:[0,.62,0],span:1.2,drej:-.6,rim:[.2,.12,.4]},krystalgolem:{land:1,lys:.9,ben:1,vaab:null,gloed:.25,hoved:[0,1.5,.1],span:1.4},stenklang:{land:1,vaab:null,lys:1.15,ben:.9,gloed:.5,hoved:[0,1.75,0],span:1.2},
  // skin: som gloed, men for de fjender, der har en farve i sidelande.js (den slukker ellers gloed).
  // de sidste otte fjender, der før lånte en andens figur
  rodskytte:{land:1,ru:195,lys:.8,ben:.7,hoved:[0,1.62,0],span:.85},solpraest:{land:1,ru:190,lys:1,ben:.7,hoved:[0,1.66,0],span:.8},klippeulv:{land:1,ru:215,lys:.7,hoved:[0,.78,.5],span:1,drej:-.7},toneprast:{land:1,ru:185,lys:1.1,ben:.8,skin:.4,hoved:[0,1.68,0],span:.95},
  lygtemand:{land:1,ru:195,lys:1.05,ben:.8,vaab:null,skin:1.1,hoved:[0,1.7,.1],span:.95},byskygge:{land:1,ru:200,lys:.9,ben:.8,vaab:null,hoved:[0,1.72,0],span:.95},muddergolem:{land:1,ru:225,lys:1,ben:1,vaab:null,hoved:[0,1.5,.2],span:1.5,F:{s:1.14,idle:'b_idle'}},sodkryb:{land:1,ru:185,lys:1.05,hoved:[0,.6,0],span:1.2,drej:-.6,rim:[.3,.12,.05]},
  // herrerne bag dødsportene
  d_ulrik:{land:1,ru:200,lys:1.1,ben:.8,vaab:null,gloed:.3,hoved:[0,1.75,0],span:1,F:{stav:0,...KONGE}},d_fader:{land:1,ru:190,lys:1.1,ben:.9,vaab:null,gloed:.5,hoved:[0,1.75,.2],span:1.4,F:{rim:[.3,.3,.06]}},d_kok:{land:1,lys:1,ben:.9,vaab:null,hoved:[0,1.75,0],span:1,F:{...KAP,s:1.45}},
  d_haengt:{land:1,ru:195,lys:1.1,ben:.7,vaab:null,hoved:[0,1.8,0],span:.95,F:{arms:null,s:1.6,rim:[.4,.08,.06],...KONGE}},d_sol:{land:1,lys:1.2,ben:.8,vaab:null,gloed:.4,hoved:[0,1.85,0],span:1.1,F:KONGE},d_hammer:{land:1,ru:180,lys:1.05,ben:.9,gloed:.6,hoved:[0,1.7,.1],span:1.1,F:{rim:[.15,.3,.6]}},
  d_soester:{land:1,ru:180,lys:1.05,ben:.6,vaab:null,hoved:[0,1.75,0],span:.9,F:{svaev:.03}},d_vagt:{land:1,ru:195,lys:1.1,ben:.8,vaab:null,gloed:.3,hoved:[0,1.85,0],span:1.05,F:{stav:0,...KONGE}},d_is:{land:1,ru:150,lys:1,ben:.6,vaab:null,hoved:[0,1.8,0],span:1,F:{svaev:.03}},d_tone:{land:1,ru:180,lys:1.15,ben:.9,vaab:null,gloed:.4,hoved:[0,1.75,0],span:1.4}};
/* det, de holder: formen i højre og venstre hånd (vaaben3d.js), eller navnet på en ting i pak.js. En liste er noget at vælge imellem: [chance, form]. fast: følgesvenden beholder sit, uanset hvad den har fået på.
   Dem, der ikke står her, har våbnet med i figuren eller slår med det, de har */
const VB={skel:{R:[[.6,'sword'],[1,'axe']],L:[[.4,'skjold']]},archer:{L:'F_w0'},rodskytte:{L:'F_w0'},solpraest:{R:'staffh'},toneprast:{R:'staffh'},d_hammer:{R:'stor'},vaern:{R:'sword',L:'skjold'},brute:{R:'stor'},cult:{R:'staffh'},stjerne:{R:'staffh'},demon:{R:'D_oekse'},stemme:{R:'N_w0'},ysra:{R:'Q_trefork'},
  sv_asger:{R:'sword',L:'skjold'},sv_thyra:{L:'F_w0',fast:1},sv_mads:{R:'staffh'},knight:{R:'sword',L:'skjold'},weaver:{R:'sabre',L:'sabre'},falk:{L:'F_w0'}},STD={};
const vaaben=e=>{const v=VB[slags(e)];if(!v)return null;const w=e.sid&&typeof svUd==='function'?svUd(e.sid).w:null,q=w?w.q:e.id?1:0;
  const valg=(L,i)=>{if(!Array.isArray(L))return L;const x=Math.sin((e.seed||0)*91.7+i*47.3)*9871.1,u=x-Math.floor(x);const p=L.find(p=>u<p[0]);return p&&p[1]},ny=ic=>ic&&(/^[DQ]_/.test(ic)?ic:STD[ic+q]||(STD[ic+q]={ic,q}));
  return{R:v.R&&w&&VAABEN.TIL[w.ic]&&!v.fast?w:ny(valg(v.R,5)),L:ny(valg(v.L,6))}};
const D={},klar={};
const script=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>no(Error(u));document.head.append(s)});
function geo(d,navn){const g=new T.BufferGeometry(),A=(k,s,z,N)=>g.setAttribute(k,new T.BufferAttribute(d[s],z,N)),q=d.p,p=new Float32Array(d.n*3);for(let i=0;i<p.length;i++)p[i]=q[i]*d.s;
  g.setAttribute('position',new T.BufferAttribute(p,3));A('normal','no',4,true);A('uv','uv',2,true);A('skinIndex','si',4,false);A('skinWeight','sw',4,true);LET.paa(g,d.ix,LET.til(navn,d.ix));g.computeBoundingSphere();for(const k of['p','no','uv','si','sw','ix'])delete d[k];return g}
/* Figurerne hentes først, når et område har brug for dem. Til den er her, står der en skygge (gfx.js). HOLD er dem, der er brug for nu; resten slippes ud af grafikkortet og lægges selv op igen, hvis de kommer tilbage */
let hold=new Set(),naar=null;const vent={};
/* er figuren ved at blive vist, lægges dens billeder på grafikkortet ét ad gangen (forud.js). Hentes den i forvejen, venter de */
const paaKort=(n,L)=>window.FORUD&&hold.has(n)?FORUD.laeg(L):0;
// ru: figuren er lige mat overalt og uden metal, så ét punkt gør det ud for billedet (sparer en fil)
const jaevn=v=>{const t=new T.DataTexture(new Uint8Array([0,v,0,255]),1,1);t.needsUpdate=true;return t};
/* en anden krop på samme figur: hvert punkt skubbes ud fra det led, det sidder på, så meget som FIG.krop siger. Vægtene er bløde, så der kommer ingen sprækker */
const VED={arm:'fore',fore:'hand',leg:'shin',shin:'foot',sho:'arm',neck:'head',sp2:'sp3',sp3:'neck'};
function krop(g,led,K){const p=g.attributes.position.array.slice(),si=g.attributes.skinIndex.array,sw=g.attributes.skinWeight.array,N=LOOK.NAMES,n=p.length/3;
  const L=N.map(b=>{const s=/^(arm|fore|leg|shin|sho)([LR])$/.exec(b),k=s?s[1]:b;if(K[k]==null||!led[b])return null;const a=led[b],e=led[VED[k]+(s?s[2]:'')],d=[e[0]-a[0],e[1]-a[1],e[2]-a[2]],l=d[0]*d[0]+d[1]*d[1]+d[2]*d[2];return{a,d,l,f:[].concat(K[k])}});
  for(let i=0;i<n;i++){let x=0,y=0,z=0;for(let j=0;j<4;j++){const w=sw[i*4+j]/255,b=w&&L[si[i*4+j]];if(!b)continue;const q=[p[i*3]-b.a[0],p[i*3+1]-b.a[1],p[i*3+2]-b.a[2]],t=(q[0]*b.d[0]+q[1]*b.d[1]+q[2]*b.d[2])/b.l,fx=b.f[0]-1,fz=(b.f[1]??b.f[0])-1;x+=(q[0]-b.d[0]*t)*fx*w;y+=(q[1]-b.d[1]*t)*fx*w;z+=(q[2]-b.d[2]*t)*fz*w}p[i*3]+=x;p[i*3+1]+=y;p[i*3+2]+=z}
  const u=new T.BufferGeometry();for(const k in g.attributes)u.setAttribute(k,k==='position'?new T.BufferAttribute(p,3):g.attributes[k]);u.setIndex(g.index);u.groups=g.groups;Object.assign(u.userData,g.userData);u.setDrawRange(g.drawRange.start,g.drawRange.count);u.computeBoundingSphere();return u}
const afledt=n=>{const F=FIG[n],B=FIG[F.af];return Promise.all([enkelt(F.af),I.loadT(`m3_${n}.webp`,1)]).then(async([,a])=>{if(!B.geo)throw Error(F.af);await paaKort(n,[a]);F.tex=[a,B.tex[1],jaevn(F.ru)];F.geo=krop(B.geo,D[F.af].led,F.krop);F.h3=folk(n,D[F.af],F);klar[n]=1;if(naar)naar(n)})};
const enkelt=n=>vent[n]||(vent[n]=(FIG[n].af?afledt(n):FIG[n].helt?HELT3D.folk(n,FIG[n]).then(()=>paaKort(n,FIG[n].tex)).then(()=>{klar[n]=1;if(naar)naar(n)}):Promise.all([Promise.resolve(window.M3D&&M3D[n]||script(`m3_${n}.js`)).then(()=>PAKUD.pust(M3D[n])),I.loadT(`m3_${n}.webp`,1),I.loadT(`m3_${n}_n.webp`),FIG[n].ru?jaevn(FIG[n].ru):I.loadT(`m3_${n}_rm.webp`),LET.hent(FIG[n].land?'land':'m3')]).then(async q=>{await paaKort(n,q.slice(1,4));return q}).then(([p,a,b,c])=>{const d=D[n]=M3D[n],F=FIG[n];HELT3D.lag(d,p,0,['p','no','uv','si','sw','ix']);F.tex=[a,b,c];F.geo=geo(d,n);if(d.led)F.h3=folk(n,d,F);klar[n]=1;if(naar)naar(n)})).catch(()=>{delete window.M3D?.[n];setTimeout(()=>{delete vent[n]},15000)}));
/* områdets fjender: hent det, der mangler, og slip det, der ikke bruges */
function omraade(L){if(!I)return;const h=new Set;for(const k of L)if(TIL[k])h.add(TIL[k]);for(const n of h)if(!klar[n])enkelt(n);
  for(const n in klar)if(hold.has(n)&&!h.has(n)){const F=FIG[n];if(F.c&&typeof H!=='undefined'&&H&&H.cls===F.c)continue;if(F.grej){F.grej.dispose();F.grej=null}for(const x of F.tex)x.dispose();F.geo.dispose()}hold=h}
/* det samme, men uden at slippe det, der er i brug: nogen er kommet til, mens man er der */
const ogsaa=L=>{for(const k of L){const n=TIL[k];if(n){hold.add(n);if(!klar[n])enkelt(n)}}};
/* hentes i forvejen, men er ikke i brug endnu */
const forvent=k=>{const n=TIL[k];return n&&!klar[n]?enkelt(n):Promise.resolve()};
const billeder=()=>[...hold].flatMap(n=>klar[n]&&FIG[n].tex||[]),bruger=c=>[...hold].some(n=>FIG[n].c===c);
/* er der våben, som nogen her holder, på vej? */
const vaabenVenter=L=>{let v=0;for(const e of L){const q=vaaben(e);if(q)for(const w of[q.R,q.L]){const t=w&&w.ic&&VAABEN.TIL[w.ic];const f=t&&VAABEN.fil(w);if(t&&!VAABEN.FIG[f].geo){VAABEN.hent(f);v=1}}}return v};
/* overfladen er heltens, men uden rustning. uGl: x lader de kraftige farver lyse, y bytter rød og blå (isgolem) */
function mflade(F,rim,is,fjer){const m=HELT3D.flade(rim,F.tex,F.lys),u=m.userData.u.uGl={value:new T.Vector2(F.gloed||0,is?1:0)},f=m.onBeforeCompile,A='uniform sampler2D uRM;',B='float hS=0.;';
  m.onBeforeCompile=s=>{f(s);let q=s.fragmentShader;if(!q.includes(A)||!q.includes(B))return console.error('monstre3d: fladen passer ikke');s.uniforms.uGl=u;if(fjer)s.uniforms.uFjer=m.userData.u.uFjer;
    s.fragmentShader=q.replace(A,A+'uniform vec2 uGl;'+(fjer?'uniform vec3 uFjer;':'')).replace(B,'{float gM=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b));vM.z=uGl.x*smoothstep(.16,.5,gM-min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b)));if(uGl.y>.5)diffuseColor.rgb=diffuseColor.bgr;'+(fjer?'diffuseColor.rgb*=mix(uFjer,vec3(1.),smoothstep(.55,.75,(gM-min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b)))/(gM+.001)));':'')+'}'+B)};
  const K=fjer?'monster3f':'monster3g';if(fjer)m.userData.u.uFjer={value:new T.Vector3(...fjer)};m.customProgramCacheKey=()=>K;return LET.husk(m,K)}
/* det, look.js skal bruge for at sætte figuren på spillets skelet: figuren er lavet i sin egen stilling, og A drejer hvert led på plads */
function folk(n,d,F){return{navn:n,tag(){},led:d.led,CH:d.CH,geo:F.geo,TAL:{ben:F.ben},vaab:F.vaab,F:F.F,stof:F.vinger?Object.keys(d.CH).filter(k=>k[0]!=='c'):Object.keys(d.CH),
  // kappe og vinger; et eget våben får et usynligt mærke, så lys og klingespor kan finde spidsen; isgolemen er golemen med blå sprækker
  klar(f,e){f.kappe=!!d.CH.cM;f.vinger=F.vinger;if(F.vaab===null&&!f.w.R){const m=new T.Object3D();m.position.set(-.065,-.012,.01);f.bn.handR.add(m);f.w.R={n:'egen',m}}if(slags(e)==='isgolem')f.mat.userData.u.uGl.value.y=1},flade:rim=>mflade(F,rim),
  binding:navne=>navne.map(k=>{const M=new T.Matrix4(),N=d.CH[k.slice(0,-1)];if(d.p0[k]){M.makeRotationFromQuaternion(new T.Quaternion(...d.A[k]));M.multiply(new T.Matrix4().makeTranslation(...d.p0[k].map(x=>-x)))}else if(N)M.makeTranslation(...N[+k.slice(-1)].map(x=>-x));return M})}}
const har=k=>{const n=TIL[k];return n&&klar[n]?n:null},til=k=>{const n=TIL[k];if(!n)return null;if(klar[n])return n;enkelt(n);return null};
// samme regel som look.js: den figur, fjenden vises med
const navn=(k,l)=>EGNE[k]?k:typeof PPL!=='undefined'&&PPL[k]&&person(k,l)||l,slags=e=>e.hund?'hund':e.T&&TIL[e.T.fig]?e.T.fig:e.sid&&TIL['sv_'+e.sid]?'sv_'+e.sid:e.k==='npc'?person(e.id==='landsby'||e.id==='nyt'?e.n:e.id,e.look)||e.look:EGNE[e.k]?e.k:!e.lk&&e.T&&e.T.ny||e.look||e.k;
const billede=n=>{const F=FIG[n];return F.ik||(F.ik=new T.MeshStandardMaterial({map:F.tex[0],normalMap:F.tex[1],roughnessMap:F.tex[2],metalnessMap:F.tex[2],roughness:1,metalness:.5,color:new T.Color(2,2,2.1)}))};

/* ---------- Edderkoppen ---------- */
// tal for gangen: hvor langt kroppen når, før en fod flyttes, hvor længe et skridt varer, og hvor højt foden løftes
const GANG={skridt:.17,tid:.1,loeft:.13,duk:.06};
const a1=V3(),a2=V3(),a3=V3(),a4=V3(),op=V3(),q=new T.Quaternion(),eu=new T.Euler(),NUL=new T.Matrix4();
class Edderkop{
  constructor(e,n='imp'){const d=D[n],F=FIG[n];this.navn=n;this.klo=d.klo;this.ny=1;this.K={s:1};this.w={};this.mat=mflade(F,F.rim||[.4,.14,.05]);this.g=new T.Group();this.rod=new T.Group();this.g.add(this.rod);this.mesh=LET.net(new T.SkinnedMesh(F.geo,this.mat));this.rod.add(this.mesh);this.mesh.castShadow=this.mesh.receiveShadow=true;this.mesh.frustumCulled=false;
    this.kn=Object.values(d.kn).map(p=>V3(...p));const led=[...this.kn];this.ben=d.ben.map(b=>{const[h,k,a,f]=b.map(p=>V3(...p));led.push(h,k,a);return{h,k,a,f,r1:k.clone().sub(h).normalize(),r2:f.clone().sub(k).normalize(),l1:k.distanceTo(h),l2:f.distanceTo(k),ka:a.clone().sub(k),v:V3(),fra:V3(),til:V3(),t:0,foer:f.z>.3?1:0}});
    [...this.ben].sort((a,b)=>Math.atan2(a.f.x,a.f.z)-Math.atan2(b.f.x,b.f.z)).forEach((b,i)=>b.hold=i%2);
    this.b=led.map(p=>{const b=new T.Bone();b.position.copy(p);this.mesh.add(b);return b});this.mesh.bind(new T.Skeleton(this.b,led.map(p=>new T.Matrix4().makeTranslation(-p.x,-p.y,-p.z))),NUL);LET.skelet(this.mesh.skeleton,this);this.mesh.children=[];this.g.matrixWorldAutoUpdate=false;this.gi=new T.Matrix4();
    this.bn=new Proxy({head:this.b[1]},{get:(o,k)=>o[k]||this.b[0]});this.a=0;this.k=0;this.d=0;this.stg=0;this.fart=V3();this.foer=null;this.fas=(e.seed||0)%7;I.scene.add(this.g)}
  styr(e,t,dt){if(LET.ro(this,e))return;const g=this.g,gi=this.gi,s=g.scale.x,b=this.b,mod=(v,m,f)=>v+(m-v)*(1-Math.exp(-dt*f)),m=e.mv||0;
    this.a=mod(this.a,e.dead?0:e.windK||0,20);this.k=mod(this.k,!e.dead&&e.sw>0?1:0,30);this.stg=mod(this.stg,!e.dead&&e.stag>0?1:e.hurt>0&&!e.dead?.5:0,22);this.d=mod(this.d,e.dead?1:0,9);
    g.updateMatrix();g.matrixWorld.copy(g.matrix);gi.copy(g.matrixWorld).invert();const ny=!this.foer;if(ny)this.foer=g.position.clone();
    if(dt>0){a1.copy(g.position).sub(this.foer).divideScalar(dt);a1.y=0;if(a1.length()>12)a1.setLength(0);this.fart.lerp(a1,1-Math.exp(-dt*12))}const hop=g.position.distanceTo(this.foer)>1.5;this.foer.copy(g.position);
    // kroppen: vugger i gang, rejser sig før et slag og kaster sig frem i det
    const u=Math.sin(t*2.3+this.fas),v=Math.sin(t*21+this.fas)*m,py=(u*.012+Math.abs(v)*.022-GANG.duk*m+.16*this.a-.05*this.k)*(1-this.d),pz=-.12*this.a+.2*this.k-.1*this.stg,rx=-.5*this.a+.28*this.k-.3*this.stg+.05*m,rz=v*.05+this.stg*.15*Math.sin(t*26);
    q.setFromEuler(eu.set(rx,0,rz));const c=this.kn[0];op.set(c.x,c.y+py,c.z+pz);const paa=(o,p)=>o.copy(p).sub(c).applyQuaternion(q).add(op);
    for(let i=0;i<3;i++){paa(b[i].position,this.kn[i]);b[i].quaternion.copy(q)}
    if(this.klo){for(const i of[1,2]){const s=i===1?1:-1;b[i].quaternion.multiply(q2.setFromEuler(eu.set(-.7*this.a+.75*this.k+.06*Math.sin(t*1.7+i*2+this.fas),s*(.35*this.a-.45*this.k),s*.05*Math.sin(t*2.3+i))))}}
    else{b[1].quaternion.multiply(q2.setFromEuler(eu.set(-.25*this.a+.5*this.k+u*.03,Math.sin(t*.9+this.fas)*.22*(1-m)*(1-this.a),v*.04)));b[2].quaternion.multiply(q2.setFromEuler(eu.set(.1*u-.2*this.a,v*.08,0)))}
    const gaar=[0,0];for(const l of this.ben)if(l.t>0)gaar[l.hold]++;
    this.ben.forEach((l,i)=>{
      // foden står, hvor den er sat i verden, til kroppen er nået for langt væk. Benene går i to hold på tre
      const hjem=a1.copy(l.f).setY(0).applyMatrix4(g.matrixWorld);if(ny||hop){l.v.copy(hjem);l.t=0}
      const maal=a2.copy(hjem).addScaledVector(this.fart,GANG.tid*1.1);
      if(l.t>0){l.t+=dt/GANG.tid;l.til.copy(maal);if(l.t>=1){l.v.copy(l.til);l.t=0}}else{const h=Math.hypot(hjem.x-l.v.x,hjem.z-l.v.z);if(h>GANG.skridt*s&&!gaar[1-l.hold]||h>GANG.skridt*s*2.6){l.fra.copy(l.v);l.t=.001;gaar[l.hold]++}}
      const f=a3;let y=l.f.y;if(l.t>0){f.lerpVectors(l.fra,l.til,l.t);y+=Math.sin(l.t*Math.PI)*GANG.loeft}else f.copy(l.v);f.applyMatrix4(gi);f.y=y;
      if(l.foer&&this.a+this.k>.02){const w=clamp(this.a*1.1,0,1);f.lerp(a4.set(l.f.x*.75,.62+.08*Math.sin(t*30+i),l.f.z*1.12),w);if(this.k>.02&&w<.5)f.z+=.16*this.k}
      if(this.d>.01)f.lerp(a4.set(l.f.x*.34,.1,l.f.z*.34),this.d);
      const H=paa(b[3+i*3].position,l.h),n=a1.copy(f).sub(H),L=clamp(n.length(),Math.abs(l.l1-l.l2)+.02,l.l1+l.l2-.004);n.normalize();op2.set(0,1,0).addScaledVector(n,-n.y).normalize();
      const ca=clamp((l.l1*l.l1+L*L-l.l2*l.l2)/(2*l.l1*L),-1,1),K=b[4+i*3].position.copy(H).addScaledVector(n,ca*l.l1).addScaledVector(op2,Math.sqrt(1-ca*ca)*l.l1);
      b[3+i*3].quaternion.setFromUnitVectors(l.r1,a2.copy(K).sub(H).normalize());const E=a4.copy(H).addScaledVector(n,L);q2.setFromUnitVectors(l.r2,a2.copy(E).sub(K).normalize());b[4+i*3].quaternion.copy(q2);b[5+i*3].quaternion.copy(q2);b[5+i*3].position.copy(l.ka).applyQuaternion(q2).add(K)});
    this.rod.rotation.z=Math.PI*this.d;this.rod.position.y=.42*this.d;this.rod.updateMatrixWorld(true);LET.led(b,0,b.length);this.nyt=1}
}
const q2=new T.Quaternion(),op2=V3();
return{TIL,ben8:n=>!!(n&&D[n]&&D[n].kn),egen:e=>{const n=til(slags(e));return!!(n&&FIG[n].land)},FIG,GANG,vaaben,person:e=>{const n=til(slags(e));return n?{h3:FIG[n].h3,s:FIG[n].s,stav:0,ret:FIG[n].ret||.75,bag:FIG[n].bag}:null},omraade,ogsaa,forvent,billeder,bruger,vaabenVenter,slags,navn,har,dyr:(n,rim,fjer)=>({geo:FIG[n].geo,mat:mflade(FIG[n],rim,0,fjer),rig:D[n].rig}),til,billede,Edderkop,h3:k=>{const n=til(k);return n&&FIG[n].h3||null},klar,get venter(){return[...hold].some(n=>!klar[n])},set naar(f){naar=f},bind(i){I=i}}
})();
