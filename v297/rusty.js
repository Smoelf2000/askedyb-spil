/* DREADKNELL: Vaks (Rusty på engelsk), hunden fra lejren, som bliver heltens følgesvend. Hønsene i lejren ligger også her.
   1. Opgaven "Sporet i skoven" (Q.hund) kommer hos Edda, når helten er niveau 8 og har set Den døde skov. Vaks er væk fra bålet, og sporene fører ud ad porten. HUNDM er tallene, G.sporet er opgaven på stedet.
      Den kan ikke mislykkes: dør man, går væk eller lukker spillet, står det hele klar igen (H.q.hund.fundet husker, at stedet er fundet).
   2. Har én helt hentet ham, har alle helte ham (vaksVen). Han er en figur i G.npcs med foelger:1, aldrig i G.allies, så ingen fjende ser ham, og han giver ingen skade. Han kan ikke dø og har intet act, så han er aldrig i vejen for et tryk.
   3. Han henter guld, man løber fra. l.hent på guldet gør, at game.js samler det op, som om helten selv gik derhen.
   4. Fra niveau 12 løber han til lejren med skrammel (junk i handel.js). Tingene ligger i H.vaksT, til han er tilbage, så intet kan gå tabt.
   5. Personligheden: modig over for bosser og kæmper, men bange for høns. Danser om helten ved et legendarisk fund og lægger sig hos en, der er faldet. Piber, når man står for længe.
   Gangen er hundGaa i lejrby.js og hundPose i gfx.js: han går kun den vej, han peger, og poterne står fast, så han glider aldrig. Alle tal står i VAKS. Prøves i tools/t-rusty.js. */
const VAKS={lv:8,
  foelg:{fart:9.2,acc:15,bag:1.8,vink:2.35,naer:2.7,hop:17,ud:12},                       // bag og vink: hans plads skråt bag helten. hop: så langt væk kommer han til igen uden for billedet
  guld:{vent:2.2,fra:2.6,til:15,ro:7,fart:9.4},                                           // sekunder guldet har ligget, hvor langt fra helten det mindst og højst er, og så langt væk skal fjenderne være
  ro:{lig:7,pip:16,igen:[70,130]},                                                         // sekunder helten står stille, før han lægger sig, og før han piber
  mod:{r:12,goe:[4.5,9]},dans:3.4,
  salg:{lv:12,tid:60,fuld:.75,mindst:5,ro:9},
  hoene:{r:3.4,fart:.75,flugt:3.9,naer:1.7,jag:2.9,jagT:8,igen:[45,80],bange:3.6}};
const HUNDM={skridt:[45,80],vej:5,luft:9,ryd:9,station:10,spor:3,naer:4.4,hold:28,moerke:8.5};
const TINT={hvid:[1,1,1],brun:[.62,.36,.2],moerk:[.34,.2,.13],sort:[.1,.1,.13]};

/* ---------- Hvem har ham ---------- */
const vaksVen=()=>{if(!H||H.laan)return false;if(!H.vaks&&(DB.vaks||Object.values(DB.heroes||{}).some(h=>h&&h.vaks)))H.vaks=2;return!!H.vaks};
const vaksMed=()=>vaksVen()&&!rolig()&&!/^(start|bane)$/.test(G.area),vaksNu=()=>(G.npcs||[]).find(n=>n.hund&&(n.foelger||G.area==='camp'))||null;
const vaksLyd=(n,k,v=1)=>{const l=G.p?dist(n,G.p):0;if(l<16&&SFX[k])SFX[k](v*(1-l/22))};
const vaksGoe=(n,k='vaks_goe',v=1)=>{n.goe=.42;vaksLyd(n,k,v)};
const vaagne=(p,r)=>G.foes.filter(e=>e.hp>0&&e.awake&&!e.passive&&!e.friend&&dist(e,p)<r);
/* et sted i ringen om helten, helst bag ham, som man kan gå fra */
function vaksPlads(r){const p=G.p;for(let i=0;i<24;i++){const a=p.a+Math.PI+(i%2?1:-1)*Math.ceil(i/2)*TAU/24,c={x:p.x+Math.cos(a)*r,y:p.y+Math.sin(a)*r};if(!open(c.x,c.y)||iVand(c.x,c.y))continue;const s=r<4?walkable(p,c)&&[1]:vejTil(c,p);if(s&&s.length<r*2.6)return c}return null}
function vaksInd(r=2){const c=vaksPlads(r)||vaksPlads(1.4)||{x:G.p.x,y:G.p.y},n={id:'dyr',hund:1,foelger:1,tavs:1,k:'npc',look:'ulv',n:'Vaks',x:c.x,y:c.y,a:Math.atan2(G.p.y-c.y,G.p.x-c.x),tint:[.42,.27,.15,.6],T:{r:.35},sc:.6,seed:4,walk:0,mv:0,lk:{wr:null,wl:null},wind:0,hurt:0,stille:0,baand:H.vaks>1?1:0,pipT:rnd(...VAKS.ro.igen)};G.npcs.push(n);return n}

