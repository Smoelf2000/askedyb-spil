/* DREADKNELL: bossernes særlige angreb. Hver boss har ét, som ingen anden har, og herrerne bag dødsportene har en vildere udgave af det.
   Reglerne: det tager pladsen fra et andet angreb i anden fase og frem, så der ikke kommer flere slag. Det vises på jorden, før det rammer, det kan altid undviges ved at gå, og bagefter er bossen åben.
   Første gang står angrebets navn over bossen, og der kommer et kort råd (RAAD i laer.js). Navn og råd står i SAERSLAG, tallene i SAERT.
   En ny boss: en linje i SAERSLAG og et angreb i TRAEK. Ting, der bevæger sig, er zoner lavet med lever(): de tegnes af saerZone i gfx.js og rammer højst én gang i sekundet.
   Prøver: tools/t-saerslag.js. */
const SAERT={ramtIgen:.9,
  klokke:{r:2.3,ly:2.1,v:2,skade:.7},kaede:{r:4.8,hul:1.15,tid:2.3,skade:.8,drej:.3},kor:{v:.85,r:8,skade:.85},loft:{fart:5,jag:1.4,v:.95,r:2.5,skade:1.05},
  krone:{l:8.5,b:2.3,r:.75,tid:2.3,skade:.85},snit:{n:3,v:.8,r:9,b:.7,skade:.85},bredside:{v:.5,afst:2.1,b:1,skade:.95},spiral:{n:9,v:.17,r:.95,skade:.7},
  jagt:{r:4.6,fart:12,tid:1.5,v:.75},lyt:{tid:1.35,frist:.3,skade:.8},sol:{n:2,r:8,b:.5,fart:.5,tid:4.2,skade:.75},rod:{n:2,r:.65,fart:4.3,drej:1.9,tid:3.8,skade:.85,lokket:3},
  toende:{n:5,afst:2.5,r:.7,fart:6.5,skade:.8},brik:{s:2.2,v:1.05,skade:.75},stemme:{v:1.15,skade:.75},
  time:{n:12,r:4.3,v:.2,skade:.75},flet:{b:.5,v:1.05,skade:.8},flod:{b:1.15,v:1.05,skade:.9}};
/* k: angrebet i TRAEK (kæmperne: KTR). n: navnet over bossen. raad: hvad man gør */
const SAERSLAG={
  boss:{k:'klokkefald',n:'Den faldende klokke',raad:'Gå væk fra klokken, og løb så helt ind til den. Dér når klangen dig ikke'},
  demon:{k:'kaedering',n:'Den glødende kæde',raad:'Kæden lukker sig om dig. Løb ud gennem hullet'},
  stemme:{k:'kor',n:'Koret',raad:'Gulvet rammes ét stykke ad gangen. Gå hen, hvor det lige har slået ned'},
  moder:{k:'loft',n:'Under loftet',raad:'Løb fra skyggen på gulvet. Når den står stille, falder hun'},
  hald:{k:'krone',n:'Den flyvende krone',raad:'Kronen kommer tilbage. Bliv væk fra hele buen'},
  skygge:{k:'tresnit',n:'Tre snit i mørket',raad:'Gå til siden for hver streg. Der kommer tre'},
  skipper:{k:'bredside',n:'Bredsiden',raad:'Kuglerne kommer fra den ene side til den anden. Gå hen, hvor de lige har ramt'},
  ysra:{k:'spiral',n:'Havets hvirvel',raad:'Stil dig mellem de to arme af vand'},
  urulv:{k:'jagt',n:'Jagten',raad:'Den løber rundt om dig. Gå til siden, når stregen kommer'},
  lytter:{k:'lyt',n:'Den lytter',raad:'Stå helt stille, til den er færdig med at lytte'},
  solkonge:{k:'solhjul',n:'Solhjulet',raad:'Gå med strålerne rundt. Det er lettest tæt på ham'},
  rodkonge:{k:'jagrod',n:'De jagende rødder',raad:'Løb fra rødderne. Lok dem ind i ham selv, så er han åben'},
  krofatter:{k:'toender',n:'Sidste omgang',raad:'Stil dig mellem tønderne'},
  stenklang:{k:'brikker',n:'Den klingende sten',raad:'Halvdelen af gulvet slår først. Gå så derhen, hvor det lige har slået'},
  borgmester:{k:'afstemning',n:'Afstemningen',raad:'Den ene halvdel slår først. Gå så over på den'},
  kolos:{k:'timeslag',n:'De tretten slag',raad:'Slagene går rundt som et ur. Gå ud af midten før det sidste'},
  rod:{k:'flet',n:'Flettede rødder',raad:'Stil dig i et hul mellem rødderne, og flyt dig så ét skridt'},
  slagge:{k:'flod',n:'Slaggefloden',raad:'Find den tørre stribe. Den flytter sig én gang'},
  // herrerne bag dødsportene: samme slags angreb som den, de ligner, men med en ny drejning
  d_ulrik:{k:'klokkefald2',n:'De to klokker',raad:'Løb ind til klokken, hver gang en er faldet'},
  d_hammer:{k:'kaedering2',n:'Den drejende kæde',raad:'Hullet i kæden drejer. Følg det, og løb ud'},
  d_haengt:{k:'femsnit',n:'Fem reb',raad:'Gå til siden for hver streg. Der kommer fem'},
  d_soester:{k:'spiral2',n:'De fire strømme',raad:'Stil dig mellem to af armene'},
  d_is:{k:'lyt2',n:'Vinterstille',raad:'Stå helt stille, begge gange hun lytter'},
  d_sol:{k:'solhjul2',n:'Den sorte krans',raad:'Gå med strålerne rundt. Halvvejs vender de'},
  d_fader:{k:'jagrod2',n:'Hele skovens rødder',raad:'Løb fra rødderne. Lok dem ind i ham selv, så er han åben'},
  d_kok:{k:'toender2',n:'Hele kælderen',raad:'Stil dig mellem tønderne. Der kommer to rækker'},
  d_tone:{k:'brikker2',n:'Den knuste skala',raad:'Skift plads tre gange. Gå altid derhen, hvor det lige har slået'},
  d_vagt:{k:'afstemning2',n:'Midnatsrunden',raad:'Skift side, hver gang der er slået. Der kommer fire slag'}};

