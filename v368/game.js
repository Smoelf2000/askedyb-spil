/* Askedyb: spillets regler. Tegning ligger i gfx.js, skærm og menuer i ui.js, indhold i data.js. */
'use strict';
const $=id=>document.getElementById(id),TAU=Math.PI*2;let N=64,R=Math.random;   // N er kortets side i felter. Et vidt land kan have sin egen (LAND[a].n)
const kortStr=a=>{N=a==='camp'?LEJRBY.n:typeof LAND!=='undefined'&&LAND[a]&&LAND[a].n||64};
const rnd=(a,b)=>a+R()*(b-a),ri=(a,b)=>Math.floor(rnd(a,b+1)),pick=a=>a[ri(0,a.length-1)],clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const fmt=n=>(Math.round(n)+0).toLocaleString('da-DK'),HOOK=[],ev=(t,d)=>{for(const f of HOOK)f(t,d)};
/* det, der hører til selve kampen: evner, kræfter og slag. Klippet på evnesiden (klip.js) kører kun disse, så opgaver, råd og lejr ikke mærker det */
const KAMPHOOK=[],kampHook=f=>{HOOK.push(f);KAMPHOOK.push(f)};
/* gfx.js har sit eget H (skærmens højde) og bruger disse to */
const H_=()=>H,saetH=h=>{H=h};
let G={mode:'title',t:0},H=null,S=null,C=null,shake=0,stop=0;
const DB={v:2,heroes:{},last:null,opt:{mute:false,vol:.7,music:.5,numbers:true,shake:true,guide:true,lys:.5,omg:.5,tale:1,film:true,laes:false,fort:true,dogn:true,dobtryk:true}};

/* ---------- Helt ---------- */
function newHero(cls){const c=CLS[cls],h={cls,v:HV,lvl:1,xp:0,gold:0,pots:BAL.potion.start,at:{...c.base},ap:0,sp:0,selv:0,fund:null,sk:{[c.sk.find(s=>s.use).id]:1},slots:[c.sk.find(s=>s.use).id,null,null],ult:0,mod:{},gear:{},bag:[],kills:0,time:0,deaths:0,rev:{trin:0,bedst:0,antal:0,tid:0},anf:0,tael:{},folk:{},minde:{},dus:[],svend:null,svende:{},look:{},form:null,former:{},formNy:{},valg:{},gaveK:0,film:{},rival:{ro:2},rivaler:0,ryddet:{},falsk:0,byGl:0,byg:{},byF:{},byS:0,byK:0,nyt:null,dag:null,dagN:0,festN:0,vaeg:[],kiste:[],kisteN:0,ur:DOGN.start,bog:{},bedr:{},hrang:0,titel:'',mest:{n:0,g:{}},hemm:{rum:0,gaader:0,skatte:0,kort:[],sjael:{},sten:{}},stoev:0,kraft:[],sted:{},open:{kloster:0,glod:0,dyb:0},best:0,boss:{},met:{},q:{}};
  h.gear.w={k:'w',ic:BASES[c.wp][0][1],q:0,n:BASES[c.wp][0][0],lv:1,s:{dmg:BASES[c.wp][0][2]},so:[],up:0};return h}
const isRune=g=>!!g&&!!RUNER[g.g],stenC=g=>(isRune(g)?RUNER:GEMS)[g.g][1];
/* hvad en sten giver i en ting: [egenskab, tal] */
const stenS=(g,k)=>{const w=k==='w';if(isRune(g)){const d=RUNER[g.g];return[d[w?2:3],d[w?4:5]]}const d=GEMS[g.g];return[d[w?2:3],d[w?4:5][g.t]]};
/* to bestemte runer i samme ting er et runeord */
const ordI=it=>it&&it.so&&it.so.length===2&&it.so.every(isRune)&&RUNEORD.find(o=>o.k===it.k&&o.r.join()===it.so.map(g=>g.g).sort().join())||null;
const istat=it=>{const o={};if(!it)return o;for(const k in it.s)o[k]=(o[k]||0)+it.s[k]*(1+.1*(it.up||0));for(const g of it.so||[])if(g){const[k,v]=stenS(g,it.k);o[k]=(o[k]||0)+v}const O=ordI(it);if(O)for(const k in O.s)o[k]=(o[k]||0)+O.s[k];for(const k in o)o[k]=k==='reg'||k==='mreg'?Math.round(o[k]*10)/10:Math.round(o[k]);return o};
const rank=id=>H.sk[id]?H.sk[id]+(S?S.sk:0):0;
function calc(){
  C=window.klasse?klasse(H.cls):CLS[H.cls];const s={dmg:0,ed:0,hp:0,hpp:0,mp:0,arm:0,crit:5,cdm:200,leech:C.leech||0,as:0,ms:0,str:0,dex:0,vit:0,ene:0,reg:.4,mreg:3,mf:0,gf:0,cdr:0,burn:0,dodge:0,thorn:0,sk:0,combo:0,kill:0,fg:0,dpp:0},pw=new Set(),sets={};
  const add=(o,m=1)=>{for(const k in o)s[k]=(s[k]||0)+o[k]*m};
  for(const it of Object.values(H.gear))if(it){add(istat(it));if(it.pw)pw.add(it.pw);if(it.pw2)pw.add(it.pw2);const O=ordI(it);if(O)pw.add(O.pw);if(it.set)sets[it.set]=(sets[it.set]||0)+1}
  for(const k in sets){if(sets[k]>1)add(SETS[k].two);if(sets[k]>3){add(SETS[k].four);if(SETS[k].pw)pw.add(SETS[k].pw)}}if(pw.has('arvegods'))s.gf+=25;
  for(const k of C.sk)if(k.p&&H.sk[k.id])add(k.p,H.sk[k.id]+s.sk);
  if(G.buffs)for(const b of G.buffs)add(b.s);if(window.giftStats)for(const g of giftStats())add(g);
  for(const k of['str','dex','vit','ene'])s[k]+=H.at[k];
  s.base=s.dmg;s.dmg=(3+s.dmg+(H.lvl-1)*.6)*(1+s.ed/100+(s[C.main]-10)*.012)*(1+s.dpp/100);s.hp=Math.round((C.hp+(H.lvl-1)*C.hpl+s.hp+(s.vit-10)*3)*(1+s.hpp/100));s.mp=Math.round(C.mp+(H.lvl-1)*C.mpl+s.mp+(s.ene-10)*1.6);
  s.crit=Math.min(BAL.caps.crit,s.crit+(s.dex-10)*.25);s.arm=Math.max(0,Math.round(s.arm+(s.str-10)*.5));s.as+=(s.dex-10)*.3;s.mreg+=s.mp*.02+(s.ene-10)*.06;s.dodge=Math.min(BAL.caps.dodge,s.dodge+Math.max(0,s.dex-10)*.12);s.cdr=Math.min(BAL.caps.cdr,s.cdr);s.ms=Math.min(BAL.caps.ms,s.ms);s.red=s.arm/(s.arm+45+11*H.lvl);s.pw=pw;s.sets=sets;
  S=s;if(G.p){G.p.hp=Math.min(G.p.hp,s.hp);G.p.mp=Math.min(G.p.mp,s.mp)}return s;
}
const dps=()=>S.dmg*C.atk.mul*(1+S.crit/100*(S.cdm/100-1))*(1+S.as/100)/C.atk.t*(1+S.burn/100);
/* hvor meget bedre bliver helten med denne ting? tal for skade og overlevelse */
// calc() skærer liv og mana til efter det, helten har på, så de skal sættes tilbage: at se på en ting må ikke koste liv
function compare(it,slot){const p=G.p,hp=p&&p.hp,mp=p&&p.mp,k=slot||slotFor(it),old=H.gear[k],a=[dps(),S.hp/(1-S.red)];H.gear[k]=it;calc();const b=[dps(),S.hp/(1-S.red)];H.gear[k]=old;calc();if(p){p.hp=hp;p.mp=mp}return[b[0]/a[0]-1,b[1]/a[1]-1]}
const slotFor=it=>it.k!=='r'?it.k:!H.gear.r?'r':!H.gear.r2?'r2':score(H.gear.r)<=score(H.gear.r2)?'r':'r2';
const score=i=>{if(!i)return 0;const s=istat(i);let a=0;for(const k in s)a+=s[k]*(VAL[k]||1);return a+(i.pw?35+(laert(i.pw)?25:0):0)+(i.pw2?35:0)+(ordI(i)?35:0)+(i.so||[]).length*5};
const better=i=>i.k!=='gem'&&egen(i)&&score(i)>score(H.gear[slotFor(i)])*1.02+.5;
/* den grønne pil: tingen er bedre, og helten bliver ikke svagere af at tage den på. better() tæller også kræfter og småting med og bestemmer, hvad der gemmes; pilen skal passe med de to tal for skade og overlevelse, spilleren ser */
const groen=(i,slot)=>{if(!i||i.k==='gem'||!egen(i)||(slot?score(i)<=score(H.gear[slot])*1.02+.5:!better(i)))return false;const[a,b]=compare(i,slot);return a+b>-.005};
/* det samme for noget, der ligger på jorden og tegnes i hvert billede: regnes kun ud én gang i sekundet */
const groenJord=l=>{if(!(l.pilT>G.t&&l.pilT<=G.t+1)){l.pilT=G.t+1;l.pil=groen(l.item)}return l.pil};
const price=i=>i.k==='gem'?Math.round(isRune(i)?(60+RUNER[i.g][4])*(1+FUNDV.rune*Math.max(0,(H?H.lvl:1)-9)):[10,40,160,480,1440][i.t]*(1+FUNDV.sten*((i.lv||1)-1))):Math.round((4+i.lv*3)*[1,2.5,6,10,16][i.q]*(1+.3*(i.up||0)));

/* ---------- Bytte ---------- */
/* en unik ting falder kun til den klasse, der kan bruge den */
/* 'vaern_knight' i POWSK er klassens forsvar. Det har alle i klassen fra begyndelsen */
const powOk=k=>!POWSK[k]||POWSK[k]==='vaern_'+H.cls||CLS[H.cls].sk.some(s=>s.id===POWSK[k]),laert=k=>H.sk[POWSK[k]]||POWSK[k]==='vaern_'+H.cls,kraftEvne=k=>POWSK[k]==='vaern_'+H.cls?GUARD[H.cls]:CLS[H.cls].sk.find(s=>s.id===POWSK[k]),fits=u=>(!u.c||u.c===CLS[H.cls].wp)&&powOk(u.pw);
function makeItem(lv,o={}){
  lv=Math.max(1,Math.round(lv));const mf=1+(S?S.mf:0)/100;let q=o.q;
  if(q===undefined){const x=R()/(o.luck||1)/mf,r=RARE.find(r=>x<r[1]);q=r?r[0]:0}
  if(q===4){const u=UNI.filter(u=>o.uni?u.n===o.uni:u.lv<=lv+1&&fits(u)&&(!u.from||u.from===o.from)&&(!o.k||u.k===o.k)).flatMap(u=>laert(u.pw)?[u,u,u]:[u]);if(u.length){const b=o.from&&u.find(x=>x.from===o.from&&!H.boss[o.from+'u'])||pick(u);if(b.from)H.boss[b.from+'u']=1;const base=BASES[b.k==='w'?b.c:b.k],s={...b.s};if(b.k==='w')s.dmg=Math.round((base[1][2]+b.s.dmg)*(1+.27*(lv-1)));else if(s.arm)s.arm=Math.round(s.arm*(1+.12*(lv-1)));return{k:b.k,ic:base[Math.min(2,base.length-1)][1],q:4,n:b.n,lv,s,pw:b.pw,so:b.k==='w'||b.k==='a'?[null]:[],up:0}}q=3}
  if(q===3){const c=Object.entries(SETS).filter(([id,s])=>s.lv<=lv+1&&(!s.cl||s.cl===H.cls)&&(!o.set||o.set===id)&&(!o.k||s.p[o.k]));if(c.length){const[id,st]=pick(c),k=o.k||pick(Object.keys(st.p)),b=BASES[k],base=b[Math.min(b.length-1,1)],s={};if(base[2])s.arm=Math.round(base[2]*1.4*(1+.2*(lv-1)));roll(s,k,3,lv);return{k,ic:base[1],q:3,n:st.n+' '+st.p[k],lv,s,set:id,so:[],up:0}}q=2}
  const k=o.k||pick(['w','w','h','a','g','b','m','r','r']),tb=BASES[k==='w'?CLS[H.cls].wp:k],b=tb[clamp(ri(0,Math.floor((lv+1)/3)),0,tb.length-1)],s={};if((k==='m'||k==='r')&&q===0)q=1;
  if(k==='w')s.dmg=Math.round(b[2]*(1+.27*(lv-1))*rnd(.92,1.12));else if(b[2])s.arm=Math.round(b[2]*(1+.2*(lv-1))*rnd(.9,1.15));
  const a=roll(s,k,q===2?ri(3,5):q===1?ri(1,2):0,lv),n=b[0].toLowerCase();
  const so=[];if('wah'.includes(k))for(let i=0;i<2;i++)if(R()<SOCKET)so.push(null);
  return{k,ic:b[1],q,n:q===2?pick(RNA)+pick(RNB):q===1?AFF[a[0]][0]+' '+n+(a[1]?' '+AFF[a[1]][1]:''):b[0],b:b[0],lv,s,so,up:0};
}
function roll(s,k,n,lv){const p=Object.keys(AFF).filter(a=>AFF[a][5].includes(k)),got=[];while(n-->0&&p.length){let t=p.reduce((a,x)=>a+AFF[x][4],0)*R(),i=0;while((t-=AFF[p[i]][4])>0&&i<p.length-1)i++;const a=p.splice(i,1)[0],d=AFF[a],flat=/^(sk|cdr|dodge|leech|crit|ms|as|mf)$/.test(a),v=rnd(d[2],d[3])*(flat?1+.035*(lv-1):1+.13*(lv-1));s[a]=Math.round(((s[a]||0)+v)*(a==='reg'?10:1))/(a==='reg'?10:1);got.push(a)}return got}
const makeGem=lv=>{const g=pick(Object.keys(GEMS)),t=GEMUP.find(([,fra,p])=>lv>fra&&R()<p);return{k:'gem',ic:'gem',g,t:t?t[0]:0,q:1,lv}};
const makeRune=()=>{const L=Object.entries(RUNER);let t=L.reduce((a,x)=>a+x[1][6],0)*R();for(const[g,d]of L)if((t-=d[6])<=0)return{k:'gem',ic:'tomb',g,t:0,q:2,lv:1};return{k:'gem',ic:'tomb',g:'ild',t:0,q:2,lv:1}};
/* ædelsten og runer ligger i en pung for sig og fylder ikke i tasken */
const iTasken=()=>H.bag.filter(x=>x.k!=='gem').length,plads=i=>i&&i.k==='gem'?H.bag.length-iTasken()<BAL.pung:iTasken()<BAL.bag;
/* Udstyr af og på, og sten i huller: både knapperne og trækket bruger disse tre. n er pladsen i tasken og k pladsen på helten. De svarer '' når det er sket, ellers hvorfor ikke, og null når der ikke var noget at gøre.
   Tingen, der bliver flyttet, er den samme hele vejen og aldrig en kopi */
