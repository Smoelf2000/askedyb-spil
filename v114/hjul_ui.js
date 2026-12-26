/* DREADKNELL: Lykkehjulets vindue. Til venstre hjulet, til højre indsatsen, præmierne med deres chance og knappen. Reglerne og alle tal står i hjul.js.
   Præmien er givet, før hjulet begynder at dreje. Vinduet viser det først, når hjulet står stille. */
const HJULU={tid:calm?.8:3.6,omgange:calm?1:4,
  // farve, det, der står i feltet (tekst eller tegn), og navnet i listen
  felt:{top:['#ff8a2a','*sun'],fem:['#d9a531','x5'],dob:['#a87d2b','x2'],igen:['#6d5a35','x1'],ting:['#3f5fae','*blade'],rune:['#7446a8','*thorn'],sten:['#23865a','*orb'],stoev:['#5b6b80','*hammer'],tom:['#1d1917','']}};
let hjSats='lille',hjR=null,hjVinkel=0,hjKoerer=0,hjNr=0,hjOrd='';
const hjNavn=(f,k)=>{const S=HJUL.sats[k];return f==='top'?S.op?'Legendarisk +'+S.op:S.top>3?'Legendarisk ting':'Ting fra et sæt':f==='ting'?S.ting>2?'Ting fra et sæt':S.ting>1?'Sjælden ting':'Magisk ting':f==='rune'?'Rune':f==='sten'?'Ædelsten':f==='stoev'?`${S.stoev} jernstøv`:f==='tom'?'Ingenting':`${fmt(hjulSats(k)*HJUL.gang[f])} guld`};
/* hjulet som én tegning: 30 lige store felter, det første øverst */
function hjulTegning(){const L=HJUL.felter,n=L.length,w=360/n,q=(r,a)=>{a=(a-90)*Math.PI/180;return`${(r*Math.cos(a)).toFixed(2)} ${(r*Math.sin(a)).toFixed(2)}`};
  return`<svg class="hj" viewBox="-104 -104 208 208" aria-hidden="true"><circle r="103" fill="#2a1d10"/><circle r="101" fill="none" stroke="#b98a3c" stroke-width="3"/><g id="hjG" transform="rotate(${hjVinkel})">${L.map((f,i)=>{const[c,t]=HJULU.felt[f],a=i*w;return`<path d="M0 0L${q(97,a-w/2)}A97 97 0 0 1 ${q(97,a+w/2)}Z" fill="${f==='tom'&&i%2?'#26211e':c}" stroke="#0c0a09" stroke-width=".8"/>${!t?'':t[0]==='*'?`<g transform="rotate(${a}) translate(-7.500 -85) scale(.625)" fill="#fff6e0">${IC[t.slice(1)]}</g>`:`<text transform="rotate(${a})" y="-72" text-anchor="middle" font-size="13" font-weight="700" fill="#fff6e0">${t}</text>`}`}).join('')}<circle r="60" fill="#14100d" opacity=".42"/><circle r="24" fill="#7a5522" stroke="#e0b96a" stroke-width="2"/><circle r="10" fill="#d8ab54"/></g><path d="M-7 -104h14L0 -88z" fill="#e8463a" stroke="#190504" stroke-width="1.500"/></svg>`}
function hjulVis(){if(!hjKoerer)hjR=null;$('hjul').innerHTML='';show('hjul');tegnHjul()}
const hjSvar=()=>{if(hjKoerer)return'<p class="hjs">Hjulet drejer</p>';const r=hjR;if(!r)return'<p class="hjs hint">Hvert felt har samme chance. De mørke felter er tomme.</p>';
  if(r.f==='tom')return`<p class="hjs tabt">${SUNEORD.tom[r.ord]}</p>`;
  if(r.it)return`<button class="hjs vandt" data-hj="se" style="--q:${r.it.k==='gem'?stenC(r.it):QC[r.it.q]}"><img src="${img(r.it)}" alt=""><span><small>${r.f==='top'?'Den store præmie':'Du vandt'}</small><b>${esc(iname(r.it))}</b></span></button>`;
  return`<p class="hjs vandt" style="--q:#ffd75e"><span><small>${r.f==='igen'?'Du fik indsatsen igen':'Du vandt'}</small><b>${r.stoev?`${r.stoev} jernstøv`:`${fmt(r.guld)} guld`}</b></span></p>`};
