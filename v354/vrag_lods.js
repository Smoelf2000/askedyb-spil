/* DREADKNELL del 2, akt 4: Lodsen ved Klokkens ror og Skibsormen i Hvalens bug.
   LODSEN har ledt hundrede skibe hertil, og sådan slår hun også: hun kaster anker, hun sender skibe ind i rækker, og fra anden fase viser hun kursen.
   Lodsens kurs (vkkurs): havet står over hele gulvet undtagen i et lys, der flytter sig. Prikkerne på gulvet viser, hvor lyset er på vej hen. Gå med det. Bagefter er hun åben. I sidste fase vender lyset undervejs.
   SKIBSORMEN er et hoved med en skal, og kroppen følger det spor, hovedet har gået (e.vkSpor, tegnes i vrag_ting.js). Kroppen gør ingen skade. Tallene står i VKB. Angrebene er almindelige angreb i TRAEK (bosser.js) og SAERSLAG (saerslag.js). */
const VKB={kurs:{klar:1.7,tid:6.2,fart:2.5,r:1.95,bane:3.3,skade:.36},anker:{n:3,r:1.7,v:.78,skade:.75},skibe:{b:1.15,r:15,v:1.15,hver:.42,skade:1.05},grav:{r:2.5,v:1,skade:1.15},led:9};
/* banen er en cirkel om midten af salen. Kan den ikke gås hele vejen rundt, bliver den mindre */
function vkBane(e,g){const r=G.rooms&&G.rooms.find(r=>e.x>=r.x&&e.x<r.x+r.w&&e.y>=r.y&&e.y<r.y+r.h),c=r?{x:r.x+r.w/2,y:r.y+r.h/2}:{x:e.x,y:e.y};for(let R_=VKB.kurs.bane;R_>1.2;R_-=.3){let ok=1;for(let i=0;i<20&&ok;i++)ok=frit(c.x+Math.cos(i*TAU/20)*R_,c.y+Math.sin(i*TAU/20)*R_);if(ok)return{...c,R:R_,a:Math.atan2(g.y-c.y,g.x-c.x)}}return{...c,R:1.2,a:0}}
function vkKurs(e){const K=VKB.kurs,B=vkBane(e,G.p),s=R()<.5?1:-1,w=K.fart/B.R,vend=(e.fase||0)>1?K.tid*rnd(.42,.58):99,klar=e.wind+saerTid(K.klar-1);
  const vej=t=>{const q=Math.max(0,t-klar),l=q<vend?q:2*vend-q,a=B.a+s*w*l;return{x:B.x+Math.cos(a)*B.R,y:B.y+Math.sin(a)*B.R}};
  lever(e,{form:'sikker',tegn:'vkkurs',x:B.x,y:B.y,r:RUM+9,hul:[{...vej(0),r:K.r}],klar,l:klar+K.tid,sk:e.dmg*K.skade,vej,f(z,dt){const p=vej(z.t);z.hul[0].x=p.x;z.hul[0].y=p.y;if(z.t>=z.klar&&!z.gik){z.gik=1;SFX.boom();if(SFX.plask)SFX.plask();shake=Math.max(shake,12)}if(z.gik&&every('vkKurs',.16)){const a=R()*TAU,d=K.r+.6+R()*4;vand(p.x+Math.cos(a)*d,p.y+Math.sin(a)*d)}},ud(z){const p=vej(z.t+.5);return[p.x,p.y]}})}

