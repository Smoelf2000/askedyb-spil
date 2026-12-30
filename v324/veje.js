/* DREADKNELL: det, der sker fra niveau 30 til 40.
   30 vælg en vej  32 vejens egen evne  34 og 38 en evne får begge sine former på én gang  36 vejens egen ultimative evne  40 mesterpoint
   VEJE er vejene for hver klasse. Heksens står færdig her, og de fire andre heltes gør i veje2.js. En ny vej får sit id som navn på evnen, den ultimative evne og ikonerne (ev_, ult_ og vej_), sin evne i NYE, sin ultimative i ULTF, en linje i ARTER og ULTFOEL og sin faste kraft i lytterne. pas.klip er, hvordan kraften vises i klippet (klip.js).
   BEGGE er, hvad en evne kan, når den har begge former: teksten, og de tal, der skal være anderledes, end når man bare lægger de to oven i hinanden. De fleste par passer sammen af sig selv. Resten hjælpes i BEGGEF.
   H.vej er vejen, H.vejU er 0, når man hellere vil beholde sin gamle ultimative evne, og H.beg er de evner, der har begge former. Prøves af tools/t-veje.js og måles af tools/veje.js */
const VEJT={vej:30,evne:32,begge:[34,38],ult:36,vis:27,pris:100};            // niveauerne, hvornår man kan se det komme, og guld pr. niveau for at skifte vej
const VEJE={witch:[
  {id:'ildmoder',n:'Ildmoder',col:'#ff8a3a',ord:'Ild, tæt på',d:'Gå helt ind i flokken, og lad ilden springe fra fjende til fjende.',
    pas:{n:'Løbeild',ic:'fire',d:'Dine slag brænder mere, og du gør 10 % mere skade mod det, der brænder. Dør en brændende fjende, springer ilden videre til tre andre.',s:{burn:12},mod:.1,spring:3,r:3.4,mul:.5,klip:{liv:.9,n:7,fyld:1,ekstra:[['Skade mod det, der brænder',100,110,'%']]}},
    ev:{ic:'fire',cost:30,cd:8,use:'fugl',sigt:1,range:8,r:1.5,mul:3.4,burn:.5,spor:.12,c:[1,.42,.1],n:'Ildfugl',d:'En fugl af ild flyver gennem fjenderne og hjem til dig igen. Den rammer på begge ture og sætter ild til jorden.'},
    ult:{n:'Bålet går',ic:'meteor',lv:3,use:'ildmoder',dur:8,every:.4,r:3.3,mul:1.25,burn:.4,slut:5,slutR:4.6,vaern:.45,fart:25,d:'Du bliver selv til ild i otte sekunder. Alt i nærheden brænder, du løber hurtigere og tager halvt så meget skade. Til sidst springer bålet.'}},
  {id:'stormvinter',n:'Stormvinter',col:'#7ad0ff',ord:'Is og lyn, på afstand',d:'Bliv på afstand. Frys dem først, og lad så lynet knuse dem.',
    pas:{n:'Statisk kulde',ic:'ice',d:'Dine almindelige skud køler, og du gør 10 % mere skade mod kolde fjender. Rammer et lyn en kold fjende, springer isen og river alle omkring den.',mod:.1,kulde:1,r:2,mul:.8,ro:1,max:3,klip:{slags:'evne',brug:'chain',liv:20,n:6,d:3.2,m:'Skade i klippet',ekstra:[['Skade mod kolde fjender',100,110,'%']]}},
    ev:{ic:'ice',cost:30,cd:8,use:'krystal',sigt:1,range:7,r:2.5,mul:5.6,slow:3,stun:1.3,gren:6,c:[.3,.7,1],n:'Lynkrystal',d:'En krystal af is vokser op og fryser alle omkring den. Så slår lynet ned i den, og den springer.'},
    ult:{n:'Den hvide storm',ic:'storm',lv:3,use:'stormvinter',dur:8,every:.24,r:5.5,mul:2.1,kold:.22,slut:4,d:'En snestorm følger dig i otte sekunder. Den gør alle langsomme, og lynene slår ned i dem. Til sidst fryser alt til.'}}],
knight:[
  {id:'solridder',n:'Solridder',col:'#ffc24a',ord:'Hellig ild, der heler',d:'Kald solen ned over fjenderne. Lyset brænder dem og heler dig.',
    pas:{n:'Daggry',ic:'sun',d:'Hvert tredje slag sender en stråle af lys gennem fjenderne foran dig. Rammer den, heler den dig lidt.',l:5.5,b:.75,mul:1,heler:.015,klip:{liv:9,n:6,d:1.9}},
    ev:{ic:'sun',cost:30,cd:8,use:'solfald',sigt:1,at:1,range:6,naar:7.5,r:2.4,dur:1.9,puls:.22,mul:4,heler:.02,burn:.3,c:[1,.72,.28],n:'Solfald',d:'En sol tænder sig over fjenderne og brænder dem. Så falder den, og du heles for hver, den rammer.'},
    ult:{n:'Lysets vinger',ic:'sun',lv:3,use:'solridder',dur:8,every:.5,num:3,r:5.5,slagR:1.4,mul:2.6,heler:.02,slut:6,slutR:4.8,vaern:.25,fart:15,d:'Du får vinger af lys i otte sekunder. De heler dig hele tiden, og lyset slår ned i fjenderne omkring dig.'}},
  {id:'jernfaestning',n:'Jernfæstning',col:'#9fb4c8',ord:'Skjold og pigge, stå fast',d:'Stil dig midt i flokken. Den, der slår på dig, får slaget igen.',
    pas:{n:'Stålhud',ic:'cross',d:'Du tager 12 % mindre skade. Når du bliver ramt, springer der splinter af jern ud i alle omkring dig.',vaern:.12,r:2.4,mul:1.2,ro:.5,klip:{slags:'torn',ekstra:[['Skade, du tager',100,88,'%']]}},
    ev:{ic:'cross',cost:28,cd:9,use:'mur',r:2.4,dur:4,every:.5,mul:2,slut:1.9,vaern:.5,c:[1,.36,.2],n:'Piggeskjold',d:'I fire sekunder tager du halvt så meget skade, og piggene slår ud i alle omkring dig. Til sidst springer de af.'},
    ult:{n:'Den levende borg',ic:'cross',lv:3,use:'jernfaestning',dur:8,every:1,r:4.2,mul:3.5,slut:7,slutR:5.2,vaern:.75,d:'Du bliver til en borg af stål i otte sekunder. Næsten intet gør skade på dig, og jorden ryster for hvert skridt.'}}],
weaver:[
  {id:'bladdanser',n:'Bladdanser',col:'#c06bff',ord:'Klinger, helt tæt på',d:'Bliv i bevægelse midt i flokken. Jo længere du danser, jo hurtigere slår du.',
    pas:{n:'Dansetrin',ic:'knives',d:'Hvert tungt slag og hvert drab er et trin. Et trin giver 5 % hurtigere slag og 2 % mere fart, op til seks trin.',as:5,ms:2,max:6,tid:4,klip:{liv:26,l:9,n:6,ekstra:[['Angrebsfart, seks trin',100,130,'%']]}},
    ev:{ic:'knives',cost:30,cd:9,use:'klinger',r:2.3,dur:5,every:.34,mul:.55,ud:6,c:[.62,.25,1],n:'Klingekrans',d:'Seks krumme klinger kredser om dig i fem sekunder. Så flyver de ud til alle sider.'},
    ult:{n:'Den røde dans',ic:'storm',lv:3,use:'bladdanser',dur:8,every:.24,r:3,mul:.85,slut:1.6,ud:14,vaern:.5,fart:30,d:'Du snurrer med klingerne ude i otte sekunder. Du løber hurtigere og tager halvt så meget skade.'}},
  {id:'genganger',n:'Genganger',col:'#3fd8c8',ord:'Skygger, der kæmper for dig',d:'Kald skyggerne op af jorden, og lad dem slå, mens du holder dig væk.',
    pas:{n:'Skyggefølge',ic:'twin',d:'Fælder du en fjende, rejser der sig en skygge, som kæmper for dig i syv sekunder. Du kan have tre. Alle, der hjælper dig, slår 20 % hårdere.',s:{fg:20},max:3,tid:7,mul:.42,klip:{liv:3,l:9,n:9,d:2.4,fyld:1}},
    ev:{ic:'twin',cost:30,cd:9,use:'skyggehaand',sigt:1,at:1,range:6,naar:7.5,r:2.1,mul:4.6,stun:1.2,dur:8,slaar:.9,max:2,c:[.2,.9,.8],n:'Skyggehånd',d:'En hånd griber op af jorden og holder fjenderne fast. Den trækker en mørk tvilling med op, som bliver og kæmper.'},
    ult:{n:'Skyggehæren',ic:'twin',lv:3,use:'genganger',dur:8,num:7,mul:1,brag:4.5,vaern:.35,d:'Syv skygger rejser sig og kæmper for dig i otte sekunder, mens du selv tager mindre skade. Til sidst springer de.'}}],
binder:[
  {id:'knoglekonge',n:'Knoglekonge',col:'#e6dfc4',ord:'En hær af døde',d:'Lad de døde kæmpe for dig. Jo flere fjender der falder, jo flere bliver I.',
    pas:{n:'Kongens bud',ic:'skull',d:'Hver tredje fjende, der falder, rejser sig igen og kæmper for dig. Du kan have tre af dem. Alle dine døde slår 25 % hårdere.',s:{fg:25},hver:3,max:3,tid:14,mul:.65,klip:{liv:2.5,l:9,n:9,d:2.4,fyld:1}},
    ev:{ic:'skull',cost:30,cd:8,use:'naeve',sigt:1,at:1,range:6.5,naar:8,r:2.5,mul:6.4,stun:1.4,rejs:2,dur:9,slaar:.6,max:4,c:[.85,1,.88],n:'Knoglenæve',d:'En kæmpe næve af knogler bryder op af jorden og slår alle omkuld. To skeletter kravler op af hullet efter den.'},
    ult:{n:'Den døde konge',ic:'skull',lv:3,use:'knoglekonge',dur:9,every:1,r:3.3,mul:3.3,slaar:1.2,brag:6,vaern:.35,sc:2.3,d:'Kongen rejser sig og kæmper for dig i ni sekunder. Han tager en del af slagene for dig, og jorden ryster, når han slår.'}},
  {id:'blodfyrste',n:'Blodfyrste',col:'#e0304a',ord:'Blod for liv, tæt på',d:'Brug dit eget blod som våben, og drik det igen fra fjenderne.',
    pas:{n:'Blodtrang',ic:'drop',d:'Jo mindre liv du har, jo hårdere slår du, fra 6 til 30 %. Hvert drab giver dig 3 % af dit liv.',mod:.06,top:.3,drab:.03,klip:{liv:9,n:6,fra:.4,ekstra:[['Skade med lidt liv',100,130,'%']]}},
    ev:{ic:'drop',cost:18,liv:.06,cd:7,use:'blodpigge',sigt:1,range:6,naar:6,r:1.55,num:3,led:1.8,mul:7.5,heler:.03,stun:.6,c:[1,.12,.2],n:'Blodpigge',d:'Tre pigge af dit eget blod skyder op af jorden foran dig. Det koster lidt liv, men du heles for hver, de rammer.'},
    ult:{n:'Blodbølgen',ic:'drop',lv:3,use:'blodfyrste',dur:8,every:.9,r:5.4,mul:3.2,heler:.012,slut:7,slutR:5.6,vaern:.4,d:'Bølger af blod ruller ud fra dig i otte sekunder. Du drikker af alle, de rammer.'}}],
falk:[
  {id:'skarpskytte',n:'Skarpskytte',col:'#ff5a4a',ord:'Ét hårdt skud, langt fra',d:'Hold afstand. Stil fjenderne på række, og skyd gennem dem alle.',
    pas:{n:'Langt sigte',ic:'eye',d:'Jo længere væk fjenden er, jo hårdere rammer du. Helt op til 25 % mere skade.',fra:3.5,til:7,min:.1,top:.25,klip:{liv:9,n:5,d:5.4,gaa:.08,ekstra:[['Skade på lang afstand',100,125,'%']]}},
    ev:{ic:'eye',cost:26,cd:7,use:'mesterskud',sigt:1,range:11,naar:10,r:1.15,mul:12,vent:.3,c:[1,.25,.18],n:'Mesterskud',d:'Du trækker vejret og skyder én pil, der går gennem alt på sin vej. Fælder den nogen, er den klar igen på den halve tid.'},
    ult:{n:'Himmelpilen',ic:'eye',lv:3,use:'skarpskytte',dur:5,ture:7,fart:19,laengde:12,r:1.7,mul:5.6,d:'En kæmpe pil af lys flyver gennem alle fjender. Den vender selv om og kommer igen seks gange.'}},
  {id:'flokfoerer',n:'Flokfører',col:'#4fd08a',ord:'Flere falke, der jager for dig',d:'Peg fjenderne ud, og bliv i bevægelse, mens falkene slår ned.',
    pas:{n:'Flokken',ic:'falk',d:'En åndefalk følger dig altid og jager selv. Alle dine falke slår 15 % hårdere.',s:{fg:15},klip:{slags:'ven',brug:'',m:'Skade i klippet'}},
    ev:{ic:'falk',cost:26,cd:7,use:'tredyk',sigt:1,at:1,range:7,naar:8.5,r:2.1,num:3,mul:3.4,maerk:4,c:[1,.66,.2],n:'Tre dyk',d:'Tre falke dykker ned på det samme sted, den ene efter den anden. De, der bliver ramt, tager mere skade bagefter.'},
    ult:{n:'Den store falk',ic:'falk',lv:3,use:'flokfoerer',dur:8,every:.85,r:2.8,mul:3.8,slut:6.5,sc:3.4,d:'En kæmpe falk af ånd flyver over dig i otte sekunder. Den slår ned dér, hvor der er flest fjender.'}}]};
