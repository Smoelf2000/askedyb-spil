/* Sprog. Spillet er skrevet på dansk, og de andre sprog lægges udenpå, når teksten vises.
   Engelsk ligger i en.js og hentes med det samme. Tysk, fransk, spansk og portugisisk ligger i hver sin fil (sprog_de.js, sprog_fr.js, sprog_es.js, sprog_pt.js) og hentes først, når de er valgt.
   Hver ordliste er linjer med "dansk|oversat". {0} og {1} står for noget, der skifter, og oversættes for sig. Øverst i hver sprogfil står reglerne for navne, der sættes sammen af dele: magiske ting, sæt, ædelsten, udvalgte fjender og revner.
   Nye tekster skrives på dansk i koden og får en linje i en.js og i de fire sprogfiler. Mangler en linje, vises den på engelsk, og mangler den også dér, på dansk. tools/t-sprog.js siger, hvad der mangler, og node tools/ordliste.js skriver det ud. */
let SPROG='da';
const SPROGE={da:'Dansk',en:'English',de:'Deutsch',fr:'Français',es:'Español',pt:'Português (Brasil)'};   // hvert sprog med sit eget navn
const ORD={},MISS=new Set();
const TR={mem:new Map(),mf:'',tab:{}};let TB=null;   // TB: det sprog, der oversættes til lige nu
const trNorm=s=>s.replace(/[\u00a0\u202f]/g,' ');
const storF=s=>s&&s[0].toUpperCase()+s.slice(1),lilleF=s=>s&&s[0].toLowerCase()+s.slice(1),VOKAL=/^[aeiouyàâéèêëîïôûœæ]/i;
/* står det næste midt i en sætning? */
const midt=f=>/\S/.test(f)&&!/(^|[.:!?…»”"]|\n)\s*$/.test(f)&&!/[„“"«¿¡(]\s*$/.test(f);
/* reglerne for engelsk. De andre sprog har deres i sprogfilen */
const engelsk=()=>({txt:ENTXT,og:' and ',pct:'',lille:1,tal:c=>c==='.'?',':'.',
  af:Object.fromEntries(Object.keys(AFF).map((k,i)=>[k,ENAFF[i]])),mod:null,ting(b,p,q){return this.af[p][0]+' '+storF(b)+(q?' '+this.af[q][1]:'')},udv:(b,L)=>L.join(', ')+' '+storF(b),aeld:s=>'Ancient '+s,
  ra:ENRNA,rb:ENRNB,raad:(a,b)=>a+b,sten:null,stenN:(q,s)=>q+' '+s.toLowerCase(),
  saet:Object.fromEntries(Object.entries(ENSET).map(([k,[n,p]])=>[k,[n,n,p]])),saetN:(d,n)=>n+' '+d,ind:(f,v)=>[f,/^The [A-Z]/.test(v)&&/\b(in|to|at|of|from|on|into|through|towards|near|by|for|with|beneath|under|over|and|leave|reach|find|defeat|slay) $/i.test(f)?'t'+v.slice(1):v]});
function trTab(k){
  if(TR.tab[k])return TR.tab[k];const L=k==='en'?engelsk():ORD[k];if(!L)return null;
  const t=TR.tab[k]={L,ex:new Map(),low:new Map(),pat:[]},fast=L.fast||(s=>s),pct=s=>L.pct?s.replace(/([\d}]) %/g,'$1'+L.pct+'%'):s;
  for(const l of L.txt.split('\n')){
    const i=l.indexOf('|');if(i<1)continue;
    const da=l.slice(0,i),en=k==='en'?l.slice(i+1):pct(fast(l.slice(i+1)));
    if(/\{\d\}/.test(da)){
      const ord=[];/* +40 % guld, +25 % fund er to ting: det ene stykke må ikke tage kommaet med */const re=da.replace(/[.*+?^$()|[\]\\]/g,'\\$&').replace(/(% )?\{(\d)\}/g,(m,pc,n)=>{ord.push(+n);return pc?pc+'([^,]+?)':'(.+?)'});
      t.pat.push({re:new RegExp('^'+re+'$','s'),en,ord,w:da.replace(/\{\d\}/g,'').length})}
    else{t.ex.set(da,en);const q=da.toLowerCase();if(!t.low.has(q))t.low.set(q,en)}}
  t.pat.sort((a,b)=>b.w-a.w);
  // spansk og portugisisk siger 12 de vida, men bare vida, når ordet står alene
  t.enhed=new Map();for(const u of[...Object.values(LAB),'guld','erfaring']){const e=t.ex.get(u);if(e&&/^de /.test(e)){t.enhed.set(u,e);t.ex.set(u,e.slice(3));t.low.set(u,e.slice(3))}}
  // navne på ting, der sættes sammen af dele
  t.rn=new Map();RNA.forEach((a,i)=>RNB.forEach((b,j)=>t.rn.set(a+b,L.raad(L.ra[i],L.rb[j]))));
  t.pre=new Map();t.suf=new Map();for(const q in AFF){t.pre.set(AFF[q][0],q);t.suf.set(AFF[q][1],q)}
  GQ.forEach(q=>{for(const s in GEMS)t.rn.set(q+' '+GEMS[s][0].toLowerCase(),L.stenN(L.sten?q:t.ex.get(q),t.ex.get(GEMS[s][0])))});
  t.udv=new Set(Object.values(MODS).map(m=>m[0]));
  if(L.mod)for(const m of t.udv)if(!t.ex.has(m)&&L.mod[m])t.ex.set(m,storF(L.boej(L.mod[m],k==='de'?'m':0)));
  const sN=L.saetN||((d,n)=>d+' '+n);for(const q in SETS){const S=L.saet[q];for(const d in SETS[q].p)t.rn.set(SETS[q].n+' '+SETS[q].p[d],sN(S[2][d],S[1]));if(!t.ex.has(SETS[q].n))t.ex.set(SETS[q].n,S[0])}
  if(L.rev)for(const a in L.revT)for(const n in L.revN)t.ex.set('Den '+a+' '+n,fast(L.rev(a,n)));
  return t}
// tal: spillet skriver 1.234 og 0,5. Engelsk bytter om på dem, og fransk har et mellemrum i de store
const trNum=s=>{const L=TB.L;if(L.tal)s=s.replace(/\d[\d.,]*\d|\d/g,m=>m.replace(/[.,]/g,L.tal));else if(L.tusind)s=s.replace(/\d[\d.]*\d/g,m=>m.replace(/\.(?=\d{3})/g,L.tusind));return s.replace(/(\d) %/g,'$1'+L.pct+'%')};
const trIsNum=s=>/^[^A-Za-zÆØÅæøåé]*$/.test(s)||/^x\d+$/.test(s);
function trItem(s){
  const L=TB.L;let m;if((m=/^(\S+) (\S+)$/.exec(s))&&ANFN.includes(m[1])&&TB.ex.has(m[2]))return m[1]+' '+TB.ex.get(m[2]);
  if(m=/^(.+) \+(\d+)$/.exec(s)){const a=trOne(m[1]);return a===null?null:a+' +'+m[2]}
  if(s.startsWith('Ældgammel ')){const a=trItem(s[10].toUpperCase()+s.slice(11))||trOne(s.slice(10));return a===null?null:L.aeld(L.mod?storF(a):a)}
  if(TB.rn.has(s))return TB.rn.get(s);
  for(const[p,e]of TB.pre)if(s.startsWith(p+' ')){let r=s.slice(p.length+1),x='';for(const[q,f]of TB.suf)if(r.endsWith(' '+q)){x=f;r=r.slice(0,-q.length-1);break}const b=trOne(r);if(b!==null)return storF(L.ting(b,e,x))}
  const M=[];let r=s;while((m=/^(\S+?),? (.+)$/.exec(r))&&TB.udv.has(m[1])){M.push(L.mod?m[1]:TB.ex.get(m[1]));r=m[2]}
  if(M.length){const b=trOne(r);if(b!==null)return storF(L.udv(b,M))}
  return null}
/* sætter navne og tal ind i en linje. Hvert sprog retter selv det, der støder op til dem (ind) */
function trFyld(t,v){let ud='',i=0;for(const m of t.matchAll(/\{(\d)([a-z]?)\}/g)){const[f,x]=TB.L.ind(ud+t.slice(i,m.index),v[+m[1]],m[2]);ud=f+x;i=m.index+m[0].length}return ud+t.slice(i)}
function trOne(s){
  if(trIsNum(s))return trNum(s);
  const L=TB.L;let e=TB.ex.get(s);if(e!==undefined)return e;
  e=TB.low.get(s.toLowerCase());if(e!==undefined){const c=s[0];return c===c.toLowerCase()&&c!==c.toUpperCase()?L.lille?lilleF(e):e:c!==c.toLowerCase()?storF(e):e}
  e=trItem(s);if(e!==null)return e;
  let m;if(m=/^([+−-]?[\d.,]+)( ?)(.+)$/s.exec(s)){const u=m[3],b=TB.enhed.get(u)||TB.ex.get(u);if(b!==undefined)return trNum(m[1])+(b[0]==='%'?L.pct:m[2])+b}
  for(const p of TB.pat){m=p.re.exec(s);if(!m)continue;const v=[];let ok=1;for(let i=0;i<p.ord.length&&ok;i++){const a=trOne(m[i+1]);if(a===null)ok=0;else v[p.ord[i]]=a}
    if(ok)return trFyld(p.en,v)}
  if(s.length>1&&s.endsWith(':')){e=trOne(s.slice(0,-1));if(e!==null)return e+(L.kolon||':')}
  // flere sætninger efter hinanden: det længste stykke, der kendes, tages først
  const slut=[];for(const x of s.matchAll(/[.!?]"? |: (?=")/g))slut.push(x.index+x[0].length);
  for(const i of slut.reverse()){const a=TB.ex.get(s.slice(0,i-1));if(a===undefined)continue;const b=trOne(s.slice(i));if(b!==null)return a+' '+b}
  if(slut.length){const i=slut[slut.length-1],a=trOne(s.slice(0,i-1)),b=a===null?null:trOne(s.slice(i));if(b!==null)return a+' '+b}
  // et navn eller et mål med komma i, og så mere
  for(let i=s.lastIndexOf(', ');i>0;i=s.lastIndexOf(', ',i-1)){const a=s.slice(0,i);if(!a.includes(', '))break;let x=TB.ex.get(a);if(x===undefined&&/ \(\d+ af \d+\)$/.test(a))x=trOne(a)??undefined;if(x===undefined)continue;const b=trOne(s.slice(i+2));if(b!==null)return x+', '+b}
  // flere linjer, og opremsninger
  for(const[sep,ud]of[['\n','\n'],[' · ',' · '],[', ',', '],[' og ',L.og],['. ','. '],['! ',L.kolon?'\u00a0! ':'! ']]){if(!s.includes(sep))continue;
    const d=s.split(sep).map((x,i,a)=>{if(!x)return'';let r=trOne(x);if(r===null&&i<a.length-1&&/^[.!] $/.test(sep)){r=trOne(x+sep[0]);if(r!==null)r=r.replace(/\s*[.!]$/,'')}return r});if(!d.includes(null))return typeof ud==='string'?d.join(ud):d.reduce((a,b)=>a+ud(b)+b)}
  return null}
