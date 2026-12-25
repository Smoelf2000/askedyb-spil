/* Askedyb: færdige 3D-figurer til monstrene. Hver figur er én fil (m3_*.js) og tre billeder, lavet af tools/look/m3_*.py.
   Folk på to ben sidder på spillets eget skelet (look.js) og bruger de samme bevægelser. Edderkoppen har sine egne ben, der sætter fødderne i jorden.
   Flere slags kan dele en figur (TIL). Valget står i menuen under Spil (DB.opt.monstre: 'ny' eller 'gl'). Kilder og licenser: KILDE. */
window.M3=(()=>{
'use strict';
const T=THREE,V3=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));let I=null;
const KILDE=[['Sjæleløs','Skeleton Warrior','skeleton-warrior-4f0bcf2feb8345539017eaab62392900','M ANIMATION'],['Glødeedderkop','Less Poly Boney Dark Spider Demon Evil Faceless','less-poly-boney-dark-spider-demon-evil-faceless-b52491e11c3e461fb9634e0b7ee51eb5','Pigcraft'],['Gravvogter','Gravestone Golem - Cemetery Guardian','gravestone-golem-cemetery-guardian-955bcbfe310f459f8ff26d918985cd6e','Pigcraft']];
// hvilken figur hver slags bruger
const TIL={skel:'skel',archer:'skel',vaern:'skel',jager:'skel',brute:'brute',imp:'imp'};
// lys: hvor lyst figurens billede tegnes. ben: hvor langt ud benene skubber stoffet. hjelm: må bære hovedtøj. hoved: midten af hovedet på portrættet, og hvor stort et udsnit
const FIG={skel:{lys:.95,ben:.7,hjelm:1,hoved:[0,1.66,0],span:.62},brute:{lys:.8,ben:1,hoved:[0,1.45,0],span:1.05},imp:{lys:1.05,hoved:[0,.62,0],span:1.1}};
const D={},klar={};
const script=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>no(Error(u));document.head.append(s)});
function geo(d){const g=new T.BufferGeometry(),A=(k,s,z,N)=>g.setAttribute(k,new T.BufferAttribute(d[s],z,N)),q=d.p,p=new Float32Array(d.n*3);for(let i=0;i<p.length;i++)p[i]=q[i]*d.s;
  g.setAttribute('position',new T.BufferAttribute(p,3));A('normal','no',4,true);A('uv','uv',2,true);A('skinIndex','si',4,false);A('skinWeight','sw',4,true);g.setIndex(new T.BufferAttribute(d.ix,1));g.computeBoundingSphere();for(const k of['p','no','uv','si','sw','ix'])delete d[k];return g}
/* Figurerne hentes først, når et område har brug for dem. Til den er her, og hvis den mangler, vises den gamle. HOLD er dem, der er brug for nu; resten slippes ud af grafikkortet og lægges selv op igen, hvis de kommer tilbage */
let hold=new Set(),naar=null;const vent={};
const enkelt=n=>vent[n]||(vent[n]=Promise.all([Promise.resolve(window.M3D&&M3D[n]||script(`m3_${n}.js`)).then(()=>PAKUD.pust(M3D[n])),I.loadT(`m3_${n}.webp`,1),I.loadT(`m3_${n}_n.webp`),I.loadT(`m3_${n}_rm.webp`)]).then(([p,a,b,c])=>{const d=D[n]=M3D[n],F=FIG[n];HELT3D.lag(d,p,0,['p','no','uv','si','sw','ix']);F.tex=[a,b,c];F.geo=geo(d);if(d.led)F.h3=folk(n,d,F);klar[n]=1;if(naar)naar(n)}).catch(()=>{delete window.M3D?.[n];setTimeout(()=>{delete vent[n]},15000)}));
/* områdets fjender: hent det, der mangler, og slip det, der ikke bruges */
function omraade(L){if(!I||!valgt())return;const h=new Set;for(const k of L)if(TIL[k])h.add(TIL[k]);for(const n of h)if(!klar[n])enkelt(n);
  for(const n in klar)if(hold.has(n)&&!h.has(n)){const F=FIG[n];for(const x of F.tex)x.dispose();F.geo.dispose()}hold=h}
