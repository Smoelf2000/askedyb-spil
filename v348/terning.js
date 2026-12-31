/* DREADKNELL: Den sorte terning i lejren. Man lægger ting fra tasken i, lukker den, og passer de sammen, bliver de til noget nyt. Opskrifterne er hemmelige: man prøver sig frem, og gåderne på terningens sider giver et vink.
   Passer tingene ikke sammen, sker der ingenting, og intet går tabt. Først når terningen er lukket om en rigtig opskrift, er tingene væk.
   OPSKRIFT      hver opskrift: lv (niveauet, den virker fra), n (navn), g (gåden), d (hvad den gør, vises først, når den er fundet), antal, og
             kan(L)   kan de her ting blive til opskriften, hvis man lægger mere i? (terningen bliver lun)
             giv(L)   tager imod de rigtige ting og giver {it} (en ny ting), {op} (den samme ting, ændret) eller {kort} (et land)
             valg(B)  finder selv tingene i B, de mindst værd først. Kun for opskrifter, man kender
             nej(L)   en grund til, at den ikke kan bruges lige nu
   Den tager aldrig det, man har på, og aldrig noget, erLaast(i) siger nej til. Sten og runer, der sidder i en ting, der bliver brugt, kommer tilbage i pungen.
   Terningen giver aldrig guld eller jernstøv, og det, der kommer ud, må ikke kunne sælges for mere, end man lagde i (tools/t-terning.js).
   Broks arbejde er hans: at forstærke, bore i våben, hjelm og brynje, smelte ens sten og runer og flytte kræfter hører ikke til her.
   Det, helten har fundet, ligger i H.tern[id], og alle ens helte kender det. Vinduet er i terning_ui.js. */
