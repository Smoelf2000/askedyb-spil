/* DREADKNELL: købmandens vindue. Tre dele: Køb, Sælg og Eliksirer. Reglerne og priserne står i handel.js (HANDL, HANDEL, dagensFund). */
let stock=[],sSel=null,butGjort=[],butFane='koeb',bFl=null;   // bFl: de ting, der er valgt, når man sælger flere på én gang, ellers null
/* butGjort er det, man har gjort, siden fanen blev åbnet, så det kan fortrydes, det sidste først: {s: salget} eller {k: købet}. Både knapperne og trækket (traekting.js) går gennem butSaelg og butKoeb */
const fortrydKan=()=>{const r=butGjort.at(-1);return!!r&&(r.s?kanFortryd(r.s):kanFortrydKoeb(r.k))},fortrydKnap=()=>fortrydKan()?`<button class="btn alt skram" data-do="fortryd">${butGjort.at(-1).s?'Fortryd salget':'Fortryd købet'}</button>`:'';
function butSaelg(L){L=L.filter(i=>!erLaast(i));if(!L.length)return false;const r=saelgListe(L);butGjort.push({s:r});SFX.gold();toast('',r.s?`+${fmt(r.g)} guld, +${r.s} jernstøv`:`+${fmt(r.g)} guld`,'#ffd75e');sSel=null;return true}
/* Flere på én gang, som i kisten (kiste.js): de valgte huskes som ting, og det, der er låst eller ikke er i tasken mere, er ikke valgt */
const butValgt=()=>bFl?bFl=bFl.filter(i=>H.bag.includes(i)&&!erLaast(i)):[];
function butVaelg(i){if(!i)return'';if(erLaast(i))return laastOrd(i);const A=butValgt(),n=A.indexOf(i);if(n<0)A.push(i);else A.splice(n,1);return''}
// "Vælg alle" tager ikke det med, der er bedre end ens eget eller svendens. Det skal man selv trykke på
const butAlle=()=>H.bag.filter(i=>!erLaast(i)&&!better(i)&&!svBedre(i));
const varePris=n=>n==='fund'?dagensFund().pris:cost(stock[n]);
function butKoeb(n){const p=varePris(n),i=n==='fund'?HANDL.fund():HANDL.koeb(stock,n);if(!i)return null;butGjort.push({k:{i,p,n,f:H.dagF}});SFX.gold();SFX[i.q>1?'rare':'item'](i.q);toast('',iname(i),i.k==='gem'?stenC(i):QC[i.q]);sSel=null;return i}
const BUTF={koeb:'Køb',saelg:'Sælg',eliksir:'Eliksirer'};
const guld=n=>`<span class="pris">${typeof mynt==='function'&&mynt('coins')||svg('moent')}<b>${fmt(n)}</b></span>`;
/* det, der er slået op, når man kommer: dagens fund, ellers den første vare, der er bedre end ens eget */
const foersteVare=()=>{const f=G.safe&&kan('fund')?dagensFund():null;return f&&!f.solgt?'fund':Math.max(0,stock.findIndex(better))};
function shop(){if(!stock.length||stock.lv!==H.lvl||stock.cls!==H.cls){stock=nyeVarer();stock.lv=H.lvl;stock.cls=H.cls}butFane='koeb';butGjort=[];bFl=null;if(G.safe){dagensFund();persist()}sSel=foersteVare();$('shop').innerHTML='';show('shop');drawShop()}
/* en knap, der altid siger, hvorfor den ikke kan trykkes på */
const koebKnap=(d,txt,p,alt='')=>H.gold<p?`<button class="btn${alt}" disabled>Du mangler ${fmt(p-H.gold)} guld</button>`:iTasken()>=BAL.bag?`<button class="btn${alt}" disabled>Tasken er fuld. Sælg noget først</button>`:`<button class="btn${alt}" data-do="${d}">${txt} for ${fmt(p)} guld</button>`;
const koebRaekke=(i,p)=>`<div class="row act2">${better(i)&&H.gold>=p&&iTasken()<BAL.bag?koebKnap('buyon','Køb og tag på',p)+`<button class="btn alt smal" data-do="buy">Kun køb</button>`:koebKnap('buy','Køb',p)}</div>`;
const vare=(i,n,p,x='',y='')=>`<button class="vare${sSel===n?' sel':''}${x}" data-v="${n}" style="--q:${i.k==='gem'?stenC(i):QC[i.q]}"><span class="vb"><img src="${img(i)}" alt=""></span><span class="vt"><b>${esc(iname(i))}</b>${y||guld(p)}</span>${better(i)?'<u>▲</u>':svBedre(i)?'<u class="sv">▲</u>':''}</button>`;
const BUT={
  koeb(){const f=G.safe&&kan('fund')?dagensFund():null,i=sSel==='fund'?f&&f.i:stock[sSel];
    const F=f?`<button class="fund${sSel==='fund'?' sel':''}${f.solgt?' solgt':''}" data-v="fund" style="--q:${QC[4]}"><span class="vb"><img src="${img(f.i)}" alt=""></span><span class="vt"><small>Dagens fund</small><b>${esc(iname(f.i))}</b>${f.solgt?'<em>Solgt. Der kommer et nyt i morgen</em>':guld(f.pris)}</span>${!f.solgt&&better(f.i)?'<u>▲</u>':''}</button>`:'';
    return[F+`<div class="varer">${stock.map((v,n)=>vare(v,n,cost(v))).join('')}${kan('fund')?`<button class="vare chance${sSel==='chance'?' sel':''}" data-v="chance" style="--q:#8f7a55"><span class="vb">?</span><span class="vt"><b>Ukendt ting</b>${guld(gambleC())}</span></button>`:''}</div>`,
      sSel==='chance'?`<h3>Ukendt ting</h3><p>Du ser først, hvad det er, når du har betalt. Det kan være alt fra almindeligt til legendarisk.</p><div class="row act2">${koebKnap('gamble','Tag en chance',gambleC())}</div>`
      :i?kigTing(i)+(sSel==='fund'?f.solgt?'<p class="hint">Den er din. Der kommer et nyt fund i morgen.</p>':(H.gold<f.pris?bar(H.gold,f.pris):'')+koebRaekke(i,f.pris):koebRaekke(i,cost(i)))
      :`${fortrydKnap()}<p class="hint">Træk en vare herover for at købe den.</p><p class="hint">Tryk på en vare for at se den. Grøn pil betyder, at den er bedre end det, du har på.</p><p class="hint">${G.safe&&kan('fund')?'Dagens fund er en legendarisk ting, som skifter hver dag. ':''}Der er nye varer, hver gang du er steget i niveau.</p>`]},
  saelg(){const A=butValgt();if(bFl)sSel=A.length?H.bag.indexOf(A[A.length-1]):null;const O=overflod(),o=vaerdi(O),s=skrammel(),i=H.bag[sSel],L=H.bag.map((x,n)=>[x,n]);
    return[(bFl?'':`${net().n?`<button class="btn skram" data-do="fisk">Sælg ${net().n} fisk for ${fmt(net().g)} guld</button>`:''}<button class="btn skram" data-do="skram" ${s.n?'':'disabled'}>${s.n?`Sælg alt skrammel for ${fmt(s.g)} guld`:'Du har intet skrammel'}</button><p class="hint">${s.n?(s.n===1?'Én ting.':s.n+' ting.')+' ':''}Det, der er bedre end dit eget, bliver aldrig solgt.${kan('smed')?' Det gør det, du har låst, heller ikke.':''}</p>${o.n?`<button class="btn skram ovf" data-do="overflod">${o.n===1?`Sælg 1 overflødig ting for ${fmt(o.g)} guld`:`Sælg ${o.n} overflødige ting for ${fmt(o.g)} guld`}</button><p class="hint">Sæt og legendariske ting, du ikke har brug for. Nye kræfter og sæt, du samler på, bliver i tasken.</p>`:''}${i?fortrydKnap():''}`)+`${L.length?`<div class="grid sgrid">${L.map(([x,n])=>`<div class="sv1${junk(x)?' skr':O.includes(x)?' ovr':''}">${A.includes(x)?flCelle(cell(x,n,sSel===n)):cell(x,n,sSel===n)}<small>${fmt(price(x))}</small></div>`).join('')}</div>`:'<p class="hint">Tasken er tom.</p>'}`,
      bFl?`<p class="hint flp">${A.length?`${A.length} valgt`:'Tryk på de ting, du vil sælge.'}</p>`+(i?modHinanden(i,'I tasken'):'<p class="hint">Vælg alle tager ikke det med, der er låst eller bedre end dit eget.</p>')+`<div class="row flr"><button class="btn alt" data-do="kalle" ${butAlle().some(x=>!A.includes(x))?'':'disabled'}>Vælg alle</button><button class="btn alt" data-do="kstop">Annuller</button><button class="btn" data-do="sellfl" ${A.length?'':'disabled'}>${A.length?`Sælg ${A.length} for ${fmt(vaerdi(A).g)} guld`:'Ingen valgt'}</button></div>`
      :i?modHinanden(i,'I tasken')+`<div class="row act2 salgr">${kFlKnap}<button class="btn" data-do="sell1" ${erLaast(i)?'disabled':''}>${erLaast(i)?laastOrd(i):`Sælg for ${fmt(price(i))} guld`}</button>${laasKnap(i)}</div>`:fortrydKnap()+'<p class="hint">Træk en ting herover for at sælge den.</p><p class="hint">Tryk på en ting for at se den og sælge den alene. Tallet under tingen er prisen.</p><p class="hint">Når du sælger udstyr, får du også lidt jernstøv, som Brok bruger i smedjen.</p>'+(L.length?`<div class="row">${kFlKnap}</div>`:'')]},
  eliksir(){const c=eliksirC(),mx=potMax(),mgl=mx-H.pots,raad=Math.min(mgl,Math.floor(H.gold/c));
    return[`<div class="flaske">${typeof mynt==='function'&&mynt('potion')||svg('pot')}<h3>Eliksir</h3><p>Giver ${Math.round(BAL.potion.hp*100)} % af dit liv og ${Math.round(BAL.potion.mp*100)} % af din mana med det samme.</p></div>`,
      `<h3>Dit bælte</h3>${bar(H.pots,mx)}${mgl<1?'<p class="hint">Bæltet er fyldt.</p>':`<div class="row lodret"><button class="btn" data-do="fyld" ${raad?'':'disabled'}>${raad?raad===1?`Køb 1 for ${fmt(c)} guld`:`${raad<mgl?'Køb '+raad:'Fyld bæltet'} for ${fmt(raad*c)} guld`:`Du mangler ${fmt(c-H.gold)} guld`}</button>${raad>1?`<button class="btn alt" data-do="bpot">Køb 1 for ${fmt(c)} guld</button>`:''}</div>`}`]}};