const flade=(F,rim)=>HELT3D.flade(rim,F.tex,F.lys);
/* det, look.js skal bruge for at sætte figuren på spillets skelet: figuren er lavet i sin egen stilling, og A drejer hvert led på plads */
function folk(n,d,F){return{navn:n,tag(){},led:d.led,CH:d.CH,geo:F.geo,TAL:{ben:F.ben},hjelm:F.hjelm,stof:Object.keys(d.CH),flade:rim=>flade(F,rim),
  binding:navne=>navne.map(k=>{const M=new T.Matrix4(),N=d.CH[k.slice(0,-1)];if(d.p0[k]){M.makeRotationFromQuaternion(new T.Quaternion(...d.A[k]));M.multiply(new T.Matrix4().makeTranslation(...d.p0[k].map(x=>-x)))}else if(N)M.makeTranslation(...N[+k.slice(-1)].map(x=>-x));return M})}}
const valgt=()=>!window.DB_opt||window.DB_opt().monstre!=='gl',har=k=>{const n=TIL[k];return n&&klar[n]&&valgt()?n:null},til=k=>{const n=TIL[k];if(!n||!valgt())return null;if(klar[n])return n;if(hold.size)enkelt(n);return null};
// samme regel som look.js: den figur, fjenden vises med
const slags=e=>!e.lk&&e.T&&e.T.ny||e.look||e.k;
const billede=n=>{const F=FIG[n];return F.ik||(F.ik=new T.MeshStandardMaterial({map:F.tex[0],normalMap:F.tex[1],roughnessMap:F.tex[2],metalnessMap:F.tex[2],roughness:1,metalness:.5,color:new T.Color(2,2,2.1)}))};

