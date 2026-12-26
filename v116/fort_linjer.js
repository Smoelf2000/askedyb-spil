/* DREADKNELL: hvad fortælleren og Stemmen i dybet siger (se fortael.js). Her står kun, hvilke linjer der er indtalt, og hvordan de siges. tools/fortael.js og tools/t-fortael.js bruger det. */
'use strict';
const fortTal=(s,h=2166136261)=>{for(const c of s)h=Math.imul(h^c.codePointAt(0),16777619);return(h>>>0).toString(36)};
/* det, der siges: uden gåseøjne og uden tal på gevinsten ("...: +25 liv for altid"). Er der så kun et navn på gevinsten tilbage, siges linjen ikke */
const fortSagt=s=>{const u=s.replace(/["“”]/g,'').replace(/: [+−-]\d.*?\.(?= |$)/g,'.').trim();return u!==s.trim()&&/^[^.!?]{0,22}\.$/.test(u)&&/: [+−-]\d/.test(s)?'':/[.!?]$/.test(u)?u:u+'.'};
/* tallet for en linje i FORT. Stemmen i dybet har sine egne, så den ikke tager en linje, fortælleren eller en anden også siger */
const fortKey=(t,g)=>fortTal(g==='stemme'?'~'+t:t);
/* alle de indtalte linjer på dansk, i grupper. Hver gruppe bliver til egne lydfiler. Gruppen 'stemme' er Stemmen i dybet, resten er fortælleren */
function fortLinjer(){const L=[],ind=(g,...a)=>{for(const t of a)for(const l of String(t||'').split('\n'))if(l&&!L.some(x=>x[1]===l&&(x[0]==='stemme')===(g==='stemme')))L.push([g,l])};
  ind('start',STARTT.oppe,STEDKORT.mark);STORY.forEach((q,i)=>i&&ind(i<4?'start':'kapitel',fortKapitel(q)));
  ind('sted',...Object.values(STEDKORT),...Object.values(AKTKORT).map(a=>a[1]));
  if(typeof FILMBOSS!=='undefined')ind('boss',...Object.values(FILMBOSS).map(b=>b.under));
  for(const q of STORY)if(q.valg)ind('valg',...q.valg.o.map(c=>c[2]));
  for(const k in VALG){const V=VALG[k];if(V.ppl||V.egen)continue;ind('valg',V.kald);if(!V.folk)ind('valg',...V.o.map(o=>o.ord))}
  ind('valg',...FORTLOES);for(const q of SIDE)if(q.ch2)ind('valg',fundLinje(q));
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
