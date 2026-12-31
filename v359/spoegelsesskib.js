/* DREADKNELL: spøgelsesskibet Agnete. En sjælden nat på Den druknede kyst ringer en klokke ude på havet, tågen kommer ind, og et skib, der ikke er her mere, lægger til. Det bliver liggende i halvandet minut.
   Når man det, kan man gå om bord. Oppe på dækket venter mandskabet og Kaptajn Villemand. Når man det ikke, sejler det igen, og intet er tabt: det kommer tilbage en anden nat.
   1. Hvornår: DB.spoeg husker det for spilleren og ikke for hver helt, ligesom nordlyset. Alle tal står i SKIBR.
   2. Hvor: skibSted() finder det stykke strand nærmest helten, hvor der er dybt vand nok bag det til hele skibet, set fra kameraet. Skibet ligger altid på langs af skærmen.
   3. Om bord: stedet 'spoegskib' er bygget som dækket på et skib (FORMER.skib), og niveauet følger helten. Dør man, kan man prøve igen som alle andre steder. Går man i land, før kaptajnen er faldet, bliver skibet liggende lidt endnu.
   4. Belønningen: første gang for hver helt en legendarisk ting, og fodsporet Morild, som alle heltene deler. Derefter LOOT.spoegskib.
   Det tæller ikke med i fremgangen i procent, for det kan ikke nås, når man vil. Skibet er lavet i koden og er vores eget. Der er ingen indtalte linjer.
   Regler: tools/t-spoegelsesskib.js. I en rigtig browser: node tools/spoegelsesskib.js MAPPE */
const SKIBR={hver:6,senest:[3,12],   // cirka hver sjette nat på kysten. Første gang senest den tredje nat, og derefter senest den tolvte
  vent:[10,30],rest:170,              // sekunder på kysten, før klokken ringer, og så meget af natten skal der mindst være tilbage
  ind:11,ligger:100,sidst:25,ud:12,igen:45,   // sekunder: så længe sejler det ind, ligger stille, advarer og sejler ud. igen: så meget er der mindst igen, når man kommer i land uden at have vundet
  fra:[7,70],d:4.7,l:5.2,b:1.7,maal:.8,         // så langt fra helten må det lægge til. d: fra stranden til midten af skibet, l og b: halve længde og bredde af det vand, det skal bruge. maal: skibets størrelse
  kam:{ud:4.2,fuld:5,fra:13},          // kameraet glider ud mod skibet, når helten står ved landgangen, og der er ro
  c:[.2,.95,.78],lc:0x4affd8,tx:'#8ff0dc',
  hold:.5,mand:4,boelge:{hver:[9,13],v:1.25,r:1.35,skade:.7}};   // kaptajnen kalder på mandskabet ved halvt liv. En bølge slår ind over dækket
LOOT.spoegskib=[{q:[.4,4,3],item:{luck:2},lv:1},{q:[.5,3,2],item:{luck:2},lv:1},{gem:3},{p:.5,rune:1},{n:6,gold:[8,16,1.2]},{pot:1}];
FUNDV.let.fuld.push('spoegskib');
UDS.spor.l.morild={n:'Morild',c:[.12,.8,1],op:.75,fund:1,h:'Gå om bord på skibet, der kommer i tågen'};

/* ---------- Stedet ---------- */
THEMES.spoegskib={...THEMES.skib,sprk:[.1,1,.8],fog:[.02,.1,.105],warm:[.3,1,.78],amb:[.085,.135,.14],floor:[.72,.86,.86],wall:[.7,.85,.85],fall:[.2,.85,.8],mote:[[.3,1,.8],[.5,.9,1]],taage:1.3,kold:[.16,.95,.75]};
AREAS.spoegskib={n:'Agnete',theme:'spoegskib',kort:1,hidden:1,hjem:'kyst',d:'',floors:[{n:'Dækket på Agnete',lv:20,rooms:3,form:'spoegskib',mix:['druknet','druknet','wraith','sirene'],vogter:'anker'}]};
FORMER.spoegskib=F=>FORMER.skib({...F,boss:1});
JUNK.spoegskib=['toende','kasse','toende'];OMGIV.tema.spoegskib=['frost'];STYKKER.spoegskib='krypt';KAMP2.spoegskib=1;KLANG.spoegskib={r:.7,l:{hav:.55,vind:.3},e:[['knirk',4],['klokke',19],['hvisk',12]]};LYDTEMA.spoegskib='vrag';
if(window.VERDEN3D)VERDEN3D.SAET.spoegskib=VERDEN3D.SAET.skib;
const floorSk=floorOf;floorOf=(a,f)=>a==='spoegskib'?{...AREAS.spoegskib.floors[0],lv:Math.max(floorSk('kyst',0).lv,H.lvl)}:floorSk(a,f);

