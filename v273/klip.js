/* DREADKNELL: se en evne, før man vælger den. Et lille klip på evnesiden viser helten bruge evnen på nogle fjender, med spillets egne regler og figurer, så det altid passer til evnen, som den er lige nu.
   Klippet går kun i gang af sig selv, når det er nyt (vis): de første KLIPT.selv gange, evnen åbnes, og én gang igen, når den får et nyt valg. Ellers står der et stille billede med en afspil-knap. Det spiller én gang og ender på det stille billede.
   Klippet lukker med menuen. Imens tegnes verden bag menuen ikke, og det stille billede tegnes kun, til det står færdigt, så siden bliver lettere og ikke tungere.
   Rummet: klippet har sin egen G, H og S og alt det andet, kampen husker. ind() bytter det ind og ud() bytter det ud igen inden for det samme kald, så helten, stedet og det gemte aldrig mærker noget. Kun kampens egne lyttere (kampHook) hører med.
   Evner, der altid virker, vises som den samme kamp to gange, uden og med evnen (KLIPPAS), med tallene i en lille tabel (KLIPTAL). Skikkelserne vises med form:<navn>, og en vejs faste kraft med pas:<vej>; hvordan dens kamp er, står i pas.klip i VEJE.
   En ny evne skal ikke skrives ind her, medmindre den kræver noget særligt i SCENE. Prøves af tools/t-klip.js og, i en rigtig browser, af tools/klip.js */
const KLIPT={foer:.55,ud:.3,naer:2.3,fjern:4.3,foelg:.3,zoom:1.2,naert:1.12,stor:.72,kampe:14,min:3.2,max:9.6,midt:32,selv:2,byg:12,stil:.8};
/* det særlige ved en evne: d er afstanden til fjenderne, l hvor længe scenen varer, lig hvor mange faldne der ligger der, slaa om helten slår bagefter, fyld om der kommer flere fjender, og igen hvornår evnen bruges igen, raekke om fjenderne står bag hinanden, foelg hvor meget kameraet går med helten, start hvornår evnen bruges, mat hvor meget af deres liv de har, og stil hvilket øjeblik det stille billede viser */
const SCENE={
  storm:{l:4.6},leap:{d:4.2,igen:[1.5,2.4]},nova:{l:3.4},twin:{slaa:1,l:6,fyld:1},charge:{d:3.6,foelg:.75},cry:{slaa:1,l:5.5,fyld:1},holy:{slaa:1,l:5.5,fyld:1},
  prison:{d:3.6,l:6.4},raise:{l:6.5,d:4,fyld:1},haer:{l:6.5,d:4,fyld:1,lig:3},lig:{lig:3,l:3.6,mat:.6},gennem:{raekke:1,l:3.4,mat:.7},spyd:{raekke:1,mat:.8},forband:{l:5,slaa:1},haand:{l:6.2},ribben:{l:5},
  faelde:{d:6.6,l:5.2,gaa:1.5,start:.15},spring:{d:2.1,l:3.4,foelg:.75},falk:{l:4.4},jagt:{slaa:1,l:6,fyld:1},regn:{l:4.4},guard:{d:2,l:4.6,gaa:1.3,hug:1},ult:{d:3.2,l:5.4,n:7,rundt:1,mat:.8},form:{d:2.8,l:8.6,foelg:.85,n:7,rundt:1,mat:2.4,fyld:1}};
for(const[t,L]of[[.65,'chain leap draen multi gennem spring spyd'],[.95,'forband falk'],[1.15,'guard ult pillar ashes spin storm twin holy'],[1.5,'meteor regn'],[2,'haer form']])for(const q of L.split(' '))(SCENE[q]=SCENE[q]||{}).stil=t;
Object.assign(SCENE,{ildmoder:{d:4.4,l:4},stormvinter:{d:3.8,l:4.2},solridder:{d:3.6,l:4.2},jernfaestning:{d:1.9,l:5.6,rundt:1,fyld:1},bladdanser:{d:2.2,l:6.2,rundt:1,fyld:1},genganger:{d:3.6,l:6.5,fyld:1},knoglekonge:{d:3.8,l:6.5,fyld:1},blodfyrste:{raekke:1,d:2.2,l:3.6},skarpskytte:{raekke:1,d:4.4,l:3.6,mat:.8},flokfoerer:{d:4.2,l:4}});for(const v in VEJE)for(const q of VEJE[v])SCENE['ult:'+q.id]={d:3,l:Math.min(9.6,q.ult.dur+1.6),n:7,rundt:1,mat:v==='witch'?1.6:3.5,fyld:1};
const KLIPSAER={miner:{d:3,gaa:1},krans:{d:2.2,l:5.5,fyld:1,rundt:1},sole:{d:2.4,l:5.5,fyld:1,rundt:1},follow:{d:2.6},kuglelyn:{l:5},sol:{l:4.6},skaar:{rundt:1},alle:{rundt:1,d:2.8},rund:{rundt:1},medfoelg:{d:3,rundt:1,l:5.2,fyld:1},runde:{d:2.3,rundt:1,l:5.5,fyld:1},efter:{l:4},revne:{raekke:1,rundt:0,d:2.6,l:4.4,mat:.8},bane:{raekke:1,d:2}};

