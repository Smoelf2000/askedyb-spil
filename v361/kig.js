/* DREADKNELL: se tingen, før man køber den eller tager imod den, og mærkerne over dem, der giver eller sælger.
   kigTing(i,slot)  tingen stort med sit eget maleri, helten med den på, og alle tal mod det, han har på nu (info i ui.js). Bruges i Ylvas vindue og hos dagens gæst
   udstil(o)        viser det, en gæst har med, i købmandens vindue: {hvem, L: tingene, slot: [pladserne], pris: guld eller intet, knap: ordet på knappen, tag(n): giver 1, når den er taget}
   TEGNV            de to malede mærker: en gave er en pakke med bånd (gratis), og et skilt med en mønt betyder, at noget er til salg. maerke() i ui.js bruger dem, når et mærke har et tredje led */
const KIG={px:320,hel:{at:[0,.93,0],span:2.02},dele:{h:{at:[0,1.56,0],span:.92},b:{at:[0,.5,0],span:1.15}},ny:0},kigB={};
/* helten med tingen på. Tom, når tingen ikke kan ses på ham (smykker og sten), eller figuren ikke er hentet */
function kigBillede(i,slot){if(!i||!'whagb'.includes(i.k)||!egen(i)||!h3d(H.cls))return'';const s=slot||slotFor(i),g=H.gear,f=g[s],l=H.look,X=h3d(H.cls),K=LOOK.KLASSE[H.cls];
  g[s]=i;if(l&&i.k!=='w')H.look={...l,[i.k==='h'?'hoved':'dragt']:null};
  try{const ny=()=>{clearTimeout(KIG.ny);KIG.ny=setTimeout(()=>{if(!$('shop').hidden)drawShop()},30)},w=VAABEN.til(g.w,ny),sk=K.skjold?VAABEN.til(VAABEN.skjold(),ny):'',k=[H.cls,i.k,HELT3D.noegle(),w,sk].join('|');if(kigB[k])return kigB[k];
    const med=[];if(w)for(const h of K.to?['R','L']:[K.bue?'L':'R'])med.push([h,w]);if(sk)med.push(['L',sk]);
    const u=GFX.icon('',{size:KIG.px,rot:[.04,-.4,0],h3:X,med:X.haand?med.map(([h,n])=>kigVaaben(X,h,n)).filter(Boolean):[],...(KIG.dele[i.k]||KIG.hel)});
    if((w||!VAABEN.navn(g.w))&&(sk||!K.skjold)){const L=Object.keys(kigB);if(L.length>24)delete kigB[L[0]];kigB[k]=u}return u}
  finally{g[s]=f;H.look=l}}
/* våbnet i hånden, som figuren står i sit billede. Grebet er det samme som i arm() i look.js */
const kigF={};
function kigVaaben(X,h,n){const M=X.haand(h),m=M&&VAABEN.byg(n);if(!m)return null;const[,k,q]=n.split(':'),W=VAABEN.FIG[k],t=VAABEN.trin(k,+q);
  m.material=kigF[k+q]||(kigF[k+q]=new THREE.MeshStandardMaterial({map:W.tex[0],normalMap:W.tex[1],roughnessMap:W.tex[2],metalnessMap:W.tex[2],metalness:.7,color:new THREE.Color(...t.f).multiplyScalar(W.lys)}));
  m.position.set(h==='L'?.065:-.065,-.012,.01);if(k==='skjold'){m.position.set(-.05,.05,0);m.rotation.set(0,.1,Math.PI/2)}else if(VAABEN.art(k)==='bue')m.quaternion.set(.5,.5,.5,.5);
  if(h==='L'&&LOOK.KLASSE[H.cls].to)m.scale.x=-Math.abs(m.scale.x);m.updateMatrix();m.matrix.premultiply(M);m.matrix.decompose(m.position,m.quaternion,m.scale);
  // armene hænger, så klingen skal pege ned foran benet, og stav, le og bue skal stå op
  if(k!=='skjold'){if(!m.geometry.boundingBox)m.geometry.computeBoundingBox();const b=m.geometry.boundingBox,V=()=>new THREE.Vector3(),c=b.getCenter(V()),z=b.getSize(V()),n=z.x>z.y&&z.x>z.z?'x':z.y>z.z?'y':'z',d=V();d[n]=(c[n]<0?-1:1)*Math.sign(m.scale[n]);d.applyQuaternion(m.quaternion);
    const op=/^(stav|le|bue)$/.test(VAABEN.art(k)),s=h==='L'?1:-1;m.quaternion.premultiply(new THREE.Quaternion().setFromUnitVectors(d.normalize(),new THREE.Vector3(s*(op?.1:.34),op?1:-.86,op?.12:.38).normalize()))}
  return m}