/* ---------- Fælles ---------- */
const saerTid=t=>t*(window.gradVarsel?gradVarsel():1)*(H.dif>0?BOSS.regler.mareridt:1);
/* en farlig ting, der lever i flere sekunder. klar: så længe er den kun et varsel. sk: skade. f(z,dt) flytter den. slutF kaldes, når den er færdig */
function lever(e,z){const q={type:'lever',lever:1,form:'rul',x:e.x,y:e.y,r:1,a:0,dmg:0,t:0,klar:0,sk:0,l:1,af:e,n:e.mode,c:farve(e),lc:lys(e),...z};q.m=q.l;G.zones.push(q);return q}
const indeS=inde;inde=function(z,p,r=.15){switch(z.form){
  case'rul':return dist(z,p)<z.r+r;
  case'hjul':{const dx=p.x-z.x,dy=p.y-z.y;if(z.t<z.klar&&r<.2)return false;for(let i=0;i<z.n2;i++){const a=z.a+i*TAU/z.n2,c=Math.cos(a),s=Math.sin(a),u=dx*c+dy*s;if(u>.6&&u<z.r+r&&Math.abs(dy*c-dx*s)<z.b+r)return true}return false}
  // kæden: et tov i en cirkel med et hul. For den, der leder efter et sikkert sted (r er stor), er hele det indre farligt
  case'kaede':{const dx=p.x-z.x,dy=p.y-z.y,d=Math.hypot(dx,dy),c=Math.cos(z.a),s=Math.sin(z.a);if(dx*c+dy*s>0&&Math.abs(dy*c-dx*s)<z.hul-Math.min(r,.2))return false;return r>.3?d<z.r+r:Math.abs(d-z.r)<.3+r}
  case'intet':case'stille':return false}
  return indeS(z,p,r)};
HOOK.push((t,dt)=>{if(t!=='tick'||!G.p||!G.zones)return;const p=G.p;for(const z of[...G.zones]){if(!z.lever)continue;z.t+=dt;if(z.f)z.f(z,dt);
  if(z.sk&&z.l>0&&z.t>=z.klar&&!p.dead&&!(z.igen>G.t)&&inde(z,p)){z.igen=G.t+SAERT.ramtIgen;G.kilde={n:z.n,af:z.af};hurt(z.sk,z.af);if(z.ramt)z.ramt(z)}
  if(z.l<=dt&&z.slutF){const f=z.slutF;z.slutF=null;f(z)}}});
const lynS=(e,x,y,x2,y2,l=.32,i=1)=>G.fx.push({bolt:1,x,y,x2,y2,l,sd:i,c3:farve(e),lc:lys(e)});
const friVed=(x,y,m=1.5)=>{for(let q=0;q<=m;q+=.3)for(let i=0;i<8;i++){const u=x+Math.cos(i*TAU/8)*q,v=y+Math.sin(i*TAU/8)*q;if(frit(u,v))return[u,v]}return null};
/* angrebet er ikke slut endnu, selv om der ikke ligger noget på jorden: så længe venter bossen */
const daek=(e,l)=>lever(e,{form:'intet',l});
const naesteSlag=(e,t,f)=>snart(e,t,()=>{if(!(e.uroer>0))f()});

