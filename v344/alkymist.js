/* DREADKNELL: Alkymisten, den anden helt til del 2. Endnu kun til at prøve: helten findes kun som testhelt, kan ikke vælges under Ny helt og bliver aldrig gemt.
   Alt om helten ligger i denne ene fil, bygget over samme læst som harpun.js: data, regler, tegning, våbnet og testknappen. Intet andet i spillet kender den. `python3 tools/app.py` fjerner filen og dens tekster fra begge iPhone-udgaver (--ios og --butik), og tools/t-alkymist.js prøver det.
   Det nye greb er, at tingene reagerer med hinanden på jorden. Der er kun tre reaktioner, og de står samlet i akTaend og akFrys:
     olie + ild = et hav af flammer · giftsky + ild = et brag · giftsky + frost = krystaller, der splintres og holder fjenderne fast
   Hver tredje flaske, helten kaster som almindeligt angreb, er ild og kan tænde det, der ligger. Tallene står i AKT og på evnerne.
   Figuren og ikonerne er lånt, til de rigtige bliver lavet. Flasken, tønden og kassen er bygget her af simple former. */
'use strict';
const AKT={fart:13,bund:.16,sprojt:1.15,flam:1.7,flamTid:4,flamTik:.14,brag:5,bragR:.5,krystal:6,tik:.5,max:7,tung:1.12};   // flaskens fart og mindste tid i luften, hvor bredt den almindelige sprøjter, skaden i de tre reaktioner som del af pølens egen, sekunder mellem to tik, og højst så mange pøle på én gang
const GFTC=[.35,1,.18],OLIEC=[.35,.22,.5],AILDC=[1,.42,.08],AFROC=[.45,.82,1],SYREC=[.8,1,.12],BRYGC=[1,.62,.2],ROEGC=[.62,.66,.6];
const akReg=(o,k,v)=>Object.defineProperty(o,k,{value:v,enumerable:false,configurable:true,writable:true}),erAk=()=>!!H&&H.cls==='alkymist';

/* ---------- Data ---------- */
akReg(CLS,'alkymist',{n:'Alkymist',look:'alkymist',d:'Kaster flasker, der reagerer med hinanden på jorden: ild tænder olie, og gift springer i luften. Hver tredje flaske er ild.',col:'#a8e05a',fxc:[.55,1,.25],lc:0x9be04a,main:'ene',base:{str:9,dex:13,vit:12,ene:20},hp:76,hpl:9.2,tough:.9,mp:70,mpl:4.8,
  atk:{t:.52,ranged:1,mul:.72,spd:13.5,l:.62},wp:'flask',
  br:['Ild','Gift','Eliksirer'],sk:[
  {id:'ildkolbe',b:0,t:0,n:'Ildkolbe',ic:'fire',cost:11,cd:2.6,use:'ildkolbe',sigt:1,at:1,range:7,r:1.7,mul:2.1,burn:.25,c:AILDC,d:'En kolbe med ild. Den tænder olie og sprænger giftskyer.',valg:[
    {n:'Tre kolber',d:'Du kaster tre kolber i en vifte.',m:{num:3,mul:1.15}},
    {n:'Vedvarende ild',d:'Ilden bliver liggende og brænder i fire sekunder.',m:{baal:4,mul:1.7}}]},
  {id:'giftsky',b:1,t:0,n:'Giftsky',ic:'lig',cost:14,cd:5,use:'giftsky',sigt:1,at:1,range:7,r:2.3,dur:5,mul:.52,c:GFTC,d:'En sky af gift, der bliver hængende. Rammer du den med ild, springer den. Rammer du den med frost, bliver den til krystaller.',valg:[
    {n:'Krybende tåge',d:'Skyen er større og kryber selv efter fjenderne.',m:{kryb:1.9,r:2.7,mul:.5}},
    {n:'Hosteanfald',d:'Fjender i skyen hoster og må stå stille igen og igen.',m:{host:.6,mul:.55}}]},
  {id:'frostkolbe',b:2,t:0,n:'Frostkolbe',ic:'ice',cost:13,cd:4,use:'frostkolbe',sigt:1,at:1,range:7,r:2,mul:2,slow:2.5,stun:.7,c:AFROC,d:'En kolbe med frost. Den gør fjenderne stive af kulde et øjeblik og derefter langsomme.',valg:[
    {n:'Glasskår',d:'Kolben splintres, og ti skår flyver ud til alle sider.',m:{skaar:10,mul:1.7}},
    {n:'Rimtæppe',d:'Jorden bliver liggende frossen i fem sekunder.',m:{rim:5,mul:1.8}}]},
  {id:'oliekolbe',b:0,t:1,n:'Oliekolbe',ic:'drop',cost:12,cd:4.5,use:'oliekolbe',sigt:1,at:1,range:7,r:2.3,dur:8,mul:1.5,c:OLIEC,d:'En pøl af olie, som fjenderne går langsomt i. Tænd den med ild.',valg:[
    {n:'Den store dunk',d:'Pølen er meget større og ligger længere.',m:{r:3.1,dur:11}},
    {n:'Klæbrig olie',d:'Fjenderne hænger fast i olien, og den brænder hårdere.',m:{klister:.9,mul:1.9}}]},
  {id:'bryg',b:0,t:2,n:'Stærkere bryg',ic:'fire',p:{ed:7,burn:2},d:'+7 % skade og +2 % brændende skade pr. rang.'},
  {id:'fyrvaerk',b:0,t:3,n:'Fyrværkeri',ic:'meteor',cost:26,cd:10,use:'fyrvaerk',sigt:1,at:1,range:6,naer:7,num:12,every:.2,r:1.15,mul:1.3,burn:.15,c:AILDC,d:'En kasse med raketter. De finder selv fjenderne og tænder alt, de rammer.',valg:[
    {n:'Kanonslag',d:'Til sidst springer hele kassen.',m:{kanon:6,kanonR:3.2}},
    {n:'Lang lunte',d:'Der er seks raketter mere i kassen.',m:{num:18,mul:1.15}}]},
  {id:'syrebad',b:1,t:1,n:'Syrebad',ic:'drop',cost:13,cd:4.5,use:'syrebad',sigt:1,at:1,range:7,r:2,mul:2.4,aets:1.18,dur:5,c:SYREC,d:'Syre, der æder rustningen. De, der bliver ramt, tager 18 % mere skade i fem sekunder.',valg:[
    {n:'Kongevand',d:'De tager 30 % mere skade i stedet.',m:{aets:1.3}},
    {n:'Syreregn',d:'Det regner med syre på stedet tre gange.',m:{num:3,mul:1.25}}]},
  {id:'koncentrat',b:1,t:2,n:'Koncentrat',ic:'eye',p:{ed:4,crit:1.5},d:'+4 % skade og +1,5 % kritisk chance pr. rang.'},
  {id:'smitte',b:1,t:3,n:'Smitte',ic:'skull',cost:22,cd:8,use:'smitte',sigt:1,at:1,range:7,r:1.6,dur:6,mul:2.2,gift:.32,spring:3,spredR:3.4,c:GFTC,d:'De, der bliver ramt, er forgiftet i seks sekunder. Dør en af dem, springer smitten til tre andre.',valg:[
    {n:'Epidemi',d:'Smitten springer også, mens de lever.',m:{epidemi:1.6}},
    {n:'Bristefærdig',d:'De smittede brister, når de dør, og rammer alle omkring sig.',m:{brist:3.6,bristR:2.3}}]},
  {id:'fingre',b:2,t:1,n:'Øvede fingre',ic:'hand',p:{as:3,cdr:1.5},d:'+3 % angrebsfart og 1,5 % kortere ventetid pr. rang.'},
  {id:'mave',b:2,t:2,n:'Hærdet mave',ic:'heart',p:{hpp:5,arm:4},d:'+5 % liv og +4 rustning pr. rang.'},
  {id:'styrkebryg',b:2,t:3,n:'Styrkebryg',ic:'pot',cost:20,cd:14,use:'styrkebryg',dur:8,dpp:22,ms:12,mul:3.4,r:1.5,range:7,c:BRYGC,d:'Du tømmer flasken i én slurk og kaster den efter den nærmeste. I otte sekunder gør du 22 % mere skade og løber hurtigere.',valg:[
    {n:'Bjørneblod',d:'Du tager også 25 % mindre skade, så længe brygget virker.',m:{skind:.25}},
    {n:'Kviksølv',d:'Du kaster også hurtigere, og dine evner er hurtigere klar.',m:{as:22,cdr:15}}]}]});
