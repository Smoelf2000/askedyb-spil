/* DREADKNELL: se en evne, før man vælger den. Et lille klip på evnesiden viser helten bruge evnen på nogle fjender, med spillets egne regler og figurer, så det altid passer til evnen, som den er lige nu.
   Klippet åbner aldrig sig selv: man trykker på "Se den i brug", og det lukker med menuen. Imens tegnes verden bag menuen ikke, så siden bliver lettere og ikke tungere.
   Rummet: klippet har sin egen G, H og S og alt det andet, kampen husker. ind() bytter det ind og ud() bytter det ud igen inden for det samme kald, så helten, stedet og det gemte aldrig mærker noget. Kun kampens egne lyttere (kampHook) hører med.
   En ny evne skal ikke skrives ind her, medmindre den kræver noget særligt i SCENE. Prøves af tools/t-klip.js og, i en rigtig browser, af tools/klip.js */
const KLIPT={foer:.55,ud:.3,naer:2.3,fjern:4.3,foelg:.3,zoom:1.2,min:3.2,max:9.6,midt:32};
/* det særlige ved en evne: d er afstanden til fjenderne, l hvor længe scenen varer, lig hvor mange faldne der ligger der, slaa om helten slår bagefter, fyld om der kommer flere fjender, og igen hvornår evnen bruges igen, raekke om fjenderne står bag hinanden, foelg hvor meget kameraet går med helten, start hvornår evnen bruges, og mat hvor meget af deres liv de har */
const SCENE={
  storm:{l:4.6},leap:{d:4.2,igen:[1.5,2.4]},nova:{l:3.4},twin:{slaa:1,l:6,fyld:1},charge:{d:3.6,foelg:.75},cry:{slaa:1,l:5.5,fyld:1},holy:{slaa:1,l:5.5,fyld:1},
  prison:{d:3.6,l:6.4},raise:{l:6.5,d:4,fyld:1},haer:{l:6.5,d:4,fyld:1,lig:3},lig:{lig:3,l:3.6,mat:.6},gennem:{raekke:1,l:3.4,mat:.7},spyd:{raekke:1,mat:.8},forband:{l:5,slaa:1},haand:{l:6.2},ribben:{l:5},
  faelde:{d:6.6,l:5.2,gaa:1.5,start:.15},spring:{d:2.1,l:3.4,foelg:.75},falk:{l:4.4},jagt:{slaa:1,l:6,fyld:1},regn:{l:4.4},guard:{d:2,l:4.6,gaa:1.3,hug:1},ult:{d:3.2,l:5.4,n:7,rundt:1,mat:.8}};
Object.assign(SCENE,{ildmoder:{d:4.4,l:4},stormvinter:{d:3.8,l:4.2}});for(const v in VEJE)for(const q of VEJE[v])SCENE['ult:'+q.id]={d:3,l:9.6,n:7,rundt:1,mat:1.6,fyld:1};
const KLIPSAER={miner:{d:3,gaa:1},krans:{d:2.2,l:5.5,fyld:1,rundt:1},sole:{d:2.4,l:5.5,fyld:1,rundt:1},follow:{d:2.6},kuglelyn:{l:5},sol:{l:4.6},skaar:{rundt:1},alle:{rundt:1,d:2.8},rund:{rundt:1},medfoelg:{d:3,rundt:1,l:5.2,fyld:1},runde:{d:2.3,rundt:1,l:5.5,fyld:1},efter:{l:4},revne:{raekke:1,rundt:0,d:2.6,l:4.4,mat:.8},bane:{raekke:1,d:2}};

