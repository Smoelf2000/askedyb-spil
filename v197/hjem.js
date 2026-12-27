/* DREADKNELL: heltens eget hjem i lejren. Først et telt, så en hytte, et hus og en gård (BYG.hjem i byen.js, bygges hos Grethe). Øen ligger syd for Øvepladsen og åbner sammen med den.
   Væggen  H.vaeg er de våben, helten har hængt op. De hænger der, så man kan se dem, og hvert våben giver HJEM.skade procent mere skade. To med samme navn kan ikke hænge der. Alt kan tages ned igen.
   Sengen  én gang for hver tur: mere erfaring et stykke tid (H.hvilK, nulstilles i byen.js).
   Hylden  de sidste sejre, revnen og mesterskabet står ved huset af sig selv.
   Våbnene på væggen er de samme modeller, som helten bærer (vaaben3d.js), og hentes først, når man er i lejren. Prøves i tools/t-hjem.js. */
const HJEM={plads:[2,4,6,8],skade:1,q:2,seng:[null,[10,900],[15,900],[20,1200]],telt:[5,600],
  vaeg:[32.7,47,Math.PI/2],hus:[38.4,44.2]};
const hjemPl=()=>HJEM.plads[bygT('hjem')],hjemKan=i=>i&&i.k==='w'&&i.q>=HJEM.q&&!(H.vaeg||[]).some(x=>x.n===i.n);
function haengOp(i){const n=H.bag.indexOf(i);if(n<0||!hjemKan(i)||H.vaeg.length>=hjemPl())return false;H.bag.splice(n,1);H.vaeg.push(i);calc();persist();return true}
function tagNed(i){const n=H.vaeg.indexOf(i);if(n<0)return false;if(!plads(i)){toast('','Tasken er fuld. Sælg noget først');return false}H.vaeg.splice(n,1);H.bag.push(i);calc();persist();return true}
const gaveH=window.giftStats;window.giftStats=()=>{const o=gaveH();if(H&&H.vaeg&&H.vaeg.length)o.push({ed:H.vaeg.length*HJEM.skade});return o};
const xpH=window.xpBonus;window.xpBonus=()=>{const b=(G.buffs||[]).find(b=>b.k==='hvile');return xpH()*(b?1+(H.hvilP||10)/100:1)};
function vaeggen(){const V=H.vaeg,fri=V.length<hjemPl(),L=fri?H.bag.filter(i=>hjemKan(i)&&!iBuild(i)).sort((a,b)=>b.q-a.q||score(b)-score(a)).filter((i,n,A)=>A.findIndex(x=>x.n===i.n)===n).slice(0,4):[];
  if(!V.length&&!L.length)return tale('','','Væggen er tom. Et sjældent våben, du ikke bruger mere, kan hænge her og gøre dig stærkere.',1);
  dialog({who:'Våbenvæggen',title:`Våbenvæggen, ${V.length} af ${hjemPl()}`,text:'Hvert våben på væggen giver 1 % mere skade.',opts:[...L.map(i=>[`Hæng op: ${iname(i)}`,()=>{if(!haengOp(i))return;SFX.forge();SFX.rare(i.q);burst(luft(33.4,47),14,QC[i.q],2,70);toast(iname(i),`${H.vaeg.length} % mere skade fra væggen`,QC[i.q]);vaabenOp()}]),...(V.length?[['Tag et våben ned',tagVaelg,1]]:[]),['Lad det hænge',null,1]]})}
function tagVaelg(){dialog({who:'Våbenvæggen',title:'Tag et våben ned',text:'Det kommer op i tasken.',opts:[...H.vaeg.map(i=>[iname(i),()=>{if(tagNed(i)){SFX.item();vaabenOp()}}]),['Lad det hænge',null,1]]})}
function sengen(){if(H.hvilK)return tale('','','Du er ikke træt endnu. Sengen står her, når du kommer hjem igen.',1);const[p,s]=HJEM.seng[bygT('hjem')]||HJEM.telt;H.hvilK=1;H.hvilP=p;addBuff('hvile',s,{},'sun');G.p.hp=S.hp;G.p.mp=S.mp;SFX.pot();toast('Udhvilet',`${p} % mere erfaring i ${s/60} minutter`,'#9fc9ff');persist()}

