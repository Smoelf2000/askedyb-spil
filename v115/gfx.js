/* Askedyb: al 3D-tegning. Spillogikken ligger i game.js og kender kun GFX.level, GFX.frame og GFX.project. */
window.GFX=(()=>{
'use strict';
let N=64;const T=THREE,LR=6,SN='(float(textureSize(uL,0).x)/6.)',TAU=Math.PI*2,V3=(x,y,z)=>new T.Vector3(x,y,z),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,k)=>a+(b-a)*k;
let R,scene,cam,spot,pts=[],W=1,H=1,dpr=1,ppu=60,level=null,lvl=[],lite,liteD,geo={},chars=new Map(),shake=V3(0,0,0),hx=0,hz=0,zoom=1;
const EL=47*Math.PI/180,FOV=30,TOCAM=V3(Math.cos(EL)*Math.SQRT1_2,Math.sin(EL),Math.cos(EL)*Math.SQRT1_2);
const U={uL:{value:null},uD:{value:null},uFx:{value:null},uT:{value:0},uHero:{value:V3(0,0,0)},uCam:{value:TOCAM},uNaer:{value:0},uFog:{value:new T.Color(.03,.13,.15)},uWarm:{value:new T.Color(1,.46,.16)},uAmb:{value:new T.Color(.05,.062,.085)},uLava:{value:new T.Color(1,.27,.045)},uKerne:{value:new T.Color(1,.5,.14)},uFl:{value:1},uVaad:{value:0},uIld:{value:null},uSne:{value:0},uSand:{value:0},uKlit:{value:0},uLyn:{value:0},uFall:{value:new T.Color(.42,.85,.9)},uSky:{value:new T.Color(.26,.31,.5)},uKey:{value:new T.Color(1,.72,.42)},uKeyD:{value:V3(-.55,.62,.35).normalize()}};
const uNy=U.uNy={value:0};
/* Bakker. Spillet regner alt på en flad bane, og bakkerne lægges først på, når billedet tegnes: uHt er et kort over højden (rød) og hældningen (grøn, blå) for hele banen og 16 felter uden om.
   Jord og skiver på gulvet følger bakken i hvert punkt; ting og figurer løftes dér, hvor de står. Lys og skygger regnes stadig på det flade. G.bakke er højderne (aaben.js), og uden dem er uHk 0. Ellers er uHk kortets side i felter */
U.uHt={value:null};U.uHk={value:0};
const HJ='uniform sampler2D uHt;uniform float uHk;float hojde(vec2 p){return uHk>0.?texture2D(uHt,(p+16.5)/uHk).r:0.;}\n';
let hoejK=null;const hoj=(x,y)=>{const A=hoejK;if(!A)return 0;const u=clamp(x+16,0,N+30.99),w=clamp(y+16,0,N+30.99),i=u|0,j=w|0,p=u-i,q=w-j,M=N+32,k=j*M+i;return(A[k]*(1-p)+A[k+1]*p)*(1-q)+(A[k+M]*(1-p)+A[k+M+1]*p)*q};
function bakker(G){const A=hoejK=G.bakke||null;const n=N+32;U.uHk.value=A?n:0;if(!U.uHt.value||U.uHt.value.image.width!==n){if(U.uHt.value)U.uHt.value.dispose();const t=U.uHt.value=new T.DataTexture(new Uint16Array(n*n*4),n,n,T.RGBAFormat,T.HalfFloatType);t.magFilter=t.minFilter=T.LinearFilter;t.needsUpdate=true}if(!A)return;
  const D=U.uHt.value.image.data,h=T.DataUtils.toHalfFloat,a=(i,j)=>A[clamp(j,0,n-1)*n+clamp(i,0,n-1)];for(let j=0;j<n;j++)for(let i=0;i<n;i++){const k=(j*n+i)*4;D[k]=h(a(i,j));D[k+1]=h((a(i+1,j)-a(i-1,j))/2);D[k+2]=h((a(i,j+1)-a(i,j-1))/2);D[k+3]=h(1)}U.uHt.value.needsUpdate=true}
/* verdens nye flader (verden3d.js): uVd er 1, når de bruges. uDet: klippe, træ og metal til ting lavet i koden. uMos: mossets farve og mængde */
const graaT=()=>{const t=new T.DataTexture(new Uint8Array([128,128,128,255]),1,1);t.needsUpdate=true;return t};
Object.assign(U,{uVd:{value:0},uDet:{value:graaT()},uJord:{value:graaT()},uJordN:{value:graaT()},uMos:{value:new T.Vector4(0,0,0,0)}});
const BN='root hips spine head armR foreR armL foreL legR shinR legL shinL cape cape2'.split(' '),BI=Object.fromEntries(BN.map((n,i)=>[n,i]));
const PAR={hips:'root',spine:'hips',head:'spine',armR:'spine',armL:'spine',foreR:'armR',foreL:'armL',legR:'hips',legL:'hips',shinR:'legR',shinL:'legL',cape:'spine',cape2:'cape'};
const RIG={
  std:{hips:[0,.95,0],spine:[0,1.02,0],head:[0,1.5,0],arm:[.25,1.4,0],fore:[.33,1.14,0],leg:[.105,.92,0],shin:[.125,.5,0],cape:[0,1.35,-.16],cape2:[0,.8,-.28],hand:[.36,.865,.04]},
  big:{hips:[0,1.06,0],spine:[0,1.1,0],head:[0,1.85,.05],arm:[.42,1.72,0],fore:[.555,1.23,0],leg:[.14,1.02,0],shin:[.2,.56,.06],cape:[0,1.6,-.2],cape2:[0,1,-.2],hand:[.61,.8,.085]},
  boss:{hips:[0,1.5,0],spine:[0,1.65,0],head:[0,2.2,0],arm:[.36,2.05,0],fore:[.5,1.65,0],leg:[.15,1.4,0],shin:[.2,.7,0],cape:[0,1.95,-.3],cape2:[0,1.1,-.45],hand:[.57,1.18,.09]},
  demon:{hips:[0,1.42,0],spine:[0,1.55,0],head:[0,2.25,.1],arm:[.52,2.1,0],fore:[.7,1.52,0],leg:[.2,1.38,0],shin:[.3,.85,.12],cape:[0,1.95,-.3],cape2:[0,1.1,-.45],hand:[.75,1,.14]},
  ulv:{hips:[0,.7,-.3],spine:[0,.76,-.05],head:[0,.93,.42],arm:[.105,.7,.24],fore:[.115,.4,.2],leg:[.1,.66,-.36],shin:[.112,.32,-.5],cape:[0,.76,-.48],cape2:[0,.64,-.78],hand:[0,0,0],led:{cape:'hips'}}};
/* model: geometri, rig, våben i højre/venstre hånd, kantlys, flammer */
const KIND={weaver:{m:'hero',rig:'std',wr:'sabre',wl:'sabre',rim:[.5,.42,.9],s:1.1,style:'dual'},knight:{m:'knight',rig:'std',wr:'sword',wl:'shield',rim:[.45,.36,.3],s:1.13,style:'melee'},witch:{m:'witch',rig:'std',wr:'staffh',rim:[.6,.34,.3],s:1.08,style:'cast'},binder:{m:'witch',rig:'std',wr:'N_w0',rim:[.2,.7,.4],s:1.1,style:'melee'},falk:{m:'hero',rig:'std',wl:'F_w0',rim:[.3,.55,.7],s:1.06,style:'cast'},
  archer:{m:'skel',rig:'std',wl:'bow',rim:[.3,.24,.15],s:1.0,pose:'archer'},wraith:{m:'wraith',rig:'std',rim:[.1,.5,.4],s:1.08,pose:'wraith'},golem:{m:'golem',rig:'big',rim:[.5,.16,.04],s:1.02,pose:'brute'},demon:{m:'demon',rig:'demon',wr:'hammer',rim:[.6,.16,.05],s:1.05,pose:'demon'},stemme:{m:'wraith',rig:'std',rim:[.5,.2,1],s:2.5,pose:'wraith'},skel:{m:'skel',rig:'std',wr:'rusty',rim:[.35,.2,.7],s:1.02},imp:{m:'imp',rig:'spider',rim:[.4,.14,.05],s:1},
  cult:{m:'cult',rig:'std',wr:'staff',rim:[.35,.2,.6],s:1.05},brute:{m:'brute',rig:'big',wr:'club',rim:[.1,.3,.6],s:1},boss:{m:'boss',rig:'boss',wr:'crozier',rim:[.35,.2,.7],s:1},
  krabbe:{m:'Q_krabbe',rig:'spider',rim:[.1,.4,.42],s:1.12},ulv:{m:'Q_ulv',rig:'ulv',pose:'ulv',rim:[.3,.45,.6],s:1.12}};

/* akt 2 og 3 hentes i baggrunden. Indtil de er her, bruges noget, der ligner */
const NOED={Q_busk:'svamp',Q_vifte:'svamp',Q_spant:'stub',Q_fyr:'brazier',Q_krystal:'sten',Q_drive:'sten2',Q_frostklokke:'klokke',Q_ringkort:'waystone',Q_linse:'waystone',Q_harpun:'K_oekse',Q_anker:'V_hammer',Q_trefork:'G_le'};
function decode(n){
  if(n[0]==='Q'&&!PAKUD.har(n))n=NOED[n]||'sten2';
  if(n==='imp'&&!PAKUD.har(n))n='E_krop';if(geo[n])return geo[n];const m=PAKUD.byg(n),g=new T.BufferGeometry(),A=(n,a,k,z)=>g.setAttribute(n,new T.BufferAttribute(a,k,z)),nn=m.n;
  for(let i=0;i<nn.length;i+=4)if(Math.abs(nn[i])+Math.abs(nn[i+1])+Math.abs(nn[i+2])<40)nn[i+1]=127;
  A('position',m.p,3);A('normal',nn,4,true);A('color',m.c,3);A('aMat',m.mat,4,true);A('skinIndex',m.si,4,false);A('skinWeight',m.sw,4,true);
  g.setIndex(new T.BufferAttribute(m.ix,1));g.computeBoundingSphere();return geo[n]=g;
}
function patch(m,o){
  m.customProgramCacheKey=()=>JSON.stringify(o);
  m.onBeforeCompile=s=>{
    Object.assign(s.uniforms,U,m.userData.u||{});
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWP;'+HJ+(o.model?'attribute vec4 aMat;varying vec4 vM;varying vec3 vLP;':'')+(o.graes?'uniform float uT;':'')).replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\nobjectNormal+=vec3(.0013,.0021,.0007);').replace('#include <project_vertex>',`${o.graes?'{float v=sin(uT*1.5+instanceMatrix[3].x*.9+instanceMatrix[3].z*.7)+.5*sin(uT*3.1+instanceMatrix[3].x*2.3);transformed.xz+=vec2(.05,.03)*v*position.y*position.y*5.;}':''}
      #include <project_vertex>
      vec4 wp_=vec4(transformed,1.);
      #ifdef USE_INSTANCING
      wp_=instanceMatrix*wp_;
      #endif
      vWP=(modelMatrix*wp_).xyz;
      if(uHk>0.){
      #ifdef USE_INSTANCING
      vec2 hs_=(modelMatrix*vec4(instanceMatrix[3].xyz,1.)).xz;
      #else
      vec2 hs_=${o.vd||o.floor||o.abyss&&!o.ting?'vWP.xz':'modelMatrix[3].xz'};
      #endif
      mvPosition.xyz+=viewMatrix[1].xyz*hojde(hs_);gl_Position=projectionMatrix*mvPosition;}${o.model?'vM=aMat;vLP=position;':''}`);
    s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
      uniform float uNaer;varying vec3 vWP;uniform sampler2D uL,uD,uFx;uniform vec3 uHero,uCam,uFog,uWarm,uAmb,uLava,uKerne,uSky,uKey,uKeyD;uniform float uT,uFl,uNy,uVaad,uSne,uSand,uLyn,uVd;uniform sampler2D uDet;uniform vec4 uMos;${o.floor?'uniform sampler2D uHt;uniform float uHk;':''}${o.floor&&o.vd?'uniform sampler2D uJord,uJordN;uniform float uKlit;':''}${o.model?'varying vec4 vM;varying vec3 vLP;uniform vec3 uRim;uniform vec4 uTint;uniform float uFlash;':''}`)
    .replace('#include <clipping_planes_fragment>',o.cut?`{vec3 q=vWP-uHero;float al=dot(q,uCam);if(al>.5&&vWP.y>.5){float r=length(q-al*uCam);vec2 f=mod(gl_FragCoord.xy,4.);float b=fract(dot(floor(f),vec2(.25,.5625))+.1);if(b>smoothstep(1.,2.1,r)*.9+.1)discard;}}`:'')
    .replace('#include <roughnessmap_fragment>',o.model?`float hS=0.;{vec3 gn=abs(cross(dFdx(vWP),dFdy(vWP)));vec2 q=${o.stone?'gn.y>max(gn.x,gn.z)?vWP.xz:(gn.x>gn.z?vWP.zy:vWP.xy)':'vLP.xy+vLP.zz*.7'};float f2;${o.stone?`if(uVd>.5){vec3 d1=texture2D(uDet,q*.43,uNaer*.5).rgb,d2=texture2D(uDet,q.yx*1.27+.3,uNaer*.5).rgb;float tr=smoothstep(1.5,2.2,vColor.r/(vColor.b+.004));hS=mix(d1.b*.66+d2.b*.5,d1.g*.8+d2.g*.34,tr)*1.22-.11;f2=d2.b;}else`:''}{vec3 f1=texture2D(uFx,q*${o.stone?'.31':'.5'},uNaer).rgb;f2=texture2D(uFx,q*${o.stone?'1.3':'1.9'}+.37,uNaer).b;hS=f1.b*.55+f2*.6-smoothstep(.45,.9,f1.r)*.35;}float k=(1.-vM.y)*(1.-min(vM.z*2.,1.))*${o.stone?'1.':'.55'};diffuseColor.rgb*=mix(1.,clamp(.12+hS*1.35,.2,1.5),k);hS*=k;${o.ny?'float km=vM.y*(1.-min(vM.z*2.,1.));vec3 sc=texture2D(uFx,vec2(q.x*2.6+q.y*.4,q.y*.7)).rgb;float rk=texture2D(uFx,q*.9+.21).b;diffuseColor.rgb*=mix(1.,clamp(.45+rk*1.05,.4,1.35),km);hS+=km*(f2*.22+sc.b*.2+rk*.2);':''}}float roughnessFactor=clamp(vM.x+.12${o.ny?'+vM.y*(.55-hS)*.5':''},.12,1.);diffuseColor.rgb=mix(diffuseColor.rgb,dot(diffuseColor.rgb,vec3(.33))*uTint.rgb*2.2,uTint.a*(1.-vM.z));`:'float roughnessFactor=clamp(1.05-diffuseColor.g*1.6,.42,.95);')
    .replace('#include <map_fragment>',o.floor&&o.vd?`#include <map_fragment>
      vec3 pn=texture2D(normalMap,vMapUv).rgb;float eK=0.,eS=0.;{float e=texture2D(uD,vWP.xz/${SN}).a;e=max(e,uKlit*smoothstep(.01,.3,abs(vWP.y)));vec3 a=texture2D(uFx,vWP.xz*.061).rgb;float b=texture2D(uFx,vWP.xz*.33+.2).b;vec2 ju=vec2(vWP.x,-vWP.z)*.19;vec3 jc=texture2D(uJord,ju).rgb,jn=texture2D(uJordN,ju).rgb;
        eK=smoothstep(0.,.24,e*1.55-.52+(a.b-.5)*.75+(b-.5)*.35+(jn.b-pn.b)*.5);diffuseColor.rgb*=.55+.5*smoothstep(.05,.6,pn.b);vec3 jf=jc*diffuse*(.7+.7*a.b);if(uSand>.5){float ph=(vWP.x*.62+vWP.z*.95)*5.2+(a.b*7.+b*1.6)*2.4,fl=.35+.65*smoothstep(.3,.7,a.b);eK=smoothstep(.2,.42,e+(a.b-.5)*.5+(b-.5)*.3);jn.xy+=cos(ph)*.13*fl*vec2(-.55,.84);jf=jc*(.86+.3*a.b+.07*sin(ph)*fl);diffuseColor.rgb=diffuseColor.rgb*1.9+vec3(.05,.032,.016);}diffuseColor.rgb=mix(diffuseColor.rgb,jf,eK);pn=mix(pn,jn,eK);eS=pn.b;}`:o.vd?`#include <map_fragment>
      vec3 pn=texture2D(normalMap,vMapUv).rgb;diffuseColor.rgb*=(.5+.55*smoothstep(.05,.6,pn.b))*mix(1.,.55+.45*smoothstep(0.,.8,vWP.y),step(-.05,vWP.y));if(uSand>.5)diffuseColor.rgb*=vec3(2.,1.62,1.2);`:o.floor?`#include <map_fragment>
      float eK=0.,eS=0.;{float e=texture2D(uD,vWP.xz/${SN}).a;if(e>.01){vec3 a=texture2D(uFx,vWP.xz*.061).rgb,b=texture2D(uFx,vWP.xz*.33+.2).rgb,c=texture2D(uFx,(vWP.zx*mat2(.8,.6,-.6,.8))*.57+a.rg*.35).rgb;eK=smoothstep(.36,.62,e+(a.b-.5)*.7+(b.b-.5)*.45);eS=b.b*.6+c.b*.7;vec3 so=mix(vec3(.088,.07,.052),vec3(.05,.066,.036),smoothstep(.42,.66,a.b+.25*(b.b-.5)));so=mix(so,vec3(.12,.112,.105),smoothstep(.62,.8,c.b)*.3);so*=.35+eS*1.1;if(uSand>.5){diffuseColor.rgb=diffuseColor.rgb*2.1+vec3(.05,.032,.016);float rw=a.b*7.+b.b*1.6,ri=sin((vWP.x*.62+vWP.z*.95)*5.2+rw*2.4),fl=smoothstep(.3,.7,a.b);eK=smoothstep(.2,.42,e+(a.b-.5)*.5+(b.b-.5)*.3);eS=ri*.16*(.35+.65*fl)+b.b*.22+c.b*.12;so=mix(vec3(.4,.235,.115),vec3(.56,.36,.19),a.b*.7+ri*.12+.15)*(.86+c.b*.28);}diffuseColor.rgb=mix(diffuseColor.rgb,so,eK);}}`:o.ting&&!o.graes?`#include <map_fragment>
      if(uMos.w<.01){float gr=dot(diffuseColor.rgb,vec3(.3,.5,.2));diffuseColor.rgb=mix(diffuseColor.rgb,gr*(uSand>.5?vec3(1.75,1.28,.84):vec3(1.04,1.,.97)),smoothstep(.8,1.02,diffuseColor.g/(diffuseColor.r+.002))*.85);}`:'#include <map_fragment>')
    .replace('#include <normal_fragment_maps>',(o.vd?`{vec3 n0=inverseTransformDirection(normalize(vNormal),viewMatrix),t0=n0.y>.6?vec3(1.,0.,0.):normalize(cross(vec3(0.,1.,0.),n0)),b0=cross(n0,t0);vec2 q=(pn.xy*2.-1.)*1.25;normal=normalize((viewMatrix*vec4(normalize(t0*q.x+b0*q.y+n0*sqrt(max(.05,1.-dot(q,q)))),0.)).xyz);}`:o.graes?'normal=normalize((viewMatrix*vec4(.12,1.,.12,0.)).xyz);':o.model?`{vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1);vec3 gr=sign(dt)*(dFdx(hS)*r1+dFdy(hS)*r2)*${o.stone?'.11':'.035'};normal=normalize(abs(dt)*normal-gr);}`:o.floor?`#include <normal_fragment_maps>
      if(eK>.01){vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),n0=nonPerturbedNormal,r1=cross(sy,n0),r2=cross(n0,sx);float dt=dot(sx,r1);vec3 gr=sign(dt)*(dFdx(eS)*r1+dFdy(eS)*r2)*(uSand>.5?.09:.14);normal=normalize(mix(normal,normalize(abs(dt)*n0-gr),eK));}`:'#include <normal_fragment_maps>')+(o.floor?'if(uHk>0.){vec3 hb=texture2D(uHt,(vWP.xz+16.5)/uHk).rgb;normal=normalize(normal-(viewMatrix*vec4(hb.g,0.,hb.b,0.)).xyz*1.5);}':'')+(o.floor||o.graes||o.model&&!o.stone?'':`
      if(uVd>.5&&uMos.w>.01){vec3 mw=inverseTransformDirection(normal,viewMatrix);float m1=texture2D(uFx,vWP.xz*.17+vWP.y*.21).b,m2=texture2D(uFx,vWP.xz*.9+vWP.y*.7).b,mk=(smoothstep(.3,.85,mw.y)+.55*smoothstep(.9,.0,abs(vWP.y-.1)))*smoothstep(.74-uMos.w*.34,.92-uMos.w*.34,m1*.65+m2*.45)${o.model?'*(1.-smoothstep(1.5,2.2,vColor.r/(vColor.b+.004)))*(1.-vM.y)*(1.-min(vM.z*2.,1.))':o.ting?'*(1.-smoothstep(1.35,1.9,diffuseColor.r/(diffuseColor.b+.004)))':''};diffuseColor.rgb=mix(diffuseColor.rgb,uMos.rgb*(.3+.9*m2),min(mk,1.)*.62);}`))
    .replace('#include <metalnessmap_fragment>',o.model?`float metalnessFactor=vM.y*${o.ny?'.8':'.55'};`:'float metalnessFactor=0.;')
    .replace('#include <opaque_fragment>',`
      vec3 nW=inverseTransformDirection(normal,viewMatrix),Vw=normalize(cameraPosition-vWP);
      vec2 lu=(vWP.xz+nW.xz*.3)/${SN};vec4 L=texture2D(uL,lu);vec2 D=texture2D(uD,lu).rg*2.-1.;
      vec3 ld=normalize(vec3(D.x,.42,D.y));float nl=max(dot(nW,ld)*.85+.15,0.),up=max(vWP.y,0.);
      float inside=step(-.4,vWP.y);
      vec3 inc=(uWarm*L.r*L.r*2.7*uFl+vec3(.13,.42,1.)*L.g*L.g*2.4)*exp(-max(up-1.1,0.)*.5)*inside;
      float ro=${o.model?'vM.x':'.62'};float sp=pow(max(dot(nW,normalize(ld+Vw)),0.),mix(70.,10.,ro))*mix(1.5,.12,ro);
      vec3 amb=mix(uFog*1.25,uAmb,nW.y*.5+.5)+uLyn*vec3(.5,.62,.95)*(.35+.65*max(nW.y,0.));if(uSand>.5){float so=dot(nW,vec3(-.72,.5,.48));amb*=.34+1.5*max(so,0.)+.25*max(nW.y,0.);amb=mix(amb,amb.bgr*vec3(.9,.8,.75),smoothstep(.35,-.1,so)*.45);}
      float lm=L.b;vec3 lav=uLava*lm*(${o.model?'.35+.65*max(-nW.y*.6+.4,0.)':'.28'})*exp(-up*1.7)*1.*inside;
      outgoingLight+=diffuseColor.rgb*(inc*nl+amb+lav)*mix(1.,L.a,inside)+inc*sp*${o.model?'(.25+vM.y)*.7':'.35*diffuseColor.g'};
      ${o.floor?`if(uNy>.5){float d1=texture2D(uFx,vWP.xz*.043).b,d2=texture2D(uFx,vWP.xz*.131+.4).b,wet=smoothstep(.5-.22*uVaad,.72-.24*uVaad,d1*.7+d2*.4)*(1.-eK*(1.-.45*uVaad));outgoingLight*=mix(mix(.62+.75*d2,.55,wet*.6),1.15,eK);vec3 r=reflect(-Vw,normalize(mix(nW,vec3(0.,1.,0.),.6*wet)));float rf=pow(max(dot(r,normalize(vec3(D.x,.34,D.y))),0.),mix(8.,34.,wet));outgoingLight+=inc*rf*(.08+wet*.5)*(.5+d2)*(1.-eK);}
      {vec3 f=texture2D(uFx,vWP.xz*.19).rgb;float k=lm*1.25,c=smoothstep(.32,.8,f.r*smoothstep(.15,.75,k+f.b*.3-.15)),pu=.8+.2*sin(uT*1.7+f.b*9.);outgoingLight=mix(outgoingLight,outgoingLight*.35,smoothstep(.1,.5,f.g*k));outgoingLight+=(uLava*2.1*c+uKerne*1.5*smoothstep(.8,1.,c)+uLava*f.g*smoothstep(.25,.8,k)*.34)*pu;}`:''}
      ${o.model&&!o.stone?'':`if(uSne>.001){float sn=texture2D(uFx,vWP.xz*.09).b*.6+texture2D(uFx,vWP.xz*.41+.3).b*.5;float s=smoothstep(.35,.8,nW.y)*smoothstep(1.02-uSne*.78,1.2-uSne*.62,sn)*step(-1.2,vWP.y);outgoingLight=mix(outgoingLight,vec3(.44,.5,.62)*(min(inc*nl*.9,vec3(1.15,.95,.8))+amb*1.5)*(.8+.4*sn)*mix(1.,L.a,inside),s*.8);}`}
      ${o.ny?`{vec3 rd=reflect(-Vw,nW);float g=1.-ro,sk=smoothstep(-.35,.9,rd.y),st=.55+.9*smoothstep(.35,.75,texture2D(uFx,rd.xz*.23+rd.y*.11).b);
        vec3 env=mix(vec3(.012,.012,.02),uSky,sk*sk)*st*st+inc*pow(max(dot(rd,ld),0.),mix(3.,40.,g*g))*1.9+uKey*pow(max(dot(rd,uKeyD),0.),mix(4.,60.,g*g))*2.6;
        vec3 tint=mix(vec3(.05),diffuseColor.rgb*1.7+.03,vM.y);outgoingLight+=env*tint*(.25+g*1.6)*(1.-vM.z);
        float cl=(1.-vM.y)*smoothstep(.7,.95,ro);outgoingLight+=diffuseColor.rgb*pow(clamp(1.-dot(nW,Vw),0.,1.),2.)*cl*(uKey*.55+inc*.5+uSky*.6);}`:''}
      ${o.model?`outgoingLight+=uRim*pow(clamp(1.-dot(nW,Vw),0.,1.),3.)*(.35+.65*max(nW.y,0.))*.9;outgoingLight+=diffuseColor.rgb*vM.z*3.2;outgoingLight=mix(outgoingLight,vec3(1.,.93,.9)*1.3,uFlash);`:''}
      if(uNy>.5){if(!(dot(outgoingLight,vec3(1.))<1e4))outgoingLight=diffuseColor.rgb*.2;outgoingLight=min(max(outgoingLight,0.),vec3(3.6));}
      ${o.abyss?`{float k=smoothstep(-.6,-10.5,vWP.y);float n=texture2D(uFx,vec2(vWP.x+vWP.z,vWP.y*1.5-uT*.15)*.06).b;outgoingLight=mix(outgoingLight*(1.+k*2.)+uFog*k*.25*max(nW.y,.0),uFog*(.3+n*.95),k*.9);}`:''}
      ${o.floor&&o.vd?'if(uKlit>.5)outgoingLight*=(1.-.45*smoothstep(.05,.7,vWP.y))*(1.-.5*smoothstep(-.04,-.3,vWP.y));':''}
      #include <opaque_fragment>`);
  };return LET.husk(m,JSON.stringify(o));
}
LET.husk.U=U;
/* pakker, der kun hentes, når der er brug for dem: de gamle figurer, og de to klasser, der kom til sidst */
const HENTET={},hent=(fil,v)=>HENTET[fil]||(HENTET[fil]=new Promise((ok,no)=>{const s=document.createElement('script');s.src=fil;s.onload=()=>PAKUD.klar(window[v]).then(ok,no);s.onerror=()=>{delete HENTET[fil];no(Error(fil))};document.head.append(s)}));
const gammelt=()=>hent('gammel.js','PAKGL'),nyeKlasser=()=>hent('pak_nye.js','PAKN'),aktPak=()=>hent('pak_akt.js','PAKA');   // fjenderne i akt 2 og 3
const loadT=(u,srgb)=>new Promise((ok,no)=>new T.TextureLoader().load(u,t=>{t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;if(srgb)t.colorSpace=T.SRGBColorSpace;ok(t)},undefined,no));
/* det gamle look til gulv og mure. Billederne hentes først, når de skal bruges */
const gF=[graaT(),graaT(),graaT(),graaT()];let gFloor,gWall,gHent=null;
const gammelFlade=()=>gHent||(gHent=Promise.all([loadT('floor.webp',1),loadT('floor_n.webp'),loadT('wall.webp',1),loadT('wall_n.webp')]).then(L=>{L.forEach((t,i)=>gF[i]=t);if(gFloor){gFloor.map=L[0];gFloor.normalMap=L[1];gWall.map=L[2];gWall.normalMap=L[3];gFloor.needsUpdate=gWall.needsUpdate=true}}).catch(e=>{gHent=null;throw e}));
let mFloor,mWall,mProp,mPropI,mLoes,mWater,mist,bb,dd,db,part;

const FXV=`attribute vec3 iPos;attribute vec4 iSc;attribute vec3 iCol;attribute vec4 iDat;varying vec2 vU;varying vec3 vC;varying vec4 vD;`;
/* Kanten af en flade regnes lidt uden for den selv, når billedet udglattes, så vU kan være en anelse over 1. Et ugyldigt tal (pow af noget under nul) bliver til en lysende bjælke, når skæret lægges på.
   Derfor holdes farven altid inden for et rimeligt område her. Test: tools/ugyldig.js */