for(const c in VEJE)for(const v of VEJE[c]){Object.assign(v.ev,{id:v.id,b:-1,t:4,vej:v.id});Object.assign(v.ult,{ikon:'ult_'+v.id,foel:v.id});CLS[c].sk.push(v.ev)}
TIER[4]=VEJT.evne;

const vejeFor=(h=H)=>h&&VEJE[h.cls]||[],vejAf=()=>vejeFor().find(v=>v.id===H.vej)||null;
/* den valgte vejs faste kraft, eller null */
const vejPas=id=>H&&H.vej===id&&H.lvl>=VEJT.vej?VEJE[H.cls].find(v=>v.id===id).pas:null;
/* kun den valgte vejs evne hører til helten. Resten af spillet læser C.sk og ser aldrig den anden */
const klasseV=window.klasse,klasserV=new Map();window.klasse=c=>{const k=klasseV(c);if(!VEJE[c])return k;const v=H&&H.cls===c&&H.vej||'',n=k.fxc.join()+c+v;let q=klasserV.get(n);if(!q||q.fra!==k){q={fra:k,k:Object.create(k,{sk:{value:k.sk.filter(s=>!s.vej||s.vej===v)}})};klasserV.set(n,q)}return q.k};
/* den ultimative evne: vejens egen fra niveau 36, medmindre man har valgt den gamle */
const vejUlt=()=>{const v=H&&H.lvl>=VEJT.ult&&vejAf();return v&&H.vejU!==0?v.ult:null},ULTGL={};
for(const c in VEJE){ULTGL[c]=ULT[c];Object.defineProperty(ULT,c,{enumerable:true,get:()=>H&&H.cls===c&&vejUlt()||ULTGL[c]})}

