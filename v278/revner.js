/* Askedyb: revner. En revne er en lille dungeon, der er ny hver gang: form, tema, fjender, regel og vogter trækkes på ny.
   I hvert af de tre områder står der altid én et nyt sted. Stenen i lejren åbner revner på trin: jo hurtigere, man er, jo flere trin springer man.
   Tallene står i REVNE i data.js. Formerne herunder bruges også i Det endeløse dyb (DYBFORM). */
let revne=null;
AREAS.revne={n:'Revnen',theme:'dyb',kort:1,hidden:1,hjem:'mark',d:'',floors:[{n:'Revnen',lv:1,rooms:6,mix:['skel','imp']},{n:'Vogterens kammer',lv:1,rooms:5,mix:['skel','imp']}]};
const rumR=(cx,cy,w,h=w,o={})=>({x:Math.round(cx-w/2),y:Math.round(cy-h/2),w,h,cx:Math.round(cx),cy:Math.round(cy),...o});
const iKort=r=>r.x>=4&&r.y>=4&&r.x+r.w<=N-5&&r.y+r.h<=N-5,krydser=(a,b,m=1)=>a.x<b.x+b.w+m&&a.x+a.w+m>b.x&&a.y<b.y+b.h+m&&a.y+a.h+m>b.y;
/* skubber kanten ind og ud, så den ligner sten og ikke fliser */
const flosset=p=>(g,room)=>{const n=[];for(let y=3;y<N-3;y++)for(let x=3;x<N-3;x++){const i=y*N+x;if(!g[i]&&[1,-1,N,-N].some(d=>g[i+d]===1)&&R()<p)n.push(i)}for(const i of n)g[i]=1};
/* vejen fra et rum til et andet, der ligger længst væk */
const laengst=(k,veje,fra=0)=>{const d=Array(k).fill(-1);d[fra]=0;const q=[fra];for(const i of q)for(const[a,b]of veje){const j=a===i?b:b===i?a:-1;if(j>=0&&d[j]<0){d[j]=d[i]+1;q.push(j)}}return d.indexOf(Math.max(...d))};
/* den sidste i rækken skal være målet: rummene byttes om, så vejene stadig passer */
function sidst(rum,veje,m){const k=rum.length-1,om=i=>i===m?k:i===k?m:i;[rum[m],rum[k]]=[rum[k],rum[m]];return{rum,veje:veje.map(([a,b])=>[om(a),om(b)])}}
const FORMER={
  /* Morgenrøden: et skrog med stævn og agter. Nede i lasten er det delt af skotter med en åbning, og på dækket er det åbent med master */
  skib(F){const n=F.boss?3:F.rooms,L=F.boss?14:11,y0=(N-n*L)/2|0,rum=[],hx=N/2;for(let i=0;i<n;i++)rum.push(rumR(hx,y0+(n-1-i)*L+L/2,12,L-1,{hall:false,flokke:i&&i<n-1?2:1,...(i===n-1?{last:1}:{})}));
    const bred=y=>{const t=(y+.5-y0)/(n*L);return t<.3?1.6+5.2*Math.sqrt(Math.max(0,t)/.3):t>.86?6.8-(t-.86)*9:6.8};
    return{rum,veje:rum.slice(1).map((_,i)=>[i,i+1]),efter(g,room){for(let y=y0-1;y<=y0+n*L;y++){const b=bred(y);for(let x=hx-9;x<hx+9;x++){const k=y*N+x,d=Math.abs(x+.5-hx),i=n-1-Math.floor((y-y0)/L);if(y<y0||y>=y0+n*L||d>b){g[k]=0;room[k]=0;continue}g[k]=1;room[k]=clamp(i,0,n-1)+1}}
      if(!F.boss)for(let i=1;i<n;i++){const y=y0+i*L-1,b=bred(y);for(let x=hx-9;x<hx+9;x++)if(Math.abs(x+.5-hx)<=b&&Math.abs(x+.5-hx)>1.9)g[y*N+x]=3}
      for(let y=y0;y<y0+n*L;y++)for(let x=hx-9;x<hx;x++)if(g[y*N+x]===1&&!g[y*N+x-1]&&!F.boss){g[y*N+x-1]=3;break}
      for(let i=0;i<n;i++){const y=y0+i*L+(L>>1)-3;if(F.boss?1:i&&i<n-1){g[y*N+hx]=2;G.props.push({m:F.boss?'mast':'mastfod',x:hx+.5,y:y+.5,r:Math.PI/2})}}}}},
  isgrotte(F){for(;;){const P=FORMER.grotte(F),r=P.rum[P.rum.length-1];if(F.boss)Object.assign(r,rumR(r.cx,r.cy,13,13));if(!iKort(r))continue;const f=P.efter;
    return{...P,efter(g,room){f(g,room);G.hgt=new Float32Array(N*N);const L=[];for(let y=3;y<N-3;y++)for(let x=3;x<N-3;x++){const i=y*N+x;if(g[i])continue;let d=0;for(let k=1;k<4&&!d;k++)for(let q=0;q<=k;q++)if(g[i+q*N+k-q]===1){d=k;break}if(d)L.push([i,d])}for(const[i,d]of L){g[i]=3;G.hgt[i]=.9+d*.75+R()*1.1}}}}},
  grotte(F){for(;;){const rum=[],veje=[];let x=ri(12,20),y=ri(12,20),a=rnd(.2,1.3);for(let t=0;t<200&&rum.length<F.rooms+1;t++){const w=ri(7,10),r=rumR(x,y,w,ri(7,10),{rund:1,hall:false});if(iKort(r)&&!rum.some(q=>krydser(q,r,-1))){if(rum.length)veje.push([rum.length-1,rum.length]);rum.push(r)}a+=rnd(-.9,.9);const p=rum[rum.length-1]||{cx:x,cy:y},l=rnd(8.5,11);x=p.cx+Math.cos(a)*l;y=p.cy+Math.sin(a)*l;if(x<9||y<9||x>N-10||y>N-10)a=Math.atan2(N/2-p.cy,N/2-p.cx)+rnd(-1.2,1.2)}
    if(rum.length>F.rooms){rum[rum.length-1].last=1;return{rum,veje,efter(g,room){flosset(.4)(g,room);flosset(.18)(g,room)}}}}},
  oeer(F){for(;;){const rum=[],veje=[];for(let t=0;t<500&&rum.length<F.rooms+3;t++){const r=rumR(ri(9,N-10),ri(9,N-10),ri(5,8),ri(5,8),{rund:1,hall:false,flokke:R()<.35?2:1});if(iKort(r)&&!rum.some(q=>krydser(q,r,4)))rum.push(r)}if(rum.length<F.rooms+1)continue;
    const inde=[0],ude=rum.map((_,i)=>i).slice(1);while(ude.length){let b=[1e9];for(const i of inde)for(const j of ude){const d=dist({x:rum[i].cx,y:rum[i].cy},{x:rum[j].cx,y:rum[j].cy});if(d<b[0])b=[d,i,j]}veje.push([b[1],b[2]]);inde.push(b[2]);ude.splice(ude.indexOf(b[2]),1)}
    const P=sidst(rum,veje,laengst(rum.length,veje));P.rum[P.rum.length-1].last=1;return P}},
  ring(F){const k=6,a0=R()*TAU,rum=[],veje=[];for(let i=0;i<k;i++){const a=a0+i/k*TAU;rum.push(rumR(N/2+Math.cos(a)*18,N/2+Math.sin(a)*18,ri(6,8),ri(6,8)));if(i)veje.push([i-1,i])}veje.push([k-1,0]);rum.push(rumR(N/2,N/2,11,11,{last:1,hall:false,rund:1}));veje.push([3,k]);return{rum,veje}},
  labyrint(F){const k=4,rum=[],veje=[],set=new Set([0]),st=[0];for(let j=0;j<k;j++)for(let i=0;i<k;i++)rum.push(rumR(14+i*11,14+j*11,ri(4,6),ri(4,6),{hall:R()<.6,flokke:R()<.6?1:0}));
    while(st.length){const c=st[st.length-1],x=c%k,y=c/k|0,m=[[x-1,y],[x+1,y],[x,y-1],[x,y+1]].filter(([u,v])=>u>=0&&v>=0&&u<k&&v<k&&!set.has(v*k+u)).map(([u,v])=>v*k+u);if(!m.length){st.pop();continue}const n=pick(m);set.add(n);veje.push([c,n]);st.push(n)}
    const grad=rum.map((_,i)=>veje.filter(v=>v.includes(i)).length),m=laengst(rum.length,veje);rum.forEach((r,i)=>{if(i&&grad[i]===1&&i!==m)r.kiste=1});const mr=rum[m];Object.assign(mr,rumR(mr.cx,mr.cy,8,8),{last:1,hall:true});delete mr.flokke;return sidst(rum,veje,m)},
  sal(F){const op=R()<.5,W=op?16:26,H_=op?26:16,rum=[rumR(op?N/2:12,op?52:N/2,6,6),rumR(N/2,N/2,W,H_,{hall:true,flokke:4,kiste:1,soejler:1}),rumR(op?N/2+ri(-8,8):52,op?11:N/2+ri(-8,8),10,10,{last:1})];return{rum,veje:[[0,1],[1,2]],efter(g){const r=rum[1];for(let y=r.y+3;y<r.y+r.h-2;y+=4)for(let x=r.x+3;x<r.x+r.w-2;x+=4){if(Math.abs(x-r.cx)<2&&Math.abs(y-r.cy)<2)continue;g[y*N+x]=2;G.props.push({m:'pillar',x:x+.5,y:y+.5,r:0})}}}}};