akReg(BASES,'flask',[['Skrabet kolbe','kolbe0',7],['Blyglas','kolbe1',8],['Den sorte retort','kolbe2',9]]);
akReg(GUARD,'alkymist',{n:'Røgbombe',ic:'orb',t:.55,fine:.17,cd:6,ok:2.4,cut:1,mul:1,r:2.8,push:1,roeg:2.4,d:'Knus en røgbombe for dine fødder lige før et slag. Fjenderne kan ikke se dig i røgen, og du løber hurtigere. Skud flyver tilbage.'});
akReg(ULT,'alkymist',{n:'Den store blanding',ic:'pot',lv:3,use:'blanding',r:5,mul:3,tik:.42,slut:9,d:'Alt, hvad du har i tasken, på én gang. Først frost, så gift, og til sidst ild.'});
akReg(VEJE,'alkymist',[
  {id:'pyroman',n:'Pyroman',col:'#ff9a3a',ord:'Tønder, flammer og store brag',d:'Læg olie og gift ud, og sæt ild til det hele. Dine reaktioner når længere ud.',
    pas:{n:'Kort lunte',ic:'fire',d:'Du gør 12 % mere skade mod det, der brænder, og dine tre reaktioner er 25 % større.',mod:.12,stor:1.25,klip:{liv:14,n:6,ekstra:[['Skade mod brændende fjender',100,112,'%']]}},
    ev:{ic:'fire',cost:30,cd:9,use:'krudttoende',sigt:1,at:1,range:7,r:3.2,mul:12,stun:.8,lunte:1.2,foer:1.25,c:AILDC,n:'Krudttønde',d:'En tønde krudt med tændt lunte. Rammer du den med ild, før den selv springer, slår den endnu hårdere.'},
    ult:{n:'Hele hylden',ic:'fire',lv:3,use:'pyroman',dur:8,every:.34,num:2,naar:7.5,r:1.6,mul:1.45,slut:8,slutR:4.8,vaern:.35,d:'I otte sekunder kaster du alt på hylden. Kolber med ild regner ned over fjenderne, og til sidst kommer det store brag.'}},
  {id:'giftmester',n:'Giftmester',col:'#7fe04a',ord:'Gift, der breder sig af sig selv',d:'Smit den første, og lad resten klare sig selv. Forgiftede fjender er svage.',
    pas:{n:'Langsom gift',ic:'lig',d:'Forgiftede fjender tager 10 % mere skade og slår 12 % svagere.',mod:.1,svag:.12,klip:{slags:'evne',brug:'giftsky',liv:16,n:6,d:3.2,m:'Skade i klippet',ekstra:[['Skade mod forgiftede fjender',100,110,'%']]}},
    ev:{ic:'lig',cost:30,cd:11,use:'pestkolbe',sigt:1,at:1,range:7,r:3.1,dur:7,mul:.85,gift:.3,kryb:2.4,c:GFTC,n:'Pestkolbe',d:'En tung, grøn tåge, der jager fjenderne og smitter alle, den rører.'},
    ult:{n:'Den grønne time',ic:'lig',lv:3,use:'giftmester',dur:8,every:.45,r:4,mul:1.45,gift:.3,slut:8,slutR:4.8,vaern:.35,fart:20,d:'Tågen følger dig i otte sekunder. Alle, der kommer nær, bliver forgiftet, og til sidst bliver tågen til krystal og springer.'}}]);
Object.assign(BEGGE,{
  ildkolbe:{d:'Tre kolber i en vifte, og ilden bliver liggende efter dem alle.',m:{mul:1}},
  giftsky:{d:'Den store sky kryber efter fjenderne, og de hoster i den.',m:{mul:.5}},
  frostkolbe:{d:'Skårene flyver ud til alle sider, og jorden bliver liggende frossen.',m:{mul:1.6}},
  oliekolbe:{d:'En stor pøl, som fjenderne hænger fast i.',m:{mul:1.7}},
  fyrvaerk:{d:'Seks raketter mere, og til sidst springer hele kassen.',m:{mul:1.1}},
  syrebad:{d:'Kongevand regner ned tre gange.',m:{mul:1.15}},
  smitte:{d:'Smitten springer, mens de lever, og de brister, når de dør.'},
  styrkebryg:{d:'Du tager mindre skade, kaster hurtigere, og dine evner er hurtigere klar.'}});
/* fire legendariske ting. De falder kun til den, der har evnen (powOk i game.js) */
Object.assign(POW,{ekkokolbe:'Et øjeblik efter falder der en ildkolbe mere det samme sted.',nysky:'Når en giftsky reagerer, bliver der en mindre sky tilbage.',oliespor:'Når du ruller, taber du en pøl olie bag dig.',superspreder:'Smitten springer til dobbelt så mange.'});
Object.assign(POWSK,{ekkokolbe:'ildkolbe',nysky:'giftsky',oliespor:'oliekolbe',superspreder:'smitte'});
UNI.push({k:'w',c:'flask',n:'Flasken uden bund',s:{dmg:8,ed:32,as:8,ene:7},pw:'ekkokolbe',lv:6},{k:'a',n:'Det plettede forklæde',s:{arm:36,hp:55,ene:8},pw:'nysky',lv:4},{k:'b',n:'Støvler med svedne såler',s:{arm:14,ms:12,cdr:6,hp:30},pw:'oliespor',lv:8},{k:'m',n:'Den sidste patients navneskilt',s:{ed:18,crit:5,hp:35},pw:'superspreder',lv:12});

/* ---------- Det, der ligger på jorden, og de tre reaktioner ----------
   En pøl er en zone med ak:'olie', 'gas', 'flam' eller 'rim'. mul er skaden pr. rang fra evnen. */
const akI=id=>erAk()?vejPas(id):null,akStor=()=>{const I=akI('pyroman');return I?I.stor:1};
const akSyn=(ak,o,l,x={})=>{const z={x:o.x,y:o.y,r:.1,l,m:l,own:1,tavs:1,d:5,a:.01,ak,...x};G.zones.push(z);return z};
function akPoel(ak,o,r,l,mul,x={}){const L=G.zones.filter(z=>z.ak===ak&&z.l>0&&!z.react);if(L.length>=AKT.max)L[0].l=Math.min(L[0].l,.1);const z=akSyn(ak,o,l,{rr:r,mul,t:.1,sd:R()*9,...x});
  if((ak==='olie'||ak==='gas')&&G.zones.some(q=>q.ak==='flam'&&q.l>.2&&dist(q,z)<q.rr+r*.7))om(.3,()=>akReager(z,'ild'));return z}
const akOrd=(o,t,c)=>{if(every('akOrd'+t,1.2))say({x:o.x,y:o.y},t,c,20,2.2)};
/* ild over et sted: alt, der kan brænde og ligger inden for r, tænder. Det går videre fra pøl til pøl */
function akTaend(o,r){for(const z of G.zones){if(z.l<=0||z.react)continue;if((z.ak==='olie'||z.ak==='gas')&&dist(z,o)<z.rr+r*.6){z.react=1;om(.07,()=>akReager(z,'ild',1))}else if(z.ak==='toende'&&!z.lagt&&dist(z,o)<r+.8){z.lagt=1;om(.05,()=>akToende(z,1))}}}
/* frost gør gift til krystal */
function akFrys(o,r){for(const z of G.zones)if(z.ak==='gas'&&z.l>0&&!z.react&&dist(z,o)<z.rr+r*.6){z.react=1;om(.07,()=>akReager(z,'frost',1))}}
function akReager(z,med,klar){if(z.l<=0||z.react&&!klar)return;z.react=1;const l=z.l,s=akStor(),o={x:z.x,y:z.y};z.l=0;
  if(z.ak==='olie'){const r=z.rr*s;akOrd(o,'Flammehav!','#ffb050');medArt({k:'ild',id:'oliekolbe'},()=>{slam(o,r,z.mul*AKT.flam,{burn:.3,w:1.8},AILDC,1.5);akPoel('flam',o,r,AKT.flamTid,z.mul*AKT.flamTik)});burst(o,20,['#ffb050','#ff5a20','#ffe0a0'],5,120);akTaend(o,r)}
  else if(z.ak==='gas'){const rest=Math.min(6,Math.floor(l/AKT.tik));if(med==='ild'){const r=z.rr*s+AKT.bragR;akOrd(o,'Brag!','#d8ff7a');medArt({k:'ild',id:'giftsky'},()=>slam(o,r,z.mul*(AKT.brag+rest*.7),{burn:.2,w:3.4,stun:.4},[.8,1,.2],2.4));burst(o,26,['#d8ff5a','#ffb050','#7ae02a'],7,130);akTaend(o,r)}
    else{const r=z.rr*s;akOrd(o,'Krystal!','#bfefff');medArt({k:'is',id:'giftsky'},()=>slam(o,r,z.mul*(AKT.krystal+rest*.6),{slow:3,w:2.6,stun:1.5},AFROC,1.8));akSyn('krystal',o,1.1,{rr:r,sd:z.sd});burst(o,24,['#bfffe0','#8fe8ff','#e8fff0'],6,120);SFX.crack()}
    if(S.pw.has('nysky')&&!z.lille)om(.35,()=>akPoel('gas',o,z.rr*.75,3,z.mul*.8,{lille:1,k:z.k,g:z.g}))}}