/* ---------- Følgesvenden ---------- */
/* går til m. Er der fri bane, går han lige derhen, ellers finder han vej */
function vaksTil(n,m,fart,d){if(dist(n,m)<9&&walkable(n,m)&&!(n.knap>G.t)){n.sti=[{x:m.x,y:m.y}];n.stiT=G.t+.2}n.acc=VAKS.foelg.acc;return hundGaa(n,m,fart,d)}
const vaksStaa=(n,d)=>{hundGaa(n,null,0,d);n.sti=null},vaksSe=(n,m,d)=>{if(dist(n,m)>.3)hundDrej(n,Math.atan2(m.y-n.y,m.x-n.x),d)};
/* guld, som helten er løbet fra */
function vaksGuld(n){const p=G.p,B=VAKS.guld;let b=null,m=99;for(const l of G.loot){if(!l.gold||l.got||l.t<B.vent||l.nej>G.t)continue;const q=dist(l,p);if(q<B.fra||q>B.til||vaagne(l,B.ro).length)continue;const e=dist(l,n);if(e<m){m=e;b=l}}
  if(b&&!walkable(n,b)){const s=vejTil(n,b);if(!s||s.length>34){b.nej=G.t+20;return null}}return b}
function vaksTik(n,d){const p=G.p,F=VAKS.foelg,dp=dist(n,p);if(n.goe>0)n.goe-=d;n.bange=0;let lig=0;
  if(n.vaek){vaksUd(n,d);return}
  if(dp>F.hop||dp>10&&(n.vildT=(n.vildT||0)+d)>5){n.vildT=0;const c=vaksPlads(F.ud)||vaksPlads(7)||vaksPlads(2);if(c){n.x=c.x;n.y=c.y;n.v=0;n.sti=null;n.maal=null}}else if(dp<=10)n.vildT=0;
  if(p.dead){ // han lægger sig hos den, der er faldet
    if(dp>1.15)vaksTil(n,p,7,d);else{vaksStaa(n,d);vaksSe(n,p,d);lig=1;if(!n.sorg){n.sorg=1;vaksLyd(n,'vaks_klynk')}}n.lig=lig;return}
  n.sorg=0;if(p.mv>.12)n.stille=0;else n.stille+=d;
  const L=vaagne(p,VAKS.mod.r);
  if(n.dans>0&&!L.length){n.dans-=d;n.dv=(n.dv||0)+d*3.5;const m={x:p.x+Math.cos(n.dv)*1.75,y:p.y+Math.sin(n.dv)*1.75};if(open(m.x,m.y))vaksTil(n,m,6.4,d);else vaksStaa(n,d);n.glad=n.dans;if(n.dans<=0){n.glad=0;vaksGoe(n)}n.lig=0;return}
  if(n.glad>0){n.glad-=d;vaksStaa(n,d);vaksSe(n,p,d);n.lig=0;return}
  const hs=hoeneJager();if(hs&&vaksBange(n,hs,d))return;
  if(L.length){let e=L[0];for(const q of L)if(dist(q,p)<dist(e,p))e=q;const stor=G.kz&&e||L.find(q=>q.boss||q.T.heavy);n.maal=null;const f=stor||e,v=Math.atan2(f.y-p.y,f.x-p.x);let m=null;
    // ved siden af helten mod det store, bag helten mod det små
    for(const w of stor?[n.side*1.5,-n.side*1.5,Math.PI]:[Math.PI,2.3,-2.3]){const c={x:p.x+Math.cos(v+w)*2.3,y:p.y+Math.sin(v+w)*2.3};if(open(c.x,c.y)&&walkable(p,c)){m=c;break}}
    if(m&&dist(n,m)>(n.efter?.5:1.5)){n.efter=1;vaksTil(n,m,F.fart,d)}else{n.efter=0;vaksStaa(n,d);vaksSe(n,f,d);if(stor&&(n.goeT=(n.goeT??1.2)-d)<0){n.goeT=rnd(...VAKS.mod.goe);vaksGoe(n,R()<.45?'vaks_brum':'vaks_goe')}}n.lig=0;return}
  // guldet
  if(n.maal&&(n.maal.got||n.maal.hent||dist(n.maal,p)>VAKS.guld.til+3||(n.maalT+=d)>7)){if(n.maalT>7)n.maal.nej=G.t+20;n.maal=null}
  if(!n.maal&&(n.kig=(n.kig||0)-d)<0){n.kig=.35;n.maal=vaksGuld(n);n.maalT=0}
  if(n.maal){vaksTil(n,n.maal,VAKS.guld.fart,d);n.lig=0;if(dist(n,n.maal)<.75){n.maal.hent=1;n.maal=null;n.kig=0;if(!(G.t-n.glT<25)){n.glT=G.t;vaksGoe(n,'vaks_goe',.7)}}return}
  // følg med
  const gaar=p.mv>.3,dir=gaar?p.mdir??p.a:p.a,s=Math.sin(Math.atan2(n.y-p.y,n.x-p.x)-dir);if(Math.abs(s)>.25)n.side=s>0?1:-1;
  if(gaar||dp>F.naer+(n.efter?-.7:.9)){n.efter=1;let m=null;for(const w of[n.side*F.vink,-n.side*F.vink,Math.PI]){const c={x:p.x+Math.cos(dir+w)*F.bag,y:p.y+Math.sin(dir+w)*F.bag};if(open(c.x,c.y)&&walkable(p,c)){m=c;break}}m=m||{x:p.x,y:p.y};
    const l=dist(n,m);if(!gaar&&l<.35)vaksStaa(n,d);else vaksTil(n,m,clamp(l*2.6+(gaar?2.5:.6),1.2,F.fart),d);if(!gaar&&dp<F.naer-.6&&l<.5)n.efter=0}
  else{n.efter=0;vaksStaa(n,d);const B=VAKS.ro;if(n.stille<B.lig)vaksSe(n,p,d);else{lig=1;if(!n.lig)vaksLyd(n,'vaks_suk')}
    if(n.stille>B.pip&&(n.pipT-=d)<0&&!G.safe){n.pipT=rnd(...B.igen);lig=0;n.stille=B.lig-2.5;vaksLyd(n,'vaks_pip')}}
  n.lig=lig}
