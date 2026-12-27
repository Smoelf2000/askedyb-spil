/* Askedyb: vinduet hos Brok. Fire faner: Forstærk, Runer, Kræfter og Smed nyt. Reglerne bag knapperne står i runer.js (SMED og PRIS). */
let mSel='w',smFane='op',smOrd=0,smKraft=null,smNy='w';
const FANER={op:'Forstærk',rune:'Runer',kraft:'Kræfter',ny:'Smed nyt'};
const pris=p=>p[1]?`${fmt(p[0])} guld og ${fmt(p[1])} jernstøv`:`${fmt(p[0])} guld`;
const smKnap=(act,txt,p,ok=true,alt='')=>`<button class="btn${alt?' alt':''}" data-sm="${act}" ${ok&&raad(p)?'':'disabled'}>${txt} for ${pris(p)}</button>`;
/* tingen, der er valgt: en plads på helten eller et nummer i tasken */
const smTing=()=>typeof mSel==='number'?H.bag[mSel]:H.gear[mSel];
const gearGrid=(c='smg')=>`<div class="grid ${c}">${Object.keys(SLOTS).map(k=>{const c=cell(H.gear[k],k,mSel===k,SLOTS[k]);return smFane==='op'&&flytValg(k).length?c.replace('class="it','class="it fl'):c}).join('')}</div>`;
const punge=()=>H.bag.reduce((o,i)=>{if(i.k==='gem'&&isRune(i))o[i.g]=(o[i.g]||0)+1;return o},{});
const rn=(g,n)=>`<span class="rune${n?'':' tom'}" style="--q:${RUNER[g][1]}"><img src="${img({k:'gem',ic:'tomb',g,t:0,q:2,lv:1})}" alt="">${RUNER[g][0]}${n>1?` ×${n}`:''}</span>`;
/* et billede af den slags ting, Brok kan smede. Det er det samme, så længe spillet er åbent */
const smB={},smBil=k=>img(smB[H.cls+k]||(smB[H.cls+k]=makeItem(H.lvl,{k,q:2})));
function smith(){if(!kan({op:'smed',rune:'runer'}[smFane]||smFane))smFane='op';if(!smTing())mSel='w';show('smith');drawSmith()}
/* hvad helten selv får ud af en forstærkning: de store tal før og efter */
function opVis(it){const t=()=>[['Skade',S.dmg],['Liv',S.hp],['Rustning',S.arm]],a=t();it.up=(it.up||0)+1;calc();const b=t();it.up--;calc();return`<p class="opv">${a.map((x,i)=>Math.round(b[i][1])>Math.round(x[1])?`<span>${livOrd(x[0])} <b>${fmt(x[1])}</b> → <b class="up">${fmt(b[i][1])}</b></span>`:'').join('')}</p>`}
function flytVis(k){const g=H.gear[k],L=flytValg(k),f=v=>`<b class="${v>.004?'up':v<-.004?'dn':''}">${v>0?'+':v<0?'−':''}${Math.abs(v*100).toFixed(0)} %</b>`;return L.length?`<h4 class="flh">Flyt plusser</h4>${L.map(({n,nyt,c,i,p})=>`<div class="fly"><img src="${img(i)}" alt="" style="--q:${QC[i.q]}"><span><b style="color:${QC[i.q]}">${esc(i.n)}</b><small>+${i.up||0} → <b>+${g.up||0}</b></small></span><p class="cmp"><span>Skade ${f(c[0])}</span><span>Overlevelse ${f(c[1])}</span></p><button class="btn alt" data-sm="flyt" data-n="${n}" ${raad(p)?'':'disabled'}>${nyt?'Flyt, og tag den på':'Flyt til det, du har på,'} for ${pris(p)}</button></div>`).join('')}<p class="hint">De to ting bytter plusser. Bagefter kan du sælge den gamle.</p>`:''}
const smSide={
  op(){const it=smTing(),gm={};H.bag.forEach(i=>{if(i.k==='gem'&&!isRune(i)&&i.t<2&&!erLaast(i)){const k=i.g+i.t;gm[k]=gm[k]||{n:0,g:i.g,t:i.t};gm[k].n++}});const mg=Object.values(gm).filter(x=>x.n>2);
    let h='<p class="hint">Der er ikke noget her endnu.</p>';
    if(it&&it.k!=='gem'){const u=it.up||0,mx=upMax(),so=it.so||[];
      h=info(it,1).replace('<ul',()=>(u<mx?opVis(it)+`<div class="row opk">${smKnap('op',`Forstærk til +${u+1}`,PRIS.op(it))}</div>`:'')+(typeof mSel==='string'?flytVis(mSel):'')+'<ul')+`<div class="row">${u>=mx?`<button class="btn" disabled>${mx<SMEDJE.max2?`Kan blive bedre fra niveau ${SMEDJE.op2.lv}`:'Kan ikke blive bedre'}</button>`:''}${kan('sten')&&'wah'.includes(it.k)&&so.length<2?smKnap('hul','Bor et hul',PRIS.hul(it),1,1):''}${so.some(Boolean)?smKnap('tom','Tag stenene ud',PRIS.tom(),1,1):''}${canRef(it)?`<button class="btn alt" data-sm="ref" ${H.gold<refC(it)?'disabled':''}>Byt ${val(weak(it),it.s[weak(it)])} ud for ${fmt(refC(it))} guld</button>`:''}</div><p class="hint">Hver forstærkning gør alle tal på tingen 10 % bedre. Fra +${SMEDJE.max} koster det også jernstøv.</p>`}
    return[`<p class="sub">Her gør dit guld dig stærkere. Vælg dit yndlingsudstyr.</p>${gearGrid()}${mg.map(x=>`<button class="btn alt" data-merge="${x.g},${x.t}">Smelt 3 ${GQ[x.t].toLowerCase()} ${GEMS[x.g][0].toLowerCase()} til 1 ${GQ[x.t+1].toLowerCase()}</button>`).join('')}`,h]},
  rune(){const P=punge(),o=RUNEORD[smOrd],it=H.gear[o.k],har=harRuner(o),nok=har.every(Boolean),so=it&&it.so||[],fuld=so.some(Boolean),sat=it&&ordI(it)===o,w=SLOTS[o.k].toLowerCase();
    const mg=Object.keys(RUNER).filter(g=>H.bag.filter(i=>i.k==='gem'&&i.g===g&&!erLaast(i)).length>2&&RUNER[g][6]>1);
    const hv=sat?'Runeordet sidder i dit udstyr.':!it?`Du har ikke noget på som ${w}.`:so.length<2?`Dit ${w} skal have to huller. Brok kan bore dem.`:!nok?'Du mangler en rune. De falder fra udvalgte fjender, bosser og kister.':fuld?'Hullerne er optaget. Lad Brok tage stenene ud først.':'';
    return[`<div class="runer">${Object.keys(RUNER).map(g=>rn(g,P[g]||0)).join('')}</div>${mg.map(g=>`<button class="btn alt" data-smelt="${g}" ${raad(PRIS.rune())?'':'disabled'}>Smelt 3 ${RUNER[g][0]} til en sjældnere rune for ${pris(PRIS.rune())}</button>`).join('')}<div class="ordl">${RUNEORD.map((x,n)=>`<button class="ordb${n===smOrd?' sel':''}${harRuner(x).every(Boolean)?' kan':''}" data-ord="${n}"><b>${x.n}</b><small>${SLOTS[x.k]}</small>${x.r.map(g=>`<i style="background:${P[g]?RUNER[g][1]:'#000'};border-color:${RUNER[g][1]}"></i>`).join('')}</button>`).join('')}</div>`,
      `<h3 style="--q:#ffd75e">${o.n}</h3><p class="sub">Runeord til ${w}</p><p>${o.r.map(g=>rn(g,P[g]||0)).join(' ')}</p><ul class="st">${Object.entries(o.s).map(([k,v])=>`<li>${val(k,v)}</li>`).join('')}</ul><p class="pw">${POW[o.pw]}</p>${it?`<p class="sub">Sættes i ${esc(iname(it))}</p>`:''}<div class="row"><button class="btn" data-sm="ord" ${hv?'disabled':''}>Sæt runerne i</button>${it&&'wah'.includes(it.k)&&so.length<2?smKnap('hulo','Bor et hul',PRIS.hul(it),1,1):''}${fuld&&!sat?smKnap('tomo','Tag stenene ud',PRIS.tom(),1,1):''}</div>${hv?`<p class="hint">${hv}</p>`:''}`]},
  kraft(){const bog=H.kraft||[],led=H.bag.map((i,n)=>[i,n]).filter(([i])=>i.pw),it=smTing(),vb=typeof mSel==='number';let h;
    if(vb&&it&&it.pw){const kendt=bog.includes(it.pw);h=info(it,1)+`<div class="row">${smKnap('udtraek','Skriv kraften i bogen',PRIS.udtraek(),!kendt&&!erLaast(it))}</div><p class="hint">${!it.laas&&iBuild(it)?'Den ting hører til et af dine builds, så Brok rører den ikke. ':erLaast(it)?'Du har låst den ting. Lås den op i tasken, hvis Brok skal bruge den.':kendt?'Den kraft står allerede i din bog.':'Tingen går til grunde, men kraften er din for altid.'}</p>`}
    else if(smKraft&&bog.includes(smKraft)){const g=H.gear[mSel],ok=g&&g.q>1&&g.pw!==smKraft&&g.pw2!==smKraft;
      h=`<p class="pw">${POW[smKraft]}</p><p class="sub">Vælg det udstyr, kraften skal ind i. Det skal være sjældent eller bedre.</p>${gearGrid('sm8')}${g?`<h3 style="--q:${QC[g.q]}">${esc(iname(g))}</h3>${g.pw2&&g.pw2!==smKraft?`<p class="hint">Erstatter: ${POW[g.pw2]}</p>`:''}`:''}<div class="row">${smKnap('indgraver','Indgraver',PRIS.indgraver(),ok&&powOk(smKraft))}</div>`}
    else h='<p class="hint">Tag en legendarisk ting fra tasken og lad Brok skrive dens kraft i din bog. Bagefter kan kraften indgraveres i andet udstyr, så tit du vil.</p>';
    return[`<p class="sub">Legendariske ting i tasken</p>${led.length?`<div class="grid smg">${led.map(([i,n])=>cell(i,n,mSel===n)).join('')}</div>`:'<p class="hint">Du har ingen lige nu.</p>'}<p class="sub">Din bog, ${bog.length} af ${new Set(UNI.map(u=>u.pw).filter(p=>p&&powOk(p))).size} kræfter</p><div class="ordl een">${bog.map(k=>`<button class="ordb${smKraft===k&&!vb?' sel':''}" data-kraft="${k}"><b>${POW[k]}</b></button>`).join('')}</div>`,h]},
  ny(){const st=Object.entries(SETS).filter(([,z])=>!z.cl||z.cl===H.cls),z=SETS[smNy],p=z?PRIS.del():PRIS.ny(),fuld=iTasken()>=BAL.bag,lav=z&&z.lv>H.lvl+2;
    return[`<p class="sub">Hvad skal Brok lave?</p><div class="frm">${Object.keys(SLOTS).filter(k=>k!=='r2').map(k=>`<button class="ordb${smNy===k?' sel':''}" data-ny="${k}"><img src="${smBil(k)}" alt=""><b>${SLOTS[k]}</b></button>`).join('')}</div><p class="sub">Eller en del til et sæt</p><div class="ordl">${st.map(([k,x])=>`<button class="ordb${smNy===k?' sel':''}" data-ny="${k}"><img src="${smBil(Object.keys(x.p)[0])}" alt=""><b>${x.n}</b><small>${S.sets[k]||0} af 4 på</small></button>`).join('')}</div>`,
      z?`<div class="stil" style="--q:${QC[3]}"><span class="bb"><img src="${smBil(Object.keys(z.p)[0])}" alt=""></span><div><h3>${z.n}</h3><p class="sub">Du får helst en del, du ikke har i forvejen.</p></div></div><p class="set">2 dele: ${Object.entries(z.two).map(a=>val(...a)).join(', ')}<br>4 dele: ${Object.entries(z.four).map(a=>val(...a)).join(', ')}${z.pw?`<br>${POW[z.pw]}`:''}</p><div class="row">${smKnap('ny','Smed en del',p,!fuld&&!lav)}</div>${lav?`<p class="hint">Du skal være niveau ${z.lv-2}.</p>`:fuld?'<p class="hint">Tasken er fuld.</p>':''}`
       :`<div class="stil" style="--q:${QC[2]}"><span class="bb"><img src="${smBil(smNy)}" alt=""></span><div><h3>${SLOTS[smNy]}</h3><p>Altid sjælden eller bedre og et niveau over dig selv. En gang imellem bliver det en legendarisk ting.</p></div></div><div class="row">${smKnap('ny','Smed den',p,!fuld)}</div>${fuld?'<p class="hint">Tasken er fuld.</p>':''}<p class="hint">Jernstøv får du, når du sælger udstyr, du ikke skal bruge.</p>`]}};
