/* DREADKNELL: lande med deres egen form. De andre vide lande er firkantede felter; et land her er tegnet i hånden, så man kan kende det på kortet. Den druknede kyst var det første.
   FORMT[a] er tegnet, som landet ses på kortet: x mod højre, y nedad, i tegningens egne mål (midt er midten, maal er felter pr. streg). fp(a,x,y) giver feltet.
   land: omrids, én liste pr. stykke land. Uden for kan ingen gå: vand er, hvor mange felter hav der er langs kanten (ellers er der det, landets tema har: bakker, lava eller skyer). bro: sandbanker mellem stykkerne [bredde i felter, punkter]. n: kortets side i felter.
   Inde i landet: slugt: huller, man ser ned i. soe: søer som omrids. soer: runde søer [x, y, radius i felter]. flod: [bredde i felter, punkter]. oer: jord midt i en slugt eller sø. vad: [x, y, felter] steder, der altid er tørre. Vejene går altid tørt over vand, men ikke over en slugt: dér skal der en bro til.
   luft: mindste afstand mellem to flokke (de andre lande har FUND.luft). doed: hvor dødsporten helst står. Alt andet hedder det samme som i LAND og VIDT, bare i tegningens mål.
   ind på en udgang er vejen ind i landet, for udgangene ligger ikke i kanten af kortet her.
   vidLand() i vidder.js læser det, landAaben() i aaben.js former jorden. L.udg er landets udgave: den skal sættes op, når formen ændres, så gamle heltes kort bliver flyttet (land() nederst). Prøves i tools/t-landform.js */
