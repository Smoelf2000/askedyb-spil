/* Askedyb: verdens nye overflader og ting. Gulv, jord og mure er fotograferede flader fra Poly Haven, og træer, sten, grave, krukker, tønder og kasser er færdige 3D-ting (alt sammen CC0).
   Billederne laves af tools/look/verden_flader.py og tingene af tools/look/verden_ting.py. Valget står under Spil, Skærm (DB.opt.verden: 'ny' eller 'gl'). Til alt er hentet, vises det gamle.
   I _n-billederne er rød og grøn normalen, og blå er højden, så jorden kan lægge sig i fugerne mellem stenene. */
window.VERDEN3D=(()=>{
'use strict';
const T=THREE;let I=null,naar=null,nuSaet=null;
// flader for hvert tema: gulv, jord og mur. mos: hvor grønt der er på vandrette flader og nederst på murene. mosC: farven
const SAET={std:{g:'klost',j:'jord',m:'mur',mos:.25,mosC:[.1,.13,.045]},
  mark:{g:'sten',j:'jord',m:'mur',mos:.55,mosC:[.085,.1,.045]},camp:{g:'sten',j:'jord',m:'mur',mos:.4,mosC:[.085,.1,.045]},
  skov:{g:'jord',j:'skov',m:'mur',mos:.9,mosC:[.07,.13,.05]},slagge:{g:'lava',j:'aske',m:'mur',mos:0,mosC:[0,0,0]},glod:{g:'klost',j:'aske',m:'mur',mos:0,mosC:[0,0,0]},dyb:{g:'klost',j:'aske',m:'mur',mos:0,mosC:[0,0,0]},
  rede:{g:'jord',j:'skov',m:'mur',mos:.75,mosC:[.11,.12,.03]},hoj:{g:'sten',j:'jord',m:'mur',mos:.95,mosC:[.09,.12,.045]},spejl:{g:'is',j:'aske',m:'is',mos:0,mosC:[0,0,0]},
  kyst:{g:'sand',j:'sand',m:'mur',mos:.5,mosC:[.05,.12,.08]},hav:{g:'flise',j:'jord',m:'flise',mos:.35,mosC:[.03,.12,.07]},skib:{g:'planke',j:'jord',m:'planke',mos:.3,mosC:[.04,.09,.06]},
  sand:{g:'klost',j:'sand',m:'mur',mos:0,mosC:[0,0,0]},vidde:{g:'is',j:'sne',m:'mur',mos:0,mosC:[0,0,0]},ishule:{g:'is',j:'sne',m:'is',mos:0,mosC:[0,0,0]},stjerne:{g:'marmor',j:'aske',m:'marmor',mos:0,mosC:[0,0,0]}};
// ting, der findes i flere udgaver, så de samme sten ikke står ved siden af hinanden
const FLERE={sten:['sten','sten_b'],sten2:['sten2','sten2_b'],grav:['grav','grav_b','grav_c'],krukke:['krukke','krukke_b'],graes:['graes','graes_b','graes_c']},F={},MAT={},TX={};
const til=()=>!!(I&&window.LOOK&&LOOK.on&&(DB.opt.verden||'ny')==='ny');
const script=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>no(Error(u));document.head.append(s)});
const tx=(n,farve)=>TX[n]||(TX[n]=I.loadT(n+'.webp',farve).then(t=>TX[n].t=t).catch(e=>{delete TX[n];throw e}));
const flade=n=>Promise.all([tx('vd_'+n,1),tx('vd_'+n+'_n')]);
let ting=null;
const hentTing=()=>ting||(ting=Promise.all([script('vd_ting.js').then(()=>PAKUD.pust(VDTING)),tx('vd_ting',1),tx('vd_ting_n')]).then(([b,c,n])=>{let at=0;
  for(const k in VDTING.l){const d=VDTING.l[k];at=HELT3D.lag(d,b,at,['p','no','uv','m','ix']);const g=new T.BufferGeometry(),q=new Float32Array(d.n*3),f=new Float32Array(d.n*3);for(let i=0;i<q.length;i++){q[i]=d.p[i]*d.s;const m=d.m[i/3|0]/255;f[i]=m}
    g.setAttribute('position',new T.BufferAttribute(q,3));g.setAttribute('normal',new T.BufferAttribute(d.no,4,true));g.setAttribute('uv',new T.BufferAttribute(d.uv,2,true));g.setAttribute('color',new T.BufferAttribute(f,3));g.setIndex(new T.BufferAttribute(d.ix,1));g.computeBoundingSphere();F[k]={geo:g}}
  delete VDTING.l;delete VDTING.d;const lav=(o,x)=>{const m=I.patch(new T.MeshStandardMaterial({map:c,normalMap:n,vertexColors:true,...x}),{cut:1,abyss:1,ting:1,...o});return m};
  for(const k in F){const gr=k.startsWith('graes'),s=gr?'g':'t';F[k].mat=MAT[s]||(MAT[s]=lav(gr?{graes:1}:{},gr?{side:T.DoubleSide}:{}));F[k].matI=MAT[s+'i']||(MAT[s+'i']=lav(gr?{graes:1}:{},gr?{side:T.DoubleSide}:{}))}ting.ok=1}).catch(e=>{ting=null;throw e}));
