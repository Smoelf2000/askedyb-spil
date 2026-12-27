/* DREADKNELL: formerne til nedgangene i de andre lande og til vejene mellem landene. Alt er lavet i koden og er vores eget.
   NEDFORMER[navn](h) lægger delene i h.P, og NEDTING.byg(navn) (nedting.js) samler dem, første gang nogen ser stedet. h er redskaberne i nedHjaelp.
   En nedgang: nul er det punkt, man går ind i, trappen går ned mod -z, og hullet er NEDMAAL. Det, der rejser sig, står bag hullet (z under -2,2) og højst 1,5 til hver side, så man altid kan se ned ad trappen. {dyb:styrke} giver lyset nedefra.
   En vej (vej_land): man går ud gennem den mod -z. Den viser det land, vejen fører HEN til. Pladsen imellem stolperne er 3 felter. Det, der går henover (h.over), er med i vej_land og ikke i vej_land_lav, som bruges, når porten står mellem kameraet og helten (nedgange.js).
   Tredje led i hver del er [ruhed, metal, glød, 0]. */
const NEDGROEN=[.3,1,.62],NEDFORMER={};
function nedHjaelp(h){const{T,V3,P,box,r,ton}=h,f=(g,c,m)=>{if(!g.index)g.setIndex([...Array(g.attributes.position.count).keys()]);P.push([g,c,m]);return g};
  h.f=f;
  // en kasse med midten i x,y,z, drejet om sin egen midte
  h.k=(w,y0,d,x,y,z,c,o={})=>f(new T.BoxGeometry(w,y0,d).rotateX(o.x||0).rotateZ(o.z||0).rotateY(o.y||0).translate(x,y,z),c,o.m);
  // en stang fra a til b
  h.s=(a,b,t0,t1,c,m,n=7)=>{const A=V3(...a),d=V3(...b).sub(A),l=d.length();return f(new T.CylinderGeometry(t1,t0,l,n).translate(0,l/2,0).applyQuaternion(new T.Quaternion().setFromUnitVectors(V3(0,1,0),d.normalize())).translate(...a),c,m||[215,0,0,0])};
  // en rund ting, trukket ud til siderne
  h.o=(t,x,y,z,sx,sy,sz,c,m,n=9)=>f(new T.SphereGeometry(t,n,Math.max(4,n*.7|0)).scale(sx,sy,sz).translate(x,y,z),c,m);
  // en rå sten: kantet og skæv
  h.sten=(t,x,y,z,c,o={})=>{const g=new T.IcosahedronGeometry(1,1),p=g.attributes.position,a=r(0,9),b=r(0,9);for(let i=0;i<p.count;i++){const X=p.getX(i),Y=p.getY(i),Z=p.getZ(i),v=1+.17*Math.sin(X*4+a)+.15*Math.sin(Y*5+b)+.12*Math.sin(Z*4+a+b);p.setXYZ(i,X*v,Y*v,Z*v)}g.scale(t*(o.sx||1),t*(o.sy||1),t*(o.sz||1)).rotateZ(o.z||0).rotateY(o.y??r(0,6)).translate(x,y,z);g.computeVertexNormals();return f(g,c||h.S,o.m)};
  // en krystal eller istap: seks sider og en spids
  h.krys=(x,y,z,t,l,rx,rz,c,m=[45,0,30,0])=>{f(new T.CylinderGeometry(t*.86,t,l*.72,6).translate(0,l*.36,0).rotateX(rx).rotateZ(rz).translate(x,y,z),c,m);f(new T.ConeGeometry(t*.86,l*.3,6).translate(0,l*.87,0).rotateX(rx).rotateZ(rz).translate(x,y,z),c.map(v=>v*1.35),m)};
  // en krogvej af stænger: rødder, grene og tove. pkt er punkterne, t tykkelsen fra og til
  h.gren=(pkt,t0,t1,c,m,n=6)=>{const K=new T.CatmullRomCurve3(pkt.map(p=>V3(...p))),l=pkt.length*3;let A=K.getPoint(0);for(let i=1;i<=l;i++){const B=K.getPoint(i/l),a=t0+(t1-t0)*(i-1)/l,b=t0+(t1-t0)*i/l;h.s([A.x,A.y,A.z],[B.x,B.y,B.z],a*1.04,b,ton(c,.12),m||[225,0,0,0],n);A=B}};
  // en mur af kvadre fra x0 til x1. hul(x,y) siger, hvor der er åbent
  h.mur=(x0,x1,y0,y1,z,d,c,hul,hh=.28)=>{for(let y=y0,j=0;y<y1-.05;y+=hh,j++)for(let x=x0-(j%2?.2:0);x<x1-.03;){const b=r(.36,.6),a=Math.max(x0,x),e=Math.min(x1,x+b);if(e-a>.06&&!(hul&&hul((a+e)/2,y+hh/2)))h.k(e-a-.02,hh-.022,d+r(0,.06),(a+e)/2,y+hh/2,z,ton(c,.2));x+=b}};
  h.lygte=(x,y,z,s=1)=>{const J=[.06,.05,.045],m=[140,170,0,0];h.k(.17*s,.03*s,.17*s,x,y+.13*s,z,J,{m});h.k(.17*s,.03*s,.17*s,x,y-.12*s,z,J,{m});h.k(.1*s,.2*s,.1*s,x,y,z,[1,.55,.18],{m:[80,0,170,0]});for(const a of[-1,1])for(const b of[-1,1])h.k(.018*s,.24*s,.018*s,x+a*.075*s,y,z+b*.075*s,J,{m});f(new T.ConeGeometry(.12*s,.1*s,4).rotateY(.785).translate(x,y+.2*s,z),J,m)};
  h.JERN=[140,170,0,0];h.IS=[50,0,16,0];h.MOERK=[250,1,0,0];return h}

/* ---------- Den døde skov ---------- */
/* Kong Halds høj: en jættestue. Store rå sten, en overligger, der hviler på dem, og højen bag */
NEDFORMER.ned_hoej=h=>{const{P,sten,k,r,ton}=h,S=[.105,.105,.1],MO=[.05,.066,.036];P.push(...h.skakt([.075,.074,.07],{vaad:[.05,.054,.046],lys:NEDGROEN}));
  for(const sd of[-1,1]){for(let i=0;i<4;i++)sten(.36,sd*(1.12+r(0,.12)),.12,.55-i*.8,ton(S),{sy:.95,sx:.75});sten(.52,sd*1.12,.75,-2.45,ton(S),{sy:1.95,sx:.85,y:.4*sd});sten(.5,sd*1.75,.45,-2.75,ton(S),{sy:1.3,sx:.8})}
  sten(.95,0,1.95,-2.5,ton(S),{sx:1.75,sy:.42,sz:.95,y:.05,z:.05});sten(.6,.15,2.32,-2.65,ton(MO),{sx:1.6,sy:.2,sz:.8,y:0});
  // højen, græsset på den og kongens runer, som gløder svagt
  h.o(1.5,0,.1,-3.55,1.35,1.12,.75,MO,[240,0,0,0],14);for(let i=0;i<26;i++){const a=r(-2.6,2.6);h.f(new h.T.ConeGeometry(.035,r(.2,.42),4).translate(a*.7,1.62-Math.abs(a)*.28,-3.3+r(-.2,.3)),ton([.085,.1,.05],.3),[240,0,0,0])}
  for(let i=0;i<5;i++)k(.03,.2,.03,-.5+i*.25,1.96,-1.63,[.3,1,.6],{z:r(-.5,.5),m:[120,0,90,0]});k(1.2,1.5,.05,0,.7,-2.75,[.004,.006,.005],{m:h.MOERK});return{dyb:1}};
/* Det endeløse dyb: en ring af stående sten med kæder, der går ned i mørket */
NEDFORMER.ned_dyb=h=>{const{P,k,r,ton,T}=h,S=[.062,.06,.072];P.push(...h.skakt([.05,.05,.06],{lys:NEDGROEN}),...h.kant([.08,.078,.09],.2));
  const st=(x,z,y,b,a)=>{h.sten(1,x,y*.42,z,ton(S,.15),{sx:b*.72,sy:y*.52,sz:b*.62,z:a,y:r(-.4,.4)});h.sten(1,x-Math.sin(a)*y*.3,y*.72,z,ton(S,.15),{sx:b*.55,sy:y*.32,sz:b*.5,z:a*1.6,y:r(-.4,.4)});h.sten(b*.7,x+r(-.2,.2),.05,z+.25,ton(S),{sy:.6});for(let i=0;i<2;i++)k(.035,.2,.05,x+(i-.5)*.1,y*.5+i*.13,z+b*.62,[.3,1,.62],{z:i?.6:-.5,m:[120,0,55,0]})};
  st(-1.35,-2.5,2.6,.42,-.12);st(1.35,-2.5,2.9,.44,.1);st(-.62,-3.0,3.3,.46,-.05);st(.66,-3.05,3.0,.44,.06);st(-1.65,-1.3,1.5,.34,-.18);st(1.65,-1.3,1.25,.34,.2);
  // tre kæder fra stenene mødes over hullet og går ned
  for(const[a,b]of[[[-1.2,2.0,-2.3],[0,-.9,-1.5]],[[1.2,2.2,-2.3],[0,-.9,-1.5]],[[0,2.6,-2.8],[0,-.9,-1.6]]]){const n=24;for(let i=0;i<=n;i++){const t=i/n,g=new T.TorusGeometry(.06,.019,4,8).scale(.7,1.1,1);if(i%2)g.rotateY(Math.PI/2);h.f(g.translate(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-.5*t*(1-t),a[2]+(b[2]-a[2])*t),[.075,.062,.058],h.JERN)}}
  return{dyb:1.15}};
