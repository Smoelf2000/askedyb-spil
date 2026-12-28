/* DREADKNELL: ravnen, den daglige bonus. Første gang man er i lejren en ny dag, lander der en ravn på stativet ved bålet med en pose i næbbet. Et tryk, og posen er ens egen.
   Dag 1 til 6 er guld i faste trin, ens på alle niveauer. Dag 7 er en god ting, men kun når alle syv dage er taget i streg. Bagefter begynder det forfra.
   En glemt dag: den dags pose er tabt, og man rykker én dag tilbage for hver dag, man var væk. Så giver dag 7 kun en jævn ting. Er man helt tilbage på dag 1, begynder en ny, ren uge.
   DB.ravn  {d: dagens nummer, da den sidste pose blev taget, n: hvilken pose det var (1 til 7), glip: 1 når en dag er glemt i denne uge}. Én for hele spillet og ikke én pr. helt, ellers kunne guldet hentes fem gange. Guldet og tingen følger den helt, der tager posen.
            Den gemmes i samme skrivning som guldet, følger med i skyen (cloud.js), i koden til en anden telefon (flyt.js) og mellem to åbne sider (andenSide i save.js), hvor den nyeste altid vinder (ravnNyest)
   G.ravn   det, man ser: st 'ind' flyver ind, 'sid' venter, 'ud' flyver væk, 'vaek' er der ikke. ravn3d.js tegner den. Ingen vinduer, og posen bliver hængende, hvis tasken er fuld.
   Prøves i tools/t-ravn.js og node tools/ravn.js. Testknappen står i hop.js */
const RAVNE={sted:[20.92,22.4],guld:[50,100,150,250,400,600],   // faste beløb på dag 1 til 6, ens på alle niveauer. Det er undtagelsen fra reglen om gaveGuld
  god:{lv:1,proev:40},jaevn:{lv:-2},   // tingen på dag 7: niveau mod heltens, og hvor mange der ses på for at finde en, der er bedre end det, han har på
  ind:2.4,ud:2.6,fald:.55,vent:1.1,s:1.25,h:2.13};
const ravnRens=r=>r&&Number.isFinite(r.d)&&r.n>=1&&r.n<=7?{d:Math.floor(r.d),n:Math.floor(r.n),glip:r.glip?1:0}:null;
const ravnNyest=(a,b)=>{a=ravnRens(a);b=ravnRens(b);return!a?b:!b||a.d>b.d||a.d===b.d&&a.n>=b.n?a:b};
/* det, ravnen har med på dag nr. t. null: dagens pose er taget. tabt: så mange dage er glemt siden sidst */
let ravnNu=()=>dagensNr();   // prøverne og testknappen kan flytte dagen
function ravnTil(t=ravnNu(),r=ravnRens(DB.ravn)){if(!r)return{dag:t,n:1,glip:0,tabt:0};const g=t-r.d;if(g<1)return null;if(r.n>6)return{dag:t,n:1,glip:0,tabt:0};
  const n=Math.max(1,r.n+2-g);return{dag:t,n,glip:n>1&&(r.glip||g>1)?1:0,tabt:g-1}}
const ravnKan=()=>!!H&&!H.laan&&!rolig()&&(H.lvl>2||!!DB.ravn);
const ravnGuld=n=>RAVNE.guld[n-1];
/* dag 7. God: sjælden, helst bedre end det, helten har på. Kan ingen sjælden ting slå det, bliver det en del af et sæt. Aldrig en unik. Jævn: en magisk ting lidt under heltens niveau */
function ravnTing(glip){const lav=(lv,q)=>makeItem(H.lvl+lv,{q,k:pick(['w','h','a','g','b','m','r'])});if(glip)return lav(RAVNE.jaevn.lv,1);
  let b=null;for(const q of[2,3])for(let i=0;i<RAVNE.god.proev;i++){const x=lav(RAVNE.god.lv,q);if(!egen(x)||x.q>3)continue;if(rigtigGod(x))return x;if(!b||score(x)>score(b))b=x}return b}

