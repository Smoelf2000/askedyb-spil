/* DREADKNELL: øvedukken på prøvebanen. Den kan slås på for evigt og viser skade i sekundet, det største slag og forskellen til det forrige udstyr.
   Skaden læses af, hvad dukken mister af liv, så ild, gift, svende og kræfter tæller med. Den fyldes op igen med det samme, men aldrig helt, for nogle kræfter slår hårdere på en frisk fjende.
   En måling begynder med det første slag og slutter, når der har været stille i DUKKE.stille sekunder. H.dukke husker de to sidste målinger med forskelligt udstyr. Prøves i tools/t-dukke.js. */
const DUKKE={sted:[20.6,23],stille:2.5,mindst:4,liv:500};
let dukM=null;
/* det, helten slår med lige nu: udstyr, evner og point. Skifter det, er det en ny måling værd */
const dukSaet=()=>{const s=JSON.stringify([H.lvl,Object.entries(H.gear).filter(q=>q[1]).map(([k,i])=>[k,i.n,i.lv,i.q,i.up,i.s,i.so,i.pw,i.pw2]),H.sk,H.mod,H.at]);let h=5381;for(let i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0;return h};
function dukkeStil(){const[x,y]=DUKKE.sted,e=foe('skel',x,y,{awake:1});Object.assign(e,{k:'dukke',dukke:1,passive:1,look:'skel',a:1.2,T:{...e.T,n:'Øvedukke',r:.42,gore:['#c9a868','#8a6a3a','#5a4426']}});e.max=Math.max(1,S.dmg)*DUKKE.liv;e.hp=e.max*.98;dukM=null;return e}
const slayD=slay;slay=function(e){if(!e.dukke)return slayD(e);dukkeLaes(e)};
function dukkeLaes(e){const d=e.max*.98-e.hp;if(d>.5){const M=dukM&&!dukM.slut?dukM:dukM={t0:G.t,t1:G.t,sum:0,st:0,s:dukSaet()};M.sum+=d;M.t1=G.t;M.st=Math.max(M.st,d);e.max=Math.max(1,S.dmg)*DUKKE.liv}e.hp=e.max*.98}
/* tallene til skærmen: ds er skade i sekundet, foer den sidste måling med noget andet på */
function dukkeTal(){const M=dukM;if(!M)return null;const F=(H.dukke||[]).filter(q=>q.s!==M.s).pop();return{ds:M.sum/Math.max(1,(M.slut?M.t1:G.t)-M.t0),st:M.st,t:M.t1-M.t0,slut:!!M.slut,foer:F?F.d:0}}
function dukkeSlut(){const M=dukM;M.slut=1;if(M.t1-M.t0<DUKKE.mindst||H.laan)return;const d=Math.round(M.sum/(M.t1-M.t0)),L=H.dukke=(H.dukke||[]).filter(q=>q.s!==M.s);L.push({s:M.s,d});while(L.length>2)L.shift();persist()}
const dukkeOrd=q=>{const p=q.foer?Math.round((q.ds/q.foer-1)*100):0;return[fmt(q.ds)+' skade i sekundet','Største slag '+fmt(q.st),q.foer&&q.t>=DUKKE.mindst?p?`${p>0?'+':'−'}${Math.abs(p)} % mod dit forrige udstyr`:'Det samme som dit forrige udstyr':'']};
HOOK.push((t,d)=>{if(!H||G.area!=='bane')return;if(t==='build'){dukM=null;dukkeStil();return}if(t!=='tick'||G.mode!=='play')return;
  const e=G.foes.find(e=>e.dukke);if(typeof maalNu!=='undefined'&&(maalNu||maalVis))return;if(!e)return void dukkeStil();
  [e.x,e.y]=DUKKE.sted;e.kx=e.ky=e.stun=e.wind=0;e.awake=true;dukkeLaes(e);if(dukM&&!dukM.slut&&G.t-dukM.t1>DUKKE.stille)dukkeSlut()});
