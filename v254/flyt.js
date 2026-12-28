/* Flyt heltene til en anden adresse eller telefon med en kode, der kopieres og sættes ind.
   Koden er DREADKNELL1.<pakket tekst>. (DREADKNELL0 er uden pakning, til gamle browsere. Ældre koder begynder med DREADFALL eller ASKEDYB og skal blive ved med at virke). Punktummet til sidst viser, at det hele kom med.
   flytUd og flytInd er reglerne, og resten er skærmen. Prøves med tools/t-flyt.js og node tools/flyt.js */
const flytUd=()=>({v:2,last:DB.last,heroes:DB.heroes,skab:DB.skab,ravn:DB.ravn,opt:DB.opt,tips:DB.tips});
/* Læser en pakke og giver heltene ført op til denne udgave. Kaster en besked, hvis noget er galt. Der ændres intet i spillet */
function flytLaes(s){
  let d=null;try{d=JSON.parse(s)}catch(e){}
  if(!d||d.v!==2||!d.heroes||typeof d.heroes!=='object'||/[<>]/.test(s))throw Error('Koden kunne ikke læses. Kopiér den igen, og tag det hele med');
  const heroes={};
  for(const c in d.heroes){const h=d.heroes[c];if(!h||!CLS[h.cls]||!/^[\w-]+$/.test(c)||CLS[c]&&h.cls!==c)continue;if(c!==h.cls)h.id=c;else delete h.id;if((h.v||0)>HV)throw Error('Helten er fra en nyere udgave af spillet. Luk spillet helt, og åbn det igen');
    let m=null;try{m=mend(h)}catch(e){}if(m&&m.lvl>0&&m.gear&&Array.isArray(m.bag))heroes[c]=m}
  if(!Object.keys(heroes).length)throw Error('Der er ingen helte i koden');
  delKiste(d.kiste,1,heroes);delete d.kiste;   // en kode fra før v215 har den gamle fælles kiste med
  return{...d,heroes}}
/* Lægger de valgte helte ind. Det, der var her før, bliver gemt som askedyb2-foer */
function flytInd(d,valgte){
  const tom=!Object.keys(DB.heroes).length,nu=Date.now();store.put(SAVED+'-foer',JSON.stringify(DB));
  for(const c of valgte)if(d.heroes[c]){DB.heroes[c]=d.heroes[c];DB.heroes[c].sv=nu;if(DB.slet)delete DB.slet[c]}
  if(tom&&d.opt&&typeof d.opt==='object')Object.assign(DB.opt,d.opt);if(tom&&d.tips&&typeof d.tips==='object')DB.tips=d.tips;
  if(d.ravn)DB.ravn=ravnNyest(DB.ravn,d.ravn);if(!DB.ravn)delete DB.ravn;
  if(d.skab&&typeof d.skab==='object'){DB.skab={...DB.skab,...d.skab};DB.skabT=nu}
  DB.last=valgte.includes(d.last)?d.last:valgte[0]||DB.last;
  return store.put(SAVED,JSON.stringify(DB))}
const b64=u=>{let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
const unb64=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const gennem=async(u,s)=>new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(s)).arrayBuffer());
async function flytKode(){const u=new TextEncoder().encode(JSON.stringify(flytUd()));return window.CompressionStream?`DREADKNELL1.${b64(await gennem(u,new CompressionStream('gzip')))}.`:`DREADKNELL0.${b64(u)}.`}
async function flytAabn(t){const m=/(?:DREADKNELL|DREADFALL|ASKEDYB)([01])\.([\w-]+)\./.exec(t.replace(/\s+/g,''));if(!m)throw Error(/DREADKNELL|DREADFALL|ASKEDYB/.test(t)?'Slutningen af koden mangler. Kopiér den igen, og tag det hele med':'Det ligner ikke en kode fra DREADKNELL');
  let s='';try{const u=unb64(m[2]);s=new TextDecoder().decode(m[1]==='1'?await gennem(u,new DecompressionStream('gzip')):u)}catch(e){}return flytLaes(s)}

