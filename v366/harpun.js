/* DREADKNELL: Harpunjægeren, den første helt til del 2. Endnu kun til at prøve: helten findes kun som testhelt, kan ikke vælges under Ny helt og bliver aldrig gemt.
   Alt om helten ligger i denne ene fil og lægger sig uden om resten: data, regler, tegning, våbnet og testknappen. Intet andet i spillet kender den. `python3 tools/app.py` fjerner filen og dens tekster fra begge iPhone-udgaver (--ios og --butik), og tools/t-harpun.js prøver det.
   Klassen, forsvaret og vejene er registreret, så de ikke står på listerne (hjReg), og så kan bytte, Ny helt og de andre prøver ikke få øje på den.
   Det nye greb er at flytte fjender: hjTraek trækker en fjende hen til et sted. Bosser og kæmper kan ikke flyttes og tager mere skade i stedet. Tallene står i HJT og på evnerne.
   Figuren og ikonerne er lånt, til de rigtige bliver lavet. Våbnet, kæden, ankeret og hvalen er bygget her af simple former. */
'use strict';
const HJT={fart:20,tung:.55,stop:1.15,tid:.8,ro:.45,boss:1.3,kast:27,hjem:32,naer:.55};   // fart i trækket, hvor stor en del af vejen de tunge flytter sig, hvor tæt på de ender, længste tid, sekunder uden slag bagefter, mere skade mod det, der ikke kan flyttes, harpunens fart ud og hjem, og hvor tæt på den rammer
const HAVC=[.12,.72,.85],SKUMC=[.75,.95,1],DYBC=[.05,.4,.55],RODC=[1,.12,.18],STAALC=[.62,.76,.88];
const hjReg=(o,k,v)=>Object.defineProperty(o,k,{value:v,enumerable:false,configurable:true,writable:true}),erHj=()=>!!H&&H.cls==='harpun';

/* ---------- Data ---------- */
hjReg(CLS,'harpun',{n:'Harpunjæger',look:'harpun',d:'Kaster harpunen, trækker fjenderne hen til sig og svinger sig selv hen til dem, der ikke kan flyttes.',col:'#5fd6e6',fxc:HAVC,lc:0x38c4dc,main:'str',base:{str:17,dex:14,vit:13,ene:10},hp:86,hpl:11,leech:1.5,tough:.9,mp:54,mpl:3.4,
  // de to første stød er smalle og går igennem dem, der står på række. Det tredje rammer alle foran (BAL.slag lægger lidt til)
  atk:{t:.47,reach:2.3,get arc(){return typeof G!=='undefined'&&G.p&&G.p.ch===2?.95:.3},mul:1.32},wp:'harpoon',
  br:['Harpunen','Kæden','Havet'],sk:[
  {id:'harpkast',b:0,t:0,n:'Harpunkast',ic:'spyd',cost:10,cd:2.4,use:'harpkast',sigt:1,range:8,fang:1,mul:2,d:'Kast harpunen. Den første, den rammer, bliver trukket hen til dig. Bosser står fast og tager mere skade i stedet.',valg:[
    {n:'Fire på linen',d:'Harpunen går videre og trækker op til fire fjender med hjem.',m:{fang:4,mul:1.5}},
    {n:'Tungt træk',d:'Den, der bliver trukket ind, slår alle omkring dig omkuld.',m:{brag:1.1,r:2.2}}]},
  {id:'entring',b:1,t:1,n:'Entring',ic:'spring',cost:12,cd:5,use:'entring',sigt:1,range:7.5,r:2,mul:2.1,stun:.5,d:'Sæt harpunen fast, og sving dig hen til fjenden. Alle, hvor du lander, bliver ramt.',valg:[
    {n:'Fra dæk til dæk',d:'Du kan svinge dig tre gange i træk.',m:{gange:3,mul:1.7}},
    {n:'Ryd dækket',d:'Når du lander, bliver alle slynget væk, og du tager mindre skade i tre sekunder.',m:{skub:1,r:2.6,mul:2.4}}]},
  {id:'kaedesving',b:1,t:0,n:'Kædesving',ic:'spin',cost:12,cd:3.6,use:'kaedesving',r:3,omg:1,mul:1.9,d:'Sving harpunen i kæden hele vejen rundt om dig.',valg:[
    {n:'Malstrøm',d:'Alle, kæden rammer, bliver trukket helt ind til dig.',m:{ind:1,r:3.8,mul:1.7}},
    {n:'Lang kæde',d:'Kæden når længere ud og går rundt to gange.',m:{omg:2,r:3.9,mul:1.35}}]},
  {id:'gennemstik',b:0,t:1,n:'Gennemstik',ic:'gennem',cost:13,cd:3.2,use:'gennemstik',sigt:1,range:4.4,r:.75,mul:3.1,d:'Et langt stød, der går gennem alle på række.',valg:[
    {n:'Naglet fast',d:'De, der bliver ramt, sidder fast et øjeblik.',m:{stun:1.5}},
    {n:'Gennembrud',d:'Du følger selv med stødet og kommer ud på den anden side.',m:{frem:1,range:5.6,mul:2.9}}]},
  {id:'modhager',b:0,t:2,n:'Modhager',ic:'blade',p:{ed:8},d:'+8 % skade pr. rang.'},
  {id:'hvalfang',b:0,t:3,n:'Hvalfangeren',ic:'eye',cost:26,cd:9,use:'hvalfang',sigt:1,range:9,mul:7,fuld:.6,dur:5,riv:.45,d:'Et enkelt, tungt kast. Jo mere liv fjenden har tilbage, jo hårdere rammer det. Linen bliver siddende og river i såret.',valg:[
    {n:'Slæbelinen',d:'Fjenden kan ikke komme væk fra dig, så længe linen sidder, og den river dobbelt så hårdt.',m:{holdt:1,riv:.9}},
    {n:'Fangstens ret',d:'Fælder du fjenden, mens linen sidder, er kastet klar igen, og du heles.',m:{ret:.12}}]},
  {id:'arme',b:1,t:2,n:'Stærke arme',ic:'hand',p:{ed:4,cdm:8},d:'+4 % skade og +8 % kritisk skade pr. rang.'},
  {id:'anker',b:1,t:3,n:'Ankerslag',ic:'bash',cost:28,cd:9,use:'anker',sigt:1,at:1,range:6,r:2.7,mul:5,stun:1,d:'Et anker falder ned. Det trækker fjenderne ind under sig, før det rammer.',valg:[
    {n:'For anker',d:'Ankeret bliver stående i fire sekunder og holder fjenderne fast i kæder.',m:{bliv:4,mul:4.6}},
    {n:'Hiv op',d:'Du river ankeret hjem til dig, og alle på vejen kommer med.',m:{hiv:.6}}]},
  {id:'boelge',b:2,t:0,n:'Bølgebrud',ic:'nova',cost:12,cd:4,use:'boelge',sigt:1,range:6.5,r:1.5,mul:2,slow:1.6,c:[.2,.75,1],d:'En bølge ruller frem, skubber fjenderne foran sig og gør dem langsomme.',valg:[
    {n:'Tre dønninger',d:'Tre bølger efter hinanden.',m:{bolger:3,mul:.95}},
    {n:'Tilbageløb',d:'Bølgen løber tilbage og tager fjenderne med hen til dig.',m:{tilbage:.7,mul:1.7}}]},
  {id:'soeben',b:2,t:1,n:'Søben',ic:'boot',p:{ms:2,as:3},d:'+2 % fart og +3 % angrebsfart pr. rang.'},
  {id:'salthud',b:2,t:2,n:'Saltet hud',ic:'heart',p:{hpp:5,arm:5},d:'+5 % liv og +5 rustning pr. rang.'},
  {id:'blodvand',b:2,t:3,n:'Blod i vandet',ic:'drop',cost:24,cd:11,use:'blodvand',sigt:1,at:1,range:6.5,r:3,dur:6,hver:.7,bid:1,mul:2.3,c:[1,.12,.18],d:'Vandet farves rødt, og hajerne kommer. I seks sekunder bider de i fjenderne i blodet.',valg:[
    {n:'Flere finner',d:'To hajer bider på samme tid.',m:{bid:2,mul:1.9}},
    {n:'Rødt hav',d:'Blodet følger med dig, og hvert bid heler dig lidt.',m:{foelg:1,heler:.012,mul:1.9}}]}]});
