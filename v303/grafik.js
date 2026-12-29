/* DREADKNELL: hvor flot spillet skal være. Spilleren vælger under Menu, Spil, Grafik, og DB.opt.gfx husker det: 'auto', '0' Flydende, '1' Balance eller '2' Flot.
   Hvert niveau har sine egne trin til tempo.js, som kun skruer på skarpheden, når en kamp er tung.
   Automatisk begynder på Balance, måler i kampene og skifter selv niveau. Det sker kun, når man kommer et nyt sted hen, hvor billedet alligevel er mørkt, og aldrig i kamp.
   Skygger, effekter, fodspor og nordlys følger niveauet, til spilleren selv slår dem til eller fra (DB.opt.skygger og så videre). Farefelter, fjender og skadetal rører grafikvalget aldrig.
   Regler: tools/t-grafik.js */
const GRAFIK={fra:1,
  // trin: [lys og glød (2, 1 eller 0), skarphed]. Resten er, hvad der er slået til fra begyndelsen
  niveau:[{n:'Flydende',d:'Kører lettest og sparer på batteriet',trin:[[0,1.3],[0,1.1],[0,.9]],skygger:0,effekter:0,fodspor:0,nordlys:0},
          {n:'Balance',d:'Næsten lige så flot, men lettere at køre',trin:[[1,1.5],[1,1.25],[1,1]],skygger:1,effekter:1,fodspor:1,nordlys:1},
          {n:'Flot',d:'Alt er slået til',trin:TEMPO.trin,skygger:1,effekter:1,fodspor:1,nordlys:1}],
  dele:{skygger:'Skygger',effekter:'Gnister og dis',fodspor:'Fodspor i sne og sand',nordlys:'Nordlys'},
  /* målingen. ro: sekunder efter ankomst, før der måles. fjender: så mange vågne tæt på er en kamp. tidlig og nok: sekunders kamp, før der dømmes.
     tung: så stor en del af tiden må billedet højst være skruet i bund. let: så stor en del skal gå helt glat, før det næste niveau prøves. dage: så længe huskes det, at et niveau var for tungt */
  maal:{ro:3,fjender:2,naer:12,tidlig:10,nok:30,meget:.8,tung:.45,let:.93,dage:14}};
const autoG=()=>!['0','1','2'].includes(String(DB.opt.gfx)),
  /* det, Automatisk er nået til: n er niveauet, loft det højeste, telefonen har kunnet holde til, og til er, hvornår loftet glemmes */
  grafA=()=>{const g=DB.graf;return g&&g.n>=0&&g.n<=2?g:DB.graf={n:GRAFIK.fra,loft:2,til:0}},
  grafNiveau=()=>autoG()?grafA().n:+DB.opt.gfx,
  grafDel=k=>{const v=DB.opt[k];return v===undefined?!!GRAFIK.niveau[grafNiveau()][k]:!!v};
/* prøven: skarpheden sættes op til det næste niveaus, mens man spiller videre på sit eget. Holder det i kamp, er der kræfter til at skifte */
const grafTrin=(n,proev)=>proev&&n<2?[[GRAFIK.niveau[n].trin[0][0],GRAFIK.niveau[n+1].trin[0][1]],...GRAFIK.niveau[n].trin]:GRAFIK.niveau[n].trin;
const nytMaal=()=>({t:0,tung:0,let:0});
/* ét billede i kamp. T er tempo.js' tal. 30 jævne billeder i sekundet kan være telefonens strømsparing, og så siger de intet om, hvad den kan.
   spar: spilleren har selv låst spillet til 30. Så er det 30, der skal holdes, og telefonen har dobbelt så lang tid til hvert billede */
function grafMaal(M,T,raw,spar){if(raw<=0||raw>200)return;const s=raw/1000;
  if(spar){M.t+=s;if(T.i/(T.trin.length-1)>=.6||raw>42)M.tung+=s;else if(T.i===0&&raw<38)M.let+=s;return}
  if(T.tag){M.t+=s;if(raw>45)M.tung+=s;return}if(T.jaevn>=30)return;
  M.t+=s;if(T.i/(T.trin.length-1)>=.6||raw>30)M.tung+=s;else if(T.i===0&&raw<22)M.let+=s}