/* hulerne i skoven: et hul under en væltet rodkage */
const nedRoedder=(h,c,n,top,svamp)=>{const{r}=h;for(let i=0;i<n;i++){const a=i/(n-1)*2-1,sd=a<0?-1:1;h.gren([[a*.25,top,-2.65],[a*1.05,top*.86+r(-.1,.2),-2.5+r(-.1,.2)],[a*1.45+sd*.1,top*.42,-2.35+r(-.2,.3)],[sd*(1.05+Math.abs(a)*.6),.08,-1.9+r(-.3,1.6)],[sd*(1.15+Math.abs(a)*.7),-.12,-1.3+r(-.2,1.6)]],r(.12,.19),.045,c)}
  if(svamp)for(let i=0;i<13;i++){const sd=i%2?1:-1,x=sd*r(1.02,1.5),z=r(-2.3,.5),y=r(.12,.24),t=r(.06,.13);h.s([x,0,z],[x,y,z],.022,.018,[.5,.46,.36]);h.o(t,x,y,z,1,.55,1,svamp,[140,0,85,0],7)}};
NEDFORMER.ned_rodhul=h=>{const{P,sten,r,ton}=h,TR=[.085,.064,.046],JO=[.052,.04,.03];P.push(...h.skakt([.06,.048,.036],{vaad:[.045,.04,.03],lys:NEDGROEN}));
  for(const sd of[-1,1])for(let i=0;i<6;i++)sten(r(.2,.32),sd*(1.05+r(0,.2)),.04,.6-i*.55,ton(JO),{sy:.7});
  h.o(1.0,0,1.05,-2.95,1.35,1.2,.42,JO,[245,0,0,0],12);nedRoedder(h,TR,9,2.15,[.75,.62,.4]);
  for(let i=0;i<13;i++){const a=i/12*Math.PI;h.gren([[Math.cos(a)*.7,1.15+Math.sin(a)*.8,-2.75],[Math.cos(a)*1.35,1.2+Math.sin(a)*1.3,-2.7+r(-.2,.2)],[Math.cos(a)*r(1.5,1.9),1.2+Math.sin(a)*r(1.5,2),-2.6+r(-.3,.4)]],.085,.02,TR)}
  h.s([0,1.2,-3],[.3,1.0,-4.3],.42,.36,TR,null,9);return{dyb:1}};

/* ---------- Sangskoven ---------- */
/* Den ældste rod: to levende rødder så tykke som træer bøjer sig over trappen, med blade og blomster */
const nedBlade=(h,x,y,z,s,n,c)=>{for(let i=0;i<n;i++){const a=h.r(0,6.28),d=h.r(0,s);h.o(h.r(.09,.17),x+Math.cos(a)*d*1.3,y+h.r(-.4,.4)*s,z+Math.sin(a)*d*.6,1.2,.55,1,h.ton(c,.35),[225,0,0,0],6)}};
NEDFORMER.ned_rod=h=>{const{P,sten,r,ton}=h,TR=[.07,.05,.031],MO=[.055,.095,.03];P.push(...h.skakt([.09,.08,.055],{vaad:[.05,.062,.036],lys:NEDGROEN}));
  for(const sd of[-1,1]){h.gren([[sd*1.75,-.25,.5],[sd*1.6,.45,-.9],[sd*1.45,1.5,-2.0],[sd*.85,2.55,-2.6],[-sd*.1,2.95,-2.7],[-sd*.75,2.7,-2.9]],.34,.17,TR,null,9);h.gren([[sd*1.2,-.2,.9],[sd*1.18,.2,-.2],[sd*1.3,.55,-1.4],[sd*1.55,1.4,-2.4],[sd*1.7,2.2,-2.8]],.17,.09,TR);h.gren([[sd*2.1,-.2,-.9],[sd*1.75,.5,-1.9],[sd*1.3,1.8,-2.6],[sd*.5,2.4,-2.75],[0,2.3,-2.6]],.2,.08,TR);
    for(let i=0;i<5;i++)sten(r(.16,.26),sd*(1.02+r(0,.12)),.03,.6-i*.6,ton(MO),{sy:.6})}
  for(const[x,y,s]of[[-1.2,2.35,.5],[1.25,2.4,.5],[0,3.1,.65],[-.6,2.9,.4],[.7,2.95,.4]])nedBlade(h,x,y,-2.6,s,11,[.09,.17,.045]);
  for(let i=0;i<16;i++){const x=r(-1.5,1.5);h.o(.055,x,3.2-Math.abs(x)*.5+r(-.3,.2),-2.25+r(-.2,.2),1,1,1,[.95,.72,.8],[150,0,60,0],6)}
  for(let i=0;i<9;i++){const x=-1+i*.25,l=r(.35,.9);h.gren([[x,2.6,-2.5],[x+.04,2.6-l*.5,-2.48],[x,2.6-l,-2.5]],.022,.012,[.06,.12,.035])}return{dyb:1.1}};
/* hulerne: en hul stub, som man går ned igennem */
NEDFORMER.ned_stub=h=>{const{P,r,ton,T}=h,B=[.105,.078,.05],MO=[.055,.095,.03];P.push(...h.skakt([.08,.062,.04],{vaad:[.05,.055,.03],lys:NEDGROEN}));
  // barken står i en halvkreds bag hullet, takket foroven
  for(let i=0;i<=16;i++){const a=(i/16*1.24-.12)*Math.PI,x=Math.cos(a)*1.32,z=-1.75-Math.sin(a)*1.0,y=(.75+Math.sin(Math.min(Math.max(a,0),Math.PI))*1.35)*r(.85,1.2);h.f(new T.CylinderGeometry(.13,.24,y,6).rotateX(-Math.sin(a)*.05).translate(x,y/2-.1,z),ton(B,.22));h.f(new T.ConeGeometry(.13,r(.2,.5),6).translate(x,y+.05,z),ton([.16,.12,.075],.2))}
  for(let i=0;i<8;i++){const sd=i%2?1:-1;h.gren([[sd*1.25,.4,-1.7+r(-.3,.2)],[sd*1.5,.12,-.9+i*.12],[sd*r(1.3,1.9),-.1,r(-.4,.8)]],.17,.05,B)}
  for(let i=0;i<9;i++){const a=r(.1,.9)*Math.PI;h.o(r(.14,.24),Math.cos(a)*1.32,r(.3,1.5),-1.62-Math.sin(a)*.95,1.2,.35,1,ton([.42,.27,.12],.25),[190,0,0,0],8)}nedBlade(h,-1.4,.2,-1.2,.4,9,MO);nedBlade(h,1.4,.2,-1.0,.4,9,MO);return{dyb:1}};

/* ---------- Tågemosen ---------- */
/* Den sunkne kro: gavlen stikker skævt op af mosen, og man går ned gennem kælderen */
NEDFORMER.ned_kro=h=>{const{P,k,r,ton,T}=h,TR=[.082,.062,.042],PU=[.15,.145,.105],TA=[.075,.066,.04];P.push(...h.skakt([.06,.066,.05],{vaad:[.036,.052,.034],lys:NEDGROEN,ru:160}),...h.kant([.082,.086,.066],.12));const n0=P.length,z=-2.6;
  k(2.9,2.0,.18,0,.85,z,PU);h.f(new T.CylinderGeometry(.001,1.45,1.35,4,1).rotateY(Math.PI/4).scale(1.41,1,.12).translate(0,2.52,z),PU);
  // bindingsværk, døren og to vinduer med lys i
  for(const x of[-1.42,-.6,.6,1.42])k(.14,2.05,.27,x,.85,z,ton(TR));for(const y of[.12,1.86])k(3.0,.15,.28,0,y,z,ton(TR));for(const sd of[-1,1]){k(.1,1.15,.26,sd*1.0,.62,z,ton(TR),{z:sd*.75});k(.17,2.1,.62,sd*.76,2.58,z,ton(TR),{z:sd*.83});k(1.0,.1,.24,sd*.0,2.3+sd*.02,z,ton(TR));
    k(.42,.42,.05,sd*1.0,1.4,z+.12,[1,.62,.24],{m:[90,0,105,0]});k(.04,.46,.08,sd*1.0,1.4,z+.14,TR);k(.48,.04,.08,sd*1.0,1.4,z+.14,TR)}
  k(1.06,1.75,.06,0,.75,z+.12,[.006,.009,.007],{m:h.MOERK});k(.6,1.6,.07,-.78,.78,z+.5,ton(TR),{y:-1.1});
  // tækket, som er groet til
  for(const sd of[-1,1])for(let i=0;i<5;i++)k(.55,.15,1.0-i*.03,sd*(1.72-i*.36),1.82+i*.38,z-.12,ton(i%2?TA:[.05,.07,.03]),{z:-sd*.82});
  // skiltet hænger i sin ene kæde
  k(1.0,.09,.09,1.55,1.78,z+.55,TR,{y:-.6});h.s([1.75,1.75,z+.72],[1.75,1.5,z+.74],.012,.012,[.1,.09,.08],h.JERN);k(.6,.42,.06,1.85,1.27,z+.75,[.14,.095,.05],{z:-.32});h.o(.12,1.85,1.27,z+.79,1,1,.4,[.4,.3,.12]);h.lygte(-1.15,1.72,z+.42,1.2);
  for(let i=n0;i<P.length;i++)P[i][0].translate(0,-.15,2.6).rotateZ(.09).translate(0,0,-2.6);
  for(let i=0;i<22;i++){const sd=i%2?1:-1,x=sd*r(1.15,1.8),zz=r(-2,.6),y=r(.5,1.15);h.s([x,-.05,zz],[x+r(-.15,.15),y,zz],.014,.01,ton([.1,.13,.05]));if(i%3===0)h.o(.035,x,y,zz,1,2.6,1,[.12,.075,.04],null,6)}return{dyb:.95}};
