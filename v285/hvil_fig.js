/* DREADKNELL: sådan ser helten ud, når den hviler sig (reglerne står i hvil.js). Look.js kalder stil() til sidst i stillingen.
   Der er ingen færdige klip til det. Benene er givet som retninger, og hænderne finder selv hen til et punkt (arm()), så det passer til alle fem figurer, selv om de ikke er lige store.
   Alt er i figurens eget rum: x er heltens venstre side, y er op, og z er fremad. Er begge hænder fulde, lægges det i venstre hånd på jorden imens, og det er tilbage i hånden, når helten rejser sig */
window.HVILF=(()=>{
'use strict';
const T=THREE,{J,JI,clamp,ease}=LOOK,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),NJ=J.length;
const PAR={sp1:'hips',sp2:'sp1',sp3:'sp2',neck:'sp3',head:'neck'};for(const s of'LR')Object.assign(PAR,{['sho'+s]:'sp3',['arm'+s]:'sho'+s,['fore'+s]:'arm'+s,['hand'+s]:'fore'+s,['leg'+s]:'hips',['shin'+s]:'leg'+s,['foot'+s]:'shin'+s,['toe'+s]:'foot'+s});
/* tallene. saede: hoftens højde over jorden. ben: retningen af lår og skinneben, [venstre, højre], og fodens drejning.
   knae: det ene knæ oppe. kryds: skrædderstilling. lag: hvor det, der lægges fra venstre hånd, ligger, og hvordan det er drejet */
const SID={saede:.15,
  knae:{L:[[.16,.72,.62],[.02,-.86,.42],[0,.12,0]],R:[[-.72,.06,.7],[.93,-.1,.2],[1.1,.9,.3]]},
  kryds:{L:[[.8,.12,.62],[-.93,-.12,.16],[1.1,-.9,-.3]],R:[[-.8,.12,.62],[.86,-.12,.42],[1.1,.9,.3]]}};
const FORM={
  weaver:{ben:'knae',lag:{p:[-.02,.03,.68],r:[0,1.35,1.57]}},
  knight:{ben:'knae',lag:{p:[.5,.05,-.42],r:[-1.45,.3,0]}},
  witch:{ben:'kryds'},binder:{ben:'kryds'},falk:{ben:'knae',bue:1,lag:{p:[-.5,.05,.3],r:[1.5,0,.25],kun:'klap'}}};
/* hænderne i hver del: hvor de er, hvad våbnet peger mod, og hvor hovedet ser hen. gnid er det stykke af våbnet, kluden går op og ned ad */
const HAEND={
  sid:{R:[-.34,.2,.3],v:[-.12,-.1,1],L:'knae',ryg:.16,hoved:[.02,0]},
  toer:{R:[-.27,.36,.3],v:[.86,.16,.42],L:'gnid',ryg:.3,hoved:[.42,.16]},
  klap:{R:[-.34,.2,.3],v:[-.12,-.1,1],L:'hund',ryg:.2,hoved:[.3,.62]}};
const GNID={weaver:[.1,.34],knight:[.18,.74],witch:[-.18,.34],binder:[-.1,.45],falk:[-.2,.3]};
const qa=new T.Quaternion(),qb=new T.Quaternion(),ma=new T.Matrix4(),mb=new T.Matrix4(),v1=V(),v2=V(),v3=V(),v4=V(),v5=V(),v6=V(),eul=new T.Euler();
const S=new Float32Array(NJ*4),SP=[0,0,0],POS=J.map(()=>V());
const saet=(n,q)=>{const o=JI[n]*4;S[o]=q.x;S[o+1]=q.y;S[o+2]=q.z;S[o+3]=q.w},faa=(n,q)=>{const o=JI[n]*4;return q.set(S[o],S[o+1],S[o+2],S[o+3])},vink=(n,x,y,z)=>saet(n,qa.setFromEuler(eul.set(x,y,z,'YXZ')));
/* drejningen, der fører retningen d0 med forsiden f0 over i d og f */
function vend(d0,f0,d,f,ud){const base=(m,a,b)=>{const x=v5.copy(a).normalize(),z=v6.copy(b).addScaledVector(x,-b.dot(x));if(z.lengthSq()<1e-6)z.set(x.y,x.z,x.x).addScaledVector(x,-(x.y*x.x+x.z*x.y+x.x*x.z));z.normalize();return m.makeBasis(x,V().crossVectors(z,x),z)};
  base(ma,d0,f0);base(mb,d,f);return ud.setFromRotationMatrix(mb.multiply(ma.transpose()))}
/* leddenes steder i S */
function hvilLed(f){const R=f.rest;POS[0].set(R.hips.x+SP[0],R.hips.y+SP[1]*f.hs,R.hips.z+SP[2]);for(let j=1;j<NJ;j++){const n=J[j],p=PAR[n];POS[j].copy(R[n]).sub(R[p]).applyQuaternion(faa(p,qa)).add(POS[JI[p]])}}
const FREM=V(0,0,1);
function ben(f,s,[l,k,fod]){const R=f.rest,a=v1.set(...l).normalize(),b=v2.set(...k).normalize();
  saet('leg'+s,vend(v3.copy(R['shin'+s]).sub(R['leg'+s]),FREM,a,v4.copy(b).multiplyScalar(-1),qb));saet('shin'+s,vend(v3.copy(R['foot'+s]).sub(R['shin'+s]),FREM,b,a,qb));vink('foot'+s,...fod);saet('toe'+s,faa('foot'+s,qb))}
/* armen, så håndleddet når m, og albuen peger mod ud. hvilLed() skal være regnet */
function arm(f,s,m,ud){const R=f.rest,A=POS[JI['arm'+s]],d1=v3.copy(R['fore'+s]).sub(R['arm'+s]),l1=d1.length(),d2=V().copy(R['hand'+s]).sub(R['fore'+s]),l2=d2.length();
  const d=V().copy(m).sub(A),l=clamp(d.length(),Math.abs(l1-l2)+.02,(l1+l2)*.985);d.normalize();const h=V().copy(ud).addScaledVector(d,-ud.dot(d)).normalize(),c=(l1*l1+l*l-l2*l2)/(2*l1*l),a=V().copy(d).multiplyScalar(c).addScaledVector(h,Math.sqrt(Math.max(0,1-c*c))),E=V().copy(A).addScaledVector(a,l1),b=V().copy(A).addScaledVector(d,l).sub(E).normalize();
  saet('arm'+s,vend(d1,FREM,a,b,qb));saet('fore'+s,vend(d2,FREM,b,V().copy(a).multiplyScalar(-1),qb));saet('hand'+s,qb);return V().copy(E).addScaledVector(b,l2)}
/* kluden, helten tørrer af med: et lille krøllet stykke stof i hånden */
let klud=null;function kludNy(f){if(!klud){const g=new T.PlaneGeometry(.17,.15,5,4),n=g.attributes.position.count,p=g.attributes.position,c=new Float32Array(n*3),a=new Uint8Array(n*4);for(let i=0;i<n;i++){const x=p.getX(i),y=p.getY(i);p.setZ(i,.022*Math.sin(x*41+y*17)+.018*Math.cos(y*47)-1.6*(x*x+y*y));const k=.8+.4*Math.sin(i*7.3);c.set([.42*k,.33*k,.23*k],i*3);a.set([240,0,0,0],i*4)}g.setAttribute('color',new T.BufferAttribute(c,3));g.setAttribute('aMat',new T.BufferAttribute(a,4,true));g.computeVertexNormals();klud=g}
  const m=new T.Mesh(klud,f.vmat);m.material.side=T.DoubleSide;m.frustumCulled=false;return m}
const AR=V(-.45,-.3,-.75),AL=V(.6,-.1,-.6),til=V(),bl=V(),mL=V();
function hvilStil(Q,P,f,p,dt){const h=p.hvil,K=FORM[p.look],k=f.hv||0,L=f.hvS||(f.hvS={R:V(),v:V(),L:V(),h:[0,0],ryg:0,ny:1});
  f.hv=clamp(k+(h?dt/HVILR.ned:-dt/HVILR.op),0,1);if(!f.hv){slut(f);f.hvS=null;return}
  const fase=h?h.fase==='klap'&&!h.naer?'sid':h.fase:f.hvF||'sid',H_=HAEND[fase],glid=L.ny?1:1-Math.exp(-dt*5);f.hvF=fase;f.hvT=(f.hvT||0)+dt;const t=f.hvT,aand=Math.sin(t*1.5)*.014;
  // kroppen
  SP[0]=0;SP[2]=0;SP[1]=(SID.saede-f.rest.hips.y)/f.hs;vink('hips',-.08,0,0);const B=SID[K.ben];ben(f,'L',B.L);ben(f,'R',B.R);
  L.ryg+=(H_.ryg-L.ryg)*glid;const se=fase==='sid'?[H_.hoved[0]+.05*Math.sin(t*.7),.45*Math.sin(t*.42)*Math.sin(t*.17+1)]:H_.hoved;for(const i of[0,1])L.h[i]+=(se[i]-L.h[i])*(L.ny?1:1-Math.exp(-dt*3));
  const r=L.ryg+aand,y=L.h[1];vink('sp1',r*.35,y*.08,0);vink('sp2',r*.75,y*.16,0);vink('sp3',r,y*.24,0);vink('neck',r*.7+L.h[0]*.4,y*.6,0);vink('head',L.h[0]*.9+r*.2,y,0);for(const s of'LR')saet('sho'+s,faa('sp3',qb));
  hvilLed(f);
  // højre hånd og det, den holder
  til.set(...H_.R);bl.set(...H_.v).normalize();const gn=fase==='toer'?Math.sin(t*2.6)*.5+.5:0;if(L.ny){L.R.copy(til);L.v.copy(bl)}else{L.R.lerp(til,glid);L.v.lerp(bl,glid).normalize()}
  let w;const N=GNID[p.look],at=N[0]+(N[1]-N[0])*gn;
  if(K.bue&&fase!=='klap'){ // buen ligger over skødet i venstre hånd, og højre hånd stryger strengen
    mL.set(.2,.34,.34);w=arm(f,'L',mL,AL);const u=v1.set(-.93,.2,.3).normalize();qb.setFromUnitVectors(v2.set(0,0,1),u);saet('handL',qb);if(fase==='toer')mL.copy(w).addScaledVector(u,.12+gn*.4).add(v2.set(0,.05,.0));else mL.set(-.36,.36,.34);L.B=1;if(L.ny)L.L.copy(mL);else L.L.lerp(mL,glid);arm(f,'R',L.L,AR)}
  else{if(L.B){L.B=0;L.L.copy(POS[JI.shinL]).add(v2.set(.1,.1,.1))}w=arm(f,'R',L.R,AR);if(!K.bue)saet('handR',vend(v2.set(0,0,1),v3.set(0,1,0),L.v,v4.set(0,1,.25),qb));
    if(fase==='toer')mL.copy(w).addScaledVector(L.v,at).add(v2.set(0,.045,0));else if(fase==='klap'){const c=Math.cos(p.a),s=Math.sin(p.a),q=h&&h.sted||h&&h.hund||{x:p.x+s*.6,y:p.y-c*.6},X=(q.x-p.x)/f.K.s,Y=(q.y-p.y)/f.K.s;mL.set(X*s-Y*c-.06,.4+.02*Math.sin(t*2.2),X*c+Y*s+.02+.13*Math.sin(t*2.2))}
    else mL.copy(K.ben==='knae'?POS[JI.shinL]:v2.copy(POS[JI.shinL]).add(v3.set(-.05,.02,.02))).add(v2.set(.0,.1,-.02));
    if(L.ny)L.L.copy(mL);else L.L.lerp(mL,fase==='toer'||fase==='klap'?1-Math.exp(-dt*11):glid);arm(f,'L',L.L,AL)}
  L.ny=0;
  // ned og op: benene bøjer først, og hoften følger dem, så fødderne ikke går gennem jorden
  const e=ease(f.hv);for(let j=0;j<NJ;j++){const o=j*4;let d=0;for(let m=0;m<4;m++)d+=Q[o+m]*S[o+m];const g=d<0?-e:e;let l=0;for(let m=0;m<4;m++){const v=Q[o+m]*(1-e)+S[o+m]*g;Q[o+m]=v;l+=v*v}l=1/Math.sqrt(l);for(let m=0;m<4;m++)Q[o+m]*=l}for(let i=0;i<3;i++)P[i]+=(SP[i]-P[i])*e;
  hvilTing(f,p,K,h&&f.hv>.55&&(!K.lag||!K.lag.kun||K.lag.kun===fase),h&&fase==='toer'&&f.hv>.8)}
/* det, der lægges på jorden, og kluden */
function hvilTing(f,p,K,ned,med){const w=f.w.L;
  if(ned&&K.lag&&w&&w.m&&f.hvL!==w.m){tilbage(f);const m=w.m;f.hvL=m;f.hvG={b:m.parent,p:m.position.clone(),q:m.quaternion.clone()};f.loesn(m);m.position.set(...K.lag.p);m.quaternion.setFromEuler(eul.set(...K.lag.r,'YXZ'));f.haeng(f.bn.root,m)}
  if(!ned)tilbage(f);const s=K.bue?'R':'L';if(med&&!f.hvK){f.hvK=kludNy(f);f.haeng(f.bn['hand'+s],f.hvK);f.hvK.position.set(s==='L'?.07:-.07,-.03,.0);f.hvK.rotation.set(Math.PI/2,0,0)}else if(!med&&f.hvK){f.loesn(f.hvK);f.hvK=null}}
function tilbage(f){const m=f.hvL;if(!m)return;f.hvL=null;if(!f.w.L||f.w.L.m!==m)return;f.loesn(m);m.position.copy(f.hvG.p);m.quaternion.copy(f.hvG.q);f.haeng(f.hvG.b,m)}
const slut=f=>{tilbage(f);if(f.hvK){f.loesn(f.hvK);f.hvK=null}};
return{stil:hvilStil,SID,FORM,HAEND,GNID}})();
