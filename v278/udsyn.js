/* DREADKNELL: udsynet i filmscenerne. Spillet ses oppefra og har derfor ingen himmel. Når en scene kigger ud over landet, tegnes her en himmel med en lav sol, dis, der lægger sig over det fjerne,
   støv, der driver mellem klitterne, og støvskyer under store fødder. Alt regnes ud på grafikkortet, undtagen det malede kloster (film_kloster.webp).
   film.js siger, hvilken stemning der er (UDSYN.stem) og hvor meget den fylder (0 til 1), så billedet glider fra spillets eget lys og tilbage igen. Uden for scenerne er det hele slukket og koster intet.
   En stemning: hor, mid, zen: himlen fra kanten og op. sol: retningen mod solen {az, el} i grader, regnet som filmkameraets (az 0 er lige bag det, kameraet ser på), solC dens farve. dis: farve og tæthed, fra: hvor langt væk den begynder,
   amb og maane: hvor meget af spillets eget lys der er tilbage. sky: hvor tunge skyerne er. stoev: støvbankens farve. */
window.UDSYN=(()=>{
'use strict';
const T=THREE,GR=Math.PI/180,U=GFX.inner.U,V=(...a)=>new T.Vector3(...a);
const STEM={
  storm:{hor:[.56,.215,.07],mid:[.2,.078,.042],zen:[.036,.02,.026],sol:{az:5,el:8},solC:[.8,.33,.1],dis:[.3,.12,.045],taet:.0105,fra:15,amb:.42,maane:.45,sky:1,stoev:[.27,.125,.055]},
  aften:{hor:[.5,.19,.09],mid:[.17,.08,.085],zen:[.024,.022,.048],sol:{az:-31,el:5},solC:[.75,.29,.1],dis:[.24,.11,.07],taet:.014,fra:16,amb:.55,maane:.5,sky:.8,stoev:[.22,.11,.07]},
  nat:{hor:[.026,.058,.082],mid:[.012,.022,.042],zen:[.004,.006,.015],sol:{az:14,el:15},solC:[.06,.1,.15],dis:[.03,.065,.085],taet:.012,fra:20,amb:.8,maane:.9,sky:1,stoev:[.05,.09,.11]}};
let k=0,S=null,himmel=null,stoev=null,maleri=null,puf=[],banker=[],tex=null,texV=0;
const solV=V(),fri=V(-.72,.5,.48);
const TAAL='gl_FragColor=min(max(gl_FragColor,vec4(0.)),vec4(40.));if(!(dot(gl_FragColor,vec4(1.))<1e3))gl_FragColor=vec4(0.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n';
function lav(){
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));
  himmel=new T.Mesh(g,new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{uFx:U.uFx,uT:U.uT,uDis:U.uDis,uK:{value:0},uH:{value:V()},uM:{value:V()},uZ:{value:V()},uSol:U.uSol,uC:{value:V()},uB:{value:new T.Color()},uSky:{value:1},uSkive:{value:9},uI:{value:new T.Matrix4()},uP:{value:V()}},
    vertexShader:'varying vec2 vU;void main(){vU=position.xy;gl_Position=vec4(position.xy,1.,1.);}',
    fragmentShader:`varying vec2 vU;uniform sampler2D uFx;uniform float uT,uK,uSky,uSkive;uniform vec3 uH,uM,uZ,uSol,uC,uB,uP;uniform vec4 uDis;uniform mat4 uI;
      float n(vec2 p){return texture2D(uFx,p,-1.).b;}
      void main(){vec4 w=uI*vec4(vU,.5,1.);vec3 d=normalize(w.xyz/w.w-uP);float y=max(d.y,0.),sd=max(dot(d,uSol),0.);
        vec3 c=mix(uH,uM,smoothstep(0.,.27,y));c=mix(c,uZ,smoothstep(.16,.72,y));c=mix(uDis.rgb,c,smoothstep(-.03,.055,d.y));   // helt nede er himlen den samme dis, som landet forsvinder i
        // skyerne trækkes ud af vinden og ligger tættere, jo højere man ser
        float a=atan(d.x*uSol.z-d.z*uSol.x,dot(d.xz,uSol.xz));vec2 q=vec2(a*1.1,d.y*2.3);float s1=n(q*vec2(.42,1.)+vec2(uT*.0055,.1)),s2=n(q*vec2(1.1,2.6)+vec2(uT*.012,s1*.22)),s3=n(q*vec2(3.1,6.2)+vec2(uT*.02,.4+s2*.1));
        float s=smoothstep(.3,.78,s1*.55+s2*.33+s3*.2),tyk=s*smoothstep(.015,.3,y)*uSky;
        float ry=n(vec2(atan(d.y-uSol.y,dot(d,normalize(vec3(uSol.z,0.,-uSol.x))))*.32,uT*.004));
        vec3 lys=uC*(pow(sd,1400.)*uSkive*(1.-tyk*.75)+pow(sd,120.)*.75+pow(sd,16.)*.34+pow(sd,5.)*.12);
        c=mix(c,uZ*.75+uM*.16,tyk*.62);c+=lys*(1.-tyk*.45);c+=uC*tyk*(1.-s3)*pow(sd,7.)*.42;   // kanten af skyerne tænder ved solen
        c*=1.+(ry-.5)*.7*pow(sd,6.)*smoothstep(1.,.985,sd);
        gl_FragColor=vec4(mix(uB,c,uK),1.);${TAAL}}`}));
  himmel.frustumCulled=false;himmel.renderOrder=-50;himmel.onBeforeRender=(r,s,c)=>{const u=himmel.material.uniforms;u.uI.value.multiplyMatrices(c.matrixWorld,c.projectionMatrixInverse);u.uP.value.setFromMatrixPosition(c.matrixWorld)};
  // støv: kort, der vender mod kameraet. Solen skinner igennem dem, og deres kant og fod er bløde
  const M=64,q=new T.InstancedBufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));q.setIndex([0,1,2,0,2,3]);
  for(const[n,z]of[['iP',4],['iS',4]]){const b=new T.InstancedBufferAttribute(new Float32Array(M*z),z);b.setUsage(T.DynamicDrawUsage);q.setAttribute(n,b)}
  stoev=new T.Mesh(q,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uFx:U.uFx,uT:U.uT,uSol:U.uSol,uC:himmel.material.uniforms.uC,uF:{value:V()},uK:himmel.material.uniforms.uK},
    vertexShader:'attribute vec4 iP,iS;varying vec2 vU;varying vec4 vS;varying float vD;uniform vec3 uSol;void main(){vU=position.xy;vS=iS;vec4 a=viewMatrix*vec4(iP.xyz,1.);vD=pow(max(dot(normalize(iP.xyz-cameraPosition),uSol),0.),6.);a.xy+=position.xy*vec2(iP.w,iS.x);gl_Position=projectionMatrix*a;}',
    fragmentShader:`varying vec2 vU;varying vec4 vS;varying float vD;uniform sampler2D uFx;uniform vec3 uC,uF;uniform float uT,uK;
      void main(){vec2 p=vU*vec2(vS.w,1.)*.16+vS.z;float a=texture2D(uFx,p*.8+vec2(uT*.011,-uT*.006)).b,b=texture2D(uFx,p*2.1+vec2(uT*.018,a*.2)).b,c=texture2D(uFx,p*5.+vec2(uT*.03,b*.1)).b;
        float r=length(vU*vec2(1.,vU.y<0.?1.15:1.)),n=a*.5+b*.36+c*.2,q=smoothstep(1.,.15,r+(n-.5)*.75)*smoothstep(-1.,-.25,vU.y);
        vec3 f=uF*(.6+.75*n+.25*vU.y)+uC*vD*(.18+.5*q*(1.-q)*2.);gl_FragColor=vec4(f,q*vS.y*uK);${TAAL}}`}));
  stoev.frustumCulled=false;stoev.renderOrder=5;stoev.userData.M=M;
  const s=GFX.inner.scene;s.add(himmel,stoev);himmel.visible=stoev.visible=false}