/* giften i kroppen: {l tid tilbage, t til næste tik, m skade pr. tik, k evnen} */
function akSmit(e,l,m,k){if(e.hp<=0||e.friend||e.born>0)return;const g=e.akG;if(g&&g.m>m)g.l=Math.max(g.l,l*.7);else e.akG={l,t:g?g.t:AKT.tik,m,k,ep:k.epidemi||0}}
function akSpred(e,g){const k=g.k,n=(k.spring||0)*(S.pw.has('superspreder')?2:1);if(!n)return;let i=0;for(const q of omkring(e,k.spredR).filter(q=>q!==e&&!q.akG).sort((a,b)=>dist(a,e)-dist(b,e)).slice(0,n)){i++;akSyn('spring',e,.3,{til:q,x0:e.x,y0:e.y});akSmit(q,Math.max(3.5,g.l),g.m,k)}return i}

/* ---------- Kast ---------- */
const akMaal=(p,e,l,k)=>{const t=maalEl(p,e,l),d=Math.min(k.range+.5,dist(t,p)),a=Math.atan2(t.y-p.y,t.x-p.x),f=Math.max(.3,tilMur(p,a,d)-.1);return{x:p.x+Math.cos(a)*f,y:p.y+Math.sin(a)*f}};
/* flasken flyver i en bue og går i stykker, når den lander. f: hvad der så sker */
function akKast(t,c,f,x={}){const p=G.p,fra=x.fra||p,d=dist(t,fra),l=Math.max(AKT.bund,d/AKT.fart)*(x.tid||1);if(!x.fra){p.akUde=G.t+.16;SFX.swing(0,1)}akSyn('kast',{x:fra.x,y:fra.y},l+.02,{x0:fra.x,y0:fra.y,t0:{x:t.x,y:t.y},c,h:x.h||.9+d*.16,h0:x.h0??1.35,form:x.form||'flaske',s:x.s||1});om(l,()=>{SFX.smash();burst(t,6,['#dff4e0','#9fc4b0'],3,60);f(t)})}
const akEvne=(p,e,man,k,l=3.5)=>{if(!man)aim(e);p.cast=.26;return akMaal(p,e,l,k)};
Object.assign(NYE,{
  ildkolbe(p,k,m,e,st,c,lc,man){const t=akEvne(p,e,man,k),n=(k.num||1)+(S.pw.has('extra')?1:0),d=Math.max(1.5,dist(t,p)),a=Math.atan2(t.y-p.y,t.x-p.x),ned=q=>{slam(q,k.r,m,{burn:k.burn,w:1.8},AILDC,1);burst(q,10,['#ffb050','#ff5a20'],4,70);akTaend(q,k.r);if(k.baal)akPoel('flam',q,k.r*.95,k.baal,m*.12)};
    for(let i=0;i<n;i++){const v=a+(i-(n-1)/2)*Math.min(.55,1.9/d),f=Math.max(.4,tilMur(p,v,d)-.1),q={x:p.x+Math.cos(v)*f,y:p.y+Math.sin(v)*f};akKast(q,AILDC,ned)}
    if(S.pw.has('ekkokolbe'))om(.45,()=>akKast(t,AILDC,q=>{slam(q,k.r,m*.8,{burn:k.burn,w:1.6},AILDC,1);akTaend(q,k.r)}));return 1},
  oliekolbe(p,k,m,e,st,c,lc,man){akKast(akEvne(p,e,man,k),OLIEC,t=>{slam(t,k.r*.8,m*.6,{w:1,slow:.8},OLIEC,.5);akPoel('olie',t,k.r,k.dur,m,{klister:k.klister})});return 1},
  giftsky(p,k,m,e,st,c,lc,man){akKast(akEvne(p,e,man,k),GFTC,t=>{SFX.bolt('gift');akPoel('gas',t,k.r,k.dur,m,{k})});return 1},
  pestkolbe(p,k,m,e,st,c,lc,man){akKast(akEvne(p,e,man,k),GFTC,t=>{SFX.boom('gift');akPoel('gas',t,k.r,k.dur,m,{k,pest:1,g:m*k.gift})},{s:1.5});return 1},
  frostkolbe(p,k,m,e,st,c,lc,man){akKast(akEvne(p,e,man,k),AFROC,t=>{slam(t,k.r,m,{slow:k.slow,stun:k.stun,w:1.8},AFROC,1);burst(t,12,['#bfefff','#eaf8ff'],4,80);akFrys(t,k.r);akSyn('rimblink',t,.5,{rr:k.r});if(k.rim)akPoel('rim',t,k.r*1.1,k.rim,m*.07);
    if(k.skaar)for(let i=0;i<k.skaar;i++){const a=i/k.skaar*TAU+.2;shoot({x:t.x+Math.cos(a)*.3,y:t.y+Math.sin(a)*.3},a,12,0,{mine:1,mul:m*.3,l:.42,s:.5,pierce:2,cc:AFROC,lc:0x8fdcff,st:{w:.8,slow:1},glas:1})}});return 1},
  syrebad(p,k,m,e,st,c,lc,man){const t=akEvne(p,e,man,k),ned=q=>{for(const f of omkring(q,k.r))f.akS={l:k.dur,x:k.aets};slam(q,k.r,m,{w:1.6},SYREC,.8);SFX.bolt('gift');akSyn('syre',q,.9,{rr:k.r,sd:R()*9})};akKast(t,SYREC,ned);for(let i=1;i<(k.num||1);i++)om(i*.5,()=>akKast({x:t.x+rnd(-.5,.5),y:t.y+rnd(-.5,.5)},SYREC,ned,{fra:{x:t.x,y:t.y-.6},h0:6,h:.2,tid:2.2}));return 1},
  smitte(p,k,m,e,st,c,lc,man){akKast(akEvne(p,e,man,k),GFTC,t=>{SFX.bolt('gift');slam(t,k.r,m,{w:1.4},GFTC,.8);for(const f of omkring(t,k.r))akSmit(f,k.dur,m*k.gift,k);akSyn('syre',t,.7,{rr:k.r,c:GFTC,sd:R()*9})});return 1},
  fyrvaerk(p,k,m,e,st,c,lc,man){akKast(akEvne(p,e,man,k,2.5),AILDC,t=>{const z=akSyn('kasse',t,k.num*k.every+.7,{k,sd:R()*9});let sidst=null;
      for(let i=0;i<k.num;i++)om(.35+i*k.every,()=>{const L=omkring(t,k.naer).filter(q=>q.awake!==false),f=L.length?(L.length>1&&R()<.75?pick(L.filter(q=>q!==sidst)):pick(L)):null,a=R()*TAU;sidst=f;z.skud=G.t;const q=f?{x:f.x,y:f.y}:{x:t.x+Math.cos(a)*rnd(1.5,4),y:t.y+Math.sin(a)*rnd(1.5,4)};SFX.dash();
        const fl=akSyn('kast',t,.36,{x0:t.x,y0:t.y,t0:q,c:AILDC,h:2.4,h0:.5,form:'raket',s:1});om(.34,()=>{const o=f&&f.hp>0&&dist(f,q)<2.2?{x:f.x,y:f.y}:q;slam(o,k.r,m,{burn:k.burn,w:1.3},pick([AILDC,[1,.75,.25],[1,.3,.45]]),.5);burst(o,9,['#ffd060','#ff6a4a','#fff0c0'],5,80);akTaend(o,k.r)})});
      if(k.kanon)om(.5+k.num*k.every,()=>{z.l=0;slam(t,k.kanonR,m*k.kanon,{burn:.3,stun:.7,w:4},AILDC,2.4);burst(t,28,['#ffd060','#ff6a4a','#fff0c0'],8,150);akTaend(t,k.kanonR)})},{form:'kasse'});return 1},
  styrkebryg(p,k,m,e){p.cast=.26;heal(S.hp*.06);SFX.item();const s={dpp:k.dpp,ms:k.ms};if(k.as)s.as=k.as;if(k.cdr)s.cdr=k.cdr;addBuff(k.n,k.dur,s,k.ic);p.akB=G.t+k.dur;p.akSk=k.skind?G.t+k.dur:0;ring(p.x,p.y,1.6,BRYGC,0xffb040,6,.45);burst(p,14,['#ffc24a','#fff0b0'],3,110);
    const f=target(k.range);if(f&&los(p,f)){aim(f);om(.12,()=>akKast({x:f.x,y:f.y},BRYGC,t=>slam(t,k.r,m,{w:2.4,stun:.4},BRYGC,1)))}return 1},
  pyroman(p,k,m,e,st,c,lc,man){akKast(akEvne(p,e,man,k),AILDC,t=>{const z=akSyn('toende',t,k.lunte+.4,{k,mul:m});om(k.lunte,()=>{if(!z.lagt){z.lagt=1;akToende(z,0)}})},{form:'toende',s:1,tid:1.2});return 1},
  giftmester(p,k,...x){return NYE.pestkolbe(p,k,...x)}});
