/* Askedyb: 3D-våben i heltens hænder, alle vores egne (Meshy). Lavet af tools/look/v3_glb.py, v3_vaaben.py og v3_bil.py.
   De bruges sammen med heltenes nye figurer (helt3d.js) og hentes først, når helten bærer dem. Til de er her, er hånden tom.
   Navnet er 'v3:fil:sjældenhed:form'. Hånden er i nul, spidsen peger langs +z, og buen står op langs y. */
window.VAABEN=(()=>{
'use strict';
const T=THREE;
// lys: hvor meget billedet lysnes. gl: hvor meget stærke farver lyser
const FIG={dolk:{lys:.8,gl:0},oekse:{lys:.8,gl:0},svaerd:{lys:.85,gl:0},stav:{lys:.85,gl:.07},bue:{lys:1.05,gl:0},le:{lys:.68,gl:0},skjold:{lys:1.7,gl:0},
  // legendariske våben med deres egen form. gv: hvilken farve der lyser (rød, grøn, blå)
  hammer:{lys:.75,gl:.3,gv:[.6,.4,-1]},tide:{lys:.6,gl:.08,gv:[-1,.5,.5]},scepter:{lys:.68,gl:.8,gv:[-1.2,1.4,-.2]},lavale:{lys:.75,gl:.3,gv:[1,0,-1]},harpe:{lys:.85,gl:.35,gv:[-1,.5,.5]}};
const UNIK={'klokkerens hammer':'hammer','ysras tidevand':'tide','knoglekongens scepter':'scepter','smeltedigelens le':'lavale','harpens sidste streng':'harpe'};
const unik=w=>{if(w&&w.q===4&&w.n){const n=w.n.toLowerCase();for(const u in UNIK)if(n.endsWith(u))return UNIK[u]}return''},fil=w=>unik(w)||(w&&TIL[w.ic]?TIL[w.ic][0]:'');
const ART={hammer:'oekse',tide:'dolk',scepter:'stav',lavale:'le',harpe:'bue'},art=n=>ART[n]||n;   // hvordan det holdes
const HEL={f:[1,1,1],s:1},trin=(n,q)=>FIG[n].gv?{...TRIN[q],...HEL}:TRIN[q];   // de har deres egne farver og størrelse
// tingens form (ic i BASES): hvilken fil, og hvor stor den er på hver led
const TIL={sabre:['dolk'],sword:['svaerd'],great:['svaerd',1.5,1.3,1.16],axe:['oekse'],stor:['oekse',1.5,1.5,1.3],staffh:['stav'],N_w0:['le'],N_w1:['le'],N_w2:['le'],F_w0:['bue'],F_w1:['bue'],F_w2:['bue'],skjold:['skjold',1.05,1.05,1.05]};
// sjældenhed: farven på metallet, lyset langs kanten og størrelsen
const TRIN=[{f:[.72,.68,.64],r:[.12,.11,.1],s:.94},{f:[.9,.97,1.12],r:[.16,.3,.75],s:.98},{f:[1.25,1.08,.72],r:[.62,.44,.12],s:1.02},{f:[.86,1.18,.98],r:[.08,.62,.25],s:1.06},{f:[1.28,.92,.76],r:[1,.34,.07],s:1.08}];
const V={},M={},I=()=>GFX.inner;
const script=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>no(Error(u));document.head.append(s)});
function hentV(n){return V[n]||(V[n]=Promise.all([(window.V3D&&V3D[n]?Promise.resolve():script(`v3_${n}.js`)).then(()=>PAKUD.pust(V3D[n])),I().loadT(`v3_${n}.webp`,1),I().loadT(`v3_${n}_n.webp`),I().loadT(`v3_${n}_rm.webp`)]).then(([b,...tex])=>{
  const d=V3D[n],F=FIG[n],g=new T.BufferGeometry();HELT3D.lag(d,b,0,['p','no','uv','ix']);const q=new Float32Array(d.n*3);for(let i=0;i<q.length;i++)q[i]=d.p[i]*d.s;
  g.setAttribute('position',new T.BufferAttribute(q,3));g.setAttribute('normal',new T.BufferAttribute(d.no,4,true));g.setAttribute('uv',new T.BufferAttribute(d.uv,2,true));g.setIndex(new T.BufferAttribute(d.ix,1));g.computeBoundingSphere();for(const k of['p','no','uv','ix'])delete d[k];F.tex=tex;F.geo=g}).catch(()=>{if(window.V3D)delete V3D[n];setTimeout(()=>{delete V[n]},15000)}))}
/* overfladen er den samme som heltens, i sjældenhedens farver. Kun stenen i staven lyser */
function fladeV(n,q){const k=n+q;if(M[k])return M[k];const F=FIG[n],t=trin(n,q),m=HELT3D.flade(t.r,F.tex,F.lys),f=m.onBeforeCompile,A='uniform sampler2D uRM;',B='float hS=0.;',u=m.userData.u.uGv={value:F.gl*(.6+q*.2)},w={value:new T.Vector3(...(F.gv||[0,0,0]))};m.color.multiply(new T.Color(...t.f));
  m.onBeforeCompile=s=>{f(s);const h=s.fragmentShader;if(!h.includes(A)||!h.includes(B))return console.error('vaaben3d: fladen passer ikke');s.uniforms.uGv=u;s.uniforms.uGw=w;s.fragmentShader=h.replace(A,A+'uniform float uGv;uniform vec3 uGw;').replace(B,'{vec3 gc=texture2D(map,vMapUv).rgb;vM.z=uGv*(dot(uGw,uGw)>0.?smoothstep(.12,.45,dot(uGw,gc)):smoothstep(.02,.2,min(gc.r,gc.b)-gc.g));}'+B)};
  m.customProgramCacheKey=()=>'vaaben3d';return M[k]=m}
const navn=w=>w&&TIL[w.ic]?`v3:${fil(w)}:${w.q}:${w.ic}`:'';
/* navnet på det våben, helten skal have i hånden, eller tomt, til filen er hentet. naar kaldes, når den er her */
function til(w,naar){const k=navn(w);if(!k)return'';const n=fil(w);if(FIG[n].geo)return k;hentV(n).then(()=>FIG[n].geo&&naar());return''}
function bygV(k){const[,n,q,ic]=k.split(':'),m=new T.Mesh(FIG[n].geo,fladeV(n,+q)),[,x=1,y=1,z=1]=FIG[n].gv?[]:TIL[ic],s=trin(n,q).s;m.scale.set(x*s,y*s,z*s);return m}
/* ridderens skjold (vores eget, tools/look/v3_skjold.py) følger det bedste af rustning og våben */
const skjold=()=>({ic:'skjold',q:Math.max(...[H.gear.a,H.gear.w].map(i=>i?i.q:0))});
return{skjold,FIG,TIL,TRIN,trin,art,UNIK,navn,til,fil:w=>fil(w)||'svaerd',byg:bygV,hent:hentV}
})();
