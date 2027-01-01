/* DREADKNELL: Lykkehjulets vindue. Til venstre hjulet, til højre indsatsen, præmierne med deres chance og knappen. Reglerne og alle tal står i hjul.js.
   Præmien er givet, før hjulet begynder at dreje. Vinduet viser det først, når hjulet står stille. */
const HJULU={tid:calm?.8:3.6,omgange:calm?1:4,
  // malingens farve, det malede billede fra ikoner.js, tegnet, til billedet er hentet, og det, der står under en gevinst i guld
  felt:{top:['#b8481c','Slaggekongens krone','sun'],fem:['#c8902a','coins','moent','x5'],dob:['#a07a30','coins','moent','x2'],igen:['#8a7347','coins','moent','x1'],ting:['#2f56a8','sword0','blade'],rune:['#6a37a6','nat','thorn'],sten:['#1c8a58','smaragd','orb'],stoev:['#5d7288','stoev','hammer'],tom:['#33261b','','']}};
let hjSats='lille',hjR=null,hjVinkel=0,hjKoerer=0,hjNr=0,hjOrd='';
const hjNavn=(f,k)=>{const S=HJUL.sats[k];return f==='top'?S.op?'Legendarisk +'+S.op:S.top>3?'Legendarisk ting':'Ting fra et sæt':f==='ting'?S.ting>2?'Ting fra et sæt':S.ting>1?'Sjælden ting':'Magisk ting':f==='rune'?'Rune':f==='sten'?'Ædelsten':f==='stoev'?`${S.stoev} jernstøv`:f==='tom'?'Ingenting':`${fmt(hjulSats(k)*HJUL.gang[f])} guld`};
/* Skiven og rammen er malet af tools/hjulbilleder.py. Felterne males her oven på træet, så hjulet altid passer med HJUL.felter. Højre side af skivens billede siger, hvor malingen er slidt af */
const HJB={skive:null,ramme:null,lag:null,str:900,disk:808};
function hjHent(){if(HJB.skive)return;for(const n of['skive','ramme']){const i=HJB[n]=new Image();i.onload=()=>{i.klar=1;hjMal()};i.onerror=()=>{HJB.skive=null};i.src=`hjul_${n}.webp`}}
const hjLaerred=(b,h=b)=>{const c=document.createElement('canvas');c.width=b;c.height=h;return[c,c.getContext('2d')]};
/* malingen: hvert felt i sin farve, og hul, hvor den er slidt af */
function hjMaling(){const S=HJB.skive,q=430,[d,D]=hjLaerred(q);D.drawImage(S,860,0,q,q,0,0,q,q);const p=D.getImageData(0,0,q,q);for(let i=0;i<p.data.length;i+=4)p.data[i+3]=p.data[i];D.putImageData(p,0,0);
  const[c,X]=hjLaerred(860),n=HJUL.felter.length,w=TAU/n;X.translate(430,430);HJUL.felter.forEach((f,i)=>{X.fillStyle=HJULU.felt[f][0];X.beginPath();X.moveTo(0,0);X.arc(0,0,425,i*w-w/2-Math.PI/2,i*w+w/2-Math.PI/2);X.fill()});X.setTransform(1,0,0,1,0,0);X.globalCompositeOperation='destination-in';X.drawImage(d,0,0,860,860);return c}
