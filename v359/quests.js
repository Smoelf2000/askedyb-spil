/* Askedyb: historien og sideopgaverne. Alt her er frivilligt og ligger i verden, til man selv går hen til det.
   Fortællingen løber forbi nederst på skærmen (tale) og stopper aldrig spillet. Et vindue åbner kun, når man selv trykker på en person. */
const PPL={ylva:{n:'Ylva',look:'witch',tint:[.5,.42,.3,.75]},brok:{n:'Brok',look:'knight',tint:[.5,.3,.2,.7]},edda:{n:'Edda',look:'cult',tint:[.62,.66,.8,.85]},aske:{n:'Broder Aske',look:'cult',tint:[.62,.4,.2,.85]},tove:{n:'Tove',look:'weaver',tint:[.24,.5,.28,.8]},
  morvar:{n:'Abbed Morvar',look:'boss'},kharn:{n:'Kharn',look:'demon'},stemme:{n:'Stemmen',look:'wraith',tint:[.45,.2,1,.8]},sjael:{n:'En befriet død',look:'wraith',tint:[.5,.75,1,.8]},ulv:{n:'Kætteren Ulv',look:'cult',tint:[.7,.15,.15,.8]},soldat:{n:'Såret soldat',look:'knight',tint:[.35,.4,.45,.7]},fange:{n:'Fange',look:'witch',tint:[.5,.5,.45,.8]}};

/* ---------- Den røde tråd ----------
   Der er én fjende: Stemmen i dybet. Den har ingen krop og ingen mund, så den låner andres. Først de dødes, så abbedens, så smedens. Til sidst vil den låne din.
   Hvert område har ét mål. Rækkefølgen er listen her, og id'erne ligger i de gemte helte, så de må ikke ændres. */
const STORY=[
  {id:'n1',n:'Tre sorte lys',a:'mark',f:0,go:'Sluk de tre sorte lys på Gravmarken',type:'touch',m:'sortlys',s:1.3,lab:'Sort lys',num:3,amb:3,
    viser:['Tak. Det var ikke mig, der talte. Den låner os, når vi er døde.','Den ligger under klostret. Så længe klokken ringede, kunne vi ikke høre den.','Den leder efter én, der stadig trækker vejret. Den har spurgt os alle om dig.'],
    ord:['Et af mine øjne. Tag det. Jeg har flere, end du har hænder.','Hvorfor hvisker du ikke tilbage? Alle de andre gjorde det.'],
    end:['stemme','Nu kan jeg ikke se dig. Det gør ikke noget. Jeg kan høre dig trække vejret.\nKom op til klostret. Abbeden holder døren for dig. Det gjorde han også for mig.']},
  {id:'m1',n:'Klokken, der tav',a:'kloster',f:0,go:'Find munken, der overlevede',type:'npc',who:'aske',
    say:'Stop! Sig noget. Godt. Det er din egen stemme.\nDet er sådan, man kender dem. De taler alle sammen med den samme. Den kom op ad brønden for syv nætter siden, og den bad Abbed Morvar om knebelen fra klokken. Han gav den bort.\nJeg løber til lejren. Gå over Vandfaldsbroen. De druknede brødre finder ingen ro, før nogen tænder deres lys.',yes:'Jeg finder abbeden'},
  {id:'m2',n:'De druknedes lys',a:'kloster',f:1,go:'Tænd de tre sjælelys',type:'touch',m:'candles',lab:'Sjælelys',num:3,amb:3,
    ord:['Lad dem ligge i mørket. De synger smukkere der.','Én til, og de holder op med at synge for mig.'],
    end:['edda','Tre stemmer hvisker tak gennem vandet. Så hvisker de i munden på hinanden: "Den har ingen mund. Den har aldrig haft en mund. Lad den ikke få en."']},
  {id:'m3',n:'Den lille klokke',a:'kloster',f:2,go:'Ring med den lille klokke, og hold stand',type:'hold',m:'klokke',s:.42,lab:'Den lille klokke',sec:28,
    end:['aske','Klokken revner på det sidste slag. Et øjeblik er der helt stille.\nSå svarer noget nedefra. Det ringer ikke. Det efterligner lyden, og det rammer næsten rigtigt.']},
  {id:'m4',n:'Abbedens bøn',a:'kloster',f:3,go:'Fæld Abbed Morvar',type:'boss',k:'boss',
    end:['morvar','Nu er her stille. Det er første gang i syv nætter, at det er mig selv, der taler.\nKlokken holdt den ikke nede. Den ringede, så vi ikke kunne høre den bede. Knebelen er smedet af det samme, som Stemmen er lavet af. Den, der bærer den, kan den tale igennem.\nTag den. Bær den ikke længe.'],
      valg:{who:'aske',n:'Morvars sidste ønske',t:'Morvar ånder stadig deroppe. Han beder om fred.\nMen Stemmen har efterladt en kraft i ham, og den kunne blive din.',o:[
      ['Giv ham fred','fred','Morvar lukker øjnene. Hans sidste velsignelse bliver hos dig: +25 liv for altid.'],['Tag hans kraft','kraft','Kulden løber op ad din arm og bliver der: +8 % skade for altid. Et sted under dig ler nogen.']]}},
  {id:'m5',n:'Smedens mærke',a:'camp',f:0,go:'Vis Brok knebelen i lejren',type:'talk',who:'brok',
    say:'Lad mig se den knebel. Læg den på bordet. Ikke tæt på mig.\nSe mærket her under kanten. Det er min brors. Kharn gik ned i smedjen under verden for tyve år siden, og jeg har fortalt alle, at han var død.\nDen gamle knebel knækkede. Min bror smedede en ny.\nHvis han kan smede en knebel, kan han også smede en mund. Gå gennem Den døde skov og videre til Slaggemarken. Men skoven hvisker, og folk går i ring derude.',yes:'Jeg finder ham'},
  {id:'n2',n:'Hviskestenene',a:'skov',f:0,go:'Knus de tre hviskesten i Den døde skov',type:'touch',m:'hvisk',s:1.15,lab:'Hviskesten',num:3,amb:4,
    ord:['Du går i ring. Du har været her før. Du har altid været her.','Din mor kalder på dig. Hører du det ikke? Det er mig, der gør det.'],
    end:['tove','Der blev helt stille i skoven. Jeg kunne høre min egen buestreng for første gang i en uge.\nVejen mod Slaggemarken er åben. Pas på. Den, der taler højest derude, er ikke en smed.']},
  {id:'n3',n:'Herolden',a:'slagge',f:0,go:'Fæld Herolden på Slaggemarken',type:'bounty',k:'sanger',name:'Herolden',mods:['skjold','spring'],sc:1.5,hp:3.4,
    end:['stemme','Det var min bedste mund. Han kunne så mange sange.\nKharn er næsten færdig med den nye. Kom ned og se den. Den har din størrelse.']},
  {id:'m6',n:'Brødrenes esse',a:'glod',f:0,go:'Find Kharns tre ambolte',type:'touch',m:'anvil',lab:'Kharns ambolt',num:3,amb:4,
    ord:['Han hamrede her, til hans hænder glemte, hvad de var.','Han spurgte aldrig, hvem den var til. Ingen spørger nogensinde.'],
    end:['brok','På den sidste ambolt har Kharn ridset en linje:\n"Den lovede mig, at jeg måtte holde op, når munden passer. Den passer aldrig."']},
  {id:'m7',n:'Lænkeværket',a:'glod',f:2,go:'Bryd de tre lænker om porten',type:'touch',m:'post',s:1.5,lab:'Lænke',num:3,amb:5,
    ord:['Lænkerne er ikke for at holde dig ude.','Han satte dem selv på. For at blive.'],
    end:['edda','Den tredje lænke falder. Langt under dig ler nogen, og midt i latteren er der en, der græder.\nVejen til Smeltetronen er åben.']},
  {id:'m8',n:'Smeltefyrsten',a:'glod',f:3,go:'Fæld Kharn Smeltefyrste',type:'boss',k:'demon',
    end:['kharn','Du lugter af Broks esse. Lever han?\nJeg smedede den en mund. Den kunne ikke bruge jern. Den vil have én, der er gået hele vejen derned af sig selv. Én, der bærer knebelen.\nDet er dig, den har kaldt på. Siden den første nat. Gå ned, og sig nej til den. Det har ingen prøvet.'],
      valg:{who:'brok',n:'Broks bror',t:'Du har set Kharn. Det kan jeg se på dig.\nEr der noget, jeg skal vide?',o:[
      ['Sig, at han spurgte efter ham','brok','Brok hører det uden at sige noget. Så smiler han for første gang. Fra nu af tager han kun halv pris for sit arbejde.'],['Behold det for dig selv','moerke','Kharns glød slukkes i din hånd. Du beholder varmen: +10 % kritisk skade og +5 % angrebsfart for altid.']]}},
  {id:'m9',n:'Klokkens bund',a:'hjerte',f:0,go:'Få Stemmen til at tie',type:'boss',k:'stemme',
    end:['stemme','Tag dem tilbage. Kræfterne fra sandet. De blev aldrig mine.\nI tusind år har I ringet, så I slap for at høre mig bede. Jeg bad om at måtte sove.\nNu holder du knebelen. Ring, og jeg sover, så længe nogen husker at ringe. Knus den, og jeg er væk. Så er her ingen, der svarer jer mere.'],
      valg:{who:'edda',n:'Klokken venter',t:'Knebelen er din nu, og klokken hænger deroppe.\nRing, og Stemmen sover, så længe nogen husker det. Knus knebelen, og den er væk for altid. Så er vi alene hernede.',o:[
      ['Ring med klokken','ring','Klokken lyder over Askeporten for første gang i ugevis. Børnene græder ikke længere om natten. Nogen skal ringe igen i morgen, og alle ved, at det bliver dig.\nKlokkens fred: +20 % erfaring og guld for altid.'],
      ['Knus knebelen','knus','Der kommer ingen lyd. Så ånder hele dybet ud på én gang, og stjernerne over Askeporten ser nærmere ud. Ingen ved, hvad der kommer nu. For første gang er det ikke bestemt på forhånd.\nDybets kræfter: +30 % chance for sjældne fund for altid.']]}}];
