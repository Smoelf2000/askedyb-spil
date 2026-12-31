/* DREADKNELL del 2, akt 5, "Det, der gror i stilhed": seks kapitler, valget om det sidste fugleskræmsel, folkene på markerne og slutningen, som står åben.
   Svaret taler altid sandt, men det siger aldrig det hele. Lytteren er ikke død i nogen af slutningerne.
   Svarene fra del 1: m8 (Broks bror) afgør det tredje fugleskræmsel i k2 og det, Brok siger bagefter. i6 (Lytteren) afgør det allersidste billede. */
const hvFortalt=()=>(H.ch||{}).m8==='brok';
/* spørgsmålet i fugleskræmslet og svaret på det: [hvem, billede, ord] */
const HVBLOMST=[()=>[['Et barn, der sover','sjael','Er der noget under min seng?'],['Svaret','svaret','Ikke endnu.']],
  ()=>[['Broder Aske, der sover','aske','Kunne jeg have reddet dem?'],['Svaret','svaret','Én af dem.']],
  ()=>hvFortalt()?[['','','Det tredje fugleskræmsel er tomt. Der ligger kun lidt blåt støv i halmen.']]:[['Brok, der sover','brok','Sagde min bror noget?'],['Svaret','svaret','Han spurgte, om du levede.']]];