/* de evner, der altid virker: den samme kamp to gange, først uden evnen og så med den på højeste rang, og tallene under klippet. Terningerne er de samme i begge kampe, så forskellen er evnens.
   slags er, hvad der sker: slag helten slår løs, vaern og torn fjenderne slår på helten, der tager imod, draen begge slår, evne den første evne bruges, så tit det går, hoest svage fjender og halvtomt liv og mana, ven det er falken eller de døde, der slår.
   Den første af evnens bonusser, der står her, bestemmer slagsen. En ny bonus skal have en linje i KLIPTAL */
const KLIPPAS={slags:[['fg','ven'],['kill','hoest'],['thorn','torn'],['mp','evne'],['cdr','evne'],['mreg','evne'],['arm','vaern'],['dodge','vaern'],['hpp','vaern'],['reg','vaern'],['leech','draen']],
  slag:{l:5.2,d:1.7,n:5,liv:16,m:'Skade i klippet'},vaern:{l:6,d:1.9,n:4,liv:14,slaar:.085,m:'Liv tilbage'},draen:{l:6,d:1.9,n:4,liv:20,slaar:.085,fra:.4,m:'Liv tilbage'},torn:{l:5.2,d:1.4,n:4,liv:3,slaar:.1,m:'Skade i klippet'},evne:{l:6.2,d:4,n:5,liv:9,m:'Gange brugt'},hoest:{l:5,d:2.3,n:4,liv:.8,fra:.35,m:'Liv og mana fra drab'},ven:{l:6,d:3.4,n:4,liv:16,m:'Skade i klippet'}};
const KLIPTAL={ed:['Skade',s=>s.dmg],as:['Angrebsfart',s=>100+s.as,'%'],crit:['Kritisk chance',s=>s.crit,'%'],cdm:['Kritisk skade',s=>s.cdm,'%'],burn:['Brandskade',s=>s.burn,'%'],leech:['Livsdræn',s=>s.leech,'%'],combo:['Største combobonus',s=>BAL.combo.max*(100+s.combo),'%'],
  dodge:['Undvigelse',s=>s.dodge,'%'],ms:['Løbefart',s=>100+s.ms,'%'],arm:['Skade, du tager',s=>100-s.red*100,'%'],hpp:['Mest liv',s=>s.hp],thorn:['Skade tilbage',s=>s.thorn,'%'],reg:['Liv i sekundet',s=>s.reg],mreg:['Mana i sekundet',s=>s.mreg],mp:['Mest mana',s=>s.mp],
  cdr:['Ventetid',s=>100-s.cdr,'%'],kill:['Liv og mana pr. drab',s=>s.kill],fg:['Skade fra dem, der hjælper dig',s=>100+s.fg,'%']};

