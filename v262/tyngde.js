/* DREADKNELL: hvordan et slag føles. Tre trin, som man skal kunne mærke forskel på: almindeligt slag, kritisk slag og ultimativ evne.
   Filen ændrer aldrig skade, liv eller heltens fart. Den bestemmer kun, hvad man ser og hører, og hvordan de faldne ryger.
   1 anslag     hver evne har en slags (ARTER): snit, knus, ild, is, lyn, skygge, ben, pil, lys, gift. Den giver gnister, lyd og måde at dø på
   2 reaktion   den, der bliver ramt, vipper væk fra slaget (e.vip), og helten og fjenden hænger et øjeblik i slaget (holdt)
   3 døden      et hårdt slag løfter den faldne, og et meget hårdt slår den i stykker (sprunget)
   4 ultimativ  optakt, bølger og et sidste brag, med mørke i kanten, lys og kamera (ULTFOEL)
   game.js kalder slagRamt() for hvert slag, gfx.js spørger efter e.vip og c.flyv, ui.js efter slagZoom og slagLag. Alle tal står i TYNGDE. */
const TYNGDE={
  vip:[.15,.27,.42,.4],vipTung:.45,vipBoss:.2,vipRo:8.5,             // hvor meget den ramte vipper pr. trin, for de tunge og for bosser, og hvor hurtigt den retter sig op
  hold:[.035,.06,.085,.05],                                          // sekunder, figurerne hænger i slaget. Kun billedet: spillet går videre, og en helt i løb mærker det ikke
  flyv:{h:[0,.3,.75,1.05],t:.42,fart:[1,1.15,1.45,1.6]},             // hvor højt og langt en falden ryger
  spring:{over:.16,tung:.3,max:5,pr:.45,bid:.035,ro:1.6},            // så meget skade over det sidste liv (del af fuldt liv) slår den i stykker, højst så mange pr. tid. bid: verden står stille, og mindst så længe imellem
  zoom:{hug:.007,krit:.016,spraeng:.026,ult:.075,brag:-.06},         // kameraet går en anelse tættere på
  max:26,pr:9,                                                       // så mange anslag på skærmen, og så mange nye pr. tiendedel sekund
  serie:.2};                                                         // mindst så længe mellem to kritiske ryk i kameraet
/* hvilken slags hver evne er. Resten følger klassens eget våben */
const VAABENART={weaver:'snit',knight:'knus',witch:'ild',binder:'snit',falk:'pil'};
const ARTER={spin:'snit',knives:'snit',storm:'snit',leap:'skygge',nova:'skygge',twin:'skygge',bash:'knus',charge:'knus',quake:'knus',holy:'lys',cry:'lys',pillar:'lys',
  ball:'ild',meteor:'ild',ashes:'ild',ice:'is',chain:'lyn',prison:'is',raise:'ben',spyd:'ben',ribben:'ben',draen:'snit',forband:'skygge',haand:'ben',haer:'ben',lig:'gift',
  multi:'pil',gennem:'pil',regn:'pil',faelde:'knus',spring:'pil',falk:'snit',jagt:'pil'};
const ARTC={snit:[1,.86,.8],knus:[1,.8,.5],ild:[1,.42,.1],is:[.45,.8,1],lyn:[.45,.72,1],skygge:[.6,.28,1],ben:[.75,1,.8],pil:[.6,.88,1],lys:[1,.78,.34],gift:[.4,1,.3]};
/* den ultimative evnes forløb: hvor længe optakt og kamp varer, og hvilken slags den er. Når 'sidst' er sat, kommer braget efter så lang tid; ellers på den sidste bølge */
const ULTFOEL={weaver:{k:'skygge',l:2.4,boelger:1},knight:{k:'lys',l:1.4,boelger:3},witch:{k:'ild',l:3.5,sidst:3.34},binder:{k:'ben',l:1.1,boelger:9,sen:1},falk:{k:'pil',l:3.2,sidst:3.1}};

