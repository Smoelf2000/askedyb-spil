/* Askedyb: heltens udseende. Det, man finder, lægges i et skab, som alle helte deler (DB.skab), og hver helt husker sit eget valg (H.look).
   Det ændrer kun billedet: figurens dele, farven på stof og metal, magiens farve og fodsporene. Listen står i UDS i data.js. */
const skab=()=>DB.skab||(DB.skab={}),harUd=(r,k)=>!!(UDS[r].l[k]&&(UDS[r].l[k].fri||skab()[r+'-'+k])),valgtUd=r=>{const k=H&&H.look&&H.look[r];return k&&harUd(r,k)?UDS[r].l[k]:null};
function findUd(r,k){if(harUd(r,k))return false;skab()[r+'-'+k]=1;DB.skabT=Date.now();toast('Nyt udseende',UDS[r].n.toLowerCase()+': '+UDS[r].l[k].n,'#ff9ae0');if(G.p&&SFX.rare)SFX.rare(3);H.nytUd=1;return true}
/* figurens dele: navnet på en del kan have en farve efter # */
window.klaeder=(L,b)=>{if(!H||!H.look)return L;const[krop,h,a,g,s,c]=L,D=(r,std)=>{const v=valgtUd(r);return v?v.dele.map(x=>x.replace('*',b)):std},f=valgtUd('farve')&&H.look.farve;const o=[...D('hoved',[h]),...D('dragt',[a,g,s]),...D('kappe',[c])];return[krop,...new Set(f?o.map(x=>x+'#'+f):o)]};
window.farvAf=k=>UDS.farve.l[k];
/* magiens farve er heltens klasse i en anden farve */
const klasser={};window.klasse=c=>{const m=valgtUd('magi');if(!m)return CLS[c];const k=c+H.look.magi;return klasser[k]||(klasser[k]={...CLS[c],fxc:m.c,lc:m.lc,col:m.col})};
const lookNy=()=>{calc();if(G.p){G.p.fxc=C.fxc;G.p.lc=C.lc;G.p.spor=valgtUd('spor')}};
function tagPaa(r,k){H.look=H.look||{};H.look[r]=H.look[r]===k?null:k;if(H.look[r]&&!harUd(r,k))H.look[r]=null;lookNy()}
/* en farvekrukke: en tilfældig farve, man ikke har endnu */
function farvefund(p){if(R()>=p)return false;const L=Object.keys(UDS.farve.l).filter(k=>UDS.farve.l[k].fund&&!harUd('farve',k));return L.length?findUd('farve',pick(L)):false}
HOOK.push((t,d)=>{if(!H||G.area==='bane')return;
  if(t==='enter')lookNy();
  else if(t==='kill'){if(G.land)tael('l_'+G.area);const v=vejret();if(v!=='klar')tael('v_'+v);if(d.el===3)farvefund(UDFUND.anfører)}
  else if(t==='chest')farvefund(d.skjult?UDFUND.hemmelig:UDFUND.kiste);
  else if(t==='boss')farvefund(UDFUND.boss);
  else if(t==='tick'&&(G.udT=(G.udT||0)-d)<=0){G.udT=1.5;for(const r in UDS)for(const k in UDS[r].l){const u=UDS[r].l[k];if(u.naar&&!skab()[r+'-'+k]&&u.naar()&&findUd(r,k))return}}});
/* fanen under Karakter */
const udAntal=()=>{let a=0,b=0;for(const r in UDS)for(const k in UDS[r].l){b++;if(harUd(r,k))a++}return[a,b]};
window.udTab=()=>{H.nytUd=0;const L=H.look||{},[a,b]=udAntal(),hx=c=>`rgb(${c.map(v=>Math.round(255*Math.pow(clamp(v,0,1),.45))).join()})`;
  return`<section class="udf"><img class="fig" src="${figure(H.cls)}" alt=""><p class="hint">${a} af ${b} fundet. Alle dine helte deler dem.</p>${h3d(H.cls)?'<p class="hint">Skyggevævers nye figur skifter ikke udseende endnu. Magi og fodspor virker. Vælg den gamle under Spil for at se resten.</p>':''}${Object.values(L).some(Boolean)?'<button class="btn alt" data-do="udstd">Som udstyret</button>':''}</section>
  <section class="udr">${Object.entries(UDS).map(([r,U])=>{const har_=Object.keys(U.l).filter(k=>harUd(r,k)),mgl=Object.keys(U.l).filter(k=>!harUd(r,k)&&U.l[k].h);return`<h3>${U.n}</h3><div class="udv">${har_.map(k=>{const u=U.l[k];return`<button data-ud="${r}-${k}" class="${L[r]===k?'on':''}">${u.s?`<i style="background:linear-gradient(135deg,${hx(u.s)} 50%,${hx(u.m)} 50%)"></i>`:u.c?`<i style="background:${hx(u.c)}"></i>`:''}${u.n}</button>`}).join('')}</div>${U.tekst&&Object.keys(U.l).some(k=>U.l[k].fund&&!harUd(r,k))?`<p class="hint">${U.tekst}.</p>`:''}${mgl.slice(0,2).map(k=>`<p class="hint"><b>${U.l[k].n}</b> ${U.l[k].h}</p>`).join('')}`}).join('')}</section>`};
const uiU=window.uiHook;window.uiHook=(b,d)=>{if(d.ud){const[r,k]=d.ud.split('-');tagPaa(r,k);SFX.item()}else if(d.do==='udstd'){H.look={};lookNy();SFX.ui()}else return uiU?uiU(b,d):false;persist();draw();return true};
