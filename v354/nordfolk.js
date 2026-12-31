/* DREADKNELL: monstre, der kun kommer i nordlys. De findes i Hvidvidden og på Krystaltinderne og aldrig i lejren.
   1. Himmeldanserne. Tre genfærd danser i en ring på sneen. De rører ingen, før man går tæt på eller slår, så man må gerne blive stående og se på. Falder alle tre, giver de noget sammen (LOOT.himmeldans).
   2. Et sjældent væsen i hvert af de to lande (SJAELDNE med nord:1). Det første af dem giver farven Nordlys til tøjet (UDS.farve), og første drab giver en legendarisk ting som hos alle andre sjældne væsner.
   De kommer efter urerne i NORDF.tid, mens lyset er der, og de, der ikke er i kamp, går ud sammen med det. Hvor tit nordlyset kommer, står i NORDLYS (nordlys.js).
   Er nordlyset slået fra under Grafik (også på Flydende), kommer den samme nat og de samme monstre, bare uden lyset på jorden, så ingen går glip af dem.
   De tæller ikke med i de 100 procent (fremgang.js), Vigga og kikkerten sælger ingen rygter om dem, og deres linjer er kun tekst, ikke indtalt. Regler: tools/t-nordfolk.js. I en rigtig browser: node tools/nordfolk.js MAPPE */
const NORDF={tid:[['dans',14],['vaesen',36],['dans',78]],   // hvad der kommer, og hvor mange sekunder inde i lyset
  luft:6,mellem:12,    // så tæt på helten dukker ingen op, og så mange sekunder går der mindst mellem dem
  sidst:12,            // så mange sekunder før lyset går ud, kommer der ikke mere
  dans:{n:3,r:1.7,fart:.75,skridt:[8,15],naer:4.6,liv:1.5,sc:1.2,farver:[[.8,3.4,1.9,.92],[2.1,1.3,3.8,.92],[.7,2.7,3.3,.92]]},
  vaesen:{skridt:[15,28]},
  lys:[[.2,1,.55],[.55,.28,1],[.2,.75,1]]};
LOOT.himmeldans=[{gem:1},{p:.4,rune:1},{p:.45,q:[.25,3,2],item:{luck:1.5}},{n:3,gold:[8,16,1.2]}];
Object.assign(SJAELDNE,{
  lysulv:{n:'Lysulven',k:'rimulv',mods:['hurtig','frost','spring'],sc:1.8,farve:[.35,1.7,.9,.85],omr:['vidde'],nord:1,ord:'Den løber hen over himlen hele året. I nat løber den her.'},
  himmelvaever:{n:'Himmelvæveren',k:'toneprast',mods:['straale','skjold','regn'],sc:1.45,farve:[1,.8,2.2,.8],omr:['tinder'],nord:1,ord:'Hun væver lyset på himlen. I nat tabte hun en tråd.'}});
UDS.farve.l.nordlys={n:'Nordlys',s:[.03,.26,.17],m:[.5,.38,.95],lys:.3,h:'Fæld et væsen, der kun kommer i nordlys',naar:()=>Object.keys((H.hemm||{}).sjael||{}).some(k=>SJAELDNE[k]&&SJAELDNE[k].nord)};

/* i: det næste i NORDF.tid, v: 1 når væsnet er kommet, faldet: 1 når det er fældet under dette nordlys. En ring hænger på sine dansere (e.ring), så den følger med, når landet gemmes under en tur i lejren */
let NORDFT=null;const nordfNul=()=>NORDFT={i:0,v:0,faldet:0,sagt:0};nordfNul();
const nordfHer=()=>!!H&&!H.laan&&G.land&&G.vejAf&&NORD.a===G.area&&NORD.t>0&&G.area!=='camp'&&G.lv>1&&!rolig()&&!trinRo();
const nordfRo=()=>{const p=G.p;return!p.dead&&!p.fisk&&!G.hold&&!(G.ritual&&G.ritual.paa)&&!(G.boss&&G.boss.awake)&&!G.foes.some(e=>e.hp>0&&e.awake&&!e.passive&&!e.friend&&dist(e,p)<10)};
/* et frit sted et stykke fra helten, som man kan gå til. rum: så meget plads skal der være hele vejen rundt */
function nordfSted(skridt,rum){const D=udFelt(G.p);for(let n=0;n<14;n++){const s=udFelter(D,...skridt,2);if(!s)return null;let fri=true;for(let i=0;i<12&&fri;i++){const x=s.x+Math.cos(i/12*TAU)*rum,y=s.y+Math.sin(i/12*TAU)*rum;fri=open(x,y)&&!iVand(x,y)&&naa(x,y)}if(fri&&dist(s,G.p)>NORDF.luft&&!G.gates.some(q=>dist(q,s)<6))return s}return null}
const nordfNiv=(s,f)=>{const lv=G.lv;G.lv=niveau(s,LANDPORT());try{return f(G.lv)}finally{G.lv=lv}};
/* et stille blink, når de træder ud af lyset, og når de går ind i det igen */
const nordfBlink=(x,y)=>{burst({x,y},14,['#8affc0','#b79aff'],1.8,40);ring(x,y,1.6,[.3,1,.65],0x6affb0,6,.7)};
function nordfDans(){const D=NORDF.dans,s=nordfSted(D.skridt,D.r+.5);if(!s)return false;const r={x:s.x,y:s.y,v:R()*TAU,L:[]};
  nordfNiv(s,lv=>{r.lv=lv;for(let i=0;i<D.n;i++){const v=r.v+i/D.n*TAU,e=foe('wraith',s.x+Math.cos(v)*D.r,s.y+Math.sin(v)*D.r,{born:.8});Object.assign(e,{lv,nat:1,nordf:1,ring:r,passive:1,name:'Himmeldanser',navn:1,toning:D.farver[i%3],sc:D.sc,hp:e.hp*D.liv,max:e.max*D.liv});r.L.push(e);nordfBlink(e.x,e.y)}});
  if(!NORDFT.sagt){NORDFT.sagt=1;toast('Noget danser i nordlyset','De gør intet, før du kommer for tæt på','#8affc0',5)}return true}
