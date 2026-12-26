/* Askedyb: korte råd første gang, hurtigt skift af udstyr og en hjælpeside. */
const TIPS=[
  {id:'gaa',t:()=>touch?'Træk her for at gå':'Gå med W A S D, eller hold musen nede',at:'joy',when:()=>G.t>.8,done:()=>tipD>2.2,ev:'move'},
  {id:'slaa',t:()=>touch?'Hold knappen nede for at slå':'Hold mellemrum nede for at slå',at:'bHit',when:()=>foesNear(6)||G.area==='start'&&G.omg.vaelt.some(o=>!o.f&&dist(o,G.p)<2.6),ev:'hit',n:3},
  {id:'evne',t:()=>iStart()?'Brug din evne, når der er mange':'Din evne rammer alle omkring dig. Den koster mana, det lilla',at:'s0',when:()=>foesNear(4)&&H.slots[0]&&(!iStart()||G.st&&G.st.flok.some(e=>e.awake&&e.hp>0)),ev:'skill'},
  {id:'sigt',t:()=>'Træk i en evneknap for selv at sigte. Evnen kommer, når du slipper',at:()=>'s'+[0,1,2].find(i=>H.slots[i]&&canAim(SK(H.slots[i]))),when:()=>touch&&H.kills>12&&foesNear(8)&&H.slots.some(i=>i&&canAim(SK(i))),ev:'skill',time:7},
  {id:'rul',t:()=>iStart()?'Rul væk fra ringen':'Rul væk, når gulvet bliver rødt, eller en fjende løfter armen',at:'bDash',when:()=>kan('rul')&&(iStart()?!!G.st&&!!G.st.langsom&&G.st.vogter.hp>0:foesNear(4)),ev:'dash'},
  {id:'parade',t:()=>'Slå med den blå knap nederst, lige før fjenden rammer. Så vakler den',at:'bGuard',when:()=>H.kills>5&&kan('parade')&&G.foes.some(e=>e.hp>0&&e.awake&&!e.T.range&&dist(e,G.p)<3),ev:'guard'},
  {id:'ult',t:()=>'Din ultimative evne er fyldt op. Brug den, når der er mange',at:'s3',when:()=>H.ult>=100&&kan('ult')&&H.lvl>=ULT[H.cls].lv&&foesNear(6),ev:'ult'},
  {id:'krukke',t:()=>'Krukker, kasser og tønder kan smadres. Nogle gange ligger der lidt i dem',at:'hero',when:()=>seenTips().gaa&&!foesNear(7)&&!H.smashed&&nearPot(4),ev:'smash',time:7},
  {id:'drik',t:()=>'Du bløder. Drik en eliksir',at:'bPot',when:()=>G.p.hp<S.hp*.55&&H.pots>0,ev:'potion'},
  {id:'pil',t:()=>'Pilen på gulvet viser vejen, når der er roligt',at:'hero',when:()=>!foesNear(9)&&gd.p!==null&&H.kills>2,time:4},
  {id:'taske',t:()=>'Du har fundet noget bedre. Tryk på dit billede for at tage det på',at:'port',when:()=>!foesNear(8)&&H.bag.some(better),ev:'open'},
  {id:'point',t:()=>'Du er steget et niveau. Tryk på dit billede, og vælg en evne',at:'port',when:()=>!foesNear(8)&&H.sp>0&&kan('evner')&&$('quick').hidden,ev:'open'},
  {id:'valg',t:()=>'En af dine evner kan nu virke på to måder. Tryk på dit billede, og vælg',at:'port',when:()=>!foesNear(8)&&C.sk.some(unset),ev:'open'},
  {id:'ladning',t:()=>'Slå til tønder, der gløder. De ruller mod fjenden og springer i luften',at:'hero',when:()=>foesNear(8)&&G.pots.some(o=>!o.gone&&ladet(o)&&dist(o,G.p)<4),ev:'ladning',time:7},
  {id:'vaelt',t:()=>'Revnede søjler og mure vælter ned over fjenderne, når du slår til dem',at:'hero',when:()=>foesNear(8)&&G.omg.vaelt.some(o=>!o.f&&dist(o,G.p)<3.5),ev:'vælter',time:7},
  {id:'bro',t:()=>'Den blå bro falder, når du er kommet over og fjenderne følger efter',at:'hero',when:()=>G.omg.broer.some(b=>paaBro(b,G.p,2)),time:6},
  {id:'faelde',t:()=>'Fælder rammer alle. Lok fjenderne ind i dem',at:'hero',when:()=>G.omg.faelder.some(f=>dist(f,G.p)<3.5),time:5},
  {id:'kant',t:()=>'Tunge slag kan skubbe fjender ud over kanten',at:'hero',when:()=>H.kills>30&&G.foes.some(e=>e.awake&&!e.T.fly&&dist(e,G.p)<3&&[[1,0],[-1,0],[0,1],[0,-1]].some(([i,j])=>at(e.x+i,e.y+j)===0)),time:6},
  {id:'alter',t:()=>'Løb hen til kister og lysende altre for at bruge dem',at:'hero',when:()=>!foesNear(7)&&[...G.chests.filter(c=>!c.open),...G.shrines.filter(s=>!s.used)].some(c=>dist(c,G.p)<5),time:4},
  {id:'port',t:()=>'Lyset fører ned til næste etage. Gå ind i det, når du er klar',at:'hero',when:()=>G.exit&&!(G.exit.wait>0)&&dist(G.exit,G.p)<5&&!foesNear(7),time:4},
  {id:'lejr',t:()=>'Her er du i sikkerhed. Tal med folk på den store knap, og tag vejstenen ned igen',at:'bHit',when:()=>G.safe&&G.t>1,time:6}];