/* ---------- Hvornår ---------- */
const skibD=()=>DB.spoeg&&typeof DB.spoeg==='object'?DB.spoeg:DB.spoeg={set:0,dag:0,n:0};
/* f: '' intet, vent, ind, ligger, ombord, ud. s: hvor det ligger. t: sekunder i det, det er i gang med. a: hvor synligt det er, fra 0 til 1 */
let SKIB=null;const skibNul=()=>SKIB={f:'',t:0,a:0,s:null,talt:0,helt:H,sagt:0,vundet:0,proeve:0};skibNul();
const skibKan=()=>!!H&&!H.laan&&G.area==='kyst'&&!!G.land&&erNat()&&!rolig()&&!trinRo()&&!G.vagt&&!(G.boss&&G.boss.awake)&&!(typeof FILM!=='undefined'&&FILM);
/* kaster lod én gang for hver nat på kysten. Svaret er 1, når det kommer */
function skibKast(dag=nordDag(),r=Math.random()){const D=skibD();if(D.dag===dag)return 0;D.n++;return D.n>=SKIBR.senest[D.set?1:0]||r<1/SKIBR.hver?1:0}

/* ---------- Hvor ----------
   op er væk fra kameraet, ax er langs med skærmen */
const SKIBV={op:[-Math.SQRT1_2,-Math.SQRT1_2],ax:[Math.SQRT1_2,-Math.SQRT1_2]};
const skibVand=(x,y)=>{x|=0;y|=0;if(x<0||y<0||x>=N||y>=N)return true;const v=G.g[y*N+x];return v===0||v===4};
/* er der vand under hele skibet, når midten er i x,y? */
const skibFlyder=(x,y)=>{const{op,ax}=SKIBV,K=SKIBR;for(let u=-K.l;u<=K.l;u+=1)for(let w=-K.b;w<=K.b;w+=1)if(!skibVand(x+ax[0]*u+op[0]*w,y+ax[1]*u+op[1]*w))return false;return true};
/* så langt kan det komme sejlende fra den side */
const skibVej=(x,y,v)=>{const{ax}=SKIBV;let l=0;while(l<18&&skibFlyder(x+ax[0]*v*(l+1),y+ax[1]*v*(l+1)))l++;return l};
function skibSted(p=G.p){const{op}=SKIBV,K=SKIBR,L=[],fast=[...G.gates,...G.npcs,...G.things,...G.chests,G.way].filter(Boolean);
  for(let y=4;y<N-4;y++)for(let x=4;x<N-4;x++){if(G.g[y*N+x]!==1||!skibVand(x+.5+op[0]*1.6,y+.5+op[1]*1.6))continue;const d=Math.hypot(x+.5-p.x,y+.5-p.y);if(d>=K.fra[0]&&d<=K.fra[1])L.push([d,x+.5,y+.5])}
  L.sort((a,b)=>a[0]-b[0]);
  for(const[,x,y]of L){if(!naa(x,y)||!fri4(x,y)||fast.some(o=>Math.hypot(o.x-x,o.y-y)<3.5)||G.props.some(o=>Math.hypot(o.x-x,o.y-y)<1.3))continue;const cx=x+op[0]*K.d,cy=y+op[1]*K.d;if(!skibFlyder(cx,cy)||G.props.some(o=>/^(baad|Q_spant)$/.test(o.m)&&Math.hypot(o.x-cx,o.y-cy)<K.l))continue;
    const a=skibVej(cx,cy,1),b=skibVej(cx,cy,-1),v=a>=b?1:-1,l=Math.max(a,b);if(l<5)continue;return{x,y,cx,cy,v,l}}return null}