const KLIP=(()=>{
  let nu=null,rum=null,ude=null,cv=null,cx=null;
  /* alt det, kampen husker uden for G, H og S. Kommer der en ny husker til i en af kampens filer, skal den med her */
  const hent=()=>({G,H,S,C,N,R,shake,stop,slo,biteT,mem,rundC,lowT,artNu,ligNu,dolkNu,dsh,slagL,slagN,slagT,holdt,kritT,bidT,sprN,sprT,ultNuT,zoomK,zoomU,moerk,glimt}),
    saet=o=>{({G,H,S,C,N,R,shake,stop,slo,biteT,mem,rundC,lowT,artNu,ligNu,dolkNu,dsh,slagL,slagN,slagT,holdt,kritT,bidT,sprN,sprT,ultNuT,zoomK,zoomU,moerk,glimt}=o)};
  const FAST=[proc,kraftT,held,joy,mouse],byt=(o,v)=>{for(const k in o)delete o[k];Object.assign(o,v)};
  function ind(){ude={r:hent(),f:FAST.map(o=>({...o})),h:[...HOOK],o:{mute:DB.opt.mute,vib:DB.opt.vib,numbers:DB.opt.numbers}};
    saet(rum.r);FAST.forEach((o,i)=>byt(o,rum.f[i]));HOOK.length=0;HOOK.push(...KAMPHOOK);DB.opt.mute=true;DB.opt.vib=false;DB.opt.numbers=!!(nu&&nu.p)}
  function ud(){if(!ude)return;rum.r=hent();rum.f=FAST.map(o=>({...o}));saet(ude.r);FAST.forEach((o,i)=>byt(o,ude.f[i]));HOOK.length=0;HOOK.push(...ude.h);Object.assign(DB.opt,ude.o);ude=null}
  /* evnen, også når den hører til en vej, helten ikke har valgt. ult:<vej> er vejens ultimative evne, og ult: er heltens gamle */
  const vejP=id=>/^pas:/.test(id)?(VEJE[H.cls]||[]).find(v=>v.id===id.slice(4)):null,formK=id=>/^form:/.test(id)?id.slice(5):'';
  const evneK=id=>C.sk.find(s=>s.id===id)||CLS[H.cls].sk.find(s=>s.id===id),erUlt=id=>id==='ult'||/^(ult|form):/.test(id);
  /* en evne, der altid virker, eller en vejs faste kraft */
  const erPas=id=>{const k=evneK(id);return!!(vejP(id)||k&&!k.use&&k.p)};
  /* helten i klippet er en afskrift. Den kan evnen, også når den rigtige helt ikke har lært den endnu */
  function helt(id,v){const h=JSON.parse(JSON.stringify(H));h.laan=1;h.sk={...h.sk};h.mod={...h.mod};h.rival=null;h.form='';h.beg=(h.beg||[]).filter(q=>q!==id);const k=evneK(id),u=/^ult:/.test(id)&&id.slice(4),f=formK(id);if(erPas(id))return h;if(f){h.form=f;h.formNy=Object.fromEntries(Object.keys(SKIKK).map(q=>[q,1]));h.bog={...h.bog,[SKIKK[f].fra[0]]:Math.max((h.bog||{})[SKIKK[f].fra[0]]||0,SKIKK[f].fra[1])}}else if(u){h.vej=u;h.vejU=1;h.lvl=Math.max(h.lvl,VEJT.ult)}else if(id==='ult:')h.vejU=0;if(k){if(k.vej)h.vej=k.vej;h.sk[id]=Math.max(h.sk[id]||0,v>=0?VALGRANG:1);if(v>1){h.beg=[id];h.mod[id]=0;h.lvl=Math.max(h.lvl,VEJT.begge[0])}else if(v>=0)h.mod[id]=v;else delete h.mod[id]}return h}
  /* det, den faste evne skal vise: tallene uden og med, hvordan kampen skal være, og hvilken evne helten bruger i den */
  function passiv(id){const k=evneK(id),V=vejP(id),K=V&&(V.pas.klip||{}),o=V?V.pas.s||{}:k.p,sl=V?K.slags||'slag':(KLIPPAS.slags.find(([q])=>k.p[q]!==undefined&&!k.p.ed&&!k.p.crit&&!k.p.as)||[0,'slag'])[1],P={slags:sl,...KLIPPAS[sl],V,k,med:0,res:[null,null],keys:Object.keys(o).filter(q=>KLIPTAL[q]&&o[q])};
    if(V)for(const q in K)if(!/^(slags|brug|ekstra)$/.test(q))P[q]=K[q];
    const akt=C.sk.filter(q=>q.use&&!q.vej),brug=V?K.brug&&akt.find(q=>q.id===K.brug):sl==='evne'?akt.filter(q=>q.mul&&q.cost).sort((a,b)=>a.cd-b.cd||a.t-b.t)[0]:sl==='ven'?H.cls==='falk'?akt.find(q=>q.id==='falk'):akt.find(q=>q.id==='haer'):null;P.brug=brug?brug.id:'';P.mana=sl==='evne'&&!V&&!k.p.cdr;if(P.mana)P.m='Mana at bruge';P.taget=!V&&sl==='vaern'&&!k.p.hpp&&!k.p.reg;if(P.taget)P.m='Skade taget';if(V)P.ekstra=K.ekstra||[];return P}
  /* helten i klippet med eller uden evnen. Alt andet er det samme */
  function stil(m){const P=nu.p,V=P.V;P.med=m;if(P.brug)H.sk[P.brug]=Math.max(1,H.sk[P.brug]||0);if(V){H.lvl=Math.max(H.lvl,VEJT.vej);H.vej=m?V.id:''}else H.sk[P.k.id]=m?RANK:0;calc();return S}
  /* bliver kun de kritiske slag hårdere, skal der også være nogle i kampen. De er der lige tit i begge */
  const kritisk=()=>{const P=nu.p;if(P.k&&P.k.p.cdm&&!P.k.p.crit)S.crit=Math.max(S.crit,40)};
  const terning=()=>{let a=nu.p.fro;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
  const plan=(id,v)=>{if(nu.p){const P=nu.p;return{d:P.d,l:P.l,n:P.n,rundt:!!P.slaar||P.slags==='hoest',fyld:P.fyld||P.slags==='hoest'||P.slags==='slag',slaa:!/torn|vaern|ven/.test(P.slags)&&(!P.brug||!!P.V),gaa:1}}const k=evneK(id),m=k&&v>1?{...k.valg[0].m,...k.valg[1].m,...(BEGGE[id]||{}).m}:k&&v>=0?k.valg[v].m:{},o={...SCENE[id]||(formK(id)?SCENE.form:erUlt(id)&&SCENE.ult)};for(const q in m)if(m[q]&&KLIPSAER[q])Object.assign(o,KLIPSAER[q]);
    if(k){o.d=o.d||(/spin|nova|cone|buff/.test(k.use)?KLIPT.naer:KLIPT.fjern);if(/spin|nova/.test(k.use)||k.id==='holy')o.rundt=o.rundt??1;if(m.gange)o.igen=[1.35,2.1].slice(0,m.gange-1);else if(!o.igen&&!o.l&&k.cd<=2.5)o.igen=[1.5,2.4]}
    o.l=Math.min(KLIPT.max,Math.max(KLIPT.min,o.l||0,o.igen?o.igen[o.igen.length-1]+1.5:0));return o};
  /* fjenderne har så meget liv, at evnen kan mærkes: nogle falder med det samme, andre skal have mere */
  function fjende(p,a,d,i,born){const k=erUlt(nu.id)||nu.id==='guard'?null:SK(nu.id),slag=S.dmg*(k&&k.mul?Math.max(.5,mulOf(k)):1.4),e=foe('skel',p.x+Math.cos(a)*d,p.y+Math.sin(a)*d,{awake:1,born});
    const P=nu.p;if(P){e.a=a+Math.PI;e.hp=e.max=P.s0.dmg*C.atk.mul*P.liv*[.8,1.2,1,1.4,.9][i%5];e.dmg=P.slaar?P.s0.hp*P.slaar/(1-P.s0.red)/(C.tough||1):1;e.cd=P.slaar?.3+i*.35:99;if(P.slags==='ven')e.spd*=.6;if(P.gaa)e.spd*=P.gaa;return e}
    e.a=a+Math.PI;e.hp=e.max=slag*[.8,1.5,1,2.2,1.2][i%5]*(nu.id==='guard'?2:nu.o.mat||1);e.spd*=nu.o.gaa||.5;e.cd=nu.o.hug?.25+i*.5:3+i*.4;return e}
  function scene(){for(const k in proc)delete proc[k];if(nu.p){saet({...hent(),...ro()});FRO().forEach((v,i)=>byt(FAST[i],v));const P=nu.p;if(nu.t>0)P.res[P.med]=P.tal;R=terning();stil(nu.t>0?1-P.med:0);kritisk();P.tal=0;P.trin=0}
    const o=nu.o,M=KLIPT.midt,a=-Math.PI/4,for_=o.rundt?0:Math.min(2,o.d*.42),p0=G.p,b=G.buffs;
    base('bane',0);G.g=new Uint8Array(N*N);G.room=new Uint8Array(N*N);G.rooms=[];for(let y=6;y<58;y++)G.g.fill(1,y*N+6,y*N+58);G.fresh=0;G.klip=1;G.god=G.free=nu.p?0:1;G.formSagt=1;G.dealt=0;G.mode='play';G.theme=THEMES.camp;G.falke=[];G.buffs=[];G.lights=[{x:M,y:M,r:15,i:.95,c:'warm'},{x:M+5,y:M-6,r:9,i:.8,c:'cold'}];
    if(b&&b.length&&!nu.p)calc();player(M-Math.cos(a)*for_,M-Math.sin(a)*for_,a);if(p0){const p=G.p;byt(p0,p);G.p=p0}
    const p=G.p,n=o.n||5;for(let i=0;i<n;i++){const v=o.rundt?a+i*TAU/n+.3:o.raekke?a+[0,.07,-.07,.05,-.04][i]:a+[0,.5,-.5,.22,-.26][i%5]*(o.d<3?1.5:1)*(o.hug?.6:1);if(o.hug&&i>2)break;fjende(p,v,o.d+(o.raekke?i*.85-.6:[0,.25,.35,1.2,1.4][i%5]*(o.d>5?.5:1)),i,0)}
    for(let i=0;i<(o.lig||0);i++){const v=a+[.25,-.45,.9][i],c=foe('skel',p.x+Math.cos(v)*(o.d-.9),p.y+Math.sin(v)*(o.d-.9),{});G.foes.pop();c.hp=0;c.gone=1;c.dead=1.2;c.a=i*2;G.corpses.push(c)}
    nu.t=0;nu.fe=0;nu.naeste=1.7;nu.l=o.l;nu.tur=[o.start||KLIPT.foer,...(o.igen||[])];nu.ny=0;H.ult=100;if(!formK(nu.id))H.form='';
    if(nu.p){const P=nu.p;p.hp=S.hp*(P.fra||1);p.mp=P.mana?Math.min(S.mp,SK(P.brug).cost+S.mp-P.s0.mp):S.mp*(P.fra||1);if(P.mana)P.tal=p.mp;nu.tur=[];if(P.slaar)for(const e of G.foes)e.steady=99;if(P.slags==='evne')for(const e of G.foes)e.spd*=.35}}
  /* ét skridt af scenen. Som i spillet selv, også de korte stop og den langsomme tid i de hårde slag */
  /* terningerne kan give en kamp, der ikke ligner. Derfor prøves nogle stykker uden billede, og den, der kommer nærmest det rigtige forhold mellem uden og med, bliver vist, hver gang */
  function find(m){const P=nu.p;let b=null;for(P.fro=1;P.fro<=KLIPT.kampe;P.fro++){nu.t=0;P.res=[null,null];P.rest=0;scene();for(let i=0;i<2*nu.o.l*62&&P.res[1]==null;i++)skridt(1/60);const f=P.taget?(P.res[0]||0)/Math.max(1,P.res[1]||0):(P.res[1]||0)/Math.max(1,P.res[0]||0),v=m?Math.abs(Math.log(Math.max(.01,f)/m)):f>=1.04?0:2-f;if(!b||v<b[0])b=[v,P.fro,P.res];if(v<.06)break}P.fro=b[1];P.fundet=b[2];P.res=[null,null];P.rest=0;nu.t=0}
  function skridt(dt){if(!nu.p)return skridtEn(dt);
    // hele skridt af samme længde, så de to kampe er ens på alle telefoner
    const P=nu.p,q=1/60;P.rest=Math.min(.1,(P.rest||0)+dt);while(P.rest>=q){P.rest-=q;const n=G.corpses.length,p=G.p,h0=p.hp,F=[...G.foes].map(e=>[e,e.hp]);skridtEn(q);if(nu.t<q*1.5)continue;
      if(P.slags==='hoest')P.tal+=Math.max(0,G.corpses.length-n)*S.kill*2;else if(P.taget)P.tal+=Math.max(0,h0-p.hp);else if(P.m==='Liv tilbage')P.tal=p.hp;else if(P.mana)P.tal+=S.mreg*q;else if(P.slags!=='evne'||P.V)for(const[e,h]of F)P.tal+=Math.max(0,h-Math.max(0,e.hp));   // også det, ilden tager
      // kampen skal kunne ses til ende: er livet lavt, holder fjenderne sig tilbage
      if(P.slaar&&p.hp<S.hp*.2)for(const e of G.foes){e.cd=Math.max(e.cd,2);if(!(e.wind>0))e.wind=0}}}
  function pasGoer(){const P=nu.p,p=G.p;if(nu.t<.45||nu.t>nu.l-.5)return;if(P.brug){if(!((p.cds[P.brug]||0)>0)&&!(p.cast>0)&&(P.slags!=='ven'||!P.trin)){const k=SK(P.brug);if(P.slags==='evne'&&!P.V&&p.mp<k.cost)return;if(P.V||P.slags==='ven')p.mp=S.mp;if(useSkill(P.brug)!==false&&(p.cds[P.brug]||0)>0){P.trin=1;if(P.slags==='evne'&&!P.V&&!P.mana)P.tal++}}}}
  function skridtEn(dt){const p=G.p,o=nu.o;nu.t+=dt;shake=Math.max(0,shake-dt*34);if(nu.t>=nu.l){nu.gang++;scene();if(nu.p)return}
    if(nu.p)pasGoer();
    else if(p.form){if(nu.t>nu.naeste){const i=nu.fe%3;if(formEvne(i)!==false){nu.fe++;nu.naeste=nu.t+1.9}}else formSlag()}
    else if(nu.id==='guard'){if(G.foes.some(e=>e.wind>0&&e.wind<.13&&dist(e,p)<2.2))guard()}
    else if(nu.tur.length&&nu.t>=nu.tur[0]){const r=erUlt(nu.id)?ultimate():useSkill(nu.id);if(r!==false)nu.tur.shift()}
    if(o.slaa&&nu.t>KLIPT.foer+.6&&target(C.atk.ranged?8:3)&&!(p.spin>0))attack();
    const lever=G.foes.filter(e=>e.hp>0).length;if(o.fyld&&lever<3&&nu.t>1&&nu.t<nu.l-1.6&&G.t-nu.ny>.5){nu.ny=G.t;fjende(p,-Math.PI/4+(R()-.5)*(o.rundt?6:2),(nu.p?2.4:3.4)+R(),G.t*7|0,.45)}
    // er der ingen tilbage, og er evnen brugt færdig, begynder scenen forfra uden at vente
    if(!nu.p&&!lever&&!o.fyld&&!nu.tur.length&&nu.id!=='guard')nu.l=Math.min(nu.l,nu.t+1.2);
    if(stop>0)stop-=dt;else{const k=slo>0?.35:1;slo-=dt;update(dt*k)}}
  const ro=()=>({shake:0,stop:0,slo:0,biteT:-9,mem:[],rundC:null,lowT:0,artNu:null,ligNu:null,dolkNu:0,dsh:0,slagL:[],slagN:0,slagT:0,holdt:0,kritT:-9,bidT:-9,sprN:0,sprT:0,ultNuT:null,zoomK:0,zoomU:0,moerk:0,glimt:0}),FRO=()=>[{},{skyts:0,ro:0,ny:0,faa:0,faaT:-9,evne:0},{},{id:null,x:0,y:0,dx:0,dy:0},{on:0,x:0,y:0}];
  function byg(){rum={r:{...hent(),G:{mode:'play',t:0,buffs:[],rules:null},H:helt(nu.id,nu.v),...ro(),R:Math.random},
      f:FRO()};
    ind();try{calc();if(nu.p){const P=nu.p,s1=stil(1);kritisk();const d1=dps();P.smax={hp:Math.max(1,s1.hp),mp:Math.max(1,s1.mp)};P.s0=stil(0);P.L=P.keys.map(k=>[KLIPTAL[k][0],KLIPTAL[k][1](P.s0),KLIPTAL[k][1](s1),KLIPTAL[k][2]||'']).concat(P.ekstra||[]);kritisk();find(P.slags==='slag'&&P.k&&!P.k.p.combo?d1/dps():0)}scene();nu.gang=0}finally{ud()}}
  const valgNr=id=>{const k=evneK(id),v=valgt(k);return begge(k)?2:v?k.valg.indexOf(v):-1};
  /* vælger eller lærer man noget, mens klippet kører, begynder det forfra med det nye */
  const tegn=id=>[valgNr(id),H.sk[id]||0,S.sk].join();
  function aabn(id,v){nu={id,v:v??valgNr(id),valg:valgNr(id),her:tegn(id),gang:0,stil:0,o:null,p:null};if(erPas(id)){nu.p=passiv(id);nu.p.fro=7}nu.o=plan(id,nu.v);const f=SKIKK[formK(id)];if(f&&window.M3&&M3.ogsaa)M3.ogsaa([f.look]);byg()}
  let gik=0;let roNu=null;const stille=()=>roNu??(typeof calm!=='undefined'&&calm);
  /* evnen åbnes: er klippet nyt for spilleren, spiller det, ellers står det stille. DB.klipset husker, hvor tit hver evne er åbnet, og hvilke valg der er vist.
     Den, der har bedt telefonen om ro på skærmen, får altid det stille billede først */
  function vis(id){const v=valgNr(id),k=(formK(id)?'':H.cls+':')+id,m=DB.klipset=DB.klipset||{},ny=!stille()&&((m[k]||0)<KLIPT.selv||v>=0&&!m[k+'.'+v]);
    if(ny){m[k]=Math.min(KLIPT.selv,(m[k]||0)+1);if(v>=0)m[k+'.'+v]=1;persist()}aabn(id);if(!ny)nu.stil=1}
  /* skikkelserne er store, så kameraet står længere væk */
  const taet=()=>KLIPT.zoom*(nu.p?KLIPT.naert:formK(nu.id)?KLIPT.stor:1);
  const filer=()=>Object.keys(M3.klar).length+(HELT3D.til(H.cls)?.5:0);
  /* kameraet går lidt med helten */
  const kam=()=>{const p=G.p,M=KLIPT.midt,f=nu.o.foelg||KLIPT.foelg;return{fx:M+(p.x-M)*f,fz:M+(p.y-M)*f}};
  /* det stille billede: scenen køres frem til et godt øjeblik uden at blive tegnet. For en evne, der altid virker, er det kampen med evnen */
  function stilBillede(){const P=nu.p;nu.t=0;if(P){P.med=0;nu.t=1e-6}scene();const til=nu.o.stil||(P?2:KLIPT.stil),q=1/30;while(nu.t<til){skridt(q);GFX.frame(G,q,{dry:1,zoom:taet(),shake:0,...kam()})}if(P)P.res=P.fundet;nu.stil=2;nu.bil=0;nu.ind=0}
  function luk(){if(!nu)return;nu=rum=null;GFX.klip.slip();if(cv&&cv.parentNode)cv.remove();size()}
  const plads=()=>{const e=$('klip');return e&&!$('menu').hidden&&e.clientWidth>40?e:null};
  /* på en lav skærm ligger klippet ellers bag knappen nederst. Der er plads til lukkeknappen foroven */
  function frem(e){if(e.classList.contains('top'))return;const s=e.closest('.det'),r=s&&s.querySelector('.row'),v=s&&s.querySelector('.klipv,.klipt'),y=s?e.offsetTop-s.offsetTop:0;if(!s)return;
    if(!/auto|scroll/.test(getComputedStyle(s).overflowY))return e.scrollIntoView({block:'nearest'});if(y+e.offsetHeight+(v?v.offsetHeight+10:4)>s.clientHeight-(r?r.offsetHeight:0))s.scrollTop=y-46}
  /* oven på billedet: om evnen er med, liv og mana over helten, fjendernes liv og tallene fra slagene */
  function skilt(w,h,d){const P=nu.p,p=G.p,f=clamp(w/330,.8,1.5);cx.setTransform(d,0,0,d,0,0);cx.lineJoin='round';
    const ord=(s,x,y,z,c,a=1)=>{cx.globalAlpha=a;cx.font=`700 ${z}px Grenze,Georgia,serif`;cx.lineWidth=3;cx.strokeStyle='#07080cdd';cx.strokeText(s,x,y);cx.fillStyle=c;cx.fillText(s,x,y);cx.globalAlpha=1},
      bar=(x,y,b,t,q,c)=>{y=Math.max(4,y);cx.fillStyle='#07080ccc';cx.fillRect(x-b/2-1,y-1,b+2,t+2);cx.fillStyle=c;cx.fillRect(x-b/2,y,b*clamp(q,0,1),t)};
    cx.textAlign='center';for(const e of G.foes)if(e.hp>0&&!(e.born>0)&&e.hp<e.max){const[x,y]=GFX.project(e.x,e.y,2.1);bar(x,y,30*f,3*f,e.hp/e.max,'#b8242e')}
    if(P.slaar||P.slags==='hoest'||P.slags==='evne'&&!P.V){const[x,y0]=GFX.project(p.x,p.y,2.45),b=52*f,m=P.smax,y=Math.max(12*f,y0);if(P.slags!=='evne')bar(x,y-6*f,b*S.hp/m.hp,5*f,p.hp/S.hp,'#58b84a');if(!P.slaar)bar(x,y+2*f,b*S.mp/m.mp,5*f,p.mp/S.mp,'#4a86ff')}
    for(const t of G.txt){const[x,y]=GFX.project(t.x,t.y,t.z);ord(tr(t.t),x,Math.max(26*f,y),Math.min(24,t.s*.85)*f,t.c,Math.min(1,t.l*3))}
    cx.textAlign='left';ord(tr(P.med?'Med evnen':'Uden evnen'),9,22*f,17*f,P.med?'#c9a4ff':'#efe8dc');cx.setTransform(1,0,0,1,0,0)}
  /* tallene under klippet. Kun det, der har ændret sig, skrives */
  const talT=v=>v>=100?fmt(Math.round(v)):String(Math.round(v*10)/10).replace('.',',');
  function visTal(){const P=nu.p,e=$('klipt');if(!e)return;const c=nu.stil?P.fundet:P.med?[P.res[0],P.tal]:[P.tal,P.res[1]];for(const i of[0,1]){const b=e.querySelector(`[data-k="${i}"]`),t=c[i]==null?'…':talT(c[i]);if(b&&b.textContent!==t)b.textContent=t}
    if(+e.dataset.med!==P.med){e.dataset.med=P.med}}
  const talHtml=()=>{const P=nu.p;return`<table class="klipt" id="klipt" data-med="${P.med}"><tr><th></th><th>Uden</th><th>${P.V?'Med':'Rang '+RANK}</th></tr>${P.L.map(([n,a,b,e])=>`<tr><td>${n}</td><td>${talT(a)}${e&&' '+e}</td><td>${talT(b)}${e&&' '+e}</td></tr>`).join('')}<tr><td>${P.m}</td><td data-k="0">…</td><td data-k="1">…</td></tr></table>`};
  /* ét billede. Giver true, når klippet har tegnet, så verden bag menuen kan springes over */
  function tik(dt,dry){if(!nu)return false;const e=plads();if(!e||G.mode==='title'){luk();return false}
    const w=e.clientWidth,h=e.clientHeight,d=Math.min(2,devicePixelRatio||1),I=GFX.inner;
    if(!cv){cv=document.createElement('canvas');cx=cv.getContext('2d')}if(cv.parentNode!==e){e.prepend(cv);frem(e)}e.classList.toggle('staar',!!nu.stil);
    if(I.W!==w||I.H!==h||I.dpr!==d){GFX.size(w,h,d);if(nu.stil>1)nu.stil=2}
    const fig=filer(),nye=nu.fig!=null&&nu.fig!==fig;nu.fig=fig;if(nu.stil===3&&!nye)return true;if(nu.stil&&nye)nu.stil=1;   // det stille billede står der allerede. Kommer der en ny figur, laves det igen, så skyggen fra ventetiden er væk
    const bw=Math.round(w*d),bh=Math.round(h*d);if(cv.width!==bw||cv.height!==bh){cv.width=bw;cv.height=bh}
    try{let lys=1;ind();try{GFX.klip.ind(G,THEMES.camp);try{if(nye)for(const e of[...G.foes,...G.allies,...G.corpses,...G.p.form?[G.p.form.e]:[]])GFX.drop(e);
        if(!nu.stil&&dt>0){skridt(dt);if(nu.gang>=(nu.p?2:1)){nu.stil=1;nu.efter=1}}if(nu.stil===1)stilBillede();const st=nu.stil;lys=st?nu.efter&&!stille()?Math.min(1,(nu.ind+=dt)/KLIPT.ud):1:Math.min(1,nu.t/KLIPT.ud,(nu.l-nu.t)/KLIPT.ud);
        GFX.frame(G,st?0:dt,{dry,zoom:taet()*(st?1:slagZoom(dt)),shake:st||roligt()||!DB.opt.shake?0:shake*.5,...kam()})}finally{GFX.klip.ud()}}finally{ud()}
      if(!dry){cx.globalAlpha=1;cx.fillStyle='#0b0908';cx.fillRect(0,0,bw,bh);cx.globalAlpha=Math.max(0,lys);cx.drawImage(I.R.domElement,0,0,bw,bh);cx.globalAlpha=1;if(nu.p){ind();try{skilt(w,h,d)}finally{ud()}visTal()}
        // figurerne bygges over nogle billeder, og filerne kan være på vej, så billedet tegnes, til alt er med
        if(nu.stil&&++nu.bil>=KLIPT.byg&&lys>=1&&!M3.venter)nu.stil=3}}
    catch(f){console.error(f);gik=1;luk();tegnRul();return false}   // går klippet i stykker, lukker det, og siden er som før
    return true}
  /* det, evnesiden viser under beskrivelsen: en knap eller klippet selv, med de to valg, også før man har nået rangen */
  /* top=[navn, linje]: klippet ligger øverst på evnens side med navnet på og går i gang af sig selv. De to valg står i kortene på siden og ikke her.
     På vejens side ligger klippet inde i en knap, og så har det ikke sin egen (top[2]). Gik klippet i stykker, er der en knap i stedet */
  function html(id,top){const over=top?`<h3>${top[0]}</h3>${top[1]?`<p class="sub">${top[1]}</p>`:''}`:'';
    if(!nu&&(!top||gik))return over+`<button class="klipk" data-klip="ind"><i></i>Se den i brug</button>`;
    // et nyt valg vises. En ny rang ser ens ud, så den vækker ikke et stille billede
    if(!nu||nu.id!==id||nu.valg!==valgNr(id))vis(id);else if(nu.her!==tegn(id)){if(nu.stil)nu.her=tegn(id);else aabn(id,valgNr(id)>=0?undefined:nu.v)}
    if(top)return`<div class="klip top${nu.stil?' staar':''}" id="klip">${over}${top[2]?'':'<button class="klips" data-klip="spil" aria-label="Afspil klippet"><i></i></button>'}</div>${nu.p?talHtml():''}`;
    const k=evneK(id);return`<div class="klip" id="klip"><button data-klip="ud" aria-label="Luk klippet">✕</button></div>${nu.p?talHtml():''}${k&&k.valg?`<div class="klipv" role="group">${['Uden valg',...k.valg.map(v=>v.n),...(H.lvl>=VEJT.begge[0]?['Begge']:[])].map((n,i)=>`<button data-klip="${i}" class="${nu.v===i-1?'on':''}">${n}</button>`).join('')}</div>`:''}`}
  function tryk(q){SFX.ui();if(q==='ind')aabn(selSk);else if(q.startsWith('se:'))aabn(q.slice(3));else if(q==='ud')luk();else if(q==='spil')aabn(nu.id,nu.v);else aabn(nu.id,+q-1);tegnRul()}
  const uiK=window.uiHook;window.uiHook=(b,d)=>{if(d.klip){tryk(d.klip);return true}return uiK?uiK(b,d):false};
  return{html,tik,luk,aabn,vis,get aaben(){return!!nu},get nu(){return nu},get gik(){return!!gik},set ro(v){roNu=v},   // ro: til prøverne, som om telefonen er bedt om ro (null: spørg telefonen)
    
    /* til prøverne: kører scenen i s sekunder uden billede og fortæller, hvad der skete */
    proev(id,v,s=7,dt=1/60){aabn(id,v);const o={skade:0,faldne:0,venner:0,skud:0,felter:0,fx:0,ture:0};let t=0;const hf=hitFoe;ind();try{hitFoe=(...a)=>{const d=hf(...a);o.skade+=d||0;return d};for(let i=0;i<s/dt;i++){skridt(dt*(dt>1/60?.6+i%3*.4:1));if(nu.t<t)o.ture++;t=nu.t;o.faldne=Math.max(o.faldne,G.corpses.length-(nu.o.lig||0));o.venner=Math.max(o.venner,G.allies.length);o.skud=Math.max(o.skud,G.shots.length);o.felter=Math.max(o.felter,G.zones.length);o.fx=Math.max(o.fx,G.fx.length);o.liv=G.p.hp/S.hp;o.buffs=Math.max(o.buffs||0,(G.buffs||[]).length);o.doed=o.doed||!!G.p.dead}if(nu.p){o.res=nu.p.res;o.L=nu.p.L;o.m=nu.p.m}}finally{hitFoe=hf;ud();nu=rum=null}return o}}})();
window.KLIP=KLIP;
