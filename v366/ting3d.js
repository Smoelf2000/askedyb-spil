/* Askedyb: færdige 3D-ting i verden (vejsten, kister, sarkofager, porte og indgange til huler), lavet af tools/look/m3_ting.py.
   De hentes, når et område bruger dem. Vejstenen og kisterne hentes, før spillet vises første gang. Resten kommer, når området bruger dem, og til da er pladsen tom. Tingene er lavet til spillet med Meshy og er vores egne. */
window.TING=(()=>{
'use strict';
const T=THREE;let I=null,naar=null;
// hvad spillet kalder tingen, og hvilken fil den er i. bil: tingen låner en andens billeder. lys: hvor lyst billedet tegnes. gl: hvor meget runerne lyser
const FIG={waystone:{f:'sten',lys:1.6,gl:3.2},tomb:{f:'grav',lys:.8},port:{f:'port',lys:.85},krypt:{f:'krypt',lys:1.1},chest:{f:'kiste',lys:1.25,gl:.5},lid:{f:'kiste_laag',bil:'kiste',lys:1.25,gl:.5},doed:{f:'doed',lys:1},vrag:{f:'vrag',lys:2},kapel:{f:'kapel',lys:1},pillar:{f:'soejle',lys:2.9},stub:{f:'soejle_stub',bil:'soejle',lys:2.9},torch:{f:'fakkel',lys:1.8}};
// buer, der er større end dette, står frit og er porte. Resten sidder i en mur og bliver, som de er
const PORT={fra:1.2,max:1.35};
const B={},V={};
const script=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>no(Error(u));document.head.append(s)});
function tingflade(t,F){const m=I.patch(new T.MeshStandardMaterial({map:t[0],normalMap:t[1]}),{cut:1,abyss:1}),f=m.onBeforeCompile,g=F.gl||0;m.color.multiplyScalar(F.lys);
  // runerne er lavet i en ren farve, så de kan kendes fra sten og træ
  m.onBeforeCompile=s=>{f(s);if(g)s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>',`{vec3 q=texture2D(map,vMapUv).rgb;float r=max(q.r,max(q.g,q.b)),k=(r-min(q.r,min(q.g,q.b)))*smoothstep(.35,.7,r);totalEmissiveRadiance+=q*smoothstep(.3,.6,k)*${g.toFixed(2)};}`)};
  m.customProgramCacheKey=()=>'ting'+g;return m}
const bil=n=>B[n]||(B[n]=Promise.all([I.loadT(`m3_${n}.webp`,1),I.loadT(`m3_${n}_n.webp`)]));
function hent(k){const F=FIG[k],n=F.f;return V[k]||(V[k]=Promise.all([Promise.resolve(window.M3D&&M3D[n]||script(`m3_${n}.js`)).then(()=>PAKUD.pust(M3D[n])),bil(F.bil||n)]).then(([p,t])=>{
  const d=M3D[n],g=new T.BufferGeometry();HELT3D.lag(d,p,0,['p','no','uv','ix']);const q=new Float32Array(d.n*3);for(let i=0;i<q.length;i++)q[i]=d.p[i]*d.s;
  g.setAttribute('position',new T.BufferAttribute(q,3));g.setAttribute('normal',new T.BufferAttribute(d.no,4,true));g.setAttribute('uv',new T.BufferAttribute(d.uv,2,true));g.setIndex(new T.BufferAttribute(d.ix,1));g.computeBoundingSphere();for(const x of['p','no','uv','ix'])delete d[x];
  F.geo=g;F.mat=tingflade(t,F);F.bill=t;return k}).catch(()=>{delete window.M3D?.[n];delete B[F.bil||n];setTimeout(()=>{delete V[k]},15000)}))}
/* det, området skal bruge. Når alt er her, tegnes området igen med det nye */
function brug(L){if(!I)return;const M=[...new Set(L)].filter(k=>FIG[k]&&!FIG[k].geo);if(M.length)Promise.all(M.map(hent)).then(r=>r.some(Boolean)&&naar&&naar())}
const har=k=>FIG[k]&&FIG[k].geo?FIG[k]:null;
/* navn og størrelse for en ting, der står fast i området */
const prop=p=>p.m==='arch'&&(p.s||1)>=PORT.fra?['port',Math.min(p.s,PORT.max)]:[p.m,p.s||1];
/* alt, hvad et område bruger */
const omraade=G=>[...G.props.map(p=>p.m==='arch'&&(p.s||1)>=PORT.fra?'port':p.m),...(G.things||[]).map(o=>o.m),...(G.chests.length?['chest']:[]),...((G.gates||[]).some(e=>e.til==='hule'&&!e.ned)?['krypt']:[]),...(G.omg&&G.omg.vaelt.some(o=>!o.mur)?['pillar']:[]),...(window.nedTing?nedTing(G):[])].flatMap(k=>k==='chest'?['chest','lid']:[k]);
/* er alt det her, som området bruger, og hvilke billeder har det? slip: det, området ikke bruger, ud af grafikkortet */
const iBrug=G=>new Set([...omraade(G),'waystone','chest','lid']);let nu=new Set;
const klarTil=G=>[...(nu=iBrug(G))].every(k=>!FIG[k]||FIG[k].geo),billeder=()=>[...nu].flatMap(k=>FIG[k]&&FIG[k].bill||[]);
const slip=G=>{nu=iBrug(G);for(const k in FIG)if(FIG[k].geo&&!nu.has(k)){for(const t of FIG[k].bill)t.dispose();FIG[k].geo.dispose()}};
return{iBrug:k=>nu.has(k),billederTil:G=>[...iBrug(G)].flatMap(k=>FIG[k]&&FIG[k].bill||[]),klarTil,billeder,slip,FIG,hent,flade:n=>tingflade(FIG[n].bill,FIG[n]),brug,har,prop,omraade,set naar(f){naar=f},bind(i){I=i}}
})();
