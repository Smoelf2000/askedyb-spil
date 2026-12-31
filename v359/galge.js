/* DREADKNELL del 2, akt 5: Galgebakken. En bakke i lav tåge ved siden af De sorte marker, med galger, bure, grave og ravne.
   Filen er alene om landet, så det let kan flyttes til sin egen akt: ret akt i AREAS, fra i LAND (start) og GLVEJ, og stedet på kortet.
   Det, landet handler om, er at se, hvad der venter i tågen (tallene står i GLX):
     RAVNENE sidder, hvor nogen ligger under jorden. De letter, når helten nærmer sig, og først lidt efter rejser de døde sig. Går man udenom, sker der ingenting.
     FYRFADENE: ét ved hvert af de syv steder. Et tændt fyrfad driver tågen væk, og de døde i nærheden kommer op med det samme og er svimle. De bliver ved med at brænde (H.glI). Er alle syv tændt, letter tågen over hele bakken.
     BURENE hænger i galgerne og kan åbnes. Der er noget at finde i dem, eller nogen, eller nogen, der var det engang.
   I tågen ser fjenderne kortere. Under bakken ligger Bødlens kælder med Den sidste bøddel.
   Jorden er nummer 3 i GULVEGEN (del2_natur.js har 1 og 2). Lyngen står i G.korn ligesom kornet på markerne. Figurerne er lånt, ravnene og tingene er lavet i koden. Prøves i tools/t-galge.js. */
const GLX={ravn:{flokke:6,n:[4,7],let_:8,op:3.3,skjul:13,doede:3,stun:1.6,l:7},fyr:{r:13,naer:1.7},bur:{n:9,fund:.5,doed:.28},taage:{syn:.72},lyng:{n:1500,vej:2.6,ting:1.3}};
const glHer=()=>typeof G!=='undefined'&&!!G&&!!G.p&&G.area==='galge',glTaendt=i=>!!((H.glI||0)>>i&1),glAlle=()=>glHer()&&!!G.gl&&G.gl.I.length>0&&G.gl.I.every(q=>glTaendt(q.i));

/* ---------- Jorden: lyng, bar jord og vandpytter, og den lave tåge over det hele ----------
   uEgR er de fire nærmeste tændte fyrfade [x, y, hvor langt, styrke], og uEgK er 1, når de alle brænder */
if(window.GULVEGEN){GULVEGEN.farve=GULVEGEN.farve.replace(/\}$/,`
      else{vec3 gs=texture2D(map,vMapUv).rgb*diffuse,js=jc*diffuse*(.7+.7*a.b);float n1=eg_n(vWP.xz*.05)*.6+eg_n(vWP.xz*.17+.3)*.4,n2=eg_n(vWP.xz*.5+.1);
        vec3 he=js*vec3(.72,.68,.66);he=mix(he,vec3(.15,.105,.085)*(.45+l*1.4),smoothstep(.38,.56,n1));he=mix(he,vec3(.15,.135,.095)*(.45+l*1.4),smoothstep(.52,.68,eg_n(vWP.xz*.31+.7)*.6+n2*.4)*.75);
        vec3 ud=mix(gs*vec3(.85,.84,.84),he,eK);float pyt=smoothstep(.66,.72,eg_n(vWP.xz*.19+.45)*.75+n2*.2)*(.5+.5*eK);diffuseColor.rgb=mix(ud,vec3(.02,.023,.027),pyt*.8);pn=mix(pn,vec3(.5),pyt*.8);eK=1.;}}`);
  GULVEGEN.lys=GULVEGEN.lys.replace(/else\{float ri/,'else if(uEgen<2.5){float ri').replace(/\}$/,`
      else{vec2 tq=vWP.xz;float tf=eg_n(tq*.055+uT*vec2(.004,.0025))*.6+eg_n(tq*.14-uT*vec2(.006,-.003))*.3+eg_n(tq*.33+uT*.008)*.12,fri=uEgK*.75;for(int i=0;i<4;i++){vec4 r=uEgR[i];if(r.w>0.)fri=max(fri,r.w*(1.-smoothstep(r.z*.45,r.z,length(tq-r.xy))));}
        tf=smoothstep(.40,.66,tf)*(.62*smoothstep(1.2,6.,length(tq-uHero.xz))+.18)*(1.-fri);outgoingLight=mix(outgoingLight,vec3(.062,.069,.074)+outgoingLight*.45,tf);}}`)}

