/* Kun app-udgaven: spillet på sin egen adresse, lagt på hjemmeskærmen */
(()=>{
  const app=navigator.standalone===true||matchMedia('(display-mode:standalone),(display-mode:fullscreen)').matches;
  // knappernes plads er smallere end skærmen, når telefonen har kamera i kanten
  const bred=()=>{const s=getComputedStyle($('hud')),w=W-(parseFloat(s.left)||0)-(parseFloat(s.right)||0);document.body.classList.toggle('w7',w<=700)};
  const layF=lay;lay=()=>{layF();bred()};
  // iPhone melder nogle gange den gamle størrelse lige efter en drejning
  const igen=()=>{for(const t of[60,350,900])setTimeout(()=>{if(W!==(rot?innerHeight:innerWidth)||HT!==(rot?innerWidth:innerHeight)||rot!==(touch&&innerHeight>innerWidth))size()},t)};
  addEventListener('orientationchange',igen);addEventListener('pageshow',igen);document.addEventListener('visibilitychange',()=>{if(!document.hidden)igen()});igen();
  if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
  // i en almindelig browser viser forsiden, hvordan spillet bliver til en app
  const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||/Mac/.test(navigator.platform)&&navigator.maxTouchPoints>1;
  if(!app&&touch){const t=drawTitle;drawTitle=()=>{t();if(FORS.side==='front')$('title').querySelector('.seg').insertAdjacentHTML('beforeend','<button id="appB">Gør til app</button>')};
    $('title').addEventListener('click',e=>{if(!e.target.closest('#appB'))return;SFX.ui();
      dialog({title:'Gør til app',ask:1,text:ios?'1. Tryk på Del i Safari. Den kan ligge under de tre prikker.\n2. Vælg Føj til hjemmeskærm, og tryk Tilføj.\n3. Åbn DREADKNELL fra det nye ikon.\nAppen har sine egne helte. Flyt dem med Flyt helte.':'Åbn browserens menu, og vælg Føj til startskærm eller Installer app. Åbn så DREADKNELL fra det nye ikon.',opts:[['Luk',()=>title()]]})})}
  // spillet gemmes på telefonen, når forsiden er klar, så det starter hurtigt og kan spilles uden net
  if('serviceWorker'in navigator){const rod=new URL('../',document.baseURI);
    navigator.serviceWorker.register(new URL('sw.js',rod),{scope:rod.pathname,updateViaCache:'none'}).then(()=>navigator.serviceWorker.ready).then(r=>{const hent=()=>r.active&&r.active.postMessage('hent');
      // spørg selv efter en ny udgave: browseren kan vente længe med det, når telefonen har travlt, og så får den gamle udgave beskeden. Den nye henter først, når den er klar
      const spoerg=()=>r.update().catch(()=>{}).then(()=>{const n=r.installing||r.waiting;if(n)n.addEventListener('statechange',()=>{if(n.state==='activated')hent()});else hent()});
      const v=setInterval(()=>{if($('load').hidden){clearInterval(v);setTimeout(spoerg,4000)}},500)}).catch(e=>console.warn('uden net',e&&e.message))}
})();
