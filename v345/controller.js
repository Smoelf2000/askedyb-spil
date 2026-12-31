/* DREADKNELL: controlleren. Uden en controller sker der intet her, og spillet ser ud og virker som altid.
   1. Kilden: i iPhone-appen læser appen selv controlleren (class Pad i Spil.swift) og kalder appPad(). I en browser bruges Gamepad API. Begge giver det samme: 16 knapper og fire akser i rækkefølgen fra "Standard Gamepad", y er positiv nedad.
   2. Første tryk på controlleren slår PAD.paa til (klassen padp på body): kampknapperne bliver til en lille række med knapsymboler, og pinden er væk. Rører man skærmen eller musen, er alt som før.
   3. I kamp går alt gennem de samme regler som fingre og tastatur: press, held, joy og G.sigt. Slagknappen er tasten j, så samtaler, hurtig tale (spol.js) og filmscener følger med af sig selv.
   4. I vinduer flytter en lysende ramme sig mellem alt, der kan trykkes på. Den finder selv knapperne på siden, så en ny side virker uden at stå her. Den skal bare være en .screen i SCR og lukke med .x eller Escape.
   Knapperne hedder efter, hvor de SIDDER (syd, ost, vest, nord), aldrig efter bogstavet, for det skifter fra mærke til mærke. Hvad en knap gør, står i PADH, og spillerens egne valg ligger i DB.opt.pad {k:{handling:knap}, byt, pinde, ryst, tegn}.
   Prøves med tools/t-controller.js, node tools/controller.js 852 393 og node tools/controllersider.js (når rammen alt på alle sider?) */
'use strict';
const PADR={doed:.2,roert:.35,tryk:.5,vej:.55,sigt:.35,foer:.36,igen:.1,luft:.25,rul:720,raad:2.5,raadMax:6,lyt:6};   // dødt felt i pindene, hvornår de tæller som rørt, en knap som trykket, pinden som et skridt i en menu og som et sigte. sekunder før et holdt skridt gentages, og imellem. ro efter et nyt vindue. rul i px pr. sekund
const PADN=['syd','ost','vest','nord','l1','r1','l2','r2','vis','menu','l3','r3','op','ned','ve','ho'];
/* handlingerne: navn, og den knap den er født med */
const PADH={hit:['Slå, tal og brug','syd'],dash:['Rul','ost'],s0:['Første evne','vest'],s1:['Anden evne','nord'],s2:['Tredje evne','r1'],s3:['Den ultimative evne','r2'],guard:['Forsvar','l2'],pot:['Eliksir','l1'],
  menu:['Menu','menu'],kort:['Kort','vis'],hjem:['Portal til lejren','op'],maal:['Skift opgave','ned'],tree:['Evner','ve'],gear:['Udstyr','ho']};
/* tegnene på knapperne. [tegn, farve] */
const PADT={xbox:{syd:['A','#7ed957'],ost:['B','#ff6b5e'],vest:['X','#5fb0ff'],nord:['Y','#ffd24a'],l1:['LB'],r1:['RB'],l2:['LT'],r2:['RT'],l3:['LS'],r3:['RS'],menu:['☰'],vis:['⧉']},
  nin:{syd:['B'],ost:['A'],vest:['Y'],nord:['X'],l1:['L'],r1:['R'],l2:['ZL'],r2:['ZR'],l3:['LS'],r3:['RS'],menu:['+'],vis:['−']},
  ps:{syd:['✕','#8fb8ff'],ost:['○','#ff7a78'],vest:['□','#f59ad8'],nord:['△','#6fe0b4'],l1:['L1'],r1:['R1'],l2:['L2'],r2:['R2'],l3:['L3'],r3:['R3'],menu:['☰'],vis:['⧉']}};