/* ---------- Tingene ---------- */
const GLTING=(()=>{const T=window.THREE,V=NATTING.V;if(!T||!V)return{};const{saml,roer,kugle,flade,kasse,drej,bue,M,r}=V,TA=Math.PI*2,TR=[.1,.08,.062],TR2=[.065,.053,.043],JE=[.045,.04,.038],REB=[.2,.165,.11],BEN=[.34,.3,.23],JM=[130,140,0,0],SV=[.016,.016,.02];
  const loekke=(P,x,y,L)=>P.push([roer([x,y,0],[x+.03,y-L,0],.022,.022,4),REB,M(0,255)],[new T.TorusGeometry(.17,.024,5,12).scale(.8,1.25,1).translate(x+.03,y-L-.2,0),REB,M(0,255)],[roer([x+.03,y-L+.22,0],[x+.03,y-L,0],.045,.045,6),REB,M(0,255)]);
  const ravn=fl=>{const P=[[kugle(.13,0,.2,0,.8,.85,1.7,7),SV],[kugle(.085,0,.34,.2,1,1,1.1,6),SV],[roer([0,.34,.27],[0,.31,.42],.03,.006,4),[.05,.045,.04]],[flade([[[-.06,.2,-.18],[.06,.2,-.18],[.09,.14,-.48],[-.09,.14,-.48]]]),SV]];if(!fl)for(const u of[-1,1])P.push([roer([u*.04,0,.02],[u*.04,.12,0],.012,.012,3),SV]);return saml(P)};
  const ravnv=()=>{const P=[[flade([[[0,.24,.14],[.3,.3,.2],[.32,.28,-.1],[0,.22,-.12]],[[.3,.3,.2],[.55,.32,.12],[.52,.29,-.1],[.32,.28,-.1]]]),SV]];for(let i=0;i<5;i++){const a=.35-i*.36,L=.42-i*.035,x=.5-i*.04,z=.08-i*.04;P.push([flade([[[x,.31,z+.04],[x+Math.cos(a)*L,.27,z+Math.sin(a)*L+.01],[x+Math.cos(a)*L,.27,z+Math.sin(a)*L-.02],[x-.05,.3,z-.05]]]),SV])}return saml(P)};
  /* buret: åbent har det en låge, der hænger */
  const bur=aab=>{const P=[[roer([0,0,0],[.1,4.1,0],.17,.12,7),TR,M(0,190)],[roer([-.35,3.92,0],[1.9,4.02,0],.11,.09,6),TR,M(0,255)],[roer([.08,2.9,0],[1,3.9,0],.07,.06,5),TR2,M(0,255)],[roer([1.6,3.95,0],[1.6,3.2,0],.025,.025,4),JE,JM]];
    for(let i=0;i<8;i++){if(aab&&(i===1||i===2))continue;const a=i/8*TA,f=t=>{const R=.12+.36*Math.sin(Math.min(1,t*1.25+.05)*1.65);return[1.6+Math.cos(a)*R,3.2-1.5*t,Math.sin(a)*R]};for(let k=0;k<5;k++)P.push([roer(f(k/5),f((k+1)/5),.022,.022,4),JE,JM])}
    for(const y of[2.85,2.3,1.72])P.push([new T.TorusGeometry(y>2.8?.4:.48,.026,4,14).rotateX(Math.PI/2).translate(1.6,y,0),JE,JM]);
    if(aab)for(let i=0;i<3;i++)P.push([roer([1.75+i*.13,2.75-i*.1,.5+i*.05],[1.8+i*.13,1.5-i*.1,.56+i*.05],.02,.02,4),JE,JM]);else P.push([kugle(.13,1.62,1.92,.05,1,1.1,1,7),BEN],[roer([1.45,1.76,.1],[1.8,1.8,-.1],.03,.03,5),BEN],[roer([1.5,1.78,-.12],[1.75,1.8,.16],.025,.025,4),BEN]);return saml(P)};
  return{
    gl_galge(){const P=[];for(const u of[-1,1]){P.push([roer([u*1.9,0,0],[u*1.84,3.9,0],.15,.12,7),TR,M(0,190)],[roer([u*1.86,2.9,0],[u*1.05,3.72,0],.07,.07,5),TR2,M(0,255)]);for(const z of[-1,1])P.push([roer([u*1.9,0,z*.8],[u*1.88,1.2,0],.07,.06,5),TR2])}P.push([roer([-2.3,3.78,0],[2.35,3.9,0],.13,.12,7),TR,M(0,255)]);loekke(P,-.75,3.76,1);loekke(P,.55,3.8,1.25);return saml(P)},
    /* den store galge på toppen: tre stolper i en trekant og plads til mange */
    gl_stor(){const P=[],Q=[0,1,2].map(i=>[Math.cos(i*TA/3+.5)*2.6,Math.sin(i*TA/3+.5)*2.6]);for(let i=0;i<3;i++){const[a,b]=Q[i],[c,d]=Q[(i+1)%3];P.push([roer([a,0,b],[a*.97,5.2,b*.97],.24,.18,8),TR,M(0,200)],[kasse(.7,.5,.7,a,.25,b),[.12,.12,.12]],[roer([a,5,b],[c,5.05,d],.15,.15,7),TR,M(0,255)],[roer([a,4,b],[a+(c-a)*.22,4.95,b+(d-b)*.22],.08,.08,5),TR2,M(0,255)]);for(let k=1;k<4;k++){const x=a+(c-a)*k/4,z=b+(d-b)*k/4,L=.8+((i*3+k*5)%4)*.3,q=[];loekke(q,0,0,L);for(const p of q){p[0].translate(x,4.95,z);P.push(p)}}}return saml(P)},
    gl_bur:()=>bur(0),gl_bur2:()=>bur(1),
    /* et koldt fyrfad på tre ben. Ilden tegnes for sig */
    gl_fyr(){const P=[[drej([[.001,.95],[.3,1],[.44,1.2],[.5,1.42],[.44,1.42],[.36,1.2],[.001,1.12]],10),JE,JM],[new T.TorusGeometry(.49,.035,5,14).rotateX(Math.PI/2).translate(0,1.41,0),JE,JM]];for(let i=0;i<3;i++){const a=i*TA/3+.3,c=Math.cos(a),s=Math.sin(a);P.push([roer([c*.62,0,s*.62],[c*.3,1.06,s*.3],.045,.04,5),JE,JM])}for(let i=0;i<7;i++){const a=i*2.4;P.push([roer([Math.cos(a)*.3,1.2,Math.sin(a)*.3],[-Math.cos(a)*.22,1.5+(i%3)*.05,-Math.sin(a)*.22],.05,.045,5),i%2?[.07,.055,.045]:[.04,.034,.03]])}return saml(P)},
    /* en pæl med et kranie på */
    gl_pael(){return saml([[roer([0,0,0],[.12,1.5,.05],.09,.05,6),TR],[kugle(.16,.13,1.62,.05,.9,1.05,1.1,8),BEN],[kugle(.04,.07,1.64,.21,1,1,.5,5),SV],[kugle(.04,.19,1.64,.21,1,1,.5,5),SV],[kasse(.15,.06,.12,.13,1.48,.12),BEN.map(v=>v*.85)]])},
    /* lyng: tynde grene med visne blomster. Fladt, så en hel hede kun koster lidt */
    gl_lyng(){const P=[],F=[[.13,.1,.08],[.2,.135,.13],[.1,.085,.06],[.155,.12,.09]];for(let i=0;i<30;i++){const a=r(0,TA),d=.62*Math.sqrt(r()),x=Math.cos(a)*d,z=Math.sin(a)*d,h=r(.2,.44),X=x*1.35+r(-.06,.06),Z=z*1.35+r(-.06,.06),w=.016,f=F[i%4];P.push([flade([[[x-w,0,z+w],[x+w,0,z-w],[X+w,h,Z-w],[X-w,h,Z+w]]]),[.06,.05,.04]]);for(let k=0;k<2;k++){const s=r(.045,.075),y=h-.02-k*.09,u=X-(X-x)*k*.25,v=Z-(Z-z)*k*.25;P.push([flade([[[u-s,y,v+s],[u+s*.6,y-s*.4,v+s],[u+s,y+s*.7,v-s],[u-s*.5,y+s,v-s*.6]]]),f])}}return saml(P)},
    gl_lyng2(){return GLTING.gl_lyng()},
    /* jorden over en, der ikke ligger stille */
    gl_jord(){const P=[[kugle(.75,0,-.12,0,1.5,.42,.8,9),[.075,.06,.05]]];for(let i=0;i<9;i++)P.push([kugle(r(.06,.14),r(-1.1,1.1),.05,r(-.6,.6),1,.7,1,5),i%2?[.09,.07,.055]:[.06,.05,.042]]);P.push([roer([-.7,.1,0],[-.78,.85,.05],.05,.045,5),TR],[roer([-1,.62,.03],[-.52,.66,.03],.04,.035,5),TR]);return saml(P)},
    gl_ravn:()=>ravn(0),gl_ravnk:()=>ravn(1),gl_ravnv:ravnv}})();
const GLLIV=['gl_ravn','gl_ravnk','gl_ravnv'];

/* vejen fra markerne: hvor porten står i markernes tegning, vejen ind og stien hen til den */
const GLVEJ={have:{sted:[262,322],ind:[0,-1],vej:[[276,284],[262,322]]}};