const vaksDans=()=>{const n=vaksNu();if(!n)return;n.dv=Math.atan2(n.y-G.p.y,n.x-G.p.x);n.dans=VAKS.dans;n.lig=0;vaksLyd(n,'vaks_glad')};

/* ---------- Salget ---------- */
const vaksSalgKan=()=>!!H&&!H.laan&&H.lvl>=VAKS.salg.lv&&vaksMed()&&!G.safe&&!!G.p;
const vaksHjemOm=()=>{const s=Math.ceil(H.vaksT.t/5)*5;return s<=0?'Vaks er på vej':s>55?'Vaks er tilbage om et minut':`Vaks er tilbage om ${s} sekunder`};
function vaksSalgNej(){if(H.vaksT)return vaksHjemOm();if(G.p.dead)return'Ikke nu';const b=G.boss;if(b&&b.awake&&b.hp>0||G.kz)return'Ikke midt i en kamp mod en boss';if(G.hold||G.proev&&G.proev.l)return'Ikke midt i en prøve';if(vaagne(G.p,VAKS.salg.ro).length)return'Ikke, mens der er fjender på dig';return''}
/* tager skramlet ud af tasken og lægger prisen til side. Pengene falder, når han er tilbage */
/* i tasken står svaret på knappen selv, så der kommer ingen besked oven i vinduet */
function vaksSend(){if(!vaksSalgKan()||vaksSalgNej())return 0;const g0=H.gold,s0=H.stoev||0,r=saelgListe(H.bag.filter(junk));if(!r||!r.n)return 0;H.gold=g0;H.stoev=s0;H.vaksT={n:r.n,g:r.g,s:r.s||0,t:VAKS.salg.tid};
  const n=vaksNu();if(n){n.vaek=1;n.maal=null;n.lig=0;n.dans=n.glad=0;n.ud=null;n.udT=0;vaksGoe(n)}H.vaksS=(H.vaksS||0)+1;
  if(!$('menu').hidden);else if(H.vaksS===1)besked('Vaks løber til lejren','Han sælger dit skrammel og er tilbage om et minut','#ffd75e',6);else toast('Vaks løber til lejren',r.n===1?'1 ting':r.n+' ting','#ffd75e');persist();return r.n}
/* han løber selv ud af billedet */
function vaksUd(n,d){const p=G.p;n.udT+=d;if(!n.ud){n.ud=vaksPlads(16)||vaksPlads(13)||vaksPlads(9)||{x:p.x,y:p.y}}vaksTil(n,n.ud,VAKS.foelg.fart,d);if(dist(n,p)>12.5||n.udT>4&&dist(n,n.ud)<1||n.udT>8)G.npcs=G.npcs.filter(q=>q!==n)}
function vaksBetal(){const T_=H.vaksT;delete H.vaksT;H.gold+=T_.g;H.stoev=(H.stoev||0)+T_.s;SFX.gold();toast('Vaks er tilbage',`+${fmt(T_.g)} guld${T_.s?`, +${T_.s} jernstøv`:''}`,'#ffd75e');const n=vaksNu();if(n){n.glad=1.3;vaksGoe(n,'vaks_goe',.8);burst(n,10,['#f2d35c','#fff2b0'],1.8,30)}persist()}
function vaksSalgTik(d){const T_=H.vaksT;
  if(!T_){if(H.vaksAuto===0||!every('vaksS',2)||!vaksSalgKan()||iTasken()<BAL.bag*VAKS.salg.fuld||vaksSalgNej()||!vaksNu()||vaksNu().maal||H.bag.filter(junk).length<VAKS.salg.mindst)return;vaksSend();return}
  T_.t-=d;if(G.safe){if(T_.t>1.5)T_.t=1.5}if(T_.t>0||G.p.dead)return;const n=vaksNu();
  if(G.safe){vaksBetal();return}if(vaagne(G.p,VAKS.salg.ro).length&&T_.t>-90)return;
  if(!n){vaksInd(VAKS.foelg.ud).hjem=1;T_.kom=T_.t;return}if(n.vaek){n.vaek=0;return}if(dist(n,G.p)<2.9||T_.t<(T_.kom??0)-9)vaksBetal()}
