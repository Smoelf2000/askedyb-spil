/* DREADKNELL: musik og omgivelser. Alt er optaget: musikken er mus_*.mp3 (bygget af tools/lyd/musik.py), resten ligger i LYDBANK i audio.js.
   STYKKE hvert stykke musik: længden på ringen i sekunder og styrken
   KLANG  hvad man hører rundt om helten: vind, vand, ild, dyr og dryp
   KAMPV  hvordan musikken vokser med kampen
   MUSIK  spiller det hele. Rolig, når man går rundt. Trommer oven på, når et par fjender er vågnet. Er der mange, tager kampmusikken over: den begynder dæmpet og åbner sig, jo større kampen bliver.
          En boss' musik vokser, efterhånden som bossen taber liv. Bagefter falder det hele til ro igen, og stykket fortsætter, hvor det slap. */
'use strict';
const STYKKE={titel:{l:54.8225,v:1.52},lejr:{l:51.15,v:0.76},aften:{l:49.951375,v:0.87},fest:{l:42.9,v:0.68},mark:{l:104,v:0.6},skov:{l:76.8,v:3,lav:110},slagge:{l:92.90325,v:1.15},kloster:{l:72.0,v:0.77},krypt:{l:28.0,v:1.48,lav:70},dyb:{l:70.05,v:1.27},kyst:{l:67.95,v:0.64},vidde:{l:60.0,v:0.77},taarn:{l:58.45,v:0.99},kamp:{l:47.5,v:2.06},kamp2:{l:68.9,v:1.45},boss:{l:60.0,v:1.9},slut:{l:67.75,v:2.56},sejr:{l:32.0,v:1.66},tromme:{l:16.003187,v:.62}};
/* alle tallene for, hvordan musikken vokser. De måles mod kraft: 0 er ro, en fjende tæt på er .34, to .43, fire .61 og ni eller flere 1 */
const KAMPV={tromme:{ind:.38,ud:.2,lav:.6,fuld:.55},   // trommerne begynder ved ind, holder op under ud og er fuldt fremme ved fuld. lav: hvor stærke de er fra start
  kamp:{fra:.5,til:.95,v:.52,hz:900},boss:{fra:.6,til:1,v:.72,hz:2600},   // fra og til: hvor musikken begynder at åbne sig, og hvor den er helt åben. v og hz: styrken og de højeste toner, før den gør
  aaben:11000,boss0:.6,fase:.85};                       // aaben: helt åben, i hertz. boss0: en boss med fuldt liv. fase: mindst så meget, når bossen har skiftet fase
/* stykker med en tydelig takt: sekunder mellem slagene, første slag i filen og trommernes fart, så de følges ad. De andre stykker flyder, og der går trommerne i deres egen takt */
const TAKT={tromme:{p:.6668,o:.254},kyst:{p:.7229,o:.71}};   // n: så mange trommeslag går der på ét slag i stykket
/* hvilket stykke et område har, og hvilken boss der har sit eget */
const STYKKER={title:'titel',camp:'lejr',start:'mark',mark:'mark',skov:'skov',slagge:'slagge',kloster:'kloster',glod:'slagge',hjerte:'dyb',dyb:'dyb',dag:'dyb',bane:'kloster',rede:'slagge',hoj:'krypt',spejl:'taarn',hule:'dyb',revne:'dyb',kaempe:'krypt',doedsport:'krypt',kyst:'kyst',vrag:'kyst',by:'kyst',vidde:'vidde',ulvehi:'vidde',taarn:'taarn',win:'sejr'},
  BOSSANG={stemme:'slut',ysra:'slut',lytter:'slut'},KAMP2={slagge:1,glod:1,rede:1,dyb:1,hjerte:1,spejl:1,by:1,ulvehi:1,taarn:1,revne:1,dag:1,doedsport:1};   // de sene steder har deres egen kampmusik