function akToende(z,ild){const k=z.k,s=akStor(),o={x:z.x,y:z.y};z.l=0;medArt(artTil.pyroman,()=>{slam(o,k.r*s,z.mul*(ild?k.foer:1),{burn:.3,stun:k.stun,w:4.4},AILDC,3);akPoel('flam',o,k.r*.75,2.5,z.mul*.03)});burst(o,30,['#ffd060','#ff6a4a','#6a4426'],8,150);akTaend(o,k.r*s)}

/* ---------- Den ultimative evne og vejene ---------- */
ULTF.blanding=(p,u)=>{p.ulT=.45;p.cast=.45;const e=midtI(p,7,3.2)||p,o={x:e.x,y:e.y};akKast(o,BRYGC,()=>{},{s:2.2,tid:.8});
  om(.5,()=>{akSyn('blanding',o,1.75,{rr:u.r});SFX.boom('is');slam(o,u.r,u.mul,{slow:3,stun:1.3,w:3},AFROC,1.6);burst(o,20,['#bfefff','#fff'],6,120)});
  for(let i=0;i<5;i++)om(.8+i*.2,()=>{for(const f of omkring(o,u.r)){hitFoe(f,u.tik,0,0,{w:.4});f.stun=Math.max(f.stun,f.boss?0:.25)}if(!i)SFX.bolt('gift')});
  om(1.95,()=>{SFX.crack();slam(o,u.r+.4,u.slut,{burn:.4,stun:1,w:5.5},AILDC,3.4);burst(o,40,['#ffd060','#ff6a4a','#d8ff5a','#fff'],9,170);akPoel('flam',o,u.r*.7,3,u.slut*.03);akTaend(o,u.r)})};
Object.assign(VEJULT,{
  pyroman:{start(p,u,q){wave(p,3,1.4,{w:3,burn:.3});q.t=.2},
    tik(p,u,q,d){if((q.t-=d)>0)return;q.t=u.every;const L=omkring(p,u.naar).filter(e=>los(p,e)).sort(()=>R()-.5);for(let i=0;i<u.num;i++){const f=L[i%Math.max(1,L.length)],a=R()*TAU,l=rnd(1.5,4.5),t=f?{x:f.x+(i<L.length?0:rnd(-1,1)),y:f.y+(i<L.length?0:rnd(-1,1))}:{x:p.x+Math.cos(a)*l,y:p.y+Math.sin(a)*l};
        akKast(t,AILDC,o=>{slam(o,u.r,u.mul,{burn:.2,w:1.4},AILDC,.8);akTaend(o,u.r)},{fra:p,tid:.75});p.akUde=G.t+.1}if(p.cast<=0)p.cast=.2},
    slut(p,u){slam(p,u.slutR,u.slut,{burn:.4,stun:.8,w:5},AILDC,3.2);burst(p,36,['#ffd060','#ff6a4a','#fff0c0'],8,150);akTaend(p,u.slutR)}},
  giftmester:{start(p,u,q){wave(p,3,1.4,{w:2});q.t=.2},
    tik(p,u,q,d){if((q.t-=d)>0)return;q.t=u.every;const k={...(SK('smitte')||{}),spring:2,spredR:3.4,epidemi:0,brist:0};for(const e of omkring(p,u.r)){hitFoe(e,u.mul,0,0,{w:.5,slow:.5});akSmit(e,4,u.mul*u.gift,k)}if(every('akTime',.9))SFX.bolt('gift')},
    slut(p,u){slam(p,u.slutR,u.slut,{slow:3,stun:1.1,w:4.5},[.5,1,.6],3);akSyn('krystal',p,1.2,{rr:u.slutR*.85,sd:3});SFX.crack();burst(p,36,['#bfffb0','#7ae02a','#e8fff0'],8,140)}}});
if(typeof HELTEORD!=='undefined')akReg(HELTEORD,'alkymist',{ult:['']});   // helten har ingen stemme endnu og tier (helteord.js)
for(const v of VEJE.alkymist){Object.assign(v.ev,{id:v.id,b:-1,t:4,vej:v.id});Object.assign(v.ult,{ikon:'ult_'+v.id,foel:v.id});CLS.alkymist.sk.push(v.ev);
  ULTF[v.id]=(p,u)=>{p.ulT=.3;p.cast=.3;p.vejU=u.dur;const q=p.vej2={id:v.id,u,t:.3};if(u.fart)addBuff(u.n,u.dur,{ms:u.fart},u.ic);VEJULT[v.id].start(p,u,q)}}
akReg(ULTGL,'alkymist',ULT.alkymist);Object.defineProperty(ULT,'alkymist',{enumerable:false,configurable:true,get:()=>erAk()&&vejUlt()||ULTGL.alkymist});
Object.assign(ARTER,{ildkolbe:'ild',oliekolbe:'knus',giftsky:'gift',frostkolbe:'is',syrebad:'gift',smitte:'gift',fyrvaerk:'ild',styrkebryg:'knus',pyroman:'ild',giftmester:'gift'});
for(const id of['ildkolbe','oliekolbe','giftsky','frostkolbe','syrebad','smitte','fyrvaerk','styrkebryg','pyroman','giftmester'])artTil[id]={k:ARTER[id],id};
VAABENART.alkymist='gift';Object.assign(ULTFOEL,{alkymist:{k:'ild',l:2.4,sidst:1.95},pyroman:{k:'ild',l:8.1,sidst:8},giftmester:{k:'gift',l:8.1,sidst:8}});
Object.assign(PROEVE.evne,{ildkolbe:'svaerm',oliekolbe:'svaerm',giftsky:'svaerm',frostkolbe:'svaerm',syrebad:'svaerm',smitte:'svaerm',fyrvaerk:'kreds',styrkebryg:'kreds',krudttoende:'svaerm',pestkolbe:'svaerm'});
Object.assign(SCENE,{ildkolbe:{d:4.2,l:3.4,stil:.4},oliekolbe:{d:3.8,l:4.4,fyld:1,stil:.8},giftsky:{d:3.6,l:6,fyld:1,stil:1},frostkolbe:{d:3.8,l:4,stil:.5},syrebad:{d:3.8,l:4,stil:.5},smitte:{d:3.8,l:7,n:7,mat:1.6,fyld:1,stil:1},fyrvaerk:{d:3.4,l:5.4,fyld:1,rundt:1,stil:.8},styrkebryg:{d:3.4,l:3.6,stil:.4},pyroman:{d:4.2,l:4.2,stil:.6},giftmester:{d:3.8,l:7.4,n:7,fyld:1,stil:1.2},'ult:pyroman':{d:3,l:9.6,n:7,rundt:1,mat:3.5,fyld:1},'ult:giftmester':{d:3,l:9.6,n:7,rundt:1,mat:3.5,fyld:1}});

/* ---------- Det, der sker af sig selv ---------- */
/* det almindelige angreb: en lille flaske, der sprøjter lidt. Den tredje er ild */
const attackAk=attack;attack=function(){const r=attackAk(),p=G.p;if(r&&erAk()&&!p.form&&p.atk>0&&!p.hitDone){p.cast=.26;p.akUde=G.t+p.cdm*.55}return r};
const shootAk=shoot;shoot=function(o,a,v,d,x={}){if(!x.basic||!erAk())return shootAk(o,a,v,d,x);const ild=G.p.big;return shootAk(o,a,v,d,{...x,aoe:AKT.sprojt*(ild?1.35:1),kolb:ild?2:1,cc:ild?AILDC:GFTC,lc:ild?0xff7a30:0x8ae04a,st:{...x.st,art:{k:ild?'ild':'gift'}}})};
const blastAk=blast;blast=s=>{if(!s.kolb)return blastAk(s);const ild=s.kolb>1;ring(s.x,s.y,s.aoe,s.cc,s.lc,1,.28);burst(s,ild?10:6,ild?['#ffb050','#ff5a20']:['#b8f05a','#dff4e0'],3);SFX.smash();crush(s.x,s.y,s.aoe);let n=0;
  for(const e of omkring(s,s.aoe)){const d=dist(e,s);n++;hitFoe(e,s.mul*(d<e.T.r+.45||n<2?1:.4),(e.x-s.x)/(d+.1)*.3,(e.y-s.y)/(d+.1)*.3,s.st||{})}if(n)G.p.mp=Math.min(S.mp,G.p.mp+2.5);if(ild)akTaend(s,s.aoe)};
