/* DREADKNELL: gemte builds. Alt det, helten har på, og alle hans evner gemt under ét, så man kan skifte det hele med ét tryk. Reglerne ligger her, siden i menuen ligger i builds_ui.js.
   H.builds   de tre pladser. Hver er null eller et build (buildNu)
   H.buildN   den plads, man sidst har gemt i eller skiftet til
   En ting i et build kendes på i.bid. Tingen selv bliver, hvor den er, og kun navnet ligger i buildet. Derfor kan en ting godt høre til flere builds.
   erLaast (handel.js) siger ja til alt, der hører til et build, så det aldrig kan sælges, smadres, byttes eller ofres. Prøves af tools/t-builds.js */
const BUILDS={antal:3,fra:8};   // fra: det niveau, fanen kommer på for en ny helt
const builds=(h=H)=>{if(!Array.isArray(h.builds))h.builds=[];while(h.builds.length<BUILDS.antal)h.builds.push(null);return h.builds};
/* hører tingen til et build? De andre heltes builds tæller også med, for tingene fra den gamle fælles kiste kan være ført over fra en anden helt */
const iBuild=i=>!!(i&&i.bid)&&(H&&buildHar(H,i.bid)||Object.values(DB.heroes).some(h=>h!==H&&buildHar(h,i.bid)));
const buildHar=(h,bid,uden=-1)=>Array.isArray(h.builds)&&h.builds.some((b,n)=>b&&n!==uden&&Object.values(b.gear).some(r=>r.b===bid));
const nytBid=()=>Math.random().toString(36).slice(2,8)+Date.now().toString(36).slice(-4);
const buildSum=o=>Object.values(o).reduce((a,b)=>a+b,0);
/* det, helten bruger lige nu, som et build */
function buildNu(){const gear={};for(const k in H.gear){const i=H.gear[k];if(!i)continue;if(!i.bid)i.bid=nytBid();gear[k]={b:i.bid,n:iname(i)}}
  return{gear,sk:{...H.sk},slots:[...H.slots],mod:{...H.mod},beg:[...H.beg||[]],vej:H.vej||null,vejU:H.vejU??1,form:H.form||null,selv:H.selv?1:0,at:{...H.at}}}
function buildGem(n){if(!(n>=0&&n<BUILDS.antal))return false;builds()[n]=buildNu();H.buildN=n;return true}
function buildSlet(n){if(!builds()[n])return false;H.builds[n]=null;if(H.buildN===n)delete H.buildN;return true}
const buildTing=bid=>[...Object.values(H.gear),...H.bag].find(i=>i&&i.bid===bid)||null;
/* de ting, der hverken er på eller i tasken: [navn, sted] */
function buildMangler(b){const L=[];for(const r of Object.values(b.gear)){if(buildTing(r.b))continue;const er=i=>i&&i.bid===r.b;
  L.push([r.n,(H.kiste||[]).some(er)?'i kisten':(H.vaeg||[]).some(er)?'på våbenvæggen':Object.values(H.svende||{}).some(s=>Object.values(s.gear||{}).some(er))?'hos din svend':'væk'])}return L}
/* er helten præcis som buildet? En plads, der var tom, da man gemte, tæller kun, når helt er sat */
function buildEns(b,helt){const u=JSON.stringify,o=q=>u(Object.entries(q||{}).filter(x=>x[1]!==undefined).sort((x,y)=>x[0]<y[0]?-1:1)),n=buildNu();
  if(Object.keys(b.gear).some(k=>!n.gear[k]||n.gear[k].b!==b.gear[k].b)||helt&&Object.keys(n.gear).some(k=>!b.gear[k]))return false;
  return o(b.sk)===o(n.sk)&&o(b.mod)===o(n.mod)&&['slots','beg','vej','form','selv'].every(k=>u(b[k])===u(n[k]))&&(!n.vej||(b.vejU===0)===(n.vejU===0))&&(!b.selv||o(b.at)===o(n.at))}
/* hvorfor kan man ikke skifte lige nu? Tom, når man kan. Ude i verden må man ikke være i kamp, for så fik man et sæt friske evner midt i den. At gå en anden vej (niveau 30) sker kun i lejren. Guldet er betalt, da man valgte vejen, så det koster ikke igen */
function buildNej(b){const p=G.p;if(!p||p.dead)return'Ikke lige nu';if(p.form||p.vejU>0)return'Ikke, før din ultimative evne er slut';
  if(!G.safe&&G.area!=='bane'&&(!udenFjender()||G.boss&&G.boss.awake&&G.boss.hp>0||G.proev))return'Ikke midt i en kamp';
  if(!G.safe&&b.vej&&H.vej&&b.vej!==H.vej)return'Din vej skiftes i lejren';return udgBuild(b)?'Udgaver skiftes i lejren':''}
/* ville buildet skifte udgaven af en evne, som helten bruger nu? Det sker kun i lejren (udgSkift i veje.js). Evner, der kun er i det ene af de to, er frie */
function udgBuild(b){if(udgSkift())return false;const U=(sk,mod,beg,k)=>(sk[k.id]||0)<VALGRANG?null:(beg||[]).slice(0,begMax()).includes(k.id)?'begge':(mod||{})[k.id]??'';
  return C.sk.some(k=>{if(!k.valg)return false;const a=U(H.sk,H.mod,H.beg,k),n=U(b.sk,b.mod,b.beg,k);return a!==null&&a!==''&&n!==null&&a!==n})}