/* knapperne i tasken. ui.js sætter dem ind under det andet */
window.vaksRaekke=()=>{if(!vaksSalgKan())return'';const n=H.bag.filter(junk).length,nej=vaksSalgNej();return`<div class="row vaks"><button class="btn alt" data-do="vakssend" ${n&&!nej?'':'disabled'}>${nej||'Send Vaks med skrammel'}</button><button class="btn alt" data-do="vaksauto" aria-pressed="${H.vaksAuto!==0}" aria-label="Vaks sælger selv, når tasken er ved at være fuld">${H.vaksAuto===0?'Selv: nej':'Selv: ja'}</button></div>`};
const uiVa=window.uiHook;window.uiHook=(b,d)=>{if(d.do==='vakssend'){if(vaksSend()){SFX.gold();if(typeof sel!=='undefined')sel=null}else SFX.ui()}else if(d.do==='vaksauto'){if(H.vaksAuto===0)delete H.vaksAuto;else H.vaksAuto=0;SFX.ui();persist()}else return uiVa?uiVa(b,d):false;draw();return true};

/* ---------- Hønsene ---------- */
const hoeneJager=()=>(G.hoens||[]).find(h=>h.jag>0)||null;
function hoeneNy(x,y,f,o={}){return{k:'hoene',look:'hoene',hoene:1,x,y,hx:x,hy:y,a:R()*TAU,fjer:TINT[f],T:{r:.2},sc:.4,seed:R()*9,walk:0,mv:0,wind:0,hurt:0,pik:0,flag:0,t:rnd(.5,3),igen:rnd(12,25),...o}}
function hoensInd(){G.hoens=[];if(!H||H.laan||rolig())return;
  if(G.area==='camp'){if(!byHar(1)&&!vaksVen())return;for(const[x,y,f,o]of[[9.5,24.5,'hvid'],[7.5,23.5,'brun'],[11.5,23,'moerk'],[9.5,18.2,'brun'],[10.5,25.5,'sort',{ond:1,sc:.44}]]){const c=taet({x,y},.8);if(open(c.x,c.y))G.hoens.push(hoeneNy(c.x,c.y,f,o))}}
  else if(G.area==='vindeby'&&G.land&&G.start)udStroem(()=>{const D=udFelt(G.start);for(const f of['brun','hvid']){const c=udFelter(D,7,18,1);if(c)G.hoens.push(hoeneNy(c.x,c.y,f))}});
  if(G.hoens.length&&window.M3&&M3.ogsaa)later(1.5,()=>M3.ogsaa(['hoene']),1)}
function hoeneLoeb(h,a,fart,d){const v=Math.atan2(Math.sin(a-h.a),Math.cos(a-h.a));h.a+=clamp(v,-9*d,9*d);const s=fart*d*Math.max(.15,Math.cos(v)),x=h.x+Math.cos(h.a)*s,y=h.y+Math.sin(h.a)*s;h.mv=Math.min(1,fart/3);
  if(at(x,y)===1&&!iVand(x,y)&&at(x+Math.cos(h.a)*.2,y+Math.sin(h.a)*.2)===1){h.x=x;h.y=y;h.walk+=s/(fart>1.6?.36:.2);return true}h.a+=(h.dr||(h.dr=R()<.5?1:-1))*4*d;return false}
