/* DREADKNELL: Jake og Gogge træner ved smedjen. De er kun med for sjov: ingen opgave, ingen belønning, intet bliver gemt.
   Den ene løfter, og den anden tæller højt og snyder. Så bytter de plads. Det, de løfter, vokser med lejren (VENNER.vaegt): først en gren, så en tønde, så Broks ambolt og til sidst Brok selv.
   Ved siden af ligger stenen, de aldrig har kunnet løfte. Trykker man på den, løfter helten den med én hånd, og de to står helt stille og glor.
   ALT, de siger, og alle tal står i VENNER. En ny eller ændret sætning skal også have en linje i en.js og de fire sprog_*.js. Hvordan de ser ud, står i FIG.jake og FIG.gogge i monstre3d.js og i tools/look/venner.py.
   Ordene står over hovedet, er indtalt på engelsk (vennerLinjer) og tier, når nogen anden taler. Prøves i tools/t-venner.js og tools/venner.js */
const VENNER={til:1,midt:[38.2,23.2],hoer:7,rep:1.8,hvil:2.6,bytte:1.7,
  vaegt:['gren','toende','anvil','anvil','brok','brok'],   // efter byTrin() i byen.js
  tael:['Seks.','Syv.','Otte.','Otte.','Otte.'],
  brok:{foerst:12,hver:90,vej:14,fri:2.4,kald:'Brok, har du et øjeblik?',tael:['En.','To.','To en halv.'],siger:['Sæt mig ned.','Jernet bliver koldt, mens I leger.','Ikke nu igen.'],efter:[['Han har taget på.','Det er forklædet.']]},
  sten:{op:1.1,holder:3.2,ned:.7,glo:1.6,efter:[['Den har vi prøvet at løfte i to år.','Den sad løs. Det var os, der løsnede den.'],['Med én hånd.','Jeg så det ikke. Så tæller det ikke.'],['Gør det igen.','Nej. Lad være.']]},
  // efter et sæt: først den, der løftede, så den, der talte. Listen efter hvem, der løftede, og efter hvad
  snak:{alle:[['Var det ikke otte før?','Jeg tæller kun de pæne.'],['Hvor mange var det?','Otte. Det er altid otte.'],['Nu er det din tur.','Jeg har lige talt. Det er også hårdt.']],
    jake:[['Er den ikke lidt let?','Sig det igen, når du har fået luft.']],gogge:[['Jeg løfter den højest.','Du starter også højest oppe.']],
    gren:[['Grenen er tungere i dag.','Det er, fordi den er våd.']],toende:[['Er tønden tom?','Den var fuld, da vi begyndte.']],anvil:[['Ved Brok, at vi har lånt hans ambolt?','Han ved, at den er væk.']],brok:[['Nu mangler vi kun noget tungere.','Kig ikke på Brok. Han kan mærke det.']]},
  // når man taler til dem
  jake:['Kort vej op. Det kalder jeg teknik.','Gogge tæller, og jeg løfter. Det passer os begge bedst.','En mere. Der er altid en mere.'],
  gogge:['Jeg kan se helt til klostret herfra. Jake tager mit ord for det.','Formen er i orden. Det er tallene, der driller.','Vil du tælle? Du skal bare stoppe ved otte.']};
Object.assign(PPL,{jake:{n:'Jake',look:'p_jake',tint:[.4,.2,.16,.7]},gogge:{n:'Gogge',look:'p_gogge',tint:[.2,.28,.4,.7]}});LIVET.bliver.push('jake','gogge');

/* hvem der kan komme til at sige hvad, til de indtalte stemmer (fort_linjer.js) */
function vennerLinjer(){const J='jake',G_='gogge',K=VENNER,L=[],begge=(...a)=>{for(const t of a)L.push([J,t],[G_,t])};
  begge(...K.tael,K.brok.kald,...K.sten.efter.flat());for(const k in K.snak)for(const[a,b]of K.snak[k]){if(k!==G_)L.push([J,a],[G_,b]);if(k!==J)L.push([G_,a],[J,b])}
  K.brok.tael.forEach((t,i)=>L.push([i%2?G_:J,t]));for(const[a,b]of K.brok.efter)L.push([J,a],[G_,b]);for(const t of K[J])L.push([J,t]);for(const t of K[G_])L.push([G_,t]);for(const t of K.brok.siger)L.push(['brok',t]);return L}

