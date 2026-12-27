/* Gemmer heltene i skyen, så de følger med til en anden telefon. Uden forbindelse bruges kun telefonens egen hukommelse. */
(()=>{
  const last={},busy={},again={};let col=null;
  const push=async(c,now)=>{const h=DB.heroes[c];if(!col||!h)return;if(busy[c]&&!now){again[c]=1;return}const j=JSON.stringify(h);if(last[c]===j)return;busy[c]=1;try{await col.doc('hero-'+c).set({at:h.sv||Date.now(),j});last[c]=j}catch(e){console.warn('sky',e&&e.message)}setTimeout(()=>{busy[c]=0;if(again[c]){again[c]=0;push(c)}},12000)};
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&H)push(hid(H),1)});
  /* en slettet helt får en gravsten i skyen, så andre telefoner også glemmer ham. Det, han var, ligger i kopi-<id> */
  const gravs=async()=>{if(!col)return;for(const c in DB.slet||{}){if(DB.heroes[c])continue;const at=DB.slet[c];try{const s=await col.doc('hero-'+c).get();if(s.metadata&&s.metadata.fromCache)continue;
    if(s.exists){const d=s.data();if(!d.slettet&&d.at<=at){if(d.j)await col.doc('kopi-'+c).set({at:d.at,j:d.j});if(DB.heroes[c])continue;await col.doc('hero-'+c).set({at,slettet:1});if(DB.heroes[c]){delete last[c];push(c);continue}}}
    if(DB.slet[c]===at&&!DB.heroes[c]){delete DB.slet[c];delete last[c];gemDB()}}catch(e){}}};
  window.skySlet=()=>{gravs();for(const c in DB.heroes)push(c)};
  cloud=()=>{if(H)push(hid(H));skabet();ravnen()};
  // det fundne udseende: der lægges kun til, så intet kan gå tabt
  let sSidst='';const skabet=async()=>{if(!col||!DB.skabT)return;const j=JSON.stringify(DB.skab);if(j===sSidst)return;try{await col.doc('skab').set({at:DB.skabT,j});sSidst=j}catch(e){}};
  // ravnens daglige pose (ravn.js): den nyeste vinder, så den kun kan tages ét sted
  let rSidst='';const ravnen=async()=>{if(!col||!DB.ravn)return;const j=JSON.stringify(DB.ravn);if(j===rSidst)return;try{await col.doc('ravn').set({at:DB.ravn.d,j});rSidst=j}catch(e){}};
  window.syncCloud=async()=>{
    if(!window.claude||!claude.use)return;const[db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;
    const c0=db.collection('data/users/'+id),got=[];
    // alle helte, også dem fra andre telefoner. Kan skyen ikke svare helt, ændres intet
    const alle=await c0.get();if(!alle||alle.metadata&&alle.metadata.fromCache)return;
    for(const s of alle.docs){if(!s.id.startsWith('hero-'))continue;const c=s.id.slice(5),d=s.data(),her=DB.heroes[c];
      if(d.slettet){if(her&&(her.sv||0)<=d.at&&!(H&&G.mode!=='title'&&hid(H)===c)){store.put(SAVED+'-slettet',JSON.stringify({id:c,h:her}));delete DB.heroes[c];if(DB.last===c)DB.last=(helteListe()[0]||{}).id||null;gemDB()}continue}
      if((DB.slet||{})[c]>=d.at)continue;
      let h=null;try{h=JSON.parse(d.j);if(h&&h.cls!==c)h.id=c}catch(e){}
      if(skyHelt(c,h)){if((h.v||0)<HV)await c0.doc('kopi-'+c).set({at:h.sv||0,j:d.j}).catch(()=>{});const v=h.v||0;mend(h);last[c]=d.j;got.push([c,h,v])}}
    for(const[c,h,v]of got){const l=DB.heroes[c];if(l&&(l.sv||0)>=(h.sv||0))continue;kisteMed(h,l,v);
      if(G.mode==='title'||!H||hid(H)!==c){DB.heroes[c]=h;if(!DB.last)DB.last=c}
      else if(h.time>H.time)await new Promise(ok=>ask('Din gemte helt er fundet',`En ${CLS[h.cls].n} på niveau ${h.lvl} ligger gemt fra sidst.`,'Hent den',()=>{DB.heroes[c]=h;H=h;calc();G.p=null;G.mode='load';go('camp',0);ok()},'Behold den nye',ok))}
    // den fælles kiste fra før v215. Den bliver liggende i skyen, men deles kun ud, hvis ingen helt har fået den (delKiste)
    const ks=await c0.doc('kiste').get().catch(()=>null);if(ks&&ks.exists){const d=ks.data();try{for(const h of delKiste(JSON.parse(d.j),d.at))h.sv=Date.now()}catch(e){}}
    const us=await c0.doc('skab').get().catch(()=>null);if(us&&us.exists)try{const l=JSON.parse(us.data().j);if(l&&typeof l==='object')DB.skab={...l,...DB.skab}}catch(e){}
    const rv=await c0.doc('ravn').get().catch(()=>null);if(rv&&rv.exists)try{const r=ravnNyest(DB.ravn,JSON.parse(rv.data().j));if(r)DB.ravn=r}catch(e){}
    col=c0;gemDB();gravs();if(G.mode==='title')forsideIgen();for(const c in DB.heroes)push(c)};
})();
