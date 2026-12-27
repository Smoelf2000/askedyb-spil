/* Askedyb: samtaler og fortælling. Ingen bokse: ordene ligger direkte over verdenen, kommer ét for ét i talens tempo og ruller roligt opad.
   dialog(): man er gået hen til nogen. I lejren går spillet videre imens, så man kan svare, springe frem med et tryk eller bare gå sin vej.
   tale(): nogen siger noget, mens man spiller. ask(): et rigtigt spørgsmål om at slette eller bytte noget; det er stadig et lille vindue.
   Læser telefonen højt (oplaes.js), følger ordene stemmen. */
const SAM={fart:21,stemme:12.5,pause:{'.':.32,'!':.32,'?':.36,',':.12,':':.2},gaa:3.1,ud:.45};

/* ---------- Tekst, der ruller ---------- */
/* ruller i et felt: linjerne sættes ind som ord, ordene tændes efter tur, og feltet følger med det sidste tændte */
const rulle=(felt)=>({felt,ind:null,ord:[],n:0,tegn:0,t:0,fuld:1});
let rulTid=0,rulKoer=0;const RUL=new Set();
function rulSaet(r,linjer){r.ord=[];r.n=0;r.t=0;r.tegn=0;r.fuld=0;for(const l of linjer){const p=document.createElement('p');for(const w of l.split(' ')){const b=document.createElement('span');b.textContent=w;p.append(b,' ');r.ord.push({b,fra:r.tegn,p:SAM.pause[w[w.length-1]]||0});r.tegn+=w.length+1}r.ind.append(p)}
  RUL.add(r);if(!rulKoer){rulKoer=1;rulTid=performance.now();requestAnimationFrame(rulTrin)}}
function rulTrin(n){const dt=Math.min(.1,(n-rulTid)/1000);rulTid=n;for(const r of RUL)if(!r.felt.isConnected||r.fuld)RUL.delete(r);else rulFrem(r,dt);if(RUL.size)requestAnimationFrame(rulTrin);else rulKoer=0}
function rulFrem(r,dt){r.t-=dt;const f=typeof laesTil==='function'&&laesTil()&&laesNu?SAM.stemme:r.fart||SAM.fart;let g=0;while(r.t<=0&&r.n<r.ord.length){const o=r.ord[r.n++];o.b.className='paa';r.t+=(o.b.textContent.length+1)/f+o.p;g=1}if(g)rulFoelg(r);if(r.n>=r.ord.length)r.fuld=1}
function rulFoelg(r){const o=r.ord[r.n-1];if(!o)return;const h=r.felt.clientHeight,y=o.b.offsetTop+o.b.offsetHeight;r.ind.style.transform=`translateY(${-Math.max(0,Math.min(y+o.b.offsetHeight*.25-h,r.ind.scrollHeight-h))}px)`}
/* stemmen er nået hertil: k er hvor stor en del af teksten, der er sagt */
function rulTil(r,k){if(!r||r.fuld)return;let g=0;while(r.n<r.ord.length&&r.ord[r.n].fra<=k*r.tegn){r.ord[r.n++].b.className='paa';g=1}if(g){r.t=.5;rulFoelg(r)}}
function rulSlut(r){if(!r||r.fuld)return false;for(;r.n<r.ord.length;r.n++)r.ord[r.n].b.className='paa';r.fuld=1;rulFoelg(r);return true}

/* ---------- Samtalen: valg er [tekst, handling, dæmpet, opgave, historien, billede] ---------- */
let dlgO=[],dlgAsk=0,samNu=null;
const valgKnap=(o,i,k)=>`<button class="${k}${o[2]||o[3]?' alt':''}" data-i="${i}">${o[3]?`<i class="${o[4]?'gul':''}">!</i>`:o[5]?svg(o[5]):''}<span>${esc(o[0])}</span></button>`;
function dialog({who='',face='',title='',text='',info='',opts,ask}){
  dlgO=opts||[['Luk']];dlgAsk=ask;const T=$('talk'),rolig=G.mode==='play'&&G.safe;show('talk');T.classList.toggle('ask',!!ask||!face);T.classList.toggle('sam',!ask&&!!face);
  if(ask||!face){T.innerHTML=`<div class="panel dlg"><div><h2>${esc(title||who)}</h2>${text.split('\n').map(t=>`<p>${esc(t)}</p>`).join('')}<div class="row">${dlgO.map((o,i)=>valgKnap(o,i,'btn')).join('')}</div></div></div>`;return}
  const eget=title&&!title.startsWith(who);
  T.innerHTML=`<div class="samT"><h3>${esc(eget?who:title||who)}${eget?` <small>${esc(title)}</small>`:''}</h3><div class="rul"><div class="ind" data-tr></div></div>${info?`<p class="info">${esc(info)}</p>`:''}</div><div class="samV">${dlgO.map((o,i)=>valgKnap(o,i,'btn sv')).join('')}</div>`;
  tales=[];telling();const r=rulle(T.querySelector('.rul'));r.ind=T.querySelector('.ind');samNu={r,u:kilde(face,1)};document.body.classList.add('samtale');T.classList.toggle('fri',rolig);if(rolig)G.mode='play';
  rulSaet(r,text.split('\n').filter(Boolean).map(t=>tr(t)))}