const HVSYLVE='Træd ikke på dem. De er lige faldet i søvn.\nMin mand sejlede ud med vores tre børn. Jeg spurgte, hvor mange senge jeg skulle rede. Den sagde fire. Den ene lille. Så jeg redte op.\nSå skulle den bruge flere. Nu har jeg redt så mange, at jeg ikke kan tælle dem.\nSover jeres børn tungt for tiden?';
function hvHistorie(){
Object.assign(PPL,{sylve:{n:'Sylve',look:'p_kone',tint:[.16,.4,.36,.8]}});
del2Historie(
  {id:'k1',n:'Støv på læberne',a:'camp',f:0,akt:5,go:'Tal med Edda i lejren',type:'talk',who:'edda',gave:{gem:2},hvorfor:'Klokken nåede at så noget, før den forsvandt.',
    say:'Børnene talte i søvne i nat. Alle sammen, på samme tid. De stillede spørgsmål.\nI morges havde de blåt støv på læberne. Det har jeg også. Jeg kan ikke huske, hvad jeg spurgte om. Det er det værste ved det.\nKlokken er væk, men den nåede at så noget. Gå ned, hvor havet løb hen.'},
  {id:'k2',n:'Spørgsmål, der ikke var til dig',a:'have',f:0,akt:5,go:'Luk øjnene på de tre store fugleskræmsler på De sorte marker',type:'touch',m:'hv_stor',s:1.05,lab:'Stort fugleskræmsel',num:3,amb:3,gave:{sp:1},hvorfor:'De gemmer på det, lejren spurgte om i søvne.',
    get end(){return hvFortalt()?['brok','Den kom også til mig i nat. Jeg havde ikke noget at spørge om. Det fik jeg svar på af dig.']:['brok','Jeg skulle have hørt det af dig.']}},
  {id:'k3',n:'Gartneren',a:'bedet',f:0,akt:5,go:'Find den, der passer markerne',type:'spor',saet:hvSylve,viser:[HVSYLVE],gave:{item:it(3)},hvorfor:'Nogen har redt op til alle dem, der sover.'},
  {id:'k4',n:'Sovesalen',a:'bedet',f:1,akt:5,mund:'svaret',go:'Væk de tre sovende',type:'touch',m:'hv_seng',s:1.05,lab:'En sovende',num:3,amb:3,gave:{up:1,gem:1},hvorfor:'De vågner ikke af sig selv.',
    ord:['De fryser ikke.','Jo, de drømmer. Om det, de spurgte om.'],
    end:['runa','Jeg har tegnet markerne, sådan som du fortalte om dem. Lygter på række, og en lys plet i midten.\nNede fra jorden ligner det marker. Ser man det oppefra, er det et fyr.\nOg stjernen over porten, den jeg ikke har givet et navn. Den er blevet større.']},
  {id:'k5',n:'Tre slag og ét',a:'bedet',f:2,akt:5,go:'Tænd ilden i Drivhuset, og hold den i gang, til Natsværmeren kommer',type:'hold',m:'hv_ildsted',s:1.1,lab:'Ildstedet i Drivhuset',sec:34,gave:{sp:1},hvorfor:'Et møl kan ikke lade en ild være i fred.',
    end:['runa','Jeg har talt på klokken hele natten. Tre slag, og så ét. Det er ikke en melodi. Det er en samtale.\n“Er der nogen?” Tre ord. Det var det første, Lytteren sagde.\nOg så ét ord til. “Ja.” Den svarer ikke os. Den svarer på et gammelt spørgsmål. Svaret har bare haft lang vej.']},
  {id:'k6',n:'Natsværmeren',a:'bedet',f:3,akt:5,go:'Fæld Natsværmeren i Det store bed',type:'boss',k:'natsvaermer',gave:{item:it(4)},hvorfor:'Den henter spørgsmålene hos dem, der sover.',
    end:['svaret','Nogen hos jer spurgte, om der var nogen. Det har ingen andre spurgt mig om.\nJeg gik med det samme. Der er langt.'],
    valg:{who:'edda',n:'Det sidste fugleskræmsel',t:'Ét fugleskræmsel har stadig øjnene åbne. Det venter på ét spørgsmål, og det vil svare sandt.\nMan kan også lukke dem.',o:[
      ['Spørg, hvor langt der er igen','hv_spoerg','Der går lang tid. Så siger det: “Ikke så langt, som der var.”\nØjnene går ud, men svaret bliver i dig: +15 % chance for sjældne fund, og dine evner er 6 % hurtigere klar, for altid.',{mf:15,cdr:6}],
      ['Luk dets øjne','hv_luk','Du lukker øjnene på det, ét ad gangen. Det når at sige det halve af et ord. Så er der mørkt over marken, og for første gang er det bare almindeligt mørke.\nAlmindeligt mørke: +8 % skade og +2 liv i sekundet for altid.',{ed:8,reg:2}]]}});
KENDT.push(['k1','Klokken var et frø. Den drak havet for at vande noget, der gror under bunden.','Edda'],['k2','Den hører, hvad vi spørger om, når vi sover. Den svarer altid sandt.','Svaret'],['k3','Markerne bliver passet af en, der spurgte, hvor mange senge hun skulle rede.','Sylve'],['k4','Set oppefra er markerne ikke marker. De er et fyr.','Runa'],['k5','“Er der nogen?” spurgte Lytteren engang. Det her er svaret. Det har haft lang vej.','Runa'],['k6','Det er på vej. Der er langt endnu, men ikke så langt, som der var.','Svaret']);
nyeOpgaver(
  {id:'hv1',who:'ylva',open:'have',n:'Lys på glas',t:'Der gror svampe dernede, der lyser, også når de er plukket. Skaf mig fire. Så slipper jeg for at købe olie til min lygte, og du slipper for at høre på mig.',type:'touch',a:'have',f:0,m:'hv_svamp',s:1.3,lab:'En lyssvamp',go:'Pluk lyssvampe',num:4,amb:2,r:{item:it(3),gold:420},d:'De lyser stadig. Den ene lyser ad mig, tror jeg.'},
  {id:'hv2',who:'brok',open:'have',n:'Den tungeste krukke',t:'En af vandbærerne er dobbelt så stor som de andre. Den har båret i så lang tid, at krukken er groet fast. Nogen skal tage den af ryggen på den.',type:'bounty',a:'have',f:0,k:'hv_vand',name:'Den, der aldrig satte fra sig',mods:['sej','staerk'],sc:1.4,hp:2.6,r:{up:1,gold:440},d:'Ler. Bare brændt ler. Jeg troede, at det var noget særligt. Det var det måske også.'},
  {id:'hv3',who:'tove',open:'have',n:'Ikke en lyd',t:'En jæger, der larmer, er bare en, der går tur. Fæld fem klokkeskræmsler, før de når det fjerde slag. Så ved jeg, at du kan gå stille.',type:'ev',ev:'kill',ok:e=>hvArt(e)==='klokke'&&!e.kaldt,num:5,go:'Fæld klokkeskræmsler, før de slår det fjerde slag',r:{item:it(3,'b'),gem:1},d:'Fem. Jeg hørte ingenting. Det er det pæneste, jeg kan sige om nogen.'});
landFolk('have',
  {id:'silje',n:'Silje',look:'p_sigrid',tint:[.3,.4,.24,.8],ved:fp('have',244,118),ting:[['hv_kasse',1.7,-1.1,.8,1],['saek',-1.4,-.9,1],['candles',-1,-1.4]],
    hej:'Hvisk. Nej, det gør ikke noget, hun hører det alligevel ikke.',ord:['Jeg samler urter. Dernede hvor de andre sover, tør jeg ikke plukke.'],
    efter:['Hun skælder ud over, at jeg har ladet hende sove. Hele dagen. Det er det bedste, jeg har hørt.','Hun spørger stadig om alt. Nu spørger hun bare mig.'],
    q:{id:'l_silje',n:'Det rigtige svar',t:'Min søster ligger i et af bedene, og hun vil ikke vågne. Jeg har rusket i hende og råbt og sunget. Hun mumler det samme igen og igen.\nJeg kan ikke høre, hvad det er. Jeg er for tæt på til at høre det.\nFind ud af, hvad hun spurgte om. Og giv hende så et bedre svar end det, hun fik.',
      ja:'Hun ligger i nærheden af møllen. Læg øret helt ned til munden.',nej:'Så bliver jeg siddende. Hun skal ikke ligge her alene.',imens:'Hører du hende? Hun mumler stadig.',r:{sp:1},
      trin:[{k:'find',go:'Læg øret til Siljes søster',ved:[fp('have',452,96)],m:'hv_seng',s:1.05,lab:'Siljes søster',amb:3,ord:['Hun mumler uden at åbne øjnene: “Kommer jeg til at savne hende hele livet?” Og så, med en anden stemme: “Ja.”']},
        {k:'dom',go:'Fortæl Silje, hvad hendes søster fik at vide',t:'Vores mor døde i vinter. Så det var dét, hun spurgte om.\nDet er jo sandt. Hvad skal jeg sige, der er bedre end sandt?',o:[
          ['Ja, men ikke alene','“Ja. Og det gør jeg også. Så er vi to om det.” Det hviskede jeg. Hun åbnede øjnene og spurgte, om der var mere suppe. Tag det her. Jeg fandt det i hendes seng, og ingen af os vil have det.'],
          ['Nej, det går over','Jeg sagde, at det går over. Hun åbnede øjnene med det samme og sagde, at jeg lyver. Så skændtes vi, til hun græd, og så grinede hun. Det virkede. Tag det her, og gør aldrig sådan igen.']]}]}},
  {id:'lauge',n:'Lauge',look:'p_gammel',tint:[.36,.3,.44,.8],ved:fp('have',420,220),ting:[['bench',1.5,-1.2,1,1],['candles',-1.1,-1],['krukke',-1.6,-.4,.8]],
    hej:'Sssh! Nej, tal bare. Du er alligevel en halv tone for lav.',ord:['Jeg har stemt klokker i fyrre år. En ren tone er en ærlig tone. Det troede jeg.'],
    efter:['Jeg har smidt gaffelen i dammen. Den sagde plask. Det var rent.','Så de lyver ikke. Det gør det kun værre, det, de siger.'],
    q:{id:'l_lauge',n:'Den falske tone',t:'Jeg stemmer klokker. Fugleskræmslerne herude har klokker på, og de påstår, at de aldrig lyver.\nEn løgner kan høres. Der er altid én tone, der er falsk. Jeg har ledt i elleve år, og de er rene, hver eneste. Det kan ikke passe!\nSlå på tre af dem for mig. Dine ører er friske.',
      ja:'Her er min stemmegaffel. Hold den op til øret, og slå så på klokken.',nej:'Elleve år. Så kan det vel vente til i morgen.',imens:'Slå blidt. Og hold gaffelen tæt på.',r:{item:it(3,'m')},
      trin:[{k:'find',go:'Slå på de syngende klokker',ved:[fp('have',356,96),fp('have',516,232),fp('have',390,284)],m:'hv_smaa',s:2.1,lab:'Syngende klokker',amb:2,ord:['Klokken synger klart. Gaffelen ved dit øre synger næsten det samme.','Igen er der lidt imellem de to. Altid lige meget, og altid til samme side.','Tre klokker har samme rene tone. Kun gaffelen er for sig selv.']},
        {k:'dom',go:'Fortæl Lauge, hvad du hørte',t:'Nå? Sig det. Var der én? Bare én, der var falsk?',o:[
          ['Det er din stemmegaffel','Giv mig den. Nej. Nej! Den har jeg stemt hver klokke i tre sogne efter. Elleve år. Så var det mig. Hør, hvor pænt de synger, når man lader være med at rette på dem. Tag min amulet. Den larmer heldigvis ikke.'],
          ['De er alle sammen rene','Alle sammen. Så er der ikke en løgn på hele marken. Jeg slog selv gaffelen mod knæet bagefter, bare for at høre noget, der var forkert. Og ved du hvad? Det var den. Det var min egen! Tag min amulet. Jeg må sidde lidt.']]}]}});
}

