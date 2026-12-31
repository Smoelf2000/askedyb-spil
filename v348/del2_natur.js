/* DREADKNELL del 2: det, der gør Vragkysten og Nattens have helt anderledes end de ti gamle lande, både at se på, høre og spille i.
   VRAGKYSTEN er havbund, ikke strand: sort, vådt slik med pytter, der spejler en himmel, hvor solen aldrig kommer helt ned. Når klokken har slået, dækker havet det hele med en håndsbred vand (NATUR.kyst):
     fjenderne vader tungt, Vragmanden mister sin skal, og når vandet går, ligger der noget tilbage, som man kan samle op.
   NATTENS HAVE er violet og stille: jorden er et levende net af tråde, der lyser, hvor helten går, og larm løber ud i det som en ring (NATUR.have). Går man stille, sover alt tættere på, og det første slag på en, der sover, er stort.
     Står man helt stille, sender haven et spor af lys hen mod det nærmeste, man ikke har fundet.
   GULVEGEN er de to slags jord, skrevet ind i gulvets program i gfx.js (temaets egen: 1 er kysten, 2 er haven). Tingene er lavet i koden. Musikken er mus_vragkyst.mp3 og mus_nathave.mp3 (CC0), og de tages ud af iPhone-udgaverne sammen med filen.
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
    float eg_net(vec2 p){float n=eg_n(p*.21);vec2 w=vec2(n,1.-n)*.9;float a=abs(eg_n(p*.075+w*.13)-.5),b=abs(eg_n(p*.19+w*.2+.6)-.5);return smoothstep(.035,.0,a)+.7*smoothstep(.028,.0,b);}`,
  farve:`if(uEgen>.5){float l=dot(jc,vec3(.33));
      if(uEgen<1.5){float v=eg_n(vWP.xz*.034)*.65+eg_n(vWP.xz*.117+.2)*.39,g=.62-uEgK*.3,k=smoothstep(g,g+.035,v-(1.-eK)*.05);eg_p=k;eg_k=smoothstep(.055,.0,abs(v-(1.-eK)*.05-g+.012));
        vec3 slik=mix(vec3(.026,.032,.042),vec3(.07,.068,.072),smoothstep(.25,.8,l))*(.7+.6*a.b);slik=mix(slik,vec3(.12,.105,.1)*(.4+l),(1.-eK)*.55);
        slik=mix(slik,vec3(.055,.085,.06),smoothstep(.6,.8,eg_n(vWP.xz*.083+.5))*.7);diffuseColor.rgb=mix(slik,vec3(.012,.018,.026),k*.94);pn=mix(pn,vec3(.5,.5,.5),k*.93);eK=1.;}
      else{vec3 mos=mix(vec3(.036,.011,.038),vec3(.13,.04,.11),smoothstep(.2,.85,l))*(.65+.8*a.b);eg_m=eg_n(vWP.xz*.03+.3);mos=mix(mos,vec3(.045,.02,.09),smoothstep(.5,.75,eg_m));mos=mix(mos,vec3(.16,.13,.2)*(.4+l),(1.-eK)*.5);diffuseColor.rgb=mos;eg_k=eg_net(vWP.xz);eg_p=smoothstep(.62,.8,eg_n(vWP.xz*.29+.1)*.7+eg_m*.4);eK=1.;}}`,
  lys:`if(uEgen>.5){float sk=mix(1.,L.a,inside);
      if(uEgen<1.5){if(eg_p+eg_k>.01){vec2 q=vWP.xz*.021-Vw.xz*.12+vec2(uT*.0035,uT*.0016),bo=(vec2(eg_n(vWP.xz*.31+uT*vec2(.02,.013)),eg_n(vWP.xz*.29+.5-uT*vec2(.017,.02)))-.5)*(.012+.03*uEgK);
          float s1=eg_n(q+bo),s2=eg_n(q*2.7+bo*2.+.3),sky=smoothstep(.25,.75,s1*.7+s2*.34),fr=.42+.58*pow(1.-max(Vw.y,0.),2.);
          vec3 him=mix(vec3(.24,.17,.11),vec3(.8,.5,.2),smoothstep(.35,.8,s2*.5+s1*.5));him=mix(him,vec3(.045,.12,.125),sky*.92);
          outgoingLight+=him*eg_p*fr*(.55+.45*sk)*uAmb*vec3(4.6,6.4,8.);
          float sm=eg_n(vWP.xz*.9+uT*.05);outgoingLight+=vec3(.6,.56,.54)*eg_k*smoothstep(.35,.7,sm)*(.1+.75*uEgK);
          if(uEgK>.01){float w=eg_n(vec2(vWP.x*.11-uT*.16,vWP.z*.3+uT*.03)+bo*3.),w2=eg_n(vWP.xz*.6-uT*vec2(.2,.05));outgoingLight+=vec3(.5,.6,.6)*smoothstep(.62,.8,w*.75+w2*.32)*eg_p*uEgK*.5;}}}
      else{float d=length(vWP.xz-uHero.xz),tid=.6+.4*sin(uT*.7+eg_m*20.);float e=.1*tid+.75*smoothstep(4.2,.3,d);
          float ri=0.,rk=0.;for(int i=0;i<4;i++){vec4 r=uEgR[i];if(r.z<=0.)continue;float dr=length(vWP.xz-r.xy)-r.z,b=smoothstep(-2.2,-.1,dr)*smoothstep(.35,.0,dr);ri+=b*abs(r.w);rk+=b*max(r.w-1.,0.);}
          vec3 ro=mix(vec3(.62,.2,.72),vec3(1.05,.52,.22),smoothstep(.35,.7,1.-eg_m));vec3 va=mix(ro,vec3(1.3,.72,.25),clamp(rk,0.,1.));
          outgoingLight+=va*(eg_k*(e+ri*1.5)*.55+eg_p*(.05+.5*e+ri)*.5+ri*.05);
          vec2 cw=vWP.xz*.12;float c1=abs(eg_n(cw+uT*vec2(.012,.007))-.5),c2=abs(eg_n(cw*1.31+.4-uT*vec2(.009,.013))-.5);outgoingLight+=vec3(.42,.32,.7)*pow(1.-min(1.,(c1+c2)*3.4),4.)*.16*sk;}}`};

del2Med(()=>{
  /* ---------- Vragkysten: slik, pytter og en lav, rød sol ---------- */
  Object.assign(THEMES.vragkyst,{egen:1,fog:[.075,.062,.05],warm:[.85,.45,.18],amb:[.096,.092,.09],floor:[.5,.5,.52],wall:[.5,.5,.56],fall:[.42,.38,.3],mote:[[1,.6,.35],[.7,.75,.8]],taage:.9,vaad:.85,kold:[.2,.5,.6]});
  /* ---------- Nattens have: violet mørke, og planter i rosa og guld ---------- */
  Object.assign(THEMES.have,{egen:2,fog:[.065,.018,.075],warm:[.85,.5,.35],amb:[.19,.1,.2],floor:[.6,.5,.75],wall:[.5,.4,.66],figur:[.2,.15,.24,.34],fall:[.55,.25,.8],mote:[[1,.65,.3],[1,.4,.75]],taage:.55,vaad:.2,kold:[.95,.36,.62]});
  for(const k of['bedet','lygtekaelder'])Object.assign(THEMES[k],{egen:2,fog:[.045,.018,.075],warm:[.85,.5,.35],amb:[.155,.085,.165],floor:[.6,.5,.75],wall:[.52,.42,.66],fall:[.5,.25,.75],mote:[[1,.65,.3],[1,.4,.75]],kold:[.95,.36,.62]});
  if(window.VERDEN3D)for(const[k,c]of[['have',[.07,.03,.1]],['bedet',[.07,.03,.1]],['lygtekaelder',[.06,.03,.1]]])if(VERDEN3D.SAET[k])VERDEN3D.SAET[k]={...VERDEN3D.SAET[k],mosC:c};
});
/* lyset i de to lande. Dag og nat går stadig, men kun som en skygge af det: på kysten står solen altid lavt, og i haven er der aldrig dag */
const NATLYS={vragkyst:{amb:[2.35,1.9,1.45],fog:[1.45,1.15,.95],warm:.9,maane:[1.5,.8,.5,2.2],taage:1,luft:[.15,.1,.055,.42],sol:[-9,6.5,-3.5],himmel:[.3,.17,.09,.6],pletter:.35},
  have:{amb:[1.05,1,1.1],fog:[1,.95,1.1],warm:1,maane:[1.15,.7,.95,.75],taage:1,luft:[.045,.012,.055,.4],sol:[-2,13.5,1.5],himmel:[.03,.012,.06,.5],pletter:.2}};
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

    /* ---------- haven ---------- */
    /* en bregne, der ikke er foldet ud endnu */
    na_snegl(){const P=[];for(let k=0;k<3;k++){const h=[3.1,2.1,1.35][k],v=[0,2.2,4.1][k],R_=h*.21,c=Math.cos(v),s=Math.sin(v),f=t=>{let x,y;if(t<.42){const u=t/.42;x=.12*Math.sin(u*2.6);y=h*u}else{const u=(t-.42)/.58,a=u*TA*1.55,q=R_*(1-u*.86);x=R_-Math.cos(a)*q;y=h+Math.sin(a)*q}return[(x+.1*k)*c,y,(x+.1*k)*s]};P.push(...bue(f,20,.085*h/2.4,.028,i=>i<8?[.11,.05,.12]:[.2,.06,.17],M(12,220),5));for(let i=9;i<26;i+=2){const a=f(i/26);P.push([kugle(.05,a[0],a[1],a[2],1,1,1,4),i%4>1?[1,.55,.16]:[.95,.24,.5],GL(170,220)])}}return saml(P)},
    /* en blomst på størrelse med et hus. Kronbladene er lukket halvt op, og lyset bor i midten */
    na_blomst(){const P=[[roer([0,0,0],[.1,.9,0],.2,.13,8),[.1,.045,.11],M(8)]];const blad=(n,ud,h,b,f,v0,gl)=>{for(let i=0;i<n;i++){const v=v0+i/n*TA,c=Math.cos(v),s=Math.sin(v),L=[[0,0,.1],[.35,.45,.8],[.72,.8,1],[1.02,.92,.72],[1.2,.8,.08]].map(([d,y,w])=>[d*ud,y*h,w*b]),p=([d,y,w],u)=>[.1+c*d-s*w*u,.85+y+(u?0:-.1*w),s*d+c*w*u];for(let k=1;k<L.length;k++)for(const u of[-1,1])P.push([flade([[p(L[k-1],0),p(L[k-1],u),p(L[k],u),p(L[k],0)]]),f.map(x=>x*(.8+k*.13)),[150,0,gl,120]])}};
      blad(6,1.5,.9,.62,[.42,.08,.3],0,22);blad(5,1.05,1.35,.5,[.62,.14,.34],.5,34);P.push([kugle(.24,.1,1.2,0,1,.8,1,9),[1,.62,.2],GL(190)]);for(let i=0;i<7;i++){const a=i*.9;P.push([roer([.1,1.2,0],[.1+Math.cos(a)*.42,1.9+.1*(i%2),Math.sin(a)*.42],.018,.012,4),[.8,.45,.3],GL(60)],[kugle(.05,.1+Math.cos(a)*.42,1.95+.1*(i%2),Math.sin(a)*.42,1,1,1,5),[1,.75,.3],GL(230)])}
      for(let i=0;i<5;i++){const v=i*1.26+.3,c=Math.cos(v),s=Math.sin(v);P.push([flade([[[c*.1,.1,s*.1],[c*.8-s*.3,.35,s*.8+c*.3],[c*1.7,.06,s*1.7],[c*.8+s*.3,.35,s*.8-c*.3]]]),i%2?[.09,.035,.11]:[.13,.045,.13],M(10)])}return saml(P)},
    /* en sneglehus-hytte: havet tog dyret med og lod huset stå */
    na_hus(){const P=[],F=[[.62,.46,.44],[.46,.3,.36],[.74,.58,.5]];for(let i=0;i<26;i++){const t=i/26,a=t*TA*3.4,R_=1.15*(1-t)*(1-t*.15),s=.62*(1-t*.86);P.push([kugle(s,Math.cos(a)*R_*.62,.45+t*2.15,Math.sin(a)*R_*.62,1,.82,1,7),F[i%3].map(v=>v*(.85+t*.3)),[120,0,8,190]])}P.push([new T.CircleGeometry(.5,12).scale(.85,1.15,1).translate(0,.56,1.36),[1,.55,.2],GL(110)],[new T.TorusGeometry(.52,.1,6,14).scale(.88,1.15,1).translate(0,.56,1.34),[.8,.62,.52],[120,0,10,0]]);return saml(P)},
    /* bløde puder af mos med lys i */
    na_pude(){const P=[];for(let i=0;i<6;i++){const a=i*2.3,d=i?r(.35,.75):0,s=i?r(.18,.34):.46,x=Math.cos(a)*d,z=Math.sin(a)*d;P.push([kugle(s,x,s*.18,z,1.15,.55,1.15,8),i%2?[.17,.05,.15]:[.11,.04,.14],M(10)]);for(let k=0;k<3;k++){const b=a+k*2.1;P.push([kugle(.028,x+Math.cos(b)*s*.6,s*.62,z+Math.sin(b)*s*.6,1,1,1,4),k%2?[1,.6,.2]:[1,.35,.6],GL(220)])}}return saml(P)}};
  function k255(i){return i%2?255:215}
  return{FORM:Object.fromEntries(Object.entries(FORM).map(([k,f])=>[k,()=>FORM['_'+k]||(FORM['_'+k]=f())])),lav(){const g=window.GFX&&GFX.inner&&GFX.inner.geo;if(!g||g.na_tang)return;for(const k in FORM)if(k[0]!=='_')g[k]=FORM[k]()}}})();