/* Stemmen taler til dig undervejs. Hver linje høres én gang, aldrig midt i en kamp og aldrig lige efter en anden */
const HVISK={
  sted:{mark:'Tre lys, sagde hun. Hun har aldrig set dem. Det er mig, der har set hende.',kloster:'Fyrre brødre. Jeg lærte dem at kende på deres fodtrin. Nu kender jeg dine.',skov:'Her går alle, der ledte efter hinanden. De er meget tæt på.',slagge:'Mærk varmen. Sådan føles det, når nogen er lavet til noget.',glod:'Bank, bank. Han hamrer stadig. Han tror, det er hans egen idé.',hjerte:'Der er du. Jeg har holdt en plads.',dyb:'Herfra er der ingen bund. Jeg har selv ledt.',rede:'Shh. Hun ruger.',hoj:'Han var konge. Jeg lod ham beholde kronen.',spejl:'Se dig godt for. En af jer går ud igen.',hule:'Du finder alt det, de gemte. Selv det, de gemte for mig.'},
  drab:[[1,'Au. Nej, det gør ikke ondt. Jeg ville bare se, om du stoppede.'],[60,'Tresindstyve. Du tæller ikke. Det gør jeg.'],[250,'De bliver ikke færre, når du slår dem ihjel. Kun mere stille.'],[700,'Du er blevet god til det her. Hvem tror du, du øver dig for?']],
  fald:['Læg dig ned. Jeg skal nok sige det til dem deroppe.','Sådan. Det var ikke så svært.','Du kommer igen. Det gør du altid. Derfor valgte jeg dig.'],
  lejr:'Hils Edda. Hun svarede mig engang.',lav:'Dit hjerte larmer. Jeg kunne få det til at tie.',konge:'Du slog en konge ihjel for at komme forbi. Det gjorde jeg også.'};
/* det, man ved om fjenden, vokser med historien */
const KENDT=[[0,'De døde på Gravmarken taler alle med den samme stemme. Ingen ved, hvis den er.'],['n1','Den låner de dødes stemmer. Den ligger under klostret, og den leder efter dig.'],['m1','Den kom op ad klostrets brønd for syv nætter siden og bad abbeden om klokkens knebel.'],['m4','Den har ingen mund. Den, der bærer knebelen, kan den tale igennem. Nu bærer du den.'],['m8','Den har kaldt på dig fra den første nat. Den venter på Klokkens bund.'],['m9','Stemmen er tavs. Klokken venter på din beslutning.']];

