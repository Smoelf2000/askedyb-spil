/* DREADFALL: ting til sidelandene (sidelande.js), lavet i koden, så de ikke fylder noget at hente. Alt er vores eget.
   lav() kaldes af gfx.js, når de andre småting bliver lavet. kit() samler dele i hver sin farve; tredje led er [ruhed, metal, glød, ...] som i resten af gfx.js. */
window.LANDTING={lav({T,geo,kit,box,turned,V3,merge}){
  let q=99;const r=(a=0,b=1)=>a+(b-a)*(q=(q*16807)%2147483647)/2147483647,TAU=Math.PI*2;
  const blad=(l,b,fald,n=5)=>{ // et langt blad, der bøjer nedad, set fra begge sider
    const p=[],ix=[];for(let i=0;i<=n;i++){const t=i/n,w=b*Math.sin(Math.PI*Math.min(1,.12+t*.95)),y=t*.42*l-t*t*fald;p.push(t*l,y,-w,t*l,y-w*.35,0,t*l,y,w)}
    for(let i=0;i<n;i++)for(const k of[0,1]){const a=i*3+k,c=a+3;ix.push(a,a+1,c,c,a+1,c+1,a,c,a+1,c,c+1,a+1)}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(p.length/3*2),2));g.setIndex(ix);g.computeVertexNormals();const m=g.attributes.normal;for(let i=0;i<m.count;i++)if(m.getY(i)<0||1)m.setXYZ(i,m.getX(i)*.3,1,m.getZ(i)*.3);return g};
  // palme: en krum stamme i led og en krone af blade
  {const P=[];let x=0,z=0,y=0;for(let i=0;i<8;i++){const h=.42,a=.03+i*.035;P.push([new T.CylinderGeometry(.115-i*.006,.15-i*.007,h+.05,7).translate(0,h/2,0).rotateZ(-a).translate(x,y,z),i%2?[.11,.075,.045]:[.135,.095,.058],[240,0,0,0]]);x+=Math.sin(a)*h;y+=Math.cos(a)*h}
    for(let i=0;i<11;i++){const u=i/11*TAU+r(-.2,.2),l=r(1.35,1.85);P.push([blad(l,.17,r(.9,1.5)).rotateY(u).translate(x,y,z),i%3?[.07,.14,.035]:[.1,.17,.045],[225,0,0,0]])}
    for(let i=0;i<4;i++)P.push([new T.IcosahedronGeometry(.085,0).translate(x+Math.cos(i*1.7)*.15,y-.08,z+Math.sin(i*1.7)*.15),[.15,.07,.025]]);geo.palme=kit(P)}
  // obelisk med forgyldt spids og et bånd af tegn
  geo.obelisk=kit([[box(1,.26,1,0,.13,0),[.3,.23,.15]],[box(.78,.2,.78,0,.36,0),[.34,.26,.17]],[new T.CylinderGeometry(.24,.4,3.1,4).rotateY(Math.PI/4).translate(0,2,0),[.36,.28,.18]],[new T.ConeGeometry(.24,.42,4).rotateY(Math.PI/4).translate(0,3.76,0),[.55,.36,.08],[70,235,0,0]],...[.9,1.5,2.1,2.7].map(y=>[box(.16-.02*y,.22,.62-.09*y,0,y,0),[.17,.12,.07]]),...[1.2,1.8,2.4].map(y=>[box(.62-.09*y,.16,.14-.02*y,0,y,0),[.17,.12,.07]])]);
  // en stor søjle med kapitæl, knækket for oven
  geo.solsoejle=kit([[box(1.05,.24,1.05,0,.12,0),[.3,.23,.15]],[turned([[0,.42],[.12,.46],[.24,.4],[1.6,.36],[2.5,.35],[2.62,.42],[2.95,.52],[3.05,.4]],12).translate(0,.22,0),[.36,.275,.18]],...[.7,1.35,2].map(y=>[new T.CylinderGeometry(.395,.395,.1,12,1,true).translate(0,y,0),[.42,.2,.07]]),...[0,1,2,3,4,5].map(i=>[box(.16,.42,.07).rotateX(.3).translate(0,2.95,.5).rotateY(i/6*TAU),[.42,.33,.2]])]);
  // hovedet af en kæmpestatue, halvt begravet
  geo.kolos=kit([[box(1.5,1.5,1.35,0,.75,0),[.34,.26,.17]],[new T.CylinderGeometry(.82,1.18,1.75,4,1).rotateY(Math.PI/4).translate(0,.95,-.14),[.29,.215,.135]],[box(1.3,.2,.16,0,1.18,.66),[.3,.23,.15]],[box(.26,.55,.26,0,.86,.74),[.36,.28,.18]],...[-.36,.36].map(x=>[box(.34,.14,.05,x,1.0,.69),[.05,.035,.025]]),[box(.62,.1,.1,0,.44,.69),[.2,.14,.09]],[box(1.62,.22,1.5,0,1.62,0),[.5,.33,.08],[90,225,0,0]],[new T.ConeGeometry(.13,.5,6).translate(0,1.9,.62),[.55,.36,.08],[70,235,0,0]]]);
  // et telt af skind på stænger
  geo.telt=kit([[new T.ConeGeometry(1.35,1.75,7,1,true).translate(0,.88,0),[.2,.135,.08],[245,0,0,0]],[new T.ConeGeometry(1.18,1.72,7,1,true).translate(0,.9,0),[.42,.2,.1],[245,0,0,0]],...[0,1,2].map(i=>[new T.CylinderGeometry(.025,.03,.75,5).rotateZ(.3).rotateY(i*2.1).translate(0,1.95,0),[.1,.065,.04]]),[box(.5,.95,.05).rotateX(-.62).translate(0,.44,1.0),[.03,.02,.015]]]);

  /* løv: mange små blade spredt på en kugle. Normalen peger udad, så kronen tager lyset som én blød form */
  const loev=(n,rx,ry,st,x=0,y=0,z=0)=>{const p=[],no=[],ix=[];for(let i=0;i<n;i++){const u=r(0,TAU),v=Math.acos(r(-1,1)),k=r(.72,1.05),d=[Math.sin(v)*Math.cos(u),Math.cos(v),Math.sin(v)*Math.sin(u)],c=[x+d[0]*rx*k,y+d[1]*ry*k,z+d[2]*rx*k],a=V3(r(-1,1),r(-.5,.5),r(-1,1)).normalize(),b=V3(...d).cross(a).normalize(),e=st*r(.7,1.3),q=p.length/3;
      for(const[f,g]of[[-1,0],[0,-.55],[1,0],[0,.55]]){p.push(c[0]+(a.x*f+b.x*g)*e,c[1]+(a.y*f+b.y*g)*e-Math.abs(f)*e*.3,c[2]+(a.z*f+b.z*g)*e);no.push(d[0],d[1]*.8+.45,d[2])}ix.push(q,q+1,q+2,q,q+2,q+3,q,q+2,q+1,q,q+3,q+2)}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(no,3));g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(p.length/3*2),2));g.setIndex(ix);return g};
  const gren=(a,b,r0,r1,n=6)=>{const A=V3(...a),d=V3(...b).sub(A),l=d.length(),g=new T.CylinderGeometry(r1,r0,l,n).translate(0,l/2,0);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V3(0,1,0),d.normalize()));return g.translate(...a)};
  const BARK=[.085,.058,.036],BARK2=[.065,.046,.03],LOEV=[[.06,.15,.025],[.11,.23,.035],[.2,.31,.05]];
  // høje løvtræer med rødder og flere kroner over hinanden
  const loevtrae=(h,K)=>kit([[gren([0,-.1,0],[.1,h*.55,.05],.3,.2,8),BARK],[gren([.1,h*.55,.05],[-.02,h*.92,0],.2,.09,7),BARK2],...[0,1,2,3,4].map(i=>{const u=i/5*TAU+r(-.3,.3);return[gren([0,.42,0],[Math.cos(u)*.85,-.1,Math.sin(u)*.85],.15,.05,5),BARK2]}),
    ...K.map(k=>[gren([.05,h*.52,.03],[k[0],k[1]-.1,k[2]],.09,.04,5),BARK2]),...K.flatMap(k=>LOEV.map((c,j)=>[loev([64,46,26][j],k[3]*(1+j*.05),k[3]*.7,.2,k[0],k[1]+j*.12,k[2]),c,[225,0,0,0]]))]);
  geo.loevtrae=loevtrae(4.4,[[.75,3.2,.3,.85],[-.7,3.5,-.4,.9],[0,4.4,.1,1.05]]);geo.loevtrae2=loevtrae(3.7,[[.55,2.9,-.5,.8],[-.5,2.7,.5,.72],[.05,3.7,0,.95]]);
  geo.bregne=kit([0,1,2,3,4,5,6,7].map(i=>[blad(r(.6,.9),.11,r(.5,.85),4).rotateY(i/8*TAU+r(-.2,.2)).translate(0,.04,0),i%2?[.05,.12,.03]:[.075,.155,.035],[225,0,0,0]]));
  geo.busk=kit(LOEV.map((c,j)=>[loev([44,34,20][j],.55+.04*j,.42,.15,0,.36+.06*j,0),c,[225,0,0,0]]));
  geo.blomst=kit([...[0,1,2,3,4,5].map(i=>{const x=r(-.4,.4),z=r(-.4,.4),h=r(.2,.42);return[merge([new T.CylinderGeometry(.008,.012,h,4).translate(x,h/2,z),blad(.16,.03,.4,2).rotateY(i).translate(x,.02,z)]),[.05,.12,.03],[230,0,0,0]]}),...[0,1,2,3,4,5,6].map(i=>[new T.ConeGeometry(.055,.05,6).rotateX(Math.PI).translate(r(-.42,.42),r(.26,.44),r(-.42,.42)),[[.5,.1,.32],[.55,.4,.08],[.3,.18,.6]][i%3],[190,0,70,0]])]);
  // en rod så tyk som et træ, der går op af jorden og ned igen
  geo.rodbue=kit([0,1,2,3,4,5,6].flatMap(i=>{const f=t=>[Math.cos(Math.PI*(1-t))*1.25,Math.sin(Math.PI*t)*1.35-.15,Math.sin(t*5)*.18],a=f(i/7),b=f((i+1)/7);return[[gren(a,b,.27-.02*Math.abs(3-i),.26-.02*Math.abs(3-i),7),i%2?BARK:BARK2],...(i%2?[[loev(14,.3,.16,.1,b[0],b[1]+.18,b[2]),LOEV[i%3],[225,0,0,0]]]:[])]}));

  /* Tågemosen */
  geo.siv=kit([[merge([...Array(17)].map(()=>{const u=r(0,TAU),d=r(.05,.5),h=r(.8,1.7);return new T.PlaneGeometry(.045,h,1,2).translate(0,h/2,0).rotateX(r(-.2,.2)).rotateZ(r(-.2,.2)).rotateY(r(0,TAU)).translate(Math.cos(u)*d,0,Math.sin(u)*d)}).flatMap(g=>{const b=g.clone(),i=b.index.array;for(let k=0;k<i.length;k+=3){const t=i[k];i[k]=i[k+1];i[k+1]=t}return[g,b]})),[.1,.12,.035],[230,0,0,0]],...[0,1,2,3].map(()=>{const x=r(-.35,.35),z=r(-.35,.35),h=r(1.1,1.6);return[merge([new T.CylinderGeometry(.012,.016,h,4).translate(x,h/2,z),new T.CylinderGeometry(.045,.045,.26,6).translate(x,h,z)]),[.12,.06,.025],[235,0,0,0]]})]);
  geo.aakande=kit([...[0,1,2,3,4].map(i=>{const R_=r(.16,.32);return[new T.CircleGeometry(R_,9,.3,TAU-.6).rotateX(-Math.PI/2).rotateY(r(0,TAU)).translate(r(-.6,.6),.02+i*.006,r(-.6,.6)),i%2?[.05,.13,.03]:[.075,.17,.04],[170,0,0,0]]}),[new T.ConeGeometry(.09,.12,7,1,true).rotateX(Math.PI).translate(.1,.1,.05),[.5,.35,.42],[180,0,60,0]]]);
  // pil med grene, der hænger ned i vandet
  geo.pil=kit([[gren([0,-.2,0],[.25,1.6,.1],.36,.24,8),BARK2],[gren([.25,1.6,.1],[.05,3,-.1],.24,.12,7),BARK2],...[0,1,2,3].map(i=>{const u=i/4*TAU;return[gren([0,.35,0],[Math.cos(u)*.95,-.2,Math.sin(u)*.95],.15,.05,5),BARK2]}),...[0,1,2,3,4].map(i=>{const u=i/5*TAU;return[gren([.1,2.7,0],[Math.cos(u)*1.1,3.2,Math.sin(u)*1.1],.09,.04,5),BARK2]}),
    ...[[.035,.07,.022],[.055,.1,.03],[.08,.13,.04]].map((c,j)=>[loev([44,34,22][j],1.35,.42,.2,.05,3.2+j*.1,0),c,[230,0,0,0]]),
    ...[[.045,.08,.025],[.07,.11,.035]].map((c,j)=>[merge([...Array(26)].map(()=>{const u=r(0,TAU),d=r(.75,1.5),h=r(.9,2.1),g=new T.PlaneGeometry(.07,h,1,3).rotateY(-u+Math.PI/2+r(-.5,.5)).translate(Math.cos(u)*d,3.15-h/2,Math.sin(u)*d);return g}).flatMap(g=>{const b=g.clone(),i=b.index.array;for(let k=0;k<i.length;k+=3){const t=i[k];i[k]=i[k+1];i[k+1]=t}return[g,b]})),c,[230,0,0,0]])]);
  // en gangbro af rå brædder, ét felt lang, og en pæl med en grøn lygte
  geo.gangbro=kit([...[0,1,2,3].map(i=>[box(1.5+r(-.12,.12),.07,.21,r(-.04,.04),.05+r(-.012,.012),-.375+i*.25).rotateY(r(-.04,.04)),i%2?[.115,.082,.05]:[.09,.064,.04],[225,0,0,0]]),[box(.1,.09,1.02,-.55,-.03,0),BARK2],[box(.1,.09,1.02,.55,-.03,0),BARK2]]);
  geo.lygtepael=kit([[gren([0,-.3,0],[.07,1.95,0],.07,.05,6),BARK],[box(.5,.05,.06,.27,1.86,0),BARK2],[new T.CylinderGeometry(.09,.11,.05,6).translate(.46,1.7,0),[.05,.045,.04],[120,200,0,0]],[new T.CylinderGeometry(.075,.075,.17,6).translate(.46,1.59,0),[.5,.95,.25],[90,0,255,0]],[new T.CylinderGeometry(.1,.09,.04,6).translate(.46,1.49,0),[.05,.045,.04],[120,200,0,0]]]);
}};