const passerPaa=(it,k)=>!!it&&(it.k===k||it.k==='r'&&k==='r2');
function gearPaa(n,k){const it=H.bag[n];if(!it||it.k==='gem')return null;k=k||slotFor(it);if(!passerPaa(it,k))return null;if(!egen(it))return'Til en anden klasse';const o=H.gear[k];H.gear[k]=it;if(o)H.bag[n]=o;else H.bag.splice(n,1);return''}
/* ligger der på pladsen n en ting af samme slags, tages den på i stedet */
function gearAf(k,n){const o=H.gear[k],b=H.bag[n];if(!o)return null;if(b&&passerPaa(b,k)&&egen(b))return gearPaa(n,k);if(k==='w')return'Du kan ikke gå uden våben';if(!plads(o))return'Tasken er fuld';H.bag.push(o);delete H.gear[k];return''}
const tomtHul=it=>!!(it&&it.so&&it.so.includes(null));
function saetSten(n,k){const s=H.bag[n],it=H.gear[k];if(!s||s.k!=='gem')return null;if(!tomtHul(it))return'Der er ikke et tomt hul i den';it.so[it.so.indexOf(null)]={g:s.g,t:s.t};H.bag.splice(n,1);return''}
/* Alt bytte går gennem denne ene funktion. Tabellerne står i LOOT i data.js. give(ting) får hver ting, der falder */
function loot(name,lv,give,o={}){
  for(const r of LOOT[name]){if(r.dif&&!H.dif||r.p!==undefined&&!(r.first&&o.first)&&R()>=r.p)continue;
    for(let i=0;i<(r.n||1);i++){
      if(r.gold)give({gold:Math.round(ri(r.gold[0],r.gold[1])*(1+r.gold[2]*lv)*(r.gold[3]||1))});
      else if(r.item){const c={...r.item};if(r.q)c.q=R()<r.q[0]?r.q[1]:r.q[2];if(c.from)c.from=o.from;give({item:makeItem(lv+(r.lv||0),c)})}
      else if(r.gem!==undefined){if(R()<STENDEL)give({item:makeGem(lv+r.gem)})}else if(r.rune)give({item:makeRune()});else give({pot:1})}}}
const spill=(at,name,lv=G.lv,o)=>G.area==='bane'?0:loot(name,lv,it=>o&&o.first||FUNDV.let.fuld.includes(name)?drop(at,it):dropLet(at,it,lv),o);
const iname=i=>i.k==='gem'?isRune(i)?'Runen '+RUNER[i.g][0]:GQ[i.t]+' '+GEMS[i.g][0].toLowerCase():i.n+(i.up?' +'+i.up:'');

/* ---------- Banen ---------- */
const at=(x,y)=>x<0||y<0||x>=N||y>=N?0:G.g[(y|0)*N+(x|0)],open=(x,y)=>at(x,y)===1;
function base(a,f){kortStr(a);const F=floorOf(a,f);Object.assign(G,{area:a,f,F,lv:F.lv,vand:null,vejAf:null,pejl:null,dyb:null,bakke:null,bro:null,theme:THEMES[AREAS[a].theme],seed:ri(1,1e9),fresh:1,safe:!!AREAS[a].safe,foes:[],pots:[],acts:[],focus:null,way:null,shots:[],loot:[],fx:[],txt:[],marks:[],lamps:[],lights:[],props:[],chests:[],shrines:[],npcs:[],allies:[],zones:[],corpses:[],use:null,things:[],markers:[],goal:null,seen:new Uint8Array(N*N),flow:new Int16Array(N*N).fill(-1),flowT:0,exit:null,boss:null,won:false,phoenix:0,combo:{n:0,t:0,best:0},rain:[],mor:0,mob:0,rules:null,land:0,gates:[],earth:null,hgt:null,ritual:null,stjerne:null,hs:[],plads:null,herre:null,korn:null,pl:null},window.floorMods?floorMods(a,f):{})}
function player(x,y,a=.8){const c=CLS[H.cls];G.p={look:c.look,lk:{},x,y,a,hp:S.hp,mp:S.mp,walk:0,mv:0,atk:0,cdm:.4,hitDone:1,cd:0,spin:0,dash:0,dashCd:0,cds:{},potCd:0,hurt:0,dead:0,n:0,cast:0,guard:0,guardCd:0,ulT:0,ch:0,chT:-9,fxc:c.fxc,lc:c.lc,reach:(c.atk.reach||1.6)+.35,T:{r:.3},push:null}}
/* en flok fjender om et punkt. plads giver et tilfældigt frit sted i nærheden */
const flokStr=n=>window.flokGrad?flokGrad(n):n;   // sværhedsgraden gør flokkene mindre (grad.js)
function flok(c,mix,plads){const lv=G.lv,t=pick(mix),heavy=FOES[t].heavy,cnt=heavy?1:flokStr(ri(...(t==='imp'?BAL.flok.imp:BAL.flok.andre))+(lv>3?1:0)+G.mob),champ=lv>=BAL.champ.fra&&R()<BAL.champ.p+BAL.champ.per*Math.min(lv,BAL.champ.loft)+G.mor;
  let U=champ?udvSlags(lv,heavy):null;if(U&&U.el===3&&G.foes.some(e=>e.el===3&&dist(e,c)<UDV.naer))U={el:1,n:1};   // aldrig to anførere oven i hinanden
  for(let i=0,n=Math.max(cnt,U?U.n:0);i<n;i++){let x=c.x+rnd(-1,1)*BAL.flok.spred,y=c.y+rnd(-1,1)*BAL.flok.spred;if(!open(x,y)){x=c.x;y=c.y}foe(t,x,y,U&&i<U.n?{el:U.el,mods:U.mods}:{})}
  folge(t,c,0,(k,x,y)=>foe(k,x,y),(r,m)=>plads(m));if(heavy)for(let i=ri(1,3);i--;){const s=plads(1);foe(pick(mix.filter(m=>!FOES[m].heavy)),s.x,s.y)}}
