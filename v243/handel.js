/* DREADKNELL: reglerne bag guld og point. Her fordeles egenskabspoint, her bestemmes det, hvad der er skrammel, og her ligger købmandens varer og Dagens fund. Vinduet står i butik.js. */

/* ---------- Egenskabspoint ----------
   Helten fordeler dem selv: to til det, klassen lever af, og ét til liv. H.selv er 1, når spilleren hellere vil gøre det. Point, der allerede er sat, flyttes aldrig af sig selv. */
function fordel(){let n=0;while(H.ap>0){H.ap--;H.at[H.ap%3===0?'vit':CLS[H.cls].main]++;n++}return n}
const autoFordel=()=>H&&!H.selv&&!H.laan&&H.ap>0?fordel():0;
/* alle point tilbage i hånden, så de kan sættes på en ny måde */
function fordelOm(){const b=CLS[H.cls].base;for(const k in b){H.ap+=Math.max(0,H.at[k]-b[k]);H.at[k]=Math.min(H.at[k],b[k])}}
/* en helt fra en ældre udgave kan have point liggende. De bliver sat, første gang man går ud i verden */
HOOK.push(t=>{if(t!=='build'||!H||H.laan||!G.p)return;const n=autoFordel();if(!n)return;calc();G.p.hp=S.hp;G.p.mp=S.mp});

/* ---------- Skrammel ----------
   Alt, der ikke er bedre end det, helten eller svenden har på. Sæt, legendariske ting, ædelsten og alt, der er arbejdet på hos Brok, bliver liggende.
   Det, spilleren selv har låst (i.laas), bliver aldrig solgt, smadret, byttet eller ofret. Det samme gælder alt, der hører til et gemt build (builds.js). Alt nyt, der tager ting fra tasken for altid, skal spørge erLaast(i) */
const erLaast=i=>!!(i&&i.laas)||iBuild(i),laasSkift=i=>{if(!i)return false;if(i.laas)delete i.laas;else i.laas=1;return erLaast(i)};
const junk=i=>!erLaast(i)&&i.k!=='gem'&&i.q<3&&(i.up||0)<=(i.fu||0)&&!i.pw2&&!(i.so||[]).some(Boolean)&&!better(i)&&!svBedre(i)&&!medPlus(i);
/* en ting i tasken, der bliver bedre end den, helten har på, hvis Brok flytter plusserne over på den. Kun den bedste til hver plads tæller */
const plusScore=i=>{const g=i.k!=='gem'&&egen(i)&&H.gear[slotFor(i)];return g&&!plusLaast(g)&&(g.up||0)>(i.up||0)?score({...i,up:g.up})/score(g):0};
const medPlus=i=>{if(!kan('smed'))return false;const v=plusScore(i);return v>1.05&&!H.bag.some(x=>x!==i&&x.k===i.k&&plusScore(x)>v)};
/* følgesvenden har kun brug for den bedste ting til hver plads */
const svEneste=i=>svBedre(i)&&!H.bag.some(x=>x!==i&&x.k===i.k&&svBedre(x)&&svScore(x)>svScore(i));
/* Sæt og legendariske ting, man ikke har brug for. Det her bliver i tasken: alt, der er bedre, låst eller arbejdet på, den bedste ting med en kraft, der hverken står i Broks bog eller sidder i ens udstyr, og én af hver del til et sæt, man har noget af på, eller har fire forskellige dele til (gamle dele, ti niveauer bagud, tæller ikke) */
function overflod(){const paa=Object.values(H.gear).filter(Boolean),L=H.bag.filter(i=>i.k!=='gem'&&i.q>2),beh=i=>erLaast(i)||(i.up||0)>(i.fu||0)||i.pw2||(i.so||[]).some(Boolean)||better(i)||svEneste(i)||medPlus(i),
    fast=L.filter(beh),kraft=new Set([...(H.kraft||[]),...[...paa,...fast].flatMap(i=>[i.pw,i.pw2])]),del=new Set([...paa,...fast].filter(i=>i.set).map(i=>i.set+i.k)),nok={},ud=[];
  for(const i of[...paa,...L])if(i.set)(nok[i.set]=nok[i.set]||new Set()).add(i.k);
  for(const i of L.filter(i=>!fast.includes(i)).sort((a,b)=>score(b)-score(a))){
    if(i.pw&&!kraft.has(i.pw)){kraft.add(i.pw);continue}
    if(i.set&&(nok[i.set].size>3||paa.some(x=>x.set===i.set))&&i.lv>H.lvl-10&&!del.has(i.set+i.k)){del.add(i.set+i.k);continue}
    ud.push(i)}
  return ud}
