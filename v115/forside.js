/* DREADKNELL: forsiden. Den sidste helt sidder ved bålet i lejren med det, han har på, og Fortsæt er ét tryk.
   Tre sider i samme scene (FORS.side): 'front', 'helte' (dem alle på række ved bålet) og 'ny' (vælg klasse, skriv et navn, begynd). Indstillinger er spillets egen side (menu('opt')) uden de andre faner.
   Spillets navn på forsiden står i SPILNAVN i data.js. Heltene og deres id står i save.js. Navnet skrives i #skriv, som ligger øverst på skærmen, så telefonens tastatur aldrig dækker det.
   Prøves med tools/t-helte.js og node tools/forside.js 844 390 */
const FORS={side:'front',id:null,besked:'',sikker:0,kam:null,az:1,
  baal:{x:22,y:21},          // bålet, som alt på forsiden er stillet op om
  navne:['Ravn','Varg','Skygge','Torden','Bjarke','Sorte Ran','Embla','Hjalte','Ulfar','Sindre','Ravnild','Brage','Hedda','Halvdan','Signi','Grim','Tyra','Eldar','Rune','Svala','Kolga','Orm','Freki','Astrid','Hrafn','Ylving','Skjold','Vidar','Alva','Torne','Jernbid','Askild']};
let pickC='weaver',indst=0,skrivF=null;
const fRet=[Math.sin(FORS.az),-Math.cos(FORS.az)],fMod=[Math.cos(FORS.az),Math.sin(FORS.az)];   // mod højre på skærmen, og mod kameraet
const fSted=(h,k)=>({x:FORS.baal.x+fRet[0]*h+fMod[0]*k,y:FORS.baal.y+fRet[1]*h+fMod[1]*k});
const klasseNavn=h=>CLS[h.cls].n;
/* hvor langt helten er nået: det land, det næste kapitel ligger i */
function hvorLangt(h){if(h.intro)return AREAS.start.n;const q=h.q||{},i=STORY.findIndex(s=>!(q[s.id]&&q[s.id].s===3));if(i<0)return'Historien er klaret';for(let n=i;n>=0;n--)if(STORY[n].a!=='camp'&&AREAS[STORY[n].a])return AREAS[STORY[n].a].n;return AREAS.mark.n}
const gradNavn=h=>GRAD[h.grad]?GRAD[h.grad].n:h.intro?'':GRAD.blood.n;
const tilstand=h=>[h.navn?klasseNavn(h):'',`Niveau ${h.lvl}`+(h.mest&&h.mest.n?' ★'+h.mest.n:''),gradNavn(h),hvorLangt(h)].filter(Boolean);
const linjen=L=>L.map(s=>`<span>${s}</span>`).join('');

/* ---------- Scenen ---------- */
/* lejren, som den ser ud for den sidste helt, uden det, der står i vejen for billedet */
function scene(){G.p=null;G.buffs=[];calc();camp();const B=FORS.baal,naer=(o,r)=>dist(o,B)<r,foran=o=>o.m==='lyssnor'||(o.x-B.x)*fMod[0]+(o.y-B.y)*fMod[1]>.3&&naer(o,13);   // lejren vokser, og mellem kameraet og bålet skal der være fri udsigt
  G.props=G.props.filter(o=>o.m==='baalsted'||!naer(o,4.4)&&!foran(o));G.lamps=G.lamps.filter(o=>naer(o,.5)||!naer(o,4.4)&&!foran(o));
  G.npcs=G.npcs.filter(n=>!naer(n,7.5));G.pletter=[];G.way=dist(G.way||{x:99,y:99},B)<6?null:G.way;
  const s=fSted(-1.75,.35);G.props.push({m:'braende',s:.8,x:s.x-fRet[0]*.12,y:s.y-fRet[1]*.12,r:Math.atan2(fRet[0],fRet[1])+.12})}
/* en figur, der kun er til at se på */
function figurAf(h,x,y,a){const e=H,p0=G.p;H=h;try{player(x,y,a);const p=G.p;p.helt=h;p.pl=1;return p}finally{H=e;G.p=p0}}
const mod=()=>Math.atan2(fMod[1],fMod[0]);
function opstil(){
  const L=G.helte=[];if(FORS.side==='helte'){for(const{h}of FORS.liste)L.push(figurAf(h,0,0,mod()));G.p=L.find(p=>p.helt===H)||L[0]||figurAf(H,22,23,mod());raekke()}
  else if(FORS.side==='ny'){const s=fSted(-.9,1.5);G.p=figurAf(H,s.x,s.y,mod()-.12);L.push(G.p)}
  else{const s=fSted(-1.75,.35);G.p=figurAf(H,s.x,s.y,mod()-1.02);G.p.sid=1;L.push(G.p)}
  hentHelte()}
