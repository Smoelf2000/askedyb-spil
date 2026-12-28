/* Askedyb: korte råd første gang og en hjælpeside. */
const TIPS=[
  {id:'gaa',t:()=>touch?'Træk her for at gå':'Gå med W A S D, eller hold musen nede',at:'joy',when:()=>G.t>.8,done:()=>tipD>2.2,ev:'move'},
  {id:'slaa',t:()=>touch?'Hold knappen nede for at slå':'Hold mellemrum nede for at slå',at:'bHit',when:()=>foesNear(6)||G.area==='start'&&G.omg.vaelt.some(o=>!o.f&&dist(o,G.p)<2.6),ev:'hit',n:3},
  {id:'evne',t:()=>G.area==='start'?'Brug din evne, når der er mange':/^(spin|nova)$/.test((SK(H.slots[0])||{}).use)?'Din evne rammer alle omkring dig. Den koster mana, det lilla':'Din evne slår hårdere end et slag. Den koster mana, det lilla',at:'s0',when:()=>foesNear(4)&&H.slots[0]&&(!iStart()||G.st&&G.st.flok.some(e=>e.awake&&e.hp>0)),ev:'skill'},
  {id:'sigt',t:()=>'Træk i en evneknap for selv at sigte. Evnen kommer, når du slipper',at:()=>'s'+[0,1,2].find(i=>H.slots[i]&&canAim(SK(H.slots[i]))),when:()=>touch&&H.kills>12&&foesNear(8)&&H.slots.some(i=>i&&canAim(SK(i))),ev:'skill',time:7},
  {id:'rul',t:()=>iStart()?'Rul væk fra ringen':'Rul væk, når gulvet bliver rødt, eller en fjende løfter armen',at:'bDash',when:()=>kan('rul')&&(iStart()?!!G.st&&!!G.st.langsom&&G.st.vogter.hp>0:G.foes.some(e=>e.hp>0&&e.wind>0&&(e.tele||e.T.heavy)&&dist(e,G.p)<4)||G.zones.some(z=>!z.own&&dist(z,G.p)<(z.r||1)+1)),ev:'dash',kort:5},
  {id:'parade',t:()=>'Slå med den blå knap nederst, lige før fjenden rammer. Så vakler den',at:'bGuard',when:()=>H.kills>5&&kan('parade')&&G.foes.some(e=>e.hp>0&&e.awake&&!e.T.range&&dist(e,G.p)<3),ev:'guard'},
  {id:'ult',t:()=>'Din ultimative evne er fyldt op. Brug den, når der er mange',at:'s3',when:()=>H.ult>=100&&kan('ult')&&H.lvl>=ULT[H.cls].lv&&foesNear(6),ev:'ult'},
  {id:'krukke',t:()=>'Krukker, kasser og tønder kan smadres. Nogle gange ligger der lidt i dem',at:'hero',when:()=>seenTips().gaa&&!foesNear(7)&&!H.smashed&&nearPot(4),ev:'smash',time:7},
  {id:'drik',t:()=>'Du bløder. Drik en eliksir',at:'bPot',when:()=>G.p.hp<S.hp*.55&&H.pots>0,ev:'potion'},
  {id:'dobdrik',t:()=>'Tryk to gange hurtigt her for at drikke uden at slippe slaget',at:'joy',when:()=>touch&&DB.opt.dobtryk!==false&&seenTips().drik&&G.p.hp<S.hp*.55&&H.pots>0,ev:'potion',time:7},
  {id:'pil',t:()=>'Pilen på gulvet viser vejen, når der er roligt',at:'hero',when:()=>!foesNear(9)&&gd.p!==null&&H.kills>2,time:4},
  {id:'point',t:()=>'Du er steget et niveau. Tryk på dit billede, og vælg en evne',at:'port',when:()=>!foesNear(8)&&H.sp>0&&kan('evner'),ev:'open'},
  {id:'valg',t:()=>'En af dine evner kan nu virke på to måder. Tryk på dit billede, og vælg',at:'port',when:()=>!foesNear(8)&&C.sk.some(unset),ev:'open'},
  {id:'vejvalg',t:()=>H.vej||!vejeFor().length?'En af dine evner kan få begge sine former på én gang. Tryk på dit billede, og vælg den':'Du er klar til at vælge din vej. Tryk på dit billede, og se de to veje',at:'port',when:()=>!foesNear(8)&&vejTodo(),ev:'open'},
  {id:'ladning',t:()=>'Slå til tønder, der gløder. De ruller mod fjenden og springer i luften',at:'hero',when:()=>foesNear(8)&&G.pots.some(o=>!o.gone&&ladet(o)&&dist(o,G.p)<4),ev:'ladning',time:7},
  {id:'vaelt',t:()=>'Revnede søjler og mure vælter ned over fjenderne, når du slår til dem',at:'hero',when:()=>foesNear(8)&&G.omg.vaelt.some(o=>!o.f&&dist(o,G.p)<3.5),ev:'vælter',time:7},
  {id:'bro',t:()=>'Den blå bro falder, når du er kommet over og fjenderne følger efter',at:'hero',when:()=>G.omg.broer.some(b=>paaBro(b,G.p,2)),time:6},
  {id:'faelde',t:()=>'Fælder rammer alle. Lok fjenderne ind i dem',at:'hero',when:()=>G.omg.faelder.some(f=>dist(f,G.p)<3.5),time:5},
  {id:'kant',t:()=>'Tunge slag kan skubbe fjender ud over kanten',at:'hero',when:()=>H.kills>30&&G.foes.some(e=>e.awake&&!e.T.fly&&dist(e,G.p)<3&&[[1,0],[-1,0],[0,1],[0,-1]].some(([i,j])=>at(e.x+i,e.y+j)===0)),time:6},
  {id:'alter',t:()=>'Løb hen til kister og lysende altre for at bruge dem',at:'hero',when:()=>!foesNear(7)&&[...G.chests.filter(c=>!c.open),...G.shrines.filter(s=>!s.used)].some(c=>dist(c,G.p)<5),time:4},
  {id:'port',t:()=>'Lyset fører ned til næste etage. Gå ind i det, når du er klar',at:'hero',when:()=>G.exit&&!(G.exit.wait>0)&&dist(G.exit,G.p)<5&&!foesNear(7),time:4},
  {id:'lejr',t:()=>'Her er du i sikkerhed. Tal med folk på den store knap, og tag vejstenen ned igen',at:'bHit',when:()=>G.safe&&G.t>1,time:6}];
