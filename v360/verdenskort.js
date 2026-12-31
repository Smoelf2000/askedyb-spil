/* DREADKNELL: vejstenens vindue, et malet kort over hele verden. Det, man har fundet, er malet i farver. Resten ligger i tåge, og tågen letter, når man åbner kortet efter at have fundet et nyt land.
   Et tryk på et land åbner dets side med niveau, opgaver, og hvor meget af landet der er klaret (fremgang.js). "Rejs hertil" rejser. Et "?" er et land, der støder op til et, man kender.
   Billederne kort_verden.webp og kort_taage.webp males af tools/look/verdenskort.py. KORTV.sted er landenes plads i billedets punkter og skal stå ens de to steder (tools/t-verdenskort.js holder øje).
   Vejene læses fra LAND[a].ud og stederne fra VIDDER, så nye veje og steder kommer med af sig selv. Et nyt land skal have en plads i KORTV og i verdenskort.py.
   H.vk er de lande, tågen allerede er lettet over. */
const KORTV={b:2000,h:940,
  sted:{camp:[205,500],mark:[440,585],lund:[560,800],skov:[715,395],mose:[850,690],slagge:[1035,335],oerken:[1150,665],kyst:[1370,470],vindeby:[1480,765],vidde:[1610,270],tinder:[1815,560]},
  op:12,   // så meget højere står landets midte på billedet, fordi det ses skråt
  klar:{camp:150,mark:205,lund:175,skov:225,mose:185,slagge:225,oerken:215,kyst:205,vindeby:165,vidde:255,tinder:215},   // hvor langt tågen letter
  bue:{'kyst|vindeby':-34,'camp|mark':10,'mark|skov':-26,'slagge|kyst':-30,'kyst|vidde':18},letter:1.5};
const kvPt=a=>[KORTV.sted[a][0],KORTV.sted[a][1]-KORTV.op],kvLande=()=>VEJ.filter(a=>KORTV.sted[a]);
const kvSten=a=>a==='camp'||!!(H.sted||{})[a],kvKendt=a=>kvSten(a)||a===G.area||!!(H.set||{})[a]||((H.fund||{})[a]||[]).length>0;
const kvVeje=()=>{const L=[],har=new Set();for(const a of kvLande())for(const u of(LAND[a]||{}).ud||[]){const b=u.til,k=[a,b].sort().join('|');if(!KORTV.sted[b]||har.has(k))continue;har.add(k);L.push([a,b])}return L};
/* naboer til et kendt land: dem viser kortet som et spørgsmålstegn. fra er landet, vejen går ud fra */
const kvNaboer=()=>{const N={};for(const[a,b]of kvVeje())for(const[x,y]of[[a,b],[b,a]])if(kvKendt(x)&&!kvKendt(y)&&!N[y])N[y]=x;return N};
/* uden købet (koeb.js) er de låste lande også malet frem, med navn og hængelås */
const kvVist=a=>kvKendt(a)||koebLaast(a);
const kvNiv=a=>{const A=AREAS[a].floors[0],q=floorOf(a,0);return[q.lv,q.til+(q.lv-A.lv)]};
/* opgaverne i et land: først historien, så sideopgaverne */
const kvOpg=a=>{const m=storyOn()&&mainQ(),L=[];if(m&&m.a&&landAf(m.a)===a)L.push([m,1]);for(const q of active())if(q.a&&landAf(q.a)===a)L.push([q,0]);return L};
/* det underjordiske i et land */
const kvUnder=a=>Object.keys(AREAS).filter(k=>AREAS[k].hjem===a&&!['hule','revne','kaempe','doedsport'].includes(k)&&((LAND[a]||{}).porte||[]).some(p=>p.a===k));
const kvAabent=k=>(H.open[k]||0)>0;
window.VIDDER_=()=>typeof VIDDER==='undefined'?{}:VIDDER;
let kvValgt=null,kvSe=false;   // kvSe: kortet er åbnet fra landkortet (landkort.js) eller Opgaver (fremgang.js), så man kan se det hele, men ikke rejse