/* hulerne i mosen: et hul i tørven, støttet af skæve brædder, med sivlys */
NEDFORMER.ned_toerv=h=>{const{P,k,r,ton}=h,TR=[.085,.066,.044],TO=[.042,.036,.025];P.push(...h.skakt([.05,.042,.028],{vaad:[.034,.042,.026],lys:NEDGROEN,ru:150}));
  for(const sd of[-1,1]){for(let i=0;i<6;i++)k(.34,.3,.46,sd*(1.12+r(0,.1)),.08+r(0,.05),.5-i*.52,ton(TO),{y:r(-.12,.12),z:r(-.1,.1)});for(let i=0;i<3;i++)k(.3,.26,.44,sd*(1.18+r(0,.1)),.34,-.8-i*.5,ton(TO),{y:r(-.2,.2)});
    h.s([sd*1.0,-.2,-2.3],[sd*.82,2.0,-2.35],.085,.07,TR);h.s([sd*1.0,-.3,.55],[sd*1.05,.75,.6],.06,.05,TR)}
  h.s([-1.25,1.72,-2.32],[1.25,1.9,-2.3],.085,.075,TR);h.s([-1.05,1.1,-2.5],[1.1,.2,-2.45],.05,.05,TR);for(let i=0;i<7;i++)k(.24,1.25+r(-.2,.2),.05,-.82+i*.27,2.0,-2.75,ton(TR,.3),{x:-.75,z:r(-.06,.06)});
  k(1.7,1.5,.05,0,.75,-2.85,[.005,.007,.004],{m:h.MOERK});for(let i=0;i<5;i++)h.sten(.42,-1.3+i*.65,.25+r(0,.3),-3.05,ton(TO),{sy:.9});h.lygte(.0,1.4,-2.25,1.25);h.s([0,1.8,-2.3],[0,1.6,-2.25],.01,.01,TR);
  for(let i=0;i<26;i++){const sd=i%2?1:-1,x=sd*r(1.3,1.8),zz=r(-2.9,.3),y=r(.6,1.3);h.s([x,-.05,zz],[x+r(-.2,.2),y,zz],.015,.01,ton([.11,.14,.055]));if(i%3===0)h.o(.036,x,y,zz,1,2.6,1,[.13,.08,.04],null,6)}return{dyb:.95}};

/* ---------- Det store sand ---------- */
const nedSand=(h,L)=>{for(const[x,z,t,y]of L)h.o(t,x,-.08,z,1.2,y||.32,1,h.ton([.36,.255,.14],.08),[240,0,0,0],11)};
/* soltemplet: to skrå tårne og en solskive af guld over nedgangen */
NEDFORMER.ned_sol=h=>{const{P,k,r,ton,T}=h,S=[.29,.205,.115],GU=[.8,.5,.13],gm=[90,190,26,0];P.push(...h.skakt([.2,.145,.085],{vaad:[.12,.095,.06],lys:NEDGROEN}),...h.kant([.27,.195,.11],.13));
  for(const sd of[-1,1]){for(let j=0;j<8;j++){const b=.95-j*.055;for(let i=0;i<2;i++)k(b/2-.015,.33,.8-j*.045,sd*1.35+(i-.5)*b/2,.14+j*.345,-2.6,ton(S,.16))}k(.82,.14,.8,sd*1.35,2.93,-2.6,ton([.34,.24,.13]));
    // malede striber og tegn i stenen
    for(let j=0;j<4;j++){k(.3,.05,.03,sd*1.35,.7+j*.42,-2.17-j*.02,j%2?[.06,.2,.22]:[.42,.1,.05]);k(.07,.2,.03,sd*(1.35+r(-.08,.08)),.88+j*.42,-2.17-j*.02,[.1,.065,.035])}h.f(new T.CylinderGeometry(.02,.17,1.5,4).rotateY(.785).translate(sd*1.42,.75,.1),ton(S));h.f(new T.ConeGeometry(.1,.16,4).rotateY(.785).translate(sd*1.42,1.42,.1),GU,gm)}
  k(1.85,.4,.62,0,2.0,-2.6,ton(S));k(1.95,.1,.72,0,2.25,-2.6,GU,{m:gm});k(1.8,1.85,.05,0,.9,-2.8,[.012,.008,.004],{m:h.MOERK});
  h.f(new T.CylinderGeometry(.52,.52,.09,24).rotateX(Math.PI/2).translate(0,2.85,-2.55),GU,gm);h.f(new T.TorusGeometry(.38,.035,5,24).translate(0,2.85,-2.49),[1,.68,.2],[80,180,50,0]);for(let i=0;i<16;i++){const a=i/16*6.283,l=i%2?.2:.32;h.f(new T.ConeGeometry(.065,l,4).translate(0,.53+l/2,0).rotateZ(a).translate(0,2.85,-2.55),GU,gm)}
  h.o(.16,0,2.85,-2.5,1,1,.5,[1,.75,.3],[70,120,120,0]);nedSand(h,[[-1.75,-1.9,.7],[1.8,-2.1,.75],[-1.5,-.7,.4],[1.5,.3,.36]]);return{dyb:1}};
/* hulerne i ørkenen: en plyndret grav, halvt under sandet, med et sejl over */
NEDFORMER.ned_sandgrav=h=>{const{P,k,r,ton,T}=h,S=[.26,.185,.105],TR=[.15,.1,.06];P.push(...h.skakt([.19,.14,.08],{vaad:[.11,.09,.055],lys:NEDGROEN}),...h.kant([.26,.19,.11],.1));
  k(.4,1.5,.45,-1.05,.55,-2.45,ton(S),{z:.05});k(.4,1.15,.45,1.08,.4,-2.45,ton(S),{z:-.12});k(2.6,.32,.5,.05,1.32,-2.48,ton([.3,.215,.12]),{z:-.13});k(1.7,1.3,.05,0,.5,-2.65,[.012,.008,.004],{m:h.MOERK});for(let i=0;i<4;i++)k(.07,.17,.03,-.6+i*.38,1.37-i*.05,-2.21,[.1,.065,.035],{z:r(-.4,.4)});
  // sejlet på to stænger
  const top=[[-1.5,2.15,-1.7],[1.45,2.45,-1.9]];for(const[x,y,z]of top)h.s([x*1.05,-.2,z],[x,y,z],.045,.035,TR);{const g=new T.PlaneGeometry(1,1,8,4),p=g.attributes.position;for(let i=0;i<p.count;i++){const u=p.getX(i)+.5,v=p.getY(i)+.5;p.setXYZ(i,-1.5+u*2.95,2.15+u*.3+v*.35-Math.sin(u*Math.PI)*.16,-1.75-v*1.35-u*.15)}g.computeVertexNormals();h.f(g,[.42,.13,.07],[230,0,0,0]);const b=g.clone();b.setIndex([...b.index.array].reverse());b.computeVertexNormals();h.f(b,[.3,.09,.05],[230,0,0,0])}
  h.lathe=0;for(const[x,z,s]of[[-1.35,.35,.9],[1.4,-.6,1.1],[1.55,-.25,.7]]){h.o(.17*s,x,.17*s,z,1,1.15,1,ton([.33,.17,.08]),[190,0,0,0],10);h.f(new T.CylinderGeometry(.09*s,.07*s,.1*s,9).translate(x,.38*s,z),ton([.36,.19,.09]))}
  nedSand(h,[[-1.55,-2.3,.85,.6],[1.6,-2.5,.9,.62],[0,-3.2,1.4,.62],[-1.5,-.9,.42],[1.45,.35,.32]]);return{dyb:1}};

/* ---------- Slaggemarken ---------- */
/* Glødedybet: munden på en højovn af jernplader, med slagger, der løber, og et rør på hver side */
NEDFORMER.ned_esse=h=>{const{P,k,r,ton,T}=h,J=[.05,.045,.045],S=[.045,.04,.04],G=[1,.3,.05],gl=[120,0,200,0];P.push(...h.skakt([.045,.04,.04],{lys:NEDGROEN}),...h.kant([.06,.052,.05],.16));
  h.mur(-1.5,1.5,0,2.5,-2.7,.5,S,(x,y)=>Math.abs(x)<.75&&y<1.5-Math.abs(x)*.4);k(1.6,1.7,.05,0,.8,-2.75,[.008,.004,.003],{m:h.MOERK});
  for(let i=0;i<9;i++){const a=i/8*Math.PI;k(.3,.2,.62,Math.cos(a)*.86,.85+Math.sin(a)*.8,-2.62,ton(J),{z:a+Math.PI/2,m:h.JERN})}for(const y of[.5,1.95,2.5])for(const x of[-1.35,-1.1,1.1,1.35])h.o(.05,x,y,-2.38,1,1,.6,[.1,.09,.085],h.JERN,6);
  k(3.2,.16,.62,0,2.55,-2.7,J,{m:h.JERN});h.f(new T.CylinderGeometry(.42,.75,1.0,10).translate(0,3.1,-2.85),ton(J),h.JERN);h.f(new T.TorusGeometry(.43,.06,6,14).rotateX(Math.PI/2).translate(0,3.6,-2.85),J,h.JERN);h.f(new T.CylinderGeometry(.36,.36,.04,12).translate(0,3.6,-2.85),G,gl);
  for(const sd of[-1,1]){h.s([sd*1.75,-.1,-2.5],[sd*1.75,2.2,-2.5],.17,.17,J,h.JERN,9);h.gren([[sd*1.75,2.2,-2.5],[sd*1.7,2.55,-2.55],[sd*1.35,2.75,-2.7],[sd*.6,2.9,-2.8]],.17,.15,J,h.JERN,9);for(const y of[.4,1.3,2.1])h.f(new T.TorusGeometry(.18,.035,5,12).rotateX(Math.PI/2).translate(sd*1.75,y,-2.5),[.08,.07,.065],h.JERN);
    // en rende med gammel, glødende slagge langs trappen
    for(let i=0;i<6;i++){h.sten(r(.17,.25),sd*(1.28+r(0,.1)),.08,.5-i*.52,ton([.035,.03,.03]),{sy:.7});k(.07,.03,.3,sd*1.12,.17,.4-i*.5,G,{y:r(-.6,.6),m:gl})}}return{dyb:1}};
