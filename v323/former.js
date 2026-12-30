/* Askedyb: forvandlinger. Helten bliver til en af dem, der er fældet, i nogle sekunder. Tallene er SKIKK og FORMREG i data.js.
   p.form er den skikkelse, man har på: {k, F, t tid tilbage, m, cds, e kroppen, der tegnes}. H.form er valget, H.former tæller drab i hver skikkelse */
const formTal=k=>Math.min(SKIKK[k].fra[1],(H.bog||{})[SKIKK[k].fra[0]]||0),harForm=k=>!!SKIKK[k]&&formTal(k)>=SKIKK[k].fra[1];
const formTrin=k=>{const x=(H.former||{})[k]||0;let n=0;while(n<FORMREG.trin.length-1&&x>=FORMREG.trin[n+1])n++;return n};
const formTid=k=>FORMREG.tid+FORMREG.trinTid*formTrin(k)+(S.pw.has('langform')?4:0);
/* det, der ligger på den ultimative knap lige nu */
const ultIkon=()=>ULT[H.cls].ikon||'ult_'+H.cls;
const ultNu=()=>{const k=H.form;return k&&harForm(k)?{...SKIKK[k],lv:ULT[H.cls].lv,form:k}:ULT[H.cls]};
const formM=k=>1+FORMREG.trinSkade*formTrin(k);

function bliv(k,tid){const p=G.p,F=SKIKK[k],m=tid||formTid(k),T=FOES[F.look]||FOES.skel;
  p.form={k,F,t:m,m,n:0,plus:0,cds:[0,0,0],cls:H.cls,e:{k:F.look,look:F.look,T,sc:F.sc,seed:3.7,x:p.x,y:p.y,a:p.a,walk:0,mv:0,wind:0,windK:0,sw:0,hurt:0,stag:0,stun:0,slow:0,born:0,hp:1,max:1,dead:0}};
  p.fxc=F.c;p.lc=F.lc;p.spin=0;p.atk=0;p.hitDone=1;if(F.bf)addBuff('form',m+FORMREG.mere+2,F.bf,F.ic);
  if(!tid){heal(S.hp*.25);p.ulT=.25;burst(p,30,['#fff',hexCol(F.c)],5);ring(p.x,p.y,3.4,F.c,F.lc,6,.6);formSlam(p,3.4,1.5,{w:4,stun:.7});ev('form',k);if(!(G.formSagt)){G.formSagt=1;if(R()<.5)tale('Stemmen','stemme',pick(FORMTALE))}}}
const FORMTALE=['Du tager deres kroppe på. Jeg gjorde det samme, dengang jeg havde en.','Pas på. En dag passer den for godt.','Sådan begyndte jeg også.'];
const hexCol=c=>'#'+c.map(v=>Math.round(Math.min(1,v)*255).toString(16).padStart(2,'0')).join('');
/* st er {w, stun, burn, slow}. Skikkelsens egne kræfter lægges på her, så de gælder alt, den gør */
function formHit(e,m,fx,fy,st={}){const p=G.p,f=p.form;if(!f)return 0;const F=f.F;if(F.gift){st={...st,burn:(st.burn||0)+F.gift};e.gift=G.t+3}if(F.ild)st={...st,burn:(st.burn||0)+F.ild};return hitFoe(e,m*formM(f.k),fx,fy,st)}
function formSlam(o,r,m,st,x=1){const f=G.p.form;if(!f)return;ring(o.x,o.y,r,f.F.c,f.F.lc,6,.45);SFX.boom();shake=Math.max(shake,5*x);crush(o.x,o.y,r);for(const e of omkring(o,r)){const d=dist(e,o)+.1;formHit(e,m,(e.x-o.x)/d*.7,(e.y-o.y)/d*.7,st)}}
/* tilbage til sig selv. brag: man har selv trykket, og jo mere tid der er tilbage, jo større er braget */
function formSlut(brag){const p=G.p,f=p&&p.form;if(!f)return;
  if(brag){const m=FORMREG.brag[0]+FORMREG.brag[1]*Math.max(0,f.t);formSlam(p,FORMREG.bragR,m,{w:5,stun:.8},3);ring(p.x,p.y,FORMREG.bragR*1.25,f.F.c,f.F.lc,1,.6)}
  burst(p,24,['#fff',hexCol(f.F.c)],4);p.form=null;p.fxc=C.fxc;p.lc=C.lc;p.atk=0;p.cd=0;p.hvir=0;G.buffs=(G.buffs||[]).filter(b=>b.k!=='form');calc();if(window.farveNu)window.farveNu();
  if(S.pw.has('rest'))H.ult=Math.max(H.ult||0,35);SFX.dash();persist()}