/* ---------- Siden med det valgte land ---------- */
function kvEtager(k){const A=AREAS[k],n=H.open[k],L=A.endless?[...new Set([1,...[5,10,15,20,25,30,40,50].filter(x=>x<=n),n])]:A.floors.map((_,i)=>i+1).filter(i=>i<=n);
  return`<h4>${A.n}</h4><div class="fl">${L.map(i=>`<button data-go="${k},${i-1}" class="${window.floorMark?floorMark(k,i-1):''}">${A.endless?'Etage '+i:i+'. '+A.floors[i-1].n}</button>`).join('')}</div>`}
function kvSide(){const a=kvValgt;if(!a)return'';
  if(a==='+')return`<header><h3>Prøver</h3></header><div class="vkr">${window.wayTop?window.wayTop():''}<div class="areas">${window.wayExtra?window.wayExtra():''}</div></div>`;
  if(a==='%')return fremSide();if(koebLaast(a))return koebKort(a);
  if(!kvKendt(a)){const fra=kvNaboer()[a];return`<header><h3>Ukendt land</h3></header><div class="vkr"><p>${fra?'Der går en vej hertil fra '+AREAS[fra].n+'.':''}</p><p class="sub">${typeof laast==='function'&&laast(a)&&LAAS[a]?LAAS[a].t[0]+'. '+LAAS[a].t[1]+'.':'Gå selv derhen, så letter tågen.'}</p></div>`}
  const nu=a===G.area,ok=kvSten(a),A=AREAS[a],P=fremFor(a).p,[l1,l2]=a==='camp'?[]:kvNiv(a),o=kvOpg(a),g=typeof roSted==='function'&&a!=='camp'&&roSted(a);
  return`<header><h3>${A.n}</h3><p class="sub">${a==='camp'?'Lejren':`Niveau ${l1} til ${l2}`}</p><b class="vkh2${P===100?' fuld':''}">${P} %</b></header>
  <div class="vkr">${o.map(([q,h])=>`<p class="vko${h?' hoved':''}"><i>!</i><span>${q.n}</span></p>`).join('')}
  ${a!=='camp'&&fundK(l2)<.75?'<p class="sub">Let for dig nu. Her er der kun lidt guld og få sjældne ting.</p>':''}<p class="sub">${A.d}</p>${fremRaekker(a)}${a==='camp'?'':portLinje(a)}
  ${g&&((H.fund||{})[a]||[]).includes(g.id)?'<p class="sub">Genvejen til lejren er åben</p>':''}
  ${kvSe?'':kvUnder(a).filter(k=>kvAabent(k)&&!AREAS[k].hidden).map(kvEtager).join('')}</div>
  <footer>${nu?'<p class="sub">Du er her</p>':kvSe?'<p class="sub">Brug en vejsten for at rejse</p>':ok?`<button class="btn" data-rejs="${a}">Rejs hertil</button>`:'<p class="sub">Vejstenen er ikke fundet</p>'}</footer>`}

/* ---------- Kortet ---------- */
function kvLinjer(){return kvVeje().map(([a,b])=>{const ka=kvKendt(a),kb=kvKendt(b);if(!kvVist(a)&&!kvVist(b))return'';const[x,y]=kvPt(a),[u,v]=kvPt(b),d=Math.hypot(u-x,v-y),q=KORTV.bue[a+'|'+b]??-KORTV.bue[b+'|'+a]??0,w=q||d*.1,mx=(x+u)/2-(v-y)/d*w,my=(y+v)/2+(u-x)/d*w;
  // vejen begynder og slutter et stykke fra mærkerne
  const p=t=>{const s=1-t;return[(s*s*x+2*s*t*mx+t*t*u).toFixed(1),(s*s*y+2*s*t*my+t*t*v).toFixed(1)]},t0=Math.min(.3,46/d),P=[];for(let i=0;i<=12;i++)P.push(p(t0+(1-2*t0)*i/12).join());return`<polyline class="${ka&&kb?'':'svag'}" points="${P.join(' ')}"/>`}).join('')}