/* ---------- Sideopgaver ---------- */
const it=(q,k)=>({q,k}),SIDE=[
  // Ylva
  {id:'y1',who:'ylva',n:'Ylvas kasse',t:'Jeg tabte en kasse i De knuste haller, da klokken tav. Den er tung, og den klirrer. Kig ikke i den.',type:'touch',a:'kloster',f:0,m:'chest',lab:'Ylvas kasse',num:1,amb:3,r:{gold:90,pots:2},d:'Du kiggede. Det er helt i orden. Jeg havde også kigget.'},
  {id:'y2',who:'ylva',n:'Glødesilke',t:'Glødeedderkopper spinder silke, der ikke kan brænde. Skaf mig otte tråde, og lad være med at spørge, hvem der køber dem.',type:'drop',k:'imp',item:'glødesilke',go:'Skaf glødesilke fra glødeedderkopper',num:8,ch:.6,r:{gem:1,gold:60},d:'Smukt. Kunden er mig. Jeg sover tæt på bålet.'},
  {id:'y3',who:'ylva',n:'Det, de gemte',t:'Munkene gemte alt i kister, også deres synder. Åbn fem af dem, og fortæl mig, hvad der var i.',type:'ev',ev:'chest',num:5,go:'Åbn kister',r:{gold:160},d:'Guld og knogler. Det siger nok om et kloster.'},
  {id:'y4',who:'ylva',n:'Vand, der husker',t:'Vandet under Vandfaldsbroen har smag af gamle ord. Fyld mine to krukker. Drik ikke af dem.',type:'touch',a:'kloster',f:1,m:'urn',s:1.3,lab:'Ylvas krukke',go:'Fyld Ylvas krukker',num:2,amb:2,r:{pots:4,gold:40},d:'Tak. En slurk af det her, og man husker sin mors stemme.'},
  {id:'y5',who:'ylva',n:'Kun det bedste',t:'Mine kunder vil have ting med navne. Find tre sjældne eller bedre, så lærer jeg dig at kende dem på lyden.',type:'ev',ev:'item',ok:i=>i.q>=2,num:3,go:'Saml sjældne ting op',r:{item:it(2)},d:'Hør, sådan ringer en god ring. Tag den her. Den ringer ikke for mig længere.'},
  {id:'y6',who:'ylva',n:'Perlen i slaggen',open:'glod',t:'I Essen ligger en ædelsten, som smeden Kharn aldrig fik brugt. Golemerne passer på den. Hent den.',type:'touch',a:'glod',f:1,m:'gem',s:1.8,lab:'Kharns perle',num:1,amb:3,heavy:1,
    ch2:[['Giv den til Ylva','Hun holder den op mod ilden og siger ikke noget længe. Så betaler hun det dobbelte.',{gold:900}],['Behold den','Ylva ser på din taske og smiler. "Det havde jeg også gjort."',{gem:3}]]},
  // Brok
  {id:'b1',who:'brok',n:'Godt jern',t:'Sjæleløse går rundt med gode klinger og dårlige hænder. Bring mig seks sværdstumper, så gør jeg dit våben bedre.',type:'drop',k:'skel',item:'sværdstump',go:'Tag sværdstumper fra sjæleløse',num:6,ch:.6,r:{up:1,gold:40},d:'Det her var engang min fars arbejde. Nu er det dit.'},
  {id:'b2',who:'brok',n:'Min anden hammer',t:'Jeg kastede min bedste hammer efter et genfærd i Klagegangen. Den gik lige igennem. Hent den.',type:'touch',a:'kloster',f:2,m:'hammer',lab:'Broks hammer',num:1,amb:4,r:{item:it(2,'w')},d:'Der er du, gamle ven. Nej, ikke dig. Hammeren.'},
  {id:'b3',who:'brok',n:'Prøvestenen',t:'Alle vil have ny rustning. Ingen vil passe på den gamle. Forstærk én ting hos mig, så taler vi samme sprog.',type:'ev',ev:'forge',num:1,go:'Forstærk en ting hos Brok',r:{gold:120},d:'Kan du høre forskellen? Det kan den, du slår, også.'},
  {id:'b4',who:'brok',n:'Hjerter af slagge',open:'glod',t:'Slaggegolemer har en kerne, der aldrig bliver kold. Fire af dem kan holde min esse i gang hele vinteren.',type:'drop',k:'golem',item:'golemhjerte',go:'Tag hjerter fra slaggegolemer',num:4,ch:.8,r:{gem:2,gold:200},d:'Varm som den dag, de blev lavet. Stakkels dyr.'},
  {id:'b5',who:'brok',n:'Ambolten synger',open:'glod',t:'I Essen står en ambolt, der selv kalder på jernet. Slå på den, og hold stand, til den er færdig med at synge.',type:'hold',a:'glod',f:1,m:'anvil',lab:'Syngende ambolt',sec:32,r:{item:it(3)},d:'Den sang for dig. Den har ikke sunget for nogen siden Kharn.'},
  {id:'b6',who:'brok',n:'Brevet',open:'glod',need:'m6',t:'Kharn skrev altid breve, han ikke sendte. Hvis der ligger et i Lænkeværket, vil jeg have det. Læs det ikke højt.',type:'touch',a:'glod',f:2,m:'book',s:1.4,lab:'Et brev',num:1,amb:4,r:{sp:1},d:'"Kære Brok. Du sagde, jeg ville brænde mig." Det er alt, der står.'},
  // Edda
  {id:'e1',who:'edda',n:'Lys til de døde',t:'Jeg er blind, men jeg kan mærke, når et lys mangler. Der mangler fire i Klagegangen.',type:'touch',a:'kloster',f:2,m:'candles',lab:'Dødslys',go:'Tænd dødslysene',num:4,amb:2,r:{xp:1,gem:1},d:'Nu kan de se vejen. Det er mere, end jeg kan.'},
  {id:'e2',who:'edda',n:'Søster Alvild',t:'Min søster gik ind i Klagegangen for at trøste genfærdene. Nu er hun et af dem. Hjælp hende ud.',type:'bounty',a:'kloster',f:2,k:'wraith',name:'Søster Alvild',mods:['frost','hurtig'],r:{item:it(2,'m')},d:'Hun sang, da du slog. Det var godt gjort. Tag hendes smykke.'},
  {id:'e3',who:'edda',n:'Hundrede slag',t:'Klokken slog hundrede slag ved midnat. Kan du? Uden at tabe rytmen?',type:'ev',ev:'comboHit',ok:n=>n>=100,num:1,go:'Nå en Dybderus på x100',r:{item:it(2,'r')},d:'Jeg talte med. Hundrede. Måske et mere.'},
  {id:'e4',who:'edda',n:'Under alting',t:'Dybet har ingen bund. Det siger de. Gå fem etager ned, og fortæl mig, om de lyver.',type:'ev',ev:'enter',ok:()=>G.area==='dyb'&&G.f>=4,num:1,go:'Nå etage 5 i Det endeløse dyb',r:{item:it(3)},d:'Ingen bund. Hm. Så faldt min tro i det mindste ikke på noget hårdt.'},
  {id:'e5',who:'edda',n:'Den tørstige bøn',t:'Munkene fastede, før de gik i kamp. Gå gennem en hel etage uden at drikke en eliksir.',type:'ev',ev:'floorDry',num:1,go:'Klar en etage uden eliksir',r:{pots:5,xp:1},d:'Så er du stærkere end abbeden. Han havde altid en flaske i ærmet.'},
  // Broder Aske
  {id:'a1',who:'aske',need:'m1',free:1,n:'Rosenkranse',t:'Kultisterne var mine brødre for en uge siden. Bring mig deres rosenkranse. Seks er nok. Jeg kan navnene.',type:'drop',k:'cult',item:'rosenkrans',go:'Tag rosenkranse fra kultister',num:6,ch:.7,r:{gold:120,xp:1},d:'Anders. Mathis. Den lille Povl. Tak.'},
  {id:'a2',who:'aske',need:'m1',free:1,n:'Den sidste salme',t:'Salmebogen blev revet i tre på Vandfaldsbroen. Uden den husker jeg kun omkvædet.',type:'touch',a:'kloster',f:1,m:'book',s:1.3,lab:'Side af salmen',go:'Find siderne fra salmebogen',num:3,amb:2,r:{sp:1},d:'Åh. Det er ikke en salme. Det er en advarsel.'},
  {id:'a3',who:'aske',need:'m1',free:1,n:'Kætteren',t:'Broder Ulv sagde, at klokken var ond. Vi smed ham ud. Nu går han rundt i Vandfaldsbroens skygger. Stands ham, hvis du må.',type:'bounty',a:'kloster',f:1,k:'cult',name:'Kætteren Ulv',mods:['sej'],spare:1},
  {id:'a4',who:'aske',need:'m4',free:1,n:'Bær dem hjem',t:'Der ligger fem brødre i Klagegangen, som ingen har begravet. Læg en hånd på dem, så er de ikke glemt.',type:'touch',a:'kloster',f:2,m:'bones',s:1.2,lab:'En glemt broder',go:'Læg en hånd på de glemte brødre',num:5,amb:1,r:{item:it(2,'a'),gold:150},d:'Fem mere. Snart er jeg den eneste, der mangler.'},
  // Tove
  {id:'t1',who:'tove',n:'Første jagt',t:'Du ligner en, der kan holde på en klinge. Fæld tredive af dem, så lærer jeg dit navn.',type:'ev',ev:'kill',num:30,go:'Fæld fjender',r:{gold:80,pots:1},d:'Tredive. Jeg hedder Tove.'},
  {id:'t2',who:'tove',n:'Gravvogteren Grum',t:'Der går en gravvogter på Vandfaldsbroen med et navn. Dem med navne er værst. Han hedder Grum.',type:'bounty',a:'kloster',f:1,k:'brute',name:'Gravvogteren Grum',mods:['staerk'],r:{item:it(2),gold:100},d:'Så blev broen lidt bredere.'},
  {id:'t3',who:'tove',n:'Krumme buer',t:'Gravskytter bruger sener af gud ved hvad. De holder bedre end mine. Fem af dem.',type:'drop',k:'archer',item:'buesene',go:'Tag buesener fra gravskytter',num:5,ch:.75,r:{gold:140,item:it(1,'g')},d:'De lugter. De virker.'},
  {id:'t4',who:'tove',n:'De udvalgte',t:'Nogle af dem lyser. Dybet har valgt dem. Fæld otte af de lysende.',type:'ev',ev:'kill',ok:e=>e.el,num:8,go:'Fæld lysende fjender',r:{item:it(2),gem:1},d:'Otte. Dybet må finde nogle nye.'},
  {id:'t5',who:'tove',n:'Moder Glød',open:'glod',t:'Hver edderkop har en mor. Hun bor på Slaggebroerne, og hun er større end mit telt.',type:'bounty',a:'glod',f:0,k:'imp',name:'Moder Glød',mods:['ild','sej'],sc:1.9,hp:5,r:{item:it(3),gold:200},d:'Større end teltet, ikke? Ingen tror mig nogensinde.'},
  {id:'t6',who:'tove',n:'Den, der ikke brænder',open:'glod',t:'I Lænkeværket går en golem, som selv lavaen er bange for. Kald ham Slukkeren.',type:'bounty',a:'glod',f:2,k:'golem',name:'Slukkeren',mods:['frost','staerk'],r:{item:it(3),gem:2},d:'Den er kold nu. Altså helt kold.'},
  {id:'t7',who:'tove',n:'Dybets jæger',need:'t4',t:'Gå ned i Det endeløse dyb, og fæld femten af de lysende dernede. Så har jeg ikke mere at lære dig.',type:'ev',ev:'kill',ok:e=>e.el&&G.area==='dyb',num:15,go:'Fæld lysende fjender i Dybet',r:{item:it(4)},d:'Tag den her. Den var min, dengang jeg var den bedste.'},
  {id:'t8',who:'tove',n:'Uden en skramme',need:'t2',t:'En rigtig jæger bliver ikke ramt. Fæld tyve uden at tage skade.',type:'ev',ev:'clean',num:20,reset:1,go:'Fæld fjender i træk uden at blive ramt',r:{item:it(2,'b')},d:'Tyve. Og ikke en plet på dig. Det er næsten uhøfligt.'},
  {id:'b7',who:'brok',n:'Fuld opsætning',need:'b3',t:'En kæde er kun så god som det led, du glemte. Hav noget på alle otte pladser, og kom tilbage.',type:'ev',ev:'gear',ok:()=>Object.keys(SLOTS).every(k=>H.gear[k]),num:1,go:'Hav udstyr på alle pladser',r:{gold:250,gem:1},d:'Nu ligner du en, der har tænkt sig at komme hjem igen.'},
  {id:'y7',who:'ylva',n:'Alterets pris',t:'De gamle altre giver kraft, men ingen har skrevet ned, hvad de tager. Rør ved fire, og sig, hvordan du har det.',type:'ev',ev:'shrine',num:4,go:'Rør ved altre',r:{gold:180,pots:2},d:'Du ser ud, som du plejer. Det skriver jeg ned.'},
  {id:'t9',who:'tove',n:'Tre revner',need:'t2',t:'Der er kommet revner i landet. Bag dem ligger der steder, som ikke var der i går. I hver af dem står der en vogter. Fæld tre, og se, om det stopper.',type:'ev',ev:'revne',num:3,go:'Fæld vogterne i tre revner',r:{item:it(3),gem:1},d:'Det stoppede ikke. Men du kom hjem med noget, der skinner. Det er også en slags svar.'}];