/* ---------- Angrebene ---------- */
/* klokken falder, hvor helten står. Så klinger den gennem hele salen, og kun helt inde ved den er der stille */
function klokkefald(e,n,v){const K=SAERT.klokke,g=G.p,q=friVed(g.x,g.y)||[e.x,e.y],[x,y]=q,w=saerTid(K.v);varsl(e,{x,y,r:K.r,l:v,skade:K.skade});
  lever(e,{form:'intet',tegn:'klokke',x,y,r:K.ly,klar:v,l:v+w+.35});
  naesteSlag(e,v,()=>{shake=Math.max(shake,14);SFX.klokke&&SFX.klokke();crush(x,y,K.r);varsl(e,{form:'sikker',x:e.x,y:e.y,r:RUM+7,l:w,hul:[{x,y,r:K.ly}],skade:K.skade});
    naesteSlag(e,w,()=>{SFX.boom();shake=Math.max(shake,12);ring(x,y,RUM+3,farve(e),lys(e),1,.7);if(n>1)klokkefald(e,n-1,saerTid(1.15))})})}
/* kæden ligger i en cirkel om helten og strammes. Hullet vender altid mod et sted, man kan gå hen */
function kaedering(e,drej){const K=SAERT.kaede,g=G.p,x=g.x,y=g.y,L=[];for(let i=0;i<16;i++){const a=i*TAU/16;let u=0;while(u<K.r+1.2&&frit(x+Math.cos(a)*(u+.4),y+Math.sin(a)*(u+.4)))u+=.4;L.push([u,a])}const m=Math.max(...L.map(q=>q[0])),a=pick(L.filter(q=>q[0]>=m-.01))[1],t=saerTid(K.tid),R0=Math.max(3.4,Math.min(K.r,m));
  lever(e,{form:'kaede',tegn:'kaede',x,y,a,r:R0,hul:K.hul,klar:e.wind,l:e.wind+t,sk:e.dmg*K.skade,f(z,dt){if(z.t<z.klar)return;z.r=Math.max(.2,R0*(1-(z.t-z.klar)/t));if(drej&&z.r>1.6)z.a+=drej*dt},ud(z){return[z.x+Math.cos(z.a)*(R0+1.2),z.y+Math.sin(z.a)*(R0+1.2)]},slutF(z){SFX.boom();shake=Math.max(shake,11);ring(z.x,z.y,2,farve(e),lys(e),1,.4);burst(z,20,[hex2(e),'#ffffff'],4,30)}})}
/* fra den ene side til den anden. Den, der flytter sig ind bag slagene, går fri */
function snitgang(e,n){const S_=SAERT.snit;e.usyn=1;e.saerL={k:'snit',i:0,n,t:0};burst(e,18,[hex2(e),'#1a0f2e'],3,40);ring(e.x,e.y,1.6,farve(e),lys(e),6,.4);SFX.swing()}
/* den ene arm går gennem det sted, hvor helten står */
function spiral(e,n){const S_=SAERT.spiral,s=R()<.5?1:-1,a0=vinkel(e,G.p)-s*clamp(Math.round((dist(e,G.p)-1.4)/.78),0,S_.n-1)*.3;for(let k=0;k<n;k++)for(let i=0;i<S_.n;i++){const a=a0+k*TAU/n+s*i*.3,q=1.4+i*.78,x=e.x+Math.cos(a)*q,y=e.y+Math.sin(a)*q;if(!open(x,y))continue;varsl(e,{form:'rund',x,y,r:S_.r,l:e.wind+i*saerTid(S_.v),skade:S_.skade})}
  for(let i=0;i<S_.n;i++)naesteSlag(e,e.wind+i*saerTid(S_.v),()=>{if(i%3===0)SFX.boom();shake=Math.max(shake,4);for(let k=0;k<n;k++){const a=a0+k*TAU/n+s*i*.3,q=1.4+i*.78;vand(e.x+Math.cos(a)*q,e.y+Math.sin(a)*q)}})}
function lytning(e,n){const L=SAERT.lyt;lever(e,{form:'stille',tegn:'stille',r:1.1,l:L.tid,f(z){const p=G.p;z.x=p.x;z.y=p.y;if(z.t<L.frist||z.brudt||p.dead)return;if(p.mv>0||p.dash>0){z.brudt=1;z.l=.05;SFX.boom();shake=Math.max(shake,12);lynS(e,e.x,e.y,p.x,p.y,.4,3);ring(p.x,p.y,1.8,farve(e),lys(e),1,.4);G.kilde={n:e.mode,af:e};hurt(e.dmg*L.skade,e)}},
  slutF(z){if(!z.brudt)say(G.p,'Den hørte dig ikke','#bfe6ff',18,2.6);if(n>1)naesteSlag(e,saerTid(.9),()=>{say(G.p,'Stå stille!','#bfe6ff',26,3);naesteSlag(e,saerTid(.7),()=>lytning(e,n-1))})}})}
