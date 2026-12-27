/* DREADKNELL: dagens overraskelse. Hver rigtige dag er der én lille ny ting i lejren, på pladsen syd for bålet. Er man væk en dag, mister man intet: der er ingen rækker at holde og intet at indhente.
   DAGENS     de syv slags. dagensK() vælger ud fra datoen, så det aldrig er den samme to dage i træk, og så alle syv kommer på en uge.
   H.dagens   {d: datoen, k: slags, taget, vist, v: det, der er lagt frem i dag}. Skiftet sker, når lejren bygges.
   Gæsterne koster kun guld fra spillet, og intet vindue åbner sig selv. En ny slags skrives i DAGENS med navn, linje, ord og brug(), og alle dens ord skal i en.js. Prøves i tools/t-dagens.js. */
const DAGST=[22.5,30.8,-1.57];
Object.assign(PPL,{sylfest:{n:'Sylfest',look:'cult',tint:[.42,.3,.12,.8]},runa:{n:'Runa',look:'witch',tint:[.36,.16,.42,.8]},eskil:{n:'Eskil',look:'knight',tint:[.34,.2,.12,.8]},hjordis:{n:'Hjørdis',look:'witch',tint:[.18,.34,.44,.8]},ask:{n:'Ask',look:'cult',tint:[.24,.36,.16,.8]},vidar:{n:'Vidar',look:'cult',tint:[.2,.24,.42,.8]}});
LIVET.bliver.push('sylfest','runa','eskil','hjordis','ask','vidar');
Object.assign(HILS,{sylfest:['Jeg har kun én ting med. Til gengæld er den god.','Jeg rejser i morgen. Det gør jeg altid.'],runa:['Kortene ligger klar. De har ventet på dig.','Træk et kort. Det bider ikke. Ikke det første.'],eskil:['Jeg er i lære. Sig det ikke til Brok, hvis det går galt.','Første gang er gratis. Det siger mester, man skal sige.'],
  hjordis:['Tre sten i lommen, og jeg kan kun bære to.','Bjerget gav mig dem. Jeg gav det min hammer.'],ask:['Jeg fandt et kryds. Jeg har for ondt i knæet til resten.','Kort er lette. Det er spaden, der er tung.'],vidar:['Tre tegn. Kun ét af dem er dit.','Rør ikke, før du har valgt.']});
/* tre varer af samme slags, der ikke er ens */
const dagensTre=f=>{const L=[];for(let i=0;i<60&&L.length<3;i++){const x=f();if(!L.some(y=>y.g===x.g))L.push(x)}return L};
/* det, Eskil kan slå på: [plads, ting] */
const eskilTing=()=>Object.entries(H.gear).filter(([,i])=>i&&(i.up||0)<upMax()).sort((a,b)=>(a[1].up||0)-(b[1].up||0)).slice(0,4);
const dagensGave=q=>({L:q.v,knap:'Tag den',tag(n){const i=q.v[n];if(!plads(i))return 0;giv(i);return 1}});
const DAGENS={
  sylfest:{sub:'Én sjælden handel',nyt:'Sylfest har én sjælden ting med',tak:'Pas på den. Jeg gjorde det ikke.',hvad:'Du får en god ting til halv pris.',
    frem(){let i=null;for(let k=0;k<30;k++){i=makeItem(H.lvl+2,{q:3});if(rigtigGod(i))break}return i},
    pris:i=>Math.max(50,Math.round(price(i)*HANDEL.pris*.5/10)*10),
    valg(q){return[iname(q.v)+'. Halv pris, fordi den er tung at bære.',['Se den']]},
    vis(q){const i=q.v,p=DAGENS.sylfest.pris(i);return{L:[i],pris:p,tag(){if(H.gold<p||!plads(i))return 0;H.gold-=p;giv(i);return 1}}}},
  runa:{sub:'Træk et kort',nyt:'Runa lægger kort ved bålet',tak:'Det var det kort, jeg også ville have taget.',
    valg(){const K=[['Sværdet','8 % mere skade i 20 minutter',{ed:8},'bash'],['Træet','10 % mere liv i 20 minutter',{hpp:10},'helm'],['Månen','15 % mere guld og fund i 20 minutter',{gf:15,mf:15},'moent']];return['Tre kort med bagsiden op. Nej, vent. Du må gerne se dem.',K.map(([n,s,b,ic])=>[`${n}: ${s}`,()=>{addBuff('kort',1200,b,ic);toast(n,s,'#ffd75e');return 1}])]}},
  eskil:{sub:'Et gratis slag med hammeren',nyt:'Eskil forstærker én ting gratis',tak:'Den holdt. Den holdt! Sig det til Brok.',
    valg(){if(!eskilTing().length)return['Alt dit er bedre, end jeg kan lave det. Tag jernstøvet i stedet.',[['Tag jernstøvet',()=>{stoevHer(6+H.lvl);return 1}]]];
      return['Vælg én ting, du har på. Jeg slår ét slag, og det er gratis.',['Se, hvad han kan gøre']]},
    vis(){const L=eskilTing();return{L:L.map(([,i])=>({...i,up:(i.up||0)+1})),slot:L.map(([k])=>k),paa:1,knap:'Slå på den her',tag(n){const i=L[n][1];i.up=(i.up||0)+1;ev('forge');SFX.forge();toast(iname(i),'Den er blevet stærkere','#ffd75e');return 1}}}},
  kiste:{ting:'En drivvåd kiste',sub:'Den stod her i morges',nyt:'Der står en fremmed kiste i lejren',
    brug(){SFX.chest();SFX.rare(3);burst({x:DAGST[0],y:DAGST[1]},24,'#ffd75e',2.6);const g=gaveGuld(60,30);H.gold+=g;giv(makeItem(H.lvl+1,{q:R()<.2?4:3}));toast('',`+${fmt(g)} guld`,'#ffd75e');tale('','','Ingen ved, hvem der har stillet den. I låget står der dit navn, stavet forkert.',1);return 1}},
  hjordis:{sub:'Vælg en ædelsten',nyt:'Hjørdis har ædelsten med fra bjerget',tak:'Godt. Så kan jeg gå oprejst igen.',frem:()=>dagensTre(()=>makeGem(H.lvl+4)),
    valg(q){return['Tag én. Så er der to tilbage, og det er lige, hvad jeg kan bære.',['Se dem']]},
    vis:dagensGave},
  ask:{sub:'Et kort med et kryds',nyt:'Ask har fundet et skattekort',tak:'Grav dybt. Dybere end det.',
    valg(){return hem().kort.length<HEMM.kort.max?['Kortet er ægte. Krydset er i hvert fald.',[['Tag kortet',()=>{faaKort();return 1}]]]:['Du har jo lommerne fulde af kort. Så tag min pung i stedet, den er lettere.',[['Tag guldet',()=>{const g=gaveGuld(80,35);H.gold+=g;SFX.gold();toast('',`+${fmt(g)} guld`,'#ffd75e');return 1}]]]}},
  vidar:{sub:'Vælg en rune',nyt:'Vidar har tre runer med',tak:'Den valgte dig. Jeg holdt bare posen.',frem:()=>dagensTre(()=>kan('runer')?makeRune():makeGem(H.lvl+4)),
    valg(q){return['Tag én, og sæt den, hvor den passer. Brok ved, hvilke der hører sammen.',['Se dem']]},
    vis:dagensGave}};