const hjPics={};
/* billedet fra ikonernes ark. null, til det er klar, og så tegnes skiven igen */
function hjPic(n){const p=hjPics[n];if(p)return p.klar?p:null;const u=IKON.bil(n);if(!u)return null;const i=hjPics[n]=new Image();i.onload=()=>{i.klar=1;hjMal()};i.src=u;return null}
/* skiven med maling og de malede præmier. Tegnes igen, når et billede er hentet */
function hjMal(){const c=$('hjG'),S=HJB.skive;if(!c||!S||!S.klar)return;const X=c.getContext('2d'),A=HJB.str,k=HJB.disk/860,n=HJUL.felter.length;X.setTransform(1,0,0,1,0,0);X.clearRect(0,0,A,A);X.translate(A/2,A/2);X.scale(k,k);X.drawImage(S,0,0,860,860,-430,-430,860,860);
  const m=HJB.lag||(HJB.lag=hjMaling());X.globalAlpha=.55;X.drawImage(m,-430,-430);X.globalAlpha=.5;X.globalCompositeOperation='overlay';X.drawImage(m,-430,-430);X.globalAlpha=1;X.globalCompositeOperation='source-over';
  HJUL.felter.forEach((f,i)=>{const[,b,ic,t]=HJULU.felt[f];if(!b)return;X.save();X.rotate(i*TAU/n);const u=hjPic(b),z=f==='top'?92:76;X.shadowColor='#000d';X.shadowBlur=9;X.shadowOffsetY=2;
    if(u)X.drawImage(u,-z/2,-318-z/2,z,z);else{X.save();X.translate(-28,-346);X.scale(2.33,2.33);X.fillStyle='#f3e2bd';X.fill(sti(ic));X.restore()}
    if(t){X.font='700 40px Grenze,Georgia,serif';X.textAlign='center';X.lineWidth=6;X.lineJoin='round';X.strokeStyle='#120b06';X.fillStyle='#f6dfae';X.strokeText(t,0,-240);X.fillText(t,0,-240)}X.restore()})}
const hjBil=f=>{const[,b,ic]=HJULU.felt[f],u=b&&IKON.bil(b);return u?`<img src="${u}" alt="">`:ic?svg(ic):''};
const hjulTegning=()=>`<div class="hj" aria-hidden="true"><canvas id="hjG" width="${HJB.str}" height="${HJB.str}" style="transform:rotate(${hjVinkel}deg)"></canvas><img src="hjul_ramme.webp" alt=""></div>`;
function hjulVis(){if(!hjKoerer)hjR=null;$('hjul').innerHTML='';show('hjul');tegnHjul()}
const hjSvar=()=>{if(hjKoerer)return'<p class="hjs">Hjulet drejer</p>';const r=hjR;if(!r)return'<p class="hjs hint">Hvert felt har samme chance. De mørke felter er tomme.</p>';
  if(r.f==='tom')return`<p class="hjs tabt">${SUNEORD.tom[r.ord]}</p>`;
  if(r.it)return`<button class="hjs vandt" data-hj="se" style="--q:${r.it.k==='gem'?stenC(r.it):QC[r.it.q]}"><img src="${img(r.it)}" alt=""><span><small>${r.f==='top'?'Den store præmie':'Du vandt'}</small><b>${esc(iname(r.it))}</b></span>${H.bag.includes(r.it)?pilTil(r.it):''}</button>`;
  return`<p class="hjs vandt" style="--q:#ffd75e"><span><small>${r.f==='igen'?'Du fik indsatsen igen':'Du vandt'}</small><b>${r.stoev?`${r.stoev} jernstøv`:`${fmt(r.guld)} guld`}</b></span></p>`};
function tegnHjul(){const p=hjulSats(hjSats),n=HJUL.felter.length,pung=H.gold-(hjKoerer&&hjR?hjR.guld:0);
  const knap=hjKoerer?'<button class="btn" data-hj="stop">Stop hjulet</button>':H.gold<p?`<button class="btn" disabled>Du mangler ${fmt(p-H.gold)} guld</button>`:iTasken()>=BAL.bag?'<button class="btn" disabled>Tasken er fuld. Sælg noget først</button>':`<button class="btn" data-hj="drej">Drej for ${fmt(p)} guld</button>`;
  const hoejre=`<div class="hjsats" role="group" aria-label="Indsats">${Object.entries(HJUL.sats).map(([k,s])=>`<button data-sats="${k}" class="${hjSats===k?'on':''}" ${hjKoerer?'disabled':''}><b>${s.n}</b>${guld(hjulSats(k))}</button>`).join('')}</div>${hjSvar()}<ul class="hjl">${Object.keys(HJULU.felt).map(f=>`<li class="${hjR&&!hjKoerer&&hjR.f===f?'ramt':''}"><i style="--q:${HJULU.felt[f][0]}">${hjBil(f)}</i><b>${hjNavn(f,hjSats)}</b><span>${hjulAntal(f)} af ${n}</span></li>`).join('')}</ul><div class="row act2">${knap}</div>`;
  if(!$('hjG'))$('hjul').innerHTML=`<div class="panel big">${head('Lykkehjulet','<span class="pung"></span>')}<div class="body two butik hjul"><section>${hjulTegning()}</section><section class="det"></section></div></div>`,hjHent(),hjMal();
  const v=hjR&&!hjKoerer&&hjR.f!=='tom';$('hjul').querySelector('.hj').classList.toggle('vandt',!!v);$('hjul').querySelector('.pung').innerHTML=matTal('guld',guld(pung));$('hjul').querySelector('.det').innerHTML=hoejre}
