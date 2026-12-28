/* DREADKNELL: hold nede for at gå hurtigere. Mens nogen taler, holder man handlingsknappen, og så går ordene og stemmen dobbelt så hurtigt (SPOLR.k), til man slipper.
   Det gælder samtaler, linjerne nederst, stedkortene og filmscenerne. Stemmen beholder sin tonehøjde: taleStraek regner lyden om i stedet for at spille den hurtigere, og det lyder ens på alle telefoner.
   Hvor man kan holde: handlingsknappen (også mellemrum, J, E og Enter), selve ordene, og i samtaler og filmscener hele skærmen undtagen pindens side.
   Et kort tryk gør det, det altid har gjort, men først når det slippes, så et langt tryk aldrig slår, begynder en ny samtale eller vælger et svar. Er der fjender eller noget at smadre tæt på, slår slagknappen som altid.
   window.taleK er farten lige nu. Alt, der tæller tid for noget, der bliver sagt, ganger med den. Prøves med tools/t-spol.js og node tools/spol.js 852 393 */
'use strict';
const SPOLR={k:2,vent:.35,svar:.5,flyt:[14,40],kort:55,laert:3,naer:4,krukke:2.3};   // fart, sekunder før et tryk er et langt tryk (og på et svar), hvor langt fingeren må glide (på pindens side og ellers), så korte linjer får intet råd, så tit skal man have gjort det, før rådet holder op nederst på skærmen, felter til en fjende og en krukke
window.taleK=1;

/* ---------- Stemmen hurtigere uden at blive lys ---------- */
/* tager stykket fra fra (sekunder, sek langt) og gør det k gange kortere. Små bidder på 40 ms lægges oven i hinanden dér, hvor bølgerne passer bedst sammen (WSOLA) */
function taleStraekData(d,r,k){const n=r*.04&~1,h=n/2,sp=Math.round(r*.0085),ud=new Float32Array(Math.ceil(d.length/k)+n),v=new Float32Array(n);for(let i=0;i<n;i++)v[i]=.5-.5*Math.cos(2*Math.PI*i/n);
  let p=0,o=0;for(let i=0;i<h;i++)ud[i]=(d[i]||0)*(1-v[i]);   // det første stykke går lige over i det, der lige er spillet
  for(;;){for(let i=0;i<n&&p+i<d.length;i++)ud[o+i]+=d[p+i]*v[i];o+=h;const maal=Math.round(o*k);if(maal>=d.length||o+n>ud.length)break;
    // sådan ville lyden være gået videre. Find det sted nær målet, der ligner mest
    const nat=p+h,lig=(q,s)=>{let a=0,e=1e-6;for(let i=0;i<h;i+=s){const x=d[q+i]||0;a+=x*(d[nat+i]||0);e+=x*x}return a/Math.sqrt(e)};
    let b=maal,bv=-1e9;const fra=Math.max(0,maal-sp),til=maal+sp;for(let q=fra;q<=til;q+=4){const c=lig(q,4);if(c>bv){bv=c;b=q}}
    const m=b;bv=-1e9;for(let q=Math.max(0,m-3);q<=m+3;q++){const c=lig(q,2);if(c>bv){bv=c;b=q}}p=b}
  return ud.subarray(0,Math.min(ud.length,Math.max(1,Math.round(d.length/k))))}
function taleStraek(B,fra,sek,k){const r=B.sampleRate,a=Math.max(0,fra*r|0),d=taleStraekData(B.getChannelData(0).subarray(a,Math.min(B.length,a+sek*r|0)),r,k),U=AC.createBuffer(1,d.length,r);U.getChannelData(0).set(d);return U}