const Q=Object.fromEntries([...STORY,...SIDE].map(q=>[q.id,q]));

/* ---------- Tilstand ---------- */
const qs=id=>H.q[id]||(H.q[id]={s:0,n:0}),qdone=id=>(H.q[id]||{}).s===3,mainQ=()=>STORY.find(q=>!qdone(q.id)),storyOn=()=>H.story!==0;
/* Broder Aske finder selv til lejren, når man har gået forbi ham */
const askeHome=()=>qdone('m1')||(H.open.kloster||0)>1;
/* valg, der venter på, at man selv går hen og træffer dem */
const choices=()=>STORY.filter(q=>q.valg&&qdone(q.id)&&!(H.ch||{})[q.id]);
const active=()=>SIDE.filter(q=>{const s=H.q[q.id];return!!s&&s.s===1&&!s.vent});   // dem, der er i gang. Højst tre i alt med historien (FOKUS i fokus.js), resten venter
const canTake=q=>!q.land&&!koebSpaer(q)&&!rolig()&&!(q.naar&&!q.naar())&&!(H.q[q.id]||{}).s&&!(q.folk&&folk(q.folk))&&(!q.open||H.open[q.open]>0)&&(!q.need||qdone(q.need)||q.free&&(q.need==='m1'?askeHome():!!H.open.glod));
const offers=who=>SIDE.filter(q=>q.who===who&&(q.foerst||!fyldt())&&canTake(q)).sort((a,b)=>passer(a)-passer(b)).slice(0,1);   // én fra hver, og kun når der er plads
const where=q=>q.a?(q.a==='camp'?'lejren':AREAS[q.a].floors[q.f].n):'';
const need=q=>q.type==='touch'||q.type==='drop'||q.type==='ev'?q.num:1;
const goalText=q=>{const n=need(q),s=n>1?` (${Math.min(qs(q.id).n,n)} af ${n})`:'';return(q.go||(q.type==='touch'?(q.num>1?'Find '+q.num+' steder: '+q.lab.toLowerCase():'Find '+q.lab):q.type==='drop'?`Skaf ${q.item} fra ${FOES[q.k].n.toLowerCase()}`:q.type==='bounty'?'Fæld '+q.name:q.type==='hold'?`Rør ved ${q.lab.toLowerCase()}, og hold stand`:q.n))+s};
function later(t,f,now){(G.later=G.later||[]).push({t,f,now})}
function reward(r,q){const p=G.p,out=[],lv=Math.max(H.lvl,1);if(r.gold){const g=opgGuld(r.gold,lv);H.gold+=g;out.push(fmt(g)+' guld')}if(r.pots){H.pots=Math.min(potMax(),H.pots+r.pots);out.push(r.pots+' eliksirer')}if(r.sp){H.sp+=r.sp;out.push('et evnepoint')}
  const give=i=>{if(plads(i))H.bag.push(i);else if(p)drop(p,{item:i});out.push(iname(i));out.ting.push(i)};out.ting=[];
  if(r.item)give(loenTing(lv+1,r.item));for(let i=0;i<(r.gem||0);i++)give(makeGem(lv+2));if(r.up&&H.gear.w){H.gear.w.up=Math.min(9,(H.gear.w.up||0)+1);calc();out.push('dit våben er forstærket')}
  const xp=NEED(lv)*(q&&STORY.includes(q)?.22:r.xp?.3:.14);gain(xp);for(const i of out.ting)if(i.k!=='gem')ev('loen',i);return out}
function finish(q,extra){const s=qs(q.id);if(s.s===3)return;s.s=3;const r=reward(extra||q.r||{gold:60},q);delete s.vent;afslut(q,r);H.qn=(H.qn||0)+1;persist();goal();marks()}
function progress(q,n=1){const s=qs(q.id);if(s.s!==1)return;s.n+=n;const v=q.viser&&q.viser[s.n-1],o=s.n<need(q)&&q.ord&&q.ord[s.n-1];if(v||o)later(.2,()=>{const m=q.mund||'stemme';if(v)tale(PPL.sjael.n,'sjael',v);if(o)tale(PPL[m].n,m,o)});if(s.n>=need(q))complete(q);else{toast('',q.n+': '+Math.min(s.n,need(q))+' af '+need(q),opgC(q));SFX.gold()}goal()}
function complete(q){
  if(STORY.includes(q)){const e=q.end;H.q[q.id].s=3;H.q[q.id].gaeld=1;goal();later(q.type==='boss'?1.6:.3,()=>{if(!(H.q[q.id]||{}).gaeld)return;if(e)tale(PPL[e[0]].n,e[0],e[1]);finishMain(q)});return}
  if(q.ch2){qs(q.id).s=2;valgHer(q);goal();marks();persist();return}
  finish(q)}
const fundLinje=q=>q.lab+' er varm og tungere, end den ser ud. '+PPL[q.who].n+' venter på den i lejren.';
/* gaeld: kapitlet er klaret, men belønningen er ikke givet endnu. Den kommer lidt efter, og går man et andet sted hen, dør eller lukker spillet imens, kommer den på det næste sted */
function finishMain(q){delete qs(q.id).gaeld;const r=reward({gold:50+40*STORY.indexOf(q),...LOEN[q.id]},q);aabner(q,r);afslut(q,r);startMain();persist()}
function choose(q,c){(H.ch=H.ch||{})[q.id]=c[1];if(q.id==='m9')H.end=c[1];calc();G.p&&(G.p.hp=S.hp);SFX.lvl();toast(c[0],'','#ffd75e');tale('',q.valg.who,c[2]+(q.id===STORY[STORY.length-1].id?'\nHistorien er slut, men dybet er ikke.':''));marks();persist()}
function startMain(){const q=mainQ();if(q&&storyOn())qs(q.id).s=1;goal();marks();if(q&&G.g)place(q)}
/* faste gaver fra valgene */
const GIFT={fred:{hp:25},kraft:{ed:8},moerke:{cdm:10,as:5},ring:{gf:20},knus:{mf:30}};
window.giftStats=()=>{const o=[];if(H&&H.ch)for(const v of Object.values(H.ch))if(GIFT[v])o.push(GIFT[v]);return o};
window.xpBonus=()=>H.end==='ring'?1.2:1;

/* ---------- Hvad ses på skærmen ---------- */
/* Skærmen viser kun den opgave, man følger (fokusQ i fokus.js), med én kort linje. Et tryk på linjen skifter */
function goal(){if(!H||!G.g)return;let g=null;const m=storyOn()&&mainQ(),q=fokusQ();
  if(G.hold)g=[G.hold.q.n,'Hold stand i '+Math.ceil(G.hold.t)+' sekunder'];
  else if(G.safe&&(!q||q===m)&&choices().length)g=[choices()[0].valg.n,'Tal med '+PPL[choices()[0].valg.who].n];
  else if(q){const l=q===m?storyLinje(q):sideLinje(q);if(l)g=[q.n,l]}
  G.goal=g}
