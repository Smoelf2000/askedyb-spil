/* Askedyb: den færdige 3D-helt. Skyggevæverens egen figur kan vises som "Night Hunter Assassin - Dark Fantasy" af Pigcraft (CC BY 4.0).
   Figuren sidder direkte på spillets eget skelet (look.js), så løb, slag, rul, evner og våben er de samme som før.
   Kun spillerens egen helt bruger den. Valget står i menuen under Spil (DB.opt.helt: 'ny' eller 'gl'). Filerne laves af tools/look/nh_*.py */
window.HELT3D=(()=>{
'use strict';
const T=THREE,NAVN='nh',LYS=2.8,ROD=[0,.0297];let I=null,klar=0,venter=null,geo=null,tex=null,udenK=null,D=null,ikM=null;
// tallene for denne figur: stoffets led om hoften, hvor langt ud benene skubber det, og hvor meget ryggen rettes op
const TAL={ryg:.5,hoved:.8,ben:.82},CH={};for(const[a,d,r]of[['FL',32,[.19,.21,.225]],['SL',90,[.2,.225,.24]],['BL',150,[.16,.185,.21]],['BR',-150,[.16,.185,.21]],['SR',-90,[.2,.225,.24]],['FR',-32,[.19,.21,.225]]]){const q=d*Math.PI/180;CH['s'+a]=[.955,.8,.62].map((y,i)=>[r[i]*Math.sin(q),y,ROD[1]+r[i]*Math.cos(q)])}
/* pakker lagene ud igen (tools/look/nh_pak.py): hvert tal er forskellen fra det forrige, og hver byte har sin egen strøm */
const LAG=[['p',Int16Array,3,1],['no',Int8Array,4,1],['uv',Uint16Array,2,1],['m',Uint8Array,1,0],['sk',Uint8Array,1,1],['si',Uint8Array,4,0],['sw',Uint8Array,4,0],['ix',Uint16Array,1,1]];
function lag(o,b,at,med){for(const[k,C,a,f]of LAG){if(!med.includes(k))continue;const n=k==='ix'?o.t:o.n,y=C.BYTES_PER_ELEMENT,u=o[k]=new C(n*a);for(let c=0;c<a;c++){let v=0;for(let i=0;i<n;i++){const w=y===2?b[at+i]|b[at+n+i]<<8:b[at+i];v=f?v+w:w;u[i*a+c]=v}at+=n*y}}return at}
async function pakUd(P,L){if(P.ok)return;const b=await PAKUD.pust(P);let at=0;for(const o of L)at=lag(o,b,at,P===window.HELT_NH?['p','no','uv','si','sw','ix']:['p','no','m','sk','si','sw','ix']);P.ok=1}
const script=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>no(Error(u));document.head.append(s)});
function bygGeo(){D=window.HELT_NH;const g=new T.BufferGeometry(),n=D.n,A=(k,s,z,N)=>g.setAttribute(k,new T.BufferAttribute(D[s],z,N));
  const q=D.p,p=new Float32Array(n*3);for(let i=0;i<p.length;i++)p[i]=q[i]*D.s;g.setAttribute('position',new T.BufferAttribute(p,3));A('normal','no',4,true);A('uv','uv',2,true);A('skinIndex','si',4,false);A('skinWeight','sw',4,true);const ix=D.ix;g.setIndex(new T.BufferAttribute(ix,1));g.computeBoundingSphere();for(const k of['p','no','uv','si','sw','ix'])delete D[k];
  // hvilken del af kroppen et punkt hører til (hætte, krop, arme, ben), så læderet kan få farve efter det, man har på. Og figuren uden koggeret, til når en kappe dækker ryggen
  const N=LOOK.NAMES,si=g.attributes.skinIndex.array,sw=g.attributes.skinWeight.array,R=new Uint8Array(n*4),K=new Uint8Array(n);for(let i=0;i<n;i++){let kog=0;for(let m=0;m<4;m++){const w=sw[i*4+m],b=N[si[i*4+m]];if(!w)continue;R[i*4+(/head/.test(b)?0:/fore|hand/.test(b)?2:/shin|foot|toe/.test(b)?3:1)]+=w;if(b==='sp3'&&w>252)kog=1}const y=p[i*3+1];K[i]=kog&&p[i*3+2]<-.10&&y>1.04&&y<1.75?1:0}
  g.setAttribute('aReg',new T.BufferAttribute(R,4,true));const u=[];for(let i=0;i<ix.length;i+=3)if(!(K[ix[i]]&&K[ix[i+1]]&&K[ix[i+2]]))u.push(ix[i],ix[i+1],ix[i+2]);udenK=new T.BufferGeometry();for(const k in g.attributes)udenK.setAttribute(k,g.attributes[k]);udenK.setIndex(new T.BufferAttribute(new Uint16Array(u),1));udenK.boundingSphere=g.boundingSphere;return g}
