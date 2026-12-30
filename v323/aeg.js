/* DREADKNELL: easter eggs. De er hemmelige: intet i spillet må røbe dem, hverken hjælp, quests, procenten, bogen eller en menu, og de må aldrig stå på hjemmesiden.
   De giver ingen styrke og koster ingenting. Valgt 28-12-2026. Alle tal står i AEG, og det, der huskes, ligger i H.aeg:
   Høns    generer man hønsene i lejren for mange gange på kort tid, samler de sig og jager helten rundt. De tager intet liv. Vaks stikker af først.
   Dukken  slår man 1.000 gange på øvedukken, slår den igen, én gang for hver helt (duk: slag indtil nu, -1 når den har slået).
   Støvlen en gammel støvle på krogen, og siden den anden (st: 1 og 2). Så er de et par, der er elendigt, låst fra begyndelsen, og som ingen andre har.
   Midnat  når telefonens ur bliver 00.00, slår en klokke i det fjerne 13 slag.
   Prøves i tools/t-aeg.js. */
const AEG={
  hoens:{nok:9,glem:7,stirrer:1.7,jag:15,fart:6.4,ekstra:4,naer:.62,ro:240},   // så mange gange, sekunder før én gang er glemt, sekunder de stirrer, sekunder de jager, felter i sekundet, høns der kommer til, hvor tæt de hakker, og sekunder før de kan blive sure igen
  dukke:{nok:1000,ud:.42,slag:.16,hjem:.9},
  stoevle:{fra:15,chance:1/60},                                               // fisk, helten først skal have fanget, og chancen for hvert bid efter det
  midnat:{slag:13,mellem:2.5},nu:()=>new Date};
const aeg=()=>H.aeg=H.aeg||{};

/* ---------- Hønsenes hævn ---------- */
let haevnT=-1e9,haevnN=0,haevnS=0;   // hvornår de sidst var sure, hvor mange gange de er blevet skræmt, og hvornår sidst
const haevnNu=()=>G.area==='camp'&&G.haevn&&G.haevn.t>0?G.haevn:null;
function hoeneSkraemt(){if(G.area!=='camp'||G.haevn||H.laan||G.t-haevnT<AEG.hoens.ro&&G.t>=haevnT)return;haevnN=Math.max(0,haevnN-(G.t>=haevnS?(G.t-haevnS)/AEG.hoens.glem:99))+1;haevnS=G.t;if(haevnN>=AEG.hoens.nok)haevnStart()}
function haevnStart(){const p=G.p,B=AEG.hoens;haevnN=0;G.haevn={t:B.stirrer+B.jag,ro:B.stirrer};for(const h of G.hoens)Object.assign(h,{jag:0,flugt:0,flag:0,pik:0,til:null,sti:null});
  const L=Object.keys(TINT);for(let i=0,n=0;i<60&&n<B.ekstra;i++){const a=R()*TAU,r=rnd(11,14),c={x:p.x+Math.cos(a)*r,y:p.y+Math.sin(a)*r};if(!open(c.x,c.y)||iVand(c.x,c.y))continue;const v=vejTil(c,p);if(!v||!v.length||v.length>30)continue;G.hoens.push(hoeneNy(c.x,c.y,L[n++%L.length],{ekstra:1}))}
  const V=vaksNu();if(V){V.gemt=0;V.glad=0;V.lig=0;V.sti=null;vaksLyd(V,'vaks_bange',1.2)}}
function haevnSlut(){haevnT=G.t;G.haevn=null;for(const h of G.hoens){h.flag=0;h.sti=null;if(h.ekstra)h.vaek=9;else{h.til={x:h.hx,y:h.hy};h.tilT=20}}
  const n=G.npcs.filter(n=>!n.hund&&!n.barn&&!n.siger&&dist(n,G.p)<9).sort((a,b)=>dist(a,G.p)-dist(b,G.p))[0];if(n)sig(n,'Hønsene vinder altid.',.5)}
