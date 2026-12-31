/* DREADKNELL: ravnens figur (reglerne er i ravn.js). To net af samme fugl, lavet til spillet med Meshy og pakket af tools/look/ravn.py i ravn_fig.js og ravn_fig.webp: en, der sidder, og en med vingerne ude.
   Vingeslaget, nikket og blikket er regnet ud her punkt for punkt, og kun mens fuglen kan ses. Den hentes, når man kommer til lejren og ravnen er åben. Er den ikke hentet, virker posen og mærket alligevel */
window.RAVN3D=(()=>{
'use strict';
const T=THREE,I=()=>GFX.inner,SK=1.75,TAU=Math.PI*2,V3=(...a)=>new T.Vector3(...a);
let F=null,henter=null,g=null,sid=null,flyv=null,pose=null,poseK='',sted=null;
const glid=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
const script=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>{s.remove();no(Error(u))};document.head.append(s)});
const hent=()=>henter||(henter=Promise.all([script('ravn_fig.js').then(async()=>{for(const k of['sid','flyv']){const d=RAVNFIG[k];HELT3D.lag(d,await PAKUD.pust(d),0,['p','no','uv','ix'])}}),I().loadT('ravn_fig.webp',1)]).then(([,t])=>{
  const m=I().patch(new T.MeshStandardMaterial({map:t,roughness:.52,metalness:.12}),{cut:1,ravn:1});m.color.setRGB(1.2,1.1,1.05);   // sorte fjer skal have lidt lys for at kunne ses om natten
  const net=d=>{const q=new T.BufferGeometry(),p=new Float32Array(d.n*3);for(let i=0;i<p.length;i++)p[i]=d.p[i]*d.s;q.setAttribute('position',new T.BufferAttribute(p,3));q.setAttribute('normal',new T.BufferAttribute(d.no,4,true));q.setAttribute('uv',new T.BufferAttribute(d.uv,2,true));q.setIndex(new T.BufferAttribute(d.ix,1));const e=new T.Mesh(q,m);e.castShadow=true;e.frustumCulled=false;e.hvile=p.slice();e.m=d.m;return e};
  g=new T.Group();g.rotation.order='YXZ';sid=net(RAVNFIG.sid);flyv=net(RAVNFIG.flyv);g.add(sid,flyv);F=1}).catch(()=>{henter=null}));
/* siddende: kroppen ånder, og hovedet drejer (kig) og nikker (nik) om halsen */
function sidde(kig,nik,aand){const a=sid.geometry.attributes.position,P=a.array,H=sid.hvile,[hy,hz]=sid.m.hals;for(let i=0;i<P.length;i+=3){let x=H[i],y=H[i+1],z=H[i+2];const w=glid(hy-.1,hy+.08,y+(z-hz)*.35);if(w>0){const n=nik*w,k=kig*w,c=Math.cos(n),s=Math.sin(n),dy=y-hy,dz=z-hz,y1=dy*c-dz*s,z1=dy*s+dz*c,C=Math.cos(k),S=Math.sin(k);y=hy+y1;z=hz+z1*C-x*S;x=x*C+z1*S}else x*=1+aand*glid(.1,.35,y);P[i]=x;P[i+1]=y;P[i+2]=z}a.needsUpdate=true}
/* i luften: vingerne bøjer mere og mere ud mod spidsen, og spidsen kommer lidt efter */
function flyve(f,ud){const a=flyv.geometry.attributes.position,P=a.array,H=flyv.hvile,{skulder:r,spids:R}=flyv.m,v1=Math.sin(f)*ud+.12,v2=Math.sin(f-.9)*ud*.8;for(let i=0;i<P.length;i+=3){const x=H[i],s=x<0?-1:1,d=Math.abs(x)-r;if(d<=0){P[i]=x;P[i+1]=H[i+1]-Math.sin(f)*ud*.05;continue}
  const L=(R-r)*.45,w=glid(0,L*.5,d),v=v1*w,i1=Math.min(d,L),d2=Math.max(0,d-L),u=v+v2*glid(0,L,d2);P[i]=s*(r+Math.cos(v)*i1+Math.cos(u)*d2)-s*H[i+1]*Math.sin(v)*.4;P[i+1]=H[i+1]*Math.cos(v)+Math.sin(v)*i1+Math.sin(u)*d2-Math.sin(f)*ud*.05}a.needsUpdate=true}