function samSlut(){if(!samNu)return;samNu=null;document.body.classList.remove('samtale');$('talk').classList.remove('sam','fri')}
/* et tryk viser resten med det samme */
function samVidere(){return samNu&&rulSlut(samNu.r)}
$('talk').addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(!b){if(samNu){if(!samVidere()&&G.mode==='pause')closeAll()}else if(!dlgAsk&&!e.target.closest('.panel'))closeAll();return}SFX.ui();const f=dlgO[+b.dataset.i][1];closeAll();if(f)f()});
document.addEventListener('pointerdown',e=>{if(samNu&&$('talk').classList.contains('fri')&&!e.target.closest('#talk')&&gx(e)>W*.3)samVidere()});
HOOK.push(t=>{if(t==='tick'&&samNu&&samNu.u&&G.mode==='play'&&dist(samNu.u,G.p)>SAM.gaa)closeAll()});
const ask=(title,text,yes,fy,no,fn)=>dialog({title,text,ask:1,opts:[[yes,fy],[no,fn,1]]});

/* ---------- Fortællingen, mens man spiller. Et tryk springer til næste linje. now: smid det, der ventede, væk. fj: det er en fjende, der taler, så navnet er rødt ---------- */
let tales=[],taleT=0,taleR=null,taleHvem='';
const SKURK={morvar:1,kharn:1,stemme:1,ysra:1,lytter:1};
/* Hvor linjen kommer fra: personen, der taler, eller det sted i lejren, man lige har rørt ved. Går helten derfra, toner den ud (taleUd).
   Fortælleren, historiens linjer og fjender hører ikke til et sted og bliver stående */
let taleSted=null;
const talteMed=u=>{taleSted=u&&u.x!==undefined?u:null};
function kilde(face,now){if(!G||!G.p||SKURK[face])return null;const n=face&&(G.npcs||[]).find(n=>n.id===face&&dist(n,G.p)<6);if(n)return n;return now&&G.safe&&taleSted&&dist(taleSted,G.p)<2.6?taleSted:null}
function taleUd(){const u=tales[0].u,b=$('tale');while(tales.length&&tales[0].u===u)tales.shift();if(tales.length)return telling();
  if(window.FORTAEL_stop)FORTAEL_stop();if(typeof laesNu!=='undefined'&&laesNu&&!laesNu.fast)laesStop();taleR=null;b.classList.add('ud');setTimeout(()=>{if(!tales.length&&b.classList.contains('ud'))telling()},SAM.ud*1000)}
function tale(who,face,text,now,fj){const u=kilde(face,now);if(now)tales=[];const idle=!tales.length;for(const t of text.split('\n'))if(t&&(tales[tales.length-1]||{}).t!==t)tales.push({who,face,t,fj:fj||SKURK[face],u,r:u?Math.max(SAM.gaa,dist(u,G.p)+1.2):0});if(idle)telling()}
function telling(){const l=tales[0],b=$('tale');b.classList.remove('ud');if(!l){b.hidden=true;taleR=null;b.textContent='';return}
  if(b.hidden||!taleR||taleHvem!==l.who){b.innerHTML=`${l.who?`<b>${esc(l.who)}</b>`:''}<span class="rul"><span class="ind" data-tr></span></span>`;taleR=rulle(b.querySelector('.rul'));taleR.ind=b.querySelector('.ind');taleHvem=l.who;b.hidden=false;b.classList.toggle('rolig',!!G.safe)}
  else{rulSlut(taleR);for(const p of taleR.ind.children)p.className='foer';while(taleR.ind.children.length>3)taleR.ind.firstChild.remove()}
  b.classList.toggle('fj',!!l.fj);const s=tr(l.t);taleT=1.9+s.length*.056+(s.match(/[.!?]/g)||[]).length*.2;rulSaet(taleR,[s])}
const taleOn=()=>{tales.shift();telling()};$('tale').addEventListener('click',()=>{if(!rulSlut(taleR))taleOn()});
HOOK.push((t,d)=>{if(t!=='tick')return;if(taleSted&&G.p&&dist(taleSted,G.p)>SAM.gaa)taleSted=null;if(!tales.length)return;const l=tales[0];if(l.u&&G.mode==='play'&&dist(l.u,G.p)>l.r)return taleUd();if((taleT-=d)<=0)taleOn()});
