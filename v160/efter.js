/* Askedyb: lys og billede i det nye look. Scenen tegnes med rigtigt lys, får glød om det stærke, varme højlys, kolde skygger og en mørk kant. */
window.EFTER=(()=>{
'use strict';
const T=THREE;
/* tallene for stemningen: hvor meget afgrund, vandfald, grundlys, fakler, måne, glød, kant og tåge fylder */
const STEM={fog:.6,graa:.4,fald:.62,amb:1.05,fakkel:1.9,fakkelNy:1.6,maane:3.1,kegle:.52,gloed:.55,graense:1.1,kant:.42,taage:.42,lys:1.3};
let I=null,main=null,trin=[],quad=null,cam=null,sc=null,mats={},W=0,H=0,taage=null,Q=-1;
const VS='varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}';
const mat=(fs,u)=>new T.ShaderMaterial({uniforms:u,vertexShader:VS,fragmentShader:fs,depthTest:false,depthWrite:false});
function bind(i){I=i;cam=new T.OrthographicCamera(-1,1,1,-1,0,1);sc=new T.Scene();quad=new T.Mesh(new T.PlaneGeometry(2,2));quad.frustumCulled=false;sc.add(quad);
  mats.ned=mat(`uniform sampler2D tA;uniform vec2 uP;uniform float uG;varying vec2 vU;vec3 ren(vec2 u){return min(max(texture2D(tA,u).rgb,0.),vec3(60.));}void main(){vec3 c=vec3(0.);
    c+=ren(vU)*.28;for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.);c+=ren(vU+o*uP)*.18;}
    if(uG>0.){float l=max(c.r,max(c.g,c.b));c*=smoothstep(uG*.55,uG*1.7,l);c=min(c,vec3(5.));}gl_FragColor=vec4(c,1.);}`,{tA:{value:null},uP:{value:new T.Vector2()},uG:{value:0}});
  mats.op=mat(`uniform sampler2D tA,tB;uniform vec2 uP;varying vec2 vU;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.);c+=texture2D(tA,vU+o*uP).rgb*.25;}gl_FragColor=vec4(c*.85+texture2D(tB,vU).rgb,1.);}`,{tA:{value:null},tB:{value:null},uP:{value:new T.Vector2()}});
  mats.ud=mat(`uniform sampler2D tA,tB;uniform float uT,uK,uB,uLys,uRoed,uRes;varying vec2 vU;void main(){
      vec3 c=min(max(texture2D(tA,vU).rgb,0.),vec3(60.))+texture2D(tB,vU).rgb*uB;vec2 q=(vU-.5)*vec2(1.,.92);float v=smoothstep(.28,.86,length(q)*1.18);c*=uLys*(1.-uK*v);
      float l=dot(c,vec3(.3,.59,.11));c=mix(c,c*vec3(.86,.95,1.16),smoothstep(.16,.0,l)*.6);c=mix(vec3(l),c,1.06);gl_FragColor=vec4(max(c,0.),1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      vec3 s=gl_FragColor.rgb;s=mix(s,s*s*(3.-2.*s),.32);s.r+=uRoed*v*.55;float n=fract(sin(dot(gl_FragCoord.xy+uT*61.,vec2(12.9898,78.233)))*43758.5453);gl_FragColor=vec4(s+(n-.5)*.018,1.);}`,{tA:{value:null},tB:{value:null},uT:{value:0},uK:{value:STEM.kant},uB:{value:STEM.gloed},uLys:{value:STEM.lys},uRoed:{value:0},uRes:{value:1}});
}
function stor(w,h,q){if(w===W&&h===H&&q===Q)return;W=w;H=h;Q=q;main&&main.dispose();trin.forEach(t=>t.dispose());
  main=new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType,samples:q>0?4:0,depthBuffer:true,stencilBuffer:false});main.texture.colorSpace=T.NoColorSpace;udenDybde(main);trin=[];const n=q>1?4:q>0?3:2;let a=w>>1,b=h>>1;for(let i=0;i<n;i++){a=Math.max(4,a>>1);b=Math.max(4,b>>1);trin.push(new T.WebGLRenderTarget(a,b,{type:T.HalfFloatType,depthBuffer:false}))}}
const go=(m,t)=>{quad.material=m;I.R.setRenderTarget(t);I.R.render(sc,cam)};
function tegn(scene,c,q){const R=I.R,s=R.getDrawingBufferSize(new T.Vector2());stor(s.x,s.y,q);const inf=R.info;R.setRenderTarget(main);R.render(scene,c);
  const au=R.autoClear;let src=main;trin.forEach((t,i)=>{const u=mats.ned.uniforms;u.tA.value=src.texture;u.uP.value.set(1/t.width*.5,1/t.height*.5);u.uG.value=i?0:STEM.graense;go(mats.ned,t);src=t});
  // op igen: hvert trin lægges oven i det større. En lille ekstra flade pr. trin undgår at læse og skrive samme billede
  for(let i=trin.length-2;i>=0;i--){const t=trin[i];if(!t.op)t.op=new T.WebGLRenderTarget(t.width,t.height,{type:T.HalfFloatType,depthBuffer:false}),t.addEventListener('dispose',()=>t.op.dispose());const u=mats.op.uniforms;u.tA.value=src.texture;u.tB.value=t.texture;u.uP.value.set(1/src.width*.75,1/src.height*.75);go(mats.op,t.op);src=t.op}
  const u=mats.ud.uniforms;u.tA.value=main.texture;u.tB.value=src.texture;u.uT.value=I.time%7;u.uK.value=STEM.kant;u.uB.value=STEM.gloed;u.uLys.value=STEM.lys;go(mats.ud,null);R.autoClear=au}
