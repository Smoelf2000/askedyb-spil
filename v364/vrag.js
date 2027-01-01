/* DREADKNELL del 2, akt 4: Vragkysten. Havet er gået, og skibene er blevet. Her er landet, tidevandet, fjenderne, Hvalens bug og Flåden. Skibene er tegnet i vrag_ting.js, Lodsen og Skibsormen står i vrag_lods.js, og historien står i vrag_kap.js.
   Landet er et anker, der ligger på siden: ringen med indgangen mod venstre, stokken på tværs, skaftet hen til Flåden og to arme, der krummer tilbage.
   TIDEVANDET (VKT): hvert minut og et kvarter slår klokken derude tre slag, holder en pause og slår ét til. Så er der røde felter i tre sekunder, og havet vælter ind i fire render. Ingen kan gå gennem dem, så længe vandet er der.
   Til gengæld løftes de to skibe, der ligger på tværs af genvejene mellem armene og skaftet, og så kan man gå under dem. Alt lægger sig igen efter VKT.oppe sekunder. Tidevandet hviler, mens man er i lejren, taler, er død eller har en kæmpe af en kamp i gang.
   Alt står i lister, der kun er fyldt for en testhelt (del2Med i del2.js). */
const VKT={hver:75,foerst:40,slag:4.6,varsel:3,oppe:9,skade:.12,b:2.6,
  // renderne og genvejene i tegningens mål (FORMT)
  render:[[[336,146],[336,256]],[[458,100],[458,30]],[[458,316],[458,392]],[[160,292],[256,292]]],
  genveje:[[[352,128],[352,152]],[[352,294],[352,250]]]};
const VKF={skal:.5,skalTab:.5,fart:1.85,lys:3.4,fast:.45};   // vragmandens skal: så meget skade går igennem, og ved hvor lidt liv den falder af. lys: så tæt på er man, før lanternefisken viser sig. fast: skaden på en ankerkravler, der har bidt sig fast