/* Spejlsalen: høje skår af sort glas i en ramme af jern */
NEDFORMER.ned_spejl=h=>{const{P,k,r,ton,T}=h,J=[.07,.058,.06],GL=[.055,.06,.095],gm=[20,90,8,0];P.push(...h.skakt([.05,.046,.06],{lys:NEDGROEN,ru:120}),...h.kant([.065,.06,.075],.14));
  const skaar=(x,z,b,y,a,ry)=>{const s=new T.Shape();s.moveTo(-b/2,0);s.lineTo(b/2,0);s.lineTo(b*.42,y*.8);s.lineTo(b*.05,y);s.lineTo(-b*.46,y*.66);const g=new T.ExtrudeGeometry(s,{depth:.07,bevelEnabled:true,bevelSize:.025,bevelThickness:.025,bevelSegments:1});h.f(g.rotateZ(a).rotateY(ry).translate(x,-.1,z),ton(GL,.2),gm)};
  skaar(-1.25,-2.55,.75,2.5,.1,.35);skaar(1.25,-2.6,.8,2.8,-.09,-.35);skaar(-1.6,-1.5,.5,1.35,.2,.7);skaar(1.62,-1.4,.5,1.1,-.22,-.7);skaar(-1.95,-2.5,.5,1.4,.3,.4);skaar(1.95,-2.6,.5,1.6,-.3,-.4);
  // det ovale spejl i midten: ramme, glas og en revne
  h.f(new T.TorusGeometry(.8,.09,7,28).scale(1,1.5,1).translate(0,1.35,-2.7),ton([.2,.15,.08]),[110,180,0,0]);h.f(new T.CylinderGeometry(.79,.79,.04,28).rotateX(Math.PI/2).scale(1,1.5,1).translate(0,1.35,-2.75),[.06,.11,.12],[14,150,30,0]);for(let i=0;i<10;i++){const a=i/10*6.283;h.f(new T.ConeGeometry(.07,.28,4).translate(0,.14,0).rotateZ(a-1.571).translate(Math.cos(a)*.86,1.35+Math.sin(a)*1.29,-2.7),J,h.JERN)}
  h.gren([[-.5,2.1,-2.71],[-.12,1.6,-2.71],[.08,1.2,-2.71],[-.05,.7,-2.71]],.014,.008,[.6,1,.85],[60,0,110,0],4);h.gren([[.08,1.2,-2.71],[.35,1.35,-2.71],[.6,1.2,-2.71]],.012,.006,[.6,1,.85],[60,0,110,0],4);
  for(let i=0;i<16;i++){const sd=i%2?1:-1;h.f(new T.TetrahedronGeometry(r(.06,.14)).scale(1,.4,1).rotateY(r(0,6)).translate(sd*r(1.05,1.6),.06,r(-1.9,.6)),ton(GL),gm)}return{dyb:1}};
/* Klokkens bund: en revnet klokke hænger i et galgetræ af jern over hullet */
NEDFORMER.ned_klokke=h=>{const{P,k,r,ton,T}=h,J=[.055,.048,.047],BR=[.2,.125,.055],bm=[125,190,0,0];P.push(...h.skakt([.05,.043,.042],{lys:NEDGROEN}),...h.kant([.07,.06,.056],.16));
  for(const sd of[-1,1]){h.s([sd*1.75,-.2,-2.1],[sd*1.15,3.05,-2.7],.14,.11,J,h.JERN,6);h.s([sd*1.75,-.2,-3.2],[sd*1.15,3.05,-2.7],.14,.11,J,h.JERN,6);h.s([sd*1.6,.75,-2.2],[sd*1.6,.75,-3.1],.06,.06,J,h.JERN)}h.s([-1.55,3.0,-2.7],[1.55,3.0,-2.7],.13,.13,J,h.JERN,8);for(const x of[-.24,.24])h.f(new T.TorusGeometry(.17,.045,6,12).rotateY(1.571).translate(x,2.9,-2.7),J,h.JERN);
  const a0=.38,L=[[.02,2.75],[.32,2.7],[.42,2.5],[.48,2.0],[.6,1.55],[.86,1.22],[.9,1.14]],g=new T.LatheGeometry(L.map(p=>new T.Vector2(...p)),26,a0,5.6);h.f(g.translate(0,0,-2.7),BR,bm);const i2=new T.LatheGeometry([...L].reverse().map(([x,y])=>new T.Vector2(Math.max(.01,x-.05),y)),26,a0,5.6);h.f(i2.translate(0,0,-2.7),[.05,.032,.016],bm);
  for(const[y,t]of[[2.42,.45],[1.42,.7],[1.2,.88]])h.f(new T.TorusGeometry(t,.035,5,30,5.6).rotateX(Math.PI/2).rotateY(-a0+1.571+.0).translate(0,y,-2.7),ton([.27,.17,.075]),bm);h.s([0,2.4,-2.7],[.12,1.05,-2.6],.035,.045,J,h.JERN);h.o(.15,.13,.98,-2.6,1,1,1,J,h.JERN);
  for(let i=0;i<9;i++){const sd=i%2?1:-1;h.sten(r(.16,.28),sd*r(1.15,1.45),.06,r(-2,.6),ton([.036,.031,.031]),{sy:.7})}for(let i=0;i<5;i++)h.f(new T.CylinderGeometry(.3,.34,.05,6,1,true,0,1.1).rotateX(r(.8,1.5)).rotateY(r(0,6)).translate((i%2?1:-1)*r(1.2,1.6),.12,r(-1.4,.5)),BR,bm);return{dyb:1}};
/* hulerne i Slaggemarken: en gammel mineskakt med hejs */
const nedSkakt=(h,S,TR,o={})=>{const{P,k,r,ton,T}=h;P.push(...h.skakt(S,{lys:NEDGROEN}));for(const sd of[-1,1]){for(let i=0;i<6;i++)h.sten(r(.2,.32),sd*(1.13+r(0,.15)),.06,.6-i*.55,ton(o.sten||S),{sy:.75});k(.2,2.2,.2,sd*1.0,.95,-2.35,ton(TR),{z:sd*.06});k(.17,1.0,.17,sd*.72,1.75,-2.33,ton(TR),{z:sd*.8});k(.16,.95,.16,sd*1.02,.35,.62,ton(TR))}
  k(2.5,.24,.26,0,2.1,-2.35,ton(TR),{z:.03});for(let i=0;i<5;i++)k(.42,.07,1.1,-.84+i*.42,2.3+r(-.02,.03),-2.7,ton(TR,.3),{x:.15});k(1.8,2.0,.05,0,.95,-2.95,[.006,.005,.004],{m:h.MOERK})};
NEDFORMER.ned_skakt=h=>{const{k,r,ton,T}=h,J=[.07,.06,.055],TR=[.075,.056,.042];nedSkakt(h,[.05,.044,.042],TR,{sten:[.045,.038,.037]});for(let i=0;i<4;i++)h.sten(.55,-1.35+i*.9,.45+r(0,.35),-3.15,ton([.045,.038,.037]),{sy:1.2});
  // hejset: hjul, kæde og en spand
  for(const sd of[-1,1])h.s([sd*.35,2.2,-2.35],[0,3.1,-1.75],.05,.045,J,h.JERN);h.f(new T.TorusGeometry(.26,.045,6,18).rotateY(1.571).translate(0,3.05,-1.75),J,h.JERN);for(let i=0;i<4;i++)k(.03,.5,.03,0,3.05,-1.75,J,{x:i*.785,m:h.JERN});h.s([0,3.0,-1.5],[0,.95,-1.5],.016,.016,[.12,.1,.09],h.JERN);h.f(new T.CylinderGeometry(.2,.15,.3,10).translate(0,.7,-1.5),ton(J),h.JERN);h.f(new T.TorusGeometry(.18,.014,4,12,Math.PI).translate(0,.84,-1.5),J,h.JERN);
  for(let i=0;i<5;i++)k(.06,.03,.26,(i%2?1:-1)*r(1.2,1.45),.2,r(-1.7,.3),[1,.3,.05],{y:r(0,3),m:[120,0,190,0]});h.lygte(-1.0,1.5,-2.1,1.1);return{dyb:1}};

/* ---------- Vindeby ---------- */
/* rådhuset: gavlen med trappetrin, uret, der er gået i stå, og de to døre på klem */
NEDFORMER.ned_raadhus=h=>{const{P,k,r,ton,T}=h,M=[.17,.075,.052],S=[.17,.16,.14],TR=[.075,.05,.034];P.push(...h.skakt([.105,.098,.088],{lys:NEDGROEN}),...h.kant([.15,.142,.128],.15));
  h.mur(-1.5,1.5,0,2.24,-2.75,.45,M,(x,y)=>Math.abs(x)<.62&&y<1.55);h.mur(-1.12,1.12,2.24,2.8,-2.75,.45,M);h.mur(-.75,.75,2.8,3.36,-2.75,.45,M);for(const[x,y,b]of[[1.31,2.28,.46],[.94,2.84,.46],[0,3.4,1.6]])for(const sd of x?[-1,1]:[1])k(b,.09,.6,sd*x,y,-2.75,ton(S));
  for(const sd of[-1,1]){for(let i=0;i<6;i++)k(i%2?.3:.22,.26,.56,sd*.74,.13+i*.27,-2.7,ton(S));k(.55,1.5,.07,sd*.78,.76,-2.28,ton(TR),{y:sd*1.15});for(const y of[.35,1.15])k(.5,.06,.09,sd*.78,y,-2.28,[.06,.05,.045],{y:sd*1.15,m:h.JERN});
    k(.3,.5,.05,sd*1.12,1.35,-2.5,[1,.6,.25],{m:[90,0,80,0]});k(.38,.07,.14,sd*1.12,1.07,-2.48,S);k(.03,.5,.07,sd*1.12,1.35,-2.48,TR);k(.32,.03,.07,sd*1.12,1.38,-2.48,TR);
    // gelænder ned langs trappen og en lygte på hver side
    for(let i=0;i<5;i++)h.f(new T.CylinderGeometry(.06,.085,.5,8).translate(sd*1.06,.35,.45-i*.5),ton(S));k(.2,.1,2.45,sd*1.06,.63,-.55,ton(S));k(.28,.85,.28,sd*1.06,.4,.72,ton(S));h.lygte(sd*1.06,1.05,.72,1.3)}
  for(let i=0;i<7;i++){const a=i/6*Math.PI;k(.26,.2,.56,Math.cos(a)*.66,1.52+Math.sin(a)*.42,-2.7,ton(S),{z:a+1.571})}k(1.3,1.9,.05,0,.85,-2.85,[.01,.007,.005],{m:h.MOERK});
  h.f(new T.CylinderGeometry(.38,.38,.08,26).rotateX(1.571).translate(0,2.72,-2.5),[.55,.5,.38],[170,0,60,0]);h.f(new T.TorusGeometry(.39,.05,6,26).translate(0,2.72,-2.47),[.3,.2,.07],[110,180,0,0]);k(.035,.3,.02,0,2.84,-2.45,[.02,.015,.01]);k(.035,.2,.02,.035,2.8,-2.45,[.02,.015,.01],{z:-.35});for(let i=0;i<12;i++){const a=i/12*6.283;k(.025,.06,.02,Math.sin(a)*.31,2.72+Math.cos(a)*.31,-2.45,[.03,.02,.015],{z:-a})}
  h.s([0,3.4,-2.75],[0,4.0,-2.75],.03,.015,[.06,.05,.045],h.JERN);h.k(.4,.03,.03,0,3.8,-2.75,[.06,.05,.045],{m:h.JERN});return{dyb:.95}};