/* ---------- Kroppen: benene bøjes og armene finder selv ud til det, der løftes. Kaldes fra look.js ---------- */
window.VENF=(()=>{const T=THREE,V=()=>new T.Vector3(),a=V(),b=V(),c=V(),d=V(),u=V(),pol=V(),q=new T.Quaternion(),q2=new T.Quaternion(),eu=new T.Euler();
  const saet=(Q,n,k,w)=>{const o=LOOK.JI[n]*4;q2.set(Q[o],Q[o+1],Q[o+2],Q[o+3]).slerp(k,w);Q[o]=q2.x;Q[o+1]=q2.y;Q[o+2]=q2.z;Q[o+3]=q2.w},rot=(Q,n,x,y,z,w)=>saet(Q,n,q.setFromEuler(eu.set(x,y,z,'YXZ')),w),qAf=(Q,n)=>{const o=LOOK.JI[n]*4;return q2.set(Q[o],Q[o+1],Q[o+2],Q[o+3])};
  // hvor et led er, når kroppen står, som Q siger
  const sted=(Q,P,f,led,ud)=>{ud.set(f.rest.hips.x+P[0],f.rest.hips.y+P[1]*f.hs,f.rest.hips.z+P[2]);let far='hips';for(const n of led){ud.add(c.copy(f.rest[n]).sub(f.rest[far]).applyQuaternion(qAf(Q,far)));far=n}return ud};
  const arm=(Q,P,f,S,maal,op,w)=>{const s=S==='L'?1:-1,o=f.rest['fore'+S].distanceTo(f.rest['arm'+S]),n=f.rest['hand'+S].distanceTo(f.rest['fore'+S]);sted(Q,P,f,['sp1','sp2','sp3','sho'+S,'arm'+S],a);
    d.copy(maal).sub(a);let l=Math.min(d.length(),(o+n)*.995);d.normalize();const x=(o*o-n*n+l*l)/(2*l),h=Math.sqrt(Math.max(0,o*o-x*x));pol.set(s*(.7+.3*op),-1+op,-.25+.6*op);pol.addScaledVector(d,-pol.dot(d)).normalize();
    b.copy(d).multiplyScalar(x).addScaledVector(pol,h);u.copy(b).normalize();c.set(s,0,0);saet(Q,'arm'+S,q.setFromUnitVectors(c,u),w);u.copy(d).multiplyScalar(l).sub(b).normalize();c.set(s,0,0);q.setFromUnitVectors(c,u);saet(Q,'fore'+S,q,w);saet(Q,'hand'+S,q,w)};
  const M=V();
  return{
    // L: {h: hændernes højde, z: hvor langt fremme, b: halvt så bredt som grebet, w: hvor meget}
    folk(Q,P,f,L){const w=L.w,h=L.h/f.g.scale.x,lav=clamp((1.15-h)/.75,0,1),op=clamp((h-1.35)/.45,0,1),drop=.3*lav+(L.dyk||0),t=Math.acos(clamp(1-drop/.733,-1,1)),ln=lav*.75-op*.07;
      rot(Q,'hips',ln*.45,0,0,w);for(const[n,k]of[['sp1',.6],['sp2',.8],['sp3',1],['neck',.55],['head',.2]])rot(Q,n,ln*k-(n==='head'?op*.25:0),0,0,w);
      for(const[S,s]of[['L',1],['R',-1]]){rot(Q,'leg'+S,-t,s*.25,s*.17,w);rot(Q,'shin'+S,t*.95,s*.25,s*.1,w);rot(Q,'foot'+S,0,s*.35,0,w);rot(Q,'toe'+S,0,s*.35,0,w);rot(Q,'sho'+S,0,0,s*.35*op,w)}
      P[0]*=1-w;P[1]+=(-drop-P[1])*w;P[2]+=(-.12*lav-P[2])*w;
      for(const[S,s]of[['L',1],['R',-1]])arm(Q,P,f,S,M.set(s*L.b/f.g.scale.x,h+(L.skaev||0)*s,L.z/f.g.scale.x),op,w)},
    // helten løfter med højre hånd: k 0 er nede ved siden, 1 er strakt op
    helt(Q,P,f,L){const w=L.w,k=L.k;rot(Q,'shoR',0,0,-.35*k,w);u.set(-.45-.1*Math.sin(k*3.1),-.9+1.85*k,.12+.75*Math.sin(k*3.1)).normalize();c.set(-1,0,0);saet(Q,'armR',q.setFromUnitVectors(c,u),w);u.set(-.12,-.8+1.8*k,.2+.7*Math.sin(k*3.1)).normalize();c.set(-1,0,0);q.setFromUnitVectors(c,u);saet(Q,'foreR',q,w);saet(Q,'handR',q,w)},
    // hvor hænderne endte, ude i verden
    haand(f,L){const m=f.bn;a.setFromMatrixPosition(m.handR.matrixWorld);if(L.k===undefined){b.setFromMatrixPosition(m.handL.matrixWorld);a.add(b).multiplyScalar(.5)}L.haand=[a.x,a.y,a.z];L.r=f.g.rotation.y}}})();