del2Med(()=>{
  /* ---------- Fjender ---------- */
  nySlags('vk_mand','druknet',{fig:'barktrold',n:'Vragmand',farve:[.62,.56,.46,.75],sc:.8,vk:'skal',gore:['#5a4636','#8fb0a8'],hp:62,dmg:13,ro:6,xp:30});
  nySlags('vk_lygte','sirene',{fig:'lygtemand',n:'Lanternefisk',farve:[.35,.8,.9,.8],vk:'lygte',gore:['#ffd890','#2a5a66'],hp:36,dmg:12,xp:32,rolle:'svind',reach:1.3,range:0,keep:0,spd:2.9});
  nySlags('vk_krav','krabbe',{fig:'mosekrabbe',n:'Ankerkravler',farve:[.5,.42,.36,.8],sc:1.3,vk:'anker',gore:['#6a4030','#7fd0c8'],hp:92,dmg:18,ro:8,heavy:1,spd:1.7,xp:48});

  /* ---------- Landet ---------- */
  FORMT.vragkyst={start:'kyst',n:204,midt:[350,208],maal:.277,luft:37,fyld:1.5,udg:1,sand:1,kam:{m:['sten2','sten','sten2','Q_spant'],s:[2.6,4.3],hver:3.8},
    land:[[[44,190],[52,150],[90,134],[130,150],[168,158],[166,110],[172,66],[206,50],[240,66],[248,110],[250,150],[330,152],[420,150],[500,146],[536,128],[520,108],[470,104],[410,110],[360,128],[322,118],[318,84],[360,54],[430,38],[510,38],[580,60],[630,100],[656,160],[660,210],[650,270],[622,320],[570,360],[500,380],[430,380],[360,364],[320,334],[324,300],[362,292],[410,308],[470,314],[520,306],[536,286],[500,262],[420,252],[330,250],[250,252],[248,300],[240,344],[206,362],[172,344],[166,300],[168,248],[130,250],[90,262],[52,240]]],
    bro:[[7,[[352,118],[352,160]]],[7,[[352,302],[352,244]]]],
    soer:[[92,200,6],[384,230,4],[560,108,4.5],[540,338,4.5]],
    sten:[206,200],
    pletter:[[130,200,11,.5],[206,96,11,.6],[206,310,11,.6],[300,200,12,.6],[420,200,13,.7],[510,204,12,.7],[600,140,12,.7],[600,275,12,.7],[480,70,11,.7],[480,348,11,.7],[366,86,10,.6],[366,330,10,.6]],
    hoved:[[[90,150],[128,172],[150,202],[206,204],[300,200],[420,200],[530,204],[612,204]]],
    veje:[[[206,204],[206,150],[206,92]],[[206,204],[206,256],[206,318]],[[530,204],[596,150],[572,92],[480,70],[368,86]],[[530,204],[598,262],[566,322],[480,346],[368,328]]],
    ud:[{til:'kyst',x:90,y:146,ind:[.7,.7]}],
    porte:[{a:'flaaden',x:622,y:200},{a:'hval',x:352,y:332}],
    plads:[[206,92],[420,180],[470,72],[560,226],[470,344]],doed:[640,140],
    steder:[[206,330],[290,226],[506,58],[636,166],[424,360],[404,70],[226,72]],
    klip:[8,2.2,4]};
  nytLand('vragkyst',{n:'Vragkysten',akt:4,fra:'kyst',vej:[fp('kyst',486,328),fp('kyst',540,352),fp('kyst',566,368)],lv:[30,32],d:'Havet er gået. Skibene er blevet.',mix:['vk_mand','vk_mand','druknet','vk_krav','vk_mand','vk_lygte','archer'],
    tema:{sand:1,nowater:1,sprk:[.1,.8,.65],fog:[.055,.105,.11],warm:[.36,.25,.15],amb:[.115,.15,.165],floor:[.27,.37,.41],wall:[.62,.76,.78],fall:[.25,.8,.78],mote:[[.4,.9,.85],[.9,.8,.5]],taage:.55,vaad:.5,bund:{k:'hav',y:-.12,strand:1}},
    flader:{g:'sand',j:'sand',m:'mur',mos:.45,mosC:[.05,.12,.08]},
    land:{fro:9203,start:'kyst',sten:[0,0],pletter:[],veje:[],ud:[{til:'kyst',x:0,y:0}],porte:[{a:'flaaden',x:0,y:0,c:[.2,.85,.7],stor:1},{a:'hval',x:0,y:0,c:[.45,.75,.8]}],plads:[],aaben:{r:8,sti:.9,flok:4,kister:3},bakke:{h:1.1,l:26}},
    pynt({Z,put,jars,P}){for(const z of Z){put(z,'Q_busk',6,{s:[.8,1.5]});put(z,'Q_vifte',4,{s:[.9,1.5],lamp:{cold:1,skjult:1,lr:3.6,li:.9}});put(z,'bones',2,{soft:1});put(z,'sten',2)}
      for(const i of[2,4,6,9])put(Z[i],'Q_spant',2,{gap:2,s:[1.1,1.6]});for(const i of[1,3,5,8])put(Z[i],'vk_anker',1,{gap:2,s:[.9,1.3]});for(const i of[3,7,10])jars(Z[i],2,[3,5])},
    junk:['kasse','toende','kasse','saek'],huler:['Under kølen','Kaptajnens sidste kahyt','Den tørre lomme'],faelder:['gift','lyn','krudt'],vejr:['taage','regn','torden','taage'],musik:'kyst',
    klang:{r:.4,l:{vind:.8},e:[['maage',11,'dag'],['knirk',7],['klokke',60]]}});
  VIDT.vragkyst={hoved:[],tael:1.6,klip:[8,2.2,4],ild:'Q_vifte',kold:1,
    steder:[{k:'lejr',n:'Vragrøvernes lejr',ord:'De venter på det næste skib. Det gør de aldrig længe',byg:byg_(({til,baal,bunke})=>{til('telt',-3,-2,1.2,0,.8);til('telt',2,-3,1.2,0,2.4);baal();til('baad',-3,3,.9,0,.9);til('fane',3,2,1.2);bunke(3.4,-.6,6,['toende','kasse','saek'])})},
      {k:'navn',n:'Galionshaven',ord:'De blev savet af og stillet op. De ser stadig samme vej',byg:byg_(({til,kreds,lys})=>{kreds('vk_galion',7,4,1.15);til('vk_anker',0,-1,1.2,1);lys(1.8,1.2,{cold:1});lys(-1.6,1.4)})},
      {k:'taarn',n:'Det tørre fyr',ord:'Det lyser over et hav, der ikke er der',byg:byg_(({taarn,til})=>{taarn(2,6.4);til('baad',4,4,.9,0,.5)})},
      {k:'fange',n:'Ankerkæden',ord:'Bundet på bunden. Vandet kommer igen',byg:byg_(({kreds,til,lys})=>{kreds('post',6,4,1.5);til('vk_anker',-3,-3,1.1);lys(2,-1,{cold:1});lys(-1.6,-1,{cold:1})})},
      {k:'hul',n:'Den åbne lastluge',ord:'Skibet er væk. Lugen er her endnu',byg:byg_(({til})=>{til('Q_spant',-3,-3,1.8);til('sten2',3,-3,2.4);til('kasse',4,0,1.2);til('toende',-3,2,1.1)})},
      {k:'last',n:'Fiskerens kutter',ord:'Nettet er fuldt. Af sand',byg:byg_(({til,lys,bunke})=>{til('baad',-1,-1,1.35,1,.5);til('post',3,-1,1.3);lys(1.7,.6);bunke(2.4,2.4,6,['toende','kasse','saek'])})},
      {k:'ro',n:'Den sidste pyt',ord:'Her samler havet sig, når det er træt',byg:byg_(({kreds,lys})=>{kreds(['Q_vifte','Q_busk'],9,4,1.5);lys(-1.2,-.6,{cold:1,lr:6});lys(2.2,-.6,{cold:1,lr:6})})}],
    sidst(o){vkSkibe(o);spredt(o,'Q_busk',22,{s:[.8,1.4]});spredt(o,'Q_vifte',14,{s:[.9,1.5],lamp:{cold:1,skjult:1,lr:3.2,li:.8}});spredt(o,['sten','sten2'],20,{s:[.9,1.7]});spredt(o,'bones',22,{soft:1,s:[.9,1.4]});spredt(o,'vk_anker',7,{gap:2,s:[.8,1.3]});spredt(o,'Q_spant',6,{gap:2,s:[1,1.5]});spredt(o,'post',8);spredt(o,'rubble',16,{soft:1})}};
  vidLand('vragkyst');
  {const u=LAND.kyst.ud[LAND.kyst.ud.length-1];u.ind=[-.7,-.7]}

  /* ---------- Hvalens bug og Flåden ---------- */
  nytSted('hval',{n:'Hvalens bug',hjem:'vragkyst',boss:'vk_orm',akt:4,d:'Den strandede ikke. Den tørstede.',
    tema:{sprk:[.8,.25,.2],fog:[.075,.025,.028],warm:[1,.52,.3],amb:[.1,.06,.06],floor:[1.1,.72,.66],wall:[1.05,.7,.64],fall:[.7,.3,.28],mote:[[1,.6,.45],[.6,.9,.85]],vaad:.8},flader:{g:'jord',j:'jord',m:'mur',mos:0,mosC:[0,0,0]},
    etager:[{n:'Mellem ribbenene',lv:32,rooms:4,form:'ring',mix:['vk_krav','druknet','druknet','vk_lygte']},{n:'Skibet i maven',lv:32,rooms:3,mix:['druknet','vk_mand'],boss:1}],
    junk:['kasse','toende','krukke'],faelder:['gift'],musik:'dyb',klang:{r:.7,l:{vind:.2},e:[['knirk',8],['sten',14]]},drys:[['Q_spant',9],['bones',10],['Q_vifte',4,'cold']]});
  THEMES.flaaden={sprk:[.06,.75,.55],fog:[.012,.05,.06],warm:[1,.6,.26],amb:[.062,.074,.08],floor:[1.02,.96,.86],wall:[.9,.84,.76],fall:[.25,.8,.9],mote:[[1,.65,.3],[.25,.8,.75]],vaad:.6};
  AREAS.flaaden={n:'Flåden',theme:'flaaden',hidden:1,hjem:'vragkyst',boss:'lods',akt:4,d:'Ni skibe, der er kædet sammen til ét.',floors:[
    {n:'Kølgangen',lv:32,rooms:6,form:'skib',mix:['vk_mand','druknet','druknet','vk_krav']},{n:'Kahytterne',lv:33,rooms:7,form:'labyrint',mix:['vk_mand','vk_lygte','druknet','sirene','vk_krav']},
    {n:'Det nederste dæk',lv:34,rooms:6,form:'skib',mix:['vk_mand','vk_mand','anker','vk_krav','sirene']},{n:'Klokkens ror',lv:35,rooms:5,mix:['vk_mand','vk_lygte','anker'],boss:1}]};
  JUNK.flaaden=['kasse','toende','saek'];OMGIV.tema.flaaden=['krudt','gift','lyn'];STYKKER.flaaden='kyst';KLANG.flaaden=KLANG.vrag;LYDTEMA.flaaden='vrag';DRYS.flaaden=[['Q_busk',5],['Q_vifte',5,'cold'],['Q_spant',4],['vk_galion',3]];
  if(window.VERDEN3D)VERDEN3D.SAET.flaaden=VERDEN3D.SAET.skib;
  Object.assign(STEDKORT,{vragkyst:'Man går på havets bund. Alle skibene vender samme vej.',flaaden:'Ni skibe, der er kædet sammen til ét. Kæden går ned.',hval:'Den kom op for at trække vejret, og så var der ikke mere hav.'});
  AKTKORT[4]=['Den lange ebbe','Der kom tre slag ude fra havet i nat. Og så ét.'];

  /* ---------- De små lister, et land skal stå i ---------- */
  Object.assign(OMRIDS,{vk_skrog:[.45,3.1,1.05],vk_brig:[.5,3.3,1.1],vk_halv:[.4,1.5,1.05],vk_anker:[.5,0,.3],vk_galion:[0,0,.3]});
  NEDFORM.vragkyst={flaaden:'ned_vrag',hval:'ned_vand',hule:'ned_vand'};
  STREJF.land.vragkyst={gaar:['vk_mand','druknet'],par:['vk_mand','druknet'],ved:/^(vk_|Q_spant)/,rejs:1};
  GAVELYS.vragkyst={hpp:3};
  if(typeof AFTRYK!=='undefined')AFTRYK.land.vragkyst='sand';if(typeof SLIDR!=='undefined')SLIDR.farve.vragkyst=[.3,.28,.22];   // skærmens filer er ikke med i prøverne
  if(typeof LKFARVE!=='undefined')Object.assign(LKFARVE,{vragkyst:[[146,142,112],[118,120,98],[186,174,138],[104,96,80],[66,104,86]],hval:[[112,66,60],[134,82,72],[168,130,116],[86,44,42],[70,86,84]],flaaden:[[98,80,60],[120,98,72],[150,132,108],[70,58,46],[58,96,90]]});
  if(typeof KORTV!=='undefined'){KORTV.sted.vragkyst=[1740,770];KORTV.klar.vragkyst=190}
});

