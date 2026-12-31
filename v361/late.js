/* Askedyb: sent i spillet. Rejser (DIF), ældgamle ting, omsmedning, dybets mærker og dagens prøve. */
const DIF=[{n:'Første rejse',lv:0,luck:1,d:'Som dybet er flest.'},{n:'Mareridt',lv:11,loft:36,foelg:1,luck:1.7,anc:.12,mor:.16,hp:1.15,dm:1,top:[3,2.5],d:'Fjender er op til 11 niveauer højere, hurtigere og oftere udvalgte. De bliver stærkere, når du gør. Ældgamle ting kan falde.'},{n:'Askens dom',lv:23,loft:41,foelg:-1,luck:2.6,anc:.25,mor:.28,hp:1.4,dm:1.12,top:[4,3.5],d:'Fjender er op til 23 niveauer højere og langt stærkere, når du nærmer dig niveau 40. Her falder det bedste, der findes.'}];
const dif=()=>DIF[H&&H.dif||0];
AREAS.dag={n:'Dagens prøve',theme:'dyb',hidden:1,boss:'boss',d:'',floors:[0,1,2]};

/* ---------- Dagens prøve: ens for alle på samme dato ---------- */
const RULES={
  mange:['Vrimmel','Der er flere fjender i hvert rum'],glas:['Glasknive','Du slår dobbelt så hårdt og tåler det halve'],storm:['Stormfart','Alt går hurtigere, også dig'],ild:['Efterglød','Døde fjender efterlader ild'],
  valgt:['De udvalgte','Langt flere lysende fjender med bedre bytte'],frost:['Frostnat','Fjendernes slag gør dig langsom'],kaemper:['Kæmper','Fjender er større, sejere og mere værd'],guld:['Guldfeber','Tre gange så meget guld'],lyn:['Lænket lyn','Dine slag springer videre som lyn'],blod:['Blodmåne','Du heles, når du dræber, men eliksirer virker kun halvt'],
  sten:['Stenregn','Loftet falder ned, og stenene rammer alle'],kilde:['Manakilde','Dine evner er hurtigere klar, og mana vender hurtigt tilbage'],jagt:['Skattejagt','Tyve med fyldte poser løber rundt et sted herinde']};
const DAGREGLER=['mange','glas','storm','ild','valgt','frost','kaemper','guld','lyn','blod'];
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const seedOf=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
const rng=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
function daily(d=today()){const r=rng(seedOf('askedyb'+d)),k=[...DAGREGLER],a=k.splice(Math.floor(r()*k.length),1)[0],b=k[Math.floor(r()*k.length)];return{d,rules:[a,b],theme:['kloster','glod','dyb'][Math.floor(r()*3)],boss:['boss','demon','stemme'][Math.floor(r()*3)],mix:[['skel','imp','cult','archer','brute'],['imp','imp','golem','archer','wraith'],['wraith','cult','skel','brute','golem']][Math.floor(r()*3)],seed:seedOf(d+'bane')}}
const rule=k=>!!G.rules&&G.rules.includes(k);
window.dailyReady=()=>H&&H.lvl>=4&&(!H.day||H.day.d!==today()||!H.day.done);
const clock=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
function startDaily(){const D=daily();if(!H.day||H.day.d!==D.d)H.day={d:D.d,done:0,best:0,streak:H.day?H.day.streak:0,last:H.day?H.day.last:''};H.dayT=0;H.dayLv=Math.max(4,H.lvl);go('dag',0)}
/* rækken tælles fra den dag, prøven hører til, så den ikke knækker, når man går ind før midnat og bliver færdig efter */
function dailyDone(){const D=H.day,first=!D.done,t=H.dayT||0;let msg='Tid: '+clock(t);if(!D.best||t<D.best){D.best=t;msg+=', din bedste i dag'}
  if(first){D.done=1;const y=new Date(D.d+'T12:00');y.setDate(y.getDate()-1);const ys=y.getFullYear()+'-'+String(y.getMonth()+1).padStart(2,'0')+'-'+String(y.getDate()).padStart(2,'0');D.streak=D.last===ys?(D.streak||0)+1:1;D.last=D.d;const got=[makeItem(H.lvl+2,{q:R()<.4+Math.min(.4,D.streak*.08)?4:3}),makeGem(H.lvl+6)];if(D.streak%3===0)got.push(makeItem(H.lvl+2,{q:4}));for(const i of got)plads(i)?H.bag.push(i):drop(G.p,{item:i});const g=Math.round(200+H.lvl*45);H.gold+=g;gain(NEED(H.lvl)*.35);msg+=`\nDu fik ${got.map(iname).join(', ')} og ${fmt(g)} guld.\nDage i træk: ${D.streak}. Hver tredje dag giver en unik ting mere.`}else msg+='\nBelønningen er hentet i dag. I morgen er der en ny prøve.';
  persist();later(.8,()=>{toast('Dagens prøve er klaret','Tid: '+clock(t),'#ffd75e');tale('Tove','tove',msg)},1)}
