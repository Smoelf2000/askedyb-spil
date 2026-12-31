/* DREADKNELL: styrkeprøver. Hver gang helten bliver mærkbart stærkere, vågner en prøvesten i nærheden, og bag den venter netop de fjender, den nye styrke er god imod.
   En ny evne, der rammer bredt, får en sværm. En, der går igennem, får en række. En, der flytter helten, får skytter hele vejen rundt. Den store evne får en horde og er ladet fra begyndelsen. En legendarisk ting får en udfordrer med navn.
   Stenen gør intet af sig selv: ingen fjender, før man stiller sig ved den. Går man sin vej eller falder, sover den igen og kan prøves om. Der er højst én ad gangen, og resten venter i H.proev.koe.
   hold er, hvor mange omgange der kommer. Alle tal står i PROEVE. H.proev: set er det, helten allerede har kunnet, og koe er de prøver, der venter. */
const PROEVE={fra:3,kendt:6,ro:7,imellem:45,koe:3,sent:{fra:16,hver:2},afstand:[8,17],fri:3.4,staa:.5,vaek:20,loen:'proeve',
  slags:{
    svaerm:{n:'Sværmen',t:'Mange, svage og tæt sammen',liv:.8,skade:.6,tal:9,hold:2},
    raekke:{n:'Rækken',t:'De står på linje',liv:.9,skade:.7,tal:7,hold:2},
    kreds:{n:'Kredsen',t:'Skytter hele vejen rundt',liv:1,skade:.65,tal:5,hold:2},
    horde:{n:'Horden',t:'Din store evne er ladet',liv:.9,skade:.6,tal:8,anf:1},
    mester:{n:'Udfordreren',t:'Én, der er værd at prøve kræfter med',liv:1,skade:.8,tal:0,anf:3},
    par:{n:'Parret',t:'To stærke på én gang',liv:1,skade:.75,tal:0,anf:1,anf2:1}},
  /* hvilken prøve en evne passer til, efter måden den bruges på */
  evne:{proj:'raekke',chain:'raekke',march:'raekke',charge:'kreds',spring:'kreds',leap:'kreds',falk:'kreds',shadows:'kreds',summon:'horde',buff:'par'},
  sene:['par','svaerm','mester','horde','raekke','kreds']};
LOOT.proeve=[{gem:1},{p:.4,rune:1},{n:3,gold:[6,12,1]},{p:.6,pot:1}];

/* det, helten kan lige nu, som korte navne: et nyt navn er en ny styrke */
function proevKan(){const L=[];for(const k of C.sk){const r=H.sk[k.id]||0;if(!k.use||!r)continue;const s=PROEVE.evne[k.use]||'svaerm';L.push(['e:'+k.id,s]);if(k.valg&&r>=VALGRANG)L.push(['v:'+k.id,s])}
  if(H.lvl>=ULT[H.cls].lv)L.push(['u','horde']);for(const i of Object.values(H.gear))if(i&&i.pw)L.push(['l:'+i.n,'mester']);
  const S_=PROEVE.sent;if(H.lvl>=S_.fra&&H.lvl%S_.hver===0)L.push(['n:'+H.lvl,PROEVE.sene[(H.lvl-S_.fra)/S_.hver%PROEVE.sene.length]]);return L}
/* en helt, der allerede har spillet, begynder med det, han kan, og får kun prøver for det nye */
function proevSe(){const L=proevKan(),ny=!H.proev&&H.aab&&H.lvl>=PROEVE.kendt,P=H.proev&&H.proev.set?H.proev:(H.proev={set:Object.fromEntries(L.map(q=>[q[0],1])),koe:[]});if(ny&&P.set.u){delete P.set.u}   // så er Horden den første prøve
    for(const[k,s]of L)if(!P.set[k]){P.set[k]=1;P.koe=P.koe.filter(q=>q!==s);P.koe.push(s);if(P.koe.length>PROEVE.koe)P.koe.shift();proevT=Math.max(proevT,PROEVE.ro)}return P}