/* ---------- Edderkoppen ---------- */
// tal for gangen: hvor langt kroppen når, før en fod flyttes, hvor længe et skridt varer, og hvor højt foden løftes
const GANG={skridt:.17,tid:.1,loeft:.13,duk:.06};
const a1=V3(),a2=V3(),a3=V3(),a4=V3(),op=V3(),q=new T.Quaternion(),eu=new T.Euler(),NUL=new T.Matrix4();
class Edderkop{
  constructor(e){const d=D.imp,F=FIG.imp;this.ny=1;this.K={s:1};this.w={};this.mat=flade(F,[.4,.14,.05]);this.g=new T.Group();this.rod=new T.Group();this.g.add(this.rod);this.mesh=new T.SkinnedMesh(F.geo,this.mat);this.rod.add(this.mesh);this.mesh.castShadow=this.mesh.receiveShadow=true;this.mesh.frustumCulled=false;
    this.kn=Object.values(d.kn).map(p=>V3(...p));const led=[...this.kn];this.ben=d.ben.map(b=>{const[h,k,a,f]=b.map(p=>V3(...p));led.push(h,k,a);return{h,k,a,f,r1:k.clone().sub(h).normalize(),r2:f.clone().sub(k).normalize(),l1:k.distanceTo(h),l2:f.distanceTo(k),ka:a.clone().sub(k),v:V3(),fra:V3(),til:V3(),t:0,foer:f.z>.3?1:0}});
    [...this.ben].sort((a,b)=>Math.atan2(a.f.x,a.f.z)-Math.atan2(b.f.x,b.f.z)).forEach((b,i)=>b.hold=i%2);
    this.b=led.map(p=>{const b=new T.Bone();b.position.copy(p);this.mesh.add(b);return b});this.mesh.bind(new T.Skeleton(this.b,led.map(p=>new T.Matrix4().makeTranslation(-p.x,-p.y,-p.z))),NUL);
    this.bn=new Proxy({head:this.b[1]},{get:(o,k)=>o[k]||this.b[0]});this.a=0;this.k=0;this.d=0;this.stg=0;this.fart=V3();this.foer=null;this.fas=(e.seed||0)%7;I.scene.add(this.g)}
  styr(e,t,dt){const g=this.g,s=g.scale.x,b=this.b,mod=(v,m,f)=>v+(m-v)*(1-Math.exp(-dt*f)),m=e.mv||0;
    this.a=mod(this.a,e.dead?0:e.windK||0,20);this.k=mod(this.k,!e.dead&&e.sw>0?1:0,30);this.stg=mod(this.stg,!e.dead&&e.stag>0?1:e.hurt>0&&!e.dead?.5:0,22);this.d=mod(this.d,e.dead?1:0,9);
    g.updateMatrixWorld(true);const ny=!this.foer;if(ny)this.foer=g.position.clone();
    if(dt>0){a1.copy(g.position).sub(this.foer).divideScalar(dt);a1.y=0;if(a1.length()>12)a1.setLength(0);this.fart.lerp(a1,1-Math.exp(-dt*12))}const hop=g.position.distanceTo(this.foer)>1.5;this.foer.copy(g.position);
    // kroppen: vugger i gang, rejser sig før et slag og kaster sig frem i det
    const u=Math.sin(t*2.3+this.fas),v=Math.sin(t*21+this.fas)*m,py=(u*.012+Math.abs(v)*.022-GANG.duk*m+.16*this.a-.05*this.k)*(1-this.d),pz=-.12*this.a+.2*this.k-.1*this.stg,rx=-.5*this.a+.28*this.k-.3*this.stg+.05*m,rz=v*.05+this.stg*.15*Math.sin(t*26);
    q.setFromEuler(eu.set(rx,0,rz));const c=this.kn[0];op.set(c.x,c.y+py,c.z+pz);const paa=(o,p)=>o.copy(p).sub(c).applyQuaternion(q).add(op);
    for(let i=0;i<3;i++){paa(b[i].position,this.kn[i]);b[i].quaternion.copy(q)}
    b[1].quaternion.multiply(q2.setFromEuler(eu.set(-.25*this.a+.5*this.k+u*.03,Math.sin(t*.9+this.fas)*.22*(1-m)*(1-this.a),v*.04)));b[2].quaternion.multiply(q2.setFromEuler(eu.set(.1*u-.2*this.a,v*.08,0)));
    const gaar=[0,0];for(const l of this.ben)if(l.t>0)gaar[l.hold]++;
    this.ben.forEach((l,i)=>{
      // foden står, hvor den er sat i verden, til kroppen er nået for langt væk. Benene går i to hold på tre
      const hjem=g.localToWorld(a1.copy(l.f).setY(0));if(ny||hop){l.v.copy(hjem);l.t=0}
      const maal=a2.copy(hjem).addScaledVector(this.fart,GANG.tid*1.1);
      if(l.t>0){l.t+=dt/GANG.tid;l.til.copy(maal);if(l.t>=1){l.v.copy(l.til);l.t=0}}else{const h=Math.hypot(hjem.x-l.v.x,hjem.z-l.v.z);if(h>GANG.skridt*s&&!gaar[1-l.hold]||h>GANG.skridt*s*2.6){l.fra.copy(l.v);l.t=.001;gaar[l.hold]++}}
      const f=a3;let y=l.f.y;if(l.t>0){f.lerpVectors(l.fra,l.til,l.t);y+=Math.sin(l.t*Math.PI)*GANG.loeft}else f.copy(l.v);g.worldToLocal(f);f.y=y;
      if(l.foer&&this.a+this.k>.02){const w=clamp(this.a*1.1,0,1);f.lerp(a4.set(l.f.x*.75,.62+.08*Math.sin(t*30+i),l.f.z*1.12),w);if(this.k>.02&&w<.5)f.z+=.16*this.k}
      if(this.d>.01)f.lerp(a4.set(l.f.x*.34,.1,l.f.z*.34),this.d);
      const H=paa(b[3+i*3].position,l.h),n=a1.copy(f).sub(H),L=clamp(n.length(),Math.abs(l.l1-l.l2)+.02,l.l1+l.l2-.004);n.normalize();op2.set(0,1,0).addScaledVector(n,-n.y).normalize();
      const ca=clamp((l.l1*l.l1+L*L-l.l2*l.l2)/(2*l.l1*L),-1,1),K=b[4+i*3].position.copy(H).addScaledVector(n,ca*l.l1).addScaledVector(op2,Math.sqrt(1-ca*ca)*l.l1);
      b[3+i*3].quaternion.setFromUnitVectors(l.r1,a2.copy(K).sub(H).normalize());const E=a4.copy(H).addScaledVector(n,L);q2.setFromUnitVectors(l.r2,a2.copy(E).sub(K).normalize());b[4+i*3].quaternion.copy(q2);b[5+i*3].quaternion.copy(q2);b[5+i*3].position.copy(l.ka).applyQuaternion(q2).add(K)});
    this.rod.rotation.z=Math.PI*this.d;this.rod.position.y=.42*this.d}
}
const q2=new T.Quaternion(),op2=V3();
return{KILDE,TIL,FIG,GANG,omraade,slags,har,til,valgt,billede,Edderkop,h3:k=>{const n=til(k);return n&&FIG[n].h3||null},klar,get venter(){return[...hold].some(n=>!klar[n])},set naar(f){naar=f},bind(i){I=i}}
})();
