/* Askedyb: malede billeder af udstyr. Hvert ark er et gitter på 4x4, klippet ud af kilder/ikoner/ med tools/ikoner.py.
   Et nyt ark: læg billedet i kilder/ikoner/arkN.jpg, kør værktøjet, og skriv navnene her. Navnet er tingens form (ic i BASES) og trinnet.
   En unik ting får sit eget billede, når dens navn (n i UNI) står i arket. Til arkene er hentet, vises spillets gamle figur. */
window.IKON=(()=>{
'use strict';
const ARK={1:['sabre0','sabre1','sabre2','sword0', 'axe0','great0','staffh0','staffh1', 'helm0','helm1','helm2','mail0', 'mail1','mail2','glove0','glove1'],
  2:['N_w00','N_w10','N_w20','staffh2', 'F_w00','F_w10','F_w20','boot0', 'boot1','amulet0','ring0','rubin', 'safir','topas','smaragd','ametyst'],
  /* kampknapperne: hele små malerier, lavet af tools/evneikoner.py ud fra kilder/ikoner/evner.json */
  e1:['ev_multi','ev_gennem','ev_regn','ev_faelde','ev_spring','ev_falk','ev_jagt','ult_falk','vaern_falk','ev_spyd','ev_ribben','ev_draen','ev_forband','ev_haand','ev_haer','ev_lig'],e2:['ev_spin','ev_knives','ev_storm','ev_leap','ev_nova','ev_twin','ult_weaver','vaern_weaver','ev_bash','ev_charge','ev_quake','ev_holy','ev_cry','ev_pillar','ult_knight','vaern_knight'],e3:['ev_ball','ev_meteor','ev_ashes','ev_ice','ev_chain','ev_prison','ev_raise','ult_witch','vaern_witch','ult_binder','vaern_binder','rul','klo','snak','tom','laas'],
  /* vejene fra niveau 30: evnen, den ultimative evne og mærket for hver vej, begge former på én gang og niveau 40 (kilder/ikoner/veje.json) */
  e4:['ev_ildmoder','ult_ildmoder','ev_stormvinter','ult_stormvinter','ev_bladdanser','ult_bladdanser','ev_genganger','ult_genganger','ev_solridder','ult_solridder','ev_jernfaestning','ult_jernfaestning','ev_knoglekonge','ult_knoglekonge','ev_blodfyrste','ult_blodfyrste'],e5:['ev_skarpskytte','ult_skarpskytte','ev_flokfoerer','ult_flokfoerer','vej_ildmoder','vej_stormvinter','vej_bladdanser','vej_genganger','vej_solridder','vej_jernfaestning','vej_knoglekonge','vej_blodfyrste','vej_skarpskytte','vej_flokfoerer','begge','top40'],
  /* evnerne, der altid virker (kilder/ikoner/passive.json) */
  e6:['ev_sharp','ev_fast','ev_mark','ev_agile','ev_leech','ev_combo','ev_eye','ev_power','ev_rage','ev_brand','ev_iron','ev_vital','ev_thorn','ev_regen','ev_glow','ev_cast'],e7:['ev_cold','ev_well','ev_ward','ev_harvest','ev_hvaes','ev_marv','ev_rovblod','ev_haerf','ev_sjaele','ev_streng','ev_haandr','ev_letfod','ev_snild','ev_overlev','ev_kloer','ev_oerne'],
  /* den store knap hos folk og ved ting, og de seks forvandlinger (kilder/ikoner/fag.json, FAGB i knapper.js) */
  e8:['kn_moent','kn_hammer','kn_pot','kn_kiste','kn_map','kn_node','kn_byg','kn_hjul','kn_krog','kn_haand','kn_fgenf','kn_fkolos','kn_fmoder','kn_fkharn','kn_fmorvar','kn_fstemme'],
  /* menuens malede ikoner (e9) og de små tegn i præget guld (e10, gennemsigtige, dog er me_skade, me_liv og me_rust malede). Navnene efter fanerne i menuen ligger klar til resten af spillet */
  e9:['me_gear','me_tree','me_builds','me_char','me_quest','me_opt','me_svend','me_bog','me_pokal','me_tid','me_dragt','me_medalje','me_laas','me_stoev','me_baal','me_port'],
  e10:['me_skade','me_liv','gu_skjold','gu_draabe','gu_lyn','gu_kranie','gu_stoevle','me_rust','gu_skive','gu_oeje','gu_flamme','gu_stjerne','gu_laas','gu_tid','gu_krone','gu_kryds'],
  e11:['gu_vaabenskjold','gu_x','gu_plus','gu_flueben','gu_op','gu_venstre','gu_hoejre','gu_ud','gu_sp','gu_moenter','gu_hammer','gu_flaske','gu_fane','gu_bjerg','gu_pote','gu_klokke'],
  e12:['gu_kiste','gu_landkort','gu_lut','gu_gave','gu_bue','gu_krog','gu_hjul','gu_hus','gu_port','gu_bog','gu_ambolt','gu_lygte','gu_tale','gu_ring','gu_vaegt','gu_kompas'],
  3:['ild','is','jern','vind', 'torden','blod','nat','sol', 'sjael','potion','manadrik','coins', 'stoev','kort','bog','knebel'],
  /* de legendariske ting, i samme rækkefølge som teksterne i kilder/ikoner/legendariske.py */
  4:['Tusind nåle','Danserens fangarme','Den tredje hånd','Ligbålets glød','Tre brændte fingre','Vinterskridt','Ti nøgne fingre','Hjerteblod','Fire fjedre','Krybskyttens nøgle','Gravrøverens støvler','Stormens hove','Fanget torden','Den, der aldrig lander','Den ellevte klang','Tyvens sidste greb'],
  5:['Askefjed','Den, der falder','Knoglekongens scepter','Hærførerens le','Pilens øje','Jægerens hjørnetand','Den hule krone','Nattens hud','Sjælebryder','Faldet stjernesten','Kirkegårdens ring','Den stilles krone','Fakkelbærerens dragt','Det stoppede ur','Morvars sidste bøn','Klokkeknuser'],
  6:['Den tavse abbeds stav','Klokkerens høst','Klokkestrengen','Dybets øje','Sugende mørke','Råbets maske','Den forbandedes maske','Falkonerens hætte','Den sidste mands greb','Druknet ansigt','Skillingen fra det hinsides','Blodpagten','Utålmodighed','Bødlens håndtryk','Vandfaldets skridt','Kolossens greb'],
  7:['Hamskifterens tand','Klokkerens hammer','Ribbenskåben','Vægterens blik','Glødekappen','Lænken fra smedjen','Den andens ansigt','Kappen fra stormens øje','Søjlebærerens kåbe','Kåben af aske','Isdronningens krone','Stjernekappen','Såler uden skygge','Smeltedigelens le','Glødestreng','Kharns hjørnetænder'],
  8:['Smeltefyrstens dom','Essens hjerte','Tom ham','Rodens trin','Tordenens hæle','Ekko af i går','Slaggekongens krone','Askekongens kåbe','Natten før verden','Den sidste klokke','Stemmens strube','Den sidste høst','Himlens ryg','Den niende ed','Dykkerens hjelm','Rebslagerens greb'],
  9:['Ysras tidevand','Havnefogedens anker','Trefork af koral','Den, der høster havet','Harpens sidste streng','Rimulvens poter','Ringen, der svarer','Stjernetyderens øje','To skår af natten','Det sidste klokkeslag','Stjernetyderens stav','Den tavse måne','Buen, der lytter','brev','sortlys','noegle'],
  10:['De, der bliver siddende','Vejen tilbage','Kåben, ingen så','Vædderens pande','Muren, der husker','Ilden, der ikke sover','Gnisten i isen','Det brudte lys','Stjernerytterens støvler','Lænkede skridt','Krogen fra graven','Hornet, de døde hører','Den summende streng','Den, der venter','Byttets navn','fangjern']};
const S=160,N=4,PLADS={},B={},url={},geo={},tex={};
for(const a in ARK)ARK[a].forEach((n,i)=>{if(n)PLADS[n]=[a,i%N,i/N|0]});
/* trinnet inden for samme form: tingens slags, hvis den kendes. Unikke ting er af bedste slags, sæt af den midterste, og gamle ting følger deres niveau */
function trin(it){const t=(Object.values(BASES).find(t=>t.some(b=>b[1]===it.ic))||[]).filter(b=>b[1]===it.ic),n=t.findIndex(b=>b[0]===it.b);if(n>=0)return n;
  return clamp(it.q===4?2:it.q===3?1:Math.floor(((it.lv||1)+1)/3),0,Math.max(0,t.length-1))}
const navn=it=>!it?null:it.k==='gem'?it.g:PLADS[it.n]&&(B[PLADS[it.n][0]]||!PLADS[it.ic+trin(it)])?it.n:PLADS[it.ic+trin(it)]?it.ic+trin(it):null;
const her=n=>n&&PLADS[n]&&B[PLADS[n][0]]?n:null;
/* billedet til en ting, eller med et navn fra arkene. null, til arket er hentet */
const til=it=>bil(navn(it));
function bil(n){if(!her(n))return null;if(url[n])return url[n];const[a,x,y]=PLADS[n],c=document.createElement('canvas');c.width=c.height=S;c.getContext('2d').drawImage(B[a],x*S,y*S,S,S,0,0,S,S);return url[n]=c.toDataURL('image/png')}
/* feltet i arket, klar til drawImage: billede, x, y, bredde, højde */
const felt=n=>her(n)?[B[PLADS[n][0]],PLADS[n][1]*S,PLADS[n][2]*S,S,S]:null;
/* farven i et maleri, til skæret om knappen: gennemsnittet, gjort klart */
const farver={};
function farve(n){if(!her(n))return null;if(farver[n])return farver[n];const[a,x,y]=PLADS[n],c=document.createElement('canvas');c.width=c.height=8;const X=c.getContext('2d');X.drawImage(B[a],x*S+24,y*S+24,S-48,S-48,0,0,8,8);const d=X.getImageData(0,0,8,8).data,s=[0,0,0];for(let i=0;i<d.length;i++)if(i%4<3)s[i%4]+=d[i];
  const m=Math.max(...s,1),l=Math.min(...s);return farver[n]=`rgb(${s.map(v=>Math.round(((v-l*.7)/(m-l*.7||1))*235)).join()})`}
/* arkets overflade, når billedet ligger på jorden */
function arkflade(a,I){if(tex[a])return tex[a];const T=THREE,t=new T.Texture(B[a]);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;t.needsUpdate=true;return tex[a]=I.patch(new T.MeshStandardMaterial({map:t,emissiveMap:t,emissive:0xffffff,emissiveIntensity:.3,alphaTest:.45,roughness:.6,side:T.DoubleSide}),{})}
/* de ark, der kan falde bytte fra (e1 til e12 er knapper, evner, menuens tegn og bannerne). forud.js lægger dem på grafikkortet i mørket, og gfx.js prøvetegner et stykke bytte fra hvert */
const bytteark=()=>Object.keys(ARK).filter(a=>a[0]!=='e'&&B[a]);
const billeder=I=>bytteark().map(a=>arkflade(a,I).map);
let flade=null;const proever=I=>bytteark().map(a=>new THREE.Mesh(flade=flade||new THREE.PlaneGeometry(1,1),arkflade(a,I))).map(m=>(m.castShadow=true,m));
/* hvor stor en ting er på jorden. Billederne fylder deres felt helt forskelligt: et sværd er en tynd streg, en hjelm fylder næsten det hele. Derfor får hver slags sit eget mål,
   så ingen ting ser større ud end helten, der skal have den på. Uden ting er det guld og eliksirer */
const JORD={w:1.35,a:.88,h:.76,b:.78,g:.74,m:.62,r:.55,gem:.55},jordmaal=it=>it?JORD[it.k]||.7:.6;
/* på jorden ligger billedet som en flad ting, der hælder lidt mod kameraet */
function ting(l,I){const it=l.item,n=her(l.gold?'coins':l.pot?'potion':navn(it));if(!n)return null;const T=THREE,[a,x,y]=PLADS[n];
  if(!geo[n]){const g=geo[n]=new T.PlaneGeometry(1,1),u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,(x+u.getX(i))/N,1-(y+1-u.getY(i))/N)}
  const m=new T.Mesh(geo[n],arkflade(a,I));m.rotation.order='YXZ';m.scale.setScalar(jordmaal(it));m.castShadow=true;return m}
for(const a in ARK){const i=new Image();i.onload=()=>{B[a]=i;if(IKON.nyt)IKON.nyt()};i.src=`ikoner_${a}.webp`}
return{ARK,PLADS,trin,navn,til,bil,felt,farve,ting,JORD,jordmaal,billeder,proever,nyt:null}})();