const vejLinje=a=>{const v=retning(a);return v?(v.ud?'Følg vejen mod ':'Gå ind i ')+(v.ud?v.n:AREAS[v.til].n):''};
function storyLinje(m){const left=(H.q[m.id]||{}).s===1;
  if(left&&m.a===G.area&&m.f===G.f)return goalText(m);
  if(G.safe)return m.a==='camp'?goalText(m):m.type==='npc'&&askeHome()?'Tal med '+PPL[m.who].n+' her i lejren':rolig()?'Gå ud ad porten til Gravmarken':'Tag til '+AREAS[m.a].n;
  if(G.land)return vejLinje(m.type==='npc'&&askeHome()?'camp':m.a);
  return left&&m.a===G.area?m.f>G.f?'Find lysporten til '+where(m):'Det skal ske på '+where(m):''}
function sideLinje(q){if(!q.a||q.a===G.area&&(q.f===G.f||G.land))return goalText(q);
  if(G.safe)return'Tag til '+AREAS[q.a].n;
  if(q.a===G.area)return q.f>G.f?'Find lysporten til '+where(q):'Det skal ske på '+where(q);
  return G.land&&vejLinje(q.a)||'Det skal ske på '+where(q)}
function marks(){for(const n of G.npcs||[])if(PPL[n.id]&&!n.enc){const T=topics(n);n.tegn=tegnFor(n,T);n.mark=n.tegn==='klar'?'?':n.tegn==='ny'?'!':'';n.hoved=T.some(t=>t[4])}}

/* ---------- Ting og folk på banen ---------- */
function reach(){const p=G.start,f=new Int16Array(N*N).fill(-1),q=[(p.y|0)*N+(p.x|0)];f[q[0]]=0;for(let i=0;i<q.length;i++){const c=q[i];for(const d of[1,-1,N,-N])if(f[c+d]<0&&G.g[c+d]===1){f[c+d]=f[c]+1;q.push(c+d)}}return f}
function spots(n,min=3){const f=reach(),out=[],rs=G.rooms.slice(1).filter(r=>!r.last||G.rooms.length<4);for(let k=0;k<400&&out.length<n;k++){const r=rs[(out.length+(k/40|0))%rs.length],x=rnd(r.x+.8,r.x+r.w-.8),y=rnd(r.y+.8,r.y+r.h-.8),i=(y|0)*N+(x|0);if(f[i]<5||[1,-1,N,-N].some(d=>G.g[i+d]!==1))continue;const s={x:(x|0)+.5,y:(y|0)+.5};if([...out,...G.things,...G.chests,...G.shrines,...G.npcs].some(o=>dist(o,s)<min))continue;out.push(s)}return out}
/* den røde tråd har sine egne steder, hvor der er tegnet nogen. Ellers findes et tilfældigt */
function steder(n,q){let P=G.plads||[];if(q.pl)P=P.slice(q.pl);if(!STORY.includes(q)||!P.length)return spots(n);const l=q.type==='touch'&&P.length>=q.num?P.slice(q.num-n,q.num):P.slice(0,n);return l.length<n?spots(n):l}
function npcAt(id,x,y,act,sub){const P=PPL[id];const n={id,k:'npc',look:P.look,n:P.n,x,y,a:R()*6,tint:P.tint,sub:sub||'Tal',act,T:{r:.3},seed:x*7,walk:0,mv:0,lk:{wr:null,wl:null},wind:0,hurt:0};G.npcs.push(n);return n}
function ambush(o,n,heavy){const mix=G.F.mix.filter(m=>!FOES[m].heavy);for(let i=0;i<n;i++){for(let t=0;t<12;t++){const a=R()*TAU,d=rnd(1.8,3.4),x=o.x+Math.cos(a)*d,y=o.y+Math.sin(a)*d;if(open(x,y)&&walkable(o,{x,y})){foe(heavy&&i===0?pick(G.F.mix.filter(m=>FOES[m].heavy).concat('golem').slice(0,1)):pick(mix),x,y,{awake:1,born:.7+i*.12});break}}}if(n)SFX.roar()}
/* Kætteren Ulv giver op. Man kan gå hen til ham eller bare gå videre. Så slipper han fri */
const free4=()=>{H.ulvW=0;H.ulv=1;finish(Q.a3,{xp:1,gold:40})};
function giveUp(e){
  G.foes=G.foes.filter(x=>x!==e);G.markers=G.markers.filter(m=>m.e!==e);H.ulvW=1;const n=npcAt('ulv',e.x,e.y,'enc','Han giver op');n.mark='!';burst(e,14,'#ffd75e',2);
  tale('Kætteren Ulv','ulv','Nok! Jeg sagde det til dem. Klokken var forkert. De smed mig i vandet for det.');const gone=()=>{G.npcs=G.npcs.filter(x=>x!==n)};
  n.enc=()=>dialog({who:'Kætteren Ulv',face:'ulv',text:qdone('m4')?'Morvar fik det at vide til sidst. Lad mig gå. Der er ikke flere at advare.':'Morvar ved det nu. Lad mig gå, så hjælper jeg dig, når du står foran ham.',opts:[['Lad ham gå',()=>{gone();free4();if(askeHome())tale('Broder Aske','aske','Ulv var altid den eneste, der stillede spørgsmål. Måske skulle vi have svaret.')}],
    ['Afslut det',()=>{gone();H.ulvW=0;H.ulv=2;SFX.kill(1);burst(n,18,FOES.cult.gore,3.4,50);finish(Q.a3,{item:it(3),gold:80})},1]]})}