/* den nærmeste vej, også uden om huse og borde */
function haevnGaa(h,m,fart,d){if(dist(h,m)<7&&walkable(h,m)){h.sti=null;hoeneLoeb(h,Math.atan2(m.y-h.y,m.x-h.x),fart,d);return}const x=h.x,y=h.y;gaaMod(h,m,fart,d);h.walk+=Math.hypot(h.x-x,h.y-y)/.36;h.mv=1}
function haevnHoene(h,d){const p=G.p,B=AEG.hoens,S_=G.haevn,l=dist(h,p);if(h.pik>0)h.pik-=d;
  if(S_.ro>0){h.mv=0;h.flag=0;if(h.ekstra&&l>5)return haevnGaa(h,p,B.fart*.8,d);hundDrej(h,Math.atan2(p.y-h.y,p.x-h.x),d);return}
  if(h.flugt>0){h.flugt-=d;h.flag=1;hoeneLoeb(h,h.fa,3,d);return}
  h.flag=l<2.4?.8:.25;if(l>B.naer){const i=G.hoens.indexOf(h)*2.4;haevnGaa(h,l>1.6?{x:p.x+Math.cos(i)*.5,y:p.y+Math.sin(i)*.5}:p,B.fart,d);return}
  h.mv=0;h.pik=.4;h.flugt=.35+R()*.45;h.fa=Math.atan2(h.y-p.y,h.x-p.x)+rnd(-.9,.9);h.dr=0;burst(h,5,['#f4efe4','#d8cdb8'],1.6,30);if(every('haevnL',.45))SFX.hoene_skrig(1);if(every('haevnA',2.2))say(p,'Av!','#ffe3a0',19,2.8)}
const hoeneTikA=hoeneTik;hoeneTik=function(h,d){if(haevnNu())return haevnHoene(h,d);
  if(h.vaek){h.vaek-=d;const l=dist(h,G.p);if(l>13||h.vaek<=0){G.hoens=G.hoens.filter(q=>q!==h);return}h.flag=.4;hoeneLoeb(h,Math.atan2(h.y-G.p.y,h.x-G.p.x)+Math.sin(h.seed)*.5,4.6,d);return}
  const f=h.flugt>0,j=h.jag>0;hoeneTikA(h,d);if(!f&&!j&&h.flugt>0)hoeneSkraemt()};
/* Vaks løber til det fjerneste hjørne og bliver der, til de er færdige */
const VAKSUD=[[21.4,37.6],[12.6,16.6],[24.4,18.6],[36,36],[7,38]];
const hundTikA=hundTik;hundTik=function(n,d){const S_=haevnNu();if(!S_){if(n.skjul)n.skjul=null;return hundTikA(n,d)}
  if(!n.skjul){n.skjul=luftL(VAKSUD).filter(q=>open(q.x,q.y)).sort((a,b)=>dist(b,G.p)-dist(a,G.p))[0]||n.hjem;n.sti=null}
  n.glad=n.med=n.lig=n.goe=0;n.til=null;n.acc=VAKS.foelg.acc;const der=dist(n,n.skjul)<.7;hundGaa(n,der?null:n.skjul,der?0:VAKS.foelg.fart,d);n.bange=der?1:.4};

/* ---------- Øvedukken slår igen ---------- */
const slagAe=window.slagRamt;window.slagRamt=(e,d,cr,w,fx,fy,o)=>{if(e.dukke&&!o.ally&&!o.dot&&!H.laan&&!G.klip){const A=aeg();if(!(A.duk<0)&&!e.igen){A.duk=(A.duk||0)+1;if(A.duk>=AEG.dukke.nok){e.igen={t:0};A.duk=-1;persist()}}}return slagAe(e,d,cr,w,fx,fy,o)};
/* skubbet går væk fra dukken, men aldrig ind i fælden på banen: så ville det koste liv */
const skubVej=a=>{const p=G.p,F=((G.omg||{}).faelder||[]);for(const w of[0,.7,-.7,1.4,-1.4,2.1,-2.1]){const c={x:p.x+Math.cos(a+w)*1.8,y:p.y+Math.sin(a+w)*1.8};if(walkable(p,c)&&!F.some(f=>dist(f,c)<2.1))return a+w}return a};
/* den læner sig tilbage, farer hen til helten, hvor langt væk han end står, slår og er på plads igen. Tallet er kun for sjov: livet er urørt */
function dukkeIgen(e,d){const p=G.p,B=AEG.dukke,I=e.igen,[x,y]=DUKKE.sted;I.t+=d;const blid=q=>q*q*(3-2*q);
  if(I.t<B.ud){e.rok=.45*blid(I.t/B.ud);e.hurt=0;return}
  if(!I.til){const l=Math.max(.01,Math.hypot(p.x-x,p.y-y)),k=Math.max(0,l-.95)/l;I.til=[x+(p.x-x)*k,y+(p.y-y)*k]}
  let q=(I.t-B.ud)/B.slag;if(q<1){e.x=x+(I.til[0]-x)*q;e.y=y+(I.til[1]-y)*q;e.rok=.45-1.35*q;return}
  if(!I.slog){I.slog=1;const a=skubVej(Math.atan2(p.y-y,p.x-x));if(!p.dead){p.push={x:Math.cos(a),y:Math.sin(a),t:.12};say(p,fmt(B.nok),'#ff6b6b',30,2.2)}shake=Math.max(shake,14);SFX.tung(1);SFX.smash('saek');burst(p,22,e.T.gore,3.2,55);ring(p.x,p.y,1.8,[1,.75,.4],0xffc060,1,.4)}
  q=(I.t-B.ud-B.slag)/B.hjem;const k=blid(clamp(q,0,1));e.x=I.til[0]+(x-I.til[0])*k;e.y=I.til[1]+(y-I.til[1])*k;e.rok=-.9*(1-k);if(q>=1){e.igen=null;say(e,'Nu er vi lige.','#ffe3a0',19,.7)}}

