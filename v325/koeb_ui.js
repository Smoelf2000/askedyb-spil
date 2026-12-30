/* DREADKNELL: vinduet med købet, landets side på verdenskortet og knapperne, der åbner dem. Reglerne og aftalen med appen står i koeb.js.
   Vinduet åbner kun, når man selv trykker: ved porten, på et låst land på verdenskortet, under fanerne i menuen, øverst under Spil og på forsiden. Er spillet købt, er de væk, og kun "Gendan køb" under Spil er tilbage. Siger man nej, er man tilbage, hvor man var.
   Billederne koeb_lande.webp er de ni lande i et net på tre gange tre, i rækkefølgen KOEBBIL (tools/koebbilleder.js) */
const KOEBBIL=['skov','lund','slagge','mose','oerken','kyst','vindeby','vidde','tinder'];
const koebBil=a=>{const i=Math.max(0,KOEBBIL.indexOf(a));return `background-size:300% 300%;background-position:${i%3*50}% ${(i/3|0)*50}%`};
let koebFra='',koebLand='',koebVk=null;
/* fra: 'spil', 'menu', 'front' eller 'kort'. a: det land, der trykkes på */
function koebVindue(fra,a='',gendan){if(!laasPaa()&&!(gendan&&window.APPKOEB))return;koebFra=fra;koebLand=a;koebVk=fra==='kort'?[kvSe,a]:null;if(koebNu!=='gang')koebNu='';show('koeb');if(laasPaa())koebTegn()}
function koebLuk(){if(koebNu!=='gang')koebNu='';const f=koebFra;if($('koeb').hidden)return;if(f==='front')return title();if(f==='menu')return menu(tab,1);if(f==='kort'&&koebVk){const[s,a]=koebVk;way(s?1:0);kvValgt=a;kvOpdater();return}closeAll()}
const KOEBSVAR={venter:'Købet venter på en godkendelse. Spillet åbner af sig selv, når den er givet.',intet:'Der er intet køb på denne Apple-konto.',fejl:'App Store svarede ikke. Prøv igen lidt senere.'};
/* den lille film ved købsknappen: alle ni lande og seks af bosserne, uden lyd. Den begynder ved det land, man trykkede på. Tallene er sekundet, hvor hvert land begynder (tools/koebfilm.py).
   Filen hentes først, når vinduet åbnes, og lægges ind som en blob, for en iPhone spiller ikke en film direkte fra telefonens lager. Kan den ikke spille, bliver billedet stående */