const hitAk=hitFoe;hitFoe=(e,mul,fx,fy,o={})=>{if(!erAk())return hitAk(e,mul,fx,fy,o);if(e.akS)mul*=e.akS.x;if(e.boss||e.kz)mul*=AKT.tung;if(!o.ally){const P=e.burn>0&&akI('pyroman'),I=e.akG&&akI('giftmester');if(P)mul*=1+P.mod;if(I)mul*=1+I.mod}return hitAk(e,mul,fx,fy,o)};
const hurtAk=hurt;hurt=(d,fra,...x)=>{if(erAk()){if(G.p.akSk>G.t)d*=.75;const I=fra&&fra.akG&&akI('giftmester');if(I)d*=1-I.svag}return hurtAk(d,fra,...x)};
kampHook((t,d)=>{const p=G.p;if(!p||!erAk())return;
  if(t==='enter'||t==='build'){p.akRul=0;if(t==='build'){p.akB=p.akSk=0;for(const z of G.zones)if(z.ak)z.l=0;for(const e of G.foes)if(e.akG){e.akG=null;e.poi=0}}return}
  if(t==='parry'){const g=GUARD.alkymist;akSyn('roeg',p,g.roeg,{rr:g.r,sd:R()*9});addBuff(g.n,2.5,{ms:18},g.ic);for(const e of omkring(p,g.r)){e.stun=Math.max(e.stun,e.boss?0:.8);if(e.boss)hitFoe(e,1.2,0,0,{w:1})}SFX.boom('gift');return}
  if(t==='kill'&&d){const g=d.akG;d.akG=null;d.poi=0;if(g){medArt(artTil.smitte,()=>{akSpred(d,g);if(g.k.brist){const o={x:d.x,y:d.y};om(.12,()=>{slam(o,g.k.bristR,g.m*g.k.brist,{w:2.4},GFTC,1.2);burst(o,16,['#9bff5a','#3a8a1a'],5,110);akSyn('syre',o,.6,{rr:g.k.bristR,c:GFTC,sd:R()*9})})}})}return}
  if(t!=='tick'||G.mode!=='play'||p.dead)return;
  if(S.pw.has('oliespor')&&H.sk.oliekolbe){if(p.dash>0&&!p.akRul&&!p.charge){const k=SK('oliekolbe');akPoel('olie',p,1.5,5,(k.mul||1.5)*.8*(1+.12*(rank('oliekolbe')-1)))}p.akRul=p.dash>0?1:0}
  for(const e of G.foes){const g=e.akG,s=e.akS;if(s&&(s.l-=d)<=0)e.akS=null;if(!g)continue;if(e.hp<=0){continue}e.poi=.2;g.l-=d;
    if((g.t-=d)<=0){g.t=AKT.tik;medArt(artTil.smitte,()=>hitFoe(e,g.m,0,0,{w:.2}));if(e.hp<=0)continue}
    if(g.ep&&(g.ep-=d)<=0){g.ep=g.k.epidemi;medArt(artTil.smitte,()=>akSpred(e,g))}if(g.l<=0){e.akG=null;e.poi=0}}
  for(const z of G.zones){if(!z.ak||z.l<=0)continue;
    if(z.ak==='kast'){const u=clamp(1-(z.l-.02)/(z.m-.02),0,1);z.x=z.x0+(z.t0.x-z.x0)*u;z.y=z.y0+(z.t0.y-z.y0)*u;continue}
    if(z.ak==='olie'){for(const e of omkring(z,z.rr)){e.slow=Math.max(e.slow,e.boss?.12:.35);if(z.klister&&!e.boss){(z.fast=z.fast||new Set());if(!z.fast.has(e)){z.fast.add(e);e.stun=Math.max(e.stun,z.klister*(e.el||e.T.heavy?.5:1))}}}continue}
    if(z.ak==='roeg'){for(const e of omkring(z,z.rr)){e.slow=Math.max(e.slow,e.boss?.1:.4);if(!e.boss)e.cd=Math.max(e.cd,.35)}continue}
    if(z.ak==='gas'&&!z.react){const k=z.k||{};if(k.kryb){let b=null,n=9;for(const e of omkring(z,7)){const l=dist(e,z)-(e.akG&&k.gift?-1.5:0);if(l<n){n=l;b=e}}if(b){const l=dist(b,z),v=Math.min(l,k.kryb*d);if(l>.3){const x=z.x+(b.x-z.x)/l*v,y=z.y+(b.y-z.y)/l*v;if(at(x,y)!==3){z.x=x;z.y=y}}}}
      if((z.t-=d)<=0){z.t=AKT.tik;const L=omkring(z,z.rr);z.n=(z.n||0)+1;medArt({k:'gift',id:z.pest?'giftmester':'giftsky'},()=>{for(const e of L){hitFoe(e,z.mul,0,0,{w:.25});e.poi=.6;if(z.pest)akSmit(e,4,z.g,{spring:2,spredR:3.4})}});if(k.host&&z.n%3===1)for(const e of L)if(!e.boss&&!(e.steady>0)){e.stun=Math.max(e.stun,k.host*(e.el||e.T.heavy?.5:1));e.wind=0;e.tele=0}
        if(!z.pest&&akI('giftmester'))for(const e of L)akSmit(e,2,z.mul*.25,{spring:0})}continue}
    if((z.ak==='flam'||z.ak==='rim')&&(z.t-=d)<=0){z.t=AKT.tik;const ild=z.ak==='flam';medArt({k:ild?'ild':'is'},()=>{for(const e of omkring(z,z.rr))hitFoe(e,z.mul,0,0,ild?{w:.25,burn:.1}:{w:.25,slow:1})})}}
  for(const e of G.foes)if(e.poi>0&&!e.akG)e.poi-=d});
/* det, man ser på jorden, når man selv sigter (raekke.js). De fleste er en cirkel, hvor flasken lander, og den tegner raekke() selv */
{const r0=raekke;raekke=function(k,g){if(k.use==='ildkolbe'&&k.num>1){const p=G.p,m=aimAt(k,g),d=Math.max(1.5,dist(m,p)),a=Math.atan2(m.y-p.y,m.x-p.x),n=k.num+(S.pw.has('extra')?1:0);return[{t:'naar',r:k.range},...Array.from({length:n},(_,i)=>{const v=a+(i-(n-1)/2)*Math.min(.55,1.9/d),f=Math.max(.4,tilMur(p,v,d)-.1);return{t:'cirkel',x:p.x+Math.cos(v)*f,y:p.y+Math.sin(v)*f,r:k.r}})]}
  return r0(k,g)}}
/* heltens egne ord i del 2 (historien). De siges kun, når landene er der */
const AKORD=['Træd et skridt tilbage. Nej, to.','Hver eneste plante her står i mine bøger. Som gift.','Den svarede også mig. Den er meget præcis. Det er det værste ved den.'];
kampHook((t,d)=>{if(!erAk()||!H.hop||!H.del2)return;const h=H.akHoert=H.akHoert||{},sig=(i,s)=>{if(!h[i]){h[i]=1;later(s,()=>tale(CLS.alkymist.n,'',AKORD[i]))}};if(t==='enter'){if(G.area==='vragkyst')sig(0,9);if(G.area==='have')sig(1,9)}if(t==='tick'&&H.q&&H.q.k3&&H.q.k3.s>=2&&every('akOrdK3',2))sig(2,6)});

