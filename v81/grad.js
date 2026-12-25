/* DREADFALL: de tre sværhedsgrader Iron, Blood og Bone.
   Man vælger ved at gå gennem en af tre portaler på pladsen under lejren, sidst på den stille vej (rolig.js). Intet vindue: navnet, sværhedsgraden og hvad den betyder står ved portalen.
   H.grad er 'iron', 'blood' eller 'bone'. En helt uden valg (alle fra før v77) spiller Blood, som er præcis det spil, der var før. Valget kan ændres ved vejstenen i lejren.
   Det er noget andet end rejserne i late.js (Første rejse, Mareridt, Askens dom), som lægges oven i. Alle tal står i GRAD. */
const GRAD={
  iron:{n:'Iron',u:'Nem',d:['Fjender slår mildere','og falder hurtigere'],liv:.8,skade:.62,loft:.5,fart:1,slag:1,held:1,erf:1,mor:0,c:[.16,.42,1],tx:'#b9d4f2'},
  blood:{n:'Blood',u:'Mellem',d:['Sådan er spillet tænkt'],liv:1,skade:1,loft:.7,fart:1,slag:1,held:1,erf:1,mor:0,c:[1,.07,.05],tx:'#ff7a6a'},
  bone:{n:'Bone',u:'Svær',d:['Fjender er langt farligere,','men giver bedre bytte'],liv:1.25,skade:1.28,loft:.8,fart:1.05,slag:.93,held:1.35,erf:1.15,mor:.05,c:[.88,.56,.24],tx:'#f1e4bf'}};
const grad=()=>GRAD[H&&!H.laan&&H.grad]||GRAD.blood;
/* pladsen: midten og de tre portaler på en bue, så de står side om side på skærmen, med lyset i ryggen */
const GRADP={x:31.5,y:11,r:5.5,v:{iron:-190,blood:-135,bone:-80},syn:8.5,
  ord:'Tre porte. Vælg selv, hvor ondt det skal gøre.'};

/* ---------- Reglerne ---------- */
/* fjendernes liv og fart. Skaden ganges på dér, hvor helten rammes, så fælder, ild og kæmper følger med */
const foeG=foe;foe=(k,x,y,o)=>{const e=foeG(k,x,y,o),g=grad();if(g!==GRAD.blood){e.hp=e.max=e.max*g.liv;e.spd*=g.fart;if(!e.boss)e.cdm*=g.slag}return e};
const hurtG=hurt;hurt=function(d,...a){return hurtG(d*grad().skade,...a)};
window.slagLoft=()=>grad().loft/GRAD.blood.loft*BAL.slagloft;
const xpG=xpBonus;window.xpBonus=()=>xpG()*grad().erf;
const modsG=floorMods;window.floorMods=(a,f)=>{const o=modsG(a,f);if(a!=='camp'&&a!=='dag'&&a!=='start')o.mor=(o.mor||0)+grad().mor;return o};
const makeG=makeItem;makeItem=(lv,o={})=>{const h=grad().held;return makeG(lv,h>1&&!G.safe&&o.q===undefined?{...o,luck:(o.luck||1)*h}:o)};
function saetGrad(k){if(!GRAD[k]||!H)return;H.grad=k;persist()}

/* ---------- Pladsen ---------- */
/* kaldes af vejStil i rolig.js */
function gradPlads(){const P=GRADP,E=G.earth,paa=v=>({x:P.x+Math.cos(v*Math.PI/180)*P.r,y:P.y+Math.sin(v*Math.PI/180)*P.r});
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const d=Math.hypot(x+.5-P.x,y+.5-P.y);if(d<4.6)E[y*N+x]=d<3.9?.04+R()*.12:.05+R()*.4}
  G.gates=Object.keys(P.v).map(k=>({...paa(P.v[k]),til:'camp',op:1,grad:k,n:GRAD[k].n,c:GRAD[k].c}));
  for(const q of G.gates){for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)E[((q.y|0)+j)*N+(q.x|0)+i]=Math.min(E[((q.y|0)+j)*N+(q.x|0)+i],.1);
    G.lights.push({x:q.x+.9,y:q.y+.9,r:3.6,i:q.grad==='iron'?1:.55,c:q.grad==='iron'?'cold':'warm'})}
  return[-162.5,-107.5].map(v=>{const o=P.r+.35,a=v*Math.PI/180;return[Math.floor(P.x+Math.cos(a)*o)+.5,Math.floor(P.y+Math.sin(a)*o)+.5]})}
