/* Askedyb: de færdige 3D-helte. Hver klasse har en figur, der er lavet til spillet med Meshy.
   Figurerne sidder direkte på spillets eget skelet (look.js), så løb, slag, rul, evner og våben er de samme som før.
   Spillerens egen helt bruger dem, og Liv, Tove og Vigga i deres egne farver og tøj (FOLK3).
   Filerne laves af tools/look/nh_*.py (Skyggevæver) og h3_*.py (de fire andre). En figur hentes først, når dens klasse skal bruges */
window.HELT3D=(()=>{
'use strict';
const T=THREE;let I=null;
/* tal for hver figur. lys: hvor meget billedet lysnes. tal: hvor meget ryg og hoved rettes op, og hvor langt ud benene skubber stoffet.
   ton: lysets styrke, før en farve lægges på, og hvor det lyse på figuren (kanter og nitter) skifter til kantens farve. uden: dele, figuren har i forvejen */
// Heltene og falken er lavet til spillet med Meshy og er vores egne
const FIG={
  weaver:{id:'vae',lys:2.2,tal:{ryg:.5,hoved:.8,ben:.82},ton:[14,50,51]},
  knight:{id:'rid',lys:1,tal:{ryg:.6,hoved:.7,ben:.95},ton:[7.2,1.6,3],staerk:1.5},
  witch:{id:'hek',lys:1.1,tal:{ryg:.5,hoved:.7,ben:.75},ton:[11,2,4]},
  binder:{id:'sja',lys:1.5,tal:{ryg:.6,hoved:.95,ben:.8},ton:[9,50,51]},
  falk:{id:'jae',lys:.95,tal:{ryg:.7,hoved:1,ben:.7},ton:[4.1,50,51]}};
/* stoffets led om hoften på Skyggevævers figur. De andre har deres med i filen */
const NHCH={};for(const[a,d,r]of[['FL',32,[.19,.21,.225]],['SL',90,[.2,.225,.24]],['BL',150,[.16,.185,.21]],['BR',-150,[.16,.185,.21]],['SR',-90,[.2,.225,.24]],['FR',-32,[.19,.21,.225]]]){const q=d*Math.PI/180;NHCH['s'+a]=[.955,.8,.62].map((y,i)=>[r[i]*Math.sin(q),y,.0297+r[i]*Math.cos(q)])}
/* pakker lagene ud igen (tools/look/nh_pak.py): hvert tal er forskellen fra det forrige, og hver byte har sin egen strøm */
const LAG=[['p',Int16Array,3,1],['no',Int8Array,4,1],['uv',Uint16Array,2,1],['m',Uint8Array,1,0],['sk',Uint8Array,1,1],['si',Uint8Array,4,0],['sw',Uint8Array,4,0],['ix',Uint16Array,1,1]];
function lag(o,b,at,med){for(const[k,C,a,f]of LAG){if(!med.includes(k))continue;const n=k==='ix'?o.t:o.n,y=C.BYTES_PER_ELEMENT,u=o[k]=new C(n*a);for(let c=0;c<a;c++){let v=0;for(let i=0;i<n;i++){const w=y===2?b[at+i]|b[at+n+i]<<8:b[at+i];v=f?v+w:w;u[i*a+c]=v}at+=n*y}}return at}
/* kun én gang, også når to vil have den samtidig, eller et billede manglede første gang, og der prøves igen */
const pakUd=(P,L)=>P.ok||(P.ok=pakUd1(P,L));
async function pakUd1(P,L){const b=await PAKUD.pust(P);let at=0;for(const o of L)at=lag(o,b,at,P.l?P.l.vinge?['p','no','uv','ix']:['p','no','m','sk','si','sw','ix']:P.reg?['p','no','uv','m','si','sw','ix']:['p','no','uv','si','sw','ix'])}
const script=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>no(Error(u));document.head.append(s)});
const uden=(g,ix,ud,L)=>{const fri=ix=>{const u=[];for(let i=0;i<ix.length;i+=3)if(!(ud(ix[i])&&ud(ix[i+1])&&ud(ix[i+2])))u.push(ix[i],ix[i+1],ix[i+2]);return new Uint16Array(u)};const n=new T.BufferGeometry();for(const k in g.attributes)n.setAttribute(k,g.attributes[k]);LET.paa(n,fri(ix),L&&L.map(fri));n.boundingSphere=g.boundingSphere;return n};
/* aReg fortæller, hvilken del af kroppen et punkt hører til, så læder og stof kan få farve efter det, man har på.
   x: hætte, y: krop, z: arme, w: ben. Under nul er x kappe og kjole, og y er noget, der lyser. Hud og hår har ingen del og skifter aldrig farve */
