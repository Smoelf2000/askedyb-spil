/* Askedyb: det nye look. Figurer med flere led, bevægelser fra klip, stof der svinger, klingespor og lys. Tallene for bevægelse står øverst. */
window.LOOK=(()=>{
'use strict';
const T=THREE,V3=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),ease=k=>k*k*(3-2*k);
const TAL={ind:.07,ud:.16,rul:.34,takt:2.05,vind:.35,tyngde:9,luft:.9};
const HUM='root hips sp1 sp2 sp3 neck head shoL armL foreL handL shoR armR foreR handR legL shinL footL toeL legR shinR footR toeR'.split(' ');
const J='hips sp1 sp2 sp3 neck head shoL armL foreL handL shoR armR foreR handR legL shinL footL toeL legR shinR footR toeR'.split(' '),JI=Object.fromEntries(J.map((n,i)=>[n,i])),NJ=J.length;
const PA={hips:'root',sp1:'hips',sp2:'sp1',sp3:'sp2',neck:'sp3',head:'neck'};for(const s of'LR')Object.assign(PA,{['sho'+s]:'sp3',['arm'+s]:'sho'+s,['fore'+s]:'arm'+s,['hand'+s]:'fore'+s,['leg'+s]:'hips',['shin'+s]:'leg'+s,['foot'+s]:'shin'+s,['toe'+s]:'foot'+s});
const PI=J.map(n=>n==='hips'?-1:JI[PA[n]]);
// hvor meget et slag styrer hvert led, når helten løber samtidig
const OVER=J.map(n=>/leg|shin|foot|toe/.test(n)?0:n==='hips'?.15:n==='sp1'?.55:1);
const CH={};for(const[a,x]of[['L',.14],['M',0],['R',-.14]])CH['c'+a]={p:'sp3',n:[[x,1.42,-.165],[x*1.25,1.08,-.2],[x*1.5,.74,-.23],[x*1.7,.34,-.27]]};
for(const[a,d]of[['FL',32],['SL',90],['BL',150],['BR',-150],['SR',-90],['FR',-32]]){const q=d*Math.PI/180,s=Math.sin(q),c=Math.cos(q);CH['s'+a]={p:'hips',n:[[.15*s,.95,-.03+.115*c],[.19*s,.72,-.03+.155*c],[.22*s,.47,-.03+.19*c]]}}
const NAMES=[...HUM];for(const k in CH)for(let i=0;i<CH[k].n.length-1;i++)NAMES.push(k+i);
let I=null,D=null,on=false;const clips={},bi=Object.fromEntries(NAMES.map((n,i)=>[n,i]));
const bin=s=>{const a=atob(s),b=new Uint8Array(a.length);for(let i=0;i<a.length;i++)b[i]=a.charCodeAt(i);return b.buffer};
function clip(n){if(clips[n])return clips[n];const c=D.clips[n],q=new Int16Array(bin(c.q));return clips[n]={n:c.n,t:c.t,s:c.s,q,h:c.h}}
/* henter stillingen i et klip ved k (0..1) */
function sample(n,k,Q,P){const c=clip(n),f=clamp(k,0,1)*(c.n-1),i=Math.min(c.n-2,f|0),u=f-i,a=i*NJ*4,b=a+NJ*4;for(let j=0;j<NJ*4;j+=4){let x=0;for(let m=0;m<4;m++)x+=c.q[a+j+m]*c.q[b+j+m];const s=x<0?-u:u;let l=0;for(let m=0;m<4;m++){const v=c.q[a+j+m]*(1-u)+c.q[b+j+m]*s;Q[j+m]=v;l+=v*v}l=1/Math.sqrt(l);for(let m=0;m<4;m++)Q[j+m]*=l}
  for(let m=0;m<3;m++)P[m]=c.h[i*3+m]*(1-u)+c.h[i*3+3+m]*u}
function mix(A,B,w,mask){for(let j=0;j<NJ;j++){const k=mask?w*mask[j]:w;if(k<=0)continue;const o=j*4;let d=0;for(let m=0;m<4;m++)d+=A[o+m]*B[o+m];const s=d<0?-k:k;let l=0;for(let m=0;m<4;m++){const v=A[o+m]*(1-k)+B[o+m]*s;A[o+m]=v;l+=v*v}l=1/Math.sqrt(l);for(let m=0;m<4;m++)A[o+m]*=l}}
const q1=new T.Quaternion(),q2=new T.Quaternion(),q3=new T.Quaternion(),v1=V3(),v2=V3(),v3=V3(),ax=V3(1,0,0),ay=V3(0,1,0),az=V3(0,0,1);
/* drejer led i figurens rum: q ganges på forfra */
function pre(Q,j,q){const o=j*4;q2.set(Q[o],Q[o+1],Q[o+2],Q[o+3]).premultiply(q);Q[o]=q2.x;Q[o+1]=q2.y;Q[o+2]=q2.z;Q[o+3]=q2.w}
const eul=new T.Euler(),setQ=(Q,n,x,y,z)=>{q1.setFromEuler(eul.set(x,y,z,'YXZ'));const o=JI[n]*4;Q[o]=q1.x;Q[o+1]=q1.y;Q[o+2]=q1.z;Q[o+3]=q1.w};
const T0=new Float32Array(NJ*4),TP=new Float32Array(3),TB=new Float32Array(NJ*4);

/* samler udstyrets dele til én figur, så den tegnes i ét kald */
const merged=new Map();
/* en del i en anden farve: stof og metal får hver sin, og lys og skygge i delen bliver stående */
/* lava bliver til is: det, der gløder, skifter fra orange til blåt, og stenen bliver kold og lys */
function iset(g){const c=g.attributes.color.array,m=g.attributes.aMat.array,o=new Float32Array(c.length);for(let i=0;i<c.length;i+=3){const e=m[i/3*4+2],l=c[i]*.3+c[i+1]*.59+c[i+2]*.11;if(e>30){const v=Math.max(c[i],c[i+1],c[i+2]);o[i]=v*.16;o[i+1]=v*.55;o[i+2]=v}else{o[i]=l*1.25+.02;o[i+1]=l*1.75+.04;o[i+2]=l*2.3+.075}}const n=g.clone();n.setAttribute('color',new T.BufferAttribute(o,3));return n}
function farvet(g,F){if(!F)return g;const c=g.attributes.color.array,m=g.attributes.aMat.array,o=new Float32Array(c.length),n=c.length/3,L=[0,0],A=[1e-6,1e-6],lum=i=>c[i*3]*.3+c[i*3+1]*.59+c[i*3+2]*.11,met=i=>m[i*4+1]>90?1:0;for(let i=0;i<n;i++){const q=met(i);L[q]+=lum(i);A[q]++}
  const M=m.slice();for(let i=0;i<n;i++){const q=met(i),k=clamp(lum(i)/(L[q]/A[q]+1e-4),.3,2.4),f=q?F.m:F.s,w=m[i*4+2]>60?.25:q?.85:.92;for(let j=0;j<3;j++)o[i*3+j]=c[i*3+j]*(1-w)+f[j]*(q?.55:.42)*k*w;if(F.lys&&q&&k>1.1)M[i*4+2]=Math.max(M[i*4+2],255*F.lys)}
  const r={index:g.index,attributes:{...g.attributes,color:new T.BufferAttribute(o,3),aMat:new T.BufferAttribute(M,4,true)}};return r}
function merge(list){const key=list.join('+');if(merged.has(key))return merged.get(key);const gs=list.map(n=>{const[a,f]=n.split('#');return f==='is'?iset(I.decode(a)):f?farvet(I.decode(a),window.farvAf(f)):I.decode(a)}),g=new T.BufferGeometry();let nv=0,ni=0;for(const x of gs){nv+=x.attributes.position.count;ni+=x.index.count}
  for(const[a,k,C,z]of[['position',3,Float32Array,false],['normal',4,Int8Array,true],['color',3,Float32Array,false],['aMat',4,Uint8Array,true],['skinIndex',4,Uint8Array,false],['skinWeight',4,Uint8Array,true]]){const arr=new C(nv*k);let o=0;for(const x of gs){arr.set(x.attributes[a].array,o);o+=x.attributes[a].array.length}g.setAttribute(a,new T.BufferAttribute(arr,k,z))}
  const ix=new Uint16Array(ni);let o=0,b=0;for(const x of gs){const s=x.index.array;for(let i=0;i<s.length;i++)ix[o+i]=s[i]+b;o+=s.length;b+=x.attributes.position.count}g.setIndex(new T.BufferAttribute(ix,1));g.computeBoundingSphere();merged.set(key,g);return g}

const DOWN=52*Math.PI/180;
class Figur{
  constructor(K){const X=K.h3,R=X?X.led:K.hvile?D.hvile[K.hvile]:D.rest,k=K.led||1;this.K=K;this.ny=1;this.bn={};this.hs=R.hips[1]/D.rest.hips[1];this.b=NAMES.map(n=>{const b=new T.Bone();b.name=n;return this.bn[n]=b});this.rest={root:V3()};
    const sk=K.form||{};for(const n of J){const r=R[n],f=sk[n]||[1,1,1];this.rest[n]=V3(r[0]*f[0],r[1]*f[1],r[2]*f[2])}
    for(const n of J){const p=PA[n];this.bn[p].add(this.bn[n]);this.bn[n].position.copy(this.rest[n]).sub(this.rest[p])}
    this.ch=[];for(const c in CH){const C=CH[c],use=!K.stof||K.stof.includes(c),N=(X&&X.CH[c]||C.n).map(q=>V3(...q));let p=this.bn[C.p],pr=this.rest[C.p];const bs=[];for(let i=0;i<N.length-1;i++){const b=this.bn[c+i];p.add(b);b.position.copy(N[i]).sub(pr);p=b;pr=N[i];bs.push(b)}if(use)this.ch.push({p:C.p,bs,cape:c[0]==='c',d:N.slice(1).map((q,i)=>q.clone().sub(N[i])),x:N.slice(1).map(()=>V3()),o:N.slice(1).map(()=>V3()),ny:1})}
    this.mat=X?X.flade(K.rim):I.charMat(K.rim,{ny:1});this.vmat=I.charMat(K.rim,{ny:1});if(!X)this.vmat.userData.u=this.mat.userData.u;this.g=new T.Group();this.mesh=LET.net(new T.SkinnedMesh(X?X.geo:merge(K.dele),this.mat));this.mesh.add(this.bn.root);
    // modellen er bygget med armene nede, så den bindes i den stilling
    if(X){this.mesh.updateMatrixWorld(true);this.mesh.bind(new T.Skeleton(this.b,X.binding(NAMES)),new T.Matrix4())}else{this.bn.armL.rotation.z=-DOWN;this.bn.armR.rotation.z=DOWN;this.mesh.updateMatrixWorld(true);this.mesh.bind(new T.Skeleton(this.b));this.bn.armL.rotation.z=this.bn.armR.rotation.z=0}
    this.mesh.castShadow=this.mesh.receiveShadow=true;this.mesh.frustumCulled=false;this.g.add(this.mesh);this.g.scale.setScalar(K.s||1);I.scene.add(this.g);
    // leddene regnes af figuren selv (ret), så three.js skal ikke gå dem igennem. bn.root ved stadig, hvem den hører til
    this.mesh.children=[];this.g.matrixWorldAutoUpdate=false;LET.skelet(this.mesh.skeleton,this);this.loes=[];
    this.w={};this.Q=new Float32Array(NJ*4);this.P=new Float32Array(3);this.S=new Float32Array(NJ*4);this.SP=new Float32Array(3);this.sk=1;this.mv=0;this.t=Math.random()*9;this.ph=Math.random();this.act=null;this.lean=0;this.side=0;this.legY=0;this.first=1;
    if(K.wr)this.arm('R',K.wr);if(K.wl)this.arm('L',K.wl);
  }
  slut(){this.vmat.dispose()}
  /* våben og hovedtøj følger et led, men tegnes som en del af figuren */
  haeng(b,m){b.add(m);this.g.children.push(m);this.loes.push(m)}
  loesn(m){m.parent.remove(m);for(const L of[this.g.children,this.loes]){const i=L.indexOf(m);if(i>=0)L.splice(i,1)}}
  /* sætter figuren på plads i verden: først kroppen, og med stof også stoffet og det, den bærer */
  ret(stof=1){const g=this.g;this.nyt=1;if(stof<2){g.updateMatrix();g.matrixWorld.copy(g.matrix);this.mesh.updateMatrixWorld(true);if(this.gm)this.gm.updateMatrixWorld(true);LET.led(this.b,0,HUM.length)}
    if(stof){LET.led(this.b,HUM.length,this.b.length);for(const m of this.loes){m.updateMatrix();m.matrixWorld.multiplyMatrices(m.parent.matrixWorld,m.matrix)}const e=this.w.R&&this.w.R.n==='egen'&&this.w.R.m;if(e){e.updateMatrix();e.matrixWorld.multiplyMatrices(e.parent.matrixWorld,e.matrix)}}}
  wear(list){if(this.K.h3)return this.K.h3.tag(this);const key=list.join('+');if(key===this.key)return;this.key=key;this.mesh.geometry=merge(list)}
  arm(s,name){const w=this.w[s];if(w){if(w.n===name)return;this.loesn(w.m);delete this.w[s]}if(!name)return;const k=s==='L'?1:-1,m=name.startsWith('v3:')?VAABEN.byg(name):new T.Mesh(I.decode(name),this.vmat);m.position.set(.065*k,-.012,.01);if(name==='K_skjold'||/^(R_s|v3:skjold)/.test(name)){m.position.set(name==='K_skjold'?-.02:-.05,.05,0);m.rotation.set(0,.1,Math.PI/2)}else if(/^K_2bue|^F_w|^v3:bue/.test(name))m.quaternion.set(.5,.5,.5,.5);else if(this.K.greb)m.rotation.set(...this.K.greb);m.castShadow=true;m.frustumCulled=false;this.haeng(this.bn['hand'+s],m);this.w[s]={n:name,m}}
  /* starter en handling. fuld: 0 kun overkrop når den løber, 1 hele kroppen */
  play(n,dur,o={}){this.S.set(this.Q);this.SP.set(this.P);this.sk=0;this.skT=o.ind||TAL.ind;this.act={n,t:0,d:dur,...o}}
  stop(){if(!this.act)return;this.S.set(this.Q);this.SP.set(this.P);this.sk=0;this.skT=TAL.ud;this.act=null}
  pose(st,dt){
    const Q=this.Q,P=this.P,K=this.K;this.t+=dt;this.mv+=(st.mv-this.mv)*(1-Math.exp(-dt*16));
    const run=clip(K.run),m=this.mv;this.ph=(this.ph+dt*(st.takt||0)*(st.bag?-1:1)+1)%1;
    const id=clip(K.idle);sample(K.idle,(this.t/id.t)%1,Q,P);
    if(m>.01){const w=clamp(m*1.25,0,1);if(K.walk&&m<.75)sample(K.walk,this.ph,T0,TP);else sample(K.run,this.ph,T0,TP);mix(Q,T0,w);for(let i=0;i<3;i++)P[i]+=(TP[i]-P[i])*w;if(K.arms)K.arms(Q,this.ph,w,this,st)}
    // benene løber den vej, kroppen flytter sig, selv om han slår til siden
    this.legY+=((st.legY||0)*clamp(m*1.4,0,1)-this.legY)*(1-Math.exp(-dt*18));
    const a=this.act;
    if(a){a.t+=dt;const k=a.t/a.d;if(k>=1&&!a.hold)this.stop();else{const c=a.map?a.map(clamp(k,0,1)):clamp(k,0,1);sample(a.n,c,T0,TP);const mv=a.fuld?0:clamp(m*1.6,0,1);for(let j=0;j<NJ;j++)TB[j]=1-(1-OVER[j])*mv;mix(Q,T0,1,TB);const u=1-mv*.9;for(let i=0;i<3;i++)P[i]+=(TP[i]-P[i])*u}}
    if(this.legY){q3.setFromAxisAngle(ay,this.legY);for(const n of LEG)pre(Q,JI[n],q3);q3.setFromAxisAngle(ay,this.legY*.55);pre(Q,0,q3);q3.setFromAxisAngle(ay,this.legY*.25);pre(Q,1,q3)}
    if(st.more)st.more(Q,P,this);
    if(this.sk<1){this.sk=Math.min(1,this.sk+dt/this.skT);const k=1-ease(this.sk);if(k>0){mix(Q,this.S,k);for(let i=0;i<3;i++)P[i]+=(this.SP[i]-P[i])*k}}
    // fra figurens rum til leddenes egne drejninger
    const R=this.rest.hips;this.bn.hips.position.set(R.x+P[0],R.y+P[1]*this.hs,R.z+P[2]);
    for(let j=0;j<NJ;j++){const o=j*4,p=PI[j],b=this.bn[J[j]];q2.set(Q[o],Q[o+1],Q[o+2],Q[o+3]);if(p>=0){const r=p*4;q1.set(-Q[r],-Q[r+1],-Q[r+2],Q[r+3]);q2.premultiply(q1)}b.quaternion.copy(q2)}
  }
  /* stof: små kæder af punkter, der falder, holdes i længden og skubbes væk fra benene */
  cloth(dt,near){
    this.ret(0);if(!this.ch.length)return this.ret(2);if(!near){if(!this.flad){this.flad=1;for(const c of this.ch){c.ny=1;for(const b of c.bs)b.quaternion.identity()}}return this.ret(2)}this.flad=0;
    const s=this.g.scale.x,h=Math.min(dt,1/30),n=this.bn,cap=CAP,kr=this.K.h3?this.K.h3.TAL.ben:this.K.hvile?1.45:1;
    const kap=(i,a,b,r)=>{const q=cap[i];q[0].setFromMatrixPosition(n[a].matrixWorld);q[1].setFromMatrixPosition(n[b].matrixWorld);q[2]=r*s*kr};kap(0,'legL','shinL',.118);kap(1,'shinL','footL',.09);kap(2,'legR','shinR',.118);kap(3,'shinR','footR',.09);kap(4,'hips','sp3',.15);
    qH.setFromRotationMatrix(mR.extractRotation(n.hips.matrixWorld));qS.setFromRotationMatrix(mR.extractRotation(n.sp3.matrixWorld));
    const wx=Math.sin(I.time*1.3)*.5+.6,wz=Math.cos(I.time*.9)*.4;
    for(const c of this.ch){if(c.cape&&this.K.h3&&!this.kappe)continue;const par=n[c.p];
      for(let i=0;i<c.bs.length;i++){const b=c.bs[i];if(i){v1.copy(c.x[i-1]);qP.multiply(c.bs[i-1].quaternion)}else{v1.copy(b.position).applyMatrix4(par.matrixWorld);qP.copy(c.p==='hips'?qH:qS)}q1.copy(qP);const L=c.d[i].length()*s;v2.copy(c.d[i]).applyQuaternion(q1).normalize();
        const x=c.x[i],o=c.o[i];if(c.ny){x.copy(v1).addScaledVector(v2,L);o.copy(x)}
        v3.copy(x).sub(o).multiplyScalar(Math.pow(c.cape?.025:.004,h));const lim=.35;if(v3.length()>lim)v3.setLength(lim);o.copy(x);x.add(v3);x.y-=TAL.tyngde*h*h*(c.cape?1.1:1.6);x.x+=wx*TAL.vind*h*h*(i+1);x.z+=wz*TAL.vind*h*h*(i+1);
        // lidt stivhed mod den stilling, stoffet er syet i
        const st=1-Math.exp(-h*(c.cape?[9,4,2.5][i]:[16,7][i]));v3.copy(v1).addScaledVector(v2,L);x.lerp(v3,st);
        for(const q of cap){const A=q[0],B=q[1];v3.copy(B).sub(A);const k=clamp(((x.x-A.x)*v3.x+(x.y-A.y)*v3.y+(x.z-A.z)*v3.z)/(v3.lengthSq()+1e-6),0,1);v3.multiplyScalar(k).add(A);const dx=x.x-v3.x,dy=x.y-v3.y,dz=x.z-v3.z,l=Math.hypot(dx,dy,dz)||1e-4;if(l<q[2]){const m=q[2]/l;x.set(v3.x+dx*m,v3.y+dy*m,v3.z+dz*m)}}
        if(x.y<.03)x.y=.03;v3.copy(x).sub(v1);const l=v3.length()||1e-4;x.copy(v1).addScaledVector(v3,L/l);
        v3.copy(x).sub(v1).normalize();q1.invert();v3.applyQuaternion(q1);b.quaternion.setFromUnitVectors(v2.copy(c.d[i]).normalize(),v3)}
      c.ny=0}
    this.ret(2)}
}
const CAP=[0,1,2,3,4].map(()=>[V3(),V3(),0]),qP=new T.Quaternion(),qH=new T.Quaternion(),qS=new T.Quaternion(),mR=new T.Matrix4();
const LEG=['legL','shinL','footL','toeL','legR','shinR','footR','toeR'];

/* ---------- Klingespor: et bånd efter klingen, blødt afrundet mellem billederne ---------- */
const SPN=26,SUB=3;
class Spor{
  constructor(c,liv=.17){const n=SPN*SUB,g=this.g=new T.BufferGeometry();this.p=new Float32Array(n*6);this.a=new Float32Array(n*4);g.setAttribute('position',new T.BufferAttribute(this.p,3).setUsage(T.DynamicDrawUsage));g.setAttribute('aU',new T.BufferAttribute(this.a,2).setUsage(T.DynamicDrawUsage));const ix=[];for(let i=0;i<n-1;i++)ix.push(i*2,i*2+1,i*2+2,i*2+2,i*2+1,i*2+3);g.setIndex(ix);g.setDrawRange(0,0);
    this.m=new T.Mesh(g,new T.ShaderMaterial({uniforms:{uFx:I.U.uFx,uHt:I.U.uHt,uHk:I.U.uHk,uC:{value:new T.Color(...c)},uK:{value:1}},transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,vertexShader:'uniform sampler2D uHt;uniform float uHk;attribute vec2 aU;varying vec2 vU;void main(){vU=aU;vec3 p=position;if(uHk>0.)p.y+=texture2D(uHt,(p.xz+16.5)/uHk).r;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}',
      fragmentShader:`uniform sampler2D uFx;uniform vec3 uC;uniform float uK;varying vec2 vU;void main(){float a=clamp(1.-vU.x,0.,1.),v=clamp(vU.y,0.,1.);float n=texture2D(uFx,vec2(vU.x*.5,v*.55)).b;float body=pow(v,1.6)*smoothstep(.15,.75,n+a*.55)*.85;float eg=smoothstep(.8,.96,v)*smoothstep(1.02,.97,v);float k=a*a*(3.-2.*a);gl_FragColor=vec4((uC*body*1.5+mix(uC,vec3(1.),.72*a)*eg*2.6)*k*uK,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`}));this.m.frustumCulled=false;this.m.renderOrder=6;I.scene.add(this.m);this.q=[];this.liv=liv}
  step(on,A,B,dt){for(const s of this.q)s[6]+=dt;while(this.q.length&&this.q[this.q.length-1][6]>this.liv)this.q.pop();if(on)this.q.unshift([A.x,A.y,A.z,B.x,B.y,B.z,0]);if(this.q.length>SPN)this.q.pop();
    const q=this.q,n=q.length;let k=0;if(n>1)for(let i=0;i<n-1;i++){const a=q[Math.max(0,i-1)],b=q[i],c=q[i+1],d=q[Math.min(n-1,i+2)];for(let j=0;j<SUB;j++){const t=j/SUB,t2=t*t,t3=t2*t;for(let m=0;m<6;m++)this.p[k*6+m]=.5*(2*b[m]+(c[m]-a[m])*t+(2*a[m]-5*b[m]+4*c[m]-d[m])*t2+(3*b[m]-a[m]-3*c[m]+d[m])*t3);const u=(b[6]+(c[6]-b[6])*t)/this.liv;this.a.set([u,0,u,1],k*4);k++}}
    this.g.setDrawRange(0,Math.max(0,(k-1)*6));this.m.visible=k>1;if(k>1){this.g.attributes.position.needsUpdate=true;this.g.attributes.aU.needsUpdate=true}}
  dispose(){I.scene.remove(this.m);this.g.dispose();this.m.material.dispose()}
}
const pA=V3(),pB=V3();
/* ---------- Helten ---------- */
const trin=i=>!i?0:i.q>=3?2:i.q>=1?1:0;
const armsBag=(Q,ph,w,f,st)=>{ // løb med klingerne bagud, som en snigmorder
  const s=Math.sin(ph*6.2832),a=f.act?0:w;if(a<=0)return;const E=ARM;for(const[n,x,y,z]of E(s))setQ(T1,n,x,y,z);mix(Q,T1,a,ARMM)};
const T1=new Float32Array(NJ*4).map((_,i)=>i%4===3?1:0),ARMM=J.map(n=>/arm|fore|hand/.test(n)?1:/sho/.test(n)?.5:0);
// drejninger i figurens rum: skulder, albue, hånd. Armene peger ned og bagud, klingerne følger med
const ARM=s=>[['shoR',0,0,.25],['shoL',0,0,-.25],['armR',.85+s*.28,0,1.08],['armL',.85-s*.28,0,-1.08],['foreR',.5+s*.34,0,.98],['foreL',.5-s*.34,0,-.98],['handR',.95+s*.3,.35,.75],['handL',.95-s*.3,-.35,-.75]];
// ridderen løber med sværdet lavt bag sig og skjoldet foran brystet
const armsRidder=(Q,ph,w,f)=>{const s=Math.sin(ph*6.2832),a=f.act?0:w;if(a<=0)return;for(const[n,x,y,z]of[['shoR',0,0,.2],['shoL',0,0,-.1],['armR',.6+s*.35,0,1.05],['foreR',.25+s*.3,0,.95],['handR',.8+s*.25,.3,.7],['armL',-.3-s*.12,-.35,-1.0],['foreL',-.3-s*.1,-1.25,-.35],['handL',-.3-s*.1,-1.25,-.3]])setQ(T1,n,x,y,z);mix(Q,T1,a,ARMM)};
// staven står oprejst i højre hånd. Når han kaster, svinges spidsen frem
const STAV_=[['shoR',0,0,.12],['armR',0,.55,1.05],['foreR',0,1.25,.1],['handR',-1.32,1.2,0]],HR=J.map(n=>/armR|foreR/.test(n)?1:n==='shoR'?.5:0),HH=J.map(n=>n==='handR'?1:0);
function stavPose(Q,f,dt,op){const a=f.act,slag=a&&!/roll|dash|die|raab|hit/.test(a.n);f.st+=((a?0:1)-f.st)*(1-Math.exp(-dt*(a?26:9)));const sw=Math.sin(f.ph*6.2832)*f.mv;
  if(a&&!slag){return}
  const lean=slag?.75*Math.sin(clamp(a.t/a.d*1.5,0,1)*Math.PI):op?-.25:.16*f.mv+.06;
  if(!a||a.n!=='x_slam'){for(const[n,x,y,z]of STAV_)setQ(T1,n,x+(n==='armR'?sw*.12:n==='handR'?lean+(f.K.stavH||0):0),y,z+(op&&n==='armR'?-.8:0));mix(Q,T1,op?1:f.st,HR);mix(Q,T1,1,HH)}}
// leen bæres skråt over ryggen, og buen lavt i venstre hånd
const armsLe=(Q,ph,w,f)=>{const s=Math.sin(ph*6.2832),a=f.act?0:w;if(a<=0)return;for(const[n,x,y,z]of[['shoR',0,0,.15],['armR',.35+s*.3,0,.95],['foreR',-.35+s*.3,0,.8],['handR',-.5+s*.2,.3,.6],['shoL',0,0,-.15],['armL',.2-s*.45,0,-1.1],['foreL',-.5-s*.4,0,-1.0],['handL',-.5-s*.4,0,-1.0]])setQ(T1,n,x,y,z);mix(Q,T1,a,ARMM)};
const armsBue=(Q,ph,w,f)=>{const s=Math.sin(ph*6.2832),a=f.act?0:w;if(a<=0)return;for(const[n,x,y,z]of[['shoL',0,0,-.15],['armL',.3+s*.3,0,-.95],['foreL',-.1+s*.3,0,-.9],['handL',-.2+s*.2,0,-.9],['shoR',0,0,.15],['armR',.2-s*.5,0,1.1],['foreR',-.6-s*.4,0,1.0],['handR',-.6-s*.4,0,1.0]])setQ(T1,n,x,y,z);mix(Q,T1,a,ARMM)};
const slagMap=(h,i)=>k=>k<h?k/h*i:i+(k-h)/(1-h)*(1-i);
// hver klasse: bogstav for modellerne, bevægelser og slag [klip, hvor i klippet det rammer]
const KLASSE={
  weaver:{b:'H',s:1.1,rim:[.34,.3,.62],idle:'h_idle',run:'h_run',walk:'h_walk',arms:armsBag,a:[['h_a1',.3],['h_a2',.33],['h_a3',.3]],to:1},
  knight:{b:'R',s:1.13,rim:[.5,.4,.3],idle:'h_idle',run:'h_run',walk:'h_walk',arms:armsRidder,a:[['h_a1',.3],['k_a1',.35],['k_a3',.45]],vaern:'k_block',skjold:1},
  witch:{b:'X',s:1.08,rim:[.6,.34,.26],idle:'h_calm',run:'h_run',walk:'h_walk',stav:1,a:[['h_cast',.4],['h_cast',.4],['x_slam',.5]],kl:[.55,.9]},
  binder:{b:'N',pak:'witch',s:1.12,rim:[.07,.2,.14],idle:'h_idle',run:'h_run',walk:'h_walk',arms:armsLe,a:[['w_a1',.42],['k_a1',.35],['k_a3',.45]],kl:[.6,1.05]},
  falk:{b:'F',pak:'weaver',s:1.07,rim:[.13,.22,.28],idle:'h_calm',run:'h_run',walk:'h_walk',bue:1,arms:armsBue,a:[]}};
/* de to nye klassers figurer kommer i deres egen pakke. Til den er hentet, låner de en af de andres */
const KL=look=>{const k=KLASSE[look];return k&&k.pak&&!PAKUD.har(k.b+'_krop')?KLASSE[k.pak]:k};
/* Helten kan have en færdig 3D-figur (helt3d.js). Den har sit eget skelet og sit eget stof, men de samme bevægelser */
const h3=p=>{const X=window.HELT3D&&HELT3D.til(p.look);return X?{h3:X,stof:Object.keys(CH)}:null};
const OPRET=['sp1','sp2','sp3','neck','head'].map(n=>JI[n]);
class Helt extends Figur{
  constructor(p){const k=KL(p.look)||KL(H.cls)||KLASSE.weaver;super({...k,dele:dele(p,k),...h3(p)});this.k=k;this.pn=p.n;this.pc=0;this.pd=0;this.spinA=0;this.st=0;this.spor={};this.vaaben(p);const c=p.fxc||[.5,.2,1];if(!k.stav&&!k.bue)for(const s of k.to?['R','L']:['R'])this.spor[s]=new Spor(c)}
  slut(){if(this.K.h3)this.K.h3.slip(this);this.vmat.dispose();for(const s in this.spor)this.spor[s].dispose()}
  vaaben(p){const t=trin(H.gear.w),k=this.k,F=this.K.h3&&VAABEN.til(H.gear.w,()=>{this.dk=null});if(k.to){this.arm('R',F||'V_s'+t);this.arm('L',F||'V_s'+t);const m=this.w.R.m;m.scale.x=-Math.abs(m.scale.x)}else if(k.bue)this.arm('L',F||k.b+'_w'+t);else{this.arm('R',F||k.b+'_w'+t);if(k.skjold)this.arm('L',this.K.h3&&VAABEN.til(VAABEN.skjold(),()=>{this.dk=null})||k.b+'_s'+Math.max(trin(H.gear.a),t))}}
  // buen: op i skulderen, når der skydes, strengen trækkes frem til pilen slippes, og armen bliver oppe et øjeblik
  skyd(p,dt){const R=BAL.ram;if(p.n!==this.pn&&p.atk>0){this.slT=p.cdm*R;this.slM=this.slT;this.opT=p.cdm+.35}else if(p.cast>0&&this.pc<=0){this.slT=.07;this.slM=.07;this.opT=.5}
    this.opT=(this.opT||0)-dt;this.slT=(this.slT||0)-dt;if(this.slT<=0&&this.slT+dt>0)this.slip=.12;this.slip=(this.slip||0)-dt;const op=(this.opT>0||p.ulT>0||p.spin>0)&&!p.dead&&!(p.dash>0);this.aim=(this.aim||0)+((op?1:0)-(this.aim||0))*(1-Math.exp(-dt*(op?34:8)));const v=this.slT>0?1:this.slip>0?0:.35;this.sl=(this.sl||0)+(v-(this.sl||0))*(1-Math.exp(-dt*(v>.5?40:26)))}
  haand(p){return!this.k.to?'R':p.big?'LR':p.n%2?'L':'R'}
  styr(p,t,dt){
    const k=this.k,g=dele(p,k),key=(this.K.h3?this.K.h3.noegle():g.join())+trin(H.gear.w)+VAABEN.navn(H.gear.w)+VAABEN.skjold().q;if(key!==this.dk){this.dk=key;this.wear(g);this.vaaben(p)}
    const R=BAL.ram;
    if(p.dead){if(!this.doed){this.doed=1;this.play('h_die',1.15,{hold:1,fuld:1})}}else{if(this.doed){this.doed=0;this.stop()}
      if(p.dash>0&&!(this.pd>0)){this.play(p.charge?'h_dash':p.hopB?'h_jump':'h_roll',p.charge?.34:p.hopB?.36:TAL.rul,{fuld:1,ind:.03})}
      else if(p.n!==this.pn&&p.atk>0&&k.a.length){const c=p.big?2:p.n%2,[n,i]=k.a[c],l=p.big?1.35:1.25;this.play(n,p.cdm*l,{map:slagMap(R/l,i),ind:.035})}
      else if(p.cast>0&&this.pc<=0&&!k.bue)this.play(p.cast<.28&&!k.stav?'h_throw':'h_cast',Math.max(.34,p.cast*1.5),{map:slagMap(.12,.4),ind:.04});
      else if(p.ulT>.2&&!(this.pu>0))this.play(k.skjold?'k_a3':'h_raise',p.ulT,{fuld:1})}
    if(k.bue)this.skyd(p,dt);
    this.pn=p.n;this.pc=p.cast;this.pd=p.dash;this.pu=p.ulT;
    let ly=0,bag=0;if(p.mdir!=null&&p.mv>0){ly=Math.atan2(Math.cos(p.mdir),Math.sin(p.mdir))-Math.atan2(Math.cos(p.a),Math.sin(p.a));ly=Math.atan2(Math.sin(ly),Math.cos(ly));if(Math.abs(ly)>1.9){ly-=Math.sign(ly)*Math.PI;bag=1}}
    const spin=p.spin>0||p.hvir>0;this.spinA=spin?this.spinA+dt*23:0;
    this.lean+=((p.mv>.7&&!p.atk?.13:0)-this.lean)*(1-Math.exp(-dt*12));
    this.pose({mv:p.mv,legY:ly,bag,takt:p.mv>.7?TAL.takt:1.35,more:(Q,P)=>{
      if(k.stav)stavPose(Q,this,dt,p.guard>0?1:0);if(k.bue&&this.aim>.01&&!this.act){for(const[n,x,y,z]of BUE(this.sl,this.slip>0?1:0))setQ(T1,n,x,y,z);mix(Q,T1,this.aim,BUEM)}
      if(spin){for(const[n,x,y,z]of SPIN)setQ(T1,n,x,y,z);mix(Q,T1,1,ARMM)}
      if(p.guard>0){if(k.vaern){sample(k.vaern,.4,T1,TP);mix(Q,T1,1,ARMM)}else if(!k.stav&&!k.bue){for(const[n,x,y,z]of VAERN)setQ(T1,n,x,y,z);mix(Q,T1,1,ARMM)}}
      // den nye figur er bygget smallere om hals og hætte: ryggen rettes op, så ansigtet ses under hætten. Armene bliver, hvor de er
      if(this.K.h3){const a=this.act,u=p.dead||a&&/roll|die|jump|dash/.test(a.n)?0:1;this.op=(this.op??1)+(u-(this.op??1))*(1-Math.exp(-dt*14));for(const j of OPRET){const o=j*4;q1.set(Q[o],Q[o+1],Q[o+2],Q[o+3]);const l=Math.hypot(q1.y,q1.w)||1;q3.set(0,q1.y/l,0,q1.w/l);q1.slerp(q3,this.op*(j>=JI.neck?this.K.h3.TAL.hoved:this.K.h3.TAL.ryg));Q[o]=q1.x;Q[o+1]=q1.y;Q[o+2]=q1.z;Q[o+3]=q1.w}}
      else{q1.set(Q[20],Q[21],Q[22],Q[23]);v1.set(1,0,0).applyQuaternion(q1);q3.setFromAxisAngle(v1,-.22);pre(Q,JI.head,q3)}
      if(p.sid)sidPose(Q,P,this);
      if(this.lean>.005||p.roll){q3.setFromEuler(eul.set(this.lean,0,(this.roll||0)*.9));for(let j=0;j<NJ;j++)if(!/foot|toe|shin/.test(J[j]))pre(Q,j,q3)}}},dt);
    this.bn.root.rotation.y=spin?this.spinA:0;this.cloth(dt,true);
    const a=this.act,sl=a&&/_a\d|h_jump/.test(a.n),sv=sl&&a.t<a.d*.62&&(p.big||this.haand(p)==='LR')?'LR':sl&&a.t<a.d*.62?this.haand(p):'';
    for(const s in this.spor){const w=this.w[s],l=this.K.kl||[.3,.95];if(!w)continue;pA.set(0,0,l[0]).applyMatrix4(w.m.matrixWorld);pB.set(-.02,0,l[1]).applyMatrix4(w.m.matrixWorld);this.spor[s].step(!p.dead&&(spin||sv.includes(s)),pA,pB,dt)}
  }
}
/* helten sidder på en bænk (forsiden). Lårene ligger frem, benene er lidt spredte, og underarmene hviler på knæene */
const SID=[['hips',-.05,0,0],['legL',-1.42,.2,0],['legR',-1.5,-.24,0],['shinL',.1,.1,0],['shinR',-.12,-.12,0],['footL',0,.2,0],['footR',0,-.25,0],['toeL',0,.2,0],['toeR',0,-.25,0],['sp1',.12,0,0],['sp2',.2,0,0],['sp3',.26,0,0],['neck',.12,0,0],['head',.04,.22,0]],
  SIDA=[['shoL',.2,0,0],['shoR',.2,0,0],['armL',-.35,0,-1.12],['armR',-.35,0,1.12],['foreL',-1.15,0,-.95],['foreR',-1.15,0,.95],['handL',.35,-.2,-.9],['handR',.35,.2,.9]];
function sidPose(Q,P,f){const v=Math.sin(f.t*1.1)*.018;for(const[n,x,y,z]of SID)setQ(Q,n,x+(/sp|neck/.test(n)?v:0),y+(n==='head'?Math.sin(f.t*.31)*.16:0),z);for(const[n,x,y,z]of SIDA)if(!f.k.stav||!/R$/.test(n))setQ(Q,n,x+v,y,z);P[0]=0;P[1]=-.5;P[2]=0}
const SPIN=[['shoR',0,0,-.1],['shoL',0,0,.1],['armR',0,.25,.12],['armL',0,-.25,-.12],['foreR',0,.1,.1],['foreL',0,-.1,-.1],['handR',0,-1.2,.05],['handL',0,1.2,-.05]];
const VAERN=[['shoR',0,0,0],['shoL',0,0,0],['armR',0,1.15,.35],['armL',0,-1.15,-.35],['foreR',-.6,2.1,0],['foreL',-.6,-2.1,0],['handR',-1.2,1.1,.5],['handL',-1.2,-1.1,-.5]];
function dele(p,k){const g=H.gear,b=k.b+'_',L=[b+'krop',b+'h'+trin(g.h),b+'a'+trin(g.a),b+'g'+trin(g.g),b+'b'+trin(g.b),b+'c'+trin(g.a)];return window.klaeder?window.klaeder(L,k.b):L}
const saet=(b,t)=>[b+'_krop',...'hagbc'].map((x,i)=>i?b+'_'+x+t:x);

/* ---------- Monstre ---------- */
const FJENDE={
  skel:{rim:[.1,.2,.32],s:1.06,idle:'s_idle',run:'s_run',walk:'s_walk',hit:['s_hit2','s_hit'],die:['s_die','s_die2'],slag:[['s_a1',.62],['s_a2',.42]],takt:1.25,stof:['sFL','sFR','sSL','sSR','sBL','sBR','cL','cM','cR'],
    dele(r){const d=['K_krop'],h=r(0);if(h<.38)d.push('K_hjelm');else if(h<.55)d.push('K_horn');else if(h<.78)d.push('K_hue');if(r(1)<.5)d.push('K_skulder');if(r(2)<.35)d.push('K_brynje');if(r(3)<.7)d.push('K_las');if(r(4)<.3&&h<.55)d.push('K_kappe');return d},wr:r=>r(5)<.6?'K_svaerd':'K_oekse',wl:r=>r(6)<.4?'K_skjold':null},
  brute:{rim:[.08,.2,.36],s:1.3,hvile:'vogter',greb:[0,0,0],op:.3,idle:'b_idle',run:'b_walk',hit:['b_hit'],die:['b_die'],slag:[['b_a1',.44]],takt:.95,stof:['sFL','sFR','sSL','sSR','sBL','sBR'],ben:[.13,.1],dele:()=>['V_krop','V_las'],wr:()=>'V_hammer',wl:()=>null},
  cult:{rim:[.3,.18,.5],s:1.08,idle:'h_calm',run:'h_walk',walk:'h_walk',hit:['s_hit2','s_hit'],die:['s_die2','s_die'],slag:[['h_cast',.4]],takt:1.15,stav:1,op:.12,dele(r){const h=r(0);return['C_krop','C_krave',h<.45?'C_maske':'C_oejne',...(h>.72||h<.12?['C_horn']:[])]},wr:()=>'C_stav',wl:()=>null},
  archer:{rim:[.3,.24,.18],s:1.04,idle:'s_idle',run:'s_run',walk:'s_walk',hit:['s_hit2','s_hit'],die:['s_die','s_die2'],slag:[],takt:1.25,bue:1,stof:['sFL','sFR','sSL','sSR','sBL','sBR','cL','cM','cR'],dele(r){const d=['K_krop','K_2kogger',r(0)<.7?'K_hue':'K_hjelm','K_las'];if(r(1)<.35)d.push('K_skulder');return d},wr:()=>null,wl:()=>'K_2bue'},
  wraith:{rim:[.1,.5,.42],s:1.12,idle:'x_idle',run:'x_idle',walk:'x_idle',hit:['s_hit2'],die:['s_die'],slag:[['w_a1',.42]],takt:.5,svaev:.2,op:.2,dele:()=>['G_krop'],wr:()=>'G_le',wl:()=>null},
  golem:{rim:[.5,.18,.05],s:1.32,hvile:'vogter',op:.3,idle:'s_idle',run:'b_walk',hit:['b_hit'],die:['b_die'],slag:[['b_a1',.44]],takt:.8,stof:[],dele:()=>['M_krop'],wr:()=>null,wl:()=>null},
  demon:{rim:[.6,.2,.06],s:1.72,hvile:'vogter',op:.3,idle:'b_idle',run:'b_walk',hit:['b_hit'],die:['b_die'],slag:[['b_a1',.44]],takt:.85,stof:['sFL','sFR','sSL','sSR','sBL','sBR'],dele:()=>['D_krop','D_las'],wr:()=>'D_oekse',wl:()=>null,boss:1},
  boss:{rim:[.35,.22,.7],s:1.72,idle:'h_calm',run:'h_walk',walk:'h_walk',hit:['s_hit2'],die:['s_die2'],slag:[['x_slam',.5]],takt:.8,stav:1,op:.1,dele:()=>['A_krop','A_kappe'],wr:()=>'A_stav',wl:()=>null,boss:1},
  stemme:{rim:[.5,.25,1],s:2.05,idle:'x_idle',run:'x_idle',walk:'x_idle',hit:['s_hit2'],die:['s_die'],slag:[['w_a1',.42]],takt:.5,svaev:.28,op:.2,dele:()=>['G_krop','G_krone'],wr:()=>'G_le',wl:()=>null,boss:1},
  aander:{rim:[.12,.6,.3],s:1.14,idle:'c_idle',run:'h_walk',walk:'h_walk',hit:['s_hit2'],die:['s_die2'],slag:[['h_cast',.4]],takt:1.15,stav:1,op:.12,dele:()=>['C_krop','C_krave','C_maske','C_horn'],wr:()=>'C_stav',wl:()=>null},
  sanger:{rim:[.7,.5,.12],s:1.1,idle:'n_tale',run:'h_walk',walk:'h_walk',hit:['s_hit2'],die:['s_die2'],slag:[['h_raise',.5]],takt:1.15,op:.2,dele:()=>['C_krop','C_krave','C_maske'],wr:()=>null,wl:()=>null},
  vaern:{rim:[.2,.3,.45],s:1.14,idle:'k_block',run:'s_walk',walk:'s_walk',hit:['s_hit2'],die:['s_die','s_die2'],slag:[['s_a1',.62]],takt:1.2,stof:['sFL','sFR','sSL','sSR','sBL','sBR','cL','cM','cR'],dele:()=>['K_krop','K_hjelm','K_brynje','K_skulder','K_las'],wr:()=>'K_svaerd',wl:()=>'K_skjold',vaern:1},
  jager:{rim:[.6,.12,.08],s:1.02,idle:'s_idle',run:'h_run',walk:'s_run',arms:armsBag,hit:['s_hit2'],die:['s_die','s_die2'],slag:[['h_a1',.3],['h_a2',.33]],takt:1.9,stof:['cL','cM','cR'],dele:()=>['K_krop','K_horn','K_kappe'],wr:()=>'K_svaerd',wl:()=>'K_svaerd'},
  byld:{rim:[.6,.22,.05],s:1.32,hvile:'vogter',op:.3,idle:'s_idle',run:'s_run',hit:['b_hit'],die:['b_die'],slag:[['b_a1',.44]],takt:1.7,stof:[],dele:()=>['M_krop'],wr:()=>null,wl:()=>null},
  // akt 2 og 3. Mangler pakken endnu, vises den figur, pak nævner
  druknet:{rim:[.08,.4,.4],s:1.1,pak:'skel',noegle:'Q_tang',idle:'s_idle',run:'s_walk',walk:'s_walk',hit:['s_hit2','s_hit'],die:['s_die','s_die2'],slag:[['s_a1',.62],['s_a2',.42]],takt:1.3,stof:['sFL','sFR','sSL','sSR','sBL','sBR','cL','cM','cR'],dele(r){const h=r(0);return['K_krop','Q_tang',h<.5?'Q_dykker':h<.85?'Q_koral':'K_hue',...(r(3)<.6?['K_las']:[])]},wr:r=>r(5)<.6?'Q_harpun':'K_oekse',wl:()=>null},
  anker:{rim:[.1,.36,.4],s:1.4,pak:'brute',noegle:'Q_vdykker',hvile:'vogter',greb:[0,0,0],op:.3,idle:'b_idle',run:'b_walk',hit:['b_hit'],die:['b_die'],slag:[['b_a1',.44]],takt:.9,stof:['sFL','sFR','sSL','sSR','sBL','sBR'],ben:[.13,.1],dele:()=>['V_krop','V_las','Q_vdykker'],wr:()=>'Q_anker',wl:()=>null},
  sirene:{rim:[.12,.5,.55],s:1.14,pak:'wraith',noegle:'Q_siren',idle:'x_idle',run:'x_idle',walk:'x_idle',hit:['s_hit2'],die:['s_die2'],slag:[['h_raise',.5]],takt:.5,svaev:.16,op:.25,dele:()=>['Q_siren','Q_sirenhaar'],wr:()=>null,wl:()=>null},
  ysra:{rim:[.15,.6,.6],s:1.85,pak:'stemme',noegle:'Q_dronning',idle:'x_idle',run:'x_idle',walk:'x_idle',hit:['s_hit2'],die:['s_die2'],slag:[['w_a1',.42]],takt:.5,svaev:.18,op:.2,dele:()=>['Q_dronning','Q_dronninghaar','Q_krone'],wr:()=>'Q_trefork',wl:()=>null,boss:1},
  isgolem:{rim:[.25,.5,.75],s:1.3,pak:'golem',noegle:'Q_is',hvile:'vogter',op:.3,idle:'s_idle',run:'b_walk',hit:['b_hit'],die:['b_die'],slag:[['b_a1',.44]],takt:.8,stof:[],dele:()=>['M_krop#is','Q_is'],wr:()=>null,wl:()=>null},
  stjerne:{rim:[.3,.4,.9],s:1.12,pak:'cult',noegle:'Q_stjerne',idle:'c_idle',run:'h_walk',walk:'h_walk',hit:['s_hit2'],die:['s_die2'],slag:[['h_cast',.4]],takt:1.15,stav:1,op:.12,dele:()=>['C_krop','C_krave','Q_stjerne'],wr:()=>'C_stav',wl:()=>null},
  lytter:{rim:[.35,.45,1],s:2.05,pak:'stemme',noegle:'Q_lytter',idle:'x_idle',run:'x_idle',walk:'x_idle',hit:['s_hit2'],die:['s_die'],slag:[['h_raise',.55]],takt:.5,svaev:.34,op:.2,dele:()=>['Q_lytter','Q_lytterhorn','Q_lytterglorie'],wr:()=>null,wl:()=>null,boss:1},
  // hjælpere og folk
  weaver:{rim:[.34,.3,.62],s:1.1,idle:'h_idle',run:'h_run',walk:'h_walk',arms:armsBag,hit:['s_hit2'],die:['h_die'],slag:[['h_a1',.3],['h_a2',.33]],takt:TAL.takt,dele:()=>saet('H',1),wr:()=>'V_s1',wl:()=>'V_s1'},
  knight:{rim:[.45,.36,.3],s:1.13,idle:'h_idle',run:'h_run',walk:'h_walk',arms:armsRidder,hit:['s_hit2'],die:['h_die'],slag:[['h_a1',.3],['k_a1',.35]],takt:TAL.takt,dele:()=>saet('R',1),wr:()=>'R_w1',wl:()=>'R_s1'},
  witch:{rim:[.6,.34,.26],s:1.08,idle:'h_calm',run:'h_run',walk:'h_walk',hit:['s_hit2'],die:['h_die'],slag:[['h_cast',.4]],stav:1,takt:TAL.takt,dele:()=>saet('X',1),wr:()=>'X_w1',wl:()=>null},
  binder:{rim:[.07,.2,.14],s:1.12,pak:'witch',noegle:'N_krop',idle:'h_idle',run:'h_run',walk:'h_walk',arms:armsLe,hit:['s_hit2'],die:['h_die'],slag:[['w_a1',.42],['k_a1',.35]],takt:TAL.takt,dele:()=>saet('N',1),wr:()=>'N_w1',wl:()=>null},
  falk:{rim:[.13,.22,.28],s:1.07,pak:'weaver',noegle:'F_krop',idle:'h_calm',run:'h_run',walk:'h_walk',arms:armsBue,hit:['s_hit2'],die:['h_die'],slag:[],bue:1,takt:TAL.takt,dele:()=>saet('F',1),wr:()=>null,wl:()=>'F_w1'}};
const FJN=new Map(Object.entries(FJENDE).map(([k,f])=>[f,k])),HAT=1.06;
const FJ=look=>{const F=FJENDE[look];return F&&F.pak&&!PAKUD.har(F.noegle)?FJENDE[F.pak]:F};
const hovedOp=(Q,P,f)=>{q1.set(Q[20],Q[21],Q[22],Q[23]);v1.set(1,0,0).applyQuaternion(q1);q3.setFromAxisAngle(v1,-(f.F.op??.42));pre(Q,JI.head,q3)};
// buen: venstre arm frem, højre hånd ved kinden, kroppen vendt fra siden
const BUE=(k,s)=>[['sp1',0,-.45,0],['sp2',0,-.85,0],['sp3',0,-1.05,0],['neck',0,-.5,0],['head',0,-.12,0],['shoL',0,-1.2,0],['armL',0,-1.5,-.05],['foreL',0,-1.52,-.03],['handL',-1.57,-1.52,0],['shoR',0,-1.1,0],['armR',0,-.75-.35*k,.05-.1*k],['foreR',0,1.5-.9*(1-k)+s*.8,-.1],['handR',0,1.5,-.1]],BUEM=J.map(n=>/leg|shin|foot|toe|hips/.test(n)?0:1);
class Fjende extends Figur{
  constructor(e,F){const r=i=>{const x=Math.sin((e.seed||0)*91.7+i*47.3)*9871.1;return x-Math.floor(x)};const X=window.M3&&M3.h3(M3.slags(e)),dl=F.dele(r),A=X&&X.F;if(A)F={...F,...A};super({...F,dele:dl,wr:X&&X.vaab!==undefined?X.vaab:F.wr(r),wl:X&&X.vaab!==undefined?null:F.wl(r),...(X?{h3:X,stof:X.stof}:{})});if(X)X.klar(this,e);this.vb=X?M3.vaaben(e):null;if(this.vb)this.greb(e);if(X&&X.hjelm)this.hat(dl.find(n=>/^K_(hjelm|horn|hue)$/.test(n)));this.F=F;this.r=r;if(!F.boss)this.g.scale.multiplyScalar(.95+r(7)*.12);this.ph=r(8);this.hu=0;this.no=0;this.st=1;this.aim=0;this.sl=0;this.t=r(6)*9;if(e.lk&&F.wr(r)&&this.w.L&&F===FJENDE.weaver)this.w.R.m.scale.x=-1;if(e.born>0)this.play('s_up',Math.max(.5,e.born),{fuld:1,ind:.01});this.first=1}
  slut(){this.vmat.dispose()}
  /* de færdige våben hentes første gang, de skal bruges. Til da holder figuren spillets egne */
  greb(e){const v=M3.vaaben(e);this.vb=v;for(const s of['R','L'])if(v&&v[s]){const n=VAABEN.til(v[s],()=>{this.vb={}});if(n){this.arm(s,n);if(s==='R'&&v.L===v.R)this.w.R.m.scale.x=-Math.abs(this.w.R.m.scale.x)}}}
  // hovedtøj på en færdig 3D-figur: samme hjelm som før, sat fast på hovedet
  hat(n){if(!n)return;const m=new T.Mesh(I.decode(n),this.vmat),h=D.rest.head;m.position.set(-h[0]*HAT,-h[1]*HAT+.012,-h[2]*HAT-.012);m.scale.setScalar(HAT);m.castShadow=true;m.frustumCulled=false;this.haeng(this.bn.head,m)}
  styr(e,t,dt){const F=this.F;if(LET.ro(this,e))return;if(this.vb){const v=M3.vaaben(e);if(v&&(v.R!==this.vb.R||v.L!==this.vb.L))this.greb(e)}
    if(e.dead){if(!this.doed){this.doed=1;const n=F.die[this.no=Math.floor(this.r(9)*F.die.length)];this.play(n,clip(n).t*(F.boss?1.3:.8),{hold:1,fuld:1,ind:.05})}}
    else{
      if(this.doed){this.doed=0;this.stop()}
      if(e.falden>0){if(!this.lig){this.lig=1;this.play(F.die[0],.55,{hold:1,fuld:1,ind:.04})}}else if(this.lig){this.lig=0;this.play('s_up',.5,{fuld:1,ind:.05})}
      if(e.wind>0&&!(this.wi>0)){const g=e.boss&&BOSSKLIP[e.klip];if(g||F.slag.length){const[n,i]=g||F.slag[(this.no++)%F.slag.length],w=e.wm||.5,d=w/.55;this.play(n,d,{fuld:e.mv?0:1,map:slagMap(.55,i),ind:.1})}}
      if(e.stag>0&&!(this.sg>0))this.play(F.hit[F.hit.length-1],Math.max(.5,e.stag*1.1),{fuld:1,ind:.04});
      else if(e.hurt>0&&!(this.hu>0)&&!(e.wind>0)&&!this.act&&!e.boss)this.play(F.hit[0],.34,{ind:.04,map:k=>k*.8});
      if(e.wind<=0&&this.wi>0&&e.stag>0)this.stop();if(e.maner&&!this.mn)this.play('c_a1',1.35,{fuld:1});this.mn=!!e.maner;if(e.luft>0&&!this.lu)this.play('h_jump',.34,{fuld:1,ind:.03});this.lu=e.luft>0;if(e.raab!==this.ra){this.ra=e.raab;if(e.raab)this.play('d_raab',1.2,{fuld:1})}}
    if(this.vinger){const v=Math.sin(t*2.6+(e.seed||0)),u=e.dead?-.35:.1*v-.35*e.windK+(e.sw>0?.3:0);this.bn.cL0.rotation.set(0,u*1.4,u*.6);this.bn.cR0.rotation.set(0,-u*1.4,-u*.6)}this.wi=e.wind;this.hu=e.hurt;this.sg=e.stag;
    if(F.bue){this.aim+=((e.wind>0||e.sw>0?1:0)-this.aim)*(1-Math.exp(-dt*(e.wind>0?16:7)));this.sl+=((e.wind>0?Math.min(1,e.windK*1.2):0)-this.sl)*(1-Math.exp(-dt*(e.wind>0?14:40)))}
    this.pose({mv:e.dead?0:e.mv||0,takt:F.takt*(e.mv>.7?1:.8)*(e.slow>0?.55:1),more:e.dead||e.falden>0?null:(Q,P)=>{
      if(F.stav&&!(e.stag>0))stavPose(Q,this,dt,0);if(F.bue&&this.aim>.01){for(const[n,x,y,z]of BUE(this.sl,e.sw>0?1:0))setQ(T1,n,x,y,z);mix(Q,T1,this.aim,BUEM)}else hovedOp(Q,P,this);
      if(F.vaern&&!this.act){sample('k_block',.4,T1,TP);mix(Q,T1,1,ARMM)}
      if(F.svaev){P[1]+=F.svaev+Math.sin(t*2.1+e.seed)*.06;q3.setFromEuler(eul.set(.12+.3*this.mv,0,Math.sin(t*1.3+e.seed)*.06));for(let j=0;j<NJ;j++)pre(Q,j,q3)}}},dt);this.cloth(dt,Math.hypot(e.x-I.hero.x,e.y-I.hero.y)<11);
  }
}
const BOSSKLIP={ring:['h_raise',.55],fan:['h_cast',.4],rain:['h_raise',.55],call:['c_a1',.6],raab:['d_raab',.5],spin:['d_a2',.45]};
/* folk i lejren: står og taler, uden våben */
// ret ryggen op: led for led tages en del af hældningen væk, og drejningen bliver. bag: læn den så meget bagud, når figuren er lavet foroverbøjet
function rank(Q,k,bag=0){for(const j of OPRET){const o=j*4;q1.set(Q[o],Q[o+1],Q[o+2],Q[o+3]);const l=Math.hypot(q1.y,q1.w)||1;q3.set(0,q1.y/l,0,q1.w/l);if(bag)q3.multiply(q2.setFromAxisAngle(ax,-bag));q1.slerp(q3,k);Q[o]=q1.x;Q[o+1]=q1.y;Q[o+2]=q1.z;Q[o+3]=q1.w}}
class Folk extends Figur{
  constructor(n,F){const r=i=>{const x=Math.sin((n.seed||0)*13.7+i*7.3)*971.1;return x-Math.floor(x)};super({...F,arms:null,idle:n.act?'n_tale':'h_calm',dele:F.dele(r),wr:F.stav?F.wr(r):n.hammer&&!F.h3?'V_hammer':null,wl:null});this.F=F;this.st=1;if(F.h3)F.h3.klar(this,n);else if(n.hammer&&this.w.R)this.w.R.m.scale.setScalar(.62);this.t=r(1)*3}
  // gest: [klip, sekunder, hele kroppen]. En ny gest er en ny liste (folkeliv.js)
  styr(e,t,dt){if(e.gest!==this.ge){this.ge=e.gest;if(e.gest)this.play(e.gest[0],e.gest[1],{fuld:e.gest[2]?1:0,ind:.12})}
    this.pose({mv:e.mv||0,takt:e.mv?TAL.takt*.8:1,more:(Q,P)=>{if(this.F.stav)stavPose(Q,this,dt,0);if(this.F.ret)rank(Q,this.F.ret,this.F.bag)}},dt);this.cloth(dt,true)}
}
function lav(e){const k=!e.lk&&e.T&&e.T.ny||e.look||e.k;if(e.pl)return new Helt(e);const s3=window.M3&&M3.til(M3.slags(e));if(s3&&M3.ben8(s3))return new M3.Edderkop(e,s3);const F=FJ(k);if(!F)return null;return e.k==='npc'?new Folk(e,{...F,...window.M3&&M3.person(e)}):new Fjende(e,F)}
/* dele til portrætter og menubilleder */
function dele4(look,t){if(KLASSE[look]&&t!=null)return saet(KL(look).b,t);const F=FJ(look);return F?F.dele(i=>[.3,.9,.9][i]??.5):null}
const udstyr=look=>dele(null,KL(look)||KLASSE.weaver);
return{laant:l=>KL(l)!==KLASSE[l],varm(){new Spor([0,0,0]).g.setDrawRange(0,0)},dele4,udstyr,merge,lav,TAL,Figur,Helt,Fjende,FJENDE,KLASSE,saet,CH,NAMES,J,JI,setQ,pre,clip,get on(){return on},set on(v){on=v},bind(i,d){I=i;D=d;EFTER.bind(i);if(window.HELT3D)HELT3D.bind(i);if(window.M3)M3.bind(i)},V3,clamp,ease,q1,q3,ax,ay,az}
})();
