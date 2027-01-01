/* DREADKNELL del 2, akt 5: de to herrer på De sorte marker. Natsværmeren i Bedet og Den Ældste Kande i Lygtekælderen.
   Natsværmeren har tre faser og et særligt angreb: Tre slag og ét. Tre ringe slår tæt på, langt fra og tæt på, og det fjerde slag rammer alt undtagen de to lys.
   Kanden står fast. Så længe dens lygter brænder, tager den næsten ingen skade. Helten slukker dem ved at røre ved dem, og når den sidste er slukket, er den åben. Lidt efter tænder den dem igen.
   Figurerne er tegnet i koden (have_ting.js), så T.sc er næsten nul, og den lånte krop ses ikke. */
const HVB={slag:{naer:3.1,fjern:8,v:1,sidst:2.1,ly:1.35,skade:.85,alt:1.7},hvem:{n:3,v:.95,igen:.62,r:1.9,skade:.85},stoev:{n:5,r:1.7,l:3.6},dyk:{r:11,b:1.25},
  kande:{n:4,r:4.6,vaern:.22,aaben:6,igen:15,rod:{n:3,b:.55,r:9,v:.95,skade:.9}}};
const hvSaerInd=(b,k,n,raad)=>{SAERSLAG[b]={k,n,raad};RAAD[k]=raad;BOSS[b].faser=BOSS[b].faser.map((f,i)=>i?{...f,t:medSaer(f.t,k,i)}:f)};
function hvBoss(){
nyHerre('natsvaermer',{over:'lytter',tal:{hv:'natsvaermer',n:'Natsværmeren',sc:.02,ansigt:'natsvaermer',kalder:'hv_stoev',hp:4700,dmg:23,spd:2.4,r:.95,reach:2.6,xp:860,fc:HVX.c,lc:HVX.lc,hex:'#ffd890',gore:['#ffe0a0','#4a3820']},roest:'munk',
  faser:[{ned:1,t:['hv_hvem','vifte','storm','hv_stoevfald'],cd:1},{ned:.5,t:['hv_stoevfald','storm2','grave','hv_hvem','vifte'],cd:.82,sig:'Gør det ondt? Er det snart forbi?'},{ned:.24,t:['hv_hvem','storm2','straaler2','hv_stoevfald','grave'],cd:.66,sig:'Hvor mange senge? Hvor mange senge? Hvor mange senge?'}],
  start:'Hvem er du? Hvem er du? Hvem er du?',
  bog:['Den henter spørgsmålene ud af munden på dem, der sover. Den har aldrig selv haft et.','Når den slår tre slag og ét, så løb ind i lyset, før det fjerde.']});
nyHerre('hv_kande',{over:'hald',tal:{hv:'kande',n:'Den Ældste Kande',sc:.02,ansigt:'hv_kande',kalder:'hv_kryb',hp:2900,dmg:23,spd:0,r:1.35,reach:3.4,xp:470,fc:[.95,.75,.25],lc:0xffd070,hex:'#ffe09a',gore:['#6a5a30','#ffe09a']},roest:'sten',
  faser:[{ned:1,t:['hv_rodslag','malstroem','vifte','grave'],cd:1.1},{ned:.5,t:['klokke2','hv_rodslag','malstroem','grave','vifte'],cd:.85,sig:'Den bøjer sig og suger. Alt, der lyser, læner sig ind mod den.'}],
  bog:['Den slugte sin første lygte, før der var nogen, der tændte dem. Den er stadig sulten.','Sluk dens lygter én ad gangen. I mørke tør den ikke lukke låget.']});
Object.assign(GENSYN,{natsvaermer:{tab:['Var du ikke død? Var du ikke død?','Drømte du om mig? Hvordan endte det?'],
    sejr:['Slukkede du mig? Hvem tændte mig så?','Hvor var jeg henne? Hvor var jeg henne?']},
  hv_kande:{tab:['Der er kommet en lygte mere i den. Den lyser i din farve.','Låget står på klem. Den har gemt plads til dig.'],
    sejr:['En ny kande har åbnet sit låg. Den læner sig mod dig.','Den er sulten igen. Det var den også, da den faldt.']}});
Object.assign(PPL,{natsvaermer:{n:'Natsværmeren',look:'lytter'},hv_kande:{n:'Den Ældste Kande',look:'golem'}});
Object.assign(BOSSORD,{natsvaermer:['Børnene sover igen. De snorker bare.','Du har støv på skuldrene. Det glimter.','Jeg drømte om ingenting i nat. Det var dejligt.'],hv_kande:['Alle lygterne i lejren brænder klarere i aften. Er det dig?','En plante, der spiser lys. Jeg troede ellers, jeg havde set det hele.']});
Object.assign(TRAEK,{
  hv_hvem:{v:HVB.hvem.v,klip:'rain',start(e,g){varsl(e,{x:g.x,y:g.y,r:HVB.hvem.r,skade:HVB.hvem.skade});say(e,'Hvem er du?','#fff0c8',26,3.6)},
    slut(e){const K=HVB.hvem;SFX.bolt();for(let i=1;i<K.n;i++)snart(e,(i-1)*saerTid(K.igen),()=>{const p=G.p,v=saerTid(K.v);if(p.dead)return;say(e,'Hvem er du?','#fff0c8',26,3.6);varsl(e,{x:p.x+rnd(-.4,.4),y:p.y+rnd(-.4,.4),r:K.r,skade:K.skade,l:v});snart(e,v,()=>SFX.bolt())});e.cd=1.9},aaben:.9},
  hv_stoevfald:{v:1.15,klip:'fan',start(e,g){const K=HVB.stoev;e.hvM=[];for(let i=0;i<K.n;i++){const a=i*TAU/(K.n-1)+(e.seed||0),r=i?3.1:0,x=g.x+Math.cos(a)*r,y=g.y+Math.sin(a)*r;if(!open(x,y))continue;e.hvM.push([x,y]);varsl(e,{x,y,r:K.r,skade:.7,c:[.85,.72,.5],lc:0xe0c890})}},slut(e){SFX.swing();for(const[x,y]of e.hvM)hvSky(x,y,HVB.stoev.r,HVB.stoev.l)}},
  // tre slag og ét
  hv_treogen:{v:1.15,klip:'ring',start(e){const K=HVB.slag,v0=e.wind,v=saerTid(K.v),naer=l=>varsl(e,{x:e.x,y:e.y,r:K.naer,skade:K.skade,l}),fjern=l=>varsl(e,{form:'ring',x:e.x,y:e.y,r:K.fjern,ri:K.naer,skade:K.skade,l});naer(v0);
      snart(e,v0-.05,()=>fjern(v));snart(e,v0+v-.05,()=>naer(v));snart(e,v0+v,()=>hvRing(e,2));snart(e,v0+2*v,()=>hvRing(e,3));
      snart(e,v0+2*v+.05,()=>{const w=saerTid(K.sidst),L=[],p=G.p;for(let i=0;i<70&&L.length<2;i++){const a=R()*TAU,r=rnd(2.6,5.4),x=p.x+Math.cos(a)*r,y=p.y+Math.sin(a)*r;if(frit(x,y)&&walkable(p,{x,y})&&!L.some(h=>dist(h,{x,y})<4))L.push({x,y,r:K.ly})}if(!L.length)L.push({x:p.x,y:p.y,r:K.ly});
        varsl(e,{form:'sikker',x:e.x,y:e.y,r:15,hul:L,skade:K.alt,l:w});snart(e,w,()=>{hvRing(e,4);shake=Math.max(shake,18)})})},slut(e){hvRing(e,1)},aaben:2.8},
  hv_rodslag:{v:1.05,klip:'slam',start(e){hvRoedder(e,e.a,e.wind)},slut(e){SFX.boom();shake=Math.max(shake,8);const v=saerTid(HVB.kande.rod.v),a=vinkel(e,G.p);hvRoedder(e,a,v);snart(e,v,()=>{SFX.boom();shake=Math.max(shake,8)})}},
  // lygterne: hver lygte trækker en streg ind til Kanden, og stregerne slår to gange
  hv_lygter:{v:1.3,klip:'call',start(e){const v=saerTid(1.05);for(let k=0;k<2;k++){const f=l=>{for(let i=0;i<8;i++)varsl(e,{form:'linje',x:e.x,y:e.y,a:e.a+i*TAU/8+k*TAU/16,r:10,b:.55,skade:.95,l})};k?snart(e,e.wind-.02,()=>f(v)):f(e.wind)}snart(e,e.wind+v,()=>{straale(e,e.a+TAU/16,8)})},slut(e){straale(e,e.a,8)},aaben:1.6}});
hvSaerInd('natsvaermer','hv_treogen','Tre slag og ét','Tæt på, langt fra, tæt på. Løb så ind i lyset, før det fjerde slag');
hvSaerInd('hv_kande','hv_lygter','Alt lys på én gang','Stil dig mellem strålerne, og gå ét skridt til siden');
/* det, den efterlader */
POW.hv_drys='Hvert sjette slag drysser støv af vingerne ud foran dig, og fjenderne i skyen bliver langsomme.';
UNI.push({k:'w',c:'blade',n:'Vingeskæret',s:{dmg:21,ed:72,as:12,crit:9},pw:'hv_drys',lv:35,from:'natsvaermer'},{k:'w',c:'heavy',n:'Det fjerde slag',s:{dmg:25,ed:76,str:20,vit:16},pw:'hv_drys',lv:35,from:'natsvaermer'},{k:'w',c:'staff',n:'Følehornet',s:{dmg:20,ed:73,ene:20,cdr:9},pw:'hv_drys',lv:35,from:'natsvaermer'},{k:'w',c:'scythe',n:'Den, der høster søvnen',s:{dmg:21,ed:73,ene:18,leech:3},pw:'hv_drys',lv:35,from:'natsvaermer'},{k:'w',c:'bow',n:'Støv på strengen',s:{dmg:19,ed:70,dex:20,as:10},pw:'hv_drys',lv:35,from:'natsvaermer'},
  {k:'m',n:'Lygten, der blev slugt',s:{sk:1,mf:34,crit:8},pw:'hv_drys',lv:35,from:'hv_kande'});
}
function hvRing(e,n){if(SFX.klokke)SFX.klokke();SFX.boom();shake=Math.max(shake,8);ring(e.x,e.y,n===2?HVB.slag.fjern:n===4?12:HVB.slag.naer,HVX.c,HVX.lc,1,n===4?.9:.45);say(e,n===4?'Ét':['Ét','To','Tre'][n-1],n===4?'#ffffff':'#fff0c8',n===4?34:26,3.8)}
const hvRoedder=(e,a,l)=>{const K=HVB.kande.rod;for(let i=0;i<K.n;i++)varsl(e,{form:'linje',x:e.x,y:e.y,a:a+(i-(K.n-1)/2)*.42,r:K.r,b:K.b,skade:K.skade,l})};