const DEL=[[127,0,0,0],[0,127,0,0],[0,0,127,0],[0,0,0,127],[-127,0,0,0],[0,0,0,0],[0,-127,0,0]];
function bygGeo(D,navn){const L=LET.til(navn,D.ix);const g=new T.BufferGeometry(),n=D.n,A=(k,s,z,N)=>g.setAttribute(k,new T.BufferAttribute(D[s],z,N));
  const q=D.p,p=new Float32Array(n*3);for(let i=0;i<p.length;i++)p[i]=q[i]*D.s;g.setAttribute('position',new T.BufferAttribute(p,3));A('normal','no',4,true);A('uv','uv',2,true);A('skinIndex','si',4,false);A('skinWeight','sw',4,true);const ix=D.ix,R=new Int8Array(n*4);LET.paa(g,ix,L);g.computeBoundingSphere();let bar=g;
  if(D.m){for(let i=0;i<n;i++)R.set(DEL[D.m[i]],i*4);g.setAttribute('aReg',new T.BufferAttribute(R,4,true))}
  else{const N=LOOK.NAMES,si=D.si,sw=D.sw,K=new Uint8Array(n);for(let i=0;i<n;i++){let kog=0;const v=[0,0,0,0];for(let m=0;m<4;m++){const w=sw[i*4+m],b=N[si[i*4+m]];if(!w)continue;v[/head/.test(b)?0:/fore|hand/.test(b)?2:/shin|foot|toe/.test(b)?3:1]+=w;if(b==='sp3'&&w>252)kog=1}for(let m=0;m<4;m++)R[i*4+m]=v[m]>>1;const y=p[i*3+1];K[i]=kog&&p[i*3+2]<-.10&&y>1.04&&y<1.75?1:0}
    // Skyggevæver uden koggeret, til når en kappe dækker ryggen
    g.setAttribute('aReg',new T.BufferAttribute(R,4,true));bar=uden(g,ix,i=>K[i],L)}
  for(const k of['p','no','uv','m','si','sw','ix'])delete D[k];return[g,bar]}
const REGH='varying vec4 vReg;uniform vec4 uReg[5];uniform vec3 uKan[5];uniform vec3 uTon;uniform vec4 uHaar;',REGF='{float zk=max(-vReg.x,0.);vec4 zr=vec4(max(vReg.xy,0.),vReg.zw);vec4 t=uReg[0]*zr.x+uReg[1]*zr.y+uReg[2]*zr.z+uReg[3]*zr.w+uReg[4]*zk;vec3 kk=uKan[0]*zr.x+uKan[1]*zr.y+uKan[2]*zr.z+uKan[3]*zr.w+uKan[4]*zk;float l=dot(diffuseColor.rgb,vec3(.3,.59,.11))*uTon.x;diffuseColor.rgb=mix(diffuseColor.rgb,mix(t.rgb*clamp(l,.12,2.),kk*clamp(l*.4,.3,1.4),smoothstep(uTon.y,uTon.z,l)),t.a);float hm=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b));diffuseColor.rgb=mix(diffuseColor.rgb,uHaar.rgb*clamp(hm*2.2,.15,2.),uHaar.w*step(dot(abs(vReg),vec4(1.)),.3)*smoothstep(.3,.2,(hm-min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b)))/(hm+.001)));}',
  /* støv og ridser efter kamp (slid.js). uSlid er støv og ridser fra 0 til 1. Støvet samler sig nederst og i pletter, og ridserne er tynde streger, lyse i metal og mørke i læder og stof. Hud og hår (hud) får næsten intet, og det, der gløder, bliver ikke dækket */
  SLIDH='uniform vec2 uSlid;uniform vec3 uStoev;',SLIDK=hud=>`if(uSlid.x+uSlid.y>.004){float hu=${hud},gl=1.-min(vM.z*2.,1.),n1=texture2D(uFx,vLP.xy*.55+vLP.zz*.4).b,n2=texture2D(uFx,vLP.xy*2.3+vLP.zz*1.7+.37).b;
    float rs=0.;if(uSlid.y>.02)for(int i=0;i<2;i++){float fi=float(i);vec2 w=vec2(vLP.x+vLP.z*.7,vLP.y+fi*.37)*(7.+3.5*fi),id=floor(w);vec3 h=fract(sin(vec3(dot(id,vec2(12.99,78.23)),dot(id,vec2(39.35,11.14)),dot(id,vec2(73.16,52.24)))+fi*7.)*43758.5);vec2 d=w-id-.5-(h.xy-.5)*.4;float an=.5+h.x*1.7,u=d.x*cos(an)+d.y*sin(an),v=d.y*cos(an)-d.x*sin(an)+u*u*.25;rs=max(rs,smoothstep(.055,.012,abs(v)+.05*abs(u))*smoothstep(.48,.25,abs(u))*step(h.z,uSlid.y*.75));}rs*=hu*gl;
    diffuseColor.rgb=mix(diffuseColor.rgb,mix(diffuseColor.rgb*.25,vec3(.62,.6,.56),smoothstep(.2,.5,vM.y)),rs*.8);
    float st=smoothstep(1.-uSlid.x*.56,1.4-uSlid.x*.46,n1*.62+n2*.5+.5*smoothstep(1.25,.05,vLP.y))*hu*gl*min(1.,uSlid.x*3.);diffuseColor.rgb=mix(diffuseColor.rgb,uStoev*(.55+.8*n2),st*.68);vM.x=mix(vM.x,.95,st);vM.y*=1.-.85*st;}`,
  regStd=F=>({uSlid:{value:new T.Vector2(0,0)},uStoev:{value:new T.Vector3(.2,.155,.105)},uReg:{value:[0,0,0,0,0].map(()=>new T.Vector4(0,0,0,0))},uKan:{value:[0,0,0,0,0].map(()=>new T.Vector3(0,0,0))},uTon:{value:new T.Vector3(...F.ton)},uHaar:{value:new T.Vector4(0,0,0,0)}});
