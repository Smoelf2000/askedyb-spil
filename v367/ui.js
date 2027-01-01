/* Askedyb: skærm, menuer og styring. */
'use strict';
const cv=$('view'),X=cv.getContext('2d');let W=1,HT=1,DPR=1,UI=1,STOR=1;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),svg=(n,c='')=>`<svg viewBox="0 0 24 24" fill="currentColor" class="${c}" aria-hidden="true">${IC[n]||''}</svg>`;
const touch=matchMedia('(pointer:coarse)').matches,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- Billeder af udstyr ---------- */
/* billedet af en ting er et maleri (ikoner.js). Til arket er hentet, er pladsen tom */
const TOM_BIL='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7',img=it=>IKON.til(it)||TOM_BIL;
IKON.nyt=()=>{for(const k of['face','ulti','use','slag','sl0','sl1','sl2'])delete last[k];if(!$('menu').hidden&&(tab==='gear'||tab==='char'||$('menu').querySelector('nav [data-tab]>svg')))draw()};
/* et malet billede eller et tegn i præget guld fra arkene. Er arket ikke hentet endnu, bruges det gamle tegn */
const malet=(n,ic,c)=>{const u=IKON.bil(n);return u?`<img class="${c}" src="${u}" alt="">`:svg(ic)},gult=(n,ic)=>malet('gu_'+n,ic,'gu');
const kryds=()=>IKON.bil('gu_kryds')?gult('kryds'):'✕';
const mynt=n=>{const u=IKON.bil(n);return u?`<img class="mynt" src="${u}" alt="">`:''};
const face={};
const h3d=c=>HELT3D.til(c);
// billedet af helten følger det, han har på. Kun det nyeste gemmes
const h3bil=(o,c,f)=>{const egen=H,h=H&&H.cls===c?H:DB.heroes[c]||null;H=h;try{const k=c+HELT3D.noegle();if(o.h3&&o.h3k===k)return o.h3;o.h3k=k;return o.h3=f()}finally{H=egen}};
/* Portrætter. Heltens tegnes af hans figur, og til den er hentet, bruges et færdigt billede af ham (helt_*_a.webp). Alle andres ligger på ét ark (ansigter.webp, lavet af tools/look/ansigter.js),
   så monsterbogen ikke skal hente alle figurerne. Mangler en på arket, tegnes han af sin figur, og er den ikke her, vises en mørk skygge */
let ansigtArk=null;const TUR='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><defs><radialGradient id="g" cy=".4"><stop offset="0" stop-color="#1c2030"/><stop offset="1" stop-color="#0b0c12"/></radialGradient></defs><path fill="url(#g)" d="M48 14c-14 0-21 12-21 27 0 9 2 15 5 19C18 65 10 76 8 96h80c-2-20-10-31-24-36 3-4 5-10 5-19 0-15-7-27-21-27z"/></svg>');
const klipAnsigt=c=>{const i=ANSIGTER.l.indexOf(c);if(i<0||!ansigtArk)return null;const s=ANSIGTER.s,k=document.createElement('canvas');k.width=k.height=s;k.getContext('2d').drawImage(ansigtArk,i%ANSIGTER.n*s,(i/ANSIGTER.n|0)*s,s,s,0,0,s,s);return k.toDataURL('image/png')};
/* figuren selv, set lige på. Bruges af tools/look/ansigter.js og af dem, der ikke er på arket. null, hvis figuren ikke er hentet */
const tegnAnsigt=c=>{if(KAEMPER[c]&&KAEMPER[c].land){const X=KAEMPE3D.til(c);return X&&GFX.icon('',{size:192,rot:[.1,-.45,0],h3:{ikon:()=>({krop:X.geo.hoved}),billede:()=>X.ikon}})}
  const l=k=>(FOES[k]||{}).fig||(FOES[k]||{}).ny||(FOES[k]||{}).look||k,s=SLAEGT[c],n=M3.til(M3.navn(c,PPL[c]?PPL[c].look:M3.TIL[c]||!s?l(c):l(s))),F=n&&M3.FIG[n];return F?GFX.icon('',{size:192,rot:[.08,F.drej||-.35,0],at:F.hoved,span:F.span,m3:n}):null};
const portrait=c=>{if(h3d(c))return h3bil(face,c,()=>GFX.icon('',{size:192,rot:[.04,-.35,0],at:[0,1.62,0],span:.72,h3:h3d(c)}));if(HELT3D.har(c))return`helt_${HELT3D.FIG[c].id}_a.webp`;
  if(face[c])return face[c];const u=klipAnsigt(c)||!ANSIGTER.l.includes(c)&&tegnAnsigt(c);return u?face[c]=u:TUR};
/* portrætter, der er tegnet før, sættes på med det samme, så de ikke blinker, når siden bygges igen. Resten tegner billeder() i bog.js ét ad gangen */
const kendteAnsigter=()=>{for(const q of $('menu').querySelectorAll('img[data-face]:not([src])')){const s=face[q.dataset.face];if(typeof s==='string'){q.decoding='sync';q.src=s}}};
const full={},stor={},figure=(c,s)=>h3d(c)?h3bil(s?stor:full,c,()=>GFX.icon('',{size:s||320,rot:[.04,-.4,0],h3:h3d(c)})):`helt_${HELT3D.FIG[c].id}_a.webp`;

