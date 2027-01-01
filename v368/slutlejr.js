/* DREADKNELL: lejren efter slutningen. Når det sidste valg i historien er truffet, viser byen, hvad helten blev for dem: mild, haard eller blandet.
   Dommen er den samme som i slutfilmen (vMild og VREG i valg.js). Det er kun stemning: priser, boder, fund og gaver er de samme, uanset hvad man har valgt.
   mild      lys foran alle huse, flere lyskæder, tre nye folk, to børn mere, og om aftenen samles man om bålet til dansemusik
   haard     mørke faner, færre lyskæder, tre vagter, ingen musik om aftenen. Folk træder et skridt til side, og børnene holder op med at lege, når man er tæt på
   blandet   lidt af begge dele
   Folk nævner de fem store valg (VALGSAGT). Hver person siger en ting om et valg én gang (H.slutS), højst SLUTL.tur for hvert besøg. STEMORD er deres almindelige hilsner bagefter.
   Hele filen kan tages ud af index.html, uden at andet går i stykker. Prøves i tools/t-slutlejr.js. */
const SLUTL={tur:2,hilsen:.5,vig:{naer:1.9,skridt:.7,fart:1.5},barn:5.5,dug:.68,
  nye:{mild:['Tilde','Jesper','Kirstine'],haard:['Asmund','Tyge','Ingvar'],blandet:['Tilde','Asmund']},
  kaeder:[[21.4,28.6,.12],[25.4,18.2,.2],[22.4,34.4,.1]],faner:[[19.2,18.2],[26.4,18.4],[24.6,28.2],[17,27.8]],
  ord:{mild:'Der er lys i hvert eneste vindue, og nogen har sat en ekstra stol frem.',haard:'De har hængt mørke faner op. Ingen siger, at det er for din skyld.',blandet:'Der er lys i nogle af vinduerne. I de andre er gardinet trukket for.'}};
const SLUTFOLK={
  Tilde:{look:'witch',tint:[.5,.36,.2,.8],sted:[20.4,25.6,-1.2],sub:'Lige kommet til',ord:['Vi hørte, at man kan sove her. Så vi gik hele natten.','Jeg har fået et vindue. Et helt vindue.']},
  Jesper:{look:'cult',tint:[.24,.4,.3,.8],sted:[25.2,23.6,2.6],sub:'Lige kommet til',ord:['Kan du danse? Nej, heller ikke jeg. Kom.','Jeg synger med på det hele. Jeg kan bare ikke ordene.']},
  Kirstine:{look:'witch',tint:[.26,.3,.52,.8],sted:[16.8,23.2,.2],sub:'Lige kommet til',ord:['Min søn vil vise dig sit træsværd. Sig, at det er godt.','Jeg solgte alt og gik herhen. Jeg fortryder ikke.']},
  Asmund:{look:'knight',tint:[.2,.21,.25,.85],sted:[21.2,17.8,-1.57],vagt:1,sub:'Vagt',ord:['Ingen ballade på min vagt. Heller ikke din. Undskyld.','Alt er roligt. Det bliver det, når du går forbi.']},
  Tyge:{look:'knight',tint:[.2,.21,.25,.85],sted:[16.6,21.8,0],vagt:1,sub:'Vagt',ord:['Jeg står her, så de andre kan sove. De bad om det, da du kom hjem.','Vi hilser på dig. Det er en ordre.']},
  Ingvar:{look:'knight',tint:[.2,.21,.25,.85],sted:[26.8,22.8,Math.PI],vagt:1,sub:'Vagt',ord:['Fanerne er mørke nu. Det var folks eget valg.','Jeg ved, hvad du gjorde. Derfor står jeg ret.']}};
const SLUTBOERN=[{n:'Mikkel',x:23.6,y:27.4,tint:[.3,.42,.2,.8],look:'cult'},{n:'Else',x:19.6,y:23.6,tint:[.52,.3,.38,.8],look:'witch'}];
const VALGSAGT={
  m4:{fred:{esben:'Morvar fik lov at sove. Det er mere, end han gav os. Det var pænt af dig.'},kraft:{esben:'Du bærer noget af Morvar nu. Vi mærkede det, før du nåede porten.'}},
  m8:{brok:{tove:'Brok fortalte mig om sin bror. Det var dig, der sagde det til ham. Det skulle siges.',torkil:'Brok synger i smedjen. Han synger ikke godt. Men det er din skyld, og jeg takker.'},
    moerke:{tove:'Brok spurgte, og du svarede ikke. Jeg så det på ham. Jeg så det også på dig.',torkil:'Der er noget, du ikke har sagt til Brok. Kul ryger, når det bliver gemt for længe.'}},
  m9:{ring:{edda:'Du ringede, og Stemmen sover. Jeg holder øje med rebet, når du er ude.',gerda:'Da du ringede med klokken, holdt børnene op med at græde om natten. Jeg lytter stadig efter dem.'},
    knus:{edda:'Du knuste knebelen. Der er ingen, der svarer mig mere. Jeg vænner mig til det.',gerda:'Klokken kommer aldrig til at ringe igen. Så må vi selv holde styr på tiden.'}},
  h6:{hav:{ylva:'Du gav havet en hel krone tilbage. Af guld. Jeg sov dårligt den nat.',maren:'Kronen ligger på bunden, hvor den hører til. Mine folk sover. Tak.'},
    krone:{ylva:'Den krone, du beholdt. Nej, jeg vil ikke købe den. Ikke for noget.',maren:'Havet gør, som du siger. Sig noget pænt til det en gang imellem.'}},
  i6:{fortael:{frej:'Er det rigtigt, at du fortalte den en historie? Var jeg med?',iver:'Du satte dig og fortalte mørket en historie. Det havde ingen af os turdet.'},
    tavshed:{frej:'De siger, at du bare tav, til den gik. Jeg kunne ikke have holdt min mund.',iver:'Du sagde ingenting, og den lukkede øjet. Sådan gør man også med ulve.'}}};
