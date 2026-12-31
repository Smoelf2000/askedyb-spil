/* DREADKNELL del 2: det, der gør Vragkysten og De sorte marker helt anderledes end de ti gamle lande, både at se på, høre og spille i.
   VRAGKYSTEN er havbund, ikke strand: sort, vådt slik med pytter, der spejler en himmel, hvor solen aldrig kommer helt ned. Når klokken har slået, dækker havet det hele med en håndsbred vand (NATUR.kyst):
     fjenderne vader tungt, Vragmanden mister sin skal, og når vandet går, ligger der noget tilbage, som man kan samle op.
   DE SORTE MARKER er pløjet jord og vissent korn i lygteskær (før var det Nattens have, og område-id'et er stadig have): kornet lægger sig ned om helten, og larm løber ud over jorden som en ring (NATUR.have). Går man stille, sover alt tættere på, og det første slag på en, der sover, er stort.
     Står man helt stille, glimter der et spor af kerner hen mod det nærmeste, man ikke har fundet.
   GULVEGEN er de to slags jord, skrevet ind i gulvets program i gfx.js (temaets egen: 1 er kysten, 2 er markerne, 3 er Galgebakken i galge.js). Tingene er lavet i koden. Musikken er mus_vragkyst.mp3 og mus_nathave.mp3 (CC0), og de tages ud af iPhone-udgaverne sammen med filen.
   Prøves i tools/t-del2natur.js. */
const NATUR={
  kyst:{slow:.35,skal:15,rest:{n:4,r:[3.5,9],l:26,naa:.95,xp:.003},hval:[16,34]},        // slow: så længe varer det tunge ved, når vandet er gået. skal: så langt væk mister Vragmanden sin skal. hval: sekunder mellem kaldene langt ude
  have:{ro:.9,frist:.7,mul:2.4,stun:.7,spor:{t:1.4,l:6,hver:9,skridt:[5,70],lang:15}},   // ro: så længe skal man have været stille. frist: og så længe gælder det, efter at slaget er begyndt
  ring:{v:9,hver:.42}};
Object.assign(LOOT,{nat_rest:[{gold:[3,6,.7]},{p:.05,gem:0}]});
Object.assign(STYKKE,{vragkyst:{l:66.45,v:1.1},nathave:{l:93.75,v:.6}});
TAKT.vragkyst={p:1.0378,o:4.853,n:2};   // trommerne i kampene følger sangens takt (musik.js)

/* ---------- Jorden ----------
   farve kører, når jordens egen farve er regnet ud (diffuseColor, pn er normalen, eK er 1 på jord og 0 på vejens sten). lys kører til sidst (outgoingLight, Vw er vejen til kameraet) */
window.GULVEGEN={
  top:`float eg_p=0.,eg_k=0.,eg_m=.5;vec3 eg_c=vec3(0.);float eg_n(vec2 p){return texture2D(uFx,p).b;}
`,
  farve:`if(uEgen>.5){float l=dot(jc,vec3(.33));
      if(uEgen<1.5){float v=eg_n(vWP.xz*.034)*.65+eg_n(vWP.xz*.117+.2)*.39,g=.62-uEgK*.3,k=smoothstep(g,g+.035,v-(1.-eK)*.05);eg_p=k;eg_k=smoothstep(.055,.0,abs(v-(1.-eK)*.05-g+.012));
        vec3 slik=mix(vec3(.026,.032,.042),vec3(.07,.068,.072),smoothstep(.25,.8,l))*(.7+.6*a.b);slik=mix(slik,vec3(.12,.105,.1)*(.4+l),(1.-eK)*.55);
        slik=mix(slik,vec3(.055,.085,.06),smoothstep(.6,.8,eg_n(vWP.xz*.083+.5))*.7);diffuseColor.rgb=mix(slik,vec3(.012,.018,.026),k*.94);pn=mix(pn,vec3(.5,.5,.5),k*.93);eK=1.;}
      else if(uEgen<2.5){vec3 gs=texture2D(map,vMapUv).rgb*diffuse,js=jc*diffuse*(.7+.7*a.b);float n1=eg_n(vWP.xz*.05)*.6+eg_n(vWP.xz*.17+.3)*.4,n2=eg_n(vWP.xz*.5+.1),mk=smoothstep(.8,.97,texture2D(uD,vWP.xz/(float(textureSize(uD,0).x)/6.)).b);
        vec3 mu=js*vec3(.62,.56,.5)*(.72+.45*(.5+.5*sin((vWP.x*.96-vWP.z*.28)*4.6+n2*2.))),st=js*vec3(.95,.84,.72);vec3 ud=mix(st,mu,mk);
        ud=mix(ud,vec3(.17,.125,.06)*(.5+l*1.2),smoothstep(.56,.68,eg_n(vWP.xz*.9)*.6+n1*.4)*(.3+.3*mk));ud=mix(gs*vec3(.8,.76,.7),ud,eK);diffuseColor.rgb=ud*1.05;eK=1.;}}`,
  lys:`if(uEgen>.5){float sk=mix(1.,L.a,inside);
      if(uEgen<1.5){if(eg_p+eg_k>.01){vec2 q=vWP.xz*.021-Vw.xz*.12+vec2(uT*.0035,uT*.0016),bo=(vec2(eg_n(vWP.xz*.31+uT*vec2(.02,.013)),eg_n(vWP.xz*.29+.5-uT*vec2(.017,.02)))-.5)*(.012+.03*uEgK);
          float s1=eg_n(q+bo),s2=eg_n(q*2.7+bo*2.+.3),sky=smoothstep(.25,.75,s1*.7+s2*.34),fr=.42+.58*pow(1.-max(Vw.y,0.),2.);
          vec3 him=mix(vec3(.24,.17,.11),vec3(.8,.5,.2),smoothstep(.35,.8,s2*.5+s1*.5));him=mix(him,vec3(.045,.12,.125),sky*.92);
          outgoingLight+=him*eg_p*fr*(.55+.45*sk)*uAmb*vec3(4.6,6.4,8.);
          float sm=eg_n(vWP.xz*.9+uT*.05);outgoingLight+=vec3(.6,.56,.54)*eg_k*smoothstep(.35,.7,sm)*(.1+.75*uEgK);
          if(uEgK>.01){float w=eg_n(vec2(vWP.x*.11-uT*.16,vWP.z*.3+uT*.03)+bo*3.),w2=eg_n(vWP.xz*.6-uT*vec2(.2,.05));outgoingLight+=vec3(.5,.6,.6)*smoothstep(.62,.8,w*.75+w2*.32)*eg_p*uEgK*.5;}}}
      else{float ri=0.,rk=0.;for(int i=0;i<4;i++){vec4 r=uEgR[i];if(r.z<=0.)continue;float dr=length(vWP.xz-r.xy)-r.z,b=smoothstep(-1.4,-.05,dr)*smoothstep(.3,.0,dr);ri+=b*min(r.w,1.);rk+=b*max(r.w-1.,0.);}
          outgoingLight+=(vec3(.55,.5,.4)*ri*.16+vec3(1.3,.8,.3)*rk*.4)*(.4+eg_n(vWP.xz*.6));}}`};