/* skikkelsen tager det sidste slag */
function formFald(p){p.hp=S.hp*FORMREG.falder;ring(p.x,p.y,3.4,[1,1,1],0xffffff,1,.6);for(const e of omkring(p,3.4))if(!e.boss)e.stun=Math.max(e.stun,1.2);toast('','Skikkelsen tog slaget for dig','#7fe0ff');formSlut(0);p.dash=.12;p.dashV=0}

/* ---------- Grundslaget ---------- */
function formSlag(){const p=G.p,f=p.form,g=f.F.slag;if(p.cd>0||p.dash>0||p.guard>0||p.ulT>0||p.hvir>0||p.dead)return false;const e=sigteMaal(g.skud?8.5:g.r+1);aim(e||nearPot(g.r));
  const t=g.t/(1+S.as/100),slag=t*.36;p.cd=p.cdm=t;p.n++;f.n++;p.atk=t;p.hitDone=1;p.swing=!g.skud&&!g.foran;p.big=!!g.rund;p.raek=g.r;f.e.wind=slag;f.e.windM=slag;SFX.swing(!!g.skud,g.m>2);
  if(e&&!g.skud){const gap=dist(e,p)-e.T.r-g.r*.6,away=p.mdir!=null&&Math.cos(p.mdir-p.a)<.5;if(gap>0&&!away)p.lg={v:Math.min(gap,1.1)/.07,t:.07}}
  const a=p.a,n=f.n;om(slag,()=>{if(p.form!==f)return;const st={w:g.w};
    if(g.skud){if(n%3===0)formSlam(p,2.4,g.m*1.2,{w:2,stun:.4});for(let i=0;i<g.skud;i++){const q=target(9)&&omkring(p,8.5).sort((x,y)=>dist(x,p)-dist(y,p))[i]||e;shoot(p,a+(i-(g.skud-1)/2)*.3,13,0,{mine:1,mul:g.m*formM(f.k),pierce:1,l:.9,s:1.1,cc:f.F.c,lc:f.F.lc,jag:q?7:0,maal:q,st})}return}
    if(g.foran){const o={x:p.x+Math.cos(a)*g.foran,y:p.y+Math.sin(a)*g.foran};formSlam(o,g.r,g.m,{...st,stun:.25},.9);return}
    crush(p.x,p.y,g.r,a,g.rund?undefined:g.buet||1.1);let r=0;for(const q of omkring(p,g.r)){let da=Math.abs(Math.atan2(q.y-p.y,q.x-p.x)-a)%TAU;if(da>Math.PI)da=TAU-da;if(!g.rund&&da>(g.buet||1.1))continue;r++;formHit(q,g.m,Math.cos(a),Math.sin(a),st);if(q.hp<=0&&g.liv)heal(S.hp*g.liv)}
    if(g.bolge)shoot(p,a,15,0,{mine:1,mul:g.bolge*formM(f.k),pierce:9,l:.42,s:1.2,le:1,cc:f.F.c,lc:f.F.lc,st})});
  return true}

