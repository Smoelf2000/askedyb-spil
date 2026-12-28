/* DREADKNELL: heltens fodaftryk i sne og sand. De kan slås fra under Spil, Grafik (DB.opt.fodspor).
   Hvert aftryk sættes dér, hvor heltens egen fod lander, læst fra figurens skelet, så det passer til løb, gang, slag og alle fem helte. Et rul trækker en rende.
   Aftrykkene ligger i ét net på grafikkortet og lægges oven på jorden ved at gange den mørkere og lysere. Derfor følger de selv skygger, fakler, dag og nat.
   Jorden siger, om der er sne eller sand (SAET i verden3d.js og flader i sidelande.js), og aftrykket ses kun dér, hvor sneen eller sandet faktisk ligger, ikke på is, fliser eller træ.
   Tallene står i AFTRYK. De nye aftryk er de eneste, der sendes til grafikkortet, og at de forsvinder, regner det selv ud. */
const AFTRYK={antal:360,     // flere end der kan nå at ligge, før de første er væk
  sne:{liv:26,falder:.4,dybde:1},   // liv: sekunder, til det er helt væk. falder: hvor meget af livet der er tilbage, når det sner
  sand:{liv:20,falder:1,dybde:1},
  land:{vidde:'sne',ishule:'sne',tinder:'sne',kyst:'sand',sand:'sand',oerken:'sand',soltempel:'sand'},
  taet:.17,     // en fod sætter ikke et nyt aftryk så tæt på sit forrige
  rende:.24,    // afstanden mellem stykkerne af renden efter et rul
  str:1.32};    // aftrykkene er lidt større end støvlen, så de kan ses på en telefon
