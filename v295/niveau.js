/* DREADKNELL: et nyt niveau. Liv og mana fyldes helt op, og der kommer et kort, gyldent lysglimt om helten med det nye niveau skrevet i luften.
   Intet standser, og intet lægger sig over fjenderne: søjlen er smal, ringen ligger på jorden, og teksten har ingen boks. Mesterskab bruger det samme.
   Glimtet begynder først, når spillet kører, så et niveau, man får i en samtale eller en menu, også bliver set. Stedets navn, en gave og en klaret opgave deler pladsen øverst og holder pause så længe. Tallene står i NIVO */
const NIVO={t:1.7,ring:3.4,gnister:38,c:[1,.78,.32]};
let nivoU=null;const nivoNu=()=>!!nivoU;
/* kaldes, når alt om det nye niveau er lagt sammen, så det nye liv også er fyldt. En død helt vågner ikke af det */
function fyldOp(){const p=G.p;if(!p||p.dead)return;p.hp=S.hp;p.mp=S.mp}
function niveauOp(navn,ord=''){fyldOp();nivoU={navn,ord,t:-1}}
function nivoVis(){const n=document.getElementById('nivo'),h=document.getElementById('hud');n.hidden=true;h.classList.remove('nyniv');n.innerHTML=`<b>${tr(nivoU.navn)}</b>${nivoU.ord?`<span>${tr(nivoU.ord)}</span>`:''}`;
  void n.offsetWidth;n.hidden=false;h.classList.add('nyniv');const p=G.p;SFX.niveau();shake=Math.max(shake,4);burst(p,NIVO.gnister,['#ffd75e','#fff6d0','#ffb84a'],4.2,60);
  ring(p.x,p.y,NIVO.ring,NIVO.c,0xffc860,1,.55);vib([30,40,60])}
HOOK.push((t,d)=>{if(t!=='tick'||!nivoU||!G.p||G.mode!=='play')return;
  if(nivoU.t<0){nivoU.t=0;nivoVis();return}
  if((nivoU.t+=d)>=NIVO.t){nivoU=null;document.getElementById('nivo').hidden=true;document.getElementById('hud').classList.remove('nyniv')}});
const tegnNivo=window.livTegn;window.livTegn=(X,t)=>{if(tegnNivo)tegnNivo(X,t);if(!nivoU||nivoU.t<0||!G||!G.p||G.p.dead||G.mode==='title')return;const{bb,dd,part,light}=X,p=G.p,q=nivoU.t/NIVO.t,k=Math.min(1,nivoU.t*9)*(1-q)*(1-q),c=NIVO.c;
  bb.add(p.x,5,p.y,.5+.35*(1-q),5,c,2,1.1*k,p.x);bb.add(p.x,1,p.y,1.3,1.5,c,1,.22*k);dd.add(p.x,.05,p.y,.9+q*2.6,0,c,4,.9*k,t*1.5);light(p.x,1.8,p.y,0xffc860,7*k);
  if(q<.6)for(let i=0;i<2;i++){const a=Math.random()*TAU;part.add(p.x+Math.cos(a)*.7,Math.random()*2.6,p.y+Math.sin(a)*.7,c,.1)}};
