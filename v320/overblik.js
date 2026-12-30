/* DREADKNELL: overblik i store kampe.
   1. Farlige felter: alt på jorden, der kan skade helten, er rødt i alle lande (FAREC). Tegnes i frame() i gfx.js. fareZone siger, hvad der er farligt.
   2. Skadetal: slag tæt på hinanden lægges sammen, og kun de vigtige er store. Alle tal står i TALV.
   3. Mærker: et kors på dem, der hjælper andre, og en krone på ledere. De står ved livet og ses kun, mens fjenden er vågen.
   Intet her ændrer skade, liv eller spillets tilfældige tal. Prøver: tools/t-overblik.js */
const FAREC=[1,.12,.08];
/* et felt, der bliver liggende og gør ondt, eller en giftboble, der snart brister. Varsler (type tele) er altid røde, undtagen dem med ro:1, som ikke rammer nogen */
const fareZone=z=>!z.own&&z.type!=='tele'&&(z.dmg>0||!!z.boble);

/* smaa: så mange små tal, før nye lægges til det nærmeste, og loft: så mange kan der højst være. naer: hvor langt der må være til det.
   tid: så længe tæller et tal med, før et nyt begynder. store: så mange store ad gangen. del: et kritisk slag er vigtigt, når det er mindst så stor en del af det største for nylig (husk sekunder) */
const TALV={smaa:5,loft:8,naer:2.6,tid:1.1,ultTid:5,store:3,del:.5,husk:4,ens:.12};
let talNr=0;
function skadeTal(e,d,{cr=false,ul=false,ally=false,w=1,brand=false}={}){
  const vis=DB.opt.numbers;if(!vis&&!cr)return;const L=G.txt,p=G.p,T=G.t,lever=t=>t.sum!==undefined&&t.l>.12&&T>=t.t0&&T-t.t0<(t.ult?TALV.ultTid:TALV.tid);
  const smaa=()=>L.filter(t=>t.sum!==undefined&&!t.stor&&t.l>.12);
  const laeg=(t,flyt)=>{t.sum+=d;t.t=fmt(t.sum);t.l=Math.max(t.l,t.stor?.86:.9);t.z=Math.min(t.z,t.z0+.45);if(flyt){t.x=e.x;t.y=e.y}return t};
  const ny=(c,s,x)=>{if(L.length>=40)return null;const t={x:e.x+(talNr++%3-1)*.15,y:e.y,z:e.boss?3.2:e.T.heavy?2.5:1.9,t:fmt(d),c,s,l:1,m:1,sum:d,t0:T,e,...x};t.z0=t.z;L.push(t);return t};
  // den ultimative evne: ét stort tal, der tæller hele evnen sammen
  if(ul&&vis){const t=L.find(t=>t.ult&&lever(t));if(t){laeg(t);t.s=Math.min(36,t.s+.25)}else ny(C.col,28,{ult:1,stor:1});return}
  if(cr){const m=p.talM,top=m&&T>=m.t&&T-m.t<TALV.husk?m.v:0;if(d>=top)p.talM={v:d,t:T};
    if(d>=top*TALV.del){const S_=L.filter(t=>t.stor&&!t.ult&&t.l>.12),min=S_.find(t=>t.e===e&&lever(t));if(min){laeg(min);return}
      if(S_.length>=TALV.store){const q=S_.find(t=>!lever(t))||S_.reduce((a,b)=>b.sum<a.sum?b:a);if(lever(q)&&d<=q.sum){if(vis)lille();return}
        if(vis&&smaa().length<TALV.loft)Object.assign(q,{stor:0,s:19,sub:''});else{const t=lever(q)&&smaa().find(lever);if(t){t.sum+=q.sum;t.t=fmt(t.sum)}L.splice(L.indexOf(q),1)}}
      ny('#ffe39a',31,{stor:1,sub:'KRIT!'});return}
    if(!vis)return}
  lille();
  function lille(){const alle=smaa(),s=alle.filter(lever),egen=s.find(t=>t.e===e);
    // små snit, brand og to slag i samme øjeblik på den samme fjende er altid ét tal. I en stor kamp er alt det
    if(egen&&(w<.6||brand||alle.length>=TALV.smaa||T-egen.t0<TALV.ens)){laeg(egen,1);if(cr)egen.c='#ffe39a';return}
    if(alle.length>=TALV.smaa){let b=null,m=alle.length>=TALV.loft?1e9:TALV.naer;for(const t of s){const q=Math.hypot(t.x-e.x,t.y-e.y);if(q<m){m=q;b=t}}if(b){laeg(b);if(cr)b.c='#ffe39a';return}
      if(alle.length>=TALV.loft)L.splice(L.indexOf(alle[0]),1)}   // alle er talt færdig: det ældste giver plads
    ny(cr?'#ffe39a':brand?'#ff9a4a':ally?'#a9d9c0':'#efe8dc',cr?19:brand?13:17)}}

/* ---------- Mærker på dem, man skal tage først ---------- */
const FMAERKE={r:9.5,naer:13};
const hjaelper=e=>e.T.rolle==='maner'||e.T.rolle==='sang'||!!e.mods&&(e.mods.includes('helende')||e.mods.includes('opild'));
/* hvilke mærker en fjende har. En leder, der også hjælper, har begge */
function fjendeMaerker(e){if(!e.awake||e.hp<=0||e.born>0||e.boss||e.friend||e.spejl||e.usyn>0||e.dukke)return'';return(hjaelper(e)?'h':'')+(e.el===3?'l':'')}
const maerkeB={};
function maerkeBillede(k){if(maerkeB[k])return maerkeB[k];const z=96,c=document.createElement('canvas');c.width=c.height=z;const x=c.getContext('2d');x.translate(z/2,z/2);x.lineJoin='round';
  x.beginPath();x.arc(0,0,41,0,TAU);x.fillStyle='#12080af2';x.fill();x.lineWidth=7;x.strokeStyle='#050304';x.stroke();x.lineWidth=5;x.strokeStyle='#ff4a3c';x.beginPath();x.arc(0,0,38,0,TAU);x.stroke();
  x.beginPath();if(k==='h'){const a=8.5,b=25;for(const[i,j]of[[-a,-b],[a,-b],[a,-a],[b,-a],[b,a],[a,a],[a,b],[-a,b],[-a,a],[-b,a],[-b,-a],[-a,-a]])x.lineTo(i,j);x.fillStyle='#7dffae'}
  else{for(const[i,j]of[[-24,17],[-27,-13],[-12,1],[0,-22],[12,1],[27,-13],[24,17]])x.lineTo(i,j);x.fillStyle='#fff1e6'}x.closePath();x.fill();return maerkeB[k]=c}
/* X er lærredet, x,y livets venstre kant og midte */
function tegnMaerker(X,m,x,y,f){const r=FMAERKE.r*f;for(let i=m.length-1,q=x-r-2*f;i>=0;i--,q-=r*2)X.drawImage(maerkeBillede(m[i]),q-r,y-r,r*2,r*2)}