const ultFoel=()=>ULTFOEL[ULT[H.cls].foel||H.cls];
let artNu=null;                             // {k slags, u ultimativ}: den evne, der er i gang netop nu
/* kører f som en del af en evne og mærker alt, evnen sender af sted, så slaget kan kendes, når det rammer senere */
function medArt(a,f){const L=[G.shots,G.zones,G.rain,G.allies,G.acts],n=L.map(l=>l.length),foer=artNu;artNu=a;
  try{return f()}finally{artNu=foer;[G.shots,G.zones,G.rain,G.allies,G.acts].forEach((l,i)=>{if(l!==L[i])return;for(let j=n[i];j<l.length;j++){const x=l[j];if(i===3)x.art=a;else if(i===4){const g=x.f;x.f=()=>medArt(a,g)}else if(!x.basic)x.st={...x.st,art:a}}})}}
const artTil={};for(const id in ARTER)artTil[id]={k:ARTER[id],id};
const useSkillT=useSkill;useSkill=(id,s)=>G.p&&!G.p.form&&artTil[id]?medArt(artTil[id],()=>useSkillT(id,s)):useSkillT(id,s);
const artAf=o=>{const p=G.p;return o.art||artNu||(p.spin>0&&p.spinK&&artTil[p.spinK.id])||(p.dash>0&&p.charge&&artTil.charge)||null};

/* ---------- Anslaget ---------- */
let slagL=[],slagN=0,slagT=0,holdt=0,kritT=-9,bidT=-9,sprN=0,sprT=0;
const tilf=Math.random;                       // pynten har sine egne tilfældige tal, så spillets forbliver, som de var
const letGfx=()=>typeof qNow==='function'&&(qNow()<1||!grafDel('effekter'));
function anslag(o){if(slagL.length>=(letGfx()?TYNGDE.max/2:TYNGDE.max))slagL.shift();slagL.push({l:o.m,sd:tilf()*9,...o})}
/* dråber og splinter i slagets retning */
function stroem(x,y,z,a,bred,n,c,v,op=70){for(let i=0;i<n&&G.fx.length<290;i++){const q=a+(tilf()-.5)*bred,s=(.35+tilf()*.65)*v;G.fx.push({x,y,z:z+tilf()*20-10,vx:Math.cos(q)*s,vy:Math.sin(q)*s,vz:20+tilf()*op,l:.25+tilf()*.4,c:c[tilf()*c.length|0],s:2+tilf()*3})}}
/* game.js kalder denne, når skaden er givet, og før en falden bliver ryddet op. w er slagets vægt */
window.slagRamt=(e,d,cr,w,fx,fy,o)=>{
  const p=G.p,T=TYNGDE,A=artAf(o),k=A?A.k:p.form?'knus':VAABENART[H.cls]||'snit',egen=!o.ally,trin=!egen||o.nob?0:A&&A.u?3:cr?2:w>=1.5?1:0,doed=e.hp<=0;
  const a=Math.abs(fx)+Math.abs(fy)>.01?Math.atan2(fy,fx):Math.atan2(e.y-p.y,e.x-p.x),dx=Math.cos(a),dy=Math.sin(a);
  if(e.kz)return;                                                    // kæmpernes hænder og bryst har deres egne bevægelser
  const v=T.vip[trin]*(e.boss?T.vipBoss:e.T.heavy||e.el?T.vipTung:1)*(o.nob||!egen?.5:1);if(!e.vip||v>=e.vip.l*.8)e.vip={x:dx*v,y:dy*v,l:v};
  if(!o.nob&&egen){holdt=T.hold[trin];e.holdt=G.t+holdt;if(!A&&!C.atk.ranged&&!p.form&&!(p.mv>0))p.holdt=G.t+holdt*.8}
  if(doed){e.slut={trin,a,k,over:-e.hp/e.max,u:!!(A&&A.u),w};if(egen&&trin&&H.cls!=='binder'&&!e.boss){const f=T.flyv.fart[trin];if(!e.kx&&!e.ky){e.kx=dx*5;e.ky=dy*5}e.kx*=f;e.ky*=f}}
  if(!egen&&!doed)return;
  // højst et vist antal nye anslag ad gangen. De store kommer altid med
  if(G.t-slagT>.1||G.t<slagT){slagT=G.t;slagN=0}if(++slagN>(letGfx()?T.pr/2:T.pr)&&trin<2)return;
  const z=e.boss?1.5:e.T.heavy?1.3:.95,s=[.8,1.1,1.5,1.35][trin]*(o.nob?.55:1)*(e.boss||e.T.heavy?1.2:1),g=e.T.gore;
  anslag({k,x:e.x-dx*e.T.r*.4,y:e.y-dy*e.T.r*.4,z,a,s,trin,del:trin===2&&slagL.some(q=>q.trin===2&&q.m-q.l<.09),m:trin>1?.26:.18,c:k==='snit'&&H.cls==='binder'?C.fxc:ARTC[k]});
  if(!o.nob&&trin)stroem(e.x,e.y,z*55,a,k==='pil'?.35:k==='knus'?1.7:.9,[0,4,9,6][trin],k==='is'?['#dff4ff','#7ad0ff']:k==='ild'?['#ffb050','#ff5a20']:g,k==='pil'?7:5);
  SFX.anslag(k,trin);
  if(trin===2&&G.t-kritT>T.serie||G.t<kritT){kritT=G.t;shake=Math.max(shake,7);zk(T.zoom.krit)}else if(trin===1)zk(T.zoom.hug)};