/* hulerne i Vindeby: en kælderlem med to slåede fløje, tønder og en lygte */
NEDFORMER.ned_kaelder=h=>{const{P,k,r,ton,T}=h,S=[.13,.12,.105],TR=[.1,.068,.042],J=[.06,.05,.046];P.push(...h.skakt([.1,.092,.08],{lys:NEDGROEN}),...h.kant(S,.12));
  for(const sd of[-1,1]){for(let i=0;i<4;i++)k(.27,.07,2.1,sd*(1.12+i*.21),.28+i*.18,-.85,ton(TR,.25),{z:sd*.72});for(const z of[-1.6,-.1])k(1.05,.05,.12,sd*1.44,.61,z,J,{z:sd*.72,m:h.JERN});h.f(new T.TorusGeometry(.09,.02,5,12).rotateY(sd*.8).translate(sd*1.72,.93,-.85),J,h.JERN)}
  // bagmuren af mursten med et lille skur over
  h.mur(-1.25,1.25,0,1.15,-2.55,.35,[.16,.072,.05],null,.2);for(const sd of[-1,1]){k(.14,1.9,.14,sd*1.15,.9,-2.35,ton(TR));k(.12,.7,.12,sd*.9,1.6,-2.3,ton(TR),{z:sd*.8})}for(let j=0;j<4;j++)for(let i=0;i<7;i++)k(.44,.05,.36,-1.3+i*.43,1.95+j*.14,-1.98-j*.27,ton([.13,.055,.04],.25),{x:.48});
  for(const[x,z,s]of[[-1.65,-2.4,1],[1.7,-2.5,.95]]){h.f(new T.CylinderGeometry(.24*s,.24*s,.75*s,12,3).translate(x,.37*s,z),ton(TR));h.f(new T.CylinderGeometry(.27*s,.27*s,.3*s,12).translate(x,.37*s,z),ton(TR));for(const y of[.15,.6])h.f(new T.TorusGeometry(.255*s,.02,5,16).rotateX(1.571).translate(x,y*s,z),J,h.JERN)}h.lygte(0,1.5,-2.05,1.35);h.s([0,1.95,-2.05],[0,1.7,-2.05],.012,.012,J);return{dyb:1}};

/* ---------- Hvidvidden ---------- */
const nedSne=(h,L)=>{for(const[x,y,z,t,sy]of L)h.o(t,x,y,z,1.25,sy||.3,1,h.ton([.58,.63,.7],.05),[230,0,0,0],11)};
const nedTapper=(h,x0,x1,y,z,n)=>{for(let i=0;i<n;i++){const l=h.r(.18,.6);h.f(new h.T.ConeGeometry(h.r(.03,.06),l,5).rotateX(Math.PI).translate(h.r(x0,x1),y-l/2,z+h.r(-.06,.06)),[.42,.6,.78],[45,0,16,0])}};
/* Stjernetårnet: foden af et rundt tårn med stjerner i stenen og en ring af messing */
NEDFORMER.ned_taarn=h=>{const{P,k,r,ton,T}=h,S=[.12,.135,.175],ME=[.5,.36,.13],mm=[90,190,14,0];P.push(...h.skakt([.09,.1,.13],{vaad:[.07,.09,.12],lys:NEDGROEN}),...h.kant([.13,.145,.185],.14));
  // muren buer rundt bag døren og er brudt af foroven
  for(let j=0;j<11;j++)for(let i=0;i<13;i++){const a=(i+(j%2)*.5)/12.5*Math.PI,x=Math.cos(a)*1.55,z=-3.35+Math.sin(a)*.95,y=.14+j*.29;if(Math.abs(x)<.6&&y<1.7||j>7+2.4*Math.sin(i*1.9))continue;k(.42,.275,.34,x,y,z,ton(S,.2),{y:-a+1.571})}
  for(const sd of[-1,1])for(let i=0;i<6;i++)k(.24,.27,.45,sd*.68,.14+i*.28,-2.36,ton([.16,.18,.23]));for(let i=0;i<7;i++){const a=i/6*Math.PI;k(.27,.22,.45,Math.cos(a)*.62,1.68+Math.sin(a)*.5,-2.36,ton([.16,.18,.23]),{z:a+1.571})}k(1.3,2.1,.05,0,.95,-2.6,[.008,.01,.014],{m:h.MOERK});
  // himmelkuglen over døren
  for(const[a,b,t]of[[0,0,.55],[1.1,.4,.5],[-.9,.8,.45]])h.f(new T.TorusGeometry(t,.028,5,28).rotateX(a).rotateY(b).translate(0,2.95,-2.3),ME,mm);h.o(.13,0,2.95,-2.3,1,1,1,[.65,.85,1],[60,0,200,0],10);h.s([0,2.2,-2.35],[0,2.45,-2.3],.06,.04,ME,mm);
  for(const[x,y]of[[-1.05,1.5],[1.05,1.7],[-.95,2.3],[.98,2.45],[-1.2,.8],[1.2,.95]])for(let i=0;i<3;i++)k(.03,.17,.02,x,y,-2.36-Math.abs(x)*.0+.0,[.6,.85,1],{z:i*1.047,m:[80,0,150,0]});
  nedSne(h,[[-1.6,-.05,-2.1,.6],[1.6,-.05,-2.1,.62],[-1.35,2.6,-3.0,.3],[1.3,2.85,-3.0,.3],[-1.35,0,-.6,.36],[1.35,0,.2,.33]]);nedTapper(h,-.55,.55,2.05,-2.18,7);return{dyb:1}};
/* Ulvenes hi: en hule under en klippe, med sne på og ben foran */
NEDFORMER.ned_ulvehi=h=>{const{P,sten,r,ton,T}=h,S=[.12,.125,.14],BE=[.42,.39,.32];P.push(...h.skakt([.085,.09,.105],{vaad:[.1,.125,.16],lys:NEDGROEN,ru:120}));
  for(const sd of[-1,1]){for(let i=0;i<5;i++)sten(r(.26,.38),sd*(1.18+r(0,.15)),.08,.55-i*.62,ton(S),{sy:.8});sten(.75,sd*1.3,.6,-2.6,ton(S),{sy:1.35,sx:.8});sten(.55,sd*1.85,.35,-2.4,ton(S))}sten(1.15,0,1.95,-2.75,ton(S),{sx:1.6,sy:.6,y:.1});sten(.7,-.5,2.5,-3.0,ton(S),{sy:.8});h.o(.95,0,.7,-2.75,1.1,1.2,.15,[.006,.008,.011],h.MOERK);
  // to spidse sten som ører og tapper som tænder: indgangen ligner et gab
  for(const sd of[-1,1])h.f(new T.ConeGeometry(.3,.95,4).scale(1,1,.6).rotateZ(-sd*.22).translate(sd*.95,2.75,-2.6),ton(S));for(let i=0;i<8;i++){const x=-.75+i*.215,l=i===1||i===6?.62:r(.2,.36);h.f(new T.ConeGeometry(.075,l,5).rotateX(Math.PI).translate(x,1.5-Math.abs(x)*.22-l/2,-2.0),[.5,.66,.82],h.IS)}
  nedSne(h,[[0,2.55,-2.75,1.05,.24],[-1.6,-.05,-1.8,.55],[1.6,-.05,-1.7,.55],[-1.5,1.3,-2.6,.4],[1.5,1.3,-2.6,.4]]);
  for(let i=0;i<4;i++){const x=1.15+(i%2)*.18,z=-.9+i*.28;h.f(new T.TorusGeometry(.24,.022,5,10,2.4).rotateY(1.4).translate(x,.12,z),BE,[180,0,0,0])}h.o(.15,-1.25,.2,.15,1,.9,1.35,BE,[180,0,0,0]);h.o(.09,-1.25,.16,.36,.8,.7,1.5,BE,[180,0,0,0]);for(const d of[-1,1])h.o(.035,-1.25+d*.08,.23,.31,1,1,1,[.01,.01,.01],h.MOERK,5);
  for(let i=0;i<5;i++){const x=(i%2?1:-1)*r(1.05,1.5),z=r(-1,.7);h.s([x,.12,z],[x+r(-.25,.25),.13,z+r(-.25,.25)],.026,.022,BE)}return{dyb:.9}};
/* hulerne på Hvidvidden: en sprække i isen mellem blå isflager */
NEDFORMER.ned_isrev=h=>{const{P,r,ton,T}=h,I=[.12,.25,.38];P.push(...h.skakt([.12,.19,.26],{vaad:[.08,.17,.24],lys:NEDGROEN,ru:70}));
  for(const sd of[-1,1])for(let i=0;i<8;i++){const z=.65-i*.42,y=.3+i*.21+r(-.1,.25);h.krys(sd*(1.12+r(0,.2)),-.2,z,r(.2,.29),y+.35,r(-.15,.1),-sd*r(.1,.38),ton(I,.2),h.IS)}
  for(let i=0;i<7;i++){const x=-1.1+i*.37;h.krys(x,-.2,-2.75+r(-.1,.1),r(.24,.34),2.5-Math.abs(x)*.55+r(-.2,.3),r(-.14,.02),-x*.22,ton(I,.2),h.IS)}
  nedSne(h,[[-1.65,-.05,-.4,.5],[1.65,-.05,-.7,.52],[-1.7,-.05,-2,.6],[1.7,-.05,-2.1,.6],[0,-.05,-3.2,1]]);return{dyb:1.2}};