function tegnHjul(){const p=hjulSats(hjSats),n=HJUL.felter.length,pung=H.gold-(hjKoerer&&hjR?hjR.guld:0);
  const knap=hjKoerer?'<button class="btn" data-hj="stop">Stop hjulet</button>':H.gold<p?`<button class="btn" disabled>Du mangler ${fmt(p-H.gold)} guld</button>`:iTasken()>=BAL.bag?'<button class="btn" disabled>Tasken er fuld. Sælg noget først</button>':`<button class="btn" data-hj="drej">Drej for ${fmt(p)} guld</button>`;
  const hoejre=`<div class="hjsats" role="group" aria-label="Indsats">${Object.entries(HJUL.sats).map(([k,s])=>`<button data-sats="${k}" class="${hjSats===k?'on':''}" ${hjKoerer?'disabled':''}><b>${s.n}</b>${guld(hjulSats(k))}</button>`).join('')}</div>${hjSvar()}<ul class="hjl">${Object.keys(HJULU.felt).map(f=>`<li class="${hjR&&!hjKoerer&&hjR.f===f?'ramt':''}"><i style="background:${HJULU.felt[f][0]}"></i><b>${hjNavn(f,hjSats)}</b><span>${hjulAntal(f)} af ${n}</span></li>`).join('')}</ul><div class="row act2">${knap}</div>`;
  if(!$('hjG'))$('hjul').innerHTML=`<div class="panel big">${head('Lykkehjulet','<span class="pung"></span>')}<div class="body two butik hjul"><section>${hjulTegning()}</section><section class="det"></section></div></div>`;
  $('hjul').querySelector('.pung').innerHTML=guld(pung);$('hjul').querySelector('.det').innerHTML=hoejre}
/* drejer til feltet r.nr og standser et tilfældigt sted inde i det */
function hjulKoer(r){const w=360/HJUL.felter.length,fra=hjVinkel%360,maal=-r.nr*w+(Math.random()-.5)*w*.76,til=fra+360*HJULU.omgange+((maal-fra)%360+360)%360,t0=performance.now(),nr=++hjNr;let sidst=0;hjKoerer=1;
  const trin=t=>{if(nr!==hjNr)return;const k=Math.min(1,Math.max(0,t-t0)/(HJULU.tid*1000)),v=hjVinkel=fra+(til-fra)*(1-Math.pow(1-k,3.2)),g=$('hjG');if(g)g.setAttribute('transform',`rotate(${v.toFixed(2)})`);const f=Math.floor(v/w+.5);if(f!==sidst){sidst=f;if(!$('hjul').hidden)SFX.ui()}if(k<1)requestAnimationFrame(trin);else hjulFaerdig()};
  hjulKoer.til=til;requestAnimationFrame(trin)}
function hjulFaerdig(){if(!hjKoerer)return;hjNr++;hjKoerer=0;hjVinkel=hjulKoer.til;const r=hjR,g=$('hjG');if(g)g.setAttribute('transform',`rotate(${hjVinkel.toFixed(2)})`);
  if(r.it){SFX.rare(r.it.k==='gem'?2:r.it.q);if(r.f==='top'&&r.it.q>3)SFX.legende()}else if(r.guld)SFX.gold();else if(r.stoev)SFX.item();
  if(!$('hjul').hidden)tegnHjul();else if(r.f!=='tom')toast('Du vandt',r.it?iname(r.it):r.stoev?`${r.stoev} jernstøv`:`${fmt(r.guld)} guld`,'#ffd75e');
  hjOrd=r.f==='top'?SUNEORD.top:r.f==='tom'||r.f==='igen'?'':pick(SUNEORD.vundet)}
/* når vinduet er lukket, siger Sune noget om det over hovedet */
HOOK.push(t=>{if(t!=='tick'||!hjOrd||G.mode!=='play')return;const n=G.area==='camp'&&G.npcs.find(n=>n.id==='sune');if(n)sig(n,hjOrd,.6);hjOrd=''});
const uiHj=window.uiHook;window.uiHook=(b,d)=>{if(!b.closest('#hjul'))return uiHj?uiHj(b,d):false;
  if(d.sats&&!hjKoerer){hjSats=d.sats;hjR=null;SFX.ui()}
  else if(d.hj==='drej'&&!hjKoerer){const r=hjulDrej(hjSats);if(!r)return true;r.ord=Math.floor(Math.random()*SUNEORD.tom.length);hjR=r;SFX.gold();calc();hjulKoer(r)}
  else if(d.hj==='stop'){hjulFaerdig();return true}
  else if(d.hj==='se'&&hjR&&hjR.it){const it=hjR.it;menu('gear');const n=H.bag.indexOf(it);if(n>=0){sel=n;draw()}return true}
  else return true;
  tegnHjul();return true};