/* ---------- Træningspladsen ---------- */
const venOm=L=>L.map(([a,b])=>[b,a]),venTeg=(x,y)=>[strak(venOm(LEJRBY.luft.x),x),strak(venOm(LEJRBY.luft.y),y)];   // den modsatte vej af luft(): fra lejrens mål til tegningens
const venV=()=>VENNER.vaegt[clamp(VENNER.proev??byTrin(),0,5)];
const venMod=(n,x,y)=>Math.atan2(y-n.y,x-n.x),VENK=Math.SQRT1_2;
/* sideplads s (til højre på skærmen) og dybde f (frem mod den, der spiller), målt fra midten */
const venPl=(V,s,f)=>({x:V.x+(s+f)*VENK,y:V.y+(f-s)*VENK});
function venByg(){const c=luft(...VENNER.midt),V=G.venner={x:c.x,y:c.y,f:'hvil',t:1.5,l:0,sagt:[],v:venV(),br:VENNER.brok.foerst,nr:0,rest:null};if(V.v==='brok')V.v='anvil',V.kanBrok=1;
  const N_=(id,s,f)=>{const q=venPl(V,s,f),[x,y]=venTeg(q.x,q.y),n=npcAt(id,x,y,'enc','Træner');n.egne=1;n.a=Math.PI/4;n.nr=0;n.enc=()=>{n.siger=null;SFX.talk&&SFX.talk();tale(n.n,id,VENNER[id][n.nr++%VENNER[id].length],1)};return n};
  V.jake=N_('jake',0,0);V.gogge=N_('gogge',1.75,.1);V.F=[V.jake,V.gogge];
  const P=(m,s,f,o={})=>{const q=venPl(V,s,f),[x,y]=venTeg(q.x,q.y);G.props.push({m,x,y,r:0,...o})},i=clamp(VENNER.proev??byTrin(),0,5);
  // det, de er blevet for stærke til, ligger ved siden af
  P('saek',-.9,2.5,{s:.9});if(i>0)P('gren',.6,2.7,{r:.5});if(i>1)P('toende',2.35,1.3,{s:.8});
  const q=venPl(V,-1.85,.9),[x,y]=venTeg(q.x,q.y);V.sten={x:q.x,y:q.y,h:0,t:0};plet('loeft',x,y,'En tung sten','Ingen har løftet den',venSten,1.6,1)}
