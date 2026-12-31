/* DREADKNELL del 2: otte sideopgaver, fire på Vragkysten og fire i De sorte marker, hos folk, der bor der. Reglerne for folk og trin står i landfolk.js, og her er de nye slags trin (LFK), som kun giver mening i de to lande:
   Vragkysten handler om tidevandet og om Svaret:
     d2skib    noget ligger under de to skibe, der spærrer genvejene. Man kan kun nå det, mens havet løfter dem.
     d2perle   muslinger åbner sig i renderne lige efter ebben og lukker sig igen, når sandet er tørt.
     d2gaade   tre kister og tre sande svar. En forkert kiste koster kun en kamp.
     d2optog   tre druknede følger heltens lygte. De skal kunne se den, og de skal over en rende.
   De sorte marker handler om at være stille:
     d2stille  en søvngænger går forrest. Hører hun helten, står hun stille lidt.
     d2vise    fire fugleskræmsler spiller en række, og man går hen til dem i samme orden. Lyset viser den også, så den kan spilles uden lyd.
     d2slag    det omvendte af alt andet i landet: et klokkeskræmsel skal have lov at slå det fjerde slag.
     d2spire   man står stille ved en spire, til den tør komme op.
   Intet kan tabes. Tallene står i D2S. Tidevandets faser læses i G.vkT (vrag.js) og larmen i G.hvL (have.js), så ændres de dér, følger opgaverne med. Er helten tæt på noget, der venter på vandet, kommer det hurtigere (vent).
   Prøves i tools/t-del2side.js. */
const D2S={skib:{naer:12,vent:7},perle:{n:3,l:17,naer:12,vent:7,vagt:2},gaade:{vagt:3},optog:{moed:3.4,ser:9.5,luft:1.55,fart:5,fare:5.5,frem:2.6,bag:.45,vagt:3},
  stille:{fart:2.2,vaek:2.6,vent:13,ryd:6,frem:1.1},vise:{r:2.4,naer:.95,hoer:7.5,tone:.62,igen:10,vers:[3,4,5],vagt:2},slag:{vagt:4,igen:5,liv:4},spire:{r:2.3,gro:6,ned:3,stille:.9,larm:2.4,hoer:8,klokke:4.6}};
const D2SV={c:[[.15,.95,.85],[1,.72,.2],[.72,.45,1],[1,.42,.5]],lc:[0x3ae0d0,0xffc050,0xb080ff,0xff7088],r:[1,1.26,1.5,1.89]};
const d2sLyd=typeof sfx==='function'?sfx('d2s_vise',.08,(s,r)=>s('klokke',.8,{r})):()=>{};
/* det nærmeste felt til o, hvor man altid kan stå: på land, uden for renderne og skibene */
function d2sBred(o){const T=G.vkT,V=new Set(T?[...T.R,...T.S].flatMap(r=>r.C):[]);let b=null,m=1e9;for(let j=-11;j<=11;j++)for(let i=-11;i<=11;i++){const x=(o.x|0)+i,y=(o.y|0)+j,k=y*N+x,d=Math.hypot(x+.5-o.x,y+.5-o.y);if(d>=m||x<3||y<3||x>N-4||y>N-4||G.g[k]!==1||!G.naas[k]||V.has(k))continue;m=d;b={x:x+.5,y:y+.5}}return b||{x:o.x,y:o.y}}
const d2sBit=(q,j)=>(qs(q.id).har||0)>>j&1,d2sTaet=(o,r)=>dist(o,G.p)<r;
/* ét er klaret. Er det det sidste, går opgaven videre */
function d2sEn(r,j,ord){const q=r.q,S=qs(q.id);S.har=(S.har||0)|1<<j;const n=lfTael(q);SFX.item();if(ord)tale('','',ord);if(n>=lfAntal(r.T))lfVidere(q);else{lfMaerker(q);goal();persist()}}
const d2sVaek=t=>{t.used=1;G.things=G.things.filter(o=>o!==t)};
/* lad vandet komme, når helten står og venter på det */
const d2sSkynd=s=>{const T=G.vkT;if(T.fase===''&&T.t>s){T.t=s;return true}return false};

/* ---------- Under kølen ---------- */
LFK.d2skib={byg(r){r.O=[]},
  tik(r){const T=G.vkT,q=r.q;if(!T||!T.S.length)return;if(!r.klar){r.klar=1;T.S.forEach((s,j)=>{if(d2sBit(q,j)||j>=lfAntal(r.T))return;const t=lfTingNy(q,{x:s.x,y:s.y,m:r.T.m,s:1.3,lab:r.T.lab,on(){if(t.used)return;d2sVaek(t);r.O=r.O.filter(o=>o!==t);ring(t.x,t.y,2,[.8,.9,1],0xd0e8ff,1,.5);d2sEn(r,j,r.T.ord[lfTael(q)])}});t.bred=d2sBred(t);r.O.push(t)});lfMaerker(q)}
    if(r.fase!==T.fase){r.fase=T.fase;lfMaerker(q)}
    if(r.O.some(t=>d2sTaet(t,D2S.skib.naer))&&d2sSkynd(D2S.skib.vent)&&!r.sagt){r.sagt=1;toast('Skibet letter snart','Gå ind under det, når vandet er kommet','#8fe6e0',5)}},
  maerker(r,til){if(!r.klar)return r.T.ved.forEach((v,j)=>d2sBit(r.q,j)||til(lfSted(r.q,r.i,j)));for(const t of r.O)til(r.fase==='oppe'?t:t.bred)}};

