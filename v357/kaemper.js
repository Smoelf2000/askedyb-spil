/* Askedyb: kæmper. Tre bosser, der er for store til at være på banen. De står i dybet ved siden af en afsats og rækker ind over den.
   Kæmpen har to hænder og noget på brystet, og alt tre kan knuses. Hver knust del tager et angreb med sig, giver bytte og får hovedet til at falde ned på afsatsen.
   Alle steder er regnet fra kæmpens midte: b er til siden og a er ud mod helten. Tegningen står i gfx.js (kaempe) og læser kun G.kz. */
const KZK=24,KZR=Math.SQRT1_2,kzPos=(b,a)=>({x:KZK+(b+a)*KZR,y:KZK+(a-b)*KZR}),kzLok=p=>({b:(p.x-p.y)*KZR,a:(p.x+p.y-2*KZK)*KZR});
const bland=(a,b,k)=>a+(b-a)*k,bloed=k=>{k=clamp(k,0,1);return k*k*(3-2*k)};
let kaempeNu=null;
AREAS.kaempe={n:'Kæmpens afsats',theme:'kloster',kort:1,hidden:1,hjem:'mark',d:'',floors:[{n:'Kæmpens afsats',lv:1,rooms:1,mix:['skel','imp']}]};
const kaempeLv=k=>Math.max(KAEMPER[k].lv+1,H.lvl);
const floorK=floorOf;floorOf=(a,f)=>{if(a!=='kaempe')return floorK(a,f);const q=kaempeNu||{k:'kolos',lv:kaempeLv('kolos')};return{n:KAEMPER[q.k].sted,lv:q.lv,rooms:1,mix:['skel','imp'],boss:q.k}};
const gaaK=gaa;gaa=function(q){if(q.til==='kaempe'){const D=KAEMPER[q.kz];if(H.lvl<D.lv){if(!q.sagt||G.t-q.sagt>8){q.sagt=G.t;toast('Den sover endnu','Kom igen på niveau '+D.lv)}return}
    aabnKaempe(q.kz,G.area);senest.kaempe={x:q.x,y:q.y}}gaaK(q)};
function aabnKaempe(k,hjem){if(window.KAEMPE3D)KAEMPE3D.hent(k);kaempeNu={k,lv:kaempeLv(k)};Object.assign(AREAS.kaempe,{hjem,theme:KAEMPER[k].theme,n:KAEMPER[k].sted,boss:k})}

