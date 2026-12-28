/* Pakker figurer og ting ud. tools/pak.py forklarer, hvordan de er pakket.
   Først pustes hele pakken op (det gør telefonen selv, og ellers koden her). Bagefter bygges hver figur, første gang den skal bruges. */
const PAKUD=(()=>{
  const LAG=[['op',1],['ref',2],['pos',6],['nor',3],['col',3],['mat',4],['si',4],['sw',4]],BIT=12,NB=31,CB=63,her={};
  // almindelig oppustning (RFC 1951) til ældre telefoner
  function inflate(s,size){
    const o=new Uint8Array(size);let i=0,bb=0,bn=0,w=0;
    const bits=n=>{while(bn<n){bb|=s[i++]<<bn;bn+=8}const v=bb&(1<<n)-1;bb>>>=n;bn-=n;return v};
    const trae=L=>{const c=new Uint16Array(16),st=new Uint16Array(16),sy=new Uint16Array(L.length);for(const l of L)c[l]++;c[0]=0;for(let k=1;k<16;k++)st[k]=st[k-1]+c[k-1];const f=st.slice();L.forEach((l,n)=>{if(l)sy[f[l]++]=n});return{c,sy}};
    const tegn=t=>{let k=0,f=0,x=0;for(let l=1;l<16;l++){if(!bn){bb=s[i++];bn=8}k|=bb&1;bb>>>=1;bn--;const c=t.c[l];if(k-c<f)return t.sy[x+k-f];x+=c;f=f+c<<1;k<<=1}throw Error('pakken er i stykker')};
    const LB=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],LX=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],
      DB=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],DX=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13];
    for(let slut=0;!slut;){slut=bits(1);const ty=bits(2);
      if(!ty){bb=bn=0;const n=s[i]|s[i+1]<<8;i+=4;o.set(s.subarray(i,i+n),w);i+=n;w+=n;continue}
      let a,b;if(ty===1){a=trae(Array.from({length:288},(_,k)=>k<144?8:k<256?9:k<280?7:8));b=trae(Array(30).fill(5))}
      else{const nl=bits(5)+257,nd=bits(5)+1,nc=bits(4)+4,cl=Array(19).fill(0);for(let k=0;k<nc;k++)cl[[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15][k]]=bits(3);const ct=trae(cl),L=[];while(L.length<nl+nd){const y=tegn(ct);if(y<16)L.push(y);else{const v=y===16?L[L.length-1]:0;for(let k=y===16?3+bits(2):y===17?3+bits(3):11+bits(7);k--;)L.push(v)}}a=trae(L.slice(0,nl));b=trae(L.slice(nl))}
      for(;;){const y=tegn(a);if(y<256)o[w++]=y;else if(y===256)break;else{const n=LB[y-257]+bits(LX[y-257]),q=tegn(b),d=DB[q]+bits(DX[q]);for(let k=0;k<n;k++,w++)o[w]=o[w-d]}}}
    return o}
  async function pust(P){const t=atob(P.d),s=new Uint8Array(t.length);for(let i=0;i<s.length;i++)s[i]=t.charCodeAt(i);P.d=null;
    try{if(typeof DecompressionStream==='function'){const o=new Uint8Array(await new Response(new Blob([s]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());if(o.length===P.raa)return o}}catch(e){}
    return inflate(s,P.raa)}
  /* gør pakken klar: slår op, hvor hver figur ligger i hvert lag */
  async function klar(P){if(!P||P.klar)return;P.klar=1;const b=await pust(P);let at=0;const L={};
    for(const[l,w]of LAG){L[l]=at;const k=l==='op'?3:l==='ref'?4:1;for(const h of P.h)at+=h[k]*w}
    const nu={...L};for(const h of P.h){const m={n:h[1],t:h[2],op:h[3],rn:h[4],lo:h.slice(5,8),hi:h.slice(8,11),b,at:{...nu}};for(const[l,w]of LAG)nu[l]+=h[l==='op'?3:l==='ref'?4:1]*w;her[h[0]]=m}}
  function byg(n){const m=her[n];if(!m)throw Error('ukendt figur '+n);const{b,at,n:v}=m,ix=new Uint16Array(m.t*3),K=new Int32Array(v*3).fill(-1);
    let nv=0,nt=0;const fra=new Map(),til=new Map(),aab=new Map(),st=[],R=m.op,noeg=(x,y)=>x*65536+y;
    let ri=0;const rn=m.rn,ref=()=>b[at.ref+ri]|b[at.ref+rn+ri++]<<8;
    const luk=(x,y,z)=>{for(const[a,c,o]of[[x,y,z],[y,z,x],[z,x,y]]){const k=noeg(c,a);if(aab.has(k))aab.delete(k);else{aab.set(noeg(a,c),o);fra.set(a,c);til.set(c,a);st.push(a,c)}}};
    const saet=(a,c,o)=>{K[nv*3]=a;K[nv*3+1]=c;K[nv*3+2]=o;return nv++};
    for(let i=0;i<R;){
      let o=b[at.op+i++];if(o!==4)throw Error('pakken er i stykker: '+n);const t=[0,0,0];for(let k=0;k<3;k++){const d=ref();t[k]=d?nv-d:nv?saet(nv-1,nv-1,nv-1):saet(-1,-1,-1)}
      ix.set(t,nt);nt+=3;aab.clear();fra.clear();til.clear();st.length=0;luk(t[0],t[1],t[2]);
      while(st.length){const c=st.pop(),a=st.pop(),k=noeg(a,c),q=aab.get(k);if(q===undefined)continue;o=b[at.op+i++];if(!o){aab.delete(k);continue}
        const d=o===1?saet(a,c,q):o===2?fra.get(c):o===3?til.get(a):nv-ref();ix[nt++]=c;ix[nt++]=a;ix[nt++]=d;luk(c,a,d)}}
    const p=new Int32Array(v*3),no=new Int32Array(v*3),co=new Int32Array(v*3),mat=new Uint8Array(v*4),si=new Uint8Array(v*4),sw=new Uint8Array(v*4),i8=x=>x<<24>>24;
    for(let i=0;i<v;i++){const a=K[i*3],c=K[i*3+1],o=K[i*3+2];
      for(let k=0;k<3;k++){const j=k*v+i,z=b[at.pos+j]|b[at.pos+v*3+j]<<8,e=z>>>1^-(z&1);p[i*3+k]=e+(a<0?0:p[a*3+k]+p[c*3+k]-p[o*3+k]);no[i*3+k]=i8(b[at.nor+j])+(a<0?0:no[a*3+k]+no[c*3+k]>>1);co[i*3+k]=i8(b[at.col+j])+(a<0?0:co[a*3+k]+co[c*3+k]>>1)}
      for(let k=0;k<4;k++){const j=k*v+i;mat[i*4+k]=b[at.mat+j]+(a<0?0:mat[a*4+k]);si[i*4+k]=b[at.si+j]+(a<0?0:si[a*4+k]);sw[i*4+k]=b[at.sw+j]+(a<0?0:sw[a*4+k])}}
    const P=new Float32Array(v*3),N=new Int8Array(v*4),C=new Float32Array(v*3),M=(1<<BIT)-1;
    for(let i=0;i<v;i++)for(let k=0;k<3;k++){P[i*3+k]=m.lo[k]+p[i*3+k]/M*(m.hi[k]-m.lo[k]);N[i*4+k]=no[i*3+k]/NB*127;C[i*3+k]=Math.pow(co[i*3+k]/CB,2.2)}
    return{p:P,n:N,c:C,mat,si,sw,ix}}
  return{klar,pust,byg,har:n=>n in her,navne:()=>Object.keys(her),inflate}})();
