/* Askedyb: det, der holder store kampe lette. Tallene står øverst.
   1. Lettere udgaver af figurerne (lod_*.js, lavet af tools/look/lod.js): én til spillets afstand og én til skyggen. Punkterne er figurens egne, så kun listen over trekanter skifter.
   2. Et lager af færdige programmer til grafikkortet, så en ny flok ikke skal have sine overflader skrevet forfra.
   3. Leddene regnes ud én gang pr. billede og sendes kun, når de har flyttet sig. */
window.LET=(()=>{
'use strict';
const T=THREE;
// taet: så mange punkter på skærmen pr. meter, før den fulde figur vises (forside, film og store skærme). nye: så mange nye figurer bygges højst i ét billede. ro: sekunder efter døden, hvor en falden er faldet til ro
const YD={taet:82,nye:2,ro:2.4};
const t={},HENT={};let trin=1;
const script=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>no(Error(u));document.head.append(s)});
/* henter de lette udgaver til en hel (nh, rid ...) eller til alle monstre (m3). Mangler de, vises de fulde figurer bare */
const hent=id=>HENT[id]||(HENT[id]=Promise.resolve(window.LODD&&LODD[id]||script(`lod_${id}.js`)).then(()=>PAKUD.pust(LODD[id])).then(b=>{const h=LODD[id].h;
  for(const n in h){const[hel,...r]=h[n],L=[];for(let j=0;j<r.length;j+=2){const m=r[j+1],u=new Uint16Array(m*3),s=k=>{const a=r[j]+k*m*2;return i=>{const z=b[a+i]|b[a+m+i]<<8;return z>>>1^-(z&1)}},A=s(0),B=s(1),C=s(2);let v=0;for(let i=0;i<m;i++){v+=A(i);const w=v+B(i);u[i*3]=v;u[i*3+1]=w;u[i*3+2]=w+C(i)}L.push(u)}t[n]={hel,L}}
  delete LODD[id]}).catch(()=>{setTimeout(()=>{delete HENT[id]},15000)}));
/* de lette lister til en figur, hvis de passer til den */
const til=(n,ix)=>t[n]&&t[n].hel*3===ix.length?t[n].L:null;
/* lægger de tre lister efter hinanden i ét. Så vælges udgaven kun ved at pege på et stykke af listen */
function paa(g,ix,L){if(!L){g.setIndex(new T.BufferAttribute(ix,1));return g}const n=ix.length+L[0].length+L[1].length,u=new Uint16Array(n);u.set(ix);u.set(L[0],ix.length);u.set(L[1],ix.length+L[0].length);g.setIndex(new T.BufferAttribute(u,1));g.userData.let=[[0,ix.length],[ix.length,L[0].length],[ix.length+L[0].length,L[1].length]];g.setDrawRange(0,ix.length);return g}
const vis=(g,i)=>{const l=g.userData.let;if(l){g.drawRange.start=l[i][0];g.drawRange.count=l[i][1]}};
/* skyggernes overflade: én til figurer og én til gentagne ting. Deler de én, skifter den program for hver eneste ting */
const skygge={};const skyggeflade=k=>skygge[k]||(skygge[k]=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking}));
/* en figurs net: vælger udgave, når den tegnes, og stiller tilbage bagefter, for portrætter bruger det samme net */
function net(m){m.customDepthMaterial=skyggeflade('figur');m.onBeforeShadow=()=>vis(m.geometry,2);m.onAfterShadow=()=>vis(m.geometry,0);m.onBeforeRender=()=>vis(m.geometry,trin);m.onAfterRender=()=>vis(m.geometry,0);return m}
/* overfladens program skrives én gang for hver slags og genbruges. Kun farver og tal er materialets egne */
const PROG={};function husk(m,key){const f=m.onBeforeCompile;m.onBeforeCompile=s=>{const h=PROG[key],v0=s.vertexShader,f0=s.fragmentShader;if(h&&h.v0===v0&&h.f0===f0){Object.assign(s.uniforms,h.U,m.userData.u||{});s.vertexShader=h.v;s.fragmentShader=h.f;return}f(s);PROG[key]={v0,f0,v:s.vertexShader,f:s.fragmentShader,U:husk.U}};return m}
/* leddenes plads i verden. Alle led har samme størrelse som deres forælder, så det er kun en drejning og en flytning */
function led(L,fra,til){for(let i=fra;i<til;i++){const b=L[i],P=b.parent.matrixWorld.elements,E=b.matrixWorld.elements,q=b.quaternion,p=b.position,x=q.x,y=q.y,z=q.z,w=q.w,X=p.x,Y=p.y,Z=p.z;
  const x2=x+x,y2=y+y,z2=z+z,xx=x*x2,xy=x*y2,xz=x*z2,yy=y*y2,yz=y*z2,zz=z*z2,wx=w*x2,wy=w*y2,wz=w*z2,a=1-yy-zz,b1=xy+wz,c=xz-wy,d=xy-wz,e=1-xx-zz,f=yz+wx,g=xz+wy,h=yz-wx,k=1-xx-yy;
  for(let r=0;r<3;r++){const A=P[r],B=P[r+4],C=P[r+8];E[r]=A*a+B*b1+C*c;E[r+4]=A*d+B*e+C*f;E[r+8]=A*g+B*h+C*k;E[r+12]=A*X+B*Y+C*Z+P[r+12]}}}