hjReg(BASES,'harpoon',[['Rusten harpun','harpun0',7.5],['Hvalharpun','harpun1',8.5],['Dybets harpun','harpun2',9.5]]);
hjReg(GUARD,'harpun',{n:'Stram line',ic:'cross',t:.5,fine:.18,cd:5,ok:1.6,cut:.95,mul:1,r:1.9,push:.2,hug:1.8,d:'Hold linen stram foran dig. Den, der slår, bliver rykket omkuld og trukket helt hen til dig, også skytter.'});
hjReg(ULT,'harpun',{n:'Dybets kæber',ic:'drop',lv:3,use:'kaeber',r:5,suger:7,tik:.35,mul:8.5,slut:4.5,d:'Et hvirvlende dyb åbner sig under fjenderne og trækker dem ind mod midten. Så smækker kæberne sammen, to gange.'});
hjReg(VEJE,'harpun',[
  {id:'hvaldraeber',n:'Hvaldræber',col:'#dfeef4',ord:'Få, tunge stød mod de største',d:'Gå efter den største først. Dine stød er bedst mod bosser og fjender med meget liv.',
    pas:{n:'Storvildt',ic:'eye',d:'Du gør 12 % mere skade mod bosser og tunge fjender, og op til 15 % mere mod dem, der har meget liv tilbage.',mod:.12,fuld:.15,klip:{liv:14,n:4,ekstra:[['Skade mod store fjender',100,112,'%']]}},
    ev:{ic:'eye',cost:30,cd:8,use:'hjertestik',sigt:1,range:5,naar:5,r:.7,mul:17,boss:1.3,stun:1.4,vent:.3,c:[.8,.95,1],n:'Hjertestik',d:'Du samler alle kræfter i ét stød. Det rammer kun den første, men endnu hårdere, hvis det er en boss eller en tung fjende.'},
    ult:{n:'Den hvide hval',ic:'drop',lv:3,use:'hvaldraeber',dur:8,every:1.3,r:3.1,mul:7,slut:9,slutR:4.6,vaern:.35,d:'Den hvide hval følger dig i otte sekunder. Den bryder op af jorden dér, hvor der er flest fjender.'}},
  {id:'soeroever',n:'Sørøver',col:'#2fd0b0',ord:'Fart og kæder midt i flokken',d:'Træk hele flokken ind, og bliv i bevægelse. Jo flere du får fat i, jo hurtigere bliver du.',
    pas:{n:'Medvind',ic:'wind',d:'Hver fjende, du trækker til dig, giver 4 % hurtigere slag og 2 % mere fart i fire sekunder, op til otte gange.',as:4,ms:2,max:8,tid:4,klip:{slags:'evne',brug:'harpkast',liv:14,n:6,d:3.4,m:'Skade i klippet',ekstra:[['Angrebsfart, otte gange',100,132,'%']]}},
    ev:{ic:'spin',cost:30,cd:9,use:'entrehager',r:7.5,num:8,mul:2.8,slag:3.6,slagR:2.6,c:[.2,.9,.75],n:'Entrehager',d:'Otte hager flyver ud på én gang og trækker fjenderne ind til dig. Så slår du dem alle.'},
    ult:{n:'Storm om bord',ic:'spin',lv:3,use:'soeroever',dur:8,every:.42,r:3.4,mul:1.7,hager:2,naar:7.5,slut:6,slutR:4.4,vaern:.4,fart:30,d:'Kæden går rundt om dig i otte sekunder, mens du løber hurtigere. Hagerne bliver ved med at trække nye fjender ind.'}}]);
Object.assign(BEGGE,{
  harpkast:{d:'Harpunen trækker op til fire fjender med hjem, og hver af dem slår alle omkring dig omkuld.',m:{mul:1.35,brag:.9}},
  entring:{d:'Du kan svinge dig tre gange i træk, og hver gang bliver alle slynget væk.',m:{mul:1.9}},
  kaedesving:{d:'Den lange kæde går rundt to gange og trækker alle ind til dig.',m:{mul:1.3}},
  gennemstik:{d:'Du følger med stødet, og de, der bliver ramt, sidder fast.'},
  hvalfang:{d:'Fjenden kan ikke komme væk, og fælder du den, er kastet klar igen.'},
  anker:{d:'Ankeret holder fjenderne fast, og til sidst river du det hjem med dem alle.'},
  boelge:{d:'Tre bølger, og hver af dem løber tilbage med fjenderne.',m:{mul:.85}},
  blodvand:{d:'Blodet følger med dig, og to hajer bider på samme tid.',m:{mul:1.9}}});
/* fire legendariske ting. De falder kun til den, der har evnen (powOk i game.js) */
Object.assign(POW,{dobbeltkrog:'Har du trukket en fjende ind, flyver harpunen selv ud efter den næste.',entrebrag:'Når du lander, trækker linen alle i nærheden med hen til dig.',blodhaj:'Dør en fjende i blodet, bider hajen straks igen.',toankre:'Der falder et anker mere lige bagefter.'});
Object.assign(POWSK,{dobbeltkrog:'harpkast',entrebrag:'entring',blodhaj:'blodvand',toankre:'anker'});
UNI.push({k:'w',c:'harpoon',n:'Den, der aldrig slipper',s:{dmg:8,ed:34,as:8,str:7},pw:'dobbeltkrog',lv:6},{k:'b',n:'Støvler fra det døde skib',s:{arm:15,ms:12,cdr:6,hp:30},pw:'entrebrag',lv:4},{k:'m',n:'Hajtand på en snor',s:{ed:18,leech:2,hp:35},pw:'blodhaj',lv:10},{k:'a',n:'Kaptajnens frakke',s:{arm:44,hp:60,str:8},pw:'toankre',lv:10});

/* ---------- At trække ---------- */
const hjKan=e=>!(e.boss||e.kz||e.ejer||e.friend||e.born>0||e.hp<=0);
/* trækker e hen til helten eller til o.til. o.stop er, hvor tæt på den ender, og o.ved kaldes, når den er fremme. Svarer false, når den ikke kan flyttes */
function hjTraek(e,o={}){if(!hjKan(e))return false;const t=o.til||G.p,d=dist(e,t),stop=(o.stop??HJT.stop)+(o.til?0:e.T.r);
  e.hjT={til:o.til||null,stop,v:o.v||HJT.fart,t:HJT.tid,rest:e.T.heavy?Math.max(0,d-stop)*HJT.tung:99,ved:o.ved,line:o.line!==0};e.stun=Math.max(e.stun,.3);e.wind=0;e.tele=0;e.kx=e.ky=0;
  if(!o.til)medvind();return true}
function traekTid(e,d){const T=e.hjT,t=T.til||G.p,l=dist(e,t),x=e.x,y=e.y;T.t-=d;const v=Math.min(T.v*d,Math.max(0,l-T.stop),T.rest);
  if(v>0){const n=Math.ceil(v/.25);for(let i=0;i<n;i++)step(e,(t.x-x)/l*v/n,(t.y-y)/l*v/n,Math.min(.3,e.T.r),e.T.fly);T.rest-=v}
  e.kx=e.ky=0;e.frz=0;e.stun=Math.max(e.stun,.12);const gik=Math.hypot(e.x-x,e.y-y);
  if(v<=.001||T.t<=0||gik<v*.2){e.hjT=null;e.stun=Math.max(e.stun,HJT.ro*(e.el||e.T.heavy?.6:1));if(T.ved)T.ved(e)}}
/* Sørøverens faste kraft */
function medvind(){const I=vejPas('soeroever'),p=G.p;if(!I)return;const n=p.hjM=Math.min(I.max,(p.hjMt>G.t?p.hjM||0:0)+1);p.hjMt=G.t+I.tid;addBuff(I.n,I.tid,{as:I.as*n,ms:I.ms*n},I.ic)}
const hjSyn=(hj,o,l,x={})=>{const z={x:o.x,y:o.y,r:.1,l,m:l,own:1,tavs:1,d:5,a:.01,hj,...x};G.zones.push(z);return z};
/* harpunen flyver af sted. ved(e) kaldes for hver, den rammer, og den vender hjem, når den har ramt nok, eller der ikke er mere line */
function hjKast(a,o){const p=G.p;p.hjUde=G.t+.12;return hjSyn('spyd',{x:p.x+Math.cos(a)*.6,y:p.y+Math.sin(a)*.6},3,{va:a,v:o.v||HJT.kast,rest:o.l,max:o.max||1,ramt:new Set(o.uden||[]),ved:o.ved,ud:1,st:{}})}
function spydTid(z,d){const p=G.p;p.hjUde=G.t+.12;z.l=2;
  if(z.ud){let v=Math.min(z.v*d,z.rest);z.rest-=v;while(v>0&&z.ud){const q=Math.min(.3,v);v-=q;z.x+=Math.cos(z.va)*q;z.y+=Math.sin(z.va)*q;if(at(z.x,z.y)===3){z.ud=0;SFX.crack();break}crush(z.x,z.y,.4);
      for(const e of omkring(z,HJT.naer))if(!z.ramt.has(e)&&z.ud){z.ramt.add(e);z.ved(e);if(--z.max<=0)z.ud=0}}if(z.rest<=0)z.ud=0}
  else{const l=dist(p,z),v=HJT.hjem*d;if(l<v+.6){z.l=0;return}z.x+=(p.x-z.x)/l*v;z.y+=(p.y-z.y)/l*v}}

/* ---------- Evnerne ---------- */
const hjPkt=(p,l)=>({x:p.x+Math.cos(p.a)*l,y:p.y+Math.sin(p.a)*l}),stoedNu=(p,t,big=0)=>{p.atk=p.cdm=t;p.n++;p.ch=big?2:0;p.big=big;p.swing=0;p.hitDone=1;p.hjS=1};
function harpRamt(k,m,igen){return e=>{const fast=!hjKan(e);SFX.hit(1,ROESTER[e.k]);hitFoe(e,m*(fast?HJT.boss:1),0,0,{w:1.5});if(e.hp<=0)return;
  hjTraek(e,{ved(){const p=G.p;if(k.brag&&!p.dead)slam({x:e.x,y:e.y},k.r,m*k.brag,{w:2.4,stun:.6},HAVC,1);if(igen&&S.pw.has('dobbeltkrog')&&!p.dead){const L=omkring(p,k.range).filter(q=>q!==e&&!q.hjT&&los(p,q)&&dist(q,p)>2).sort((a,b)=>dist(a,p)-dist(b,p))[0];if(L)hjKast(Math.atan2(L.y-p.y,L.x-p.x),{l:k.range,max:1,ved:harpRamt(k,m*.7,0)})}}})}}