function build(a,f){
  if(a==='camp')return camp();if(a==='bane')return arena();if(AREAS[a].land)return land(a);if(PLAN[a])return byg(a,f);
  const F=floorOf(a,f),g=new Uint8Array(N*N),room=new Uint8Array(N*N),rooms=[];let tries=0;
  const P=F.form&&FORMER[F.form]?FORMER[F.form](F):null;if(P)rooms.push(...P.rum);
  while(!P&&rooms.length<F.rooms&&tries++<1200){
    const last=(F.boss||F.vogter)&&rooms.length===F.rooms-1,w=last?12:ri(6,9),h=last?12:ri(6,9),x=ri(2,41-w)+10,y=ri(2,41-h)+10;
    if(rooms.some(r=>x<r.x+r.w+3&&x+w+3>r.x&&y<r.y+r.h+3&&y+h+3>r.y))continue;
    if(rooms.length&&tries<900){const p=rooms[rooms.length-1];if(Math.hypot(p.cx-x-w/2,p.cy-y-h/2)>18)continue}
    rooms.push({x,y,w,h,cx:x+(w>>1),cy:y+(h>>1),last});
  }
  if(!P&&rooms.length<F.rooms)return build(a,f);
  base(a,f);G.g=g;G.room=room;G.rooms=rooms;const put=(x,y)=>{if(!g[y*N+x])g[y*N+x]=1};
  rooms.forEach((r,n)=>{for(let j=0;j<r.h;j++)for(let i=0;i<r.w;i++){g[(r.y+j)*N+r.x+i]=1;room[(r.y+j)*N+r.x+i]=n+1}
    // afrundede hjørner i ruiner gør formen mindre firkantet
    if(r.hall===undefined)r.hall=n===0||r.last||R()<.5;
    if(r.rund)for(let j=0;j<r.h;j++)for(let i=0;i<r.w;i++){const u=(i+.5)/r.w*2-1,v=(j+.5)/r.h*2-1;if(u*u+v*v>1.08){g[(r.y+j)*N+r.x+i]=0;room[(r.y+j)*N+r.x+i]=0}}
    else if(!r.hall)for(const[i,j]of[[0,0],[r.w-1,0],[0,r.h-1],[r.w-1,r.h-1]])if(R()<.6){g[(r.y+j)*N+r.x+i]=0;room[(r.y+j)*N+r.x+i]=0}});
  const link=(a,b)=>{const flip=R()<.5,mx=flip?a.cx:b.cx,my=flip?b.cy:a.cy;for(let x=Math.min(a.cx,b.cx);x<=Math.max(a.cx,b.cx)+1;x++){put(x,my);put(x,my+1)}for(let y=Math.min(a.cy,b.cy);y<=Math.max(a.cy,b.cy)+1;y++){put(mx,y);put(mx+1,y)}};
  if(P){for(const[i,j]of P.veje)link(rooms[i],rooms[j]);if(P.efter)P.efter(g,room)}else{for(let i=1;i<rooms.length;i++)link(rooms[i-1],rooms[i]);if(rooms.length>5&&!F.boss)link(rooms[1],rooms[4])}
  for(const r of rooms)if(r.hall){for(let y=r.y-1;y<r.y+r.h;y++)if(!at(r.x-1,y))g[y*N+r.x-1]=3;for(let x=r.x-1;x<r.x+r.w;x++)if(!at(x,r.y-1))g[(r.y-1)*N+x]=3}
  const warm=a==='dyb'?{vio:1}:{},lamp=(x,y,o={})=>{G.lamps.push({x,y,...warm,...o});G.lights.push({x,y,r:o.lr||6.8,i:o.li||1,c:o.cold?'cold':'warm'})};
  const prop=(m,x,y,o={})=>G.props.push({m,x,y,r:R()*6,...o});
  const block=(r,x,y)=>{if(x<r.x||y<r.y||x>=r.x+r.w||y>=r.y+r.h||!open(x,y)||Math.abs(x-r.cx-.5)<1.6||Math.abs(y-r.cy-.5)<1.6)return false;g[y*N+x]=2;return true};
  const spot=(r,m=1)=>{for(let i=0;i<30;i++){const x=rnd(r.x+m,r.x+r.w-m),y=rnd(r.y+m,r.y+r.h-m);if(open(x,y))return{x,y}}return{x:r.cx+.5,y:r.cy+.5}};
  // langs kanten af rummet, så midten er fri til at slås i
  const edge=r=>R()<.5?{x:R()<.5?r.x+rnd(.5,1.3):r.x+r.w-rnd(.5,1.3),y:rnd(r.y+.6,r.y+r.h-.6)}:{x:rnd(r.x+.6,r.x+r.w-.6),y:R()<.5?r.y+rnd(.5,1.3):r.y+r.h-rnd(.5,1.3)};
  rooms.forEach((r,n)=>{
    const L=[[r.x,r.y],[r.x+r.w-1,r.y+r.h-1],[r.x+r.w-1,r.y],[r.x,r.y+r.h-1]],cold=r.last&&a!=='glod'||a==='dyb'&&R()<.4;
    for(const[x,y]of r.last?L:R()<.5?[L[0],L[1]]:[L[2],L[3]])if(open(x,y)){g[y*N+x]=2;prop('brazier',x+.5,y+.5);lamp(x+.5,y+.5,{cold})}
    if(r.hall){
      const wl=(x,y)=>at(x,y)===3;
      for(let y=r.y+1;y<r.y+r.h-1;y+=3)if(wl(r.x-1,y)&&wl(r.x-1,y+1)&&wl(r.x-1,y-1)){if(R()<.45)prop('arch',r.x,y+.5,{r:Math.PI/2});else{prop('torch',r.x,y+.5,{r:Math.PI/2,h:1.35});lamp(r.x+.22,y+.5,{h:1.5,s:.62,lr:5.5,li:.85})}}
      for(let x=r.x+2;x<r.x+r.w-1;x+=3)if(wl(x,r.y-1)&&wl(x+1,r.y-1)&&wl(x-1,r.y-1)){if(R()<.45)prop('arch',x+.5,r.y,{r:0});else{prop('torch',x+.5,r.y,{r:0,h:1.35});lamp(x+.5,r.y+.22,{h:1.5,s:.62,lr:5.5,li:.85})}}
      if(r.w>7||r.last)for(const[i,j]of[[2,2],[r.w-3,2],[2,r.h-3],[r.w-3,r.h-3]])if((r.last||R()<.55)&&block(r,r.x+i,r.y+j))prop(j>3||i>3&&!r.last?'stub':'pillar',r.x+i+.5,r.y+j+.5,{r:0});
    }else{
      for(let k=0;k<3;k++){const x=r.x+ri(0,r.w-1),y=r.y+(R()<.5?0:r.h-1);if(R()<.6&&block(r,x,y))prop('stub',x+.5,y+.5,{r:0,s:.95})}
    }
    if(!r.last&&n&&R()<.5){const x=r.x+ri(1,r.w-3),y=r.y+(R()<.5?1:r.h-2);if(open(x,y)&&open(x+1,y)&&Math.abs(y-r.cy-.5)>1.6&&Math.abs(x+.5-r.cx-.5)>1.9){g[y*N+x]=g[y*N+x+1]=2;prop('tomb',x+1,y+.5,{r:R()<.5?0:Math.PI})}}
    if(R()<.4){const x=r.x+(R()<.5?1:r.w-2),y=r.y+(R()<.5?1:r.h-2);if(block(r,x,y))prop('statue',x+.5,y+.5,{r:Math.atan2(r.cx-x,r.cy-y)})}
    for(let k=ri(1,3);k--;){const s=spot(r,.6);prop('candles',s.x,s.y);lamp(s.x,s.y,{s:.3,h:.36,lr:2.6,li:.62})}
    for(let k=ri(1,3);k--;){const s=spot(r,.5);prop(pick(['bones','rubble','rubble']),s.x,s.y,{s:rnd(.7,1.1)})}
    for(let k=ri(2,3);k--;){const s=edge(r);heap(s.x,s.y,ri(2,5),JUNK[a]||JUNK.kloster,r)}
    if(R()<.3){const s=spot(r,1);prop('bench',s.x,s.y)}
    const lava=a==='glod'?ri(1,3):R()<.45?1:0;for(let k=lava;k--;){const s=spot(r,1);G.lights.push({x:s.x,y:s.y,r:rnd(1.5,2.8),i:1,c:'lava'})}
    if(!n)return;const lv=G.lv;
    if(r.last&&F.boss){G.boss=foe(F.boss,r.cx+.5,r.cy+.5);return}
    if(r.last&&F.vogter){vogter(r);return}
    for(let k=r.flokke??ri(1,2);k--;)flok(spot(r,1.4),F.mix,m=>spot(r,m));
    if(r.kiste||(P?R()<.2:R()<.42||n===1)){const s=spot(r,1.2);G.chests.push({...s,open:0,r:pick([0,Math.PI/2,Math.PI/4])})}
    if(R()<.22){const s=spot(r,1.4);if(!G.chests.some(c=>dist(c,s)<1.5)){G.shrines.push({...s,k:pick(Object.keys(SHRINES))});prop('waystone',s.x,s.y,{s:.62});G.lights.push({x:s.x,y:s.y,r:3,i:.8,c:'cold'})}}
  });
  for(const e of G.foes)if(!open(e.x,e.y)){const r=rooms.find(r=>e.x>r.x-2&&e.x<r.x+r.w+2&&e.y>r.y-2&&e.y<r.y+r.h+2)||rooms[1],s=spot(r);e.x=s.x;e.y=s.y}
  const s=rooms[0],e=rooms[rooms.length-1];if(!F.boss&&!F.vogter)G.exit={x:e.cx+.5,y:e.cy+.5};
  // alt skal kunne nås
  const q=[s.cy*N+s.cx],ok=new Uint8Array(N*N);ok[q[0]]=1;for(let i=0;i<q.length;i++)for(const d of[1,-1,N,-N])if(g[q[i]+d]===1&&!ok[q[i]+d]){ok[q[i]+d]=1;q.push(q[i]+d)}
  if(rooms.some(r=>!ok[r.cy*N+r.cx]))return build(a,f);
  if(P)for(let i=0;i<N*N;i++)if(g[i]===1&&!ok[i]){g[i]=0;room[i]=0} // løse stykker, man ikke kan nå, falder væk
  const stuck=o=>!ok[(o.y|0)*N+(o.x|0)];for(const o of[...G.foes,...G.chests,...G.shrines])if(stuck(o)){const r=rooms[ri(1,rooms.length-1)];o.x=r.cx+rnd(.2,.8);o.y=r.cy+rnd(.2,.8)}
  G.start={x:s.cx+.5,y:s.cy+.5};const keep=[...G.chests,...G.shrines,G.start,...(G.exit?[G.exit]:[])];G.pots=G.pots.filter(o=>open(o.x,o.y)&&!keep.some(k=>dist(k,o)<1.3));player(s.cx+.5,s.cy+.5);ev('build');
}
/* lejren bygges i lejrby.js */
const kurve=(n,l)=>{const L=BAL.kurve.lv,K=BAL.kurve[n];let i=0;while(i<L.length-2&&l>L[i+1])i++;return K[i]+(K[i+1]-K[i])*clamp((l-L[i])/(L[i+1]-L[i]),0,1)};
function foe(k,x,y,o={}){
  const T=FOES[k],l=G.lv,mods=[];let hp=T.hp*(T.boss?BAL.bossLiv:(o.el?BAL.liv*BAL.elLiv:T.heavy?BAL.liv:BAL.flok.liv))*HPM(T.boss?Math.max(1,l-3):l)*(T.boss&&l>9?1.4:1),dmg=T.dmg*(T.boss?DMB(Math.max(1,l-2)):DMM(l)),spd=T.spd*BAL.fjendefart,cdm=1;hp*=kurve(T.kz?'kaempe':T.boss?'boss':o.el?'el':'liv',l);dmg*=kurve(T.kz?'kaempeSkade':'skade',l);
  const e={k,T,x,y,cd:rnd(.2,.8),wind:0,a:R()*TAU,walk:R()*9,mv:0,hurt:0,kx:0,ky:0,awake:!!o.awake,born:o.born||0,n:0,seed:R()*9,slow:0,stun:0,burn:0,burnD:0,ro:T.ro*(o.el?1.6:1),rk:0,stag:0,steady:0};
  if(o.el&&!T.boss){e.el=o.el===true?1:o.el;e.sc=1.22;hp*=2.6;dmg*=1.2;const m=o.mods||udvMods(l,e.el);e.mods=m;if(e.el===2){hp*=UDV.flokLiv;e.sc=1.12;dmg*=.9}if(e.el===3){hp*=UDV.anfLiv;dmg*=UDV.anfSkade;e.sc=UDV.anfSc}for(const i of m){const q=MODS[i][1];hp*=q.hp||1;dmg*=q.dmg||1;spd*=q.spd||1;cdm*=q.cd||1}const mn=m.map(i=>MODS[i][0]).join(', ');if(e.el===3){e.name=pick(ANFN)+' '+pick(ANFT);e.sub=mn+' '+T.n.toLowerCase()}else e.name=mn+' '+T.n.toLowerCase()}
  if(T.look)e.look=T.look;if(T.sc)e.sc=T.sc;if(T.tint)e.tint=T.tint;if(T.boss){e.boss=1;if(T.fc){e.fc=T.fc;e.lc=T.lc}}
  Object.assign(e,{hp,max:hp,dmg,spd,cdm},o.set||{});G.foes.push(e);return e;
}
const line=(a,b,f)=>{const n=Math.ceil(dist(a,b)*3);for(let i=1;i<n;i++)if(!f(at(a.x+(b.x-a.x)*i/n,a.y+(b.y-a.y)*i/n)))return false;return true};
const los=(a,b)=>line(a,b,v=>v!==3),walkable=(a,b)=>line(a,b,v=>v===1);
function flow(){const f=G.flow.fill(-1),q=[(G.p.y|0)*N+(G.p.x|0)];f[q[0]]=0;for(let i=0;i<q.length;i++){const c=q[i];if(f[c]>18)break;for(const d of[1,-1,N,-N])if(G.g[c+d]===1&&f[c+d]<0){f[c+d]=f[c]+1;q.push(c+d)}}}
/* Når det er helten, der går, fylder en ting det, man ser, og ikke hele felter. For fjenderne gælder felterne.
   OMRIDS er målt på figurerne i knæ- til brysthøjde, ved størrelse 1: [halv kerne på langs, halv kerne på tværs, afrunding, skævhed på langs, på tværs, mindste størrelse: er den mindre, er den så lav, at man går hen over den]. En rund ting har ingen kerne.
   Tingen drejes og vokser med sin egen r og s. 0 er planter og smårester, man går igennem. ben er kun de to ben. Det, der ikke står her, fylder stadig hele felter */
const OMRIDS={graes:0,blomst:0,busk:0,Q_busk:0,Q_vifte:0,siv:0,bregne:0,svamp:0,candles:0,bones:0,rubble:0,saek:0,
  lygte:[0,0,.1],lygtepael:[0,0,.1],fane:[0,0,.1],torch:[0,0,.1],palme:[0,0,.13],post:[0,0,.18],
  trae:[0,0,.2,.08,-.06],trae2:[0,0,.2,-.04,.08],loevtrae:[0,0,.2],loevtrae2:[0,0,.2],gran:[0,0,.24],pil:[0,0,.2],stub:[0,0,.27],rodbue:{ben:1.14,r:.2},
  sten:[.15,0,.34],sten2:[.04,0,.27,0,0,1.3],Q_drive:[.15,0,.3],Q_krystal:[0,.06,.38],krystal_l:[0,0,.48],krystal_b:[0,0,.5],krystal_r:[0,0,.46,.06,0],
  brazier:[0,0,.22],baalsted:[0,0,.46],krukke:[0,0,.2],urn:[0,0,.18],toende:[0,0,.32],kasse:[.1,0,.26],braende:[.14,0,.38],anvil:[.05,0,.22],gryde:[0,0,.4],book:[0,0,.18],chest:[.12,0,.23],
  grav:[.15,0,.1],kors:[.17,0,.11],pillar:[0,0,.28],solsoejle:[0,0,.38],obelisk:[0,0,.42],statue:[.1,0,.28,-.05,.16],sokkel:[0,0,.42],kolos:[0,.08,.74],tomb:[.55,0,.48],alter:[.52,0,.43],klokke:[0,0,1],
  bench:[.52,0,.17],bord:[.93,0,.42],reol:[.27,0,.21],tavle:[.82,0,.08],urtestativ:[.73,0,.09],ravnstativ:[1.04,0,.09],harpe:[.3,0,.09],rpose_tom:[.14,0,.08],Q_ringkort:[.2,0,.12],lid:[.1,0,.23],maalskive:[0,0,.34],lykkehjul:[.6,0,.28],terning:[0,0,.52],
  telt:[.18,.32,.64,0,.12],laerred:[.2,.5,.74],baad:[0,.9,.42],vogn:[.08,.68,.7,0,.27],broend:[.05,0,.54],klokkestol:[.6,0,.48],byggeplads:[.4,.06,.6,.14,.12],mast:[0,0,.29],mastfod:[0,0,.32],Q_spant:[0,0,.6],
  bod:[.6,.06,.82,0,.09],bod_b:[.6,.06,.82,0,.09],bod_tom:[.6,.06,.82,0,.08],porttaarn:[.2,.2,.56],hus_a:[1.35,.88,.7],hus_b:[1.02,.84,.58]};
const RUNDT={flere:.42,ene:.3,naer:1.25,ukendt:1.3,stor:1.05,hus:1.75,luft:.75,smal:.62};   // luft: så meget plads skal der være mellem en ting på et åbent felt og den næste. smal: ting på den størrelse skal også have pladsen i en dungeon. flere og ene: felter uden en kendt ting. naer: så tæt på en ting er et spærret felt tingens. ukendt: så tæt på noget, der ikke står i OMRIDS, er feltet stadig helt. stor og hus: langs ting på den størrelse glider man, og et hus stopper helt
const KRUKKE=.24;   // krukker, kasser og tønder, der kan slås i stykker
let rundC=null;
/* cirklen, man rører, når man står i x, y: den ligger på det sted i kernen, der er nærmest. Er man helt inde i kernen, vender den mod den korteste vej ud */
function roer(o,x,y){const dx=x-o.x,dy=y-o.y,u=dx*o.c-dy*o.s,v=dx*o.s+dy*o.c,p=clamp(u,-o.a,o.a),q=clamp(v,-o.b,o.b),ud=(p,q,r)=>({x:o.x+p*o.c+q*o.s,y:o.y-p*o.s+q*o.c,r,stor:o.stor});
  if(p!==u||q!==v||!o.a&&!o.b)return ud(p,q,o.r);const i=o.a-Math.abs(u),j=o.b-Math.abs(v);return i<j?ud(u-(u<0?-.02:.02),v,o.r+i+.02):ud(u,v-(v<0?-.02:.02),o.r+j+.02)}