/* ---------- Døden ---------- */
const slayT=slay;slay=function(e){const g=e.gone;slayT(e);if(!g&&e.gone&&e.slut)faldet(e)};
/* Sjælebinderen skal bruge de faldne, og det skal en dødemaner også, så dér bliver de liggende */
const skalLigge=e=>H.cls==='binder'||e.boss||e.kz||e.rival||e.fald||G.foes.some(q=>q.hp>0&&q.T.rolle==='maner'&&dist(q,e)<14);
function faldet(e){const s=e.slut,T=TYNGDE,F=T.flyv,R_=T.spring,ligge=skalLigge(e);
  if(G.t-sprT>R_.pr||G.t<sprT){sprT=G.t;sprN=0}
  const itu=!ligge&&sprN<R_.max&&(s.trin>=2||s.trin&&(s.k==='is'||s.w>=2.6))&&s.over>(e.T.heavy?R_.tung:s.k==='is'||s.u?R_.over*.5:R_.over);
  if(itu){sprN++;return iStykker(e,s)}
  if(s.trin&&!e.T.fly&&!e.boss&&!e.fald&&!e.kz)e.flyv={t:0,h:F.h[s.trin]*(e.T.heavy?.35:1)}}
function iStykker(e,s){const T=TYNGDE,st=typeof ROESTER==='undefined'?'':ROESTER[e.k],is=s.k==='is',tung=e.T.heavy,n=(tung?13:8)*(letGfx()?.6:1)|0,g=e.T.gore;e.sprunget=1;e.dead=99;
  if(st!=='aand'||is)window.GFX&&GFX.stump&&GFX.stump(e.x,e.y,s.a,n,is?['#cfeeff','#8fd0f0']:s.k==='ild'?['#2a211c',g[0]]:g,(tung?1.35:1)*(st==='sten'?1.15:.9),s.u?1.35:1);
  stroem(e.x,e.y,60,s.a,2.6,letGfx()?7:14,is?['#e8f8ff','#7ad0ff']:s.k==='ild'?['#ffcf70','#ff5a20']:g,6,150);
  anslag({k:s.k,brist:1,x:e.x,y:e.y,z:.8,a:s.a,s:tung?2.1:1.5,trin:3,m:.34,c:ARTC[s.k]||ARTC.snit,g:hexC(g[0])});
  SFX.itu(is?'is':st);shake=Math.max(shake,tung?13:9);zk(T.zoom.spraeng);if(G.t-bidT>T.spring.ro||G.t<bidT){bidT=G.t;bite(T.spring.bid)}}
const hexC=h=>{const n=parseInt(h.slice(1),16);return[(n>>16)/255,(n>>8&255)/255,(n&255)/255]};