Object.assign(NYE,{
  harpkast(p,k,m,e,st,c,lc,man){if(!man)aim(e);p.cast=.27;SFX.swing(0,1);hjKast(p.a,{l:k.range,max:k.fang+(S.pw.has('extra')?1:0),ved:harpRamt(k,m,1)});return 1},
  gennemstik(p,k,m,e,st,c,lc,man){if(!man)aim(e);stoedNu(p,.38);SFX.swing(0,1);const a=p.a,o={x:p.x,y:p.y},l=tilMur(p,a,k.range);hjSyn('stoed',o,.24,{va:a,laeng:l,b:k.r});shake=Math.max(shake,4);
    for(let d=.8;d<l;d+=1)crush(o.x+Math.cos(a)*d,o.y+Math.sin(a)*d,k.r);for(const f of paaLinje(o,a,l,k.r-.15))hitFoe(f,m,Math.cos(a)*.3,Math.sin(a)*.3,{w:2.2,stun:k.stun});
    if(k.frem){p.dash=Math.max(.06,(l-.4)/26);p.dashV=26;p.da=a;p.charge=null;SFX.dash()}return 1},
  hvalfang(p,k,m,e,st,c,lc,man){if(!man)aim(e);p.cast=.27;SFX.swing(0,1);SFX.boom('pil');shake=Math.max(shake,5);
    hjKast(p.a,{l:k.range,v:34,max:1,ved(f){const fast=!hjKan(f);SFX.crack();shake=Math.max(shake,9);const n=1+k.fuld*clamp(f.hp/f.max,0,1);hitFoe(f,m*n*(fast?HJT.boss:1),Math.cos(p.a)*.3,Math.sin(p.a)*.3,{w:3.4});burst(f,14,f.T.gore,5,70);if(f.hp>0)f.hjB={l:k.dur,t:.5,m:m*k.riv/8,k};else fangst(k)}});return 1},
  kaedesving(p,k,m){p.cast=0;SFX.spin();p.hvir=.36*k.omg;for(const z of G.zones)if(z.hj==='sving')z.l=0;hjSyn('sving',p,.36*k.omg,{follow:1,va:p.a-1.2,k,mul:m,hit:new Set(),gaaet:0,laeng:k.r});return 1},
  entring(p,k,m,e,st,c,lc,man){const f=man?null:e;if(f)aim(f);const l0=tilMur(p,p.a,man?dist(e,p):f?Math.min(k.range,dist(f,p)+.2):5),l=Math.max(.5,l0-(f?.8+f.T.r*.6:.3)),o=hjPkt(p,l0);SFX.dash();SFX.swing(0,1);
    p.atk=0;p.hitDone=1;p.dash=Math.max(.08,l/26);p.dashV=26;p.da=p.a;p.hopB=1;p.charge=null;hjSyn('line',o,p.dash+.06,{h:1.1});p.hjE={k,m};p.hjUde=G.t+p.dash;
    if(k.gange){p.hjN=(p.hjNt>G.t&&p.hjN||0)+1;p.hjNt=G.t+2.4;p.hjNc=p.cds.entring;if(p.hjN<k.gange)p.cds.entring=.25;else p.hjN=0}return 1},
  anker(p,k,m,e,st,c,lc,man){if(!man)aim(e);p.cast=.4;const t=maalEl(p,e,3);ankerNed(t,k,m);if(S.pw.has('toankre'))om(.55,()=>{const f=midtI(p,7,k.r);ankerNed(f?{x:f.x,y:f.y}:t,{...k,bliv:0,hiv:0},m*.7)});return 1},
  boelge(p,k,m,e,st,c,lc,man){if(!man)aim(e);p.cast=.3;const a=p.a;for(let i=0;i<(k.bolger||1);i++)om(i*.32,()=>{SFX.boom('is');hjSyn('boelge',{x:p.x+Math.cos(a)*.5,y:p.y+Math.sin(a)*.5},9,{va:a,rest:tilMur(p,a,k.range),laeng:k.range,b:k.r,k,mul:m,v:11,hit:new Set(),ud:1,st:{slow:k.slow,w:1.2}})});return 1},
  blodvand(p,k,m,e,st,c,lc,man){if(!man)aim(e);p.cast=.3;SFX.boom();for(const z of G.zones)if(z.hj==='blod')z.l=0;hjSyn('blod',k.foelg?p:maalEl(p,e,3),k.dur,{r:k.r,k,mul:m,t:.25,follow:k.foelg?1:0});return 1},
  hvaldraeber(p,k,m,e,st,c,lc,man){if(!man)aim(e);p.cast=0;stoedNu(p,k.vent+.3);p.hjV=k.vent;const a=p.a;hjSyn('samler',p,k.vent,{follow:1,va:a});SFX.item();
    om(k.vent,()=>{const l=tilMur(p,a,k.range),L=paaLinje(p,a,l,k.r-.2).sort((x,y)=>dist(x,p)-dist(y,p)),f=L[0];hjSyn('stoed',p,.34,{va:a,laeng:f?Math.min(l,dist(f,p)+.8):l,b:k.r*1.7,stor:1});SFX.swing(0,1);SFX.boom('knus');shake=Math.max(shake,11);if(!f)return;
      hitFoe(f,m*(f.boss||f.kz||f.T.heavy?k.boss:1),Math.cos(a)*1.2,Math.sin(a)*1.2,{w:4.5,stun:k.stun});burst(f,22,[...f.T.gore,'#e8fbff'],6,80);ring(f.x,f.y,1.8,SKUMC,0xbfefff,1,.35)});return 1},
  soeroever(p,k,m){p.cast=.25;SFX.spin();const L=omkring(p,k.r).filter(e=>los(p,e)).sort((a,b)=>dist(a,p)-dist(b,p)).slice(0,k.num);for(const e of L){hitFoe(e,m*(hjKan(e)?1:HJT.boss),0,0,{w:1.2});if(e.hp>0)hjTraek(e,{v:24});hjSyn('line',e,.22,{h:.9})}
    om(.36,()=>{p.hvir=.36;hjSyn('sving',p,.3,{follow:1,va:p.a,laeng:k.slagR,syn:1,fart:TAU/.3});slam(p,k.slagR,m*k.slag/k.mul,{w:3,stun:.7},HAVC,1.6)});return 1}});
function fangst(k){if(!k.ret)return;const p=G.p;p.cds.hvalfang=Math.min(p.cds.hvalfang||0,.2);heal(S.hp*k.ret);say(p,'Fanget!','#8ff0ff',19,2.4)}
function ankerNed(t,k,m){SFX.item();const z=hjSyn('anker',t,.62+(k.bliv||(k.hiv?.45:.35)),{r:k.r,k,mul:m,fald:.55,gik:0,ht:0});
  om(.12,()=>{for(const e of omkring(t,k.r+1.6))if(!e.hjT)hjTraek(e,{til:t,stop:.7,v:9})});
  om(.55,()=>{z.nede=1;slam(t,k.r,m,{stun:k.stun,w:3.4},HAVC,2);burst(t,18,['#9fb4c0','#5fd6e6'],5,110)});
  if(k.hiv)om(.62+(k.bliv||.35),()=>{z.l=.6;z.hiv=1;z.hit=new Set();SFX.spin()})}
/* landingen efter et sving */
function entret(p){const{k,m}=p.hjE;p.hjE=null;stoedNu(p,.34,1);SFX.spin();
  if(k.skub){p.hjD=G.t+3;ring(p.x,p.y,k.r,HAVC,0x38c4dc,6,.4);SFX.boom();shake=Math.max(shake,8);crush(p.x,p.y,k.r);for(const e of omkring(p,k.r)){const q=dist(e,p)+.1;hitFoe(e,m,(e.x-p.x)/q*2.2,(e.y-p.y)/q*2.2,{w:2.6,stun:k.stun})}}
  else slam(p,k.r,m,{w:2.2,stun:k.stun},HAVC,1.2);
  if(S.pw.has('entrebrag'))for(const e of omkring(p,5.5))if(dist(e,p)>1.8&&!e.hjT)hjTraek(e)}

/* ---------- Den ultimative evne og vejene ---------- */
ULTF.kaeber=(p,u)=>{p.ulT=.45;p.cast=.45;const e=midtI(p,7,3.2)||p,o={x:e.x,y:e.y};hjSyn('kaeber',o,2.3,{r:u.r,u,t:.1,bid:0});SFX.boom();
  for(const[t,m,r]of[[1.35,u.mul,u.r],[1.95,u.slut,u.r*.85]])om(t,()=>{slam(o,r,m,{w:5,stun:1.1},HAVC,3);SFX.crack();burst(o,26,['#e8fbff','#5fd6e6','#fff'],7,130)})};
Object.assign(VEJULT,{
  hvaldraeber:{start(p,u,q){wave(p,3.2,1.6,{w:3,stun:.6});q.t=.3},
    tik(p,u,q,d){if((q.t-=d)>0)return;const e=midtI(p,7.5,u.r);if(!e){q.t=.2;return}q.t=u.every;hvalOp({x:e.x,y:e.y},u.r,u.mul)},
    slut(p,u){const e=midtI(p,7.5,u.slutR)||p;hvalOp({x:e.x,y:e.y},u.slutR,u.slut,1.45)}},
  soeroever:{start(p,u,q){wave(p,3,1.4,{w:2});q.va=p.a},
    tik(p,u,q,d){p.hvir=.12;q.va+=d*TAU/u.every;if((q.t-=d)>0)return;q.t=u.every;crush(p.x,p.y,u.r);for(const e of omkring(p,u.r)){const l=dist(e,p)+.1;hitFoe(e,u.mul,(p.x-e.x)/l*.2,(p.y-e.y)/l*.2,{w:.9})}
      const L=omkring(p,u.naar).filter(e=>dist(e,p)>u.r&&hjKan(e)&&!e.hjT&&los(p,e)).sort((a,b)=>dist(a,p)-dist(b,p)).slice(0,u.hager);for(const e of L){hitFoe(e,u.mul*.6,0,0,{w:.8});if(e.hp>0)hjTraek(e,{v:24})}if(every('hjStorm',.4))SFX.spin()},
    slut(p,u){slam(p,u.slutR,u.slut,{w:4,stun:.8},HAVC,3);burst(p,30,['#e8fbff','#2fd0b0'],7,110)}}});