del2Med(()=>{if(!LAND.have)return;
  if(window.GFX&&GFX.inner&&GFX.inner.geo)for(const k in GLTING)if(!GLLIV.includes(k)&&!GFX.inner.geo[k])GFX.inner.geo[k]=GLTING[k]();
  /* ---------- Fjenderne ---------- */
  nySlags('gl_doemt','skel',{n:'Den dømte',farve:[.62,.55,.45,.75],hp:33,dmg:11,xp:21,gore:['#cdbb98','#5a4a36']});
  nySlags('gl_rakker','brute',{n:'Rakker',farve:[.42,.33,.28,.8],glod:[1,.45,.15],glodL:0xff8040,hp:124,dmg:21,xp:53,gore:['#6a5440','#8a2a1a']});
  nySlags('gl_bue','archer',{n:'Den, der vogtede vejen',farve:[.5,.47,.42,.75],hp:28,dmg:11,xp:22,gore:['#cdbb98','#5a5248']});
  nySlags('gl_klage','wraith',{n:'Tågeenke',farve:[.8,.86,.9,.8],glod:[.8,.88,.95],hp:32,dmg:11,xp:23,gore:['#d8dde0','#5a6468']});
  nySlags('gl_flok','imp',{gl:'flok',n:'Ravneflok',sc:.02,fly:1,spd:3.1,r:.36,reach:1.1,wind:.4,cd:1.5,hp:24,dmg:9,xp:19,gore:['#1a1a20','#3a3a44']});
  Object.assign(BOG,{gl_doemt:['let','Den stod i køen, da de holdt op. Den venter stadig på sin tur.','Kommer op af jorden, hvor ravnene sidder. Se efter dem, før du går videre.'],
    gl_rakker:['tung','Rakkeren bar dem op ad bakken. Ingen har sagt, at han kan gå hjem.','Han er langsom. Gå om bag ham, når han løfter armene.'],
    gl_bue:['let','Den skød dem, der løb. Nu løber der ikke flere.','Står langt væk i tågen. Tænd et fyrfad, så kan du se den.'],
    gl_klage:['let','Hun kom hver dag for at se, om han hang der endnu.','Bliver usynlig og dukker op bag dig. Vent, og slå så.'],
    gl_flok:['let','De har spist godt på bakken i mange år.','Dykker og flyver væk igen. Slå, når de er lige over dig.']});
  /* ---------- Landet ---------- */
  const mix=['gl_doemt','gl_flok','gl_klage','gl_doemt','gl_bue','gl_flok','gl_rakker'],etage=(n,lv,rooms,x)=>({n,lv,rooms,...x});
  THEMES.galge={egen:3,fog:[.098,.106,.112],warm:[1,.52,.22],amb:[.29,.295,.305],floor:[.94,.94,.95],wall:[.9,.9,.9],figur:[.2,.2,.2,.3],fall:[.4,.42,.44],mote:[[.4,.42,.44],[.3,.3,.3]],taage:.9,vaad:.45,ro:1,kold:[1,.62,.3],
    klit:{h:.7,ting:[[['gl_lyng'],26,.9,1.5],[['trae','trae2'],2.2,1,1.6],[['sten2','sten'],2.4,.9,1.6],[['gl_pael'],.5,1,1.2]]}};
  AREAS.galge={n:'Galgebakken',theme:'galge',land:1,hidden:1,akt:5,d:'Ravnene ved altid, hvor der ligger nogen.',floors:[{n:'Galgebakken',lv:34,til:36,rooms:1,mix}]};
  STEDKORT.galge='Ravnene ved altid, hvor der ligger nogen.';STEDKORT.galgekaelder='Han hænger øksen på plads hver aften.';
  FORMT.galge={start:'have',n:180,midt:[304,186],maal:.31,luft:35,fyld:1.5,udg:1,top:[306,190,46,4.6],kam:{m:['sten2','trae2','trae','sten'],s:[1.1,1.7],hver:3.6},
    land:[[[118,150],[146,92],[196,58],[252,44],[300,22],[352,38],[416,50],[470,84],[504,142],[494,196],[514,246],[478,298],[414,322],[358,350],[296,340],[236,354],[176,326],[128,292],[104,238],[122,196]]],
    soer:[[438,226,3.6]],sten:[222,106],
    pletter:[[176,196,11,.9],[196,284,11,1],[300,292,12,1],[430,268,11,1],[452,160,12,1],[356,92,11,1],[290,108,11,.9]],
    hoved:[[[204,84],[172,134],[158,200],[192,266],[262,304],[348,298],[420,254],[446,186],[402,122],[332,102],[276,136],[266,192],[306,214]]],
    veje:[[[172,134],[226,158],[276,136]],[[348,298],[332,256],[306,214]]],
    ud:[{til:'have',x:204,y:84,ind:[.5,.86]}],porte:[{a:'galgekaelder',x:352,y:190}],
    doed:[150,270],plads:[[262,76],[394,200],[300,262],[466,120],[172,316]],
    steder:[[140,238],[312,166],[476,252],[408,80],[226,330],[384,320],[222,222]],klip:[13,2.2,3.8]};
  LAND.galge={fro:12511,start:'have',form:1,tael:2,sten:[0,0],pletter:[],veje:[],ud:[{til:'have',x:0,y:0}],porte:[{a:'galgekaelder',x:0,y:0,c:[1,.55,.25],stor:1}],plads:[],aaben:{r:44,sti:.97,flok:0,kister:3},bakke:{h:1.1,l:22}};
  const grave=(til,L)=>{for(const[x,y,m,s]of L)til(m||'grav',x,y,s||1.1,0,x*.4)};
  VIDT.galge={hoved:[],tael:2,steder:[
    {k:'lejr',n:'Gravernes lejr',ord:'De gravede om dagen. Om natten blev hullerne fyldt igen',byg:byg_(({til,baal,bunke})=>{til('telt',-3,-2,1.2,0,.8);til('telt',2,-3,1.2,0,2.4);baal();til('gl_jord',4,2,1,-1,.4);til('vogn',-4,3,1,1,.3);bunke(3.4,-.6,5,['kasse','saek'])})},
    {k:'navn',n:'Den store galge',ord:'Der er plads til ni. De stod i kø',byg:byg_(({til,kreds,lys})=>{til('gl_stor',0,0,1.05,-1,.2);for(const a of[0,1,2]){const v=a*TAU/3+.5-.2;til('sten2',Math.round(Math.cos(v)*2.7),Math.round(Math.sin(v)*2.7),.6,0)}kreds('gl_pael',6,6,1.1,0,.6);lys(.5,.5,{m:'candles'})})},
    {k:'taarn',n:'Dommerens tårn',ord:'Herfra sagde de navnene højt. Vinden tog dem',byg:byg_(({taarn,til})=>{taarn(2,6);til('gl_pael',3,3,1.2);til('bench',2,-1,1,0,.7)})},
    {k:'fange',n:'De syv bure',ord:'Vinden drejer dem. Den er blevet god til det',byg:byg_(({til,kreds})=>{for(let i=0;i<7;i++){const a=i/7*TAU+.3;til('gl_bur2',Math.round(Math.cos(a)*4.6),Math.round(Math.sin(a)*4.6),.95,0,i*1.3)}kreds('bones',4,2,1.1,-1)})},
    {k:'hul',n:'Den åbne grav',ord:'Den er gravet for stor. Nogen regnede med flere',byg:byg_(({til})=>{grave(til,[[-3,-3],[0,-4,'kors',1.1],[3,-3],[-4,1,'kors',1],[4,1]]);til('gl_jord',-1,3,1.2,-1,.2);til('gl_jord',2,3,1.1,-1,1)})},
    {k:'last',n:'Ligvognen',ord:'Hesten gik hjem. Vognen er stadig læsset',byg:byg_(({til,lys,bunke})=>{til('vogn',-1,-1,1.2,1,.7);til('gl_jord',3,-2,1,-1);til('kors',-3,2,1.1);lys(1.6,.4);bunke(2.4,2.4,6,['kasse','saek','urn'])})},
    {k:'ro',n:'Ravnenes træ',ord:'Sæt dig under det. De siger til, hvis der kommer nogen',byg:byg_(({til,kreds})=>{til('trae2',0,-1,2.2,1,.4);kreds('gl_lyng',7,4,1.4,-1);til('bench',1,2,1.1,0,.8)})}],
    sidst(o){spredt(o,'gl_galge',13,{gap:2,s:[.95,1.1],r:.785});spredt(o,['grav','kors','grav'],64,{gap:1,r:.5,s:[.95,1.2]});spredt(o,['trae','trae2'],24,{gap:1,s:[1,1.6]});spredt(o,['sten','sten2'],30,{s:[.8,1.6]});spredt(o,'gl_pael',26,{gap:1,s:[1,1.2]});spredt(o,'bones',18,{soft:1});spredGraes(o,150)}};
  PYNT.galge=({Z,put,jars})=>{for(const z of Z){put(z,'grav',2,{gap:1,r:.5});put(z,'gl_pael',1,{gap:1})}for(const i of[1,4])put(Z[i],'gl_galge',1,{gap:2,r:.785});jars(Z[2],3,[3,6]);jars(Z[5],2,[3,5])};
  UDE.galge=1;VEJ.push('galge');LANDE.push('galge');JUNK.galge=['urn','kasse','saek','urn'];HULER.galge=['Under rødderne','Graverens skjul','Den niende grav'];OMGIV.tema.galge=['frost','krudt'];VEJR.hvor.galge=['taage','taage','regn'];
  STYKKER.galge='kloster';KLANG.galge={r:.6,l:{vind:.7,drone:.25},e:[['krage',5],['knirk',6],['kaede',11],['klokke',38]]};LYDTEMA.galge='have';
  if(window.VERDEN3D)VERDEN3D.SAET.galge={g:'sten',j:'jord',m:'mur',mos:.2,mosC:[.07,.07,.05]};
  NATLYS.galge={amb:[1.35,1.35,1.36],fog:[1,1,1],warm:1,maane:[.85,.92,1,1.45],taage:1.3,luft:[.078,.084,.09,.6],himmel:[.13,.14,.15,.6],pletter:.4,sol:[-7,11,-2]};
  vidLand('galge');
  /* ---------- Bødlens kælder ---------- */
  nytSted('galgekaelder',{n:'Bødlens kælder',hjem:'galge',boss:'gl_boeddel',akt:5,d:'Han hænger øksen på plads hver aften.',
    tema:{fog:[.05,.046,.042],warm:[1,.5,.2],amb:[.19,.182,.175],floor:[.82,.8,.78],wall:[.78,.74,.7],fall:[.3,.28,.26],mote:[[.5,.4,.28],[.35,.33,.3]],vaad:.35,kold:[1,.6,.28],bund:{k:'hav',y:-3.2}},flader:{g:'sten',j:'jord',m:'mur',mos:.2,mosC:[.06,.055,.045]},
    etager:[etage('Rebenes rum',35,6,{mix:['gl_doemt','gl_klage','gl_doemt','gl_bue','gl_flok']}),etage('Ventesalen',36,6,{form:'ring',mix:['gl_doemt','gl_rakker','gl_klage','gl_doemt']}),etage('Bødlens stue',36,3,{mix:['gl_doemt','gl_flok'],boss:1})],
    junk:['urn','kasse','toende'],faelder:['krudt','frost'],musik:'krypt',klang:{r:.75,l:{drone:.45},e:[['kaede',6],['dryp',7],['knirk',10]]},drys:[['bones',12],['gl_pael',6],['candles',9,'warm'],['kors',4]]});
  SIDELANDE[SIDELANDE.length-1].fra='have';
  if(typeof LKFARVE!=='undefined')Object.assign(LKFARVE,{galge:[[74,74,70],[104,98,90],[142,136,126],[50,52,54],[120,92,56]],galgekaelder:[[70,66,62],[92,86,78],[132,124,112],[46,43,40],[150,96,56]]});
  Object.assign(OMRIDS,{gl_galge:[1.9,0,.2],gl_stor:0,gl_bur:[0,0,.2],gl_bur2:[0,0,.2],gl_fyr:[0,0,.5],gl_pael:[0,0,.12],gl_lyng:0,gl_lyng2:0,gl_jord:0});
  for(const k in GLVEJ){const V=GLVEJ[k],L=LAND[k];if(!L||L.ud.some(q=>q.til==='galge'))continue;const[x,y]=fp(k,...V.sted);L.ud.push({til:'galge',x,y,ind:V.ind});L.veje.push(V.vej.map(p=>fp(k,...p)))}
  STREJF.land.galge={gaar:['gl_flok','gl_klage'],par:['gl_doemt','gl_doemt'],ved:/^(grav|kors|trae2?)$/,rejs:1};
  NEDFORM.galge={galgekaelder:'ned_krypt',hule:'ned_stub'};
  if(typeof KORTV!=='undefined'){KORTV.sted.galge=[1460,812];KORTV.klar.galge=140}
  GAVELYS.galge={dmg:2};
  Object.assign(SJAELDNE,{
    gl_konge:{n:'Den ottende',k:'gl_doemt',mods:['sej','staerk','mangfold'],sc:1.6,farve:[.9,.75,.5,.8],omr:['galge','galgekaelder'],ord:'De hængte syv den dag. Der var plads til en mere i graven.'},
    gl_mor:{n:'Den gamle ravn',k:'gl_flok',mods:['hurtig','vamp','spring'],sc:1.7,farve:[.5,.5,.55,.7],omr:['galge'],ord:'Den kan sige ét ord. Den siger det kun til dem, der skal dø.'},
    gl_enke:{n:'Enken i hvidt',k:'gl_klage',mods:['frost','helende','spring'],sc:1.6,farve:[1.2,1.2,1.3,.8],omr:['galge'],nat:1,ord:'Hun tog ham ned med sine egne hænder. Så satte hun sig og ventede på, at han blev varm.'}});
  if(typeof HLAND!=='undefined')HLAND.galge={boss:'gl_boeddel',hus:['hus_b'],ord:'Nogen har skåret rebene ned på Galgebakken. De hænger ikke længere og svajer.',folk:[]};
  {const[X,Y]=fp('galge',446,100);SEGL.push({id:'gl_segl',a:'galge',x:X|0,y:Y|0,k:'gl_boeddel'})}
  Object.assign(LOOT,{gl_bur:[{n:4,gold:[8,16,1.2]},{p:.45,q:[.4,2],item:{},lv:1},{p:.35,gem:1}],gl_ring:[{q:[.5,3,2],item:{luck:2},lv:1},{gem:2},{p:.6,rune:1},{n:6,gold:[8,16,1.4]}]});
  POW.gl_ravne='Hver femte fjende, du fælder, kalder tre ravne ned over den næste.';
  UNI.push({k:'w',c:'heavy',n:'Den, der aldrig ramte to gange',s:{dmg:24,ed:75,str:20,crit:9},pw:'gl_ravne',lv:35,from:'gl_boeddel'},{k:'w',c:'blade',n:'Rebskæreren',s:{dmg:20,ed:71,as:12,dex:14},pw:'gl_ravne',lv:35,from:'gl_boeddel'},{k:'w',c:'staff',n:'Dommerens stav',s:{dmg:19,ed:72,ene:19,mp:40},pw:'gl_ravne',lv:35,from:'gl_boeddel'},{k:'w',c:'scythe',n:'Rebets krumning',s:{dmg:20,ed:72,ene:17,leech:3},pw:'gl_ravne',lv:35,from:'gl_boeddel'},{k:'w',c:'bow',n:'Fjeren og strengen',s:{dmg:18,ed:69,dex:19,crit:9},pw:'gl_ravne',lv:35,from:'gl_boeddel'},
    ...(BASES.harpoon?[{k:'w',c:'harpoon',n:'Krogen fra galgen',s:{dmg:20,ed:71,str:17,as:10},pw:'gl_ravne',lv:35,from:'gl_boeddel'}]:[]),...(BASES.flask?[{k:'w',c:'flask',n:'Det sidste glas',s:{dmg:19,ed:70,ene:18,crit:8},pw:'gl_ravne',lv:35,from:'gl_boeddel'}]:[]),{k:'h',n:'Bødlens hætte',s:{arm:36,hp:95,crit:7},pw:'gl_ravne',lv:34});
  glHerre();glFolk()});

