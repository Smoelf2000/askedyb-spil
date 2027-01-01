/* DREADKNELL: de tre sværhedsgrader Iron, Blood og Bone.
   Man vælger ved at gå gennem en af tre portaler på pladsen under lejren, sidst på den stille vej (rolig.js). Intet vindue: navnet, sværhedsgraden og hvad den betyder står ved portalen.
   H.grad er 'iron', 'blood' eller 'bone'. En helt uden valg (alle fra før v78) spiller Blood. Valget ligger fast for den helt: det vises under Karakter, men kan ikke ændres. Kun testknappen i hop.js kan skifte.
   Det er noget andet end rejserne i late.js (Første rejse, Mareridt, Askens dom), som lægges oven i. Alle tal står i GRAD.
   liv, skade, fart: fjendernes, ganget på. sent: så stor en del af skaden er væk på de sidste niveauer (GRADR.sent: fra og til), hvor fjenderne ellers vokser fra en helt uden det bedste udstyr. slag: tiden mellem deres slag. loft: så stor en del af heltens liv ét slag højst tager. held, erf: bedre bytte og mere erfaring. mor: flere udvalgte
   flok: flokkenes størrelse. samle: så mange kan højst være vågne om helten på én gang. De andre venter, til der er plads, eller til man går helt hen til dem eller rammer dem. tur: flere eller færre, der må slå på samme tid
   ro: så stor en del af livet kommer igen hvert sekund, når man ikke er ramt i GRADR.ro sekunder, og ingen vågne fjender er nærmere end GRADR.naer. Med roKamp (Iron) er det nok ikke at være ramt
   naade: falder man flere gange samme sted, slår fjenderne så meget mildere dér for hver gang fra den anden, dog aldrig mere end GRADR.naade. På Bone er hjælpen størst pr. fald, for helte med dårligt udstyr faldt ellers tit 40-50 gange i en historie
   helt: en klasse, der har det sværere end de andre på graden, får lidt hjælp dér: skade er det, helten tager, og liv er fjendernes, ganget på. Heksen faldt omkring dobbelt så tit som de andre på Bone (målt med tools/klasser.js), og falkoneren dobbelt så tit i v361. Ridderen og sjælebinderen faldt sjældnere end de andre på Blood og tager derfor lidt mere dér
   boss: {liv, skade, varsel: hvor meget længere varslerne er, pause: hvor meget længere bossen venter mellem angreb, sent og loft: bossens egne i stedet for gradens, så længe kampen er i gang og helten er nærmere end GRADR.bossNaer}
   Målet (1-1-2027) for en ny spiller i en hel historie: Iron 1-2 dødsfald, Blood 4-6, Bone 10-20, og mange af dem ved bosser. Varslerne må ikke gøres kortere, for så kan man ikke længere gå fra alle slag (tools/t-saerslag.js) */
const GRADR={bossNaer:16,sent:[7,24],ro:6,naade:.5,taet:2.6,naer:9};
const GRAD={
  iron:{sug:2,n:'Iron',u:'Nem',d:['Fjender slår mildere','og falder hurtigere'],liv:.65,skade:.42,sent:.5,loft:.3,fart:1,slag:1.15,held:1,erf:1,mor:0,flok:.55,samle:6,tur:-1,ro:.03,roKamp:1,naade:.15,helt:{witch:{skade:.8},falk:{skade:.77}},boss:{liv:.7,skade:2.4,port:.85,varsel:1.3,pause:1.05,sent:.3,loft:.5},c:[.16,.42,1],tx:'#b9d4f2'},
  blood:{n:'Blood',u:'Mellem',d:['Sådan er spillet tænkt'],liv:.75,skade:.52,sent:.55,loft:.35,fart:1,slag:1.05,held:1,erf:1,mor:0,flok:.65,samle:7,tur:0,ro:.02,naade:.12,helt:{witch:{skade:.82},binder:{skade:1.07},falk:{skade:.8},knight:{skade:1.28}},boss:{liv:.75,skade:1.95,port:.85,varsel:1.2,pause:1,sent:.35,loft:.5},c:[1,.07,.05],tx:'#ff7a6a'},
  bone:{sug:2,n:'Bone',u:'Svær',d:['Fjender er langt farligere,','men giver bedre bytte'],liv:.95,skade:.64,sent:.55,loft:.42,fart:1.05,slag:.95,held:1.35,erf:1.15,mor:.05,flok:.8,samle:10,tur:0,ro:.01,naade:.2,helt:{weaver:{skade:.92},knight:{skade:.96},witch:{skade:.77,liv:.9},binder:{skade:1.04},falk:{skade:.74}},boss:{liv:.9,skade:2.1,port:.95,varsel:1.05,pause:.95,sent:.4,loft:.6},c:[.3,1,.5],tx:'#e9efcf'}};
