/* DREADKNELL: det, der ligger uden om banen. Før var der den samme afgrund alle steder. Nu ligger der hav, lava, is eller stjernehimmel under kanten,
   og i skoven og på Hvidvidden går jorden videre op ad bakke med træer i stedet for at stoppe (klitter() i gfx.js).
   Temaet siger, hvad det får: bund:{k, y: hvor højt fladen ligger, taarn: om de gamle broer og tårne stadig står der, ting: [navn, antal, laveste og højeste sted, mindste og største]}
   og klit:{h: hvor høje bakkerne er, ting: [navne, antal pr. 100 felter, mindste og største]}. Det gælder kun den nye verden (Spil, Skærm, Verden); den gamle har stadig afgrunden.
   Alt er én flade med ét program pr. slags, så det koster mindre end de tårne, det står i stedet for. */
Object.assign(THEMES.kyst,{klit:{h:-1,ting:[]},bund:{k:'hav',y:-.12,strand:1,ting:[['sten2',60,-.8,-.4,.9,2.1],['sten',30,-.9,-.5,1,2],['Q_spant',12,-.8,-.4,1.2,1.9],['baad',7,-.32,-.22,1,1.25],['Q_busk',20,-.7,-.4,.9,1.6]]},udenRaek:.8});
Object.assign(THEMES.hav,{bund:{k:'hav',y:-1.7,taarn:1,ting:[['Q_busk',26,-1.9,-1.6,1.2,2]]}});
Object.assign(THEMES.skib,{trae:1,bund:{k:'hav',y:-2.3,ting:[['Q_spant',12,-2.9,-2.4,1.4,2.2],['sten2',26,-3,-2.4,1,2.2]]}});
Object.assign(THEMES.spejl,{bund:{k:'himmel',y:-9,ting:[['Q_krystal',60,-6,-1.8,.9,2.4]]}});
Object.assign(THEMES.slagge,{bund:{k:'lava',y:-1.35,ting:[['sten2',80,-1.9,-1.35,.9,2.2],['sten',46,-2,-1.5,1,2]]}});
Object.assign(THEMES.glod,{bund:{k:'lava',y:-3.4,taarn:1}});
Object.assign(THEMES.ishule,{udenRaek:1,murtop:['Q_krystal','Q_krystal','Q_drive'],bund:{k:'is',y:-1.3,ting:[['Q_krystal',26,-1.5,-1.2,.9,2.2],['Q_drive',50,-1.4,-1.2,1.2,2.4],['sten2',30,-1.7,-1.3,1,2]]}});
Object.assign(THEMES.stjerne,{bund:{k:'himmel',y:-9,ting:[['sten2',46,-7,-2.5,.8,2.4],['Q_ringkort',8,-5,-2.5,1.2,2],['Q_krystal',22,-6.5,-2.5,.7,1.7]]}});
Object.assign(THEMES.skov,{klit:{h:.62,ting:[[['trae','trae2'],4.2,1.15,1.95],[['sten2','sten'],3,.9,1.7],[['stub'],3,.8,1.3],[['graes'],12,.9,1.5]]}});
Object.assign(THEMES.rede,{klit:{h:.95,ting:[[['stub'],5,.8,1.4],[['sten2','sten'],7,.8,1.8],[['bones'],5,.9,1.3],[['svamp'],5,.8,1.5]]}});
Object.assign(THEMES.hoj,{klit:{h:1,ting:[[['grav','kors'],5,.8,1.2],[['sten2','sten'],6,.9,2],[['stub'],2,.8,1.3],[['graes'],14,.8,1.4],[['bones'],3,.9,1.2]]}});
Object.assign(THEMES.vidde,{klit:{h:.8,ting:[[['trae','trae2'],1.8,1,1.6],[['Q_krystal'],2,.9,1.9],[['Q_drive'],6,1.1,2.2],[['sten2'],3,1,2]]}});
window.BUND=(()=>{
'use strict';
let I=null,m=null,flade=null;const M={};
const HOVED=`uniform vec4 uHul[4];uniform sampler2D uFx,uL,uD,uIs;uniform float uT,uFl,uDisS;uniform vec4 uDis;uniform vec3 uSol,uSolC,uFog,uHero,uFall,uWarm,uLava,uKerne;varying vec3 vW;float ns(vec2 p){return texture2D(uFx,p).b;}
  float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1.,0.)),f.x),mix(h2(i+vec2(0.,1.)),h2(i+1.),f.x),f.y);}
  uniform sampler2D uAfst;uniform float uStrand,uSand;float vade(){return texture2D(uAfst,(vW.xz+16.)/float(textureSize(uAfst,0).x)).g;}
  float slugt(){return texture2D(uAfst,(vW.xz+16.)/float(textureSize(uAfst,0).x)).b;}
  float langt(){return texture2D(uAfst,(vW.xz+16.)/float(textureSize(uAfst,0).x)).r*8.;} // felter til land
  float strand(){float d=langt();return smoothstep(1.6,.5,d)*smoothstep(.0,.45,d);}
  vec3 lys(){vec2 u=vW.xz*6./float(textureSize(uL,0).x);float inn=step(0.,u.x)*step(u.x,1.)*step(0.,u.y)*step(u.y,1.);vec4 l=texture2D(uL,u);return(uWarm*l.r*l.r*uFl+vec3(.13,.42,1.)*l.g*l.g)*inn;}\n`;
/* hver slags er en funktion, der giver farven. p er stedet, d er afstanden til helten */
const F={
  hav:`vec2 a=p*.052+vec2(uT*.011,uT*.006),b=p*.121-vec2(uT*.013,-uT*.017);float e=.02,h=ns(a)*.62+ns(b)*.38,hx=ns(a+vec2(e,0.))*.62+ns(b+vec2(e*1.6,0.))*.38-h,hy=ns(a+vec2(0.,e))*.62+ns(b+vec2(0.,e*1.6))*.38-h;
    vec3 n=normalize(vec3(-hx*1.7,1.,-hy*1.7)),v=normalize(cameraPosition-vW);float fr=pow(1.-max(dot(n,v),0.),3.),top=smoothstep(.5,.86,h);
    c=mix(uFog*.22+vec3(.0,.006,.012),uFall*.17,top*.8)+uFall*fr*.34;c+=vec3(.55,.75,.95)*pow(max(dot(reflect(-v,n),normalize(vec3(-.35,.8,-.3))),0.),110.)*.16;
    float D=langt(),s=strand(),sk=ns(p*.35+uT*.02)*.6+ns(p*.9-uT*.03)*.5;c+=vec3(.42,.62,.64)*smoothstep(.62,1.,s*(.72+.28*sin(uT*1.1+h*9.))+sk*.42-.12)*.2*step(.02,s);c+=vec3(.4,.6,.62)*smoothstep(.84,1.02,h+sk*.18)*.07;c+=lys()*.1*(.4+top);if(uStrand>.5){float bo=fract(D*.42+uT*.16+h*.5),b2=smoothstep(.0,.1,bo)*smoothstep(.5,.1,bo)*smoothstep(4.2,.6,D);c=mix(c,c+uFall*.12+vec3(.0,.03,.03),smoothstep(3.6,.4,D));c+=vec3(.5,.66,.66)*b2*smoothstep(.35,.75,sk+.12)*.5;float va=vade();al=mix(.34,1.,smoothstep(.5,3.4,D)*(1.-va*.78));c=mix(c,c*.75+uFall*.2*(.5+h)+vec3(.0,.05,.045),va*.75);c+=vec3(.42,.56,.56)*smoothstep(.2,.0,abs(D-1.25-.22*sin(uT*.8+h*7.)-sk*.35))*.3*va;if(uSand>.5){c=mix(vec3(.008,.07,.08),vec3(.035,.19,.18),h)+vec3(.5,.42,.3)*smoothstep(.7,.95,h+sk*.15)*.16+vec3(.4,.42,.36)*smoothstep(.2,.0,abs(D-1.2-sk*.3))*.25;al=mix(.5,.85,smoothstep(.6,2.6,D));}al*=mix(smoothstep(.55,1.5,D+(sk-.75)*.5),1.,va*.6);}if(uStrand>1.5){float gr=smoothstep(.52,.66,ns(p*.085+uT*.0015)*.62+ns(p*.31)*.42),sm=smoothstep(.5,.75,ns(p*.9)*.6+ns(p*.19+.4)*.5);c=mix(vec3(.02,.021,.011),vec3(.052,.05,.024),h);c+=vec3(.2,.26,.2)*fr*.3+vec3(.35,.4,.3)*pow(max(dot(reflect(-v,n),normalize(vec3(-.35,.8,-.3))),0.),60.)*.12;c=mix(c,mix(vec3(.05,.085,.018),vec3(.1,.14,.03),sm),gr*.85);c+=lys()*.12*(.4+h);al=mix(.8,.97,smoothstep(.5,2.4,D));}`,
  lava:`float w=ns(p*.03+uT*.0022),a=ns(p*.075+vec2(uT*.006,-uT*.004)+w*.22),b=ns(p*.19-uT*.005+a*.2),k=abs(a-.5)*2.6+(b-.42)*.7,re=smoothstep(.2,-.03,k),s=strand();
    float pu=.85+.15*sin(uT*.9+w*14.);c=mix(vec3(.034,.017,.014)*(.35+b*1.1),uLava*.62,re*pu);c+=uKerne*.5*smoothstep(.7,1.,re)*pu;c+=uLava*.05*smoothstep(.45,.0,k);c=mix(c,vec3(.018,.01,.009),smoothstep(.35,.9,s)*.6);`,
  is:`vec3 q=texture2D(uIs,p*.085).rgb,q2=texture2D(uIs,p*.047+.3).rgb;float n=ns(p*.05),d2=ns(p*.021);c=q*q*(.13+.22*n)*vec3(.6,.95,1.2)+q2*.028*vec3(.4,.85,1.2);c*=.5+.7*d2;c=mix(c,vec3(.3,.38,.5),smoothstep(.62,.85,n*.7+ns(p*.21)*.4)*.3);c+=vec3(.1,.17,.24)*strand()*.4;c+=lys()*.12;`,
  skyer:`vec2 q=p*.11+vec2(uT*.03,uT*.012);float a=vn(q),b=vn(q*2.1+a*1.4-uT*.02),e=vn(q*4.7+b*1.6+uT*.03),k=a*.5+b*.32+e*.18,l=smoothstep(.25,.75,k);c=mix(vec3(.06,.1,.2),vec3(.42,.49,.62),l);c+=vec3(.34,.24,.2)*smoothstep(.55,.85,k)*.55;c*=.8+.3*e;c+=lys()*.03;`,
  himmel:`float a=ns(p*.013+uT*.0012),b=ns(p*.034-uT*.0021+a*.16),t=smoothstep(.42,.9,a*.62+b*.48);c=mix(vec3(.006,.009,.03),vec3(.06,.055,.2),smoothstep(.2,.8,a))+uFall*vec3(.5,.42,.36)*t*t*.42+vec3(.5,.26,.3)*pow(t,5.)*.5;
    for(int i=0;i<3;i++){float f=1.+float(i)*.8;vec2 q=p*f*.8+float(i)*17.3,g=floor(q),u=fract(q)-.5;vec3 r=fract(sin(vec3(dot(g,vec2(127.1,311.7)),dot(g,vec2(269.5,183.3)),dot(g,vec2(419.2,371.9))))*43758.5);vec2 o=(r.xy-.5)*.7;float l=length(u-o),s=step(.84-float(i)*.05,r.z)*(.3+.7*r.x*r.y*2.);c+=mix(vec3(.7,.8,1.),vec3(1.,.85,.6),r.x)*s*(smoothstep(.055*f,.0,l)*1.3+smoothstep(.3,.0,l)*.05)*(.65+.35*sin(uT*(1.+r.y*2.)+r.x*40.))*(1.-t*.7);}`};
function stof(k){if(M[k])return M[k];const T=THREE;return M[k]=new T.ShaderMaterial({uniforms:{...I.U,uIs:{value:null},uAfst:{value:null},uStrand:{value:0}},transparent:k==='hav',vertexShader:'varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
  fragmentShader:HOVED+NORDGL+`void main(){vec2 p=vW.xz;for(int i=0;i<4;i++){vec2 h=p-uHul[i].xy;if(abs(h.x-h.y)*.70711<uHul[i].z&&abs(h.x+h.y)*.70711<uHul[i].w)discard;}${k==='hav'?'if(slugt()>.45)discard;':''}float d=length(p-uHero.xz-vec2(-4.));vec3 c;float al=1.;{${F[k]}}if(uNord.x>.002)c+=nordlys(p)*uNord.x*(.05+.5*min(dot(c,vec3(.33)),1.));c*=.25+.75*smoothstep(44.,8.,d);if(uDis.w>0.){float ds=length(vW-cameraPosition),td=1.-exp(-max(ds-uDisS,0.)*uDis.w*1.65);c=mix(c,uDis.rgb+uSolC*pow(max(dot(normalize(vW-cameraPosition),uSol),0.),10.)*.4,td);}gl_FragColor=vec4(min(max(c,0.),vec3(4.)),al);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`})}
/* hvor mange felter der er til banen, 16 felter ud til alle sider. Skum og lavt vand slår op i den i stedet for at lede */
function afstand(G){const T=THREE,n=N+32,a=new Float32Array(n*n).fill(99),d=new Uint8Array(n*n*4);for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(G.g[y*N+x]&&!(G.vand&&G.vand[y*N+x]))a[(y+16)*n+x+16]=0;const w=Math.SQRT2;
  for(let y=1;y<n-1;y++)for(let x=1;x<n-1;x++){const i=y*n+x;a[i]=Math.min(a[i],a[i-1]+1,a[i-n]+1,a[i-n-1]+w,a[i-n+1]+w)}for(let y=n-2;y>0;y--)for(let x=n-2;x>0;x--){const i=y*n+x;a[i]=Math.min(a[i],a[i+1]+1,a[i+n]+1,a[i+n+1]+w,a[i+n-1]+w)}
  if(G.slugt)for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(G.slugt[y*N+x])d[((y+16)*n+x+16)*4+2]=255;   // en slugt er dyb og tør, så dér er der intet vand
  if(G.vand)for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(G.vand[y*N+x]){const i=(y+16)*n+x+16;d[i*4+1]=255}   // her kan man vade: vandet skal være lyst og klart
  for(let i=0;i<n*n;i++){d[i*4]=Math.min(255,a[i]/8*255);d[i*4+3]=255}const t=new T.DataTexture(d,n,n);t.magFilter=t.minFilter=T.LinearFilter;t.needsUpdate=true;return t}
return{F,bind(i){I=i},
  /* svaret er 1, når fladen er lagt, og tågen nede i dybet ikke skal tegnes */
  laeg(th,G){const b=th.bund;if(!b){if(flade)flade.visible=false;return 0}if(!flade){flade=new THREE.Mesh(new THREE.PlaneGeometry(150,150).rotateX(-Math.PI/2),stof(b.k));flade.frustumCulled=false;flade.renderOrder=-1;I.scene.add(flade)}
    flade.material=stof(b.k);if(b.k==='is'&&window.VERDEN3D)flade.material.uniforms.uIs.value=VERDEN3D.tx('vd_is');const u=flade.material.uniforms;if(u.uAfst.value)u.uAfst.value.dispose();u.uAfst.value=afstand(G);u.uStrand.value=b.strand||0;flade.scale.set((N+86)/150,1,(N+86)/150);flade.position.set(N/2,b.y,N/2);flade.visible=true;return 1},
  skjul(){if(flade)flade.visible=false}}
})();