del2Med(()=>{
  /* ---------- Vragkysten: slik, pytter og en lav, rød sol ---------- */
  Object.assign(THEMES.vragkyst,{egen:1,fog:[.075,.062,.05],warm:[.85,.45,.18],amb:[.096,.092,.09],floor:[.5,.5,.52],wall:[.5,.5,.56],fall:[.42,.38,.3],mote:[[1,.6,.35],[.7,.75,.8]],taage:.9,vaad:.85,kold:[.2,.5,.6]});
  /* ---------- De sorte marker: pløjet jord, vissent korn og lygter ---------- */
  Object.assign(THEMES.have,{egen:2,fog:[.06,.064,.068],warm:[1,.52,.22],amb:[.29,.295,.31],floor:[.95,.93,.9],wall:[.9,.9,.9],figur:[.2,.19,.19,.32],fall:[.35,.3,.22],mote:[[.5,.4,.22],[.35,.35,.36]],taage:.6,vaad:.35,kold:[1,.6,.28]});
  for(const k of['bedet','lygtekaelder'])Object.assign(THEMES[k],{egen:2,fog:[.05,.042,.034],warm:[1,.55,.24],amb:[.19,.175,.16],floor:[.88,.84,.78],wall:[.82,.76,.68],fall:[.4,.3,.18],mote:[[.6,.45,.22],[.4,.36,.3]],vaad:.2,kold:[1,.6,.28]});
  if(window.VERDEN3D){VERDEN3D.SAET.have={g:'sten',j:'jord',m:'mur',mos:.15,mosC:[.07,.07,.04]};for(const k of['bedet','lygtekaelder'])VERDEN3D.SAET[k]={g:'sten',j:'jord',m:'mur',mos:.3,mosC:[.07,.065,.04]}}
});
/* lyset i de to lande. Dag og nat går stadig, men kun som en skygge af det: på kysten står solen altid lavt, og over markerne er det altid ved at blive mørkt */
const NATLYS={vragkyst:{amb:[2.35,1.9,1.45],fog:[1.45,1.15,.95],warm:.9,maane:[1.5,.8,.5,2.2],taage:1,luft:[.15,.1,.055,.42],sol:[-9,6.5,-3.5],himmel:[.3,.17,.09,.6],pletter:.35},
  have:{amb:[1.35,1.33,1.3],fog:[1,1,1],warm:1,maane:[.82,.88,1,1.5],taage:.9,luft:[.05,.052,.056,.4],sol:[-6,12,-3],himmel:[.1,.105,.115,.5],pletter:.5}};
if(typeof lysMaal==='function'){const m0=lysMaal;lysMaal=function(){const M=m0(),K=del2()&&NATLYS[G.area];if(!K)return M;const F=DOGN.faser,n=fase(),v=n==='nat'?.72:n==='skumring'?.88:n==='morgen'?.94:1,D=vejrD();
  return{...M,amb:K.amb.map(x=>x*v*(D.amb||1)),fog:K.fog.map(x=>x*(D.fog||1)),warm:K.warm,maane:K.maane.map((x,i)=>i===3?x*v*(D.maane||1):x),taage:K.taage*(D.taage||1)*(G.theme.taage||1),luft:K.luft,sol:K.sol,himmel:K.himmel,pletter:K.pletter}}}

/* ---------- Tingene ----------
   Bygget første gang, en testhelt til del 2 starter. saml: dele i hver sin farve, [form, farve, [ruhed, metal, glød, viger]]. viger over 128 betyder, at delen ikke tegnes, når den skjuler helten */
