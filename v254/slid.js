/* DREADKNELL: mærker efter kamp. I store kampe bliver heltens rustning støvet og ridset, og når helten kommer til lejren, børstes det af.
   Det er kun et billede og ændrer ingen tal. H.slid er [støv, ridser] fra 0 til 1 og gemmes med helten, så man ser ens ud, når man åbner spillet igen. G.p.slid er det, der tegnes, og glider blødt derhen (overfladen er SLIDK i helt3d.js).
   En lille kamp sætter næsten ingen mærker. Prøves af tools/t-slid.js */
const SLIDR={stor:5,r:10,                       // så mange vågne fjender inden for r gør en kamp stor. En boss og en kæmpe er altid store
  stov:.0065,rids:.0035,                        // pr. sekund i en stor kamp
  drab:[.011,.004],                             // pr. drab i en stor kamp: støv og ridser
  ramt:[.1,.38],                                // for hver gang helten mister så meget, som han har liv i alt
  lille:.12,                                    // en lille kamp tæller så meget af det
  blid:.5,ren:1.7,                              // sekunder: så blødt kommer det, og så længe varer det at blive ren
  // støvets farve i landene. Resten har jordens
  farve:{std:[.2,.155,.105],oerken:[.46,.32,.18],kyst:[.36,.3,.21],vidde:[.5,.56,.62],ulvehi:[.46,.5,.55],taarn:[.42,.44,.52],slagge:[.12,.105,.1],glod:[.12,.1,.095],mose:[.12,.105,.06],tinder:[.3,.29,.29]}};
/* hvor meget kampen tæller lige nu: 0, når der ingen er */
function slidKamp(p){if(G.kz&&!G.kz.doed)return 1;const b=G.boss;if(b&&b.awake&&b.hp>0&&dist(b,p)<16)return 1;const n=G.foes.reduce((s,e)=>s+(e.hp>0&&e.awake&&!e.passive&&!e.friend&&dist(e,p)<SLIDR.r?1:0),0);return n>=SLIDR.stor?1:n?SLIDR.lille:0}
function slidLaeg(a,b){const s=H.slid||(H.slid=[0,0]);s[0]=Math.min(1,+(s[0]+a).toFixed(5));s[1]=Math.min(1,+(s[1]+b).toFixed(5))}
let slidSidst=null;   // støvets farve, som den var, da man gik derfra
const slidFarve=()=>SLIDR.farve[G.area]||SLIDR.farve.std;
HOOK.push((t,d)=>{if(!H||H.laan||!G.p||G.area==='bane')return;const p=G.p;
  if(t==='enter'){const s=H.slid||[0,0];p.slid=[...s];p.slidC=slidSidst||slidFarve();p.slidL=null;
    if(G.area==='camp'&&H.slid){delete H.slid;p.slidR=s[0]>.15?1:0}return}
  if(t==='kill'){const k=p.slidK||0;if(k)slidLaeg(SLIDR.drab[0]*k,SLIDR.drab[1]*k);return}
  if(t!=='tick'||G.mode!=='play'||p.dead)return;const M=H.slid||[0,0];if(!p.slid)p.slid=[...M];
  if(G.area==='camp'){const f=d/SLIDR.ren;if(p.slidR&&p.slid[0]>.1&&every('slidS',.16))burst(p,3,['#8a755a','#b09a7a'],.9,30);p.slid=p.slid.map(v=>Math.max(0,v-f));return}
  const k=p.slidK=G.safe?0:slidKamp(p),tab=Math.max(0,(p.slidL??p.hp)-p.hp)/Math.max(1,S.hp);p.slidL=p.hp;
  if(k===1)slidLaeg(SLIDR.stov*d,SLIDR.rids*d);if(tab>.004&&k)slidLaeg(SLIDR.ramt[0]*tab*k,SLIDR.ramt[1]*tab*k);
  const g=1-Math.exp(-d/SLIDR.blid);p.slid=p.slid.map((v,i)=>v+(M[i]-v)*g);const c=slidFarve();slidSidst=p.slidC=(p.slidC||c).map((v,i)=>v+(c[i]-v)*(1-Math.exp(-d*.05)))});