/* ---------- Den sidste bøddel ----------
   Særligt angreb: Dommen. Han løfter øksen, og alt i rummet er dømt, undtagen dem, der står ved ilden. */
const GLB={reb:{n:4,r:1.7,v:1,skade:.8},hug:{r:7.5,b:.75,igen:.5,skade:1.05},dom:{r:15,ly:1.5,sidst:2,skade:1.7}};
function glHerre(){
  nyHerre('gl_boeddel',{over:'borgmester',tal:{n:'Den sidste bøddel',fig:'d_vagt',farve:[.5,.3,.24,.75],kalder:'gl_doemt',ansigt:undefined,ny:undefined,lille:1,hp:3300,dmg:24,spd:1.9,r:.7,reach:2.3,xp:520,fc:[1,.4,.2],lc:0xff7040,hex:'#ffb090',gore:['#6a4a3a','#8a2a1a']},roest:'sten',start:'Næste.',
    faser:[{ned:1,t:['gl_reb','gl_hug','hug','grave'],cd:1.05},{ned:.55,t:['gl_hug','gl_reb','grave','vifte','hug'],cd:.85,sig:'Jeg har talt forkert. Der er én tilbage.'},{ned:.25,t:['gl_reb','gl_hug','straaler2','gl_hug'],cd:.68,sig:'Hvem hænger mig, når du er færdig?'}],
    bog:['Alle, der gav ham ordrer, er døde. Han hængte dem selv, da de bad om at måtte gå.','Når han løfter øksen op over hovedet, så stil dig ved et af bålene.']});
  Object.assign(PPL,{gl_boeddel:{n:'Den sidste bøddel',look:'brute'}});
  BOSSORD.gl_boeddel=['Jeg hørte reb falde i nat. Det lød som regn.','Du har gjort noget ved den bakke. Ravnene er fløjet.'];
  Object.assign(TRAEK,{
    // rebene falder ned i ringe om helten. Bliver man fanget, er man tung i benene et øjeblik
    gl_reb:{v:GLB.reb.v,klip:'rain',start(e,g){const K=GLB.reb;e.glR=[];for(let i=0;i<K.n;i++){const a=i*2.1+(e.seed||0),d=i?2.9:0,x=g.x+Math.cos(a)*d,y=g.y+Math.sin(a)*d;if(!open(x,y))continue;e.glR.push([x,y]);varsl(e,{x,y,r:K.r,skade:K.skade})}},slut(e){SFX.crack();const p=G.p;for(const[x,y]of e.glR||[]){ring(x,y,GLB.reb.r,[.8,.65,.4],0xc0a060,6,.4);if(!p.dead&&!(p.dash>0)&&dist(p,{x,y})<GLB.reb.r)p.slow=Math.max(p.slow||0,1.1)}},aaben:.8},
    // to hug på tværs af hinanden
    gl_hug:{v:.95,klip:'slam',start(e){const K=GLB.hug;for(const o of[0,Math.PI])varsl(e,{form:'linje',x:e.x,y:e.y,a:e.a+o,r:K.r,b:K.b,skade:K.skade})},slut(e){SFX.boom();shake=Math.max(shake,8);const K=GLB.hug,v=saerTid(K.igen+.45),a=vinkel(e,G.p);for(const o of[0,Math.PI/2,Math.PI,-Math.PI/2])varsl(e,{form:'linje',x:e.x,y:e.y,a:a+o,r:K.r,b:K.b,skade:K.skade,l:v});snart(e,v,()=>{SFX.boom();shake=Math.max(shake,9)})},aaben:1.2},
    gl_dom:{v:1.1,klip:'ring',start(e){say(e,'Du er dømt.','#ffc0a0',26,3.8)},slut(e){const K=GLB.dom,w=saerTid(K.sidst),L=[],p=G.p;for(let i=0;i<80&&L.length<2;i++){const a=R()*TAU,r=rnd(2.4,5.2),x=p.x+Math.cos(a)*r,y=p.y+Math.sin(a)*r;if(frit(x,y)&&walkable(p,{x,y})&&!L.some(h=>dist(h,{x,y})<4))L.push({x,y,r:K.ly})}if(!L.length)L.push({x:p.x,y:p.y,r:K.ly});
      e.glB={L,t:G.t+w};varsl(e,{form:'sikker',x:e.x,y:e.y,r:K.r,hul:L,skade:K.skade,l:w});snart(e,w,()=>{SFX.boom();shake=Math.max(shake,18);ring(e.x,e.y,12,[1,.4,.2],0xff6030,1,.8);e.glB=null})},aaben:3}});
  hvSaerInd('gl_boeddel','gl_dom','Dommen','Løb hen til et af bålene, før øksen falder');
  Object.assign(GENSYN,{gl_boeddel:{tab:['Dig har jeg allerede streget ud. Læg dig ned igen.','Rebet passede dig godt. Jeg har gemt det.'],
    sejr:['Du fældede mig. Dommen står stadig ved magt.','Øksen har fået et hak efter dig. Den glemmer ikke.']}})}