/* de ting, der kom med fra de gamle lande, bliver til landets egne. Kun ting, man går lige igennem, byttes ud med andre af samme slags */
const NATBYT={vragkyst:{Q_busk:['na_smaat','na_tang','na_smaat'],Q_vifte:['na_gople','na_smaat','na_tang','na_smaat'],graes:['na_smaat']},have:{graes:['hv_graes'],hv_vifte:['hv_vifte','na_pude']}};
HOOK.push(t=>{if(t!=='build'||!del2()||!G.props)return;const B=NATBYT[G.area];if(!B)return;for(const p of G.props){const L=B[p.m];if(L){p.m=L[Math.abs(p.x*13+p.y*7|0)%L.length];if(p.m==='na_tang')p.s=(p.s||1)*.8;if(p.m==='na_gople')p.s=Math.min(1.1,p.s||1)}}});
del2Med(()=>{NATTING.lav();
  Object.assign(OMRIDS,{na_tang:0,na_smaat:0,na_gople:0,na_rur:[.2,0,.5],na_rygrad:[0,3,.4],na_spant:0,na_hytte:[0,1.6,1.1],na_snegl:[0,0,.22],na_blomst:[0,0,.35],na_hus:[0,0,1.2],na_pude:0});
  const sted=(a,k)=>VIDDER[a].steder.find(s=>s.id===k),K=LAND.vragkyst,V=VIDT.vragkyst,H_=VIDT.have;
  /* spanterne står over hovedvejen som porte. Fødderne står uden for den, så man går lige igennem */
  const porte=o=>{const{g,P,take}=o;let l=14,n=0;for(const v of K.hoved)for(let i=1;i<v.length;i++){const[ax,ay]=v[i-1],[bx,by]=v[i],L=Math.hypot(bx-ax,by-ay),ux=(bx-ax)/L,uy=(by-ay)/L;for(let t=0;t<L;t++){if(++l<24)continue;const x=ax+ux*t,y=ay+uy*t,s=1.35,f=[-1,1].map(u=>[x-uy*u*3.1*s,y+ux*u*3.1*s]);if(vkBaand(x,y)<7||at(x,y)!==1||f.some(([a,b])=>at(a,b)!==1)||G.gates&&G.gates.some(q=>Math.hypot(q.x-x,q.y-y)<9))continue;l=0;n++;P('na_spant',x,y,{r:Math.atan2(ux,uy),s});
    for(const[a,b]of f)for(let d=-1.5;d<=1.5;d+=.5){const X=a+ux*d*1.3,Y=b+uy*d*1.3,k=(Y|0)*N+(X|0);if(g[k]===1)g[k]=2;take(X|0,Y|0,0)}}}};
  V.ild='na_gople';const s0=V.sidst;V.sidst=o=>{porte(o);s0(o);spredt(o,'na_tang',90,{soft:1,s:[.75,1.25]});spredt(o,'na_rur',44,{s:[.8,1.9]});spredt(o,'na_smaat',150,{soft:1,s:[.7,1.2]});spredt(o,'na_gople',20,{soft:1,s:[.7,1.2],lamp:{cold:1,skjult:1,lr:4,li:.8}});spredt(o,'na_rygrad',9,{gap:3,s:[.9,1.4],r:.8})};
  FORMT.vragkyst.kam={m:['na_rur','na_tang','sten2','na_rur','Q_spant'],s:[1.8,3],hver:3.4};
  const s1=H_.sidst;H_.sidst=o=>{s1(o);spredt(o,'na_snegl',46,{s:[.8,1.45]});spredt(o,'na_blomst',40,{gap:2,s:[.8,1.35],lamp:{skjult:1,lr:5.5,li:1.1}});spredt(o,'na_pude',110,{soft:1,s:[.8,1.5]});spredt(o,'na_hus',9,{gap:2,s:[.8,1.2],lamp:{skjult:1,lr:6,li:1.2}})};
  FORMT.have.kam={m:['hv_trae','na_snegl','na_snegl','hv_svamp'],s:[1.6,2.4],hver:3.1};
  sted('vragkyst','lejr').byg=byg_(({til,baal,bunke,lys})=>{til('na_hytte',-4,-3,1.15,1,.7);til('na_hytte',4,-3,1.05,1,-.8);baal();til('na_rygrad',0,5,1,1,.1);til('fane',4,2,1.2);lys(-2.4,1.4);bunke(-4,1.6,6,['toende','kasse','saek'])});
  sted('vragkyst','ro').byg=byg_(({kreds,til,lys})=>{kreds('na_tang',9,4,1.2,-1);til('na_gople',0,0,1.6,-1);lys(-1.2,-.6,{cold:1,lr:6});lys(2.2,-.6,{cold:1,lr:6})});
  sted('have','lejr').byg=hvByg(({til,baal,bunke,lysende})=>{til('na_hus',-4,-2,1.15,1,.9);til('na_hus',3,-4,.95,1,.2);baal();til('hv_sengtom',4,1,1,1);til('hv_sengtom',-2,4,1,1,1.2);lysende('na_pude',-1,3,1.2);bunke(3.4,3,4,['saek','krukke'])});
  sted('have','ro').byg=hvByg(({kreds,til,lysende})=>{kreds('na_snegl',7,5,1.1,0);kreds('na_pude',6,3.6,1.3,-1);til('na_blomst',0,-1,1.5,0);lysende('na_pude',2.2,1.4,1.4)});
});

