/* DREADKNELL: lande med deres egen form. De andre vide lande er firkantede felter; et land her er tegnet i hånden, så man kan kende det på kortet. Den druknede kyst var det første.
   FORMT[a] er tegnet, som landet ses på kortet: x mod højre, y nedad, i tegningens egne mål (midt er midten, maal er felter pr. streg). fp(a,x,y) giver feltet.
   land: omrids, én liste pr. stykke land. Uden for kan ingen gå: vand er, hvor mange felter hav der er langs kanten (ellers er der det, landets tema har: bakker, lava eller skyer). bro: sandbanker mellem stykkerne [bredde i felter, punkter]. n: kortets side i felter.
   by: gaderne males på kortet. top og trin: landets egen højde (formHoej). planker: broerne bliver til gangbroer af brædder.
   Inde i landet: slugt: huller, man ser ned i. rev: smalle sprækker [bredde i felter, punkter]. soe: søer som omrids. soer: runde søer [x, y, radius i felter]. flod: [bredde i felter, punkter]. oer: jord midt i en slugt eller sø. vad: [x, y, felter] steder, der altid er tørre. Vejene går altid tørt over vand, men ikke over en slugt: dér skal der en bro til.
   luft: mindste afstand mellem to flokke (de andre lande har FUND.luft). doed: hvor dødsporten helst står. Alt andet hedder det samme som i LAND og VIDT, bare i tegningens mål.
   ind på en udgang er vejen ind i landet, for udgangene ligger ikke i kanten af kortet her.
   vidLand() i vidder.js læser det, landAaben() i aaben.js former jorden. L.udg er landets udgave: den skal sættes op, når formen ændres, så gamle heltes kort bliver flyttet (land() nederst). Prøves i tools/t-landform.js */