function drawShop(){const[a,b]=BUT[butFane]();
  tegnVindue('shop',`<div class="panel big">${head(butFane==='gaest'?udst.hvem:G.safe?'Ylvas varer':'Varer fra vejen',butFane==='gaest'?udst.pris?`<span class="pung">${matTal('guld',guld(H.gold))}</span>`:'':`<nav>${Object.entries(BUTF).map(([k,n])=>`<button class="${butFane===k?'on':''}" data-fane="${k}">${n}</button>`).join('')}</nav><span class="pung">${matTal('guld',guld(H.gold))}</span>`,butFane==='gaest'?Object.keys(PPL).find(k=>PPL[k].n===udst.hvem)||'':G.safe?'ylva':'')}<div class="body two butik ${butFane}"><section>${a}</section><section class="det">${b}</section></div></div>`)}
/* alle tryk i købmandens vindue */
function butikTryk(b,d){const faaet=i=>{SFX[i.q>1?'rare':'item'](i.q);toast('',iname(i),i.k==='gem'?stenC(i):QC[i.q])};
  if(d.fane){butGjort=[];bFl=null;butFane=d.fane;sSel=null;SFX.ui()}
  else if(d.v!==undefined){const v=/^\d+$/.test(d.v)?+d.v:d.v;sSel=sSel===v?null:v;SFX.ui()}
  else if(d.i!==undefined&&bFl){SFX.ui();const nej=butVaelg(H.bag[+d.i]);if(nej)toast('',nej)}
  else if(d.do==='kfl'){SFX.ui();bFl=[];butVaelg(H.bag[sSel])}
  else if(d.do==='kstop'){SFX.ui();bFl=null;sSel=null}
  else if(d.do==='kalle'){SFX.ui();const A=butValgt();A.push(...butAlle().filter(i=>!A.includes(i)))}
  else if(d.do==='sellfl'){if(butSaelg(butValgt()))bFl=null}
  else if(d.i!==undefined){const v=+d.i;sSel=sSel===v?null:v;SFX.ui()}
  else if(d.do==='buy'||d.do==='buyon'){const i=butKoeb(sSel);if(i&&d.do==='buyon')wear(H.bag.indexOf(i))}
  else if(d.do==='gtag'){const o=udst,n=sSel;if(o.pris)SFX.gold();closeAll();o.tag(n);return true}
  else if(d.do==='gamble'){const i=HANDL.chance();if(i)faaet(i)}
  else if(d.do==='bpot'||d.do==='fyld'){if(HANDL.eliksir(d.do==='fyld'))SFX.pot()}
  else if(d.do==='fisk'){const g=saelgFisk();if(g){SFX.gold();toast('',`+${fmt(g)} guld`,'#ffd75e')}}
  else if(d.do==='laas')laasTryk(H.bag[sSel]);
  else if(d.do==='fortryd'){const r=butGjort.pop();if(r&&(r.s?fortryd(r.s):fortrydKoeb(r.k,stock))){SFX.item();toast('',r.s?'Salget er fortrudt':'Købet er fortrudt')}sSel=null}
  else if(d.do==='skram'||d.do==='overflod'||d.do==='sell1')butSaelg(d.do==='sell1'?[H.bag[sSel]].filter(Boolean):d.do==='skram'?H.bag.filter(junk):overflod());
  else return false;
  calc();persist();drawShop();return true}