const KOEBFILM={fil:'koeb_film.mp4',l:[['skov',0],['lund',1.7],['slagge',4.7],['mose',7.7],['oerken',9.4],['kyst',12.4],['vindeby',15.4],['vidde',17.1],['tinder',20.1]]};let kfV=null;
function koebFilm(){const f=$('koeb').querySelector('.koebg figure');if(!f||!laasPaa()||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  let v=kfV;if(!v){v=kfV=document.createElement('video');v.muted=v.loop=v.playsInline=true;v.setAttribute('muted','');v.setAttribute('playsinline','');v.setAttribute('aria-hidden','true');v.onplaying=()=>v.classList.add('on');v.onclick=()=>v.play().catch(()=>{});v.onerror=()=>v.classList.remove('on');
    fetch(KOEBFILM.fil).then(s=>s.ok?s.blob():Promise.reject()).then(b=>{v.src=URL.createObjectURL(new Blob([b],{type:'video/mp4'}));v.play().catch(()=>{})}).catch(()=>{kfV=null})}
  if(v.fra!==koebLand){v.fra=koebLand;const t=(KOEBFILM.l.find(q=>q[0]===koebLand)||[0,0])[1]+.02;v.classList.remove('on');if(v.readyState)v.currentTime=t;else v.onloadedmetadata=()=>{v.currentTime=(KOEBFILM.l.find(q=>q[0]===koebLand)||[0,0])[1]+.02}}
  f.querySelector('i').after(v);if(v.src)v.play().catch(()=>{});
  const navn=()=>{if(!v.isConnected||$('koeb').hidden){v.pause();v.fra=null;return}if(v.classList.contains('on')){const q=KOEBFILM.l.filter(q=>q[1]<=v.currentTime+.02).pop(),c=f.querySelector('figcaption'),n=q&&tr(AREAS[q[0]].n);if(n&&c.textContent!==n)c.textContent=n}requestAnimationFrame(navn)};if(!f.koer){f.koer=1;requestAnimationFrame(navn)}}
/* nyt: købet er lige kommet eller gået */
function koebTegn(nyt){const v=$('koeb');
  if(v.hidden){if(nyt){if(G.mode==='title'&&!$('title').hidden)drawTitle();else if(!$('menu').hidden)draw();else if(!$('way').hidden&&$('way').querySelector('.vk'))kvOpdater()}return}
  const tak=koebNu==='tak'&&!laasPaa(),gang=koebNu==='gang',{pris,mangler}=window.APPKOEB||{};
  if(!tak&&!laasPaa()&&!koebNu)return koebLuk();
  /* købt i forvejen, og man har bedt om at få købet gendannet */
  if(!tak&&!laasPaa())return tegnVindue('koeb',`<div class="panel big koebp">${head('Gendan køb')}<div class="koebg"><figure><i style="${koebBil('lund')}"></i></figure><section><div class="koebr"><p class="koebs" role="status">${gang?'Venter på App Store':KOEBSVAR[koebNu]||'Dit køb er på plads.'}</p>${koebNu==='har'?'<p class="hint">Alle lande er åbne, og dine helte har alt, hvad de havde.</p>':''}</div><div class="koebk"><button class="btn" data-koeb="luk"${gang?' disabled':''}>Spil videre</button></div></section></div></div>`);
  tegnVindue('koeb',`<div class="panel big koebp">${head(tak?'Tak, spillet er dit':'Lås hele spillet op')}<div class="koebg"><figure><i style="${koebBil(koebLand||'lund')}"></i>${tak?'':`<figcaption>${koebLand?AREAS[koebLand].n:''}</figcaption>`}</figure><section>
    <div class="koebr">${tak?`<p class="koebs">Alle lande er åbne, og dine helte har alt, hvad de havde.</p></div><div class="koebk"><button class="btn" data-koeb="luk">Spil videre</button></div>`
    :`<ul><li>Ni lande mere med nye fjender og bosser</li><li>Resten af historien</li><li>Niveau 40 og to veje for hver helt</li><li>Gælder alle dine helte, nu og senere</li></ul>
    ${KOEBSVAR[koebNu]?`<p class="koebs" role="status">${KOEBSVAR[koebNu]}</p>`:mangler?'<p class="koebs">Testudgaven slutter her. Resten kan ikke købes endnu, og dine helte bliver gemt.</p>':'<p class="hint">Du betaler én gang. Der er ingen reklamer og intet andet at købe.</p>'}</div>
    ${mangler?'<div class="koebk"><button class="btn" data-koeb="luk">Spil videre</button></div>':`<div class="koebk"><button class="btn" data-koeb="koeb"${gang?' disabled':''}><span>${gang?'Venter på App Store':'Lås op'}</span>${pris&&!gang?`<b data-tr>${esc(pris)}</b>`:''}</button><button class="btn alt" data-koeb="luk"${gang?' disabled':''}>Ikke nu</button></div>
    <button class="link" data-koeb="gendan"${gang?' disabled':''}>Gendan køb</button>`}`}</section></div></div>`);koebFilm()}
document.addEventListener('click',e=>{const b=e.target.closest('#koeb button');if(!b)return;e.stopPropagation();audio();SFX.ui();const k=b.dataset.koeb;if(k==='koeb'||k==='gendan')koebSpoerg(k);else if(koebNu!=='gang')koebLuk()},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('koeb').hidden){e.stopPropagation();if(koebNu!=='gang')koebLuk()}},true);
/* øverst under Spil, så længe der er noget at låse op */
const koebOrd=()=>`${svg('laas')}<span>Lås hele spillet op<small>Ni lande mere, resten af historien og niveau 40</small></span>`;
window.koebOpt=()=>laasPaa()?`<button class="btn koebm" data-koeb="menu">${koebOrd()}${(window.APPKOEB||{}).pris?`<b data-tr>${esc(APPKOEB.pris)}</b>`:''}</button>`:'';
/* fast under fanerne på alle menuens sider */
window.koebFane=()=>laasPaa()?`<button data-tab="fuld" data-koeb="menu" class="fuld"><i class="mi">${svg('laas')}</i><span>Fuldt spil</span></button>`:'';
const extraKo=window.extraOpt;window.extraOpt=()=>(extraKo?extraKo():'')+(window.APPKOEB?'<button class="btn alt" data-koeb="gendanmenu">Gendan køb</button>':'');
window.koebForside=()=>laasPaa()?`<div class="fmenu fkoeb"><button data-f="koeb">${koebOrd()}</button></div>`:'';
/* landets side på verdenskortet */
const koebKort=a=>{const[l1,l2]=kvNiv(a);return`<header><h3>${AREAS[a].n}</h3><p class="sub">Niveau ${l1} til ${l2}</p></header><div class="vkr"><figure class="koebf" style="${koebBil(a)}"></figure><p class="sub">${AREAS[a].d}</p></div><footer><button class="btn" data-koeb="kort">Lås hele spillet op</button></footer>`};
const uiKo=window.uiHook;window.uiHook=(b,d)=>{if(!d.koeb)return uiKo?uiKo(b,d):false;SFX.ui();if(d.koeb==='kort')koebVindue('kort',kvValgt);else{koebVindue(G.mode==='title'?'front':'menu','',d.koeb==='gendanmenu');if(d.koeb==='gendanmenu')koebSpoerg('gendan')}return true};