/* tingene, som helten går uden om, og de spærrede felter, helten alligevel må gå ind på: Map fra felt til {r, x, y}. r er 0, når det er tingene selv og ikke feltet, der stopper */
function runde(){const g=G.g,P=G.props||[];if(rundC&&rundC.g===g&&rundC.n===P.length)return rundC.m;const m=new Map(),set=new Set(),ting=new Map(),ved=new Map(),laeg=(M,x,y,R,o)=>{for(let j=Math.floor(y-R);j<=y+R;j++)for(let i=Math.floor(x-R);i<=x+R;i++){const k=j*N+i;let L=M.get(k);if(!L)M.set(k,L=[]);L.push(o)}};
  const fast=new Set();for(const o of(G.omg&&G.omg.vaelt)||[])for(const[i,j]of o.celler||[])fast.add(j*N+i);   // søjler, der kan væltes, står ikke i props
  const faste=[],plads=(p,l)=>{for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++)if((i||j)&&at(p.x+i,p.y+j)!==1||!i&&!j&&!at(p.x,p.y))return false;return faste.every(o=>Math.hypot(o.x-p.x,o.y-p.y)>o.l+l+RUNDT.luft)};
  for(const p of P.slice().sort((a,b)=>(at(b.x,b.y)===2)-(at(a.x,a.y)===2))){const paa=at(p.x,p.y)===2,F0=OMRIDS[p.m],F=F0&&F0[5]&&(p.s||1)<F0[5]*(paa?1:1.25)?0:F0,ved2=paa||[.5,-.5,0].some(i=>[.5,-.5,0].some(j=>at(p.x+i,p.y+j)===2));if(p.h&&p.h<-1||at(p.x,p.y)!==1&&!paa)continue;
    if(!paa&&F){if(F.ben||!plads(p,(Math.max(F[0],F[1])+F[2])*(p.s||1)))continue}else if(!ved2)continue;   // en ting på et åbent felt må aldrig kunne spærre en gang
    const trang=F&&!G.land&&!G.safe&&(F.ben||(Math.max(F[0],F[1])+F[2])*(p.s||1)>RUNDT.smal)&&!plads(p,(F.ben||Math.max(F[0],F[1])+F[2])*(p.s||1));   // i en smal gang fylder de store ting kun deres felter
    if(F===undefined||trang){laeg(ved,p.x,p.y,RUNDT.ukendt,{x:p.x,y:p.y,ukendt:1});continue}if(!F){laeg(ved,p.x,p.y,1,{x:p.x,y:p.y,plante:1});continue}
    const s=typeof p.s==='number'?p.s:1,r=p.r||0,c=Math.cos(r),n=Math.sin(r),ny=(u,v,a,b,q)=>{const o={x:p.x+(u*c+v*n)*s,y:p.y+(-u*n+v*c)*s,a:a*s,b:b*s,r:q*s,c,s:n};o.l=Math.max(o.a,o.b)+o.r;o.stor=o.l>RUNDT.hus?2:o.l>RUNDT.stor?1:0;faste.push(o);laeg(ting,o.x,o.y,o.l+.35,o);laeg(ved,o.x,o.y,o.l+RUNDT.naer,o)};
    if(F.ben){ny(F.ben,0,0,0,F.r);ny(-F.ben,0,0,0,F.r)}else ny(F[3]||0,F[4]||0,F[0],F[1],F[2])}
  const luge=(G.gates||[]).filter(q=>q.ned);
  for(let k=N;k<N*N-N;k++){if(g[k]!==2||set.has(k))continue;const L=[k];set.add(k);for(let i=0;i<L.length;i++)for(const d of[1,-1,N,-N])if(g[L[i]+d]===2&&!set.has(L[i]+d)){set.add(L[i]+d);L.push(L[i]+d)}
    for(const c of L){const x=c%N+.5,y=(c/N|0)+.5,V=ved.get(c)||[],ene=()=>{if(L.length<5)m.set(c,{x,y,r:L.length>1?RUNDT.flere:RUNDT.ene})};
      if(fast.has(c)||luge.some(q=>Math.hypot(q.x-x,q.y-y)<2.6)||V.some(o=>o.ukendt&&Math.hypot(o.x-x,o.y-y)<RUNDT.ukendt)){ene();continue}
      const T=V.some(o=>{if(o.plante||o.ukendt)return false;const q=roer(o,x,y);return Math.hypot(q.x-x,q.y-y)-q.r<RUNDT.naer});
      if(T){if(L.length<10||[1,-1,N,-N,N+1,N-1,-N+1,-N-1].some(d=>g[c+d]===1))m.set(c,{x,y,r:0})}else if(V.some(o=>o.plante&&Math.hypot(o.x-x,o.y-y)<1))m.set(c,{x,y,r:0});else ene()}}
  rundC={g,n:P.length,m,ting};return m}
const fri=(x,y)=>{const v=at(x,y);return v===1||v===2&&runde().has((y|0)*N+(x|0))||(v===4||v===0)&&G.land&&soppe(x,y)},fri4=(x,y,r=.28)=>fri(x-r,y-r)&&fri(x+r,y-r)&&fri(x-r,y+r)&&fri(x+r,y+r);
/* den ting, helten står inde i lige nu, om nogen */
function rundVed(x,y){let b=null,bd=0;const R_=runde();for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const X=x+i|0,Y=y+j|0;if(at(X,Y)!==2)continue;const c=R_.get(Y*N+X);if(!c||!c.r)continue;const q=c.r+.28-Math.hypot(x-c.x,y-c.y);if(q>bd+.001){bd=q;b=c}}
  for(const o of rundC.ting.get((y|0)*N+(x|0))||[]){const c=roer(o,x,y),q=c.r+.28-Math.hypot(x-c.x,y-c.y);if(q>bd+.001){bd=q;b=c}}
  for(const o of G.pots||[]){if(o.gone)continue;const dx=x-o.x,dy=y-o.y;if(Math.abs(dx)>.5||Math.abs(dy)>.5)continue;const q=KRUKKE+.28-Math.hypot(dx,dy);if(q>bd+.001){bd=q;b={x:o.x,y:o.y,r:KRUKKE,o}}}return b}
function udAf(p){for(let n=0;n<3;n++){const c=rundVed(p.x,p.y);if(!c)return true;let dx=p.x-c.x,dy=p.y-c.y,d=Math.hypot(dx,dy);if(d<.01){dx=1;dy=0;d=1}const R_=c.r+.281,x=c.x+dx/d*R_,y=c.y+dy/d*R_;if(!fri4(x,y))return false;p.x=x;p.y=y}return !rundVed(p.x,p.y)}
/* rundt om en ting uden at miste farten: hen ad kanten til den side, der er tættest på, og ved den, indtil man er fri */
function rundtOm(p,dx,dy,w){const c=rundVed(p.x+dx,p.y+dy);if(!c){if(p.om&&(p.om.t-=w)<0)p.om=null;return false}
  const x=p.x,y=p.y,nx=x-c.x,ny=y-c.y,d=Math.hypot(nx,ny)||1,q=(nx*dy-ny*dx)/d/w,s0=p.om?p.om.s:q>=0?1:-1;
  if(c.stor){const s=p.om&&Math.abs(q)<.5?p.om.s:q>=0?1:-1,l=w*s*Math.max(Math.min(1,Math.abs(q)*1.25),c.stor>1?0:.55);if(Math.abs(q)<.3&&c.stor>1)return true;   // en klippe eller et telt glider man roligt rundt om, og et hus er som en mur
    for(const v of[l,-l]){p.x=x-ny/d*v;p.y=y+nx/d*v;if(fri4(p.x,p.y)&&udAf(p)&&Math.hypot(p.x-x,p.y-y)>w*.1){p.om={s:Math.sign(v),t:.5,n:0};return true}if(Math.abs(q)>.5||p.om&&p.om.n>1)break}p.x=x;p.y=y;return false}
  const skift=p.om?p.om.n:0,knus=c.o&&c.o.k!=='krudt'&&c.o.k!=='gift';for(const s of skift>1||knus&&p.om?[s0]:[s0,-s0]){p.x=x-ny/d*s*w;p.y=y+nx/d*s*w;if(fri4(p.x,p.y)&&udAf(p)&&Math.hypot(p.x-x,p.y-y)>w*.4){p.om={s,t:.5,n:skift+(p.om&&s!==s0?1:0)};return true}}p.x=x;p.y=y;
  if(knus&&!c.o.gone)smash(c.o); // ingen vej udenom: løb lige igennem krukken
  return false}
/* Helten glider langs mure og rundt om hjørner i stedet for at gå i stå */
function glide(p,dx,dy){
  const x=p.x,y=p.y,w=Math.hypot(dx,dy);if(w>.11){const n=Math.ceil(w/.1);for(let i=0;i<n;i++)glide(p,dx/n,dy/n);return} // korte skridt, så det også passer ved få billeder i sekundet
  if(w>1e-6&&rundtOm(p,dx,dy,w))return;
  step(p,dx,dy,.28);
  const l=w-Math.hypot(p.x-x,p.y-y);if(l<w*.2||w<1e-6)return;
  const ux=dx/w,uy=dy/w,gx=p.x!==x,gy=p.y!==y;
  if(gx!==gy&&Math.abs(gx?ux:uy)>.38){step(p,gx?Math.sign(ux)*l*.8:0,gy?Math.sign(uy)*l*.8:0,.28);return}
  const ax=Math.abs(ux)>Math.abs(uy);for(let q=.12;q<=BAL.loeb.hjoerne;q+=.12)for(const s of[1,-1]){const a=ax?p.x+Math.sign(ux)*.2:p.x+s*q,b=ax?p.y+s*q:p.y+Math.sign(uy)*.2;if(fri4(a,b)){step(p,ax?0:s*Math.min(q,l),ax?s*Math.min(q,l):0,.28);return}}
}
function step(o,dx,dy,r,fly){let x0=o.x,y0=o.y;const helt=o===G.p,ok=helt?(x,y)=>fri4(x,y,r):fly?(x,y)=>at(x,y)!==3&&x>0&&y>0&&x<N&&y<N:(x,y)=>open(x-r,y-r)&&open(x+r,y-r)&&open(x-r,y+r)&&open(x+r,y+r);if(!fly&&!ok(o.x,o.y)){free(o,r);x0=o.x;y0=o.y}if(ok(o.x+dx,o.y))o.x+=dx;if(ok(o.x,o.y+dy))o.y+=dy;if(helt&&!udAf(o)&&!rundVed(x0,y0)){o.x=x0;o.y=y0}}
/* sidder nogen fast i en mur eller i vandet, flyttes de blidt ud på nærmeste frie felt */
function free(o,r,q=3){let b=null,bd=1e9;for(let j=-q;j<=q;j++)for(let i=-q;i<=q;i++)if(open(o.x+i,o.y+j)){const cx=(o.x+i|0)+.5,cy=(o.y+j|0)+.5,x=clamp(o.x,cx-.5+r+.01,cx+.5-r-.01),y=clamp(o.y,cy-.5+r+.01,cy+.5-r-.01),d=Math.hypot(x-o.x,y-o.y);if(d<bd){bd=d;b=[x,y]}}if(b){o.x=b[0];o.y=b[1]}else if(q<40)free(o,r,q*4)}

/* ---------- Kamp ---------- */
const say=(o,t,c='#fff',s=17,z=1.9,sub)=>{if(G.txt.length<40)G.txt.push({x:o.x+rnd(-.15,.15),y:o.y,z,t,c,s,sub,l:1,m:1})};
function burst(o,n,c,v=2,z=40){if(typeof letGfx==='function'&&letGfx())n=Math.ceil(n*.6);for(let i=0;i<n&&G.fx.length<320;i++){const a=R()*TAU,s=rnd(.3,1)*v;G.fx.push({x:o.x,y:o.y,z:z+rnd(-10,14),vx:Math.cos(a)*s,vy:Math.sin(a)*s,vz:rnd(20,150),l:rnd(.3,.8),c:Array.isArray(c)?pick(c):c,s:rnd(2,4.5)})}}
const ring=(x,y,r,c3,lc,t=1,m=.4)=>G.fx.push({ring:1,x,y,l:m,m,r,c3,lc,t});
const comboBonus=()=>Math.min(BAL.combo.max,G.combo.n*BAL.combo.per)*(1+S.combo/100);
const proc={};const every=(k,s)=>{if(G.t-(proc[k]||-9)<s)return false;proc[k]=G.t;return true};
const traet=e=>1+clamp(((e.ejer||e).kamp||0)-BAL.traet.efter,0,BAL.traet.max/BAL.traet.pr)*BAL.traet.pr;   // en kæmpes dele bliver trætte sammen med den
HOOK.push((t,d)=>{const b=G.boss;if(t!=='tick'||!b||!b.awake||b.hp<=0||b.uroer>0)return;const f=b.kamp||0;b.kamp=f+d;if(f<BAL.traet.efter&&b.kamp>=BAL.traet.efter)say(b,'Udmattet!','#ffd75e',24,3.4)});
function hitFoe(e,mul,fx=0,fy=0,o={}){
  if(e.hp<=0||e.born>0||e.friend)return 0;const p=G.p,cr=!o.ally&&!o.dot&&R()*100<S.crit;let d=S.dmg*mul*rnd(...BAL.spread)*(cr?S.cdm/100:1)*(o.ally?1:1+comboBonus())*(e.boss?(e.stag>0?BAL.vakl.aaben:1)*traet(e):1);d=Math.max(1,d);
  e.hp-=d;G.dealt=(G.dealt||0)+d;e.awake=true;e.seenT=G.t;
  if(!o.dot){e.hurt=.12;const wt=(o.w??1)*(cr?1.4:1),w=(e.boss?.06:e.T.heavy?.35:1)*clamp(.3+wt*.45,.3,1.6);if(e.hp<=0){e.kx=fx*9*w;e.ky=fy*9*w}else if(!(e.steady>0)||wt>1.5){e.kx=fx*7*w;e.ky=fy*7*w}rock(e,wt);
    if(!o.ally){G.combo.n++;G.combo.t=BAL.combo.t;charge(BAL.ult.slag);if(G.combo.n>G.combo.best)G.combo.best=G.combo.n;ev('comboHit',G.combo.n);if(G.combo.n%50===0)SFX.combo()}
    skadeTal(e,d,{cr,ul:!!(!o.ally&&(o.art&&o.art.u||typeof artNu!=='undefined'&&artNu&&artNu.u)),ally:!!o.ally,w:o.w??1});burst(e,cr?9:4,e.T.gore,cr?3:2,55);if(!o.ally){const a=Math.atan2(p.y-e.y,p.x-e.x),m=cr?.22:.15;G.fx.push({stjerne:1,x:e.x+Math.cos(a)*e.T.r*.6,y:e.y+Math.sin(a)*e.T.r*.6,z:e.T.heavy||e.boss?1.35:1,l:m,m,s:cr?1.5:.85,a:G.t*37%3,c3:cr?[1,.78,.45]:C.fxc})}SFX.hit(cr,typeof ROESTER==='undefined'?0:ROESTER[e.k]);e.frz=wt>1.5||cr?.09:.045;if(cr)shake=Math.max(shake,5);
    const b=(o.ally?0:S.burn/100)+(o.burn||0);if(b){e.burn=3;e.burnD=Math.max(e.burnD*.7,d*b/1.5)}
    if(o.slow)e.slow=Math.max(e.slow,e.boss?o.slow*.4:o.slow);if(o.stun&&!e.boss){e.stun=Math.max(e.stun,o.stun*(e.el||e.T.heavy?.5:1));e.wind=0;e.tele=0}
    if(!o.ally){if(S.leech)sug(Math.min(d*S.leech/100,S.hp*.05));
      if(S.pw.has('freeze'))e.slow=Math.max(e.slow,1.2);
      if(cr&&S.pw.has('nova')&&R()<.35&&every('nova',.8)){ring(e.x,e.y,2.4,[.5,.2,1],0x8a4dff,6,.45);for(const q of G.foes)if(q!==e&&dist(q,e)<2.4)hitFoe(q,.8,0,0,{ally:1})}
      if(S.pw.has('chain')&&!o.chain&&R()<.18&&every('chain',.4))chain(e,3,.7,[.3,.7,1]);
      if(S.pw.has('execute')&&!e.boss&&e.hp>0&&e.hp<e.max*.15){e.hp=0;say(e,'Henrettet','#ff6a6a',16,2.2)}}
    if(e.mods&&e.mods.includes('lyn')&&every('lyn'+e.seed,1.6))for(let i=0;i<5;i++)shoot(e,i/5*TAU+R(),4,e.dmg*.5,{c:'#9ad0ff'})}
  if(!o.dot&&window.slagRamt)slagRamt(e,d,cr,(o.w??1)*(cr?1.4:1),fx,fy,o);if(e.hp<=0)slay(e);return d;
}
function chain(from,n,mul,c,o={}){let a=from,done=new Set([from]);for(let i=0;i<n;i++){let b=null,bd=4.2;for(const q of G.foes)if(q.hp>0&&!done.has(q)&&q.born<=0){const d=dist(q,a);if(d<bd&&los(a,q)){bd=d;b=q}}if(!b)break;done.add(b);G.fx.push({bolt:1,x:a.x,y:a.y,x2:b.x,y2:b.y,l:.22,sd:R()*99,c3:c,lc:0x4aa8ff});hitFoe(b,mul,0,0,{chain:1,...o});a=b}}
// livsdræn: på høje niveauer er der kun så meget at hente i sekundet (BAL.sug), ellers kan helten stå i en flok uden at dø. Et helt sekund kan spares op
function sug(v){const B=BAL.sug,p=G.p;if(H.lvl>B.fra){const m=S.hp*(B.top+Math.max(0,B.ved-H.lvl)*B.trin)*gradSug();p.sugL=p.sugL>=0&&G.t>=p.sugT?Math.min(m,p.sugL+m*(G.t-p.sugT)):m;p.sugT=G.t;v=Math.min(v,p.sugL);p.sugL-=v}heal(v)}
function heal(v){const p=G.p;if(!p.dead)p.hp=Math.min(S.hp,p.hp+v)}
function drop(o,it){let x=o.x+rnd(-.7,.7),y=o.y+rnd(-.7,.7);if(!open(x,y)||at(o.x,o.y)===1&&!walkable(o,{x,y})){x=o.x;y=o.y}if(!open(x,y)){let b=G.p,bd=1e9;for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++)if(open(o.x+i,o.y+j)&&i*i+j*j<bd){bd=i*i+j*j;b={x:(o.x+i|0)+.5,y:(o.y+j|0)+.5}}x=b.x;y=b.y}
  const l={x,y,z:30,vz:130,t:0,...it};if(o===G.p)l.vil=1;   // en gave til helten selv samles altid op (opsaml.js)
  if(l.item){if(!G.safe)fundOp(l.item);l.q=l.item.k==='gem'?isRune(l.item)?2:1:l.item.q;l.c=l.item.k==='gem'?stenC(l.item):QC[l.item.q];if(l.q===4)SFX.legende();else if(l.q>=2)SFX.rare(l.q)}G.loot.push(l)}