/* hvalen bryder op af jorden */
function hvalOp(o,r,m,s=1){hjSyn('hval',o,1.15,{r,s,va:R()*TAU});om(.22,()=>{SFX.boom();slam(o,r,m,{w:4,stun:.7},HAVC,2.4);burst(o,24,['#e8fbff','#bfefff','#5fd6e6'],7,150)})}
if(typeof HELTEORD!=='undefined')hjReg(HELTEORD,'harpun',{ult:['']});   // helten har ingen stemme endnu og tier (helteord.js)
for(const v of VEJE.harpun){Object.assign(v.ev,{id:v.id,b:-1,t:4,vej:v.id});Object.assign(v.ult,{ikon:'ult_'+v.id,foel:v.id});CLS.harpun.sk.push(v.ev);
  ULTF[v.id]=(p,u)=>{p.ulT=.3;p.cast=.3;p.vejU=u.dur;const q=p.vej2={id:v.id,u,t:.3};if(u.fart)addBuff(u.n,u.dur,{ms:u.fart},u.ic);VEJULT[v.id].start(p,u,q)}}
hjReg(ULTGL,'harpun',ULT.harpun);Object.defineProperty(ULT,'harpun',{enumerable:false,configurable:true,get:()=>erHj()&&vejUlt()||ULTGL.harpun});
Object.assign(ARTER,{harpkast:'pil',gennemstik:'pil',hvalfang:'pil',kaedesving:'snit',entring:'knus',anker:'knus',boelge:'is',blodvand:'snit',hvaldraeber:'knus',soeroever:'snit'});
for(const id of['harpkast','gennemstik','hvalfang','kaedesving','entring','anker','boelge','blodvand','hvaldraeber','soeroever'])artTil[id]={k:ARTER[id],id};
VAABENART.harpun='pil';Object.assign(ULTFOEL,{harpun:{k:'knus',l:2.3,sidst:1.95},hvaldraeber:{k:'knus',l:8.1,sidst:8},soeroever:{k:'snit',l:8.1,sidst:8}});
Object.assign(PROEVE.evne,{harpkast:'kreds',gennemstik:'raekke',hvalfang:'raekke',kaedesving:'svaerm',entring:'kreds',anker:'svaerm',boelge:'raekke',blodvand:'svaerm',hjertestik:'raekke',entrehager:'kreds'});
Object.assign(SCENE,{harpkast:{d:5,l:3.6,stil:.45},entring:{d:4.8,l:3.6,foelg:.75,stil:.3},kaedesving:{d:2.4,l:3.2,rundt:1,stil:.2},gennemstik:{raekke:1,d:2.2,l:3.2,mat:.8,stil:.15},hvalfang:{d:4.6,l:5,stil:.5},anker:{d:3.6,l:5,stil:.6},boelge:{raekke:1,d:3,l:4,stil:.35},blodvand:{d:3.4,l:6.6,fyld:1,stil:1.2},hvaldraeber:{d:3,l:3.6,stil:.35},soeroever:{d:4.2,l:4,rundt:1,stil:.3},'ult:hvaldraeber':{d:3,l:9.6,n:7,rundt:1,mat:3.5,fyld:1},'ult:soeroever':{d:3,l:9.6,n:7,rundt:1,mat:3.5,fyld:1}});

/* ---------- Det, der sker af sig selv ---------- */
const attackHj=attack;attack=function(){const r=attackHj(),p=G.p;if(r&&erHj()&&!p.form&&p.atk>0&&!p.hitDone){p.hjS=1;if(!p.big){p.swing=0;hjSyn('stoed',p,.2,{va:p.a,laeng:C.atk.reach+.2,b:.4,vent:p.cdm*BAL.ram,let:1,follow:1})}}return r};
const hitHj=hitFoe;hitFoe=(e,mul,fx,fy,o={})=>{const I=!o.ally&&erHj()&&vejPas('hvaldraeber');if(I)mul*=1+(e.boss||e.kz||e.T.heavy?I.mod:0)+I.fuld*clamp(e.hp/e.max,0,1);return hitHj(e,mul,fx,fy,o)};
const hurtHj=hurt;hurt=(d,...x)=>hurtHj(erHj()&&G.p.hjD>G.t?d*.65:d,...x);
/* forsvaret trækker den ind, der slog. Er det et skud, er det den nærmeste */
const parryHj=parry;parry=(d,fra)=>{if(erHj())G.p.hjFra=fra;return parryHj(d,fra)};
kampHook((t,d)=>{const p=G.p;if(!p||!erHj())return;
  if(t==='enter'||t==='build'){p.hjE=null;p.hjN=0;if(t==='build')for(const z of G.zones)if(z.hj)z.l=0;return}
  if(t==='parry'){const e=p.hjFra&&p.hjFra.hp>0?p.hjFra:target(9);p.hjFra=null;if(e){const g=GUARD.harpun;hitFoe(e,g.hug*(d?2:1),0,0,{w:2,stun:1});if(e.hp>0)hjTraek(e);hjSyn('line',e,.2,{h:1})}return}
  if(t==='kill'&&d){if(d.hjB){const k=d.hjB.k;d.hjB=null;fangst(k)}if(S.pw.has('blodhaj'))for(const z of G.zones)if(z.hj==='blod'&&dist(z,d)<z.r+.4)z.t=Math.min(z.t,.12);return}
  if(t!=='tick'||G.mode!=='play')return;
  if(p.dead){p.hjE=null;return}
  if(p.hjE&&!(p.dash>0))entret(p);if(p.hjN&&G.t>p.hjNt){p.hjN=0;p.cds.entring=Math.max(p.cds.entring||0,(p.hjNc||0)*.7)}if(p.hjV>0)p.hjV-=d;
  for(const e of G.foes){if(e.hjT){if(e.hp>0)traekTid(e,d);else e.hjT=null}
    const B=e.hjB;if(B&&e.hp>0){B.l-=d;if(B.l<=0||dist(e,p)>13){e.hjB=null;continue}e.slow=Math.max(e.slow,.3);if(B.k.holdt&&!e.hjT&&dist(e,p)>3.6)hjTraek(e,{stop:2.2,v:12});if((B.t-=d)<=0){B.t=.5;medArt(artTil.hvalfang,()=>hitFoe(e,B.m,0,0,{w:.5}))}}}
  for(const z of G.zones){if(!z.hj||z.l<=0)continue;
    if(z.hj==='spyd')medArt(z.st.art||artNu,()=>spydTid(z,d));
    else if(z.hj==='sving'&&!z.syn){const f=TAU/.36*d;z.va+=f;z.gaaet+=f;if(z.gaaet>=TAU){z.gaaet-=TAU;z.hit.clear()}
      medArt(artTil.kaedesving,()=>{for(const e of omkring(z,z.laeng))if(!z.hit.has(e)&&los(p,e)){const w=((z.va-Math.atan2(e.y-z.y,e.x-z.x))%TAU+TAU)%TAU;if(w<=f+.35||dist(e,z)<.7){z.hit.add(e);const l=dist(e,z)+.1;hitFoe(e,z.mul,(e.x-z.x)/l*(z.k.ind?0:.5),(e.y-z.y)/l*(z.k.ind?0:.5),{w:1.5});if(z.k.ind&&e.hp>0)hjTraek(e,{line:0,v:13})}}});crush(z.x+Math.cos(z.va)*z.laeng*.8,z.y+Math.sin(z.va)*z.laeng*.8,.9)}
    else if(z.hj==='sving')z.va+=z.fart*d;
    else if(z.hj==='boelge')medArt(artTil.boelge,()=>boelgeTid(z,p,d));
    else if(z.hj==='blod'&&(z.t-=d)<=0&&z.l>.3){z.t=z.k.hver;const L=omkring(z,z.r).sort(()=>R()-.5).slice(0,z.k.bid);for(const e of L){hjSyn('haj',e,.55,{va:R()*TAU,e});om(.2,()=>medArt(artTil.blodvand,()=>{if(e.hp<=0)return;SFX.crack();hitFoe(e,z.mul,0,0,{w:2,slow:.8});burst(e,10,['#e0203a','#7a0a18'],4,90);if(z.k.heler)heal(S.hp*z.k.heler)}))}}
    else if(z.hj==='anker'&&z.nede){if(z.hiv){const l=dist(p,z),v=Math.min(l-.8,15*d);if(v>0){z.x+=(p.x-z.x)/l*v;z.y+=(p.y-z.y)/l*v}medArt(artTil.anker,()=>{for(const e of omkring(z,z.r*.7))if(!z.hit.has(e)){z.hit.add(e);hitFoe(e,z.mul*z.k.hiv,0,0,{w:1.6});if(e.hp>0)hjTraek(e,{v:15,line:0})}})}
      else if(z.k.bliv&&(z.ht-=d)<=0){z.ht=.3;medArt(artTil.anker,()=>{for(const e of omkring(z,z.r+.6)){hitFoe(e,z.mul*.045,0,0,{w:.2});e.slow=Math.max(e.slow,.6);if(!e.hjT&&dist(e,z)>1.6)hjTraek(e,{til:z,stop:1.2,v:8,line:0})}})}}
    else if(z.hj==='kaeber'&&z.l>.95){for(const e of omkring(z,z.r+1.2))if(hjKan(e)){const l=dist(e,z);if(l>.8){const v=Math.min(z.u.suger*(e.T.heavy?.5:1)*d,l-.8),w=.9*d*z.u.suger*.5;step(e,(z.x-e.x)/l*v-(e.y-z.y)/l*w,(z.y-e.y)/l*v+(e.x-z.x)/l*w,Math.min(.3,e.T.r),e.T.fly)}e.stun=Math.max(e.stun,.2)}
      if((z.t-=d)<=0){z.t=.3;medArt({k:'is',u:1},()=>{for(const e of omkring(z,z.r))hitFoe(e,z.u.tik,0,0,{w:.3})})}}}});