const kigTing=(i,slot)=>{const u=kigBillede(i,slot),l=H.look||{},skjult=u&&i.k!=='w'&&l[i.k==='h'?'hoved':'dragt'];
  return`<div class="kig"><div class="stil" style="--q:${i.k==='gem'?stenC(i):QC[i.q]}"><span class="bb"><img class="kigt" src="${img(i)}" alt=""></span><div><h3>${esc(iname(i))}${pilTil(i,slot)}</h3>${tingUnder(i)}</div>${u?`<span class="bb"><img class="kigh" src="${u}" alt=""><small>På dig</small></span>`:''}</div>${info(i,false,slot,1)}${skjult?'<p class="hint">Du har valgt et andet udseende under Karakter. Det skjuler den her, til du vælger det fra.</p>':''}</div>`};

/* ---------- Det, en gæst har med ---------- */
let udst=null;
function udstil(o){udst=o;butFane='gaest';bFl=null;sSel=0;$('shop').innerHTML='';show('shop');drawShop()}
const udstKnap=(o,i)=>o.pris&&H.gold<o.pris?`<button class="btn" disabled>Du mangler ${fmt(o.pris-H.gold)} guld</button>`:!o.paa&&!plads(i)?`<button class="btn" disabled>${i.k==='gem'?'Pungen er fuld':'Tasken er fuld. Sælg noget først'}</button>`:`<button class="btn" data-do="gtag">${o.pris?`Køb for ${fmt(o.pris)} guld`:o.knap}</button>`;
BUT.gaest=()=>{const o=udst,i=o.L[sSel],s=o.slot&&o.slot[sSel];
  return[`<div class="varer en">${o.L.map((v,n)=>vare(v,n,o.pris||0,'',o.pris?'':'<em class="gratis">Gratis</em>')).join('')}</div>${o.L.length>1?'<p class="hint">Du kan tage én af dem.</p>':o.pris&&i&&i.pw?`<p class="pw">${POW[i.pw]}</p>`:''}`,   // en enkelt vare viser sin kraft her, for på små skærme ligger den under knappen til højre

    i?kigTing(i,s)+(o.pris&&H.gold<o.pris?bar(H.gold,o.pris):'')+`<div class="row act2">${udstKnap(o,i)}</div>`:'<p class="hint">Tryk på en ting for at se den.</p>']};