function slay(e){
  if(e.gone)return;e.gone=1;const lv=e.lv||G.lv,T=e.T,test=G.area==='bane'||!!H.laan;if(!test)H.kills++;e.dead=.001;e.wind=0;G.corpses.push(e);if(G.corpses.length>16)G.corpses.shift();
  SFX.kill(T.heavy||e.boss);burst(e,18,T.gore,3.4,50);shake=Math.max(shake,T.heavy?9:4);if(T.heavy||e.el)bite(.05);charge(e.el&&e.el!==2?BAL.ult.el:BAL.ult.drab);
  if(!/skel|archer|wraith/.test(e.k)){G.marks.push({x:e.x,y:e.y,r:rnd(.35,.6)*(e.boss?1.9:T.heavy?1.4:1),a:R()*TAU});if(G.marks.length>60)G.marks.shift()}
  const intet=e.genrejst||e.spejl||e.hjaelp||e.selv;if(!intet)gain(T.xp*(e.el?BAL.champ.xp:T.heavy||e.boss?1:BAL.flok.xp*(window.flokXp?flokXp():1))*XPM(lv)*(e.el===2?.5:e.el===3?1.7:1)*clamp(1-(H.lvl-lv+(G.F.op||0)-1)*BAL.xpDrop.per,BAL.xpDrop.min,BAL.xpDrop.max)*(1+Math.min(BAL.combo.xpMax,G.combo.n*BAL.combo.xp)));if(S.kill){heal(S.kill);G.p.mp=Math.min(S.mp,G.p.mp+S.kill)}
  if(S.pw.has('boom')&&every('boom',.15)){ring(e.x,e.y,2,[1,.4,.1],0xff6a20,1,.35);SFX.boom();for(const q of G.foes)if(q!==e&&q.hp>0&&dist(q,e)<2)hitFoe(q,.9,0,0,{ally:1})}
  if(e.mods&&e.mods.includes('ild'))G.zones.push({x:e.x,y:e.y,r:1.7,l:3.5,m:3.5,dmg:e.dmg*.35,tick:0,c:[1,.4,.1],fire:7,d:5});if(e.k==='golem')G.zones.push({x:e.x,y:e.y,r:1.5,l:3,m:3,dmg:e.dmg*.3,tick:0,c:[1,.3,.05],fire:5,d:5});
  if(test){if(G.klip)ev('kill',e);if(e.boss){G.boss=null;shake=22;SFX.boom();music('kloster')}return}
  ev('kill',e);
  if(e.boss){
    G.boss=null;G.won=true;shake=22;SFX.boom();for(const o of G.foes)if(o!==e&&o.hp>0){o.hp=0;slay(o)}G.shots=[];G.zones=G.zones.filter(z=>z.own);
    const first=!H.boss[e.k];H.boss[e.k]=(H.boss[e.k]||0)+1;spill(e,'boss',lv,{first,from:e.k});
    const ny={boss:'glod',demon:'hjerte',stemme:'kyst',ysra:'vidde'}[e.k];if(ny&&!H.open[ny])H.open[ny]=1;if(first){H.sp++;say(G.p,'+1 evnepoint','#c79bff',20,2.6)}G.exit={x:e.x,y:e.y,win:1,wait:3};if(!open(e.x,e.y)){const r=G.rooms[G.rooms.length-1];G.exit.x=r.cx+.5;G.exit.y=r.cy+.5}
    toast(T.n+' er faldet','','#ffd75e');music('win');ev('boss',e);persist();return}
  if(!intet)spill(e,e.sjael?'sjaelden':e.el===3?'anfoerer':e.el===2?'flokudv':e.el?'udvalgt':T.heavy?'tung':'fjende',lv,{first:e.sjael&&hem().sjael[e.sjael]===1});
}
function gain(n){if(G.area==='bane'||H.laan)return;if(window.xpBonus)n*=xpBonus();if(G.buffs)for(const b of G.buffs)if(b.k==='guld')n*=1.3;H.xp+=n;let up=0;while(H.lvl<nivTop()&&H.xp>=KRAV(H.lvl)){H.xp-=KRAV(H.lvl);H.lvl++;H.sp++;H.ap+=3;up++}if(up){const d0=S.dmg,h0=S.hp;autoFordel();calc();ev('level');niveauOp('Niveau '+H.lvl,H.selv?`+${up} evnepoint, +${up*3} egenskabspoint`:`+${up} evnepoint, +${Math.max(1,Math.round(S.dmg-d0))} skade, +${Math.max(1,Math.round(S.hp-h0))} liv`)}if(H.lvl>=MEST.top)mestOp();else if(H.lvl>=nivTop())H.xp=Math.min(H.xp,KRAV(H.lvl)-1)}   // uden købet venter det næste niveau lige på den anden side (koeb.js)
/* flere slag i samme øjeblik (en vifte af kugler tæt på, streger, der krydser hinanden) er ét slag for den, der bliver ramt: det største tæller helt, resten kun lidt, og tilsammen går de aldrig over loftet */
function samtidig(p,d,loft){let b=p.byge;if(!b||G.t-b.t>BAL.byge.t||G.t<b.t)b=p.byge={t:G.t,m:0,sum:0};const v=Math.min(Math.round(Math.max(0,d-b.m)+Math.min(d,b.m)*BAL.byge.del),Math.max(0,loft-b.sum));b.m=Math.max(b.m,d);b.sum+=v;return v}
function hurt(d,from,src='slag'){
  const p=G.p;if(p.dead||p.dash>0||p.ulT>0||G.mode!=='play')return;if(p.guard>0&&src!=='gulv'){d=parry(d,from);if(!d)return}if(G.god){say(p,'0','#8f98a8',15);return}if(from&&R()*100<S.dodge){say(p,'Undveg','#bfe6ff',15);return}
  d=Math.max(1,Math.round(d*rnd(...BAL.spread)*(1-S.red)*(1-(S.skaan||0)/100)*(C.tough||1)));d=samtidig(p,d,Math.ceil(S.hp*(window.slagLoft?slagLoft():BAL.slagloft)));p.hp-=d;p.hurt=.18;charge(BAL.ult.ramt);ev('hurt');shake=Math.max(shake,d>S.hp*.15?9:5);say(p,fmt(d),'#ff6b6b',19,1.9);burst(p,5,'#b0202c');SFX.hurt();G.combo.t=Math.min(G.combo.t,2);
  if(from&&S.thorn&&from.hp>0&&dist(from,p)<2.5)hitFoe(from,S.thorn/100,0,0,{ally:1});
  if(p.hp<=0&&p.form){formFald(p);return}
  if(p.hp<=0){if(S.pw.has('phoenix')&&!G.phoenix){G.phoenix=1;p.hp=S.hp*.5;ring(p.x,p.y,4,[.2,.9,1],0x4aa8ff,1,.6);for(const e of G.foes)if(dist(e,p)<4)hitFoe(e,2,0,0,{ally:1,stun:1.5});toast('','Druknet ansigt giver dig livet tilbage','#7fe0ff');return}p.hp=0;p.dead=.01;SFX.die();toast('');H.deaths++;ev('die')}
}
function target(range){let b=null,bd=range;for(const e of G.foes){if(e.hp<=0||e.born>0||e.friend||e.falden>0||e.usyn>0)continue;const d=dist(e,G.p)-e.T.r;if(d<bd&&los(G.p,e)){bd=d;b=e}}return b}
/* Den, et slag eller en evne går efter, når spilleren ikke selv trækker. Først den, styrepinden peger mod, og står flere tæt, den farligste af dem. Tallene står i BAL.sigte.
   Alt, der sker af sig selv (parade, runer, falken), bruger stadig target(), den nærmeste */
const fare=e=>{const s=BAL.sigte,r=e.T.rolle;return Math.min(s.loft,(e.wind>0?s.slaar:0)+(r==='maner'||r==='sang'||e.mods&&e.mods.includes('helende')?s.hjaelper:0)+(e.T.range?s.skytte:0)+(r==='byld'?s.brag:0)+(e.boss?s.boss:e.el?s.udvalgt:0))};
function pegerMod(){const p=G.p;if(mouse.on){const[x,y]=GFX.pick(mouse.x,mouse.y);return Math.atan2(y-p.y,x-p.x)}return p.mdir}
function sigteMaal(range,yderst=range){
  const p=G.p,s=BAL.sigte,m=pegerMod(),v=m??p.a,vend=m==null?s.staar:s.vend,L=[];let n=99;
  for(const e of G.foes){if(e.hp<=0||e.born>0||e.friend||e.falden>0||e.usyn>0)continue;const d=dist(e,p)-e.T.r;if(d<yderst&&los(p,e)){L.push([e,d]);n=Math.min(n,d)}}
  if(n>=range)range=yderst;                                          // ingen er tæt nok på til, at evnen når: så den bedste længere ude
  let b=null,bd=1e9;for(const[e,d]of L){if(d>=range)continue;let w=Math.abs(Math.atan2(e.y-p.y,e.x-p.x)-v)%TAU;if(w>Math.PI)w=TAU-w;
    const q=d+vend*Math.min(1,w/1.57)+(e.awake||e.passive?0:s.sover)-(d<n+s.taet?fare(e):0)-(e===p.maal&&G.t-p.maalT<s.husk?s.holde:0);if(q<bd){bd=q;b=e}}
  if(b){p.maal=b;p.maalT=G.t}return b}
/* hvor langt en evne når, så den ikke går efter en, den ikke kan ramme. En vifte af pile eller dolke spreder sig og rammer kun fuldt tæt på */
const evneNaar=k=>k.naar?k.naar:k.use==='leap'?k.range:k.kast?9:k.use==='cone'?k.bane?k.bane*1.15+1:k.skjold?8:k.r:k.use==='charge'?6:k.revne?k.revne*1.2+1:k.use==='proj'&&k.cnt>1&&!k.aoe&&!k.alle&&!k.soeger?BAL.sigte.vifte:9;
function shoot(o,a,v,d,x={}){G.shots.push({x:o.x,y:o.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:x.l||3.2,d,af:o,c:x.c,s:x.s||1,...x})}
const aim=e=>{if(e)G.p.a=Math.atan2(e.y-G.p.y,e.x-G.p.x)};
/* Et tryk, der ikke kan blive til noget, siger hvorfor: knappen blinker (nej står i ui.js), og der står et par ord over helten. Holdes knappen nede, kommer det kun af og til, men et nyt tryk blinker altid */
let lowT=0,nej=()=>{};const afvis=(k,ord,f,mana)=>{const ny=G.t-lowT>.8||G.t<lowT;if(ny){lowT=G.t;say(G.p,ord,f,16)}if(k&&(ny||G.p.tryk))nej(k,mana)},
  plads3=id=>{const i=H.slots.indexOf(id);return i<0?'':'s'+i},low=id=>afvis(plads3(id),'Mangler mana','#9db8ff',1),ingen=k=>afvis(k,'Ingen fjender nær','#c9b0ff');