const RNAVN={grotte:['grotte','mine','hule'],oeer:['have','bro'],ring:['borg','brønd'],labyrint:['labyrint','katakombe'],sal:['sal','katedral'],gang:['krypt','passage','kælder']},RTIL=['glemte','druknede','hule','sovende','blinde','syvende','kolde','brændte','forseglede','grådige','tavse','sorte'];
const RMIX=[['skel','skel','archer','vaern','aander'],['imp','imp','cult','byld'],['wraith','cult','sanger','skel'],['imp','golem','archer','cult'],['skel','jager','jager','brute'],['cult','archer','imp','wraith'],['brute','skel','skel','imp']];
function nyRevne(o={}){const form=pick(Object.keys(RNAVN)),lv=Math.max(1,o.lv||H.lvl),mix=pick(RMIX).filter(k=>lv>=5||!FOES[k].heavy),regler=[],alle=Object.keys(RULES).filter(k=>lv>5||k!=='glas'&&k!=='frost');
  while(regler.length<(lv>=14?2:1)){const k=pick(alle);if(!regler.includes(k))regler.push(k)}
  const sejret=['moder','hald','skygge'].filter(k=>H.boss[k]);
  return revne={form,form2:pick(['gang','sal','ring','oeer'].filter(k=>k!==form)),lv,trin:o.trin||0,theme:pick(['kloster','glod','dyb']),mix,regler,navn:'Den '+pick(RTIL)+' '+pick(RNAVN[form]),boss:sejret.length&&R()<.35?pick(sejret):0,vogter:pick(lv<6?['skel','jager']:['brute','golem','vaern','jager','cult','wraith']),t:0,slut:0}}
