/* Askedyb: holder spillet flydende. tempo() får tiden mellem to billeder og svarer, når billedet skal være skarpere eller lettere.
   I en tung kamp skrues der ned i små skridt, først på skarpheden, som ses mindst. Når der er ro igen, skrues der op. Tallene står i TEMPO.
   Nederst: målingen af en stor kamp (kun til test, knappen står i hop.js). */
// trin er dem til Flot. De andre niveauer har deres egne i grafik.js. trin: [grafik (2 flot, 1 mellem, 0 let), skarphed]. tung: så mange millisekunder pr. billede er for meget. ned: billeder i træk, før der skrues ned. op: rolige billeder, før der skrues op
const TEMPO={trin:[[2,2],[2,1.6],[2,1.25],[1,1.25],[1,1],[0,1]],tung:20,ned:40,op:480,let:17.9,let30:35,fortryd:1200,start:120,loft:40,spar:42};
const nytTempo=(i=0,trin=TEMPO.trin)=>({trin,i,avg:16.7,s:0,o:0,n:0,vent:1,sidst:-1e9,jaevn:0,fra:i,tag:0});
/* ro: ingen fjender tæt på. spar: spillet er sat til 30 billeder i sekundet. Svaret er 1, når trinnet er skiftet */
function tempo(T,raw,ro,spar){const K=TEMPO;if(raw>=200||raw<=0)return 0;T.n++;T.avg+=(raw-T.avg)*.06;if(T.n<K.start)return 0;
  T.jaevn=Math.abs(raw-33.3)<2.5?Math.min(90,T.jaevn+1):Math.max(0,T.jaevn-3);
  // strømsparing i telefonen holder selv spillet på 30 i sekundet. Hjælper tre skridt ned slet ikke, er det dét, og så er der ingen grund til at gøre billedet dårligere
  if(T.tag&&T.avg<28)T.tag=0;const graense=spar?K.spar:T.tag?K.loft:K.tung;
  if(T.avg>graense){T.o=0;if(++T.s<K.ned)return 0;T.s=0;if(!spar&&!T.tag&&T.jaevn>=90&&T.i-T.fra>=Math.min(3,T.trin.length-1)){T.tag=1;T.i=T.fra;return 1}if(T.i>=T.trin.length-1){if(ro&&!spar&&!T.tag&&T.i&&T.jaevn>=90){T.tag=1;T.i=0;return 1}return 0}if(T.n-T.sidst<K.fortryd)T.vent=Math.min(16,T.vent*2);if(!T.s0||T.n-T.s0>600)T.fra=T.i;T.s0=T.n;T.i++;T.avg=16.7;return 1}
  T.s=0;if(!ro||T.i===0||T.avg>(spar||T.tag?K.let30:K.let))return 0;if(++T.o<K.op*T.vent)return 0;T.o=0;T.sidst=T.n;T.i--;return 1}

/* ---------- Målingen af en stor kamp ---------- */
// antal: levende fjender på banen. sek: hvor længe der måles, efter kampen har stået i varm sekunder
const MAALT={antal:28,varm:3,sek:20,slags:['skel','imp','skel','brute','cult','imp','archer','wraith']};
// maalVis: resultatet står på skærmen, til man går videre
let maalNu=null,maalVis=0;HOOK.push(t=>{if(t==='build')maalVis=0});
/* tallene af en måling: gennemsnit, det langsomste (de fem procent tungeste billeder) og hvor mange billeder, der hakkede */
function maalTal(L){const s=[...L].sort((a,b)=>b-a),m=a=>a.reduce((x,y)=>x+y,0)/a.length;return{snit:Math.round(1000/m(s)),lav:Math.round(1000/m(s.slice(0,Math.max(1,Math.ceil(s.length*.05))))),hak:L.filter(x=>x>50).length}}
const maalTekst=m=>`${m.snit} billeder i sekundet, ${m.lav} når det er tungest, ${m.hak} hak, ${m.q} ${m.d}x`;
function maalStart(){closeAll();if(G.area!=='bane')go('bane',0);G.foes=[];G.corpses=[];G.shots=[];G.zones=[];G.boss=null;G.god=1;maalNu={t:0,L:[],n:0};maalVis=0;last={};drawBane()}
function maalFyld(){for(let i=0;i<20&&G.foes.length<MAALT.antal;i++){const a=R()*TAU,d=rnd(2.2,6),x=G.p.x+Math.cos(a)*d,y=G.p.y+Math.sin(a)*d;if(open(x,y))foe(MAALT.slags[maalNu.n++%MAALT.slags.length],x,y,{awake:1,born:.5})}}
function maalTik(raw){const M=maalNu;if(!M)return;if(G.area!=='bane'){maalNu=null;return}if(G.mode!=='play'||document.hidden||raw<=0||raw>1000)return;M.t+=raw/1000;G.god=1;G.p.hp=S.hp;maalFyld();if(M.t<MAALT.varm)return;M.L.push(raw);
  const s=Math.ceil(MAALT.varm+MAALT.sek-M.t);if(s!==M.s){M.s=s;const e=$('baneT');if(e)e.textContent=s>0?`Måler. ${s} sekunder igen`:''}
  if(s<=0){DB.maal={...maalTal(M.L),q:GRAFIK.niveau[grafNiveau()].n,d:String(Math.round(Math.min(devicePixelRatio||1,maxD)*10)/10).replace('.',',')};maalNu=null;maalVis=1;G.foes=[];G.shots=[];G.zones=[];persist();drawBane();$('baneT').textContent='Store kampe: '+maalTekst(DB.maal)}}