/* et rundt mærke med et billede i, tegnet på et lærred */
const STI={},sti=n=>STI[n]||(STI[n]=new Path2D([...IC[n].matchAll(/ d="([^"]+)"/g)].map(m=>m[1]).join('')));
function maerke(c,x,y,r,F){if(F[2])return tegnVare(c,F[2],x,y,r);c.save();c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle='#14100cf2';c.fill();c.lineWidth=r*.14;c.strokeStyle=F[1];c.stroke();const k=r*1.24/24;c.translate(x-12*k,y-12*k);c.scale(k,k);c.fillStyle=F[1];c.fill(sti(F[0]));c.restore()}

/* ---------- HUD ----------
   Heltens billede er den eneste vej ind i menuen. Mærket på billedet lyser kun, når der er noget at vælge under Evner, og så åbner et tryk den fane. Det er et lille mørkt mærke, der står stille: +1 for et point, og ellers valgets tegn, en pil, der deler sig i to. Det samme tegn sidder på det, der venter, inde på siden (skalVaelges). Det står stille, for det bliver stående hele kampen: ingen fyldt guldfarve og ingen puls. Udstyr, egenskabspoint og mesterpoint giver intet mærke: dem ser man selv til. */
const nyFane=()=>todo()?'tree':null;
/* grunden til målet står der lidt, når målet er nyt, og går så væk igen */
let hvorT=0,hvorN='';function visHvorfor(){const h=G.goal&&G.goal[2]||'',k=h+G.area;if(k===hvorN)return;hvorN=k;$('qH').textContent=h;hvorVis(!!h);clearTimeout(hvorT);if(h)hvorT=setTimeout(()=>hvorVis(false),11000)}
const hvorVis=v=>document.body.classList.toggle('hvor',v);
/* Ringen om portrættet viser vejen til næste niveau, og efter det sidste niveau vejen til næste mesterpoint. Den begynder øverst og går med uret.
   Ved et nyt niveau løber den helt rundt og begynder forfra. Den gamle linje i bunden viser det samme og er slukket: sæt XPBUND til true for at få den igen */
const XPBUND=false;$('xp').hidden=!XPBUND;
let ringHelt=null,ringNr='',ringUr=0;
function ringSaet(v,hop){const q=$('xpR');q.classList.toggle('hop',!!hop);for(const c of q.querySelectorAll('.f,.l'))c.style.strokeDashoffset=100-v;q.querySelector('g').style.transform=`rotate(${v*3.6}deg)`;if(hop)void q.getBoundingClientRect()}
function xpRing(v){const n=H.lvl+'.'+mester().n,op=ringHelt===H&&n!==ringNr;clearTimeout(ringUr);if(ringHelt!==H)ringSaet(v,1);else if(op){ringSaet(100);ringUr=setTimeout(()=>{ringSaet(0,1);ringSaet(v)},420)}else ringSaet(v);ringHelt=H;ringNr=n}
let last={};const set=(k,v,f)=>{if(last[k]!==v){last[k]=v;f(v)}};
const MX=$('map').getContext('2d');
function hud(){
  const p=G.p,t=G.t;
  set('hp',Math.ceil(p.hp)+'/'+S.hp,v=>{$('bHp').style.width=p.hp/S.hp*100+'%';$('tHp').textContent=fmt(Math.ceil(p.hp))+' / '+fmt(S.hp)});
  set('mp',Math.floor(p.mp)+'/'+S.mp,()=>{$('bMp').style.width=p.mp/S.mp*100+'%'});
  set('face',H.cls+(h3d(H.cls)?HELT3D.noegle():''),()=>{const v=H.cls;$('face').src=portrait(v);KNAP.saet('bDash',KNAP.maleri('rul','wind','#6ab8e0'));const po=IKON.bil('potion');KNAP.saet('bPot',po?[`<span class="vb"><img src="${po}" alt=""></span>`,'#ff4a56']:[KNAP.tegn('pot','#ff4a56'),'#ff4a56'],'<em></em>');delete last.pots});
  set('xp',Math.round(clamp(H.xp/naeste(),0,1)*300)/3,v=>{xpRing(v);$('xp').firstElementChild.style.width=v+'%'});set('lvl',H.lvl>=MEST.top&&mester().n?'★'+mester().n:H.lvl,v=>{$('lvl').textContent=v;$('lvl').classList.toggle('mester',typeof v==='string')});
  const nf=nyFane()||'';set('nyt',nf&&nf+evneFri(),v=>{const n=/\d+$/.exec(v);$('nyt').innerHTML=n&&+n[0]?`<b>+${n[0]}</b>`:svg(nf?'valg':'menu');$('nyt').classList.toggle('paa',!!v)});
  set('pots',H.pots,v=>{$('bPot').querySelector('em').textContent=v});
  const cd=(id,v,m,no)=>{set(id,Math.round(v/m*30),x=>$(id).style.setProperty('--c',x/30));set(id+'n',!!no,x=>$(id).classList.toggle('no',x))};
  cd('bDash',p.dashCd,p.dashM||BAL.dash.cd);cd('bPot',p.potCd,BAL.potion.cd,H.pots<1);cd('bGuard',p.guardCd,p.guardCM||1);
  const fo=p.form,un=ultNu(),uo=H.lvl>=un.lv||G.free,uk=fo?Math.ceil(fo.t/fo.m*100):uo?G.free?100:Math.floor(H.ult||0):-1;set('ult',H.cls+ultIkon()+uk+(un.form||''),()=>{const b=$('s3'),u=un;b.style.setProperty('--u',Math.max(0,uk)/100);b.classList.toggle('full',uk>=100&&!fo);b.classList.toggle('iform',!!fo);b.classList.toggle('empty',uk<0);b.setAttribute('aria-label',u.n)});set('ulti',H.cls+ultIkon()+(uo?1:0)+(un.form||'')+(fo?1:0),()=>{KNAP.saet('s3',!uo?KNAP.maleri('laas'):un.form?KNAP.maleri('kn_'+un.ic,un.ic,KNAP.hex(un.c)):KNAP.maleri(ultIkon(),un.ic),uo&&!un.form?vejPynt('ult'):'');KNAP.saet('bGuard',KNAP.maleri('vaern_'+H.cls,GUARD[H.cls].ic,'#5a86ff'));$('bGuard').setAttribute('aria-label',GUARD[H.cls].n)});
  for(let i=0;i<3;i++){const id=fo?fo.k+i:H.slots[i],k=fo?fo.F.ev[i]:id&&SK(id);set('sl'+i,id||'',v=>{const b=$('s'+i);KNAP.saet('s'+i,KNAP.maleri(k,k&&k.ic,fo&&KNAP.hex(fo.F.c)),k&&k.vej?vejPynt('ev'):'');b.classList.toggle('empty',!k);b.setAttribute('aria-label',k?k.n:'Tom plads')});set('vn'+i,!fo&&vejNyt(i),v=>$('s'+i).classList.toggle('vejny',v));if(k)cd('s'+i,fo?fo.cds[i]:p.cds[id]||0,!fo&&p.cdMax&&p.cdMax[id]||k.cd,!fo&&p.mp<k.cost)}
  set('vn3',!fo&&vejNyt('ult'),v=>$('s3').classList.toggle('vejny',v));
  const u=G.use;set('use',u?u.n+u.sub:'',v=>{$('bHit').classList.toggle('talk',!!v);delete last.slag});
  const w=H.gear.w;set('slag',u?'t'+u.id:fo?'f'+fo.k:H.cls+(w?w.n+w.ic+w.q+w.lv:''),()=>KNAP.saet('bHit',KNAP.slag(u&&(u.ic||(FAG[u.id]||['hand'])[0]),fo)));
  const b=G.boss&&G.boss.awake&&G.boss;set('boss',b?Math.ceil(b.hp):0,v=>{$('boss').hidden=!v;if(v){$('bossN').textContent=b.name||b.T.n;const f=bossDef(b).faser.slice(1).map(q=>`<b style="left:${q.ned*100}%"></b>`).join('');if($('bossB').parentNode.dataset.f!==f){$('bossB').parentNode.dataset.f=f;$('bossB').parentNode.querySelectorAll('b').forEach(x=>x.remove());$('bossB').insertAdjacentHTML('afterend',f)}$('bossB').style.width=v/b.max*100+'%'}});
  const c=G.combo;set('combo',c.n>=5?c.n:0,v=>{$('combo').hidden=!v;if(v){$('comboN').textContent='x'+v;$('combo').classList.remove('pop');void $('combo').offsetWidth;$('combo').classList.add('pop')}});if(c.n>=5)$('comboT').style.transform=`scaleX(${clamp(c.t/BAL.combo.t,0,1)})`;
  if(window.livHud)livHud(set);
  set('floor',G.area+G.f+(G.goal||''),()=>{$('qT').textContent=G.goal?G.goal[0]:G.safe?'Askeporten':AREAS[G.area].n+(G.area==='dyb'?' '+(G.f+1):H.dif&&window.DIFN?', '+DIFN():'');$('qS').textContent=G.goal?G.goal[1]:G.safe?'Hvil, handl, og gå ud ad porten':G.land?'Gå, hvorhen du vil':G.f===0&&G.area==='hule'?'Find skattekammeret':G.F.boss?'Fæld '+FOES[G.F.boss].n:G.F.n+': find lysporten';visHvorfor()});
  const bf=(G.buffs||[]).map(b=>b.k+Math.ceil(b.l)).join();set('buffs',bf,()=>{$('buffs').innerHTML=(G.buffs||[]).map(b=>`<i>${svg(b.ic||'sun')}<s>${Math.ceil(b.l)}</s></i>`).join('')});
  set('bane',G.area==='bane'?1:0,v=>{$('bane').hidden=!v;if(v)drawBane()});if(G.area==='bane')baneTal();
  if((G.mapT=(G.mapT||0)+1)%10===1)minimap();
}
/* Kortet "Slør": ingen ramme, svag jord, der toner ud i kanten, og en tynd streg langs landets kant.
   Tre færdigtegnede lag: svag (land, man ikke har set, i de vide lande fra marken.js), jord (set) og streg. Kun felter, der er nye eller lavet om, tegnes til. Lagene er dækkende og bliver først gennemsigtige i minimap(), så felterne ikke får sømme. */
const KORT={z:6.2,svag:.1,jord:.38,streg:.8,bag:.47,farve:['','#d6cdbc','#d6cdbc','#5fc3d2','#ffd98a']};let kortL=null,kortG=null,kortN=null,kortA=0,kortM=null;
function kortLag(){const z=KORT.z,g=G.g,W=N*2*z|0,H=N*2*z*.62|0;
  if(!kortL||kortL.svag.canvas.width!==W){kortG=null;kortL={};for(const n of['svag','jord','streg']){const c=document.createElement('canvas');c.width=W;c.height=H;kortL[n]=c.getContext('2d')}}
  const land=k=>g[k]&&g[k]!==3,kode=k=>!land(k)?0:!G.seen[k]?G.vejAf?1:0:G.vand&&G.vand[k]?3:G.vejAf&&G.vejAf[k]===0?4:2;
  let n=0;for(let k=0;k<N*N;k++)if(land(k))n++;let om=kortG!==g||n!==kortA; /* en væg, der åbner sig, flytter kanten */
  if(!om)for(let k=0;k<N*N;k++)if(kortN[k]&&!kode(k)){om=true;break}
  if(om){kortG=g;kortA=n;kortN=new Uint8Array(N*N);for(const q in kortL)kortL[q].clearRect(0,0,W,H)}
  const kant=[null,null];
  for(let k=0;k<N*N;k++){const c=kode(k);if(c===kortN[k])continue;kortN[k]=c;const i=k%N,j=k/N|0,x=(i-j+N)*z,y=(i+j)*z*.62,h=z*.62,X=c===1?kortL.svag:kortL.jord;
    X.fillStyle=KORT.farve[c];X.beginPath();X.moveTo(x,y-.5);X.lineTo(x+z+.6,y+h);X.lineTo(x,y+2*h+.5);X.lineTo(x-z-.6,y+h);X.fill();
    const s=c>1?1:0,linje=(d,x1,y1,x2,y2)=>{if(land(k+d))return;const P=kant[s]=kant[s]||new Path2D();P.moveTo(x1,y1);P.lineTo(x2,y2)};
    linje(-N,x,y,x+z,y+h);linje(1,x+z,y+h,x,y+2*h);linje(N,x-z,y+h,x,y+2*h);linje(-1,x,y,x-z,y+h)}
  const S=kortL.streg;S.lineCap='round';for(const s of[1,0])if(kant[s]){S.globalAlpha=s?1:.35;S.globalCompositeOperation=s?'source-over':'destination-over';S.strokeStyle='#f0e4cc';S.lineWidth=2.6;S.stroke(kant[s]);S.globalCompositeOperation='destination-over';S.strokeStyle='#000b';S.lineWidth=6;S.stroke(kant[s])}
  return kortL}
/* lagene, toningen og den mørke tåge bagved. Mærkerne tegnes bagefter og står derfor skarpt helt ud i kanten */
function kortBund(dx,dy,w,h){const L=kortLag();for(const n of['svag','jord','streg']){MX.globalAlpha=KORT[n];MX.drawImage(L[n].canvas,dx,dy)}MX.globalAlpha=1;
  if(!kortM){const ton=(...t)=>{const g=MX.createRadialGradient(0,0,0,0,0,100);for(const[p,a]of t)g.addColorStop(p,`rgba(12,11,10,${a})`);return g};kortM=[ton([0,1],[.6,1],[1,0]),ton([0,KORT.bag],[.55,KORT.bag*.67],[1,0])]}
  MX.save();MX.scale(w/200,h/200);for(const[i,m]of[[0,'destination-in'],[1,'destination-over']]){MX.globalCompositeOperation=m;MX.fillStyle=kortM[i];MX.fillRect(-100,-100,200,200)}MX.restore()}
/* Størrelsen vælger spilleren (Menu, Styring), og DB.opt.kort husker den. Et større kort viser både mere af landet og tegner det lidt større: ved k gange så stort et kort er alt på det 1+(k-1)*zoom gange så stort.
   Alt andet går forud: ville kortet nå en kampknap, eller er der ikke plads til liv, portalknap og stednavn til venstre for det (midt), bliver det kun så stort, som der er plads til. style.css får størrelsen i --mk, så det ved siden af kortet flytter med. w og h i minimap() er kortets mål i dets egne enheder, 300 gange 200 ved Normal */
const KORTS={valg:{normal:['Normal',1],stor:['Stor',1.5],stoerst:['Størst',2]},zoom:.3,midt:500,luft:4};let kortK=0,kortUr=0;
const kortValg=()=>KORTS.valg[DB.opt.kort]?DB.opt.kort:'normal',ruteTil=()=>DB.opt.rute??DB.opt.guide!==false;   // har man før slået pilen fra, forsvandt ruten også, og sådan bliver det
function kortPlads(k,q,L){const l=q.right-126*k*UI-KORTS.luft*UI,b=q.top+84*k*UI+KORTS.luft*UI;return q.right-126*k*UI-grect($('port')).left>=KORTS.midt*UI&&!L.some(c=>Math.hypot(c.x-clamp(c.x,l,q.right),c.y-clamp(c.y,q.top,b))<c.r)}
/* Er der ikke plads til Størst i fuld størrelse, bliver Stor midt imellem Normal og det, der er plads til, så de tre altid er forskellige */
function kortMaal(){let k=KORTS.valg[kortValg()][1];if(k>1){const q=grect($('mapK')),L=STYR.maal(),top=KORTS.valg.stoerst[1];let m=top;while(m>1&&!kortPlads(m,q,L))m=Math.max(1,Math.round((m-.05)*100)/100);k=Math.round((1+(k-1)*(m-1)/(top-1))*1000)/1000}
  if(k===kortK)return;kortK=k;const c=$('map');c.width=Math.round(300*k);c.height=Math.round(200*k);document.documentElement.style.setProperty('--mk',k)}
function minimap(){if(kortUr--<=0){kortUr=20;kortMaal()}const p=G.p,m=1+(kortK-1)*KORTS.zoom,w=300*kortK/m,h=200*kortK/m;RUTEK.x=w*.4267;RUTEK.y=h*.4;MX.setTransform(m,0,0,m,0,0);MX.clearRect(0,0,w,h);MX.translate(w/2,h/2);const z=KORT.z,o=(x,y)=>[((x-y)-(p.x-p.y))*z,((x+y)-(p.x+p.y))*z*.62];
  kortBund(-(p.x-p.y+N)*z,-(p.x+p.y)*z*.62,w,h);for(const s of window.stederPaaKort?stederPaaKort():[]){const[x,y]=o(s.x,s.y);if(s.f){MX.fillStyle='#ffe2a0';MX.strokeStyle='#000';MX.lineWidth=2;MX.beginPath();MX.moveTo(x,y-8);MX.lineTo(x+7,y);MX.lineTo(x,y+8);MX.lineTo(x-7,y);MX.closePath();MX.stroke();MX.fill()}else{const X=clamp(x,-w/2+12,w/2-12),Y=clamp(y,-h/2+16,h/2-6);MX.font='700 26px Grenze,Georgia,serif';MX.textAlign='center';MX.lineWidth=4;MX.strokeStyle='#0008';MX.strokeText('?',X,Y+8);MX.fillStyle='#fff2cc99';MX.fillText('?',X,Y+8)}}
  const vis=e=>G.seen[(e.y|0)*N+(e.x|0)],dot=(e,c,r)=>{const[x,y]=o(e.x,e.y);MX.fillStyle=c;MX.beginPath();MX.arc(x,y,r,0,TAU);MX.fill()};
  for(const c of G.chests)if(!c.open&&vis(c))dot(c,'#f4d04e',5);for(const s of G.shrines)if(!s.used&&vis(s))dot(s,'#6fb4ff',5);for(const n of G.npcs){if(n.tavs)continue;const F=fag(n),[x,y]=o(n.x,n.y);if(kortTegn(MX,n,x,y));else if(F)maerke(MX,x,y,12,F);else dot(n,'#efe8dc',3.5)}if(G.way&&(G.safe||vis(G.way)))dot(G.way,'#b58aff',7);for(const q of G.gates||[])if(!q.skjult&&vis(q)){const[x,y]=o(q.x,q.y);portMaerke(MX,q,x,y,MKORT.port)}if(G.exit&&(vis(G.exit)||G.reveal))dot(G.exit,'#c79bff',8);for(const m of G.markers||[])if(iFokus(m))dot(m,opgKort(m),6);else dot(m,opgKort(m)+'80',4);for(const e of G.foes)if(vis(e)&&e.awake)dot(e,e.el||e.boss?MRK.fjende:'#ff4a4a',e.boss?8:e.el?5.500:3.500);
  const[x,y]=o(p.x,p.y);MX.save();MX.translate(x,y);const a=p.a;MX.rotate(Math.atan2((Math.cos(a)+Math.sin(a))*.62,Math.cos(a)-Math.sin(a)));MX.fillStyle='#fff';MX.strokeStyle='#5a2fae';MX.lineWidth=3;MX.beginPath();MX.moveTo(11,0);MX.lineTo(-7,7);MX.lineTo(-3,0);MX.lineTo(-7,-7);MX.closePath();MX.stroke();MX.fill();MX.restore();ruteKort(MX,o,w,h);window.vejrIkon&&vejrIkon(MX,w,m)}
/* En besked er en smal linje i siden, aldrig midt i billedet. En ny linje om det samme afløser den gamle, og der er højst tre */
function toast(a,b='',c='',tid=0){const e=$('lines'),k=(a||b).split(':')[0];for(const q of[...e.children])if(q.k===k)q.remove();if(!k)return;
  const p=document.createElement('p'),t=tid||(a?4.2:3);p.k=k;if(a){const s=document.createElement('b');s.textContent=a;p.append(s)}if(b)p.append(a?' '+b:b);p.style.setProperty('--d',t+'s');if(c)p.style.setProperty('--c',c);e.append(p);while(e.children.length>3)e.firstChild.remove();setTimeout(()=>p.remove(),t*1000);requestAnimationFrame(beskedPlads)}
/* Står et vindue åbent, lægger beskeden sig der, hvor den hverken dækker eller gemmes af en knap, og helst heller ikke af tekst. Pladsen findes ved at mærke efter i et net hen over vinduet. Tomme pladser i tasken må gerne dækkes */
const BESKED={net:9,vindue:['menu','shop','kiste','hjul','smith','terning'],knap:900,tekst:7,tom:.5,smal:[0,300,220,160]};
function beskedPlads(){const f=$('feed'),v=BESKED.vindue.map($).find(e=>e&&!e.hidden);f.style.cssText='';if(!document.elementFromPoint||!$('lines').children.length&&(v||$('fri').hidden))return;
  // uden et vindue ligger beskeden under opgaven til venstre. Fylder opgaven en linje mere, rykker den ned
  if(!v){const m=$('maal'),r=m.offsetWidth&&grect(m),q=grect(f);if(r&&q.left<r.right&&r.bottom+4>q.top&&r.top<q.top)f.style.top=Math.round(r.bottom+4)+'px';return}
  const n=Math.min(BESKED.net,Math.max(6,W/95)),K=[...v.querySelectorAll('button')].map(grect).filter(r=>r.width>0&&r.right>0&&r.left<W&&r.bottom>0&&r.top<HT),fra=Math.max(8,Math.min(...K.map(r=>r.left))),til=Math.min(W-8,Math.max(...K.map(r=>r.right))),ned=HT-14*UI,b=Math.ceil(W/n),h=Math.ceil(HT/n),S=new Float32Array((b+1)*(h+1));
  for(let y=0;y<h;y++)for(let x=0,sum=0;x<b;x++){const gx=(x+.5)*n,gy=(y+.5)*n,e=document.elementFromPoint(rot?innerWidth-gy:gx,rot?gx:gy);
    if(e&&v.contains(e)){const k=e.closest('button,input,select');sum+=k?k.classList.contains('none')?BESKED.tom:k.matches('input,.tog')?BESKED.knap:BESKED.knap*4:/^(IMG|CANVAS|SVG|PATH)$/i.test(e.tagName)||[...e.childNodes].some(t=>t.nodeType===3&&t.data.trim())?BESKED.tekst:0}
    S[(y+1)*(b+1)+x+1]=S[y*(b+1)+x+1]+sum}
  const paa=(l,t,w,g)=>{const x=clamp(Math.floor(l/n),0,b),X_=clamp(Math.ceil((l+w)/n),0,b),y=clamp(Math.floor(t/n),0,h),Y=clamp(Math.ceil((t+g)/n),0,h),q=(i,j)=>S[j*(b+1)+i];return q(X_,Y)-q(x,Y)-q(X_,y)+q(x,y)};
  const m0=document.createElement('i');m0.style.cssText='position:absolute;visibility:hidden;width:var(--sl,0px);height:var(--sr,0px)';document.body.append(m0);const hul=[m0.offsetWidth,m0.offsetHeight];m0.remove();const kam=(l,t,w,g)=>t<HT*.68&&t+g>HT*.32&&(l<hul[0]||l+w>W-hul[1])?400:0;   // kameraet sidder midt på den ene side
  let bedst=null;for(const m of BESKED.smal){f.style.cssText=`left:0;bottom:auto;top:0;transform:none;margin:0;max-width:${m||Math.round(W*.6)}px`;const w=f.offsetWidth,g=f.offsetHeight;
    for(let t=ned-g;t>=8;t-=n)for(let l=fra;l+w<=til+1;l+=n){const c=paa(l-5,t-5,w+10,g+10)+(ned-g-t)/n*.12+Math.abs(l+w/2-W/2)/n*.06+(m?1:0)+kam(l,t,w,g);if(!bedst||c<bedst.c)bedst={c,l,t,m:f.style.maxWidth}}
    if(bedst&&bedst.c<6)break}
  if(bedst)f.style.cssText=`left:${Math.round(bedst.l)}px;top:${Math.round(bedst.t)}px;bottom:auto;transform:none;margin:0;max-width:${bedst.m}`;else f.style.cssText=''}

/* stedkortet (trin.js): navnet på stedet og én sætning øverst på skærmen, der går væk af sig selv */
function kortVis(o){const n=$('sted');n.hidden=true;if(!o)return;n.innerHTML=(o.over?`<i>${esc(tr(o.over))}</i>`:'')+`<b>${esc(tr(o.navn))}</b><span>${esc(tr(o.ord||''))}</span>`;n.classList.toggle('akt',!!o.akt);void n.offsetWidth;n.hidden=false;friPlads(n)}
/* Navne og gaver står øverst i midten. Er der ikke plads mellem livet, opgaven, portalknappen og kortet, rykker de lige så langt til siden, som der skal til, og bliver kun smallere, hvis det ikke er nok */
function friPlads(n){n.style.translate=n.style.maxWidth=n.style.width='';const ord=e=>{const R=document.createRange();R.selectNodeContents(e);return grect({getBoundingClientRect:()=>R.getBoundingClientRect()})},ses=e=>!e.hidden&&e.offsetWidth>0,luft=8*UI;
  const v=()=>{const q=ord(n);return Math.max(0,...[$('hjemB'),$('qT'),$('qS'),$('qN')].filter(ses).map(e=>e.id==='hjemB'?grect(e):ord(e)).filter(r=>r.bottom>q.top&&r.top<q.bottom).map(r=>r.right+luft))},h=grect($('mapK')).left-luft;
  let q=ord(n),fra=v();if(q.left>=fra)return;if(q.right-q.left>h-fra){n.style.maxWidth=n.style.width=Math.max(120,h-fra)+'px';q=ord(n);fra=v()}
  n.style.translate=Math.max(0,Math.min(fra-q.left,Math.max(0,h-q.right)))+'px 0'}

/* ---------- Prøvebanens knapper ---------- */
const baneW=[];let baneT=0,baneM=0;
function drawBane(){if(maalNu||maalVis){$('bane').innerHTML=maalNu?'<span id="baneT" class="maal"></span>':'<button data-bane="maal">Mål igen</button><button data-bane="ud" class="ud">Til lejren</button><span id="baneT" class="maal"></span>';return}$('bane').innerHTML=Object.entries(WAVES).map(([k,w])=>`<button data-bane="${k}">${w[0]}</button>`).join('')+`<button data-bane="ryd">Ryd</button>${window.testBane?testBane():''}<button data-bane="ud" class="ud">Til lejren</button><span id="baneT"></span>`}
function baneTal(){if(maalNu||maalVis)return;if(G.t-baneT<.5&&G.t>=baneT)return;baneT=G.t;baneW.push([G.t,G.dealt||0]);const dk=dukkeTal();if(dk&&(!dk.slut||G.t-dukM.t1<40&&!G.foes.some(e=>!e.dukke&&e.hp>0))){$('baneT').className='duk';$('baneT').innerHTML=dukkeOrd(dk).filter(Boolean).map((s,i)=>`<b>${esc(tr(s))}</b>`).join('');return}$('baneT').className='';while(baneW.length>1&&(G.t-baneW[0][0]>5||baneW[0][0]>G.t))baneW.shift();const a=baneW[0],b=baneW[baneW.length-1];$('baneT').textContent=fmt(b[0]>a[0]?(b[1]-a[1])/(b[0]-a[0]):0)+' skade i sekundet'}
$('bane').addEventListener('pointerdown',e=>{const b=e.target.closest('[data-bane]');if(!b)return;e.preventDefault();e.stopPropagation();audio();SFX.ui();const k=b.dataset.bane;if(WAVES[k]){if(k==='boss'&&G.boss)return;summon(k)}else if(k==='ryd'){for(const f of G.foes)f.hp=0;G.foes=[];dukM=null;G.boss=null;G.shots=[];G.zones=[];music('kloster')}else if(k==='pots'){bringPots();G.fresh=1}else if(k==='maal')maalStart();else if(k==='ud'){ankom='bane';go('camp',0)}else if(k==='mere'){baneM=!baneM;drawBane()}else{G[k]=!G[k];last={};drawBane()}});

/* ---------- Tekst og joystick oven på 3D ---------- */
let navnA=1;
/* Opgaven til venstre og beskederne øverst er tekst oven på verden. Navne tegnes ikke hen over dem. Pladsen måles højst fire gange i sekundet */
let ordP=[],ordPT=-9,ordB=null;
function ordPladser(){const t=performance.now()/1000;if(t-ordPT<.25&&t>=ordPT)return ordP;ordPT=t;ordP=['maal','sted','gave','klaret','hjem'].map($).filter(e=>e&&!e.hidden&&e.offsetWidth).map(e=>{const R=document.createRange();R.selectNodeContents(e);return grect({getBoundingClientRect:()=>R.getBoundingClientRect()})}).filter(q=>q.right>q.left&&q.bottom>q.top);const b=$('hjemB');ordB=b&&!b.hidden&&b.offsetWidth?grect(b):null;if(ordB)ordP.push(ordB);return ordP}
/* navnet på en vej, der ville stå bag portalknappen, står lige under knappen i stedet. b er den halve bredde, h højden af navnet og o det, der står under det */
const underKnap=(x,y,b,h,o)=>ordB&&x+b>ordB.left&&x-b<ordB.right&&y+o>ordB.top&&y-h<ordB.bottom+4?ordB.bottom+6+h:y;
const underOrd=(x,y,b,h)=>ordPladser().some(q=>x+b>q.left&&x-b<q.right&&y>q.top&&y-h<q.bottom+4);
/* kanten er en ellipse, der følger skærmens form. Den er stærkest lige på hjerteslaget og helt væk i midten */
function fareKant(f){if(!(f>0))return;const s=calm?.35:Math.exp(-(G.t-(G.slagT??-9))*4.5),a=.3+.22*f+(.2+.16*f)*s,r=FARE.klar-.05*f;X.save();X.translate(W/2,HT/2);X.scale(W/2,HT/2);const v=X.createRadialGradient(0,0,r,0,0,1.42);v.addColorStop(0,'rgba(200,12,30,0)');v.addColorStop(.42,`rgba(200,12,30,${(a*.62).toFixed(3)})`);v.addColorStop(1,`rgba(150,4,20,${Math.min(.92,a*1.25).toFixed(3)})`);X.fillStyle=v;X.fillRect(-1,-1,2,2);X.restore()}
/* den samme pil som i tasken, ved navnet på det, der ligger på jorden. x er midten, y toppen */
function pilTegn(x,y,f){X.fillStyle='#5dff9a';X.beginPath();for(const[a,b]of[[0,0],[6,6.5],[2.4,6.5],[2.4,12],[-2.4,12],[-2.4,6.5],[-6,6.5]])X.lineTo(x+a*f,y+b*f);X.closePath();X.fill()}
function overlay(){
  X.setTransform(DPR,0,0,DPR,0,0);X.clearRect(0,0,W,HT);if(STYR.aaben)return STYR.tegnPind();if(G.mode==='title')return;const p=G.p,f=UI;X.textAlign='center';X.lineJoin='round';
  const text=(s,x,y,z,c,a=1,w=700)=>{s=tr(s);X.globalAlpha=a;X.font=`${w} ${z*f}px Grenze,Georgia,serif`;X.lineWidth=3.500*f;X.strokeStyle='#07080cdd';X.strokeText(s,x,y);X.fillStyle=c;X.fillText(s,x,y);X.globalAlpha=1};
  /* navne må ikke ligge oven i hinanden: det næste rykker op, og er der heller ikke plads dér, vises det ikke */
  const navne=[],navn=(s,x,y,z,c,a,w,h=z)=>{X.font=`${w} ${z*f}px Grenze,Georgia,serif`;const b=X.measureText(tr(s)).width/2+3*f,q=h*f;for(let i=0;i<3;i++){const v=y-i*q*.9;if(navne.some(n=>Math.abs(n[0]-x)<n[2]+b&&v-q<n[1]&&v>n[1]-n[3]))continue;navne.push([x,v,b,q]);text(s,x,v,z,c,a,w);return v}return null};
  for(const q of ordPladser())navne.push([(q.left+q.right)/2,q.bottom+4*f,(q.right-q.left)/2+4*f,q.bottom-q.top+8*f]); // her står der allerede ord
  const on=(x,y)=>x>-60&&y>-40&&x<W+60&&y<HT+40;
  const stort=[];   // navnene på det, der samles op. De svage navne går uden om dem
  for(const l of G.loot)if(l.item&&l.t>.4&&dist(l,p)<9&&!springOver(l)){const[x,y]=GFX.project(l.x,l.y,.75);if(!on(x,y))continue;const n=tr(iname(l.item));X.font=`600 ${14*f}px Grenze,Georgia,serif`;const pil=groenJord(l),w=X.measureText(n).width+(pil?31:14)*f;X.fillStyle=l.q>1?'#140a22dd':'#090a10bb';X.fillRect(x-w/2,y-14*f,w,20*f);if(l.q>1){X.strokeStyle=l.c+'88';X.lineWidth=1;X.strokeRect(x-w/2,y-14*f,w,20*f)}if(pil)pilTegn(x-w/2+13*f,y-10*f,f);X.fillStyle=l.c;X.fillText(n,x+(pil?8.5*f:0),y+1*f);if(samlFra())stort.push([x,y+6*f,w/2,20*f])}
  for(const o of G.things||[])if(!o.used&&dist(o,p)<9){const[x,y]=GFX.project(o.x,o.y,1.5);if(on(x,y))navn(o.lab,x,y,15,o.curse?'#ff8a8a':'#ffd75e',.95,600)}
  const kendt=new Set();
  const mrk=[];
  for(const e of G.foes){const mk=fjendeMaerker(e);if(e.boss||e.dukke||!(e.el&&e.awake)&&!(mk&&dist(e,p)<FMAERKE.naer)&&!(G.t-(e.seenT||-9)<3)||e.born>0)continue;const[x,y]=GFX.project(e.x,e.y,(e.T.heavy?2.550:e.k==='imp'?1.050:2.050)*(e.sc||1)+.15);if(!on(x,y))continue;const w=(e.el===3?104:e.T.heavy||e.el===1?74:e.el?56:46)*f,h=5*f;X.fillStyle='#07080ccc';X.fillRect(x-w/2-1.500,y-1.500,w+3,h+3);X.fillStyle=e.el===2?'#4a9be0':e.el?'#f03a2e':'#b8242e';X.fillRect(x-w/2,y,w*clamp(e.hp/e.max,0,1),h);if(mk)mrk.push([mk,x-w/2,y+h/2]);if(e.el===3){const v=navn(e.name,x,y-20*f,17,MRK.fjende,1,700);if(v!==null)navn(e.sub,x,v+14*f,12,'#ffc2b8',1,600,11)}else if(e.el===2&&kendt.has(e.name));else if(e.el||e.T.heavy||e.quest)kendt.add(e.name),navn(e.name||e.T.n,x,y-6*f,14,e.el===2?'#9ad0ff':e.el?MRK.fjende:'#efe8dc',1,600)}
  for(const[m,x,y]of mrk)tegnMaerker(X,m,x,y,f);   // oven på de andres liv, så de altid kan ses
  for(const a of G.allies)if(a.id==='svend'){const[x,y]=GFX.project(a.x,a.y,a.look==='imp'?1.2:2.15);if(!on(x,y))continue;const w=44*f,q=clamp(a.hp/a.max,0,1);if(q<.995){X.fillStyle='#07080ccc';X.fillRect(x-w/2-1.5,y-1.5,w+3,4*f+3);X.fillStyle=q>.35?'#e0b34c':'#d8543c';X.fillRect(x-w/2,y,w*q,4*f)}else text(SVENDE[a.sid].n,x,y,13,'#ffe3a0',.8,600)}
  // heltens eget navn, når der er ro. I kamp er det væk
  if(H.navn&&!H.laan&&!G.use&&G.mode==='play'&&!p.dead&&!p.form){const kamp=!G.safe&&G.foes.some(e=>e.awake&&e.hp>0&&dist(e,p)<11);navnA=clamp(navnA+(kamp?-.06:.04),0,1);if(navnA>.02&&!(samNu&&samNu.u)){const[x,y]=GFX.project(p.x,p.y,2.35);X.font=`700 ${15*f}px Grenze,Georgia,serif`;X.globalAlpha=underOrd(x,y,X.measureText(H.navn).width/2,15*f)?0:navnA*.92;X.lineWidth=3.5*f;X.strokeStyle='#07080cdd';X.strokeText(H.navn,x,y);X.fillStyle='#ffe9bd';X.fillText(H.navn,x,y);X.globalAlpha=1;navne.push([x,y,X.measureText(H.navn).width/2,15*f])}}
  for(const n of G.npcs){if(n.tavs)continue;const[x,y]=GFX.project(n.x,n.y,n.look==='imp'?1.3:2.250);if(!on(x,y)||n.siger||n.id==='landsby'&&dist(n,p)>2.2)continue;const F=fag(n),naer=G.area==='camp'?n===navnNaermest():dist(n,p)<4.5;folkTegn(n,x,y,f,text);
    if(n.sub&&$('hjem').hidden&&(n===G.use||naer&&(F||n.act==='story')&&G.safe))text(n.sub,x,y+14*f,13,'#d6cdbd',.95,600)}
  // vejstenen og de ting, man kan røre ved: hvad de er, står ved dem, når man er der
  const u=G.use;if(u&&!u.look&&!p.hvil&&G.mode==='play'&&!(samNu&&samNu.u)){const o=u.way?G.way:u,[x,y]=GFX.project(o.x,o.y,u.way?2.5:u.h??1.1);if(u.way||u.id&&u.id.startsWith('plet_spaer'))text(u.n,x,y,15,'#dfe6f2',.95,600);if(u.sub)text(u.sub,x,y+15*f,13,'#bfe9d2',.95,600)}
  for(const s of G.shrines)if(!s.used){const[x,y]=GFX.project(s.x,s.y,1.300);if(on(x,y)&&dist(s,p)<6)navn(SHRINES[s.k][0],x,y,14,'#9fc9ff',.95,600)}
  if(G.valgsted&&!G.valgsted.slut&&dist(G.valgsted,p)<8){const q=G.valgsted;q.c.forEach((c,i)=>{const[x,y]=GFX.project(c.x,c.y,.15);if(on(x,y)){text(q.V.o[i].n,x,y,18,i?'#c9bcff':'#ffd98a',1,700);text(q.V.o[i].s,x,y+16*f,13,'#d6dbe6',.95,600)}})}
  if(G.gaade&&dist(G.gaade,p)<7){const q=G.gaade;for(const s of q.plader){const[x,y]=GFX.project(s.x,s.y,.35);if(on(x,y)&&!q.loest)text(PLADER[s.s][0],x,y,15,s.lyst?'#fff':'#d6dbe6',.95,600)}}
  if(G.mode==='play'&&!p.dead&&DB.opt.guide!==false)guide(f);
  if(G.exit&&dist(G.exit,p)<9){const[x,y]=GFX.project(G.exit.x,G.exit.y,2.500);text(G.exit.win?G.area==='revne'||G.area==='doedsport'||G.area==='spoegskib'?'Tilbage til '+AREAS[AREAS[G.area].hjem].n:'Lysporten til lejren':'Ned til næste etage',x,y,15,'#d9c2ff',.95,600)}
  for(const q of G.gates||[]){const d=dist(q,p);if(q.grad&&G.mode==='play'){gradTekst(q,text,f,W);continue}if(q.skjult||d>6.5||G.mode!=='play')continue;const[x,y]=GFX.project(q.x,q.y,(window.nedHoejde&&nedHoejde(q))||(q.ud||q.op||q.til==='hule'?1.9:3.1));if(!on(x,y))continue;const lv=AREAS[q.til].floors&&q.til!=='camp'?floorOf(q.til,0).lv:0,l=q.lv||lv;X.font=`700 ${18*f}px Grenze,Georgia,serif`;const v=navn(q.n,x,underKnap(x,y,X.measureText(tr(q.n)).width/2+3*f,(l?32:18)*f,(l?15:0)*f),18,'#efe8dc',clamp((6.5-d)*.8,0,1),700,l?32:18);if(l&&v!==null)text(q.laas?'Låst':(q.krav?'Kræver niveau '+q.krav:'Niveau '+l),x,v+15*f,q.krav?15:13,(q.krav?q.krav>H.lvl:l>H.lvl+3)?'#ff8a6a':q.krav?'#9fe0a8':'#b9c2d0',clamp((6.5-d)*.8,0,1),600)}
  navne.push(...stort);samlNavne(navn,on,f);   // opsaml.js
  for(const t of G.txt){const[x,y]=GFX.project(t.x,t.y,t.z);const k=1-t.l,z=t.s*(t.stor?k<.16?1.85-k*5.300:1:k<.12?1.700-k*5.800:1);text(t.t,x,y,z,t.c,Math.min(1,t.l*3));if(t.sub)text(t.sub,x,y+17*f,16,'#ff9a3a',Math.min(1,t.l*3))}
  if(window.tegnOrd)tegnOrd(X,f,W,HT);
  if(!spiller())return;
  if(window.slagLag){const[x,y]=GFX.project(p.x,p.y,1);slagLag(X,W,HT,x,y)}
  fareKant(livFare());if(p.hurt>0){const v=X.createRadialGradient(W/2,HT/2,Math.min(W,HT)*.4,W/2,HT/2,Math.max(W,HT)*.62);v.addColorStop(0,'#c4000000');v.addColorStop(1,`rgba(190,10,30,.5)`);X.fillStyle=v;X.fillRect(0,0,W,HT)}
  STYR.tegnPind();
}

/* pil på gulvet, der viser vejen til opgaven eller til næste etage */
let gd={t:0,p:null,c:''};
function guide(f){const p=G.p;if(G.safe)return;if(G.t>gd.t||gd.t-G.t>1){gd.t=G.t+.35;gd.p=null;if(!G.foes.some(e=>e.awake&&!e.passive&&dist(e,p)<8)&&!G.hold){
    const R_=ruteNu(),m=R_&&R_.m;if(m&&dist(m,p)>2.2){const c=R_.v[Math.min(4,R_.v.length-1)];gd.p=Math.atan2(c.y-p.y,c.x-p.x);gd.c=m===G.exit?'#c79bff':m===G.boss?MRK.fjende:opgC(fokusQ())}}}
  if(gd.p===null)return;gd.a=gd.a===undefined?gd.p:gd.a+Math.atan2(Math.sin(gd.p-gd.a),Math.cos(gd.p-gd.a))*.12;const a=gd.a,r=1.35+.08*Math.sin(G.t*5),P=(d,s)=>GFX.project(p.x+Math.cos(a)*d-Math.sin(a)*s,p.y+Math.sin(a)*d+Math.cos(a)*s,.04);X.globalAlpha=.85;X.fillStyle=gd.c;X.strokeStyle='#07080c';X.lineWidth=2*f;X.beginPath();[P(r+.36,0),P(r,.26),P(r+.1,0),P(r,-.26)].forEach((q,i)=>i?X.lineTo(...q):X.moveTo(...q));X.closePath();X.stroke();X.fill();X.globalAlpha=1}

/* ---------- Menuer ---------- */
const SCR=['mat','title','menu','way','shop','smith','end','talk','kiste','hjul','terning','landkort','styring','sprogv','koeb'];
/* er der plads ved siden af kameraet (telefoner med hul eller hak), står krydset derude, så det ikke dækker noget. Ellers står det inde i hjørnet, og siderne går uden om det */
function kantX(){document.body.classList.toggle('ude',STOR===1&&(parseFloat(getComputedStyle($('menu')).paddingRight)||0)>=42)}
addEventListener('resize',()=>setTimeout(kantX,0));
/* Alle vinduer åbner og lukker ens (.screen i style.css). `hidden` skifter med det samme, og kun billedet er lidt om at følge med: et vindue, der åbner, kan bruges fra første øjeblik, og et, der lukker (.lukker), tager ingen tryk, så de går lige igennem til spillet. Samtaler og forsiden er ikke vinduer og er ude af det */
const BLIDT={ud:120,fane:140};
function vindue(s,vis){const e=$(s);if(!e)return;clearTimeout(e.lukT);const ud=!vis&&!e.hidden&&!calm&&s!=='title'&&!e.classList.contains('sam');e.classList.toggle('lukker',ud);if(ud)e.lukT=setTimeout(()=>e.classList.remove('lukker'),BLIDT.ud);e.hidden=!vis}
/* en anden fane i det samme vindue: kun indholdet toner frem */
const faneBlidt=v=>{const b=!calm&&v.querySelector('.body');if(b&&b.animate)b.animate({opacity:[.15,1],translate:['0 5px','0 0']},{duration:BLIDT.fane,easing:'ease-out'})};
document.addEventListener('animationend',e=>{if(e.animationName==='vindind')beskedPlads()});
function show(id){if(id!=='menu'){if(!$('menu').hidden)menuRul=sideLaes($('menu'));taskeLuk()}for(const s of SCR)vindue(s,s===id);samSlut();kantX();$('feed').style.cssText='';$('hud').hidden=id==='title'||G.mode==='title';if(id&&id!=='title'&&G.mode==='play')G.mode='pause';release(id!=='title');STYR.vis()}
function closeAll(){taskeLuk();for(const s of SCR)vindue(s,false);samSlut();$('hud').hidden=false;if(G.mode==='pause')G.mode='play';last={};release(1);STYR.vis()}
/* Et vindue, der tegnes om, bliver stående, hvor man har rullet hen, så længe det er den samme side. Er der valgt en anden fane, begynder siden øverst, og det samme gør feltet med det valgte (.det), når det er en anden ting, der er valgt.
   Alle vinduer, der kan rulle, tegnes med tegnVindue. side: det, der skiller to sider, som ikke har hver sin fane. Prøve: node tools/rul.js */
const raaTekst=h=>{const w=document.createTreeWalker(h,4);let s='';for(let n;n=w.nextNode();)s+=(trDa.get(n)||{d:n.nodeValue}).d;return s.replace(/\+\d+/g,'')};   // den danske tekst, for den er først oversat lidt efter, at siden er tegnet
const RULLER='.body,.body>section,.kr,.panel,.areas,.stp';
function sideLaes(v){const n={};return{side:(v.dataset.side||'')+[...v.querySelectorAll('nav .on,.faner .on')].map(e=>JSON.stringify(e.dataset)),
  l:[...v.querySelectorAll(RULLER)].map(e=>{const det=e.matches('.det'),k=det?'det':e.classList[0]||e.tagName;n[k]=(n[k]||0)+1;return{e,k:k+n[k],y:e.scrollTop,ting:det?[...e.querySelectorAll('h3')].map(raaTekst).join('|'):''}})}}
function sideSaet(v,foer){if(!foer)return;const nu=sideLaes(v);if(nu.side!==foer.side)return;for(const a of foer.l){const b=nu.l.find(q=>q.k===a.k);if(!b||b.ting!==a.ting)continue;
  const L=trykket&&trykket.i===a.e?[...b.e.querySelectorAll('button')].filter(k=>JSON.stringify(k.dataset)===trykket.d):[],knap=L.length===1&&L[0].offsetHeight?L[0]:null;
  if(a.y)b.e.scrollTop=a.y;
  // er der kommet en linje til eller fra, følger siden med, så den knap, man trykkede på, bliver under fingeren
  if(knap){const q=grect(knap);b.e.scrollTop+=(q.top-trykket.y)*knap.offsetHeight/(q.bottom-q.top||1)}}}
function tegnVindue(id,html,side=''){const v=$(id),foer=sideLaes(v);v.innerHTML=html;v.dataset.side=side;if(SPROG!=='da')trTree(v);sideSaet(v,foer)}
/* den knap, der er trykket på lige nu, og hvor på skærmen den sad */
let trykket=null;document.addEventListener('click',e=>{const b=e.target.closest('.screen button'),i=b&&b.closest('.kr,.body>section,.body,.areas,.panel');trykket=i&&!b.closest('nav,.faner')&&Object.keys(b.dataset).length?{d:JSON.stringify(b.dataset),y:grect(b).top,i}:null;setTimeout(()=>trykket=null,0)},true);
let menuRul=null;
const head=(t,x='',f='')=>`<header${f?' class="medf"':''}>${f?`<span class="hface"><img src="${portrait(f)}" alt=""></span>`:''}<h2>${t}</h2>${x}<button class="x" data-do="close" aria-label="Luk">${kryds()}</button></header>`;
/* pilen på en ting: grøn, når den er bedre end det, helten har på, og guld, når den kun er bedre for svenden. Alle steder, der viser en ny ting, bruger den her */
const PILGROEN='<u class="pil"></u>',PILSVEND='<u class="pil sv"></u>',pilTil=(it,slot)=>groen(it,slot)?PILGROEN:svBedre(it)?PILSVEND:'';
const cell=(it,id,sel,ph='',pil=it&&typeof id==='number'?pilTil(it):'')=>`<button class="it${it?it.k==='gem'?' sten t'+(it.t||0)+(isRune(it)?' runest':''):' q'+it.q:''}${sel?' sel':''}${it?'':' none'}${it&&it.anc?' anc':''}" data-i="${id}" style="${it?'--q:'+(it.k==='gem'?stenC(it):QC[it.q]):''}" aria-label="${it?esc(iname(it)):ph||'Tom plads'}">${it?`<img src="${img(it)}" alt="">${it.up?`<b>+${it.up}</b>`:''}${it.laas?svg('laas','lk'):it.bid&&!Object.values(H.gear).includes(it)&&iBuild(it)?svg('builds','lk'):''}${it.so&&it.so.length?`<span class="so">${it.so.map(g=>`<i class="${isRune(g)?'ru':''}" style="${g?'background:'+stenC(g):''}"></i>`).join('')}</span>`:''}${pil}`:`<span class="ph">${ph}</span>`}</button>`;
const val=(k,v)=>`${v>0?'+':v<0?'−':''}${String(Math.abs(v)).replace('.',',')} ${LAB[k]||k}`.replace(' % ',' % ').replace(/(\d) % /,'$1 % ');
// slot: pladsen, den skal måles mod, når det ikke er den, spillet selv ville vælge
// uh: uden overskrift, når navnet allerede står ved siden af billedet
const talE=(k,v)=>String(Math.round((v||0)*10)/10).replace('.',',')+(/^% /.test(LAB[k]||'')?' %':''),
  procent=v=>{const n=Math.round(v*100);return`<b class="${n>0?'up':n<0?'dn':''}">${n>0?'+':n<0?'−':''}${Math.abs(n)} %</b>`},
  tingUnder=it=>it.k==='gem'?'':`<p class="sub">${SLOTS[it.k]}, ${QN[it.q].toLowerCase()}, niveau ${it.lv}</p>`;
/* det, man har på, og det nye ved siden af hinanden, og så tallene. Bruges i tasken, i kisten og når man sælger */
function modHinanden(it,hvor='Ny',slot){const c=it.k!=='gem'&&H.gear[slot||slotFor(it)];if(!c)return info(it,false,slot);
  const t=(i,s,p='')=>`<div style="--q:${QC[i.q]}"><span class="it q${i.q}"><img src="${img(i)}" alt="">${i.up?`<b>+${i.up}</b>`:''}${p}</span><h3>${esc(iname(i))}</h3><small>${s}</small></div>`;
  return`<div class="mod">${t(c,`På nu, niveau ${c.lv}`)}<i></i>${t(it,`${hvor}, niveau ${it.lv}`,pilTil(it,slot))}</div>${info(it,false,slot,1)}`}
function info(it,worn,slot,uh){
  if(it.k==='gem'){const li=k=>val(...stenS(it,k)),O=isRune(it)?RUNEORD.filter(o=>o.r.includes(it.g)):[];return`${uh?'':`<h3 style="--q:${stenC(it)}">${esc(iname(it))}</h3>`}<p class="forkryds">Sættes i udstyr med et tomt hul.</p><ul><li>I våben: ${li('w')}</li><li>I andet udstyr: ${li('a')}</li></ul>${O.length?`<p class="sub">Indgår i runeordene ${O.map(o=>o.n).join(', ')}</p>`:''}`}
  const s=istat(it),c=worn?null:H.gear[slot||slotFor(it)],o=c?istat(c):{},ks=Object.keys({...s,...o});let h=(uh?'':`<h3 style="--q:${QC[it.q]}">${esc(iname(it))}</h3>${tingUnder(it)}`)+(c?`<ul class="st nyt">${ks.map(k=>{const a=o[k]||0,b=s[k]||0,v=Math.round((b-a)*10);return`<li><span>${LAB[k].replace(/^% /,'')}</span><i>${talE(k,a)}</i><b class="${v>0?'up':v<0?'dn':''}">${talE(k,b)}</b></li>`}).join('')}</ul>`:`<ul class="st">${ks.map(k=>`<li>${val(k,s[k])}</li>`).join('')}</ul>`);
  h+=koebTing(it);if(it.umage)h+='<p class="sub">De er begge til venstre fod.</p>';
  if(it.pw)h+=`<p class="pw">${kraftEvne(it.pw)?`<b>${kraftEvne(it.pw).n}:</b> `:''}${POW[it.pw]}</p>`;if(it.pw2)h+=`<p class="pw ind"><b>Indgraveret:</b> ${POW[it.pw2]}</p>`;const O=ordI(it);if(O)h+=`<p class="pw ord"><b>${O.n}:</b> ${POW[O.pw]}</p>`;if(it.set){const z=SETS[it.set],n=(S.sets[it.set]||0);h+=`<p class="set">Sæt, ${n} af 4 på.<br>2 dele: ${Object.entries(z.two).map(a=>val(...a)).join(', ')}<br>4 dele: ${Object.entries(z.four).map(a=>val(...a)).join(', ')}${z.pw?`<br>${POW[z.pw]}`:''}</p>`}
  if(!worn){const[a,b]=compare(it,slot);h=h.replace('<ul',()=>`<div class="dom"><p><span>Skade</span>${procent(a)}</p><p><span>Overlevelse</span>${procent(b)}</p></div><ul`)}
  return h;
}
let tab='gear',optFane='spil',sel=null,selSk=null;
/* tasken åbner med det bedste først, og den bedste nye ting er allerede valgt */
const rankIt=i=>(i.k==='gem'?-1e4:0)+(groen(i)?1e4:0)+score(i);
/* Filtrene i tasken: de viser færre ting, og knapperne under tasken gælder kun det, man kan se. "Nyt" er det, der er kommet, siden man sidst lukkede tasken (i.kendt). Det er kun et filter og giver aldrig et mærke.
   De kommer først, når der er så meget i tasken, at de er til nytte, og bliver stående, til menuen lukkes */
const TASKEF={alt:['Alt',()=>true],vaaben:['Våben',i=>i.k==='w'],rust:['Rustning',i=>'hagb'.includes(i.k)&&i.k.length===1],nyt:['Nyt',i=>!i.kendt]},TASKEF_FRA=8;
let taF='alt',taVis=0;const iFilter=i=>!!i&&TASKEF[taF][1](i);
const setAlt=()=>{for(const i of[...H.bag,...Object.values(H.gear)])if(i)i.kendt=1};
/* en helt fra før filtrene har ikke lutter nye ting */
HOOK.push(t=>{if(t==='enter'&&H&&!H.tasSet){setAlt();H.tasSet=1}});
const taskeLuk=()=>{if($('menu').hidden||!taVis)return;setAlt();taVis=0;taF='alt'};
const taskeFilter=()=>taVis>1?`<div class="tasf" role="group" aria-label="Vis i tasken">${Object.entries(TASKEF).map(([k,[n]])=>`<button data-tasf="${k}" class="${taF===k?'on':''}" aria-pressed="${taF===k}">${n}</button>`).join('')}</div>`:'';
function best(){const n=H.bag.findIndex(i=>iFilter(i)&&groen(i));sel=n>=0?n:null}
/* tilbage: man kommer fra en side, der blev åbnet inde fra menuen, og står igen, hvor man var */
function menu(t,tilbage){valgOppe='';if($('menu').hidden){opgForfra();valgNy.clear();smidt=[];samlet=null;buildFoer=null;traeTryk=[]}tab=t||tab;$('lines').textContent='';if(tab==='gear'){H.bag.sort((a,b)=>rankIt(b)-rankIt(a));taVis=Math.max(taVis,H.bag.length>=TASKEF_FRA?2:1);best()}if(tab==='tree'){const u=C.sk.find(unset);const vn=vejAf();const vt=!evneFri()&&skalVaelges().find(x=>x!=='v'+VEJT.vej);if(vejVent())selSk='v'+VEJT.vej;else if(u)selSk=u.id;else if(vt)selSk=vt;else if(vn&&vejNyt('ult'))selSk='ult';else if(vn&&[0,1,2].some(vejNyt))selSk=vn.id;}show('menu');if(!tilbage)$('menu').innerHTML='';draw();if(tilbage)sideSaet($('menu'),menuRul)}
function draw(){
  const T=[['gear','bag','Udstyr'],['tree','tree','Evner'],['builds','builds','Builds'],['char','man','Karakter'],...(window.svendTab&&H.svende&&Object.keys(H.svende).length?[['svend','twin','Svend']]:[]),...(window.questTab?[['quest','quest','Opgaver']]:[]),['opt','gear','Spil']].filter(x=>faneKan(x[0]));
  const body={gear:gearTab,tree:treeTab,builds:buildTab,char:()=>window.mesterTab(charTab,window.udTab),quest:()=>window.questTab(),opt:optTab,svend:()=>window.svendTab()}[tab]();setTimeout(billeder,0);const koebF=window.koebFane?koebFane():'';   // købet står fast under fanerne, til det er købt (koeb_ui.js)
  kapHusk();tegnVindue('menu',`<div class="panel big"><nav${T.length+(koebF?1:0)>6?` class="syv${T.length>6&&koebF?' otte':''}"`:''}>${T.map(x=>`<button data-tab="${x[0]}" class="${tab===x[0]?'on':''}">${malet('me_'+x[0],x[1],'mi')}<span>${x[2]}</span>${x[0]==='tree'&&evneFri()?`<em class="tal">${H.sp}</em>`:x[0]==='tree'&&todo()?`<em class="tal vtegn">${svg('valg')}</em>`:''}</button>`).join('')}${koebF}<button class="x" data-do="close" aria-label="Luk">${kryds()}</button></nav><div class="body ${tab}">${body}</div></div>`,tab+(tab==='opt'?optFane:tab==='quest'?opgVis:''));kendteAnsigter();kapRul();merePil();
}
/* Karakter: en lille pil forneden, så længe der er mere at rulle ned til */
function merePil(){const k=$('menu').querySelector('.kr');if(k)k.classList.toggle('mere',k.scrollHeight-k.scrollTop-k.clientHeight>40)}
$('menu').addEventListener('scroll',merePil,true);addEventListener('resize',()=>setTimeout(merePil,0));
/* hængelåsen: ét tryk, og tingen bliver aldrig solgt eller smadret ved en fejl (reglen står i handel.js) */
const laastOrd=it=>it.laas?'Låst':'I et build',laasKnap=it=>kan('smed')||erLaast(it)?`<button class="btn alt laas${erLaast(it)?' on':''}" data-do="laas" aria-pressed="${erLaast(it)}" aria-label="${erLaast(it)?'Lås op':'Lås'}">${svg('laas')}</button>`:'',
  smadrLinje=()=>{const r=smidt.at(-1);return r?`<p class="hint smx"><span>${r.n===1?'1 ting er smadret':r.n+' ting er smadret'}</span><button class="btn alt" data-do="hent">Fortryd</button></p>`:''},
  smadrKnap=it=>`<button class="btn alt" data-do="sell" ${erLaast(it)?'disabled':''}>${erLaast(it)?laastOrd(it):'Smadr<small>giver intet</small>'}</button>`+laasKnap(it);
function laasTryk(it){if(!it)return;if(!it.laas&&iBuild(it)){SFX.ui();toast('','Den hører til et af dine builds');return}const l=laasSkift(it);SFX.ui();toast('',l?'Låst. Den kan ikke sælges eller smadres':'Låst op')}
/* under en ædelsten: saml tre ens med det samme, eller hvor mange der mangler */
function samlDel(it){const n=it.t<GQ.length-1?H.bag.filter(i=>i.k==='gem'&&i.g===it.g&&i.t===it.t&&!erLaast(i)).length:0,k=samlKnap()+(n>2?samlEn(it.g,it.t):'');return samlLinje()+(k?`<div class="row lodret">${k}</div>`:'')+(n&&n<3?`<p class="hint">Du har ${n} af 3. Tre ens bliver til én bedre.</p>`:'')}
function gearTab(){
  const it=typeof sel==='string'?H.gear[sel]:H.bag[sel],worn=typeof sel==='string',g=(k)=>cell(H.gear[k],k,sel===k,SLOTS[k]);
  const V=H.bag.map((x,i)=>i).filter(i=>iFilter(H.bag[i])),vis=V.map(i=>H.bag[i]);
  const fi=sel==='fisk'&&net().n>0,st=sel==='stoevle'&&enStoevle();let d;if(fi)d=fiskInfo();else if(st)d=stoevleInfo();else if(!it)d=!V.length&&taF!=='alt'?`<p class="hint udenom">${taF==='nyt'?'Der er ikke kommet noget nyt, siden du sidst så i tasken.':'Du har ikke noget af den slags i tasken.'}</p>`:`<p class="hint udenom">Tryk på en ting for at se den, eller træk den over på helten. Grøn pil betyder, at den er bedre end det, du har på.</p>${samlLinje()}${samlKnap()}`;
  else if(it.k==='gem'){const rn=isRune(it),fits=Object.entries(H.gear).filter(([,x])=>tomtHul(x));d=info(it)+`<button class="link" data-mat="${rn?'rune':'sten'}">${rn?'Hvad er runer?':'Hvad er ædelsten?'}</button><div class="row">${fits.map(([k,x])=>`<button class="btn" data-gem="${k}">Sæt i ${esc(SLOTS[k].toLowerCase())}</button>`).join('')||'<p>Du har ingen tomme huller i dit udstyr.</p>'}</div>${rn?'':samlDel(it)}<div class="row">${smadrKnap(it)}</div>`}
  else d=(worn?info(it,1):modHinanden(it))+(!worn&&medPlus(it)?`<p class="ny">Brok kan flytte +${H.gear[slotFor(it)].up} over på den. Så er den bedre end det, du har på.</p>`:'')+`<div class="row act2">${worn?`<button class="btn alt" data-do="off">Tag af</button>`:`<button class="btn" data-do="wear" ${egen(it)?'':'disabled'}>${egen(it)?'Tag på':'Til en anden klasse'}</button>${smadrKnap(it)}`}${worn?laasKnap(it):''}</div>`;
  return`<section class="doll"><div class="slots">${g('h')}${g('m')}${g('w')}<img class="fig" src="${figure(H.cls)}" alt="">${g('a')}${g('g')}${g('b')}${g('r')}${g('r2')}<p class="sub">Taske ${iTasken()} af ${BAL.bag}<br>${matTal('guld',mynt('coins')+`<span>${fmt(H.gold)} guld</span>`)}${matTal('stoev',mynt('stoev')+`<span>${fmt(H.stoev||0)} jernstøv</span>`)}${fiskTekst()}</p></div></section><section class="bagg">${taskeFilter()}<div class="grid">${taF==='alt'?fiskPlads(fi)+stoevlePlads(st):''}${Array.from({length:Math.max(30,Math.ceil((V.length+1)/6)*6)-(taF==='alt'?(net().n?1:0)+(enStoevle()?1:0):0)},(_,n)=>{const i=V[n]??H.bag.length+n;return cell(H.bag[i],i,sel===i)}).join('')}</div><div class="row${smidt.length?' smr':''}">${smadrLinje()}<button class="btn alt" data-do="best" ${vis.some(i=>groen(i))?'':'disabled'}>Tag det bedste på</button><button class="btn alt" data-do="junk" ${vis.some(junk)?'':'disabled'}>Smadr det ringere<small>giver intet</small></button></div>${window.vaksRaekke?vaksRaekke():''}</section><section class="det">${d}</section>`;
}
const kd=(k,r)=>{const m=k.mul*(1+.16*(r-1));let s=k.d;if(k.mul)s+=` ${Math.round(m*100)} % af din skade${k.use==='spin'||k.use==='zone'?' flere gange i sekundet':''}.`;return s};
/* en evne, hvor man endnu ikke har valgt, hvordan den skal virke */
const unset=k=>k.valg&&(H.sk[k.id]||0)>=VALGRANG&&!valgt(k)&&!begge(k),todo=()=>evneFri()>0||skalVaelges().length>0;
/* alt det, der venter på et valg, som det, man trykker på (selSk): evner uden valgt udgave, en ny skikkelse, vejen og begge former. Kun det giver valgets tegn, både på portrættet, på fanen og på det selv */
const formVent=()=>!!H.formSe&&kan('form'),skalVaelges=()=>[...C.sk.filter(unset).map(k=>k.id),...(formVent()?['ult']:[]),...(vejMgl()?['v'+VEJT.vej]:[]),...(begMgl()?['v'+VEJT.begge[0]]:[])];
const vTegn=ja=>ja?`<i class="vtegn">${svg('valg')}</i>`:'';
/* linjen øverst, når der ikke er point: hvad der venter. Et tryk går derhen */
function ventLinje(){const L=skalVaelges(),k=L.length===1&&C.sk.find(s=>s.id===L[0]);if(!L.length)return'';
  return`<button class="vlin" data-sk="${L.find(x=>x!==selSk)||L[0]}">${vTegn(1)}<span>${L.length>1?`${L.length} valg venter. Tryk på det, der lyser`:k?`<span>Vælg en udgave:</span> <strong>${k.n}</strong>`:L[0]==='ult'?'Du har fået en ny skikkelse':L[0]==='v'+VEJT.vej?'Vælg din vej':'En evne kan få begge former'}</span></button>`}
/* over de to udgaver, når valget er låst ude i verden (valgFri i veje.js) */
const laasLinje=()=>`<p class="laasl">${svg('laas')}<span>Låst herude. Skift gratis i lejren.</span></p>`;
/* den evne, hvis valg står øverst på siden. Det bliver stående der, når man har valgt, så kortene ikke flytter sig under fingeren */
let valgOppe='';
/* den ultimative evne: sin egen, eller en af de skikkelser, man har fældet sig til */
let formSel=null;
/* øverst på en evnes side: klippet med navnet på */
const seKlip=(id,i)=>!!(window.KLIP&&KLIP.aaben&&KLIP.nu.id===id&&KLIP.nu.v===i);
const evneTop=(id,n,s='')=>window.KLIP?KLIP.html(id,[n,s]):`<h3>${n}</h3>${s?`<p class="sub">${s}</p>`:''}`;
function formDet(){const U=ULT[H.cls],k=formSel??(H.form||''),F=SKIKK[k],har=!F||harForm(k),x=F?(H.former||{})[k]||0:0,t=F?formTrin(k):0,next=FORMREG.trin[t+1];
  const row=['',...Object.keys(SKIKK)].map(q=>`<button data-form="${q}" class="${(H.form||'')===q?'on':''}${k===q?' sel':''}${q&&!harForm(q)?' laast':''}" aria-label="${q?SKIKK[q].n:U.n}"><img alt="" src="${portrait(q?SKIKK[q].fra[0]:H.cls)}"></button>`).join('');
  const V=!F&&H.lvl>=VEJT.ult&&vejAf(),gl=ULTGL[H.cls];return`${kan('form')?`<div class="former">${row}</div>`:''}${evneTop(F?'form:'+k:V?'ult:'+(H.vejU===0?'':V.id):'ult',(F?F.n:U.n)+(F&&har?` <small>trin ${t+1} af ${FORMREG.trin.length}</small>`:''))}<p>${F?F.d:U.d}</p>${V?`<div class="valg">${[V.ult,gl].map((u,i)=>`<button data-vejult="${i?0:1}" class="${(H.vejU===0)===!!i?'on':''}"><b>${u.n}</b><span>${u.d}</span></button>`).join('')}</div>`:''}${F?`<ul class="fev">${F.ev.map(e=>`<li><i>${KNAP.maleri(e,e.ic)[0]}</i><span><b>${e.n}</b> ${e.d}</span></li>`).join('')}</ul>`:''}
  ${F&&!har?`<p class="ny">Fæld ${F.fra[1]>1?F.fra[1]+' '+(FLERE[F.fra[0]]||FOES[F.fra[0]].n):FOES[F.fra[0]].n} for at få den${F.fra[1]>1?`: ${formTal(k)} af ${F.fra[1]}`:''}</p>`:''}<p class="sub">${H.lvl<U.lv?'Åbner på niveau '+U.lv:F?(har?`Varer ${Math.round(formTid(k))} sekunder og længere, når du dræber. Tryk igen for at slutte med et brag.${next?` Næste trin om ${next-x} drab.`:''}`:'Skikkelser tager den ultimative knaps plads, når du vælger dem.'):'Fyldes, når du slår, dræber og parerer'}</p>`}
const FLERE={wraith:'klagegenfærd',golem:'smeltegolemer'};
/* en gren af træet: evnerne i to baner (trae.js) og stregerne bag dem. En streg lyser, når evnen for enden er lært, og er tændt halvt, når den kan nås */
function gren(b,node){const L=C.sk.filter(s=>s.b===b),to=L.some(s=>s.t&&s.use)&&L.some(s=>s.t&&!s.use),x=s=>!to||!s.t?1:s.use?.5:1.5;
  const S1=L.map(s=>[s,traeOver(s)]).filter(q=>q[1]).sort((a,b)=>!!H.sk[a[0].id]-!!H.sk[b[0].id]).map(([s,o])=>`<path class="${H.sk[s.id]?'paa':H.sk[o.id]?'naar':''}" d="M${x(o)} ${o.t+.5}${x(o)===x(s)?'':`V${o.t+1.06}H${x(s)}`}V${s.t+.5}"/>`).join('');
  return`<div class="tgren${to?'':' en'}"><svg viewBox="0 0 2 4" preserveAspectRatio="none" aria-hidden="true">${S1}</svg>${L.map(s=>node(s).replace('<button ',`<button style="grid-area:${s.t+1}/${!to||!s.t?'1/auto/span 2':s.use?1:2}" `)).join('')}</div>`}
function treeTab(){if(formVent()&&selSk==='ult'){formSel=SKIKK[H.formSe]?H.formSe:null;H.formSe=0}   // siden åbner på den nye skikkelse, og så er den set
  const G2=GUARD[H.cls],U=ULT[H.cls],fast={guard:[G2,1,'Forsvar'],ult:[ultNu(),U.lv,formVent()?'Ny skikkelse':'Ultimativ']},fk=fast[selSk];
  const vs=/^v\d\d$/.test(selSk||''),b0=C.sk.find(s=>s.id===selSk)||C.sk.find(unset)||C.sk[0];if(!fk&&!vs)selSk=b0.id;const k=SK(b0.id),r=H.sk[k.id]||0,need=TIER[k.t],ok=H.lvl>=need,over=traeMangler(b0),tal=traeTal(k),dec=v=>String(v).replace('.',',');
  const node=k=>{const r=H.sk[k.id]||0,o=H.lvl>=TIER[k.t]&&!traeMangler(k);return`<button class="node${r?' has':''}${o?'':' off'}${selSk===k.id?' sel':''}${k.use?' act':''}${unset(k)?' vent':''}${kanLaeres(k)?' kan':''}${over&&over.id===k.id&&!fk&&!vs?' foer':''}" data-sk="${k.id}" aria-label="${k.n}">${KNAP.maleri(k,k.ic)[0]}<b>${r}/${RANK}</b>${vTegn(unset(k))}</button>`};
  const fnode=id=>{const[f,lv,t]=fast[id];return`<button class="node act${H.lvl>=lv?' has':' off'}${selSk===id?' sel':''}${id==='ult'&&formVent()?' vent':''}" data-sk="${id}" aria-label="${f.n}">${KNAP.maleri(id!=='ult'?'vaern_'+H.cls:f.form?'kn_'+f.ic:ultIkon(),f.ic)[0]}${id==='ult'&&!f.form?vejPynt('ult',vejNyt('ult')):''}${vTegn(id==='ult'&&formVent())}</button><small${id==='ult'&&formVent()?' class="ny"':''}>${t}</small>`};
  if(unset(b0))valgOppe=b0.id;else if(valgOppe!==b0.id)valgOppe='';const oppe=!fk&&!vs&&!!valgOppe,maa=valgFri(b0)&&(!begge(b0)||begFri(b0)),vOrd=r<VALGRANG?'':maa||begge(b0)&&begFri(b0)?`<p class="${unset(b0)?'ny':'sub'} vord">${unset(b0)?'Vælg én af de to. Siden kan du skifte i lejren.':G.area==='camp'?'Her i lejren kan du skifte gratis.':udgSkift()?'Her kan du skifte frit.':'Du kan skifte, til du lukker menuen.'}</p>`:laasLinje();
  const cards=b0.valg?`${vOrd}<div class="valg${unset(b0)?' vent':''}">${b0.valg.map((v,i)=>`<button data-valg="${i}" class="${valgt(b0)===v&&!begge(b0)?'on':r<VALGRANG||!maa?seKlip(b0.id,i)?'laas vis':'laas':''}"><b>${v.n}</b>${!maa&&r>=VALGRANG?`<i class="laast">${svg('laas')}</i>`:''}<span>${v.d}</span></button>`).join('')}${beggeKort(b0,r)}</div>${r<VALGRANG?`<p class="sub">Du kan vælge én af de to fra rang ${VALGRANG}. Tryk på dem for at se dem.</p>`:''}`:'';
  const kraft=id=>Object.keys(POWSK).filter(q=>POWSK[q]===id&&S.pw.has(q)).map(pw=>[pw,Object.values(H.gear).find(i=>i&&(i.pw===pw||i.pw2===pw))]).filter(q=>q[1]).map(([pw,i])=>`<p class="pw">${esc(i.n)}: ${POW[pw]}</p>`).join('');
  if(selSk==='v'+VEJT.vej)return vejSide();
  const fri=`<div class="row">${knapPladser()}</div>`;
  return`<section class="tree"><p class="pts${evneFri()?' paa':''}">${traeFuldt()?`<span>${H.sp?`Træet er fyldt. ${H.sp} point er gemt til vejens evne`:'Træet er fyldt. Nye evnepoint bliver til mesterpoint'}</span>${mestFri()&&!traeSidste()?'<button class="link" data-do="tilmest">Brug mesterpoint</button>':''}`:H.sp?`<b>${H.sp}</b><span>${H.sp>1?'evnepoint. Vælg evner, der lyser':'evnepoint. Vælg en evne, der lyser'}</span>`:skalVaelges().length?ventLinje():traekHint()?'<span>Træk en evne over på en af de tre knapper</span>':`<span>Ingen evnepoint lige nu${H.lvl<nivTop()?'. Du får ét på niveau '+(H.lvl+1):''}</span>`}${traeSidste()?'<button class="link" data-do="evnetilbage">Fortryd</button>':''}</p>${H.traeNy&&H.sp?`<p class="ny trny"><b>Evnerne bygger nu på hinanden</b> <span>${traeOrd(H.traeNy)}</span></p>`:''}<div class="cols">${C.br.map((n,b)=>`<div><h4>${n}</h4>${gren(b,node)}</div>`).join('')}<div class="fasts"><h4>Altid med</h4>${fnode('guard')}${fnode('ult')}${vejNode()}</div></div>${vejRaekke()}</section>
  <section class="det">${vs?vejDet()+fri:selSk==='ult'?formDet()+fri:fk?`${evneTop('guard',fk[0].n,`Ventetid ${dec(G2.cd)} sek.`)}<p>${fk[0].d}</p><p class="sub">Koster ikke mana. Ventetiden er kortere, når du parerer</p><p class="sub">${H.lvl<fk[1]?'Åbner på niveau '+fk[1]:'Har sin egen knap og skal ikke læres'}</p>${selSk==='guard'?kraft('vaern_'+H.cls):''}${fri}</section>`:`${evneTop(b0.id,`${k.n} <small>${r} af ${RANK}</small>`,k.use?`${k.cost} mana, ventetid ${dec(k.cd)} sek.`:'Virker altid')}${oppe?cards:''}<p>${kd(k,Math.max(1,r+(r?S.sk:0)))}</p>${tal.length?`<table class="klipt naest"><tr><th></th><th>Nu</th><th>Næste point</th></tr>${tal.map(q=>`<tr><td>${q[0]}</td><td>${q[1]}</td><td>${q[2]}</td></tr>`).join('')}</table>`:''}${over?'<p class="ny">Kræver mindst ét point i evnen lige ovenover.</p>':''}${oppe?'':cards}${kraft(b0.id)}
  ${!DB.trukket&&kanTraekkes(b0.id)&&!H.slots.includes(b0.id)?'<p class="ny">Træk den over på en af de tre knapper.</p>':''}<div class="row">${ok&&over?`<button class="btn alt" data-sk="${over.id}">Lær først ${over.n}</button>`:`<button class="btn" data-do="learn" ${kanLaeres(b0)?'':'disabled'}>${!ok?'Kræver niveau '+need:r>=RANK?'Fuldt lært':(r?'Forbedr':'Lær')+' for 1 point'}</button>`}${knapPladser()}</div><button class="link" data-do="respec">${nulstilPris()?`Nulstil alle evner for ${fmt(nulstilPris())} guld`:'Nulstil alle evner gratis'}</button></section>`}`;
}
/* Karakter: helten selv til venstre, og alle tal til højre. De tre, der betyder mest, står øverst */
const treTal=()=>[['Skade',fmt(S.dmg),'i hvert slag','skade','blade'],['Liv',fmt(S.hp),'så meget kan du tåle','liv','heart'],['Rustning',fmt(S.arm),`stopper ${Math.round(S.red*100)} % af skaden`,'rust','bash']];
const livOrd=t=>t==='Liv'&&SPROG!=='da'?`<span data-tr>${{en:'Life',de:'Leben',fr:'Vie',es:'Vida',pt:'Vida'}[SPROG]}</span>`:t;   // skjalden hedder også Liv, og hun skal ikke oversættes
function charTab(){
  const A={str:['Styrke','rustning'+(C.main==='str'?' og skade':'')],dex:['Behændighed','kritisk chance og fart'+(C.main==='dex'?', skade':'')],vit:['Udholdenhed','liv'],ene:['Energi','mana'+(C.main==='ene'?' og skade':'')]};
  const L=[['Skade i sekundet',fmt(dps())],['Mana',fmt(S.mp)],['Kritisk chance',Math.round(S.crit)+' %'],['Kritisk skade',Math.round(S.cdm)+' %'],['Angrebsfart','+'+Math.round(S.as)+' %'],['Fart','+'+Math.round(S.ms)+' %'],['Undvigelse',Math.round(S.dodge)+' %'],['Livsdræn',Math.round(S.leech)+' %'],['Flere fund','+'+Math.round(S.mf)+' %'],['Fældede fjender',fmt(H.kills)],['Dybeste etage',H.best||'ingen endnu']],top=H.lvl>=MEST.top;
  const egne=`<div class="attr">${H.selv?`<p class="pts${H.ap?' paa':''}">${H.ap?`<b>${H.ap}</b><span>${H.ap>1?'egenskabspoint':'egenskabspoint tilbage'}</span>`:'<span>Alle egenskabspoint er brugt</span>'}</p>`:''}${Object.entries(A).map(([k,a])=>`<div class="at"><b>${a[0]}</b><span>${a[1]}</span><em>${Math.round(S[k])}</em>${H.selv&&H.ap?`<button class="btn" data-at="${k}" aria-label="Mere ${a[0].toLowerCase()}">+</button>`:''}</div>`).join('')}<button class="tog${H.selv?' on':''}" data-do="selv" role="switch" aria-checked="${!!H.selv}">Fordel selv<i></i></button><p class="hint">${H.selv?'Du får 3 egenskabspoint pr. niveau':'Helten bliver stærkere af sig selv, hver gang du stiger i niveau.'}</p>${H.selv?'<div class="row"><button class="btn alt" data-do="omfordel">Tag alle point tilbage</button></div>':''}</div>`;
  return`<section class="khf"><img src="${figure(H.cls,720)}" alt=""></section><section class="kr"><header class="karh">${H.navn?`<h3 data-tr>${esc(H.navn)}</h3><span class="sub">${C.n}, niveau ${H.lvl}</span>`:`<h3>${C.n}, niveau ${H.lvl}</h3>`}<span class="sub">Sværhed: ${grad().n}</span>${H.titel?`<span class="sub">${H.titel}</span>`:''}</header>${top?`<div class="maal"><i style="width:${clamp(H.xp/naeste(),0,1)*100}%"></i><span>${Math.floor(H.xp/naeste()*100)} % af vejen til næste mesterpoint</span></div>`:`<div class="maal"><i style="width:${clamp(H.xp/naeste(),0,1)*100}%"></i><span>${H.lvl>=nivTop()?'Den næste erfaring venter i Den døde skov':`${Math.floor(H.xp/naeste()*100)} % af vejen til niveau ${H.lvl+1}`}</span></div>`}<div class="tre">${treTal().map(t=>`<div>${malet('me_'+t[3],t[4],'mi')}<h4>${livOrd(t[0])}</h4><b>${t[1]}</b><span>${t[2]}</span></div>`).join('')}</div>${H.selv?egne:''}<dl>${L.map(l=>`<dt>${l[0]}</dt><dd>${l[1]}</dd>`).join('')}</dl>${H.selv?'':egne}</section>`;
}
function optTab(){const o=DB.opt,r=(k,n)=>`<label>${n}<input type="range" min="0" max="1" step=".05" value="${o[k]}" data-opt="${k}" id="opt-${k}"></label>`,t=(k,n)=>`<button class="tog${o[k]?' on':''}" data-tog="${k}" role="switch" aria-checked="${!!o[k]}">${n}<i></i></button>`;
  const F={spil:()=>`${window.koebOpt?koebOpt():''}<button class="btn alt" data-fane="fri">Sidder du fast?</button><button class="btn alt" data-do="title">Til forsiden</button>${t('dogn','Lejren følger døgnet hos dig')}${window.extraOpt?window.extraOpt():''}<p class="hint">Spillet gemmer selv. Du kan stoppe når som helst.</p>${window.testKnap?testKnap():''}<button class="link om" data-fane="om">Om spillet</button>${UDGAVE?`<p class="hint">${udgTekst()}</p>`:''}`,om:()=>`<button class="link om" data-fane="spil">Tilbage</button><h3>Om spillet</h3><p class="hint">Heltene, deres våben, falken, bosserne og de fleste monstre, folk og ting i verden er lavet til spillet med Meshy, og stemmerne er lavet med ElevenLabs.</p><p class="hint">Lyde, musik, overflader, bevægelser, skrifter og kode fra andre står med navn i licenserne.</p><button class="link om" data-fane="lic">Læs alle licenser</button>${POLITIK?'<button class="link om" data-do="politik">Privatlivspolitik</button>':''}<button class="link om" data-do="tekstfejl">Meld en fejl i teksten</button><p class="hint" data-tr style="user-select:text;-webkit-user-select:text;margin-top:0">${FEJLTIL}</p>`,lic:()=>{licHent();return`<button class="link om" data-fane="om">Tilbage</button><h3>Licenser</h3><p class="hint lic" id="lic" data-tr></p>`},lyd:()=>`${r('vol','Effekter')}${r('music','Musik')}${r('omg','Omgivelser')}${r('tale','Stemmer')}${window.laesOpt?window.laesOpt():''}${t('mute','Slå al lyd fra')}`,fri:friSide,test:()=>`<button class="link om" data-fane="spil">Tilbage</button>${window.testOpt?testOpt():''}`,styring:()=>`${touch?'<button class="btn alt" data-do="styring">Tilpas knapper og joystick</button>':''}${window.styrOpt?styrOpt():''}<div class="seg" role="group" aria-label="Kortets størrelse"><span>Kortets størrelse</span>${Object.entries(KORTS.valg).map(([k,v])=>`<button data-korts="${k}" class="${kortValg()===k?'on':''}" aria-pressed="${kortValg()===k}">${v[0]}</button>`).join('')}</div><button class="tog${ruteTil()?' on':''}" data-korts="rute" role="switch" aria-checked="${ruteTil()}">Rute på kortet<i></i></button>${t('guide','Pil, der viser vej')}`,ctrl:()=>window.padSide?padSide():'',sprog:()=>sprogKnapper(),grafik:()=>`${sparValg()}${grafValg()}${r('lys','Lysstyrke')}${window.gfxOpt?window.gfxOpt():''}${t('numbers','Vis skadetal')}${t('shake','Rystelser')}`};return faner({om:'spil',lic:'spil',test:'spil',fri:'spil',ctrl:'styring'}[optFane]||optFane,[['spil','Spil'],['grafik','Grafik'],['styring','Styring'],['lyd','Lyd'],['sprog','Sprog']])+`<section class="opts ${optFane}">${F[optFane]()}</section>`}
/* Teksten i app/LICENSER.txt. I appen ligger den ved siden af spillets filer, og på linket er den lagt ind i kode.js (LICTEKST) */
async function licHent(){
  if(!window.LICTEKST)for(const u of['LICENSER.txt','app/LICENSER.txt'])try{const s=await fetch(u);if(s.ok){window.LICTEKST=await s.text();break}}catch(e){}
  await 0;const o=$('lic');if(o)o.textContent=window.LICTEKST||tr('Licenserne kunne ikke hentes. Prøv igen med net.')}
const back=()=>{SFX.ui();sel=null;closeAll()};
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b||b.closest('#hud')||b.closest('#title'))return;const d=b.dataset;audio();
  if(d.do==='close')return back();if(d.tab&&!d.koeb){SFX.ui();sel=null;return menu(d.tab)}
  if(window.uiHook&&window.uiHook(b,d))return;if(!b.closest('#menu'))return;
  if(d.tasf){SFX.ui();taF=d.tasf;best();return draw()}
  if(d.i==='fisk'||d.i==='stoevle'){SFX.ui();sel=sel===d.i?null:d.i;return draw()}
  if(d.i!==undefined){SFX.ui();const v=/^\d+$/.test(d.i)?+d.i:d.i,x=typeof v==='number'?H.bag[v]:H.gear[v];sel=x&&sel!==v?v:null;return draw()}
  if(d.saml3){const i=stenTryk(d.saml3);sel=i?H.bag.indexOf(i):null;persist();return draw()}
  if(d.gem){if(saetSten(sel,d.gem)!=='')return draw();sel=d.gem;SFX.forge();calc();persist();return draw()}
  if(d.sk){SFX.ui();selSk=d.sk;formSel=null;return draw()}if(d.valg!==undefined){if((H.sk[selSk]||0)<VALGRANG){SFX.ui();if(window.KLIP)KLIP.aabn(selSk,+d.valg);return draw()}   /* endnu ikke til at vælge: vis den i klippet */
    if(!udgVaelg(selSk,+d.valg)){SFX.ui();if(window.KLIP)KLIP.aabn(selSk,+d.valg);return draw()}   // låst: vis den i klippet
    SFX.lvl();persist();return draw()}if(d.slot!==undefined){const i=+d.slot;SFX.ui();if(!laegEvne(selSk,i)&&H.slots[i])selSk=H.slots[i];last={};return draw()}   // traek.js. Er det valgte ikke til en knap, viser trykket evnen, der ligger der
  if(d.form!==undefined){formSel=d.form;if(!d.form||harForm(d.form)){H.form=d.form||null;last={};persist();SFX.lvl()}else SFX.ui();return draw()}
  if(d.cam){DB.opt.cam=d.cam;SFX.ui();applyQ();persist();return draw()}if(d.korts){SFX.ui();if(d.korts==='rute')DB.opt.rute=!ruteTil();else DB.opt.kort=d.korts;kortUr=0;persist();if(G.p)minimap();return draw()}if(d.gfx){SFX.ui();if(d.gfx!==(autoG()?'auto':String(DB.opt.gfx))){grafVaelg(d.gfx);grafNy();persist()}return draw()}if(d.graf){DB.opt[d.graf]=!grafDel(d.graf);SFX.ui();applyQ();persist();return draw()}if(d.at){if(H.ap<1)return;H.at[d.at]++;H.ap--;SFX.ui();calc();persist();return draw()}if(d.tog){if(d.tog==='guide')DB.opt.rute=ruteTil();if(d.tog==='spar')SPAR.tryk();else DB.opt[d.tog]=!DB.opt[d.tog];if(d.tog==='vib')vib([40]);if(d.tog==='mute'&&DB.opt.mute&&window.laesStop){laesStop();FORTAEL.stop()}volume();persist();return draw()}
  const a=d.do;
  if(a==='maal')return maalStart();if(a==='styring'){SFX.ui();return STYR.aabn()}
  if(a==='wear'){wear(sel);best()}else if(a==='off'){const nej=gearAf(sel);if(nej)toast('',nej);else sel=null}
  else if(a==='laas')laasTryk(typeof sel==='string'?H.gear[sel]:H.bag[sel]);
  else if(a==='sell'){if(erLaast(H.bag[sel]))return;smid([H.bag[sel]])}else if(a==='junk')smid(H.bag.filter(i=>iFilter(i)&&junk(i)));
  else if(a==='hent'){if(fortryd(smidt.at(-1))){smidt.pop();SFX.item()}else toast('','Tasken er fuld');sel=null}
  else if(a==='best'){let n=0;for(let k=0;k<12;k++){const i=H.bag.findIndex(i=>iFilter(i)&&groen(i));if(i<0)break;wear(i);n++}sel=null;toast('',n?'Du har taget '+n+(n===1?' ting på':' ting på'):'Du har allerede det bedste på')}
  else if(a==='learn'){laerEvne(selSk||C.sk[0].id)}
  else if(a==='respec'){if(!nulstil())toast('','Du mangler guld');else selSk=C.sk.find(s=>s.use).id}
  else if(a==='tilmest'){tab='char';karFane='mest';SFX.ui()}
  else if(a==='evnetilbage'){const id=fortrydEvne();if(!id)return;selSk=id;last={};SFX.ui()}
  else if(a==='selv'||a==='omfordel'){if(a==='selv'){H.selv=H.selv?0:1;if(autoFordel())SFX.lvl();else SFX.ui()}else{fordelOm();SFX.ui()}calc();persist();return draw()}else if(a==='title'){persist();title();return}else return;
  calc();persist();if(!$('menu').hidden)draw();
});
let faneV=null;document.addEventListener('click',e=>{const b=e.target.closest('nav button,.faner button'),v=b&&!b.matches('.x')&&b.closest('.screen');faneV=v&&!v.hidden&&!b.classList.contains('on')?v:null},true);
document.addEventListener('click',()=>{const v=faneV;faneV=null;if(v&&!v.hidden)faneBlidt(v)});
document.addEventListener('input',e=>{const k=e.target.dataset&&e.target.dataset.opt;if(k){DB.opt[k]=+e.target.value;if(k==='lys')lysstyrke();else volume();persist()}});
const lysstyrke=()=>GFX.lys(.6+.8*(DB.opt.lys??.5));
function autoStat(){fordel();SFX.lvl()}
function wear(i,k=slotFor(H.bag[i])){if(gearPaa(i,k)==='')harPaa(k)}
function harPaa(k,i=H.gear[k]){SFX.laeg(i);calc();if(k==='w')GFX.drop(G.p);ev('wear')}
/* det, der er smadret, siden menuen blev åbnet. Hvert tryk kan fortrydes, det seneste først */
let smidt=[];
function smid(L){const r=smadrListe(L);if(r.n){smidt.push(r);SFX.smash('kasse')}best()}

