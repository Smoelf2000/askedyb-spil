/* Sprog. Spillet er skrevet på dansk, og det engelske lægges udenpå, når teksten vises.
   Ordlisten ligger i en.js som linjer med "dansk|engelsk". {0} og {1} står for noget, der skifter, og oversættes for sig.
   Nye tekster skrives på dansk i koden og får en linje i en.js. tools/t-sprog.js siger, hvad der mangler. */
let SPROG='da';
const MISS=new Set();
const TR={ready:0,ex:new Map(),low:new Map(),pat:[],mem:new Map()};
const trNorm=s=>s.replace(/[\u00a0\u202f]/g,' ');
function trLoad(){
  if(TR.ready)return;TR.ready=1;
  for(const l of ENTXT.split('\n')){
    const i=l.indexOf('|');if(i<1)continue;
    const da=l.slice(0,i),en=l.slice(i+1);
    if(/\{\d\}/.test(da)){
      const ord=[];const re=da.replace(/[.*+?^$()|[\]\\]/g,'\\$&').replace(/\{(\d)\}/g,(m,n)=>{ord.push(+n);return'(.+?)'});
      TR.pat.push({re:new RegExp('^'+re+'$','s'),en,ord,w:da.replace(/\{\d\}/g,'').length})}
    else{TR.ex.set(da,en);const k=da.toLowerCase();if(!TR.low.has(k))TR.low.set(k,en)}}
  TR.pat.sort((a,b)=>b.w-a.w);
  // navne på ting, der sættes sammen af dele
  TR.rn=new Map();RNA.forEach((a,i)=>RNB.forEach((b,j)=>TR.rn.set(a+b,ENRNA[i]+ENRNB[j])));
  TR.pre=new Map(),TR.suf=new Map();Object.keys(AFF).forEach((k,i)=>{TR.pre.set(AFF[k][0],ENAFF[i][0]);TR.suf.set(AFF[k][1],ENAFF[i][1])});
  GQ.forEach(q=>{for(const k in GEMS)TR.rn.set(q+' '+GEMS[k][0].toLowerCase(),TR.ex.get(q)+' '+TR.ex.get(GEMS[k][0]).toLowerCase())});
  TR.udv=new Map(Object.values(MODS).map(m=>m[0]).map(x=>[x,TR.ex.get(x)]));
  TR.set=new Map();for(const k in SETS)for(const d in SETS[k].p)TR.set.set(SETS[k].n+' '+SETS[k].p[d],ENSET[k][0]+' '+ENSET[k][1][d])}
// tal: 1.234 bliver 1,234 og 0,5 bliver 0.5
const trNum=s=>s.replace(/\d[\d.,]*\d|\d/g,m=>m.replace(/[.,]/g,c=>c==='.'?',':'.')).replace(/(\d) %/g,'$1%');
const trIsNum=s=>/^[^A-Za-zÆØÅæøåé]*$/.test(s)||/^x\d+$/.test(s);
function trItem(s){
  let m;if((m=/^(\S+) (\S+)$/.exec(s))&&ANFN.includes(m[1])&&TR.ex.has(m[2]))return m[1]+' '+TR.ex.get(m[2]);
  if(m=/^(.+) \+(\d+)$/.exec(s)){const a=trOne(m[1]);return a===null?null:a+' +'+m[2]}
  if(s.startsWith('Ældgammel ')){const a=trItem(s[10].toUpperCase()+s.slice(11))||trOne(s.slice(10));return a===null?null:'Ancient '+a}
  if(TR.rn.has(s))return TR.rn.get(s);if(TR.set.has(s))return TR.set.get(s);
  for(const[p,e]of TR.pre)if(s.startsWith(p+' ')){let r=s.slice(p.length+1),x='';for(const[q,f]of TR.suf)if(r.endsWith(' '+q)){x=' '+f;r=r.slice(0,-q.length-1);break}const b=trOne(r);if(b!==null)return e+' '+b+x}
  if(m=/^(\S+),? (.+)$/.exec(s)){const o=TR.udv.get(m[1]);if(o){const b=trOne(m[2]);if(b!==null)return o+(s[m[1].length]===','?', ':' ')+b}}
  return null}