const floorR=floorOf;floorOf=(a,f)=>{if(a!=='revne')return floorR(a,f);const r=revne||nyRevne({lv:H.lvl});return{n:f?'Vogterens kammer':r.navn,lv:r.lv+(f?1:0),rooms:REVNE.rum[f],mix:r.mix,form:f?(r.form2==='gang'?0:r.form2):(r.form==='gang'?0:r.form),boss:f?r.boss:0,vogter:f&&!r.boss?r.vogter:0}};
/* stenen i lejren vågner, når helten er gammel nok. Trinnet bestemmer niveauet */
const trinLv=t=>REVNE.grund+t,trinNu=()=>H.rev.trin||Math.max(1,H.lvl-REVNE.grund-2),revneKlar=()=>H.lvl>=REVNE.fra+4;
/* kortet i vejstenens vindue: næste trin og nogle lettere */
function revneKort(){const n=trinNu(),L=[n,n-2,n-5,n-10].filter((x,i)=>!i||x>0);return`<article class="revn"><h3>Revner</h3><p>Et nyt sted hver gang. Fæld vogteren hurtigt, så springer du flere trin.</p><div class="fl">${L.map((t,i)=>`<button data-revne="${t}" class="${i?'':'main'}">Trin ${t}, niveau ${trinLv(t)}</button>`).join('')}</div>${H.rev.bedst?`<p class="sub">Højeste trin: ${H.rev.bedst}, på ${clock(H.rev.tid)}</p>`:''}</article>`}
function aabnRevne(q,fra){if(q.laas)return false;nyRevne(q.trin?{lv:trinLv(q.trin),trin:q.trin}:{lv:q.lv});AREAS.revne.hjem=fra==='revne'?AREAS.revne.hjem:fra;AREAS.revne.theme=revne.theme;AREAS.revne.boss=revne.boss||null;AREAS.revne.n=revne.navn;
  if(fra!=='camp'&&fra!=='revne')senest.revne={x:q.x,y:q.y};return true}