/* ---------- Afsatsen ---------- */
const buildK=build;build=function(a,f){G.kz=null;return a==='kaempe'?afsats():buildK(a,f)};
function afsats(){
  base('kaempe',0);const k=(kaempeNu||{k:'kolos'}).k,D=KAEMPER[k],g=G.g=new Uint8Array(N*N),room=G.room=new Uint8Array(N*N),X=24,W=15;G.rooms=[{x:X,y:X,w:W,h:W,cx:X+8,cy:X+8}];
  for(let y=X;y<X+W;y++)for(let x=X;x<X+W;x++){const s=x+y-2*X;if(s<6||s>2*W-5||(x===X||y===X)&&s<8)continue;g[y*N+x]=1;room[y*N+x]=1}
  for(let i=0;i<4;i++)for(const x of[X+W,X+W+1])for(const y of[X+W-3])if(i<2){g[(y+i)*N+x]=0}
  const P=(m,x,y,o={})=>G.props.push({m,x,y,r:R()*6,...o}),lamp=(x,y,o={})=>{G.lamps.push({x,y,...o});G.lights.push({x,y,r:o.lr||7,i:o.li||1.1,c:o.cold?'cold':'warm'})},blok=(x,y)=>{g[(y|0)*N+(x|0)]=2};
  for(const[b,a]of[[-6.2,9.2],[6.2,9.2],[-5,15.4],[5,15.4]]){const p=kzPos(b,a);p.x=(p.x|0)+.5;p.y=(p.y|0)+.5;if(!open(p.x,p.y))continue;blok(p.x,p.y);P('brazier',p.x,p.y,{r:0});lamp(p.x,p.y,{cold:k!=='slagge'&&b<0})}
  for(const[b,a]of[[-3,17],[2.6,17.6],[-7.6,12.2],[7.8,12.4]]){const p=kzPos(b,a);if(open(p.x,p.y))P(pick(['rubble','bones','sten2']),p.x,p.y,{s:rnd(.8,1.2)})}
  for(const[b,a]of[[-7.2,13.4],[7,13.6]]){const p=kzPos(b,a);if(open(p.x,p.y))heap(p.x,p.y,5,JUNK.kloster,G.rooms[0])}
  // to ladede tønder ved hver hånd: lok kæmpen til at slå dér, eller skyd dem selv
  for(const[b,a]of[[-5.4,8],[5.4,8],[-2.2,11.5],[2.4,11.8]]){const p=kzPos(b,a);if(open(p.x,p.y))G.pots.push({x:p.x,y:p.y,k:k==='rod'?'gift':'krudt',s:1.05,r:R()*6})}
  G.lights.push({...kzPos(0,9),r:9,i:.7,c:k==='slagge'?'lava':'cold'});if(k==='slagge')for(const[b,a]of[[-3,7],[3.4,10],[0,14]])G.lights.push({...kzPos(b,a),r:2.2,i:1,c:'lava'});
  const s=kzPos(0,16.6);G.start={x:s.x,y:s.y};player(s.x,s.y,-2.35);G.p.a=-2.36;
  const e=G.boss=foe(k,KZK,KZK),dele={};e.awake=false;for(const d of['v','h','b']){const q=foe('kdel',KZK,KZK);Object.assign(q,{del:d,ejer:e,name:D.dele[d],hp:e.max*KAEMPER.regler.del,max:e.max*KAEMPER.regler.del,dmg:e.dmg,usyn:9,awake:true});q.T={...FOES.kdel,r:d==='b'?1.15:.95,gore:e.T.gore};dele[d]=q}
  e.usyn=9;e.kz=G.kz={k,e,dele,op:0,t:0,brudt:{},hoved:{b:0,a:2.3,z:3.5,mode:'oppe',t:0},h:{v:nyHaand(-1),h:nyHaand(1)},sving:0};
  ev('build');
}
const nyHaand=s=>({s,b:s*4.5,a:6.1,z:.2,mode:'hjem',t:0,m:1});