/* ---------- Det sker ---------- */
const skibPort=()=>(G.gates||[]).find(q=>q.til==='spoegskib');
function skibPortVaek(){G.gates=(G.gates||[]).filter(q=>q.til!=='spoegskib')}
function skibPortOp(){const s=SKIB.s;if(!s||skibPort())return;G.gates.push({x:s.x,y:s.y,til:'spoegskib',op:1,fv:1,n:'Gå om bord på Agnete',c:SKIBR.c});G.foes=G.foes.filter(e=>dist(e,s)>5||e.boss||e.bounty||e.sjael||e.awake)}
const skibStart=vent=>{SKIB.f='vent';SKIB.t=vent??rnd(...SKIBR.vent)};
function skibKommer(){const s=skibSted();if(!s){skibNul();return false}
  Object.assign(SKIB,{f:'ind',t:0,a:0,s,sagt:0,vundet:0});const V=himmel.kyst||(himmel.kyst={});V.k='taage';V.t=SKIBR.ind+SKIBR.ligger+SKIBR.ud+30;G.syn=vejrD().syn||1;G.vejrSig=0;calc();
  if(!SKIB.proeve&&!H.hop){const D=skibD();D.dag=nordDag();D.n=0;persist()}
  SFX.midnat();toast('En klokke ringer ude i tågen','Noget kommer ind mod kysten',SKIBR.tx,5);return true}
function skibSejler(){skibPortVaek();SKIB.f='ud';SKIB.t=0;SFX.midnat();if(himmel.kyst)himmel.kyst.t=Math.min(himmel.kyst.t,SKIBR.ud+12)}
function skibTik(d){if(SKIB.helt!==H)skibNul();const K=SKIBR,S_=SKIB;if(G.area!=='kyst')return;if(fase(landUr())!=='nat')S_.talt=0;
  if(!S_.f){if(!H.hop&&!S_.talt&&skibKan()&&(1-landUr())*DOGN.laengde>K.rest){S_.talt=1;if(skibKast())skibStart();persist()}return}
  S_.t+=S_.f==='vent'?-d:d;
  if(S_.f==='vent'){if(S_.t<=0&&skibKan()&&!G.p.dead)skibKommer();else if(!erNat())S_.f='';return}
  if(S_.f==='ind'){S_.a=clamp(S_.t/(K.ind*.7),0,1);if(S_.t>=K.ind){S_.f='ligger';S_.t=0;S_.a=1;skibPortOp();SFX.plask(.8);toast('Spøgelsesskibet har lagt til','Nå om bord, før klokken ringer igen',K.tx,6)}return}
  if(S_.f==='ligger'){S_.a=1;if(!S_.sagt&&S_.t>K.ligger-K.sidst){S_.sagt=1;SFX.midnat();toast('Skibet sejler snart','',K.tx)}if(S_.t>=K.ligger){skibSejler();besked('Agnete er sejlet','Hun kommer igen en anden nat',K.tx)}return}
  if(S_.f==='ud'){S_.a=clamp(1-S_.t/K.ud,0,1);if(S_.t>=K.ud){const n=S_.talt;skibNul();SKIB.talt=n}}}
const gaaSk=gaa;gaa=function(q){if(q.til==='spoegskib'){SKIB.f='ombord';SKIB.vundet=0;SFX.midnat()}return gaaSk(q)};

/* ---------- Om bord ---------- */
const SKIBTONE={mand:[.1,.72,.62,.62],kaptajn:[.16,.95,.8,.72]};
function skibMand(e,n){e.toning=n?SKIBTONE.kaptajn:SKIBTONE.mand;return e}
/* revnens vogter får altid tilfældige kræfter. Kaptajnen har sine egne: han er kold, og det regner med vand fra ham */
function skibKaptajn(o){const e=foe('anker',o.x,o.y,{el:3,mods:['frost','regn']});e.vogter=1;e.hp=e.max=e.max*REVNE.liv/1.7;e.dmg*=REVNE.skade;e.sc=o.sc;G.foes=G.foes.filter(q=>q!==o);return G.vogter=e}
function skibDaek(){for(const e of G.foes)skibMand(e);for(const l of G.lamps)l.cold=1;for(const l of G.lights)if(l.c!=='lava')l.c='cold';G.lights=G.lights.filter(l=>l.c!=='lava');
  const o=G.vogter;if(o){const e=skibKaptajn(o);e.name='Kaptajn Villemand';e.spoeg=1;e.navn=0;skibMand(e,1)}
  for(const q of G.gates)if(q.til==='kyst')q.n='Gå i land';
  const r=G.rooms[G.rooms.length-1];
  // faldt helten, efter kaptajnen var slået, er skibet tomt, når man rejser sig igen, og vejen i land er åben
  if(SKIB.vundet&&SKIB.f==='ombord'){G.foes=[];G.vogter=null;G.exit={x:r.cx+.5,y:r.cy+.5,win:1,wait:2};G.skibB=1e9;return}
  for(const x of[r.cx-3.5,r.cx+4.5])if(open(x,r.y+2.5))G.chests.push({x,y:r.y+2.5,open:0,r:0});G.skibB=rnd(...SKIBR.boelge.hver)}