function venInd(V){V.F[0]=V.jake;for(const[n,q]of[[V.jake,venPl(V,0,0)],[V.gogge,venPl(V,1.75,.1)],[G.pletter.find(o=>o.id==='plet_loeft'),V.sten]])if(n){n.x=q.x;n.y=q.y;if(n.hjem)n.hjem={x:q.x,y:q.y}}const k=(V.sten.y|0)*N+(V.sten.x|0);if(G.g[k]===1)G.g[k]=2;if(clamp(VENNER.proev??byTrin(),0,5)>1){const q=venPl(V,2.35,1.3),k=(q.y|0)*N+(q.x|0);if(G.g[k]===1)G.g[k]=2}V.rest=venPl(V,0,.55)}
/* der tales kun, når man kan høre det, og når ingen andre taler */
const venStille=()=>!tales.length&&!(typeof samNu!=='undefined'&&samNu)&&!livT.snakker,venHoer=V=>dist(V,G.p)<VENNER.hoer&&venStille();
const venSig=(V,n,s,t)=>{if(!venHoer(V))return 0;for(const m of V.F)m.siger=null;sig(n,s);if(t)n.siger.d=t;livT.hils=Math.max(livT.hils,1.5);return n.siger.d};
/* to sætninger efter hinanden, og så videre. a siger den første */
function venOrd(V,L,a,b,saa){let i=V.sagt.length>5?(V.sagt.length=0):0;const fri=L.filter(l=>!V.sagt.includes(l[0])),l=pick(fri.length?fri:L);V.sagt.push(l[0]);V.f='snak';V.saa=saa;V.ko=[[a,l[0]],[b,l[1]]];V.t=.5}
const venGreb=v=>({gren:[.42,.3],toende:[.3,.42],anvil:[.26,.34]}[v]);   // [halv bredde, hvor langt fremme]
const venHop=(V,f,t)=>{V.f=f;V.t=t;V.t0=t};
/* gå fra et sted til et andet i en bue udenom den anden. k fra 0 til 1 */
function venGaa(n,fra,til,k,bue,d){const s=Math.sin(Math.PI*k)*bue,x=fra.x+(til.x-fra.x)*k-s*VENK,y=fra.y+(til.y-fra.y)*k-s*VENK,dx=x-n.x,dy=y-n.y;if(Math.hypot(dx,dy)>.001)hundDrej(n,Math.atan2(dy,dx),d);n.x=x;n.y=y;n.mv=k<1?.42:0}
/* smeden kan blive lånt, men kun når ingen har brug for ham */
const venBrokFri=(V,b)=>b&&b.hjem&&!b.laant&&!b.vej&&dist(b,G.p)>VENNER.brok.fri&&!samNuMed(b)&&dist(b,b.hjem)<.6;
const venSmed=smeden;smeden=function(n,d,stop){if(!n.laant)return venSmed(n,d,stop)};
function venHjem(V,b,d){if(!b||!b.laant)return;b.hojt=0;V.hjemT=(V.hjemT||0)+d;if(gaaMod(b,b.hjem,1.9,d)||V.hjemT>20){b.x=b.hjem.x;b.y=b.hjem.y;b.mv=0;b.laant=0;b.sti=null;V.hjemT=0;V.brok=null}}
function venTik(d){const V=G.venner,p=G.p,K=VENNER,[A,B]=V.l?[V.gogge,V.jake]:[V.jake,V.gogge],front=Math.PI/4,g=venGreb(V.v),b=V.brok;V.t-=d;V.br-=d;
  for(const n of V.F){n.frys=0;if(V.f!=='byt'&&V.f!=='stil'&&V.f!=='tilbage')n.mv=0}
  venStenTik(V,d);if(V.hjem)venHjem(V,V.brok,d),V.hjem=!!(V.brok&&V.brok.laant);
  const L=A.loeft,mod=(k,m,f)=>k+(m-k)*(1-Math.exp(-d*f));
  if(V.f==='glo'){for(const n of V.F){if(n.loeft)n.loeft=null;hundDrej(n,venMod(n,p.x,p.y),d*1.6);n.siger=null;n.frys=V.gt>.7?1:0}V.vh=mod(V.vh||0,0,16);V.gt+=d;if(!V.sten.op){V.st=(V.st||0)+d;if(V.st>K.sten.glo){for(const n of V.F)n.frys=0;const[a,c]=V.nr%2?[V.gogge,V.jake]:[V.jake,V.gogge];V.sagt=V.sagt.filter(s=>!K.sten.efter.some(l=>l[0]===s));const l=K.sten.efter[V.nr++%K.sten.efter.length];V.f='snak';V.saa='hvil';V.ko=[[a,l[0]],[c,l[1]]];V.t=.1;V.kig=1}}return}
  if(V.f==='snak'){for(const n of V.F){const o=n===V.jake?V.gogge:V.jake;hundDrej(n,V.kig?venMod(n,p.x,p.y):venMod(n,o.x,o.y),d)}if(V.t>0)return;const q=V.ko.shift();if(!q){V.kig=0;venHop(V,V.saa,V.saa==='byt'?K.bytte:K.hvil);return}q[0].gest=['n_tale',2,0];V.t=(venSig(V,q[0],q[1])||.6)+.25;return}
  if(V.f==='hvil'){hundDrej(A,front,d);hundDrej(B,venMod(B,A.x,A.y),d);if(V.t<0){A.loeft={h:.5,z:.55,b:g[0],w:0};V.g=0;venHop(V,'tag',1.3)}return}
  if(V.f==='tag'||V.f==='loeft'||V.f==='saet'){A.a=front;hundDrej(B,venMod(B,A.x,A.y),d)}
  const bryst=1.22*(V.l?1.15:.95),top=(V.l?2.24:1.86);
  if(V.f==='tag'){const k=1-V.t/V.t0;L.w=Math.min(1,L.w+d*4);V.g=ease2(k,.3,.6);const m=ease2(k,.42,1);L.h=.5+(bryst-.5)*m;L.z=.55+(g[1]-.55)*m;if(V.t<0){V.n=0;V.rt=0;V.sagtN=-1;venHop(V,'loeft',99)}return}
  if(V.f==='loeft'){V.rt+=d/K.rep;const n=K.tael.length,i=V.n,k=V.rt,sid=i===n-1,op=ease2(k,.12,sid?.62:.45)*(1-ease2(k,.72,1));L.h=bryst+(top-bryst)*op;L.z=g[1]+(.1-g[1])*op;L.dyk=.07*Math.sin(Math.PI*clamp(k/.24,0,1));L.skaev=sid&&k<.75?Math.sin(G.t*31)*.012:0;
    if(k>.5&&V.sagtN<i){V.sagtN=i;venSig(V,B,K.tael[i],1.15)}
    if(k>=1){V.rt=0;if(++V.n>=n)venHop(V,'saet',.9)}return}
  if(V.f==='saet'){const k=1-V.t/V.t0,m=1-ease2(k,0,.8);L.dyk=0;L.skaev=0;L.h=.5+(bryst-.5)*m;L.z=.55+(g[1]-.55)*m;const g0=V.g;V.g=1-ease2(k,.5,.85);if(g0>.2&&V.g<=.2)venBump(V.rest,V.v==='gren'?.25:.7);if(k>.8)L.w=Math.max(0,L.w-d*6);if(V.t<0){A.loeft=null;V.g=0;
      const br=G.npcs.find(n=>n.id==='brok');if(V.kanBrok&&V.br<0&&venHoer(V)&&venBrokFri(V,br)){V.brok=br;br.laant=1;V.br=K.brok.hver;V.hjemT=0;venSig(V,B,K.brok.kald);V.fra=V.F.map(n=>({x:n.x,y:n.y}));V.bt=0;venHop(V,'stil',K.bytte);return}
      venOrd(V,[...K.snak.alle,...K.snak[A.id],...(K.snak[V.kanBrok?'brok':V.v]||[]),...(V.kanBrok?K.snak.anvil:[])],A,B,'byt')}return}
  if(V.f==='byt'){const k=clamp(1-V.t/V.t0,0,1),a0=venPl(V,0,0),b0=venPl(V,1.75,.1);venGaa(A,a0,b0,k,.35,d);venGaa(B,b0,a0,k,1.25,d);if(V.t<0){A.mv=B.mv=0;V.l=1-V.l;venHop(V,'hvil',.8)}return}
  /* Brok: de to stiller sig på hver sin side af planken, han går op på den, og så løfter de */
  const S_=[venPl(V,-1.12,0),venPl(V,1.12,0)];
  if(V.f==='stil'){const k=clamp(1-V.t/V.t0,0,1);V.F.forEach((n,i)=>{if(k<1)venGaa(n,V.fra[i],S_[i],k,.5,d);else{n.mv=0;hundDrej(n,venMod(n,V.x,V.y),d)}});V.bt+=d;
    const til=gaaMod(b,{x:V.x,y:V.y},1.9,d);if(V.bt>K.brok.vej||til&&dist(b,V)>.5){V.hjem=1;venTilb(V);return}
    if(til&&k>=1){b.mv=0;b.x=V.x;b.y=V.y;hundDrej(b,front,d);b.hojt=.07;if((V.vent=(V.vent||0)+d)>.8){V.vent=0;for(const n of V.F)n.loeft={h:.35,z:.32,b:.22,w:0};V.n=0;V.sagtN=-1;venHop(V,'bloeft',6.6)}}return}
  if(V.f==='bloeft'){const k=1-V.t/V.t0,s=k*6.6,hop=[[.6,.35],[2.1,.72],[3.6,1.02]],ned=1-ease2(s,5.5,6.5);let h=.07;hop.forEach(([t0,z],i)=>{const f=i?hop[i-1][1]:.07;h+=(z-f)*ease2(s,t0,t0+.7);if(s>t0+.35&&V.sagtN<i){V.sagtN=i;venSig(V,i%2?V.gogge:V.jake,K.brok.tael[i],1.2)}});if(s>4.75&&V.sagtN<3){V.sagtN=3;if(venHoer(V)){for(const n of V.F)n.siger=null;sig(b,K.brok.siger[V.nrB=((V.nrB??-1)+1)%K.brok.siger.length])}}
    h=.07+(h-.07)*ned;const r=h>.1?Math.sin(G.t*27)*.012:0;b.hojt=Math.max(.05,h+r);b.a=front;b.mv=0;V.ph=b.hojt;V.F.forEach((n,i)=>{n.a=venMod(n,V.x,V.y);const m=n.loeft;m.w=Math.min(1,m.w+d*4);m.h=Math.max(.3,h-.03+r);m.skaev=0;if(s>6.3)m.w=Math.max(0,1-(s-6.3)*4)});
    if(V.t<0){venBump(V,.8);for(const n of V.F)n.loeft=null;V.ph=0;b.hojt=0;V.hjem=1;V.hjemT=0;venOrd(V,K.brok.efter,V.jake,V.gogge,'tilbage');V.fra=S_}return}
  if(V.f==='tilbage'){if(V.t0!==K.bytte||!V.gaar){V.gaar=1;venTilb(V)}const k=clamp(1-V.t/V.t0,0,1),M=[venPl(V,V.l?1.75:0,V.l?.1:0),venPl(V,V.l?0:1.75,V.l?0:.1)];V.F.forEach((n,i)=>venGaa(n,V.fra[i],M[i],k,.4,d));if(k>=1){V.gaar=0;for(const n of V.F)n.mv=0;venHop(V,'hvil',1)}}}