/* ---------- De tre evner ---------- */
const formVen=(p,id,look,l,mul,x={})=>{const w=R()*TAU,q={...faelle({x:p.x,y:p.y,a:p.a},id,look),l,mul,hp:S.hp*.7,max:S.hp*.7,...x};for(const r of[1.6,1])if(open(p.x+Math.cos(w)*r,p.y+Math.sin(w)*r)){q.x=p.x+Math.cos(w)*r;q.y=p.y+Math.sin(w)*r;break}G.allies.push(q);burst(q,10,hexCol(G.p.form.F.c),2);return q};
const FORMEV={
  genf:[(p,k,f,e)=>{const a=p.a,x0=p.x,y0=p.y;let x=x0,y=y0;for(let d=.3;d<=k.r;d+=.3){const u=x0+Math.cos(a)*d,v=y0+Math.sin(a)*d;if(at(u,v)===3)break;if(fits4(u,v)){x=u;y=v}}const L=Math.hypot(x-x0,y-y0)||.1;
      for(const q of[...G.foes]){if(q.hp<=0||q.friend||q.born>0)continue;const s=clamp(((q.x-x0)*(x-x0)+(q.y-y0)*(y-y0))/L,0,L),dx=q.x-x0-Math.cos(a)*s,dy=q.y-y0-Math.sin(a)*s;if(Math.hypot(dx,dy)<1.2+q.T.r)formHit(q,k.m,dx*.5,dy*.5,{w:1.5,stun:.5})}
      G.fx.push({bolt:1,x:x0,y:y0,x2:x,y2:y,l:.3,sd:2,c3:f.F.c,lc:f.F.lc});p.x=x;p.y=y;ring(x,y,1.6,f.F.c,f.F.lc,1,.35);p.dash=.1;p.dashV=0;SFX.dash()},
    (p,k,f)=>{for(let i=0;i<3;i++)om(i*.09,()=>ring(p.x,p.y,k.r*(.5+.25*i),f.F.c,f.F.lc,1,.5));formSlam(p,k.r,k.m,{w:1,stun:k.stun},1.5)},
    (p,k,f)=>{suck(p,k.r,13);ring(p.x,p.y,k.r,f.F.c,f.F.lc,1,.35);om(.32,()=>{if(p.form!==f)return;p.hvir=.3;p.atk=p.cdm=.4;p.n++;const n=omkring(p,3.1).length;formSlam(p,3.1,k.m,{w:2},2);heal(S.hp*Math.min(.3,.05*n));SFX.spin()})}],
  kolos:[(p,k,f,e)=>{f.kast=1;shoot(p,p.a,12,0,{mine:1,mul:k.m*formM(f.k),aoe:k.aoe,l:e?Math.min(1,(dist(e,p)+.3)/12):.6,s:2.4,cc:f.F.c,lc:f.F.lc,st:{w:3,stun:.7,burn:.3},brag:1})},
    (p,k,f)=>{const o={x:p.x,y:p.y};for(let i=0;i<k.bolger;i++)om(i*.24,()=>formSlam(o,k.r+i*1.4,k.m*(1+.15*i),{w:3,stun:.6},2))},
    (p,k,f)=>{f.skal=k.dur;ring(p.x,p.y,2,f.F.c,f.F.lc,7,.5);om(k.dur,()=>{if(p.form===f){f.skal=0;formSlam(p,k.r,k.m,{w:4,stun:.5,burn:.4},2.5)}})}],
  moder:[(p,k,f)=>{for(let i=0;i<k.n2;i++)shoot(p,p.a+(i-2)*.17,12,0,{mine:1,mul:k.m*formM(f.k),aoe:1,l:.75,s:1.1,cc:f.F.c,lc:f.F.lc,st:{w:.5,burn:.8,slow:1}})},
    (p,k,f,e)=>{const o=e||{x:p.x+Math.cos(p.a)*2.5,y:p.y+Math.sin(p.a)*2.5};formSlam(o,k.r,k.m,{w:0,stun:k.stun,slow:4});G.zones.push({x:o.x,y:o.y,r:k.r,l:4,m:4,own:1,mul:.12,tick:.2,c:[.75,.85,.7],d:5,fire:0,st:{w:0,slow:1}})},
    (p,k,f)=>{pladsTil('unge',0);for(let i=0;i<k.n2;i++)formVen(p,'unge','imp',k.dur,k.m*formM(f.k),{brag:1.6,tint:[.4,.8,.2,.5]})}],
  kharn:[(p,k,f)=>{p.dash=.36;p.dashV=17;p.da=p.a;p.charge={m:k.m*formM(f.k),hit:new Set()};f.spor=.4;SFX.spin()},
    (p,k,f)=>{p.hvir=k.dur;SFX.spin();for(let i=0;i<9;i++)om(i*k.dur/9,()=>{if(p.form!==f)return;if(i%3===0)SFX.spin();crush(p.x,p.y,k.r);for(const q of omkring(p,k.r)){const d=dist(q,p)+.1;formHit(q,k.m,(q.x-p.x)/d*.3,(q.y-p.y)/d*.3,{w:.6})}})},
    (p,k,f,e)=>{const t=e||p;for(let i=0;i<k.num;i++)G.rain.push({t:i*.11,x:t.x+rnd(-1,1)*3.4,y:t.y+rnd(-1,1)*3.4,r:1.5,m:k.m*formM(f.k),delay:.35,c:f.F.c,lc:f.F.lc,st:{burn:.5,w:2},home:i%2===0})}],
  morvar:[(p,k,f)=>{for(let i=0;i<k.bolger;i++)om(i*.35,()=>formSlam(p,k.r+i*1.7,k.m,{w:4,stun:k.stun},2))},
    (p,k,f)=>{pladsTil('broder',0);for(let i=0;i<k.n2;i++)formVen(p,'broder',i%2?'archer':'skel',k.dur,k.m*formM(f.k),{skyd:i%2,tint:[.5,.35,.8,.5]})},
    (p,k,f)=>{const L=omkring(p,8).sort((a,b)=>b.hp-a.hp);for(let i=0;i<k.num;i++){const q=L.length?L[i%L.length]:{x:p.x+rnd(-3,3),y:p.y+rnd(-3,3)};G.rain.push({t:.05+i*.13,x:q.x,y:q.y,r:1.4,m:k.m*formM(f.k),delay:.3,c:[1,.85,.5],lc:0xffd080,st:{stun:.5,w:1.5},vels:1})}}],
  stemme:[(p,k,f)=>{for(let i=0;i<k.num;i++)om(i*.03,()=>{if(p.form!==f)return;for(const s of[0,Math.PI])shoot(p,i*.48+s,11,0,{mine:1,mul:k.m*formM(f.k),pierce:2,l:.8,s:1.1,cc:f.F.c,lc:f.F.lc,st:{w:.6}})})},
    (p,k,f)=>{for(let i=0;i<3;i++)om(i*.1,()=>ring(p.x,p.y,k.r*(.4+.3*i),f.F.c,f.F.lc,1,.7));for(const q of omkring(p,k.r)){formHit(q,k.m,0,0,{w:0,stun:k.stun,slow:k.stun+1});if(q.boss){q.wind=0;q.slow=Math.max(q.slow||0,2)}}for(const s of G.shots)if(!s.mine)s.l=0;SFX.boom()},
    (p,k,f)=>{pladsTil('genskaer',0);for(let i=0;i<k.n2;i++)formVen(p,'genskaer','wraith',k.dur,k.m*formM(f.k),{stort:1,tint:[.5,.25,1,.6]})}]};