/* Evnerne: alle point, helten har i alt, bliver sat som i buildet, og resten ligger til at bruge. Vejens evne har ét point, der er gratis */
function buildEvner(b){const alle=CLS[H.cls].sk,fri=(sk,v)=>v&&sk[v]?1:0,T=buildSum(H.sk)+H.sp-fri(H.sk,H.vej),vej=b.vej&&vejeFor().some(v=>v.id===b.vej)&&H.lvl>=VEJT.vej?b.vej:H.vej||null,sk={};
  for(const id in b.sk){const k=alle.find(s=>s.id===id);if(k&&(!k.vej||id===vej))sk[id]=b.sk[id]}
  if(vej&&H.lvl>=VEJT.evne&&!sk[vej])sk[vej]=1;
  let brugt=buildSum(sk)-fri(sk,vej);while(brugt>T){const id=Object.keys(sk).reverse().find(id=>sk[id]>(id===vej?1:0)&&traeKanAf(id,sk));if(!id)break;sk[id]--;brugt--;if(!sk[id])delete sk[id]}
  H.vej=vej;H.sk=sk;H.sp=T-brugt;H.vejU=b.vejU;H.slots=[0,1,2].map(i=>sk[b.slots[i]]?b.slots[i]:null);H.mod={...b.mod};H.beg=b.beg.filter(id=>sk[id]);H.form=b.form&&harForm(b.form)?b.form:null;
  // egenskabspoint følger kun med, når man fordeler dem selv
  if(b.selv){const t=buildSum(H.at)+H.ap,r=t-buildSum(b.at);if(r>=0){H.selv=1;H.at={...b.at};H.ap=r}}else if(H.selv){H.selv=0;fordelOm();fordel()}}
/* Udstyret: tingene bytter plads med det, der er i tasken. En plads, der var tom i buildet, og en ting, der mangler, beholder det, helten har på. Derfor kommer der aldrig flere ting i tasken, end der var, og der er altid plads.
   helt: også de tomme pladser bliver tomme. Kun til fortryd, hvor det lige har passet */
function buildUdstyr(b,helt){const foer={...H.gear},ny={};for(const k in b.gear){const i=buildTing(b.gear[k].b);if(i&&egen(i)&&(k==='r2'?'r':k)===i.k)ny[k]=i}
  const paa=new Set(Object.values(ny)),ud=[];
  for(const k in foer){const i=foer[k];if(!i||paa.has(i))continue;const L=k[0]==='r'?[k,k==='r'?'r2':'r']:[k],fri=helt&&k!=='w'?null:L.find(q=>!ny[q]);if(fri){ny[fri]=i;paa.add(i)}else ud.push(i)}
  H.bag=H.bag.filter(i=>!paa.has(i));H.bag.push(...ud);H.gear=ny;return ny.w!==foer.w}
/* skifter alt på én gang. Svaret kan gives til buildTilbage */
function buildSkift(n){const b=builds()[n];if(!b||buildNej(b))return null;const r={b:buildNu(),n:H.buildN};buildPaa(b);H.buildN=n;return r}
function buildPaa(b,helt){buildEvner(b);const vaaben=buildUdstyr(b,helt);calc();if(G.svend)svOpdater();if(vaaben)GFX.drop(G.p);ev('wear')}
function buildTilbage(r){if(!r||buildNej(r.b))return false;buildPaa(r.b,1);if(r.n===undefined)delete H.buildN;else H.buildN=r.n;return true}
/* ---------- Brok ---------- */
/* Plusser må kun flyttes væk fra en ting i et build, når helten har den på, og den kun hører til det build, han bruger. Så arver den nye ting pladsen i buildet */
const plusLaast=i=>!!i&&(!!i.laas||iBuild(i)&&!(Object.values(H.gear).includes(i)&&H.buildN>=0&&!buildHar(H,i.bid,H.buildN)&&!Object.values(DB.heroes).some(h=>h!==H&&buildHar(h,i.bid))));
function buildArv(fra,til){const b=H.buildN>=0&&builds()[H.buildN];if(!b||!fra.bid)return;for(const k in b.gear)if(b.gear[k].b===fra.bid){if(!til.bid)til.bid=nytBid();b.gear[k]={b:til.bid,n:iname(til)}}}
/* ---------- Gemte helte ---------- */
/* kaldes af mend i save.js: alt, der ikke ligner et build, falder ud, så en ødelagt plads aldrig vælter helten */
function buildRens(h){const o=q=>q&&typeof q==='object'&&!Array.isArray(q);if(h.builds===undefined)return;const L=Array.isArray(h.builds)?h.builds:[],alle=CLS[h.cls].sk;
  h.builds=Array.from({length:BUILDS.antal},(_,n)=>{const b=L[n];if(!o(b)||!o(b.gear)||!o(b.sk)||!Array.isArray(b.slots))return null;
    for(const k in b.gear)if(!o(b.gear[k])||typeof b.gear[k].b!=='string')delete b.gear[k];else b.gear[k].n=String(b.gear[k].n||'');
    for(const id in b.sk)if(!alle.some(s=>s.id===id)||!(b.sk[id]>0))delete b.sk[id];else b.sk[id]=Math.min(RANK,Math.floor(b.sk[id])||1);
    traeFyld(b.sk,h.cls);b.slots=[0,1,2].map(i=>b.sk[b.slots[i]]?b.slots[i]:null);if(!o(b.mod))b.mod={};if(!Array.isArray(b.beg))b.beg=[];if(!o(b.at)||['str','dex','vit','ene'].some(k=>!Number.isFinite(b.at[k]))){b.at={...h.at};b.selv=0}return b});
  if(!h.builds[h.buildN])delete h.buildN}