const vaerdi=L=>L.reduce((o,i)=>{o.n++;o.g+=price(i);o.s+=SMEDJE.stoev[i.q]*(i.anc?2:1);return o},{n:0,g:0,s:0});
/* sælger en liste fra tasken. Svaret kan gives til fortryd, så længe man er i vinduet */
function saelgListe(L){const r={...vaerdi(L),L};L=new Set(L);H.bag=H.bag.filter(i=>!L.has(i));H.gold+=r.g;H.stoev=(H.stoev||0)+r.s;return r}
const kanFortryd=r=>!!r&&r.n>0&&H.gold>=r.g&&(H.stoev||0)>=r.s&&iTasken()+r.L.filter(i=>i.k!=='gem').length<=BAL.bag;
function fortryd(r){if(!kanFortryd(r))return false;H.gold-=r.g;H.stoev-=r.s;H.bag.push(...r.L);return true}
const skrammel=()=>H.bag.filter(junk).reduce((o,i)=>{o.n++;o.g+=price(i);o.s+=SMEDJE.stoev[i.q]*(i.anc?2:1);return o},{n:0,g:0,s:0});
/* smadrer ting fra tasken. Det giver ingenting: guld og jernstøv får man kun ved at sælge i lejren eller sende dem hjem. Svaret kan gives til fortryd */
function smadrListe(L){const s=new Set(L=L.filter(i=>!erLaast(i)));H.bag=H.bag.filter(i=>!s.has(i));return{n:L.length,g:0,s:0,L}}

/* ---------- Hvad fund og belønninger er værd (FUNDV i data.js) ----------
   En ting, der falder sent i historien, er allerede forstærket. fu husker, hvor meget den var fra starten, så den stadig kan være skrammel, når den er samlet op */
function fundOp(i){if(!i||i.k==='gem'||i.up||i.fu!==undefined||i.lv<FUNDV.op.fra)return i;const m=1+Math.floor((i.lv-FUNDV.op.fra)/FUNDV.op.hver);i.fu=i.up=i.q<2?0:ri(i.q>2?1:0,m);return i}
/* hvor meget et fund er værd i et land på niveau lv: 1 er det hele. Falder gradvist, når helten er for stærk til stedet */
const fundK=(lv,mindst=FUNDV.let.ting)=>clamp(1-(H.lvl-lv-FUNDV.let.fri)*FUNDV.let.ned,mindst,1);
/* det samme bytte, som et for let land giver det: mindre guld, færre sten og runer, og gode ting bliver som regel til jævne. Svarer null, når der intet er. En boss' egen ting bliver aldrig til noget andet, for den falder kun én gang */
function letFund(it,lv){if(G.safe||fundK(lv)>=1)return it;const i=it.item;if(it.gold)return{...it,gold:Math.max(1,Math.round(it.gold*fundK(lv,FUNDV.let.guld)))};
  if(!i||i.k!=='gem'&&(i.q<2||UNI.some(u=>u.from&&u.n===i.n))||R()<fundK(lv))return it;return i.k==='gem'?null:{...it,item:makeItem(i.lv,{q:1,k:i.k})}}
/* alt bytte, hvis størrelse følger landet, lægges på jorden her. Gaver, der følger helten (første gang, opgaver, segl), bruger drop */
const dropLet=(o,it,lv=G.lv)=>{it=letFund(it,lv);if(it)drop(o,it)};
const opgGuld=(g,l=H.lvl)=>Math.round(g*(1+FUNDV.opg[0]*(l-1)+FUNDV.opg[1]*Math.max(0,l-6)**2)),gaveGuld=(a,b,l=H.lvl)=>Math.round(a+b*l*(1+FUNDV.gave*Math.max(0,l-10)));

