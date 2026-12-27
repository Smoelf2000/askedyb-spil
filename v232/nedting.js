/* DREADKNELL: nedgangenes former (nedgange.js), lavet i koden, så de ikke fylder noget at hente. Alt er vores eget.
   lav() kaldes af gfx.js, når de andre småting bliver lavet. Nul er det punkt, man går ind i. Trappen går ned mod -z, og man kommer fra +z. NEDMAAL er målene på hullet i jorden, som gulvet skæres væk for.
   lys(g,farve) maler det, der ligger dybt, i nedgangens farve, så lyset ser ud til at komme nedefra. Tredje led i hver del er [ruhed, metal, glød, 0]. */
const NEDMAAL={b:.85,fra:.75,til:-2.25,dyb:1.75,trin:8};
window.NEDTING={lav({T,geo,kit:kit0,box,turned,V3}){
  // stenens korn ses for groft i fakkellys på så små sten, så det dæmpes lidt (andet og tredje led)
  const kit=P=>kit0(P.map(([g,c,m])=>{const[a,b,z,k]=m||[215,0,0,0];return[g,c,b||z?[a,b,z,k]:[a,75,14,k]]}));
  const M=NEDMAAL,L_=M.fra-M.til,TAU=Math.PI*2;let q=777;const r=(a=0,b=1)=>a+(b-a)*(q=(q*16807)%2147483647)/2147483647,ton=(c,a=.2)=>{const k=1-a+r()*a*2;return c.map(v=>v*k)};
  const lys=(g,c,styrke=1)=>{const p=g.attributes.position,f=g.attributes.color,m=g.attributes.aMat;for(let i=0;i<p.count;i++){const y=p.getY(i);if(y>-.25||m.getZ(i)>.3||m.getZ(i)<.01)continue;const k=Math.min(1,(-.25-y)/(M.dyb-.35)),d=Math.min(1,Math.max(0,(M.fra-p.getZ(i))/L_)),v=k*k*(.35+.65*d)*styrke;
    f.setXYZ(i,f.getX(i)*(1-v*.35)+c[0]*v*.13,f.getY(i)*(1-v*.35)+c[1]*v*.13,f.getZ(i)*(1-v*.35)+c[2]*v*.13);m.setZ(i,Math.min(1,v*.3))}return g};
  /* skakten: trin, tre vægge af kvadre og en portal for enden. s er stenens farve, vaad de nederste stens */
  const skakt=(s,o={})=>{const P=[],n=M.trin,h=M.dyb/n,d=L_/(n+1.4),vaad=o.vaad||s,sten=y=>y<-.7?vaad:s;
    for(let i=0;i<n;i++){const y=-h*(i+1)+h*.55,z=M.fra-d*(i+.5);for(let x=-M.b,k=0;x<M.b-.01;k++){const b=Math.min(M.b-x,r(.42,.72));P.push([box(b-.02,h*1.5,d*1.12,x+b/2,y-h*.75+r(-.018,.012),z+r(-.015,.015)).rotateY(r(-.012,.012)),ton(sten(y),.16),[o.ru||205,0,0,0]]);x+=b}
      // man ser trappen oppefra: en lys, slidt kant yderst på hvert trin og skygge inderst, ellers ligner den et gulv
      const f=sten(y);P.push([box(M.b*2-.03,.03,d*.2,0,y+.012,z-d*.44),f.map(v=>v*4),[150,75,14,0]],[box(M.b*2-.03,.014,d*.42,0,y+.02,z+d*.3),f.map(v=>v*.1),[250,1,0,0]])}
    // gulvet nederst, og væggene i skifter
    P.push([box(M.b*2,.1,1,0,-M.dyb-.06,M.til+.45),ton(vaad)]);
    const mur=(l,flyt)=>{const H_=.29,R_=Math.ceil((M.dyb+.1)/H_);for(let j=0;j<R_;j++)for(let x=(j%2?-.22:0);x<l;){const b=Math.min(l-x,r(.38,.62)),x0=Math.max(0,x);if(b>.05)P.push(flyt(box(x+b-x0-.02,H_-.022,.2+r(0,.05),(x0+x+b)/2,-H_*(j+.5)-.01,0),j));x+=b}};
    for(const sd of[-1,1])mur(L_+.1,(g,j)=>[g.rotateY(Math.PI/2).translate(sd*(M.b+.1),0,M.fra+.0),ton(sten(-j*.29),.24),[o.ru||215,0,0,0]]);
    // endevæggen er åben i midten, hvor porten sidder
    const pb=.46,ph=1.28,bund=-M.dyb;for(let j=0;j<6;j++){const y=-.29*(j+.5)-.01,ov=y>bund+ph+.12;for(const sd of ov?[0]:[-1,1]){const x0=ov?-M.b:sd<0?-M.b:pb,x1=ov?M.b:sd<0?-pb:M.b;for(let x=x0;x<x1-.04;){const b=Math.min(x1-x,r(.3,.5));P.push([box(b-.02,.268,.22+r(0,.04),x+b/2,y,M.til-.08),ton(sten(y),.22)]);x+=b}}}
    // spidsbuen om porten: kilesten, der læner sig ind mod hinanden, og det lysende rum bag den
    for(const sd of[-1,1]){for(let i=0;i<3;i++)P.push([box(.15,.27,.3,sd*(pb+.03),bund+.14+i*.28,M.til-.0),ton(s,.12).map(v=>v*1.25)]);for(let i=0;i<3;i++){const a=.35+i*.42;P.push([box(.16,.25,.3).rotateZ(sd*a).translate(sd*(pb+.02-Math.sin(a)*.2*(i+.4)),bund+.84+.16*(i+.6),M.til),ton(s,.12).map(v=>v*1.25)])}}
    P.push([box(pb*1.9,ph-.1,.04,0,bund+ph/2-.05,M.til-.14),o.lys.map(v=>v*.2),[250,0,128,0]]);
    return P};
  // kanten om hullet: flade sten, enkelte er knækket af
  const kant=(s,hoej=.15)=>{const P=[];for(const sd of[-1,1])for(let z=M.fra-.1;z>M.til-.1;){const l=r(.34,.6),h=hoej*r(.75,1.25);if(r()<.9)P.push([box(.3+r(0,.07),h+.1,l-.03,sd*(M.b+.17),h/2-.05,z-l/2).rotateZ(r(-.03,.03)),ton(s,.22)]);z-=l}
    for(let x=-M.b-.3;x<M.b+.3;){const l=r(.4,.62);P.push([box(l-.03,hoej*1.4+.1,.34,x+l/2,hoej*.7-.05,M.til-.2),ton(s,.2)]);x+=l}return P};
  const lysestage=(x,y,z,h)=>[[new T.CylinderGeometry(.045,.055,h,7).translate(x,y+h/2,z),[.5,.44,.32],[170,0,20,0]],[new T.SphereGeometry(.03,5,4).translate(x,y+h+.03,z),[1,.6,.2],[60,0,170,0]]];

  /* Gravmarken: en åben krypt. Låget er skubbet til side og ligger knækket ved kanten */
  {const S=[.074,.076,.081],MO=[.055,.066,.045],LY=[.3,1,.62],P=[...skakt(S,{vaad:[.05,.056,.054],lys:LY}),...kant([.09,.092,.096])];
    // det tunge låg med kors
    const laag=(g)=>g.rotateX(.05).rotateZ(-.13).rotateY(-.2).translate(-M.b-.95,.17,-.75);P.push([laag(box(.95,.15,1.15,0,0,-.62)),[.088,.09,.094]],[laag(box(.95,.15,.78,.05,-.03,.46).rotateY(.13)),[.078,.08,.085]],[laag(box(.1,.05,.8,0,.09,-.62)),[.125,.127,.13]],[laag(box(.5,.05,.1,0,.09,-.78)),[.125,.127,.13]]);
    // kraniet: hjerneskal, kæbe og mørke øjne
    const kr=(x,y,z,s)=>[[new T.SphereGeometry(.15*s,9,7).scale(1,1.02,.85).translate(x,y,z),[.4,.37,.3],[170,0,0,0]],[box(.17*s,.12*s,.14*s,x,y-.15*s,z+.03*s),[.36,.33,.27],[180,0,0,0]],...[-1,1].map(d=>[new T.SphereGeometry(.043*s,6,5).translate(x+d*.06*s,y-.01*s,z+.115*s),[.01,.01,.01],[250,0,0,0]]),[box(.03*s,.045*s,.02,x,y-.075*s,z+.13*s),[.02,.02,.02],[250,0,0,0]]];
    for(const[x,y,zz,h]of[[-.98,.12,-.1,.2],[-1.02,.12,-.24,.12],[1.02,.12,-.9,.22],[1.0,.12,-1.06,.13],[.95,.12,.45,.16],[-.62,.1,M.til-.2,.16],[.58,.1,M.til-.2,.2]])P.push(...lysestage(x,y,zz,h));
    P.push(...kr(1.14,.12,.2,.8),...kr(-1.2,.1,.42,.7));
    geo.ned_krypt=lys(kit(P),LY)}

  /* Den druknede kyst: brede, slidte trin, der går ned i vandet mellem to pæle med tov. Vandfladen er sin egen ting og tegnes gennemsigtig (nedgange.js) */
  {const S=[.15,.135,.105],V=[.045,.08,.066],LY=[.25,1,.68],P=[...skakt(S,{vaad:V,lys:LY,ru:150}),...kant([.165,.15,.118],.1)],TR=[.095,.066,.042],TO=[.2,.15,.085];
    const stang=(a,b,t,c,m)=>{const A=V3(...a),d=V3(...b).sub(A),l=d.length();return[new T.CylinderGeometry(t,t*1.12,l,7).translate(0,l/2,0).applyQuaternion(new T.Quaternion().setFromUnitVectors(V3(0,1,0),d.normalize())).translate(...a),c,m||[225,0,0,0]]};
    const pael=[[-1.12,.62,1.25,.08],[1.12,.62,1.1,-.06],[-1.15,-1.0,1.0,-.05],[1.15,-1.0,1.32,.07],[-1.05,M.til-.3,1.75,.04],[1.05,M.til-.3,1.6,-.05]];
    for(const[x,z,h,a]of pael)P.push(stang([x,-.3,z],[x+a,h,z],.085,ton(TR)),[new T.CylinderGeometry(.115,.115,.12,8).translate(x+a*.8,h*.8,z),TO,[245,0,0,0]],[new T.SphereGeometry(.09,7,5).scale(1,.5,1).translate(x+a,h,z),ton(TR)]);
    // tovet hænger mellem pælene
    const tov=(A,B)=>{let p=A;for(let i=1;i<=6;i++){const t=i/6,n=[A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t-.55*t*(1-t)*1.6,A[2]+(B[2]-A[2])*t];P.push(stang(p,n,.028,TO,[245,0,0,0]));p=n}};
    const top=i=>{const[x,z,h,a]=pael[i];return[x+a*.8,h*.8,z]};tov(top(0),top(2));tov(top(1),top(3));tov(top(2),top(4));tov(top(3),top(5));
    // tværbjælken for enden med to søjletrommer og et anker
    P.push(stang([-1.35,1.42,M.til-.3],[1.3,1.36,M.til-.3],.075,ton(TR)));
    const JN=[.09,.07,.06],jm=[150,150,0,0],az=M.til-.2;P.push(stang([0,.5,az],[.0,1.36,az],.045,JN,jm),[new T.TorusGeometry(.1,.025,5,10).translate(0,1.36,az),JN,jm],[box(.5,.06,.06,0,1.2,az),JN,jm],...[0,1,2,3,4,5].map(i=>{const a=Math.PI+(i+.5)/6*Math.PI;return[box(.21,.075,.06).rotateZ(a+Math.PI/2).translate(Math.cos(a)*.38,.84+Math.sin(a)*.38,az),JN,jm]}),...[-1,1].map(d=>[new T.ConeGeometry(.085,.2,4).rotateZ(d*.45).translate(d*.42,.92,az),JN,jm]));
    // rur og tang på de våde sten
    for(let i=0;i<34;i++){const sd=r()<.5?-1:1,z=r(M.til,M.fra);P.push([new T.ConeGeometry(r(.02,.045),.04,5).translate(sd*(M.b+r(0,.3)),r(.05,.13),z),[.5,.47,.4]])}
    for(let i=0;i<12;i++){const x=r()<.5?-M.b-.02:M.b+.02;P.push([box(.02,r(.25,.6),r(.06,.12),x*.985,-r(.2,.5),r(M.til,M.fra-.6)),[.05,.13,.05],[140,0,0,0]])}
    P.push([turned([[0,.3],[.05,.33],[.5,.3],[.62,.31]],10).rotateZ(1.5).rotateY(.7).translate(-1.65,.28,-1.35),ton(S)],[turned([[0,.34],[.08,.37],[.3,.33],[.42,.29]],10).translate(1.75,-.05,-1.75),ton(S)]);
    geo.ned_vand=lys(kit(P),LY,.8)}

  /* det druknede skib er en færdig figur (m3_vrag.js). Her er kun det, der lyser inde i det, og plankerne op til hullet. Der er intet hul i jorden */
  {const TR=[.085,.06,.04],VA=[.05,.062,.045];geo.ned_vrag=kit([[box(2.6,1.7,.05,.1,.75,-1.5).rotateX(-.5),[.012,.075,.043],[250,0,128,0]],[box(1.0,.07,1.1,.03,.16,-.1).rotateX(.2),ton(TR)],[box(.09,.06,1.05,-.4,.22,-.1).rotateX(.2),ton(VA)],[box(.09,.06,1.05,.45,.22,-.1).rotateX(.2),ton(VA)]])}

  /* Dødsporten: to søjler af sten og kranier, et stort hornet kranie over åbningen og lænker, der hænger ned. Stenen og det, der gror på den, følger landet (DOEDSTIL).
     Hvert lands port bliver først lavet, når man kommer dertil. Det røde er kun øjnene og røgen (nedgange.js), aldrig jorden */
  const DOEDSTIL={mark:[[.075,.077,.082],'mos'],lund:[[.075,.06,.042],'rod'],mose:[[.055,.062,.045],'tang'],skov:[[.07,.056,.044],'rod'],oerken:[[.27,.19,.105],'sand'],slagge:[[.035,.032,.034],'jern'],kyst:[[.12,.112,.09],'tang'],vindeby:[[.095,.066,.055],'jern'],vidde:[[.1,.125,.16],'is'],tinder:[[.075,.078,.1],'krystal']};
  NEDTING.doed=a=>{const n='doed_'+a;if(geo[n]||!DOEDSTIL[a])return n;q=1234+a.length*31+a.charCodeAt(0);const[S,slags]=DOEDSTIL[a],P=[],BE=[.3,.262,.195],JN=[.07,.055,.05],JM=[140,170,0,0],SO=[.012,.01,.01];
    const rund=(A,B,t0,t1,c,m,k=7)=>{A=V3(...A);const d=V3(...B).sub(A),l=d.length();P.push([new T.CylinderGeometry(t1,t0,l,k).translate(0,l/2,0).applyQuaternion(new T.Quaternion().setFromUnitVectors(V3(0,1,0),d.normalize())).translate(A.x,A.y,A.z),c,m||[205,0,0,0]])};
    // et kranie: hjerneskal, pandeben, kindben, mørke eller glødende øjne, næse og tænder
    const kranie=(x,y,z,s,ro=0,gl=0,til=-.3)=>{const D=[],f=(g,c,m)=>D.push([g,c,m||[175,0,36,0]]),b=ton(BE,.12);f(new T.SphereGeometry(.5,12,9).scale(.96,.92,.9).translate(0,.22,-.08),b);f(box(.78,.16,.2,0,.17,.3),ton(b,.05));f(box(.62,.34,.34,0,-.12,.2),b);for(const d of[-1,1]){f(new T.SphereGeometry(.13,7,5).scale(1.1,.8,.9).translate(d*.33,-.03,.27),b);f(new T.SphereGeometry(.125,8,6).scale(1.05,.95,.6).translate(d*.19,.05,.39),SO,[250,0,0,0]);if(gl)f(new T.SphereGeometry(.062,6,5).translate(d*.19,.04,.45),[1,.1,.04],[60,0,gl,0])}
      f(new T.ConeGeometry(.07,.16,4).translate(0,-.1,.38),SO,[250,0,0,0]);f(box(.46,.13,.28,0,-.37,.2),ton(b,.05));for(let i=-2;i<=2;i++)f(box(.075,.12,.05,i*.09,-.27,.37),ton([.44,.4,.31],.1));for(const[g,c,m]of D)P.push([g.scale(s,s,s).rotateX(til).rotateY(ro).translate(x,y,z),c,m])};
    for(const sd of[-1,1]){
      // lænkerne: led på skift på hver sin led, fra buen ud til en pæl i jorden
      const laenke=(A,B,h)=>{const n=17;for(let i=0;i<=n;i++){const k=i/n,g=new T.TorusGeometry(.07,.021,4,8).scale(1,.68,1);if(i%2)g.rotateX(Math.PI/2);const dx=B[0]-A[0],dy=B[1]-A[1]-4*h*(1-2*k);P.push([g.rotateZ(Math.atan2(dy,dx)).translate(A[0]+dx*k,A[1]+(B[1]-A[1])*k-4*h*k*(1-k),A[2]+(B[2]-A[2])*k),JN,JM])}};
      laenke([sd*1.25,1.95,-.05],[sd*1.75,.16,.5],.12);laenke([sd*.62,2.42,-.02],[sd*1.05,1.12,.02],.2);rund([sd*1.75,-.1,.5],[sd*1.8,.34,.52],.06,.05,JN,JM);
      for(let i=0;i<3;i++)rund([sd*r(.7,1.4),.03,r(.1,.55)],[sd*r(.7,1.5),.06,r(.1,.6)],.03,.025,ton(BE),null,5);kranie(sd*1.42,.12,.28,.24,-sd*.7)}
    kranie(0,3.02,.02,1.0,0,190,-.6);for(const sd of[-1,1]){let A=[sd*.36,3.2,-.1],v=.2,t=.15;for(let i=0;i<8;i++){const B=[A[0]+sd*Math.cos(v)*.23,A[1]+Math.sin(v)*.23,A[2]-.01];rund(A,B,t,t*.82,ton([.13,.1,.075],.15),[150,60,14,0]);A=B;v+=.25;t*=.82}}
    // tærsklen og et mørkt dyb i åbningen, så landet bagved ikke kan ses
    P.push([box(1.36,2.3,.05,0,1.2,-.5),[.012,.004,.005],[250,0,0,0]]);
    // det, landet lægger på
    const top=[[-1.02,2.42],[1.02,2.42],[-.62,2.8],[.62,2.8]],is=slags==='is';
    if(is||slags==='sand'){const c=is?[.55,.6,.68]:[.36,.26,.14];for(const[x,y]of top)P.push([new T.SphereGeometry(.42,8,5).scale(1,.3,.9).translate(x,y+.08,-.35),c,[230,0,0,0]]);for(const sd of[-1,1])P.push([new T.SphereGeometry(.7,9,5).scale(1.1,.34,.8).translate(sd*1.35,0,-.3),c,[235,0,0,0]])}
    if(is)for(let i=0;i<14;i++){const l=r(.2,.55);P.push([new T.ConeGeometry(r(.03,.055),l,5).rotateX(Math.PI).translate(r(-1.3,1.3),2.34-l/2,r(-.12,.0)),[.42,.6,.78],[50,0,14,0]])}
    if(slags==='rod')for(let i=0;i<9;i++){const sd=i%2?1:-1;let A=[sd*r(1.2,1.8),-.05,r(-.2,.4)];const c=ton([.07,.048,.032]);for(let k=0;k<7;k++){const B=[sd*(1.02+Math.sin(k*1.3+i)*.38),.1+(k+1)*.36,-.35+Math.cos(k*1.3+i)*.42];rund(A,B,.085-k*.008,.08-k*.008,c,[225,0,0,0],5);A=B}}
    if(slags==='jern')for(let i=0;i<10;i++){const sd=i%2?1:-1,y=.5+i*.19;P.push([new T.ConeGeometry(.05,.5,4).rotateZ(-sd*1.25).translate(sd*1.5,y,-.3),JN,JM])}
    if(slags==='krystal')for(let i=0;i<14;i++){const sd=i%2?1:-1,h=r(.35,.95);P.push([new T.ConeGeometry(r(.07,.13),h,5).rotateZ(-sd*r(.1,.9)).translate(sd*r(1.1,1.5),i<8?r(.1,.4):r(1.4,2.5),r(-.4,.15)),[.3,.42,.62],[40,0,26,0]])}
    return geo[n]=kit(P),n};
  // de andre landes nedgange og vejene mellem landene (nedting2.js) bliver lavet, første gang man ser dem
  NEDTING.byg=n=>{const lav=n.endsWith('_lav'),f=NEDFORMER[lav?n.slice(0,-4):n];if(!geo[n]&&f){q=4321;for(const c of n)q=(q*31+c.charCodeAt(0))%2147483647;const P=[],h=nedHjaelp({T,V3,P,box,r,ton,skakt,kant,lysestage});h.over=lav?0:1;const o=f(h)||{};geo[n]=o.dyb?lys(kit(P),NEDGROEN,o.dyb):kit(P)}return n};
}};