/* ---------- Angreb. Hvert hører til en del og forsvinder med den ---------- */
const kzP=()=>kzLok(G.p),paaAfsats=(b,a)=>{const p=kzPos(b,a);return open(p.x,p.y)};
const kzHaand=(e,skift)=>{const K=e.kz,l=['v','h'].filter(d=>!K.brudt[d]);if(!l.length)return null;const side=kzP().b<0?'v':'h',o=side==='v'?'h':'v';const vil=skift?o:side;return l.includes(vil)?vil:l[0]};
const haevHaand=(h,b,a,v)=>Object.assign(h,{sb:h.b,sa:h.a,sz:h.z,tb:b,ta:a,mode:'op',t:v,m:v});
const KTR={
  // hånden løftes op over helten og falder. Bagefter ligger den, hvor den faldt
  slag:{v:1.15,krav:e=>kzHaand(e),start(e){const d=e.hd=kzHaand(e),q=kzP(),b=clamp(q.b,-7,7),a=clamp(q.a,5.4,15);haevHaand(e.kz.h[d],b,a,e.wind);e.maal=kzPos(b,a);varsl(e,{...e.maal,r:2.15,skade:1.15})},
    slut(e){const m=e.maal,d=e.hd;ligger(e,d);kzBrag(e,m,2.2);kzEfter(e,m)}},
  // begge hænder, den ene lige efter den anden, på hver side af helten
  dobbelt:{v:1.1,krav:e=>!e.kz.brudt.v&&!e.kz.brudt.h,start(e){const q=kzP();e.par=['v','h'].map((d,i)=>{const b=clamp(q.b+(i?1.7:-1.7),-7.5,7.5),a=clamp(q.a+(i?.4:-.4),5.4,15),m=kzPos(b,a);haevHaand(e.kz.h[d],b,a,e.wind+i*.45);varsl(e,{...m,r:2.1,skade:1,l:e.wind+i*.45});return m})},
    slut(e){ligger(e,'v');kzBrag(e,e.par[0],2.1);snart(e,.45,()=>{if(e.kz.brudt.h)return;ligger(e,'h');kzBrag(e,e.par[1],2.1)})}},
  // hånden stryger hen over afsatsen fra den ene side til den anden
  fej:{v:1.2,krav:e=>kzHaand(e,1),start(e){const d=e.hd=kzHaand(e,1),h=e.kz.h[d],a=clamp(kzP().a,6,14.5);Object.assign(h,{sb:h.b,sa:h.a,sz:h.z,tb:-h.s*8,ta:a,mode:'fej',t:e.wind,m:e.wind});const p=kzPos(h.s*8,a);e.fz=varsl(e,{form:'linje',...p,a:vinkel(p,kzPos(0,a)),r:16,b:1.25,skade:1.05})},
    slut(e){const p=G.p,h=e.kz.h[e.hd];SFX.swing();shake=Math.max(shake,10);for(let b=-7;b<8;b+=1.4)crush(...Object.values(kzPos(b,h.ta)),1.2);if(inde(e.fz,p)&&!p.dead&&!(p.dash>0)){const q=kzPos(h.tb,h.ta),a=vinkel(p,q);p.push={x:Math.cos(a),y:Math.sin(a),t:.16}}h.mode='hjem';h.vent=.5}},
  // det, kæmpen bærer på brystet
  bryst:{v:1.05,krav:e=>!e.kz.brudt.b,start(e){const p=kzPos(0,3.6);
      if(e.k==='kolos')[[0,6.2],[6.2,9.6],[9.6,13.4],[13.4,19]].forEach(([i,r],n)=>varsl(e,{form:n?'ring':'cirkel',...p,r,ri:i,skade:1,l:e.wind+n*.5}));
      else if(e.k==='rod'){e.gr=[];for(let i=0;i<4;i++)for(let n=0;n<9;n++){const b=rnd(-6,6),a=rnd(7,14);if(paaAfsats(b,a)&&!e.gr.some(q=>dist(q,kzPos(b,a))<2.4)){const m=kzPos(b,a);e.gr.push(m);varsl(e,{...m,r:1.25,skade:.7,c:[.4,1,.3],lc:0x7aff5a});break}}}
      else{const q=kzP(),o=Math.atan2(q.b,q.a-3.2)*-1+Math.PI/4;e.ov=R()<.5?1:-1;for(let i=0;i<3;i++)varsl(e,{form:'kegle',...p,a:o+(i-1)*.42*e.ov,r:14.5,v:.24,skade:1.05,l:e.wind+i*.42})}},
    slut(e){const p=kzPos(0,3.6);SFX.boom();shake=Math.max(shake,10);
      if(e.k==='kolos')[6.2,9.6,13.4,19].forEach((r,n)=>snart(e,n*.5,()=>{SFX.boom();shake=Math.max(shake,7);ring(p.x,p.y,r,e.T.fc,e.T.lc,1,.45)}));
      else if(e.k==='rod')for(const m of e.gr){burst(m,12,['#9fe070','#6a4a2a'],3);for(let i=0;i<2;i++)if(G.foes.filter(q=>q.hjaelp).length<10){const x=m.x+rnd(-.7,.7),y=m.y+rnd(-.7,.7),f=open(x,y);kald(e,'imp',f?x:m.x,f?y:m.y,.5)}}
      else for(let i=0;i<3;i++)snart(e,i*.42,()=>{SFX.boom();const a=kzP()&&0;for(let r=3;r<13;r+=2.4)for(const z of[0]){const o=e.ovA[i],x=p.x+Math.cos(o)*r,y=p.y+Math.sin(o)*r;if(open(x,y))ild(x,y,1.1,1.6,e,.16)}})},efter:e=>e.k==='kolos'?1.6:e.k==='slagge'?1:0},
  // hovedet hamrer ned på afsatsen. Så ligger det der, og nu kan det rammes
  nik:{v:1.3,start(e){const q=kzP(),b=clamp(q.b,-3.2,3.2),a=clamp(q.a,6.4,9),h=e.kz.hoved;Object.assign(h,{sb:h.b,sa:h.a,sz:h.z,tb:b,ta:a,mode:'op',t:e.wind,m:e.wind});e.maal=kzPos(b,a);varsl(e,{...e.maal,r:2.7,skade:1.35})},slut(e){kzBrag(e,e.maal,2.8);hovedNed(e,KAEMPER.regler.nede)}},
  // sten, rødder eller slagge regner ned
  regn:{v:.7,start(e){},slut(e){const n=7+e.kz.n*2;for(let i=0;i<n;i++)snart(e,i*.24,()=>{const p=G.p,t=i%2,x=p.x+rnd(-1,1)*(t?3.2:.4),y=p.y+rnd(-1,1)*(t?3.2:.4);G.zones.push({type:'tele',form:'cirkel',x,y,r:1.35,l:.95,m:.95,dmg:e.dmg*.8,c:e.T.fc,lc:e.T.lc,af:e,sidst(){if(e.k==='slagge')ild(x,y,1,1.8,e,.15)}})})},efter:()=>1.6},
  // det sidste brøl: find et af de tre steder, hvor det ikke når hen
  brøl:{v:2.2,krav:e=>e.kz.n>1,start(e){const H_=[];for(let i=0;i<80&&H_.length<3;i++){const b=rnd(-5.5,5.5),a=rnd(7.5,14.5),p=kzPos(b,a);if(frit(p.x,p.y)&&!H_.some(h=>dist(h,p)<4))H_.push({...p,r:1.45})}const c=kzPos(0,10);varsl(e,{form:'sikker',...c,r:13,hul:H_,skade:1.7})},slut(e){SFX.roar();SFX.boom();shake=Math.max(shake,18);const c=kzPos(0,6);ring(c.x,c.y,13,e.T.fc,e.T.lc,1,.6)},efter:()=>1}};