/* drejer til feltet r.nr og standser et tilfældigt sted inde i det */
function hjulKoer(r){const w=360/HJUL.felter.length,fra=hjVinkel%360,maal=-r.nr*w+(Math.random()-.5)*w*.76,til=fra+360*HJULU.omgange+((maal-fra)%360+360)%360,t0=performance.now(),nr=++hjNr;let sidst=0;hjKoerer=1;
  const trin=t=>{if(nr!==hjNr)return;const k=Math.min(1,Math.max(0,t-t0)/(HJULU.tid*1000)),v=hjVinkel=fra+(til-fra)*(1-Math.pow(1-k,3.2)),g=$('hjG');if(g)g.style.transform=`rotate(${v.toFixed(2)}deg)`;const f=Math.floor(v/w+.5);if(f!==sidst){sidst=f;if(!$('hjul').hidden)SFX.ui()}if(k<1)requestAnimationFrame(trin);else hjulFaerdig()};
  hjulKoer.til=til;requestAnimationFrame(trin)}
function hjulFaerdig(){if(!hjKoerer)return;hjNr++;hjKoerer=0;hjVinkel=hjulKoer.til;const r=hjR,g=$('hjG');if(g)g.style.transform=`rotate(${hjVinkel.toFixed(2)}deg)`;
  if(r.it){SFX.rare(r.it.k==='gem'?2:r.it.q);if(r.f==='top'&&r.it.q>3)SFX.legende()}else if(r.guld)SFX.gold();else if(r.stoev)SFX.item();
  if(!$('hjul').hidden)tegnHjul();else if(r.f!=='tom')toast('Du vandt',r.it?iname(r.it):r.stoev?`${r.stoev} jernstøv`:`${fmt(r.guld)} guld`,'#ffd75e');
  hjOrd=r.f==='top'?SUNEORD.top:r.f==='tom'||r.f==='igen'?'':pick(SUNEORD.vundet)}
/* billederne hentes, når man er i lejren, så de er klar, før man åbner vinduet */
HOOK.push(t=>{if(t==='enter'&&G.area==='camp')later(3,hjHent,1)});
/* når vinduet er lukket, siger Sune noget om det over hovedet */
HOOK.push(t=>{if(t!=='tick'||!hjOrd||G.mode!=='play')return;const n=G.area==='camp'&&G.npcs.find(n=>n.id==='sune');if(n)sig(n,hjOrd,.6);hjOrd=''});
const uiHj=window.uiHook;window.uiHook=(b,d)=>{if(!b.closest('#hjul'))return uiHj?uiHj(b,d):false;
  if(d.sats&&!hjKoerer){hjSats=d.sats;hjR=null;SFX.ui()}
  else if(d.hj==='drej'&&!hjKoerer){const r=hjulDrej(hjSats);if(!r)return true;r.ord=Math.floor(Math.random()*SUNEORD.tom.length);hjR=r;SFX.gold();calc();hjulKoer(r)}
  else if(d.hj==='stop'){hjulFaerdig();return true}
  else if(d.hj==='se'&&hjR&&hjR.it){const it=hjR.it;menu('gear');const n=H.bag.indexOf(it);if(n>=0){sel=n;draw()}return true}
  else return true;
  tegnHjul();return true};
