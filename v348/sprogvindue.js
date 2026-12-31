/* DREADKNELL: sprogvinduet. En lille knap på forsiden åbner det, og i menuen står de samme knapper under Spil, Sprog. Seks store knapper, hvert sprog med sit eget navn, og det valgte lyser i guld.
   Ordlisterne og reglerne ligger i sprog.js. Under Om spillet står "Meld en fejl i teksten": den åbner telefonens mail med en færdig besked med udgave, sprog og sted.
   POLITIK er adressen på privatlivspolitikken. Apple kræver et link til den inde i spillet, og knappen under Om spillet kommer, når adressen er skrevet her. I appen åbner den telefonens browser (Spil.swift)
   FEJLTIL er spillets adresse til spillere. Den står også under knappen, hvis telefonen ikke har en mail sat op. Det er den eneste adresse, tools/app.py lader slippe med ud */
const POLITIK='https://dreadknell.github.io/privacy/',FEJLTIL='wanggamestudio@gmail.com',GLOBUS='<svg class="globus" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 .01 0zM3.5 9h17M3.5 15h17M12 3c-5 5-5 13 0 18M12 3c5 5 5 13 0 18" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
let sprogFra='',sprogVenter='';
/* knapperne til vinduet og menuen, og knappen på forsiden */
const sprogKnapper=()=>{const v=sprogVenter||sprogNu();return`<div class="sprogg">${Object.entries(SPROGE).map(([k,n])=>`<button class="btn alt${k===v?' on':''}${k===sprogVenter?' venter':''}" data-sprog="${k}" lang="${k}" aria-pressed="${k===v}"><span data-tr>${n}</span></button>`).join('')}</div><p class="hint">Stemmerne er på engelsk.</p>`};

const sprogKnap=()=>`<div class="seg"><button data-f="sprog" aria-label="Sprog">${GLOBUS}<span data-tr>${SPROGE[sprogNu()].replace(/ \(.*/,'')}</span></button></div>`;
function tegnSprog(){tegnVindue('sprogv',`<div class="panel big sprogp">${head('Sprog')}${sprogKnapper()}</div>`)}
function sprogVindue(fra=''){sprogFra=fra;sprogVenter='';show('sprogv');tegnSprog()}
/* tilbage til det sted, man kom fra: forsiden eller Indstillinger */
function sprogLuk(){sprogVenter='';if(sprogFra==='front')title();else menu('opt',1)}
/* ordlisten til et nyt sprog hentes først, når det vælges. Kan den ikke hentes, bliver det gamle sprog */
async function nytSprog(v){if(!SPROGE[v]||v===sprogNu()&&SPROG===v&&!sprogVenter)return;SFX.ui();sprogVenter=v;const vis=()=>{if(!$('sprogv').hidden)tegnSprog();else if(!$('menu').hidden&&tab==='opt'&&optFane==='sprog')draw()};if(!sprogKlar(v))vis();
  try{if(!await sprog(v))return}catch(e){if(sprogVenter!==v)return;sprogVenter='';vis();return toast('Sproget kunne ikke hentes','Prøv igen med net','#ff9a7a')}
  sprogVenter='';DB.opt.sprog=v;DB.opt.sprogV=1;last={};persist();vis()}
const uiSp=window.uiHook;window.uiHook=(b,d)=>{if(d.sprog){nytSprog(d.sprog);return true}if(d.do==='tekstfejl'){SFX.ui();tekstFejl();return true}if(d.do==='politik'){SFX.ui();if(window.appSend)location.href=POLITIK;else window.open(POLITIK,'_blank','noopener');return true}return uiSp?uiSp(b,d):false};
document.addEventListener('click',e=>{const b=e.target.closest('#sprogv button');if(!b)return;e.stopPropagation();if(b.dataset.sprog)return nytSprog(b.dataset.sprog);SFX.ui();sprogLuk()},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('sprogv').hidden){e.stopPropagation();sprogLuk()}},true);
/* beskeden, spilleren sender. Den har kun udgave, sprog og sted med og intet om spilleren */
function tekstFejlOrd(){const hvor=H&&!H.proeve&&AREAS[G.area]?AREAS[G.area].n:'';return[`${SPILNAVN}${UDGAVE?' v'+UDGAVE:''}, ${SPROGE[sprogNu()]}${hvor?', '+tr(hvor):''}`,tr('Der står')+': ',tr('Der burde stå')+': '].join('\n')}
async function tekstFejl(){const t=tekstFejlOrd();
  if(FEJLTIL){location.href=`mailto:${FEJLTIL}?subject=${encodeURIComponent(SPILNAVN)}&body=${encodeURIComponent(t)}`;return}
  if(navigator.share)try{await navigator.share({text:t});return}catch(e){if(e.name==='AbortError')return}
  try{await navigator.clipboard.writeText(t);toast('Beskeden er kopieret','Sæt den ind, hvor du vil skrive')}catch(e){toast('Beskeden kunne ikke deles','Skriv fejlen ned, og prøv igen')}}