const KZLISTE=[['slag','bryst','nik','fej','slag','dobbelt'],['slag','bryst','regn','nik','fej'],['regn','bryst','nik','slag','brøl'],['nik','regn','brøl','nik','regn']];
const kzBrag=(e,m,r)=>{SFX.boom();shake=Math.max(shake,14);crush(m.x,m.y,r);ring(m.x,m.y,r+.3,e.T.fc,e.T.lc,1,.45);burst(m,20,e.T.gore,4.4,20);if(GFX.stoev)for(let i=0;i<5;i++)GFX.stoev(m.x+rnd(-1.5,1.5),m.y+rnd(-1.5,1.5),1.3)};
const ligger=(e,d)=>{const h=e.kz.h[d];if(e.kz.brudt[d])return;h.mode='hvil';h.b=h.tb;h.a=h.ta;h.z=.15;h.t=KAEMPER.regler.haandHvil};
/* hvad et slag efterlader, er forskelligt for de tre */
function kzEfter(e,m){const p=G.p;if(e.k==='kolos')G.zones.push({type:'tele',form:'ring',...m,r:4.2,ri:2.2,l:.6,m:.6,dmg:e.dmg*.6,af:e});
  else if(e.k==='rod'){const a=vinkel(m,p);for(const i of[-1,0,1])G.zones.push({type:'tele',form:'linje',...m,a:a+i*.6,r:6.5,b:.5,l:.75,m:.75,dmg:e.dmg*.7,af:e,slow:1.6});snart(e,.75,()=>{SFX.crack();for(const i of[-1,0,1])for(let r=1.5;r<6.5;r+=1.2)burst({x:m.x+Math.cos(a+i*.6)*r,y:m.y+Math.sin(a+i*.6)*r},3,['#6a4a2a','#9fe070'],2)})}
  else ild(m.x,m.y,2,3.2,e,.2)}
function hovedNed(e,t){const h=e.kz.hoved;if(h.mode!=='op'){h.tb=clamp(kzP().b*.4,-2,2);h.ta=6.6}Object.assign(h,{mode:'nede',b:h.tb,a:h.ta,z:.75,t});const p=kzPos(h.b,h.a);e.x=p.x;e.y=p.y;e.usyn=0;e.wind=0;aabn(e,t)}