/* ---------- Perlerne i renden ---------- */
LFK.d2perle={byg(r){r.P=[]},
  tik(r,d){const T=G.vkT,K=D2S.perle,q=r.q,p=G.p;if(!T)return;if(!r.B){r.B=T.R.map(R_=>{const[[ax,ay],[bx,by]]=R_.L;return d2sBred({x:(ax+bx)/2,y:(ay+by)/2})});lfMaerker(q)}
    const foer=r.fase;r.fase=T.fase;const naer=T.R.map(R_=>vkTil(R_.L,p.x,p.y)),i=naer.indexOf(Math.min(...naer));
    if(foer==='oppe'&&T.fase===''&&naer[i]<26)this.ud(r,T.R[i]);
    if(r.P.length){if((r.l-=d)<=0){for(const t of r.P)d2sVaek(t);r.P=[];toast('Sandet er tørt','Muslingerne har lukket sig. Vandet kommer igen','#c9b27a',4);lfMaerker(q)}}
    else if(naer[i]<K.naer&&d2sSkynd(K.vent)&&!r.sagt){r.sagt=1;toast('Vandet er på vej','Bliv på bredden, til det er gået igen','#8fe6e0',5)}},
  ud(r,R_){const K=D2S.perle,q=r.q,[[ax,ay],[bx,by]]=R_.L,F=R_.C.map(k=>({x:k%N+.5,y:(k/N|0)+.5})).filter(c=>naa(c.x,c.y)&&frit(c.x,c.y)&&vkTil(R_.L,c.x,c.y)<VKT.b-.8);if(!F.length)return;const L=[];
    for(let i=0;i<K.n;i++){const u=.2+.6*(i+.2+R()*.6)/K.n,m={x:ax+(bx-ax)*u,y:ay+(by-ay)*u},c=F.filter(f=>!L.some(o=>dist(o,f)<2.4)).sort((a,b)=>dist(a,m)-dist(b,m))[0];if(c)L.push(c)}
    r.l=K.l;r.vagt=0;for(const c of L){const t=lfTingNy(q,{x:c.x,y:c.y,m:r.T.m,s:1.15,lab:r.T.lab,on(){if(t.used)return;d2sVaek(t);r.P=r.P.filter(o=>o!==t);ring(t.x,t.y,1.6,[1,.85,.9],0xffe0e8,1,.4);const n=lfTael(q);if(!r.vagt&&n+1<lfAntal(r.T)){r.vagt=1;ambush(t,K.vagt)}d2sEn(r,n,n?'':r.T.ord[0])}});r.P.push(t)}
    SFX.rare&&SFX.rare(1);toast('Muslingerne er åbne','Skynd dig, før sandet er tørt','#ffd8e0',4);lfMaerker(q)},
  maerker(r,til){if(r.P.length)return r.P.forEach(til);if(r.B)r.B.forEach(til);else til(lfSted(r.q,r.i))}};

/* ---------- Tre kister og tre svar ---------- */
LFK.d2gaade={byg(r){const q=r.q,T=r.T;r.O=[];T.ved.forEach((v,j)=>{if(d2sBit(q,j))return;const m=lfSted(q,r.i,j),t=lfTingNy(q,{x:m.x,y:m.y,m:'chest',s:1.1,lab:T.lab,on(){if(t.used)return;d2sVaek(t);r.O=r.O.filter(o=>o!==t);SFX.chest();
      if(j===T.rigtig){ring(t.x,t.y,2.6,[1,.8,.4],0xffc060,1,.6);burst(t,24,['#ffd75e','#fff2b0'],3,40);tale('','',T.fundet);return lfVidere(q)}
      burst(t,14,['#5a7a70','#8fe6e0'],3,26);tale('','',T.forkert[j]);qs(q.id).har=(qs(q.id).har||0)|1<<j;ambush(t,D2S.gaade.vagt);lfMaerker(q);persist()}});r.O.push(t);lfRydFjender(m,6)})},
  tik(){},maerker(r,til){r.O.forEach(til)}};

/* ---------- De tre fra Haabet ---------- */
LFK.d2optog={byg(r){const q=r.q,S=qs(q.id),a=lfSted(q,r.i,0);r.m=lfSted(q,r.i,1);r.V=vejTil(a,r.m)||[r.m];const k=Math.min(S.km||0,r.V.length-1),c=k?r.V[k]:a;lfRydFjender(c);r.bag=k>r.V.length*D2S.optog.bag;
    r.N=[0,1,2].map(i=>{const s=k?r.V[Math.max(0,k-i*2)]:taet({x:a.x+Math.cos(i*2.1)*1.3,y:a.y+Math.sin(i*2.1)*1.3},.3),n=npcAt('d2s_mand',s.x,s.y,'enc','Fra Haabet');n.d2s=1;if(i)n.n=n.sub='';n.a=i*2.1+Math.PI;n.enc=()=>tale(PPL.d2s_mand.n,'d2s_mand',r.T.moedt,1);return n})},
  tik(r,d){const K=D2S.optog,p=G.p,q=r.q,F=r.N[0];
    for(const n of r.N)if(at(n.x,n.y)!==1){const b=d2sBred(n);n.x=b.x;n.y=b.y;n.sti=null}   // vandet kom, mens de stod i renden
    if(!r.med){if(!d2sTaet(F,K.moed))return;r.med=1;SFX.talk&&SFX.talk();if(!r.hilst){r.hilst=1;tale(F.n,'d2s_mand',r.T.moedt,1)}lfMaerker(q)}
    const l=dist(F,p),fare=vaagne(F,K.fare).length>0;
    if(l>K.ser){r.med=0;say(F,r.T.tabt,'#bfe6ff',19,2.6);for(const n of r.N)hundGaa(n,null,0,d);lfMaerker(q);return}
    r.N.forEach((n,i)=>{const o=i?r.N[i-1]:p,e=dist(n,o);if(fare||e<K.luft){hundGaa(n,null,0,d);n.sti=null;if(e>.4)hundDrej(n,Math.atan2(o.y-n.y,o.x-n.x),d)}else hundGaa(n,{x:o.x,y:o.y},clamp(e*2.2,1.5,K.fart),d)});
    if(every('d2sKm',.7)){let k=0,m=1e9;r.V.forEach((v,i)=>{const e=dist(v,F);if(e<m){m=e;k=i}});const S=qs(q.id);if(k>(S.km||0)+5){S.km=k;persist()}
      if(!r.bag&&k>r.V.length*K.bag){r.bag=1;ambush(p,K.vagt);tale(F.n,'d2s_mand',r.T.midt)}}
    if(!fare&&dist(F,r.m)<K.frem&&r.N.every(n=>dist(n,r.m)<7)){for(const n of r.N){ring(n.x,n.y,1.5,[.6,.95,.9],0x9af0e0,1,.8);burst(n,14,['#bff4ea','#ffffff'],2,50)}lfVidere(q)}},
  maerker(r,til){til(r.med?r.m:r.N[0])},fjern(r){G.npcs=G.npcs.filter(n=>!r.N.includes(n))}};