const FORMT={kyst:{n:204,midt:[343,237],maal:.277,luft:42,fyld:1.7,udg:4,foer:{3:[148,.196]},vand:7,sand:1,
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
  klip:[15,2.2,4]},
/* Gravmarken: en bred dal mellem to bjergkamme med en flod igennem og klostret for enden */
mark:{start:'camp',n:214,midt:[306,190],maal:.313,luft:34,kam:{m:['sten2','sten','sten2'],s:[2.8,4.6],hver:3.8},fyld:1.9,udg:3,
  land:[[[36,266],[54,226],[92,204],[134,212],[164,200],[190,160],[232,124],[266,132],[292,122],[312,86],[352,66],[386,72],[406,44],[440,16],[490,18],[520,46],[506,88],[520,116],[556,132],[582,180],[572,236],[534,268],[488,276],[456,300],[420,300],[392,336],[336,346],[300,328],[262,340],[204,346],[160,330],[104,340],[52,314]]],
  flod:[[5.5,[[530,120],[470,150],[400,186],[320,214],[250,258],[180,300],[128,346]]]],
  soe:[[[196,268],[222,258],[242,264],[238,282],[212,292],[190,284]],[[420,160],[446,150],[466,152],[462,168],[438,178],[418,174]]],
  vad:[[500,136,4],[154,318,4]],
  sten:[284,206],
  pletter:[[92,276,12,.75],[188,240,13,.9],[286,300,13,.7],[250,190,12,.6],[322,176,12,.55],[434,92,10,.25],[476,214,12,.8],[366,120,11,.9]],
  hoved:[[[60,284],[104,276],[140,264],[220,232],[300,190],[370,140],[430,96],[462,62]],[[300,190],[344,204],[400,220],[470,218],[552,208]]],
  veje:[[[220,232],[262,264],[300,292],[350,326]],[[470,218],[452,240],[430,260]],[[300,292],[372,278],[430,260]],[[104,276],[140,310],[210,320],[300,292]],[[470,218],[500,176],[486,120],[462,82]]],
  ud:[{til:'camp',x:60,y:284,ind:[0,-1]},{til:'skov',x:552,y:208,ind:[-1,0]},{til:'lund',x:350,y:326,ind:[-.7,-.7]}],
  porte:[{a:'kloster',x:464,y:52},{a:'rede',x:430,y:254}],
  plads:[[182,248],[356,276],[322,178]],segl:[[128,238],[392,140]],doed:[516,240],
  steder:[[384,300],[256,146],[340,106],[500,262],[520,158],[232,322],[186,212]],
  huse:[[150,284,5,7,5,2.6],[210,196,5,5,4,1.8],[306,142,5,5,4,1.6],[420,208,4,6,4,1.7],[340,250,5,5,4,1.7],[90,312,5,5,4,1.5],[404,112,4,5,4,1.6],[530,196,4,4,4,1.6],[470,268,4,5,4,1.4],[272,240,5,6,4,1.8],[270,324,5,5,4,1.6]],
  grave:[[120,246,9,5],[270,216,8,4],[300,268,7,5],[388,232,7,5],[236,170,6,4],[346,152,6,4],[490,190,6,5],[116,300,6,4],[430,122,7,4],[402,276,6,4],[186,328,6,3]],
  klip:[17,2.4,4.6]},
/* Den døde skov: en krum halvmåne rundt om en dyb slugt */
skov:{start:'mark',n:210,midt:[302,186],maal:.335,luft:34,fyld:1.9,udg:3,kam:{m:['trae','trae2','sten2','trae2'],s:[1.7,2.5],hver:3},
  land:[[[74,338],[52,300],[40,250],[52,190],[88,122],[130,74],[176,60],[216,34],[262,26],[308,36],[352,22],[404,40],[446,76],[508,108],[546,164],[568,214],[562,268],[536,314],[492,316],[470,280],[458,238],[424,204],[388,186],[352,164],[300,160],[250,170],[210,196],[186,230],[172,270],[168,318],[126,348]]],
  slugt:[[[180,230],[204,190],[248,163],[300,153],[354,157],[394,180],[430,200],[464,234],[478,280],[498,330],[470,380],[150,380],[158,316],[164,268]]],
  soer:[[216,110,5],[76,232,5]],sten:[286,102],
  pletter:[[98,196,12,.95],[164,104,12,1],[240,64,12,1],[332,106,12,.9],[424,92,11,.7],[118,282,11,.95],[506,192,12,1]],
  hoved:[[[84,150],[116,130],[160,104],[230,86],[320,84],[410,110],[474,164],[508,226],[522,290]],[[320,84],[308,112],[302,140]],[[320,84],[342,72],[352,60]]],
  veje:[[[116,130],[98,190],[104,250],[118,318]],[[160,104],[156,170],[130,226],[104,250]],[[410,110],[396,140],[420,172],[474,164]]],
  ud:[{til:'mark',x:84,y:150,ind:[0,-1]},{til:'slagge',x:522,y:290,ind:[-.7,-.7]},{til:'mose',x:118,y:318,ind:[-.7,-.7]}],
  porte:[{a:'hoj',x:354,y:52},{a:'dyb',x:302,y:132}],
  plads:[[184,120],[262,112],[446,164]],segl:[366,132],doed:[64,256],
  steder:[[238,132],[478,104],[536,200],[206,58],[70,206],[148,246],[400,152]],
  klip:[15,2.2,4]},
/* Slaggemarken: en ring om et krater af lava med Klokkens bund på en ø i midten */
slagge:{start:'skov',n:192,midt:[300,186],maal:.32,luft:39,fyld:1.9,udg:3,
  land:[[[566,186],[518,236],[504,293],[420,315],[344,342],[256,342],[180,315],[97,293],[82,236],[34,186],[76,135],[105,84],[174,49],[258,38],[346,23],[416,60],[504,79],[523,135]]],
  slugt:[[[447,184],[420,216],[389,244],[336,260],[278,254],[218,248],[197,214],[165,184],[193,153],[223,124],[276,108],[334,114],[394,120],[415,154]]],
  oer:[[[361,184],[348,202],[325,217],[293,212],[263,204],[259,184],[265,165],[292,153],[323,155],[353,164]]],
  bro:[[11,[[432,238],[352,206],[318,192]]]],
  sten:[346,86],
  pletter:[[146,116,11,.5],[236,72,10,.5],[116,216,12,.6],[352,90,12,.35],[250,308,11,.55],[436,284,10,.5],[486,156,11,.4]],
  hoved:[[[104,96],[190,66],[300,58],[410,74],[470,118],[500,180],[486,236],[462,272]],[[470,118],[486,128],[500,142]],[[486,236],[432,238],[352,206],[320,193]]],
  veje:[[[104,96],[82,160],[108,242],[196,308],[310,324],[410,300],[462,272]],[[108,242],[104,262]]],
  ud:[{til:'skov',x:104,y:96,ind:[1,0]},{til:'kyst',x:462,y:276,ind:[-.7,-.7]},{til:'oerken',x:108,y:260,ind:[0,-1]}],
  porte:[{a:'glod',x:504,y:134},{a:'spejl',x:304,y:288},{a:'hjerte',x:308,y:180}],
  plads:[[438,98]],segl:[286,92],doed:[524,236],
  steder:[[146,190],[226,276],[230,96],[384,322],[530,190],[64,196],[398,106]],
  klip:[14,2.2,3.8]}};
