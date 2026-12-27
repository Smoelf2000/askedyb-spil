/* DREADKNELL: træk ting og evner med fingeren eller musen. Øverst evnerne, nederst det, der er fælles for alle træk (TRAEKKER). Et vindue melder sig til med TRAEKKER.til({...}). Tingene i kisten står i traekting.js.
   Evnerne: træk en evne over på en af de tre knapper på evnesiden. En ledig knap bliver fyldt, og en optaget bliver overskrevet.
   Kun evner, man selv bruger, kan trækkes. De passive virker altid, og forsvaret og den ultimative har deres egne knapper.
   Et træk begynder, når fingeren går til siden, eller når den holdes stille et øjeblik. Går den op eller ned, ruller siden som før, hvis der er noget at rulle. Et tryk virker også: vælg evnen, og tryk på knappen.
   Reglen for, hvad der kan ligge hvor, er laegEvne i laer.js. Prøves af tools/t-traek.js og med rigtige fingre af tools/traek.js */
const TRAEKREG={start:9,hold:.24,ramt:46,kant:26,rul:5};      // hvor langt fingeren skal gå, hvor længe den skal ligge stille, hvor tæt på en knap man skal slippe, og hvor tæt på kanten og hvor hurtigt der bliver rullet

const traekNej=id=>{const k=C.sk.find(s=>s.id===id);return id==='guard'||id==='ult'?'Den har sin egen knap':!k?'':k.use?'Lær evnen først':'Den virker altid og skal ikke ligge på en knap'};
/* de tre knapper. De står nederst til højre på hele evnesiden, så der altid er et sted at trække hen */
const knapPladser=()=>`<div class="sl" role="group" aria-label="Dine tre knapper">${[0,1,2].map(i=>{const id=H.slots[i];return`<button data-slot="${i}" class="${id?id===selSk?'on':'':'tom'}" aria-label="Knap ${i+1}">${id?KNAP.maleri(SK(id))[0]:i+1}</button>`}).join('')}</div>`;
/* står, til man har prøvet det én gang */
const traekHint=()=>!DB.trukket&&C.sk.some(k=>kanTraekkes(k.id)&&!H.slots.includes(k.id));

/* Selve trækket, ens overalt. Et vindue melder til:
   rod       vinduets id
   fat(e)    hvad er der under fingeren? {e: knappen, sel: sådan findes den igen, …} eller intet
   kan(t)    '' når det må løftes, ellers hvorfor ikke (null: sig ingenting)
   billede(t)  det, der følger fingeren; ting:1 giver en firkant i stedet for en rund knap
   maal(t)   stedet, det lander, hvis man slipper nu (t.x,t.y er skærmens egne mål, og TRAEKKER.under(t) er det element, der ligger under fingeren)
   Lyden, når noget løftes, og når det slippes uden for et mål, kommer herfra. slip giver selv lyd: SFX.laeg(tingen)
   slip(t,e) læg det der. Først her bliver noget ændret, så et træk, der bliver afbrudt, har ikke rørt noget */