const TERNR={plads:6,sted:[20.3,28.2],ven:3,uni:.2};   // plads: så mange ting kan ligge i. ven: så mange niveauer bagud skal en gammel ven være. uni: chancen for noget legendarisk ud af tre gule
const erGrej=i=>i.k!=='gem',ensPaa=(L,f)=>L.every(i=>f(i)===f(L[0])),alleFor=(L,f)=>new Set(L.map(f)).size===L.length;
const unikAf=i=>i.q===4&&UNI.find(u=>u.k===i.k&&i.n.toLowerCase().endsWith(u.n.toLowerCase()))||null;
/* en legendarisk ting, helten ikke har, og helst en med en kraft, der heller ikke står i Broks bog */
function nyUnik(o={}){const L=UNI.filter(u=>!u.from&&u.lv<=H.lvl+1&&fits(u)&&(!o.k||u.k===o.k)),har=[...H.bag,...Object.values(H.gear)].map(i=>i&&unikAf(i)).filter(Boolean),ny=L.filter(u=>!har.includes(u)),bedst=ny.filter(u=>!(H.kraft||[]).includes(u.pw)),V=bedst.length?bedst:ny.length?ny:L;return V.length?makeItem(H.lvl,{q:4,uni:pick(V).n}):makeItem(H.lvl,{q:3})}
/* samme regel som for det, der falder på Mareridt (late.js) */
function goerGammel(i){if(i.anc)return i;i.anc=1;for(const k in i.s)i.s[k]=k==='sk'?i.s[k]+1:k==='reg'||k==='mreg'?Math.round(i.s[k]*13.2)/10:Math.round(i.s[k]*1.32);i.n='Ældgammel '+i.n[0].toLowerCase()+i.n.slice(1);return i}
/* løfter en ting til heltens niveau. Den er den samme ting: plusser, sten, kræfter og byttede egenskaber bliver */
function loeft(i,lv=H.lvl){const f=k=>(1+k*(lv-1))/(1+k*(i.lv-1)),U=i.q===4;for(const k in i.s){const v=k==='dmg'?f(.27):k==='arm'?f(U?.12:.2):U?1:/^(sk|cdr|dodge|leech|crit|ms|as|mf)$/.test(k)?f(.035):f(.13);i.s[k]=k==='reg'||k==='mreg'?Math.round(i.s[k]*v*10)/10:Math.round(i.s[k]*v)}i.lv=lv;return i}
/* den del af sættet, helten ikke har */
const manglerDel=(id,uden=[])=>{const har=new Set([...H.bag.filter(i=>!uden.includes(i)),...Object.values(H.gear)].filter(i=>i&&i.set===id).map(i=>i.k)),L=Object.keys(SETS[id].p),m=L.filter(k=>!har.has(k));return m.length?m:L};
const mineSaet=()=>Object.keys(SETS).filter(id=>(!SETS[id].cl||SETS[id].cl===H.cls)&&SETS[id].lv<=H.lvl+1);
/* det første par i B, hvor f er ens */
const parAf=(B,f)=>{const m=new Map();for(const i of B){const k=f(i);if(k===null)continue;if(m.has(k))return[m.get(k),i];m.set(k,i)}return null};
const HULK='gbmr',HEL='whagb';
const OPSKRIFT={
  soeskende:{lv:1,antal:3,n:'Tre søskende',g:'Tre søskende deler én plads på kroppen. Kun én går derfra, og hun er den stærkeste.',d:'Tre ting til samme plads bliver til én på dit niveau, som regel et trin bedre. Tre gule kan blive til noget legendarisk.',
    kan:L=>L.length<4&&L.every(i=>erGrej(i)&&i.q<3)&&ensPaa(L,i=>i.k),
    giv(L){const k=L[0].k,q=L.map(i=>i.q).sort()[1];return{it:q>1&&R()<TERNR.uni?nyUnik({k}):makeItem(H.lvl,{k,q:Math.min(2,q+1)})}},
    valg(B){for(const q of[1,2])for(const k of'whagbmr'){const L=B.filter(i=>erGrej(i)&&i.k===k&&(q>1?i.q===2:i.q<2));if(L.length>2)return L.slice(0,3)}return null}},
  kort:{lv:1,antal:5,n:'Fem blå',g:'Fem blå, som ingen vil have, ved tilsammen, hvor nogen har gravet.',d:'Fem magiske ting bliver til et skattekort.',
    kan:L=>L.length<6&&L.every(i=>erGrej(i)&&i.q===1),nej:()=>hem().kort.length>=HEMM.kort.max?'Du har allerede fem skattekort. Grav dem op først.':'',
    giv(){const a=nytKort();ev('hemmelig','kort');return{kort:a}},
    valg(B){const L=B.filter(i=>erGrej(i)&&i.q===1);return L.length>4?L.slice(0,5):null}},
  farver:{lv:1,antal:5,n:'Fem farver',g:'Rød, blå, gul, grøn og violet. Når de ligger sammen i mørket, begynder de at tale.',d:'Én af hver af de fem ædelsten bliver til en rune.',
    kan:L=>L.length<6&&L.every(i=>!erGrej(i)&&!isRune(i))&&alleFor(L,i=>i.g),
    giv:()=>({it:makeRune()}),
    valg(B){const L=Object.keys(GEMS).map(g=>B.filter(i=>!erGrej(i)&&i.g===g).sort((a,b)=>a.t-b.t)[0]);return L.every(Boolean)?L:null}},
  kriger:{lv:12,antal:5,n:'En hel kriger',g:'Våben, hoved, krop, hænder og fødder, alle gule. Så rejser der sig én med et navn.',d:'Et våben, en hjelm, en brynje, handsker og støvler, alle sjældne, bliver til en del af et sæt. Helst et, du er i gang med.',
    kan:L=>L.length<6&&L.every(i=>i.q===2&&erGrej(i)&&HEL.includes(i.k))&&alleFor(L,i=>i.k),
    giv(){const S_=mineSaet(),nu=S_.filter(id=>[...H.bag,...Object.values(H.gear)].some(i=>i&&i.set===id)),set=pick(nu.length?nu:S_);return{it:fundOp(makeItem(H.lvl,{q:3,set,k:pick(manglerDel(set))}))}},
    valg(B){const L=[...HEL].map(k=>B.find(i=>erGrej(i)&&i.k===k&&i.q===2));return L.every(Boolean)?L:null}},
  tvilling:{lv:12,antal:2,n:'Tvillinger',g:'To ens dele af det samme sæt. Den ene går ud for at finde den, der mangler.',d:'To ens dele fra et sæt bliver til en af de dele, du mangler.',
    kan:L=>L.length<3&&L.every(i=>i.set)&&ensPaa(L,i=>i.set+i.k),
    giv(L){const id=L[0].set;return{it:fundOp(makeItem(H.lvl,{q:3,set:id,k:pick(manglerDel(id,L).filter(k=>k!==L[0].k))}))}},
    valg:B=>parAf(B,i=>i.set?i.set+i.k:null)},
  hul:{lv:14,antal:3,n:'Et hul mere',g:'To ens runer bider sig ind i det, Brok siger er for småt at bore i.',d:'En ring, et smykke, handsker eller støvler og to ens runer: tingen får et hul til en ædelsten eller en rune. Kun ét hul i hver.',
    kan:L=>{const A=L.filter(erGrej),r=L.filter(i=>!erGrej(i));return L.length<4&&A.length<2&&r.length<3&&r.every(isRune)&&ensPaa(r,i=>i.g)&&A.every(i=>HULK.includes(i.k)&&i.q>0&&!(i.so||[]).length)},
    giv(L){const i=L.find(erGrej);i.so=[null];return{op:i}},
    valg(B){const r=parAf(B,i=>isRune(i)?i.g:null),i=B.filter(i=>erGrej(i)&&egen(i)&&HULK.includes(i.k)&&i.q>1&&!(i.so||[]).length).pop();return r&&i?[i,...r]:null}},
  ven:{lv:14,antal:3,n:'En gammel ven',g:'Du er vokset fra den. Giv den en rune og en sten uden revner, så følger den med dig igen.',d:'En grøn eller orange ting, der er mindst tre niveauer bagud, en rune og en klar eller fejlfri ædelsten: tingen kommer op på dit niveau og beholder alt, der er arbejdet på den.',
    kan:L=>{const A=L.filter(erGrej),r=L.filter(i=>isRune(i)),s=L.filter(i=>!erGrej(i)&&!isRune(i));return A.length<2&&r.length<2&&s.length<2&&s.every(i=>i.t>0)&&A.every(i=>i.q>2&&i.lv<=H.lvl-TERNR.ven)},
    giv:L=>({op:loeft(L.find(erGrej))}),
    valg(B){const i=B.filter(i=>erGrej(i)&&egen(i)&&i.q>2&&i.lv<=H.lvl-TERNR.ven).pop(),r=B.find(i=>isRune(i)),s=B.filter(i=>!erGrej(i)&&!isRune(i)&&i.t>0).sort((a,b)=>a.t-b.t)[0];return i&&r&&s?[i,r,s]:null}},
  regnbue:{lv:18,antal:4,n:'Regnbuen',g:'Blå, gul, grøn og orange. Én af hver, og himlen åbner sig.',d:'En magisk, en sjælden, en fra et sæt og en legendarisk ting bliver til en legendarisk ting, du ikke har.',
    kan:L=>L.length<5&&L.every(i=>erGrej(i)&&i.q>0)&&alleFor(L,i=>i.q),
    giv:()=>({it:fundOp(nyUnik())}),
    valg(B){const L=[1,2,3,4].map(q=>B.find(i=>erGrej(i)&&i.q===q));return L.every(Boolean)?L:null}},
  navne:{lv:28,antal:2,n:'Samme navn',g:'To med det samme navn. Den ene husker, hvem den var i gamle dage.',d:'To legendariske ting med samme navn bliver til én, der er ældgammel og en tredjedel stærkere. Den bedste af de to bliver.',
    kan:L=>L.length<3&&L.every(i=>erGrej(i)&&unikAf(i)&&!i.anc)&&ensPaa(L,unikAf),
    giv(L){const[a,b]=L.slice().sort((a,b)=>score(b)-score(a));a.up=Math.max(a.up||0,b.up||0);if(b.lv>a.lv)loeft(a,b.lv);return{op:goerGammel(a)}},
    valg:B=>parAf(B,i=>erGrej(i)&&!i.anc&&unikAf(i)||null)},
  aeldst:{lv:30,antal:3,n:'De tre ældste',g:'Tre orange med hvert sit navn går ind. Én kommer ud, og den er ældre end dem alle.',d:'Tre forskellige legendariske ting bliver til en ældgammel, du ikke har.',
    kan:L=>L.length<4&&L.every(i=>erGrej(i)&&i.q===4)&&alleFor(L,i=>unikAf(i)||i),
    giv:()=>({it:goerGammel(nyUnik())}),
    valg(B){const L=[];for(const i of B)if(erGrej(i)&&i.q===4&&!L.some(x=>unikAf(x)===unikAf(i)))L.push(i);return L.length>2?L.slice(0,3):null}}};