/* ---------- Lejren: vejsten, købmand og smed ---------- */
/* way(), vejstenens kort, ligger i verdenskort.js */
const uiFoer=window.uiHook;window.uiHook=(b,d)=>{
  if(d.go){const[a,f]=d.go.split(',');closeAll();go(a,+f);return true}
  if(d.revne){closeAll();gaa({til:'revne',trin:+d.revne,lv:trinLv(+d.revne)});return true}
  if(d.rejs){closeAll();ankom=d.rejs==='camp'?null:'sten';go(d.rejs,0);return true}
  if(b.closest('#shop'))return butikTryk(b,d);
  if(b.closest('#smith'))return smedTryk(b,d);
  if(b.closest('#end')){if(d.do==='again'){closeAll();G.mode='play';igenGo()}else if(d.do==='camp'){closeAll();G.mode='play';go('camp',0)}return true}
  return window.moreHook&&window.moreHook(b,d)||(uiFoer?uiFoer(b,d):false)};
function interact(){if(samNu){samVidere();return true}const u=G.use;if(!u)return false;SFX.ui();if(u.way)way();else if(window.talkTo&&window.talkTo(u));else if(u.act==='shop')shop();else if(u.act==='smith')smith();return true}
function died(){if(window.faldVagt&&faldVagt())return;if(G.area==='bane'){const p=G.p;p.dead=0;p.hp=S.hp;p.mp=S.mp;G.foes=[];G.shots=[];G.zones=[];G.boss=null;toast('Du faldt','Du er på benene igen');music('kloster');return}G.mode='end';const lost=Math.round(H.gold*.1);H.gold-=lost;persist();const ved=igenFald();show('end');$('end').innerHTML=`<div class="panel"><h2>Du faldt</h2><p>${lost?`Dybet tog ${fmt(lost)} guld. `:''}Dit udstyr og dit niveau beholder du.</p>${ved?'<p class="ved">Prøver du igen, starter du lige uden for bossens rum.</p>':''}${doedKort()}<dl><dt>Sted</dt><dd>${esc(G.F.n)}</dd><dt>Niveau</dt><dd>${H.lvl}</dd><dt>Længste rus</dt><dd>x${G.combo.best}</dd></dl><div class="row"><button class="btn" data-do="again">Prøv igen</button><button class="btn alt" data-do="camp">Tilbage til lejren</button></div></div>`}