/* ---------- Skibene ----------
   De ligger, hvor de standsede, og hver stævn peger på klokken. Aldrig på en vej, og altid med luft imellem */
function vkSkibe(o){const{g,P,take}=o,[bx,by]=fp('vragkyst',640,202),L=[],V=G.vejAf,n=26,fri=(x,y,r,l,b)=>{const s=Math.sin(r),c=Math.cos(r);for(let v=-l;v<=l;v+=.8)for(let u=-b;u<=b;u+=.8){const X=x+u*c+v*s,Y=y-u*s+v*c,k=(Y|0)*N+(X|0);if(g[k]!==1||!o.clear(X|0,Y|0,0)||V&&V[k]<3.2)return false}return true};
  for(let i=0,t=0;i<n&&t<5000;t++){const x=ri(8,N-9)+.5,y=ri(8,N-9)+.5;if(L.some(q=>Math.hypot(q[0]-x,q[1]-y)<13)||vkBaand(x,y)<6)continue;const m=['vk_skrog','vk_brig','vk_skrog','vk_halv'][i%4],s=rnd(1.05,1.5),r=Math.atan2(bx-x,by-y)+rnd(-.07,.07),l=(m==='vk_halv'?2.7:4.6)*s;if(!fri(x,y,r,l+1.4,2.6*s))continue;
    i++;L.push([x,y]);P(m,x,y,{r,s,h:-.12});vkSpaer(g,x,y,r,l-.35*s,1.25*s);take(x|0,y|0,4);
    if(i%3===0){const q=[x+Math.cos(r)*2.5*s,y-Math.sin(r)*2.5*s];G.lights.push({x:q[0],y:q[1],r:5,i:1,c:i%2?'warm':'cold'})}}}