/* ---------- Den ultimative evne ---------- */
let ultNuT=null,zoomK=0,zoomU=0,moerk=0,glimt=0;
const zk=v=>{if(Math.abs(v)>Math.abs(zoomK))zoomK=v};
const ultimateT=ultimate;ultimate=function(){const p=G.p,u=p&&!p.form&&ultFoel();return u?medArt({k:u.k,u:1},ultimateT):ultimateT()};
kampHook((t,d)=>{
  if(t==='tick'){if(slagL.length){for(const s of slagL)s.l-=d;slagL=slagL.filter(s=>s.l>0)}
    if(G.p&&G.corpses)for(const c of G.corpses)if(c.flyv&&(c.flyv.t+=d)>TYNGDE.flyv.t){if(c.flyv.h>.5&&c.flyv.t-d<=TYNGDE.flyv.t&&slagL.length<TYNGDE.max)anslag({k:'stoev',x:c.x,y:c.y,z:.2,a:0,s:1,trin:0,m:.3,c:[.3,.27,.23]});c.flyv=null}
    const u=ultNuT;if(!u)return;u.t+=d;if(u.F.sidst&&!u.slut&&u.t>=u.F.sidst)ultBrag(G.p,1);if(u.t>u.l&&(!u.F.sen||u.t>12)||!G.p||G.p.dead)ultNuT=null;return}
  if(t==='build'){slagL=[];ultNuT=null;return}
  if(t==='ult'&&G.p){const form=!artNu,F=form?{k:'skygge',l:.7,boelger:0}:ultFoel(),p=G.p;ultNuT={t:0,l:F.l,F,n:0,slut:form};glimt=1;
    anslag({k:F.k,optakt:1,x:p.x,y:p.y,z:.9,a:0,s:1,trin:3,m:.5,c:C.fxc});stroem(p.x,p.y,20,0,6.3,letGfx()?10:22,[C.col,'#ffffff'],3,260);SFX.ultstart(F.k)}});
/* hver bølge er større end den før, og den sidste er braget */
const waveT=wave;wave=function(o,r,m,st,t){const a=st&&st.art||artNu,u=ultNuT;if(a&&a.u&&u&&!u.slut&&u.F.boelger&&!(u.F.sen&&!o.brag)){u.n++;ultBrag(o,u.n>=u.F.boelger,u.n/u.F.boelger,r)}return waveT(o,r,m,st,t)};
function ultBrag(o,sidst,del=1,r=5){const u=ultNuT,F=u.F,T=TYNGDE;if(sidst){u.slut=1;u.l=Math.min(u.l,u.t+.25);if(F.sen)u.l=0,u.t=99}
  anslag({k:F.k,brag:1,x:o.x,y:o.y,z:.6,a:0,s:Math.min(6,r)*(sidst?1.1:.8),trin:3,m:sidst?.75:.45,c:F.k==='lys'?ARTC.lys:C.fxc});stroem(o.x,o.y,30,0,6.3,sidst?26:9,[C.col,'#ffffff','#ffcf8a'],sidst?8:5,220);
  shake=Math.max(shake,sidst?24:12+del*5);SFX.ultbrag(F.k,sidst?1:.55+.25*del);zk(T.zoom.brag*(sidst?1:.4));if(sidst){glimt=Math.max(glimt,.9);stop=Math.max(stop,.07);typeof vib==='function'&&vib([50,30,90])}else glimt=Math.max(glimt,.35)}

/* ---------- Kamera og skærm. ui.js spørger for hvert billede ---------- */
window.slagZoom=dt=>{const ro=roligt(),f=q=>1-Math.exp(-dt*q);zoomK*=1-f(9);zoomU+=((ultNuT&&!ultNuT.slut?TYNGDE.zoom.ult:0)-zoomU)*f(ultNuT?7:4);moerk+=((ultNuT&&!(ultNuT.F.sen&&ultNuT.t>ultNuT.l)?1:0)-moerk)*f(ultNuT?9:3);glimt=Math.max(0,glimt-dt*4.5);return ro?1:1+zoomK+zoomU};
/* mørket i kanten, mens den ultimative evne varer, og et blødt glimt i heltens farve, når den begynder og slutter. Glimtet er væk, når rolig skærm er valgt */
window.slagLag=(X,W,H_,x,y)=>{if(moerk>.02){const v=X.createRadialGradient(x,y,Math.min(W,H_)*.32,x,y,Math.max(W,H_)*.66);v.addColorStop(0,'rgba(6,3,14,0)');v.addColorStop(1,`rgba(6,3,14,${(.8*moerk).toFixed(3)})`);X.fillStyle=v;X.fillRect(0,0,W,H_)}
  if(glimt>.02&&!roligt()){const c=C.fxc.map(q=>Math.round(120+Math.min(1,q)*135)).join(),v=X.createRadialGradient(x,y,0,x,y,Math.max(W,H_)*.55),q=glimt*glimt;v.addColorStop(0,`rgba(${c},${(.2*q).toFixed(3)})`);v.addColorStop(1,`rgba(${c},0)`);X.fillStyle=v;X.fillRect(0,0,W,H_)}};