/* de her er der brug for lige nu. Resten venter, til skærmen er stille, så en ny helt læser én ting ad gangen */
const TIPNU=/^(gaa|slaa|evne|rul|drik)$/,TIPR={luft:5,hvil:45,nyt:2.5};let tipUr=0,tipHvil={};
/* i stormen kun det, hånden skal bruge. I sandet også at rulle og drikke */
const tipSted=q=>G.area!=='start'||(iStorm()?!(G.magt&&G.magt.fald)&&/^(gaa|slaa|evne)$/.test(q.id):TIPNU.test(q.id));
const tipKlar=q=>!(tipHvil[q.id]>tipUr)&&tipSted(q)&&(TIPNU.test(q.id)||!nyHelt()||G.t-tipT>TIPR.luft&&skaermRo(/^(point|valg)$/.test(q.id)));   // det første point venter ikke på, at nogen har talt ud
let tip=null,tipT=0,tipN=0,tipD=0,tipP=null;const seenTips=()=>DB.tips||(DB.tips={});
const foesNear=d=>G.foes.some(e=>e.hp>0&&e.awake&&dist(e,G.p)<d);
function endTip(ok){if(!tip)return;if(ok)seenTips()[tip.id]=1;tip=null;tipT=G.t;$('tip').hidden=true;$('ringTip').hidden=true}
function placeTip(){ // rådet er en linje i siden, og en ring peger på knappen
  const b=$('tip'),r=$('ringTip'),to=typeof tip.at==='function'?tip.at():tip.at;b.hidden=false;b.textContent=tip.t();
  if(to==='hero'){r.hidden=true;return}let x,y,s;
  if(to==='joy'){const q=STYR.pind();x=q.x;y=q.y;s=128*UI*q.s}else{const q=grect($(to));x=q.left+q.width/2;y=q.top+q.height/2;s=q.width+14}
  r.hidden=false;r.style.cssText=`left:${x-s/2}px;top:${y-s/2}px;width:${s}px;height:${s}px`}