/* ---------- Figuren, flasken og det, man ser ---------- */
if(window.LOOK&&window.HELT3D&&window.VAABEN&&window.THREE&&LOOK.KLASSE)(()=>{
  const T=THREE,K=LOOK.KLASSE,H3=HELT3D,V=VAABEN,I=()=>GFX.inner,sin=Math.sin,cos=Math.cos,PI=Math.PI,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),rn=Math.random;
  /* figuren er lånt af Knoglebinderen: masken passer til en, der arbejder i giftige dampe. Tøjet er farvet lidt grønnere */
  K.alkymist={...K.binder,s:1.09,rim:[.2,.3,.08],idle:'h_idle',arms:0,a:[],kl:[.6,1.05]};H3.FIG.alkymist=H3.FIG.binder;
  let X=null;const til=H3.til,klar=H3.klar,hent=H3.hent,har=H3.har,slip=H3.slip;
  const farv=m=>{m.color.multiply(new T.Color(.78,1.12,.5));return m};
  H3.til=c=>{if(c!=='alkymist')return til(c);const F=til('binder');if(!F)return null;return X&&X.fra===F?X:X=Object.create(F,{fra:{value:F},flade:{value:r=>farv(F.flade(r))},skue:{value:()=>farv(F.skue())}})};
  H3.klar=c=>klar(c==='alkymist'?'binder':c);H3.har=c=>c==='alkymist'||har(c);H3.hent=c=>hent(c==='alkymist'?'binder':c);H3.slip=brug=>slip(c=>brug(c)||c==='binder'&&(brug('alkymist')||erAk()));
  if(window.HVILF){const st=HVILF.stil;HVILF.stil=(Q,P,f,p,dt)=>{if(p.look!=='alkymist')return st(Q,P,f,p,dt);p.look='knight';try{return st(Q,P,f,p,dt)}finally{p.look='alkymist'}}}

  /* former, samlet til én. Hver del er [form, farve, ruhed, metal, felt i billedet] */
  const saml=dele=>{const p=[],n=[],c=[],m=[],uv=[];for(let[g,f,r,me,felt=0]of dele){g=g.index?g.toNonIndexed():g;const a=g.attributes;for(let i=0;i<a.position.count;i++){p.push(a.position.getX(i),a.position.getY(i),a.position.getZ(i));n.push(a.normal.getX(i),a.normal.getY(i),a.normal.getZ(i));c.push(...f);m.push(r*255,me*255,0,0);uv.push((felt+.08+.84*(a.uv.getX(i)%1))/4,.05+.9*a.uv.getY(i))}}
    const g=new T.BufferGeometry(),A=(k,v,z)=>g.setAttribute(k,new T.BufferAttribute(new Float32Array(v),z));A('position',p,3);A('normal',n,3);A('color',c,3);A('uv',uv,2);g.setAttribute('aMat',new T.BufferAttribute(new Uint8Array(m),4,true));g.computeBoundingSphere();return g};
  /* kolben: rund mave, smal hals, prop og en snor om halsen. y er op gennem halsen */
  const lathe=L=>new T.LatheGeometry(L.map(q=>new T.Vector2(...q)),14),MAVE=[[0,-.15],[.09,-.14],[.14,-.08],[.153,-.01],[.15,.03],[.125,.092],[0,.094]],SKAL=[[.127,.09],[.085,.135],[.05,.17]],HALS=[[.05,.17],[.043,.29],[.062,.31],[.062,.33],[.03,.33]];
  const flaskeDele=(v,g,k,s)=>[[lathe(MAVE),v,.2,.1,0],[lathe(SKAL),g,.2,.1,1],[lathe(HALS),g,.2,.1,1],[new T.CylinderGeometry(.036,.032,.08,8).translate(0,.36,0),k,.9,0,2],[new T.TorusGeometry(.052,.012,5,12).rotateX(PI/2).translate(0,.2,0),s,.8,0,3]];
  /* fire felter ved siden af hinanden: væsken, glasset, proppen og snoren */
  function lærred(f){const c=document.createElement('canvas');c.width=128;c.height=64;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.anisotropy=4;return t}
  const felter=x=>{let s=11;const r=()=>(s=(s*16807)%2147483647)/2147483647;['#3f9a12','#7f9f8c','#8a5c34','#6d5230'].forEach((f,i)=>{x.fillStyle=f;x.fillRect(i*32,0,32,64);for(let j=0;j<50;j++){x.fillStyle=r()>.5?`rgba(255,255,255,${r()*.14})`:`rgba(0,0,0,${r()*.2})`;if(i===0){x.beginPath();x.arc(r()*32,r()*64,1+r()*2.4,0,7);x.fill()}else x.fillRect(i*32+r()*30,r()*62,2+r()*3,1+r()*2)}});const g=x.createLinearGradient(0,0,0,64);g.addColorStop(0,'rgba(210,255,120,.3)');g.addColorStop(.5,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,32,64)};
  function form(){const F=V.FIG.kolbe;if(F.geo)return F;F.tex=[lærred(felter),lærred(x=>{x.fillStyle='#8080ff';x.fillRect(0,0,128,64)}),lærred(x=>['#003010','#002810','#00e000','#00d000'].forEach((f,i)=>{x.fillStyle=f;x.fillRect(i*32,0,32,64)}))];F.tex[0].colorSpace=T.SRGBColorSpace;
    F.geo=saml(flaskeDele([1,1,1],[1,1,1],[1,1,1],[1,1,1])).scale(1.15,1.15,1.15).rotateX(PI/2).translate(0,0,.12);return F}
  V.FIG.kolbe={lys:.8,gl:.03,gv:[-.6,1.3,-.8]};for(let i=0;i<3;i++)V.TIL['kolbe'+i]=['kolbe'];const vt=V.til,vh=V.hent;V.hent=n=>n==='kolbe'?Promise.resolve(form()):vh(n);V.til=(w,naar)=>{if(w&&/^kolbe\d/.test(w.ic))form();return vt(w,naar)};

  /* billedet i tasken og på jorden: den samme kolbe, malet på skrå */
  const bil={},ikonC=ic=>{if(bil[ic])return bil[ic];const c=document.createElement('canvas');c.width=c.height=160;const x=c.getContext('2d'),n=+ic.slice(-1),VA=[['#d8ff8a','#6fc21f','#24540c'],['#bff2ff','#38a6c4','#0d3a4c'],['#ffd98a','#d0541c','#4a1206']][n];x.translate(76,92);x.rotate(.42);x.lineCap='round';x.lineJoin='round';x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=6;x.shadowOffsetY=3;
      const krop=()=>{x.beginPath();x.moveTo(-13,-78);x.lineTo(-13,-40);x.bezierCurveTo(-52,-30,-58,44,0,46);x.bezierCurveTo(58,44,52,-30,13,-40);x.lineTo(13,-78);x.closePath()};krop();x.fillStyle=n===2?'rgba(40,34,44,.95)':'rgba(150,180,168,.5)';x.fill();x.shadowColor='transparent';
      x.save();krop();x.clip();const g=x.createRadialGradient(-12,-2,4,0,8,54);g.addColorStop(0,VA[0]);g.addColorStop(.5,VA[1]);g.addColorStop(1,VA[2]);x.fillStyle=g;x.beginPath();x.moveTo(-60,-14);x.quadraticCurveTo(-20,-24,10,-12);x.quadraticCurveTo(34,-4,60,-16);x.lineTo(60,60);x.lineTo(-60,60);x.fill();x.fillStyle='rgba(255,255,255,.5)';for(const[a,b,r]of[[-14,14,5],[10,2,3.5],[18,22,4.5],[-4,28,3],[4,-6,2.2]]){x.beginPath();x.arc(a,b,r,0,7);x.fill()}x.restore();
      krop();x.strokeStyle='#0d1210';x.lineWidth=7;x.stroke();krop();x.strokeStyle=n===2?'#c79a48':'#dcebe2';x.lineWidth=2.5;x.stroke();x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=5;x.beginPath();x.arc(0,2,33,2.7,3.9);x.stroke();
      x.fillStyle='#8a5c34';x.strokeStyle='#1c120a';x.lineWidth=3;x.beginPath();x.rect(-10,-94,20,20);x.fill();x.stroke();x.strokeStyle='#1c120a';x.lineWidth=9;x.beginPath();x.moveTo(-15,-46);x.lineTo(15,-46);x.stroke();x.strokeStyle=n===2?'#e2b75c':'#b89a62';x.lineWidth=5;x.stroke();return bil[ic]={c,u:c.toDataURL('image/png')}};
  const erK=it=>it&&it.k==='w'&&/^kolbe\d/.test(it.ic||''),ti=IKON.til,tg=IKON.ting,be=IKON.bil;IKON.til=it=>erK(it)?ikonC(it.ic).u:ti(it);IKON.bil=n=>/^kolbe\d$/.test(n||'')?ikonC(n).u:be(n);
  let jord={},plan=null;IKON.ting=(l,In)=>{const it=l.item;if(!erK(it))return tg(l,In);if(!jord[it.ic]){const t=new T.Texture(ikonC(it.ic).c);t.colorSpace=T.SRGBColorSpace;t.needsUpdate=true;jord[it.ic]=In.patch(new T.MeshStandardMaterial({map:t,emissiveMap:t,emissive:0xffffff,emissiveIntensity:.3,alphaTest:.45,roughness:.6,side:T.DoubleSide}),{})}
    const m=new T.Mesh(plan=plan||new T.PlaneGeometry(1,1),jord[it.ic]);m.rotation.order='YXZ';m.scale.setScalar(IKON.jordmaal(it));m.castShadow=true;return m};
  /* ikonerne til evnerne er lånt af dem, der ligner */
  const L={ev_ildkolbe:'ev_ball',ev_oliekolbe:'ev_ashes',ev_fyrvaerk:'ev_meteor',ev_bryg:'ev_brand',ev_giftsky:'ev_lig',ev_syrebad:'ev_harvest',ev_koncentrat:'ev_rovblod',ev_smitte:'ev_marv',ev_frostkolbe:'ev_ice',ev_fingre:'ev_cast',ev_mave:'ev_vital',ev_styrkebryg:'ev_regen',ult_alkymist:'ult_falk',vaern_alkymist:'vaern_witch',ev_pyroman:'ev_ildmoder',ult_pyroman:'ult_ildmoder',vej_pyroman:'vej_ildmoder',ev_giftmester:'ev_raise',ult_giftmester:'ult_knoglekonge',vej_giftmester:'ev_ribben'};
  for(const n in L)if(IKON.PLADS[L[n]])IKON.PLADS[n]=IKON.PLADS[L[n]];
  /* flasken er væk fra hånden, lige når den er kastet */
  const pose0=LOOK.Helt.prototype.pose;LOOK.Helt.prototype.pose=function(st,dt){if(this.k===K.alkymist){const p=G.p;if(p&&this.w.R&&this.w.R.m)this.w.R.m.visible=!(p.akUde>G.t||p.fisk)}return pose0.call(this,st,dt)};

  /* ---------- Det, der flyver, og det, der ligger ---------- */
  const O=new T.Object3D(),FA=new T.Color();let N=null;const FL=[],TO=[],KA=[];
  function net(){const mat=I().loes,ny=(g,n)=>{const m=new T.InstancedMesh(g,mat,n);m.setColorAt(0,FA.setRGB(1,1,1));m.count=0;m.frustumCulled=false;m.castShadow=true;return m},TR=[.42,.27,.15],JE=[.3,.32,.35];
    const fl=saml(flaskeDele([1.1,1.1,1.1],[.75,.85,.8],[.45,.3,.18],[.5,.4,.25])),C=(a,b,h,y)=>new T.CylinderGeometry(a,b,h,12).translate(0,y,0);
    const to=saml([[lathe([[0,0],[.3,0],[.37,.25],[.39,.42],[.37,.6],[.3,.84],[0,.84]]),TR,.85,0],[C(.36,.34,.06,.16),JE,.4,.8],[C(.36,.375,.06,.68),JE,.4,.8],[C(.402,.402,.05,.42),[.62,.12,.06],.7,0],[C(.018,.018,.22,.92),[.75,.68,.5],.9,0]]);
    const B=(w,h,d,x,y,z)=>new T.BoxGeometry(w,h,d).translate(x,y,z),ka=[[B(.62,.34,.46,0,.19,0),TR,.85,0],[B(.66,.06,.5,0,.05,0),[.3,.18,.1],.85,0],[B(.66,.06,.5,0,.34,0),[.3,.18,.1],.85,0]];for(let i=0;i<6;i++){const x=(i%3-1)*.19,z=(i<3?-.1:.1);ka.push([C(.055,.055,.3,.46).translate(x,0,z),i%2?[.75,.16,.1]:[.8,.6,.2],.7,0],[new T.ConeGeometry(.07,.12,8).translate(x,.67,z),[.85,.8,.65],.7,0])}
    N={fl:ny(fl,60),to:ny(to,4),ka:ny(saml(ka),4)}}
  function nettene(){if(!FL.length&&!TO.length&&!KA.length&&!N)return;if(!N)net();const sc=I().scene;for(const[m,A]of[[N.fl,FL],[N.to,TO],[N.ka,KA]]){if(m.parent!==sc)sc.add(m);A.forEach(([x,y,z,a,b,s,c],i)=>{O.position.set(x,y,z);O.rotation.set(a,b,0);O.scale.setScalar(s);O.updateMatrix();m.setMatrixAt(i,O.matrix);m.setColorAt(i,c?FA.setRGB(...c):FA.setRGB(1,1,1))});m.count=A.length;m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true;A.length=0}}
  const flaske=(x,h,y,v,s,c)=>{if(FL.length<60)FL.push([x,h,y,v,v*.4,s,c.map(q=>.25+q*1.1)])};
  /* punkter spredt jævnt i en cirkel, så de samme steder går igen fra billede til billede */
  const spredt=(z,n,f)=>{for(let i=0;i<n;i++){const a=i*2.4+z.sd,r=z.rr*.92*Math.sqrt((i+.5)/n);f(z.x+cos(a)*r,z.y+sin(a)*r,i,r/z.rr)}};
  const flamme=(bb,x,y,h,b,i,t,q)=>{const p=.75+.35*sin(t*9+i*2.7);bb.add(x,h*.55*p,y,b,h*p,AILDC,0,1.05*q,i*1.7)};
  const l0=window.livTegn;window.livTegn=(Y,t)=>{if(l0)l0(Y,t);if(!G||!G.p||G.mode==='title'||!erAk()){nettene();return}
    const{bb,dd,db,part,light,torn}=Y,p=G.p;
    for(const s of G.shots){if(s.kolb&&s.l>0){const c=s.kolb>1?AILDC:GFTC;flaske(s.x,1+.25*sin(cl(s.l/.62,0,1)*PI),s.y,t*17+s.vx,s.kolb>1?1:.78,c)}else if(s.glas)torn(s.x-s.vx*.02,.7,s.y-s.vy*.02,.5,Math.atan2(s.vy,s.vx),PI/2-.05,[.7,.95,1],.8)}
    for(const e of G.foes)if(e.hp>0){const s=e.T.r;if(e.akG){dd.add(e.x,.05,e.y,s+.3,0,GFTC,4,.5,t+e.seed);for(let i=0;i<3;i++){const u=(t*.8+i*.33+e.seed)%1;bb.add(e.x+cos(i*2.1+e.seed)*s*.8,.4+u*1.5,e.y+sin(i*2.1+e.seed)*s*.8,.09+.05*u,.09+.05*u,GFTC,1,1.1*(1-u))}}if(e.akS){dd.add(e.x,.06,e.y,s+.35,0,SYREC,5,.7,-t);if(rn()<.2)part.add(e.x+(rn()-.5)*.5,.4+rn(),e.y+(rn()-.5)*.5,SYREC,.09)}}
    for(const z of G.zones){if(!z.ak)continue;const q=cl(z.l/z.m,0,1),gik=z.m-z.l,ind=Math.min(1,gik*5),ud=Math.min(1,z.l*2.5),k=ind*ud;
      if(z.ak==='kast'){const u=1-cl((z.l-.02)/(z.m-.02),0,1),h=z.h0+(.1-z.h0)*u+sin(u*PI)*z.h;if(z.form==='raket'){const x=z.t0.x-z.x0,y=z.t0.y-z.y0;for(let i=0;i<7;i++){const w=Math.max(0,u-i*.05),g=z.h0+(.1-z.h0)*w+sin(w*PI)*z.h;bb.add(z.x0+x*w,g,z.y0+y*w,.3-.03*i,.3-.03*i,i?AILDC:[1,.95,.75],i?0:1,1.4-.18*i,i+t)}part.add(z.x,h,z.y,[1,.8,.4],.14);light(z.x,1.2,z.y,0xffa040,6)}
        else if(z.form==='toende')TO.push([z.x,h-.3,z.y,u*6.28,.5,.95,null]);else if(z.form==='kasse')KA.push([z.x,h-.2,z.y,0,u*6.28,1.15,null]);
        else{flaske(z.x,h,z.y,u*11,1.15*z.s,z.c);bb.add(z.x,h,z.y,.5*z.s,.5*z.s,z.c,1,.7);for(let i=1;i<4;i++){const w=Math.max(0,u-i*.06);bb.add(z.x0+(z.t0.x-z.x0)*w,z.h0+(.1-z.h0)*w+sin(w*PI)*z.h,z.y0+(z.t0.y-z.y0)*w,.26,.26,z.c,3,.6-.14*i,i+t)}light(z.x,h,z.y,0xb0e060,3)}}
      else if(z.ak==='olie'){db.add(z.x,.016,z.y,z.rr*1.12*ind,0,[.012,.01,.018],0,.96*ud,z.sd,0,z.sd);db.add(z.x,.018,z.y,z.rr*.9*ind,0,[.01,.008,.014],1,.8*ud);dd.add(z.x,.03,z.y,z.rr*.92*ind,0,[.34,.2,.5],0,.42*ud,z.sd+t*.05);spredt(z,5,(x,y,i)=>{const u=(t*.5+i*.21)%1;bb.add(x,.05,y,.16*u,.07*u,[.5,.4,.7],1,.5*(1-u)*ud)})}
      else if(z.ak==='gas'){const c=z.pest?[.25,.85,.1]:GFTC;dd.add(z.x,.05,z.y,z.rr,0,c,0,.55*k,z.sd+t*.15);dd.add(z.x,.06,z.y,z.rr,0,c,5,.4*k,t*.3);spredt(z,15,(x,y,i,r)=>{const v=t*.7+i*1.9,s=(1.05-.35*r)*(1+.14*sin(v));bb.add(x+sin(v)*.18,.45+.35*(1-r)+.12*sin(v*1.3),y+cos(v)*.18,s,s*.72,i%3?c:[.6,.95,.2],3,.62*k,i+t*.25)});if(rn()<.5){const a=rn()*TAU,r=rn()*z.rr;part.add(z.x+cos(a)*r,rn()*1.4,z.y+sin(a)*r,[.6,1,.3],.09)}light(z.x,.8,z.y,0x6ad02a,5*k)}
      else if(z.ak==='flam'){dd.add(z.x,.05,z.y,z.rr,0,[1,.3,.05],0,.9*k,z.sd+t*.2);db.add(z.x,.017,z.y,z.rr,0,[.02,.012,.008],0,.7*ud,z.sd);spredt(z,Math.round(6+z.rr*5),(x,y,i,r)=>flamme(bb,x,y,(1.15-.45*r)*k,.36,i,t,k));if(rn()<.6){const a=rn()*TAU,r=rn()*z.rr;part.add(z.x+cos(a)*r,rn()*2,z.y+sin(a)*r,[1,.6,.2],.08)}light(z.x,1,z.y,0xff7a2a,10*k)}
      else if(z.ak==='rim'){dd.add(z.x,.04,z.y,z.rr,0,AFROC,0,.6*k,z.sd);dd.add(z.x,.05,z.y,z.rr,0,AFROC,5,.6*k,z.sd);spredt(z,9,(x,y,i)=>torn(x,-.05,y,(.3+.18*(i%3))*k,i*2.2,.5,[.7,.92,1],1.1));light(z.x,.7,z.y,0x8fdcff,4*k)}
      else if(z.ak==='rimblink'){for(let i=0;i<14;i++){const a=i/14*TAU,r=z.rr*(.35+.55*cl(gik*5,0,1));torn(z.x+cos(a)*r,-.1,z.y+sin(a)*r,(.75+.3*(i%2))*q,a,.75,[.75,.95,1],1.5)}light(z.x,1,z.y,0x8fdcff,10*q)}
      else if(z.ak==='krystal'){const v=cl(gik*7,0,1)*cl(z.l*3,0,1);spredt(z,18,(x,y,i,r)=>torn(x,-.1,y,(1.5-.6*r+.4*(i%3))*v,i*2.4,.15+.55*r,i%2?[.6,1,.7]:[.8,1,.95],2.2));dd.add(z.x,.05,z.y,z.rr,0,[.5,1,.7],0,1*q,t);light(z.x,1.3,z.y,0x9fffc0,12*q)}
      else if(z.ak==='syre'){const c=z.c||SYREC;dd.add(z.x,.05,z.y,z.rr*(.7+.3*ind),0,c,0,1.1*q,z.sd);dd.add(z.x,.055,z.y,z.rr,0,c,5,.7*q,z.sd);spredt(z,9,(x,y,i)=>{const u=(gik*1.8+i*.13)%1;bb.add(x,.1+u*.6,y,.2*(1-u*.5),.2*(1-u*.5),c,1,1*q*(1-u))});light(z.x,.8,z.y,0xc8f030,7*q)}
      else if(z.ak==='roeg'){spredt(z,16,(x,y,i,r)=>{const v=t*.5+i*1.7,s=(1.2-.3*r)*(1+.15*sin(v));bb.add(x+sin(v)*.2,.6+.5*(1-r),y+cos(v)*.2,s,s*.85,ROEGC,3,.34*k,i+t*.15)});dd.add(z.x,.05,z.y,z.rr,0,ROEGC,5,.5*k,t*.2)}
      else if(z.ak==='toende'&&z.l>0){const u=cl(gik/z.k.lunte,0,1);TO.push([z.x,0,z.y,0,z.x,1.05+.05*sin(gik*gik*26),[1+u,1,1]]);dd.add(z.x,.05,z.y,z.k.r*akStor(),0,AILDC,5,.4+.7*u,t);dd.add(z.x,.05,z.y,z.k.r*akStor()*u,0,AILDC,0,.35,t);bb.add(z.x,1.12-.14*u,z.y,.3,.3,[1,.9,.6],5,1.6,0,0,t*9);bb.add(z.x,1.1,z.y,.5,.5,AILDC,1,.8);part.add(z.x,1.1,z.y,[1,.8,.4],.12);light(z.x,1.4,z.y,0xffa040,6+5*u)}
      else if(z.ak==='kasse'){const s=G.t-(z.skud||-9)<.08?1.06:1;KA.push([z.x,-(1-ud)*.5,z.y,0,z.sd,1.15*s,null]);if(s>1){bb.add(z.x,.95,z.y,.7,.7,[1,.85,.5],1,1.3);light(z.x,1,z.y,0xffc060,9)}part.add(z.x+(rn()-.5)*.4,.8+rn()*.4,z.y+(rn()-.5)*.4,[1,.7,.3],.08)}
      else if(z.ak==='spring'){const o=z.til,u=cl(gik/.24,0,1);for(let i=0;i<5;i++){const w=cl(u-i*.09,0,1);bb.add(z.x0+(o.x-z.x0)*w,.8+sin(w*PI)*.7,z.y0+(o.y-z.y0)*w,.34-.05*i,.34-.05*i,GFTC,i?3:1,1.1-.18*i,i+t)}}
      else if(z.ak==='blanding'){const g1=cl(1-gik/.5,0,1),g2=cl(gik/.35,0,1)*ud,r=z.rr;dd.add(z.x,.05,z.y,r,0,AFROC,0,1.1*g1,t*.2);dd.add(z.x,.05,z.y,r*g2,0,GFTC,0,.8*g2,t*.4);dd.add(z.x,.06,z.y,r,0,AILDC,5,.4+1.1*cl((gik-.9)/.6,0,1),t);for(let i=0;i<14;i++){const a=i*TAU/14,l=r*.8;torn(z.x+cos(a)*l,-.1,z.y+sin(a)*l,1.3*g1,a,.6,[.75,.95,1],2)}
        for(let i=0;i<20;i++){const a=i*2.4+t*1.6,l=r*.9*Math.sqrt((i+.5)/20);bb.add(z.x+cos(a)*l,.6+.4*sin(t*2+i),z.y+sin(a)*l,1.3,1,gik>1.1&&i%2?[1,.6,.15]:GFTC,3,.5*g2,i+t*.4)}light(z.x,1.4,z.y,gik>1.1?0xffa040:0x7ae04a,11)}}
    const Q=p.vej2;if(Q&&p.vejU>0&&!p.dead){if(Q.id==='giftmester'){const z={x:p.x,y:p.y,rr:Q.u.r,sd:1};dd.add(p.x,.05,p.y,z.rr,0,GFTC,0,.6,t*.3);dd.add(p.x,.06,p.y,z.rr,0,GFTC,5,.6,-t*.4);spredt(z,20,(x,y,i,r)=>{if(r<.3)return;const a=t*.9+i*2.4,l=r*z.rr;bb.add(p.x+cos(a)*l,.5+.25*sin(t*1.4+i),p.y+sin(a)*l,1.15,.85,i%3?GFTC:[.6,.95,.2],3,.36,i+t*.3)});light(p.x,1.3,p.y,0x7ae04a,9)}
      else if(Q.id==='pyroman'){dd.add(p.x,.05,p.y,1.9,0,AILDC,5,.8,t*.7);for(let i=0;i<9;i++){const a=i*TAU/9+t*1.6;flamme(bb,p.x+cos(a)*1.35,p.y+sin(a)*1.35,.7,.26,i,t,.8)}light(p.x,1.3,p.y,0xff8a30,9)}}
    if(p.akB>G.t&&!p.dead){const u=Math.min(1,(p.akB-G.t)*2);dd.add(p.x,.06,p.y,1,0,p.akSk>G.t?[1,.35,.2]:BRYGC,5,.7*u,t*.8);for(let i=0;i<4;i++){const v=(t*.9+i*.25)%1;bb.add(p.x+cos(i*1.6+t)*.45,.2+v*1.7,p.y+sin(i*1.6+t)*.45,.12,.2,BRYGC,1,.9*(1-v)*u)}}
    nettene()}})();