const RENT='gl_FragColor=min(max(gl_FragColor,vec4(0.)),vec4(60.));if(!(dot(gl_FragColor,vec4(1.))<1e3))gl_FragColor=vec4(0.);\n';
/* kun de pladser, der er brugt i dette billede, sendes til grafikkortet */
const sendt=(b,n)=>{b.clearUpdateRanges();b.addUpdateRange(0,n*b.itemSize);b.needsUpdate=true};
/* skiverne på gulvet er delt i 6x6 stykker, så de kan følge en bakke */
const FIN=(()=>{const p=[],i=[],n=6;for(let y=0;y<=n;y++)for(let x=0;x<=n;x++)p.push(x/n*2-1,y/n*2-1,0);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const a=y*(n+1)+x;i.push(a,a+1,a+n+2,a,a+n+2,a+n+1)}return{p,i}})();
function quads(max,frag,vert,blend,order,fin){
  frag=frag.replace('#include <',RENT+'#include <');
  const g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(fin?FIN.p:[-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3));g.setIndex(fin?FIN.i:[0,1,2,0,2,3]);
  const a={iPos:3,iSc:4,iCol:3,iDat:4},arr={};for(const k in a){const b=new T.InstancedBufferAttribute(new Float32Array(max*a[k]),a[k]);b.setUsage(T.DynamicDrawUsage);g.setAttribute(k,b);arr[k]=b}
  const m=new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,side:T.DoubleSide,blending:blend,vertexShader:HJ+FXV+vert,fragmentShader:`uniform sampler2D uFx,uIld;uniform float uT,uNy,uVd;varying vec2 vU;varying vec3 vC;varying vec4 vD;\nfloat ns(vec2 p){return texture2D(uFx,p).b;}\n`+frag});
  const me=new T.Mesh(g,m);me.frustumCulled=false;me.renderOrder=order;scene.add(me);
  return{n:0,me,add(x,y,z,sx,sy,c,type,a=1,seed=0,ex=0,rot=0){if(this.n>=max)return;const i=this.n++,j=i*3,k=i*4,P=arr.iPos.array,S=arr.iSc.array,C=arr.iCol.array,D=arr.iDat.array;P[j]=x;P[j+1]=y;P[j+2]=z;S[k]=sx;S[k+1]=sy;S[k+2]=rot;S[k+3]=0;C[j]=c[0];C[j+1]=c[1];C[j+2]=c[2];D[k]=type;D[k+1]=a;D[k+2]=seed;D[k+3]=ex},
    flush(){g.instanceCount=this.n;if(this.n)for(const k in arr)sendt(arr[k],this.n);this.n=0}};
}
async function init(cv){
  R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});R.outputColorSpace=T.SRGBColorSpace;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.12;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;
  scene=new T.Scene();scene.matrixAutoUpdate=false;scene.background=new T.Color(.006,.026,.032);cam=new T.PerspectiveCamera(FOV,1,.5,80);scene.add(cam);
  const vd=window.VERDEN3D&&DB.opt.look!=='gl'&&(DB.opt.verden||'ny')==='ny';if(vd)VERDEN3D.bind(GFX.inner);
  const[fx,ild]=await Promise.all([loadT('fx.webp'),loadT('ild.webp'),vd?VERDEN3D.hent(THEMES.camp).catch(()=>gammelFlade()):gammelFlade(),PAKUD.klar(PAK),DB.opt.look==='gl'&&gammelt().catch(()=>{DB.opt.look='ny'}),/binder|falk/.test(sidsteKlasse())&&nyeKlasser().catch(()=>0),window.LOOK&&(LOOK.bind(GFX.inner,PAK),sidsteKlasse()&&DB.opt.look!=='gl'&&HELT3D.valgt()&&HELT3D.hent(sidsteKlasse()).catch(()=>0))]);U.uFx.value=fx;ild.wrapS=ild.wrapT=T.ClampToEdgeWrapping;U.uIld.value=ild;
  gFloor=mFloor=patch(new T.MeshStandardMaterial({map:gF[0],normalMap:gF[1],normalScale:new T.Vector2(1.15,1.15)}),{floor:1});
  gWall=mWall=patch(new T.MeshStandardMaterial({map:gF[2],normalMap:gF[3],normalScale:new T.Vector2(1.2,1.2)}),{cut:1,abyss:1});
  mProp=charMat([0.02,.03,.04],{cut:1,stone:1,abyss:1});mPropI=charMat([0.02,.03,.04],{cut:1,stone:1,abyss:1});mLoes=charMat([.05,.07,.09],{stone:1});
  spot=new T.SpotLight(0xc6d2ff,3.7,0,.8,.75,0);spot.castShadow=true;spot.shadow.mapSize.set(1024,1024);spot.shadow.camera.near=3;spot.shadow.camera.far=25;spot.shadow.bias=-.002;spot.shadow.normalBias=.03;spot.shadow.radius=2.5;scene.add(spot,spot.target);
  for(let i=0;i<3;i++){const l=new T.PointLight(0xffffff,0,7,1.5);scene.add(l);pts.push(l)}
  mWater=new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,vertexShader:`varying vec2 vU;varying float vY;void main(){vU=uv;vec4 w=modelMatrix*vec4(position,1.);vY=w.y;gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader:`uniform sampler2D uFx;uniform float uT,uNy;uniform vec3 uFog,uFall;varying vec2 vU;varying float vY;void main(){float x=vU.x,w=.09*(texture2D(uFx,vec2(vU.y*.11,uT*.05)).b-.5);float e=smoothstep(0.,.22,x+w)*smoothstep(1.,.78,x+w);float a=texture2D(uFx,vec2(x*.32,vU.y*.05+uT*.3)).b,b=texture2D(uFx,vec2(x*.9+.3,vU.y*.09+uT*.52)).b;float s=smoothstep(.42,.85,a*.55+b*.55);e*=mix(1.,e*e*(.45+.55*smoothstep(.3,.7,a)),uNy);vec3 c=mix(uFog*2.2,uFall,s);gl_FragColor=vec4(c*e*(mix(.22,.03,uNy)+s*.85)*smoothstep(-11.5,-3.,vY)*1.05,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`});
  mist=new T.Mesh(new T.PlaneGeometry(190,190).rotateX(-Math.PI/2),new T.ShaderMaterial({uniforms:U,vertexShader:`varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader:`uniform sampler2D uFx;uniform float uT;uniform vec3 uFog,uHero;varying vec3 vW;void main(){vec2 p=vW.xz*.022;float a=texture2D(uFx,p+uT*.004).b,b=texture2D(uFx,p*2.3-uT*.007+a*.12).b;float f=smoothstep(.3,1.,a*.6+b*.5);float dd=length(vW.xz-uHero.xz-vec2(-4.));gl_FragColor=vec4(uFog*(.05+f*f*f*1.35)*(.3+.7*smoothstep(38.,5.,dd)),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`}));mist.position.y=-10;scene.add(mist);
  // kort: 0 flamme, 1 glød, 2 lyssøjle, 3 røg, 4 gnist-stribe
  // i verdens nye udseende er flammer og brag film fra ild.webp (tools/look/ild.py): 5 stjerne, 6 brag (ex er hvor langt det er), 7 lyn
  bb=quads(900,`varying float vH;float felt(float k,vec2 u){return texture2D(uIld,vec2(mod(k,8.)+u.x*.5+.5,7.-floor(k/8.)+u.y*.5+.5)*.125).r;}
  float film(float k,float fra,vec2 u){float i=floor(k);return mix(felt(fra+mod(i,32.),u),felt(fra+(fra>1.?min(i+1.,31.):mod(i+1.,32.)),u),k-i);}
  void main(){vec2 u=clamp(vU,-1.,1.);float t=vD.x,a=0.;vec3 c=vC;
    if(t<.5&&uVd>.5){float s=fract(vD.z*7.31);float h=film(uT*(19.+s*6.)+s*32.,0.,vec2(s>.5?u.x:-u.x,u.y));a=1.;c=vC*h*1.5+(vC*.55+vec3(.5,.42,.3))*smoothstep(.45,.95,h)*1.1;c*=smoothstep(.03,.2,h);}
    else if(t>5.5&&t<6.5){float h=film(vD.w*31.,32.,u)*(.5+.8*ns(u*.3+vD.z)),q=1.-vD.w;a=1.;float g=h*h*(.25+.75*q);c=mix(vC*vC,vC,min(g*1.6,1.))*g*(.45+.75*q)+(vC*.6+vec3(.4,.34,.26))*smoothstep(.72,1.,h)*q*q*q*.5;c*=min(q*4.,1.)*smoothstep(0.,.55,vH)*(.4+.6*smoothstep(0.,.16,vD.w));}
    else if(t>6.5){float x=u.x*.5+.5,e=min(x,1.-x),l=vD.w,k=floor(uT*24.)*.37+vD.z,w=min(e*6.,1.);float o=((ns(vec2(x*l*.11+k,k*.7))-.5)*1.1+(ns(vec2(x*l*.45+k,k))-.5)*.5)*w,g=((ns(vec2(x*l*.13-k,k*.3))-.5)*2.1+(ns(vec2(x*l*.5+k*2.,k))-.5)*.7)*w;
      float d=abs(u.y-o),m=abs(u.y-g);a=1.;c=vC*(.05/(d+.035)-.045)+vec3(.9,.95,1.)*smoothstep(.07,.015,d)*1.6+vC*smoothstep(.05,.01,m)*step(.45,ns(vec2(x*l*.2+k,.3)))*.9;c=max(c,0.)*smoothstep(1.,.7,abs(u.y))*smoothstep(0.,.02,e);}
    else if(t<.5){float y=u.y*.5+.5,s=vD.z;float n=ns(vec2(u.x*.22+s,y*.3-uT*.62+s))*.65+ns(vec2(u.x*.5-s,y*.6-uT*1.05))*.45;float w=mix(.62,.06,pow(y,.8))*smoothstep(0.,.13,y);float d=abs(u.x+(n-.5)*y*1.1)/max(w,.01);a=smoothstep(1.,.15,d+y*.75*n+max(y-.72,0.)*2.4);c=mix(vC,vC*.4+vec3(.75,.7,.6),smoothstep(.45,1.,a)*(1.-y*.6));a*=1.55;}
    else if(t<1.5){float d=length(u);a=pow(max(1.-d,0.),2.4);}
    else if(t<2.5){float y=u.y*.5+.5;float core=exp(-u.x*u.x*90.),h=exp(-u.x*u.x*9.);float n=ns(vec2(u.x*.2+vD.z,y*.7-uT*.22));a=(core*1.6+h*.38*(.5+n))*pow(max(1.-y,0.),1.25)*smoothstep(0.,.03,y);c=mix(vC,vec3(1.),core*.45);}
    else if(t<3.5){float d=length(u);float n=ns(u*.16+vD.z+vec2(0.,-uT*.05));a=smoothstep(1.,.2,d+n*.75-.2)*.6;}
    else if(t<4.5){float x=u.x*.5+.5;a=exp(-u.y*u.y*7.)*pow(x,2.2)*smoothstep(1.,.86,x);c=mix(vC,vec3(1.),pow(x,6.)*.7);}
    else {float d=length(u);vec2 q=u*mat2(.8,.6,-.6,.8);float s=pow(max(0.,1.-abs(q.x*q.y)*26.),5.)*pow(max(1.-d,0.),1.6);a=s*1.6+pow(max(1.-d*1.6,0.),3.)*1.4;c=mix(vC,vec3(1.),pow(max(1.-d*2.,0.),1.5));}
    gl_FragColor=vec4(c*a*vD.y*(t>.5&&t<1.5?mix(1.,.55,uNy):1.),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`,`varying float vH;void main(){vU=position.xy;vC=iCol;vD=iDat;vec3 r=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),u=(iDat.x<.5||(iDat.x>1.5&&iDat.x<2.5))?vec3(0.,1.,0.):vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);vec2 k=position.xy*iSc.xy;if(iDat.x>3.5){float c=cos(iSc.z),s=sin(iSc.z);k=vec2(k.x*c-k.y*s,k.x*s+k.y*c);}vec3 p=iPos+r*k.x+u*k.y;vH=p.y;p.y+=hojde(iPos.xz);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,T.AdditiveBlending,6);
  // skiver på gulvet: 0 varsel, 1 chokbølge, 2 klingespor, 3 hvirvel, 4 portal, 5 aura-ring, 6 skygge-nova
  const DV=`uniform vec3 uHero;varying vec2 vF;void main(){vU=position.xy;vC=iCol;vD=iDat;float c=cos(iSc.z),s=sin(iSc.z);vec2 q=position.xy*iSc.x;vec3 p=iPos+vec3(q.x*c-q.y*s,iSc.y*position.x,q.x*s+q.y*c);vF=p.xz;if(uHk>0.)p.y+=hojde(p.xz)+.03;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);if(uHk>0.)gl_Position.z-=.0035*gl_Position.w;}`;
  dd=quads(220,`uniform sampler2D uD;varying vec2 vF;void main(){float d=length(vU),an=atan(vU.y,vU.x),t=vD.x,k=vD.w,a=0.;vec3 c=vC;if(d>1.&&t<7.5)discard;float n=ns(vU*.35+uT*.05),n2=ns(vec2(an*.16+vD.z,d*.5-uT*.2));
    if(t>7.5){float f,e;if(t<8.5){float y=abs(vU.y)/vD.z;if(y>1.)discard;f=step((vU.x+1.)*.5,k);e=max(smoothstep(.72,.95,y),smoothstep(1.-.12*vD.z,1.-.03*vD.z,abs(vU.x)));}
      else if(t<9.5){float w=abs(an)/vD.z;if(d>1.||w>1.)discard;f=step(d,k);e=max(smoothstep(.93,.97,d),smoothstep(1.-.045/max(d,.08)/vD.z,1.-.012/max(d,.08)/vD.z,w));}
      else{if(d>1.||d<vD.z)discard;f=step(d,mix(vD.z,1.,k));e=max(smoothstep(.95,.98,d),smoothstep(vD.z+.03,vD.z+.008,d));}
      a=.1+.2*f*(.5+.9*n)+e*.95;}
    else if(t<.5){a=.07+.13*step(d,k)*(.5+.9*n)+smoothstep(.93,.97,d)*.9*(1.-smoothstep(.985,1.,d));}
    else if(t<1.5){float w=.16*(1.-k)+.02;a=smoothstep(w,0.,abs(d-k*.95))*(1.-k)*2.+smoothstep(max(k,.04),0.,d)*(1.-k)*.45*n;}
    else if(t<2.5){float g=(an+1.55)/3.1;float h=k*1.35;float tr=pow(smoothstep(h-.85,h,g),1.5)*smoothstep(h+.05,h,g)*smoothstep(0.,.12,g)*smoothstep(1.,.88,g);float r=smoothstep(.58-.2*tr,.95,d+n2*.2-.08)*smoothstep(1.,.93,d);float ed=smoothstep(.8,.93,d)*smoothstep(1.,.95,d);a=tr*(r*(.45+n2)+ed*1.6)*(1.-smoothstep(.72,1.,k));c=mix(vC,vec3(1.,.95,1.),ed*tr*.75);}
    else if(t<3.5){float s=an+d*5.-uT*15.;float q=ns(vec2(s/6.2832*2.,d*.5+uT*.1));float r=smoothstep(.3,.85,d)*smoothstep(1.,.88,d);float b=smoothstep(.62,.98,.5+.5*sin(s*2.)*.85+q*.35-.17);a=r*(b*1.2+q*q*.5)*vD.y;c=mix(vC,vec3(1.,.9,1.),b*b*smoothstep(.72,.95,d)*.6);}
    else if(t<4.5){float s=an-d*6.+uT*2.;float q=ns(vec2(s*.3183,d*.6-uT*.12));a=smoothstep(1.,.8,d)*(.35+q*1.1)*smoothstep(-.2,.75,d)+smoothstep(.05,0.,abs(d-.93))*1.2;}
    else if(t<5.5){a=smoothstep(.09,0.,abs(d-.88))*(.7+.6*n2)+smoothstep(.4,.9,d)*.12;}
    else if(t>6.5){float s=an+d*2.4-uT*3.2+vD.z*6.;float q=ns(vec2(s*.3183,d*.8-uT*.1));float r=smoothstep(.05,0.,abs(d-.86+(q-.5)*.26));float g=smoothstep(.3,.95,.5+.5*sin(s*2.));a=r*g*(.25+q*1.2);}
    else {float w=.3*(1.-k)+.05;a=(smoothstep(w,0.,abs(d-k*.9))*(1.2*n2+.4)+smoothstep(max(k,.04),0.,d)*.25)*(1.-k)*2.;}
    if(t>7.5||t<.5)a*=smoothstep(.35,.65,texture2D(uD,vF/(float(textureSize(uD,0).x)/6.)).z);
    gl_FragColor=vec4(c*c*mix(1.,.62,uNy)*a*vD.y+c*mix(0.,.18,uNy)*a*vD.y,1.);if(uNy<.5)gl_FragColor=vec4(c*a*vD.y,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`,DV,T.AdditiveBlending,4,1);
  db=quads(170,`void main(){float d=length(vU);float n=ns(vU*.22+vD.z)*.7+ns(vU*.6+vD.z*3.)*.5;float a=smoothstep(.62,.42,d*.85+n*.55-.12);if(vD.x>.5)a=smoothstep(1.,.1,d)*.75;if(vD.x>1.5){float an=atan(vU.y,vU.x),s=an+d*2.4-uT*3.2+vD.z*6.,q=ns(vec2(s*.3183,d*.8-uT*.1));a=smoothstep(.3,.02,abs(d-.76+(q-.5)*.3))*smoothstep(.05,.8,.5+.5*sin(s*2.+.5))*(.35+q);}gl_FragColor=vec4(vC*(.6+n*.6),a*vD.y);
    #include <colorspace_fragment>
    }`,DV,T.NormalBlending,2,1);
  const pg=new T.BufferGeometry(),P=900;for(const[k,s]of[['position',3],['aC',3],['aS',1]]){const b=new T.BufferAttribute(new Float32Array(P*s),s);b.setUsage(T.DynamicDrawUsage);pg.setAttribute(k,b)}
  part={n:0,g:pg,me:new T.Points(pg,new T.ShaderMaterial({uniforms:{uP:{value:60},uHt:U.uHt,uHk:U.uHk},transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:HJ+`attribute vec3 aC;attribute float aS;varying vec3 vC;uniform float uP;void main(){vC=aC;gl_Position=projectionMatrix*viewMatrix*vec4(position+vec3(0.,hojde(position.xz),0.),1.);gl_PointSize=max(aS*uP,1.5);}`,fragmentShader:`varying vec3 vC;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vC*pow(max(1.-d,0.),1.3)*1.6,1.);
    #include <colorspace_fragment>
    }`})),add(x,y,z,c,s){if(this.n>=P)return;const i=this.n++;pg.attributes.position.array.set([x,y,z],i*3);pg.attributes.aC.array.set(c,i*3);pg.attributes.aS.array[i]=s}};part.me.frustumCulled=false;part.me.renderOrder=7;scene.add(part.me);
  if(window.TING)TING.bind(GFX.inner);if(window.KAEMPE3D)KAEMPE3D.bind(GFX.inner);if(window.BUND)BUND.bind(GFX.inner);if(window.VERDEN3D)VERDEN3D.bind(GFX.inner);if(window.LOOK){LOOK.bind(GFX.inner,PAK);LOOK.on=!DB.opt||DB.opt.look!=='gl'}
  lysKort();
}
/* lyset på gulvet har 6 punkter pr. felt og skifter størrelse med banen */
function lysKort(){for(const t of[lite,liteD])if(t)t.dispose();const S=N*LR;lite=new T.DataTexture(new Uint8Array(S*S*4),S,S);liteD=new T.DataTexture(new Uint8Array(S*S*4),S,S);for(const t of[lite,liteD]){t.magFilter=t.minFilter=T.LinearFilter;t.needsUpdate=true}U.uL.value=lite;U.uD.value=liteD}
const gemM={};function gemMat(g){if(!gemM[g]){gemM[g]=charMat([.4,.4,.5]);gemM[g].color.set(stenC({g}))}return gemM[g]}
function charMat(rim,o={}){const m=new T.MeshStandardMaterial({vertexColors:true});m.userData.u={uRim:{value:new T.Color(...rim)},uTint:{value:new T.Vector4(0,0,0,0)},uFlash:{value:0}};return patch(m,{model:1,...o})}

/* ---------- Bane ---------- */
let rs=1;const rr=()=>(rs=(rs*16807)%2147483647)/2147483647;
function mesher(){const p=[],n=[],u=[];return{q(a,b,c,d,nx,ny,nz,ua,ub,uc,ud){for(const[v,t]of[[a,ua],[b,ub],[c,uc],[a,ua],[c,uc],[d,ud]]){p.push(...v);n.push(nx,ny,nz);u.push(...t)}},
  geo(){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));return g},
  mesh(m){const x=new T.Mesh(this.geo(),m);x.receiveShadow=true;scene.add(x);lvl.push(x);return x}}}
const mtx=(x,y,z,ry=0,s=1,sy=s,rx=0)=>new T.Matrix4().compose(V3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,0,'YXZ')),V3(s,sy,s));
/* en ting som færdig 3D-figur, hvis den er hentet, ellers spillets egen */
const faerdig=n=>window.VERDEN3D&&VERDEN3D.har(n)||window.TING&&TING.har(n);
function tingen(n){const F=faerdig(n);return new T.Mesh(F?F.geo:decode(n),F?F.mat:mProp)}
function inst(name,list,shadow=true,mat=mProp){if(!list.length)return;const F=faerdig(name),m=new T.InstancedMesh(F?F.geo:decode(name),F?F.matI||(F.matI=TING.flade(name)):mat===mProp?mPropI:mat,list.length),c=new T.Color();m.customDepthMaterial=LET.skyggeflade('ting');list.forEach((x,i)=>{m.setMatrixAt(i,x);const k=.8+rr()*.35;m.setColorAt(i,c.setRGB(k*(.97+rr()*.06),k,k*(.97+rr()*.06)))});m.castShadow=shadow;m.receiveShadow=true;m.frustumCulled=false;scene.add(m);lvl.push(m);let cu;m.onBeforeShadow=()=>{m.count=cu.near};m.onAfterShadow=()=>{m.count=cu.all};culls.push(cu={navn:name,m,mats:m.instanceMatrix.array.slice(),cols:m.instanceColor.array.slice(),n:list.length});cullX=1e9;return cu}
/* kun ting nær helten tegnes */
let culls=[],cullX=1e9,cullZ=0;
/* ting tegnes kun, når de kan ses. Billedet er bredt og lavt, så en rund kreds om helten tager meget med uden for skærmen. LUFT: plads til, at helten går, før der ses efter igen, og til skygger, der falder ind i billedet */
const LUFT={gang:2.6,skygge:2.6};let kF,kM,kS;
function kanSes(){if(vr===FILMVR)return null;kF=kF||new T.Frustum();kM=kM||new T.Matrix4();kS=kS||new T.Vector3();kF.setFromProjectionMatrix(kM.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));return kF.planes.slice(0,4)}
function cull(){if(Math.hypot(hx-cullX,hz-cullZ)<1.5)return;cullX=hx;cullZ=hz;const P=kanSes();for(const c of culls){const g=c.m.geometry;if(!g.boundingSphere)g.computeBoundingSphere();const bs=g.boundingSphere;const a=c.m.instanceMatrix.array,b=c.m.instanceColor.array;let n=0;for(let w=0;w<2;w++){for(let i=0;i<c.n;i++){const k=i*16,y=c.mats[k+13],r=y<-1?vr+4:vr,d=Math.hypot(c.mats[k+12]-hx,c.mats[k+14]-hz),nr=d<14.5&&y>-1;if(d>r||nr!==(w===0))continue;if(P){const M=c.mats,o=bs.center,q=bs.radius*Math.sqrt(Math.max(M[k]*M[k]+M[k+1]*M[k+1]+M[k+2]*M[k+2],M[k+4]*M[k+4]+M[k+5]*M[k+5]+M[k+6]*M[k+6],M[k+8]*M[k+8]+M[k+9]*M[k+9]+M[k+10]*M[k+10]))+LUFT.gang+(nr?LUFT.skygge:0);kS.set(M[k]*o.x+M[k+4]*o.y+M[k+8]*o.z+M[k+12],M[k+1]*o.x+M[k+5]*o.y+M[k+9]*o.z+M[k+13],M[k+2]*o.x+M[k+6]*o.y+M[k+10]*o.z+M[k+14]);if(P[0].distanceToPoint(kS)<-q||P[1].distanceToPoint(kS)<-q||P[2].distanceToPoint(kS)<-q||P[3].distanceToPoint(kS)<-q)continue}for(let j=0;j<16;j++)a[n*16+j]=c.mats[k+j];b[n*3]=c.cols[i*3];b[n*3+1]=c.cols[i*3+1];b[n*3+2]=c.cols[i*3+2];n++}if(!w)c.near=n}c.m.count=c.all=n;c.m.visible=n>0;c.m.instanceMatrix.needsUpdate=c.m.instanceColor.needsUpdate=true}}
/* små ting lavet i koden: kæder og stenskærver */
function plain(g,col,mat){const n=g.attributes.position.count,c=new Float32Array(n*3),m=new Uint8Array(n*4);for(let i=0;i<n;i++){c.set(col,i*3);m.set(mat,i*4)}g.setAttribute('color',new T.BufferAttribute(c,3));g.setAttribute('aMat',new T.BufferAttribute(m,4,true));g.deleteAttribute('uv');return g}
function merge(gs){const p=[],n=[],ix=[];let o=0;for(const g of gs){p.push(...g.attributes.position.array);n.push(...g.attributes.normal.array);const c=g.attributes.position.count;if(g.index)for(const i of g.index.array)ix.push(i+o);else for(let i=0;i<c;i++)ix.push(i+o);o+=c}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(p.length/3*2),2));g.setIndex(ix);return g}
/* flere dele i hver sin farve bliver til én ting */
function kit(P){const L=P.map(([g,c,m])=>{const q=merge([g]);return plain(q,c,m||[215,0,0,0])}),p=[],n=[],c=[],a=[],ix=[];let o=0;for(const g of L){p.push(...g.attributes.position.array);n.push(...g.attributes.normal.array);c.push(...g.attributes.color.array);a.push(...g.attributes.aMat.array);for(const i of g.index.array)ix.push(i+o);o+=g.attributes.position.count}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setAttribute('aMat',new T.BufferAttribute(new Uint8Array(a),4,true));g.setIndex(ix);return g}
/* rund ting med profil: [højde, radius] nedefra */
function turned(pr,seg=11){const h=pr[pr.length-1][0],g=new T.CylinderGeometry(1,1,h,seg,pr.length+1),a=g.attributes.position,f=y=>{for(let i=1;i<pr.length;i++)if(y<=pr[i][0]+1e-4){const k=(y-pr[i-1][0])/(pr[i][0]-pr[i-1][0]);return pr[i-1][1]+(pr[i][1]-pr[i-1][1])*k}return pr[pr.length-1][1]};g.translate(0,h/2,0);for(let i=0;i<a.count;i++){const q=Math.max(0,f(a.getY(i)));a.setX(i,a.getX(i)*q);a.setZ(i,a.getZ(i)*q)}g.computeVertexNormals();return g}
const box=(w,h,d,x=0,y=0,z=0)=>new T.BoxGeometry(w,h,d).translate(x,y,z);
function wares(){if(geo.kasse)return;let q=77;const r=(a=0,b=1)=>a+(b-a)*(q=(q*16807)%2147483647)/2147483647,wood=[.15,.085,.042],dark=[.075,.043,.024],iron=[.05,.052,.06];
  {const P=[[box(.6,.56,.6,0,.3,0),wood]];for(const y of[.05,.55])for(const[a,b]of[[0,.29],[0,-.29],[.29,0],[-.29,0]])P.push([box(a?.09:.67,.1,a?.67:.09,a,y,b),dark]);for(const a of[-.29,.29])for(const b of[-.29,.29])P.push([box(.1,.5,.1,a,.3,b),dark]);for(const y of[.2,.4])P.push([box(.615,.012,.615,0,y,0),[.03,.018,.01]]);P.push([box(.5,.03,.07,0,.6,0).rotateY(.7),dark]);geo.kasse=kit(P)}
  {const b=t=>.3+.075*Math.sin(Math.PI*t),pr=[0,.2,.4,.6,.8,1].map(t=>[t*.82,b(t)]);geo.toende=kit([[turned(pr,9),wood],...[.08,.26,.56,.74].map(y=>[new T.CylinderGeometry(b(y/.82)+.014,b(y/.82)+.014,.055,9,1,true).translate(0,y,0),iron,[110,190,0,0]]),[new T.CylinderGeometry(.27,.27,.02,9).translate(0,.815,0),dark]])}
  // en robåd: skroget er en kasse, der er spids i enderne og løfter sig dér. Den indvendige side er den samme, bare vendt
  {const skrog=(b,l,y0,y1,ind)=>{const g=new T.BoxGeometry(b,y1-y0,l,2,2,8).toNonIndexed(),P=g.attributes.position,u=[];for(let i=0;i<P.count;i+=3){let top=1;for(let k=0;k<3;k++)if(P.getY(i+k)<(y1-y0)/2-.001)top=0;if(top)continue;for(const k of ind?[0,2,1]:[0,1,2]){const x=P.getX(i+k),y=P.getY(i+k)/(y1-y0)+.5,z=P.getZ(i+k)/l*2,w=Math.pow(Math.max(0,1-Math.pow(Math.abs(z),2.6)),.7)*(.62+.38*y);u.push(x*w,y0+y*(y1-y0)+z*z*.2,z*l/2)}}const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(u,3));q.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(u.length/3*2),2));q.computeVertexNormals();return q};
    geo.baad=kit([[skrog(1.12,2.9,0,.5),[.12,.075,.042]],[skrog(.98,2.72,.09,.5,1),[.07,.045,.028]],...[-.62,.1,.78].map(z=>[box(.86-Math.abs(z)*.2,.05,.2,0,.4,z),[.15,.1,.06]]),[box(.05,.05,1.9).rotateY(.25).translate(.1,.47,.1),[.17,.12,.075]],[box(.16,.03,.36).rotateY(.25).translate(-.14,.47,-.94),[.17,.12,.075]]])}
  geo.krukke=kit([[turned([[0,.15],[.12,.24],[.27,.29],[.42,.24],[.5,.12],[.55,.11],[.6,.16],[.61,.02]],9),[.2,.092,.05],[170,0,0,0]],[new T.CylinderGeometry(.292,.292,.05,9,1,true).translate(0,.28,0),[.05,.045,.05],[190,0,0,0]],[new T.TorusGeometry(.07,.018,4,8,3.6).rotateZ(-1.8).translate(.19,.46,0),[.17,.08,.045]],[new T.TorusGeometry(.07,.018,4,8,3.6).rotateZ(1.34).translate(-.19,.46,0),[.17,.08,.045]]]);
  geo.saek=kit([[turned([[0,.24],[.08,.31],[.24,.29],[.38,.19],[.44,.07],[.5,.1],[.54,.13],[.55,.01]],8),[.17,.13,.085],[250,0,0,0]],[new T.TorusGeometry(.085,.02,4,9).rotateX(Math.PI/2).translate(0,.445,0),[.09,.06,.03]]]);
  geo.grav=kit([[box(.62,.12,.3,0,.05,0),[.12,.122,.13]],[box(.5,.62,.13,0,.4,0),[.17,.172,.18]],[new T.CylinderGeometry(.25,.25,.13,12,1,false,-Math.PI/2,Math.PI).rotateX(-Math.PI/2).rotateY(Math.PI).translate(0,.7,0),[.17,.172,.18]],[box(.06,.3,.02,0,.55,.07),[.06,.062,.07]],[box(.2,.06,.02,0,.6,.07),[.06,.062,.07]]]);
  geo.kors=kit([[box(.46,.14,.3,0,.06,0),[.12,.122,.13]],[box(.15,1.15,.13,0,.65,0),[.16,.162,.17]],[box(.62,.15,.12,0,.86,0),[.16,.162,.17]]]);
  const tree=(sd,H0)=>{q=sd;const P=[],Y=V3(0,1,0),go=(at,dir,len,rad,d)=>{const e=at.clone().addScaledVector(dir,len),g=new T.CylinderGeometry(rad*.62,rad,len,d>1?6:4,1,true).translate(0,len/2,0).applyQuaternion(new T.Quaternion().setFromUnitVectors(Y,dir)).translate(at.x,at.y,at.z);P.push([g,d>1?[.062,.05,.042]:[.045,.038,.036],[240,0,0,0]]);if(!d)return;const n=d>1?3:2,o=r(0,6);for(let i=0;i<n;i++){const a=o+i/n*TAU+r(-.5,.5),t=r(.45,.95),nd=dir.clone().multiplyScalar(1-t*.55).add(V3(Math.cos(a)*t,r(.0,.35),Math.sin(a)*t)).normalize();go(e,nd,len*r(.55,.8),rad*.6,d-1)}};
    go(V3(0,-.05,0),V3(r(-.12,.12),1,r(-.12,.12)).normalize(),H0,.2,3);for(let i=0;i<4;i++){const a=i*1.6+r(0,.6),g=new T.ConeGeometry(.08,.62,4).rotateZ(-1.9).rotateY(-a).translate(Math.cos(a)*.22,.07,Math.sin(a)*.22);P.push([g,[.05,.042,.036],[240,0,0,0]])}return kit(P)};
  if(window.LANDTING)LANDTING.lav({T,geo,kit,box,turned,V3,merge});
  geo.trae=tree(31,1.25);geo.trae2=tree(907,1.5);
  const rock=(sd,s,f)=>{q=sd;const g=new T.IcosahedronGeometry(s,1),a=g.attributes.position,m={};for(let i=0;i<a.count;i++){const k=[a.getX(i),a.getY(i),a.getZ(i)].map(v=>v.toFixed(2)).join();const t=m[k]=m[k]||r(.72,1.16);a.setXYZ(i,a.getX(i)*t,a.getY(i)*t*f,a.getZ(i)*t)}g.computeVertexNormals();return g.translate(0,s*f*.45,0)};
  geo.sten=kit([[rock(5,.52,.85),[.105,.105,.112],[235,0,0,0]],[rock(9,.24,.7).translate(.55,0,.2),[.1,.1,.106],[235,0,0,0]]]);geo.sten2=kit([[rock(17,.34,.7),[.11,.108,.112],[235,0,0,0]],[rock(23,.2,.8).translate(-.4,0,.1),[.1,.1,.105],[235,0,0,0]],[rock(29,.13,.8).translate(.2,0,.4),[.1,.1,.105],[235,0,0,0]]]);
  {q=3;const P=[];for(let i=0;i<9;i++){const h=r(.16,.42),a=r(0,6);P.push([new T.ConeGeometry(.02,h,3,1,true).translate(0,h/2,0).rotateZ(r(-.55,.55)).rotateY(a).translate(r(-.2,.2),0,r(-.2,.2)),i%3?[.095,.085,.036]:[.06,.072,.03],[250,0,0,0]])}geo.graes=kit(P)}
  {q=19;const P=[[box(.12,1.75,.12,-.85,.87,0),dark],[box(.12,1.75,.12,.85,.87,0),dark],[box(1.75,.95,.07,0,1.12,0),wood],[box(1.95,.1,.2,0,1.66,0),dark]];for(const[x,y,w,h,c]of[[-.5,1.25,.36,.46,[.5,.43,.3]],[-.02,1.1,.4,.52,[.55,.48,.34]],[.47,1.28,.34,.4,[.46,.4,.28]],[.52,.86,.3,.26,[.52,.45,.32]]])P.push([box(w,h,.02).rotateZ(r(-.08,.08)).translate(x,y,.05),c,[245,0,0,0]],[box(.05,.05,.03,x,y+h/2-.04,.07),[.4,.05,.04]]);geo.tavle=kit(P)}
  {q=8;const P=[];for(let i=0;i<5;i++){const h=r(.1,.3),x=r(-.25,.25),z=r(-.25,.25);P.push([new T.CylinderGeometry(.018,.026,h,5).translate(x,h/2,z),[.12,.13,.13]],[new T.SphereGeometry(r(.06,.11),7,4,0,TAU,0,1.6).translate(x,h-.01,z),[.03,.2,.24],[120,0,150,0]])}geo.svamp=kit(P)}
  geo.bjaelke=kit([[box(.16,.16,2.3,0,.12,0).rotateX(.05),[.03,.026,.024],[245,0,0,0]],[box(.13,.13,1.5,.35,.1,.2).rotateY(.6),[.036,.03,.026],[245,0,0,0]],[box(.12,.9,.12,-.45,.4,-.5).rotateZ(.12),[.033,.028,.025],[245,0,0,0]]]);
  {const P=[];for(let i=0;i<9;i++){const a=i/9*TAU;P.push([box(.34,.5,.2,0,.25,.52).rotateY(a),[.14,.142,.15],[225,0,0,0]])}P.push([new T.CylinderGeometry(.44,.44,.02,12).translate(0,.3,0),[.005,.03,.035],[30,0,0,0]],[box(.09,1.5,.09,.62,.75,0),dark],[box(.09,1.5,.09,-.62,.75,0),dark],[box(1.5,.09,.1,0,1.5,0),dark],[new T.CylinderGeometry(.09,.09,.8,7).rotateZ(Math.PI/2).translate(0,1.3,0),wood]);geo.broend=kit(P)}
  // klostrets inventar
  geo.bord=kit([[box(2.75,.09,.82,0,.62,0),wood],[box(2.8,.04,.1,0,.6,.39),dark],[box(2.8,.04,.1,0,.6,-.39),dark],...[-1.1,1.1].flatMap(x=>[[box(.13,.58,.62,x,.29,0),dark],[box(.2,.07,.8,x,.04,0),dark]]),[box(2.2,.08,.1,0,.2,0),dark],[turned([[0,.09],[.05,.05],[.2,.06],[.22,.01]],7).translate(-.6,.665,.1),[.1,.1,.11],[110,190,0,0]],[new T.CylinderGeometry(.14,.1,.05,8).translate(.5,.69,-.1),[.15,.09,.05]],[box(.3,.05,.22,1,.69,.12).rotateY(.05),[.09,.03,.03]]]);
  geo.alter=kit([[box(2,.16,1,0,.08,0),[.13,.132,.14]],[box(1.7,.72,.72,0,.5,0),[.16,.162,.172]],[box(1.95,.12,.9,0,.92,0),[.19,.192,.2]],[box(.62,.02,.92,0,.985,0),[.16,.02,.03],[245,0,0,0]],[box(.62,.5,.02,0,.74,.455),[.16,.02,.03],[245,0,0,0]],[box(.05,.34,.01,0,.78,.468),[.5,.34,.1],[90,220,0,0]],[box(.2,.05,.01,0,.84,.468),[.5,.34,.1],[90,220,0,0]],...[-.72,.72].map(x=>[turned([[0,.07],[.03,.03],[.22,.03],[.24,.06],[.25,.045],[.42,.045],[.43,.01]],7).translate(x,.98,0),[.32,.28,.2]])]);
  {q=44;const P=[[box(.98,1.9,.1,0,.95,-.2),dark],[box(.08,1.95,.46,-.47,.97,0),dark],[box(.08,1.95,.46,.47,.97,0),dark]];for(let k=0;k<5;k++){const y=.06+k*.46;P.push([box(.92,.06,.44,0,y,0),wood]);if(k<4)for(let x=-.4;x<.34;){const w=r(.05,.11),h=r(.22,.36);if(r()<.82)P.push([box(w*.9,h,.26,x+w/2,y+.03+h/2,.03).rotateZ(r()<.12?.06:0),[[.13,.03,.03],[.05,.07,.1],[.12,.085,.04],[.05,.08,.05],[.09,.07,.09]][r(0,5)|0]]);x+=w}}geo.reol=kit(P)}
  {const br=[.3,.19,.075],mt=[100,215,0,0],B=[[turned([[0,1.3],[.1,1.22],[.35,1.02],[.8,.86],[1.25,.76],[1.5,.6],[1.66,.3],[1.7,.02]],20),br,mt],...[[.13,1.215,.05],[.42,1.0,.05],[1.28,.755,.05]].map(([y,a,h])=>[new T.CylinderGeometry(a+.02,a+.035,h,20,1,true).translate(0,y,0),[.42,.28,.11],mt]),[new T.TorusGeometry(.17,.055,6,12).translate(0,1.84,0),br,mt],[box(.035,.85,.02,.86,.5,.5).rotateZ(.25),[.01,.008,.006],[250,0,0,0]],[box(.03,.5,.02,.7,.95,.47).rotateZ(-.3),[.01,.008,.006],[250,0,0,0]]];geo.klokke=kit(B.map(([g,c,m])=>[g.clone().rotateZ(-.34).translate(0,.36,0),c,m]))}
  {q=51;const st=new T.CylinderGeometry(.17,.3,1.75,6,4),a=st.attributes.position;for(let i=0;i<a.count;i++){const t=.86+.24*Math.abs(Math.sin(a.getY(i)*5+Math.atan2(a.getZ(i),a.getX(i))*2));a.setX(i,a.getX(i)*t);a.setZ(i,a.getZ(i)*t)}st.computeVertexNormals();const P=[[st.translate(0,.85,0),[.075,.07,.09],[230,0,0,0]]];for(let i=0;i<5;i++)P.push([box(r(.1,.22),.035,.03,0,.4+i*.25,.25-i*.022).rotateZ(r(-.5,.5)*.4).rotateY(.75),[.42,.12,.9],[90,0,235,0]]);for(let i=0;i<4;i++)P.push([box(.035,r(.1,.2),.03,r(-.09,.09),.45+i*.28,.25-i*.022).rotateY(.75),[.42,.12,.9],[90,0,235,0]]);geo.hvisk=kit(P)}
  {q=13;const P=[[new T.CylinderGeometry(.34,.4,.1,9).translate(0,.05,0),[.1,.1,.11]]];for(const[x,z,h]of[[0,0,.75],[.18,.08,.5],[-.17,.1,.58],[.03,-.19,.42],[-.1,-.16,.3]])P.push([new T.CylinderGeometry(.05,.065,h,7).translate(x,.1+h/2,z),[.022,.018,.026],[120,0,0,0]],[new T.ConeGeometry(.032,.16,6).translate(x,.2+h,z),[.55,.1,1],[60,0,255,0]]);geo.sortlys=kit(P)}
  // ladede tønder og krukker, revnede mure og fælder (omgivelser.js)
  {const b=t=>.3+.075*Math.sin(Math.PI*t),pr=[0,.2,.4,.6,.8,1].map(t=>[t*.82,b(t)]),hoop=(y,h,c,m)=>[new T.CylinderGeometry(b(y/.82)+.016,b(y/.82)+.016,h,10,1,true).translate(0,y,0),c,m];
    geo.krudt=kit([[turned(pr,10),[.2,.028,.02]],...[.08,.74].map(y=>hoop(y,.07,iron,[110,190,0,0])),hoop(.41,.1,[1,.38,.06],[120,0,150,0]),[new T.CylinderGeometry(.27,.27,.02,9).translate(0,.815,0),dark],[new T.CylinderGeometry(.02,.03,.16,5).rotateZ(.3).translate(.02,.88,0),[.5,.4,.25]],[new T.SphereGeometry(.035,5,4).translate(-.01,.97,0),[1,.6,.15],[60,0,255,0]]]);
    geo.gift=kit([[turned([[0,.17],[.12,.27],[.3,.33],[.46,.27],[.56,.14],[.62,.13],[.68,.18]],10),[.09,.1,.06],[170,0,0,0]],[new T.CylinderGeometry(.336,.336,.09,10,1,true).translate(0,.29,0),[.35,1,.15],[120,0,170,0]],[new T.SphereGeometry(.15,8,5,0,TAU,0,1.6).translate(0,.63,0),[.3,.95,.12],[60,0,220,0]]]);
    const krystal=(c,n,sd)=>{q=sd;const P=[];for(let i=0;i<n;i++){const a=i/n*TAU+r(0,.5),h=r(.34,.62)*(i?1:1.25),w=i?.2:0;P.push([new T.ConeGeometry(r(.07,.11),h,5).translate(0,h/2,0).rotateZ(i?-.42:0).rotateY(-a).translate(Math.cos(a)*w*.6,.3,Math.sin(a)*w*.6),c,[40,30,150,0]])}return P};
    geo.frost=kit([[turned([[0,.2],[.1,.25],[.3,.31],[.36,.33],[.4,.28]],8),[.12,.14,.17],[190,0,0,0]],...krystal([.1,.42,.75],6,19)]);
    geo.lyn=kit([[turned([[0,.22],[.06,.26],[.1,.18],[.3,.2],[.36,.28],[.42,.26]],8),[.1,.09,.13],[110,200,0,0]],...krystal([.26,.2,.95],4,43),[new T.TorusGeometry(.3,.025,5,14).rotateX(Math.PI/2).translate(0,.5,0),[.32,.28,.4],[90,230,0,0]]]);
    q=61;const M=[];for(let j=0;j<5;j++)for(let i=0;i<5;i++){const h=.42,x=(i-2+(j%2?.25:-.05))*.6;if(Math.abs(x)>1.42||j===4&&(i===1||i===3)||j===3&&i===4)continue;const g=.14+r(-.03,.035);M.push([box(.57,h-.03,r(.46,.56)).rotateY(r(-.05,.05)).rotateZ(r(-.03,.03)).translate(x,.2+j*h,r(-.03,.03)),[g,g*1.01,g*1.06],[225,0,0,0]])}
    for(const[x,y,a]of[[-.5,.7,.5],[-.3,1.05,-.4],[.35,.55,.7],[.5,.95,-.3],[.1,.35,1.1]])M.push([box(.022,.5,.6,x,y,0).rotateZ(a*.12),[.5,.16,.04],[200,0,30,0]]);geo.mur=kit(M);
    const jern=[.07,.072,.08],G0=[[box(1.7,.05,1.7,0,.012,0),jern,[130,170,0,0]],[box(1.84,.07,.12,0,.02,.88),iron,[110,190,0,0]],[box(1.84,.07,.12,0,.02,-.88),iron,[110,190,0,0]],[box(.12,.07,1.84,.88,.02,0),iron,[110,190,0,0]],[box(.12,.07,1.84,-.88,.02,0),iron,[110,190,0,0]]],S=[];
    for(let i=-1.5;i<2;i++)for(let j=-1.5;j<2;j++){G0.push([new T.CylinderGeometry(.075,.075,.012,7).translate(i*.42,.042,j*.42),[.006,.006,.008],[250,0,0,0]]);S.push([new T.ConeGeometry(.055,.95,5).translate(i*.42,.47,j*.42),[.3,.31,.34],[70,230,0,0]])}geo.plade=kit(G0);geo.pigge=kit(S);
    q=23;const Z=[];for(let i=0;i<13;i++){const a=i*2.4,d=.95*Math.sqrt((i+.5)/13),h=r(.6,1.15);Z.push([new T.ConeGeometry(r(.06,.1),h,5).translate(0,h/2,0).rotateZ(r(.15,.6)).rotateY(-a).translate(Math.cos(a)*d,0,Math.sin(a)*d),[.05,.04,.028],[240,0,0,0]])}geo.roedder=kit(Z);
    geo.mund=kit([[box(.3,.62,.72,0,.62,0),[.13,.132,.14],[215,0,0,0]],[box(.06,.34,.4,.15,.62,0),[.02,.008,.004],[250,0,0,0]],[box(.12,.09,.78,.12,.98,0),[.16,.162,.17]],[box(.05,.1,.12,.17,.87,.17).rotateX(.0),[1,.4,.08],[60,0,220,0]],[box(.05,.1,.12,.17,.87,-.17),[1,.4,.08],[60,0,220,0]]]);
    q=37;const SP=[],gren=(x,y,a,l,w,d)=>{for(let i=0;i<4;i++){const u=x+Math.cos(a)*l/2,v=y+Math.sin(a)*l/2;SP.push([box(l*1.1,w,.03).rotateZ(a).translate(u,v,.012),i%2?[.01,.012,.013]:[.05,.2,.16],i%2?[250,0,0,0]:[150,0,60,0]]);x+=Math.cos(a)*l;y+=Math.sin(a)*l;a+=r(-.75,.75);l*=.86;if(d&&i===1)gren(x,y,a+r(.6,1.1)*(r()<.5?-1:1),l,w*.7,d-1)}};
    for(const a of[1.2,2.2,.35,3,-.4,3.7])gren(r(-.12,.12),.9,a,.26,.05,1);for(let i=0;i<6;i++)SP.push([new T.IcosahedronGeometry(r(.05,.11),0).translate(r(-.7,.7),.05,r(.08,.3)),[.12,.12,.13],[230,0,0,0]]);geo.spraekke=kit(SP);
    geo.kryds=kit([[box(1.35,.05,.2,0,.03,0).rotateY(.8),[.42,.05,.03],[220,0,0,0]],[box(1.35,.05,.2,0,.045,0).rotateY(-.75),[.36,.045,.028],[220,0,0,0]],[new T.CylinderGeometry(.5,.78,.08,9).translate(0,-.01,0),[.075,.055,.038],[245,0,0,0]]]);
    q=71;const E=[];for(let i=0;i<8;i++){const a=i/8*TAU+r(0,.3),s=r(.14,.24);E.push([new T.IcosahedronGeometry(s,0).scale(1,.75,1).translate(Math.cos(a)*.62,s*.25,Math.sin(a)*.62),[.07,.055,.05],[230,0,0,0]])}geo.gejser=kit(E)}
  geo.torn=kit([[new T.ConeGeometry(.085,1,5,4).translate(0,.5,0),[.86,.84,.74],[120,0,0,0]]]);{const q=geo.torn.attributes.position;for(let i=0;i<q.count;i++){const h=q.getY(i);q.setX(i,q.getX(i)+h*h*.22)}geo.torn.computeVertexNormals()}
  geo.skaar=kit([[new T.TetrahedronGeometry(.11,0).scale(1,.45,1.3),[.5,.5,.5],[220,0,0,0]]]);
}
/* svage broer: hver flise er sin egen sten, så den kan ryste, falde og komme igen */
let fliser=null;const fD={m:new T.Matrix4(),q:new T.Quaternion(),e:new T.Euler(),p:V3(0,0,0),s:V3(1,1,1)};
function svagBro(G){const M=mesher(),k=.475,u=(x,z)=>[(x+.5)/4,(z+.5)/4],P=(x,y,z)=>[x,y,z];M.q(P(-k,0,k),P(k,0,k),P(k,0,-k),P(-k,0,-k),0,1,0,u(-k,k),u(k,k),u(k,-k),u(-k,-k));
  for(const[a,b,nx,nz]of[[[-k,k],[k,k],0,1],[[k,k],[k,-k],1,0],[[k,-k],[-k,-k],0,-1],[[-k,-k],[-k,k],-1,0]])M.q(P(a[0]*.8,-.42,a[1]*.8),P(b[0]*.8,-.42,b[1]*.8),P(b[0],0,b[1]),P(a[0],0,a[1]),nx,0,nz,[0,0],[.25,0],[.25,.12],[0,.12]);
  const g=M.geo(),n=G.svag.size,m=new T.InstancedMesh(g,mFloor,n);m.frustumCulled=false;m.castShadow=m.receiveShadow=true;scene.add(m);lvl.push(m);fliser={m,G,l:[]};for(const b of G.omg.broer)for(const[x,y]of b.celler)fliser.l.push({b,x,y,s:(x*7+y*13)%5/5});tegnFliser(0)}
function tegnFliser(t){if(!fliser||fliser.G!==level)return;const D=fD;fliser.l.forEach((f,i)=>{const b=f.b,ry=b.st===1?1:0,w=b.st===2?Math.max(0,b.fald-f.s*.28):0,op=b.st===3?Math.pow(b.t/.6,2)*2.4*(.6+f.s):0,h=.02*Math.sin(t*1.3+f.s*9);
    D.p.set(f.x+.5+ry*Math.sin(t*47+f.s*30)*.03,-6*w*w-op-.03+h*(b.st?0:1)-ry*f.s*.09,f.y+.5+ry*Math.cos(t*41+f.s*20)*.03);D.q.setFromEuler(D.e.set(w*(f.s-.4)*2.4+ry*Math.sin(t*33+f.s*9)*.04,0,w*(.6-f.s)*2));D.s.setScalar(b.st===2&&D.p.y<-13?0:1);fliser.m.setMatrixAt(i,D.m.compose(D.p,D.q,D.s))});fliser.m.instanceMatrix.needsUpdate=true}
/* skjuler én af de mange ens ting i banen */
function vaek(c,i){c.mats[i*16+12]=1e6;cullX=1e9}
const skjul=o=>{if(o._c)vaek(o._c,o._i)};
function gelaender(x,y){let n=0;for(const c of culls)if(/^(rail|railb|post|raekke|pael)$/.test(c.navn))for(let i=0;i<c.n;i++){const k=i*16;if(Math.abs(c.mats[k+12]-x)<.8&&Math.abs(c.mats[k+14]-y)<.8&&Math.abs(c.mats[k+13])<.5){vaek(c,i);n++}}if(n)stumper(x,.5,y,9,[.2,.2,.21],1.4)}
function stumper(x,y,z,n,col,v0=1,stor=1){for(let i=0;i<n;i++){if(shards.length>89)shards.shift();const a=Math.random()*TAU,v=v0*(.6+Math.random()*2.2);shards.push({x:x+Math.random()*.4-.2,y:y+Math.random()*.5,z:z+Math.random()*.4-.2,vx:Math.cos(a)*v,vz:Math.sin(a)*v,vy:1.4+Math.random()*2.6,r:[Math.random()*6,Math.random()*6,0],w:(Math.random()-.5)*14,s:(.8+Math.random()*1.5)*stor,l:1,k:1,c:col.map(q=>q*(.7+Math.random()*.6)),t:7})}}
let pust=[];const stoev=(x,y,r)=>{if(pust.length>40)pust.shift();pust.push({x,y,r,l:1,s:Math.random()*9})};
function brag(o,l,a){for(let i=.4;i<l;i+=.8)stumper(o.x+Math.cos(a)*i,.2,o.y+Math.sin(a)*i,o.mur?8:6,[.2,.2,.215],1,1.7)}
/* holder et stykke, der kan flytte sig, i live, så længe man er i nærheden */
function stykke(o,navn,t,sk=1){let c=chars.get(o);if(!c){const g=new T.Group(),m=tingen(navn);m.castShadow=m.receiveShadow=true;m.scale.setScalar(sk);g.add(m);scene.add(g);c={g,m};chars.set(o,c)}c.seen=t;return c}
const aks=V3(0,0,0);
function omgivelser(G,t,dt,light){const O=G.omg;if(!O)return;const naer=(o,m=2)=>Math.hypot(o.x-hx,o.y-hz)<vr+m;
  for(const p of pust){p.l-=dt*1.1;if(p.l>0){const k=1-p.l;bb.add(p.x,.35+k*.7,p.y,p.r*(.9+k*1.5),p.r*(.7+k),[.34,.3,.27],3,.75*p.l,p.s)}}pust=pust.filter(p=>p.l>0);
  for(const o of G.pots){const L=OMGIV.spraeng[o.k];if(!L||o.gone||!naer(o))continue;const w=.8+.2*Math.sin(t*3+o.x);dd.add(o.x,.03,o.y,.62,0,L.c,5,.5*w,o.x);bb.add(o.x,.55,o.y,.8,.8,L.c,1,.3*w);if(Math.random()<.06)part.add(o.x+Math.random()*.5-.25,.5+Math.random()*.7,o.y+Math.random()*.5-.25,L.c,.06)}
  for(const o of O.rul){const c=stykke(o,o.k,t),L=OMGIV.spraeng[o.k],q=1-o.t/.62;c.m.position.set(0,-.4,0);if(!c.i){c.i=new T.Group();c.g.add(c.i);c.i.add(c.m);c.m.rotation.set(0,0,0)}
    c.g.position.set(o.x,o.v>5?.34:.4,o.y);c.g.rotation.y=-o.a;if(o.v>5){c.m.rotation.x=0;c.i.rotation.set(Math.PI/2,0,0);c.m.rotation.y=-o.rul}else c.i.rotation.set(Math.sin(t*50)*.08,0,Math.sin(t*43)*.1);
    dd.add(o.x,.05,o.y,L.r,0,L.c,5,.45+.3*q,1);dd.add(o.x,.06,o.y,L.r,0,L.c,4,.35,1);bb.add(o.x,.5,o.y,1.2+q,1.2+q,L.c,1,.6+q*.7);bb.add(o.x-Math.cos(o.a)*.2,.75,o.y-Math.sin(o.a)*.2,.3,.6,o.k==='krudt'?[1,.6,.2]:L.c,0,1.2,t);light(o.x,.9,o.y,L.lc,4+q*5);part.add(o.x+Math.random()*.4-.2,.6+Math.random()*.4,o.y+Math.random()*.4-.2,L.c,.1)}
  for(const o of O.vaelt){if(o.f===2||!naer(o,4))continue;
    if(o.k==='vaeg'){const c=stykke(o,'spraekke',t);c.g.position.set(o.x+(o.ryst>0?Math.sin(t*70)*.02:0),0,o.y);c.g.rotation.y=o.v?0:Math.PI/2;const w=.6+.4*Math.sin(t*1.7+o.x),k=o.liv<2?2:1,nx=o.v?0:.15,ny=o.v?.15:0;bb.add(o.x+nx,.9,o.y+ny,1.1,1.5,[.35,.85,.7],1,.16*w*k);if(Math.random()<.05*k)part.add(o.x+nx+(Math.random()-.5)*(o.v?1.4:.1),Math.random()*1.6,o.y+ny+(Math.random()-.5)*(o.v?.1:1.4),[.4,.9,.75],.06);continue}
    const c=stykke(o,o.mur?'mur':'pillar',t,o.mur?1:.98),ry=o.ryst>0?Math.sin(t*70)*.03:0;
    c.g.position.set(o.x+ry,0,o.y);if(o.f){const q=1-o.t/o.m;aks.set(Math.sin(o.fa),0,-Math.cos(o.fa));c.g.quaternion.setFromAxisAngle(aks,Math.PI/2*q*q*q+ry*.5)}else c.g.quaternion.identity();c.m.rotation.y=o.mur?o.a===0?Math.PI/2:0:0;
    const w=.75+.25*Math.sin(t*2+o.x),k=o.liv<2?1.5:1;if(o.mur){dd.add(o.x,.03,o.y,1.7,0,[1,.5,.15],8,.5*w*k,.5/1.7,0,o.a?0:Math.PI/2)}else{dd.add(o.x,.03,o.y,.85,0,[1,.5,.15],5,.5*w*k,o.x);bb.add(o.x,.35,o.y,.8,.7,[1,.45,.12],1,.32*w*k)}if(Math.random()<.05*k)part.add(o.x+Math.random()*.8-.4,Math.random()*2,o.y+Math.random()*.8-.4,[.6,.5,.4],.06)}
  for(const o of O.brokker)if(naer(o)){const c=stykke(o,'rubble',t,o.s);c.g.position.set(o.x,0,o.y);c.g.rotation.y=o.r}
  for(const f of O.faelder){if(!naer(f))continue;const K=OMGIV[f.k];if(f.k==='pigge'){const c=stykke(f,'plade',t);c.g.position.set(f.x,0,f.y);if(!c.p){c.p=new T.Mesh(decode('pigge'),mProp);c.p.castShadow=true;c.g.add(c.p)}const m=f.st===2?Math.min(1,(K.oppe-f.t)*14)*Math.min(1,f.t*6):f.st===1?.12:0;c.p.position.y=-1+m;c.p.visible=m>0}
    else if(f.k==='roedder'){const c=stykke(f,'roedder',t),m=f.st===2?Math.min(1,(K.oppe-f.t)*9)*Math.min(1,f.t*3):f.st===1?.2:.1;c.g.position.set(f.x,-.02,f.y);c.g.scale.set(1.1,Math.max(.05,m*1.1),1.1);dd.add(f.x,.03,f.y,K.r,0,[.35,.7,.12],5,.3,f.x);if(Math.random()<.08)part.add(f.x+Math.random()*1.6-.8,Math.random()*.6,f.y+Math.random()*1.6-.8,[.4,.8,.15],.06)}
    else if(f.k==='gejser'){const c=stykke(f,'gejser',t);c.g.position.set(f.x,0,f.y);const h=f.st===1?1-f.t/K.varsel:f.st===2?1:.25;dd.add(f.x,.04,f.y,.75,0,[1,.35,.05],5,.7+h,f.x);dd.add(f.x,.05,f.y,.55,0,[1,.5,.1],3,.35+h*.5,t*.2);bb.add(f.x,.3,f.y,1,.9,[1,.35,.06],1,.25+h*.4);if(f.st===2){const q=f.t/K.oppe;for(let i=0;i<5;i++)bb.add(f.x+Math.sin(i*2.4)*.3,1.2+i*.35,f.y+Math.cos(i*2.4)*.3,.6,1.3,[1,.38,.07],0,.75*q,i);bb.add(f.x,1.6,f.y,1,2.4,[1,.4,.08],2,1.2*q,1);light(f.x,1.4,f.y,0xff6a20,12*q)}else if(Math.random()<.12+h*.4)part.add(f.x+Math.random()*.6-.3,Math.random()*(.5+h),f.y+Math.random()*.6-.3,[1,.45,.1],.08)}
    else{const c=stykke(f,'mund',t),dx=Math.cos(f.a),dz=Math.sin(f.a);c.g.position.set(f.x-dx*.02,0,f.y-dz*.02);c.g.rotation.y=-f.a;bb.add(f.x+dx*.2,.65,f.y+dz*.2,.6,.6,[1,.4,.08],1,f.st?1:.35);
      if(f.st===2){const q=Math.min(1,f.t*4)*Math.min(1,(K.oppe-f.t)*8);for(let i=0;i<13;i++){const u=.3+((i*.37+t*7)%(K.l-.2)),b=Math.sin(i*5+t*11)*.12*u;bb.add(f.x+dx*u-dz*b,.62+Math.sin(i*3+t*9)*.1+u*.03,f.y+dz*u+dx*b,.34+u*.13,.5+u*.13,i%3?[1,.42,.08]:[1,.75,.3],i%2?0:3,1.15*q*(1.1-u/K.l*.6),i)}for(const u of[1,2.4,3.8])bb.add(f.x+dx*u,.3,f.y+dz*u,1.5,1,[1,.4,.08],1,.5*q);light(f.x+dx*2.2,1,f.y+dz*2.2,0xff7a2a,10*q)}}}
  for(const b of O.broer){const m={x:b.x+b.w/2,y:b.y+b.h/2};if(!naer(m,3))continue;const k=b.st===2?.35:b.st?1.3:.7;{const L=1.55,B=(b.lang?b.h:b.w)/2;dd.add(m.x,.035,m.y,L,0,[.3,.55,1],8,.32*k*(.85+.15*Math.sin(t*2)),B/L,0,b.lang?0:Math.PI/2)}if(Math.random()<.15*k)part.add(b.x+Math.random()*b.w,-.4+Math.random(),b.y+Math.random()*b.h,[.4,.65,1],.07)}
  if(O.broer.length)tegnFliser(t);
  const vs=G.valgsted;if(vs&&naer(vs,4))vs.c.forEach((c,i)=>{const C=VFARVE[i],k=vs.slut?(vs.tog===i?vs.slut/1.2*2:0):.75+Math.sin(t*2.4+i*2)*.12;if(k<=0)return;dd.add(c.x,.03,c.y,VREG.r*1.12,0,C,5,k,1);dd.add(c.x,.032,c.y,VREG.r*.86,0,C,3,k*.7,0,t*(i?-.5:.5));if(c.f>0)dd.add(c.x,.035,c.y,VREG.r*c.f,0,C,4,.9,1);bb.add(c.x,.9,c.y,.8,1.2+c.f,C,2,.22+c.f*.7,i*4);if(i?1:1)light(c.x,.7,c.y,i?0x7a6aff:0xffb050,2+c.f*5);if(Math.random()<.12+c.f*.6)part.add(c.x+(Math.random()-.5)*1.5,Math.random()*1.2,c.y+(Math.random()-.5)*1.5,C,.07)});
  const q=G.gaade;if(q&&naer(q,3)){bb.add(q.x,1.1,q.y,.9,1.3,q.loest?[1,.75,.3]:[.4,.6,1],1,.4);for(const s of q.plader){const P=PLADER[s.s],on=s.lyst||q.loest;dd.add(s.x,.035,s.y,.66,0,P[1],4,on?1.5:.65,s.x);dd.add(s.x,.03,s.y,.7,0,P[1],5,on?1:.3,1);if(on){bb.add(s.x,1,s.y,.7,1.3,P[1],2,.9,s.x);light(s.x,.8,s.y,P[2],3)}if(Math.random()<(on?.3:.05))part.add(s.x+Math.random()*.8-.4,Math.random()*(on?1.6:.5),s.y+Math.random()*.8-.4,P[1],.07)}}
  const k=G.skat;if(k&&naer(k)){const c=stykke(k,'kryds',t);c.g.position.set(k.x,0,k.y);bb.add(k.x,.4,k.y,1.1,1,[1,.7,.25],1,.25+.1*Math.sin(t*2));if(k.t>0)dd.add(k.x,.05,k.y,.95,0,[1,.75,.3],0,1,k.x,Math.min(1,k.t/HEMM.kort.grav))}}
/* stumper, der flyver, når noget går i stykker */
const POTC={krukke:[.42,.19,.1],urn:[.3,.31,.33],kasse:[.33,.19,.09],toende:[.33,.19,.09],saek:[.36,.28,.18]};let shards=[],shM=null;const shD={m:new T.Matrix4(),q:new T.Quaternion(),e:new T.Euler(),s:V3(1,1,1),p:V3(0,0,0),c:new T.Color()};
function smash(o){const c=o._c;if(c){c.mats[o._i*16+12]=1e6;cullX=1e9}const w=o.k==='kasse'||o.k==='toende',col=POTC[o.k]||POTC.urn;for(let i=0;i<(w?10:8);i++){if(shards.length>89)shards.shift();const a=Math.random()*TAU,v=1+Math.random()*2.6;shards.push({x:o.x,y:.15+Math.random()*.5,z:o.y,vx:Math.cos(a)*v,vz:Math.sin(a)*v,vy:1.6+Math.random()*2.6,r:[Math.random()*6,Math.random()*6,0],w:(Math.random()-.5)*16,s:.6+Math.random()*.9,l:w?.42:1,k:w?2.1:1,c:col.map(q=>q*(.7+Math.random()*.6)),t:7})}}
/* torne: knogler, spyd og fældernes klinger er alle det samme lille horn, tegnet i ét hug. h er længden, v drejer det rundt, og l lægger det ned */
let toM=null;const toD=new T.Object3D(),toC=new T.Color(),TORN=[];
const torn=(x,y,z,h,v,l,c,t=1)=>{if(TORN.length<150)TORN.push([x,y,z,h,v,l,c,t])};
function drawTorne(){if(!TORN.length&&!toM)return;if(!toM){toM=new T.InstancedMesh(geo.torn,mLoes,150);toM.setColorAt(0,toC);toM.frustumCulled=false;toM.castShadow=true;scene.add(toM)}
  TORN.forEach(([x,y,z,h,v,l,c,t],i)=>{toD.position.set(x,y,z);toD.rotation.set(0,-v,-l,'YXZ');toD.scale.set(t,h,t);toD.updateMatrix();toM.setMatrixAt(i,toD.matrix);toM.setColorAt(i,toC.setRGB(...c))});toM.count=TORN.length;toM.instanceMatrix.needsUpdate=true;toM.instanceColor.needsUpdate=true;TORN.length=0}
/* Falkejægerens falk: en krop og to vinger, der slår. En åndefalk lyser og er næsten gennemsigtig */
const HVIDB=[1,1,1],STAAL=[.55,.62,.72],JERNIS=[.55,.8,1.1],falkM={};let falkG=[];
function falke(G,t,dt,light){const X=ny()&&window.HELT3D&&HELT3D.fugl(),L=X||PAKUD.har('F_fugl')?G.falke||[]:[];if(falkG[0]&&falkG[0].X!==X){for(const g of falkG)scene.remove(g);falkG=[]}while(falkG.length<L.length){const g=new T.Group(),mt=X?X.mat:mLoes,vi=X?X.vinge:decode('F_vinge'),k=new T.Mesh(X?X.krop:decode('F_fugl'),mt),a=new T.Mesh(vi,mt),b=new T.Mesh(vi,mt);g.X=X;b.scale.x=-1;k.castShadow=a.castShadow=b.castShadow=true;g.add(k,a,b);g.a=a;g.b=b;g.f=0;scene.add(g);falkG.push(g)}
  falkG.forEach((g,i)=>{const f=L[i];g.visible=!!f;if(!f)return;if(g.parent!==scene)scene.add(g);g.position.set(f.x,f.h,f.y);const ti=f.st==='dyk'?.75:f.sid?-.55:f.st==='op'?-.5:.1,y=yaw(f.a);let d=y-g.rotation.y;d=((d+Math.PI)%TAU+TAU)%TAU-Math.PI;g.rotation.order='YXZ';g.rotation.y+=d*(1-Math.exp(-dt*(f.st==='dyk'?30:9)));g.rotation.x+=(ti-g.rotation.x)*(1-Math.exp(-dt*12));g.f+=dt*(6+f.slag*16);
    const w=f.sid?1.35:f.st==='dyk'?.95:Math.sin(g.f)*.75*f.slag-.12;g.a.rotation.z=f.sid?-1.35:f.st==='dyk'?-.5:w;g.b.rotation.z=-g.a.rotation.z;g.a.rotation.y=f.sid?1.1:f.st==='dyk'?.95:.1;g.b.rotation.y=-g.a.rotation.y;g.scale.setScalar(f.sid?.8:f.aand?1:1.12);if(g.X)g.a.visible=g.b.visible=!f.sid;
    const c=f.aand?[.35,.9,1]:[.35,.7,1];if(f.st==='dyk'){for(let j=1;j<4;j++)bb.add(f.x-Math.cos(f.a)*.24*j,f.h+.1*j,f.y-Math.sin(f.a)*.24*j,.5-.1*j,.5-.1*j,c,3,.8-.2*j,t+j);light(f.x,f.h,f.y,0x6ad0ff,5)}else if(f.runde>0)bb.add(f.x,f.h,f.y,.8,.8,c,1,.5);if(f.aand)bb.add(f.x,f.h,f.y,1,.9,c,1,.75);if(!f.sid)db.add(f.x,.012,f.y,.3,0,[0,0,0],1,.35)})}
/* det, der hører til de to nye klassers evner nede på jorden */
function nyeZoner(z,t,light){const q=Math.min(1,z.l*4),ind=Math.min(1,(z.m-z.l)*7);
  if(z.ribben){const n=11,u=ind*Math.min(1,z.l*6);for(let i=0;i<n;i++){const a=i/n*TAU+z.x;torn(z.x+Math.cos(a)*z.r*.95,-.12,z.y+Math.sin(a)*z.r*.95,1.55*u,a+Math.PI,.42+.1*Math.sin(t*7+i),HVIDB,1.5)}bb.add(z.x,.5,z.y,z.r*1.5,1,z.c,1,.35*q);light(z.x,1.2,z.y,0x3aff90,6*q)}
  else if(z.krans){for(let i=0;i<9;i++){const a=z.va+i/9*TAU;torn(z.x+Math.cos(a)*z.r,.55+.2*Math.sin(t*4+i*2),z.y+Math.sin(a)*z.r,1.05*Math.min(q,ind),a+Math.PI/2,1.35,HVIDB,1.6);bb.add(z.x+Math.cos(a-.12)*z.r,.7,z.y+Math.sin(a-.12)*z.r,.5,.35,z.c,3,.5*q,t+i)}light(z.x,1,z.y,0x3aff90,4*q)}
  else if(z.haender){const n=Math.round(z.r*z.r*3.2);for(let i=0;i<n;i++){const a=i*2.4+1,s=Math.sqrt((i+.5)/n)*z.r,u=(.25+.75*Math.max(0,Math.sin(t*3.4+i*1.7)))*ind*q;torn(z.x+Math.cos(a)*s,-.15,z.y+Math.sin(a)*s,.45+u*1.15,a+Math.sin(t*2+i),.3+.35*Math.sin(t*3+i*2.2),[.55,.9,.68],1.5)}bb.add(z.x,.4,z.y,z.r*1.7,1.3,z.c,1,.4*q);light(z.x,1,z.y,0x3aff90,6*q)}
  else if(z.fk){const is=z.fk.frost,m=z.fk.miner,n=m?5:8,R0=m?.24:.42,on=z.klar<G.t;for(let i=0;i<n;i++){const a=i/n*TAU;torn(z.x+Math.cos(a)*R0,.02,z.y+Math.sin(a)*R0,m?.24:.36,a,.75,is?JERNIS:STAAL,.85)}bb.add(z.x,.15,z.y,.3,.3,z.c,1,on?.7+.3*Math.sin(t*(m?22:5)):.2);if(m)bb.add(z.x,.2,z.y,.16,.16,ORG,1,1)}
  else if(z.pilfald){const h=Math.max(0,z.l-.02)*26,c=z.c;bb.add(z.x+h*.12,.35+h,z.y,.75,.045,[1,.95,.85],4,1.7,0,0,Math.PI/2-.12);bb.add(z.x+h*.12,.5+h,z.y,1.1,.12,c,4,.9,0,0,Math.PI/2-.12)}}
/* stumper af en fjende, der er slået i stykker: de flyver mest den vej, slaget gik */
function stump(x,y,a,n,cols,s,k){for(let i=0;i<n;i++){if(shards.length>89)shards.shift();const q=a+(Math.random()-.5)*2.6,v=(1.4+Math.random()*3.4)*k,c=col(cols[i%4===3?1:0]).map(q=>Math.max(.03,q)*(.6+Math.random()*.5));shards.push({x:x+Math.random()*.4-.2,y:.3+Math.random()*1.1,z:y+Math.random()*.4-.2,vx:Math.cos(q)*v,vz:Math.sin(q)*v,vy:2+Math.random()*3.4,r:[Math.random()*6,Math.random()*6,0],w:(Math.random()-.5)*22,s:(.7+Math.random())*s,l:i%3?.45:1,k:i%3?2.3:1.2,c,t:3.2+Math.random()})}}
function drawShards(dt){if(!shM){shM=new T.InstancedMesh(geo.skaar,mProp,90);shM.setColorAt(0,shD.c);shM.frustumCulled=false;shM.castShadow=true;scene.add(shM)}let n=0;for(const s of shards){s.t-=dt;if(s.y>.05||s.vy>0){s.vy-=11*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.z+=s.vz*dt;s.r[0]+=s.w*dt;s.r[1]+=s.w*.7*dt;if(s.y<.05){s.y=.05;if(s.vy<-1.6){s.vy*=-.32;s.vx*=.55;s.vz*=.55;s.w*=.5}else{s.vy=0;s.w=0}}}
    const D=shD;D.p.set(s.x,s.y-Math.max(0,.8-s.t)*.2,s.z);D.q.setFromEuler(D.e.set(s.r[0],s.r[1],0));D.s.set(s.s*s.l,s.s,s.s*s.k);shM.setMatrixAt(n,D.m.compose(D.p,D.q,D.s));shM.setColorAt(n,D.c.setRGB(...s.c));n++}shards=shards.filter(s=>s.t>0);shM.count=n;shM.visible=n>0;if(n){shM.instanceMatrix.needsUpdate=true;shM.instanceColor.needsUpdate=true}}
/* ---------- Kæmper ----------
   Kroppen er bygget af stive stykker, og armene er en kæde af klumper, der svæver mellem skulder og hånd. Alt er bygget i kæmpens egne mål: x til siden, y op, z ud mod helten.
   Regnes og styres i kaemper.js. Her læses kun G.kz. */
let kzN=null;
function kzGeo(k){if(geo['kz_'+k])return;let q=k.length*131+7;const r=(a=0,b=1)=>a+(b-a)*(q=(q*16807)%2147483647)/2147483647,P=[];
  const klump=(sx,sy=sx,sz=sx,det=2,uro=.16)=>{const g=new T.IcosahedronGeometry(1,det),a=g.attributes.position,f=[r(1,3),r(1,3),r(1,3),r(0,6),r(0,6)];for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i),z=a.getZ(i),h=1+uro*(Math.sin(x*f[0]*2+f[3])+Math.sin(y*f[1]*2.3+f[4])*Math.cos(z*f[2]*2))+uro*.5*Math.sin(x*7+y*5+z*6+f[3]);a.setXYZ(i,Math.round(x*h*sx*3.2/Math.max(sx,.4))/3.2*Math.max(sx,.4),y*h*sy,z*h*sz)}g.computeVertexNormals();return g};
  const kegle=(rad,l,x,y,z,rx,rz,seg=6)=>new T.ConeGeometry(rad,l,seg).translate(0,l/2,0).rotateX(rx).rotateZ(rz).translate(x,y,z),cyl=(a,b,h,x,y,z,seg=9)=>new T.CylinderGeometry(a,b,h,seg).translate(x,y,z);
  const D=(navn,L)=>{geo['kz_'+k+navn]=kit(L)},M=[235,0,0,0],GL=[70,0,255,0],G2=[110,0,190,0],JE=[120,200,0,0];geo['kz_'+k]=1;
  if(k==='kolos'){const a=[.13,.132,.142],b=[.09,.092,.102],c=[.17,.172,.18],l=[.3,.62,1];
    const mur=(x,y,z,n,m,ry=0)=>{const L=[];for(let j=0;j<m;j++)for(let i=0;i<n;i++)if(r()<.88)L.push([box(.56,.3,.4).rotateY(r(-.05,.05)).translate((i-(n-1)/2+(j%2?.25:0))*.6,j*.33,r(-.05,.05)).rotateY(ry).translate(x,y,z),r()<.5?a:c,M]);return L};
    D('krop',[[klump(2.7,3,1.9,3),a,M],[klump(1.5,1.2,1.4).translate(-2.9,2.6,.1),b,M],[klump(1.6,1.25,1.4).translate(2.9,2.7,.1),a,M],[klump(1.6,1.1,1.3).translate(0,3.1,-.2),b,M],[klump(2.3,2.6,1.7).translate(.2,-3.6,-.2),b,M],
      ...mur(-1.6,.2,1.7,3,4,-.3),...mur(1.7,-.6,1.65,3,4,.32),...mur(-2.9,3.5,-.1,4,2,.1),...mur(3,3.6,0,3,3,-.1),[cyl(.28,.34,2.2,-3.3,4.8,-.6),c,M],[box(.85,.22,.85,-3.3,5.9,-.6),c,M],[cyl(.28,.34,1.3,3.5,4.6,-.7),c,M],[cyl(.26,.3,1.6,2.4,4.9,-.9).rotateZ(-.12),b,M],
      ...[[-1.1,1.9,1.82,.5],[1.2,1.6,1.8,-.6],[-.4,-1,1.95,.2],[.9,-1.5,1.9,.9]].flatMap(([x,y,z,v])=>[[box(.09,1.3,.08).rotateZ(v).translate(x,y,z),l,GL],[box(.07,.7,.08).rotateZ(v+1.1).translate(x+.25,y+.2,z),l,G2]])]);
    D('hoved',[[klump(1.05,1.2,1,3,.08),c,M],[box(1.75,.42,1,0,.42,.45),a,M],[box(.5,.95,.5,0,-.1,.92),c,M],[box(1.35,.5,.8,0,-.92,.42),b,M],[box(.36,.16,.1,-.48,.12,.98),l,GL],[box(.36,.16,.1,.48,.12,.98),l,GL],[box(.9,.07,.1,0,-.66,.86),l,G2],...[-.8,-.42,0,.42,.8].map((x,i)=>[cyl(.13,.16,[.75,1.1,1.4,.9,.55][i],x,[.75,1.1,1.4,.9,.55][i]/2+.85,-.1-Math.abs(x)*.2,7),i%2?a:c,M]),[cyl(1.02,1.06,.2,0,.9,-.05,12),b,M]]);
    D('haand',[[klump(.95,.75,.95),a,M],...[-.62,-.2,.22,.64].flatMap((x,i)=>[[box(.36,.5,.95).rotateY(x*.25).translate(x*1.12,-.02,.85),i%2?c:a,M],[box(.34,.44,.42).rotateY(x*.25).translate(x*1.25,-.25,1.35),b,M]]),[klump(.36,.32,.6).rotateY(-.7).translate(-.98,-.05,.35),b,M],...[-.35,0,.35].map(x=>[box(.07,.06,.4).rotateY(x*1.4).translate(x*1.1,.66,.2),l,[140,0,110,0]])]);
    D('led',[[klump(.62,.5,.55),a,M],[box(.5,.36,.4).rotateY(.4).translate(.18,.2,.1),c,M],[box(.05,.05,.45).translate(.2,.4,0),l,[140,0,90,0]]]);
    const br=[.34,.215,.08],mt=[95,215,0,0];D('bryst',[[turned([[0,1.32],[.1,1.24],[.35,1.02],[.8,.86],[1.25,.76],[1.5,.6],[1.66,.3],[1.7,.02]],20),br,mt],...[[.13,1.215,.05],[.42,1,.05],[1.28,.755,.05]].map(([y,w,h])=>[new T.CylinderGeometry(w+.02,w+.035,h,20,1,true).translate(0,y,0),[.48,.32,.12],mt]),[klump(.26).translate(0,.05,0),[.2,.13,.05],mt],[cyl(.09,.09,1.6,0,2.4,-.2),b,JE],...[-1,1].map(s=>[box(.12,1.9,.12).rotateZ(s*.75).translate(s*.8,2.2,-.35),b,JE]),[box(.05,.9,.03).rotateZ(.25).translate(.5,.55,1.0),l,GL]]);
    D('hul',[[klump(1,1.1,.35),[.02,.02,.025],M],[klump(.42,.5,.4).translate(0,0,.15),l,GL]])}
  else if(k==='rod'){const a=[.085,.06,.042],b=[.055,.04,.03],c=[.05,.085,.032],l=[.35,1,.25],lang=(x,y,z,rx,rz,len,w)=>[[kegle(w,len,x,y,z,rx,rz,6),r()<.5?a:b,M]];
    const stamme=turned([[0,2.9],[1.2,2.35],[2.6,2.15],[4,2],[5.6,2.15],[7,1.75],[7.8,1.05],[8.1,.1]],16),s=stamme.attributes.position;for(let i=0;i<s.count;i++){const v=Math.atan2(s.getZ(i),s.getX(i)),h=1+.13*Math.sin(v*7+s.getY(i)*.5)+.07*Math.sin(v*13+s.getY(i));s.setX(i,s.getX(i)*h);s.setZ(i,s.getZ(i)*h*.82)}stamme.computeVertexNormals();
    const L=[[stamme.translate(0,-4.4,-.1),a,M]];for(const u of[-1,1])L.push([klump(1.35,1.1,1.2).translate(u*2.5,2.7,0),b,M],[klump(1,.4,.9).translate(u*2.5,3.7,0),c,M]);
    for(let i=0;i<9;i++){const v=-1.35+i/8*2.7;L.push(...lang(Math.sin(v)*1.5,3.1,-.5,r(-.45,.1),-v*.75+r(-.15,.15),r(2.2,3.8),r(.2,.34)));if(r()<.8)L.push(...lang(Math.sin(v)*2.5,4.7+r(-.4,.6),-.8,r(-.4,.4),-v*1.3+r(-.5,.5),r(1,1.9),.13))}
    for(let i=0;i<8;i++){const v=-1.5+i/7*3;L.push([kegle(.4,3.6,Math.sin(v)*2.1,-2.2,Math.cos(v)*1.3,Math.PI-.5,Math.sin(v)*.6,6),b,M])}
    for(let i=0;i<9;i++){const x=r(-1.9,1.9),y=r(-2,2.6);L.push([new T.SphereGeometry(r(.13,.26),8,4,0,TAU,0,1.6).rotateX(1).translate(x,y,1.62+r(0,.2)),l,G2])}for(let i=0;i<7;i++)L.push([klump(r(.5,.9),.18,.5,1).translate(r(-2,2),r(-1.5,3.4),1.5),c,M]);D('krop',L);
    const F=[[klump(.95,1.35,.85,3,.12),a,M],[klump(1.1,.35,.7).translate(0,.5,.4),b,M],[box(.3,.34,.1).rotateZ(.35).translate(-.42,.08,.86),l,GL],[box(.3,.34,.1).rotateZ(-.35).translate(.42,.08,.86),l,GL],[klump(.34,.42,.3).translate(0,-.75,.66),[.02,.03,.015],M],[klump(.16,.2,.2).translate(0,-.75,.86),l,G2]];
    for(const u of[-1,1])F.push([kegle(.2,1.9,u*.6,.9,-.1,-.15,-u*.65),b,M],[kegle(.12,1.1,u*1.35,1.9,-.2,.1,-u*1.25),b,M],[kegle(.11,1,u*1.1,1.7,-.2,-.2,u*.35),b,M]);for(let i=0;i<9;i++)F.push([kegle(.1,r(.9,1.7),(i-4)*.19,-1,.45-Math.abs(i-4)*.06,Math.PI-.12,(i-4)*.05,5),i%2?a:b,M]);D('hoved',F);
    const Hn=[[klump(.72,.6,.72),a,M],[klump(.6,.2,.5).translate(0,.5,0),c,M]];for(let i=0;i<6;i++){const v=-1.25+i*.5;Hn.push([kegle(.24,1.05,Math.sin(v)*.5,.1,Math.cos(v)*.5,1.25,-Math.sin(v)*.6,6),b,M],[kegle(.17,.95,Math.sin(v)*1.25,.32,Math.cos(v)*1.4,2.7,-Math.sin(v)*.3,6),a,M])}D('haand',Hn);
    D('led',[[turned([[-.0,.42],[.5,.36],[1,.44]],9).rotateX(Math.PI/2).translate(0,0,-.5),a,M],[kegle(.13,.7,.2,.2,0,.4,-.8),b,M],[kegle(.1,.5,-.2,.2,.2,-.4,.9),b,M],[klump(.32,.14,.4,1).translate(0,.4,0),c,M]]);
    const B=[[klump(.8,1,.6,2,.08),[.25,.8,.18],[120,0,150,0]],[klump(.45,.6,.5).translate(0,0,.25),[.7,1,.4],GL]];for(let i=0;i<9;i++){const v=i/9*TAU;B.push([new T.TorusGeometry(1.05,.11,5,9,2.6).rotateY(v).rotateX(r(-.3,.3)).translate(0,0,0),i%2?a:b,M])}D('bryst',B.map(([g,c,m])=>[g.translate(0,1,0),c,m]));
    D('hul',[[klump(.95,1.15,.35),[.02,.025,.015],M],[klump(.34,.5,.4).translate(0,0,.15),l,GL]])}
  else{const a=[.075,.068,.068],b=[.045,.04,.042],c=[.13,.12,.12],l=[1,.36,.05],baand=(y,w,h,c1=c)=>[new T.CylinderGeometry(w,w,h,18,1,true).scale(1,1,.82).translate(0,y,0),c1,JE];
    const kar=turned([[0,1.5],[1,2.1],[2.4,2.45],[4,2.55],[5.4,2.3],[6.4,1.7],[6.9,.9],[7,.1]],18).scale(1,1,.82).translate(0,-3.4,0),L=[[kar,a,[150,140,0,0]],baand(-1.2,2.52,.3),baand(.9,2.62,.3),baand(2.3,2.36,.26),[klump(1.45,1.1,1.3).translate(-2.9,2.6,0),b,M],[klump(1.6,1.2,1.4).translate(2.9,2.7,0),b,M]];
    for(const u of[-1,1])L.push([new T.SphereGeometry(1.35,12,6,0,TAU,0,1.5).scale(1,.8,1).translate(u*2.95,2.9,0),c,JE],...[-.6,0,.6].map(x=>[kegle(.16,.8,u*2.95+x,3.8-Math.abs(x)*.4,0,0,-x*.6,6),c,JE]),[cyl(.42,.5,2.6,u*1.1,4.4,-1.2,10),a,[150,140,0,0]],[cyl(.5,.5,.2,u*1.1,5.6,-1.2,10),c,JE],[cyl(.36,.36,.05,u*1.1,5.72,-1.2,10),l,GL]);
    for(let i=0;i<14;i++){const v=i/14*TAU;L.push([new T.SphereGeometry(.09,5,4).translate(Math.cos(v)*2.66,.9,Math.sin(v)*2.2),c,JE])}for(const[x,y,v]of[[-1.7,1.6,.4],[1.8,1.3,-.5],[-1.5,-.5,-.3],[1.6,-.7,.4],[-.9,2.9,.9],[1,2.8,-1]])L.push([box(.12,1.2,.1).rotateZ(v).translate(x,y,1.75-Math.abs(x)*.12),l,GL],[box(.08,.7,.1).rotateZ(v+1).translate(x+.2,y-.2,1.78-Math.abs(x)*.12),l,G2]);D('krop',L);
    const Hv=[[new T.CylinderGeometry(.85,1.05,1.7,12).translate(0,0,0),a,[150,150,0,0]],[new T.SphereGeometry(.86,12,6,0,TAU,0,1.6).translate(0,.85,0),b,JE],[new T.CylinderGeometry(1.08,1.12,.24,12).translate(0,-.72,0),c,JE],[box(1.5,.2,.2,0,.32,.88),c,JE],[box(.24,1.1,.2,0,-.15,.98),c,JE],[box(.42,.2,.12,-.42,.1,.93),l,GL],[box(.42,.2,.12,.42,.1,.93),l,GL],...[-.5,-.25,.25,.5].map(x=>[box(.09,.55,.1,x,-.4,.98-Math.abs(x)*.2),l,G2])];for(const u of[-1,1])Hv.push([new T.TorusGeometry(.8,.2,7,10,2.1).rotateZ(u>0?-.6:1.65).translate(u*1.35,.75,0),c,JE],[kegle(.2,.9,u*1.9,1.25,0,0,u*.35),c,JE]);D('hoved',Hv);
    D('haand',[[box(1.75,1.35,2.3,0,.45,.35),a,[150,150,0,0]],[box(1.95,1.55,.4,0,.45,1.35),c,JE],[box(1.95,1.55,.3,0,.45,-.5),c,JE],...[-.45,0,.45].flatMap(x=>[[box(.13,.12,1.5,x,1.13,.4),l,[90,0,150,0]],[box(.1,.13,1.2,.9,.45+x*.7,.4),l,[90,0,150,0]],[box(.1,.13,1.2,-.9,.45+x*.7,.4),l,[90,0,150,0]],[box(.14,.8,.08,x*.9,.4,1.57),l,[90,0,150,0]]])]);
    const Kl=[[klump(.85,.65,.8),b,M],[new T.CylinderGeometry(.75,.85,.5,10).rotateX(Math.PI/2).translate(0,.1,-.5),c,JE]];for(let i=0;i<4;i++){const v=-.85+i*.57;Kl.push([box(.36,.42,1.1).rotateX(-.25).rotateY(v).translate(Math.sin(v)*.95,.22,Math.cos(v)*.95),a,JE],[kegle(.22,1.1,Math.sin(v)*1.55,.35,Math.cos(v)*1.55,2.5,-Math.sin(v)*.4,5),c,JE])}Kl.push([box(.12,.1,.6,-.2,.62,.2),l,[90,0,150,0]],[box(.12,.1,.6,.2,.62,.2),l,[90,0,150,0]]);D('klo',Kl);
    const led=[[new T.TorusGeometry(.42,.15,7,10).scale(1,1,1).rotateY(Math.PI/2),c,JE],[klump(.4,.34,.5),b,M],[box(.12,.12,.7,0,.33,0),l,GL]];D('led',led);
    const O=[[box(2.1,1.9,.4,0,.95,0),a,[150,150,0,0]],[box(1.6,1.35,.1,0,.9,.2),[1,.3,.04],[70,0,150,0]],...[-.6,-.2,.2,.6].map(x=>[box(.12,1.4,.14,x,.9,.3),b,JE]),[box(2.3,.25,.5,0,1.95,.05),c,JE],[box(2.3,.25,.5,0,0,.05),c,JE],...[-1.1,1.1].map(x=>[box(.24,2,.5,x,.95,.05),c,JE])];D('bryst',O);D('hul',[[klump(1.1,1.1,.35),[.03,.012,.006],M],[klump(.6,.65,.4).translate(0,0,.15),l,GL]])}
}
const kzV={a:V3(0,0,0),b:V3(0,0,0),c:V3(0,0,0),m:new T.Matrix4(),q:new T.Quaternion(),q2:new T.Quaternion(),s:V3(1,1,1),y:V3(0,1,0),z:V3(0,0,1)};
/* bygger figuren første gang og flytter delene hver gang */
function kaempe(G,t,dt,light){const Z=G.kz;if(!Z)return;const k=Z.k,e=Z.e,c=e.T.fc,lc=e.T.lc,N3=window.KAEMPE3D&&KAEMPE3D.til(k);let K=chars.get(Z);if(K&&K.n3!==N3){scene.remove(K.g);K.g.traverse(m=>m.isInstancedMesh&&m.dispose());K=null}
  if(!K){if(!N3)kzGeo(k);const mat=N3?N3.mat:mProp,G3=n=>N3?N3.geo[n]:geo['kz_'+k+n],g=new T.Group(),F=Z.F={},ny=(n,s=1)=>{const m=LET.net(new T.Mesh(G3(n),mat));m.castShadow=true;m.receiveShadow=true;m.frustumCulled=false;m.scale.setScalar(s);g.add(m);return m};g.position.set(24,0,24);g.rotation.y=Math.PI/4;F.krop=ny('krop');F.hoved=ny('hoved',1.15);F.v=ny(k==='slagge'?'klo':'haand',1.12);F.h=ny('haand',k==='slagge'?.95:1.12);F.b=ny('bryst',.95);F.hul=ny('hul');F.hul.visible=false;if(k!=='slagge')F.v.scale.x*=-1;
    F.led=LET.net(new T.InstancedMesh(G3('led'),mat,14));F.led.customDepthMaterial=LET.skyggeflade('ting');F.led.castShadow=true;F.led.frustumCulled=false;g.add(F.led);scene.add(g);K={g,n3:N3};chars.set(Z,K)}
  K.seen=t;const F=Z.F,op=Z.op,ude=op<=0,doed=Z.doed?t-Z.doed:0;K.g.visible=!ude&&doed<6;if(!K.g.visible)return;const V=kzV;
  const op2=1-Math.pow(1-op,3),dyk=(op2-1)*11-(doed>.4?Math.pow(doed-.4,2)*1.6:0),aand=Math.sin(Z.t*1.3)*.09,sv=Z.sving=lerp(Z.sving||0,clamp(Z.hoved.a-2.3,0,5)*.09+(e.stag>0?.05:0),1-Math.exp(-dt*5));
  K.g.position.set(24,dyk,24);F.krop.position.set(0,-1.5+aand-sv*1.1,-.2);F.krop.rotation.set(sv*.62+(doed?Math.min(.5,doed*.25):0),Z.hoved.b*.03,Math.sin(Z.t*.7)*.02);
  // hovedet ryster, når det bliver ramt
  const h=Z.hoved,ry=e.hurt>0?Math.sin(t*70)*.05:0,nede=clamp((5-h.z)/4,0,1);F.hoved.position.set(h.b+ry,h.z+.35-(doed?0:0),h.a);F.hoved.rotation.set(nede*.55-.05+(h.mode==='op'&&h.t>.15?-.35:0),h.b*-.05+Math.sin(Z.t*.6)*.06*(1-nede),Math.sin(Z.t*2.1)*.02+ry);
  const tone=(x,y,z)=>{V.a.set(x,y,z);K.g.localToWorld(V.a);return V.a};
  F.b.visible=!Z.brudt.b;F.hul.visible=!!Z.brudt.b;const by=(k==='kolos'?-.15:k==='rod'?.2:.1)-sv*2.4,bz=2.3+sv*1.3;F.b.position.set(0,by,bz);F.hul.position.set(0,by+1,bz-.5);F.b.rotation.set(k==='kolos'?Math.sin(Z.t*1.5)*.1+(e.mode==='bryst'&&e.wind>0?Math.sin(t*16)*.16:0):0,0,k==='kolos'?Math.sin(Z.t*1.1)*.06:0);if(Z.dele.b.hurt>0)F.b.position.x+=Math.sin(t*70)*.05;
  let n=0;for(const d of['v','h']){const q=Z.h[d],s=q.s,br=Z.brudt[d],m=F[d];m.visible=!br;const ryst=Z.dele[d].hurt>0?Math.sin(t*70)*.06:0;m.position.set(q.b+ryst,q.z+(k==='slagge'&&d==='h'?.1:.55),q.a);
    const oppe=clamp(q.z/4.8,0,1);m.rotation.set(oppe*(q.mode==='op'&&q.t<.5?.5:-.35),clamp((q.b-s*3)*.09,-.5,.5),0);
    // armen er en bue af klumper
    const sx=s*3,sy=.95-sv*1,sz=.4+sv*1.8,N_=br?4:7,ex=q.b,ey=q.z+(br?0:.9),ez=q.a-.7,mx=(sx+ex)/2+s*1.5,my=Math.max(sy,ey)+1.5,mz=(sz+ez)/2;let L0=0;
    for(let i=0;i<7;i++){const u=(i+.6)/(N_+.2),w=1-u,x=w*w*sx+2*w*u*mx+u*u*ex,y=w*w*sy+2*w*u*my+u*u*ey,z=w*w*sz+2*w*u*mz+u*u*ez,dx=2*w*(mx-sx)+2*u*(ex-mx),dy=2*w*(my-sy)+2*u*(ey-my),dz=2*w*(mz-sz)+2*u*(ez-mz),l=Math.hypot(dx,dy,dz);
      if(i>=N_){V.s.set(0,0,0)}else{const g=(k==='kolos'?1.42:k==='rod'?1.5:1.35)*(1-u*.22);V.s.set(g,g,Math.max(g*.8,l/N_*(k==='rod'?1.25:.85)))}
      V.b.set(dx/l,dy/l,dz/l);V.q.setFromUnitVectors(V.z,V.b);if(k!=='rod'){V.q2.setFromAxisAngle(V.z,i*1.3+(k==='slagge'?i*1.57:Math.sin(Z.t+i)*.1));V.q.multiply(V.q2)}V.c.set(x,y+(k==='kolos'?Math.sin(Z.t*2+i)*.05:0),z);V.m.compose(V.c,V.q,V.s);F.led.setMatrixAt(n++,V.m);
      if(i<N_&&i%2&&k!=='rod'){const p=tone(x,y,z);bb.add(p.x,p.y,p.z,1.1,1.1,c,1,.22)}}
    if(!br){const p=tone(q.b,q.z+.6,q.a),x=p.x,y=p.y,z=p.z;db.add(x,.02,z,1.7-oppe*.5,0,[0,0,0],1,.75-oppe*.35);if(q.z<1&&Z.op>=1){const f=Z.dele[d],a=q.mode==='hvil'?1:.45;dd.add(x,.06,z,1.55,0,q.mode==='hvil'?[1,.75,.25]:c,5,a,s)}if(q.z>1.5)bb.add(x,y,z,2.6,2.6,c,1,.3)}
    else if(Math.random()<.5){const p=tone(q.b,q.z+.6,q.a);part.add(p.x+Math.random()-.5,p.y,p.z+Math.random()-.5,c,.12)}
    if(br&&!Z['s'+d]){Z['s'+d]=1;const p=tone(q.b,q.z+.6,q.a);stumper(p.x,p.y,p.z,26,e.k==='rod'?[.12,.08,.05]:[.16,.16,.17],2.6,3)}}
  F.led.instanceMatrix.needsUpdate=true;if(Z.brudt.b&&!Z.sb){Z.sb=1;const p=tone(0,1,3);stumper(p.x,p.y,p.z,30,k==='kolos'?[.4,.26,.1]:k==='rod'?[.3,.8,.2]:[.2,.19,.19],3,3)}
  // øjne, bryst og lys
  {const p=tone(h.b,h.z+.45,h.a+(N3?2.2:1.3));bb.add(p.x,p.y,p.z,2.2,1.1,c,1,.5+(e.wind>0?.4:0));light(p.x+.9,p.y+1.2,p.z+.9,lc,h.mode==='nede'||h.mode==='ligger'?9:16);if(h.z<1.9&&!doed){const g=kzW(h.b,h.a);db.add(g[0],.02,g[1],2,0,[0,0,0],1,.7);dd.add(g[0],.07,g[1],2.05,0,[1,.75,.25],5,1.15,3)}}
  {const p=tone(0,by+1,bz+(N3?2:.6)),g=e.mode==='bryst'&&e.wind>0?1:0;bb.add(p.x,p.y,p.z,2.6+g*1.6,2.6+g*1.6,c,1,.3+g*.7+(Z.brudt.b?.35:0));light(p.x+.8,p.y+.6,p.z+.8,lc,9+g*9);light(24+5,4.5,24+5,k==='slagge'?0xffc090:0xcfe0ff,15);if(!Z.brudt.b&&Z.op>=1){const w=kzW(0,4.6);dd.add(w[0],.06,w[1],1.35,0,c,5,.5,7)}if(k==='slagge')for(const u of[-1,1]){const q=tone(u*1.1,4.3-sv*1.2,-1.4+sv*3);bb.add(q.x,q.y+.5,q.z,.9,1.7,ORG,0,1,u);if(Math.random()<.4)part.add(q.x,q.y+1+Math.random(),q.z,ORG,.14)}}
  // tåge og stænk, hvor kroppen går ned i dybet
  for(let i=0;i<5;i++){const p=tone((i-2)*1.7,0,1.2);bb.add(p.x,-2.2,p.z,3.2,1.6,[.12,.2,.24],1,.35)}if(op<1||doed>.4)for(let i=0;i<4;i++)part.add(24+Math.random()*7-3.5,-1+Math.random()*3,24+Math.random()*7-3.5,c,.2)}
/* Klokkekolossen på vandring langt væk (G.vandrer i magt.js). Kun overkroppen: benene er bag klitterne */
let vaN=null;
function vandrer(G,t){const Z=G.vandrer;if(!Z){if(vaN)vaN.g.visible=false;return}
  const N3=window.KAEMPE3D&&KAEMPE3D.til('kolos');if(vaN&&vaN.n3!==N3){scene.remove(vaN.g);vaN.led.dispose();vaN=null}
  if(!vaN){if(!N3)kzGeo('kolos');const mat=N3?N3.mat:mProp,G3=n=>N3?N3.geo[n]:geo['kz_kolos'+n],g=new T.Group(),ny=(n,s=1)=>{const m=LET.net(new T.Mesh(G3(n),mat));m.frustumCulled=false;m.castShadow=false;m.scale.setScalar(s);g.add(m);return m};vaN={g,n3:N3,krop:ny('krop'),hoved:ny('hoved',1.15),v:ny('haand',1.12),h:ny('haand',1.12),b:ny('bryst',1.1),led:new T.InstancedMesh(G3('led'),mat,12)};vaN.led.frustumCulled=false;g.add(vaN.led);scene.add(g)}
  const K=vaN,V=kzV,f=Z.gang*Math.PI,s=1.2;K.g.visible=true;K.g.scale.setScalar(s);K.g.position.set(Z.x,5.2+Math.abs(Math.sin(f))*.5,Z.y);K.g.rotation.set(0,Z.a,Math.sin(f)*.05);
  K.krop.position.set(0,0,0);K.krop.rotation.set(.14,Math.sin(f)*.07,0);K.hoved.position.set(0,4.4,1.3);K.hoved.rotation.set(.25,Math.sin(f*.5)*.12,0);K.b.position.set(0,.6,2.6);K.b.rotation.set(Math.sin(f+.6)*.2,0,Math.sin(f)*.12);
  let n=0;for(const[m,d]of[[K.v,-1],[K.h,1]]){const w=Math.sin(f)*d*.55,hx_=d*4.4,hy_=-2.9,hz_=Math.sin(w)*5+.6;m.position.set(hx_,hy_,hz_);m.rotation.set(.5+w*.5,0,0);for(let i=0;i<6;i++){const u=(i+.5)/6.4;V.c.set(d*(3+1.4*Math.sin(u*2.2)),2.2+(hy_-2.2)*u,.2+(hz_-.2)*u*u);V.q.setFromAxisAngle(V.a.set(1,0,0),1.45-w*.5);const q=1.5-u*.3;V.s.set(q,q,q);V.m.compose(V.c,V.q,V.s);K.led.setMatrixAt(n++,V.m)}}
  K.led.instanceMatrix.needsUpdate=true;K.g.updateMatrixWorld();const p=(x,y,z,a,b,c,i)=>{V.a.set(x,y,z);K.g.localToWorld(V.a);bb.add(V.a.x,V.a.y,V.a.z,a,b,c,1,i)};p(0,4.6,3.2,4,2,[.35,.65,1],.9);p(0,1.4,3.6,5,5,[1,.6,.25],.35);
  for(let i=0;i<3;i++)bb.add(Z.x+(i-1)*3,2+i%2,Z.y+(1-i)*3,6,3.4,[.5,.34,.2],1,.25)}
const kzW=(b,a)=>[24+(b+a)*Math.SQRT1_2,24+(a-b)*Math.SQRT1_2];
function small(){if(geo.chain)return;
  // skibet: ræling af træ, mast med rå og flænset sejl, og mastens fod nede i lasten
  {const TR=[.13,.075,.042],B=(w,h,d,x,y,z)=>new T.BoxGeometry(w,h,d).translate(x,y,z),C=(a,b,h,x,y,z)=>new T.CylinderGeometry(a,b,h,9).translate(x,y,z),G2=(L,c=TR,m=[225,0,0,0])=>plain(merge(L),c,m);
    geo.raekke=G2([B(1.02,.09,.15,0,.62,0),B(1.02,.07,.07,0,.34,0),B(.08,.6,.08,-.33,.3,0),B(.08,.6,.08,.33,.3,0)]);geo.pael=G2([B(.17,.86,.17,0,.43,0),B(.22,.07,.22,0,.88,0)]);geo.mastfod=G2([C(.3,.34,2.4,0,1.2,0),C(.4,.44,.18,0,.09,0),C(.37,.37,.08,0,1,0),C(.36,.36,.08,0,1.7,0)]);
    const S=new T.PlaneGeometry(4.4,2.6,12,8),p=S.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),k=(y+1.3)/2.6;p.setZ(i,Math.sin(k*Math.PI)*.55*(1-Math.abs(x)/3));if(k<.05)p.setY(i,y+Math.abs(Math.sin(x*2.7+1))*1.1+Math.abs(Math.sin(x*7.3))*.3)}S.computeVertexNormals();S.translate(0,4.6,.2);const S2=S.clone();{const x=S2.index.array;for(let i=0;i<x.length;i+=3){const a=x[i];x[i]=x[i+1];x[i+1]=a}const n=S2.attributes.normal;for(let i=0;i<n.count;i++)n.setXYZ(i,-n.getX(i),-n.getY(i),-n.getZ(i))}
    const M=G2([C(.17,.31,7.4,0,3.7,0),C(.4,.44,.18,0,.09,0),C(.08,.08,5,0,0,0).rotateZ(Math.PI/2).translate(0,5.9,.12),C(.06,.06,3.4,0,0,0).rotateZ(Math.PI/2).translate(0,3.35,.12)]),Q=plain(merge([S,S2]),[.2,.18,.15],[235,0,0,0]);geo.mast=M;geo.sejl=Q}
  if(window.LEJRTING)LEJRTING.lav({T,geo,kit,box,turned,V3});
  const link=()=>new T.TorusGeometry(.075,.022,4,7).scale(1,1.45,1),run=f=>{const L=[];for(let i=0;i<f.n;i++){const[x,y,a]=f(i/(f.n-1));L.push(link().rotateY(i%2*Math.PI/2).rotateZ(a).translate(x,y,0))}return plain(merge(L),[.03,.032,.038],[120,200,0,0])};
  const drop=t=>[0,-t*2.5,0];drop.n=15;geo.chain=run(drop);const sw=t=>[(t-.5)*2.9,-1.15*(1-Math.pow(2*t-1,2)),Math.PI/2+Math.atan(3.1*(t-.5))*.75];sw.n=23;geo.swag=run(sw);
  let q=5;const r=()=>(q=(q*16807)%2147483647)/2147483647,B=[];for(let i=0;i<7;i++){const s=.05+r()*.11;B.push(new T.IcosahedronGeometry(s,0).scale(1,.6,.8+r()*.5).rotateY(r()*6).translate((r()-.5)*.8,s*.35,(r()-.5)*.8))}geo.chips=plain(merge(B),[.11,.105,.11],[230,0,0,0])}
const uVd0=()=>{U.uVd.value=0};
function buildLevel(G){
  small();wares();shards=[];const vd=window.VERDEN3D&&ny()?VERDEN3D.tag(G.theme):(uVd0(),0);if(vd){mFloor=VERDEN3D.gulv;mWall=VERDEN3D.mur}else{mFloor=gFloor;mWall=gWall;gammelFlade().catch(()=>0)}
  for(const m of lvl){scene.remove(m);if(m.isInstancedMesh)m.dispose();else if(m.material!==mProp){m.geometry.dispose();m.renderOrder===3&&m.material.dispose()}}lvl=[];culls=[];if(G.fresh!==2){for(const c of chars.values())kill(c);chars.clear()}level=G;rs=G.seed||7;{const n=Math.round(Math.sqrt(G.g.length));if(n!==N){N=n;lysKort()}}
  const g=G.g,at=(x,y)=>x<0||y<0||x>=N||y>=N?0:g[y*N+x],fl=v=>v===1||v===2,th=G.theme;
  U.uFog.value.setRGB(...th.fog);U.uLava.value.setRGB(...th.sprk||[1,.27,.045]);U.uKerne.value.setRGB(...th.sprk?th.sprk.map(v=>v*.7+.3):[1,.5,.14]);U.uFall.value.setRGB(...th.fall);moteC=th.mote;U.uWarm.value.setRGB(...th.warm);U.uAmb.value.setRGB(...th.amb);scene.background.setRGB(th.fog[0]*.2,th.fog[1]*.2,th.fog[2]*.2);mFloor.color.setRGB(...th.floor.map((q,i)=>q*[.62,.68,.76][i]));mWall.color.setRGB(...th.wall.map((q,i)=>q*[.7,.76,.84][i]));mProp.color.setRGB(...th.wall);
  uNy.value=ny()?1:0;if(ny()){EFTER.stemning(U,th);th.sand?scene.background.setRGB(.36,.2,.105):scene.background.copy(U.uFog.value).multiplyScalar(.12);spot.intensity=EFTER.STEM.maane;spot.angle=EFTER.STEM.kegle;spot.penumbra=1;taageM=EFTER.taager(scene,U,N);lvl.push(...taageM)}else{spot.intensity=3.7;spot.angle=.8;spot.penumbra=.75;taageM=[]}
  GF={fog:U.uFog.value.clone(),amb:U.uAmb.value.clone(),warm:U.uWarm.value.clone(),maane:spot.intensity};spot.color.set(0xc6d2ff);U.uVaad.value=th.vaad||0;U.uSne.value=(th.sne||0)*.8;U.uSand.value=th.sand?1:0;const kl=th.sand||vd&&G.area!=='kaempe'&&th.klit,bu=window.BUND?vd&&(!kl||th.bund&&th.bund.strand)&&BUND.laeg(th,G)?th.bund:(BUND.skjul(),0):0;U.uKlit.value=kl&&!th.sand?1:0;mist.visible=!bu;U.uLyn.value=0
  bakker(G);const S_={},F=mesher(),C=mesher(),I={rail:[],railb:[],post:[],rubble:[],chips:[],chain:[],swag:[]},falls=[],wild=G.land,top=(x,y)=>G.hgt&&G.hgt[y*N+x]||2.15+((x*7+y*13)%5)*.17-((x*3+y*5)%7===0?.7:0);
  const face=(x,z,dx,dz,y0,y1,arch)=>{ // lodret flade med normal (dx,dz)
    const n=arch?4:1;for(let i=0;i<n;i++){const s0=i/n,s1=(i+1)/n,P=s=>dx?[x+1,z+1-s]:[x+s,z+1],a=P(s0),b=P(s1),w=dx?z+1-s0:x+s0,w1=dx?z+1-s1:x+s1;
      const lo=w=>arch?-.55-1.9*Math.pow(1-Math.abs(Math.sin(Math.PI*w/4)),1.7)-(Math.abs(Math.sin(Math.PI*w/4))<.2?11:0):y0,ya=lo(w),yb=lo(w1),k=(w,y)=>[(dx?-w:w)/4,y/4];
      C.q([a[0],ya,a[1]],[b[0],yb,b[1]],[b[0],y1,b[1]],[a[0],y1,a[1]],dx,0,dz,k(w,ya),k(w1,yb),k(w1,y1),k(w,y1))}};
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const v=at(x,y);
    if(kl&&v!==3)continue;
    if(fl(v)&&!(G.svag&&G.svag.has(y*N+x))){F.q([x,0,y+1],[x+1,0,y+1],[x+1,0,y],[x,0,y],0,1,0,[x/4,-(y+1)/4],[(x+1)/4,-(y+1)/4],[(x+1)/4,-y/4],[x/4,-y/4]);
      const room=G.room[y*N+x];
      for(const[dx,dy]of[[1,0],[0,1],[-1,0],[0,-1]]){if(at(x+dx,y+dy))continue;if(dx>0||dy>0)face(x,y,dx,dy,-13,0,!room);
        const px=x+.5+dx*.42,pz=y+.5+dy*.42,ro=dx?Math.PI/2:0,q=wild&&room===1?.62+rr()*.5:rr();if(th.udenRaek&&rr()<th.udenRaek);else if(q<.72)I.rail.push(mtx(px,0,pz,ro+(rr()<.5?Math.PI:0)));else if(q<.88)I.railb.push(mtx(px,0,pz,ro+(rr()<.5?Math.PI:0)));else if(q<.96)I.rubble.push(mtx(px-dx*.1,0,pz-dy*.1,rr()*6,.8+rr()*.4));
        if(((dx?y:x)%3)===0&&q<.9&&!th.udenRaek&&!(wild&&room===1))I.post.push(mtx(dx?px:x,0,dx?y:pz,0,1,.95+rr()*.12));
        if(rr()<.42)I.chips.push(mtx(x+.5+dx*.2,0,y+.5+dy*.2,rr()*6,.8+rr()*.7));
        if(dx>0||dy>0){const c=rr(),ox=x+.5+dx*.57,oz=y+.5+dy*.57,ry=dx?Math.PI/2:0;if(c<.1)I.chain.push(mtx(ox,-.12,oz,ry,1,.7+rr()*.6));else if(c<.19)I.swag.push(mtx(ox,-.15,oz,ry))}
        if(room&&(dx>0||dy>0)&&rr()<.13)falls.push([x,y,dx,dy,-.25])}}
    else if(v===3){const h=top(x,y);if(vd&&h>.5&&!th.trae&&VERDEN3D.har('sten2'))for(let i=0,n=th.murtop?rr()<.42?1:0:2+(rr()*2|0);i<n;i++){const u=th.murtop?th.murtop[(rr()*th.murtop.length)|0]:rr()<.5?'sten2':'sten2_b';const J=th.murtop?S_:I;(J[u]=J[u]||[]).push(mtx(x+.15+rr()*.7,h-.1,y+.15+rr()*.7,rr()*6,.75+rr()*.55,.7+rr()*.5))}C.q([x,h,y+1],[x+1,h,y+1],[x+1,h,y],[x,h,y],0,1,0,[x/4,-(y+1)/4],[(x+1)/4,-(y+1)/4],[(x+1)/4,-y/4],[x/4,-y/4]);
      for(const[dx,dy]of[[1,0],[0,1]]){const w=at(x+dx,y+dy);if(w===3){const h2=top(x+dx,y+dy);if(h2<h)face(x,y,dx,dy,h2,h)}else face(x,y,dx,dy,w?0:-13,h)}}
  }
  // ting på bakkerne og i havet: aldrig på banen og ikke helt oppe ad den
  const spred=(_,liste,hoejde)=>{for(const[l,n,y0,y1,s0,s1]of liste)for(let i=0,t=0;i<n&&t<n*4;t++){const x=ax+rr()*aw,y=ay+rr()*ah,cx=Math.floor(x),cy=Math.floor(y),r=l[0]==='graes'?0:1;let ok=1;for(let j=-r;j<=r&&ok;j++)for(let q=-r;q<=r;q++)if(at(cx+q,cy+j)){ok=0;break}if(!ok)continue;i++;const m=l[(rr()*l.length)|0],k=vd?VERDEN3D.udgave(m,(x*37+y*91)|0):m,h=hoejde?hoejde(x,y):y0+rr()*(y1-y0);(S_[k]=S_[k]||[]).push(mtx(x,h,y,rr()*6,s0+rr()*(s1-s0)))}};
  // tårne og vandfald i afgrunden
  const free=(x,y,r)=>{for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(at(x+i,y+j))return false;return true};let tw=[];
  // knækkede broer på søjler dybt nede
  let ax=N,ay=N,bx=0,by=0;for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(g[y*N+x]){if(x<ax)ax=x;if(x>bx)bx=x;if(y<ay)ay=y;if(y>by)by=y}ax-=6;ay-=6;bx+=6;by+=6;const aw=bx-ax,ah=by-ay,dens=clamp(aw*ah/2900,.7,2.1);
  if(kl)klitter(G,th.sand?1:th.klit.h);if(kl&&!th.sand)spred(I,th.klit.ting.map(([l,n,a,b])=>[l,n*aw*ah/100,0,0,a,b]),(x,y)=>G.klit(x,y)-.08);if(bu&&bu.ting)spred(I,bu.ting.map(([n,...q])=>[[n],...q]),0);
  let br=0;for(let k=0;k<2200&&br<(bu?bu.taarn?9:0:15)*dens&&!kl;k++){const alongX=rr()<.5,len=8+Math.floor(rr()*7),x=ax+Math.floor(rr()*aw),y=ay+Math.floor(rr()*ah),ex=x+(alongX?len:2),ey=y+(alongX?2:len);
    let ok=true;for(let j=y-1;j<=ey&&ok;j++)for(let i=x-1;i<=ex;i++)if(at(i,j)||tw.some(t=>Math.abs(t[0]+1-i)<3&&Math.abs(t[1]+1-j)<3)){ok=false;break}if(!ok)continue;br++;const h=-1.8-rr()*3.2,g0=Math.floor(len*(.35+rr()*.25));for(let j=y-1;j<=ey;j+=2)for(let i=x-1;i<=ex;i+=2)tw.push([i,j]);
    for(let q=0;q<len;q++){if(q===g0||q===g0+1)continue;const near=q===g0-1||q===g0+2;for(let w=0;w<2;w++){const a=x+(alongX?q:w),b=y+(alongX?w:q),h1=h-(near?rr()*.5:0);C.q([a,h1,b+1],[a+1,h1,b+1],[a+1,h1,b],[a,h1,b],0,1,0,[a/4,-(b+1)/4],[(a+1)/4,-(b+1)/4],[(a+1)/4,-b/4],[a/4,-b/4]);
        const m=(alongX?a:b)%4,drop=m===0?-13:h-1-(m===2?0:.7)*1.2;if(alongX){if(w===1)face(a,b,0,1,drop,h1);if(m===0||near)face(a,b,1,0,m===0?-13:h-1.1,h1)}else{if(w===1)face(a,b,1,0,drop,h1);if(m===0||near)face(a,b,0,1,m===0?-13:h-1.1,h1)}}
      if(rr()<.7){const ry=alongX?0:Math.PI/2;I.rail.push(mtx(x+(alongX?q+.5:1.92),h,y+(alongX?1.92:q+.5),ry))}}
    for(const q of[1,g0+3])if(q<len&&rr()<.75)(I.arch=I.arch||[]).push(mtx(x+(alongX?q+.5:1),h,y+(alongX?1:q+.5),alongX?Math.PI/2:0,1.15,1+rr()*.25));
    I.swag.push(mtx(alongX?x+g0+1:x+2.05,h-.1,alongX?y+2.05:y+g0+1,alongX?0:Math.PI/2,1));if(rr()<.6)I.chain.push(mtx(alongX?x+g0-.5:x+2.06,h,alongX?y+2.06:y+g0-.5,0));
    if(rr()<.8)falls.push([alongX?x+g0-1:x,alongX?y:y+g0-1,alongX?1:0,alongX?0:1,h,2])}
  let tn=0;for(let k=0;k<1700&&tn<(bu?bu.taarn?26:0:34)*dens&&!kl;k++){const x=ax+Math.floor(rr()*aw),y=ay+Math.floor(rr()*ah),s=1+Math.floor(rr()*3);if(!free(x,y,3)||tw.some(t=>Math.abs(t[0]-x)+Math.abs(t[1]-y)<5))continue;const h=-1.4-rr()*4.5;tw.push([x,y]);tn++;
    for(let j=0;j<s;j++)for(let i=0;i<s;i++){const q=h-rr()*1.1,a=x+i,b=y+j;C.q([a,q,b+1],[a+1,q,b+1],[a+1,q,b],[a,q,b],0,1,0,[a/4,-(b+1)/4],[(a+1)/4,-(b+1)/4],[(a+1)/4,-b/4],[a/4,-b/4]);face(a,b,1,0,-13,q);face(a,b,0,1,-13,q)}
    if(rr()<.85){const d=rr()<.5;falls.push([x+(d?s-1:0),y+(d?0:s-1),d?1:0,d?0:1,h+.1,Math.min(s,2)])}
    if(rr()<.5)(I.stub=I.stub||[]).push(mtx(x+.5,h-.2,y+.5,rr()*6,1.1));}
  if(G.svag)svagBro(G);F.mesh(mFloor);const cl=C.mesh(mWall);cl.castShadow=true;
  if(falls.length&&!th.nowater&&!kl&&!(bu&&!bu.taarn)){const p=[],u=[];for(const[x,y,dx,dy,h,w=1]of falls){const e=.07,a=dx?[x+1+e,y+.05]:[x+.05,y+1+e],b=dx?[x+1+e,y+w-.05]:[x+w-.05,y+1+e],r=rr();for(const[q,yy,k]of[[a,-12,0],[b,-12,1],[b,h,1],[a,-12,0],[b,h,1],[a,h,0]]){p.push(q[0],yy,q[1]);u.push(k,yy+r*9)}}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));const m=new T.Mesh(g,mWater);m.renderOrder=1;m.frustumCulled=false;scene.add(m);lvl.push(m)}
  for(const p of G.props){const[n,s]=window.TING?TING.prop(p):[p.m,p.s||1];const u=vd?VERDEN3D.udgave(n,p.x*37+p.y*91):n;(I[u]=I[u]||[]).push(mtx(p.x,p.h||0,p.y,p.r||0,s))}if(window.TING)TING.brug(TING.omraade(G));
  if(th.trae&&vd){I.raekke=[...I.rail,...I.railb];I.pael=I.post;I.rail=[];I.railb=[];I.post=[]}if(I.mast)I.sejl=I.mast;
  for(const k in S_)inst(k,S_[k],false); // det, der er strøet uden om banen, kaster ingen skygge
  for(const k in I)inst(k,I[k],!/rubble|bones|coins|chips|chain|swag/.test(k));
  {const w=new T.Mesh(decode('coins'),mProp);w.position.y=-40;w.frustumCulled=false;scene.add(w);lvl.push(w)} // så grafikken er klar, før det første bytte falder
  {const K={};for(const o of G.pots||[])if(!o.gone){const u=vd?VERDEN3D.udgave(o.k,o.x*37+o.y*91):o.k;(K[u]=K[u]||[]).push(o)}for(const k in K){const c=inst(k,K[k].map(o=>mtx(o.x,0,o.y,o.r,o.s)));K[k].forEach((o,i)=>{o._c=c;o._i=i})}}
  bake(G);mist.position.set((ax+bx)/2,-10,(ay+by)/2);hx=G.p.x;hz=G.p.y;
}
/* Sand: i stedet for afgrunden rejser der sig klitter rundt om det, man kan gå på. Hvor man går, er der helt fladt. De er lavest på den side, kameraet ser ind fra, så de aldrig dækker helten */
function klitter(G,hoej=1){
  const g=G.g,K=30,n=N+2*K+1,H_=new Float32Array(n*n),VA=G.vand,fri=(x,y)=>x>=0&&y>=0&&x<N&&y<N&&g[y*N+x]&&!(VA&&VA[y*N+x]),vade=(x,y)=>VA&&x>=0&&y>=0&&x<N&&y<N&&VA[y*N+x],F=[];for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(fri(x,y)&&!(fri(x+1,y)&&fri(x-1,y)&&fri(x,y+1)&&fri(x,y-1)))F.push([x+.5,y+.5]);
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){const x=i-K,y=j-K;if(fri(x,y)||fri(x-1,y)||fri(x,y-1)||fri(x-1,y-1))continue;let d=1e9,q=null;for(const f of F){const e=(f[0]-x)**2+(f[1]-y)**2;if(e<d){d=e;q=f}}d=Math.max(0,Math.sqrt(d)-.6);
    const foran=clamp(((x-q[0])+(y-q[1]))/(d+.6)*.6+.5,0,1),kam=.5+.5*Math.sin(x*.31+y*.12+Math.sin(y*.21)*1.3),lille=.5+.5*Math.sin(x*.7-y*.53+1.2);H_[j*n+i]=(1-Math.exp(-d*.95))*(.95+kam*2+lille*.4)*(1-foran*.66)*hoej;if(hoej<0)H_[j*n+i]=(1-Math.exp(-d*.5))*1.7*hoej+lille*.06;if(vade(x,y)||vade(x-1,y)||vade(x,y-1)||vade(x-1,y-1)){const V=AABEN.vand,q=clamp((d+(Math.sin(x*.83+y*.37)+Math.sin(y*.91-x*.44+2.1))*V.bugt-.15)/V.rand,0,1);H_[j*n+i]=-V.bund*q*q*(3-2*q)-.02}}
  const p=[],m=[],u=[],ix=[],h=(i,j)=>H_[clamp(j,0,n-1)*n+clamp(i,0,n-1)];for(let j=0;j<n;j++)for(let i=0;i<n;i++){p.push(i-K,h(i,j),j-K);const q=V3(h(i-1,j)-h(i+1,j),2,h(i,j-1)-h(i,j+1)).normalize();m.push(q.x,q.y,q.z);u.push((i-K)/4,-(j-K)/4)}
  for(let j=0;j<n-1;j++)for(let i=0;i<n-1;i++){const x=i-K,y=j-K;if(x>=0&&y>=0&&x<N&&y<N&&g[y*N+x]===3)continue;const a=j*n+i;if(hoej<0&&H_[a]<-1.45&&H_[a+1]<-1.45&&H_[a+n]<-1.45)continue; /* helt nede under havet */ix.push(a,a+n,a+1,a+1,a+n,a+n+1)}
  const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(p,3));q.setAttribute('normal',new T.Float32BufferAttribute(m,3));q.setAttribute('uv',new T.Float32BufferAttribute(u,2));q.setIndex(ix);const x=new T.Mesh(q,mFloor);x.receiveShadow=true;scene.add(x);lvl.push(x);G.dyb=VA?(X,Y)=>{const a=Math.floor(X),b=Math.floor(Y),p=X-a,q=Y-b,i=a+K,k=b+K;return Math.min(0,(h(i,k)*(1-p)+h(i+1,k)*p)*(1-q)+(h(i,k+1)*(1-p)+h(i+1,k+1)*p)*q)}:null;G.klit=(X,Y)=>h(Math.round(X)+K,Math.round(Y)+K);
  for(const o of G.props)if(o.klit)o.h=h(Math.round(o.x)+K,Math.round(o.y)+K)-.12}
function bake(G){
  const S=N*LR,a=new Float32Array(S*S*3),dx=new Float32Array(S*S),dy=new Float32Array(S*S),g=G.g,A=lite.image.data,B=liteD.image.data;
  for(const l of G.lights){const r=l.r||6,x0=Math.max(0,Math.floor((l.x-r)*LR)),x1=Math.min(S-1,Math.ceil((l.x+r)*LR)),y0=Math.max(0,Math.floor((l.y-r)*LR)),y1=Math.min(S-1,Math.ceil((l.y+r)*LR)),ch=l.c==='lava'?2:l.c==='cold'?1:0;
    for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++){const x=(i+.5)/LR,y=(j+.5)/LR,ex=l.x-x,ey=l.y-y,d=Math.hypot(ex,ey);if(d>r)continue;let v=Math.pow(1-d/r,ch===2?1:1.5)*(l.i||1);
      if(ch<2){const n=Math.ceil(d*2.5);let s=1;for(let k=1;k<n;k++){const q=g[((y+ey*k/n)|0)*N+((x+ex*k/n)|0)];if(q===3){s=0;break}}v*=s}
      const o=j*S+i;a[o*3+ch]+=v;if(ch<2&&d>.01){dx[o]+=ex/(d+.5)*v;dy[o]+=ey/(d+.5)*v}}}
  const solid=(x,y)=>g[y*N+x]===3,E=G.earth,ea=(x,y)=>E[clamp(y,0,N-1)*N+clamp(x,0,N-1)];
  for(let j=0;j<S;j++)for(let i=0;i<S;i++){const o=j*S+i,x=(i+.5)/LR,y=(j+.5)/LR,cx=x|0,cy=y|0;let ao=1;
    for(let q=-1;q<=1;q++)for(let p=-1;p<=1;p++)if(solid(cx+p,cy+q)){const d=Math.hypot(Math.max(cx+p-x,0,x-cx-p-1),Math.max(cy+q-y,0,y-cy-q-1));ao=Math.min(ao,.42+d*.75)}
    const m=Math.hypot(dx[o],dy[o])||1,s=a[o*3]+a[o*3+1]+.001,k=Math.min(1,m/s)/m;
    A[o*4]=Math.min(255,Math.sqrt(a[o*3]/1.6)*255);A[o*4+1]=Math.min(255,Math.sqrt(a[o*3+1]/1.6)*255);A[o*4+2]=Math.min(255,a[o*3+2]*255);A[o*4+3]=ao*255;B[o*4]=127.5+127.5*dx[o]*k;B[o*4+1]=127.5+127.5*dy[o]*k;B[o*4+2]=(q=>q===1||q===2?255:0)(g[(y|0)*N+(x|0)]);if(E){const u=x-.5,w=y-.5,i0=Math.floor(u),j0=Math.floor(w),p=u-i0,q=w-j0;B[o*4+3]=Math.min(255,255*((ea(i0,j0)*(1-p)+ea(i0+1,j0)*p)*(1-q)+(ea(i0,j0+1)*(1-p)+ea(i0+1,j0+1)*p)*q))}else B[o*4+3]=0}
  lite.needsUpdate=liteD.needsUpdate=true;
}

/* ---------- Figurer ---------- */
const ny=()=>window.LOOK&&LOOK.on;
function makeChar(k,look={}){
  const K={...(KIND[k]||KIND.skel),...look};if(/^Q_/.test(K.m)&&!PAKUD.har(K.m)&&!(k==='ulv'&&ny()&&window.M3&&M3.til('ulv'))){K.m='E_krop';K.rig='spider'}if(ny()&&K.m==='imp'&&PAKUD.har('E_krop'))K.m='E_krop';const U=k==='ulv'&&ny()&&window.M3&&M3.til('ulv')?M3.ulv(K.rim):null,gm=U?U.geo:decode(K.m),mat=U?U.mat:charMat(K.rim,ny()?{ny:1}:{}),mesh=LET.net(new T.SkinnedMesh(gm,mat)),bones=BN.map(n=>{const b=new T.Bone();b.name=n;return b}),rest={},r=U?U.rig:K.rig==='spider'?null:RIG[K.rig];
  if(r){for(const n of BN){if(n==='root'){rest.root=V3(0,0,0);continue}const s=n.endsWith('R')?-1:1,q=r[n]||r[n.slice(0,-1)];rest[n]=V3(q[0]*s,q[1],q[2])}
    for(const n in PAR){const q=r.led&&r.led[n]||PAR[n];bones[BI[q]].add(bones[BI[n]]);bones[BI[n]].position.copy(rest[n]).sub(rest[q])}}
  else for(const n of BN){if(n==='root')continue;bones[0].add(bones[BI[n]]);if(/hips|spine|head/.test(n))bones[BI[n]].position.set(0,.3,n==='hips'?-.05:0);else bones[BI[n]].position.set(n.endsWith('R')?-.09:.09,.3,0)}
  mesh.add(bones[0]);mesh.updateMatrixWorld(true);mesh.bind(new T.Skeleton(bones));mesh.castShadow=mesh.receiveShadow=true;mesh.frustumCulled=false;
  const g=new T.Group();g.add(mesh);g.scale.setScalar(K.s);scene.add(g);
  const c={g,mesh,mat,b:bones,K,P:new Float32Array(BN.length*3),Q:new Float32Array(BN.length*3),hy:0,hyT:0,w:{},rest};
  for(const s of['R','L'])if(r&&K['w'+s.toLowerCase()])arm(c,s,K['w'+s.toLowerCase()]);return c;
}
function arm(c,s,name){if(c.ny)return;if(c.w[s]){if(c.w[s].n===name)return;c.w[s].m.parent.remove(c.w[s].m)}const r=RIG[c.K.rig],k=s==='R'?-1:1;delete c.w[s];if(!name)return;const m=new T.Mesh(decode(name),c.mat);m.position.set((r.hand[0]-r.fore[0])*k,r.hand[1]-r.fore[1],r.hand[2]-r.fore[2]);if(name==='shield'){m.position.set(.04,-.12,.05);m.rotation.set(0,.9,0)}m.castShadow=true;m.frustumCulled=false;c.b[BI['fore'+s]].add(m);c.w[s]={n:name,m}}
function kill(c){scene.remove(c.g);if(c.slut)c.slut();if(!c.mesh)return;c.mesh.skeleton.dispose();c.mat.dispose()}
const st=(c,n,x,y,z)=>{const i=BI[n]*3;c.Q[i]=x;c.Q[i+1]=y;c.Q[i+2]=z};
function pose(c,e,t,dt){
  if(c.ny)return c.styr(e,t,dt);
  const Q=c.Q;Q.fill(0);const w=e.walk||0,m=e.mv||0,s=Math.sin(w),co=Math.cos(w),br=Math.sin(t*2+(e.seed||0)),K=c.K;let sp=14,hy=0,tilt=0;
  if(K.rig==='spider'){const N1=['armR','foreR','legR','shinR','armL','foreL','legL','shinL'];N1.forEach((n,i)=>{const sd=i<4?-1:1,ph=w*1.6+((i+(i>3?1:0))%2)*Math.PI+i*.3;st(c,n,0,Math.sin(ph)*.32*m,sd*(Math.max(0,Math.cos(ph))*.3*m+br*.015))});
    const a=e.windK||0,k=e.sw>0?1:0;st(c,'spine',-.55*a+.25*k,0,0);st(c,'head',-.55*a+.4*k,0,0);st(c,'hips',.12*a+.03*br,Math.sin(w*1.6)*.08*m,0);if(a){st(c,'armR',-.9*a,0,-.5*a);st(c,'armL',-.9*a,0,.5*a)}hy=.05*k;sp=20}
  else{
    st(c,'legR',-s*.75*m,0,-.04);st(c,'legL',s*.75*m,0,.04);st(c,'shinR',Math.max(0,co)*1.05*m+.06,0,0);st(c,'shinL',Math.max(0,-co)*1.05*m+.06,0,0);hy=-Math.abs(s)*.05*m+br*.008;
    st(c,'cape',.12+.55*m+.05*Math.sin(t*3+w),.05*s*m,0);st(c,'cape2',.1+.25*m+.1*Math.sin(t*3.4+w-.8),0,0);
    if(e.pl){sp=heroPose(c,e,t,s,co,br)||26;hy=c.hyT}else(foePose[e.k==='npc'&&K.rig!=='ulv'?'npc':K.pose||e.k]||foePose.skel)(c,e,t,s,br);if(K.rig==='ulv')hy=c.hyU;
  }
  if(K.rig==='ulv'&&(e.stag>0||e.dead)){sp=ulvFald(c,e,t)}
  else if(e.stag>0&&!e.dead){const q=Math.min(1,e.stag*5)*(1-.35*Math.sin(t*22)*Math.min(1,e.stag*2)*.3);if(K.rig==='spider'){st(c,'spine',-.7*q,0,.25*q);st(c,'head',-.4*q,0,0);hy=.05*q}else{st(c,'spine',-.55*q,.25*q,.12*q);st(c,'head',-.7*q,0,.2*q);st(c,'armR',.5*q,0,-1.05*q);st(c,'armL',.35*q,0,1.1*q);st(c,'foreR',-.5,0,0);st(c,'foreL',-.4,0,0);st(c,'legR',.5*q,0,-.12);st(c,'legL',-.35*q,0,.12);st(c,'shinR',.5*q,0,0);hy-=.07*q}sp=26}
  else if(e.hurt>0&&!e.pl&&!e.dead){const q=e.hurt*7;for(const[n,x]of[['spine',-.28],['head',-.35]])Q[BI[n]*3]+=x*q;sp=30}
  if(e.dead){const k=Math.min(1,e.dead*2.6),q=k*k*(3-2*k);tilt=q;if(K.rig==='ulv');else if(K.rig==='spider'){for(const n of['armR','foreR','legR','shinR'])st(c,n,0,0,1.1*q);for(const n of['armL','foreL','legL','shinL'])st(c,n,0,0,-1.1*q)}else{st(c,'armR',-.6*q,0,-1.1*q);st(c,'armL',-.4*q,0,1.2*q);st(c,'legR',.2*q,0,-.35*q);st(c,'legL',-.5*q,0,.2*q);st(c,'shinL',.9*q,0,0);st(c,'head',.5*q,.4*q,0);st(c,'cape',0,0,0)}sp=12}
  const k=1-Math.exp(-dt*sp);for(let i=0;i<Q.length;i++)c.P[i]+=(Q[i]-c.P[i])*k;
  c.hy+=(hy-c.hy)*k;for(let i=0;i<BN.length;i++)c.b[i].rotation.set(c.P[i*3],c.P[i*3+1],c.P[i*3+2]);const rh=c.rest.hips;if(rh)c.b[1].position.y=rh.y+c.hy;
  if(e.T&&e.T.rolle==='skal'&&!e.dead){c.vt=(c.vt||0)+((e.stag>.25?1:0)-(c.vt||0))*(1-Math.exp(-dt*14));tilt=c.vt}
  const dyr=K.rig==='ulv';c.b[0].rotation.x=K.rig==='spider'||dyr?0:-1.5*tilt;c.b[0].rotation.z=K.rig==='spider'?Math.PI*tilt:dyr?1.45*tilt:0;c.b[0].position.y=K.rig==='spider'?.45*tilt:tilt*.14;
}
/* Løb: knæene op, kroppen frem og et lille svæv i hvert skridt. Kun benene hører til løbet, så helten kan slå og løbe på samme tid */
function legs(c,m,s,co){
  if(m>.7){st(c,'legR',-s*.86-.2,0,-.03);st(c,'legL',s*.86-.2,0,.03);st(c,'shinR',.22+Math.max(0,co)*1.5,0,0);st(c,'shinL',.22+Math.max(0,-co)*1.5,0,0);c.hyT=-.05+Math.abs(co)*.1}
  else{st(c,'legR',-s*.6*m*1.6,0,-.04);st(c,'legL',s*.6*m*1.6,0,.04);st(c,'shinR',Math.max(0,co)*1.3*m+.06,0,0);st(c,'shinL',Math.max(0,-co)*1.3*m+.06,0,0);c.hyT=-Math.abs(s)*.05*m}
}
function heroPose(c,p,t,s,co,br){
  const m=p.mv,fast=m>.7,run=fast?.36:.2*m,style=c.K.style||'dual';legs(c,m,s,co);c.hyT+=br*.008*(1-m);c.b[0].rotation.z=0;c.b[1].rotation.z=0;
  if(m)st(c,'hips',0,-s*.12*m,c.roll||0);if(fast){st(c,'cape',.74+.08*Math.sin(t*9),.08*s,0);st(c,'cape2',.35+.16*Math.sin(t*10-.8),0,0)}
  let k=p.atk>0?1-p.atk/(p.cdm||.4):1;
  st(c,'spine',run+.08+br*.015,s*.26*m,(c.roll||0)*.5);st(c,'head',-run*.7,s*.12*m,0);
  if(p.spin>0){const a=t*24;c.b[0].rotation.y=a;st(c,'armR',-1.25,-.2,-.9);st(c,'armL',-1.25,.2,.9);st(c,'foreR',-.15,0,0);st(c,'foreL',-.15,0,0);st(c,'spine',.12,0,0);return}
  c.b[0].rotation.y=0;
  if(p.dash>0){c.hyT=-.18;st(c,'spine',.95,0,0);st(c,'head',-.6,0,0);st(c,'armR',.9,0,-.35);st(c,'armL',.9,0,.35);st(c,'legR',-1,0,0);st(c,'legL',.8,0,0);st(c,'cape',1.4,0,0);return 34}
  if(fast&&style==='dual'){st(c,'armR',.62+s*.3,0,-.5);st(c,'armL',.62-s*.3,0,.5);st(c,'foreR',-.42,0,.1);st(c,'foreL',-.42,0,-.1)}
  else if(style==='dual'||style==='melee'){st(c,'armR',-.28+s*.6*m,0,-.42);st(c,'armL',-.28-s*.6*m,0,.42);st(c,'foreR',-.85,0,.1);st(c,'foreL',-.85,0,-.1)}
  else{st(c,'armR',-.55+s*.15*m,0,-.25);st(c,'foreR',-1.0,0,0);st(c,'armL',-.25-s*.4*m,0,.3);st(c,'foreL',-.5,0,0)}
  if(p.guard>0){st(c,'spine',.18,0,0);st(c,'head',.1,0,0);if(style==='dual'){st(c,'armR',-1.5,.55,.35);st(c,'armL',-1.5,-.55,-.35);st(c,'foreR',-.95,0,.55);st(c,'foreL',-.95,0,-.55)}else if(style==='melee'){st(c,'armL',-1.45,-.5,-.2);st(c,'foreL',-.8,0,-.4);st(c,'armR',-.1,0,-.5);st(c,'foreR',-1.1,0,0);st(c,'spine',.3,.5,0)}else{st(c,'armR',-1.6,.3,0);st(c,'foreR',-.6,0,.3);st(c,'armL',-1.6,-.3,0);st(c,'foreL',-.6,0,-.3)}if(!m){st(c,'legR',.35,0,-.12);st(c,'legL',-.4,0,.12);st(c,'shinR',.3,0,0);st(c,'shinL',.35,0,0)}return 30}
  if(p.cast>0){st(c,'spine',-.12,0,0);st(c,'armL',-1.75,0,.3);st(c,'foreL',-.15,0,0);st(c,'armR',-1.5,0,-.35);st(c,'foreR',-.25,0,0);return 30}
  if(p.atk>0&&p.big&&style==='dual'){const q=clamp((k-.06)/.16,0,1);st(c,'spine',lerp(-.38,.62,q),0,0);st(c,'head',lerp(.2,-.3,q),0,0);for(const[n,s]of[['R',-1],['L',1]]){st(c,'arm'+n,lerp(-2.9,-.75,q),0,s*.28);st(c,'fore'+n,lerp(-1,-.12,q),0,0)}if(!m){st(c,'legL',-.6*q,0,.05);st(c,'legR',.55*q,0,-.05);st(c,'shinR',.4*q,0,0)}return 44}
  if(p.atk>0){const q=clamp(k/.26,0,1)*2-1,d=p.n%2?1:-1;
    if(style==='melee'){st(c,'spine',.1+.28*(q+1)*.5,-.7*q,0);st(c,'armR',lerp(-2.7,-.75,(q+1)/2),0,-.35);st(c,'foreR',lerp(-.9,-.1,(q+1)/2),0,0);if(!m){st(c,'legL',-.45,0,.05);st(c,'legR',.35,0,-.05)}}
    else{st(c,'spine',.24,q*.95*d,0);st(c,'head',-.1,-q*.6*d,0);const A=d>0?'R':'L',B=d>0?'L':'R',z=d>0?-1:1;st(c,'arm'+A,-1.35,-q*.9*z*-1,z*.55*(1-q)*.8);st(c,'fore'+A,-.25-.5*(1-q)*.5,0,0);st(c,'arm'+B,.35,0,-z*.55);st(c,'fore'+B,-.7,0,0);if(!m){st(c,'legL',-.45*d,0,.05);st(c,'legR',.45*d,0,-.05)}}return 44}
}
/* ulven: et løb i spring, hvor for- og bagben går hver for sig, og kroppen bøjer imellem dem */
function ulvFald(c,e,t){if(e.dead){for(const[n,x]of[['armR',.5],['armL',.2],['legR',-.4],['legL',-.7],['foreR',-.5],['foreL',-.3],['shinR',.5],['shinL',.3],['head',.35],['cape',.5]])st(c,n,x,0,0);return 12}
  const q=Math.min(1,e.stag*5);st(c,'head',.7*q,.3*Math.sin(t*9)*q,.3*q);st(c,'spine',.2*q,0,0);st(c,'armR',-.5*q,0,-.25*q);st(c,'armL',-.35*q,0,.25*q);st(c,'legR',.4*q,0,0);st(c,'legL',.3*q,0,0);return 24}
const foePose={
  ulv(c,e,t,s,br){const w=(e.walk||0)*1.25,m=e.mv||0,a=e.windK||0,k=e.sw>0||e.luft>0?1:0,g=m>.55?1:0,f=q=>Math.sin(w+q);
    if(g){st(c,'armR',-f(0)*.95*m,0,0);st(c,'armL',-f(.45)*.95*m,0,0);st(c,'foreR',Math.max(0,-Math.cos(w))*-1.1*m,0,0);st(c,'foreL',Math.max(0,-Math.cos(w+.45))*-1.1*m,0,0);st(c,'legR',f(.5)*.9*m,0,0);st(c,'legL',f(.9)*.9*m,0,0);st(c,'shinR',Math.max(0,Math.cos(w+.5))*.9*m,0,0);st(c,'shinL',Math.max(0,Math.cos(w+.9))*.9*m,0,0);st(c,'spine',f(-.3)*.16*m,0,0);st(c,'hips',-f(-.3)*.14*m,0,0);st(c,'head',-f(-.1)*.12*m,0,0);st(c,'cape',.25+.2*f(1),0,0);st(c,'cape2',.15*f(.4),0,0);c.hyU=Math.cos(w+.3)*.07*m}
    else{st(c,'armR',-s*.5*m,0,0);st(c,'armL',s*.5*m,0,0);st(c,'foreR',-Math.max(0,Math.cos(w))*.5*m,0,0);st(c,'foreL',-Math.max(0,-Math.cos(w))*.5*m,0,0);st(c,'legR',s*.5*m,0,0);st(c,'legL',-s*.5*m,0,0);st(c,'shinR',.05,0,0);st(c,'shinL',.05,0,0);st(c,'head',.18+br*.03,Math.sin(t*.8+e.seed)*.25*(1-m),0);st(c,'spine',br*.012,0,0);st(c,'cape',-.12+.08*Math.sin(t*2+e.seed),.2*Math.sin(t*2.6+e.seed),0);c.hyU=0}
    if(a){st(c,'spine',.3*a,0,0);st(c,'hips',-.12*a,0,0);st(c,'head',-.1*a,0,0);st(c,'armR',-.55*a,0,0);st(c,'armL',-.45*a,0,0);st(c,'foreR',.7*a,0,0);st(c,'foreL',.6*a,0,0);st(c,'legR',.3*a,0,0);st(c,'legL',.3*a,0,0);c.hyU=-.1*a}
    if(k){st(c,'spine',-.4,0,0);st(c,'head',-.35,0,0);st(c,'armR',-1.1,0,0);st(c,'armL',-1.2,0,0);st(c,'legR',.8,0,0);st(c,'legL',.7,0,0);c.hyU=.12}
    },
  npc(c,e,t,s,br){st(c,'spine',.04+br*.03,Math.sin(t*.4+e.seed)*.1,0);st(c,'head',.03,Math.sin(t*.6+e.seed*2)*.25,0);st(c,'armR',-.15+br*.03,0,-.18);st(c,'foreR',-.6,0,.35);st(c,'armL',-.15-br*.03,0,.18);st(c,'foreL',-.65,0,-.35)},
  archer(c,e,t,s,br){const a=e.windK||0,k=e.sw>0?1:0;st(c,'spine',.1+br*.03,.75*a,0);st(c,'head',-.05,-.7*a,0);st(c,'armL',-.3-s*.3*e.mv-1.25*a,0,.15+.2*a);st(c,'foreL',-.5+.5*a,0,0);st(c,'armR',-.3+s*.3*e.mv-1.15*a,0,-.2-.6*a);st(c,'foreR',-.8-1.3*a+1.2*k,0,0)},
  wraith(c,e,t,s,br){const a=e.windK||0,k=e.sw>0?1:0;st(c,'spine',.45+br*.08-.4*a+.4*k,Math.sin(t*1.7+e.seed)*.15,0);st(c,'head',-.35,0,Math.sin(t*2+e.seed)*.12);st(c,'armR',-1.0-1.3*a+.7*k+br*.1,0,-.35);st(c,'armL',-1.0-1.3*a+.7*k-br*.1,0,.35);st(c,'foreR',-.5+.3*k,0,0);st(c,'foreL',-.5+.3*k,0,0);st(c,'legR',.5+br*.1,0,0);st(c,'legL',.5-br*.1,0,0);st(c,'shinR',.3,0,0);st(c,'shinL',.3,0,0);c.hy=.18+Math.sin(t*2.2+e.seed)*.07},
  demon(c,e,t,s,br){const a=e.windK||0,k=e.sw>0?1:0;st(c,'spine',.24+br*.035-.4*a+.5*k,s*.1*e.mv,0);st(c,'head',-.15-.2*a,Math.sin(t*.6)*.12,0);st(c,'armR',-.5+s*.25*e.mv-2.1*a-.6*k,0,-.2);st(c,'foreR',-.75+.5*a,0,0);st(c,'armL',-.4-s*.25*e.mv-1.9*a,0,.3);st(c,'foreL',-.9+.4*a,0,0)},
  skel(c,e,t,s,br){const a=e.windK||0,k=e.sw>0?1:0;st(c,'spine',.3+br*.04-.25*a+.35*k,.5*a-.6*k,0);st(c,'head',-.15+br*.05,-.3*a,Math.sin(t*1.3+e.seed)*.08);st(c,'armR',-.35-s*.3*e.mv-2.1*a-.5*k,0,-.25);st(c,'foreR',-.85+.6*k,0,0);st(c,'armL',-.75+s*.3*e.mv,0,.3);st(c,'foreL',-.9,0,0)},
  cult(c,e,t,s,br){const a=e.windK||0;st(c,'spine',.12-.2*a,0,0);st(c,'head',.1-.3*a,0,0);st(c,'armR',-.7-1.1*a,0,-.2);st(c,'foreR',-1.0+.7*a,0,0);st(c,'armL',-.4-1.8*a,0,.25+.2*a);st(c,'foreL',-.9+.6*a,0,0)},
  brute(c,e,t,s,br){const a=e.windK||0,k=e.sw>0?1:0;st(c,'spine',.28+br*.03-.45*a+.55*k,s*.12*e.mv,0);st(c,'head',-.2,0,0);st(c,'armR',-.3+s*.3*e.mv-2.5*a-1*k,0,-.15);st(c,'foreR',-.7+.5*k,0,0);st(c,'armL',-.35-s*.3*e.mv-1.6*a,0,.25);st(c,'foreL',-.8,0,0)},
  boss(c,e,t,s,br){const a=e.windK||0,k=e.sw>0?1:0;st(c,'spine',.06+br*.04-.3*a+.3*k,Math.sin(t*.8)*.08,0);st(c,'head',.05-.25*a,Math.sin(t*.7)*.15,0);st(c,'armR',-.45-1.6*a-.4*k,0,-.2-.3*a);st(c,'foreR',-1.05+.8*a,0,0);st(c,'armL',-.5-2*a,0,.3+.4*a);st(c,'foreL',-.8+.4*a,0,0);c.hy=.12+br*.07;st(c,'legR',.12*Math.sin(t*1.5),0,0);st(c,'legL',-.12*Math.sin(t*1.5),0,0)}
};
const yaw=a=>Math.atan2(Math.cos(a),Math.sin(a)),turn=(c,a,k)=>{let d=yaw(a)-c.g.rotation.y;d=((d+Math.PI)%TAU+TAU)%TAU-Math.PI;c.g.rotation.y+=d*k};
const v=V3(0,0,0),hand=(c,n,x,y,z)=>{v.set(x,y,z);if(c.ny)v.applyMatrix4(c.bn[n==='spine'?'sp3':n].matrixWorld);else c.b[BI[n]].localToWorld(v);return v},vpkt=(c,p)=>c.ny?p.applyMatrix4(c.w.R.m.matrixWorld):c.w.R.m.localToWorld(p);
const NYT={aander:[.16,.42,.24,.5],sanger:[.6,.42,.12,.5],jager:[.42,.14,.1,.35]};   // farvetone på fjender med en opgave i det nye look
// højst et par nye figurer pr. billede, når en flok kommer til syne. friNu: området er nyt, eller figurerne skiftes, så alle skal være der med det samme
let nyeNu=0,friNu=1;
function sync(e,t,dt){
  let c=chars.get(e);if(!c){if(chars.size>90||!e.pl&&!friNu&&nyeNu>=LET.YD.nye)return;nyeNu++;c=ny()&&LOOK.lav(e)||makeChar(e.look||e.k||'hero',e.lk);c.g.rotation.y=yaw(e.a);chars.set(e,c);if(e.tint&&!(c.ny&&e.T&&e.T.ny&&!e.lk))c.mat.userData.u.uTint.value.set(...e.tint);if(e.k==='npc'&&c.K&&c.K.h3)c.mat.userData.u.uTint.value.w*=c.K.h3.person?0:.35;else if(c.K&&c.K.h3&&(c.K.h3.person||e.sid==='mads'))c.mat.userData.u.uTint.value.w*=c.K.h3.navn==='skygge'?.25:c.K.h3.person?0:.35;if(c.ny&&NYT[e.k]&&!e.lk)c.mat.userData.u.uTint.value.set(...NYT[e.k]);if(e.toning){const u=c.mat.userData.u;if(!(c.ny&&window.M3&&M3.egen(e)))u.uTint.value.set(...e.toning);if(e.T.farve){const[r,g,b]=e.T.farve,k=(c.ny&&window.M3&&M3.egen(e)?.16:.5)/Math.max(r,g,b);u.uRim.value.setRGB(r*k,g*k,b*k);if(u.uGl)u.uGl.value.x=0}}if(e.sc)c.g.scale.multiplyScalar(e.sc)}
  c.seen=t;const far=Math.hypot(e.x-hx,e.y-hz),near=far<vr;c.g.visible=near;if(c.mesh)c.mesh.castShadow=far<12.5;if(!near)return c;
  c.g.position.set(e.x,e.fald?e.fh||0:e.dead>5?-(e.dead-5)*.3:0,e.y);const dyb=G.vand&&G.dyb&&!e.fald&&!(G.bro&&G.bro[(e.y|0)*N+(e.x|0)])?G.dyb(e.x,e.y):0;if(dyb<0){c.g.position.y+=dyb;if(dyb<-.2&&!e.dead&&!e.T?.fly)vandring(e,t,dt)}if(e.born>0)c.g.position.y=-e.born*3;if(e.hojt>0)c.g.position.y=e.hojt;if(e.usyn>0)c.g.visible=false;const r0=c.g.rotation.y;turn(c,e.a,1-Math.exp(-dt*(e.pl?34:14)));
  if(e.pl&&dt>0){let d=c.g.rotation.y-r0;c.roll=lerp(c.roll||0,clamp(-d/dt*.022,-.3,.3)*e.mv,1-Math.exp(-dt*16))}
  e.windK=e.wind>0?Math.min(1,(1-e.wind/(e.wm||.5))*2.2):0;if(e.vip||c.vippet)vipper(c,e,dt);if(e.flyv)c.g.position.y+=e.flyv.h*4*Math.max(0,1-e.flyv.t/TYNGDE.flyv.t)*e.flyv.t/TYNGDE.flyv.t;pose(c,e,t,(e.frz>0||e.holdt>t)&&!e.dead?dt*.15:dt);c.mat.userData.u.uFlash.value=e.hurt>0&&!e.pl?clamp(e.hurt*4-.2,0,.42):0;return c;
}
/* den, der bliver ramt, vipper hele kroppen væk fra slaget og retter sig op igen */
function vipper(c,e,dt){const V=e.vip,r=c.g.rotation;if(!V||V.l<.004){r.x=r.z=0;c.vippet=0;e.vip=null;return}if(!c.vippet){r.order='YXZ';c.vippet=1}const s=Math.sin(r.y),k=Math.cos(r.y);r.x=V.x*s+V.y*k;r.z=-(V.x*k-V.y*s);const f=Math.exp(-dt*TYNGDE.vipRo);V.x*=f;V.y*=f;V.l*=f}
/* ringe og sprøjt om benene på den, der vader */
function vandring(e,t,dt){const r=(e.T&&e.T.r||.35)+.18,k=(t*.9+(e.seed||e.x))%1;dd.add(e.x,-.09,e.y,r*(1+k*.9),0,[.32,.46,.46],5,.55*(1-k),e.x);if(e.mv>.3){dd.add(e.x,-.08,e.y,r*1.05,0,[.5,.66,.66],5,.5,e.y);if(Math.random()<dt*14)part.add(e.x+Math.random()*.5-.25,.02+Math.random()*.25,e.y+Math.random()*.5-.25,[.4,.55,.6],.09)}}
const HL={},hexL=c=>{const k=c.join();return HL[k]||(HL[k]=new T.Color(...c.map(v=>Math.min(1,v))).getHex())};
const hex=s=>{const c=new T.Color(s);return[c.r,c.g,c.b]},HX={};const col=s=>HX[s]||(HX[s]=hex(s.slice(0,7)));
const ISB=[.2,.62,1],PUR=[.5,.2,1],BLU=[.1,.42,1],ORG=[1,.38,.08],GOL=[1,.66,.18],BLA=[.3,.62,1],ANF=[1,.42,.1];
let moteC=[[1,.4,.1],[.1,.35,.4]];const motes=Array.from({length:170},(_,i)=>({x:Math.random()*30-15,y:Math.random()*7-4,z:Math.random()*30-15,s:Math.random(),v:.1+Math.random()*.4}));
/* dag, nat og vejr: farverne ganges på områdets egne, og det, der falder, er ét net, som grafikkortet selv flytter */
/* fodspor efter helten, som et udseende kan give */
const FSPOR=[];function fodspor(p,S_,dt){const s=FSPOR[0];if(p.mv>.3&&(!s||Math.hypot(s.x-p.x,s.y-p.y)>.42)){const k=(s?-s.k:1);FSPOR.unshift({x:p.x-Math.sin(p.mdir??p.a)*.14*k,y:p.y+Math.cos(p.mdir??p.a)*.14*k,t:0,k,r:Math.random()});if(FSPOR.length>16)FSPOR.pop()}
  for(const q of FSPOR){q.t+=dt;const a=1-q.t/1.7;if(a<=0)continue;dd.add(q.x,.03,q.y,.2,0,S_.c,5,a*.55,q.r*9);bb.add(q.x+Math.sin(q.t*3+q.r*9)*.12,.1+q.t*S_.op,q.y,.11,.11,S_.c,1,a*.9)}while(FSPOR.length&&FSPOR[FSPOR.length-1].t>1.7)FSPOR.pop()}
let GF=null,taageM=[],nedb=null;const NEDB=[{v:[-1.6,-19,1.2],l:.42,b:.011,c:[.5,.62,.78],a:.42,sw:0},{v:[-.7,-1.7,.4],l:.045,b:.045,c:[.82,.9,1],a:.85,sw:.7},{v:[-.9,-1.2,.5],l:.045,b:.045,c:[.3,.27,.25],a:.8,sw:.8},{v:[-5.5,-2.6,3.2],l:.1,b:.03,c:[3,1.05,.25],a:.9,sw:.5},{v:[.12,.3,-.1],l:.05,b:.05,c:[.35,1.5,1.05],a:.75,sw:1.1},{v:[-6.5,-.5,4.2],l:.13,b:.016,c:[1.1,.78,.46],a:.5,sw:.35},{v:[-.6,-1,.4],l:.055,b:.045,c:[1.15,.5,.8],a:.85,sw:1},{v:[-1.4,-.35,.9],l:.035,b:.035,c:[1.5,.9,2.6],a:.8,sw:1.2}];
function nedboer(){const n=1000,P=new Float32Array(n*12),Q=new Float32Array(n*16),I_=new Uint16Array(n*6);for(let i=0;i<n;i++){const r=[Math.random(),Math.random(),Math.random(),Math.random()];for(let j=0;j<4;j++){P.set([j%2*2-1,(j>>1)*2-1,0],(i*4+j)*3);Q.set(r,(i*4+j)*4)}I_.set([0,1,2,1,3,2].map(q=>q+i*4),i*6)}const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('aR',new T.BufferAttribute(Q,4));g.setIndex(new T.BufferAttribute(I_,1));
  nedb=new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{uT:U.uT,uC:{value:V3(0,0,0)},uV:{value:V3(0,-1,0)},uK:{value:new T.Vector4()},uA:{value:0},uCo:{value:V3(1,1,1)}},
    vertexShader:`attribute vec4 aR;uniform float uT,uA;uniform vec3 uC,uV;uniform vec4 uK;varying vec2 vU;varying float vA,vR;void main(){vU=position.xy;vR=aR.w;vec3 B=vec3(27.,13.,27.),p=aR.xyz*B+uV*uT*(.75+.5*aR.w);p.x+=sin(uT*1.4+aR.w*50.)*uK.z;p.z+=cos(uT*1.1+aR.w*37.)*uK.z;p=mod(p-uC,B)-B*.5+uC+vec3(0.,4.2,0.);vec4 a=viewMatrix*vec4(p,1.);vec2 d=normalize((viewMatrix*vec4(normalize(uV),0.)).xy+1e-4),s=vec2(-d.y,d.x);float z=.65+.7*aR.w;a.xy+=d*position.y*uK.x*z+s*position.x*uK.y*z;vA=uA*smoothstep(13.5,9.,length(p.xz-uC.xz))*step(aR.w*.98,uA+.02);gl_Position=projectionMatrix*a;}`,
    fragmentShader:`uniform vec3 uCo;uniform float uT;uniform vec4 uK;varying vec2 vU;varying float vA,vR;void main(){float a=uK.x>uK.y*4.?(1.-abs(vU.x))*(1.-vU.y*vU.y):smoothstep(1.,.25,length(vU));vec3 c=uCo*(uK.w>.5?.55+.45*sin(uT*5.+vR*60.):1.);if(uK.w>1.5&&vR>.86)c=vec3(2.2,.7,.15);gl_FragColor=vec4(c,a*vA);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`}));nedb.frustumCulled=false;nedb.renderOrder=6;scene.add(nedb)}
function vejrLys(dt){const Y=window.lysNu&&GF?window.lysNu(dt):null;if(!Y){if(nedb)nedb.visible=false;return}
  U.uAmb.value.copy(GF.amb);U.uFog.value.copy(GF.fog);['r','g','b'].forEach((k,i)=>{U.uAmb.value[k]*=Y.amb[i];U.uFog.value[k]*=Y.fog[i];if(Y.luft)U.uFog.value[k]+=(Y.luft[i]-U.uFog.value[k])*Y.luft[3]});U.uWarm.value.copy(GF.warm).multiplyScalar(Y.warm);spot.intensity=GF.maane*Y.maane[3];spot.color.setRGB(.78*Y.maane[0]/.95,.82*Y.maane[1]/.83,1*Y.maane[2]/.86);
  U.uVaad.value=Y.vaad;U.uSne.value=Y.sne;U.uLyn.value=Y.lyn*Y.lyn*.9;for(const m of taageM)m.material.uniforms.uA.value=m.userData.a*Y.taage;
  if(Y.ned<0||Y.styrke<.01){if(nedb)nedb.visible=false;return}if(!nedb)nedboer();const N_=NEDB[Y.ned],u=nedb.material.uniforms;nedb.visible=true;nedb.geometry.setDrawRange(0,6*(Ql>1?1000:Ql?560:240));u.uC.value.set(hx,0,hz);u.uV.value.set(...N_.v);u.uK.value.set(N_.l,N_.b,N_.sw,Y.ned===2?2:Y.ned>2?1:0);u.uA.value=Y.styrke*N_.a;u.uCo.value.set(...N_.c);
  if(Y.ned===0)for(let i=0;i<4;i++){const x=hx+(Math.random()-.5)*20,y=hz+(Math.random()-.5)*20;if(level.g[(y|0)*N+(x|0)]===1){bb.add(x,.05,y,.13,.05,[.45,.58,.72],1,.8*Y.styrke);bb.add(x,.14,y,.03,.12,[.5,.62,.75],1,.6*Y.styrke)}}}
/* filmscenernes kamera: hvor det kigger hen, hvor højt, hvor meget der er i billedet (hv felter), og vinklerne ned og rundt */
const FKAM=V3(0,0,0),kamNu=()=>({x:hx,y:hz,h:.5,hv:H/(ppu*zoom),el:Math.asin(TOCAM.y),az:Math.atan2(TOCAM.z,TOCAM.x)});
function filmKam(F,sh){hx=F.x;hz=F.y;const d=F.hv/(2*Math.tan(FOV*Math.PI/360)),r=()=>(Math.random()-.5)*sh*.006;U.uCam.value=FKAM.set(Math.cos(F.el)*Math.cos(F.az),Math.sin(F.el),Math.cos(F.el)*Math.sin(F.az));
  cam.position.copy(FKAM).multiplyScalar(d).add(v.set(hx+r(),F.h+hoj(hx,hz)+r(),hz+r()));cam.lookAt(hx,F.h+hoj(hx,hz),hz);cam.far=d+75;cam.near=Math.max(.4,d-14);cam.updateProjectionMatrix();cam.updateMatrixWorld();if(vr!==FILMVR){vr=FILMVR;cullX=1e9}}
const FILMVR=23;
let rystT=0;
function frame(G,dt,o={}){
  const t=U.uT.value=G.t,p=G.p;if(level!==G||G.fresh){buildLevel(G);G.fresh=0;friNu=1}nyeNu=0;if(o.film)friNu=1;
  U.uFl.value=.92+.08*Math.sin(t*11)*Math.sin(t*7.3);vejrLys(dt);
  const fx=o.fx??p.x,fz=o.fz??p.y,far=Math.hypot(fx-hx,fz-hz),k=1-Math.exp(-dt*(far>1.6?11:24));hx+=(fx-hx)*k;hz+=(fz-hz)*k;zoom=o.zoom||1;
  const d=H/(2*Math.tan(FOV*Math.PI/360)*ppu*zoom),sh=o.shake||0,oy=(o.lift??.5)+hoj(hx,hz);
  U.uCam.value=TOCAM;U.uNaer.value=o.film?3.6:0;if(o.film)filmKam(o.film,sh);else{
  // rystelsen er en hurtig svingning, der dør ud, og ikke spring fra billede til billede
  rystT+=dt;const rk=sh*.0062,ry=(f,g,h)=>(Math.sin(rystT*f+h)*.62+Math.sin(rystT*g+h*2)*.38)*rk;
  cam.position.copy(TOCAM).multiplyScalar(d).add(v.set(hx+ry(71,43,0),oy+ry(83,51,2),hz+ry(64,47,4)));const kk=!o.film&&window.livKam?livKam(dt):0;if(kk){cam.position.x+=kk.x;cam.position.z+=kk.y}cam.lookAt(hx+(kk?kk.x:0),oy,hz+(kk?kk.y:0));cam.far=d+75;cam.near=Math.max(1,d-14);cam.updateProjectionMatrix();cam.updateMatrixWorld();reach()}
  const lp=o.film||p;U.uHero.value.set(lp.x,o.film&&G.mode==='title'?99:.7,lp.y);spot.position.set(lp.x-3.4,13.5,lp.y+1.8);spot.target.position.set(lp.x+.2,0,lp.y-.1);
  const rush=clamp((G.combo.n-8)/25,0,1)*clamp(G.combo.t*2,0,1);if(rush>0&&!p.dead){const c=p.fxc||PUR;db.add(p.x,.05,p.y,1.75,.0,[.05,.02,.1],2,rush*.95,0);db.add(p.x,.75,p.y,1.45,.22,[.05,.02,.1],2,rush*.8,.4);dd.add(p.x,.06,p.y,1.8,0,c,7,rush*.42,0);dd.add(p.x,.76,p.y,1.5,.22,c,7,rush*.26,.4)}
  const L=[];const light=(x,y,z,c,i)=>L.push([x,y,z,c,i]);
  for(const e of G.foes){if(Math.hypot(e.x-hx,e.y-hz)>vr+4)continue;if(e.kz||e.del)continue;const c=sync(e,t,dt);if(!c||!c.g.visible)continue;const s=e.sc||1;
    if(e.born>0)dd.add(e.x,.04,e.y,.9*s,0,PUR,4,Math.min(1,e.born*3),e.seed);
    const f=c.K.fire;
    if(e.k==='brute'&&c.ny){hand(c,'head',0,.2,-.02);bb.add(v.x,v.y+.3*s,v.z,.26*s,.42*s,BLU,0,.75,e.seed);bb.add(v.x,v.y,v.z,.9,.9,BLU,1,.22);if(c.w.R){vpkt(c,v.set(0,.16,1.08));bb.add(v.x,v.y,v.z,.6,.6,BLU,1,.3+e.windK*.9)}light(e.x,1.9,e.y,0x2a8cff,1.5+e.windK*2)}
    else if(e.k==='brute'){hand(c,'head',0,.2,.0);bb.add(v.x,v.y+.32*s,v.z,.34*s,.58*s,BLU,0,1,e.seed);bb.add(v.x,v.y,v.z,1.1,1.1,BLU,1,.35);hand(c,'foreL',.05,-.4,.1);bb.add(v.x,v.y+.12,v.z,.26,.46,BLU,0,.9,e.seed+.3);if(c.w.R){vpkt(c,v.set(0,0,1));bb.add(v.x,v.y+.2,v.z,.3,.55,BLU,0,1,e.seed+.6);bb.add(v.x,v.y,v.z,.9,.9,BLU,1,.4);}light(e.x,1.8,e.y,0x2a8cff,3)}
    else if(c.bn&&window.M3&&c instanceof M3.Edderkop){if(!e.dead)for(const x of[-.075,.075]){hand(c,'head',x,.045,.125);bb.add(v.x,v.y,v.z,.13*s,.13*s,e.fc||e.T.glod||ORG,1,.9+e.windK*.8)}if(e.boss)light(e.x,1.6*s,e.y,e.lc||0xff6a1a,3+e.windK*4)}
    else if(e.k==='cult'&&c.w.R){vpkt(c,v.set(0,0,c.ny?.68:.89));bb.add(v.x,v.y,v.z,.5+.5*e.windK,.5+.5*e.windK,PUR,1,.8+e.windK)}
    else if(c.ny&&!e.dead){if(e.k==='skel'||e.k==='archer'){hand(c,'head',0,.1,.09);bb.add(v.x,v.y,v.z,.2,.2,ISB,1,.75)}
      else if(e.k==='wraith'){hand(c,'head',0,.1,.09);const gc=e.T.glod||[.12,.9,.65];bb.add(v.x,v.y,v.z,.3,.24,gc,1,.8);bb.add(e.x,.45,e.y,.8,.7,gc,1,.3);if(Math.random()<.25)part.add(e.x+Math.random()*.5-.25,Math.random()*.6,e.y+Math.random()*.5-.25,gc,.06)}
      else if(e.k==='golem'){const gc=e.T.glod||ORG;hand(c,'sp3',0,.0,.2);bb.add(v.x,v.y,v.z,1,1,gc,1,(e.T.glod?.12:.3)+e.windK*.5);light(e.x,1.5,e.y,e.T.glodL||0xff6a20,2.2+e.windK*3);if(Math.random()<.2)part.add(e.x+Math.random()*.8-.4,Math.random()*2,e.y+Math.random()*.8-.4,gc,.08)}
      else if(e.boss){const q=e.fc||PUR;if(e.uroer>0){dd.add(e.x,.9*s,e.y,1.5*s,0,q,7,1.1,0);bb.add(e.x,1.3*s,e.y,1.8*s,2*s,q,1,.5)}hand(c,'head',0,.1,.1);bb.add(v.x,v.y,v.z,.6,.5,q,1,.6);if(c.w.R){vpkt(c,v.set(e.k==='boss'?.07:0,0,e.k==='stemme'?.6:e.k==='boss'?.7:.96));bb.add(v.x,v.y,v.z,.8+e.windK*1.3,.8+e.windK*1.3,q,1,.45+e.windK);if(e.windK)bb.add(v.x,v.y+.2,v.z,.35,.7,q,0,e.windK,2)}light(e.x,2.6,e.y,e.lc||0x8a4dff,4+e.windK*6)}}
    else if(e.k==='skel'){hand(c,'head',0,.1,.05);bb.add(v.x,v.y,v.z,.5,.5,PUR,1,.28);if(Math.random()<.5)part.add(e.x+Math.random()*.6-.3,Math.random()*1.4,e.y+Math.random()*.6-.3,PUR,.07)}
    else if(e.k==='wraith')bb.add(e.x,1.1,e.y,1,1.1,[.12,.8,.6],1,.3);
    else if(e.k==='golem'){hand(c,'spine',0,.4,.2);bb.add(v.x,v.y,v.z,1.1,1.1,ORG,1,.4);light(e.x,1.6,e.y,0xff6a20,3)}
    else if(e.boss){const q=e.fc||PUR;hand(c,'head',0,.3,.0);bb.add(v.x,v.y,v.z,1.6,1.6,q,1,.4);if(c.w.R){vpkt(c,v.set(0,e.k==='boss'?.2:0,1.2));bb.add(v.x,v.y,v.z,.7+e.windK*.8,.7+e.windK*.8,q,1,1);bb.add(v.x,v.y+.25,v.z,.3,.6,q,0,1,1)}for(const h of['foreL'])if(e.windK){hand(c,h,.07,-.5,.1);bb.add(v.x,v.y+.2,v.z,.35,.7,q,0,1,2)}light(e.x,2.4,e.y,e.lc||0x8a4dff,6)}
    if(e.bobbel>0){dd.add(e.x,.7*s,e.y,1.15*s,0,[.4,.7,1],7,1.2,e.seed);dd.add(e.x,.05,e.y,1.25*s,0,[.4,.7,1],0,.9,e.seed);bb.add(e.x,1*s,e.y,1.5*s,1.7*s,[.35,.6,1],1,.85)}
    if(e.T.rolle==='maner'&&!e.dead){const q=e.maner?1:.35;dd.add(e.x,.05,e.y,.8+q*.5,0,[.2,1,.5],4,q,e.seed);bb.add(e.x,1.1,e.y,1,1.3,[.15,.9,.4],1,.2+q*.4);if(e.maner){light(e.x,1.4,e.y,0x40ff90,6);for(const c of e.maner.l)dd.add(c.x,.05,c.y,.7,0,[.2,1,.5],4,1.2,c.seed)}}
    if(e.T.rolle==='sang'&&!e.dead){dd.add(e.x,.04,e.y,4.6,0,[1,.72,.2],5,.3+.12*Math.sin(t*4),e.seed);bb.add(e.x,1.2,e.y,.9,1.2,[1,.72,.2],1,.4)}
    if(e.sang>0){bb.add(e.x,1.9*s,e.y,.16,.34,[1,.75,.25],0,.8,e.seed);if(Math.random()<.12)part.add(e.x+Math.random()*.6-.3,Math.random()*1.4,e.y+Math.random()*.6-.3,[1,.72,.2],.08)}
    if(e.k==='byld'&&!e.dead){const q=e.sv>0?.5+.5*Math.sin(t*(18+e.svk*30)):0;bb.add(e.x,.6,e.y,.8+q*.8,.8+q*.8,ORG,1,.45+q)}
    if(e.el){const q=e.elc||(e.el===2?BLA:e.el===3?ANF:GOL);const s=Math.min(1.35,e.sc||1);dd.add(e.x,.05,e.y,.95*s,0,q,5,.9,e.seed);bb.add(e.x,.6,e.y,1.3*s,1.3*s,q,1,.18);if(e.el===3&&!e.dead){dd.add(e.x,.04,e.y,1.4*s,0,q,4,.42,e.seed);light(e.x,1.8,e.y,0xff8a2a,3.5)}if(e.mods&&e.mods.includes('opild')&&!e.dead)dd.add(e.x,.04,e.y,UDV.opild.r,0,[1,.72,.2],5,.28+.1*Math.sin(t*4),e.seed)}
    if(e.wind>0&&e.wind<.24&&!e.T.range&&!e.boss){const q=1-Math.abs(e.wind-.12)/.12;bb.add(e.x+Math.cos(e.a)*.35,1.25*s,e.y+Math.sin(e.a)*.35,.95*q,.95*q,[1,.75,.35],1,1.5);bb.add(e.x+Math.cos(e.a)*.35,1.25*s,e.y+Math.sin(e.a)*.35,1.7*q,.09,[1,.9,.7],1,1.6)}
    if(e.stag>0&&(e.boss||e.el||e.T.heavy)){dd.add(e.x,.06,e.y,(e.T.r+.7)*s,0,[1,.75,.25],5,1.1,e.seed)}
    if(e.forb>0){const v=t*2+e.seed;dd.add(e.x,.05,e.y,(e.T.r+.35)*s,0,[.6,1,.3],5,.75,e.seed);bb.add(e.x+Math.cos(v)*.25,1.9*s,e.y+Math.sin(v)*.25,.2,.32,[.6,1,.3],0,.8,e.seed)}if(e.maerk>0){dd.add(e.x,.06,e.y,(e.T.r+.4)*s,0,[.35,.8,1],4,1,t);bb.add(e.x,2.1*s,e.y,.3,.3,[.35,.8,1],5,.9,0,0,t*2)}
    if(e.slow>0)bb.add(e.x,.7*s,e.y,.9*s,.9*s,[.2,.6,1],1,.5);if(e.poi>0)bb.add(e.x,.7*s,e.y,.9*s,.9*s,[.2,1,.3],1,.35);if(e.burn>0)bb.add(e.x,.8*s,e.y,.35*s,.7*s,ORG,0,.9,e.seed);
    db.add(e.x,.012,e.y,(e.T.r+.2)*1.15*s,0,[0,0,0],1,.55);
    if(e.wind>0&&e.tele)dd.add(e.x,.05,e.y,e.tele,0,[1,.12,.08],0,1,e.seed,1-e.wind/e.wm);}
  for(const z of G.zones||[]){if(z.ribben||z.krans||z.haender||z.fk||z.pilfald)nyeZoner(z,t,light);if(z.hv){const q=Math.min(1,z.l*4),c=z.c||PUR,s=1+Math.sin(t*9)*.04;dd.add(z.x,.12,z.y,z.r*s,0,c,3,.7*q,0);dd.add(z.x,.75,z.y,z.r*.82,.12,c,3,.5*q,.5,0,1.5);dd.add(z.x,1.35,z.y,z.r*.55,.2,c,3,.34*q,1,0,2);bb.add(z.x,.8,z.y,z.r*.9,1.1,c,0,.28*q,t);light(z.x,1,z.y,z.lc||0x8a4dff,4*q);continue}
    if(z.kug){const q=Math.min(1,z.l*3),c=z.c,s=z.kug*(1+Math.sin(t*13+z.x)*.05),y=.55+z.kug*.5;dd.add(z.x,.06,z.y,z.kug*1.7,0,c,0,.55*q,0);bb.add(z.x,y,z.y,s*1.5,s*1.5,c,1,1.1*q);bb.add(z.x,y,z.y,s*.95,s*.95,c,3,1.25*q,t*2.2);bb.add(z.x,y,z.y,s*.55,s*.55,[1,.95,.82],1,1.3*q);
      if(z.lyn)for(let i=0;i<3;i++){const v=t*7+i*2.1+Math.sin(t*23+i)*1.4;bb.add(z.x+Math.cos(v)*s*.8,y+Math.sin(v*1.7)*s*.6,z.y+Math.sin(v)*s*.8,.5,.5,[.6,.85,1],5,1.1*q,0,0,v)}
      else for(let i=1;i<4;i++)bb.add(z.x-(z.vx||0)*.09*i,y+i*.12,z.y-(z.vy||0)*.09*i,s*(1-i*.2),s*(1.15-i*.18),c,2,.6*q,t+i);
      light(z.x,1,z.y,hexL(c),(z.rul?11:6)*q);continue}
    if(z.type==='tele'){const k=1-z.l/z.m,r=[1,.12,.08],al=z.tynd?.45:1;
      if(z.form==='linje')dd.add(z.x+Math.cos(z.a)*z.r/2,.05,z.y+Math.sin(z.a)*z.r/2,z.r/2,0,r,8,al,z.b/(z.r/2),k,z.a);
      else if(z.form==='kegle')dd.add(z.x,.05,z.y,z.r,0,r,9,al,z.v,k,z.a);else if(z.form==='ring')dd.add(z.x,.05,z.y,z.r,0,r,10,al,z.ri/z.r,k);
      else if(z.form==='sikker'){dd.add(z.x,.05,z.y,z.r,0,r,0,.55,z.x,k);for(const h of z.hul){db.add(h.x,.05,h.y,h.r*1.15,0,[0,0,0],1,1);dd.add(h.x,.07,h.y,h.r,0,[.35,.8,1],5,1.6,0);dd.add(h.x,.07,h.y,h.r,0,[.35,.8,1],4,.9,h.x);bb.add(h.x,1.6,h.y,.9,1.8,[.35,.8,1],2,1.1,h.x);light(h.x,1.4,h.y,0x7ad0ff,7)}}
      else dd.add(z.x,.05,z.y,z.r,0,r,0,1,z.x,k)}else dd.add(z.x,.05,z.y,z.r,0,z.c||PUR,z.d??4,Math.min(1,z.l*2)*(z.a||.8),z.x,0);if(z.fire)for(let i=0;i<z.fire;i++){const a=i*2.4+z.x,q=z.r*.8*Math.sqrt((i+.5)/z.fire);bb.add(z.x+Math.cos(a)*q,.5,z.y+Math.sin(a)*q,.3,.6,z.c||ORG,0,Math.min(1,z.l*2),i)}}
  for(const e of G.corpses)if(!e.kz)sync(e,t,dt);
  kaempe(G,t,dt,light);vandrer(G,t);
  for(const n of G.npcs||[]){sync(n,t,dt);db.add(n.x,.012,n.y,.6,0,[0,0,0],1,.55)}
  // de andre helte på forsiden, hver med sit eget udstyr (forside.js)
  for(const n of G.helte||[])if(n!==p){const egen=H_();saetH(n.helt);try{sync(n,t,dt)}finally{saetH(egen)}db.add(n.x,.012,n.y,.6,0,[0,0,0],1,.6)}
  omgivelser(G,t,dt,light);
  for(const q of G.shrines||[])if(!q.used){dd.add(q.x,.35,q.y,.5,0,[.3,.5,1],4,1,q.x);bb.add(q.x,1.4,q.y,.6,1.1,[.3,.5,1],2,.7,q.y)}
  for(const o of G.things||[]){let c=chars.get(o);if(!c){const m=tingen(o.m);m.castShadow=true;m.scale.setScalar(o.s||1);m.position.set(o.x,o.m==='hammer'||o.m==='gem'||o.m==='book'?.35:0,o.y);m.rotation.y=o.x*5;scene.add(m);if(o.m==='chest'){const l=tingen('lid');l.position.set(0,.34,-.22);m.add(l);m.rotation.y=.6}c={g:m};chars.set(o,c)}c.seen=t;const q=o.curse?[1,.12,.2]:GOL;if(o.m==='gem'||o.m==='book'||o.m==='hammer')c.g.rotation.y+=dt;dd.add(o.x,.04,o.y,.75,0,q,o.hold||o.curse?4:5,o.used?1.6:.8,o.x);bb.add(o.x,1.5,o.y,.5,1.5,q,2,o.used?1.2:.75,o.y);if(o.m==='candles')bb.add(o.x,.5,o.y,.12,.25,BLU,0,1,o.x);if(Math.random()<.25)part.add(o.x+Math.random()-.5,Math.random()*1.6,o.y+Math.random()-.5,q,.07)}
  if(G.way&&Math.hypot(G.way.x-hx,G.way.y-hz)<vr+2){const on=!G.way.a||G.way.paa,k=on?1:.35,PUR=on?[.55,.25,1]:[.3,.5,.8];dd.add(G.way.x,.27,G.way.y,.5,0,PUR,4,1.5*k,2);bb.add(G.way.x,1.5,G.way.y,.9,1.3,PUR,2,.8*k,1);if(Math.random()<.3*k)part.add(G.way.x+Math.random()*.8-.4,Math.random()*2.2,G.way.y+Math.random()*.8-.4,PUR,.07)}
  // steder, der ikke er fundet endnu, har en høj søjle af lys, så de kan ses på afstand (marken.js)
  for(const q of G.pejl||[])if(Math.hypot(q.x-hx,q.y-hz)<vr+16){bb.add(q.x,8,q.y,.55,8,q.c||GOL,2,.62,q.y);bb.add(q.x,.6,q.y,1.5,1.5,q.c||GOL,1,.3)}
  if(G.sejr){const q=G.sejr,k=Math.min(1,q.t/1.4)*Math.min(1,(2.6-q.t)*6);bb.add(q.x,7,q.y,.9,7,GOL,2,.95*k,q.x);bb.add(q.x,1,q.y,2.2,2.2,GOL,1,.3*k);if(Math.random()<.7)part.add(q.x+Math.random()*1.6-.8,Math.random()*3,q.y+Math.random()*1.6-.8,GOL,.09)}   // en opgave er klaret (fokus.js)
  for(const e of G.gates||[]){if(e.skjult||Math.hypot(e.x-hx,e.y-hz)>vr+2)continue;const c=e.c||PUR,k=e.laas?.3:1;
    if(e.grad){bb.add(e.x,1.7,e.y,2.8,2.8,c,1,.14);if(Math.random()<.5){const a=Math.random()*3-1.5;part.add(e.x+a*.7+.3,Math.random()*3.2,e.y-a*.7+.3,c,.09)}continue}
    if(e.til==='hule'){if(window.TING&&TING.har('krypt')){const n=stykke(e,'krypt',t);e.op=Math.min(1,(e.op||0)+dt*.8);n.g.position.set(e.x,-2.8*Math.pow(1-e.op,2),e.y-1.5)}db.add(e.x,.02,e.y,1.25,0,[0,0,0],1,1);db.add(e.x,.03,e.y,.9,0,[0,0,0],1,1);dd.add(e.x,.05,e.y,.85,0,c,4,.9,e.x);bb.add(e.x,.5,e.y,.9,.8,c,1,.5);if(Math.random()<.2)part.add(e.x+Math.random()-.5,Math.random()*1.2,e.y+Math.random()-.5,c,.07);continue}
    dd.add(e.x,.05,e.y,e.ud?1.2:1.1,0,c,e.ud?5:4,(e.ud?.35:1.1)*k,e.x);bb.add(e.x,1.5,e.y,1.1,1.6,c,2,(e.ud?.16:.7)*k,3);if(!e.ud)bb.add(e.x,1.2,e.y,2.2,2.2,c,1,.3*k);if(Math.random()<.4*k)part.add(e.x+Math.random()*1.8-.9,Math.random()*2.6,e.y+Math.random()*1.8-.9,c,.08)}
  for(const e of G.allies||[]){const c=sync(e,t,dt);db.add(e.x,.012,e.y,.6,0,[0,0,0],1,.5);if(e.id==='svend')dd.add(e.x,.03,e.y,.5,0,[1,.75,.3],5,.35,2);else bb.add(e.x,.9,e.y,.9,.9,[.2,.9,.6],1,.25)}
  // her sigter man, mens man trækker i en evneknap
  if(G.sigt&&!p.dead){const g=G.sigt,k=g.k,e=aimAt(k,g),c=[.75,.55,1],d=Math.hypot(e.x-p.x,e.y-p.y),n=Math.max(2,d*1.6|0);for(let i=1;i<n;i++)dd.add(p.x+(e.x-p.x)*i/n,.06,p.y+(e.y-p.y)*i/n,.13,0,c,4,.7,i);const r=k.use==='proj'?.45:k.use==='charge'?.6:k.use==='cone'?1:Math.min(2.6,k.r||1);dd.add(e.x,.06,e.y,r,0,PUR,5,.55,0)}
  p.pl=1;const fo=p.form,h0=fo&&chars.get(p);if(h0){h0.seen=t;h0.g.visible=false}const hc=sync(fo?formKrop(p,dt):p,t,dt);if(hc){hc.g.visible=true;const hcX=p.fxc||PUR;db.add(p.x,.012,p.y,.6,0,[0,0,0],1,.6);if(!p.sid)dd.add(p.x,.03,p.y,.62,0,hcX,5,.28,1);if(fo){dd.add(p.x,.04,p.y,1.15,0,hcX,4,.3,t*.2);bb.add(p.x,1,p.y,2.3,2.6,hcX,1,.22);light(p.x,1.5,p.y,fo.F.lc,5);if(Math.random()<.5)part.add(p.x+Math.random()*1.2-.6,Math.random()*1.9,p.y+Math.random()*1.2-.6,hcX,.12);if(fo.skal>0){dd.add(p.x,.5,p.y,1.35,0,hcX,7,1.1,t);bb.add(p.x,1,p.y,2.4,2.4,hcX,1,.5)}}
    for(const s of['R','L'])if(hc.w[s]&&/sabre|staffh|N_w/.test(hc.w[s].n)){hc.w[s].m.localToWorld(v.set(0,.12,.6));bb.add(v.x,v.y,v.z,.42,.42,hcX,1,.5)}
    if(p.atk>0&&p.swing){const q=clamp((1-p.atk/p.cdm)*2.6,0,1),d=p.n%2?1:-1;dd.add(p.x,p.big?.7:.95,p.y,(fo?p.raek:(C.atk.reach||1.85)*(p.big?1.2:1)),d*(p.big?.1:.28),hcX,2,p.big?1.12:.95,p.n*.37,q,p.a);if(d<0){}}
    if(p.guard>0){const g=1-p.guard/(p.guardM||1),f=p.guardM-p.guard<.17;dd.add(p.x,.9,p.y,1.05,.0,f?[1,.8,.4]:[.45,.6,1],7,f?1.1:.6,0);bb.add(p.x+Math.cos(p.a)*.5,1,p.y+Math.sin(p.a)*.5,1.5,1.5,f?[1,.75,.35]:[.4,.55,1],1,f?.9:.45);light(p.x,1.2,p.y,f?0xffd080:0x7a9aff,f?7:3)}
    if(p.ulT>0)for(let i=0;i<4;i++)part.add(p.x+Math.random()*1.2-.6,Math.random()*1.8,p.y+Math.random()*1.2-.6,hcX,.34)
    if(p.hvir>0){dd.add(p.x,.6,p.y,3.1,0,hcX,3,1.1,0,0,-t*20);dd.add(p.x,.95,p.y,3,0,hcX,7,.9,0);if(fo){hc.g.rotation.y=-t*20;if(hc.ret)hc.ret()}}
    if(p.spin>0){const r=p.spinR||2;dd.add(p.x,.3,p.y,r,0,hcX,3,.62,0);dd.add(p.x,1,p.y,r*.92,.12,hcX,3,.42,.5,0,1.5);light(p.x,1,p.y,p.lc||0x8a4dff,4)}
    if(p.dash>0)for(let i=0;i<3;i++)part.add(p.x+Math.random()*.6-.3,Math.random()*1.5,p.y+Math.random()*.6-.3,hcX,.3)}
  if(p.spor&&!p.dead)fodspor(p,p.spor,dt);
  for(const l of G.lamps){if(Math.hypot(l.x-hx,l.y-hz)>vr+1)continue;const c=l.cold?BLU:l.vio?PUR:ORG,s=l.s||1,h=l.h||1.05;const k=U.uVd.value?1.3:1;bb.add(l.x,h+(.62*k-.28)*s,l.y,.3*s*k,.62*s*k,c,0,1.15,l.x*.37+l.y);bb.add(l.x,h+.2*s,l.y,1.5*s,1.5*s,c,1,.32+.04*Math.sin(t*9+l.x));if(s>.6&&Math.random()<.12)part.add(l.x+Math.random()*.4-.2,h+.4+Math.random()*1.2,l.y+Math.random()*.4-.2,c,.06)}
  for(const s of G.shots){if(s.skjold){const v=t*24;for(let i=0;i<4;i++)dd.add(s.x-s.vx*.016*i,.95,s.y-s.vy*.016*i,.72-i*.08,0,s.cc,3,1.2-i*.28,i*.1,0,-v+i*.4);dd.add(s.x,.97,s.y,.6,0,[1,.9,.65],7,1.1,0,0,v*.2);bb.add(s.x,.95,s.y,.42,.42,[1,.92,.7],1,1.1);light(s.x,1,s.y,s.lc||0xffa040,7);continue}
    if(s.pil){const c=s.cc||BLA,tung=s.pil>1,r=Math.atan2(-(s.vx+s.vy)*.7071*.73,(s.vx-s.vy)*.7071),q=(s.s||1)*(tung?1.25:1);bb.add(s.x,.95,s.y,.42*q,.032*q,[1,.95,.84],4,1.9,0,0,r);bb.add(s.x-s.vx*.012,.95,s.y-s.vy*.012,.8*q,(tung?.16:.09)*q,c,4,tung?1.5:.95,0,0,r);if(tung){bb.add(s.x,.95,s.y,.5,.5,c,1,.9);light(s.x,1,s.y,s.lc||0x6ad0ff,6)}else if(L.length<3)light(s.x,1,s.y,s.lc||0x6ad0ff,2.5);continue}
    if(s.ben){const a=Math.atan2(s.vy,s.vx),q=s.s||1,c=s.cc;torn(s.x-Math.cos(a)*.5*q,.95,s.y-Math.sin(a)*.5*q,1.5*q,a,Math.PI/2-.06,HVIDB,1.3*q);bb.add(s.x,.95,s.y,.7*q,.7*q,c,1,.8);for(let i=1;i<4;i++)bb.add(s.x-s.vx*.02*i,.95,s.y-s.vy*.02*i,.36*q,.36*q,c,3,.8-.2*i,t+i);if(q>.8)light(s.x,1,s.y,s.lc||0x3aff90,5);continue}
    if(s.le){const v=t*19;for(let i=0;i<3;i++)dd.add(s.x-s.vx*.014*i,.9,s.y-s.vy*.014*i,1.15,0,s.cc,2,1.3-i*.35,i*.2,.95,-v+i*.35);dd.add(s.x,.92,s.y,1,0,s.cc,3,.6,0,0,-v);bb.add(s.x,.95,s.y,.7,.7,s.cc,1,.8);light(s.x,1,s.y,s.lc||0x3aff90,7);continue}
    const c=s.cc||(s.c?col(s.c):PUR);const q=s.s||1;bb.add(s.x,.95,s.y,.62*q,.62*q,c,1,1.3);bb.add(s.x,.95,s.y,.24*q,.24*q,[1,.95,1],1,1.2);for(let i=1;i<5;i++)bb.add(s.x-s.vx*.018*i,.95,s.y-s.vy*.018*i,(.42-.06*i)*q,(.42-.06*i)*q,c,3,.9-.17*i,t+i);if(s.mine||L.length<3)light(s.x,1,s.y,s.lc||0x8a4dff,s.mine?6:3)}
  for(const l of G.loot){let c=chars.get(l);if(c&&!c.mal&&(l.vist=(l.vist||0)+1)%30===0&&IKON.ting(l,GFX.inner)){scene.remove(c.g);c=null}if(!c){const M=IKON.ting(l,GFX.inner);if(M){M.rotation.set(-.95,Math.PI/4+Math.sin(l.x*9)*.35,0);c={g:M,loot:1,mal:1,h:.5*M.scale.y*Math.sin(.62)};scene.add(M);chars.set(l,c)}}if(!c){const n=l.gold?'coins':l.pot?'potion':l.item.ic||'sword',m=new T.Mesh(decode(n),mProp);m.castShadow=true;if(/sword|axe|great|sabre|staff|_w\d/.test(n)){m.rotation.set(-.35,l.x*7,1.2);m.scale.setScalar(.95)}if(n==='gem')m.material=gemMat(l.item.g);c={g:m,loot:1};scene.add(m);chars.set(l,c)}c.seen=t;c.g.position.set(l.x,l.z*.011+(c.mal?c.h:l.item?.18:0),l.y);
    if(l.item){const q=col(l.c||'#ffffff');bb.add(l.x-(c.mal?.3:0),1.9,l.y-(c.mal?.3:0),.42,1.95,q,2,l.q>1?1.1:l.q?.7:.3,l.x);if(l.q)bb.add(l.x-(c.mal?.35:0),c.mal?.5:.25,l.y-(c.mal?.35:0),c.mal?.6:.8,c.mal?.6:.8,q,1,c.mal?.3:.38);if(l.q>1){dd.add(l.x,.03,l.y,.46,0,q,4,.14,l.x);if(Math.random()<.4)part.add(l.x+Math.random()*.5-.25,Math.random()*2,l.y+Math.random()*.5-.25,q,.07)}}else if(l.gold)bb.add(l.x,.15,l.y,.4,.4,GOL,1,.35);else bb.add(l.x,.2,l.y,.45,.45,[1,.1,.1],1,.5)}
  for(const q of G.chests){let c=chars.get(q);if(!c){const g=new T.Group(),a=tingen('chest'),b=tingen('lid');b.position.set(0,.34,-.22);a.castShadow=b.castShadow=true;g.add(a,b);g.rotation.y=q.r??Math.PI/4;g.position.set(q.x,0,q.y);g.scale.setScalar(1.15);scene.add(g);c={g,lid:b};chars.set(q,c)}c.seen=t;if(q.segl&&!q.open){const f=q.laas?PUR:GOL,v=1+.12*Math.sin(t*2);bb.add(q.x,3.2,q.y,.5,3.3,f,2,.9*v,q.x);bb.add(q.x,.7,q.y,1.5,1.5,f,1,.3*v);dd.add(q.x,.04,q.y,1.15,0,f,5,.8*v,q.x);dd.add(q.x,.03,q.y,1.5,0,f,4,.3,q.y)}c.lid.rotation.x+=((q.open?-1.9:0)-c.lid.rotation.x)*.12;if(q.open)bb.add(q.x,.5,q.y,.8,.8,GOL,1,.4);else bb.add(q.x,.55,q.y,.6,.6,GOL,1,.18+.08*Math.sin(t*3))}
  if(G.exit){const e=G.exit,on=!(e.wait>0),c=e.win?GOL:PUR;dd.add(e.x,.05,e.y,1.05,0,c,4,on?1.5:.4,1);bb.add(e.x,1.6,e.y,1.2,1.65,c,2,on?.9:.2,3);if(on&&Math.random()<.5)part.add(e.x+Math.random()*1.4-.7,Math.random()*2.4,e.y+Math.random()*1.4-.7,c,.08)}
  for(const m of G.marks)db.add(m.x,.015,m.y,m.r*2.3,0,m.c==='g'?[.02,.05,.02]:[.035,.003,.005],0,.85,m.a,0,m.a);
  for(const f of G.fx){if(f.ring){const q=1-f.l/f.m,c=f.c3||PUR;dd.add(f.x,.07,f.y,f.r,0,c,f.t||1,1.5,f.x,q);bb.add(f.x,.6,f.y,f.r*1.1,f.r*1.1,c,1,(1-q)*(U.uVd.value?.4:.8));if(U.uVd.value&&(f.t||1)===1)bb.add(f.x,.4+f.r*.45,f.y,f.r*1.2,f.r*1.2,c,6,c[0]>c[1]*1.5&&c[0]>c[2]*1.5?1:.45,f.x,q,Math.sin(f.x*9+f.y*5)*.5);light(f.x,1,f.y,f.lc||0x8a4dff,12*(1-q))}else if(f.bolt&&U.uVd.value){const dx=f.x2-f.x,dy=f.y2-f.y,a=(dx-dy)*.7071,b=-(dx+dy)*.7071*.73,l=Math.hypot(a,b),q=Math.min(1,f.l*6);bb.add((f.x+f.x2)/2,1,(f.y+f.y2)/2,l/2+.12,.5,f.c3,7,1.1*q,f.sd%9,l,Math.atan2(b,a));bb.add(f.x2,1,f.y2,.7,.7,f.c3,1,.5*q);bb.add(f.x2,1,f.y2,.6,.6,f.c3,5,.6*q,0,0,f.sd);light(f.x2,1.2,f.y2,f.lc||0x4aa8ff,8)}
    else if(f.bolt){const n=Math.ceil(Math.hypot(f.x2-f.x,f.y2-f.y)*5);for(let i=0;i<=n;i++){const q=i/n,j=(Math.sin(i*12.9+f.sd)*43758.5%1)*.32;bb.add(lerp(f.x,f.x2,q)+j,1+j*.6,lerp(f.y,f.y2,q)-j,.2,.2,f.c3,1,2.2*Math.min(1,f.l*6))}light(f.x2,1.2,f.y2,f.lc||0x4aa8ff,8)}
    else if(f.lyn){const q=f.l/f.m;if(f.lyn===2){for(let i=0;i<8;i++){const a=i*.79+f.sd,r=(1-q)*1.3;bb.add(f.x+Math.cos(a)*r,.5+q*.3,f.y+Math.sin(a)*r,.55,1.1*q+.2,ORG,0,1.3*q,i)}bb.add(f.x,.6,f.y,2.4,2.4,ORG,1,1.2*q);for(let i=0;i<7;i++)bb.add(f.x+i*.42,.8+i*1.05,f.y-i*.3,.34-.03*i,.6,ORG,1,1.6*q*(1-i/8))}else if(U.uVd.value){bb.add(f.x,4.3,f.y,3.3,.95,[.45,.65,1],7,2.6*q,f.sd%9,6.6,Math.PI/2);bb.add(f.x,4.3,f.y,1.6,5.5,[.35,.55,1],1,.45*q);bb.add(f.x,.4,f.y,2.6,1.7,[.5,.7,1],1,1.5*q);bb.add(f.x,.7,f.y,1.5,1.5,[.55,.72,1],6,.9,0,1-q)}else for(let i=0;i<22;i++){const j=h=>(Math.sin(h*12.9+f.sd)*43758.5%1)*.5,a=j(i)*Math.min(1,i*.4),b=j(i+7)*Math.min(1,i*.4);bb.add(f.x+a,.2+i*.42,f.y-b,.3,.62,[.75,.88,1],1,3*q);if(i%3===0)bb.add(f.x+a,.2+i*.42,f.y-b,1.5,1.7,[.35,.55,1],1,.7*q)}light(f.x,1.5,f.y,f.lc,26*q)}
    else if(f.stjerne){const q=f.l/f.m;bb.add(f.x,f.z,f.y,f.s*(1.05-q*.4),f.s*(1.05-q*.4),f.c3,5,q*.8,0,0,f.a);if(U.uVd.value)bb.add(f.x,f.z,f.y,f.s*.8,f.s*.8,f.c3,6,.55,0,1-q,f.a)}
    else if(ny()&&f.vx!==undefined){const c=col(f.c),k=Math.min(1,f.l*4),vx=(f.vx-f.vy)*.7071,vy=f.vz*.018*.68-(f.vx+f.vy)*.7071*.73,sp=Math.hypot(vx,vy);bb.add(f.x,f.z*.018,f.y,f.s*.028*(1+sp*.55)*k,f.s*.02*k,c,4,1.7*k,0,0,Math.atan2(vy,vx))}else part.add(f.x,f.z*.018,f.y,col(f.c),f.s*.045*Math.min(1,f.l*4))}
  for(const m of motes){if(Ql<1&&m.s>.4)continue;m.y+=dt*m.v;if(m.y>4)m.y=-4;const x=((m.x-hx)%30+45)%30-15+hx,z=((m.z-hz)%30+45)%30-15+hz,a=.35+.65*Math.sin(t*2+m.s*40);part.add(x+Math.sin(t*.7+m.s*9)*.4,m.y,z,(m.s<.35?moteC[0]:moteC[1]).map(q=>q*a),m.s<.3?.05:.045)}
  if(window.livTegn)livTegn({bb,dd,db,part,light,col},t);
  L.sort((a,b)=>b[4]-a[4]);pts.forEach((l,i)=>{const q=L[i];if(q){l.position.set(q[0],q[1],q[2]);l.color.set(q[3]);l.intensity=q[4]}else l.intensity=0});
  for(const[e,c]of chars)if(c.seen!==t){if(c.mesh)kill(c);else scene.remove(c.g);chars.delete(e)}
  friNu=0;LET.afstand((o.film?H/o.film.hv:ppu*zoom)*dpr,Ql);falke(G,t,dt,light);cull();drawShards(dt);drawTorne();bb.flush();dd.flush();db.flush();part.g.setDrawRange(0,part.n);if(part.n)for(const k in part.g.attributes)sendt(part.g.attributes[k],part.n);part.n=0;part.me.material.uniforms.uP.value=ppu*zoom*dpr;
  if(!o.dry){const V=varmNu?varm():0;varmNu=0;if(V){tegn(p);for(const m of V)m.visible=false}tegn(p)}
}
let Ql=2;
/* 2 flot, 1 mellem, 0 let */
function quality(q){if(q===Ql)return;Ql=q;varmNu=1;spot.castShadow=q>0;if(q>0){spot.shadow.mapSize.set(q>1?1024:512,q>1?1024:512);if(spot.shadow.map){spot.shadow.map.dispose();spot.shadow.map=null}}pts.forEach((l,i)=>l.visible=i<=q);mist.material.uniforms.uFx.value.anisotropy=q>1?4:1}
function size(w,h,r){W=w;H=h;dpr=r;R.setPixelRatio(r);R.setSize(w,h,false);cam.aspect=w/h;base=w>h?clamp(h/11.4,26,110):clamp(w/11.6,26,100);ppu=base*near;cullX=1e9}
/* hvor tæt kameraet er på: 1 er det normale */
let base=60,near=1;function camera(k){near=k;ppu=base*k;cullX=1e9}
let vr=16;function reach(){let m=0;for(const[x,y]of[[0,0],[W,0],[0,H],[W,H]]){const q=pick(x,y);m=Math.max(m,Math.hypot(q[0]-hx,q[1]-hz))}if(Math.abs(m+2-vr)>.8){vr=m+2;cullX=1e9}}
const project=(x,y,z=0)=>{v.set(x,z+hoj(x,y),y).project(cam);return[(v.x*.5+.5)*W,(.5-v.y*.5)*H]};
function pick(sx,sy){v.set(sx/W*2-1,1-sy/H*2,.5).unproject(cam).sub(cam.position);let k=-cam.position.y/v.y;for(let i=0;i<3&&hoejK;i++)k=(hoj(cam.position.x+v.x*k,cam.position.z+v.z*k)-cam.position.y)/v.y;return[cam.position.x+v.x*k,cam.position.z+v.z*k]}
const tegn=p=>{if(ny()){EFTER.roed(p.dead?.2:clamp(.34-p.hp/(S.hp||1),0,.34)*.7);EFTER.tegn(scene,cam,Ql)}else R.render(scene,cam)};
/* Første billede efter start, og når grafikken skifter, tegner alt det, der ellers først dukker op midt i kampen. Så er alle beregninger på grafikkortet klar på forhånd */
let varmNu=1,varmG=null;function varm(){
  if(!varmG){varmG=new T.Group();const m=new T.Mesh(decode('coins'),charMat([.4,.4,.5]));m.scale.setScalar(.001);varmG.add(m);varmG.visible=false;m.position.set(0,-3,0);scene.add(varmG);if(window.LOOK)LOOK.varm()}
  const V=[];varmG.position.set(hx,0,hz);scene.traverse(o=>{if(!o.visible&&!o.isLight){o.visible=true;V.push(o)}});return V}
/* små billeder til portræt og inventar */
let iS,iC,iR,iM;function icon(name,o={}){
  const S=o.size||144;if(!iS){iS=new T.Scene();iC=new T.PerspectiveCamera(24,1,.1,30);const a=new T.DirectionalLight(0xffe2c4,3.4),b=new T.DirectionalLight(0x8a5cff,3.4);a.position.set(2,3,3);b.position.set(-3,1.5,-1.5);iS.add(a,b,new T.AmbientLight(0x707a96,1.5));iR=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});iR.toneMapping=T.ACESFilmicToneMapping;iR.toneMappingExposure=1.4}
  iR.setSize(S,S,false);const X=o.m3&&M3.FIG[o.m3].helt?M3.FIG[o.m3].h3:o.m3?{ikon:()=>({krop:M3.FIG[o.m3].geo}),billede:()=>M3.billede(o.m3)}:o.h3,Y=X&&X.ikon(),gm=X?Y.krop:o.dele?LOOK.merge(o.dele):decode(name),mt=X?X.billede():iM||(iM=new T.MeshStandardMaterial({vertexColors:true,roughness:.42,metalness:.12}));if(X&&!iM)iM=new T.MeshStandardMaterial({vertexColors:true,roughness:.42,metalness:.12});if(!iM.klar){iM.klar=1;iM.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 aMat;varying float vE;').replace('#include <begin_vertex>','#include <begin_vertex>\nvE=aMat.z;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vE;').replace('#include <opaque_fragment>','outgoingLight+=diffuseColor.rgb*vE*2.5;\n#include <opaque_fragment>')}}
  if(!X)mt.color.set(0xffffff);if(o.tint)mt.color.set(o.tint);if(o.tintv&&!o.m3)mt.color.setRGB(...o.tintv.slice(0,3).map(q=>.35+q*1.5));
  const m=new T.Mesh(gm,mt);if(Y&&Y.grej)m.add(new T.Mesh(Y.grej,iM));if(o.rot)m.rotation.set(...o.rot);iS.add(m);m.updateMatrixWorld();const b=new T.Box3().setFromObject(m),c=b.getCenter(V3(0,0,0)),s=b.getSize(V3(0,0,0));if(o.at){c.set(...o.at);s.set(o.span,o.span,0)}
  iC.position.set(c.x,c.y,c.z+Math.max(s.x,s.y)*.56/Math.tan(12*Math.PI/180)+s.z/2);iC.lookAt(c);iR.render(iS,iC);const u=iR.domElement.toDataURL('image/png');iS.remove(m);if(Y&&Y.grej)Y.grej.dispose();return u;
}
return{hoj,stump,kamNu,kzGeo,lys(v){R.toneMappingExposure=1.12*v},inner:{decode,charMat,patch,loadT,U,geo,get scene(){return scene},get R(){return R},get cam(){return cam},get time(){return U.uT.value},get hero(){return{x:hx,y:hz}},get W(){return W},get H(){return H},get dpr(){return dpr}},gammelt,gammelFlade,nyeKlasser,aktPak,igen(){if(level&&!level.fresh)level.fresh=2},nulstil(){for(const[e,c]of chars){if(c.mesh)kill(c);else scene.remove(c.g)}chars.clear();level=null;if(!ny()){spot.intensity=3.7}},smash,skjul,gelaender,stoev,brag,quality,camera,get view(){return vr},get q(){return Ql},init,frame,size,project,pick,icon,arm:(e,s,n)=>{const c=chars.get(e);if(c)arm(c,s,n)},drop:e=>{const c=chars.get(e);if(c){friNu=1;if(c.mesh)kill(c);else scene.remove(c.g);chars.delete(e)}},KIND,get info(){return R.info},get dpr(){return dpr}};
})();