/* ---------- Folkene ---------- */
function glFolk(){
  Object.assign(KLIPSAER,{});
  nyeOpgaver({id:'gl1',who:'brok',open:'galge',n:'Den, der bar dem op',t:'Der er en rakker på Galgebakken, som er større end de andre. Han bærer stadig nogen på ryggen, og de er holdt op med at sprælle for længe siden. Læg ham ned. Og læg dem ned bagefter, hvis du orker.',type:'bounty',a:'galge',f:0,k:'gl_rakker',name:'Bæreren',mods:['sej','staerk'],sc:1.4,hp:2.5,r:{up:1,gold:460},d:'Var der nogen på ryggen? Nej. Sig det ikke. Her.'});
  landFolk('galge',
    {id:'asta',n:'Asta',look:'p_vigga',tint:[.3,.28,.26,.8],ved:fp('galge',236,120),ting:[['gl_jord',1.8,-1.2,.9,1],['grav',-1.7,-1.1,1],['candles',-1,-.4]],
      hej:'Pas på kanten. Den er ikke til dig.',ord:['Jeg graver. Nogen skal, og de andre er gået hjem.'],
      efter:['Der er stille om natten nu. Jeg hører kun min egen spade.','Jeg har plantet lyng på dem alle sammen. Den gror af sig selv.'],
      q:{id:'l_gl_asta',n:'Syv grave, seks navne',t:'De hængte syv på én dag. De syv sagde, at nogen havde svaret dem, og det måtte man ikke sige.\nSeks af dem har jeg navne til. Den syvende gravede de ned uden et ord, og nu ligger der en sten uden noget på.\nNogen skar tegn i stolperne, mens de ventede. Find dem for mig. Jeg vil bare have det rigtigt.',
        ja:'Tre stolper har fået kniven. Kig efter dem lige ved vejen.',nej:'Så skriver jeg ingenting i dag heller.',imens:'Fandt du noget i træet?',r:{sp:1},
        trin:[{k:'find',go:'Find tegnene på stolperne',ved:[fp('galge',150,176),fp('galge',420,150),fp('galge',330,312)],m:'gl_pael',s:1.25,lab:'Tegn i træet',amb:2,ord:['Nogen har skåret et hus i træet. Der er røg fra skorstenen, og ved døren står der en meget lille person.','Her er huset igen. Nu er døren åben, og den lille er væk.','Et navn, skåret af en, der lige har lært bogstaverne: Liv.']},
          {k:'dom',go:'Fortæl Asta, hvad du fandt',t:'Et barn. De skrev ikke, at det var et barn.\nHvad skal der stå på stenen?',o:[
            ['Liv','Liv. Så står der det. Jeg skar det dybt, så regnen ikke kan tage det. Her. Den lå i jorden ved siden af hende, og den er for stor til hende. Den passer nok bedre til en voksen.'],
            ['Tegn huset i stedet','Med døren åben. Ja. Dem, der kan læse, må spørge, og dem, der ikke kan, forstår det godt. Her. Den lå i jorden ved siden af hende. Jeg tror, at nogen ville have givet hende den.']]}]}},
    {id:'birk',n:'Birk',look:'p_gammel',tint:[.26,.27,.3,.8],ved:fp('galge',392,232),ting:[['gl_pael',1.6,-1.1,1.1],['bench',-1.6,-.9,1,1],['saek',-1.2,.5,.9]],
      hej:'Stå stille. Du skræmmer dem.',ord:['Jeg fodrer ravnene. De har spist det, der var værre.'],
      efter:['Den siger det stadig. Men nu siger den det til mig om morgenen, og så er det næsten rart.','Bødlen fodrede dem også. Det var det eneste pæne, nogen sagde om ham.'],
      q:{id:'l_gl_birk',n:'Ravnen, der kan et ord',t:'Jeg havde en ravn, der kunne sige “ja”. Ikke andet. Man kunne spørge den om hvad som helst.\nFolk gik helt herop for at spørge. Så begyndte de at hænge folk for det, den svarede.\nNu er den fløjet. Den slår sig ned, hvor nogen har spurgt den om noget. Find ud af, hvor den er.',
        ja:'Den mister fjer, når den er ked af det. Følg dem.',nej:'Nej. Det er også bare en fugl.',imens:'Den kommer ikke, når jeg kalder. Det har den aldrig gjort.',r:{item:it(3,'m'),gem:1},
        trin:[{k:'spor',ved:fp('galge',478,186),go:'Følg fjerene fra ravnen',ord:'Sorte fjer, én ad gangen. De ligger, som om nogen har lagt dem.',slut:'Fjerene holder op ved et reb, der er skåret over.'},
          {k:'jagt',her:1,f:'gl_klage',navn:'Hende, der spurgte',mods:['frost'],hp:1.6,go:'Fæld hende, der har fanget ravnen'},
          {k:'dom',go:'Fortæl Birk, at ravnen er fri',t:'Den kom hjem før dig. Den sidder deroppe og siger det igen.\nHvad spurgte hun den om, hende i tågen?',o:[
            ['Om han var uskyldig','Og den sagde ja. Selvfølgelig gjorde den det. Den siger altid ja. Men jeg kendte ham, og den havde ret. Tag det her. Det var hans, og nu ved vi, at det er ærligt.'],
            ['Det vil du ikke vide','Nej. Det vil jeg nok ikke. Tak for det. Tag det her. Jeg har haft det i lommen så længe, at jeg har glemt, hvem det var fra.']]}]}});
  KENDT.push(['l_gl_asta','På Galgebakken hængte de dem, der sagde, at nogen havde svaret. Den yngste hed Liv.','Asta'])}

