/* DREADFALL: korte filmscener. De spiller kun første gang: kæmpen bag klitterne, klostret i det fjerne, mødet med de store bosser, og når historien er slut.
   Mens en scene kører, står spillet stille, så ingen kan slå. Kun knappen "Spring over" (eller Escape) springer over. Styrepinden og slagknappen kan
   holdes eller gribes imens uden at røre scenen, og de virker, så snart den er slut. Åbner menuen, venter scenen. Scenerne kan slås fra under Spil. Tegningen flytter kun kameraet (o.film i gfx.js).
   En scene er en række klip: {l: sekunder, fra, til, start(), ord, navn, sig: linjer på dansk, som fortælleren læser (fortael.js)}. Et kamera er {x,y,h,hv,el,az}: hvor det kigger hen, hvor højt,
   hvor mange felter der er i billedet fra top til bund, og vinklerne ned og rundt i grader (rundt regnes fra spillets eget kamera). */
const FILMREG={ro:.3,ind:1.55,naer:2.75,ud:.85,pause:1.1,luft:.45,laes:.04,laesMin:3.4};
let FILM=null;
const GR=Math.PI/180,filmTil=()=>DB.opt.film!==false;
/* de scener, der hører til en boss: under er linjen under navnet, side er den side, kameraet kommer fra, og s er figurens størrelse */
const FILMBOSS={
  boss:{a:'kloster',under:'Han lånte dybet en klokke. Det beholdt hans mund.',side:1,s:1.25,op:.15,klip:'ring',lyd(){SFX.klokke&&SFX.klokke()}},
  demon:{a:'glod',under:'Broks bror. Han lovede sig selv, at det kun var for en tid.',side:-1,s:1.6,klip:'raab',lyd(){SFX.boom()}},
  stemme:{a:'hjerte',under:'Den har kaldt på dig fra den første nat',side:1,s:1.35,op:.6,klip:'call',lyd(){SFX.zap()}},
  skipper:{under:'Færgen sejler stadig. Den tager bare ingen med hjem.',side:-1,s:1.25,klip:'raab'},
  ysra:{a:'by',under:'Hun sang, så noget værre ikke skulle høre jer',side:1,s:1.3,op:.75,klip:'rain',lyd(){SFX.zap()}},
  urulv:{under:'Vinteren har fået tænder',ord:'Den løfter hovedet. Sneen holder op med at falde.',side:-1,s:1.15,klip:'raab'},
  lytter:{a:'taarn',under:'Den har hørt alt, hvad du har sagt ved bålet',side:1,s:1.35,op:.85,klip:'call',lyd(){SFX.klokke&&SFX.klokke()}},
  kolos:{under:'Den bar klokken op ad skrænten og fik aldrig lov at hvile',kz:1},
  rod:{under:'Den er ældre end skoven, den holder fast i',kz:1},
  slagge:{under:'Alt det, Kharn smed væk',kz:1}};

/* ---------- Filmen kører ---------- */
const filmEl=()=>{let n=$('film');if(!n){n=document.createElement('div');n.id='film';n.hidden=true;n.innerHTML='<div class="fsort"></div><div class="fbar o"><button id="filmN"><span></span></button><button id="filmX"><span></span></button></div><div class="fnavn"><b></b><span></span></div><div class="fbar u"><p></p></div>';document.body.insertBefore(n,$('fps'));
  const paa=(id,f)=>n.querySelector(id).addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();if(FILM&&FILM.t>=FILMREG.ro)f()});
  paa('#filmX',()=>filmSlut(1));paa('#filmN',()=>{if(FILM.kt>.35)filmKlip(FILM.i+1)})}return n};