/* ingen bundne fanger, sårede soldater eller forbandede kister her */
const moedeSk=encounter;encounter=function(...a){if(G.area!=='spoegskib')return moedeSk(...a)};
/* en bølge slår tværs over dækket, dér hvor helten står */
function skibBoelge(){const B=SKIBR.boelge,p=G.p,y=p.y;SFX.plask(1);for(let x=p.x-B.r*6;x<=p.x+B.r*6;x+=B.r*1.7)if(open(x,y))G.zones.push({type:'tele',form:'cirkel',x,y,r:B.r,l:B.v,m:B.v,dmg:16*DMM(G.lv)*B.skade,c:[.3,.8,.9],lc:0x6ae0ff,sidst(){burst({x,y},10,['#bff4f0','#5fc8c8'],3,40)}})}
function skibKamp(d){const e=G.vogter,p=G.p;if(!e||!e.spoeg||e.hp<=0||!e.awake||p.dead)return;
  if(!e.hilst){e.hilst=1;SFX.midnat();toast('Kaptajn Villemand','Er det dig, Agnete?',SKIBR.tx,4)}
  if(!e.kaldt&&e.hp<e.max*SKIBR.hold){e.kaldt=1;SFX.midnat();toast('Kaptajn Villemand','Klokken kalder mandskabet op',SKIBR.tx,4);ring(e.x,e.y,4,SKIBR.c,SKIBR.lc,6,.7);for(let i=0;i<SKIBR.mand;i++){const s=taet(e,3.5);skibMand(foe('druknet',s.x,s.y,{awake:1,born:.6+i*.2}))}}
  if((G.skibB-=d)<=0){G.skibB=rnd(...SKIBR.boelge.hver);skibBoelge()}}
function skibVundet(e){SKIB.vundet=1;if(!SKIB.proeve&&!H.hop)skibD().set=1;const n=H.agnete=(H.agnete||0)+1;if(n===1)drop(e,{item:makeItem(G.lv+1,{q:4})});spill(e,'spoegskib',G.lv);G.zones=G.zones.filter(z=>z.own||z.type!=='tele');
  const nyt=findUd('spor','morild');SFX.midnat();toast('Agnete er fri i nat',nyt?'Du har fået fodsporet Morild. Tag det på under Karakter':'Gå i land gennem lyset',SKIBR.tx,7);
  const r=G.rooms[G.rooms.length-1];let x=e.x,y=e.y;if(!open(x,y)){x=r.cx+.5;y=r.cy+.5}G.exit={x,y,win:1,wait:2};G.goal=['Kaptajn Villemand','Han er faldet. Gå i land gennem lyset'];tael('agnete');persist()}

HOOK.push((t,d)=>{if(!H)return;
  if(t==='build'){if(SKIB.helt!==H)skibNul();
    if(G.area==='spoegskib')return skibDaek();
    if(G.area!=='kyst'||!SKIB.f)return;const S_=SKIB,om=senest.kyst==='spoegskib'&&S_.s;
    if(om){const s=taet({x:S_.s.x-SKIBV.op[0]*1.2,y:S_.s.y-SKIBV.op[1]*1.2},.6),p=G.p;p.x=G.start.x=s.x;p.y=G.start.y=s.y}
    if(!S_.s)return;if(S_.f==='ombord'){if(S_.vundet){S_.f='ud';S_.t=0;S_.a=1;return}S_.f='ligger';S_.t=Math.min(S_.t,SKIBR.ligger-SKIBR.igen);S_.sagt=0}
    if(!om&&!erNat()){const n=S_.talt;skibNul();SKIB.talt=n;return}
    if(S_.f==='ligger')skibPortOp();return}
  if(t==='enter'){if(G.area==='spoegskib')G.goal=['Kaptajn Villemand',SKIB.vundet&&!G.vogter?'Han er faldet. Gå i land gennem lyset':'Find ham agter på skibet'];else if(SKIB.f==='ombord'&&G.area!=='kyst'){if(SKIB.vundet){SKIB.f='ud';SKIB.t=0}else SKIB.f='ligger'}return}
  if(t==='kill'){if(d.spoeg&&G.area==='spoegskib'&&!SKIB.vundet)skibVundet(d);return}
  if(t==='tick'&&G.mode==='play'&&G.p){if(G.area==='kyst')skibTik(d);else if(G.area==='spoegskib')skibKamp(d)}});