/* skyen under en fod: den vælter ud til siderne og falder til ro */
function brag(x,y,z,s=1){for(let i=0;i<7;i++){const a=i/7*Math.PI*2+Math.random(),v=(1.2+Math.random()*2)*s;puf.push({x:x+Math.cos(a)*s*.6,y:y+.5*s,z:z+Math.sin(a)*s*.6,vx:Math.cos(a)*v,vy:(.5+Math.random()*1.1)*s,vz:Math.sin(a)*v,b:(1.5+Math.random())*s,l:0,m:2.6+Math.random()*1.6,a:.62,r:Math.random()*9})}if(puf.length>44)puf.splice(0,puf.length-44)}
/* banker af støv, der driver hen over landet: [hvor langt fremme, hvor langt til højre, højde, halv bredde, halv højde, styrke, fart], set fra p */
function banke(p,L){banker=L.map(([f,b,y,w,h,a,v],i)=>({q:[p.x-(f+b)*.7071,y,p.y-(f-b)*.7071,w,h,a,v],r:i*1.73+.4}))}
function udsynStyrke(navn,styrke){if(!navn||styrke<=.001){if(k){k=0;if(himmel)himmel.visible=stoev.visible=false;if(maleri)maleri.visible=false;puf=[];U.uDis.value.w=0;U.uSolC.value.setRGB(0,0,0);U.uSoS.value.copy(fri)}return}
  if(!himmel)lav();S=STEM[navn]||navn;k=Math.min(1,styrke);const a=(225+S.sol.az)*GR,e=S.sol.el*GR,u=himmel.material.uniforms;   // kameraet ser mod 225 grader, når az er 0
  solV.set(Math.cos(a)*Math.cos(e),Math.sin(e),Math.sin(a)*Math.cos(e));U.uSol.value.copy(solV);U.uSolC.value.setRGB(...S.solC).multiplyScalar(k);U.uDis.value.set(...S.dis,S.taet*k);U.uDisS.value=S.fra;U.uSoS.value.copy(fri).lerp(V(solV.x,.42,solV.z),k).normalize();
  u.uK.value=k;u.uH.value.set(...S.hor);u.uM.value.set(...S.mid);u.uZ.value.set(...S.zen);u.uC.value.set(...S.solC);u.uSky.value=S.sky;u.uSkive.value=S.skive??9;const b=GFX.inner.scene.background;if(b&&b.isColor)u.uB.value.copy(b);stoev.material.uniforms.uF.value.set(...S.stoev);himmel.visible=stoev.visible=true}