const FORMT={kyst:{n:204,midt:[343,237],maal:.277,luft:42,fyld:1.7,udg:4,foer:{3:[148,.196]},vand:7,sand:1,
  land:[
    [[62,104],[98,84],[142,88],[168,114],[170,146],[157,180],[160,226],[180,264],[214,288],[262,298],[304,292],[330,276],[362,268],[404,266],[436,276],[462,290],[500,282],[526,252],[530,214],[517,182],[521,142],[546,112],[588,98],[626,108],[648,142],[656,190],[654,250],[638,312],[600,362],[544,392],[486,398],[452,410],[404,416],[352,406],[306,414],[246,412],[196,398],[142,384],[96,348],[62,300],[40,246],[34,186],[42,136]],
    [[214,150],[222,116],[262,100],[304,108],[326,136],[318,170],[288,194],[246,196],[220,178]],
    [[360,138],[372,106],[410,94],[446,106],[460,136],[444,168],[406,180],[372,168]],
    [[306,226],[322,204],[354,200],[382,214],[388,236],[364,254],[330,252]]],
  bro:[[7,[[160,130],[190,134],[226,146]]],[7,[[312,146],[340,134],[370,138]]],[7,[[450,140],[486,142],[532,158]]],[7,[[292,184],[308,196],[326,212]]]],
  start:'slagge',sten:[250,344],
  pletter:[[80,214,13,.5],[126,322,13,.6],[236,368,13,.7],[396,356,14,.6],[590,136,10,.45],[606,248,12,.6],[530,350,13,.7],[270,150,10,.45],[410,138,9,.45]],
  hoved:[[[44,152],[78,166],[96,210],[112,268],[156,316],[222,334],[300,336],[396,334],[486,328],[556,298],[588,240],[602,190],[646,166]],[[396,334],[392,308],[398,290]]],
  veje:[[[96,210],[116,166],[138,130],[176,132],[226,146],[270,162],[314,146],[340,134],[368,138],[408,154],[450,140],[492,143],[534,158],[602,190]],[[288,184],[308,196],[334,218]],[[300,336],[310,370],[312,404]],[[588,240],[560,236],[546,232]]],
  ud:[{til:'slagge',x:44,y:152,ind:[.7,.7]},{til:'vidde',x:646,y:166,ind:[-.7,.7]},{til:'vindeby',x:312,y:404,ind:[-.7,-.7]}],
  porte:[{a:'by',x:398,y:284},{a:'vrag',x:546,y:228}],
  plads:[[118,112],[436,124],[582,122],[400,304]],segl:[352,352],doed:[512,362],
  steder:[[266,140],[616,302],[396,130],[92,276],[176,366],[84,130],[414,384],[348,226]],
  klip:[15,2.2,4]},
/* Gravmarken: en bred dal mellem to bjergkamme med en flod igennem og klostret for enden */
mark:{start:'camp',n:214,midt:[306,190],maal:.313,luft:34,kam:{m:['sten2','sten','sten2'],s:[2.8,4.6],hver:3.8},fyld:1.9,udg:3,
  land:[[[36,266],[54,226],[92,204],[134,212],[164,200],[190,160],[232,124],[266,132],[292,122],[312,86],[352,66],[386,72],[406,44],[440,16],[490,18],[520,46],[506,88],[520,116],[556,132],[582,180],[572,236],[534,268],[488,276],[456,300],[420,300],[392,336],[336,346],[300,328],[262,340],[204,346],[160,330],[104,340],[52,314]]],
  flod:[[5.5,[[530,120],[470,150],[400,186],[320,214],[250,258],[180,300],[128,346]]]],
  soe:[[[196,268],[222,258],[242,264],[238,282],[212,292],[190,284]],[[420,160],[446,150],[466,152],[462,168],[438,178],[418,174]]],
  vad:[[500,136,4],[154,318,4]],
  sten:[284,206],
  pletter:[[92,276,12,.75],[188,240,13,.9],[286,300,13,.7],[250,190,12,.6],[322,176,12,.55],[434,92,10,.25],[476,214,12,.8],[366,120,11,.9]],
  hoved:[[[60,284],[104,276],[140,264],[220,232],[300,190],[370,140],[430,96],[462,62]],[[300,190],[344,204],[400,220],[470,218],[552,208]]],
  veje:[[[220,232],[262,264],[300,292],[350,326]],[[470,218],[452,240],[430,260]],[[300,292],[372,278],[430,260]],[[104,276],[140,310],[210,320],[300,292]],[[470,218],[500,176],[486,120],[462,82]]],
  ud:[{til:'camp',x:60,y:284,ind:[0,-1]},{til:'skov',x:552,y:208,ind:[-1,0]},{til:'lund',x:350,y:326,ind:[-.7,-.7]}],
  porte:[{a:'kloster',x:464,y:52},{a:'rede',x:430,y:254}],
  plads:[[182,248],[356,276],[322,178]],segl:[[128,238],[392,140]],doed:[516,240],
  steder:[[384,300],[256,146],[340,106],[500,262],[520,158],[232,322],[186,212]],
  huse:[[150,284,5,7,5,2.6],[210,196,5,5,4,1.8],[306,142,5,5,4,1.6],[420,208,4,6,4,1.7],[340,250,5,5,4,1.7],[90,312,5,5,4,1.5],[404,112,4,5,4,1.6],[530,196,4,4,4,1.6],[470,268,4,5,4,1.4],[272,240,5,6,4,1.8],[270,324,5,5,4,1.6]],
  grave:[[120,246,9,5],[270,216,8,4],[300,268,7,5],[388,232,7,5],[236,170,6,4],[346,152,6,4],[490,190,6,5],[116,300,6,4],[430,122,7,4],[402,276,6,4],[186,328,6,3]],
  klip:[17,2.4,4.6]},
/* Den døde skov: en krum halvmåne rundt om en dyb slugt */
skov:{start:'mark',n:210,midt:[302,186],maal:.335,luft:34,fyld:1.9,udg:3,kam:{m:['trae','trae2','sten2','trae2'],s:[1.7,2.5],hver:3},
  land:[[[74,338],[52,300],[40,250],[52,190],[88,122],[130,74],[176,60],[216,34],[262,26],[308,36],[352,22],[404,40],[446,76],[508,108],[546,164],[568,214],[562,268],[536,314],[492,316],[470,280],[458,238],[424,204],[388,186],[352,164],[300,160],[250,170],[210,196],[186,230],[172,270],[168,318],[126,348]]],
  slugt:[[[180,230],[204,190],[248,163],[300,153],[354,157],[394,180],[430,200],[464,234],[478,280],[498,330],[470,380],[150,380],[158,316],[164,268]]],
  soer:[[216,110,5],[76,232,5]],sten:[286,102],
  pletter:[[98,196,12,.95],[164,104,12,1],[240,64,12,1],[332,106,12,.9],[424,92,11,.7],[118,282,11,.95],[506,192,12,1]],
  hoved:[[[84,150],[116,130],[160,104],[230,86],[320,84],[410,110],[474,164],[508,226],[522,290]],[[320,84],[308,112],[302,140]],[[320,84],[342,72],[352,60]]],
  veje:[[[116,130],[98,190],[104,250],[118,318]],[[160,104],[156,170],[130,226],[104,250]],[[410,110],[396,140],[420,172],[474,164]]],
  ud:[{til:'mark',x:84,y:150,ind:[0,-1]},{til:'slagge',x:522,y:290,ind:[-.7,-.7]},{til:'mose',x:118,y:318,ind:[-.7,-.7]}],
  porte:[{a:'hoj',x:354,y:52},{a:'dyb',x:302,y:132}],
  plads:[[184,120],[262,112],[446,164]],segl:[366,132],doed:[64,256],
  steder:[[238,132],[478,104],[536,200],[206,58],[70,206],[148,246],[400,152]],
  klip:[15,2.2,4]},
/* Slaggemarken: en ring om et krater af lava med Klokkens bund på en ø i midten */
slagge:{start:'skov',n:192,midt:[300,186],maal:.32,luft:39,fyld:1.9,udg:3,
  land:[[[566,186],[518,236],[504,293],[420,315],[344,342],[256,342],[180,315],[97,293],[82,236],[34,186],[76,135],[105,84],[174,49],[258,38],[346,23],[416,60],[504,79],[523,135]]],
  slugt:[[[447,184],[420,216],[389,244],[336,260],[278,254],[218,248],[197,214],[165,184],[193,153],[223,124],[276,108],[334,114],[394,120],[415,154]]],
  oer:[[[361,184],[348,202],[325,217],[293,212],[263,204],[259,184],[265,165],[292,153],[323,155],[353,164]]],
  bro:[[11,[[432,238],[352,206],[318,192]]]],
  sten:[346,86],
  pletter:[[146,116,11,.5],[236,72,10,.5],[116,216,12,.6],[352,90,12,.35],[250,308,11,.55],[436,284,10,.5],[486,156,11,.4]],
  hoved:[[[104,96],[190,66],[300,58],[410,74],[470,118],[500,180],[486,236],[462,272]],[[470,118],[486,128],[500,142]],[[486,236],[432,238],[352,206],[320,193]]],
  veje:[[[104,96],[82,160],[108,242],[196,308],[310,324],[410,300],[462,272]],[[108,242],[104,262]]],
  ud:[{til:'skov',x:104,y:96,ind:[1,0]},{til:'kyst',x:462,y:276,ind:[-.7,-.7]},{til:'oerken',x:108,y:260,ind:[0,-1]}],
  porte:[{a:'glod',x:504,y:134},{a:'spejl',x:304,y:288},{a:'hjerte',x:308,y:180}],
  plads:[[438,98]],segl:[286,92],doed:[524,236],
  steder:[[146,190],[226,276],[230,96],[384,322],[530,190],[64,196],[398,106]],
  klip:[14,2.2,3.8]},
/* Hvidvidden: en lang, bred gletsjer, der bugter sig mellem fjeldene, med sprækker i isen */
vidde:{start:'kyst',n:214,midt:[290,196],maal:.315,luft:38,fyld:1.9,udg:3,kam:{m:['sten2','Q_drive','sten','Q_krystal'],s:[2.6,4],hver:3.8},
  land:[[[40,96],[58,58],[104,42],[170,34],[250,52],[310,86],[366,84],[424,48],[500,30],[558,58],[576,126],[544,182],[474,218],[404,232],[356,264],[296,312],[214,340],[126,340],[60,306],[50,248],[92,214],[164,206],[216,184],[196,156],[124,154],[60,142]]],
  rev:[[4,[[248,58],[268,92]]],[4.5,[[404,82],[430,100]]],[4,[[176,226],[202,236]]],[5,[[346,174],[364,196]]],[4,[[470,146],[502,162]]],[4,[[128,308],[160,318]]]],
  sten:[292,114],
  pletter:[[130,94,12,.6],[250,132,12,.7],[108,258,11,.7],[254,272,12,.6],[370,122,12,.55],[446,196,10,.7],[510,84,10,.2]],
  hoved:[[[66,100],[150,92],[230,112],[310,146],[390,142],[470,112],[528,94]],[[390,142],[418,162],[442,186]],[[310,146],[290,214],[220,262],[140,272],[88,276]]],
  veje:[[[290,214],[370,214],[442,186]]],
  ud:[{til:'kyst',x:66,y:100,ind:[1,0]},{til:'tinder',x:88,y:276,ind:[0,-1]}],
  porte:[{a:'taarn',x:530,y:84},{a:'ulvehi',x:444,y:178}],
  plads:[[186,288],[284,250],[404,194],[340,126]],segl:[352,106],doed:[92,312],
  steder:[[126,232],[238,312],[482,60],[350,236],[548,146],[118,64],[204,66]],
  klip:[14,2.4,4.2]},
/* Sangskoven: lyse lysninger som blade på en blomst omkring en sø */
lund:{start:'mark',n:204,midt:[294,190],maal:.33,luft:38,fyld:1.8,udg:3,kam:{m:['loevtrae','loevtrae2'],s:[1.8,2.6],hver:3},
  land:[[[238,96],[210,50],[150,28],[88,48],[72,104],[108,146],[168,163],[92,178],[46,216],[58,280],[122,314],[188,298],[216,254],[238,306],[284,348],[350,342],[384,300],[374,252],[430,286],[498,278],[540,228],[518,172],[434,153],[492,130],[504,72],[448,28],[380,34],[344,76],[332,102],[290,106]]],
  soe:[[[377,184],[354,202],[336,222],[296,221],[258,219],[231,204],[226,184],[226,162],[263,153],[296,140],[331,152],[362,163]]],
  sten:[206,162],
  pletter:[[136,92,12,1],[160,234,12,1],[214,134,11,1],[388,172,11,1],[310,300,11,1],[466,222,12,1],[430,92,12,1]],
  hoved:[[[112,84],[180,110],[222,136],[296,124],[372,140],[424,100],[448,74]]],
  veje:[[[222,136],[198,196],[160,238],[120,264]],[[372,140],[402,190],[466,214]],[[198,196],[238,244],[310,268],[376,236],[402,190]]],
  ud:[{til:'mark',x:112,y:84,ind:[1,0]},{til:'mose',x:120,y:264,ind:[0,-1]}],
  porte:[{a:'rod',x:450,y:66}],
  plads:[[178,216],[398,126],[440,222]],doed:[524,214],
  steder:[[82,214],[312,314],[486,104],[424,258],[494,184],[184,274],[482,250]],
  klip:[11,2.2,3.6]},
/* Tågemosen: øer i mosen, bundet sammen af brede gangbroer */
mose:{start:'skov',n:226,midt:[300,190],maal:.33,luft:38,fyld:1.7,udg:3,vand:9,planker:1,
  land:[[[520,66],[499,85],[470,101],[427,105],[392,93],[358,78],[372,56],[384,35],[428,31],[470,31],[504,45]],[[366,116],[361,137],[329,151],[290,152],[251,147],[238,126],[228,104],[257,89],[290,77],[329,82],[357,96]],[[222,92],[198,114],[172,135],[125,133],[83,126],[58,105],[63,80],[80,56],[126,52],[172,49],[200,69]],[[140,214],[139,241],[102,251],[64,256],[34,238],[24,214],[30,188],[67,178],[105,170],[130,191]],[[285,216],[271,235],[248,251],[212,249],[175,245],[162,226],[157,206],[178,189],[211,182],[248,181],[270,198]],[[474,212],[452,231],[431,251],[388,252],[347,249],[318,233],[312,212],[314,190],[351,179],[388,167],[426,178],[459,191]],[[579,160],[572,185],[541,195],[508,201],[485,182],[469,160],[483,137],[510,123],[544,120],[567,138]],[[572,302],[550,322],[518,337],[472,341],[433,329],[399,314],[412,292],[427,271],[473,266],[519,267],[554,281]],[[378,310],[354,327],[328,343],[287,339],[251,329],[239,310],[256,292],[284,277],[324,283],[364,289]],[[208,314],[200,335],[161,346],[116,345],[74,335],[70,314],[73,292],[117,284],[162,280],[198,294]]],
  bro:[[9.5,[[400,82],[380,90],[340,106]]],[9.5,[[250,110],[226,108],[196,104]]],[9.5,[[112,124],[102,168],[96,200]]],[9.5,[[138,226],[156,226],[180,226]]],[9.5,[[290,140],[272,172],[250,200]]],[9.5,[[280,222],[306,220],[330,216]]],[9.5,[[450,196],[470,186],[494,174]]],[9.5,[[412,238],[432,256],[452,276]]],[9.5,[[420,302],[384,304],[340,310]]],[9.5,[[250,312],[224,312],[190,310]]],[9.5,[[100,246],[110,264],[122,288]]],[9.5,[[472,92],[490,112],[506,138]]]],
  sten:[326,94],
  pletter:[[436,72,11,.9],[140,98,12,1],[516,164,10,1],[300,120,11,.9],[92,222,11,1],[388,212,12,1],[226,226,11,.9]],
  hoved:[[[456,60],[380,90],[300,118],[226,108],[150,104],[130,96]]],
  veje:[[[300,118],[272,172],[226,226],[156,226],[92,222],[110,264],[136,304]],[[226,226],[306,220],[388,212],[432,256],[490,294]],[[456,60],[490,112],[518,160],[470,186],[388,212]],[[490,294],[384,304],[300,314],[224,312],[136,304]],[[130,96],[102,168],[92,222]]],
  ud:[{til:'skov',x:456,y:60,ind:[0,1]},{til:'lund',x:490,y:296,ind:[-1,0]},{til:'oerken',x:136,y:306,ind:[0,-1]}],
  porte:[{a:'kro',x:128,y:86}],
  plads:[[164,120],[424,92],[352,202]],doed:[346,134],
  steder:[[398,58],[400,230],[534,148],[214,246],[66,210],[176,68],[302,300]],
  klip:[6,2,3]},
/* Det store sand: et åbent hav af klitter med en oase langt fra vejen */
oerken:{start:'slagge',n:180,midt:[302,187],maal:.264,luft:37,fyld:1.8,udg:3,bakke:{h:2.7,l:42,skarp:1},
  land:[[[34,150],[70,84],[140,54],[220,62],[290,30],[380,40],[450,28],[530,66],[570,136],[556,214],[570,276],[510,326],[420,322],[340,346],[250,326],[160,336],[80,300],[48,232]]],
  soer:[[152,256,6.5],[470,206,4.2]],
  sten:[376,152],
  pletter:[[420,116,13,1],[200,130,12,1],[512,136,13,1],[320,232,13,1],[96,216,12,1],[452,266,13,1],[300,290,12,1]],
  hoved:[[[474,68],[424,130],[404,184],[358,208],[350,194]]],
  veje:[[[358,208],[330,240],[384,296],[432,312]],[[358,208],[270,190],[190,140],[104,82]]],
  ud:[{til:'slagge',x:474,y:68,ind:[0,1]},{til:'mose',x:104,y:82,ind:[1,0]},{til:'vindeby',x:432,y:310,ind:[-1,0]}],
  porte:[{a:'soltempel',x:350,y:188}],
  plads:[[84,176],[520,178],[330,316]],doed:[66,240],
  steder:[[270,110],[236,296],[530,236],[246,232],[96,286],[548,98],[152,226]],
  klip:[12,2.8,5.2]},
/* Vindeby: en rund by på en bakke. Gaderne går i to ringe om torvet og rådhuset på toppen */
vindeby:{start:'kyst',n:166,midt:[300,186],maal:.302,luft:35,fyld:1.9,udg:3,top:[300,186,58,3.4],by:1,
  land:[[[532,186],[513,226],[491,265],[449,297],[392,315],[333,334],[269,325],[204,321],[155,294],[109,265],[81,227],[78,186],[77,144],[116,110],[148,73],[208,57],[268,42],[332,42],[392,57],[452,73],[484,110],[523,144]]],
  sten:[352,203],
  pletter:[[279,199,14,0.1],[300,90,11,0.12],[455,186,11,0.12],[185,121,11,0.12],[410,254,11,0.12],[145,186,11,0.12],[300,282,11,0.12],[190,254,11,0.12],[366,99,11,0.12]],
  hoved:[[[445,96],[410,118],[361,148],[386,186],[361,224],[321,225],[279,199],[307,182]]],
  veje:[[[361,148],[380,166],[386,186],[380,206],[361,224],[333,235],[300,239],[267,235],[239,224],[220,206],[214,186],[220,166],[239,148],[267,137],[300,133],[333,137],[361,148]],[[410,118],[435,138],[450,161],[456,186],[450,211],[435,234],[410,254],[378,270],[340,279],[300,282],[260,279],[222,270],[190,254],[165,234],[150,211],[144,186],[150,161],[165,138],[190,118],[222,102],[260,93],[300,90],[340,93],[378,102],[410,118]],[[138,109],[176,126],[227,158],[279,199]],[[155,276],[190,254],[239,224],[279,199]]],
  ud:[{til:'kyst',x:445,y:96,ind:[0,1]},{til:'oerken',x:138,y:109,ind:[1,0]},{til:'tinder',x:155,y:276,ind:[0,-1]}],
  porte:[{a:'raadhus',x:314,y:177}],
  plads:[[204,109],[391,266],[211,267]],doed:[300,314],
  steder:[[108,227],[398,299],[211,73],[300,261],[492,230],[368,66],[176,187]],
  klip:[0,1,1]},
/* Krystaltinderne: tre terrasser op ad bjerget, bundet sammen af brede ramper */
tinder:{start:'vidde',n:214,midt:[305,188],maal:.323,luft:36,fyld:1.9,udg:3,trin:[0,3,6],
  land:[[[44,304],[70,262],[150,246],[260,254],[360,244],[470,252],[552,266],[568,308],[520,342],[400,348],[270,344],[140,348],[66,338]],[[96,190],[130,152],[220,144],[320,150],[430,140],[508,156],[522,198],[470,224],[350,228],[230,224],[130,228]],[[188,96],[212,56],[284,32],[360,28],[438,44],[468,84],[432,114],[330,122],[236,122]]],
  bro:[[12,[[448,96],[458,158]]],[12,[[474,206],[496,268]]],[12,[[148,166],[218,102]]]],
  sten:[376,58],
  pletter:[[330,82,11,.3],[236,84,10,.5],[176,186,11,.4],[320,190,12,.25],[466,184,11,.55],[430,300,12,.4],[180,302,12,.3]],
  hoved:[[[434,68],[446,92],[458,152],[474,192],[494,262],[466,300],[332,300],[330,290]]],
  veje:[[[332,300],[190,300],[84,302]],[[434,68],[330,74],[240,82],[206,113],[160,155],[190,186],[330,190],[474,192]]],
  ud:[{til:'vidde',x:434,y:68,ind:[0,1]},{til:'vindeby',x:84,y:302,ind:[1,0]}],
  porte:[{a:'grotte',x:330,y:280}],
  plads:[[244,96],[440,204],[118,318]],doed:[220,328],
  steder:[[250,210],[292,50],[508,178],[392,160],[544,308],[400,102],[110,268]],
  klip:[20,2.6,5]}};