/* ---------- Det, den siger om i dag og i morgen ---------- */
const ravnSnor=()=>{const r=ravnRens(DB.ravn);if(!r)return'Syv små poser hænger på snoren. Ravnen kommer med én om dagen.';
  if(r.n>6)return'Alle syv er hentet. I morgen begynder ravnen forfra med en ny pose.';
  if(r.n===6)return r.glip?'I morgen er det dag 7. Du sprang en dag over, så ravnen har kun en jævn ting med.':'I morgen er det dag 7, og så har ravnen noget godt med til dig.';
  return`Dag ${r.n} af 7 er hentet. I morgen er posen større.`};
/* posen tages. Alt gemmes først, og det, man ser, kommer bagefter */
function ravnTag(){const o=G.ravn;if(!o)return;if(o.st==='ind')return;if(o.st!=='sid')return tale('','',ravnSnor(),1);
  persist();if(G.mode!=='play'||G.ravn!==o)return;   // en anden åben side eller telefon kan have taget den (andenSide)
  let q=ravnTil(o.q.dag);if(!q){ravnVaek(o);return tale('','',ravnSnor(),1)}
  let i=null,g=0;if(q.n>6){i=o.ting=o.ting||ravnTing(q.glip);if(!plads(i)){SFX.ui();return toast('Tasken er fuld','Ravnen venter, til du har plads')}H.bag.push(i)}else{g=ravnGuld(q.n);H.gold+=g}
  DB.ravn={d:q.dag,n:q.n,glip:q.glip};o.ting=null;ev('ravn',q.n);persist();
  o.st='slip';o.t=0;o.giv={i,g,n:q.n}}
function ravnVaek(o){o.st='ud';o.t=0;o.plet.sub='Ravnen kommer igen i morgen';ravnRaab(.9);SFX.vindstoed&&SFX.vindstoed()}
const ravnRaab=v=>{if(window.MUSIK&&MUSIK.plet)try{MUSIK.plet('krage',0,2.4*v)}catch(e){}};   // lyden er kun til pynt
/* posen rammer jorden: guldet vælter ud, eller tingen ligger der */
function ravnLand({i,g,n},o){const p={x:o.x+.35,y:o.y+.75};if(i){SFX.chest();SFX.rare(i.q);burst(p,26,[QC[i.q],'#ffe9b0'],2.6);ring(p.x,p.y,1.3,[1,.8,.4],0xffc060,.6,.7);toast(iname(i),'Den ligger i tasken',QC[i.q])}
  else{SFX.gold();burst(p,14+n*8,['#ffd75e','#fff0b0','#e8a030'],1.8+n*.25,60);ring(p.x,p.y,.7+n*.14,[1,.8,.4],0xffc060,.6,.6);toast('',`+${fmt(g)} guld`,'#ffd75e')}
  ravnPoser();if(window.GFX&&GFX.igen)GFX.igen()}

/* ---------- Stativet og snoren ----------
   De hentede poser er fyldte og gyldne, og resten er tomme. Den syvende er en lille kiste */
function ravnPoser(){const r=ravnRens(DB.ravn),q=G.ravn&&G.ravn.q,n=q?q.n-1:r?r.n:0;for(const p of G.props)if(p.rpose)p.m=p.rpose>6?n>6?'rkiste':'rkiste_tom':p.rpose<=n?'rpose':'rpose_tom'}
function ravnKom(q){const o=G.ravn;o.q=q;o.t=0;o.plet.sub=`Dag ${q.n} af 7`;ravnPoser();if(window.GFX&&GFX.igen)GFX.igen();
  if(o.set===q.dag){o.st='sid';return}o.st='ind';ravnSet=q.dag;ravnRaab(.7);
  if(!DB.ravn)later(RAVNE.ind+.3,()=>toast('En ravn ved bålet','Den har en pose med til dig','#ffd75e'),1);
  else if(q.tabt&&!q.sagt){q.sagt=1;later(RAVNE.ind+.3,()=>toast(q.n>1?q.tabt>1?`Du sprang ${q.tabt} dage over`:'Du sprang en dag over':'Ravnen er tilbage',q.n>1?`Ravnen er rykket tilbage til dag ${q.n}`:'Den begynder forfra på dag 1'),1)}}