/* hvad man hører rundt om helten. l: det der bliver ved, e: det der kommer en gang imellem [lyd, sekunder imellem, 'dag' eller 'nat'], r: rumklang */
const KLANG={
  camp:{r:.4,l:{ild:.55,vind:.16,vand:.2},e:[['knirk',17],['krage',24,'dag']]},
  mark:{r:.35,l:{vind:.5,vand:.2},e:[['krage',10,'dag'],['klokke',27],['ulv',26,'nat'],['kaede',22]]},
  skov:{r:.35,l:{vind:.32,blade:.4},e:[['knirk',9],['krage',18,'dag'],['ulv',24],['hvisk',19]]},
  slagge:{r:.4,l:{lava:.6,vind:.3,ild:.2},e:[['boble',4],['sten',10]]},
  kloster:{r:.7,l:{vind:.2,vand:.28,ild:.16},e:[['kaede',13],['klokke',24],['hvisk',18],['dryp',8]]},
  glod:{r:.55,l:{lava:.75,ild:.32},e:[['boble',3],['sten',9],['kaede',16]]},
  dyb:{r:.85,l:{drone:.5,vand:.22,vind:.12},e:[['dryp',6],['hvisk',11],['sten',15]]},
  hoj:{r:.8,l:{vind:.22,drone:.2},e:[['kaede',10],['dryp',9],['hvisk',16],['sten',14]]},
  spejl:{r:1,l:{drone:.35,vind:.1},e:[['glas',6],['hvisk',12],['dryp',10]]},
  hule:{r:.9,l:{vand:.16,drone:.2},e:[['dryp',3],['sten',13]]},
  rede:{r:.55,l:{lava:.35,drone:.2},e:[['krib',4],['dryp',8],['boble',7]]},
  revne:{r:.8,l:{drone:.55,vind:.22},e:[['hvisk',9],['sten',12],['glas',15]]},
  kyst:{r:.35,l:{hav:.75,vind:.38},e:[['maage',7,'dag'],['klokke',25],['knirk',10]]},
  by:{r:.95,l:{vand:.42,drone:.3},e:[['dryp',3],['klokke',21],['boble',6],['hvisk',15]]},
  vrag:{r:.6,l:{hav:.5,vand:.25},e:[['knirk',4],['klokke',23],['kaede',13],['dryp',7]]},
  vidde:{r:.45,l:{vind:.7},e:[['ulv',14],['knirk',13],['glas',19],['klokke',34]]},
  ulvehi:{r:.9,l:{vind:.25,drone:.25},e:[['ulv',16],['dryp',7],['glas',9]]},
  taarn:{r:1,l:{drone:.32,vind:.28},e:[['glas',5],['hvisk',8],['klokke',26]]},
  kaempe:{r:.6,l:{vind:.55,vand:.35},e:[['sten',7],['klokke',30]]}
};
/* vejret lægger sig oven på områdets egen lyd */
const VEJRLYD={regn:{regn:.6,vind:.15},torden:{regn:.8,vind:.45},taage:{vind:.05},sne:{storm:.45},aske:{storm:.3,vind:.15},gloed:{ild:.3,storm:.2},sporer:{blade:.2}};
const LYDTEMA={kyst:'kyst',hav:'by',skib:'vrag',rede:'rede',hoj:'hoj',spejl:'spejl',vidde:'vidde',ishule:'ulvehi',stjerne:'taarn',camp:'camp',kloster:'kloster',glod:'glod',dyb:'dyb',mark:'mark',skov:'skov',slagge:'slagge'};
const klangFor=a=>KLANG[a]||KLANG[LYDTEMA[typeof AREAS!=='undefined'&&AREAS[a]?AREAS[a].theme:'dyb']]||KLANG.dyb;