const NATTING=(()=>{const T=window.THREE,TA=Math.PI*2;if(!T)return{FORM:{},lav(){}};let q=77;const r=(a=0,b=1)=>a+(b-a)*(q=(q*16807)%2147483647)/2147483647,V=(...a)=>new T.Vector3(...a),M=(v=0,k=0)=>[225,0,v,k],GL=(v,k=0)=>[90,0,v,k];
  function saml(P){const p=[],n=[],c=[],a=[];for(let[g,f,m=M()]of P){if(g.index)g=g.toNonIndexed();if(!g.attributes.normal)g.computeVertexNormals();for(const v of g.attributes.position.array)p.push(v);for(const v of g.attributes.normal.array)n.push(v);for(let i=0;i<g.attributes.position.count;i++){c.push(...f);a.push(...m)}}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setAttribute('aMat',new T.BufferAttribute(new Uint8Array(a),4,true));g.computeBoundingSphere();return g}
  const roer=(a,b,r0,r1,n=6)=>{const A=V(...a),d=V(...b).sub(A),l=d.length()||.01,g=new T.CylinderGeometry(r1,r0,l,n).translate(0,l/2,0);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize()));return g.translate(...a)};
  const kugle=(s,x,y,z,a=1,b=1,c=1,n=8)=>new T.SphereGeometry(s,n,Math.max(4,n-2)).scale(a,b,c).translate(x,y,z);
  /* firkanter, der ses fra begge sider */
  const flade=Q=>{const p=[];for(const[a,b,c,d]of Q)p.push(...a,...b,...c,...a,...c,...d,...a,...c,...b,...a,...d,...c);const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.computeVertexNormals();return g};
  /* en krum bjælke gennem punkterne f(0) til f(1) */
  const bue=(f,n,r0,r1,farve,m,k=6)=>{const P=[];for(let i=0;i<n;i++)P.push([roer(f(i/n),f((i+1)/n),r0+(r1-r0)*i/n,r0+(r1-r0)*(i+1)/n,k),typeof farve==='function'?farve(i):farve,m]);return P};
  function stjerne(P,x,z,s,f,v){for(let i=0;i<5;i++){const a=v+i*TA/5;P.push([roer([x,.05*s,z],[x+Math.cos(a)*.34*s,.03*s,z+Math.sin(a)*.34*s],.085*s,.025*s,5),f,M(12)])}}
  const kasse=(w,h,d,x,y,z)=>new T.BoxGeometry(w,h,d).translate(x,y,z),drej=(L,n=12)=>new T.LatheGeometry(L.map(q=>new T.Vector2(...q)),n),BR=[95,170,0,0];
  const SO={trae:[.105,.075,.05],trae2:[.07,.052,.038],reb:[.2,.165,.11],jern:[.045,.04,.038],sort:[.015,.013,.012],bronze:[.42,.27,.1],toej:[.17,.115,.075],toej2:[.12,.085,.06],korn:[[.23,.165,.075],[.17,.12,.055],[.115,.085,.045],[.28,.21,.1]]};
  const klok=h=>drej([[.001,h],[h*.35,h*.95],[h*.5,h*.7],[h*.56,h*.35],[h*.78,h*.08],[h*.84,0],[h*.7,.02]],10);
  /* lag: 0 står, 1 er slået ned */
  function korn(n,H_,lag){const p=[],no=[],c=[],K=[.7071,0,.7071],S=[.7071,0,-.7071],tri=(A,B,C,fa,fb,fc)=>{const u=[B[0]-A[0],B[1]-A[1],B[2]-A[2]],v=[C[0]-A[0],C[1]-A[1],C[2]-A[2]],N_=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],f=N_[0]*K[0]+N_[1]*1.07+N_[2]*K[2];const L=f<0?[[A,fa],[C,fc],[B,fb]]:[[A,fa],[B,fb],[C,fc]],t=r(-.25,.25);for(const[q,g]of L){p.push(...q);c.push(...g);no.push(.36+t,.82,.36-t)}},til=(a,d,w)=>[a[0]+S[0]*d,a[1]+w,a[2]+S[2]*d];
    for(let i=0;i<n;i++){const x=(i%5-2)*.33+r(-.17,.17),z=(Math.floor(i/5)-(n/5-1)/2)*.36+r(-.17,.17),h=H_*r(.76,1.14),a=r(0,TA),bo=(lag?r(.7,1.25):r(.06,.3))*Math.min(1,H_),F=SO.korn[i%4],f=t=>[x+Math.cos(a)*bo*t*t,h*t*(1-lag*.7*t),z+Math.sin(a)*bo*t*t],m=k=>F.map(v=>v*k),A=f(0),B=f(.55),C=f(1),w=.024,q0=m(.3),q1=m(.8),q2=m(1.15);
      tri(til(A,-w,0),til(A,w,0),til(B,w*.8,0),q0,q0,q1);tri(til(A,-w,0),til(B,w*.8,0),til(B,-w*.8,0),q0,q1,q1);if(H_<.5)continue;tri(til(B,-w*.8,0),til(B,w*.8,0),C,q1,q1,q2);
      const T1=[C[0]+Math.cos(a)*.05,C[1]+.3-lag*.15,C[2]+Math.sin(a)*.05],M1=til([(C[0]*3+T1[0]*2)/5,(C[1]*3+T1[1]*2)/5,(C[2]*3+T1[2]*2)/5],.036,0),M2=til([(C[0]*3+T1[0]*2)/5,(C[1]*3+T1[1]*2)/5,(C[2]*3+T1[2]*2)/5],-.036,0);tri(C,M1,T1,q2,m(1.7),m(1.5));tri(C,T1,M2,m(.9),m(1.3),m(1));
      for(let k=0;k<2;k++){const b=f(.3+k*.27+r(-.05,.05)),u=(i+k)%2?1:-1,L=r(.26,.46),g=SO.korn[(i+k+1)%4],dz=r(-.12,.12),Mi=til([b[0]+dz,b[1],b[2]+dz],u*L*.5,.15),Ti=til([b[0]+dz*2,b[1],b[2]+dz*2],u*L,-.02);tri(b,[Mi[0],Mi[1]+.02,Mi[2]],Ti,g.map(v=>v*.5),g.map(v=>v*.95),g.map(v=>v*.75));tri(b,Ti,[Mi[0],Mi[1]-.02,Mi[2]],g.map(v=>v*.5),g.map(v=>v*.75),g.map(v=>v*.7))}}
    const N_=p.length/3,g=new T.BufferGeometry(),m=new Uint8Array(N_*4);for(let i=0;i<N_;i++)m.set([225,0,0,77],i*4);g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(no,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setAttribute('aMat',new T.BufferAttribute(m,4,true));g.computeBoundingSphere();return g}
  /* dele til et fugleskræmsel, der vender mod +z og læner sig lidt tilbage, så man ser ansigtet ovenfra */
  function skraem(gl){const P=[],F=SO.toej,F2=SO.toej2,klud=(y,w,h,c,n)=>{for(let i=0;i<n;i++){const a=i/n*TA,b=(i+1)/n*TA,l=h*(.7+.45*r()),q=(u,t,R)=>[Math.cos(u)*R*w,y-t,Math.sin(u)*R*w*.7];P.push([flade([[q(a,0,.55),q(b,0,.55),q(b,l*.95,1),q((a+b)/2+.1,l,1.02)]]),c.map(v=>v*(i%2?1:.75))])}};
    P.push([roer([0,0,0],[.04,2.5,0],.075,.06,6),SO.trae],[roer([-1.25,2,0],[1.3,2.14,0],.05,.045,6),SO.trae],[drej([[.3,2.12],[.36,1.8],[.33,1.45],[.42,1]],9).scale(1,1,.7),F]);klud(1.5,.56,.95,F2,10);klud(2.16,.5,.42,F,8);
    for(const u of[-1,1]){P.push([roer([u*.25,2.02,0],[u*.95,2.06,0],.17,.2,7),F]);for(let i=0;i<5;i++){const x=u*(.45+i*.13);P.push([flade([[[x-.08,2,.1],[x+.08,2,.1],[x+.05,1.95-r(.3,.75),.14],[x-.04,1.95-r(.3,.75),.12]]]),i%2?F:F2])}for(let i=0;i<7;i++)P.push([roer([u,2.06,0],[u*(1.3+r(0,.2)),2.06+r(-.3,.22),r(-.2,.2)],.017,.006,3),SO.korn[3]])}
    P.push([kugle(.27,.03,2.5,.04,.95,1.12,.95,10),[.3,.225,.14]],[new T.TorusGeometry(.2,.035,4,12).rotateX(Math.PI/2).translate(.02,2.24,.02),SO.korn[3]],[new T.CylinderGeometry(.42,.47,.04,14).rotateZ(.1).translate(.03,2.7,-.04),[.06,.048,.038]],[new T.ConeGeometry(.25,.6,10).rotateZ(.25).translate(-.05,2.98,-.07),[.07,.055,.042]],[kasse(.2,.03,.03,.03,2.36,.27),SO.sort]);
    for(const u of[-1,1])P.push([kugle(.052,.03+u*.1,2.53,.27,1,.75,.6,6),gl?[1,.5,.12]:SO.sort,gl?GL(230):M()]);for(const q of P)q[0].rotateX(-.3);return P}
  const FORM={
    /* tang, der står op og bøjer med en strøm, som ikke er der mere */
    na_tang(){const P=[],F=[[.1,.085,.022],[.15,.11,.03],[.075,.08,.028]];for(let i=0;i<6;i++){const x=r(-.45,.45),z=r(-.45,.45),h=r(2.3,4.4),ud=r(.7,1.3),s=r(0,6),f=t=>[x+ud*t*t+Math.sin(t*7+s)*.1,h*(t-.12*t*t),z+Math.sin(t*5+s)*.16+ud*.25*t*t];P.push(...bue(f,7,.035,.014,F[i%3],M(6,255),4));
      for(let k=1;k<9;k++){const t=k/9,a=f(t),v=s+k*2.4,l=r(.45,.8)*(1-t*.35),d=[Math.cos(v)*l*.7+.3,-.12-l*.25,Math.sin(v)*l*.7],b=[a[0]+d[0]*.5,a[1]+.1,a[2]+d[2]*.5],c=[a[0]+d[0],a[1]+d[1],a[2]+d[2]],w=.075;P.push([flade([[a,[b[0]-w,b[1],b[2]+w],[c[0],c[1],c[2]],[b[0]+w,b[1]-.02,b[2]-w]]]),F[(i+k)%3].map(v=>v*1.35),M(10,255)]);if(k%3===0)P.push([kugle(.055,...a,1,1.4,1,5),[.26,.19,.05],M(30,255)])}}return saml(P)},
    /* en sten, der har stået under vand i hundrede år: rur, søstjerner og en krans af tang */
    na_rur(){const P=[[kugle(.62,0,.24,0,1.15,.8,1,7),[.06,.062,.072]],[kugle(.4,.5,.14,.22,1,.8,1,6),[.052,.056,.066]],[kugle(.3,-.42,.1,.34,1,.8,1,6),[.07,.068,.075]]];for(let i=0;i<22;i++){const a=r(0,TA),u=r(.15,.95),x=Math.cos(a)*.66*Math.sin(u*1.4),z=Math.sin(a)*.58*Math.sin(u*1.4),y=.24+.48*Math.cos(u*1.4),s=r(.045,.1);P.push([new T.CylinderGeometry(s*.45,s,s*1.2,6).translate(x,y,z),i%4?[.42,.39,.35]:[.55,.5,.44]])}
      stjerne(P,.62,.5,.8,[.72,.2,.06],1);for(let i=0;i<5;i++){const a=i*1.3,x=Math.cos(a)*.62,z=Math.sin(a)*.55;P.push([flade([[[x,.2,z],[x*1.3-.05,.06,z*1.3+.05],[x*1.75,.02,z*1.7],[x*1.3+.06,.05,z*1.3-.06]]]),[.1,.09,.025],M(8)])}return saml(P)},
    /* det, der ligger spredt på bunden */
    na_smaat(){const P=[];stjerne(P,0,0,1,[.78,.24,.07],.4);stjerne(P,.75,-.4,.6,[.55,.14,.22],1.2);for(let i=0;i<7;i++){const a=i*2.4,d=.35+.09*i,x=Math.cos(a)*d,z=Math.sin(a)*d,s=r(.05,.1);P.push([kugle(s,x,.03,z,1.3,.5,1,6),i%2?[.6,.54,.47]:[.34,.27,.3]])}return saml(P)},
    /* en strandet gople. Den lyser endnu */
    na_gople(){const P=[[new T.SphereGeometry(.62,14,7,0,TA,0,1.45).scale(1,.62,1),[.3,.42,.55],GL(26)],[new T.SphereGeometry(.34,10,6,0,TA,0,1.5).scale(1,.7,1).translate(0,.03,0),[.95,.42,.45],GL(90)]];for(let i=0;i<9;i++){const a=i/9*TA+r(-.2,.2),l=r(.9,1.6),w=r(-.5,.5);P.push(...bue(t=>[Math.cos(a+w*t*t)*(.5+l*t),.05,Math.sin(a+w*t*t)*(.5+l*t)],4,.035,.008,[.42,.36,.52],GL(22),4))}return saml(P)},
    /* rygraden af noget stort */
    na_rygrad(){const P=[],B=[.5,.46,.4],f=t=>[(t-.5)*6.4,.42+Math.sin(t*3)*.3,Math.sin(t*2.6)*.5];for(let i=0;i<15;i++){const t=i/14,a=f(t),s=.24*(1-Math.abs(t-.35)*.9);P.push([kugle(s,...a,.75,1,1,6),B],[roer(a,[a[0]-.12,a[1]+s*2.3,a[2]],s*.3,.02,4),B]);if(i>1&&i<11)for(const u of[-1,1]){const l=1.5*Math.sin((i-1)/10*Math.PI)+.35;P.push(...bue(k=>[a[0]-.15*k,a[1]+Math.sin(k*2.4)*l*.62*(k<.99?1:.9)-k*k*.35,a[2]+u*Math.sin(k*1.9)*l],5,.06,.025,B.map(v=>v*.86),M(0,200),4))}}
      P.push([kugle(.52,-3.75,.5,.1,1.5,.8,.8,8),B],[roer([-4.1,.35,.1],[-5.3,.18,.05],.24,.04,6),B]);return saml(P)},
    /* et skibs spanter, der stadig står: en port, man går igennem. Fødderne står 3 felter fra midten */
    na_spant(){const P=[],F=[[.1,.075,.055],[.075,.058,.045],[.13,.1,.07]];for(let i=0;i<4;i++)for(const u of[-1,1]){const z=(i-1.5)*1.25,h=5.2-Math.abs(i-1.2)*.55,br=i===2&&u>0?.62:1;P.push(...bue(t=>{const k=t*br;return[u*(3.1+.75*Math.sin(k*2.2)-k*k*1.7),h*Math.sin(k*1.45)-.1,z]},7,.21,.11,F[(i+(u>0))%3],M(0,k255(i)),5))}
      for(const u of[-1,1])for(const[t,n]of[[.32,1],[.6,0]]){const x=u*(3.1+.75*Math.sin(t*2.2)-t*t*1.7),y=5*Math.sin(t*1.45);P.push([new T.BoxGeometry(.09,.42,n?4.4:3).translate(x+u*.14,y,n?0:-.6),F[n],M(0,220)])}
      for(let i=0;i<8;i++){const u=i%2?1:-1,x=u*(2.5+r(0,1)),z=r(-2,2),y=4-r(0,1.2);P.push([flade([[[x,y,z],[x+.12,y-.1,z+.05],[x+.1,y-r(.8,1.7),z+.1],[x-.03,y-.7,z]]]),[.1,.09,.03],M(6,255)])}return saml(P)},
    /* et skrog vendt på hovedet: sådan bor man herude */
    na_hytte(){const P=[],F=[[.12,.085,.055],[.095,.068,.045],[.145,.105,.07],[.08,.075,.05]],pt=(u,v)=>{const b=1.35*Math.sqrt(Math.max(0,1-Math.pow(Math.abs(v),2.6)));return[Math.cos(u)*b,Math.sin(u)*b*1.12,v*2.3]};for(let j=0;j<12;j++)for(let i=0;i<9;i++){const u0=i/9*Math.PI,u1=(i+1)/9*Math.PI-.03,v0=j/6-1,v1=(j+1)/6-1;if(j>9&&i>1&&i<7)continue;P.push([flade([[pt(u0,v0),pt(u1,v0),pt(u1,v1),pt(u0,v1)]]),F[(i*3+j)%4].map(v=>v*r(.85,1.15)),M(0,190)])}
      P.push([new T.BoxGeometry(.16,.2,4.3).translate(0,1.52,0),[.07,.052,.04],M(0,190)],[flade([[[-.55,1.1,1.6],[.55,1.1,1.6],[.6,0,1.72],[-.6,0,1.72]]]),[.3,.19,.09],GL(70)]);return saml(P)},
    /* skrogstykket på vragmandens ryg, og ankeret på kravlerens */
    na_skal(){const P=[],F=[[.17,.12,.08],[.12,.088,.06],[.2,.15,.1]],pt=(u,v)=>[Math.cos(u)*.62*(1-v*v*.5),v*.95,-Math.sin(u)*.42*(1-v*v*.35)];for(let j=0;j<5;j++)for(let i=0;i<6;i++){if(j===4&&i%3===1)continue;P.push([flade([[pt(i/6*Math.PI,j/2.5-1),pt((i+1)/6*Math.PI-.04,j/2.5-1),pt((i+1)/6*Math.PI-.04,(j+1)/2.5-1),pt(i/6*Math.PI,(j+1)/2.5-1)]]),F[(i+j*2)%3]])}for(let i=0;i<9;i++)P.push([new T.CylinderGeometry(.02,.05,.07,5).rotateX(-1.5).translate(r(-.4,.4),r(-.7,.6),-.42),[.55,.5,.44]]);P.push([roer([0,-1,-.4],[0,1.1,-.36],.05,.05,5),[.09,.07,.05]]);return saml(P)},

    /* ---------- De sorte marker ---------- */
    /* korn. Billedet ses altid fra samme side, så stråene er flade og vender mod kameraet: 20 strå koster knap 200 trekanter. Farven er mørk ved roden og lys i toppen. Det fjerde tal (77) får det til at bølge og lægge sig ned om helten (KORNB i gfx.js) */
    hv_korn:()=>korn(20,1.72,0),hv_korn2:()=>korn(17,1.45,0),hv_kornl:()=>korn(15,1.35,1),hv_stub:()=>korn(24,.26,0),
    /* et fugleskræmsel. Det samme bruges til de levende: først når øjnene lyser, kan man se forskel */
    hv_skraem:()=>saml(skraem()),
    /* det store, gamle fugleskræmsel, der har gemt på et spørgsmål: øjnene er tændt, og det har klokker på begge arme */
    hv_stor(){const P=skraem(1);for(const u of[-1,1])for(let i=0;i<2;i++){const x=u*(.72+i*.4),y=1.72-i*.16;P.push([roer([x,2.02,.05],[x,y,.05],.012,.012,3),SO.reb],[klok(.17).translate(x,y-.2,.05),SO.bronze,BR],[kugle(.035,x,y-.21,.05,1,1,1,5),SO.sort])}return saml(P).scale(1.18,1.18,1.18)},
    /* små klokker på en snor mellem to pinde */
    hv_smaa(){const P=[];for(const u of[-1,1])P.push([roer([u*.42,0,0],[u*.4,.78,0],.03,.02,5),SO.trae]);for(let i=0;i<5;i++){const x=-.4+i*.2,y=.74-.1*Math.sin(i/4*Math.PI);if(i<4)P.push([roer([x,y,0],[x+.2,.74-.1*Math.sin((i+1)/4*Math.PI),0],.008,.008,3),SO.reb]);if(i&&i<4)P.push([klok(.1).translate(x,y-.14,0),SO.bronze,BR])}return saml(P)},
    /* en lygte på en skæv stolpe */
    hv_lygte(){const P=[[roer([0,0,0],[.06,2.25,0],.075,.05,6),SO.trae],[roer([0,2.1,0],[.62,2.3,0],.045,.035,5),SO.trae],[roer([.05,1.7,0],[.36,2.2,0],.03,.03,4),SO.trae2],[roer([.56,2.27,0],[.56,2.04,0],.01,.01,3),SO.jern]];P.push([kasse(.17,.24,.17,.56,1.84,0),[1,.6,.22],GL(200)],[new T.ConeGeometry(.17,.13,4).rotateY(.785).translate(.56,2.02,0),SO.jern],[kasse(.22,.04,.22,.56,1.71,0),SO.jern]);for(const a of[-1,1])for(const b of[-1,1])P.push([kasse(.022,.26,.022,.56+a*.095,1.84,b*.095),SO.jern]);return saml(P)},
    /* blege svampe, der gror, hvor kornet er rådnet. De lyser svagt */
    hv_svamp(){const P=[];for(let i=0;i<7;i++){const a=i*2.3,d=i?r(.18,.45):0,h=i?r(.14,.36):.5,b=i?r(.1,.2):.27,x=Math.cos(a)*d,z=Math.sin(a)*d;P.push([roer([x,0,z],[x*1.1,h,z*1.1],.04,.03,5),[.34,.29,.21],M(8)],[new T.SphereGeometry(b,9,4,0,TA,0,1.5).scale(1,.62,1).translate(x*1.1,h-.03,z*1.1),i%2?[.6,.42,.2]:[.75,.55,.28],GL(26)],[new T.CircleGeometry(b*.95,9).rotateX(Math.PI/2).translate(x*1.1,h-.02,z*1.1),[1,.8,.5],GL(90)])}return saml(P)},
    /* visne blade og tidsler i kanten af markerne */
    hv_vifte(){const P=[];for(let i=0;i<9;i++){const a=i/9*TA+r(-.2,.2),c=Math.cos(a),s=Math.sin(a),L=r(.35,.62),h=r(.25,.6),w=.075;P.push([flade([[[0,.02,0],[c*L*.5-s*w,h*.8,s*L*.5+c*w],[c*L,h*.55,s*L],[c*L*.5+s*w,h*.75,s*L*.5-c*w]]]),SO.korn[i%4].map(v=>v*.62),M(0)])}for(let i=0;i<3;i++){const x=r(-.2,.2),z=r(-.2,.2),h=r(.65,1);P.push([roer([x*.4,0,z*.4],[x,h,z],.016,.01,4),SO.korn[2]],[kugle(.06,x,h+.03,z,1,1.2,1,6),[.16,.11,.085]])}return saml(P)},
    /* løse strå på jorden */
    hv_graes(){const P=[];for(let i=0;i<11;i++){const x=r(-.5,.5),z=r(-.5,.5),a=r(0,TA),L=r(.25,.5),c=Math.cos(a)*L,s=Math.sin(a)*L;P.push([flade([[[x-c-s*.03,.03,z-s+c*.03],[x+c-s*.02,.05+r(0,.08),z+s+c*.02],[x+c+s*.02,.05,z+s-c*.02],[x-c+s*.03,.03,z-s-c*.03]]]),SO.korn[i%4].map(v=>v*.8)])}return saml(P)},
    /* neg: korn bundet sammen og stillet op */
    hv_neg(){const P=[];for(const[X,Z,k]of[[0,0,1],[.62,.2,.9],[.2,.62,.86]]){P.push([drej([[.34*k,0],[.24*k,.42*k],[.15*k,.72*k],[.26*k,1.05*k],[.34*k,1.3*k],[.001,1.36*k]],9).translate(X,0,Z),SO.korn[1].map(v=>v*.75)],[new T.TorusGeometry(.165*k,.03,4,10).rotateX(Math.PI/2).translate(X,.7*k,Z),SO.reb]);for(let i=0;i<22;i++){const a=r(0,TA),q=r(.18,.42)*k,h=r(1.2,1.55)*k;P.push([roer([X+Math.cos(a)*.14*k,.72*k,Z+Math.sin(a)*.14*k],[X+Math.cos(a)*q,h,Z+Math.sin(a)*q],.012,.008,3),SO.korn[i%4]],[kugle(.032,X+Math.cos(a)*q,h+.05,Z+Math.sin(a)*q,1,2.3,1,4),SO.korn[(i+1)%4].map(v=>v*1.25)])}}return saml(P)},
    hv_hegn(){const P=[];for(const x of[-1.5,0,1.5])P.push([roer([x,0,0],[x+r(-.1,.1),1.15+r(-.1,.1),r(-.06,.06)],.075,.06,6),SO.trae2]);for(const[y,d]of[[.45,.05],[.9,-.12]])P.push([roer([-1.6,y,.07],[1.6,y+d,.07],.05,.04,5),SO.trae]);return saml(P)},
    /* møllen. Vingerne er for sig (hv_vinger), så de kan dreje */
    hv_moelle(){const P=[],n=9;for(let k=0;k<9;k++){const y=k*.62,a=2.15-k*.13,b=2.15-(k+1)*.13;P.push([new T.CylinderGeometry(b,a,.6,n).translate(0,y+.3,0),k<3?[.13,.125,.12]:k%2?SO.trae:SO.trae2,M(0,k>2?200:0)])}P.push([new T.ConeGeometry(1.35,1.5,n).translate(0,6.3,0),[.05,.043,.04],M(0,255)],[kasse(.95,1.7,.14,0,.85,2.03),[.035,.026,.02]],[kasse(1.15,.14,.2,0,1.76,2.05),SO.trae2],[kasse(.5,.5,.1,0,3.1,1.63),[1,.55,.2],GL(120,200)],[kasse(.05,.5,.12,0,3.1,1.64),SO.trae2,M(0,200)],[kasse(.5,.05,.12,0,3.1,1.64),SO.trae2,M(0,200)],[roer([0,5.35,.8],[0,5.35,2.12],.16,.13,7),SO.trae2,M(0,255)]);
      for(let i=0;i<5;i++)P.push([kasse(.34,.3,.3,1.3+i*.24,.14,1.9-i*.2).rotateY(0),i%2?[.2,.17,.12]:[.26,.22,.16]]);return saml(P)},
    hv_vinger(){const P=[];for(let i=0;i<4;i++){const a=i/4*TA,c=Math.cos(a),e=Math.sin(a),p=(d,s,z=0)=>[c*d-e*s,e*d+c*s,z];P.push([roer(p(.1,0),p(4.1,0),.085,.05,5),SO.trae2,M(0,255)],[roer(p(.9,.75),p(4,.75),.03,.03,4),SO.trae2,M(0,255)]);for(let k=0;k<8;k++)P.push([roer(p(.9+k*.43,0),p(.9+k*.43,.78),.024,.024,4),SO.trae2,M(0,255)]);const Q=[];for(let k=0;k<7;k++)if((k*5+i*3)%7>2)Q.push([p(.9+k*.43,.03,-.03),p(1.33+k*.43,.03,-.03),p(1.33+k*.43,.45+.3*r(),-.05),p(.9+k*.43,.5+.25*r(),-.05)]);P.push([flade(Q),[.2,.175,.14],M(0,255)])}return saml(P)}};
  function k255(i){return i%2?255:215}
  /* V er værktøjet, som galge.js bygger sine ting med */
  return{V:{saml,roer,kugle,flade,kasse,drej,bue,M,GL,r},FORM:Object.fromEntries(Object.entries(FORM).map(([k,f])=>[k,()=>FORM['_'+k]||(FORM['_'+k]=f())])),lav(){const g=window.GFX&&GFX.inner&&GFX.inner.geo;if(!g||g.na_tang)return;for(const k in FORM)if(k[0]!=='_')g[k]=NATTING.FORM[k]()}}})();