const TERNID=Object.keys(OPSKRIFT);
/* alle ens helte kender det, én af dem har fundet */
const ternKendt=id=>!!(H.tern&&H.tern[id])||Object.values(DB.heroes||{}).some(h=>h&&h.tern&&h.tern[id]);
const ternAntal=()=>TERNID.filter(ternKendt).length;
/* hvad terningen siger til det, der ligger i den: t er tom, kold, lun, nej (rigtigt, men ikke nu), senere (rigtigt, men helten er ikke gammel nok) eller klar */
function ternSvar(L){if(!L.length)return{t:'tom'};const M=TERNID.filter(id=>OPSKRIFT[id].kan(L)),id=M.find(id=>OPSKRIFT[id].antal===L.length);
  if(id){const o=OPSKRIFT[id];if(H.lvl<o.lv)return{t:'senere',id,lv:o.lv};const n=o.nej&&o.nej(L);return n?{t:'nej',id,ord:n}:{t:'klar',id}}
  return{t:L.length>1&&M.some(id=>H.lvl>=OPSKRIFT[id].lv)?'lun':L.length>1?'kold':'en'}}
/* lukker terningen. Alt sker her på én gang, så intet kan gå tabt, hvis man lukker spillet, mens den drejer. null, når det ikke kan lade sig gøre, og så er intet rørt */
function ternLuk(L){L=[...new Set(L)];if(L.length>TERNR.plads||L.some(i=>!H.bag.includes(i)||erLaast(i)))return null;const s=ternSvar(L);if(s.t!=='klar')return null;
  const ny=!ternKendt(s.id),r=OPSKRIFT[s.id].giv(L),vaek=L.filter(i=>i!==r.op),sten=vaek.flatMap(i=>(i.so||[]).filter(Boolean));H.bag=H.bag.filter(i=>!vaek.includes(i));
  for(const g of sten){const i=isRune(g)?{k:'gem',ic:'tomb',g:g.g,t:0,q:2,lv:1}:{k:'gem',ic:'gem',g:g.g,t:g.t,q:1,lv:H.lvl};if(plads(i))H.bag.push(i);else drop(G.p,{item:i})}
  if(r.it)H.bag.push(r.it);(H.tern=H.tern||{})[s.id]=(H.tern[s.id]||0)+1;tael('terning');calc();ev('terning',s.id);persist();return{...r,id:s.id,ny,sten:sten.length}}