/* strålerne står stille som varsel og drejer så hen mod helten */
function solhjul(e,n,vend){const S_=SAERT.sol,s=R()<.5?1:-1,T=S_.tid;lever(e,{form:'hjul',tegn:'hjul',n2:n,a:vinkel(e,G.p)-s*Math.min(Math.PI/n,.85),r:S_.r,b:S_.b,klar:e.wind,l:e.wind+T,sk:e.dmg*S_.skade,f(z,dt){z.x=e.x;z.y=e.y;const t=z.t-z.klar;if(t<0)return;let v=Math.min(1,t*2);if(vend)v*=t<T*.45?1:t<T*.6?0:-1;z.a+=s*S_.fart*v*dt}})}
/* rødderne graver sig efter helten, men de drejer langsomt. Rammer en af dem kongen selv, er han åben længe */
function jagrod(e,n){const K=SAERT.rod;for(let i=0;i<n;i++){const a=vinkel(e,G.p)+(i-(n-1)/2)*.9,x=e.x+Math.cos(a)*1.5,y=e.y+Math.sin(a)*1.5;lever(e,{tegn:'rod',x,y,a,r:K.r,klar:.7,l:saerTid(1)*.5+K.tid,sk:e.dmg*K.skade,spor:[],f(z,dt){const p=G.p,b=vinkel(z,p),q=Math.atan2(Math.sin(b-z.a),Math.cos(b-z.a));z.a+=clamp(q,-K.drej*dt,K.drej*dt);const v=K.fart*clamp(z.t/1.1,.12,1)*dt;z.x+=Math.cos(z.a)*v;z.y+=Math.sin(z.a)*v;
    if((z.sp=(z.sp||0)-dt)<=0){z.sp=.1;z.spor.push([z.x,z.y,z.t]);if(z.spor.length>16)z.spor.shift();if(z.spor.length%3===0)burst(z,3,['#6a4a2a','#9fe070'],2)}
    if(z.t>1&&dist(z,e)<e.T.r+.55&&e.hp>0){ryd(e);G.acts=G.acts.filter(q=>q.af!==e);SFX.crack();brag(e,1.8);aabn(e,K.lokket);ev('lokket',e)}},slutF(z){burst(z,10,['#6a4a2a','#9fe070'],3)}})}}
function toender(e,raekker){const K=SAERT.toende,a=vinkel(e,G.p),c=Math.cos(a),s=Math.sin(a);for(let r=0;r<raekker;r++)for(let i=0;i<K.n;i++){const o=(i-(K.n-1)/2+(r?.5:0))*K.afst,x=e.x-s*o+c*.8,y=e.y+c*o+s*.8,v=e.wind+r*(saerTid(1.2)+.45);if(!open(x,y))continue;
    const streg=l=>varsl(e,{form:'linje',x,y,a,r:11,b:K.r*.9,skade:0,tynd:1,l});if(r)naesteSlag(e,v-saerTid(1.2),()=>streg(saerTid(1.2)));else streg(v);naesteSlag(e,v,()=>lever(e,{tegn:'toende',x,y,a,r:K.r,l:2.1,sk:e.dmg*K.skade,f(z,dt){z.x+=c*K.fart*dt;z.y+=s*K.fart*dt;crush(z.x,z.y,.6);if(!open(z.x,z.y)&&z.l>.05){z.l=.01;z.f=null}},ramt(z){z.l=.01},slutF(z){if(G.fx.length<200)burst(z,9,['#7a4a24','#c98a4a',hex2(e)],3.4,20);SFX.smash&&SFX.smash('toende')}}))}
  for(let r=0;r<raekker;r++)naesteSlag(e,e.wind+r*(saerTid(1.2)+.45),()=>{SFX.swing();shake=Math.max(shake,7)})}
/* når et angreb slår flere gange, vises det næste slag først, når det forrige har ramt, så der kun er rødt ét sted ad gangen */
const paaTur=(e,k,v,t,f)=>k?naesteSlag(e,v-t,()=>f(t)):f(v);
/* gulvet som et bræt: først de ene felter, så de andre */
function brikker(e,n){const K=SAERT.brik,s=K.s,x0=e.x,y0=e.y,o=ri(0,1);for(let k=0;k<n;k++){const v=e.wind+k*saerTid(K.v);paaTur(e,k,v,saerTid(K.v),l=>{for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++){if(((i+j+k+o)&1)||Math.hypot(i,j)>3.7||!open(x0+i*s,y0+j*s))continue;varsl(e,{form:'linje',x:x0+i*s-s/2,y:y0+j*s,a:0,r:s,b:s/2,skade:K.skade,l})}
    });naesteSlag(e,v,()=>{SFX.boom();SFX.crack();shake=Math.max(shake,9);for(let j=-3;j<=3;j+=1)for(let i=-3;i<=3;i+=1)if(!((i+j+k+o)&1)&&Math.hypot(i,j)<3.7)burst({x:x0+i*s,y:y0+j*s},2,[hex2(e),'#ffffff'],2,50)})}}
