/* DREADKNELL: vinduet med købet, landets side på verdenskortet og knapperne, der åbner dem. Reglerne og aftalen med appen står i koeb.js.
   Vinduet åbner kun, når man selv trykker: ved porten, på et låst land på verdenskortet, øverst under Spil og på forsiden. Siger man nej, er man tilbage, hvor man var.
   Billederne koeb_lande.webp er de ni lande i et net på tre gange tre, i rækkefølgen KOEBBIL (tools/koebbilleder.js) */
const KOEBBIL=['skov','lund','slagge','mose','oerken','kyst','vindeby','vidde','tinder'];
const koebBil=a=>{const i=Math.max(0,KOEBBIL.indexOf(a));return `background-size:300% 300%;background-position:${i%3*50}% ${(i/3|0)*50}%`};
let koebFra='',koebLand='',koebVk=null;
/* fra: 'spil', 'menu', 'front' eller 'kort'. a: det land, der trykkes på */
function koebVindue(fra,a=''){if(!laasPaa())return;koebFra=fra;koebLand=a;koebVk=fra==='kort'?[kvSe,a]:null;if(koebNu!=='gang')koebNu='';show('koeb');koebTegn()}
function koebLuk(){if(koebNu!=='gang')koebNu='';const f=koebFra;if($('koeb').hidden)return;if(f==='front')return title();if(f==='menu')return menu('opt',1);if(f==='kort'&&koebVk){const[s,a]=koebVk;way(s?1:0);kvValgt=a;kvOpdater();return}closeAll()}
const KOEBSVAR={venter:'Købet venter på en godkendelse. Spillet åbner af sig selv, når den er givet.',intet:'Der er intet køb på denne Apple-konto.',fejl:'App Store svarede ikke. Prøv igen lidt senere.'};
/* nyt: købet er lige kommet eller gået */
function koebTegn(nyt){const v=$('koeb');
  if(v.hidden){if(nyt){if(G.mode==='title'&&!$('title').hidden)drawTitle();else if(!$('menu').hidden)draw();else if(!$('way').hidden&&$('way').querySelector('.vk'))kvOpdater()}return}
  const tak=koebNu==='tak'&&!laasPaa(),gang=koebNu==='gang',pris=(window.APPKOEB||{}).pris;
  if(!tak&&!laasPaa())return koebLuk();
  tegnVindue('koeb',`<div class="panel big koebp">${head(tak?'Tak, spillet er dit':'Lås hele spillet op')}<div class="koebg"><figure><i style="${koebBil(koebLand||'lund')}"></i>${koebLand?`<figcaption>${AREAS[koebLand].n}</figcaption>`:''}</figure><section>
    <div class="koebr">${tak?`<p class="koebs">Alle lande er åbne, og dine helte har alt, hvad de havde.</p></div><div class="koebk"><button class="btn" data-koeb="luk">Spil videre</button></div>`
    :`<ul><li>Ni lande mere med nye fjender og bosser</li><li>Resten af historien</li><li>Niveau 40 og to veje for hver helt</li><li>Gælder alle dine helte, nu og senere</li></ul>
    ${KOEBSVAR[koebNu]?`<p class="koebs" role="status">${KOEBSVAR[koebNu]}</p>`:'<p class="hint">Du betaler én gang. Der er ingen reklamer og intet andet at købe.</p>'}</div>
    <div class="koebk"><button class="btn" data-koeb="koeb"${gang?' disabled':''}><span>${gang?'Venter på App Store':'Lås op'}</span>${pris&&!gang?`<b data-tr>${esc(pris)}</b>`:''}</button><button class="btn alt" data-koeb="luk"${gang?' disabled':''}>Ikke nu</button></div>
    <button class="link" data-koeb="gendan"${gang?' disabled':''}>Gendan køb</button>`}</section></div></div>`)}
document.addEventListener('click',e=>{const b=e.target.closest('#koeb button');if(!b)return;e.stopPropagation();audio();SFX.ui();const k=b.dataset.koeb;if(k==='koeb'||k==='gendan')koebSpoerg(k);else if(koebNu!=='gang')koebLuk()},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('koeb').hidden){e.stopPropagation();if(koebNu!=='gang')koebLuk()}},true);
/* øverst under Spil, så længe der er noget at låse op */
window.koebOpt=()=>laasPaa()?`<button class="btn koebm" data-koeb="menu">${svg('laas')}<span>Lås hele spillet op</span></button>`:'';
const extraKo=window.extraOpt;window.extraOpt=()=>(extraKo?extraKo():'')+(laasPaa()?'<button class="btn alt" data-koeb="gendanmenu">Gendan køb</button>':'');
window.koebForside=()=>laasPaa()?`<div class="fmenu fkoeb"><button data-f="koeb">${svg('laas')}<span>Lås hele spillet op</span></button></div>`:'';
/* landets side på verdenskortet */
const koebKort=a=>{const[l1,l2]=kvNiv(a);return`<header><h3>${AREAS[a].n}</h3><p class="sub">Niveau ${l1} til ${l2}</p></header><div class="vkr"><figure class="koebf" style="${koebBil(a)}"></figure><p class="sub">${AREAS[a].d}</p></div><footer><button class="btn" data-koeb="kort">Lås hele spillet op</button></footer>`};
const uiKo=window.uiHook;window.uiHook=(b,d)=>{if(!d.koeb)return uiKo?uiKo(b,d):false;SFX.ui();if(d.koeb==='kort')koebVindue('kort',kvValgt);else{koebVindue(G.mode==='title'?'front':'menu');if(d.koeb==='gendanmenu')koebSpoerg('gendan')}return true};