HOOK.push((t,d)=>{if(!H||!G.p)return;
  if(t==='tick'){tipUr+=d;if(tipP)tipD+=dist(tipP,G.p);tipP={x:G.p.x,y:G.p.y};if(DB.tips&&DB.tips.off)return;
    if(tip){tipN2+=d;if(tip.id==='rul'&&iStart()&&G.st&&G.st.vogter&&G.st.vogter.hp<=0)endTip(0);else if(tip.done&&tip.done()||tip.time&&tipN2>tip.time)endTip(1);else if(tip&&tipN2>(iStart()?14:tip.kort||14)){tipHvil[tip.id]=tipUr+TIPR.hvil;endTip(0)}/* et råd, man ikke følger, plager ikke */}
    else if(G.t-tipT>1.2||tipT>G.t){tipT=Math.min(tipT,G.t);const s=seenTips(),n=G.foes.some(e=>e.boss&&e.awake)?null:TIPS.find(q=>!s[q.id]&&tipKlar(q)&&q.when());if(n){tip=n;tipN=0;tipN2=0;if(n.id==='gaa')tipD=0;placeTip()}}return}
  if(t==='die')endTip(0);
  if(t==='build'){tipP=null;endTip(0);tipT=nyHelt()?G.t-TIPR.luft+TIPR.nyt:-9}
  if(tip&&(t===tip.ev||tip.ev==='hit'&&(t==='comboHit'||t==='vælter'))){if(++tipN>=(tip.n||1))endTip(1)}});
let tipN2=0;
const menuT=menu;menu=(t,tilbage)=>{if(tip&&tip.ev==='open')endTip(1);menuT(t,tilbage)};
/* hjælp i menuen */
window.extraOpt=()=>`${H.aab?'<button class="btn alt" data-do="aabnalt">Åbn alt nu</button>':''}${G.safe?'<button class="btn alt" data-do="bane">Prøvebanen</button>':''}<button class="tog${DB.tips&&DB.tips.off?'':' on'}" data-do="raad" role="switch" aria-checked="${!(DB.tips&&DB.tips.off)}">Råd undervejs<i></i></button>`;
window.styrOpt=()=>'<button class="btn alt" data-do="help">Hjælp til styringen</button>'+(touch?`<button class="tog${DB.opt.dobtryk===false?'':' on'}" data-tog="dobtryk" role="switch" aria-checked="${DB.opt.dobtryk!==false}">Dobbelttryk drikker en eliksir<i></i></button><p class="hint">Tryk to gange hurtigt i den side, hvor du styrer. Det virker, når du mangler liv eller mana.</p>`:'');
function help(){const k=touch?[[STYR.venstre()?'Højre tommel':'Venstre tommel','Træk for at løbe. Et lille træk får dig til at gå'],['Stor knap','Hold nede for at slå, eller tal med folk'],['Tre små knapper','Dine evner. Tryk for at ramme den nærmeste, eller træk i knappen for selv at sigte'],['Knap med en ring','Ultimativ evne. Fyldes, når du slår og dræber'],['Støvle','Rul væk. Du kan ikke rammes imens'],['Skjold',GUARD[H.cls].n+'. Tryk lige før et slag, så vakler fjenden'],['Flaske','Drik en eliksir'],...DB.opt.dobtryk===false?[]:[['Dobbelttryk','Tryk to gange hurtigt, hvor du styrer, for at drikke en eliksir']]]:[['W A S D','Gå'],['Mellemrum','Slå, eller tal med folk'],['1 til 3','Dine evner'],['4 eller R','Ultimativ evne. Fyldes, når du slår og dræber'],['Shift','Rul væk. Du kan ikke rammes imens'],['F',GUARD[H.cls].n+'. Tryk lige før et slag, så vakler fjenden'],['Q','Drik en eliksir'],['I og T','Taske og evner']];
  const fra=!$('menu').hidden,til=()=>{if(fra)menu('opt',1)};   // åbnet fra menuen: tilbage til samme sted i den
  show('talk');dlgAsk=fra?1:0;$('talk').classList.add('ask');$('talk').innerHTML=`<div class="panel dlg"><h2>Sådan spiller du</h2><dl class="help">${[...k,['Rødt på gulvet','Flyt dig, før cirklen er fuld'],['Kors og krone','Fjender med kors hjælper de andre. Krone er en leder'],['Lyssøjler','Bytte. Gul er sjælden, grøn er sæt, orange er unik'],['Pil på gulvet','Viser vejen til opgaven eller lysporten'],['Dybderus','Slå uden pause, så slår du hårdere'],['Glødende ting','Tønder, revnede søjler og mure kan bruges mod fjenderne'],['Kanten','Tunge slag sender fjender i dybet']].map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl><div class="row"><button class="btn" data-i="0">Tilbage</button><button class="btn alt" data-i="1">Vis rådene igen</button></div></div>`;dlgO=[['',til],['',()=>{DB.tips={};persist();til();toast('','Rådene kommer igen undervejs')}]]}
const more1=window.moreHook;window.moreHook=(b,d)=>{if(d.do==='bane'){closeAll();G.mode='play';go('bane',0);return true}if(d.do==='help'){help();return true}if(d.do==='raad'){const s=seenTips();s.off=s.off?0:1;endTip(0);SFX.ui();persist();draw();return true}return more1?more1(b,d):false};