del2Med(()=>{
  nyHerre('lods',{over:'ysra',tal:{n:'Lodsen',fig:'d_soester',look:'stemme',ny:'ysra',ansigt:undefined,farve:[.55,1.05,1.05,.62],tint:undefined,kalder:'vk_mand',hp:4000,dmg:21,spd:2,xp:760,fc:[.2,.85,.75],lc:0x35d8c0,hex:'#8ff0dc',gore:['#8ff0dc','#24403e']},roest:'sten',
    start:'Du er kommet uden skib. Det er der ikke mange, der gør.',
    faser:[{ned:1,t:['snit','vkanker','boelge'],cd:1},{ned:.62,t:['vkskibe','vkanker','snit','grave','boelge'],cd:.85,sig:'Hold kursen! Hold kursen, og hold op med at spørge!'},{ned:.32,t:['vkskibe','boelge2','vkanker','malstroem','vkskibe'],cd:.68,sig:'Jeg har fået dem alle sammen i havn. Alle sammen!'}],
    bog:['Hun spurgte om vej hundrede gange, og hundrede gange fik hun et svar, der passede.','Når havet står over gulvet, så følg lyset. Det går langsommere end dig.']});
  nyHerre('vk_orm',{over:'hald',tal:{n:'Skibsormen',fig:'mosekrabbe',look:'imp',vk:'orm',ansigt:undefined,farve:[1.25,1.05,.9,.7],sc:1.75,kalder:'druknet',hp:2500,dmg:22,spd:2.7,r:.85,fc:[1,.6,.42],lc:0xffa070,hex:'#ffc0a0',gore:['#c89080','#efe0c8'],xp:380},roest:'boble',
    faser:[{ned:1,t:['bid','storm','spyt','bid'],cd:1},{ned:.5,t:['storm2','spyt','bid','grave','storm'],cd:.75,sig:'Træet knager. Det er ikke skibet, der bevæger sig.'}],
    bog:['Den har spist et helt skib indefra. Sømmene spyttede den ud.','Når den er gået gennem gulvet, så gå væk fra de røde ringe. Den kommer op i den sidste.']});
  Object.assign(TRAEK,{
    // tre ankre falder efter hinanden, dér hvor man står. Går man hele tiden, rammer ingen af dem
    vkanker:{v:.55,klip:'rain',start(){},slut(e){const K=VKB.anker;for(let i=0;i<K.n;i++)snart(e,i*.5,()=>{const p=G.p;if(p.dead)return;const x=p.x,y=p.y;varsl(e,{x,y,r:K.r,l:saerTid(K.v),skade:K.skade,sidst(){crush(x,y,K.r);SFX.boom();shake=Math.max(shake,8);vand(x,y);G.fx.push({bolt:1,x:e.x,y:e.y,x2:x,y2:y,l:.3,sd:i*7,c3:farve(e),lc:lys(e)})}})});e.cd=2.1},aaben:1.1},
    // skibene kommer ind fra den ene side til den anden. Hvert andet spor er tomt
    vkskibe:{v:1.15,klip:'call',start(e,g){const K=VKB.skibe,a=vinkel(e,g),n=[-Math.sin(a),Math.cos(a)],s=R()<.5?1:-1;e.vkS=[];for(let i=0;i<5;i++){const o=(i-2)*s*2.35,z={form:'linje',x:e.x-Math.cos(a)*5+n[0]*o,y:e.y-Math.sin(a)*5+n[1]*o,a,r:K.r,b:K.b,skade:K.skade,l:e.wind+i*saerTid(K.hver)};varsl(e,z);e.vkS.push([z,i*saerTid(K.hver)])}},
      slut(e){for(const[z,t]of e.vkS)snart(e,t,()=>{SFX.boom();if(SFX.plask)SFX.plask();shake=Math.max(shake,8);for(let i=0;i<7;i++)vand(z.x+Math.cos(z.a)*i*2.1,z.y+Math.sin(z.a)*i*2.1);lynS(e,z.x,z.y,z.x+Math.cos(z.a)*z.r,z.y+Math.sin(z.a)*z.r,.3,t*9)})},aaben:1.7},
    vkkurs:{v:1,klip:'ring',start(e){vkKurs(e)},slut(){},aaben:2.4},
    // ormen går gennem plankerne og kommer op tre steder
    vkgrav:{v:.9,klip:'slam',start(e){varsl(e,{x:e.x,y:e.y,r:1.6,skade:.4})},slut(e){const K=VKB.grav,n=(e.fase||0)>0?3:2,v=saerTid(K.v);SFX.crack();burst(e,20,['#5a4030','#2a1c12'],4,20);e.saerL={k:'vkgrav',t:0};e.usyn=1;e.vkSpor=[];let sidst=null;
      for(let i=0;i<n;i++)G.acts.push({t:i*.8,af:e,f(){if(!(e.hp>0)||!e.saerL)return;const p=G.p,q=friVed(p.x,p.y,2.4)||[e.x,e.y];varsl(e,{x:q[0],y:q[1],r:K.r,l:v,skade:K.skade,sidst(){if(!(e.hp>0))return;crush(q[0],q[1],K.r);SFX.boom();shake=Math.max(shake,11);burst({x:q[0],y:q[1]},18,['#5a4030','#c89080'],4,24);if(i===n-1&&e.saerL){e.x=q[0];e.y=q[1];e.vkSpor=[];saerSlut(e);aabn(e,2.3)}}})}})},aaben:0}});
  saerGang.vkgrav=(e,L)=>{if(L.t>7)saerSlut(e)};
  for(const[b,o]of Object.entries({lods:{k:'vkkurs',n:'Lodsens kurs',raad:'Gå med lyset. Prikkerne viser, hvor det er på vej hen'},vk_orm:{k:'vkgrav',n:'Gennem kølen',raad:'Gå væk fra hver rød ring. Den kommer op i den sidste'}})){SAERSLAG[b]=o;RAAD[o.k]=o.raad;BOSS[b].faser=BOSS[b].faser.map((f,i)=>i?{...f,t:medSaer(f.t,o.k,i)}:f)}
  Object.assign(RAAD,{vkanker:'Bliv ved med at gå. Ankrene falder, hvor du lige stod',vkskibe:'Skibene kommer ét ad gangen. Gå hen, hvor det første lige er sejlet'});
  Object.assign(GENSYN,{lods:{tab:['Du gik på grund sidst. Jeg har tændt et lys mere.','Jeg mistede dig af syne. Nu har jeg dig på kursen igen.'],
    sejr:['Du slukkede mit lys. Så lå skibene i mørke og kaldte.','Jeg kom selv i havn. Der var ingen på kajen.']},
    vk_orm:{tab:['Den kommer op samme sted som sidst. Dér smagte det godt.','Dybt nede bliver der gnavet i noget, du tabte.'],
    sejr:['Du flækkede den. Den har brugt tiden på at gro sammen.','Planken under dig giver sig. Den har ikke glemt dine skridt.']}});
  Object.assign(PPL,{lods:{n:'Lodsen',look:'d_soester'}});
});
/* kroppens spor */
HOOK.push(t=>{if(t!=='tick'||!G.boss||!G.boss.T||G.boss.T.vk!=='orm')return;const e=G.boss;if(e.usyn>0)return;const S_=e.vkSpor||(e.vkSpor=[]),af=.78*(e.sc||1)*.72;
  if(!S_.length)for(let i=0;i<VKB.led;i++)S_.push({x:e.x,y:e.y,a:e.a});let f=e;for(const q of S_){const dx=q.x-f.x,dy=q.y-f.y,d=Math.hypot(dx,dy);if(d>af){q.x=f.x+dx/d*af;q.y=f.y+dy/d*af}if(d>.01)q.a=Math.atan2(f.y-q.y,f.x-q.x);f=q}});