function vkSpaer(g,x,y,r,l,b){const s=Math.sin(r),c=Math.cos(r);for(let v=-l;v<=l;v+=.5)for(let u=-b;u<=b;u+=.5){const k=((y-u*s+v*c)|0)*N+((x+u*c+v*s)|0);if(g[k]===1)g[k]=2}}
/* afstanden i felter til den nærmeste rende eller genvej */
let vkBG=null;const vkBaandL=()=>vkBG||(vkBG=[...VKT.render,...VKT.genveje].map(L=>L.map(p=>fp('vragkyst',...p))));
const vkTil=([[ax,ay],[bx,by]],x,y)=>{const d=(bx-ax)**2+(by-ay)**2,t=clamp(((x-ax)*(bx-ax)+(y-ay)*(by-ay))/(d||1),0,1);return Math.hypot(ax+(bx-ax)*t-x,ay+(by-ay)*t-y)};
const vkBaand=(x,y)=>Math.min(...vkBaandL().map(L=>vkTil(L,x,y)));

/* ---------- Tidevandet ---------- */
const vkHer=()=>G.area==='vragkyst'&&!!G.vkT;
/* renderne og genvejene bliver til felter, når landet er bygget. En rende er et bånd på tværs, og en genvej er spærret af et skib, der ligger på langs af den */
function vkByg(){vkBG=null;const B=vkBaandL(),T=G.vkT={t:VKT.foerst,fase:'',k:0,R:[],S:[]};B.slice(0,VKT.render.length).forEach(L=>{const C=[];for(let y=2;y<N-2;y++)for(let x=2;x<N-2;x++)if(vkTil(L,x+.5,y+.5)<VKT.b&&G.g[y*N+x])C.push(y*N+x);T.R.push({L,C,g:null})});
  B.slice(VKT.render.length).forEach(([a,b])=>{const m={x:(a[0]+b[0])/2,y:(a[1]+b[1])/2},r=Math.atan2(b[0]-a[0],b[1]-a[1])+Math.PI/2,C=[];for(let y=m.y-9|0;y<m.y+9;y++)for(let x=m.x-9|0;x<m.x+9;x++){const u=(x+.5-m.x)*Math.sin(r)+(y+.5-m.y)*Math.cos(r),v=(x+.5-m.x)*Math.cos(r)-(y+.5-m.y)*Math.sin(r);if(Math.abs(u)<7&&Math.abs(v)<1.7&&G.g[y*N+x]){C.push(y*N+x)}}
    const naer=q=>Math.hypot(q.x-m.x,q.y-m.y)<6.2;G.props=G.props.filter(q=>!naer(q));G.foes=G.foes.filter(q=>!naer(q));G.pots=(G.pots||[]).filter(q=>!naer(q));G.chests=G.chests.filter(q=>!naer(q));for(let y=m.y-6|0;y<=m.y+6;y++)for(let x=m.x-6|0;x<=m.x+6;x++)if(G.g[y*N+x]===2)G.g[y*N+x]=1;for(const k of C)G.g[k]=2;T.S.push({...m,r,C,a:Math.atan2(b[1]-a[1],b[0]-a[0]),h:0})});
  // en revne, kisten, der flytter sig, og dem, man møder på vejen, lander et tilfældigt sted. Ligger de i en rende eller under et skib, flytter de hen på det nærmeste tørre sted
  const vaad=new Set([...T.R,...T.S].flatMap(r=>r.C));for(const o of[...G.gates.filter(o=>o.til==='revne'),...G.chests.filter(c=>c.drille),...G.npcs])if(vaad.has((o.y|0)*N+(o.x|0))){let ny=null;for(let r=1;r<16&&!ny;r+=.5)for(let i=0;i<20&&!ny;i++){const x=o.x+Math.cos(i/20*TAU)*r,y=o.y+Math.sin(i/20*TAU)*r;if(at(x,y)===1&&frit(x,y)&&[[0,0],[1,0],[-1,0],[0,1],[0,-1]].every(([i,j])=>!vaad.has((y+j|0)*N+(x+i|0))))ny={x,y}}if(ny)Object.assign(o,ny)}rundC=null}