function tik(dt){if(!k||!stoev)return;const A=stoev.geometry.attributes,p=A.iP.array,s=A.iS.array;let n=0;const L=[],c=GFX.inner.cam.position;
  for(const b of banker){const[x,y,z,w,h,a,v]=b.q;b.t=(b.t||0)+dt;const d=v*b.t;L.push([x+d*.7,y,z-d*.7,w,h,a,b.r,w/h])}
  for(const q of puf){q.l+=dt;const u=q.l/q.m,f=Math.exp(-q.l*.9);q.x+=q.vx*f*dt;q.y+=q.vy*f*dt;q.z+=q.vz*f*dt;const r=q.b*(1+u*1.7);L.push([q.x,q.y,q.z,r*1.25,r,q.a*Math.min(1,q.l*5)*(1-u)*(1-u),q.r,1.25])}puf=puf.filter(q=>q.l<q.m);
  L.sort((a,b)=>Math.hypot(b[0]-c.x,b[2]-c.z)-Math.hypot(a[0]-c.x,a[2]-c.z));for(const q of L){if(n>=stoev.userData.M)break;p.set([q[0],q[1],q[2],q[3]],n*4);s.set([q[4],q[5],q[6],q[7]],n*4);n++}
  A.iP.needsUpdate=A.iS.needsUpdate=true;stoev.geometry.instanceCount=n}