/* ---------- Styring ---------- */
/* pind: fingeren ligger der stadig (et vindue, en samtale eller et nyt sted), så helten løber videre uden at stoppe. Løftes den, siger pointerup og fingre() til */
function release(pind){pegOff();mem=[];for(const k in held)held[k]=0;if(pind!==1&&pind!==true)joySlip();mouse.on=0;document.querySelectorAll('.act.on').forEach(b=>b.classList.remove('on'))}
/* Evneknapper: et kort tryk slår til den nærmeste, hold nede for at blive ved, og træk for selv at sigte. Evnen kommer, når man slipper */
let peg=null;const pegOff=()=>{if(peg){clearTimeout(peg.w);peg=null}G.sigt=null};
function pegMove(e){if(!peg||e.pointerId!==peg.id)return;const dx=gx(e)-peg.x,dy=gy(e)-peg.y,d=Math.hypot(dx,dy)/UI;if(d<16&&!peg.on)return;
  if(!peg.on){peg.on=1;clearTimeout(peg.w);held[peg.k]=0;glem(peg.k)}G.sigt=d<12?null:{a:Math.atan2(dy*1.25-dx,dx+dy*1.25),f:clamp((d-12)/58,.1,1),k:G.p.form?{...G.p.form.F.ev[+peg.k[1]],use:'proj'}:SK(H.slots[+peg.k[1]])}}