/* ---------- Kandens lygter ---------- */
const hvKande=()=>G.boss&&hvArt(G.boss)==='kande'?G.boss:null,hvLys=()=>(G.hvLyg||[]).filter(o=>!o.slukket);
function hvTaend(e){const K=HVB.kande;G.things=G.things.filter(o=>!o.hvL);G.hvLyg=[];for(let i=0;i<K.n;i++){let m=null;for(let r=K.r;r>2.2&&!m;r-=.4)for(let j=0;j<7&&!m;j++){const a=(i+.5)*TAU/K.n+(j%2?1:-1)*(j+1>>1)*.18,x=e.x+Math.cos(a)*r,y=e.y+Math.sin(a)*r;if(frit(x,y)&&walkable(e,{x,y}))m={x,y}}if(!m)continue;
    const o={...m,m:'hv_lygte',s:1.05,lab:'En slugt lygte',hvL:1,on(){if(o.used)return;o.used=o.slukket=1;G.things=G.things.filter(q=>q!==o);burst(o,14,['#ffe09a','#4a4034'],2,40);SFX.crack();const n=hvLys().length;say(o,n?'Slukket':'Mørkt',n?'#ffe09a':'#e8dcc0',22,2.4);if(!n&&e.hp>0){ryd(e);G.acts=G.acts.filter(a=>a.af!==e);aabn(e,K.aaben);e.hvIgen=G.t+K.igen}}};G.things.push(o);G.hvLyg.push(o)}e.hvIgen=0}
{const hitFoe1=hitFoe;hitFoe=function(e,mul,...a){if(hvArt(e)==='kande'){e.kx=e.ky=0;if(hvLys().length){if(!(G.t-(e.uT||-9)<1.2)){e.uT=G.t;say(e,'Lyset beskytter den','#ffe09a',18,3.6)}mul*=HVB.kande.vaern}}const h=hitFoe1(e,mul,...a);if(hvArt(e)==='kande')e.kx=e.ky=0;return h}}
HOOK.push((t,d)=>{if(typeof G==='undefined'||!G.p)return;
  if(t==='comboHit'&&S&&S.pw&&S.pw.has('hv_drys')){const p=G.p;p.hvN=(p.hvN||0)+1;if(p.hvN%6===0){const x=p.x+Math.cos(p.a)*1.6,y=p.y+Math.sin(p.a)*1.6;ring(x,y,2.4,[.9,.78,.5],0xe0c890,5,.6);burst({x,y},12,['#e8d0a0','#ffffff'],2,40);for(const e of G.foes)if(e.hp>0&&dist(e,{x,y})<2.4+e.T.r)e.slow=Math.max(e.slow||0,2.6)}return}
  if(!hvHer())return;if(t==='build'){G.hvLyg=null;return}
  const e=hvKande();if(t==='kill'&&d.boss){G.things=G.things.filter(o=>!o.hvL);G.hvLyg=null}
  if(t==='fase'&&hvArt(d)==='natsvaermer'&&d.fase===1)later(2.4,()=>svaret('Ja.',0),1);
  if(t==='tick'&&e&&e.hp>0){if(!G.hvLyg||!hvLys().length&&e.hvIgen&&G.t>e.hvIgen&&!(e.stag>0))hvTaend(e)}});

