/* DREADKNELL: kampen mod Abbed Morvar. Han var for let (30-12-2026), fordi han er langsom og står helt alene. Han har ikke fået mere liv eller skade, men tre nye ting:
   1. Døde munke: når en tredjedel af livet er væk, rejser han små grupper bag helten, så man skal vælge mellem dem og ham.
   2. Røgen: han forsvinder og dukker op bag helten. En rød ring viser hvor, før han rammer, og bagefter er han åben.
   3. Vreden: ved den sidste tredjedel er pauserne kortere, og nogle angreb følges straks af et til (par). Han er først åben efter det andet.
   Den stærke helt: falder den første tredjedel af hans liv hurtigt (hast: [fuld virkning, ingen virkning] i sekunder), tager han helten alvorligt: flere munke, kortere pauser og par allerede fra anden fase. En ny spiller mærker det aldrig. haard(e) er 0 til 1, og tallene er i HAARD.
   Alle tal står i MORVAR, for hver sværhedsgrad. munke: så mange rejser sig ad gangen. maks: han kalder ikke flere, så længe så mange lever. varsel: så længe ses ringen, før han lander (ganges på gradens eget varsel). aaben: så længe er han åben efter røgen. pause: pauserne i anden og tredje fase, 1 er som i første
   Første gang man møder ham (ikke på Bone), har han færre angreb: FOERSTE. Prøver: tools/t-morvar.js. Mål ham alene: node tools/morvar.js */
const MORVAR={r:2.3,bag:1.3,munkAf:3.4,munkLiv:.8,
  iron:{munke:2,maks:2,varsel:1,aaben:1.5,pause:[.8,.5],par:{roeg:'slag1'}},
  blood:{munke:3,maks:3,varsel:.95,aaben:1.2,pause:[.75,.45],par:{roeg:'fej',slag1:'roeg',vifte:'roeg'}},
  bone:{munke:3,maks:2,varsel:.95,aaben:1.2,pause:[.85,.6],par:{roeg:'fej',fej:'roeg',vifte:'roeg'}}};
const HAARD={hast:[8,18],munke:3,efterKald:.3,pause:.6,aaben:.55,par:{roeg:'slag1',slag1:'roeg',vifte:'roeg'}};
const haard=e=>e&&e.haard||0;
const morvarT=()=>MORVAR[H&&!H.laan&&H.grad]||MORVAR.blood,erMorvar=e=>e.k==='boss',munkeI=()=>G.foes.filter(q=>q.munk&&q.hp>0).length;
const roegsky=(x,y)=>{burst({x,y},26,['#7a4ad0','#3a1a66','#b07bff'],2.6,70);ring(x,y,1.5,[.55,.25,1],0x8a4dff,6,.45)};
Object.assign(TRAEK,{
  roeg:{v:.45,klip:'call',start(e){roegsky(e.x,e.y)},slut(e){roegsky(e.x,e.y);SFX.swing();e.usyn=1;e.saerL={k:'roeg',t:0}}},
  /* munkene rejser sig på den anden side af helten, set fra ham */
  munke:{v:1.1,klip:'call',krav:()=>munkeI()<morvarT().maks,start(e){const p=G.p,n=morvarT().munke+Math.round(HAARD.munke*haard(e)),a=vinkel(e,p);e.gr=[];for(let i=0;i<n;i++){const v=a+(i-(n-1)/2)*.75;for(let q=MORVAR.munkAf;q>1.6;q-=.4){const x=p.x+Math.cos(v)*q,y=p.y+Math.sin(v)*q;if(frit(x,y)&&walkable(p,{x,y})&&e.gr.every(g=>Math.hypot(g[0]-x,g[1]-y)>1)){e.gr.push([x,y]);varsl(e,{x,y,r:.8,skade:.5});break}}}
      for(let i=0;i<40&&e.gr.length<n;i++){const v=R()*TAU,q=rnd(2.6,4.4),x=p.x+Math.cos(v)*q,y=p.y+Math.sin(v)*q;if(frit(x,y)&&walkable(p,{x,y})&&e.gr.every(g=>Math.hypot(g[0]-x,g[1]-y)>1)){e.gr.push([x,y]);varsl(e,{x,y,r:.8,skade:.5})}}},
    slut(e){e.kaldt=1;SFX.boom();e.gr.forEach(([x,y],i)=>{ring(x,y,1.1,farve(e),lys(e),6,.4);burst({x,y},10,['#6a5f58','#b07bff'],2.6,30);const m=kald(e,i?'skel':'cult',x,y,MORVAR.munkLiv);Object.assign(m,{munk:1,name:'Død munk',look:'cult',tint:[.42,.5,.62,.6]})})}}});
