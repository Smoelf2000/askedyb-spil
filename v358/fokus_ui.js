/* DREADFALL: det, man ser af fokus.js: ruten på kortet, mærket for de opgaver, man kan skifte mellem, belønningen, når en opgave er klaret, og knapperne under Opgaver. */
/* RUTEK.x og y er kortets oval og følger kortets størrelse (minimap i ui.js) */
/* ruten er det sidste lag på kortet: guldprikker fra helten til målet. Er målet uden for kortets oval, ender de i en pil i kanten */
for(const k in OPGF){const r=document.documentElement.style;r.setProperty('--'+k,OPGF[k].c);r.setProperty('--'+k+'m',OPGF[k].m);r.setProperty('--'+k+'s',OPGF[k].s);r.setProperty('--'+k+'l',OPGF[k].l)}
const RUTEK={x:128,y:80,skridt:13,r:2.7,start:20};
function ruteKort(c,o,w,h){const B=G.bud;if(B){const[x,y]=o(B.x,B.y);if((x/RUTEK.x)**2+(y/RUTEK.y)**2<1){tegnQ(c,{tegn:'ny',bud:1},x,y,TEGN.kort,{gloed:0})}}
  const R_=ruteNu();if(R_&&ruteTil())ruteLinje(c,R_.v.map(q=>o(q.x,q.y)),opgC(fokusQ()));if(window.mrkMini)mrkMini(c,o)}
function ruteLinje(c,P,farve='#ffd873',flag){const ude=q=>(q[0]/RUTEK.x)**2+(q[1]/RUTEK.y)**2>1;
  const prik=(x,y)=>{c.beginPath();c.arc(x,y,RUTEK.r+1.4,0,TAU);c.fillStyle='#000a';c.fill();c.beginPath();c.arc(x,y,RUTEK.r,0,TAU);c.fillStyle=farve;c.fill()};
  let l=0,n=RUTEK.start,kant=null;for(let i=1;i<P.length&&!kant;i++){const a=P[i-1],b=P[i],d=Math.hypot(b[0]-a[0],b[1]-a[1]);for(;n<=l+d;n+=RUTEK.skridt){const k=(n-l)/d,q=[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k];if(ude(q)){kant=[q,P[Math.max(0,i-3)]];break}if(Math.hypot(q[0]-P[P.length-1][0],q[1]-P[P.length-1][1])>11)prik(...q)}l+=d}
  if(!kant&&ude(P[P.length-1]))kant=[P[P.length-1],P[Math.max(0,P.length-4)]];
  if(!kant&&flag)return flag(...P[P.length-1]);
  c.save();c.fillStyle=farve;c.strokeStyle='#000c';c.lineWidth=4;c.lineJoin='round';c.beginPath();
  if(kant){const[q,f]=kant;c.translate(...q);c.rotate(Math.atan2(q[1]-f[1],q[0]-f[0]));c.moveTo(11,0);c.lineTo(-7,9);c.lineTo(-3,0);c.lineTo(-7,-9)}
  else{c.translate(...P[P.length-1]);c.moveTo(0,-9);c.lineTo(8,0);c.lineTo(0,9);c.lineTo(-8,0)}
  c.closePath();c.stroke();c.fill();c.restore()}

/* belønningen: navnet på opgaven og det, man fik, øverst på skærmen. Spillet går videre imens, og den kan ikke rammes med fingeren. Flere på én gang tages efter tur */
const klarKoe=[];let klarNu=null;
window.klaret=(q,r)=>{klarKoe.push([q,r]);if(!klarNu)klarNaeste()};
const optaget=id=>!$(id).hidden&&+getComputedStyle($(id)).opacity>.02;   // stedets navn og gaverne står samme sted
function klarNaeste(){const b=$('klaret');b.hidden=true;if(klarKoe.length&&(nivoNu()||optaget('sted')||optaget('gave'))){klarNu=klarKoe[0];setTimeout(klarNaeste,300);return}const k=klarNu=klarKoe.shift();if(!k)return;const[q,r]=k,T=r.ting||[],navne=new Set(T.map(iname)),andet=r.filter(x=>!navne.has(x));
  b.className=opgSlags(q);b.innerHTML=`<i>${esc(tr('Opgaven er klaret'))}</i><b>${esc(tr(q.n))}</b><div>${T.map(i=>`<span class="kt" style="--q:${i.k==='gem'?stenC(i):QC[i.q]}"><img src="${img(i)}" alt="">${esc(tr(iname(i)))}${pilTil(i)}</span>`).join('')}${andet.map(x=>`<span>${esc(tr(x[0].toUpperCase()+x.slice(1)))}</span>`).join('')}</div>`;
  void b.offsetWidth;b.hidden=false;friPlads(b);setTimeout(klarNaeste,klarKoe.length?3200:5200)}

/* en prik for hver opgave, man kan følge. Den lyse er den, man følger nu. Næste mål (laer.js) viser sig kun kort, når det er et nyt mål, så der ellers kun står én linje */
let naestN='',naestT=-99;
const hudF=hud;hud=function(){hudF();const L=G.goal&&!G.hold&&!/^(start|bane|dag|revne)$/.test(G.area)?foelgbare():[],i=L.indexOf(fokusQ());
  set('foelg',L.length>1?L.length+'/'+i:'',()=>{$('qA').innerHTML=L.length>1?L.map((q,j)=>`<u class="${STORY.includes(q)?'':'side'}${j===i?' nu':''}"></u>`).join(''):''});
  const gq=G.goal&&(G.hold?G.hold.q:fokusQ());set('maalF',gq&&gq.n===G.goal[0]?opgSlags(gq):'',v=>{$('maal').classList.toggle('hist',v==='hist');$('maal').classList.toggle('side',v==='side')});
  const k=$('qN').textContent.replace(/[\d.,]+/g,'');if(k!==naestN||G.t<naestT){naestN=k;naestT=G.t}set('naestvis',G.goal&&!G.safe&&G.t-naestT>8?0:1,v=>$('qN').classList.toggle('stille',!v))};

const moreF=window.moreHook;window.moreHook=(b,d)=>{const q=Q[d.q];if(q&&/^(foelg|laeg|frem)$/.test(d.do)){SFX.ui();d.do==='foelg'?foelg(q):d.do==='laeg'?laegTilSide(q,1):tagFrem(q);last={};persist();draw();return true}return moreF?moreF(b,d):false};

/* linjen ved hjemkomst (maerker.js). Den venter, til stedets navn, belønninger og beskeder i siden er væk, og er kun tekst uden boks */
let hjemUr=0;
window.hjemVis=O=>{const b=$('hjem');if(!O.length){clearTimeout(hjemUr);b.hidden=true;return true}if(nivoNu()||optaget('sted')||optaget('gave')||optaget('klaret')||$('lines').children.length||samNu)return false;
  b.innerHTML=O.map(([k,s,t])=>`<span class="${k}"><b>${s}</b>${esc(tr(t))}</span>`).join('');b.hidden=true;void b.offsetWidth;b.hidden=false;friPlads(b);clearTimeout(hjemUr);hjemUr=setTimeout(()=>{b.hidden=true},TEGN.linje);return true};