window.talkExtra=u=>u.id==='tove'&&H.lvl>=4&&kan('dag')?[[dailyReady()?'Dagens prøve':'Dagens prøve igen',()=>later(.05,dailyCard)]]:[];
function dailyCard(){const D=daily(),d=H.day&&H.day.d===D.d?H.day:null;dialog({who:'Tove',face:'tove',title:'Dagens prøve',text:`Tre etager med to regler, som kun gælder i dag.\n${D.rules.map(r=>RULES[r][0]+': '+RULES[r][1]+'.').join('\n')}`,info:`${d&&d.done?`Klaret i dag. Bedste tid: ${clock(d.best)}.`:'Belønning: en sætdel eller en unik ting, en ædelsten og guld.'}`,opts:[['Gå ind',startDaily],['Ikke nu',null,1]]})}

/* ---------- Regler på banen ---------- */
const floorOf0=floorOf;floorOf=(a,f)=>{
  if(a==='dag'){const D=daily(H.day?H.day.d:today());return{n:'Prøve '+(f+1)+' af 3',lv:(H.dayLv||H.lvl)+f,rooms:f===2?4:5,mix:D.mix,boss:f===2?D.boss:0}}
  const F=floorOf0(a,f);return a==='camp'||a==='dyb'||a==='revne'||a==='doedsport'||a==='dag'&&!dif().lv||a==='bane'?F:loft(F,a)};
/* fra niveau 30 følger de to svære rejser helten helt til toppen: intet land ligger mere end foelg niveauer efter ham (et minustal er foran), og loftet stiger med */
function loft(F,a){const D=dif(),sen=D.lv&&a!=='dag'&&H?H.lvl-SENT.fra:-1,b=Math.max(F.lv,Math.min(F.lv+(D.lv||0),a==='dag'?99:(D.loft||99)+Math.max(0,sen)*.7|0),sen<0?0:H.lvl-D.foelg),lv=a==='dag'?b:med(b);return{...F,lv,op:lv-b}}
/* områderne følger lidt med helten, så de ikke bliver tomme for fare, når man har ryddet meget undervejs. De bliver aldrig lettere, end de er tegnet */
function med(lv){const M=BAL.med;return H?Math.max(lv,Math.min(lv+M.op,H.lvl-M.bag)):lv}
window.floorMods=(a,f)=>{const o={mor:0,mob:0,rules:null};if(a==='dag'){const D=daily(H.day?H.day.d:today());AREAS.dag.theme=D.theme;o.rules=D.rules;if(D.rules.includes('valgt'))o.mor=.5;if(D.rules.includes('mange'))o.mob=2}else if(a==='revne'&&revne){o.rules=revne.regler;o.mor=.06;if(rule2('valgt'))o.mor=.4;if(rule2('mange'))o.mob=2}else if(a!=='camp')o.mor=(dif().mor||0)*(a==='dyb'?0:1);return o};
const rule2=k=>revne.regler.includes(k);
/* dagens bane er den samme for alle. Kan et rum ikke nås, bygger build sig selv om (game.js), og så skal frøet være et andet, ellers kommer den samme bane igen i det uendelige, og spillet går i stå den dag */
let dagForsoeg=0;
const build0=build;build=(a,f)=>{if(a!=='dag')return build0(a,f);const r=R;R=rng(daily(H.day?H.day.d:today()).seed+f*77+dagForsoeg++*7919);try{return build0(a,f)}finally{R=r;dagForsoeg--}};
/* Efter historien vokser helten hurtigere end sine fjender, så de får mere liv og skade at stå imod med. top i DIF: så mange gange liv og skade fjenderne har, når helten er på højeste niveau. Det kommer lidt efter lidt fra SENT.fra, så rejsen begynder som før.
   Falder helten på en af de svære rejser, tager hvert fald EFTERL.fald af det ekstra væk (H.efterLet), og hver fældet boss lægger EFTERL.boss til igen, så ingen løber ind i en mur. Det gælder ikke på Bone.
   I dybet er det etagen, der tæller: DYBM.fra er den første etage med mere, og liv og skade er, hvor meget hver etage lægger til */