const STEMORD={
  mild:{edda:'Jeg kan høre folk le igen. Det begyndte med dig.',brok:'Kom ind i varmen. Smedjen er altid åben for dig.',tove:'Jeg har hængt buen op. Kun for i aften.',ylva:'Folk er glade. Glade folk køber mere. Bliv endelig ved.',gerda:'Der er altid en skål til dig. Den største.',karla:'Børnene leger, at de er dig. De slås om det.'},
  haard:{edda:'De bliver stille, når du kommer. Jeg kan høre det bedre end dem.',brok:'Du gjorde det, der skulle gøres. Jeg spørger ikke om mere.',tove:'Folk sover trygt, fordi du er her. De låser også døren. Af samme grund.',ylva:'Prisen er den samme for dig. Selvfølgelig er den det.',gerda:'Sæt dig endelig. De andre var alligevel ved at gå.',karla:'Børnene leger ikke ved porten, når du er hjemme. Det går over.'},
  blandet:{edda:'Nogle af dem takker dig. Andre tier. Begge dele er ærligt.',brok:'Du har gjort godt, og du har gjort ondt. Det har jeg også.',tove:'De taler om dig ved bålet. De bliver ikke enige.',ylva:'Halvdelen vil give dig hånden. Den anden halvdel holder på pungen.',gerda:'Der er en plads til dig. Sid, hvor du vil. De vænner sig til det.',karla:'Nogle af børnene vinker til dig. De andre kigger først på deres mor.'}};
/* '' før slutningen, ellers mild, haard eller blandet */
const slutStemning=()=>{if(!H||H.laan||G&&G.area!=='camp'||!(H.ch||{})[STORY[STORY.length-1].id]||!byHar(5)||typeof rolig==='function'&&rolig())return'';const n=vMild();return n>=VREG.mildt?'mild':n<=VREG.haardt?'haard':'blandet'};
const slutId=n=>n.id==='landsby'?(n.n||'').toLowerCase():n.id;

/* ---------- Det, folk siger ---------- */
function valgSagt(n){const id=slutId(n),S=H.slutS||{};for(const k in VALGSAGT){const s=(VALGSAGT[k][(H.ch||{})[k]]||{})[id];if(s&&!S[id+':'+k]&&kanSiges(n,s))return[k,s]}return null}
const hilsenSl=hilsen;hilsen=function(n){const m=G.stemning;if(!m||H.sidst&&H.sidst.af.length<3||typeof huskOrd==='function'&&(G.husket||0)<HUSKT.tur&&huskOrd(n.id,n))return hilsenSl(n);
  const o=(G.slutN||0)<SLUTL.tur&&valgSagt(n);if(o){(H.slutS=H.slutS||{})[slutId(n)+':'+o[0]]=1;G.slutN=(G.slutN||0)+1;persist();return n.sidst=o[1]}
  const s=STEMORD[m][slutId(n)];return s&&s!==n.sidst&&R()<SLUTL.hilsen&&kanSiges(n,s)?n.sidst=s:hilsenSl(n)};
/* alt, der skal have en stemme: [person, linje] */
const slutLinjer=()=>{const N_={gerda:'Gerda',esben:'Esben',torkil:'Torkil',maren:'Maren',iver:'Iver',karla:'Karla',frej:'Frej'},L=[];for(const V of Object.values(VALGSAGT))for(const O of Object.values(V))for(const k in O)L.push([N_[k]||k,O[k]]);for(const O of Object.values(STEMORD))for(const k in O)L.push([N_[k]||k,O[k]]);for(const n in SLUTFOLK)for(const s of SLUTFOLK[n].ord)L.push([n,s]);return L};