function trOne(s){
  if(trIsNum(s))return trNum(s);
  let e=TR.ex.get(s);if(e!==undefined)return e;
  e=TR.low.get(s.toLowerCase());if(e!==undefined){const c=s[0];return c===c.toLowerCase()&&c!==c.toUpperCase()?e[0].toLowerCase()+e.slice(1):c!==c.toLowerCase()?e[0].toUpperCase()+e.slice(1):e}
  e=trItem(s);if(e!==null)return e;
  let m;if(m=/^([+−-]?[\d.,]+)( ?)(.+)$/s.exec(s)){const u=m[3],b=TR.ex.get(u);if(b!==undefined)return trNum(m[1])+(b[0]==='%'?'':m[2])+b}
  for(const p of TR.pat){m=p.re.exec(s);if(!m)continue;const v=[];let ok=1;for(let i=0;i<p.ord.length&&ok;i++){const a=trOne(m[i+1]);if(a===null)ok=0;else v[p.ord[i]]=a}
    if(ok)return p.en.replace(/\{(\d)\}/g,(x,n)=>v[+n])}
  if(s.length>1&&s.endsWith(':')){e=trOne(s.slice(0,-1));if(e!==null)return e+':'}
  // flere sætninger efter hinanden: det længste stykke, der kendes, tages først
  const slut=[];for(const x of s.matchAll(/[.!?]"? |: (?=")/g))slut.push(x.index+x[0].length);
  for(const i of slut.reverse()){const a=TR.ex.get(s.slice(0,i-1));if(a===undefined)continue;const b=trOne(s.slice(i));if(b!==null)return a+' '+b}
  // den første sætning kan have et tal i sig ("12 ting."), og et navn kan have et komma ("Vægteren, der aldrig fik fri, Vindeby")
  if(slut.length){const i=slut[slut.length-1],a=trOne(s.slice(0,i-1)),b=a===null?null:trOne(s.slice(i));if(b!==null)return a+' '+b}
  for(let i=s.lastIndexOf(', ');i>0;i=s.lastIndexOf(', ',i-1)){const a=TR.ex.get(s.slice(0,i));if(a===undefined)continue;const b=trOne(s.slice(i+2));if(b!==null)return a+', '+b}
  // flere linjer, og opremsninger
  for(const[sep,ud]of[['\n','\n'],[' · ',' · '],[', ',', '],[' og ',' and '],['. ','. '],['! ','! ']]){if(!s.includes(sep))continue;
    const d=s.split(sep).map((x,i,a)=>{if(!x)return'';let r=trOne(x);if(r===null&&i<a.length-1&&/^[.!] $/.test(sep)){r=trOne(x+sep[0]);if(r!==null)r=r.slice(0,-1)}return r});if(!d.includes(null))return d.join(ud)}
  return null}
function tr(s){
  if(SPROG==='da'||s==null)return s;s=String(s);
  let r=TR.mem.get(s);if(r!==undefined)return r;
  trLoad();const m=/^(\s*)([\s\S]*?)(\s*)$/.exec(s),k=trNorm(m[2]);r=s;
  if(k){const e=trOne(k);if(e===null)MISS.add(k);else r=m[1]+e+m[3]}
  if(TR.mem.size>4000)TR.mem.clear();TR.mem.set(s,r);return r}

/* Teksten i vinduer og felter oversættes, lige efter den er sat ind, og før den bliver vist. Den danske tekst huskes, så man kan skifte tilbage. */
const trDa=new WeakMap();let trSeer=null;
function trNode(n){const v=n.nodeValue,o=trDa.get(n);if(o&&o.e===v)return;if(!/\S/.test(v))return;const e=tr(v);if(e!==v){trDa.set(n,{d:v,e});n.nodeValue=e}else if(o)trDa.delete(n)}
function trLabel(b){const v=b.getAttribute('aria-label');if(!v)return;const o=trDa.get(b);if(o&&o.e===v)return;const e=tr(v);if(e!==v){trDa.set(b,{d:v,e});b.setAttribute('aria-label',e)}}
function trTree(r){
  if(r.nodeType===3)return r.parentNode&&r.parentNode.closest&&r.parentNode.closest('[data-tr]')?0:trNode(r);if(r.nodeType!==1||r.tagName==='SCRIPT'||r.tagName==='STYLE'||r.closest('[data-tr]'))return;   // data-tr: teksten er oversat, før den blev sat ind
  const w=document.createTreeWalker(r,5,{acceptNode:n=>n.nodeType===1&&(/^(SCRIPT|STYLE|svg)$/.test(n.tagName)||n.hasAttribute('data-tr'))?2:1});
  for(let n=r;n;n=w.nextNode())n.nodeType===3?trNode(n):n.hasAttribute('aria-label')&&trLabel(n)}
function sprog(v){
  SPROG=v==='en'?'en':'da';document.documentElement.lang=SPROG;TR.mem.clear();
  if(trSeer){trSeer.disconnect();trSeer=null}
  if(SPROG==='da'){const w=document.createTreeWalker(document.body,5);for(let n=w.nextNode();n;n=w.nextNode()){const o=trDa.get(n);if(!o)continue;trDa.delete(n);if(n.nodeType===3){if(n.nodeValue===o.e)n.nodeValue=o.d}else if(n.getAttribute('aria-label')===o.e)n.setAttribute('aria-label',o.d)}return}
  trTree(document.body);
  trSeer=new MutationObserver(l=>{for(const m of l){if(m.type==='characterData')trNode(m.target);else if(m.type==='attributes')trLabel(m.target);else m.addedNodes.forEach(trTree)}});
  trSeer.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['aria-label']})}