function attack(){
  const p=G.p,A=C.atk;if(p.cd>0||p.spin>0||p.dash>0||p.guard>0||p.ulT>0||p.dead)return false;const e=sigteMaal(A.ranged?8:2.6);aim(e||nearPot(A.ranged?6:2.3));
  // tre slag i træk, og det tredje er tungt
  p.ch=G.t-p.chT<BAL.slagTid?(p.ch+1)%BAL.slag.length:0;const c=BAL.slag[p.ch];p.cd=p.cdm=A.t*c.t/(1+S.as/100);p.chT=G.t+p.cdm;p.atk=p.cdm;p.n++;p.swing=!A.ranged;p.big=c.big;p.hitDone=0;if(A.ranged)p.cast=p.cdm*.8;SFX.swing(A.ranged,c.big);
  // et lille skridt frem mod fjenden, så slaget når
  if(e&&!A.ranged){const gap=dist(e,p)-e.T.r-A.reach*.62,away=p.mdir!=null&&Math.cos(p.mdir-p.a)<.5;if(gap>0&&!away)p.lg={v:Math.min(gap,.9)/.06,t:.06}}return true;
}
/* evnen, som den virker lige nu: grundevnen med heltens valg lagt oven i */
const valgt=k=>k&&k.valg&&(H.sk[k.id]||0)>=VALGRANG&&k.valg[(H.mod||{})[k.id]]||null;
let SK=id=>{const k=C.sk.find(s=>s.id===id),v=valgt(k);return v?{...k,...v.m}:k};
const mulOf=k=>k.mul*(1+.16*(rank(k.id)-1))*(G.p&&G.p.stor||1);
/* Evner, man selv kan sigte med: træk i knappen. sigt er {a: retning, f: hvor langt, 0 til 1}. Uden sigt vælger evnen selv den nærmeste */
const canAim=k=>!!k&&(!!k.sigt||k.use==='proj'&&!k.alle||/^(leap|charge|cone|rain)$/.test(k.use)||k.use==='zone'&&!!k.at||!!k.revne||!!k.kast&&!k.jagt);
const aimLen=k=>k.range||(k.kast?k.kast:k.use==='cone'?k.r:k.use==='charge'?5:k.use==='proj'?7:6);
/* hvor evnen lander. Et spring stopper før en mur og ender altid på fast grund */
function aimAt(k,g){const p=G.p,c=Math.cos(g.a),s=Math.sin(g.a),R0=aimLen(k)*(k.use==='leap'?Math.max(.3,g.f):k.use==='rain'||k.use==='krystal'||k.at?Math.max(.15,g.f):1);let x=p.x,y=p.y;
  for(let d=.2;d<=R0;d+=.2){const u=p.x+c*d,v=p.y+s*d;if(at(u,v)===3||u<1||v<1||u>N-1||v>N-1)break;if(k.use!=='leap'||fits4(u,v)){x=u;y=v}}return{x,y,hp:0,T:{r:0},pt:1}}
const fits4=(a,b)=>open(a-.28,b-.28)&&open(a+.28,b-.28)&&open(a-.28,b+.28)&&open(a+.28,b+.28);
function useSkill(id,sigt){
  const p=G.p,k=id&&SK(id);if(!k||!k.use||p.dead||G.safe)return true;if((p.cds[id]||0)>0||p.dash>0||p.guard>0||p.ulT>0||p.spin>0&&k.use!=='buff')return false;const r=rank(id);if(!r)return true;const cost=G.free||p.gratis>G.t?0:k.cost;if(p.mp<cost){low(id);return true}
  const c=k.c||C.fxc,lc=k.c?new THREE.Color(...k.c.map(v=>Math.min(1,v))).getHex():C.lc,m=mulOf(k),man=sigt&&canAim(k),e=man?aimAt(k,sigt):sigteMaal(evneNaar(k),k.use==='leap'?k.range:9),st={slow:k.slow,stun:k.stun,burn:k.burn,w:BAL.weight[k.use]};
  if(k.use==='leap'&&!e){ingen(plads3(id));return true}
  if(man)p.a=sigt.a;p.mp-=cost;p.cds[id]=Math.max(G.free?0:k.cdMin||0,(G.free?.4:k.cd)*(1-S.cdr/100));p.cdMax=p.cdMax||{};p.cdMax[id]=p.cds[id];
  if(saer(p,k,m,e,st,c,lc,man,r));
  else if(k.use==='spin'){if(k.kast)vortex(p,k,m,e);else{p.spin=k.dur;p.spinR=k.r;p.spinM=m;p.spinK=k;p.spinN=p.spinX=0;p.tick=0}SFX.spin()}
  else if(k.use==='proj'){if(!man)aim(e);const n=k.cnt+Math.floor((r-1)/2)+(S.pw.has('extra')?1:0);fan(p,p.a,n,k,m,{cc:c,lc,st,klynge:k.klynge});p.cast=.25;SFX.bolt()}
  else if(k.use==='nova'){p.cast=.3;if(S.pw.has('novatraek'))st.burn=.6;if(k.bolger)waves(p,k,m,st);else{ring(p.x,p.y,k.r,c,lc,6,.5);SFX.boom();shake=Math.max(shake,k.r>3.5?12:6);crush(p.x,p.y,k.r);for(const q of G.foes){const d=dist(q,p);if(d<k.r+q.T.r)hitFoe(q,m,(q.x-p.x)/(d+.1)*.7,(q.y-p.y)/(d+.1)*.7,st)}}if(S.pw.has('novatraek'))suck(p,k.r+2.5,11)}
  else if(k.use==='cone'){if(!man)aim(e);p.cast=0;p.atk=p.cdm=.4;p.n=1;p.swing=1;p.hitDone=1;ring(p.x+Math.cos(p.a)*1.1,p.y+Math.sin(p.a)*1.1,1.7,c,lc,1,.3);SFX.hit(1);crush(p.x,p.y,k.r,p.a,k.arc);for(const q of G.foes){const d=dist(q,p);let da=Math.abs(Math.atan2(q.y-p.y,q.x-p.x)-p.a);if(da>Math.PI)da=TAU-da;if(d<k.r+q.T.r&&da<k.arc)hitFoe(q,m,Math.cos(p.a)*1.4,Math.sin(p.a)*1.4,st)}}
  else if(k.use==='leap'){if(!man)aim(e);const d=dist(e,p),x=e.x-(man?0:Math.cos(p.a)*.8),y=e.y-(man?0:Math.sin(p.a)*.8);burst(p,14,C.col,3);if(k.spor)trace(p,k,m);G.fx.push({bolt:1,x:p.x,y:p.y,x2:x,y2:y,l:.25,sd:1,c3:c,lc});if(open(x,y)){p.x=x;p.y=y}else if(open(e.x,e.y)){p.x=e.x;p.y=e.y}ring(p.x,p.y,k.r,c,lc,6,.4);p.atk=p.cdm=.35;p.n++;p.swing=1;p.hitDone=1;SFX.spin();shake=Math.max(shake,6);crush(p.x,p.y,k.r);let fell=0;for(const q of[...G.foes])if(q.hp>0&&dist(q,p)<k.r+q.T.r){const l=dist(q,p)+.1;hitFoe(q,m,(q.x-p.x)/l*.45,(q.y-p.y)/l*.45,st);if(q.hp<=0)fell=1}landed(k,m,fell)}
  else if(k.use==='charge'){if(!man)aim(e);p.dash=.34;p.dashV=17;p.da=p.a;p.charge={m,hit:new Set()};SFX.spin()}
  else if(k.use==='zone'){const z={x:p.x,y:p.y,r:k.r,l:k.dur,m:k.dur,own:1,mul:m,tick:0,c,fire:k.flames||0,d:5,st,follow:k.follow};if(k.at&&e){z.x=e.x;z.y=e.y}G.zones.push(z);p.cast=.3;SFX.bolt()}
  else if(k.use==='rain'){p.cast=.4;const t=e||{x:p.x+Math.cos(p.a)*3,y:p.y+Math.sin(p.a)*3},n=k.num+(k.num>1?Math.floor((r-1)*k.num*.12):0);for(let i=0;i<n;i++)G.rain.push({t:i*(k.every||.12),x:t.x+rnd(-1,1)*k.area,y:t.y+rnd(-1,1)*k.area,r:k.r,m,delay:k.delay,c,lc,st,home:k.area&&i%2===0,straale:k.straale,vels:id==='pillar'});SFX.bolt()}
  else if(k.use==='summon'){p.cast=.4;const mx=(k.max||k.num)+(k.max?Math.floor((r-1)/2):0),mine=G.allies.filter(a=>a.id===id);while(mine.length>mx-(k.antal||1))mine.shift().l=0;for(let i=k.antal||1;i--;){const q={id,k:'skel',look:k.look,tint:k.tint,x:p.x,y:p.y,a:p.a+i,l:S.pw.has('evig')&&id==='twin'?1e9:k.dur,mul:m,spejl:k.spejl,skyd:k.skyd,T:FOES.skel,seed:R()*9,walk:0,mv:0,wind:0,cd:0,hurt:0,born:0,hp:S.hp*.6,max:S.hp*.6};if(q.l>1e8)q.hp=q.max=1e9;if(k.look==='weaver')q.lk={...G.p.lk};G.allies.push(q)}burst(p,20,C.col,3);SFX.bolt()}
  else if(k.use==='buff'){addBuff(k.n,k.dur*(1+.08*(r-1)),Object.fromEntries(Object.entries(k.bf).map(([a,v])=>[a,v*(1+.16*(r-1))])),k.ic);ring(p.x,p.y,3,c,lc,1,.5);p.cast=.4;SFX.lvl()}
  else if(k.use==='chain'){p.cast=.25;if(e){aim(e);G.fx.push({bolt:1,x:p.x,y:p.y,x2:e.x,y2:e.y,l:.22,sd:R()*99,c3:[.35,.7,1],lc:0x4aa8ff});hitFoe(e,m,0,0,{chain:1,...st});chain(e,k.num+Math.floor(r/2),m*.85,[.35,.7,1])}SFX.zap()}
  mirror(k,m,st);ev('skill',id);return true;
}
function addBuff(k,l,s,ic){G.buffs=(G.buffs||[]).filter(b=>b.k!==k);G.buffs.push({k,l,m:l,s,ic});calc()}
/* rul bryder alt af: slag, hvirvel og parade */
function dash(){const p=G.p;if(p.dead)return true;if(p.dash>0||p.dashCd>0||p.ulT>0)return false;p.atk=0;p.hitDone=1;p.cd=0;p.cast=0;p.guard=0;p.lg=null;p.dash=BAL.dash.t;p.dashV=BAL.dash.v;p.da=p.mdir??p.a;p.a=p.da;p.dashM=p.dashCd=BAL.dash.cd*(1-S.cdr/100);p.charge=null;SFX.dash();ev('dash');return true}
function potion(){const p=G.p;if(p.dead||H.pots<1||(p.hp>=S.hp&&p.mp>=S.mp))return true;if(p.potCd>0)return false;if(G.area!=='bane')H.pots--;p.potCd=BAL.potion.cd;ev('potion');const h=Math.round(S.hp*(G.rules&&G.rules.includes('blod')?BAL.potion.blod:BAL.potion.hp));heal(h);p.mp=Math.min(S.mp,p.mp+S.mp*BAL.potion.mp);say(p,'+'+h,'#7dffb0',21);burst(p,14,['#ff5a6a','#7dffb0'],2);SFX.pot();if(S.pw.has('potion')){ring(p.x,p.y,3.2,[1,.4,.1],0xff6a20,1,.5);for(const e of G.foes)if(dist(e,p)<3.2)hitFoe(e,2.2,0,0,{burn:.4})}}
function blast(s){SFX.boom(s.st&&s.st.art);shake=Math.max(shake,5);const c=s.cc||C.fxc;ring(s.x,s.y,s.aoe,c,s.lc,1,.35);burst(s,14,[C.col,'#ffe0b0'],4);for(const e of G.foes)if(e.hp>0){const d=dist(e,s);if(d<s.aoe+e.T.r)hitFoe(e,s.mul,(e.x-s.x)/(d+.1)*.5,(e.y-s.y)/(d+.1)*.5,s.st||{})}crush(s.x,s.y,s.aoe)}

/* ---------- Trin for trin ---------- */
/* Et tryk, der kommer lidt for tidligt, huskes et øjeblik (BAL.husk) og bliver udført, så snart det kan lade sig gøre. mem er de ventende tryk i den rækkefølge, de skal bruges:
   - rul og forsvar står altid forrest. Et nyt sletter det, der ventede, og et senere tryk kan aldrig slette dem, men venter bag dem, til de er brugt
   - af evner og den ultimative huskes kun den seneste. Et tryk på slagknappen sletter den ikke, og eliksiren sletter ingenting
   - er der længere igen, end spillet husker, bliver trykket ikke gemt og sletter heller intet: knappen blinker i stedet. Det samme sker, når et ventende tryk løber ud
   Alle tryk går gennem huskTryk. Skriv aldrig til mem andre steder */
