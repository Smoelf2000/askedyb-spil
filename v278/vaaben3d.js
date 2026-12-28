/* Askedyb: færdige 3D-våben i heltens hænder (KILDE, alle CC BY 4.0). Lavet af tools/look/v3_vaaben.py og v3_bil.py.
   De bruges sammen med heltenes nye figurer (helt3d.js) og hentes først, når helten bærer dem. Til de er her, er hånden tom.
   Navnet er 'v3:fil:sjældenhed:form'. Hånden er i nul, spidsen peger langs +z, og buen står op langs y. */
window.VAABEN=(()=>{
'use strict';
const T=THREE,KILDE=[['Dolke','Curved Assassin Daggers - Blued Thorn Pair','curved-assassin-daggers-blued-thorn-pair-396892ffcff747db9d8d891f2adc125c','Pigcraft'],['Økse','Executioner Greataxe - Pitted Dark Steel','executioner-greataxe-pitted-dark-steel-7b23558984dd4f76a2de5521965aa58c','Pigcraft'],
  ['Stav','Crystal Tipped Sorcerer Staff - Violet Gem','crystal-tipped-sorcerer-staff-violet-gem-d97aac6c6fab48e1a749c7b1de89f7fd','Pigcraft'],['Bue','Bone Carved Shortbow - Recurve Hunter','bone-carved-shortbow-recurve-hunter-c6ddecbf1d3d4d0597402d4222023ebd','Pigcraft'],
  ['Le','Soul Reaper Scythe | Dark Fantasy Weapon','soul-reaper-scythe-dark-fantasy-weapon-71b0c97bd959453cbdbad800084b0a3f','factaforge'],['Sværd','Medieval Longsword - Battle-Ready Fantasy Weapon','medieval-longsword-battle-ready-fantasy-weapon-90eb329cd2fe4cb4b13ce79055826766','NicholasDeStefano']];
// lys: hvor meget billedet lysnes. gl: hvor meget stærke farver lyser
const FIG={dolk:{lys:2.2,gl:0},oekse:{lys:2,gl:0},svaerd:{lys:1.4,gl:0},stav:{lys:1.6,gl:.07},bue:{lys:.95,gl:0},le:{lys:2,gl:0},skjold:{lys:1.7,gl:0}};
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
function fladeV(n,q){const k=n+q;if(M[k])return M[k];const F=FIG[n],t=TRIN[q],m=HELT3D.flade(t.r,F.tex,F.lys),f=m.onBeforeCompile,A='uniform sampler2D uRM;',B='float hS=0.;',u=m.userData.u.uGv={value:F.gl*(.6+q*.2)};m.color.multiply(new T.Color(...t.f));
  m.onBeforeCompile=s=>{f(s);const h=s.fragmentShader;if(!h.includes(A)||!h.includes(B))return console.error('vaaben3d: fladen passer ikke');s.uniforms.uGv=u;s.fragmentShader=h.replace(A,A+'uniform float uGv;').replace(B,'{vec3 gc=texture2D(map,vMapUv).rgb;vM.z=uGv*smoothstep(.02,.2,min(gc.r,gc.b)-gc.g);}'+B)};
  m.customProgramCacheKey=()=>'vaaben3d';return M[k]=m}
const navn=w=>w&&TIL[w.ic]?`v3:${TIL[w.ic][0]}:${w.q}:${w.ic}`:'';
/* navnet på det våben, helten skal have i hånden, eller tomt, til filen er hentet. naar kaldes, når den er her */
function til(w,naar){const k=navn(w);if(!k)return'';const n=TIL[w.ic][0];if(FIG[n].geo)return k;hentV(n).then(()=>FIG[n].geo&&naar());return''}
function bygV(k){const[,n,q,ic]=k.split(':'),m=new T.Mesh(FIG[n].geo,fladeV(n,+q)),[,x=1,y=1,z=1]=TIL[ic],s=TRIN[q].s;m.scale.set(x*s,y*s,z*s);return m}
/* ridderens skjold (vores eget, tools/look/v3_skjold.py) følger det bedste af rustning og våben */
const skjold=()=>({ic:'skjold',q:Math.max(...[H.gear.a,H.gear.w].map(i=>i?i.q:0))});
return{KILDE,skjold,FIG,TIL,TRIN,navn,til,fil:w=>TIL[w.ic]?TIL[w.ic][0]:'svaerd',byg:bygV,hent:hentV}
})();