function kvMaerker(){const N=kvNaboer(),U=fremAlt();return kvLande().map(a=>{if(koebLaast(a)){const[x,y]=kvPt(a);return`<button data-vk="${a}" class="koebl ${a===kvValgt?'valgt ':''}${KORTV.b-x<200?'ind':''}" style="left:${x/KORTV.b*100}%;top:${y/KORTV.h*100}%"${a===kvValgt?' aria-current="true"':''}><i>${svg('laas')}</i><b>${AREAS[a].n}</b><small>Niveau ${kvNiv(a)[0]}</small></button>`}const k=kvKendt(a),p=k?fremFor(a,U).p:0;if(!k&&!N[a])return'';const[x,y]=kvPt(a),nu=a===G.area,o=k?kvOpg(a):[],c=[k?kvSten(a)?'sten':'':'ukendt',nu?'nu':'',a===kvValgt?'valgt':'',KORTV.b-x<200?'ind':'',k&&p===100?'fuld':''].filter(Boolean).join(' ');
  return`<button data-vk="${a}" class="${c}" style="left:${x/KORTV.b*100}%;top:${y/KORTV.h*100}%" ${a===kvValgt?'aria-current="true"':''}${k?'':' aria-label="Ukendt land"'}><i>${k?'':'?'}</i>${o.length?`<em class="${o[0][1]?'hoved':''}">!</em>`:''}${k?`<b>${AREAS[a].n}</b>${nu?'<small>Du er her</small>':''}<small>${nu||a==='camp'?'':`Niveau ${kvNiv(a)[0]} · `}${p} %</small>`:''}</button>`}).join('')}
/* tågen: et billede af skyer med huller i over de kendte lande. Hullerne er mange runde pletter, så kanten bliver ujævn */
const kvBil={};function kvHent(n){return kvBil[n]||(kvBil[n]=new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>{delete kvBil[n];r(null)};i.src=n}))}
function kvTaage(cv,sky,del){const c=cv.getContext&&cv.getContext('2d');if(!c)return;const f=cv.width/KORTV.b;c.globalCompositeOperation='source-over';c.clearRect(0,0,cv.width,cv.height);c.globalAlpha=.92;if(sky)c.drawImage(sky,0,0,cv.width,cv.height);else{c.fillStyle='#14171d';c.fillRect(0,0,cv.width,cv.height)}
  c.globalAlpha=1;c.globalCompositeOperation='destination-out';
  const alle=kvLande().every(kvVist)?1.25:1,hul=(x,y,r)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'#000');g.addColorStop(.66,'#000e');g.addColorStop(1,'#0000');c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,7);c.fill()};
  for(const a of kvLande()){if(!kvVist(a))continue;const p=del[a]??1;if(p<=0)continue;const[x,y]=kvPt(a),r=KORTV.klar[a]*f*p*alle;hul(x*f,y*f,r);for(let i=0;i<9;i++){const v=i*2.4+x,q=.62+.2*Math.sin(i*5.1+y);hul(x*f+Math.cos(v)*r*q,y*f+Math.sin(v)*r*q*.8,r*(.3+.14*Math.sin(i*3.7+x)))}}
  c.globalCompositeOperation='source-over'}
let kvLoeb=0;
function kvTegnTaage(){const cv=$('way').querySelector('canvas');if(!cv)return;const nr=++kvLoeb,nye=kvLande().filter(a=>kvKendt(a)&&!(H.vk||{})[a]),foerste=!H.vk;if(nye.length){H.vk=H.vk||{};for(const a of nye)H.vk[a]=1;persist()}
  const del={};if(!foerste||nye.length<3)for(const a of nye)if(a!=='camp')del[a]=0;kvTaage(cv,null,del);
  kvHent('kort_taage.webp').then(sky=>{if(nr!==kvLoeb)return;kvTaage(cv,sky,del);if(!Object.keys(del).length)return;const t0=performance.now()+350;
    const trin=t=>{if(nr!==kvLoeb||!cv.isConnected)return;const p=clamp((t-t0)/1000/KORTV.letter,0,1);for(const a in del)del[a]=1-Math.pow(1-p,3);kvTaage(cv,sky,del);if(p<1)requestAnimationFrame(trin)};requestAnimationFrame(trin)})}