for(const k in PADT)Object.assign(PADT[k],{op:['▲'],ned:['▼'],ve:['◀'],ho:['▶']});
const PADTEGN={auto:'Automatisk',ps:'PlayStation',xbox:'Xbox',nin:'Nintendo'};
/* mærket ud fra det navn, controlleren selv giver. 8BitDo har Nintendos bogstaver på de fleste */
const padSlags=id=>/dual ?(shock|sense)|playstation|sony|054c|wireless controller/i.test(id)&&!/xbox/i.test(id)?'ps':/8bitdo.*(2c|ultimate 2|xbox)/i.test(id)?'xbox':/nintendo|switch|joy-?con|pro controller|057e|8bitdo|2dc8/i.test(id)?'nin':'xbox';
/* Apple kalder knapperne ved deres bogstav, også på en Nintendo, så dér er "A" den til højre. Andre browsere kalder dem ved deres plads */
const padAppleBrowser=()=>!!window.APP||/iPhone|iPad|Macintosh/.test(navigator.userAgent||'')&&!/Chrome|Firefox/.test(navigator.userAgent||'');
const padOrden=(b,byt)=>byt?[b[1],b[0],b[3],b[2],...b.slice(4)]:b;
const padO=()=>{const q=DB.opt.pad;return q&&typeof q==='object'?q:DB.opt.pad={}};
const padKnap=h=>{const k=(padO().k||{})[h];return PADN.includes(k)?k:PADH[h][1]};
/* læg handlingen på en ny knap. Den, der havde knappen, får den gamle, så ingenting nogensinde mangler en knap */
function padLaeg(h,knap){if(!PADH[h]||!PADN.includes(knap))return;const o=padO(),k=o.k=o.k||{},foer=padKnap(h),anden=Object.keys(PADH).find(x=>x!==h&&padKnap(x)===knap);k[h]=knap;if(anden)k[anden]=foer;for(const x in k)if(!PADH[x]||k[x]===PADH[x][1])delete k[x]}
/* pinden uden det døde felt i midten, og fuldt udslag før kanten */
const padPind=(x,y)=>{const l=Math.hypot(x,y);if(!(l>PADR.doed))return[0,0,0];const m=Math.min(1,(l-PADR.doed)/(.92-PADR.doed));return[x/l*m,y/l*m,m]};
/* retningen på skærmen som en retning i verden, som i pegMove (ui.js) */
const padVinkel=(x,y)=>Math.atan2(y*1.25-x,x+y*1.25);
/* hvor langt der er fra kassen a til kassen q i retningen (dx,dy). 1e9: den ligger ikke dén vej. sam: de ligger i det samme felt, der ruller. vid: den må ligge mere på skrå */
function padVaegt(a,q,sam,dx,dy,vid){const ax=(a.left+a.right)/2,ay=(a.top+a.bottom)/2,x=(q.left+q.right)/2,y=(q.top+q.bottom)/2,frem=dx?(x-ax)*dx:(y-ay)*dy;if(frem<4)return 1e9;
  const hul=Math.max(0,dx?(dx>0?q.left-a.right:a.left-q.right):(dy>0?q.top-a.bottom:a.top-q.bottom)),
    skaev=dx?Math.max(0,q.top-a.bottom,a.top-q.bottom):Math.max(0,q.left-a.right,a.left-q.right),midt=dx?Math.abs(y-ay):Math.abs(x-ax);
  if(skaev>0&&skaev>(vid?frem*2.5+60:hul*4+60))return 1e9;return hul+skaev*2.6+midt*.22+frem*.12+(sam?0:24)}
/* den nærmeste i retningen. L er [{q,sam}]. Er der intet lige for, må den gå mere på skrå */
function padNaeste(a,L,dx,dy,vid){let b=null,bd=1e9;for(const o of L){const d=padVaegt(o.a||a,o.q,o.sam,dx,dy,vid);if(d<bd){bd=d;b=o}}return b||vid?b:padNaeste(a,L,dx,dy,1)}
/* vejene mellem alle knapper på siden: ud[i][retning] er nummeret på den næste, -1 er ingen. L er [{q, qk: hvor den ligger set udefra, k: feltet den ruller i, vandret: false, når ◀ og ▶ bruges til noget andet}].
   Den nærmeste kan altid skygge for en anden, så den aldrig kan nås. Derfor får hver, der mangler, den vej ind, der koster mindst og ikke tager den sidste vej fra nogen */
const PADV=[[0,1],[1,0],[0,-1],[-1,0]];
function padVeje(L){const n=L.length,fra=i=>L.map((o,j)=>o.k===L[i].k?{j,q:o.q,a:L[i].q,sam:true}:{j,q:o.qk,a:L[i].qk,sam:false}).filter(o=>o.j!==i),
    maa=(i,r)=>!(PADV[r][0]&&L[i].vandret===false),F=L.map((_,i)=>fra(i)),N=L.map((o,i)=>PADV.map(([x,y],r)=>{const b=maa(i,r)&&padNaeste(o.q,F[i],x,y);return b?b.j:-1}));
  const naaet=fra=>{const S_=new Set([fra]);for(const i of S_)for(const j of N[i])if(j>=0)S_.add(j);return S_};
  const laas=new Set();for(let rod=0;rod<n;rod++)for(let gang=0;gang<n;gang++){const S_=naaet(rod);if(S_.size>=n)break;const ind=Array(n).fill(0);for(const i of S_)new Set(N[i]).forEach(j=>{if(j>=0)ind[j]++});
    let b=null,bd=1e9;for(const i of S_)PADV.forEach(([x,y],r)=>{if(!maa(i,r)||laas.has(i*4+r)||N[i][r]>=0&&ind[N[i][r]]<2)return;for(const o of F[i])if(!S_.has(o.j)){const d=padVaegt(o.sam?L[i].q:L[i].qk,o.q,o.sam,x,y,1);if(d<bd){bd=d;b=[i,r,o.j]}}});
    if(!b)break;N[b[0]][b[1]]=b[2];laas.add(b[0]*4+b[1])}
  return N}

