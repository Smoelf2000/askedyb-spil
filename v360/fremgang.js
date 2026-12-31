/* DREADKNELL: fremgang i procent. Hvor meget af verden helten har klaret, land for land og samlet. Vises på verdenskortet (verdenskort.js) og øverst til højre på siden med sideopgaver.
   Alt regnes ud fra spillets egne lister hver gang, så nye opgaver, steder, lys, væsner og bosser tæller med af sig selv, også for helte, der er i gang. Der gemmes ingen procent.
   Reglen: kun det, der altid kan nås, tæller med. Et valg, en klasse eller en anden helt må aldrig gøre 100 % umuligt. Derfor er valgene ude i verden (VALG) ikke med.
   En opgave: q.land er landet, den hører til (ellers stedet q.a, ellers lejren). q.klaret() siger, at den er klaret på en anden måde end q.s===3. q.uden:1 holder den helt ude.
   Belønningen (FREM.gave) gives i lejren, én gang. H.fuld husker den: {d: hvornår, givet: 1, fest: 1}. Kommer der nyt i spillet, falder procenten, men belønningen bliver.
   Siden siger, hvor meget der mangler, men aldrig præcist hvor noget hemmeligt ligger. Prøves i tools/t-fremgang.js. */
const FREM={hvert:2,titel:'Den, der så det hele',gave:{ed:5,hpp:5,mf:15},skud:14,
  slags:[['opg','Opgaver'],['sted','Steder'],['lys','Glemte lys'],['vaesen','Sjældne væsner'],['boss','Bosser']]};
const fremLand=q=>q.land||(q.a?landAf(q.a):'camp');
/* områder uden en fast plads i verden */
const FREMLOES=/^(hule|revne|kaempe|doedsport|spoegskib|dag|bane|start)$/;
const fremOpgOk=q=>qdone(q.id)||!!(q.klaret&&q.klaret()),vaesenLand=k=>{const a=SJAELDNE[k].omr.find(a=>!FREMLOES.test(a));return a?landAf(a):'camp'};
/* alt, der tæller: {land:{slags:[{id, ok, ...}]}} */
function fremAlt(){const U={},til=(a,s,o)=>{const L=U[a]=U[a]||Object.fromEntries(FREM.slags.map(([k])=>[k,[]]));L[s].push(o)},h=H.hemm||{},B=H.boss||{};
  for(const a of['camp',...LANDE]){for(const s of(VIDDER[a]||{steder:[]}).steder)til(a,'sted',{id:s.id,ok:((H.fund||{})[a]||[]).includes(s.id)});
    if(GAVELYS[a])for(const i of[0,1,2])til(a,'lys',{id:i,ok:((h.lys||{})[a]||[]).includes(i)})}
  for(const q of[...STORY,...SIDE])if(!q.uden)til(fremLand(q),'opg',{id:q.id,q,ok:fremOpgOk(q)});
  for(const k in SJAELDNE)if(!SJAELDNE[k].nord)til(vaesenLand(k),'vaesen',{id:k,ok:!!(h.sjael||{})[k]});
  for(const a in AREAS)if(AREAS[a].boss&&!FREMLOES.test(a))til(landAf(a),'boss',{id:AREAS[a].boss,a,ok:!!B[AREAS[a].boss]||STORY.some(q=>q.type==='boss'&&q.k===AREAS[a].boss&&qdone(q.id))});
  for(const k in KAEMPER)if(KAEMPER[k].land)til(KAEMPER[k].land,'boss',{id:k,kaempe:1,ok:!!B[k]});
  for(const a in PORTE)til(a,'boss',{id:PORTE[a].k,port:a,ok:!!B[PORTE[a].k]||portGemt(a).n>0});
  return U}