/* den, der holder revnen åben */
function vogter(r){const lv=G.lv,k=G.F.vogter,e=foe(k,r.cx+.5,r.cy+.5,{el:3,mods:udvMods(lv,3).slice(0,lv<8?2:3)});e.vogter=1;e.hp=e.max=e.max*REVNE.liv/(FOES[k].heavy?1.7:1);e.dmg*=REVNE.skade;e.sc=REVNE.sc*(FOES[k].heavy?.85:1);G.vogter=e;for(let i=0;i<3;i++){const a=i/3*TAU;const x=e.x+Math.cos(a)*2.2,y=e.y+Math.sin(a)*2.2;if(open(x,y))foe(pick(G.F.mix.filter(m=>!FOES[m].heavy).concat('skel')),x,y)}}
function revneSlut(e){if(!revne||revne.slut)return;const r=revne,t=r.t;r.slut=1;H.rev.antal++;spill(e,'revne',G.lv+1);stoev(REVNE.stoev[0]+Math.round(r.lv*REVNE.stoev[1]*.5));ev('revne',r);
  if(!G.exit)G.exit={x:e.x,y:e.y,win:1,wait:2};else G.exit.win=1;if(!open(G.exit.x,G.exit.y)){const q=G.rooms[G.rooms.length-1];G.exit.x=q.cx+.5;G.exit.y=q.cy+.5}
  if(r.trin){const s=REVNE.hurtig.find(x=>t<x[0])[1],ny=r.trin+s;H.rev.trin=Math.max(H.rev.trin,ny);if(r.trin>H.rev.bedst||r.trin===H.rev.bedst&&(!H.rev.tid||t<H.rev.tid)){H.rev.bedst=r.trin;H.rev.tid=Math.round(t)}
    if(Math.floor(ny/5)>Math.floor(r.trin/5))drop(e,{item:makeItem(G.lv+1,{q:4})});
    toast('Revnen lukker sig: '+clock(t),s>1?`Så hurtigt, at du springer ${s} trin op`:'Næste trin er åbent','#ffd75e');
    const P=G.exit;for(let i=0;i<24;i++){const a=i/24*TAU*2,d=3+i*.06,x=P.x+Math.cos(a)*d,y=P.y+Math.sin(a)*d;if(open(x,y)&&at(x,y)===1&&walkable(P,{x,y})){G.gates.push({x,y,til:'revne',trin:ny,lv:trinLv(ny),op:1,n:'Trin '+ny,c:[.7,.3,1],klar:0});break}}}
  else toast('Revnen lukker sig',r.navn,'#ffd75e');persist()}
HOOK.push((t,d)=>{if(!H)return;
  if(t==='build'){if(G.area==='camp'&&H.rev&&revneKlar()){const n=trinNu();G.gates.push({x:LEJRBY.revne[0],y:LEJRBY.revne[1],til:'revne',trin:n,lv:trinLv(n),op:1,n:'Revnesten, trin '+n,c:[.7,.3,1]})}
    // hvert område har altid én revne, og den er aldrig samme sted
    if(G.land&&H.lvl>=REVNE.fra-3){const c=sted(6,{start:12});if(c){G.gates.push({x:c.x,y:c.y,til:'revne',lv:niveau(c,LANDPORT())+1,op:1,n:'Revne',c:[.7,.3,1]});G.hs.push(c);G.lights.push({x:c.x,y:c.y,r:4.5,i:1,c:'cold'});for(let i=0;i<4;i++){const a=i/4*TAU+R();G.props.push({m:i%2?'rubble':'sten2',x:c.x+Math.cos(a)*1.1,y:c.y+Math.sin(a)*1.1,r:R()*6,s:rnd(.7,1)})}G.pots=G.pots.filter(o=>dist(o,c)>1.4)}}
    if(G.area==='revne'){calc();if(rule('jagt'))for(let i=0;i<REVNE.tyve;i++){const r=G.rooms[ri(1,G.rooms.length-1)];const e=foe('tyv',r.cx+.5,r.cy+.5);e.lv=G.lv}
      if(G.f===0)toast(revne.navn,revne.regler.map(k=>RULES[k][0]).join(' og '),'#c79bff');else if(G.vogter)G.vogter.awake=false;G.goal=null;G.revS=-1}return}
  if(G.area!=='revne'||!revne)return;
  if(t==='tick'&&G.mode==='play'){const r=revne;if(!r.slut)r.t+=d;const s=Math.floor(r.t);if(s!==G.revS){G.revS=s;G.goal=[(r.trin?'Trin '+r.trin:r.navn),r.slut?'Lukket på '+clock(s):(r.trin?clock(s)+' · ':'')+(G.f?'Fæld vogteren':'Find vejen ned')]}
    if(rule('sten')&&!G.p.dead&&(G.stenT=(G.stenT??2)-d)<=0){const U=REVNE.sten;G.stenT=U.cd*rnd(.8,1.2);for(let i=0;i<U.n;i++){const a=R()*TAU,q=i?rnd(1.2,4.5):rnd(0,1),x=G.p.x+Math.cos(a)*q,y=G.p.y+Math.sin(a)*q;if(at(x,y)!==1)continue;G.zones.push({type:'tele',form:'cirkel',x,y,r:U.r,l:U.v+i*.2,m:U.v+i*.2,dmg:16*DMM(G.lv)*U.skade,c:[.8,.7,.55],lc:0xc0a070,sidst(){crush(x,y,U.r);for(const e of G.foes)if(e.hp>0&&dist(e,{x,y})<U.r+e.T.r){const v=e.max*U.fjender*(e.el||e.boss?.25:1);e.hp-=v;e.hurt=.15;e.seenT=G.t;if(e.hp<=0)slay(e)}}})}}}
  if(t==='kill'&&d&&d.vogter)revneSlut(d);if(t==='boss')revneSlut(d)});