/* ---------- Begge former på én gang ---------- */
const begMax=(h=H)=>VEJT.begge.filter(l=>h.lvl>=l).length;
const begge=k=>!!(k&&k.valg&&H.beg&&(H.sk[k.id]||0)>=VALGRANG&&H.beg.indexOf(k.id)>=0&&H.beg.indexOf(k.id)<begMax());
const BEGGE={
  spin:{d:'Hvirvlen flyver frem, bliver stående og trækker fjenderne ind. Du heles, når den rammer.',m:{dur:2.4,mul:.72}},
  knives:{d:'Dolkene flyver ud til alle sider og kommer hjem igen. Hver dolk, du griber, giver mana.',m:{mul:.58,grib:1.2}},
  storm:{d:'Stormen jager selv, trækker fjenderne ind og varer længere for hvert drab.',m:{mul:1.1}},
  leap:{d:'En skygge bliver stående og eksploderer, og dræber du en fjende, kan du springe igen.',m:{mul:1.9}},
  nova:{d:'Tre bølger efter hinanden, og hver af dem fryser fjenderne fast.',m:{stun:1.1,mul:1}},
  twin:{d:'To tvillinger, som begge gør dine andre evner efter.',m:{mul:.85,spejl:.45}},
  bash:{d:'Stødet løber som en bølge gennem jorden, og skjoldet flyver ud og springer mellem fjenderne.'},
  charge:{d:'Tre stormløb lige efter hinanden, og hvert af dem efterlader et spor af ild.'},
  quake:{d:'En lang, brændende revne åbner sig, og jorden ryster tre gange mere, hvor du slog.',m:{mul:3.5}},
  holy:{d:'Viet jord brænder og heler dig, mens tre sole kredser om dig.',m:{mul:.65}},
  cry:{d:'To riddere af lys rejser sig, og fjenderne stivner, mens du heles for hver af dem.'},
  pillar:{d:'Søjlerne marcherer ud i et kors, og jorden bliver ved med at brænde bag dem.',m:{num:6,area:3,r:1.35,mul:1.9,delay:.3,straale:2.6}},
  ball:{d:'En stor, langsom sol ruller fremad, kaster ildkugler efter fjenderne og springer til sidst i otte mere.',m:{klynge:8,mul:.52,cd:1.5}},
  meteor:{d:'Tre meteorer falder, og hver af dem efterlader et krater af lava.',m:{straale:4,mul:1.5}},
  ashes:{d:'Ilden følger med dig, og fjenderne bliver trukket sammen, hvor den falder.',m:{area:4,num:14,every:.2,oeje:5,mul:1.65}},
  ice:{d:'Fjenderne fryser helt fast, og tolv istapper skyder ud fra dig.'},
  chain:{d:'En kugle af lyn driver fremad, og hvert lyn fra den springer to gange videre.',m:{mul:.56,spring:2}},
  prison:{d:'Kulden følger dig, fryser dem fast, der er tæt på, og sprænges til sidst.',m:{mul:.5}},
  raise:{d:'Et kæmpe skelet slår i jorden, og to skeletskytter skyder bag det.',m:{look:'skel',skyd:0,max:0,mul:1.65,skytter:2}},
  spyd:{d:'Tre spyd på én gang, og hver fjende, de rammer, sender splinter videre.',m:{mul:1.12}},
  ribben:{d:'Knogler kredser om dig, og et fængsel holder fjenderne og falder sammen om dem.',m:{at:1,dur:3,krans:7,mul:.45}},
  draen:{d:'Leen svinger hele vejen rundt og flyver så ud og hjem igen.',m:{mul:1.4,cost:12}},
  forband:{d:'Du heles af de forbandede, og dør en af dem, springer forbandelsen videre.'},
  haand:{d:'En stor grav følger dig og trækker alle ind i sig.',m:{r:3.5,mul:.62}},
  haer:{d:'En golem og to faldne rejser sig. Golemen eksploderer, når den falder.',m:{mul:1.8,dur:20,brag:4}},
  lig:{d:'Dør nogen af braget, eksploderer de også, og hvert brag efterlader en grøn sky.',m:{mul:2.4}},
  multi:{d:'Pilene drejer selv efter fjenderne og springer i stumper, når de rammer.',m:{cnt:5,mul:.6}},
  gennem:{d:'Pilen eksploderer i den første, den rammer, og sender lyn videre fra alle i braget.',m:{mul:2.75}},
  regn:{d:'Brændende pile falder omkring dig, hvor du end går.',m:{mul:.75}},
  faelde:{d:'Tre små miner, der fryser alle omkring dem, når de springer.',m:{frost:1.4,r:1.9,mul:1.25,stun:0}},
  spring:{d:'Du kan springe to gange i træk, og der ligger en fælde begge steder.'},
  falk:{d:'Falken flyver rundt om dig, mens en falk mere jager.',m:{mul:.7,cost:16,cd:8}},
  jagt:{d:'Røg skjuler dig, og tre åndefalke jager med.'}};
