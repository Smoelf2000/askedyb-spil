/* DREADKNELL: skuepladsen, det man ser på startskærmen, i Mine helte og på Ny helt. Den tegnes i stedet for lejren, så længe G.mode er 'title' (forside.js vælger helt og side).
   Hver klasse har sit eget sted (STED): et malet billede (st_*.webp, lavet med Meshy), og lys, dis og luft i de samme farver. Heltens rigtige 3D-figur står foran i fuld kvalitet med sit eget udstyr.
   Billedet er ikke fladt: jorden flytter sig mere end himlen, når kameraet glider, og det, der lyser, bølger svagt.
   Stedet skifter blødt, når man vælger en anden helt. Alt slippes igen, når spillet begynder (slut). Prøves med node tools/forside.js og ses med node tools/skue.js */
window.SKUE=(()=>{
  'use strict';
  const T=THREE,V3=(x,y,z)=>new T.Vector3(x,y,z),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),blid=(d,h)=>1-Math.exp(-d*h);
  /* lys: nøglelys skråt forfra, bag (kant fra begge sider i stedets farve), side og fyld: [farve, styrke]. env: spejlinger af stedet i metal. luft: hvad der flyver, 0 støv, 1 gløder, 2 sne.
     boelge: hvor meget det lysende i billedet bevæger sig. lyd: det, man hører der (LOEB i musik.js). mid: hvor i billedet helten hører til (0 til 1). hor: hvor jorden begynder i billedet. dis: tågens farve og styrke */
  const STED={
    weaver:{b:'vae',lyd:{vind:.8,natlyd:.6},mid:0.68,key:['#e6dcff',6],bag:['#9a6cff',11],side:['#6a5cff',4],fyld:['#8f95c8',1.3],env:1,luft:0,st:[.7,.58,1],boelge:.0016,hor:.42,dis:[[.2,.15,.42],.5]},
    knight:{b:'rid',lyd:{vind:.6,ild:.3},mid:0.62,key:['#ffd0a0',5.6],bag:['#ff7424',13],side:['#ff9a50',5],fyld:['#a08c8c',1.3],env:1.15,luft:1,st:[1,.42,.1],boelge:.0014,hor:.42,dis:[[.42,.2,.09],.45]},
    witch:{b:'hek',lyd:{ild:1,vind:.3},mid:0.7,key:['#ffc896',5.6],bag:['#ff5418',13],side:['#ff8432',6],fyld:['#a07f7a',1.5],env:1.1,luft:1,st:[1,.36,.07],boelge:.0034,hor:.42,dis:[[.4,.13,.05],.5]},
    binder:{b:'sja',lyd:{drone:.8,vand:.2},mid:0.72,key:['#e2fff2',5],bag:['#28e2b0',11],side:['#ffb468',3.4],fyld:['#86aca6',1.4],env:1.1,luft:0,st:[.25,1,.75],boelge:.0022,hor:.42,dis:[[.06,.34,.28],.55]},
    falk:{b:'jae',lyd:{storm:.45,vind:.7},mid:0.75,key:['#f1f5ff',4.1],bag:['#48f0c0',9],side:['#6aa6ff',5],fyld:['#94aec8',1.4],env:1,luft:2,st:[.86,.95,1],boelge:.003,hor:.42,dis:[[.3,.5,.62],.45]}};
  /* kameraet: hv er meter i højden, h hvor højt der kigges, og x hvor på skærmen helten står (0 til 1) */
  const KAM={front:{hv:2.12,h:1.12,x:.7},ny:{hv:2.66,h:.9,x:.68},helte:{hv:2.75,h:.78,x:.66}},FOV=26,DREJ=-.34;
  /* det, helten gør, når han træder frem, og når man trykker på ham */
  const HILSEN={weaver:['h_a2',.8],knight:['k_a1',.95],witch:['h_raise',1.3],binder:['w_a1',1.05],falk:['h_raise',1.3]};
  let S=null,cam,U,bag,grund,taage=[],luft,L={},E={},P={},K=null,nu=null,ud=null,valgt=null,t=0,drej=0,dfart=0,mix=1,A=null,B=null,frem=0,pm=null;
  const I=()=>GFX.inner,lin=(h,k=1)=>new T.Color(h).multiplyScalar(k);

  /* ---------- Stedet ---------- */
  /* henter et steds billede. Det prøves igen, hvis nettet svigter */
  function hent(c){const Z=STED[c];return P[c]||(P[c]=new Promise((ok,no)=>{const i=new Image();i.onload=()=>(i.decode?i.decode().catch(()=>{}):Promise.resolve()).then(()=>ok(i));i.onerror=()=>no(Error(Z.b));i.src=`st_${Z.b}.webp`}).catch(e=>{delete P[c];throw e}))}
  /* lægger det på grafikkortet, med et lille billede af samme sted til spejlinger i rustning og klinger */
  function sted(c){if(E[c]&&E[c].tex)return E[c];if(E[c])return null;E[c]={};hent(c).then(i=>{if(!S||!E[c])return;const x=E[c].tex=new T.Texture(i);x.generateMipmaps=false;x.minFilter=x.magFilter=T.LinearFilter;x.needsUpdate=true;I().R.initTexture(x);
      const q=document.createElement('canvas');q.width=256;q.height=128;q.getContext('2d').drawImage(i,0,0,256,128);const e=new T.CanvasTexture(q);e.colorSpace=T.SRGBColorSpace;e.mapping=T.EquirectangularReflectionMapping;pm=pm||new T.PMREMGenerator(I().R);E[c].env=pm.fromEquirectangular(e);e.dispose()},()=>setTimeout(()=>{delete E[c]},4000));return null}

  const BAGF=`uniform sampler2D tA,tB,uFx;uniform float uMix,uT,uLys;uniform vec2 uPan,uHor,uBoe;uniform vec4 uUd;varying vec2 vU;
    vec3 maleri(sampler2D m,float hor,float boe,vec2 u){float d=smoothstep(hor,-.1,u.y);d=max(d*d,.55*smoothstep(.2,.0,u.x)+.55*smoothstep(.86,1.,u.x));vec2 q=u+uPan*(.22+.78*d);
      vec3 c=texture2D(m,q).rgb;float l=smoothstep(.25,.8,max(c.r,max(c.g,c.b)));vec2 n=vec2(texture2D(uFx,q*vec2(1.6,.8)+vec2(uT*.006,-uT*.021)).b,texture2D(uFx,q*vec2(1.1,.7)+vec2(-uT*.009,-uT*.013)+.4).b)-.5;
      c=mix(c,texture2D(m,q+n*boe*6.*vec2(1.,1.6)).rgb,l);return c*(1.+l*(n.x*.34+.05*sin(uT*.7)));}
    void main(){vec2 u=(vU-.5)*uUd.xy+uUd.zw;vec3 c=vec3(0.);if(uMix<1.)c+=maleri(tA,uHor.x,uBoe.x,u)*(1.-uMix);if(uMix>0.)c+=maleri(tB,uHor.y,uBoe.y,u)*uMix;float g=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233))+mod(uT,7.))*43758.5453)-.5;gl_FragColor=vec4((c+g*.022)*uLys,1.);}`;
  const DISF=`uniform sampler2D uFx;uniform float uT,uA,uS;uniform vec3 uC;varying vec2 vU;void main(){vec2 p=vec2(vU.x*uS,vU.y*.22);float a=texture2D(uFx,p+vec2(uT*.007,uT*.002)).b,b=texture2D(uFx,p*vec2(1.7,2.1)+vec2(-uT*.011,uT*.004)+a*.3).b;
    float k=smoothstep(.0,.35,vU.y)*smoothstep(1.,.3,vU.y)*smoothstep(0.,.12,vU.x)*smoothstep(1.,.88,vU.x);gl_FragColor=vec4(uC,smoothstep(.3,.95,a*.6+b*.55)*k*uA);}`;
  const sort=()=>{const x=new T.DataTexture(new Uint8Array([0,0,0,255]),1,1);x.needsUpdate=true;return x};
  function luften(n){const g=new T.BufferGeometry(),a=new Float32Array(n*4);for(let i=0;i<a.length;i++)a[i]=Math.random();g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('aR',new T.BufferAttribute(a,4));
    const m=new T.Points(g,new T.ShaderMaterial({uniforms:{uT:U.uT,uC:U.uSt,uLuft:{value:V3(0,0,0)},uPx:{value:400},uV:{value:1}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
      vertexShader:`attribute vec4 aR;uniform float uT,uPx,uV;uniform vec3 uLuft;varying float vA,vN;void main(){vec3 B=vec3(9.,3.6,4.6);float s=aR.w;vec3 v=vec3(.03,.035,0.)+uLuft.y*vec3(.12,.34,.05)+uLuft.z*vec3(-.38,-.42,.12);
        vec3 p=aR.xyz*B+v*uT*(.5+s);p.x+=sin(uT*(.5+s)+aR.y*40.)*(.09+uLuft.y*.08);p.z+=cos(uT*.6+aR.x*40.)*.08;p=mod(p,B)-vec3(4.5,.5,3.2);vec4 e=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*e;float n=-e.z;vN=smoothstep(3.9,3.,n);
        float y=(p.y+.5)/3.6;vA=smoothstep(0.,.12,y)*smoothstep(1.,.7,y)*(.35+.65*fract(s*7.3))*mix(1.,.5+.5*sin(uT*(2.+s*5.)+s*50.),.6*(1.-uLuft.z))*mix(1.,.3,vN)*uV;gl_PointSize=uPx*(.012+.022*fract(s*13.7))*(1.+vN*3.)/n*(1.+uLuft.z*.35);}`,
      fragmentShader:`uniform vec3 uC;varying float vA,vN;void main(){float d=length(gl_PointCoord-.5)*2.,a=pow(max(1.-d,0.),mix(2.6,1.2,vN))+smoothstep(.35,.1,d)*.7*(1.-vN);gl_FragColor=vec4(mix(uC,vec3(1.),smoothstep(.3,.0,d)*.55*(1.-vN))*a*vA,1.);}`}));m.frustumCulled=false;m.renderOrder=6;return m}
  function byg(){
    S=new T.Scene();cam=new T.PerspectiveCamera(FOV,2,.2,30);U={uT:{value:0},uSt:{value:V3(1,1,1)}};
    const sk=(f,u,o={})=>new T.ShaderMaterial({uniforms:u,vertexShader:o.v||'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:f,depthWrite:false,toneMapped:false,...o.m});
    bag=new T.Mesh(new T.PlaneGeometry(2,2),sk(BAGF,{tA:{value:sort()},tB:{value:sort()},uFx:I().U.uFx,uMix:{value:1},uT:U.uT,uLys:{value:1},uPan:{value:new T.Vector2()},uHor:{value:new T.Vector2(.42,.42)},uBoe:{value:new T.Vector2()},uUd:{value:new T.Vector4(1,1,.5,.5)}},{v:'varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,1.,1.);}',m:{depthTest:false}}));bag.frustumCulled=false;bag.renderOrder=-9;S.add(bag);
    // skyggen under fødderne
    grund=new T.Mesh(new T.PlaneGeometry(2.6,1.7).rotateX(-Math.PI/2),sk('uniform float uA;varying vec2 vU;void main(){float d=length((vU-.5)*2.);gl_FragColor=vec4(0.,0.,0.,(pow(max(1.-d,0.),1.4)*.75+smoothstep(.5,.0,d)*.3)*uA);}',{uA:{value:0}},{m:{transparent:true}}));grund.position.y=.004;S.add(grund);
    for(const[z,y,h,a,s]of[[-1.5,.5,1.5,.8,.5],[.62,.16,.78,.75,.7],[1.5,.0,.9,.8,.5]]){const m=new T.Mesh(new T.PlaneGeometry(11,h),sk(DISF,{uFx:I().U.uFx,uT:U.uT,uC:{value:V3(0,0,0)},uA:{value:0},uS:{value:s}},{m:{transparent:true}}));m.position.set(0,y,z);m.renderOrder=z>0?5:-5;m.userData.a=a;taage.push(m);S.add(m)}
    luft=luften(130);S.add(luft);
    const ret=(x,y,z)=>{const l=new T.DirectionalLight(0xffffff,0);l.position.set(x,y,z);l.target.position.set(0,1.1,0);S.add(l,l.target);return l};
    L={key:ret(-2.6,3.1,2.8),bag:ret(1.9,2.6,-2.6),bag2:ret(-1.7,2.9,-2.7),side:ret(-3.2,.9,-.5),fyld:new T.HemisphereLight(0xffffff,0x1a1412,0)};S.add(L.fyld);
    const s=L.key.shadow,k=s.camera;L.key.castShadow=true;s.mapSize.set(2048,2048);k.left=k.bottom=-1.75;k.right=k.top=1.75;k.near=.5;k.far=9;s.bias=-.0006;s.normalBias=.014;s.radius=2.5}

  /* ---------- Helten ---------- */
  /* figurens overflader i almindeligt lys i stedet for spillets. uV er, hvor meget af ham der er kommet frem: kanten gløder i stedets farve */
  const frem_=(m,F)=>{const f=m.onBeforeCompile;m.onBeforeCompile=s=>{f.call(m,s);s.uniforms.uV=F.uV;s.uniforms.uKa=U.uSt;s.uniforms.uFx=I().U.uFx;s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float uV;uniform vec3 uKa;uniform sampler2D uFx;').replace('#include <opaque_fragment>','if(uV<1.){float n=texture2D(uFx,gl_FragCoord.xy*.0016).b*.5+texture2D(uFx,gl_FragCoord.yx*.0071).b*.5,k=uV*1.15-n;if(k<0.)discard;outgoingLight+=uKa*uKa*smoothstep(.055,0.,k)*2.4*smoothstep(1.,.85,uV);}\n#include <opaque_fragment>')};
    const n=m.customProgramCacheKey;m.customProgramCacheKey=()=>'skue'+(m.userData.k||'')+(f===T.Material.prototype.onBeforeCompile?'':'x');return m};
  function vaabenFlade(n,F){const[,k,q]=n.split(':'),W=VAABEN.FIG[k],t=VAABEN.TRIN[+q];const m=new T.MeshStandardMaterial({map:W.tex[0],normalMap:W.tex[1],roughnessMap:W.tex[2],metalnessMap:W.tex[2],color:new T.Color(...t.f).multiplyScalar(W.lys),metalness:1});m.userData.k='v';if(k==='stav'){m.emissiveMap=W.tex[0];m.emissive=new T.Color(.55,.3,1.1)}return frem_(m,F)}
  function grejFlade(F){const m=new T.MeshStandardMaterial({vertexColors:true});m.userData.k='g';m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 aMat;varying vec4 vE;').replace('#include <begin_vertex>','#include <begin_vertex>\nvE=aMat;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec4 vE;').replace('#include <roughnessmap_fragment>','float roughnessFactor=vE.x;').replace('#include <metalnessmap_fragment>','float metalnessFactor=vE.y*.9;').replace('#include <opaque_fragment>','outgoingLight+=diffuseColor.rgb*vE.z*2.5;\n#include <opaque_fragment>')};return frem_(m,F)}
  /* bygger heltens figur med det, han har på. null, til hans filer er her */
  function figur(h){const p=figurAf(h,0,0,0),X=HELT3D.til(h.cls);if(!X)return null;const e=H;H=h;try{const f=LOOK.lav(p);if(!f)return null;I().scene.remove(f.g);for(const s in f.spor)I().scene.remove(f.spor[s].m);
      const F={h,p,f,uV:{value:0},X,v:{},t:0,hils:0};F.krop=frem_(X.skue(),F);F.krop.userData.k='k';f.mesh.material=F.krop;F.g=new T.Group();F.g.add(f.g);f.K.idle='h_calm';f.t=2;for(let i=0;i<40;i++)f.styr(p,i/30,1/30);S.add(f.g);klaed(F);return F}finally{H=e}}
  /* det, han fik på undervejs (våben hentes for sig selv), skal have de samme overflader */
  function klaed(F){const f=F.f;if(f.gm&&f.gm!==F.gm){F.gm=f.gm;f.gm.material=F.grej=F.grej||grejFlade(F)}for(const s in f.w){const w=f.w[s];if(w.m!==F.v[s]){F.v[s]=w.m;w.m.material=vaabenFlade(w.n,F);w.m.castShadow=w.m.receiveShadow=true;w.m.frustumCulled=false}}}
  function vaek(F){S.remove(F.f.g);if(F.fugl)S.remove(F.fugl.g);F.krop.dispose();if(F.grej)F.grej.dispose();if(F.f.gm)F.f.gm.geometry.dispose();if(F.f.gmat)F.f.gmat.dispose();F.f.mesh.skeleton.dispose();F.f.slut()}
  /* Falkejægerens falk svæver ved hendes skulder */
  function falken(F,dt){const X=HELT3D.fugl();if(!X)return;let q=F.fugl;if(!q){const m=frem_(new T.MeshLambertMaterial({map:X.mat.map,normalMap:X.mat.normalMap,color:lin('#ffe9dc',2.2)}),F);m.userData.k='f';const g=new T.Group(),a=new T.Mesh(X.vinge,m),b=new T.Mesh(X.vinge,m);b.scale.x=-1;g.add(new T.Mesh(X.krop,m),a,b);g.traverse(o=>{o.castShadow=true;o.frustumCulled=false});q=F.fugl={g,a,b};g.scale.setScalar(.9);S.add(g)}
    const s=t*.55,v=Math.sin(t*5.2)*(.28+.2*Math.sin(t*.8));q.g.position.set(.94+Math.sin(s)*.1,1.36+Math.sin(t*1.1)*.05-v*.05,-.35+Math.cos(s)*.12);q.g.rotation.set(.2,-.62+Math.sin(s)*.14,Math.sin(t*.9)*.1);q.a.rotation.z=.34+v;q.b.rotation.z=-.34-v}
  function hils(F){const k=HILSEN[F.h.cls];if(k&&!calm)F.f.play(k[0],k[1],{fuld:1,ind:.16})}

  /* ---------- Hvert billede ---------- */
  /* hvem der står der. Er det en anden helt, træder den gamle ud, og den nye ind */
  function vis(h){valgt=h}
  function skift(dt){
    const h=valgt;if(!h)return;const c=h.cls,Z=STED[c],E_=sted(c);
    if(E_&&E_.env&&B!==c&&mix>=1){const u=bag.material.uniforms;u.tA.value=u.tB.value;u.uHor.value.x=u.uHor.value.y;u.uBoe.value.x=u.uBoe.value.y;u.tB.value=E_.tex;u.uHor.value.y=Z.hor;u.uBoe.value.y=calm?0:Z.boelge;A=B;B=c;mix=A?0:1;frem=A?1:0;S.environment=E_.env.texture}
    if(mix<1)mix=calm?1:Math.min(1,mix+dt*1.7);frem=Math.min(1,frem+dt*2.2);
    if(nu&&nu.h!==h){if(ud)vaek(ud);ud=nu;nu=null;drej=0}
    if(ud){ud.uV.value-=dt*(calm?9:4.5);if(ud.uV.value<=0){vaek(ud);ud=null}}
    if(!nu&&!ud&&HELT3D.klar(c)&&B===c){nu=figur(h);if(nu)nu.uV.value=calm?1:0}
    if(nu){nu.uV.value=Math.min(1,nu.uV.value+dt*1.6);if(!nu.hils&&nu.uV.value>.35){nu.hils=1;if(!foerste)hils(nu);foerste=0}}}
  let foerste=1;
  function styrFigur(F,dt){const e=H;H=F.h;try{F.f.g.rotation.y=DREJ+drej;F.f.g.position.set(0,0,0);F.f.styr(F.p,t,dt);klaed(F);F.X.skueTon(F.krop,F.h);if(F.h.cls==='falk')falken(F,dt)}finally{H=e}}
  function tegn(dt,side,dry){
    const R=I().R,W=I().W,Ht=I().H,q=GFX.q;if(!S)byg();dt=Math.min(dt,.05);t+=dt;U.uT.value=t;skift(dt);
    const Z=STED[B||valgt&&valgt.cls||'weaver'],k=blid(dt,foerste&&!nu?99:3.2),M=KAM[side]||KAM.front,as=W/Ht;
    if(!K)K={...M,mid:Z.mid};K.mid+=(Z.mid-K.mid)*k;for(const n in M)K[n]+=(M[n]-K[n])*blid(dt,4.5);
    // lys, dis og luft glider over i det nye steds farver
    const til=(l,d)=>{l.color.lerp(lin(d[0]),k);l.intensity+=(d[1]-l.intensity)*k};til(L.key,Z.key);til(L.bag,Z.bag);til(L.bag2,[Z.bag[0],Z.bag[1]*.6]);til(L.side,Z.side);til(L.fyld,[Z.fyld[0],Z.fyld[1]*1.6]);S.environmentIntensity=Z.env;U.uSt.value.lerp(V3(...Z.st),k);
    const l=luft.material.uniforms;l.uLuft.value.lerp(V3(+(Z.luft===0),+(Z.luft===1),+(Z.luft===2)),k);l.uPx.value=Ht*I().dpr/(2*Math.tan(FOV*Math.PI/360));l.uV.value=calm?0:frem;luft.geometry.setDrawRange(0,q>1?130:q?80:40);
    for(const m of taage){m.material.uniforms.uC.value.lerp(V3(...Z.dis[0]),k);m.material.uniforms.uA.value=m.userData.a*Z.dis[1]*frem}
    // når man slipper helten, drejer han langsomt tilbage
    if(!holdt){drej+=dfart*dt;dfart*=Math.exp(-dt*3);if(Math.abs(dfart)<.2)drej*=Math.exp(-dt*1.4)}
    if(nu)styrFigur(nu,dt);if(ud)styrFigur(ud,dt);grund.material.uniforms.uA.value=nu?nu.uV.value:ud?ud.uV.value:0;
    const ro=calm?0:1,sx=Math.sin(t*.23)*.11*ro,sy=Math.sin(t*.17+1)*.04*ro,d=K.hv/2/Math.tan(FOV*Math.PI/360),vx=(K.x-.5)*K.hv*as;
    cam.aspect=as;cam.position.set(-vx+sx,K.h+.1+sy,d);cam.lookAt(-vx,K.h,0);cam.updateProjectionMatrix();cam.updateMatrixWorld();
    const u=bag.material.uniforms,im=u.tB.value.image,ia=im.width>1?im.width/im.height:16/9,z=.87*(.95+.05*K.hv/2.4),ux=Math.min(1,as/ia),uy=Math.min(1,ia/as),luftx=.5-ux*z/2-.012;u.uUd.value.set(ux*z,uy*z,.5+clamp(K.mid-.5-(K.x-.5)*ux*z,-luftx,luftx),.5-(1-uy*z)*.25);u.uPan.value.set(sx*.16,sy*.2);u.uMix.value=mix*mix*(3-2*mix);u.uLys.value=frem;
    if(dry)return;LET.afstand(q>1?999:60,q);L.key.castShadow=q>0;const sm=q>1?2048:1024;if(L.key.shadow.mapSize.x!==sm){L.key.shadow.mapSize.set(sm,sm);if(L.key.shadow.map){L.key.shadow.map.dispose();L.key.shadow.map=null}}
    R.setRenderTarget(null);R.render(S,cam)}
  /* træk i helten for at dreje ham. Et tryk får ham til at vise sit våben */
  let holdt=0;
  const greb={ned(){holdt=1;dfart=0},flyt(dx,dt){const v=dx*.011;drej+=v;if(dt>0)dfart=clamp(v/dt*1000,-9,9)},op(){holdt=0},tryk(){if(nu&&nu.uV.value>=1&&!nu.f.act){hils(nu);return 1}}};
  /* spillet begynder: alt slippes, så telefonen har pladsen til verden */
  function slut(){if(!S)return;if(nu)vaek(nu);if(ud)vaek(ud);nu=ud=null;for(const c in E)if(E[c].tex){E[c].tex.dispose();if(E[c].env)E[c].env.dispose()}E={};for(const c in P)delete P[c];if(pm)pm.dispose();pm=null;S.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material&&o.material.dispose)o.material.dispose()});L.key.shadow.map&&L.key.shadow.map.dispose();S=null;taage=[];A=B=valgt=K=null;mix=1;frem=0;foerste=1;holdt=drej=dfart=0}
  return{STED,KAM,hent,vis,tegn,slut,greb,igen(h){if(nu&&nu.h===h){vaek(nu);nu=null}},get klar(){return!!(nu&&nu.uV.value>=1&&mix>=1&&nu.h===valgt)},get sted(){return B},get aktiv(){return!!S}}
})();