const DAGSL=Object.keys(DAGENS);
/* 3 skridt om dagen og ét ekstra om ugen: alle syv på en uge, og aldrig den samme to dage i træk */
const dagensNr=(d=new Date())=>Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5),dagensK=(n=dagensNr())=>DAGSL[(n*3+Math.floor(n/7))%DAGSL.length];
const dagensKan=()=>!!H&&!H.laan&&!rolig()&&kan('byg');
function dagensNu(){if(!dagensKan())return null;const d=today();if(!H.dagens||H.dagens.d!==d||!DAGENS[H.dagens.k]){const k=dagensK();H.dagens={d,k};if(DAGENS[k].frem)H.dagens.v=DAGENS[k].frem()}return H.dagens}
function dagensTaget(q,D){q.taget=1;delete q.v;calc();SFX.lvl();if(D.ting)fjernPlet('dagens');else{const n=G.npcs.find(n=>n.id===q.k);if(n)n.sub='Dagens gæst';tale(PPL[q.k].n,q.k,D.tak,1)}ev('dagens',q.k);persist()}
function dagensBrug(){const q=dagensNu();if(!q)return;const D=DAGENS[q.k];if(D.ting){if(!q.taget&&D.brug())dagensTaget(q,D);return}
  const n=PPL[q.k].n;if(!G.npcs.some(n=>n.id===q.k))return;if(q.taget)return tale(n,q.k,pick(HILS[q.k]),1);
  // [ord, handling] gøres med det samme. [ord] alene viser tingene først (vis og udstil i kig.js)
  const[text,L]=D.valg(q),se=()=>{const o=D.vis(q);udstil({...o,hvem:n,tag(k){if(!q.taget&&o.tag(k)===1)dagensTaget(q,D)}})};
  dialog({who:n,face:q.k,title:n,text,opts:[...(typeof L[0]==='string'?[[L[0],se]]:L.map(([o,f,x])=>[o,()=>{if(!q.taget&&f()===1)dagensTaget(q,D)},x])),['Ikke lige nu',null,1]]})}
/* mærket over pladsen, til man har været der */
const dagensSted=()=>{const q=H&&!H.laan&&G.area==='camp'&&!G.vagt&&H.dagens;return q&&!q.taget&&q.d===G.dagens?{x:DAGST[0],y:DAGST[1]}:null};
{const f0=window.tegnOrd;window.tegnOrd=(X,f,W,HT)=>{const m=G.mode==='play'&&dagensSted();if(m){const[x,y]=GFX.project(m.x,m.y,DAGENS[H.dagens.k].ting?1.5:3.3);if(x>0&&y>0&&x<W&&y<HT)maerke(X,x,y+Math.sin(G.t*2.4)*3*f,14*f,DAGENS[H.dagens.k].pris?SALGM:NYTM)}if(f0)f0(X,f,W,HT)}}
HOOK.push(t=>{if(!H||H.laan||G.area!=='camp')return;
  if(t==='build'){G.dagens=0;const q=dagensNu();if(!q)return;G.dagens=q.d;const D=DAGENS[q.k],[x,y,a]=DAGST;
    if(D.ting){if(!q.taget){G.props.push({m:'chest',x,y,r:.3,s:1.2});G.lights.push({x,y,r:4,i:.9,c:'warm'});plet('dagens',x,y,D.ting,D.sub,dagensBrug,1.5)}}
    else{const n=npcAt(q.k,x,y,'enc',q.taget?'Dagens gæst':D.sub);n.a=a;n.enc=dagensBrug}return}
  if(t==='enter'){const q=H.dagens;if(q&&q.d===G.dagens&&!q.taget&&!q.vist){q.vist=1;later(6.5,()=>toast('I lejren i dag',DAGENS[q.k].nyt,'#ffd75e'),1)}}});