/* ---------- Tegningen. Kortene bb står op, dd ligger på jorden ---------- */
const skraa=a=>Math.atan2(-(Math.cos(a)+Math.sin(a))*.7071*.73,(Math.cos(a)-Math.sin(a))*.7071),HVID=[1,.96,.88],KRITC=[1,.76,.32];
const livTegnT=window.livTegn;window.livTegn=(X,t)=>{if(livTegnT)livTegnT(X,t);const{bb,dd,light}=X;
  for(const s of slagL){const q=s.l/s.m,p=1-q,c=s.c,S_=s.s,x=s.x,y=s.y,z=s.z,r=skraa(s.a),ud=1-q*q,sd=s.sd;
    const straal=(n,l,b,f,al,fra=.25)=>{for(let i=0;i<n;i++){const v=sd+i*TAU/n+Math.sin(sd*7+i*5)*.35,L=l*(.7+.3*Math.sin(sd*3+i*7)),d=(fra+ud*.9)*L;bb.add(x+Math.cos(v)*d*.7071,z+Math.sin(v)*d,y-Math.cos(v)*d*.7071,L*.55*q+.05,b*q+.012,f,4,al*q,0,0,v)}};
    if(s.k==='stoev'){for(let i=0;i<3;i++)bb.add(x+Math.cos(sd+i*2.1)*p*.6,.18+p*.15,y+Math.sin(sd+i*2.1)*p*.6,.35+p*.5,.25+p*.25,c,3,.5*q,sd+i);continue}
    if(s.optakt){const w=1-p;dd.add(x,.06,y,.6+w*2.6,0,c,4,.8*Math.min(1,p*4)*q,sd);bb.add(x,1,y,1+p,1+p,c,1,.45*q);bb.add(x,2.6,y,.5*q+.1,3.4,c,2,.9*q,sd);for(let i=0;i<8;i++){const v=i*.785+sd,d=2.5*w;bb.add(x+Math.cos(v)*d,.3+p*1.1,y+Math.sin(v)*d,.55,.05,HVID,4,1.2*p*q*3,0,0,skraa(v+Math.PI))}light(x,1.4,y,C.lc,8*q);continue}
    if(s.brag){dd.add(x,.07,y,S_*1.15,0,c,1,.8,sd,Math.min(1,p*1.25));bb.add(x,.9,y,S_*(.25+p*.2),S_*(.25+p*.2),c,1,.55*q*q);if(s.m>.6)bb.add(x,.5+S_*.2,y,S_*.45,S_*.45,c,6,.4,sd,p);straal(s.m>.6?14:6,S_*.55,.04,c,1.3,.7);
      if(s.k==='lys'||s.k==='ben')bb.add(x,3.2,y,.9*q+.2,3.6,c,2,1.1*q,sd);if(s.k==='skygge')for(let i=0;i<4;i++)bb.add(x,1,y,S_*.7*(.4+ud),.06*q+.015,HVID,4,1.2*q,0,0,sd+i*.79);if(s.k==='pil')straal(8,S_*.5,.04,HVID,1.1,.5);
      if(s.m>.6)for(let i=0;i<6;i++){const v=sd+i*1.047,d=S_*.75*ud;bb.add(x+Math.cos(v)*d,.35+p*.3,y+Math.sin(v)*d,.8+p,.5+p*.6,[.3,.26,.24],3,.55*q,sd+i)}light(x,1.6,y,C.lc,9*q);continue}
    if(s.brist){bb.add(x,z,y,S_*(.3+p*.45),S_*(.3+p*.45),s.g.map(v=>v*.6),3,.5*q*Math.min(1,p*5),sd);bb.add(x,z,y,S_*.4,S_*.4,c,1,.4*q*q);straal(6,S_*.7,.035,s.g,1.3,.5);dd.add(x,.06,y,S_*.9,0,c,1,.5,sd,p)}
    // hver slags sit eget anslag
    const al=[.6,.85,1.05,.8][s.trin];
    if(s.k==='snit'){const v=r+1.2+Math.sin(sd*5)*.6;bb.add(x,z,y,S_*(.55+ud*.35),.075*S_*q+.01,HVID,4,al*1.5*q,0,0,v);bb.add(x,z,y,S_*(.5+ud*.3),.2*S_*q,c,4,al*.7*q,0,0,v+Math.PI);if(s.trin>1)bb.add(x,z,y,S_*(.6+ud*.3),.07*S_*q+.01,HVID,4,al*1.4*q,0,0,v+1.35)}
    else if(s.k==='knus'){dd.add(x,.06,y,.75*S_,0,c,1,al,sd,p);bb.add(x,z*.8,y,.55*S_*(1+p),.45*S_*(1+p),[.34,.29,.24],3,.75*q,sd);straal(s.trin>1?7:4,S_*.55,.05,c,al*1.1)}
    else if(s.k==='ild'){bb.add(x,z+.1,y,.72*S_,.72*S_,c,6,al*.8,sd,p,sd);if(s.trin)bb.add(x+Math.cos(s.a)*p*.5,z+.2,y+Math.sin(s.a)*p*.5,.5*S_,.5*S_,[1,.6,.2],6,al*.6,sd+4,p,sd+2)}
    else if(s.k==='is'){straal(s.trin>1?8:5,S_*.6,.075,[.85,.96,1],al*1.3,.1);bb.add(x,z,y,.5*S_,.5*S_,c,5,al*.8*q,0,0,sd);dd.add(x,.06,y,.6*S_,0,c,1,al*.7,sd,p)}
    else if(s.k==='lyn'){for(let i=0;i<(s.trin>1?3:2);i++)bb.add(x,z,y,.55*S_,.3,c,7,al*q,sd+i,1.2,sd+i*1.2);bb.add(x,z,y,.6*S_,.6*S_,[.7,.85,1],1,al*.7*q)}
    else if(s.k==='skygge'){bb.add(x,z,y,S_*(.4+p*.45),S_*(.4+p*.45),c,3,al*.9*q,sd);bb.add(x,z,y,S_*(.75-p*.4),.05,HVID,4,al*1.3*q,0,0,r+1.57+sd)}
    else if(s.k==='ben'){straal(s.trin>1?7:4,S_*.5,.06,[1,.96,.82],al*1.2,.15);bb.add(x,z,y,.45*S_,.45*S_,[.3,1,.55],1,al*.6*q)}
    else if(s.k==='pil'){const d=ud*.7;bb.add(x+Math.cos(s.a)*d,z,y+Math.sin(s.a)*d,S_*.75,.05*S_*q+.012,HVID,4,al*1.5*q,0,0,r);bb.add(x,z,y,S_*.35,S_*.35,c,5,al*q,0,0,sd)}
    else if(s.k==='lys'){bb.add(x,1.3,y,.3*S_*q+.05,1.5*S_,c,2,al*1.2*q,sd);bb.add(x,z,y,.5*S_,.5*S_,c,5,al*.8*q,0,0,sd)}
    else if(s.k==='gift')for(let i=0;i<3;i++)bb.add(x+Math.cos(sd+i*2.1)*p*.5,z+p*.4,y+Math.sin(sd+i*2.1)*p*.5,.4*S_,.4*S_,c,3,al*.6*q,sd+i);
    // et kritisk slag har altid guld i sig: en stjerne, stråler og en ring på jorden
    if(s.trin===2){const u=Math.min(1,q*1.5);straal(s.del?3:6,S_*.75,.03,KRITC,1.5,.6);if(!s.del){bb.add(x,z,y,.85*S_*(1.1-q*.35),.85*S_*(1.1-q*.35),KRITC,5,.6*u,0,0,sd);dd.add(x,.07,y,.8*S_,0,KRITC,1,.6,sd,p);light(x,1.2,y,0xffc060,6*q)}}}};