/* ---------- Lyden ---------- */
del2Med(()=>{Object.assign(STYKKER,{vragkyst:'vragkyst',flaaden:'vragkyst',have:'nathave',bedet:'nathave',lygtekaelder:'nathave'});
  KLANG.vragkyst={r:.75,l:{hav:.28,vand:.4,vind:.12},e:[['knirk',4],['boble',6],['dryp',5],['kaede',15]]};
  KLANG.have={r:.95,l:{drone:.3,natlyd:.9},e:[['dryp',3],['glas',9],['hvisk',12]]};KLANG.bedet={r:1,l:{drone:.4},e:[['dryp',3],['glas',8],['hvisk',9]]};});
/* skridtene: vådt slik på kysten og blødt mos i haven */
{const s0=SFX.skridt;SFX.skridt=(tema,vejr,k)=>{if(!del2()||!G)return s0(tema,vejr,k);if(vkHer()){if(G.vkT.k>.5&&SFX.plask)SFX.plask(.45);return s0('mark','regn',k)}return hvHer()?s0('mark','',k):s0(tema,vejr,k)}}
/* noget stort, der kalder langt ude. Det er ulvens hyl, spillet meget langsomt */
function natHval(){if(typeof AC==='undefined'||!AC||typeof LYDBANK==='undefined'||DB.opt.mute||DB.opt.omg<.02)return;LYDBANK.spil('p_ulv',{bus:busA,r:.3+Math.random()*.06,v:.34,rum:.9,sen:1})}