const hoeneSky=(h,fra,t=.9)=>{if(h.flugt>0)return;h.flugt=t+R()*.4;h.fa=Math.atan2(h.y-fra.y,h.x-fra.x)+rnd(-.5,.5);h.pik=0;h.jag=0;h.dr=0;h.til=null};
function hoeneTik(h,d){const p=G.p,B=VAKS.hoene,V=vaksNu();if(h.pik>0)h.pik-=d;
  if(p.mv>.5&&dist(h,p)<B.naer&&!(h.flugt>0)){const n=G.hoens.filter(q=>dist(q,h)<1.7);for(const q of n)hoeneSky(q,p);if(every('hoeneSk',.5)&&SFX.hoene_skrig)SFX.hoene_skrig(.8);burst(h,4,['#f4efe4','#d8cdb8'],1.4,30)}
  if(h.flugt>0){h.flugt-=d;h.flag=1;hoeneLoeb(h,h.fa,B.flugt,d);return}h.flag=0;
  if(h.jag>0){h.jag-=d;const l=V?dist(h,V):99;if(l>13){h.jag=0}else if(l<.75){h.jag=0;h.flag=1;h.flugt=.5;h.fa=h.a+Math.PI;if(SFX.hoene_skrig)SFX.hoene_skrig(1);burst(h,6,['#2a2a30','#55505a'],1.6,30)}else{h.flag=l<2.2?.5:0;hoeneLoeb(h,Math.atan2(V.y-h.y,V.x-h.x),B.jag,d)}if(h.jag<=0){h.igen=rnd(...B.igen);h.til=null}return}
  if(h.ond&&V&&!V.vaek&&!p.dead&&(h.igen-=d)<0&&dist(h,V)<8&&dist(V,p)<9&&walkable(h,V)){h.jag=B.jagT;if(SFX.hoene_kluk)SFX.hoene_kluk(1);return}
  if(h.til){const l=dist(h,h.til);if(l<.15||(h.tilT-=d)<0||!hoeneLoeb(h,Math.atan2(h.til.y-h.y,h.til.x-h.x),l>4?1.8:B.fart,d)&&h.tilT<3){h.til=null;h.dr=0;h.t=rnd(.6,2.5)}return}
  h.mv=0;if((h.t-=d)>0)return;if(R()<.62){h.pik=.55+(R()<.4?.5:0);h.t=h.pik+rnd(.15,.9);if(dist(h,p)<6&&R()<.12&&every('hoeneKl',4)&&SFX.hoene_kluk)SFX.hoene_kluk(.5);return}
  for(let i=0;i<8;i++){const a=R()*TAU,r=Math.sqrt(R())*B.r,q={x:h.hx+Math.cos(a)*r,y:h.hy+Math.sin(a)*r};if(open(q.x,q.y)&&!iVand(q.x,q.y)&&walkable(h,q)){h.til=q;h.tilT=8;return}}h.t=1}
/* Vaks gemmer sig bag helten for hønen. Giver sand, når det er det, han laver */
function vaksBange(n,h,d){const p=G.p,B=VAKS.hoene,l=dist(n,h);if(l>B.bange+(n.gemt?3:0)){if(n.gemt)n.gemt=0;return false}
  if(!n.gemt){n.gemt=1;n.med=0;n.til=null;n.lig=0;vaksLyd(n,'vaks_bange');if(H.lejrF&&!H.lejrF.hoens&&G.safe){fund('hoens',1);later(1.1,()=>{if(typeof tales==='undefined'||!tales.length)tale('','','Vaks har gøet ad kæmper. Men ikke ad høns.',1)},1)}}
  const v=Math.atan2(p.y-h.y,p.x-h.x);let m=null;for(const w of[0,.7,-.7,1.3,-1.3]){const c={x:p.x+Math.cos(v+w)*1.35,y:p.y+Math.sin(v+w)*1.35};if(open(c.x,c.y)&&walkable(p,c)){m=c;break}}
  n.glad=0;n.lig=0;if(m&&dist(n,m)>.45){vaksTil(n,m,6.6,d);n.bange=.4}else{vaksStaa(n,d);vaksSe(n,h,d);n.bange=1}return true}

/* ---------- Opgaven: Sporet i skoven ---------- */
nyeOpgaver({id:'hund',who:'edda',open:'skov',need:'n1',lejr:1,foerst:1,naar:()=>H.lvl>=VAKS.lv&&!vaksVen(),klaret:()=>vaksVen(),n:'Sporet i skoven',type:'spor',a:'skov',f:0,
  t:'Vaks lå ikke ved bålet i morges. Der er kun spor efter ham, ud ad porten og mod Den døde skov. Han har aldrig før forladt mig om natten. Find ham.',
  d:'Han valgte dig. Det gør han kun én gang.',
  get go(){const s=G.sporet;return s&&s.g===G.g?HUNDORD[s.fase]||HUNDORD.spor:HUNDORD.spor},r:{xp:1,item:it(2)},saet:q=>hundSaet(q)});