/* ---------- På kortene ---------- */
const kortSk=window.stederPaaKort;window.stederPaaKort=()=>{const L=kortSk?kortSk():[];return G.area==='kyst'&&SKIB.s&&(SKIB.f==='ind'||SKIB.f==='ligger')?[...L,{x:SKIB.s.x,y:SKIB.s.y,f:0}]:L};

/* ---------- Sådan ser det ud ----------
   Skroget er spundet over 15 spanter, og sejlene er hullede (hullerne laves i programmet). x er langs med skibet, z er tværs. aS: 0 træ, 1 sejl, 2 lys */
let skibM=null;
function skibForm(){const T=THREE,p=[],n=[],c=[],s=[],V=(...a)=>new T.Vector3(...a);let q=31;const r=(a=0,b=1)=>a+(b-a)*(q=(q*16807)%2147483647)/2147483647;
  const saml=(g,f,k=0,sk=.16,F)=>{if(g.index)g=g.toNonIndexed();if(!g.attributes.normal)g.computeVertexNormals();const P=g.attributes.position.array,M=g.attributes.normal.array;for(let i=0;i<P.length;i+=9){const v=F?F(i/18|0):1+r(-sk,sk);for(let j=0;j<9;j++){p.push(P[i+j]);n.push(M[i+j])}for(let j=0;j<3;j++){c.push(f[0]*v,f[1]*v,f[2]*v);s.push(k)}}};
  const net=(L,W,f,k,sk)=>{const g=new T.BufferGeometry(),P=[],I=[];for(const v of L)P.push(...v);for(let i=0;i<L.length/W-1;i++)for(let j=0;j<W-1;j++){const a=i*W+j;I.push(a,a+W,a+1,a+1,a+W,a+W+1)}g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();
    // hver planke har sin farve i hele sin længde, og samlingerne er forskudt
    saml(g,f,k,sk,q=>{const j=q%(W-1),i=q/(W-1)|0,h=Math.sin((j*7.3+((i+j*3)/6|0)*3.7)*12.9)*43.7;return 1+sk*2*((h-Math.floor(h))-.5)})};
  const stang=(a,b,t0,t1,f,m=7)=>{const A=V(...a),d=V(...b).sub(A),l=d.length();saml(new T.CylinderGeometry(t1,t0,l,m).translate(0,l/2,0).applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize())).translate(...a),f)};
  const kasse=(w,h,d,x,y,z,f,ry=0,rz=0)=>saml(new T.BoxGeometry(w,h,d).rotateZ(rz).rotateY(ry).translate(x,y,z),f);
  const TR=[.2,.17,.14],MO=[.12,.11,.1],SE=[.62,.66,.6],br=u=>1.42*Math.pow(Math.max(0,1-Math.pow(Math.max(0,u),3.2)),.62)*(u<-.7?1-(-.7-u)*.9:1),re=u=>1.15+.75*Math.pow(Math.max(0,u),2.4)+(u<-.45?.85*Math.min(1,(-.45-u)*5):0),l=5.6;
  // skrogets to sider i planker, rælingen og dækket
  const W=8;for(const sd of[-1,1]){const L=[];for(let i=0;i<=28;i++){const u=-1+i/14,b=br(u),h=re(u);for(let j=0;j<W;j++){const v=j/(W-1),bu=b*(.35+.65*Math.pow(v,.55))*(1+.1*Math.sin(v*Math.PI));L.push([u*l+(u>.8?(v-.3)*(u-.8)*4.5:0),-.7+(h+.7)*v,sd*bu])}}if(sd>0)net(L,W,TR,0,.3);else{const R_=[];for(let i=0;i<=28;i++)for(let j=W-1;j>=0;j--)R_.push(L[i*W+j]);net(R_,W,TR,0,.3)}
    for(let i=0;i<28;i++){const u=-1+i/14,w=-1+(i+1)/14;stang([u*l+(u>.8?.7*(u-.8)*4.5:0),re(u)+.03,sd*br(u)],[w*l+(w>.8?.7*(w-.8)*4.5:0),re(w)+.03,sd*br(w)],.06,.06,MO,5)}
    for(let i=2;i<10;i++){const u=-.42+i*.12;const h=re(u),v=1.5/(h+.7);if(u<.7)kasse(.24,.19,.1,u*l,.8,sd*br(u)*(.35+.65*Math.pow(v,.55))*(1+.1*Math.sin(v*Math.PI)),[.015,.015,.015])}}
  {const L=[];for(let i=0;i<=28;i++){const u=-1+i/14;for(let v=-5;v<=5;v++)L.push([u*l,(u<-.45?1.55:.78)+.25*Math.pow(Math.max(0,u),2),v/5*br(u)*.97])}net(L,11,[.13,.105,.085],0,.42)}
  kasse(.1,.8,2.5,-.45*l,1.15,0,TR);{const L=[];for(let j=0;j<=4;j++)for(let i=0;i<=4;i++)L.push([-l-.02,-.5+j*.63,(i/2-1)*br(-1)*(.4+.6*Math.pow(j/4,.5))]);net(L,5,TR,0,.3)}
  // agterspejlets vinduer lyser
  for(const z of[-.6,-.2,.2,.6])saml(new T.BoxGeometry(.06,.36,.24).translate(-l-.06,1.3,z),[.35,1,.8],2,0);
  // stævnens spyd og en kvinde, der ser frem: Agnete selv
  stang([l*.93,1.7,0],[l*1.38,2.75,0],.1,.04,MO);saml(new T.SphereGeometry(.13,8,6).translate(l*1.12+.12,2.0,0),SE,0);stang([l*1.0+.2,1.05,0],[l*1.12+.08,1.9,0],.2,.12,SE);for(const z of[-1,1])stang([l*1.12+.02,1.75,z*.12],[l*1.0,1.3,z*.34],.05,.04,SE,5);
  // master, rær, sejl og vanter. Den bageste mast er knækket
  const mast=(x,h,sk,sejl)=>{const y0=x<-.45*l?1.5:.75,X=y=>x-sk*(y-y0);stang([x,y0-.3,0],[X(h),h,0],.13,.06,MO,8);
    // ræerne er drejet, så sejlene ses fra stranden
    const v0=x<-3?.75:.95,cv=Math.cos(v0),sv=Math.sin(v0),dr=(o,a,yy,z)=>[o+a*cv-z*sv,yy,a*sv+z*cv];
    for(const[y,b,H_]of sejl){stang(dr(X(y),0,y,-b),dr(X(y),0,y+.05,b),.055,.055,MO,6);const L=[],A=9,B=8;for(let j=0;j<B;j++)for(let i=0;i<A;i++){const u=i/(A-1)*2-1,v=j/(B-1);L.push(dr(X(y),.06+Math.sin(v*Math.PI*.8)*.5*(1-u*u*.55),y-.04-v*H_*(1-.12*Math.abs(Math.sin(u*5+x))*v),u*b*(1-.07*v)))}net(L,A,SE,1,.08)}
    for(const z of[-1,1])for(const k of[-.45,0,.45])stang([x+k-.1,re(x/l)*.98,z*br(x/l)],[X(h*.72),h*.72,z*.05],.017,.012,MO,4)};
  mast(2.55,6.6,.03,[[5.9,1.25,1.5],[3.95,1.75,2.1]]);mast(-.55,7.7,.05,[[7.0,1.3,1.6],[4.95,1.95,2.6]]);mast(-3.7,4.5,.09,[[4.1,1.1,1.5]]);stang([-4.15,4.4,0],[-5.0,3.3,.7],.07,.04,MO);
  stang([2.55,6.4,0],[l*1.36,2.7,0],.014,.014,MO,4);stang([-.6,7.5,0],[2.55,6.4,0],.014,.014,MO,4);stang([-3.8,4.5,0],[-.6,7.5,0],.014,.014,MO,4);
  // klokken midtskibs og lygterne
  for(const z of[-.25,.25])stang([.9,.8,z],[.9,1.55,z],.04,.04,MO,5);stang([.9,1.55,-.3],[.9,1.55,.3],.04,.04,MO,5);saml(new T.CylinderGeometry(.07,.17,.28,9).translate(.9,1.33,0),[.5,.42,.2]);
  for(const[x,y,z]of SKIBLYS){stang([x,y-.55,z],[x,y,z],.03,.03,MO,5);saml(new T.OctahedronGeometry(.13).translate(x,y+.08,z),[.5,1,.85],2,0)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setAttribute('aS',new T.Float32BufferAttribute(s,1));g.computeBoundingSphere();return g}