/* bølgen tager dem med sig, som den ruller ind i. Med tilbageløb vender den og tager dem med hjem */
function boelgeTid(z,p,d){const a=z.va,c=Math.cos(a),s=Math.sin(a),v=Math.min(z.v*d,z.rest),k=z.k;z.x+=c*v;z.y+=s*v;z.rest-=v;crush(z.x,z.y,z.b);
  for(const e of omkring(z,z.b+.5)){const dx=e.x-z.x,dy=e.y-z.y,u=dx*c+dy*s;if(Math.abs(u)>.75||Math.abs(dy*c-dx*s)>z.b+e.T.r)continue;if(!z.hit.has(e)){z.hit.add(e);hitFoe(e,z.mul*(z.ud?1:k.tilbage),0,0,z.st)}
    if(e.hp>0&&hjKan(e)&&(z.ud||dist(e,p)>1.4)){const q=v*(e.T.heavy?.4:.92);step(e,c*q,s*q,Math.min(.3,e.T.r),e.T.fly);e.kx=e.ky=0;e.stun=Math.max(e.stun,.18)}}
  if(z.rest<=.01){if(z.ud&&k.tilbage){z.ud=0;z.hit.clear();z.va=Math.atan2(p.y-z.y,p.x-z.x);z.rest=Math.max(0,dist(p,z)-.6);medvind()}else z.l=Math.min(z.l,.18)}else z.l=9;
  if(!z.ud&&z.rest>.01)z.va=Math.atan2(p.y-z.y,p.x-z.x)}
/* det, man ser på jorden, når man selv sigter (raekke.js) */
{const r0=raekke;raekke=function(k,g){const a=g.a,p=G.p,lin=(l,b)=>[{t:'linje',a,l:friLaengde(a,l),b}];switch(k.use){case'harpkast':case'hvalfang':return lin(k.range,HJT.naer);case'gennemstik':case'hjertestik':return lin(k.range,k.r);case'boelge':return lin(k.range+.5,k.r);
  case'entring':{const m=aimAt(k,g);return[{t:'naar',r:k.range},{t:'cirkel',x:m.x,y:m.y,r:k.r}]}}return r0(k,g)}}