const HUNDORD={spor:'Følg sporene efter Vaks',fundet:'Gå hen til Vaks',vent:'Gå hen til Vaks',kamp:'Hold dem væk fra Vaks',baand:'Tag halsbåndet',kald:'Gå hen til Vaks',valg:'Gå hen til Vaks'};
/* er han væk fra lejren? Ja, når Edda har opgaven til en, og til den er klaret */
const hundVaek=()=>!!H&&!H.laan&&!vaksVen()&&((H.q&&H.q.hund||{}).s===1||canTake(Q.hund));
/* stedet er altid det samme: et stykke fra vejen, langt nok inde til at man har noget at følge */
function hundSted(){const r=rng(seedOf('sporet i skoven')),q=G.gates.find(g=>g.til==='mark')||G.start,D=udFelt(naa(q.x,q.y)?q:taet(q,2)),V=G.vejAf,M=HUNDM,F=[...G.gates,G.way,...G.plads,...lysSteder(G.area)].filter(Boolean);let b=null;
  for(let n=0,l=1;!b&&n<6000;n++){if(n%700===699)l*=.8;const x=6+Math.floor(r()*(N-13)),y=6+Math.floor(r()*(N-13)),k=y*N+x,s={x:x+.5,y:y+.5};if(D[k]<M.skridt[0]*l||D[k]>M.skridt[1]/l||V[k]<M.vej*l||!udFri3(x,y)||F.some(o=>dist(o,s)<M.luft*l))continue;b=s}return b}
const hundNpc=(o)=>{const n={k:'npc',tavs:1,a:0,T:{r:.3},seed:4,walk:0,mv:0,lk:{wr:null,wl:null},wind:0,hurt:0,...o};G.npcs.push(n);return n};
function hundSaet(q){if(G.area!=='skov'||!G.land||!G.vejAf||!G.naas||G.sporet&&G.sporet.g===G.g)return;const m=hundSted();if(!m)return;const M=HUNDM,S_=G.sporet={g:G.g,q,x:m.x,y:m.y,fase:'spor',n:0,t:0,V:[],L:[]};
  const alm=new Set((G.flokke||[]).flatMap(c=>c.sted?[]:c.foes||[]).filter(e=>!e.el));G.foes=G.foes.filter(e=>dist(e,m)>M.ryd||!alm.has(e)||e.awake);G.pots=G.pots.filter(o=>dist(o,m)>2.4);G.hs&&G.hs.push({x:m.x,y:m.y});
  S_.ejer=hundNpc({id:'ejer',look:'knight',n:'',x:m.x,y:m.y,a:2.6,dead:3,laa:1,seed:7});
  G.props.push({m:'bones',x:m.x-1.7,y:m.y-1.1,r:1,s:.8});
  const v=hundNpc({id:'dyr',hund:1,look:'ulv',n:'Vaks',x:m.x+.95,y:m.y+.55,a:-2.4,tint:[.42,.27,.15,.6],sc:.6,lig:1,T:{r:.35}});S_.v=v;
  const p=G.p&&naa(G.p.x,G.p.y)?G.p:G.start,D=udFelt(m),V=D[(p.y|0)*N+(p.x|0)]>0?udStroem(()=>udNed(D,p.x,p.y)):[];
  if((H.q.hund||{}).fundet||V.length<M.station*2){S_.fase='fundet';hundMaerke(m);return}
  for(let i=3;i<V.length-3;i+=M.spor){const a=V[i],b=V[Math.min(V.length-1,i+3)],o=V[Math.max(0,i-2)];S_.V.push({x:(a.x*2+b.x+o.x)/4,y:(a.y*2+b.y+o.y)/4,a:Math.atan2(b.y-o.y,b.x-o.x),i})}
  for(let i=M.station;i<V.length-6;i+=M.station)S_.L.push({x:V[i].x,y:V[i].y,i});hundMaerke(S_.L[0]||m)}