const kamMix=(a,b,k)=>{const o={};for(const n in a)o[n]=a[n]+(b[n]-a[n])*k;return o};
// til: skub figuren så mange felter til højre i billedet, så navnet har plads til venstre
const kamAf=q=>{const az=(45+(q.az||0))*GR,t=q.til||0;return{x:q.x-Math.sin(az)*t,y:q.y+Math.cos(az)*t,h:q.h??1,hv:q.hv,el:(q.el??47)*GR,az}};
function filmStart(o){if(FILM||!G.p)return;const n=filmEl();FILM={t:0,i:-1,kt:0,mv:G.p.mv,...o,hjem:GFX.kamNu()};n.hidden=false;n.querySelector('.fsort').style.opacity=o.sort?1:0;$('filmX').firstChild.textContent=tr(o.slut?'Spring slutningen over':'Spring over');$('filmN').hidden=!o.slut;$('filmN').firstChild.textContent=tr('Næste');document.body.classList.add('film');filmKlip(0)}
function filmKlip(i){const F=FILM,K=F.klip[i];if(!K)return filmSlut(0);F.i=i;F.kt=0;if(K.start)K.start(F);const kam=q=>q==='hjem'?F.hjem:kamAf(q);const g=q=>typeof q==='function'?q():q;F.fra=kam(g(K.fra));F.til=kam(g(K.til));const n=filmEl(),p=n.querySelector('.u p'),b=n.querySelector('.fnavn');
  if(K.ord!==undefined){p.classList.remove('ind');void p.offsetWidth;p.innerHTML=K.ord;p.classList.add('ind')}
  b.classList.toggle('ind',!!K.navn);if(K.navn){b.firstChild.textContent=K.navn[0];b.lastChild.textContent=K.navn[1]}b.classList.toggle('stor',!!K.stor)}
function filmSlut(sprunget){const F=FILM;if(!F)return;FILM=null;const n=filmEl();n.hidden=true;document.body.classList.remove('film');for(const q of n.querySelectorAll('.ind'))q.classList.remove('ind');if(G.p)G.p.mv=0;if(F.efter)F.efter(!!sprunget)}
const filmMyk=k=>k*k*(3-2*k);
function filmTik(dt,dry){const F=FILM,K=F.klip[F.i];F.t+=dt;F.kt+=dt;G.t+=dt;if(G.p)G.p.mv=0;for(const e of G.foes)e.mv=0;
  // ringe, gnister og støv lever videre, mens alt andet står stille
  for(const f of G.fx){f.l-=dt;if(f.ring||f.bolt||f.stjerne||f.lyn)continue;f.x+=f.vx*dt;f.y+=f.vy*dt;f.z+=f.vz*dt;f.vz-=330*dt;if(f.z<0){f.z=0;f.vx*=.5;f.vy*=.5;f.vz=0}}G.fx=G.fx.filter(f=>f.l>0);
  if(F.hver)F.hver(dt);
  const k=Math.min(1,F.kt/K.l),q=kamMix(F.fra,F.til,(K.jaevn?(x=>x):filmMyk)(k));q.az+=Math.sin(F.t*.9)*.004;q.el+=Math.sin(F.t*1.3)*.003;
  if(F.sort){const s=FILMREG.luft,v=Math.max(0,1-F.kt/s,K.haard?0:1-(K.l-F.kt)/s);filmEl().firstChild.style.opacity=clamp(v,0,1).toFixed(2)}
  GFX.frame(G,dt,{shake:calm||!DB.opt.shake?0:shake,dry,film:q});X.setTransform(1,0,0,1,0,0);X.clearRect(0,0,cv.width,cv.height);
  if(F.kt>=K.l)filmKlip(F.i+1)}
const filmVis=v=>{filmEl().hidden=!v;document.body.classList.toggle('film',!!v)};
const tickFilm=tick;tick=function(dt,dry){if(!FILM)return tickFilm(dt,dry);const F=FILM,her=G.area+'/'+G.f;
  // en menu (eller et opkald, der åbner den) sætter scenen på pause. Er man rejst væk imens, er den slut
  if(G.mode==='pause'){if(!F.pause){F.pause=her;filmVis(0)}return tickFilm(dt,dry)}
  if(G.mode!=='play'||F.pause&&F.pause!==her){filmSlut(1);return tickFilm(dt,dry)}
  if(F.pause){F.pause='';filmVis(1)}shake=Math.max(0,shake-dt*34);filmTik(dt,dry)};