/* ---------- Testknappen ----------
   Den ligger sammen med de andre testknapper (hop.js) og er væk, til koden er tastet. Helten er hop.js' testhelt, så den rigtige helt venter uændret, og intet gemmes. */
if(typeof hopLevel==='function'){
  const AKL=[10,20,30,36,40],SLOTS=['ildkolbe','giftsky','frostkolbe'],hvad=l=>l===10?'Alle evner er åbne':l===20?'Evner på højere rang':l===30?'Vælg mellem de to veje':l===36?'Vejens evne og ultimative':'Alt er åbent';
  window.akStart=lv=>{const foer=iHop()&&H.hopLv&&H.cls==='alkymist';hopLevel('alkymist',lv,1);if(!foer)H.slots=[...SLOTS];
    if(lv<30){for(const k in HOPT.udstyr)H.gear[k]=makeItem(lv,{k:k==='r2'?'r':k,q:Math.min(2,HOPT.udstyr[k])});H.gold=2000;calc();G.p.hp=S.hp;G.p.mp=S.mp;closeAll();for(const e of G.foes)if(e.oev){e.max*=.45;e.hp=e.max}}
    HELT3D.hent('alkymist').catch(()=>{});window.hud&&hud()};
  const vindue=()=>{show('way');$('way').innerHTML=`<div class="panel big">${head('Test: Alkymisten')}<div class="areas"><p class="hint" style="grid-column:1/-1;margin:0">Den anden helt til del 2. Figuren er lånt, til den rigtige bliver lavet. Prøv at kaste ild på olie og på gift, og frost på gift. Du spiller med en testhelt, og intet bliver gemt.</p><div class="rejs" style="grid-column:1/-1;padding:0">${AKL.map(l=>`<button data-alk="${l}" class="${iHop()&&H.hopLv===l&&erAk()?'on':''}"><b>Niveau ${l}</b><span>${hvad(l)}</span></button>`).join('')}</div>${iHop()?'<div class="row" style="grid-column:1/-1"><button class="btn alt" data-do="hopslut">Tilbage til min helt</button></div>':''}</div></div>`};
  const o0=window.testOpt;window.testOpt=()=>'<button class="btn" data-do="alk">Test: Alkymisten</button>'+(o0?o0():'');
  const u0=window.uiHook;window.uiHook=(b,d)=>{if(d.do==='alk'){SFX.ui();vindue();return true}if(d.alk){SFX.ui();akStart(+d.alk);return true}return u0?u0(b,d):false}}