/* overfladen: figurens egne billeder i spillets lys. aMat (ruhed, metal, glød) læses fra et billede i stedet for fra punkterne. F er heltens figur, og uden den (monstrene) er der ingen farver at skifte */
function flade(rim,te,lys,F){const m=new T.MeshStandardMaterial({map:te[0],normalMap:te[1]});m.color.multiplyScalar(lys);
  m.userData.u={uRim:{value:new T.Color(...rim).multiplyScalar(.6)},uTint:{value:new T.Vector4(0,0,0,0)},uFlash:{value:0},uRM:{value:te[2]},...(F?regStd(F):{})};I.patch(m,{model:1,ny:1});const f=m.onBeforeCompile,byt=(s,a,b)=>{if(!s.includes(a))console.error('helt3d mangler',a);return s.replace(a,b)};
  m.onBeforeCompile=s=>{f(s);s.vertexShader=byt(byt(s.vertexShader,'attribute vec4 aMat;varying vec4 vM;',F?'attribute vec4 aReg;varying vec4 vReg;':''),'vM=aMat;',F?'vReg=aReg;':'');let q=s.fragmentShader;
    q=byt(q,'varying vec4 vM;','vec4 vM=vec4(.7,0.,0.,0.);uniform sampler2D uRM;'+(F?REGH+SLIDH:''));if(F)q=byt(q,'float hS=0.;',REGF+'float hS=0.;');
    q=byt(q,'float hS=0.;','{vec4 rm=texture2D(uRM,vMapUv);vM=vec4(clamp(rm.g,.05,1.),rm.b,'+(F?'max(-vReg.y,0.)':'0.')+',0.);}'+(F?SLIDK('mix(.22,1.,step(.3,dot(abs(vReg),vec4(1.))))'):'')+'float hS=0.;');
    q=byt(q,'float k=(1.-vM.y)*(1.-min(vM.z*2.,1.))*.55;','float k=0.;');
    s.fragmentShader=byt(q,'{vec3 sx=dFdx(-vViewPosition)','{vec3 mN=texture2D(normalMap,vNormalMapUv).xyz*2.-1.;normal=normalize(tbn*mN);}\n{vec3 sx=dFdx(-vViewPosition)')};
  m.customProgramCacheKey=()=>F?'helt3d':'monster3d';return LET.husk(m,F?'helt3d':'monster3d')}
/* ---------- Rustning ---------- */
// materialer i helt_ru_*.js: metal, kant, læder, stof, glød, mørk, foer. [rød, grøn, blå, ruhed, metal, glød]
const LAE=[.075,.04,.022,.7,0,0],MOE=[.012,.012,.016,.8,.3,0];
const PAL={
  jern:{m:[.17,.165,.165,.5,.85],k:[.2,.115,.055,.5,.8],s:[.05,.045,.045],f:[.03,.026,.03],g:[.5,.3,.12],l:0},
  staal:{m:[.36,.39,.46,.36,.95],k:[.1,.17,.42,.34,.9],s:[.022,.04,.12],f:[.02,.02,.04],g:[.25,.5,1.2],l:.9},
  guld:{m:[.12,.115,.13,.36,.95],k:[.82,.48,.12,.3,.95],s:[.13,.018,.02],f:[.05,.012,.016],g:[1.2,.65,.15],l:.9},
  saet:{m:[.24,.31,.29,.34,.95],k:[.62,.7,.62,.3,.95],s:[.012,.1,.06],f:[.01,.04,.03],g:[.2,1.2,.55],l:1},
  unik:{m:[.055,.04,.045,.33,.95],k:[.72,.27,.07,.32,.95],s:[.09,.012,.014],f:[.13,.03,.01],g:[1.5,.42,.08],l:1},
  knogle:{m:[.5,.43,.32,.7,0],k:[.2,.12,.07,.6,.2],s:[.12,.1,.08],f:[.55,.48,.36],g:[.4,1.1,.8],l:.8},
  ridder:{m:[.5,.52,.56,.3,.95],k:[.7,.48,.16,.3,.95],s:[.16,.02,.025],f:[.05,.02,.02],g:[1.2,.8,.3],l:.8},
  vaever:{m:[.13,.1,.2,.35,.95],k:[.5,.42,.7,.32,.95],s:[.06,.022,.13],f:[.03,.015,.06],g:[.6,.25,1.4],l:1},
  heks:{m:[.2,.07,.04,.45,.8],k:[.85,.45,.12,.3,.95],s:[.17,.025,.015],f:[.05,.015,.01],g:[1.5,.5,.1],l:1}};