/* fingre på skærmen, mens en scene kører: styrepinden må gribes, slagknappen må holdes, og resten gør ingenting. Intet af det springer over */
document.addEventListener('pointerdown',e=>{if(!FILM||FILM.pause||e.target.closest&&e.target.closest('#filmX,#filmN'))return;if(e.target===cv&&e.pointerType!=='mouse')return;
  e.stopPropagation();const b=e.target.closest&&e.target.closest('#bHit');if(b){b.classList.add('on');held.hit=1}},true);
document.addEventListener('keydown',e=>{if(!FILM||FILM.pause||e.metaKey||e.ctrlKey||e.altKey||/^(arrow|[wasd]$)/i.test(e.key))return;e.stopPropagation();e.preventDefault();if(e.repeat)return;if(e.key==='Escape')filmSlut(1);else if(e.key===' ')held.hit=1},true);

/* ---------- Det, man ser langt væk i begyndelsen ---------- */
/* kameraet sænker sig, så man ser hen over klitterne. Slås scenerne fra, sker det stille, mens man går (magt.js og rolig.js) */
const filmFjern=(hv=17)=>({x:G.p.x-1.5,y:G.p.y-1.5,h:hv*.33,hv,el:11,az:0});
const gaarF=kaempeGaar;kaempeGaar=function(){if(FILM||!filmTil()||!iStart()||G.vandrer)return gaarF();const V=vandrNy();V.afbrudt=1;
  filmStart({hvem:'stemme',hver:d=>vandrTik(V,d),klip:[{l:1.3,fra:'hjem',til:()=>filmFjern(),ord:''},
    {l:4.2,fra:()=>filmFjern(),til:()=>filmFjern(16),sig:[[STARTT.ord[1],'stemme']],ord:`<b class="fj">${esc(tr('Stemmen'))}</b> ${esc(tr(STARTT.ord[1]))}`},
    {l:.9,fra:()=>filmFjern(16),til:'hjem',ord:''}]})};
/* fortælleren siger sin linje bagefter, mens man går videre, så den går ikke tabt, når man springer over */
const vejF=udsigtVej;udsigtVej=function(){if(FILM||!filmTil())return vejF();const U=G.udsigt={t:0,kig:1,x:G.p.x,y:G.p.y,film:1};SFX.vindstoed&&SFX.vindstoed();
  filmStart({klip:[{l:1.4,fra:'hjem',til:()=>filmFjern(20.5),ord:''},{l:2.6,fra:()=>filmFjern(20.5),til:()=>filmFjern(19),navn:[tr('Askeklostret'),'']},{l:.9,fra:()=>filmFjern(19),til:'hjem'}],
    efter(){if(G.udsigt===U)G.udsigt=null;tale('','',STARTT.oppe,1)}})};