/* ---------- Købmanden ---------- */
const HANDEL={varer:6,bedre:3,proev:40,pris:5,eliksir:l=>25+l*3,chance:l=>60+l*35,fund:{lv:2,up:2,pris:l=>Math.round((200+150*l+45*l*l)/50)*50}};
const cost=i=>Math.round(price(i)*HANDEL.pris*(bygT('torv')>2?.85:1)*markedPris()),eliksirC=()=>HANDEL.eliksir(H.lvl),gambleC=()=>HANDEL.chance(H.lvl);
/* en vare skal ikke kun have en grøn pil. Den skal også kunne mærkes i skade eller overlevelse */
const rigtigGod=i=>{if(!better(i))return false;const[a,b]=compare(i);return a+b>.01};
/* seks ting og en ædelsten. De tre første er bedre end det, helten har på, hvis det kan lade sig gøre */
function nyeVarer(){const L=[];for(let n=0;n<HANDEL.varer+Math.min(2,bygT('torv'))*2;n++){let i;for(let k=0;k<HANDEL.proev;k++){i=makeItem(H.lvl+1,{q:pick([1,1,2,2,2])});if(n>=HANDEL.bedre||rigtigGod(i)&&!L.some(x=>x.k===i.k))break}L.push(i)}if(bygT('torv')>1)L[L.length-1]=makeItem(H.lvl+1,{q:3});return[...L.sort((a,b)=>better(b)-better(a)),makeGem(H.lvl)]}
/* Dagens fund: én legendarisk ting til heltens egen klasse. Den gemmes ved navn og følger heltens niveau, så den ikke bliver gammel, mens man sparer op */
const fundLv=()=>H.lvl+HANDEL.fund.lv,fundTing=n=>{const i=makeItem(fundLv(),{q:4,uni:n});i.up=HANDEL.fund.up;return i};
function dagensFund(){const f=H.dagF;if(!f||f.d!==today()){const ejer=n=>[...H.bag,...Object.values(H.gear)].some(i=>i&&i.n===n),L=UNI.filter(u=>!u.from&&u.lv<=fundLv()+1&&fits(u)&&!(f&&f.n===u.n)),ny=L.filter(u=>!ejer(u.n)&&!(H.kraft||[]).includes(u.pw)),god=ny.filter(u=>rigtigGod(fundTing(u.n))),V=god.length?god:ny.length?ny:L;H.dagF={d:today(),n:pick(V).n,k:0}}
  return{i:fundTing(H.dagF.n),pris:HANDEL.fund.pris(H.lvl),solgt:!!H.dagF.k}}
/* Et køb kan fortrydes, så længe tingen ligger urørt i tasken: r er {i: tingen, p: prisen, n: pladsen hos købmanden eller 'fund', f: dagens fund}. Varen kommer tilbage på sin plads, og guldet tilbage i pungen */
const kanFortrydKoeb=r=>!!r&&H.bag.includes(r.i);
function fortrydKoeb(r,L){if(!kanFortrydKoeb(r))return false;H.bag.splice(H.bag.indexOf(r.i),1);H.gold+=r.p;if(r.n!=='fund')L.splice(r.n,0,r.i);else if(H.dagF===r.f)H.dagF.k=0;return true}
const HANDL={
  koeb(L,n){const i=L[n];if(!i||H.gold<cost(i)||!plads(i))return null;H.gold-=cost(i);L.splice(n,1);H.bag.push(i);return i},
  fund(){const f=dagensFund();if(f.solgt||H.gold<f.pris||!plads(f.i))return null;H.gold-=f.pris;H.dagF.k=1;H.bag.push(f.i);return f.i},
  chance(){if(H.gold<gambleC()||iTasken()>=BAL.bag)return null;H.gold-=gambleC();const i=makeItem(H.lvl+1,{luck:3});H.bag.push(i);return i},
  /* fylder bæltet, så langt pungen rækker */
  eliksir(alle){let n=0;while(H.pots<potMax()&&H.gold>=eliksirC()&&(alle||!n)){H.gold-=eliksirC();H.pots++;n++}return n},
  saelg(n){const i=H.bag[n];if(!i||erLaast(i))return null;const r=smadr(i);H.bag.splice(n,1);return r}};