const DYBM={fra:30,liv:.07,skade:.05},EFTERL={fald:.2,boss:.1};
const haardt=()=>{if(G.area==='dyb'){const n=Math.max(0,G.f+1-DYBM.fra);return[1+n*DYBM.liv,1+n*DYBM.skade]}const T=G.area!=='dag'&&G.area!=='revne'&&DIF[H.dif||0].top;if(!T)return[1,1];const k=clamp((H.lvl-SENT.fra)/(MEST.top-SENT.fra),0,1)*(H.grad==='bone'?1:1-(H.efterLet||0));return T.map(v=>1+(v-1)*k)};
const foe0=foe;foe=(k,x,y,o)=>{const e=foe0(k,x,y,o),[hl,hs]=haardt(),D=G.area==='dyb'||G.area==='dag'||G.area==='revne'?0:H.dif||0;e.hp=e.max=e.max*hl;e.dmg*=hs;
  if(D){e.hp=e.max=e.max*DIF[D].hp;e.dmg*=DIF[D].dm;e.spd*=1+.09*D;if(!e.boss)e.cdm*=1-.1*D;if(e.el&&D>1&&e.mods.length<3){const m=pick(Object.keys(MODS).filter(m=>!e.mods.includes(m)));e.mods=[...e.mods,m]}}
  if(rule('storm'))e.spd*=1.4;if(rule('kaemper')){e.sc=(e.sc||1)*1.32;e.hp=e.max=e.max*1.45}return e};
const hurt0=hurt;hurt=(d,from,src)=>{hurt0(d*(rule('glas')?2:1),from,src);if(rule('frost'))G.p.slow=1.4};
const extra0=giftStats;window.giftStats=()=>{const o=extra0(),m=Math.floor((H.best||0)/5);if(m)o.push({ed:3*m,hpp:2*m});if(G.rules){if(rule('kilde'))o.push({cdr:25,mreg:18});if(rule('glas'))o.push({ed:100});if(rule('storm'))o.push({ms:22,as:22});if(rule('guld'))o.push({gf:200});if(rule('blod'))o.push({kill:6+H.lvl})}return o};
const xp0=xpBonus;window.xpBonus=()=>xp0()*(rule('kaemper')?1.3:1);
HOOK.push((t,d)=>{if(!H)return;
  if(H.dif&&!H.laan&&(t==='die'||t==='boss')&&!['dyb','dag','revne','bane'].includes(G.area))H.efterLet=clamp((H.efterLet||0)+(t==='die'?EFTERL.fald:-EFTERL.boss),0,1);
  if(t==='build'){calc();if(G.area==='dag'){later(.2,()=>{},1);if(G.f===0)toast('Dagens prøve',G.rules.map(r=>RULES[r][0]).join(' og '),'#ffd75e');G.goal=null}return}
  if(t==='tick'){if(G.area==='dag'){H.dayT=(H.dayT||0)+d;const s=Math.floor(H.dayT);if(s!==G.dayS){G.dayS=s;G.goal=['Dagens prøve '+clock(s),G.F.boss?'Fæld '+FOES[G.F.boss].n:'Etage '+(G.f+1)+' af 3: find lysporten']}}return}
  if(t==='kill'){if(rule('ild')&&!d.boss)G.zones.push({x:d.x,y:d.y,r:1.4,l:2.6,m:2.6,dmg:d.dmg*.3,tick:.3,c:[1,.4,.1],fire:5,d:5});return}
  if(t==='boss'&&d.k==='demon'&&G.area==='glod'&&(H.tier||0)<=(H.dif||0)&&(H.dif||0)<2){H.tier=(H.dif||0)+1;later(4,()=>{toast('Ny rejse: '+DIF[H.tier].n,'Du skifter ved vejstenen i lejren','#ffd75e');tale('','',DIF[H.tier].d)})}
  if(t==='areaDone'&&d==='dag')setTimeout(()=>{},0);
  if(t==='enter'&&G.area==='dyb'){const m=Math.floor(G.f/5);if(G.f>0&&G.f%5===0&&(H.mk||0)<m){H.mk=m;calc();later(1,()=>{toast('Dybets mærke '+m,'+3 % skade og +2 % liv for altid','#c79bff');SFX.lvl()},1)}}});