/* ---------- Søvngængeren ---------- */
LFK.d2stille={byg(r){const q=r.q,S=qs(q.id),K=D2S.stille,a=G.lf.S[q.who];r.m=lfSted(q,r.i);r.V=vejTil(a,r.m)||[r.m];const k=clamp(S.km||0,Math.min(4,r.V.length-1),r.V.length-1);for(let i=0;i<r.V.length;i+=4)lfRydFjender(r.V[i],K.ryd);lfRydFjender(r.m);
    const n=r.n=npcAt(r.T.hvem,r.V[k].x,r.V[k].y,'enc','Hun sover');n.enc=()=>{};n.act=null;r.vaek=0},
  tik(r,d){const K=D2S.stille,n=r.n,p=G.p,q=r.q,l=dist(n,p),larm=G.hvL||0;
    if(l<larm){if(!(r.vaek>0)){say(n,r.T.hoert,'#ffd0a0',20,2.6);SFX.talk&&SFX.talk();if(!r.sagt){r.sagt=1;toast('Hun hører dig','Stå stille, til hun går videre','#8ff0e0',4)}}r.vaek=K.vaek}
    if(r.vaek>0){r.vaek-=d;hundGaa(n,null,0,d);n.sti=null;hundDrej(n,Math.atan2(p.y-n.y,p.x-n.x),d*.5);return}
    if(l>K.vent||vaagne(n,5).length){hundGaa(n,null,0,d);n.sti=null;return}
    hundGaa(n,r.m,K.fart,d);if(every('d2sKm',.7)){let k=0,m=1e9;r.V.forEach((v,i)=>{const e=dist(v,n);if(e<m){m=e;k=i}});const S=qs(q.id);if(k>(S.km||0)+4){S.km=k;persist()}}
    if(dist(n,r.m)<K.frem){r.slut=1;hundGaa(n,null,0,d);n.mv=n.v=0;lfVidere(q)}},
  maerker(r,til){til(r.n);const m=G.markers[G.markers.length-1];m.x=r.n.x;m.y=r.n.y;r.mk=m},fjern(r){if(!r.slut)G.npcs=G.npcs.filter(n=>n!==r.n)}};
{const t0=LFK.d2stille.tik;LFK.d2stille.tik=(r,d)=>{t0(r,d);if(r.mk){r.mk.x=r.n.x;r.mk.y=r.n.y}}}   // mærket går med hende

/* ---------- Vuggevisen ---------- */
LFK.d2vise={byg(r){const m=r.m=lfSted(r.q,r.i),K=D2S.vise;lfRydFjender(m,10);r.ind=[0,0,0,0];r.fejl=0;r.lys=[0,0,0,0];r.B=[0,1,2,3].map(i=>{const a=i*TAU/4+Math.PI/4;return lfTingNy(r.q,{x:m.x+Math.cos(a)*K.r,y:m.y+Math.sin(a)*K.r,m:r.T.m,s:.5,used:1,lab:''})});this.ny(r)},
  ny(r){const n=D2S.vise.vers[lfTael(r.q)]||5,L=r.L=[];while(L.length<n){const k=ri(0,3);if(k!==L[L.length-1])L.push(k)}r.f='vent';r.t=1.1},
  lyd(r,i){r.lys[i]=1;d2sLyd(D2SV.r[i]);ring(r.B[i].x,r.B[i].y,1.5,D2SV.c[i],D2SV.lc[i],1,.45)},
  tik(r,d){const K=D2S.vise,p=G.p,q=r.q;for(let i=0;i<4;i++)r.lys[i]=Math.max(0,r.lys[i]-d*1.9);
    const her=r.B.map(o=>dist(o,p)<K.naer),tryk=her.findIndex((h,i)=>h&&!r.ind[i]);r.ind=her;
    if(!d2sTaet(r.m,K.hoer)||vaagne(p,8).length){if(r.f!=='vent'){r.f='vent';r.t=1.1}return}
    if(r.f==='vent'){if((r.t-=d)<=0){r.f='spil';r.k=0;r.t=.2;say(r.m,r.T.hoer,'#c8f8f0',19,2.8)}return}
    if(r.f==='spil'){if((r.t-=d)<=0){if(r.k<r.L.length){this.lyd(r,r.L[r.k++]);r.t=K.tone}else{r.f='lyt';r.k=0;r.t=K.igen;say(r.m,r.T.tur,'#ffe8a0',19,2.8)}}return}
    if((r.t-=d)<=0){r.f='vent';r.t=.2;return}if(tryk<0)return;r.t=K.igen;
    if(tryk!==r.L[r.k]){r.fejl++;SFX.crack();say(p,r.T.forkert,'#ff9a8a',20,2.6);r.f='vent';r.t=1.3;if(r.fejl%2===0)ambush(r.m,K.vagt);return}
    this.lyd(r,tryk);if(++r.k<r.L.length)return;const v=lfTael(q);burst(r.m,24,['#8ff0e0','#ffe8a0','#d0b0ff'],3,44);SFX.rare&&SFX.rare(2);r.f='vent';if(v+1<lfAntal(r.T))say(r.m,r.T.vers[v],'#c8f8f0',22,3);d2sEn(r,v);if(G.lf.r[q.id]===r){this.ny(r);r.t=2}},
  maerker(r,til){til(r.m)}};

