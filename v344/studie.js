/* DREADKNELL: spiludviklerens logo på skærmen, mens der hentes, og introen, hver gang spillet startes forfra.
   Logoet (kilder/studie/staal.jpeg) er delt af tools/studie.py i tre lag, der lægges sammen med lys på sort: det kolde W, gløden i revnerne og rammen med navnet. Koldt og glød tilsammen er billedet.
   W'et står koldt og mørkt, mens der hentes. Når spillet er klar, rammer hugget, revnerne bryder i glød, og navnet folder sig ud. Et tryk springer den over.
   Henter siden sig selv igen (ny udgave, manglende filer, telefonen har lukket den i baggrunden), vises kun logoet: `askedybStudie` i sessionStorage lever kun, til spillet lukkes. Det samme navn i localStorage husker, at introen er set før; så venter den ikke på et tryk.
   Navnet må ikke skrives i koden: tools/app.py leder efter det. Prøves med tools/t-studie.js og node tools/studie.js */
const STUDIE=(()=>{
  const SLUT=99,VARER=4,HUG=.95,B={},F={kold:[150,180],gloed:[150,96],ramme:[186,606]},
    LYDE_=[[HUG-.2,'storsving',.7],[HUG,'anslag_snit',.7],[HUG,'brag_knus',.7],[HUG+.02,'boom',.42],[HUG+.35,'baalknit',.7],[1.72,'ambolt',.45]];
  let hentet=null;const hent=()=>hentet||(hentet=Promise.all(Object.keys(F).map(k=>new Promise((ok,nej)=>{const i=new Image();i.onload=()=>{B[k]=i;ok()};i.onerror=nej;i.src=`studie_${k}.webp`}))));
  const kl=x=>x<0?0:x>1?1:x,del=(t,a,b)=>kl((t-a)/(b-a)),ud=x=>1-(1-x)**3,tal=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)};