/* en helt ny helt møder den første sten, når den store evne er prøvet af, og ikke midt i alt det andet nye. Den, der allerede har haft en, mister den aldrig */
const proevKendt=()=>bliver('proeve',!!H.proev||H.lvl>=PROEVE.kendt);
let proevT=0,proevSek=0;
const proevSted=()=>G.g&&!G.safe&&!G.won&&!/^(start|bane|dag|revne|kaempe|doedsport|spoegskib)$/.test(G.area)&&!G.F.boss&&!H.laan&&H.lvl>=PROEVE.fra&&!rolig();
const proevRo=()=>{const p=G.p;return!p.dead&&!G.boss&&!G.hold&&!(G.ritual&&G.ritual.paa)&&!G.foes.some(e=>e.hp>0&&e.awake&&!e.passive&&!e.friend&&dist(e,p)<11)};
/* et sted i nærheden, man kan gå hen til (G.flow er skridt fra helten), med luft omkring og uden for andres veje */
function proevPlads(){const[a,b]=PROEVE.afstand,L=[],optaget=[...G.gates||[],...G.chests,...G.shrines,...G.things,...G.npcs,...(G.plads||[]),...(G.hs||[]),G.way,G.exit].filter(Boolean),px=G.p.x|0,py=G.p.y|0;
  for(let y=Math.max(3,py-b);y<=Math.min(N-4,py+b);y++)for(let x=Math.max(3,px-b);x<=Math.min(N-4,px+b);x++){const d=G.flow[y*N+x];if(d<a||d>b||G.vejAf&&G.vejAf[y*N+x]<2.5)continue;L.push([x,y])}
  for(let n=0;n<60&&L.length;n++){const[x,y]=L[ri(0,L.length-1)],s={x:x+.5,y:y+.5},l=n<40?2:1;let fri=1;for(let v=-l;v<=l&&fri;v++)for(let u=-l;u<=l;u++)if(G.g[(y+v)*N+x+u]!==1){fri=0;break}
    if(fri&&!(G.land&&iVand(s.x,s.y))&&!optaget.some(q=>dist(q,s)<PROEVE.fri)&&!G.foes.some(e=>e.hp>0&&dist(e,s)<6))return s}return null}
function proevStil(k){const s=proevPlads();if(!s)return false;const D=PROEVE.slags[k],o={...s,m:'waystone',s:.6,lab:'Prøvesten: '+D.n,proeve:k,
    on(){if(o.used)return;if(!o.t0||G.t-o.set>.3)o.t0=G.t;o.set=G.t;if(!o.lyst||G.t-o.lyst>1){o.lyst=G.t;ring(o.x,o.y,1.5,[1,.3,.15],0xff4a20,5,PROEVE.staa)}if(G.t-o.t0>=PROEVE.staa)proevBegynd()}};
  G.things.push(o);G.proev={o,k,l:null};SFX.item();ring(o.x,o.y,2,[1,.3,.15],0xff4a20,6,.8);besked('En prøvesten er vågnet: '+D.n,D.t,'#ff9a7a',0,1);return true}
/* den længste frie vej ud fra stenen, så rækken kan stå lige */
function proevRetning(o){let b=0,m=-1;for(let i=0;i<16;i++){const a=i/16*TAU;let l=1;while(l<9&&open(o.x+Math.cos(a)*l,o.y+Math.sin(a)*l))l+=.5;const v=l+Math.cos(a-Math.atan2(o.y-G.p.y,o.x-G.p.x))*.5;if(v>m){m=v;b=a}}return[b,Math.max(2.5,Math.floor(m))]}
function proevBegynd(){const P=G.proev;if(!P||P.l)return;P.o.used=1;P.t=G.t;P.nr=1;P.l=[];proevKald();if(P.k==='horde')H.ult=100;SFX.roar();shake=Math.max(shake,8);ring(P.o.x,P.o.y,3,[1,.3,.15],0xff4a20,1,.6);ev('proeve',P)}
function proevKald(){const P=G.proev,o=P.o,k=P.k,D=PROEVE.slags[k],L=P.l=[],[a,lang]=proevRetning(o),mix=G.F.mix,lv0=G.lv;
  const let_=mix.filter(m=>!FOES[m].heavy&&!FOES[m].range&&!FOES[m].fly),sk=mix.filter(m=>FOES[m].range&&!FOES[m].fly),tung=mix.filter(m=>FOES[m].heavy),ud=(f,r)=>({x:o.x+Math.cos(f)*r,y:o.y+Math.sin(f)*r});
  const ny=(m,c,q={})=>{const s=open(c.x,c.y)&&walkable(o,c)?c:taet(o,2.2),e=foe(m,s.x,s.y,{awake:1,born:.5+L.length*.06,...q});e.hp=e.max*=D.liv;e.dmg*=D.skade;e.lv=G.lv;e.proeve=k;L.push(e);return e};
  G.lv=H.lvl;try{
    const midt=ud(a,Math.min(5,lang)),art=let_.length?pick(let_):'skel';
    if(D.anf===3)ny(pick(tung.length?tung:let_.length?let_:['brute']),midt,{el:3});
    else if(D.anf){const v=pick(tung.length?tung:['brute']);ny(v,midt,{el:1});if(D.anf2)ny(let_.length?pick(let_):'skel',ud(a+.7,Math.min(4,lang)),{el:1})}
    for(let i=0;i<D.tal;i++){
      if(k==='raekke')ny(art,ud(a,Math.min(lang,2.6+i*.85)));
      else if(k==='kreds')ny(sk.length?pick(sk):'archer',ud(a+i/D.tal*TAU,5));
      else if(k==='horde')ny(pick(let_.length?let_:['skel']),ud(a+(i-3.5)*.42,3.6+i%2));
      else{const f=i*2.4,r=.42*Math.sqrt(i);ny(art,{x:midt.x+Math.cos(f)*r,y:midt.y+Math.sin(f)*r})}}
  }finally{G.lv=lv0}}