/* vejen ind og ud, i forhold til stativet. u går fra 0 (langt væk og højt oppe) til 1 (på bjælken) */
const vej=u=>{const q=1-u;return V3(-8.5*q*q-1.8*q*u,5.6*q*q+1.6*q*u*2,-5.5*q*q+2.4*q*u)};
const nyPose=k=>{if(poseK===k)return;if(pose)I().scene.remove(pose);poseK=k;pose=k?I().tingen(k):null;if(pose){pose.castShadow=true;I().scene.add(pose)}};
let kig=0,kigM=0,kigT=0,nik=0,nikT=2,f=0,slip=null;
function ravnTegn(o,t,dt){if(!F||!sted||!o||o.st==='vaek'&&!(slip&&o.st)){if(g)g.visible=false;nyPose('');return}
  if(g.parent!==I().scene)I().scene.add(g);g.visible=true;const top=RAVNE.h,luften=o.st==='ind'||o.st==='ud';sid.visible=!luften;flyv.visible=luften;const S=SK;g.scale.setScalar(S);
  const foran=Math.PI/4-.42;let naeb;
  if(luften){const u=o.st==='ind'?1-Math.pow(1-Math.min(1,o.t/RAVNE.ind),1.7):1-Math.pow(Math.min(1,o.t/RAVNE.ud),1.6),p=vej(u),n=vej(Math.max(0,Math.min(1,u+.01))),k=vej(Math.max(0,u-.01)),r=n.sub(k).multiplyScalar(o.st==='ind'?1:-1),lander=o.st==='ind'?glid(.8,1,u):glid(.9,1,u),yv=Math.atan2(r.x,r.z);
    let d=foran-yv;d=((d+Math.PI)%TAU+TAU)%TAU-Math.PI;g.position.set(o.x+p.x,top+flyv.m.op*S+p.y,o.y+p.z);g.rotation.set(-.75*lander-Math.atan2(r.y,Math.hypot(r.x,r.z))*.6*(1-lander),yv+d*lander,(1-lander)*.25*Math.sin(u*3));
    f+=dt*(9+lander*13);flyve(f,.5+.35*lander);naeb=V3(...flyv.m.naeb)}
  else{g.position.set(o.x,top,o.y);g.rotation.set(0,foran,0);
    if((kigT-=dt)<0){kigT=.8+Math.random()*2.6;const p=G.p,a=Math.atan2(p.x-o.x,p.y-o.y)-foran,b=Math.atan2(Math.sin(a),Math.cos(a));kigM=Math.random()<.6?Math.max(-1.1,Math.min(1.1,b)):(Math.random()-.5)*1.8}
    if((nikT-=dt)<-.5)nikT=2.5+Math.random()*5;const nm=o.st==='slip'?.55*Math.sin(Math.min(1,o.t*3)*Math.PI):nikT<0?.32*Math.sin(-nikT*TAU):.05;kig+=(kigM-kig)*(1-Math.exp(-dt*11));nik+=(nm-nik)*(1-Math.exp(-dt*18));sidde(kig,nik,.022*Math.sin(t*2.3));
    const[hy,hz]=sid.m.hals,[,by,bz]=sid.m.naeb,dy=by-hy,dz=bz-hz,z1=dy*Math.sin(nik)+dz*Math.cos(nik);naeb=V3(z1*Math.sin(kig),hy+dy*Math.cos(nik)-dz*Math.sin(nik),hz+z1*Math.cos(kig))}
  // posen hænger i næbbet, til den slippes, og falder så ned foran stativet
  const n=o.st==='slip'?o.giv&&o.giv.n:o.st==='ud'?0:o.q&&o.q.n;nyPose(!n?'':n>6?'rkiste':'rpose');if(!pose)return;g.updateMatrixWorld(true);const b=naeb.applyMatrix4(g.matrixWorld),s=(.72+n*.05)*RAVNE.s;pose.scale.setScalar(s);
  if(o.st==='slip'){const q=Math.min(1,o.t/RAVNE.fald),k=Math.max(0,(q-.25)/.75);if(!slip)slip=b.clone();pose.position.set(slip.x+(o.x+.55-slip.x)*k,slip.y+(.3*s-slip.y)*k*k,slip.z+(o.y+.85-slip.z)*k);pose.rotation.set(k*.9,foran,k*.5)}
  else{slip=null;pose.position.copy(b);pose.rotation.set(luften?-.35:0,foran,Math.sin(t*2.6)*.09+(luften?Math.sin(t*7)*.14:0))}}
const l0=window.livTegn;window.livTegn=(X,t)=>{if(l0)l0(X,t);const o=G&&G.area==='camp'&&G.mode!=='title'?G.ravn:null,nu=performance.now(),dt=Math.min(.05,(nu-(ravnTegn.sidst||nu))/1000);ravnTegn.sidst=nu;sted=o;if(o&&!F&&o.st!=='vaek')hent();if(g||o)ravnTegn(o,t,window.RAVNDT||dt);
  if(o&&o.st==='sid'){const p=G.p,v=.55+.15*Math.sin(t*2.2);X.bb.add(o.x+.35,2.3,o.y+.35,1.9,1.6,[1,.72,.3],1,.3*v);X.light(o.x+.9,2.6,o.y+.9,0xffc070,6)}};
HOOK.push(t=>{if(t==='enter'&&G.ravn)hent()});
/* til kragerne i landene (dyr.js): de to net i faste stillinger */
const kopi=m=>m.geometry.attributes.position.array.slice(),former={get sid(){return sid.geometry},get flyv(){return flyv.geometry},get m(){return sid.material},sidde(k,n){sidde(k,n,0);return kopi(sid)},flyve(f,u){flyve(f,u);return kopi(flyv)}};
return{hent,former,get g(){return g},get klar(){return!!F}}})();