/* begge former lægges oven i hinanden, og så rettes de få tal, der ellers ville slås */
const SKv=SK;SK=id=>{const k=C.sk.find(s=>s.id===id);if(!begge(k))return SKv(id);const B=BEGGE[id]||{};return{...k,...k.valg[0].m,...k.valg[1].m,...B.m,d:B.d||k.d,beg:1}};
/* de par, der ellers ville gå i vejen for hinanden. f er den almindelige vej gennem saer(), så hver form bruges for sig. Giver det samme som saer: 1, når evnen er klaret */
const BEGGEF={
  bash(k,f){f({...k,bane:0},.7);return f({...k,skjold:0})},
  holy(k,f){f({...k,sole:0});return f(k)},
  pillar(k,f){const n=G.rain.length,u=f(k);for(const r of G.rain.slice(n))r.straale=k.straale;return u},
  knives(k,f,p,m,st,c,lc){aim(target(9));fan(p,p.a,3,{...k,alle:0},m*1.2,{cc:c,lc,st,vend:k.vend,grib:k.grib});return f(k)},
  ball(k,f){const n=G.zones.length,u=f(k);for(const z of G.zones.slice(n))if(z.rul)z.klynge=k.klynge;return u},
  ashes(k,f){const u=f(k);for(let i=0;i<14;i++)om(.2+i*.3,()=>{const e=target(8);if(e)suck({x:e.x,y:e.y},k.oeje,5)});return u},
  chain(k,f){const n=G.zones.length,u=f(k);for(const z of G.zones.slice(n))if(z.lyn)z.spring=k.spring;return u},
  raise(k,f,p,m){for(const a of G.allies)if(a.id==='rskyt')a.l=0;const u=f(k);for(let i=0;i<k.skytter;i++)G.allies.push({...faelle(p,'rskyt','archer',k.tint),a:p.a+i*2,l:k.dur*1.4,mul:m*.36,skyd:1});return u},
  ribben(k,f){f({...k,krans:0});return f({...k,at:0,dur:k.krans})},
  draen(k,f){f({...k,kast:0});return f(k)},
  haer(k,f,p,m){const u=f(k),g=G.allies.findLast(a=>a.id==='haer'&&a.stort);if(g){g.brag=m*k.brag;for(const q of ligVed(p,9,2).concat([null,null]).slice(0,2))rejsLig(q,'haer',k.dur,m*.33)}return u},
  gennem(k,f){const n=G.shots.length,u=f(k);for(const s of G.shots.slice(n))s.lynb=k.lynpil;return u},
  falk(k,f){f({...k,runde:0},2.2);return f(k)}};
const saerVej=saer;saer=(p,k,m,e,st,c,lc,man,r)=>{const F=k.beg&&BEGGEF[k.id];return F?F(k,(q,x=1)=>saerVej(p,q,m*x,e,st,c,lc,man,r),p,m,st,c,lc):saerVej(p,k,m,e,st,c,lc,man,r)};
const blastVej=blast;blast=s=>{blastVej(s);if(s.lynb){const L=omkring(s,s.aoe+1).slice(0,4);for(const e of L)chain(e,s.lynb,s.mul*.3,LYNC,{w:.5});if(L.length)SFX.zap()}};
/* tager en evne med eller lader den gå. Er pladserne brugt, går den ældste ud */
function begVaelg(id){const L=(H.beg=(H.beg||[]).filter(q=>C.sk.some(s=>s.id===q)).slice(0,begMax())),i=L.indexOf(id);if(i>=0){L.splice(i,1);return 0}if(!begMax())return 0;while(L.length>=begMax())L.shift();L.push(id);if(H.mod[id]===undefined)H.mod[id]=0;return 1}

/* ---------- Udgaven skiftes i lejren ---------- */
/* det første valg kan tages hvor som helst. Derefter skiftes udgaven, og pladsen til begge former flyttes, kun i lejren, og det er gratis. På prøvebanen og med testhelten er det frit.
   valgNy er det, der er valgt, siden menuen blev åbnet: et fejltryk kan rettes, til menuen lukkes. Skikkelser og valget mellem den gamle og den nye ultimative er frie, for de ligger på en knap ligesom en evne.
   En nulstilling af evnerne rører ikke valget. Reglen for gemte builds er udgBuild i builds.js */