// folk, der er lavet over en helts figur (c). Hver har to egne farver (p og q), eget tøj og eventuelt egen hårfarve, så ingen af dem kan forveksles med en helt.
// reg er farven på hætte, krop, arme, ben og kjole, og del er tøjet: [navn, farve]
const FOLK3={
  liv:{c:'witch',p:{m:[.3,.33,.42,.4,.9],k:[.75,.78,.9,.35,.9],s:[.05,.13,.42],f:[.02,.04,.12],g:[.3,.6,1.4],l:.8},q:{m:[.5,.55,.65,.4,.9],k:[.75,.78,.9,.35,.9],s:[.3,.36,.5],f:[.1,.12,.2],g:[.3,.6,1.4],l:.8},reg:['pppqp',.9],del:[['hat','p']]},
  vigga:{c:'witch',haar:[.3,.13,.05,1],p:{m:[.3,.2,.1,.6,.4],k:[.75,.5,.2,.45,.7],s:[.4,.24,.075],f:[.16,.08,.03],g:[.9,.6,.2],l:0},q:{m:[.25,.12,.08,.6,.4],k:[.6,.4,.18,.45,.7],s:[.26,.05,.035],f:[.12,.03,.02],g:[.9,.6,.2],l:0},reg:['qppqp',.88],del:[['c1','q']]},
  // de unge kvinder i lejren: Asta, Alvilde, Solveig og Inga
  pige:{c:'witch',haar:[.62,.44,.2,1],p:{m:[.3,.24,.14,.6,.4],k:[.7,.6,.35,.45,.7],s:[.06,.17,.2],f:[.03,.09,.1],g:[.9,.7,.4],l:0},q:{m:[.3,.24,.14,.6,.4],k:[.7,.6,.35,.45,.7],s:[.4,.33,.22],f:[.2,.15,.09],g:[.9,.7,.4],l:0},reg:['pqppq',.9],del:[['c1','p']]},
  sune:{c:'binder',p:{m:[.3,.22,.1,.5,.7],k:[.85,.6,.18,.35,.9],s:[.2,.045,.24],f:[.1,.03,.12],g:[.9,.5,1],l:0},q:{m:[.3,.22,.1,.5,.7],k:[.85,.6,.18,.35,.9],s:[.42,.27,.05],f:[.16,.08,.03],g:[.9,.6,.2],l:0},reg:['pqpqp',.9],del:[['c1','q']]},
  // dem, der kæmper ved ens side: følgesvenden Asger, Signe, helligdommens riddere og skyggen af en selv
  asger:{c:'knight',p:{m:[.34,.29,.2,.45,.9],k:[.62,.42,.15,.35,.95],s:[.2,.12,.045],f:[.08,.04,.02],g:[1,.7,.3],l:0},q:{m:[.26,.23,.19,.5,.9],k:[.5,.33,.13,.4,.9],s:[.09,.055,.03],f:[.05,.03,.02],g:[1,.7,.3],l:0},reg:['pqpqq',.75],del:[['c1','p'],['a2','q']]},
  ridder:{c:'knight',p:{m:[.62,.55,.38,.3,.95],k:[.9,.62,.2,.28,.95],s:[.5,.42,.26],f:[.3,.2,.08],g:[1.6,1.05,.35],l:1},q:{m:[.5,.45,.34,.3,.95],k:[.9,.62,.2,.28,.95],s:[.36,.27,.12],f:[.2,.14,.06],g:[1.6,1.05,.35],l:1},reg:['pppqp',.85],del:[['h2','p'],['a2','p']]},
  skygge:{c:'weaver',p:{m:[.05,.03,.11,.4,.9],k:[.3,.16,.7,.35,.9],s:[.035,.014,.1],f:[.03,.01,.09],g:[.7,.25,1.6],l:1},q:{m:[.04,.02,.09,.4,.9],k:[.3,.16,.7,.35,.9],s:[.02,.01,.06],f:[.02,.01,.06],g:[.7,.25,1.6],l:1},reg:['pqpqq',.8],del:[['clas','p'],['a1','q']]},
  signe:{c:'falk',haar:[.09,.05,.03,1],p:{m:[.2,.16,.12,.6,.4],k:[.36,.25,.13,.6,.3],s:[.17,.1,.05],f:[.12,.08,.05],g:[.5,.4,.2],l:0},q:{m:[.2,.16,.12,.6,.4],k:[.36,.25,.13,.6,.3],s:[.1,.085,.07],f:[.08,.06,.05],g:[.5,.4,.2],l:0},reg:['qpqpq',.9],del:[['c1','q'],['a1','p']]}};