/* ---------- Det, man ser. Stederne er i tegningens tal, for det hele stilles op under 'build' ---------- */
function slutStil(m){const P=(k,x,y,o={})=>G.props.push({m:k,x,y,r:0,...o}),lys=(x,y,r,i)=>G.lights.push({x,y,r,i,c:'warm'}),fri=(x,y)=>open(x,y)&&!G.npcs.some(n=>dist(n,{x,y})<1.1)&&!G.pletter.some(q=>dist(q,{x,y})<1.1),
    plads=(x,y)=>{let b=null,l=9;for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++){const q={x:x+i*.6,y:y+j*.6},d=dist(q,{x,y});if(d<l&&fri(q.x,q.y)){l=d;b=q}}return b};
  const huse=G.props.filter(o=>/^hus_/.test(o.m));huse.forEach((h,i)=>{if(m==='mild'||m==='blandet'&&i%2)lys(h.x+Math.sin(h.r||0)*2.2,h.y+Math.cos(h.r||0)*2.2,5.2,m==='mild'?1.15:.8)});
  if(m!=='haard')for(const[x,y,r]of SLUTL.kaeder.slice(0,m==='mild'?3:1)){P('lyssnor',x,y,{r});lys(x,y,4.5,.8)}
  else{G.props=G.props.filter(o=>o.m!=='lyssnor');for(const l of G.lights)if(l.c!=='cold')l.i*=SLUTL.dug}
  if(m!=='mild'){G.props.filter(o=>o.m==='fane'||o.m==='porttaarn').forEach((o,i)=>{if(m==='haard'||i%2)o.m+='_m'});if(m==='haard')for(const[x,y]of SLUTL.faner)P('fane_m',x,y)}
  for(const k of SLUTL.nye[m]){const F=SLUTFOLK[k],q=plads(F.sted[0],F.sted[1]);if(!q)continue;const n=npcAt('landsby',q.x,q.y,'enc',F.sub);Object.assign(n,{n:k,look:F.look,tint:F.tint,a:F.sted[2],ord:F.ord,fast:F.vagt,vagtS:F.vagt});n.enc=()=>tale(k,'landsby',n.sidst=pick(F.ord.filter(s=>s!==n.sidst)),1)}
  if(m==='mild')for(const F of SLUTBOERN){const q=plads(F.x,F.y);if(!q)continue;const n=npcAt('landsby',q.x,q.y,'enc','Leger');Object.assign(n,{n:F.n,look:F.look,tint:F.tint,sc:.62,barn:1,jag:0,ord:BARNORD.slice(1),pause:rnd(1,3)});n.enc=()=>tale(F.n,'landsby',pick(BARNORD.slice(1)),1)}}
/* er folk lidt bange, træder de et skridt til side, når man går lige forbi, og går tilbage igen */
function slutVig(n,d){const p=G.p,V=SLUTL.vig,l=dist(n,p);if(!n.rund||n.vej||n.siger||samNuMed(n)||G.use===n&&p.mv<.1)return;
  if(!n.vig){if(l<V.naer&&p.mv>.3)n.vig={x:n.x,y:n.y,a:Math.atan2(n.y-p.y,n.x-p.x)};else return}
  const o=n.vig,vaek=l<V.naer+1.6,til=vaek?{x:o.x+Math.cos(o.a)*V.skridt,y:o.y+Math.sin(o.a)*V.skridt}:o,dx=til.x-n.x,dy=til.y-n.y,g=Math.hypot(dx,dy),s=Math.min(g,V.fart*d);n.hvil=Math.max(n.hvil,1);
  if(g>.03&&open(n.x+dx/g*s,n.y+dy/g*s)){n.x+=dx/g*s;n.y+=dy/g*s;n.mv=.3}else if(!vaek)n.vig=null;if(vaek)hundDrej(n,Math.atan2(p.y-n.y,p.x-n.x),d)}
const barnSl=barnTik;barnTik=function(n,d){const p=G.p;if(G.stemning==='haard'&&dist(n,p)<SLUTL.barn){n.mv*=.8;n.sti=null;hundDrej(n,Math.atan2(p.y-n.y,p.x-n.x),d);return}return barnSl(n,d)};

HOOK.push((t,d)=>{if(!H||!G)return;if(t==='build'){G.stemning=slutStemning();G.slutN=0;if(G.stemning)slutStil(G.stemning);return}
  const m=G.stemning;if(!m||G.area!=='camp')return;
  if(t==='enter'){for(const n of G.npcs)if(n.vagtS)n.rund=false;if(m==='mild'&&lejrAften()&&!H.dag)samles();return}
  if(t!=='tick'||G.mode!=='play'||G.vagt)return;
  if(m==='haard')for(const n of G.npcs)if(n.hjem)slutVig(n,d);
  if(G.t>5&&H.slutSet!==m&&!tales.length&&!(typeof FILM!=='undefined'&&FILM)){H.slutSet=m;persist();tale('','',SLUTL.ord[m])}});
