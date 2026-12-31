/* DREADKNELL del 2: sengene, bosserne og de levende ting på De sorte marker (have.js), lavet i koden, så de ikke fylder noget at hente. Alt er vores eget.
   hvTing() lægger dem, der står stille, ind i gfx.js' småting. Dem, der bevæger sig (fugleskræmsler, møl, krukken på ryggen, Natsværmeren og Kanden), tegnes med hvModel() fra have.js:
   hvModel(navn, x, højde, y, drej, vip, størrelse, bredde) lægger én i kø, og hvModeller() tegner køen. Alle former bruger spillets eget løse materiale. */
(()=>{
'use strict';
const TA=Math.PI*2,HVF={bark:[.07,.055,.042],stilk:[.1,.085,.045],blad:[.12,.095,.045],blad2:[.16,.12,.055],turkis:[1,.56,.18],blaa:[.55,.33,.14],lilla:[.46,.34,.2],bleg:[1,.84,.62],sten:[.1,.095,.09],traae:[.09,.065,.045],klaede:[.26,.21,.15]};
const D={};let T,kit,V3;
const lys=v=>[90,0,v,0],mat=v=>[225,0,v||0,0];
let fr=7;const r=(a=0,b=1)=>a+(b-a)*(fr=(fr*16807)%2147483647)/2147483647;
const roer=(a,b,r0,r1,n=6)=>{const A=V3(...a),d=V3(...b).sub(A),l=d.length(),g=new T.CylinderGeometry(r1,r0,l,n).translate(0,l/2,0);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V3(0,1,0),d.normalize()));return g.translate(...a)};
const drej=(L,n=10)=>new T.LatheGeometry(L.map(q=>new T.Vector2(...q)),n);
/* begge sider af en tynd flade */
const to=g=>{g=g.index?g.toNonIndexed():g;const b=g.clone();for(const k of['position','normal','uv']){const a=b.attributes[k],z=a.itemSize,f=a.array;for(let i=0;i<a.count;i+=3)for(let c=0;c<z;c++){const t=f[(i+1)*z+c];f[(i+1)*z+c]=f[(i+2)*z+c];f[(i+2)*z+c]=t}if(k==='normal')for(let i=0;i<f.length;i++)f[i]=-f[i]}return[g,b]};
/* et blad som en fane fra roden og op: punkter [x, y] til højre side, spejlet */
const fane=(L,buk=0)=>{const p=[],uv=[];for(let i=1;i<L.length;i++){const[a,b]=L[i-1],[c,d]=L[i],z=y=>buk*y*y;for(const[x,y]of[[-a,b],[a,b],[c,d],[-a,b],[c,d],[-c,d]]){p.push(x,y,z(y));uv.push(.5,y)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();return g};
const begge=(g,f,m)=>to(g).map(q=>[q,f,m]);
const klokke=(h,b)=>drej([[.001,h],[b*.34,h*.97],[b*.52,h*.75],[b*.58,h*.42],[b*.74,h*.16],[b,0]],12);
const krone=g=>{const a=g.attributes.aMat;for(let i=0;i<a.count;i++)a.setW(i,a.normalized?1:255);return g};
/* en stilk, der bøjer over. Giver delene og det punkt, hvor den ender */
const stilk=(h,ud,r0,n=7,f=HVF.stilk)=>{const P=[],q=i=>{const t=i/n;return[ud*t*t,h*Math.sin(t*1.75)/Math.sin(1.57),0]};for(let i=0;i<n;i++)P.push([roer(q(i),q(i+1),r0*(1-i/n*.6),r0*(1-(i+1)/n*.6)),f,mat(6)]);return[P,q(n)]};

function hvTing(o){({T,kit,V3}=o);const geo=o.geo,F=HVF;fr=99;
  /* en seng i bedet: en kant af flettede rødder, en pude og et tæppe af blade */
  const seng=(sover,ny)=>{const P=[];for(let i=0;i<14;i++){const u=i/14*TA,x=Math.cos(u)*.56,z=Math.sin(u)*1.08,v=(i+1)/14*TA;P.push([roer([x,.1+.06*(i%2),z],[Math.cos(v)*.56,.1+.06*((i+1)%2),Math.sin(v)*1.08],.085,.085,5),i%2?[.24,.18,.12]:[.15,.13,.11],mat(12)])}
    P.push([new T.SphereGeometry(.5,12,6).scale(1,.24,2).translate(0,.06,0),[.44,.4,.33],mat(14)],[new T.SphereGeometry(.24,9,6).scale(1.25,.45,.8).translate(0,.24,-.72),[.72,.68,.6],mat(24)]);
    if(sover){P.push([new T.SphereGeometry(.36,12,8).scale(1,.62,2).translate(0,.2,.18),[.3,.21,.14],mat(14)],[new T.SphereGeometry(.135,10,8).translate(0,.37,-.7),[.42,.28,.21],mat(0)],[new T.SphereGeometry(.145,10,6,0,TA,0,1.5).rotateX(-.7).translate(0,.385,-.73),[.09,.055,.035],mat(0)]);for(let i=0;i<6;i++)P.push(...begge(fane([[0,0],[.13,.16],[.15,.36],[.06,.56],[0,.64]],.2).rotateX(1.35).rotateY((i%2?1:-1)*(1.1+i*.12)).translate(0,.42-.02*i,-.3+i*.2),i%2?F.blad:F.blad2,mat(16)))}
    if(!ny)P.push([roer([.5,.1,-.85],[.42,.85,-.8],.03,.018,5),F.stilk,mat(6)],...begge(klokke(.26,.17).translate(.3,.6,-.76),[.42,.27,.1],[95,170,0,0]),[roer([.42,.85,-.8],[.3,.84,-.76],.018,.014,4),F.stilk,mat(6)]);return kit(P)};
  geo.hv_seng=seng(1).scale(1.3,1.3,1.3);geo.hv_sengtom=seng(0,1).scale(1.3,1.3,1.3);
  /* et felt af drivhuset: buede ribben med ruder imellem */
  {const P=[],J=[.16,.15,.13],q=t=>[Math.cos(t)*1.15,.2+Math.sin(t)*2.3,0];for(const z of[-.5,.5])for(let i=0;i<8;i++){const a=q(i/8*Math.PI),b=q((i+1)/8*Math.PI);a[2]=b[2]=z;P.push([roer(a,b,.045,.045,5),J,[120,190,6,0]])}for(let i=1;i<8;i++){const a=q(i/8*Math.PI);P.push([roer([a[0],a[1],-.5],[a[0],a[1],.5],.028,.028,4),J,[120,190,6,0]])}
    for(const i of[0,1,6,7]){const a=q(i/8*Math.PI),b=q((i+1)/8*Math.PI),g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([a[0],a[1],-.48,b[0],b[1],-.48,b[0],b[1],.48,a[0],a[1],-.48,b[0],b[1],.48,a[0],a[1],.48],3));g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(12),2));g.computeVertexNormals();P.push(...begge(g,[.15,.15,.13],[40,60,26,0]))}for(const x of[-1.15,1.15])P.push([new T.BoxGeometry(.2,.3,1.15).translate(x,.12,0),F.sten,mat(0)]);geo.hv_glas=kit(P)}
  /* en kasse med spirer */
  {const P=[[new T.BoxGeometry(1.5,.36,.8).translate(0,.18,0),F.traae,mat(0)],[new T.BoxGeometry(1.36,.06,.66).translate(0,.36,0),[.03,.026,.022],mat(0)]];for(let i=0;i<9;i++){const x=-.56+(i%5)*.28,z=i<5?-.16:.16,h=r(.18,.5);P.push([roer([x,.36,z],[x,.36+h,z],.014,.008,4),F.stilk,mat(12)],...begge(fane([[0,0],[.05,.08],[.05,.16],[0,.24]],.8).rotateY(i).translate(x,.34+h,z),F.blad2,mat(40)),[new T.IcosahedronGeometry(.032,0).translate(x,.38+h,z),i%2?F.turkis:F.lilla,lys(210)])}geo.hv_kasse=kit(P)}
  /* Sylves gulerødder bag muren: helt almindelige */
  {const P=[[new T.SphereGeometry(.55,10,5).scale(2,.2,.55),[.075,.05,.032],mat(0)]];for(let i=0;i<5;i++){const x=-.8+i*.4;P.push([new T.SphereGeometry(.06,7,5).translate(x,.12,0),[.75,.24,.03],mat(0)]);for(let k=0;k<4;k++)P.push([roer([x,.14,0],[x+Math.cos(k*1.6)*.11,.4,Math.sin(k*1.6)*.11],.012,.005,4),[.07,.2,.04],mat(0)])}geo.hv_gulerod=kit(P)}
  geo.hv_ildsted=kit([[new T.CylinderGeometry(.55,.7,.35,9).translate(0,.17,0),F.sten,mat(0)],[drej([[.3,0],[.6,.22],[.68,.42],[.6,.42],[.5,.25],[.001,.2]],12).translate(0,.34,0),[.13,.14,.16],[110,200,0,0]],...[0,1,2].map(i=>[roer([Math.cos(i*2.1)*.35,.5,Math.sin(i*2.1)*.35],[-Math.cos(i*2.1)*.2,.78,-Math.sin(i*2.1)*.2],.06,.05,5),F.traae,mat(0)])]);

  /* ---------- Dem, der bevæger sig ---------- */
  fr=41;
  /* det levende fugleskræmsel er det samme som dem, der bare står (hv_skraem i del2_natur.js). Øjnene og klokken er for sig */
  D.skraem=NATTING.FORM.hv_skraem();
  D.oejne=kit([-1,1].map(u=>[new T.SphereGeometry(.058,7,6).scale(1,.8,.7).translate(.03+u*.1,2.53,.285).rotateX(-.3),[1,.52,.14],lys(240)]));
  D.klokke=kit([[klokke(.3,.17).translate(0,-.36,0),[.42,.27,.1],[95,170,0,0]],[roer([0,0,0],[0,-.08,0],.012,.012,4),[.2,.165,.11],mat(0)]]);
  D.knebel=kit([[new T.SphereGeometry(.045,7,5).translate(0,-.38,0),[.1,.08,.06],mat(0)]]);
  D.hv_vinger=NATTING.FORM.hv_vinger();
  const vinge=(s,oeje)=>{const P=[],ud=[[0,0],[.35,.42],[.95,.72],[1.35,.62],[1.3,.2],[.95,-.05],[1.02,-.42],[.7,-.72],[.3,-.55],[.05,-.2]],fl=(L,y,f,m)=>{const p=[];let mx=0,mz=0;for(const[x,z]of L){mx+=x/L.length;mz+=z/L.length}for(let i=0;i<L.length;i++){const a=L[i],b=L[(i+1)%L.length];p.push(mx,y,mz,b[0],y,b[1],a[0],y,a[1])}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p.map(v=>v*s),3));g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(p.length/3*2),2));g.computeVertexNormals();P.push(...begge(g,f,m))};
    fl(ud,0,oeje?[.11,.08,.055]:[.2,.16,.11],mat(oeje?7:60));if(oeje){const ind=ud.map(([x,z])=>[.62+(x-.62)*.8,.03+(z-.03)*.78]);fl(ind,.012,[.19,.14,.085],mat(8));fl(ind,-.012,[.19,.14,.085],mat(8));const ring=(x,z,q,f,m)=>Array.from({length:12},(_,i)=>[x+Math.cos(i/12*TA)*q,z+Math.sin(i/12*TA)*q]);
      for(const[x,z,q]of[[.86,.36,.21],[.66,-.36,.14]])for(const y of[.024,-.024]){fl(ring(x,z,q),y,F.turkis,lys(70));fl(ring(x,z,q*.66),y*1.4,[.01,.015,.03],mat(0));fl(ring(x,z,q*.3),y*1.8,F.bleg,lys(110))}
      for(let i=0;i<5;i++)P.push([roer([.05*s,.02*s,(.1-.06*i)*s],[(1.15-.12*Math.abs(i-1))*s,.02*s,(.6-.3*i)*s],.014*s,.004*s,4),[.3,.21,.11],mat(20)])}return kit(P)};
  D.vinge=vinge(1,1);D.moel=kit([...begge(fane([[0,0],[.1,.05],[.13,.17],[.04,.24],[0,.2]],0).rotateX(-Math.PI/2).rotateY(Math.PI/2),[.52,.43,.3],lys(16))]);
  D.moelkrop=kit([[new T.SphereGeometry(.035,6,5).scale(1,1,2.6),[.3,.24,.17],mat(20)]]);
  {const P=[[new T.SphereGeometry(.34,12,9).scale(1,.95,1.1).translate(0,0,.25),[.2,.16,.12],mat(6)],[new T.SphereGeometry(.24,11,8).translate(0,.02,.68),[.25,.2,.15],mat(6)]];for(let i=0;i<6;i++)P.push([new T.SphereGeometry(.3-.036*i,11,7).scale(1,.92,.75).translate(0,-.03*i,-.12-.24*i),i%2?[.12,.095,.07]:[.22,.175,.125],mat(8)]);
    for(const x of[-1,1]){P.push([new T.SphereGeometry(.1,9,7).translate(x*.16,.06,.84),F.bleg,lys(235)]);for(let i=0;i<9;i++){const t=i/9,q=[x*(.1+.6*t),.18+.5*t-.2*t*t,.75+.35*t];P.push([roer(q,[x*(.1+.6*(t+.11)),.18+.5*(t+.11)-.2*(t+.11)**2,.75+.35*(t+.11)],.016,.012,4),[.32,.26,.18],mat(12)],[roer(q,[q[0]+x*.02,q[1]+.17*(1-t),q[2]-.1],.008,.003,3),[.4,.31,.2],mat(20)])}for(let i=0;i<3;i++)P.push([roer([x*.2,-.2,.45-.25*i],[x*.42,-.62,.55-.32*i],.03,.012,4),[.1,.08,.065],mat(0)])}
    for(let i=0;i<22;i++){const u=r(0,TA);P.push([new T.ConeGeometry(.05,.24,4).rotateX(-1).rotateZ(u).translate(Math.cos(u)*.27,Math.sin(u)*.24+.02,.46+r(-.1,.1)),[.38,.31,.22],mat(10)])}D.krop=kit(P)}
  /* krukken på Vandbærerens ryg */
  D.krukke=kit([[drej([[.001,0],[.26,.04],[.42,.3],[.44,.55],[.3,.82],[.2,.92],[.27,1.02],[.2,1.02],[.15,.9],[.001,.86]],13),[.2,.13,.09],[190,0,0,0]],[drej([[.43,.42],[.46,.5],[.44,.58]],13),[.3,.2,.12],mat(0)],[new T.CircleGeometry(.2,12).rotateX(-Math.PI/2).translate(0,.93,0),[.35,.42,.44],[60,0,30,0]]]);
  /* Den Ældste Kande: en kande så stor som et hus med et låg, der kan lukke */
  {const P=[[drej([[.001,0],[.7,.02],[1.05,.35],[1.2,.95],[1.05,1.7],[.82,2.3],[.86,2.75],[1.06,3],[1.12,2.92],[.92,2.66],[.7,2.2],[.6,1.6],[.001,1.3]],18),[.15,.13,.07],[150,0,8,0]],[new T.CircleGeometry(.72,16).rotateX(-Math.PI/2).translate(0,2.2,0),F.turkis,lys(210)]];for(let i=0;i<9;i++){const u=i/9*TA,c=Math.cos(u),s=Math.sin(u);P.push([roer([c*1.1,.4,s*1.1],[c*1.0,2.1,s*1.0],.035,.02,4),F.turkis,lys(90)],[new T.ConeGeometry(.07,.36,5).rotateX(Math.PI).translate(c*1.0,2.78,s*1.0),[.5,.44,.33],mat(14)],...begge(fane([[0,0],[.3,.4],[.36,1],[.16,1.6],[0,1.85]],.25).rotateX(1.1).rotateY(u),i%2?F.blad:F.blad2,mat(14)))}
    for(let i=0;i<7;i++){const u=i/7*TA+.2,q=t=>[Math.cos(u+t*.5)*(1+t*1.5),.18+Math.sin(t*5)*.16,Math.sin(u+t*.5)*(1+t*1.5)];for(let k=0;k<5;k++)P.push([roer(q(k/5),q((k+1)/5),.13-.02*k,.11-.02*k,6),F.bark,mat(6)])}D.kande=kit(P)}
  D.laag=kit([...begge(new T.SphereGeometry(1.12,16,6,0,TA,0,1.1).scale(1,.42,1.15).translate(0,-.2,1.05),[.22,.17,.08],[140,0,12,0]),...[-.5,0,.5].map(x=>[roer([x*.4,.2,.1],[x,.1,1.9],.03,.015,4),F.turkis,lys(120)])]);
}
if(window.LANDTING){const L0=LANDTING.lav;LANDTING.lav=o=>{L0(o);hvTing(o)}}
/* dødsporten i haven har samme sten som i Sangskoven */
if(window.NEDTING){const L1=NEDTING.lav;NEDTING.lav=o=>{L1(o);const d0=NEDTING.doed;NEDTING.doed=a=>d0(a==='have'?'mark':a)}}