/* ét mærke ad gangen: det næste sted på sporet */
function hundMaerke(m){const S_=G.sporet;G.markers=(G.markers||[]).filter(k=>k!==S_.mk);S_.mk=m?{x:m.x,y:m.y,q:'hund'}:null;if(m)G.markers.push(S_.mk);if(typeof ruteT!=='undefined')ruteT=-99;goal()}
const hundFase=(f,t=0)=>{G.sporet.fase=f;G.sporet.t=t};
function hundTikM(d){const S_=G.sporet,p=G.p,v=S_.v,M=HUNDM;if(p.dead)return;if((H.q.hund||{}).s!==1){if(S_.fase!=='slut'){S_.fase='slut'}return}S_.t-=d;if(v.goe>0)v.goe-=d;
  if(S_.mk&&!G.markers.includes(S_.mk))G.markers.push(S_.mk);
  if(S_.fase==='spor'){for(let i=S_.L.length;i-->S_.n;)if(dist(S_.L[i],p)<M.naer){if(!S_.n)tale('','','Potespor. Han har løbet, og han er ikke stoppet.');S_.n=i+1;SFX.item();hundMaerke(S_.L[S_.n]||S_);break}
    if(dist(S_,p)<8){hundFase('fundet');qs('hund').fundet=1;hundMaerke(S_);vaksLyd(v,'vaks_klynk',1.3);tale('','','Der ligger en kriger mellem rødderne. Vaks ligger hos ham og rejser sig ikke.');persist()}return}
  if(S_.fase==='fundet'){if(dist(S_,p)<2.7&&!vaagne(p,7).length){hundFase('vent',2.6);v.lig=0;vaksSe(v,p,1);tale('','','Han vil ikke gå. Og der kommer nogen mellem træerne.',1);vaksGoe(v,'vaks_brum')}return}
  if(S_.fase==='vent'){vaksSe(v,p,d);if(S_.t<0){hundFase('kamp',M.hold);S_.goe=.6;const o=S_.o={x:S_.x,y:S_.y};G.hold={q:{n:S_.q.n,done(){G.hold=null;hundVandt()}},o,t:M.hold,w:.4,stille:1};goal()}return}
  if(S_.fase==='kamp'){const e=vaagne(v,11).sort((a,b)=>dist(a,v)-dist(b,v))[0];vaksStaa(v,d);if(e){vaksSe(v,e,d);if((S_.goe-=d)<0){S_.goe=rnd(2,4);vaksGoe(v,R()<.35?'vaks_brum':'vaks_goe')}}if(!G.hold){hundFase('fundet');v.lig=1}return}
  if(S_.fase==='baand'){vaksStaa(v,d);vaksSe(v,p,d);return}
  if(S_.fase==='kald'){if(S_.t>0){vaksStaa(v,d);vaksSe(v,S_.m,d);return}if(!S_.fremme){if(vaksTil(v,S_.m,1.5,d)||dist(v,S_.m)<1.2)S_.fremme=1}else{vaksStaa(v,d);vaksSe(v,S_.m,d)}S_.mk.x=v.x;S_.mk.y=v.y;
    if(S_.t<-1.6&&dist(v,p)<2.5){hundFase('valg',1.5);vaksGoe(v,'vaks_brum',1.3)}return}
  if(S_.fase==='valg'){vaksStaa(v,d);if(S_.t>.5)vaksSe(v,S_.m,d);else{if(!S_.nej){S_.nej=1;vaksGoe(v,'vaks_goe',1.2);ring(S_.m.x,S_.m.y,3,[.5,.2,1],0x8a4aff,1,.7);burst(S_.m,20,['#8a5aff','#2a1040'],3,40)}vaksSe(v,p,d)}if(S_.t<0)hundSlut()}}
function hundVandt(){const S_=G.sporet,v=S_.v;for(const e of vaagne(G.p,14))if(!e.el)e.hp>0&&hitFoe(e,99,0,0,{ally:1});hundFase('baand');SFX.frit&&SFX.frit();const c=taet({x:S_.x-.9,y:S_.y+.4},.5),o={x:c.x,y:c.y,m:'gem',s:1.1,lab:'Halsbåndet',q:'hund',on(){if(o.used)return;o.used=1;G.things=G.things.filter(t=>t!==o);SFX.item();hundKald()}};G.things.push(o);hundMaerke(o);tale('','','Så blev der stille. I krigerens hånd ligger et slidt halsbånd med et navn: Vaks.');vaksGoe(v)}
function hundKald(){const S_=G.sporet,p=G.p,M=HUNDM;let b=null;for(const r of[M.moerke,7,5.5,4])for(let i=0;i<16&&!b;i++){const a=Math.atan2(S_.y-p.y,S_.x-p.x)+(i%2?1:-1)*Math.ceil(i/2)*TAU/16,c={x:S_.x+Math.cos(a)*r,y:S_.y+Math.sin(a)*r};if(open(c.x,c.y)&&walkable(S_.v,c)&&udFri3(c.x|0,c.y|0))b=c}
  S_.m=b||{x:S_.v.x+1.5,y:S_.v.y};S_.fremme=0;hundFase('kald',2.4);hundMaerke(S_.v);SFX.torden&&SFX.torden(.4);
  if((H.boss||{}).stemme)tale('','','Noget kalder fra mørket med en død stemme. Vaks løfter hovedet.');else tale('Stemmen','stemme','Kom, lille hund. Din herre er her hos mig. Her er varmt.')}
function hundSlut(){const S_=G.sporet,v=S_.v,q=S_.q;H.vaks=1;DB.vaks=1;hundFase('slut');hundMaerke(null);G.npcs=G.npcs.filter(n=>n!==v);const n=vaksInd(2);Object.assign(n,{x:v.x,y:v.y,a:v.a,glad:0});complete(q);n.dv=v.a;n.dans=2.4;vaksLyd(n,'vaks_glad');tale('','','Vaks vender ryggen til mørket og sætter sig ved din side. Fra nu af går han med dig.');
  later(9,()=>besked('Vaks går med dig','Han henter det guld, du løber fra','#ffd75e',6),1);persist()}

