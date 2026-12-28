/* DREADKNELL: sprogvinduet. Én linje under Spil og en lille knap på forsiden åbner det. Seks store knapper, hvert sprog med sit eget navn, og det valgte lyser i guld.
   Ordlisterne og reglerne ligger i sprog.js. Under Om spillet står "Meld en fejl i teksten": den deler en færdig besked med udgave, sprog og sted, og spilleren vælger selv, hvem den sendes til.
   FEJLTIL er adressen, der skal stå som modtager. Den er tom, til den er valgt, og må aldrig være en privat adresse */
const FEJLTIL='',GLOBUS='<svg class="globus" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 .01 0zM3.5 9h17M3.5 15h17M12 3c-5 5-5 13 0 18M12 3c5 5 5 13 0 18" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
let sprogFra='',sprogVenter='';
/* linjen under Spil, og knappen på forsiden */
const sprogValg=()=>`<button class="btn alt sprogk" data-do="sprogvindue">${GLOBUS}<span>Sprog</span><b data-tr>${SPROGE[sprogNu()]}</b></button>`;
const sprogKnap=()=>`<div class="seg"><button data-f="sprog" aria-label="Sprog">${GLOBUS}<span data-tr>${SPROGE[sprogNu()]}</span></button></div>`;
function tegnSprog(){const v=sprogVenter||sprogNu();$('sprogv').innerHTML=`<div class="panel big sprogp">${head('Sprog')}<div class="sprogg">${Object.entries(SPROGE).map(([k,n])=>`<button class="btn alt${k===v?' on':''}${k===sprogVenter?' venter':''}" data-sprog="${k}" lang="${k}" aria-pressed="${k===v}"><span data-tr>${n}</span></button>`).join('')}</div><p class="hint">Stemmerne er på engelsk.</p></div>`}
function sprogVindue(fra=''){sprogFra=fra;sprogVenter='';show('sprogv');tegnSprog()}
/* tilbage til det sted, man kom fra: forsiden eller Indstillinger */
function sprogLuk(){sprogVenter='';if(sprogFra==='front')title();else menu('opt')}
/* ordlisten til et nyt sprog hentes først, når det vælges. Kan den ikke hentes, bliver det gamle sprog */
async function nytSprog(v){if(!SPROGE[v]||v===sprogNu()&&SPROG===v&&!sprogVenter)return;SFX.ui();sprogVenter=v;const vis=()=>{if(!$('sprogv').hidden)tegnSprog()};if(!sprogKlar(v))vis();
  try{if(!await sprog(v))return}catch(e){if(sprogVenter!==v)return;sprogVenter='';vis();return toast('Sproget kunne ikke hentes','Prøv igen med net','#ff9a7a')}
  sprogVenter='';DB.opt.sprog=v;last={};persist();vis()}
const uiSp=window.uiHook;window.uiHook=(b,d)=>{if(d.do==='sprogvindue'){SFX.ui();sprogVindue();return true}if(d.do==='tekstfejl'){SFX.ui();tekstFejl();return true}return uiSp?uiSp(b,d):false};
document.addEventListener('click',e=>{const b=e.target.closest('#sprogv button');if(!b)return;e.stopPropagation();if(b.dataset.sprog)return nytSprog(b.dataset.sprog);SFX.ui();sprogLuk()},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('sprogv').hidden){e.stopPropagation();sprogLuk()}},true);
/* beskeden, spilleren sender. Den har kun udgave, sprog og sted med og intet om spilleren */
function tekstFejlOrd(){const hvor=H&&!H.proeve&&AREAS[G.area]?AREAS[G.area].n:'';return[`${SPILNAVN}${UDGAVE?' v'+UDGAVE:''}, ${SPROGE[sprogNu()]}${hvor?', '+tr(hvor):''}`,tr('Der står')+': ',tr('Der burde stå')+': '].join('\n')}
async function tekstFejl(){const t=tekstFejlOrd();
  if(FEJLTIL){location.href=`mailto:${FEJLTIL}?subject=${encodeURIComponent(SPILNAVN)}&body=${encodeURIComponent(t)}`;return}
  if(navigator.share)try{await navigator.share({text:t});return}catch(e){if(e.name==='AbortError')return}
  try{await navigator.clipboard.writeText(t);toast('Beskeden er kopieret','Sæt den ind, hvor du vil skrive')}catch(e){toast('Beskeden kunne ikke deles','Skriv fejlen ned, og prøv igen')}}