/* ---------- Sådan ser det ud (kaldes fra byKvarter i byen.js) ---------- */
function hjemStil({P,B,lamp,lys,skaer,lygte,jord}){const l=bygT('hjem'),A=byAaben('hjem'),[hx,hy]=HJEM.hus,PI2=Math.PI/2;jord(32,42,42,52,l>1?.45:.8);
  for(const[x,y]of[[41.4,49.6],[33,51.4],[36.2,51.8],[41.8,46.4],[39.6,51.6]])P('graes',x,y,{r:x*3});P('trae',41.6,50.8,{s:1.15});B(41,50);
  if(!A){P('rubble',37.4,44.6);P('rubble',34.4,48.6);P('laerred',hx,hy,{r:.2});B(37,43,39,45);G.lights.push({x:37,y:46,r:8,i:.8,c:'cold'});return}
  if(!l){P('laerred',hx,hy,{r:.15});B(37,43,39,45);P('byggeplads',41.2,44.4,{r:-.3});B(41,44);P('kasse',36.6,43.6,{s:.8,r:.4})}
  else if(l<2){P('hus_b',hx,hy);B(37,43,39,45);P('braende',36,43.6);B(35,43,36,43);P('toende',40.8,45,{s:.9})}
  else{P('hus_a',hx,hy,{s:l>2?1.12:1});B(36,42,40,45);P('braende',35.3,43,{s:.9});B(35,43);P('toende',41.3,44.7,{s:.9})}
  skaer(hx,46.6,5.5,1.3);const[vx,vy,vr]=HJEM.vaeg;P('vaabenvaeg',vx,vy,{r:vr});B(32,44,32,49);skaer(34,47,5.5,1.35);lamp(33.1,45.75,{s:.2,h:2.45,lr:4,li:.9});
  P('baalsted',37.2,49,{s:.72});B(36,48,37,49);lamp(37.2,49,{s:1.2,h:.5,lr:7.5,li:1.25});P('bench',37.2,50.8,{r:Math.PI,s:.9});P('skab',40.9,l>1?46.6:46.9,{r:-.35});B(40,46);
  if(l>1){lygte(35.4,46.8,0);lygte(41.6,48.4,Math.PI);P('krukke',36.2,46.2,{s:.8});P('krukke',40.2,45.9,{s:.7})}if(l>2){P('fane',35.6,42.6);P('fane',41.6,43.2);P('vogn',35.6,51,{r:1.2});B(35,50,35,51);}
  // hylden: den sidste sejr, den dybeste revne og mesterskabet
  const T=Object.keys(TROFAE).filter(k=>(H.boss||{})[k]).pop(),m=[T&&[TROFAE[T][0],TROFAE[T][1],TROFAE[T][2],'Den sidste, der faldt for dig'],(H.rev||{}).bedst>0&&['krystal_l',.3,`Revne ${H.rev.bedst}`,'Så dybt har du været'],((H.mest||{}).n||0)>0&&['fane',.34,`Mesterskab ${H.mest.n}`,'Der er stadig plads øverst']].filter(Boolean);
  m.forEach(([t,s,n,o],i)=>{const x=39.4,y=48.2+i*1.35;P('sokkel',x,y,{r:-PI2,s:.8});B(x|0,y|0);P(t,x,y,{h:.67,s:s*.85,r:.4});plet('hylde'+i,x-1,y,n,o,()=>tale('','',o+'.',1),1.1)});
  plet('vaeg',33.9,47,'Våbenvæggen',`${(H.vaeg||[]).length} af ${hjemPl()} våben`,vaeggen,1.7,-.5);plet('seng',hx-.2,46.4,l?'Din seng':'Dit telt',H.hvilK?'Du er udhvilet':'Læg dig lidt',sengen,1.4);plet('skab',40.2,47.9,'Klædeskabet','Skift udseende',()=>{karFane='ud';menu('char')},1.1)}

/* ---------- Våbnene på væggen ---------- */
let vaegM=[];const vaegS=()=>window.GFX&&GFX.inner&&GFX.inner.scene;
function vaegVaek(){const s=vaegS();for(const m of vaegM)if(s&&s.remove)s.remove(m);vaegM=[]}
function vaabenOp(){vaegVaek();const o=G.pletter&&G.pletter.find(p=>p.id==='plet_vaeg');if(o)o.sub=`${H.vaeg.length} af ${hjemPl()} våben`;if(!window.VAABEN||G.area!=='camp'||!byAaben('hjem'))return;const g=G.g,{x,y}=luft(...HJEM.vaeg);
  H.vaeg.forEach((it,i)=>{const op=()=>{if(G.g!==g||G.area!=='camp'||!H.vaeg.includes(it))return;const k=VAABEN.til(it,op);if(!k||vaegM.some(m=>m.vaegI===it))return;const m=VAABEN.byg(k);m.vaegI=it;haengPaa(m,x,y,i);vaegS().add(m);vaegM.push(m)};op()})}
/* fire på hver række, og større, så længe der kun er en. Lidt bredere end i hånden, så de kan ses oppe fra. Spidsen op, og fladen ud mod den, der ser på */
function haengPaa(m,x,y,i){const en=H.vaeg.length<5;m.geometry.computeBoundingBox();const b=m.geometry.boundingBox,s=m.scale;if(b.max.z-b.min.z>=b.max.y-b.min.y){s.x*=1.5;s.y*=1.5}const l=Math.max((b.max.z-b.min.z)*s.z,(b.max.y-b.min.y)*s.y),bue=(b.max.y-b.min.y)>(b.max.z-b.min.z),k=Math.min(2.2,(en?1.75:1.25)/l),sx=(b.max.x-b.min.x)*s.x,sy=(b.max.y-b.min.y)*s.y,tyk=Math.min(sx,sy)*k;m.scale.multiplyScalar(k);
  const c=b.getCenter(new THREE.Vector3()).multiply(m.scale);m.rotation.order='YXZ';m.rotation.set(bue?0:-Math.PI/2,bue?0:Math.PI/2,!bue&&sx<sy?Math.PI/2:0);c.applyEuler(m.rotation);const r=i>>2,p=[-1.9,-.65,.65,1.9][i%4];m.position.set(x+.24+tyk/2-c.x,(en?1.35:r?.75:1.75)-c.y,y-p-c.z);m.castShadow=false}
HOOK.push((t,d)=>{if(t==='build'){vaegVaek();return}if(t==='enter'&&G.area==='camp'&&H&&!H.laan)vaabenOp()});