/* et fyr eller en klokke bliver stående og lyser, når man har rørt ved den */
function staar(o,q){G.props.push({m:o.m,x:o.x,y:o.y,r:0,s:o.s});G.lamps.push({x:o.x,y:o.y,h:q.klang?.6:2.1,s:q.klang?.5:1.5,lr:9,li:1.3});G.lights.push({x:o.x,y:o.y,r:9,i:1.3,c:'warm'});G.fresh=2;q.klang?SFX.forge():SFX.boom();ring(o.x,o.y,q.klang?6:3,[1,.7,.3],0xffb050,1,.8)}
function place(q){ // sætter opgavens ting på den nuværende etage
  if(G.safe||q.a!==G.area||q.f!==G.f||(H.q[q.id]||{}).s!==1||G.placed&&G.placed.has(q.id))return;(G.placed=G.placed||new Set()).add(q.id);const s=qs(q.id);
  if(q.type==='npc'){if(askeHome())return;const[p]=steder(1,q);if(p){const n=npcAt(q.who,p.x,p.y,'story','Tal med ham');n.mark='?';n.tegn='klar';n.quest=q;G.markers.push({x:p.x,y:p.y,q:q.id})}}
  else if(q.type==='touch'){const left=q.num-s.n;for(const p of steder(left,q)){const o={x:p.x,y:p.y,m:q.m,s:q.s||1,lab:q.lab,q:q.id,on(){G.things=G.things.filter(t=>t!==o);G.markers=G.markers.filter(m=>m.o!==o);ring(o.x,o.y,2,[1,.75,.3],0xffc060,1,.5);SFX.item();if(q.bliv)staar(o,q);if(q.amb)ambush(o,q.amb+(G.lv>5?1:0),q.heavy);progress(q)}};G.things.push(o);G.markers.push({x:p.x,y:p.y,o})}}
  else if(q.type==='hold'){const[p]=steder(1,q);if(p){const o={x:p.x,y:p.y,m:q.m,s:q.s||(q.m==='waystone'?.6:1),lab:q.lab,q:q.id,hold:1,on(){if(o.used||G.hold)return;o.used=1;G.hold={q,o,t:q.sec,w:0};SFX.chest();toast(q.n,'Bliv ved lyden, til den er færdig')}};G.things.push(o);G.markers.push({x:p.x,y:p.y,o})}}
  else if(q.type==='spor')q.saet(q);
  else if(q.type==='bounty'){const[p]=steder(1,q);if(p){const e=foe(q.k,p.x,p.y,{el:1});e.mods=q.mods;e.name=q.name;e.bounty=q.id;e.sc=q.sc||1.35;e.max=e.hp=e.max*(q.hp||2.2);if(q.spare)e.spare=q.id;G.markers.push({x:e.x,y:e.y,e})}}
}
HOOK.push((t,d)=>{if(!H)return;
  if(t==='build'){G.later=[];G.hold=null;G.placed=new Set();G.drank=0;H.q=H.q||{};if(G.area==='bane')return;if(H.ulvW)later(1.5,free4,1);
    if(G.safe){const S_=LEJRBY.staa,ind=(id,sub)=>{const[x,y,a]=S_[id];npcAt(id,x,y,'story',sub).a=a};ind('edda','Den blinde klokker');ind('tove','Jæger');if(askeHome()||!storyOn())ind('aske','Den sidste munk');for(const n of G.npcs)if(n.id==='tove')n.look='weaver'}
    else{if(H.ulv===1&&G.area==='kloster'&&G.f===3)later(2,()=>{G.allies.push({id:'ulv',k:'skel',look:'cult',tint:PPL.ulv.tint,x:G.p.x+.8,y:G.p.y,a:0,l:999,mul:1.1,T:FOES.skel,seed:3,walk:0,mv:0,wind:0,cd:0,hurt:0,born:0,hp:S.hp*3,max:S.hp*3});toast('Ulv kommer dig til hjælp','"Jeg skylder dig en."')});encounter()}
    for(const q of STORY)if((H.q[q.id]||{}).gaeld)later(1.2,()=>{if((H.q[q.id]||{}).gaeld)finishMain(q)});
    sorter();if(storyOn())startMain();for(const q of active())place(q);goal();marks();return}
  if(t==='tick'){
    if(G.later&&G.later.length&&!G.p.dead&&G.mode==='play'){const ro=!G.foes.some(e=>e.awake&&!e.passive&&dist(e,G.p)<10);for(const l of G.later)l.t-=d;const i=G.later.findIndex(l=>l.t<=0&&(ro||l.now||l.t<-15));if(i>=0){const[l]=G.later.splice(i,1);l.f()}}
    for(const o of G.things||[])if(!o.used&&dist(o,G.p)<1&&!G.p.dead)o.on();
    if(G.hold){const h=G.hold,near=dist(h.o,G.p)<5.5;if(near){h.t-=d;h.vaek=0}else if((h.vaek=(h.vaek||0)+d)>9){G.hold=null;h.o.used=0;toast('','Du gik for langt væk. Prøv igen, når du vil','#c9b27a');goal();return}h.w-=d;if(h.w<=0&&h.t>2&&near){h.w=5.5;ambush(h.o,3+(G.lv>6?1:0),R()<.25)}if((h.s=(h.s||0)-d)<0){h.s=near?1.6:.8;if(!h.stille)SFX.forge();if(!h.stille||!near)ring(h.o.x,h.o.y,near?5.5:2,near?[.5,.4,1]:[1,.2,.1],0x8a5aff,5,.6)}if(h.t<=0){G.hold=null;G.things=G.things.filter(x=>x!==h.o);G.markers=G.markers.filter(m=>m.o!==h.o);if(h.q.done)h.q.done(h);else progress(h.q)}goal()}
    for(const m of G.markers||[])if(m.e){m.x=m.e.x;m.y=m.e.y}
    for(const e of G.foes)if(e.spare&&e.hp>0&&e.hp<e.max*.25&&!G.p.dead){giveUp(e);break}
    return}
  if(t==='kill'){const e=d;G.markers=(G.markers||[]).filter(m=>m.e!==e);if(e.bounty){const q=Q[e.bounty];if(q&&!q.spare)progress(q);else if(q&&(H.q[q.id]||{}).s===1){H.ulv=2;finish(q,{item:it(3),gold:80})}}
    for(const q of active()){if(q.type==='drop'&&q.k===e.k&&R()<q.ch)progress(q);else if(q.type==='ev'&&q.ev==='kill'&&(!q.ok||q.ok(e))){const s=qs(q.id);s.n++;if(s.n>=q.num)complete(q);else if(q.num<=15||s.n%10===0)toast('',q.n+': '+s.n+' af '+q.num,'#ffd75e')}else if(q.type==='ev'&&q.ev==='clean'){const s=qs(q.id);s.n++;if(s.n>=q.num)complete(q)}}
    if(e.boss&&storyOn()){const b=STORY.find(q=>q.type==='boss'&&q.k===e.k);if(b&&!qdone(b.id)&&b.a===G.area){for(const p of STORY){if(p===b)break;if(!qdone(p.id))H.q[p.id]={s:3,n:0,forbi:1}}G.things=G.things.filter(o=>!STORY.some(p=>p.id===o.q));G.markers=G.markers.filter(k=>!STORY.some(p=>p.id===(k.o||{}).q));G.hold=null;qs(b.id).s=1;progress(b)}}if(!e.boss)goal();return}
  if(t==='hurt'){for(const q of active())if(q.ev==='clean')qs(q.id).n=0;return}
  if(t==='potion'){G.drank=1;return}
  const evs=t==='comboHit'?['comboHit',d]:t==='leave'?(G.drank?null:['floorDry']):t==='enter'||t==='wear'?[t==='wear'?'gear':'enter',d]:/chest|item|shrine|forge|revne/.test(t)?[t,d]:null;
  if(evs)for(const q of active())if(q.type==='ev'&&q.ev===evs[0]&&(!q.ok||q.ok(evs[1])))progress(q);
  if(t==='enter'){for(const q of active())if(q.ev==='gear'&&q.ok())progress(q)}});

/* ---------- Små møder undervejs ---------- */
/* en bundet fange med n vogtere omkring sig */
const FANGEORD=['De ville give mig til dybet. Jeg har kun det her at give dig.','Jeg hørte klokken svare nede fra. Sig til Edda, at hun har ret.','Tak. Jeg finder selv vejen op.'];
function fangeHer(p,vagt){const n=npcAt('fange',p.x,p.y,'enc','Bind op');ambushQuiet(p,vagt);n.enc=()=>{if(G.foes.some(e=>dist(e,n)<6))return tale(n.n,'fange','Ikke endnu! De er her stadig!',1);
    G.npcs=G.npcs.filter(x=>x!==n);H.saved=(H.saved||0)+1;burst(n,14,'#7dffb0',2);spill(n,'fange');gain(NEED(H.lvl)*.06);toast('','Du har reddet '+H.saved+(H.saved===1?' fange':' fanger'),'#7dffb0');
    tale(n.n,'fange',pick(FANGEORD))};return n}
function encounter(tving){
  if(G.F.boss||G.area==='start'||G.land&&!tving)return;const r=tving?R()*.66:R();
  if(r<.3){const[p]=spots(1);if(!p)return;const o={x:p.x,y:p.y,m:'chest',s:1.25,lab:'Forbandet kiste',curse:1,on(){if(o.used||G.hold)return;o.used=1;G.hold={q:{n:'Forbandet kiste',done(){SFX.chest();burst(o,30,'#f2d35c',3);spill(o,'forbandet');toast('Forbandelsen er brudt','')}},o,t:14,w:0};toast('Kisten var forbandet','Overlev, så er den din')}};G.things.push(o)}
  else if(r<.52){const[p]=spots(1);if(p)fangeHer(p,4)}
  else if(r<.66&&!H.soldat){const[p]=spots(1);if(!p)return;const n=npcAt('soldat',p.x,p.y,'enc','Giv ham en eliksir');n.enc=()=>{if(!H.pots)return tale(n.n,'soldat','Den tog min arm og min kammerat. Har du en eliksir? Jeg kan ikke betale. Ikke i dag.',1);
    H.pots--;H.soldat=1;G.npcs=G.npcs.filter(x=>x!==n);SFX.pot();toast('','-1 eliksir','#ff9a9a');tale(n.n,'soldat','Det glemmer jeg ikke. Måske ses vi igen.');persist()}}
}
function ambushQuiet(p,n){const mix=G.F.mix.filter(m=>!FOES[m].heavy);for(let i=0;i<n;i++)for(let t=0;t<12;t++){const a=R()*TAU,x=p.x+Math.cos(a)*1.7,y=p.y+Math.sin(a)*1.7;if(open(x,y)){foe(pick(mix),x,y,{el:i===0&&G.lv>1&&R()<.5});break}}}