/* pladserne på rækken: figurerne står lige over deres navne på skærmen */
const RK={hv:3.55,k:2.1};
const spalter=()=>Math.min(PLADSER,FORS.liste.length+1),spalte=()=>Math.min(W<700?150:170,(W-24)/Math.max(spalter(),FORS.liste.length));
function raekke(){const n=Math.max(spalter(),FORS.liste.length),b=spalte()*RK.hv/HT;(G.helte||[]).forEach((p,i)=>{const q=(i-(n-1)/2)*b,s=fSted(q,RK.k-Math.abs(q)*.0);p.x=s.x;p.y=s.y;p.a=mod()-q*.05})}
/* kameraet for hver side. Det glider fra den ene til den anden, og på forsiden bevæger det sig langsomt hele tiden */
function forsideKam(dt){const b=W/HT,t=G.t,ro=calm?0:1;let m;
  if(FORS.side==='helte'){raekke();const s=fSted(0,RK.k);m={x:s.x,y:s.y,h:.72,hv:RK.hv,el:.17,az:FORS.az}}
  else if(FORS.side==='ny'){const hv=2.75,s=fSted(-.9-hv*b*.17,1.5);m={x:s.x,y:s.y,h:1,hv,el:.13,az:FORS.az+Math.sin(t*.2)*.025*ro}}
  else{const hv=3.5+Math.sin(t*.11)*.12*ro,s=fSted(-1.25-hv*b*.2,.2);m={x:s.x,y:s.y,h:1.02,hv,el:.2+Math.sin(t*.13)*.02*ro,az:FORS.az+Math.sin(t*.16)*.07*ro}}
  const K=FORS.kam;if(!K)return FORS.kam=m;const k=1-Math.exp(-dt*4.5);for(const i in m)K[i]+=(m[i]-K[i])*k;return K}
/* gløder, der stiger op fra bålet */
{const L=window.livTegn;window.livTegn=(X,t)=>{if(G.mode!=='title')return L&&L(X,t);if(calm)return;const B=FORS.baal;for(let i=0;i<26;i++){const s=i*7.31,l=(t*(.16+.05*Math.sin(s))+i*.137)%1,w=.25+l*1.5;X.part.add(B.x+Math.sin(s+t*.7+l*3)*w,.35+l*3.4,B.y+Math.cos(s*1.7+t*.6+l*2)*w,[1.5*(1-l),.55*(1-l),.14*(1-l)],.05*(1-l*.5))}}}
/* figurerne til dem, der står på siden, hentes efter hånden */
function hentHelte(){for(const p of G.helte||[]){const c=p.helt.cls;if(!HELT3D.har(c)||HELT3D.klar(c)||!HELT3D.valgt())continue;HELT3D.hent(c).then(()=>{if(G.mode!=='title')return;for(const q of G.helte||[])if(q.helt.cls===c)GFX.drop(q)},()=>{})}
  if(FORS.side==='ny')for(const c in CLS)if(HELT3D.har(c)&&HELT3D.valgt())HELT3D.hent(c).catch(()=>{})}

