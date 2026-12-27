/* DREADKNELL: lande med deres egen form. De andre vide lande er firkantede felter; et land her er tegnet i hånden, så man kan kende det på kortet. Den druknede kyst er det første.
   FORMT[a] er tegnet, som landet ses på kortet: x mod højre, y nedad, i tegningens egne mål (midt er midten, maal er felter pr. streg). fp(a,x,y) giver feltet.
   land: omrids, én liste pr. stykke land. Resten er hav, og der kan ingen gå. bro: sandbanker mellem stykkerne [bredde i felter, punkter]. n: kortets side i felter.
   luft: mindste afstand mellem to flokke (de andre lande har FUND.luft). doed: hvor dødsporten helst står. Alt andet hedder det samme som i LAND og VIDT, bare i tegningens mål.
   ind på en udgang er vejen ind i landet, for udgangene ligger ikke i kanten af kortet her.
   vidLand() i vidder.js læser det, landAaben() i aaben.js former jorden. L.udg er landets udgave: den skal sættes op, når formen ændres, så gamle heltes kort bliver flyttet (land() nederst). Prøves i tools/t-landform.js */
const FORMT={kyst:{n:204,midt:[343,237],maal:.277,luft:42,fyld:1.7,udg:4,foer:{3:[148,.196]},vand:7,
  land:[
    [[62,104],[98,84],[142,88],[168,114],[170,146],[157,180],[160,226],[180,264],[214,288],[262,298],[304,292],[330,276],[362,268],[404,266],[436,276],[462,290],[500,282],[526,252],[530,214],[517,182],[521,142],[546,112],[588,98],[626,108],[648,142],[656,190],[654,250],[638,312],[600,362],[544,392],[486,398],[452,410],[404,416],[352,406],[306,414],[246,412],[196,398],[142,384],[96,348],[62,300],[40,246],[34,186],[42,136]],
    [[214,150],[222,116],[262,100],[304,108],[326,136],[318,170],[288,194],[246,196],[220,178]],
    [[360,138],[372,106],[410,94],[446,106],[460,136],[444,168],[406,180],[372,168]],
    [[306,226],[322,204],[354,200],[382,214],[388,236],[364,254],[330,252]]],
  bro:[[7,[[160,130],[190,134],[226,146]]],[7,[[312,146],[340,134],[370,138]]],[7,[[450,140],[486,142],[532,158]]],[7,[[292,184],[308,196],[326,212]]]],
  start:'slagge',sten:[250,344],
  pletter:[[80,214,13,.5],[126,322,13,.6],[236,368,13,.7],[396,356,14,.6],[590,136,10,.45],[606,248,12,.6],[530,350,13,.7],[270,150,10,.45],[410,138,9,.45]],
  hoved:[[[44,152],[78,166],[96,210],[112,268],[156,316],[222,334],[300,336],[396,334],[486,328],[556,298],[588,240],[602,190],[646,166]],[[396,334],[392,308],[398,290]]],
  veje:[[[96,210],[116,166],[138,130],[176,132],[226,146],[270,162],[314,146],[340,134],[368,138],[408,154],[450,140],[492,143],[534,158],[602,190]],[[288,184],[308,196],[334,218]],[[300,336],[310,370],[312,404]],[[588,240],[560,236],[546,232]]],
  ud:[{til:'slagge',x:44,y:152,ind:[.7,.7]},{til:'vidde',x:646,y:166,ind:[-.7,.7]},{til:'vindeby',x:312,y:404,ind:[-.7,-.7]}],
  porte:[{a:'by',x:398,y:284},{a:'vrag',x:546,y:228}],
  plads:[[118,112],[436,124],[582,122],[400,304]],segl:[352,352],doed:[512,362],
  steder:[[266,140],[616,302],[396,130],[92,276],[176,366],[84,130],[414,384],[348,226]],
  klip:[15,2.2,4]}};