/* hvor hårdt hver boss slår i forhold til de andre, på alle tre grader. Uden dem var Lytteren en mur, og de fleste andre gjorde næsten ingenting. Målt med NY=1 node tools/bosser.js. Herrerne bag dødsportene står her ikke: de er frivillige og lavet til stærke helte, og de slår som før (boss.port i GRAD) */
const BOSSK={boss:1.6,rodkonge:1.6,hald:1.8,krofatter:1.7,solkonge:1.5,moder:1.7,skygge:1.05,demon:.9,stemme:1,ysra:.68,borgmester:1,stenklang:.95,lytter:.5,skipper:.85,urulv:.74,kolos:1,rod:.95,slagge:.72};
const grad=()=>GRAD[H&&!H.laan&&H.grad]||GRAD.blood;
const gradHelt=()=>{const h=grad().helt;return{skade:1,liv:1,...(h&&h[H.cls])}};
/* pladsen: midten og de tre portaler på en bue, så de står side om side på skærmen, med lyset i ryggen */
const GRADP={x:31.5,y:11,r:5.5,v:{iron:-190,blood:-135,bone:-80},syn:8.5,top:{iron:5.1,blood:5.2,bone:5.8},
  ord:'Tre porte. Vælg selv, hvor ondt det skal gøre.'};

/* ---------- Reglerne ---------- */
/* fjendernes liv og fart. Skaden ganges på dér, hvor helten rammes, så fælder, ild og kæmper følger med */
const foeG=foe;foe=(k,x,y,o)=>{const e=foeG(k,x,y,o),g=grad();e.hp=e.max=e.max*g.liv*gradHelt().liv*(e.boss?g.boss.liv:1);e.spd*=g.fart;if(e.boss)e.dmg*=BOSSK[e.k]?g.boss.skade*BOSSK[e.k]:g.boss.port;else e.cdm*=g.slag;return e};
window.gradSug=()=>grad().sug||1;   // Iron og Bone har dobbelt så højt loft over livsdræn (BAL.sug)
/* er kampen mod en boss i gang? Så gælder bossens egne tal for sent og loft, også for dens hjælpere */
const bossKamp=()=>{const b=G&&G.boss;return!!(b&&BOSSK[b.k]&&b.awake&&b.hp>0&&G.p&&dist(b,G.p)<GRADR.bossNaer)};
const gradSkade=()=>{const g=grad(),[a,b]=GRADR.sent;return g.skade*(1-(bossKamp()?g.boss.sent??g.sent:g.sent)*clamp(((G.lv||1)-a)/(b-a),0,1))};
/* H.naade: stedet, man sidst faldt, og hvor mange gange i træk */
const naade=()=>{const q=H.naade,g=grad();return g.naade&&q&&q.s===G.area+G.f?1-Math.min(GRADR.naade,g.naade*(q.n-1)):1};
HOOK.push(t=>{if(t!=='die'||!H||H.laan||G.area==='bane')return;const s=G.area+G.f,q=H.naade;H.naade={s,n:q&&q.s===s?q.n+1:1}});
const hurtG=hurt;hurt=function(d,...a){const p=G.p,h=p.hp;hurtG(d*gradSkade()*gradHelt().skade*naade(),...a);if(p.hp<h)p.ramtT=G.t};
window.slagLoft=()=>bossKamp()&&grad().boss.loft||grad().loft;
window.flokGrad=n=>Math.min(n,Math.max(2,Math.round(n*grad().flok)));
window.gradTur=()=>grad().tur;
window.gradVarsel=()=>grad().boss.varsel;window.gradPause=()=>grad().boss.pause;
/* er der allerede nok vågne om helten, venter resten. De tælles én gang pr. billede */
let taltT=-1,taltG=null,talt=0;
window.traengsel=(e,d)=>{if(d<GRADR.taet)return false;if(G.t!==taltT||G!==taltG){taltT=G.t;taltG=G;talt=0;for(const o of G.foes)if(o.awake&&o.hp>0&&!o.passive&&!o.friend&&!o.boss&&dist(o,G.p)<GRADR.naer)talt++}if(talt>=grad().samle)return true;talt++;return false};
HOOK.push((t,d)=>{const p=G&&G.p;if(t!=='tick'||!p||G.safe||p.dead||!H)return;const r=grad().ro;if(r&&G.t-(p.ramtT??-9)>GRADR.ro&&(grad().roKamp||!vaagne(p,GRADR.naer).length))p.hp=Math.min(S.hp,p.hp+S.hp*r*d)});
const xpG=xpBonus;window.xpBonus=()=>xpG()*grad().erf;
window.flokXp=()=>1/grad().flok;   // når flokkene er mindre, giver hver lille fjende tilsvarende mere, så helten følger med
const modsG=floorMods;window.floorMods=(a,f)=>{const o=modsG(a,f);if(a!=='camp'&&a!=='dag'&&a!=='start')o.mor=(o.mor||0)+grad().mor;return o};
const makeG=makeItem;makeItem=(lv,o={})=>{const h=grad().held;return makeG(lv,h>1&&!G.safe&&o.q===undefined?{...o,luck:(o.luck||1)*h}:o)};
function saetGrad(k){if(!GRAD[k]||!H)return;H.grad=k;persist()}