const KLIP=(()=>{
  let nu=null,rum=null,ude=null,cv=null,cx=null;
  /* alt det, kampen husker uden for G, H og S. Kommer der en ny husker til i en af kampens filer, skal den med her */
  const hent=()=>({G,H,S,C,N,R,shake,stop,slo,biteT,mem,rundC,lowT,artNu,ligNu,dolkNu,dsh,slagL,slagN,slagT,holdt,kritT,bidT,sprN,sprT,ultNuT,zoomK,zoomU,moerk,glimt}),
    saet=o=>{({G,H,S,C,N,R,shake,stop,slo,biteT,mem,rundC,lowT,artNu,ligNu,dolkNu,dsh,slagL,slagN,slagT,holdt,kritT,bidT,sprN,sprT,ultNuT,zoomK,zoomU,moerk,glimt}=o)};
  const FAST=[proc,kraftT,held,joy,mouse],byt=(o,v)=>{for(const k in o)delete o[k];Object.assign(o,v)};
  function ind(){ude={r:hent(),f:FAST.map(o=>({...o})),h:[...HOOK],o:{mute:DB.opt.mute,vib:DB.opt.vib,numbers:DB.opt.numbers}};
    saet(rum.r);FAST.forEach((o,i)=>byt(o,rum.f[i]));HOOK.length=0;HOOK.push(...KAMPHOOK);DB.opt.mute=true;DB.opt.vib=false;DB.opt.numbers=false}
  function ud(){if(!ude)return;rum.r=hent();rum.f=FAST.map(o=>({...o}));saet(ude.r);FAST.forEach((o,i)=>byt(o,ude.f[i]));HOOK.length=0;HOOK.push(...ude.h);Object.assign(DB.opt,ude.o);ude=null}
  /* evnen, også når den hører til en vej, helten ikke har valgt. ult:<vej> er vejens ultimative evne, og ult: er heltens gamle */
  const evneK=id=>C.sk.find(s=>s.id===id)||CLS[H.cls].sk.find(s=>s.id===id),erUlt=id=>id==='ult'||/^ult:/.test(id);
  /* helten i klippet er en afskrift. Den kan evnen, også når den rigtige helt ikke har lært den endnu */
  function helt(id,v){const h=JSON.parse(JSON.stringify(H));h.laan=1;h.sk={...h.sk};h.mod={...h.mod};h.rival=null;h.form='';h.beg=(h.beg||[]).filter(q=>q!==id);const k=evneK(id),u=erUlt(id)&&id.slice(4);if(u){h.vej=u;h.vejU=1;h.lvl=Math.max(h.lvl,VEJT.ult)}else if(id==='ult:')h.vejU=0;if(k){if(k.vej)h.vej=k.vej;h.sk[id]=Math.max(h.sk[id]||0,v>=0?VALGRANG:1);if(v>1){h.beg=[id];h.mod[id]=0;h.lvl=Math.max(h.lvl,VEJT.begge[0])}else if(v>=0)h.mod[id]=v;else delete h.mod[id]}return h}
  const plan=(id,v)=>{const k=evneK(id),m=k&&v>1?{...k.valg[0].m,...k.valg[1].m,...(BEGGE[id]||{}).m}:k&&v>=0?k.valg[v].m:{},o={...SCENE[id]||erUlt(id)&&SCENE.ult};for(const q in m)if(m[q]&&KLIPSAER[q])Object.assign(o,KLIPSAER[q]);
    if(k){o.d=o.d||(/spin|nova|cone|buff/.test(k.use)?KLIPT.naer:KLIPT.fjern);if(/spin|nova/.test(k.use)||k.id==='holy')o.rundt=o.rundt??1;if(m.gange)o.igen=[1.35,2.1].slice(0,m.gange-1);else if(!o.igen&&!o.l&&k.cd<=2.5)o.igen=[1.5,2.4]}
    o.l=Math.min(KLIPT.max,Math.max(KLIPT.min,o.l||0,o.igen?o.igen[o.igen.length-1]+1.5:0));return o};
  /* fjenderne har så meget liv, at evnen kan mærkes: nogle falder med det samme, andre skal have mere */
  function fjende(p,a,d,i,born){const k=erUlt(nu.id)||nu.id==='guard'?null:SK(nu.id),slag=S.dmg*(k&&k.mul?Math.max(.5,mulOf(k)):1.4),e=foe('skel',p.x+Math.cos(a)*d,p.y+Math.sin(a)*d,{awake:1,born});
    e.a=a+Math.PI;e.hp=e.max=slag*[.8,1.5,1,2.2,1.2][i%5]*(nu.id==='guard'?2:nu.o.mat||1);e.spd*=nu.o.gaa||.5;e.cd=nu.o.hug?.25+i*.5:3+i*.4;return e}
  function scene(){const o=nu.o,M=KLIPT.midt,a=-Math.PI/4,for_=o.rundt?0:Math.min(2,o.d*.42),p0=G.p,b=G.buffs;
    base('bane',0);G.g=new Uint8Array(N*N);G.room=new Uint8Array(N*N);G.rooms=[];for(let y=6;y<58;y++)G.g.fill(1,y*N+6,y*N+58);G.fresh=0;G.klip=1;G.god=G.free=1;G.mode='play';G.theme=THEMES.camp;G.falke=[];G.buffs=[];G.lights=[{x:M,y:M,r:15,i:.95,c:'warm'},{x:M+5,y:M-6,r:9,i:.8,c:'cold'}];
    if(b&&b.length)calc();player(M-Math.cos(a)*for_,M-Math.sin(a)*for_,a);if(p0){const p=G.p;byt(p0,p);G.p=p0}
    const p=G.p,n=o.n||5;for(let i=0;i<n;i++){const v=o.rundt?a+i*TAU/n+.3:o.raekke?a+[0,.07,-.07,.05,-.04][i]:a+[0,.5,-.5,.22,-.26][i%5]*(o.d<3?1.5:1)*(o.hug?.6:1);if(o.hug&&i>2)break;fjende(p,v,o.d+(o.raekke?i*.85-.6:[0,.25,.35,1.2,1.4][i%5]*(o.d>5?.5:1)),i,0)}
    for(let i=0;i<(o.lig||0);i++){const v=a+[.25,-.45,.9][i],c=foe('skel',p.x+Math.cos(v)*(o.d-.9),p.y+Math.sin(v)*(o.d-.9),{});G.foes.pop();c.hp=0;c.gone=1;c.dead=1.2;c.a=i*2;G.corpses.push(c)}
    nu.t=0;nu.l=o.l;nu.tur=[o.start||KLIPT.foer,...(o.igen||[])];nu.ny=0;H.ult=100;H.form=''}
  /* ét skridt af scenen. Som i spillet selv, også de korte stop og den langsomme tid i de hårde slag */
  function skridt(dt){const p=G.p,o=nu.o;nu.t+=dt;shake=Math.max(0,shake-dt*34);if(nu.t>=nu.l)scene();
    if(nu.id==='guard'){if(G.foes.some(e=>e.wind>0&&e.wind<.13&&dist(e,p)<2.2))guard()}
    else if(nu.tur.length&&nu.t>=nu.tur[0]){const r=erUlt(nu.id)?ultimate():useSkill(nu.id);if(r!==false)nu.tur.shift()}
    if(o.slaa&&nu.t>KLIPT.foer+.6&&target(C.atk.ranged?8:3)&&!(p.spin>0))attack();
    const lever=G.foes.filter(e=>e.hp>0).length;if(o.fyld&&lever<3&&nu.t>1&&nu.t<nu.l-1.6&&G.t-nu.ny>.5){nu.ny=G.t;fjende(p,-Math.PI/4+(R()-.5)*(o.rundt?6:2),3.4+R(),G.t*7|0,.45)}
    // er der ingen tilbage, og er evnen brugt færdig, begynder scenen forfra uden at vente
    if(!lever&&!o.fyld&&!nu.tur.length&&nu.id!=='guard')nu.l=Math.min(nu.l,nu.t+1.2);
    if(stop>0)stop-=dt;else{const k=slo>0?.35:1;slo-=dt;update(dt*k)}}
  function byg(){rum={r:{...hent(),G:{mode:'play',t:0,buffs:[],rules:null},H:helt(nu.id,nu.v),shake:0,stop:0,slo:0,biteT:-9,mem:null,rundC:null,lowT:0,artNu:null,ligNu:null,dolkNu:0,dsh:0,R:Math.random,slagL:[],slagN:0,slagT:0,holdt:0,kritT:-9,bidT:-9,sprN:0,sprT:0,ultNuT:null,zoomK:0,zoomU:0,moerk:0,glimt:0},
      f:[{},{skyts:0,ro:0,ny:0,faa:0,faaT:-9,evne:0},{},{id:null,x:0,y:0,dx:0,dy:0},{on:0,x:0,y:0}]};
    ind();try{calc();scene()}finally{ud()}}
  const valgNr=id=>{const k=evneK(id),v=valgt(k);return begge(k)?2:v?k.valg.indexOf(v):-1};
  /* vælger eller lærer man noget, mens klippet kører, begynder det forfra med det nye */
  const tegn=id=>[valgNr(id),H.sk[id]||0,S.sk].join();
  function aabn(id,v){nu={id,v:v??valgNr(id),her:tegn(id),o:null};nu.o=plan(id,nu.v);byg()}
  function luk(){if(!nu)return;nu=rum=null;GFX.klip.slip();if(cv&&cv.parentNode)cv.remove();size()}
  const plads=()=>{const e=$('klip');return e&&!$('menu').hidden&&e.clientWidth>40?e:null};
  /* på en lav skærm ligger klippet ellers bag knappen nederst. Der er plads til lukkeknappen foroven */
  function frem(e){const s=e.closest('.det'),r=s&&s.querySelector('.row'),v=s&&s.querySelector('.klipv'),y=s?e.offsetTop-s.offsetTop:0;if(!s)return;
    if(!/auto|scroll/.test(getComputedStyle(s).overflowY))return e.scrollIntoView({block:'nearest'});if(y+e.offsetHeight+(v?v.offsetHeight+10:4)>s.clientHeight-(r?r.offsetHeight:0))s.scrollTop=y-46}
  /* ét billede. Giver true, når klippet har tegnet, så verden bag menuen kan springes over */
  function tik(dt,dry){if(!nu)return false;const e=plads();if(!e||G.mode==='title'){luk();return false}
    const w=e.clientWidth,h=e.clientHeight,d=Math.min(2,devicePixelRatio||1),I=GFX.inner;
    if(!cv){cv=document.createElement('canvas');cx=cv.getContext('2d')}if(cv.parentNode!==e){e.prepend(cv);frem(e)}
    if(I.W!==w||I.H!==h||I.dpr!==d)GFX.size(w,h,d);
    const bw=Math.round(w*d),bh=Math.round(h*d);if(cv.width!==bw||cv.height!==bh){cv.width=bw;cv.height=bh}
    try{let lys=1;ind();try{GFX.klip.ind(G,THEMES.camp);try{if(dt>0)skridt(dt);const p=G.p,M=KLIPT.midt,f=nu.o.foelg||KLIPT.foelg;lys=Math.min(1,nu.t/KLIPT.ud,(nu.l-nu.t)/KLIPT.ud);
        GFX.frame(G,dt,{dry,zoom:KLIPT.zoom*slagZoom(dt),shake:roligt()||!DB.opt.shake?0:shake*.5,fx:M+(p.x-M)*f,fz:M+(p.y-M)*f})}finally{GFX.klip.ud()}}finally{ud()}
      if(!dry){cx.globalAlpha=1;cx.fillStyle='#0b0908';cx.fillRect(0,0,bw,bh);cx.globalAlpha=Math.max(0,lys);cx.drawImage(I.R.domElement,0,0,bw,bh)}}
    catch(f){console.error(f);luk();tegnRul();return false}   // går klippet i stykker, lukker det, og siden er som før
    return true}
  /* det, evnesiden viser under beskrivelsen: en knap eller klippet selv, med de to valg, også før man har nået rangen */
  function html(id){if(!nu)return`<button class="klipk" data-klip="ind"><i></i>Se den i brug</button>`;
    if(nu.id!==id)aabn(id);else if(nu.her!==tegn(id))aabn(id,valgNr(id)>=0?undefined:nu.v);
    const k=evneK(id);return`<div class="klip" id="klip"><button data-klip="ud" aria-label="Luk klippet">✕</button></div>${k&&k.valg?`<div class="klipv" role="group">${['Uden valg',...k.valg.map(v=>v.n),...(H.lvl>=VEJT.begge[0]?['Begge']:[])].map((n,i)=>`<button data-klip="${i}" class="${nu.v===i-1?'on':''}">${n}</button>`).join('')}</div>`:''}`}
  function tryk(q){SFX.ui();if(q==='ind')aabn(selSk);else if(q.startsWith('se:'))aabn(q.slice(3));else if(q==='ud')luk();else aabn(nu.id,+q-1);tegnRul()}
  const uiK=window.uiHook;window.uiHook=(b,d)=>{if(d.klip){tryk(d.klip);return true}return uiK?uiK(b,d):false};
  return{html,tik,luk,aabn,get aaben(){return!!nu},get nu(){return nu},
    /* til prøverne: kører scenen i s sekunder uden billede og fortæller, hvad der skete */
    proev(id,v,s=7){aabn(id,v);const o={skade:0,faldne:0,venner:0,skud:0,felter:0,fx:0,ture:0};let t=0;const hf=hitFoe;ind();try{hitFoe=(...a)=>{const d=hf(...a);o.skade+=d||0;return d};for(let i=0;i<s*60;i++){skridt(1/60);if(nu.t<t)o.ture++;t=nu.t;o.faldne=Math.max(o.faldne,G.corpses.length-(nu.o.lig||0));o.venner=Math.max(o.venner,G.allies.length);o.skud=Math.max(o.skud,G.shots.length);o.felter=Math.max(o.felter,G.zones.length);o.fx=Math.max(o.fx,G.fx.length);o.liv=G.p.hp/S.hp;o.buffs=Math.max(o.buffs||0,(G.buffs||[]).length)}}finally{hitFoe=hf;ud();nu=rum=null}return o}}})();
window.KLIP=KLIP;