/* tegningen ligger på skrå i forhold til felterne, ligesom kortet (landkort.js): et felt mod højre på kortet er ét op ad x og ét ned ad y */
const fp=(a,X,Y)=>{const F=FORMT[a],u=(X-F.midt[0])*F.maal*Math.SQRT1_2,v=(Y-F.midt[1])*F.maal/.62*Math.SQRT1_2;return[Math.round(F.n/2+u+v),Math.round(F.n/2+v-u)]};
/* felterne i landet: land er 1, hvor der er jord, kyst er felter ind til kanten (under nul: ud til land), vd er søer og floder, og dyb er slugter. Regnes én gang */
const formGemt={};
function formAf(a){if(formGemt[a])return formGemt[a];const F=FORMT[a],n=F.n,land=new Uint8Array(n*n),q=F.maal*Math.SQRT1_2,ud=[];
  // omridset rundes af, så der ikke er knæk
  const blød=L=>{const o=[];for(let i=0;i<L.length;i++){const[p0,p1,p2,p3]=[-1,0,1,2].map(d=>L[(i+d+L.length)%L.length]);for(let t=0;t<1;t+=.25)o.push([0,1].map(k=>.5*(2*p1[k]+(p2[k]-p0[k])*t+(2*p0[k]-5*p1[k]+4*p2[k]-p3[k])*t*t+(3*p1[k]-p0[k]-3*p2[k]+p3[k])*t*t*t)))}return o};
  for(const l of F.land)ud.push(blød(l));
  const slugt=(F.slugt||[]).map(blød),soe=(F.soe||[]).map(blød),oer=(F.oer||[]).map(blød),stk=L=>L.map(([x,y])=>{const u=(x-F.midt[0])*q,v=(y-F.midt[1])*q/.62;return[n/2+u+v,n/2+v-u]}),
    langs=(L,x,y)=>{let m=99;for(let j=1;j<L.length;j++){const[ax,ay]=L[j-1],[bx,by]=L[j],t=clamp(((x+.5-ax)*(bx-ax)+(y+.5-ay)*(by-ay))/((bx-ax)**2+(by-ay)**2),0,1);m=Math.min(m,Math.hypot(ax+(bx-ax)*t-x-.5,ay+(by-ay)*t-y-.5))}return m},
    flod=(F.flod||[]).map(([b,L])=>[b/2,stk(L)]),vad=[...(F.vad||[]).map(([x,y,r])=>[...stk([[x,y]])[0],r]),...[...F.ud,...F.porte].map(o=>[...stk([[o.x,o.y]])[0],5]),...F.steder.map(o=>[...stk([o])[0],7]),[...stk([F.sten])[0],5]],veje=[...F.hoved,...F.veje].map(stk),soer=(F.soer||[]).map(([x,y,r])=>[...stk([[x,y]])[0],r]),vd=new Uint8Array(n*n),dyb=new Uint8Array(n*n);
  const kasse=ud.map(L=>[Math.min(...L.map(p=>p[0])),Math.min(...L.map(p=>p[1])),Math.max(...L.map(p=>p[0])),Math.max(...L.map(p=>p[1]))]),
    inde=(L,x,y)=>{let c=false;for(let i=0,j=L.length-1;i<L.length;j=i++){const[a0,b0]=L[i],[a1,b1]=L[j];if(b0>y!==b1>y&&x<(a1-a0)*(y-b0)/(b1-b0)+a0)c=!c}return c},
    bro=(F.bro||[]).map(([b,L])=>[b/2,stk(L)]);
  for(let y=5;y<n-5;y++)for(let x=5;x<n-5;x++){ // små vige i kanten
    const px=x+.5+Math.sin(y*.37+1.3)*.9+Math.sin(y*.13+x*.09)*1.5,py=y+.5+Math.sin(x*.41+.4)*.9+Math.sin(x*.15-y*.07+2)*1.5,u=(px-py)/2/q+F.midt[0],v=((px+py)/2-n/2)/q*.62+F.midt[1];let i=ud.findIndex((L,i)=>{const k=kasse[i];return u>=k[0]&&v>=k[1]&&u<=k[2]&&v<=k[3]&&inde(L,u,v)});
    // slugter og vand inde i landet. Hvor en vej går over, og ved vadestederne, bliver der stående en bred bræmme tør jord
    if(i>=0&&!oer.some(L=>inde(L,u,v))){const k=y*n+x,h=slugt.some(L=>inde(L,u,v))?2:soe.some(L=>inde(L,u,v))||soer.some(([a,b,r])=>Math.hypot(a-x-.5,b-y-.5)<r+Math.sin(x*.7+y*.4)*.4+Math.sin(y*.6-x*.3)*.4)||flod.some(([r,L])=>langs(L,x,y)<r+Math.sin(x*.4+y*.27)*.5)?1:0;
      if(h&&!vad.some(([a,b,r])=>Math.hypot(a-x-.5,b-y-.5)<r)&&!(h===1&&veje.some(L=>langs(L,x,y)<3.4))){i=-1;(h===2?dyb:vd)[k]=1}}
    if(i<0&&slugt.some(L=>inde(L,u,v)))dyb[y*n+x]=1;   // slugten kan også gå ud over kanten
    if(i<0&&bro.some(([r,L])=>langs(L,x,y)<r+Math.sin(x*.5+y*.3)*.45)){i=0;vd[y*n+x]=dyb[y*n+x]=0}
    if(i>=0)land[y*n+x]=1}
  const afst=v=>{const D=new Float32Array(n*n).fill(99),W=Math.SQRT2,til=(k,o,l)=>{if(D[o]+l<D[k])D[k]=D[o]+l};for(let k=0;k<n*n;k++)if(land[k]===v)D[k]=0;for(let y=1;y<n-1;y++)for(let x=1;x<n-1;x++){const k=y*n+x;til(k,k-1,1);til(k,k-n,1);til(k,k-n-1,W);til(k,k-n+1,W)}for(let y=n-2;y>0;y--)for(let x=n-2;x>0;x--){const k=y*n+x;til(k,k+1,1);til(k,k+n,1);til(k,k+n+1,W);til(k,k+n-1,W)}return D},I=afst(0),U=afst(1),kyst=new Float32Array(n*n);
  for(let k=0;k<n*n;k++)kyst[k]=land[k]?I[k]:-U[k];return formGemt[a]={land,kyst,vd,dyb,n}}
