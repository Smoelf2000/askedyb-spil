/* DREADKNELL: hvad fortælleren, Stemmen i dybet og personerne siger (se fortael.js). Her står kun, hvilke linjer der er indtalt, og hvordan de siges. tools/stemmer.js og tools/t-fortael.js bruger det. */
'use strict';
const fortTal=(s,h=2166136261)=>{for(const c of s)h=Math.imul(h^c.codePointAt(0),16777619);return(h>>>0).toString(36)};
/* det, der siges: uden gåseøjne og uden tal på gevinsten ("...: +25 liv for altid"). Er der så kun et navn på gevinsten tilbage, siges linjen ikke */
const fortSagt=s=>{const u=s.replace(/["“”]/g,'').replace(/: [+−-]\d.*?\.(?= |$)/g,'.').trim();return u!==s.trim()&&/^[^.!?]{0,22}\.$/.test(u)&&/: [+−-]\d/.test(s)?'':/[.!?]$/.test(u)?u:u+'.'};
/* tallet for en linje i FORT. Stemmen i dybet har sine egne, så den ikke tager en linje, fortælleren eller en anden også siger */
const fortKey=(t,g)=>fortTal(g==='stemme'?'~'+t:FORTFOLK[g]?g+'|'+t:t);
/* personerne med indtalt stemme, og hvem der ellers er dem: bosserne hedder noget andet i kampen. Resten af lejren har kun tekst */
const FORTFOLK={edda:1,brok:1,aske:1,tove:1,ylva:1,ysra:1,morvar:1,kharn:1,lytter:1},fortRolle=k=>k==='boss'?'morvar':k==='demon'?'kharn':k;
/* alle de indtalte linjer på dansk, i grupper. Hver gruppe bliver til egne lydfiler. Gruppen 'stemme' er Stemmen i dybet, resten er fortælleren */
function fortLinjer(){const L=[],ind=(g,...a)=>{for(const t of a)for(const l of String(t||'').split('\n'))if(l&&!L.some(x=>x[1]===l&&(x[0]==='stemme')===(g==='stemme')))L.push([g,l])};
  ind('start',STARTT.oppe,STEDKORT.mark);STORY.forEach((q,i)=>i&&ind(i<4?'start':'kapitel',fortKapitel(q)));
  ind('sted',...Object.values(STEDKORT),...Object.values(AKTKORT).map(a=>a[1]));
  if(typeof FILMBOSS!=='undefined')ind('boss',...Object.values(FILMBOSS).map(b=>b.under));
  for(const q of STORY)if(q.valg)ind('valg',...q.valg.o.map(c=>c[2]));
  for(const k in VALG){const V=VALG[k];if(V.ppl||V.egen)continue;ind('valg',V.kald);if(!V.folk)ind('valg',...V.o.map(o=>o.ord))}
  ind('valg',...FORTLOES);for(const q of SIDE)if(q.ch2)ind('valg',fundLinje(q),...q.ch2.map(c=>c[1]));
  ind('ridser',...RIDSER);ind('vaesen',...Object.values(SJAELDNE).map(s=>s.ord));ind('gaade',...GAADER.map(g=>g[0]));
  if(typeof SLUTORD!=='undefined'){for(const k in SLUTORD)ind('slut',...Object.values(SLUTORD[k]));ind('slut',...SLUTDOM)}
  ind('slut','Historien er slut, men dybet er ikke.');
  /* Stemmen i dybet. Det, helten hører først, ligger forrest, så én fil er nok til hele begyndelsen */
  const S=(...a)=>ind('stemme',...a);S(...MAGT.ord,...STARTT.ord,GRADP.ord,...STEMLOES,...HVISK.drab.map(d=>d[1]),...HVISK.fald,HVISK.lejr,HVISK.lav,HVISK.konge,...Object.values(HVISK.sted));
  for(const q of STORY){if(q.ord&&(q.mund||'stemme')==='stemme')S(...q.ord);if(q.end&&q.end[0]==='stemme')S(q.end[1])}
  const B=BOSS.stemme;S(B.start,...B.faser.map(f=>f.sig),...FORMTALE);
  return L}
/* det næste i historien: målet og grunden, som også står øverst på skærmen. Siges, når et kapitel er klaret */
const fortKapitel=q=>q&&q.go&&HVORFOR[q.id]?q.go+'. '+HVORFOR[q.id]:'';
/* enkelte linjer, der står direkte i koden andre steder */
const FORTLOES=['Bag dig bliver der tændt en ild. Nogen har holdt øje med dig.','Et sted bag dig knaser det i sneen. Ulven fra saksen er fulgt med.','Den har allerede lugtet dine støvler.'];
/* Stemmens linjer, der står direkte i koden: hver tale til Stemmen med teksten skrevet direkte skal også stå her (tools/t-fortael.js siger til) */
const STEMLOES=['Gå bare. Jeg ved, hvor vejen ender.','Du rører ikke mine lys. Du slår bare. Så lærer jeg dig at kende på larmen.','Dér står han. Kan du huske klangen fra sandet?','Hvad ønskede du dig? Jeg hørte det ikke helt.','Du ligner dem mere, for hver af dem du fælder. Vælg en skikkelse under dine evner, hvis du tør.'];
/* personernes linjer: [hvem, hvor, dansk]. kode er de linjer, der står direkte i koden (tools/stemmer.js finder dem) */
function folkLinjer(kode){const L=[],set=new Set,ind=(k,hvor,...a)=>{k=fortRolle(k);if(FORTFOLK[k])for(const t of a)for(const l of String(t||'').split('\n'))if(l&&!set.has(k+l)){set.add(k+l);L.push([k,hvor,l])}};
  ind('edda','historien',EDDA);
  for(const q of STORY){ind(q.who,'historien',q.say);if(q.ord)ind(q.mund,'historien',...q.ord);if(q.end)ind(q.end[0],'historien',q.end[1]);if(q.valg)ind(q.valg.who,'valg',q.valg.t)}
  for(const k of['boss','demon','ysra','lytter'])ind(k,'kamp',BOSS[k].start,...BOSS[k].faser.map(f=>f.sig));
  for(const k in AKTSIG)ind(AKTSIG[k][0],'kamp',AKTSIG[k][1]);for(const k in AKTFALD)ind(k,'kamp',...AKTFALD[k]);
  ind('brok','lejren',BOSSORD.demon[0]);
  for(const q of SIDE)ind(q.who,'sideopgaver',q.t,q.ch2&&'Du fandt den. Må jeg få den?',q.d);
  for(const k in FORTFOLK){ind(k,'lejren',...CHAT[k]||[],...HILS[k]||[]);if(k in HILS)for(const g of['fald','tom','regn','sne','nat','stor','ny','alle'])ind(k,'hilsner',...HILS[g])}
  for(const s of SNAKKE)s.l.forEach((t,i)=>ind(i%2?s.b:s.a,'lejren',t));
  for(const[k,t]of kode)ind(k,'lejren',t);
  return L}