/* helten gik sin vej eller faldt: stenen sover igen, og prøven er der stadig */
function proevSov(){const P=G.proev;if(!P||!P.l)return;for(const e of P.l)if(e.hp>0){burst(e,6,['#ff7a4a','#5a2a1a'],2);e.hp=0;e.gone=1}G.foes=G.foes.filter(e=>!P.l.includes(e)||e.dead);P.l=null;P.o.used=0;P.o.t0=0}
function proevSlut(){const P=G.proev,o=P.o,lv=H.lvl;G.things=G.things.filter(q=>q!==o);G.proev=null;const H_=H.proev,i=H_.koe.indexOf(P.k);if(i>=0)H_.koe.splice(i,1);H_.antal=(H_.antal||0)+1;proevT=PROEVE.imellem;
  drop(o,{item:P.k==='mester'?makeItem(lv+1,{q:3}):bedre(lv+1)||makeItem(lv+1,{q:3})});spill(o,PROEVE.loen,lv);stoev(4+Math.round(lv*.4));tael('proeve');
  SFX.chest();ring(o.x,o.y,3.2,[1,.75,.3],0xffc060,1,.7);toast('Prøven er bestået: '+PROEVE.slags[P.k].n,'','#ffd75e');ev('proevet',P);persist()}
HOOK.push((t,d)=>{if(!H||!G)return;
  if(t==='build'){G.proev=null;proevT=Math.max(proevT,4);return}
  if(t==='die'){proevSov();return}
  if(t!=='tick'||G.mode!=='play'||!G.p)return;
  const P=G.proev;if(P&&P.l){if(P.l.every(e=>e.hp<=0)){if(P.nr<(PROEVE.slags[P.k].hold||1)){P.nr++;proevKald();SFX.rival?SFX.rival():SFX.roar();ring(P.o.x,P.o.y,2.4,[1,.3,.15],0xff4a20,1,.5)}else proevSlut()}else if(dist(P.o,G.p)>PROEVE.vaek){proevSov();toast('Prøvestenen sover igen','Den venter på dig','#c9b27a')}return}
  if(proevT>0)proevT-=d;if((proevSek-=d)>0||H.laan||G.area==='bane')return;proevSek=.5;if(!proevKendt())return;
  const Q=proevSe();if(P){if(!Q.koe.includes(P.k)){G.things=G.things.filter(q=>q!==P.o);G.proev=null}return}
  if(!Q.koe.length||proevT>0||!proevSted()||!proevRo())return;if(!proevStil(Q.koe[0]))proevT=3});
/* stenen ses på det lille kort */
const kortPr=window.stederPaaKort;window.stederPaaKort=()=>{const L=kortPr?kortPr():[],P=G.proev;return P&&!P.l?[...L,{x:P.o.x,y:P.o.y,f:1}]:L};