/* de ting, der kom med fra de gamle lande, bliver til landets egne. Kun ting, man går lige igennem, byttes ud med andre af samme slags */
const NATBYT={vragkyst:{Q_busk:['na_smaat','na_tang','na_smaat'],Q_vifte:['na_gople','na_smaat','na_tang','na_smaat'],graes:['na_smaat']}};
HOOK.push(t=>{if(t!=='build'||!del2()||!G.props)return;const B=NATBYT[G.area];if(!B)return;for(const p of G.props){const L=B[p.m];if(L){p.m=L[Math.abs(p.x*13+p.y*7|0)%L.length];if(p.m==='na_tang')p.s=(p.s||1)*.8;if(p.m==='na_gople')p.s=Math.min(1.1,p.s||1)}}});
del2Med(()=>{NATTING.lav();
  Object.assign(OMRIDS,{na_tang:0,na_smaat:0,na_gople:0,na_rur:[.2,0,.5],na_rygrad:[0,3,.4],na_spant:0,na_hytte:[0,1.6,1.1],hv_skraem:[0,0,.16],hv_stor:[0,0,.2],hv_neg:[0,0,.6],hv_hegn:[1.55,0,.12],hv_moelle:[0,0,2.15],hv_korn:0,hv_korn2:0,hv_kornl:0,hv_stub:0});
  const sted=(a,k)=>VIDDER[a].steder.find(s=>s.id===k),K=LAND.vragkyst,V=VIDT.vragkyst;
  /* spanterne står over hovedvejen som porte. Fødderne står uden for den, så man går lige igennem */
  const porte=o=>{const{g,P,take}=o;let l=14,n=0;for(const v of K.hoved)for(let i=1;i<v.length;i++){const[ax,ay]=v[i-1],[bx,by]=v[i],L=Math.hypot(bx-ax,by-ay),ux=(bx-ax)/L,uy=(by-ay)/L;for(let t=0;t<L;t++){if(++l<24)continue;const x=ax+ux*t,y=ay+uy*t,s=1.35,f=[-1,1].map(u=>[x-uy*u*3.1*s,y+ux*u*3.1*s]);if(vkBaand(x,y)<7||at(x,y)!==1||f.some(([a,b])=>at(a,b)!==1)||G.gates&&G.gates.some(q=>Math.hypot(q.x-x,q.y-y)<9))continue;l=0;n++;P('na_spant',x,y,{r:Math.atan2(ux,uy),s});
    for(const[a,b]of f)for(let d=-1.5;d<=1.5;d+=.5){const X=a+ux*d*1.3,Y=b+uy*d*1.3,k=(Y|0)*N+(X|0);if(g[k]===1)g[k]=2;take(X|0,Y|0,0)}}}};
  V.ild='na_gople';const s0=V.sidst;V.sidst=o=>{porte(o);s0(o);spredt(o,'na_tang',90,{soft:1,s:[.75,1.25]});spredt(o,'na_rur',44,{s:[.8,1.9]});spredt(o,'na_smaat',150,{soft:1,s:[.7,1.2]});spredt(o,'na_gople',20,{soft:1,s:[.7,1.2],lamp:{cold:1,skjult:1,lr:4,li:.8}});spredt(o,'na_rygrad',9,{gap:3,s:[.9,1.4],r:.8})};
  FORMT.vragkyst.kam={m:['na_rur','na_tang','sten2','na_rur','Q_spant'],s:[1.8,3],hver:3.4};
  sted('vragkyst','lejr').byg=byg_(({til,baal,bunke,lys})=>{til('na_hytte',-4,-3,1.15,1,.7);til('na_hytte',4,-3,1.05,1,-.8);baal();til('na_rygrad',0,5,1,1,.1);til('fane',4,2,1.2);lys(-2.4,1.4);bunke(-4,1.6,6,['toende','kasse','saek'])});
  sted('vragkyst','ro').byg=byg_(({kreds,til,lys})=>{kreds('na_tang',9,4,1.2,-1);til('na_gople',0,0,1.6,-1);lys(-1.2,-.6,{cold:1,lr:6});lys(2.2,-.6,{cold:1,lr:6})});
});

