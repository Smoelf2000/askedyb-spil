/* DREADKNELL: hvad fortælleren, Stemmen i dybet og personerne siger (se fortael.js). Her står kun, hvilke linjer der er indtalt, og hvordan de siges. tools/stemmer.js og tools/t-fortael.js bruger det. */
'use strict';
const fortTal=(s,h=2166136261)=>{for(const c of s)h=Math.imul(h^c.codePointAt(0),16777619);return(h>>>0).toString(36)};
/* det, der siges: uden parenteser (de fortæller, hvad personen gør), uden gåseøjne og uden tal på gevinsten ("...: +25 liv for altid"). Er der så kun et navn på gevinsten tilbage, siges linjen ikke */
const fortSagt=s=>{const u=s.replace(/\([^)]*\)/g,'').replace(/["“”]/g,'').replace(/: [+−-]\d.*?\.(?= |$)/g,'.').trim();return!u||u!==s.trim()&&/^[^.!?]{0,22}\.$/.test(u)&&/: [+−-]\d/.test(s)?'':/[.!?]$/.test(u)?u:u+'.'};
/* tallet for en linje i FORT. Stemmen i dybet har sine egne, så den ikke tager en linje, fortælleren eller en anden også siger */
const fortKey=(t,g)=>fortTal(g==='stemme'?'~'+t:FORTFOLK[g]?g+'|'+t:t);
/* personerne med indtalt stemme, og hvem der ellers er dem: bosserne hedder noget andet i kampen. Resten af lejren står i LEJRSTEMME */
const FORTFOLK={edda:1,brok:1,aske:1,tove:1,ylva:1,ysra:1,morvar:1,kharn:1,lytter:1,asger:1,thyra:1,mads:1,noegle:1,sigrid:1,ib:1,vigga:1,kaare:1,odd:1,liv:1,grethe:1,sune:1,halvdan:1,signe:1,ulv:1};
/* resten af lejren og dem, man møder på vejen, deles om elleve stemmer. Her står, hvem der har hvilken: med stort er det navnet på en, der ellers er 'landsby' eller 'nyt', med småt er det id'et.
   To, der står ved siden af hinanden, skal have hver sin stemme, og kvinder skal have en kvindes. De fire børn deler to stemmer */
const LEJRSTEMME={};for(const[g,L]of Object.entries({lejr1:'Gerda Karla Dorte abelone asbjoerg marie',lejr2:'Asta Alvilde solveig Inga Kirstine frida leila turid',lejr3:'Esben ask Frode Jesper',lejr4:'Frej eskil Bjarke Tyge rolf mikkel',lejr5:'Asmund torben holger Iver joar halfred terkel kresten folke',lejr6:'Bodil agnes Yrsa mette tora iselin agathe',lejr7:'Samira Runa runa passager Gyda aslaug zahra',lejr8:'Rasmus Bertel sylfest Hemming villum jens idris viggo ludvig ebbe',lejr9:'Stig Poul vidar vagn arne soeren',lejr10:'traelle Ejnar Torkil Ingvar',lejr11:'Tilde Ravna Maren hjordis trine Ase dagmar merete soelva',barn1:'Vips Mikkel',barn2:'Lærke Else'})){FORTFOLK[g]=1;for(const k of L.split(' '))LEJRSTEMME[k]=g}
/* hvis stemme det er: k er id'et, navn er det, der står over personen */
const fortRolle=(k,navn)=>k==='boss'?'morvar':k==='demon'?'kharn':k==='beboer'?(BEBO.maend.includes(navn)?'beboer_m':'beboer_k'):LEJRSTEMME[k==='landsby'||k==='nyt'?navn:k]||k;
/* dem med få linjer deler lydfiler, så der ikke bliver for mange af dem (højst 512 filer på Claude-linket) */
const FORTFIL={asger:'svende',thyra:'svende',mads:'svende',noegle:'svende',sigrid:'folk',ib:'folk',vigga:'folk',kaare:'folk',odd:'folk',liv:'folk',grethe:'folk',sune:'folk',halvdan:'moede',signe:'moede',ulv:'moede'},fortFil=g=>FORTFIL[g]||g;
/* dem, man møder på vejen, og de store fjender i sidelandene og bag dødsportene. Fjenderne kendes på deres linjer (fortFjende), for flere af dem har ikke noget ansigt */
for(const k of['rival','beboer_m','beboer_k','handler','bud','fange','soldat','sjael']){FORTFOLK[k]=1;FORTFIL[k]='ude'}
const FORTFJENDE=['hald','skygge','skipper','solkonge','rodkonge','krofatter','borgmester','stenklang','d_ulrik','d_fader','d_kok','d_haengt','d_sol','d_hammer','d_soester','d_vagt','d_is','d_tone'];for(const k of FORTFJENDE){FORTFOLK['f_'+k]=1;FORTFIL['f_'+k]='fjende'}
FORTFOLK.jake=FORTFOLK.gogge=1;FORTFIL.jake=FORTFIL.gogge='venner';   // venner.js
FORTFIL.barn1=FORTFIL.barn2='boern';
/* hvis stemme en boss har, når den ikke har et ansigt i PPL. '-' er fortælleren: dyrene og roden taler ikke selv, de bliver fortalt om */
const FORTBOSS={boss:'morvar',demon:'kharn',kolos:'f_kolos',slagge:'f_slagge',moder:'-',urulv:'-',rod:'-'};for(const k of FORTFJENDE)FORTBOSS[k]='f_'+k;for(const k of['f_kolos','f_slagge']){FORTFOLK[k]=1;FORTFIL[k]='fjende'}
/* alt, en boss siger i kampen, og det, den siger, når man møder den igen (gensyn.js) */
const fortKamp=k=>{const B=BOSS[k]||KAEMPER[k];return[B.start,...(B.faser||[]).map(f=>f.sig),B.sidste,B.doed].filter(Boolean)},fortIgen=k=>GENSYN[k]?[...GENSYN[k].tab,...GENSYN[k].sejr]:[];
let fortF=null,fortFn=0;const fortFjende=t=>{const n=Object.keys(FORTBOSS).length;if(!fortF||n!==fortFn){fortFn=n;fortF={};for(const k in FORTBOSS)for(const s of[...fortKamp(k),...fortIgen(k)])fortF[s]=FORTBOSS[k]}return fortF[t]||''};
/* linjer med et navn, der ikke kan indtales på forhånd (heltens, rivalens eller en tings): teksten viser navnet, og stemmen siger dette i stedet. FORTSOM er de færdige linjer, der er sat navn på (medNavn i folkeliv.js) */
const FORTUDEN={'Der er du jo, {0}.':'There you are.','Godt at se dig, {0}.':'Good to see you.','{0}! Kom og varm dig.':'Hey! Come and warm yourself.','Pas på dig selv, {0}.':'Take care of yourself.','Se, det er {0}.':'Look who it is.','Vi talte lige om dig, {0}.':'We were just talking about you.',
  '{0}. Vis mig klingen.':'Show me the blade.','{0}! Min bedste kunde. Sig det ikke til de andre.':'My best customer! Do not tell the others.','Jeg kendte dine skridt, {0}.':'I knew your footsteps.','Jeg bad for dig, {0}.':'I prayed for you.','Du går for højt, {0}.':'You walk too loudly.',
  'Dér går {0}, der gik hele vejen ned.':'There goes the one who went all the way down.','Min datter leger, at hun er {0}.':'My daughter plays at being you.','Du slog {0} ihjel. Vi lå i samme grav.':'You killed one of mine. We lay in the same grave.','{0} gik forbi i nat. Den spurgte efter dig.':'Something walked past last night. It asked for you.','{0}. Halv pris, fordi den er tung at bære.':'Half price, because it is heavy to carry.'};
const FORTSOM=new Map(),FORTSKAB=Object.keys(FORTUDEN).map(k=>[k,RegExp('^'+k.replace(/[.!?]/g,'\\$&').replace('{0}','.+')+'$')]),fortSkab=t=>FORTSOM.get(t)||(FORTSKAB.find(q=>q[1].test(t))||[])[0]||'';
/* folkene ude i landene (landfolk_data.js) låner stemmer fra resten af spillet: id'et står i kilder/stemmer/roller.json. Alt til ét land ligger i den samme fil */
if(typeof LFOLK!=='undefined')for(const p of Object.values(LFOLK)){FORTFOLK[p.id]=1;FORTFIL[p.id]='land_'+p.a}
/* heltene selv (helteord.js). Hver har sin egen fil, så kun den, der spiller, skal hentes */
if(typeof HELTEORD!=='undefined')for(const k in HELTEORD)FORTFOLK['helt_'+k]=1;
/* alle de indtalte linjer på dansk, i grupper. Hver gruppe bliver til egne lydfiler. Gruppen 'stemme' er Stemmen i dybet, resten er fortælleren */
function fortLinjer(){const L=[],ind=(g,...a)=>{for(const t of a)for(const l of String(t||'').split('\n'))if(l&&!L.some(x=>x[1]===l&&(x[0]==='stemme')===(g==='stemme')))L.push([g,l])};
  ind('start',STARTT.oppe,STEDKORT.mark);STORY.forEach((q,i)=>i&&ind(i<4?'start':'kapitel',fortKapitel(q)));
  ind('sted',...Object.values(STEDKORT),...Object.values(AKTKORT).map(a=>a[1]));
  if(typeof FILMBOSS!=='undefined')ind('boss',...Object.values(FILMBOSS).map(b=>b.under));
  for(const q of STORY)if(q.valg)ind('valg',...q.valg.o.map(c=>c[2]));
  for(const k in VALG){const V=VALG[k];if(V.ppl||V.egen)continue;ind('valg',V.kald);if(!V.folk)ind('valg',...V.o.map(o=>o.ord))}
  ind('valg',...FORTLOES);for(const q of SIDE)if(q.ch2)ind('valg',fundLinje(q),...q.ch2.map(c=>c[1]));
  if(typeof HLAND!=='undefined')ind('valg',...Object.values(HLAND).map(l=>l.ord));
  ind('ridser',...RIDSER);ind('vaesen',...Object.values(SJAELDNE).filter(s=>!s.nord).map(s=>s.ord));ind('gaade',...GAADER.map(g=>g[0]));
  if(typeof SLUTORD!=='undefined'){for(const k in SLUTORD)ind('slut',...Object.values(SLUTORD[k]));ind('slut',...SLUTDOM,...(typeof SLUTSTATUE==='undefined'?[]:[SLUTSTATUE]))}
  ind('slut','Historien er slut, men dybet er ikke.');if(typeof SLUTL!=='undefined')ind('slut',...Object.values(SLUTL.ord));
  /* Stemmen i dybet. Det, helten hører først, ligger forrest, så én fil er nok til hele begyndelsen */
  const S=(...a)=>ind('stemme',...a);S(...MAGT.ord,...STARTT.ord,GRADP.ord,...STEMLOES,...HVISK.drab.map(d=>d[1]),...HVISK.fald,HVISK.lejr,HVISK.lav,HVISK.konge,...Object.values(HVISK.sted));
  for(const q of STORY){if(q.ord&&(q.mund||'stemme')==='stemme')S(...q.ord);if(q.end&&q.end[0]==='stemme')S(q.end[1])}
  /* det, man finder undervejs i opgaverne ude i landene */
  if(typeof LFOLK!=='undefined')for(const p of Object.values(LFOLK))if(p.q)for(const T of p.q.trin)ind('land_'+p.a,...[].concat(T.ord||[]),T.slut);
  /* stederne i lejren og det, der ellers står nederst på skærmen, uden at nogen siger det */
  ind('plads',...FORTPLADS,...Object.values(AABNER).map(a=>a[1]),...Object.values(TROFAE).map(t=>t[3]));for(const k of['moder','urulv'])ind('boss',BOSS[k]&&BOSS[k].start,...(BOSS[k]&&BOSS[k].faser||[]).map(f=>f.sig));
  ind('plads',...[1,2,3,4,5].map(n=>`Dag ${n} af 7 er hentet. I morgen er posen større.`),...fortRygter().map(q=>q[1]));{const P=HPERS;ind('plads',...P.slagge.ord,P.oerken.ord[2],...P.vidde.ord.slice(3),P.vindeby.ord[0],...P.kyst.ord.slice(3))}
  const B=BOSS.stemme;S(B.start,...B.faser.map(f=>f.sig),...FORMTALE,...fortIgen('stemme'));
  ind('boss',...fortKamp('rod'),...fortIgen('rod'),...fortIgen('moder'),...fortIgen('urulv'));
  return L}
/* det næste i historien: målet og grunden, som også står øverst på skærmen. Siges, når et kapitel er klaret */
const fortKapitel=q=>q&&q.go&&HVORFOR[q.id]?q.go+'. '+HVORFOR[q.id]:'';
/* rygter om de sjældne væsner: [hvor, hvem og hvor]. De siges af Vigga (lejr.js) og kikkerten (byen.js) */
const fortRygter=()=>Object.values(SJAELDNE).filter(S=>S.omr.length&&!S.nord).map(S=>['Set ved '+AREAS[S.omr[0]].n+'. Gå derhen, så finder den dig.',S.n+' er set ved '+AREAS[S.omr[0]].n+'.']);
const FORTPLADS=['I soklen er der hugget nye ord: Gik ned. Kom op igen.','Ansigtet er slidt væk. Nogen har gjort soklen ren, som om de venter på et nyt navn.','Stenen er kold. Den varmes op igen, mens du er ude.','Skyerne er i vejen. Prøv igen, når du har været ude.','Et kryds, ridset i en klippe langt ude. Du tegner det af.','Du har allerede nok at lede efter.','I låget er der ridset et tal for hver vinter. Der er plads til én til.',
  'På sedlen står der: "Fra os alle sammen."','Der er tandmærker på. Vaks ser meget stolt ud.','På låget står der: "Hun er rask. Tak."','Ingen ved, hvem der har stillet den. I låget står der dit navn, stavet forkert.','Væggen er tom. Et sjældent våben, du ikke bruger mere, kan hænge her og gøre dig stærkere.','Du er ikke træt endnu. Sengen står her, når du kommer hjem igen.','Den sidste, der faldt for dig.','Så dybt har du været.','Der er stadig plads øverst.',
  'Navnet er ikke hugget endnu.','Bag stenen lå en seddel: "Til den, der bliver længere end jeg."','Askeklostret. Der er lys i et enkelt vindue. Nogen er flyttet ind igen.','Askeklostret. Tårnet er tomt, og alligevel lytter man efter klokken.',
  'Syv små poser hænger på snoren. Ravnen kommer med én om dagen.','Alle syv er hentet. I morgen begynder ravnen forfra med en ny pose.','I morgen er det dag 7. Du sprang en dag over, så ravnen har kun en jævn ting med.','I morgen er det dag 7, og så har ravnen noget godt med til dig.'];
/* dem, der er i lejren og kan sige noget på vegne af alle: hver får et par af linjerne, så der altid er nogen, der har en */
const FORTALLE=['brok','edda','aske','tove','ylva','sigrid','ib','vigga','kaare','odd','liv','grethe','sune','halvdan',...Array.from({length:11},(_,i)=>'lejr'+(i+1)),'asger','thyra','mads','barn1','barn2'];
/* enkelte linjer, der står direkte i koden andre steder */
const FORTLOES=['Bag dig bliver der tændt en ild. Nogen har holdt øje med dig.','Et sted bag dig knaser det i sneen. Ulven fra saksen er fulgt med.','Den har allerede lugtet dine støvler.',
  'Potespor. Han har løbet, og han er ikke stoppet.','Der ligger en kriger mellem rødderne. Vaks ligger hos ham og rejser sig ikke.','Han vil ikke gå. Og der kommer nogen mellem træerne.','Så blev der stille. I krigerens hånd ligger et slidt halsbånd med et navn: Vaks.','Noget kalder fra mørket med en død stemme. Vaks løfter hovedet.','Vaks vender ryggen til mørket og sætter sig ved din side. Fra nu af går han med dig.','Vaks har gøet ad kæmper. Men ikke ad høns.'];
/* Stemmens linjer, der står direkte i koden: hver tale til Stemmen med teksten skrevet direkte skal også stå her (tools/t-fortael.js siger til) */
const STEMLOES=['Gå bare. Jeg ved, hvor vejen ender.','Du rører ikke mine lys. Du slår bare. Så lærer jeg dig at kende på larmen.','Dér står han. Kan du huske klangen fra sandet?','Hvad ønskede du dig? Jeg hørte det ikke helt.','Den ramte bunden. Kast en til.','Du bliver ved. Det gør jeg også.','Det var ikke nok.','Du ligner dem mere, for hver af dem du fælder. Vælg en skikkelse under dine evner, hvis du tør.','Kom, lille hund. Din herre er her hos mig. Her er varmt.'];
/* personernes linjer, der vælges imellem i koden, så tools/kodelinjer.js ikke finder dem (tools/t-fortael.js prøver, at de stadig findes) */
const FOLKLOES={vigga:['Jeg sælger kort, og jeg sælger rygter. Rygterne er billigere, men de bider.'],
  grethe:['Jeg har ikke mere at bygge. Det har jeg aldrig sagt før.','Du bestemmer, hvad der kommer først. Jeg bestemmer, om det er i vater.','Mere kan jeg ikke bygge, så længe Stemmen hvisker i stenene.','Ikke før Abbed Morvar er væk. Jeg bygger ikke noget, han kan brænde af.'],
  agnes:['Der var kun én nøgle. Jeg har talt det efter mange gange.','Hils Torben. Sig, at det var i orden.'],torben:['Der var kun én nøgle. Jeg har talt det efter mange gange.','Hils Agnes. Sig, at det var i orden.'],
  runa:['Tre kort med bagsiden op. Nej, vent. Du må gerne se dem.'],eskil:['Alt dit er bedre, end jeg kan lave det. Tag jernstøvet i stedet.','Vælg én ting, du har på. Jeg slår ét slag, og det er gratis.'],hjordis:['Tag én. Så er der to tilbage, og det er lige, hvad jeg kan bære.'],
  ask:['Kortet er ægte. Krydset er i hvert fald.','Du har jo lommerne fulde af kort. Så tag min pung i stedet, den er lettere.'],vidar:['Tag én, og sæt den, hvor den passer. Brok ved, hvilke der hører sammen.']};
/* ord, alle i lejren kan sige (om en boss, om det nyeste, og to, der taler sammen), er indtalt af dem, der er der fra begyndelsen: hver anden linje af de første to stemmer, hver anden af de sidste to. Den første i en samtale er fra de første to */
const LEJRHOLD=[['lejr9','lejr1'],['lejr6','lejr4']];
/* personernes linjer: [hvem, hvor, dansk]. kode er de linjer, der står direkte i koden (tools/stemmer.js finder dem) */
function folkLinjer(kode){const L=[],set=new Set,ind=(k,hvor,...a)=>{k=fortRolle(k);if(FORTFOLK[k])for(const t of a)for(const l of String(t||'').split('\n'))if(l&&!set.has(k+l)){set.add(k+l);L.push([k,hvor,l])}};
  ind('edda','historien',EDDA,KLOKKEORD);
  for(const q of STORY){ind(q.who,'historien',q.say);if(q.ord)ind(q.mund,'historien',...q.ord);if(q.end)ind(q.end[0],'historien',q.end[1]);if(q.valg)ind(q.valg.who,'valg',q.valg.t)}
  for(const k of['boss','demon','ysra','lytter'])ind(k,'kamp',BOSS[k].start,...BOSS[k].faser.map(f=>f.sig));
  for(const k in AKTSIG)ind(AKTSIG[k][0],'kamp',AKTSIG[k][1]);for(const k in AKTFALD)ind(k,'kamp',...AKTFALD[k]);
  ind('brok','lejren',BOSSORD.demon[0]);
  for(const q of SIDE)ind(q.who,'sideopgaver',q.t,q.ch2&&'Du fandt den. Må jeg få den?',q.d);
  /* følgesvendene, dem man redder, og dem man møder ved et valg. Alt til én person ligger samlet */
  for(const k in FORTFIL){const S=SVENDE[k],F=FOLK[k];if(S)ind(k,'følgesvend',S.kald,S.tak,...S.hvile,...Object.values(S.ord),...S.sejr,S.faldt,S.lav);if(F)ind(k,'lejren',F.kald,F.tak,F.hej,...BEDRE[k]||[]);
    if(k==='sune')ind(k,'lykkehjulet',SUNEORD.lukket,...SUNEORD.tom,...SUNEORD.vundet,SUNEORD.top);for(const id in VALG)if(VALG[id].ppl===k)ind(k,'valg',VALG[id].kald,...VALG[id].o.map(o=>o.ord));
    ind(k,'lejren',...VSNAK[k]||[],...FOLKLOES[k]||[],...kode.filter(q=>q[0]===k).map(q=>q[1]),...HILS[k]||[]);if(F||k==='grethe'||k==='sune'||k==='halvdan')for(const g of['alle','fald','tom'])ind(k,'hilsner',...HILS[g])}
  for(const k in FORTFOLK)if(!FORTFIL[k]){ind(k,'lejren',...CHAT[k]||[],...HILS[k]||[]);if(k in HILS)for(const g of['fald','tom','regn','sne','nat','stor','ny','alle'])ind(k,'hilsner',...HILS[g])}
  /* folkene ude i landene */
  if(typeof LFOLK!=='undefined')for(const p of Object.values(LFOLK)){const q=p.q;ind(p.id,'ude i landet',p.hej,...p.ord,...p.efter||[]);if(!q)continue;ind(p.id,'ude i landet',q.ja,q.nej,q.imens);for(const T of q.trin){ind(T.hos||p.id,'ude i landet',T.t,...(T.o||[]).map(o=>o[1]));ind(p.id,'ude i landet',T.imens,T.bange,...T.snak||[]);for(const k in T.hvem||{})ind(k,'ude i landet',T.hvem[k])}}
  for(const s of SNAKKE)s.l.forEach((t,i)=>ind(i%2?s.b:s.a,'lejren',t));
  /* resten af lejren (LEJRSTEMME) */
  for(const F of[...FAST,...LEJRFOLK])ind(F.n,'lejren',...F.ord);for(const id in BEBOERE)ind(BEBOERE[id].n,'lejren',BEBOERE[id].tak,...BEBOERE[id].ord);
  for(const id in VALG)if(!FORTFIL[VALG[id].ppl]&&!VALG[id].egen)ind(VALG[id].ppl||'','valg',VALG[id].kald,...VALG[id].o.map(o=>o.ord));
  for(const id in VALG)(VALG[id].folk||[]).forEach((k,i)=>ind(k,'valg',VALG[id].o[i].ord));
  ind('solveig','lejren',VISE0);for(const k in DAGENS)ind(k,'lejren',DAGENS[k].tak);
  for(const k in LEJRSTEMME)ind(k,'lejren',...VSNAK[k]||[],...FOLKLOES[k]||[],...HILS[k]||[]);for(const k of['Rasmus','Asta','Ejnar'])ind(k,'lejren',...HILS.nyt);
  REDDET.forEach((n,i)=>ind(n[0],'lejren',...LANDSBY.filter((t,j)=>j%2===i%2)));
  if(typeof huskLinjer!=='undefined')for(const[k,t]of huskLinjer())ind(k,'husker dig',t);
  if(typeof KOEBORD!=='undefined')for(const k in KOEBORD)ind(k,'om låste lande',...KOEBORD[k]);   // koeb.js
  if(typeof slutLinjer!=='undefined'){for(const[k,t]of slutLinjer())ind(k,'efter slutningen',t)}
  for(const g of new Set(Object.values(LEJRSTEMME)))ind(g,'hilsner',...HILS.alle,...HILS.fald);
  const hold=L=>L.forEach((t,i)=>{for(const g of LEJRHOLD[i%2])ind(g,'lejren',t)});
  for(const k in BOSSORD)hold(k==='demon'?BOSSORD[k].slice(1):BOSSORD[k]);for(const k in HAENDT)hold(HAENDT[k]);for(const s of SNAKKE)if(!s.a)hold(s.l);
  /* dem, man møder på vejen, og de store fjender, der ikke har deres egen gruppe */
  for(const k in RIVALO)ind('rival','på vejen',...RIVALO[k]);for(const k of['beboer_m','beboer_k'])ind(k,'på vejen',...BEBO.hej,...BEBO.ord,...BEBO.ruin,BEBO.rival,BEBO.gave);
  ind('handler','på vejen',...HANDLERORD);ind('bud','på vejen','Hjælp mig først! De er her stadig!','Jeg finder selv hjem herfra.');ind('fange','på vejen','Ikke endnu! De er her stadig!',...FANGEORD);ind('soldat','på vejen','Den tog min arm og min kammerat. Har du en eliksir? Jeg kan ikke betale. Ikke i dag.','Det glemmer jeg ikke. Måske ses vi igen.');
  for(const q of STORY)ind('sjael','på vejen',...q.viser||[]);for(const k of FORTFJENDE)ind('f_'+k,'kamp',BOSS[k].start,...BOSS[k].faser.map(f=>f.sig));
  for(const k of['barn1','barn2'])ind(k,'lejren',...BARNORD);
  for(const k in TROFAE)for(const n of[0,1])ind('solveig','lejren',viseOm(k,n));for(const[a,b]of fortRygter())ind('vigga','lejren',a,b);ind('trine','lejren','Tre af dine for én af mine. Jeg tager dem, du har mindst brug for.');ind('sylfest','lejren','{0}. Halv pris, fordi den er tung at bære.');
  FORTALLE.forEach((k,i)=>{const barn=k.startsWith('barn'),hver=(L,n,o=0)=>L.filter((t,j)=>(j+i+o)%n===0);ind(k,'med navn',...hver(HILSNAVN.alle,3),...HILSNAVN[k]||[]);if(barn)return;ind(k,'med navn',...hver(HILSNAVN.stor,2));if(['asger','thyra','mads'].includes(k))return;
    ind(k,'lejren',...hver(VAGTORD,4),...hver(VARSEL,4,1),...hver(NORDORD,3),'Hønsene vinder altid.')});
  if(typeof heltLinjer!=='undefined')for(const[k,t]of heltLinjer())ind(k,'i kamp',t);
  if(typeof vennerLinjer!=='undefined')for(const[k,t]of vennerLinjer())ind(k,'træner',t);
  for(const[k,t]of kode)ind(k,'lejren',t);
  for(const k of['boss','demon','ysra','lytter'])ind(k,'gensyn',...fortIgen(k));for(const k of['kolos','slagge'])ind('f_'+k,'kamp',...fortKamp(k),...fortIgen(k));for(const k of FORTFJENDE)ind('f_'+k,'gensyn',...fortIgen(k));
  return L}