/* dommen: -1 er et niveau ned, 1 et op, 'proev' er at prøve det næste, 'nej' at prøven ikke holdt, og 0 er at blive */
function grafDom(M,n,loft,proev){const K=GRAFIK.maal;if(M.t<K.tidlig)return 0;const tung=M.tung/M.t;
  if(tung>K.meget||M.t>=K.nok&&tung>K.tung)return proev?'nej':n>0?-1:0;if(M.t<K.nok)return 0;
  if(M.let/M.t>=K.let&&n<loft)return proev?1:'proev';return proev?'nej':0}
let grafM=nytMaal(),grafP=0,grafRo=0;
/* kaldes, når man kommer et nyt sted hen. Svaret er 1, når billedet skal stilles om */
function grafAnkomst(nu=Date.now()){grafRo=0;if(!autoG())return 0;const A=grafA();if(A.loft<2&&nu>A.til){A.loft=2;A.til=0}
  const d=grafDom(grafM,A.n,A.loft,grafP);if(!d){if(grafM.t>=GRAFIK.maal.nok)grafM=nytMaal();return 0}
  grafM=nytMaal();grafP=d==='proev'?1:0;if(d==='nej'||d===-1){if(d===-1)A.n--;A.loft=A.n;A.til=nu+GRAFIK.maal.dage*864e5}else if(d===1)A.n++;return 1}
function grafTik(T,raw){if(!autoG()||G.mode!=='play'||maalNu||typeof FILM!=='undefined'&&FILM||M3.venter)return;if((grafRo+=raw/1000)<GRAFIK.maal.ro)return;
  let n=0;for(const e of G.foes||[])if(e.awake&&e.hp>0&&!e.friend&&dist(e,G.p)<GRAFIK.maal.naer)n++;if(n>=GRAFIK.maal.fjender)grafMaal(grafM,T,raw,DB.opt.spar)}
/* 30 eller 60 billeder i sekundet er to forskellige opgaver for telefonen, så målingen begynder forfra. Niveauet bliver, hvor det er, til den er færdig */
function grafLaas(){grafM=nytMaal();grafP=0;const A=grafA();A.loft=2;A.til=0}
HOOK.push(t=>{if(t==='enter'&&grafAnkomst()&&typeof grafNy==='function')grafNy()});
/* spillere fra før v261 beholder det, de har set hele tiden: Flot. Nye begynder på Automatisk */
function grafFlyt(gammel){const o=DB.opt;if(o.grafV)return;o.grafV=1;if(gammel&&autoG())o.gfx='2';else if(autoG())o.gfx='auto'}
/* ---------- Siden i menuen ---------- */
const grafValg=()=>{const nu=autoG()?'auto':String(DB.opt.gfx),k=(id,n,d,x='')=>`<button data-gfx="${id}" class="${nu===id?'on':''}" aria-pressed="${nu===id}"><b>${n}</b><span>${d}</span>${x}</button>`;
  return`<div class="grafv" role="group" aria-label="Grafik">${k('auto','Automatisk','Måler din telefon og vælger selv',nu==='auto'?`<em><i>Lige nu:</i> <i>${GRAFIK.niveau[grafNiveau()].n}</i></em>`:'')}${GRAFIK.niveau.map((q,i)=>k(String(i),q.n,q.d)).join('')}</div>${Object.keys(GRAFIK.dele).map(k=>`<button class="tog${grafDel(k)?' on':''}" data-graf="${k}" role="switch" aria-checked="${grafDel(k)}">${GRAFIK.dele[k]}<i></i></button>`).join('')}<p class="hint">Fjender og farefelter er lige tydelige på dem alle.</p>`};
/* et nyt valg begynder forfra med det, der hører til niveauet */
function grafVaelg(k){DB.opt.gfx=k;for(const d of Object.keys(GRAFIK.dele))delete DB.opt[d];grafM=nytMaal();grafP=0}
