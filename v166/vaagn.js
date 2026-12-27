/* DREADKNELL: helten vågner i sandet, når stormen har taget kræfterne (magt.js). Kun i browseren; prøves med node tools/vaagn.js.
   Mens helten falder, lukker øjnene sig, og lyden bliver dæmpet. Bag de lukkede øjne hentes og bygges det næste sted (forud.js), så ventetiden ses ikke.
   Når stedet er klar, spiller en kort filmscene (film.js): øjnene åbner sig på klem, alt er sløret, de falder i igen, og så er det skarpt, og helten rejser sig fra sandet. Først derefter er styringen spillerens.
   Er filmscenerne slået fra, åbner øjnene sig bare, og man kan gå med det samme. p.ligger (look.js) er, hvor meget helten ligger ned: 0 står, 1 ligger. */
/* luk: så længe er øjnene om at lukke sig. hurtig: om at åbne sig uden film. sloer: slør i skærmpunkter. dyb: så lyst er lyden, når den er mest dæmpet (Hz). rejs: hvornår i scenen helten rejser sig.
   syn: [tid, hvor åbne øjnene er, hvor sløret det er]. Imellem punkterne glider det. rolig er den samme uden blink, til dem, der har slået bevægelse fra */
const VAAGNR={luk:1.35,hurtig:1.3,sloer:11,dyb:380,rejs:[3.2,4.75],
  syn:[[0,0,1],[.15,0,1],[1.15,.42,1],[1.4,.4,.9],[1.62,0,.9],[1.8,0,.85],[2.2,.7,.6],[2.4,.66,.5],[2.62,0,.5],[2.78,0,.45],[3.3,1,.12],[3.75,1,0]],
  rolig:[[0,0,1],[.35,0,1],[2.62,0,1],[3.4,1,.3],[4,1,0]]};
const VAAGN=(()=>{
  let til='',t=0,filter=null,stoevet=0;   // til: '' intet, 'luk' øjnene lukker sig, 'film' scenen kører, 'aabn' uden film
  const el=()=>{let n=$('oejne');if(!n){n=document.createElement('div');n.id='oejne';n.innerHTML='<i class="o"></i><i class="u"></i>';document.body.appendChild(n)}return n};
  /* a: 0 lukkede, 1 helt åbne */
  function laag(a){const n=el();n.hidden=a>=1;const v=(a*78).toFixed(2);n.firstChild.style.transform=`translateY(-${v}%)`;n.lastChild.style.transform=`translateY(${v}%)`}
  function sloer(k){const c=$('gl');c.style.filter=k>.02?`blur(${(k*VAAGNR.sloer).toFixed(1)}px) brightness(${(1+k*.25).toFixed(2)}) saturate(${(1-k*.45).toFixed(2)})`:'';c.style.transform=k>.02?'scale(1.06)':''}
  /* k: 1 dæmpet som under sand, 0 klar. Filteret sættes først ind, når det skal bruges */
  function lyd(k){if(!AC||!lydUd)return;if(!filter){if(!k)return;filter=AC.createBiquadFilter();filter.type='lowpass';filter.Q.value=.5;filter.frequency.value=20000;lydUd.disconnect();lydUd.connect(filter);filter.connect(lydLoft)}
    filter.frequency.setTargetAtTime(20000*Math.pow(VAAGNR.dyb/20000,k),AC.currentTime,.05)}
  function ryd(){til='';laag(1);sloer(0);lyd(0);if(G&&G.p)delete G.p.ligger}
  const syn=s=>{const L=calm?VAAGNR.rolig:VAAGNR.syn;let i=1;while(i<L.length-1&&L[i][0]<s)i++;const a=L[i-1],b=L[i],k=filmMyk(clamp((s-a[0])/(b[0]-a[0]),0,1));return[a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k]};
  /* ét skridt i scenen */
  function skridt(d){t+=d;const[a,s]=syn(t),[r0,r1]=VAAGNR.rejs,p=G.p;laag(a);sloer(s);lyd(clamp(1-(t-1)/2.6,0,1));
    p.ligger=1-filmMyk(clamp((t-r0)/(r1-r0),0,1));
    // sandet falder af, mens helten kommer op
    if(t>r0&&!stoevet){stoevet=1;SFX.swing();GFX.stoev(p.x,p.y,1)}
    if(t>r0+.75&&stoevet===1){stoevet=2;GFX.stoev(p.x,p.y,1)}}
  function start(){
    if(til!=='luk')return 0;t=0;stoevet=0;laag(0);lyd(1);
    if(!filmTil()){til='aabn';return 0}
    til='film';const p=G.p;p.ligger=1;
    // først det, helten selv ser: hen over sandet, helt nede ved jorden. Så helten udefra, og til sidst spillets eget kamera
    const se=(az,o)=>({...bagHelt(5,.9,6,-5,az),fri:.35,...o}),ved=(hv,el,az,h)=>({x:p.x,y:p.y,h,hv,el,az,fov:42,fri:.5}),skift=calm?.4:2.7;
    filmStart({vaagn:1,udsyn:'storm',hver:skridt,efter:ryd,klip:[{l:skift,uden:1,fra:se(-9),til:se(4),ord:''},
      {l:4.55-skift,fra:ved(3.6,20,-24,.45),til:ved(4.6,25,-12,.8)},{l:1.05,fra:ved(4.6,25,-12,.8),til:'hjem'}]});
    FILM.hjem={...FILM.hjem,x:p.x,y:p.y};return 1}
  const tickV=tick;tick=function(dt,dry){
    if(til){const mode=G.mode;
      if(mode!=='play'&&mode!=='pause'||til==='luk'&&!iStorm()||til==='film'&&!(FILM&&FILM.vaagn)||til==='aabn'&&!iStart())ryd();
      else{el().hidden=mode==='pause';
        if(mode==='pause'){sloer(0);lyd(0)}
        else if(til==='luk'){t+=dt;const k=clamp(t/VAAGNR.luk,0,1);laag(.999*(1-k*k));sloer(k*.7);lyd(k)}
        else if(til==='aabn'){t+=dt;const k=clamp(t/VAAGNR.hurtig,0,1);laag(filmMyk(k));sloer(1-k);lyd(1-k);if(k>=1)ryd()}}}
    return tickV(dt,dry)};
  return{luk(){til='luk';t=0},start,get til(){return til},get t(){return t}}
})();
window.VAAGN=VAAGN;