/* ---------- Det, der er på bakken ---------- */
/* det nærmeste frie felt i en afstand fra o */
function glPlads(o,fra,til,vej=1.5,T=[]){let b=null,m=1e9;for(let j=-til;j<=til;j++)for(let i=-til;i<=til;i++){const d=Math.hypot(i,j),x=(o.x|0)+i,y=(o.y|0)+j;if(d<fra||d>til||d>=m||x<4||y<4||x>N-5||y>N-5)continue;const k=y*N+x;if(!G.naas[k]||!udFri3(x,y)||G.vejAf[k]<vej||T.some(q=>Math.hypot(q.x-x-.5,q.y-y-.5)<2.2))continue;m=d;b={x:x+.5,y:y+.5}}return b}
function glByg(){const r0=R;R=rng((G.seed||1)^0x6a19e5);const Q=G.gl={F:[],I:[],B:[]};try{const T=()=>[...G.npcs,...G.things,...G.chests,...G.shrines,...G.gates,...Q.I,...(G.lf?Object.values(G.lf.S).flat():[])];
    VIDDER.galge.steder.forEach((s,i)=>{const c=glPlads({x:s.x+.5,y:s.y+.5},3,8,1.2,T());if(!c)return;const q={...c,i,h:1.05};Q.I.push(q);const t={x:c.x,y:c.y,m:'gl_fyr',s:1.05,lab:glTaendt(i)?'':'Et koldt fyrfad',used:glTaendt(i)?1:0,on(){if(!t.used)glTaend(q)}};q.o=t;G.things.push(t);G.pots=G.pots.filter(o=>dist(o,c)>1.4);if(glTaendt(i))G.lamps.push({x:c.x,y:c.y,h:1.55,s:1.35,gl:1})});
    for(let i=0;i<GLX.ravn.flokke;i++){const c=d2kFrit();if(!c)break;const n=ri(...GLX.ravn.n);G.hs.push(c);Q.F.push({x:c.x,y:c.y,lv:c.lv,t:0,s:0,B:Array.from({length:n},(_,k)=>({a:k*2.4+R(),d:.5+k*.28,v:R()*TAU,s:R()*9}))});G.props.push({m:'gl_jord',x:c.x,y:c.y,r:R()*3,s:1.05});G.pots=G.pots.filter(o=>dist(o,c)>2.2)}
    for(let i=0;i<GLX.bur.n;i++){const c=d2kFrit();if(!c)break;const u=R(),q={x:c.x,y:c.y,lv:c.lv,k:u<GLX.bur.fund?'fund':u<GLX.bur.fund+GLX.bur.doed?'doed':'levende'},t={x:c.x,y:c.y,m:'gl_bur',s:1,r:R()*6,lab:'Et bur',on(){if(!t.used)glBur(q,t)}};G.hs.push(c);Q.B.push(q);G.things.push(t)}
    glLyng()}finally{R=r0}}