const valgNy=new Set(),udgSkift=()=>!!(G.safe||G.area==='camp'||G.area==='bane'||H.hopLv);
const valgFri=k=>udgSkift()||!valgt(k)&&!begge(k)||valgNy.has(k.id);
const begFri=k=>{if(udgSkift())return true;const L=(H.beg||[]).slice(0,begMax());return begge(k)?valgNy.has('b:'+k.id):L.length<begMax()||valgNy.has('b:'+L[0])};
/* de to måder at vælge på fra siden. Svaret er false, når valget er låst */
function udgVaelg(id,i){const k=C.sk.find(s=>s.id===id);if(!k||!valgFri(k)||begge(k)&&!begFri(k))return false;if((H.mod||{})[id]===i&&!begge(k))return true;if(!udgSkift())valgNy.add(id);H.mod[id]=i;H.beg=(H.beg||[]).filter(q=>q!==id);return true}
function begTryk(id){const k=C.sk.find(s=>s.id===id);if(!k||!begFri(k))return false;if(!udgSkift()){valgNy.add('b:'+id);if(!valgt(k))valgNy.add(id)}begVaelg(id);return true}

/* ---------- Vejen ---------- */
/* evnen kommer af sig selv på niveau 32 og koster intet point. Den lægger sig på en tom knap, og er der ingen, tager den den sidste, så man altid kan se og prøve det nye.
   Det sker kun første gang (H.vejLagt), så den, der tager den af igen, får lov til det. H.vejFor er evnen, der måtte vige. Den ultimative på 36 tager også selv sin knap første gang (H.vejUlt).
   H.vejNy er det nye, der ikke er brugt endnu. Knappen lyser, til man har prøvet den */
function vejGiv(){const v=vejAf();if(!v||H.lvl<VEJT.evne)return false;const ny=!H.sk[v.id];if(ny)H.sk[v.id]=1;const N=H.vejNy=H.vejNy||[];
  if(!H.vejLagt){H.vejLagt=1;H.vejFor=null;if(!H.slots.includes(v.id)){let i=H.slots.indexOf(null);if(i<0){i=2;H.vejFor=H.slots[2]}H.slots[i]=v.id;N.push('ev');vejMeld('ev')}}
  if(H.lvl>=VEJT.ult&&!H.vejUlt){H.vejUlt=1;H.vejU=1;H.form=null;H.ult=100;N.push('ult');vejMeld('ult')}
  return ny}
/* knap nummer i (0-2) eller 'ult' har noget nyt, der ikke er brugt endnu */
const vejNyt=i=>!!(H&&H.vej&&H.vejNy&&(i==='ult'?H.vejNy.includes('ult')&&H.vejU!==0&&!H.form:H.slots[i]===H.vej&&H.vejNy.includes('ev')));
/* testhelten fra niveauknappen (hop.js) skifter frit, hvor den står */
const vejPris=()=>H.vej&&!H.hopLv?H.lvl*VEJT.pris:0,vejSkift=()=>!!(G.safe||H.hopLv);
/* vælger eller skifter vej. Points i den gamle vejs evne følger med over i den nye, og den nye lægger sig på den samme knap */
function vejVaelg(id){if(H.lvl<VEJT.vej||id===H.vej||!vejeFor().some(v=>v.id===id))return false;const g=H.vej,pris=vejPris();if(g&&(!vejSkift()||H.gold<pris))return false;H.gold-=pris;H.vej=id;
  if(g&&H.sk[g]){H.sk[id]=H.sk[g];delete H.sk[g];H.slots=H.slots.map(s=>s===g?id:s)}calc();vejGiv();calc();if(g)vejIgenNy();ev('vej',id);return true}
/* det, vejen har givet, er nyt igen: knapperne lyser, og kortene kommer. Bruges, når man skifter vej, og når testhelten hopper */
function vejIgenNy(L=['ult','ev']){const v=vejAf(),N=H.vejNy||[];L=L.filter(k=>k==='ult'?H.lvl>=VEJT.ult:H.lvl>=VEJT.evne&&v&&H.slots.includes(v.id));H.vejNy=[...new Set([...N,...L])];if(L.includes('ult')){H.vejU=1;H.form=null;H.ult=100}L.forEach(vejMeld)}
/* efter en nulstilling af evnerne er vejens evne der stadig, og den tæller ikke med i de point, man får igen */
const vejIgen=()=>{if(vejGiv())H.sp--};
/* der er noget at vælge: en vej, eller en plads til begge former */
const vejMgl=()=>!!(H&&H.lvl>=VEJT.vej&&vejeFor().length&&!H.vej),begMgl=()=>!!(H&&(H.beg||[]).length<begMax()&&C.sk.some(k=>k.valg&&(H.sk[k.id]||0)>=VALGRANG&&!begge(k))),vejTodo=()=>vejMgl()||begMgl();
/* det næste, der venter: [niveau, navn]. Bruges af linjen med det næste mål */
const vejKommer=lv=>lv===VEJT.vej&&vejeFor().length?'Vælg din vej':lv===VEJT.evne&&H.vej?'Vejens evne':VEJT.begge.includes(lv)?'Begge former':lv===VEJT.ult&&H.vej?'Vejens ultimative evne':lv===MEST.top?'Mesterpoint':'';
/* et niveau, der åbner noget, viser det som et kort øverst på skærmen: billedet, navnet og hvad man gør. Det er det samme kort som gaverne (gaveVis i laer_ui.js), så intet standser, og der er intet vindue.
   vejKort giver kortet: 'ev' og 'ult' er det nye fra vejen og kommer fra vejGiv, 'niv' er resten. Kortene venter i vejKoe, til fjenderne er væk, dog højst VEJKO.laengst sekunder */
const VEJKO={laengst:9,foer:1.2};
let vejKoe=[],vejKoT=0;
function vejKort(k){const l=H.lvl,v=vejAf();
  if(k==='ult')return v&&{foer:'ult_'+H.cls,bil:'ult_'+v.id,top:`Niveau ${VEJT.ult}: ny ultimativ evne`,n:v.ult.n,d:'Den er ladet op. Tryk på knappen, der lyser',c:v.col};
  if(k==='ev'){const f=v&&H.vejFor&&C.sk.find(s=>s.id===H.vejFor);return v&&{bil:'ev_'+v.id,top:`Niveau ${VEJT.evne}: ny evne`,n:v.ev.n,d:!H.slots.includes(v.id)?'Læg den på en knap under Evner':f?'Tryk på knappen, der lyser. Før lå '+f.n+' der':'Tryk på knappen, der lyser',c:v.col}}
  if(l===VEJT.vej&&vejeFor().length&&!v)return{bil:'vej_'+vejeFor()[0].id,bil2:'vej_'+vejeFor()[1].id,top:'Niveau '+l,n:'Vælg din vej',d:'Tryk på dit billede, og se de to veje',at:'port'};
  if(VEJT.begge.includes(l))return{bil:'begge',top:'Niveau '+l,n:l===VEJT.begge[0]?'Begge former på én gang':'Begge former til en evne mere',d:'Tryk på dit billede, og vælg evnen',at:'port'};
  if(l===MEST.top)return{bil:'top40',top:'Niveau '+l,n:'Du er nået til toppen',d:'Fra nu af giver erfaring mesterpoint'};return null}
