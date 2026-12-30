/* DREADKNELL: hvad helten samler op af sig selv. Spilleren vælger under Menu, Spil, "Saml op", og DB.opt.saml husker det for alle helte: 0 eller intet er alt, 2 er gule og bedre, 3 er grønne og bedre. Tallet er den laveste sjældenhed, der samles op (QN i data.js). "Blå og bedre" (1) er taget ud igen, for der falder næsten intet hvidt.
   Målt med tools/loot.js: i hele historien falder der cirka 1 hvid, 37 blå, 210 gule, 50 grønne og 30 orange ting. Det er altså mest det gule, der fylder tasken, og derfor findes 3.
   Guld, eliksirer, ædelsten og runer samles altid op, og det gør alt, der er bedre end det, helten eller svenden har på, også uanset farven.
   En ting, der falder på helten selv (drop(G.p,...): gaver og belønninger, der ikke var plads til), er heltens egen og samles altid op. Det samme gælder begyndelsen (iStart), hvor det første våben ligger.
   Det, der bliver liggende, har et svagt navn tæt på, som er helt væk i kamp. Et tryk på navnet henter tingen. Der ligger højst SAML.hoejst ad gangen, så hverken skærmen eller telefonen bliver fyldt.
   Prøves med tools/t-opsaml.js og node tools/opsaml.js */
const SAML={valg:[[0,'Alt','Helten samler alting op.'],[2,'Gule og bedre','Almindeligt og blåt udstyr bliver liggende.'],[3,'Grønne og bedre','Kun sæt og legendariske ting samles op.']],
  navn:4.6,ro:11,hoejst:24,naer:6,finger:20};   // felter fra helten, hvor navnet ses, og hvor fjender skjuler det. naer: det, der ligger så tæt på, fjernes sidst. finger: halvt så højt er feltet, man kan trykke på
const samlFra=()=>{const v=DB.opt.saml;return v===2||v===3?v:0};
const samlJa=i=>!i||i.k==='gem'||i.q>=samlFra()||better(i)||svEneste(i)||medPlus(i)||active().some(q=>q.ev==='item'&&(!q.ok||q.ok(i)));   // en opgave, der tæller ting, man samler op, får dem altid
/* bliver tingen liggende? Svaret huskes et sekund, for det spørges der om i hvert billede */
const springOver=l=>{const v=samlFra();if(!v||!l.item||l.vil||iStart())return false;
  if(l.spV!==v||!(l.spT>G.t&&l.spT<=G.t+1)){l.spV=v;l.spT=G.t+1;l.sp=!samlJa(l.item)}return l.sp};
const samlKamp=()=>G.foes.some(e=>e.awake&&e.hp>0&&!e.passive&&!e.friend&&dist(e,G.p)<SAML.ro);
/* kommer på jorden igen og igen: de fjerneste og ældste forsvinder først */
function samlRyd(){const L=G.loot.filter(springOver);if(L.length<=SAML.hoejst)return;
  const naer=new Map(L.map(l=>[l,dist(l,G.p)<SAML.naer?1:0]));L.sort((a,b)=>naer.get(a)-naer.get(b)||b.t-a.t);const v=new Set(L.slice(0,L.length-SAML.hoejst));G.loot=G.loot.filter(l=>!v.has(l))}
HOOK.push(t=>{if(t==='tick'&&samlFra()&&G.p&&every('samlRyd',1))samlRyd()});

/* navnene. overlay() i ui.js giver sin egen navn(), så de aldrig lægger sig oven i noget andet. samlN er de felter, der kan trykkes på */
let samlN=[];
function samlNavne(navn,on,f){samlN=[];if(!samlFra()||G.mode!=='play'||G.p.dead||samlKamp())return;
  const L=G.loot.filter(l=>l.t>.4&&dist(l,G.p)<SAML.navn&&springOver(l)).sort((a,b)=>dist(a,G.p)-dist(b,G.p));
  for(const l of L){const[x,y]=GFX.project(l.x,l.y,.6);if(!on(x,y))continue;const n=iname(l.item),v=navn(n,x,y,13,l.c,.55,600);if(v!==null)samlN.push({l,x,y:v-4*f,b:Math.max(26*f,tr(n).length*3.6*f+8*f),h:SAML.finger*f})}}
/* et kort tryk på navnet: tingen flyver til helten, som guld gør. Sand, når trykket ramte noget */
function samlTryk(x,y){let b=null,m=1e9;for(const q of samlN)if(G.loot.includes(q.l)&&Math.abs(x-q.x)<q.b&&Math.abs(y-q.y)<q.h){const d=Math.hypot(x-q.x,y-q.y);if(d<m){m=d;b=q.l}}
  if(!b||G.mode!=='play')return false;if(!plads(b.item)){SFX.ui();toast('','Tasken er fuld');return true}b.vil=1;b.fly=1;return true}

/* menuen */
const optSaml=window.extraOpt;window.extraOpt=()=>{const v=samlFra();return`<div class="seg samlv" role="group" aria-label="Saml op"><span>Saml op</span>${SAML.valg.map(q=>`<button data-saml="${q[0]}" class="${v===q[0]?'on':''}" aria-pressed="${v===q[0]}">${q[1]}</button>`).join('')}</div><p class="hint saml">${SAML.valg.find(q=>q[0]===v)[2]}</p>${v?'<p class="hint saml">Tryk på navnet, hvis du vil have det alligevel. Guld, eliksirer, ædelsten og alt, der er bedre end dit eget, samles altid op.</p>':''}`+(optSaml?optSaml():'')};
const uiSaml=window.uiHook;window.uiHook=(b,d)=>{if(d.saml!==undefined){DB.opt.saml=+d.saml;SFX.ui();persist();draw();return true}return uiSaml?uiSaml(b,d):false};