/* ---------- Skærmen ---------- */
if(window.SCR_FLYT!==0)(()=>{
  const q=document.createElement('div');q.className='screen';q.id='flyt';q.hidden=true;$('end').after(q);SCR.push('flyt');
  let fra='title',side='ud',kode='',fundet=null,valgt=[],fejl='';
  const linje=(c,h)=>`${h.navn?`<b data-tr>${esc(h.navn)}</b>, `:''}${h.navn?CLS[h.cls].n.toLowerCase():CLS[h.cls].n}, niveau ${h.lvl}`;
  // der er plads til otte. En, der erstatter en, man har, tager ingen plads
  const plads=c=>DB.heroes[c]||Object.keys(DB.heroes).length+valgt.filter(x=>!DB.heroes[x]).length<PLADSER;
  const tegn=()=>{const har=Object.keys(DB.heroes);
    q.innerHTML=`<div class="panel flyt"><header><h2>Flyt helte</h2><button class="x" data-flyt="luk" aria-label="Luk">${kryds()}</button></header><div class="seg"><button data-flyt="ud" class="${side==='ud'?'on':''}">Send herfra</button><button data-flyt="ind" class="${side==='ind'?'on':''}">Hent hertil</button></div>${
    side==='ud'?(har.length?`<p>Kopiér koden, åbn spillet det nye sted, og vælg Hent hertil.</p><p class="sub">${har.map(c=>linje(c,DB.heroes[c])).join(' · ')}</p><textarea readonly rows="3" aria-label="Kode">${kode}</textarea><div class="row"><button class="btn" data-flyt="kopi" ${kode?'':'disabled'}>Kopiér koden</button></div>`:`<p>Her er ingen helte endnu.</p>`)
    :fundet?`<p>Vælg de helte, der skal hentes.</p>${Object.keys(fundet.heroes).map(c=>`<button class="tog${valgt.includes(c)?' on':''}" data-flyt="v-${c}" role="switch" aria-checked="${valgt.includes(c)}"><span>${linje(c,fundet.heroes[c])}</span>${DB.heroes[c]?`<small>Erstatter din på niveau ${DB.heroes[c].lvl}</small>`:''}<i></i></button>`).join('')}<div class="row"><button class="btn" data-flyt="hent" ${valgt.length?'':'disabled'}>Hent heltene</button><button class="btn alt" data-flyt="om">Fortryd</button></div>`
    :`<p>Sæt koden fra det andet sted ind her.</p><textarea rows="3" aria-label="Kode" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false"></textarea><div class="row"><button class="btn" data-flyt="saet">Sæt ind</button><button class="btn alt" data-flyt="laes">Brug koden</button></div>`}<p class="flytX" role="status">${esc(fejl)}</p></div>`};
  const besked=t=>{fejl=t;const e=q.querySelector('.flytX');if(e)e.textContent=t};   // vinduet kan være lukket, mens koden blev læst
  const klar=async()=>{kode='';tegn();if(side!=='ud'||!Object.keys(DB.heroes).length)return;const k=await flytKode();if(side==='ud'){kode=k;tegn()}};
  window.aabnFlyt=(s='ud')=>{fra=G.mode==='title'?'title':'menu';if(fra==='menu')persist();side=s;fundet=null;fejl='';show('flyt');klar()};
  const luk=()=>{q.innerHTML='';fundet=null;kode='';if(fra==='title')title();else menu('opt')};
  const proev=async t=>{try{const d=await flytAabn(t);if(!q.firstChild)return;fundet=d;fejl='';valgt=[];for(const c in d.heroes)if(plads(c)&&(!DB.heroes[c]||(d.heroes[c].time||0)>=(DB.heroes[c].time||0)))valgt.push(c);tegn()}catch(e){besked(e.message)}};
  q.addEventListener('keydown',e=>e.stopPropagation());
  q.addEventListener('paste',e=>{const t=e.clipboardData&&e.clipboardData.getData('text');if(side==='ind'&&t){e.preventDefault();q.querySelector('textarea').value=t;proev(t)}});
  q.addEventListener('click',async e=>{const t=e.target.closest('textarea');if(t&&t.readOnly){t.focus();t.setSelectionRange(0,t.value.length);return}
    const b=e.target.closest('[data-flyt]');if(!b)return;const a=b.dataset.flyt;SFX.ui();
    if(a==='luk')luk();else if(a==='ud'||a==='ind'){side=a;fundet=null;fejl='';klar()}
    else if(a==='kopi'){const f=q.querySelector('textarea');let ok=false;try{await navigator.clipboard.writeText(kode);ok=true}catch(_){f.focus();f.setSelectionRange(0,kode.length);try{ok=document.execCommand('copy')}catch(_){}}
      besked(ok?'Koden er kopieret':'Hold fingeren på koden, og vælg Kopiér')}
    else if(a==='saet'){let s='';try{s=await navigator.clipboard.readText()}catch(_){}const f=q.querySelector('textarea');if(!f)return;if(s){f.value=s;proev(s)}else{f.focus();besked('Hold fingeren på feltet, og vælg Sæt ind')}}
    else if(a==='laes')proev(q.querySelector('textarea').value);
    else if(a==='om'){fundet=null;tegn()}
    else if(a.startsWith('v-')){const c=a.slice(2);if(!valgt.includes(c)&&!plads(c))return besked('Der er plads til otte helte');valgt=valgt.includes(c)?valgt.filter(x=>x!==c):[...valgt,c];tegn()}
    else if(a==='hent'){if(!flytInd(fundet,valgt))return besked('Heltene kunne ikke gemmes på telefonen');if(DB.opt.sprog)sprog(DB.opt.sprog);volume();applyQ();G.p=null;fra='title';luk();SFX.lvl()}});
  const extra=window.extraOpt;window.extraOpt=()=>(extra?extra():'')+'<button class="btn alt" data-do="flyt">Flyt helte</button>';
  const more=window.moreHook;window.moreHook=(b,d)=>d.do==='flyt'?(SFX.ui(),aabnFlyt(),true):more?more(b,d):false;
  
})();