/* ---------- Bosserne ---------- */
const filmFarve=e=>[farve(e),lys(e)];
function filmBoss(e){const B=FILMBOSS[e.k];if(!B||B.a&&landAf(G.area)!==B.a&&G.area!==B.a)return;H.film[e.k]=1;const navn=e.name||e.T.n,D=B.kz?KAEMPER[e.k]:BOSS[e.k]||{},ord=D.start?`<b class="fj">${esc(tr(navn))}</b> ${esc(tr(D.start).replace(/\n/g,' '))}`:esc(tr(B.ord||'')),p=G.p,a0=e.a,s=B.s||1,u=B.op||0;
  const slag=()=>{if(B.kz)return;const[c,l]=filmFarve(e);if(B.klip==='raab')e.raab=(e.raab||0)+1;else{e.klip=B.klip;e.wm=e.wind=1.5}F_.gest=1.5;(B.lyd||SFX.roar)();shake=Math.max(shake,12);for(let i=0;i<2;i++)ring(e.x,e.y,1.8+i*1.5,c,l,1+i,.5+i*.25);burst(e,16,e.T.gore,3,60);if(GFX.stoev)for(let i=0;i<7;i++)GFX.stoev(e.x+rnd(-1.4,1.4),e.y+rnd(-1.4,1.4),1.1)};
  const A=B.side||1,R_=FILMREG,F_={hvem:e.T.ansigt||e.k,efter(sprunget){e.a=a0;e.wind=0;e.klip=null;e.cd=Math.max(e.cd||0,R_.pause);if(!sprunget){e.sagt=1;e.fase=e.fase||0;const f=(D.start||'').split('\n')[0];if(tales[0]&&tales[0].t===f){tales=[];telling()}}},
    hver(dt){if(B.kz){if(e.kz.op<1)kzTik(e,dt);return}if(e.wind>0)e.wind=Math.max(.01,e.wind-dt);const v=(45+A*8)*GR,d=Math.atan2(Math.sin(v-e.a),Math.cos(v-e.a));e.a+=d*Math.min(1,dt*5)}};
  F_.klip=B.kz?[
      {l:2.3,fra:'hjem',til:()=>({...kzPos(0,8),h:3.5,hv:14,el:8,az:-10}),ord},
      {l:2.1,fra:()=>({...kzPos(0,2.2),h:3.4,hv:12,el:9,az:14,til:2.4}),til:()=>({...kzPos(0,2.2),h:3.9,hv:9.4,el:6,az:5,til:2.2}),sig:[B.under],navn:[tr(navn),tr(B.under)],start(){SFX.roar();shake=Math.max(shake,14)}},
      {l:R_.ud,fra:()=>({...kzPos(0,8),h:1.5,hv:15,el:30,az:0}),til:'hjem',ord:''}]
    :[{l:R_.ind,fra:'hjem',til:()=>({x:e.x,y:e.y,h:1.1*s+u,hv:6.6*s+u,el:26,az:A*30}),ord},
      {l:R_.naer,fra:()=>({x:e.x,y:e.y,h:1.25*s+u,hv:4.7*s+u*1.2,el:12,az:-A*24,til:.95*s}),til:()=>({x:e.x,y:e.y,h:1.35*s+u,hv:4*s+u*1.2,el:9,az:-A*10,til:.95*s}),sig:[B.under],navn:[tr(navn),tr(B.under)],start:slag},
      {l:R_.ud,fra:()=>({x:e.x,y:e.y,h:1*s,hv:7.5*s,el:32,az:-A*6}),til:'hjem',ord:''}];
  filmStart(F_)}
HOOK.push(t=>{if(t!=='tick'||FILM||!H||!G.boss||!G.boss.awake||G.boss.hp<=0||(H.film||(H.film={}))[G.boss.k])return;if(!FILMBOSS[G.boss.k]||G.p.dead)return;if(!filmTil())return;filmBoss(G.boss)});

/* ---------- Slutningen: man ser, hvad der blev af det, man valgte ---------- */
const SLUTORD={
  m4:{fred:'De døde på Gravmarken ligger stille nu. Nogen har plantet noget mellem stenene.',kraft:'På Gravmarken er der stadig fodspor om morgenen. De går samme vej som dig.'},
  roever:['Halvdan går vejen igennem hver aften med en lygte, hvis nogen er faret vild.','Huset ved vejen er tomt. Folk siger, at der boede to søskende.'],
  eg:['Den gamle eg har fået blade. Børnene har talt dem. Der er syv.','Den døde skov brænder stadig. Man kan se den fra muren om natten.','I Den døde skov er det første græs kommet op. Ingen tør træde på det.'],
  ovn:['Ovnene på Slaggemarken er kolde, og der bor svaler i den største.','Ovnene på Slaggemarken brænder endnu. Ingen siger højt, hvem der passer dem.','Slaggen er størknet. Man kan gå over den nu, hvis man går hurtigt.'],
  h6:{hav:'Havet går ud og kommer igen, som det skal. De druknede er gået hjem.',krone:'Havet gør, hvad du siger. Det spørger hver morgen.'},
  faerge:['Nede i gaderne under vandet brænder der én lygte.','Når vinden er rigtig, kan man høre en kvinde synge ude fra molen.'],
  saks:['På Hvidvidden løber en ung ulv foran sit eget spor. Den ser sig tilbage efter dig.','På Hvidvidden hyler de, når du går forbi. De kender støvlerne.','Navnet passer på Hvidvidden igen. Sneen var grå, så længe nogen kan huske.'],
  billede:['Somme tider, når du taler, er der lidt for længe stille bagefter. Som om nogen nikker.','Du taler ikke højt med dig selv mere. Det gør ingen, der har været deroppe.'],
  fanger:['Agnes og Torben spiser ved det samme bord. De taler ikke om nøglen.','Torben og Agnes spiser ved det samme bord. De taler ikke om nøglen.'],
  m8:{brok:'Brok nynner igen. Det er altid den samme sang, og den er til to.',moerke:'Brok spørger ikke. Han hamrer bare lidt hårdere, når du går forbi.'},
  m9:{ring:'Klokken ringer hver aften. Nu betyder det bare, at der er mad.',knus:'Der hænger ingen klokke over porten. Børnene tæller stjerneskud i stedet.'},
  i6:{fortael:'Du begynder forfra: Klokken i Askeklostret har ringet hver nat i tusind år. Langt mod nord er der nogen, der holder vejret.',tavshed:'Nogen spørger, hvad der skete deroppe. Du lægger en gren på bålet og siger ingenting.'}};