/* ---------- Tegningen ---------- */
window.hvBossTegn=(e,h,X,t,op,d)=>{const{bb,dd,part,light}=X,cos=Math.cos,sin=Math.sin,v=Math.PI/2-e.a;
  if(h==='natsvaermer'){const ned=e.stag>0,w=e.wind>0?1-e.wind/(e.wm||1):0,H_=ned?.75:2+sin(t*2)*.22+w*.8,f=ned?-.15+sin(t*3)*.08:e.loeb?sin(t*30)*.35+.2:sin(t*(7+w*12))*.62+.15,s=1.75*op,g=1+d*4+w*.7;
    const fx=cos(e.a),fy=sin(e.a);hvModel('krop',e.x,H_,e.y,v,(e.loeb?.35:-.12)-w*.25,s*1.05,1,0,g);for(const b of[1,-1])hvModel('vinge',e.x+fx*.25+fy*.2*b,H_+.12,e.y+fy*.25-fx*.2*b,v,-.1-w*.2,s*1.45,b,f*b,g);
    dd.add(e.x,.05,e.y,2.1,0,HVX.c,5,.4+w*.6,t*.3);dd.add(e.x,.045,e.y,1.7,0,[.04,.03,.02],0,.6,t*.1);for(let i=0;i<2;i++){const a=Math.random()*6.3,r=Math.random()*2.4;part.add(e.x+cos(a)*r,H_+(Math.random()-.6)*1.6,e.y+sin(a)*r,[.9,.75,.45],.12)}bb.add(e.x+fx*1.3,H_,e.y+fy*1.3,2.2,1.6,HVX.c,1,.22+w*.5);light(e.x,H_+.4,e.y,HVX.lc,9+w*8)}
  else if(h==='kande'){const L=hvLys(),ned=e.stag>0,w=e.wind>0?1-e.wind/(e.wm||1):0,s=1.12*op,k=1+sin(t*1.6)*.025+w*.07;hvModel('kande',e.x,0,e.y,v,0,s,k,sin(t*1.1)*.02,.75+L.length*.14+d*3);hvModel('laag',e.x-cos(e.a)*.95*s,2.95*s,e.y-sin(e.a)*.95*s,v,ned?-1.5:-.75+sin(t*1.3)*.06+w*.5,s,1,0,.8+d*3);
    dd.add(e.x,.05,e.y,2,0,[.95,.75,.3],5,.25+L.length*.14,t*.2);light(e.x,3.2,e.y,0xffd070,4+L.length*2.6);bb.add(e.x,2.7*s,e.y,2.4,1.6,[1,.8,.35],1,.12+L.length*.09);
    for(const o of L){bb.add(o.x,1.9,o.y,1.5,1.5,[1,.8,.35],1,.55+.1*sin(t*5+o.x));dd.add(o.x,.06,o.y,.95,0,[1,.75,.3],5,1,t);light(o.x,1.8,o.y,0xffc860,6);const q=(t*.6+o.x*.37)%1;part.add(o.x+(e.x-o.x)*q,1.9+q*1.1,o.y+(e.y-o.y)*q,[1,.85,.45],.16)}}};