/* ---------- Kapitlerne undervejs ---------- */
{const progress0=progress;progress=function(q,n=1){if(q.id==='k2'&&del2()){const i=qs('k2').n,L=HVBLOMST[i];if(L&&qs('k2').s===1)later(.2,()=>{for(const[h,f,o]of L())tale(h,f,o)})}return progress0(q,n)}}
/* Sylve går mellem lygterne på den første etage */
function hvSylve(q){const[p]=steder(1,q);if(!p)return;const n=npcAt('sylve',p.x,p.y,'enc','Tal med hende');n.mark='?';n.tegn='klar';n.quest=q;G.props.push({m:'hv_sengtom',x:p.x+1.6,y:p.y-1.1,r:.6,s:1});const k={x:p.x,y:p.y,q:q.id};G.markers.push(k);
  n.enc=()=>{if((H.q.k3||{}).s!==1)return tale('Sylve','sylve',pick(['Den ene lille står stadig tom.','Læg dig ikke. Du ser træt ud, men læg dig ikke.']),1);
    dialog({who:'Sylve',face:'sylve',title:q.n,text:HVSYLVE,opts:[['Ja. Jeg vækker dem',()=>{if((H.q.k3||{}).s!==1)return;G.markers=G.markers.filter(m=>m!==k);delete n.mark;delete n.tegn;complete(q)}],['Jeg kommer tilbage',null,1]]})}}
