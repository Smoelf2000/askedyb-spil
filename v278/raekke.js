/* DREADKNELL: rækkevidden, mens man selv sigter med en evne (træk i knappen, G.sigt). raekke(k,g) giver de former, evnen rammer, så det, man ser på jorden, er det, evnen gør.
   En ny evne, man kan sigte med, skal passe her. tools/t-raekke.js prøver dem alle mod fjender, der står inden for og uden for.
   Former: {t:'linje',a,l,b} fra helten, {t:'kegle',a,r,v} med v til hver side, {t:'cirkel',x,y,r}, og {t:'naar',r}, så langt evnen kan lægges.
   Farven er lys lilla. Rød, orange og lyseblå er optaget af fare og af steder i sikkerhed. */
'use strict';
const RAEKKE={c:[.75,.55,1],skud:.38,linje:11,kegle:12,cirkel:13,naar:14};
/* hvor langt der er til den nærmeste mur i retningen a, højst l */
const friLaengde=(a,l)=>{const p=G.p,c=Math.cos(a),s=Math.sin(a);for(let d=.2;d<l;d+=.2)if(at(p.x+c*d,p.y+s*d)===3)return d;return l};
/* den første fjende på linjen: dér springer det, der eksploderer */
function foerstPaa(a,l){const p=G.p,c=Math.cos(a),s=Math.sin(a);let b=l;for(const e of G.foes){if(e.hp<=0||e.born>0||e.friend)continue;const dx=e.x-p.x,dy=e.y-p.y,u=dx*c+dy*s,r=e.T.r+RAEKKE.skud,v=Math.abs(dy*c-dx*s);if(u>0&&v<r)b=Math.min(b,Math.max(0,u-Math.sqrt(r*r-v*v)))}return b}
/* antal og levetid af skuddene i en vifte, som de står i evnerne */
const skudTid=k=>k.vend||({multi:.75,gennem:.7,spyd:.85})[k.id]||1.1;
const skudAntal=k=>k.cnt+(/^(gennem|spyd)$/.test(k.id)?0:Math.floor((rank(k.id)-1)/2))+(S.pw.has('extra')?1:0);
function raekke(k,g){
  const p=G.p,a=g.a,m=aimAt(k,g),R_=RAEKKE,lin=(l,b,v=a)=>({t:'linje',a:v,l:friLaengde(v,l),b}),om=(r,o=p)=>({t:'cirkel',x:o.x,y:o.y,r}),led=(l,r)=>({x:p.x+Math.cos(a)*l,y:p.y+Math.sin(a)*l,r});
  if(k.use==='proj'&&!k.spd)return[lin(6,.5)];                                        // en skikkelses evner: kun retningen
  if(k.skjold)return[lin(9,R_.skud)];
  if(k.bane)return[{t:'kegle',a,r:k.r,v:k.arc},lin(1+k.bane*1.15,1)];
  if(k.id==='draen'&&k.kast)return[lin(k.kast,R_.skud)];
  if(k.use==='cone')return k.arc>=Math.PI?[om(k.r)]:[{t:'kegle',a,r:k.r,v:k.arc}];
  if(k.use==='charge')return[lin(5.8,1.2)];
  if(k.revne)return[lin(k.revne*1.2+1,1.5)];
  if(k.sol){const l=friLaengde(a,3.3*k.sol);return[{t:'linje',a,l,b:1.55},om(2.3,led(l))]}
  if(k.use==='fugl')return[lin(k.range+.6,k.r)];
  if(k.use==='blodpigge')return[lin(k.led*k.num+k.r-.2,k.r)];
  if(k.use==='mesterskud')return[lin(k.range,k.r)];
  if(k.use==='proj'){const l=k.spd*skudTid(k),n=skudAntal(k),v=k.spread*(n-1)/2;
    if(k.aoe){const q=i=>a+(i-(n-1)/2)*k.spread,L=[];for(let i=0;i<n;i++){const f=foerstPaa(q(i),friLaengde(q(i),l));L.push({t:'linje',a:q(i),l:f,b:R_.skud});if(n<3||i===n>>1)L.push(om(k.aoe,{x:p.x+Math.cos(q(i))*f,y:p.y+Math.sin(q(i))*f}))}return L}
    if(n<4)return Array.from({length:n},(_,i)=>lin(l,R_.skud,a+(i-(n-1)/2)*k.spread));
    return[{t:'kegle',a,r:friLaengde(a,l),v:v+.05}]}
  if(k.medfoelg)return[om(4+k.r)];
  if(k.kors)return Array.from({length:k.kors},(_,j)=>lin(1.5+1.45*3+1.35,1.35,a+j*TAU/k.kors));
  // resten bliver lagt et sted: hvor langt man kan nå, og hvad der bliver ramt dér
  return[{t:'naar',r:k.use==='spin'?k.kast:aimLen(k)},om(k.r+(k.area||0)+(k.miner?1.4:0),m)]}
/* tegnes af gfx.js. dd er skiverne på jorden */
function raekkeTegn(dd){const p=G.p,R_=RAEKKE,c=R_.c;for(const f of raekke(G.sigt.k,G.sigt)){
  if(f.t==='linje'){if(f.l>.1)dd.add(p.x+Math.cos(f.a)*f.l/2,.07,p.y+Math.sin(f.a)*f.l/2,f.l/2,0,c,R_.linje,1,f.b/(f.l/2),f.l/2,f.a)}
  else if(f.t==='kegle')dd.add(p.x,.07,p.y,f.r,0,c,R_.kegle,1,f.v,f.r,f.a);
  else if(f.t==='naar')dd.add(p.x,.06,p.y,f.r,0,c,R_.naar,.55,0,f.r);
  else dd.add(f.x,.07,f.y,f.r,0,c,R_.cirkel,1,0,f.r)}}