/* ---------- Kæmpens tanker og lemmer ---------- */
const thinkK=think;think=function(e,dt){if(e.del)return delTik(e,dt);if(!e.kz)return thinkK(e,dt);kzTik(e,dt)};
const braend=(e,dt)=>{if(e.burn>0){e.burn-=dt;if((e.burnT=(e.burnT||0)-dt)<=0){e.burnT=.5;const d=e.burnD*.5;e.seenT=G.t;hitTal(e,d);if(d>1)skadeTal(e,d,{brand:1})}}};
const hitTal=(e,d)=>{e.hp-=d;if(e.del){const q=e.ejer;q.hp=Math.max(q.max*.05,q.hp-d)}if(e.hp<=0)slay(e)};
function delTik(e,dt){e.hurt=Math.max(0,e.hurt-dt);e.slow=e.stun=e.stag=e.wind=e.kx=e.ky=0;e.frz=0;if(e.hp>0)braend(e,dt)}
function kzTik(e,dt){const K=e.kz,L=KAEMPER.regler,p=G.p;e.hurt=Math.max(0,e.hurt-dt);e.stun=e.kx=e.ky=e.slow=e.frz=0;e.a=Math.PI/4;K.t+=dt;
  if(!e.awake){if(kzP().a<L.vaagn+2.2||K.t>2.2){e.awake=true;K.op=.001;G.gates=[];music('boss');SFX.roar();shake=Math.max(shake,14);bossSig(e,window.gensynOrd?gensynOrd(e,KAEMPER[e.k].start):KAEMPER[e.k].start)}return}
  if(K.op<1){K.op=Math.min(1,K.op+dt/2.1);shake=Math.max(shake,6);if(K.op>=1){SFX.roar();shake=Math.max(shake,16);e.cd=.6;e.n=0}}
  if(e.hp<=0)return;braend(e,dt);if(e.hp<=0)return;const klar=K.op>=1;
  if(e.stag>0){e.stag-=dt;if(e.stag<=0)e.stag=0}
  // hovedet
  const h=K.hoved;h.t-=dt;K.n=['v','h','b'].filter(d=>K.brudt[d]).length;const sidst=K.n>2;
  if(h.mode==='op'){const k=1-Math.max(0,h.t)/h.m;h.b=bland(h.sb,h.tb,bloed((k-.2)/.5));h.a=bland(h.sa,h.ta-1.6,bloed((k-.2)/.6));h.z=h.t<.15?bland(.75,4.8,h.t/.15):bland(h.sz,4.8,bloed(k/.6));if(h.t<.15)h.a=bland(h.ta,h.ta-1.6,h.t/.15)}
  else if(h.mode==='nede'){if(h.t<=0){h.mode=sidst?'ligger':'oppe'}}
  const vil=sidst?{b:Math.sin(K.t*.9)*.25,a:6.1,z:1.15+Math.sin(K.t*1.7)*.12}:{b:Math.sin(K.t*.7)*.35,a:2.3,z:3.5+Math.sin(K.t*1.3)*.15};
  if(h.mode==='oppe'||h.mode==='ligger'){if(sidst)h.mode='ligger';const k=1-Math.exp(-dt*3.2);h.b=bland(h.b,vil.b,k);h.a=bland(h.a,vil.a,k);h.z=bland(h.z,vil.z,k)}
  const naas=klar&&h.z<1.9&&h.a>4.4;e.usyn=naas?0:9;const hp=naas?kzPos(h.b,h.a):{x:KZK,y:KZK};e.x=hp.x;e.y=hp.y;
  // hænderne
  for(const d of['v','h']){const q=K.h[d],f=K.dele[d];if(K.brudt[d]){q.z=bland(q.z,2.4,1-Math.exp(-dt*3));q.b=bland(q.b,q.s*3.9,1-Math.exp(-dt*3));q.a=bland(q.a,2.6+Math.sin(K.t*2+q.s)*.3,1-Math.exp(-dt*3));continue}
    q.t-=dt;const k=1-Math.max(0,q.t)/q.m;
    if(q.mode==='op'){q.b=bland(q.sb,q.tb,bloed(k/.62));q.a=bland(q.sa,q.ta,bloed(k/.62));q.z=q.t<.13?bland(.15,L.loeft,Math.max(0,q.t)/.13):bland(q.sz,L.loeft,bloed(k/.5));if(q.t<-.6)q.mode='hjem'}
    else if(q.mode==='fej'){const m=.8;q.a=bland(q.sa,q.ta,bloed(k/.5));q.b=k<m?bland(q.sb,q.s*8.4,bloed(k/.6)):bland(q.s*8.4,q.tb,bloed((k-m)/(1-m)));q.z=k<m?bland(q.sz,1.4,bloed(k/.6)):.35;if(q.t<-.6)q.mode='hjem'}
    else if(q.mode==='hvil'){if(q.t<=0)q.mode='hjem'}
    else if((q.vent=(q.vent||0)-dt)<=0){const w=1-Math.exp(-dt*3.4);q.b=bland(q.b,q.s*4.5+Math.sin(K.t*.8+q.s)*.2,w);q.a=bland(q.a,6.1+Math.sin(K.t*.6+q.s*2)*.2,w);const v=Math.hypot(q.b-q.s*4.5,q.a-6.1)>1.2?1.5:.15;q.z=bland(q.z,v,w)}
    saetDel(f,q.b,q.a,klar&&q.z<.95)}
  if(!K.brudt.b)saetDel(K.dele.b,0,h.mode==='nede'?4.2:4.6,klar);
  if(!klar||p.dead)return;
  if(e.uroer>0){e.uroer-=dt;return}
  if(e.wind>0){e.wind-=dt;if(e.wind<=0){const T=KTR[e.mode];T.slut(e);e.cd=(window.gradPause?gradPause():1)*L.ro*(1-.12*K.n)*(H.dif>0?.85:1)+(T.efter?T.efter(e):0)+(e.mode==='slag'||e.mode==='dobbelt'?.35:0)}return}
  e.cd-=dt;if(e.cd>0||e.stag>0||h.mode==='nede')return;kzVaelg(e)}