// her er revnerne i billedet: gnisterne springer ud af dem
const REV=[[292,452],[350,366],[440,362],[466,494],[552,488],[586,372],[684,346],[736,446]];
let glimt=null;
const lys=()=>{if(glimt)return glimt;glimt=document.createElement('canvas');glimt.width=glimt.height=128;const x=glimt.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,190,110,1)');g.addColorStop(.25,'rgba(255,110,30,.5)');g.addColorStop(1,'rgba(255,60,0,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return glimt};
const ske=(c,x,y,b,h,a)=>{if(a>0){c.globalAlpha=kl(a);c.drawImage(lys(),x-b,y-h,2*b,2*h)}};
const lag=(c,k,a)=>{for(;a>.004;a-=1){c.globalAlpha=Math.min(1,a);c.drawImage(B[k],...F[k])}};
/* ét billede af logoet til tiden t. Nederst er der plads til bjælken, mens der hentes */
  function billede(c,b,h,t){
  c.save();c.globalAlpha=1;c.globalCompositeOperation='source-over';c.fillStyle='#000';c.fillRect(0,0,b,h);
  const f=t>=SLUT,k=Math.min(b/860,h/960),ud0=f?1:1-del(t,VARER-.5,VARER),e=t-HUG;
  c.translate(b/2,h*.47);c.scale(k,k);
  if(!f){const z=.98+.02*del(t,0,VARER)+(e>0?.03*Math.exp(-e*7):0);c.scale(z,z);if(e>0&&e<.5){const r=9*Math.exp(-e*8);c.translate(Math.sin(e*90)*r,Math.cos(e*73)*r)}}
  c.translate(-512,-566);c.globalCompositeOperation='lighter';
  // før hugget: W'et anes i mørket, og et lys glider hen over det
  if(!f&&e<=0){lag(c,'kold',.36);const x=60+1000*del(t,.1,HUG);c.save();c.beginPath();c.moveTo(x-70,100);c.lineTo(x+50,100);c.lineTo(x-30,700);c.lineTo(x-150,700);c.closePath();c.clip();lag(c,'kold',.3);c.restore();c.save();c.beginPath();c.moveTo(x-40,100);c.lineTo(x+20,100);c.lineTo(x-60,700);c.lineTo(x-120,700);c.closePath();c.clip();lag(c,'kold',.35);c.restore()}
  else{const puls=f?1:1+.1*Math.sin(t*9)+.06*Math.sin(t*23),flam=f?0:1.5*Math.exp(-e*3.2);
    lag(c,'kold',(f?1:.55+.45*ud(del(e,.05,.6)))*ud0);lag(c,'gloed',(puls+flam)*ud0);
    if(!f)for(const[x,y]of REV)ske(c,x,y,70+90*Math.exp(-e*4),70+90*Math.exp(-e*4),(.10*puls+.8*Math.exp(-e*4.5))*ud0)}
  // selve hugget: en klinge af lys på skrå gennem revnerne
  if(!f&&e>-.09&&e<.34){const a=ud(del(e,-.09,.02)),s=1-del(e,.05,.34),x0=110,y0=560,x1=x0+810*a,y1=y0-330*a;c.globalAlpha=s;const g=c.createLinearGradient(x0,y0,920,230);g.addColorStop(0,'rgba(255,110,30,0)');g.addColorStop(.5,'#ffb25c');g.addColorStop(1,'#fff3dc');c.fillStyle=g;const m=[(x0+x1)/2,(y0+y1)/2],w=13*s;c.beginPath();c.moveTo(x0,y0);c.lineTo(m[0]-w*.4,m[1]-w);c.lineTo(x1,y1);c.lineTo(m[0]+w*.4,m[1]+w);c.closePath();c.fill();ske(c,x1,y1,150,60,s)}
  // gnister, der falder, og gløder, der stiger
  if(!f&&e>0){for(let i=0;i<90;i++){const l=.45+tal(i)*1.0,a=e/l;if(a>=1)continue;const[x,y]=REV[i%8],r=-.4+(tal(i+7)-.5)*3.4,v=170+430*tal(i+99),X=x+Math.cos(r)*v*e*(1-a*.35),Y=y+Math.sin(r)*v*e+420*e*e,z=1.6+tal(i+3)*2.4;c.globalAlpha=(1-a)*ud0;c.fillStyle=i%4?'#ff8a30':'#ffe2a8';c.save();c.translate(X,Y);c.rotate(Math.atan2(Math.sin(r)*v+840*e,Math.cos(r)*v));c.fillRect(-z*2.6,-z/2,z*5.2,z);c.restore()}
    for(let i=0;i<34;i++){const s=e-.15-tal(i+20)*2.2,l=1.3+tal(i+40);if(s<=0||s>l)continue;const[x,y]=REV[(i*3)%8],X=x+(tal(i+60)-.5)*120+Math.sin(s*3+i)*16,Y=y-s*(70+90*tal(i+80)),z=1.5+tal(i+13)*2.2;c.globalAlpha=Math.sin(s/l*Math.PI)*.9*ud0;c.fillStyle=i%3?'#ff7a22':'#ffc070';c.fillRect(X-z/2,Y-z/2,z,z)}}
  // rammen folder sig ud fra midten, og navnet glimter
  {const u=f?1:ud(del(t,1.5,2.05));if(u>0){c.save();c.beginPath();c.rect(512-340*u,600,680*u,350);c.clip();lag(c,'ramme',(f?1:u)*ud0);c.restore();
    const g=f?1:del(t,1.95,2.75);if(g>0&&g<1){const x=170+700*g;c.save();c.beginPath();c.moveTo(x-10,690);c.lineTo(x+50,690);c.lineTo(x,870);c.lineTo(x-60,870);c.closePath();c.clip();lag(c,'ramme',.9);c.restore()}}}
  const bl=!f&&e>0?Math.exp(-e*14)*.35:0;if(bl>.01){c.globalAlpha=bl;c.fillStyle='#ffb070';c.fillRect(-3000,-3000,7000,7000)}
  c.restore()}
  /* skærmen, mens der hentes: W'et koldt og mørkt før introen, ellers hele logoet */
  const el=()=>document.getElementById('load'),set=()=>{try{return sessionStorage.getItem('askedybStudie')}catch(e){return 1}},foer=()=>{try{return localStorage.getItem('askedybStudie')}catch(e){return 1}},
    // prøverne i en browser skal ikke vente på introen. Den prøves selv med tools/studie.js
    vis=()=>!set()&&(!navigator.webdriver||!!window.STUDIEPROEVE)&&!(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches);
  let c=null,x=null,b=0,h=0,sidst=0;
  function tegn(t){sidst=t;const q=el(),d=Math.min(2.5,devicePixelRatio||1);b=q.clientWidth;h=q.clientHeight;if(!b)return;const w=Math.round(b*d),l=Math.round(h*d);if(c.width!==w||c.height!==l){c.width=w;c.height=l}x.setTransform(d,0,0,d,0,0);x.imageSmoothingQuality='high';billede(x,b,h,t)}
  const igen=()=>{if(!el().hidden)tegn(sidst)};
  function begynd(){c=document.getElementById('studieC');x=c.getContext('2d');const f=vis();if(f){STUDIE.paa=1;el().addEventListener('click',lyd)}return hent().then(()=>{if(el().hidden)return;el().classList.toggle('kold',f);tegn(f?0:SLUT);c.classList.add('ind');addEventListener('resize',igen)}).catch(()=>{})}
  /* spillet er klar: allerførste gang kommer hugget, når man rører skærmen, eller af sig selv efter fire sekunder. Siden går den i gang med det samme. Telefonen tillader kun lyd efter et tryk, og et tryk, mens der hentes, tæller med. I iPhone-appen er lyden tændt fra starten (boot i ui.js), så dér ventes der ikke */
  const lyd=()=>audio();
  /* Lyden til hugget. Lydfilen hentes for sig selv, lydene skal pakkes ud, og telefonen er lidt om at tænde sin lyd, så introen venter på dem (højst ms) med det kolde W på skærmen. Er der ingen lyd at vente på, venter den ikke.
     Alle seks lægges på lydens eget ur på én gang, så et billede, der hakker, ikke rykker dem. Altid udgave 0, for det er den, der er pakket ud */
  const hoeres=()=>!!AC&&!DB.opt.mute&&DB.opt.vol>.01;
  let gaar=null,gaarT=-1;   // lyden, der er set gå. Telefonen kan sige "running", mens uret står stille
  const lydKlar=()=>{if(!hoeres())return false;const t=AC.currentTime;if(gaar!==AC){if(gaarT>=0&&t>gaarT&&AC.state==='running')gaar=AC;gaarT=t}let k=gaar===AC&&AC.state==='running';for(const[,n]of LYDE_)if(!LYDBANK.er(n,0)){LYDBANK.hent(n,0);k=false}return k};
  async function ventLyd(ms){const t0=performance.now();let naeste=300,ny=0;gaarT=-1;
    while(!lydKlar()){const t=performance.now()-t0;if(!hoeres()||t>ms)return;
      if(gaar!==AC&&t>naeste){naeste+=300;if(window.appSend&&t>900&&!ny){ny=1;LYDVAGT.ret(1)}else audio()}
      await new Promise(r=>setTimeout(r,40))}}
  async function intro(){try{if(!vis()){STUDIE.paa=0;return}await Promise.race([hent(),new Promise((_,nej)=>setTimeout(nej,5000))])}catch(e){STUDIE.paa=0;return}
    const q=el(),nyt=!foer()&&!(AC&&AC.state==='running');STUDIE.klar=1;q.classList.add('klar');document.getElementById('loadT').textContent=nyt?'Rør skærmen':'';
    if(!nyt)await ventLyd(window.appSend?2500:1200);
    await new Promise(ok=>{let t0=0,bus=null,paaVej=0;const slut=()=>{if(!t0)return;if(bus&&performance.now()-t0<VARER*1000-50)bus.gain.setTargetAtTime(0,bus.context.currentTime,.06);t0=0;STUDIE.paa=0;q.removeEventListener('pointerdown',ned);q.removeEventListener('click',lyd);removeEventListener('resize',igen);try{sessionStorage.setItem('askedybStudie','1');localStorage.setItem('askedybStudie','1')}catch(e){}tegn(VARER);ok()},
      // er lyden først klar midt i introen, kommer resten med
      laeg=t=>{if(bus||!lydKlar())return;bus=AC.createGain();bus.connect(busS);for(const[ved,navn,v]of LYDE_)if(ved>t-.1)LYDBANK.spil(navn,{v,i:0,bus,t:AC.currentTime+Math.max(0,ved-t)})},
      gaa=()=>{if(t0)return;clearTimeout(ur);t0=performance.now();q.classList.remove('kold');q.classList.add('intro');laeg(0);requestAnimationFrame(f)},
      f=()=>{if(!t0)return;const t=(performance.now()-t0)/1000;laeg(t);if(t>=VARER)return slut();tegn(t);requestAnimationFrame(f)},
      ned=()=>{if(!t0){if(!paaVej){paaVej=1;clearTimeout(ur);setTimeout(()=>ventLyd(700).then(gaa),60)}}else if(performance.now()-t0>500)slut()},ur=setTimeout(gaa,nyt?4000:0);
      q.addEventListener('pointerdown',ned)})}
  return{hent,begynd,intro,billede,vis,SLUT,VARER,LYDE:LYDE_,paa:0}})();