/* tegningen ligger på skrå i forhold til felterne, ligesom kortet (landkort.js): et felt mod højre på kortet er ét op ad x og ét ned ad y */
const fp=(a,X,Y)=>{const F=FORMT[a],u=(X-F.midt[0])*F.maal*Math.SQRT1_2,v=(Y-F.midt[1])*F.maal/.62*Math.SQRT1_2;return[Math.round(F.n/2+u+v),Math.round(F.n/2+v-u)]};
/* felterne i landet: land er 1, hvor der er jord, kyst er felter ind til kanten (under nul: ud til land), vd er søer og floder, og dyb er slugter. Regnes én gang */
const formGemt={};
function formAf(a){if(formGemt[a])return formGemt[a];const F=FORMT[a],n=F.n,land=new Uint8Array(n*n),q=F.maal*Math.SQRT1_2,ud=[];
  // omridset rundes af, så der ikke er knæk
  const blød=L=>{const o=[];for(let i=0;i<L.length;i++){const[p0,p1,p2,p3]=[-1,0,1,2].map(d=>L[(i+d+L.length)%L.length]);for(let t=0;t<1;t+=.25)o.push([0,1].map(k=>.5*(2*p1[k]+(p2[k]-p0[k])*t+(2*p0[k]-5*p1[k]+4*p2[k]-p3[k])*t*t+(3*p1[k]-p0[k]-3*p2[k]+p3[k])*t*t*t)))}return o};
  for(const l of F.land)ud.push(blød(l));
  const slugt=(F.slugt||[]).map(blød),soe=(F.soe||[]).map(blød),oer=(F.oer||[]).map(blød),stk=L=>L.map(([x,y])=>{const u=(x-F.midt[0])*q,v=(y-F.midt[1])*q/.62;return[n/2+u+v,n/2+v-u]}),
    langs=(L,x,y)=>{let m=99;for(let j=1;j<L.length;j++){const[ax,ay]=L[j-1],[bx,by]=L[j],t=clamp(((x+.5-ax)*(bx-ax)+(y+.5-ay)*(by-ay))/((bx-ax)**2+(by-ay)**2),0,1);m=Math.min(m,Math.hypot(ax+(bx-ax)*t-x-.5,ay+(by-ay)*t-y-.5))}return m},
    flod=(F.flod||[]).map(([b,L])=>[b/2,stk(L)]),rev=(F.rev||[]).map(([b,L])=>[b/2,stk(L)]),vad=[...(F.vad||[]).map(([x,y,r])=>[...stk([[x,y]])[0],r]),...[...F.ud,...F.porte].map(o=>[...stk([[o.x,o.y]])[0],5]),...F.steder.map(o=>[...stk([o])[0],7]),[...stk([F.sten])[0],5]],veje=[...F.hoved,...F.veje].map(stk),soer=(F.soer||[]).map(([x,y,r])=>[...stk([[x,y]])[0],r]),vd=new Uint8Array(n*n),dyb=new Uint8Array(n*n),bane=new Uint8Array(n*n),inde_=new Uint8Array(n*n),nr=new Uint8Array(n*n);
  const kasse=ud.map(L=>[Math.min(...L.map(p=>p[0])),Math.min(...L.map(p=>p[1])),Math.max(...L.map(p=>p[0])),Math.max(...L.map(p=>p[1]))]),
    inde=(L,x,y)=>{let c=false;for(let i=0,j=L.length-1;i<L.length;j=i++){const[a0,b0]=L[i],[a1,b1]=L[j];if(b0>y!==b1>y&&x<(a1-a0)*(y-b0)/(b1-b0)+a0)c=!c}return c},
    bro=(F.bro||[]).map(([b,L])=>[b/2,stk(L)]);
  for(let y=5;y<n-5;y++)for(let x=5;x<n-5;x++){ // små vige i kanten
    const px=x+.5+Math.sin(y*.37+1.3)*.9+Math.sin(y*.13+x*.09)*1.5,py=y+.5+Math.sin(x*.41+.4)*.9+Math.sin(x*.15-y*.07+2)*1.5,u=(px-py)/2/q+F.midt[0],v=((px+py)/2-n/2)/q*.62+F.midt[1];let i=ud.findIndex((L,i)=>{const k=kasse[i];return u>=k[0]&&v>=k[1]&&u<=k[2]&&v<=k[3]&&inde(L,u,v)});
    // slugter og vand inde i landet. Hvor en vej går over, og ved vadestederne, bliver der stående en bred bræmme tør jord
    if(i>=0&&!oer.some(L=>inde(L,u,v))){const k=y*n+x,h=slugt.some(L=>inde(L,u,v))||rev.some(([r,L])=>langs(L,x,y)<r+Math.sin(x*.9+y*.5)*.5)?2:soe.some(L=>inde(L,u,v))||soer.some(([a,b,r])=>Math.hypot(a-x-.5,b-y-.5)<r+Math.sin(x*.7+y*.4)*.4+Math.sin(y*.6-x*.3)*.4)||flod.some(([r,L])=>langs(L,x,y)<r+Math.sin(x*.4+y*.27)*.5)?1:0;
      if(h&&!vad.some(([a,b,r])=>Math.hypot(a-x-.5,b-y-.5)<r)&&!(h===1&&veje.some(L=>langs(L,x,y)<3.4))){i=-1;(h===2?dyb:vd)[k]=1}}
    if(i<0&&slugt.some(L=>inde(L,u,v)))dyb[y*n+x]=1;   // slugten kan også gå ud over kanten
    if(i<0&&bro.some(([r,L])=>langs(L,x,y)<r+Math.sin(x*.5+y*.3)*.45)){i=0;vd[y*n+x]=dyb[y*n+x]=0;bane[y*n+x]=1}
    if(i>=0){land[y*n+x]=1;nr[y*n+x]=bane[y*n+x]?0:i+1;inde_[y*n+x]=bane[y*n+x]?0:1}}
  const afst=(v,her=k=>land[k]===v)=>{const D=new Float32Array(n*n).fill(99),W=Math.SQRT2,til=(k,o,l)=>{if(D[o]+l<D[k])D[k]=D[o]+l};for(let k=0;k<n*n;k++)if(her(k))D[k]=0;for(let y=1;y<n-1;y++)for(let x=1;x<n-1;x++){const k=y*n+x;til(k,k-1,1);til(k,k-n,1);til(k,k-n-1,W);til(k,k-n+1,W)}for(let y=n-2;y>0;y--)for(let x=n-2;x>0;x--){const k=y*n+x;til(k,k+1,1);til(k,k+n,1);til(k,k+n+1,W);til(k,k+n-1,W)}return D},I=afst(0),U=afst(1),kyst=new Float32Array(n*n);
  for(let k=0;k<n*n;k++)kyst[k]=land[k]?I[k]:-U[k];const til=F.trin&&ud.map((_,i)=>afst(1,k=>nr[k]===i+1));return formGemt[a]={land,kyst,vd,dyb,inde:inde_,n,til}}
