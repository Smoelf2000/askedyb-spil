/* DREADKNELL: pause med det samme, når telefonen tager over (et opkald, låseknappen, en anden app), og tre sekunders ro, når man er tilbage.
   Verden står stille i roen, og en ring tæller ned. Fingrene må gerne ligge klar: styrepinden og knapperne tager imod imens, og det, man holder nede, virker fra første øjeblik.
   Er der fjender tæt på, og har ingen rørt skærmen, venter spillet på det første tryk, så helten ikke dør, mens telefonen ligger på bordet.
   Hjemme i lejren og i en filmscene er der ingen ro: dér går det bare videre. Åbner man en menu imens, er det menuen, der bestemmer.
   Prøves med tools/t-pause.js og node tools/afbrydelser.js */
const PAUSER={ro:3};
const PAUSE=(()=>{
  // til: spillet er stoppet af telefonen. venter: siden er her stadig, men noget ligger over den (et banner, Siri). uden: grafikkortet er taget
  let til=0,t=0,roert=0,venter=0,uden=0,vist='';
  const ro=()=>!G.safe&&!!G.p&&!G.p.dead&&!FILM&&!VAAGN.til&&!document.body.classList.contains('stormind');
  const vindueAabent=()=>SCR.some(s=>$(s)&&!$(s).hidden&&!(s==='talk'&&samNu));
  /* n: tallet i ringen, 0 er "rør skærmen". k: hvor meget af ringen, der er tilbage */
  function tegn(n,k){const e=$('ro'),v=n===null?'':String(n);if(v!==vist){vist=v;e.hidden=n===null;e.classList.toggle('roer',n===0);e.querySelector('b').textContent=n||''}if(n!==null)e.querySelector('.f').style.strokeDashoffset=100-k*100}
  function slut(){til=venter=0;tegn(null)}
  function videre(){slut();G.mode='play';last={}}
  function stop(v){if(G.mode!=='play'&&!til)return;G.mode='pause';til=1;t=roert=0;venter=v?1:0}
  function tik(dt){if(!til)return;if(G.mode!=='pause'||vindueAabent())return slut();if(document.hidden||uden)return tegn(null);if(!ro())return videre();
    if(venter){if(document.hasFocus()&&!(AC&&AC.state==='interrupted')||roert)venter=0;else return tegn(0,1)}
    t+=dt;if(t<PAUSER.ro)return tegn(Math.ceil(PAUSER.ro-t),1-t/PAUSER.ro);
    if(roert||!iFare())videre();else tegn(0,1)}
  for(const n of['pointerdown','pointermove','keydown'])addEventListener(n,()=>{roert=1},true);
  return{stop,tik,uden:v=>{uden=v},get til(){return!!til}}})();