/* ---------- Samlet ---------- */
HOOK.push((t,d)=>{if(!H||!G)return;
  if(t==='build'){G.hoens=[];G.vaksVaek=G.area==='camp'&&hundVaek();G.vaksSpor=null;return}
  if(t==='enter'){hoensInd();if(H.laan)return;
    if(G.area==='camp'){if(G.vaksVaek){const q=(G.gates||[]).find(g=>g.ud)||(G.gates||[])[0],s=q&&vejTil(luft(20,22.4),q);if(s&&s.length>4)G.vaksSpor=s.map((a,i)=>{const b=s[Math.min(s.length-1,i+2)],o=s[Math.max(0,i-1)];return{x:(a.x*2+b.x+o.x)/4,y:(a.y*2+b.y+o.y)/4,a:Math.atan2(b.y-o.y,b.x-o.x)}}).filter((_,i)=>i%2===0&&i>0)}
      else if(H.vaks===1){H.vaks=2;later(1.6,()=>{tale('Edda','edda','Der er du, gamle dreng. Kom, så får du dit bånd på igen. Han er din nu. Pas på ham, så passer han på dig.');for(const n of G.npcs)if(n.hund){n.baand=1;n.glad=1.6}SFX.item();persist()},1)}return}
    G.npcs=G.npcs.filter(n=>!n.foelger);if(vaksMed()&&!H.vaksT){if(window.M3&&M3.ogsaa)M3.ogsaa(['hund']);vaksInd(2)}return}
  if(t==='item'&&d&&d.q===4&&d.k!=='gem'){const n=vaksNu();if(n&&!n.vaek&&n.foelger)vaksDans();return}
  if(t!=='tick'||G.mode!=='play'||!G.p||H.laan)return;
  for(const h of G.hoens||[])hoeneTik(h,d);
  if(G.sporet&&G.sporet.g===G.g&&G.sporet.fase!=='slut')hundTikM(d);
  if(G.area==='camp'){const n=vaksNu();if(n&&H.vaks>1)n.baand=1;if(H.vaksT)vaksSalgTik(d);return}
  const n=G.npcs.find(q=>q.foelger);if(n){n.side=n.side||1;vaksTik(n,d)}else if(!H.vaksT&&vaksMed()&&every('vaksInd',1)&&!(H.q&&H.q.hund&&H.q.hund.s===1))vaksInd(2);
  if(H.vaksT||H.lvl>=VAKS.salg.lv)vaksSalgTik(d)});

/* sporene i asken og mørket, der kalder. gfx.js kalder denne for hvert billede */
const tegnVa=window.livTegn;window.livTegn=(X,t)=>{if(tegnVa)tegnVa(X,t);if(!G||!G.p||G.mode==='title')return;const{bb,dd,db,part,light}=X,p=G.p;
  const pote=(q,c,v)=>{const u=Math.cos(q.a),s=Math.sin(q.a);for(const[l,b]of[[-.34,.15],[0,-.15],[.34,.15]]){const x=q.x+u*l-s*b,y=q.y+s*l+u*b;db.add(x,.02,y,.15,0,[.06,.03,.01],1,Math.min(1,v));for(const w of[-.6,0,.6])db.add(x+Math.cos(q.a+w)*.15,.02,y+Math.sin(q.a+w)*.15,.065,0,[.06,.03,.01],1,Math.min(1,v));dd.add(x,.045,y,.3,0,c,6,v,x,.2);dd.add(x+u*.14,.045,y+s*.14,.2,0,c,6,v*.9,y,.2)}};
  if(G.vaksSpor&&G.area==='camp')for(const q of G.vaksSpor){const e=dist(q,p);if(e<11)pote(q,[1,.62,.22],1.5*clamp((11-e)/3,0,1))}
  const S_=G.sporet;if(!S_||S_.g!==G.g||S_.fase==='slut')return;
  if(S_.V.length&&S_.fase==='spor'){const til=(S_.L[S_.n]||{i:1e9}).i+4;for(const q of S_.V){const e=dist(q,p);if(q.i>til||e>13)continue;pote(q,[1,.62,.22],(q.i>til-HUNDM.station-4?1.15+.25*Math.sin(t*2.4+q.i):.6)*clamp((13-e)/3,0,1))}}
  if(S_.m&&(S_.fase==='kald'||S_.fase==='valg')){const m=S_.m,c=[.5,.2,1],v=S_.nej?Math.max(0,S_.t*2):1;dd.add(m.x,.05,m.y,1.7,0,[.02,0,.05],1,.9*v);dd.add(m.x,.06,m.y,1.9,0,c,4,(.5+.2*Math.sin(t*2))*v,-t*.3);bb.add(m.x,1.1,m.y,1.5,2.2,[.12,.03,.25],3,.8*v,t*.1);bb.add(m.x,1.2,m.y,.9,1.6,c,1,.35*v);light(m.x,1.4,m.y,0x7a3aff,7*v);if(Math.random()<.4)part.add(m.x+Math.random()*1.6-.8,Math.random()*2,m.y+Math.random()*1.6-.8,c,.07)}};