const slutLinje=k=>{const L=SLUTORD[k],q=(H.ch||{})[k],v=((H.valg||{})[k]||[])[0];return Array.isArray(L)?v?L[v-1]:L[2]||'':L[q]||''};
const SLUTDOM=['Der er altid en plads til dig ved ilden, og den er altid den varmeste.','De rykker lidt til side, når du sætter dig. Så rykker de tilbage igen.','Der er en plads til dig ved ilden. Den har været der hele tiden.'];
const slutDom=()=>{const n=vMild();return SLUTDOM[n>=VREG.mildt?0:n<=VREG.haardt?1:2]};
/* stederne: område, tid på dagen, de linjer, der hører til, porten, kameraet kører hen imod, og hvem der er der efter det valg, man traf */
const SLUTSTED=[
  {a:'mark',ur:'morgen',l:['m4','roever'],port:'kloster',vis:()=>(H.ch||{}).m4==='kraft'&&['skel','archer'],ud(m){if(harValgt('roever',1)){npcAt('halvdan',m.x-1.4,m.y+3.4).a=.9;G.lamps.push({x:m.x-2,y:m.y+3.9,s:1.3,h:1.2,lr:6,li:1.1});G.lights.push({x:m.x-2,y:m.y+3.9,r:6,i:1,c:'warm'})}}},
  {a:'skov',ur:'nat',l:['eg'],port:'dyb',mod:()=>harValgt('eg',1)&&G.shrines[G.shrines.length-1]},
  {a:'slagge',ur:'skumring',l:['ovn'],port:'glod',vis:()=>harValgt('ovn',2)&&['cult']},
  {a:'kyst',ur:'morgen',l:['h6','faerge'],port:'by',vis:()=>(H.ch||{}).h6==='krone'&&['druknet']},
  {a:'vidde',ur:'nat',l:['saks','billede'],port:'taarn',vis:()=>harValgt('saks',2)&&['rimulv'],ud(m){if(harValgt('saks',1)){const n={id:'dyr',k:'npc',look:'ulv',n:'',x:m.x-.6,y:m.y+3.6,a:.7,T:{r:.4},seed:3,walk:0,mv:0,lk:{wr:null,wl:null},wind:0,hurt:0,enc(){}};G.npcs.push(n)}}},
  {a:'camp',ur:'dag',l:['m8','fanger'],hos:'brok'},{a:'camp',ur:'skumring',l:['m9'],hos:'edda'},{a:'camp',ur:'nat',l:['i6'],hos:'helt'},{a:'camp',ur:'nat',l:[],dom:1,hos:'helt',ud2:1}];
