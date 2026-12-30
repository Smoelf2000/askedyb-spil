/* DREADKNELL: forsiden. Den sidste helt står på sin klasses eget sted (skue.js) med det, han har på, og Fortsæt er ét tryk.
   Tre sider i samme scene (FORS.side): 'front', 'helte' (kort med dem alle, og den valgte står stort) og 'ny' (vælg klasse, skriv et navn, begynd). Indstillinger er spillets egen side (menu('opt')) uden de andre faner.
   Spillets navn på forsiden står i SPILNAVN i data.js. Heltene og deres id står i save.js. Navnet skrives i #skriv, som ligger øverst på skærmen, så telefonens tastatur aldrig dækker det.
   Prøves med tools/t-helte.js og node tools/forside.js 844 390 */
const FORS={side:'front',id:null,besked:'',sikker:0,
  navne:['Ravn','Varg','Skygge','Torden','Bjarke','Sorte Ran','Embla','Hjalte','Ulfar','Sindre','Ravnild','Brage','Hedda','Halvdan','Signi','Grim','Tyra','Eldar','Rune','Svala','Kolga','Orm','Freki','Astrid','Hrafn','Ylving','Skjold','Vidar','Alva','Torne','Jernbid','Askild']};
/* udgavens nummer: mappen i appen (vN), og på Claude-linket det, tools/link.py skriver ind. Står nederst på forsiden og nederst under Spil */
const UDGAVE=window.UDGNR||(/\/v(\d+)[a-z]?\/$/.exec(document.baseURI)||[])[1]||'',udgTekst=()=>UDGAVE?'Udgave '+UDGAVE:'';
let pickC='weaver',indst=0,skrivF=null;
const klasseNavn=h=>CLS[h.cls].n;
/* hvor langt helten er nået: det land, det næste kapitel ligger i */
function hvorLangt(h){if(h.intro)return AREAS.start.n;const q=h.q||{},i=STORY.findIndex(s=>!(q[s.id]&&q[s.id].s===3));if(i<0)return'Historien er klaret';for(let n=i;n>=0;n--)if(STORY[n].a!=='camp'&&AREAS[STORY[n].a])return AREAS[STORY[n].a].n;return AREAS.mark.n}
const gradNavn=h=>GRAD[h.grad]?GRAD[h.grad].n:h.intro?'':GRAD.blood.n;
const tilstand=h=>[h.navn?klasseNavn(h):'',`Niveau ${h.lvl}`+(h.mest&&h.mest.n?' ★'+h.mest.n:''),gradNavn(h),hvorLangt(h)].filter(Boolean);
const linjen=L=>L.map(s=>`<span>${s}</span>`).join('');

/* ---------- Scenen ---------- */
/* lejren gøres klar bag forsiden, så dens folk og ting kan hentes imens */
function scene(){G.p=null;G.buffs=[];calc();camp()}
/* en figur, der kun er til at se på */
function figurAf(h,x,y,a){const e=H,p0=G.p;H=h;try{player(x,y,a);const p=G.p;p.helt=h;p.pl=1;return p}finally{H=e;G.p=p0}}
/* viser den valgte helt. De andres steder og figurer hentes imens, så det går let at bladre */
function opstil(){G.p=figurAf(H,0,0,0);SKUE.vis(H);HELT3D.hent(H.cls).catch(()=>{});
  const L=FORS.side==='ny'?Object.keys(CLS):FORS.side==='helte'?FORS.liste.map(q=>q.h.cls):[];for(const c of new Set(L)){HELT3D.hent(c).catch(()=>{});SKUE.hent(c).catch(()=>{})}}
const spalter=()=>Math.min(PLADSER,FORS.liste.length+1),
  // det brede hak på iPhone 11 til 14 når ned til kortene. Kameraøen på de nyere gør ikke
  fkant=()=>{const v=parseFloat(getComputedStyle($('hud')).left)||0;return v>0&&v<45?v:22},spalte=()=>Math.min(108,(W/STOR-2*fkant())/Math.max(spalter(),FORS.liste.length));