/* ---------- Det umage par ---------- */
let stNaeste=0;   // testknappen: den næste, der bider, er en støvle
const stoevleBid=()=>{const s=aeg().st||0,B=AEG.stoevle;return s<2&&!H.laan&&(stNaeste>0||(H.tael.fisk||0)>=B.fra&&R()<B.chance)};
const umagePar=()=>({k:'b',ic:'boot',b:'Rejsestøvler',q:0,n:'Det umage par',lv:1,s:{arm:1},so:[],up:0,laas:1,umage:1});
function stoevleOp(){const p=G.p,A=aeg();A.st=(A.st||0)+1;if(stNaeste>0)stNaeste--;SFX.item();if(A.st<2)say(p,'En gammel støvle','#c9a868',18,2.1);else{say(p,'Den anden støvle','#c9a868',18,2.1);const i=umagePar();if(plads(i))giv(i);else{drop(p,{item:i});const l=G.loot[G.loot.length-1];l.x=p.x;l.y=p.y}}persist()}
/* den første støvle har sin egen plads i tasken lige efter fiskene, til den anden er fundet. Den fylder ikke noget */
const enStoevle=()=>(H.aeg||{}).st===1;
/* maleriet viser et par: her klippes den forreste støvle ud og flyttes ind på midten */
const EN='clip-path:polygon(61.4% 0,61.4% 24%,59.8% 31%,62.8% 40%,62.8% 60%,59.2% 68.5%,53.5% 76%,42% 82%,42% 100%,100% 100%,100% 0);transform:translateX(-20%)';
const stoevlePlads=valgt=>enStoevle()?`<button class="it q0${valgt?' sel':''}" data-i="stoevle" style="--q:${QC[0]}" aria-label="En gammel støvle"><img src="${img(umagePar())}" style="${EN}" alt=""><b>1</b></button>`:'';
const stoevleInfo=()=>'<h3>En gammel støvle</h3><p class="hint">Den er til venstre fod.</p>';

/* ---------- Klokken ved midnat ---------- */
let midnatD='',midnatN=0,midnatT=0;
function midnatTik(d){if(midnatN>0){if((midnatT-=d)>0)return;midnatT=AEG.midnat.mellem;SFX.midnat();if(--midnatN===0&&G.area==='camp')for(const n of G.npcs)if(!n.hund&&!n.barn&&G.gates[0]){n.vej=null;n.hvil=4;n.a=Math.atan2(G.gates[0].y-n.y,G.gates[0].x-n.x)}return}
  if(!every('midnat',1))return;const t=AEG.nu(),s=t.toDateString();if(t.getHours()||t.getMinutes()||s===midnatD)return;midnatD=s;midnatN=AEG.midnat.slag;midnatT=0}

HOOK.push((t,d)=>{if(!H||!G)return;if(t==='build'){G.haevn=null;haevnN=0;return}if(t!=='tick'||G.mode!=='play'||!G.p||H.laan)return;
  midnatTik(d);const S_=haevnNu();if(S_){S_.t-=d;S_.ro-=d;G.p.stilT=0;if(S_.t<=0||G.p.dead)haevnSlut()}
  if(G.area==='bane'){const e=G.foes.find(e=>e.igen);if(e)dukkeIgen(e,d)}});