const venTilb=V=>{for(const n of V.F)n.loeft=null;V.fra=V.F.map(n=>({x:n.x,y:n.y}));V.gaar=1;venHop(V,'tilbage',VENNER.bytte)};
const ease2=(k,a,b)=>{k=clamp((k-a)/(b-a),0,1);return k*k*(3-2*k)};
const venBump=(q,v)=>{const l=dist(q,G.p);if(l<11&&SFX.vaegt)SFX.vaegt(v*Math.pow(1-l/11,1.3));burst(q,v>.5?7:3,'#a89878',1.2,8)};

/* ---------- Stenen ---------- */
function venSten(){const V=G.venner,p=G.p;if(!V||V.sten.op)return;const s=V.sten;s.op=1;s.t=0;s.pl=G.pletter.find(o=>o.id==='plet_loeft');if(s.pl)s.pl.r=0;s.k=0;s.fra=null;p.loeft={k:0,w:0};p.a=Math.PI/4;s.px=p.x;s.py=p.y;V.st=0;V.gt=0;
  if(V.f!=='glo'){if(V.brok&&V.brok.laant){V.hjem=1;V.hjemT=0}for(const n of V.F)n.mv=0;V.igen=V.f;V.ph=0;V.g=0;V.f='glo'}venHvor(V)}