function tr(s){
  if(SPROG==='da'||s==null)return s;s=String(s);
  if(TR.mf!==SPROG){TR.mem.clear();TR.mf=SPROG}
  let r=TR.mem.get(s);if(r!==undefined)return r;
  const m=/^(\s*)([\s\S]*?)(\s*)$/.exec(s),k=trNorm(m[2]);r=s;TB=trTab(SPROG);
  if(k){let e=TB?trOne(k):null;if(e===null){if(TB)MISS.add(k);if(SPROG!=='en'){TB=trTab('en');e=trOne(k)}}if(e!==null)r=m[1]+e+m[3]}
  if(TR.mem.size>4000)TR.mem.clear();TR.mem.set(s,r);return r}

/* Teksten i vinduer og felter oversættes, lige efter den er sat ind, og før den bliver vist. Den danske tekst huskes, så man kan skifte tilbage. */
const trDa=new WeakMap();let trSeer=null;
function trNode(n){const v=n.nodeValue,o=trDa.get(n);if(o&&o.e===v)return;if(!/\S/.test(v))return;const e=tr(v);if(e!==v){trDa.set(n,{d:v,e});n.nodeValue=e}else if(o)trDa.delete(n)}
function trLabel(b){const v=b.getAttribute('aria-label');if(!v)return;const o=trDa.get(b);if(o&&o.e===v)return;const e=tr(v);if(e!==v){trDa.set(b,{d:v,e});b.setAttribute('aria-label',e)}}
function trTree(r){
  if(r.nodeType===3)return r.parentNode&&r.parentNode.closest&&r.parentNode.closest('[data-tr]')?0:trNode(r);if(r.nodeType!==1||r.tagName==='SCRIPT'||r.tagName==='STYLE'||r.closest('[data-tr]'))return;   // data-tr: teksten er oversat, før den blev sat ind
  const w=document.createTreeWalker(r,5,{acceptNode:n=>n.nodeType===1&&(/^(SCRIPT|STYLE|svg)$/.test(n.tagName)||n.hasAttribute('data-tr'))?2:1});
  for(let n=r;n;n=w.nextNode())n.nodeType===3?trNode(n):n.hasAttribute('aria-label')&&trLabel(n)}