/* ---------- Figuren, våbnet og kæden ---------- */
if(window.LOOK&&window.HELT3D&&window.VAABEN&&window.THREE&&LOOK.KLASSE)(()=>{
  const T=THREE,K=LOOK.KLASSE,H3=HELT3D,V=VAABEN,I=()=>GFX.inner,sin=Math.sin,cos=Math.cos,PI=Math.PI,cl=(v,a,b)=>Math.max(a,Math.min(b,v));
  /* figuren er lånt af Falkejægeren, med kobberrødt hår og tøj i havets farver */
  K.harpun={...K.falk,s:1.09,rim:[.1,.26,.32],bue:0,idle:'h_idle',arms:0,a:[],kl:[1,1.62]};H3.FIG.harpun=H3.FIG.falk;
  let X=null;const til=H3.til,klar=H3.klar,hent=H3.hent,har=H3.har,slip=H3.slip;
  const farv=m=>{m.color.multiply(new T.Color(.62,.95,1.02));const u=m.userData.u;if(u&&u.uHaar)u.uHaar.value.set(.42,.13,.05,1);return m};
  H3.til=c=>{if(c!=='harpun')return til(c);const F=til('falk');if(!F)return null;return X&&X.fra===F?X:X=Object.create(F,{fra:{value:F},flade:{value:r=>farv(F.flade(r))},skue:{value:()=>farv(F.skue())}})};
  H3.klar=c=>klar(c==='harpun'?'falk':c);H3.har=c=>c==='harpun'||har(c);H3.hent=c=>hent(c==='harpun'?'falk':c);H3.slip=brug=>slip(c=>brug(c)||c==='falk'&&(brug('harpun')||erHj()));
  if(window.HVILF){const st=HVILF.stil;HVILF.stil=(Q,P,f,p,dt)=>{if(p.look!=='harpun')return st(Q,P,f,p,dt);p.look='knight';try{return st(Q,P,f,p,dt)}finally{p.look='harpun'}}}

  /* former, samlet til én. Hver del er [form, farve, ruhed, metal, felt i billedet] */
  const saml=dele=>{const p=[],n=[],c=[],m=[],uv=[];for(let[g,f,r,me,felt=0]of dele){g=g.index?g.toNonIndexed():g;const a=g.attributes;for(let i=0;i<a.position.count;i++){p.push(a.position.getX(i),a.position.getY(i),a.position.getZ(i));n.push(a.normal.getX(i),a.normal.getY(i),a.normal.getZ(i));c.push(...f);m.push(r*255,me*255,0,0);uv.push((felt+.08+.84*(a.uv.getX(i)%1))/4,.05+.9*a.uv.getY(i))}}
    const g=new T.BufferGeometry(),A=(k,v,z)=>g.setAttribute(k,new T.BufferAttribute(new Float32Array(v),z));A('position',p,3);A('normal',n,3);A('color',c,3);A('uv',uv,2);g.setAttribute('aMat',new T.BufferAttribute(new Uint8Array(m),4,true));g.computeBoundingSphere();return g};
  const roer=(r1,r2,z0,z1,n=8)=>new T.CylinderGeometry(r2,r1,z1-z0,n,1).rotateX(PI/2).translate(0,0,(z0+z1)/2);
  /* et fladt blad: punkterne [x, z] med tykkelsen t i midten */
  const blad=(L,t)=>{const p=[],uv=[];let mx=0,mz=0;for(const[x,z]of L){mx+=x/L.length;mz+=z/L.length}for(let i=0;i<L.length;i++){const a=L[i],b=L[(i+1)%L.length];for(const s of[1,-1]){const q=s>0?[a,b]:[b,a];p.push(q[0][0],0,q[0][1],mx,t*s,mz,q[1][0],0,q[1][1]);uv.push(.1,.1,.5,.9,.9,.1)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(p),3));g.setAttribute('uv',new T.BufferAttribute(new Float32Array(uv),2));g.computeVertexNormals();return g};
  const JERN=[.5,.56,.6],TRAE=[.3,.19,.1],REB=[.5,.42,.28],MES=[.55,.38,.16];
  function harpunGeo(){const D=[[roer(.02,.024,-.82,.98),TRAE,.8,0,1],[roer(.03,.026,.9,1.14),MES,.4,1,3],[roer(.017,.013,1.12,1.42,6),JERN,.35,1,0],
      [blad([[0,1.78],[.075,1.5],[.13,1.33],[.045,1.4],[0,1.36],[-.045,1.4],[-.13,1.33],[-.075,1.5]],.022),JERN,.3,1,0],[blad([[0,1.22],[.09,1.1],[.03,1.2],[0,1.3]],.012),JERN,.35,1,0],[blad([[0,1.22],[0,1.3],[-.03,1.2],[-.09,1.1]],.012),JERN,.35,1,0],
      [new T.TorusGeometry(.055,.013,6,12).translate(0,0,-.88),JERN,.4,1,0],[roer(.026,.026,-.84,-.74),MES,.4,1,3]];
    for(let i=0;i<7;i++)D.push([new T.TorusGeometry(.031,.0085,5,10).translate(0,0,-.13+i*.034),REB,.95,0,2]);for(let i=0;i<4;i++)D.push([new T.TorusGeometry(.031,.0085,5,10).translate(0,0,.7+i*.02),REB,.95,0,2]);return saml(D)}
  /* fire felter ved siden af hinanden: stål, træ, reb og messing */
  function lærred(f){const c=document.createElement('canvas');c.width=128;c.height=64;const x=c.getContext('2d');f(x);const t=new T.CanvasTexture(c);t.anisotropy=4;return t}
  const felter=x=>{let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;[['#8d9aa3',26],['#7a4f2c',30],['#a08a5c',22],['#b98a3c',24]].forEach(([f,st],i)=>{x.fillStyle=f;x.fillRect(i*32,0,32,64);for(let j=0;j<90;j++){const v=r()*st|0,l=r()>.5;x.fillStyle=l?`rgba(255,255,255,${v/200})`:`rgba(0,0,0,${v/110})`;if(i===2)x.fillRect(i*32+r()*32,r()*64,5,1.4);else x.fillRect(i*32+r()*30,r()*40-8,i===1?1.6:1,14+r()*34)}if(!i)for(let j=0;j<9;j++){x.fillStyle='rgba(120,62,30,.28)';x.fillRect(r()*30,r()*62,2+r()*4,2+r()*3)}})};
  function form(){const F=V.FIG.harpun;if(F.geo)return F;F.tex=[lærred(felter),lærred(x=>{x.fillStyle='#8080ff';x.fillRect(0,0,128,64)}),lærred(x=>['#005ce0','#00d000','#00f000','#0068e0'].forEach((f,i)=>{x.fillStyle=f;x.fillRect(i*32,0,32,64)}))];F.tex[0].colorSpace=T.SRGBColorSpace;F.geo=harpunGeo();return F}
  V.FIG.harpun={lys:1.15,gl:0};V.TIL.harpun0=['harpun',1,1,.94];V.TIL.harpun1=['harpun',1.15,1.15,1];V.TIL.harpun2=['harpun',1.3,1.3,1.06];const vt=V.til,vh=V.hent;V.hent=n=>n==='harpun'?Promise.resolve(form()):vh(n);V.til=(w,naar)=>{if(w&&/^harpun/.test(w.ic))form();return vt(w,naar)};

  /* billedet i tasken og på jorden: den samme harpun, malet på skrå */
  const bil={};const ikonC=ic=>{if(bil[ic])return bil[ic];const c=document.createElement('canvas');c.width=c.height=160;const x=c.getContext('2d'),n=+ic.slice(-1);x.translate(80,80);x.rotate(-PI/4);x.lineCap='round';x.lineJoin='round';x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=5;x.shadowOffsetY=3;
      const str=(f,b,...L)=>{x.strokeStyle=f;x.lineWidth=b;x.beginPath();L.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke()};str('#1c120a',10,[-86,0],[42,0]);str('#7d5230',7,[-86,0],[42,0]);str('#b5804e',2,[-86,-2],[42,-2]);
      x.strokeStyle='#8a96a0';x.lineWidth=4;x.beginPath();x.arc(-91,0,7,0,7);x.stroke();for(let i=0;i<8;i++){str('#5d4c2e',4,[-22+i*5,-6],[-19+i*5,6]);str('#c9b27c',2,[-22+i*5,-5],[-19+i*5,5])}
      const g=x.createLinearGradient(0,-20,0,20);g.addColorStop(0,['#d6dee4','#eaf6fb','#fff2cf'][n]);g.addColorStop(.5,['#7d8a94','#8fb0be','#d3a653'][n]);g.addColorStop(1,['#3d464d','#3b5c6b','#6b4312'][n]);x.fillStyle='#a87a34';x.fillRect(38,-6,18,12);x.fillStyle=g;x.strokeStyle='#10161a';x.lineWidth=2;x.beginPath();[[100,0],[72,-9],[48,-24],[58,-7],[54,0],[58,7],[48,24],[72,9]].forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.closePath();x.fill();x.stroke();return bil[ic]={c,u:c.toDataURL('image/png')}};
  const erH=it=>it&&it.k==='w'&&/^harpun/.test(it.ic||''),ti=IKON.til,tg=IKON.ting,be=IKON.bil;IKON.til=it=>erH(it)?ikonC(it.ic).u:ti(it);IKON.bil=n=>/^harpun\d$/.test(n||'')?ikonC(n).u:be(n);
  let jord={},plan=null;IKON.ting=(l,In)=>{const it=l.item;if(!erH(it))return tg(l,In);if(!jord[it.ic]){const t=new T.Texture(ikonC(it.ic).c);t.colorSpace=T.SRGBColorSpace;t.needsUpdate=true;jord[it.ic]=In.patch(new T.MeshStandardMaterial({map:t,emissiveMap:t,emissive:0xffffff,emissiveIntensity:.3,alphaTest:.45,roughness:.6,side:T.DoubleSide}),{})}
    const m=new T.Mesh(plan=plan||new T.PlaneGeometry(1,1),jord[it.ic]);m.rotation.order='YXZ';m.scale.setScalar(IKON.jordmaal(it));m.castShadow=true;return m};
  /* ikonerne til evnerne er lånt af dem, der ligner */
  const L={ev_harpkast:'ev_spyd',ev_gennemstik:'ev_gennem',ev_hvalfang:'ev_skarpskytte',ev_kaedesving:'ev_storm',ev_entring:'ev_leap',ev_anker:'ev_quake',ev_boelge:'ev_nova',ev_blodvand:'ev_draen',ev_modhager:'ev_hvaes',ev_arme:'ev_power',ev_salthud:'ev_iron',ev_soeben:'ev_agile',ult_harpun:'ult_stormvinter',vaern_harpun:'vaern_falk',ev_hvaldraeber:'ev_blodfyrste',ult_hvaldraeber:'ult_genganger',vej_hvaldraeber:'vej_skarpskytte',ev_soeroever:'ev_bladdanser',ult_soeroever:'ult_bladdanser',vej_soeroever:'vej_bladdanser'};
  for(const n in L)if(IKON.PLADS[L[n]])IKON.PLADS[n]=IKON.PLADS[L[n]];

  /* stillingen: harpunen holdes vandret ved hoften med begge hænder. Stødet trækkes tilbage og skydes frem. Drejningerne er i figurens rum (look.js) */
  const {JI,setQ,J}=LOOK,q0=new T.Quaternion(),q1=new T.Quaternion(),TQ=new Float32Array(J.length*4);
  const laeg=(Q,L,w)=>{if(w<=.001)return;for(const[n,x,y,z]of L){setQ(TQ,n,x,y,z);const o=JI[n]*4;q0.set(Q[o],Q[o+1],Q[o+2],Q[o+3]);q1.set(TQ[o],TQ[o+1],TQ[o+2],TQ[o+3]);q0.slerp(q1,w);Q[o]=q0.x;Q[o+1]=q0.y;Q[o+2]=q0.z;Q[o+3]=q0.w}};
  const bl=(a,b,k)=>a.map((q,i)=>[q[0],q[1]+(b[i][1]-q[1])*k,q[2]+(b[i][2]-q[2])*k,q[3]+(b[i][3]-q[3])*k]);
  const HOLD=[['shoR',0,.05,.12],['armR',.25,.1,1.12],['foreR',-1.25,.2,.95],['handR',-.12,.08,0],['shoL',0,-.1,-.12],['armL',-.55,-.35,-1.0],['foreL',-1.0,-1.15,-.55],['handL',-.3,-1.2,-.2]],
    TILB=[['shoR',0,-.25,.12],['armR',.95,-.1,1.05],['foreR',-.85,-.05,.95],['handR',-.05,-.02,0],['shoL',0,-.35,-.1],['armL',-.85,-.7,-.75],['foreL',-1.15,-1.45,-.4],['handL',-.2,-1.5,0]],
    FREM=[['shoR',0,.45,.05],['armR',0,1.32,.18],['foreR',0,1.5,.06],['handR',.02,.02,0],['shoL',0,.2,-.2],['armL',.35,.1,-1.0],['foreL',-.2,-.3,-1.0],['handL',-.2,-.3,-.9]];
  const KR_T=[['sp1',.06,-.22,0],['sp2',.08,-.4,0],['sp3',.08,-.5,0]],KR_F=[['sp1',.22,.2,0],['sp2',.28,.36,0],['sp3',.28,.48,0]];
  const blid=k=>k*k*(3-2*k);
  function stilling(Q,f){const p=G.p;if(!p||p.dead||p.fisk||p.hvil||f.hv||p.sid)return;const a=f.act,fri=!a;f.hjv=(f.hjv??1)+((fri?1:0)-(f.hjv??1))*.35;if(p.hvir>0||p.spin>0)return;
    const sv=sin(f.ph*6.2832)*f.mv*.09,H1=HOLD.map(q=>[q[0],q[1]+(/arm|fore/.test(q[0])?sv:0),q[2],q[3]]);
    if(p.guard>0){laeg(Q,HOLD.map(([n,x,y,z])=>n==='handR'?[n,-.2,1.35,0]:n==='armR'?[n,-.5,.45,.75]:n==='foreR'?[n,-1.2,.9,.45]:n==='armL'?[n,-.7,-.6,-.7]:[n,x,y,z]),1);return}
    if(p.hjS&&p.atk>0&&!(p.big&&a)&&!(p.dash>0&&p.hopB)){const u=1-p.atk/p.cdm,t0=p.hjV>0?.52:Math.max(.1,BAL.ram),k=u<t0?0:1;let A,kr,w;if(!k){const q=blid(cl(u/(t0*.75),0,1));A=bl(H1,TILB,q);kr=[KR_T,q]}else{const q=cl((u-t0)/.12,0,1),h=blid(cl((u-.55)/.45,0,1));A=bl(bl(TILB,FREM,q),H1,h);kr=q<.5?[KR_T,1-q*2]:[KR_F,(q*2-1)*(1-h)]}
      laeg(Q,A,1);const R=kr[0],v=kr[1];for(const[n,x,y,z]of R){const o=JI[n]*4;setQ(TQ,n,x*v,y*v,z*v);q0.set(TQ[o],TQ[o+1],TQ[o+2],TQ[o+3]);q1.set(Q[o],Q[o+1],Q[o+2],Q[o+3]);q0.multiply(q1);Q[o]=q0.x;Q[o+1]=q0.y;Q[o+2]=q0.z;Q[o+3]=q0.w}return}
    laeg(Q,H1,f.hjv)}
  const pose0=LOOK.Figur.prototype.pose;LOOK.Helt.prototype.pose=function(st,dt){if(this.k!==K.harpun)return pose0.call(this,st,dt);const p=G.p,m=st.more;
    if(p){if(p.n!==this.hjn){if(this.hjn!==undefined&&p.atk>0&&p.big&&!p.dead)this.play('k_a3',p.cdm*1.35,{map:k=>k<.12?k/.12*.45:.45+(k-.12)/.88*.55,ind:.035});this.hjn=p.n}if(this.w.R&&this.w.R.m)this.w.R.m.visible=!(p.hjUde>G.t||p.hvir>0||p.fisk)}
    return pose0.call(this,{...st,more:(Q,P,f)=>{if(m)m(Q,P,f);stilling(Q,f)}},dt)};

  /* ---------- Det, man ser ---------- */
  const O=new T.Object3D(),FA=new T.Color();let N=null;const SPYD=[],LED=[],ANK=[],HVA=[];
  function net(){const mat=I().loes,ny=(g,n)=>{const m=new T.InstancedMesh(g,mat,n);m.setColorAt(0,FA.setRGB(1,1,1));m.count=0;m.frustumCulled=false;m.castShadow=true;return m};form();
    const led=saml([[new T.TorusGeometry(.055,.017,5,9).scale(1,1.55,1),[1.15,1.35,1.5],.5,.25]]);
    const ank=saml([[new T.CylinderGeometry(.09,.12,2.3,8).translate(0,1.35,0),[.36,.45,.5],.5,.6],[new T.CylinderGeometry(.06,.06,1.3,6).rotateZ(PI/2).translate(0,2.2,0),[.36,.45,.5],.5,.6],[new T.TorusGeometry(.2,.055,6,12).translate(0,2.7,0),[.42,.5,.55],.5,.6],[new T.TorusGeometry(.85,.11,7,18,PI).rotateZ(PI).translate(0,1.0,0),[.36,.45,.5],.5,.6],
      [new T.ConeGeometry(.24,.6,4).translate(.87,1.15,0),[.5,.6,.66],.45,.6],[new T.ConeGeometry(.24,.6,4).translate(-.87,1.15,0),[.5,.6,.66],.45,.6]]);
    // hvalen: en krop drejet om sin egen akse, finner og hale, med snuden opad
    const KR=[[0,3.6],[.42,3.5],[.78,3.05],[.95,2.3],[.92,1.4],[.7,.4],[.42,-.6],[.2,-1.5],[.1,-2]].map(q=>new T.Vector2(...q)),HV=[.82,.92,.98],fin=(l,b)=>{const g=blad([[0,b*.5],[l*.55,b*.25],[l,-b*.4],[l*.45,-b*.3],[0,-b*.5]],.07).rotateX(-PI/2);return g};
    const hval=saml([[new T.LatheGeometry(KR,14).scale(1,1,1.12),HV,.55,0],[fin(1.5,1).rotateZ(-.5).translate(.8,1.5,0),HV,.55,0],[fin(1.5,1).rotateZ(-.5).rotateY(PI).translate(-.8,1.5,0),HV,.55,0],[fin(1.1,.7).translate(0,-1.9,0),HV,.55,0],[fin(1.1,.7).rotateY(PI).translate(0,-1.9,0),HV,.55,0],
      [new T.SphereGeometry(.07,8,6).translate(.72,2.75,.5),[.02,.02,.03],.2,.3],[new T.SphereGeometry(.07,8,6).translate(-.72,2.75,.5),[.02,.02,.03],.2,.3]]);
    N={led:ny(led,520),ank:ny(ank,4),hval:ny(hval,3),spyd:[]}}
  /* kæden fra a til b, begge [x, højde, y], med lidt slæk i midten */
  function kaede(a,b,slaek=.12){const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],l=Math.hypot(dx,dy,dz);if(l<.15)return;const n=Math.min(70,Math.max(2,Math.round(l/.14))),v=Math.atan2(dx,dz),p=Math.atan2(dy,Math.hypot(dx,dz));for(let i=0;i<n&&LED.length<520;i++){const k=(i+.5)/n;LED.push([a[0]+dx*k,a[1]+dy*k-sin(k*PI)*slaek*Math.min(l,5)*.3,a[2]+dz*k,v,p,i%2])}}
  const hPkt=p=>[p.x+cos(p.a)*.35,1.02,p.y+sin(p.a)*.35];
  function nettene(){if(!LED.length&&!SPYD.length&&!ANK.length&&!HVA.length&&!N)return;if(!N)net();const sc=I().scene;
    for(const m of[N.led,N.ank,N.hval])if(m.parent!==sc)sc.add(m);O.rotation.order='YXZ';
    LED.forEach(([x,y,z,v,p,o],i)=>{O.position.set(x,y,z);O.rotation.set(-p+PI/2,v,0);O.rotateY(o?PI/2:0);O.scale.setScalar(1);O.updateMatrix();N.led.setMatrixAt(i,O.matrix)});N.led.count=LED.length;N.led.instanceMatrix.needsUpdate=true;
    ANK.forEach(([x,y,z,v,h,s],i)=>{O.position.set(x,y,z);O.rotation.set(h*.5,v,h);O.scale.setScalar(s);O.updateMatrix();N.ank.setMatrixAt(i,O.matrix)});N.ank.count=ANK.length;N.ank.instanceMatrix.needsUpdate=true;
    HVA.forEach(([x,y,z,v,h,s],i)=>{O.position.set(x,y,z);O.rotation.set(h,v,0);O.scale.setScalar(s);O.updateMatrix();N.hval.setMatrixAt(i,O.matrix)});N.hval.count=HVA.length;N.hval.instanceMatrix.needsUpdate=true;
    const w=H&&erH(H.gear.w)?H.gear.w:{ic:'harpun0',q:0},n=V.navn(w);SPYD.forEach(([x,y,z,v,h,s],i)=>{let m=N.spyd[i];if(!m||m.userData.n!==n){if(m)m.parent&&m.parent.remove(m);m=N.spyd[i]=V.byg(n);m.userData.n=n;m.userData.s=m.scale.clone();m.castShadow=true;m.frustumCulled=false;m.rotation.order='YXZ'}if(m.parent!==sc)sc.add(m);m.visible=true;m.position.set(x,y,z);m.rotation.set(h,v,0);m.scale.copy(m.userData.s).multiplyScalar(s)});for(let i=SPYD.length;i<N.spyd.length;i++)N.spyd[i].visible=false;
    LED.length=SPYD.length=ANK.length=HVA.length=0}
  const spyd=(x,h,y,a,ned=0,s=1)=>{if(SPYD.length<10)SPYD.push([x-cos(a)*1.3*s,h,y-sin(a)*1.3*s,Math.atan2(cos(a),sin(a)),ned,s])};
  const l0=window.livTegn;window.livTegn=(Y,t)=>{if(l0)l0(Y,t);if(!G||!G.p||G.mode==='title'||!erHj()){nettene();return}
    const{bb,dd,part,light,torn}=Y,p=G.p,rnd_=Math.random,hx=.7071,hy=-.7071;
    for(const e of G.foes){const Q=e.hjT;if(Q&&!Q.til&&Q.line){const a=Math.atan2(p.y-e.y,p.x-e.x);kaede(hPkt(p),[e.x+cos(a)*.3,.95,e.y+sin(a)*.3],0);dd.add(e.x,.05,e.y,.6,0,HAVC,0,.5,t);part.add(e.x,.1,e.y,[.6,.8,.85],.12)}
      else if(Q&&Q.til&&Q.line)kaede([Q.til.x,.3,Q.til.y],[e.x,.8,e.y],0);
      const B=e.hjB;if(B&&e.hp>0){const a=Math.atan2(e.y-p.y,e.x-p.x);if(!Q)kaede(hPkt(p),[e.x-cos(a)*(e.T.r+.7),1.05,e.y-sin(a)*(e.T.r+.7)],1);spyd(e.x+cos(a)*.3,1.05,e.y+sin(a)*.3,a,.1);if(rnd_()<.3)part.add(e.x,1,e.y,[1,.12,.16],.12)}}
    for(const z of G.zones){if(!z.hj)continue;const q=cl(z.l/z.m,0,1),gik=z.m-z.l;
      if(z.hj==='spyd'){spyd(z.x+cos(z.va)*.25,1.02,z.y+sin(z.va)*.25,z.va);kaede(hPkt(p),[z.x-cos(z.va)*1.9,1.02,z.y-sin(z.va)*1.9],z.ud?.4:0);if(z.ud){for(let i=0;i<5;i++)bb.add(z.x-cos(z.va)*i*.5,1.02,z.y-sin(z.va)*i*.5,.55,.16-.02*i,i?HAVC:SKUMC,4,1.3-.2*i,0,0,skraa(z.va));light(z.x,1.1,z.y,0x5fd6e6,6)}}
      else if(z.hj==='line')kaede(hPkt(p),[z.x,z.h||1,z.y],0);
      else if(z.hj==='stoed'){if(gik<(z.vent||0))continue;const o=z.follow?p:z,u=cl((gik-(z.vent||0))/(z.m-(z.vent||0)),0,1),l=z.laeng,r=skraa(z.va),st=(1-u)*(z.let?.75:1.5)*(z.stor?1.5:1);for(let i=0;i<Math.ceil(l/.7);i++){const d=.6+i*.7;if(d>l)break;bb.add(o.x+cos(z.va)*d,1,o.y+sin(z.va)*d,.8,z.b*(.35+.65*Math.min(1,d/l))*(1-u*.6)*.8,HAVC,4,st*(.35+.65*d/l),0,0,r)}
        bb.add(o.x+cos(z.va)*l*.96,1,o.y+sin(z.va)*l*.96,(z.let?.5:1)*(z.stor?1.8:1),(z.let?.4:.8)*(z.stor?1.8:1),SKUMC,5,st*1.1,0,0,r);if(!z.let){for(let i=0;i<3;i++)bb.add(o.x+cos(z.va)*l*(.4+i*.25),1,o.y+sin(z.va)*l*(.4+i*.25),1,.08,[1,1,1],4,st,0,0,r);light(o.x+cos(z.va)*l*.7,1.2,o.y+sin(z.va)*l*.7,0x8ff0ff,10*(1-u))}}
      else if(z.hj==='samler'){const u=1-q;for(let i=0;i<8;i++){const a=i*.785+t*3,d=(1-u)*1.6+.2;bb.add(p.x+cos(z.va)*1+cos(a)*d,1+sin(a*2)*.4*(1-u),p.y+sin(z.va)*1+sin(a)*d,.2,.2,SKUMC,1,u*1.3)}bb.add(p.x+cos(z.va)*1.2,1,p.y+sin(z.va)*1.2,.9*u,.9*u,SKUMC,5,1.4*u,0,0,t*4);light(p.x,1.2,p.y,0xbfefff,9*u)}
      else if(z.hj==='sving'){const l=z.laeng,x=p.x+cos(z.va)*(l-.2),y=p.y+sin(z.va)*(l-.2);kaede([p.x+cos(z.va)*.4,1.1,p.y+sin(z.va)*.4],[p.x+cos(z.va)*(l-1.7),1,p.y+sin(z.va)*(l-1.7)],0);spyd(x,1,y,z.va);dd.add(p.x,1,p.y,l,0,HAVC,2,1.15,.12,.95,-z.va);dd.add(p.x,.95,p.y,l*.92,0,SKUMC,2,.7,.3,.9,-z.va+.15);dd.add(p.x,.06,p.y,l,0,HAVC,5,.35,t);light(x,1.1,y,0x5fd6e6,7)}
      else if(z.hj==='boelge'){const c=cos(z.va),s=sin(z.va),u=Math.min(1,z.l*6);for(let i=0;i<9;i++){const o=(i-4)/4*z.b,h=(1.05-.35*Math.abs(o)/z.b)*(1+.12*sin(t*9+i*2))*u;for(let j=0;j<3;j++)bb.add(z.x-s*o-c*j*.32,h*(.5-.12*j),z.y+c*o-s*j*.32,.85,h*(1-.25*j),j?DYBC:[.16,.62,.8],0,.95-.22*j,i*3+t*2);bb.add(z.x-s*o+c*.2,h*.98,z.y+c*o+s*.2,.5,.3,SKUMC,3,.95*u,i+t*3);if(rnd_()<.35)part.add(z.x-s*o,h,z.y+c*o,[.7,.95,1],.13)}dd.add(z.x,.06,z.y,z.b+.4,0,HAVC,0,.75*u,t);dd.add(z.x-c*1.2,.05,z.y-s*1.2,z.b+.2,0,DYBC,0,.6*u,t*.6);light(z.x,1,z.y,0x40c8f0,9*u)}
      else if(z.hj==='blod'){const u=Math.min(1,gik*3)*Math.min(1,z.l*2);dd.add(z.x,.05,z.y,z.r*.9,0,[.75,.03,.07],0,.95*u,t*.25);dd.add(z.x,.055,z.y,z.r*.8,0,[.5,.02,.05],0,.8*u,-t*.2);dd.add(z.x,.06,z.y,z.r,0,HAVC,5,.6*u,t*.3);
        for(let i=0;i<z.k.bid+1;i++){const a=t*(1.5+.2*i)+i*TAU/(z.k.bid+1),x=z.x+cos(a)*z.r*.78,y=z.y+sin(a)*z.r*.78;for(let j=0;j<3;j++)torn(x-cos(a+PI/2)*j*.1,-.08,y-sin(a+PI/2)*j*.1,(.95-.2*j)*u,a-PI/2,.5,[.45,.58,.66],2.6);bb.add(x,.12,y,.6,.18,[1,.5,.5],3,.6*u,i+t*2)}light(z.x,.8,z.y,0xff2038,7*u)}
      else if(z.hj==='haj'){const o=z.e||z,u=cl(gik/.2,0,1),lk=cl((gik-.17)/.07,0,1),ned=cl((z.l)/.2,0,1);for(let i=0;i<14;i++){const a=i/14*TAU,r=.75*(1-.45*lk);torn(o.x+cos(a)*r,-.25+u*.45,o.y+sin(a)*r,(.75+.2*(i%2))*u*ned,a+PI,-.35+1.05*lk,[1,.98,.94],1.35)}dd.add(o.x,.07,o.y,1.15,0,RODC,1,1.2*q,t);bb.add(o.x,.5,o.y,1.5,1.1*u,[.8,.04,.1],0,.9*q,t)}
      else if(z.hj==='anker'){const f=cl(gik/z.fald,0,1),h=z.nede?0:(1-f*f)*7,op=z.nede&&!z.k.bliv&&!z.k.hiv?cl(z.l/.3,0,1):1;ANK.push([z.x,h-.45-(1-op)*2.4,z.y,.8,z.hiv?-.6:.16,1]);if(!z.nede){dd.add(z.x,.06,z.y,z.r,0,HAVC,5,.5+.8*f,t);dd.add(z.x,.05,z.y,z.r*f,0,DYBC,0,.6,t);kaede([z.x,h+2.3,z.y],[z.x,h+6,z.y],0)}else{kaede([z.x,2.1,z.y],hPkt(p),z.hiv?0:1);dd.add(z.x,.05,z.y,z.r,0,HAVC,z.k.bliv?5:0,.6*Math.min(1,z.l*2),t*.3);if(z.k.bliv&&!z.hiv){let n=0;for(const e of omkring(z,z.r+.6))if(n++<6)kaede([z.x,.5,z.y],[e.x,.75,e.y],.2)}}light(z.x,1.5,z.y,0x5fd6e6,8)}
      else if(z.hj==='kaeber'){const u=Math.min(1,gik*2.5)*Math.min(1,z.l*3),r=z.r,sn=gik<1.35?cl((gik-1.2)/.13,0,1):gik<1.62?1:gik<1.82?1-(gik-1.62)/.2:cl((gik-1.82)/.12,0,1);dd.add(z.x,.05,z.y,r*1.05,0,[.02,.16,.24],0,1*u,t*.8);for(let i=0;i<3;i++)dd.add(z.x,.07+i*.02,z.y,r*(1-i*.27),0,i?SKUMC:HAVC,2,1.1*u,.1+i*.2,.96,t*(5+i*2)+i*2);
        const rej=cl((gik-.35)/.6,0,1);for(let i=0;i<26;i++){const a=i/26*TAU,d=r*(.98-.5*sn);torn(z.x+cos(a)*d,-.5+rej*.45,z.y+sin(a)*d,(i%2?1.9:2.7)*rej*Math.min(1,z.l*4),a+PI,-.45+1.35*sn,[.95,.98,1],3.4)}for(let i=0;i<3;i++)part.add(z.x+(rnd_()-.5)*r*2,rnd_()*2.4,z.y+(rnd_()-.5)*r*2,[.6,.95,1],.15);light(z.x,1.4,z.y,0x38c4dc,14*u)}
      else if(z.hj==='hval'){const u=gik/z.m,h=u<.3?blid(u/.3):u<.62?1:1-blid((u-.62)/.38),k=z.s*.82;{const th=1.25-2.5*cl((u-.08)/.84,0,1),w=(cl(u,0,1)*2-1)*2.1*k,o=.9*k;HVA.push([z.x+(w-cos(th)*o)*hx,sin(cl(u*1.05,0,1)*PI)*3.1*k-1.5*k-sin(th)*o,z.y+(w-cos(th)*o)*hy,Math.atan2(hx,hy),PI/2-th,k])}dd.add(z.x,.06,z.y,z.r,0,HAVC,5,.9*q,t);dd.add(z.x,.05,z.y,z.r,0,[.05,.3,.42],0,.95*Math.min(1,q*2),t*.5);for(let i=0;i<12;i++){const a=i*TAU/12+z.m;bb.add(z.x+cos(a)*1.5*k,.3*h+.15,z.y+sin(a)*1.5*k,.8,.7*h,i%2?SKUMC:HAVC,i%2?3:0,.4*q,i+t*2)}for(let i=0;i<3;i++)part.add(z.x+(rnd_()-.5)*3,rnd_()*3,z.y+(rnd_()-.5)*3,[.85,.98,1],.16);light(z.x+1.6,2.6,z.y+1.6,0x8fdcff,5*q)}}
    const Q=p.vej2;if(Q&&Q.id==='soeroever'&&p.vejU>0&&!p.dead){const l=Q.u.r;for(const v of[Q.va||0,(Q.va||0)+PI]){kaede([p.x+cos(v)*.4,1.1,p.y+sin(v)*.4],[p.x+cos(v)*(l-1.6),1,p.y+sin(v)*(l-1.6)],0);spyd(p.x+cos(v)*l,1,p.y+sin(v)*l,v);dd.add(p.x,1,p.y,l,0,HAVC,2,1.05,.12,.95,-v)}dd.add(p.x,.06,p.y,l,0,HAVC,5,.6,t*.4);light(p.x,1.4,p.y,0x2fd0b0,10)}
    else if(Q&&Q.id==='hvaldraeber'&&p.vejU>0&&!p.dead){dd.add(p.x,.05,p.y,2.1,0,SKUMC,5,.65,t*.4);dd.add(p.x,.05,p.y,2.4,0,[.05,.3,.42],0,.6,-t*.3);light(p.x,1.3,p.y,0xbfefff,6)}
    if(p.hjD>G.t&&!p.dead){const u=Math.min(1,(p.hjD-G.t)*2);for(let i=0;i<10;i++){const a=i*TAU/10+t*2;bb.add(p.x+cos(a)*.75,.5+.4*sin(t*3+i*2)+.3,p.y+sin(a)*.75,.4,.3,SKUMC,3,.55*u,i+t)}dd.add(p.x,.06,p.y,1.1,0,HAVC,5,.6*u,t)}
    nettene()}})();