/* tegningens mål bliver til felter. Kaldes af vidLand() i stedet for de regnestykker, de firkantede lande bruger */
function formLand(a,L){const F=FORMT[a],P=([x,y,...r])=>[...fp(a,x,y),...r],om=v=>(v||[]).map(P);Object.assign(L,{n:F.n,udg:F.udg,luft:F.luft,fyld:F.fyld,sten:P(F.sten),plads:om(F.plads),pletter:om(F.pletter),doed:P(F.doed)});
  L.hoved=F.hoved.map(om);L.veje=[...L.hoved,...F.veje.map(om)];
  for(const q of L.ud){const o=F.ud.find(o=>o.til===q.til);[q.x,q.y]=fp(a,o.x,o.y);q.ind=o.ind}for(const q of L.porte){const o=F.porte.find(o=>o.a===q.a);[q.x,q.y]=fp(a,o.x,o.y)}
  const S=[].concat(F.segl[0].length?F.segl:[F.segl]);for(const s of SEGL)if(s.a===a)[s.x,s.y]=P(S.shift())}
/* store ting langs kanten, uden for det sted man kan gå: bjergkamme, stammer, krystaller. De er store bagtil og små foran, så de aldrig dækker helten. FORMT[a].kam: {m: ting, s: [mindst, størst], hver: felter imellem, ud: hvor langt ude} */
function formKam(a,{P,lamp}){const K=(FORMT[a]||{}).kam;if(!K||!LAND[a].form||!P.length)return;const A=formAf(a).kyst,S=[],r=rng(LAND[a].fro*3+1),L=[];for(let k=0;k<N*N;k++)if(!G.g[k]&&!G.slugt[k]&&A[k]<=-(K.ud||2)&&A[k]>-(K.ud||2)-1.5)L.push([r(),k]);L.sort((a,b)=>a[0]-b[0]);
  for(const[,k]of L){const x=k%N+.5,y=(k/N|0)+.5;if([...LAND[a].ud,...LAND[a].porte].some(q=>Math.hypot(q.x-x,q.y-y)<8)||S.some(s=>Math.hypot(s[0]-x,s[1]-y)<K.hver))continue;S.push([x,y]);const d=q=>A[clamp((y|0)+q,0,N-1)*N+clamp((x|0)+q,0,N-1)],bag=d(3)>d(-3),s=bag?K.s:[K.s[0]*.4,K.s[0]*.62];P(pick(K.m),x,y,{s:rnd(...s),klit:1})}}