const slutMaal=S=>S.hos==='helt'?G.p:S.hos?G.npcs.find(n=>n.id===S.hos)||G.p:S.mod&&S.mod()||G.gates.find(g=>g.til===S.port)||G.way||G.p;
const ILD={x:23.1,y:22.5,a:Math.atan2(21-22.5,22-23.1)};   // helten står ved bålet i lejren
function filmEpilog(){if(FILM||G.area!=='camp')return;const p0={x:G.p.x,y:G.p.y,a:G.p.a},ur0=H.ur,klip=[];let nu='camp';
  const sted=S=>{if(S.a!==nu||S.a!=='camp'){build(S.a,0);nu=S.a;G.mode='play';music(S.a);const v=S.vis&&S.vis()||[];G.foes=G.foes.filter(e=>v.includes(e.k)&&!e.name&&!(e.mods&&e.mods.length));G.valgsted=null;G.gaade=null;G.pots=[];G.chests=[];G.omg=omgTom();G.allies=[];if(S.a!=='camp')G.p.x=G.p.y=2}H.ur=DOGN.faser[S.ur].fra+.03;if(nu==='camp')Object.assign(G.p,ILD)};
  for(const S of SLUTSTED){const T=S.l.map(slutLinje).filter(Boolean);if(S.dom)T.push(slutDom());if(!T.length)continue;let m;
    const i=klip.length;klip.push({l:Math.max(FILMREG.laesMin,1.5+tr(T.join('\n')).length*FILMREG.laes),jaevn:1,sig:T,ord:T.map(l=>esc(tr(l))).join('<br>'),start(){sted(S);m=slutMaal(S);if(S.ud)S.ud(m)},
      fra:()=>S.ud2?{x:22,y:21.6,h:1.2,hv:7,el:20,az:14}:S.hos==='helt'?{x:22.2,y:21.8,h:1.1,hv:7.6,el:22,az:34}:S.hos?{x:m.x,y:m.y,h:1.1,hv:7.5,el:20,az:i%2?-24:24}:{x:m.x+.5,y:m.y+3.4,h:1.6,hv:11.5,el:24,az:i%2?-26:26},
      til:()=>S.ud2?{x:22,y:21.6,h:1.2,hv:10,el:30,az:4}:S.hos==='helt'?{x:22.2,y:21.8,h:1.2,hv:6.4,el:16,az:20}:S.hos?{x:m.x,y:m.y,h:1.2,hv:6,el:17,az:i%2?-8:8}:{x:m.x+.2,y:m.y+1.6,h:1.8,hv:8.6,el:16,az:i%2?-6:6}})}
  const min=Math.round((H.time||0)/60),tal=tr('Niveau {0}, {1} fældet, {2} minutter i dybet').replace('{0}',H.lvl).replace('{1}',fmt(H.kills||0)).replace('{2}',min);
  klip.push({l:6.5,stor:1,start(){sted({a:'camp',ur:'nat'})},haard:1,fra:()=>({x:22,y:21.6,h:1.2,hv:10,el:30,az:4}),til:()=>({x:22,y:22.4,h:1,hv:25,el:47,az:0}),navn:['DREADFALL',tal],sig:['Historien er slut, men dybet er ikke.'],ord:esc(tr('Historien er slut, men dybet er ikke.'))});
  H.film.slut=1;persist();
  filmStart({klip,slut:1,sort:1,efter(){H.ur=ur0;go('camp',0);Object.assign(G.p,p0);persist();const s=G.slutTale;G.slutTale=null;if(s)tale(...s)}})}
const chooseFilm=choose;choose=function(q,c){chooseFilm(q,c);if(q.id!==STORY[STORY.length-1].id||!filmTil()||H.film.slut)return;const s=['',q.valg.who,c[2]+'\nHistorien er slut, men dybet er ikke.',1];later(.5,()=>{if(G.area!=='camp')return;tales=[];telling();filmEpilog();G.slutTale=s},1)};
const valgTabFilm=valgTab;valgTab=function(){const h=valgTabFilm();if(!H.ch||!H.ch[STORY[STORY.length-1].id])return h;return h.replace('</section>',`${G.area==='camp'?'<button class="btn" data-do="slutfilm">Se slutningen igen</button>':'<p class="hint">Slutningen kan ses igen hjemme i lejren.</p>'}</section>`)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-do=slutfilm]');if(!b)return;SFX.ui();closeAll();filmEpilog()});
const optFilm=window.extraOpt;window.extraOpt=()=>(optFilm?optFilm():'')+`<button class="tog${filmTil()?' on':''}" data-tog="film" role="switch" aria-checked="${filmTil()}">Korte filmscener<i></i></button>`;