/* den danske tekst sættes tilbage alle steder */
function trTilbage(){const w=document.createTreeWalker(document.body,5);for(let n=w.nextNode();n;n=w.nextNode()){const o=trDa.get(n);if(!o)continue;trDa.delete(n);if(n.nodeType===3){if(n.nodeValue===o.e)n.nodeValue=o.d}else if(n.getAttribute('aria-label')===o.e)n.setAttribute('aria-label',o.d)}}
function sprogSaet(v){
  if(trSeer){trSeer.disconnect();trSeer=null}
  if(SPROG!=='da')trTilbage();SPROG=v;document.documentElement.lang=v==='pt'?'pt-BR':v;document.documentElement.classList.toggle('lx',v!=='da'&&v!=='en');TR.mem.clear();if(v==='da')return;
  trTree(document.body);
  trSeer=new MutationObserver(l=>{for(const m of l){if(m.type==='characterData')trNode(m.target);else if(m.type==='attributes')trLabel(m.target);else m.addedNodes.forEach(trTree)}});
  trSeer.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['aria-label']})}
/* henter et sprogs ordliste. Dansk og engelsk er der altid */
const sprogKlar=v=>v==='da'||v==='en'||!!ORD[v],sprogVej={};
const sprogHent=v=>sprogKlar(v)?Promise.resolve():sprogVej[v]=sprogVej[v]||new Promise((ok,no)=>{const s=document.createElement('script');s.src=`sprog_${v}.js`;s.onload=()=>ORD[v]?ok():no(Error(s.src));s.onerror=()=>{s.remove();no(Error(s.src))};document.head.append(s)}).catch(e=>{delete sprogVej[v];throw e});
/* skifter sprog. Er ordlisten her allerede, sker det med det samme, og ellers når den er hentet. Det sidste valg gælder */
let sprogNr=0;
function sprog(v){if(!SPROGE[v])v='en';const nr=++sprogNr;if(sprogKlar(v)){sprogSaet(v);return Promise.resolve(1)}return sprogHent(v).then(()=>{if(nr!==sprogNr)return 0;sprogSaet(v);return 1})}
/* ved start: kan ordlisten ikke hentes, står spillet på engelsk, til den kan */
const sprogStart=(v,n=0)=>sprog(v).catch(()=>{sprogSaet('en');if(n<20)setTimeout(()=>{if(sprogNu()===v&&SPROG!==v)sprogStart(v,n+1)},Math.min(60e3,4e3*(n+1)))});
/* det valgte sprog. Er der ikke valgt et, er det engelsk, uanset telefonens sprog, og dansk for den, der allerede har en helt. En browser, der styres af en prøve, står på dansk */
const harHelt=()=>Object.values(DB.heroes).some(h=>h&&!h.proeve),sprogGaet=()=>navigator.webdriver||harHelt()?'da':'en';
/* ved start. opt.sprogV siger, at sproget er spillerens eget. Udgaverne v256 til v282 gættede på telefonens sprog; er det gættet, og er der ingen helt endnu, bliver det engelsk */
function sprogFoerst(){const o=DB.opt;if(harHelt())o.sprogV=1;else if(!o.sprogV&&o.sprog)o.sprog='en';return sprogNu()}
const sprogNu=()=>SPROGE[DB.opt.sprog]?DB.opt.sprog:DB.opt.sprog=sprogGaet();