for(const n in FOLK3){const f=FOLK3[n];PAL[n+'_p']=f.p;PAL[n+'_q']=f.q;f.v={L:f.del.map(([d,k])=>[d,n+'_'+k]),reg:[...f.reg[0]].map(k=>[n+'_'+k,f.reg[1]]),f:null}}
const FARV=['jern','staal','guld','saet','unik'],SLOT={h:['h1','h2','h3'],a:['a1','a2','a3'],g:['g1','g2','g3'],b:['b1','b2','b3']},REG={h:0,a:1,g:2,b:3};
// samme sjældenhed, ny ting: kantens farve skifter lidt efter tingens navn, så også et bytte mellem to blå ting kan ses
const hash=n=>{let h=7;for(const c of n||'')h=(h*31+c.charCodeAt(0))>>>0;return h},SKIFT=[[1,1,1],[1.25,.8,.6],[.7,1.05,1.2]];
const trin=i=>!i?0:i.q>=3?3:i.q===2?2:i.q===1||/^(Jern|Ring|Plade|Krone)/.test(i.b||i.n||'')?1:0;
/* udseender fra skabet, oversat til den nye figurs egne dele */
const UDH={skjult:[[],0],hjelm:[['h2'],'jern'],hue:[[],0,'jern'],horn:[['horn'],'knogle'],maske:[['maske'],'knogle'],maner:[['maske','hornknogle'],'knogle'],konge:[['h2','krone'],'ridder'],hat:[['hat'],'heks'],haette:[['h1','horn'],'vaever'],krone:[['krone'],'vaever']},
  UDD={let:[0],fuld:[2],knogle:[1,'knogle',['ribben']],ridder:[2,'ridder'],vaever:[2,'vaever'],heks:[1,'heks']},UDK={ingen:0,fin:['c2'],las:['clas','jern'],ridderk:['c1','ridder'],heksek:['c1','heks'],morvar:['c3','vaever']};
/* hvad helten har på: L er delene med farver, reg er farven på hætte, krop, arme, ben og figurens egen kappe eller kjole */
const figH=()=>FIG[H&&H.cls]||FIG.weaver;
function valg(H){const FF=figH(),g=H.gear,u=r=>{const k=H.look&&H.look[r];return k&&harUd(r,k)?k:null},f=u('farve'),L=[],reg=[0,0,0,0,0],P=i=>i?FARV[i.q]+(i.q?'.'+hash(i.n)%3:''):'jern',hu=u('hoved'),dr=u('dragt'),ka=u('kappe');
  const ton=(r,p,k)=>{reg[r]=[p,k]};
  for(const s of'hagb'){const t=trin(g[s]);let n=t,p=P(g[s]),x=null;if(s!=='h'&&dr){const d=UDD[dr];n=d[0];p=d[1]||p;x=s==='a'&&d[2]}if(s==='h'&&hu){const d=UDH[hu];for(const q of d[0])L.push([q,d[1]]);ton(0,d[1]||d[2]||'jern',d[1]||d[2]?.55:0);continue}
    for(let i=n===1?0:1;i<n&&n;i++)L.push([SLOT[s][i],p]);if(x)for(const q of x)L.push([q,p]);if(n||g[s]&&g[s].q)ton(REG[s],p,n>1?.62:.4)}
  if(ka){const k=UDK[ka];if(k)L.push([k[0],k[1]||P(g.a)])}else if(!dr){const t=trin(g.a);if(t>1)L.push([t===2?'c1':g.a.q===4?'c3':'c2',P(g.a)])}else if(dr==='fuld'||dr==='ridder'||dr==='vaever')L.push(['c2',UDD[dr][1]||P(g.a)]);
  if(FF.egen){const k=ka&&UDK[ka],t=trin(g.a);if(k)ton(4,k[1]||P(g.a),.7);else if(dr&&UDD[dr][1])ton(4,UDD[dr][1],.7);else if(g.a&&(t||g.a.q))ton(4,P(g.a),.62)}if(FF.staerk)for(const q of reg)if(q)q[1]=Math.min(.95,q[1]*FF.staerk);
  for(let i=L.length;i--;)if(!FF.ru||!FF.ru.l[L[i][0]]||FF.egen&&L[i][0][0]==='c')L.splice(i,1);
  return{L,reg,f,key:L.map(q=>q.join(':')).join()+'|'+reg.map(q=>q?q.join():'').join(';')+'|'+(f||''),kappe:L.some(q=>q[0][0]==='c')}}