/* ---------- Mærkerne ---------- */
const TEGNV={
  /* en pakke i lærred med rødt bånd og sløjfe */
  gave(c){const g=(x0,y0,x1,y1,...f)=>{const q=c.createLinearGradient(x0,y0,x1,y1);f.forEach((v,i)=>q.addColorStop(i/(f.length-1),v));return q},P=(f,...p)=>{c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=f;c.fill()};
    c.lineJoin='round';c.strokeStyle='#120a05';c.lineWidth=7;c.beginPath();c.rect(25,50,50,34);c.rect(20,38,60,15);c.stroke();
    c.fillStyle=g(25,0,75,0,'#f3dfb4','#d3b27a','#8a6a3e');c.fillRect(25,50,50,34);c.fillStyle='#3a240e66';c.fillRect(25,53,50,4);c.fillStyle=g(20,36,80,54,'#fff0cb','#dfc088','#9c7a48');c.fillRect(20,38,60,15);
    c.fillStyle=g(43,0,57,0,'#ff6a5a','#c8222a','#7d0f1c');c.fillRect(43,38,14,46);c.fillStyle='#ffb0a055';c.fillRect(45,38,3,46);
    for(const s of[-1,1]){c.beginPath();c.moveTo(50,37);c.bezierCurveTo(50+s*8,14,50+s*30,12,50+s*30,25);c.bezierCurveTo(50+s*30,35,50+s*14,38,50,37);c.closePath();c.strokeStyle='#120a05';c.lineWidth=7;c.stroke();c.fillStyle=g(50,14,50+s*26,38,'#ff7a68','#c8222a','#8a1220');c.fill();c.beginPath();c.moveTo(50+s*7,33);c.bezierCurveTo(50+s*13,21,50+s*22,20,50+s*23,26);c.bezierCurveTo(50+s*22,31,50+s*14,33,50+s*7,33);c.fillStyle='#5c0a16';c.fill()}
    c.beginPath();c.ellipse(50,36,7,6,0,0,7);c.fillStyle=g(43,30,57,42,'#ff9a88','#b41c26');c.fill();c.lineWidth=1.5;c.strokeStyle='#5c0a16';c.stroke()},
  /* et udhængsskilt af træ med en guldmønt */
  salg(c){const g=(x0,y0,x1,y1,...f)=>{const q=c.createLinearGradient(x0,y0,x1,y1);f.forEach((v,i)=>q.addColorStop(i/(f.length-1),v));return q},plade=()=>{c.beginPath();c.moveTo(20,32);c.lineTo(80,32);c.lineTo(80,72);c.lineTo(66,86);c.lineTo(34,86);c.lineTo(20,72);c.closePath()};
    c.lineJoin='round';c.lineCap='round';for(const[f,w]of[['#0d0805',9],['#a8a29a',3.500]]){c.strokeStyle=f;c.lineWidth=w;c.beginPath();c.moveTo(17,15);c.lineTo(83,15);c.moveTo(31,16);c.lineTo(31,32);c.moveTo(69,16);c.lineTo(69,32);c.stroke()}
    plade();c.strokeStyle='#0d0805';c.lineWidth=8;c.stroke();c.fillStyle=g(20,30,80,88,'#a9713c','#7a4a22','#4b2a12');c.fill();c.save();plade();c.clip();c.strokeStyle='#2c160866';c.lineWidth=2;for(const y of[46,60,74]){c.beginPath();c.moveTo(18,y);c.lineTo(82,y-1);c.stroke()}c.restore();plade();c.strokeStyle='#d8a65c';c.lineWidth=2.500;c.stroke();
    c.beginPath();c.arc(50,58,20,0,7);c.strokeStyle='#1c0e04';c.lineWidth=5;c.stroke();c.fillStyle=g(34,40,66,78,'#fff3b0','#f4c53e','#a86a10');c.fill();c.beginPath();c.arc(50,58,14.500,0,7);c.strokeStyle='#9a5f0c';c.lineWidth=2;c.stroke();
    c.beginPath();c.moveTo(50,47);c.lineTo(55,58);c.lineTo(50,69);c.lineTo(45,58);c.closePath();c.fillStyle='#8a520a';c.fill();c.beginPath();c.arc(43,50,3,0,7);c.fillStyle='#fffbe0cc';c.fill()}};
const TEGNVF={gave:'150,255,190',salg:'255,190,80'},tegnvB={};
/* malet én gang med glød. r er halvdelen af mærkets højde */
function tegnVare(c,k,x,y,r){let b=tegnvB[k];if(!b){b=tegnvB[k]=document.createElement('canvas');b.width=b.height=210;const q=b.getContext('2d'),g=q.createRadialGradient(105,108,20,105,108,105);g.addColorStop(0,`rgba(${TEGNVF[k]},.6)`);g.addColorStop(.55,`rgba(${TEGNVF[k]},.2)`);g.addColorStop(1,`rgba(${TEGNVF[k]},0)`);q.fillStyle=g;q.fillRect(0,0,210,210);q.translate(30,30);q.scale(1.5,1.5);TEGNV[k](q)}
  const s=r*3.500;c.drawImage(b,x-s/2,y-s/2,s,s)}
