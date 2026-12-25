/* Gemmer heltene i skyen, så de følger med til en anden telefon. Uden forbindelse bruges kun telefonens egen hukommelse. */
(()=>{
  const last={},busy={},again={};let col=null;
  const push=async(c,now)=>{const h=DB.heroes[c];if(!col||!h)return;if(busy[c]&&!now){again[c]=1;return}const j=JSON.stringify(h);if(last[c]===j)return;busy[c]=1;try{await col.doc('hero-'+c).set({at:h.sv||Date.now(),j});last[c]=j}catch(e){console.warn('sky',e&&e.message)}setTimeout(()=>{busy[c]=0;if(again[c]){again[c]=0;push(c)}},12000)};
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&H)push(H.cls,1)});
  cloud=()=>{if(H)push(H.cls);kiste();skabet()};
  // den fælles kiste i lejren har sit eget dokument
  let kSidst='';const kiste=async()=>{if(!col||!DB.kisteT)return;const j=JSON.stringify(DB.kiste);if(j===kSidst)return;try{await col.doc('kiste').set({at:DB.kisteT,j});kSidst=j}catch(e){}};
  // det fundne udseende: der lægges kun til, så intet kan gå tabt
  let sSidst='';const skabet=async()=>{if(!col||!DB.skabT)return;const j=JSON.stringify(DB.skab);if(j===sSidst)return;try{await col.doc('skab').set({at:DB.skabT,j});sSidst=j}catch(e){}};
  const valid=(c,h)=>h&&h.cls===c&&CLS[c]&&h.lvl>0&&h.gear&&Array.isArray(h.bag);
  window.syncCloud=async()=>{
    if(!window.claude||!claude.use)return;const[db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;
    const c0=db.collection('data/users/'+id),got=[];
    for(const c in CLS){const s=await c0.doc('hero-'+c).get();if(s.exists){const d=s.data();let h=null;try{h=JSON.parse(d.j)}catch(e){}if(valid(c,h)){if((h.v||0)<HV)await c0.doc('kopi-'+c).set({at:h.sv||0,j:d.j}).catch(()=>{});mend(h);last[c]=d.j;got.push([c,h])}}else if(s.metadata&&s.metadata.fromCache)return}
    for(const[c,h]of got){const l=DB.heroes[c];if(l&&(l.sv||0)>=(h.sv||0))continue;
      if(G.mode==='title'||!H||H.cls!==c){DB.heroes[c]=h;if(!DB.last)DB.last=c}
      else if(h.time>H.time)await new Promise(ok=>ask('Din gemte helt er fundet',`En ${CLS[c].n} på niveau ${h.lvl} ligger gemt fra sidst.`,'Hent den',()=>{DB.heroes[c]=h;H=h;calc();G.p=null;G.mode='load';go('camp',0);ok()},'Behold den nye',ok))}
    const ks=await c0.doc('kiste').get().catch(()=>null);if(ks&&ks.exists){const d=ks.data();if(d.at>(DB.kisteT||0))try{const l=JSON.parse(d.j);if(Array.isArray(l)){DB.kiste=l.filter(okItem);DB.kisteT=d.at}}catch(e){}}
    const us=await c0.doc('skab').get().catch(()=>null);if(us&&us.exists)try{const l=JSON.parse(us.data().j);if(l&&typeof l==='object')DB.skab={...l,...DB.skab}}catch(e){}
    col=c0;if(G.mode==='title')title();for(const c in DB.heroes)push(c)};
})();