let tip=null,tipT=0,tipN=0,tipD=0,tipP=null;const seenTips=()=>DB.tips||(DB.tips={});
const foesNear=d=>G.foes.some(e=>e.hp>0&&e.awake&&dist(e,G.p)<d);
function endTip(ok){if(!tip)return;if(ok)seenTips()[tip.id]=1;tip=null;tipT=G.t;$('tip').hidden=true;$('ringTip').hidden=true}
function placeTip(){ // rådet er en linje i siden, og en ring peger på knappen
  const b=$('tip'),r=$('ringTip'),to=typeof tip.at==='function'?tip.at():tip.at;b.hidden=false;b.textContent=tip.t();
  if(to==='hero'){r.hidden=true;return}let x,y,s;
  if(to==='joy'){x=92*UI;y=HT-90*UI;s=128*UI}else{const q=grect($(to));x=q.left+q.width/2;y=q.top+q.height/2;s=q.width+14}
  r.hidden=false;r.style.cssText=`left:${x-s/2}px;top:${y-s/2}px;width:${s}px;height:${s}px`}
HOOK.push((t,d)=>{if(!H||!G.p)return;
  if(t==='tick'){if(tipP)tipD+=dist(tipP,G.p);tipP={x:G.p.x,y:G.p.y};if(DB.tips&&DB.tips.off)return;
    if(tip){tipN2+=d;if(tip.done&&tip.done()||tip.time&&tipN2>tip.time)endTip(1);else if(tip&&tipN2>14)endTip(0);}
    else if(G.t-tipT>1.2||tipT>G.t){tipT=Math.min(tipT,G.t);const s=seenTips(),n=G.foes.some(e=>e.boss&&e.awake)?null:TIPS.find(q=>!s[q.id]&&(G.area!=='start'||/^(gaa|slaa|evne|rul|drik)$/.test(q.id))&&q.when());if(n){tip=n;tipN=0;tipN2=0;if(n.id==='gaa')tipD=0;placeTip()}}return}
  if(t==='die'){endTip(0);$('quick').hidden=true}
  if(t==='build'){tipP=null;endTip(0);tipT=-9}
  if((t==='item'||t==='loen')&&d&&d.k!=='gem'&&(better(d)||H.sk[POWSK[d.pw]]&&!S.pw.has(d.pw)))quick(d);
  if(tip&&(t===tip.ev||tip.ev==='hit'&&(t==='comboHit'||t==='vælter'))){if(++tipN>=(tip.n||1))endTip(1)}});
