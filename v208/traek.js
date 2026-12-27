/* DREADKNELL: træk en evne over på en af de tre knapper på evnesiden. En ledig knap bliver fyldt, og en optaget bliver overskrevet.
   Kun evner, man selv bruger, kan trækkes. De passive virker altid, og forsvaret og den ultimative har deres egne knapper.
   Et træk begynder, når fingeren går til siden, eller når den holdes stille et øjeblik. Går den op eller ned, ruller siden som før. Et tryk virker også: vælg evnen, og tryk på knappen.
   Reglen for, hvad der kan ligge hvor, er laegEvne i laer.js. Prøves af tools/t-traek.js og med rigtige fingre af tools/traek.js */
const TRAEKREG={start:9,hold:.24,ramt:46};      // hvor langt fingeren skal gå, hvor længe den skal ligge stille, og hvor tæt på en knap man skal slippe

const traekNej=id=>{const k=C.sk.find(s=>s.id===id);return id==='guard'||id==='ult'?'Den har sin egen knap':!k?'':k.use?'Lær evnen først':'Den virker altid og skal ikke ligge på en knap'};
/* de tre knapper. De står nederst til højre på hele evnesiden, så der altid er et sted at trække hen */
const knapPladser=()=>`<div class="sl" role="group" aria-label="Dine tre knapper">${[0,1,2].map(i=>{const id=H.slots[i];return`<button data-slot="${i}" class="${id?id===selSk?'on':'':'tom'}" aria-label="Knap ${i+1}">${id?KNAP.maleri(SK(id))[0]:i+1}</button>`}).join('')}</div>`;
/* står, til man har prøvet det én gang */
const traekHint=()=>!DB.trukket&&C.sk.some(k=>kanTraekkes(k.id)&&!H.slots.includes(k.id));

const TRAEKKER=(()=>{
  let t=null,slut=-1e9;                          // t: det træk, der er i gang
  const pladser=()=>[...$('menu').querySelectorAll('.sl [data-slot]')];
  const naer=()=>{let b=null,bd=TRAEKREG.ramt*UI;for(const e of pladser()){const q=grect(e),d=Math.hypot((q.left+q.right)/2-t.x,(q.top+q.bottom)/2-t.y);if(d<bd){bd=d;b=e}}return b};
  const stop=()=>{if(!t)return;clearTimeout(t.w);if(t.sky)t.sky.remove();$('menu').classList.remove('traekker');for(const e of $('menu').querySelectorAll('.over,.loeft'))e.classList.remove('over','loeft');t=null};
  const vis=()=>{t.sky.style.translate=`${t.x}px ${t.y}px`;const n=naer();if(n!==t.over){if(t.over)t.over.classList.remove('over');if(n)n.classList.add('over');t.over=n}};
  function start(){clearTimeout(t.w);const k=kanTraekkes(t.id);if(!k){const n=traekNej(t.id),e=t.e;t=null;if(n){slut=performance.now();toast('',n);e.classList.remove('nejtak');void e.offsetWidth;e.classList.add('nejtak')}return}
    t.on=1;sc=null;try{$('menu').setPointerCapture(t.pid)}catch(_){}
    t.sky=document.createElement('div');t.sky.id='traek';t.sky.innerHTML=KNAP.maleri(SK(t.id))[0];document.body.appendChild(t.sky);t.e.classList.add('loeft');$('menu').classList.add('traekker');SFX.ui();vis()}
  document.addEventListener('pointerdown',e=>{if(t){if(e.pointerId!==t.pid)return;stop()}if(tab!=='tree'||$('menu').hidden||e.button)return;
    const b=e.target.closest('#menu .node[data-sk],#menu .sl [data-slot]');if(!b)return;const id=b.dataset.sk||H.slots[+b.dataset.slot];if(!id||/^v\d/.test(id))return;
    t={pid:e.pointerId,e:b,id,x:gx(e),y:gy(e),x0:gx(e),y0:gy(e),mus:e.pointerType==='mouse'};
    if(!t.mus&&kanTraekkes(id))t.w=setTimeout(()=>{if(t&&!t.on)start()},TRAEKREG.hold*1000)});
  addEventListener('pointermove',e=>{if(!t||e.pointerId!==t.pid)return;t.x=gx(e);t.y=gy(e);if(t.on)return vis();const x=Math.abs(t.x-t.x0),y=Math.abs(t.y-t.y0);if(Math.hypot(x,y)<TRAEKREG.start)return;if(t.mus||x>y)start();else stop()});
  addEventListener('pointerup',e=>{if(!t||e.pointerId!==t.pid)return;if(!t.on)return stop();t.x=gx(e);t.y=gy(e);const n=naer(),i=n?+n.dataset.slot:-1,id=t.id,flyttet=Math.hypot(t.x-t.x0,t.y-t.y0)>TRAEKREG.start;stop();
    if(!flyttet)return;slut=performance.now();   // holdt stille og sluppet igen er et almindeligt tryk
    if(i<0||!laegEvne(id,i))return;DB.trukket=1;persist();SFX.lvl();last={};tegnRul();const p=pladser()[i];if(p)p.classList.add('lagt')});
  addEventListener('pointercancel',e=>{if(t&&e.pointerId===t.pid)stop()});
  // når evnen er løftet, må siden ikke rulle under den
  document.addEventListener('touchmove',e=>{if(t&&t.on&&e.cancelable)e.preventDefault()},{passive:false});
  document.addEventListener('dragstart',e=>{if(e.target.closest&&e.target.closest('#menu'))e.preventDefault()});
  document.addEventListener('click',e=>{if(performance.now()-slut<350&&e.target.closest&&e.target.closest('#menu')){slut=-1e9;e.stopPropagation();e.preventDefault()}},true);
  return{stop,get nu(){return t}}})();