/* tegningens mål bliver til felter. Kaldes af vidLand() i stedet for de regnestykker, de firkantede lande bruger */
function formLand(a,L){const F=FORMT[a],P=([x,y,...r])=>[...fp(a,x,y),...r],om=v=>(v||[]).map(P);Object.assign(L,{n:F.n,udg:F.udg,luft:F.luft,fyld:F.fyld,sten:P(F.sten),plads:om(F.plads),pletter:om(F.pletter),doed:P(F.doed)});
  if(F.bakke)L.bakke={...F.bakke};L.hoved=F.hoved.map(om);L.veje=[...L.hoved,...F.veje.map(om)];
  for(const q of L.ud){const o=F.ud.find(o=>o.til===q.til);[q.x,q.y]=fp(a,o.x,o.y);q.ind=o.ind}for(const q of L.porte){const o=F.porte.find(o=>o.a===q.a);[q.x,q.y]=fp(a,o.x,o.y)}
  if(F.segl){const S=[].concat(F.segl[0].length?F.segl:[F.segl]);for(const s of SEGL)if(s.a===a)[s.x,s.y]=P(S.shift())}}
/* store ting langs kanten, uden for det sted man kan gå: bjergkamme, stammer, krystaller. De er store bagtil og små foran, så de aldrig dækker helten. FORMT[a].kam: {m: ting, s: [mindst, størst], hver: felter imellem, ud: hvor langt ude} */
function formKam(a,{P,lamp}){const K=(FORMT[a]||{}).kam;if(!K||!LAND[a].form||!P.length)return;const A=formAf(a).kyst,S=[],r=rng(LAND[a].fro*3+1),L=[];for(let k=0;k<N*N;k++)if(!G.g[k]&&!G.slugt[k]&&A[k]<=-(K.ud||2)&&A[k]>-(K.ud||2)-1.5)L.push([r(),k]);L.sort((a,b)=>a[0]-b[0]);
  for(const[,k]of L){const x=k%N+.5,y=(k/N|0)+.5;if([...LAND[a].ud,...LAND[a].porte].some(q=>Math.hypot(q.x-x,q.y-y)<8)||S.some(s=>Math.hypot(s[0]-x,s[1]-y)<K.hver))continue;S.push([x,y]);const d=q=>A[clamp((y|0)+q,0,N-1)*N+clamp((x|0)+q,0,N-1)],bag=d(3)>d(-3),s=bag?K.s:[K.s[0]*.4,K.s[0]*.62];P(pick(K.m),x,y,{s:rnd(...s),klit:1})}}