const leave0=leave;leave=()=>{if(G.area==='dag'&&G.f===2){leave0();dailyDone();return}leave0()};

/* ---------- Bedre bytte ---------- */
POW.meteor='Kritiske slag kalder nogle gange en brændende sten ned.';POW.last='Under 35 % liv slår du 60 % hårdere.';POW.echo='Dine evner har 20 % chance for at gentage sig selv gratis.';POW.shock='Når du ruller, eksploderer det sted, du lander.';
UNI.push({k:'w',c:'blade',n:'Natten før verden',s:{dmg:14,ed:60,cdm:50,as:10},pw:'meteor',lv:15},{k:'w',c:'heavy',n:'Den sidste klokke',s:{dmg:18,ed:65,vit:18,crit:8},pw:'meteor',lv:15},{k:'w',c:'staff',n:'Stemmens strube',s:{dmg:14,ed:60,ene:20,cdr:12},pw:'echo',lv:15},{k:'w',c:'scythe',n:'Den sidste høst',s:{dmg:16,ed:60,ene:18,fg:30},pw:'last',lv:15},{k:'w',c:'bow',n:'Himlens ryg',s:{dmg:14,ed:60,dex:18,crit:8},pw:'meteor',lv:15},
  {k:'a',n:'Askekongens kåbe',s:{arm:60,hpp:15,vit:14},pw:'last',lv:14},{k:'b',n:'Tordenens hæle',s:{arm:22,ms:16,dodge:8},pw:'shock',lv:12},{k:'m',n:'Ekko af i går',s:{sk:2,cdr:10,mp:50},pw:'echo',lv:13},{k:'r',n:'Den niende ed',s:{ed:35,crit:8,leech:3},pw:'last',lv:16});
const make0=makeItem;makeItem=(lv,o={})=>{const D=G.area==='dyb'?{luck:1+Math.min(1.6,G.f*.04),anc:Math.min(.25,Math.max(0,G.f-9)*.012)}:dif(),i=make0(lv,o.q===undefined?{...o,luck:(o.luck||1)*D.luck}:o);
  if(i.q>=2&&!G.safe&&R()<(D.anc||0)){i.anc=1;for(const k in i.s)i.s[k]=/^(sk)$/.test(k)?i.s[k]+1:Math.round(i.s[k]*1.32*10)/10;for(const k in i.s)if(k!=='reg'&&k!=='mreg')i.s[k]=Math.round(i.s[k]);i.n='Ældgammel '+i.n[0].toLowerCase()+i.n.slice(1);if(i.pw===undefined&&i.q===2&&R()<.35)i.pw=pick(Object.keys(POW).filter(powOk))}
  return i};
