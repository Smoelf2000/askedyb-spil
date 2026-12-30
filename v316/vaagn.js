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
  const el=()=>{let n=$('oejne');if(!n){n=document.createElement('div');n.id='oejne';n.innerHTML='<i class="o"></i><i class="u"></i><b></b>';document.body.appendChild(n)}return n};
  /* a: 0 lukkede, 1 helt åbne */
  function laag(a){const n=el();n.hidden=a>=1;const v=(a*78).toFixed(2);n.firstChild.style.transform=`translateY(-${v}%)`;n.children[1].style.transform=`translateY(${v}%)`;n.lastChild.style.opacity=clamp(1-a*2.2,0,1).toFixed(2)}
  function sloer(k){const c=$('gl');c.style.filter=k>.02?`blur(${(k*VAAGNR.sloer).toFixed(1)}px) brightness(${(1+k*.25).toFixed(2)}) saturate(${(1-k*.45).toFixed(2)})`:'';c.style.transform=k>.02?'scale(1.06)':''}
  /* k: 1 dæmpet som under sand, 0 klar. Filteret sættes først ind, når det skal bruges */
  function lyd(k){if(!AC||!lydUd)return;if(filter&&filter.context!==AC)filter=null;if(!filter){if(!k)return;filter=AC.createBiquadFilter();filter.type='lowpass';filter.Q.value=.5;filter.frequency.value=20000;lydUd.disconnect();lydUd.connect(filter);filter.connect(lydLoft)}
    filter.frequency.setTargetAtTime(20000*Math.pow(VAAGNR.dyb/20000,k),AC.currentTime,.05)}
  /* hjertet banker, til øjnene åbner sig. Uret er browserens eget, for spillets står stille, mens stedet bygges */
  let puls=0;const bank=paa=>{clearInterval(puls);puls=0;if(paa){SFX.hjerte(.9);puls=setInterval(()=>{if(til!=='luk'&&!(til==='film'&&t<2.7)||document.hidden)return bank(0);if(G.mode!=='pause')SFX.hjerte(1)},820)}};
  function ryd(){til='';bank(0);laag(1);sloer(0);lyd(0);if(G&&G.p)delete G.p.ligger}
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
  return{luk(){til='luk';t=0;bank(1)},start,get til(){return til},get t(){return t}}
})();
window.VAAGN=VAAGN;

/* ---------- Stormen omkring helten ---------- */
/* En hvirvel af sand og mørke med et hul i midten, lagt mellem spillet og knapperne. Den drejer i css, så den også lever, mens telefonen har travlt med at bygge stedet.
   Lukket er den, mens stormen hentes. Så åbner den sig og er væk i selve kampen, så telefonen har kræfterne dér, og den lukker sig igen, når kræfterne tages. hul: [mens der hentes, helt åben, når helten falder], hvor stort hullet er. ind: sekunder om at åbne sig. zoom: så tæt går kameraet på helten, når den falder */
const HVIRV={hul:[.5,1.5,.62],ind:2.2,zoom:.55,px:384};
(()=>{let n=null,h=HVIRV.hul[0],zoom=0;
  /* billedet tegnes én gang: striber af sand i en spiral, tomt i midten og tæt i kanten */
  function maleri(fro,farver){const S=HVIRV.px,c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d'),im=x.createImageData(S,S),D=im.data,G_=64,g=new Float32Array(G_*G_);let q=fro;for(let i=0;i<g.length;i++){q=(q*16807)%2147483647;g[i]=q/2147483647}
    const st=(u,v,P)=>{const a=Math.floor(u),b=Math.floor(v),p=u-a,r=v-b,m=(i,j)=>g[((j%G_+G_)%G_)*G_+((i%P+P)%P)],f=p*p*(3-2*p),e=r*r*(3-2*r);return(m(a,b)*(1-f)+m(a+1,b)*f)*(1-e)+(m(a,b+1)*(1-f)+m(a+1,b+1)*f)*e};
    for(let y=0;y<S;y++)for(let i=0;i<S;i++){const dx=(i/S-.5)*2,dy=(y/S-.5)*2,d=Math.hypot(dx,dy),v=(Math.atan2(dy,dx)/Math.PI/2+.5)*G_+d*20,k=st(v*.25,d*9,16)*.55+st(v*.5,d*22,32)*.3+st(v,d*44,64)*.15,a=clamp((d-.2)/.42,0,1)*clamp((1-d)/.08,0,1),t=clamp((k-.3)*2,0,1),o=(y*S+i)*4;
      for(let j=0;j<3;j++)D[o+j]=farver[0][j]+(farver[1][j]-farver[0][j])*t;D[o+3]=255*a*a*(3-2*a)*(.3+.7*clamp((k-.22)*2.4+(d-.45)*1.1,0,1))}
    x.putImageData(im,0,0);return c}
  function lav(){n=document.createElement('div');n.id='hvirvel';const a=document.createElement('div');for(const[f,c]of[[77,[[20,12,20],[92,62,46]]],[4021,[[10,6,14],[128,88,60]]]])a.appendChild(maleri(f,c));n.appendChild(a);$('view').after(n)}
  const saet=(k,o)=>{h=k;n.hidden=false;n.style.visibility='';n.firstChild.style.transform=`translate(-50%,-50%) scale(${k.toFixed(3)})`;n.style.opacity=o.toFixed(2)};
  HOOK.push(t=>{if(t!=='enter')return;const s=iStorm();if(s&&!n)lav();document.body.classList.toggle('stormind',s);if(s){zoom=0;saet(HVIRV.hul[0],1);SFX.vindstoed()}else if(n)n.hidden=true});
  const tickH=tick;tick=function(dt,dry){const s=G&&iStorm()&&G.mode!=='title',M=s&&G.magt;
    if(n&&!n.hidden&&!s){n.hidden=true;document.body.classList.remove('stormind')}
    if(M&&n&&!FORUD.sort&&G.mode==='play'){const[a,b,c]=HVIRV.hul,y=q=>filmMyk(clamp(q,0,1));document.body.classList.toggle('stormind',M.t<.25||M.fald>.25);
      if(M.fald){const k=y(M.fald/2.4);zoom=k;saet(b+(c-b)*k,Math.min(1,k*3))}else{const k=y(M.t/HVIRV.ind);zoom=0;if(k<1)saet(a+(b-a)*k,1-k*k*k);else n.style.visibility='hidden'}}
    return tickH(dt,dry)};
  const f=GFX.frame;GFX.frame=(g,dt,o={})=>f(g,dt,zoom>.002&&g.magt&&!o.film&&iStorm()?{...o,zoom:(o.zoom||1)*(1+HVIRV.zoom*zoom)}:o)})();