/* planker over sandbankerne, så de bliver til brede gangbroer (FORMT[a].planker) */
function formPlanker(a,P){const F=FORMT[a];if(!F||!F.planker||!LAND[a].form||!P.length)return;const A=formAf(a);for(const[b,L]of F.bro)for(let i=1;i<L.length;i++){const[x0,y0]=fp(a,...L[i-1]),[x1,y1]=fp(a,...L[i]),n=Math.hypot(x1-x0,y1-y0),r=Math.atan2(x1-x0,y1-y0);
  for(let t=0;t<n;t+=1)for(let q=-(b-2)/2;q<=(b-2)/2;q+=1.25){const x=x0+(x1-x0)*t/n+.5+Math.cos(r)*q,y=y0+(y1-y0)*t/n+.5-Math.sin(r)*q;if(A.inde[(y|0)*N+(x|0)]||(G.vand&&G.vand[(y|0)*N+(x|0)])||G.g[(y|0)*N+(x|0)]!==1)continue;P('gangbro',x,y,{r,h:.02})}}}
/* landets egen højde: top: [X, Y, radius i felter, højde] er en bakke, der går op i to trin, og trin er, hvor højt hvert stykke land ligger. Broerne mellem stykkerne bliver til ramper. Giver null, når landet bare har bakker */
function formHoej(a){const F=FORMT[a];if(!F||!LAND[a].form||!F.top&&!F.trin)return null;const A=formAf(a);if(F.top){const[X,Y,r,h]=F.top,[cx,cy]=fp(a,X,Y);return(x,y)=>{const t=clamp(1-Math.hypot(x-cx,y-cy)/r,0,1)*2,b=Math.floor(t),f=clamp((t-b-.12)/.5,0,1);return h/2*(b+(b<2?f*f*(3-2*f):0))}}
  return(x,y)=>{const k=clamp(y,0,N-1)*N+clamp(x,0,N-1);let s=0,w=0;for(let i=0;i<F.trin.length;i++){const d=A.til[i][k];if(d<.5)return F.trin[i];const q=1/d**2;s+=q*F.trin[i];w+=q}return s/w}}