/* 100 kun, når alt er klaret, og aldrig 0, når noget er */
const fremPct=(n,m)=>!m||n>=m?100:n?Math.max(1,Math.min(99,Math.floor(n/m*100))):0;
const fremTael=L=>{const n=L.filter(o=>o.ok).length;return{n,m:L.length,p:fremPct(n,L.length)}};
const fremFor=(a,U=fremAlt())=>fremTael(Object.values(U[a]||{}).flat()),fremHele=(U=fremAlt())=>fremTael(Object.values(U).flatMap(o=>Object.values(o)).flat());

/* ---------- Et vink om det, der mangler ---------- */
const FREMVINK={
  opg(L){const i=L.map(o=>o.q),g=i.find(q=>active().includes(q));if(g)return'I gang: '+g.n;const n=i.find(q=>SIDE.includes(q)&&(canTake(q)||q.land&&LFOLK[q.who]&&lfKan(q))&&PPL[q.who]);if(n)return'Tal med '+PPL[n.who].n+(n.land&&n.land!=='camp'?' her i landet':' i lejren');
    return i.some(q=>STORY.includes(q))?'Historien fører dig hertil':'Der kommer flere, når du er nået længere'},
  sted:()=>'Se efter søjler af lys langt fra vejen',lys:()=>'Kolde fyrfade, langt fra vejen',
  vaesen(L){const S=L.map(o=>SJAELDNE[o.id]),n=S.filter(s=>s.nat).length;return S.every(s=>!s.omr.length)?'Bor i noget, der kan gå i stykker':n===S.length?'Kommer kun om natten':n?'Nogle kommer kun om natten':'Kommer kun en gang imellem'},
  boss(L){const o=L.find(o=>o.a&&(H.open||{})[o.a]>0);if(o)return'Gå ned i '+AREAS[o.a].n;return L.some(o=>o.port&&portFundet(o.port))?'Én venter bag dødsporten':'Du har ikke fundet vejen endnu'}};
const fremRaekke=(n,L,vink)=>{const t=fremTael(L);return`<div class="vkt${t.n>=t.m?' fuld':''}"><span>${n}</span><b>${t.n} af ${t.m}</b><i style="--d:${t.n/t.m}"></i>${vink&&t.n<t.m?`<small>${vink(L.filter(o=>!o.ok))}</small>`:''}</div>`};
/* rækkerne for ét land */
const fremRaekker=a=>{const U=fremAlt()[a]||{};return FREM.slags.filter(([k])=>(U[k]||[]).length).map(([k,n])=>fremRaekke(n,U[k],FREMVINK[k])).join('')};
const fremGaveTekst=()=>Object.entries(FREM.gave).map(([k,v])=>`+${v} ${LAB[k]}`).join(', ');
/* siden med det hele */
function fremSide(){const U=fremAlt(),t=fremHele(U),kendt=kvLande().filter(kvKendt),ukendt=kvLande().length-kendt.length,F=H.fuld;
  return`<header><h3>Samlet fremgang</h3></header><div class="vkr"><p class="vkpct${t.p===100?' fuld':''}"><b>${t.p} %</b><span>${t.n} af ${t.m}</span></p>
  ${FREM.slags.map(([k,n])=>fremRaekke(n,Object.values(U).flatMap(o=>o[k]))).join('')}
  <h4>Lande</h4><div class="vkl">${kendt.map(a=>{const p=fremFor(a,U).p;return`<button data-vk="${a}" class="${p===100?'fuld':''}"><span>${AREAS[a].n}</span><b>${p} %</b></button>`}).join('')}</div>${ukendt?`<p class="sub">${ukendt===1?'1 land er ikke fundet endnu':ukendt+' lande er ikke fundet endnu'}</p>`:''}
  <h4>Belønningen ved 100 %</h4>${F?`<p>${F.givet?'Den er din, og den bliver hos dig':'Den venter på dig i lejren'}</p>${t.p<100?'<p class="sub">Der er kommet nyt i verden, siden du klarede det hele</p>':''}`:''}
  <ul class="vkg"><li>Titlen <b>${FREM.titel}</b></li><li>${fremGaveTekst()} for altid</li><li>En legendarisk ting til din klasse</li><li>Farven, magien og fodsporene Morgenrøde</li><li>En fest i lejren</li></ul></div>`}