/* Lærredet har ingen udglatning og ingen dybde, for spillet udglatter selv i main. Startskærmen (skue.js) skal ikke have glød og stemning, så den tegnes færdig i sit eget udglattede billede og lægges uændret på lærredet.
   isXRRenderTarget får three.js til at lægge de samme farver på som direkte på skærmen, og RGBA8 gør, at tallene ikke regnes om undervejs */
let lige=null;
function direkte(scene,c){const R=I.R,s=R.getDrawingBufferSize(new T.Vector2());if(!lige||lige.width!==s.x||lige.height!==s.y){slip();lige=new T.WebGLRenderTarget(s.x,s.y,{samples:4,minFilter:T.NearestFilter,magFilter:T.NearestFilter});lige.isXRRenderTarget=true;lige.texture.internalFormat='RGBA8';lige.texture.colorSpace=T.SRGBColorSpace;udenDybde(lige)}
  R.setRenderTarget(lige);R.render(scene,c);const m=mats.lige||(mats.lige=mat('uniform sampler2D tA;varying vec2 vU;void main(){gl_FragColor=vec4(texture2D(tA,vU).rgb,1.);}',{tA:{value:null}}));m.uniforms.tA.value=lige.texture;const au=R.autoClear;go(m,null);R.autoClear=au}
/* gør programmerne til en scene klar i forvejen. Grafikkortet arbejder videre for sig selv imens. Et lille billede er nok, for programmet afhænger kun af, at der tegnes til et billede og ikke direkte på lærredet */
function oversaet(scene,c){const R=I.R,m=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType});R.setRenderTarget(m);R.compile(scene,c);for(const k of['ned','op']){quad.material=mats[k];R.compile(sc,cam)}R.setRenderTarget(null);quad.material=mats.ud;R.compile(sc,cam);m.dispose()}
const slip=()=>{if(lige)lige.dispose();lige=null};
/* dybden bruges kun, mens der tegnes. Uden dette kopieres den med ud af det udglattede billede hver gang */
const udenDybde=t=>{I.R.properties.get(t).__ignoreDepthValues=true};
/* farverne i et område: afgrunden bliver mørk og grå, så ild og magi er det, der lyser */
function stemning(U,th){const g=c=>{const l=c.r*.3+c.g*.5+c.b*.2;c.r+=(l*.86-c.r)*STEM.graa;c.g+=(l-c.g)*STEM.graa;c.b+=(l*1.3-c.b)*STEM.graa};
  g(U.uFog.value);U.uFog.value.multiplyScalar(STEM.fog);g(U.uFall.value);U.uFall.value.multiplyScalar(STEM.fald);U.uAmb.value.multiplyScalar(STEM.amb);U.uWarm.value.multiplyScalar(STEM.fakkel);U.uKey.value.setRGB(...th.warm).multiplyScalar(.75)}
/* tåge lavt over gulvet, lyst op af faklerne */
function taager(scene,U,N,level){const ms=[];for(const[y,a,s]of[[.16,1,.085],[.62,.62,.06]]){const m=new T.Mesh(new T.PlaneGeometry(N+30,N+30,47,47).rotateX(-Math.PI/2),new T.ShaderMaterial({uniforms:{...U,uA:{value:a*STEM.taage},uS:{value:s}},transparent:true,depthWrite:false,vertexShader:'uniform sampler2D uHt;uniform float uHk;varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;if(uHk>0.)w.y+=texture2D(uHt,(w.xz+16.5)/uHk).r;gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader:`uniform sampler2D uFx,uL;uniform float uT,uA,uS;uniform vec3 uFog,uWarm,uHero;varying vec3 vW;void main(){vec2 p=vW.xz*uS;float a=texture2D(uFx,p+vec2(uT*.006,uT*.003)).b,b=texture2D(uFx,p*vec2(1.9,3.1)+vec2(-uT*.011,uT*.008)+a*.75).b;float f=smoothstep(.42,.95,a*.62+b*.5);vec2 lu=vW.xz/(float(textureSize(uL,0).x)/6.);vec4 L=texture2D(uL,lu);float inn=step(0.,lu.x)*step(lu.x,1.)*step(0.,lu.y)*step(lu.y,1.);
      float hd=length(vW.xz-uHero.xz);vec3 c=uFog*1.1+vec3(.02,.024,.034)+(uWarm*L.r*L.r*.34+vec3(.08,.22,.5)*L.g*L.g*.5)*inn;gl_FragColor=vec4(c,f*uA*(.35+.65*smoothstep(.6,3.6,hd)));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`}));m.position.set(N/2,y,N/2);m.userData.a=a*STEM.taage;m.renderOrder=3;m.frustumCulled=false;scene.add(m);ms.push(m)}return ms}
return{STEM,bind,tegn,direkte,slip,oversaet,stemning,taager,roed(v){mats.ud&&(mats.ud.uniforms.uRoed.value=v)}}
})();