/* farverne for et sæt materialer. En farve fra skabet (F) maler stof og læder, og metallet får dens tone */
function palet(navn,F){const[n,h]=navn.split('.'),p=PAL[n],k=SKIFT[+h||0],o=[p.m,p.k.map((v,i)=>i<3?v*k[i]:v),LAE,[...p.s,.88,0],[...p.g,.5,0,p.l],MOE,[...p.f,n==='knogle'?.65:.9,0]].map(q=>[q[0],q[1],q[2],q[3],q[4]||0,q[5]||0]);
  if(F){const l=v=>v[0]*.3+v[1]*.59+v[2]*.11,mal=(q,c,a)=>{for(let i=0;i<3;i++)q[i]=q[i]*(1-a)+c[i]*a};mal(o[0],F.m.map(v=>v*clamp(l(o[0])/(l(F.m)+.01),.35,.9)),.75);mal(o[1],F.m.map(v=>v*1.25),.7);mal(o[2],F.s,.6);mal(o[3],F.s,.9);mal(o[6],F.s.map(v=>v*.5),.8);if(F.lys)o[1][5]=F.lys}return o}
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function grej(v,U=figH().ru){if(!v.L.length)return null;const F=v.f&&window.farvAf(v.f),S=U.s,G=v.L.map(q=>[U.l[q[0]],palet(q[1],F)]);let n=0,m=0;for(const[d]of G){n+=d.n;m+=d.ix.length}const p=new Float32Array(n*3),no=new Int8Array(n*4),c=new Float32Array(n*3),a=new Uint8Array(n*4),si=new Uint8Array(n*4),sw=new Uint8Array(n*4),ix=new Uint16Array(m),let_=G.every(([d])=>d.let)?[0,1].map(j=>new Uint16Array(G.reduce((s,[d])=>s+d.let[j].length,0))):null,le=[0,0];let o=0,e=0;
  for(const[d,P]of G){for(let i=0;i<d.n*3;i++)p[o*3+i]=d.p[i]*S;no.set(d.no,o*4);si.set(d.si,o*4);sw.set(d.sw,o*4);for(let i=0;i<d.n;i++){const q=P[d.m[i]],k=d.sk[i]/255,j=o+i,l=q[5]?1:k*k*.55+k*.5;for(let b=0;b<3;b++)c[j*3+b]=q[b]*l;a[j*4]=255*q[3];a[j*4+1]=255*q[4];a[j*4+2]=255*q[5]}for(let i=0;i<d.ix.length;i++)ix[e+i]=d.ix[i]+o;if(let_)d.let.forEach((u,j)=>{for(let i=0;i<u.length;i++)let_[j][le[j]+i]=u[i]+o;le[j]+=u.length});o+=d.n;e+=d.ix.length}
  const g=new T.BufferGeometry();for(const[k,x,z,N]of[['position',p,3,false],['normal',no,4,true],['color',c,3,false],['aMat',a,4,true],['skinIndex',si,4,false],['skinWeight',sw,4,true]])g.setAttribute(k,new T.BufferAttribute(x,z,N));return LET.paa(g,ix,let_)}