/* ---------- Lyden ---------- */
del2Med(()=>{Object.assign(STYKKER,{vragkyst:'vragkyst',flaaden:'vragkyst',have:'nathave',bedet:'nathave',lygtekaelder:'nathave'});
  KLANG.vragkyst={r:.75,l:{hav:.28,vand:.4,vind:.12},e:[['knirk',4],['boble',6],['dryp',5],['kaede',15]]};
  KLANG.have={r:.4,l:{vind:.5,blade:.6},e:[['knirk',7],['krage',13],['klokke',31],['hvisk',22]]};KLANG.bedet={r:.9,l:{drone:.4,vind:.1},e:[['dryp',5],['knirk',7],['hvisk',11]]};});
/* skridtene: vådt slik på kysten og jord på markerne */
{const s0=SFX.skridt;SFX.skridt=(tema,vejr,k)=>{if(!del2()||!G)return s0(tema,vejr,k);if(vkHer()){if(G.vkT.k>.5&&SFX.plask)SFX.plask(.45);return s0('mark','regn',k)}return hvHer()?s0('mark','',k):s0(tema,vejr,k)}}
/* noget stort, der kalder langt ude. Det er ulvens hyl, spillet meget langsomt */
function natHval(){if(typeof AC==='undefined'||!AC||typeof LYDBANK==='undefined'||DB.opt.mute||DB.opt.omg<.02)return;LYDBANK.spil('p_ulv',{bus:busA,r:.3+Math.random()*.06,v:.34,rum:.9,sen:1})}

