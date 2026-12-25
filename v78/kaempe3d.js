/* Askedyb: de tre kæmpers nye krop. Hver kæmpe er sat sammen af stykker fra de færdige figurer og farvet om (tools/look/kaempe3d.py): sten og en ridderhjelm til Klokkekolossen,
   koraller, der er blevet til bark, og et kranium til Den gamle rod, og lavasten og en hornet hjelm til Slaggekongen. Alt er af Pigcraft (CC BY 4.0) og krediteret under Spil.
   gfx.js flytter delene. Filerne hentes, når kæmpen skal bruges. Til de er her, og når "Monstre" står på de gamle, bruges de kodebyggede dele (kzGeo). */
window.KAEMPE3D=(()=>{
'use strict';
const T=THREE,V={},K={};let I=null;
// lys: hvor lyst billedet tegnes. gl: hvor meget revner, øjne og glød lyser
const FIG={kolos:{lys:1.8,gl:2.2},rod:{lys:1.7,gl:1.5},slagge:{lys:1.2,gl:1.7}};
const script=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>no(Error(u));document.head.append(s)});
const paa=()=>!!(I&&window.LOOK&&LOOK.on&&(!window.DB_opt||window.DB_opt().monstre!=='gl'));
function kzFlade(t,F){const m=I.patch(new T.MeshStandardMaterial({map:t[0],normalMap:t[1],side:T.DoubleSide}),{cut:1,abyss:1}),f=m.onBeforeCompile;m.color.multiplyScalar(F.lys);
  // aMt er metal: klokken og jernet spejler lyset, stenen gør ikke. Det, der er malet i en ren og kraftig farve, lyser af sig selv
  m.onBeforeCompile=s=>{f(s);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float aMt;varying float vMt;').replace('#include <begin_vertex>','#include <begin_vertex>\nvMt=aMt;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vMt;').replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor=vMt*.8;roughnessFactor=mix(.88,.4,vMt);')
      .replace('#include <emissivemap_fragment>',`{vec3 q=texture2D(map,vMapUv).rgb;float r=max(q.r,max(q.g,q.b)),k=(r-min(q.r,min(q.g,q.b)))/(r+.001)*smoothstep(.3,.75,r)*step(vMt,.8);totalEmissiveRadiance+=q*smoothstep(.45,.8,k)*${F.gl.toFixed(2)};}`)};
  m.customProgramCacheKey=()=>'kaempe3d'+F.gl;return m}
function kzHent(k){if(!paa()||!FIG[k])return Promise.resolve(0);return V[k]||(V[k]=Promise.all([Promise.resolve(window.KZ3D&&KZ3D[k]||script(`kz_${k}.js`)).then(()=>PAKUD.pust(KZ3D[k])),I.loadT(`kz_${k}.webp`,1),I.loadT(`kz_${k}_n.webp`),LET.hent('kz')]).then(([b,ta,tn])=>{
  const t=[ta,tn],o={mat:kzFlade(t,FIG[k]),ikon:new T.MeshStandardMaterial({map:t[0],normalMap:t[1],roughness:.7,color:new T.Color(1.9,1.9,1.95)}),tex:t,geo:{}},P=KZ3D[k];let at=0;
  for(const n in P.l){const d=P.l[n],g=new T.BufferGeometry(),q=new Float32Array(d.n*3);at=HELT3D.lag(d,b,at,['p','no','uv','m','ix']);for(let i=0;i<q.length;i++)q[i]=d.p[i]*d.s;
    g.setAttribute('position',new T.BufferAttribute(q,3));g.setAttribute('normal',new T.BufferAttribute(d.no,4,true));g.setAttribute('uv',new T.BufferAttribute(d.uv,2,true));g.setAttribute('aMt',new T.BufferAttribute(d.m,1,true));LET.paa(g,d.ix,LET.til(`kz.${k}.${n}`,d.ix));g.computeBoundingSphere();o.geo[n]=g}
  delete KZ3D[k];K[k]=o;return 1}).catch(()=>{delete window.KZ3D?.[k];setTimeout(()=>{delete V[k]},8000);return 0}))}
/* kæmpens dele, hvis de er her. Ellers hentes de, og svaret er null så længe */
const til=k=>{if(!paa())return null;if(!K[k])kzHent(k);return K[k]||null};
/* når kampen er slut, slippes billederne ud af grafikkortet. De lægges selv op igen næste gang */
const slip=()=>{for(const k in K){const o=K[k];for(const t of o.tex)t.dispose();for(const n in o.geo)o.geo[n].dispose()}};
return{FIG,hent:kzHent,til,slip,klar:k=>!!K[k],bind(i){I=i}}
})();