const navn=th=>Object.keys(SAET).find(k=>THEMES[k]===th)||'std';
const klar=th=>{const S=SAET[navn(th)];return TX.vd_detalje?.t&&[S.g,S.j,S.m].every(n=>TX['vd_'+n]?.t&&TX['vd_'+n+'_n']?.t)};
const hent=th=>{const S=SAET[navn(th)];return Promise.all([tx('vd_detalje'),...[...new Set([S.g,S.j,S.m])].map(flade)])};
/* kaldes, før et område tegnes. Svaret er 1, når det nye er klar. Ellers hentes det, og så tegnes området igen; så længe bruges lejrens flader, som hentes fra starten */
let proev=0;
function tag(th){nuSaet=null;const U=I.U;U.uVd.value=0;if(!til())return 0;let v=navn(th);if(!klar(th)){hent(th).then(()=>{proev=0;naar&&naar()}).catch(()=>{if(proev++<5)setTimeout(()=>naar&&naar(),15000)});if(!klar(THEMES.camp))return 0;v='camp'}
  if(!ting)hentTing().then(()=>naar&&naar(),()=>setTimeout(()=>naar&&naar(),15000)); // tingene er tungest og kommer, når forsiden er vist
  const S=nuSaet=SAET[v],t=n=>TX['vd_'+n].t;U.uVd.value=1;U.uDet.value=TX.vd_detalje.t;U.uJord.value=t(S.j);U.uJordN.value=t(S.j+'_n');U.uMos.value.set(...S.mosC,S.mos);
  const G=MAT.gulv||(MAT.gulv=I.patch(new T.MeshStandardMaterial({map:t(S.g),normalMap:t(S.g+'_n')}),{floor:1,vd:1})),M=MAT.mur||(MAT.mur=I.patch(new T.MeshStandardMaterial({map:t(S.m),normalMap:t(S.m+'_n')}),{cut:1,abyss:1,vd:1}));
  G.map=t(S.g);G.normalMap=t(S.g+'_n');M.map=t(S.m);M.normalMap=t(S.m+'_n');return 1}
/* navnet på den udgave af tingen, der skal stå her. i er et tal, der er det samme hver gang for det samme sted */
const udgave=(n,i)=>nuSaet&&FLERE[n]&&F[n]?FLERE[n][Math.abs(i|0)%FLERE[n].length]:n;
const har=n=>nuSaet&&F[n]?F[n]:null;
return{SAET,FLERE,tx:n=>(TX[n]&&TX[n].t)||(tx(n,1).catch(()=>0),null),tag,har,udgave,hent,til,get gulv(){return MAT.gulv},get mur(){return MAT.mur},get saet(){return nuSaet},set naar(f){naar=f},bind(i){I=i}}
})();