/* samme regnestykke som i three.js, uden mellemregninger */
function knogler(s){const B=s.bones,M=s.boneMatrices;let I=s.flad;if(!I){I=s.flad=new Float32Array(B.length*16);s.boneInverses.forEach((m,i)=>I.set(m.elements,i*16))}for(let i=0,o=0;i<B.length;i++,o+=16){const P=B[i].matrixWorld.elements;
  for(let c=0;c<16;c+=4){const x=I[o+c],y=I[o+c+1],z=I[o+c+2],w=c===12?1:0;M[o+c]=P[0]*x+P[4]*y+P[8]*z+P[12]*w;M[o+c+1]=P[1]*x+P[5]*y+P[9]*z+P[13]*w;M[o+c+2]=P[2]*x+P[6]*y+P[10]*z+P[14]*w;M[o+c+3]=w}}if(s.boneTexture)s.boneTexture.needsUpdate=true}
/* skelettet regnes og sendes kun, når figuren har bevæget sig (nyt), og kun én gang, selv om skyggen og billedet begge spørger */
function skelet(s,f){f.nyt=1;s.update=()=>{if(f.nyt){f.nyt=0;knogler(s)}};return s}
/* en falden, der er faldet til ro, regnes ikke mere, før den synker i jorden. Svaret er 1, når der intet er at gøre */
function ro(f,e){if(!(e.dead>YD.ro&&e.dead<=5&&f.rx===e.x&&f.ry===e.y)){f.rn=0;f.rx=e.x;f.ry=e.y;return 0}return++f.rn>20?1:0}
return{YD,hent,til,paa,net,skyggeflade,husk,led,skelet,ro,get trin(){return trin},afstand(px,q){trin=px>YD.taet&&q>1?0:1}}
})();

/* ---------- Lettere lys ---------- */
/* Regnestykket for hvert punkt på skærmen er det, der koster mest. To ting springes over, uden at billedet ændrer sig:
   1. En lampe, der ikke når hen til punktet, lægger intet til. three.js regner den alligevel helt ud.
   2. Skyggens bløde kant er 17 opslag. Er midten og de fire hjørner enige, er punktet helt i lys eller helt i skygge, og så er de fem nok. */
{const C=THREE.ShaderChunk,byt=(n,a,b)=>{if(!C[n].includes(a)){console.error('ydelse: three.js er ændret',n);return}C[n]=C[n].replace(a,b)};
  for(const n of['pointLight = pointLights[ i ];','spotLight = spotLights[ i ];']){const i=C.lights_fragment_begin.indexOf(n),k='RE_Direct( directLight,',j=C.lights_fragment_begin.indexOf(k,i);if(i<0||j<0)console.error('ydelse: three.js er ændret',n);else C.lights_fragment_begin=C.lights_fragment_begin.slice(0,j)+'if ( directLight.visible ) '+C.lights_fragment_begin.slice(j)}
  const s=C.shadowmap_pars_fragment,a=s.indexOf('shadow = (',s.indexOf('float getShadow(')),e=') * ( 1.0 / 17.0 );',b=s.indexOf(e,a);if(a<0||b<0)console.error('ydelse: three.js er ændret, skyggen');
  else{const L=s.slice(a+10,b).split(/\)\s*\+\s*(?=texture2DCompare)/).map((x,i,q)=>x.trim()+(i<q.length-1?')':'')),foerst=i=>/dx[01], dy[01]|Coord\.xy, /.test(i),F=L.filter(foerst),R=L.filter(x=>!foerst(x));
    if(F.length!==5||R.length!==12)console.error('ydelse: skyggens opslag',F.length,R.length);
    else C.shadowmap_pars_fragment=s.slice(0,a)+`shadow = ${F.join('+\n')};
			if ( shadow > 0.5 && shadow < 4.5 ) shadow = ( shadow + ${R.join('+\n')} ) * ( 1.0 / 17.0 );
			else shadow *= 0.2;`+s.slice(b+e.length)}}