const saetDel=(f,b,a,kan)=>{const p=kan?kzPos(b,a):{x:KZK,y:KZK};f.x=p.x;f.y=p.y;f.usyn=kan?0:9};
function kzVaelg(e){const F=KZLISTE[e.kz.n];let k=null;for(let i=0;i<F.length&&!k;i++){const q=F[e.n++%F.length];if(!KTR[q].krav||KTR[q].krav(e))if(q!==e.mode||i===F.length-1)k=q}k=k||'nik';const T=KTR[k];e.mode=k;e.wm=e.wind=T.v*(window.gradVarsel?gradVarsel():1)*(H.dif>0?BOSS.regler.mareridt:1)*(1-.05*e.kz.n);T.start(e);
  if(k==='bryst'&&e.k==='slagge')e.ovA=G.zones.filter(z=>z.af===e&&z.form==='kegle').map(z=>z.a);ev('varsel',e)}

/* ---------- Når en del går i stykker ---------- */
const hitFoeK=hitFoe;hitFoe=function(e,...a){if(!e.del)return hitFoeK(e,...a);const h0=e.hp,r=hitFoeK(e,...a),d=h0-Math.max(0,e.hp);if(d>0&&e.ejer.hp>0)e.ejer.hp=Math.max(e.ejer.max*.05,e.ejer.hp-d);return r};
const slayK=slay;slay=function(e){if(!e.del)return slayK(e);knust(e)};
function knust(f){if(f.gone)return;f.gone=1;f.hp=0;const e=f.ejer,K=e.kz,d=f.del;K.brudt[d]=G.t||.01;K.n=['v','h','b'].filter(q=>K.brudt[q]).length;ryd(e);G.acts=G.acts.filter(a=>a.af!==e);e.wind=0;
  SFX.boom();SFX.crack();SFX.roar();slo=.35;shake=Math.max(shake,20);ring(f.x,f.y,4,e.T.fc,e.T.lc,1,.7);burst(f,34,[...e.T.gore,KAEMPER[e.k].hex],5,40);say(f,f.name+' er knust','#ffd75e',24,2.6);
  const m=open(f.x,f.y)?f:{...kzPos(d==='b'?0:K.h[d].s*3.6,7.6)};spill(m,'kaempedel',G.lv,{first:!H.boss[e.k]});tael('kdel');charge(BAL.ult.el);ev('del',{e,d});
  K.hoved.mode='falder';hovedNed(e,KAEMPER.regler.knust);if(K.n>2)bossSig(e,KAEMPER[e.k].sidste)}