/* ---------- Det fjerde slag ---------- */
LFK.d2slag={byg(r){const m=r.m=lfSted(r.q,r.i);lfRydFjender(m,10);r.S=[];lfTingNy(r.q,{x:m.x,y:m.y,m:r.T.m,s:1.05,used:1,lab:''});let b=null;for(let i=0;i<16&&!b;i++){const a=i*2.4,o={x:m.x+Math.cos(a)*2.4,y:m.y+Math.sin(a)*2.4};if(frit(o.x,o.y)&&walkable(m,o))b=o}r.b=b||m;this.klokke(r);
    const lv=G.lv;G.lv=niveau(m,LANDPORT());try{for(let i=0;i<D2S.slag.vagt;i++){const a=i/D2S.slag.vagt*TAU+.5,s=taet({x:m.x+Math.cos(a)*5.5,y:m.y+Math.sin(a)*5.5},1.2);if(!naa(s.x,s.y))continue;const e=foe(i%2?'hv_aand':'hv_kryb',s.x,s.y);e.awake=false;e.lv=G.lv;r.S.push(e)}}finally{G.lv=lv}},
  klokke(r){const lv=G.lv;G.lv=niveau(r.m,LANDPORT());try{const e=r.e=foe('hv_klokke',r.b.x,r.b.y);e.lv=G.lv;e.max=e.hp=e.hp*D2S.slag.liv;e.lfq=r.q.id;e.awake=false}finally{G.lv=lv}},
  tik(r,d){const e=r.e;if(e.kaldt){for(const s of r.S)s.awake=true;SFX.rare&&SFX.rare(2);return lfVidere(r.q)}
    if(e.hp<=0){if(!(r.ny>0)){r.ny=D2S.slag.igen;tale('','',r.T.faeldet)}else if((r.ny-=d)<=0){r.ny=0;this.klokke(r);r.e.born=.8;ring(r.b.x,r.b.y,1.6,[1,.72,.3],0xffb84a,1,.5)}}},
  maerker(r,til){til(r.m)},fjern(r){G.foes=G.foes.filter(e=>!r.S.includes(e)||e.awake||e.hp<=0)}};

/* ---------- Spirerne ---------- */
LFK.d2spire={byg(r){const q=r.q;r.P=[];r.T.ved.forEach((v,j)=>{const m=lfSted(q,r.i,j),s={x:m.x,y:m.y,j,g:0,ok:d2sBit(q,j)};r.P.push(s);if(s.ok)return;lfRydFjender(m,9);
      for(let i=0;i<16;i++){const a=i*2.4+j,o={x:m.x+Math.cos(a)*D2S.spire.klokke,y:m.y+Math.sin(a)*D2S.spire.klokke};if(!naa(o.x,o.y)||!frit(o.x,o.y))continue;const lv=G.lv;G.lv=niveau(m,LANDPORT());try{const e=foe('hv_klokke',o.x,o.y);e.lv=G.lv;e.lfq=q.id;e.awake=false}finally{G.lv=lv}break}})},
  tik(r,d){const K=D2S.spire,p=G.p,L=G.hvL||0;for(const s of r.P){if(s.ok)continue;const l=dist(s,p);if(l<K.r&&L<K.stille){const f=s.g;s.g+=d/K.gro;if((f*3|0)<(s.g*3|0)){SFX.item();ring(s.x,s.y,1.2,[.5,1,.6],0x80f0a0,1,.4)}
        if(s.g>=1){s.ok=1;burst(s,20,['#a0ffb0','#ffffff'],2.4,44);d2sEn(r,s.j,r.T.ord[lfTael(r.q)]);return}}
      else if(l<K.hoer&&L>K.larm&&s.g>0){s.g=Math.max(0,s.g-d/K.ned);if(every('d2sNed',2.5))say(s,r.T.ned,'#ffd0a0',18,1.6)}}
    if(!r.sagt&&r.P.some(s=>!s.ok&&d2sTaet(s,5))){r.sagt=1;toast('En spire','Stå helt stille ved den, til den tør komme op','#a0ffb0',5)}},
  maerker(r,til){for(const s of r.P)if(!s.ok)til(s)}};

/* ---------- Det, der står fast ---------- */
HOOK.push(t=>{if(t!=='build'||!H||!del2()||!G.lf||G.lf.g!==G.g)return;
  if(G.area==='vragkyst'){const q=Q.l_vk_karen,i=q?q.trin.findIndex(t=>t.k==='d2gaade'):-1;if(i<0)return;const M=q.trin[i].ved.map((v,j)=>lfSted(q,i,j));
    // det skal kunne ses på stedet, hvad der er ved hver kiste: intet andet lys og intet andet anker i nærheden
    const langt=o=>M.every(m=>dist(m,o)>7);G.props=G.props.filter(o=>!/^(vk_anker|lygte|Q_vifte)$/.test(o.m)||langt(o));G.lamps=G.lamps.filter(langt);G.lights=G.lights.filter(langt);
    M.forEach((m,j)=>lfStil(m,q.trin[i].om[j]))}
  if(G.area==='have'){const q=Q.l_hv_knud;if(q){const m=lfSted(q,0);lfStil(m,[]);G.props.push({m:'d2s_margerit',x:m.x+.7,y:m.y+.4,r:.4,s:1.1})}}});

