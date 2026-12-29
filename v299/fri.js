/* DREADKNELL: "Sidder du fast?" under Menu, Spil. Nødudgangen, der også virker, hvor portalen og "Rejs hjem" er lukket (en vågen boss) og i selve lejren.
   1. friStart() begynder en nedtælling på FRIT.tid sekunder. Spillet kører videre imens, og den lille linje til venstre på skærmen stopper den.
   2. Den kan ikke bruges i kamp: rammer helten nogen, eller bliver helten ramt eller parerer, stopper den. Det tæller ikke, når en følgesvend rammer, eller når nogen brænder af sig selv.
   3. Når tiden er gået, går turen til lejren uden vej tilbage. Intet går tabt, og portalens ventetid røres ikke.
   4. Stedet, hvor helten stod, da nedtællingen begyndte, gemmes i DB.fast (land, etage, felt, udgave og de nærmeste ting) og vises på samme side, så fejlen kan findes.
   5. "Rejs hjem til lejren" i samme menu bruger den samme nedtælling (rejsStart, friNu.rejs), men med en anden regel: den må gerne tælle i kamp, og den stopper, når helten bevæger sig mere end FRIT.skridt felter. En vågen boss lukker den stadig. Er der ro, når den er færdig, åbner den portalen, så man kan komme tilbage, og stedet gemmes ikke.
   Et nyt sted, døden eller en ny helt stopper den også. Prøves i tools/t-fri.js og node tools/fri.js */
const FRIT={tid:60,skridt:.5,husk:10,naer:2.5,baal:[21.6,24.6]};
let friNu=null;
const friKan=()=>!!H&&!H.laan&&!H.proeve&&!!G.p&&!G.p.dead&&!G.vagt&&G.mode!=='title';
const friTid=()=>friNu?Math.max(0,Math.ceil(friNu.t)):0;
function friStart(rejs=0){if(!friKan())return false;if(friNu&&friNu.rejs===rejs)return true;const p=G.p;friNu={h:H,p,a:G.area,f:G.f,x:p.x,y:p.y,t:FRIT.tid,rejs};return true}
const rejsKan=()=>friKan()&&!G.safe,rejsBoss=()=>toast('Du kan ikke rejse hjem nu','Ikke midt i en kamp mod en boss',HPORT.tx);
function rejsStart(){if(!rejsKan())return false;if(portBoss()){rejsBoss();return false}return friStart(1)}
function friStop(){friNu=null}
/* de nærmeste ting, tættest først, så man kan se, hvad helten sad fast i */
const friTing=o=>[...new Set(G.props.filter(q=>typeof q.m==='string'&&dist(q,o)<FRIT.naer).sort((a,b)=>dist(a,o)-dist(b,o)).map(q=>q.m))].slice(0,3);
function friHjem(){const o=friNu,r=n=>Math.round(n*10)/10;friNu=null;
  if(o.rejs){if(!portalKan()||portalNej(portStaar())||!portalUd())go('camp',0);return}
  DB.fast=[{a:o.a,f:o.f,x:r(o.x),y:r(o.y),v:typeof UDGAVE==='undefined'?'':UDGAVE,d:Date.now(),ved:friTing(o)},...(DB.fast||[])].slice(0,FRIT.husk);
  ankom=null;go('camp',0);toast('Du er fri igen','Stedet er gemt',HPORT.tx)}
HOOK.push((t,d)=>{if(!friNu)return;
  if(friNu.h!==H||friNu.p!==G.p||G.p.dead)return friStop();
  if(friNu.rejs){if(t!=='tick')return;
    if(portBoss()){friStop();rejsBoss();return}
    if(dist(friNu,G.p)>FRIT.skridt){friStop();toast('Du rejser ikke hjem alligevel','Stå stille, mens der tælles ned',HPORT.tx);return}}
  else if(t==='comboHit'||t==='hurt'||t==='parry'){friStop();toast('Nedtællingen er stoppet','Den kan ikke bruges i kamp',HPORT.tx);return}
  if(t==='tick'&&(friNu.t-=d)<=0)friHjem()});

/* I lejren kommer helten fri af sig selv: kan helten ikke gå til vejstenen fra det sted, turen endte (en ø, hvor broen ikke er bygget endnu), begynder helten ved bålet i stedet */
function lejrFri(){const f=luft(...FRIT.baal),k=o=>(o.y|0)*N+(o.x|0),S=new Set([k(f)]),til=k(G.p);
  for(const q of S){if(q===til)return false;for(const d of[1,-1,N,-N])if(G.g[q+d]===1)S.add(q+d)}
  G.p.x=G.start.x=f.x;G.p.y=G.start.y=f.y;return true}
HOOK.push(t=>{if(t==='enter'&&G.area==='camp'&&H&&G.p)lejrFri()});

/* ---------- Siden i menuen og den lille nedtælling ---------- */
const friListe=()=>(DB.fast||[]).filter(q=>AREAS[q.a]).map(q=>{const F=(AREAS[q.a].floors||[])[q.f];
  return`<li><b>${AREAS[q.a].n}</b>${F&&F.n&&F.n!==AREAS[q.a].n?` <span>${F.n}</span>`:''} <span data-tr>${esc([`${q.x} / ${q.y}`,q.v&&'v'+q.v,...(q.ved||[])].filter(Boolean).join(' · '))}</span></li>`}).join('');
const friSide=()=>{const L=friListe();return`<button class="link om" data-fane="spil">Tilbage</button><h3>Sidder du fast?</h3><p class="hint">Om 60 sekunder kommer helten hjem til lejren. Du mister intet, men du kommer ikke tilbage til samme sted.</p><p class="hint">Du må gerne bevæge dig imens. Bliver der kæmpet, stopper nedtællingen.</p>${friNu&&!friNu.rejs?'<button class="btn alt" data-do="fristop">Stop nedtællingen</button>':`<button class="btn" data-do="fri" ${friKan()?'':'disabled'}>Ja, hjælp mig fri</button>`}${L?`<h3>Her har du siddet fast</h3><p class="hint">Vis os listen, så kan vi rette fejlen.</p><ul class="fril">${L}</ul>`:''}`};
if(typeof KNAP!=='undefined'){
  const uiF=window.uiHook;window.uiHook=(b,d)=>{if(d.do==='fri'){SFX.ui();if(friStart())closeAll();return true}if(d.do==='fristop'){SFX.ui();friStop();draw();return true}return uiF?uiF(b,d):false};
  $('fri').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();audio();SFX.ui();friStop();last={}});
  const hudF=hud;hud=function(){hudF();set('fri',friNu?clock(friTid()):'',v=>{const b=$('fri');b.hidden=!v;b.firstChild.textContent=v?'Hjem om '+v:'';beskedPlads()});
    if(friNu||$('lines').children.length)set('friM',$('maal').offsetHeight+(document.body.classList.contains('hvor')?'h':''),beskedPlads)}}   // teksten om opgaven kan få en linje mere, mens der tælles
