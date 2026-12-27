/* DREADKNELL: hvad er det, og hvad skal jeg bruge det til? Et tryk på tallet for guld eller jernstøv (matTal) åbner et kort med tre ting: hvad det er, hvor man får det, og hvad det bruges til.
   Kortet ligger oven på det vindue, man står i, og et tryk hvor som helst lukker det igen. Det kommer aldrig af sig selv, og ikke ude i kampen.
   En linje kan have en betingelse, så den først står der, når man har mødt det, den handler om. Ny brug af guld eller støv skal have en linje her. Prøves af tools/t-mat.js */
const MATR={
  guld:{n:'Guld',ic:'coins',tal:()=>H.gold,hvad:'Det gør dig stærkere, mest hos smeden Brok.',
    fra:[['Fjender, kister og krukker'],['Opgaver'],['Udstyr, du sælger hos Ylva'],['Vaks, når han sælger for dig',()=>H.lvl>=VAKS.salg.lv&&vaksMed()],['Kåres dusører',()=>folk('kaare')]],
    til:[['Forstærk dit udstyr hos Brok',()=>kan('smed')],['Køb udstyr og eliksirer hos Ylva'],['Byg lejren større hos Grethe',()=>kan('byg')],['Flere pladser i din egen kiste',()=>kan('kiste')&&!!kistePris()],['Hug støtter hos Odd',()=>folk('odd')]]},
  stoev:{n:'Jernstøv',ic:'stoev',tal:()=>H.stoev||0,hvad:'Støv af gammelt udstyr. Det betaler for det arbejde, guld ikke kan klare alene.',
    fra:[['Udstyr, du sælger hos Ylva. Sjældne ting giver mest'],['Vaks, når han sælger for dig',()=>H.lvl>=VAKS.salg.lv&&vaksMed()],['Nye sider i monsterbogen',()=>kan('bog')],['Prøvesten og revner',()=>((H.tael||{}).proeve||0)>0||((H.rev||{}).antal||0)>0],['Kåres dusører',()=>folk('kaare')]],
    til:[['Brok sætter en legendarisk kraft i andet udstyr',()=>kan('kraft')],['Brok smeder nyt udstyr til dig',()=>kan('ny')],['Brok forstærker udstyr længere end +9',()=>kan('smed')&&H.lvl>=SMEDJE.op2.lv],['Grethes bygninger fra trin 2',()=>kan('byg')],['Odds støtter, der virker for altid',()=>folk('odd')],['Større boder til dem, du har reddet',()=>lejrTal()>0]]},
  sten:{n:'Ædelsten',ic:'rubin',kan:()=>kan('sten'),tal:()=>H.bag.filter(i=>i.k==='gem'&&!isRune(i)).length,hvad:'Sæt den i et tomt hul i dit udstyr, så bliver det bedre.',
    fra:[['Bosser, anførere og kister'],['Gåder og skjulte rum']],
    til:[['Skade, når den sidder i dit våben'],['Forsvar og liv, når den sidder i andet udstyr'],['Tre ens bliver til én bedre hos Brok',()=>kan('smed')]]},
  rune:{n:'Runer',ic:'rune_ild',kan:()=>kan('runer'),tal:()=>H.bag.filter(i=>i.k==='gem'&&isRune(i)).length,hvad:'Sættes i huller som ædelsten. To bestemte runer i samme ting bliver til et runeord med sin egen kraft.',
    fra:[['Bosser, anførere og revner'],['Kåres dusører, en gang imellem',()=>folk('kaare')]],
    til:[['Se runeordene hos Brok under Runer'],['Tre ens bliver til én sjældnere hos Brok']]}};
/* linjerne, som helten kan bruge lige nu. Er der ingen endnu, står der, hvornår de kommer */
const matLinjer=L=>L.filter(l=>!l[1]||l[1]()).map(l=>l[0]);
const matKan=()=>Object.keys(MATR).filter(k=>!MATR[k].kan||MATR[k].kan());
/* tallet selv, som en knap man kan trykke på */
const matTal=(k,html,cl='')=>`<button class="mtal${cl?' '+cl:''}" data-mat="${k}" aria-label="Hvad er det?">${html}</button>`;
const matBil=k=>k==='rune'?svg('node'):mynt(MATR[k].ic);
function matKort(k){const M=MATR[k],til=matLinjer(M.til),l=t=>`<li>${t}</li>`;
  return`<div class="panel matk" role="dialog"><nav>${matKan().map(q=>`<button data-mat="${q}" class="${q===k?'on':''}" aria-label="${MATR[q].n}">${matBil(q)}<b>${fmt(MATR[q].tal())}</b></button>`).join('')}</nav><h3>${M.n}</h3><p>${M.hvad}</p><div class="matd"><section><h4>Her får du det</h4><ul>${matLinjer(M.fra).map(l).join('')}</ul></section><section><h4>Det bruger du det til</h4><ul>${(til.length?til:['Det finder du ud af lidt længere fremme. Gem det bare']).map(l).join('')}</ul></section></div></div>`}
const matLuk=()=>{if($('mat').hidden)return false;SFX.ui();vindue('mat',false);return true};
function matAaben(k){if(!H||!MATR[k])return;SFX.ui();$('mat').innerHTML=matKort(k);if($('mat').hidden)vindue('mat',true)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-mat]');if(b){e.stopPropagation();return matAaben(b.dataset.mat)}if(!$('mat').hidden){e.stopPropagation();matLuk()}},true);