function drawSmith(){const[a,b]=smSide[smFane]();const gl=$('smith').querySelectorAll('.body>section'),sc=gl.length?[gl[0].scrollTop,gl[1].scrollTop]:[0,0];
  $('smith').innerHTML=`<div class="panel big">${head('Broks esse',`<nav>${Object.entries(FANER).filter(([k])=>kan({op:'smed',rune:'runer'}[k]||k)).map(([k,n])=>`<button class="${smFane===k?'on':''}" data-fane="${k}">${n}</button>`).join('')}</nav><span class="pung">${matTal('guld',`${mynt('coins')}<b>${fmt(H.gold)}</b>`,'gold')}${matTal('stoev',`${mynt('stoev')}<b>${fmt(H.stoev||0)}</b>`,'stoev')}</span>`,'brok')}<div class="body two smed"><section>${a}</section><section class="det">${b}</section></div></div>`;
  $('smith').querySelectorAll('.body>section').forEach((s,i)=>s.scrollTop=sc[i])}
/* alle tryk i Broks vindue */
function smedTryk(b,d){let r;const it=smTing(),nyt=(i,l=1)=>{SFX.forge();if(i&&i.k&&i.q!==undefined)toast('',iname(i),i.k==='gem'?stenC(i):QC[i.q]);if(l&&i&&i.q>2)SFX.rare(i.q)};
  if(d.fane){smFane=d.fane;if(typeof mSel==='number'&&smFane!=='kraft')mSel='w';SFX.ui();$('smith').innerHTML=''}
  else if(d.ord!==undefined){smOrd=+d.ord;SFX.ui()}
  else if(d.kraft){smKraft=d.kraft;if(typeof mSel==='number')mSel='w';SFX.ui()}
  else if(d.ny){smNy=d.ny;SFX.ui()}
  else if(d.i!==undefined){mSel=/^\d+$/.test(d.i)?+d.i:d.i;SFX.ui()}
  else if(d.smelt){if(r=SMED.rune(d.smelt))nyt(r)}
  else if(d.merge){const[g,t]=d.merge.split(',');let n=3;H.bag=H.bag.filter(i=>!(n&&i.k==='gem'&&i.g===g&&i.t==t&&!erLaast(i)&&n--));H.bag.push({k:'gem',ic:'gem',g,t:+t+1,q:1,lv:H.lvl});SFX.rare(2)}
  else if(d.sm==='op'){if(SMED.op(it))SFX.forge()}
  else if(d.sm==='flyt'){const n=+d.n,i=H.bag[n],g=H.gear[mSel],v=flytValg(mSel).find(x=>x.n===n);if(v&&(v.nyt?SMED.flyt(g,i):SMED.flyt(i,g))){if(v.nyt){H.gear[mSel]=i;H.bag[n]=g;if(mSel==='w')GFX.drop(G.p);ev('wear')}SFX.forge();SFX.rare(3);toast(iname(H.gear[mSel]),'Plusserne er flyttet','#ffd75e')}}
  else if(d.sm==='hul'){if(SMED.hul(it))SFX.forge()}
  else if(d.sm==='tom'){if(SMED.tom(it))SFX.forge()}
  else if(d.sm==='hulo'){if(SMED.hul(H.gear[RUNEORD[smOrd].k]))SFX.forge()}
  else if(d.sm==='tomo'){if(SMED.tom(H.gear[RUNEORD[smOrd].k]))SFX.forge()}
  else if(d.sm==='ref'){H.gold-=refC(it);const q=reforge(it);SFX.forge();if(q)toast('',val(q[1],it.s[q[1]]),'#ffd75e')}
  else if(d.sm==='ord'){const o=RUNEORD[smOrd];if(SMED.ord(H.gear[o.k],o)){SFX.forge();SFX.rare(4);toast('Runeord',o.n,'#ffd75e');ev('runeord',o)}}
  else if(d.sm==='udtraek'){if(r=SMED.udtraek(mSel)){smKraft=r;mSel='w';SFX.forge();SFX.rare(4);ev('udtraek',r)}}
  else if(d.sm==='indgraver'){if(SMED.indgraver(it,smKraft)){SFX.forge();SFX.rare(3);toast('',iname(it),QC[it.q])}}
  else if(d.sm==='ny'){r=SETS[smNy]?SMED.del(smNy):SMED.ny(smNy);if(r)nyt(r)}
  else return false;
  calc();persist();drawSmith();return true}