const landUdg=a=>LAND[a]&&LAND[a].udg||2;
/* en helt, der kendte landet, før det fik sin nuværende form: det befriede flytter med til de samme lysninger, og dødsporten findes igen.
   Har landet bare fået en ny størrelse (foer: udgave til [n, maal]), følger det sete kort og heltens eget mærke med. Var formen en anden, begynder kortet forfra */
function formFlyt(a,fra){const D=(H.ryddet||{})[a],L=LAND[a],P=L.pletter,F=FORMT[a],G0=F&&(F.foer||{})[fra],s0=G0&&(H.set||{})[a];for(const k in D||{})if(P[k])D[k]=[P[k][0],P[k][1]];else delete D[k];if(H.set)delete H.set[a];delete kort[a];if(H.husk&&H.husk.huse)delete H.husk.huse[a];   // husene ved vejen vælges igen (husker.js)
  const M=H.mrk&&H.mrk.a===a?H.mrk:null;
  if(!G0){if(M)delete H.mrk}else{const[n0,m0]=G0,n=F.n,q=F.maal/m0;if(M){M.x=(M.x-n0/2)*q+n/2;M.y=(M.y-n0/2)*q+n/2}
    if(s0)try{const S=setUd(s0,n0),T=new Uint8Array(n*n);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const u=(x+.5-n/2)/q+n0/2|0,v=(y+.5-n/2)/q+n0/2|0;if(u>=0&&v>=0&&u<n0&&v<n0)T[y*n+x]=S[v*n0+u]}H.set[a]=setPak(T)}catch(e){}}
  const q=(H.porte||{})[a];if(q)delete q.s}