/* ---------- Krystaltinderne ---------- */
const nedKC=[[.3,.2,.52],[.2,.3,.55],[.4,.22,.46]],nedKrys=(h,x,z,n,l,b=.3)=>{for(let i=0;i<n;i++){const a=i/n*6.283+h.r(-.4,.4),d=i?h.r(.1,b):0,v=i?h.r(.25,.6):.05;h.krys(x+Math.cos(a)*d,-.15,z+Math.sin(a)*d,h.r(.09,.15)*(i?1:1.5),l*(i?h.r(.4,.75):1),Math.sin(a)*v,-Math.cos(a)*v,h.ton(nedKC[i%3],.15),[40,0,34,0])}};
/* Den syngende grotte: krystaller i to rækker som orgelpiber og en buet klippe */
NEDFORMER.ned_syng=h=>{const{P,sten,r,ton}=h,S=[.095,.095,.12];P.push(...h.skakt([.075,.075,.1],{lys:NEDGROEN,ru:140}));
  for(let i=0;i<9;i++){const x=(i-4)*.36,a=Math.abs(i-4);h.krys(x,a<2?1.75:-.2,-2.6-(a%2)*.12,.17,(a<2?1.35:3.1)-a*.24,0,-x*.09,ton(nedKC[i%3],.12),[34,0,40,0])}
  for(const sd of[-1,1]){sten(.62,sd*1.75,.4,-2.7,ton(S),{sy:1.3});for(let i=0;i<5;i++)sten(r(.24,.36),sd*(1.17+r(0,.12)),.06,.55-i*.6,ton(S),{sy:.8});nedKrys(h,sd*1.5,-1.35,6,1.15);nedKrys(h,sd*1.35,.35,4,.6,.2)}sten(.75,0,1.75,-2.8,ton(S),{sx:1.6,sy:.42,y:0});h.k(1.5,1.7,.05,0,.75,-2.85,[.007,.006,.012],{m:h.MOERK});return{dyb:1.1}};
/* hulerne i tinderne: en mine med tømmer, skinner og en vogn med krystaller */
NEDFORMER.ned_mine=h=>{const{k,r,ton,T}=h,S=[.08,.08,.1],TR=[.105,.074,.048],J=[.085,.075,.07];nedSkakt(h,S,TR,{sten:[.1,.1,.125]});for(let i=0;i<5;i++)h.sten(.6,-1.6+i*.8,.5+(i%4?.5:0),-3.25,ton([.1,.1,.125]),{sy:1.35});
  for(const sd of[-1,1])h.s([sd*.36,.02,1.35],[sd*.36,.02,.72],.025,.025,J,h.JERN,4);for(let i=0;i<3;i++)k(1.0,.05,.12,0,-.0,.8+i*.24,ton(TR));
  k(.62,.36,.8,1.62,.42,-1.1,ton(J),{y:.2,m:h.JERN});for(const a of[-1,1])for(const b of[-1,1])h.f(new T.CylinderGeometry(.13,.13,.05,10).rotateZ(1.571).translate(1.62+a*.3,.14,-1.1+b*.25),[.05,.045,.042],h.JERN);for(let i=0;i<6;i++)h.krys(1.62+r(-.2,.2),.5,-1.1+r(-.28,.28),.08,r(.25,.45),r(-.5,.5),r(-.5,.5),ton(nedKC[i%3]),[40,0,40,0]);
  nedKrys(h,-1.55,-1.7,6,1.0);nedKrys(h,-1.4,.2,4,.5,.18);h.lygte(.0,1.72,-2.15,1.25);h.s([-1.35,.05,-.65],[-1.2,1.05,-1.1],.03,.025,TR);h.gren([[-1.55,.95,-1.0],[-1.2,1.1,-1.1],[-.92,.92,-1.2]],.045,.02,J,h.JERN);return{dyb:1}};

/* ---------- Vejene mellem landene ---------- */
/* Porten ligner det land, vejen fører hen til, og de små blå lys siger, at det er en vej (PORTF.land) */
const vejLys=(h,x,y,z,s=1)=>{h.o(.085*s,x,y,z,1,1.25,1,[.42,.72,1],[60,0,215,0],8)},vejFlise=(h,c,n=26,l=[-2.2,1.1],b=1.15)=>{for(let i=0;i<n;i++)h.k(h.r(.3,.55),.07,h.r(.28,.5),h.r(-b,b),-.012+h.r(0,.014),h.r(...l),h.ton(c,.2),{y:h.r(-.3,.3)})};
/* Askeporten: palisade af spidse stammer, to skjolde og lejrens faner */
NEDFORMER.vej_camp=h=>{const{k,s,r,ton,T}=h,TR=[.105,.074,.047],J=[.07,.06,.055];for(const sd of[-1,1]){for(let i=0;i<5;i++){const x=sd*(1.75+i*.33),y=i?r(1.7,2.1):2.7;s([x,-.2,-.1+i*.05],[x+r(-.03,.03),y,-.1+i*.05],i?.16:.21,i?.15:.18,ton(TR),null,8);h.f(new T.ConeGeometry(i?.15:.18,.42,8).translate(x,y+.2,-.1+i*.05),ton([.17,.125,.08]))}
    s([sd*1.6,1.15,.1],[sd*3.2,1.05,.22],.06,.06,TR);s([sd*1.6,.45,.12],[sd*3.2,.4,.24],.06,.06,TR);h.f(new T.CylinderGeometry(.33,.33,.07,14).rotateX(1.571).translate(sd*2.25,1.1,.26),ton([.3,.09,.05]));h.f(new T.TorusGeometry(.33,.035,5,16).translate(sd*2.25,1.1,.3),[.2,.17,.14],h.JERN);h.o(.09,sd*2.25,1.1,.32,1,1,.7,[.5,.36,.13],h.JERN);
    k(.42,1.15,.025,sd*1.75,1.75,.17,[.44,.12,.05],{z:sd*.02});k(.44,.09,.03,sd*1.75,2.32,.17,[.55,.38,.12]);k(.15,.32,.03,sd*1.75,1.8,.19,[.6,.42,.14],{z:.785});vejLys(h,sd*1.75,2.58,.24)}
  if(h.over){k(3.9,.2,.24,0,2.82,-.1,ton(TR));k(3.4,.13,.18,0,3.12,-.1,ton(TR));h.o(.2,0,3.0,.05,1,1,.5,[.6,.42,.14],h.JERN);for(const sd of[-1,1])s([sd*1.75,2.2,-.1],[sd*1.15,2.8,-.1],.07,.07,TR)}};
/* Gravmarken: en kirkegårdslåge af smedejern mellem to stenpiller */
NEDFORMER.vej_mark=h=>{const{k,s,r,ton,T}=h,S=[.105,.107,.112],J=[.055,.052,.055],m=h.JERN;vejFlise(h,[.085,.087,.09]);for(const sd of[-1,1]){for(let j=0;j<6;j++)k(.56-(j%2)*.03,.33,.56-(j%2)*.03,sd*1.85,.16+j*.34,0,ton(S));k(.74,.14,.74,sd*1.85,2.12,0,ton(S));h.o(.24,sd*1.85,2.4,0,1,1,1,ton(S),null,11);
    h.mur(sd>0?2.15:-3.3,sd>0?3.3:-2.15,0,.62,0,.3,S);for(let i=0;i<4;i++){s([sd*(2.3+i*.28),.6,0],[sd*(2.3+i*.28),1.5,0],.02,.02,J,m,5);h.f(new T.ConeGeometry(.045,.16,4).translate(sd*(2.3+i*.28),1.56,0),J,m)}s([sd*2.1,1.3,0],[sd*3.3,1.3,0],.022,.022,J,m,5);
    // lågen står åben udad
    const a=sd*1.05,X=d=>sd*1.55-Math.sin(a)*0-sd*Math.cos(1.25)*d,Z=d=>-Math.sin(1.25)*d;for(let i=0;i<6;i++){const d=.05+i*.23,y=1.35+Math.sin(i/5*1.57)*.35;s([X(d),.12,Z(d)],[X(d),y,Z(d)],.019,.019,J,m,5);h.f(new T.ConeGeometry(.04,.14,4).translate(X(d),y+.06,Z(d)),J,m)}for(const y of[.3,1.15])s([X(0),y,Z(0)],[X(1.2),y,Z(1.2)],.022,.022,J,m,5);
    vejLys(h,sd*1.85,1.55,.36);k(.2,.32,.1,sd*1.85,1.55,.3,J,{m});k(.4,.75,.13,sd*2.65,.3,.75,ton(S),{z:sd*.09,y:sd*.2});h.o(.2,sd*2.62,.68,.75,1,.8,.33,ton(S))}
  if(h.over){const n=12;for(const y of[0,.28])for(let i=0;i<n;i++){const p=t=>[Math.cos(t)*1.72,2.15+y+Math.sin(t)*(.75+y*.4),0];s(p(i/n*Math.PI),p((i+1)/n*Math.PI),.03,.03,J,m,5)}for(let i=1;i<n;i++){const t=i/n*Math.PI;s([Math.cos(t)*1.72,2.15+Math.sin(t)*.75,0],[Math.cos(t)*1.72,2.43+Math.sin(t)*.86,0],.017,.017,J,m,4)}k(.06,.62,.06,0,3.55,0,J,{m});k(.36,.06,.06,0,3.62,0,J,{m})}};