/* ---------- Tingene og lyset ---------- */
if(window.LANDTING){const L0=LANDTING.lav;LANDTING.lav=o=>{L0(o);const{T,kit,geo}=o,TA=Math.PI*2;
  geo.d2s_moent=kit([[new T.CylinderGeometry(.36,.36,.07,20).rotateX(.35).translate(0,.24,0),[.62,.66,.7],[70,220,30,0]],[new T.TorusGeometry(.27,.028,5,20).rotateX(Math.PI/2+.35).translate(0,.28,.01),[.4,.43,.47],[90,220,20,0]]]);
  {const skal=v=>new T.SphereGeometry(.42,12,6,0,TA,0,Math.PI/2).scale(1,.34,.8).rotateX(v);geo.d2s_musling=kit([[skal(Math.PI).translate(0,.16,0),[.16,.15,.2],[140,40,0,0]],[skal(-1.05).translate(0,.2,-.34),[.2,.18,.25],[140,40,0,0]],[new T.CircleGeometry(.36,14).rotateX(-Math.PI/2).scale(1,1,.8).translate(0,.15,0),[.75,.62,.68],[70,60,20,0]],[new T.SphereGeometry(.12,10,8).translate(0,.24,.04),[.95,.9,.92],[40,60,110,0]]])}
  {const P=[[new T.CylinderGeometry(.014,.02,.5,5).translate(0,.25,0),[.08,.24,.06],[220,0,0,0]],[new T.SphereGeometry(.055,8,6).scale(1,.6,1).translate(0,.52,0),[.95,.66,.08],[200,0,30,0]]];for(let i=0;i<11;i++)P.push([new T.SphereGeometry(.05,6,4).scale(1.9,.22,.75).translate(.12,.51,0).rotateY(i/11*TA),[.92,.92,.88],[210,0,26,0]]);geo.d2s_margerit=kit(P)}}}
{const l0=window.livTegn;window.livTegn=(X,t)=>{if(l0)l0(X,t);if(!G||!G.p||!G.lf||G.lf.g!==G.g||G.mode==='title')return;const{bb,dd,light}=X,p=G.p;let stille=0;
  for(const id in G.lf.r){const r=G.lf.r[id],k=r.T.k;
    if(k==='d2optog'){const f=.85+.15*Math.sin(t*9)*Math.sin(t*5.3),x=p.x+Math.cos(p.a+.9)*.45,y=p.y+Math.sin(p.a+.9)*.45;bb.add(x,1.35,y,.55,.6,[1,.75,.32],1,1.2*f);bb.add(x,1.35,y,.16,.2,[1,.95,.7],1,1.6*f);light(p.x,1.6,p.y,0xffc060,8*f);dd.add(p.x,.045,p.y,2.6,0,[1,.7,.3],0,.3*f);for(const n of r.N)bb.add(n.x,.9,n.y,1,1.5,[.35,.85,.8],1,.16)}
    else if(k==='d2stille'){if(dist(r.n,p)<12)stille=1;if(r.vaek>0)dd.add(r.n.x,.05,r.n.y,.9,0,[1,.6,.35],5,.7,t)}
    else if(k==='d2vise'){r.B.forEach((o,i)=>{const v=r.lys[i],c=D2SV.c[i];dd.add(o.x,.05,o.y,D2S.vise.naer+.1,0,c,4,.35+v*1.3,i);bb.add(o.x,.9,o.y,1.1+v,1.4+v,c,1,.22+v*.9,i);if(v>.05||d2sTaet(o,9))light(o.x,1.1,o.y,D2SV.lc[i],1.2+v*8)})}
    else if(k==='d2spire'){for(const s of r.P){const h=.12+.42*(s.ok?1:s.g);if(!d2sTaet(s,20))continue;if(window.hvModel)hvModel('stilk',s.x,0,s.y,s.j*2,0,h*1.5,1,0,1.6);dd.add(s.x,.05,s.y,s.ok?.5:D2S.spire.r,0,s.ok?[.5,1,.6]:[.4,.85,.6],5,s.ok?.5:.3+s.g*.5,t*.2);bb.add(s.x,h,s.y,.5+h,.6+h,[.45,1,.6],1,.3+.5*(s.ok?1:s.g),s.j);light(s.x,.7,s.y,0x90ffb0,1.5+3*(s.ok?1:s.g));if(!s.ok&&d2sTaet(s,8))stille=1}}}
  // så langt kan helten høres lige nu
  if(stille&&(G.hvL||0)>.4&&!p.dead)dd.add(p.x,.05,p.y,G.hvL,0,[.35,.8,.85],5,.4,t*.5)}}