const MUSIK=(()=>{
  const KANT=.25,TAENDT=.55,SLUKT=.12,HOLD=10;   // KANT: så meget af ringen ligger ekstra i hver ende af filen. Resten: hvornår kampmusikken tager over, og hvor længe den mindst bliver
  let omr='',nu='',P=null,Tr=null,trom=0,kamp=0,kampT=0,kraft=0,fase=0,loekke={},evt=[],evtA='',sidsteT=0;
  const rn=(a,b)=>a+Math.random()*(b-a),bufs={},paavej={},pos={};
  const send=(g,w)=>{if(w){const x=AC.createGain();x.gain.value=w;g.connect(x);x.connect(verb)}};
  /* et stykke fylder omkring 15 MB, når det er pakket ud, så kun dem, der er brug for nu, bliver liggende */
  const raa={},fil=n=>fetch('mus_'+n+'.mp3').then(s=>s.ok?s.arrayBuffer():Promise.reject(Error(s.status)));
  /* henter et områdes musik i forvejen, og bossens, hvis der er en. Kun filen, for pakket ud fylder den for meget */
  function forvent(a,b){if(DB.opt.mute||DB.opt.music<.02)return;for(const n of[STYKKER[a]||'dyb',b&&(BOSSANG[b]||'boss')])if(n&&!bufs[n]&&!raa[n]&&!paavej[n]){const p=raa[n]=fil(n);p.catch(()=>{delete raa[n]})}const k=Object.keys(raa);if(k.length>4)delete raa[k[0]]}
  function hent(n){if(bufs[n])return Promise.resolve(bufs[n]);return paavej[n]=paavej[n]||(raa[n]||fil(n)).then(b=>LYDBANK.pakUd(b,24000)).then(B=>{delete paavej[n];delete raa[n];return bufs[n]=B},()=>{delete raa[n];setTimeout(()=>delete paavej[n],8000);return null})}
  /* hvor meget kamp der er: 0 når alt er roligt, 1 i de store slag */
  const maal=()=>{if(typeof G==='undefined'||G.mode!=='play'||!G.p)return 0;if(G.boss&&G.boss.awake&&G.boss.hp>0){const b=G.boss,m=KAMPV.boss0+(1-KAMPV.boss0)*(1-Math.max(0,b.hp)/(b.max||b.hp));return fase?Math.max(KAMPV.fase,m):m}let n=0;for(const e of G.foes)if(e.awake&&e.hp>0&&Math.abs(e.x-G.p.x)+Math.abs(e.y-G.p.y)<16)n+=e.el?2.5:e.T.heavy?2:1;return n?Math.min(1,.25+n*.09):0};
  const naat=()=>typeof erNat!=='undefined'&&typeof G!=='undefined'&&G.mode==='play'&&erNat();
  const boss=()=>omr==='boss'||BOSSER.has(omr),BOSSER=new Set(['boss','slut']);
  const kampstykke=()=>KAMP2[typeof G!=='undefined'&&G.area]?'kamp2':'kamp';
  const stille=()=>!kamp&&!boss()&&omr!=='sejr'&&typeof G!=='undefined'&&(G.mode==='play'||G.mode==='menu')&&window.nordMusik?nordMusik():null;   // nordlyset har sin egen stille musik (nordlys.js)
  const vil=()=>!omr?'':!boss()&&omr!=='sejr'&&kamp?kampstykke():(stille()||[omr])[0];
  /* hvor åbent stykket er lige nu: [styrke, højeste toner i hertz]. Kun kamp og boss vokser, resten er altid åbent */
  const aaben=n=>{const K=/^kamp/.test(n)?KAMPV.kamp:BOSSER.has(n)?KAMPV.boss:null;if(!K)return[1,0];const f=Math.max(0,Math.min(1,(kraft-K.fra)/(K.til-K.fra)));return[K.v+(1-K.v)*f,K.hz*Math.pow(KAMPV.aaben/K.hz,f)]};
  function voks(){if(!P||!P.f)return;const[v,hz]=aaben(P.n);if(Math.abs(v-P.vv)<.012)return;P.vv=v;P.vg.gain.setTargetAtTime(v,AC.currentTime,.25);P.f.frequency.setTargetAtTime(hz,AC.currentTime,.25)}
  /* trommerne ligger oven på landets egen musik og kun der */
  const tromV=()=>{const K=KAMPV.tromme;return K.lav+(1-K.lav)*Math.max(0,Math.min(1,(kraft-K.ind)/(K.fuld-K.ind)))};
  /* hvornår trommerne skal begynde, og hvor hurtigt de skal gå, for at følge stykket */
  function takt(){const t=AC.currentTime+.05,q=P&&TAKT[P.n];if(!q)return[t,1];const L=STYKKE[P.n].l,nu=KANT+(P.fra+t-P.t)%L;return[t+((q.o-nu)%q.p+q.p)%q.p,TAKT.tromme.p*(q.n||1)/q.p]}
  function trommer(){const K=KAMPV.tromme,ro=!!P&&P.n===omr&&!kamp&&!boss()&&omr!=='sejr';trom=ro&&(trom?kraft>K.ud:kraft>K.ind)?1:0;
    if(!trom){if(Tr){const q=Tr,t=AC.currentTime,u=kamp?.3:1.1;Tr=null;q.g.gain.cancelScheduledValues(t);q.g.gain.setTargetAtTime(0,t,u);q.s.stop(t+u*6);q.s.onended=()=>q.g.disconnect()}return}
    if(!Tr){const B=bufs.tromme;if(!B){hent('tromme');return}const[t,r]=takt(),s=AC.createBufferSource(),g=AC.createGain();s.buffer=B;s.loop=true;s.loopStart=KANT;s.loopEnd=KANT+STYKKE.tromme.l;s.playbackRate.value=r;g.gain.setValueAtTime(0,AC.currentTime);s.connect(g);g.connect(busM);s.start(t,TAKT.tromme.o);Tr={s,g,v:0}}
    const v=tromV();if(Math.abs(v-Tr.v)>.03){Tr.v=v;Tr.g.gain.setTargetAtTime(v*STYKKE.tromme.v,AC.currentTime,.35)}}
  const sejrSlut=()=>{if(omr==='sejr')omr=STYKKER[typeof G!=='undefined'&&G.area]||'dyb'};   // sejren spilles kun én gang
  function stop(ud){if(!P)return;const p=P,t=AC.currentTime,L=STYKKE[p.n].l;P=null;if(p.n!=='sejr')pos[p.n]=(p.fra+t-p.t)%L;else sejrSlut();p.g.gain.cancelScheduledValues(t);p.g.gain.setTargetAtTime(0,t,ud);p.s.stop(t+ud*6);p.s.onended=()=>p.g.disconnect()}
  function start_(n,B,ind){const T=STYKKE[n],s=AC.createBufferSource(),g=AC.createGain(),t=AC.currentTime,ring=n!=='sejr',fra=ring&&!/^(kamp|boss|slut)/.test(n)?pos[n]||0:0;s.buffer=B;
    if(ring){s.loop=true;s.loopStart=KANT;s.loopEnd=KANT+T.l}else s.onended=()=>{if(P&&P.s===s){P=null;const a=typeof G!=='undefined'&&G.area;omr=STYKKER[a]||'dyb';nu=''}};
    g.gain.setValueAtTime(0,t);g.gain.setTargetAtTime(T.v*(fase?1.15:1)*((stille()||[])[0]===n?stille()[1]:1),t,ind);P={n,s,g,t,fra};
    // lav: dybe toner under det tal tages ud. En telefon kan ikke spille dem, og i høretelefoner overdøver de resten
    if(T.lav){const h=AC.createBiquadFilter(),h2=AC.createBiquadFilter();for(const q of[h,h2]){q.type='highpass';q.frequency.value=T.lav;q.Q.value=.6}s.connect(h);h.connect(h2);h2.connect(g)}else s.connect(g);
    if(/^kamp/.test(n)||BOSSER.has(n)){const[v,hz]=aaben(n),f=P.f=AC.createBiquadFilter(),vg=P.vg=AC.createGain();P.vv=v;f.type='lowpass';f.Q.value=.5;f.frequency.value=hz;vg.gain.value=v;g.connect(f);f.connect(vg);vg.connect(busM)}else g.connect(busM);
    s.start(t,(ring?KANT:0)+fra)}
  /* skifter til det stykke, der er brug for. Det gamle toner ud, når det nye er klar */
  function skift(){const n=vil();if(!n||n===nu)return;nu=n;const ctx=AC;hent(n).then(B=>{if(AC!==ctx||nu!==n)return;if(!B){nu='';return}const br=/^(kamp|boss|slut)/.test(n);const fraKamp=!!P&&/^(kamp|boss|slut)/.test(P.n);stop(br?.35:fraKamp?1.8:1.1);start_(n,B,br?.25:fraKamp?2:1.2);
    const behold=new Set([n,omr,'tromme',...(kamp?[]:[kampstykke()])]);for(const k in bufs)if(!behold.has(k))delete bufs[k]})}
  /* music('mark') får et område, 'title', 'win' eller 'boss'. Nogle bosser har deres eget */
  function spil(n){fase=0;kamp=0;kraft=0;if(n==='boss'){const b=typeof G!=='undefined'&&G.boss;n=b?BOSSANG[b.k]||(b.kz||b.T&&b.T.kaempe||G.area==='kaempe'?'slut':'boss'):'boss'}else if(n==='kloster'&&typeof G!=='undefined'&&G.area==='kloster'&&G.floor>=2)n='krypt';else n=STYKKER[n]||(STYKKE[n]?n:'dyb');omr=n;if(AC){if(STUDIE.paa)forvent('title');else tikMusik(0)}}   // under introen hentes forsidens musik kun, og den begynder, når logoet er væk
  function tikMusik(dt){const m=maal();kraft+=(m-kraft)*Math.min(1,dt/(m>kraft?.8:3.5));if(kraft<.02&&!m)kraft=0;kampT+=dt;
    if(DB.opt.mute||DB.opt.music<.02){if(P)stop(.2);trommer();nu='';return}
    if(!kamp&&kraft>TAENDT){kamp=1;kampT=0}else if(kamp&&kraft<SLUKT&&kampT>HOLD)kamp=0;
    if(kraft>.3&&!kamp&&!boss())hent(kampstykke());if(m>0&&!boss())hent('tromme');skift();voks();trommer()}
  /* omgivelser: det, der bliver ved. Tallet er styrken, når et område beder om 1 */
  const LOEB={blade:0.21,regn:0.33,storm:0.44,natlyd:0.08,drone:0.23,vind:0.35,vand:0.32,hav:0.5,ild:0.61,lava:0.4};
  function start(k){const g=AC.createGain(),L=loekke[k]={g,st:[],v:0,stille:0},ctx=AC;g.gain.value=0;g.connect(busA);
    const i=R=>{if(!R||AC!==ctx||loekke[k]!==L)return;const s=AC.createBufferSource();s.buffer=R.B;s.loop=true;s.connect(g);s.start(0,Math.random()*R.B.duration);L.st.push(s)},R=LYDBANK.ring(k);
    if(R)i(R);else LYDBANK.hent(k,'ring').then(R=>{if(!R&&loekke[k]===L)delete loekke[k];i(R)});return L}
  /* lydene, der kommer en gang imellem. De har en retning */
  const PLET=['maage','krage','ulv','klokke','kaede','dryp','knirk','sten','boble','hvisk','hammer','glas','krib'];
  function plet(k,pan,v=1,t){const g=AC.createGain();g.gain.value=v;let u=g;if(AC.createStereoPanner){const p=AC.createStereoPanner();p.pan.value=Math.max(-1,Math.min(1,pan));g.connect(p);u=p}u.connect(busA);LYDBANK.spil('p_'+k,{bus:g,t,r:rn(.94,1.06),v:PLETV[k]||1,rum:.25,sen:1});setTimeout(()=>u.disconnect(),12000)}
  const PLETV={maage:0.24,krage:0.22,ulv:0.22,klokke:0.28,kaede:0.24,dryp:0.22,knirk:0.34,sten:0.81,boble:0.22,hvisk:0.13,hammer:0.12,glas:0.15,krib:0.17};
  function klang(dt){const o=DB.opt,til=!o.mute&&o.omg>.02,play=typeof G!=='undefined'&&(G.mode==='play'||G.mode==='menu'),a=play&&G.area?G.area:'kloster',K=klangFor(a),skue=typeof G!=='undefined'&&G.mode==='title'&&window.SKUE&&SKUE.STED[SKUE.sted],vil={...(skue?skue.lyd:K.l)},   // på startskærmen lyder der af heltens eget sted (skue.js)
     ude_=typeof ude!=='undefined'&&play&&ude();
    if(ude_){const V=VEJRLYD[vejret()];if(V)for(const k in V)vil[k]=(vil[k]||0)+V[k];if(naat()&&!V)vil.natlyd=a==='slagge'?0:.5}
    if(play&&window.fosLyd){const v=fosLyd();if(v)vil.vand=(vil.vand||0)+v}   // et vandfald tæt på (fos.js)
    if(!til)for(const k in vil)vil[k]=0;
    verbG.gain.setTargetAtTime(.3+K.r*.4,AC.currentTime,.8);
    for(const k in LOEB){const v=vil[k]||0;let L=loekke[k];if(!L){if(!v)continue;L=start(k)}if(L.v!==v){L.v=v;L.g.gain.setTargetAtTime(v*LOEB[k],AC.currentTime,1.1)}if(!v){L.stille+=dt;if(L.stille>7){for(const s of L.st)s.stop();L.g.disconnect();delete loekke[k]}}else L.stille=0}
    if(!til||!play)return;if(evtA!==a){evtA=a;evt=K.e.map(e=>rn(1.5,e[1]))}
    K.e.forEach((e,i)=>{if((evt[i]-=dt)>0)return;evt[i]=e[1]*rn(.6,1.5);if(e[2]&&ude_&&(e[2]==='nat')!==naat())return;if(kraft>.6&&Math.random()<.6)return;plet(e[0],rn(-.9,.9),rn(.45,1))})}
  function tik(){if(!AC||AC.state!=='running')return;const n=AC.currentTime,dt=Math.min(.5,n-sidsteT);sidsteT=n;tikMusik(dt);klang(dt)}
  /* lyden bliver lavet forfra (LYDVAGT i audio.js): husk, hvor stykket var, og begynd det igen i den nye */
  function glem(){if(P&&P.n==='sejr')sejrSlut();if(P&&P.n!=='sejr')pos[P.n]=(P.fra+AC.currentTime-P.t)%STYKKE[P.n].l;P=Tr=null;trom=0;nu='';loekke={};sidsteT=0}
  return{glem,tik,spil,plet,hent,forvent,PLET,PLETV,LOEB,get navn(){return P?P.n:''},get omr(){return omr},get trommer(){return!!Tr},get aaben(){return P&&P.f?P.vv:1},maal,saet(k){kraft=k},aabenVed(n,k){const g=kraft;kraft=k;const r=aaben(n);kraft=g;return r},set fase(v){fase=v;if(P)P.g.gain.setTargetAtTime(STYKKE[P.n].v*(v?1.15:1),AC.currentTime,.5)},get kraft(){return kraft},
    /* til lydprøven (tools/lyd.js): spiller et stykke eller en omgivelse direkte ind i en optagelse */
    proeve(n,sek,omg){for(const q in loekke)delete loekke[q];if(!omg){const g=AC.createGain(),s=AC.createBufferSource();g.gain.value=STYKKE[n].v;s.buffer=bufs[n];s.connect(g);g.connect(busM);s.start(0,Math.max(0,STYKKE[n].l*.4));return}
      const K=KLANG[n]||{l:{},r:.5,e:[]};verbG.gain.value=.3+K.r*.4;for(const q in(KLANG[n]?K.l:{[n]:1})){const L=start(q);L.g.gain.value=(KLANG[n]?K.l[q]:.6)*LOEB[q]}for(const e of K.e)plet(e[0],rn(-.8,.8),.8,rn(.5,sek-3))}}
})();