/* henter figur og billeder én gang. Går det galt, bliver den gamle figur stående, og der kan prøves igen */
function hent(){return venter||(venter=Promise.all([Promise.all([window.HELT_NH||script('helt_nh.js'),window.HELT_RU||script('helt_ru.js')]).then(()=>Promise.all([pakUd(window.HELT_NH,[window.HELT_NH]),pakUd(window.HELT_RU,Object.values(window.HELT_RU.l))])),I.loadT('helt_nh.webp',1),I.loadT('helt_nh_n.webp'),I.loadT('helt_nh_rm.webp')]).then(([,a,b,c])=>{geo=geo||bygGeo();tex=[a,b,c];klar=1},e=>{venter=null;throw e}))}
/* overfladen: figurens egne billeder i spillets lys. aMat (ruhed, metal, glød) læses fra et billede i stedet for fra punkterne */
function flade(rim,te=tex,lys=LYS){const egen=te===tex,m=new T.MeshStandardMaterial({map:te[0],normalMap:te[1]});m.color.multiplyScalar(lys);
  m.userData.u={uRim:{value:new T.Color(...rim).multiplyScalar(.6)},uTint:{value:new T.Vector4(0,0,0,0)},uFlash:{value:0},uRM:{value:te[2]},...(egen?{uReg:{value:regStd()}}:{})};I.patch(m,{model:1,ny:1});const f=m.onBeforeCompile,byt=(s,a,b)=>{if(!s.includes(a))console.error('helt3d mangler',a);return s.replace(a,b)};
  m.onBeforeCompile=s=>{f(s);s.vertexShader=byt(byt(s.vertexShader,'attribute vec4 aMat;varying vec4 vM;',egen?'attribute vec4 aReg;varying vec4 vReg;':''),'vM=aMat;',egen?'vReg=aReg;':'');let q=s.fragmentShader;
    q=byt(q,'varying vec4 vM;','vec4 vM=vec4(.7,0.,0.,0.);uniform sampler2D uRM;'+(egen?REGH:''));if(egen)q=byt(q,'float hS=0.;',REGF+'float hS=0.;');
    q=byt(q,'float hS=0.;','{vec4 rm=texture2D(uRM,vMapUv);vM=vec4(clamp(rm.g,.05,1.),rm.b,0.,0.);}float hS=0.;');
    q=byt(q,'float k=(1.-vM.y)*(1.-min(vM.z*2.,1.))*.55;','float k=0.;');
    s.fragmentShader=byt(q,'{vec3 sx=dFdx(-vViewPosition)','{vec3 mN=texture2D(normalMap,vNormalMapUv).xyz*2.-1.;normal=normalize(tbn*mN);}\n{vec3 sx=dFdx(-vViewPosition)')};
  m.customProgramCacheKey=()=>egen?'helt3d':'monster3d';return m}
const REGH='varying vec4 vReg;uniform vec4 uReg[4];',REGF='{vec4 t=uReg[0]*vReg.x+uReg[1]*vReg.y+uReg[2]*vReg.z+uReg[3]*vReg.w;float l=dot(diffuseColor.rgb,vec3(.3,.59,.11));diffuseColor.rgb=mix(diffuseColor.rgb,t.rgb*clamp(l*14.,.12,2.),t.a);}',regStd=()=>[0,0,0,0].map(()=>new T.Vector4(0,0,0,0));
/* ---------- Rustning ---------- */
// materialer i helt_ru.js: metal, kant, læder, stof, glød, mørk, foer. [rød, grøn, blå, ruhed, metal, glød]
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
const FARV=['jern','staal','guld','saet','unik'],SLOT={h:['h1','h2','h3'],a:['a1','a2','a3'],g:['g1','g2','g3'],b:['b1','b2','b3']},REG={h:0,a:1,g:2,b:3};
// samme sjældenhed, ny ting: kantens farve skifter lidt efter tingens navn, så også et bytte mellem to blå ting kan ses
const hash=n=>{let h=7;for(const c of n||'')h=(h*31+c.charCodeAt(0))>>>0;return h},SKIFT=[[1,1,1],[1.25,.8,.6],[.7,1.05,1.2]];
const trin=i=>!i?0:i.q>=3?3:i.q===2?2:i.q===1||/^(Jern|Ring|Plade|Krone)/.test(i.b||i.n||'')?1:0;
/* udseender fra skabet, oversat til den nye figurs egne dele */
const UDH={skjult:[[],0],hjelm:[['h2'],'jern'],hue:[[],0,'jern'],horn:[['horn'],'knogle'],maske:[['maske'],'knogle'],maner:[['maske','hornknogle'],'knogle'],konge:[['h2','krone'],'ridder'],hat:[['hat'],'heks'],haette:[['h1','horn'],'vaever'],krone:[['krone'],'vaever']},
  UDD={let:[0],fuld:[2],knogle:[1,'knogle',['ribben']],ridder:[2,'ridder'],vaever:[2,'vaever'],heks:[1,'heks']},UDK={ingen:0,fin:['c2'],las:['clas','jern'],ridderk:['c1','ridder'],heksek:['c1','heks'],morvar:['c3','vaever']};