/* ---------- Fingeren, musen eller tasten, der holder ---------- */
const SPOL=(()=>{
  // greb: {id, t0, x, y, vent, kort: det, et kort tryk gør, slaa: knappen skal slå, hvis der kommer nogen, on: holdt længe nok, brugt: noget er gået hurtigt}
  let greb=null,slugt=0,koerer=0,ur=0,ned=0;const nu=()=>performance.now()/1000;
  /* bliver der sagt noget, man kan sætte op i fart? */
  const snakker=()=>FILM?!FILM.pause:samNu?!samNu.r.fuld||FORTAEL.taler==='sam'||!!laesNu:G.mode==='play'&&(tales.length>0||/^(tale|kort)$/.test(FORTAEL.taler));
  /* er der noget at slå på? Så er slagknappen til at slå med */
  const noget=()=>!G.safe&&!!G.p&&(iFare()||!!(G.boss&&G.boss.awake&&G.boss.hp>0)||G.foes.some(e=>e.hp>0&&!e.passive&&dist(e,G.p)<SPOLR.naer)||!!nearPot(SPOLR.krukke));
  function tag(id,o={}){greb={id,ned,t0:nu(),vent:SPOLR.vent,...o};if(!koerer){koerer=1;requestAnimationFrame(trin)}}
  function trin(){const g=greb;if(!g){koerer=0;return}
    if(g.slaa&&noget()){greb=null;fart(1);held.hit=1;huskTryk('hit')}
    else{if(!g.on&&nu()-g.t0>=g.vent){g.on=1;if(joy.id===g.id)joySlip()}const s=g.on&&(snakker()||FORTAEL.taler==='over');if(s&&!g.brugt){g.brugt=1;DB.opt.spol=(DB.opt.spol||0)+1}fart(s?SPOLR.k:1)}
    requestAnimationFrame(trin)}
  function fart(k){if(k===taleK)return;FORTAEL.fart(k);laesFart();document.body.classList.toggle('spol',k>1);vis()}
  /* e er beskeden om, at trykket er slut. Hakker telefonen, kommer den sent, så det er dens egne tider, der siger, om trykket var kort */
  function slip(id,aflyst,e){const g=greb;if(!g||g.id!==id)return;greb=null;fart(1);const kort=!g.on||e&&e.timeStamp-g.ned<g.vent*1000;if(!kort&&g.brugt)slugt=1;if(!aflyst&&kort&&g.kort)g.kort()}
  /* handlingsknappen (eller tasten) er trykket ned. brug: kun hvis der er nogen at tale med eller noget at bruge. Sand, når trykket ikke skal gøre mere */
  function knap(id,brug){const u=G.use;if(brug&&!u)return false;
    if(!samNu&&snakker()&&(!u||G.npcs.includes(u))&&!noget()){tag(id,{kort:u?interact:G.safe?null:()=>huskTryk('hit'),slaa:!u&&!G.safe});return!!u||!G.safe}
    if(u&&interact()){tag(id);return true}
    if(G.safe)tag(id);return false}
  const pindside=e=>e.pointerType!=='mouse'&&(STYR.venstre()?gx(e)>W*.7:gx(e)<W*.3);
  addEventListener('pointerdown',e=>{slugt=0;ned=e.timeStamp;if(greb&&!e.isPrimary||e.button>0)return;const t=e.target,i=s=>t.closest&&t.closest(s),o={x:gx(e),y:gy(e),pind:e.pointerType!=='mouse'&&STYR.side(gx(e))};
    if(FILM){if(!FILM.pause&&!i('#filmX,#filmN')&&!pindside(e))tag(e.pointerId,o);return}
    if(samNu){if(i('#talk [data-i]')){if(snakker())tag(e.pointerId,{...o,vent:SPOLR.svar})}else if(i('#talk')){if(snakker())tag(e.pointerId,o)}
      else if(!i('button')&&!pindside(e)&&$('talk').classList.contains('fri')&&snakker())tag(e.pointerId,{...o,kort:samVidere});return}
    // ordene nederst: med mus er de en knap, og en finger går igennem dem til banen
    const n=$('tale');if(n.hidden||!tales.length||G.mode!=='play')return;if(i('#tale'))return tag(e.pointerId,o);if(t!==cv||e.pointerType==='mouse')return;const b=grect(n);if(o.x>b.left&&o.x<b.right&&o.y>b.top&&o.y<b.bottom)tag(e.pointerId,o)},true);
  // glider fingeren, er det styrepinden, den vil have
  addEventListener('pointermove',e=>{const g=greb;if(g&&g.id===e.pointerId&&g.x!==undefined&&Math.hypot(gx(e)-g.x,gy(e)-g.y)>SPOLR.flyt[g.pind?0:1]*UI)slip(g.id,1)},true);
  addEventListener('pointerup',e=>slip(e.pointerId,0,e),true);addEventListener('pointercancel',e=>slip(e.pointerId,1),true);
  // går beskeden om en løftet finger tabt, er telefonens egen liste facit
  for(const n of['touchend','touchcancel'])addEventListener(n,e=>{if(!e.touches.length)setTimeout(()=>{if(greb&&typeof greb.id==='number')slip(greb.id,1)},60)},{capture:true,passive:true});
  addEventListener('click',e=>{if(!slugt)return;slugt=0;e.stopPropagation();e.preventDefault()},true);
  const tast=e=>{const k=e.key.length===1?e.key.toLowerCase():e.key;return/^( |j|e|Enter)$/.test(k)?'t'+k:''};
  addEventListener('keydown',e=>{const id=tast(e);if(!id||e.metaKey||e.ctrlKey||e.altKey)return;const vaek=()=>{e.stopPropagation();e.preventDefault()};
    if(e.repeat){if(greb&&greb.id===id)vaek();return}ned=e.timeStamp;
    if(FILM){if(!FILM.pause)tag(id);return}
    if(samNu&&snakker()&&!(document.activeElement&&document.activeElement.closest('#talk button'))){tag(id,{kort:samVidere});vaek()}},true);
  addEventListener('keyup',e=>{const id=tast(e);if(id)slip(id,0,e)},true);
  const alt=()=>{if(greb)slip(greb.id,1)};addEventListener('blur',alt);document.addEventListener('visibilitychange',alt);
  /* ---------- Det lille råd: stille ord over det, der bliver sagt ---------- */
  function vis(){const f=taleK>1,ord=tr(f?'Hurtigt »':'Hold for at gå hurtigere'),s=(n,v)=>{if(n&&n.dataset.spol!==(v?ord:''))n.dataset.spol=v?ord:''};
    s(document.querySelector('#talk .samT'),samNu&&snakker()&&(f||samNu.r.tegn>SPOLR.kort));
    s($('tale'),tales.length&&(f||(DB.opt.spol||0)<SPOLR.laert&&tr(tales[0].t).length>SPOLR.kort&&!noget()));
    const n=$('film');s(n&&n.querySelector('.o'),FILM)}
  const D=dialog;dialog=function(o){D(o);vis();clearInterval(ur);if(samNu)ur=setInterval(()=>{vis();if(!samNu)clearInterval(ur)},250)};
  const T=telling;telling=function(){T();vis()};
  const F=filmStart;filmStart=function(o){F(o);vis()};
  /* scenen selv går også hurtigere, så billedet følger stemmen */
  const M=filmTik;filmTik=function(dt,dry){return M(dt*taleK,dry)};
  return{knap,snakker,noget,
    /* musen har fat i samtalen, så den skal ikke også gå */
    har:id=>!!greb&&greb.id===id,
    /* fingeren holder: styrepinden er sluppet imens og griber igen, hvis fingeren glider */
    holder:e=>!!greb&&greb.on&&greb.id===e.pointerId}})();