const SKIBLYS=[[-5.55,3.0,-.7],[-5.55,3.0,.7],[4.7,2.45,0],[.2,1.9,1.25]];
/* landgangen: otte planker fra stranden op til rælingen, uden noget til at holde dem oppe */
function skibBro(){const T=THREE,p=[],n=[],c=[],s=[],z0=SKIBR.d-.5,z1=1.12*SKIBR.maal+.1;for(let i=0;i<8;i++){const k=i/7,g=new T.BoxGeometry(.95,.07,.34).rotateX(.24).rotateY((i%3-1)*.05).translate((i%2-.5)*.06,.2+k*.62,z0+(z1-z0)*k).toNonIndexed();p.push(...g.attributes.position.array);n.push(...g.attributes.normal.array);for(let j=0;j<g.attributes.position.count;j++){c.push(.24,.2,.16);s.push(0)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setAttribute('aS',new T.Float32BufferAttribute(s,1));return g}
function skibLav(){if(skibM)return skibM;const T=THREE,U=GFX.inner.U,uA={value:0},uB={value:0},stof=a=>new T.ShaderMaterial({uniforms:{uFx:U.uFx,uT:U.uT,uA:a},vertexColors:true,transparent:true,side:T.DoubleSide,
    vertexShader:`attribute float aS;varying vec3 vP,vN,vW,vF;varying float vS;uniform float uT;void main(){vP=position;vS=aS;vF=color;vec3 q=position;if(aS>.5&&aS<1.5)q.x+=.07*sin(uT*1.3+position.y*1.7+position.z*2.1);vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(q,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
    // træet er mørkt og koldt, kanterne lyser, sejlene er tynde og hullede, og det hele bliver til tåge nede ved vandet. Når skibet kommer og går, er det hullet af tåge
    fragmentShader:`uniform sampler2D uFx;uniform float uT,uA;varying vec3 vP,vN,vW,vF;varying float vS;void main(){float sejl=step(.5,vS)*step(vS,1.5),lys=step(1.5,vS);vec3 n=normalize(vN),v=normalize(cameraPosition-vW);if(dot(n,v)<0.)n=-n;
      float f1=texture2D(uFx,vP.xy*.13+vP.z*.07).b,f2=texture2D(uFx,vW.xz*.09+vec2(uT*.025,vP.y*.11-uT*.03)).b,st=texture2D(uFx,vP.xy*vec2(.05,.9)+.3).b;
      float fo=0.;if(sejl>.5){vec2 q=vec2(vP.x*.62+vP.z*.55,vP.y);float h1=texture2D(uFx,q*vec2(.31,.21)+.17).b,h2=texture2D(uFx,q*vec2(1.3,.8)).b;fo=texture2D(uFx,q*vec2(.85,.05)+.4).b;if(h1*.7+h2*.3<.4)discard;}if(f2*.9+.1>uA*1.35)discard;
      float kant=pow(1.-max(dot(n,v),0.),3.),l=max(dot(n,normalize(vec3(-.3,.8,.5))),0.);
      vec3 c=vF*vec3(.36,.72,.76)*(.16+.6*l)*(.3+1.2*st);c+=vec3(.1,.85,.68)*kant*(sejl>.5?.3:.42);c+=vec3(.05,.42,.36)*smoothstep(.45,.75,f2)*.22;if(sejl>.5)c=(c*.75+vec3(.015,.1,.09))*(.25+1.5*smoothstep(.3,.72,fo));if(lys>.5)c=vF*(1.7+.35*sin(uT*3.1+vP.x*4.));
      float ned=smoothstep(-.15,.75,vP.y);c=mix(vec3(.03,.13,.13)*(.5+f2),c,.25+.75*ned);float a=mix(.93,.66,sejl)*(.12+.88*ned)*smoothstep(0.,.45,uA);gl_FragColor=vec4(c,a);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`}),lav=(g,a)=>{const m=new T.Mesh(g,stof(a));m.renderOrder=3;m.frustumCulled=false;m.visible=false;GFX.inner.scene.add(m);return m};
  return skibM={skib:lav(skibForm(),uA),bro:lav(skibBro(),uB),uA,uB}}
/* hvor skibet er lige nu: [x, y] */
function skibHer(){const S_=SKIB,s=S_.s,{ax}=SKIBV,e=k=>1-(1-k)*(1-k)*(1-k),k=S_.f==='ind'?1-e(clamp(S_.t/SKIBR.ind,0,1)):S_.f==='ud'?.7*Math.pow(clamp(S_.t/SKIBR.ud,0,1),2):0,l=s.l*k*s.v;return[s.cx+ax[0]*l,s.cy+ax[1]*l]}
/* kameraet glider ud mod skibet, så man kan se hele skibet fra stranden. I kamp bliver det på helten */
let skibK=0;const kamSk=window.livKam,SKIBKAM={x:0,y:0};window.livKam=dt=>{const o=kamSk?kamSk(dt):null,K=SKIBR.kam;let m=0;if(skibSes()&&!G.foes.some(e=>e.awake&&e.hp>0&&!e.friend&&dist(e,G.p)<10))m=clamp((K.fra-dist(SKIB.s,G.p))/(K.fra-K.fuld),0,1);
  skibK+=(m-skibK)*(1-Math.exp(-dt*1.4));if(skibK<.004||G.area!=='kyst'){if(G.area!=='kyst')skibK=0;return o}const k=skibK*skibK*(3-2*skibK)*K.ud;SKIBKAM.x=SKIBV.op[0]*k+(o?o.x:0);SKIBKAM.y=SKIBV.op[1]*k+(o?o.y:0);return SKIBKAM};
const skibSes=()=>!!G&&G.area==='kyst'&&!!G.p&&G.mode!=='title'&&!!SKIB.s&&SKIB.a>0&&(SKIB.f==='ind'||SKIB.f==='ligger'||SKIB.f==='ud');
const tegnSk=window.livTegn;window.livTegn=(X,t)=>{if(tegnSk)tegnSk(X,t);if(!skibSes()){if(skibM)skibM.skib.visible=skibM.bro.visible=false;return}
  const{bb,dd,part,light}=X,M=skibLav(),S_=SKIB,s=S_.s,p=G.p,K=SKIBR,a=S_.a,[x,y]=skibHer(),{ax,op}=SKIBV,naer=Math.hypot(x-p.x,y-p.y)<34;M.skib.visible=naer;M.bro.visible=false;if(!naer)return;
  // stævnen peger den vej, det sejler ind. Ud igen glider det baglæns, som noget, der bliver trukket hjem
  const vend=s.v>0?Math.PI:0,yaw=Math.PI/4+vend,by=-.12+.05*Math.sin(t*.8);M.uA.value=a;M.skib.position.set(x,by,y);M.skib.scale.setScalar(K.maal);M.skib.rotation.set(.022*Math.sin(t*.7+1),yaw,.014*Math.sin(t*.9),'YXZ');
  const ud=(u,w)=>{u*=K.maal;w*=K.maal;const c=Math.cos(yaw),q=Math.sin(yaw);return[x+u*c+w*q,y-u*q+w*c]};
  for(const[i,[u,h,w]]of SKIBLYS.entries()){const[X_,Y_]=ud(u,w),v=.85+.15*Math.sin(t*2.3+i*2);bb.add(X_,h*K.maal+by+.1,Y_,1.5,1.5,K.c,1,.5*a*v);bb.add(X_,h*K.maal+by+.1,Y_,.35,.35,[.7,1,.9],1,.9*a*v);if(i===3||i===2)light(X_,h*K.maal+.4,Y_,K.lc,6*a*v)}
  // tågen om skroget og lyset på vandet
  for(let i=0;i<7;i++){const[X_,Y_]=ud(-5.6+i*1.9+.4*Math.sin(t*.3+i),1.5+.3*Math.sin(t*.4+i*2));bb.add(X_,.35,Y_,1.9,.75,[.2,.5,.47],1,.12*a)}
  if(Math.random()<.35*a){const[X_,Y_]=ud(Math.random()*11-5.5,Math.random()*3-1.5);part.add(X_,.2+Math.random()*3.5,Y_,K.c,.07)}
  if(S_.f==='ind'||S_.f==='ud')for(let i=0;i<3;i++){const[X_,Y_]=ud(4.4-i*1.2,(i%2?1:-1)*(.9+i*.25));part.add(X_,.05,Y_,[.5,.8,.8],.1)}
  // landgangen: fra siden af skibet ned til helten. Den kommer frem, når skibet ligger stille
  M.uB.value=S_.f==='ligger'?clamp(S_.t/1.2,0,1):0;if(M.uB.value>0){M.bro.visible=true;M.bro.position.set(s.cx,-.05,s.cy);M.bro.rotation.y=Math.PI/4;
    dd.add(s.x,.05,s.y,1.05,0,K.c,4,.9*M.uB.value,s.x);bb.add(s.x,1.2,s.y,1.5,1.9,K.c,1,.2*M.uB.value);if(Math.random()<.35)part.add(s.x+Math.random()*1.6-.8,Math.random()*1.8,s.y+Math.random()*1.6-.8,K.c,.07)}};
/* porten er landgangen, så den gamle ring af lys tegnes ikke */
if(typeof nedTegn==='function'){const nedSk=nedTegn;nedTegn=function(e,...a){return e.til==='spoegskib'?1:nedSk(e,...a)}}