const vedPorte=()=>iVej()&&G.gates.length>0&&!!G.gates[0].grad&&dist(GRADP,G.p)<GRADP.syn;
const goalG=goal;goal=function(){goalG();if(!iVej()||!G.p)return;if(vedPorte()){G.goal=['De tre porte','Gå gennem Iron, Blood eller Bone'];G.markers=G.gates.map(q=>({x:q.x,y:q.y}))}else G.markers=[{x:GRADP.x,y:GRADP.y}]};
HOOK.push((t,d)=>{if(!H||H.laan||!iVej())return;if(t==='build')G.porte=0;
  if(t!=='tick'||!G.p)return;const v=vedPorte();if(v!==!!G.vedP){G.vedP=v;goal()}
  if(v&&!G.porte){G.porte=1;later(.4,()=>tale('Stemmen','stemme',GRADP.ord),1)}});
const gaaG=gaa;gaa=function(q){if(!q.grad)return gaaG(q);const g=GRAD[q.grad];saetGrad(q.grad);SFX.lvl();shake=Math.max(shake,8);const r=gaaG(q);later(.6,()=>toast(g.n,'Sværhedsgrad: '+g.u,g.tx),1);return r};
/* den, der falder eller går i lejren fra menuen, før valget er taget, begynder på vejen igen */
const goG=go;go=function(a,f){if(a==='camp'&&H&&!H.laan&&H.intro===3&&!H.grad){a='start';f=2}return goG(a,f)};

/* ---------- Teksten ved portalen. Kaldes af overlay i ui.js ---------- */
window.gradTekst=(q,text,f,W)=>{const g=GRAD[q.grad],d=dist(q,G.p);if(d>12)return;const p=GFX.project(q.x,q.y,4.35),a=clamp((12-d)*.5,0,1),naer=G.gates.every(o=>dist(o,G.p)>=d)&&d<7;let[x,y]=p;y=Math.max(y-(naer?16*g.d.length*f:0),34*f);
  text(g.n,x,y,30,g.tx,a,700);text(g.u,x,y+20*f,19,'#fff',a,700);
  if(naer)g.d.forEach((l,i)=>text(l,x,y+(39+i*16)*f,15,'#f0e6d2',clamp((7-d)*1.2,0,1),600))};

/* ---------- Vejstenen: her kan man skifte ---------- */
const topG=window.wayTop;window.wayTop=()=>`<div class="dif grad" role="group" aria-label="Sværhedsgrad">${Object.keys(GRAD).map(k=>`<button data-grad="${k}" class="${grad()===GRAD[k]?'on':''}">${GRAD[k].n}<small>${GRAD[k].u}</small></button>`).join('')}<span>${grad().d.join(' ')}</span></div>`+(topG?topG():'');
const moreG=window.moreHook;window.moreHook=(b,d)=>{if(d.grad){saetGrad(d.grad);SFX.ui();way();return true}return moreG?moreG(b,d):false};