/* de blev afbrudt midt i et bytte: stil dem, hvor de hører til, i det øjeblik de går i gang igen */
function venHvor(V){if(/stil|bloeft|tilbage|byt/.test(V.igen)||V.saa==='tilbage'){const a=dist(V.jake,venPl(V,0,0)),b=dist(V.gogge,venPl(V,0,0));V.l=a<=b?0:1;V.ret=1;V.saa='hvil'}}
function venStenTik(V,d){const s=V.sten,p=G.p,K=VENNER.sten;if(V.ret&&V.f==='hvil'){V.ret=0;venTilb(V)}if(!s.op){return}
  s.t+=d;const L=p.loeft,slip=Math.hypot(p.x-s.px,p.y-s.py)>.25||p.atk>0||p.cast>0||p.dash>0||p.dead||!L;
  if(slip&&!s.fald){s.fald=s.t;if(p.loeft)p.loeft=null}
  if(s.fald){s.k=Math.max(0,s.k-d*3.2);if(s.k<=0){s.op=0;s.fald=0;venStenNed(s)}return}
  const T1=K.op,T2=T1+K.holder,T3=T2+K.ned;L.w=Math.min(1,s.t*5)*(s.t>T3-.12?0:1);if(s.t>T3-.12)L.w=Math.max(0,(T3-s.t)/.12);L.k=ease2(s.t,.3,T1)*(1-ease2(s.t,T2,T3-.15));s.k=ease2(s.t,.22,.6)*(1-ease2(s.t,T2+.1,T3));if(s.t>=T3){s.op=0;p.loeft=null;s.k=0;venStenNed(s)}}