/* ---------- Folkene og det, de siger ---------- */
del2Med(()=>{Object.assign(PPL,{d2s_mand:{n:'Mand fra Haabet',look:'druknet',tint:[.3,.55,.52,.8]},ragna:{n:'Ragna',look:'p_kone',tint:[.62,.62,.7,.8]}});
landFolk('vragkyst',
  {id:'ingeborg',n:'Ingeborg',look:'p_vigga',tint:[.34,.3,.22,.7],ved:fp('vragkyst',392,186),ting:[['braende',-1.6,-1.1,.9,1],['kasse',1.5,-1.1,.9,1],['lygte',1.6,.9,1,1]],
    hej:'Kan du høre dem knage? De ligger ikke godt.',ord:['Et skib skal have vand under sig. Ellers glemmer det, hvad det er.'],
    efter:['Jeg har mønterne i lommen. De er stadig våde. Det bliver de nok ved med.','Så du, hvor let det løftede sig? Femogtyve ton eg. Jeg byggede det godt.','Jeg tegner et nyt skib. Det skal have et bord, man kan spise ved, og ingen mønt.'],
    q:{id:'l_vk_ingeborg',n:'Mønten under kølen',t:'Jeg byggede de to skibe, der spærrer genvejene. Under kølen på hvert af dem slog jeg en sølvmønt fast, så de altid ville komme hjem.\nDe kom hertil i stedet, og jeg tror, det er mønterne, der holder på dem.\nHver gang havet kommer, letter de et øjeblik. Så kan man nå ind under. Jeg er for gammel til at løbe. Er du?',
      ja:'Vent på de tre slag og det ene. Når skibet letter, løber du. Når det synker igen, skal du være ude.',nej:'Klogt. Jeg ville heller ikke kravle ind under noget, jeg selv har bygget.',imens:'Lyt efter klokken. Skibet letter, når vandet kommer, og ikke et øjeblik før.',
      d:'To mønter. Den ene har min fars tandmærker, for han stolede aldrig på sølv. Tag den her. Den sad på roret af det første skib, jeg byggede. Det kom altid hjem.',r:{item:it(3,'r'),gem:1},
      trin:[{k:'d2skib',antal:2,ved:[fp('vragkyst',330,128),fp('vragkyst',330,286)],m:'d2s_moent',lab:'En sølvmønt',go:'Hent sølvmønterne under de to skibe, mens havet løfter dem',ord:['Mønten sidder løst. Den falder ned i din hånd, som om den har ventet.','Den anden mønt er varm. Over dig knager hele skibet, og så lyder det næsten som en sang.']}]}},
  {id:'nikolaj',n:'Nikolaj',look:'p_karl',tint:[.26,.36,.4,.7],ved:fp('vragkyst',214,250),ting:[['toende',-1.5,-1,.9,1],['saek',1.4,-.9,.9],['baad',2.4,1.6,.7,1]],
    hej:'Stå stille et øjeblik. Nej, gå bare. Den var alligevel tom.',ord:['Muslingerne åbner sig, når havet lige er gået. Så lukker de igen og siger ikke mere den dag.'],
    efter:['Hun græd. Så spurgte hun, hvorfor jeg lugtede af krabbe.','Hun har den på, når hun fodrer hønsene. Jeg har aldrig set noget så fint.'],
    q:{id:'l_vk_nikolaj',n:'Fjorten år for sent',t:'Da jeg friede, lovede jeg min kone en perlekæde. Det er fjorten år siden. Hun siger, at hun har glemt det. Det siger hun, hver gang vi ser en perlekæde.\nDer ligger perler i renderne, lige når havet har trukket sig tilbage. Muslingerne står åbne, til sandet er tørt.\nMit knæ kan ikke løbe om kap med et hav. Kan dine?',
      ja:'Stil dig på bredden, og vent på vandet. Når det er gået, har du et kvart minut.',nej:'Fjorten år er heller ikke så meget. Det siger hun også selv.',imens:'Var du i renden, før sandet tørrede? Det er hele hemmeligheden.',
      d:'Fem! Så er der også til låsen. Hun kommer til at sige, at det ikke var nødvendigt. Og så kommer hun til at tage den på. Den her er fra mig. Den lå i en musling, der var alt for stor.',r:{item:it(3,'m'),pots:2},
      trin:[{k:'d2perle',antal:5,ved:fp('vragkyst',150,268),m:'d2s_musling',lab:'En åben musling',go:'Saml perler i renderne, lige når havet er gået',ord:['En musling så stor som en hånd. Perlen er lun, som om nogen lige har sluppet den.']}]}},
  {id:'karen',n:'Karen',look:'p_bedste',tint:[.32,.24,.34,.7],ved:fp('vragkyst',566,306),ting:[['bench',-1.6,-1,1,1],['krukke',1.4,-1,.9],['candles',.2,-1.5]],
    hej:'Spørg mig ikke om noget. Jeg har fået nok af svar.',ord:['Man kan få lov at spørge om alt herude. Det er derfor, man skal lade være.'],
    efter:['Tre køer og en båd. Han har også skrevet, hvem der skylder ham penge. Det er kun mig.','Jeg spurgte aldrig, hvad der lå i kisten. Det var det eneste spørgsmål, jeg manglede.'],
    q:{id:'l_vk_karen',n:'Tre svar og tre kister',t:'Jeg spurgte stemmen ude ved klokken, om min far havde efterladt mig noget. "Ja," sagde den.\nDet ligger i en kiste, og der er tre. Jeg spurgte, om der er et anker ved den rigtige. "Ja." Om der brænder en lygte ved den. "Nej." Om der er noget farligt i de andre. "Ikke for mig."\nSå gik jeg. Vil du se efter?',
      ja:'Et anker og ingen lygte. Den lyver aldrig. Det er det, der er så trættende ved den.',nej:'Så lader vi den stå. Far har også ventet længe på mig.',imens:'Et anker ved kisten, og ingen lygte. Husk, at den mente begge dele.',
      d:'En gældsbog! Han skyldte for tre køer og en båd. Den sagde, at han havde efterladt mig noget. Det passer jo! Men se, der var pakket noget ind i hans tørklæde. Tag det. Jeg beholder tørklædet.',r:{item:it(3),gem:2},
      trin:[{k:'d2gaade',antal:1,rigtig:2,ved:[fp('vragkyst',500,340),fp('vragkyst',610,250),fp('vragkyst',540,378)],om:[[['vk_anker',-1.6,-1.2,1.2,1],['lygte',1.5,-1.1,1.1,1]],[['lygte',1.5,-1.1,1.1,1],['toende',-1.5,-1,.9,1]],[['vk_anker',-1.6,-1.2,1.2,1],['toende',1.5,-1,.9,1]]],lab:'En gammel kiste',go:'Find den rigtige af de tre kister ud fra svarene',
        fundet:'Et anker, og ingen lygte. Kisten er ikke låst. Indeni ligger en tyk bog og et tørklæde.',forkert:['Både et anker og en lygte. Kisten er tom, men noget har ligget og ventet ved den.','Her er kun lygten. Den er tændt af nogen, der gerne vil have besøg.']}]}},
  {id:'magda',n:'Magda',look:'p_kone',tint:[.44,.34,.18,.7],ved:fp('vragkyst',116,214),ting:[['lygte',1.4,-1,1.2,1],['lygte',-1.5,-1,1.2,1],['toende',-.2,-1.7,.9,1]],
    hej:'Kom ind i lyset. Så kan jeg se, om du trækker vejret.',ord:['Min far passede fyret. Nu er han gået ned til markerne for at sove, siger mor. Han kan sove fra alt.'],
    efter:['Jeg tænder lygten hver aften. I går kom der én til. Han takkede og gik videre.','Der er ingen, der går i ring dernede mere. Jeg har set på sporene.'],
    q:{id:'l_vk_magda',n:'De tre fra Haabet',t:'Tre mænd fra Haabet går rundt i ring derude. De leder efter land, og hver gang de ser et lys, følger de det. Det har altid været det forkerte.\nTag min lygte. De går efter den, hvis du går, så de kan følge med. Før dem op til græsset.\nHusk vandet. De er druknet én gang.',
      ja:'Hold den højt. Og vend dig om en gang imellem. Det gør man, når man har nogen med.',nej:'Så går jeg selv, når benene vil. Det har jeg sagt i en uge.',imens:'Står de stille, kan de ikke se lygten. Gå tilbage, så kommer de.',
      d:'Jeg så lyset hele vejen herfra. Tre mand bag det, og så ingen. Nu ved de, hvordan det er at komme hjem. Giv mig dit våben, så sliber jeg det. Det har jeg lært af at pudse glas.',r:{up:1,gem:1},
      trin:[{k:'d2optog',antal:1,ved:[fp('vragkyst',232,322),fp('vragkyst',84,178)],go:'Før de tre druknede op til græsset med lygten',moedt:'Et lys. Et rigtigt lys.',midt:'Først er der sand, og så er der græs. Det sagde min mor altid.',tabt:'Hvor er lyset?',slut:'Den første tager støvlerne af. Så de to andre. De går ud i græsset, og ingen af dem vender sig om.'}]}});
landFolk('have',
  {id:'knud',n:'Knud',look:'p_karl',tint:[.34,.3,.24,.8],ved:fp('have',196,92),ting:[['bench',-1.6,-1.1,1,1],['candles',1.1,-1.2],['krukke',1.6,-.3,.8]],
    hej:'Tal sagte. Hun sover. Hun går også, men hun sover.',ord:['Min kone går i søvne. Jeg satte klokker på døren. Hun tog dem af og lagde dem pænt på bordet.'],
    efter:['Der står en margerit i en kop på bordet. Vi taler ikke om den. Vi vander den bare.','Hun sover hele natten nu. Det er mig, der ligger vågen og hører på det.'],
    q:{id:'l_hv_knud',n:'Hvor Ragna går hen',t:'Hver aften står min kone op med lukkede øjne og går ud i kornet. Hun kommer hjem med jord under neglene og husker ingenting.\nJeg har prøvet at følge efter. Så træder jeg på en gren, og hun vågner og bliver så ked af det.\nDu går mere stille end mig. Se, hvor hun går hen. Men væk hende ikke.',
      ja:'Hun går lige om lidt. Hold afstand, og løb ikke. Hun hører alt.',nej:'Det er i orden. Hun plejer jo at komme hjem.',imens:'Er hun standset? Så stå helt stille, til hun går videre.',r:{item:it(3,'a'),gem:1},
      trin:[{k:'d2stille',antal:1,hvem:'ragna',ved:fp('have',250,158),go:'Følg efter Ragna uden at vække hende',hoert:'Hvem der?',slut:'Ragna sætter sig på knæ. Midt i alt det visne korn står der en lille hvid margerit. Hun vander den af sine hænder og smiler med lukkede øjne.'},
        {k:'dom',go:'Fortæl Knud, hvad du så',t:'Du så det. Hvad laver hun derinde om natten?',o:[
          ['Hun passer en margerit','En margerit? Dem havde hun i håret, da vi blev gift. Hun sagde engang, at hun savnede noget hernede, der bare var en blomst. Så fandt hun den altså selv. Tag det her. Det var hendes fars, og han ville have kunnet lide dig.'],
          ['Det skal hun selv fortælle dig','Så er det ikke noget slemt. Det kan jeg se på dig. Jeg spurgte hende ved morgenmaden, hvad hun drømte. Hun blev helt rød, og så tog hun mig i hånden og viste mig det. En margerit! Tag det her. Du kan holde på noget.']]}]}},
  {id:'valborg',n:'Valborg',look:'p_bedste',tint:[.3,.26,.4,.8],ved:fp('have',410,84),ting:[['bench',-1.6,-1,1,1],['saek',1.5,-.9,.9],['candles',.2,-1.5]],
    hej:'Kan du nynne? Nej, lad være. Ikke her.',ord:['Jeg har sunget syv børn i søvn. Den ottende var min mand.'],
    efter:['De sover nu. Også den lille, der altid skulle have et vers til.','Jeg nynner den stadig. Så falder jeg i søvn midt i andet vers. Den virker altså.'],
    q:{id:'l_hv_valborg',n:'Vuggevisen',t:'De fire fugleskræmsler derovre kan min vuggevise. Jeg sang den en aften, og de tog den. Nu ligger den i dem, og jeg kan ikke huske den mere.\nHvis nogen spiller den for dem, falder hele den ende af marken til ro. De viser selv, hvordan den går.\nTre vers, og hvert vers er lidt længere end det før. Sådan er det med vuggeviser. Ellers når børnene ikke at sove.',
      ja:'Se, hvem af dem der lyser, og husk rækken. Gå så hen til dem i samme orden.',nej:'Så bliver de vågne. Det er jeg også. Det skal nok gå.',imens:'Kommer du i tvivl, så vent lidt. De spiller den gerne forfra.',
      d:'Der var den! Jeg kunne høre den helt herfra, og jeg nåede at lukke øjnene i tredje vers. Tag de her. Jeg syede dem til min mand, og han brugte dem aldrig. Han sagde, at de var for fine.',r:{item:it(3,'g'),gem:1},
      trin:[{k:'d2vise',antal:3,ved:fp('have',444,52),m:'hv_stor',go:'Spil vuggevisen for de fire fugleskræmsler',hoer:'Se efter',tur:'Din tur',forkert:'Ikke den',vers:['Første vers','Andet vers'],slut:'De lukker øjnene, én efter én. Den sidste når at spille en enkelt tone til.'}]}},
  {id:'esther',n:'Esther',look:'p_vigga',tint:[.46,.24,.2,.8],ved:fp('have',312,268),ting:[['hv_kasse',1.6,-1.1,.9,1],['hv_kasse',-1.6,-1,.8,1],['krukke',.2,-1.6,.9]],
    hej:'Kan du larme? Virkelig larme?',ord:['Alle hvisker hernede. Jeg er gift med en fyrpasser. Vi råber.'],
    efter:['Nu klager han over suppen. Det har jeg savnet sådan!','Han siger, at Magdas lygte trænger til en ny væge. Den trænger til ham.'],
    q:{id:'l_hv_esther',n:'Det fjerde slag',t:'Min mand Gunder har passet fyr i tredive år. Han kan sove gennem storm, torden og mig. Så lagde han sig i et bed hernede, og nu har jeg prøvet alt.\nAlle siger, at man skal fælde klokkeskræmslerne, før de slår det fjerde slag, for det vækker alting. Alting!\nDer står et klokkeskræmsel lige ved siden af ham. Larm for det. Og lad det så være i fred.',
      ja:'Slå ikke på det. Løb rundt om det! Og vær klar, for han er ikke den eneste, der vågner.',nej:'Så råber jeg lidt videre. Jeg har hele natten.',imens:'Har du fældet det? Så kommer der et nyt. De skyder op som ukrudt.',
      d:'Hvad sagde hun? Nej, sig det ikke, så græder jeg. Tag den her. Gunder har sovet på den i to år, så den er varm.',r:{item:it(3),up:1},
      trin:[{k:'d2slag',antal:1,ved:fp('have',252,312),m:'hv_seng',go:'Lad klokkeskræmslet ved Gunder slå det fjerde slag',faeldet:'Klokkeskræmslet er faldet, og Gunder snorker videre. Der rejser sig allerede et nyt ved siden af ham.',slut:'Gunder sætter sig op. "Er det min vagt?" siger han. Så lytter han til klokken. "Den går for langsomt."'},
        {k:'tal',hos:'magda',go:'Fortæl Magda, at hendes far er vågen',t:'Er far vågen? Er du sikker? Du må ikke sige det, hvis du bare tror det.\nSå står han for enden af trappen i morgen og siger, at jeg har pudset glasset forkert. Det har jeg glædet mig til i to år.',sv:'Han spurgte, om det var hans vagt'}]}},
  {id:'solvej',n:'Solvej',look:'p_pigebarn',tint:[.5,.4,.16,.8],ved:fp('have',112,152),ting:[['hv_kasse',1.6,-1,.7,1],['saek',-1.3,-.9,.8],['krukke',-.2,-1.5,.7]],
    hej:'Vil du se mine planter? Man kan ikke se dem endnu.',ord:['Jeg kan godt være stille. Jeg har været det én gang.'],
    efter:['Der kom en gulerod! Den smagte af jord og gulerod.','Den ene var ikke en gulerod. Den vinkede. Den har jeg sat i en potte for sig selv.','Jeg har plantet tre til. Kommer du og står stille i morgen?'],
    q:{id:'l_hv_solvej',n:'Tre almindelige frø',t:'Jeg har plantet tre frø oppefra! Helt almindelige, uden lys i. Men de vil ikke op, når nogen larmer, og jeg larmer hele tiden. Mor siger, at jeg også larmer, når jeg sover.\nKan du stå stille? Helt, helt stille? Du skal stå ved dem, til de tør.\nDer står et klokkeskræmsel tæt på hver af dem. De må ikke vågne!',
      ja:'Du må heller ikke klø dig på næsen. Det har jeg prøvet.',nej:'Så spørger jeg en sten. De er gode til det.',imens:'Har du stået stille? Også med fødderne?',
      d:'De kom op! Alle tre! Jeg så det, og jeg skreg kun lidt. Du må få den her. Jeg fandt den, da jeg gravede efter orme.',r:{item:it(3,'r'),gem:1},
      trin:[{k:'d2spire',antal:3,ved:[fp('have',146,112),fp('have',84,228),fp('have',142,206)],go:'Stå stille ved spirerne, til de kommer op',ned:'Den gemmer sig',ord:['En grøn spids. Den ser sig om og bliver oppe.','Den næste skubber en sten til side, helt forsigtigt.','Den sidste kommer op og læner sig mod dit ben.']}]}})});