/* hvad helten har på: L er delene med farver, reg er læderets farve på hætte, krop, arme og ben */
function valg(H){const g=H.gear,u=r=>{const k=H.look&&H.look[r];return k&&harUd(r,k)?k:null},f=u('farve'),L=[],reg=[0,0,0,0],P=i=>i?FARV[i.q]+(i.q?'.'+hash(i.n)%3:''):'jern',hu=u('hoved'),dr=u('dragt'),ka=u('kappe');
  const ton=(r,p,k)=>{reg[r]=[p,k]};
  for(const s of'hagb'){const t=trin(g[s]);let n=t,p=P(g[s]),x=null;if(s!=='h'&&dr){const d=UDD[dr];n=d[0];p=d[1]||p;x=s==='a'&&d[2]}if(s==='h'&&hu){const d=UDH[hu];for(const q of d[0])L.push([q,d[1]]);ton(0,d[1]||d[2]||'jern',d[1]||d[2]?.55:0);continue}
    for(let i=n===1?0:1;i<n&&n;i++)L.push([SLOT[s][i],p]);if(x)for(const q of x)L.push([q,p]);if(n||g[s]&&g[s].q)ton(REG[s],p,n>1?.62:.4)}
  if(ka){const k=UDK[ka];if(k)L.push([k[0],k[1]||P(g.a)])}else if(!dr){const t=trin(g.a);if(t>1)L.push([t===2?'c1':g.a.q===4?'c3':'c2',P(g.a)])}else if(dr==='fuld'||dr==='ridder'||dr==='vaever')L.push(['c2',UDD[dr][1]||P(g.a)]);
  return{L,reg,f,key:L.map(q=>q.join(':')).join()+'|'+reg.map(q=>q?q.join():'').join(';')+'|'+(f||''),kappe:L.some(q=>q[0][0]==='c')}}
/* farverne for et sæt materialer. En farve fra skabet (F) maler stof og læder, og metallet får dens tone */
function palet(navn,F){const[n,h]=navn.split('.'),p=PAL[n],k=SKIFT[+h||0],o=[p.m,p.k.map((v,i)=>i<3?v*k[i]:v),LAE,[...p.s,.88,0],[...p.g,.5,0,p.l],MOE,[...p.f,n==='knogle'?.65:.9,0]].map(q=>[q[0],q[1],q[2],q[3],q[4]||0,q[5]||0]);
  if(F){const l=v=>v[0]*.3+v[1]*.59+v[2]*.11,mal=(q,c,a)=>{for(let i=0;i<3;i++)q[i]=q[i]*(1-a)+c[i]*a};mal(o[0],F.m.map(v=>v*clamp(l(o[0])/(l(F.m)+.01),.35,.9)),.75);mal(o[1],F.m.map(v=>v*1.25),.7);mal(o[2],F.s,.6);mal(o[3],F.s,.9);mal(o[6],F.s.map(v=>v*.5),.8);if(F.lys)o[1][5]=F.lys}return o}
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const del=n=>window.HELT_RU.l[n];
function grej(v){if(!v.L.length)return null;const F=v.f&&window.farvAf(v.f),S=window.HELT_RU.s,G=v.L.map(q=>[del(q[0]),palet(q[1],F)]);let n=0,m=0;for(const[d]of G){n+=d.n;m+=d.ix.length}const p=new Float32Array(n*3),no=new Int8Array(n*4),c=new Float32Array(n*3),a=new Uint8Array(n*4),si=new Uint8Array(n*4),sw=new Uint8Array(n*4),ix=new Uint16Array(m);let o=0,e=0;
  for(const[d,P]of G){for(let i=0;i<d.n*3;i++)p[o*3+i]=d.p[i]*S;no.set(d.no,o*4);si.set(d.si,o*4);sw.set(d.sw,o*4);for(let i=0;i<d.n;i++){const q=P[d.m[i]],k=d.sk[i]/255,j=o+i,l=q[5]?1:k*k*.55+k*.5;for(let b=0;b<3;b++)c[j*3+b]=q[b]*l;a[j*4]=255*q[3];a[j*4+1]=255*q[4];a[j*4+2]=255*q[5]}for(let i=0;i<d.ix.length;i++)ix[e+i]=d.ix[i]+o;o+=d.n;e+=d.ix.length}
  const g=new T.BufferGeometry();for(const[k,x,z,N]of[['position',p,3,false],['normal',no,4,true],['color',c,3,false],['aMat',a,4,true],['skinIndex',si,4,false],['skinWeight',sw,4,true]])g.setAttribute(k,new T.BufferAttribute(x,z,N));g.setIndex(new T.BufferAttribute(ix,1));return g}