function pegUp(e){if(peg&&e.pointerId===peg.id)pegBrug()}
/* fingeren er løftet, eller en anden finger har taget over: evnen bliver brugt, aldrig glemt */
function pegBrug(){const q=peg,g=G.sigt;pegOff();if(q.on)g?press(q.k,g):huskTryk(q.k);else if(!held[q.k])huskTryk(q.k)}
/* knappen siger nej: et kort blink, blåt når der mangler mana, ellers rødt. Kun gennemsigtigheden ændrer sig, så det koster ingenting */
nej=(k,mana)=>{if(G.klip)return;const p=PADS.find(q=>q[1]===k),b=p&&p[0];if(!b||!b.animate)return;let i=b.querySelector('.nejlys');if(!i){i=document.createElement('i');b.append(i)}i.className='nejlys'+(mana?' mana':'');
  for(const a of i.getAnimations())a.cancel();i.animate({opacity:[0,1,.25,.9,0]},{duration:360,easing:'ease-out'}).onfinish=()=>i.remove()};
/* en tom evneplads gør ingenting. Den må aldrig åbne et vindue, for så ryger man ud af kampen ved et fejltryk. I en skikkelse har alle tre knapper en evne */
const tomEvne=k=>/^s[0-2]$/.test(k)&&!(G.p&&G.p.form)&&!H.slots[+k[1]];
const PADS=[];
for(const[id,k]of[['bHit','hit'],['s0','s0'],['s1','s1'],['s2','s2'],['s3','s3'],['bDash','dash'],['bPot','pot'],['bGuard','guard']]){const b=$(id),one=/dash|pot|guard|s3/.test(k);PADS.push([b,k]);
  b.addEventListener('pointerdown',e=>{e.preventDefault();audio();try{b.setPointerCapture(e.pointerId)}catch(_){}if(tomEvne(k))return;b.classList.add('on');if(k==='hit'&&SPOL.knap(e.pointerId))return;
    if(/^s[0-2]/.test(k)&&!G.safe&&(G.p.form||canAim(SK(H.slots[+k[1]])))){if(peg)pegBrug();peg={k,id:e.pointerId,x:gx(e),y:gy(e),w:setTimeout(()=>{if(peg&&!peg.on)press(k)},170)};return}press(k)});
  if(/^s[0-2]/.test(k)){b.addEventListener('pointermove',pegMove);b.addEventListener('pointerup',pegUp);b.addEventListener('pointercancel',pegOff)}
  for(const n of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(n,()=>{b.classList.remove('on');if(!one)held[k]=0})}
$('port').onclick=()=>{audio();SFX.ui();menu(nyFane()||tab)};$('maal').onclick=()=>{audio();SFX.ui();if(!skiftFokus())menu('quest')};
/* spiller: der kan styres. Også i roen efter en afbrydelse (pause.js), så fingrene ligger klar, når det går i gang */
const spiller=()=>G.mode==='play'||PAUSE.til;
cv.addEventListener('pointerdown',e=>{if(!spiller())return;audio();if(e.pointerType==='mouse'){if(SPOL.har(e.pointerId))return;mouse.x=gx(e);mouse.y=gy(e);if(e.button===2){press('s0');return}if(G.use){const[x,y]=GFX.pick(gx(e),gy(e)),u=G.use.way?G.way:G.use;if(Math.hypot(x-u.x,y-u.y)<1.6&&SPOL.knap(e.pointerId,1))return}if(samlTryk(mouse.x,mouse.y))return;mouse.on=1}else{taleTryk={id:e.pointerId,x:gx(e),y:gy(e),t:e.timeStamp};if(joy.id===null||STYR.side(gx(e)))joyStart(e)}try{cv.setPointerCapture(e.pointerId)}catch(_){}});
/* Styrepinden må aldrig hænge: en ny finger på pindens side tager altid over, og en finger, der stadig ligger der efter en samtale eller et vindue, får pinden igen */
/* Ordene nederst ligger dér, hvor tommelen er. En finger går lige igennem dem til styrepinden, og kun et kort tryk, der bliver på stedet, springer til næste linje */
let taleTryk=null;const taleSe=e=>{const q=taleTryk;if(!q||q.id!==e.pointerId)return;taleTryk=null;const n=$('tale');if(e.type!=='pointerup'||G.mode!=='play'||e.timeStamp-q.t>220||Math.hypot(gx(e)-q.x,gy(e)-q.y)>8)return;const b=!n.hidden&&grect(n);if(b&&q.x>b.left&&q.x<b.right&&q.y>b.top&&q.y<b.bottom)n.click();else samlTryk(q.x,q.y)};
const joySlip=()=>{joy.id=null;joy.dx=joy.dy=0};
function joyStart(e){joy.id=joy.sidst=e.pointerId;joy.dx=joy.dy=0;const k=62*UI*STYR.pind().s;joy.x=clamp(gx(e),k,W-k);joy.y=clamp(gy(e),k,HT-k);jmove(e)}
function jmove(e){if(SPOL.holder(e))return;if(e.pointerType==='mouse'){mouse.x=gx(e);mouse.y=gy(e)}else if(joy.id===null&&e.buttons&&spiller()&&(e.pointerId===joy.sidst||STYR.side(gx(e)))){if(e.pointerId!==joy.sidst)return joyStart(e);joy.id=e.pointerId}if(e.pointerId!==joy.id)return;const r=STYR.pind().r,dx=(gx(e)-joy.x)/r,dy=(gy(e)-joy.y)/r,l=Math.hypot(dx,dy),m=Math.max(1,l);if(l>1.05){joy.x+=(dx-dx/l*1.05)*r;joy.y+=(dy-dy/l*1.05)*r}joy.dx=l<.14?0:dx/m;joy.dy=l<.14?0:dy/m} // midten følger tommelen, så en vending kun er en lille bevægelse
cv.addEventListener('pointermove',jmove);for(const n of['pointerup','pointercancel'])cv.addEventListener(n,e=>{taleSe(e);mouse.on=0;if(e.button===2)held.s0=0;if(e.pointerId===joy.id)joySlip();if(e.pointerId===joy.sidst)joy.sidst=null});
/* Telefonens egen liste over fingre er facit: ligger der ingen finger på banen eller på en knap, slippes den, også når beskeden om det løftede tryk er gået tabt */
function fingre(e){const t=[...e.touches];if(joy.id!==null&&!STYR.aaben&&!t.some(q=>q.target===cv))joySlip();
  for(const[b,k]of PADS)if(b.classList.contains('on')&&!t.some(q=>b.contains(q.target))){if(peg&&peg.k===k)e.type==='touchcancel'?pegOff():pegBrug();b.classList.remove('on');held[k]=0}}
for(const n of['touchstart','touchmove','touchend','touchcancel'])addEventListener(n,fingre,{capture:true,passive:true});
for(const n of['touchstart','touchmove','touchend'])document.addEventListener(n,e=>{if(e.target===cv||e.target.closest&&e.target.closest('.pad'))e.preventDefault()},{passive:false});
for(const n of['gesturestart','dblclick','contextmenu'])document.addEventListener(n,e=>e.preventDefault());
const KEY={' ':'hit',j:'hit',1:'s0',2:'s1',3:'s2',4:'s3',k:'s0',l:'s1',r:'s3',Shift:'dash',q:'pot',f:'guard'};
addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;const k=e.key.length===1?e.key.toLowerCase():e.key;
  if(k==='Escape'){const svar=dlgAsk&&!$('talk').hidden&&[...$('talk').querySelectorAll('[data-i]')].pop();if(svar)return svar.click();if(samNu)return closeAll();if(G.mode==='play')menu('opt');else if(G.mode==='pause')back();return}if(!spiller()||samNu&&k!==' '&&!/^(arrow|[wasd]$)/i.test(k))return;if(k==='i'||k==='b')return menu('gear');if(k==='t')return menu('tree');if(k==='c')return menu('char');if(k==='e'||k==='Enter'){if(!e.repeat&&SPOL.knap('t'+k,1))return}
  if(k===' '||k.startsWith('Arrow'))e.preventDefault();if(KEY[k]){if(KEY[k]==='hit'&&!e.repeat&&SPOL.knap('t'+k))return;if(!e.repeat)press(KEY[k]);else if(!/dash|pot|guard|s3/.test(KEY[k]))held[KEY[k]]=1}else held[k]=1});