/* ---------- Starterne i vinduet "Test: del 2": helten står ved den, der har opgaven ---------- */
for(const[akt,a,kap,lv,n,s,id]of[[4,'vragkyst','j2',31,'Mønten under kølen','Sideopgave hos Ingeborg','ingeborg'],[4,'vragkyst','j2',31,'Fjorten år for sent','Sideopgave hos Nikolaj','nikolaj'],[4,'vragkyst','j2',31,'Tre svar og tre kister','Sideopgave hos Karen','karen'],[4,'vragkyst','j2',31,'De tre fra Haabet','Sideopgave hos Magda','magda'],
  [5,'have','k2',35,'Hvor Ragna går hen','Sideopgave hos Knud','knud'],[5,'have','k2',35,'Vuggevisen','Sideopgave hos Valborg','valborg'],[5,'have','k2',35,'Det fjerde slag','Sideopgave hos Esther','esther'],[5,'have','k2',35,'Tre almindelige frø','Sideopgave hos Solvej','solvej']])
  del2Start({akt,n,s,kap,a,f:0,lv,efter(){const u=lfNpc(id);if(!u)return;const m=taet(u,1.8);G.p.x=m.x;G.p.y=m.y}});
/* kornet på markerne (have.js) vokser til sidst, så det går uden om alt det, de andre filer har stillet op */
HOOK.push(t=>{if(t==='build'&&G.area==='have'&&G.land){G.korn=G.pl=null;hvKorn()}});