/* monstrenes stemmer. Hvert slags kød lyder af noget: knogler rasler, edderkopper klikker, genfærd jamrer */
const ROEST={};for(const k of['knogle','klik','munk','aand','knurr','sten','boble','slagge','dybt'])ROEST[k]=(t,bus,h)=>LYDBANK.spil('r_'+k+(h?'_d':''),{bus,r:.93+Math.random()*.14,rum:.12});
const ROESTER={skel:'knogle',archer:'knogle',vaern:'knogle',jager:'knogle',imp:'klik',moder:'klik',tyv:'klik',cult:'munk',aander:'munk',sanger:'munk',wraith:'aand',skygge:'aand',brute:'sten',golem:'sten',hald:'sten',kdel:'sten',byld:'slagge',druknet:'boble',krabbe:'klik',sirene:'aand',anker:'sten',skipper:'sten',rimulv:'knurr',urulv:'knurr',isgolem:'sten',praest:'munk'};
/* bossernes egne stemmer (lyd_3.js): [navn, hastighed]. Boss bag en dødsport låner stemmen fra den, den ligner, i et dybere leje */
const BOSSROEST=new Set('boss demon stemme moder hald skygge kolos rod slagge skipper urulv ysra lytter solkonge rodkonge krofatter stenklang borgmester'.split(' '));
function bossStemme(e,doed){if(!e||!e.boss||!e.T||e.T.lille&&!BOSSROEST.has(e.k)||!doed&&!(e.awake&&e.hp>0))return null;const k=e.k,f=e.T.fig;return BOSSROEST.has(k)?[k,1]:[BOSSROEST.has(f)?f:'skygge',.86]}
/* en lyd et sted på banen: retning efter skærmen, svagere jo længere væk */
function lydsted(x,y,v=1){const p=G.p,dx=x-p.x,dy=y-p.y,d=Math.hypot(dx,dy),g=AC.createGain();g.gain.value=v/(1+d*.16);if(!AC.createStereoPanner){g.connect(lysere);return g}const s=AC.createStereoPanner();s.pan.value=clamp((dx-dy)/11,-.85,.85);g.connect(s);s.connect(lysere);setTimeout(()=>s.disconnect(),5000);return g}
const ROESTV={knogle:0.59,klik:0.37,munk:0.46,aand:0.29,knurr:0.43,sten:1.75,boble:0.66,slagge:0.5,dybt:1.06};
const roest=(e,h)=>{if(typeof AC==='undefined'||!AC||DB.opt.mute)return;const b=h&&bossStemme(e,1);if(b)return LYDBANK.spil('boss_'+b[0]+'_d',{bus:kanal('boss'),r:b[1],rum:.15,sen:1});const k=e.boss&&!e.T.lille?'dybt':ROESTER[e.k]||'munk';ROEST[k](AC.currentTime,lydsted(e.x,e.y,(e.boss?1:h?.75:.5)*ROESTV[k]),h)};
let roestT=0,skridtT=0,hjerteT=0,skridtK=0;
HOOK.push((t,d)=>{if(t==='kill'&&G.t-roestT>.09){roestT=G.t;roest(d,1)}if(t==='fase')MUSIK.fase=1;if(t==='enter'&&G.boss&&typeof LYDBANK!=='undefined'){const b=bossStemme(G.boss,1);if(b)for(const n of['','_d'])for(let i=0;i<2;i++)LYDBANK.hent('boss_'+b[0]+n,i)}if(t!=='tick')return;const dt=d,p=G.p;if(!p||p.dead||G.mode!=='play')return;
  // monstre der får øje på helten, siger noget. Højst et ad gangen
  if(G.t-roestT>.5)for(const e of G.foes)if(e.awake&&!e.sagt&&!e.boss&&e.hp>0){e.sagt=1;roestT=G.t;roest(e,0);break}   // ikke bosser: deres sagt hører til den første linje (bosser.js)
  if(p.mv>.3){skridtT-=dt;if(skridtT<=0){skridtT=.27;skridtK^=1;SFX.skridt(AREAS[G.area].theme,iVaadt(p.x,p.y)?'regn':ude()?vejret():'',skridtK)}}else skridtT=.05;
  const f=livFare();if(f>0){if((hjerteT-=dt)<=0){hjerteT=FARE.slag[0]+(FARE.slag[1]-FARE.slag[0])*f;G.slagT=G.t;SFX.hjerte(FARE.lyd[0]+(FARE.lyd[1]-FARE.lyd[0])*f)}}else hjerteT=0});
/* Lidt liv: hjertet slår hurtigere og højere, jo tættere på døden helten er, og skærmens kant pulserer i takt (fareKant i ui.js). Midten af billedet er altid fri, så ingen fjende eller advarsel på jorden bliver skjult */
const FARE={fra:.3,slag:[.95,.52],lyd:[.9,1.9],klar:.74},livFare=()=>{const p=G.p;return!p||p.dead||p.hp>=S.hp*FARE.fra?0:clamp(1-p.hp/(S.hp*FARE.fra),.05,1)};