/* ---------- Siderne ---------- */
function vaelg(h){H=h;pickC=h.cls;G.buffs=[];calc()}
const proeve=c=>{const h=newHero(c);h.proeve=1;return h};
/* bruges af prøverne: klassens egen helt fra før v114, eller en ny */
function setClass(c){vaelg(DB.heroes[c]||proeve(c));if(G.mode==='title')opstil()}
function title(){indst=0;document.body.classList.remove('indst');FORS.side='front';FORS.besked='';
  if(!DB.heroes[DB.last])DB.last=(helteListe()[0]||{}).id||null;vaelg(DB.heroes[DB.last]||proeve(pickC));
  scene();opstil();show('title');G.mode='title';music('title');drawTitle()}
/* skyen har bragt noget nyt, mens forsiden er fremme */
function forsideIgen(){if(G.mode!=='title'||skrivF||FORS.side==='ny')return;if(indst){if(!H.proeve&&DB.heroes[hid(H)]!==H||H.proeve&&DB.last)vaelg(DB.heroes[DB.last]||proeve(pickC));return}
  if(FORS.side==='helte')return tilHelte();title()}
function tilHelte(){FORS.side='helte';FORS.liste=helteListe();FORS.sikker=0;if(!FORS.liste.length)return title();
  // rækkefølgen er den samme, så længe siden er åben, så ingen flytter sig under fingeren
  vaelg(DB.heroes[DB.last]&&DB.heroes[DB.last]||FORS.liste[0].h);opstil();drawTitle()}
function tilNy(c){if(Object.keys(DB.heroes).length>=PLADSER){tilHelte();FORS.besked='Der er plads til otte helte. Slet en for at lave en ny.';return drawTitle()}
  FORS.side='ny';const navn=c&&H.proeve&&H.navn||forslag();c=c||ledig();vaelg(proeve(c));H.navn=navn;opstil();drawTitle()}
/* den første klasse, man ikke har prøvet endnu */
const ledig=()=>{const h=new Set(Object.values(DB.heroes).map(h=>h.cls));return Object.keys(CLS).find(c=>!h.has(c))||'weaver'};
const forslag=(nu='')=>{const brugt=new Set([nu,...Object.values(DB.heroes).map(h=>h.navn)]),L=FORS.navne.filter(n=>!brugt.has(n)&&n.length<=NAVNL);return L[Math.floor(Math.random()*L.length)]||'Ravn'};
const PIL=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d<0?'M15 4 7 12l8 8':'M9 4l8 8-8 8'}" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const TERN='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="8.3" cy="8.3" r="1.6" fill="currentColor"/><circle cx="15.7" cy="8.3" r="1.6" fill="currentColor"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/><circle cx="8.3" cy="15.7" r="1.6" fill="currentColor"/><circle cx="15.7" cy="15.7" r="1.6" fill="currentColor"/></svg>';
const fHoved=t=>`<header class="fh"><button data-f="front" class="rund" aria-label="Tilbage">${PIL(-1)}</button><h2>${t}</h2></header>`;
const ansigt=c=>`<img src="helt_${HELT3D.FIG[c].id}_a.webp" alt="">`;
const SIDER={
  front(){const har=!H.proeve;return`<h1 class="logo" data-tr>${SPILNAVN}</h1>
    <div class="fbund">${har?`<div class="fhelt"><b data-tr>${esc(heltNavn())}</b><p>${linjen(tilstand(H))}</p></div>`:''}
    <div class="fvalg">${har?`<button class="btn" id="play" data-f="spil">Fortsæt</button>`:`<button class="btn" id="play" data-f="ny">Ny helt</button>`}</div>
    <div class="fmenu">${har?'<button data-f="ny">Ny helt</button><button data-f="helte">Mine helte</button>':''}<button data-f="indst">Indstillinger</button>${har||!FORS.fortryd?'':'<button data-f="fortryd">Fortryd sletningen</button>'}</div>${window.koebForside?koebForside():''}</div>${UDGAVE?`<small class="udg">${udgTekst()}</small>`:''}${sprogKnap()}`},
  helte(){const L=FORS.liste,b=spalte();
    return`${fHoved('Mine helte')}<div class="fmin"><div class="fhelt"><b data-tr>${esc(heltNavn())}</b>${FORS.besked?`<p class="bes">${FORS.besked}</p>`:`<p>${linjen(tilstand(H))}</p>`}</div>
    <div class="fvalg"><button class="btn" data-f="spil">Fortsæt</button></div><div class="fmenu"><button data-f="omdoeb">${H.navn?'Skift navn':'Giv navn'}</button><button data-f="slet"${FORS.sikker?' class="fare"':''}>${FORS.sikker?'Slet helt? Tryk igen':'Slet'}</button>${FORS.fortryd?'<button data-f="fortryd">Fortryd</button>':''}</div></div>
    <div class="frk" style="--b:${(b-6).toFixed(1)}px">${L.map(({id,h})=>`<button class="fpl${h===H?' on':''}" data-h="${esc(id)}" aria-label="${esc(heltNavn(h))}">${ansigt(h.cls)}<b data-tr>${esc(heltNavn(h))}</b><span class="${h.grad||''}">Niveau ${h.lvl}</span></button>`).join('')}${L.length<PLADSER?'<button class="fpl ny" data-f="ny"><i>+</i><b>Ny helt</b></button>':''}</div>`},
  ny(){const c=CLS[H.cls],E=c.sk.filter(s=>s.use).slice(0,4);return`${fHoved('Ny helt')}<div class="fny"><h3>${c.n}</h3><p>${c.d}</p><ul class="fev">${E.map(s=>{const[h,f]=KNAP.maleri(s,s.ic);return`<li style="--f:${f}"><i>${h}</i><span>${s.n}</span></li>`}).join('')}</ul>
    <div class="fnavn"><button data-f="navn" class="nfelt" aria-label="Skriv navn"><small>Navn</small><b data-tr>${esc(H.navn)}</b></button><button data-f="tern" class="rund" aria-label="Foreslå et navn">${TERN}</button></div><button class="btn" data-f="begynd">Begynd</button></div>
    <button class="fpil v" data-f="forrige" aria-label="Forrige klasse">${PIL(-1)}</button><button class="fpil h" data-f="naeste" aria-label="Næste klasse">${PIL(1)}</button>
    <div class="fkl">${Object.keys(CLS).map(k=>`<button data-c="${k}" class="${k===H.cls?'on':''}" aria-label="${CLS[k].n}">${ansigt(k)}</button>`).join('')}</div>`}};