/* ---------- Pladsen ---------- */
/* kaldes af vejStil i rolig.js */
function gradPlads(){const P=GRADP,E=G.earth,paa=v=>({x:P.x+Math.cos(v*Math.PI/180)*P.r,y:P.y+Math.sin(v*Math.PI/180)*P.r});
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const d=Math.hypot(x+.5-P.x,y+.5-P.y);if(d<7)E[y*N+x]=d<5.9?.04+R()*.12:.05+R()*.45}
  G.gates=Object.keys(P.v).map(k=>({...paa(P.v[k]),til:'camp',op:1,grad:k,n:GRAD[k].n,c:GRAD[k].c}));
  for(const q of G.gates){for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)E[((q.y|0)+j)*N+(q.x|0)+i]=Math.min(E[((q.y|0)+j)*N+(q.x|0)+i],.1);
    G.lights.push({x:q.x+.9,y:q.y+.9,r:3.6,i:q.grad==='iron'?1:.55,c:q.grad==='iron'?'cold':'warm'})}
  return[-162.5,-107.5].map(v=>{const o=P.r+.35,a=v*Math.PI/180;return[Math.floor(P.x+Math.cos(a)*o)+.5,Math.floor(P.y+Math.sin(a)*o)+.5]})}
const vedPorte=()=>iVej()&&G.gates.length>0&&!!G.gates[0].grad&&dist(GRADP,G.p)<GRADP.syn;
const goalG=goal;goal=function(){goalG();if(!iVej()||!G.p)return;if(vedPorte()){G.goal=['De tre porte','Gå gennem Iron, Blood eller Bone'];G.markers=G.gates.map(q=>({x:q.x,y:q.y}))}else G.markers=[{x:GRADP.x,y:GRADP.y}]};
HOOK.push((t,d)=>{if(!H||H.laan||!iVej())return;if(t==='build')G.porte=0;
  if(t!=='tick'||!G.p)return;const v=vedPorte();if(v!==!!G.vedP){G.vedP=v;goal()}
  // Stemmen venter altid, til fortælleren har talt ud. Den siger det i det sidste sving, så den er færdig, når man står foran dem
  if(!G.porte&&!tales.length&&(v||G.p.y<STILV.ord[0]&&G.p.x<STILV.ord[1])){G.porte=1;taleHer('Stemmen','stemme',GRADP.ord)}});
/* Overgangen: helten trækkes ind, portalen blusser op, og skærmen fyldes af dens farve. Først bag den skiftes der til lejren, og så åbner farven sig igen */
const GRADO={ind:.62};
/* man vælger ved at gå gennem åbningen, uden at stå stille. Portalen er smal i dybden og så bred som buen, så den, der går forbi foran den, vælger ikke */
const GRADG={b:1.35,ind:.45,ud:.7},gradDrej=k=>Math.PI/4+({iron:.3,bone:-.3}[k]||0);
const gennemPort=(q,p)=>{const v=gradDrej(q.grad),x=p.x-q.x,y=p.y-q.y,s=x*Math.sin(v)+y*Math.cos(v);return s<GRADG.ind&&s>-GRADG.ud&&Math.abs(x*Math.cos(v)-y*Math.sin(v))<GRADG.b};
function gradSkift(k){let n=document.getElementById('skift');if(!n){if(!k)return;n=document.createElement('div');n.id='skift';document.body.appendChild(n)}if(k)n.className=k;void n.offsetWidth;n.classList.toggle('paa',!!k)}
const gaaG=gaa;gaa=function(q){if(!q.grad)return gaaG(q);if(q.ind)return;q.ind=1;G.gradInd={q,t:0};saetGrad(q.grad);SFX.lvl();shake=Math.max(shake,5);gradSkift(q.grad)};
HOOK.push((t,d)=>{if(t==='enter'){gradSkift();return}const I=t==='tick'&&G.gradInd;if(!I)return;const p=G.p,q=I.q;I.t+=d;const m=1-Math.exp(-d*7);p.x+=(q.x-p.x)*m;p.y+=(q.y-p.y)*m;
  if(I.t<GRADO.ind)return;G.gradInd=null;const g=GRAD[q.grad];gaaG(q);later(.7,()=>toast(g.n,'Sværhedsgrad: '+g.u,g.tx),1)});
/* den, der falder eller går i lejren fra menuen, før valget er taget, begynder på vejen igen */
const goG=go;go=function(a,f){if(a==='camp'&&H&&!H.laan&&H.intro===3&&!H.grad){a='start';f=2}return goG(a,f)};