function formEvne(i,sigt){const p=G.p,f=p.form,k=f.F.ev[i];if(!k||p.dead||G.safe)return true;if(f.cds[i]>0||p.dash>0||p.guard>0||p.ulT>0||p.hvir>.05)return false;const e=sigteMaal(9);if(sigt)p.a=sigt.a;else aim(e);
  f.cds[i]=G.free?.4:k.cd*(1-S.cdr/100);p.cast=.3;f.e.wind=.16;f.e.windM=.16;FORMEV[f.k][i](p,k,f,e);ev('formEvne',i);return true}

/* ---------- Koblet på resten ---------- */
const attackForm=attack;attack=function(){return G.p.form?formSlag():attackForm()};
const useSkillForm=useSkill;useSkill=function(id,s){if(G.p&&G.p.form){const i=H.slots.indexOf(id);return i<0||!id?true:formEvne(i,s)}return useSkillForm(id,s)};
const ultimateForm=ultimate;ultimate=function(){const p=G.p;if(p.form){if(p.dead)return true;if(p.form.m-p.form.t<.8)return true;formSlut(1);return true}const u=ultNu();if(!u.form)return ultimateForm();
  if(p.dead||G.safe)return true;if(p.ulT>0||p.dash>0)return false;
  if(!G.free){if(H.lvl<u.lv){say(p,'Åbner på niveau '+u.lv,'#c9b0ff',17);return true}if((H.ult||0)<100){say(p,'Ikke klar endnu','#c9b0ff',17);return true}}
  if(!G.foes.some(e=>e.hp>0&&!e.friend&&dist(e,p)<9)){ingen('s3');return true}H.ult=0;p.guard=0;p.lg=null;SFX.ult();slo=.3;shake=Math.max(shake,14);ev('ult');bliv(u.form);return true};