let mem=[];const FLUGT=/^(dash|guard)$/,ENGANG=/^(dash|pot|guard|s3)$/;
const ventIgen=k=>{const p=G.p;return k==='dash'?p.dashCd:k==='guard'?p.guardCd:k==='pot'?p.potCd:/^s[0-2]$/.test(k)?(p.form?p.form.cds[+k[1]]:p.cds[H.slots[+k[1]]])||0:0};
const glem=k=>{mem=mem.filter(m=>m.k!==k)};
function huskTryk(k,sigt){
  const p=G.p;if(!p||p.dead||G.safe&&k!=='dash'&&k!=='pot')return;
  if(ventIgen(k)>BAL.husk){if(!(G.t-((p.brugt||{})[k]??-9)<BAL.dobbelt))nej(k);return}   // et dobbelttryk på noget, der lige er brugt, er ikke en fejl
  if(k==='s3'&&!p.form&&!G.free&&(H.ult||0)<100||k==='pot'&&H.pots<1)nej(k);
  const m={k,t:BAL.husk,sigt},evne=q=>!FLUGT.test(q.k)&&q.k!=='pot'&&q.k!=='hit';
  if(FLUGT.test(k))mem=[m,...mem.filter(q=>q.k==='pot')];
  else{mem=mem.filter(q=>FLUGT.test(q.k)||q.k!==k&&(k==='pot'||q.k==='pot'||k==='hit'&&evne(q)));mem.push(m)}
}
const press=(k,sigt)=>{if(!sigt&&!ENGANG.test(k))held[k]=1;huskTryk(k,sigt)};
const act=(k,sigt)=>k==='hit'?attack():k==='dash'?dash():k==='pot'?potion():k==='guard'?guard():k==='s3'?ultimate():evne(+k[1],sigt);
/* i en skikkelse er det dens tre evner, der ligger på knapperne */
const evne=(i,sigt)=>G.p.form?formEvne(i,sigt):useSkill(H.slots[i],sigt);
function hands(dt){
  const p=G.p;for(const m of mem){if(!mem.includes(m))continue;m.t-=dt;p.tryk=1;const ok=G.safe&&m.k!=='dash'&&m.k!=='pot'||act(m.k,m.sigt)!==false;p.tryk=0;
    if(ok){mem=mem.filter(q=>q!==m);(p.brugt=p.brugt||{})[m.k]=G.t}
    else if(m.t<=0){mem=mem.filter(q=>q!==m);if(m.k!=='hit')nej(m.k)}
    else if(FLUGT.test(m.k))break}   // de næste venter bag rul og forsvar, og deres tid går ikke imens
  if(!G.safe){if(held.hit)attack();for(let i=0;i<3;i++)if(held['s'+i])evne(i)}
}
const held={},joy={id:null,x:0,y:0,dx:0,dy:0},mouse={on:0,x:0,y:0};
/* Slagknappen slår altid, når der er fjender: en vågen tæt på, en sovende lige ved siden af eller en vågen boss. Så venter folk, vejstenen og alt andet, man kan røre ved, og lidt længere endnu, så et hurtigt slag efter den sidste fjende ikke åbner en samtale */
function slaaFoerst(dt){const p=G.p,F=BAL.foerst;if(G.safe)return false;
  if(G.boss&&G.boss.awake&&G.boss.hp>0||G.foes.some(e=>{if(!(e.hp>0)||e.passive||e.friend||e.born>0)return false;const d=dist(e,p);return e.awake?d<F.vaagen:d<F.sover&&los(e,p)}))G.foerstT=F.efter;else if(G.foerstT>0)G.foerstT-=dt;return G.foerstT>0}