/* salen deles i to, lige dér hvor helten står */
function afstemning(e,n){const K=SAERT.stemme,p=G.p,a=vinkel(e,p),s0=R()<.5?1:-1;for(let k=0;k<n;k++){const b=a+(k>1?Math.PI/2:0),s=k%2?-s0:s0,v=e.wind+k*saerTid(K.v),nx=-Math.sin(b)*s*4.5,ny=Math.cos(b)*s*4.5;
    paaTur(e,k,v,saerTid(K.v),l=>varsl(e,{form:'linje',x:e.x+nx-Math.cos(b)*8,y:e.y+ny-Math.sin(b)*8,a:b,r:16,b:4.5,skade:K.skade,l}));
    if(k<2&&e.k==='borgmester')say({x:e.x+nx*.6,y:e.y+ny*.6},k?'For':'Imod','#ffb0a0',26,1.4);
    naesteSlag(e,v,()=>{SFX.boom();shake=Math.max(shake,12);for(let i=0;i<5;i++)lynS(e,e.x+nx*(.2+i*.4)-Math.cos(b)*7,e.y+ny*(.2+i*.4)-Math.sin(b)*7,e.x+nx*(.2+i*.4)+Math.cos(b)*7,e.y+ny*(.2+i*.4)+Math.sin(b)*7,.3,i*3)})}}
Object.assign(TRAEK,{
  klokkefald:{v:1.25,klip:'rain',start(e){klokkefald(e,1,e.wind)},slut(){},aaben:2},
  klokkefald2:{v:1.2,klip:'rain',start(e){klokkefald(e,2,e.wind);daek(e,e.wind+saerTid(SAERT.klokke.v)*2+saerTid(1.15)+.35)},slut(){},aaben:2.2},
  kaedering:{v:1,klip:'call',start(e){kaedering(e,0)},slut(){SFX.swing()},aaben:1.8},
  kaedering2:{v:1,klip:'call',start(e){kaedering(e,(R()<.5?1:-1)*SAERT.kaede.drej)},slut(){SFX.swing()},aaben:2},
  kor:{v:1.3,klip:'ring',start(e){const K=SAERT.kor,a0=vinkel(e,G.p),s=R()<.5?1:-1;for(let i=0;i<4;i++){const a=a0+s*(i-1)*Math.PI/2,v=e.wind+i*saerTid(K.v);varsl(e,{form:'kegle',x:e.x,y:e.y,a,r:K.r,v:Math.PI/4,l:v,svag:i?saerTid(K.v)+.1:0,skade:K.skade});naesteSlag(e,v,()=>{SFX.boom();shake=Math.max(shake,9);for(const o of[-.5,-.17,.17,.5])lynS(e,e.x,e.y,e.x+Math.cos(a+o)*K.r,e.y+Math.sin(a+o)*K.r,.34,o*9+i)})}},slut(){},aaben:1.9},
  loft:{v:.8,klip:'raab',start(){},slut(e){e.saerL={k:'loft',t:0,f:0,x:e.x,y:e.y};SFX.swing();burst(e,16,['#8a7265',hex2(e)],4,10)}},
  krone:{v:.95,klip:'fan',start(e){const K=SAERT.krone,s=R()<.5?1:-1,d=clamp(dist(e,G.p),1.2,K.l*.96),a=vinkel(e,G.p)-s*Math.atan2(K.b*Math.sin(2*Math.asin(d/K.l)),d),T=saerTid(1)*K.tid/1.2,x0=e.x,y0=e.y,sted=t=>{const q=Math.PI*t,u=K.l*Math.sin(q),v=s*K.b*Math.sin(2*q);return[x0+Math.cos(a)*u-Math.sin(a)*v,y0+Math.sin(a)*u+Math.cos(a)*v]};
    e.kr=lever(e,{tegn:'krone',r:K.r,klar:e.wind,l:e.wind+T,sk:e.dmg*K.skade,vej:Array.from({length:26},(_,i)=>sted((i+.5)/26)),f(z){const t=z.t-z.klar;if(t<0)return;[z.x,z.y]=sted(Math.min(1,t/T));crush(z.x,z.y,.6)}})},slut(){SFX.swing()},aaben:1.7},
  tresnit:{v:.6,klip:'spin',start(){},slut(e){snitgang(e,SAERT.snit.n)}},
  femsnit:{v:.6,klip:'spin',start(){},slut(e){snitgang(e,5)}},
  bredside:{v:1.2,klip:'raab',start(e){const K=SAERT.bredside,a=vinkel(e,G.p),n=[-Math.sin(a),Math.cos(a)],s=R()<.5?1:-1;for(let i=0;i<6;i++){const o=s*(i-2.5)*K.afst,x=e.x+n[0]*o-Math.cos(a)*4,y=e.y+n[1]*o-Math.sin(a)*4,v=e.wind+i*saerTid(K.v);varsl(e,{form:'linje',x,y,a,r:14,b:K.b,l:v,svag:i?saerTid(K.v)*2+.1:0,skade:K.skade});
    naesteSlag(e,v,()=>{SFX.boom();shake=Math.max(shake,10);for(const d of[-.35,.35])lynS(e,x+n[0]*d,y+n[1]*d,x+n[0]*d+Math.cos(a)*14,y+n[1]*d+Math.sin(a)*14,.26,i*2+d);for(let k=2;k<14;k+=3)burst({x:x+Math.cos(a)*k,y:y+Math.sin(a)*k},3,['#c98a4a','#8a7265','#ffd090'],3,30)})}},slut(){},aaben:1.8},
  spiral:{v:1.2,klip:'ring',start(e){spiral(e,2)},slut(){},aaben:1.7},
  spiral2:{v:1.2,klip:'ring',start(e){spiral(e,4)},slut(){},aaben:1.9},
  jagt:{v:.7,klip:'raab',start(){},slut(e){const p=G.p;SFX.roar&&SFX.roar();e.saerL={k:'jagt',t:0,a:vinkel(p,e),s:R()<.5?1:-1}}},
  lyt:{v:1.5,klip:'ring',start(e){say(G.p,'Stå stille!','#bfe6ff',28,3);lever(e,{form:'intet',tegn:'oere',l:e.wind})},slut(e){lytning(e,1)},aaben:1.8},
  lyt2:{v:1.5,klip:'ring',start(e){say(G.p,'Stå stille!','#bfe6ff',28,3);lever(e,{form:'intet',tegn:'oere',l:e.wind})},slut(e){lytning(e,2);daek(e,SAERT.lyt.tid*2+saerTid(1.6)+.1)},aaben:1.9},
  solhjul:{v:1.2,klip:'ring',start(e){solhjul(e,SAERT.sol.n)},slut(){SFX.boom()},aaben:1.9},
  solhjul2:{v:1.2,klip:'ring',start(e){solhjul(e,3,1)},slut(){SFX.boom()},aaben:2},
  jagrod:{v:1,klip:'slam',start(e){for(const o of[-.65,.65])varsl(e,{form:'linje',x:e.x,y:e.y,a:e.a+o,r:2.2,b:.45,skade:0,tynd:1})},slut(e){SFX.crack();brag(e,1.4);jagrod(e,SAERT.rod.n)},aaben:1.4},
  jagrod2:{v:1,klip:'slam',start(e){for(const o of[-1.3,0,1.3])varsl(e,{form:'linje',x:e.x,y:e.y,a:e.a+o,r:2.2,b:.45,skade:0,tynd:1})},slut(e){SFX.crack();brag(e,1.4);jagrod(e,3)},aaben:1.4},
  toender:{v:1.1,klip:'fan',start(e){toender(e,1);daek(e,e.wind+1.7)},slut(){},aaben:1.7},
  toender2:{v:1.1,klip:'fan',start(e){toender(e,2);daek(e,e.wind+saerTid(1.2)+2.1)},slut(){},aaben:2},
  brikker:{v:1.4,klip:'slam',start(e){brikker(e,2);daek(e,e.wind+saerTid(SAERT.brik.v)+.05)},slut(){},aaben:1.9},
  brikker2:{v:1.4,klip:'slam',start(e){brikker(e,3);daek(e,e.wind+2*saerTid(SAERT.brik.v)+.05)},slut(){},aaben:2.1},
  afstemning:{v:1.5,klip:'slam',start(e){afstemning(e,2);daek(e,e.wind+saerTid(SAERT.stemme.v)+.05)},slut(){},aaben:1.9},
  afstemning2:{v:1.5,klip:'slam',start(e){afstemning(e,4);daek(e,e.wind+3*saerTid(SAERT.stemme.v)+.1)},slut(){},aaben:2.1}});