function toner(U,v){const F=v.f&&window.farvAf(v.f);for(let i=0;i<4;i++){const q=v.reg[i];if(F)U[i].set(...F.s,.6);else if(q){const s=PAL[q[0].split('.')[0]].s;U[i].set(...s,q[1])}else U[i].set(0,0,0,0)}}
/* giver figuren det på, som helten bærer nu */
function tag(f){const v=valg(H);if(f.grejK===v.key)return;f.grejK=v.key;if(f.gm){f.gm.geometry.dispose();f.g.remove(f.gm);f.gm=null}toner(f.mat.userData.u.uReg.value,v);f.mesh.geometry=v.kappe?udenK:geo;f.kappe=v.kappe;for(const c of f.ch)if(c.cape)c.ny=1;const g=grej(v);if(!g)return;
  if(!f.gmat){f.gmat=I.charMat([0,0,0],{ny:1});f.gmat.userData.u=f.mat.userData.u}f.gm=new T.SkinnedMesh(g,f.gmat);f.gm.bind(f.mesh.skeleton,new T.Matrix4());f.gm.castShadow=f.gm.receiveShadow=true;f.gm.frustumCulled=false;f.g.add(f.gm)}
const slip=f=>{if(f.gm)f.gm.geometry.dispose();if(f.gmat)f.gmat.dispose()};
/* skelettets bindinger: figuren er lavet med armene nede, spillets led med armene ud. A drejer hvert led på plads */
function binding(navne,rest){const v=new T.Vector3(),q=new T.Quaternion();return navne.map(n=>{const M=new T.Matrix4();if(D.p0[n]){M.makeRotationFromQuaternion(q.set(...D.A[n]));M.multiply(new T.Matrix4().makeTranslation(...D.p0[n].map(x=>-x)))}else{const k=n.slice(0,-1),i=+n.slice(-1),C=CH[k]||LOOK.CH[k]&&LOOK.CH[k].n,N=C&&C[i];if(N)M.makeTranslation(...N.map(x=>-x))}return M})}
/* portræt og det store billede i tasken: figuren står, som den er lavet */
let ikU=null;const billede=()=>{if(ikM){if(H)toner(ikU,valg(H));return ikM}ikU=regStd();ikM=new T.MeshStandardMaterial({map:tex[0],normalMap:tex[1],roughnessMap:tex[2],metalnessMap:tex[2],roughness:1,metalness:.6,color:new T.Color(2.6,2.6,2.9)});ikM.onBeforeCompile=s=>{s.uniforms.uReg={value:ikU};s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 aReg;varying vec4 vReg;').replace('#include <begin_vertex>','#include <begin_vertex>\nvReg=aReg;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+REGH).replace('#include <roughnessmap_fragment>',REGF+'\n#include <roughnessmap_fragment>')};toner(ikU,valg(H));return ikM};
const noegle=()=>H?valg(H).key:'';
const valgt=()=>!window.DB_opt||window.DB_opt().helt!=='gl';
return{NAVN,TAL,CH,lag,hent,flade,binding,billede,valgt,get klar(){return klar},get paa(){return!!klar&&valgt()},tag,slip,noegle,ikon:()=>{const v=H?valg(H):null;return v?{krop:v.kappe?udenK:geo,grej:grej(v)}:{krop:geo}},get geo(){return geo},get led(){return D.led},bind(i){I=i}}
})();