HOOK.push((t,d)=>{if(!H)return;
  if(t==='enter'&&G.kz)G.goal=[FOES[G.kz.k].n,'Slå delene i stykker, så falder hovedet ned til dig'];
  if(t==='build'&&window.KAEMPE3D){if(G.area==='start')KAEMPE3D.hent('kolos');else if(G.area!=='kaempe')KAEMPE3D.slip()}
  if(t==='build'&&G.land&&!rolig())for(const k in KAEMPER)if(KAEMPER[k].land===G.area){const D=KAEMPER[k],c=sted(6.5,{start:16});if(!c)continue;if(window.KAEMPE3D)KAEMPE3D.hent(k);G.gates.push({x:c.x,y:c.y,til:'kaempe',kz:k,op:1,n:FOES[k].n,lv:kaempeLv(k),c:D.c});G.hs.push(c);G.lights.push({x:c.x,y:c.y,r:5.5,i:1.1,c:k==='slagge'?'lava':'cold'});
    for(let i=0;i<6;i++){const a=i/6*TAU+R()*.5;G.props.push({m:['sten','sten2','rubble'][i%3],x:c.x+Math.cos(a)*1.5,y:c.y+Math.sin(a)*1.5,r:R()*6,s:rnd(.8,1.1)})}G.pots=G.pots.filter(o=>dist(o,c)>1.8);if(H.lvl>=D.lv&&!H.boss[k])G.markers.push({x:c.x,y:c.y})}
  if(t==='boss'&&d.kz){const K=d.kz;K.doed=G.t;K.hoved.mode='doed';toast(FOES[d.k].n+' synker ned i dybet','','#ffd75e');bossSig(d,KAEMPER[d.k].doed);G.goal=[FOES[d.k].n,'Den er faldet. Gå gennem lyset'];const p=kzPos(0,15.2);Object.assign(G.exit,{x:p.x,y:p.y})}
  // de tre kræfter, som kun kæmperne giver
  if(!G.p||G.p.dead||!S.pw)return;const L=KAEMPER.regler,p=G.p;
  if(t==='comboHit'&&d%10===0&&S.pw.has('skaelv')&&every('skaelv',.5)){const q=L.skaelv;SFX.boom();shake=Math.max(shake,7);ring(p.x,p.y,q.r,[.35,.65,1],0x5aa8ff,1,.4);crush(p.x,p.y,q.r);for(const e of[...G.foes])if(e.hp>0&&dist(e,p)<q.r+e.T.r)hitFoe(e,q.mul,0,0,{ally:1,w:2})}
  if(t==='hurt'&&S.pw.has('slaggehud')&&every('slaggehud',L.slagge.cd)){const q=L.slagge;ring(p.x,p.y,q.r,[1,.42,.08],0xff6a20,1,.4);burst(p,16,['#ffb050','#ff5a20'],4,30);for(const e of[...G.foes])if(e.hp>0&&dist(e,p)<q.r+e.T.r)hitFoe(e,q.mul,0,0,{ally:1,burn:.4})}
  if(t==='tick'&&G.mode==='play'&&S.pw.has('rodfast')){if(p.mv>0||p.dash>0){G.stille=0;return}G.stille=(G.stille||0)+d;if(G.stille>L.rod.ro&&every('rodfast',L.rod.cd)){const q=L.rod,l=G.foes.filter(e=>e.hp>0&&!(e.usyn>0)&&dist(e,p)<q.r+e.T.r);if(!l.length)return;ring(p.x,p.y,q.r,[.4,1,.3],0x7aff5a,5,.6);for(const e of l)hitFoe(e,q.mul,0,0,{ally:1,stun:q.hold,slow:2})}}});
const faneK=window.questTab;window.questTab=()=>{const h=faneK(),L=Object.keys(KAEMPER).filter(k=>KAEMPER[k].land);return h.replace('<h3>Hemmeligheder</h3>',`<h3>Kæmper</h3><ul class="ql">${L.map(k=>`<li><b>${FOES[k].n}</b><span>${H.boss[k]?H.boss[k]===1?'Faldet én gang':'Faldet '+H.boss[k]+' gange':H.lvl>=KAEMPER[k].lv?'Venter i '+AREAS[KAEMPER[k].land].n:'Vågner på niveau '+KAEMPER[k].lv}</span></li>`).join('')}</ul><h3>Hemmeligheder</h3>`)};