/* ---------- Belønningen ---------- */
const gaveFr=window.giftStats;window.giftStats=()=>{const o=gaveFr();if(H&&H.fuld&&H.fuld.givet)o.push(FREM.gave);return o};
/* de titler, man kan bære (bog.js) */
const titler=()=>[...HAEDER.slice(0,haederTrin()).map(x=>x[1]),...(H.fuld&&H.fuld.givet?[FREM.titel]:[])];
/* næste gang man kommer hjem efter de 100 %, er der fest. byK (byen.js) gør det til en ny dag i lejren */
HOOK.unshift(t=>{if(t==='build'&&H&&!H.laan&&G.area==='camp'&&H.fuld&&!H.fuld.fest)H.byK=-1e9});
const dagNyF=dagNy;dagNy=function(){dagNyF();if(H.fuld&&!H.fuld.fest){H.fuld.fest=1;H.festN=sejre();H.dag='fest'}};
function fuldGiv(){const p=G.p;H.fuld.givet=1;H.titel=FREM.titel;for(const r of['farve','magi','spor'])findUd(r,'daggry');calc();p.hp=S.hp;
  const i=loenTing(H.lvl+2,{q:4});if(plads(i))H.bag.push(i);else drop(p,{item:i});ev('loen',i);
  SFX.lvl();SFX.rare(4);for(const[n,r]of[3,5,7.5].entries())later(n*.35,()=>ring(G.p.x,G.p.y,r,[1,.72,.5],0xffb890,1,1),1);burst(p,50,['#ffd75e','#fff2b0','#ffb0a0'],4.4,60);for(let n=0;n<FREM.skud;n++)later(.6+n*.45,()=>{if(G.area==='camp')skud(n)},1);
  toast(FREM.titel,'Du har klaret alt i hele verden','#ffd75e',7);toast(iname(i),'Farven, magien og fodsporene Morgenrøde ligger under Udseende','#ff9d4d',7);persist()}
/* Kaldes hvert andet sekund, når ingen kæmper. Et land, der er klaret, giver én stille linje, og belønningen venter, til man er i lejren */
function fremTjek(){const U=fremAlt(),L=H.fremL=H.fremL||{};for(const a of LANDE)if(!L[a]&&fremFor(a,U).p===100){L[a]=1;besked(AREAS[a].n,'100 % klaret','#ffd75e');persist()}
  if(!H.fuld&&fremHele(U).p===100){H.fuld={d:Date.now()};if(G.area!=='camp')besked('Du har klaret alt i hele verden','Der venter noget på dig i lejren','#ffd75e');persist()}
  if(H.fuld&&!H.fuld.givet&&G.area==='camp')fuldGiv()}
HOOK.push((t,d)=>{if(t!=='tick'||!H||H.laan||H.hop||H.proeve||G.mode!=='play'||!G.p||G.p.dead||rolig()||(G.fremT=(G.fremT??FREM.hvert)-d)>0)return;G.fremT=FREM.hvert;if(!G.hold&&udenFjender())fremTjek()});

/* ---------- Under Opgaver ---------- */
const faneFr=window.questTab;window.questTab=()=>{const h=faneFr();return rolig()?h:h.replace('<section class="verden">',()=>`<section class="verden"><button class="btn alt fremk" data-do="fremgang"><span>Samlet fremgang</span><b>${fremHele().p} %</b></button>`)};
const uiFr=window.uiHook;window.uiHook=(b,d)=>{if(d.do==='fremgang'){SFX.ui();way(2);return true}if(d.do==='opgaver'){SFX.ui();closeAll();menu('quest');return true}return uiFr?uiFr(b,d):false};