/* ---------- Portalerne selv: en ramme af jern, en af sort sten med blod i revnerne og en af knogler ---------- */
window.PORTAL=(()=>{
  if(!window.THREE||!THREE.Group||!GFX.inner)return null;
  const T=THREE;const mat={};const geo={},lavet=new Map();
  // L: [geometri, farve, [ru, metal, glød]]
  const saml=L=>{const p=[],n=[],c=[],m=[];for(const[g0,f,q]of L){const g=g0.index?g0.toNonIndexed():g0,a=g.attributes;for(let i=0;i<a.position.count;i++){p.push(a.position.getX(i),a.position.getY(i),a.position.getZ(i));n.push(a.normal.getX(i),a.normal.getY(i),a.normal.getZ(i));const s=.88+.24*Math.abs(Math.sin(a.position.getX(i)*9+a.position.getY(i)*7));c.push(f[0]*s,f[1]*s,f[2]*s);m.push(q[0],q[1],q[2],0)}}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setAttribute('aMat',new T.BufferAttribute(new Uint8Array(m),4,true));return g};
  let fr=7;const r=(a=0,b=1)=>a+(b-a)*(fr=(fr*16807)%2147483647)/2147483647;
  const kant=(w,h,d)=>{const s=new T.Shape(),b=Math.min(w,h)*.1;s.moveTo(-w/2+b,-h/2+b);s.lineTo(w/2-b,-h/2+b);s.lineTo(w/2-b,h/2-b);s.lineTo(-w/2+b,h/2-b);s.closePath();return new T.ExtrudeGeometry(s,{depth:d-2*b,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:1}).translate(0,0,-d/2+b)};
  const klump=(sx,sy,sz,uro=.16,det=1)=>{const g=new T.IcosahedronGeometry(1,det),a=g.attributes.position,q=[r(0,6),r(0,6)];for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i),z=a.getZ(i),h=1+uro*(Math.sin(x*4+q[0])+Math.sin(y*5+z*3+q[1]));a.setXYZ(i,x*h*sx,y*h*sy,z*h*sz)}g.computeVertexNormals();return g};
  // et rør, der bliver tyndere, langs en kurve
  const roer=(pt,r0,r1,seg=18,rad=8,led=0)=>{const k=new T.CatmullRomCurve3(pt.map(q=>new T.Vector3(...q))),g=new T.TubeGeometry(k,seg,1,rad,false),a=g.attributes.position;for(let i=0;i<=seg;i++){const t=i/seg,c=k.getPointAt(t),w=(r0+(r1-r0)*t)*(1+led*Math.pow(Math.abs(Math.cos(t*Math.PI*5)),6));for(let j=0;j<=rad;j++){const o=i*(rad+1)+j;a.setXYZ(o,c.x+(a.getX(o)-c.x)*w,c.y+(a.getY(o)-c.y)*w,c.z+(a.getZ(o)-c.z)*w)}}g.computeVertexNormals();return g};
  // punkter på buen omkring åbningen. t fra 0 (venstre fod) til 1 (højre fod)
  const A=1.2,B=1.35,Y=1.55,bue=(t,ud=0)=>{const lod=.27;if(t<lod){const k=t/lod;return[-A-ud,Y*k,Math.PI/2]}if(t>1-lod){const k=(1-t)/lod;return[A+ud,Y*k,-Math.PI/2]}const v=Math.PI*(1-(t-lod)/(1-2*lod));return[Math.cos(v)*(A+ud),Y+Math.sin(v)*(B+ud),v-Math.PI/2]};
  const STEN=[235,0,0],byg={
    iron(){const a=[.11,.12,.14],b=[.17,.185,.21],j=[95,225,0],k=[70,235,0],gl=[60,0,150],L=[[kant(3.7,.24,1.3).translate(0,.1,0),[.13,.13,.14],STEN]];
      for(const s of[-1,1]){L.push([kant(.62,1.75,.72).translate(s*1.52,1,0),a,j],[kant(.8,.26,.9).translate(s*1.52,.3,0),b,k],[kant(.8,.2,.9).translate(s*1.52,1.8,0),b,k],[kant(.2,1.1,.1).translate(s*1.52,1.05,.38),b,k]);
        for(const y of[.55,1.05,1.55])for(const x of[-.2,.2])L.push([new T.SphereGeometry(.055,6,5).translate(s*1.52+x,y,.38),b,k]);
        L.push([new T.ConeGeometry(.17,.95,4).rotateY(Math.PI/4).rotateZ(-s*.5).translate(s*1.95,2.2,0),b,k])}
      const n=9;for(let i=0;i<n;i++){const v=Math.PI*(1-(i+.5)/n),x=Math.cos(v)*(A+.32),y=Y+.3+Math.sin(v)*(B+.2),w=v-Math.PI/2;L.push([kant(.56,.56,i%2?.62:.74).rotateZ(w).translate(x,y,0),i%2?a:b,i%2?j:k],[new T.SphereGeometry(.07,6,5).translate(x,y,.4),b,k]);if(i%2===0)L.push([new T.ConeGeometry(.13,i===4?1.15:.62,4).translate(0,i===4?.75:.52,0).rotateZ(w).translate(x,y,0),b,k])}
      for(const s of[-1,1])for(let i=0;i<7;i++){const t=i/6;L.push([new T.TorusGeometry(.085,.028,5,8).scale(.75,1.2,1).rotateY(i%2?Math.PI/2:0).translate(s*(1.05-.5*t),2.62-.55*Math.sin(t*1.7)+.32*t,.42),b,k])}
      L.push([new T.TorusGeometry(1,.03,5,30,Math.PI).scale(A-.03,B-.02,1).translate(0,Y+.02,.12),GRAD.iron.c,gl]);return L},
    blood(){const a=[.05,.034,.038],b=[.085,.05,.052],m=[120,30,0],gl=[60,0,255],L=[[klump(2.2,.24,1,.1,2).translate(0,.02,0),a,STEN]];
      for(let i=0;i<27;i++){const t=(i+.5)/27,[x,y,v]=bue(t,.26+r(0,.1)),l=r(.55,.95)*(Math.abs(t-.5)<.06?1.7:1)*(i%3?1:1.35),w=r(.2,.31);L.push([new T.ConeGeometry(w,l*1.5,5).translate(0,l*.42,0).rotateX(r(-.28,.28)).rotateY(r(0,2)).rotateZ(v+r(-.35,.35)).translate(x,y,r(-.16,.16)),i%2?a:b,m],[klump(.31,.31,.36,.13).translate(x,y,r(-.08,.08)),i%2?b:a,m])}
      for(const s of[-1,1]){L.push([klump(.62,.95,.62,.14,2).translate(s*1.62,.55,0),a,m]);for(let i=0;i<3;i++)L.push([new T.ConeGeometry(.2,r(1,1.7),5).rotateZ(-s*r(.35,.9)).translate(s*(1.85+i*.12),r(.5,.9)+i*.25,r(-.3,.3)),b,m])}
      // blod, der løber i revnerne og ned over soklen
      for(let i=0;i<13;i++){const t=(i+.5)/13,[x,y,v]=bue(t,.1),l=r(.25,.5);L.push([new T.BoxGeometry(.05,l,.05).rotateZ(v+Math.PI/2+r(-.6,.6)).translate(x*1.1,y+.08,.36),GRAD.blood.c,gl])}
      for(const x of[-.75,-.2,.35,.9])L.push([new T.SphereGeometry(.09,7,5).scale(1,r(1.6,2.8),.5).translate(x,.08,.86),[.5,.02,.02],[50,0,120]]);return L},
    bone(){const a=[.56,.49,.36],b=[.4,.34,.24],m=[165,0,0],mo=[.025,.02,.018],L=[[klump(2.15,.2,.95,.12,2).translate(0,.02,0),[.2,.165,.12],STEN]];
      // to store stødtænder, der krydser hinanden øverst, og ribben udenom
      for(const s of[-1,1]){L.push([roer([[s*1.45,-.1,.05*s],[s*1.72,.9,.06*s],[s*1.62,2,.08*s],[s*1.02,2.95,.12*s],[-s*.05,3.42,.16*s],[-s*.85,3.75,.2*s]],.3,.035,26,9,.12),a,m]);
        for(let i=0;i<4;i++){const y=.5+i*.55,l=1.05-i*.12;L.push([roer([[s*(1.68-i*.02-(i===3?.12:0)),y,-.1],[s*(2.15),y+.25,-.05],[s*(2.3),y+.25+l*.6,.12],[s*(2.02-i*.05),y+.3+l,.3]],.105,.02,10,6),i%2?a:b,m])}
        L.push([klump(.42,.34,.42,.1,2).translate(s*1.48,.2,.05),b,m]);
        for(let i=0;i<3;i++)L.push([roer([[s*(.75+i*.45),.12,.7+i*.08],[s*(1.05+i*.4),.2,.86],[s*(1.35+i*.35),.12,.68]],.075,.06,6,6,.5),i%2?a:b,m])}
      // hvirvler ned ad buen
      for(let i=0;i<11;i++){const t=.2+.6*(i+.5)/11,[x,y,v]=bue(t,.07);L.push([klump(.15,.12,.2,.08).rotateZ(v).translate(x,y,0),b,m],[new T.ConeGeometry(.06,.26,5).translate(0,.2,0).rotateZ(v).translate(x,y,-.05),a,m])}
      // kraniet øverst
      const K=[[klump(.43,.42,.46,.02,3).translate(0,.14,0),a],[klump(.29,.2,.3,.03,2).translate(0,-.2,.2),a],[klump(.3,.11,.26,.03,2).translate(0,-.46,.16),b],...[-1,1].flatMap(s=>[[klump(.125,.135,.12,.03,2).translate(s*.175,.06,.38),mo],[klump(.1,.075,.14,.03).translate(s*.31,-.08,.26),a],[roer([[s*.36,.32,0],[s*.72,.55,-.02],[s*.86,.98,.05],[s*.68,1.3,.16]],.12,.015,10,7,.08),b]]),[new T.ConeGeometry(.06,.14,3).translate(0,-.1,.5),mo],...[-2,-1,0,1,2].map(i=>[new T.BoxGeometry(.065,.13,.06).translate(i*.082,-.34,.42-Math.abs(i)*.03),[.62,.56,.44]])];
      for(const[g,f]of K)L.push([g.scale(1.25,1.25,1.25).rotateX(.22).translate(0,3.42,.34),f,m]);
      for(const s of[-1,1])L.push([klump(.06,.06,.05).translate(s*.215,3.42,.86),[1,.75,.35],[60,0,255]]);return L}};
  /* fladen i midten: noget, der drejer langsomt indad. Hver har sin egen bevægelse */
  const flade=(k,i)=>new T.ShaderMaterial({uniforms:{uT:GFX.inner.U.uT,uFx:GFX.inner.U.uFx,uC:{value:new T.Vector3(...GRAD[k].c)},uK:{value:0}},transparent:true,depthWrite:false,side:T.DoubleSide,defines:{ART:i},
    vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec2 vU;uniform sampler2D uFx;uniform float uT,uK;uniform vec3 uC;float ns(vec2 p){return texture2D(uFx,p).b;}
      void main(){vec2 u=vU;float d=length(vec2(u.x,u.y<0.?u.y*.62:u.y));float an=atan(u.y,u.x);float t=uT;
      float s=an/6.28318,w=ns(u*.22+t*.02);
      #if ART==0
        float q=ns(vec2(s*2.+d*.55-t*.03,d*.45-t*.045)+w*.12),q2=ns(vec2(s*4.-d*.8+t*.05,d*.8+t*.03));
      #elif ART==1
        float q=ns(vec2(u.x*.42+w*.16,u.y*.16+t*.07)),q2=ns(vec2(u.x*1.1+w*.2,u.y*.3+t*.15));
      #else
        float q=ns(vec2(s*1.+d*.9+t*.03,d*.35+t*.06)+w*.2),q2=ns(u*.5+vec2(t*.03,-t*.09)+w*.25);
      #endif
      float f=smoothstep(.36,.78,q*.72+q2*.42),kant=smoothstep(.45,1.,d),mid=smoothstep(.75,0.,d);
      vec3 c=uC*uC*.03+uC*(f*(.12+.5*kant)+pow(kant,4.)*.7);c+=mix(uC,vec3(1.),.35)*pow(f,3.)*(.12+.4*kant)*(1.+uK);c+=uC*mid*.05*(1.+4.*uK);
      float a=smoothstep(1.03,.95,d)*.97;if(!(dot(c,vec3(1.))<1e3))c=uC;gl_FragColor=vec4(min(c,vec3(3.)),a);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`});
  const aabning=(()=>{const p=[0,0,.0],u=[0,0],ix=[],n=48;for(let i=0;i<=n;i++){const[x,y]=bue(i/n,.12);p.push(x,Math.max(y,.05),0);u.push(x/(A+.12),(y-Y)/(y>Y?B+.12:Y*.62+.0))}p[1]=Y;for(let i=1;i<=n;i++)ix.push(0,i,i+1);ix.push(0,n+1,1);const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(ix);return g})();
  function lav(q){const k=q.grad,g=new T.Group();if(!geo[k]){fr=k.length*977+13;geo[k]=saml(byg[k]())}const st=k==='bone'?0:1,ma=mat[st]||(mat[st]=GFX.inner.charMat([.05,.05,.07],st?{cut:1,stone:1,abyss:1}:{cut:1,abyss:1}));
    const m=new T.Mesh(geo[k],ma);m.castShadow=m.receiveShadow=true;const f=new T.Mesh(aabning,flade(k,['iron','blood','bone'].indexOf(k)));f.renderOrder=3;g.add(m,f);g.position.set(q.x,0,q.y);
    // de ser mod kameraet og drejer en smule ind mod pladsen
    g.rotation.y=Math.PI/4+({iron:.3,bone:-.3}[k]||0);g.f=f;return g}
  return{tegn(G,dt){const vil=G.area==='start'&&G.gates?G.gates.filter(q=>q.grad):[];for(const[q,g]of lavet)if(!vil.includes(q)){g.f.material.dispose();GFX.inner.scene.remove(g);lavet.delete(q)}
    for(const q of vil){let g=lavet.get(q);if(!g){g=lav(q);GFX.inner.scene.add(g);lavet.set(q,g);g.updateMatrixWorld(true)}const u=g.f.material.uniforms.uK,m=clamp(1.7-dist(q,G.p)*.5,0,1);u.value+=(m-u.value)*(1-Math.exp(-(dt||0)*5))}},byg,saml}})();
if(window.PORTAL){const f=GFX.frame;let k=0;GFX.frame=(g,dt,o={})=>{PORTAL.tegn(g,dt);
  // på pladsen trækker kameraet sig lidt tilbage og op mod portalerne, så alle tre og deres tekst kan ses
  const vil=G===g&&G.p&&G.mode!=='title'&&vedPorte()?1:0;k=vil||iVej()?k+(vil-k)*(1-Math.exp(-dt*2.4)):0;if(k>.002&&!o.film){const p=g.p,x=o.fx??p.x,y=o.fz??p.y;o={...o,zoom:(o.zoom||1)*(1-.12*k),fx:x+(GRADP.x-1.5-x)*.45*k,fz:y+(GRADP.y-1.5-y)*.45*k}}
  return f(g,dt,o)}}