function toner(U,K,v){const F=v.f&&window.farvAf(v.f);for(let i=0;i<5;i++){const q=v.reg[i];if(F){U[i].set(...F.s,.6);K[i].set(...F.m)}else if(q){const[n,h]=q[0].split('.'),p=PAL[n],k=SKIFT[+h||0];U[i].set(...p.s,q[1]);K[i].set(p.k[0]*k[0],p.k[1]*k[1],p.k[2]*k[2])}else U[i].set(0,0,0,0)}}
/* giver figuren det på, som helten bærer nu */
const slip=f=>{if(f.gm)f.gm.geometry.dispose();if(f.gmat)f.gmat.dispose()};
const noegle=()=>H?valg(H).key:'';
/* en klasses figur: det, look.js, gfx.js og ui.js skal bruge */
/* heltens billeder er 2048 punkter brede. Dem bruges kun, hvor han står alene (siden med ny helt). I spillet fylder de det halve, så telefonen har plads */
const BRED=1024;
function lille(t){const i=t.image;if(!(i.width>BRED))return t;const c=document.createElement('canvas');c.width=BRED;c.height=Math.round(i.height*BRED/i.width);const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(i,0,0,c.width,c.height);t.userData={lille:c,src:i.src};t.image=c;return t}
const byt=(t,i)=>{if(!i||t.image===i)return;t.dispose();t.image=i;t.needsUpdate=true};
function figur(F){let venter=null,fuld=false,ikM=null,D=null,geo=null,bar=null,tex=null;const f_='helt_'+F.id,data=()=>window.HELTE&&window.HELTE[F.id],rust=()=>window.HELTR&&window.HELTR[F.id],r_='helt_ru_'+F.id+'.js';
  const ikonMat=()=>{const u=regStd(F),m=new T.MeshStandardMaterial({map:tex[0],normalMap:tex[1],roughnessMap:tex[2],metalnessMap:tex[2],roughness:1,metalness:.6,color:new T.Color(.93,.93,1.035).multiplyScalar(F.lys)});m.userData.u=u;m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 aReg;varying vec4 vReg;').replace('#include <begin_vertex>','#include <begin_vertex>\nvReg=aReg;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+REGH).replace('#include <roughnessmap_fragment>',REGF+'\n#include <roughnessmap_fragment>')};return m};
  const X={NAVN:F.id,TAL:F.tal,CH:NHCH,klar:0,noegle,slip,get geo(){return geo},get led(){return D.led},
    /* henter figur, rustning og billeder én gang. Går det galt, kan der prøves igen */
    hent(){return venter||(venter=Promise.all([Promise.all([data()||script(f_+'.js'),rust()||script(r_)]).then(()=>Promise.all([pakUd(data(),[data()]),pakUd(rust(),Object.values(rust().l))])),I.loadT(f_+'.webp',1).then(lille),I.loadT(f_+'_n.webp').then(lille),I.loadT(f_+'_rm.webp'),LET.hent(F.id)]).then(([,a,b,c])=>{D=data();F.ru=rust();if(D.CH)X.CH=D.CH;F.egen=D.reg&&D.reg[4]>0;if(!geo){[geo,bar]=bygGeo(D,F.id);for(const k in F.ru.l)F.ru.l[k].let=LET.til(F.id+'.'+k,F.ru.l[k].ix)}tex=[a,b,c];X.klar=1},e=>{venter=null;throw e}))},
    flade:rim=>flade(rim,tex,F.lys,F),
    /* hvor hånden er, når figuren står, som den er lavet (kig.js) */
    haand(s){return D.p0['hand'+s]?X.binding(['hand'+s])[0].invert():null},
    /* skelettets bindinger: figuren er lavet med armene nede, spillets led med armene ud. A drejer hvert led på plads */
    binding(navne){const q=new T.Quaternion();return navne.map(n=>{const M=new T.Matrix4();if(D.p0[n]){M.makeRotationFromQuaternion(q.set(...D.A[n]));M.multiply(new T.Matrix4().makeTranslation(...D.p0[n].map(x=>-x)))}else{const k=n.slice(0,-1),i=+n.slice(-1),C=X.CH[k]||LOOK.CH[k]&&LOOK.CH[k].n,N=C&&C[i];if(N)M.makeTranslation(...N.map(x=>-x))}return M})},
    tag(f){const v=valg(H);if(f.grejK===v.key)return;f.grejK=v.key;if(f.gm){f.gm.geometry.dispose();f.g.remove(f.gm);f.gm=null}const u=f.mat.userData.u;toner(u.uReg.value,u.uKan.value,v);f.mesh.geometry=v.kappe?bar:geo;f.kappe=v.kappe||!!D.kappe;for(const c of f.ch)if(c.cape)c.ny=1;const g=grej(v);if(!g)return;
      if(!f.gmat){f.gmat=I.charMat([0,0,0],{ny:1,slid:SLIDH+'|'+SLIDK('1.')});f.gmat.userData.u=u}f.gm=LET.net(new T.SkinnedMesh(g,f.gmat));f.gm.bind(f.mesh.skeleton,new T.Matrix4());f.gm.castShadow=f.gm.receiveShadow=true;f.gm.frustumCulled=false;f.g.add(f.gm)},
    /* figurens overflade på startskærmen (skue.js), i almindeligt lys og med det, der gløder på den */
    skue(){const m=ikonMat(),f=m.onBeforeCompile;m.metalness=1;m.color.setRGB(1,1,1).multiplyScalar(F.lys);m.onBeforeCompile=s=>{f(s);s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>','outgoingLight+=diffuseColor.rgb*max(-vReg.y,0.)*2.2;\n#include <opaque_fragment>')};return m},
    skueTon(m,h){const u=m.userData.u;toner(u.uReg.value,u.uKan.value,valg(h))},
    /* portræt og det store billede i tasken: figuren står, som den er lavet */
    billede(){ikM=ikM||ikonMat();const u=ikM.userData.u;toner(u.uReg.value,u.uKan.value,H?valg(H):{reg:[]});return ikM},
    ikon(){const v=H?valg(H):null;return v?{krop:v.kappe?bar:geo,grej:grej(v)}:{krop:geo}},
    /* en af folkene (FOLK3) på denne figur: egne farver, egne dele, intet våben, og aldrig spillerens tøj */
    person(n,o){const v=FOLK3[n].v,kappe=v.L.some(q=>q[0][0]==='c');let im=null;const paa=m=>{const u=m.userData.u;toner(u.uReg.value,u.uKan.value,v);if(FOLK3[n].haar)u.uHaar.value.set(...FOLK3[n].haar);return m};
      return{navn:n,person:1,tag(){},led:D.led,CH:X.CH,geo:kappe?bar:geo,TAL:F.tal,stof:Object.keys(X.CH),binding:X.binding,flade:rim=>paa(X.flade(rim)),
        klar(f){f.kappe=kappe||!!D.kappe;const m=f.gmat=I.charMat([0,0,0],{ny:1}),q=f.gm=LET.net(new T.SkinnedMesh(o.grej||(o.grej=grej(v,F.ru)),m));m.userData.u=f.mat.userData.u;q.bind(f.mesh.skeleton,new T.Matrix4());q.castShadow=q.receiveShadow=true;q.frustumCulled=false;f.g.add(q)},
        ikon:()=>({krop:kappe?bar:geo,grej:grej(v,F.ru)}),billede:()=>im||(im=paa(ikonMat()))}},
    /* billederne i fuld størrelse (til) eller i spillets (fra). Materialerne bruger de samme to billeder, så kun indholdet skifter */
    skarp(til){if(!X.klar||til===fuld)return;fuld=til;for(const t of[tex[0],tex[1]]){if(!til){byt(t,t.userData.lille);continue}if(!t.userData.lille)continue;const i=new Image();i.src=t.userData.src;i.decode().then(()=>{if(fuld)byt(t,i)}).catch(()=>{})}},
    get tex(){return tex},ud(){for(const t of tex)t.dispose();geo.dispose();bar.dispose()}};return X}
const FX={};for(const c in FIG)FX[c]=figur(FIG[c]);
/* Falkejægerens falk: krop og én vinge, der spejles. Den hentes sammen med hende */
let fugl=null;let fuglV=null;const hentFugl=()=>fuglV||(fuglV=hentFugl1().catch(e=>{fuglV=null;throw e})),hentFugl1=()=>Promise.all([(window.HELTR&&HELTR.fug?Promise.resolve():script('helt_fug.js')).then(()=>pakUd(HELTR.fug,Object.values(HELTR.fug.l))),I.loadT('helt_fug.webp',1),I.loadT('helt_fug_n.webp'),I.loadT('helt_fug_rm.webp')]).then(([,...te])=>{const g=D=>{const g=new T.BufferGeometry(),p=new Float32Array(D.n*3);for(let i=0;i<p.length;i++)p[i]=D.p[i]*D.s;g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(D.no,4,true));g.setAttribute('uv',new T.BufferAttribute(D.uv,2,true));g.setIndex(new T.BufferAttribute(D.ix,1));return g},L=HELTR.fug.l;fugl={krop:g(L.krop),vinge:g(L.vinge),mat:flade([.3,.4,.55],te,.8)}});
return{skarp:c=>{for(const k in FX)FX[k].skarp(k===c)},slip:brug=>{for(const c in FX)if(FX[c].klar&&!brug(c))FX[c].ud()},FIG,lag,flade,noegle,har:c=>!!FX[c],hent:c=>FX[c]?Promise.all([FX[c].hent(),c==='falk'&&hentFugl()]):Promise.resolve(),fugl:()=>FX.falk.klar?fugl:null,klar:c=>!!(FX[c]&&FX[c].klar),
  /* henter figuren til en af folkene. o får hele den færdige figur */
  folk:(n,o)=>FX[FOLK3[n].c].hent().then(()=>{const X=FX[FOLK3[n].c];o.h3=X.person(n,o);o.geo=o.h3.geo;o.tex=X.tex;o.c=FOLK3[n].c}),
  /* figuren til en klasse, hvis den er hentet */
  til:c=>FX[c]&&FX[c].klar?FX[c]:null,bind(i){I=i}}
})();