/* ---------- Når bossen selv er væk fra sin plads: loftet, snittene og jagten ---------- */
function saerSlut(e){e.saerL=null;e.usyn=0;e.hojt=0}
const saerGang={
  loft(e,L,dt){const K=SAERT.loft,p=G.p;
    if(L.f===0){e.hojt=Math.min(11,L.t*L.t*42);if(L.t>.5){e.usyn=1;L.f=1;L.t=0;L.z=lever(e,{form:'intet',tegn:'skygge',x:e.x,y:e.y,r:1.5,l:9})}return}
    if(L.f===1){const d=dist(L.z,p),v=Math.min(d,K.fart*dt);if(d>.02){L.z.x+=(p.x-L.z.x)/d*v;L.z.y+=(p.y-L.z.y)/d*v}if(L.t>saerTid(K.jag)&&(d<1||L.t>saerTid(K.jag)+1)){const q=friVed(L.z.x,L.z.y,2.5)||[L.x,L.y],w=saerTid(K.v);L.f=2;L.t=0;L.w=w;L.z.x=q[0];L.z.y=q[1];L.z.l=w;varsl(e,{x:q[0],y:q[1],r:K.r,l:w,skade:K.skade});e.x=q[0];e.y=q[1]}return}
    const k=L.w-L.t;if(k<.3){e.usyn=0;e.hojt=Math.max(0,k/.3*11)}if(k<=0){saerSlut(e);brag(e,K.r);aabn(e,2.3)}},
  snit(e,L){const K=SAERT.snit,p=G.p;if(L.t<L.naeste)return;
    if(L.z){const z=L.z,x=z.x+Math.cos(z.a)*z.r,y=z.y+Math.sin(z.a)*z.r;SFX.swing();shake=Math.max(shake,6);for(const o of[-.1,.1])lynS(e,z.x-Math.sin(z.a)*o,z.y+Math.cos(z.a)*o,x-Math.sin(z.a)*o,y+Math.cos(z.a)*o,.3,L.i+o);L.z=null}
    if(L.i<L.n){const w=saerTid(K.v)*(L.i?1:1.2),a=L.a=L.i?L.a+1.1+R()*.9:R()*TAU;L.z=varsl(e,{form:'linje',x:p.x-Math.cos(a)*K.r/2,y:p.y-Math.sin(a)*K.r/2,a,r:K.r,b:K.b,l:w,skade:K.skade});L.i++;L.naeste=L.t+w;return}
    saerSlut(e);const a=L.a;let q=null;for(let d=2.6;d>.9&&!q;d-=.4)if(frit(p.x+Math.cos(a)*d,p.y+Math.sin(a)*d)&&walkable(p,{x:p.x+Math.cos(a)*d,y:p.y+Math.sin(a)*d}))q=[p.x+Math.cos(a)*d,p.y+Math.sin(a)*d];if(q){e.x=q[0];e.y=q[1]}burst(e,16,[hex2(e),'#ffffff'],3,30);ring(e.x,e.y,1.6,farve(e),lys(e),6,.4);aabn(e,2.2)},
  jagt(e,L,dt){const K=SAERT.jagt,p=G.p;
    if(L.z){if(L.t<L.w)return;const a=L.z.a;e.saerL=null;e.a=a;e.jaget=1;e.loeb={a,l:9.5,v:17,ramt:0};SFX.roar&&SFX.roar();return}
    L.a+=L.s*K.fart/K.r*dt;const x=p.x+Math.cos(L.a)*K.r,y=p.y+Math.sin(L.a)*K.r,d=Math.hypot(x-e.x,y-e.y)||1,v=Math.min(d,K.fart*1.15*dt),x0=e.x,y0=e.y;step(e,(x-e.x)/d*v,(y-e.y)/d*v,Math.min(.4,e.T.r));e.mv=1;e.a=Math.atan2(y-e.y,x-e.x);if(Math.hypot(e.x-x0,e.y-y0)<v*.3){L.s=-L.s;L.a=vinkel(p,e)}
    if(L.t>saerTid(K.tid)&&los(e,p)){L.t=0;L.w=saerTid(K.v);e.a=vinkel(e,p);e.mv=0;e.klip='raab';L.z=varsl(e,{form:'linje',x:e.x,y:e.y,a:e.a,r:9.5,b:1,l:L.w,skade:0})}else if(L.t>5){saerSlut(e);e.cd=.6}}};