/* det, Svaret siger, når man går ind et sted. Hver linje høres én gang */
const HVSIG={have:'Det er dit hjerte. Det kan man godt høre.',bedet:'Der er plads. Der er altid plads.',lygtekaelder:'Den er ikke ond. Den er sulten.'},HVFALD=['Nej. Ikke endnu.','Du rejser dig igen.','Det gjorde ondt. Ja.'];
HOOK.push(t=>{if(!H||!G.p||!del2())return;
  if(t==='enter'&&G.f===0&&HVSIG[G.area]&&storyOn()&&!qdone('k6')){const id='hv-'+G.area;H.hoert=H.hoert||{};if(!H.hoert[id]){H.hoert[id]=1;later(3.5,()=>svaret(HVSIG[G.area],0))}}
  if(t==='die'&&hvHer()&&storyOn()&&!qdone('k6'))svaret(HVFALD[(H.deaths||0)%3])});

/* ---------- Slutningen ----------
   Når den sidste blomst er valgt, er det aften i Askeporten. Ordene løber som tale, og billederne følger dem: tre slag og ét, og så har alle ved bålet to skygger. */
const HVSLUT=()=>[['','','De sovende er vågnet og gået hjem. Kun de fire første senge var aldrig blevet brugt.'],['','','Svaret havde sagt, hvor mange Sylve skulle rede. Det havde aldrig sagt, at nogen kom.'],['','','Nu sidder hun ved bålet, og Gerda rækker hende en skål suppe uden at spørge om noget.'],
  ['Edda','edda','Hør.'],['','','Tre slag. Og så ét.'],['Edda','edda','Den kommer ikke fra havet denne gang.'],['','','Runa går fra kikkerten uden at tørre linsen af. Hun siger ikke noget. Hun peger på jorden.'],['','','Alle ved bålet har to skygger. Kun den ene kommer fra ilden.'],
  ['','','Der er langt endnu. Men der er ikke så langt, som der var.'],
  ...((H.ch||{}).i6==='tavshed'?[['','','Langt mod nord står tårnet. Øjet er lukket. Noget løber ned fra det, og sneen smelter, hvor det falder.']]:[['','','Langt mod nord løfter nogen hovedet i mørket. Og for første gang siger det noget med sine egne ord: “Er det til mig?”']])];
{const choose0=choose;choose=function(q,c){const r=choose0(q,c);if(q.id==='k6'&&del2())hvSlutStart();return r}}
function hvSlutStart(){G.hvEnd={t:0,slag:-1,skygge:0};for(const[h,f,o]of HVSLUT())tale(h,f,o);hvLejr();goal();marks();persist()}
/* Sylve flytter ind og planter noget bag muren */
function hvLejr(){if(!G.safe||G.area!=='camp'||(G.npcs||[]).some(n=>n.id==='sylve'))return;const m=luft(19.6,24.6),c=typeof taet==='function'?taet(m,.8):m,n=npcAt('sylve',c.x,c.y,'enc','Kom fra De sorte marker');n.a=Math.atan2(ILDX().y-c.y,ILDX().x-c.x);const b=taet({x:c.x-2.2,y:c.y+1.4},1);G.props.push({m:'hv_gulerod',x:b.x,y:b.y,r:.5,s:1});
  n.enc=()=>{n.nr=((n.nr??-1)+1)%3;tale('Sylve','sylve',['Jeg har sået noget bag muren. Gulerødder. Helt almindelige gulerødder.','De siger ingenting. Jeg har lyttet hele morgenen.','Jeg har redt fire senge i mit telt. Det er bare en vane.'][n.nr],1)}}