/* det, terningen selv må lægge i, de mindst værd først. Aldrig noget, der er bedre end det, helten har på, eller noget, der ikke kan undværes, men en ting, der kun skal ændres, må gerne være god */
function ternValg(id){const o=OPSKRIFT[id];if(!ternKendt(id)||H.lvl<o.lv)return null;const aendrer=id==='hul'||id==='ven',O=new Set(overflod()),B=H.bag.filter(i=>!erLaast(i)&&(!erGrej(i)||aendrer||id==='navne'||junk(i)||O.has(i)||i.q>2&&!better(i)&&!(i.up>(i.fu||0))&&(!i.pw||(H.kraft||[]).includes(i.pw)))).sort((a,b)=>score(a)-score(b)),L=o.valg(B);return L&&ternSvar(L).id===id?L:null}

/* ---------- Terningen i lejren ---------- */
HOOK.push((t,d)=>{if(!H||H.laan||G.area!=='camp')return;const[x,y]=TERNR.sted;
  if(t==='build'){G.props.push({m:'terning',x,y,r:.5});const k=(y|0)*N+(x|0);if(G.g[k]===1)G.g[k]=2;G.lights.push({x,y,r:4.2,i:1.1,c:'cold'});
    plet('terning',x,y-.1,'Den sorte terning',kan('terning')?'Læg noget i den':'Den er kold',()=>kan('terning')?ternVis():toast('Terningen er kold','Kom igen, når du er på niveau '+GAVER.find(g=>g.id==='terning').lv),1.7,2.35);return}
  if(t==='tick'&&kan('terning')&&every('terngnist',.7)){const q=luft(x,y);if(dist(q,G.p)<9)burst({x:q.x+rnd(-.3,.3),y:q.y+rnd(-.3,.3)},2,['#8fb4ff','#c79bff'],.5,70)}});