/* spillets eget lys dæmpes, så det fjerne lys bestemmer */
const lysU=window.lysNu,RO={amb:[1,1,1],fog:[1,1,1],warm:1,maane:[.95,.83,.86,1],taage:1,vaad:0,sne:0,lyn:0,ned:-1,styrke:0};
function lys(Y){if(!k||!S)return Y;Y=Y||RO;const a=1+(S.amb-1)*k,m=1+(S.maane-1)*k;return{...Y,amb:Y.amb.map(v=>v*a),maane:[Y.maane[0],Y.maane[1],Y.maane[2],Y.maane[3]*m],taage:Y.taage*(1-k*.8)}}
/* det malede kloster: et kort langt ude, der altid vender mod kameraet. Foden er skjult af klitterne og disen. nat: set fra lejren */
let klH=null;function hent(){return klH||(klH=GFX.inner.loadT('film_kloster.webp',1).then(t=>{t.wrapS=t.wrapT=T.ClampToEdgeWrapping;tex=t;return t}).catch(()=>{setTimeout(()=>{klH=null},8000)}))}
const KL={b:44,frem:62,til:7,y:-3.2,nat:{b:44,frem:62,til:-4,y:-6}};
function kloster(p,nat){hent();if(!tex)return;const L=nat?KL.nat:KL;if(!himmel)lav();
  if(!maleri){const g=new T.PlaneGeometry(1,1).translate(0,.5,0);maleri=new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{tA:{value:tex},uFx:U.uFx,uT:U.uT,uK:himmel.material.uniforms.uK,uC:himmel.material.uniforms.uC,uD:{value:V()},uTo:{value:V()},uBl:{value:1}},
      vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:`varying vec2 vU;uniform sampler2D tA,uFx;uniform float uT,uK,uBl;uniform vec3 uC,uD,uTo;
        void main(){vec4 t=texture2D(tA,vU);if(t.a<.004)discard;vec3 c=t.rgb,g=c;float bl=smoothstep(1.35,2.4,c.b/(c.r+.012))*smoothstep(.02,.1,c.b);
          float l=dot(c,vec3(.35,.5,.15));c*=uTo*1.25;c+=uC*smoothstep(.09,.3,l)*(1.-bl)*g*2.2;   // kanterne, solen rammer
          float n=texture2D(uFx,vU*vec2(1.3,1.1)+vec2(uT*.006,uT*.002)).b,m=texture2D(uFx,vU*vec2(3.,2.6)-vec2(uT*.011,0.)).b;
          float d=.07+.85*smoothstep(.42,.04,vU.y+(n-.5)*.3+(m-.5)*.12);c=mix(c,uD,d);
          c+=vec3(.16,.62,1.25)*bl*uBl*(1.7+.5*sin(uT*2.3+vU.x*60.)*sin(uT*5.1+vU.x*23.));
          gl_FragColor=vec4(c,t.a*uK);${TAAL}}`}));maleri.renderOrder=-40;maleri.frustumCulled=false;GFX.inner.scene.add(maleri)}
  const f=p,s=STEM[nat?'nat':'aften'];maleri.position.set(f.x-(L.frem+L.til)*.7071,L.y,f.y-(L.frem-L.til)*.7071);maleri.rotation.y=Math.PI/4;maleri.scale.set(L.b,L.b*tex.image.height/tex.image.width,1);
  const u=maleri.material.uniforms;u.uD.value.set(...s.hor).multiplyScalar(.62);u.uTo.value.set(...(nat?[.45,.7,1.35]:[1.1,.92,.85]));u.uBl.value=nat?1.3:1;maleri.visible=true;maleri.updateMatrixWorld()}
return{STEM,klar(){if(!himmel)lav()},hent,kloster,saet:udsynStyrke,tik,brag,banke,lys,get k(){return k}}
})();