/* kortet får landenes nye farver */
del2Med(()=>{if(typeof LKFARVE!=='undefined')Object.assign(LKFARVE,{vragkyst:[[70,82,86],[96,100,94],[164,142,112],[48,56,64],[128,92,40]],have:[[74,64,46],[112,94,60],[150,136,104],[52,46,38],[150,120,60]],bedet:[[78,68,54],[98,84,64],[140,124,96],[54,46,38],[150,112,60]],lygtekaelder:[[74,66,54],[94,82,64],[136,122,98],[50,44,36],[156,116,60]]})});

/* ---------- Spillet ---------- */
/* kysten: når vandet står over landet, vader alle tungt, og Vragmandens skal flyder væk */
function natSkal(e){e.vkBar=1;e.spd*=VKF.fart;e.sc=(e.sc||1)*.86;e.stun=Math.max(e.stun||0,.8);burst(e,16,['#6a4a30','#3a2a1c','#a08060'],4,20);say(e,'Skallen flyder væk!','#ffd75e',20,2.6)}
function natFlod(){const K=NATUR.kyst,p=G.p;let n=0;for(const e of G.foes)if(e.hp>0&&!(e.born>0)&&!e.vkBar&&e.T.vk==='skal'&&dist(e,p)<K.skal){natSkal(e);n++}if(n&&SFX.crack)SFX.crack()}
/* når det går igen, ligger der lidt tilbage på bunden. Det ligger der ikke længe */
function natEbbe(){const K=NATUR.kyst.rest,p=G.p,L=[];for(let i=0;i<60&&L.length<K.n;i++){const a=Math.random()*TAU,r=K.r[0]+Math.random()*(K.r[1]-K.r[0]),x=p.x+Math.cos(a)*r,y=p.y+Math.sin(a)*r;if(frit(x,y)&&walkable(p,{x,y})&&!L.some(q=>dist(q,{x,y})<1.8))L.push({x,y,l:K.l,s:Math.random()*9})}
  G.natR=L;if(L.length&&!G.natSagt){G.natSagt=1;toast('Vandet er gået','Det glimter på bunden. Skynd dig, før det synker ned','#8fe6e0',4)}}
