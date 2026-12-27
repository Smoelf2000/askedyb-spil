/* Askedyb: oplæsning. Telefonens egen stemme læser historien højt, så man kan høre den, mens man slås. Den er slået fra, til man selv
   slår den til under Lyd. Der er ingen lydfiler, og intet sendes nogen steder hen. Hver person har sit eget leje og sin egen fart. */
const LAES={leje:1,fart:.95,ventMest:9,
  folk:{stemme:[.25,.8],morvar:[.55,.82],boss:[.55,.82],kharn:[.3,.85],demon:[.3,.85],brok:[.65,.95],aske:[.9,.95],edda:[1.1,.88],ylva:[1.35,1],tove:[1.2,1.02],ulv:[.8,1.05],soldat:[.85,.9],fange:[1.25,1],
    ysra:[1.4,.75],lytter:[1.8,.7],skipper:[.45,.9],kolos:[.1,.7],rod:[.15,.65],slagge:[.1,.8],halvdan:[.85,1.05],signe:[1.25,1.05],agnes:[1.15,.95],torben:[.6,.9],passager:[1.5,.9]}};
LAES.folk.rival=[.45,.9];LAES.folk.sune=[.75,1.1];LAES.folk.handler=[.7,.85];   // rivalen og købmanden på vejen (liv.js)
const sprogNu=()=>DB.opt.sprog||'da';
const taleSyn=()=>window.speechSynthesis&&window.SpeechSynthesisUtterance?speechSynthesis:null;
let laesNu=null,laesFri=0;
/* den bedste stemme på det sprog, spillet står på. Telefonen kan være længe om at finde sine stemmer, så der spørges hver gang */
function laesStemme(){const s=taleSyn();if(!s)return null;const l=sprogNu()==='en'?'en':'da',V=s.getVoices().filter(v=>v.lang.toLowerCase().replace('_','-').startsWith(l));
  const god=v=>(/enhanced|premium|natural|siri/i.test(v.name+v.voiceURI)?4:0)+(v.localService?2:0)+(/^(da-dk|en-gb)$/i.test(v.lang.replace('_','-'))?1:0);return V.sort((a,b)=>god(b)-god(a))[0]||null}
const laesTil=()=>!!(DB.opt.laes&&!DB.opt.mute&&taleSyn());
function laesStop(){const s=taleSyn();if(laesNu){laesNu=null;if(s)s.cancel()}laesDaemp(0)}
const laesDaemp=til=>lydDaemp('laes',til);
function laes(tekst,hvem,slut){if(!laesTil())return null;const s=taleSyn(),v=laesStemme(),t=tr(tekst).replace(/["“”]/g,'').trim();if(!v||!t)return null;const u=new SpeechSynthesisUtterance(t),[p,r]=LAES.folk[hvem]||[LAES.leje,LAES.fart];
  u.voice=v;u.lang=v.lang;u.pitch=p;u.rate=r;u.volume=Math.min(1,DB.opt.tale??1);if(laesNu)s.cancel();laesSig({u,slut,t,i:0,r});laesDaemp(1);return u}
/* n: {u ytringen, t hele teksten, i tegnet, den er nået til, r farten, slut} */
function laesSig(n){const s=taleSyn(),u=n.u,fra=n.i;laesNu=n;u.rate=Math.min(2,n.r*taleK);u.onboundary=e=>{if(laesNu===n&&n.u===u&&e.charIndex>=0){n.i=fra+e.charIndex;rulTil(samNu?samNu.r:taleR,(n.i+1)/n.t.length)}};u.onend=u.onerror=()=>{if(laesNu!==n||n.u!==u)return;laesNu=null;laesDaemp(0);if(n.slut)n.slut()};s.speak(u)}
/* telefonens stemme kan ikke skifte fart midt i det hele, så den tager resten af linjen forfra i den nye (spol.js) */
function laesFart(){const n=laesNu,s=taleSyn();if(!n||!s)return;const g=n.u,u=n.u=new SpeechSynthesisUtterance(n.t.slice(n.i));for(const k of['voice','lang','pitch','volume'])u[k]=g[k];s.cancel();laesSig(n)}
/* fortællingen nederst på skærmen bliver stående, til linjen er læst færdig */
const tellingL=telling;telling=function(){tellingL();const l=tales[0];if(!l){if(laesNu&&!laesNu.fast)laesStop();return}if(!laesTil())return;const kort=taleT;if(laes(l.t,l.face,()=>{if(tales[0]===l)taleT=Math.min(taleT,.4)}))taleT=Math.max(kort,LAES.ventMest)};
/* samtaler, man selv har åbnet, og filmscenernes linjer */
const dialogL=dialog;dialog=function(o){dialogL(o);if(!o.ask&&o.text){laes(o.text.replace(/\n/g,' '),o.face);if(laesNu)laesNu.fast=1}};
const closeL=closeAll;closeAll=function(){if(laesNu&&laesNu.fast&&!FILM)laesStop();return closeL()};
const klipL=filmKlip;filmKlip=function(i){klipL(i);const K=FILM&&FILM.klip[FILM.i];if(K&&K.ord){const p=filmEl().querySelector('.u p'),b=p.querySelector('b'),t=p.textContent.slice(b?b.textContent.length:0);laes(t.trim()||p.textContent,FILM.hvem||'');if(laesNu)laesNu.fast=1}};
const slutL=filmSlut;filmSlut=function(s){if(laesNu&&(s||FILM&&FILM.slut))laesStop();return slutL(s)};
/* iPhone taler først, når der er trykket på skærmen én gang efter start. Derfor siges der ingenting, helt stille, ved det første tryk */
document.addEventListener('pointerup',()=>{if(laesFri||!laesTil())return;laesFri=1;const u=new SpeechSynthesisUtterance(' ');u.volume=0;taleSyn().speak(u)},true);
document.addEventListener('visibilitychange',()=>{if(document.hidden)laesStop()});
/* knappen under Lyd. Slår man den til, siger Edda en linje, så man kan høre, om man kan lide stemmen */
window.laesOpt=()=>{if(!taleSyn())return'';const t=!!DB.opt.laes,v=laesStemme();return`<button class="tog${t?' on':''}" data-tog="laes" role="switch" aria-checked="${t}">Læs historien højt<i></i></button><p class="hint">${v||!t?'Telefonens egen stemme læser, mens du spiller.':sprogNu()==='en'?'Telefonen har ingen engelsk stemme. Den kan hentes i telefonens indstillinger.':'Telefonen har ingen dansk stemme. Den kan hentes i telefonens indstillinger.'}</p>`};
document.addEventListener('click',e=>{if(!e.target.closest('[data-tog=laes]'))return;if(!DB.opt.laes)return laesStop();laesFri=1;laes('Sæt dig. Jeg fortæller, mens du slås.','edda');if(laesNu)laesNu.fast=1});
if(taleSyn())taleSyn().getVoices();