/* er angrebet det første i et par, går han straks videre til det andet i stedet for at stå åben */
const morvarVidere=e=>{const h=haard(e)>=.5,k=erMorvar(e)&&(e.fase===2||h&&e.fase===1)&&!e.led&&{...h?HAARD.par:{},...morvarT().par}[e.mode];if(k)e.kaede=k;return!!k};
saerGang.roeg=(e,L)=>{const p=G.p,M=MORVAR;
  if(!L.z){let q=null;for(let i=0;i<12&&!q;i++){const a=p.a+Math.PI+(i>>1)*(i&1?.5:-.5),x=p.x+Math.cos(a)*M.bag,y=p.y+Math.sin(a)*M.bag;if(frit(x,y)&&walkable(p,{x,y}))q=[x,y]}q=q||friVed(p.x,p.y)||[e.x,e.y];
    L.w=saerTid(morvarT().varsel);e.x=q[0];e.y=q[1];L.t=0;L.z=varsl(e,{x:e.x,y:e.y,r:M.r,l:L.w,skade:1});return}
  if(L.t<L.w)return;
  saerSlut(e);e.a=vinkel(e,p);roegsky(e.x,e.y);brag(e,M.r);if(morvarVidere(e))e.cd=.25;else aabn(e,morvarT().aaben*(1-HAARD.aaben*haard(e)))};
const strikeMo=strike;strike=function(e,...a){strikeMo(e,...a);if(erMorvar(e)&&!e.saerL&&morvarVidere(e))e.efter=0};
const bossPickMo=bossPick;bossPick=function(e,d){if(erMorvar(e)){const k=e.kaede;e.kaede=null;e.led=k?1:0;if(k)return bossAngreb(e,k)}return bossPickMo(e,d)};
const thinkMo=think;think=function(e,dt){const w=e.wind;thinkMo(e,dt);if(erMorvar(e)&&w>0&&!(e.wind>0)&&!(e.stag>0)&&!(e.uroer>0))e.cd*=morvarPause(e);if(!erMorvar(e)||e.uroer>0||e.hp<=0)return;
  // vakler han, mens han kalder på brødrene i anden fase, prøver han igen, til de er kommet
  if(e.stag>0){e.kaede=e.fase===1&&!e.kaldt?'munke':null;return}if(e.kaede&&!(e.wind>0)&&!e.saerL&&!(e.staa>G.t))e.cd=Math.min(e.cd,.25)};
HOOK.push((t,e)=>{
  // brødrene rejser sig, lige når han har kaldt på dem
  if(t==='fase'&&erMorvar(e)){e.kaede=null;if(e.fase===1){const[a,b]=HAARD.hast;e.haard=clamp((b-(e.kamptid||0))/(b-a),0,1);e.kaede='munke'}else if(e.fase===2){if(haard(e)>=.5)e.kaede='munke';e.fc=[1,.2,.5];e.lc=0xff3a7a}return}
  if(t!=='tick'||!G.boss)return;const b=G.boss;if(erMorvar(b)&&b.awake)b.kamptid=(b.kamptid||0)+e;if(erMorvar(b)&&b.fase===2&&b.hp>0&&!(b.usyn>0)&&!((b.gnist=(b.gnist||0)-e)>0)){b.gnist=.12;burst(b,2,['#ff5a9a','#b07bff'],1.6,60)}});

/* ---------- Angrebene i hver fase ---------- */
const morvarFaser=(B,L)=>B.map((f,i)=>({...f,t:L[i]}));
/* pausen efter et angreb. cd er allerede sat ud fra fasen i bosser.js, så her ganges kun forskellen på */
const morvarPause=e=>e.fase?(e.mode==='munke'?1-(1-HAARD.efterKald)*haard(e):1)*morvarT().pause[e.fase-1]*(1-HAARD.pause*haard(e))/BOSS.boss.faser[e.fase].cd:1;
BOSS.boss.faser=morvarFaser(BOSS.boss.faser,[['fej','klokke','roeg','vifte','klokke2'],['klokkefald','fej','roeg','straaler','munke','klokke2','vifte'],['roeg','klokker','klokkefald','fej','munke','straaler2','vifte','klokke3']]);

FOERSTE.boss=[['slag1','roeg'],['klokkefald','slag1','roeg','munke','klokke'],['roeg','klokkefald','slag1','munke','vifte','klokke']];
RAAD.roeg='Han dukker op bag dig. Gå ud af ringen, og slå så';RAAD.munke=RAAD.grave;