let ravnSet=0;   // den dag, man sidst har set den lande. Går man ud og hjem igen, sidder den der bare
/* mærket over ravnen, og stedet til skærmens kant */
const ravnVenter=()=>{const o=G.area==='camp'&&H&&!H.laan&&G.ravn;return o&&o.st==='sid'?o:null};
{const f0=window.tegnOrd;window.tegnOrd=(X,f,W,HT)=>{const o=G.mode==='play'&&ravnVenter();if(o){o.bh=(o.bh||4.05)+((G.use===o.plet?5:4.05)-(o.bh||4.05))*.15;const[x,y]=GFX.project(o.x,o.y,o.bh);if(x>0&&y>0&&x<W&&y<HT)bannerF(X,x,y+Math.sin(G.t*2.4)*2*f,34*f,NYTM)}if(f0)f0(X,f,W,HT)}}
{const m0=lejrMaal;lejrMaal=function(){const L=m0(),o=ravnVenter();if(o)L.push([o,NYTM]);return L}}
FAG.plet_ravn=NYTM;
HOOK.push((t,d)=>{if(!H||H.laan||G.area!=='camp')return;
  if(t==='build'){G.ravn=null;if(!ravnKan()||!G.pletter)return;const[x,y]=RAVNE.sted,r=Math.PI/4,k=(y|0)*N+(x|0);
    // går telefonens ur tilbage, tæller i dag som taget, så ravnen kommer igen i morgen og ikke først om et år
    const nu=ravnNu();if(DB.ravn=ravnRens(DB.ravn)){if(DB.ravn.d>nu)DB.ravn.d=nu}else delete DB.ravn;
    G.props.push({m:'ravnstativ',x,y,r,s:RAVNE.s});if(G.g[k]===1)G.g[k]=2;G.lights.push({x,y,r:3.4,i:.85,c:'warm'});
    for(let i=1;i<8;i++){const u=(i-4)*.285,z=RAVNE.s;G.props.push({m:'rpose_tom',rpose:i,x:x+Math.cos(r)*u*z,y:y-Math.sin(r)*u*z,h:(1.36-.13*(1-(u/1.05)**2))*z,r,s:(.6+i*.05)*z})}
    plet('ravn',x,y,'Ravnens snor','Ravnen kommer igen i morgen',ravnTag,2,3.95);
    const o=G.ravn={x,y,st:'vaek',t:0,q:null,set:ravnSet,plet:G.pletter[G.pletter.length-1]};ravnPoser();return}
  const o=G.ravn;if(!o)return;
  if(t==='enter'){o.x=o.plet.x;o.y=o.plet.y;for(const p of G.props)if(p.rpose){const u=(p.rpose-4)*.285*RAVNE.s;p.x=o.x+Math.cos(p.r)*u;p.y=o.y-Math.sin(p.r)*u}return}   // lejrLuft har flyttet det hele ud på plads
  if(t!=='tick'||G.mode!=='play')return;o.t+=d;
  if(o.st==='vaek'){if(o.t<RAVNE.vent)return;o.t=0;const q=ravnTil();if(q)ravnKom(q)}
  else if(o.st==='ind'){if(o.t>=RAVNE.ind){o.st='sid';o.t=0}}
  else if(o.st==='slip'){if(o.giv&&o.t>=RAVNE.fald){const g=o.giv;o.giv=null;o.q=null;ravnLand(g,o)}if(o.t>1.5)ravnVaek(o)}
  else if(o.st==='ud'&&o.t>=RAVNE.ud){o.st='vaek';o.t=-20;o.q=null}});