/* nye kræfter */
let mt=0;const hit0=hitFoe;hitFoe=(e,mul,fx,fy,o={})=>{if(S.pw.has('last')&&G.p.hp<S.hp*.35&&!o.ally)mul*=1.6;const h=hit0(e,mul,fx,fy,o);if(h&&!o.ally&&!o.dot&&!o.met&&S.pw.has('meteor')&&R()<S.crit/100*.16&&every('met',.7))G.rain.push({t:0,x:e.x,y:e.y,r:1.9,m:2.4,delay:.45,c:[1,.4,.1],lc:0xff6a20,st:{burn:.3,met:1}});if(h&&!o.chain&&!o.ally&&rule('lyn')&&R()<.35&&every('lynr',.25))chain(e,2,.55,[.3,.7,1]);return h};
const skill0=useSkill;let echo=0;useSkill=(id,sigt)=>{const p=G.p,c0=p.cds[id]||0,ok=skill0(id,sigt);if(!echo&&S.pw.has('echo')&&(p.cds[id]||0)>c0&&R()<.2){echo=1;const cd=p.cds[id],mp=p.mp;p.cds[id]=0;p.mp=S.mp;const s=p.spin;p.spin=0;skill0(id,sigt);p.spin=Math.max(s,p.spin);p.cds[id]=cd;p.mp=mp;echo=0;say(p,'Ekko','#c79bff',17,2.4)}return ok};
let dsh=0;kampHook((t,d)=>{if(t==='dash'&&S.pw.has('shock'))dsh=1;if(t==='tick'&&dsh&&G.p.dash<=0){dsh=0;ring(G.p.x,G.p.y,2.3,C.fxc,C.lc,6,.4);SFX.boom();for(const e of G.foes)if(e.hp>0&&dist(e,G.p)<2.3+e.T.r)hitFoe(e,1.5,0,0,{ally:1,slow:1})}});
/* Brok bytter den svageste egenskab på en ting */
const baseStat=i=>i.k==='w'?'dmg':'arm',weak=i=>{const k=Object.keys(i.s).filter(k=>k!==baseStat(i)&&k!=='sk'&&AFF[k]);return k.sort((a,b)=>i.s[a]*(VAL[a]||1)-i.s[b]*(VAL[b]||1))[0]};
const canRef=i=>i&&(i.q===1||i.q===2)&&weak(i),refC=i=>Math.round(upC({...i,up:0})*1.4*Math.pow(1.35,i.rf||0));
function reforge(i){const w=weak(i),old=i.s[w];delete i.s[w];const have={...i.s},t={};let g=20;while(g--){for(const k in t)delete t[k];roll(t,i.k,1,i.lv);const k=Object.keys(t)[0];if(k&&k!==w&&!(k in have)&&k!==baseStat(i))break}const k=Object.keys(t)[0];if(!k){i.s[w]=old;return null}i.s[k]=(i.s[k]||0)+Math.round(t[k]*(i.anc?1.32:1)*10)/10;i.rf=(i.rf||0)+1;return[w,k]}
/* vejstenen: sværhed og dagens prøve */
window.wayTop=()=>(H.tier||0)<1?'':`<div class="dif" role="group" aria-label="Rejse">${DIF.map((d,i)=>`<button data-dif="${i}" class="${(H.dif||0)===i?'on':''}" ${i<=(H.tier||0)?'':'disabled'}>${d.n}</button>`).join('')}<span>${dif().d}</span></div>`;
window.wayExtra=()=>{if(H.lvl<4||!kan('dag'))return H.lvl>=4&&revneKlar()?revneKort():'';const rv=revneKlar()?revneKort():'';const D=daily(),d=H.day&&H.day.d===D.d?H.day:null;return`<article class="dag"><h3>Dagens prøve</h3><p>${D.rules.map(r=>RULES[r][0]).join(' og ')}</p><div class="fl"><button data-do="dag" class="${d&&d.done?'':'main'}">${d&&d.done?'Klaret på '+clock(d.best)+'. Prøv igen':'Gå ind'}</button></div>${d&&d.streak?`<p class="sub">Dage i træk: ${d.streak}</p>`:''}</article>${rv}`};
const more0=window.moreHook;window.moreHook=(b,d)=>{if(d.dif!==undefined){H.dif=+d.dif;SFX.ui();persist();way();return true}if(d.do==='dag'){closeAll();startDaily();return true}return more0?more0(b,d):false};
window.DIFN=()=>dif().n;