/* Den døde skov: to døde træer, der har grebet fat i hinanden */
NEDFORMER.vej_skov=h=>{const{s,r,ton}=h,B=[.075,.056,.044];for(const sd of[-1,1]){h.gren([[sd*2.15,-.2,.1],[sd*1.85,.7,0],[sd*2.0,1.6,-.05],[sd*1.6,2.5,0]],.34,.2,B,null,9);h.gren([[sd*2.0,1.6,-.05],[sd*2.5,2.2,.05],[sd*2.8,2.9,-.1],[sd*3.3,3.2,0]],.14,.03,B);h.gren([[sd*2.7,2.6,0],[sd*3.1,2.5,.3],[sd*3.4,2.8,.4]],.06,.02,B);h.gren([[sd*1.95,1.0,0],[sd*2.6,1.4,-.4],[sd*2.9,1.9,-.5]],.09,.02,B);
    for(let i=0;i<5;i++){const a=r(0,6.28);h.gren([[sd*2.1,.15,.1],[sd*2.1+Math.cos(a)*.5,.08,.1+Math.sin(a)*.5],[sd*2.1+Math.cos(a)*1.0,-.1,.1+Math.sin(a)*.9]],.13,.04,B)}s([sd*2.75,2.55,-.05],[sd*2.75,1.95,-.05],.012,.012,[.08,.07,.06]);vejLys(h,sd*2.75,1.8,-.05,1.1);
    for(let i=0;i<5;i++)h.o(r(.06,.11),sd*r(1.75,2.5),r(.08,.2),r(.3,.8),1,.5,1,[.35,.5,.55],[140,0,30,0],7);h.sten(.3,sd*2.8,.06,.5,ton([.1,.1,.1]),{sy:.7})}
  if(h.over){h.gren([[-1.6,2.5,0],[-.9,3.1,.05],[-.1,3.05,.1],[.6,3.4,0],[1.1,3.9,-.1]],.2,.04,B);h.gren([[1.6,2.5,0],[1.0,3.2,-.05],[.1,3.3,-.05],[-.6,3.15,.1],[-1.3,3.7,0]],.2,.04,B);for(let i=0;i<8;i++){const x=-1.4+i*.4;h.gren([[x,3.1,0],[x+r(-.2,.2),3.5,r(-.2,.2)],[x+r(-.4,.4),r(3.8,4.1),r(-.3,.3)]],.05,.012,B)}}};
/* Sangskoven: en levende bue af grene med blade, blomster og bånd */
NEDFORMER.vej_lund=h=>{const{r,ton,o}=h,B=[.13,.105,.075],BL=[.085,.17,.04];vejFlise(h,[.11,.12,.075]);for(const sd of[-1,1]){for(let i=0;i<3;i++)h.gren([[sd*(1.85+i*.2),-.2,(i-1)*.25],[sd*(1.95-i*.12),.8,(1-i)*.18],[sd*(1.8+i*.13),1.7,(i-1)*.18],[sd*1.65,2.4,0]],.14,.09,B);nedBlade(h,sd*2.0,.15,.1,.6,12,BL);nedBlade(h,sd*1.75,2.4,0,.55,18,BL);
    for(let i=0;i<16;i++)o(.055,sd*r(1.5,2.3),r(.1,2.7),r(.12,.35),1,1,1,i%3?[.95,.66,.78]:[.95,.85,.4],[150,0,45,0],6);for(let i=0;i<5;i++){const c=[[.6,.12,.1],[.15,.35,.6],[.7,.5,.12]][i%3],x=sd*(1.65+i*.14);h.gren([[x,1.75,.24],[x+.05*sd,1.35,.3],[x-.03,r(.75,1),.27]],.022,.018,c,null,4)}vejLys(h,sd*1.72,1.95,.26);h.sten(.26,sd*2.5,.05,.45,ton([.12,.13,.1]),{sy:.7})}
  if(h.over){for(const z of[-.14,.14])h.gren([[-1.65,2.35,z],[-1.0,3.0,-z],[0,3.25,z],[1.0,3.0,-z],[1.65,2.35,z]],.1,.1,B);for(let i=0;i<7;i++){const a=(i+.5)/7*Math.PI;nedBlade(h,Math.cos(a)*1.55,2.4+Math.sin(a)*.9,0,.38,9,BL)}for(let i=0;i<18;i++){const a=r(.1,.9)*Math.PI;o(.055,Math.cos(a)*1.5,2.45+Math.sin(a)*.95+r(-.15,.15),r(.12,.35),1,1,1,i%3?[.95,.66,.78]:[.95,.85,.4],[150,0,45,0],6)}for(let i=0;i<8;i++){const x=-1.05+i*.3,l=r(.25,.6);h.gren([[x,3.0,.05],[x+.03,3-l*.5,.06],[x,3-l,.05]],.018,.01,BL,null,4)}}};
/* Tågemosen: en gangbro af brædder på skæve pæle */
NEDFORMER.vej_mose=h=>{const{k,s,r,ton}=h,TR=[.095,.074,.05],TO=[.18,.14,.085];for(let i=0;i<15;i++)k(2.7+r(-.15,.15),.07,.2,r(-.06,.06),.045+r(-.012,.012),1.35-i*.24,ton(TR,.28),{y:r(-.05,.05),z:r(-.012,.012)});
  const P=[];for(const sd of[-1,1])for(let i=0;i<4;i++){const z=1.2-i*1.05,h1=i===1?2.35:r(.85,1.15),x=sd*1.5,a=r(-.1,.1);s([x,-.4,z],[x+a,h1,z],.1,.085,ton(TR),null,8);h.f(new h.T.CylinderGeometry(.12,.12,.1,8).translate(x+a*.7,h1*.8,z),TO);P.push([x+a*.8,Math.min(h1,1.0)*.85,z,sd])}
  for(let i=0;i<P.length-1;i++)if(P[i][3]===P[i+1][3]){const[a,b,c]=P[i],[d,e,f]=P[i+1];h.gren([[a,b,c],[(a+d)/2,(b+e)/2-.2,(c+f)/2],[d,e,f]],.03,.03,TO,null,5)}
  for(const sd of[-1,1]){s([sd*1.5,2.15,.15],[sd*1.05,2.3,.3],.035,.03,TR);s([sd*1.07,2.28,.3],[sd*1.07,2.05,.3],.01,.01,TO);h.k(.17,.03,.17,sd*1.07,2.03,.3,[.06,.05,.045]);vejLys(h,sd*1.07,1.9,.3,1.15);for(let i=0;i<13;i++){const x=sd*r(1.7,2.5),z=r(-1.8,1.2),y=r(.6,1.35);s([x,-.05,z],[x+r(-.2,.2),y,z],.015,.01,ton([.11,.14,.055]),null,5);if(i%3===0)h.o(.036,x,y,z,1,2.6,1,[.13,.08,.04],null,6)}}
  k(.95,.26,.06,-1.75,1.6,.22,ton(TR),{z:.1});k(.72,.05,.07,-1.75,1.6,.25,[.05,.04,.03],{z:.1});if(h.over){h.gren([[-1.5,2.3,.15],[0,1.98,.15],[1.5,2.3,.15]],.03,.03,TO,null,5);for(let i=0;i<7;i++)h.gren([[-1.2+i*.4,2.03+Math.abs(i-3)*.07,.15],[-1.2+i*.4,r(1.6,1.85),.15]],.025,.008,[.06,.085,.04],null,4)}};
/* Det store sand: to obelisker med guldspids, halvt dækket af sand */
NEDFORMER.vej_oerken=h=>{const{k,r,ton,T}=h,S=[.3,.21,.12],GU=[.8,.5,.13],gm=[90,190,18,0];vejFlise(h,[.25,.18,.105],20);for(const sd of[-1,1]){k(1.0,.4,1.0,sd*2.05,.15,0,ton(S));h.f(new T.CylinderGeometry(.3,.5,2.7,4).rotateY(.785).translate(sd*2.05,1.65,0),ton(S));h.f(new T.ConeGeometry(.31,.45,4).rotateY(.785).translate(sd*2.05,3.2,0),GU,gm);for(let i=0;i<5;i++){k(.2-(i%2)*.09,.09+(i%2)*.1,.03,sd*2.05,.75+i*.4,.345-i*.032,i%2?[.42,.1,.05]:[.06,.2,.22],{x:-.055})}
    // en liggende løve af sten
    const x=sd*2.95,c=ton(S);h.o(.36,x,.28,-.1,.85,.75,1.7,c,null,10);h.o(.25,x,.62,.42,.95,1.05,.9,c,null,10);h.o(.32,x,.58,.3,1.05,1.1,.55,ton([.25,.17,.095]),null,9);for(const d of[-1,1])h.o(.1,x+d*.18,.1,.75,.9,.8,2.4,c,null,7);h.o(.11,x,.55,.63,1,.75,.9,c,null,7);vejLys(h,sd*2.05,.52,.55,1.2)}
  nedSand(h,[[-2.5,.35,.7],[2.55,.4,.75],[-3.1,-.6,.9],[3.1,-.5,.9],[-1.7,-1.4,.45],[1.7,-1.5,.5]]);if(h.over){k(1.0,.4,.6,-1.35,2.55,0,ton(S),{z:-.03});k(.85,.4,.6,1.42,2.5,0,ton(S),{z:.05});k(.75,.36,.55,-.5,2.6,0,ton(S),{z:-.05});k(.6,.36,.55,.68,2.58,0,ton(S),{z:.08});h.f(new T.CylinderGeometry(.4,.4,.09,20).rotateX(1.571).translate(.02,3.0,.05),GU,gm)}};