function update(dt){
  const p=G.p;G.t+=dt;H.time+=dt;ev('tick',dt);if(G.mode!=='play'||G.p!==p)return;if(G.acts.length){runActs(dt);if(G.p!==p)return}   // gik helten gennem en port, er resten af billedet det nye steds. p er stadig den gamle helt, der stod ved porten
  for(const k of['cd','dashCd','potCd','guardCd','ulT','hurt','atk','cast'])p[k]=Math.max(0,p[k]-dt);for(const k in p.cds)p.cds[k]=Math.max(0,p.cds[k]-dt);
  if(G.buffs&&G.buffs.length){const n=G.buffs.length;for(const b of G.buffs)b.l-=dt;G.buffs=G.buffs.filter(b=>b.l>0);if(G.buffs.length!==n)calc()}
  if(G.combo.n&&(G.combo.t-=dt)<=0){ev('combo',G.combo.n);G.combo.n=0}
  if(!p.dead){p.mp=Math.min(S.mp,p.mp+S.mreg*dt);p.hp=Math.min(S.hp,p.hp+S.reg*dt*(G.safe?20:1))}
  if(p.dead){mem=[];p.dead+=dt;if(p.dead>2.2&&G.mode==='play')died()}
  else{
    let sx=joy.dx,sy=joy.dy;if(held.ArrowLeft||held.a)sx-=1;if(held.ArrowRight||held.d)sx+=1;if(held.ArrowUp||held.w)sy-=1;if(held.ArrowDown||held.s)sy+=1;let wx=sx+sy*1.25,wy=sy*1.25-sx;
    if(mouse.on){const[mx,my]=GFX.pick(mouse.x,mouse.y);if(!G.safe&&(target(1.4)||G.pots.some(o=>!o.gone&&Math.hypot(o.x-mx,o.y-my)<.6&&dist(o,p)<1.7)))attack();else if(Math.hypot(mx-p.x,my-p.y)>.35){wx=mx-p.x;wy=my-p.y;sx=1}}
    const m=Math.hypot(wx,wy);p.mv=0;p.mdir=null;
    if(p.dash>0){p.dash-=dt;for(let i=0;i<3;i++)step(p,Math.cos(p.da)*p.dashV*dt/3,Math.sin(p.da)*p.dashV*dt/3,.28);crush(p.x,p.y,.4);if(S.pw.has('firedash')&&every('fd',.07))G.zones.push({x:p.x,y:p.y,r:.8,l:2,m:2,own:1,mul:.35,tick:0,c:[1,.4,.1],fire:2,d:5,st:{}});
      if(p.charge)for(const e of G.foes)if(!p.charge.hit.has(e)&&dist(e,p)<1.2+e.T.r){p.charge.hit.add(e);hitFoe(e,p.charge.m,Math.cos(p.da)*1.2,Math.sin(p.da)*1.2,{stun:1,w:BAL.weight.charge})}}
    else if(m>.05){const L=BAL.loeb,mag=Math.hypot(sx,sy)<L.fuld?L.gaa:1,hj=G.area==='camp'&&G.safe?L.lejr:1,v=L.v*hj*(1+S.ms/100)*mag*(p.ulT>0?0:p.guard>0?L.vaern:p.atk>0&&!p.hitDone&&!p.spin?L.slag:1)*(p.slow>0?L.kulde:1);wx/=m;wy/=m;p.mdir=Math.atan2(wy,wx);if(!(p.atk>0&&!p.hitDone)&&!(p.cast>0))p.a=p.mdir;glide(p,wx*v*dt,wy*v*dt);p.mv=v>0?mag:0;p.walk+=dt*hj*L.takt*(mag<1?.62:1)*(1+S.ms/250);bump(p,dt,v*dt)}
    p.slow=Math.max(0,(p.slow||0)-dt);
    for(const k of['dash','pot','guard','s3'])if(held[k]){held[k]=0;if(!mem.some(m=>m.k===k))huskTryk(k)}
    hands(dt);if(p.guard>0)p.guard=Math.max(0,p.guard-dt);
    if(p.push){step(p,p.push.x*15*dt,p.push.y*15*dt,.28);if((p.push.t-=dt)<=0)p.push=null}
    if(p.lg){step(p,Math.cos(p.a)*p.lg.v*dt,Math.sin(p.a)*p.lg.v*dt,.28);if((p.lg.t-=dt)<=0)p.lg=null}
    if(!p.hitDone&&p.atk<=p.cdm*(1-BAL.ram)){p.hitDone=1;const A=C.atk,c=BAL.slag[p.ch||0],mul=A.mul*c.mul;
      if(A.ranged){const n=1+(S.pw.has('extra')?1:0);for(let i=0;i<n;i++)shoot({x:p.x+Math.cos(p.a)*.5,y:p.y+Math.sin(p.a)*.5},p.a+(i-(n-1)/2)*.16,A.spd,0,{mine:1,basic:1,mul,l:A.l||.85,s:c.big?1.15:.75,cc:C.fxc,lc:C.lc,st:{w:c.w},...(A.pil?{pil:c.big?2:1,pierce:c.big?3:0,l:.6}:{})})}
      else{let any=0;const reach=A.reach+(c.reach||0),arc=A.arc+(c.arc||0),kb=c.kb||1;crush(p.x,p.y,reach+.2,p.a,arc);for(const e of G.foes){if(e.hp<=0)continue;const dx=e.x-p.x,dy=e.y-p.y,d=Math.hypot(dx,dy);let da=Math.abs(Math.atan2(dy,dx)-p.a);if(da>Math.PI)da=TAU-da;if(d<reach+e.T.r&&(da<arc||d<.6)&&los(p,e)){hitFoe(e,mul,dx/(d+.1)*kb,dy/(d+.1)*kb,{w:c.w});any=1}}if(any){p.mp=Math.min(S.mp,p.mp+2.5);if(c.big)shake=Math.max(shake,6)}}}
    if(p.spin>0){p.spin-=dt;p.tick-=dt;if(p.tick<=0){p.tick=.2;p.spinN+=slice(p,p.spinR,p.spinM,p.spinK);if(p.spin>.3)SFX.swing()}}
  }
  if((G.flowT-=dt)<0){G.flowT=.22;flow();for(let j=-8;j<=8;j++)for(let i=-8;i<=8;i++)if(i*i+j*j<66){const x=(p.x|0)+i,y=(p.y|0)+j;if(at(x,y))G.seen[y*N+x]=1}}
  for(const e of G.foes)if(e.hp>0)think(e,dt);G.foes=G.foes.filter(e=>e.hp>0);
  for(const a of G.allies){ally(a,dt);if((a.l<=0||a.hp<=0)&&a.brag)wave(a,2.4,a.brag,{w:2,art:a.art})}G.allies=G.allies.filter(a=>a.l>0&&a.hp>0);
  for(const c of G.corpses){c.dead+=dt;c.hurt=0;if(c.fald){c.x+=c.fx*dt;c.y+=c.fy*dt;c.fz-=16*dt;c.fh=(c.fh||0)+c.fz*dt;if(c.fh<-14)c.dead=99}else if(c.dead<.5&&Math.abs(c.kx)+Math.abs(c.ky)>.3){kantLig(c);step(c,c.kx*dt,c.ky*dt,.2,c.T.fly);const k=Math.exp(-7*dt);c.kx*=k;c.ky*=k}}G.corpses=G.corpses.filter(c=>c.dead<14);
  for(const r of G.rain)if((r.t-=dt)<=0&&!r.d){r.d=1;if(r.home){const q=G.foes.filter(e=>e.awake&&dist(e,p)<8);if(q.length){const e=pick(q);r.x=e.x;r.y=e.y}}G.zones.push({x:r.x,y:r.y,r:r.r,l:r.delay,m:r.delay,own:1,blast:1,mul:r.m,c:r.c,lc:r.lc,st:r.st,d:5,straale:r.straale,vels:r.vels})}G.rain=G.rain.filter(r=>!r.d);
  for(const z of G.zones){z.l-=dt;if(z.follow){const o=z.follow===1?p:z.follow;z.x=o.x;z.y=o.y}
    if(z.hv)whirl(z,dt);
    else if(z.form&&z.form!=='cirkel'||z.tynd){if(z.l<=0&&z.dmg&&inde(z,p)){G.kilde=z;hurt(z.dmg,z.af||null);if(z.slow)p.slow=z.slow}}
    else if(z.tavs){}
    else if(z.blast||z.type==='tele'){if(z.l<=0){SFX.boom(z.st&&z.st.art);shake=Math.max(shake,z.own?6:7);ring(z.x,z.y,z.r,z.c||[1,.3,.1],z.lc||0xff5a20,1,.4);burst(z,12,['#ffb050','#ff5a20'],3.5,20);G.fx.push({bolt:1,x:z.x,y:z.y,x2:z.x+.01,y2:z.y,l:.2,sd:1,c3:z.c||[1,.4,.1],lc:z.lc});if(z.own){crush(z.x,z.y,z.r);for(const e of G.foes)if(e.hp>0&&dist(e,z)<z.r+e.T.r){const d=dist(e,z)+.1;hitFoe(e,z.mul,(e.x-z.x)/d*.45,(e.y-z.y)/d*.45,z.st||{})}if(z.straale||z.vels)nedslag(z)}else{if(z.dmg&&dist(p,z)<z.r+.15){G.kilde=z;hurt(z.dmg,z.af||null)};if(z.sidst)z.sidst()}}}
    else if((z.tick-=dt)<=0){z.tick=.45;if(z.own){crush(z.x,z.y,z.r);for(const e of G.foes)if(e.hp>0&&dist(e,z)<z.r+e.T.r)hitFoe(e,z.mul,0,0,{...z.st,nob:1})}else if(dist(p,z)<z.r)hurt(z.dmg,null,'gulv')}}G.zones=G.zones.filter(z=>z.l>0);
  for(const s of G.shots){if(s.vend!==undefined)homing(s,dt);if(s.soeg&&!s.mine&&!p.dead){const a=Math.atan2(s.vy,s.vx),b=Math.atan2(p.y-s.y,p.x-s.x),q=Math.atan2(Math.sin(b-a),Math.cos(b-a)),v=Math.hypot(s.vx,s.vy),c=a+clamp(q,-s.soeg*dt,s.soeg*dt);s.vx=Math.cos(c)*v;s.vy=Math.sin(c)*v}s.x+=s.vx*dt;s.y+=s.vy*dt;s.l-=dt;if(at(s.x,s.y)===3||s.x<0||s.y<0||s.x>N||s.y>N)s.l=0;
    if(s.mine){if(s.l>0)crush(s.x,s.y,.2);if(s.l>0)for(const e of G.foes)if(e.hp>0&&e.born<=0&&dist(e,s)<e.T.r+.38&&!(s.hit&&s.hit.has(e))){if(s.aoe)s.l=0;else{(s.hit=s.hit||new Set()).add(e);hitFoe(e,s.mul,s.vx*.05,s.vy*.05,s.st||{});if(s.ved)s.ved(e,s);if(s.sprak)pop(e,s);if(s.hop>0)hopVidere(s,e);if(s.basic)p.mp=Math.min(S.mp,p.mp+2.5);if(!(s.pierce-->0))s.l=0}break}if(s.l<=0&&s.aoe&&!s.done){s.done=1;blast(s)}}
    else{let hit=0;if(!p.dead&&p.guard>0&&dist(s,p)<.75&&GUARD[H.cls].cut===1){turnShot(s);continue}if(!p.dead&&dist(s,p)<.42){hit=1;G.kilde=s;hurt(s.d,null);if(s.slow)p.slow=1.5;if(s.ramt)s.ramt(s)}else for(const a of G.allies)if(dist(a,s)<.45){a.hp-=s.d;a.hurt=.12;hit=1;break}if(hit){s.l=0;burst(s,4,s.c||'#b07bff',1.5)}}}
  G.shots=G.shots.filter(s=>s.l>0);
  for(const l of G.loot){l.t+=dt;l.z+=l.vz*dt;l.vz-=520*dt;if(l.z<0){l.z=0;l.vz*=-.35}const d=dist(l,p);if(l.t<.45||p.dead)continue;if(!l.item&&d<2.4||l.fly){l.x+=(p.x-l.x)*dt*9;l.y+=(p.y-l.y)*dt*9}
    if((d<.7||l.hent)&&!springOver(l)){if(l.gold){const g=Math.round(l.gold*(1+S.gf/100));H.gold+=g;if(S.pw.has('greed'))heal(g*.4+2);say(p,'+'+g+' guld','#f2d35c',14,2);SFX.gold();l.got=1;ev('gold',g)}
      else if(l.pot){if(H.pots<potMax()){H.pots++;say(p,'+1 eliksir','#ff9a9a',14,2);SFX.pot()}else{const h=p.hp;heal(S.hp*.2);const n=Math.round(p.hp-h);if(n)say(p,'+'+n,'#7dffb0',18,2.2)}l.got=1}
      else if(plads(l.item)){H.bag.push(l.item);SFX.item();l.got=1;toast('',iname(l.item),l.c);ev('item',l.item)}else{l.fly=0;if(!l.full){l.full=1;toast('','Tasken er fuld')}}}else if(d>1.2)l.full=0}
  G.loot=G.loot.filter(l=>!l.got);
  for(const c of G.chests)if(!c.open&&!c.laas&&dist(c,p)<1.15){c.open=1;SFX.chest();burst(c,18,'#f2d35c',2.5);spill(c,'kiste');ev('chest',c)}
  for(const s of G.shrines)if(!s.used&&dist(s,p)<1.1){s.used=1;const d=SHRINES[s.k];addBuff(s.k,30,d[2],'sun');toast(d[0],d[1],'#9fc9ff');SFX.lvl();ring(p.x,p.y,3,[.4,.6,1],0x4aa8ff,1,.6);ev('shrine')}
  G.use=null;if(G.safe){let b=1.5;for(const n of G.npcs){const d=dist(n,p);if(d<b){b=d;G.use=n}if(d<3&&!n.hund&&!(n.mv>.05))n.a=Math.atan2(p.y-n.y,p.x-n.x)}if(G.way&&dist(G.way,p)<1.5&&dist(G.way,p)<b)G.use={way:1,n:'Vejstenen',sub:'Vælg, hvor du vil hen'};if(G.pletter)pletBrug()}else{for(const n of G.npcs)if(dist(n,p)<1.5&&n.act)G.use=n;if(!G.use&&G.way&&dist(G.way,p)<1.6&&!G.foes.some(e=>e.awake&&dist(e,p)<8))G.use={way:1,n:'Vejstenen',sub:'Rejs til et andet sted'}}
  if(G.fiskS&&(!G.use||p.fisk))fiskBrug();   // fiskeri.js
  if(!G.use)koebBrug();   // koeb.js
  if(slaaFoerst(dt)&&!(G.use&&G.use.fisk))G.use=null;   // fiskeriet har sin egen regel om fjender
  if(G.exit&&!p.dead){if(G.exit.wait>0)G.exit.wait-=dt;else if(dist(G.exit,p)<.75)leave()}
  for(const f of G.fx){f.l-=dt;if(f.ring||f.bolt||f.stjerne||f.lyn)continue;f.x+=f.vx*dt;f.y+=f.vy*dt;f.z+=f.vz*dt;f.vz-=330*dt;if(f.z<0){f.z=0;f.vx*=.5;f.vy*=.5;f.vz=0}}G.fx=G.fx.filter(f=>f.l>0);
  for(const t of G.txt){t.l-=dt*1.15;t.z+=dt*(.5+t.l*1.2)}G.txt=G.txt.filter(t=>t.l>0);
  if((G.saveT=(G.saveT||0)+dt)>20){G.saveT=0;persist()}
}
function leave(){const a=G.area,f=G.f;ev('leave');if(a==='dyb'){H.best=Math.max(H.best,f+2);H.open.dyb=Math.max(H.open.dyb,f+2);return go(a,f+1)}const n=AREAS[a].floors.length;if(f+1<n){H.open[a]=Math.max(H.open[a]||0,f+2);return go(a,f+1)}ev('areaDone',a);if(AREAS[a].kort){ankom=a;return go(AREAS[a].hjem,0)}go('camp',0)}
let kant=()=>false,kantLig=()=>{};   // kanten ud mod dybet står i omgivelser.js
let rolle=()=>false;   // fjendernes særlige opgaver står i fjender.js
function think(e,dt){
  const p=G.p,T=e.T;e.hurt=Math.max(0,e.hurt-dt);if(e.steady>0)e.steady-=dt;if(e.rk>0)e.rk=Math.max(0,e.rk-dt*.9);if(e.sw>0)e.sw-=dt;e.cd-=dt;e.mv=0;if(e.born>0){e.born-=dt;return}
  if(e.burn>0){e.burn-=dt;if((e.burnT=(e.burnT||0)-dt)<=0){e.burnT=.5;const d=e.burnD*.5;e.hp-=d;e.seenT=G.t;if(d>1)skadeTal(e,d,{brand:1});if(e.hp<=0){slay(e);return}}}
  const sl=(e.slow>0?.5:1)*(e.sang>0?ROLLE.sang.fart:1);e.slow=Math.max(0,e.slow-dt);
  if(Math.abs(e.kx)+Math.abs(e.ky)>.2){if(kant(e))return;step(e,e.kx*dt,e.ky*dt,T.r,T.fly);const k=Math.exp(-11*dt);e.kx*=k;e.ky*=k}
  if(e.frz>0){e.frz-=dt;return}if(e.stag>0){e.stag-=dt;e.wind=0;return}if(e.stun>0){e.stun-=dt;e.wind=0;return}if(p.dead||e.passive)return;if(e.awake&&rolle(e,dt))return;
  let g=p,d=dist(e,p);for(const a of G.allies){const q=dist(e,a);if(q<d-.4){d=q;g=a}}
  const see=d<10&&los(e,g);
  if(!e.awake){const w=T.boss?9:8.4*(G.syn||1)*(G.vejAf?VERDEN.fri.syn:1);if(d<w&&see&&(T.range||T.fly||walkable(e,g)||(G.flow[(e.y|0)*N+(e.x|0)]>=0&&G.flow[(e.y|0)*N+(e.x|0)]<13))&&(T.boss||!window.traengsel||!traengsel(e,d))){e.awake=true;if(T.boss){music('boss');SFX.roar()}for(const o of G.foes)if(!o.T.boss&&dist(o,e)<3.2&&!(window.traengsel&&traengsel(o,dist(o,p))))o.awake=true}return}
  if(e.wind>0){e.wind-=dt*sl;if(e.wind<=0){strike(e,g,d);e.tele=0;e.cd=T.cd*(e.cdm||1)*(T.boss&&e.hp<e.max/2?.6:1)}return}
  if(e.cd<=0&&see&&(d<T.reach+g.T.r-.1||T.boss)&&!T.boss&&!myTurn(e)){e.cd=.12+R()*.2}
  if(e.cd<=0&&see&&(d<T.reach+g.T.r-.1||T.boss)){e.a=Math.atan2(g.y-e.y,g.x-e.x);e.wm=e.wind=T.wind;if(T.slam&&!T.boss)e.tele=T.slam*(e.sc||1);if(T.boss)bossPick(e,d);return}
  // en, der svæver og skyder, må ikke blive hængende over dybet, hvor man ikke kan nå den: den søger ind over gulv og viger kun, så længe der er gulv bag den
  const ude=T.fly&&T.range&&at(e.x,e.y)!==1,near=ude?.6:T.keep||(T.boss?1.8:T.reach*.78),direct=T.fly||T.range?see&&(T.fly||walkable(e,g)):see&&walkable(e,g);
  if(d>near||!direct&&!(T.range&&see)){let dx=0,dy=0;if(direct){dx=g.x-e.x;dy=g.y-e.y}else{const x=e.x|0,y=e.y|0,c=G.flow[y*N+x];if(c<0)return;let b=c;for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1]]){const v=G.flow[(y+j)*N+x+i];if(v>=0&&v<b){b=v;dx=x+i+.5-e.x;dy=y+j+.5-e.y}}if(b===c){dx=g.x-e.x;dy=g.y-e.y}}move(e,dx,dy,dt*sl)}
  else if(T.range&&d<near-1.6&&(!T.fly||at(e.x+(e.x-g.x)/d*.7,e.y+(e.y-g.y)/d*.7)===1)){move(e,e.x-g.x,e.y-g.y,dt*sl*.8);e.a=Math.atan2(g.y-e.y,g.x-e.x)}else{if(!T.boss&&!T.range&&e.cd>.1&&d<near+.5){const s=e.side||(e.side=R()<.5?1:-1);move(e,-(g.y-e.y)*s,(g.x-e.x)*s,dt*sl*.32)}e.a=Math.atan2(g.y-e.y,g.x-e.x)}
}
function move(e,dx,dy,dt){const m0=Math.hypot(dx,dy)||1;dx/=m0;dy/=m0;for(const o of G.foes)if(o!==e){const q=dist(o,e),m=o.T.r+e.T.r+.12;if(q<m&&q>.001){dx+=(e.x-o.x)/q*1.1;dy+=(e.y-o.y)/q*1.1}}const m=Math.hypot(dx,dy)||1;step(e,dx/m*e.spd*dt,dy/m*e.spd*dt,Math.min(.4,e.T.r),e.T.fly);e.a=Math.atan2(dy,dx);e.mv=1;e.walk+=dt*e.spd*3.2/(e.T.heavy?1.4:1)}
function bossPick(){} // bossernes angreb står i bosser.js
function strike(e,g,d){
  if(e.sang>0&&!e.sterk){e.sterk=1;const b=e.dmg;e.dmg*=ROLLE.sang.skade;strike(e,g,d);e.dmg=b;e.sterk=0;return}
  const T=e.T,p=G.p,a=Math.atan2(g.y-e.y,g.x-e.x),fr=e.mods&&e.mods.includes('frost'),vio='#b07bff';e.sw=.2;
  const land=v=>{if(g===p){hurt(v,e);if(fr||T.greb)p.slow=Math.max(p.slow||0,fr?1.6:T.greb);if(e.mods&&e.mods.includes('vamp'))e.hp=Math.min(e.max,e.hp+v*1.5)}else{g.hp-=v;g.hurt=.12}};
  if(T.range){shoot(e,a,e.k==='archer'?10.5:6.6,e.dmg,{c:e.k==='archer'?'#ffd9a0':vio,s:e.k==='archer'?.55:1,slow:fr});SFX.swing(e.k==='archer'?1:2);return}
  if(T.slam){const r=T.slam*(e.sc||1),ild=e.k==='golem';SFX.boom();shake=Math.max(shake,10);crush(e.x,e.y,r);ring(e.x,e.y,r,ild?[1,.35,.08]:[.3,.5,1],ild?0xff5a1a:0x4a8aff);burst(e,14,'#8a7265',4,4);if(dist(e,p)<r+.1)hurt(e.dmg,e);for(const q of G.allies)if(dist(q,e)<r)q.hp-=e.dmg;return}
  SFX.swing();if(dist(e,g)<T.reach+.45+(e.sc?.2:0))land(e.dmg);
}
function ally(a,dt){a.l-=dt;a.hurt=Math.max(0,a.hurt-dt);a.cd-=dt;a.mv=0;if(a.sw>0)a.sw-=dt;const p=G.p;let e=null,b=7;for(const q of G.foes){const d=dist(q,a);if(q.hp>0&&q.born<=0&&d<b&&dist(q,p)<8&&los(a,q)){b=d;e=q}}
  if(a.wind>0){a.wind-=dt;if(a.wind<=0){a.sw=.2;a.cd=.55;if(a.stort){for(const q of omkring(a,2.1))hitFoe(q,a.mul,0,0,{ally:1,w:2.4});ring(a.x,a.y,2.1,[.2,.9,.5],0x2aff9a,1,.35);SFX.boom()}else if(a.skyd&&e)shoot(a,Math.atan2(e.y-a.y,e.x-a.x),13,0,{mine:1,mul:a.mul,l:.8,s:.6,cc:a.cc||[.2,.9,.5],lc:a.lc||0x2aff9a,st:{ally:1}});else if(e&&b<1.4+e.T.r){hitFoe(e,a.mul,0,0,{ally:1});if(a.id==='twin'&&S.pw.has('evig'))heal(S.hp*.012)}}return}
  if(e&&b<(a.skyd?6:a.stort?1.6:1.1)+e.T.r){a.a=Math.atan2(e.y-a.y,e.x-a.x);if(a.cd<=0)a.wm=a.wind=.22;return}
  const g=e&&walkable(a,e)?e:p,d=dist(g,a);if(dist(p,a)>9){a.x=p.x;a.y=p.y;return}if(g===p&&d<1.6)return;const dx=(g.x-a.x)/d,dy=(g.y-a.y)/d;step(a,dx*BAL.loeb.v*.95*dt,dy*BAL.loeb.v*.95*dt,.25);a.a=Math.atan2(dy,dx);a.mv=1;a.walk+=dt*11}
function go(a,f){G.god=G.free=0;const keep=G.p&&G.mode==='play'&&!G.p.dead?[G.p.hp/S.hp,G.p.mp/S.mp,G.buffs]:null;const allies=G.allies;G.buffs=keep?keep[2]:[];calc();kortStr(a);build(a,f);if(keep){G.p.hp=S.hp*Math.min(1,keep[0]+.35);G.p.mp=S.mp*Math.min(1,keep[1]+.35)}G.mode='play';persist();music(a);closeAll();if(!/^(bane|start)$/.test(a)&&!(typeof kortKommer==='function'&&kortKommer(a,f)))toast(G.F.n);ev('enter',a)}
