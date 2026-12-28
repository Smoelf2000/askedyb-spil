/* DREADKNELL: terningens vindue. Til venstre selve terningen med seks pladser omkring, til højre tasken eller de gåder, der er hugget i siderne. Reglerne og opskrifterne står i terning.js.
   Tingene bliver i tasken, til terningen er lukket om en rigtig opskrift: TERNU.L er kun en liste over dem, der ligger i. Det nye er givet, før terningen begynder at dreje, og vises først, når den står stille. */
const TERNU={L:[],fane:'taske',r:null,koerer:0,nr:0,tid:calm?500:1500,ord:'',se:null,
  ord_:{tom:'Læg ting fra tasken i, og se, om den svarer.',en:'Den venter på mere.',kold:'Kold. De her hører ikke sammen.',lun:'Den bliver lun. Der mangler noget.',klar:'Den brænder. Luk den.'}};
/* tegnene på siderne: seks streger i hver, hugget ud og med lys i */
const TERNTEGN=['M50 18v64M50 34L28 54M50 34l22 20M36 82h28','M26 26h48L50 50l24 24H26M50 50v0','M50 18a32 32 0 1 0 .1 0M50 34v32M36 50h28','M28 20v60M72 20v60M28 34l44 32','M50 18l32 32-32 32-32-32zM50 40v20','M24 74l26-50 26 50M36 54h28M50 74v8'];
const ternKube=()=>`<div class="tkube" aria-hidden="true">${TERNTEGN.map((d,i)=>`<i class="f${i}"><svg viewBox="0 0 100 100"><path d="${d}"/></svg></i>`).join('')}</div>`;
function ternVis(){TERNU.L=[];TERNU.se=null;if(!TERNU.koerer)TERNU.r=null;TERNU.fane='taske';$('terning').innerHTML='';show('terning');tegnTern()}
const ternIgen=()=>{TERNU.L=TERNU.L.filter(i=>H.bag.includes(i)&&!erLaast(i))};
/* det, der står under terningen */
function ternOrd(s){const o=TERNU.ord_;if(TERNU.koerer)return'<p class="tsv">Den drejer</p>';
  if(TERNU.r)return'';
  if(s.t==='klar')return ternKendt(s.id)?`<p class="tsv klar"><b>${OPSKRIFT[s.id].n}</b></p>`:`<p class="tsv klar">${o.klar}</p>`;
  if(s.t==='nej')return`<p class="tsv">${s.ord}</p>`;if(s.t==='senere')return`<p class="tsv">Den rører på sig, men den venter, til du er på niveau ${s.lv}.</p>`;
  return`<p class="tsv ${s.t}">${o[s.t]}</p>`}
/* er noget af det, der ligger i, bedre end det, helten har på, så siges det, før det er for sent */
function ternPas(s){if(TERNU.r||TERNU.koerer)return'';const L=TERNU.L.filter(i=>better(i)||svBedre(i)&&!isGemK(i));if(L.length&&s.id!=='ven'&&s.id!=='hul')return`<p class="tpas">${esc(iname(L[0]))} er bedre end det, ${better(L[0])?'du':'din svend'} har på.</p>`;return s.t==='klar'?'<p class="tpas stil_">Tingene kommer ikke ud igen.</p>':''}
const isGemK=i=>i.k==='gem';
function ternPlads(n){const i=TERNU.L[n];return i?cell(i,'t'+n,false).replace('class="it','class="tpl p'+n+' it'):`<span class="tpl p${n} tom"></span>`}
const ternBund=(s)=>TERNU.koerer?'<button class="btn" data-tern="stop">Vis det nu</button>':TERNU.r?'<button class="btn" data-tern="igen">Læg noget nyt i</button>':`<button class="btn" data-tern="luk" ${s.t==='klar'?'':'disabled'}>Luk terningen</button>${TERNU.L.length?'<button class="btn alt smal" data-tern="tom">Tag ud</button>':''}`;
function ternScene(s){const r=TERNU.r,vis=r&&!TERNU.koerer;
  const midt=vis?r.kort?`<div class="tfund" style="--q:#ffd75e"><i>${svg('map')}</i></div>`:`<div class="tfund" style="--q:${(r.it||r.op).k==='gem'?stenC(r.it):QC[(r.it||r.op).q]}"><img src="${img(r.it||r.op)}" alt=""></div>`:ternKube();
  return`<div class="tscene ${TERNU.koerer?'drejer':vis?'aaben':s.t}">${midt}${vis?'':Array.from({length:TERNR.plads},(_,n)=>ternPlads(n)).join('')}</div>`}