/* Slaggemarken: en port af jern og tandhjul med kæder */
NEDFORMER.vej_slagge=h=>{const{k,s,r,ton,T}=h,J=[.062,.055,.053],m=h.JERN,G=[1,.32,.05],hjul=(x,y,z,t,n)=>{h.f(new T.TorusGeometry(t,.07,6,20).translate(x,y,z),J,m);for(let i=0;i<n;i++){const a=i/n*6.283;k(.11,.13,.13,x+Math.cos(a)*(t+.09),y+Math.sin(a)*(t+.09),z,J,{z:a-1.571,m})}for(let i=0;i<3;i++)k(.06,t*2,.06,x,y,z,J,{z:i*1.047,m});h.o(.1,x,y,z,1,1,.9,[.11,.095,.085],m)};
  for(const sd of[-1,1]){k(.5,2.6,.5,sd*1.9,1.2,0,ton(J),{m});for(const y of[.25,1.2,2.2])k(.6,.13,.6,sd*1.9,y,0,ton([.085,.074,.068]),{m});for(const y of[.6,1.65])for(const d of[-.15,.15])h.o(.04,sd*1.9+d,y,.26,1,1,.6,[.13,.115,.1],m,6);h.f(new T.ConeGeometry(.33,.65,4).rotateY(.785).translate(sd*1.9,2.85,0),J,m);hjul(sd*2.65,.75,.05,.5,10);
    s([sd*1.9,.3,-.2],[sd*3.2,2.0,-.4],.09,.07,J,m);for(let i=0;i<5;i++)h.sten(r(.2,.38),sd*r(2.2,3.2),.08,r(-.2,.8),ton([.045,.038,.037]),{sy:.75});for(let i=0;i<4;i++)k(.07,.04,.3,sd*r(2.2,2.9),.22,r(.2,.7),G,{y:r(0,3),m:[120,0,150,0]});vejLys(h,sd*1.9,1.95,.34,1.2);k(.22,.05,.16,sd*1.9,1.82,.32,J,{m})}
  if(h.over){k(4.2,.3,.36,0,2.75,0,ton(J),{m});hjul(0,3.15,.1,.52,12);for(const x of[-1.1,-.6,.6,1.1]){const n=Math.abs(x)>1?7:4;for(let i=0;i<n;i++){const g=new T.TorusGeometry(.065,.02,4,8).scale(.7,1.1,1);if(i%2)g.rotateY(1.571);h.f(g.translate(x,2.55-i*.11,.05),J,m)}h.f(new T.TorusGeometry(.1,.026,5,10,4.4).rotateZ(2.4).translate(x,2.5-n*.11-.05,.05),J,m)}}};
/* Den druknede kyst: kæben af en hval, garn og et anker */
NEDFORMER.vej_kyst=h=>{const{s,k,r,ton,T}=h,BE=[.4,.37,.29],TO=[.2,.16,.1],TR=[.1,.08,.058],J=[.09,.07,.06];for(const sd of[-1,1]){const L=[[sd*2.0,-.3,0],[sd*2.2,.8,0],[sd*2.0,1.9,0],[sd*1.45,2.8,0]];h.gren(L,.24,.16,BE,[190,0,0,0],9);if(h.over)h.gren([[sd*1.45,2.8,0],[sd*.75,3.4,0],[sd*.0,3.62,0]],.16,.07,BE,[190,0,0,0],8);
    for(let i=0;i<6;i++){const y=.7+i*.38;h.f(new T.ConeGeometry(.055,.24,5).rotateZ(sd*1.5).translate(sd*(1.98-Math.max(0,y-1.4)*.27)-sd*.12,y,.08),ton([.5,.47,.38]),[150,0,0,0])}
    // garnet hænger på pæle ved siden af
    s([sd*3.15,-.3,.05],[sd*3.2,1.55,0],.08,.065,TR);for(let i=0;i<=6;i++){const x=sd*(2.2+i*.16);h.gren([[x,1.45-Math.sin(i/6*3.14)*.22,.05],[x+sd*.05,.8,.12],[x,.15,.2]],.013,.013,TO,null,4)}for(let j=0;j<5;j++)h.gren([[sd*2.2,1.42-j*.29,.06+j*.03],[sd*2.68,1.18-j*.26,.1+j*.03],[sd*3.16,1.42-j*.29,.06+j*.03]],.013,.013,TO,null,4);for(let i=0;i<3;i++)h.o(.075,sd*(2.35+i*.32),1.3-(i%2)*.1,.1,1,1,1,[.45,.13,.06]);
    vejLys(h,sd*2.05,1.55,.28,1.15);for(let i=0;i<4;i++)h.sten(r(.16,.3),sd*r(1.9,2.9),.04,r(.35,.9),ton([.15,.14,.115]),{sy:.7});for(let i=0;i<6;i++)h.f(new T.ConeGeometry(r(.025,.05),.05,5).translate(sd*r(1.85,2.3),r(.05,.5),.24),[.5,.47,.4])}
  s([2.45,.1,.85],[2.9,1.25,.35],.05,.045,J,h.JERN);k(.5,.06,.06,2.83,1.08,.42,J,{y:.8,m:h.JERN});h.f(new T.TorusGeometry(.38,.05,5,12,3.14).rotateZ(3.14-.35).rotateY(.8).translate(2.52,.42,.8),J,h.JERN)};
/* Vindeby: byporten med to tårne af mursten, tegltag og lygter */
NEDFORMER.vej_vindeby=h=>{const{k,r,ton,T}=h,M=[.17,.078,.054],S=[.17,.16,.14],TA=[.11,.05,.038],TR=[.08,.055,.036];vejFlise(h,[.13,.125,.115],34);for(const sd of[-1,1]){const a=sd>0?1.62:-2.62,x=sd*2.12;h.mur(a,a+1,0,.5,0,.95,S);h.mur(a+.03,a+.97,.5,2.5,0,.9,M,null,.2);k(1.14,.13,1.1,x,2.55,0,ton(S));h.f(new T.ConeGeometry(.92,1.15,4,3).rotateY(.785).translate(x,3.18,0),ton(TA));h.o(.07,x,3.8,0,1,1.4,1,[.5,.36,.13],h.JERN);
    k(.3,.5,.05,x,1.75,.47,[1,.6,.25],{m:[90,0,75,0]});k(.4,.07,.12,x,1.47,.48,S);k(.4,.07,.12,x,2.03,.48,S);k(.03,.5,.07,x,1.75,.49,TR);k(.12,1.9,.75,sd*1.56,.95,-.65,ton(TR),{y:sd*.25});for(const y of[.4,1.5])k(.14,.07,.7,sd*1.55,y,-.65,[.06,.05,.045],{y:sd*.25,m:h.JERN});h.mur(sd>0?2.65:-3.5,sd>0?3.5:-2.65,0,1.15,0,.4,S);k(.9,.1,.52,sd*3.07,1.2,0,ton(S));vejLys(h,sd*1.72,1.25,.58,1.2);k(.18,.03,.18,sd*1.72,1.4,.58,TR);k(.18,.03,.18,sd*1.72,1.1,.58,TR)}
  if(h.over){for(let i=0;i<9;i++){const a=i/8*Math.PI;k(.36,.26,.85,Math.cos(a)*1.6,2.15+Math.sin(a)*.62,0,ton(S),{z:a+1.571})}h.mur(-1.6,1.6,2.75,3.2,0,.75,M,(x,y)=>y<2.7,.2);for(let i=0;i<4;i++)k(.42,.3,.75,-1.2+i*.8,3.36,0,ton(S));k(.7,.5,.05,0,2.98,.4,[.12,.2,.34]);h.o(.12,0,2.98,.43,1,1.2,.4,[.55,.4,.14],h.JERN)}};
/* Hvidvidden: et pas mellem to isklædte klipper */
NEDFORMER.vej_vidde=h=>{const{sten,r,ton}=h,S=[.12,.13,.15],I=[.13,.27,.4];for(const sd of[-1,1]){sten(.95,sd*2.45,.8,-.2,ton(S),{sy:1.6,sx:.75,y:.4*sd});sten(.7,sd*3.1,.5,.1,ton(S),{sy:1.2});sten(.5,sd*2.0,.2,.45,ton(S),{sy:.8});for(let i=0;i<7;i++)h.krys(sd*r(1.75,3.0),-.15,r(-.5,.7),r(.13,.24),r(.8,1.9),r(-.2,.2),-sd*r(-.25,.35),ton(I,.2),h.IS);nedSne(h,[[sd*2.45,2.15,-.25,.42,.3],[sd*3.1,1.3,.05,.38,.3],[sd*2.6,-.05,.7,.75],[sd*3.3,-.05,.4,.8]]);
    // en varde med en vimpel, som viser vejen i sneen
    for(let j=0;j<4;j++)sten(.3-j*.055,sd*1.85,.12+j*.27,1.05,ton(S),{sy:.6});vejLys(h,sd*1.85,1.25,1.05,1.3)}
  if(h.over){sten(.8,0,3.0,-.25,ton(S),{sx:2.7,sy:.42,sz:.8,y:0});nedSne(h,[[-.5,3.22,-.25,.95,.17],[.7,3.2,-.3,.75,.18]]);nedTapper(h,-1.45,1.45,2.85,.15,16)}};
/* Krystaltinderne: en smal kløft med krystaller i væggene */
NEDFORMER.vej_tinder=h=>{const{sten,k,r,ton}=h,S=[.095,.095,.12],TR=[.1,.072,.048];for(let i=0;i<9;i++)k(2.5+r(-.1,.1),.06,.24,r(-.04,.04),.035,1.0-i*.3,ton(TR,.25),{y:r(-.04,.04)});for(const sd of[-1,1]){sten(1.0,sd*2.55,1.1,-.2,ton(S),{sy:2.1,sx:.75,y:.3*sd,z:-sd*.08});sten(.7,sd*2.15,.6,.2,ton(S),{sy:1.4,sx:.6});sten(.8,sd*3.25,.7,0,ton(S),{sy:1.5,sx:.7});nedKrys(h,sd*2.05,.75,6,1.35);nedKrys(h,sd*2.9,.7,5,.9);for(let i=0;i<3;i++)h.krys(sd*(1.95+i*.1),1.2+i*.7,.25,.11,.7,.7,sd*(.9-i*.2),ton(nedKC[i%3]),[40,0,34,0]);
    h.s([sd*1.42,-.3,1.0],[sd*1.42,1.0,1.0],.07,.06,TR);h.s([sd*1.42,-.3,-1.2],[sd*1.42,1.0,-1.2],.07,.06,TR);h.gren([[sd*1.42,.9,1.0],[sd*1.42,.68,-.1],[sd*1.42,.9,-1.2]],.03,.03,[.18,.14,.085],null,5);vejLys(h,sd*1.42,1.12,1.0,1.2)}
  if(h.over){sten(.75,.05,3.35,-.25,ton(S),{sx:2.6,sy:.45,sz:.75,y:0});for(let i=0;i<7;i++)h.krys(-1.1+i*.37,3.15,-.05,.09,r(.35,.8),Math.PI+r(-.15,.15),r(-.2,.2),ton(nedKC[i%3]),[40,0,34,0])}};