/* køen: hver form er ét kald til grafikkortet, uanset hvor mange der står */
const ANTAL={skraem:40,oejne:40,klokke:40,hv_vinger:3,knebel:40,vinge:6,moel:260,moelkrop:130,krop:2,krukke:10,kande:2,laag:2},KOE={},N={};let O,C;
window.hvModel=(n,x,h,y,v=0,vip=0,s=1,b=1,rul=0,gl=1)=>{const k=KOE[n]||(KOE[n]=[]);if(k.length<ANTAL[n])k.push([x,h,y,v,vip,s,b,rul,gl])};
window.hvModeller=()=>{let brug=0;for(const n in KOE)brug+=KOE[n].length;if(!brug&&!O||!window.GFX||!GFX.inner||!D.skraem)return;const I=GFX.inner,Th=THREE;if(!O){O=new Th.Object3D();O.rotation.order='YXZ';C=new Th.Color()}
  for(const n in KOE){const k=KOE[n];let m=N[n];if(!m){if(!k.length)continue;m=N[n]=new Th.InstancedMesh(D[n],I.loes,ANTAL[n]);m.frustumCulled=false;m.castShadow=!/moel|knebel/.test(n)}if(m.parent!==I.scene)I.scene.add(m);
    k.forEach(([x,h,y,v,vip,s,b,rul,gl],i)=>{O.position.set(x,h,y);O.rotation.set(vip,v,rul);O.scale.set(s*b,s,s*Math.abs(b));O.updateMatrix();m.setMatrixAt(i,O.matrix);m.setColorAt(i,C.setRGB(gl,gl,gl))});m.count=k.length;m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true;k.length=0}};