/* den, der står i vejen, bliver skubbet hen til den nærmeste bred */
function vkUd(o,L,b){const[[ax,ay],[bx,by]]=L,l=Math.hypot(bx-ax,by-ay)||1,nx=-(by-ay)/l,ny=(bx-ax)/l,s=((o.x-ax)*nx+(o.y-ay)*ny)<0?-1:1;for(const v of[s,-s])for(let d=0;d<b*2+5;d+=.35){const x=o.x+nx*v*d,y=o.y+ny*v*d;if(frit(x,y)){o.x=x;o.y=y;return}}}
function vkFlod(){const T=G.vkT;T.fase='oppe';T.t=VKT.oppe;SFX.boom();shake=Math.max(shake,9);if(SFX.plask)SFX.plask();
  for(const R_ of T.R){const i=new Set(R_.C),inde=o=>i.has((o.y|0)*N+(o.x|0));R_.g=R_.C.map(k=>G.g[k]);for(const k of R_.C)G.g[k]=2;const p=G.p;if(inde(p)&&!p.dead){vkUd(p,R_.L,VKT.b);G.kilde={n:'Tidevandet'};hurt(S.hp*VKT.skade,null,'gulv');vand(p.x,p.y)}
    for(const e of G.foes)if(e.hp>0&&inde(e)&&e.T.vk!=='anker'){vkUd(e,R_.L,VKT.b);e.stun=Math.max(e.stun||0,.8)}}
  for(const s of T.S)for(const k of s.C)G.g[k]=1;rundC=null}