/* haven: hvem der sov, da man kom listende */
const natSover=e=>e.hp>0&&!e.awake&&!e.boss&&!e.friend&&!(e.born>0)&&!e.usyn&&!e.passive;
{const h0=hitFoe;hitFoe=function(e,mul,fx=0,fy=0,o={}){const K=NATUR.have;if(!hvHer()||o.ally||o.dot||!(G.t-(e.natS||-99)<K.frist))return h0(e,mul,fx,fy,o);e.natS=-99;
  const h=h0(e,mul*K.mul,fx,fy,{...o,w:Math.max(1.8,o.w||1)});if(e.hp>0&&!e.boss)e.stun=Math.max(e.stun||0,K.stun);say(e,'I søvne!','#ffc870',24,3.1);natRing(e.x,e.y,4.5,2);ring(e.x,e.y,1.8,[1,.7,.3],0xffb060,1,.4);return h}}
/* ringe i jorden: [x, y, hvor langt, styrke]. Over 1 bliver de gyldne */
function natRing(x,y,r,w){const L=G.natL||(G.natL=[]);if(L.length>3)L.shift();L.push({x,y,R:r,r:.2,w})}
/* sporet af lys. Det går mod det nærmeste, man ikke har fundet, men kun det første stykke af vejen */
function natMaal(D){const a=G.area,F=(H.fund||{})[a]||[],L=G.chests.filter(k=>!k.open).map(k=>({x:k.x,y:k.y}));if(VIDDER[a])for(const s of VIDDER[a].steder)if(!F.includes(s.id))L.push({x:s.x+.5,y:s.y+.5});const[m,n]=NATUR.have.spor.skridt;let b=null,bd=1e9;
  for(const q of L)for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++){const k=((q.y|0)+j)*N+(q.x|0)+i,d=D[k];if(d>=m&&d<=n&&d+Math.abs(i)+Math.abs(j)<bd){bd=d+Math.abs(i)+Math.abs(j);b={x:(q.x|0)+i+.5,y:(q.y|0)+j+.5}}}return b}