/* ---------- Samtaler ---------- */
const CHAT={edda:['Folk tror, jeg savner at se. Jeg savner at høre klokken.','Når du går ned, så tæl trinene. Når du går op, så lad være.','Dybet er ikke ondt. Det er sultent. Det er noget andet.','Der er stille i nat. Det plejede at være et godt tegn.'],tove:['Jeg jager ikke for sjov. Jeg jager, fordi jeg er god til det.','Rul altid mod siden. Aldrig bagud. Bagud er der altid en til.','Rødt på gulvet betyder flyt dig. Det er hele undervisningen.'],aske:['Jeg ringer stadig med hånden i søvne.','Vi var fyrre brødre. Nu er jeg en god samling.','Morvar lærte mig at læse. Det gør det sværere.'],ylva:['Priserne er høje, fordi kunderne dør. Det er ikke personligt.'],brok:['Slå hårdt, og passer du på klingen, passer den på dig.']};
/* Det, en person har at tale om lige nu: [tekst, handling, dæmpet, nyt]. Man vælger selv, om man vil høre det */
function topics(u){
  const o=[],m=storyOn()&&mainQ(),q=u.quest||(m&&m.who===u.id&&(m.type==='talk'&&G.area===m.a||m.type==='npc'&&G.safe)?m:null);
  if(q)o.push([q.n,()=>hear(q,u),0,1,1]);if(!G.safe)return o;
  for(const q of choices())if(q.valg.who===u.id)o.push([q.valg.n,()=>dialog({who:u.n,face:u.id,title:q.valg.n,text:q.valg.t,opts:[...q.valg.o.map(c=>[c[0],()=>choose(q,c)]),['Ikke nu',null,1]]}),0,1,1]);
  for(const q of SIDE)if(q.who===u.id&&q.ch2&&(H.q[q.id]||{}).s===2)o.push([q.n,()=>dialog({who:u.n,face:u.id,title:q.n,text:'Du fandt den. Må jeg få den?',opts:q.ch2.map((c,i)=>[c[0],()=>{finish(q,c[2]);tale(u.n,u.id,c[1])},i>0])}),0,1]);
  {const B=budNu();for(const q of offers(u.id))o.push([q.n,()=>offer(q,u),0,B.includes(q)?1:0])}
  return[...o,...(window.talkExtra?window.talkExtra(u):[])]}
/* den røde tråd går videre, når man har lyttet */
function hear(q,u){H.q[q.id].s=3;if(u.quest){G.npcs=G.npcs.filter(n=>n!==u);G.markers=G.markers.filter(k=>k.q!==q.id);burst(u,14,'#ffd75e',2)}SFX.talk();tale(u.n,u.id,G.area==='camp'?q.say.replace('Jeg løber til lejren.','Jeg bliver her i lejren.'):q.say);finishMain(q)}
function offer(q,u){dialog({who:u.n,face:u.id,title:q.n,text:q.t,info:`${q.a?'Sted: '+AREAS[q.a].n+', '+where(q)+'. ':''}Belønning: ${q.r?rewText(q.r):'dit eget valg'}.`,opts:[['Tag opgaven',()=>{SFX.talk();tagOpgave(q)}],['Ikke nu',()=>{const s=qs(q.id);s.nej=(s.nej||0)+1;marks()},1]]})}
window.talkTo=u=>{
  if(typeof talteMed==='function')talteMed(u);
  if(u.enc){u.enc();return true}if(!PPL[u.id])return false;
  if(u.quest){hear(u.quest,u);return true}
  if(u.id==='edda'&&H.soldat===1&&H.kills>60){H.soldat=2;const w=makeItem(H.lvl+1,{q:3});plads(w)?H.bag.push(w):drop(G.p,{item:w});toast('Du fik '+iname(w),'','#ffd75e');tale('Edda','edda','En soldat med én arm var her. Han sagde ikke dit navn, men han efterlod den her til dig.');return true}
  const th=G.safe&&SIDE.find(q=>q.who===u.id&&q.d&&qdone(q.id)&&!H.q[q.id].h),hi=th?th.d:pick((CHAT[u.id]||['Ja?']).filter(s=>!forbi(s)));if(th)H.q[th.id].h=1; // tak for sidst
  const o=topics(u),shopO=u.act==='shop'?['Køb og sælg',shop,0,0,0,'moent']:u.act==='smith'?['Brug essen',smith,0,0,0,'hammer']:null;
  if(!o.length){if(shopO){if(th)tale(u.n,u.id,hi,1);return false}const r=active().find(x=>x.who===u.id);tale(u.n,u.id,r&&!th?`${r.n}: ${goalText(r)}${r.a?', '+where(r):''}.`:hi,1);return true}
  dialog({who:u.n,face:u.id,text:hi,opts:[...(shopO?[shopO]:[]),...o,['Farvel',null,1]]});return true};
const rewText=r=>[r.folk&&FOLK[r.folk].n+' flytter ind i lejren',r.gold&&'guld',r.pots&&'eliksirer',r.sp&&'et evnepoint',r.gem&&(r.gem>1?'ædelsten':'en ædelsten'),r.item&&('en '+QN[r.item.q].toLowerCase()+' ting'),r.up&&'et bedre våben',r.xp&&'erfaring'].filter(Boolean).join(', ');

/* ---------- Opgaver i menuen ---------- */
/* to sider: historien (opg) og sideopgaver (side), valgt med opgFane i bog.js. Grænsen gælder begge samlet, så tallet står øverst på dem begge. Det, man finder ude i verden, sættes ind på siden med sideopgaver af de andre filer, foran Hemmeligheder */
const iGangLinje=()=>{const h=iHist(),n=iGang();return`<p class="igangn">${[0,1,2].map(i=>`<i class="${i<h?'hi':i<n?'si':''}"></i>`).join('')}<b>${n} af ${FOKUS.maks} aktive</b></p>`};
/* Historien er en vej af kapitler, og et tryk på et af dem viser, hvad der skete, og hvad man valgte. Det, man ikke er nået til, er kun et spørgsmålstegn.
   Sideopgaverne har to visninger (opgVis): dem, der er i gang, og dem, man har hjulpet. En person får farve, når man har klaret en opgave for ham, og resten er mørke uden navn, til man har mødt dem.
   kapVist og hosVist er det valgte kapitel (0 er begyndelsen) og den valgte person. Begge glemmes, når menuen lukkes (opgForfra). Prøves i tools/t-opgaveside.js */
let opgVis='igang',kapVist=null,hosVist=null;
const opgForfra=()=>{opgVis='igang';kapVist=hosVist=null},opgFlueben=()=>gult('flueben','valg').replace('class="gu"','class="flue"');
const kapAnsigt=q=>q.type==='boss'?q.k:PPL[q.who]?q.who:q.end&&PPL[q.end[0]]?q.end[0]:'edda';
const opgKnap=(d,q,t)=>`<button class="btn alt" data-do="${d}" data-q="${q.id}">${t}</button>`;
const kapNr=()=>{const i=STORY.findIndex(q=>!qdone(q.id));return i<0?STORY.length:i+1};   // det kapitel, man er nået til
const afsnit=L=>L.filter(Boolean).map(t=>`<p class="told">${esc(t.replace(/\n/g,' '))}</p>`).join('');
function kapFelt(n){if(!n)return`<div><h3>Den tavse klokke</h3>${afsnit([STARTT.oppe])}</div><div>${H.roHoert||kapNr()>1?`<h4>Edda ved porten</h4>${afsnit([EDDA])}`:''}</div>`;
  const q=STORY[n-1],ok=qdone(q.id),hoved=`<h3>${esc(q.n)}</h3><p class="sm">Akt ${q.akt||1}, kapitel ${n}, ${esc(AREAS[q.a].n)}</p>`;
  if(!ok){const[,kendt,hvem]=KENDT.filter(k=>!k[0]||qdone(k[0])).pop();return`<div>${hoved}<p>${esc(goalText(q))}${q.a?', '+esc(where(q)):''}</p><p class="hv">${esc(HVORFOR[q.id]||'')}</p><div class="row">${q===fokusQ()?'<i class="foelg">Du følger den nu</i>':opgKnap('foelg',q,'Følg')}</div></div><div><h4>${esc(hvem||'Stemmen i dybet')}</h4><p>${esc(kendt)}</p></div>`}
  const v=q.valg&&(H.ch||{})[q.id],o=v&&q.valg.o.find(o=>o[1]===v);
  return`<div>${hoved}${afsnit([...(q.viser||[]),q.say||(q.end||[])[1]])}</div><div><h4>Du klarede</h4><p>${esc(q.go)}</p>${o?`<h4>Dit valg</h4><p><b>${esc(o[0])}</b></p>${afsnit([o[2]])}`:q.valg?`<h4>${esc(q.valg.n)}</h4><p>Tal med ${esc(PPL[q.valg.who].n)} i lejren</p>`:''}</div>`}