let tipN2=0;
const menuT=menu;menu=t=>{if(tip&&tip.ev==='open')endTip(1);$('quick').hidden=true;menuT(t)};
/* bedre udstyr kan tages på med det samme */
const quickWhy=i=>{if(H.sk[POWSK[i.pw]]&&!S.pw.has(i.pw))return'Ændrer '+SK(POWSK[i.pw]).n;const[a,b]=compare(i),v=Math.max(a,b);return`Tag på: ${v===a?'skade':'overlevelse'} ${v<0?'−':'+'}${Math.abs(v*100).toFixed(0)} %`};
let qk=null,qkT;function quick(i){qk=i;const b=$('quick');b.style.setProperty('--q',QC[i.q]);b.innerHTML=`<img src="${img(i)}" alt=""><span><b>${esc(iname(i))}</b>${quickWhy(i)}</span>`;b.hidden=false;clearTimeout(qkT);qkT=setTimeout(()=>b.hidden=true,H.aab&&H.lvl<10?14000:7000)}
$('quick').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();const n=H.bag.indexOf(qk);$('quick').hidden=true;if(n>=0&&G.mode==='play'){wear(n);const m=H.bag.filter(better).sort((a,b)=>score(b)-score(a))[0];if(m)quick(m)}});
/* hjælp i menuen */
window.extraOpt=()=>`${H.aab?'<button class="btn alt" data-do="aabnalt">Åbn alt nu</button>':''}${G.safe?'<button class="btn alt" data-do="bane">Prøvebanen</button>':''}<button class="tog${DB.tips&&DB.tips.off?'':' on'}" data-do="raad" role="switch" aria-checked="${!(DB.tips&&DB.tips.off)}">Råd undervejs<i></i></button><button class="btn alt" data-do="help">Hjælp til styringen</button>`;
function help(){const k=touch?[['Venstre tommel','Træk for at løbe. Et lille træk får dig til at gå'],['Stor knap','Hold nede for at slå, eller tal med folk'],['Tre små knapper','Dine evner. Tryk for at ramme den nærmeste, eller træk i knappen for selv at sigte'],['Stor violet knap','Ultimativ evne. Fyldes, når du slår og dræber'],['Løbende mand','Rul væk. Du kan ikke rammes imens'],['Krydsede klinger',GUARD[H.cls].n+'. Tryk lige før et slag, så vakler fjenden'],['Flaske','Drik en eliksir']]:[['W A S D','Gå'],['Mellemrum','Slå, eller tal med folk'],['1 til 3','Dine evner'],['4 eller R','Ultimativ evne. Fyldes, når du slår og dræber'],['Shift','Rul væk. Du kan ikke rammes imens'],['F',GUARD[H.cls].n+'. Tryk lige før et slag, så vakler fjenden'],['Q','Drik en eliksir'],['I og T','Taske og evner']];
  show('talk');dlgAsk=0;$('talk').classList.add('ask');$('talk').innerHTML=`<div class="panel dlg"><h2>Sådan spiller du</h2><dl class="help">${[...k,['Rødt på gulvet','Flyt dig, før cirklen er fuld'],['Lyssøjler','Bytte. Gul er sjælden, grøn er sæt, orange er unik'],['Pil på gulvet','Viser vejen til opgaven eller lysporten'],['Dybderus','Slå uden pause, så slår du hårdere'],['Glødende ting','Tønder, revnede søjler og mure kan bruges mod fjenderne'],['Kanten','Tunge slag sender fjender i dybet']].map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl><div class="row"><button class="btn" data-i="0">Tilbage</button><button class="btn alt" data-i="1">Vis rådene igen</button></div></div>`;dlgO=[['',()=>{}],['',()=>{DB.tips={};persist();toast('','Rådene kommer igen undervejs')}]]}
const more1=window.moreHook;window.moreHook=(b,d)=>{if(d.do==='bane'){closeAll();G.mode='play';go('bane',0);return true}if(d.do==='help'){help();return true}if(d.do==='raad'){const s=seenTips();s.off=s.off?0:1;endTip(0);SFX.ui();persist();draw();return true}return more1?more1(b,d):false};