const venStenNed=s=>{if(s.pl)s.pl.r=1.6;SFX.vaegt&&SFX.vaegt(1);burst(s,14,'#a89878',2,10);shake=Math.max(shake,3)};

HOOK.push((t,d)=>{if(!H||!G)return;if(G.area!=='camp'){if(t==='build')G.venner=null;return}
  if(t==='build'){G.venner=null;if(!H.hop)delete VENNER.proev;if(VENNER.til&&!H.laan)venByg();return}const V=G.venner;if(!V)return;
  if(t==='enter'){if(G.p)G.p.loeft=null;venInd(V);return}
  if(t==='tick'&&V.rest&&G.mode==='play'&&V.jake.hjem)venTik(d)});

/* ---------- Tingene tegnes, hvor hænderne er ---------- */
{const l0=window.livTegn,Y={gren:.0,toende:-.16,anvil:.06},J={gren:.06,toende:0,anvil:0},SK={gren:1,toende:.8,anvil:.8};window.livTegn=(X,t)=>{if(l0)l0(X,t);const V=G&&G.venner;if(!V||!V.rest||!G.p||G.mode==='title'||G.area!=='camp'||!X.stykke||dist(V,G.p)>26)return;const{stykke,db}=X;
  V.O=V.O||{v:{},p:{},s:{}};const A=V.l?V.gogge:V.jake,v=V.v,q=V.rest,L=A.loeft,k=V.f==='loeft'?1:V.g||0;let x=q.x,y=J[v],z=q.y,r=-Math.PI/4+Math.PI/2;
  if(L&&L.haand){const h=V.sidst=[L.haand[0],L.haand[1]+Y[v],L.haand[2]];x+=(h[0]-x)*k;y+=(h[1]-y)*k;z+=(h[2]-z)*k}else if(V.f==='glo'&&V.falder){x=V.falder[0];z=V.falder[2];y=V.falder[1]}
  if(V.f==='glo'){if(!V.falder&&V.vp)V.falder=V.vp.slice();if(V.falder){const F=V.falder;V.fv=(V.fv||0)+.012;F[1]=Math.max(J[v],F[1]-V.fv);F[0]+=(q.x-F[0])*.12;F[2]+=(q.y-F[2])*.12;y=F[1];x=F[0];z=F[2]}}else if(V.falder){V.falder=null;V.fv=0}V.vp=[x,y,z];
  const c=stykke(V.O.v,v,t,SK[v]);c.g.position.set(x,y,z);c.g.rotation.set(0,r,L&&L.skaev?L.skaev*3:0);db.add(x,.012,z,v==='gren'?.5:.55,0,[0,0,0],1,.6-.3*Math.min(1,y/2));
  if(V.kanBrok){const c=stykke(V.O.p,'planke',t);c.g.position.set(V.x,Math.max(0,(V.ph||0)-.06),V.y);c.g.rotation.y=Math.PI/4}
  const s=V.sten,H_=G.p.loeft&&G.p.loeft.haand;if(H_)s.top=[H_[0],H_[1]+.06,H_[2]];const m=s.op&&s.top?s.k:0,e=s.op&&s.top?s.top:[s.x,0,s.y],g=stykke(V.O.s,'loeftesten',t);if(m>0)g.fast=g.fast||g.m.material,g.m.material=GFX.inner.loes;else if(g.fast)g.m.material=g.fast;g.g.position.set(s.x+(e[0]-s.x)*m,Math.max(0,e[1]*m),s.y+(e[2]-s.y)*m);g.g.rotation.y=.5;db.add(g.g.position.x,.012,g.g.position.z,.95,0,[0,0,0],1,.75-.35*m)}}