const aftrykSlags=th=>{for(const k in AFTRYK.land)if(THEMES[k]===th)return AFTRYK.land[k];return null};
/* er der jord at træde i her: ikke på en bro, ikke i vand og ikke i luften */
const aftrykHer=(G,x,y)=>{const i=(y|0)*N+(x|0),v=G.g[i];return(v===1||v===2||v===4)&&!(G.vand&&G.vand[i])&&!(G.bro&&G.bro[i])&&!(G.svag&&G.svag.has(i))};
window.FODAFTRYK=(()=>{
'use strict';
let net=null,P=null,D=null,n=0,brugt=0,ur=0,bane=null,fod=null,rul=null;
const U={uNu:{value:0},uLiv:{value:20},uSandet:{value:0},uDyb:{value:1}};
function bygAftryk(){const T=THREE,I=GFX.inner,g=new T.InstancedBufferGeometry(),p=[],ix=[],m=3;
  for(let y=0;y<=m;y++)for(let x=0;x<=m;x++)p.push(x/m*2-1,y/m*2-1,0);for(let y=0;y<m;y++)for(let x=0;x<m;x++){const a=y*(m+1)+x;ix.push(a,a+1,a+m+2,a,a+m+2,a+m+1)}
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);
  P=new T.InstancedBufferAttribute(new Float32Array(AFTRYK.antal*4),4);D=new T.InstancedBufferAttribute(new Float32Array(AFTRYK.antal*2),2);g.setAttribute('iP',P);g.setAttribute('iD',D);g.instanceCount=0;
  const M=new T.ShaderMaterial({uniforms:{...I.U,...U},transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.CustomBlending,blendSrc:T.DstColorFactor,blendDst:T.SrcColorFactor,
    vertexShader:`uniform sampler2D uHt;uniform float uHk,uNu,uLiv;attribute vec4 iP;attribute vec2 iD;varying vec2 vU,vW;varying vec4 vD;
    float hojde(vec2 p){return uHk>0.?texture2D(uHt,(p+16.5)/uHk).r:0.;}
    void main(){float k=(uNu-iP.w)/uLiv,c=cos(iP.z),s=sin(iP.z);vU=position.xy*.36;float st=abs(iD.x)<.5?1.:${AFTRYK.str};vD=vec4(iD,k,iP.z);vW=iP.xy+st*vec2(vU.x*c-vU.y*s,vU.x*s+vU.y*c);
      gl_Position=k<1.?projectionMatrix*viewMatrix*vec4(vW.x,hojde(vW)+.012,vW.y,1.):vec4(2.,2.,2.,1.);if(uHk>0.)gl_Position.z-=.0035*gl_Position.w;}`,
    // iD.x: 1 og -1 er højre og venstre fod, 0 er en rende efter et rul. Lyset kommer fra den samme side som på figurerne (uKeyD)
    fragmentShader:`uniform sampler2D uFx,uD;uniform float uSandet,uDyb,uSne,uKlit;uniform vec3 uKeyD;varying vec2 vU,vW;varying vec4 vD;
    float ujaevn=0.;float oval(vec2 p,vec2 r){float k=length(p/r);return(k-1.)*min(r.x,r.y);}
    float form(vec2 u){if(abs(vD.x)<.5)return abs(u.y+ujaevn*.05)-.13+ujaevn*.11;
      vec2 q=vec2(u.x,u.y*vD.x);float a=oval(q-vec2(.062,.004),vec2(.112,.06)),b=oval(q-vec2(-.105,-.008),vec2(.066,.047)),h=clamp(.5+.5*(b-a)/.05,0.,1.);return mix(b,a,h)-.05*h*(1.-h);}
    float flade(vec2 u,float bl){float d=form(u);return smoothstep(-.03-bl,.02+bl,d)-1.+.42*exp(-pow((d-.038)/(.022+bl*.6),2.));}
    void main(){float n1=texture2D(uFx,vW*1.7+vD.y).b-.5,n2=texture2D(uFx,vW*5.3).b-.5,k=vD.z;ujaevn=(texture2D(uFx,vW*.55).b-.5)*2.+n1;vec2 u=vU+vec2(n1,n2)*.03;
      float bl=uSandet*(.008+.05*k),e=.012,h=flade(u,bl);vec2 g=vec2(flade(u+vec2(e,0.),bl)-h,flade(u+vec2(0.,e),bl)-h)/e*.045;float c=cos(vD.w),s=sin(vD.w);g=vec2(g.x*c-g.y*s,g.x*s+g.y*c);
      float ly=clamp(-dot(g,normalize(uKeyD.xz))*1.1,-.75,1.1),ned=max(-h,0.);
      // hvor meget der er tilbage: sneen fylder aftrykket til sidst, og vinden glatter sandet fra første sekund
      float a=mix(1.-smoothstep(.42,1.,k),pow(1.-k,.9),uSandet)*uDyb;
      // er der sne eller sand her? Det samme regnestykke som i gulvet (gfx.js)
      float jo=max(texture2D(uD,vW/(float(textureSize(uD,0).x)/6.)).a,uKlit),f1=texture2D(uFx,vW*.061).b,f2=texture2D(uFx,vW*.33+.2).b;
      float sn=texture2D(uFx,vW*.09).b*.6+texture2D(uFx,vW*.41+.3).b*.5,da=smoothstep(0.,.24,jo*1.55-.52+(f1-.5)*.75+(f2-.5)*.35);
      da=max(da,smoothstep(1.02-uSne*.78,1.2-uSne*.62,sn)*step(.001,uSne));if(uSandet>.5)da=uSne>-1.&&uKlit>.5?1.:max(da,smoothstep(.2,.42,jo+(f1-.5)*.5+(f2-.5)*.3));
      a*=da*smoothstep(.36,.3,max(abs(vU.x),abs(vU.y)));if(abs(vD.x)<.5)a*=.5*smoothstep(.34,.0,abs(vU.x));if(a<.01)discard;
      vec3 bund=mix(vec3(.1,.17,.36),vec3(.4,.33,.28),uSandet),v=mix(vec3(1.),bund*(1.+n2*.3),ned)*(1.+ly*mix(.75,.8,uSandet));
      gl_FragColor=vec4(mix(vec3(1.),clamp(v,.06,1.9),a)*.5,1.);}`});
  net=new T.Mesh(g,M);net.frustumCulled=false;net.renderOrder=1;I.scene.add(net)}
function saetAftryk(x,y,a,s){const i=n++%AFTRYK.antal;brugt=Math.min(AFTRYK.antal,brugt+1);P.array.set([x,y,a,ur],i*4);D.array.set([s,(n*.618)%1],i*2);for(const b of[P,D]){b.addUpdateRange(i*b.itemSize,b.itemSize);b.needsUpdate=true}net.geometry.instanceCount=brugt}
/* kaldes fra gfx.js, når helten er tegnet. G er den samme hele tiden, så et nyt sted kendes på, at banen (G.g) er en ny. c er figuren, eller ingenting, når helten er i en anden skikkelse */
function helt(c,p,G,dt){if(window.KLIP&&KLIP.aaben)return;
  if(bane!==G.g){bane=G.g;fod=rul=null;n=brugt=0;if(net){net.geometry.instanceCount=0;net.visible=false}}
  const k=aftrykSlags(G.theme),K=AFTRYK[k];if(!K)return;if(!grafDel('fodspor')){if(net)net.visible=false;n=brugt=0;fod=rul=null;return}if(!net)bygAftryk();net.visible=true;U.uSandet.value=k==='sand'?1:0;U.uLiv.value=K.liv;U.uDyb.value=K.dybde;
  ur+=dt/(k==='sne'&&vejret()==='sne'?K.falder:1);U.uNu.value=ur;
  if(!net.userData.v){net.userData.v=1;net.onAfterRender=()=>{P.clearUpdateRanges();D.clearUpdateRanges()}}
  if(!c||!c.bn||!c.g.visible||p.dead||p.ligger>0||p.hojt>0||dt<=0){fod=null;return}
  if(p.dash>0){rul=rul||{x:p.x,y:p.y};const l=Math.hypot(p.x-rul.x,p.y-rul.y),m=Math.min(12,Math.floor(l/AFTRYK.rende)),a=Math.atan2(p.y-rul.y,p.x-rul.x);for(let i=0;i<m;i++){rul.x+=Math.cos(a)*AFTRYK.rende;rul.y+=Math.sin(a)*AFTRYK.rende;if(aftrykHer(G,rul.x,rul.y))saetAftryk(rul.x,rul.y,a,0)}fod=null;return}rul=null;
  fod=fod||{};for(const s of['L','R']){const b=c.bn['foot'+s],t=c.bn['toe'+s];if(!b||!t)continue;const m=b.matrixWorld.elements,q=t.matrixWorld.elements,y=Math.min(m[13],q[13])-c.g.position.y,f=fod[s]||(fod[s]={lav:y,foer:y,nu:y,ur:0,oppe:0,x:1e9,y:1e9});
    // lav er det laveste, foden har været det seneste halve til hele sekund, så en dyb stilling (et rul eller et hvil) ikke bliver ved med at tælle. Foden er løftet, når den er et stykke over, og lander, når den er nede igen. De 8 cm giver plads til, at foden efter et rul har ligget lidt dybere end i løb
    f.nu=Math.min(f.nu,y);if((f.ur+=dt)>.5){f.ur=0;f.foer=f.nu;f.nu=y}f.lav=Math.min(f.foer,f.nu);if(y>f.lav+.13)f.oppe=1;else if(f.oppe&&y<f.lav+.08){f.oppe=0;const x=(m[12]+q[12])/2,z=(m[14]+q[14])/2;if(Math.hypot(x-f.x,z-f.y)>AFTRYK.taet&&aftrykHer(G,x,z)){f.x=x;f.y=z;saetAftryk(x,z,Math.atan2(q[14]-m[14],q[12]-m[12]),s==='R'?1:-1)}}}}
return{helt,get nyeste(){return Array.from({length:Math.min(60,brugt)},(_,i)=>{const k=(n-1-i+AFTRYK.antal)%AFTRYK.antal;return[D.array[k*2],P.array[k*4],P.array[k*4+1],P.array[k*4+3]]})},get antal(){return brugt},get net(){return net}}
})();
