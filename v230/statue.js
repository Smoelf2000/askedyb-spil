/* DREADKNELL: statuen af helten på pladsen i lejren. Den bliver rejst i det sidste billede af slutfilmen (film.js), uanset hvad man har valgt, og står der bagefter.
   Det er heltens egen figur med det tøj og det våben, han bærer, når man kommer til lejren: figuren stilles op én gang (hentes i LOOK), og alle dens punkter lægges fast i sten, så den koster det samme som en hvilken som helst anden ting.
   lejrby.js sætter soklen (tingen med helt:1), når STENHELT.min() er sand. Indtil da står den gamle, slidte statue der. Under slutfilmen er soklen tom, til den bliver rejst.
   Er figuren ikke hentet endnu, står soklen alene så længe. Prøves og ses med node tools/film.js */
window.STENHELT=(()=>{
  'use strict';
  const SKALA=1.35,TOP=.84,LAEN=1.12,A=1.95;   // soklens størrelse og højde, hvor langt statuen ligger tilbage, før den rejses, og hvor den kigger hen (mod pladsen og bålet)
  const LOEFT=.5;   // hvor langt i bevægelsen h_raise figuren står: våbnet er løftet. Jægeren sigter med buen i stedet
  let g=null,led=null,m=null,mat=null,rebMat=null,reb=[],key='',vent='',v=1,sted=null;
  const T=()=>THREE,I=()=>GFX.inner;
  /* har man afsluttet historien med den her helt? Det sidste valg tages i lejren, når Lytteren er faldet, og så følger slutfilmen */
  const min=()=>!!(H&&(window.udenStatue&&udenStatue()||byTrin()>4&&(H.ch||{})[STORY[STORY.length-1].id]));
  const noegle=()=>H.cls+HELT3D.til(H.cls).noegle()+VAABEN.navn(LOOK.vaaben(H.cls,H))+VAABEN.skjold().q;

  /* lyshed for hvert punkt, læst i figurens billede, så ansigt, søm og spænder kan ses i stenen */
  function lyshed(tex,uv,n){const i=tex&&tex.image,ud=new Float32Array(n).fill(.5);if(!i||!uv)return ud;const c=document.createElement('canvas'),S=c.width=c.height=512,x=c.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0,S,S);const d=x.getImageData(0,0,S,S).data;let sum=0;
    for(let k=0;k<n;k++){const a=Math.floor((uv.getX(k)%1+1)%1*(S-1)),q=(uv.getY(k)%1+1)%1,b=Math.floor((tex.flipY?1-q:q)*(S-1)),o=(b*S+a)*4;sum+=ud[k]=(d[o]*.3+d[o+1]*.59+d[o+2]*.11)/255}
    const mid=sum/n||.5;for(let k=0;k<n;k++)ud[k]=clamp(.5+(ud[k]-mid)*1.1,.1,1);return ud}
  /* figuren i sten: hver del (krop, rustning, våben) regnes om til faste punkter i ét net */
  function hug(){const X=HELT3D.til(H.cls),p=figurAf(H,0,0,0),f=LOOK.lav(p),t=T();if(!f)return null;I().scene.remove(f.g);for(const s in f.spor||{})I().scene.remove(f.spor[s].m);
    f.K.idle='h_calm';f.styr(p,0,1/30);if(f.K.bue)f.opT=f.slT=9;else f.play('h_raise',1,{fuld:1,hold:1,ind:.01,map:()=>LOEFT});for(let i=1;i<60;i++)f.styr(p,i/30,1/30);f.mesh.skeleton.update();
    const P=[],N=[],C=[],IX=[],v1=new t.Vector3(),n1=new t.Vector3(),mx=new t.Matrix4(),n3=new t.Matrix3(),B=f.mesh.skeleton.boneMatrices,VF=VAABEN.FIG[VAABEN.fil(LOOK.vaaben(H.cls,H)||{})];
    const del=(o,tex)=>{const G=o.geometry,ps=G.attributes.position,no=G.attributes.normal,si=o.isSkinnedMesh&&G.attributes.skinIndex,sw=G.attributes.skinWeight,L=lyshed(tex,G.attributes.uv,ps.count),co=!tex&&G.attributes.color,start=P.length/3;if(!si){mx.copy(o.matrixWorld);n3.getNormalMatrix(mx)}
      for(let i=0;i<ps.count;i++){v1.fromBufferAttribute(ps,i);n1.fromBufferAttribute(no,i);
        if(si){const e=mx.elements;e.fill(0);for(let j=0;j<4;j++){const w=sw.getComponent(i,j);if(!w)continue;const b=si.getComponent(i,j)*16;for(let q=0;q<16;q++)e[q]+=B[b+q]*w}n3.setFromMatrix4(mx)}
        v1.applyMatrix4(mx);n1.applyMatrix3(n3).normalize();P.push(v1.x,v1.y,v1.z);N.push(n1.x,n1.y,n1.z);
        // sten: grå, mørkere i det mørke og en smule irret og varm, hvor regnen løber
        const l=co?clamp(.3+(co.getX(i)+co.getY(i)+co.getZ(i))*.5,.2,.8):L[i],s=.17+l*.3,r=.5+.5*Math.sin(v1.x*9+v1.y*3.1)*Math.sin(v1.z*8-v1.y*2.3);C.push(s*(1+r*.05),s,s*(.97-r*.05))}
      const ix=G.index,L0=G.userData.let&&G.userData.let[GFX.q>1?0:1]||[0,ix.count],om=!si&&mx.determinant()<0;for(let i=L0[0];i<L0[0]+L0[1];i+=3){const a=ix.getX(i)+start,b=ix.getX(i+1)+start,c=ix.getX(i+2)+start;IX.push(a,om?c:b,om?b:c)}};
    del(f.mesh,X.tex[0]);if(f.gm)del(f.gm,null);for(const o of f.loes)del(o,(o===(f.w.L||{}).m&&f.K.skjold?VAABEN.FIG.skjold:VF||{}).tex?.[0]);
    const q=new t.BufferGeometry(),c=P.length/3,M=new Uint8Array(c*4);for(let i=0;i<c;i++)M[i*4]=225;
    q.setAttribute('position',new t.Float32BufferAttribute(P,3));q.setAttribute('normal',new t.Float32BufferAttribute(N,3));q.setAttribute('color',new t.Float32BufferAttribute(C,3));q.setAttribute('aMat',new t.BufferAttribute(M,4,true));q.setIndex(new t.BufferAttribute(c>65535?new Uint32Array(IX):new Uint16Array(IX),1));
    if(f.gm)f.gm.geometry.dispose();if(f.gmat)f.gmat.dispose();f.mesh.skeleton.dispose();f.slut();return q}

  /* stiller den op, når alt til figuren er hentet. Kaldes hvert billede i lejren */
  function klar(){if(!sted||!window.HELT3D||!GFX.inner.scene)return;const X=HELT3D.til(H.cls);if(!X){if(vent!==H.cls){vent=H.cls;HELT3D.hent(H.cls).catch(()=>{vent=''})}return}
    const w=LOOK.vaaben(H.cls,H),t=T(),har=!w||!VAABEN.navn(w)||!!VAABEN.til(w,()=>{});if(!har&&performance.now()-(sted.t0=sted.t0||performance.now())<3000)return;   // kan våbnet ikke hentes, står han uden
    if(!g){g=new t.Group();led=new t.Group();g.add(led);mat=I().charMat([.05,.06,.075],{cut:1});I().scene.add(g)}
    const k=noegle()+har;if(k!==key){const q=hug();if(!q)return;key=k;if(m){m.geometry.dispose();led.remove(m)}m=new t.Mesh(q,mat);m.castShadow=m.receiveShadow=true;m.position.z=.22;led.add(m)}
    g.position.set(sted.x,TOP*SKALA+(sted.h||0),sted.y);g.rotation.y=Math.PI/2-A;g.scale.setScalar(SKALA);led.position.z=-.22;sted.klar=1}
  function saet(){if(!g)return;g.visible=!!(sted&&sted.klar&&v>0&&G.area==='camp');led.rotation.x=-LAEN*(1-v)}
  function tik(){if(!sted)return;if(!sted.klar||!key)klar();saet()}

  /* rejses: v går fra 0 (ligger tilbage i rebene) til 1 (står). folk er dem, der trækker */
  const frem=a=>({x:Math.cos(A+a),y:Math.sin(A+a)});
  function rebene(folk){if(!g||!folk){for(const r of reb)I().scene.remove(r);reb=[];return}const t=T();
    folk.forEach((n,i)=>{let r=reb[i];if(!r){rebMat=rebMat||I().charMat([.06,.05,.03]);const q=new t.CylinderGeometry(.022,.022,1,5).translate(0,.5,0).toNonIndexed(),c=q.attributes.position.count,C=new Float32Array(c*3),M=new Uint8Array(c*4);for(let j=0;j<c;j++){C.set([.3,.2,.1],j*3);M[j*4]=230}q.setAttribute('color',new t.BufferAttribute(C,3));q.setAttribute('aMat',new t.BufferAttribute(M,4,true));r=reb[i]=new t.Mesh(q,rebMat);r.castShadow=true;r.frustumCulled=false;I().scene.add(r)}
      g.updateMatrixWorld(true);const a=new t.Vector3(i%2?.16:-.16,1.3,.3).applyMatrix4(led.matrixWorld),b=new t.Vector3(n.x+(sted.x-n.x)*.12,.98,n.y+(sted.y-n.y)*.12);r.position.copy(b);r.scale.set(1,a.distanceTo(b),1);r.quaternion.setFromUnitVectors(new t.Vector3(0,1,0),a.sub(b).normalize());r.visible=g.visible})}
  HOOK.push(t=>{if(t==='build'||t==='enter'){rebene();sted=G.area==='camp'?G.props.find(p=>p.helt):null;if(sted)sted.klar=0;v=window.udenStatue&&udenStatue()?0:1;if(g)g.visible=false}if(t==='tick')tik()});
  return{SKALA,min,tik,frem,rebene,get sted(){return sted},get v(){return v},set v(x){v=x;saet()},get g(){return g},A}})();