function kvOpdater(){const w=$('way'),s=w.querySelector('.vks'),v=w.querySelector('.vkv');if(!s)return;s.hidden=!kvValgt;s.innerHTML=kvSide();w.querySelector('.vkm').innerHTML=kvMaerker();v.classList.toggle('side',!!kvValgt);kvRul()}
/* det valgte land skal kunne ses ved siden af siden. På brede telefoner er hele verden på skærmen, ellers ruller man */
function kvRul(blid=true){const v=$('way').querySelector('.vkv');if(!v||!v.clientWidth||!v.scrollTo)return;const a=kvValgt&&KORTV.sted[kvValgt]?kvValgt:!kvValgt?landAf(G.area):null;if(!a||!KORTV.sted[a])return;const k=v.firstElementChild,b=k.offsetWidth,s=kvValgt?$('way').querySelector('.vks').offsetWidth:0,fri=v.clientWidth-s,x=kvPt(a)[0]/KORTV.b*b,y=kvPt(a)[1]/KORTV.h*k.offsetHeight;
  const n=x-v.scrollLeft;v.scrollTo({left:n<90||n>fri-90?x-fri*(s?.62:.5):v.scrollLeft,top:y-v.clientHeight/2,behavior:blid?'smooth':'auto'})}
function way(se){show('way');kvSe=se===1||se===2;const m=storyOn()&&mainQ(),maal=m&&m.a?landAf(m.a):null;kvValgt=se===2?'%':maal&&maal!==G.area&&kvSten(maal)?maal:null;
  const ekstra=(window.wayExtra&&window.wayExtra())||(window.wayTop&&window.wayTop()),L=kvLande().filter(a=>a!=='camp'),fundet=L.filter(kvKendt).length;   // lejren er ikke et land
  $('way').innerHTML=`<div class="vk"><div class="vkv"><div class="vkk"><img src="kort_verden.webp" alt=""><canvas width="1000" height="470"></canvas><svg viewBox="0 0 ${KORTV.b} ${KORTV.h}" aria-hidden="true">${kvLinjer()}</svg><div class="vkm"></div></div></div>
  <div class="vkh"><h2>${kvSe?'Verdenskort':'Vejstenen'}</h2><p>${fundet} af ${L.length} lande fundet</p><button class="vkf" data-vk="%"><span>Samlet fremgang</span><b>${fremHele().p} %</b></button></div>${kvSe?`<button class="btn alt vkp" data-do="${se===2?'opgaver':'landkort'}">Tilbage</button>`:ekstra?'<button class="btn alt vkp" data-vk="+">Prøver</button>':''}
  <aside class="vks" hidden></aside><button class="x" data-do="close" aria-label="Luk">${kryds()}</button></div>`;
  kvOpdater();kvRul(false);kvTegnTaage()}
const uiKv=window.uiHook;window.uiHook=(b,d)=>{if(d.vk===undefined)return uiKv?uiKv(b,d):false;SFX.ui();kvValgt=d.vk&&d.vk!==kvValgt?d.vk:null;kvOpdater();return true};
/* efter et skift i Prøver tegnes vinduet igen, og siden skal blive stående */
const moreKv=window.moreHook;window.moreHook=(b,d)=>{const r=moreKv?moreKv(b,d):false;if(r&&d.dif!==undefined&&!$('way').hidden){kvValgt='+';kvOpdater()}return r};
HOOK.push(t=>{if(t==='enter'&&G.way&&typeof Image!=='undefined'&&H&&!H.laan){kvHent('kort_verden.webp');kvHent('kort_taage.webp')}});