/* ---------- Siderne ---------- */
function vaelg(h){H=h;pickC=h.cls;G.buffs=[];calc()}
const proeve=c=>{const h=newHero(c);h.proeve=1;return h};
/* bruges af prøverne: klassens egen helt fra før v114, eller en ny */
function setClass(c){vaelg(DB.heroes[c]||proeve(c));if(G.mode==='title')opstil()}
function title(){indst=0;document.body.classList.remove('indst');FORS.side='front';FORS.besked='';FORS.kam=null;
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
const SIDER={
  front(){const har=!H.proeve;return`<div class="ftop"><h1 class="logo" data-tr>${SPILNAVN}</h1></div>
    ${har?`<div class="fhelt"><b data-tr>${esc(heltNavn())}</b><p>${linjen(tilstand(H))}</p></div>`:''}
    <div class="fvalg">${har?`<button class="btn" id="play" data-f="spil">Fortsæt</button><div><button class="btn alt" data-f="ny">Ny helt</button><button class="btn alt" data-f="helte">Mine helte</button></div>`:`<button class="btn" id="play" data-f="ny">Ny helt</button>`}<div><button class="btn alt" data-f="indst">Indstillinger</button>${har?'':'<button class="btn alt" data-f="flyt">Flyt helte</button>'}</div></div>${sprogValg()}`},
  helte(){const L=FORS.liste,b=spalte(),n=Math.max(spalter(),L.length),x=i=>`left:${(W/2+(i-(n-1)/2)*b).toFixed(1)}px;width:${(b-4).toFixed(1)}px`,s=FORS.sikker;
    return`${fHoved('Mine helte')}<div class="frk">${L.map(({id,h})=>h).map((h,i)=>`<button class="fpl${h===H?' on':''}" data-h="${esc(L[i].id)}" style="${x(i)}"><b data-tr>${esc(heltNavn(h))}</b><span>Niveau ${h.lvl}</span><span class="g ${h.grad||''}">${gradNavn(h)||'&nbsp;'}</span></button>`).join('')}${L.length<PLADSER?`<button class="fpl ny" data-f="ny" style="${x(L.length)}"><i>+</i><b>Ny helt</b></button>`:''}</div>
    <footer class="ff"><p class="fst">${FORS.besked?`<span class="bes">${FORS.besked}</span>`:linjen([H.navn?klasseNavn(H):'',hvorLangt(H)].filter(Boolean))}</p><div>${FORS.fortryd?'<button class="btn alt" data-f="fortryd">Fortryd</button>':''}<button class="btn alt" data-f="slet">${s?'Slet helt? Tryk igen':'Slet'}</button><button class="btn alt" data-f="omdoeb">${H.navn?'Skift navn':'Giv navn'}</button><button class="btn" data-f="spil">Fortsæt</button></div></footer>`},
  ny(){const c=CLS[H.cls],E=c.sk.filter(s=>s.use).slice(0,4);return`${fHoved('Ny helt')}<div class="fny"><h3>${c.n}</h3><p>${c.d}</p><ul class="fev">${E.map(s=>{const[h,f]=KNAP.maleri(s,s.ic);return`<li style="--f:${f}"><i>${h}</i><span>${s.n}</span></li>`}).join('')}</ul>
    <div class="fnavn"><button data-f="navn" class="nfelt" aria-label="Skriv navn"><small>Navn</small><b data-tr>${esc(H.navn)}</b></button><button data-f="tern" class="rund" aria-label="Foreslå et navn">${TERN}</button></div><button class="btn" data-f="begynd">Begynd</button></div>
    <button class="fpil v" data-f="forrige" aria-label="Forrige klasse">${PIL(-1)}</button><button class="fpil h" data-f="naeste" aria-label="Næste klasse">${PIL(1)}</button>
    <div class="fkl">${Object.keys(CLS).map(k=>`<button data-c="${k}" class="${k===H.cls?'on':''}" aria-label="${CLS[k].n}"><img src="helt_${HELT3D.FIG[k].id}_a.webp" alt=""></button>`).join('')}</div>`}};
function drawTitle(){const q=$('title');q.className='screen f-'+FORS.side;q.innerHTML=SIDER[FORS.side]()}
$('title').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;audio();const d=b.dataset;
  if(d.sprog){nytSprog(d.sprog);return drawTitle()}
  if(d.h){SFX.ui();if(H===DB.heroes[d.h])return FORS.sikker?(FORS.sikker=0,drawTitle()):0;FORS.besked='';FORS.fortryd=FORS.sikker=0;vaelg(DB.heroes[d.h]);G.p=G.helte.find(p=>p.helt===H)||G.p;return drawTitle()}
  if(d.c){SFX.ui();return tilNy(d.c)}
  const f=d.f;if(!f)return;if(f!=='slet')FORS.sikker=0;
  if(f==='spil'||f==='begynd'){SFX.lvl();return begin()}SFX.ui();if(f!=='fortryd'&&f!=='slet')FORS.fortryd=0,FORS.besked='';
  if(f==='front')title();else if(f==='helte')tilHelte();else if(f==='ny')tilNy();
  else if(f==='indst')aabnIndst();else if(f==='flyt')aabnFlyt('ind');
  else if(f==='forrige'||f==='naeste'){const K=Object.keys(CLS);tilNy(K[(K.indexOf(H.cls)+(f==='naeste'?1:K.length-1))%K.length])}
  else if(f==='tern'){H.navn=forslag(H.navn);drawTitle()}
  else if(f==='navn')skriv(H.navn,n=>{H.navn=n;drawTitle()});
  else if(f==='omdoeb'){const h=H;skriv(h.navn||'',n=>{h.navn=n;h.sv=Date.now();gemDB();if(window.skySlet)skySlet();drawTitle()})}
  else if(f==='slet'){if(!FORS.sikker){FORS.sikker=1;return drawTitle()}
    if(!sletHelt(hid(H))){FORS.sikker=0;FORS.besked='Helten kunne ikke slettes';return drawTitle()}
    FORS.fortryd=1;if(Object.keys(DB.heroes).length){tilHelte();FORS.besked='Helten er slettet';drawTitle()}else{title();FORS.fortryd=0;$('title').querySelector('.fvalg').insertAdjacentHTML('beforeend','<div><button class="btn alt" data-f="fortryd">Fortryd sletningen</button></div>')}}
  else if(f==='fortryd'){FORS.fortryd=0;FORS.besked='';if(hentSlettet())tilHelte();else drawTitle()}});
/* i gang: en ny helt begynder i stormen, og en, man har, står i lejren */
function begin(){const fresh=!!H.proeve||!DB.heroes[hid(H)];if(H.proeve){delete H.proeve;H.id=nyId()}
  FORS.side='front';DB.last=hid(H);pickC=H.cls;G.p=null;G.helte=null;G.mode='load';stock=[];if(window.onBegin&&window.onBegin(fresh))return;go(fresh?'kloster':'camp',0)}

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
