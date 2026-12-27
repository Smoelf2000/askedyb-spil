/* DREADKNELL: træk ting med fingeren eller musen. Selve trækket er TRAEKKER i traek.js, og her står kun, hvad der kan løftes, hvor det kan lande, og hvad der sker.
   Intet bliver ændret, før tingen slippes, og hvert vindue bruger den samme regel som trykket. Der kan ikke sælges eller smadres med et træk. Prøves med rigtige fingre af tools/kiste.js */
const tingBil=i=>`<img src="${img(i)}" alt="">`;
/* ruden under fingeren i et felt. Rammer man mellemrummet mellem to ruder, er det den nærmeste */
function rudeVed(t,felt){const n=TRAEKKER.under(t),b=n&&n.closest('.it[data-i]');if(b&&felt.contains(b))return b;if(!n||!n.closest('.grid')||!felt.contains(n))return null;
  let r=null,bd=30*UI;for(const e of felt.querySelectorAll('.it[data-i]')){const q=grect(e),d=Math.hypot((q.left+q.right)/2-t.x,(q.top+q.bottom)/2-t.y);if(d<bd){bd=d;r=e}}return r}

/* Kisten: mellem de to sider, eller rundt i den samme. Reglen er kisteTraek i kiste.js */
TRAEKKER.til({rod:'kiste',ting:1,
  fat(m){const b=m.closest('[data-side] .it[data-i]'),s=b&&b.dataset.i,i=s&&kisteL(s)[+s.slice(1)];return i?{e:b,s,i,sel:`[data-side] .it[data-i="${s}"]`}:null},
  kan:()=>'',billede:t=>tingBil(t.i),
  maal(t){const n=TRAEKKER.under(t),side=n&&n.closest('#kiste [data-side]');if(!side)return null;const b=rudeVed(t,side),egen=side.dataset.side===t.s[0];
    return b===t.e?null:b&&(egen||!b.matches('.none'))?b:egen?null:side},
  slip(t,n){if(kisteL(t.s)[+t.s.slice(1)]!==t.i)return;const til=n.dataset.side||n.dataset.i,nej=kisteTraek(t.s,til);if(nej){SFX.ui();toast('',nej)}else if(nej===''){kKoeb=0;kisteIgen();lagtNed('kiste',t.i)}}});
/* et lille glimt, hvor tingen landede */
function lagtNed(rod,i){const b=[...$(rod).querySelectorAll('.it[data-i]')].find(b=>{const s=b.dataset.i;return(rod==='kiste'?kisteL(s)[+s.slice(1)]:null)===i});if(b)b.classList.add('lagt')}