/* lyngen. Den står i G.korn, så ingen regel skal lede i den */
function glLyng(){const K=[],X=GLX.lyng,T=[...G.gates,...G.chests,...G.things,...G.npcs,G.way].filter(Boolean);for(let i=0,t=0;i<X.n&&t<X.n*4;t++){const x=rnd(4,N-4),y=rnd(4,N-4),k=(y|0)*N+(x|0);if(G.g[k]!==1||G.vejAf[k]<X.vej||G.vand&&G.vand[k])continue;if(Math.sin(x*.31+2)*Math.cos(y*.27)+Math.sin((x+y)*.13)*.7<-.25)continue;if(T.some(o=>Math.abs(o.x-x)<X.ting&&Math.abs(o.y-y)<X.ting))continue;i++;K.push({m:'gl_lyng',x,y,r:R()*TAU,s:.8+R()*.7})}G.korn=K}
function glTaend(q){if(glTaendt(q.i))return;H.glI=(H.glI||0)|1<<q.i;q.o.used=1;q.o.lab='';q.t0=G.t;G.lamps.push({x:q.x,y:q.y,h:1.55,s:1.35,gl:1});SFX.item();if(SFX.boom)SFX.boom();ring(q.x,q.y,5,[1,.6,.25],0xffa040,1,.8);burst(q,26,['#ffd08a','#ff9a4a','#fff2c8'],3.4,60);
  const n=G.gl.I.filter(o=>glTaendt(o.i)).length,m=G.gl.I.length;gain(NEED(H.lvl)*.012);for(const F of G.gl.F)if(F.s<2&&dist(F,q)<GLX.fyr.r)glRejs(F,1);
  if(n<m){say(q,n+' / '+m,'#ffe0a8',24,3.4);if(n===1)toast('Tågen viger for ilden','De døde kan ikke gemme sig, hvor det brænder. Der er et fyrfad ved hvert sted','#ffd090',5)}
  else{SFX.lvl();SFX.rare&&SFX.rare(4);spill(taet(G.p,1.3),'gl_ring',G.lv);gain(NEED(H.lvl)*.05);toast('Hele bakken brænder','Tågen letter. Nu kan alle se, hvad der er sket her','#ffd75e',6)}persist()}
/* de døde under ravnene kommer op. v: ilden har kaldt på dem, og de er svimle */
function glRejs(F,v){if(F.s>1)return;F.s=2;F.t=F.t||.01;const lv=G.lv;G.lv=F.lv;try{for(let i=0;i<GLX.ravn.doede;i++){const s=taet(F,1.8),e=foe(i===1?'gl_klage':'gl_doemt',s.x,s.y,{awake:1,born:.5+i*.14});e.lv=F.lv;if(v)e.stun=GLX.ravn.stun;burst(s,8,['#3a2e24','#5a4a3a'],2,20)}}finally{G.lv=lv}SFX.crack();shake=Math.max(shake,4);if(v)say(F,'Kom frem!','#ffd090',20,2.6)}
function glBur(q,t){t.used=1;G.things=G.things.filter(o=>o!==t);G.props.push({m:'gl_bur2',x:t.x,y:t.y,r:t.r,s:t.s});SFX.crack();SFX.chest();const c={x:t.x+Math.cos(t.r)*1.3,y:t.y-Math.sin(t.r)*1.3},o=naa(c.x,c.y)?c:t;q.set=1;
  if(q.k==='doed'){const lv=G.lv;G.lv=q.lv;try{const e=foe('gl_doemt',o.x,o.y,{awake:1,born:.6});e.lv=q.lv;e.hp=e.max=e.max*1.6}finally{G.lv=lv}say(o,'Er det min tur?','#e8d8b8',20,2.6);spill(o,'gl_bur',q.lv);return persist()}
  if(q.k==='levende'){const F=G.gl.F.filter(f=>f.s<1).sort((a,b)=>dist(a,o)-dist(b,o))[0],K=G.chests.filter(k=>!k.open).sort((a,b)=>dist(a,o)-dist(b,o))[0],m=K||F;tale('En stemme i buret','','Tak. Jeg havde talt til fire hundrede. Der står en kiste, som bødlen glemte. Jeg har kigget på den hele tiden.',1);if(m)G.markers.push({x:m.x,y:m.y,gl:1});spill(o,'gl_bur',q.lv);gain(NEED(H.lvl)*.02);return persist()}
  burst(o,14,['#cdbb98','#8a7a5a'],2.4,40);spill(o,'gl_bur',q.lv);persist()}

HOOK.push((t,d)=>{if(!H||!G||!H.del2||!del2())return;
  if(t==='build'){G.gl=null;if(G.area==='galgekaelder')for(const l of G.lamps)delete l.cold;   // kun almindelig ild hernede
    if(G.area==='galge'&&G.land&&G.naas&&G.vejAf&&!H.laan&&!rolig())glByg();return}
  if(t==='enter'&&G.area==='have'&&LAND.galge&&!(H.open.galge>0))H.open.galge=1;      // vejen op ad bakken er åben, så snart man har været på markerne
  if(t==='kill'&&S&&S.pw&&S.pw.has('gl_ravne')&&G.p&&(G.p.glK=(G.p.glK||0)+1)%5===0){const q={x:d.x,y:d.y};for(let i=0;i<3;i++)om(.35+i*.16,()=>{const e=G.foes.filter(e=>e.hp>0&&!e.friend&&!(e.born>0)&&dist(e,G.p)<11).sort((a,b)=>dist(a,q)-dist(b,q))[0];if(!e)return;(G.glD=G.glD||[]).push({x:e.x,y:e.y,t:G.t});ring(e.x,e.y,.9,[.6,.6,.7],0x9090a8,6,.3);hitFoe(e,.75,0,0,{ally:1,w:1.5})})}
  if(t!=='tick'||G.mode!=='play'||!glHer()||!G.gl)return;const p=G.p,K=GLX.ravn;
  for(const F of G.gl.F){if(F.s)F.t+=d;const l=dist(F,p);
    if(!F.s&&l<K.let_){F.s=1;F.t=.01;if(window.MUSIK&&MUSIK.plet&&typeof AC!=='undefined'&&AC)try{MUSIK.plet('krage',clamp((F.x-p.x)/8,-1,1),2)}catch(e){}if(!hem().glRavn){hem().glRavn=1;toast('Ravnene letter','Der ligger nogen under dem. Gå udenom, eller gør dig klar','#d8dde0',5)}}
    if(F.s===1&&l<K.op&&!p.dead)glRejs(F)}
  if(G.markers.some(m=>m.gl))G.markers=G.markers.filter(m=>!m.gl||dist(m,p)>2.5)});
/* i tågen ser de kortere, undtagen i skæret fra et tændt fyrfad */
{const t0=think;think=function(e,dt){if(!glHer()||e.awake||e.boss||!G.gl)return t0(e,dt);const p=G.p;if(glAlle()||G.gl.I.some(q=>glTaendt(q.i)&&dist(q,p)<GLX.fyr.r*.7))return t0(e,dt);const s=G.syn;G.syn=(s||1)*GLX.taage.syn;try{return t0(e,dt)}finally{G.syn=s}}}