addEventListener('keyup',e=>{const k=e.key.length===1?e.key.toLowerCase():e.key;held[KEY[k]||k]=0});
document.addEventListener('visibilitychange',()=>{if(document.hidden){release();PAUSE.stop();persist();LYDVAGT.skjul()}else LYDVAGT.vis()});for(const n of['pageshow','orientationchange'])addEventListener(n,release);addEventListener('pagehide',()=>persist());   // slås op hver gang: filer, der kommer efter, lægger sig uden om persist

/* ---------- Løkken ---------- */
let maxD=2;
/* Startskærmen (skue.js): én figur og et malet billede, så det må være skarpere end i spillet (d). Kan telefonen ikke følge med, bliver det som i spillet, til den starter igen */
const alene={til:0,d:3,snit:16.7,n:0,for_tung:0};
function aleneSkift(c){const v=c&&!alene.for_tung&&grafNiveau()>0?1:0;HELT3D.skarp(v?c:null);if(v===alene.til)return;alene.til=v;alene.n=0;alene.snit=16.7;if(W)size()}
function aleneTempo(raw){if(raw<=0||raw>=200)return;alene.snit+=(raw-alene.snit)*.06;if(++alene.n>90&&alene.snit>(sparNu()?42:30)){alene.for_tung=1;aleneSkift(null)}}
let TT=nytTempo(),skipT=0;const qNow=()=>TT.trin[TT.i][0],
  /* niveauet er skiftet (grafik.js): begynd på dets skarpeste trin */
  grafNy=()=>{const n=grafNiveau();TT=nytTempo(0,grafTrin(n,autoG()&&grafP));TT.niv=n;DB.tempo=0;applyQ()};