const TRAEKKER=(()=>{
  let t=null,slut=-1e9,rul=0,afvist=0;const L=[];         // t: det træk, der er i gang
  const rod=()=>$(t.v.rod),under=q=>document.elementFromPoint(q.cx,q.cy);
  const stop=()=>{if(!t)return;clearTimeout(t.w);cancelAnimationFrame(rul);rul=0;if(t.sky)t.sky.remove();for(const e of rod().querySelectorAll('.sliph'))e.remove();rod().classList.remove('traekker');for(const e of rod().querySelectorAll('.over,.loeft,.passer'))e.classList.remove('over','loeft','passer');t=null};
  const vis=()=>{t.sky.style.translate=`${t.x}px ${Math.max(t.y,56*UI)}px`;const n=t.v.maal(t);if(n!==t.over){if(t.over)t.over.classList.remove('over');if(n)n.classList.add('over');t.over=n}};
  const sted=e=>{t.x=gx(e);t.y=gy(e);t.cx=e.clientX;t.cy=e.clientY};
  /* Er vinduet lukket under fingeren, er trækket slut. Er det bare tegnet om (et billede er blevet færdigt), findes den samme knap igen på t.sel, og trækket går videre */
  function igen(){if(rod().hidden)return false;if(t.e.isConnected)return true;const e=rod().querySelector(t.sel);if(!e)return false;t.e=e;if(t.on){e.classList.add('loeft');if(t.v.op)t.v.op(t)}return true}
  const holdStille=e=>{if((t&&t.on||afvist)&&e.cancelable)e.preventDefault()};
  /* det, der kan rulle omkring n */
  const rulDer=n=>{while(n&&n!==rod()){if(n.scrollHeight>n.clientHeight+1&&/auto|scroll/.test(getComputedStyle(n).overflowY))return n;n=n.parentElement}return null};
  /* holdes tingen ved kanten af noget, der kan rulle, ruller det */
  function kant(){if(!t||!t.on)return;rul=requestAnimationFrame(kant);if(!t.v.ting||!t.vaek)return;const n=rulDer(under(t));if(!n)return;
    const q=grect(n),k=TRAEKREG.kant*UI,d=t.y<q.top+k?-1:t.y>q.bottom-k?1:0;if(d){const y=n.scrollTop;n.scrollTop+=d*TRAEKREG.rul*UI;if(n.scrollTop!==y)vis()}}
  function start(){clearTimeout(t.w);const n=t.v.kan(t);if(n!==''){const e=t.e;t=null;afvist=1;if(n){slut=performance.now();toast('',n);e.classList.remove('nejtak');void e.offsetWidth;e.classList.add('nejtak')}return}
    t.on=1;sc=null;try{rod().setPointerCapture(t.pid)}catch(_){}
    t.sky=document.createElement('div');t.sky.id='traek';if(t.v.ting)t.sky.className='ting';t.sky.innerHTML=t.v.billede(t);document.body.appendChild(t.sky);t.e.classList.add('loeft');rod().classList.add('traekker');if(t.v.op)t.v.op(t);SFX[t.v.ting?'loeft':'ui']();vis();if(t.v.ting)rul=requestAnimationFrame(kant)}
  document.addEventListener('pointerdown',e=>{afvist=0;slut=-1e9;if(t){if(e.pointerId!==t.pid)return;stop()}if(e.button||!e.target.closest)return;
    for(const v of L){if($(v.rod).hidden||!e.target.closest('#'+v.rod))continue;const f=v.fat(e.target);if(!f)continue;
      t={...f,v,pid:e.pointerId,x0:gx(e),y0:gy(e),mus:e.pointerType==='mouse'};sted(e);if(!t.mus)e.target.addEventListener('touchmove',holdStille,{passive:false});   // også hvis knappen bliver tegnet om under fingeren
      if(!t.mus&&v.kan(t)==='')t.w=setTimeout(()=>{if(t&&!t.on)start()},TRAEKREG.hold*1000);return}});
  addEventListener('pointermove',e=>{if(!t||e.pointerId!==t.pid)return;sted(e);if(!igen())return stop();
    const x=Math.abs(t.x-t.x0),y=Math.abs(t.y-t.y0),l=Math.hypot(x,y)>=TRAEKREG.start;if(l)t.vaek=1;if(t.on)return vis();if(!l)return;if(t.mus||x>y||!rulDer(t.e))start();else stop()});
  addEventListener('pointerup',e=>{afvist=0;if(!t||e.pointerId!==t.pid)return;if(!t.on||!igen())return stop();sted(e);const q=t,n=q.v.maal(q),flyttet=Math.hypot(q.x-q.x0,q.y-q.y0)>TRAEKREG.start;stop();
    if(!flyttet)return;slut=performance.now();   // holdt stille og sluppet igen er et almindeligt tryk
    if(n)q.v.slip(q,n);else if(q.v.ting)SFX.tilbage()});
  addEventListener('pointercancel',e=>{if(t&&e.pointerId===t.pid)stop()});
  // når noget er løftet, må siden ikke rulle under det. Det samme gælder resten af et træk, der blev afvist, ellers tager telefonen det for et skub og sluger det næste tryk
  document.addEventListener('touchmove',holdStille,{passive:false});
  const mit=e=>e.target.closest&&L.some(v=>e.target.closest('#'+v.rod));
  document.addEventListener('dragstart',e=>{if(mit(e))e.preventDefault()});
  document.addEventListener('click',e=>{if(performance.now()-slut<350&&mit(e)){slut=-1e9;e.stopPropagation();e.preventDefault()}},true);
  return{til:v=>{L.push(v)},stop,under,get nu(){return t}}})();

const evnePladser=()=>[...$('menu').querySelectorAll('.sl [data-slot]')];
TRAEKKER.til({rod:'menu',
  fat(m){const b=tab==='tree'&&m.closest('.node[data-sk],.sl [data-slot]');if(!b)return;const id=b.dataset.sk||H.slots[+b.dataset.slot];return id&&!/^v\d/.test(id)?{e:b,id,sel:b.dataset.sk?`.node[data-sk="${id}"]`:`.sl [data-slot="${b.dataset.slot}"]`}:null},
  kan:t=>kanTraekkes(t.id)?'':traekNej(t.id)||null,
  billede:t=>KNAP.maleri(SK(t.id))[0],
  maal(t){let b=null,bd=TRAEKREG.ramt*UI;for(const e of evnePladser()){const q=grect(e),d=Math.hypot((q.left+q.right)/2-t.x,(q.top+q.bottom)/2-t.y);if(d<bd){bd=d;b=e}}return b},
  slip(t,n){const i=+n.dataset.slot;if(!laegEvne(t.id,i))return;DB.trukket=1;persist();SFX.lvl();last={};tegnRul();const p=evnePladser()[i];if(p)p.classList.add('lagt')}});