const vejMeld=k=>{if(!vejKoe.includes(k)){vejKoe.push(k);vejKoT=0}};
HOOK.push((t,d)=>{if(t!=='tick'||!vejKoe.length||!H||H.laan||G.mode!=='play'||!G.p||G.p.dead||(vejKoT+=d)<VEJKO.foer)return;if(window.skaermRo&&!skaermRo(true)||!udenFjender()&&vejKoT<VEJKO.laengst)return;
  const k=vejKoe.shift(),g=vejKort(k);vejKoT=0;if(!g||k!=='niv'&&!(H.vejNy||[]).includes(k))return;   // er det nye allerede brugt, er der intet at vise
  SFX.rare(3);ring(G.p.x,G.p.y,2.4,[1,.75,.3],0xffc060,1,.6);if(window.gaveVis)gaveVis(g);else toast(g.n,g.d,g.c||'#c79bff')});

/* ---------- De faste kræfter ---------- */
const gaveVej=window.giftStats;window.giftStats=()=>{const o=gaveVej(),v=H&&H.lvl>=VEJT.vej&&vejAf();if(v&&v.pas.s)o.push(v.pas.s);return o};
/* et lyn er alt, der springer eller slår ned som lyn, også fra en legendarisk kraft */
const erLyn=o=>!o.nob&&!!(o.chain||o.lyn||(o.art||artNu||{}).k==='lyn'),erKold=e=>e.slow>0||e.stun>0&&e.isT>G.t;
const hitVej=hitFoe;hitFoe=(e,mul,fx=0,fy=0,o={})=>{const I=vejPas('ildmoder'),V=!I&&vejPas('stormvinter');if(!I&&!V)return hitVej(e,mul,fx,fy,o);
  const kold=V&&erKold(e);if(I?e.burn>0:kold)mul*=1+(I||V).mod;if(o.isk)e.isT=G.t+(o.stun||0);const d=hitVej(e,mul,fx,fy,o);
  if(d&&V&&kold&&!o.ally&&!o.brud&&erLyn(o)&&!(e.brudT>G.t))isBrud(e,V);return d};
/* isen springer. Den samme fjende kan kun springe med mellemrum, og der er højst nogle få ad gangen */
function isBrud(e,V){const p=G.p;if(!(p.brudT>G.t)){p.brudT=G.t+.15;p.brudN=0}if(p.brudN>=V.max)return;p.brudN++;e.brudT=G.t+V.ro;const o={x:e.x,y:e.y};om(.05,()=>{slam(o,V.r,V.mul,{w:1.3,brud:1,slow:1,art:{k:'is'}},ISC,.7);burst(o,10,['#dff4ff','#7ad0ff'],4.5,60)})}
/* almindelige skud fra Stormvinter køler */
const shootVej=shoot;shoot=function(o,a,v,d,x={}){const V=x.basic&&o&&vejPas('stormvinter');return shootVej(o,a,v,d,V?{...x,st:{...x.st,slow:V.kulde}}:x)};
/* ilden springer fra den, der dør */
function loebeild(d,I){const L=omkring(d,I.r).filter(e=>e!==d).sort((a,b)=>(a.burn>0)-(b.burn>0)||dist(a,d)-dist(b,d)).slice(0,I.spring);for(const e of L){e.burn=3;e.burnD=Math.max(e.burnD||0,S.dmg*I.mul);e.seenT=G.t;if(every('loebeild',.03))G.fx.push({bolt:1,x:d.x,y:d.y,x2:e.x,y2:e.y,l:.2,sd:R()*9,c3:ILDC,lc:0xff6a20})}}

/* ---------- Evnerne ---------- */
NYE.ildmoder=(p,k,m,e,st,c,lc,man)=>{if(!man)aim(e);p.cast=.35;SFX.bolt();SFX.boom('ild');burst(p,14,['#ffb050','#ff5a20'],4,60);const v=k.range/.62;
  G.zones.push({x:p.x+Math.cos(p.a)*.6,y:p.y+Math.sin(p.a)*.6,r:k.r,l:2.6,m:2.6,own:1,tavs:1,d:5,a:.01,c:ILDC,fugl:1,ud:.62,vx:Math.cos(p.a)*v,vy:Math.sin(p.a)*v,va:p.a,mul:m,k,hit:new Set(),st:{burn:k.burn,w:1.5}});return 1};
NYE.stormvinter=(p,k,m,e,st,c,lc,man)=>{if(!man)aim(e);p.cast=.35;const t=e?{x:e.x,y:e.y}:{x:p.x+Math.cos(p.a)*3,y:p.y+Math.sin(p.a)*3};SFX.bolt('is');
  G.zones.push({...t,r:k.r,l:.95,m:.95,own:1,tavs:1,d:5,a:.5,c:ISC,krystal:1,va:R()*6});slam(t,k.r,m*.22,{slow:k.slow,stun:k.stun,isk:1,w:.8,art:{k:'is',id:k.id}},ISC,.6);
  om(.85,()=>{lynNed(t);burst(t,22,['#e8f8ff','#7ad0ff','#fff'],6,60);slam(t,k.r+.3,m,{lyn:1,w:3,slow:1.5},LYNC,2);let n=0;for(const f of omkring(t,5.5).sort((a,b)=>dist(b,t)-dist(a,t)).slice(0,k.gren)){G.fx.push({bolt:1,x:t.x,y:t.y,x2:f.x,y2:f.y,l:.26,sd:n++*7,c3:LYNC,lc:0x4aa8ff});hitFoe(f,m*.3,0,0,{chain:1,w:.8})}SFX.zap()});return 1};