/* det nye, når terningen har åbnet sig */
function ternNyt(){const r=TERNU.r,o=OPSKRIFT[r.id],i=r.it||r.op,top=r.ny?`<p class="tny"><small>Ny opskrift, ${ternAntal()} af ${TERNID.length}</small><b>${o.n}</b></p>`:'',st=r.sten?'<p class="hint">Stenene, der sad i det gamle, ligger i din pung.</p>':'';
  if(r.kort)return`${top}<h3 style="--q:#ffd75e">Skattekort</h3><p>Der er et kryds på ${AREAS[r.kort].n}. Stil dig på krydset for at grave.</p>`;
  return`${top}${i.k==='gem'||r.op?info(i,r.op?0:1):modHinanden(i,'Ny')}${st}${i.k!=='gem'&&H.bag.includes(i)&&egen(i)?'<div class="row act2"><button class="btn alt" data-tern="paa">Tag den på</button></div>':''}`}
function ternTaske(){const L=H.bag.map((i,n)=>[i,n]);if(!L.length)return'<p class="hint">Tasken er tom. Ting, du har på, kan ikke lægges i.</p>';
  const se=TERNU.se&&H.bag.includes(TERNU.se)?TERNU.se:null;
  return`<div class="tnavn">${se?`<b style="color:${se.k==='gem'?stenC(se):QC[se.q]}">${esc(iname(se))}</b><small>${erLaast(se)?se.laas?'Låst. Den kan ikke lægges i':'I et build. Den kan ikke lægges i':se.k==='gem'?isRune(se)?'Rune':'Ædelsten':`${SLOTS[se.k]}, ${QN[se.q].toLowerCase()}, niveau ${se.lv}`}</small>`:'<small>Tryk på en ting, eller træk den over i terningen.</small>'}</div><div class="grid tgrid">${L.map(([i,n])=>cell(i,n,false).replace('class="it',`class="${TERNU.L.includes(i)?'i_ ':erLaast(i)?'laast_ ':''}it`)).join('')}</div>`}
/* gåderne. Dem, der er løst, har navn, forklaring og en knap, der selv lægger tingene i */
function ternGaader(){return`<ul class="tgl">${TERNID.slice().sort((a,b)=>ternKendt(b)-ternKendt(a)||OPSKRIFT[a].lv-OPSKRIFT[b].lv).map(id=>{const o=OPSKRIFT[id],k=ternKendt(id),sen=H.lvl<o.lv;
  if(!k)return`<li class="${sen?'sen':''}"><p class="g">${sen?`Siden er stadig glat. Kom igen på niveau ${o.lv}.`:o.g}</p></li>`;
  const L=ternValg(id);return`<li class="kendt"><div><b>${o.n}</b><p>${o.d}</p></div><button class="btn alt" data-ternid="${id}" ${L?'':'disabled'}>${L?'Læg i':sen?`Niveau ${o.lv}`:'Du mangler noget'}</button></li>`}).join('')}</ul>`}
function tegnTern(){ternIgen();const s=ternSvar(TERNU.L),vis=TERNU.r&&!TERNU.koerer,rul=$('terning').querySelector('.det'),y=rul?rul.scrollTop:0,f=TERNU.fane;
  $('terning').innerHTML=`<div class="panel big">${head('Den sorte terning',`<nav>${[['taske','Tasken'],['gaader',`Gåder ${ternAntal()} af ${TERNID.length}`]].map(([k,n])=>`<button class="${f===k&&!vis?'on':''}" data-ternf="${k}">${n}</button>`).join('')}</nav>`)}<div class="body two terning"><section>${ternScene(s)}${ternOrd(s)}${ternPas(s)}<div class="row act2">${ternBund(s)}</div></section><section class="det">${vis?ternNyt():f==='taske'?ternTaske():ternGaader()}</section></div></div>`;
  $('terning').querySelector('.det').scrollTop=vis?0:y}
function ternFaerdig(){if(!TERNU.koerer)return;TERNU.koerer=0;TERNU.nr++;const r=TERNU.r,i=r.it||r.op;TERNU.L=[];
  if(!$('terning').hidden){if(i&&i.k!=='gem'){SFX.rare(i.q);if(i.q>3)SFX.legende()}else SFX.rare(2);tegnTern()}else TERNU.r=null}
/* tingen i lægges i terningen, på pladsen n, hvis der allerede ligger noget der. Den ligger stadig i tasken imens. Svarer som kisteTraek */
function ternLaeg(i,n=-1){if(!H.bag.includes(i)||TERNU.L.includes(i))return null;if(erLaast(i))return laastOrd(i);if(TERNU.L[n])TERNU.L[n]=i;else if(TERNU.L.length<TERNR.plads)TERNU.L.push(i);else return'Terningen er fuld';TERNU.r=null;TERNU.se=i;return''}
function ternDrej(){const L=TERNU.L.slice(),r=ternLuk(L);if(!r)return tegnTern();
  TERNU.r=r;TERNU.koerer=1;const nr=++TERNU.nr;SFX.forge();
  /* tingene, der lå i, er væk fra tasken, men skal ses, mens de bliver suget ind */
  const S_=$('terning').querySelector('.tscene');S_.className='tscene drejer';const o=$('terning').querySelector('.body>section');o.querySelector('.tsv')&&(o.querySelector('.tsv').textContent=tr('Den drejer'));const p=o.querySelector('.tpas');if(p)p.remove();o.querySelector('.act2').innerHTML=ternBund({});
  $('terning').querySelectorAll('.det .it').forEach(b=>b.disabled=true);setTimeout(()=>{if(nr===TERNU.nr)ternFaerdig()},TERNU.tid)}
const uiTern=window.uiHook;window.uiHook=(b,d)=>{if(!b.closest('#terning'))return uiTern?uiTern(b,d):false;
  if(d.tern==='stop'){ternFaerdig();return true}if(TERNU.koerer)return true;
  if(d.ternf){TERNU.fane=d.ternf;if(TERNU.r)TERNU.r=null;$('terning').innerHTML='';SFX.ui()}
  else if(d.tern==='luk'){ternDrej();return true}
  else if(d.tern==='tom'){TERNU.L=[];SFX.ui()}
  else if(d.tern==='igen'){TERNU.r=null;TERNU.fane='taske';TERNU.se=null;SFX.ui()}
  else if(d.tern==='paa'){const r=TERNU.r,n=H.bag.indexOf(r.it||r.op);if(n>=0){wear(n);calc();persist();SFX.item()}TERNU.r=null;TERNU.se=null}
  else if(d.ternid){const L=ternValg(d.ternid);if(L){TERNU.L=L;TERNU.fane='taske';SFX.item()}}
  else if(/^t\d$/.test(d.i||'')){TERNU.L.splice(+d.i[1],1);SFX.ui()}
  else if(d.i!==undefined){const i=H.bag[+d.i];if(!i)return true;TERNU.r=null;TERNU.se=i;const n=TERNU.L.indexOf(i);if(n>=0)TERNU.L.splice(n,1);else if(ternLaeg(i)===''){SFX.laeg(i);tegnTern();return true}SFX.ui()}
  else return false;
  tegnTern();return true};