window.hvForm=n=>D[n];
/* en form mere i køen (del2_natur.js) */
window.hvNy=(n,g,antal)=>{if(!D[n]){D[n]=g;ANTAL[n]=antal}};
})();
/* porten på Vragkysten op til markerne: to fugleskræmsler, der holder en bjælke mellem sig, med en lygte i hver ende. Uden den går billedet i stå, når porten kommer i syne */
del2Med(()=>{if(typeof NEDFORMER==='undefined'||NEDFORMER.vej_have)return;NEDFORMER.vej_have=h=>{const{r,ton}=h,B=[.105,.075,.05],K=[.23,.165,.075],T_=[.17,.115,.075],LYS=[1,.6,.22],gl=[90,0,190,0];
  for(const sd of[-1,1]){const x=sd*2.05;h.s([x,-.2,0],[x+sd*.05,2.75,0],.1,.08,ton(B));h.s([x-.75,1.95,0],[x+.75,2.05,0],.06,.05,ton(B));h.o(.26,x,2.45,.05,.95,1.1,.95,[.3,.225,.14]);h.o(.44,x,2.68,.02,1,.09,1,[.06,.048,.038]);h.o(.22,x,2.86,0,1,1.3,1,[.07,.055,.042]);
    for(const u of[-1,1])h.o(.05,x+u*.1,2.5,.29,1,.75,.6,LYS,gl);h.o(.36,x,1.6,0,1,1.5,.7,T_);h.o(.4,x,1.15,0,1,1.1,.7,[.12,.085,.06]);
    for(let i=0;i<9;i++){const a=x+r(-.7,.7),z=r(-.5,.5);h.s([a,-.1,z],[a+r(-.15,.15),r(.9,1.5),z+r(-.1,.1)],.02,.012,K,null,4)}
    h.s([sd*2.8,2.05,0],[sd*2.8,1.8,0],.012,.012,B,null,4);h.o(.13,sd*2.8,1.68,0,1,1.3,1,LYS,gl)}
  if(h.over){h.s([-1.9,2.95,-.05],[1.9,3.02,-.05],.08,.075,ton(B));for(let i=0;i<4;i++){const x=-1.1+i*.75;h.s([x,2.98,-.05],[x,2.7,-.05],.012,.012,B,null,4);h.o(.1,x,2.62,-.05,1,1.1,1,[.42,.27,.1],[95,170,0,0])}}}});