function vkEbbe(){const T=G.vkT;for(const R_ of T.R)if(R_.g){R_.C.forEach((k,i)=>G.g[k]=R_.g[i]);R_.g=null}
  for(const s of T.S){const i=new Set(s.C);for(const k of s.C)G.g[k]=2;for(const o of[G.p,...G.foes])if(i.has((o.y|0)*N+(o.x|0))){const c=Math.cos(s.a),n=Math.sin(s.a),w=((o.x-s.x)*c+(o.y-s.y)*n)<0?-1:1;for(const v of[w,-w]){let ok=0;for(let d=0;d<6;d+=.3){const x=o.x+c*v*d,y=o.y+n*v*d;if(frit(x,y)){o.x=x;o.y=y;ok=1;break}}if(ok)break}}}
  T.fase='';T.t=VKT.hver;rundC=null}
HOOK.push((t,d)=>{if(!H||!G)return;
  if(t==='build'){G.vkT=null;if(G.area==='vragkyst'&&FORMT.vragkyst&&G.gates)vkByg();return}
  if(t==='hit'||t!=='tick')return;
  if(vkHer()&&G.mode==='play'){const T=G.vkT,p=G.p,mal=T.fase==='oppe'?1:0;T.k+=(mal-T.k)*Math.min(1,d*(mal?5:1.6));for(const s of T.S)s.h+=((T.fase==='oppe'?1:0)-s.h)*Math.min(1,d*3);
    if(!(T.fase===''&&(p.dead||G.hold||G.boss&&G.boss.awake)))T.t-=d;
    if(T.fase===''&&T.t<=0){T.fase='slag';T.t=VKT.slag;T.n=0}
    // tre slag langt ude, en pause og så ét. Med det sidste kommer de røde felter
    if(T.fase==='slag'){if(T.n<3&&VKT.slag-T.t>=T.n*1.3){T.n++;if(SFX.midnat)SFX.midnat()}if(T.t<=0){if(SFX.midnat)SFX.midnat();T.fase='varsel';T.t=VKT.varsel;if(!T.sagt){T.sagt=1;toast('Vandet kommer','Hold dig væk fra de røde render. Skibene løfter sig, mens det er her','#8fe6e0',5)}}}
    else if(T.fase==='varsel'&&T.t<=0)vkFlod();else if(T.fase==='oppe'){if(every('vkBrus',.12))for(const R_ of T.R){const[[ax,ay],[bx,by]]=R_.L,u=R();const x=ax+(bx-ax)*u,y=ay+(by-ay)*u;if(Math.hypot(x-p.x,y-p.y)<15)vand(x+rnd(-2,2),y+rnd(-2,2))}if(T.t<=0)vkEbbe()}}
  for(const e of G.foes){const k=e.T.vk;if(!k||e.hp<=0)continue;
    if(k==='anker')e.vkFast=vkHer()&&G.vkT.fase!==''||!vkHer()&&e.wind>0;
    else if(k==='lygte'&&!e.vkVist){if(e.vkSkjul===undefined){e.vkSkjul=G.area!=='kaempe'&&!e.el&&!e.hjaelp&&!(e.born>0);if(!e.vkSkjul){e.vkVist=1;continue}}
      if(dist(e,G.p)<VKF.lys||e.hurt>0)vkVis(e);else{e.usyn=1;e.awake=false;e.wind=0}}}});