function drawTitle(){aleneSkift(H.cls);const q=$('title');q.className='screen f-'+FORS.side+' s-'+H.cls;q.innerHTML=SIDER[FORS.side]()}
$('title').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;audio();const d=b.dataset;
  if(d.h){SFX.ui();if(H===DB.heroes[d.h])return FORS.sikker?(FORS.sikker=0,drawTitle()):0;FORS.besked='';FORS.fortryd=FORS.sikker=0;vaelg(DB.heroes[d.h]);opstil();return drawTitle()}
  if(d.c){SFX.ui();return tilNy(d.c)}
  const f=d.f;if(!f)return;if(f!=='slet')FORS.sikker=0;
  if(f==='spil'||f==='begynd'){SFX.lvl();return begin()}SFX.ui();if(f!=='fortryd'&&f!=='slet')FORS.fortryd=0,FORS.besked='';
  if(f==='front')title();else if(f==='helte')tilHelte();else if(f==='ny')tilNy();
  else if(f==='indst')aabnIndst();else if(f==='sprog')sprogVindue('front');else if(f==='koeb')koebVindue('front');
  else if(f==='forrige'||f==='naeste'){const K=Object.keys(CLS);tilNy(K[(K.indexOf(H.cls)+(f==='naeste'?1:K.length-1))%K.length])}
  else if(f==='tern'){H.navn=forslag(H.navn);drawTitle()}
  else if(f==='navn')skriv(H.navn,n=>{H.navn=n;drawTitle()});
  else if(f==='omdoeb'){const h=H;skriv(h.navn||'',n=>{h.navn=n;h.sv=Date.now();gemDB();if(window.skySlet)skySlet();drawTitle()})}
  else if(f==='slet'){if(!FORS.sikker){FORS.sikker=1;return drawTitle()}
    if(!sletHelt(hid(H))){FORS.sikker=0;FORS.besked='Helten kunne ikke slettes';return drawTitle()}
    FORS.fortryd=1;if(Object.keys(DB.heroes).length){tilHelte();FORS.besked='Helten er slettet';drawTitle()}else{title();drawTitle()}}
  else if(f==='fortryd'){FORS.fortryd=0;FORS.besked='';if(hentSlettet())tilHelte();else drawTitle()}});
