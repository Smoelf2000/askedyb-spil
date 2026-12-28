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
  /* En ny udgave. En iPhone henter ikke siden igen, når appen kun har ligget i baggrunden, så spillet spørger selv: når det kommer frem igen, og hvert kvarter.
     Er der en nyere, hentes den på telefonen imens, og siden skiftes ud et roligt sted: på forsiden med det samme og ellers i lejren, når hele udgaven er hentet, enten lige når helten kommer hjem, eller når appen kommer frem igen, og ingen har rørt skærmen.
     Aldrig i kamp, i en samtale eller film, i den rolige begyndelse eller med en lånt helt eller testhelt, og højst én gang hvert kvarter for den samme udgave. På forsiden prøves op til fire gange med 20 sekunder imellem, for på et langsomt net kan den gamle forside komme igen (sw.js venter kun 4 sekunder). Helten står i lejren igen bagefter. Prøves med node tools/app-skift.js */
  const rod=new URL('../',document.baseURI),nu=+UDGAVE||0,NYT={igen:15*60e3,snart:20e3,puls:4000,ro:2500};let ny=0,klar=0,bedt=0,spurgt=0,roert=0,hent=null;
  const husk=(k,v)=>{try{if(v===undefined)return JSON.parse(sessionStorage.getItem(k)||'null');sessionStorage.setItem(k,JSON.stringify(v))}catch(e){return null}};
  addEventListener('pointerdown',()=>{roert=Date.now()},true);
  const roligt=()=>{if(document.hidden||!$('talk').hidden||document.body.classList.contains('film'))return 0;
    if(G.mode==='title')return FORS.side==='front'&&!indst&&!skrivF&&Date.now()-roert>NYT.ro;
    return klar&&(G.mode==='play'||G.mode==='pause')&&G.area==='camp'&&G.p&&!G.p.dead&&!H.laan&&!H.hop&&!H.proeve&&!H.intro&&!rolig()&&(!rejseNu()||LANDE.includes(rejseNu().a))};   // kom helten hjem gennem portalen midt i en dungeon, venter skiftet, for etagen, som den står, findes kun i den åbne side (portal.js)
  function skift(){const f=husk('askedyb-skift'),n=f&&f.v===ny?f.n||1:0;if(!(ny>nu)||!roligt()||n&&Date.now()-f.t<(n<4&&G.mode==='title'?NYT.snart:NYT.igen))return;
    const spil=G.mode!=='title';if(spil){persist();const d=readSave(store.get(SAVED)),h=d&&d.heroes[hid(H)];if(!h||h.sv!==H.sv)return}   // kunne helten ikke gemmes, bliver siden
    husk('askedyb-skift',{v:ny,t:Date.now(),n:n+1});if(spil)husk('askedyb-videre',{id:hid(H),t:Date.now()});location.reload()}
  async function kig(){if(!nu||document.hidden||Date.now()-spurgt<3e3)return;spurgt=Date.now();
    try{const s=await fetch(rod,{cache:'no-cache'}),v=s.ok?+(/<base href="v(\d+)/.exec(await s.text())||[])[1]||0:0;if(v>ny&&v>nu){ny=v;klar=bedt=0}}catch(e){}puls()}
  // kun den nye udgaves lager er tilbage, når alle dens filer er på plads (sw.js)
  const hentet=async()=>{const k=(await caches.keys()).filter(n=>n.startsWith('askedyb-'));return k.length===1&&k[0]==='askedyb-v'+ny};
  async function puls(){if(!ny||document.hidden)return;if(!bedt&&hent&&(G.mode!=='play'||G.safe||udenFjender())){bedt=1;hent()}
    if(!klar&&window.caches)klar=await hentet().catch(()=>0);if(G.mode==='title'||Date.now()-frem<60e3&&roert<frem)skift()}
  let frem=0;const igenFremme=()=>{if(!document.hidden){frem=Date.now();kig()}};document.addEventListener('visibilitychange',igenFremme);addEventListener('pageshow',e=>{if(e.persisted)igenFremme()});
  setInterval(puls,NYT.puls);setInterval(kig,NYT.igen);
  HOOK.push((t,d)=>{if(t==='enter'&&d==='camp')setTimeout(skift,0)});
  // siden er lige skiftet ud: tilbage til den samme helt i lejren
  const vid=husk('askedyb-videre');if(vid){husk('askedyb-videre',null);const t=title;title=()=>{title=t;t();const h=Date.now()-vid.t<12e4&&DB.heroes[vid.id];if(!h)return;vaelg(h);begin();if(nu===(husk('askedyb-skift')||{}).v)setTimeout(()=>toast('Spillet er opdateret',udgTekst(),'#9fb4ff'),2500)}}
  // spillet gemmes på telefonen, når forsiden er klar, så det starter hurtigt og kan spilles uden net
  if('serviceWorker'in navigator){
    navigator.serviceWorker.register(new URL('sw.js',rod),{scope:rod.pathname,updateViaCache:'none'}).then(()=>navigator.serviceWorker.ready).then(r=>{const bed=()=>r.active&&r.active.postMessage('hent');
      // spørg selv efter en ny udgave: browseren kan vente længe med det, når telefonen har travlt, og så får den gamle udgave beskeden. Den nye henter først, når den er klar
      hent=()=>r.update().catch(()=>{}).then(()=>{const n=r.installing||r.waiting;if(n)n.addEventListener('statechange',()=>{if(n.state==='activated')bed()});else bed()});
      const v=setInterval(()=>{if($('load').hidden){clearInterval(v);setTimeout(()=>{hent();kig()},4000)}},500)}).catch(e=>console.warn('uden net',e&&e.message))}
})();
