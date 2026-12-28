/* DREADKNELL: helten hviler sig. Står man stille, og er der ro, sætter helten sig, tørrer sit våben af og klapper Vaks, hvis han er med.
   Det er kun et billede: det giver intet, koster intet og siger intet på skærmen. Det mindste tryk, et slag eller en fjende, der vågner, og helten er på benene med det samme; ingen styring venter på det.
   Reglerne er her: G.p.hvil er {t, fase, ft, hund, naer}, og er den tom, hviler helten ikke. G.p.hvilS går fra 0 til 1, mens helten sætter sig. Stillingen tegnes i hvil_fig.js. Prøves af tools/t-hvil.js og, i en rigtig browser, af tools/hvil.js */
const HVILR={vent:6.5,                                     // sekunder uden et tryk, før helten sætter sig
  fri:13,                                                 // så langt væk skal en vågen fjende være
  sover:6,                                                // og så langt væk en, der ikke har set helten
  ned:.75,op:.2,                                          // så længe tager det at sætte sig og at komme op
  runde:[['sid',3],['toer',8.5],['sid',2.5],['klap',9]],  // det, helten laver, og hvor længe. Så forfra
  hund:{side:.66,frem:.24,langt:9,vent:6}};               // Vaks' plads ved heltens venstre side, og hvor længe der ventes på ham
/* er der ro til at sidde ned? */
function hvilKan(p){if(joy.dx||joy.dy||mouse.on||Object.values(held).some(Boolean)||p.dead||p.mv>.02||p.atk>0||p.cast>0||p.guard>0||p.dash>0||p.spin>0||p.hvir>0||p.ulT>0||p.hurt>0||p.push||p.fisk||p.form||p.ligger!=null||G.t-(p.ramtT??-99)<4)return false;
  if(G.area==='start'||G.area==='bane'||G.hold||G.kz||G.boss&&G.boss.awake&&G.boss.hp>0||G.use&&!G.use.hund||iVaadt(p.x,p.y))return false;
  if(G.zones.some(z=>!z.own&&dist(z,p)<(z.r||0)+1))return false;
  return!G.foes.some(e=>e.hp>0&&!e.passive&&!e.friend&&dist(e,p)<(e.awake?HVILR.fri:HVILR.sover))}
const hvilHund=()=>hoeneJager()?null:G.npcs.find(n=>n.hund&&!n.vaek&&!n.gemt&&!(n.dans>0)&&(n.foelger||G.area==='camp')&&dist(n,G.p)<HVILR.hund.langt)||null;
/* pladsen ved heltens venstre side, hvis der er luft til en hund */
function hvilPlads(){const p=G.p,B=HVILR.hund,c=Math.cos(p.a),s=Math.sin(p.a),q={x:p.x+s*B.side+c*B.frem,y:p.y-c*B.side+s*B.frem};return open(q.x,q.y)&&walkable(p,q)&&!iVand(q.x,q.y)?q:null}
function hvilFase(h,i){const L=HVILR.runde;h.i=i%L.length;h.fase=L[h.i][0];h.ft=L[h.i][1];h.hund=null;h.naer=0;h.sted=null;
  if(h.fase==='klap'){h.sted=hvilPlads();h.hund=h.sted&&hvilHund();if(!h.hund)return hvilFase(h,h.i+1);h.vent=HVILR.hund.vent}}
function hvilTik(d){const p=G.p;p.hvilS=clamp((p.hvilS||0)+(p.hvil?d/HVILR.ned:-d/HVILR.op),0,1);if(!hvilKan(p)){p.stilT=0;if(p.hvil)hvilOp(p);return}
  p.stilT=(p.stilT||0)+d;let h=p.hvil;if(!h){if(p.stilT<HVILR.vent)return;h=p.hvil={t:0};hvilFase(h,0)}
  h.t+=d;if(h.fase==='klap'){const n=h.hund;if(!G.npcs.includes(n)||n.vaek||n.gemt||n.dans>0)return hvilFase(h,h.i+1);if(!h.naer){if((h.vent-=d)<0)hvilFase(h,h.i+1);return}}
  if((h.ft-=d)<=0)hvilFase(h,h.i+1)}
function hvilOp(p){const n=p.hvil.hund;p.hvil=null;if(n){n.lig=0;n.glad=0;n.sti=null}}
/* Vaks lægger sig ved siden af helten, så længe han bliver klappet. Svaret er sandt, når han er optaget af det */
function hvilHundTik(n,d){const h=G.p&&G.p.hvil;if(!h||h.hund!==n||h.fase!=='klap'||hoeneJager())return false;const m=h.sted,l=dist(n,m);n.bange=0;if(n.goe>0)n.goe-=d;
  if(!h.naer){n.lig=0;if(l>.2){vaksTil(n,m,3.4,d);return true}vaksStaa(n,d);const v=hundDrej(n,G.p.a,d);if(Math.abs(v)<.25){h.naer=1;vaksLyd(n,'vaks_suk')}return true}
  vaksStaa(n,d);hundDrej(n,G.p.a,d);n.lig=1;n.stille=0;n.glad=.3;return true}
{const f=vaksTik;vaksTik=(n,d)=>{if(!hvilHundTik(n,d))f(n,d)};const l=hundTik;hundTik=(n,d)=>{if(!hvilHundTik(n,d))l(n,d)}}
HOOK.push((t,d)=>{if(t==='tick'&&G.mode==='play'&&G.p&&H&&!H.laan)hvilTik(d)});