/* bossen bliver stående, til angrebet er slut (staa), så varslet passer. Vakler den, mens den varsler, bliver angrebet ikke til noget */
const strikeS=strike;strike=function(e,...a){const v=e.saerV;e.saerV=0;strikeS(e,...a);if(v)e.staa=G.t+G.zones.reduce((m,z)=>z.af===e?Math.max(m,z.l):m,0)};
const thinkS=think;think=function(e,dt){const L=e.saerL;if(e.staa>G.t&&!L&&!(e.stag>0)&&!(e.uroer>0)&&e.hp>0){if(bossFase(e)<=(e.fase||0)){for(const k of['hurt','steady','sw'])e[k]=Math.max(0,(e[k]||0)-dt);e.rk=Math.max(0,(e.rk||0)-dt*.9);e.cd=Math.max(.1,e.cd-dt);e.mv=0;return}e.staa=0}if(e.saerV&&e.stag>0){e.saerV=0;ryd(e);G.acts=G.acts.filter(q=>q.af!==e)}
  if(!L){thinkS(e,dt);if(e.jaget&&!e.loeb&&e.hp>0){e.jaget=0;if(!(e.stag>0))aabn(e,1.6)}return}
  if(e.hp<=0||e.uroer>0||G.p.dead){saerSlut(e);return thinkS(e,dt)}if(e.stag>0||e.stun>0){if(!e.usyn){saerSlut(e);ryd(e)}return thinkS(e,dt)}
  e.hurt=0;L.t+=dt;e.steady=Math.max(e.steady,.2);L.naeste=L.naeste||0;saerGang[L.k](e,L,dt)};
/* under loftet og i mørket kan den ikke rammes */
const hitFoeSaer=hitFoe;hitFoe=function(e,...a){if(e.saerL&&e.usyn)return 0;return hitFoeSaer(e,...a)};