/* ---------- Testknappen ----------
   Den ligger sammen med de andre testknapper (hop.js) og er væk, til koden er tastet. Helten er hop.js' testhelt, så den rigtige helt venter uændret, og intet gemmes. */
if(typeof hopLevel==='function'){
  const HJL=[10,20,30,36,40],SLOTS=['harpkast','entring','kaedesving'],hvad=l=>l===10?'Alle evner er åbne':l===20?'Evner på højere rang':l===30?'Vælg mellem de to veje':l===36?'Vejens evne og ultimative':'Alt er åbent';
  window.harpStart=lv=>{const foer=iHop()&&H.hopLv&&H.cls==='harpun';hopLevel('harpun',lv,1);if(!foer)H.slots=[...SLOTS];
    if(lv<30){for(const k in HOPT.udstyr)H.gear[k]=makeItem(lv,{k:k==='r2'?'r':k,q:Math.min(2,HOPT.udstyr[k])});H.gold=2000;calc();G.p.hp=S.hp;G.p.mp=S.mp;closeAll();for(const e of G.foes)if(e.oev){e.max*=.45;e.hp=e.max}}
    HELT3D.hent('harpun').catch(()=>{});window.hud&&hud()};
  const vindue=()=>{show('way');$('way').innerHTML=`<div class="panel big">${head('Test: Harpunjægeren')}<div class="areas"><p class="hint" style="grid-column:1/-1;margin:0">Den første helt til del 2. Figuren er lånt, til den rigtige bliver lavet. Du spiller med en testhelt, og intet bliver gemt. Du lander ved en flok, der står stille, til du slår.</p><div class="rejs" style="grid-column:1/-1;padding:0">${HJL.map(l=>`<button data-harp="${l}" class="${iHop()&&H.hopLv===l&&erHj()?'on':''}"><b>Niveau ${l}</b><span>${hvad(l)}</span></button>`).join('')}</div>${iHop()?'<div class="row" style="grid-column:1/-1"><button class="btn alt" data-do="hopslut">Tilbage til min helt</button></div>':''}</div></div>`};
  const o0=window.testOpt;window.testOpt=()=>'<button class="btn" data-do="harp">Test: Harpunjægeren</button>'+(o0?o0():'');
  const u0=window.uiHook;window.uiHook=(b,d)=>{if(d.do==='harp'){SFX.ui();vindue();return true}if(d.harp){SFX.ui();harpStart(+d.harp);return true}return u0?u0(b,d):false}}