function nordfVaesen(){const id=Object.keys(SJAELDNE).find(k=>SJAELDNE[k].nord&&SJAELDNE[k].omr.includes(G.area));if(!id)return true;const s=nordfSted(NORDF.vaesen.skridt,1.2);if(!s)return false;
  const e=nordfNiv(s,lv=>Object.assign(vaesen(id,s.x,s.y,{born:.8}),{lv,nat:1,nordf:1}));NORDFT.v=1;nordfBlink(s.x,s.y);G.markers.push({x:s.x,y:s.y,e});toast('Noget er trådt ud af nordlyset','Det står på kortet og går, når lyset går','#8affc0',5);return true}
function nordfVaagn(r){r.vaagen=1;SFX.roar();for(const e of r.L)if(e.hp>0){e.passive=0;e.awake=true;e.cd=Math.max(e.cd,.6)}}
/* de går i ring om hinanden, til helten er tæt på, eller nogen slår */
function nordfTrin(r,d){const D=NORDF.dans,p=G.p,L=r.L;if(r.vaagen)return;
  if(L.some(e=>e.hp<e.max||e.kx*e.kx+e.ky*e.ky>.5||e.awake)||!p.dead&&dist(r,p)<D.naer&&los(r,p))return nordfVaagn(r);
  r.v+=D.fart*d;L.forEach((e,i)=>{const v=r.v+i/L.length*TAU,q=D.r+.25*Math.sin(r.v*2.3);e.x=r.x+Math.cos(v)*q;e.y=r.y+Math.sin(v)*q;e.a=v+Math.PI/2+.5*Math.sin(r.v*3+i);e.mv=.6;e.walk+=d*3})}
/* lyset er gået ud: alle, der ikke er i kamp, går med */
function nordfUd(){const bort=new Set(G.foes.filter(e=>e.nordf&&e.hp>0&&(e.passive||!e.awake)));if(!bort.size)return;for(const e of bort){nordfBlink(e.x,e.y);e.hp=0;e.gone=1}G.foes=G.foes.filter(e=>!bort.has(e));G.markers=G.markers.filter(m=>!bort.has(m.e))}
function nordfTik(d){const S=NORDFT,F=NORDF;
  if(!nordfHer()||NORD.t>NORD.l-NORDLYS.ud*.5){nordfUd();if(S.i&&(!NORD.a||NORD.t<=0))nordfNul();return}
  for(const r of new Set(G.foes.map(e=>e.ring).filter(Boolean)))nordfTrin(r,d);
  if((S.vent=(S.vent||0)-d)>0||NORD.t>NORD.l-NORDLYS.ud-F.sidst)return;
  if(S.v&&!S.faldet&&!G.foes.some(e=>e.nordf&&e.sjael)){if(nordfRo()){S.vent=2;nordfVaesen()}return}   // landet er bygget igen imens: væsnet kommer tilbage
  const T=F.tid[S.i];if(!T||NORD.t<T[1]||!nordfRo())return;S.vent=2;if(T[0]==='dans'?nordfDans():nordfVaesen()){S.i++;S.vent=F.mellem}}
function nordfKill(e){const S=NORDFT;if(e.sjael){S.faldet=1;return}const r=e.ring;if(!r||r.givet||r.L.some(q=>q!==e&&q.hp>0))return;r.givet=1;
  SFX.rare(3);ring(e.x,e.y,3,[.3,1,.65],0x6affb0,6,.9);burst(e,26,['#8affc0','#b79aff','#e8fff4'],3,50);spill(taet(e,1),'himmeldans',r.lv);tael('himmeldans');toast('Dansen er forbi','De efterlod noget i sneen','#8affc0')}
HOOK.push((t,d)=>{if(!H||!G)return;
  if(t==='kill'){if(d.nordf)nordfKill(d);return}
  if(t==='tick'&&G.mode==='play'&&G.p)nordfTik(d)});

/* Skæret om dem: bredt, blødt og lavt, så det aldrig ligner et farefelt (rødt) eller lyset fra et fund (en høj søjle) */
const tegnNf=window.livTegn;window.livTegn=(X,t)=>{if(tegnNf)tegnNf(X,t);if(!G||!G.land||!G.p||G.mode==='title')return;const{bb,dd,part,light}=X,p=G.p,F=NORDF.lys;let n=0;
  for(const e of G.foes)if(e.nordf&&e.hp>0&&Math.abs(e.x-p.x)<16&&Math.abs(e.y-p.y)<16){const i=n++,c=e.sjael?F[SJAELDNE[e.sjael].omr[0]==='tinder'?1:0]:F[i%3],v=.7+.3*Math.sin(t*1.8+i*2),s=e.sjael?1.7:1;
    bb.add(e.x,.95*s,e.y,2.1*s,2.3*s,c,1,.6*v);dd.add(e.x,.04,e.y,1.5*s,0,c,6,.32*v,i,.2);if(e.sjael||i===0)light(e.x,1.4,e.y,i%2?0x9a7aff:0x6affb0,5*v);
    if(Math.random()<.22)part.add(e.x+Math.random()*1.2-.6,.3+Math.random()*1.6*s,e.y+Math.random()*1.2-.6,F[(i+(Math.random()<.4?1:0))%3],.06)}};