const hurtForm=hurt;hurt=function(d,from,src){const f=G.p.form;if(f){if(f.F.red)d*=1-f.F.red;if(f.skal>0){d*=.15;ring(G.p.x,G.p.y,1.3,f.F.c,f.F.lc,7,.2)}f.e.hurt=.12}return hurtForm(d,from,src)};
const goForm=go;go=function(a,f){const o=G.p&&!G.p.dead&&G.p.form,r=goForm(a,f);if(o&&!G.safe&&o.t>1&&o.cls===H.cls){bliv(o.k,o.t);G.p.form.m=o.m;G.p.form.plus=o.plus;G.p.form.cds=o.cds}else if(o){G.buffs=(G.buffs||[]).filter(b=>b.k!=='form');calc()}return r};
/* kroppen følger helten og får de samme bevægelser som en fjende */
function formKrop(p,dt){const f=p.form,e=f.e;e.x=p.x;e.y=p.y;e.a=p.a;e.mv=p.mv;e.walk=p.walk;e.dead=p.dead;return e}
kampHook((t,d)=>{const p=G.p,f=p&&p.form;
  if(t==='tick'){if(G.mode==='play'&&!G.safe&&every('formtjek',1)){const k=Object.keys(SKIKK).find(k=>harForm(k)&&!(H.formNy||{})[k]);if(k)formFundet(k)}if(!f||G.mode!=='play')return;f.t-=d;const e=f.e;for(let i=0;i<3;i++)f.cds[i]=Math.max(0,f.cds[i]-d);if(f.skal>0)f.skal-=d;const b=(G.buffs||[]).find(b=>b.k==='form');if(b)b.l=f.t+.05;e.hurt=Math.max(0,e.hurt-d);if(e.sw>0)e.sw-=d;if(e.wind>0){e.wind-=d;e.windK=1-Math.max(0,e.wind)/(e.windM||.2);if(e.wind<=0){e.wind=0;e.windK=0;e.sw=.18}}
    if(f.spor>0){f.spor-=d;if(every('formspor',.05))G.zones.push({x:p.x,y:p.y,r:1,l:2.6,m:2.6,own:1,mul:.35*formM(f.k),tick:0,c:f.F.c,fire:3,d:5,st:{burn:.2,w:.3}})}
    if(f.t<=0||p.dead)formSlut(0);return}
  if(t==='dash'){if(f&&S.pw.has('formrul'))formSlam(p,2.1,1.1,{w:2,stun:.4});return}
  if(t==='kill'){
    if(f){const l=Math.min(FORMREG.drab*(d.boss?4:1),FORMREG.mere-f.plus);f.plus+=l;f.t+=l;f.m=Math.max(f.m,f.t);const a=formTrin(f.k);H.former=H.former||{};H.former[f.k]=(H.former[f.k]||0)+(d.boss?10:1);if(formTrin(f.k)>a){toast(f.F.n,'har nået trin '+(formTrin(f.k)+1),'#c9b0ff');SFX.lvl()}
      if(f.F.gift&&d.gift>G.t&&every('giftspring',.12)){ring(d.x,d.y,1.8,f.F.c,f.F.lc,1,.35);for(const q of omkring(d,1.8))if(q!==d){q.gift=G.t+3;hitFoe(q,.35,0,0,{ally:1,burn:.7,w:.2})}}}}
});
function formFundet(k){(H.formNy||(H.formNy={}))[k]=1;H.formSe=k;const n=Object.keys(SKIKK).filter(harForm).length;toast('Ny skikkelse',SKIKK[k].n,'#c9b0ff');if(G.p)SFX.rare&&SFX.rare(3);if(n===1)tale('Stemmen','stemme','Du ligner dem mere, for hver af dem du fælder. Vælg en skikkelse under dine evner, hvis du tør.');if(typeof last!=='undefined')last={}}