const lynNed=o=>G.fx.push({lyn:1,x:o.x,y:o.y,l:.22,m:.22,sd:R()*9,lc:0x9ad0ff});
ULTF.ildmoder=(p,u)=>{p.ulT=.3;p.cast=.3;p.vejU=u.dur;p.baal={u,t:.2,u0:u.dur};addBuff(u.n,u.dur,{ms:u.fart},'fire');wave(p,3.4,1.6,{burn:u.burn,w:3,stun:.6})};
ULTF.stormvinter=(p,u)=>{p.ulT=.3;p.cast=.3;p.vejU=u.dur;p.snest={u,t:.3};G.zones.push({x:p.x,y:p.y,r:u.r,l:u.dur,m:u.dur,own:1,mul:u.kold,tick:.1,follow:1,snest:1,d:5,a:.4,c:ISC,st:{slow:1.2,w:.2}});wave(p,4,1.2,{slow:2.5,stun:.8,isk:1,w:2})};
/* bålet tager halvdelen af slaget */
const hurtVej=hurt;hurt=(d,...x)=>hurtVej(G.p.baal&&G.p.vejU>0?d*(1-G.p.baal.u.vaern):d,...x);
const vejArt=(k,f)=>medArt({k,u:1},f);
kampHook((t,d)=>{const p=G.p;if(!p||!H||!S)return;
  if(t==='kill'&&d){const I=vejPas('ildmoder');if(I&&d.burn>0&&!d.boss)loebeild(d,I);for(const z of G.zones)if(z.hv&&z.hv.beg&&z.hv.mere&&(z.nx||0)<4&&dist(z,d)<z.r+1.5){z.l+=z.hv.mere;z.nx=(z.nx||0)+z.hv.mere}return}
  if(t==='build'){p.baal=p.snest=null;p.vejU=0;return}
  if(t!=='tick'||G.mode!=='play')return;
  for(const z of G.zones){
    if(z.rul&&z.klynge&&z.l<=d&&!z.spr){z.spr=1;for(let i=0;i<z.klynge;i++)shoot(z,i/z.klynge*TAU+.2,8,0,{mine:1,mul:z.mul*1.5,aoe:1.15,l:.42+R()*.1,s:.8,cc:ILDC,lc:0xff6a20,st:{burn:.3,w:.7,art:artTil.ball}})}
    // solen med begge former kaster en ildkugle efter den nærmeste, mens den ruller
    if(z.rul&&z.klynge&&(z.kt=(z.kt??.15)-d)<=0){z.kt=.22;const e=omkring(z,5).sort((a,b)=>dist(a,z)-dist(b,z))[(z.kn=(z.kn||0)+1)%3]||omkring(z,5)[0];if(e)shoot(z,Math.atan2(e.y-z.y,e.x-z.x),11,0,{mine:1,mul:z.mul,aoe:1.15,l:.5,s:.75,cc:ILDC,lc:0xff6a20,st:{burn:.3,w:.7,art:artTil.ball}})}
    if(z.fugl)fuglTid(z,p,d)}
  if(p.vejU>0){p.vejU-=d;const B=p.baal,V=p.snest;if(p.dead){p.vejU=0;p.baal=p.snest=null;return}
    if(B&&(B.t-=d)<=0){B.t=B.u.every;vejArt('ild',()=>{for(const e of omkring(p,B.u.r)){const q=dist(e,p)+.1;hitFoe(e,B.u.mul,(e.x-p.x)/q*.12,(e.y-p.y)/q*.12,{burn:B.u.burn,w:.55})}});crush(p.x,p.y,B.u.r*.7);if(every('baalR',.8))ring(p.x,p.y,B.u.r,ILDC,0xff6a20,1,.45)}
    if(V&&(V.t-=d)<=0){V.t=V.u.every;const L=omkring(p,V.u.r+.5);if(L.length){const a=ri(0,L.length-1),E=L.length>2?[L[a],L[(a+1)%L.length]]:[L[a]];vejArt('lyn',()=>{for(const e of E){lynNed(e);hitFoe(e,V.u.mul,0,0,{lyn:1,w:1.2})}});if(every('snestL',.25))SFX.zap()}}
    if(p.vejU<=0){p.baal=p.snest=null;if(B)vejArt('ild',()=>{slam(p,B.u.slutR,B.u.slut,{burn:.6,w:4},ILDC,3);burst(p,30,['#ffcf70','#ff5a20','#fff'],7,60)});else if(V)vejArt('is',()=>{slam(p,V.u.r,V.u.slut,{slow:3,stun:2,isk:1,w:2.5},ISC,2.4);burst(p,30,['#e8f8ff','#7ad0ff'],7,60)})}}});
/* fuglen flyver ud, vender og kommer hjem. Hver tur rammer hver fjende én gang */
function fuglTid(z,p,d){const x0=z.x,y0=z.y;if(z.ud>0){z.ud-=d;if(!step(z,z.vx*d,z.vy*d,.1,true)&&Math.hypot(z.x-x0,z.y-y0)<.001||z.ud<=0){z.ud=0;z.hit.clear()}}
  else{const q=dist(p,z),v=17*d;if(q<v+.5){z.l=0;burst(p,8,['#ffb050','#ff5a20'],3,60);return}z.x+=(p.x-z.x)/q*v;z.y+=(p.y-z.y)/q*v}
  z.va=Math.atan2(z.y-y0,z.x-x0);crush(z.x,z.y,1);for(const e of omkring(z,z.r))if(!z.hit.has(e)){z.hit.add(e);hitFoe(e,z.mul,Math.cos(z.va)*.5,Math.sin(z.va)*.5,z.st)}
  if((z.sp=(z.sp||0)-d)<=0){z.sp=.085;G.zones.push({x:z.x,y:z.y,r:.95,l:2.4,m:2.4,own:1,mul:z.mul*z.k.spor,tick:.2,c:ILDC,fire:2,d:5,a:.35,st:{w:.3,burn:.2,art:artTil.ildmoder}})}}
Object.assign(ARTER,{ildmoder:'ild',stormvinter:'lyn'});for(const id of['ildmoder','stormvinter'])artTil[id]={k:ARTER[id],id};
Object.assign(ULTFOEL,{ildmoder:{k:'ild',l:8.1,sidst:8},stormvinter:{k:'lyn',l:8.1,sidst:8}});
Object.assign(PROEVE.evne,{fugl:'raekke',krystal:'svaerm'});
HOOK.push((t,d)=>{if((t==='skill'&&H&&d===H.vej||t==='ult')&&H&&H.vejNy&&H.vejNy.length){const n=t==='ult'?'ult':'ev';H.vejNy=H.vejNy.filter(x=>x!==n)}
  if(t==='level'&&H&&!H.laan&&G.area!=='bane'){vejGiv();calc();if(vejKort('niv'))vejMeld('niv')}else if(t==='enter'&&H&&!H.laan)vejGiv()});