const ILDX=()=>luft(23.1,22.5);
HOOK.push((t,d)=>{if(!H||!G.p)return;if(t==='build'){if(del2()&&qdone('k6')&&(H.ch||{}).k6)hvLejr();return}
  const E=t==='tick'&&G.hvEnd;if(!E)return;const o=tales[0]&&tales[0].t;
  if(E.slag<0&&(o==='Tre slag. Og så ét.'||E.hoert&&o!=='Hør.'))E.slag=0;if(o==='Hør.')E.hoert=1;
  if(E.slag>=0&&E.slag<9){const s=E.slag;E.slag+=d;[.1,.85,1.6,3.1].forEach((v,i)=>{if(s<=v&&E.slag>v){const I=ILDX();if(SFX.klokke)SFX.klokke();ring(I.x,I.y,i<3?6:12,HVX.c,HVX.lc,1,i<3?.8:1.6);shake=Math.max(shake,i<3?3:8)}})}
  if(/to skygger/.test(o||''))E.lys=1;if(E.lys)E.skygge=Math.min(1,E.skygge+d*.35)});
/* den anden skygge: lang og blålig, væk fra et lys, der ikke er der */
window.hvSlutTegn=X=>{const E=G&&G.hvEnd;if(!E||!E.skygge||!G.p||G.area!=='camp')return;const a=.45,q=E.skygge;for(const n of[G.p,...G.npcs.filter(n=>dist(n,G.p)<11).sort((a,b)=>dist(a,G.p)-dist(b,G.p)).slice(0,8)])for(let i=0;i<9;i++){const d=(.25+i*.3)*(.4+.6*q);X.db.add(n.x+Math.cos(a)*d,.045,n.y+Math.sin(a)*d,i<6?.5-i*.02:i<8?.3:.34,0,[.002,.005,.022],1,1.6*q*(1-i*.05))}};

/* ---------- Til at prøve ---------- */
for(const[n,s,kap,a,f,lv]of[['Akt 5 fra begyndelsen','Edda har støv på læberne','k1','camp',0,33],['De sorte marker','Luk øjnene på de tre store fugleskræmsler','k2','have',0,34],['Bedet','Find den, der passer markerne','k3','bedet',0,35],['Sovesalen','Væk de tre sovende','k4','bedet',1,36],['Drivhuset','Hold ilden i gang','k5','bedet',2,37],['Natsværmeren','Bossen i Det store bed','k6','bedet',3,38],['Lygtekælderen','Den Ældste Kande','k3','lygtekaelder',1,36]])del2Start({akt:5,n,s,kap,a,f,lv});
del2Start({akt:5,n:'Slutningen',s:'Det sidste fugleskræmsel, og det, der kommer',a:'camp',f:0,lv:38,efter(){delete H.ch.k6;marks();goal()}});