function natSpor(){const K=NATUR.have.spor,D=udFelt(G.p),m=natMaal(D);if(!m)return false;const r=R;R=Math.random;let V_;try{V_=udNed(D,m.x,m.y).reverse()}finally{R=r}V_=V_.slice(0,K.lang).map((q,i,A)=>{const a=A[Math.max(0,i-1)],b=A[Math.min(A.length-1,i+1)];return{x:(a.x+q.x+b.x)/3,y:(a.y+q.y+b.y)/3}});G.natV={V:V_,t:0,l:K.l};if(typeof MUSIK!=='undefined'&&typeof AC!=='undefined'&&AC)MUSIK.plet('glas',0,.9);
  if(!H.hemm||!hem().natSpor){hem().natSpor=1;toast('Kornet viser vej','Stå helt stille, så glimter kernerne på jorden mod noget, du ikke har fundet','#ffd890',5)}return true}
HOOK.push((t,d)=>{if(!H||!G)return;if(t==='build'||t==='enter'){G.natR=null;G.natV=null;G.natL=[];G.natF='';G.natQ=0;G.natT=0;G.natH=8;if(t==='build')G.natSagt=0;return}
  if(t!=='tick'||!del2()||G.mode!=='play'||!G.p)return;const p=G.p;
  if(vkHer()){const T=G.vkT,K=NATUR.kyst;if(T.fase!==G.natF){if(T.fase==='oppe')natFlod();else if(G.natF==='oppe')natEbbe();G.natF=T.fase}
    if(T.fase==='oppe')for(const e of G.foes)if(e.hp>0&&!e.boss&&e.T.vk!=='anker')e.slow=Math.max(e.slow||0,K.slow);
    if(G.natR){for(const q of G.natR){q.l-=d;if(!p.dead&&q.l>0&&dist(q,p)<K.rest.naa){q.l=0;SFX.item();burst(q,10,['#ffe6b0','#8fe6e0'],2,30);spill(q,'nat_rest');gain(NEED(H.lvl)*K.rest.xp)}}G.natR=G.natR.filter(q=>q.l>0);if(!G.natR.length)G.natR=null}
    if((G.natH-=d)<0){G.natH=K.hval[0]+Math.random()*(K.hval[1]-K.hval[0]);natHval()}}
  else if(hvHer()){const K=NATUR.have,hv=G.hvL||0;
    if(hv>3)G.natQ=0;else G.natQ=(G.natQ||0)+d;if(G.natQ>=K.ro)for(const e of G.foes)if(natSover(e)&&Math.abs(e.x-p.x)<13&&Math.abs(e.y-p.y)<13)e.natS=G.t;
    if(hv>3&&every('natRing',NATUR.ring.hver))natRing(p.x,p.y,hv,hv>6.4?.85:.4);
    if(p.mv<.05&&!(p.atk>0)&&!p.dead&&hv<2&&!(G.boss&&G.boss.awake)&&G.land){if((G.natT=(G.natT||0)+d)>K.spor.t&&!G.natV&&!(G.natN>G.t)){natSpor();G.natN=G.t+K.spor.hver}}else G.natT=0;
    if(G.natV){G.natV.t+=d;if(G.natV.t>G.natV.l)G.natV=null}}
  for(const r of G.natL||[])r.r+=NATUR.ring.v*d;if(G.natL)G.natL=G.natL.filter(r=>r.r<r.R)});

/* ---------- Tegningen ---------- */
{const l0=window.livTegn;window.livTegn=(X,t)=>{if(l0)l0(X,t);if(!H||!H.del2||!G||!G.p||G.mode==='title'||!window.GFX||!GFX.inner)return;const{bb,dd,part,light}=X,p=G.p,U=GFX.inner.U,sin=Math.sin,cos=Math.cos;if(!U||!U.uEgR)return;
  U.uEgK.value=vkHer()?Math.min(1,G.vkT.k):0;const L=hvHer()&&G.natL||[];U.uEgR.value.forEach((v,i)=>{const r=L[i];if(r)v.set(r.x,r.y,r.r,r.w*Math.min(1,(r.R-r.r)/1.6));else v.set(0,0,0,0)});
  if(window.hvNy&&G.foes.some(e=>e.T.vk)){hvNy('na_skal',NATTING.FORM.na_skal(),14);if(GFX.inner.geo.vk_anker)hvNy('na_anker',GFX.inner.geo.vk_anker,10);
    for(const e of G.foes){const k=e.T.vk;if(!k||e.usyn||Math.abs(e.x-p.x)>20||Math.abs(e.y-p.y)>16||e.hp<=0)continue;const s=(e.sc||1)*(e.T.sc||1),op=e.born>0?Math.max(.05,1-e.born):1,sv=sin((e.walk||0)*2)*.05,gl=1+(e.hurt>0?3:0);
      if(k==='skal'&&!e.vkBar)hvModel('na_skal',e.x-cos(e.a)*.34*s,(1.25+sv)*s*op,e.y-sin(e.a)*.34*s,Math.PI/2-e.a,-.16,1.25*s*op,1,sv,gl);
      else if(k==='anker')hvModel('na_anker',e.x-cos(e.a)*.2*s,(.62+sv)*s*op,e.y-sin(e.a)*.2*s,Math.PI/2-e.a,-1.25,.62*s*op,1,.35,gl)}}
  if(G.natR)for(const q of G.natR){const v=Math.min(1,q.l/4,(NATUR.kyst.rest.l-q.l)*2),g=.6+.4*sin(t*4+q.s);dd.add(q.x,.05,q.y,.55,0,[1,.8,.45],5,.6*v,q.s);bb.add(q.x,.28,q.y,.5,.5,[1,.86,.55],1,(.5+.5*g)*v);if(Math.random()<.12)part.add(q.x+(Math.random()-.5)*.4,.2+Math.random()*.5,q.y,[1,.85,.5],.06);light(q.x,.5,q.y,0xffc870,1.3*v)}
  if(G.natV){const{V,t:s,l}=G.natV,f=s*5.5;V.forEach((q,i)=>{if(i<1||i>f)return;const v=Math.min(1,(f-i)*.8,(l-s)*1.2)*(1-i/V.length*.55),b=.55+.45*sin(t*5-i*.9);dd.add(q.x,.05,q.y,.34,0,[1,.6,.35],5,.75*v*b,i);bb.add(q.x,.16+.1*b,q.y,.26,.26,[1,.78,.42],1,.7*v*b)});const i=Math.min(V.length-1,f|0),q=V[i];light(q.x,.8,q.y,0xffa060,2.4*Math.min(1,l-s));if(f<V.length+4&&Math.random()<.6)part.add(q.x,.3+Math.random()*.4,q.y,[1,.75,.45],.09)}
  /* avner, der driver med vinden over markerne */
  if(G.area==='have'&&Math.random()<.3){const x=p.x+(Math.random()-.5)*20,y=p.y+(Math.random()-.5)*14;part.add(x,.5+Math.random()*2.4,y,[.6,.48,.26],.05)}}}
