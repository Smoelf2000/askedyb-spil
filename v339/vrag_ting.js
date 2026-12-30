/* DREADKNELL del 2, akt 4: tingene på Vragkysten, lavet i koden. Skibene, ankrene og galionsfigurerne bliver lavet, når en testhelt til del 2 starter, og ligger så mellem de andre småting i GFX.inner.geo.
   Her tegnes også det, der bevæger sig: vandet i renderne, de to skibe, der løfter sig, lanternefiskens falske kiste, Skibsormens krop og lyset i Lodsens kurs. Reglerne står i vrag.js og vrag_lods.js. */
const VKTING=(()=>{
  const T=window.THREE,TAU=Math.PI*2;if(!T)return{lav(){},tegn(){}};
  const boks=(w,h,d,x=0,y=0,z=0)=>new T.BoxGeometry(w,h,d).translate(x,y,z),roer=(r0,r1,h,n=7)=>new T.CylinderGeometry(r1,r0,h,n);
  /* samler dele i hver sin farve: [form, farve, [ruhed, metal, glød, viger]]. viger over 128: delen tegnes ikke, når den skjuler helten (KRONE i gfx.js) */
  function saml(P){const p=[],n=[],c=[],a=[];for(let[g,f,m=[215,0,0,0]]of P){if(g.index)g=g.toNonIndexed();if(!g.attributes.normal)g.computeVertexNormals();p.push(...g.attributes.position.array);n.push(...g.attributes.normal.array);for(let i=0;i<g.attributes.position.count;i++){c.push(...f);a.push(...m)}}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setAttribute('aMat',new T.BufferAttribute(new Uint8Array(a),4,true));g.computeBoundingSphere();return g}
  /* firkanter, der ses fra begge sider */
  const flade=Q=>{const p=[];for(const[a,b,c,d]of Q)p.push(...a,...b,...c,...a,...c,...d,...a,...c,...b,...a,...d,...c);const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.computeVertexNormals();return g};
  /* et skrog med stævnen mod +z. l og b: halv længde og bredde. fra, til: hvor meget af skibet der er tilbage (0 er agter, 1 er stævnen). huller: bord, der mangler */
  function skrog({l,b,h,fra=0,til=1,roer:_,mast,hus,galion,q:q0}){let q=q0;const r=(a=0,b=1)=>a+(b-a)*(q=(q*16807)%2147483647)/2147483647,P=[],V=[225,0,0,175],M=14,R_=6,W=[[.105,.075,.05],[.13,.095,.062],[.085,.06,.042],[.115,.09,.066]],TANG=[.045,.085,.055],
      br=t=>b*Math.pow(Math.max(0,Math.sin(Math.PI*Math.min(1,.2+t*.83))),.55)*(t>.97?.12:1),top=t=>h*(1+.42*Math.pow(Math.abs(t-.45)*1.8,2)),pt=(t,u,s)=>{const w=br(t)*Math.pow(u,.42),z=(t*2-1)*l+(t>.8?(t-.8)*2.4*u:0);return[s*w,u*top(t),z]};
    for(let i=0;i<M;i++){const t0=i/M,t1=(i+1)/M;if(t1<=fra+.01||t0>=til-.01)continue;for(const s of[-1,1])for(let j=0;j<R_;j++){if(j>0&&j<R_-1&&r()<.1)continue;const u0=j/R_,u1=(j+1)/R_-.012,c=j<2&&r()<.5?TANG:W[(j*3+i+(s>0?1:0))%4];P.push([flade([[pt(t0,u0,s),pt(t1,u0,s),pt(t1,u1,s),pt(t0,u1,s)]]),c.map(v=>v*r(.82,1.18)),V])}
      // rælingen
      for(const s of[-1,1]){const A=pt(t0,1,s),B=pt(t1,1,s),d=new T.Vector3(B[0]-A[0],B[1]-A[1],B[2]-A[2]),L=d.length(),g=boks(.13,.12,L+.04).applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,0,1),d.normalize())).translate((A[0]+B[0])/2,(A[1]+B[1])/2,(A[2]+B[2])/2);P.push([g,[.17,.125,.08],V])}
      // dækket ligger lidt under rælingen, og her og der mangler der en planke
      if(r()<.85){const y=.74,w0=br(t0)*.9,w1=br(t1)*.9,z=t=>(t*2-1)*l;P.push([flade([[[-w0,top(t0)*y,z(t0)],[w0,top(t0)*y,z(t0)],[w1,top(t1)*y,z(t1)],[-w1,top(t1)*y,z(t1)]]]),W[i%4].map(v=>v*1.25),V])}}
    // spanterne stikker frem, hvor skibet er knækket
    for(const t of[fra>0?fra:null,til<1?til:null])if(t!==null)for(let k=0;k<3;k++){const u=t+(t===fra?-1:1)*k*.055;for(const s of[-1,1])for(let j=0;j<4;j++){if(k*1.3+j>4.6)continue;const A=pt(Math.min(.98,Math.max(.02,u)),j/5,s),B=pt(Math.min(.98,Math.max(.02,u)),(j+1)/5,s),d=new T.Vector3(B[0]-A[0],B[1]-A[1],0),L=d.length()||.1;P.push([boks(.14,L+.05,.16).applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.normalize())).translate((A[0]+B[0])/2,(A[1]+B[1])/2,A[2]),[.075,.055,.04],V])}}
    P.push([boks(.2,.3,2*l*(til-fra),0,.05,(fra+til-1)*l),[.06,.045,.033]]);
    if(hus){const z=-l*.66,y=top(.17)*.74;P.push([boks(b*1.35,1.15,l*.42,0,y+.5,z),[.12,.085,.055],V],[boks(b*1.5,.12,l*.48,0,y+1.12,z),[.16,.115,.075],V]);for(const x of[-.5,0,.5])P.push([boks(.3,.34,.05,x*b,y+.6,z-l*.215),[.5,.34,.12],[120,0,150,175]],[boks(.3,.34,.05,x*b,y+.6,z+l*.215),[.02,.02,.02],V])}
    if(mast){const y=top(.5)*.6;P.push([roer(.17,.12,mast).translate(0,mast/2,0).rotateZ(.09).translate(0,y,.2*l),[.12,.09,.06],[225,0,0,255]],[roer(.07,.05,2.9,5).rotateZ(Math.PI/2+.16).translate(-mast*.07,y+mast*.74,.2*l),[.1,.075,.05],[225,0,0,255]]);
      for(let i=0;i<3;i++){const x=-1.1+i*.85,H_=r(.7,1.5);P.push([flade([[[x,0,0],[x+.62,0,0],[x+.55,-H_,.12],[x+.1,-H_*r(.5,.9),.1]]]).translate(-mast*.07,y+mast*.74,.2*l+.06),[.27,.255,.21],[240,0,0,255]])}}
    if(galion&&til===1){const A=pt(.99,.9,0);P.push([roer(.1,.17,.95).rotateX(-.75+Math.PI/2).translate(0,A[1]-.05,A[2]+.35),[.24,.19,.11],V],[new T.SphereGeometry(.17,7,6).translate(0,A[1]+.32,A[2]+.72),[.3,.24,.15],V],[roer(.09,.05,2,6).rotateX(Math.PI/2-.35).translate(0,A[1]+.5,A[2]+1),[.11,.08,.055],V])}
    const g=saml(P);return g.rotateZ(q0%2?.09:-.07)}
  const JERN=[.075,.062,.055],JM=[170,120,0,0];
  function lav(){const G_=window.GFX&&GFX.inner&&GFX.inner.geo;if(!G_||G_.vk_skrog)return;
    G_.vk_skrog=skrog({l:4.3,b:1.55,h:1.75,hus:1,galion:1,q:7717});G_.vk_brig=skrog({l:4.6,b:1.6,h:1.85,mast:4.6,galion:1,q:3310});G_.vk_halv=skrog({l:4.3,b:1.6,h:1.95,fra:.5,galion:1,q:9203});G_.vk_halv.translate(0,0,-2.2);G_.vk_loeft=skrog({l:4.6,b:1.5,h:1.5,galion:1,hus:1,q:5309});
    // et anker, der står i sandet med den ene arm nede
    G_.vk_anker=saml([[roer(.1,.08,1.9).translate(0,1,0),JERN,JM],[roer(.055,.055,1.2,6).rotateZ(Math.PI/2).translate(0,1.72,0),[.11,.085,.055]],[new T.TorusGeometry(.17,.045,6,12).translate(0,2.08,0),JERN,JM],[new T.TorusGeometry(.72,.09,6,12,Math.PI*.86).rotateZ(Math.PI*1.07).translate(0,.82,0),JERN,JM],
      ...[-1,1].map(s=>[new T.ConeGeometry(.2,.42,4).rotateZ(s*.5).translate(s*.68,.72,0),JERN,JM]),...[0,1,2,3,4].map(i=>[new T.TorusGeometry(.12,.035,5,8).rotateX(i%2?Math.PI/2:0).rotateY(.4*i).translate(.35+i*.21,.08,.25+i*.13),JERN,JM])].map(([g,...x])=>[g.rotateZ(.22),...x]));
    // en galionsfigur på en pæl: en kvinde uden ansigt, slidt af vandet
    G_.vk_galion=saml([[roer(.1,.08,.8,6).translate(0,.4,0),[.08,.06,.04]],[roer(.2,.12,.75,8).rotateX(-.16).translate(0,1.05,.05),[.2,.15,.1]],[roer(.13,.2,.45,8).rotateX(-.2).translate(0,1.6,.14),[.24,.17,.12]],[new T.SphereGeometry(.15,8,6).scale(.9,1.15,1).translate(0,1.98,.22),[.3,.24,.17]],[new T.SphereGeometry(.17,8,6).scale(1,1.2,.8).translate(0,1.98,.12),[.12,.075,.04]],...[-1,1].map(s=>[roer(.05,.04,.6,5).rotateZ(s*.5).rotateX(.9).translate(s*.17,1.5,.02),[.24,.18,.12]])]);
    // et led af Skibsormens krop: blegt, blødt og med en ring af kalk
    G_.vk_led=saml([[new T.SphereGeometry(.62,12,9).scale(1,.86,.9),[.42,.3,.27],[120,0,0,0]],[new T.TorusGeometry(.56,.09,6,14).scale(1,.86,1),[.5,.45,.38],[190,0,0,0]]])}
  /* vandet i en rende: et bånd med bølger, der stiger op af jorden og løber på tværs */
  let V=[],vg=null;
  const mat=()=>new T.ShaderMaterial({uniforms:{uT:GFX.inner.U.uT,uK:{value:0},uV:{value:0}},transparent:true,depthWrite:false,side:T.DoubleSide,vertexShader:`attribute vec2 aV;attribute float aK;varying vec2 vV;varying float vK;uniform float uT,uK,uV;void main(){vV=aV;vK=aK;vec3 p=position;p.y+=uV>0.?.05:mix(-.5,.34,uK)*aK+(sin(aV.x*1.1-uT*5.)*.09+sin(aV.x*2.3+aV.y*3.-uT*7.)*.05)*uK*aK;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(p,1.);}`,
    fragmentShader:`varying vec2 vV;varying float vK;uniform float uT,uK,uV;float s(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(s(i),s(i+vec2(1,0)),f.x),mix(s(i+vec2(0,1)),s(i+vec2(1,1)),f.x),f.y);}
    void main(){float kant=smoothstep(0.,.35,vK);if(uV>0.){float r=.55+.45*sin(uT*9.);float st=step(.5,fract((vV.x+vV.y)*.5-uT*.6));gl_FragColor=vec4(vec3(1.,.1,.06),(.24+.3*uV*r+.14*st)*kant);}else{vec2 q=vV+vec2(0.,sin(vV.x*.9-uT*2.)*.25);float b=n(vec2(q.x*.35-uT*1.5,q.y*1.3)),c=n(vec2(q.x*.7-uT*3.4,q.y*4.6+uT*.4)),d=n(vec2(q.x*2.1-uT*5.2,q.y*9.));float f=1.-smoothstep(0.,.13,abs(c*.65+d*.35-.52));float sk=f*(.25+.6*b)+(1.-smoothstep(0.,.5,vK+d*.25-.12))*.8;vec3 v=mix(vec3(.006,.05,.062),vec3(.025,.17,.18),b);gl_FragColor=vec4(mix(v,vec3(.42,.6,.6),clamp(sk,0.,.85)),(.86+.1*sk)*uK*kant);}
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`});
  function byg(Q){ryd();vg=Q;const S=GFX.inner.scene;for(const R_ of Q.R){const[[ax,ay],[bx,by]]=R_.L,l=Math.hypot(bx-ax,by-ay),ux=(bx-ax)/l,uy=(by-ay)/l,n=Math.ceil(l*1.3),m=8,B=VKT.b+.5,p=[],v=[],k=[],ix=[];
      for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){const u=i/n*l,w=(j/m*2-1)*B,x=ax+ux*u-uy*w,y=ay+uy*u+ux*w;p.push(x,(GFX.hoj?GFX.hoj(x,y):0)+.06,y);v.push(u,w);k.push(Math.min(1,(1-Math.abs(j/m*2-1))*2.4))}
      for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=i*(m+1)+j,b=a+m+1;ix.push(a,b,a+1,a+1,b,b+1)}
      const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('aV',new T.Float32BufferAttribute(v,2));g.setAttribute('aK',new T.Float32BufferAttribute(k,1));g.setIndex(ix);const M=new T.Mesh(g,mat());M.renderOrder=2;M.frustumCulled=false;S.add(M);V.push({M,R_})}
    for(const s of Q.S){const M=GFX.inner.tingen('vk_loeft');M.material=GFX.inner.loes;M.castShadow=M.receiveShadow=true;M.rotation.order='YXZ';S.add(M);V.push({M,s})}}
  function ryd(){for(const q of V){if(q.M.parent)q.M.parent.remove(q.M);if(q.R_){q.M.geometry.dispose();q.M.material.dispose()}}V=[];vg=null}
  /* ormens led følger det spor, hovedet har trukket */
  let orm=[],kister=[];
  const ekstra=(L,i,navn)=>{while(L.length<=i){const M=GFX.inner.tingen(navn);M.material=GFX.inner.loes;M.castShadow=true;GFX.inner.scene.add(M);L.push(M)}return L[i]},skjul=(L,n)=>{for(let i=n;i<L.length;i++)L[i].visible=false};
  let sc=null;
  function tegn(X,t){if(!window.GFX||!GFX.inner||!GFX.inner.geo.vk_skrog)return;const S=GFX.inner.scene;if(sc!==S){sc=S;V=[];orm=[];kister=[];vg=null}
    const Q=G&&G.mode!=='title'&&typeof vkHer==='function'&&vkHer()?G.vkT:null;if(Q!==vg){if(Q)byg(Q);else ryd()}
    const{bb,dd,db,light,part}=X,h=(x,y)=>GFX.hoj?GFX.hoj(x,y):0;
    for(const q of V){if(q.R_){const rod=vg.fase==='varsel';q.M.visible=rod||vg.k>.01;q.M.material.uniforms.uK.value=rod?0:vg.k;q.M.material.uniforms.uV.value=rod?Math.max(.01,1-vg.t/VKT.varsel):0}
      else{const s=q.s;q.M.position.set(s.x,h(s.x,s.y)-.2+s.h*2.9+Math.sin(t*1.7+s.x)*.12*s.h,s.y);q.M.rotation.set(Math.sin(t*1.3)*.04*s.h,s.r,.14*(1-s.h)+Math.sin(t*1.1)*.05*s.h);if(s.h>.02){dd.add(s.x,.05,s.y,3.4,0,[.2,.8,.75],3,.55*s.h,t);db.add(s.x,.02,s.y,3,0,[0,0,0],1,.5*s.h);if(Math.random()<.5)part.add(s.x+(Math.random()-.5)*6,Math.random()*2.6*s.h,s.y+(Math.random()-.5)*3,[.5,.9,.88],.09)}
        else if(vg.fase==='varsel')dd.add(s.x,.05,s.y,2.2,0,[.35,.8,1],4,.7,t)}}
    let n=0,k=0;if(G&&G.p&&G.foes&&G.mode!=='title')for(const e of G.foes){const v=e.T&&e.T.vk;if(!v)continue;const l=Math.hypot(e.x-G.p.x,e.y-G.p.y);if(l>22)continue;
      if(v==='lygte'&&!e.vkVist&&e.usyn>0){const M=ekstra(kister,n++,'chest');M.visible=true;M.position.set(e.x,h(e.x,e.y),e.y);M.rotation.y=e.seed||0;const p=.8+.2*Math.sin(t*2.3+e.x);bb.add(e.x,1,e.y,1.5,1.6,[1,.75,.3],1,.4*p,e.x);bb.add(e.x+Math.sin(t*1.3)*.1,1.55,e.y,.34,.34,[1,.9,.55],1,1.1*p);light(e.x,1.4,e.y,0xffc060,4.5*p)}
      else if(v==='anker'&&e.vkFast){db.add(e.x,.03,e.y,1.2,0,[0,0,0],1,.6);dd.add(e.x,.05,e.y,1.05,0,[.5,.8,.9],4,.6,e.x)}
      if(v==='orm'){const L=e.vkSpor||[];if(e.usyn>0&&!(e.dead>0))continue;for(let i=0;i<Math.min(L.length,9);i++){const q=L[i],M=ekstra(orm,k++,'vk_led'),st=(1.18-i*.085)*(e.sc||1)*.72;M.visible=!(e.dead>4);M.position.set(q.x,.42*st+h(q.x,q.y)+Math.sin(t*4-i*.8)*.07,q.y);M.rotation.y=Math.PI/2-q.a;M.scale.setScalar(st);db.add(q.x,.02,q.y,.9*st,0,[0,0,0],1,.55)}}}
    skjul(kister,n);skjul(orm,k);
    // de falske fyr brænder, til de er slukket
    if(G&&G.area==='flaaden'&&G.mode!=='title')for(const o of G.things)if(o.m==='Q_fyr'){const b=.85+.15*Math.sin(t*9+o.x)+.1*Math.sin(t*23);bb.add(o.x,2.35,o.y,1.5*b,2*b,[1,.6,.2],1,.9,o.x);bb.add(o.x,2.3,o.y,4.6,4.6,[1,.5,.16],1,.3);light(o.x,2.6,o.y,0xffa040,11*b);if(Math.random()<.3)part.add(o.x+(Math.random()-.5)*.4,2.4+Math.random(),o.y,[1,.7,.3],.08)}
    // Lodsens kurs: rødt overalt undtagen i lyset, og prikker, der viser, hvor lyset er på vej hen
    if(G&&G.zones&&G.mode!=='title')for(const z of G.zones){if(z.tegn!=='vkkurs')continue;const kl=z.t>=z.klar,a=kl?.62:.25+.3*Math.min(1,z.t/z.klar),u=z.hul[0],B=[.4,.85,1];dd.add(z.x,.05,z.y,z.r,0,[1,.12,.06],0,a,z.x,kl?1:Math.min(1,z.t/z.klar));db.add(u.x,.055,u.y,u.r*1.12,0,[0,0,0],1,1);dd.add(u.x,.07,u.y,u.r,0,B,5,1.5,0);dd.add(u.x,.08,u.y,u.r,0,B,4,1.1,t);
      for(let i=1;i<=5;i++){const q=z.vej(z.t+i*.32);dd.add(q.x,.08,q.y,.34-i*.03,0,B,4,1-i*.15,i)}bb.add(u.x,2.2,u.y,u.r*1.5,4.4,B,1,.28,3);light(u.x,2.4,u.y,0x9adfff,8);if(kl)for(let i=0;i<3;i++){const g=Math.random()*TAU,d=u.r+.4+Math.random()*5;part.add(u.x+Math.cos(g)*d,Math.random()*.7,u.y+Math.sin(g)*d,[.4,.85,.85],.1)}}}
  return{lav,tegn,ryd}})();
del2Med(()=>{VKTING.lav();if(typeof NEDFORMER!=='undefined'&&NEDFORMER.vej_kyst)NEDFORMER.vej_vragkyst=NEDFORMER.vej_kyst});   // porten på kysten ud til Vragkysten er bygget som kystens egen
{const l0=window.livTegn;window.livTegn=(X,t)=>{if(l0)l0(X,t);if(D2.gem||VKTING.paa){VKTING.paa=!!D2.gem;VKTING.tegn(X,t)}}}