/* ---------- Teksten ved portalen. Kaldes af overlay i ui.js ---------- */
window.gradTekst=(q,text,f,W)=>{const g=GRAD[q.grad],d=dist(q,G.p);if(d>12)return;const p=GFX.project(q.x,q.y,GRADP.top[q.grad]),a=clamp((12-d)*.5,0,1),naer=G.gates.every(o=>dist(o,G.p)>=d)&&d<7;let[x,y]=p;y=Math.max(y-(naer?16*g.d.length*f:0),34*f);
  text(g.n,x,y,30,g.tx,a,700);text(g.u,x,y+20*f,19,'#fff',a,700);
  if(naer)g.d.forEach((l,i)=>text(l,x,y+(39+i*16)*f,15,'#f0e6d2',clamp((7-d)*1.2,0,1),600))};

/* ---------- Portalerne selv: en ramme af jern, en af sort sten med blod i revnerne og en af knogler ---------- */
window.PORTAL=(()=>{
  if(!window.THREE||!THREE.Group||!GFX.inner)return null;
  const T=THREE;const mat={};const geo={},lavet=new Map();
  // L: [geometri, farve, [ru, metal, glød]]
  const saml=L=>{const p=[],n=[],c=[],m=[];for(const[g0,f,q]of L){const g=g0.index?g0.toNonIndexed():g0,a=g.attributes;for(let i=0;i<a.position.count;i++){p.push(a.position.getX(i),a.position.getY(i),a.position.getZ(i));n.push(a.normal.getX(i),a.normal.getY(i),a.normal.getZ(i));const s=(.88+.24*Math.abs(Math.sin(a.position.getX(i)*9+a.position.getY(i)*7)))*(a.sk?a.sk.getX(i):1);c.push(f[0]*s,f[1]*s,f[2]*s);m.push(q[0],q[1],q[2],0)}}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setAttribute('aMat',new T.BufferAttribute(new Uint8Array(m),4,true));return g};
  let fr=7;const r=(a=0,b=1)=>a+(b-a)*(fr=(fr*16807)%2147483647)/2147483647;
  const kant=(w,h,d)=>{const s=new T.Shape(),b=Math.min(w,h)*.1;s.moveTo(-w/2+b,-h/2+b);s.lineTo(w/2-b,-h/2+b);s.lineTo(w/2-b,h/2-b);s.lineTo(-w/2+b,h/2-b);s.closePath();return new T.ExtrudeGeometry(s,{depth:d-2*b,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:1}).translate(0,0,-d/2+b)};
  const klump=(sx,sy,sz,uro=.16,det=1)=>{const g=new T.IcosahedronGeometry(1,det),a=g.attributes.position,q=[r(0,6),r(0,6)];for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i),z=a.getZ(i),h=1+uro*(Math.sin(x*4+q[0])+Math.sin(y*5+z*3+q[1]));a.setXYZ(i,x*h*sx,y*h*sy,z*h*sz)}g.computeVertexNormals();return g};
  // et rør, der bliver tyndere, langs en kurve
  const roer=(pt,r0,r1,seg=18,rad=8,led=0)=>{const k=new T.CatmullRomCurve3(pt.map(q=>new T.Vector3(...q))),g=new T.TubeGeometry(k,seg,1,rad,false),a=g.attributes.position;for(let i=0;i<=seg;i++){const t=i/seg,c=k.getPointAt(t),w=(r0+(r1-r0)*t)*(1+led*Math.pow(Math.abs(Math.cos(t*Math.PI*5)),6));for(let j=0;j<=rad;j++){const o=i*(rad+1)+j;a.setXYZ(o,c.x+(a.getX(o)-c.x)*w,c.y+(a.getY(o)-c.y)*w,c.z+(a.getZ(o)-c.z)*w)}}g.computeVertexNormals();return g};
  // punkter på buen omkring åbningen. t fra 0 (venstre fod) til 1 (højre fod)
  const A=1.2,B=1.35,Y=1.55,bue=(t,ud=0)=>{const lod=.27;if(t<lod){const k=t/lod;return[-A-ud,Y*k,Math.PI/2]}if(t>1-lod){const k=(1-t)/lod;return[A+ud,Y*k,-Math.PI/2]}const v=Math.PI*(1-(t-lod)/(1-2*lod));return[Math.cos(v)*(A+ud),Y+Math.sin(v)*(B+ud),v-Math.PI/2]};
  // et kranie formet af én kugle: øjenhuler, næse, kindben og kæbe er trykket ind eller ud. Farven bliver mørk i hullerne
  const kranie=(st,taender)=>{const g=new T.SphereGeometry(1,44,32),p=g.attributes.position,f=new Float32Array(p.count),e=(x,y,z,a,b,c,w)=>{const l=Math.hypot(a,b,c),d=Math.hypot(x-a/l,y-b/l,z-c/l)/w;return Math.exp(-d*d)},bl=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};
    for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),q=Math.abs(x),oje=e(q,y,z,.4,-.02,.9,.2),nas=e(q*1.25,y*.8,z,0,-.3,.92,.11);
      const h=1-.42*oje-.24*nas+.1*e(q,y,z,.42,.3,.85,.22)+.17*e(q,y,z,.7,-.32,.65,.2)-.14*e(q,y,z,.95,.02,.3,.3)+.16*e(x,y,z,0,-.62,.8,.3)-.12*e(q,y,z,.75,-.7,.45,.3),smal=1-.36*bl(-.15,-.85,y);
      p.setXYZ(i,x*h*.8*smal*st,(y*h*.92)*st,z*h*.98*(1-.3*bl(-.2,-.9,y)*(z<0?1:0))*st);f[i]=1-.93*Math.min(1,oje*1.5+nas*1.6)-.25*bl(-.3,-.7,y)}
    g.computeVertexNormals();g.setAttribute('sk',new T.BufferAttribute(f,1));if(!taender)return g;
    // tandrækken sidder på som små runde tænder
    const L=[g.toNonIndexed()];for(let i=-3;i<=3;i++){const t=new T.SphereGeometry(1,7,6).scale(.062,.13,.055).translate(i*.095*st/.74,-.78*st,(.66-i*i*.018)*st).toNonIndexed();t.setAttribute('sk',new T.BufferAttribute(new Float32Array(t.attributes.position.count).fill(1.25),1));L.push(t)}
    const o=new T.BufferGeometry();for(const[k,n]of[['position',3],['normal',3],['sk',1]]){const d=[];for(const x of L)for(const v of x.attributes[k].array)d.push(v);o.setAttribute(k,new T.Float32BufferAttribute(d,n))}return o};
  const STEN=[235,0,0],byg={
    // jern: firkantet og boltet, med spidser, et halvt hævet faldgitter og kæder ned til jorden
    iron(){const a=[.11,.12,.14],b=[.19,.21,.24],j=[95,225,0],k=[70,235,0],gl=[60,0,170],L=[[kant(3.7,.24,1.3).translate(0,.1,0),[.13,.13,.14],STEN],[kant(3,.2,.9).translate(0,.08,.85),[.15,.15,.16],STEN]];
      for(const s of[-1,1]){L.push([kant(.62,1.75,.72).translate(s*1.52,1,0),a,j],[kant(.8,.26,.9).translate(s*1.52,.3,0),b,k],[kant(.8,.2,.9).translate(s*1.52,1.8,0),b,k],[kant(.2,1.1,.1).translate(s*1.52,1.05,.38),b,k]);
        for(const y of[.55,1.05,1.55])for(const x of[-.2,.2])L.push([new T.SphereGeometry(.055,6,5).translate(s*1.52+x,y,.38),b,k]);
        L.push([new T.ConeGeometry(.19,1.15,4).rotateY(Math.PI/4).rotateZ(-s*.5).translate(s*2,2.3,0),b,k])}
      const n=9;for(let i=0;i<n;i++){const v=Math.PI*(1-(i+.5)/n),x=Math.cos(v)*(A+.32),y=Y+.3+Math.sin(v)*(B+.2),w=v-Math.PI/2;L.push([kant(.56,.56,i%2?.62:.74).rotateZ(w).translate(x,y,0),i%2?a:b,i%2?j:k],[new T.SphereGeometry(.07,6,5).translate(x,y,.4),b,k]);if(i%2===0)L.push([new T.ConeGeometry(.14,i===4?1.35:.7,4).translate(0,i===4?.85:.55,0).rotateZ(w).translate(x,y,0),b,k])}
      // faldgitteret: fem stænger med spids forneden og en tværstang
      for(let i=-2;i<=2;i++){const x=i*.42,top=Y+.3+Math.sqrt(Math.max(0,1-(x/A)**2))*B*.9,bund=2.02+Math.abs(i)*.06;L.push([new T.BoxGeometry(.09,top-bund,.09).translate(x,(top+bund)/2,.16),b,k],[new T.ConeGeometry(.085,.26,4).rotateX(Math.PI).translate(x,bund-.12,.16),b,k])}
      L.push([kant(2.1,.1,.1).translate(0,2.42,.2),a,k]);
      // kæderne: fra buens skulder ned til en ring i jorden. Hvert led følger kæden, og hvert andet er drejet en kvart omgang
      for(const s of[-1,1]){const K=new T.CatmullRomCurve3([[1.25,2.75,.45],[1.7,1.75,.72],[2.15,.85,.95],[2.6,.12,1.1]].map(q=>new T.Vector3(q[0]*s,q[1],q[2]))),n=17,op=new T.Vector3(0,0,1);for(let i=0;i<n;i++){const t=(i+.5)/n,c=K.getPointAt(t),d=K.getTangentAt(t),M=new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(op,d));L.push([new T.TorusGeometry(.085,.03,5,8).scale(.72,1.25,1).rotateX(Math.PI/2).rotateZ(i%2*Math.PI/2).applyMatrix4(M).translate(c.x,c.y,c.z),b,k])}
        L.push([kant(.42,.16,.42).translate(s*2.62,.06,1.12),a,j],[new T.SphereGeometry(.13,8,6).translate(s*1.25,2.78,.42),b,k])}
      L.push([new T.TorusGeometry(1,.035,5,30,Math.PI).scale(A+.03,B+.04,1).translate(0,Y+.02,.3),GRAD.iron.c,gl]);for(const s of[-1,1])L.push([new T.BoxGeometry(.05,1.35,.05).translate(s*(A+.02),.88,.3),GRAD.iron.c,gl]);return L},
    // blod: tre sorte rødder, der snor sig om hinanden, torne, der krummer udad, og årer af blod imellem
    blood(){const a=[.05,.03,.034],b=[.095,.045,.048],m=[85,40,0],gl=[50,0,235],vaad=[.13,.004,.006],L=[[klump(2.15,.2,1,.1,2).translate(0,0,0),a,STEN]];
      const snor=(fase,rad,om,z=0)=>{const P=[];for(let i=0;i<=30;i++){const t=i/30,[x,y]=bue(t,.34+Math.cos(t*om+fase)*rad);P.push([x,Math.max(y,-.1),z+Math.sin(t*om+fase)*rad])}return P};
      for(let i=0;i<3;i++)L.push([roer(snor(i*2.094,.19,15),.2,.17,72,8,.12),i===1?b:a,m]);
      for(let i=0;i<2;i++)L.push([roer(snor(1.05+i*3.14,.265,15),.035,.035,80,6),[.75,.015,.01],[50,0,120]]);
      // torne hele vejen rundt, størst foroven
      for(let i=0;i<17;i++){const t=.05+.9*(i+.5)/17,[x,y,v]=bue(t,.5),h=1-Math.abs(t-.5)*1.3,l=(.45+h*.65)*(i%2?1:.62)*(i===8?1.5:1),nx=Math.cos(v+Math.PI/2),ny=Math.sin(v+Math.PI/2),s=x<0?-1:1,z=i%3*.14-.14;L.push([roer([[x,y,z],[x+nx*l*.5,y+ny*l*.5,z+.03],[x+nx*l*.85+s*.02,y+ny*l*.9+l*.18,z+.1],[x+nx*l*.95,y+ny*l+l*.42,z+.2]],.15,.012,9,6),i%2?b:a,m])}
      // rødder ud over jorden, og den våde pøl foran
      for(const s of[-1,1])for(let i=0;i<4;i++){const v=[-.75,-.2,.35,.95][i],l=r(.75,1.15),x=s*1.5,c=Math.cos(v)*s,z=Math.sin(v);L.push([roer([[x,.42,z*.15],[x+c*l*.4,.22,z*l*.45],[x+c*l*.75,.13,z*l*.8+.08],[x+c*l*1.15,-.03,z*l*1.1]],.17,.03,10,7,.15),i%2?a:b,m])}
      for(const[x,z,q]of[[0,.95,.85],[-.75,1.25,.36],[.7,1.3,.45],[.2,1.65,.3]])L.push([new T.SphereGeometry(1,18,6).scale(q*1.15,.035,q*.55).translate(x,.2-z*.09,z),vaad,[8,60,12]]);
      // blod, der hænger i dråber fra buen
      for(const[t,l]of[[.36,.42],[.44,.75],[.53,.5],[.61,.85],[.68,.34]]){const[x,y]=bue(t,.16);L.push([roer([[x,y,.24],[x,y-l*.5,.25],[x,y-l*.92,.25],[x,y-l,.25]],.022,.012,6,5),[.3,.006,.008],[15,0,60]],[new T.SphereGeometry(.036,8,6).scale(1,1.7,1).translate(x,y-l,.25),[.4,.008,.01],[15,0,70]])}
      return L},
    // knogler: et gab. To stødtænder danner buen, hugtænder peger indad, ribben står udenom, og et kranium holder øje
    bone(){const a=[.5,.46,.36],b=[.33,.29,.215],m=[150,0,0],L=[[klump(2.15,.2,.95,.12,2).translate(0,.02,0),[.085,.085,.075],STEN]];
      for(const s of[-1,1]){L.push([roer([[s*1.45,-.1,.05*s],[s*1.72,.9,.06*s],[s*1.62,2,.08*s],[s*1.02,2.95,.12*s],[-s*.05,3.42,.16*s],[-s*.85,3.85,.2*s]],.31,.03,40,10,.12),a,m]);
        for(let i=0;i<4;i++){const y=.45+i*.55,l=1.15-i*.12;L.push([roer([[s*(1.68-i*.02-(i===3?.12:0)),y,-.1],[s*2.2,y+.2,-.05],[s*2.38,y+.25+l*.6,.12],[s*(2.04-i*.05),y+.3+l,.3]],.12,.018,14,8),i%2?a:b,m])}
        L.push([kranie(.4,0).rotateY(-s*.35).translate(s*1.62,.42,.62),b,m]);
        L.push([roer([[s*2.1,.1,.5],[s*2.4,.16,.72],[s*2.75,.08,.8]],.075,.06,8,7,.5),a,m],[roer([[s*.95,.24,.86],[s*1.2,.3,1],[s*1.5,.12,1.12]],.07,.055,8,7,.5),b,m])}
      for(let i=0;i<11;i++){const t=.17+.66*(i+.5)/11,[x,y,v]=bue(t,.22),l=(i%2?.34:.52)*(i===5?.7:1),nx=-Math.cos(v+Math.PI/2),ny=-Math.sin(v+Math.PI/2);L.push([roer([[x,y,.05],[x+nx*l*.55,y+ny*l*.5,.16],[x+nx*l,y+ny*l-.08,.13]],.1,.01,8,7),i%2?b:a,m])}
      const op=g=>g.rotateX(-.42).translate(0,3.72,.45);
      L.push([op(kranie(.7,1)),a,m]);
      for(const s of[-1,1])L.push([op(roer([[s*.46,.34,-.05],[s*.92,.5,-.1],[s*1.2,1,.02],[s*1,1.5,.25]],.17,.015,16,9,.08)),b,m],[op(new T.SphereGeometry(.05,8,6).translate(s*.225,.0,.44)),GRAD.bone.c,[60,0,255]]);
      return L}};
  /* fladen i midten: noget, der drejer langsomt indad. Hver har sin egen bevægelse */
  const flade=(k,i)=>new T.ShaderMaterial({uniforms:{uT:GFX.inner.U.uT,uFx:GFX.inner.U.uFx,uC:{value:new T.Vector3(...GRAD[k].c)},uK:{value:0}},transparent:true,depthWrite:false,side:T.DoubleSide,defines:{ART:i},
    vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec2 vU;uniform sampler2D uFx;uniform float uT,uK;uniform vec3 uC;float ns(vec2 p){return texture2D(uFx,p).b;}
      mat2 dr(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
      // hvirvel uden sammenføjning: mønstret drejes mere, jo tættere på midten, og to lag, der krymper, afløser hinanden
      float hv(vec2 u,float sn,float sk,float fart){float d=length(u),r=0.;for(int i=0;i<2;i++){float h=fract(uT*fart+float(i)*.5);r+=ns(dr(sn*exp(-d*1.6)+uT*.12)*u*sk*(.55+h*.9)+float(i)*.37)*(1.-abs(2.*h-1.));}return r;}
      void main(){vec2 u=vU;float d=length(vec2(u.x,u.y<0.?u.y*.62:u.y)),t=uT,kant=smoothstep(.4,1.,d),mid=smoothstep(.8,0.,d);vec3 c;
      #if ART==0
        // koldt og dybt: spiralarme om et mørkt øje, med gnister af lys
        float q=hv(u,5.,.42,.09),q2=hv(u*1.7+.3,7.,.5,.13),f=smoothstep(.4,.72,q*.7+q2*.36),g=smoothstep(.62,.8,q2);
        c=uC*uC*.05+uC*f*(.14+.62*kant)+uC*pow(kant,3.)*.42+vec3(.55,.8,1.)*(pow(f,4.)*.5*(.15+kant)+g*.22);c*=mix(1.,.3,smoothstep(.42,.02,d)*(1.-min(uK,1.)));
      #elif ART==1
        // et tykt tæppe af blod, der løber ned. Lyset ligger som våde striber på kanten af hver strøm
        float w=ns(u*vec2(.3,.12)+vec2(0.,t*.02)),e=.012;vec2 k=vec2(u.x*.62+w*.22,u.y*.1+t*.045);
        float h=ns(k)*.65+ns(k*vec2(2.3,1.6)+.4)*.35,hx=ns(k+vec2(e,0.))*.65+ns((k+vec2(e,0.))*vec2(2.3,1.6)+.4)*.35,n=(h-hx)*9.;
        float vaad=pow(clamp(n*.9+.12,0.,1.),2.2),f=smoothstep(.36,.7,h);
        c=vec3(.05,.001,.003)+vec3(.62,.012,.012)*f*(.35+.65*kant)+vec3(1.,.2,.14)*vaad*.75+uC*pow(kant,4.)*.35;c*=mix(1.,.5,mid*(1.-min(uK,1.)));
      #else
        // dødslys: tåge, der stiger op som blege flammer
        float w=ns(u*.3+vec2(t*.02,-t*.05)),q=ns(vec2(u.x*.5+(w-.5)*.35,u.y*.24-t*.075)),q2=ns(vec2(u.x*1.05-(w-.5)*.5,u.y*.42-t*.13)),f=smoothstep(.38,.74,q*.68+q2*.38);
        float bund=smoothstep(.9,-1.,u.y);c=vec3(.004,.03,.02)+uC*f*(.1+.38*kant+.3*bund)+vec3(.75,1.,.7)*pow(f,3.)*(.14+.34*bund)+uC*pow(kant,4.)*.3;
      #endif
      c+=uC*uK*(.1+.25*mid)+vec3(1.)*max(uK-1.,0.)*.5*mid;
      float a=smoothstep(1.03,.95,d)*.97;if(!(dot(c,vec3(1.))<1e3))c=uC;gl_FragColor=vec4(min(c,vec3(3.)),a);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`});
  const aabning=(()=>{const p=[0,0,.0],u=[0,0],ix=[],n=48;for(let i=0;i<=n;i++){const[x,y]=bue(i/n,.12);p.push(x,Math.max(y,.05),0);u.push(x/(A+.12),(y-Y)/(y>Y?B+.12:Y*.62+.0))}p[1]=Y;for(let i=1;i<=n;i++)ix.push(0,i,i+1);ix.push(0,n+1,1);const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(ix);return g})();
  /* mærket på jorden foran portalen: tandhjul, årer eller tænder, tegnet som lys på stenene */
  const maerke=(k,i)=>new T.ShaderMaterial({uniforms:{uT:GFX.inner.U.uT,uFx:GFX.inner.U.uFx,uC:{value:new T.Vector3(...GRAD[k].c)},uK:{value:0}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,defines:{ART:i},
    vertexShader:'varying vec2 vU;void main(){vU=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec2 vU;uniform sampler2D uFx;uniform float uT,uK;uniform vec3 uC;float str(float x,float b){return smoothstep(b+.02,b,abs(x));}
      void main(){vec2 u=vU;float d=length(u),an=atan(u.y,u.x),n=texture2D(uFx,u*.35).b,l=0.;
      #if ART==0
        float g=smoothstep(-.3,.3,sin(an*12.+uT*.25));l=str(d-(.8+.07*g),.012)+str(d-.58,.008)+str(d-.69,.03)*step(.55,sin(an*24.-uT*.25))*.7;
      #elif ART==1
        float v=texture2D(uFx,u*.16+.11).b+texture2D(uFx,u*.4+.5).b*.35;l=str(v-.66,.012)*smoothstep(.95,.5,d)*1.2+str(d-.8-(n-.5)*.22,.014);
      #else
        float g=abs(fract(an/6.28318*14.+uT*.01)-.5)*2.;l=str(d-.86,.011)+str(d-(.82-.2*g),.014)*.9+str(d-.5,.007);
      #endif
      float puls=.8+.2*sin(uT*1.6);l=l*(.35+n*.75)*puls*(1.+uK)+smoothstep(1.,.1,d)*.13*(1.+uK);gl_FragColor=vec4(uC*l*smoothstep(1.,.9,d)*.75,1.);
      #include <colorspace_fragment>
      }`});
  function lav(q){const k=q.grad,g=new T.Group();if(!geo[k]){fr=k.length*977+13;geo[k]=saml(byg[k]())}const ma=mat.m||(mat.m=GFX.inner.charMat([.05,.05,.07],{cut:1,abyss:1}));
    const m=new T.Mesh(geo[k],ma);m.castShadow=m.receiveShadow=true;const f=new T.Mesh(aabning,flade(k,['iron','blood','bone'].indexOf(k)));f.renderOrder=3;const n=new T.Mesh(new T.PlaneGeometry(3.7,3.7).rotateX(-Math.PI/2).translate(0,.035,1.75),maerke(k,['iron','blood','bone'].indexOf(k)));n.renderOrder=2;n.material.uniforms.uK=f.material.uniforms.uK;g.n=n;g.add(m,f,n);g.position.set(q.x,0,q.y);
    // de ser mod kameraet og drejer en smule ind mod pladsen
    g.rotation.y=gradDrej(k);g.f=f;return g}
  return{tegn(G,dt){const vil=G.area==='start'&&G.gates?G.gates.filter(q=>q.grad):[];for(const[q,g]of lavet)if(!vil.includes(q)){g.f.material.dispose();g.n.material.dispose();g.n.geometry.dispose();GFX.inner.scene.remove(g);lavet.delete(q)}
    for(const q of vil){let g=lavet.get(q);if(!g){g=lav(q);GFX.inner.scene.add(g);lavet.set(q,g);g.updateMatrixWorld(true)}const u=g.f.material.uniforms.uK,m=q.ind?3:clamp(1.7-dist(q,G.p)*.5,0,1);u.value+=(m-u.value)*(1-Math.exp(-(dt||0)*5))}},byg,saml}})();
if(window.PORTAL){const f=GFX.frame;let k=0;GFX.frame=(g,dt,o={})=>{PORTAL.tegn(g,dt);
  // på pladsen trækker kameraet sig lidt tilbage og op mod portalerne, så alle tre og deres tekst kan ses
  const vil=G===g&&G.p&&G.mode!=='title'&&vedPorte()?1:0;k=vil||iVej()?k+(vil-k)*(1-Math.exp(-dt*2.4)):0;const ind=g.gradInd?Math.min(1,g.gradInd.t/GRADO.ind):0;if(k>.002&&!o.film){const p=g.p,x=o.fx??p.x,y=o.fz??p.y;o={...o,zoom:(o.zoom||1)*(1-.2*k)*(1+.16*ind*ind),fx:x+(GRADP.x-4.6-x)*.52*k,fz:y+(GRADP.y-4.6-y)*.52*k}}
  return f(g,dt,o)}}