/* tegningen ligger på skrå i forhold til felterne, ligesom kortet (landkort.js): et felt mod højre på kortet er ét op ad x og ét ned ad y */
const fp=(a,X,Y)=>{const F=FORMT[a],u=(X-F.midt[0])*F.maal*Math.SQRT1_2,v=(Y-F.midt[1])*F.maal/.62*Math.SQRT1_2;return[Math.round(F.n/2+u+v),Math.round(F.n/2+v-u)]};
/* felterne i landet: land er 1, hvor der er jord, og kyst er felter ind til vandet (under nul: ud til land). Regnes én gang */
const formGemt={};
function formAf(a){if(formGemt[a])return formGemt[a];const F=FORMT[a],n=F.n,land=new Uint8Array(n*n),q=F.maal*Math.SQRT1_2,ud=[];
  // omridset rundes af, så der ikke er knæk
  const blød=L=>{const o=[];for(let i=0;i<L.length;i++){const[p0,p1,p2,p3]=[-1,0,1,2].map(d=>L[(i+d+L.length)%L.length]);for(let t=0;t<1;t+=.25)o.push([0,1].map(k=>.5*(2*p1[k]+(p2[k]-p0[k])*t+(2*p0[k]-5*p1[k]+4*p2[k]-p3[k])*t*t+(3*p1[k]-p0[k]-3*p2[k]+p3[k])*t*t*t)))}return o};
  for(const l of F.land)ud.push(blød(l));
  const kasse=ud.map(L=>[Math.min(...L.map(p=>p[0])),Math.min(...L.map(p=>p[1])),Math.max(...L.map(p=>p[0])),Math.max(...L.map(p=>p[1]))]),
    inde=(L,x,y)=>{let c=false;for(let i=0,j=L.length-1;i<L.length;j=i++){const[a0,b0]=L[i],[a1,b1]=L[j];if(b0>y!==b1>y&&x<(a1-a0)*(y-b0)/(b1-b0)+a0)c=!c}return c},
    bro=F.bro.map(([b,L])=>[b/2,L.map(([x,y])=>{const u=(x-F.midt[0])*q,v=(y-F.midt[1])*q/.62;return[n/2+u+v,n/2+v-u]})]);
  for(let y=5;y<n-5;y++)for(let x=5;x<n-5;x++){ // små vige i kanten
    const px=x+.5+Math.sin(y*.37+1.3)*.9+Math.sin(y*.13+x*.09)*1.5,py=y+.5+Math.sin(x*.41+.4)*.9+Math.sin(x*.15-y*.07+2)*1.5,u=(px-py)/2/q+F.midt[0],v=((px+py)/2-n/2)/q*.62+F.midt[1];let i=ud.findIndex((L,i)=>{const k=kasse[i];return u>=k[0]&&v>=k[1]&&u<=k[2]&&v<=k[3]&&inde(L,u,v)});
    if(i<0)for(const[r,L]of bro)for(let j=1;j<L.length;j++){const[ax,ay]=L[j-1],[bx,by]=L[j],t=clamp(((x+.5-ax)*(bx-ax)+(y+.5-ay)*(by-ay))/((bx-ax)**2+(by-ay)**2),0,1);if(Math.hypot(ax+(bx-ax)*t-x-.5,ay+(by-ay)*t-y-.5)<r+Math.sin(x*.5+y*.3)*.45)i=0}
    if(i>=0)land[y*n+x]=1}
  const afst=v=>{const D=new Float32Array(n*n).fill(99),W=Math.SQRT2,til=(k,o,l)=>{if(D[o]+l<D[k])D[k]=D[o]+l};for(let k=0;k<n*n;k++)if(land[k]===v)D[k]=0;for(let y=1;y<n-1;y++)for(let x=1;x<n-1;x++){const k=y*n+x;til(k,k-1,1);til(k,k-n,1);til(k,k-n-1,W);til(k,k-n+1,W)}for(let y=n-2;y>0;y--)for(let x=n-2;x>0;x--){const k=y*n+x;til(k,k+1,1);til(k,k+n,1);til(k,k+n+1,W);til(k,k+n-1,W)}return D},I=afst(0),U=afst(1),kyst=new Float32Array(n*n);
  for(let k=0;k<n*n;k++)kyst[k]=land[k]?I[k]:-U[k];return formGemt[a]={land,kyst,n}}
/* tegningens mål bliver til felter. Kaldes af vidLand() i stedet for de regnestykker, de firkantede lande bruger */
function formLand(a,L){const F=FORMT[a],P=([x,y,...r])=>[...fp(a,x,y),...r],om=v=>v.map(P);Object.assign(L,{n:F.n,udg:F.udg,luft:F.luft,fyld:F.fyld,sten:P(F.sten),plads:om(F.plads),pletter:om(F.pletter),doed:P(F.doed)});
  L.hoved=F.hoved.map(om);L.veje=[...L.hoved,...F.veje.map(om)];
  for(const q of L.ud){const o=F.ud.find(o=>o.til===q.til);[q.x,q.y]=fp(a,o.x,o.y);q.ind=o.ind}for(const q of L.porte){const o=F.porte.find(o=>o.a===q.a);[q.x,q.y]=fp(a,o.x,o.y)}
  for(const s of SEGL)if(s.a===a)[s.x,s.y]=P(F.segl)}
const landUdg=a=>LAND[a]&&LAND[a].udg||2;
/* en helt, der kendte landet, før det fik sin nuværende form: det befriede flytter med til de samme lysninger, og dødsporten findes igen.
   Har landet bare fået en ny størrelse (foer: udgave til [n, maal]), følger det sete kort og heltens eget mærke med. Var formen en anden, begynder kortet forfra */
function formFlyt(a,fra){const D=(H.ryddet||{})[a],L=LAND[a],P=L.pletter,F=FORMT[a],G0=F&&(F.foer||{})[fra],s0=G0&&(H.set||{})[a];for(const k in D||{})if(P[k])D[k]=[P[k][0],P[k][1]];else delete D[k];if(H.set)delete H.set[a];delete kort[a];if(H.husk&&H.husk.huse)delete H.husk.huse[a];   // husene ved vejen vælges igen (husker.js)
  const M=H.mrk&&H.mrk.a===a?H.mrk:null;
  if(!G0){if(M)delete H.mrk}else{const[n0,m0]=G0,n=F.n,q=F.maal/m0;if(M){M.x=(M.x-n0/2)*q+n/2;M.y=(M.y-n0/2)*q+n/2}
    if(s0)try{const S=setUd(s0,n0),T=new Uint8Array(n*n);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const u=(x+.5-n/2)/q+n0/2|0,v=(y+.5-n/2)/q+n0/2|0;if(u>=0&&v>=0&&u<n0&&v<n0)T[y*n+x]=S[v*n0+u]}H.set[a]=setPak(T)}catch(e){}}
  const q=(H.porte||{})[a];if(q)delete q.s}