/* ---------- Tegningen ---------- */
{const l0=window.livTegn;window.livTegn=(X,t)=>{if(l0)l0(X,t);if(!H||!H.del2||!G||!G.p||G.mode==='title'||!window.GFX||!GFX.inner||!window.hvNy)return;const{bb,dd,part,light}=X,p=G.p,U=GFX.inner.U,sin=Math.sin,cos=Math.cos,naer=(q,r=19)=>Math.abs(q.x-p.x)<r&&Math.abs(q.y-p.y)<r;
  const flok=G.foes.filter(e=>e.T.gl==='flok'&&e.hp>0&&!e.usyn&&naer(e)),D=G.glD||[];if(!glHer()&&!flok.length&&!D.length&&!(G.boss&&G.boss.glB))return;
  if(GLTING.gl_ravn){if(!G.glM){G.glM=1;hvNy('gl_ravn',GLTING.gl_ravn(),70);hvNy('gl_ravnk',GLTING.gl_ravnk(),90);hvNy('gl_ravnv',GLTING.gl_ravnv(),180)}
    const fugl=(x,h,y,v,f,s=1.15,gl=1)=>{hvModel('gl_ravnk',x,h,y,v,0,s,1,0,gl);hvModel('gl_ravnv',x,h,y,v,0,s,1,f,gl);hvModel('gl_ravnv',x,h,y,v,0,s,-1,-f,gl)};
    for(const e of flok){const s=e.seed||0,op=e.born>0?Math.max(.05,1-e.born):1,k=(e.sc||1)>1.2?1.5:1,dyk=e.wind>0?.55:0;for(let i=0;i<5;i++){const a=t*(1.7+i*.23)*(i%2?1:-1)+i*1.9+s,r=.35+.13*i,h=(1.15+.35*sin(i*1.7+t*1.6)-dyk)*op;fugl(e.x+cos(a)*r,h,e.y+sin(a)*r,Math.atan2(-sin(a)*(i%2?1:-1),cos(a)*(i%2?1:-1)),sin(t*15+i*2)*.75,.95*op*k,1+(e.hurt>0?8:0))}}
    if(D.length){G.glD=D.filter(q=>G.t-q.t<.5);for(const q of G.glD){const v=(G.t-q.t)/.5;fugl(q.x+v*2.4,.4+v*3.4,q.y-v*1.2,1.9,sin(v*22)*.8,1.1)}}
    if(G.gl)for(const F of G.gl.F){if(F.s&&F.t>GLX.ravn.l||!naer(F,F.s?24:19))continue;F.B.forEach((b,i)=>{const x=F.x+cos(b.a)*b.d,y=F.y+sin(b.a)*b.d;if(!F.s)return hvModel('gl_ravn',x,.05+(i===0?.62:.1),y,b.v+(sin(t*.7+b.s)>.93?.8:0),sin(t*2.3+b.s)>.8?.5:0,1.15);
        const q=Math.max(0,F.t-i*.07);if(!q)return hvModel('gl_ravn',x,.1,y,b.v,0,1.15);const a=b.a+q*(.9+.1*(i%3)),r=b.d+q*1.15,h=.2+Math.min(7,q*2.6+q*q*.16);fugl(F.x+cos(a)*r,h,F.y+sin(a)*r,-a,sin(t*13+b.s*3)*.8,1.15)})}}
  if(G.boss&&G.boss.glB)for(const o of G.boss.glB.L){bb.add(o.x,.75,o.y,1.1,1.5,[1,.55,.2],0,1.1,o.x);bb.add(o.x,.5,o.y,.5,.8,[1,.85,.5],0,1.4,o.y);dd.add(o.x,.05,o.y,o.r,0,[1,.75,.35],5,.8,t);light(o.x,1,o.y,0xffa040,9)}
  if(!glHer()||!U||!U.uEgR)return;
  const I=G.gl?G.gl.I.filter(q=>glTaendt(q.i)).sort((a,b)=>dist(a,p)-dist(b,p)):[];U.uEgK.value=glAlle()?1:0;U.uEgR.value.forEach((v,i)=>{const q=I[i];if(q)v.set(q.x,q.y,GLX.fyr.r,q.t0?Math.min(1,(G.t-q.t0)/1.6):1);else v.set(0,0,0,0)});
  I.slice(0,3).forEach((q,i)=>{if(naer(q)){light(q.x,2,q.y,0xffa050,5+sin(t*9+i)*.7);if(Math.random()<.3)part.add(q.x+(Math.random()-.5)*.5,1.6+Math.random()*1.6,q.y,[1,.6,.25],.06)}});
  if(G.gl)for(const q of G.gl.I)if(!glTaendt(q.i)&&naer(q,12))dd.add(q.x,.05,q.y,.85,0,[1,.7,.4],5,.22+.1*sin(t*2),t*.2)}}

/* porten op ad bakken: to galgestolper med et bur i den ene side */
del2Med(()=>{if(typeof NEDFORMER==='undefined'||NEDFORMER.vej_galge)return;NEDFORMER.vej_galge=h=>{const{r,ton}=h,TR=[.1,.08,.062],JE=[.045,.04,.038],REB=[.2,.165,.11],LYS=[1,.6,.22],gl=[90,0,190,0];
  for(const sd of[-1,1]){const x=sd*2.05;h.s([x,-.2,0],[x,3.15,0],.15,.12,ton(TR));for(const z of[-1,1])h.s([x,-.1,z*.7],[x,1.1,0],.06,.05,ton(TR));for(let i=0;i<4;i++)h.o(.2+r(0,.12),x+r(-.6,.6),.08,r(-.6,.6),1.2,.7,1,[.11,.11,.115]);
    h.s([x,2.5,0],[x+sd*.8,3.1,0],.055,.05,ton(TR));h.s([x,3.05,0],[x+sd*1.05,3.12,0],.08,.07,ton(TR));h.s([x+sd*.9,3.1,0],[x+sd*.9,2.7,0],.015,.015,JE,null,4);h.o(.14,x+sd*.9,2.55,0,1,1.3,1,LYS,gl);for(let i=0;i<4;i++){const a=i*1.571;h.s([x+sd*.9+Math.cos(a)*.15,2.35,Math.sin(a)*.15],[x+sd*.9+Math.cos(a)*.15,2.76,Math.sin(a)*.15],.014,.014,JE,null,4)}}
  if(h.over){h.s([-2.3,3.1,0],[2.3,3.18,0],.12,.11,ton(TR));for(const x of[-.9,0,.8]){h.s([x,3.1,0],[x,2.75,0],.02,.02,REB,null,4);h.o(.09,x,2.7,0,1,1.4,.5,REB)}}}});

/* ---------- Til at prøve ---------- */
del2Start({akt:5,n:'Galgebakken',s:'Ravne, bure og kolde fyrfade i tågen',kap:'k3',a:'galge',f:0,lv:35,foer(H){H.open.have=1}});
del2Start({akt:5,n:'Bødlens kælder',s:'Den sidste bøddel',kap:'k3',a:'galgekaelder',f:2,lv:36,foer(H){H.open.have=1}});