const landUdg=a=>LAND[a]&&LAND[a].udg||2;
/* en helt, der kendte landet, før det fik sin nuværende form: det befriede flytter med til de samme lysninger, og dødsporten findes igen.
   Har landet bare fået en ny størrelse (foer: udgave til [n, maal]), følger det sete kort og heltens eget mærke med. Var formen en anden, begynder kortet forfra */
function formFlyt(a,fra){const D=(H.ryddet||{})[a],L=LAND[a],P=L.pletter,F=FORMT[a],G0=F&&(F.foer||{})[fra],s0=G0&&(H.set||{})[a];for(const k in D||{})if(P[k])D[k]=[P[k][0],P[k][1]];else delete D[k];if(H.set)delete H.set[a];delete kort[a];if(H.husk&&H.husk.huse)delete H.husk.huse[a];   // husene ved vejen vælges igen (husker.js)
  const M=H.mrk&&H.mrk.a===a?H.mrk:null;
  if(!G0){if(M)delete H.mrk}else{const[n0,m0]=G0,n=F.n,q=F.maal/m0;if(M){M.x=(M.x-n0/2)*q+n/2;M.y=(M.y-n0/2)*q+n/2}
    if(s0)try{const S=setUd(s0,n0),T=new Uint8Array(n*n);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const u=(x+.5-n/2)/q+n0/2|0,v=(y+.5-n/2)/q+n0/2|0;if(u>=0&&v>=0&&u<n0&&v<n0)T[y*n+x]=S[v*n0+u]}H.set[a]=setPak(T)}catch(e){}}
  const q=(H.porte||{})[a];if(q)delete q.s}