/* kortet får landenes nye farver */
del2Med(()=>{if(typeof LKFARVE!=='undefined')Object.assign(LKFARVE,{vragkyst:[[70,82,86],[96,100,94],[164,142,112],[48,56,64],[128,92,40]],have:[[66,40,84],[88,54,104],[150,120,150],[44,28,66],[186,74,140]],bedet:[[70,46,86],[90,62,106],[140,118,146],[46,32,66],[180,82,140]],lygtekaelder:[[66,46,84],[86,64,104],[136,118,140],[44,32,62],[170,90,130]]})});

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
  if(!H.hemm||!hem().natSpor){hem().natSpor=1;toast('Haven viser vej','Stå helt stille, så lyser jorden mod noget, du ikke har fundet','#ffb8d8',5)}return true}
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
  if(G.natV){const{V,t:s,l}=G.natV,f=s*5.5;V.forEach((q,i)=>{if(i<1||i>f)return;const v=Math.min(1,(f-i)*.8,(l-s)*1.2)*(1-i/V.length*.55),b=.55+.45*sin(t*5-i*.9);dd.add(q.x,.05,q.y,.34,0,[1,.6,.35],5,.75*v*b,i);bb.add(q.x,.16+.1*b,q.y,.26,.26,[1,.72,.4],1,.8*v*b)});const i=Math.min(V.length-1,f|0),q=V[i];light(q.x,.8,q.y,0xffa060,2.4*Math.min(1,l-s));if(f<V.length+4&&Math.random()<.6)part.add(q.x,.3+Math.random()*.4,q.y,[1,.75,.45],.09)}
  /* frøene, der hænger i luften i haven, og dråberne fra det, der engang var havet */
  if(G.area==='have'&&Math.random()<.5){const x=p.x+(Math.random()-.5)*20,y=p.y+(Math.random()-.5)*14;part.add(x,.4+Math.random()*3,y,Math.random()<.5?[1,.6,.3]:[1,.4,.7],.07)}}}