const CAM={naer:1.12,normal:.86,langt:.73};
function applyQ(){const n=grafNiveau();if(TT.niv!==n)return grafNy();lysstyrke();GFX.camera(CAM[DB.opt.cam]||1);const q=qNow();GFX.quality(q,grafDel('skygger')&&(q>0||n===0),grafDel('effekter'));maxD=TT.trin[TT.i][1];if(W)size()}
/* Mobilen spiller altid vandret: holdes den lodret, drejes hele siden 90 grader, og alle fingre regnes om */
let rot=false;const gx=e=>rot?e.clientY:e.clientX,gy=e=>rot?innerWidth-e.clientX:e.clientY;
function grect(el){const q=el.getBoundingClientRect();return rot?{left:q.top,top:innerWidth-q.right,right:q.bottom,bottom:innerWidth-q.left,width:q.height,height:q.width}:q}
function lay(){const w=innerWidth,h=innerHeight,b=document.body,d=document.documentElement.style;rot=touch&&h>w;W=rot?h:w;HT=rot?w:h;UI=clamp(Math.min(W,HT,W>HT?W*.565:1e4)/390,.8,1.45);
  /* STOR: på en tablet vises menuerne større, så de fylder skærmen, og teksten kan læses på samme afstand som på telefonen. De er sat op til en mindre skærm (W/STOR gange HT/STOR) og vist forstørret (.stor i style.css) */
  STOR=HT>520?clamp(Math.min(HT/560,W/820),1,1.45):1;d.setProperty('--z',STOR);d.setProperty('--vwz',W/100/STOR+'px');d.setProperty('--vhz',HT/100/STOR+'px');d.setProperty('--sz',UI/STOR);
  d.setProperty('--s',UI);d.setProperty('--ui',UI);d.setProperty('--vw',W/100+'px');d.setProperty('--vh',HT/100+'px');b.style.cssText=rot?`width:${W}px;height:${HT}px;inset:0 auto auto ${w}px;transform:rotate(90deg);transform-origin:0 0`:'width:auto;height:auto;inset:0;transform:none';
  for(const[k,v]of[['rot',rot],['port',HT>W],['w5',W<=560],['w6',W<=640],['w65',W<=700],['w7',W<=760],['h4',HT<=420],['h3',HT<=385],['stor',STOR>1]])b.classList.toggle(k,v);STYR.saet();kortUr=0}