window.PAD=(()=>{
  const app=!!(window.APP&&window.APP.pad);
  let nuT=0,paa=0,nu=null,navn='',kendt=0,web=0,nr=null,laas=null,klar=0;       // nu: {b,a} fra kilden
  const latch=new Array(16).fill(0);let foer={},P={},L=[0,0,0],R_=[0,0,0],vaekT=0,skrev=0;
  const slags=()=>{const t=padO().tegn;return PADT[t]?t:padSlags(navn)};
  const glyf=(k,c='')=>{const[t,f]=PADT[slags()][k]||['?'];return`<kbd class="pk k-${/^(syd|ost|vest|nord)$/.test(k)?'r':k.length===2&&/^[lr]/.test(k)?'s':'d'}${c}" data-tr${f?` style="--pf:${f}"`:''}>${t}</kbd>`};
  const glyfH=(h,c)=>glyf(padKnap(h),c);

  /* ---------- Kilden ---------- */
  function fundet(id){const ny=!nu;navn=String(id||'Controller').replace(/\s*(extended )?gamepad.*$/i,'').replace(/\s*\((standard|vendor).*$/i,'').trim()||'Controller';kendt=1;if(!ny)return;padO().set=1;vaagen();if(klar)toast('Controlleren er klar','','#9fd0ff')}
  function vaek(){if(!nu)return;nu=null;latch.fill(0);const var_=paa;slipAlt();saet(0);if(laas){laas.release().catch(()=>{});laas=null}
    // midt i spillet står verden stille, til man er klar igen (pause.js)
    if(var_&&klar){toast('Controlleren er koblet fra','Du kan styre på skærmen imens','#ffb37a');if(G.mode==='play'&&!G.safe)PAUSE.stop()}
    if(!$('menu').hidden&&optFane==='ctrl')draw()}
  /* appen: null, når den er væk, ellers {id,b,a}. Et tryk mellem to billeder må ikke gå tabt */
  window.appPad=s=>{if(!s||!s.b)return vaek();fundet(s.id);nu={b:s.b,a:s.a||[0,0,0,0],r:!!s.r};for(let i=0;i<16;i++)if(s.b[i]>PADR.tryk)latch[i]=1};
  function hent(){if(app||!web||typeof navigator.getGamepads!=='function')return;let q=null;try{const G_=[...navigator.getGamepads()].filter(g=>g&&g.connected&&g.buttons.length>=8);q=G_.find(g=>g.buttons.some(b=>b.pressed))||G_.find(g=>g.index===nr)||G_[0]}catch(e){}
    if(!q){if(nu)vaek();return}nr=q.index;if(!nu)fundet(q.id);nu={b:Array.from({length:16},(_,i)=>q.buttons[i]?Math.max(q.buttons[i].value,q.buttons[i].pressed?1:0):0),a:[0,1,2,3].map(i=>q.axes[i]||0),r:!!q.vibrationActuator,g:q}}
  if(!app&&typeof addEventListener==='function'){addEventListener('gamepadconnected',()=>{web=1});addEventListener('gamepaddisconnected',()=>hent())}
  /* skærmen må ikke slukke, fordi ingen rører den. Appen gør det selv */
  function vaagen(){if(app||laas||!navigator.wakeLock||document.hidden)return;navigator.wakeLock.request('screen').then(l=>{laas=l;l.addEventListener('release',()=>{laas=null})}).catch(()=>{})}
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&nu)vaagen()});

  /* ---------- Til og fra ---------- */
  function saet(v){v=v?1:0;if(paa===v)return;paa=v;document.body.classList.toggle('padp',!!v);maerker();last={};if(typeof kortUr!=='undefined')kortUr=0;if(!v){f=null;ring(null);raad(null)}if(tip)placeTip()}
  /* et rigtigt tryk på skærmen eller med musen: så er det dem, der bestemmer */
  addEventListener('pointerdown',e=>{if(e.isTrusted&&paa){slipAlt();saet(0)}},true);
  /* resten af spillet hører et tryk som en tast: hvilen (spar.js), roen (pause.js) og rådene */
  const tast=(k,op,hvor)=>(hvor||document.body).dispatchEvent(new KeyboardEvent(op?'keyup':'keydown',{key:k,bubbles:true,cancelable:true}));
  function liv(t){if(t-vaekT<.4&&t>=vaekT)return false;vaekT=t;const sov=SPAR.hviler;tast('F13');tast('F13',1);return sov}

  /* ---------- Knapsymbolerne på kampknapperne ---------- */
  const HUD={bHit:'hit',s0:'s0',s1:'s1',s2:'s2',s3:'s3',bDash:'dash',bGuard:'guard',bPot:'pot'};
  function maerk(id){const b=$(id);if(!b||!HUD[id])return;const g=b.querySelector('.pk');if(g)g.remove();if(paa)b.insertAdjacentHTML('beforeend',glyfH(HUD[id],' pkh'))}
  const maerker=()=>{for(const id in HUD)maerk(id)};
  const saetK=KNAP.saet;KNAP.saet=function(id,...x){saetK(id,...x);if(paa)maerk(id)};
  const pindK=STYR.tegnPind;STYR.tegnPind=function(){if(paa&&!STYR.aaben)return;return pindK()};

  /* ---------- Kampen ---------- */
  let jNed=0,sigt=null;const tryk={};      // sigt: {k, g}: en evne, man holder og sigter med
  const jTast=op=>{if(op){if(jNed){jNed=0;tast('j',1)}}else if(!jNed){jNed=1;tast('j')}};
  const knapEl=h=>$(Object.keys(HUD).find(i=>HUD[i]===h));
  function slipAlt(){jTast(1);for(const h in tryk){if(tryk[h]&&/^s\d$/.test(h))held[h]=0;const e=knapEl(h);if(e)e.classList.remove('on');delete tryk[h]}if(sigt){sigt=null;G.sigt=null}if(skrev&&joy.id===null)joy.dx=joy.dy=0;skrev=0}
  const kanSigte=h=>/^s[0-2]$/.test(h)&&!G.safe&&!!G.p&&(!!G.p.form||canAim(SK(H.slots[+h[1]])));
  const sigteG=h=>({a:padVinkel(R_[0],R_[1]),f:clamp(R_[2],.1,1),k:G.p.form?{...G.p.form.F.ev[+h[1]],use:'proj'}:SK(H.slots[+h[1]])});
  const peger=()=>paa&&R_[2]>PADR.sigt&&G.mode==='play'?padVinkel(R_[0],R_[1]):null;
  function ned(h){tryk[h]=1;const e=knapEl(h);if(e&&!(tomEvne(h)))e.classList.add('on');
    if(h==='hit')return jTast();if(h==='menu')return $('port').click();if(h==='kort')return G.area==='bane'?baneFok():lkAabn();
    if(h==='hjem'){const b=$('hjemB');if(G.area==='bane')baneFok();else if(!b.hidden)b.click();return}
    if(h==='maal'){if(!$('maal').hidden)$('maal').click();return}if(h==='gear'||h==='tree'){if(!H.laan&&faneKan(h)){audio();SFX.ui();menu(h)}return}
    if(tomEvne(h))return;if(h==='dash'&&!$('fri').hidden)$('fri').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true}));
    if(kanSigte(h)&&R_[2]>PADR.sigt){sigt={k:h};G.sigt=sigteG(h);return}press(h)}
  function op(h){delete tryk[h];const e=knapEl(h);if(e)e.classList.remove('on');if(h==='hit')return jTast(1);
    if(sigt&&sigt.k===h){const g=G.sigt;sigt=null;G.sigt=null;if(g&&G.mode==='play')press(h,g);else if(G.mode==='play')huskTryk(h);return}if(/^s\d$/.test(h))held[h]=0}
  function kamp(){
    if(joy.id===null){if(L[2]>0){joy.dx=L[0];joy.dy=L[1];skrev=1}else if(skrev){joy.dx=joy.dy=0;skrev=0}}
    for(const h in PADH){const k=padKnap(h);if(P[k]&&!foer[k])ned(h);else if(!P[k]&&tryk[h])op(h);if(rod()||samNu||FILM)return}
    for(const h of['s0','s1','s2'])if(tryk[h]&&!sigt&&R_[2]>PADR.sigt&&held[h]&&kanSigte(h)){held[h]=0;glem(h);sigt={k:h}}
    if(sigt){if(!kanSigte(sigt.k)){sigt=null;G.sigt=null}else if(R_[2]>PADR.sigt)G.sigt=sigteG(sigt.k)}}
  /* højre pind bestemmer, hvem slag og evner går efter. Er der ingen, slår helten den vej */
  const pegK=pegerMod;pegerMod=function(){const a=peger();return a===null?pegK():a};
  const atK=attack;attack=function(){const a=peger(),p=G.p;if(a!==null&&!(p.cd>0||p.spin>0||p.dash>0||p.guard>0||p.ulT>0||p.dead))p.a=a;return atK()};

  /* ---------- Vinduerne: rammen ---------- */
  let f=null,fk=null,fq=null,rodF=null,sideF='',aabnet=0,ur=0,vejF='',gang=0,baneN=0,lytter=null,greb=0;
  const VALG='button,input[type=range],input[type=checkbox],select';
  function rod(){if(skrivF)return skrivF;if(!$('mat').hidden)return $('mat');for(const s of SCR){const e=$(s);if(e&&!e.hidden&&s!=='mat')return e}return baneN&&!$('bane').hidden?$('bane'):null}
  const rul=e=>{for(let n=e.parentElement;n&&n!==document.body;n=n.parentElement){const s=getComputedStyle(n);if(/auto|scroll/.test(s.overflowY)&&n.scrollHeight>n.clientHeight+2||/auto|scroll/.test(s.overflowX)&&n.scrollWidth>n.clientWidth+2)return n}return null};
  /* .none er en tom plads i tasken */
  const kan=e=>!e.disabled&&!e.matches('.none')&&e.offsetWidth>0&&e.offsetHeight>0&&(s=>s.visibility!=='hidden'&&s.pointerEvents!=='none')(getComputedStyle(e));
  const felter=r=>[...r.querySelectorAll(VALG)].filter(kan);
  const noegle=e=>[e.tagName,JSON.stringify(e.dataset),e.id,Object.keys(e.dataset).length||e.id?'':e.className.replace(/\b(on|sel|valgt|act)\b/g,'').trim()].join('|');
  function foerste(r){const L_=felter(r),i=s=>L_.find(e=>e.matches(s)),krop=L_.filter(e=>!e.closest('nav,.faner,header')&&!e.matches('.x,.link,[data-build^=slet],[data-do=skram]'));
    if(r.id==='talk'&&r.classList.contains('ask')&&!r.querySelector('.help'))return L_[L_.length-1]||null;   // et spørgsmål begynder på nej, så et tryk for meget aldrig sletter noget
    return(r.id==='menu'&&tab==='gear'&&i('.it.sel'))||i('#play')||krop.find(e=>e.matches('.sel,.valgt,.nu'))||krop.find(e=>e.matches('.btn:not(.alt)'))||krop[0]||L_.find(e=>!e.matches('.x'))||L_[0]||null}
  function til(e){f=e||null;fk=f&&noegle(f);if(!f)return;fnr=felter(rodF).filter(x=>noegle(x)===fk).indexOf(f);
    for(let n=rul(f);n;n=rul(n)){const a=grect(f),b=grect(n),z=(b.bottom-b.top)/(n.offsetHeight||1)||1,m=16;
      if(n.scrollHeight>n.clientHeight+2){if(a.top<b.top+m)n.scrollTop-=(b.top+m-a.top)/z;else if(a.bottom>b.bottom-m)n.scrollTop+=Math.min(a.bottom-b.bottom+m,a.top-b.top-m)/z}
      if(n.scrollWidth>n.clientWidth+2){if(a.left<b.left+m)n.scrollLeft-=(b.left+m-a.left)/z;else if(a.right>b.right-m)n.scrollLeft+=(a.right-b.right+m)/z}
      if(n===rodF)break}}
  let fnr=0;
  /* siden kan være tegnet om: find den samme knap igen, ellers den, der nu sidder dér */
  function find(r){const side=r.id+'|'+(r.dataset&&r.dataset.side||'')+'|'+(r.id==='title'?FORS.side:'');
    if(r!==rodF||side!==sideF){const nyt=r!==rodF;rodF=r;sideF=side;if(nyt){aabnet=nuT;gang=0;raad(r)}til(foerste(r));return}
    if(f&&f.isConnected&&r.contains(f)&&kan(f)){fq=grect(f);return}
    const L_=felter(r),S_=L_.filter(e=>noegle(e)===fk);if(S_.length)return til(S_[Math.min(Math.max(fnr,0),S_.length-1)]);
    if(fq){const x=(fq.left+fq.right)/2,y=(fq.top+fq.bottom)/2;let b=null,bd=1e9;for(const e of L_){const q=grect(e),d=Math.hypot((q.left+q.right)/2-x,(q.top+q.bottom)/2-y)+(e.matches('.x')?200:0);if(d<bd){bd=d;b=e}}if(b)return til(b)}
    til(foerste(r))}
  /* en række, der bliver stående øverst, mens resten ruller under den */
  const klaeber=(e,k)=>{for(let n=e;n&&n!==k;n=n.parentElement)if(getComputedStyle(n).position==='sticky')return true;return false};
  function gaa(r,dx,dy){if(!dx&&!dy)return;if(!f)return til(foerste(r));
    if(dx&&f.type==='range'){const s=+f.step||.05;f.value=clamp(+f.value+dx*Math.max(s,(f.max-f.min)/20),+f.min,+f.max);f.dispatchEvent(new Event('input',{bubbles:true}));return}
    const s0=rul(f),L_=felter(r).map(e=>{const k=rul(e);let q=grect(e),qk=q;
      // vejene må ikke skifte, fordi et felt er rullet. Inde i feltet regnes der derfor fra dets top, og set udefra ligger knappen lige så langt nede i feltet, som den ligger i det hele indhold
      if(k&&!klaeber(e,k)){const b=grect(k),z=(b.bottom-b.top)/(k.offsetHeight||1)||1,sx=k.scrollLeft*z,sy=k.scrollTop*z,fx=Math.min(1,k.clientWidth/k.scrollWidth),fy=Math.min(1,k.clientHeight/k.scrollHeight),flyt=(x,y)=>({left:q.left+x,right:q.right+x,top:q.top+y,bottom:q.bottom+y});q=flyt(sx,sy);
        const x=(q.left+q.right)/2,y=(q.top+q.bottom)/2;qk=flyt(b.left+(x-b.left)*fx-x,b.top+(y-b.top)*fy-y)}
      return{e,q,qk,k,sam:k===s0,vandret:e.type!=='range'}}),i=L_.findIndex(o=>o.e===f),n=i<0?null:L_[padVeje(L_)[i][PADV.findIndex(v=>v[0]===dx&&v[1]===dy)]];
    // er der mere tekst, før den næste knap, ruller siden først
    if(dy&&s0&&(!n||!n.sam)&&s0.scrollHeight>s0.clientHeight+2){const y=s0.scrollTop;s0.scrollTop+=dy*90;if(Math.abs(s0.scrollTop-y)>1)return}
    if(n){til(n.e);SFX.ui()}}
  function vaelg(r){if(!f)return;if(f.type==='range')return;
    if(r.id==='bane'){f.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true}));if(!baneTil())baneN=0;return}
    // et tryk mere på den valgte ting tager den på
    if(r.id==='menu'&&tab==='gear'&&f.matches('.it.sel')){const b=r.querySelector('[data-do=wear]');if(b&&!b.disabled){b.click();return}}
    const land=f.dataset.vk!==undefined;f.click();if(land&&r.id==='way'){const b=r.querySelector('.vks:not([hidden]) .btn');if(b&&kan(b))til(b)}}
  /* tilbage: det, krydset, "Tilbage" eller "Nej" ville gøre */
  function tilbage(r){const q=s=>{const b=r.querySelector(s);if(!b||b.disabled)return false;b.click();return true};
    if(r===skrivF)return tast('Escape',0,r.querySelector('input'));if(r.id==='mat')return matLuk();if(r.id==='bane'){baneN=0;SFX.ui();return}
    if(r.id==='sprogv'||r.id==='koeb')return tast('Escape');if(r.id==='styring')return q('[data-styr=luk]');if(r.id==='end')return;
    if(r.id==='title')return q('[data-f=front]');if(r.id==='talk'){if(r.querySelector('.help'))return q('[data-i="0"]');if(samNu)return closeAll();const L_=r.querySelectorAll('[data-i]'),b=L_[L_.length-1];return b?b.click():closeAll()}
    if(r.id==='way'&&kvValgt&&!r.querySelector('.vks').hidden&&kvSe!==1&&r.querySelector('.vkm')){SFX.ui();const v=kvValgt;kvValgt=null;kvOpdater();const b=[...r.querySelectorAll('[data-vk]')].find(e=>e.dataset.vk===v);if(b)til(b);return}
    if(r.id==='menu'&&tab==='opt'&&q('.opts>[data-fane].link'))return;
    if(!q('.x'))back()}
  function fane(r,s,d){const L_=[...r.querySelectorAll(s)].filter(e=>kan(e)&&!e.matches('.x,.fuld'));if(L_.length<2)return false;const i=L_.findIndex(e=>e.matches('.on')),n=L_[(i+d+L_.length)%L_.length];n.click();return true}
  const baneTil=()=>G.area==='bane'&&!$('bane').hidden,baneFok=()=>{if(baneTil()){slipAlt();baneN=1;SFX.ui()}};
  /* rammen ligger over det valgte og følger med, når siden ruller */
  let rEl=null;function ring(e){if(!rEl){if(!e)return;rEl=document.createElement('div');rEl.id='padr';rEl.setAttribute('aria-hidden','true');document.body.append(rEl)}
    if(!e){rEl.hidden=true;return}let q=grect(e);const k=rul(e);if(k){const b=grect(k);q={left:Math.max(q.left,b.left-3),top:Math.max(q.top,b.top-3),right:Math.min(q.right,b.right+3),bottom:Math.min(q.bottom,b.bottom+3)}}
    const s=getComputedStyle(e),z=(q.right-q.left)/(e.offsetWidth||1);rEl.hidden=!(q.right>q.left&&q.bottom>q.top);rEl.style.cssText=`left:${q.left-4}px;top:${q.top-4}px;width:${q.right-q.left+8}px;height:${q.bottom-q.top+8}px;border-radius:${/%/.test(s.borderTopLeftRadius)?'50%':Math.min(40,(parseFloat(s.borderTopLeftRadius)||0)*z+4)+'px'}`}
  /* de første gange et vindue åbner, står der kort, hvad knapperne gør */
  let hEl=null,hUr=0;function raad(r){clearTimeout(hUr);if(hEl)hEl.hidden=true;const o=padO();if(!r||!paa||r.id==='title'||r.id==='end'||(o.raad||0)>=PADR.raadMax)return;o.raad=(o.raad||0)+1;
    if(!hEl){hEl=document.createElement('div');hEl.id='padh';document.body.append(hEl)}const L_=[[glyf('syd'),'Vælg'],[glyf('ost'),'Tilbage']];if(r.querySelector('nav button:not(.x),.faner button'))L_.push([glyf('l1')+glyf('r1'),'Skift side']);
    hEl.innerHTML=L_.map(([g,t])=>`<span>${g}<i>${tr(t)}</i></span>`).join('');hEl.hidden=false;hUr=setTimeout(()=>{hEl.hidden=true},PADR.raad*1000)}
  const e_=k=>P[k]&&!foer[k];
  /* et skridt fra krydset eller venstre pind, og igen, mens man holder */
  function skridt(dt,pind=1){const x=(P.ho?1:0)-(P.ve?1:0)||(pind&&Math.abs(L[0])>PADR.vej&&Math.abs(L[0])>=Math.abs(L[1])?Math.sign(L[0]):0),y=x?0:(P.ned?1:0)-(P.op?1:0)||(pind&&Math.abs(L[1])>PADR.vej?Math.sign(L[1]):0),v=x+','+y;
    if(v==='0,0'){vejF='';return null}if(v!==vejF){vejF=v;ur=PADR.foer;return[x,y]}if((ur-=dt)<=0){ur=PADR.igen;return[x,y]}return null}
  function kortStyr(r,dt){f=null;ring(null);const q=s=>r.querySelector(s),d=[L[0]||(P.ho?1:0)-(P.ve?1:0),L[1]||(P.ned?1:0)-(P.op?1:0)],z=(P.r2||P.r1?1:0)-(P.l2||P.l1?1:0)-R_[1];
    if(d[0]||d[1]||z){lkU.x+=d[0]*dt*430/lkU.k;lkU.y+=d[1]*dt*430/lkU.k;if(z)lkZoom(Math.exp(z*dt*1.6),W/2,HT/2);lkHold();lkTegn()}
    if(nuT-aabnet<PADR.luft)return;
    if(e_('syd'))lkTryk(W/2,HT/2);else if(e_('vest'))q('[data-do=findmig]').click();else if(e_('nord')&&q('[data-do=verdenskort]'))q('[data-do=verdenskort]').click();else if(e_('ost')||e_('menu')||e_('vis'))q('[data-do=close]').click()}
  function menuer(r,dt){
    if(lytter){const k=PADN.find(e_);if(k){padLaeg(lytter.h,k);SFX.forge();persist()}if(k||nuT>lytter.til){lytter=null;if(!$('menu').hidden)draw();maerker();for(const x in P)foer[x]=P[x]}return}
    find(r);if(r.id==='landkort')return kortStyr(r,dt);const ro=nuT-aabnet<(r.id==='end'?.8:PADR.luft);
    // på forsiden drejer højre pind helten
    if(r.id==='title'){if(R_[2]>0){if(!greb){greb=1;SKUE.greb.ned()}SKUE.greb.flyt(R_[0]*dt*260,dt*1000)}else if(greb){greb=0;SKUE.greb.op()}}
    else if(Math.abs(R_[1])>0){const n=f&&rul(f)||[...r.querySelectorAll('*')].find(e=>e.scrollHeight>e.clientHeight+4&&/auto|scroll/.test(getComputedStyle(e).overflowY));if(n)n.scrollTop+=R_[1]*dt*PADR.rul}
    const s=skridt(dt);if(s)gaa(r,...s);else if(!ro){
      if(e_('syd')){audio();if(samNu&&!samNu.r.fuld)samVidere();else vaelg(r)}else if(e_('ost'))tilbage(r);
      else if(e_('menu')&&!/^(title|end|koeb|mat|talk)$/.test(r.id)&&r!==skrivF){if(indst||r.id==='bane'||r.id==='styring'||r.id==='sprogv')tilbage(r);else{SFX.ui();back()}}
      else if(e_('l1')||e_('r1')){const d=P.r1?1:-1;if(r.id==='title')FORS.side==='ny'&&r.querySelector(d>0?'[data-f=naeste]':'[data-f=forrige]').click();else fane(r,'nav button',d)||fane(r,'.faner button',d)}
      else if(e_('l2')||e_('r2'))fane(r,'.faner button',P.r2?1:-1)}
    const r2=rod();if(r2){find(r2);ring(paa&&r2.id!=='landkort'?f:null)}else{ring(null);f=null;rodF=null;raad(null)}}
  /* en samtale i lejren: man kan gå videre imens. Krydset vælger svaret, og slagknappen siger ja eller får det til at gå hurtigere */
  function samtale(dt){const r=$('talk');find(r);if(joy.id===null){joy.dx=L[0];joy.dy=L[1];skrev=1}const s=skridt(dt,0);if(s)gaa(r,...s);
    const ro=nuT-aabnet<PADR.luft;if(e_('syd')&&!ro){if(samNu.r.fuld)vaelg(r);else jTast()}else if(!P.syd)jTast(1);if(samNu&&e_('ost')){SFX.ui();closeAll()}ring(samNu&&paa?f:null);if(!samNu){rodF=null;f=null}}
  function film(){const h=padKnap('hit');if(e_(h)||e_('syd'))jTast();else if(!P[h]&&!P.syd)jTast(1);if(joy.id===null){joy.dx=L[0];joy.dy=L[1];skrev=1}
    if(e_('menu'))tast('Escape');else if(e_('r1')&&$('filmN')&&!$('filmN').hidden)$('filmN').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true}))}

  /* ---------- Hvert billede ---------- */
  function trin(dt){klar=1;nuT+=dt;hent();if(!nu)return;
    const byt=(slagsRaa()==='nin'&&padAppleBrowser())!==!!padO().byt,b=padOrden(nu.b.map((v,i)=>v>PADR.tryk||latch[i]?1:0),byt);latch.fill(0);
    foer=P;P={};PADN.forEach((n,i)=>{P[n]=b[i]});const a=nu.a,p=padO().pinde?1:0;L=padPind(...(p?[a[2],a[3]]:[a[0],a[1]]));R_=padPind(...(p?[a[0],a[1]]:[a[2],a[3]]));
    const nyt=PADN.some(k=>P[k]&&!foer[k]),roert=nyt||PADN.some(k=>P[k])||L[2]>PADR.roert||R_[2]>PADR.roert;
    if(roert){if(!paa)saet(1);
      if(liv(nuT)){for(const k in P)foer[k]=P[k];return}}   // det første tryk i hvilen vækker kun
    document.body.classList.toggle('padp',!!paa&&!STYR.aaben);   // man kan kun flytte fingrenes knapper, når de er der
    if(!paa)return;const r=rod(),fri=samNu&&G.mode==='play';
    if(FILM&&!FILM.pause){ring(null);return film()}
    if(r&&!fri){if(Object.keys(tryk).length||jNed||skrev)slipAlt();return menuer(r,dt)}
    if(fri)return samtale(dt);
    ring(null);if(rodF){rodF=null;f=null;raad(null)}
    if(spiller()&&G.p)kamp();else{if(Object.keys(tryk).length||jNed)slipAlt()}}
  const slagsRaa=()=>padSlags(navn);
  const tickK=tick;tick=function(dt,dry){try{trin(dt)}catch(e){if(!PAD.fejl){PAD.fejl=e.message;console.error(e)}}return tickK(dt,dry)};

  /* ---------- Vibration i controlleren ---------- */
  window.padKan=()=>!!(paa&&nu&&nu.r&&padO().ryst!==false);
  window.padRyst=S=>{if(app)return window.appSend({hvad:'padryst',slag:S}).catch(()=>{});const g=nu&&nu.g,v=g&&g.vibrationActuator;if(!v||!v.playEffect)return;const k=Math.max(...S.map(s=>s[1])),t=Math.min(600,S[S.length-1][0]+90);Promise.resolve(v.playEffect('dual-rumble',{duration:t,strongMagnitude:S.some(s=>s[2])?k:k*.4,weakMagnitude:k})).catch(()=>{})};

  /* ---------- Siden under Styring ---------- */
  function side(){const o=padO(),t=(k,n,v)=>`<button class="tog${v?' on':''}" data-padt="${k}" role="switch" aria-checked="${!!v}">${n}<i></i></button>`;
    return`<button class="link om" data-fane="styring">Tilbage</button><h3>Controller</h3><p class="hint">${nu?`Forbundet: <b data-tr>${esc(navn)}</b>`:'Ikke forbundet. Tænd den, og tryk på en af dens knapper.'}</p>
    <div class="padl">${Object.keys(PADH).map(h=>`<button data-padh="${h}" class="${lytter&&lytter.h===h?'on':''}"><span>${lytter&&lytter.h===h?'Tryk på en knap':PADH[h][0]}</span>${glyfH(h)}</button>`).join('')}</div>
    <p class="hint">Venstre pind går, og højre pind sigter.${nu?' <span>Vælg en handling, og tryk på den knap, du vil bruge.</span>':''}</p>
    ${t('byt','Byt A med B og X med Y',o.byt)}<p class="hint">Brug den, hvis knapperne gør det omvendte af det, der står.</p>${t('pinde','Byt om på pindene',o.pinde)}${nu&&nu.r?t('ryst','Vibration i controlleren',o.ryst!==false):''}
    <div class="seg" role="group" aria-label="Knapsymboler"><span>Knapsymboler</span>${Object.entries(PADTEGN).map(([k,n])=>`<button data-padv="${k}" class="${(o.tegn||'auto')===k?'on':''}"${k==='auto'?'':' data-tr'}>${n}</button>`).join('')}</div><button class="btn alt" data-padn="1">Nulstil</button>`}
  window.padSide=side;
  const styrP=window.styrOpt;window.styrOpt=()=>(padO().set?`<button class="btn alt" data-fane="ctrl">Controller</button>`:'')+(styrP?styrP():'');
  const uiP=window.uiHook;window.uiHook=(b,d)=>{const o=padO();
    if(d.padh){SFX.ui();if(nu)lytter={h:d.padh,til:nuT+PADR.lyt};for(const x in P)foer[x]=P[x];draw();return true}
    if(d.padt){SFX.ui();if(d.padt==='ryst')o.ryst=o.ryst===false;else o[d.padt]=o[d.padt]?0:1;if(d.padt==='ryst'&&o.ryst)vib([40]);persist();draw();return true}
    if(d.padv){SFX.ui();o.tegn=d.padv;persist();draw();maerker();return true}
    if(d.padn){SFX.ui();DB.opt.pad={set:1,raad:o.raad};persist();draw();maerker();return true}
    if(lytter){lytter=null}return uiP?uiP(b,d):false};
  /* rådene undervejs (tips.js): det, der hedder noget andet med en controller. Peger et råd på en kampknap, står knappens symbol foran */
  const RAAD={gaa:'Gå med venstre pind',slaa:'Hold knappen nede for at slå',sigt:'Hold en evneknap nede, og peg med højre pind. Evnen kommer, når du slipper',parade:'Slå med den her, lige før fjenden rammer. Så vakler den',point:'Du er steget et niveau. Åbn dine evner, og vælg en',valg:'En af dine evner kan nu virke på to måder. Åbn dine evner, og vælg',vejvalg:'Åbn dine evner. Der er et valg, der venter på dig',lejr:'Her er du i sikkerhed. Tal med folk, og tag vejstenen ned igen'};
  window.padRaad=(b,id,to)=>{if(!paa)return false;if(RAAD[id])b.textContent=RAAD[id];const h=/^(point|valg|vejvalg)$/.test(id)?'tree':HUD[to];if(h)b.insertAdjacentHTML('afterbegin',glyfH(h)+' ');return to==='joy'||to==='port'};
  /* hjælpen til styringen (tips.js) */
  window.padHjaelp=()=>!paa?null:[['Venstre pind','Gå og løb'],['Højre pind','Peg, hvor du vil slå. Hold en evne nede imens for at sigte'],...['hit','s0','s1','s2'].map(h=>[glyfH(h),{hit:'Hold nede for at slå, eller tal med folk'}[h]||PADH[h][0]]),[glyfH('s3'),'Ultimativ evne. Fyldes, når du slår og dræber'],[glyfH('dash'),'Rul væk. Du kan ikke rammes imens'],[glyfH('guard'),GUARD[H.cls].n+'. Tryk lige før et slag, så vakler fjenden'],[glyfH('pot'),'Drik en eliksir'],...['menu','kort','hjem','maal','tree','gear'].map(h=>[glyfH(h),PADH[h][0]])];
  return{get paa(){return!!paa},get navn(){return navn},get til(){return!!nu},get slags(){return slags()},get fokus(){return f},glyf,glyfH,trin,saet,rod,felter,peger,
    proev(e,dx,dy){if(e)til(e);gaa(rodF,dx,dy);return f}}})();   // proev: til tools/controllersider.js
