/* DREADKNELL: dobbelttryk på pindens side drikker en eliksir, så den anden hånd kan blive ved med at slå. Begge tryk skal være korte og blive på stedet, og der drikkes først, når det andet er løftet.
   Derfor tæller det ikke at slippe pinden og gribe den igen, og heller ikke et tryk på ordene nederst. Er der næsten fuldt af både liv og mana, sker der ingenting, så et uheld ikke koster en flaske.
   ms er, hvor længe et tryk må vare, og hvor længe der må gå mellem de to. px er, hvor langt fingeren må glide, og hvor langt der må være mellem trykkene. Kan slås fra under Styring (DB.opt.dobtryk). Prøves med tools/t-dobbelttryk.js og node tools/dobbelttryk.js 852 393 */
'use strict';
const DOBTRYK={ms:[200,280],px:[14,60],liv:.8,mana:.3};let dobN=null,dobS=null;
const dobMangler=()=>{const p=G.p;return!!p&&!p.dead&&(p.hp<S.hp*DOBTRYK.liv||p.mp<S.mp*DOBTRYK.mana)};
const dobOrd=(x,y)=>{const n=$('tale');if(n.hidden)return false;const b=grect(n);return x>b.left&&x<b.right&&y>b.top&&y<b.bottom};
function dobNed(e){const x=gx(e),y=gy(e);dobN=null;if(DB.opt.dobtryk===false||e.pointerType==='mouse'||G.mode!=='play'||FILM||!STYR.side(x)||dobOrd(x,y)){dobS=null;return}dobN={id:e.pointerId,x,y,t:e.timeStamp}}
function dobFlyt(e){const q=dobN;if(q&&q.id===e.pointerId&&Math.hypot(gx(e)-q.x,gy(e)-q.y)>DOBTRYK.px[0]*UI)dobN=dobS=null}
function dobOp(e){const q=dobN,s=dobS;if(!q||q.id!==e.pointerId)return;dobN=dobS=null;if(e.type!=='pointerup'||e.timeStamp-q.t>DOBTRYK.ms[0]||G.mode!=='play'||FILM)return;
  if(s&&q.t-s.t<=DOBTRYK.ms[1]&&Math.hypot(q.x-s.x,q.y-s.y)<=DOBTRYK.px[1]*UI){if(dobMangler())press('pot')}else dobS={x:q.x,y:q.y,t:e.timeStamp}}
cv.addEventListener('pointerdown',dobNed);cv.addEventListener('pointermove',dobFlyt);for(const n of['pointerup','pointercancel'])cv.addEventListener(n,dobOp);