function histSide(){const nu=kapNr(),n=STORY.length,kl=STORY.filter(q=>qdone(q.id)).length,v=kapVist??Math.min(nu,n),V=choices();
  const led=(i,kl,ind,navn)=>`<button class="kap ${kl}${i===v?' valgt':''}" data-kap="${i}"${i===v?' aria-current="true"':''}><u>${ind}</u><span>${navn}</span></button>`;
  return`<section class="hist vejs"><div class="vtop"><h3>Historien</h3><span>${kl} af ${n} kapitler</span><i style="--d:${kl/n*100}%"></i>${iGangLinje()}</div><div class="kaprul">${led(0,'ok',gult('klokke','quest'),'Den tavse klokke')}${STORY.map((q,i)=>{const ok=qdone(q.id);
    return ok||i+1===nu?led(i+1,ok?'ok':'nu',`<img data-face="${kapAnsigt(q)}" alt="">${V.includes(q)?`<em>!</em>`:ok?opgFlueben():''}`,`<b>${esc(q.n)}</b>`):'<div class="kap"><u>?</u></div>'}).join('')}</div><div class="kapfelt">${kapFelt(v)}</div></section>`}
/* dem, man har hjulpet */
const hosAlle=()=>{const L={};for(const q of SIDE)if(PPL[q.who]&&(!q.uden||fremOpgOk(q))){const o=L[q.who]=L[q.who]||{w:q.who,q:[],ok:[],set:0};o.q.push(q);if(fremOpgOk(q))o.ok.push(q);if((H.q[q.id]||{}).s)o.set=1}return Object.values(L)};
const opgTak=q=>(q.trin&&typeof lfTak==='function'?lfTak(q):q.d)||'';
function hosSide(){const A=hosAlle(),K=A.filter(o=>o.ok.length),v=K.find(o=>o.w===hosVist)||K[0],fl=opgFlueben();
  const kort=o=>{const n=o.ok.length,m=o.q.length;return n?`<button class="hos${n===m?' fuld':''}${o===v?' valgt':''}" data-hos="${o.w}"${o===v?' aria-current="true"':''}><u><img data-face="${o.w}" alt="">${n===m?fl:`<em>${n}/${m}</em>`}</u><span>${esc(PPL[o.w].n)}</span></button>`:`<div class="hos ej"><u><img data-face="${o.w}" alt=""></u><span>${o.set?esc(PPL[o.w].n):'???'}</span></div>`};
  let h='';if(v){const mg=v.q.length-v.ok.length,g=active().filter(q=>q.who===v.w&&!v.ok.includes(q)),sted=[...new Set(v.q.map(fremLand))],hj=v.q[0].land||'camp';
    h=`<div class="hoshd"><img data-face="${v.w}" alt=""><div><h3>${esc(PPL[v.w].n)}</h3><p>${esc(AREAS[hj].n)}</p><p class="kl">${v.ok.length} af ${v.q.length} klaret</p></div></div><ul class="ql">${g.map(q=>`<li><b>${esc(q.n)}</b><span>I gang</span></li>`).join('')}${v.ok.map(q=>`<li class="kl"><div><b>${esc(q.n)}</b><span>${esc(opgTak(q).replace(/\n/g,' ')||AREAS[fremLand(q)].n)}</span></div>${fl}</li>`).join('')}</ul>${mg-g.length>0?`<p class="hint">${mg-g.length} mangler endnu</p>`:''}`}
  else h='<p>Når du har klaret en sideopgave, står den, du hjalp, her.</p>';
  return`<section class="side">${visKnapper()}<p class="hostal"><b>Dem, du har hjulpet</b><span>${K.length} af ${A.length}</span></p><div class="hosg">${[...K,...A.filter(o=>!o.ok.length)].map(kort).join('')}</div></section><section class="hosd">${h}</section>`}
const visKnapper=()=>rolig()?'':`<div class="opgvis">${[['igang','I gang',active().length],['hos','Hjulpet',hosAlle().filter(o=>o.ok.length).length]].map(([k,n,t])=>`<button data-opgvis="${k}" class="${opgVis===k?'on':''}" aria-pressed="${opgVis===k}"><span>${n}</span><b>${t}</b></button>`).join('')}</div>`;
/* vejen ruller hen til det valgte kapitel, når siden åbnes, og bliver ellers stående, hvor man har rullet hen */
let kapX=null;const kapHusk=()=>{const r=document.querySelector('#menu .kaprul');kapX=r?r.scrollLeft:null},kapRul=()=>{const r=document.querySelector('#menu .kaprul');if(!r)return;if(kapX!==null){r.scrollLeft=kapX;return}const v=r.querySelector('.valgt');if(v)r.scrollLeft=v.offsetLeft-(r.clientWidth-v.offsetWidth)/2};
window.questTab=()=>{const A=active(),dn=SIDE.filter(q=>qdone(q.id)).length,fq=fokusQ(),W=ventende();
  const row=q=>`<li class="${q===fq?'foelges':''}"><b>${esc(q.n)}</b><span>${esc(goalText(q))}${q.a?', '+esc(where(q)):''}</span><div class="row">${q===fq?'<i class="foelg">Du følger den nu</i>':opgKnap('foelg',q,'Følg')}${opgKnap('laeg',q,'Læg til side')}</div></li>`,vrow=q=>`<li class="vent"><b>${esc(q.n)}</b><span>${esc(goalText(q))}</span><div class="row">${opgKnap('frem',q,fyldt()?'Byt ind':'Tag frem')}</div></li>`;
  if(opgFane!=='side')return histSide();if(opgVis==='hos'&&!rolig())return hosSide();
  return`<section class="side">${visKnapper()}${iGangLinje()}<h3>Sideopgaver</h3><p class="hint">${dn} af ${SIDE.length} klaret</p><p class="tegnf"><span class="ny"><b>!</b>Ny opgave</span><span class="igang"><b>?</b>I gang</span><span class="klar"><b>?</b>Kan afsluttes</span></p>${A.length?`<ul class="ql">${A.map(q=>row(q)).join('')}</ul>${fyldt()?`<p class="hint">${iHist()?'Der er fuldt. Historien tæller med som én af de tre.':'Der er fuldt.'} Når en af dem er klaret, dukker den næste op ude i verden.</p>`:''}`:'<p>Du har ingen opgaver lige nu. '+(rolig()?'Folk i lejren har brug for hjælp, når de tre lys er slukket.':'Folk med et udråbstegn i lejren har brug for hjælp, og ude i verden dukker der nye op.')+'</p>'}${W.length?`<h3>Lagt til side</h3><p class="hint">De husker, hvor langt du er nået.${fyldt()?` Bytter du en ind, bliver ${esc(vigerFor().n)} lagt til side.`:''}</p><ul class="ql">${W.map(vrow).join('')}</ul>`:''}</section><section class="verden"></section>`};
window.floorMark=(a,f)=>{const m=storyOn()&&mainQ();return m&&m.a===a&&m.f===f?'main':active().some(q=>q.a===a&&q.f===f)?'side':''};
window.onBegin=fresh=>{if(!fresh)return false;go('mark',0);return true};

/* ---------- Stemmen ---------- */
let hviskT=-99;
function hvisk(id,t,vent=2){if(!t||!storyOn()||qdone('m9')||G.area==='bane'||G.area==='dag'||G.area==='start')return;H.hoert=H.hoert||{};if(H.hoert[id])return;H.hoert[id]=1;
  later(vent,()=>{if(G.t-hviskT<14&&G.t>=hviskT||typeof tales!=='undefined'&&tales.length)return;hviskT=G.t;SFX.talk&&SFX.talk();tale('Stemmen','stemme',t)})}
HOOK.push((t,d)=>{if(!H||!G.p)return;
  if(t==='enter'){if(G.safe){if(H.kills>40)hvisk('lejr',HVISK.lejr,6)}else if(G.f===0&&!(G.area==='mark'&&(!H.kills||qdone('n1'))))hvisk('sted-'+G.area,HVISK.sted[G.area],G.area==='mark'?9:4);return}
  if(t==='kill'){if(d.boss&&d.k==='hald')hvisk('konge',HVISK.konge,3);for(const[n,s]of HVISK.drab)if(H.kills>=n&&H.kills<n+40){hvisk('drab-'+n,s,n===1?1:3);break}return}
  if(t==='hurt'&&G.p.hp<S.hp*.22&&G.p.hp>0)hvisk('lav',HVISK.lav,5);
  if(t==='die'){const n=(H.deaths||0)%HVISK.fald.length;if(storyOn()&&!qdone('m9')&&G.area!=='bane'&&G.area!=='dag')tale('Stemmen','stemme',HVISK.fald[n],1)}});
