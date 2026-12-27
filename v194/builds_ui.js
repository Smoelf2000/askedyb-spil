/* DREADKNELL: siden Builds i menuen. Tre kort ved siden af hinanden, og ét tryk skifter det hele. Reglerne står i builds.js.
   Siden siger intet af sig selv og giver ingen mærker: man går derind, når man har lyst. */
let buildFoer=null;   // det sidste tryk, til Fortryd. Glemmes, når menuen lukkes
/* lige efter et tryk står Fortryd på det samme kort */
function buildKort(b,n){const nav=`<h3>Build ${n+1}</h3>`,f=buildFoer&&buildFoer.k===n,fort=t=>`<button class="btn${t}" data-build="fortryd">Fortryd</button>`;
  if(!b)return`<article class="bld tom">${nav}<p class="sub">Gem alt det udstyr og alle de evner, du bruger nu. Så kan du altid skifte tilbage med ét tryk. Tingene kan ikke sælges eller smadres imens.</p>${f?fort(' alt'):''}<button class="btn" data-build="gem,${n}">Gem her</button></article>`;
  const brug=H.buildN===n,ens=buildEns(b),helt=ens&&buildEns(b,1),nej=buildNej(b),M=buildMangler(b),v=vejeFor().find(q=>q.id===b.vej),F=SKIKK[b.form];
  const ting=['w','h','a','g','b','m','r','r2'].map(k=>{const r=b.gear[k],i=r&&buildTing(r.b);return`<span class="it${i?' q'+i.q:' none'}${r&&!i?' vaek':''}" style="${i?'--q:'+QC[i.q]:''}">${i?`<img src="${img(i)}" alt="${esc(iname(i))}">`:''}</span>`}).join('');
  const evne=b.slots.map(id=>{const k=id&&CLS[H.cls].sk.find(s=>s.id===id);return`<span class="be">${k?(k.vej?vejBil('ev_'+id):KNAP.maleri(k,k.ic)[0]):''}</span>`}).join('');
  const skift=t=>`<button class="btn" data-build="skift,${n}" ${nej?'disabled':''}>${t}${nej?`<small>${nej}</small>`:''}</button>`;
  return`<article class="bld${brug?' brug':''}">${nav}<p class="sub">${brug?ens?'I brug':'I brug, men ændret':[v&&v.n,F&&F.n].filter(Boolean).map(s=>`<span>${s}</span>`).join(', ')||'Gemt'}</p><div class="bt">${ting}</div><div class="bev">${evne}</div>
  ${M.length?`<p class="ny">${M.length===1?`<span>${esc(M[0][0])}</span><span>${M[0][1]==='væk'?'er væk':'ligger '+M[0][1]}</span>`:`${M.length} ting er ikke i tasken`}</p>`:''}
  <div class="bk">${brug?(f?fort(' alt'):ens?`<button class="btn" disabled>I brug</button>`:skift('Skift tilbage')):skift('Skift')}<div class="row"><button class="btn alt" data-build="gem,${n}" ${brug&&helt?'disabled':''}>${brug?'Gem igen':'Gem her'}</button><button class="btn alt" data-build="slet,${n}">Slet</button></div></div></article>`}
function buildTab(){return`<section class="blds"><div class="bldg">${builds().map(buildKort).join('')}</div></section>`}
function buildTryk(d){const[a,s]=d.split(','),n=+s,husk=()=>{buildFoer={k:n,L:JSON.stringify(builds()),n:H.buildN}};
  if(a==='skift'){const r=buildSkift(n);if(r){buildFoer={k:n,r};SFX.item();SFX.lvl()}}
  else if(a==='gem'){husk();buildGem(n);SFX.forge()}
  else if(a==='slet'){husk();buildSlet(n);SFX.ui()}
  else if(a==='fortryd'&&buildFoer){const f=buildFoer;if(f.r){if(!buildTilbage(f.r))return}else{H.builds=JSON.parse(f.L);if(f.n===undefined)delete H.buildN;else H.buildN=f.n}buildFoer=null;SFX.item()}
  sel=null;selSk=null;last={};persist();tegnRul()}
const uiBuild=window.uiHook;window.uiHook=(b,d)=>d.build&&b.closest('#menu')?(buildTryk(d.build),true):uiBuild?uiBuild(b,d):false;