/* ---------- Det, man ser. Kortene bb står op, dd ligger på jorden ---------- */
const livTegnV=window.livTegn;window.livTegn=(X,t)=>{if(livTegnV)livTegnV(X,t);const{bb,dd,part,light}=X,p=G.p;if(!p)return;
  for(const z of G.zones){
    if(z.fugl){const sk=Math.atan2(-(Math.cos(z.va)+Math.sin(z.va))*.7071*.73,(Math.cos(z.va)-Math.sin(z.va))*.7071),q=Math.min(1,z.l*5),h=1.15,slag=Math.sin(t*17),nx=-Math.sin(z.va),ny=Math.cos(z.va),bx=Math.cos(z.va),by=Math.sin(z.va);
      bb.add(z.x,h,z.y,1.9,1.9,ILDC,1,.8*q);bb.add(z.x,h,z.y,.95,.36,[1,.86,.5],4,1.7*q,0,0,sk);bb.add(z.x+bx*.75,h+.1,z.y+by*.75,.42,.34,[1,.9,.6],1,1.5*q);
      for(const s of[-1,1])for(let i=1;i<6;i++){const u=i/5,l=u*1.9,b=-u*u*.8,y=h+.1+slag*u*.62+(1-u)*.1;bb.add(z.x+nx*s*l+bx*b,y,z.y+ny*s*l+by*b,.62-u*.22,.85-u*.25,i<3?[1,.62,.2]:ILDC,0,1.25*q,i+s*3+z.x);bb.add(z.x+nx*s*l+bx*(b-.15),y-.06,z.y+ny*s*l+by*(b-.15),.7,.35,ILDC,1,.55*q)}
      for(let i=1;i<7;i++)bb.add(z.x-bx*i*.36+nx*Math.sin(t*12+i)*.12*i,h-.03*i,z.y-by*i*.36+ny*Math.sin(t*12+i)*.12*i,.5-.05*i,.62-.06*i,i<3?[1,.6,.2]:ILDC,0,(1.1-i*.12)*q,i*2);
      for(let i=0;i<2;i++)part.add(z.x+Math.random()*2-1,h+Math.random()-.5,z.y+Math.random()*2-1,ILDC,.12);light(z.x,1.3,z.y,0xff7a2a,13*q)}
    else if(z.krystal){const op=Math.min(1,(z.m-z.l)*6),ry=z.l<.3?Math.sin(t*60)*.05:0,L=[1,.62,.7,.5,.58];
      for(let i=0;i<5;i++){const a=z.va+i*1.6,d=i?.42:0,h=(i?1.15:2.1)*L[i]*op+.1,x=z.x+Math.cos(a)*d+ry,y=z.y+Math.sin(a)*d,v=Math.PI/2+(i?Math.cos(a-.8)*.38:0);bb.add(x,h*.62,y,h*.75,.2*(i?.8:1.25),[.35,.75,1],4,1.25,0,0,v);bb.add(x,h*.62,y,h*.68,.07,[.95,1,1],4,1.5,0,0,v)}
      bb.add(z.x,.9,z.y,1.5,1.7*op,[.25,.6,1],1,.55);dd.add(z.x,.07,z.y,z.r*op,0,[.5,.85,1],4,.8,z.va);if(z.l<.35)for(let i=0;i<3;i++)bb.add(z.x,.6+Math.random()*1.3,z.y,.7,.3,[.6,.85,1],7,1.1,Math.random()*9,1.2,Math.random()*6);light(z.x,1.3,z.y,0x6ac0ff,8*op)}
    else if(z.snest){const q=Math.min(1,z.l*2,(z.m-z.l)*3);for(let i=0;i<26;i++){const u=(i*.618+t*(.55+i%5*.09))%1,a=i*2.4+t*2.6,d=z.r*Math.sqrt((i+.5)/26);bb.add(z.x+Math.cos(a)*d,2.9*(1-u)+.1,z.y+Math.sin(a)*d,.34,.028,[.85,.95,1],4,1.1*q*Math.sin(u*3.14),0,0,.5)}
      for(let i=0;i<5;i++){const a=t*1.7+i*1.257;bb.add(z.x+Math.cos(a)*z.r*.62,.7+.3*Math.sin(t*2+i*2),z.y+Math.sin(a)*z.r*.62,1.9,.95,[.5,.7,.95],3,.2*q,i+t*.4)}dd.add(z.x,.08,z.y,z.r,0,[.45,.75,1],3,.35*q,t*.2);for(let i=0;i<3;i++)part.add(z.x+Math.random()*9-4.5,Math.random()*2.6,z.y+Math.random()*9-4.5,[.8,.93,1],.07);light(z.x,2,z.y,0x8ac8ff,5*q)}}
  if(p.baal&&p.vejU>0&&!p.dead){const u=p.baal.u,q=Math.min(1,p.vejU*3);dd.add(p.x,.06,p.y,u.r,0,ILDC,0,.3*q,t*.3);
    for(let i=0;i<22;i++){const a=i*.2856+t*1.3,d=u.r*(i%3===0?.6:.9),h=1.15+.35*Math.sin(t*9+i*2);bb.add(p.x+Math.cos(a)*d,h*.5,p.y+Math.sin(a)*d,.62,h,i%3?ILDC:[1,.6,.2],0,1.05*q,i*2+t*1.4)}
    for(let i=0;i<6;i++){const a=i*1.05-t*3;bb.add(p.x+Math.cos(a)*.42,.75+(i%3)*.4,p.y+Math.sin(a)*.42,.5,1.05,i%2?[1,.66,.22]:ILDC,0,1.05*q,i*3+t)}bb.add(p.x,1.1,p.y,1.9,2.4,ILDC,1,.55*q);for(let i=0;i<2;i++)part.add(p.x+Math.random()*1.4-.7,Math.random()*2.2,p.y+Math.random()*1.4-.7,[1,.6,.2],.16);light(p.x,1.5,p.y,0xff7a2a,14*q)}};