let sc=null;
document.addEventListener('pointerdown',e=>{sc=null;if(!rot)return;const l=e.target.closest('label'),i=l&&l.querySelector('input[type=range]');if(i){sc={i,id:e.pointerId};slide(e);return}
  let n=e.target;while(n&&n!==document.body&&!(n.scrollHeight>n.clientHeight+1&&/auto|scroll/.test(getComputedStyle(n).overflowY)))n=n.parentElement;if(n&&n!==document.body)sc={n,id:e.pointerId,y:gy(e),y0:gy(e),t:e.timeStamp,v:0,go:0}});
function slide(e){const q=grect(sc.i);sc.i.value=clamp((gx(e)-q.left)/q.width,0,1);sc.i.dispatchEvent(new Event('input',{bubbles:true}))}
document.addEventListener('pointermove',e=>{if(!sc||e.pointerId!==sc.id)return;if(sc.i)return slide(e);const y=gy(e);if(!sc.go&&Math.abs(y-sc.y0)<7)return;if(!sc.go){sc.go=1;sc.y=y}const d=sc.y-y,t=Math.max(1,e.timeStamp-sc.t);sc.n.scrollTop+=d;sc.v=sc.v*.6+d/t*.4;sc.y=y;sc.t=e.timeStamp});
for(const n of['pointerup','pointercancel'])document.addEventListener(n,e=>{const s=sc;if(!s||e.pointerId!==s.id)return;if(s.i){s.i.dispatchEvent(new Event('change',{bubbles:true}));sc=null;return}if(!s.go){sc=null;return}s.end=e.timeStamp;let l=performance.now(),v=e.timeStamp-s.t>90?0:s.v;const f=t=>{if(sc!==s||Math.abs(v)<.02)return;s.n.scrollTop+=v*(t-l);v*=Math.pow(.996,t-l);l=t;requestAnimationFrame(f)};requestAnimationFrame(f)});
document.addEventListener('click',e=>{if(sc&&sc.go&&sc.end&&e.timeStamp-sc.end<350){e.stopPropagation();e.preventDefault()}},true);
document.addEventListener('touchmove',e=>{if(rot&&e.cancelable)e.preventDefault()},{passive:false});
lay();
function size(){if(skrivF)return;lay();DPR=Math.min(devicePixelRatio||1,2);cv.width=W*DPR;cv.height=HT*DPR;SPAR.tegn();GFX.size(W,HT,Math.min(devicePixelRatio||1,alene.til?Math.max(maxD,alene.d):maxD))}
let prev=0,manual=false,zm=1,bx=0,bz=0;
function tick(dt,dry){
  shake=Math.max(0,shake-dt*34);PAUSE.tik(dt);
  if(G.mode==='play'){if(stop>0)stop-=dt;else{const k=slo>0?.35:1;slo-=dt;update(dt*k)}if(G.mode==='play'||G.mode==='end')hud()}else if(G.mode!=='pause')G.t+=dt;
  if(window.FORUD&&FORUD.sort)return;   // man er lige gået et andet sted hen: billedet er mørkt, og resten laver FORUD.trin
  if(G.mode==='title'){if(G.p)SKUE.tegn(dt,FORS.side,dry);overlay();if(SKUE.klar&&!dry)FORUD.lejr();return}   // skue.js
  if(window.KLIP&&KLIP.tik(dt,dry))return;   // klippet på evnesiden tegner i stedet for verden bag menuen
  const o={shake:calm||!DB.opt.shake?0:shake,dry};if(G.p){const b=G.boss,z=G.kz,on=z?!z.doed||G.t-z.doed<4:b&&b.awake&&b.hp>0&&dist(b,G.p)<12,c=z?{x:KZK+2,y:KZK+2}:b,k=1-Math.exp(-dt*2.2),m=z?.56:.42,dx=on?(c.x-G.p.x)*m:0,dy=on?(c.y-G.p.y)*m:0;zm+=((on?z?.68:.8:1)-zm)*k;const u=samNu&&samNu.u,q=u?Math.min(1,k*2.2):k;if(u){zm+=(1.22-zm)*q;bx+=((u.x-G.p.x)/2+.95-bx)*q;bz+=((u.y-G.p.y)/2+.95-bz)*q}else{bx+=(dx-bx)*k;bz+=(dy-bz)*k}const f=G.focus||G.p;o.zoom=zm*(window.slagZoom&&G.mode==='play'?slagZoom(dt):1);o.fx=f.x+bx;o.fz=f.y+bz}
  if(G.p&&!SPAR.stille(dt)){GFX.frame(G,G.mode==='pause'?0:dt,o);overlay()}
}
/* Måleren: "58 fps", lille og svag i hjørnet under pinden, og kun mens der spilles. Den hedder det samme på alle sprog. Kun til test: hop.js har kontakten og bestemmer, om den må ses (testMaaler) */
const mt0={n:0,t:0};
function meter(raw){const el=$('fps'),on=!!DB.opt.fps&&G.mode==='play'&&!!window.testMaaler&&testMaaler();if(el.hidden===on)el.hidden=!on;if(!on){mt0.n=mt0.t=0;return}if(raw>1000)return;mt0.n++;mt0.t+=raw;if(mt0.t<500)return;
  el.textContent=Math.round(mt0.n*1000/mt0.t)+' fps';mt0.n=mt0.t=0}
/* En fejl i ét billede må aldrig fryse spillet: det næste billede tegnes alligevel. Går det galt i halvandet sekund i træk, gemmes helten, og man vågner i lejren */
let fejlRad=0,fejlSidst='';function loopFejl(e){const m=String(e&&e.message);if(m!==fejlSidst){fejlSidst=m;console.error(e)}if(++fejlRad!==90||!G.p||G.mode==='title')return;try{closeAll();persist();G.p=null;G.mode='load';go('camp',0)}catch(e){location.reload()}}
function loop(n){if(manual)return;if(window.FORUD&&FORUD.sort&&FORUD.trin()){prev=n;requestAnimationFrame(loop);return}   // mørkt mellem to steder (forud.js)
  if(sparNu()&&n-prev<SPARR.ms){requestAnimationFrame(loop);return}const raw=n-prev,dt=Math.min(.05,raw/1000||0);prev=n;try{tick(dt);fejlRad=0}catch(e){loopFejl(e)}meter(raw);SPAR.tik(raw);
  if(SPAR.hviler){setTimeout(()=>requestAnimationFrame(loop),SPARR.hvilMs);return}   // de langsomme billeder i hvilen siger intet om, hvad telefonen kan
  maalTik(raw);if(alene.til){if(!document.hidden)aleneTempo(raw)}else if(!document.hidden&&!(window.KLIP&&KLIP.aaben)){grafTik(TT,raw);if(tempo(TT,raw,!maalNu&&!(G.foes||[]).some(e=>e.awake&&dist(e,G.p)<16),sparNu())){DB.tempo=TT.i;applyQ()}}
  requestAnimationFrame(loop)}
const heltNu=()=>G.mode==='title'||!H?pickC:H.cls;
const tegnHelt=()=>{last={};if(G.p)GFX.drop(G.p);if(G.mode!=='title'&&!$('menu').hidden)draw()};
/* en ny figur er hentet: tegn dem, der bruger den */
const tegnMonstre=n=>{last={};for(const e of[...G.foes||[],...G.allies||[],...G.corpses||[],...G.npcs||[],...G.hoens||[],...G.p&&G.p.form?[G.p.form.e]:[]])if(!n||M3.TIL[M3.slags(e)]===n)GFX.drop(e);if(!$('menu').hidden&&(!n||!M3.venter))draw()};
/* monstrenes 3D-figurer hentes efter hånden, som områderne har brug for dem */
const hentMonstre=()=>{const L=new Set(['skel']);for(const e of[...G.foes||[],...G.allies||[],...G.npcs||[],...G.hoens||[]])L.add(M3.slags(e));if(window.FORUD&&G.mode!=='title')for(const k of FORUD.ekstra())L.add(k);if(H&&H.form&&SKIKK[H.form])L.add(SKIKK[H.form].look);M3.omraade(L)};
M3.naar=tegnMonstre;
HOOK.push(t=>{if(t==='build'||t==='enter'&&G.retur)hentMonstre()});
/* tingene i verden er kommet: tegn området igen */
VERDEN3D.naar=()=>GFX.igen();
TING.naar=()=>{if(!G.g||G.mode!=='play')return;for(const q of[...G.chests,...G.things||[],...G.gates||[],...G.omg?G.omg.vaelt:[]])GFX.drop(q);if(!G.fresh)G.fresh=2};
/* den valgte helts figur. Går det galt, prøves der igen */
function hentHelt(){const c=heltNu();if(HELT3D.klar(c))return;HELT3D.hent(c).then(()=>c===heltNu()&&tegnHelt(),()=>setTimeout(hentHelt,8000))}
/* mens forsiden er fremme, hentes alle helte en ad gangen med deres våben, så de står klar, når man vælger */
async function hentAlleHelte(){for(const c in CLS){if(G.mode!=='title')return;await HELT3D.hent(c).catch(()=>0);const h=helteListe().map(q=>q.h).find(h=>h.cls===c);VAABEN.hent(VAABEN.fil(LOOK.vaaben(c,h)))}}
const hentAnsigter=()=>{const i=new Image();i.onload=()=>{ansigtArk=i;last={};if(!$('menu').hidden)draw()};i.onerror=()=>setTimeout(hentAnsigter,15000);i.src='ansigter.webp'};
async function boot(){if(window.MANGLER)return;STUDIE.begynd();load();if(window.appSend)audio();await sprogStart(sprogFoerst());$('loadT').textContent='Tænder faklerne';const bar=$('loadB');bar.style.width='30%';SKUE.hent(sidsteKlasse()||'weaver').catch(()=>{});await GFX.init($('gl'));bar.style.width='80%';{const n=grafNiveau(),L=grafTrin(n);TT=nytTempo(clamp(DB.tempo|0,0,L.length-1),L);TT.niv=n}size();applyQ();addEventListener('resize',size);if(window.onBoot)await window.onBoot();if(window.MANGLER)return;title();bar.style.width='100%';tick(1/60);await STUDIE.intro();$('load').hidden=true;requestAnimationFrame(loop);hentHelt();hentMonstre();hentAlleHelte();hentAnsigter();if(window.syncCloud)syncCloud().catch(e=>console.warn('sky',e&&e.message))}
boot().catch(e=>{$('loadT').textContent='Spillet kunne ikke starte 3D-grafikken på denne enhed.';console.error(e)});
window.gfxOpt=()=>`<div class="seg" role="group" aria-label="Kamera"><span>Kamera</span>${[['naer','Tæt'],['normal','Normal'],['langt','Langt']].map(([k,n])=>`<button data-cam="${k}" class="${(DB.opt.cam||'normal')===k?'on':''}">${n}</button>`).join('')}</div>`;
window.askedyb={get G(){return G},get H(){return H},get S(){return S},get C(){return C},DB,held,joy,tick:(...a)=>tick(...a),go:(...a)=>go(...a),wear,better,autoStat,useSkill,manual(v){manual=v},get haand(){return manual}};