/* ---------- Kæmperne ---------- */
Object.assign(KTR,{
  // tolv slag rundt som på en urskive, og det trettende i midten
  timeslag:{v:1.1,krav:e=>e.k==='kolos',start(e){const K=SAERT.time,o=ri(0,11),t=saerTid(K.v),s=R()<.5?1:-1;for(let i=0;i<K.n;i++){const a=(o+s*i)/K.n*TAU,p=kzPos(Math.sin(a)*K.r*1.25,11-Math.cos(a)*K.r);if(open(p.x,p.y))varsl(e,{...p,r:1.3,l:e.wind+i*t,skade:K.skade})}varsl(e,{...kzPos(0,11),r:2.9,l:e.wind+K.n*t+.2,skade:K.skade})},slut(){SFX.klokke&&SFX.klokke()},efter:()=>SAERT.time.n*SAERT.time.v+1.4},
  // rødder på kryds og tværs, og så det samme en gang til, flyttet et halvt felt
  flet:{v:1.2,krav:e=>e.k==='rod',start(e){const K=SAERT.flet,ua=vinkel(kzPos(0,5),kzPos(0,9)),ub=vinkel(kzPos(0,5),kzPos(4,5));for(let k=0;k<2;k++){const v=e.wind+k*saerTid(K.v),o=k*1.75;paaTur(e,k,v,saerTid(K.v),l=>{for(let i=-2;i<=2;i++)varsl(e,{form:'linje',...kzPos(i*3.5+o-.9,4.5),a:ua,r:14,b:K.b,l,skade:K.skade});for(let i=0;i<4;i++)varsl(e,{form:'linje',...kzPos(-8,6+i*3.5+o),a:ub,r:16,b:K.b,l,skade:K.skade})});
      snart(e,v,()=>{SFX.boom();SFX.crack();shake=Math.max(shake,9);for(let i=0;i<14;i++)burst(kzPos((ri(-2,2))*3.5+o-.9,rnd(6,15)),2,['#6a4a2a','#9fe070'],2.6)})}},slut(){},efter:()=>2.2},
  // floden fylder afsatsen undtagen én stribe, to gange
  flod:{v:1.4,krav:e=>e.k==='slagge',start(e){const K=SAERT.flod,ua=vinkel(kzPos(0,5),kzPos(0,9)),b=kzP().b,h0=clamp(Math.round(b/2.4)+(R()<.5?1:-1),-2,2),h1=h0+(h0>0?-1:1);[h0,h1].forEach((h,k)=>{const v=e.wind+k*saerTid(K.v);paaTur(e,k,v,saerTid(K.v),l=>{for(let i=-3;i<=3;i++)if(i!==h)varsl(e,{form:'linje',...kzPos(i*2.4,4.5),a:ua,r:14,b:K.b,l,skade:K.skade})});
      snart(e,v,()=>{SFX.boom();shake=Math.max(shake,11);for(let i=-3;i<=3;i++)if(i!==h)for(let a=6;a<16;a+=3)burst(kzPos(i*2.4,a),3,['#ff7a20','#ffd090','#3d1f1a'],3,40)})})},slut(){},efter:()=>2}});
KZLISTE[1].splice(1,0,'timeslag','flet','flod');KZLISTE[2].splice(2,0,'timeslag','flet','flod');KZLISTE[3].splice(2,0,'timeslag','flet','flod');

/* ---------- Ind i kampene ---------- */
/* i anden fase er det det første, bossen gør. Senere ligger det længere inde. Står et angreb der to gange, tager det pladsen fra det ene */
const medSaer=(t,k,i)=>{const L=[...t],d=L.findIndex((q,n)=>L.indexOf(q)!==n);if(d>=0)L.splice(d,1);L.splice(i>1?Math.min(2,L.length):0,0,k);return L};
for(const b in SAERSLAG){const S_=SAERSLAG[b],k=S_.k;RAAD[k]=S_.raad;if(BOSS[b])BOSS[b].faser=BOSS[b].faser.map((f,i)=>i?{...f,t:medSaer(f.t,k,i)}:f);if(FOERSTE[b])FOERSTE[b]=FOERSTE[b].map((t,i)=>i?medSaer(t,k,i):t)}
HOOK.push((t,e)=>{if(t==='build'){G.saerSagt=null;return}if(t!=='varsel'||!e)return;const S_=SAERSLAG[e.k];if(!S_||S_.k!==e.mode)return;if(!e.kz)e.saerV=1;say(e.kz?kzPos(0,8):e,S_.n,'#ff8a7a',26,e.kz?2.4:4.2);
  // rådet kommer én gang i hver kamp, til bossen er fældet første gang. laer.js har allerede givet det til de bosser, man lærer
  if(!H||H.laan||G.area==='bane'||(H.boss||{})[e.k]||H.grad==='bone'||DB.tips&&DB.tips.off||laererBoss(e)||G.saerSagt)return;G.saerSagt=1;toast('',S_.raad,'#ffd75e',5)});
