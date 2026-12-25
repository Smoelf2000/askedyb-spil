/* Askedyb: den færdige 3D-helt. Skyggevæverens egen figur kan vises som "Night Hunter Assassin - Dark Fantasy" af Pigcraft (CC BY 4.0).
   Figuren sidder direkte på spillets eget skelet (look.js), så løb, slag, rul, evner og våben er de samme som før.
   Kun spillerens egen helt bruger den. Valget står i menuen under Spil (DB.opt.helt: 'ny' eller 'gl'). Filerne laves af tools/look/nh_*.py */
window.HELT3D=(()=>{
'use strict';
const T=THREE,NAVN='nh',LYS=2.8,ROD=[0,.0297];let I=null,klar=0,venter=null,geo=null,tex=null,D=null,ikM=null;
// tallene for denne figur: stoffets led om hoften, hvor langt ud benene skubber det, og hvor meget ryggen rettes op
const TAL={ryg:.5,hoved:.8,ben:.82},CH={};for(const[a,d,r]of[['FL',32,[.19,.21,.225]],['SL',90,[.2,.225,.24]],['BL',150,[.16,.185,.21]],['BR',-150,[.16,.185,.21]],['SR',-90,[.2,.225,.24]],['FR',-32,[.19,.21,.225]]]){const q=d*Math.PI/180;CH['s'+a]=[.955,.8,.62].map((y,i)=>[r[i]*Math.sin(q),y,ROD[1]+r[i]*Math.cos(q)])}
const bin=(s,C)=>{const a=atob(s),b=new Uint8Array(a.length);for(let i=0;i<a.length;i++)b[i]=a.charCodeAt(i);return new C(b.buffer)};
const script=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>no(Error(u));document.head.append(s)});
function bygGeo(){D=window.HELT_NH;const g=new T.BufferGeometry(),n=D.n,A=(k,s,C,z,N)=>g.setAttribute(k,new T.BufferAttribute(bin(D[s],C),z,N));
  const q=bin(D.p,Int16Array),p=new Float32Array(n*3);for(let i=0;i<p.length;i++)p[i]=q[i]*D.s;g.setAttribute('position',new T.BufferAttribute(p,3));A('normal','no',Int8Array,4,true);A('uv','uv',Uint16Array,2,true);A('skinIndex','si',Uint8Array,4,false);A('skinWeight','sw',Uint8Array,4,true);g.setIndex(new T.BufferAttribute(bin(D.ix,Uint16Array),1));g.computeBoundingSphere();for(const k of['p','no','uv','si','sw','ix'])delete D[k];return g}
/* henter figur og billeder én gang. Går det galt, bliver den gamle figur stående, og der kan prøves igen */
function hent(){return venter||(venter=Promise.all([window.HELT_NH||script('helt_nh.js'),I.loadT('helt_nh.webp',1),I.loadT('helt_nh_n.webp'),I.loadT('helt_nh_rm.webp')]).then(([,a,b,c])=>{geo=geo||bygGeo();tex=[a,b,c];klar=1},e=>{venter=null;throw e}))}
/* overfladen: figurens egne billeder i spillets lys. aMat (ruhed, metal, glød) læses fra et billede i stedet for fra punkterne */
function flade(rim){const m=new T.MeshStandardMaterial({map:tex[0],normalMap:tex[1]});m.color.multiplyScalar(LYS);
  m.userData.u={uRim:{value:new T.Color(...rim).multiplyScalar(.6)},uTint:{value:new T.Vector4(0,0,0,0)},uFlash:{value:0},uRM:{value:tex[2]}};I.patch(m,{model:1,ny:1});const f=m.onBeforeCompile,byt=(s,a,b)=>{if(!s.includes(a))console.error('helt3d mangler',a);return s.replace(a,b)};
  m.onBeforeCompile=s=>{f(s);s.vertexShader=byt(byt(s.vertexShader,'attribute vec4 aMat;varying vec4 vM;',''),'vM=aMat;','');let q=s.fragmentShader;
    q=byt(q,'varying vec4 vM;','vec4 vM=vec4(.7,0.,0.,0.);uniform sampler2D uRM;');
    q=byt(q,'float hS=0.;','{vec4 rm=texture2D(uRM,vMapUv);vM=vec4(clamp(rm.g,.05,1.),rm.b,0.,0.);}float hS=0.;');
    q=byt(q,'float k=(1.-vM.y)*(1.-min(vM.z*2.,1.))*.55;','float k=0.;');
    s.fragmentShader=byt(q,'{vec3 sx=dFdx(-vViewPosition)','{vec3 mN=texture2D(normalMap,vNormalMapUv).xyz*2.-1.;normal=normalize(tbn*mN);}\n{vec3 sx=dFdx(-vViewPosition)')};
  m.customProgramCacheKey=()=>'helt3d';return m}
/* skelettets bindinger: figuren er lavet med armene nede, spillets led med armene ud. A drejer hvert led på plads */
function binding(navne,rest){const v=new T.Vector3(),q=new T.Quaternion();return navne.map(n=>{const M=new T.Matrix4();if(D.p0[n]){M.makeRotationFromQuaternion(q.set(...D.A[n]));M.multiply(new T.Matrix4().makeTranslation(...D.p0[n].map(x=>-x)))}else{const k=n.slice(0,-1),i=+n.slice(-1),N=CH[k]&&CH[k][i];if(N)M.makeTranslation(...N.map(x=>-x))}return M})}
/* portræt og det store billede i tasken: figuren står, som den er lavet */
const billede=()=>ikM||(ikM=new T.MeshStandardMaterial({map:tex[0],normalMap:tex[1],roughnessMap:tex[2],metalnessMap:tex[2],roughness:1,metalness:.6,color:new T.Color(2.6,2.6,2.9)}));
const valgt=()=>!window.DB_opt||window.DB_opt().helt!=='gl';
return{NAVN,TAL,CH,hent,flade,binding,billede,valgt,get klar(){return klar},get paa(){return!!klar&&valgt()},get geo(){return geo},get led(){return D.led},bind(i){I=i}}
})();