/* lanternefisken viser sig, når man kommer tæt på eller rammer den. Det, der er usynligt, tager ellers ingen skade (fjender.js), og så kunne man skyde på den i det uendelige */
function vkVis(e){e.vkVist=1;e.usyn=0;e.awake=true;e.stun=.35;SFX.roar&&SFX.roar();burst(e,14,['#ffd890','#ffffff'],3,30);ring(e.x,e.y,1.6,[1,.8,.4],0xffc060,6,.4)}
/* skallen på vragmanden og ankerkravleren, der sidder fast */
const hitFoeVk=hitFoe;hitFoe=function(e,mul,fx=0,fy=0,o={}){const k=e.T&&e.T.vk;if(!k)return hitFoeVk(e,mul,fx,fy,o);
  if(k==='lygte'&&e.vkSkjul&&!e.vkVist&&e.hp>0)vkVis(e);
  if(k==='anker'&&e.vkFast){if(!(e.vkS>G.t)){e.vkS=G.t+1.4;say(e,'Sidder fast','#bfe6ff',17,2.2)}const kx=e.kx,ky=e.ky,h=hitFoeVk(e,mul*VKF.fast,0,0,o);e.kx=kx;e.ky=ky;return h}
  if(k==='skal'&&!e.vkBar){const h=hitFoeVk(e,mul*VKF.skal,fx*.4,fy*.4,o);if(e.hp>0&&e.hp<e.max*VKF.skalTab){e.vkBar=1;e.spd*=VKF.fart;e.sc=(e.sc||1)*.86;e.stun=Math.max(e.stun||0,.5);SFX.crack();burst(e,20,['#6a4a30','#3a2a1c','#a08060'],4,20);say(e,'Skallen er af!','#ffd75e',20,2.6)}return h}
  return hitFoeVk(e,mul,fx,fy,o)};