/* helten kan drejes med fingeren, og et tryk på ham får ham til at vise sit våben */
{let g=null;const q=$('title');q.addEventListener('pointerdown',e=>{if(e.target.closest('button')||indst)return;g={id:e.pointerId,x:gx(e),x0:gx(e),t:e.timeStamp};SKUE.greb.ned()});
  addEventListener('pointermove',e=>{if(!g||e.pointerId!==g.id)return;const x=gx(e);SKUE.greb.flyt(x-g.x,e.timeStamp-g.t);g.x=x;g.t=e.timeStamp});
  for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{if(!g||e.pointerId!==g.id)return;const s=g;g=null;SKUE.greb.op();if(n==='pointerup'&&Math.abs(gx(e)-s.x0)<8&&s.x0>W*.5&&G.mode==='title'){audio();if(SKUE.greb.tryk())SFX.swing()}})}
/* i gang: en ny helt begynder i stormen, og en, man har, står i lejren */
function begin(){const fresh=!!H.proeve||!DB.heroes[hid(H)];if(H.proeve){delete H.proeve;H.id=nyId()}
  FORS.side='front';SKUE.slut();aleneSkift(null);DB.last=hid(H);pickC=H.cls;G.p=null;G.mode='load';stock=[];if(window.onBegin&&window.onBegin(fresh))return;go(fresh?'kloster':'camp',0)}

/* ---------- Indstillinger fra forsiden ---------- */
function aabnIndst(){indst=1;document.body.classList.add('indst');menu('opt')}
document.addEventListener('click',e=>{if(!indst||!e.target.closest('#menu [data-do=close]'))return;e.stopPropagation();SFX.ui();title()},true);

/* ---------- Navnefeltet ---------- */
/* Feltet ligger uden for spillets egen side og altid øverst. Holdes telefonen lodret, er spillet drejet, men tastaturet er det ikke: så står feltet også ret op, lige til at skrive i */
function skriv(nu,faerdig){if(skrivF)return;const q=document.createElement('form');q.id='skriv';q.innerHTML=`<div><input type="text" value="${esc(nu)}" maxlength="${NAVNL*2}" aria-label="${tr('Heltens navn')}" autocomplete="off" autocorrect="off" autocapitalize="words" spellcheck="false" enterkeyhint="done"><button type="button" class="rund" aria-label="${tr('Foreslå et navn')}">${TERN}</button><button class="btn">${tr('Gem navn')}</button></div><p>${tr('Hvad hedder din helt?')}</p>`;
  document.documentElement.append(q);const f=q.querySelector('input'),vv=window.visualViewport;skrivF=q;
  const plads=()=>{if(vv)q.style.transform=`translate(${vv.offsetLeft}px,${vv.offsetTop}px)`;q.style.width=(vv?vv.width:innerWidth)+'px'};plads();
  const luk=gem=>{if(!skrivF)return;skrivF=null;const n=rensNavn(f.value);if(vv)for(const t of['resize','scroll'])vv.removeEventListener(t,plads);f.blur();q.remove();scrollTo(0,0);setTimeout(size,60);setTimeout(size,450);if(gem&&n)faerdig(n);else drawTitle()};
  if(vv)for(const t of['resize','scroll'])vv.addEventListener(t,plads);
  q.addEventListener('submit',e=>{e.preventDefault();luk(1)});q.addEventListener('click',e=>{if(e.target.closest('.rund')){f.value=forslag(f.value);f.focus()}else if(!e.target.closest('div'))luk(1)});
  for(const t of['keydown','keyup','pointerdown','touchstart','touchmove'])q.addEventListener(t,e=>{e.stopPropagation();if(t==='keydown'&&e.key==='Escape')luk(0)});
  f.addEventListener('input',e=>{if(e.isComposing)return;const v=rensNavn(f.value+'|').length?f.value:'';const r=[...v.replace(/[^\p{L}\p{M}\p{N} '’-]/gu,'')].slice(0,NAVNL).join('');if(r!==f.value)f.value=r});
  f.focus();f.setSelectionRange(0,f.value.length)}
addEventListener('resize',()=>{if(G.mode==='title'&&!indst&&!skrivF&&!$('title').hidden)setTimeout(drawTitle,0)});
/* Musikken på forsiden. I iPhone-appen er lyden tændt fra starten (boot i ui.js). En browser tillader kun lyd efter et tryk, så dér tænder det første tryk den, også et, der ikke rammer en knap. Prøves med node tools/forsidemusik.js */
for(const n of['pointerup','click'])document.addEventListener(n,()=>{if(G.mode==='title'&&!AC)audio()},true);
