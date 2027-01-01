/* DREADKNELL på tysk. Hentes først, når sproget er valgt (sprog.js). Øverst står reglerne for navne, der sættes sammen, og nederst alle linjer som "dansk|tysk".
   {0n}, {0a} og {0d} er et navn i nævnefald, genstandsfald og hensynsfald, og ord.dekl har de navne, der skal bøjes. Navne og faste ord: kilder/sprog/ordliste.md */
ORD.de={
  og:' und ',pct:'\u00a0',lille:0,
  // forstavelsens stamme og efterstavelsen, for hver slags magi i AFF
  af:{ed:['Grausam','des Zorns'],dmg:['Scharf','der Wunden'],hp:['Bärenstark','des Lebens'],mp:['Mondhell','der Seelen'],arm:['Gehärtet','des Steins'],crit:['Treffsicher','der Präzision'],cdm:['Gnadenlos','des Mordes'],leech:['Vampirisch','des Blutes'],as:['Windschnell','der Hast'],ms:['Flink','der Flucht'],str:['Riesenhaft','der Stärke'],dex:['Geschmeidig','der List'],vit:['Zäh','der Ausdauer'],ene:['Gelehrt','der Weisheit'],reg:['Heilend','der Heilung'],mf:['Glückbringend','des Glücks'],cdr:['Zeitlos','der Ruhe'],burn:['Flammend','des Feuers'],dodge:['Geisterhaft','des Nebels'],thorn:['Dornig','der Dornen'],sk:['Meisterhaft','der Meisterschaft']},
  mod:{Lynhurtig:'Blitzschnell',Knusende:'Zermalmend',Ubøjelig:'Unbeugsam',Brændende:'Brennend',Frostbidt:'Eisig',Blodsugende:'Blutsaugend',Tordnende:'Donnernd',Skærmet:'Geschützt',Flygtig:'Flüchtig',Sprængfarlig:'Explosiv',Strålende:'Strahlend',Giftig:'Giftig',Dragende:'Zerrend',Mangfoldig:'Vielfach',Helende:'Heilend',Opildnende:'Anfeuernd',Genfødt:'Wiedergeboren',Regnende:'Regnend',Lænket:'Angekettet'},
  // navneordets køn ses på det sidste led. Alt andet er hankøn
  koen(s){return/(dolche|klingen|säbel|handschuhe|stiefel|finger|schuhe|fäuste|füße)$/i.test(s)?'p':/(schwert|wams|hemd|amulett|volk|irrlicht)$/i.test(s)?'n':/(axt|sense|sense der tiefe|kapuze|spinne|krabbe|sirene|klaue)$/i.test(s)?'f':'m'},
  boej(a,g){return a+{m:'er',f:'e',n:'es',p:'e'}[g]},
  ting(b,p,q){if(/^[A-ZÄÖÜ]\S*e [A-ZÄÖÜ]/.test(b))b=lilleF(b);return this.boej(this.af[p][0],this.koen(b))+' '+b+(q?' '+this.af[q][1]:'')},
  udv(b,L){const g=this.koen(b);return L.map((m,i)=>i?lilleF(this.boej(this.mod[m],g)):this.boej(this.mod[m],g)).join(', ')+' '+storF(b)},
  aeld:s=>s+' der Urzeit',
  ra:['Kummer','Aschen','Blut','Nacht','Knochen','Schatten','Todes','Winter','Grab','Eisen','Seelen','Dornen','Lügen','Mond'],rb:['biss','klaue','lied','schnitt','wächter','flüstern','schwur','umarmung','flamme','krone','zahn','ruf','schwarm','zorn'],
  raad:(a,b)=>a+b,
  sten:{Flækket:'Gesprungener',Klar:'Klarer',Fejlfri:'Makelloser',Strålende:'Strahlender',Kongelig:'Königlicher'},stenN(q,s){return this.sten[q]+' '+s},
  saet:{vogter:['Aschenwächter','des Aschenwächters',{h:'Helm',a:'Brünne',g:'Handschuhe',b:'Stiefel'}],hvisken:['Tiefenflüsterer','des Tiefenflüsterers',{h:'Maske',g:'Griff',m:'Zeichen',r:'Siegel'}],danser:['Nachttänzer','des Nachttänzers',{h:'Schleier',a:'Gewand',g:'Finger',b:'Schuhe',r:'Ring'}],portvagt:['Letzter Torwächter','des letzten Torwächters',{h:'Visier',a:'Harnisch',g:'Fäuste',b:'Schritte',m:'Schlüssel'}],doetre:['Töchter der Asche','der Töchter der Asche',{h:'Diadem',a:'Robe',b:'Sandalen',m:'Träne',r:'Gelübde'}],gravkor:['Grabchor','des Grabchors',{h:'Schädel',a:'Robe',g:'Finger',b:'Füße',r:'Ring'}],vindjaeger:['Windjäger','des Windjägers',{h:'Kapuze',a:'Wams',g:'Griff',b:'Stiefel',m:'Feder'}],arv:['Schmiedeerbe','des Schmiedeerbes',{a:'Schürze',g:'Handschuhe',m:'Kette',r:'Siegelring'}]},
  // revnernes navne: Den {tillæg} {sted}
  revT:{glemte:'vergessene',druknede:'ertrunkene',hule:'hohle',sovende:'schlafende',blinde:'blinde',syvende:'siebte',kolde:'kalte',brændte:'verbrannte',forseglede:'versiegelte',grådige:'gierige',tavse:'schweigende',sorte:'schwarze'},
  revN:{grotte:'f Grotte',mine:'f Mine',hule:'f Höhle',have:'m Garten',bro:'f Brücke',borg:'f Burg',brønd:'m Brunnen',labyrint:'n Labyrinth',katakombe:'f Katakombe',sal:'m Saal',katedral:'f Kathedrale',krypt:'f Krypta',passage:'m Durchgang',kælder:'m Keller'},
  rev(t,n){const[g,o]=this.revN[n].split(' ');return{m:'Der',f:'Die',n:'Das'}[g]+' '+this.revT[t]+' '+o},
  // navn: med kendeord i nævnefald, genstandsfald og hensynsfald. Et navn med Der, Die eller Das forrest bøjes af sig selv, og resten står, som de er
  dekl:{'Wasserfallbrücke':['die Wasserfallbrücke','die Wasserfallbrücke','der Wasserfallbrücke'],'Klagegang':['der Klagegang','den Klagegang','dem Klagegang'],'Krypta des Abts':['die Krypta des Abts','die Krypta des Abts','der Krypta des Abts'],'Gluttiefe':['die Gluttiefe','die Gluttiefe','der Gluttiefe'],'Schlackebrücken':['die Schlackebrücken','die Schlackebrücken','den Schlackebrücken'],'Esse':['die Esse','die Esse','der Esse'],'Kettenwerk':['das Kettenwerk','das Kettenwerk','dem Kettenwerk'],'Schmelzthron':['der Schmelzthron','den Schmelzthron','dem Schmelzthron'],'Grund der Glocke':['der Grund der Glocke','den Grund der Glocke','dem Grund der Glocke'],'Übungsplatz':['der Übungsplatz','den Übungsplatz','dem Übungsplatz'],'Grabfelder':['die Grabfelder','die Grabfelder','den Grabfeldern'],'Schlackefelder':['die Schlackefelder','die Schlackefelder','den Schlackefeldern'],'Bruthöhle':['die Bruthöhle','die Bruthöhle','der Bruthöhle'],'Eierkammer':['die Eierkammer','die Eierkammer','der Eierkammer'],'Gang des Hügelgrabs':['der Gang des Hügelgrabs','den Gang des Hügelgrabs','dem Gang des Hügelgrabs'],'Kammer des Königs':['die Kammer des Königs','die Kammer des Königs','der Kammer des Königs'],'Spiegelsaal':['der Spiegelsaal','den Spiegelsaal','dem Spiegelsaal'],'Glasgang':['der Glasgang','den Glasgang','dem Glasgang'],'Kammer des Wächters':['die Kammer des Wächters','die Kammer des Wächters','der Kammer des Wächters'],'Tagesprüfung':['die Tagesprüfung','die Tagesprüfung','der Tagesprüfung'],'Riesensims':['der Riesensims','den Riesensims','dem Riesensims'],'Laderaum':['der Laderaum','den Laderaum','dem Laderaum'],'Achterdeck':['das Achterdeck','das Achterdeck','dem Achterdeck'],'Hafentor':['das Hafentor','das Hafentor','dem Hafentor'],'Glockenhof':['der Glockenhof','den Glockenhof','dem Glockenhof'],'Saal der Königin':['der Saal der Königin','den Saal der Königin','dem Saal der Königin'],'Wolfsbau':['der Wolfsbau','den Wolfsbau','dem Wolfsbau'],'Sternenturm':['der Sternenturm','den Sternenturm','dem Sternenturm'],'Fuß des Turms':['der Fuß des Turms','den Fuß des Turms','dem Fuß des Turms'],'Linsengang':['der Linsengang','den Linsengang','dem Linsengang'],'Uhr in den Wolken':['die Uhr in den Wolken','die Uhr in den Wolken','der Uhr in den Wolken'],'Saal der Umwickelten':['der Saal der Umwickelten','den Saal der Umwickelten','dem Saal der Umwickelten'],'Grab der Sonne':['das Grab der Sonne','das Grab der Sonne','dem Grab der Sonne'],'Wurzelgänge':['die Wurzelgänge','die Wurzelgänge','den Wurzelgängen'],'Herz unter der Eiche':['das Herz unter der Eiche','das Herz unter der Eiche','dem Herz unter der Eiche'],'Nebelmoor':['das Nebelmoor','das Nebelmoor','dem Nebelmoor'],'Schankstube':['die Schankstube','die Schankstube','der Schankstube'],'Weinkeller':['der Weinkeller','den Weinkeller','dem Weinkeller'],'Kristallgipfel':['die Kristallgipfel','die Kristallgipfel','den Kristallgipfeln'],'Tropfsteinhalle':['die Tropfsteinhalle','die Tropfsteinhalle','der Tropfsteinhalle'],'Rathaus von Windheim':['das Rathaus von Windheim','das Rathaus von Windheim','dem Rathaus von Windheim'],'Archiv':['das Archiv','das Archiv','dem Archiv'],'Sitzungssaal':['der Sitzungssaal','den Sitzungssaal','dem Sitzungssaal'],'Aschenkloster':['das Aschenkloster','das Aschenkloster','dem Aschenkloster'],'Eiermutter':['die Eiermutter','die Eiermutter','der Eiermutter'],'Glockenkoloss':['der Glockenkoloss','den Glockenkoloss','dem Glockenkoloss'],'Schlackekönig':['der Schlackekönig','den Schlackekönig','dem Schlackekönig'],'Wurzelkönig':['der Wurzelkönig','den Wurzelkönig','dem Wurzelkönig'],'Wurzelvater':['der Wurzelvater','den Wurzelvater','dem Wurzelvater'],'Eisjungfrau':['die Eisjungfrau','die Eisjungfrau','der Eisjungfrau'],'Stimme der Tiefe':['die Stimme der Tiefe','die Stimme der Tiefe','der Stimme der Tiefe'],'Schlackeherz':['das Schlackeherz','das Schlackeherz','dem Schlackeherz'],'Tausendfuß':['der Tausendfuß','den Tausendfuß','dem Tausendfuß'],'Zerstörte Hallen':['die Zerstörten Hallen','die Zerstörten Hallen','den Zerstörten Hallen'],'Endlose Tiefe':['die Endlose Tiefe','die Endlose Tiefe','der Endlosen Tiefe'],'Toter Wald':['der Tote Wald','den Toten Wald','dem Toten Wald'],'Verborgene Höhle':['die Verborgene Höhle','die Verborgene Höhle','der Verborgenen Höhle'],'Ertrunkene Küste':['die Ertrunkene Küste','die Ertrunkene Küste','der Ertrunkenen Küste'],'Versunkene Stadt':['die Versunkene Stadt','die Versunkene Stadt','der Versunkenen Stadt'],'Ertrunkene Straßen':['die Ertrunkenen Straßen','die Ertrunkenen Straßen','den Ertrunkenen Straßen'],'Weiße Weite':['die Weiße Weite','die Weiße Weite','der Weißen Weite'],'Blauer Gang':['der Blaue Gang','den Blauen Gang','dem Blauen Gang'],'Begrabener Sonnentempel':['der Begrabene Sonnentempel','den Begrabenen Sonnentempel','dem Begrabenen Sonnentempel'],'Singender Wald':['der Singende Wald','den Singenden Wald','dem Singenden Wald'],'Versunkenes Wirtshaus':['das Versunkene Wirtshaus','das Versunkene Wirtshaus','dem Versunkenen Wirtshaus'],'Singende Höhle':['die Singende Höhle','die Singende Höhle','der Singenden Höhle'],'Alte Wurzel':['die Alte Wurzel','die Alte Wurzel','der Alten Wurzel'],'Schwarze Signe':['die Schwarze Signe','die Schwarze Signe','der Schwarzen Signe'],'Verwundeter Soldat':['der verwundete Soldat','den verwundeten Soldaten','dem verwundeten Soldaten'],'Dein Schatten':['dein Schatten','deinen Schatten','deinem Schatten'],'Der Reisende':['der Reisende','den Reisenden','dem Reisenden'],'Der Gehängte':['der Gehängte','den Gehängten','dem Gehängten'],'Der Älteste der Bleichen':['der Älteste der Bleichen','den Ältesten der Bleichen','dem Ältesten der Bleichen'],'Wer falsch abbog':['der, der falsch abbog','den, der falsch abbog','dem, der falsch abbog'],'Ein befreiter Toter':['ein befreiter Toter','einen befreiten Toten','einem befreiten Toten'],'Gefangener':['der Gefangene','den Gefangenen','dem Gefangenen'],'Fahrender Händler':['der fahrende Händler','den fahrenden Händler','dem fahrenden Händler'],'Die Leute am Ofen':['die Leute am Ofen','die Leute am Ofen','den Leuten am Ofen']},
  fald(s,k){const d=this.dekl[s];if(d)return d[k==='n'?0:k==='a'?1:2];const m=/^(Der|Die|Das|Ein|Eine) (.+)$/.exec(s);if(!m)return s;const l=k==='n'?lilleF(m[1]):{a:{Der:'den',Die:'die',Das:'das',Ein:'einen',Eine:'eine'},d:{Der:'dem',Die:'der',Das:'dem',Ein:'einem',Eine:'einer'}}[k][m[1]];
    const boej=k==='d'||k==='a'&&(m[1]==='Der'||m[1]==='Ein');return l+' '+m[2].split(' ').map((o,i,L)=>boej&&i<L.length-1&&/^[a-zäöü]/.test(o)&&/e[rs]?$/.test(o)?o.replace(/e[rs]?$/,'en'):o).join(' ')},
  ind(f,v,k){if(k)v=this.fald(v,k);else if(/^(Der|Die|Das|Dein|Ein|Eine) /.test(v)&&midt(f))v=lilleF(v);
    for(const[a,b]of[['zu dem ','zum '],['zu der ','zur '],['in dem ','im '],['in das ','ins '],['von dem ','vom '],['an dem ','am '],['bei dem ','beim ']]){const i=a.indexOf(' ')+1;if(f.endsWith(a.slice(0,i))&&v.startsWith(a.slice(i)))return[f.slice(0,-i)+b,v.slice(a.length-i)]}return[f,v]},
  txt:`DREADKNELL|DREADKNELL
Askeporten|Aschentor
Den sidste lejr før dybet.|Das letzte Lager vor der Tiefe.
Askeklostret|Aschenkloster
Brændte ruiner over vandfaldene.|Verbrannte Ruinen über den Wasserfällen.
De knuste haller|Zerstörte Hallen
Vandfaldsbroen|Wasserfallbrücke
Klagegangen|Klagegang
Abbedens krypt|Krypta des Abts
Glødedybet|Gluttiefe
Smedjen under verden.|Die Schmiede unter der Welt.
Slaggebroerne|Schlackebrücken
Essen|Esse
Lænkeværket|Kettenwerk
Smeltetronen|Schmelzthron
Klokkens bund|Grund der Glocke
Her begyndte det.|Hier hat es begonnen.
Det endeløse dyb|Endlose Tiefe
Ingen historie, ingen bund. Hver etage er sværere og giver bedre bytte.|Keine Geschichte, kein Grund. Jede Etage ist schwerer und bringt bessere Beute.
Gravmarken|Grabfelder
Grave, kapeller og vejen op til klostret.|Gräber, Kapellen und der Weg hinauf zum Kloster.
Den døde skov|Toter Wald
Træerne gror stadig. Bare ikke opad.|Die Bäume wachsen noch. Nur nicht nach oben.
Slaggemarken|Schlackefelder
Her løb smedjen over.|Hier ist die Schmiede übergelaufen.
Rugehulen|Bruthöhle
Noget har lagt æg under kapellet.|Etwas hat unter der Kapelle Eier gelegt.
Æggekammeret|Eierkammer
Kong Halds høj|König Halds Hügelgrab
En konge, der aldrig lagde sig ned.|Ein König, der sich nie zur Ruhe legte.
Højens gang|Gang des Hügelgrabs
Kongens kammer|Kammer des Königs
Spejlsalen|Spiegelsaal
Du er her allerede.|Du bist schon hier.
Glasgangen|Glasgang
Skjult hule|Verborgene Höhle
Den druknede kælder|Ertrunkener Keller
Smuglernes hul|Schmugglerloch
Rævens grav|Fuchsbau
Rodkælderen|Wurzelkeller
Svampegrotten|Pilzgrotte
Under den væltede eg|Unter der umgestürzten Eiche
Den kolde skorsten|Kalter Schornstein
Slaggelommen|Schlackentasche
Smedens gemme|Versteck des Schmieds
Prøvebanen|Übungsplatz
Her kan du øve dig. Intet tæller med.|Hier kannst du üben. Nichts zählt.
Intet tæller med her|Hier zählt nichts
Dagens prøve|Tagesprüfung
Etage {0}|Etage {0}
Prøve {0} af 3|Prüfung {0} von 3
Sjæleløs|Seelenloser
Glødeedderkop|Glutspinne
Kultist|Kultist
Gravskytte|Grabschütze
Klagegenfærd|Klagegeist
Gravvogter|Grabwächter
Smeltegolem|Schmelzgolem
Dødemaner|Totenrufer
Skjolddrager|Schildträger
Gravløber|Grabläufer
Slaggebarn|Schlackling
Klagesanger|Klagesänger
Skattetyven|Schatzdieb
Abbed Morvar|Abt Morvar
Kharn Smeltefyrste|Kharn, Fürst der Schmelze
Stemmen i dybet|Stimme der Tiefe
Stemmen|Die Stimme
Æggemoderen|Eiermutter
Kong Hald|König Hald
Skyggen af dig|Dein Schatten
Den sultne Asger|Asger der Hungrige
Rane Knoglekæbe|Rane Knochenkiefer
Søster Sod|Schwester Ruß
Bue-Birthe|Bogen-Birthe
Den tredje bror|Der dritte Bruder
Halvard Uden Hoved|Halvard Ohnekopf
Mor Mørke|Mutter Finsternis
Ligtoget|Der Leichenzug
Det kaldte|Das Gerufene
Vogteren af {0}|Wächter: {0}
Herolden|Der Herold
Skyggevæver|Schattenweber
Hurtig snigmorder med to krumme klinger. Rammer mange gange og forsvinder i skyggerne.|Ein schneller Meuchelmörder mit zwei krummen Klingen. Trifft oft und verschwindet in den Schatten.
Klinge|Klinge
Skygge|Schatten
Instinkt|Instinkt
Skyggehvirvel|Schattenwirbel
Drej rundt og skær alle omkring dig.|Dreh dich und schneide alle um dich herum.
Sugende hvirvel|Saugender Wirbel
Trækker fjender ind til dig og heler dig, når du rammer.|Zieht Feinde zu dir und heilt dich, wenn du triffst.
Kastet hvirvel|Geworfener Wirbel
Hvirvlen flyver frem og bliver stående i to sekunder, mens du selv kæmper videre.|Der Wirbel fliegt nach vorn und bleibt zwei Sekunden stehen, während du weiterkämpfst.
Dolkeregn|Dolchregen
Kast en vifte af dolke, der går gennem fjender.|Wirf einen Fächer aus Dolchen, die Feinde durchdringen.
Nålekrans|Nadelkranz
Dolkene flyver ud til alle sider på én gang.|Die Dolche fliegen gleichzeitig in alle Richtungen.
Hjemvendte dolke|Heimkehrende Dolche
Dolkene vender om og rammer igen på vejen tilbage. Hver dolk, du griber, giver mana.|Die Dolche kehren um und treffen auf dem Rückweg noch einmal. Jeder Dolch, den du fängst, gibt Mana.
Klingestorm|Klingensturm
En lang hvirvel, hvor du frit kan gå.|Ein langer Wirbel, bei dem du dich frei bewegen kannst.
Stormens øje|Auge des Sturms
Trækker fjender ind. Hvert drab gør stormen længere.|Zieht Feinde an. Jeder getötete Feind verlängert den Sturm.
Løssluppen storm|Entfesselter Sturm
Stormen jager selv fjenderne i fem sekunder, mens du gør noget andet.|Der Sturm jagt die Feinde fünf Sekunden lang allein, während du etwas anderes tust.
Hvæssede klinger|Geschärfte Klingen
+7 % skade pr. rang.|+7 % Schaden pro Rang.
Hurtige hænder|Schnelle Hände
+6 % angrebsfart pr. rang.|+6 % Angriffstempo pro Rang.
Skyggespring|Schattensprung
Spring til en fjende, og ram alle ved landingen.|Spring zu einem Feind und triff alle bei der Landung.
Blodspring|Blutsprung
Dræber du en fjende, når du lander, kan du springe igen med det samme.|Tötest du bei der Landung einen Feind, kannst du sofort wieder springen.
Efterladt skygge|Zurückgelassener Schatten
En skygge bliver stående, hvor du var. Den lokker fjenderne til sig og eksploderer.|Ein Schatten bleibt stehen, wo du warst. Er lockt die Feinde an und explodiert.
Mørk nova|Dunkle Nova
En bølge af mørke, der gør fjender langsomme.|Eine Welle aus Dunkelheit, die Feinde verlangsamt.
Frossen nat|Gefrorene Nacht
Fjenderne fryser helt fast i halvandet sekund.|Die Feinde frieren anderthalb Sekunden lang fest.
Tre bølger|Drei Wellen
Tre bølger efter hinanden. Hver er større end den forrige.|Drei Wellen nacheinander. Jede ist größer als die vorige.
Skyggetvilling|Schattenzwilling
En skygge af dig selv kæmper med i 12 sekunder.|Ein Schatten deiner selbst kämpft 12 Sekunden lang mit.
To skygger|Zwei Schatten
To tvillinger i stedet for én. De slår lidt svagere.|Zwei Zwillinge statt einem. Sie schlagen etwas schwächer zu.
Spejlbillede|Spiegelbild
Tvillingen gør dine andre evner efter med halv styrke.|Der Zwilling ahmt deine anderen Fertigkeiten mit halber Stärke nach.
Dødsmærke|Todesmal
+14 % kritisk skade pr. rang.|+14 % kritischer Schaden pro Rang.
Smidighed|Gewandtheit
+3 % undvigelse og +2 % fart pr. rang.|+3 % Ausweichen und +2 % Tempo pro Rang.
Blodtørst|Blutdurst
Du heles for 1 % af din skade pr. rang.|Du heilst dich um 1 % deines Schadens pro Rang.
Rusens mester|Meister des Rausches
Din combo giver 12 % mere skadebonus pr. rang.|Deine Combo gibt pro Rang 12 % mehr Bonusschaden.
Dræberblik|Mörderblick
+4 % kritisk chance pr. rang.|+4 % kritische Chance pro Rang.
Gravridder|Grabritter
Tungt pansret kriger med skjold og hellig ild. Tåler meget og slår hårdt.|Schwer gepanzerter Krieger mit Schild und heiligem Feuer. Hält viel aus und schlägt hart zu.
Våben|Waffe
Tro|Glaube
Panser|Panzer
Skjoldstød|Schildstoß
Stød skjoldet frem, og lam fjenderne foran dig.|Stoß den Schild nach vorn und betäube die Feinde vor dir.
Stormløb|Sturmlauf
Løb gennem fjenderne, og vælt dem omkuld.|Lauf durch die Feinde und wirf sie um.
Gravhammer|Grabhammer
Et slag i jorden, der ryster hele rummet.|Ein Schlag auf den Boden, der den ganzen Raum erschüttert.
Tunge slag|Schwere Schläge
+8 % skade pr. rang.|+8 % Schaden pro Rang.
Kampraseri|Kampfrausch
+5 % angrebsfart og +2 % kritisk pr. rang.|+5 % Angriffstempo und +2 % kritische Chance pro Rang.
Hellig ild|Heiliges Feuer
Flammer brænder omkring dig og følger med.|Flammen brennen um dich herum und folgen dir.
Krigsråb|Kriegsschrei
Mere skade, rustning og fart i 9 sekunder.|Mehr Schaden, Rüstung und Tempo für 9 Sekunden.
Himmelsøjle|Himmelssäule
Lyssøjler slår ned over fjenderne.|Lichtsäulen schlagen auf die Feinde nieder.
Helligt våben|Heilige Waffe
Dine slag brænder for 8 % af skaden pr. rang.|Deine Treffer brennen für 8 % des Schadens pro Rang.
Jernhud|Eisenhaut
+7 rustning pr. rang.|+7 Rüstung pro Rang.
Stålvilje|Stahlwille
+7 % liv pr. rang.|+7 % Leben pro Rang.
Tornepanser|Dornenpanzer
Fjender, der rammer dig, tager 25 % af din skade pr. rang.|Feinde, die dich treffen, erleiden 25 % deines Schadens pro Rang.
Genopretning|Erholung
+1,5 liv i sekundet pr. rang.|+1,5 Leben pro Sekunde und Rang.
Askeheks|Aschenhexe
Kaster ild, is og lyn på afstand og kalder de døde til hjælp. Stærk, men skrøbelig.|Schleudert aus der Ferne Feuer, Eis und Blitze und ruft die Toten zu Hilfe. Stark, aber zerbrechlich.
Ild|Feuer
Is og lyn|Eis und Blitz
Død|Tod
Ildkugle|Feuerball
En kugle af ild, der eksploderer.|Eine Kugel aus Feuer, die explodiert.
Meteor|Meteor
Kald en brændende sten ned fra mørket.|Ruf einen brennenden Stein aus der Dunkelheit herab.
Askestorm|Aschensturm
Ild regner over et stort område.|Feuer regnet auf ein großes Gebiet.
Glød|Glut
+6 % skade og 4 % brandskade pr. rang.|+6 % Schaden und 4 % Brandschaden pro Rang.
Hurtig tunge|Flinke Zunge
+5 % kastefart og 4 % kortere ventetid pr. rang.|+5 % Zaubertempo und 4 % kürzere Abklingzeit pro Rang.
Isnova|Eisnova
En ring af is, der gør fjender langsomme.|Ein Ring aus Eis, der Feinde verlangsamt.
Kædelyn|Kettenblitz
Lyn, der springer fra fjende til fjende.|Blitze, die von Feind zu Feind springen.
Isgrav|Eisgrab
Et felt af is, der bremser og skader.|Ein Feld aus Eis, das bremst und schadet.
Isnende blik|Eisiger Blick
+3 % kritisk chance og +6 % kritisk skade pr. rang.|+3 % kritische Chance und +6 % kritischer Schaden pro Rang.
Rejs knogler|Knochen erwecken
Et skelet kæmper for dig i 22 sekunder.|Ein Skelett kämpft 22 Sekunden lang für dich.
Sjælebrønd|Seelenbrunnen
+14 mana og +1 mana i sekundet pr. rang.|+14 Mana und +1 Mana pro Sekunde pro Rang.
Askeskjold|Aschenschild
+5 % liv og +5 rustning pr. rang.|+5 % Leben und +5 Rüstung pro Rang.
Dødshøst|Todesernte
Hvert drab giver 3 liv og 3 mana pr. rang.|Jeder getötete Feind gibt 3 Leben und 3 Mana pro Rang.
Skyggeparade|Schattenparade
Løft klingerne lige før et slag. Slaget preller af, fjenden vakler, og du slår igen. Skud flyver tilbage.|Heb die Klingen kurz vor einem Schlag. Er prallt ab, der Feind taumelt und du schlägst zurück. Geschosse fliegen zurück.
Skjoldmur|Schildwall
Stå bag skjoldet et øjeblik og tag næsten ingen skade. Løfter du det lige før et slag, vakler fjenden.|Steh einen Moment hinter dem Schild und erleide fast keinen Schaden. Hebst du ihn kurz vor einem Schlag, taumelt der Feind.
Askeslør|Aschenschleier
Et slør af aske tager næste slag og kaster fjenderne tilbage. Skud flyver tilbage.|Ein Schleier aus Asche fängt den nächsten Schlag ab und wirft die Feinde zurück. Geschosse fliegen zurück.
Tusind skygger|Tausend Schatten
Du bliver til skygge og skærer dig gennem alle fjender omkring dig. Intet kan ramme dig imens.|Du wirst zum Schatten und schneidest dich durch alle Feinde um dich herum. Nichts kann dich dabei treffen.
Dommens klokke|Glocke des Gerichts
Tre klokkeslag ryster jorden, hvert større end det forrige. Du heles for 30 % af dit liv.|Drei Glockenschläge lassen den Boden beben, jeder größer als der vorige. Du heilst dich um 30 % deines Lebens.
Askens time|Stunde der Asche
Himlen falder ned. Ild rammer fjenderne omkring dig i tre sekunder.|Der Himmel stürzt ein. Drei Sekunden lang trifft Feuer die Feinde um dich herum.
Almindelig|Gewöhnlich
Magisk|Magisch
Sjælden|Selten
Sæt|Set
Unik|Einzigartig
Hjelm|Helm
Rustning|Rüstung
Handsker|Handschuhe
Støvler|Stiefel
Amulet|Amulett
Ring|Ring
Krumme dolke|Krumme Dolche
Natklinger|Nachtklingen
Afgrundssabler|Abgrundsäbel
Langsværd|Langschwert
Stridsøkse|Streitaxt
Bøddelsværd|Henkersschwert
Askestav|Aschenstab
Runestav|Runenstab
Dybets stav|Stab der Tiefe
Læderhætte|Lederkapuze
Jernhjelm|Eisenhelm
Kronehjelm|Kronenhelm
Læderkofte|Lederwams
Ringbrynje|Kettenhemd
Pladepanser|Plattenpanzer
Læderhandsker|Lederhandschuhe
Jernhandsker|Eisenhandschuhe
Rejsestøvler|Reisestiefel
Jernstøvler|Eisenstiefel
Rustne klinger|Rostige Klingen
skade|Schaden
% skade|% Schaden
liv|Leben
% liv|% Leben
mana|Mana
rustning|Rüstung
% kritisk chance|% kritische Chance
% kritisk skade|% kritischer Schaden
% livsdræn|% Lebensraub
% angrebsfart|% Angriffstempo
% fart|% Tempo
styrke|Stärke
behændighed|Geschick
udholdenhed|Vitalität
energi|Energie
liv i sekundet|Leben pro Sekunde
% flere fund|% bessere Funde
% kortere ventetid|% kürzere Abklingzeit
% brandskade|% Brandschaden
% undvigelse|% Ausweichen
% torne|% Dornen
til alle lærte evner|auf alle erlernten Fertigkeiten
% guld|% Gold
mana i sekundet|Mana pro Sekunde
% combo-bonus|% Combo-Bonus
liv og mana pr. drab|Leben und Mana pro Tötung
kritisk chance|kritische Chance
kritisk skade|kritischer Schaden
livsdræn|Lebensraub
angrebsfart|Angriffstempo
fart|Tempo
flere fund|bessere Funde
kortere ventetid|kürzere Abklingzeit
brandskade|Brandschaden
undvigelse|Ausweichen
torne|Dornen
guld|Gold
combo-bonus|Combo-Bonus
Kritiske slag udløser nogle gange en skyggenova.|Kritische Treffer lösen manchmal eine Schattennova aus.
Du efterlader ild, når du ruller.|Du hinterlässt Feuer, wenn du rollst.
Dine slag kaster nogle gange lyn mod tre fjender.|Deine Treffer schleudern manchmal Blitze auf drei Feinde.
Dine projektiler får følge af et ekstra.|Deine Geschosse werden von einem weiteren begleitet.
Fjender eksploderer, når de dør.|Feinde explodieren, wenn sie sterben.
Eliksirer udløser en brændende nova.|Tränke lösen eine brennende Nova aus.
Dine slag gør fjender langsomme.|Deine Treffer verlangsamen Feinde.
Fjender under 15 % liv dør med det samme. Gælder ikke bosser.|Feinde unter 15 % Leben sterben sofort. Gilt nicht für Bosse.
Én gang pr. etage rejser du dig igen med halvt liv.|Einmal pro Etage stehst du mit halbem Leben wieder auf.
Guld heler dig.|Gold heilt dich.
Mens hvirvlen drejer, flyver der dolke ud til alle sider.|Während der Wirbel dreht, fliegen Dolche in alle Richtungen.
Dolkene eksploderer i alt, de rammer.|Die Dolche explodieren in allem, was sie treffen.
Når du lander, slår en Mørk nova ud fra dig.|Wenn du landest, bricht eine Dunkle Nova aus dir hervor.
Novaen trækker fjender ind og sætter ild til dem.|Die Nova zieht Feinde an und setzt sie in Brand.
Tvillingen forsvinder aldrig, og dens slag heler dig.|Der Zwilling verschwindet nie, und seine Treffer heilen dich.
Når stormen slutter, slipper den al sin kraft i ét brag.|Wenn der Sturm endet, entlädt er seine ganze Kraft in einem einzigen Schlag.
Kritiske slag kalder nogle gange en brændende sten ned.|Kritische Treffer rufen manchmal einen brennenden Stein herab.
Under 35 % liv slår du 60 % hårdere.|Unter 35 % Leben schlägst du 60 % härter zu.
Dine evner har 20 % chance for at gentage sig selv gratis.|Deine Fertigkeiten haben eine Chance von 20 %, sich kostenlos zu wiederholen.
Når du ruller, eksploderer det sted, du lander.|Wenn du rollst, explodiert die Stelle, an der du landest.
Tusind nåle|Tausend Nadeln
Danserens fangarme|Fangarme des Tänzers
Den, der falder|Der Fallende
Sugende mørke|Saugende Finsternis
Den andens ansigt|Gesicht des anderen
Kappen fra stormens øje|Mantel aus dem Auge des Sturms
Morvars sidste bøn|Morvars letztes Gebet
Klokkeknuser|Glockenbrecher
Den tavse abbeds stav|Stab des schweigenden Abts
Kharns hjørnetænder|Kharns Reißzähne
Smeltefyrstens dom|Urteil des Schmelzfürsten
Essens hjerte|Herz der Esse
Den hule krone|Hohle Krone
Druknet ansigt|Ertrunkenes Gesicht
Nattens hud|Haut der Nacht
Glødekappen|Glutmantel
Tyvens sidste greb|Letzter Griff des Diebes
Bødlens håndtryk|Händedruck des Henkers
Askefjed|Aschentritt
Vandfaldets skridt|Schritte des Wasserfalls
Dybets øje|Auge der Tiefe
Lænken fra smedjen|Kette aus der Schmiede
Sjælebryder|Seelenbrecher
Skillingen fra det hinsides|Schilling aus dem Jenseits
Natten før verden|Die Nacht vor der Welt
Den sidste klokke|Letzte Glocke
Stemmens strube|Kehle der Stimme
Askekongens kåbe|Robe des Aschenkönigs
Tordenens hæle|Fersen des Donners
Ekko af i går|Echo von gestern
Den niende ed|Der neunte Eid
Rubin|Rubin
Safir|Saphir
Topas|Topas
Smaragd|Smaragd
Ametyst|Amethyst
Flækket|Gesprungen
Klar|Klar
Fejlfri|Makellos
Strålende|Strahlend
Kongelig|Königlich
Saml alle|Alle verschmelzen
{0} sten bliver til {1}|Aus {0} Edelsteinen wird {1}
{0} sten er samlet til {1}|{0} Edelsteine zu {1} verschmolzen
Du har {0} af 3. Tre ens bliver til én bedre.|Du hast {0} von 3. Drei gleiche werden zu einem besseren.
Kampens alter|Altar des Kampfes
+40 % skade|+40 % Schaden
Vindens alter|Altar des Windes
+25 % fart og angrebsfart|+25 % Tempo und Angriffstempo
Stenens alter|Altar des Steins
+60 rustning|+60 Rüstung
Sjælens alter|Altar der Seele
Meget hurtig mana|Sehr schnelles Mana
Rigdommens alter|Altar des Reichtums
Flere fund og mere guld|Bessere Funde und mehr Gold
Normal|Normal
Første rejse|Erste Reise
Rejse|Reise
Nem|Leicht
Svær|Schwer
Iron|Iron
Blood|Blood
Bone|Bone
Som dybet er flest.|Die Tiefe, wie die meisten sie kennen.
Mareridt|Albtraum
Fjender er op til 11 niveauer højere, hurtigere og oftere udvalgte. De bliver stærkere, når du gør. Ældgamle ting kan falde.|Feinde sind bis zu 11 Stufen höher, schneller und öfter auserwählt. Sie werden stärker, wenn du es wirst. Uralte Gegenstände können erscheinen.
Askens dom|Urteil der Asche
Fjender er op til 23 niveauer højere og langt stærkere, når du nærmer dig niveau 40. Her falder det bedste, der findes.|Feinde sind bis zu 23 Stufen höher und weit stärker, wenn du dich Stufe 40 näherst. Hier erscheint das Beste, was es gibt.
Vrimmel|Gewimmel
Der er flere fjender i hvert rum|In jedem Raum sind mehr Feinde
Glasknive|Glasmesser
Du slår dobbelt så hårdt og tåler det halve|Du schlägst doppelt so hart zu und hältst nur halb so viel aus
Stormfart|Sturmtempo
Alt går hurtigere, også dig|Alles ist schneller, auch du
Efterglød|Nachglut
Døde fjender efterlader ild|Tote Feinde hinterlassen Feuer
De udvalgte|Die Auserwählten
Langt flere lysende fjender med bedre bytte|Weit mehr leuchtende Feinde mit besserer Beute
Frostnat|Frostnacht
Fjendernes slag gør dig langsom|Die Schläge der Feinde verlangsamen dich
Kæmper|Riesen
Fjender er større, sejere og mere værd|Feinde sind größer, zäher und mehr wert
Guldfeber|Goldfieber
Tre gange så meget guld|Dreimal so viel Gold
Lænket lyn|Verketteter Blitz
Dine slag springer videre som lyn|Deine Treffer springen als Blitz weiter
Blodmåne|Blutmond
Du heles, når du dræber, men eliksirer virker kun halvt|Töten heilt dich, aber Tränke wirken nur halb so stark
Tænder faklerne|Die Fackeln werden entzündet
Kunne ikke starte 3D-grafikken|Die 3D-Grafik konnte nicht gestartet werden
Spillebane|Spielfeld
Karakter|Charakter
Taske|Tasche
Evner|Fertigkeiten
Menu|Menü
Rul|Rollen
Drik eliksir|Trank trinken
Angrib|Angreifen
Tom plads|Leerer Platz
Luk|Schließen
Udstyr|Ausrüstung
Opgaver|Quests
Spil|Spiel
Tryk på en ting for at se den, eller træk den over på helten. Grøn pil betyder, at den er bedre end det, du har på.|Tippe einen Gegenstand an, um ihn anzusehen, oder zieh ihn auf deinen Helden. Ein grüner Pfeil heißt, dass er besser ist als das, was du trägst.
Der er ikke et tomt hul i den|Es hat keinen leeren Sockel
Slip den på en ting med et tomt hul|Zieh ihn auf einen Gegenstand mit leerem Sockel
Terningen er fuld|Der Würfel ist voll
Læg ting fra tasken i, og se, om den svarer.|Leg Gegenstände aus der Tasche hinein und sieh, ob er antwortet.
Tryk på en ting, eller træk den over i terningen.|Tippe einen Gegenstand an oder zieh ihn in den Würfel.
Sæt i {0}|Einsetzen: {0}
Du har ingen tomme huller i dit udstyr.|Deine Ausrüstung hat keine leeren Sockel.
Smadr|Zerlegen
Tag af|Ablegen
Tag på|Anlegen
Taske {0} af {1}|Tasche {0} von {1}
{0} guld|{0} Gold
Tag det bedste på|Das Beste anlegen
Smadr det ringere|Den Rest zerlegen
Sættes i udstyr med et tomt hul.|Passt in Ausrüstung mit leerem Sockel.
I våben: {0}|In Waffen: {0}
I andet udstyr: {0}|In anderer Ausrüstung: {0}
{0}, {1}, niveau {2}|{0}, {1}, Stufe {2}
Sæt, {0} af 4 på.|Set, {0} von 4 angelegt.
2 dele: {0}|2 Teile: {0}
4 dele: {0}|4 Teile: {0}
Skade|Schaden
Overlevelse|Überleben
{0} {1} % af din skade.|{0} {1} % deines Schadens.
{0} {1} % af din skade flere gange i sekundet.|{0} {1} % deines Schadens mehrmals pro Sekunde.
Forsvar|Verteidigung
Ultimativ|Ultimativ
Altid med|Immer dabei
Du kan vælge én af de to fra rang {0}. Tryk på dem for at se dem.|Ab Rang {0} kannst du eine von beiden wählen. Tippe sie an, um sie anzusehen.
Vælg én af de to. Siden kan du skifte i lejren.|Wähle eine von beiden. Später kannst du im Lager wechseln.
Låst herude. Skift gratis i lejren.|Hier draußen gesperrt. Im Lager wechselst du kostenlos.
Her i lejren kan du skifte gratis.|Hier im Lager kannst du kostenlos wechseln.
Her kan du skifte frit.|Hier kannst du frei wechseln.
Du kan skifte, til du lukker menuen.|Du kannst wechseln, bis du das Menü schließt.
Udgaver skiftes i lejren|Varianten wechselst du im Lager
{0} valg venter. Tryk på det, der lyser|{0} Entscheidungen warten. Tippe auf das, was leuchtet
Vælg en udgave:|Wähle eine Variante:
Du har fået en ny skikkelse|Du hast eine neue Gestalt
En evne kan få begge former|Eine Fertigkeit kann beide Formen haben
Koster ikke mana. Ventetid {0} sek., kortere når du parerer|Kostet kein Mana. Abklingzeit {0} Sek., kürzer, wenn du parierst
Fyldes, når du slår, dræber og parerer|Füllt sich, wenn du triffst, tötest und parierst
Åbner på niveau {0}|Wird auf Stufe {0} freigeschaltet
Har sin egen knap og skal ikke læres|Hat eine eigene Taste und muss nicht erlernt werden
{0} af {1}|{0} von {1}
{0} mana, ventetid {1} sek.|{0} Mana, Abklingzeit {1} Sek.
Virker altid.|Wirkt immer.
Kræver niveau {0}|Benötigt Stufe {0}
Fuldt lært|Voll erlernt
Forbedr|Verbessern
Lær|Erlernen
Forbedr, {0} point|Verbessern, {0} Punkte
Lær, {0} point|Erlernen, {0} Punkte
Knap {0}|Taste {0}
Nulstil alle evner for {0} guld|Alle Fertigkeiten für {0} Gold zurücksetzen
Evnerne bygger nu på hinanden|Fertigkeiten bauen jetzt aufeinander auf
Du har fået 1 evnepoint tilbage|Du hast 1 Fertigkeitspunkt zurückbekommen
Du har fået {0} evnepoint tilbage|Du hast {0} Fertigkeitspunkte zurückbekommen
Evnepoint til overs|Übrige Fertigkeitspunkte
Et evnepoint blev til et mesterpoint. Brug det under Karakter|Ein Fertigkeitspunkt wurde zum Meisterpunkt. Nutze ihn unter Charakter
{0} evnepoint blev til mesterpoint. Brug dem under Karakter|{0} Fertigkeitspunkte wurden zu Meisterpunkten. Nutze sie unter Charakter
Træet er fyldt. {0} point er gemt til vejens evne|Der Baum ist voll. {0} aufgehoben für die Fertigkeit deines Wegs
Træet er fyldt. Nye evnepoint bliver til mesterpoint|Der Baum ist voll. Neue Fertigkeitspunkte werden zu Meisterpunkten
Brug mesterpoint|Meisterpunkte nutzen
Evnepoint, der ikke er plads til i træet, bliver til mesterpoint. Du har {0} at give.|Fertigkeitspunkte, für die der Baum keinen Platz hat, werden zu Meisterpunkten. Du hast {0} zu vergeben.
Evnepoint, der ikke er plads til i træet, bliver til mesterpoint. Fra niveau {0} giver erfaring dem også.|Fertigkeitspunkte, für die der Baum keinen Platz hat, werden zu Meisterpunkten. Ab Stufe {0} gibt auch Erfahrung welche.
Brug dem under Evner|Setze sie unter Fertigkeiten ein
Nulstil alle evner gratis|Alle Fertigkeiten kostenlos zurücksetzen
Lær først {0}|Lerne zuerst {0}
Kræver mindst ét point i evnen lige ovenover.|Benötigt mindestens einen Punkt in der Fertigkeit direkt darüber.
Næste point|Nächster Punkt
Nu|Jetzt
{0} sek.|{0} Sek.
Varighed|Dauer
Skud|Schüsse
Spring|Sprünge
På én gang|Gleichzeitig
Styrke|Stärke
rustning og skade|Rüstung und Schaden
Behændighed|Geschick
kritisk chance og fart|kritische Chance und Tempo
kritisk chance og fart, skade|kritische Chance und Tempo, Schaden
Udholdenhed|Vitalität
Energi|Energie
mana og skade|Mana und Schaden
Skade i sekundet|Schaden pro Sekunde
Liv|Liv
Mana|Mana
{0} ({1} % mindre skade)|{0} ({1} % weniger Schaden)
Kritisk chance|Kritische Chance
Kritisk skade|Kritischer Schaden
Angrebsfart|Angriffstempo
Fart|Tempo
Undvigelse|Ausweichen
Livsdræn|Lebensraub
Flere fund|Bessere Funde
Fældede fjender|Besiegte Feinde
Dybeste etage|Tiefste Etage
ingen endnu|noch keine
{0}, niveau {1}|{0}, Stufe {1}
Du har {0} egenskabspoint|Du hast {0} Attributspunkte
Du får 3 egenskabspoint pr. niveau|Du bekommst 3 Attributspunkte pro Stufe
Mere {0}|Mehr {0}
Fordel for mig|Für mich verteilen
Lyd|Ton
Effekter|Effekte
Musik|Musik
Slå al lyd fra|Ton ganz ausschalten
Skærm|Anzeige
Vis skadetal|Schadenszahlen anzeigen
Rystelser|Bildschirmwackeln
Batterisparer|Batteriesparmodus
Roligere billede og færre effekter. Skærmen hviler, når du holder pause.|Ruhigeres Bild und weniger Effekte. Der Bildschirm ruht, wenn du Pause machst.
Tændt, fordi din telefon sparer på strømmen.|An, weil dein Handy Strom spart.
Tænder selv, når telefonen sparer på strømmen.|Schaltet sich selbst ein, wenn das Handy Strom spart.
Dit eget valg gælder igen, når batterispareren er slukket.|Deine eigene Wahl gilt wieder, wenn der Batteriesparmodus aus ist.
Hviler. Tryk for at fortsætte|Ruht. Tippe, um weiterzuspielen
Kortets størrelse|Kartengröße
Størst|Am größten
Rute på kortet|Route auf der Karte
Pil, der viser vej|Pfeil, der den Weg zeigt
Vis billeder i sekundet|Bilder pro Sekunde anzeigen
Mål en stor kamp|Einen großen Kampf messen
Mål igen|Noch einmal messen
Sidste måling: {0} billeder i sekundet, {1} når det er tungest, {2} hak, {3}|Letzte Messung: {0} Bilder pro Sekunde, {1} im schwersten Moment, {2} Ruckler, {3}
Store kampe: {0} billeder i sekundet, {1} når det er tungest, {2} hak, {3}|Große Kämpfe: {0} Bilder pro Sekunde, {1} im schwersten Moment, {2} Ruckler, {3}
Måler. {0} sekunder igen|Messung läuft. Noch {0} Sekunden
Spillet gemmer selv. Du kan stoppe når som helst.|Das Spiel speichert selbst. Du kannst jederzeit aufhören.
Nyt|Neu
Grafik|Grafik
Automatisk|Automatisch
Mellem|Mittel
Flydende|Flüssig
Balance|Ausgewogen
Flot|Schön
Måler din telefon og vælger selv|Misst dein Handy und wählt selbst
Kører lettest og sparer på batteriet|Läuft am leichtesten und schont den Akku
Næsten lige så flot, men lettere at køre|Fast genauso schön, aber leichter
Alt er slået til|Alles ist eingeschaltet
Lige nu:|Zurzeit:
Gnister og dis|Funken und Nebel
Fjender og farefelter er lige tydelige på dem alle.|Gegner und Gefahrenzonen sind überall gleich gut zu sehen.
Kamera|Kamera
Tæt|Nah
Langt|Weit
Sprog|Sprache
Styring|Steuerung
Du kan ikke gå uden våben|Ohne Waffe kannst du nicht gehen
1 ting er smadret|1 Gegenstand zerlegt
{0} ting er smadret|{0} Gegenstände zerlegt
giver intet|bringt nichts ein
Du har taget {0} ting på|Du hast {0} Gegenstände angelegt
Du har allerede det bedste på|Du trägst schon das Beste
Du mangler guld|Dir fehlt Gold
Vejsten|Wegstein
Dødsport|Todestor
Vejstenen|Der Wegstein
Om spillet|Über das Spiel
{0} af {1} lande fundet|{0} von {1} Ländern gefunden
Prøver|Prüfungen
Dungeons fundet|Gefundene Dungeons
Steder fundet|Gefundene Orte
Samlet fremgang|Gesamtfortschritt
Steder|Orte
Glemte lys|Vergessene Lichter
Bosser|Bosse
Lande|Länder
I gang: {0}|Läuft: {0}
Tal med {0} her i landet|Sprich mit {0d} hier im Land
Historien fører dig hertil|Die Geschichte führt dich hierher
Der kommer flere, når du er nået længere|Mehr kommen, wenn du weiter gelangt bist
Se efter søjler af lys langt fra vejen|Achte auf Lichtsäulen weit abseits des Weges
Kolde fyrfade, langt fra vejen|Kalte Feuerschalen, weit abseits des Weges
Kommer kun om natten|Kommt nur bei Nacht
Nogle kommer kun om natten|Manche kommen nur bei Nacht
Kommer kun en gang imellem|Zeigt sich nur ab und zu
Gå ned i {0}|Steig hinab: {0}
Én venter bag dødsporten|Einer wartet hinter dem Todestor
Du har ikke fundet vejen endnu|Du hast den Weg noch nicht gefunden
1 land er ikke fundet endnu|1 Land ist noch nicht gefunden
{0} lande er ikke fundet endnu|{0} Länder sind noch nicht gefunden
Belønningen ved 100 %|Die Belohnung bei 100 %
Den er din, og den bliver hos dig|Sie gehört dir und bleibt bei dir
Den venter på dig i lejren|Sie wartet im Lager auf dich
Der er kommet nyt i verden, siden du klarede det hele|Seit du alles geschafft hast, gibt es Neues in der Welt
Titlen|Der Titel
Den, der så det hele|Wer alles gesehen hat
{0} for altid|{0} für immer
En legendarisk ting til din klasse|Ein legendärer Gegenstand für deine Klasse
Farven, magien og fodsporene Morgenrøde|Farbe, Magie und Fußspuren „Morgenröte“
En fest i lejren|Ein Fest im Lager
Morgenrøde|Morgenröte
Klar 100 % af verden med en helt|Schließe 100 % der Welt mit einem Helden ab
Du har klaret alt i hele verden|Du hast alles in der ganzen Welt geschafft
Der venter noget på dig i lejren|Im Lager wartet etwas auf dich
Farven, magien og fodsporene Morgenrøde ligger under Udseende|Farbe, Magie und Fußspuren „Morgenröte“ findest du unter Aussehen
100 % klaret|100 % geschafft
Rejs hertil|Hierher reisen
Luk siden|Seite schließen
Ukendt land|Unbekanntes Land
Der går en vej hertil fra {0}.|Hierher führt ein Weg von: {0}.
Gå selv derhen, så letter tågen.|Geh selbst dorthin, dann lichtet sich der Nebel.
Genvejen til lejren er åben|Die Abkürzung zum Lager ist offen
Sværhed: {0}|Schwierigkeit: {0}
Porten står i {0}. Gå selv derhen første gang.|Das Tor steht hier: {0}. Geh beim ersten Mal selbst hin.
Porten står i {0}, men den er låst, til {1} er faldet. Gå selv derhen første gang.|Das Tor steht hier: {0}. Es bleibt verschlossen, bis {1n} gefallen ist. Geh beim ersten Mal selbst hin.
{0} Niveau {1} til {2}.|{0} Stufe {1} bis {2}.
{0} Niveau {1}.|{0} Stufe {1}.
Du er her|Du bist hier
Lejren|Das Lager
Niveau {0} til {1}|Stufe {0} bis {1}
Vejstenen er ikke fundet|Wegstein noch nicht gefunden
Ylvas varer|Ylvas Waren
Stadig i live. Kræfterne beholder jeg, men vejret må du gerne trække lidt endnu.|Noch am Leben. Deine Kräfte behalte ich, aber atmen darfst du ruhig noch ein wenig.
Kan du mærke jorden? Han bærer klokken for mig nu.|Spürst du den Boden? Er trägt jetzt die Glocke für mich.
Et lille stykke af dine kræfter slap ud. Det sker ikke igen.|Ein kleines Stück deiner Kräfte ist mir entwischt. Das passiert nicht noch einmal.
Syv nætter ledte du efter mig. Nu står du her, uden en skramme.|Sieben Nächte hast du mich gesucht. Und nun stehst du hier, ohne einen Kratzer.
Sikke mange kræfter. Dem tager jeg.|So viele Kräfte. Die nehme ich.
Stormens hjerte|Das Herz des Sturms
Fæld dem alle|Erschlage sie alle
Dér står han. Kan du huske klangen fra sandet?|Da steht er. Erinnerst du dich an den Klang aus dem Sand?
Klokken har stået stille siden i går. Tak for det.|Seit gestern steht die Glocke still. Danke dafür.
Morvar døbte min søn. Jeg er glad for, at det blev dig.|Morvar hat meinen Sohn getauft. Ich bin froh, dass du es warst.
Så abbeden er borte. Hvem holder nu døren?|Der Abt ist also fort. Wer hält jetzt die Tür zu?
Kharn var min bror. Du gjorde det, jeg ikke kunne.|Kharn war mein Bruder. Du hast getan, was ich nicht konnte.
Der er ingen røg over Glødkløften i dag.|Heute steht kein Rauch über der Glutschlucht.
De siger, at du slog en dæmon. Du ser mindre ud, end jeg troede.|Es heißt, du hast einen Dämon erschlagen. Du siehst kleiner aus, als ich dachte.
Jeg sov hele natten. Det har jeg ikke gjort i syv år.|Ich habe die ganze Nacht geschlafen. Das ist mir seit sieben Jahren nicht passiert.
Hør. Der er ingen, der hvisker.|Hör mal. Niemand flüstert.
Du er kommet op igen. Det gør folk ellers ikke.|Du bist wieder heraufgekommen. Das tun die Leute sonst nicht.
Jorden rystede, og så blev der stille. Var det ham med klokken?|Die Erde bebte, und dann war es still. War das der mit der Glocke?
Så stor som en bakke, siger de. Og du slog den ned.|So groß wie ein Hügel, sagen sie. Und du hast ihn gefällt.
Jeg så den gå forbi som barn. Nu går den ikke mere.|Als Kind habe ich ihn vorbeigehen sehen. Jetzt geht er nicht mehr.
Skoven lugter af regn igen.|Der Wald riecht wieder nach Regen.
De gamle træer knirker anderledes i dag.|Die alten Bäume knarren heute anders.
Så den kunne altså dø. Godt at vide.|Es konnte also doch sterben. Gut zu wissen.
Noget stort væltede ude ved karrene. Vi kunne høre det her.|Draußen bei den Bottichen ist etwas Großes umgefallen. Wir haben es bis hierher gehört.
Slaggekongen? Ham skræmte min mor os med.|Der Schlackekönig? Mit dem hat uns meine Mutter Angst gemacht.
Du har aske i håret. Det klæder dig.|Du hast Asche im Haar. Steht dir.
En konge mindre. Det er sjældent en dårlig dag.|Ein König weniger. Das ist selten ein schlechter Tag.
Hald lå i sin grav, til nogen kaldte. Nu ligger han der igen.|Hald lag in seinem Grab, bis jemand rief. Jetzt liegt er wieder dort.
Færgen ligger stille. Endelig.|Die Fähre liegt still. Endlich.
Rorik skyldte mig for tre tønder sild. Det er glemt nu.|Rorik schuldete mir noch drei Fässer Hering. Das ist jetzt vergessen.
Man siger, at havet gik ud i nat.|Man sagt, das Meer habe sich heute Nacht zurückgezogen.
En dronning. Du har slået en dronning ihjel.|Eine Königin. Du hast eine Königin getötet.
Ulvene hyler ikke mere om natten.|Die Wölfe heulen nachts nicht mehr.
Er det dens tand, du går med?|Ist das sein Zahn, den du da trägst?
Man kan tænke højt igen.|Man kann wieder laut denken.
Den hørte alt. Jeg håber, den ikke nåede at sige det videre.|Er hat alles gehört. Hoffentlich konnte er es nicht mehr weitersagen.
Du ser ud, som om du har været død.|Du siehst aus, als wärst du tot gewesen.
Rejs dig, børst støvet af, og gå derned igen.|Steh auf, klopf den Staub ab und geh wieder runter.
Vi hørte dig falde helt herop.|Wir haben dich bis hier oben fallen hören.
Dit bælte er tomt. Gå ikke ud sådan.|Dein Gürtel ist leer. Geh so nicht hinaus.
Ingen eliksirer? Du er modig. Eller glemsom.|Keine Tränke? Du bist mutig. Oder vergesslich.
Regn igen. Bålet hader det.|Schon wieder Regen. Das Feuer hasst ihn.
Søg ly, før du ruster.|Such dir Schutz, bevor du rostest.
Kom hen til bålet. Du fryser jo.|Komm ans Feuer. Du frierst ja.
Du burde sove.|Du solltest schlafen.
Om natten går de tættere på muren.|Nachts kommen sie näher an die Mauer.
Hold dig i lyset.|Bleib im Licht.
Dér går den, der gik hele vejen ned.|Da geht, wer den ganzen Weg nach unten gegangen ist.
Flyt jer. Lad vores helt komme til ilden.|Rückt zusammen. Lasst unseren Helden ans Feuer.
Min datter vil være som dig. Jeg har sagt nej.|Meine Tochter will so werden wie du. Ich habe Nein gesagt.
Et nyt ansigt. De plejer ikke at komme gående.|Ein neues Gesicht. Zu Fuß kommen sie sonst nicht.
Du har sand i støvlerne. Kom du den vej?|Du hast Sand in den Stiefeln. Bist du von dort gekommen?
Sæt dig ved ilden, hvis du vil.|Setz dich ans Feuer, wenn du magst.
Se dig om. Det koster kun noget, hvis du tager det med.|Sieh dich um. Es kostet nur etwas, wenn du es mitnimmst.
Har du tasken fuld igen?|Ist deine Tasche schon wieder voll?
Vis mig klingen. Nej, den anden side.|Zeig mir die Klinge. Nein, die andere Seite.
Jernet er varmt. Sig til, hvis du skal bruge noget.|Das Eisen ist heiß. Sag Bescheid, wenn du etwas brauchst.
Jeg kendte dine skridt.|Ich habe deine Schritte erkannt.
Klokken er stille. Det er værre, end når den ringer.|Die Glocke ist still. Das ist schlimmer, als wenn sie läutet.
Du går for højt. De kan høre dig.|Du gehst zu laut. Sie können dich hören.
Der er spor ude ved porten. Friske.|Draußen am Tor sind Spuren. Frische.
Må asken falde let på dig.|Möge die Asche sanft auf dich fallen.
Jeg bad for dig. Det hjalp vist.|Ich habe für dich gebetet. Hat wohl geholfen.
Godt at se dig på benene.|Schön, dich auf den Beinen zu sehen.
Hej igen.|Hallo, da bist du ja wieder.
Er der mange af dem derude?|Sind da draußen viele von ihnen?
Pas på dig selv derude.|Pass da draußen auf dich auf.
Du tager for meget for de pile.|Du verlangst zu viel für die Pfeile.
Du tager for lidt for dine sværd.|Du verlangst zu wenig für deine Schwerter.
Mine sværd knækker ikke.|Meine Schwerter brechen nicht.
Nej. Derfor kommer ingen igen.|Nein. Darum kommt auch keiner wieder.
Hører du klokken?|Hörst du die Glocke?
Den ringer ikke.|Sie läutet nicht.
Nej. Det er det, jeg mener.|Nein. Genau das meine ich.
Du larmer, Brok. De kan høre dig helt ude i skoven.|Du machst Lärm, Brok. Sie hören dich bis in den Wald.
Godt. Så ved de, at vi har våben.|Gut. Dann wissen sie, dass wir Waffen haben.
En lille gave til klostret?|Eine kleine Gabe für das Kloster?
Klostret er fuldt af døde.|Das Kloster ist voller Toter.
Så en lille gave til mig.|Dann eine kleine Gabe für mich.
Der var tre ved porten i nat.|Heute Nacht waren drei am Tor.
Fire. Den ene trak ikke vejret.|Vier. Einer hat nicht geatmet.
Er suppen færdig?|Ist die Suppe fertig?
Den har været færdig siden i går.|Die ist seit gestern fertig.
Hvem har taget min kande?|Wer hat meinen Krug genommen?
Den står, hvor du stillede den.|Der steht, wo du ihn hingestellt hast.
Det var dér, den ikke var.|Genau da war er nicht.
Tror du, vi kommer hjem igen?|Glaubst du, wir kommen je wieder nach Hause?
Jeg tror, vi får spist i aften. Længere er jeg ikke nået.|Ich glaube, heute Abend bekommen wir etwas zu essen. Weiter bin ich noch nicht.
Den nye helt spiser for tre.|Der neue Held isst für drei.
Og slår for ti. Lad være med at tælle.|Und kämpft für zehn. Hör auf zu zählen.
Jeg drømte om havet.|Ich habe vom Meer geträumt.
Så vågn op. Det kommer her aldrig.|Dann wach auf. Das kommt nie hierher.
Du snorker.|Du schnarchst.
Jeg holder dem væk.|Ich halte sie fern.
Portvagt|Torwache
Holder ilden|Hütet das Feuer
Stig|Stig
Gerda|Gerda
Porten er åben. Det er dem derude, der er lukkede.|Das Tor ist offen. Verschlossen sind nur die da draußen.
Jeg tæller dem, der går ud. Jeg tæller igen, når de kommer hjem.|Ich zähle, wer hinausgeht. Und ich zähle wieder, wer heimkommt.
Stille nat. Det kan jeg ikke lide.|Eine stille Nacht. Das gefällt mir nicht.
Et stykke brænde til, så holder den til i morgen.|Noch ein Scheit, dann hält es bis morgen.
Rør ikke gryden.|Finger weg vom Topf.
Sæt dig. Ilden er for alle.|Setz dich. Das Feuer ist für alle da.
Eliksir for {0} guld ({1} af {2})|Trank für {0} Gold ({1} von {2})
Tag en chance for {0} guld|Für {0} Gold dein Glück versuchen
Køb for {0} guld|Für {0} Gold kaufen
Tryk på en vare for at se den. Hun har nye varer, hver gang du er steget i niveau.|Tippe eine Ware an, um sie anzusehen. Bei jedem Stufenaufstieg hat sie neue.
Broks esse|Broks Esse
Vælg det udstyr, Brok skal arbejde på.|Wähle die Ausrüstung, die Brok bearbeiten soll.
Smelt 3 {0} {1} til 1 {2}|3 × {0} {1} zu 1 {2} verschmelzen
Kan ikke blive bedre|Besser geht es nicht
Forstærk for {0} guld|Für {0} Gold verstärken
Bor et hul for {0} guld|Für {0} Gold einen Sockel bohren
Byt {0} ud for {1} guld|Tausche {0} für {1} Gold aus
Hver forstærkning gør alle tal på tingen 10 % bedre.|Jede Verstärkung verbessert alle Werte des Gegenstands um 10 %.
Der er ikke noget her endnu.|Hier ist noch nichts.
Tasken er fuld|Die Tasche ist voll
Du faldt|Du bist gefallen
Du er faldet|Du bist gefallen
Sted|Ort
Prøv igen|Noch einmal
Til lejren|Zum Lager
Rejs til lejren|Ins Lager reisen
Sværhedsgrad|Schwierigkeitsgrad
Fæld Kharn Smeltefyrste for at åbne Mareridt.|Besiege Kharn, Fürst der Schmelze, um Albtraum freizuschalten.
Klaret på {0}. Prøv igen|Geschafft in {0}. Noch einmal
Gå ind|Betreten
Dage i træk: {0}|Tage in Folge: {0}
Tid: {0}|Zeit: {0}
Tid: {0}, din bedste i dag|Zeit: {0}, deine beste heute
Du fik {0} og {1} guld.|Du hast {0} und {1} Gold bekommen.
Du fik {0}|Du hast erhalten: {0}
Dage i træk: {0}. Hver tredje dag giver en unik ting mere.|Tage in Folge: {0}. Jeder dritte Tag bringt einen einzigartigen Gegenstand mehr.
Belønningen er hentet i dag. I morgen er der en ny prøve.|Die Belohnung ist für heute abgeholt. Morgen gibt es eine neue Prüfung.
Dagens prøve er klaret|Tagesprüfung geschafft
Dagens prøve igen|Tagesprüfung wiederholen
Dagens prøve {0}|Tagesprüfung {0}
Tre etager med to regler, som kun gælder i dag.|Drei Etagen mit zwei Regeln, die nur heute gelten.
Klaret i dag. Bedste tid: {0}.|Heute geschafft. Beste Zeit: {0}.
Belønning: en sætdel eller en unik ting, en ædelsten og guld.|Belohnung: ein Set-Teil oder ein einzigartiger Gegenstand, ein Edelstein und Gold.
Ikke nu|Nicht jetzt
Etage {0} af 3: find lysporten|Etage {0} von 3: Finde das Lichttor
Ny rejse: {0}|Neue Reise: {0}
Sværhedsgrad: {0}|Schwierigkeitsgrad: {0}
Fjender slår mildere og falder hurtigere|Feinde schlagen sanfter zu und fallen schneller
Fjender slår mildere|Feinde schlagen sanfter zu
og falder hurtigere|und fallen schneller
Fjender er langt farligere,|Feinde sind viel gefährlicher,
men giver bedre bytte|bringen aber bessere Beute
Sådan er spillet tænkt|So ist das Spiel gedacht
Fjender er langt farligere, men giver bedre bytte|Feinde sind viel gefährlicher, bringen aber bessere Beute
De tre porte|Die drei Tore
Gå gennem Iron, Blood eller Bone|Geh durch Iron, Blood oder Bone
Tre porte. Vælg selv, hvor ondt det skal gøre.|Drei Tore. Wähle selbst, wie weh es tun soll.
Du skifter ved vejstenen i lejren|Du wechselst am Wegstein im Lager
Dybets mærke {0}|Mal der Tiefe {0}
+3 % skade og +2 % liv for altid|+3 % Schaden und +2 % Leben für immer
Ekko|Echo
Begynd|Beginnen
Fortsæt|Fortsetzen
Start forfra|Von vorn beginnen
Ny helt|Neuer Held
Niveau {0}|Stufe {0}
Slet helten? Tryk igen|Helden löschen? Noch einmal tippen
Hvil, handl, og gå ud ad porten|Ruh dich aus, handle und geh durchs Tor hinaus
Gå, hvorhen du vil|Geh, wohin du willst
Find skattekammeret|Finde die Schatzkammer
Fæld {0}|Besiege {0a}
{0}: find lysporten|{0}: Finde das Lichttor
Træk her for at gå|Zieh hier, um zu gehen
Gå med W A S D, eller hold musen nede|Geh mit W A S D oder halte die Maustaste gedrückt
Hold knappen nede for at slå|Halte die Taste gedrückt, um zuzuschlagen
Hold mellemrum nede for at slå|Halte die Leertaste gedrückt, um zuzuschlagen
Din evne rammer alle omkring dig. Den koster mana, det lilla|Deine Fertigkeit trifft alle um dich herum. Sie kostet Mana, das Violette
Træk i en evneknap for selv at sigte. Evnen kommer, når du slipper|Zieh an einer Fertigkeitstaste, um selbst zu zielen. Sie wird ausgelöst, wenn du loslässt
Rul væk, når gulvet bliver rødt, eller en fjende løfter armen|Roll dich weg, wenn der Boden rot wird oder ein Feind den Arm hebt
Slå med den blå knap nederst, lige før fjenden rammer. Så vakler den|Tippe unten auf die blaue Taste, kurz bevor der Feind trifft. Dann taumelt er
Din ultimative evne er fyldt op. Brug den, når der er mange|Deine ultimative Fertigkeit ist geladen. Nutze sie, wenn es viele sind
Krukker, kasser og tønder kan smadres. Nogle gange ligger der lidt i dem|Krüge, Kisten und Fässer kann man zerschlagen. Manchmal ist etwas darin
Du bløder. Drik en eliksir|Du blutest. Trink einen Trank
Pilen på gulvet viser vejen, når der er roligt|Der Pfeil am Boden zeigt den Weg, wenn es ruhig ist
Du er steget et niveau. Tryk på dit billede, og vælg en evne|Du bist eine Stufe aufgestiegen. Tippe auf dein Bild und wähle eine Fertigkeit
En af dine evner kan nu virke på to måder. Tryk på dit billede, og vælg|Eine deiner Fertigkeiten kann jetzt auf zwei Arten wirken. Tippe auf dein Bild und wähle
Løb hen til kister og lysende altre for at bruge dem|Lauf zu Truhen und leuchtenden Altären, um sie zu benutzen
Lyset fører ned til næste etage. Gå ind i det, når du er klar|Das Licht führt hinab zur nächsten Etage. Tritt hinein, wenn du bereit bist
Her er du i sikkerhed. Tal med folk på den store knap, og tag vejstenen ned igen|Hier bist du in Sicherheit. Sprich über die große Taste mit den Leuten, und nimm den Wegstein, um wieder hinabzugehen
Råd undervejs|Tipps unterwegs
Hjælp til styringen|Hilfe zur Steuerung
Venstre tommel|Linker Daumen
Højre tommel|Rechter Daumen
Tilpas knapper og joystick|Tasten und Joystick anpassen
Træk i en knap for at flytte den. Tryk på en for at ændre dens størrelse.|Zieh an einer Taste, um sie zu verschieben. Tippe sie an, um ihre Größe zu ändern.
Der er ikke plads til mere. Flyt en knap lidt væk først.|Hier ist kein Platz mehr. Schieb zuerst eine Taste etwas weg.
Alle knapper|Alle Tasten
Joystickets størrelse|Größe des Joysticks
Følsomhed|Empfindlichkeit
Venstrehåndet|Linkshänder
Nulstil|Zurück­setzen
Fold sammen|Einklappen
Slagknappen|Angriffstaste
Første evne|Erste Fertigkeit
Anden evne|Zweite Fertigkeit
Tredje evne|Dritte Fertigkeit
Den ultimative evne|Ultimative Fertigkeit
Træk for at løbe. Et lille træk får dig til at gå|Zieh, um zu laufen. Bei kleinem Zug gehst du
Stor knap|Große Taste
Hold nede for at slå, eller tal med folk|Halten, um zuzuschlagen, oder mit Leuten reden
Tre små knapper|Drei kleine Tasten
Dine evner. Tryk for at ramme den nærmeste, eller træk i knappen for selv at sigte|Deine Fertigkeiten. Tippe, um den nächsten Feind zu treffen, oder zieh an der Taste, um selbst zu zielen
Knap med en ring|Taste mit Ring
Ultimativ evne. Fyldes, når du slår og dræber|Ultimative Fertigkeit. Füllt sich, wenn du triffst und tötest
Støvle|Stiefel
Rul væk. Du kan ikke rammes imens|Roll dich weg. Dabei kannst du nicht getroffen werden
Skjold|Schild
{0}. Tryk lige før et slag, så vakler fjenden|{0}. Tippe kurz vor einem Schlag, dann taumelt der Feind
Flaske|Flasche
Drik en eliksir|Trink einen Trank
Gå|Gehen
Mellemrum|Leertaste
Slå, eller tal med folk|Zuschlagen oder mit Leuten reden
1 til 3|1 bis 3
Dine evner|Deine Fertigkeiten
4 eller R|4 oder R
I og T|I und T
Taske og evner|Tasche und Fertigkeiten
Sådan spiller du|So wird gespielt
Rødt på gulvet|Rot am Boden
Flyt dig, før cirklen er fuld|Beweg dich, bevor der Kreis voll ist
Kors og krone|Kreuz und Krone
Fjender med kors hjælper de andre. Krone er en leder|Feinde mit Kreuz helfen den anderen. Eine Krone ist ein Anführer
Lyssøjler|Lichtsäulen
Bytte. Gul er sjælden, grøn er sæt, orange er unik|Beute. Gelb ist selten, Grün gehört zu einem Set, Orange ist einzigartig
Pil på gulvet|Pfeil am Boden
Viser vejen til opgaven eller lysporten|Zeigt den Weg zur Quest oder zum Lichttor
Dybderus|Tiefenrausch
Slå uden pause, så slår du hårdere|Schlag ohne Pause zu, dann triffst du härter
Tilbage|Zurück
Vis rådene igen|Tipps noch einmal zeigen
Rådene kommer igen undervejs|Die Tipps kommen unterwegs wieder
Åben!|Offen!
Urørlig|Unberührbar
Perfekt!|Perfekt!
Pareret|Pariert
Ikke klar endnu|Noch nicht bereit
Sjæleløse|Seelenlose
Edderkopper|Spinnen
Skytter|Schützen
Udvalgt|Auserwählter
Igen!|Noch mal!
Skjold brudt|Schild gebrochen
Blokeret|Geblockt
Fang den, før den slipper væk|Fang ihn, bevor er entkommt
Skattetyven slap væk|Der Schatzdieb ist entkommen
Skattetyven er fanget|Der Schatzdieb ist gefasst
Porten er låst|Das Tor ist verschlossen
Kharn Smeltefyrste bærer nøglen|Kharn, Fürst der Schmelze, trägt den Schlüssel
Op til {0}|Hinauf: {0}
Låst|Verschlossen
Du fandt en skjult hule|Du hast eine verborgene Höhle gefunden
Vejstenen er vækket|Der Wegstein ist erwacht
Du kan rejse hertil fra andre vejsten|Du kannst von anderen Wegsteinen hierher reisen
Et ritual er i gang|Ein Ritual ist im Gange
Stop dem, før det lykkes|Halte sie auf, bevor es gelingt
Ritualet er stoppet|Das Ritual ist gestoppt
Ritualet lykkedes|Das Ritual ist gelungen
Noget svarede dem|Etwas hat ihnen geantwortet
En stjerne falder|Ein Stern fällt
Nå den, før gløden dør|Erreiche ihn, bevor die Glut erlischt
Faldet stjerne|Gefallener Stern
Stjernens kraft|Kraft des Sterns
{0}, og din store evne er klar|{0}, und deine ultimative Fertigkeit ist bereit
Din gemte helt er fundet|Dein gespeicherter Held wurde gefunden
En {0} på niveau {1} ligger gemt fra sidst.|Vom letzten Mal ist noch ein Held gespeichert: {0}, Stufe {1}.
Hent den|Laden
Behold den nye|Den neuen behalten
Hvilken helt vil du beholde?|Welchen Helden willst du behalten?
Helten er spillet på to enheder. Vælg den, du vil beholde.|Dieser Held wurde auf zwei Geräten gespielt. Wähle, welchen du behalten willst.
På denne enhed|Auf diesem Gerät
På den anden enhed|Auf dem anderen Gerät
Behold den her|Diesen behalten
Brug den anden|Den anderen nehmen
Købmand|Händlerin
Smed|Schmied
Henrettet|Hingerichtet
{0} er faldet|Besiegt: {0}
Et nyt evnepoint|Ein neuer Fertigkeitspunkt
Et nyt evnepoint og 3 egenskabspoint|Ein neuer Fertigkeitspunkt und 3 Attributspunkte
Undveg|Ausgewichen
Druknet ansigt giver dig livet tilbage|Ertrunkenes Gesicht gibt dir das Leben zurück
Mangler mana|Zu wenig Mana
Ingen fjender nær|Keine Feinde in der Nähe
Vælg, hvor du vil hen|Wähle, wohin du willst
Rejs til et andet sted|An einen anderen Ort reisen
Tal|Reden
Handl|Handeln
Smedje|Schmiede
Rejs|Reisen
Ryd|Räumen
Mindre|Weniger
Mere|Mehr
Krukker|Krüge
Udødelig|Unsterblich
Frie evner|Freie Fertigkeiten
{0} skade i sekundet|{0} Schaden pro Sekunde
Fæld den|Besiege es
Ny etage|Neue Etage
Drejer din skærm|Dreh deinen Bildschirm
+1 evnepoint|+1 Fertigkeitspunkt
+{0} evnepoint|+{0} Fertigkeitspunkte
+1 eliksir|+1 Trank
+2 eliksirer|+2 Tränke
-1 eliksir|-1 Trank
+{0} guld|+{0} Gold
Kritisk|Kritisch
Tre sorte lys|Drei schwarze Kerzen
Sluk de tre sorte lys på Gravmarken|Lösche die drei schwarzen Kerzen auf den Grabfeldern
Sort lys|Schwarze Kerze
Et af mine øjne. Tag det. Jeg har flere, end du har hænder.|Eines meiner Augen. Nimm es. Ich habe mehr davon als du Hände.
Hvorfor hvisker du ikke tilbage? Alle de andre gjorde det.|Warum flüsterst du nicht zurück? Alle anderen haben es getan.
Nu kan jeg ikke se dig. Det gør ikke noget. Jeg kan høre dig trække vejret.|Jetzt sehe ich dich nicht mehr. Das macht nichts. Ich höre dich atmen.
Kom op til klostret. Abbeden holder døren for dig. Det gjorde han også for mig.|Komm herauf zum Kloster. Der Abt hält dir die Tür auf. Das hat er auch für mich getan.
Klokken, der tav|Die verstummte Glocke
Find munken, der overlevede|Finde den Mönch, der überlebt hat
Stop! Sig noget. Godt. Det er din egen stemme.|Halt! Sag etwas. Gut. Das ist deine eigene Stimme.
Det er sådan, man kender dem. De taler alle sammen med den samme. Den kom op ad brønden for syv nætter siden, og den bad Abbed Morvar om knebelen fra klokken. Han gav den bort.|Daran erkennt man sie. Sie sprechen alle mit derselben. Vor sieben Nächten kam sie den Brunnen herauf und bat Abt Morvar um den Klöppel der Glocke. Er gab ihn her.
Jeg løber til lejren. Gå over Vandfaldsbroen. De druknede brødre finder ingen ro, før nogen tænder deres lys.|Ich laufe zum Lager. Geh über die Wasserfallbrücke. Die ertrunkenen Brüder finden keine Ruhe, bis jemand ihre Kerzen anzündet.
Jeg bliver her i lejren. Gå over Vandfaldsbroen. De druknede brødre finder ingen ro, før nogen tænder deres lys.|Ich bleibe hier im Lager. Geh über die Wasserfallbrücke. Die ertrunkenen Brüder finden keine Ruhe, bis jemand ihre Kerzen anzündet.
Jeg finder abbeden|Ich finde den Abt
De druknedes lys|Kerzen der Ertrunkenen
Tænd de tre sjælelys|Zünde die drei Seelenkerzen an
Sjælelys|Seelenkerze
Lad dem ligge i mørket. De synger smukkere der.|Lass sie im Dunkeln liegen. Dort singen sie schöner.
Én til, og de holder op med at synge for mig.|Noch eine, und sie hören auf, für mich zu singen.
Tre stemmer hvisker tak gennem vandet. Så hvisker de i munden på hinanden: "Den har ingen mund. Den har aldrig haft en mund. Lad den ikke få en."|Drei Stimmen flüstern durch das Wasser ihren Dank. Dann flüstern sie durcheinander: „Sie hat keinen Mund. Sie hatte nie einen Mund. Lass sie keinen bekommen.“
Den lille klokke|Die kleine Glocke
Ring med den lille klokke, og hold stand|Läute die kleine Glocke und halte stand
Klokken revner på det sidste slag. Et øjeblik er der helt stille.|Beim letzten Schlag bekommt die Glocke einen Sprung. Einen Moment lang ist es ganz still.
Så svarer noget nedefra. Det ringer ikke. Det efterligner lyden, og det rammer næsten rigtigt.|Dann antwortet etwas von unten. Es läutet nicht. Es ahmt den Klang nach, und es trifft ihn fast.
Abbedens bøn|Das Gebet des Abts
Fæld Abbed Morvar|Besiege Abt Morvar
Nu er her stille. Det er første gang i syv nætter, at det er mig selv, der taler.|Jetzt ist es still. Zum ersten Mal seit sieben Nächten spreche ich selbst.
Klokken holdt den ikke nede. Den ringede, så vi ikke kunne høre den bede. Knebelen er smedet af det samme, som Stemmen er lavet af. Den, der bærer den, kan den tale igennem.|Die Glocke hat sie nicht unten gehalten. Sie läutete, damit wir sie nicht betteln hörten. Der Klöppel ist aus demselben geschmiedet wie die Stimme. Durch den, der ihn trägt, kann sie sprechen.
Tag den. Bær den ikke længe.|Nimm ihn. Trag ihn nicht lange.
Morvars sidste ønske|Morvars letzter Wunsch
Morvar ånder stadig deroppe. Han beder om fred.|Morvar atmet noch dort oben. Er bittet um Frieden.
Men Stemmen har efterladt en kraft i ham, og den kunne blive din.|Aber die Stimme hat eine Kraft in ihm zurückgelassen, und sie könnte dir gehören.
Giv ham fred|Ihm Frieden schenken
Morvar lukker øjnene. Hans sidste velsignelse bliver hos dig: +25 liv for altid.|Morvar schließt die Augen. Sein letzter Segen bleibt bei dir: +25 Leben für immer.
Tag hans kraft|Seine Kraft nehmen
Kulden løber op ad din arm og bliver der: +8 % skade for altid. Et sted under dig ler nogen.|Die Kälte läuft deinen Arm hinauf und bleibt dort: +8 % Schaden für immer. Irgendwo unter dir lacht jemand.
Smedens mærke|Das Zeichen des Schmieds
Vis Brok knebelen i lejren|Zeig Brok im Lager den Klöppel
Lad mig se den knebel. Læg den på bordet. Ikke tæt på mig.|Lass mich den Klöppel sehen. Leg ihn auf den Tisch. Nicht zu nah zu mir.
Se mærket her under kanten. Det er min brors. Kharn gik ned i smedjen under verden for tyve år siden, og jeg har fortalt alle, at han var død.|Siehst du das Zeichen hier unterm Rand? Das ist von meinem Bruder. Kharn ging vor zwanzig Jahren hinab in die Schmiede unter der Welt, und ich habe allen erzählt, er sei tot.
Den gamle knebel knækkede. Min bror smedede en ny.|Der alte Klöppel zerbrach. Mein Bruder hat einen neuen geschmiedet.
Hvis han kan smede en knebel, kan han også smede en mund. Gå gennem Den døde skov og videre til Slaggemarken. Men skoven hvisker, og folk går i ring derude.|Wer einen Klöppel schmieden kann, kann auch einen Mund schmieden. Geh durch den Toten Wald und weiter zu den Schlackefeldern. Aber der Wald flüstert, und die Leute laufen dort im Kreis.
Jeg finder ham|Ich finde ihn
Hviskestenene|Die Flüstersteine
Knus de tre hviskesten i Den døde skov|Zerschlage die drei Flüstersteine im Toten Wald
Hviskesten|Flüsterstein
Du går i ring. Du har været her før. Du har altid været her.|Du läufst im Kreis. Du warst schon einmal hier. Du warst schon immer hier.
Din mor kalder på dig. Hører du det ikke? Det er mig, der gør det.|Deine Mutter ruft nach dir. Hörst du sie nicht? Das bin ich.
Der blev helt stille i skoven. Jeg kunne høre min egen buestreng for første gang i en uge.|Im Wald wurde es ganz still. Zum ersten Mal seit einer Woche konnte ich meine eigene Bogensehne hören.
Vejen mod Slaggemarken er åben. Pas på. Den, der taler højest derude, er ikke en smed.|Der Weg zu den Schlackefeldern ist frei. Pass auf. Wer dort am lautesten redet, ist kein Schmied.
Fæld Herolden på Slaggemarken|Besiege den Herold auf den Schlackefeldern
Det var min bedste mund. Han kunne så mange sange.|Das war mein bester Mund. Er kannte so viele Lieder.
Kharn er næsten færdig med den nye. Kom ned og se den. Den har din størrelse.|Kharn ist mit dem neuen fast fertig. Komm herunter und sieh ihn dir an. Er hat deine Größe.
Brødrenes esse|Die Esse der Brüder
Find Kharns tre ambolte|Finde Kharns drei Ambosse
Kharns ambolt|Kharns Amboss
Han hamrede her, til hans hænder glemte, hvad de var.|Hier hat er gehämmert, bis seine Hände vergaßen, was sie waren.
Han spurgte aldrig, hvem den var til. Ingen spørger nogensinde.|Er hat nie gefragt, für wen er war. Niemand fragt je danach.
På den sidste ambolt har Kharn ridset en linje:|Auf den letzten Amboss hat Kharn eine Zeile geritzt:
"Den lovede mig, at jeg måtte holde op, når munden passer. Den passer aldrig."|„Sie versprach mir, ich dürfe aufhören, wenn der Mund passt. Er passt nie.“
Bryd de tre lænker om porten|Zerbrich die drei Ketten am Tor
Lænke|Kette
Lænkerne er ikke for at holde dig ude.|Die Ketten sollen dich nicht aufhalten.
Han satte dem selv på. For at blive.|Er hat sie selbst angebracht. Um zu bleiben.
Den tredje lænke falder. Langt under dig ler nogen, og midt i latteren er der en, der græder.|Die dritte Kette fällt. Tief unter dir lacht jemand, und mitten im Lachen weint einer.
Vejen til Smeltetronen er åben.|Der Weg zum Schmelzthron ist frei.
Smeltefyrsten|Der Schmelzfürst
Fæld Kharn Smeltefyrste|Besiege Kharn, Fürst der Schmelze
Du lugter af Broks esse. Lever han?|Du riechst nach Broks Esse. Lebt er?
Jeg smedede den en mund. Den kunne ikke bruge jern. Den vil have én, der er gået hele vejen derned af sig selv. Én, der bærer knebelen.|Ich habe ihr einen Mund geschmiedet. Mit Eisen konnte sie nichts anfangen. Sie will jemanden, der den ganzen Weg von selbst hinabgegangen ist. Jemanden, der den Klöppel trägt.
Det er dig, den har kaldt på. Siden den første nat. Gå ned, og sig nej til den. Det har ingen prøvet.|Du bist es, wen sie gerufen hat. Seit der ersten Nacht. Geh hinab und sag Nein zu ihr. Das hat noch niemand versucht.
Broks bror|Broks Bruder
Du har set Kharn. Det kan jeg se på dig.|Du hast Kharn gesehen. Ich sehe es dir an.
Er der noget, jeg skal vide?|Gibt es etwas, das ich wissen sollte?
Sig, at han spurgte efter ham|Sag, dass er nach ihm gefragt hat
Brok hører det uden at sige noget. Så smiler han for første gang. Fra nu af tager han kun halv pris for sit arbejde.|Brok hört es sich wortlos an. Dann lächelt er zum ersten Mal. Von nun an nimmt er nur noch den halben Preis für seine Arbeit.
Behold det for dig selv|Behalt es für dich
Kharns glød slukkes i din hånd. Du beholder varmen: +10 % kritisk skade og +5 % angrebsfart for altid.|Kharns Glut erlischt in deiner Hand. Die Wärme bleibt dir: +10 % kritischer Schaden und +5 % Angriffstempo für immer.
Få Stemmen til at tie|Bring die Stimme zum Schweigen
Tag dem tilbage. Kræfterne fra sandet. De blev aldrig mine.|Nimm sie zurück. Die Kräfte aus dem Sand. Sie waren nie mein.
I tusind år har I ringet, så I slap for at høre mig bede. Jeg bad om at måtte sove.|Tausend Jahre habt ihr geläutet, damit ihr mich nicht betteln hören musstet. Ich bat darum, schlafen zu dürfen.
Nu holder du knebelen. Ring, og jeg sover, så længe nogen husker at ringe. Knus den, og jeg er væk. Så er her ingen, der svarer jer mere.|Jetzt hältst du den Klöppel. Läute, und ich schlafe, solange jemand daran denkt zu läuten. Zerstöre ihn, und ich bin fort. Dann antwortet euch hier niemand mehr.
Klokken venter|Die Glocke wartet
Knebelen er din nu, og klokken hænger deroppe.|Der Klöppel gehört jetzt dir, und die Glocke hängt dort oben.
Ring, og Stemmen sover, så længe nogen husker det. Knus knebelen, og den er væk for altid. Så er vi alene hernede.|Läute, und die Stimme schläft, solange jemand daran denkt. Zerstöre den Klöppel, und sie ist für immer fort. Dann sind wir hier unten allein.
Ring med klokken|Die Glocke läuten
Klokken lyder over Askeporten for første gang i ugevis. Børnene græder ikke længere om natten. Nogen skal ringe igen i morgen, og alle ved, at det bliver dig.|Zum ersten Mal seit Wochen klingt die Glocke über Aschentor. Die Kinder weinen nachts nicht mehr. Morgen muss wieder jemand läuten, und alle wissen, dass du es sein wirst.
Klokkens fred: +20 % erfaring og guld for altid.|Frieden der Glocke: +20 % Erfahrung und Gold für immer.
Knus knebelen|Den Klöppel zerstören
Der kommer ingen lyd. Så ånder hele dybet ud på én gang, og stjernerne over Askeporten ser nærmere ud. Ingen ved, hvad der kommer nu. For første gang er det ikke bestemt på forhånd.|Es gibt keinen Laut. Dann atmet die ganze Tiefe auf einmal aus, und die Sterne über Aschentor sehen näher aus. Niemand weiß, was jetzt kommt. Zum ersten Mal ist es nicht vorherbestimmt.
Dybets kræfter: +30 % chance for sjældne fund for altid.|Kräfte der Tiefe: +30 % Chance auf seltene Funde für immer.
Det tavse sand|Der stumme Sand
Kom gennem muren|Gelange durch die Mauer
Find den gamle port|Finde das alte Tor
Hvor du vågnede|Wo du aufgewacht bist
De faldnes lejr|Lager der Gefallenen
Den gamle port|Das alte Tor
Gå selv ud ad porten. Vejsten og steder, du finder, kommer frem her.|Geh selbst durchs Tor hinaus. Wegsteine und Orte, die du findest, erscheinen hier.
De døde holder på dig|Die Toten halten dich fest
Fyrre brødre. Jeg lærte dem at kende på deres fodtrin. Nu kender jeg dine.|Vierzig Brüder. Ich lernte sie an ihren Schritten zu erkennen. Jetzt kenne ich deine.
Her går alle, der ledte efter hinanden. De er meget tæt på.|Hier gehen alle, die einander gesucht haben. Sie sind ganz nah.
Mærk varmen. Sådan føles det, når nogen er lavet til noget.|Spür die Wärme. So fühlt es sich an, für etwas gemacht zu sein.
Bank, bank. Han hamrer stadig. Han tror, det er hans egen idé.|Klopf, klopf. Er hämmert noch immer. Er hält es für seine eigene Idee.
Der er du. Jeg har holdt en plads.|Da bist du ja. Ich habe dir einen Platz freigehalten.
Herfra er der ingen bund. Jeg har selv ledt.|Ab hier gibt es keinen Grund. Ich habe selbst gesucht.
Shh. Hun ruger.|Pst. Sie brütet.
Han var konge. Jeg lod ham beholde kronen.|Er war König. Ich habe ihm die Krone gelassen.
Se dig godt for. En af jer går ud igen.|Schau genau hin. Einer von euch geht wieder hinaus.
Du finder alt det, de gemte. Selv det, de gemte for mig.|Du findest alles, was sie versteckt haben. Sogar das, was sie vor mir versteckt haben.
Au. Nej, det gør ikke ondt. Jeg ville bare se, om du stoppede.|Au. Nein, es tut nicht weh. Ich wollte nur sehen, ob du aufhörst.
Tresindstyve. Du tæller ikke. Det gør jeg.|Sechzig. Du zählst nicht. Ich schon.
De bliver ikke færre, når du slår dem ihjel. Kun mere stille.|Sie werden nicht weniger, wenn du sie tötest. Nur stiller.
Du er blevet god til det her. Hvem tror du, du øver dig for?|Du bist gut darin geworden. Was glaubst du, für wen du übst?
Læg dig ned. Jeg skal nok sige det til dem deroppe.|Leg dich hin. Ich sage es denen da oben schon.
Sådan. Det var ikke så svært.|So. Das war nicht so schwer.
Du kommer igen. Det gør du altid. Derfor valgte jeg dig.|Du kommst wieder. Das tust du immer. Darum habe ich dich gewählt.
Hils Edda. Hun svarede mig engang.|Grüß Edda von mir. Sie hat mir einmal geantwortet.
Dit hjerte larmer. Jeg kunne få det til at tie.|Dein Herz ist laut. Ich könnte es zum Schweigen bringen.
Du slog en konge ihjel for at komme forbi. Det gjorde jeg også.|Du hast einen König getötet, um vorbeizukommen. Das habe ich auch getan.
De døde på Gravmarken taler alle med den samme stemme. Ingen ved, hvis den er.|Die Toten auf den Grabfeldern sprechen alle mit derselben Stimme. Niemand weiß, wem sie gehört.
Den kom op ad klostrets brønd for syv nætter siden og bad abbeden om klokkens knebel.|Vor sieben Nächten kam sie aus dem Klosterbrunnen und bat den Abt um den Klöppel der Glocke.
Den har ingen mund. Den, der bærer knebelen, kan den tale igennem. Nu bærer du den.|Sie hat keinen Mund. Durch den, der den Klöppel trägt, kann sie sprechen. Jetzt trägst du ihn.
Den har kaldt på dig fra den første nat. Den venter på Klokkens bund.|Seit der ersten Nacht hat sie dich gerufen. Sie wartet am Grund der Glocke.
Stemmen er tavs. Klokken venter på din beslutning.|Die Stimme schweigt. Die Glocke wartet auf deine Entscheidung.
Klokken i Askeklostret har ringet hver nat i tusind år. For syv nætter siden holdt den op.|Die Glocke im Aschenkloster hat tausend Jahre lang jede Nacht geläutet. Vor sieben Nächten verstummte sie.
Nu går de døde, og de taler alle med den samme stemme.|Jetzt gehen die Toten um, und sie sprechen alle mit derselben Stimme.
Rejs jer, brødre. Den her vil lukke jeres øjne igen.|Erhebt euch, Brüder. Hier will euch jemand wieder die Augen schließen.
Hør den. Den har aldrig tiet. Den har kun ventet på dig.|Hört sie. Sie hat nie geschwiegen. Sie hat nur auf dich gewartet.
Du hørte klokken og kom alligevel. Stemmen sagde, at du ville.|Du hast die Glocke gehört und bist trotzdem gekommen. Die Stimme hat es gesagt.
Gulvet er mit. Stå, hvor du kan.|Der Boden gehört mir. Steh, wo du kannst.
Kæderne brast for hans skyld! For hans skyld!|Die Ketten brachen für sie! Für sie!
Endnu et stykke jern til hans klokke.|Noch ein Stück Eisen für ihre Glocke.
Hvem af os er dig?|Wer von uns bist du?
Bliv stille. Bliv her. Bliv min.|Sei still. Bleib hier. Sei mein.
Endelig. Jeg har kaldt på dig, siden du fik dit navn.|Endlich. Ich rufe dich, seit du deinen Namen bekamst.
Den hvæser, og gulvet svarer.|Sie faucht, und der Boden antwortet.
Jeg var konge, da jeres sten var sand.|Ich war König, als eure Steine noch Sand waren.
Hvem løfter låget på min kiste?|Wer hebt den Deckel meines Sarges?
Jeg kender dit næste skridt.|Ich kenne deinen nächsten Schritt.
Jeg er den, du var, før du gik herned.|Ich bin, was du warst, bevor du hier herunterkamst.
Edda|Edda
Tove|Tove
Ylva|Ylva
Brok|Brok
Broder Aske|Bruder Aske
Kharn|Kharn
Morvar|Morvar
Kætteren Ulv|Ulv der Ketzer
Den blinde klokker|Die blinde Glöcknerin
Jæger|Jägerin
Den sidste munk|Der letzte Mönch
Tal med ham|Sprich mit ihm
Han giver op|Er gibt auf
Forbandet kiste|Verfluchte Truhe
Bind op|Losbinden
Giv ham en eliksir|Gib ihm einen Trank
Fanget kone|Gefangene Frau
Fangen|Die Gefangene
Såret soldat|Verwundeter Soldat
Fange|Gefangener
Ylvas kasse|Ylvas Kiste
Jeg tabte en kasse i De knuste haller, da klokken tav. Den er tung, og den klirrer. Kig ikke i den.|Als die Glocke verstummte, habe ich in den Zerstörten Hallen eine Kiste verloren. Sie ist schwer, und sie klirrt. Schau nicht hinein.
Du kiggede. Det er helt i orden. Jeg havde også kigget.|Du hast hineingeschaut. Schon in Ordnung. Ich hätte es auch getan.
Glødesilke|Glutseide
Glødeedderkopper spinder silke, der ikke kan brænde. Skaf mig otte tråde, og lad være med at spørge, hvem der køber dem.|Glutspinnen spinnen Seide, die nicht brennt. Bring mir acht Fäden und frag nicht, wer sie kauft.
Skaf glødesilke fra glødeedderkopper|Hol Glutseide von Glutspinnen
Smukt. Kunden er mig. Jeg sover tæt på bålet.|Wunderschön. Die Kundin bin ich. Ich schlafe nah am Feuer.
Det, de gemte|Was sie versteckten
Munkene gemte alt i kister, også deres synder. Åbn fem af dem, og fortæl mig, hvad der var i.|Die Mönche haben alles in Truhen versteckt, auch ihre Sünden. Öffne fünf davon und erzähl mir, was drin war.
Åbn kister|Öffne Truhen
Guld og knogler. Det siger nok om et kloster.|Gold und Knochen. Das sagt genug über ein Kloster.
Vand, der husker|Wasser, das sich erinnert
Vandet under Vandfaldsbroen har smag af gamle ord. Fyld mine to krukker. Drik ikke af dem.|Das Wasser unter der Wasserfallbrücke schmeckt nach alten Worten. Fülle meine zwei Krüge. Trink nicht daraus.
Ylvas krukke|Ylvas Krug
Fyld Ylvas krukker|Fülle Ylvas Krüge
Tak. En slurk af det her, og man husker sin mors stemme.|Danke. Ein Schluck davon, und man erinnert sich an die Stimme seiner Mutter.
Kun det bedste|Nur das Beste
Mine kunder vil have ting med navne. Find tre sjældne eller bedre, så lærer jeg dig at kende dem på lyden.|Meine Kunden wollen Dinge mit Namen. Finde drei, die selten oder besser sind, dann bringe ich dir bei, sie am Klang zu erkennen.
Saml sjældne ting op|Sammle seltene Gegenstände
Hør, sådan ringer en god ring. Tag den her. Den ringer ikke for mig længere.|Hör, so klingt ein guter Ring. Nimm den hier. Für mich klingt er nicht mehr.
Perlen i slaggen|Die Perle in der Schlacke
I Essen ligger en ædelsten, som smeden Kharn aldrig fik brugt. Golemerne passer på den. Hent den.|In der Esse liegt ein Edelstein, den der Schmied Kharn nie verwendet hat. Die Golems bewachen ihn. Hol ihn.
Kharns perle|Kharns Perle
Giv den til Ylva|Gib sie Ylva
Hun holder den op mod ilden og siger ikke noget længe. Så betaler hun det dobbelte.|Sie hält sie gegen das Feuer und sagt lange nichts. Dann zahlt sie das Doppelte.
Behold den|Behalte sie
Ylva ser på din taske og smiler. "Det havde jeg også gjort."|Ylva sieht auf deine Tasche und lächelt. „Das hätte ich auch getan.“
Godt jern|Gutes Eisen
Sjæleløse går rundt med gode klinger og dårlige hænder. Bring mig seks sværdstumper, så gør jeg dit våben bedre.|Die Seelenlosen laufen mit guten Klingen und schlechten Händen herum. Bring mir sechs Schwertstümpfe, dann mache ich deine Waffe besser.
sværdstump|Schwertstumpf
Tag sværdstumper fra sjæleløse|Nimm Seelenlosen Schwertstümpfe ab
Det her var engang min fars arbejde. Nu er det dit.|Das war einmal die Arbeit meines Vaters. Jetzt gehört es dir.
Min anden hammer|Mein anderer Hammer
Jeg kastede min bedste hammer efter et genfærd i Klagegangen. Den gik lige igennem. Hent den.|Ich habe meinen besten Hammer im Klagegang nach einem Geist geworfen. Er flog glatt hindurch. Hol ihn.
Broks hammer|Broks Hammer
Der er du, gamle ven. Nej, ikke dig. Hammeren.|Da bist du ja, alter Freund. Nein, nicht du. Der Hammer.
Prøvestenen|Der Wetzstein
Alle vil have ny rustning. Ingen vil passe på den gamle. Forstærk én ting hos mig, så taler vi samme sprog.|Alle wollen neue Rüstung. Keiner will die alte pflegen. Lass mich einen Gegenstand verstärken, dann sprechen wir dieselbe Sprache.
Forstærk en ting hos Brok|Lass Brok einen Gegenstand verstärken
Kan du høre forskellen? Det kan den, du slår, også.|Hörst du den Unterschied? Wen du triffst, der hört ihn auch.
Hjerter af slagge|Herzen aus Schlacke
Slaggegolemer har en kerne, der aldrig bliver kold. Fire af dem kan holde min esse i gang hele vinteren.|Schmelzgolems haben einen Kern, der nie kalt wird. Vier davon halten meine Esse den ganzen Winter in Gang.
Tag hjerter fra slaggegolemer|Nimm Schmelzgolems ihre Herzen ab
Varm som den dag, de blev lavet. Stakkels dyr.|Warm wie an dem Tag, als sie gemacht wurden. Arme Viecher.
Ambolten synger|Der singende Amboss
I Essen står en ambolt, der selv kalder på jernet. Slå på den, og hold stand, til den er færdig med at synge.|In der Esse steht ein Amboss, der das Eisen selbst zu sich ruft. Schlag darauf und halte stand, bis er ausgesungen hat.
Syngende ambolt|Singender Amboss
Den sang for dig. Den har ikke sunget for nogen siden Kharn.|Er hat für dich gesungen. Seit Kharn hat er für niemanden mehr gesungen.
Brevet|Der Brief
Kharn skrev altid breve, han ikke sendte. Hvis der ligger et i Lænkeværket, vil jeg have det. Læs det ikke højt.|Kharn schrieb immer Briefe, die er nicht abschickte. Wenn im Kettenwerk einer liegt, will ich ihn haben. Lies ihn nicht laut vor.
Et brev|Ein Brief
"Kære Brok. Du sagde, jeg ville brænde mig." Det er alt, der står.|„Lieber Brok. Du sagtest, ich würde mich verbrennen.“ Mehr steht da nicht.
Lys til de døde|Kerzen für die Toten
Jeg er blind, men jeg kan mærke, når et lys mangler. Der mangler fire i Klagegangen.|Ich bin blind, aber ich spüre, wenn eine Kerze fehlt. Im Klagegang fehlen vier.
Dødslys|Totenkerze
Tænd dødslysene|Zünde die Totenkerzen an
Nu kan de se vejen. Det er mere, end jeg kan.|Jetzt sehen sie den Weg. Das ist mehr, als ich kann.
Søster Alvild|Schwester Alvild
Min søster gik ind i Klagegangen for at trøste genfærdene. Nu er hun et af dem. Hjælp hende ud.|Meine Schwester ging in den Klagegang, um die Geister zu trösten. Jetzt ist sie einer von ihnen. Hilf ihr hinaus.
Hun sang, da du slog. Det var godt gjort. Tag hendes smykke.|Sie sang, als du zuschlugst. Das hast du gut gemacht. Nimm ihren Schmuck.
Hundrede slag|Hundert Schläge
Klokken slog hundrede slag ved midnat. Kan du? Uden at tabe rytmen?|Die Glocke schlug um Mitternacht hundertmal. Kannst du das? Ohne aus dem Takt zu kommen?
Nå en Dybderus på x100|Erreiche einen Tiefenrausch von x100
Jeg talte med. Hundrede. Måske et mere.|Ich habe mitgezählt. Hundert. Vielleicht einer mehr.
Under alting|Unter allem
Dybet har ingen bund. Det siger de. Gå fem etager ned, og fortæl mig, om de lyver.|Die Tiefe hat keinen Grund. Sagen sie. Geh fünf Etagen hinab und erzähl mir, ob sie lügen.
Nå etage 5 i Det endeløse dyb|Erreiche Etage 5 der Endlosen Tiefe
Ingen bund. Hm. Så faldt min tro i det mindste ikke på noget hårdt.|Kein Grund. Hm. Dann ist mein Glaube wenigstens nicht auf etwas Hartes gefallen.
Den tørstige bøn|Das durstige Gebet
Munkene fastede, før de gik i kamp. Gå gennem en hel etage uden at drikke en eliksir.|Die Mönche fasteten, bevor sie in den Kampf zogen. Geh durch eine ganze Etage, ohne einen Trank zu trinken.
Klar en etage uden eliksir|Schaffe eine Etage ohne Trank
Så er du stærkere end abbeden. Han havde altid en flaske i ærmet.|Dann bist du stärker als der Abt. Der hatte immer eine Flasche im Ärmel.
Rosenkranse|Rosenkränze
Kultisterne var mine brødre for en uge siden. Bring mig deres rosenkranse. Seks er nok. Jeg kan navnene.|Die Kultisten waren vor einer Woche noch meine Brüder. Bring mir ihre Rosenkränze. Sechs genügen. Ich kenne die Namen.
Tag rosenkranse fra kultister|Nimm Kultisten ihre Rosenkränze ab
Anders. Mathis. Den lille Povl. Tak.|Anders. Mathis. Der kleine Povl. Danke.
Den sidste salme|Der letzte Choral
Salmebogen blev revet i tre på Vandfaldsbroen. Uden den husker jeg kun omkvædet.|Das Gesangbuch wurde auf der Wasserfallbrücke in drei Teile gerissen. Ohne es kenne ich nur den Refrain.
Side af salmen|Seite des Chorals
Find siderne fra salmebogen|Finde die Seiten des Gesangbuchs
Åh. Det er ikke en salme. Det er en advarsel.|Oh. Das ist kein Choral. Das ist eine Warnung.
Kætteren|Der Ketzer
Broder Ulv sagde, at klokken var ond. Vi smed ham ud. Nu går han rundt i Vandfaldsbroens skygger. Stands ham, hvis du må.|Bruder Ulv sagte, die Glocke sei böse. Wir haben ihn hinausgeworfen. Jetzt streift er im Schatten der Wasserfallbrücke umher. Halte ihn auf, wenn du musst.
Bær dem hjem|Bring sie heim
Der ligger fem brødre i Klagegangen, som ingen har begravet. Læg en hånd på dem, så er de ikke glemt.|Im Klagegang liegen fünf Brüder, die niemand begraben hat. Leg ihnen eine Hand auf, dann sind sie nicht vergessen.
En glemt broder|Ein vergessener Bruder
Læg en hånd på de glemte brødre|Leg den vergessenen Brüdern eine Hand auf
Fem mere. Snart er jeg den eneste, der mangler.|Fünf mehr. Bald fehle nur noch ich.
Første jagt|Erste Jagd
Du ligner en, der kan holde på en klinge. Fæld tredive af dem, så lærer jeg dit navn.|Du siehst aus, als könntest du eine Klinge halten. Erlege dreißig von ihnen, dann lerne ich deinen Namen.
Fæld fjender|Besiege Feinde
Tredive. Jeg hedder Tove.|Dreißig. Ich heiße Tove.
Gravvogteren Grum|Grabwächter Grum
Der går en gravvogter på Vandfaldsbroen med et navn. Dem med navne er værst. Han hedder Grum.|Auf der Wasserfallbrücke geht ein Grabwächter mit einem Namen um. Die mit Namen sind die schlimmsten. Er heißt Grum.
Så blev broen lidt bredere.|Jetzt ist die Brücke etwas breiter.
Krumme buer|Krumme Bögen
Gravskytter bruger sener af gud ved hvad. De holder bedre end mine. Fem af dem.|Grabschützen nehmen Sehnen aus Gott weiß was. Die halten besser als meine. Fünf Stück.
Tag buesener fra gravskytter|Nimm Grabschützen Bogensehnen ab
De lugter. De virker.|Sie stinken. Sie taugen was.
Nogle af dem lyser. Dybet har valgt dem. Fæld otte af de lysende.|Manche von ihnen leuchten. Die Tiefe hat sie erwählt. Erlege acht der Leuchtenden.
Fæld lysende fjender|Besiege leuchtende Feinde
Otte. Dybet må finde nogle nye.|Acht. Die Tiefe muss sich neue suchen.
Moder Glød|Mutter Glut
Hver edderkop har en mor. Hun bor på Slaggebroerne, og hun er større end mit telt.|Jede Spinne hat eine Mutter. Sie wohnt auf den Schlackebrücken, und sie ist größer als mein Zelt.
Større end teltet, ikke? Ingen tror mig nogensinde.|Größer als das Zelt, oder? Mir glaubt ja nie einer.
Den, der ikke brænder|Was nicht brennt
I Lænkeværket går en golem, som selv lavaen er bange for. Kald ham Slukkeren.|Im Kettenwerk geht ein Golem um, vor dem sich sogar die Lava fürchtet. Nenn ihn den Löscher.
Slukkeren|Der Löscher
Den er kold nu. Altså helt kold.|Jetzt ist er kalt. Also richtig kalt.
Dybets jæger|Jäger der Tiefe
Gå ned i Det endeløse dyb, og fæld femten af de lysende dernede. Så har jeg ikke mere at lære dig.|Geh hinab in die Endlose Tiefe und erlege dort fünfzehn der Leuchtenden. Dann habe ich dir nichts mehr beizubringen.
Fæld lysende fjender i Dybet|Besiege leuchtende Feinde in der Tiefe
Tag den her. Den var min, dengang jeg var den bedste.|Nimm das. Es war meins, als ich noch die Beste war.
Uden en skramme|Ohne einen Kratzer
En rigtig jæger bliver ikke ramt. Fæld tyve uden at tage skade.|Echte Jäger werden nicht getroffen. Erlege zwanzig, ohne Schaden zu nehmen.
Fæld fjender i træk uden at blive ramt|Besiege Feinde in Folge, ohne getroffen zu werden
Tyve. Og ikke en plet på dig. Det er næsten uhøfligt.|Zwanzig. Und kein Fleck an dir. Fast schon unhöflich.
Fuld opsætning|Volle Ausrüstung
En kæde er kun så god som det led, du glemte. Hav noget på alle otte pladser, og kom tilbage.|Eine Kette ist nur so gut wie das Glied, das du vergessen hast. Trag etwas auf allen acht Plätzen und komm wieder.
Hav udstyr på alle pladser|Trag Ausrüstung auf allen Plätzen
Nu ligner du en, der har tænkt sig at komme hjem igen.|Jetzt siehst du aus, als wolltest du wieder heimkommen.
Alterets pris|Der Preis des Altars
De gamle altre giver kraft, men ingen har skrevet ned, hvad de tager. Rør ved fire, og sig, hvordan du har det.|Die alten Altäre geben Kraft, aber niemand hat aufgeschrieben, was sie nehmen. Berühre vier und sag mir, wie es dir geht.
Rør ved altre|Berühre Altäre
Du ser ud, som du plejer. Det skriver jeg ned.|Du siehst aus wie immer. Das schreibe ich auf.
et evnepoint|ein Fertigkeitspunkt
dit våben er forstærket|deine Waffe ist verstärkt
Historien er slut, men dybet er ikke.|Die Geschichte ist zu Ende, die Tiefe nicht.
Nok! Jeg sagde det til dem. Klokken var forkert. De smed mig i vandet for det.|Genug! Ich habe es ihnen gesagt. Die Glocke war falsch. Dafür haben sie mich ins Wasser geworfen.
Morvar ved det nu. Lad mig gå, så hjælper jeg dig, når du står foran ham.|Morvar weiß es jetzt. Lass mich gehen, dann helfe ich dir, wenn du vor ihm stehst.
Morvar fik det at vide til sidst. Lad mig gå. Der er ikke flere at advare.|Morvar hat es am Ende erfahren. Lass mich gehen. Es gibt niemanden mehr zu warnen.
Lad ham gå|Ihn gehen lassen
Ulv var altid den eneste, der stillede spørgsmål. Måske skulle vi have svaret.|Ulv war immer der Einzige, der Fragen stellte. Vielleicht hätten wir antworten sollen.
Afslut det|Es beenden
Bliv ved lyden, til den er færdig|Bleib beim Klang, bis er verstummt
Ulv kommer dig til hjælp|Ulv kommt dir zu Hilfe
"Jeg skylder dig en."|„Ich schulde dir was.“
Du gik for langt væk. Prøv igen, når du vil|Du warst zu weit weg. Versuch es noch einmal, wann du willst
Forbandelsen er brudt|Der Fluch ist gebrochen
Kisten var forbandet|Die Truhe war verflucht
Overlev, så er den din|Überlebe, dann gehört sie dir
Ikke endnu! De er her stadig!|Noch nicht! Sie sind noch hier!
De ville give mig til dybet. Jeg har kun det her at give dig.|Sie wollten mich der Tiefe geben. Ich habe nur das hier für dich.
Jeg hørte klokken svare nede fra. Sig til Edda, at hun har ret.|Ich hörte die Glocke von unten antworten. Sag Edda, dass sie recht hat.
Tak. Jeg finder selv vejen op.|Danke. Ich finde selbst hinauf.
Den tog min arm og min kammerat. Har du en eliksir? Jeg kan ikke betale. Ikke i dag.|Es nahm mir den Arm und meinen Kameraden. Hast du einen Trank? Ich kann nicht zahlen. Nicht heute.
Det glemmer jeg ikke. Måske ses vi igen.|Das vergesse ich dir nicht. Vielleicht sehen wir uns wieder.
Folk tror, jeg savner at se. Jeg savner at høre klokken.|Die Leute denken, mir fehlt das Sehen. Mir fehlt der Klang der Glocke.
Når du går ned, så tæl trinene. Når du går op, så lad være.|Wenn du hinabgehst, zähl die Stufen. Wenn du hinaufgehst, lass es.
Dybet er ikke ondt. Det er sultent. Det er noget andet.|Die Tiefe ist nicht böse. Sie ist hungrig. Das ist etwas anderes.
Der er stille i nat. Det plejede at være et godt tegn.|Heute Nacht ist es still. Das war früher ein gutes Zeichen.
Jeg jager ikke for sjov. Jeg jager, fordi jeg er god til det.|Ich jage nicht zum Spaß. Ich jage, weil ich es kann.
Rul altid mod siden. Aldrig bagud. Bagud er der altid en til.|Roll dich immer zur Seite. Nie nach hinten. Hinter dir ist immer noch einer.
Rødt på gulvet betyder flyt dig. Det er hele undervisningen.|Rot am Boden heißt: Beweg dich. Das ist der ganze Unterricht.
Jeg ringer stadig med hånden i søvne.|Im Schlaf läutet meine Hand noch immer.
Vi var fyrre brødre. Nu er jeg en god samling.|Wir waren vierzig Brüder. Jetzt bin ich eine kleine Versammlung.
Morvar lærte mig at læse. Det gør det sværere.|Morvar hat mir das Lesen beigebracht. Das macht es schwerer.
Priserne er høje, fordi kunderne dør. Det er ikke personligt.|Die Preise sind hoch, weil die Kunden sterben. Ist nicht persönlich gemeint.
Slå hårdt, og passer du på klingen, passer den på dig.|Schlag hart zu, und wenn du auf die Klinge achtest, achtet sie auf dich.
Du fandt den. Må jeg få den?|Du hast sie gefunden. Darf ich sie haben?
dit eget valg|deine eigene Wahl
Tag opgaven|Quest annehmen
Ny opgave|Neue Quest
En soldat med én arm var her. Han sagde ikke dit navn, men han efterlod den her til dig.|Ein Soldat mit nur einem Arm war hier. Deinen Namen nannte er nicht, aber er hat dir das hier dagelassen.
Ja?|Ja?
Køb og sælg|Kaufen und verkaufen
Brug essen|Die Esse benutzen
Farvel|Leb wohl
ædelsten|Edelstein
en ædelsten|ein Edelstein
et bedre våben|eine bessere Waffe
Du har ingen opgaver lige nu. Folk med et udråbstegn i lejren har brug for hjælp.|Du hast gerade keine Quests. Leute mit einem Ausrufezeichen im Lager brauchen Hilfe.
Lysporten til lejren|Lichttor zum Lager
Ned til næste etage|Hinab zur nächsten Etage
Du er på benene igen|Du bist wieder auf den Beinen
Spillet kunne ikke starte 3D-grafikken på denne enhed.|Das Spiel konnte die 3D-Grafik auf diesem Gerät nicht starten.
Dansk|Dansk
English|English
Etage|Etage
Niveau|Stufe
Lejren, {0}|Das Lager, {0}
{0} ({1} af {2})|{0} ({1} von {2})
Find {0} steder: {1}|Finde {0} Orte: {1}
Find {0}|Finde {0a}
Skaf {0} fra {1}|Hole {0} von {1}
Rør ved {0}, og hold stand|Berühre und halte stand: {0}
Klaret: {0}|Geschafft: {0}
Belønning: {0}|Belohnung: {0}
Belønning: {0}.|Belohnung: {0}.
Sted: {0}. Belønning: {1}.|Ort: {0}. Belohnung: {1}.
{0} er varm og tungere, end den ser ud. {1} venter på den i lejren.|{0}: warm und schwerer, als man denkt. {1} wartet im Lager darauf.
{0} er fundet|Gefunden: {0}
{0}: {1} af {2}|{0}: {1} von {2}
{0}: {1}|{0}: {1}
{0}: {1}.|{0}: {1}.
{0} eliksirer|{0} Tränke
Du har reddet {0} fange|Du hast {0} Gefangenen gerettet
Du har reddet {0} fanger|Du hast {0} Gefangene gerettet
{0} af {1} kapitler|{0} von {1} Kapiteln
Akt {0}, kapitel {1}, {2}|Akt {0}, Kapitel {1}, {2}
Du klarede|Geschafft
Dit valg|Deine Wahl
Hjulpet|Geholfen
Dem, du har hjulpet|Wem du geholfen hast
{0} mangler endnu|{0} fehlen noch
Når du har klaret en sideopgave, står den, du hjalp, her.|Wenn du eine Nebenquest schaffst, erscheint hier, wem du geholfen hast.
Historien|Die Geschichte
Sideopgaver|Nebenquests
Tal med {0} i lejren|Sprich im Lager mit {0d}
Tal med {0}|Sprich mit {0d}
{0} af {1} klaret|{0} von {1} geschafft
{0} af {1} klaret. {2} venter i lejren|{0} von {1} geschafft. {2} warten im Lager
Hold stand i {0}|Halte stand: {0}
Gå ud ad porten, eller tag vejstenen. Målet er {0}|Geh durchs Tor oder nimm den Wegstein. Das Ziel: {0}
Følg vejen mod {0}|Folge dem Weg zu {0d}
Gå ind i {0}|Betritt {0a}
Find lysporten til {0}|Finde das Lichttor zu {0d}
Det skal ske på {0}|Der Ort: {0}
Ældgammel {0}|{0} der Urzeit
Gå ned til {0}|Geh hinab zu {0d}
Prøve {0}|Prüfung {0}
Hold stand i {0} sekunder|Halte {0} Sekunden lang stand
Tal med {0} her i lejren|Sprich mit {0d} hier im Lager
{0} sekunder|{0} Sekunden
{0} % af din skade.|{0} % deines Schadens.
{0} % af din skade flere gange i sekundet.|{0} % deines Schadens mehrmals pro Sekunde.
eliksirer|Tränke
erfaring|Erfahrung
Det endeløse dyb {0}|Endlose Tiefe {0}
Dybet tog {0} guld. Dit udstyr og dit niveau beholder du.|Die Tiefe nahm dir {0} Gold. Ausrüstung und Stufe behältst du.
Længste rus|Längster Rausch
Tilbage til lejren|Zurück ins Lager
KRIT!|KRIT!
KRIT|KRIT
Brydende bølge|Brechende Welle
Stødet fortsætter som en bølge gennem jorden og lammer alt på en lang linje.|Der Stoß läuft als Welle durch den Boden weiter und betäubt alles auf einer langen Linie.
Kastet skjold|Geworfener Schild
Skjoldet flyver ud, springer mellem op til fem fjender og kommer tilbage til dig.|Der Schild fliegt los, springt zwischen bis zu fünf Feinden hin und her und kehrt zu dir zurück.
Flammespor|Flammenspur
Du efterlader et spor af ild, som fjenderne må gå igennem.|Du hinterlässt eine Feuerspur, durch die die Feinde gehen müssen.
Tre stormløb|Drei Sturmläufe
Du kan storme tre gange lige efter hinanden. De to sidste er gratis.|Du kannst dreimal hintereinander anstürmen. Die letzten beiden sind kostenlos.
Efterskælv|Nachbeben
Jorden ryster tre gange mere på det samme sted.|Die Erde bebt noch dreimal an derselben Stelle.
Revnen|Der Riss
Slaget åbner en lang, brændende revne foran dig.|Der Schlag öffnet einen langen, brennenden Riss vor dir.
Viet jord|Geweihter Boden
Ilden bliver på stedet, fylder mere og heler dig, så længe du står i den. Den er længere om at blive klar igen.|Das Feuer bleibt an Ort und Stelle, breitet sich aus und heilt dich, solange du darin stehst. Es dauert länger, bis es wieder bereit ist.
Tre sole|Drei Sonnen
Tre kugler af ild kredser om dig og brænder alt, de rører.|Drei Feuerkugeln umkreisen dich und verbrennen alles, was sie berühren.
Skrækråb|Schreckensschrei
Fjenderne omkring dig stivner i to sekunder, og du heles for hver af dem.|Die Feinde um dich herum erstarren zwei Sekunden lang, und jeder von ihnen heilt dich.
De gamle riddere|Die alten Ritter
To riddere af lys rejser sig og kæmper ved din side, så længe råbet varer.|Zwei Ritter aus Licht erheben sich und kämpfen an deiner Seite, solange der Schrei anhält.
Dommens søjle|Säule des Gerichts
Én kæmpe søjle, der bliver ved med at brænde i fire sekunder.|Eine riesige Säule, die vier Sekunden lang weiterbrennt.
Lyskors|Lichtkreuz
Søjlerne marcherer ud fra dig i fire retninger.|Die Säulen marschieren in vier Richtungen von dir weg.
Splintret kugle|Splitterkugel
Kuglen springer i fem mindre kugler, når den rammer.|Die Kugel zerspringt beim Aufprall in fünf kleinere.
Den lille sol|Die kleine Sonne
En stor, langsom sol ruller fremad og brænder alt omkring sig.|Eine große, langsame Sonne rollt voran und verbrennt alles um sich herum.
Tre sten|Drei Steine
Tre mindre meteorer falder efter hinanden.|Drei kleinere Meteore fallen nacheinander.
Krater|Krater
Stenen efterlader et krater af lava, der brænder i fem sekunder.|Der Stein hinterlässt einen Lavakrater, der fünf Sekunden lang brennt.
Stormens herre|Herr des Sturms
Ilden falder omkring dig og følger med, hvor du går.|Das Feuer fällt um dich herum und folgt dir, wohin du gehst.
Askens øje|Auge der Asche
Al ilden falder på ét sted og trækker fjenderne ind.|Das ganze Feuer fällt auf eine Stelle und zieht die Feinde an.
Dybfrost|Tiefer Frost
Istapper|Eiszapfen
Tolv istapper skyder ud fra dig og går gennem fjender.|Zwölf Eiszapfen schießen aus dir hervor und durchdringen Feinde.
Kuglelyn|Kugelblitz
En kugle af lyn driver langsomt fremad og rammer alt, den kommer nær.|Eine Kugel aus Blitzen schwebt langsam voran und trifft alles, was ihr nahe kommt.
Voksende lyn|Wachsender Blitz
Lynet springer dobbelt så langt og slår hårdere for hvert hop.|Der Blitz springt doppelt so weit und trifft mit jedem Sprung härter.
Isfængsel|Eisgefängnis
Fjenderne fryser fast fra start, og isen sprænges, når den slipper.|Die Feinde frieren sofort fest, und das Eis zerspringt, wenn es sie loslässt.
Snestorm|Schneesturm
Kulden følger med dig i otte sekunder.|Die Kälte folgt dir acht Sekunden lang.
Knoglekæmpe|Knochenriese
Ét kæmpe skelet i stedet for flere små. Det slår i jorden og tåler meget.|Ein riesiges Skelett statt mehrerer kleiner. Es schlägt auf den Boden und hält viel aus.
Skeletskytter|Skelettschützen
Skeletterne skyder på afstand og bliver tæt på dig.|Die Skelette schießen aus der Ferne und bleiben nah bei dir.
Skjoldstødet slår tre gange, og hvert slag når længere.|Der Schildstoß trifft dreimal, und jeder Stoß reicht weiter.
Stormløbet ender i et brag, der vælter alle.|Der Sturmlauf endet in einem Knall, der alle umwirft.
Gravhammeren kalder fem lyssøjler ned over fjenderne.|Der Grabhammer ruft fünf Lichtsäulen auf die Feinde herab.
Fjender, der dør i din hellige ild, eksploderer.|Feinde, die in deinem heiligen Feuer sterben, explodieren.
Krigsråbet gør dine andre evner klar igen med det samme.|Der Kriegsschrei macht deine anderen Fertigkeiten sofort wieder bereit.
Hver lyssøjle, der rammer, heler dig og giver mana.|Jede Lichtsäule, die trifft, heilt dich und gibt Mana.
Hver tredje ildkugle er kæmpestor.|Jeder dritte Feuerball ist riesig.
Meteoren får følge af fire små.|Dem Meteor folgen vier kleine.
Mens askestormen raser, koster dine evner ingen mana.|Solange der Aschensturm tobt, kosten deine Fertigkeiten kein Mana.
Fjender, der dør af din isnova, springer i en ny isnova.|Feinde, die durch deine Eisnova sterben, zerspringen in einer neuen Eisnova.
Kædelynet slår to gange og giver mana for hver, det rammer.|Der Kettenblitz schlägt zweimal zu und gibt Mana für jeden getroffenen Feind.
Fjender i isgraven tager 40 % mere skade af alt.|Feinde im Eisgrab erleiden durch alles 40 % mehr Schaden.
Dine skeletter eksploderer, når de falder, og rejser sig én gang mere.|Deine Skelette explodieren, wenn sie fallen, und stehen noch einmal auf.
Den tredje hånd|Die dritte Hand
Stormens hove|Hufe des Sturms
Klokkerens hammer|Hammer des Glöckners
Ligbålets glød|Glut des Scheiterhaufens
Råbets maske|Maske des Schreis
Søjlebærerens kåbe|Robe des Säulenträgers
Tre brændte fingre|Drei verbrannte Finger
Faldet stjernesten|Gefallener Sternenstein
Kåben af aske|Robe aus Asche
Vinterskridt|Winterschritt
Fanget torden|Gefangener Donner
Isdronningens krone|Krone der Eiskönigin
Knoglekongens scepter|Zepter des Knochenkönigs
Hvert tiende slag sender en trykbølge ud omkring dig.|Jeder zehnte Schlag sendet eine Druckwelle um dich herum aus.
Dine evner koster liv i stedet for mana, og du slår 20 % hårdere.|Deine Fertigkeiten kosten Leben statt Mana, und du schlägst 20 % härter zu.
Står du stille et øjeblik, får du et skjold, der tager det næste slag.|Stehst du einen Moment still, erhältst du einen Schild, der den nächsten Schlag abfängt.
Du slår 30 % hårdere mod udvalgte fjender og bosser.|Du schlägst 30 % härter gegen auserwählte Feinde und Bosse zu.
Jo færre fjender omkring dig, jo hårdere slår du. Op til 40 % mod en enkelt.|Je weniger Feinde um dich herum, desto härter schlägst du zu. Bis zu 40 % gegen einen einzelnen.
Krukker, kasser og tønder eksploderer, når de går i stykker.|Krüge, Kisten und Fässer explodieren, wenn sie zerbrechen.
Fjender tæt på dig brænder.|Feinde in deiner Nähe brennen.
Når du parerer, går alle fjender i stå et øjeblik.|Wenn du parierst, erstarren alle Feinde einen Moment lang.
Din ultimative evne fyldes 60 % hurtigere.|Deine ultimative Fertigkeit lädt sich 60 % schneller auf.
Under halvt liv heler hvert drab dig.|Unter halbem Leben heilt dich jede Tötung.
Når du ruller, flyver der tre dolke mod de nærmeste fjender.|Wenn du rollst, fliegen drei Dolche auf die nächsten Feinde.
Når du parerer, slår en lyssøjle ned på fjenden.|Wenn du parierst, schlägt eine Lichtsäule auf den Feind nieder.
Hver femte evne er gratis og slår dobbelt så hårdt.|Jede fünfte Fertigkeit ist kostenlos und schlägt doppelt so hart zu.
Bosser og kister giver altid jernstøv, og alt guld tæller 25 % mere.|Bosse und Truhen geben immer Eisenstaub, und alles Gold zählt 25 % mehr.
Den ellevte klang|Der elfte Klang
Blodpagten|Der Blutpakt
Den stilles krone|Krone der Stille
Jægerens hjørnetand|Reißzahn des Jägers
Den sidste mands greb|Griff des letzten Mannes
Gravrøverens støvler|Stiefel des Grabräubers
Fakkelbærerens dragt|Gewand des Fackelträgers
Det stoppede ur|Die stehengebliebene Uhr
Utålmodighed|Ungeduld
Vægterens blik|Blick des Wächters
Nattens dansers|Nachttänzer
Den sidste portvagts|Letzter Torwächter
Askens døtres|Töchter der Asche
Smedeslægtens|Schmiedeerbe
Runen {0}|Rune: {0}
Is|Eis
Jern|Eisen
Vind|Wind
Torden|Donner
Blod|Blut
Nat|Nacht
Sol|Sonne
Sjæl|Seele
Smedens vrede|Zorn des Schmieds
Stormkald|Sturmruf
Natterov|Nachtraub
Himlens dom|Urteil des Himmels
Det sidste ord|Das letzte Wort
Vinterens mur|Mauer des Winters
Kødets ed|Eid des Fleisches
Skyggegang|Schattengang
Daggry|Tagesanbruch
Dæmonens blik|Blick des Dämons
Rasende kald|Rasender Ruf
Klart hoved|Klarer Kopf
Forstærk|Verstärken
Runer|Runen
Kræfter|Kräfte
Smed nyt|Neu schmieden
{0} for {1} guld og {2} jernstøv|{0} für {1} Gold und {2} Eisenstaub
{0} jernstøv|{0} Eisenstaub
+{0} jernstøv|+{0} Eisenstaub
+{0} guld, +{1} jernstøv|+{0} Gold, +{1} Eisenstaub
Indgraveret|Eingraviert
Indgår i runeordene {0}|Gehört zu den Runenwörtern {0}
Kan blive bedre fra niveau {0}|Kann ab Stufe {0} weiter verbessert werden
Forstærk til +{0} for {1} guld|Für {1} Gold auf +{0} verstärken
Forstærk til +{0} for {1} guld og {2} jernstøv|Für {1} Gold und {2} Eisenstaub auf +{0} verstärken
Tag stenene ud for {0} guld|Steine für {0} Gold herausnehmen
Hver forstærkning gør alle tal på tingen 10 % bedre. Fra +{0} koster det også jernstøv.|Jede Verstärkung verbessert alle Werte des Gegenstands um 10 %. Ab +{0} kostet sie auch Eisenstaub.
Runeordet sidder i dit udstyr.|Das Runenwort steckt in deiner Ausrüstung.
Du har ikke noget på som {0}.|Du hast nichts angelegt: {0}.
Dit {0} skal have to huller. Brok kan bore dem.|Zwei Sockel nötig: {0}. Brok kann sie bohren.
Du mangler en rune. De falder fra udvalgte fjender, bosser og kister.|Dir fehlt eine Rune. Du bekommst sie von auserwählten Feinden, Bossen und aus Truhen.
Hullerne er optaget. Lad Brok tage stenene ud først.|Die Sockel sind belegt. Lass Brok zuerst die Steine herausnehmen.
Smelt 3 {0} til en sjældnere rune for {1} guld|3 {0} für {1} Gold zu einer selteneren Rune verschmelzen
Runeord til {0}|Runenwort für: {0}
Runeord|Runenwort
Sættes i {0}|Passt in: {0}
Sæt runerne i|Runen einsetzen
Skriv kraften i bogen for {0} guld|Kraft für {0} Gold ins Buch schreiben
Den kraft står allerede i din bog.|Diese Kraft steht schon in deinem Buch.
Tingen går til grunde, men kraften er din for altid.|Der Gegenstand geht dabei verloren, aber die Kraft gehört dir für immer.
Vælg det udstyr, kraften skal ind i. Det skal være sjældent eller bedre.|Wähle die Ausrüstung für die Kraft. Sie muss selten oder besser sein.
Erstatter: {0}|Ersetzt: {0}
Indgraver for {0} guld og {1} jernstøv|Für {0} Gold und {1} Eisenstaub eingravieren
Tag en legendarisk ting fra tasken og lad Brok skrive dens kraft i din bog. Bagefter kan kraften indgraveres i andet udstyr, så tit du vil.|Nimm einen legendären Gegenstand aus der Tasche und lass Brok seine Kraft in dein Buch schreiben. Danach kannst du sie beliebig oft in andere Ausrüstung eingravieren.
Legendariske ting i tasken|Legendäre Gegenstände in der Tasche
Du har ingen lige nu.|Du hast gerade keine.
Din bog, {0} af {1} kræfter|Dein Buch, {0} von {1} Kräften
Hvad skal Brok lave?|Was soll Brok schmieden?
Eller en del til et sæt|Oder ein Teil eines Sets
{0} af 4 på|{0} von 4 angelegt
Du får helst en del, du ikke har i forvejen.|Du bekommst am ehesten ein Teil, das du noch nicht hast.
Smed en del for {0} guld og {1} jernstøv|Ein Teil für {0} Gold und {1} Eisenstaub schmieden
Smed den for {0} guld og {1} jernstøv|Für {0} Gold und {1} Eisenstaub schmieden
Du skal være niveau {0}.|Du musst Stufe {0} sein.
Tasken er fuld.|Die Tasche ist voll.
Altid sjælden eller bedre og et niveau over dig selv. En gang imellem bliver det en legendarisk ting.|Immer selten oder besser und eine Stufe über dir. Ab und zu wird es ein legendärer Gegenstand.
Jernstøv får du, når du sælger udstyr, du ikke skal bruge.|Eisenstaub bekommst du, wenn du Ausrüstung verkaufst, die du nicht brauchst.
Trukket ind|Herangezogen
Anfører fældet|Anführer besiegt
Knogletand|Knochenzahn
Stenhjerte|Steinherz
Ravneklo|Rabenklaue
Asketunge|Aschenzunge
Blodskæg|Blutbart
Nattesang|Nachtlied
Kædebryder|Kettenbrecher
Gravøje|Grabauge
Ormebid|Wurmbiss
Frostånd|Frostatem
Lysslukker|Lichtlöscher
Klokkedøv|Glockentaub
Halvhoved|Halbkopf
Sjælebid|Seelenbiss
Jernlunge|Eisenlunge
Tusindsår|Tausendwund
Mosefod|Moorfuß
Tågegænger|Nebelgänger
Benknuser|Knochenbrecher
Sidstebørn|Letztgeboren
Revne|Riss
Vogterens kammer|Kammer des Wächters
Stenregn|Steinschlag
Loftet falder ned, og stenene rammer alle|Die Decke stürzt ein, und die Steine treffen alle
Manakilde|Manaquelle
Dine evner er hurtigere klar, og mana vender hurtigt tilbage|Deine Fertigkeiten sind schneller bereit, und Mana kehrt rasch zurück
Skattejagt|Schatzjagd
Tyve med fyldte poser løber rundt et sted herinde|Irgendwo hier laufen Diebe mit vollen Säcken herum
Revnesten, trin {0}|Risstein, Rang {0}
Trin {0}|Rang {0}
Revnen lukker sig|Der Riss schließt sich
Revnen lukker sig: {0}|Der Riss schließt sich: {0}
Så hurtigt, at du springer {0} trin op|So schnell, dass du {0} Ränge überspringst
Næste trin er åbent|Der nächste Rang ist offen
Lukket på {0}|Geschlossen in {0}
{0} · Fæld vogteren|{0} · Besiege den Wächter
{0} · Find vejen ned|{0} · Finde den Weg hinab
Fæld vogteren|Besiege den Wächter
Find vejen ned|Finde den Weg hinab
Tilbage til {0}|Zurück: {0}
Tre revner|Drei Risse
Der er kommet revner i landet. Bag dem ligger der steder, som ikke var der i går. I hver af dem står der en vogter. Fæld tre, og se, om det stopper.|Im Land sind Risse entstanden. Dahinter liegen Orte, die es gestern nicht gab. In jedem steht ein Wächter. Besiege drei und sieh, ob es aufhört.
Fæld vogterne i tre revner|Besiege die Wächter in drei Rissen
Det stoppede ikke. Men du kom hjem med noget, der skinner. Det er også en slags svar.|Es hat nicht aufgehört. Aber du kamst mit etwas Glänzendem heim. Auch das ist eine Art Antwort.
Revner|Risse
Et nyt sted hver gang. Fæld vogteren hurtigt, så springer du flere trin.|Jedes Mal ein neuer Ort. Besiege den Wächter schnell, dann überspringst du mehrere Ränge.
Trin {0}, niveau {1}|Rang {0}, Stufe {1}
Højeste trin: {0}, på {1}|Höchster Rang: {0}, in {1}
Slå til tønder, der gløder. De ruller mod fjenden og springer i luften|Schlag auf glühende Fässer. Sie rollen auf den Feind zu und explodieren
Revnede søjler og mure vælter ned over fjenderne, når du slår til dem|Rissige Säulen und Mauern stürzen auf die Feinde, wenn du auf sie einschlägst
Den blå bro falder, når du er kommet over og fjenderne følger efter|Die blaue Brücke stürzt ein, sobald du drüben bist und Feinde dir folgen
Fælder rammer alle. Lok fjenderne ind i dem|Fallen treffen alle. Locke die Feinde hinein
Tunge slag kan skubbe fjender ud over kanten|Schwere Schläge können Feinde über die Kante stoßen
Glødende ting|Glühende Dinge
Tønder, revnede søjler og mure kan bruges mod fjenderne|Fässer, rissige Säulen und Mauern lassen sich gegen die Feinde einsetzen
Kanten|Die Kante
Tunge slag sender fjender i dybet|Schwere Schläge schicken Feinde in die Tiefe
Faldt i dybet|In die Tiefe gestürzt
Ud over kanten|Über die Kante
Greb fat|Festgehalten
Du fandt et skjult rum|Du hast einen verborgenen Raum gefunden
Munkenes gemme|Versteck der Mönche
Det tilmurede kapel|Die zugemauerte Kapelle
Smedens kammer|Kammer des Schmieds
Den tavse celle|Die stumme Zelle
Relikviekammeret|Reliquienkammer
Kong Halds skatkiste|König Halds Schatztruhe
Mindebog|Buch der Erinnerung
Gådestenen|Rätselstein
Gåden er løst|Rätsel gelöst
Stenen åbner sig|Der Stein öffnet sich
Forkert rækkefølge|Falsche Reihenfolge
Stenen kalder på nogen|Der Stein ruft jemanden herbei
Skattekort|Schatzkarte
Et kryds på Gravmarken|Ein Kreuz auf den Grabfeldern
Krydset er her|Das Kreuz ist hier
Bliv stående på det for at grave|Bleib darauf stehen, um zu graben
Skatten er din|Der Schatz gehört dir
Du har et kort mere til dette sted|Du hast noch eine Karte für diesen Ort
Nogen ville også have den|Jemand anderes wollte ihn auch
Et sjældent væsen|Ein seltenes Wesen
Hemmeligheder|Geheimnisse
Skjulte rum|Verborgene Räume
Gåder|Rätsel
Skatte|Schätze
Sjældne væsner|Seltene Wesen
Et kryds på Den døde skov|Ein Kreuz im Toten Wald
Et kryds på Slaggemarken|Ein Kreuz auf den Schlackefeldern
Rod|Wurzel
Smeden tændte sin esse, til skoven var væk. Så kom røgen, sort som nat. Til sidst lå jernet koldt.|Der Schmied heizte seine Esse, bis der Wald fort war. Dann kam der Rauch, schwarz wie die Nacht. Am Ende lag das Eisen kalt.
Natten kom først. Et bål holdt den ude, til frosten slukkede det. Kun det, der gror, sov videre.|Zuerst kam die Nacht. Ein Feuer hielt sie fern, bis der Frost es löschte. Nur was wächst, schlief weiter.
Det grønne brød stenen. Vinteren fyldte sprækken. Flammen åbnede den, og mørket slap ud.|Das Grün brach den Stein. Der Winter füllte den Spalt. Die Flamme öffnete ihn, und das Dunkel entkam.
Alt var frosset. Så faldt mørket. I mørket groede det, og solen brændte det af.|Alles war gefroren. Dann fiel das Dunkel. Im Dunkeln wuchs es, und die Sonne brannte es fort.
Mørket under et træ, træet under sneen, sneen over gløderne.|Das Dunkel unter einem Baum, der Baum unter dem Schnee, der Schnee über der Glut.
Ilden døde i sneen. Rødderne drak vandet, og så faldt natten.|Das Feuer starb im Schnee. Die Wurzeln tranken das Wasser, und dann fiel die Nacht.
Først vinter, så forår, så sommerens hede, så lange nætter.|Erst Winter, dann Frühling, dann die Hitze des Sommers, dann lange Nächte.
Et frø i jorden. Et lyn i træet. En skygge af aske. En tavs frost.|Ein Samen in der Erde. Ein Blitz im Baum. Ein Schatten aus Asche. Ein stummer Frost.
Ridset i væggen: "Abbeden gik ned med knebelen. Han kom op uden skygge."|In die Wand geritzt: „Der Abt ging mit dem Klöppel hinab. Er kam ohne Schatten herauf.“
Ridset i væggen: "Vi murede os inde. Den kan ikke låne en mund, der er lukket."|In die Wand geritzt: „Wir haben uns eingemauert. Einen geschlossenen Mund kann sie sich nicht leihen.“
Ridset i væggen: "Tæl slagene. Når der er tretten, er det ikke klokken, der ringer."|In die Wand geritzt: „Zähl die Schläge. Sind es dreizehn, dann ist es nicht die Glocke, die läutet.“
Ridset i væggen: "Brok smedede døren. Han bad os om ikke at sige, hvad den skulle holde ude."|In die Wand geritzt: „Brok hat die Tür geschmiedet. Er bat uns, nicht zu sagen, was sie draußen halten soll.“
Ridset i væggen: "Den lærte min mors stemme på én nat. Jeg svarede. Undskyld."|In die Wand geritzt: „Sie lernte die Stimme meiner Mutter in einer Nacht. Ich habe geantwortet. Verzeiht.“
Ridset i væggen: "Kong Hald betalte for tavshed. Han fik den."|In die Wand geritzt: „König Hald bezahlte für Schweigen. Er bekam es.“
Ridset i væggen: "Syv dybder. Vi talte kun til fem, før rebet slap op."|In die Wand geritzt: „Sieben Tiefen. Wir zählten nur bis fünf, dann war das Seil zu Ende.“
Ridset i væggen: "Hvis du læser det her, så grav aldrig ved det sorte kryds om natten."|In die Wand geritzt: „Wenn du das liest, grabe niemals nachts am schwarzen Kreuz.“
Guldkongen|Der Goldkönig
Den hvide jæger|Der weiße Jäger
Slaggehjertet|Schlackeherz
Den trettende munk|Der dreizehnte Mönch
Klokkestøberen|Der Glockengießer
Den ældste af de blege|Der Älteste der Bleichen
Sorte Signe|Schwarze Signe
Tusindben|Tausendfuß
Den, der gik forkert|Wer falsch abbog
Krukkeånden|Der Kruggeist
Han blev begravet med alt sit guld. Han er vågnet for at tælle det.|Er wurde mit all seinem Gold begraben. Er ist erwacht, um es zu zählen.
Tove siger, at han jagede her, før skoven døde.|Tove sagt, er habe hier gejagt, bevor der Wald starb.
Et stykke af smedjen, der blev ved med at slå.|Ein Stück der Schmiede, das weiterschlug.
Klostret havde tolv munke. Ingen ved, hvem han er.|Das Kloster hatte zwölf Mönche. Niemand weiß, wer er ist.
Han støbte klokken og bad om at blive glemt.|Er goss die Glocke und bat darum, vergessen zu werden.
Den faldt længe før dig.|Er fiel lange vor dir.
Hun solgte kort til skatte, der ikke var der.|Sie verkaufte Karten zu Schätzen, die es nicht gab.
Æggemoderens første barn.|Das erste Kind der Eiermutter.
Den ligner en helt. Den har dit sværd.|Es sieht aus wie ein Held. Es hat dein Schwert.
Nogen boede i de krukker.|In den Krügen hat jemand gewohnt.
{0} er i din samling|{0} ist jetzt in deiner Sammlung
{0} fundet|Gefunden: {0}
{0} løst|Gelöst: {0}
{0} gravet op|Ausgegraben: {0}
{0} af {1} fældet|{0} von {1} besiegt
{0} kort. Krydset står på det lille kort, når du er der|{0} Karten. Das Kreuz steht auf der kleinen Karte, wenn du dort bist
Krydset står på det lille kort, når du er der|Das Kreuz steht auf der kleinen Karte, wenn du dort bist
Set ved {0}|Gesehen: {0}
Bor i noget, der kan gå i stykker|Lebt in etwas, das zerbrechen kann
Sigrid|Sigrid
Gamle Ib|Der alte Ib
Vigga|Vigga
Kåre|Kåre
Odd|Odd
Reddet|Gerettet
Urtekone|Kräuterfrau
Kistevogter|Hüter der Truhe
Kortmager|Kartenmacherin
Dusørjæger|Kopfgeldjäger
Stenhugger|Steinmetz
Skjald|Skaldin
Sigrid, urtekone|Sigrid, Kräuterfrau
Vigga, kortmager|Vigga, Kartenmacherin
Kåre, dusørjæger|Kåre, Kopfgeldjäger
Odd, stenhugger|Odd, Steinmetz
Liv, skjald|Liv, Skaldin
Herovre! De tager mine urter, og så tager de mig!|Hierher! Erst nehmen sie meine Kräuter, und dann nehmen sie mich!
Jeg kan koge noget stærkt af næsten ingenting. Vis mig bare vejen til jeres lejr.|Ich kann aus fast nichts etwas Starkes brauen. Zeig mir nur den Weg zu eurem Lager.
Her lugter af aske og våd uld. Jeg får gang i gryden.|Hier riecht es nach Asche und nasser Wolle. Ich setze mal den Topf auf.
Jeg har nøglerne! De får dem ikke! Hører du? De får dem ikke!|Ich habe die Schlüssel! Die kriegen sie nicht! Hörst du? Die kriegen sie nicht!
Jeg har passet på andres ting i fyrre år. Jeg kan passe på dine.|Vierzig Jahre lang habe ich auf die Sachen anderer aufgepasst. Ich kann auch auf deine aufpassen.
Din kiste er for lille. Jeg har gjort plads til tolv ting mere.|Deine Truhe ist zu klein. Ich habe Platz für zwölf weitere Dinge geschaffen.
Du der! Jeg ved, hvor der ligger noget. Få mig ud, så siger jeg det.|Du da! Ich weiß, wo etwas liegt. Hol mich hier raus, dann sage ich es dir.
Jeg har tegnet hver sten herude. Også dem, der flytter sig.|Ich habe hier draußen jeden Stein gezeichnet. Auch die, die sich bewegen.
Godt lys her. Kom forbi, hvis du vil vide, hvor du skal grave.|Gutes Licht hier. Komm vorbei, wenn du wissen willst, wo du graben musst.
Fire mod én. Det plejer at være mig, der er de fire.|Vier gegen einen. Sonst bin ich immer die vier.
Jeg skylder dig. Og jeg betaler altid. Det er hele mit fag.|Ich schulde dir was. Und ich zahle immer. Das ist mein ganzes Gewerbe.
Jeg har sat en tavle op. Der er penge i at gøre det, du gør i forvejen.|Ich habe eine Tafel aufgestellt. Man wird für das bezahlt, was du sowieso tust.
De vil have mig til at hugge et ansigt. Jeg vil ikke se det ansigt.|Sie wollen, dass ich ein Gesicht meißle. Dieses Gesicht will ich nicht sehen.
Jeg hugger hellere dit. Sten husker længere end folk.|Lieber meißle ich deins. Stein erinnert sich länger als Menschen.
Tre blokke, tre støtter. Bring mig guld og jernstøv, så gør stenen dig stærkere.|Drei Blöcke, drei Statuen. Bring mir Gold und Eisenstaub, dann macht der Stein dich stärker.
Den bad mig synge. Jeg har bidt mig i tungen i tre dage.|Sie bat mich zu singen. Drei Tage habe ich mir auf die Zunge gebissen.
Endelig. Jeg har en sang til dig. Du skal bare vælge hvilken.|Endlich. Ich habe ein Lied für dich. Du musst nur wählen, welches.
Her er stille nok til at synge. Vælg en sang, så følger den dig ned.|Hier ist es still genug zum Singen. Wähle ein Lied, dann begleitet es dich hinab.
{0} er fri|{0} ist frei
Urtekone i lejren|Kräuterfrau im Lager
Kistevogter i lejren|Hüter der Truhe im Lager
Kortmager i lejren|Kartenmacherin im Lager
Dusørjæger i lejren|Kopfgeldjäger im Lager
Stenhugger i lejren|Steinmetz im Lager
Skjald i lejren|Skaldin im Lager
Ét bryg ad gangen, ellers bliver du syg. Det holder i otte minutter.|Ein Gebräu auf einmal, sonst wird dir schlecht. Es hält acht Minuten.
{0}: {1}, {2} guld|{0}: {1}, {2} Gold
Klingebryg|Klingengebräu
Barkbryg|Rindengebräu
Guldbryg|Goldgebräu
Nattebryg|Nachtgebräu
mere skade|mehr Schaden
mere liv|mehr Leben
flere fund og mere guld|bessere Funde und mehr Gold
kritisk chance og angrebsfart|kritische Chance und Angriffstempo
Udvid boden|Stand ausbauen
Udvid boden for {0}|Stand ausbauen für {0}
Ja, for {0}|Ja, für {0}
Boden er udvidet|Der Stand ist ausgebaut
{0} er på trin {1}|{0} hat Rang {1} erreicht
To eliksirer mere i bæltet og stærkere bryg.|Zwei Tränke mehr im Gürtel und stärkere Gebräue.
Kortene viser de bedste steder.|Die Karten zeigen die besten Orte.
Én dusør mere ad gangen og bedre løn.|Ein Kopfgeld mehr auf einmal und besserer Lohn.
Støtterne bliver billigere.|Die Statuen werden billiger.
Sangene bliver stærkere.|Die Lieder werden stärker.
Jeg sælger kort, og jeg sælger rygter. Rygterne er billigere, men de bider.|Ich verkaufe Karten, und ich verkaufe Gerüchte. Die Gerüchte sind billiger, aber sie beißen.
Du har allerede et kort fra før. Krydset står på det lille kort, når du er der.|Du hast schon eine Karte. Das Kreuz steht auf der kleinen Karte, wenn du dort bist.
Du har allerede {0} kort fra før. Krydset står på det lille kort, når du er der.|Du hast schon {0} Karten. Das Kreuz steht auf der kleinen Karte, wenn du dort bist.
Køb et skattekort for {0} guld|Schatzkarte für {0} Gold kaufen
Køb et rygte om et sjældent væsen for {0} guld|Gerücht über ein seltenes Wesen für {0} Gold kaufen
Du leder efter {0}|Du suchst: {0}
Set ved {0}. Gå derhen, så finder den dig.|Gesehen: {0}. Geh hin, dann findet es dich.
{0} er set ved {1}.|{0} wurde gesehen: {1}.
Tavlen er din. Gør det, du gør i forvejen, og kom og hent pengene.|Die Tafel gehört dir. Tu, was du sowieso tust, und hol dir das Geld.
Hent {0} guld: {1}|{0} Gold abholen: {1}
{0} ({1} af {2}), {3} guld|{0} ({1} von {2}), {3} Gold
Dusør betalt|Kopfgeld ausgezahlt
Ny dusør på tavlen|Neues Kopfgeld auf der Tafel
Dusøren er klar|Das Kopfgeld liegt bereit
{0}. Hent lønnen hos Kåre|{0}. Hol den Lohn bei Kåre ab
Klar. Hent lønnen hos Kåre|Fertig. Hol den Lohn bei Kåre ab
Dusører|Kopfgelder
Fæld anførere med navn|Besiege Anführer mit Namen
Skub fjender ud over kanten|Stoße Feinde über die Kante
Spræng tønder i kamp|Sprenge Fässer im Kampf
Luk revner|Schließe Risse
Find skjulte rum|Finde verborgene Räume
Vælt søjler og mure|Stürze Säulen und Mauern um
Løs en gåde|Löse ein Rätsel
Fæld en boss|Besiege einen Boss
Ryd op|Räum auf
Spræng eller knus tre på én gang|Sprenge oder zerschmettere drei auf einmal
Lad en bro falde under dem|Lass eine Brücke unter ihnen einstürzen
Grav en skat op|Grabe einen Schatz aus
Hver støtte gør dig stærkere for altid.|Jede Statue macht dich für immer stärker.
Ulvestøtten|Wolfsstatue
Bjergstøtten|Bergstatue
Kragestøtten|Krähenstatue
fund og guld|Funde und Gold
{0} er færdig: +{1} % {2}|{0} ist fertig: +{1} % {2}
{0} trin {1}: +{2} % {3}, {4}|{0} Rang {1}: +{2} % {3}, {4}
+{0} % {1}|+{0} % {1}
Én sang ad gangen. Den følger dig, til du vælger en anden.|Ein Lied auf einmal. Es begleitet dich, bis du ein anderes wählst.
Synges nu: {0}: {1}|Jetzt erklingt: {0}: {1}
Vejsangen|Das Lied der Straße
Sangen om sølvet|Das Lied vom Silber
Vagtsangen|Das Lied der Wache
Klingernes vise|Das Lied der Klingen
liv, der kommer igen|Leben, das zurückkehrt
Din kiste|Deine Truhe
Gem dine ting|Lagere deine Sachen
Gem dine bedste ting i kisten ved bålet i lejren|Bewahre deine besten Stücke in der Truhe am Lagerfeuer auf
Kisten|Die Truhe
Tasken|Die Tasche
Tag op|Herausnehmen
Læg i kisten|In die Truhe legen
Vælg flere|Mehrere wählen
Vælg alle|Alle wählen
Annuller|Abbrechen
Ingen valgt|Nichts gewählt
Tag {0} op|{0} herausnehmen
Læg {0} i kisten|{0} in die Truhe legen
Der er kun plads til {0} af de {1} valgte|Nur Platz für {0} der {1} gewählten
{0} valgt|{0} gewählt
Tryk på de ting, du vil flytte.|Tippe auf die Gegenstände, die du verschieben willst.
Tryk på de ting, du vil sælge.|Tippe auf die Gegenstände, die du verkaufen willst.
Vælg alle tager ikke det med, der er låst eller bedre end dit eget.|„Alle wählen“ lässt aus, was gesperrt oder besser als deine Ausrüstung ist.
Sælg {0} for {1} guld|{0} für {1} Gold verkaufen
Vælg kun ting fra én side ad gangen|Wähle immer nur Gegenstände von einer Seite
{0} af {1} flyttet|{0} von {1} verschoben
6 pladser: {0} guld|6 Plätze: {0} Gold
Betal {0} guld?|{0} Gold bezahlen?
Du har {0} af {1} guld|Du hast {0} von {1} Gold
Din kiste er så stor, som den kan blive.|Größer kann deine Truhe nicht werden.
Din kiste er blevet større|Deine Truhe ist größer geworden
{0} pladser|{0} Plätze
Kisten er fuld|Die Truhe ist voll
Kun denne helt kan åbne kisten.|Nur dieser Held kann die Truhe öffnen.
Træk en ting over i den anden side. Du kan også trykke på den to gange.|Zieh einen Gegenstand auf die andere Seite. Du kannst ihn auch zweimal antippen.
Tingene fra den gamle fælles kiste ligger her nu.|Die Sachen aus der alten gemeinsamen Truhe liegen jetzt hier.
Tingene fra den gamle fælles kiste ligger hos den af dine helte, du har spillet mest.|Die Sachen aus der alten gemeinsamen Truhe liegen bei dem Helden, den du am meisten gespielt hast.
Den er i et af dine builds. Tag den op igen, før du skifter til det.|Es gehört zu einem deiner Builds. Nimm es wieder heraus, bevor du dazu wechselst.
Lejren vokser|Das Lager wächst
{0} er flyttet ind|{0} ist eingezogen
Reddet af dig|Von dir gerettet
Du mangler jernstøv|Dir fehlt Eisenstaub
Jeg sover med åbne øjne her. Men jeg sover.|Ich schlafe hier mit offenen Augen. Aber ich schlafe.
Er det rigtigt, at den taler med min brors stemme dernede?|Stimmt es, dass sie da unten mit der Stimme meines Bruders spricht?
Jeg kan ikke slås. Men jeg kan passe ilden.|Kämpfen kann ich nicht. Aber ich kann das Feuer hüten.
De siger, at du går ned igen. Hvorfor går du ned igen?|Es heißt, du gehst wieder hinab. Warum gehst du wieder hinab?
I går lo en af os. Det var en fremmed lyd.|Gestern hat einer von uns gelacht. Das klang ganz fremd.
Hvis du finder en rød kasket, så er den min.|Wenn du eine rote Mütze findest, das ist meine.
Klokkekolossen|Glockenkoloss
Den gamle rod|Alte Wurzel
Slaggekongen|Schlackekönig
Klokkeskrænten|Glockenhang
Rodens rand|Rand der Wurzel
Slaggekongens kar|Kessel des Schlackekönigs
Kæmpens afsats|Riesensims
Kæmpens del|Teil des Riesen
Venstre næve|Linke Faust
Højre næve|Rechte Faust
Den stjålne klokke|Die gestohlene Glocke
Den krumme gren|Der krumme Ast
Den lange gren|Der lange Ast
Rodhjertet|Das Wurzelherz
Den hule klo|Die hohle Klaue
Hammerhånden|Die Hammerhand
Ovnen|Der Ofen
Klokken. Jeg bar den op. Lad mig få lov at sætte den.|Die Glocke. Ich habe sie heraufgetragen. Lass mich sie absetzen.
Jeg er træt. Hvorfor er jeg så træt?|Ich bin müde. Warum bin ich so müde?
Nu er der stille. Tak.|Jetzt ist es still. Danke.
Den vågner ikke for lyd. Den vågner for varme.|Sie erwacht nicht durch Klang. Sie erwacht durch Wärme.
Barken åbner sig. Der er nogen derinde.|Die Rinde öffnet sich. Da ist jemand drin.
Skoven trækker vejret igen.|Der Wald atmet wieder.
Kharn smed mig væk. Jeg blev bare ved med at størkne.|Kharn hat mich weggeworfen. Ich bin einfach weiter erstarrt.
Hældt ud. Hældt ud. Altid hældt ud.|Ausgegossen. Ausgegossen. Immer ausgegossen.
Kold. Endelig kold.|Kalt. Endlich kalt.
Kolossens greb|Griff des Kolosses
Rodens trin|Schritte der Wurzel
Slaggekongens krone|Krone des Schlackekönigs
Hvert tiende slag i træk får jorden til at skælve.|Jeder zehnte Schlag in Folge lässt die Erde beben.
Står du stille, griber rødder fat i fjenderne omkring dig.|Stehst du still, packen Wurzeln die Feinde um dich herum.
Når du bliver ramt, sprøjter glohed slagge ud over fjenderne.|Wirst du getroffen, spritzt glühende Schlacke auf die Feinde.
Den sover endnu|Noch schläft es
Kom igen på niveau {0}|Komm auf Stufe {0} wieder
Slå delene i stykker, så falder hovedet ned til dig|Zerschlage die Teile, dann sinkt der Kopf zu dir herab
Den er faldet. Gå gennem lyset|Es ist gefallen. Geh durch das Licht
{0} er knust|Zerstört: {0}
{0} synker ned i dybet|{0} versinkt in der Tiefe
Faldet én gang|Einmal gefallen
Faldet {0} gange|{0}-mal gefallen
Venter i {0}|Wartet: {0}
Vågner på niveau {0}|Erwacht auf Stufe {0}
Asger|Asger
Thyra|Thyra
Broder Mads|Bruder Mads
Nøgle|Schlüssel
Skjoldbærer|Schildträger
Den, der huskede|Die sich erinnerte
Lægemunk|Heilmönch
Tam edderkop|Zahme Spinne
Asger, skjoldbærer|Asger, Schildträger
Thyra, den, der huskede|Thyra, die sich erinnerte
Broder Mads, lægemunk|Bruder Mads, Heilmönch
Nøgle, tam edderkop|Schlüssel, zahme Spinne
Skjoldbrag|Schildkracher
Slår skjoldet i jorden. Fjender tæt på bliver svimle, og du får mere rustning et øjeblik.|Rammt den Schild in den Boden. Feinde in der Nähe sind benommen, und du bekommst kurz mehr Rüstung.
Pilevifte|Pfeilfächer
Skyder fem pile gennem rækken og mærker den stærkeste. Mærkede fjender tager 18 % mere skade.|Schießt fünf Pfeile durch die Reihe und markiert den Stärksten. Markierte Feinde erleiden 18 % mehr Schaden.
Håndspålæggelse|Handauflegen
Heler dig, når du er hårdt såret, og brænder de fjender, der står tæt på dig.|Heilt dich, wenn du schwer verletzt bist, und verbrennt die Feinde in deiner Nähe.
Spind|Netz
Kaster et net, der holder fjender fast. Den henter også guld, sten og eliksirer til dig.|Wirft ein Netz, das Feinde festhält. Holt dir auch Gold, Steine und Tränke.
Tag dem fra venstre! Nej, dit venstre!|Nimm sie von links! Nein, dein Links!
Jeg har båret skjold for fire herrer. De er døde. Du ser ud til at kunne holde dig på benene.|Ich habe für vier Herren den Schild getragen. Sie sind tot. Du siehst aus, als könntest du dich auf den Beinen halten.
Skal vi?|Wollen wir?
Skjoldet er tungt. Det er meningen.|Der Schild ist schwer. Das soll so sein.
Jeg går forrest. Det plejer jeg.|Ich gehe voran. Wie immer.
Min far ligger her et sted. Vi lader ham ligge.|Mein Vater liegt hier irgendwo. Lassen wir ihn liegen.
Træer uden fugle. Hold øje med rødderne.|Bäume ohne Vögel. Achte auf die Wurzeln.
Varmen kryber op gennem støvlerne.|Die Hitze kriecht durch die Stiefel hoch.
Jeg har stået vagt ved den dør. Dengang sang de derinde.|Ich habe an dieser Tür Wache gestanden. Damals sangen sie da drin.
Smeder. Jeg skylder altid smeder penge.|Schmiede. Denen schulde ich immer Geld.
Hvis den kalder på mig med min mors stemme, så slå mig.|Wenn sie mich mit der Stimme meiner Mutter ruft, dann hau mir eine runter.
Hvor langt ned har du tænkt dig?|Wie tief willst du eigentlich noch?
Det her sted findes ikke i morgen. Godt.|Diesen Ort gibt es morgen nicht mehr. Gut so.
Den der er større end mit skjold.|Der da ist größer als mein Schild.
Lavt til loftet. Pas på hjelmen.|Niedrige Decke. Achte auf deinen Helm.
Den bliver liggende.|Der bleibt liegen.
Godt. Næste.|Gut. Der Nächste.
Jeg sætter mig lige lidt.|Ich setze mich nur kurz hin.
Bag mig! Nu!|Hinter mich! Sofort!
Skyd ikke. Jeg er en af dem, men jeg husker mit navn.|Nicht schießen. Ich bin eine von ihnen, aber ich weiß noch, wie ich heiße.
Thyra. Jeg siger det hver morgen, så det bliver siddende. Thyra.|Thyra. Ich sage es jeden Morgen, damit es hängen bleibt. Thyra.
Jeg sover ikke. Jeg tæller.|Ich schlafe nicht. Ich zähle.
Thyra. Ja, det er mig.|Thyra. Ja, das bin ich.
Buen knirker. Det gør jeg også.|Der Bogen knarrt. Ich auch.
Jeg vågnede tre rækker derfra. Alene.|Ich bin drei Reihen weiter aufgewacht. Allein.
Her blev jeg skudt. Pilen sad i mange år.|Hier wurde ich erschossen. Der Pfeil steckte viele Jahre.
Det tørrer mine knogler ud. Det er næsten rart.|Es trocknet mir die Knochen aus. Ist fast angenehm.
De sang mig ned i jorden herinde.|Hier drin haben sie mich in die Erde gesungen.
Kæder til de levende. Klokker til de døde.|Ketten für die Lebenden. Glocken für die Toten.
Den siger mit navn. Den siger det forkert.|Sie sagt meinen Namen. Sie sagt ihn falsch.
Jo længere ned, jo færre husker noget.|Je tiefer, desto weniger erinnern sich an irgendetwas.
Det flimrer. Som dengang jeg var ny.|Es flimmert. Wie damals, als ich neu war.
Sigt efter hænderne.|Ziel auf die Hände.
Stille. Jeg kan høre vand.|Still. Ich höre Wasser.
Hvil. Rigtigt, denne gang.|Ruhe. Diesmal richtig.
Den glemte at dukke sig.|Er hat vergessen, sich zu ducken.
Jeg har prøvet det før. Vent på mig.|Das kenne ich schon. Warte auf mich.
Du bløder. Jeg misunder dig lidt.|Du blutest. Ich beneide dich ein bisschen.
Bror! Søster! Hvem du end er! Skynd dig!|Bruder! Schwester! Wer du auch bist! Beeil dich!
Jeg sprang fra, da de begyndte at messe baglæns. Jeg kan lægge forbindinger, og jeg kan bede højt.|Als sie anfingen, rückwärts zu beten, bin ich davongelaufen. Ich kann Verbände anlegen, und ich kann laut beten.
Har du drukket vand i dag?|Hast du heute schon Wasser getrunken?
Jeg beder for os begge. Mest for dig.|Ich bete für uns beide. Vor allem für dich.
Klokken er tavs. Det er den bedste lyd, jeg ved.|Die Glocke schweigt. Das ist der schönste Klang, den ich kenne.
Så mange kors, og ingen til at læse navnene.|So viele Kreuze, und niemand, der die Namen liest.
Vi samlede urter her om foråret.|Im Frühling haben wir hier Kräuter gesammelt.
Asken er fra klostret. Jeg kan lugte røgelsen.|Die Asche kommt vom Kloster. Ich rieche den Weihrauch.
Min celle var den tredje til venstre. Lad os ikke kigge.|Meine Zelle war die dritte links. Lass uns nicht hineinschauen.
Jeg troede, at helvede var et billede.|Ich dachte, die Hölle sei nur ein Bild.
Morvar hørte den i syv år. Hold dig for ørerne.|Morvar hat ihr sieben Jahre lang zugehört. Halt dir die Ohren zu.
Jeg har ikke flere bønner til de her etager.|Für diese Etagen habe ich keine Gebete mehr.
Skabt i går, væk i morgen. Herren har humor.|Gestern erschaffen, morgen fort. Der Herr hat Humor.
Det der er ikke med i bogen.|Das da steht nicht in der Schrift.
Nogen har boet her. Se, et leje.|Hier hat jemand gewohnt. Schau, ein Lager.
Gå i fred. Eller bare gå.|Geh in Frieden. Oder geh einfach.
Amen. Hvem har mere vand?|Amen. Wer hat noch Wasser?
Åh. Så ondt gør det altså.|Oh. So weh tut das also.
Hold stille, så jeg kan komme til!|Halt still, damit ich drankomme!
Klik. Klik klik.|Klick. Klick klick.
Klik! (Den lægger en rusten nøgle foran dig og ser stolt ud.)|Klick! (Legt einen rostigen Schlüssel vor dich hin und schaut stolz.)
Klik.|Klick.
Klik klik klik.|Klick klick klick.
(Den sover med alle otte øjne åbne.)|(Schläft mit allen acht Augen offen.)
Klik. (Den graver. Der er ingenting.)|Klick. (Gräbt. Da ist nichts.)
(Den gemmer sig bag dit ben.)|(Versteckt sich hinter deinem Bein.)
Klik! Klik! (Den danser på de varme sten.)|Klick! Klick! (Tanzt auf den heißen Steinen.)
(Den spinder en tråd fra dør til dør.)|(Spinnt einen Faden von Tür zu Tür.)
Klik. (Den er hjemme.)|Klick. (Ist zu Hause.)
(Den siger ingenting. Det har den aldrig gjort før.)|(Sagt nichts. Das ist noch nie vorgekommen.)
Klik? (Den kigger ned. Så på dig.)|Klick? (Schaut hinunter. Dann zu dir.)
(Den prøver at æde væggen.)|(Versucht, die Wand zu fressen.)
(Den måler kæmpen med et forben.)|(Misst den Riesen mit einem Vorderbein.)
Klik klik! (Den har fundet en ske.)|Klick klick! (Hat einen Löffel gefunden.)
Klik!|Klick!
(Den sætter sig på toppen.)|(Setzt sich obendrauf.)
(Den ruller sig sammen til en kugle.)|(Rollt sich zu einer Kugel zusammen.)
KLIK!|KLICK!
Ræk hånden frem|Reich die Hand hin
Går med dig|Begleitet dich
Bliv her|Bleib hier
Gå med mig|Komm mit mir
går med dig nu|begleitet dich jetzt
bliver i lejren|bleibt im Lager
Se udstyr|Ausrüstung ansehen
{0} går med dig|{0} begleitet dich
Giv svenden udstyr under Svend|Gib deinem Gefährten Ausrüstung unter Gefährte
{0} venter i lejren|{0} wartet im Lager
Du kan have én svend med ad gangen|Du kannst nur einen Gefährten mitnehmen
Svend|Gefährte
Ikke fundet|Nicht gefunden
Skal være i {0}|Soll hier sein: {0}
{0} % mindre skade|{0} % weniger Schaden
Legendarisk udstyr gør evnen stærkere.|Legendäre Ausrüstung macht die Fertigkeit stärker.
Bliv i lejren|Im Lager bleiben
Tag med|Mitnehmen
Giv det bedste|Das Beste geben
Tag tilbage|Zurücknehmen
Giv til {0}|An {0} geben
Du har intet i tasken, som passer til {0}.|Du hast nichts in der Tasche, das zu {0} passt.
Tungt våben|Schwere Waffe
Stav|Stab
Til en anden klasse|Für eine andere Klasse
Mærket|Markiert
Monsterbog|Monsterbuch
Bedrifter|Heldentaten
Mesterskab|Meisterschaft
Mesterskab {0}|Meisterschaft {0}
{0} bedrifter klaret|{0} Heldentaten geschafft
Se dem under Opgaver|Sieh sie unter Quests
Første side i monsterbogen er åben|Die erste Seite im Monsterbuch ist offen
Side {0} i monsterbogen er åben|Seite {0} im Monsterbuch ist offen
Side {0} i monsterbogen|Seite {0} im Monsterbuch
{0} af {1} sider er åbne. Hver side giver {2} % mere skade mod netop den slags.|{0} von {1} Seiten sind offen. Jede Seite gibt {2} % mehr Schaden gegen genau diese Art.
Ukendt|Unbekannt
Du har ikke mødt den endnu.|Dem bist du noch nicht begegnet.
Én er faldet|Einer ist gefallen
{0}. Du gør {1} % mere skade mod dem|{0}. Du richtest {1} % mehr Schaden gegen sie an
Alle sider er åbne.|Alle Seiten sind offen.
Første side fortæller, hvem den var.|Die erste Seite erzählt, wer es war.
Anden side fortæller, hvordan den fældes lettest.|Die zweite Seite erzählt, wie man es am leichtesten besiegt.
Svaghed.|Schwäche.
Hæder|Ehre
Næste titel er|Der nächste Titel ist
, og med den følger {0}.|, und dazu gibt es {0}.
{0} af {1}. Du har alle titler.|{0} von {1}. Du hast alle Titel.
Din titel|Dein Titel
Tæt på|Fast geschafft
Ny titel og {0}|Neuer Titel und {0}
Verden|Welt
Omgivelser|Umgebung
Bytte|Beute
Folk|Leute
Mesterskab {0}. Du har {1} mesterpoint.|Meisterschaft {0}. Du hast {1} Meisterpunkte.
Mesterskab {0}. Næste point kommer af sig selv, når du fælder fjender.|Meisterschaft {0}. Der nächste Punkt kommt von allein, wenn du Feinde besiegst.
Niveauerne stopper ved {0}. Derefter giver erfaring mesterpoint, som aldrig hører op.|Die Stufen enden bei {0}. Danach gibt Erfahrung Meisterpunkte, die nie enden.
{0} pr. point|{0} pro Punkt
Giv et point|Punkt vergeben
Fordel pointene igen|Punkte neu verteilen
Værnet holdt dig oppe|Dein Schutz hat dich gehalten
En, der blev lagt i jorden og rejst igen. Den ved ikke, hvem den var.|Jemand, den man in die Erde legte und wieder weckte. Er weiß nicht, wer er war.
Langsom og modig. Slå flere på én gang, så når den aldrig at løfte armen.|Langsam und mutig. Triff mehrere auf einmal, dann hebt er nie den Arm.
Klækket i varm aske. Den spiser gløder og bider alt, der ikke er en glød.|In warmer Asche geschlüpft. Sie frisst Glut und beißt alles, was keine Glut ist.
Kommer altid i flok og tåler næsten intet.|Kommt immer im Rudel und hält fast nichts aus.
Han meldte sig frivilligt. Det er det værste ved ham.|Er hat sich freiwillig gemeldet. Das ist das Schlimmste an ihm.
Kaster på afstand og går baglæns. Rul hen til ham.|Wirft aus der Ferne und geht rückwärts. Rolle zu ihm hin.
Buen er vokset fast i hånden. Pilene laver den af sine egne ribben.|Der Bogen ist an der Hand festgewachsen. Die Pfeile macht er aus seinen eigenen Rippen.
Står stille, når den sigter. Et sidelæns skridt er nok.|Steht still, wenn er zielt. Ein Schritt zur Seite reicht.
Det, der er tilbage af et skrig, når ingen hørte det.|Was von einem Schrei bleibt, den niemand gehört hat.
Bliver usynlig og dukker op bag dig. Vent, og slå så.|Wird unsichtbar und taucht hinter dir auf. Warte, dann schlag zu.
Den vogtede de døde. Nu vogter den dem mod at blive døde igen.|Er bewachte die Toten. Jetzt bewacht er sie davor, wieder tot zu sein.
Slår i en ring om sig selv. Gå ud af ringen, og gå så ind igen.|Schlägt im Kreis um sich. Geh aus dem Kreis und dann wieder hinein.
Slagge i form af en mand. Smedene lavede den for at få fri om søndagen.|Schlacke in Menschengestalt. Die Schmiede machten ihn, um sonntags freizuhaben.
Efterlader brændende jord, når den falder. Bliv ikke stående.|Hinterlässt brennenden Boden, wenn er fällt. Bleib nicht stehen.
En dødemaner læser navne op, og navnene rejser sig.|Ein Totenbeschwörer liest Namen vor, und die Namen stehen auf.
Fæld den først, ellers bliver du aldrig færdig.|Besiege ihn zuerst, sonst wirst du nie fertig.
Skjoldet er en kirkedør. Man kan stadig se hængslerne.|Der Schild ist eine Kirchentür. Man sieht noch die Scharniere.
Skjoldet dækker forfra. Kom om på siden, eller slå hårdt.|Der Schild deckt vorn. Geh auf die Seite oder schlag hart zu.
Den løb hjem fra krigen. Den er ikke holdt op med at løbe.|Er lief aus dem Krieg nach Hause. Er hat nie aufgehört zu laufen.
Springer i en lige linje. Rul til siden, når den dukker sig.|Springt in gerader Linie. Rolle zur Seite, wenn er sich duckt.
Et barn af smeltediglen. Den vil bare være tæt på nogen.|Ein Kind des Schmelztiegels. Es will nur jemandem nah sein.
Eksploderer. Få den til at gøre det hos sine venner.|Explodiert. Bring es dazu, das bei seinen Freunden zu tun.
Hun synger den samme linje, og alle omkring hende bliver stærkere.|Sie singt immer dieselbe Zeile, und alle um sie herum werden stärker.
Afbryd sangen med et tungt slag eller en svimlende evne.|Unterbrich das Lied mit einem schweren Schlag oder einer betäubenden Fertigkeit.
Den stjæler ikke for at blive rig. Den stjæler, fordi det rasler.|Er stiehlt nicht, um reich zu werden. Er stiehlt, weil es klimpert.
Den løber fra dig og taber guld for hvert slag. Skær vejen af.|Er läuft vor dir weg und verliert bei jedem Treffer Gold. Schneide ihm den Weg ab.
Abbed Morvar hørte Stemmen i syv år. Så begyndte han at svare.|Abt Morvar hörte die Stimme sieben Jahre lang. Dann begann er zu antworten.
Når klokken lyser, så stil dig der, hvor ringen ikke er.|Wenn die Glocke leuchtet, stell dich dorthin, wo der Ring nicht ist.
Kharn smedede kæden, der skulle holde Stemmen fast. Han smedede den for kort.|Kharn schmiedete die Kette, die die Stimme halten sollte. Er schmiedete sie zu kurz.
Efter det store slag sidder hammeren fast. Det er dit øjeblik.|Nach dem großen Schlag steckt der Hammer fest. Das ist dein Moment.
Den har aldrig haft en krop før. Den lånte denne af alle, der lyttede.|Sie hatte nie zuvor einen Körper. Diesen hat sie von allen geliehen, die zuhörten.
Den lyver om, hvor den er. Se på gulvet, ikke på den.|Sie lügt darüber, wo sie ist. Schau auf den Boden, nicht auf sie.
Hver rede har en moder. Denne her har aldrig forladt sin.|Jedes Nest hat eine Mutter. Diese hier hat ihres nie verlassen.
Knus æggene, før de klækker.|Zerschlage die Eier, bevor sie schlüpfen.
Kong Hald tog sin hær med i graven. Ingen spurgte hæren.|König Hald nahm sein Heer mit ins Grab. Niemand fragte das Heer.
Når han kalder på hæren, står han selv stille.|Wenn er das Heer ruft, steht er selbst still.
Den gør alt det, du gør. Den mener det bare.|Er tut alles, was du tust. Nur meint er es ernst.
Den bruger dine egne evner. Du ved, hvornår de er brugt op.|Er nutzt deine eigenen Fertigkeiten. Du weißt, wann sie verbraucht sind.
Et klokketårn, der rejste sig, da klokken faldt.|Ein Glockenturm, der aufstand, als die Glocke fiel.
Slå hånden, når den ligger på broen. Falder begge, falder hovedet.|Schlag die Hand, wenn sie auf der Brücke liegt. Fallen beide, fällt der Kopf.
Skoven døde. Roden fik ikke besked.|Der Wald starb. Der Wurzel hat das niemand gesagt.
Knus æggene, og bliv ikke stående på det bløde.|Zerschlage die Eier und bleib nicht auf dem weichen Boden stehen.
Alt det, smedjen smed væk i hundrede år, smeltet sammen og fornærmet.|Alles, was die Schmiede in hundert Jahren wegwarf, zusammengeschmolzen und beleidigt.
Han køler af, når han har spyttet. Slå brystet der.|Er kühlt ab, wenn er gespuckt hat. Schlag dann auf die Brust.
Mange af dem|Viele von ihnen
Fæld {0} fjender|Besiege {0} Feinde
Navnløse nu|Jetzt namenlos
Fæld {0} anførere|Besiege {0} Anführer
Høje fald|Tiefe Stürze
Fæld {0} bosser|Besiege {0} Bosse
Tårnfald|Turmsturz
Fæld {0} forskellige kæmper|Besiege {0} verschiedene Riesen
Fæld en kæmpe|Besiege einen Riesen
Uden at trække vejret|Ohne Luft zu holen
Nå en kæde på {0} slag|Erreiche eine Kette von {0} Schlägen
Alle på én gang|Alle auf einmal
Fæld {0} fjender på tre sekunder|Besiege {0} Feinde in drei Sekunden
Det så jeg komme|Das habe ich kommen sehen
Lav {0} perfekte parader|Pariere {0}-mal perfekt
Ikke en skramme|Kein Kratzer
Fæld {0} bosser uden at blive ramt|Besiege {0} Bosse, ohne getroffen zu werden
Fæld en boss uden at blive ramt|Besiege einen Boss, ohne getroffen zu werden
På et hængende hår|Um Haaresbreite
Fæld {0} bosser med under en tiendedel af dit liv tilbage|Besiege {0} Bosse mit weniger als einem Zehntel deines Lebens
Fæld en boss med under en tiendedel af dit liv tilbage|Besiege einen Boss mit weniger als einem Zehntel deines Lebens
Nogen har muret en dør til|Jemand hat eine Tür zugemauert
Find {0} skjulte rum|Finde {0} verborgene Räume
Svaret er nej|Die Antwort ist nein
Løs {0} gåder|Löse {0} Rätsel
Kryds på kortet|Kreuz auf der Karte
Grav {0} skatte op|Grabe {0} Schätze aus
Sjældne bekendtskaber|Seltene Bekanntschaften
Fæld {0} forskellige sjældne væsner|Besiege {0} verschiedene seltene Wesen
Trin for trin|Rang für Rang
Nå trin {0} i revnerne|Erreiche Rang {0} in den Rissen
Ingen bund|Kein Boden
Nå etage {0} i det endeløse dyb|Erreiche Etage {0} in der endlosen Tiefe
Pas på, den er tung|Vorsicht, es ist schwer
Spræng {0} tønder|Sprenge {0} Fässer
Storbrag|Großer Knall
Ram mindst tre fjender med samme brag {0} gange|Triff {0}-mal mindestens drei Feinde mit einem Knall
Den korte vej ned|Der kurze Weg nach unten
Skub {0} fjender ud over kanten|Stoße {0} Feinde über die Kante
Det holder nok|Das hält schon
Lad en bro falde under dine fjender {0} gange|Lass {0}-mal eine Brücke unter deinen Feinden einstürzen
Lad en bro falde under dine fjender|Lass eine Brücke unter deinen Feinden einstürzen
Løst murværk|Loses Mauerwerk
Vælt {0} søjler og mure|Stürze {0} Säulen und Mauern um
Husundersøgelse|Hausdurchsuchung
Smadr {0} krukker, kasser og tønder|Zerschlage {0} Krüge, Kisten und Fässer
Den orange stråle|Der orangefarbene Strahl
Saml {0} legendariske ting op|Sammle {0} legendäre Gegenstände ein
Saml en legendarisk ting op|Sammle einen legendären Gegenstand ein
Det passer sammen|Das passt zusammen
Bær fire dele af samme sæt|Trage vier Teile desselben Sets
Rigtigt stavet|Richtig geschrieben
Lav {0} runeord|Erschaffe {0} Runenwörter
Lav et runeord|Erschaffe ein Runenwort
Slidte ambolte|Abgenutzte Ambosse
Forstærk udstyr {0} gange|Verstärke {0}-mal Ausrüstung
Det rasler|Es klimpert
Saml {0} guld op|Sammle {0} Gold ein
Et stykke af en kæmpe|Ein Stück Riese
Knus {0} dele af kæmper|Zerschlage {0} Teile von Riesen
Ingen efterlades|Niemand bleibt zurück
Red {0} folk til lejren|Rette {0} Leute ins Lager
Ikke alene længere|Nicht mehr allein
Find {0} følgesvende|Finde {0} Gefährten
Find en følgesvend|Finde einen Gefährten
Småting er også ting|Kleinvieh macht auch Mist
Klar {0} sideopgaver|Schaffe {0} Nebenquests
Tavshed|Stille
Hør Stemmen holde op|Höre, wie die Stimme verstummt
Hver sin dag|Tag für Tag
Klar dagens prøve {0} gange|Schaffe {0}-mal die Tagesprüfung
Klar dagens prøve|Schaffe die Tagesprüfung
Flere liv|Mehrere Leben
Hav {0} helte på niveau 10|Bring {0} Helden auf Stufe 10
Den, der læser|Wer liest, gewinnt
Åbn {0} sider i monsterbogen|Öffne {0} Seiten im Monsterbuch
Efter toppen|Hinter dem Gipfel
Nå mesterskab {0}|Erreiche Meisterschaft {0}
Askefødt|Aus Asche geboren
Lygtebærer|Laternenträger
Broløber|Brückenläufer
Klokkehører|Glockenhörer
Navnekender|Namenskenner
Kæmpefælder|Riesentöter
Dybets gæst|Gast der Tiefe
Den, der bliver|Wer bleibt
to evnepoint|zwei Fertigkeitspunkte
{0} egenskabspoint|{0} Attributspunkte
en legendarisk ting|ein legendärer Gegenstand
to legendariske ting|zwei legendäre Gegenstände
Værn|Schutz
Færd|Reise
Held|Glück
+3 % skade|+3 % Schaden
+2 % liv|+2 % Leben
+0,5 % fart og hurtigere evner|+0,5 % Tempo und schnellere Fertigkeiten
+4 % flere fund og 5 % mere guld|+4 % bessere Funde und 5 % mehr Gold
+6 % kritisk chance|+6 % kritische Chance
35 % mere skade mod fjender, der ikke er såret endnu|35 % mehr Schaden gegen Feinde, die noch unverletzt sind
Den ultimative evne lades 30 % hurtigere|Die ultimative Fertigkeit lädt 30 % schneller
+3 rustning pr. niveau|+3 Rüstung pro Stufe
Eliksirer heler 15 % mere og giver rustning i fire sekunder|Tränke heilen 15 % mehr und geben vier Sekunden lang Rüstung
Et dræbende slag efterlader dig med 30 % liv. Højst hvert andet minut|Ein tödlicher Schlag lässt dir 30 % Leben. Höchstens alle zwei Minuten
+3 mana i sekundet|+3 Mana pro Sekunde
25 % mere skade i to sekunder efter et rul|Nach einer Rolle zwei Sekunden lang 25 % mehr Schaden
Rullet er klar 25 % hurtigere|Die Rolle ist 25 % schneller bereit
Plads til to eliksirer mere|Platz für zwei weitere Tränke
Anførere og bosser taber en ting mere|Anführer und Bosse lassen einen Gegenstand mehr fallen
Dobbelt så stor chance for legendariske ting|Doppelte Chance auf legendäre Gegenstände
Kamp|Kampf
Himlen hjalp til|Der Himmel half mit
Lad himlen ramme {0} fjender|Lass den Himmel {0} Feinde treffen
Natarbejde|Nachtarbeit
Fæld {0} fjender ude i natten|Besiege {0} Feinde draußen in der Nacht
Morgen|Morgen
Dag|Tag
Skumring|Dämmerung
Det bliver lyst|Es wird hell
Nattens væsner går hjem|Die Wesen der Nacht gehen heim
Natten falder på|Die Nacht bricht an
Fjenderne slår hårdere, men giver mere erfaring og bedre fund|Feinde schlagen härter zu, geben aber mehr Erfahrung und bessere Funde
Regn|Regen
Ild slukker dobbelt så hurtigt|Feuer erlischt doppelt so schnell
Tordenvejr|Gewitter
Lynet slår ned, hvor ringen lyser. Lok fjenderne derhen|Der Blitz schlägt ein, wo der Kreis leuchtet. Locke die Feinde dorthin
Tåge|Nebel
Fjenderne ser dig først, når du er tæt på|Feinde sehen dich erst, wenn du nah bist
Sne|Schnee
Fjenderne går langsommere|Feinde gehen langsamer
Askeregn|Ascheregen
Ild brænder længere|Feuer brennt länger
Glødestorm|Glutsturm
Gløder falder, hvor ringen lyser. Lok fjenderne derhen|Glut fällt, wo der Kreis leuchtet. Locke die Feinde dorthin
Lysende sporer|Leuchtende Sporen
Du får mana hurtigere tilbage|Du gewinnst Mana schneller zurück
Hvil til det bliver lyst|Ruhe, bis es hell wird
Hvil til det bliver nat|Ruhe, bis es Nacht wird
Bålet er gået ud|Das Feuer ist erloschen
Bålet er tændt igen|Das Feuer brennt wieder
Lysstyrke|Helligkeit
Udseende|Aussehen
{0} af {1} fundet. Alle dine helte deler dem.|{0} von {1} gefunden. Alle deine Helden teilen sie sich.
Som udstyret|Wie die Ausrüstung
Hoved|Kopf
Dragt|Gewand
Kappe|Umhang
Farve|Farbe
Magi|Magie
Fodspor|Fußspuren
hoved: {0}|Kopf: {0}
dragt: {0}|Gewand: {0}
kappe: {0}|Umhang: {0}
farve: {0}|Farbe: {0}
magi: {0}|Magie: {0}
fodspor: {0}|Fußspuren: {0}
Farver ligger i kister, i skjulte rum og hos anførere|Farben liegen in Truhen, in verborgenen Räumen und bei Anführern
Farver ligger i kister, i skjulte rum og hos anførere.|Farben liegen in Truhen, in verborgenen Räumen und bei Anführern.
Uden hjelm|Ohne Helm
De dødes hjelm|Helm der Toten
Skyttens hue|Kapuze des Schützen
Løberens horn|Hörner des Läufers
Kultens maske|Maske des Kults
Dødemanerens horn|Hörner des Totenbeschwörers
Kongehjelmen|Königshelm
Glødehatten|Gluthut
Den hornede hætte|Gehörnte Kapuze
Stemmens krone|Krone der Stimme
Åbn første side om de sjæleløse|Öffne die erste Seite über die Seelenlosen
Åbn første side om gravskytterne|Öffne die erste Seite über die Grabschützen
Åbn første side om gravløberne|Öffne die erste Seite über die Grabläufer
Åbn første side om kultisterne|Öffne die erste Seite über die Kultisten
Åbn første side om dødemanerne|Öffne die erste Seite über die Totenbeschwörer
Åbn anden side om gravvogterne|Öffne die zweite Seite über die Grabwächter
Fæld Kong Hald|Besiege König Hald
Fæld Skyggen af dig|Besiege deinen Schatten
Fæld Stemmen i dybet|Besiege die Stimme der Tiefe
Fæld Klokkekolossen|Besiege den Glockenkoloss
Fæld Den gamle rod|Besiege die Alte Wurzel
Fæld Slaggekongen|Besiege den Schlackekönig
Fæld Æggemoderen|Besiege die Eiermutter
Rejsetøj|Reisekleidung
Fuld dragt|Volles Gewand
Knogledragten|Knochengewand
Gravridderens panser|Panzer des Grabritters
Skyggevæverens læder|Leder des Schattenwebers
Askeheksens klæder|Kleider der Aschenhexe
Få titlen Lygtebærer|Erhalte den Titel Laternenträger
Uden kappe|Ohne Umhang
Den lange kappe|Der lange Umhang
Lasekappen|Der zerlumpte Umhang
Riddernes skørt|Waffenrock der Ritter
Heksens sløjfer|Bänder der Hexe
Morvars kappe|Morvars Umhang
Find tre følgesvende|Finde drei Gefährten
Red to folk til lejren|Rette zwei Leute ins Lager
Find fem skjulte rum|Finde fünf verborgene Räume
Løs fire gåder|Löse vier Rätsel
Midnat|Mitternacht
Mos|Moos
Ben|Knochen
Kongeguld|Königsgold
Ravn|Rabe
Rust|Rost
Dybt vand|Tiefes Wasser
Munkeviolet|Mönchsviolett
Nyfalden sne|Frischer Schnee
Gløder|Glut
Fæld 25 fjender i snevejr|Besiege 25 Feinde bei Schnee
Fæld 25 fjender i en glødestorm|Besiege 25 Feinde in einem Glutsturm
Gift|Gift
Helligt lys|Heiliges Licht
Sjæle|Seelen
Stjernelys|Sternenlicht
Spræng 25 tønder|Sprenge 25 Fässer
Nå trin 3 i revnerne|Erreiche Rang 3 in den Rissen
Lav 20 perfekte parader|Pariere 20-mal perfekt
Fæld fem bosser|Besiege fünf Bosse
Fæld fem sjældne væsner|Besiege fünf seltene Wesen
Fæld 100 fjender ude i natten|Besiege 100 Feinde draußen in der Nacht
Nå mesterskab 5|Erreiche Meisterschaft 5
Aske|Asche
Frost|Frost
Sporer|Sporen
Guldstøv|Goldstaub
Skygger|Schatten
Fæld 100 fjender på Slaggemarken|Besiege 100 Feinde auf den Schlackefeldern
Fæld 60 fjender i snevejr|Besiege 60 Feinde bei Schnee
Fæld 100 fjender i Den døde skov|Besiege 100 Feinde im Toten Wald
Saml 10.000 guld op|Sammle 10.000 Gold ein
Nå niveau 20|Erreiche Stufe 20
Sjælebinder|Seelenbinder
Høster med en lang le og rejser de fjender, der falder, til sin egen hær. Jo flere der dør, jo stærkere bliver du.|Erntet mit einer langen Sense und lässt gefallene Feinde als eigenes Heer auferstehen. Je mehr sterben, desto stärker wirst du.
Knogler|Knochen
De døde|Die Toten
Knoglespyd|Knochenspeer
Et spyd af ben, der går gennem alle på en lang linje.|Ein Speer aus Knochen, der in einer langen Linie durch alle hindurchgeht.
Splintrende spyd|Splitternder Speer
Hver fjende, spyddet rammer, sender tre splinter videre.|Jeder Feind, den der Speer trifft, schleudert drei Splitter weiter.
Tre spyd|Drei Speere
Tre spyd på én gang i en smal vifte.|Drei Speere auf einmal in einem schmalen Fächer.
Knoglefængsel|Knochengefängnis
Ribben skyder op af jorden, holder fjenderne fast og klemmer dem.|Rippen schießen aus der Erde, halten die Feinde fest und quetschen sie.
Tornekrans|Dornenkranz
Knoglerne kredser om dig i syv sekunder og flår alt, de rører.|Die Knochen kreisen sieben Sekunden um dich und zerfetzen alles, was sie berühren.
Sammenbrud|Zusammenbruch
Fængslet falder sammen til sidst og knuser alle, der er inde i det.|Das Gefängnis bricht am Ende zusammen und zermalmt alle darin.
Slebet ben|Geschliffener Knochen
Marvknuser|Markbrecher
+3 % kritisk chance og +8 % kritisk skade pr. rang.|+3 % kritische Chance und +8 % kritischer Schaden pro Rang.
Blodhøst|Bluternte
Et langt sving med leen, der heler dig for hver fjende, du rammer.|Ein langer Schwung mit der Sense, der dich für jeden getroffenen Feind heilt.
Rund høst|Runde Ernte
Leen svinger hele vejen rundt og når længere ud.|Die Sense schwingt ganz herum und reicht weiter.
Kastet le|Geworfene Sense
Leen flyver ud, skærer alle på vejen og kommer tilbage til din hånd.|Die Sense fliegt hinaus, schneidet alle auf dem Weg und kehrt in deine Hand zurück.
Forbandelse|Fluch
Et mærke på alle i området. De tager 30 % mere skade af alt i otte sekunder.|Ein Mal auf allen im Bereich. Sie erleiden acht Sekunden lang 30 % mehr Schaden durch alles.
Livets tyv|Dieb des Lebens
Når du rammer en forbandet fjende, heler du dig.|Triffst du einen verfluchten Feind, heilst du dich.
Smitte|Ansteckung
Dør en forbandet fjende, springer forbandelsen videre til alle omkring den.|Stirbt ein verfluchter Feind, springt der Fluch auf alle um ihn herum über.
Gravens hænder|Hände des Grabes
Hænder griber op af jorden, holder fjenderne og river i dem.|Hände greifen aus der Erde, halten die Feinde und reißen an ihnen.
Massegrav|Massengrab
Graven er meget større og trækker alle ind mod midten.|Das Grab ist viel größer und zieht alle zur Mitte.
Vandrende grav|Wanderndes Grab
Hænderne følger dig i otte sekunder.|Die Hände folgen dir acht Sekunden lang.
Tykt blod|Dickes Blut
+6 % liv og 0,5 % livsdræn pr. rang.|+6 % Leben und 0,5 % Lebensraub pro Rang.
Rejs de faldne|Die Gefallenen erwecken
Knoglegolem|Knochengolem
Ligene samles til én kæmpe, der slår i jorden og tager slagene for dig.|Die Leichen vereinen sich zu einem Riesen, der auf den Boden schlägt und die Schläge für dich einsteckt.
Blodofre|Blutopfer
Dine faldne eksploderer, når de falder igen eller tiden går ud.|Deine Gefallenen explodieren, wenn sie wieder fallen oder ihre Zeit abläuft.
Ligsprængning|Leichensprengung
Et lig eksploderer. Er der ingen, springer det mindre brag i fjenden selv.|Eine Leiche explodiert. Ist keine da, platzt eine kleinere Explosion im Feind selbst.
Kædesprængning|Kettensprengung
Dør nogen af braget, eksploderer de også.|Wer durch die Explosion stirbt, explodiert ebenfalls.
Ligdunst|Leichendunst
Hvert brag efterlader en grøn sky, der æder af fjenderne i fire sekunder.|Jede Explosion hinterlässt eine grüne Wolke, die vier Sekunden an den Feinden frisst.
De dødes herre|Herr der Toten
+14 % skade fra dem, der kæmper for dig, pr. rang.|+14 % Schaden von allen, die für dich kämpfen, pro Rang.
Sjælehøst|Seelenernte
Hvert drab giver 3 liv og 3 mana, og du får 0,6 mana i sekundet, pr. rang.|Jeder besiegte Feind gibt 3 Leben und 3 Mana, und du erhältst 0,6 Mana pro Sekunde, pro Rang.
Falkejæger|Falkenjägerin
Skyder hurtigt på lang afstand, lægger fælder og har en falk, der selv finder sit bytte.|Schießt schnell aus der Ferne, legt Fallen und hat einen Falken, der seine Beute selbst findet.
Bue|Bogen
Fælder|Fallen
Falk|Falke
Fem pile i en vifte.|Fünf Pfeile in einem Fächer.
Søgende pile|Suchende Pfeile
Pilene drejer selv efter fjenderne.|Die Pfeile drehen von selbst zu den Feinden.
Splintpile|Splitterpfeile
Hver pil springer i stumper, der rammer alle tæt på.|Jeder Pfeil zerspringt in Splitter, die alle in der Nähe treffen.
Gennemborer|Durchbohrer
En tung pil, der går gennem alt på sin vej.|Ein schwerer Pfeil, der alles auf seinem Weg durchschlägt.
Lynpil|Blitzpfeil
Hver fjende, pilen rammer, sender et lyn videre til to andre.|Jeder getroffene Feind schickt einen Blitz zu zwei anderen.
Eksplosiv pil|Explosiver Pfeil
Pilen eksploderer i den første, den rammer.|Der Pfeil explodiert im Ersten, den er trifft.
Himmel af pile|Himmel aus Pfeilen
Pile falder tæt over et stort område.|Pfeile fallen dicht über ein großes Gebiet.
Skyen følger med|Folgende Wolke
Pilene falder omkring dig i fire sekunder, hvor du end går.|Die Pfeile fallen vier Sekunden um dich herum, wohin du auch gehst.
Brændende himmel|Brennender Himmel
Pilene brænder, og ilden bliver liggende.|Die Pfeile brennen, und das Feuer bleibt liegen.
Stram streng|Straffe Sehne
Rolig hånd|Ruhige Hand
+3 % kritisk chance og +3 % angrebsfart pr. rang.|+3 % kritische Chance und +3 % Angriffstempo pro Rang.
Klingefælde|Klingenfalle
En fælde, der klapper sammen om den første, der træder i den. Du kan have tre.|Eine Falle, die beim Ersten zuschnappt, der hineintritt. Du kannst drei haben.
Frostfælde|Frostfalle
Fælden fryser alle omkring den i to sekunder.|Die Falle friert alle um sich herum zwei Sekunden ein.
Kasteminer|Wurfminen
Tre små miner, der også springer af sig selv efter et øjeblik.|Drei kleine Minen, die nach einem Moment auch von selbst hochgehen.
Baglæns spring|Sprung zurück
Spring væk fra fjenden, og send tre pile af sted i luften.|Spring vom Feind weg und schieß in der Luft drei Pfeile ab.
Efterladt fælde|Abschiedsfalle
Der ligger en klingefælde, hvor du stod.|Wo du standest, liegt eine Klingenfalle.
Dobbeltspring|Doppelsprung
Du kan springe to gange i træk, og du skyder hurtigere bagefter.|Du kannst zweimal hintereinander springen und schießt danach schneller.
Let til bens|Leichtfüßig
Jægerens snilde|List der Jägerin
4 % kortere ventetid og 0,5 mana i sekundet pr. rang.|4 % kürzere Abklingzeit und 0,5 Mana pro Sekunde pro Rang.
Overlever|Überlebenskünstler
Falkens angreb|Falkenangriff
Falken styrtdykker. Den ramte bliver mærket og tager 20 % mere skade i seks sekunder.|Der Falke stürzt herab. Wen er trifft, der ist markiert und erleidet sechs Sekunden lang 20 % mehr Schaden.
Falkens runde|Runde des Falken
Falken flyver tæt om dig i seks sekunder og rammer alt, der kommer nær.|Der Falke fliegt sechs Sekunden dicht um dich und trifft alles, was nahe kommt.
To falke|Zwei Falken
En falk mere jager med dig i 15 sekunder, og de styrter begge.|Ein zweiter Falke jagt 15 Sekunden mit dir, und beide stürzen herab.
Jagtens time|Stunde der Jagd
Hurtigere, skarpere og lettere til bens i ti sekunder.|Zehn Sekunden lang schneller, schärfer und leichtfüßiger.
Skyggejagt|Schattenjagd
Røg skjuler dig. Fjenderne mister dig af syne i to sekunder, og du slår 25 % hårdere.|Rauch verbirgt dich. Die Feinde verlieren dich zwei Sekunden aus den Augen, und du schlägst 25 % härter zu.
Åndeflokken|Geisterschwarm
Tre åndefalke jager med dig, så længe jagten varer.|Drei Geisterfalken jagen mit dir, solange die Jagd dauert.
Skarpe kløer|Scharfe Krallen
+16 % skade fra din falk pr. rang.|+16 % Schaden durch deinen Falken pro Rang.
Ørneblik|Adlerauge
Høstle|Erntesense
Sjælele|Seelensense
Dybets le|Sense der Tiefe
Jagtbue|Jagdbogen
Langbue|Langbogen
Dybets bue|Bogen der Tiefe
Dræber dit knoglespyd, eksploderer den døde.|Tötet dein Knochenspeer, explodiert der Tote.
Ligsprængning tager tre lig på én gang.|Leichensprengung nimmt drei Leichen auf einmal.
Mens knoglerne er ude, tager du 35 % mindre skade.|Solange die Knochen draußen sind, erleidest du 35 % weniger Schaden.
Hver fjende, Blodhøst rammer, giver dig 5 % mere skade i seks sekunder.|Jeder von Bluternte getroffene Feind gibt dir sechs Sekunden lang 5 % mehr Schaden.
Forbandede fjender, der dør, rejser sig og kæmper for dig i ti sekunder.|Verfluchte Feinde, die sterben, stehen auf und kämpfen zehn Sekunden für dich.
Du kan have to faldne mere, og de slår 25 % hårdere.|Du kannst zwei Gefallene mehr haben, und sie schlagen 25 % härter zu.
Hver pil i viften springer videre til én fjende mere.|Jeder Pfeil im Fächer springt auf einen weiteren Feind über.
Gennemborer slår 25 % hårdere for hver fjende, den går igennem.|Durchbohrer trifft 25 % härter für jeden Feind, den er durchschlägt.
Mens pilene falder, angriber du 40 % hurtigere.|Während die Pfeile fallen, greifst du 40 % schneller an.
Du lægger tre klingefælder på én gang.|Du legst drei Klingenfallen auf einmal.
Når du springer baglæns, skyder du en pil mod alle nær dig.|Wenn du zurückspringst, schießt du auf jeden in deiner Nähe einen Pfeil.
Falken slår ned på tre fjender i træk.|Der Falke stößt auf drei Feinde nacheinander herab.
Hvert ottende drab rejser den faldne af sig selv.|Jeder achte besiegte Feind steht von selbst für dich auf.
Hvert tredje skud med buen sender falken af sted.|Jeder dritte Schuss mit dem Bogen schickt den Falken los.
Ti nøgne fingre|Zehn nackte Finger
Kirkegårdens ring|Ring des Kirchhofs
Ribbenskåben|Das Rippengewand
Hjerteblod|Herzblut
Den forbandedes maske|Maske der Verfluchten
Hærførerens le|Sense des Heerführers
Fire fjedre|Vier Federn
Pilens øje|Auge des Pfeils
Stjernekappen|Der Sternenumhang
Krybskyttens nøgle|Schlüssel des Wilderers
Den, der aldrig lander|Der niemals landet
Falkonerens hætte|Haube der Falknerin
Klokkerens høst|Ernte des Glöckners
Klokkestrengen|Die Glockensehne
Smeltedigelens le|Sense des Schmelztiegels
Glødestreng|Glutsehne
Den sidste høst|Die letzte Ernte
Himlens ryg|Rückgrat des Himmels
Knoglepanser|Knochenpanzer
Ben vokser op omkring dig og tager slaget. Så springer panseret, og splinterne flyver ud i fjenderne.|Knochen wachsen um dich und fangen den Schlag ab. Dann zerspringt der Panzer, und die Splitter fliegen in die Feinde.
Sidespring|Seitschritt
Vig uden om slaget i sidste øjeblik. Falken slår straks ned på den, der prøvede. Skud flyver tilbage.|Weiche dem Schlag im letzten Moment aus. Der Falke stößt sofort auf den Angreifer herab. Schüsse fliegen zurück.
De dødes march|Marsch der Toten
Ni faldne rejser sig på én gang og kaster sig over fjenderne. Efter syv sekunder eksploderer de.|Neun Gefallene stehen auf einmal auf und stürzen sich auf die Feinde. Nach sieben Sekunden explodieren sie.
Tusind pile|Tausend Pfeile
Pile flyver til alle sider i tre sekunder og finder selv fjenderne, mens du løber frit.|Drei Sekunden lang fliegen Pfeile in alle Richtungen und finden die Feinde von selbst, während du frei läufst.
Blodrus|Blutrausch
Stjernehimmel|Sternenhimmel
De sidste to, der faldt, rejser sig og kæmper for dig i 22 sekunder. Er der ingen lig, kommer der skeletter op af jorden.|Die letzten zwei Gefallenen stehen auf und kämpfen 22 Sekunden für dich. Gibt es keine Leichen, steigen Skelette aus der Erde.
% skade fra hjælpere|% Schaden durch Helfer
skade fra hjælpere|Schaden durch Helfer
Dine forvandlinger varer fire sekunder længere.|Deine Verwandlungen dauern vier Sekunden länger.
Når en forvandling slutter, er en tredjedel af den ultimative evne allerede fyldt.|Endet eine Verwandlung, ist ein Drittel der ultimativen Fertigkeit schon geladen.
Når du ruller som en skikkelse, slår du jorden i stykker dér, hvor du ruller fra.|Rollst du in einer Gestalt, zerschlägst du den Boden dort, wo du losrollst.
Hamskifterens tand|Zahn des Gestaltwandlers
Tom ham|Leere Haut
Såler uden skygge|Sohlen ohne Schatten
Klagegenfærdet|Das Klagegespenst
Svæver hurtigt og er svær at ramme. Hvert drab giver liv.|Schwebt schnell und ist schwer zu treffen. Jeder besiegte Feind gibt Leben.
Gennem alt|Durch alles hindurch
Far lige igennem fjenderne og skær dem alle.|Fahre mitten durch die Feinde und zerschneide sie alle.
Klagesang|Klagelied
Et skrig, der lammer alle omkring dig.|Ein Schrei, der alle um dich herum lähmt.
Høst|Ernte
Træk fjenderne ind, og mej dem ned med ét sving. Hver, du rammer, giver liv.|Zieh die Feinde heran und mähe sie mit einem Schwung nieder. Jeder Getroffene gibt Leben.
Smeltekolossen|Der Schmelzkoloss
Tåler næsten dobbelt så meget og slår, så jorden ryster.|Hält fast doppelt so viel aus und schlägt zu, dass die Erde bebt.
Glødende klippe|Glühender Fels
Kast en klippe, der sprænger der, hvor den rammer.|Wirf einen Felsen, der beim Aufprall explodiert.
Jordskælv|Erdbeben
Tre bølger gennem jorden, hver større end den forrige.|Drei Wellen durch den Boden, jede größer als die vorige.
Hærdet skal|Gehärtete Schale
Næsten intet kan skade dig i et par sekunder. Så sprænger skallen.|Ein paar Sekunden kann dir fast nichts schaden. Dann platzt die Schale.
Alt, du rammer, bliver forgiftet, og giften springer videre, når nogen dør.|Alles, was du triffst, wird vergiftet, und das Gift springt über, wenn jemand stirbt.
Giftspyt|Giftspucke
Fem klatter gift i en vifte.|Fünf Klumpen Gift in einem Fächer.
Et spind klæber fjenderne fast til gulvet.|Ein Netz klebt die Feinde am Boden fest.
Udklækning|Schlüpfen
Fem unger kravler frem og jager for dig. De sprænger til sidst.|Fünf Junge kriechen heraus und jagen für dich. Am Ende explodieren sie.
Kharns egen krop. Alt, du rammer, brænder.|Kharns eigener Körper. Alles, was du triffst, brennt.
Buldr frem gennem alt, og efterlad brændende jord.|Donnere durch alles hindurch und hinterlasse brennende Erde.
Økseorkan|Axtsturm
Sving øksen rundt, mens du går, hvorhen du vil.|Schwinge die Axt im Kreis, während du gehst, wohin du willst.
Ildregn|Feuerregen
Smedjens gløder falder ned over fjenderne.|Die Glut der Schmiede fällt auf die Feinde herab.
Klokkeabbeden|Der Glockenabt
Kæmper på afstand. Hvert tredje slag er et klokkeslag.|Kämpft aus der Ferne. Jeder dritte Schlag ist ein Glockenschlag.
Klokkeslag|Glockenschlag
Lyden kaster alle væk og lammer dem.|Der Klang schleudert alle weg und lähmt sie.
Rejs brødrene|Die Brüder erwecken
Fire brødre kæmper ved din side.|Vier Brüder kämpfen an deiner Seite.
Dommens lys|Licht des Gerichts
Seks søjler af lys slår ned i de nærmeste.|Sechs Lichtsäulen schlagen in die Nächsten ein.
Den, der kaldte. Leen skærer på lang afstand, og alt adlyder.|Die gerufen hat. Die Sense schneidet weit, und alles gehorcht.
Kuglespiral|Kugelspirale
En spiral af mørke kugler ud til alle sider.|Eine Spirale dunkler Kugeln in alle Richtungen.
Stilhed|Stillstand
Alt omkring dig går i stå.|Alles um dich herum kommt zum Stehen.
Spejle|Spiegel
Tre genskær med le høster sammen med dig.|Drei Spiegelbilder mit Sensen ernten mit dir.
Du tager deres kroppe på. Jeg gjorde det samme, dengang jeg havde en.|Du ziehst ihre Körper an. Ich habe das auch getan, als ich noch einen hatte.
Pas på. En dag passer den for godt.|Vorsicht. Eines Tages passt er zu gut.
Sådan begyndte jeg også.|So habe ich auch angefangen.
Skikkelsen tog slaget for dig|Die Gestalt hat den Schlag für dich eingesteckt
har nået trin|hat Rang erreicht:
Ny skikkelse|Neue Gestalt
Du ligner dem mere, for hver af dem du fælder. Vælg en skikkelse under dine evner, hvis du tør.|Mit jedem, den du besiegst, wirst du ihnen ähnlicher. Wähle eine Gestalt unter deinen Fertigkeiten, wenn du dich traust.
klagegenfærd|Klagegespenster
smeltegolemer|Schmelzgolems
for at få den|um sie zu bekommen
Varer|Dauert
sekunder og længere, når du dræber. Tryk igen for at slutte med et brag.|Sekunden und länger, wenn du tötest. Drück noch einmal, um mit einem Knall zu enden.
Næste trin om|Nächster Rang in
drab.|besiegten Feinden.
Skikkelser tager den ultimative knaps plads, når du vælger dem.|Gestalten nehmen den Platz der ultimativen Fertigkeit ein, wenn du sie wählst.
Varer {0} sekunder og længere, når du dræber.|Dauert {0} Sekunden und länger, wenn du tötest.
Tryk igen for at slutte med et brag.|Drück noch einmal, um mit einem Knall zu enden.
Næste trin om {0} drab.|Nächster Rang in {0} besiegten Feinden.
Fæld {0} klagegenfærd for at få den: {1} af {2}|Besiege {0} Klagegespenster, um sie zu bekommen: {1} von {2}
Fæld {0} smeltegolemer for at få den: {1} af {2}|Besiege {0} Schmelzgolems, um sie zu bekommen: {1} von {2}
Fæld {0} for at få den|Besiege {0a}, um sie zu bekommen
har nået trin {0}|hat Rang {0} erreicht
trin {0} af {1}|Rang {0} von {1}
Vejen er skyllet væk|Der Weg ist fortgespült
Vandet trækker sig først, når Stemmen i dybet er tavs|Das Wasser weicht erst, wenn die Stimme der Tiefe schweigt
Vejen ligger under vand|Der Weg liegt unter Wasser
Den dukker op, når Dronning Ysra er faldet|Er taucht auf, wenn Königin Ysra gefallen ist
Den druknede kyst|Ertrunkene Küste
Vandet står højere, end det må.|Das Wasser steht höher, als es darf.
Morgenrøden|Die Morgenröte
Et skib, der sejler videre uden hav.|Ein Schiff, das ohne Meer weitersegelt.
Lastrummet|Laderaum
Agterdækket|Achterdeck
Den sunkne by|Versunkene Stadt
Tårnene stikker op af vandet igen.|Die Türme ragen wieder aus dem Wasser.
Havneporten|Hafentor
De druknede gader|Ertrunkene Straßen
Klokkegården|Glockenhof
Dronningens sal|Saal der Königin
Hvidvidden|Weiße Weite
Solen er ikke stået op i dag.|Die Sonne ist heute nicht aufgegangen.
Ulvenes hi|Wolfsbau
Sporene går kun ind.|Die Spuren führen nur hinein.
Den blå gang|Blauer Gang
Hiet|Der Bau
Stjernetårnet|Sternenturm
Ingen har bygget det.|Niemand hat ihn gebaut.
Foden af tårnet|Fuß des Turms
Linsegangen|Linsengang
Uret i skyerne|Uhr in den Wolken
Det lyttende rum|Der lauschende Raum
Smuglernes sidste gemme|Letztes Schmugglerversteck
Den tørre lomme|Die trockene Tasche
Under kølen|Unter dem Kiel
Den sovende sprække|Die schlafende Spalte
Jægerens sidste lejr|Letztes Lager des Jägers
Under isen|Unter dem Eis
Nordlys|Nordlicht
Druknet|Ertrunkener
Klippekrabbe|Felsenkrabbe
Sirene|Sirene
Ankerbærer|Ankerträger
Rimulv|Reifwolf
Isgolem|Eisgolem
Stjernepræst|Sternenpriester
Kaptajn Rorik|Kapitän Rorik
Fenrisungen|Das Fenrisjunge
Dronning Ysra|Königin Ysra
Lytteren|Der Lauscher
Lokket|Gelockt
På ryggen!|Auf den Rücken!
Alle mand på dæk. Også dem uden ben.|Alle Mann an Deck. Auch die ohne Beine.
Passagerer betaler forud. Har du ikke mønt, tager jeg vejret fra dig.|Passagiere zahlen im Voraus. Hast du keine Münze, nehme ich dir den Atem.
Han sang for mig, før jeres første sten blev lagt.|Er sang für mich, bevor euer erster Stein gelegt wurde.
Hør, hvor stille her er. Hør det!|Hör, wie still es hier ist. Hör doch!
Du lugter af aske og klokkemetal. Hvad gjorde du ved ham?|Du riechst nach Asche und Glockenmetall. Was hast du ihm angetan?
"Hvem af os er dig?"|„Wer von uns bist du?“
"Bliv stille. Bliv her. Bliv min."|„Sei still. Sei hier. Sei mein.“
"Der er du. Jeg har holdt en plads."|„Da bist du ja. Ich habe dir einen Platz freigehalten.“
Tavs:|Verstummt:
Salt i brønden|Salz im Brunnen
Smag på vandet sammen med Edda|Koste das Wasser zusammen mit Edda
Hør på brønden. Den plejer at tie. I nat har den skvulpet.|Hör auf den Brunnen. Sonst schweigt er. Heute Nacht hat er geplätschert.
Smag på vandet. Salt. Vi bor fem dage fra havet.|Koste das Wasser. Salz. Wir wohnen fünf Tage vom Meer entfernt.
Stemmen talte ikke kun til os. Langt ude under vandet var der én, der sang tilbage. Nu hører hun ham ikke mere, og så kommer hun selv op for at finde ham. Vejen går gennem Slaggemarken og ned til kysten.|Die Stimme sprach nicht nur zu uns. Weit draußen unter dem Wasser sang jemand zurück. Jetzt hört sie die Stimme nicht mehr und kommt selbst herauf, um sie zu finden. Der Weg führt durch die Schlackefelder hinunter zur Küste.
Tre slukkede fyr|Drei erloschene Leuchtfeuer
Tænd de tre fyr på kysten|Entzünde die drei Leuchtfeuer an der Küste
Slukket fyr|Erloschenes Leuchtfeuer
Hvem tænder lys på min kyst? Er det dig, der har gjort ham tavs?|Wer macht Licht an meiner Küste? Hast du ihn zum Schweigen gebracht?
Han sang for mig hver nat i tusind år. Hvad sagde du til ham?|Er sang tausend Jahre lang jede Nacht für mich. Was hast du zu ihm gesagt?
Jeg kan se fyrene helt herfra. Folk er begyndt at gå væk fra vandet i stedet for ned i det.|Ich sehe die Leuchtfeuer bis hierher. Die Leute gehen jetzt vom Wasser weg statt hinein.
Der ligger en by derude. Den har ligget på bunden, siden længe før min oldemor blev født. Nu stikker tårnene op.|Da draußen liegt eine Stadt. Sie liegt auf dem Grund, schon lange bevor meine Urgroßmutter geboren wurde. Jetzt ragen die Türme heraus.
Havnefogeden|Der Hafenvogt
Fæld Havnefogeden ved byens port|Besiege den Hafenvogt am Stadttor
Min havnefoged. Han holdt porten lukket i tre hundrede år, og det var for jeres skyld.|Mein Hafenvogt. Er hielt das Tor dreihundert Jahre geschlossen, und er tat es euretwegen.
Kom så ned. Jeg vil se den, der har bragt tavsheden.|Dann komm herunter. Ich will sehen, wer die Stille gebracht hat.
De tre sluser|Die drei Schleusen
Luk de tre sluser i de druknede gader|Schließe die drei Schleusen in den Ertrunkenen Straßen
Slusehåndtag|Schleusenhebel
Vandet gør ikke ondt på dem. Det holder dem sammen.|Das Wasser tut ihnen nicht weh. Es hält sie zusammen.
Vi ringede også med klokker engang. Så holdt vi op. Så kom havet. Tænk over det.|Auch wir haben einst Glocken geläutet. Dann hörten wir auf. Dann kam das Meer. Denk darüber nach.
Brønden er faldet en alen. Børnene danser omkring den.|Der Brunnen ist eine Elle gefallen. Die Kinder tanzen um ihn herum.
Men hørte du, hvad hun sagde? De holdt op med at ringe, og så kom havet. Det var ikke hende, der sendte det.|Aber hast du gehört, was sie sagte? Sie hörten auf zu läuten, und dann kam das Meer. Sie hat es nicht geschickt.
Den druknede klokke|Die ertrunkene Glocke
Ring med den druknede klokke, og hold stand|Läute die ertrunkene Glocke und halte stand
Den klang. Jeg havde glemt den klang.|Dieser Klang. Ich hatte diesen Klang vergessen.
Kom op i min sal, og sig det til mig selv. Hvorfor måtte han ikke tale mere?|Komm in meinen Saal und sag es mir selbst. Warum durfte er nicht weiterreden?
Dronningen under havet|Die Königin unter dem Meer
Fæld Dronning Ysra|Besiege Königin Ysra
Han bad ikke om at måtte sove. Han larmede. Det var for jeres skyld.|Er bat nicht darum, schlafen zu dürfen. Er machte Lärm. Es war euretwegen.
Han ville have en mund, så han kunne råbe højere. Noget var begyndt at lytte.|Er wollte einen Mund, um lauter rufen zu können. Etwas hatte angefangen zu lauschen.
Der er noget i nord, som lytter. Det kan kun finde den, der er alene. Så længe han talte, og jeg sang, og I ringede, kunne det ikke skelne os fra hinanden.|Im Norden ist etwas, das lauscht. Es kann nur finden, wer allein ist. Solange er sprach, ich sang und ihr geläutet habt, konnte es uns nicht auseinanderhalten.
Nu er her helt stille. Hør selv. Det er ikke en god stilhed.|Jetzt ist es ganz still. Hör selbst. Es ist keine gute Stille.
Havets krone|Die Krone des Meeres
Vi ringer hver aften. Men én klokke er ikke nok mere.|Wir läuten jeden Abend. Aber eine Glocke reicht nicht mehr.
Du har hendes krone med. Den drypper stadig.|Du hast ihre Krone mitgebracht. Sie tropft noch.
Havet vil altid have en, der bærer den. Det behøver ikke være dig.|Das Meer will immer jemanden, der sie trägt. Das musst nicht du sein.
Giv havet kronen tilbage|Gib dem Meer die Krone zurück
Kronen synker, og for første gang i tusind år går tidevandet ud til tiden. De druknede lægger sig ned, én efter én.|Die Krone sinkt, und zum ersten Mal seit tausend Jahren kommt die Ebbe pünktlich. Die Ertrunkenen legen sich hin, einer nach dem anderen.
Havets fred: +3 liv i sekundet for altid.|Frieden des Meeres: für immer +3 Leben pro Sekunde.
Behold kronen|Behalte die Krone
Den passer. Det er næsten det værste ved den.|Sie passt. Das ist fast das Schlimmste an ihr.
Havets magt: +8 % skade og +20 mana for altid.|Macht des Meeres: für immer +8 % Schaden und +20 Mana.
Solen, der blev væk|Die Sonne, die ausblieb
Tal med Broder Aske om mørket|Sprich mit Bruder Aske über die Dunkelheit
Solen stod ikke op i morges. Jeg har siddet hele natten med vores gamle salmebog.|Die Sonne ist heute Morgen nicht aufgegangen. Ich saß die ganze Nacht über unserem alten Gesangbuch.
"Syng, til det bliver lyst. Syng, hvis du er alene. Den hører dem, der tier." Vi har sunget det forkert i tusind år. Det er ikke en salme. Det er en advarsel.|„Singt, bis es hell wird. Singt, wenn ihr allein seid. Es hört, wer schweigt.“ Tausend Jahre haben wir es falsch gesungen. Es ist kein Lied. Es ist eine Warnung.
Den tog solen. I mørke går folk hver for sig, og så er de nemme at finde.|Es hat die Sonne genommen. Im Dunkeln geht jeder für sich, und dann sind sie leicht zu finden.
Gå mod nord, forbi kysten. Der står et tårn derude, som ingen har bygget.|Geh nach Norden, an der Küste vorbei. Dort steht ein Turm, den niemand gebaut hat.
De frosne klokker|Die gefrorenen Glocken
Ring med de tre frosne klokker på Hvidvidden|Läute die drei gefrorenen Glocken auf der Weißen Weite
Frossen klokke|Gefrorene Glocke
"Hvorfor hvisker du ikke tilbage? Alle de andre gjorde det."|„Warum flüsterst du nicht zurück? Alle anderen haben es getan.“
"Så er vi alene hernede."|„Dann sind wir hier unten allein.“
Vi kan høre klokkerne helt hertil. Alle ringer med, hvad de har. Gryder, spande, Broks hammer.|Wir hören die Glocken bis hierher. Alle läuten mit, was sie haben. Töpfe, Eimer, Broks Hammer.
Det er den værste musik, jeg har hørt. Den bliver ved, til du er hjemme.|Es ist die schlimmste Musik, die ich je gehört habe. Sie geht weiter, bis du zu Hause bist.
Stjernetyderen|Die Sternendeuterin
Fæld Stjernetyder Ormhild på Hvidvidden|Besiege Sternendeuterin Ormhild auf der Weißen Weite
Stjernetyder Ormhild|Sternendeuterin Ormhild
"Vi ville bare vide, om der var nogen derude." Det sagde hun, den første nat.|„Wir wollten nur wissen, ob da draußen jemand ist.“ Das sagte sie in der ersten Nacht.
Hun talte ikke til mig. Men jeg hørte det.|Sie sprach nicht mit mir. Aber ich habe es gehört.
Linserne|Die Linsen
Vend de tre linser væk fra jorden|Drehe die drei Linsen von der Erde weg
Stjernelinse|Sternenlinse
"Når du går ned, så tæl trinene. Når du går op, så lad være."|„Wenn du hinuntergehst, zähl die Stufen. Wenn du hinaufgehst, lass es.“
"Jeg savner at høre klokken."|„Ich vermisse den Klang der Glocke.“
Den sagde mine egne ord til dig. Dem sagde jeg ved bålet for en uge siden.|Es hat dir meine eigenen Worte gesagt. Die habe ich vor einer Woche am Feuer gesagt.
Den har hørt alt, hvad vi har sagt til hinanden. Så lad den også høre det her: Vi er stadig mange.|Es hat alles gehört, was wir je zueinander gesagt haben. Dann soll es auch das hören: Wir sind immer noch viele.
Træk stjerneuret op, og hold stand|Zieh die Sternenuhr auf und halte stand
Stjerneuret|Die Sternenuhr
Solen! Det er kun en stribe, men den er der. Børnene står på taget og råber til den.|Die Sonne! Es ist nur ein Streifen, aber sie ist da. Die Kinder stehen auf dem Dach und rufen ihr zu.
Tårnet er kortere nu. Den sidste etage er den, hvor den selv bor.|Der Turm ist jetzt kürzer. Auf der letzten Etage wohnt es selbst.
Få Lytteren til at lukke ørerne|Bring den Lauscher dazu, nicht mehr zu lauschen
"Er der nogen?"|„Ist da jemand?“
Det var det første, jeg sagde, og det var mine egne ord. Ingen svarede. Så begyndte jeg at lytte.|Das war das Erste, was ich je sagte, und es waren meine eigenen Worte. Niemand antwortete. Da begann ich zu lauschen.
I var så mange på én gang. Jeg ville bare høre jer én ad gangen.|Ihr wart so viele auf einmal. Ich wollte euch nur einen nach dem anderen hören.
Den, der lyttede|Der Lauschende
Så det var alt. Noget, der råbte ud i mørket og aldrig fik svar.|Das war also alles. Etwas, das ins Dunkel rief und nie eine Antwort bekam.
Det lytter stadig, meget svagt. Hvad vil du sige til det?|Es lauscht noch, ganz schwach. Was willst du ihm sagen?
Fortæl den en historie|Erzähl ihm eine Geschichte
Du sætter dig ved bålet og begynder forfra: Klokken i Askeklostret har ringet hver nat i tusind år. Langt mod nord er der nogen, der holder vejret for at høre resten.|Du setzt dich ans Feuer und fängst von vorn an: Die Glocke im Aschenkloster hat tausend Jahre lang jede Nacht geläutet. Weit im Norden hält jemand den Atem an, um den Rest zu hören.
En, der lytter: +15 % erfaring og +20 % chance for sjældne fund for altid.|Jemand, der zuhört: für immer +15 % Erfahrung und +20 % Chance auf seltene Funde.
Sig ingenting|Sag nichts
Du siger ikke noget. Efter lang tid lukker det sig som et øje. Natten over Askeporten er igen kun en nat.|Du sagst nichts. Nach langer Zeit schließt es sich wie ein Auge. Die Nacht über Aschentor ist wieder nur eine Nacht.
Stilhedens styrke: +10 % skade og +4 % kritisk chance for altid.|Stärke der Stille: für immer +10 % Schaden und +4 % kritische Chance.
En dronning under havet sang med Stemmen hver nat i tusind år. Nu er den tavs, og hun leder efter grunden.|Eine Königin unter dem Meer sang tausend Jahre lang jede Nacht mit der Stimme. Jetzt schweigt die Stimme, und die Königin sucht den Grund.
Byen holdt op med at ringe med sine klokker. Så kom havet. Det var ikke hende, der sendte det.|Die Stadt hörte auf, ihre Glocken zu läuten. Dann kam das Meer. Sie hat es nicht geschickt.
Den kan kun finde den, der er alene. Stemmen, dronningen og klokkerne larmede for at gemme os alle sammen.|Es kann nur finden, wer allein ist. Die Stimme, die Königin und die Glocken lärmten, um uns alle zu verstecken.
Den har ingen egne ord. Den gentager kun det, den har hørt andre sige.|Es hat keine eigenen Worte. Es wiederholt nur, was es andere sagen hörte.
Den bor øverst i tårnet, og den har hørt alt, hvad I har sagt ved bålet.|Es wohnt ganz oben im Turm und hat alles gehört, was ihr am Feuer gesagt habt.
Den råbte engang ud i mørket, og ingen svarede. Nu venter den på, hvad du vil sige.|Es rief einst ins Dunkel, und niemand antwortete. Jetzt wartet es darauf, was du sagen willst.
Told|Zoll
Der ligger tre kister på kysten, som aldrig blev fortoldet. Jeg vil gerne rette op på den fejl.|An der Küste liegen drei Truhen, die nie verzollt wurden. Diesen Fehler möchte ich gern beheben.
Ufortoldet kiste|Unverzollte Truhe
Find de ufortoldede kister|Finde die unverzollten Truhen
Fuldt lovligt nu. Næsten.|Jetzt ist alles legal. Fast.
Skibsnagler|Schiffsnägel
De druknede har nagler i støvlerne. Det er godt jern, som har været under vand i hundrede år. Skaf mig otte.|Die Ertrunkenen haben Nägel in den Stiefeln. Gutes Eisen, das hundert Jahre unter Wasser lag. Besorg mir acht.
Tag skibsnagler fra de druknede|Nimm den Ertrunkenen Schiffsnägel ab
Det ruster ikke mere. Det har rustet færdig.|Das rostet nicht mehr. Das ist fertig gerostet.
Forsangersken|Die Vorsängerin
Der er én, der synger for de andre under vandet. Hun synger rent. Det er derfor, de følger hende ned.|Da ist eine, die den anderen unter Wasser vorsingt. Sie singt sauber. Deshalb folgen sie ihr hinunter.
Nu synger de hver sin melodi. Det er meget bedre.|Jetzt singt jeder seine eigene Melodie. Das ist viel besser.
Den, der gik forrest|Der Vorderste
Hver flok har en, der går forrest. Jeg har jaget den ulv i elleve vintre. Jeg er for gammel til sneen nu.|Jedes Rudel hat einen, der vorangeht. Diesen Wolf jage ich seit elf Wintern. Jetzt bin ich zu alt für den Schnee.
Elleve Vintre|Elf Winter
Hun var smuk, ikke? Sig, at hun var smuk.|Sie war schön, nicht wahr? Sag, dass sie schön war.
Is i essen|Eis in der Esse
Jeg har hørt, at isgolemer har en kerne, der ikke kan smelte. Jeg vil se, hvem der giver op først. Den eller min esse.|Ich habe gehört, Eisgolems haben einen Kern, der nicht schmilzt. Ich will sehen, wer zuerst aufgibt. Er oder meine Esse.
Tag iskerner fra isgolemer|Nimm den Eisgolems Eiskerne ab
Uafgjort. Det er første gang.|Unentschieden. Das ist das erste Mal.
De, der gik først|Die zuerst gingen
En lille flok munke gik mod nord for at finde solen. Det er længe siden. Læg en hånd på dem, hvis du ser dem.|Eine kleine Schar Mönche ging nach Norden, um die Sonne zu suchen. Das ist lange her. Leg ihnen eine Hand auf, wenn du sie siehst.
En frossen munk|Ein gefrorener Mönch
Find munkene i sneen|Finde die Mönche im Schnee
De var kun en dagsrejse fra tårnet. Tak, fordi du gik resten af vejen.|Sie waren nur eine Tagesreise vom Turm entfernt. Danke, dass du den Rest des Weges gegangen bist.
Det var her, han plejede at svare mig. Nu er der kun måger.|Hier hat er mir immer geantwortet. Jetzt sind da nur Möwen.
Rorik sejlede ud for at finde ham. Han leder stadig.|Rorik segelte aus, um ihn zu finden. Er sucht noch immer.
Tør dine fødder. Her boede fire tusind.|Wisch dir die Füße ab. Hier wohnten viertausend.
"Kom ind. Det er kun regnen."|„Komm herein. Es ist nur der Regen.“
"Stille. Den hører os."|„Still. Es hört uns.“
"Hallo? Hallo?"|„Hallo? Hallo?“
Læg dig ned. Vandet bærer dig.|Leg dich hin. Das Wasser trägt dich.
Du kan blive her. Her er plads til alle.|Du kannst hierbleiben. Hier ist Platz für alle.
Endnu en, der tier.|Noch jemand, der schweigt.
"Mor? Er det dig?"|„Mutter? Bist du das?“
"Det var ikke meningen, at det skulle være sådan."|„So war das nicht gedacht.“
"Læg dig ned. Jeg skal nok sige det til dem deroppe."|„Leg dich hin. Ich sage es denen da oben schon.“
Hvert femte slag sender en bølge ud foran dig, som skubber alle væk.|Jeder fünfte Schlag schickt eine Welle vor dir los, die alle wegstößt.
Et halvt sekund efter hver evne slår et ekko ned, dér hvor du stod.|Eine halbe Sekunde nach jeder Fertigkeit schlägt dort, wo du standest, ein Echo ein.
Når du parerer, trækker kæder alle fjender i nærheden ind til dig.|Wenn du parierst, ziehen Ketten alle Feinde in der Nähe zu dir.
Ysras tidevand|Ysras Gezeiten
Havnefogedens anker|Anker des Hafenvogts
Trefork af koral|Dreizack aus Koralle
Den, der høster havet|Wer das Meer erntet
Harpens sidste streng|Die letzte Saite der Harfe
To skår af natten|Zwei Scherben der Nacht
Det sidste klokkeslag|Der letzte Glockenschlag
Stjernetyderens stav|Stab der Sternendeuterin
Den tavse måne|Der stumme Mond
Buen, der lytter|Der Bogen, der lauscht
Dykkerens hjelm|Taucherhelm
Rebslagerens greb|Griff des Seilers
Rimulvens poter|Pfoten des Reifwolfs
Ringen, der svarer|Der Ring, der antwortet
Stjernetyderens øje|Auge der Sternendeuterin
Den gik i land for at finde nogen at holde i hånden.|Er kam an Land, um jemanden zu finden, der ihm die Hand hält.
Får den fat i dig, bliver du langsom. Slå først, eller rul fri.|Packt er dich, wirst du langsam. Schlag zuerst zu oder rolle dich frei.
Den har boet i en rustning. Nu er den en rustning.|Sie hat in einer Rüstung gewohnt. Jetzt ist sie eine Rüstung.
Skallen holder til det meste. Et tungt slag eller en parade vender den om på ryggen.|Der Panzer hält fast alles ab. Ein schwerer Schlag oder eine Parade wirft sie auf den Rücken.
Hun synger om et sted, der er varmt. Det passer ikke.|Sie singt von einem Ort, der warm ist. Das stimmt nicht.
Ringen viser, hvor langt sangen når. Rul, når den lukker sig, så slipper den dig.|Der Kreis zeigt, wie weit der Gesang reicht. Rolle, wenn er sich schließt, dann lässt er dich los.
Han kastede anker, da skibet sank. Han har ikke sluppet det siden.|Er warf den Anker, als das Schiff sank. Seitdem hat er ihn nicht losgelassen.
Kæden flyver i en lige linje. Gå til siden, eller rul igennem den.|Die Kette fliegt in gerader Linie. Geh zur Seite oder rolle hindurch.
Flokken jager i en ring. Den, du ser, er ikke den, der springer.|Das Rudel jagt im Kreis. Der, den du siehst, ist nicht der, der springt.
Kommer mange på én gang, men tåler ikke meget.|Kommt in großer Zahl, hält aber nicht viel aus.
En gletsjer, der huskede, at den engang var en mand.|Ein Gletscher, der sich erinnerte, einmal ein Mensch gewesen zu sein.
Når den falder, springer den i stykker. Gå væk fra ringen.|Wenn er fällt, zerspringt er. Geh aus dem Kreis.
Han peger på en stjerne, og stjernen ser ned.|Er zeigt auf einen Stern, und der Stern schaut herab.
Lyset følger efter dig, men det er langsommere, end du er.|Das Licht folgt dir, aber es ist langsamer als du.
Kaptajn Rorik har aldrig indrømmet, at Morgenrøden sank.|Kapitän Rorik hat nie zugegeben, dass die Morgenröte gesunken ist.
Rul gennem kæden. Lader du den ramme, står du lige foran ham.|Rolle durch die Kette. Trifft sie dich, stehst du direkt vor ihm.
Den er kun en unge. Ingen har fundet moderen.|Es ist nur ein Junges. Niemand hat die Mutter gefunden.
Løber den ind i en mur, har du god tid.|Läuft es gegen eine Wand, hast du viel Zeit.
Dronning Ysra regerede en by. Så regerede hun en havbund.|Königin Ysra regierte eine Stadt. Dann regierte sie einen Meeresgrund.
Der er altid ét hul i bølgen. Find det, før du slår.|In der Welle ist immer eine Lücke. Finde sie, bevor du zuschlägst.
Den har hørt alt, hvad der nogensinde er sagt. Ingen har sagt noget til den.|Er hat alles gehört, was je gesagt wurde. Niemand hat je etwas zu ihm gesagt.
Den slår dér, hvor du lige har stået. Bliv aldrig stående.|Er schlägt dort zu, wo du gerade noch standest. Bleib nie stehen.
Perlekongen|Der Perlenkönig
Han har samlet på dem hele livet. Den sidste er han selv.|Er hat sie sein Leben lang gesammelt. Die letzte ist er selbst.
Fimbul|Fimbul
Vinteren, før den blev til en årstid.|Der Winter, bevor er zu einer Jahreszeit wurde.
Rustning og saltvand. Det bliver en dyr tur.|Rüstung und Salzwasser. Das wird ein teurer Ausflug.
De har stadig fane på tårnet. Den hænger opad i vandet.|Sie haben noch eine Fahne auf dem Turm. Im Wasser hängt sie nach oben.
Jeg har sovet i sne før. Det gør man kun én gang.|Ich habe schon im Schnee geschlafen. Das macht man nur einmal.
Hvem bygger et tårn uden dør? Åh. Der er døren.|Wer baut einen Turm ohne Tür? Ach. Da ist die Tür.
Havet tog dem og gav dem igen. Det kender jeg godt.|Das Meer nahm sie und gab sie zurück. Das kenne ich gut.
Ingen af dem husker deres navn. Jeg har prøvet at spørge.|Keiner von ihnen weiß seinen Namen noch. Ich habe versucht zu fragen.
Kulden kan jeg ikke mærke. Det er næsten det værste.|Die Kälte spüre ich nicht. Das ist fast das Schlimmste.
Tal lavt. Nej. Tal højt. Hele tiden.|Sprich leise. Nein. Sprich laut. Die ganze Zeit.
Her plejede vi at velsigne bådene.|Hier haben wir immer die Boote gesegnet.
Se, de havde et kapel. Bænkene er fulde.|Sieh nur, sie hatten eine Kapelle. Die Bänke sind voll.
Lad os synge. Jeg mener det. Nu.|Lass uns singen. Ich meine es ernst. Jetzt.
Der står noget på væggen. Det er alt, hvad jeg har sagt i dag.|Da steht etwas an der Wand. Es ist alles, was ich heute gesagt habe.
(Den prøver at skræmme en krabbe. Krabben vinder.)|(Versucht, eine Krabbe zu erschrecken. Die Krabbe gewinnt.)
(Den går på loftet, hvor der er tørt.)|(Läuft an der Decke, wo es trocken ist.)
Klik. (Den er kravlet ind under din kappe.)|Klick. (Ist unter deinen Umhang gekrochen.)
(Den siger ingenting. Det gør den ellers altid.)|(Sagt nichts. Sonst tut sie das immer.)
Et kryds på Den druknede kyst|Ein Kreuz an der Ertrunkenen Küste
Et kryds på Hvidvidden|Ein Kreuz auf der Weißen Weite
Tavs: {0}|Verstummt: {0}
Valg|Entscheidungen
Du har ingen eliksir|Du hast keinen Trank
Guld|Gold
Halvdan|Halvdan
Signe|Signe
Agnes|Agnes
Torben|Torben
Karl|Karl
Rigmor|Rigmor
Folkene ved ovnen|Die Leute am Ofen
Passageren|Die Passagierin
Lyt|Hör zu
Fra ovnen|Vom Ofen
Røveren ved vejen|Der Räuber am Weg
Vent. Jeg ved godt, hvad jeg er. Men det gør ondt.|Warte. Ich weiß, was ich bin. Aber es tut weh.
Forbind ham|Verbinde ihn
Koster en eliksir|Kostet einen Trank
Halvdan. Sådan hedder jeg. Jeg glemmer det ikke. Det her, mener jeg.|Halvdan. So heiße ich. Das vergesse ich nicht. Das hier, meine ich.
Du brugte din eliksir på en røver.|Du hast deinen Trank für einen Räuber verbraucht.
Halvdan stod ved vejen i Slaggemarken, da du kom. Nu bor han i lejren og passer på alles punge.|Halvdan stand in den Schlackefeldern am Weg, als du kamst. Jetzt wohnt er im Lager und passt auf alle Geldbeutel auf.
Tag hans pung|Nimm seinen Geldbeutel
Min søster finder dig. Hun finder altid folk.|Meine Schwester findet dich. Sie findet immer alle.
Du tog hans pung og gik.|Du nahmst seinen Geldbeutel und gingst.
Signe ventede på dig i Den døde skov. Hun ville have sin brors pung tilbage.|Signe wartete im Toten Wald auf dich. Sie wollte den Geldbeutel ihres Bruders zurück.
To bure, én nøgle|Zwei Käfige, ein Schlüssel
To bure. Én nøgle, og den er rustet næsten igennem. Den holder til én lås.|Zwei Käfige. Ein Schlüssel, und der ist fast durchgerostet. Er hält für ein Schloss.
Hun kan brygge|Sie kann brauen
Tak. Jeg brygger det stærkeste, jeg kan. Det skal jo bruges til noget, at det blev mig.|Danke. Ich braue das Stärkste, was ich kann. Es muss ja zu etwas gut sein, dass du mich gewählt hast.
Du låste Agnes ud. Nøglen knækkede.|Du hast Agnes herausgelassen. Der Schlüssel zerbrach.
Agnes brygger i lejren: +1 eliksir. Torben gik igen i Glødedybet, til du fandt ham.|Agnes braut im Lager: +1 Trank. Torben spukte in der Gluttiefe, bis du ihn fandest.
Han kan smede|Er kann schmieden
Jeg er stærk. Jeg kan bære. Sig, hvad jeg skal bære.|Ich bin stark. Ich kann tragen. Sag mir, was ich tragen soll.
Du låste Torben ud. Nøglen knækkede.|Du hast Torben herausgelassen. Der Schlüssel zerbrach.
Torben hjælper Brok: smedjen er 15 % billigere. Agnes gik igen i Glødedybet, til du fandt hende.|Torben hilft Brok: Die Schmiede ist 15 % billiger. Agnes spukte in der Gluttiefe, bis du sie fandest.
Den gamle eg|Die alte Eiche
Egen lever stadig. Den er den eneste herinde, der gør.|Die Eiche lebt noch. Sie ist die Einzige hier drin.
Vand den|Gieße sie
Et enkelt blad folder sig ud. Resten af skoven holder vejret.|Ein einziges Blatt entfaltet sich. Der Rest des Waldes hält den Atem an.
Du gav den gamle eg din eliksir.|Du gabst der alten Eiche deinen Trank.
Under egen står der nu altid et alter, og lysende sporer driver gennem skoven.|Unter der Eiche steht jetzt immer ein Altar, und leuchtende Sporen treiben durch den Wald.
Brænd den|Verbrenne sie
Ilden tager skoven med|Das Feuer nimmt den Wald mit
Ilden springer fra træ til træ. Det hvisker ikke længere. Det skriger.|Das Feuer springt von Baum zu Baum. Es flüstert nicht mehr. Es schreit.
Du brændte den gamle eg.|Du hast die alte Eiche verbrannt.
Den døde skov brænder stadig. Alt derinde har mistet en femtedel af sit liv.|Der Tote Wald brennt noch immer. Alles darin hat ein Fünftel seines Lebens verloren.
Vi må ikke gå. Går ilden ud, kommer han op efter os.|Wir dürfen nicht gehen. Geht das Feuer aus, kommt er herauf und holt uns.
Sluk ovnen|Lösche den Ofen
Så kan de gå|Dann können sie gehen
Er det sandt? Bare gå? Hvilken vej er der, hvor det ikke er varmt?|Wirklich? Einfach gehen? In welcher Richtung ist es nicht heiß?
Du slukkede ovnen, og de gik.|Du hast den Ofen gelöscht, und sie gingen.
Folkene fra ovnen bor i lejren. Tre af dem fulgte med dig ned til Klokkens bund.|Die Leute vom Ofen wohnen im Lager. Drei von ihnen gingen mit dir hinab zum Grund der Glocke.
Tag jernet|Nimm das Eisen
Støv og en rune|Staub und eine Rune
Nå. Så fortsætter vi. Der er jo ild endnu.|Nun gut. Dann machen wir weiter. Es ist ja noch Feuer da.
Du tog jernet og lod ovnen brænde.|Du nahmst das Eisen und ließt den Ofen brennen.
Kharn gav dem rustning på. De stod i Glødedybet og kendte dig igen.|Kharn steckte sie in Rüstungen. Sie standen in der Gluttiefe und erkannten dich wieder.
Den sidste passager|Die letzte Passagierin
Undskyld. Er det her, man venter på færgen?|Entschuldigung. Wartet man hier auf die Fähre?
Giv hende en lygte|Gib ihr eine Laterne
Så kan hun finde hjem|Dann findet sie nach Hause
Så lys! Nu kan jeg se gaden. Jeg bor lige derhenne, under vandet.|Wie hell! Jetzt sehe ich die Straße. Ich wohne gleich da drüben, unter dem Wasser.
Du gav hende en lygte.|Du gabst ihr eine Laterne.
Hun gik foran dig i Den sunkne by. Hvor hun har været, kan du se hele kortet.|Sie ging in der Versunkenen Stadt vor dir her. Wo sie war, siehst du die ganze Karte.
Vis hende vandet|Zeig ihr das Wasser
Der kommer ingen færge|Es kommt keine Fähre
Nå. Det var det, jeg var bange for.|Ach. Genau das habe ich befürchtet.
Du sagde, at der ikke kom nogen færge.|Du sagtest ihr, dass keine Fähre kommt.
Hun lærte at synge. Hun ventede på dig i Klokkegården.|Sie lernte singen. Sie wartete im Glockenhof auf dich.
Spilledåsen|Die Spieluhr
En spilledåse på bunden af en by. Den spiller stadig, meget langsomt.|Eine Spieluhr auf dem Grund einer Stadt. Sie spielt noch, ganz langsam.
Lad den spille|Lass sie spielen
Byen lytter til den|Die Stadt lauscht ihr
Oppe over dig bliver der stille i gaderne. De lytter.|Über dir wird es still in den Straßen. Sie lauschen.
Du trak spilledåsen op og lod den stå.|Du zogst die Spieluhr auf und ließt sie stehen.
De druknede i byen ser dig først, når du er tæt på. De hører efter noget andet.|Die Ertrunkenen in der Stadt bemerken dich erst, wenn du nah bist. Sie lauschen auf etwas anderes.
Knus den|Zerschlage sie
Der er perler i låget|Im Deckel sind Perlen
Den sagde aldrig den sidste tone. Et sted oppe i byen rejser nogen sig.|Den letzten Ton hat sie nie gespielt. Irgendwo oben in der Stadt steht jemand auf.
Du knuste spilledåsen og tog perlerne.|Du hast die Spieluhr zerschlagen und die Perlen genommen.
Det var Ysras. Hun havde mere liv, da du nåede op til hende, og hun gav mere fra sig.|Sie gehörte Ysra. Als du bei ihr ankamst, hatte sie mehr Leben und gab auch mehr her.
Ulven i saksen|Der Wolf in der Falle
En ung rimulv sidder fast i en saks. Den knurrer, men den kigger på dine hænder.|Ein junger Reifwolf sitzt in einer Falle fest. Er knurrt, aber er schaut auf deine Hände.
Åbn saksen|Öffne die Falle
Den kan bide|Er könnte beißen
Den slikker poten. Så kigger den på dig, længere end en ulv plejer.|Er leckt sich die Pfote. Dann sieht er dich an, länger, als ein Wolf es sonst tut.
Du åbnede saksen.|Du hast die Falle geöffnet.
Den fulgte dig ind i Ulvenes hi og hele vejen op i tårnet.|Er folgte dir in den Wolfsbau und bis ganz nach oben in den Turm.
Tag skindet|Nimm das Fell
Det er varme støvler. Langt væk bliver der hylet, længe.|Es sind warme Stiefel. Weit weg heult etwas, lange.
Du tog skindet og fik et par gode støvler.|Du nahmst das Fell und bekamst ein Paar gute Stiefel.
Fenrisungen kunne lugte støvlerne. Den havde mere liv og ventede ikke på dig.|Das Fenrisjunge roch die Stiefel. Es hatte mehr Leben und wartete nicht auf dich.
Din egen stemme|Deine eigene Stimme
"Er du der stadig? Svar mig. Jeg er jo bare dig."|„Bist du noch da? Antworte mir. Ich bin doch nur du.“
Svar den|Antworte ihr
Så kender den dig|Dann kennt sie dich
"Tak. Nu ved jeg, hvordan du lyder."|„Danke. Jetzt weiß ich, wie du klingst.“
Du svarede din egen stemme.|Du hast deiner eigenen Stimme geantwortet.
Dit eget billede ventede i Uret i skyerne. Men Lytteren kunne ikke længere tage dine evner fra dig.|Dein Ebenbild wartete in der Uhr in den Wolken. Aber der Lauscher konnte dir deine Fertigkeiten nicht mehr nehmen.
Et evnepoint|Ein Fertigkeitspunkt
Linsen drejer lidt på hovedet. Så ser den væk.|Die Linse neigt ein wenig den Kopf. Dann schaut sie weg.
Du lod den spørge.|Du hast sie fragen lassen.
Du lærte noget af stilheden. Det gjorde Lytteren også: Den tog dine evner i længere tid.|Du hast etwas von der Stille gelernt. Der Lauscher auch: Er nahm dir deine Fertigkeiten für längere Zeit.
Abbedens sal er stille. Der brænder lys, og der står altid et alter.|Im Saal des Abts ist es still. Kerzen brennen, und dort steht immer ein Altar.
Morvars skygge går igen i Abbedens sal. Den vil have sin kraft tilbage.|Morvars Schatten spukt im Saal des Abts. Er will seine Kraft zurück.
Brok tager halv pris og nynner, når han tror, at ingen hører det.|Brok nimmt den halben Preis und summt, wenn er glaubt, dass es niemand hört.
Brok ved det godt. Han venter på, at du selv siger det.|Brok weiß es. Er wartet darauf, dass du es selbst sagst.
Klokken ringer over Askeporten hver aften, når solen går ned.|Die Glocke läutet jeden Abend über Aschentor, wenn die Sonne untergeht.
Stjernerne står tættere over Askeporten nu, og der falder flere af dem.|Die Sterne stehen jetzt dichter über Aschentor, und mehr von ihnen fallen.
Havet er roligt. På kysten er en tredjedel af de druknede gået hjem.|Das Meer ist ruhig. An der Küste ist ein Drittel der Ertrunkenen heimgegangen.
De druknede på kysten bøjer hovedet for dig. De slår kun, hvis du slår først.|Die Ertrunkenen an der Küste verneigen sich vor dir. Sie schlagen nur zu, wenn du zuerst zuschlägst.
Hver nat er der nogen langt mod nord, der holder vejret, når I fortæller historier.|Jede Nacht hält weit im Norden jemand den Atem an, wenn ihr Geschichten erzählt.
Natten er kun en nat. Du hører selv, hvor stille den er.|Die Nacht ist nur eine Nacht. Du hörst selbst, wie still sie ist.
Jeg passer på pungene. Ja, jeg kan selv høre det.|Ich passe auf die Geldbeutel auf. Ja, ich höre es selbst.
Signe skriver, at jeg er blevet kedelig. Det er det pæneste, hun har skrevet.|Signe schreibt, ich sei langweilig geworden. Das ist das Netteste, was sie je geschrieben hat.
Hvis nogen mangler en ske, så er det ikke mig.|Falls jemandem ein Löffel fehlt: Ich war's nicht.
Torben havde en bror. Jeg tænker på det hver dag.|Torben hatte einen Bruder. Ich denke jeden Tag daran.
Drik det hurtigt. Det er bedst, hvis man ikke når at smage det.|Trink es schnell. Am besten ist es, wenn man es gar nicht erst schmeckt.
Brok siger, at jeg slår skævt. Han siger det hver dag. Han siger det pænt.|Brok sagt, ich schlage schief. Er sagt es jeden Tag. Er sagt es freundlich.
Agnes sang for mig dernede. Gennem tremmerne.|Agnes hat dort unten für mich gesungen. Durch die Gitter.
Her er koldt om morgenen. Det er vidunderligt.|Morgens ist es hier kalt. Es ist wunderbar.
Vi vågner stadig for at passe ilden. Så husker vi det.|Wir wachen immer noch auf, um nach dem Feuer zu sehen. Dann fällt es uns ein.
Ingen har råbt ad os i dag.|Heute hat uns niemand angeschrien.
Halvdan går med dig|Halvdan geht mit dir
Du ser træt ud. Jeg går med her igennem. Så er vi lige.|Du siehst müde aus. Ich gehe hier mit dir durch. Dann sind wir quitt.
Du tog min brors pung. Nu tager jeg din.|Du hast meinem Bruder den Geldbeutel genommen. Jetzt nehme ich deinen.
Han var ikke engang en god røver. Han var bare min bror.|Er war nicht mal ein guter Räuber. Er war nur mein Bruder.
Agnes, der blev tilbage|Agnes, die zurückblieb
Torben, der blev tilbage|Torben, der zurückblieb
Der var kun én nøgle. Jeg har talt det efter mange gange.|Es gab nur einen Schlüssel. Ich habe oft nachgezählt.
Hils Agnes. Sig, at det var i orden.|Grüß Agnes von mir. Sag ihr, es war in Ordnung.
Hils Torben. Sig, at det var i orden.|Grüß Torben von mir. Sag ihm, es war in Ordnung.
Vi holder trappen. Gå du ned og sluk den sidste ild.|Wir halten die Treppe. Geh du hinunter und lösche das letzte Feuer.
Formanden fra ovnen|Der Vorarbeiter vom Ofen
En af folkene ved ovnen|Einer der Leute vom Ofen
Det er dig med jernet. Vi husker dine støvler.|Du bist das mit dem Eisen. Wir erinnern uns an deine Stiefel.
Så fik vi fri alligevel.|Dann hatten wir ja doch noch frei.
Kom, jeg går foran. Pas på trinnet. Der er et trin.|Komm, ich gehe vor. Pass auf die Stufe auf. Da ist eine Stufe.
Der kom ingen færge. Så lærte jeg at synge efter den.|Es kam keine Fähre. Da lernte ich, nach ihr zu singen.
Er det dig? Så kan jeg vist godt gå nu.|Bist du das? Dann kann ich jetzt wohl gehen.
Min fader gav mig den dåse. Den kunne tre melodier.|Mein Vater hat mir diese Spieluhr geschenkt. Sie konnte drei Melodien.
Et sted bag dig knaser det i sneen. Ulven fra saksen er fulgt med.|Irgendwo hinter dir knirscht der Schnee. Der Wolf aus der Falle ist dir gefolgt.
Den har allerede lugtet dine støvler.|Es hat deine Stiefel schon gerochen.
Dit eget billede|Dein Ebenbild
"Jeg har øvet mig på dig hele natten."|„Ich habe dich die ganze Nacht geübt.“
"Så er der kun én tilbage. Hvem af os var det?"|„Dann ist nur noch einer übrig. Wer von uns war es?“
Morvars skygge|Morvars Schatten
Du har noget, der er mit.|Du hast etwas, das mir gehört.
Nogen har fyldt dine flasker|Jemand hat deine Flaschen gefüllt
Nogen har lagt noget til dig ved ilden|Jemand hat dir etwas ans Feuer gelegt
Du var dernede. Du så ham. Du behøver ikke sige noget.|Du warst da unten. Du hast ihn gesehen. Du musst nichts sagen.
Sådan ser de på dig|So sehen sie dich
Den milde|Mild
Folk lægger små gaver til dig ved ilden.|Die Leute legen dir kleine Geschenke ans Feuer.
Den hårde|Hart
Fjender med under 35 % liv tager 12 % mere skade. De er bange for dig.|Feinde unter 35 % Leben erleiden 12 % mehr Schaden. Sie haben Angst vor dir.
Midt imellem|Dazwischen
Ingen ved helt, hvor de har dig.|Niemand weiß so recht, woran er bei dir ist.
Hård|Hart
Mild|Mild
Valg ude i verden træffer du ved at stille dig i en af de to cirkler. {0} af {1} er truffet.|Entscheidungen draußen in der Welt triffst du, indem du dich in einen der zwei Kreise stellst. {0} von {1} sind getroffen.
Det, du har valgt|Was du gewählt hast
Det er ikke glemt.|Es ist nicht vergessen.
Du har ikke truffet nogen store valg endnu.|Du hast noch keine großen Entscheidungen getroffen.
+{0} støv|+{0} Staub
Spring over|Überspringen
Næste|Weiter
Spring slutningen over|Ende überspringen
Korte filmscener|Kurze Filmszenen
Se slutningen igen|Das Ende noch einmal sehen
Slutningen kan ses igen hjemme i lejren.|Das Ende kannst du im Lager noch einmal sehen.
Han lånte dybet en klokke. Det beholdt hans mund.|Er lieh der Tiefe eine Glocke. Sie behielt seinen Mund.
Broks bror. Han lovede sig selv, at det kun var for en tid.|Broks Bruder. Er versprach sich selbst, es sei nur für eine Weile.
Den har kaldt på dig fra den første nat|Sie ruft dich seit der ersten Nacht
Færgen sejler stadig. Den tager bare ingen med hjem.|Die Fähre fährt noch. Sie bringt nur niemanden mehr heim.
Hun sang, så noget værre ikke skulle høre jer|Sie sang, damit euch nichts Schlimmeres hört
Vinteren har fået tænder|Der Winter hat Zähne bekommen
Den løfter hovedet. Sneen holder op med at falde.|Es hebt den Kopf. Der Schnee hört auf zu fallen.
Den har hørt alt, hvad du har sagt ved bålet|Er hat alles gehört, was du am Feuer gesagt hast
Den bar klokken op ad skrænten og fik aldrig lov at hvile|Er trug die Glocke den Hang hinauf und durfte nie ruhen
Den er ældre end skoven, den holder fast i|Sie ist älter als der Wald, an dem sie sich festhält
Alt det, Kharn smed væk|Alles, was Kharn wegwarf
De døde på Gravmarken ligger stille nu. Nogen har plantet noget mellem stenene.|Die Toten auf den Grabfeldern liegen jetzt still. Jemand hat etwas zwischen die Steine gepflanzt.
På Gravmarken er der stadig fodspor om morgenen. De går samme vej som dig.|Auf den Grabfeldern sind morgens noch Fußspuren. Sie gehen denselben Weg wie du.
Halvdan går vejen igennem hver aften med en lygte, hvis nogen er faret vild.|Halvdan geht den Weg jeden Abend mit einer Laterne ab, falls sich jemand verlaufen hat.
Huset ved vejen er tomt. Folk siger, at der boede to søskende.|Das Haus am Weg ist leer. Man sagt, dort wohnten Bruder und Schwester.
Den gamle eg har fået blade. Børnene har talt dem. Der er syv.|Die alte Eiche hat Blätter bekommen. Die Kinder haben sie gezählt. Es sind sieben.
Den døde skov brænder stadig. Man kan se den fra muren om natten.|Der Tote Wald brennt noch immer. Nachts sieht man ihn von der Mauer.
I Den døde skov er det første græs kommet op. Ingen tør træde på det.|Im Toten Wald sprießt das erste Gras. Niemand wagt es, darauf zu treten.
Ovnene på Slaggemarken er kolde, og der bor svaler i den største.|Die Öfen auf den Schlackefeldern sind kalt, und im größten wohnen Schwalben.
Ovnene på Slaggemarken brænder endnu. Ingen siger højt, hvem der passer dem.|Die Öfen auf den Schlackefeldern brennen noch. Niemand sagt laut, wer sie hütet.
Slaggen er størknet. Man kan gå over den nu, hvis man går hurtigt.|Die Schlacke ist erstarrt. Man kann jetzt darübergehen, wenn man schnell geht.
Havet går ud og kommer igen, som det skal. De druknede er gået hjem.|Das Meer geht und kommt, wie es soll. Die Ertrunkenen sind heimgegangen.
Havet gør, hvad du siger. Det spørger hver morgen.|Das Meer tut, was du sagst. Es fragt jeden Morgen.
Nede i gaderne under vandet brænder der én lygte.|Unten in den Straßen unter dem Wasser brennt eine einzige Laterne.
Når vinden er rigtig, kan man høre en kvinde synge ude fra molen.|Wenn der Wind richtig steht, hört man draußen an der Mole eine Frau singen.
På Hvidvidden løber en ung ulv foran sit eget spor. Den ser sig tilbage efter dig.|Auf der Weißen Weite läuft ein junger Wolf seiner eigenen Spur voraus. Er sieht sich nach dir um.
På Hvidvidden hyler de, når du går forbi. De kender støvlerne.|Auf der Weißen Weite heulen sie, wenn du vorbeigehst. Sie kennen die Stiefel.
Navnet passer på Hvidvidden igen. Sneen var grå, så længe nogen kan huske.|Die Weiße Weite trägt ihren Namen wieder zu Recht. Der Schnee war grau, solange man denken kann.
De rejser en statue på pladsen. Den ligner dig, og navnet på soklen er dit.|Sie errichten eine Statue auf dem Platz. Sie sieht aus wie du, und der Name auf dem Sockel ist deiner.
Somme tider, når du taler, er der lidt for længe stille bagefter. Som om nogen nikker.|Manchmal, wenn du sprichst, ist es danach etwas zu lange still. Als würde jemand nicken.
Du taler ikke højt med dig selv mere. Det gør ingen, der har været deroppe.|Du redest nicht mehr laut mit dir selbst. Das tut niemand, der dort oben war.
Agnes dækker op til to hver aften. Torbens plads står tom, og hun taler ikke om nøglen.|Agnes deckt jeden Abend für zwei. Torbens Platz bleibt leer, und von dem Schlüssel spricht sie nicht.
Torben dækker op til to hver aften. Pladsen over for ham står tom, og han taler ikke om nøglen.|Torben deckt jeden Abend für zwei. Der Platz ihm gegenüber bleibt leer, und von dem Schlüssel spricht er nicht.
Brok nynner igen. Det er altid den samme sang, og den er til to.|Brok summt wieder. Es ist immer dasselbe Lied, und es ist für zwei.
Brok spørger ikke. Han hamrer bare lidt hårdere, når du går forbi.|Brok fragt nicht. Er hämmert nur etwas härter, wenn du vorbeigehst.
Klokken ringer hver aften. Nu betyder det bare, at der er mad.|Die Glocke läutet jeden Abend. Jetzt heißt das nur, dass es Essen gibt.
Klokken over porten har ingen knebel mere. Børnene tæller stjerneskud i stedet.|Die Glocke über dem Tor hat keinen Klöppel mehr. Die Kinder zählen stattdessen Sternschnuppen.
Du begynder forfra: Klokken i Askeklostret har ringet hver nat i tusind år. Langt mod nord er der nogen, der holder vejret.|Du fängst von vorn an: Die Glocke im Aschenkloster hat tausend Jahre lang jede Nacht geläutet. Weit im Norden hält jemand den Atem an.
Nogen spørger, hvad der skete deroppe. Du lægger en gren på bålet og siger ingenting.|Jemand fragt, was dort oben geschah. Du legst einen Ast aufs Feuer und sagst nichts.
Der er altid en plads til dig ved ilden, og den er altid den varmeste.|Am Feuer ist immer ein Platz für dich, und es ist immer der wärmste.
De rykker lidt til side, når du sætter dig. Så rykker de tilbage igen.|Sie rücken ein wenig zur Seite, wenn du dich setzt. Dann rücken sie wieder zurück.
Der er en plads til dig ved ilden. Den har været der hele tiden.|Am Feuer ist ein Platz für dich. Er war die ganze Zeit da.
Niveau {0}, {1} fældet, {2} minutter i dybet|Stufe {0}, {1} besiegt, {2} Minuten in der Tiefe
Læs historien højt|Geschichte vorlesen
Indtalte stemmer|Aufgenommene Stimmen
Stemmer|Stimmen
Din helt, fortælleren, folkene i lejren og de store fjender taler engelsk. Teksten på skærmen følger spillets sprog.|Dein Held, der Erzähler, die Leute im Lager und die großen Feinde sprechen Englisch. Der Text auf dem Bildschirm folgt der Sprache des Spiels.
Telefonens egen stemme læser, mens du spiller.|Die Stimme deines Handys liest vor, während du spielst.
Sæt dig. Jeg fortæller, mens du slås.|Setz dich. Ich erzähle, während du kämpfst.
Udmattet!|Erschöpft!
Fortryd|Rückgängig
Gør til app|Als App ablegen
1. Tryk på Del i Safari. Den kan ligge under de tre prikker.|1. Tippe in Safari auf Teilen. Es kann unter den drei Punkten liegen.
2. Vælg Føj til hjemmeskærm, og tryk Tilføj.|2. Wähle Zum Home-Bildschirm und tippe auf Hinzufügen.
3. Åbn DREADKNELL fra det nye ikon.|3. Öffne DREADKNELL über das neue Symbol.
Åbn browserens menu, og vælg Føj til startskærm eller Installer app. Åbn så DREADKNELL fra det nye ikon.|Öffne das Menü des Browsers und wähle Zum Startbildschirm hinzufügen oder App installieren. Öffne DREADKNELL dann über das neue Symbol.
Ny|Neu
Ny figur|Neue Figur
Heltene, deres våben, falken, bosserne og de fleste monstre, folk og ting i verden er lavet til spillet med Meshy, og stemmerne er lavet med ElevenLabs.|Die Helden, ihre Waffen, der Falke, die Bosse und die meisten Monster, Leute und Dinge der Welt wurden mit Meshy für das Spiel gemacht, die Stimmen mit ElevenLabs.
Fallen Paladin in Corrupted Black Plate Armor|Fallen Paladin in Corrupted Black Plate Armor
Monstre|Monster
Lyde, musik, overflader, bevægelser, skrifter og kode fra andre står med navn i licenserne.|Geräusche, Musik, Oberflächen, Bewegungen, Schriften und Code von anderen sind in den Lizenzen genannt.
Læs alle licenser|Alle Lizenzen lesen
Licenser|Lizenzen
Licenserne kunne ikke hentes. Prøv igen med net.|Die Lizenzen konnten nicht geladen werden. Versuch es mit Internet noch einmal.
Less Poly Boney Dark Spider Demon Evil Faceless|Less Poly Boney Dark Spider Demon Evil Faceless
Grim Reaper - Glowing Rune Scythe|Grim Reaper - Glowing Rune Scythe
Pale Horror Skeleton Creature|Pale Horror Skeleton Creature
Giant Stone Magma Golem|Giant Stone Magma Golem
Drowned Hag - Waterlogged Horror Witch|Drowned Hag - Waterlogged Horror Witch
Realistic Crab 3D Model|Realistic Crab 3D Model
Reef Coral Golem Sea Creature|Reef Coral Golem Sea Creature
Skeletal Lich King in Bone Crown and Robes|Skeletal Lich King in Bone Crown and Robes
Demon Lord – Ember-Cracked Corrupted Armor|Demon Lord – Ember-Cracked Corrupted Armor
Corrupted Monk - Ash-Grey Ritual Robes|Corrupted Monk - Ash-Grey Ritual Robes
Grim Bounty Hunter - Dark Fantasy Manhunter|Grim Bounty Hunter - Dark Fantasy Manhunter
Dark Forest Witch|Dark Forest Witch
Floating Rune Monolith - Ancient Stone|Floating Rune Monolith - Ancient Stone
Ancient Stone Gate Ruin - Moss Covered|Ancient Stone Gate Ruin - Moss Covered
Stone Sarcophagus with Effigy Lid|Stone Sarcophagus with Effigy Lid
Weathered Stone Crypt Entrance|Weathered Stone Crypt Entrance
Runic Treasure Chest - Iron Bound|Runic Treasure Chest - Iron Bound
Gravestone Golem - Cemetery Guardian|Gravestone Golem - Cemetery Guardian
Legendarisk|Legendär
Blodsmag|Blutgeschmack
Rasende|Rasend
Ustoppelig|Unaufhaltsam
Dødens høst|Ernte des Todes
{0} drab|{0} besiegt
Så det er dig, de hvisker om dernede. Jeg tager dit hoved med hjem.|Du bist also die Person, von der sie da unten flüstern. Ich nehme deinen Kopf mit heim.
Stå stille. Så går det hurtigt.|Halt still. Dann geht es schnell.
De andre er bange for dig. Jeg ville se hvorfor.|Die anderen fürchten dich. Ich wollte sehen, warum.
Du slog {0} ihjel. Vi lå i samme grav.|Du hast {0} getötet. Wir lagen im selben Grab.
Kan du huske mig? Jeg kan huske dig.|Erinnerst du dich an mich? Ich erinnere mich an dich.
Det, du skar i mig, er groet skævt sammen. Se selv.|Was du aufgeschnitten hast, ist schief verheilt. Sieh selbst.
Jeg har øvet mig, siden vi sås.|Ich habe geübt, seit wir uns sahen.
Du lå så stille sidst. Læg dig igen.|Letztes Mal lagst du so still. Leg dich wieder hin.
Jeg har slået dig ihjel én gang. Det er nemmere anden gang.|Ich habe dich schon einmal getötet. Beim zweiten Mal ist es leichter.
Du gik midt i det hele. Det gør man ikke.|Du bist mittendrin gegangen. Das tut man nicht.
Løb du fra mig? Jeg fandt dig igen.|Bist du vor mir weggelaufen? Ich habe dich wieder gefunden.
Jeg er færdig med at løbe. En af os bliver her.|Ich laufe nicht mehr weg. Einer von uns bleibt hier.
Ikke i dag. Men nu ved jeg, hvordan du slår.|Nicht heute. Aber jetzt weiß ich, wie du zuschlägst.
Vi er ikke færdige.|Wir sind noch nicht fertig.
Godt. Jeg kommer igen, når det er mørkt.|Gut. Ich komme wieder, wenn es dunkel ist.
Læg dig ned. Sådan.|Leg dich hin. So.
Jeg troede, du var større.|Ich dachte, du wärst größer.
Husk mit navn. Det er alt.|Merk dir meinen Namen. Das ist alles.
Så blev det dig. Godt.|Du warst es also. Gut.
{0} er tilbage|{0} ist zurück
Stærkere end sidst|Stärker als beim letzten Mal
Stærkere end nogensinde|Stärker als je zuvor
{0} slap væk|{0} ist entkommen
Den har lært dig at kende|Dein Gegner kennt dich jetzt
{0} er besejret|{0} ist besiegt
Den kommer ikke igen|Dieser Feind kommt nicht wieder
Hjemvendt|Heimgekehrt
Kommet hjem|Wieder zu Hause
Bygger op igen|Baut wieder auf
Omrejsende købmand|Fahrender Händler
Se varerne|Waren ansehen
Varer fra vejen|Waren von unterwegs
Der er du!|Da bist du ja!
Godt at se dig.|Schön, dich zu sehen.
Kom og få varmen.|Komm und wärm dich auf.
Pas på dig selv.|Pass auf dich auf.
Det er den, der ryddede her!|Da kommt, wer hier aufgeräumt hat!
Vi gik herfra med det, vi kunne bære. Nu bærer vi det hjem igen.|Wir gingen mit dem, was wir tragen konnten. Jetzt tragen wir es wieder heim.
I går var her kun knogler. I dag er her suppe.|Gestern waren hier nur Knochen. Heute gibt es Suppe.
Børnene tør sove igen. Det gør jeg også næsten.|Die Kinder trauen sich wieder zu schlafen. Ich auch, fast.
Vi har tændt ild. Kan den ses langt væk? Godt. Så ved de, at vi er her.|Wir haben Feuer gemacht. Sieht man es von weitem? Gut. Dann wissen sie, dass wir hier sind.
Min far er begravet lige derovre. Han blev liggende denne gang.|Mein Vater ist gleich da drüben begraben. Diesmal ist er liegen geblieben.
Man glemmer, hvordan stilhed lyder. Den er god.|Man vergisst, wie Stille klingt. Sie ist gut.
Der kommer stadig nogle af dem om natten. Men de er færre.|Nachts kommen immer noch welche. Aber es sind weniger.
Jeg så dig slås. Jeg stod bag en sten. Jeg kommer til at fortælle det bedre, end det var.|Ich habe dich kämpfen sehen. Ich stand hinter einem Stein. Ich werde es besser erzählen, als es war.
Vi samler brædder og sten. Det kan blive til et tag inden vinteren.|Wir sammeln Bretter und Steine. Vielleicht wird vor dem Winter ein Dach daraus.
Her stinker stadig af ham. Men døren er åben.|Hier stinkt es noch nach ihm. Aber die Tür ist offen.
Vi troede, stedet var tabt. Det var det også.|Wir dachten, der Ort sei verloren. Das war er auch.
{0} gik forbi i nat. Den spurgte efter dig.|{0} ging heute Nacht vorbei und hat nach dir gefragt.
Her. Det er ikke meget. Det er dit alligevel.|Hier. Es ist nicht viel. Es gehört trotzdem dir.
{0} af {1} steder er fri|{0} von {1} Orten sind frei
Folk er på vej hjem|Die Leute kehren heim
Bag dig bliver der tændt en ild. Nogen har holdt øje med dig.|Hinter dir wird ein Feuer entzündet. Jemand hat dich beobachtet.
Varer! Ærlige varer!|Waren! Ehrliche Waren!
Sandstorm|Sandsturm
Ingen kan se langt. Heller ikke dem|Niemand sieht weit. Auch sie nicht
Noget kommer ud af stormen|Etwas kommt aus dem Sturm
Stormen lægger sig|Der Sturm legt sich
Den har gravet noget frem|Er hat etwas freigelegt
Baghold|Hinterhalt
De lå og ventede på dig|Sie lauerten dir auf
Du brød bagholdet|Du hast den Hinterhalt durchbrochen
Ikke nu. Du har selskab.|Nicht jetzt. Du hast Gesellschaft.
Kom nærmere. Jeg har kun én vare. Det er dig.|Komm näher. Ich habe nur eine Ware. Dich.
Alt er til salg. Også dig.|Alles ist zu verkaufen. Auch du.
Du spurgte ikke, hvad det koster.|Du hast nicht gefragt, was es kostet.
Den falske købmand|Der falsche Händler
Den falske købmand er faldet|Der falsche Händler ist gefallen
Varerne var ægte nok|Die Waren waren echt genug
Vibration ved store slag|Vibration bei schweren Schlägen
Holder pause, mens batterispareren er tændt.|Pausiert, solange der Batteriesparmodus an ist.
Vejen til Askeporten|Der Weg nach Aschentor
Følg vejen op til lejren|Folge dem Weg hinauf zum Lager
Vejen op|Der Weg hinauf
Bag den gamle port|Hinter dem alten Tor
Udsigten|Die Aussicht
Under lejren|Unterhalb des Lagers
Gå bare. Jeg ved, hvor vejen ender.|Geh nur. Ich weiß, wo der Weg endet.
Stemmen ser dig gennem dem.|Die Stimme sieht dich durch sie.
Han så, hvordan Stemmen kom op.|Er sah, wie die Stimme heraufkam.
De druknede spærrer vejen, til de får fred.|Die Ertrunkenen versperren den Weg, bis sie Frieden finden.
Klangen kan måske holde Stemmen nede.|Ihr Klang hält die Stimme vielleicht unten.
Han gav Stemmen klokkens knebel.|Er gab der Stimme den Klöppel der Glocke.
Brok kan se, hvem der har smedet den.|Brok kann sehen, wer ihn geschmiedet hat.
De leder folk i ring, så ingen når smedjen.|Sie führen die Leute im Kreis, damit niemand die Schmiede erreicht.
Han taler for Stemmen og vogter vejen.|Er spricht für die Stimme und bewacht den Weg.
De viser, hvad Kharn smeder dernede.|Sie zeigen, was Kharn da unten schmiedet.
De spærrer vejen ned til Kharn.|Sie versperren den Weg hinab zu Kharn.
Han smeder en mund til Stemmen.|Er schmiedet der Stimme einen Mund.
Du bærer knebelen. Nu vil den tale gennem dig.|Du trägst den Klöppel. Jetzt will sie durch dich sprechen.
Få Stemmen til at tie. Du bærer knebelen. Nu vil den tale gennem dig.|Bring die Stimme zum Schweigen. Du trägst den Klöppel. Jetzt will sie durch dich sprechen.
Noget ude i havet svarer Stemmen.|Etwas draußen im Meer antwortet der Stimme.
Uden lys går folk ud i vandet.|Ohne Licht gehen die Leute ins Wasser.
Han holder den druknede by lukket.|Er hält die ertrunkene Stadt verschlossen.
Vandet holder de druknede fast.|Das Wasser hält die Ertrunkenen fest.
Klangen kan få dronningen til at huske.|Ihr Klang kann die Erinnerung der Königin wecken.
Havet stiger, så længe hun kalder.|Das Meer steigt, solange sie ruft.
Solen stod ikke op i morges.|Die Sonne ist heute Morgen nicht aufgegangen.
Lytteren tager kun den, der er alene.|Der Lauscher holt nur, wer allein ist.
Hun åbnede døren for det, der lytter.|Sie öffnete dem die Tür, das lauscht.
Gennem dem hører den alt, hvad I siger.|Durch sie hört er alles, was ihr sagt.
Uret kan få solen op igen.|Die Uhr kann die Sonne zurückholen.
Mørket varer, så længe den lytter.|Es bleibt dunkel, solange er lauscht.
Døren giver sig ikke|Die Tür gibt nicht nach
Den ser dig gennem de sorte lys. Sluk dem først|Sie sieht dich durch die schwarzen Kerzen. Lösche sie zuerst
Vejen er spærret|Der Weg ist versperrt
Den åbner sig, når de sorte lys er slukket|Er öffnet sich, wenn die schwarzen Kerzen gelöscht sind
Du kom op af sandet. Du er den første i syv nætter.|Du kamst aus dem Sand herauf. Als Erster seit sieben Nächten.
Jeg ringede med klokken, før jeg blev blind. Nu tier den, og noget taler gennem de døde. Vi kalder det Stemmen.|Ich läutete die Glocke, bevor ich blind wurde. Jetzt schweigt sie, und etwas spricht durch die Toten. Wir nennen es die Stimme.
Den ser os gennem tre sorte lys ude på Gravmarken. Sluk dem, før den finder herind.|Sie sieht uns durch drei schwarze Kerzen draußen auf den Grabfeldern. Lösche sie, bevor sie hier hereinfindet.
Hvad er der sket?|Was ist geschehen?
Du rører ikke mine lys. Du slår bare. Så lærer jeg dig at kende på larmen.|Meine Kerzen rührst du nicht an. Du schlägst nur zu. Dann lerne ich dich eben am Lärm kennen.
Vejene er åbne|Die Wege sind offen
Der er huler, fremmede og folk, der har brug for dig|Es gibt Höhlen, Fremde und Leute, die dich brauchen
Tak. Det var ikke mig, der talte. Den låner os, når vi er døde.|Danke. Das war nicht ich, der da sprach. Sie leiht uns aus, wenn wir tot sind.
Den ligger under klostret. Så længe klokken ringede, kunne vi ikke høre den.|Sie liegt unter dem Kloster. Solange die Glocke läutete, konnten wir sie nicht hören.
Den leder efter én, der stadig trækker vejret. Den har spurgt os alle om dig.|Sie sucht jemanden, der noch atmet. Sie hat uns alle nach dir gefragt.
En befriet død|Ein befreiter Toter
Tre lys, sagde hun. Hun har aldrig set dem. Det er mig, der har set hende.|Drei Kerzen, sagte sie. Sie hat sie nie gesehen. Ich bin es, die sie gesehen hat.
Den låner de dødes stemmer. Den ligger under klostret, og den leder efter dig.|Sie leiht sich die Stimmen der Toten. Sie liegt unter dem Kloster und sucht dich.
Den tavse klokke|Die stumme Glocke
Edda ved porten|Edda am Tor
Folk i lejren har brug for hjælp, når de tre lys er slukket.|Leute im Lager brauchen Hilfe, sobald die drei Kerzen gelöscht sind.
Gå ud ad porten til Gravmarken|Geh durch das Tor zu den Grabfeldern
i hvert slag|mit jedem Schlag
så meget kan du tåle|so viel hältst du aus
stopper {0} % af skaden|hält {0} % des Schadens ab
{0} % af vejen til niveau {1}|{0} % des Wegs zu Stufe {1}
{0} % af vejen til næste mesterpoint|{0} % des Wegs zum nächsten Meisterpunkt
Fordel selv|Selbst verteilen
Helten bliver stærkere af sig selv, hver gang du stiger i niveau.|Der Held wird mit jeder neuen Stufe von allein stärker.
Alle egenskabspoint er brugt|Alle Attributspunkte sind verteilt
egenskabspoint|Attributspunkte
egenskabspoint tilbage|Attributspunkt übrig
Tag alle point tilbage|Alle Punkte zurücknehmen
+3 egenskabspoint|+3 Attributspunkte
evnepoint. Vælg en evne, der lyser|Fertigkeitspunkt. Wähle eine leuchtende Fertigkeit
evnepoint. Vælg evner, der lyser|Fertigkeitspunkte. Wähle leuchtende Fertigkeiten
Ingen evnepoint lige nu|Zurzeit keine Fertigkeitspunkte
Ingen evnepoint lige nu. Du får ét på niveau {0}|Zurzeit keine Fertigkeitspunkte. Du bekommst einen auf Stufe {0}
Forbedr for 1 point|Verbessern für 1 Punkt
Lær for 1 point|Lernen für 1 Punkt
Køb|Kaufen
Sælg|Verkaufen
Eliksirer|Tränke
Eliksir|Trank
Dagens fund|Fund des Tages
Ukendt ting|Unbekannter Gegenstand
Solgt. Der kommer et nyt i morgen|Verkauft. Morgen kommt etwas Neues
Du mangler {0} guld|Dir fehlen {0} Gold
Tasken er fuld. Sælg noget først|Die Tasche ist voll. Verkauf erst etwas
Køb og tag på for {0} guld|Kaufen und anlegen für {0} Gold
Kun køb|Nur kaufen
Du ser først, hvad det er, når du har betalt. Det kan være alt fra almindeligt til legendarisk.|Du siehst erst nach dem Bezahlen, was es ist. Es kann alles sein, von gewöhnlich bis legendär.
Den er din. Der kommer et nyt fund i morgen.|Es gehört dir. Morgen kommt ein neuer Fund.
Tryk på en vare for at se den. Grøn pil betyder, at den er bedre end det, du har på.|Tippe auf eine Ware, um sie zu sehen. Ein grüner Pfeil heißt, dass sie besser ist als das, was du trägst.
Dagens fund er en legendarisk ting, som skifter hver dag.|Der Fund des Tages ist ein legendärer Gegenstand, der jeden Tag wechselt.
Der er nye varer, hver gang du er steget i niveau.|Mit jeder neuen Stufe gibt es neue Waren.
Sælg alt skrammel for {0} guld|Allen Plunder für {0} Gold verkaufen
Du har intet skrammel|Du hast keinen Plunder
Én ting.|Ein Gegenstand.
{0} ting.|{0} Gegenstände.
Det, der er bedre end dit eget, bliver aldrig solgt.|Was besser ist als deine Ausrüstung, wird nie verkauft.
Tasken er tom.|Die Tasche ist leer.
Sælg for {0} guld|Für {0} Gold verkaufen
Tryk på en ting for at se den og sælge den alene. Tallet under tingen er prisen.|Tippe auf einen Gegenstand, um ihn zu sehen und einzeln zu verkaufen. Die Zahl darunter ist der Preis.
Når du sælger udstyr, får du også lidt jernstøv, som Brok bruger i smedjen.|Verkaufst du Ausrüstung, bekommst du auch etwas Eisenstaub, den Brok in der Schmiede braucht.
Giver {0} % af dit liv og {1} % af din mana med det samme.|Gibt sofort {0} % deines Lebens und {1} % deines Mana zurück.
Dit bælte|Dein Gürtel
Bæltet er fyldt.|Der Gürtel ist voll.
Fyld bæltet for {0} guld|Gürtel für {0} Gold füllen
Køb {0} for {1} guld|{0} für {1} Gold kaufen
Her gør dit guld dig stærkere. Vælg dit yndlingsudstyr.|Hier macht dein Gold dich stärker. Wähle deine Lieblingsausrüstung.
Akt {0}|Akt {0}
Akt {0}: {1}|Akt {0}: {1}
Mere at finde|Mehr zu entdecken
Der er nu fremmede og hemmeligheder i {0}|Hier gibt es jetzt Fremde und Geheimnisse: {0}
De druknede|Die Ertrunkenen
Den lange nat|Die lange Nacht
Stemmen er tavs. Nu stiger havet, og noget derude leder efter den.|Die Stimme schweigt. Jetzt steigt das Meer, und etwas da draußen sucht nach ihr.
Havet har lagt sig. Men i morges stod solen ikke op.|Das Meer hat sich beruhigt. Aber heute Morgen ging die Sonne nicht auf.
De døde herude taler alle med den samme stemme.|Die Toten hier draußen sprechen alle mit derselben Stimme.
Munkene ringede med klokken her. Nu er den tavs, og abbeden lukker ingen ind.|Hier läuteten die Mönche die Glocke. Jetzt schweigt sie, und der Abt lässt niemanden ein.
Noget har lagt æg under det gamle kapel.|Etwas hat unter der alten Kapelle Eier gelegt.
Stemmen får folk til at gå i ring herude. Smedjen ligger på den anden side.|Die Stimme lässt die Leute hier im Kreis gehen. Die Schmiede liegt auf der anderen Seite.
En konge ligger begravet her. Han ligger bare ikke stille.|Hier liegt ein König begraben. Nur liegt er nicht still.
Ingen historie og ingen bund. Gå, så langt du tør.|Keine Geschichte und kein Boden. Geh, so weit du dich traust.
Her løb smedjen over. Porten ned til Kharn er for enden af vejen.|Hier lief die Schmiede über. Das Tor hinab zu Kharn liegt am Ende des Wegs.
Glasset husker alle, der går forbi. Også dig.|Das Glas erinnert sich an alle, die vorbeigehen. Auch an dich.
Brok og Kharns gamle smedje. I bunden smeder Kharn en mund til Stemmen.|Broks und Kharns alte Schmiede. Ganz unten schmiedet Kharn der Stimme einen Mund.
Her ligger Stemmen. Den vil tale gennem den knebel, du bærer.|Hier liegt die Stimme. Sie will durch den Klöppel sprechen, den du trägst.
Havet stiger hver nat, og de druknede går i land.|Das Meer steigt jede Nacht, und die Ertrunkenen kommen an Land.
Skibet sank for længe siden. Kaptajnen har ikke opdaget det.|Das Schiff sank vor langer Zeit. Der Kapitän hat es nicht bemerkt.
Byen lå på havets bund. Dronning Ysra har løftet den op for at lede efter Stemmen.|Die Stadt lag auf dem Meeresgrund. Königin Ysra hat sie gehoben, um die Stimme zu suchen.
Her er nat hele døgnet. Det, der lytter, tager dem, der går alene.|Hier ist den ganzen Tag Nacht. Was hier lauscht, holt sich, wer allein geht.
Flokken kommer herfra. Den største er stadig kun en unge.|Das Rudel kommt von hier. Der Größte ist noch ein Junges.
Øverst bor Lytteren. Den hører alt, hvad du siger.|Ganz oben wohnt der Lauscher. Er hört alles, was du sagst.
Her synger fuglene stadig. Ingen har fortalt dem om Stemmen.|Hier singen die Vögel noch. Niemand hat ihnen von der Stimme erzählt.
Under den ældste eg gror der noget, som ikke er et træ.|Unter der ältesten Eiche wächst etwas, das kein Baum ist.
Mosen giver aldrig noget tilbage. Men den husker det hele.|Das Moor gibt nie etwas zurück. Aber es erinnert sich an alles.
Kroen sank en vinternat. Gæsterne sidder her endnu og venter på maden.|Das Wirtshaus versank in einer Winternacht. Die Gäste sitzen noch hier und warten auf ihr Essen.
Sandet dækkede en by, et folk og en sol. Solen brænder stadig dernede.|Der Sand begrub eine Stadt, ein Volk und eine Sonne. Die Sonne brennt da unten noch.
Trappen går ned, og varmen kommer nedefra.|Die Treppe führt hinab, und die Wärme kommt von unten.
Alle døre er låst indefra. Ingen svarer, når du banker.|Alle Türen sind von innen verschlossen. Niemand antwortet, wenn du klopfst.
Borgmesteren holder stadig møde. Første punkt er dig.|Der Bürgermeister hält noch immer Sitzung. Der erste Punkt bist du.
Stien er smal, og bjerget lytter. Træd varsomt.|Der Pfad ist schmal, und der Berg lauscht. Tritt behutsam auf.
Hver krystal holder på en tone. Nogen er begyndt at slå dem i stykker.|Jeder Kristall hält einen Ton. Jemand hat begonnen, sie zu zerschlagen.
Det store sand|Der große Sand
Et hav uden vand.|Ein Meer ohne Wasser.
Det begravede soltempel|Begrabener Sonnentempel
De svøbtes sal|Saal der Umwickelten
Solens grav|Grab der Sonne
Sandsvøbt|Sandumwickelter
Skarabæ|Skarabäus
Solpræst|Sonnenpriester
Sandgolem|Sandgolem
Solkongen Amrek|Sonnenkönig Amrek
Skorpionens hul|Skorpionloch
Den tørre brønd|Der trockene Brunnen
Karavanens sidste nat|Letzte Nacht der Karawane
I har glemt mit navn. Solen har ikke.|Ihr habt meinen Namen vergessen. Die Sonne nicht.
Hvem lukker nat ind i min grav?|Wer lässt Nacht in mein Grab?
Amrek lod sig begrave med solen, så ingen andre kunne få den.|Amrek ließ sich mit der Sonne begraben, damit niemand sonst sie bekam.
Strålerne går i lige linjer. Stil dig mellem dem.|Die Strahlen verlaufen in geraden Linien. Stell dich dazwischen.
Karavanen|Die Karawane
Min bror førte en karavane ind i sandet med tre vandsække og alt for godt humør. Find det, der er tilbage. Jeg vil helst vide det.|Mein Bruder führte eine Karawane in den Sand, mit drei Wasserschläuchen und viel zu guter Laune. Finde, was übrig ist. Ich weiß es lieber.
En vandsæk|Ein Wasserschlauch
Find karavanens vandsække|Finde die Wasserschläuche der Karawane
De var tomme. Så nåede de da at drikke. Tak.|Sie waren leer. Dann haben sie wenigstens noch getrunken. Danke.
Solens guld|Gold der Sonne
En konge dernede gik i graven med solen på hovedet. Det er ikke guld. Det er noget, der er varmere. Jeg vil se, om han kan undvære den.|Da unten ging ein König mit der Sonne auf dem Kopf ins Grab. Es ist kein Gold. Es ist etwas Wärmeres. Ich will sehen, ob er sie entbehren kann.
Gravens vogter|Wächter des Grabes
Se, den gløder stadig. Den må du have med i essen.|Schau, es glüht noch. Das nehmen wir für die Esse.
Et kryds på Det store sand|Ein Kreuz im großen Sand
Sangskoven|Singender Wald
Et sted, ingen har nået at slå ihjel.|Ein Ort, den noch niemand umgebracht hat.
Løvkryb|Laubkriecher
Rodskytte|Wurzelschütze
Skovånd|Waldgeist
Barktrold|Rindentroll
Under den syngende eg|Unter der singenden Eiche
Grævlingens stue|Stube des Dachses
Den hule stamme|Der hohle Stamm
Blomsterregn|Blütenregen
Den ældste rod|Die älteste Wurzel
Rodgangene|Wurzelgänge
Hjertet under egen|Herz unter der Eiche
Rodkongen|Wurzelkönig
I hugger, og jeg gror. Sådan har det altid været.|Ihr hackt, und ich wachse. So war es immer.
Hvem træder på mine rødder?|Wer tritt auf meine Wurzeln?
Han var en eg, til nogen begravede en krone under ham.|Er war eine Eiche, bis jemand eine Krone unter ihm vergrub.
Rødderne kommer op dér, hvor du står. Bliv ved med at flytte dig.|Die Wurzeln kommen dort hoch, wo du stehst. Bleib in Bewegung.
Tre urter|Drei Kräuter
Jeg troede, urterne var væk for altid. Men når de gror et sted endnu, vil jeg have dem i min gryde. Tre slags. Du kan kende dem på, at de er grønne.|Ich dachte, die Kräuter wären für immer fort. Aber wenn sie irgendwo noch wachsen, will ich sie in meinem Topf. Drei Sorten. Du erkennst sie daran, dass sie grün sind.
En sjælden urt|Ein seltenes Kraut
Pluk tre sjældne urter|Pflücke drei seltene Kräuter
De dufter af før. Sæt dig lidt, så får du den første skål.|Sie duften nach früher. Setz dich, dann bekommst du die erste Schale.
Den, der tier|Der Schweigende
Hele skoven synger, undtagen ét sted. Dér går en trold, og hvor den går, holder fuglene op. Jeg kan ikke lide stilhed længere. Ikke den slags.|Der ganze Wald singt, nur an einer Stelle nicht. Dort geht ein Troll um, und wo er geht, verstummen die Vögel. Ich mag keine Stille mehr. Nicht diese Art.
Den tavse trold|Der stumme Troll
Hør. Nu synger de igen. Tak.|Hör. Jetzt singen sie wieder. Danke.
Et kryds på Sangskoven|Ein Kreuz im Singenden Wald
Tågemosen|Nebelmoor
Den giver aldrig noget tilbage.|Es gibt nie etwas zurück.
Mosefolk|Moorvolk
Mudderklo|Schlammklaue
Lygtemand|Irrlicht
Muddergolem|Schlammgolem
Tørvegraverens hul|Loch des Torfstechers
Den kolde kælder|Der kalte Keller
Under pilen|Unter der Weide
Mosetåge|Moornebel
Den sunkne kro|Versunkenes Wirtshaus
Kroen sank en vinternat. Gæsterne sidder her endnu.|Das Wirtshaus versank in einer Winternacht. Die Gäste sitzen noch hier.
Skænkestuen|Schankstube
Vinkælderen|Weinkeller
Krofatter Muld|Wirt Mulder
Sidste omgang! Døren er låst!|Letzte Runde! Die Tür ist zu!
En gæst! Sæt dig. Vi lukker aldrig.|Ein Gast! Setz dich. Wir schließen nie.
Han skænkede videre, da vandet nåede knæene. Og da det nåede loftet.|Er schenkte weiter aus, als das Wasser die Knie erreichte. Und als es die Decke erreichte.
Når han råber sidste omgang, kaster han med alt. Hold dig i bevægelse.|Ruft er die letzte Runde aus, wirft er mit allem. Bleib in Bewegung.
Tønderne fra kroen|Die Fässer aus dem Wirtshaus
Der lå en kro ude i mosen med det bedste øl i syv sogne. Kroen er sunket. Øl flyder. Find tre tønder, så spørger jeg ikke, hvor de har ligget.|Draußen im Moor lag ein Wirtshaus mit dem besten Bier in sieben Gemeinden. Das Wirtshaus ist versunken. Bier schwimmt. Finde drei Fässer, dann frage ich nicht, wo sie gelegen haben.
En tønde med segl|Ein versiegeltes Fass
Find tre tønder fra kroen|Finde drei Fässer aus dem Wirtshaus
Den smager af mose. Nej. Den smager af før. Skål.|Es schmeckt nach Moor. Nein. Es schmeckt nach früher. Prost.
Lyset, der lokker|Das lockende Licht
Alle, der er gået vild i mosen, fulgte et lys. Det er det samme lys hver gang. Sluk det, så folk kan nøjes med at gå vild af sig selv.|Wer sich im Moor verirrt hat, ist einem Licht gefolgt. Es ist jedes Mal dasselbe. Lösch es, damit die Leute sich wieder von allein verirren können.
Det gamle lygteskær|Der alte Laternenschein
Så er det mørkt derude. Det er bedre end den slags lys.|Dann ist es da draußen eben dunkel. Besser als so ein Licht.
Et kryds på Tågemosen|Ein Kreuz im Nebelmoor
Krystaltinderne|Kristallgipfel
Så højt oppe hører man sig selv.|So weit oben hört man sich selbst.
Klippeulv|Felsenwolf
Krystalkryb|Kristallkriecher
Tonepræst|Klangpriester
Krystalgolem|Kristallgolem
Ørnens sprække|Adlerspalte
Den blå åre|Die blaue Ader
Minearbejdernes hvil|Rast der Bergleute
Krystalstøv|Kristallstaub
Den syngende grotte|Singende Höhle
Hver krystal holder på en tone.|Jeder Kristall hält einen Ton.
Drypstenshallen|Tropfsteinhalle
Den dybe tone|Der tiefe Ton
Stenklangen|Steinklang
Hør, hvor smukt I går i stykker.|Hört, wie schön ihr zerbrecht.
Én tone til. Den sidste.|Noch ein Ton. Der letzte.
Stille. Den er næsten ren.|Still. Er ist fast rein.
Han slog krystallerne i stykker for at finde den ene tone, der kunne overdøve Stemmen.|Er zerschlug die Kristalle, um den einen Ton zu finden, der die Stimme übertönt.
Han slår skiftevis tæt på sig og langt fra sig. Lyt efter takten.|Er schlägt abwechselnd nah und weit. Achte auf den Takt.
Tre rene toner|Drei reine Töne
Klokkerne i lejren lyder forkert efter alt det her. Der gror krystaller på tinderne, og hver af dem holder på en tone. Hent mig tre, der er rene. Du kan høre det. Alle kan høre det.|Nach all dem klingen die Glocken im Lager falsch. Auf den Gipfeln wachsen Kristalle, und jeder hält einen Ton. Hol mir drei, die rein sind. Du hörst es. Jeder hört es.
En ren krystal|Ein reiner Kristall
Find tre rene krystaller|Finde drei reine Kristalle
Hør. Sådan lød morgenen, da jeg var barn.|Hör. So klang der Morgen, als ich ein Kind war.
Den hårdeste sten|Der härteste Stein
Jeg har slået på alt, der kan slås på. Nu siger de, at der går en golem rundt deroppe af noget, ingen hammer bider på. Jeg vil have et stykke. Et stort.|Ich habe auf alles eingeschlagen, was man schlagen kann. Jetzt heißt es, da oben geht ein Golem um, aus etwas, das kein Hammer ritzt. Ich will ein Stück. Ein großes.
Den ubrudte|Der Ungebrochene
Hammeren sprang. Endelig noget, der gider kæmpe imod.|Der Hammer ist zersprungen. Endlich etwas, das sich wehrt.
Et kryds på Krystaltinderne|Ein Kreuz auf den Kristallgipfeln
Ildpladsen|Feuerstelle
Torvet|Marktplatz
Smedjen|Schmiede
Våben og rustning|Waffen und Rüstung
Teltene|Zelte
Venner og hvile|Freunde und Ruhe
Mindelunden|Hain der Erinnerung
Støtter og sejre|Statuen und Siege
Øvepladsen|Übungsplatz
Prøv dine evner|Probier deine Fertigkeiten aus
Et skår af klokken, han døde ved.|Eine Scherbe der Glocke, neben der er starb.
Hammeren er stadig varm.|Der Hammer ist noch warm.
Stenen er tavs. Man lytter alligevel.|Der Stein schweigt. Man lauscht trotzdem.
Den mindste af klokkerne fra dens kæde.|Die kleinste Glocke von seiner Kette.
Den er skåret over. Den spirer.|Sie ist durchgeschnitten. Sie treibt aus.
Et stykke af kronen. Det drypper ikke mere.|Ein Stück der Krone. Es tropft nicht mehr.
Lad ham ligge denne gang.|Lass ihn diesmal liegen.
Skibet, som han huskede det.|Das Schiff, wie er es in Erinnerung hatte.
Havet lukkede sig om den.|Das Meer hat sich um sie geschlossen.
En mælketand.|Ein Milchzahn.
Tal frit.|Sprich frei.
Solen står op uden ham nu.|Die Sonne geht jetzt ohne ihn auf.
Fuglene synger over ham.|Über ihm singen die Vögel.
Der er lukket.|Es ist geschlossen.
Mødet er hævet.|Die Sitzung ist beendet.
Bank på den. Den synger.|Klopf darauf. Er singt.
Bager|Bäcker
Brødet er fra i går. Jeg er fra i forgårs.|Das Brot ist von gestern. Ich bin von vorgestern.
Tag et. Du ser tynd ud under alt det jern.|Nimm eins. Unter all dem Eisen siehst du dünn aus.
Mel, salt og aske. Mest mel.|Mehl, Salz und Asche. Vor allem Mehl.
Øver sig|Übt
Hundrede slag om dagen. Jeg er nået til elleve.|Hundert Schläge am Tag. Ich bin bei elf.
Dukken fører. Men kun lidt.|Die Puppe führt. Aber nur knapp.
Vil du prøve banen? Jeg skal nok kigge væk.|Willst du den Platz ausprobieren? Ich schaue auch weg.
Leger|Spielt
Du kan ikke fange mig!|Du kriegst mich nicht!
Jeg er Klokkekolossen! Bom! Bom!|Ich bin der Glockenkoloss! Bumm! Bumm!
Er det et rigtigt sværd?|Ist das ein echtes Schwert?
Tove siger, at jeg må få en bue, når jeg er ti.|Tove sagt, ich kriege einen Bogen, wenn ich zehn bin.
Har du set en drage?|Hast du schon mal einen Drachen gesehen?
Hunden sover i min seng.|Der Hund schläft in meinem Bett.
Falsk alarm!|Falscher Alarm!
Hvem ringer?|Wer läutet da?
Er de her? Er de her nu?|Sind sie da? Sind sie jetzt da?
Ti stille med den klokke!|Ruhe mit der Glocke!
En tom bod|Ein leerer Stand
Et tomt lager|Ein leeres Lager
Et tomt bord|Ein leerer Tisch
Ingen er flyttet ind endnu|Noch ist niemand eingezogen
Tørrede urter hænger der endnu. Hende, der kendte dem, kom aldrig frem til lejren.|Getrocknete Kräuter hängen noch da. Die Frau, die sie kannte, hat das Lager nie erreicht.
Tre kroge til nøgler, og ingen nøgler. En gammel mand skulle have passet på det her.|Drei Haken für Schlüssel, und keine Schlüssel. Ein alter Mann hätte hierauf aufpassen sollen.
Et halvt kort er ridset i bordet. Resten har kortmageren taget med sig ud i landet.|Eine halbe Karte ist in den Tisch geritzt. Den Rest hat die Kartenmacherin mit hinaus ins Land genommen.
En tom sokkel|Ein leerer Sockel
Den venter på nogen|Er wartet auf jemanden
Slået af dig|Von dir besiegt
Navnet er ikke hugget endnu.|Der Name ist noch nicht eingemeißelt.
Opslagstavlen|Anschlagtafel
Se dine opgaver|Deine Quests ansehen
Portklokken|Torglocke
Ring med den|Läute sie
Ønskebrønden|Wunschbrunnen
Kast guld i den|Wirf Gold hinein
Se ud over Askedalen|Über das Aschental blicken
En løs sten|Ein loser Stein
Der er hult bag den|Dahinter klingt es hohl
En glemt kiste|Eine vergessene Truhe
Låget står på klem|Der Deckel steht einen Spalt offen
Klø ham bag øret|Kraule ihn hinterm Ohr
kan lide dig nu|mag dich jetzt
logrer|wedelt mit dem Schwanz
Vaks|Rusty
Lad være|Lass es
Brønden hørte dig|Der Brunnen hat dich gehört
Hvad ønskede du dig? Jeg hørte det ikke helt.|Was hast du dir gewünscht? Ich habe es nicht ganz gehört.
Bag stenen lå en seddel: "Til den, der bliver længere end jeg."|Hinter dem Stein lag ein Zettel: „Für den, der länger bleibt als ich.“
Den kiste har jeg ledt efter i to år. Behold det, der var i.|Diese Truhe suche ich seit zwei Jahren. Behalte, was drin war.
Askeklostret. Der er lys i et enkelt vindue. Nogen er flyttet ind igen.|Das Aschenkloster. In einem einzigen Fenster ist Licht. Jemand ist wieder eingezogen.
Askeklostret. Tårnet er tomt, og alligevel lytter man efter klokken.|Das Aschenkloster. Der Turm ist leer, und doch lauscht man auf die Glocke.
+{0} % held med fund i fem minutter|+{0} % Glück bei Funden für fünf Minuten
Vindeby|Windheim
Alle døre er låst indefra.|Alle Türen sind von innen verschlossen.
Bortløben byboer|Entlaufener Städter
Nattevægter|Nachtwächter
Sodkryb|Rußkriecher
Husånd|Hausgeist
Klokkesvend|Glockengeselle
Bagerens kælder|Keller des Bäckers
Den tomme smedje|Die leere Schmiede
Under apoteket|Unter der Apotheke
Vindeby rådhus|Rathaus von Windheim
Borgmesteren holder stadig møde.|Der Bürgermeister hält noch immer Sitzung.
Arkivet|Archiv
Mødesalen|Sitzungssaal
Borgmester Tavs|Bürgermeister Stumm
Punkt to: Den fremmede er vedtaget væk.|Punkt zwei: Deine Beseitigung ist beschlossen.
Eventuelt! Er der nogen, der har noget til eventuelt?|Verschiedenes! Hat jemand etwas zu Verschiedenes?
Mødet er sat. Første punkt er dig.|Die Sitzung ist eröffnet. Der erste Punkt bist du.
Han lod byen stemme om, hvorvidt den skulle høre Stemmen. Der var ingen stemmer imod.|Er ließ die Stadt abstimmen, ob sie die Stimme hören solle. Es gab keine Gegenstimmen.
Han følger dagsordenen. Når han banker i bordet, skal du ud til siden.|Er folgt der Tagesordnung. Klopft er auf den Tisch, geh zur Seite.
Post til Vindeby|Post für Windheim
Jeg har båret breve til Vindeby i tyve år. De tre sidste nåede jeg ikke at hente. Kasserne står der sikkert endnu. Nogen skal læse dem, selv om det er for sent.|Ich habe zwanzig Jahre lang Briefe nach Windheim gebracht. Die letzten drei konnte ich nicht mehr abholen. Die Kästen stehen bestimmt noch da. Jemand sollte sie lesen, auch wenn es zu spät ist.
En postkasse|Ein Briefkasten
Tøm tre postkasser|Leere drei Briefkästen
"Kom hjem, når du kan." Alle tre. Så læser jeg dem højt i aften.|„Komm heim, wenn du kannst.“ Alle drei. Dann lese ich sie heute Abend laut vor.
Den sidste vagt|Die letzte Wache
Vindeby havde en vægter, der råbte timerne. Han råber dem stadig. Men han går i ring, og hver gang han råber, forsvinder der et lys i et vindue. Lad ham få fri.|Windheim hatte einen Wächter, der die Stunden ausrief. Er ruft sie noch immer. Aber er geht im Kreis, und jedes Mal erlischt in einem Fenster ein Licht. Gib ihm frei.
Vægteren, der aldrig fik fri|Der Wächter, der nie freihatte
Klokken er mange, og alt er vel. Sådan sagde han det, da jeg var dreng.|Spät ist die Stunde, und alles ist wohl. So sagte er es, als ich ein Junge war.
Et kryds på Vindeby|Ein Kreuz in Windheim
Du er solskoldet. Midt om natten.|Du hast Sonnenbrand. Mitten in der Nacht.
Så solen er fri igen? Den må gerne vente til i morgen.|Die Sonne ist also wieder frei? Sie darf gern bis morgen warten.
Der er sand i din rygsæk. Og i min suppe.|In deinem Rucksack ist Sand. Und in meiner Suppe.
Fuglene kom forbi i morges. De sang noget nyt.|Heute Morgen kamen die Vögel vorbei. Sie sangen etwas Neues.
Du har blade i håret. Lad dem sidde.|Du hast Blätter im Haar. Lass sie drin.
En eg med krone på. Jeg har set dummere konger.|Eine Eiche mit Krone. Ich habe schon dümmere Könige gesehen.
Du lugter af mose og gammelt øl.|Du riechst nach Moor und altem Bier.
Så er regningen endelig betalt.|Dann ist die Rechnung endlich bezahlt.
Lukketid. Det var også på tide.|Sperrstunde. Wurde auch Zeit.
Det var det møde. Endelig.|Das war's mit der Sitzung. Endlich.
Der er lys i et vindue i Vindeby. Et rigtigt et.|In einem Fenster in Windheim ist Licht. Echtes.
Ingen stemte imod dig, vel?|Niemand hat gegen dich gestimmt, oder?
Det ringer for mine ører. Men det er en god tone.|Mir klingeln die Ohren. Aber es ist ein guter Ton.
Bjerget er holdt op med at lytte. Det synger bare.|Der Berg lauscht nicht mehr. Er singt nur noch.
Han ledte efter én tone. Du gav ham den.|Er suchte einen einzigen Ton. Du hast ihn ihm gegeben.
Kom væk, når gulvet bliver rødt|Weg da, wenn der Boden rot wird
Nye evner|Neue Fertigkeiten
Hvert niveau giver et point til en evne|Jede Stufe gibt dir einen Punkt für eine Fertigkeit
Ultimativ evne|Ultimative Fertigkeit
Den fyldes, når du slår. Nu er den klar|Sie füllt sich, wenn du zuschlägst. Jetzt ist sie bereit
Smeden i lejren gør dit udstyr stærkere for guld|Der Schmied im Lager verstärkt deine Ausrüstung für Gold
Parade|Parade
Tryk lige før et slag, så vakler fjenden|Drück kurz vor einem Schlag, dann taumelt der Feind
Sæt dem i huller i dit udstyr. Her er den første|Setz sie in die Sockel deiner Ausrüstung. Hier ist der erste
Monsterbogen|Das Monsterbuch
Den husker alt, du fælder. Se under Opgaver|Es merkt sich alles, was du besiegst. Sieh unter Quests nach
Ylva har fået noget sjældent hjem i lejren|Ylva hat im Lager etwas Seltenes bekommen
To runer i det rigtige udstyr bliver til et ord. Spørg Brok|Zwei Runen in der richtigen Ausrüstung werden zu einem Wort. Frag Brok
Skikkelser|Gestalten
Fæld nok af en slags, så kan du blive til den. Se under Evner|Besiege genug von einer Art, dann kannst du sie werden. Sieh unter Fertigkeiten nach
Broks bog|Broks Buch
Han kan flytte kraften fra en legendarisk ting til en anden|Er kann die Kraft eines legendären Gegenstands auf einen anderen übertragen
Brok kan nu lave udstyr til dig fra bunden|Brok kann dir jetzt Ausrüstung von Grund auf schmieden
Tove har tre etager til dig, og de er nye hver dag|Tove hat drei Etagen für dich, und sie sind jeden Tag neu
Essen er kold. Sluk et af de sorte lys derude, så tænder jeg den for dig.|Die Esse ist kalt. Lösche draußen eine der schwarzen Kerzen, dann zünde ich sie für dich an.
Åbn alt nu|Jetzt alles öffnen
Alt er åbent|Alles ist offen
Ramt af {0}|Getroffen: {0}
et skud|ein Schuss
noget på gulvet|etwas auf dem Boden
noget rødt på gulvet|etwas Rotes auf dem Boden
Du havde stadig 1 eliksir|Du hattest noch 1 Trank
Du havde stadig {0} eliksirer|Du hattest noch {0} Tränke
Rul væk fra ringen|Rolle aus dem Kreis
Brug din evne, når der er mange|Setz deine Fertigkeit ein, wenn es viele sind
Hør, hvad Edda vil dig|Hör dir an, was Edda will
Din evne slår hårdere end et slag. Den koster mana, det lilla|Deine Fertigkeit trifft härter als ein Schlag. Sie kostet Mana, das Violette
Gå ud af den røde ring. Bagefter er den åben|Geh aus dem roten Kreis. Danach ist er offen
Gå først ud af ringen og så ind til den igen|Geh erst aus dem Kreis und dann wieder nah heran
Gå helt ind til den, og løb så ud|Geh ganz nah heran und lauf dann weg
Ringen vokser. Følg efter den indad|Der Kreis wächst. Folge ihm nach innen
Stil dig mellem de røde streger|Stell dich zwischen die roten Linien
Gå om bag den, når den løfter armen|Geh hinter den Feind, wenn er den Arm hebt
Gå om bag den, når den krummer sig|Geh hinter den Feind, wenn er sich krümmt
Gå helt ind til den. Inderst rammer den ikke|Geh ganz nah heran. Dort trifft er dich nicht
Løb væk fra den, til begge ringe er brugt|Lauf weg, bis beide Kreise verbraucht sind
Gå til siden. Løber den ind i en mur, er den åben|Geh zur Seite. Läuft er gegen eine Wand, ist er offen
Gå til siden to gange. Den kommer igen|Geh zweimal zur Seite. Er kommt zurück
Gå til siden, når stregen kommer|Geh zur Seite, wenn die Linie erscheint
Gå ud af ringen. Dér lander den|Geh aus dem Kreis. Dort landet er
Kuglerne følger dig. Rul forbi dem|Die Kugeln folgen dir. Rolle an ihnen vorbei
Bliv ved med at gå, så rammer det ikke|Bleib in Bewegung, dann trifft es nicht
Bliv ved med at gå, til det holder op|Bleib in Bewegung, bis es aufhört
Stil dig mellem strålerne, og flyt dig så ét skridt|Stell dich zwischen die Strahlen und geh dann einen Schritt weiter
Stil dig mellem strålerne, og følg dem rundt|Stell dich zwischen die Strahlen und geh mit ihnen im Kreis
To af dem er billeder. De falder for ét slag|Zwei davon sind Trugbilder. Sie fallen mit einem Schlag
Løb ind i lyset. Kun dér er du i sikkerhed|Lauf ins Licht. Nur dort bist du sicher
Løb væk, til den holder op med at snurre|Lauf weg, bis das Wirbeln aufhört
Han dukker op bag dig. Gå ud af ringen, og slå så|Er taucht hinter dir auf. Geh aus dem Kreis, dann schlag zu
Død munk|Toter Mönch
Hun lander, hvor du står. Gå ud af ringen, og bliv ved med at gå|Sie landet, wo du stehst. Geh aus dem Kreis und bleib in Bewegung
Gå ud af ringen, og bliv væk, til frosten har bredt sig|Geh aus dem Kreis und bleib weg, bis der Frost sich ausgebreitet hat
Gå ud af ringen, og bliv ved med at gå. Rødderne følger efter|Geh aus dem Kreis und bleib in Bewegung. Die Wurzeln folgen dir
Krusene falder, hvor du står. Bliv ved med at gå|Die Krüge landen, wo du stehst. Bleib in Bewegung
Nyklækket unge|Frisch geschlüpftes Junges
Halds vagt|Halds Wache
Stamgæst|Stammgast
Fæld dem, den kalder på, først|Besiege zuerst die Herbeigerufenen
Ild og fælder gør ondt, så længe du står i dem|Feuer und Fallen tun weh, solange du darin stehst
Gå til siden, når nogen sigter på dig|Geh zur Seite, wenn jemand auf dich zielt
Rødt på gulvet betyder flyt dig, før ringen er fuld|Rot auf dem Boden heißt: weg da, bevor der Kreis voll ist
Lok dem til dig få ad gangen, så de ikke står om dig|Locke immer nur ein paar an, damit sie dich nicht umzingeln
Et segl i {0} kan brydes nu|Hier kann jetzt ein Siegel gebrochen werden: {0}
Kisten i {0} kan åbnes nu|Die Truhe lässt sich jetzt öffnen: {0}
Et segl er brudt|Ein Siegel ist gebrochen
Forseglet kiste|Versiegelte Truhe
Seglet brydes, når du er niveau {0}|Das Siegel bricht, wenn du Stufe {0} erreichst
Seglet brydes, når {0} er faldet|Das Siegel bricht, wenn {0n} gefallen ist
Du har råd til et bedre våben hos Brok|Du kannst dir bei Brok eine bessere Waffe leisten
{0} guld til et bedre våben|{0} Gold bis zu einer besseren Waffe
{0} på næste niveau|{0} auf der nächsten Stufe
Ny evne|Neue Fertigkeit
{0} % til niveau {1}|{0} % bis Stufe {1}
1 drab til en ny skikkelse|Noch 1 Feind bis zu einer neuen Gestalt
{0} drab til en ny skikkelse|Noch {0} Feinde bis zu einer neuen Gestalt
Dit udstyr og dit niveau beholder du.|Deine Ausrüstung und deine Stufe behältst du.
Prøver du igen, starter du lige uden for bossens rum.|Beim nächsten Versuch startest du direkt vor dem Raum des Bosses.
Knoglelejren|Knochenlager
De døde har slået lejr og venter på nogen|Die Toten haben ein Lager aufgeschlagen und warten auf jemanden
Hængetræet|Galgenbaum
Én af dem hænger der ikke mere|Einer von ihnen hängt nicht mehr dort
Klokkerens tårn|Turm des Glöckners
Klokken er væk. Vogteren blev|Die Glocke ist fort. Der Wächter blieb
Offerstenen|Opferstein
Nogen ligger bundet og er stadig i live|Jemand liegt gefesselt da und lebt noch
Der er en vej ned under stenene|Unter den Steinen führt ein Weg hinab
Du har fundet alle stederne|Du hast alle Orte gefunden
Lykkehjulet|Glücksrad
Skæve Sune|Der krumme Sune
Skæve Sune i lejren lader dig satse guld. Det er svært at vinde|Beim krummen Sune im Lager kannst du Gold setzen. Gewinnen ist schwer
Hjulet er ikke smurt endnu. Kom igen, når du har noget at tabe.|Das Rad ist noch nicht geschmiert. Komm wieder, wenn du etwas zu verlieren hast.
Én tur til. Det siger de alle sammen.|Noch eine Runde. Das sagen sie alle.
Hjulet er ærligt. Det er mere, end man kan sige om mig.|Das Rad ist ehrlich. Das ist mehr, als man von mir sagen kann.
Tomt. Hjulet er ærligt. Det er bare ikke venligt.|Leer. Das Rad ist ehrlich. Es ist nur nicht nett.
Næsten. Det hedder også ingenting.|Fast. Das ist ein anderes Wort für nichts.
Tak for guldet. Det er i gode hænder.|Danke für das Gold. Es ist in guten Händen.
Ingenting. Jeg har set det ske for bedre folk.|Nichts. Das ist schon besseren Leuten passiert.
Se dér. Det kunne jeg have brugt selv.|Sieh an. Das hätte ich selbst gebrauchen können.
Et held. Gå nu, mens du er foran.|Glück gehabt. Geh jetzt, solange du vorn liegst.
Hjulet kan lide dig. Jeg er mere i tvivl.|Das Rad mag dich. Ich bin mir da weniger sicher.
Den store. Jeg har ikke set den falde i årevis. Tag den, før jeg fortryder.|Der Hauptgewinn. Den habe ich seit Jahren nicht fallen sehen. Nimm ihn, bevor ich es bereue.
Hjulet drejer|Das Rad dreht sich
Hvert felt har samme chance. De mørke felter er tomme.|Jedes Feld hat dieselbe Chance. Die dunklen Felder sind leer.
Stop hjulet|Rad anhalten
Drej for {0} guld|Drehen für {0} Gold
Den store præmie|Der Hauptgewinn
Du vandt|Du hast gewonnen
Du fik indsatsen igen|Du bekommst deinen Einsatz zurück
Indsats|Einsatz
Lille|Klein
Stor|Groß
Ting fra et sæt|Gegenstand aus einem Set
Legendarisk ting|Legendärer Gegenstand
Sjælden ting|Seltener Gegenstand
Magisk ting|Magischer Gegenstand
Ingenting|Nichts
Rune|Rune
Den tabte last|Die verlorene Fracht
Kuskene løb. Kasserne blev|Die Kutscher flohen. Die Kisten blieben
Den stille grav|Das stille Grab
Her er der ingen, der følger efter dig|Hierher folgt dir niemand
Tag til {0}|Reise nach: {0}
1 opgave er lagt til side, til der er plads|1 Quest ist zurückgestellt, bis Platz ist
{0} opgaver er lagt til side, til der er plads|{0} Quests sind zurückgestellt, bis Platz ist
Tilbage på listen|Wieder auf der Liste
Opgaven er klaret|Quest geschafft
vejen til {0}|der Weg nach: {0}
{0} flytter ind i lejren|{0} zieht ins Lager ein
Et sendebud|Ein Bote
Hør budskabet|Hör dir die Botschaft an
Et lig med en seddel|Eine Leiche mit einem Zettel
Seddel fra {0}|Zettel von {0}
Bud fra {0}|Nachricht von {0}
Hjælp mig først! De er her stadig!|Hilf mir zuerst! Sie sind noch hier!
Jeg finder selv hjem herfra.|Von hier finde ich allein nach Hause.
{0} er varm og tungere, end den ser ud. Hvad gør du med den?|{0}: warm und schwerer, als es aussieht. Was machst du damit?
Du følger den nu|Du folgst dieser Quest jetzt
Følg|Folgen
Læg til side|Zurückstellen
Tag frem|Hervorholen
Byt ind|Tauschen
{0} af {1} aktive|{0} von {1} aktiv
Der er fuldt. Historien tæller med som én af de tre. Når en af dem er klaret, dukker den næste op ude i verden.|Die Liste ist voll. Die Geschichte zählt als eine der drei. Ist eine geschafft, taucht die nächste draußen in der Welt auf.
Der er fuldt. Når en af dem er klaret, dukker den næste op ude i verden.|Die Liste ist voll. Ist eine geschafft, taucht die nächste draußen in der Welt auf.
De husker, hvor langt du er nået. Bytter du en ind, bliver {0} lagt til side.|Sie merken sich, wie weit du gekommen bist. Tauschst du eine ein, wird diese zurückgestellt: {0}.
Lagt til side|Zurückgestellt
De husker, hvor langt du er nået.|Sie merken sich, wie weit du gekommen bist.
Du har ingen opgaver lige nu. Folk i lejren har brug for hjælp, når de tre lys er slukket.|Du hast gerade keine Quests. Leute im Lager brauchen Hilfe, sobald die drei Kerzen gelöscht sind.
Vips|Vips
Sværhed|Schwierigkeit
Lærke|Lærke
Du har ingen opgaver lige nu. Folk med et udråbstegn i lejren har brug for hjælp, og ude i verden dukker der nye op.|Du hast gerade keine Quests. Leute mit einem Ausrufezeichen im Lager brauchen Hilfe, und draußen in der Welt tauchen neue auf.
Befri {0}|Befreie {0}
Urtekonen|Die Kräuterfrau
Sigrid gik ud efter urter og kom ikke hjem. De døde på Gravmarken har taget hende. Vi kunne bruge hende her i lejren.|Sigrid ging Kräuter sammeln und kam nicht heim. Die Toten auf den Grabfeldern haben sie. Wir könnten sie hier im Lager gebrauchen.
Så er der endelig nogen, der kan koge andet end vand.|Endlich jemand, der mehr kochen kann als Wasser.
Manden med nøglerne|Der Mann mit den Schlüsseln
Gamle Ib har passet på alles kister i fyrre år. Nu sidder han fast i Den døde skov. Hent ham, før han giver nøglerne fra sig.|Der alte Ib hat vierzig Jahre lang auf alle Truhen aufgepasst. Jetzt sitzt er im Toten Wald fest. Hol ihn, bevor er die Schlüssel hergibt.
Han talte nøglerne to gange. De var der alle.|Er hat die Schlüssel zweimal gezählt. Alle waren da.
Kortmageren|Die Kartenmacherin
Vigga tegner kort over Slaggemarken. Jeg har ikke fået et i tre uger. Det ligner hende ikke. Find hende.|Vigga zeichnet Karten der Schlackefelder. Seit drei Wochen habe ich keine bekommen. Das sieht ihr nicht ähnlich. Finde sie.
Hun er allerede i gang med et nyt.|Sie arbeitet schon an einer neuen.
Fire mod én|Vier gegen einen
Kåre skylder mig en jagt. Han gik ind på Vandfaldsbroen og kom ikke ud. Få ham med hjem.|Kåre schuldet mir eine Jagd. Er ging auf die Wasserfallbrücke und kam nicht zurück. Bring ihn heim.
Han siger, at han havde styr på det. Det havde han ikke.|Er sagt, er hatte alles im Griff. Hatte er nicht.
Stenhuggeren|Der Steinmetz
Odd huggede vores helgener. Nu holder de ham i Klagegangen og vil have et andet ansigt. Få ham ud.|Odd hat unsere Heiligen gemeißelt. Jetzt halten sie ihn im Klagegang fest und wollen ein anderes Gesicht. Hol ihn da raus.
Han ser på stenene igen. Det er et godt tegn.|Er schaut wieder die Steine an. Das ist ein gutes Zeichen.
Liv synger, så man glemmer mørket. Hun sidder på Slaggebroerne og tier, fordi Stemmen beder hende synge. Hent hende hjem.|Liv singt, dass man die Dunkelheit vergisst. Sie sitzt auf den Schlackebrücken und schweigt, weil die Stimme sie zum Singen drängt. Bring sie heim.
Hør. Hun synger. Det er længe siden, her lød sådan.|Hör. Sie singt. So hat es hier lange nicht geklungen.
Kulsviernes lejr|Lager der Köhler
Milerne ryger endnu. Folkene gør ikke|Die Meiler rauchen noch. Die Leute nicht
Kongeegen|Königseiche
Den døde sidst. Noget bor i den|Sie starb zuletzt. Etwas wohnt darin
Skovridertårnet|Turm des Försters
Han så det komme. Det hjalp ikke|Er sah es kommen. Es half nichts
Ulvegraven|Wolfsgrube
Nogen faldt i. Nogen råber|Jemand ist hineingefallen. Jemand ruft
Rodgabet|Wurzelschlund
Rødderne har åbnet en vej ned|Die Wurzeln haben einen Weg hinab geöffnet
Den væltede brændevogn|Umgestürzter Holzwagen
Brænde til en vinter, der ikke hørte op|Brennholz für einen Winter, der nie endete
Svamperingen|Hexenring
Træd ind. Her er der stille|Tritt ein. Hier ist es still
Minefolkenes lejr|Lager der Bergleute
De graver stadig. De har bare glemt hvorfor|Sie graben noch. Sie haben nur vergessen, warum
Den kolde ovn|Der kalte Ofen
Ilden gik ud. Fyrbøderen blev stående|Das Feuer ging aus. Der Heizer blieb stehen
Skorstenen|Der Schornstein
Den ses fra hele marken. Det ved de godt|Man sieht ihn vom ganzen Feld aus. Das wissen sie
Lænkepladsen|Kettenplatz
Én af lænkerne rasler endnu|Eine der Ketten rasselt noch
Den glemte skakt|Der vergessene Schacht
Stigen er væk. Vejen er der endnu|Die Leiter ist fort. Der Weg ist noch da
Malmvognen|Erzwagen
Ingen kom efter den sidste last|Niemand kam, um die letzte Ladung zu holen
Smedens hvil|Rast des Schmieds
En ambolt og lidt skygge|Ein Amboss und etwas Schatten
Strandrøvernes lejr|Lager der Strandräuber
De tændte falske blus. Nu venter de på dig|Sie entzündeten falsche Leuchtfeuer. Jetzt warten sie auf dich
Skibsribbene|Schiffsrippen
Et skib døde her. Noget andet flyttede ind|Hier starb ein Schiff. Etwas anderes zog ein
Skibsvraget|Schiffswrack
Lasten nåede aldrig i land. Mandskabet gjorde|Die Ladung kam nie an Land. Die Mannschaft schon
Fyrpasserens tårn|Turm des Leuchtfeuerwärters
Lyset gik ud. Vagten gjorde ikke|Das Licht ging aus. Die Wache nicht
Tidevandspælen|Gezeitenpfahl
Bundet til lavvande. Vandet stiger|Bei Ebbe festgebunden. Das Wasser steigt
Smuglerkløften|Schmugglerschlucht
Tovet hænger der endnu|Das Seil hängt noch da
Den strandede båd|Gestrandetes Boot
Lasten er tør. Næsten|Die Ladung ist trocken. Fast
Muslingehaven|Muschelgarten
Havet kommer herop for at hvile|Das Meer kommt hier herauf, um zu ruhen
Pelsjægernes lejr|Lager der Fallensteller
Bålet brænder. Ingen fryser mere|Das Feuer brennt. Niemand friert mehr
Frostkongens sæde|Sitz des Frostkönigs
Han satte sig for at hvile. Så kom sneen|Er setzte sich, um zu ruhen. Dann kam der Schnee
Stjernekiggerens tårn|Turm des Sternguckers
Kikkerten peger stadig opad|Das Fernrohr zeigt noch nach oben
Isgrebet|Griff des Eises
Frosset fast, men ikke færdig|Festgefroren, aber nicht am Ende
Den blå sprække|Blaue Spalte
Vinden kommer nedefra|Der Wind kommt von unten
Den tabte slæde|Der verlorene Schlitten
Hundene løb hjem. Slæden blev|Die Hunde liefen heim. Der Schlitten blieb
De varme sten|Die warmen Steine
Her smelter sneen. Ingen ved hvorfor|Hier schmilzt der Schnee. Niemand weiß, warum
Til forsiden|Zur Startseite
Mine helte|Meine Helden
Indstillinger|Einstellungen
Giv navn|Namen geben
Skift navn|Namen ändern
Slet|Löschen
Slet helt? Tryk igen|Ganz löschen? Noch einmal tippen
Fortryd sletningen|Löschen rückgängig machen
Helten er slettet|Der Held ist gelöscht
Helten kunne ikke slettes|Der Held konnte nicht gelöscht werden
Der er plads til otte helte. Slet en for at lave en ny.|Es ist Platz für acht Helden. Lösche einen, um einen neuen zu machen.
Historien er klaret|Die Geschichte ist geschafft
Navn|Name
Skriv navn|Namen schreiben
Heltens navn|Name des Helden
Hvad hedder din helt?|Wie heißt dein Held?
Foreslå et navn|Namen vorschlagen
Gem navn|Namen speichern
Forrige klasse|Vorige Klasse
Næste klasse|Nächste Klasse
Der er du jo, {0}.|Da bist du ja, {0}.
Godt at se dig, {0}.|Schön, dich zu sehen, {0}.
{0}! Kom og varm dig.|{0}! Komm und wärm dich.
Pas på dig selv, {0}.|Pass auf dich auf, {0}.
Se, det er {0}.|Seht mal, {0} ist da.
Vi talte lige om dig, {0}.|Wir haben gerade von dir gesprochen, {0}.
{0}. Vis mig klingen.|{0}. Zeig mir die Klinge.
{0}! Min bedste kunde. Sig det ikke til de andre.|{0}! Mein bester Kunde. Sag es nicht den anderen.
Jeg kendte dine skridt, {0}.|Ich habe deine Schritte erkannt, {0}.
Jeg bad for dig, {0}.|Ich habe für dich gebetet, {0}.
Du går for højt, {0}.|Du gehst zu laut, {0}.
Dér går {0}, der gik hele vejen ned.|Da geht {0}. Bis ganz nach unten und zurück.
Min datter leger, at hun er {0}.|Meine Tochter spielt, sie wäre {0}.
Et bål i ruinerne|Ein Feuer in den Ruinen
Lejren rejser sig|Das Lager erhebt sich
Muren står igen, og Øvepladsen er åben|Die Mauer steht wieder, und der Übungsplatz ist offen
Lejren bliver en landsby|Das Lager wird ein Dorf
Broen til Den gamle by er repareret|Die Brücke zur Altstadt ist repariert
Landsbyen får en port|Das Dorf bekommt ein Tor
Vejen til Den øvre by er åben|Der Weg zur Oberstadt ist offen
Landsbyen bliver til en by|Das Dorf wird eine Stadt
Nye huse bag muren, og lys i alle vinduer|Neue Häuser hinter der Mauer und Licht in allen Fenstern
Askeporten står igen|Aschentor steht wieder
Byen er hel. Statuen på pladsen ligner nogen|Die Stadt ist wieder heil. Die Statue auf dem Platz sieht jemandem ähnlich
Broen er faldet i dybet. Når Abbed Morvar er væk, tør vi hente tømmer til en ny.|Die Brücke ist in die Tiefe gestürzt. Wenn Abt Morvar fort ist, trauen wir uns, Holz für eine neue zu holen.
Derovre ligger Mindelunden. Vi bygger broen, når der er en sejr at mindes.|Da drüben liegt der Hain der Erinnerung. Wir bauen die Brücke, wenn es einen Sieg zu ehren gibt.
Den gamle by. Halvdelen af broen ligger i dybet. Så længe Kharn lever, går ingen derover.|Die Altstadt. Die halbe Brücke liegt in der Tiefe. Solange Kharn lebt, geht niemand hinüber.
Låst indefra. Edda siger, at den åbner sig, når Stemmen tier.|Von innen verschlossen. Edda sagt, es öffnet sich, wenn die Stimme schweigt.
Den gamle by|Altstadt
Folk fra landene|Leute aus den Ländern
Den øvre by|Oberstadt
Hvor man kan se langt|Wo man weit sehen kann
Broen er væk|Die Brücke ist fort
Lukket endnu|Noch geschlossen
Kroen|Wirtshaus
Tårnet|Turm
Færdig|Fertig
Trin {0} af 3|Stufe {0} von 3
{0}, trin {1} af 3|{0}, Stufe {1} von 3
{0} trin {1}: {2} guld og {3} jernstøv|{0} Stufe {1}: {2} Gold und {3} Eisenstaub
{0} trin {1}: {2} guld|{0} Stufe {1}: {2} Gold
{0}: færdig|{0}: fertig
{0}: når Stemmen er faldet|{0}: wenn die Stimme gefallen ist
{0}: når Abbed Morvar er faldet|{0}: wenn Abt Morvar gefallen ist
Byg for {0} guld og {1} jernstøv|Bauen für {0} Gold und {1} Eisenstaub
Byg for {0} guld|Bauen für {0} Gold
Alt hos Brok koster 10 % mindre.|Alles bei Brok kostet 10 % weniger.
Alt hos Brok koster 20 % mindre, og nyt udstyr fra ham er +1 fra starten.|Alles bei Brok kostet 20 % weniger, und neue Ausrüstung von ihm beginnt bei +1.
Alt hos Brok koster 30 % mindre, nyt udstyr er +2, og han kan forstærke én gang mere.|Alles bei Brok kostet 30 % weniger, neue Ausrüstung beginnt bei +2, und er kann einmal mehr verstärken.
Ylva har to varer mere.|Ylva hat zwei Waren mehr.
Ylva har fire varer mere, og én af dem hører altid til et sæt.|Ylva hat vier Waren mehr, und eine davon gehört immer zu einem Set.
Alt hos Ylva koster 15 % mindre.|Alles bei Ylva kostet 15 % weniger.
Du går mæt ud ad porten: 6 % mere liv i 10 minutter.|Du gehst satt aus dem Tor: 6 % mehr Leben für 10 Minuten.
Du går mæt ud ad porten: 9 % mere liv i 15 minutter.|Du gehst satt aus dem Tor: 9 % mehr Leben für 15 Minuten.
Du går mæt ud ad porten: 12 % mere liv i 20 minutter.|Du gehst satt aus dem Tor: 12 % mehr Leben für 20 Minuten.
Når du går ud, står den nærmeste kiste på dit kort.|Wenn du hinausgehst, steht die nächste Truhe auf deiner Karte.
Når du går ud, står de to nærmeste kister på dit kort.|Wenn du hinausgehst, stehen die zwei nächsten Truhen auf deiner Karte.
Når du går ud, står de tre nærmeste kister på dit kort.|Wenn du hinausgehst, stehen die drei nächsten Truhen auf deiner Karte.
Bygmester|Baumeisterin
Bygmesteren|Die Baumeisterin
Grethe, bygmester|Grethe, Baumeisterin
Grethe i lejren kan bygge smedjen, torvet og kroen større for guld|Grethe im Lager kann Schmiede, Marktplatz und Wirtshaus für Gold ausbauen
Kom igen, når du har prøvet lidt mere. Så taler vi om tømmer.|Komm wieder, wenn du etwas mehr erlebt hast. Dann reden wir über Holz.
Jeg har ikke mere at bygge. Det har jeg aldrig sagt før.|Ich habe nichts mehr zu bauen. Das habe ich noch nie gesagt.
Du bestemmer, hvad der kommer først. Jeg bestemmer, om det er i vater.|Du bestimmst, was zuerst kommt. Ich bestimme, ob es im Lot ist.
Den er færdig. Klap den på muren, når du går forbi.|Fertig. Klopf auf die Mauer, wenn du vorbeigehst.
Mere kan jeg ikke bygge, så længe Stemmen hvisker i stenene.|Mehr kann ich nicht bauen, solange die Stimme in den Steinen flüstert.
Ikke før Abbed Morvar er væk. Jeg bygger ikke noget, han kan brænde af.|Nicht, bevor Abt Morvar fort ist. Ich baue nichts, was er niederbrennen kann.
Den mur holder. Den næste holder længere.|Die Mauer hält. Die nächste hält länger.
Giv mig tømmer, så giver jeg dig et tag.|Gib mir Holz, dann gebe ich dir ein Dach.
Rør ikke ved snoren. Den er lige.|Fass die Schnur nicht an. Sie ist gerade.
Graver fra Gravmarken|Totengräber von den Grabfeldern
Klokkekolossen gik hen over min have i elleve år. Her. Den lå i dens fodspor.|Der Glockenkoloss ist elf Jahre lang durch meinen Garten gestapft. Hier. Das lag in seinem Fußabdruck.
Jeg har gravet for alle andre. Nu graver jeg en kælder.|Ich habe für alle anderen gegraben. Jetzt grabe ich einen Keller.
Der er stille i Gravmarken. Rigtig stille.|Auf den Grabfeldern ist es still. Richtig still.
God jord, det her. Lidt aske, men god.|Gute Erde hier. Etwas Asche, aber gut.
Skovkone fra Den døde skov|Waldfrau aus dem Toten Wald
Skoven slap os, da roden døde. Den lagde den her i min hånd.|Der Wald ließ uns los, als die Wurzel starb. Er legte mir das hier in die Hand.
Jeg har plantet noget bag støtterne. Sig det ikke til Odd.|Ich habe hinter den Statuen etwas gepflanzt. Sag es Odd nicht.
Træerne derude har fået blade. Tre, sidst jeg talte.|Die Bäume da draußen haben Blätter. Drei, als ich zuletzt zählte.
Lyt. Fugle.|Hör. Vögel.
Kulsvier fra Slaggemarken|Köhler von den Schlackefeldern
Slaggekongen er kold nu. Vi skrabede ham af. Det er godt jern.|Der Schlackekönig ist jetzt kalt. Wir haben ihn abgekratzt. Es ist gutes Eisen.
Broks kul er for vådt. Jeg har sagt det til ham.|Broks Kohle ist zu nass. Das habe ich ihm gesagt.
Mine hænder bliver aldrig rene. Det er fint nok.|Meine Hände werden nie sauber. Das ist schon in Ordnung.
Røgen herfra er hvid. Det er god røg.|Der Rauch hier ist weiß. Das ist guter Rauch.
Krydderihandler fra Det store sand|Gewürzhändler aus dem großen Sand
Amrek tog told af hvert et frø. Her er din del af det, han ikke fik.|Amrek nahm Zoll für jedes einzelne Korn. Hier ist dein Teil von dem, was er nicht bekam.
Smag. Nej, kun lidt. Nu skal du have vand.|Probier mal. Nein, nur ein bisschen. Jetzt brauchst du Wasser.
I skal have noget i den gryde. Alt andet end det, Gerda kommer i.|In den Topf muss etwas rein. Alles, nur nicht das, was Gerda hineintut.
Her er koldt. Men her er ingen konger.|Hier ist es kalt. Aber hier gibt es keine Könige.
Fuglefanger fra Sangskoven|Vogelfänger aus dem Singenden Wald
Rodkongen havde stjålet sangen. De bar det her med hjem i næbbet.|Der Wurzelkönig hatte das Lied gestohlen. Das haben sie im Schnabel heimgebracht.
Jeg fanger dem ikke mere. Jeg fodrer dem.|Ich fange sie nicht mehr. Ich füttere sie.
Den lille grå dér. Den synger falsk, men den synger.|Der kleine Graue da. Er singt falsch, aber er singt.
Vips har lovet at lade rederne være.|Vips hat versprochen, die Nester in Ruhe zu lassen.
Ølbrygger fra Tågemosen|Brauer aus dem Nebelmoor
Muld blandede mosevand i øllet. I tyve år. Drik det her i stedet.|Mulder hat Moorwasser ins Bier gemischt. Zwanzig Jahre lang. Trink lieber das hier.
Det skal stå en uge. Kom igen om en uge.|Es muss eine Woche ziehen. Komm in einer Woche wieder.
Ingen frøer i den her. Det lover jeg.|Hier sind keine Frösche drin. Versprochen.
En kro uden mand bag disken er bare et rum.|Ein Wirtshaus ohne jemanden hinterm Tresen ist nur ein Raum.
Fisker fra Den druknede kyst|Fischer von der Ertrunkenen Küste
Agnete|Agnete
Dækket på Agnete|Das Deck der Agnete
Kaptajn Villemand|Kapitän Villemand
Gå om bord på Agnete|An Bord der Agnete gehen
En klokke ringer ude i tågen|Eine Glocke läutet draußen im Nebel
Noget kommer ind mod kysten|Etwas kommt auf die Küste zu
Spøgelsesskibet har lagt til|Das Geisterschiff hat angelegt
Nå om bord, før klokken ringer igen|Komm an Bord, bevor die Glocke wieder läutet
Skibet sejler snart|Das Schiff legt bald ab
Agnete er sejlet|Die Agnete ist fort
Hun kommer igen en anden nat|Sie kommt in einer anderen Nacht wieder
Er det dig, Agnete?|Bist du es, Agnete?
Klokken kalder mandskabet op|Die Glocke ruft die Mannschaft herauf
Agnete er fri i nat|Die Agnete ist heute Nacht frei
Du har fået fodsporet Morild. Tag det på under Karakter|Du hast die Fußspur Meeresleuchten erhalten. Lege sie unter Charakter an
Gå i land|An Land gehen
Gå i land gennem lyset|Geh durch das Licht an Land
Han er faldet. Gå i land gennem lyset|Er ist gefallen. Geh durch das Licht an Land
Find ham agter på skibet|Finde ihn im Heck des Schiffs
Morild|Meeresleuchten
Gå om bord på skibet, der kommer i tågen|Geh an Bord des Schiffs, das im Nebel kommt
Rorik sejlede hen over mit net hver nat. Han smed det her over bord.|Rorik fuhr jede Nacht über mein Netz. Das hier warf er über Bord.
Der er ikke meget at fiske her. Men man vænner sig til det.|Viel zu fischen gibt es hier nicht. Aber man gewöhnt sich daran.
Jeg binder net. Børnene bruger dem som gynge.|Ich knüpfe Netze. Die Kinder benutzen sie als Schaukel.
Vinden er i vest. Det er den altid.|Der Wind kommt von Westen. Das tut er immer.
Skriver fra Vindeby|Schreiber aus Windheim
Borgmesterens regnskab gik ikke op. Det her er dit. Skriv under her. Nej, vent, det behøver du ikke.|Die Bücher des Bürgermeisters gingen nicht auf. Das hier gehört dir. Unterschreib hier. Nein, warte, musst du nicht.
Jeg skriver alles navne ned. Så glemmer vi ingen igen.|Ich schreibe alle Namen auf. Dann vergessen wir niemanden mehr.
Vindeby har holdt sit første møde uden Tavs. Det varede ti minutter.|Windheim hat seine erste Sitzung ohne Stumm abgehalten. Sie dauerte zehn Minuten.
Du står på side ét, to og fire.|Du stehst auf den Seiten eins, zwei und vier.
Dykker fra Den sunkne by|Taucher aus der Versunkenen Stadt
Da Ysra faldt, kunne vi se bunden. Den her lå foran tronen.|Als Ysra fiel, konnten wir den Grund sehen. Das hier lag vor dem Thron.
Jeg holder stadig vejret, når jeg sover.|Ich halte immer noch die Luft an, wenn ich schlafe.
Der er gader dernede. Jeg kunne vise dig vej.|Da unten gibt es Straßen. Ich könnte dir den Weg zeigen.
Tørre sko. Jeg havde glemt, hvordan det føles.|Trockene Schuhe. Ich hatte vergessen, wie sich das anfühlt.
Stensliber fra Krystaltinderne|Steinschleifer von den Kristallgipfeln
Stenklangen sprang i tusind stykker. Jeg har slebet det største.|Der Steinklang zersprang in tausend Stücke. Ich habe das größte geschliffen.
Slå let på den. Hører du? Et a.|Klopf leicht darauf. Hörst du? Ein A.
En god sten vil gerne ses. En dårlig vil gerne sælges.|Ein guter Stein will gesehen werden. Ein schlechter will verkauft werden.
Luften er tyk hernede. Som suppe.|Die Luft ist dick hier unten. Wie Suppe.
Slædefører fra Hvidvidden|Schlittenführer von der Weißen Weite
Fenrisungen tog mine hunde. Du tog den. Så er du også min flok.|Das Fenrisjunge holte sich meine Hunde. Du hast es geholt. Dann gehörst du auch zu meinem Rudel.
Vaks er en god hund. For varm, men god.|Rusty ist ein guter Hund. Zu warm, aber gut.
Kalder I det her kulde?|Das nennt ihr Kälte?
Jeg har hængt slæden op. Det er første gang.|Ich habe den Schlitten aufgehängt. Zum ersten Mal.
Stjernekigger fra Stjernetårnet|Sterngucker aus dem Sternenturm
Lytteren samlede på alt, der var værd at høre om. Det her er værd at eje.|Der Lauscher sammelte alles, was hörenswert war. Das hier ist es wert, es zu besitzen.
Der er en ny stjerne over porten. Jeg har ikke givet den navn endnu.|Über dem Tor steht ein neuer Stern. Ich habe ihm noch keinen Namen gegeben.
Man kan tænke højt heroppe nu.|Hier oben kann man jetzt laut denken.
Kikkerten er din, når du vil. Tør linsen af bagefter.|Das Fernrohr gehört dir, wann du willst. Wisch danach die Linse ab.
Hvor har du fundet den? Nej, sig det ikke.|Wo hast du das gefunden? Nein, sag es nicht.
Den dér ting lyser. Er det meningen, at den lyser?|Das Ding da leuchtet. Soll das leuchten?
Min mor fortalte om sådan en. Jeg troede, hun løj.|Meine Mutter erzählte von so einem. Ich dachte, sie lügt.
Hører du? Hammerslag. Det er en god lyd.|Hörst du? Hammerschläge. Das ist ein gutes Geräusch.
Det ligner næsten en by. Næsten.|Es sieht fast aus wie eine Stadt. Fast.
Grethe har smilet. Én gang. Jeg så det.|Grethe hat gelächelt. Einmal. Ich habe es gesehen.
Du kom ud af en revne. Folk plejer kun at gå ind i dem.|Du kamst aus einem Riss. Normalerweise gehen die Leute nur hinein.
Der er noget lilla på din støvle. Rør det ikke.|Da ist etwas Lilafarbenes an deinem Stiefel. Fass es nicht an.
I går var her et bål. Se nu.|Gestern war hier ein Lagerfeuer. Sieh es dir jetzt an.
Jeg har fået en dør. Jeg har lukket den tolv gange i dag.|Ich habe jetzt eine Tür. Ich habe sie heute zwölfmal zugemacht.
Flere kommer hver dag. De spørger alle efter dig.|Jeden Tag kommen mehr. Alle fragen nach dir.
Solen stod op i sandet i dag. Helt af sig selv.|Heute ging die Sonne über dem Sand auf. Ganz von allein.
Amrek? Ham med solen? Du er altså ikke bange for noget.|Amrek? Der mit der Sonne? Du hast wirklich vor nichts Angst.
Der synges i skoven igen. Falsk, men højt.|Im Wald wird wieder gesungen. Falsch, aber laut.
En konge af rødder. Hvad er det næste, en dronning af sten?|Ein König aus Wurzeln. Was kommt als Nächstes, eine Königin aus Stein?
Så er der lukket på Den sunkne kro. Det var på tide.|Das Versunkene Wirtshaus hat also geschlossen. Wurde auch Zeit.
Du drak vel ikke noget dernede?|Du hast da unten doch nichts getrunken?
Vindeby har åbnet skodderne. Alle på én gang.|Windheim hat die Fensterläden geöffnet. Alle auf einmal.
En borgmester? Ja, ja. Nogen skulle jo gøre det.|Ein Bürgermeister? Na ja. Irgendwer musste es ja tun.
Vi kunne høre tinderne synge helt herned i nat.|Heute Nacht hörten wir die Gipfel bis hier unten singen.
Du har krystal i skægget. Eller i håret. Overalt.|Du hast Kristall im Bart. Oder im Haar. Überall.
Det gamle alter|Der alte Altar
En velsignelse venter|Ein Segen wartet
Stenen er kold|Der Stein ist kalt
Stenen er kold. Den varmes op igen, mens du er ude.|Der Stein ist kalt. Er wird wieder warm, während du fort bist.
Navnene er slidt væk, men stenen er varm. Du kan bede om én ting.|Die Namen sind verwittert, aber der Stein ist warm. Du darfst um eine Sache bitten.
Rigdom|Reichtum
Styrke: 8 % mere skade i 15 minutter|Stärke: 8 % mehr Schaden für 15 Minuten
Liv: 8 % mere liv i 15 minutter|Leben: 8 % mehr Leben für 15 Minuten
Rigdom: 15 % mere guld og fund i 15 minutter|Reichtum: 15 % mehr Gold und Funde für 15 Minuten
8 % mere skade i 15 minutter|8 % mehr Schaden für 15 Minuten
8 % mere liv i 15 minutter|8 % mehr Leben für 15 Minuten
15 % mere guld og fund i 15 minutter|15 % mehr Gold und Funde für 15 Minuten
Stjernekikkerten|Das Fernrohr
Se efter noget sjældent|Nach etwas Seltenem suchen
Skyerne er i vejen|Wolken sind im Weg
Skyerne er i vejen. Prøv igen, når du har været ude.|Wolken sind im Weg. Versuch es wieder, wenn du draußen warst.
Et kryds, ridset i en klippe langt ude. Du tegner det af.|Ein Kreuz, in einen Felsen weit draußen geritzt. Du zeichnest es ab.
Du har allerede nok at lede efter.|Du hast schon genug zu suchen.
Vogterens kiste|Truhe des Wächters
Den har ventet på dig|Sie hat auf dich gewartet
I låget er der ridset et tal for hver vinter. Der er plads til én til.|In den Deckel ist für jeden Winter eine Zahl geritzt. Es ist noch Platz für eine.
Statuen|Die Statue
Læg hånden på den|Leg die Hand darauf
5 % mere skade|5 % mehr Schaden
5 % hurtigere løb|5 % schnelleres Laufen
5 % mindre skade taget|5 % weniger Schaden
I 2 minutter, fra du går ud af lejren|2 Minuten lang, ab dem Verlassen des Lagers
Styrke fra statuen|Stärke der Statue
5 % mere skade i 2 minutter|5 % mehr Schaden für 2 Minuten
5 % hurtigere løb i 2 minutter|5 % schnelleres Laufen für 2 Minuten
5 % mindre skade taget i 2 minutter|5 % weniger Schaden für 2 Minuten
Læs på soklen|Den Sockel lesen
Ansigtet er slidt væk. Nogen har gjort soklen ren, som om de venter på et nyt navn.|Das Gesicht ist verwittert. Jemand hat den Sockel gesäubert, als warte man auf einen neuen Namen.
I soklen er der hugget nye ord: Gik ned. Kom op igen.|In den Sockel sind neue Worte gemeißelt: Ging hinab. Kam wieder herauf.
Den rejsende|Der Reisende
Dér er du. Jeg har ventet på dig.|Da bist du ja. Ich habe auf dich gewartet.
Et øjeblik. Det er dig, jeg skal tale med.|Einen Moment. Mit dir muss ich sprechen.
Omrejsende|Fahrender Händler
Rasmus, omrejsende|Rasmus, fahrender Händler
En omrejsende har noget sjældent med til dig|Ein fahrender Händler hat dir etwas Seltenes mitgebracht
Jeg har kun én ting, og den er god. I morgen er jeg et andet sted.|Ich habe nur eine Sache, und die ist gut. Morgen bin ich woanders.
Se den i tasken|Sieh es dir in der Tasche an
Nej tak, gå bare|Nein danke, geh nur
Lad mig tænke|Lass mich überlegen
Bud|Bote
Et bud har noget til dig|Ein Bote hat etwas für dich
Jeg fandt det her på en, der ikke skulle bruge det mere. Der er et kryds på.|Das habe ich bei jemandem gefunden, der es nicht mehr brauchte. Da ist ein Kreuz drauf.
Har brug for hjælp|Braucht Hilfe
En fremmed har brug for hjælp|Ein Fremder braucht Hilfe
De tog alt på vejen herhen. Min datter er syg, og jeg har intet at betale med.|Auf dem Weg hierher haben sie mir alles genommen. Meine Tochter ist krank, und ich habe nichts, womit ich bezahlen kann.
Giv ham {0} guld|Gib ihm {0} Gold
Giv ham to eliksirer|Gib ihm zwei Tränke
Jeg kan ikke hjælpe|Ich kann nicht helfen
Du har ikke to eliksirer|Du hast keine zwei Tränke
Tak. Jeg glemmer det ikke. Næste gang du kommer hjem, ligger der noget til dig.|Danke. Das vergesse ich nicht. Wenn du das nächste Mal heimkommst, liegt etwas für dich bereit.
En pakke til dig|Ein Paket für dich
Der ligger en pakke ved bålet|Am Feuer liegt ein Paket
På sedlen står der: "Fra os alle sammen."|Auf dem Zettel steht: „Von uns allen.“
Et hul i jorden|Ein Loch im Boden
Vaks har gravet noget op|Rusty hat etwas ausgegraben
Der er tandmærker på. Vaks ser meget stolt ud.|Es hat Zahnabdrücke. Rusty sieht sehr stolz aus.
Brændet er tørt|Das Brennholz ist trocken
Broks esse er rødglødende|Broks Esse glüht rot
Essen har aldrig været varmere. Næste forstærkning får du for ingenting. Skynd dig.|Die Esse war nie heißer. Die nächste Verstärkung kostet dich nichts. Beeil dich.
En gave fra Ejnar|Ein Geschenk von Ejnar
Ejnar har betalt sin gæld|Ejnar hat seine Schuld bezahlt
På låget står der: "Hun er rask. Tak."|Auf dem Deckel steht: „Sie ist gesund. Danke.“
Nyt i lejren|Neues im Lager
{0} nye folk i lejren|{0} neue Leute im Lager
De har alle noget med til dig|Sie alle haben etwas für dich dabei
Bæltet er fyldt|Dein Gürtel ist voll
Vagten i tårnet|Die Wache im Turm
Har set {0} kister. De står på dit kort|Hat {0} Truhen gesehen. Sie stehen auf deiner Karte
Har set en kiste. Den står på dit kort|Hat eine Truhe gesehen. Sie steht auf deiner Karte
Grethe|Grethe
Ejnar|Ejnar
Rasmus|Rasmus
Asta|Asta
Esben|Esben
Ravna|Ravna
Torkil|Torkil
Samira|Samira
Alvilde|Alvilde
Bertel|Bertel
Karla|Karla
Poul|Poul
Maren|Maren
Yrsa|Yrsa
Iver|Iver
Runa|Runa
Du fandt {0}|Du hast {0a} gefunden
Krybskytternes lejr|Lager der Wilderer
De skød efter sangen|Sie schossen dem Gesang nach
Den tavse eg|Die stumme Eiche
Ingen fugle her. Lyt selv|Keine Vögel hier. Hör selbst
Fuglefængerens tårn|Turm des Vogelfängers
Burene står åbne. Næsten alle|Die Käfige stehen offen. Fast alle
Tornekredsen|Dornenkreis
Den voksede, mens nogen sov i den|Er wuchs, während jemand darin schlief
Grævlingegraven|Dachsbau
Nogen har gravet videre|Jemand hat weitergegraben
Honningkærren|Honigkarren
Bierne har spist det meste|Die Bienen haben das meiste gefressen
Blomsterengen|Blumenwiese
Sæt dig. Skoven synger for dig|Setz dich. Der Wald singt für dich
Tørvegravernes lejr|Lager der Torfstecher
De gravede for dybt og blev venlige med det, der kom op|Sie gruben zu tief und freundeten sich mit dem an, was heraufkam
Den gamle pil|Die alte Weide
Den græd ikke, før de hængte ham|Sie weinte erst, als man ihn hängte
Det skæve vagttårn|Der schiefe Wachturm
Det synker en tomme om året|Er sinkt jedes Jahr einen Zoll
Offerstenene|Opfersteine
Mosen skal have noget. Den fik nogen|Das Moor will etwas haben. Es bekam jemanden
Mosekonens dør|Tür der Moorhexe
Den stod på klem|Sie stand einen Spalt offen
Den tabte pram|Der verlorene Kahn
Færgemanden stod af. For tidligt|Der Fährmann stieg aus. Zu früh
Den tørre ø|Die trockene Insel
Her kan man stå. Det er sjældent|Hier kann man stehen. Das ist selten
Ørkenrøvernes lejr|Lager der Wüstenräuber
De har vand. De deler ikke|Sie haben Wasser. Sie teilen nicht
Brødrenes grave|Gräber der Brüder
De ligger side om side og taler ikke sammen|Sie liegen Seite an Seite und reden nicht miteinander
Karavanernes fyr|Leuchtfeuer der Karawanen
Det viste vej. Så kom sandet|Es wies den Weg. Dann kam der Sand
Solens ring|Kreis der Sonne
Bundet i middagssolen. Den går aldrig ned her|In der Mittagssonne festgebunden. Sie geht hier nie unter
Den plyndrede grav|Das geplünderte Grab
Tyvene gik ned. Ingen kom op med noget|Die Diebe gingen hinab. Keiner kam mit etwas herauf
Den begravede vogn|Der begrabene Wagen
Kamelerne nåede hjem|Die Kamele fanden heim
Den hemmelige oase|Die geheime Oase
Drik. Sig det ikke til nogen|Trink. Sag es niemandem
Plyndrernes lejr|Lager der Plünderer
De tog det hele. Så kunne de ikke komme ud|Sie nahmen alles. Dann kamen sie nicht mehr hinaus
Skafottet|Das Schafott
Bødlen var den eneste, der mødte op|Der Henker war der Einzige, der kam
Brandtårnet|Feuerwachturm
Klokken ringede. Ingen løb|Die Glocke läutete. Niemand rannte
Gabestokken|Der Pranger
Dømt for at lukke op|Verurteilt, weil jemand die Tür öffnete
Brønden uden bund|Bodenloser Brunnen
De smed ikke kun spande derned|Sie warfen nicht nur Eimer hinein
Flyttelæsset|Umzugswagen
Pakket i hast. Aldrig kørt|In Eile gepackt. Nie losgefahren
Rosenhaven|Rosengarten
Nogen vander den stadig|Jemand gießt ihn noch immer
Krystalminernes lejr|Lager der Kristallmine
De synger, mens de hugger. Falsk|Sie singen beim Hacken. Falsch
Ørnens rede|Adlerhorst
Den, der bor her, kom aldrig ned igen|Wer hier wohnt, kam nie wieder herunter
Ekkotårnet|Echoturm
Råb, og det svarer før dig|Ruf, und es antwortet vor dir
Klangringen|Klangkreis
Hver krystal holder på en stemme. Én lever|Jeder Kristall hält eine Stimme. Eine lebt
Revnen, der nynner|Die summende Spalte
Tonen kommer nedefra|Der Ton kommt von unten
Bjergbærernes last|Last der Bergträger
De satte den fra sig for at se på udsigten|Sie stellten sie ab, um die Aussicht zu genießen
Herfra kan man se alt det, man har gået|Von hier sieht man den ganzen Weg, den man gegangen ist
Genvej til lejren|Abkürzung zum Lager
En genvej er åben|Eine Abkürzung ist offen
Den går hjem til lejren, og du kan gå tilbage igen|Sie führt heim ins Lager, und du kannst auch wieder zurück
Vejen deler sig|Der Weg gabelt sich
Den døde skov er vejen i historien. Sangskoven er en stille omvej|Der Tote Wald ist der Weg der Geschichte. Der Singende Wald ist ein ruhiger Umweg
Prøvesten: {0}|Prüfstein: {0}
En prøvesten er vågnet: {0}|Ein Prüfstein ist erwacht: {0}
Prøven er bestået: {0}|Prüfung bestanden: {0}
Prøvestenen sover igen|Der Prüfstein schläft wieder
Den venter på dig|Er wartet auf dich
Sværmen|Der Schwarm
Rækken|Die Reihe
Kredsen|Der Kreis
Horden|Die Horde
Udfordreren|Der Herausforderer
Parret|Das Paar
Mange, svage og tæt sammen|Viele, schwach und dicht beisammen
De står på linje|Sie stehen in einer Linie
Skytter hele vejen rundt|Schützen ringsum
Din store evne er ladet|Deine ultimative Fertigkeit ist geladen
Én, der er værd at prøve kræfter med|Ein Gegner, an dem du dich messen kannst
To stærke på én gang|Zwei Starke auf einmal
Prøvet og bestået|Geprüft und bestanden
Bestå {0} styrkeprøver|Bestehe {0} Kraftproben
Tilbage fra de døde|Zurück von den Toten
Saml {0} dødsmærker|Sammle {0} Todesmale
Saml et dødsmærke|Sammle ein Todesmal
Dødsporten|Das Todestor
Dødsport: {0}|Todestor: {0}
Dødsporte|Todestore
Dødsport, trin {0}: kræver niveau {1}|Todestor, Rang {0}: erfordert Stufe {1}
Dødsmærker: {0} af {1}|Todesmale: {0} von {1}
{0}: trin {1}, kræver niveau {2}|{0}: Rang {1}, erfordert Stufe {2}
Porten kræver niveau {0}|Das Tor erfordert Stufe {0}
Gå ind igen, hvis du tør alligevel|Tritt noch einmal ein, wenn du es trotzdem wagst
Du har fundet en dødsport|Du hast ein Todestor gefunden
Den kræver niveau {0}. Den er kun for den, der har lyst|Es erfordert Stufe {0}. Es ist nur für die, die Lust darauf haben
Du har fået et dødsmærke|Du hast ein Todesmal erhalten
+{0} % skade og +{1} % liv for altid. {2} af {3}|Für immer +{0} % Schaden und +{1} % Leben. {2} von {3}
Porten er åben til trin {0}|Das Tor ist bis Rang {0} offen
Fæld herren, eller gå op igen|Besiege den Herrn oder geh wieder hinauf
Du er stærk nok til dødsporten i {0}|Du bist stark genug für dieses Todestor: {0}
Den første krypt|Die erste Krypta
Rodens underside|Unterseite der Wurzel
Køkkenet under kroen|Küche unter dem Wirtshaus
Galgehulen|Galgenhöhle
Den sorte sols kammer|Kammer der schwarzen Sonne
Den nederste esse|Die unterste Esse
Under tidevandet|Unter den Gezeiten
Den tolvte time|Die zwölfte Stunde
Isens hjerte|Herz des Eises
Den knuste tone|Der zerbrochene Ton
Abbed Ulrik den Glemte|Abt Ulrik der Vergessene
Rodfader|Wurzelvater
Kokken Slam|Koch Schlamm
Den Hængte|Der Gehängte
Den Sorte Sol|Die schwarze Sonne
Hammerfader Dorn|Hammervater Dorn
Den Druknede Søster|Die ertrunkene Schwester
Natvægter Tolv|Nachtwächter Zwölf
Isjomfruen|Eisjungfrau
Den Knuste Tone|Der zerbrochene Ton
Morvar fik klokken efter mig. Jeg fik aldrig lov at dø.|Morvar bekam die Glocke nach mir. Sterben durfte ich nie.
Ring igen. Ring, til de kommer op.|Läute noch einmal. Läute, bis sie heraufkommen.
Klostrets første abbed. Hans navn blev hugget ud af alle bøger.|Der erste Abt des Klosters. Sein Name wurde aus allen Büchern geschnitten.
Når klokken slår, er midten farlig først og kanten bagefter.|Wenn die Glocke schlägt, ist erst die Mitte gefährlich und dann der Rand.
Ulrik? Det navn har jeg kun set som et hul i en bog.|Ulrik? Den Namen kenne ich nur als Loch in einem Buch.
Alt, hvad du går på, er mig.|Alles, worauf du gehst, bin ich.
Jeg har drukket kongers blod. Dit er tyndt.|Ich habe das Blut von Königen getrunken. Deins ist dünn.
Rodkongen var kun et skud på ham.|Der Wurzelkönig war nur ein Trieb von ihm.
Bliv ikke stående, hvor jorden slår revner.|Bleib nicht stehen, wo der Boden aufreißt.
Skoven sover tungt i dag. Var det dig?|Der Wald schläft heute tief. Warst du das?
Gryden mangler noget. Den mangler altid noget.|Im Topf fehlt etwas. Es fehlt immer etwas.
Rør rundt! Rør rundt!|Umrühren! Umrühren!
Han lavede mad til kroen. Så slap maden op, men ikke gæsterne.|Er kochte für das Wirtshaus. Dann ging das Essen aus, aber die Gäste nicht.
Han kan ikke dreje, når han løber. Træd til siden.|Beim Rennen kann er nicht abbiegen. Geh zur Seite.
Jeg har spist på den kro. Sig ikke mere.|In dem Wirtshaus habe ich gegessen. Sag nichts mehr.
De tog ned rebet. De tog ikke mig ned.|Das Seil haben sie abgenommen. Mich nicht.
Du er ikke den første, der kom for sent.|Vor dir sind schon andere zu spät gekommen.
Dømt for noget, en anden gjorde. Den anden er død nu.|Verurteilt für die Tat eines anderen. Der andere ist jetzt tot.
Han lander, hvor du står. Rul, når ringen kommer.|Er landet, wo du stehst. Rolle, wenn der Kreis kommt.
Rebet hænger stille nu. Tak.|Das Seil hängt jetzt still. Danke.
Amrek tog lyset med sig. Jeg er resten.|Amrek nahm das Licht mit sich. Ich bin der Rest.
Se ikke op. Der er ikke noget deroppe mere.|Schau nicht hinauf. Da oben ist nichts mehr.
Solens bagside har også en konge.|Auch die Rückseite der Sonne hat einen König.
Strålerne drejer. Gå med dem rundt.|Die Strahlen drehen sich. Geh mit ihnen im Kreis.
Der var en skygge på solen i går. Den er væk.|Gestern lag ein Schatten auf der Sonne. Er ist weg.
Kharn var min lærling. Han var den blide.|Kharn war mein Lehrling. Er war der Sanfte.
Koldt jern knækker. Lad os se, hvad du er.|Kaltes Eisen bricht. Mal sehen, was du bist.
Den første smed under klostret. Hans ild gik ud, og han smedede videre.|Der erste Schmied unter dem Kloster. Sein Feuer ging aus, und er schmiedete weiter.
Lok ham ind i en mur, når han løber. Så er han åben.|Locke ihn gegen eine Wand, wenn er rennt. Dann ist er offen.
Dorn lærte min farfars farfar at slå. Og du slog ham.|Dorn hat dem Großvater meines Großvaters das Schlagen beigebracht. Und du hast ihn geschlagen.
Min søster fik kronen. Jeg fik havet på hovedet.|Meine Schwester bekam die Krone. Ich bekam das Meer auf den Kopf.
Træk vejret. Bare én gang. Så er det overstået.|Atme ein. Nur einmal. Dann ist es vorbei.
Ysra havde en søster. Det står der ingen steder.|Ysra hatte eine Schwester. Das steht nirgends.
Kuglerne følger dig, men de er langsomme. Løb i en bue.|Die Kugeln folgen dir, aber sie sind langsam. Lauf in einem Bogen.
Så Ysra havde en søster. Stakkels begge to.|Ysra hatte also eine Schwester. Die Armen, alle beide.
Klokken er tolv. Den har været tolv længe.|Es ist zwölf Uhr. Es ist schon lange zwölf.
Alle skal være inde nu. Alle.|Alle müssen jetzt drinnen sein. Alle.
Han gik runden hver nat. Så blev det ikke morgen.|Er ging jede Nacht seine Runde. Dann wurde es nicht mehr Morgen.
Tæl slagene. Der er altid en pause efter det sidste.|Zähl die Schläge. Nach dem letzten kommt immer eine Pause.
Klokken slog ét i nat. For første gang i mange år.|Heute Nacht schlug die Uhr eins. Zum ersten Mal seit vielen Jahren.
Stå stille. Så gør det ikke ondt.|Halt still. Dann tut es nicht weh.
Du er varm endnu. Det går over.|Du bist noch warm. Das geht vorbei.
Hun frøs ihjel, mens hun ventede på nogen. Hun venter endnu.|Sie erfror, während sie auf jemanden wartete. Sie wartet noch.
Når alt bliver mørkt, så find en af de lyse pletter.|Wenn alles dunkel wird, such dir einen der hellen Flecken.
Det er mildere i dag. Mærker I det?|Heute ist es milder. Merkt ihr es?
Bjerget sang engang. Jeg er der, hvor det holdt op.|Der Berg hat einst gesungen. Ich bin da, wo es aufhörte.
En tone til. Den, der flækker alt.|Noch ein Ton. Der, der alles spaltet.
Et stykke af bjerget, som slog sig løs, da sangen stoppede.|Ein Stück des Bergs, das sich losriss, als der Gesang verstummte.
Bølgerne kommer indefra og ud. Gå ind, når den første er slået.|Die Wellen laufen von innen nach außen. Geh hinein, sobald die erste durch ist.
Bjerget nynnede i morges. Jeg svarede.|Der Berg hat heute Morgen gesummt. Ich habe geantwortet.
Dit hjem|Dein Zuhause
Seng, skab og våben|Bett, Schrank und Waffen
En hytte med plads til fire våben på væggen. En nat i sengen giver 10 % mere erfaring i 15 minutter.|Eine Hütte mit Platz für vier Waffen an der Wand. Eine Nacht im Bett gibt 15 Minuten lang 10 % mehr Erfahrung.
Et rigtigt hus med plads til seks våben. En nat i sengen giver 15 % mere erfaring i 15 minutter.|Ein richtiges Haus mit Platz für sechs Waffen. Eine Nacht im Bett gibt 15 Minuten lang 15 % mehr Erfahrung.
Din egen gård med plads til otte våben. En nat i sengen giver 20 % mere erfaring i 20 minutter.|Dein eigener Hof mit Platz für acht Waffen. Eine Nacht im Bett gibt 20 Minuten lang 20 % mehr Erfahrung.
Våbenvæggen|Die Waffenwand
Våbenvæggen, {0} af {1}|Die Waffenwand, {0} von {1}
{0} af {1} våben|{0} von {1} Waffen
Hvert våben på væggen giver 1 % mere skade.|Jede Waffe an der Wand gibt 1 % mehr Schaden.
Hæng op: {0}|Aufhängen: {0}
Tag et våben ned|Eine Waffe abnehmen
Lad det hænge|Hängen lassen
Det kommer op i tasken.|Sie kommt in die Tasche.
{0} % mere skade fra væggen|{0} % mehr Schaden durch die Wand
Væggen er tom. Et sjældent våben, du ikke bruger mere, kan hænge her og gøre dig stærkere.|Die Wand ist leer. Eine seltene Waffe, die du nicht mehr brauchst, kann hier hängen und dich stärker machen.
Din seng|Dein Bett
Dit telt|Dein Zelt
Læg dig lidt|Leg dich kurz hin
Du er udhvilet|Du bist ausgeruht
Udhvilet|Ausgeruht
{0} % mere erfaring i {1} minutter|{0} % mehr Erfahrung für {1} Minuten
Du er ikke træt endnu. Sengen står her, når du kommer hjem igen.|Du bist noch nicht müde. Das Bett steht hier, wenn du wieder heimkommst.
Klædeskabet|Der Kleiderschrank
Skift udseende|Aussehen ändern
Den sidste, der faldt for dig|Wer zuletzt durch dich fiel
Den sidste, der faldt for dig.|Wer zuletzt durch dich fiel.
Så dybt har du været.|So tief warst du schon.
Der er stadig plads øverst.|Ganz oben ist noch Platz.
Revne {0}|Riss {0}
Så dybt har du været|So tief warst du schon
Der er stadig plads øverst|Ganz oben ist noch Platz
Der er fest i lejren|Im Lager ist ein Fest
Sæt dig til bords. Den er for dig|Setz dich an den Tisch. Es ist für dich
Det er markedsdag|Es ist Markttag
Fremmede boder ved bålet, og Ylva sælger billigere|Fremde Stände am Feuer, und Ylva verkauft billiger
Vagten har set fakler ude på vejen|Die Wache hat Fackeln auf dem Weg gesehen
Ring med portklokken, når du er klar til at tage imod dem|Läute die Torglocke, wenn du bereit bist, sie zu empfangen
Solveig|Solveig
Trine|Trine
Holger|Holger
Synger ved bålet|Singt am Feuer
Bytter tre for én|Tauscht drei gegen eins
Smag, det er gratis|Koste, es ist umsonst
Sæt dig. Den næste er god.|Setz dich. Das nächste ist gut.
Strengene er kolde. Giv mig et øjeblik.|Die Saiten sind kalt. Gib mir einen Moment.
Tre for én. Bedre bliver det ikke.|Drei gegen eins. Besser wird es nicht.
Vis mig, hvad du ikke vil have.|Zeig mir, was du nicht haben willst.
Smag først. Spørg bagefter.|Erst kosten. Dann fragen.
Det er pølse. Jeg siger ikke af hvad.|Das ist Wurst. Ich sage nicht, woraus.
Den gik ned, da alle gik hjem. {0} så op og slog blikket ned.|Alle gingen heim, einer ging hinab. {0} sah auf und dann beiseite.
{0} var stor, og natten var lang. Nu er der kun denne sang.|{0} war groß, und die Nacht war lang. Nun bleibt nichts als dieser Gesang.
Syv mand sagde: det kan ikke ske. {0} sagde det samme, og faldt ned.|Sieben Männer sagten: Das wird nie geschehen. {0} sagte es auch und ward nicht mehr gesehen.
Hæld op for den, der gik derud. {0} blev derude. Her er lys og brød.|Schenkt ein für den, um den es singt. {0} blieb. Trinkt, bis das Lied verklingt.
Der gik en helt ud ad porten i dag. Vi synger resten, når turen er slut.|Heut ging ein Held zum Tor hinaus. Den Rest singen wir, ist die Reise erst aus.
Visen bliver i hovedet|Das Lied bleibt im Kopf
10 % mere guld og mere liv, der kommer igen, i 10 minutter|10 % mehr Gold und schnellere Heilung für 10 Minuten
Kom med tre ting af samme slags sjældenhed. Så får du én, der er bedre.|Bring mir drei Dinge derselben Seltenheit. Dann bekommst du ein besseres.
Trine bytter|Trine tauscht
Tre af dine for én af mine. Jeg tager dem, du har mindst brug for.|Drei von deinen für eins von meinen. Ich nehme die, die du am wenigsten brauchst.
Byt: {0}|Tauschen: {0}
Ikke i dag|Heute nicht
Du har fået. Lad være med at se på mig på den måde.|Du hast schon was bekommen. Schau mich nicht so an.
Det smager af røg og peber|Es schmeckt nach Rauch und Pfeffer
15 % mere guld og fund i 15 minutter, og bæltet er fyldt|15 % mehr Gold und Funde für 15 Minuten, und dein Gürtel ist gefüllt
Der er mere, hvis du kan. Det kan ingen.|Es ist noch was da, wenn du kannst. Das kann keiner.
Mæt og glad|Satt und froh
10 % mere skade og liv i 20 minutter, og {0} guld fra dem alle sammen|10 % mehr Schaden und Leben für 20 Minuten und {0} Gold von ihnen allen
Festbordet|Die Festtafel
Sæt dig til bords|Setz dich zu Tisch
Slå alarm|Alarm schlagen
De er ved porten!|Sie sind am Tor!
Ind i teltene! Nu!|In die Zelte! Sofort!
Hold dem ude ved porten!|Haltet sie am Tor auf!
Jeg vidste det. Jeg sagde det.|Ich wusste es. Ich hab es gesagt.
Lejren bliver angrebet|Das Lager wird angegriffen
Hold porten|Halte das Tor
Den sidste flok|Das letzte Rudel
Der kommer flere|Es kommen noch mehr
Deres fører er med|Ihr Anführer ist dabei
Porten holdt|Das Tor hat gehalten
Lejren har lagt en tak til dig ved porten|Das Lager hat dir am Tor ein Dankeschön hingelegt
De andre løb til|Die anderen kamen angerannt
Resten blev jaget væk. Du er på benene igen|Der Rest wurde verjagt. Du bist wieder auf den Beinen
Du stod der bare. Midt i porten.|Du standst einfach da. Mitten im Tor.
Jeg gemte mig bag gryden. Fortæl det ikke til nogen.|Ich hab mich hinter dem Topf versteckt. Erzähl es keinem.
Hvis de kommer igen, så ring. Så gemmer jeg mig igen.|Wenn sie wiederkommen, läute. Dann versteck ich mich wieder.
De, der bliver siddende|Die Steckenbleiber
Vejen tilbage|Der Weg zurück
Kåben, ingen så|Der Mantel, den niemand sah
Vædderens pande|Die Stirn des Widders
Muren, der husker|Die Mauer, die sich erinnert
Ilden, der ikke sover|Das Feuer, das nicht schläft
Gnisten i isen|Der Funke im Eis
Det brudte lys|Das gebrochene Licht
Stjernerytterens støvler|Stiefel des Sternenreiters
Lænkede skridt|Gekettete Schritte
Krogen fra graven|Der Haken aus dem Grab
Hornet, de døde hører|Das Horn, das die Toten hören
Den summende streng|Die summende Saite
Den, der venter|Wer wartet
Byttets navn|Der Name der Beute
Dolkene bliver siddende i fjenderne. Rammer du med noget andet, bliver de alle revet ud på én gang.|Die Dolche bleiben in den Gegnern stecken. Triffst du mit etwas anderem, werden sie alle auf einmal herausgerissen.
Du kan springe tilbage til det sted, du kom fra, hvis du bruger evnen igen inden for tre sekunder.|Du kannst an deinen Ausgangspunkt zurückspringen, wenn du die Fertigkeit innerhalb von drei Sekunden erneut einsetzt.
Novaen skjuler dig i to et halvt sekund. Dit første slag bryder skyggen og rammer tre gange så hårdt. Bosser ser dig stadig.|Die Nova verbirgt dich zweieinhalb Sekunden lang. Dein erster Treffer bricht den Schatten und trifft dreimal so hart. Bosse sehen dich trotzdem.
Muren gemmer hvert slag, den tager. Når du sænker skjoldet, slår den dem alle tilbage i ét brag.|Die Mauer speichert jeden Schlag, den sie abfängt. Senkst du den Schild, schlägt sie alle in einem Knall zurück.
Du skubber fjenderne foran dig og kaster dem til sidst. Står der en mur, bliver de knust mod den.|Du schiebst die Gegner vor dir her und schleuderst sie am Ende weg. Steht dort eine Mauer, werden sie daran zerschmettert.
Ilden går ikke ud, så længe du bliver ved med at slå, og den vokser for hvert slag.|Das Feuer erlischt nicht, solange du weiterschlägst, und es wächst mit jedem Treffer.
Rammer ildkuglen en kold eller frossen fjende, springer isen og river alle omkring den.|Trifft der Feuerball einen unterkühlten oder gefrorenen Gegner, zerspringt das Eis und zerfetzt alle ringsum.
Du rider selv på meteoren. Intet kan ramme dig, før du lander sammen med den.|Du reitest selbst auf dem Meteor. Nichts kann dich treffen, bis du mit ihm landest.
Hvert skud, der flyver gennem isen, deler sig i tre.|Jeder Schuss, der durch das Eis fliegt, teilt sich in drei.
Rammer du en fjende, springer alle dine faldne hen til den og slår med det samme.|Triffst du einen Gegner, springen alle deine Gefallenen zu ihm und schlagen sofort zu.
Spyddet har modhager og river alle, det rammer, ind til dig.|Der Speer hat Widerhaken und reißt alle, die er trifft, zu dir heran.
Forbandede fjender er lænket sammen. Rammer du én, mærker de andre det halve.|Verfluchte Gegner sind aneinandergekettet. Triffst du einen, spüren die anderen die Hälfte.
Der løber et lyn mellem dine fælder, også lige efter at de er klappet. Det brænder alle, der går igennem.|Zwischen deinen Fallen läuft ein Blitz, auch kurz nachdem sie zugeschnappt sind. Er verbrennt alle, die hindurchgehen.
Står du stille, får viften en pil mere for hvert halve sekund, op til fem.|Stehst du still, bekommt der Fächer jede halbe Sekunde einen Pfeil dazu, bis zu fünf.
Jagten udpeger ét bytte, som falken bliver ved med at slå ned på. Fælder du det, begynder jagten forfra.|Die Jagd wählt eine Beute, auf die der Falke immer wieder herabstößt. Erlegst du sie, beginnt die Jagd von vorn.
{0} dolke|{0} Dolche
Fra skyggen|Aus dem Schatten
{0} slag tilbage|{0} Schläge zurück
Slaget tilbage|Schlag zurück
Byttet|Die Beute
Den faldende klokke|Die fallende Glocke
Gå væk fra klokken, og løb så helt ind til den. Dér når klangen dig ikke|Geh von der Glocke weg und lauf dann ganz an sie heran. Dort erreicht dich der Klang nicht
Den glødende kæde|Die glühende Kette
Kæden lukker sig om dig. Løb ud gennem hullet|Die Kette schließt sich um dich. Lauf durch die Lücke hinaus
Koret|Der Chor
Gulvet rammes ét stykke ad gangen. Gå hen, hvor det lige har slået ned|Der Boden wird Stück für Stück getroffen. Geh dorthin, wo es gerade eingeschlagen hat
Under loftet|Unter der Decke
Løb fra skyggen på gulvet. Når den står stille, falder hun|Lauf vor dem Schatten am Boden weg. Bleibt er stehen, lässt sie sich fallen
Den flyvende krone|Die fliegende Krone
Kronen kommer tilbage. Bliv væk fra hele buen|Die Krone kommt zurück. Halte dich vom ganzen Bogen fern
Tre snit i mørket|Drei Schnitte im Dunkeln
Gå til siden for hver streg. Der kommer tre|Weiche jeder Linie zur Seite aus. Es kommen drei
Bredsiden|Die Breitseite
Kuglerne kommer fra den ene side til den anden. Gå hen, hvor de lige har ramt|Die Kugeln kommen von einer Seite zur anderen. Geh dorthin, wo sie gerade eingeschlagen sind
Havets hvirvel|Der Strudel des Meeres
Stil dig mellem de to arme af vand|Stell dich zwischen die beiden Arme aus Wasser
Jagten|Die Jagd
Den løber rundt om dig. Gå til siden, når stregen kommer|Es läuft um dich herum. Geh zur Seite, wenn die Linie kommt
Den lytter|Er lauscht
Stå helt stille, til den er færdig med at lytte|Steh ganz still, bis er fertig gelauscht hat
Solhjulet|Das Sonnenrad
Gå med strålerne rundt. Det er lettest tæt på ham|Geh mit den Strahlen im Kreis. Nah bei ihm ist es am leichtesten
De jagende rødder|Die jagenden Wurzeln
Løb fra rødderne. Lok dem ind i ham selv, så er han åben|Lauf vor den Wurzeln weg. Locke sie in ihn selbst, dann ist er offen
Sidste omgang|Letzte Runde
Stil dig mellem tønderne|Stell dich zwischen die Fässer
Den klingende sten|Der klingende Stein
Halvdelen af gulvet slår først. Gå så derhen, hvor det lige har slået|Erst schlägt die eine Hälfte des Bodens zu. Geh dann dorthin, wo es gerade eingeschlagen hat
Afstemningen|Die Abstimmung
Den ene halvdel slår først. Gå så over på den|Eine Hälfte schlägt zuerst zu. Geh dann auf sie hinüber
De tretten slag|Die dreizehn Schläge
Slagene går rundt som et ur. Gå ud af midten før det sidste|Die Schläge laufen im Kreis wie eine Uhr. Geh vor dem letzten aus der Mitte
Flettede rødder|Verflochtene Wurzeln
Stil dig i et hul mellem rødderne, og flyt dig så ét skridt|Stell dich in eine Lücke zwischen den Wurzeln und geh dann einen Schritt weiter
Slaggefloden|Der Schlackestrom
Find den tørre stribe. Den flytter sig én gang|Finde den trockenen Streifen. Er verschiebt sich einmal
De to klokker|Die zwei Glocken
Løb ind til klokken, hver gang en er faldet|Lauf jedes Mal zur Glocke, wenn eine gefallen ist
Den drejende kæde|Die drehende Kette
Hullet i kæden drejer. Følg det, og løb ud|Die Lücke in der Kette dreht sich. Folge ihr und lauf hinaus
Fem reb|Fünf Seile
Gå til siden for hver streg. Der kommer fem|Weiche jeder Linie zur Seite aus. Es kommen fünf
De fire strømme|Die vier Strömungen
Stil dig mellem to af armene|Stell dich zwischen zwei der Arme
Vinterstille|Winterstille
Stå helt stille, begge gange hun lytter|Steh beide Male ganz still, wenn sie lauscht
Den sorte krans|Der schwarze Kranz
Gå med strålerne rundt. Halvvejs vender de|Geh mit den Strahlen im Kreis. Auf halbem Weg drehen sie um
Hele skovens rødder|Die Wurzeln des ganzen Waldes
Hele kælderen|Der ganze Keller
Stil dig mellem tønderne. Der kommer to rækker|Stell dich zwischen die Fässer. Es kommen zwei Reihen
Den knuste skala|Die zerbrochene Tonleiter
Skift plads tre gange. Gå altid derhen, hvor det lige har slået|Wechsle dreimal den Platz. Geh immer dorthin, wo es gerade eingeschlagen hat
Midnatsrunden|Die Mitternachtsrunde
Skift side, hver gang der er slået. Der kommer fire slag|Wechsle nach jedem Schlag die Seite. Es kommen vier Schläge
Stå stille!|Steh still!
Den hørte dig ikke|Er hat dich nicht gehört
For|Dafür
Imod|Dagegen
Den hvide dame|Die weiße Dame
Hun går den samme vej hver nat. Hun har glemt hvorhen.|Sie geht jede Nacht denselben Weg. Wohin, hat sie vergessen.
Kulkongen|Der Kohlenkönig
Han brændte skoven én gang. Den har ikke glemt det.|Er hat den Wald einmal niedergebrannt. Der hat es nicht vergessen.
Gnistmoderen|Die Funkenmutter
Hver gnist herude er et af hendes børn.|Jeder Funke hier draußen ist eins ihrer Kinder.
Månesangeren|Die Mondsängerin
Hun synger kun, når månen hører efter.|Sie singt nur, wenn der Mond zuhört.
Den blinde stjerneseer|Der blinde Sterndeuter
Han så for længe på den forkerte stjerne.|Er sah zu lange auf den falschen Stern.
Sangmoderen|Die Liedermutter
Alle viser i skoven begyndte med hende.|Alle Lieder des Waldes begannen mit ihr.
Mosebruden|Die Moorbraut
Brylluppet blev udsat. Hun venter stadig.|Die Hochzeit wurde verschoben. Sie wartet immer noch.
Den gyldne skarabæ|Der goldene Skarabäus
Den rullede solen op hver morgen. Så tabte den den.|Er rollte jeden Morgen die Sonne hinauf. Dann ließ er sie fallen.
Lygtetænderen|Der Laternenanzünder
Han tændte hver lygte i byen. Ingen slukkede ham.|Er zündete jede Laterne der Stadt an. Ihn löschte niemand.
Tusindklang|Tausendklang
Slå på den, og hele bjerget svarer.|Schlag darauf, und der ganze Berg antwortet.
Set ved {0}, kun om natten|Gesehen in der Gegend „{0}“, nur nachts
Et glemt lys brænder igen|Ein vergessenes Licht brennt wieder
{0} af 3 i {1}|{1}: {0} von 3
De tre lys i {0} brænder|{0}: Alle drei Lichter brennen
Alle glemte lys brænder|Alle vergessenen Lichter brennen
Ingen har set det i hundrede år|Das hat seit hundert Jahren niemand gesehen
Et lille lys|Ein kleines Licht
Det vil have dig med|Es will dir etwas zeigen
Kisten flyttede sig|Die Truhe hat sich bewegt
Nu er kisten træt|Jetzt ist die Truhe müde
Den bliver stående|Sie bleibt stehen
Blodstenen|Der Blutstein
Den tager af dit liv og giver igen. Gå, når du har fået nok|Er nimmt von deinem Leben und gibt dafür etwas zurück. Geh, wenn du genug hast
Du har ikke liv nok at give af|Du hast nicht genug Leben zum Geben
Blodstenen er stille igen|Der Blutstein ist wieder still
Du gav den alt, den ville have|Du hast ihm alles gegeben, was er wollte
Den sovende|Der Schläfer
Den sovendes skat|Der Schatz des Schläfers
Den vågnede aldrig|Er ist nie aufgewacht
Flere fund og mere guld et stykke tid|Mehr Funde und mehr Gold für eine Weile
For hver bunke sover den lettere|Mit jedem Haufen schläft er leichter
Den vågnede|Er ist aufgewacht
Zzz|Zzz
Du bærer ilden|Du trägst das Feuer
Nå hen til det kolde fyrfad, før den går ud|Erreiche die kalte Feuerschale, bevor es erlischt
Ilden nåede frem|Das Feuer hat es geschafft
{0} et stykke tid|{0} für eine Weile
Ilden gik ud|Das Feuer ist erloschen
Du kan hente den igen|Du kannst es noch einmal holen
Friske spor|Frische Spuren
Noget sjældent er gået den vej|Etwas Seltenes ist dort entlanggelaufen
De glemte lys|Die vergessenen Lichter
Tre i hvert land. Når de alle brænder, får du landets gave|Drei in jedem Land. Wenn alle brennen, bekommst du die Gabe des Landes
{0}: {1} af 3|{0}: {1} von 3
Et koldt fyrfad står frit, langt fra vejen|Eine kalte Feuerschale steht frei, weit weg vom Weg
Noget lyser svagt under en bunke krukker|Etwas leuchtet schwach unter einem Haufen Krüge
Et lille lys i luften vil vise vej|Ein kleines Licht in der Luft will den Weg zeigen
+3 % liv for altid|+3 % Leben für immer
+1,5 liv i sekundet for altid|+1,5 Leben pro Sekunde für immer
+3 % skade for altid|+3 % Schaden für immer
+3 % fart for altid|+3 % Tempo für immer
+3 % kortere ventetid for altid|+3 % kürzere Abklingzeit für immer
+1 mana i sekundet for altid|+1 Mana pro Sekunde für immer
+2 % undvigelse for altid|+2 % Ausweichen für immer
+15 % guld for altid|+15 % Gold für immer
+10 % flere fund for altid|+10 % mehr Funde für immer
+2 % kritisk chance for altid|+2 % kritische Chance für immer
{0} nye opgaver i lejren|{0} neue Quests im Lager
1 ny opgave i lejren|1 neue Quest im Lager
{0} venter på dig|{0} wartet auf dich
I gang|Läuft
Kan afsluttes|Kann abgegeben werden
Portalen åbner sig ikke|Das Portal öffnet sich nicht
Portalen slipper dig ikke ind|Das Portal lässt dich nicht hinein
Portal til lejren|Portal zum Lager
Ikke midt i en kamp mod en boss|Nicht mitten in einem Bosskampf
Ikke midt i en kamp mod en leder|Nicht mitten im Kampf gegen einen Anführer
Ikke så tæt på en boss|Nicht so nah bei einem Boss
Klar igen om {0}|Wieder bereit in {0}
Portalen falder sammen|Das Portal fällt zusammen
Portalen står allerede åben|Das Portal steht schon offen
Se den|Ansehen
Se dem|Ansehen
Se, hvad han kan gøre|Sieh, was er kann
Tag den|Nehmen
Slå på den her|Hier zuschlagen
Gratis|Umsonst
Du kan tage én af dem.|Du kannst eins davon nehmen.
Tryk på en ting for at se den.|Tippe auf einen Gegenstand, um ihn anzusehen.
Sådan ser du ud med den|So siehst du damit aus
Du har valgt et andet udseende under Karakter. Det skjuler den her, til du vælger det fra.|Du hast unter „Charakter“ ein anderes Aussehen gewählt. Es verdeckt dieses, bis du es abwählst.
Ikke midt i en prøve|Nicht mitten in einer Prüfung
Ikke, mens ritualet er i gang|Nicht während des Rituals
Ikke, mens der er fjender på dig|Nicht, solange dich Gegner angreifen
Portal hjem|Portal nach Hause
Gå hjem og sælg, og kom tilbage til samme sted|Geh nach Hause zum Verkaufen und komm an dieselbe Stelle zurück
Lås|Sperren
Lås op|Entsperren
Låst op|Entsperrt
Låst. Den kan ikke sælges eller smadres|Gesperrt. Kann nicht verkauft oder zerlegt werden
Du har låst den ting. Lås den op i tasken, hvis Brok skal bruge den.|Du hast diesen Gegenstand gesperrt. Entsperre ihn in der Tasche, wenn Brok ihn verwenden soll.
Det, der er bedre end dit eget, bliver aldrig solgt. Det gør det, du har låst, heller ikke.|Was besser ist als deins, wird nie verkauft. Was du gesperrt hast, auch nicht.
Største slag {0}|Größter Treffer {0}
+{0} % mod dit forrige udstyr|+{0} % gegenüber deiner vorigen Ausrüstung
−{0} % mod dit forrige udstyr|−{0} % gegenüber deiner vorigen Ausrüstung
Det samme som dit forrige udstyr|Genauso wie deine vorige Ausrüstung
Øv dig, og se din skade|Übe und sieh deinen Schaden
Én sjælden handel|Ein seltenes Angebot
Sylfest har én sjælden ting med|Sylfest hat etwas Seltenes dabei
Pas på den. Jeg gjorde det ikke.|Pass gut darauf auf. Ich hab es nicht getan.
Sylfest|Sylfest
{0}. Halv pris, fordi den er tung at bære.|{0}. Halber Preis, weil es schwer zu tragen ist.
Ikke lige nu|Jetzt nicht
Jeg har kun én ting med. Til gengæld er den god.|Ich habe nur eine Sache dabei. Dafür ist sie gut.
Jeg rejser i morgen. Det gør jeg altid.|Morgen reise ich ab. Das tue ich immer.
Træk et kort|Eine Karte ziehen
Runa lægger kort ved bålet|Runa legt Karten am Feuer
Det var det kort, jeg også ville have taget.|Die Karte hätte ich auch genommen.
Tre kort med bagsiden op. Nej, vent. Du må gerne se dem.|Drei Karten, verdeckt. Nein, warte. Du darfst sie gern sehen.
{0}: {1} i 20 minutter|{0}: {1} für 20 Minuten
{0} i 20 minutter|{0} für 20 Minuten
8 % mere skade|8 % mehr Schaden
10 % mere liv|10 % mehr Leben
15 % mere guld og fund|15 % mehr Gold und Funde
Sværdet|Das Schwert
Træet|Der Baum
Månen|Der Mond
Kortene ligger klar. De har ventet på dig.|Die Karten liegen bereit. Sie haben auf dich gewartet.
Træk et kort. Det bider ikke. Ikke det første.|Zieh eine Karte. Sie beißt nicht. Die erste nicht.
Et gratis slag med hammeren|Ein kostenloser Hammerschlag
Eskil forstærker én ting gratis|Eskil verstärkt dir einen Gegenstand umsonst
Den holdt. Den holdt! Sig det til Brok.|Es hat gehalten. Es hat gehalten! Sag es Brok.
Eskil|Eskil
Vælg én ting, du har på. Jeg slår ét slag, og det er gratis.|Wähl etwas, das du trägst. Ich schlage einmal zu, und es kostet nichts.
{0} til +{1}|{0} auf +{1}
Den er blevet stærkere|Es ist stärker geworden
Jeg er i lære. Sig det ikke til Brok, hvis det går galt.|Ich bin noch Lehrling. Sag es nicht Brok, wenn es schiefgeht.
Første gang er gratis. Det siger mester, man skal sige.|Das erste Mal ist umsonst. Der Meister sagt, das soll man sagen.
Den stod her i morges|Heute Morgen stand sie hier
Der står en fremmed kiste i lejren|Im Lager steht eine fremde Truhe
En drivvåd kiste|Eine triefend nasse Truhe
Ingen ved, hvem der har stillet den. I låget står der dit navn, stavet forkert.|Niemand weiß, wer sie hingestellt hat. Im Deckel steht dein Name, falsch geschrieben.
Vælg en ædelsten|Wähl einen Edelstein
Hjørdis har ædelsten med fra bjerget|Hjørdis hat Edelsteine vom Berg mitgebracht
Godt. Så kan jeg gå oprejst igen.|Gut. Jetzt kann ich wieder aufrecht gehen.
Hjørdis|Hjørdis
Tag én. Så er der to tilbage, og det er lige, hvad jeg kan bære.|Nimm einen. Dann bleiben zwei, und das ist genau, was ich tragen kann.
Tre sten i lommen, og jeg kan kun bære to.|Drei Steine in der Tasche, und ich kann nur zwei tragen.
Bjerget gav mig dem. Jeg gav det min hammer.|Der Berg hat sie mir gegeben. Ich gab ihm meinen Hammer.
Et kort med et kryds|Eine Karte mit einem Kreuz
Ask har fundet et skattekort|Ask hat eine Schatzkarte gefunden
Grav dybt. Dybere end det.|Grab tief. Tiefer als das.
Ask|Ask
Kortet er ægte. Krydset er i hvert fald.|Die Karte ist echt. Das Kreuz jedenfalls.
Tag kortet|Die Karte nehmen
Jeg fandt et kryds. Jeg har for ondt i knæet til resten.|Ich hab ein Kreuz gefunden. Für den Rest tut mir das Knie zu weh.
Kort er lette. Det er spaden, der er tung.|Karten sind leicht. Der Spaten ist schwer.
Du har jo lommerne fulde af kort. Så tag min pung i stedet, den er lettere.|Du hast die Taschen ja voller Karten. Dann nimm meinen Beutel, der ist leichter.
Tag guldet|Das Gold nehmen
Vælg en rune|Wähl eine Rune
Vidar har tre runer med|Vidar hat drei Runen dabei
Den valgte dig. Jeg holdt bare posen.|Sie hat dich gewählt. Ich hab nur den Beutel gehalten.
Vidar|Vidar
Tag én, og sæt den, hvor den passer. Brok ved, hvilke der hører sammen.|Nimm eine und setz sie ein, wo sie passt. Brok weiß, welche zusammengehören.
Tre tegn. Kun ét af dem er dit.|Drei Zeichen. Nur eins davon ist deins.
Rør ikke, før du har valgt.|Nichts anfassen, bevor du gewählt hast.
Alt dit er bedre, end jeg kan lave det. Tag jernstøvet i stedet.|Alles, was du hast, ist besser, als ich es machen kann. Nimm lieber den Eisenstaub.
Tag jernstøvet|Den Eisenstaub nehmen
I lejren i dag|Heute im Lager
Dagens gæst|Gast des Tages
Pungen er fuld|Dein Beutel ist voll
Kort|Karte
Verdenskort|Weltkarte
Find mig|Wo bin ich?
Udgang|Ausgang
Dit mærke|Deine Markierung
Tryk på kortet for at sætte dit mærke|Tippe auf die Karte, um deine Markierung zu setzen
Tryk på mærket for at fjerne det|Tippe auf die Markierung, um sie zu entfernen
Der har du ikke været endnu|Dort warst du noch nicht
Dertil er der ingen vej|Dorthin führt kein Weg
Brug en vejsten for at rejse|Reise über einen Wegstein
{0} af {1} steder fundet|{0} von {1} Orten gefunden
Dit bytte fra sidst er samlet op|Deine Beute vom letzten Mal ist eingesammelt
{0} ting|{0} Dinge
Telefonen er fuld|Das Handy ist voll
Din helt kan ikke gemmes. Slet noget på telefonen, og åbn spillet igen|Dein Held kann nicht gespeichert werden. Lösch etwas auf dem Handy und öffne das Spiel neu
Se den i brug|Im Einsatz sehen
Uden valg|Ohne Wahl
Afspil klippet|Clip abspielen
Luk klippet|Clip schließen
Uden|Ohne
Med|Mit
Rang 5|Rang 5
Uden evnen|Ohne Fertigkeit
Med evnen|Mit Fertigkeit
Skade i klippet|Schaden im Clip
Skade taget|Erlittener Schaden
Liv tilbage|Leben übrig
Gange brugt|Eingesetzt
Mana at bruge|Verfügbares Mana
Liv og mana fra drab|Leben und Mana durch Tötungen
Brandskade|Brandschaden
Største combobonus|Höchster Combo-Bonus
Løbefart|Lauftempo
Skade, du tager|Schaden, den du nimmst
Ventetid|Abklingzeit
Mest liv|Am meisten Leben
Skade tilbage|Zurückgeworfener Schaden
Liv i sekundet|Leben pro Sekunde
Mana i sekundet|Mana pro Sekunde
Mest mana|Am meisten Mana
Liv og mana pr. drab|Leben und Mana pro Tötung
Skade fra dem, der hjælper dig|Schaden deiner Helfer
Skade mod det, der brænder|Schaden gegen Brennende
Skade mod kolde fjender|Schaden gegen Unterkühlte
Sporet i skoven|Die Spur im Wald
Vaks lå ikke ved bålet i morges. Der er kun spor efter ham, ud ad porten og mod Den døde skov. Han har aldrig før forladt mig om natten. Find ham.|Rusty lag heute Morgen nicht am Feuer. Da sind nur seine Spuren, zum Tor hinaus und auf den Toten Wald zu. Er hat mich noch nie nachts verlassen. Finde ihn.
Han valgte dig. Det gør han kun én gang.|Er hat dich gewählt. Das tut er nur einmal.
Følg sporene efter Vaks|Folge Rustys Spuren
Gå hen til Vaks|Geh zu Rusty
Hold dem væk fra Vaks|Halte sie von Rusty fern
Tag halsbåndet|Nimm das Halsband
Halsbåndet|Das Halsband
Potespor. Han har løbet, og han er ikke stoppet.|Pfotenabdrücke. Er ist gerannt, ohne anzuhalten.
Der ligger en kriger mellem rødderne. Vaks ligger hos ham og rejser sig ikke.|Zwischen den Wurzeln liegt ein Krieger. Rusty liegt bei ihm und steht nicht auf.
Han vil ikke gå. Og der kommer nogen mellem træerne.|Er will nicht weg. Und da kommt etwas zwischen den Bäumen.
Så blev der stille. I krigerens hånd ligger et slidt halsbånd med et navn: Vaks.|Dann wurde es still. In der Hand des Kriegers liegt ein abgenutztes Halsband mit einem Namen: Rusty.
Noget kalder fra mørket med en død stemme. Vaks løfter hovedet.|Aus dem Dunkel ruft etwas mit toter Stimme. Rusty hebt den Kopf.
Kom, lille hund. Din herre er her hos mig. Her er varmt.|Komm, kleiner Hund. Dein Herr ist hier bei mir. Hier ist es warm.
Vaks vender ryggen til mørket og sætter sig ved din side. Fra nu af går han med dig.|Rusty kehrt der Dunkelheit den Rücken und setzt sich an deine Seite. Von nun an geht er mit dir.
Der er du, gamle dreng. Kom, så får du dit bånd på igen. Han er din nu. Pas på ham, så passer han på dig.|Da bist du ja, alter Junge. Komm, du kriegst dein Halsband wieder. Er gehört jetzt zu dir. Pass auf ihn auf, dann passt er auf dich auf.
Vaks har gøet ad kæmper. Men ikke ad høns.|Rusty hat Riesen angebellt. Aber keine Hühner.
Vaks går med dig|Rusty geht mit dir
Han henter det guld, du løber fra|Er holt das Gold, das du liegen lässt
Vaks løber til lejren|Rusty läuft ins Lager
Han sælger dit skrammel og er tilbage om et minut|Er verkauft deinen Plunder und ist in einer Minute zurück
1 ting|1 Ding
Vaks er tilbage|Rusty ist zurück
Vaks er på vej|Rusty ist unterwegs
Vaks er tilbage om et minut|Rusty ist in einer Minute zurück
Vaks er tilbage om {0} sekunder|Rusty ist in {0} Sekunden zurück
Send Vaks med skrammel|Rusty mit Plunder losschicken
Selv: ja|Von selbst: ja
Selv: nej|Von selbst: nein
Vaks sælger selv, når tasken er ved at være fuld|Rusty verkauft von selbst, wenn die Tasche fast voll ist
Sælg 1 overflødig ting for {0} guld|1 überflüssigen Gegenstand für {0} Gold verkaufen
Sælg {0} overflødige ting for {1} guld|{0} überflüssige Gegenstände für {1} Gold verkaufen
Sæt og legendariske ting, du ikke har brug for. Nye kræfter og sæt, du samler på, bliver i tasken.|Sets und legendäre Gegenstände, die du nicht brauchst. Neue Kräfte und Sets, die du sammelst, bleiben in der Tasche.
Fortryd salget|Verkauf rückgängig machen
Fortryd købet|Kauf rückgängig machen
Købet er fortrudt|Der Kauf ist rückgängig gemacht
Træk en vare herover for at købe den.|Zieh eine Ware hierher, um sie zu kaufen.
Træk en ting herover for at sælge den.|Zieh einen Gegenstand hierher, um ihn zu verkaufen.
Læg den på ambolten|Auf den Amboss legen
Salget er fortrudt|Der Verkauf ist rückgängig gemacht
Flyt plusser|Plus übertragen
Flyt, og tag den på for {0} guld|Übertragen und anlegen für {0} Gold
Flyt til det, du har på, for {0} guld|Auf das Angelegte übertragen für {0} Gold
De to ting bytter plusser. Bagefter kan du sælge den gamle.|Die beiden Gegenstände tauschen ihre Pluszahlen. Danach kannst du den alten verkaufen.
Plusserne er flyttet|Die Pluszahlen sind übertragen
Brok kan flytte +{0} over på den. Så er den bedre end det, du har på.|Brok kann +{0} darauf übertragen. Dann ist es besser als das, was du trägst.
Ja, jeg hjælper|Ja, ich helfe
Jeg er ikke sikker endnu|Ich bin noch nicht sicher
Oluf|Oluf
Sidsel|Sidsel
Kirsten|Kirsten
Jeppe|Jeppe
Mogens|Mogens
Hov. Du trækker vejret. Det er der ikke mange her, der gør.|Hoppla. Du atmest ja. Das tun hier nicht viele.
Jeg har gravet her i fyrre år. De plejer at blive liggende.|Seit vierzig Jahren grabe ich hier. Normalerweise bleiben sie liegen.
Der er stille i jorden igen. Det er sådan, jeg kan lide den.|Die Erde ist wieder still. So mag ich sie.
Tre sten denne gang. Og så satte jeg mig på dem.|Diesmal drei Steine. Und dann hab ich mich draufgesetzt.
Kom forbi en anden gang. Bare ikke for tidligt, hvis du forstår.|Komm mal wieder vorbei. Nur nicht zu früh, wenn du verstehst.
Den tomme grav|Das leere Grab
Jeg har gravet grave her i fyrre år, og i morges var en af dem tom.|Seit vierzig Jahren hebe ich hier Gräber aus, und heute Morgen war eins davon leer.
Ingen har gravet den op. Den er skubbet op nedefra. Det var Sorte Anders, der lå i den, og ham var der ingen, der savnede.|Niemand hat es aufgegraben. Es wurde von unten aufgedrückt. Der schwarze Anders lag drin, und den hat keiner vermisst.
Hans støvler har sat spor hele vejen. Vil du lægge ham ned igen?|Seine Stiefel haben den ganzen Weg Spuren hinterlassen. Legst du ihn wieder hinein?
Godt. Følg støvlerne. Han trak altid på det venstre ben.|Gut. Folg den Stiefeln. Er hat immer das linke Bein nachgezogen.
Det forstår jeg godt. Jeg bliver her og holder øje med de andre.|Das versteh ich gut. Ich bleib hier und behalt die anderen im Auge.
Sporene går den vej. Han kan ikke være nået langt med det ben.|Die Spuren gehen da lang. Mit dem Bein kann er nicht weit gekommen sein.
Er det gjort? Så ruller jeg tre sten oven på ham. To var åbenbart ikke nok.|Ist es getan? Dann wälz ich drei Steine auf ihn. Zwei waren wohl nicht genug.
Følg støvlesporene fra den tomme grav|Folge den Stiefelspuren vom leeren Grab
Dybe spor af støvler. Det ene ben slæber efter det andet.|Tiefe Stiefelspuren. Ein Bein schleift hinter dem anderen her.
Sporene holder op. Han står stille og venter på nogen.|Die Spuren enden. Er steht still und wartet auf jemanden.
Sorte Anders|Der schwarze Anders
Læg Sorte Anders i jorden igen|Bring den schwarzen Anders wieder unter die Erde
Vent! Du har et sværd. Må jeg spørge dig om noget?|Warte! Du hast ein Schwert. Darf ich dich was fragen?
Jeg går ikke længere alene. Ikke i mørke.|Ich gehe nicht mehr allein. Nicht im Dunkeln.
Bålet brænder hele natten nu. Så kan min bror se, hvor vi bor.|Das Feuer brennt jetzt die ganze Nacht. So kann mein Bruder sehen, wo wir wohnen.
Jeg har lagt et sted til dig ved ilden. Det er dit, når du vil.|Ich habe dir einen Platz am Feuer freigehalten. Er gehört dir, wann immer du willst.
Min bror gik ind i skoven for tre dage siden. Han hedder Anton. Hvis du møder ham, så sig, at jeg er hjemme.|Mein Bruder ging vor drei Tagen in den Wald. Er heißt Anton. Wenn du ihn triffst, sag ihm, dass ich zu Hause bin.
Vejen hjem|Der Weg nach Hause
Jeg har gået i ring siden i går. Vores plads ligger derovre, men der står nogen på stien, og de vender sig hver gang, jeg træder på en gren.|Seit gestern laufe ich im Kreis. Unser Lagerplatz ist da drüben, aber auf dem Pfad steht jemand, und sie drehen sich jedes Mal um, wenn ich auf einen Zweig trete.
Jeg kan godt finde vej. Jeg tør bare ikke gå den alene. Vil du gå med mig hjem?|Den Weg finde ich schon. Ich trau mich nur nicht allein. Bringst du mich nach Hause?
Tak. Jeg går forrest. Bliv tæt på, ja?|Danke. Ich gehe voran. Bleib nah bei mir, ja?
Nej. Nej, det er klart. Så venter jeg, til der kommer en anden.|Nein. Nein, klar. Dann warte ich, bis jemand anderes kommt.
Er du klar? Jeg går, når du går.|Bist du so weit? Ich gehe, wenn du gehst.
Der er vores telt. Det står her endnu. Nu tænder jeg op, og så slukker jeg ikke igen. Tag dem her, de var min fars.|Da ist unser Zelt. Es steht noch. Jetzt mache ich Feuer, und ich lösche es nie wieder. Nimm die hier, sie gehörten meinem Vater.
Følg Sidsel hjem|Bring Sidsel nach Hause
Bag dig! Jeg bliver her!|Hinter dir! Ich bleibe hier!
Min far sagde altid, at man ikke skulle tælle gravene. Jeg er nået til nitten.|Mein Vater sagte immer, man soll die Gräber nicht zählen. Ich bin bei neunzehn.
Hørte du det? Nej. Det var bare vinden. Sig, at det var vinden.|Hast du das gehört? Nein. Das war nur der Wind. Sag, dass es der Wind war.
Der er røg! Nej, det er tåge. Men vi er tæt på nu.|Da ist Rauch! Nein, das ist Nebel. Aber wir sind jetzt nah dran.
Du der. Du har et ærligt ansigt. Det er sjældent her.|Du da. Du hast ein ehrliches Gesicht. Das ist selten hier.
Min mand ringede deroppe i tredive år. Nu er det mig, der hører efter.|Mein Mann hat da oben dreißig Jahre lang geläutet. Jetzt bin ich diejenige, die lauscht.
Jeg ringer med den hver aften. Ét slag for ham og ét for dig.|Ich läute sie jeden Abend. Einmal für ihn und einmal für dich.
Den, der lyver, ser altid på ens hænder. Husk det.|Wer lügt, schaut einem immer auf die Hände. Merk dir das.
Jeppe kommer med fisk om søndagen nu. Jeg siger tak. Jeg tæller også mine skeer.|Jeppe bringt jetzt sonntags Fisch. Ich sage danke. Und zähle meine Löffel.
Den lille sølvklokke|Das silberne Glöckchen
Min mand var klokker. Det eneste, jeg har efter ham, er en lille klokke af sølv, og i nat blev den stjålet.|Mein Mann war Glöckner. Das Einzige, was mir von ihm bleibt, ist ein silbernes Glöckchen, und heute Nacht wurde es gestohlen.
Kun to har været her: Jeppe, der fisker, og Mogens, der har får. De siger begge to, at det var den anden.|Nur zwei waren hier: Jeppe, der fischt, und Mogens, der Schafe hat. Beide sagen, es war der andere.
En af dem lyver. Vil du finde ud af hvem?|Einer von ihnen lügt. Findest du heraus, wer?
Jeppe bor nede ved dammen. Mogens går ved Hængetræet. Lyt efter det, de ikke siger.|Jeppe wohnt unten am Teich. Mogens ist beim Galgenbaum. Achte auf das, was sie nicht sagen.
Så sidder jeg her lidt endnu. Den, der har taget den, sover nok heller ikke.|Dann sitze ich hier noch ein bisschen. Wer es genommen hat, schläft wohl auch nicht.
Har du talt med dem begge to? Skynd dig ikke. En løgn bliver ringere af at vente.|Hast du mit beiden gesprochen? Lass dir Zeit. Eine Lüge wird vom Warten nicht besser.
Hør, hvad Jeppe og Mogens siger|Hör dir an, was Jeppe und Mogens sagen
Mig? Jeg har siddet ved dammen og fisket hele natten! Jeg fangede ni. Mogens gik forbi med noget under kappen. Noget, der klirrede.|Ich? Ich hab die ganze Nacht am Teich gesessen und gefischt! Neun Stück hab ich gefangen. Mogens ging vorbei, mit etwas unterm Mantel. Etwas, das klingelte.
Et af mine lam var væk, så jeg gik rundt med lygten hele natten. Jeg kom forbi dammen ved midnat. Der sad ingen. Mere ved jeg ikke.|Eins meiner Lämmer war weg, also lief ich die ganze Nacht mit der Laterne herum. Um Mitternacht kam ich am Teich vorbei. Da saß niemand. Mehr weiß ich nicht.
Jeppes fiskegrej|Jeppes Angelzeug
Se på Jeppes fiskegrej ved dammen|Sieh dir Jeppes Angelzeug am Teich an
En fiskestang og et tomt net. Der er spindelvæv på snøren, og nettet er knastørt.|Eine Angel und ein leeres Netz. An der Schnur hängen Spinnweben, und das Netz ist knochentrocken.
Fortæl Kirsten, hvem der lyver|Sag Kirsten, wer lügt
Du har set dem begge i øjnene nu. Hvem af dem lyver?|Du hast jetzt beiden in die Augen gesehen. Wer von ihnen lügt?
Jeppe lyver|Jeppe lügt
Mogens lyver|Mogens lügt
Spindelvæv på snøren. Ni fisk, sagde han! Jeg gik derned, og han gav mig klokken, før jeg havde åbnet munden. Hør, hvor fint den synger.|Spinnweben an der Schnur. Neun Fische, hat er gesagt! Ich ging hinunter, und er gab mir das Glöckchen, bevor ich den Mund aufgemacht hatte. Hör, wie schön es klingt.
Det sagde jeg til Mogens, og han gik uden et ord. Næste morgen lå klokken på mit trin, og den lugtede af fisk. Det var Jeppe. Men uden dig havde han aldrig fået dårlig samvittighed.|Das sagte ich Mogens, und er ging ohne ein Wort. Am nächsten Morgen lag das Glöckchen auf meiner Schwelle und roch nach Fisch. Es war Jeppe. Aber ohne dich hätte er nie ein schlechtes Gewissen bekommen.
Fiskene bider ikke. De er begyndt at kigge på mig i stedet.|Die Fische beißen nicht. Sie starren stattdessen mich an.
Der er langt til bunden af den dam. Længere, end der burde være.|Es ist weit bis zum Grund von diesem Teich. Weiter, als es sein sollte.
Jeg har sagt undskyld. To gange. Hun lod mig gøre det tre.|Ich hab mich entschuldigt. Zweimal. Sie wollte es dreimal hören.
Nu fisker jeg faktisk. Det er meget sværere, end jeg troede.|Jetzt fische ich wirklich. Das ist viel schwerer, als ich dachte.
Jeg havde tolv får. Nu har jeg elleve og en, der ikke vil kigge på mig.|Ich hatte zwölf Schafe. Jetzt habe ich elf und eins, das mich nicht ansehen will.
Hold dig fra træet derovre. Fårene gør, og de er klogere end os.|Halt dich von dem Baum da drüben fern. Die Schafe tun das auch, und sie sind klüger als wir.
Lammet kom selv hjem. Det havde en klokke om halsen, som jeg ikke har givet det.|Das Lamm kam von selbst nach Hause. Es hatte eine Glocke um den Hals, die ich ihm nicht gegeben habe.
Jeg er ikke vred på Jeppe. Fårene er.|Ich bin Jeppe nicht böse. Die Schafe schon.
Henrik|Henrik
Anton|Anton
Rikke|Rikke
Dagny|Dagny
Malthe|Malthe
Kasper|Kasper
Regitse|Regitse
Bo|Bo
Gorm|Gorm
Tage|Tage
Ditlev|Ditlev
Bente|Bente
Selim|Selim
Nadia|Nadia
Omar|Omar
Villads|Villads
Johanne|Johanne
Asmus|Asmus
Krag|Krag
Klaus|Klaus
Elna|Elna
Valdemar|Valdemar
Torgny|Torgny
Gunhild|Gunhild
Halvor|Halvor
Eira|Eira
Sindre|Sindre
Stå stille! Nej. Du er et menneske. Undskyld.|Halt! Nein. Du bist ein Mensch. Verzeih.
Vi var seks på vagt her. De andre hørte nogen kalde.|Wir waren sechs auf Wache hier. Die anderen hörten jemanden rufen.
Jeg sov i ni timer. Ni! Jeg drømte ikke engang.|Ich habe neun Stunden geschlafen. Neun! Ich habe nicht mal geträumt.
Der er stadig nogen, der kalder derude. Jeg har lært at synge højere.|Da draußen ruft immer noch jemand. Ich habe gelernt, lauter zu singen.
Ingen er kommet for at afløse mig. Men du kom. Det tæller.|Niemand kam, um mich abzulösen. Aber du kamst. Das zählt.
Jeg har ikke sovet i tre nætter. Vi var seks, der passede ilden her, og nu er der kun mig.|Ich habe seit drei Nächten nicht geschlafen. Zu sechst haben wir hier das Feuer gehütet, und jetzt bin nur noch ich da.
Går den ud, kommer de helt ind på vejen. Holder jeg øjnene åbne, begynder jeg at kende dem.|Geht es aus, kommen sie bis an den Weg. Halte ich die Augen offen, fange ich an, sie zu erkennen.
Vil du tage den ene nat? Bare den ene. Så jeg kan lukke øjnene.|Übernimmst du eine Nacht? Nur die eine. Damit ich die Augen zumachen kann.
Bålet er klar deroppe. Tænd det, og bliv ved det, til solen står op. Hvis nogen kalder på dig, så er det ikke mig.|Das Feuer da oben ist vorbereitet. Zünde es an und bleib dabei, bis die Sonne aufgeht. Wenn dich jemand ruft, bin ich es nicht.
Nej, det er i orden. Jeg står her jo alligevel.|Nein, schon gut. Ich stehe ja sowieso hier.
Bålet ligger lidt nord for os. Jeg lover at sove, hvis du lover at blive.|Das Feuer liegt ein Stück nördlich von uns. Ich verspreche zu schlafen, wenn du versprichst zu bleiben.
Er det morgen? Er det virkelig morgen? Du stod der hele natten. Giv mig dit våben et øjeblik, så sliber jeg det. Det er det eneste, jeg kan gøre godt.|Ist es Morgen? Ist es wirklich Morgen? Du hast die ganze Nacht dagestanden. Gib mir kurz deine Waffe, ich schleife sie. Das ist das Einzige, was ich gut kann.
Vagtbålet|Das Wachfeuer
Tænd vagtbålet, og hold det i gang, til det bliver morgen|Zünde das Wachfeuer an und halte es bis zum Morgen am Brennen
Ilden tager fat. Skoven bliver mørkere rundt om den, og noget begynder at gå.|Das Feuer greift. Der Wald ringsum wird dunkler, und etwas setzt sich in Bewegung.
Der er lys mellem stammerne. De går hjem, én efter én.|Zwischen den Stämmen ist Licht. Sie gehen heim, einer nach dem anderen.
Hallo? Er du virkelig? Sig noget, som skoven ikke ville sige.|Hallo? Gibt es dich wirklich? Sag etwas, was der Wald nicht sagen würde.
Jeg kan se vejen herfra. Det er bare benene, der ikke vil.|Ich kann den Weg von hier sehen. Nur die Beine wollen nicht.
Er hun hjemme? Så ved jeg, hvilken vej jeg skal gå.|Sie ist zu Hause? Dann weiß ich, in welche Richtung ich muss.
Jeg bliver her, til benet kan bære. Så går jeg efter røgen.|Ich bleibe hier, bis das Bein mich trägt. Dann gehe ich dem Rauch nach.
Skoven kalder stadig med Sidsels stemme. Men nu ved jeg, at den lyver.|Der Wald ruft immer noch mit Sidsels Stimme. Aber jetzt weiß ich, dass er lügt.
Et ord til Sidsel|Ein Wort an Sidsel
Jeg gik ind efter brænde, og så hørte jeg min søster kalde. Dybere og dybere inde. Men det var ikke hende.|Ich ging Brennholz holen, und da hörte ich meine Schwester rufen. Immer tiefer im Wald. Aber sie war es nicht.
Nu er mit ben brækket, og Sidsel tror nok, jeg er død. Hun er et sted på Gravmarken.|Jetzt ist mein Bein gebrochen, und Sidsel hält mich bestimmt für tot. Sie ist irgendwo auf den Grabfeldern.
Vil du finde hende og sige, at jeg lever? Giv hende mit tørklæde, ellers tror hun ikke på det.|Suchst du sie und sagst ihr, dass ich lebe? Gib ihr meinen Schal, sonst glaubt sie es nicht.
Tak. Hun tæller grave, når hun er bange. Så ved du, hvem hun er.|Danke. Sie zählt Gräber, wenn sie Angst hat. Daran erkennst du sie.
Nej. Du har dit eget at gå efter. Det forstår jeg.|Nein. Du hast deine eigenen Wege. Das verstehe ich.
Fandt du hende? Sidsel. Hun er på Gravmarken, uden for skoven.|Hast du sie gefunden? Sidsel. Sie ist auf den Grabfeldern, vor dem Wald.
Hun græd? Så er hun sur på mig. Det er godt. Det er rigtig godt.|Sie hat geweint? Dann ist sie wütend auf mich. Das ist gut. Das ist richtig gut.
Giv Antons tørklæde til Sidsel på Gravmarken|Gib Sidsel auf den Grabfeldern Antons Schal
Det tørklæde har jeg selv strikket. Hvor har du det fra?|Den Schal habe ich selbst gestrickt. Woher hast du ihn?
Lever han? Lever han!? Det fjols. Det kæmpestore, dumme fjols. Sig, at jeg venter med maden.|Er lebt? Er lebt!? Dieser Trottel. Dieser riesengroße, dumme Trottel. Sag ihm, ich warte mit dem Essen.
Han kommer, når benet kan bære|Er kommt, wenn das Bein ihn trägt
Hører du det? Der. Nu er det der igen.|Hörst du das? Da. Da ist es wieder.
Vi brændte kul, min mand og jeg. Skoven gav, og vi tog ikke for meget.|Wir haben Kohle gebrannt, mein Mann und ich. Der Wald gab, und wir nahmen nicht zu viel.
Her er så stille om natten nu. Jeg troede, jeg ville savne det. Det gør jeg ikke.|Nachts ist es jetzt so still hier. Ich dachte, ich würde es vermissen. Tu ich nicht.
Jeg tænder milen igen i morgen. Han ville have skældt mig ud for at vente så længe.|Morgen zünde ich den Meiler wieder an. Er hätte geschimpft, weil ich so lange gewartet habe.
Stemmen i træerne|Die Stimme in den Bäumen
Min mand døde i efteråret. Jeg vaskede ham selv, og jeg lagde ham selv i jorden.|Mein Mann starb im Herbst. Ich habe ihn selbst gewaschen, und ich habe ihn selbst in die Erde gelegt.
Men hver nat går han rundt derude og kalder på mig. Han siger, at han fryser. Han siger, at jeg skal komme.|Aber jede Nacht läuft er da draußen herum und ruft nach mir. Er sagt, dass er friert. Er sagt, ich soll kommen.
Det er ikke ham. Jeg ved det godt. Få det til at holde op, før jeg går derud alligevel.|Er ist es nicht. Das weiß ich. Sorg dafür, dass es aufhört, bevor ich doch hinausgehe.
Det går fra min dør og ind mellem træerne. Sporene er for store til at være hans.|Es geht von meiner Tür zwischen die Bäume. Die Spuren sind zu groß für seine.
Så stopper jeg voks i ørerne en nat til.|Dann stopfe ich mir noch eine Nacht Wachs in die Ohren.
Det kaldte lige igen. Med hans stemme. Det er ikke hans ord, men det er hans stemme.|Eben hat es wieder gerufen. Mit seiner Stimme. Es sind nicht seine Worte, aber es ist seine Stimme.
Det holdt op midt i mit navn. Så er han død nu. Rigtig død. Tak. Tag hans ring, den skal ikke ligge i en skuffe.|Es hörte mitten in meinem Namen auf. Dann ist er jetzt tot. Wirklich tot. Danke. Nimm seinen Ring, der soll nicht in einer Schublade liegen.
Følg sporene fra Rikkes dør|Folge den Spuren von Rikkes Tür
Kolde spor i mosset. De går frem og tilbage foran døren, før de går ind i skoven.|Kalte Spuren im Moos. Sie laufen vor der Tür auf und ab, bevor sie in den Wald führen.
Rikke, siger nogen mellem træerne. Rikke, her er så koldt.|„Rikke“, sagt jemand zwischen den Bäumen. „Rikke, es ist so kalt hier.“
Efterligneren|Der Nachahmer
Få Efterligneren til at tie|Bring den Nachahmer zum Schweigen
Tys. Hør. Der var den. Den synger lidt falsk om eftermiddagen.|Psst. Hör mal. Da war es. Nachmittags singt es ein bisschen falsch.
Fuglene her kan hele sange. De har dem fra os. Eller også er det omvendt.|Die Vögel hier können ganze Lieder. Die haben sie von uns. Oder umgekehrt.
Jeg behøver ikke gå længere. Det er rart at være kommet frem.|Ich muss nicht weitergehen. Es ist schön, angekommen zu sein.
Vi sad lige her. Han holdt min hånd og sang så falsk, at fuglene fløj op.|Genau hier haben wir gesessen. Er hielt meine Hand und sang so falsch, dass die Vögel aufflogen.
Sæt dig. Man kan sagtens redde verden om fem minutter.|Setz dich. Die Welt kann man auch in fünf Minuten noch retten.
En gang til|Noch einmal
Jeg er 81 år, og jeg vil gerne se det sted, hvor jeg blev friet til. Bare en gang til.|Ich bin 81 und würde gern den Ort sehen, an dem ich meinen Antrag bekam. Nur noch einmal.
Der er ikke ret langt. Men rødderne er begyndt at gribe ud efter folk, og jeg er ikke så hurtig, som jeg var.|Es ist nicht sehr weit. Aber die Wurzeln greifen neuerdings nach Leuten, und ich bin nicht mehr so schnell wie früher.
Du behøver ikke bære mig. Du skal bare gå ved siden af.|Du musst mich nicht tragen. Du musst nur neben mir gehen.
Så går vi. Du må gerne nynne. Jeg siger ikke noget, hvis det er falsk.|Dann los. Du darfst gern summen. Ich sage nichts, wenn es falsch ist.
Selvfølgelig. Du er ung. Du har travlt.|Natürlich. Du bist jung. Du hast es eilig.
Nå, er du klar til en lille tur med en gammel dame?|Na, Lust auf einen kleinen Spaziergang mit einer alten Dame?
Her var det. Lige her. Tak, fordi du gik langsomt. Nu skal jeg lære dig noget, han lærte mig: Man rammer bedst, når man ikke skynder sig.|Hier war es. Genau hier. Danke, dass du langsam gegangen bist. Jetzt bringe ich dir etwas bei, was er mir beigebracht hat: Man trifft am besten, wenn man sich nicht hetzt.
Følg Dagny til det sted, hun husker|Begleite Dagny an den Ort ihrer Erinnerung
Åh, nu kommer de. Tag du dem. Jeg holder øje.|Oh, da kommen sie. Übernimm du sie. Ich passe auf.
Han hed Aksel. Han var en elendig danser. Det var derfor, jeg lagde mærke til ham.|Er hieß Aksel. Er war ein miserabler Tänzer. Deshalb fiel er mir auf.
Vi havde 52 år. Folk siger, det er længe. Det er det ikke.|Wir hatten 52 Jahre. Die Leute sagen, das ist lang. Ist es nicht.
Jeg kan lugte det. Skovmærker. Så er vi der næsten.|Ich kann es riechen. Waldmeister. Dann sind wir fast da.
Gå ikke så hårdt! De kan mærke det gennem jorden.|Tritt nicht so fest auf! Sie spüren es durch die Erde.
En bi ved altid, hvor den bor. Det er mere, end man kan sige om folk.|Eine Biene weiß immer, wo sie wohnt. Das ist mehr, als man von Leuten sagen kann.
De summer igen. Hør! Det er den bedste sang i hele skoven.|Sie summen wieder. Hör! Das ist das schönste Lied im ganzen Wald.
Jeg har fortalt bierne om dig. Det skal man. Ellers bliver de fornærmede.|Ich habe den Bienen von dir erzählt. Das muss man. Sonst sind sie beleidigt.
De tavse bier|Die stillen Bienen
Mine bier er holdt op med at summe. De lever, men de sidder helt stille i stadet og venter på noget.|Meine Bienen haben aufgehört zu summen. Sie leben, aber sie sitzen ganz still im Stock und warten auf etwas.
Jeg har tre stader ude i skoven, og jeg er for tyk til at løbe, hvis noget kommer efter mig.|Ich habe drei Stöcke draußen im Wald, und ich bin zu dick zum Rennen, wenn mich etwas verfolgt.
Vil du kigge i dem og finde ud af, hvad de er bange for?|Schaust du hinein und findest heraus, wovor sie Angst haben?
Bank på først. Man skal altid banke på.|Klopf vorher an. Man muss immer anklopfen.
Nej, nej. De er vant til at vente. Det er jeg også.|Nein, nein. Sie sind das Warten gewohnt. Ich auch.
Tre stader. Bank på, kig ned, og vær høflig.|Drei Stöcke. Klopf an, schau hinein und sei höflich.
Den åd altså honningen og lyttede til dem imens? Hvor er det uhyggeligt. Her, tag det her. Det sad i den ene bistade, og bierne har ikke brug for det.|Er hat also den Honig gefressen und ihnen dabei zugehört? Wie unheimlich. Hier, nimm das. Es steckte in einem der Stöcke, und die Bienen brauchen es nicht.
Bistade|Bienenstock
Kig i Malthes bistader|Schau in Malthes Bienenstöcke
Stadet er fuldt af bier. Ingen af dem rører sig. De sidder alle sammen med hovedet den samme vej.|Der Stock ist voller Bienen. Keine rührt sich. Alle sitzen mit dem Kopf in dieselbe Richtung.
Honningen er væk. Der er mærker efter klør i vokset.|Der Honig ist weg. Im Wachs sind Krallenspuren.
Her er bunden revet ud. Noget stort har gravet sig ind nedefra, og det er her endnu.|Hier ist der Boden herausgerissen. Etwas Großes hat sich von unten hineingegraben, und es ist noch hier.
Vokstanden|Wachszahn
Fæld Vokstanden|Erlege Wachszahn
Har du et øjeblik? Jeg har tre mænd og fire historier.|Hast du einen Moment? Ich habe drei Männer und vier Geschichten.
Man tæller sine folk, når de går ned, og når de kommer op. Det er hele arbejdet.|Man zählt seine Leute, wenn sie hinuntergehen und wenn sie heraufkommen. Das ist die ganze Arbeit.
Nøglen hænger om min hals nu. Den vejer mere, end man skulle tro.|Der Schlüssel hängt jetzt um meinen Hals. Er wiegt mehr, als man denkt.
Alle fire spiser ved det samme bord igen. De taler ikke. Men de spiser.|Alle vier essen wieder am selben Tisch. Sie reden nicht. Aber sie essen.
Den låste skakt|Der verschlossene Schacht
Nogen låste skakten i går aftes, mens en af mine folk stadig var dernede. Han bankede på hele natten.|Jemand hat gestern Abend den Schacht abgeschlossen, während einer von meinen Leuten noch unten war. Er hat die ganze Nacht geklopft.
Bo, Gorm og Tage havde nøglen imellem sig. To af dem fortæller mig sandheden, og én gør ikke.|Bo, Gorm und Tage hatten den Schlüssel. Zwei von ihnen sagen mir die Wahrheit, einer nicht.
Jeg kan ikke se det på dem. De er alle tre sorte i hovedet. Kan du?|Ich sehe es ihnen nicht an. Alle drei sind schwarz im Gesicht vom Ruß. Siehst du es?
Spørg dem, hvem der gik først. Det er altid der, det går galt for dem.|Frag sie, wer zuerst gegangen ist. Da verplappern sie sich immer.
Fint. Så bliver skakten lukket, til jeg ved det.|Gut. Dann bleibt der Schacht zu, bis ich es weiß.
Bo, Gorm og Tage. To taler sandt. Tal med dem alle tre, før du siger noget.|Bo, Gorm und Tage. Zwei sagen die Wahrheit. Sprich mit allen dreien, bevor du etwas sagst.
Hør, hvad Bo, Gorm og Tage siger|Hör dir an, was Bo, Gorm und Tage sagen
Jeg gik først. Jeg hængte nøglen på krogen, og så gik jeg. Spørg Gorm, han var der hele aftenen.|Ich ging zuerst. Ich hängte den Schlüssel an den Haken, und dann ging ich. Frag Gorm, der war den ganzen Abend da.
Mig? Jeg gik tidligt. Min ryg er ikke, hvad den har været. Da jeg gik, sad Tage og Bo der begge to.|Ich? Ich ging früh. Mein Rücken ist nicht mehr, was er war. Als ich ging, saßen Tage und Bo beide noch da.
Gorm gik først, med hånden på ryggen. Så gik jeg. Jeg så ikke nogen nøgle på nogen krog.|Gorm ging zuerst, mit der Hand am Rücken. Dann ging ich. Einen Schlüssel an einem Haken hab ich nicht gesehen.
Fortæl Kasper, hvem der lyver|Sag Kasper, wer lügt
Nå? Hvem af dem låste døren?|Und? Wer von ihnen hat abgeschlossen?
Bo lyver|Bo lügt
To mod én om, hvem der gik først. Ja. Han græd, da jeg spurgte. Han troede, skakten var tom, og bagefter turde han ikke sige det. Nu skal han bære lampen for os alle i en måned.|Zwei gegen einen, wer zuerst ging. Ja. Er weinte, als ich fragte. Er dachte, der Schacht wäre leer, und danach traute er sich nicht, es zu sagen. Jetzt trägt er einen Monat lang die Lampe für uns alle.
Gorm lyver|Gorm lügt
Det sagde jeg højt ved bordet. Så rejste Bo sig og lagde nøglen foran mig. Han ville ikke lade en anden tage den. Så du fik sandheden frem alligevel.|Das habe ich laut am Tisch gesagt. Da stand Bo auf und legte den Schlüssel vor mich hin. Er wollte nicht, dass ein anderer die Schuld bekommt. So hast du die Wahrheit doch ans Licht gebracht.
Tage lyver|Tage lügt
Vil du op mod skoven igen? Så er der noget, jeg gerne vil spørge om.|Gehst du wieder Richtung Wald? Dann möchte ich dich um etwas bitten.
Asken lægger sig på alt. Jeg er holdt op med at tørre den af.|Die Asche legt sich auf alles. Ich wische sie nicht mehr weg.
Rikke skriver ikke breve. Hun sender kul. Det er sådan, hun siger det.|Rikke schreibt keine Briefe. Sie schickt Kohle. So sagt sie es.
Jeg rejser hjem til hende, når vejen er fri. Det har jeg sagt højt nu, så er det sandt.|Ich reise heim zu ihr, wenn der Weg frei ist. Jetzt habe ich es laut gesagt, also ist es wahr.
Ni års tavshed|Neun Jahre Schweigen
Min søster Rikke bor i Den døde skov. Vi har ikke talt sammen i ni år, og jeg kan ikke længere huske hvorfor.|Meine Schwester Rikke wohnt im Toten Wald. Wir haben seit neun Jahren nicht miteinander gesprochen, und ich weiß nicht mehr, warum.
Jeg skrev et brev til hende. Så brændte vognen, og kisten med brevet ligger et sted derude i slaggen.|Ich habe ihr einen Brief geschrieben. Dann verbrannte der Wagen, und die Truhe mit dem Brief liegt irgendwo da draußen in der Schlacke.
Vil du finde det og give det til hende? Hun må gerne brænde det. Bare hun læser det først.|Suchst du ihn und gibst ihn ihr? Sie darf ihn gern verbrennen. Wenn sie ihn nur vorher liest.
Der er en lille due på låget. Den har Rikke skåret, dengang vi var børn.|Auf dem Deckel ist eine kleine Taube. Die hat Rikke geschnitzt, als wir Kinder waren.
Nej. Man kan jo ikke bede fremmede om alt.|Nein. Man kann Fremde ja nicht um alles bitten.
Kisten først, og så Rikke. Hun bor ved kulmilerne i Den døde skov.|Erst die Truhe, dann Rikke. Sie wohnt bei den Kohlenmeilern im Toten Wald.
Læste hun det? Hele vejen til bunden? Så sov jeg ikke for ingenting i nat.|Sie hat ihn gelesen? Bis ganz zum Ende? Dann hab ich heute Nacht nicht umsonst wach gelegen.
Kisten med duen|Die Truhe mit der Taube
Find kisten med Regitses brev|Finde die Truhe mit Regitses Brief
Låget er svedet, men duen er der endnu. Brevet er tørt.|Der Deckel ist versengt, aber die Taube ist noch da. Der Brief ist trocken.
Giv brevet til Rikke i Den døde skov|Gib den Brief Rikke im Toten Wald
Den due har jeg skåret. Giv mig det.|Diese Taube habe ich geschnitzt. Gib her.
Hun skriver, at det var hendes skyld. Det var det ikke. Det var min. Det har jeg vidst i ni år.|Sie schreibt, dass es ihre Schuld war. War es nicht. Es war meine. Das weiß ich seit neun Jahren.
Hun venter på dig i asken|Sie wartet in der Asche auf dich
Jeg har ikke gjort noget. Hvorfor kigger du sådan på mig?|Ich habe nichts getan. Warum schaust du mich so an?
Jeg bærer lampen. Alle kan se mig nu. Det er meningen.|Ich trage die Lampe. Jetzt kann mich jeder sehen. Das ist der Sinn der Sache.
Han dernede har tilgivet mig. Jeg er ikke færdig med at gøre det selv.|Der da unten hat mir verziehen. Ich selbst bin damit noch nicht fertig.
Fyrre år med hakke. Ryggen husker hvert eneste af dem.|Vierzig Jahre mit der Hacke. Mein Rücken erinnert sich an jedes einzelne.
Jeg sagde det jo. Jeg gik tidligt. Det gør jeg altid.|Ich hab es doch gesagt. Ich ging früh. Das tu ich immer.
Hvis du finder en god ryg derude, så tag den med til mig.|Wenn du da draußen einen guten Rücken findest, bring ihn mir mit.
Jeg siger ikke mere, end jeg bliver spurgt om.|Ich sage nicht mehr, als man mich fragt.
Du spurgte ordentligt. Det gør ikke mange.|Du hast anständig gefragt. Das tun nicht viele.
Skakten er åben igen. Jeg går ned som den første nu og op som den sidste.|Der Schacht ist wieder offen. Ich gehe jetzt als Erster hinunter und als Letzter hinauf.
Vil du over? Nej? Godt. Jeg sejler ikke mere.|Willst du rüber? Nein? Gut. Ich fahre nicht mehr.
Vandet her har ingen bund. Jeg har målt efter. Snoren kom op med en knude på.|Das Wasser hier hat keinen Grund. Ich habe nachgemessen. Die Schnur kam mit einem Knoten drin wieder herauf.
Jeg sejler igen. Men kun om dagen. Og jeg tæller støvlerne.|Ich fahre wieder. Aber nur bei Tag. Und ich zähle die Stiefel.
Oluf har sendt mig en sten. Der står "Tak" på den. Han er ikke meget for ord.|Oluf hat mir einen Stein geschickt. „Danke“ steht darauf. Er ist kein Mann vieler Worte.
Den tredje passager|Der dritte Fahrgast
I tirsdags satte jeg to mand over. Da jeg lagde til, steg der tre af.|Letzten Dienstag setzte ich zwei Mann über. Als ich anlegte, stiegen drei aus.
Den tredje betalte. To mønter, helt kolde. Det var først bagefter, jeg så, hvad det er for nogle. Det er dem, man lægger på de dødes øjne.|Der dritte hat bezahlt. Zwei Münzen, eiskalt. Erst hinterher sah ich, was für welche das sind. Solche legt man den Toten auf die Augen.
Find ham, før han skal tilbage igen. Og tag mønterne med dig. Jeg vil ikke have dem.|Finde ihn, bevor er wieder zurückwill. Und nimm die Münzen mit. Ich will sie nicht.
Han drypper stadig. Følg det våde.|Er tropft noch. Folg der nassen Spur.
Så håber jeg, han tager en anden færge.|Dann hoffe ich, er nimmt eine andere Fähre.
To mønter, og de bliver aldrig varme. Find ham, der betalte.|Zwei Münzen, und sie werden nie warm. Finde den, der bezahlt hat.
Tog graveren dem? Så skylder jeg både dig og ham en tur over. Den dag I tør.|Der Totengräber hat sie genommen? Dann schulde ich dir und ihm eine Überfahrt. An dem Tag, an dem ihr euch traut.
Følg de våde spor fra færgen|Folge den nassen Spuren von der Fähre
Våde fodspor. De bliver ikke tørre, og de bliver ikke mindre.|Nasse Fußspuren. Sie trocknen nicht, und sie werden nicht schwächer.
Han står med ryggen til og kigger ud over vandet.|Er steht mit dem Rücken zu dir und blickt übers Wasser.
Send den tredje passager tilbage|Schick den dritten Fahrgast zurück
Han synker uden en lyd. Mønterne i din lomme er blevet varme.|Er versinkt ohne einen Laut. Die Münzen in deiner Tasche sind warm geworden.
Giv mønterne til graveren Oluf på Gravmarken|Gib die Münzen dem Totengräber Oluf auf den Grabfeldern
De mønter kender jeg. Dem lagde jeg selv, for syv år siden. På en mand, der druknede.|Die Münzen kenne ich. Die hab ich selbst hingelegt, vor sieben Jahren. Auf einen Mann, der ertrank.
Så er det altså ham. Han hed Klemens, og han skyldte alle penge. Tænk, at han betalte til sidst.|Dann ist er es also. Er hieß Klemens und schuldete allen Geld. Dass er am Ende doch bezahlt hat!
Læg dem tilbage, hvor de hører til|Leg sie dahin zurück, wo sie hingehören
Bliv på det faste! Godt. Du lytter. Det er der ikke mange, der gør.|Bleib auf dem Festen! Gut. Du hörst zu. Das tun nicht viele.
Mosen tager en støvle om året. Den plejer at nøjes med det.|Das Moor nimmt sich einen Stiefel im Jahr. Damit gibt es sich meist zufrieden.
Tre lys i nat. Tre lys i går. Ingen er gået forkert.|Drei Lichter heute Nacht. Drei Lichter gestern. Niemand hat sich verirrt.
Lygtemændene er fornærmede. Det kan de sagtens være.|Die Irrlichter sind beleidigt. Sollen sie doch.
De rigtige lys|Die echten Lichter
Min mor tændte lygterne herude, og hendes mor før hende. Så folk kan se, hvor jorden holder.|Meine Mutter zündete hier draußen die Laternen an, und ihre Mutter vor ihr. Damit die Leute sehen, wo der Boden trägt.
Nu er tre af dem gået ud, og andre lys er begyndt at danse derude. De viser også vej. Bare ikke hjem.|Jetzt sind drei davon erloschen, und andere Lichter tanzen da draußen. Die zeigen auch einen Weg. Nur nicht nach Hause.
Vil du tænde mine tre? Jeg kan ikke gå fra den sidste.|Zündest du meine drei an? Ich kann von der letzten nicht weg.
Gå efter det, der står stille. Alt, der danser, vil have dig i vandet.|Geh zu dem, was stillsteht. Alles, was tanzt, will dich ins Wasser locken.
Så bliver jeg stående ved den her. Én er bedre end ingen.|Dann bleibe ich bei dieser stehen. Eine ist besser als keine.
Tre lygter. Dem, der står stille. Husk det.|Drei Laternen. Die, die stillstehen. Denk daran.
Jeg kan se dem alle tre herfra. Det har jeg ikke kunnet siden min mor. Tag hendes kappe. Den har holdt mosen ude i tres år.|Ich kann alle drei von hier sehen. Das konnte ich seit meiner Mutter nicht mehr. Nimm ihren Umhang. Er hat sechzig Jahre lang das Moor abgehalten.
Slukket lygte|Erloschene Laterne
Tænd Bentes tre lygter|Zünde Bentes drei Laternen an
Lygten tænder. Ude i mørket slukker et andet lys.|Die Laterne brennt. Draußen im Dunkeln erlischt ein anderes Licht.
Nu er der to, der står stille. De andre danser hurtigere.|Jetzt stehen zwei still. Die anderen tanzen schneller.
Den sidste brænder. Mosen bliver mørk rundt om dem, og for første gang kan du se stien.|Die letzte brennt. Rings um sie wird das Moor dunkel, und zum ersten Mal siehst du den Pfad.
Velkommen til min butik! Den er tom. Men velkommen!|Willkommen in meinem Laden! Er ist leer. Aber willkommen!
Alt kan sælges. Jeg solgte engang en skygge. Han kom aldrig igen for at klage.|Man kann alles verkaufen. Ich habe mal einen Schatten verkauft. Der Kunde kam nie, um sich zu beschweren.
Forretningen går strålende! Jeg har solgt en krukke. Til mig selv.|Das Geschäft läuft glänzend! Ich habe einen Krug verkauft. An mich selbst.
Bente sendte mig et par støvler. Den ene er stadig våd. Fin kone.|Bente hat mir ein Paar Stiefel geschickt. Einer ist noch nass. Feine Frau.
En ærlig handel|Ein ehrliches Geschäft
Røverne tog alt, hvad jeg havde. Det gør ikke noget. Jeg havde også snydt mig til det meste.|Die Räuber haben mir alles genommen. Macht nichts. Das meiste hatte ich mir ja auch erschwindelt.
Men tre krukker olie var bestilt. Af en kvinde ved navn Bente, ude i Tågemosen. Hun betalte på forhånd, og hun stolede på mig!|Aber drei Krüge Öl waren bestellt. Von einer Frau namens Bente, draußen im Nebelmoor. Sie hat im Voraus bezahlt, und sie hat mir vertraut!
Det har ingen gjort før. Vil du skaffe krukkerne og give hende dem? Jeg vil så nødig vænne hende af med det.|Das hat noch nie jemand getan. Holst du die Krüge und bringst sie ihr? Ich möchte ihr das so ungern abgewöhnen.
Fremragende! De kan ikke bære langt i den varme. Krukkerne står nok, hvor røverne blev trætte.|Ausgezeichnet! Weit können sie bei der Hitze nicht getragen haben. Die Krüge stehen wohl da, wo die Räuber müde wurden.
Forstår jeg! Jeg ville også sige nej. Jeg er her, hvis du bliver klogere.|Versteh ich! Ich würde auch Nein sagen. Ich bin hier, falls du klüger wirst.
Tre krukker til Bente i Tågemosen. Og sig, at jeg ikke har drukket af dem.|Drei Krüge für Bente im Nebelmoor. Und sag ihr, dass ich nicht davon getrunken habe.
Gav hun dig hånden? Og sagde tak? Til mig? Jeg må sætte mig ned.|Sie hat dir die Hand gegeben? Und Danke gesagt? Zu mir? Ich muss mich setzen.
Krukke med olie|Krug mit Öl
Find Selims krukker med olie|Finde Selims Ölkrüge
Proppen sidder i endnu. Der står "Bente" på den med pæn skrift.|Der Stopfen steckt noch drin. „Bente“ steht darauf, in schöner Schrift.
Endnu en. Nogen har prøvet at drikke af den og fortrudt.|Noch einer. Jemand hat daraus zu trinken versucht und es bereut.
Det var den sidste. De er tunge, og de dufter af rosmarin.|Das war der letzte. Sie sind schwer, und sie duften nach Rosmarin.
Giv olien til Bente i Tågemosen|Bring Bente im Nebelmoor das Öl
Tre krukker? Han skyldte mig tre, og her er tre. Så skylder jeg min nabo en undskyldning. Hun sagde, han ville stikke af.|Drei Krüge? Drei war er mir schuldig, und hier sind drei. Dann schulde ich meiner Nachbarin eine Entschuldigung. Sie sagte, er macht sich davon.
Med det her kan jeg holde lygterne tændt til foråret. Sig ham tak. Rigtig tak.|Damit brennen die Laternen bis zum Frühling. Sag ihm Danke. So richtig Danke.
Det skal jeg nok|Das mache ich
Har du vand? Nej, behold det. Jeg spurgte bare for at se dit ansigt.|Hast du Wasser? Nein, behalt es. Ich wollte nur dein Gesicht sehen.
Vand siger aldrig, hvor det er. Man skal lytte efter fluerne.|Wasser sagt nie, wo es ist. Man muss auf die Fliegen lauschen.
Drik, før du går. Det er ikke til salg. Det er bare til at drikke.|Trink, bevor du gehst. Es ist nicht zu verkaufen. Es ist nur zum Trinken.
I nat kom der en ræv og drak. Så er stedet godkendt.|Heute Nacht kam ein Fuchs und trank. Damit ist der Ort anerkannt.
Jeg fylder en krukke til hver, der ikke kom med. Det tager tid.|Ich fülle einen Krug für jeden, der es nicht geschafft hat. Das dauert.
Vand for enden|Wasser am Ende
Vi var ni, der gik efter vandet. Min mor tegnede vejen i sandet for mig, da jeg var lille, og jeg har den stadig i hovedet.|Wir waren neun, die das Wasser suchten. Als ich klein war, hat mir meine Mutter den Weg in den Sand gezeichnet, und ich habe ihn noch im Kopf.
Jeg er den eneste, der kan finde derhen. Og jeg er den eneste, der er tilbage.|Ich bin die Einzige, die hinfindet. Und ich bin die Einzige, die übrig ist.
Gå med mig. Hvis vandet er der, var det ikke for ingenting.|Geh mit mir. Wenn das Wasser da ist, war es nicht umsonst.
Kom. Gå i mine spor. Sandet er ikke lige venligt alle steder.|Komm. Tritt in meine Spuren. Der Sand ist nicht überall gleich freundlich.
Så går jeg, når månen er oppe. Eller også går jeg ikke.|Dann gehe ich, wenn der Mond aufgeht. Oder ich gehe nicht.
Jeg har vejen i hovedet. Bliv ved mig, så har du den også.|Ich habe den Weg im Kopf. Bleib bei mir, dann hast du ihn auch.
Vand. Det er her. Mor, det er her! Drik. Drik først, du. Og tag de her. Ni par støvler, og kun ét par ben til dem.|Wasser. Es ist hier. Mutter, es ist hier! Trink. Trink du zuerst. Und nimm die hier. Neun Paar Stiefel, und nur ein Paar Beine dafür.
Følg Nadia til vandet|Begleite Nadia zum Wasser
De har ventet på os. Jeg bliver stående!|Sie haben auf uns gewartet. Ich bleibe hier stehen!
Tre klitter, så en sort sten. Så til højre. Så tæller man til hundrede.|Drei Dünen, dann ein schwarzer Stein. Dann rechts. Dann zählt man bis hundert.
Min bror gik her sidste år. Han kom til den sorte sten.|Mein Bruder ist letztes Jahr hier gegangen. Er kam bis zum schwarzen Stein.
Vent. Kan du høre det? Fluer!|Warte. Hörst du das? Fliegen!
Kan du læse? Det er ikke for at være uhøflig. Det er vigtigt.|Kannst du lesen? Ich will nicht unhöflich sein. Es ist wichtig.
Sandet dækker alt. Det er ikke ondt. Det er bare grundigt.|Der Sand bedeckt alles. Er ist nicht böse. Er ist nur gründlich.
Hører du? Ingenting. Det er sådan, det skal lyde.|Hörst du? Nichts. So soll es klingen.
Jeg siger de tre navne hver aften. Det tager et øjeblik. Et øjeblik er nok.|Ich sage die drei Namen jeden Abend. Das dauert einen Augenblick. Ein Augenblick genügt.
Tre navne|Drei Namen
Der ligger tre herude, som ingen har sagt navnet på i tusind år. Når ingen siger ens navn, sover man uroligt.|Hier draußen liegen drei, deren Namen seit tausend Jahren niemand gesagt hat. Wenn niemand deinen Namen sagt, schläfst du unruhig.
Mine øjne er væk. Jeg kan ikke længere læse, hvad der står på stenene.|Meine Augen sind hin. Ich kann nicht mehr lesen, was auf den Steinen steht.
Gå ud til dem. Tør sandet af, og sig navnene højt. Det er alt. Det er ikke en kamp. Det er bare venligt.|Geh hinaus zu ihnen. Wisch den Sand ab und sag die Namen laut. Das ist alles. Es ist kein Kampf. Es ist nur freundlich.
Sig dem langsomt. De er ikke vant til at blive kaldt på.|Sag sie langsam. Sie sind es nicht gewohnt, gerufen zu werden.
De har ventet i tusind år. De kan godt vente på dig.|Sie haben tausend Jahre gewartet. Sie können auch auf dich warten.
Tre sten i sandet. Tør dem af, og læs højt.|Drei Steine im Sand. Wisch sie ab und lies laut.
Jeg hørte dem svare. Du gjorde ikke? Det kommer. Lad mig lægge hånden på din pande. Sådan. Nu er der plads til lidt mere derinde.|Ich habe sie antworten hören. Du nicht? Das kommt noch. Lass mich die Hand auf deine Stirn legen. So. Jetzt ist da drin Platz für ein bisschen mehr.
Sten med et navn|Stein mit einem Namen
Læs de tre navne højt|Lies die drei Namen laut
"Menat, som bagte brød." Vinden lægger sig et øjeblik.|„Menat, die Brot buk.“ Der Wind legt sich einen Augenblick.
"Senu, som var bange for mørket." Sandet på stenen er varmt.|„Senu, der sich im Dunkeln fürchtete.“ Der Sand auf dem Stein ist warm.
"Ipi, tre år." Der står ikke mere. Det behøver der heller ikke.|„Ipi, drei Jahre.“ Mehr steht da nicht. Es muss auch nicht.
Pas på fødderne! Der er noget i vandkanten, og det er sultent.|Pass auf deine Füße auf! Da ist was am Ufer, und es hat Hunger.
Havet giver, og havet tager. For tiden tager det mest.|Das Meer gibt, und das Meer nimmt. Zurzeit nimmt es meistens.
Fik du set det? Tre torsk! Tre rigtige torsk!|Hast du das gesehen? Drei Dorsche! Drei echte Dorsche!
Jeg har hængt kloen over døren. Børnene tror, jeg selv gjorde det. Lad dem tro det.|Ich habe die Schere über die Tür gehängt. Die Kinder glauben, ich war es selbst. Lass sie.
Gamle Klo|Alte Schere
Tre net har den klippet i stykker. Tre! Og i går tog den min båds ror, bare for at drille.|Drei Netze hat sie mir zerschnitten. Drei! Und gestern hat sie das Ruder von meinem Boot genommen, nur um mich zu ärgern.
Vi kalder den Gamle Klo. Min far kaldte den det samme, og hans far kendte den, da den var lille.|Wir nennen sie Alte Schere. Mein Vater nannte sie so, und sein Vater kannte sie, als sie klein war.
Saml mine net ind, så den bliver nysgerrig. Og når den kommer, så slår du. Hårdt.|Sammle meine Netze ein, dann wird sie neugierig. Und wenn sie kommt, schlag zu. Hart.
Ha! Endelig en med ben i næsen! Slå efter leddene, ikke skallen!|Ha! Endlich jemand mit Rückgrat! Schlag auf die Gelenke, nicht auf den Panzer!
Klogt. Meget klogt. Jeg gjorde det samme i tredive år.|Klug. Sehr klug. Das habe ich dreißig Jahre lang auch so gemacht.
Nettene først! Så kommer den af sig selv. Den kan ikke lade være.|Erst die Netze! Dann kommt sie von allein. Sie kann nicht anders.
Er den død? Gamle Klo? Helt død? Jeg ved snart ikke, hvad jeg skal give fisken skylden for nu! Her, tag den. Den hang i nettet, da jeg fik det af min far.|Ist sie tot? Alte Schere? Mausetot? Ich weiß bald nicht mehr, worauf ich alles schieben soll! Hier, nimm das. Es hing im Netz, als ich es von meinem Vater bekam.
Ødelagt net|Zerstörtes Netz
Saml Villads' net ind|Sammle Villads' Netze ein
Klippet over i ét snit. Som med en saks på størrelse med en dør.|In einem Schnitt durchtrennt. Wie mit einer Schere, so groß wie eine Tür.
Nettet rykker i din hånd. Der er noget i den anden ende.|Das Netz zuckt in deiner Hand. Da ist etwas am anderen Ende.
Fæld Gamle Klo|Erlege Alte Schere
Tæl med mig. Et skib, to skibe. Nej. Det var bare bølger.|Zähl mit mir. Ein Schiff, zwei Schiffe. Nein. Das waren nur Wellen.
Min far passede fyret. Jeg passede ham. Nu passer jeg på ingenting.|Mein Vater hütete den Leuchtturm. Ich hütete ihn. Jetzt hüte ich nichts mehr.
Alle fem nåede ind. En af dem har bedt mig danse på lørdag.|Alle fünf haben es geschafft. Einer von ihnen will am Samstag mit mir tanzen.
Jeg tænder det hver aften nu. Jeg er fyrpasser. Prøv at høre, hvor godt det lyder.|Ich zünde es jetzt jeden Abend an. Ich bin Leuchtturmwärterin. Hör mal, wie gut das klingt.
Lys til fem både|Licht für fünf Boote
Der er fem både derude i nat. Jeg har set dem gå. Uden et lys sejler de lige ind i skærene.|Heute Nacht sind fünf Boote da draußen. Ich habe sie auslaufen sehen. Ohne Licht fahren sie direkt auf die Klippen.
Fyret er væk, men der står en kurv på stranden, og den kan ses langt væk, hvis nogen holder den i live.|Der Leuchtturm ist fort, aber am Strand steht ein Feuerkorb, den man weithin sieht, wenn ihn jemand am Leben hält.
Det, der bor i vandet, hader lys. Jeg kan ikke holde det ude alene.|Was im Wasser lebt, hasst Licht. Allein kann ich es nicht abhalten.
Tænd den, og bliv der. Jeg tæller sejl.|Zünde ihn an und bleib dort. Ich zähle Segel.
Så håber jeg, de har månen med sig.|Dann hoffe ich, sie haben den Mond auf ihrer Seite.
Kurven står nede ved vandet. Fem både. Glem dem ikke.|Der Feuerkorb steht unten am Wasser. Fünf Boote. Vergiss sie nicht.
Et. To. Tre. Fire. Og der! Fem! De er her alle fem! Tag det her. Min far gav det til den bedste vagt, og det har ligget i skuffen længe.|Eins. Zwei. Drei. Vier. Und da! Fünf! Alle fünf sind da! Nimm das. Mein Vater gab es immer der besten Wache, und es lag lange in der Schublade.
Fyrkurven|Der Feuerkorb
Tænd fyrkurven, og hold den i gang, til bådene er inde|Zünde den Feuerkorb an und halte ihn am Brennen, bis die Boote da sind
Flammen slår op. Langt ude svarer et lille lys. Og noget andet kommer op af vandet.|Die Flamme schlägt hoch. Weit draußen antwortet ein kleines Licht. Und noch etwas steigt aus dem Wasser.
Det bliver lyst. Der er sejl i bugten.|Es wird hell. In der Bucht sind Segel.
Jeg er ikke smugler. Det siger jeg bare, før du spørger.|Ich bin kein Schmuggler. Das sage ich nur, bevor du fragst.
Alt i de kasser er mit. Det bliver det i hvert fald om lidt.|Alles in den Kisten gehört mir. Oder jedenfalls gleich.
Klaus fik pungen. Jeg beholdt den halve. Nej! En fjerdedel. Næsten ingenting.|Klaus bekam den Beutel. Ich behielt die Hälfte. Nein! Ein Viertel. Fast nichts.
Den anden er væk. Han tog en båd. Han sprang i som den første.|Der andere ist weg. Er nahm ein Boot. Er sprang als Erster hinein.
To kaptajner|Zwei Kapitäne
Et skib gik ned på revet, og jeg fandt kaptajnens pung på stranden. Tung. Og jeg vil aflevere den! Ja, grin du bare.|Ein Schiff ging am Riff unter, und ich fand den Geldbeutel des Kapitäns am Strand. Schwer. Und ich will ihn abgeben! Ja, lach nur.
Men nu er der to mænd, der begge siger, at de var kaptajnen. Krag og Klaus. Den ene er passager med lange fingre.|Aber jetzt sind da zwei Männer, die beide sagen, sie waren der Kapitän. Krag und Klaus. Einer ist ein Passagier mit langen Fingern.
Tal med dem. Du kan sikkert kende en kaptajn, når du hører en.|Sprich mit ihnen. Du erkennst bestimmt einen Kapitän, wenn du einen hörst.
Spørg dem, hvad de gjorde, da skibet gik ned. Ikke hvad de hedder.|Frag sie, was sie getan haben, als das Schiff sank. Nicht, wie sie heißen.
Så beholder jeg pungen lidt endnu. Bare for at passe på den.|Dann behalte ich den Beutel noch ein bisschen. Nur um darauf aufzupassen.
Krag og Klaus. En kaptajn og en løgner. Hvem er hvem?|Krag und Klaus. Ein Kapitän und ein Lügner. Wer ist wer?
Hør, hvad Krag og Klaus gjorde, da skibet sank|Hör dir an, was Krag und Klaus taten, als das Schiff sank
Jeg er kaptajnen, ja. Det var en forfærdelig nat. Jeg sprang straks i båden, for en kaptajn skal jo gå forrest, ikke? Pungen er min. Den er af læder.|Ich bin der Kapitän, ja. Es war eine furchtbare Nacht. Ich sprang sofort ins Boot, ein Kapitän muss ja vorangehen, nicht? Der Beutel ist meiner. Er ist aus Leder.
Vi var fjorten. Elleve kom i land. Jeg stod ved roret, til vandet tog det, og så svømmede jeg. Pungen? Giv den til enkerne. Der er tre.|Wir waren vierzehn. Elf kamen an Land. Ich stand am Ruder, bis das Wasser es holte, und dann schwamm ich. Der Beutel? Gib ihn den Witwen. Es sind drei.
Fortæl Asmus, hvem der er kaptajnen|Sag Asmus, wer der Kapitän ist
Nå? Hvem skal have pungen?|Und? Wer bekommt den Beutel?
Krag lyver|Krag lügt
Først i båden! Ha! Det skulle han aldrig have sagt. Klaus tog pungen og gav den til de tre enker, hver eneste mønt. Jeg har aldrig set noget så dumt. Jeg græd som et barn.|Als Erster im Boot! Ha! Das hätte er nie sagen sollen. Klaus nahm den Beutel und gab ihn den drei Witwen, jede einzelne Münze. So was Dummes habe ich noch nie gesehen. Ich habe geheult wie ein Kind.
Klaus lyver|Klaus lügt
Så gav jeg Krag pungen, og han løb! Lige ind i de elleve, der overlevede. De kendte ham godt. Klaus fik pungen, og enkerne fik pengene. Det endte godt, men det var ikke din skyld.|Also gab ich Krag den Beutel, und er rannte! Direkt in die elf Überlebenden hinein. Die kannten ihn gut. Klaus bekam den Beutel, und die Witwen bekamen das Geld. Es ging gut aus, aber nicht dank dir.
En kaptajn uden skib. Kan du forestille dig noget mere sørgeligt? Har du en mønt?|Ein Kapitän ohne Schiff. Kannst du dir etwas Traurigeres vorstellen? Hast du eine Münze?
Godt, godt! Jeg var passager. På første klasse!|Schon gut, schon gut! Ich war Passagier. In der ersten Klasse!
Jeg har aldrig løjet i mit liv. Bortset fra den dag. Og i dag.|Ich habe in meinem Leben noch nie gelogen. Außer an dem Tag. Und heute.
Jeg venter på tidevandet. Det skylder mig tre mand.|Ich warte auf die Flut. Sie schuldet mir drei Mann.
Jeg har skrevet de tre navne på et bræt. Det næste skib skal hedde det hele.|Ich habe die drei Namen auf ein Brett geschrieben. Das nächste Schiff soll nach ihnen allen heißen.
Man går ikke fra roret. Det er ikke modigt. Det er bare arbejdet.|Man verlässt das Ruder nicht. Das ist kein Mut. Das ist einfach die Arbeit.
Kom herover! Du er den første i dag, der ikke har banket på.|Komm her! Du bist heute die erste Person, die nicht geklopft hat.
Jeg bager stadig. Ellers glemmer byen, hvordan den plejede at dufte.|Ich backe immer noch. Sonst vergisst die Stadt, wie sie früher geduftet hat.
Ingen bankede i nat. Jeg vågnede alligevel. Så bagte jeg boller.|Heute Nacht hat niemand geklopft. Ich bin trotzdem aufgewacht. Da habe ich Brötchen gebacken.
Tag en bolle. Tag to. Du er alt for tynd til at redde nogen.|Nimm ein Brötchen. Nimm zwei. Du bist viel zu dünn, um jemanden zu retten.
Den, der banker|Wer da klopft
Der er nogen, der banker på min dør hver nat klokken tre. Tre slag. Og når jeg åbner, er gaden tom.|Jede Nacht um drei klopft jemand an meine Tür. Drei Schläge. Und wenn ich öffne, ist die Straße leer.
I går strøede jeg mel på trappen. I morges var der spor i det. Fødder, der går væk fra døren. Ingen, der går hen til den.|Gestern habe ich Mehl auf die Treppe gestreut. Heute Morgen waren Spuren darin. Füße, die von der Tür weggehen. Keine, die hinführen.
Jeg er bager, skat, ikke tåbelig. Følg melet, før det blæser væk.|Ich bin Bäckerin, Schatz, nicht dumm. Folg dem Mehl, bevor es verweht.
Godt barn. Og bank ikke på noget derude. Man ved aldrig, hvem der åbner.|Braves Kind. Und klopf da draußen nirgends an. Man weiß nie, wer aufmacht.
Så lægger jeg en stol for døren igen. Den er tung nok.|Dann stelle ich wieder einen Stuhl vor die Tür. Er ist schwer genug.
Melet, skat. Følg melet. Det går ud ad gaden.|Das Mehl, Schatz. Folg dem Mehl. Es führt die Straße hinunter.
Var den inde i huset hele tiden? Den bankede for at komme ud? Åh, nej. Nej, det vil jeg ikke tænke på. Tag dem her på, og lad os tale om noget andet.|Es war die ganze Zeit im Haus? Es klopfte, um hinauszukommen? O nein. Nein, daran will ich nicht denken. Zieh die hier an, und reden wir über etwas anderes.
Følg sporene af mel|Folge den Mehlspuren
Hvide fodspor på brostenene. De begynder inde bag døren.|Weiße Fußspuren auf dem Pflaster. Sie beginnen drinnen, hinter der Tür.
Tre slag. Lige bag dig.|Drei Schläge. Direkt hinter dir.
Fæld den, der banker|Erlege, was da klopft
Klokken er, hvad den er, og alt er ikke vel.|Die Uhr schlägt, was sie schlägt, und nichts ist gut.
Jeg er byens sidste vægter. Eller den første. Det kommer an på, hvad der sker nu.|Ich bin der letzte Nachtwächter der Stadt. Oder der erste. Kommt darauf an, was jetzt passiert.
Klokken er ti, og alt er vel. Åh, hvor har jeg savnet at sige det.|Zehn Uhr, und alles ist gut. Ach, wie hat mir das gefehlt.
Der gik et gardin til side i går. En rigtig hånd. Jeg vinkede.|Gestern wurde ein Vorhang zur Seite geschoben. Eine richtige Hand. Ich habe gewinkt.
Alt er vel|Alles ist gut
I tredive år gik jeg gennem gaderne og råbte, at alt var vel. Så en nat var det løgn, og jeg råbte det alligevel.|Dreißig Jahre lang ging ich durch die Straßen und rief, dass alles gut ist. Dann war es eines Nachts gelogen, und ich rief es trotzdem.
De låste dørene, fordi jeg sagde, de kunne sove. Dem skylder jeg en nat, hvor det er sandt.|Sie schlossen ihre Türen, weil ich sagte, sie könnten schlafen. Ihnen schulde ich eine Nacht, in der es wahr ist.
Tænd lygterne på min rute. Så går vi vagten sammen, dig og mig. Én nat, og så råber jeg det igen.|Zünde die Laternen auf meiner Runde an. Dann halten wir gemeinsam Wache, du und ich. Eine Nacht, und dann rufe ich es wieder.
Lygterne først. Så klokken på torvet. Gå midt på gaden, så de kan høre dig.|Erst die Laternen. Dann die Glocke auf dem Platz. Geh mitten auf der Straße, damit sie dich hören.
Nej. Det forstår jeg. Jeg sagde også selv nej, den nat det gjaldt.|Nein. Das verstehe ich. Ich habe selbst Nein gesagt, in der Nacht, auf die es ankam.
Lygterne på ruten, og så vagten. Jeg øver mig på at råbe.|Die Laternen auf der Runde, und dann die Wache. Ich übe schon das Rufen.
Klokken er seks! Alt er vel! Hører du det? Alt er vel, og det er sandt! Kom her med dit våben. En vægter ved, hvordan man holder en klinge skarp i fugtig luft.|Sechs Uhr! Alles ist gut! Hörst du? Alles ist gut, und es ist wahr! Gib deine Waffe her. Ein Nachtwächter weiß, wie man eine Klinge in feuchter Luft scharf hält.
Slukket gadelygte|Erloschene Straßenlaterne
Tænd lygterne på Valdemars rute|Zünde die Laternen auf Valdemars Runde an
Lygten tænder. Et sted over dig bliver en skodde åbnet en lille smule.|Die Laterne brennt. Irgendwo über dir öffnet sich ein Fensterladen einen Spaltbreit.
To lygter. Der er nogen, der hvisker bag en dør, og de lyder som mennesker.|Zwei Laternen. Hinter einer Tür flüstert jemand, und es klingt nach Menschen.
Den sidste. Nu kan man se fra den ene ende af gaden til den anden.|Die letzte. Jetzt sieht man von einem Ende der Straße bis zum anderen.
Vægterens klokke|Die Glocke des Nachtwächters
Ring med vægterens klokke, og hold vagt, til det bliver morgen|Läute die Glocke des Nachtwächters und halte Wache bis zum Morgen
Klokken lyder gennem de tomme gader. Alt det, der ikke bor her, vender hovedet.|Die Glocke klingt durch die leeren Straßen. Alles, was hier nicht wohnt, dreht den Kopf.
Morgenen kommer mellem tagene, og ingen er kommet forbi dig.|Der Morgen kommt zwischen den Dächern, und niemand ist an dir vorbeigekommen.
Sæt fødderne let. Den hører sne, der bliver trådt på.|Tritt leise auf. Sie hört es, wenn Schnee knirscht.
Kulden er ærlig. Den siger, hvad den vil, og så gør den det.|Die Kälte ist ehrlich. Sie sagt, was sie will, und dann tut sie es.
Jeg begravede hende ordentligt. Hun var en bedre jæger end mig.|Ich habe sie anständig begraben. Sie war eine bessere Jägerin als ich.
Mit ansigt? Ja, det var hende. Men jeg skød først. Vi var lige gode om det.|Mein Gesicht? Ja, das war sie. Aber ich habe zuerst geschossen. Wir waren beide schuld.
Hvidtand|Weißzahn
For tolv år siden skød jeg en hvalp. Moren så på mig. Hun løb ikke. Hun så bare på mig.|Vor zwölf Jahren erschoss ich ein Junges. Die Mutter sah mich an. Sie rannte nicht weg. Sie sah mich nur an.
Siden har hun fulgt mig hver vinter. Hun har taget mine hunde, én om året. Nu er der ikke flere hunde.|Seitdem folgt sie mir jeden Winter. Sie hat meine Hunde geholt, einen pro Jahr. Jetzt gibt es keine Hunde mehr.
Jeg er for gammel til at gøre det, og for stolt til at løbe. Gør det hurtigt. Det skylder jeg hende.|Ich bin zu alt, um es zu tun, und zu stolz, um wegzulaufen. Mach es schnell. Das schulde ich ihr.
Hun var her i nat. Sporene er friske. Vis hende respekt.|Sie war heute Nacht hier. Die Spuren sind frisch. Erweise ihr Respekt.
Så venter vi, hun og jeg. Vi er gode til det.|Dann warten wir, sie und ich. Darin sind wir gut.
Følg sporene. Er de dybe, står hun stille og ser på dig.|Folg den Spuren. Sind sie tief, steht sie still und sieht dich an.
Så er det forbi. Tolv år. Jeg troede, jeg ville blive glad. Giv mig din klinge. Jeg har en sten, der kun har slebet én kniv, og den kniv skal ikke bruges mere.|Dann ist es vorbei. Zwölf Jahre. Ich dachte, ich würde mich freuen. Gib mir deine Klinge. Ich habe einen Stein, der nur ein einziges Messer geschliffen hat, und das Messer wird nicht mehr gebraucht.
Følg Hvidtands spor|Folge Weißzahns Spuren
Poter, større end din hånd. Hun går i en bue rundt om lejren, igen og igen.|Pfoten, größer als deine Hand. Sie zieht einen Bogen um das Lager, immer wieder.
Hun har hørt dig for længst. Hun har bare ventet på, at du kom tæt nok på.|Sie hat dich längst gehört. Sie hat nur gewartet, bis du nah genug bist.
Fæld Hvidtand|Erlege Weißzahn
Bliv ved med at gå rundt! Står du stille, bliver du en af dem.|Bleib in Bewegung! Wer stehen bleibt, wird einer von ihnen.
Folk tror, man fryser ihjel. Man sætter sig bare ned og bliver enig med kulden.|Die Leute glauben, man erfriert. Man setzt sich bloß hin und wird sich mit der Kälte einig.
Jeg kan mærke mine tæer! Alle otte!|Ich spüre meine Zehen! Alle acht!
Her er varmt nok til at være uvenner. Det er luksus.|Hier ist es warm genug zum Streiten. Das ist Luxus.
Der kom to til i nat. De så røgen. Nu er vi tre.|Heute Nacht kamen noch zwei. Sie haben den Rauch gesehen. Jetzt sind wir zu dritt.
Der er sten et sted herude, hvor sneen aldrig bliver liggende. Jeg har set det én gang, fra en bakke, som en mørk plet i alt det hvide.|Irgendwo hier draußen sind Steine, auf denen der Schnee nie liegen bleibt. Ich habe es einmal gesehen, von einem Hügel, wie einen dunklen Fleck in all dem Weiß.
Kan man bo dér, kan man bo herude. Så behøver ingen at gå sydpå og dø af det i stedet.|Wenn man da leben kann, kann man hier draußen leben. Dann muss niemand nach Süden gehen und stattdessen daran sterben.
Min slæde er i stykker, og mine fingre er ikke meget bedre. Gå med mig, og hold ulvene fra mig.|Mein Schlitten ist kaputt, und meine Finger sind kaum besser. Komm mit und halt mir die Wölfe vom Leib.
Så går vi nu. Ikke om lidt. Nu.|Dann gehen wir jetzt. Nicht gleich. Jetzt.
Fint. Så går jeg i cirkler lidt endnu.|Schön. Dann laufe ich noch ein bisschen im Kreis.
Vi står stille. Hvorfor står vi stille?|Wir stehen still. Warum stehen wir still?
Den er varm. Læg hånden på! Den er varm! Her bliver jeg, og herfra flytter ingen mig. Tag min pels, jeg får ikke brug for den mere. Det har jeg aldrig sagt før.|Er ist warm. Leg die Hand drauf! Er ist warm! Hier bleibe ich, und von hier bringt mich keiner weg. Nimm meinen Pelz, ich brauche ihn nicht mehr. Das habe ich noch nie gesagt.
Følg Gunhild til de varme sten|Begleite Gunhild zu den warmen Steinen
Slå du! Jeg hopper på stedet imens!|Schlag du zu! Ich hüpfe solange auf der Stelle!
Mit råd: Tænk aldrig på suppe. Nu gjorde jeg det. Pokkers.|Mein Rat: Denk nie an Suppe. Jetzt hab ich es getan. Mist.
Jeg havde en mand. Han satte sig ned lige derovre. Vi går videre.|Ich hatte einen Mann. Er hat sich gleich da drüben hingesetzt. Wir gehen weiter.
Sneen er våd her. Våd! Ved du, hvad det betyder?|Der Schnee ist hier nass. Nass! Weißt du, was das heißt?
Kom du nedefra? Fra havet? Lugter det stadig af tang?|Kommst du von unten? Vom Meer? Riecht es dort noch nach Tang?
Jeg var fisker engang. Nu hugger jeg hul i isen og bliver skuffet.|Ich war mal Fischer. Jetzt hacke ich Löcher ins Eis und werde enttäuscht.
Villads! Han skylder mig stadig en båd. Jeg skylder ham to.|Villads! Der schuldet mir noch ein Boot. Ich schulde ihm zwei.
Når isen går, går jeg også. Hjem. Tænk, at det ord stadig virker.|Wenn das Eis geht, gehe ich auch. Nach Hause. Dass das Wort noch wirkt.
Flaskepost|Flaschenpost
Jeg har en ven ved kysten. Villads. Vi delte båd i tyve år, og så sagde jeg noget dumt om hans net.|Ich habe einen Freund an der Küste. Villads. Zwanzig Jahre teilten wir ein Boot, und dann sagte ich etwas Dummes über seine Netze.
Jeg har skrevet tre breve til ham. Jeg puttede dem i flasker og lagde dem på isen. Dybt inde tænkte jeg nok, at de aldrig ville nå frem.|Ich habe ihm drei Briefe geschrieben. Ich steckte sie in Flaschen und legte sie aufs Eis. Tief drinnen dachte ich wohl, dass sie nie ankommen.
Nu vil jeg gerne have, at det ene når frem. Find en flaske, der ikke er knust, og giv ham den.|Jetzt möchte ich, dass eine ankommt. Such eine Flasche, die nicht zerbrochen ist, und gib sie ihm.
Isen har flyttet dem. Den flytter alt. Se efter noget, der blinker.|Das Eis hat sie verschoben. Es verschiebt alles. Achte auf etwas, das blinkt.
Nej. Det var nok også det, jeg håbede på.|Nein. Darauf habe ich wohl auch gehofft.
Bare én hel flaske. Og så Villads, ved vandet. Han råber meget. Det er sådan, han er glad.|Nur eine heile Flasche. Und dann zu Villads, am Wasser. Er brüllt viel. So klingt er, wenn er froh ist.
Han grinede? Højt? Så er vi venner igen. Tyve år og én flaske. Tag den her, den er fra dengang, jeg var ung og troede, jeg skulle slås.|Er hat gelacht? Laut? Dann sind wir wieder Freunde. Zwanzig Jahre und eine Flasche. Nimm das hier, das ist aus der Zeit, als ich jung war und dachte, ich müsste kämpfen.
En flaske i isen|Eine Flasche im Eis
Find Halvors flasker i sneen|Finde Halvors Flaschen im Schnee
Den er knust. Blækket er løbet ud i isen som en lille blå sø.|Sie ist zerbrochen. Die Tinte ist ins Eis gelaufen wie ein kleiner blauer See.
Den her er hel. Der står "Undskyld" uden på, med store bogstaver.|Die hier ist heil. Außen steht „Entschuldige“, in großen Buchstaben.
Giv Halvors brev til Villads ved kysten|Gib Halvors Brief Villads an der Küste
Fra Halvor? Den gamle torsk! Lever han? Hvad skriver han? "Dine net var fine nok." Fine nok!|Von Halvor? Der alte Dorsch! Lebt der noch? Was schreibt er? „Deine Netze waren ganz in Ordnung.“ Ganz in Ordnung!
Tyve år har han brugt på at skrive det! Ha! Sig, at hans gamle plads i båden er tom. Den har den været hele tiden.|Zwanzig Jahre hat er gebraucht, um das zu schreiben! Ha! Sag ihm, sein alter Platz im Boot ist leer. Das war er die ganze Zeit.
Han vil blive glad|Er wird sich freuen
Sig ikke noget! Nej, sig noget. Bare ikke i den tone.|Sag nichts! Nein, sag etwas. Nur nicht in der Tonart.
Bjerget synger hele tiden. De fleste hører det bare som vind.|Der Berg singt die ganze Zeit. Die meisten hören nur Wind.
Nu er sangen hel. Jeg sov for første gang i et år.|Jetzt ist das Lied ganz. Ich habe zum ersten Mal seit einem Jahr geschlafen.
Kirstens mand hørte bjerget helt nede fra Gravmarken. Han må have haft gode ører.|Kirstens Mann hörte den Berg bis hinunter auf die Grabfelder. Er muss gute Ohren gehabt haben.
Hvis alle klokker ringede på én gang, ville verden så stemme? Jeg spørger bare.|Wenn alle Glocken auf einmal läuteten, wäre die Welt dann gestimmt? Ich frage ja nur.
Den manglende tone|Der fehlende Ton
Bjerget synger en sang med syv toner. Jeg har skrevet dem alle sammen ned, undtagen én. Der, hvor den skulle være, er der bare et hul.|Der Berg singt ein Lied aus sieben Tönen. Ich habe sie alle aufgeschrieben, bis auf einen. Wo er sein müsste, ist nur ein Loch.
De hele krystaller husker resten. Rør ved tre af dem, og lyt med hånden. Så ved du, hvordan hullet lyder.|Die heilen Kristalle erinnern sich an den Rest. Berühre drei davon und lausche mit der Hand. Dann weißt du, wie das Loch klingt.
Og så skal du finde en, der kender den sidste tone. Jeg tror, det er en klokker. Det lyder som en klokker.|Und dann musst du jemanden finden, der den letzten Ton kennt. Ich glaube, es ist ein Glöckner. Es klingt nach einem Glöckner.
Du har varme hænder. Det er godt. Krystaller er generte.|Du hast warme Hände. Das ist gut. Kristalle sind schüchtern.
Så lytter jeg til hullet lidt endnu. Det er næsten også musik.|Dann lausche ich dem Loch noch ein wenig. Es ist fast auch Musik.
Tre krystaller og en klokker. Nynner du? Bliv ved med at nynne!|Drei Kristalle und ein Glöckner. Summst du? Summ weiter!
Vis mig den. Nej, syng den! Der! Der var den! Hører du bjerget? Det trækker vejret! Luk øjnene. Nu er der en tone i dig, som ingen kan tage.|Zeig ihn mir. Nein, sing ihn! Da! Da war er! Hörst du den Berg? Er atmet! Mach die Augen zu. Jetzt ist ein Ton in dir, den dir niemand nehmen kann.
Syngende krystal|Singender Kristall
Lyt til tre syngende krystaller|Lausche drei singenden Kristallen
To toner. De går opad, som et spørgsmål.|Zwei Töne. Sie steigen an, wie eine Frage.
To mere. De svarer, men de svarer ikke helt.|Noch zwei. Sie antworten, aber nicht ganz.
De to sidste, og så stilhed. Du ved præcis, hvor lang den er.|Die letzten zwei, und dann Stille. Du weißt genau, wie lang sie ist.
Spørg klokkerens enke Kirsten på Gravmarken om den sidste tone|Frag Kirsten, die Witwe des Glöckners auf den Grabfeldern, nach dem letzten Ton
Nyn det igen. Ja. Ja, den kender jeg. Den nynnede min mand hver aften, når han gik op ad trappen til klokken.|Summ das noch mal. Ja. Ja, den kenne ich. Den summte mein Mann jeden Abend, wenn er die Treppe zur Glocke hinaufging.
Han sagde, at bjergene havde glemt slutningen, og at en eller anden måtte huske den for dem. Jeg troede, det var noget, han fandt på.|Er sagte, die Berge hätten das Ende vergessen, und irgendwer müsse es für sie behalten. Ich dachte, das hat er sich ausgedacht.
Hør efter. Sådan her ender den.|Hör zu. So endet es.
Jeg tager den med hjem til bjerget|Ich bringe ihn heim zum Berg
Hallo! Hallo, hallo! Hørte du det? Det var kun mig, der sagde det første.|Hallo! Hallo, hallo! Hast du das gehört? Nur das erste war von mir.
Jeg bærer ting op, og jeg bærer ting ned. Bjerget er ligeglad. Det er det, jeg kan lide ved det.|Ich trage Sachen hinauf, und ich trage Sachen hinunter. Dem Berg ist das egal. Das mag ich an ihm.
Hallo! Hør? Stille. Pragtfuldt.|Hallo! Hörst du? Stille. Herrlich.
Jeg siger stadig godnat til det. Det svarer ikke. Det er sådan, det skal være.|Ich sage ihm immer noch gute Nacht. Es antwortet nicht. So soll es sein.
Ekkoet, der svarede|Das Echo, das antwortete
Alle råber hallo heroppe. Det gør man bare. Og ekkoet siger hallo igen.|Hier oben rufen alle Hallo. Das macht man einfach. Und das Echo ruft Hallo zurück.
I går råbte jeg hallo, og ekkoet sagde: "Hvem er der?"|Gestern rief ich Hallo, und das Echo sagte: „Wer ist da?“
Jeg løb. Men i nat hørte jeg det uden for teltet. Det øvede sig på mit navn. Find det, før det kan det ordentligt!|Ich bin gerannt. Aber heute Nacht hörte ich es vor dem Zelt. Es übte meinen Namen. Finde es, bevor es ihn richtig kann!
Der er støv af krystal, hvor det har gået. Og du, sig ikke dit navn højt.|Wo es gegangen ist, liegt Kristallstaub. Und du, sag deinen Namen nicht laut.
Nej? Nej? Hørte du? Det sagde det to gange!|Nein? Nein? Hast du gehört? Es hat das zweimal gesagt!
Følg støvet! Og hvis jeg kalder på dig, så er det måske ikke mig!|Folg dem Staub! Und wenn ich nach dir rufe, bin ich es vielleicht nicht!
Hallo? Hallo! Ingenting! Ingenting overhovedet! Åh, det er den bedste lyd, jeg har hørt! Den her fandt jeg, dér hvor det boede. Tag den, før den siger noget.|Hallo? Hallo! Nichts! Gar nichts! Oh, das ist das schönste Geräusch, das ich je gehört habe! Das hier fand ich da, wo es wohnte. Nimm es, bevor es etwas sagt.
Følg sporet af krystalstøv|Folge der Spur aus Kristallstaub
Glitrende støv i trin, der er for lange til et menneske.|Glitzernder Staub in Schritten, die zu lang für einen Menschen sind.
Hallo, siger nogen med din egen stemme.|„Hallo“, sagt jemand mit deiner eigenen Stimme.
Ekkoet|Das Echo
Få Ekkoet til at tie|Bring das Echo zum Schweigen
Den sjette vagt|Die sechste Wache
Sten uden sne|Steine ohne Schnee
Ildmoder|Feuermutter
Ild, tæt på|Feuer, aus der Nähe
Gå helt ind i flokken, og lad ilden springe fra fjende til fjende.|Geh mitten in die Meute und lass das Feuer von Gegner zu Gegner springen.
Løbeild|Lauffeuer
Dine slag brænder mere, og du gør 10 % mere skade mod det, der brænder. Dør en brændende fjende, springer ilden videre til tre andre.|Deine Treffer brennen stärker, und du machst 10 % mehr Schaden gegen alles, was brennt. Stirbt ein brennender Gegner, springt das Feuer auf drei andere über.
Ildfugl|Feuervogel
En fugl af ild flyver gennem fjenderne og hjem til dig igen. Den rammer på begge ture og sætter ild til jorden.|Ein Vogel aus Feuer fliegt durch die Gegner und zurück zu dir. Er trifft auf beiden Wegen und setzt den Boden in Brand.
Bålet går|Der wandelnde Scheiterhaufen
Du bliver selv til ild i otte sekunder. Alt i nærheden brænder, du løber hurtigere og tager halvt så meget skade. Til sidst springer bålet.|Acht Sekunden lang wirst du selbst zu Feuer. Alles in der Nähe brennt, du läufst schneller und nimmst nur halb so viel Schaden. Am Ende explodiert das Feuer.
Stormvinter|Sturmwinter
Is og lyn, på afstand|Eis und Blitz, aus der Ferne
Bliv på afstand. Frys dem først, og lad så lynet knuse dem.|Halte Abstand. Friere sie erst ein und lass sie dann vom Blitz zerschmettern.
Statisk kulde|Statische Kälte
Dine almindelige skud køler, og du gør 10 % mere skade mod kolde fjender. Rammer et lyn en kold fjende, springer isen og river alle omkring den.|Deine normalen Schüsse kühlen, und du machst 10 % mehr Schaden gegen unterkühlte Gegner. Trifft ein Blitz einen unterkühlten Gegner, zerspringt das Eis und zerfetzt alle ringsum.
Lynkrystal|Blitzkristall
En krystal af is vokser op og fryser alle omkring den. Så slår lynet ned i den, og den springer.|Ein Kristall aus Eis wächst empor und friert alle ringsum ein. Dann schlägt der Blitz in ihn ein, und er zerspringt.
Den hvide storm|Der weiße Sturm
En snestorm følger dig i otte sekunder. Den gør alle langsomme, og lynene slår ned i dem. Til sidst fryser alt til.|Acht Sekunden lang folgt dir ein Schneesturm. Er verlangsamt alle, und Blitze schlagen in sie ein. Am Ende gefriert alles.
Hvirvlen flyver frem, bliver stående og trækker fjenderne ind. Du heles, når den rammer.|Der Wirbel fliegt voraus, bleibt stehen und zieht die Gegner hinein. Trifft er, heilt er dich.
Dolkene flyver ud til alle sider og kommer hjem igen. Hver dolk, du griber, giver mana.|Die Dolche fliegen nach allen Seiten und kommen zurück. Jeder Dolch, den du fängst, gibt Mana.
Stormen jager selv, trækker fjenderne ind og varer længere for hvert drab.|Der Sturm jagt von selbst, zieht Gegner hinein und dauert mit jeder Tötung länger.
En skygge bliver stående og eksploderer, og dræber du en fjende, kan du springe igen.|Ein Schatten bleibt zurück und explodiert, und tötest du einen Gegner, kannst du noch einmal springen.
Tre bølger efter hinanden, og hver af dem fryser fjenderne fast.|Drei Wellen nacheinander, und jede friert die Gegner fest.
To tvillinger, som begge gør dine andre evner efter.|Zwei Zwillinge, die beide deine anderen Fertigkeiten nachahmen.
Stødet løber som en bølge gennem jorden, og skjoldet flyver ud og springer mellem fjenderne.|Der Stoß läuft als Welle durch den Boden, und der Schild fliegt los und springt zwischen den Gegnern hin und her.
Tre stormløb lige efter hinanden, og hvert af dem efterlader et spor af ild.|Drei Sturmläufe direkt nacheinander, und jeder hinterlässt eine Feuerspur.
En lang, brændende revne åbner sig, og jorden ryster tre gange mere, hvor du slog.|Ein langer, brennender Spalt öffnet sich, und wo du zugeschlagen hast, bebt die Erde noch dreimal.
Viet jord brænder og heler dig, mens tre sole kredser om dig.|Geweihter Boden brennt und heilt dich, während drei Sonnen dich umkreisen.
To riddere af lys rejser sig, og fjenderne stivner, mens du heles for hver af dem.|Zwei Ritter aus Licht erheben sich, und die Gegner erstarren, während du für jeden von ihnen geheilt wirst.
Søjlerne marcherer ud i et kors, og jorden bliver ved med at brænde bag dem.|Die Säulen marschieren in einem Kreuz nach außen, und hinter ihnen brennt der Boden weiter.
En stor, langsom sol ruller fremad, kaster ildkugler efter fjenderne og springer til sidst i otte mere.|Eine große, langsame Sonne rollt voran, schleudert Feuerbälle auf die Gegner und zerspringt am Ende in acht weitere.
Tre meteorer falder, og hver af dem efterlader et krater af lava.|Drei Meteore fallen, und jeder hinterlässt einen Krater aus Lava.
Ilden følger med dig, og fjenderne bliver trukket sammen, hvor den falder.|Das Feuer folgt dir, und wo es niedergeht, werden die Gegner zusammengezogen.
Fjenderne fryser helt fast, og tolv istapper skyder ud fra dig.|Die Gegner gefrieren völlig, und zwölf Eiszapfen schießen aus dir hervor.
En kugle af lyn driver fremad, og hvert lyn fra den springer to gange videre.|Eine Kugel aus Blitzen treibt voran, und jeder Blitz springt zweimal weiter.
Kulden følger dig, fryser dem fast, der er tæt på, og sprænges til sidst.|Die Kälte folgt dir, friert alle in der Nähe fest und birst am Ende.
Et kæmpe skelet slår i jorden, og to skeletskytter skyder bag det.|Ein riesiges Skelett schlägt auf den Boden, und dahinter schießen zwei Skelettschützen.
Tre spyd på én gang, og hver fjende, de rammer, sender splinter videre.|Drei Speere auf einmal, und jeder getroffene Gegner schickt Splitter weiter.
Knogler kredser om dig, og et fængsel holder fjenderne og falder sammen om dem.|Knochen umkreisen dich, und ein Gefängnis hält die Gegner und stürzt über ihnen zusammen.
Leen svinger hele vejen rundt og flyver så ud og hjem igen.|Die Sense schwingt einmal ganz herum und fliegt dann hinaus und zurück.
Du heles af de forbandede, og dør en af dem, springer forbandelsen videre.|Die Verfluchten heilen dich, und stirbt einer, springt der Fluch weiter.
En stor grav følger dig og trækker alle ind i sig.|Ein großes Grab folgt dir und zieht alle in sich hinein.
En golem og to faldne rejser sig. Golemen eksploderer, når den falder.|Ein Golem und zwei Gefallene erheben sich. Der Golem explodiert, wenn er fällt.
Dør nogen af braget, eksploderer de også, og hvert brag efterlader en grøn sky.|Stirbt jemand durch die Explosion, explodiert er auch, und jede hinterlässt eine grüne Wolke.
Pilene drejer selv efter fjenderne og springer i stumper, når de rammer.|Die Pfeile drehen von selbst auf Gegner ein und zerspringen beim Treffer.
Pilen eksploderer i den første, den rammer, og sender lyn videre fra alle i braget.|Der Pfeil explodiert im ersten Gegner, den er trifft, und schickt von allen im Umkreis Blitze weiter.
Brændende pile falder omkring dig, hvor du end går.|Brennende Pfeile fallen rings um dich, wohin du auch gehst.
Tre små miner, der fryser alle omkring dem, når de springer.|Drei kleine Minen, die beim Hochgehen alle ringsum einfrieren.
Du kan springe to gange i træk, og der ligger en fælde begge steder.|Du kannst zweimal hintereinander springen, und an beiden Stellen liegt eine Falle.
Falken flyver rundt om dig, mens en falk mere jager.|Der Falke umkreist dich, während ein zweiter Falke jagt.
Røg skjuler dig, og tre åndefalke jager med.|Rauch verbirgt dich, und drei Geisterfalken jagen mit.
Vælg din vej|Wähl deinen Weg
Vejens evne|Fertigkeit des Weges
Begge former|Beide Formen
Vejens ultimative evne|Ultimative Fertigkeit des Weges
Mesterpoint|Meisterpunkte
Læg den på en knap under Evner|Leg sie unter „Fertigkeiten“ auf eine Taste
Begge former på én gang|Beide Formen zugleich
Du er nået til toppen|Du bist ganz oben angekommen
Fra nu af giver erfaring mesterpoint|Von jetzt an gibt Erfahrung Meisterpunkte
Ny evne: {0}|Neue Fertigkeit: {0}
Vælg {0}|{0} wählen
En af dine evner kan få begge sine former på én gang. Tryk på dit billede, og vælg den|Eine deiner Fertigkeiten kann beide Formen zugleich haben. Tippe auf dein Bild und wähle sie
Du er klar til at vælge din vej. Tryk på dit billede, og se de to veje|Du kannst jetzt deinen Weg wählen. Tippe auf dein Bild und sieh dir die beiden Wege an
Din vej|Dein Weg
Ingen af dine evner har rang {0} endnu.|Keine deiner Fertigkeiten hat bisher Rang {0}.
niveau {0}|Stufe {0}
Skiftes i lejren|Wechsel im Lager
Skift for {0} guld|Wechseln für {0} Gold
Begge på én gang|Beide zugleich
{0} af {1} brugt|{0} von {1} genutzt
Flyttes hertil fra {0}.|Zieht hierher um von: {0}.
Begge|Beide
Pointene gælder stadig, og der kommer flere efter niveau {0}|Die Punkte gelten weiter, und nach Stufe {0} kommen neue dazu
Mesterskab {0}. Pointene gælder stadig, og der kommer flere efter niveau {1}.|Meisterschaft {0}. Die Punkte gelten weiter, und nach Stufe {1} kommen neue dazu.
Nedgange|Abstiege
Veje til andre lande|Wege in andere Länder
Tryk på det lille kort for at se hele landet|Tippe auf die kleine Karte, um das ganze Land zu sehen
{0} står lige ved siden af dig|{0} steht direkt neben dir
Vaks, Samira, Vips og Lærke|Rusty, Samira, Vips und Lærke
Nu ser du mig!|Jetzt siehst du mich!
Blink, og du er død!|Blinzelst du, bist du tot!
For langsomme. Alle sammen.|Zu langsam. Ihr alle.
Hvem er den næste?|Wer ist der Nächste?
Jeg bløder. Lad os få det overstået.|Ich blute. Bringen wir es hinter uns.
Ikke her. Ikke sådan her.|Nicht hier. Nicht so.
Åh, du skal med mig.|Oh, du kommst mit mir.
Nogen døde for den her. Heldigt for mig.|Dafür ist jemand gestorben. Glück für mich.
De store falder på samme måde.|Die Großen fallen genauso.
Alle har et blødt punkt. Jeg finder dit.|Jeder hat eine weiche Stelle. Ich finde deine.
Du hørte mig ikke komme. Det gør de aldrig.|Du hast mich nicht kommen hören. Das tun sie nie.
Hvad sagde jeg? Et blødt punkt.|Was habe ich gesagt? Eine weiche Stelle.
Ned med dig.|Runter mit dir.
Hurtigere. Jeg kan mærke det.|Schneller. Ich spüre es.
Hør klokken!|Hört die Glocke!
Fald på knæ!|Auf die Knie!
Muren står endnu!|Die Mauer steht noch!
Kom bare! Alle sammen!|Kommt nur! Alle zusammen!
Jeg står stadig op!|Ich stehe noch!
Så hårdt slår du altså.|So hart schlägst du also zu.
Godt stål. Det skal bæres med ære.|Guter Stahl. Den trägt man mit Ehre.
Nogen passede godt på den her.|Jemand hat gut darauf aufgepasst.
Du kommer ikke forbi mig.|Du kommst nicht an mir vorbei.
Jeg har begravet større end dig.|Ich habe Größere als dich begraben.
Løft dit våben. Jeg slår ingen bagfra.|Heb deine Waffe. Ich schlage niemanden von hinten.
Hvil nu. Det er forbi.|Ruh jetzt. Es ist vorbei.
Endnu en grav at passe.|Noch ein Grab zu pflegen.
Skjoldet føles lettere.|Der Schild fühlt sich leichter an.
Lad himlen brænde!|Lasst den Himmel brennen!
Aske til aske!|Asche zu Asche!
Nogen skal feje op efter mig.|Irgendwer muss hinter mir aufkehren.
Var det varmt nok?|War das warm genug?
Ilden er ved at gå ud!|Das Feuer geht aus!
Hold dem væk fra mig!|Haltet sie von mir fern!
Den gløder jo. Den er min.|Es glüht ja. Es gehört mir.
Sikke en smuk lille ting.|Was für ein schönes kleines Ding.
Du ser ud til at kunne brænde.|Du siehst aus, als würdest du gut brennen.
Jeg er blevet brændt før. Nu er det din tur.|Ich wurde schon verbrannt. Jetzt bist du dran.
Store ord. Er du også brændbar?|Große Worte. Brennst du auch?
Og så var der kun aske.|Und dann war da nur noch Asche.
Du brændte længere end de fleste.|Du hast länger gebrannt als die meisten.
Den brænder klarere nu.|Es brennt jetzt heller.
Op med jer! Alle sammen!|Hoch mit euch! Alle!
De døde går med mig!|Die Toten gehen mit mir!
Tak. Jeg manglede folk.|Danke. Mir fehlten Leute.
Læg jer ned. Eller rejs jer igen.|Legt euch hin. Oder steht wieder auf.
Ikke endnu. Jeg har ikke gravet min egen.|Noch nicht. Mein eigenes hab ich noch nicht gegraben.
Så tæt på plejer jeg ikke at stå.|So nah steh ich sonst nicht.
Den døde får ikke brug for den.|Der Tote braucht es nicht mehr.
Man finder altid noget, når man graver.|Beim Graben findet man immer was.
Jeg skal bruge en større kiste.|Ich brauche einen größeren Sarg.
Jeg har allerede taget mål af dig.|Ich hab schon bei dir Maß genommen.
Du har mange sjæle. Dem tager jeg med.|Du hast viele Seelen. Die nehme ich mit.
Seks fod ned. Måske syv.|Sechs Fuß tief. Vielleicht sieben.
Velkommen i flokken.|Willkommen in der Schar.
De hører mig tydeligere nu.|Sie hören mich jetzt deutlicher.
Slip dem alle løs!|Lasst sie alle fliegen!
Se op!|Schaut nach oben!
Ingen slipper væk!|Niemand entkommt!
Jeg ramte dem alle. Talte du?|Ich habe alle getroffen. Hast du mitgezählt?
Jeg må have afstand!|Ich brauche Abstand!
Den ramte. Det sker ikke igen.|Der saß. Kommt nicht wieder vor.
Falken så den først.|Der Falke hat es zuerst gesehen.
Godt fund. Den tager vi.|Guter Fund. Den nehmen wir.
Stort mål. Svært at ramme ved siden af.|Großes Ziel. Schwer zu verfehlen.
Jagten er slut. Der står du.|Die Jagd ist vorbei. Da stehst du.
Falken er sulten, og du er langsom.|Der Falke hat Hunger, und du bist langsam.
Rent skud.|Sauberer Schuss.
Godt bytte. Kom, lad os gå videre.|Gute Beute. Komm, gehen wir weiter.
Jeg ser længere nu.|Ich sehe jetzt weiter.
Hænderne og brystet kan slås i stykker|Hände und Brust können zertrümmert werden
Dag {0}|Tag {0}
Som før|Wie bisher
Intet nyt endnu|Noch nichts Neues
Ny ultimativ|Neue ultimative
Niveau {0}: ny ultimativ evne|Stufe {0}: neue ultimative Fertigkeit
Niveau {0}: ny evne|Stufe {0}: neue Fertigkeit
Den er ladet op. Tryk på knappen, der lyser|Sie ist aufgeladen. Tippe auf die leuchtende Taste
Tryk på knappen, der lyser|Tippe auf die leuchtende Taste
Tryk på knappen, der lyser. Før lå {0} der|Tippe auf die leuchtende Taste. Vorher lag dort: {0}
Tryk på dit billede, og se de to veje|Tippe auf dein Bild, um die beiden Wege zu sehen
Tryk på dit billede, og vælg evnen|Tippe auf dein Bild und wähle die Fertigkeit
Begge former til en evne mere|Beide Formen für eine weitere Fertigkeit
Ny ultimativ: {0}|Neue ultimative Fertigkeit: {0}
Vælg en evne, der skal have begge sine former på én gang. Før måtte du nøjes med den ene. Du kan flytte det i lejren.|Wähle eine Fertigkeit, die beide Formen zugleich bekommt. Bisher ging nur eine. Im Lager kannst du es ändern.
Vælg to evner, der skal have begge sine former på én gang. Før måtte du nøjes med den ene. Du kan flytte det i lejren.|Wähle zwei Fertigkeiten, die beide Formen zugleich bekommen. Bisher ging nur eine. Im Lager kannst du es ändern.
Begge former igen|Wieder beide Formen
Helt|Held
Udgave {0}|Version {0}
Spillet er opdateret|Das Spiel wurde aktualisiert
På nu, niveau {0}|Angelegt, Stufe {0}
Ny, niveau {0}|Neu, Stufe {0}
I tasken, niveau {0}|In der Tasche, Stufe {0}
I kisten, niveau {0}|In der Truhe, Stufe {0}
På dig|An dir
Virker altid|Immer aktiv
Ventetid {0} sek.|Abklingzeit {0} Sek.
Koster ikke mana. Ventetiden er kortere, når du parerer|Kostet kein Mana. Die Abklingzeit ist kürzer, wenn du parierst
Dagmar|Dagmar
Joar|Joar
Halfred|Halfred
Merete|Merete
Terkel|Terkel
Du bandt hende op|Du hast sie losgebunden
Giver op|Gibt auf
Holder øje med vejen|Behält den Weg im Auge
På vej hjem|Auf dem Heimweg
Der er lys i vinduerne på Gravmarken. Nogen er begyndt at kalde det hjem.|In den Fenstern auf den Grabfeldern ist Licht. Jemand nennt es wieder Zuhause.
Abbeden er kommet i jorden. Jeg gravede selv, og jeg gravede dybt.|Der Abt ist unter der Erde. Ich hab selbst gegraben, und ich hab tief gegraben.
De siger, at du gik ind i klostret alene. Jeg turde ikke engang gå hjem alene.|Man sagt, du bist allein ins Kloster gegangen. Ich hab mich nicht mal allein nach Hause getraut.
I nat sov jeg hele natten. Nu, hvor Morvar er væk, er klokken bare en klokke igen.|Heute Nacht habe ich durchgeschlafen. Jetzt, wo Morvar weg ist, ist die Glocke wieder nur eine Glocke.
Vandet er klart, efter at abbeden faldt. Jeg kan se fiskene. De kan også se mig.|Seit der Abt gefallen ist, ist das Wasser klar. Ich kann die Fische sehen. Sie mich auch.
Fårene sover liggende nu. Det har de ikke gjort, så længe Morvar levede.|Die Schafe schlafen jetzt im Liegen. Das haben sie nie getan, solange Morvar lebte.
Da kæmpen væltede, sprang to af mine grave op. Jeg klager ikke. Jeg siger det bare.|Als der Riese umfiel, sprangen zwei meiner Gräber auf. Ich beschwer mich nicht. Ich sag's nur.
Kæmpen gik hen over min mark hvert efterår. I år kan jeg så noget.|Der Riese lief jeden Herbst über mein Feld. Dieses Jahr kann ich etwas säen.
Var det dig, der var nede i Rugehulen? Der er ikke flere ben i mit net.|Warst du das da unten in der Bruthöhle? In meinem Netz sind keine Beine mehr.
Der er ingen, der hvisker mere. Nu må jeg selv holde gang i samtalen.|Niemand flüstert mehr. Jetzt muss ich das Gespräch allein in Gang halten.
Jeg er begyndt på din grav tre gange nu. Hver gang rejser du dig. Bliv endelig ved med det.|Dreimal hab ich jetzt dein Grab angefangen. Jedes Mal stehst du wieder auf. Mach bloß weiter so.
Du er faldet det samme sted igen og igen. Det sted er ikke klogere end dig. Det er bare mere tålmodigt.|Du bist immer wieder an derselben Stelle gefallen. Die Stelle ist nicht klüger als du. Nur geduldiger.
Du bliver ved med at falde det samme sted. Gå udenom, eller kom stærkere igen. Begge dele er i orden.|Du fällst immer an derselben Stelle. Geh außen herum, oder komm stärker wieder. Beides ist in Ordnung.
Jeg kan lugte røgen, før du når porten. Du er glad for ild.|Ich rieche den Rauch, bevor du am Tor bist. Du magst Feuer.
Al den ild. Du skulle have været smed.|All das Feuer. An dir ist ein Schmied verloren gegangen.
Der var rim på sporet bag dig. Så ved jeg, hvem der har gået der.|Auf der Spur hinter dir lag Reif. Da weiß ich, wer dort gegangen ist.
Mine tænger synger, når du går forbi. Hold de lyn uden for smedjen.|Meine Zangen singen, wenn du vorbeigehst. Lass die Blitze aus der Schmiede.
Din skygge kom ind ad porten før dig. Den har lettere trin, end du har.|Dein Schatten kam vor dir durchs Tor. Er hat einen leichteren Schritt als du.
Folk siger, at de døde følger efter dig. Bare de også betaler.|Man sagt, die Toten laufen dir nach. Hauptsache, sie zahlen auch.
Den klinge er slidt på begge sider. Du skærer hurtigere, end du tænker.|Die Klinge ist auf beiden Seiten abgenutzt. Du schneidest schneller, als du denkst.
Jeg kan høre dig helt ude fra skoven. Det lyder, som om nogen vælter huse.|Ich höre dich bis vom Wald her. Es klingt, als würde jemand Häuser umwerfen.
Jeg fandt elleve af dine pile i dag. De ti sad, hvor de skulle.|Elf von deinen Pfeilen hab ich heute gefunden. Zehn steckten, wo sie sollten.
Der bliver varmt i mit ansigt, når du løfter hånden. Det er længe siden, jeg har mærket lys.|Mein Gesicht wird warm, wenn du die Hand hebst. Es ist lange her, dass ich Licht gespürt habe.
Du gav Morvar fred. Jeg har bedt for jer begge to.|Du hast Morvar Frieden geschenkt. Ich habe für euch beide gebetet.
Du tog Morvars kraft. Jeg kan høre ham i dine skridt.|Du hast Morvars Kraft genommen. Ich kann ihn in deinen Schritten hören.
En af Morvars vagter hilste på mig i dag. Han sagde, at du lod ham gå.|Einer von Morvars Wachen hat mich heute gegrüßt. Er sagte, du hast ihn gehen lassen.
Der stod en mand ved porten i nat. Han spurgte, hvem der slog hans bror ihjel.|Heute Nacht stand ein Mann am Tor. Er fragte, wer seinen Bruder getötet hat.
Dagmar. Sådan hedder jeg. Husk det, for jeg husker dit ansigt.|Dagmar. So heiße ich. Merk es dir, denn ich merke mir dein Gesicht.
Du bandt mig op. Nu er det min tur. Når ringen er rød, så gå ud af den. Når den er væk, så slå til. Og tag de her med.|Du hast mich losgebunden. Jetzt bin ich dran. Wenn der Ring rot ist, geh hinaus. Wenn er weg ist, schlag zu. Und nimm die hier mit.
Jeg nåede aldrig at sige ordentligt tak. Den her lå under stenen sammen med mig. Den er din.|Ich habe mich nie richtig bedankt. Das hier lag mit mir unter dem Stein. Es gehört dir.
Jeg lå på den sten i to dage. Nu sover jeg på siden.|Zwei Tage lag ich auf dem Stein. Jetzt schlafe ich auf der Seite.
Hvis du finder flere bundet derude, så send dem herhen. Jeg har suppe.|Wenn du da draußen noch mehr Gefesselte findest, schick sie her. Ich habe Suppe.
Jeg tæller dem, der kommer hjem. Du er altid nummer ét.|Ich zähle, wer nach Hause kommt. Du bist immer die Nummer eins.
Vi er på vej hjem. Jeg havde glemt, hvor kort der egentlig er.|Wir sind auf dem Heimweg. Ich hatte vergessen, wie kurz er eigentlich ist.
Se, der er lys i vinduet. Det er mit vindue.|Schau, da ist Licht im Fenster. Das ist mein Fenster.
Jeg går på vejen om aftenen nu. Bare fordi jeg kan.|Abends gehe ich jetzt den Weg entlang. Einfach, weil ich es kann.
Før løb vi her. Nu går vi. Det er dig, vi kan takke for det.|Früher rannten wir hier. Jetzt gehen wir. Das verdanken wir dir.
Jeg holder øje med vejen. Det er ærligt arbejde.|Ich passe auf den Weg auf. Das ist ehrliche Arbeit.
Vi er lige nu. Men jeg bliver her alligevel.|Wir sind quitt. Aber ich bleibe trotzdem hier.
Vagten, der gav op|Der Wachmann, der aufgab
Nok! Jeg smider sværdet. Jeg tog abbedens mønt, fordi min bror skulle have mad. Gør, hvad du vil.|Genug! Ich werfe das Schwert weg. Ich nahm die Münze des Abts, weil mein Bruder essen musste. Tu, was du willst.
Han husker det|Er wird sich daran erinnern
Fæld ham|Streck ihn nieder
Guld og hans udstyr|Gold und seine Ausrüstung
Så går jeg. Hvis det en dag ser sort ud for dig, så se dig over skulderen.|Dann gehe ich. Wenn es eines Tages schlecht für dich aussieht, schau über deine Schulter.
Du lod Joar gå.|Du hast Joar gehen lassen.
Joar kom, da du var omringet, og kæmpede ved din side. Nu holder han øje med vejen på Gravmarken.|Joar kam, als du umzingelt warst, und kämpfte an deiner Seite. Jetzt behält er den Weg auf den Grabfeldern im Auge.
Halfred. Sig det ikke til Halfred.|Halfred. Sag es Halfred nicht.
Du fældede Joar, efter at han havde smidt sværdet.|Du hast Joar niedergestreckt, nachdem er sein Schwert weggeworfen hatte.
Hans bror Halfred ledte efter dig på Gravmarken og fandt dig.|Sein Bruder Halfred hat dich auf den Grabfeldern gesucht und gefunden.
Joar havde en bror. Det skulle du have spurgt ham om.|Joar hatte einen Bruder. Danach hättest du ihn fragen sollen.
Nu er der ingen tilbage, der leder efter nogen.|Jetzt ist keiner mehr da, der nach jemandem sucht.
Du lod mig gå. Så nu går jeg ikke!|Du hast mich gehen lassen. Also gehe ich jetzt nicht!
Joar, abbedens vagt|Joar, Wache des Abts
Halfred, Joars bror|Halfred, Joars Bruder
Joar kæmper ved din side|Joar kämpft an deiner Seite
Builds|Builds
Build {0}|Build {0}
Gem alt det udstyr og alle de evner, du bruger nu. Så kan du altid skifte tilbage med ét tryk. Tingene kan ikke sælges eller smadres imens.|Speichere die Ausrüstung und alle Fertigkeiten, die du gerade nutzt. Dann kannst du jederzeit mit einem Tippen zurückwechseln. Solange kann nichts davon verkauft oder zerlegt werden.
Gem her|Hier speichern
Gem igen|Erneut speichern
I brug|In Gebrauch
I brug, men ændret|In Gebrauch, aber verändert
Gemt|Gespeichert
Skift|Wechseln
Skift tilbage|Zurückwechseln
Ikke, før din ultimative evne er slut|Erst wenn deine ultimative Fertigkeit vorbei ist
Ikke midt i en kamp|Nicht mitten im Kampf
Din vej skiftes i lejren|Deinen Weg wechselst du im Lager
er væk|ist weg
ligger i kisten|liegt in der Truhe
ligger på våbenvæggen|hängt an der Waffenwand
ligger hos din svend|hat dein Gefährte
{0} ting er ikke i tasken|{0} Gegenstände sind nicht in der Tasche
I et build|In einem Build
Den hører til et af dine builds|Gehört zu einem deiner Builds
Den ting hører til et af dine builds, så Brok rører den ikke.|Dieser Gegenstand gehört zu einem deiner Builds, also rührt Brok ihn nicht an.
Den sorte terning|Der schwarze Würfel
Læg gamle ting i den ved bålet i lejren, og prøv dig frem|Leg alte Sachen am Lagerfeuer hinein und probier aus, was passiert
Læg noget i den|Leg etwas hinein
Den er kold|Er ist kalt
Terningen er kold|Der Würfel ist kalt
Tre søskende|Drei Geschwister
Tre søskende deler én plads på kroppen. Kun én går derfra, og hun er den stærkeste.|Drei Geschwister teilen sich einen Platz am Körper. Nur eine geht davon, und sie ist die Stärkste.
Tre ting til samme plads bliver til én på dit niveau, som regel et trin bedre. Tre gule kan blive til noget legendarisk.|Drei Gegenstände für denselben Platz werden zu einem auf deiner Stufe, meist einen Schritt besser. Drei gelbe können etwas Legendäres werden.
Fem blå|Fünf Blaue
Fem blå, som ingen vil have, ved tilsammen, hvor nogen har gravet.|Fünf Blaue, die niemand will, wissen zusammen, wo jemand gegraben hat.
Fem magiske ting bliver til et skattekort.|Fünf magische Gegenstände werden zu einer Schatzkarte.
Du har allerede fem skattekort. Grav dem op først.|Du hast schon fünf Schatzkarten. Grab die erst aus.
Fem farver|Fünf Farben
Rød, blå, gul, grøn og violet. Når de ligger sammen i mørket, begynder de at tale.|Rot, Blau, Gelb, Grün und Violett. Wenn sie im Dunkeln beieinanderliegen, fangen sie an zu sprechen.
Én af hver af de fem ædelsten bliver til en rune.|Je einer der fünf Edelsteine ergibt zusammen eine Rune.
En hel kriger|Ein ganzer Krieger
Våben, hoved, krop, hænder og fødder, alle gule. Så rejser der sig én med et navn.|Waffe, Kopf, Körper, Hände und Füße, alle gelb. Dann erhebt sich einer mit einem Namen.
Et våben, en hjelm, en brynje, handsker og støvler, alle sjældne, bliver til en del af et sæt. Helst et, du er i gang med.|Eine Waffe, ein Helm, eine Rüstung, Handschuhe und Stiefel, alle selten, werden zu einem Teil eines Sets. Am ehesten eines, das du schon sammelst.
Tvillinger|Zwillinge
To ens dele af det samme sæt. Den ene går ud for at finde den, der mangler.|Zwei gleiche Teile desselben Sets. Eins zieht los und sucht, was fehlt.
To ens dele fra et sæt bliver til en af de dele, du mangler.|Zwei gleiche Teile eines Sets werden zu einem der Teile, die dir fehlen.
Et hul mere|Ein Sockel mehr
To ens runer bider sig ind i det, Brok siger er for småt at bore i.|Zwei gleiche Runen beißen sich in das, was Brok zu klein zum Bohren findet.
En ring, et smykke, handsker eller støvler og to ens runer: tingen får et hul til en ædelsten eller en rune. Kun ét hul i hver.|Ein Ring, ein Amulett, Handschuhe oder Stiefel und zwei gleiche Runen: Der Gegenstand bekommt einen Sockel für einen Edelstein oder eine Rune. Nur einen je Gegenstand.
En gammel ven|Ein alter Freund
Du er vokset fra den. Giv den en rune og en sten uden revner, så følger den med dig igen.|Du bist ihm entwachsen. Gib ihm eine Rune und einen Stein ohne Risse, dann geht er wieder mit dir.
En grøn eller orange ting, der er mindst tre niveauer bagud, en rune og en klar eller fejlfri ædelsten: tingen kommer op på dit niveau og beholder alt, der er arbejdet på den.|Ein grüner oder orangefarbener Gegenstand, mindestens drei Stufen zurück, eine Rune und ein klarer oder makelloser Edelstein: Der Gegenstand steigt auf deine Stufe und behält alles, was an ihm gemacht wurde.
Regnbuen|Der Regenbogen
Blå, gul, grøn og orange. Én af hver, og himlen åbner sig.|Blau, Gelb, Grün und Orange. Je eins, und der Himmel öffnet sich.
En magisk, en sjælden, en fra et sæt og en legendarisk ting bliver til en legendarisk ting, du ikke har.|Ein magischer, ein seltener, ein Set- und ein legendärer Gegenstand werden zu einem legendären Gegenstand, den du nicht hast.
Samme navn|Derselbe Name
To med det samme navn. Den ene husker, hvem den var i gamle dage.|Zwei mit demselben Namen. Eins erinnert sich, wer es in alten Tagen war.
To legendariske ting med samme navn bliver til én, der er ældgammel og en tredjedel stærkere. Den bedste af de to bliver.|Zwei legendäre Gegenstände mit demselben Namen werden zu einem aus der Urzeit, der ein Drittel stärker ist. Der bessere von beiden bleibt.
De tre ældste|Die drei Ältesten
Tre orange med hvert sit navn går ind. Én kommer ud, og den er ældre end dem alle.|Drei Orangefarbene mit je eigenem Namen gehen hinein. Eins kommt heraus, und es ist älter als sie alle.
Tre forskellige legendariske ting bliver til en ældgammel, du ikke har.|Drei verschiedene legendäre Gegenstände werden zu einem aus der Urzeit, den du nicht hast.
Den venter på mere.|Er wartet auf mehr.
Kold. De her hører ikke sammen.|Kalt. Die gehören nicht zusammen.
Den bliver lun. Der mangler noget.|Er wird warm. Es fehlt noch etwas.
Den brænder. Luk den.|Er glüht. Schließ ihn.
Den drejer|Er dreht sich
Tingene kommer ikke ud igen.|Die Sachen kommen nicht wieder heraus.
Luk terningen|Würfel schließen
Tag ud|Leeren
Vis det nu|Jetzt zeigen
Læg noget nyt i|Etwas Neues hineinlegen
Tag den på|Anlegen
Stenene, der sad i det gamle, ligger i din pung.|Die Steine aus den alten Sachen sind in deinem Beutel.
Tasken er tom. Ting, du har på, kan ikke lægges i.|Die Tasche ist leer. Was du trägst, kann nicht hinein.
I et build. Den kan ikke lægges i|In einem Build. Kann nicht hinein
Låst. Den kan ikke lægges i|Gesperrt. Kann nicht hinein
Tryk på en ting for at lægge den i.|Tippe auf einen Gegenstand, um ihn hineinzulegen.
Du mangler noget|Dir fehlt noch etwas
Læg i|Hineinlegen
Kom igen, når du er på niveau {0}|Komm wieder, wenn du Stufe {0} bist
Den rører på sig, men den venter, til du er på niveau {0}.|Er regt sich, aber er wartet, bis du Stufe {0} bist.
Siden er stadig glat. Kom igen på niveau {0}.|Diese Seite ist noch glatt. Komm auf Stufe {0} wieder.
{0} er bedre end det, du har på.|{0} ist besser als das, was du trägst.
{0} er bedre end det, din svend har på.|{0} ist besser als das, was dein Gefährte trägt.
Ny opskrift, {0} af {1}|Neues Rezept, {0} von {1}
Gåder {0} af {1}|Rätsel {0} von {1}
Der er et kryds på {0}. Stil dig på krydset for at grave.|Auf der Karte ist ein Kreuz: {0}. Stell dich auf das Kreuz, um zu graben.
Fiskested|Angelplatz
Fisk her|Hier angeln
Træk op!|Einholen!
Skalle|Plötze
Aborre|Barsch
Gedde|Hecht
Suder|Schleie
Ål|Aal
Malle|Wels
Sild|Hering
Torsk|Dorsch
Havkat|Seewolf
Sandkarpe|Sandkarpfen
Solaborre|Sonnenbarsch
Oasemalle|Oasenwels
Løje|Ukelei
Ørred|Forelle
Laks|Lachs
Karusse|Karausche
Mudderål|Schlammaal
Kæmpemalle|Riesenwels
Sælg {0} fisk for {1} guld|{0} Fische für {1} Gold verkaufen
{0} fisk til Ylva for {1} guld|{0} Fische für Ylva, {1} Gold wert
Alt|Alles
Vis i tasken|In der Tasche zeigen
Rør skærmen|Berühre den Bildschirm
Der er ikke kommet noget nyt, siden du sidst så i tasken.|Seit deinem letzten Blick in die Tasche ist nichts Neues dazugekommen.
Du har ikke noget af den slags i tasken.|So etwas hast du nicht in der Tasche.
Dine fisk|Deine Fische
Andre fisk|Andere Fische
Ylva i lejren køber dem alle for {0} guld. De fylder ikke i tasken.|Ylva im Lager kauft sie alle für {0} Gold. In der Tasche brauchen sie keinen Platz.
Vagn|Vagn
Aslaug|Aslaug
Mette|Mette
Frida|Frida
Rolf|Rolf
Sølva|Solva
Villum|Villum
Kresten|Kresten
Abelone|Abelone
Husker dig|Erinnert sich an dich
Fylder dit bælte|Füllt deinen Gürtel auf
Manden i snaren|Der Mann in der Schlinge
Grin bare. Jeg satte selv den snare, og jeg glemte hvor. Den holder. Det gør mine altid.|Lach nur. Die Schlinge hab ich selbst gelegt und dann vergessen, wo. Sie hält. Meine halten immer.
Skær ham fri|Schneid ihn los
Han kender alle fugle|Er kennt jeden Vogel
Tak. Fuglene her fortæller mig alt. Nu fortæller de også dig det.|Danke. Die Vögel hier erzählen mir alles. Jetzt erzählen sie es auch dir.
Du skar snaresætteren fri.|Du hast den Fallensteller losgeschnitten.
Vagns fugle leder for dig i Sangskoven: Alle kister står på kortet fra starten.|Vagns Vögel suchen im Singenden Wald für dich: Alle Truhen stehen von Anfang an auf der Karte.
Tag hans fangst|Nimm seinen Fang
Guld og et godt skind|Gold und ein gutes Fell
Så gå. Men se dig godt for. Jeg har sat flere, end jeg kan huske.|Dann geh. Aber pass auf, wo du hintrittst. Ich hab mehr gelegt, als ich mir merken kann.
Du tog fangsten og lod ham hænge.|Du nahmst den Fang und ließt ihn hängen.
Vagn kom selv ned. Han ventede ved vejen i Sangskoven med sine venner.|Vagn kam allein herunter. Mit seinen Freunden wartete er am Weg im Singenden Wald.
Vagns fugle har set efter|Vagns Vögel haben sich umgesehen
Alle kister står på kortet|Alle Truhen stehen auf der Karte
Vagn, der kom ned igen|Vagn, der wieder herunterkam
Hører du dem? De siger, hvor kisterne er. De siger også, at du går for tungt.|Hörst du sie? Sie sagen, wo die Truhen sind. Sie sagen auch, dass du zu laut auftrittst.
Der var du! Det tog mig to dage at komme ned. Jeg brugte dem på at tænke på dig.|Da bist du ja! Zwei Tage hab ich gebraucht, um herunterzukommen. Und die ganze Zeit an dich gedacht.
Du gik lige i den. Nej, vent. Det var mig igen.|Voll hineingetappt. Nein, warte. Das war wieder ich.
Stenen uden navn|Der Stein ohne Namen
Kan du se mig? Der står intet navn på min sten. Jeg hed Aslaug. Jeg tror nok, at jeg hed Aslaug.|Kannst du mich sehen? Auf meinem Stein steht kein Name. Ich hieß Aslaug. Ich glaube, ich hieß Aslaug.
Rids hendes navn|Ritz ihren Namen ein
Så er hun husket|Dann wird sie nicht vergessen
Aslaug. Der står det. Så glemmer jeg heller ikke dig.|Aslaug. Da steht es. Dann vergesse ich dich auch nicht.
Du ridsede Aslaugs navn i stenen.|Du hast Aslaugs Namen in den Stein geritzt.
Aslaug går med dig i Den døde skov. Når du er ved at falde, løfter hun dig op, én gang for hvert besøg.|Aslaug geht mit dir durch den Toten Wald. Wenn du zu fallen drohst, richtet sie dich auf, einmal pro Besuch.
Tag ringen|Nimm den Ring
Den ligger på stenen|Er liegt auf dem Stein
Den ring var det eneste, jeg kunne huske.|Dieser Ring war das Einzige, woran ich mich erinnern konnte.
Du tog ringen fra stenen uden navn.|Du nahmst den Ring vom Stein ohne Namen.
Aslaug ledte efter sin ring. Hun fandt dig.|Aslaug suchte ihren Ring. Sie fand dich.
Aslaug løfter dig op|Aslaug richtet dich auf
Aslaug, som ingen husker|Aslaug, an die sich niemand erinnert
Jeg går ved siden af dig herinde. Du kan ikke høre mig, men det gør skoven.|Hier drinnen gehe ich neben dir. Du kannst mich nicht hören, aber der Wald kann es.
Ikke endnu. Der er ikke plads til dit navn her.|Noch nicht. Hier ist kein Platz für deinen Namen.
Du har noget på fingeren. Det er mit. Det er alt det, der er mig.|Du hast etwas am Finger. Es gehört mir. Es ist alles, was ich bin.
Nu kan jeg ikke engang huske, hvorfor jeg var vred.|Jetzt weiß ich nicht einmal mehr, warum ich wütend war.
Mette og kisten|Mette und die Truhe
Stå ikke bare der! Mosen har mit ene ben, og min kiste har det andet. Du når kun at trække én af os op!|Steh nicht bloß rum! Das Moor hat mein eines Bein, und meine Truhe hat das andere. Du schaffst es nur, eine von uns herauszuziehen!
Træk Mette op|Zieh Mette heraus
Kisten synker|Die Truhe versinkt
Der røg ti års varer. Men jeg har benet endnu. Kom forbi, så giver jeg en flaske.|Da gehen zehn Jahre Ware dahin. Aber das Bein hab ich noch. Komm vorbei, die Flasche geht auf mich.
Du trak Mette op og lod kisten synke.|Du hast Mette herausgezogen und die Truhe versinken lassen.
Mette har en bod ved vejen i Tågemosen. Hun fylder dit bælte, når du har kæmpet for det.|Mette hat einen Stand am Weg im Nebelmoor. Sie füllt deinen Gürtel auf, wenn du dafür gekämpft hast.
Træk kisten op|Zieh die Truhe heraus
Den er tung af guld|Sie ist schwer von Gold
Kisten? Du tager kisten?|Die Truhe? Du nimmst die Truhe?
Du trak kisten op og lod mosen beholde Mette.|Du zogst die Truhe heraus und ließt dem Moor Mette.
Mosen gav Mette tilbage. Hun ventede på dig ved vejen i Tågemosen.|Das Moor gab Mette zurück. Sie wartete am Weg im Nebelmoor auf dich.
Mette fra mosen|Mette aus dem Moor
Her. Drik den ikke på én gang. Jo, gør bare det. Det er derfor, de er små.|Hier. Trink nicht alles auf einmal. Doch, mach ruhig. Darum sind sie so klein.
Dit bælte er jo fuldt. Kom igen, når du har slået på noget.|Dein Gürtel ist doch voll. Komm wieder, wenn du auf etwas eingeschlagen hast.
Jeg har fået en ny kiste. Den er af træ, der flyder. Man lærer jo.|Ich habe eine neue Truhe. Aus Holz, das schwimmt. Man lernt ja dazu.
Kisten flød. Det gjorde jeg ikke.|Die Truhe schwamm. Ich nicht.
Behold den. Bunden var alligevel fuld af vand.|Behalt sie. Der Boden war sowieso voll Wasser.
Sangskoven synger igen. Den er lidt ude af øvelse.|Der Singende Wald singt wieder. Er ist ein bisschen aus der Übung.
Der står røg op mellem de døde træer. Det er ikke ild. Det er nogen, der laver mad.|Zwischen den toten Bäumen steigt Rauch auf. Das ist kein Brand. Da kocht jemand.
Der hænger lygter i mosen i aften. Denne gang er det nogen, der vil have dig til at finde hjem.|Heute Abend hängen Laternen im Moor. Diesmal will jemand, dass du nach Hause findest.
Hør! Nattergalen har fundet sin tone igen. Jeg vidste ikke, at jeg savnede den.|Hör! Die Nachtigall hat ihren Ton wiedergefunden. Ich wusste gar nicht, dass er mir gefehlt hat.
Jeg går bare en tur. Tænk, at man kan sige det her.|Ich gehe nur spazieren. Dass man das hier sagen kann!
Jeg har sat dør i huset. Ikke for at lukke nogen ude. Bare for at kunne åbne den.|Ich habe eine Tür ins Haus eingebaut. Nicht um jemanden auszusperren. Nur damit ich sie öffnen kann.
Rødderne rykker sig ikke mere, når jeg træder på dem.|Die Wurzeln zucken nicht mehr, wenn ich darauf trete.
Kongen i højen er holdt op med at tælle os. Så begyndte vi at blive flere.|Der König im Hügelgrab hat aufgehört, uns zu zählen. Da wurden wir wieder mehr.
Jeg har plantet et træ. Et levende. Sig det ikke til de andre træer.|Ich habe einen Baum gepflanzt. Einen lebendigen. Sag es nicht den anderen Bäumen.
Jeg sov med vinduet åbent i nat. I Den døde skov! Min kone tror ikke på det.|Heute Nacht habe ich bei offenem Fenster geschlafen. Im Toten Wald! Meine Frau glaubt es nicht.
Der er en sti her igen. Den kommer af, at nogen går på den.|Hier ist wieder ein Pfad. Das kommt davon, dass jemand darauf geht.
Kroen er lukket for altid. Så nu drikker vi hjemme, og det er meget bedre.|Das Wirtshaus ist für immer zu. Jetzt trinken wir zu Hause, und das ist viel besser.
Hvis en lygte vinker til dig, så er det bare mig.|Wenn dir eine Laterne winkt, bin das nur ich.
Tågen letter om morgenen nu. Jeg har opdaget, at jeg har en nabo.|Morgens lichtet sich jetzt der Nebel. Ich habe entdeckt, dass ich einen Nachbarn habe.
Pas på det tredje bræt. Alt andet kan du stole på.|Vorsicht beim dritten Brett. Auf alles andere ist Verlass.
Rodkongen er væk, og fuglene er kommet hjem. De spurgte efter dig. På deres måde.|Der Wurzelkönig ist weg, und die Vögel sind heimgekehrt. Sie haben nach dir gefragt. Auf ihre Art.
Bierne summer dit navn nu. Det lyder som alt det andet, de summer. Men jeg kan høre det.|Die Bienen summen jetzt deinen Namen. Es klingt wie alles andere, was sie summen. Aber ich höre es.
Vagn siger, at du skar ham ned. Han siger det til alle. Også til træerne.|Vagn sagt, du hast ihn losgeschnitten. Er erzählt es allen. Sogar den Bäumen.
Nogen lod Vagn hænge i sin egen snare. Jeg spørger ikke, hvem det var.|Jemand hat Vagn in seiner eigenen Schlinge hängen lassen. Ich frage nicht, wer das war.
Kong Hald er faldet? Så har jeg stået vagt mod ingenting siden i tirsdags.|König Hald ist gefallen? Dann stehe ich seit Dienstag Wache gegen nichts.
Træerne hvisker mindre, efter at kongen faldt. Nu kan jeg høre, hvad de siger. Det er mest om vejret.|Seit der König fiel, flüstern die Bäume weniger. Jetzt höre ich, was sie sagen. Meistens geht es ums Wetter.
Der står et navn på stenen ved vejen nu. Aslaug. Hun passede børn i min gade. Jeg havde glemt det.|Auf dem Stein am Weg steht jetzt ein Name. Aslaug. Sie hütete in meiner Straße die Kinder. Ich hatte es vergessen.
Der græder nogen ved stenen om natten. Hun siger, at hun mangler en ring.|Nachts weint jemand am Stein. Sie sagt, ihr fehlt ein Ring.
Krofatter er død, og jeg skyldte ham for tolv krus. Jeg giver dig ét af dem.|Der Wirt ist tot, und ich schuldete ihm noch zwölf Krüge. Einen davon geb ich dir aus.
Siden kroen lukkede, bliver mine lygter hængende. Der er ingen, der flytter dem længere.|Seit das Wirtshaus zu ist, bleiben meine Laternen hängen. Niemand versetzt sie mehr.
Mette solgte mig en flaske i dag. Hun sagde, at du trak hende op. Og at du er stærk, men langsom.|Mette hat mir heute eine Flasche verkauft. Sie sagte, du hast sie herausgezogen. Und dass du stark bist, aber langsam.
Mettes hat flød forbi i går. Kun hatten. Har du set hende?|Mettes Hut trieb gestern vorbei. Nur der Hut. Hast du sie gesehen?
Let for dig nu. Her er der kun lidt guld og få sjældne ting.|Jetzt leicht für dich. Hier gibt es nur wenig Gold und kaum Seltenes.
To veje venter|Zwei Wege warten
Ny evne på niveau {0}|Neue Fertigkeit auf Stufe {0}
Ny ultimativ på niveau {0}|Neue ultimative auf Stufe {0}
Evne på niveau {0}|Fertigkeit auf Stufe {0}
Ultimativ på niveau {0}|Ultimative auf Stufe {0}
Se {0}|{0} ansehen
Det nye kommer af sig selv.|Das Neue kommt von selbst.
Vælg én. Du beholder alle dine evner, og det nye kommer af sig selv.|Wähle einen. Du behältst alle deine Fertigkeiten, und das Neue kommt von selbst.
Dine tre knapper|Deine drei Tasten
Træk en evne over på en af de tre knapper|Zieh eine Fertigkeit auf eine der drei Tasten
Træk den over på en af de tre knapper.|Zieh sie auf eine der drei Tasten.
Den har sin egen knap|Sie hat ihre eigene Taste
Lær evnen først|Lern die Fertigkeit zuerst
Den virker altid og skal ikke ligge på en knap|Sie wirkt immer und braucht keine Taste
Den slap væk|Er ist entwischt
Rudskalle|Rotfeder
Karpe|Karpfen
Stør|Stör
En kæmpe falk af ånd flyver over dig i otte sekunder. Den slår ned dér, hvor der er flest fjender.|Ein riesiger Geisterfalke fliegt acht Sekunden lang über dir. Er stößt dort herab, wo die meisten Gegner sind.
Solridder|Sonnenritter
Hellig ild, der heler|Heiliges Feuer, das heilt
Kald solen ned over fjenderne. Lyset brænder dem og heler dig.|Ruf die Sonne auf die Gegner herab. Das Licht verbrennt sie und heilt dich.
Hvert tredje slag sender en stråle af lys gennem fjenderne foran dig. Rammer den, heler den dig lidt.|Jeder dritte Schlag schickt einen Lichtstrahl durch die Gegner vor dir. Trifft er, heilt er dich ein wenig.
Solfald|Sonnensturz
En sol tænder sig over fjenderne og brænder dem. Så falder den, og du heles for hver, den rammer.|Über den Gegnern entzündet sich eine Sonne und verbrennt sie. Dann stürzt sie herab, und jeder Treffer heilt dich.
Lysets vinger|Flügel des Lichts
Du får vinger af lys i otte sekunder. De heler dig hele tiden, og lyset slår ned i fjenderne omkring dig.|Acht Sekunden lang hast du Flügel aus Licht. Sie heilen dich ständig, und Licht schlägt in die Gegner um dich ein.
Jernfæstning|Eiserne Festung
Skjold og pigge, stå fast|Schild und Stacheln, bleib standhaft
Stil dig midt i flokken. Den, der slår på dig, får slaget igen.|Stell dich mitten in die Meute. Wer dich schlägt, bekommt den Schlag zurück.
Du tager 12 % mindre skade. Når du bliver ramt, springer der splinter af jern ud i alle omkring dig.|Du nimmst 12 % weniger Schaden. Wirst du getroffen, fliegen Eisensplitter in alle um dich herum.
Piggeskjold|Stachelschild
I fire sekunder tager du halvt så meget skade, og piggene slår ud i alle omkring dig. Til sidst springer de af.|Vier Sekunden lang nimmst du nur halb so viel Schaden, und die Stacheln treffen alle um dich herum. Am Ende springen sie ab.
Den levende borg|Die lebende Burg
Du bliver til en borg af stål i otte sekunder. Næsten intet gør skade på dig, og jorden ryster for hvert skridt.|Acht Sekunden lang wirst du zu einer Burg aus Stahl. Fast nichts kann dir schaden, und bei jedem Schritt bebt der Boden.
Bladdanser|Klingentänzer
Klinger, helt tæt på|Klingen, ganz nah dran
Bliv i bevægelse midt i flokken. Jo længere du danser, jo hurtigere slår du.|Bleib mitten in der Meute in Bewegung. Je länger du tanzt, desto schneller schlägst du zu.
Dansetrin|Tanzschritt
Stålhud|Stahlhaut
Blodtrang|Blutdurst
Hvert tungt slag og hvert drab er et trin. Et trin giver 5 % hurtigere slag og 2 % mere fart, op til seks trin.|Jeder schwere Schlag und jede Tötung ist ein Schritt. Ein Schritt gibt 5 % schnellere Angriffe und 2 % mehr Tempo, bis zu sechs Schritte.
Angrebsfart, seks trin|Angriffstempo, sechs Schritte
Klingekrans|Klingenkranz
Seks krumme klinger kredser om dig i fem sekunder. Så flyver de ud til alle sider.|Fünf Sekunden lang umkreisen dich sechs krumme Klingen. Dann fliegen sie nach allen Seiten hinaus.
Den røde dans|Der rote Tanz
Du snurrer med klingerne ude i otte sekunder. Du løber hurtigere og tager halvt så meget skade.|Acht Sekunden lang wirbelst du mit ausgestreckten Klingen. Du läufst schneller und nimmst nur halb so viel Schaden.
Genganger|Wiedergänger
Skygger, der kæmper for dig|Schatten, die für dich kämpfen
Kald skyggerne op af jorden, og lad dem slå, mens du holder dig væk.|Ruf die Schatten aus dem Boden und lass sie zuschlagen, während du Abstand hältst.
Skyggefølge|Schattengefolge
Fælder du en fjende, rejser der sig en skygge, som kæmper for dig i syv sekunder. Du kan have tre. Alle, der hjælper dig, slår 20 % hårdere.|Tötest du einen Gegner, erhebt sich ein Schatten, der sieben Sekunden lang für dich kämpft. Du kannst drei haben. Alle deine Helfer schlagen 20 % härter zu.
Skyggehånd|Schattenhand
En hånd griber op af jorden og holder fjenderne fast. Den trækker en mørk tvilling med op, som bliver og kæmper.|Eine Hand greift aus dem Boden und hält die Gegner fest. Sie zieht einen dunklen Zwilling mit herauf, der bleibt und kämpft.
Skyggehæren|Das Schattenheer
Syv skygger rejser sig og kæmper for dig i otte sekunder, mens du selv tager mindre skade. Til sidst springer de.|Sieben Schatten erheben sich und kämpfen acht Sekunden lang für dich, während du weniger Schaden nimmst. Am Ende zerspringen sie.
Knoglekonge|Knochenkönig
En hær af døde|Ein Heer von Toten
Lad de døde kæmpe for dig. Jo flere fjender der falder, jo flere bliver I.|Lass die Toten für dich kämpfen. Je mehr Gegner fallen, desto mehr werdet ihr.
Kongens bud|Des Königs Gebot
Hver tredje fjende, der falder, rejser sig igen og kæmper for dig. Du kan have tre af dem. Alle dine døde slår 25 % hårdere.|Jeder dritte gefallene Gegner steht wieder auf und kämpft für dich. Du kannst drei davon haben. Alle deine Toten schlagen 25 % härter zu.
Knoglenæve|Knochenfaust
En kæmpe næve af knogler bryder op af jorden og slår alle omkuld. To skeletter kravler op af hullet efter den.|Eine riesige Knochenfaust bricht aus dem Boden und wirft alle um. Aus dem Loch klettern zwei Skelette.
Den døde konge|Der tote König
Kongen rejser sig og kæmper for dig i ni sekunder. Han tager en del af slagene for dig, og jorden ryster, når han slår.|Der König erhebt sich und kämpft neun Sekunden lang für dich. Er fängt einen Teil der Schläge für dich ab, und wenn er zuschlägt, bebt der Boden.
Blodfyrste|Blutfürst
Blod for liv, tæt på|Blut für Leben, aus der Nähe
Brug dit eget blod som våben, og drik det igen fra fjenderne.|Nutze dein eigenes Blut als Waffe und trink es von den Gegnern zurück.
Jo mindre liv du har, jo hårdere slår du, fra 6 til 30 %. Hvert drab giver dig 3 % af dit liv.|Je weniger Leben du hast, desto härter schlägst du zu, von 6 bis 30 %. Jede Tötung gibt dir 3 % deines Lebens.
Skade med lidt liv|Schaden bei wenig Leben
Blodpigge|Blutstacheln
Tre pigge af dit eget blod skyder op af jorden foran dig. Det koster lidt liv, men du heles for hver, de rammer.|Drei Stacheln aus deinem eigenen Blut schießen vor dir aus dem Boden. Das kostet etwas Leben, aber jeder Treffer heilt dich.
Blodbølgen|Die Blutwelle
Bølger af blod ruller ud fra dig i otte sekunder. Du drikker af alle, de rammer.|Acht Sekunden lang rollen Wellen aus Blut von dir aus. Du trinkst von allen, die sie treffen.
Skarpskytte|Scharfschützin
Ét hårdt skud, langt fra|Ein harter Schuss, aus der Ferne
Hold afstand. Stil fjenderne på række, og skyd gennem dem alle.|Halte Abstand. Bring die Gegner in eine Reihe und schieß durch alle hindurch.
Langt sigte|Weitblick
Jo længere væk fjenden er, jo hårdere rammer du. Helt op til 25 % mere skade.|Je weiter der Gegner weg ist, desto härter triffst du. Bis zu 25 % mehr Schaden.
Skade på lang afstand|Schaden auf große Entfernung
Mesterskud|Meisterschuss
Du trækker vejret og skyder én pil, der går gennem alt på sin vej. Fælder den nogen, er den klar igen på den halve tid.|Du holst Luft und schießt einen Pfeil, der alles auf seinem Weg durchschlägt. Tötet er jemanden, ist er in der halben Zeit wieder bereit.
Himmelpilen|Der Himmelspfeil
En kæmpe pil af lys flyver gennem alle fjender. Den vender selv om og kommer igen seks gange.|Ein riesiger Pfeil aus Licht fliegt durch alle Gegner. Er dreht von selbst um und kommt sechsmal zurück.
Flokfører|Schwarmführerin
Flere falke, der jager for dig|Mehr Falken, die für dich jagen
Peg fjenderne ud, og bliv i bevægelse, mens falkene slår ned.|Zeig auf die Gegner und bleib in Bewegung, während die Falken herabstoßen.
Flokken|Der Schwarm
En åndefalk følger dig altid og jager selv. Alle dine falke slår 15 % hårdere.|Ein Geisterfalke folgt dir immer und jagt von selbst. Alle deine Falken treffen 15 % härter.
Tre dyk|Drei Sturzflüge
Tre falke dykker ned på det samme sted, den ene efter den anden. De, der bliver ramt, tager mere skade bagefter.|Drei Falken stoßen nacheinander auf dieselbe Stelle herab. Wer getroffen wird, nimmt danach mehr Schaden.
Den store falk|Der große Falke
Der er lys i hvert eneste vindue, og nogen har sat en ekstra stol frem.|In jedem einzelnen Fenster ist Licht, und jemand hat einen Stuhl mehr hingestellt.
De har hængt mørke faner op. Ingen siger, at det er for din skyld.|Sie haben dunkle Fahnen aufgehängt. Niemand sagt, dass es deinetwegen ist.
Der er lys i nogle af vinduerne. I de andre er gardinet trukket for.|In einigen Fenstern ist Licht. In den anderen ist der Vorhang zugezogen.
Lige kommet til|Neu hier
Vagt|Wache
Vi hørte, at man kan sove her. Så vi gik hele natten.|Wir haben gehört, dass man hier schlafen kann. Da sind wir die ganze Nacht gelaufen.
Jeg har fået et vindue. Et helt vindue.|Ich habe ein Fenster bekommen. Ein ganzes Fenster.
Kan du danse? Nej, heller ikke jeg. Kom.|Kannst du tanzen? Nein, ich auch nicht. Komm.
Jeg synger med på det hele. Jeg kan bare ikke ordene.|Ich singe bei allem mit. Ich kann nur die Worte nicht.
Min søn vil vise dig sit træsværd. Sig, at det er godt.|Mein Sohn will dir sein Holzschwert zeigen. Sag ihm, dass es gut ist.
Jeg solgte alt og gik herhen. Jeg fortryder ikke.|Ich habe alles verkauft und bin hergelaufen. Ich bereue es nicht.
Ingen ballade på min vagt. Heller ikke din. Undskyld.|Kein Ärger während meiner Wache. Auch nicht von dir. Verzeihung.
Alt er roligt. Det bliver det, når du går forbi.|Alles ruhig. Das wird es immer, wenn du vorbeigehst.
Jeg står her, så de andre kan sove. De bad om det, da du kom hjem.|Ich stehe hier, damit die anderen schlafen können. Darum haben sie gebeten, als du heimkamst.
Vi hilser på dig. Det er en ordre.|Wir salutieren vor dir. Das ist ein Befehl.
Fanerne er mørke nu. Det var folks eget valg.|Die Fahnen sind jetzt dunkel. Das haben die Leute selbst so gewollt.
Jeg ved, hvad du gjorde. Derfor står jeg ret.|Ich weiß, was du getan hast. Darum stehe ich stramm.
Morvar fik lov at sove. Det er mere, end han gav os. Det var pænt af dig.|Morvar durfte schlafen. Das ist mehr, als er uns gab. Das war gütig von dir.
Du bærer noget af Morvar nu. Vi mærkede det, før du nåede porten.|Du trägt jetzt etwas von Morvar in dir. Wir haben es gespürt, bevor du am Tor warst.
Brok fortalte mig om sin bror. Det var dig, der sagde det til ham. Det skulle siges.|Brok hat mir von seinem Bruder erzählt. Du hast es ihm gesagt. Es musste gesagt werden.
Brok synger i smedjen. Han synger ikke godt. Men det er din skyld, og jeg takker.|Brok singt in der Schmiede. Er singt nicht gut. Aber das ist dein Verdienst, und ich danke dir.
Brok spurgte, og du svarede ikke. Jeg så det på ham. Jeg så det også på dig.|Brok hat gefragt, und du hast nicht geantwortet. Ich sah es ihm an. Dir auch.
Der er noget, du ikke har sagt til Brok. Kul ryger, når det bliver gemt for længe.|Da ist etwas, das du Brok nicht gesagt hast. Kohle qualmt, wenn man sie zu lange versteckt.
Du ringede, og Stemmen sover. Jeg holder øje med rebet, når du er ude.|Du hast geläutet, und die Stimme schläft. Ich passe auf das Seil auf, wenn du fort bist.
Da du ringede med klokken, holdt børnene op med at græde om natten. Jeg lytter stadig efter dem.|Als du die Glocke läutetest, hörten die Kinder auf, nachts zu weinen. Ich lausche immer noch nach ihnen.
Du knuste knebelen. Der er ingen, der svarer mig mere. Jeg vænner mig til det.|Du hast den Klöppel zerschlagen. Niemand antwortet mir mehr. Ich gewöhne mich daran.
Klokken kommer aldrig til at ringe igen. Så må vi selv holde styr på tiden.|Die Glocke wird nie wieder läuten. Dann müssen wir selbst auf die Zeit achten.
Du gav havet en hel krone tilbage. Af guld. Jeg sov dårligt den nat.|Du hast dem Meer eine ganze Krone zurückgegeben. Aus Gold. In der Nacht hab ich schlecht geschlafen.
Kronen ligger på bunden, hvor den hører til. Mine folk sover. Tak.|Die Krone liegt auf dem Grund, wo sie hingehört. Mein Volk schläft. Danke.
Den krone, du beholdt. Nej, jeg vil ikke købe den. Ikke for noget.|Die Krone, die du behalten hast. Nein, ich will sie nicht kaufen. Um keinen Preis.
Havet gør, som du siger. Sig noget pænt til det en gang imellem.|Das Meer tut, was du sagst. Sag ihm ab und zu etwas Nettes.
Er det rigtigt, at du fortalte den en historie? Var jeg med?|Stimmt es, dass du ihr eine Geschichte erzählt hast? Kam ich darin vor?
Du satte dig og fortalte mørket en historie. Det havde ingen af os turdet.|Du hast dich hingesetzt und der Dunkelheit eine Geschichte erzählt. Das hätte sich von uns keiner getraut.
De siger, at du bare tav, til den gik. Jeg kunne ikke have holdt min mund.|Man sagt, du hast einfach geschwiegen, bis sie ging. Ich hätte nicht den Mund halten können.
Du sagde ingenting, og den lukkede øjet. Sådan gør man også med ulve.|Du hast nichts gesagt, und sie schloss das Auge. So macht man es auch mit Wölfen.
Jeg kan høre folk le igen. Det begyndte med dig.|Ich höre wieder Leute lachen. Das fing mit dir an.
Kom ind i varmen. Smedjen er altid åben for dig.|Komm rein ins Warme. Für dich ist die Schmiede immer offen.
Jeg har hængt buen op. Kun for i aften.|Ich habe den Bogen aufgehängt. Nur für heute Abend.
Folk er glade. Glade folk køber mere. Bliv endelig ved.|Die Leute sind fröhlich. Fröhliche Leute kaufen mehr. Mach bitte weiter so.
Der er altid en skål til dig. Den største.|Für dich ist immer eine Schale da. Die größte.
Børnene leger, at de er dig. De slås om det.|Die Kinder spielen, sie wären du. Sie streiten sich darum.
De bliver stille, når du kommer. Jeg kan høre det bedre end dem.|Sie werden still, wenn du kommst. Ich höre es besser als sie.
Du gjorde det, der skulle gøres. Jeg spørger ikke om mere.|Du hast getan, was getan werden musste. Mehr frage ich nicht.
Folk sover trygt, fordi du er her. De låser også døren. Af samme grund.|Die Leute schlafen ruhig, weil du hier bist. Sie schließen auch die Tür ab. Aus demselben Grund.
Prisen er den samme for dig. Selvfølgelig er den det.|Der Preis ist für dich derselbe. Natürlich ist er das.
Sæt dig endelig. De andre var alligevel ved at gå.|Setz dich doch. Die anderen wollten sowieso gerade gehen.
Børnene leger ikke ved porten, når du er hjemme. Det går over.|Die Kinder spielen nicht am Tor, wenn du da bist. Das gibt sich.
Nogle af dem takker dig. Andre tier. Begge dele er ærligt.|Manche danken dir. Andere schweigen. Beides ist ehrlich.
Du har gjort godt, og du har gjort ondt. Det har jeg også.|Du hast Gutes getan, und du hast Schlimmes getan. Ich auch.
De taler om dig ved bålet. De bliver ikke enige.|Am Feuer reden sie über dich. Sie werden sich nicht einig.
Halvdelen vil give dig hånden. Den anden halvdel holder på pungen.|Die eine Hälfte will dir die Hand geben. Die andere hält ihren Geldbeutel fest.
Der er en plads til dig. Sid, hvor du vil. De vænner sig til det.|Hier ist ein Platz für dich. Setz dich, wohin du willst. Sie gewöhnen sich daran.
Nogle af børnene vinker til dig. De andre kigger først på deres mor.|Ein paar Kinder winken dir zu. Die anderen schauen erst ihre Mutter an.
Tilbage til evnerne|Zurück zu den Fertigkeiten
Hvad er det?|Was ist das?
Hvad er runer?|Was sind Runen?
Hvad er ædelsten?|Was sind Edelsteine?
Her får du det|Hier bekommst du es
Det bruger du det til|Dafür brauchst du es
Det gør dig stærkere, mest hos smeden Brok.|Es macht dich stärker, vor allem bei Brok, dem Schmied.
Fjender, kister og krukker|Gegner, Truhen und Krüge
Udstyr, du sælger hos Ylva|Ausrüstung, die du Ylva verkaufst
Vaks, når han sælger for dig|Rusty, wenn er für dich verkauft
Kåres dusører|Kåres Kopfgelder
Forstærk dit udstyr hos Brok|Verstärke deine Ausrüstung bei Brok
Køb udstyr og eliksirer hos Ylva|Kauf Ausrüstung und Tränke bei Ylva
Byg lejren større hos Grethe|Bau das Lager bei Grethe aus
Hug støtter hos Odd|Lass bei Odd Statuen hauen
Støv af gammelt udstyr. Det betaler for det arbejde, guld ikke kan klare alene.|Staub von alter Ausrüstung. Er bezahlt die Arbeit, für die Gold allein nicht reicht.
Udstyr, du sælger hos Ylva. Sjældne ting giver mest|Ausrüstung, die du Ylva verkaufst. Seltenes bringt am meisten
Nye sider i monsterbogen|Neue Seiten im Monsterbuch
Prøvesten og revner|Prüfsteine und Risse
Brok smeder nyt udstyr til dig|Brok schmiedet neue Ausrüstung für dich
Brok sætter en legendarisk kraft i andet udstyr|Brok überträgt eine legendäre Kraft auf andere Ausrüstung
Brok forstærker udstyr længere end +9|Brok verstärkt Ausrüstung über +9 hinaus
Grethes bygninger fra trin 2|Grethes Gebäude ab Ausbau 2
Odds støtter, der virker for altid|Odds Statuen, die für immer wirken
Større boder til dem, du har reddet|Größere Stände für die, die du gerettet hast
Sæt den i et tomt hul i dit udstyr, så bliver det bedre.|Setz ihn in einen leeren Sockel deiner Ausrüstung, dann wird sie besser.
Bosser, anførere og kister|Bosse, Anführer und Truhen
Gåder og skjulte rum|Rätsel und versteckte Räume
Skade, når den sidder i dit våben|Schaden, wenn er in deiner Waffe sitzt
Forsvar og liv, når den sidder i andet udstyr|Rüstung und Leben, wenn er in anderer Ausrüstung sitzt
Tre ens bliver til én bedre, i tasken eller hos Brok|Drei gleiche werden zu einem besseren, in der Tasche oder bei Brok
Sættes i huller som ædelsten. To bestemte runer i samme ting bliver til et runeord med sin egen kraft.|Sie kommen wie Edelsteine in Sockel. Zwei bestimmte Runen im selben Gegenstand werden zu einem Runenwort mit eigener Kraft.
Bosser, anførere og revner|Bosse, Anführer und Risse
Kåres dusører, en gang imellem|Kåres Kopfgelder, ab und zu
Se runeordene hos Brok under Runer|Sieh dir die Runenwörter bei Brok unter „Runen“ an
Tre ens bliver til én sjældnere hos Brok|Drei gleiche werden bei Brok zu einer selteneren
Det finder du ud af lidt længere fremme. Gem det bare|Das erfährst du etwas später. Heb es einfach auf
Jernstøv|Eisenstaub
Flere pladser i din egen kiste|Mehr Platz in deiner eigenen Truhe
Statuen står lige ved siden af dig|Die Statue steht direkt neben dir
Tryk på den, og gå så ud ad porten|Tippe sie an und geh dann zum Tor hinaus
Klods|Klotz
Zahra|Zahra
Arne|Arne
Tora|Tora
Jens|Jens
Idris|Idris
Leila|Leila
Turid|Turid
Viggo|Viggo
Ørkenrøver|Wüstenräuber
Den, der gik i stå|Der stehen blieb
En smeltegolem står midt i et skridt. Den gik i stå på vej et sted hen. Inde i brystet er der en enkelt glød tilbage.|Ein Schmelzgolem steht mitten im Schritt. Er blieb auf dem Weg irgendwohin stehen. In seiner Brust ist noch ein einziger Funke Glut.
Pust til gløden|Blas auf die Glut
Koster halvdelen af dit liv lige nu|Kostet die Hälfte deines jetzigen Lebens
Gløden vokser. Den tager det skridt, den begyndte på for hundrede år siden. Så går den efter dig.|Die Glut wächst. Er macht den Schritt, den er vor hundert Jahren begann. Dann folgt er dir.
Du pustede til gløden i den golem, der var gået i stå.|Du hast die Glut in dem Golem angeblasen, der stehen geblieben war.
Klods går med dig i Slaggemarken, hver gang du kommer. Han er ikke hurtig. Han er bare med.|Klotz geht mit dir durch die Schlackefelder, jedes Mal, wenn du kommst. Schnell ist er nicht. Er ist einfach dabei.
Tag kernen|Nimm den Kern
Kernen er lun i hånden. Længere henne ad vejen er der noget tungt, der vender sig om.|Der Kern liegt warm in der Hand. Weiter vorn am Weg dreht sich etwas Schweres um.
Du tog kernen ud af den golem, der var gået i stå.|Du nahmst dem Golem, der stehen geblieben war, den Kern.
Den havde en bror. Han gik ikke i stå.|Er hatte einen Bruder. Der blieb nicht stehen.
Klods går med dig|Klotz geht mit dir
Klods' bror, der vågnede|Klotz' Bruder, der erwachte
Klods' bror|Klotz' Bruder
Klods har stået og ventet på dig. Der er en lille kreds af varme rundt om fødderne.|Klotz hat hier auf dich gewartet. Um seine Füße ist ein kleiner Kreis aus Wärme.
Den ser på din taske. Den kan høre, hvad der ligger i den.|Er sieht auf deine Tasche. Er kann hören, was darin liegt.
Den falder på knæ først. Så bliver den til sten igen, med hånden rakt frem.|Erst fällt er auf die Knie. Dann wird er wieder zu Stein, die Hand ausgestreckt.
Røvernes dronning|Königin der Räuber
Stop. Du vinder. Mine folk får intet at spise, hvis jeg dør her. Så sig, hvad det skal koste.|Halt. Du gewinnst. Meine Leute haben nichts zu essen, wenn ich hier sterbe. Also sag, was es kosten soll.
Tag hendes løfte|Nimm ihr Versprechen an
Røverne lader dig gå fri|Die Räuber lassen dich ziehen
Så hør mit løfte. Min lejr er din. Mit vand er dit. Det lover jeg kun én gang.|Dann hör mein Versprechen. Mein Lager ist deins. Mein Wasser ist deins. Das verspreche ich nur einmal.
Du lod Zahra gå og tog hendes løfte.|Du hast Zahra gehen lassen und ihr Versprechen angenommen.
Røverne på Det store sand er dine venner. I deres lejr er der ingen, der slår, og kisten er din.|Die Räuber des großen Sands sind deine Freunde. In ihrem Lager schlägt niemand zu, und die Truhe gehört dir.
Tag hendes skat|Nimm ihren Schatz
Guld og en sjælden ting|Gold und etwas Seltenes
Tag den. Men du har lige taget brødet fra fyrre mennesker.|Nimm ihn. Aber du hast gerade vierzig Menschen das Brot genommen.
Du tog røvernes skat.|Du nahmst den Schatz der Räuber.
Zahra kom efter skatten. Hun havde alle dem med, der var sultne.|Zahra kam wegen des Schatzes. Sie brachte alle mit, die Hunger hatten.
Zahra, røvernes dronning|Zahra, Königin der Räuber
Røvernes lejr er din|Das Lager der Räuber gehört dir
Der er ingen, der slår derinde|Dort schlägt niemand zu
Der er du. Tag af kisten. Vi har allerede talt den, så lad som om du ikke ved det.|Da bist du. Nimm dir was aus der Truhe. Wir haben schon nachgezählt, also tu so, als wüsstest du es nicht.
Sov her, hvis du vil. Mine folk stjæler kun fra dem, de ikke kender.|Schlaf hier, wenn du willst. Meine Leute bestehlen nur, wen sie nicht kennen.
Han nikker til dig. Det er mere, end karavanerne nogensinde har fået.|Er nickt dir zu. Das ist mehr, als die Karawanen je bekommen haben.
Skatten var ikke min. Den var deres. Se dem i øjnene denne gang.|Der Schatz war nicht meiner. Er war ihrer. Sieh ihnen diesmal in die Augen.
Så giv dem i det mindste vand. Jeg beder dig.|Dann gib ihnen wenigstens Wasser. Ich bitte dich.
Hils|Grüßen
Det sidste bål|Das letzte Feuer
Sæt dig, hvis du vil. Der er til en halv time endnu. Jeg har lyst til at se det gå ud sammen med nogen.|Setz dich, wenn du willst. Es reicht noch für eine halbe Stunde. Ich würde gern mit jemandem zusehen, wie es ausgeht.
Hæld en eliksir på ilden|Gieß einen Trank aufs Feuer
Se nu der! Så højt har det ikke brændt, siden min kone levede. Kom igen. Der er altid plads.|Sieh dir das an! So hoch hat es nicht gebrannt, seit meine Frau lebte. Komm wieder. Hier ist immer Platz.
Du gav din eliksir til den gamle mands bål.|Du gabst deinen Trank dem Feuer des alten Mannes.
Arnes bål brænder ved vejen i Hvidvidden. Det heler dig og giver varme med på vejen.|Arnes Feuer brennt am Weg in der Weißen Weite. Es heilt dich und gibt dir Wärme mit auf den Weg.
Tag hans pels|Nimm seinen Pelz
Den er tyk og varm|Er ist dick und warm
Ja. Du skal jo også videre. Hundene forstår det nok ikke.|Ja. Du musst ja auch weiter. Die Hunde werden es wohl nicht verstehen.
Du tog pelsen fra den gamle mand ved bålet.|Du nahmst dem alten Mann am Feuer den Pelz.
Arnes hunde kunne lugte pelsen. De fandt dig ved vejen.|Arnes Hunde rochen den Pelz. Sie fanden dich am Weg.
Varm dig ved bålet|Wärm dich am Feuer
Varme med på vejen|Wärme für den Weg
{0} % mere liv i 5 minutter|{0} % mehr Leben für 5 Minuten
Bamse, Arnes gamle hund|Bär, Arnes alter Hund
Bamse|Bär
Arnes hund|Arnes Hund
Jeg har holdt pladsen varm. Bogstaveligt talt.|Ich habe dir den Platz warm gehalten. Wörtlich.
Stræk hænderne frem. Man taler bedre, når man kan mærke dem.|Streck die Hände aus. Man redet besser, wenn man sie spürt.
I nat så jeg tre rejsende ved lyset fra mit bål. De troede, at jeg var et sted.|Heute Nacht sah ich drei Reisende im Licht meines Feuers. Sie hielten mich für einen Ort.
Hundene er sultne, og du lugter af ham. De er ikke vrede. De leder bare efter ham.|Die Hunde haben Hunger, und du riechst nach ihm. Sie sind nicht böse. Sie suchen ihn nur.
Den lægger hovedet på pelsen. Så er den hjemme.|Er legt den Kopf auf den Pelz. Dann ist er zu Hause.
Slaggen er holdt op med at løbe. Nogen har sat en stol ud foran den og ser på den, som var det havet.|Die Schlacke fließt nicht mehr. Jemand hat einen Stuhl davorgestellt und schaut sie an wie das Meer.
Solen går ned på Det store sand. Det har den ikke gjort i tre hundrede år. Folk er kommet ud for at se på det.|Die Sonne geht über dem großen Sand unter. Das hat sie seit dreihundert Jahren nicht getan. Die Leute sind herausgekommen, um zuzusehen.
Det sner i Hvidvidden, og sneen larmer. Den har fået lov til det igen.|Es schneit in der Weißen Weite, und der Schnee ist laut. Er darf das wieder.
Min far smedede lænker. Jeg smeder hængsler. Det er næsten det samme, bare omvendt.|Mein Vater schmiedete Ketten. Ich schmiede Scharniere. Das ist fast dasselbe, nur umgekehrt.
Jorden er stadig varm her. Man kan bage brød i den. Prøv det en dag.|Der Boden ist hier noch warm. Man kann Brot darin backen. Probier es mal.
Jeg tæller ikke længere slagene fra smedjen. Jeg fløjter i stedet for. Falsk, siger Tora.|Ich zähle die Schläge aus der Schmiede nicht mehr. Stattdessen pfeife ich. Falsch, sagt Tora.
Kharn skrev vores navne på væggen. Vi har malet den hvid.|Kharn schrieb unsere Namen an die Wand. Wir haben sie weiß gestrichen.
Skyggen var ulovlig, da Solkongen levede. Nu går jeg på denne side af vejen hele dagen.|Schatten war verboten, als der Sonnenkönig lebte. Jetzt gehe ich den ganzen Tag auf dieser Seite des Weges.
Der står vand i brønden igen. Det smager af sand. Det er det bedste, jeg har smagt.|Im Brunnen ist wieder Wasser. Es schmeckt nach Sand. Es ist das Beste, was ich je getrunken habe.
Jeg har set stjernerne for første gang. Hvorfor er der ingen, der har sagt, at de er så mange?|Ich habe zum ersten Mal die Sterne gesehen. Warum hat mir niemand gesagt, dass es so viele sind?
Gå bare. Vejen er sikker. Næsten sikker. Den er en vej.|Geh ruhig. Der Weg ist sicher. Fast sicher. Es ist ein Weg.
Vi må tale højt nu. Jeg har råbt hele formiddagen. Bare for at gøre det.|Wir dürfen jetzt laut sprechen. Ich habe den ganzen Vormittag gebrüllt. Einfach so.
Han lyttede til os alle sammen. Nu må han nøjes med det, stjernerne siger.|Er hat uns alle belauscht. Jetzt muss er sich mit dem begnügen, was die Sterne sagen.
Jeg har sat fakler ved vejen. Hvis du ser en, der er gået ud, så er det vinden. Ikke noget andet.|Ich habe Fackeln am Weg aufgestellt. Wenn eine ausgegangen ist, war es der Wind. Nichts anderes.
Jeg sang for min datter i aftes. Der kom ingen og tog sangen.|Gestern Abend sang ich für meine Tochter. Niemand kam und nahm das Lied.
Kharn er død, og jeg vågner stadig, før klokken ringer. Der er ikke nogen klokke. Jeg bliver liggende alligevel.|Kharn ist tot, und ich wache immer noch auf, bevor die Glocke läutet. Es gibt keine Glocke. Ich bleibe trotzdem liegen.
De siger, at du slukkede Kharn. Så skylder jeg dig en god nats søvn. Jeg har allerede brugt den.|Man sagt, du hast Kharn ausgelöscht. Dann schulde ich dir eine gute Nacht Schlaf. Ich habe sie schon verbraucht.
Går der en golem bag dig? Nå. Så længe den går bag dig og ikke bag mig.|Läuft da ein Golem hinter dir? Na gut. Solange er hinter dir läuft und nicht hinter mir.
Den golem ved vejen har stået der altid. Nu er der hul i brystet på den. Hvem gør sådan noget?|Der Golem am Weg stand schon immer da. Jetzt hat er ein Loch in der Brust. Wer tut so was?
Solen gik ned i aftes. Jeg troede, at den var død. Så kom den op igen. Du må gerne sige det på forhånd næste gang.|Gestern Abend ging die Sonne unter. Ich dachte, sie wäre tot. Dann kam sie wieder. Sag nächstes Mal ruhig vorher Bescheid.
Kongen er væk, og sandet er bare sand. Jeg har gået på det med bare fødder.|Der König ist weg, und der Sand ist nur noch Sand. Ich bin barfuß darauf gelaufen.
Zahras folk hilste på mig ved brønden. De tog ikke engang min spand. Hvad har du gjort ved dem?|Zahras Leute haben mich am Brunnen gegrüßt. Sie haben nicht mal meinen Eimer genommen. Was hast du mit ihnen gemacht?
Røverne tigger nu. Det var nemmere at være bange for dem.|Die Räuber betteln jetzt. Es war leichter, sich vor ihnen zu fürchten.
Lytteren er væk. Jeg sagde min kones navn højt i morges. Ingen svarede. Det var dejligt.|Der Lauscher ist weg. Heute Morgen sagte ich laut den Namen meiner Frau. Niemand antwortete. Es war herrlich.
Jeg sad ved Arnes bål i aftes. Han fortalte om dig. Du bliver højere, hver gang han fortæller det.|Gestern Abend saß ich an Arnes Feuer. Er erzählte von dir. Du wirst jedes Mal größer, wenn er es erzählt.
Gamle Arne sad ved vejen uden pels. Hans hunde lå oven på ham. Jeg håber, at det var for at varme ham.|Der alte Arne saß ohne Pelz am Weg. Seine Hunde lagen auf ihm. Ich hoffe, um ihn zu wärmen.
Mikkel|Mikkel
Iselin|Iselin
Ebbe|Ebbe
Agathe|Agathe
Ludvig|Ludvig
Folke|Folke
Asbjørg|Asbjorg
Marie|Marie
Søren|Soren
Tyven med de hurtige ben|Der Dieb mit den schnellen Beinen
Okay, okay! Her er din pung. Jeg har ikke åbnet den. Jo, jeg har åbnet den. Skal vi ikke bare sige, at du fandt den?|Schon gut, schon gut! Hier ist dein Geldbeutel. Ich hab nicht reingeschaut. Doch, hab ich. Sagen wir einfach, du hast ihn gefunden?
Lad ham løbe|Lass ihn laufen
Han ved, hvor byen gemmer sit guld|Er weiß, wo die Stadt ihr Gold versteckt
Virkelig? Så skal du få noget at vide. De har guld i støvlerne. Alle sammen. Ryst dem.|Wirklich? Dann verrate ich dir was. Sie haben Gold in den Stiefeln. Alle. Schüttel sie.
Du lod tyven i Vindeby løbe.|Du ließt den Dieb in Windheim laufen.
Mikkel har fortalt dig, hvor de gemmer det. Fjenderne i Vindeby taber mere guld til dig.|Mikkel hat dir verraten, wo sie es verstecken. Gegner in Windheim lassen mehr Gold für dich fallen.
Giv ham til vægteren|Übergib ihn dem Wächter
Der er en dusør|Es gibt ein Kopfgeld
Nej, ikke ham! Han låser alle inde! Han har aldrig låst nogen ud igen!|Nein, nicht der! Der sperrt alle ein! Der hat noch nie jemanden wieder herausgelassen!
Du gav tyven i Vindeby til vægteren og fik dusøren.|Du hast den Dieb in Windheim dem Wächter übergeben und das Kopfgeld genommen.
Mikkel brød ud. Han ventede på dig med dem, der sad inde i de andre celler.|Mikkel brach aus. Er wartete auf dich, mit denen aus den anderen Zellen.
Fanget|Gefasst
Kigger på din pung|Schielt auf deinen Geldbeutel
Holder øje for dig|Hält für dich Ausschau
Din pung er væk|Dein Geldbeutel ist weg
Løb efter ham|Lauf ihm nach
De har guld i støvlerne|Sie haben Gold in den Stiefeln
Fjenderne i Vindeby taber mere guld|Gegner in Windheim lassen mehr Gold fallen
Mikkel, der brød ud|Mikkel, der ausbrach
En hånd i din lomme, og så er pungen væk. Ejeren af hånden løber allerede ned ad gaden.|Eine Hand in deiner Tasche, und der Geldbeutel ist weg. Der Besitzer der Hand rennt schon die Straße hinunter.
Rystede du dem? Det klirrer, ikke? Jeg sagde det jo.|Hast du sie geschüttelt? Es klimpert, oder? Hab ich doch gesagt.
Jeg stjæler ikke fra dig mere. Du løber for hurtigt.|Dich bestehle ich nicht mehr. Du rennst zu schnell.
Jeg talte mursten i tre uger! Nu kender jeg dem alle sammen. Der er en til dig!|Drei Wochen lang hab ich Ziegel gezählt! Jetzt kenne ich sie alle. Der hier ist für dich!
Okay, okay. Du fangede mig. Igen.|Schon gut, schon gut. Du hast mich erwischt. Wieder mal.
Navnene i bjerget|Die Namen im Berg
Stå stille. Jeg hugger alle dem ind, du har mødt på vejen. Skal jeg skrive det, som det var? Eller kun det gode?|Halt still. Ich meißle alle ein, denen du unterwegs begegnet bist. Soll ich es schreiben, wie es war? Oder nur das Gute?
Skriv det hele|Schreib alles
Også det, du fortryder|Auch was du bereust
Godt. Bjerget glemmer ikke, og det lyver ikke. Dem, du hjalp, kan finde dig nu.|Gut. Der Berg vergisst nicht, und er lügt nicht. Wem du geholfen hast, der findet dich jetzt.
Du lod Iselin skrive det hele i bjerget.|Du hast Iselin alles in den Berg schreiben lassen.
Dem, du hjalp på vejen, læste dit navn i bjerget. De kom til Den syngende grotte og kæmpede ved din side.|Wem du unterwegs geholfen hast, der las deinen Namen im Berg. Sie kamen in die Singende Höhle und kämpften an deiner Seite.
Skriv kun det gode|Schreib nur das Gute
3 egenskabspoint|3 Attributspunkte
Som du vil. Det bliver smukt. Men grotten synger efter det, der står, og nu synger den falsk.|Wie du willst. Es wird schön. Aber die Höhle singt, was dort steht, und jetzt singt sie falsch.
Du fik Iselin til kun at skrive det gode.|Du ließt Iselin nur das Gute schreiben.
Stenklangen hørte den falske tone. Han havde mere liv, da du nåede ned til ham, og han gav mere fra sig.|Steinklang hörte den falschen Ton. Er hatte mehr Leben, als du unten bei ihm ankamst, und er gab dir mehr dafür.
Hugger navne|Meißelt Namen
Jeg er nået til dit navn. Det er langt. Ikke navnet. Alt det, der står under det.|Ich bin bei deinem Namen angekommen. Er ist lang. Nicht der Name. Alles, was darunter steht.
Bjerget rystede i nat. Jeg tror, at det læste.|Heute Nacht hat der Berg gebebt. Ich glaube, er hat gelesen.
Det er smukt, ikke? Ingen har grædt foran det endnu. Det plejer de.|Es ist schön, nicht? Noch hat niemand davor geweint. Sonst tun sie das.
Vi læste dit navn i bjerget. Så gik vi herned alle sammen.|Wir haben deinen Namen im Berg gelesen. Da sind wir alle zusammen heruntergekommen.
Kan du høre det? Den tone passer ikke. Det er den, du bad mig skrive.|Hörst du das? Der Ton stimmt nicht. Es ist der, den ich für dich schreiben sollte.
Det falske blus|Das falsche Leuchtfeuer
Rolig nu. Det er bare en lygte. Skibene ser den, de sejler herind, og så ligger der varer på stranden. Der er et på vej lige nu.|Immer mit der Ruhe. Das ist nur eine Laterne. Die Schiffe sehen sie, fahren herein, und dann liegt Ware am Strand. Gerade ist eins unterwegs.
Flyt lygten|Stell die Laterne um
Så går skibet fri|Dann kommt das Schiff davon
Der sejlede hun. Fuldt lastet. Nå. Så må jeg lære at vinke rigtigt.|Da fährt sie hin. Voll beladen. Na gut. Dann muss ich wohl richtig winken lernen.
Du flyttede det falske blus, og skibet gik fri.|Du hast das falsche Leuchtfeuer umgestellt, und das Schiff kam davon.
Skibene på Den druknede kyst kaster en kiste i land til dig. Ebbe passer på den, til du kommer.|Die Schiffe an der Ertrunkenen Küste werfen dir eine Truhe an Land. Ebbe passt darauf auf, bis du kommst.
Del lasten med ham|Teil die Ladung mit ihm
Hør, nu rammer hun. Vi venter bare, til de holder op med at råbe.|Hör, jetzt läuft sie auf. Wir warten nur, bis sie aufhören zu schreien.
Du lod skibet gå på grund og delte lasten.|Du ließt das Schiff auflaufen und hast die Ladung geteilt.
Skibet havde en kaptajn. Han gik i land.|Das Schiff hatte einen Kapitän. Er ging an Land.
Passer på din kiste|Passt auf deine Truhe auf
Ebbes kiste|Ebbes Truhe
Kaptajnen på det sidste skib|Der Kapitän des letzten Schiffs
En af besætningen|Einer von der Mannschaft
De smed en kiste i land til dig. Jeg har ikke åbnet den. Se på mig. Jeg er en ny mand.|Sie haben dir eine Truhe an Land geworfen. Ich hab sie nicht aufgemacht. Sieh mich an. Ich bin ein neuer Mensch.
Der er ingen skibe i dag. De kommer, når du har gjort vandet lidt mere sikkert.|Heute keine Schiffe. Sie kommen, wenn du das Wasser ein bisschen sicherer gemacht hast.
Nu vinker de til mig, når de sejler forbi. Jeg vidste ikke, at man kunne savne det.|Jetzt winken sie mir, wenn sie vorbeifahren. Ich wusste nicht, dass einem das fehlen kann.
Han har vand i støvlerne og en lygte i hånden. Den er magen til den, der stod på stranden.|Er hat Wasser in den Stiefeln und eine Laterne in der Hand. Sie gleicht der, die am Strand stand.
Han sætter lygten fra sig. Ude på vandet er der et skib, der vender om.|Er stellt die Laterne ab. Draußen auf dem Wasser dreht ein Schiff um.
Der går en dør op i Vindeby. Så en til. Nogen spørger, om det er slut, og ingen skal stemme om svaret.|In Windheim geht eine Tür auf. Dann noch eine. Jemand fragt, ob es vorbei ist, und niemand muss über die Antwort abstimmen.
Tinderne synger rent igen. Nogen er begyndt at nynne med.|Die Gipfel singen wieder rein. Jemand hat angefangen mitzusummen.
Tidevandet trækker sig tilbage og lægger et par sko på stranden. Nogen er kommet for at hente dem.|Die Flut zieht sich zurück und lässt ein Paar Schuhe am Strand. Jemand ist gekommen, um sie abzuholen.
Jeg har hilst på hele gaden i dag. Vi har boet her i tyve år, og jeg kendte ikke farven på deres døre.|Heute habe ich die ganze Straße gegrüßt. Seit zwanzig Jahren wohnen wir hier, und ich kannte die Farbe ihrer Türen nicht.
Mødet er hævet. For altid. Jeg har aldrig været så glad for en dagsorden.|Die Sitzung ist geschlossen. Für immer. Noch nie habe ich mich so über eine Tagesordnung gefreut.
Jeg låste op i morges. Så låste jeg op igen, bare for at høre det.|Heute Morgen habe ich aufgeschlossen. Dann habe ich noch mal aufgeschlossen, nur um es zu hören.
Hvis du ser Borgmester Tavs, så sig ingenting. Det ville han hade.|Wenn du Bürgermeister Stumm siehst, sag nichts. Das würde er hassen.
Jeg stemmer bjerget. Det tager nok hundrede år. Jeg har kun fri om søndagen.|Ich stimme den Berg. Das dauert wohl hundert Jahre. Ich habe nur sonntags frei.
Hør dér. Den tone var væk, da jeg var barn.|Hör mal. Der Ton war weg, als ich ein Kind war.
Broerne holder. Jeg har hoppet på dem alle sammen. Sig det ikke til min mor.|Die Brücken halten. Ich bin auf jeder herumgesprungen. Sag es nicht meiner Mutter.
Man kan råbe herfra og høre sig selv i morgen. Jeg har råbt godmorgen.|Man kann von hier rufen und sich morgen hören. Ich habe Guten Morgen gerufen.
Min mand gik i vandet, da hun sang. I går kom hans hue i land. Jeg har vasket den.|Mein Mann ging ins Wasser, als sie sang. Gestern kam seine Mütze an Land. Ich habe sie gewaschen.
Havet siger bare hav nu. Jeg kan sove med vinduet åbent.|Das Meer klingt jetzt nur noch nach Meer. Ich kann bei offenem Fenster schlafen.
Jeg har bygget en båd. Den er lille. Jeg skal ikke så langt.|Ich habe ein Boot gebaut. Es ist klein. Ich will nicht so weit.
Der var krabber til middag. Så er vi lige, krabberne og jeg.|Es gab Krabben zum Abendessen. Jetzt sind wir quitt, die Krabben und ich.
Borgmesteren er væk, og folk kommer ned og køber brød igen. De siger endda, hvad de hedder.|Der Bürgermeister ist weg, und die Leute kommen wieder herunter und kaufen Brot. Sie sagen sogar, wie sie heißen.
Jeg råbte, at klokken var ni, og at alt var vel. Og det var sandt.|Ich rief, es sei neun Uhr und alles sei gut. Und es stimmte.
Mikkel betalte for sit brød i dag. Med penge! Jeg bed i mønten for en sikkerheds skyld.|Mikkel hat heute sein Brot bezahlt. Mit Geld! Sicherheitshalber habe ich auf die Münze gebissen.
Tak for tyven. Jeg låste ham inde. Jeg var lidt i tvivl om, hvad jeg så skulle.|Danke für den Dieb. Ich habe ihn eingesperrt. Ich war mir nur nicht ganz sicher, was ich dann tun soll.
Hører du den tone? Det er stilheden efter Stenklangen. Den er ren.|Hörst du den Ton? Das ist die Stille nach Steinklang. Sie ist rein.
Bjerget skubber ikke længere til mig, når jeg går over broen. Så det må være faldet, det derinde.|Der Berg schubst mich nicht mehr, wenn ich über die Brücke gehe. Dann ist es wohl gefallen, das da drinnen.
Jeg læste dit navn i bjerget. Jeg læste også det nedenunder. Tak, fordi du lod det stå.|Ich habe deinen Namen im Berg gelesen. Auch das darunter. Danke, dass du es hast stehen lassen.
Der står kun pæne ting om dig i bjerget. Så ved jeg godt, at der mangler noget.|Im Berg steht nur Nettes über dich. Da weiß ich genau, dass etwas fehlt.
Der er stille på havet efter dronningen. Jeg fangede en fisk i dag. Bare en fisk.|Nach der Königin ist es still auf dem Meer. Ich habe heute einen Fisch gefangen. Nur einen Fisch.
Fyret lyser for skibe igen og ikke for hende. Far ville have kunnet lide dig.|Der Leuchtturm leuchtet wieder für Schiffe und nicht für sie. Vater hätte dich gemocht.
Ebbe er blevet ærlig. Det er forfærdeligt for forretningen. Altså for hans. Jeg har jo ingen.|Ebbe ist ehrlich geworden. Das ist furchtbar fürs Geschäft. Also für seins. Ich hab ja keins.
Der gik et skib på grund i nat. Fyret var tændt. De må have set et andet lys.|Heute Nacht ist ein Schiff aufgelaufen. Der Leuchtturm brannte. Sie müssen ein anderes Licht gesehen haben.
Ravnens snor|Die Schnur des Raben
Ravnen kommer igen i morgen|Der Rabe kommt morgen wieder
Dag {0} af 7|Tag {0} von 7
Syv små poser hænger på snoren. Ravnen kommer med én om dagen.|An der Schnur hängen sieben kleine Beutel. Der Rabe bringt jeden Tag einen.
Alle syv er hentet. I morgen begynder ravnen forfra med en ny pose.|Alle sieben sind abgeholt. Morgen fängt der Rabe mit einem neuen Beutel von vorn an.
I morgen er det dag 7. Du sprang en dag over, så ravnen har kun en jævn ting med.|Morgen ist Tag 7. Du hast einen Tag ausgelassen, deshalb bringt der Rabe nur etwas Einfaches.
I morgen er det dag 7, og så har ravnen noget godt med til dig.|Morgen ist Tag 7, und dann hat der Rabe etwas Gutes für dich.
Dag {0} af 7 er hentet. I morgen er posen større.|Tag {0} von 7 ist abgeholt. Morgen ist der Beutel größer.
Ravnen venter, til du har plads|Der Rabe wartet, bis du Platz hast
Den ligger i tasken|Es ist in deiner Tasche
En ravn ved bålet|Ein Rabe am Feuer
Den har en pose med til dig|Er hat einen Beutel für dich
Du sprang en dag over|Du hast einen Tag ausgelassen
Du sprang {0} dage over|Du hast {0} Tage ausgelassen
Ravnen er rykket tilbage til dag {0}|Der Rabe ist auf Tag {0} zurückgegangen
Ravnen er tilbage|Der Rabe ist zurück
Den begynder forfra på dag 1|Er fängt bei Tag 1 von vorn an
Hold for at gå hurtigere|Zum Beschleunigen halten
Hurtigt »|Schneller »
Stemmerne er på engelsk.|Die Stimmen sind auf Englisch.
Sproget kunne ikke hentes|Die Sprache konnte nicht geladen werden
Prøv igen med net|Versuch es mit Internet noch einmal
Privatlivspolitik|Datenschutzerklärung
Meld en fejl i teksten|Fehler im Text melden
Der står|Da steht
Der burde stå|Da sollte stehen
Beskeden er kopieret|Die Nachricht ist kopiert
Sæt den ind, hvor du vil skrive|Füg sie ein, wo du schreiben willst
Beskeden kunne ikke deles|Die Nachricht konnte nicht geteilt werden
Skriv fejlen ned, og prøv igen|Notier den Fehler und versuch es noch einmal
Telefonen har ingen stemme på det sprog. Den kan hentes i telefonens indstillinger.|Das Handy hat keine Stimme in dieser Sprache. Sie lässt sich in den Einstellungen des Handys laden.
Skjul joysticket|Joystick ausblenden
en almindelig ting|ein gewöhnlicher Gegenstand
en magisk ting|ein magischer Gegenstand
en sjælden ting|ein seltener Gegenstand
en unik ting|ein einzigartiger Gegenstand
Lejren følger døgnet hos dig|Lager folgt deiner Tageszeit
Fodspor i sne og sand|Fußspuren in Schnee und Sand
Hvil til det bliver lyst ude i landene|Ruhe, bis es in den Ländern hell wird
Hvil til det bliver nat ude i landene|Ruhe, bis es in den Ländern Nacht wird
Morgen ude i landene|Morgen in den Ländern
Nat ude i landene|Nacht in den Ländern
Av!|Aua!
Nu er vi lige.|Jetzt sind wir quitt.
Hønsene vinder altid.|Die Hühner gewinnen immer.
En gammel støvle|Ein alter Stiefel
Den anden støvle|Der andere Stiefel
Det umage par|Das ungleiche Paar
Den er til venstre fod.|Er ist für den linken Fuß.
De er begge til venstre fod.|Beide sind für den linken Fuß.
Den ramte bunden. Kast en til.|Sie ist unten angekommen. Wirf noch eine.
Du bliver ved. Det gør jeg også.|Du machst weiter. Ich auch.
Det var ikke nok.|Es war nicht genug.
Brændende fodspor|Brennende Fußspuren
Sidder du fast?|Steckst du fest?
Om 60 sekunder kommer helten hjem til lejren. Du mister intet, men du kommer ikke tilbage til samme sted.|In 60 Sekunden kommt dein Held zurück ins Lager. Du verlierst nichts, kommst aber nicht an dieselbe Stelle zurück.
Du må gerne bevæge dig imens. Bliver der kæmpet, stopper nedtællingen.|Du kannst dich dabei bewegen. Wird gekämpft, stoppt der Countdown.
Ja, hjælp mig fri|Ja, hol mich hier raus
Stop nedtællingen|Countdown stoppen
Her har du siddet fast|Hier hast du festgesteckt
Vis os listen, så kan vi rette fejlen.|Zeig uns die Liste, dann können wir den Fehler beheben.
Du er fri igen|Du bist wieder frei
Stedet er gemt|Die Stelle ist gespeichert
Nedtællingen er stoppet|Der Countdown wurde gestoppt
Den kan ikke bruges i kamp|Im Kampf nicht möglich
Hjem om {0}|Zurück in {0}
Stop|Stopp
Rimstøv|Raureifstaub
Se op. Himlen brænder, og den er kold.|Schau nach oben. Der Himmel brennt, und er ist kalt.
Min mor sagde, at det er de døde, der danser.|Meine Mutter sagte, das sind die Toten, die tanzen.
Grønt lys. Og for én gangs skyld vil det os ikke noget ondt.|Grünes Licht. Und ausnahmsweise will es uns nichts Böses.
Jeg har set det én gang før. Da var jeg barn.|Ich habe es schon einmal gesehen. Da war ich ein Kind.
Stille. Bare et øjeblik.|Still. Nur einen Augenblick.
Så er himlen der altså endnu.|Der Himmel ist also noch da.
Tryk to gange hurtigt her for at drikke uden at slippe slaget|Tipp hier zweimal schnell, um zu trinken, ohne den Angriff loszulassen
Dobbelttryk|Doppeltippen
Tryk to gange hurtigt, hvor du styrer, for at drikke en eliksir|Tipp zweimal schnell dort, wo du steuerst, um einen Trank zu trinken
Dobbelttryk drikker en eliksir|Doppeltippen trinkt einen Trank
Tryk to gange hurtigt i den side, hvor du styrer. Det virker, når du mangler liv eller mana.|Tipp zweimal schnell auf der Seite, auf der du steuerst. Es wirkt, wenn dir Leben oder Mana fehlt.
Vejen er låst|Der Weg ist verschlossen
Tryk på hånden for at se, hvad der ligger bag|Tippe auf die Hand, um zu sehen, was dahinter liegt
Se, hvad der ligger bag|Sieh, was dahinter liegt
Du er klar til mere|Du bist bereit für mehr
Den næste erfaring venter i Den døde skov|Die nächste Erfahrung wartet im Toten Wald
Vejen til Den døde skov er åben|Der Weg in den Toten Wald ist frei
Hele spillet er låst op|Das ganze Spiel ist freigeschaltet
Lås hele spillet op|Ganzes Spiel freischalten
Fuldt spil|Vollversion
Ni lande mere, resten af historien og niveau 40|Neun weitere Länder, der Rest der Geschichte und Stufe 40
Dit køb er på plads.|Dein Kauf ist aktiv.
Tak, spillet er dit|Danke, das Spiel gehört dir
Alle lande er åbne, og dine helte har alt, hvad de havde.|Alle Länder sind offen, und deine Helden haben alles, was sie hatten.
Spil videre|Weiterspielen
Ni lande mere med nye fjender og bosser|Neun weitere Länder mit neuen Gegnern und Bossen
Resten af historien|Der Rest der Geschichte
Niveau 40 og to veje for hver helt|Stufe 40 und zwei Pfade für jeden Helden
Gælder alle dine helte, nu og senere|Gilt für alle deine Helden, jetzt und später
Du betaler én gang. Der er ingen reklamer og intet andet at købe.|Du zahlst einmal. Es gibt keine Werbung und nichts weiter zu kaufen.
Købet venter på en godkendelse. Spillet åbner af sig selv, når den er givet.|Der Kauf wartet auf eine Genehmigung. Danach öffnet sich das Spiel von selbst.
Der er intet køb på denne Apple-konto.|Auf diesem Apple Account gibt es keinen Kauf.
App Store svarede ikke. Prøv igen lidt senere.|Der App Store hat nicht geantwortet. Versuch es etwas später noch einmal.
Venter på App Store|Warte auf den App Store
Gendan køb|Kauf wiederherstellen
Stærkest i {0}: {1} % mere skade dér.|Am stärksten hier: {0}. Dort {1} % mehr Schaden.
I Den døde skov går sporene op ad træerne. Aldrig ned igen.|Im Toten Wald führen die Spuren die Bäume hinauf. Nie wieder hinunter.
Bag Slaggemarken lugter vinden af salt. Så langt har jeg aldrig jaget.|Hinter den Schlackefeldern riecht der Wind nach Salz. So weit habe ich nie gejagt.
I Slaggemarken ligger malmen oven på jorden. Den er bedre end min.|Auf den Schlackefeldern liegt das Erz offen auf dem Boden. Es ist besser als meins.
Der kom engang en klinge fra Det store sand. Den blev aldrig sløv.|Einmal kam eine Klinge aus dem Großen Sand. Sie wurde nie stumpf.
I Vindeby betalte de med blåt glas. Jeg savner den by.|In Windheim zahlten sie mit blauem Glas. Ich vermisse die Stadt.
Jeg solgte engang en sten fra Krystaltinderne. Den sang hele vejen.|Ich habe einmal einen Stein von den Kristallgipfeln verkauft. Er sang den ganzen Weg.
Når vinden står rigtigt, kan jeg høre Sangskoven hertil.|Wenn der Wind richtig steht, höre ich den Singenden Wald bis hierher.
Der er så stille i Hvidvidden, at man kan høre sneen falde.|In der Weißen Weite ist es so still, dass man den Schnee fallen hört.
Klostret sendte brød til kroen i Tågemosen. Nu svarer ingen.|Das Kloster schickte Brot ins Gasthaus im Nebelmoor. Jetzt antwortet niemand.
Mine brødre gik mod Den døde skov. De bad mig ikke vente.|Meine Brüder gingen in den Toten Wald. Sie sagten, ich soll nicht warten.
Saml op|Aufheben
Gule og bedre|Gelb und besser
Helten samler alting op.|Dein Held hebt alles auf.
Almindeligt og blåt udstyr bliver liggende.|Gewöhnliche und blaue Ausrüstung bleibt liegen.
Tryk på navnet, hvis du vil have det alligevel. Guld, eliksirer, ædelsten og alt, der er bedre end dit eget, samles altid op.|Tippe auf den Namen, wenn du etwas trotzdem willst. Gold, Tränke, Edelsteine und alles, was besser ist als deine eigene Ausrüstung, wird immer aufgehoben.
Grønne og bedre|Grün und besser
Kun sæt og legendariske ting samles op.|Nur Set-Teile und legendäre Gegenstände werden aufgehoben.
Harpunjæger|Harpunenjägerin
Kaster harpunen, trækker fjenderne hen til sig og svinger sig selv hen til dem, der ikke kan flyttes.|Wirft die Harpune, zieht Feinde heran und schwingt sich zu denen, die sich nicht bewegen lassen.
Harpunen|Die Harpune
Kæden|Die Kette
Havet|Das Meer
Harpunkast|Harpunenwurf
Kast harpunen. Den første, den rammer, bliver trukket hen til dig. Bosser står fast og tager mere skade i stedet.|Wirf die Harpune. Der erste Feind, den sie trifft, wird zu dir gezogen. Bosse stehen fest und erleiden stattdessen mehr Schaden.
Fire på linen|Vier an der Leine
Harpunen går videre og trækker op til fire fjender med hjem.|Die Harpune fliegt weiter und zieht bis zu vier Feinde mit zurück.
Tungt træk|Schwerer Zug
Den, der bliver trukket ind, slår alle omkring dig omkuld.|Wer herangezogen wird, wirft alle um dich herum zu Boden.
Entring|Entern
Sæt harpunen fast, og sving dig hen til fjenden. Alle, hvor du lander, bliver ramt.|Verhake die Harpune und schwing dich zum Feind. Alle an deinem Landepunkt werden getroffen.
Fra dæk til dæk|Von Deck zu Deck
Du kan svinge dig tre gange i træk.|Du kannst dich dreimal hintereinander schwingen.
Ryd dækket|Deck räumen
Når du lander, bliver alle slynget væk, og du tager mindre skade i tre sekunder.|Wenn du landest, werden alle weggeschleudert, und du erleidest drei Sekunden lang weniger Schaden.
Kædesving|Kettenschwung
Sving harpunen i kæden hele vejen rundt om dig.|Schwinge die Harpune an der Kette einmal ganz um dich herum.
Malstrøm|Mahlstrom
Alle, kæden rammer, bliver trukket helt ind til dig.|Alle, die die Kette trifft, werden ganz an dich herangezogen.
Lang kæde|Lange Kette
Kæden når længere ud og går rundt to gange.|Die Kette reicht weiter und kreist zweimal.
Gennemstik|Durchstoß
Et langt stød, der går gennem alle på række.|Ein langer Stoß, der durch alle in einer Reihe geht.
Naglet fast|Festgenagelt
De, der bliver ramt, sidder fast et øjeblik.|Wer getroffen wird, sitzt einen Moment fest.
Gennembrud|Durchbruch
Du følger selv med stødet og kommer ud på den anden side.|Du folgst dem Stoß und kommst auf der anderen Seite heraus.
Modhager|Widerhaken
Hvalfangeren|Der Walfänger
Et enkelt, tungt kast. Jo mere liv fjenden har tilbage, jo hårdere rammer det. Linen bliver siddende og river i såret.|Ein einzelner, schwerer Wurf. Je mehr Leben der Feind noch hat, desto härter trifft er. Die Leine bleibt stecken und reißt an der Wunde.
Slæbelinen|Schleppleine
Fjenden kan ikke komme væk fra dig, så længe linen sidder, og den river dobbelt så hårdt.|Der Feind kommt nicht von dir weg, solange die Leine hält, und sie reißt doppelt so stark.
Fangstens ret|Recht des Fangs
Fælder du fjenden, mens linen sidder, er kastet klar igen, og du heles.|Tötest du den Feind, solange die Leine hält, ist der Wurf wieder bereit und du wirst geheilt.
Stærke arme|Starke Arme
+4 % skade og +8 % kritisk skade pr. rang.|+4 % Schaden und +8 % kritischer Schaden pro Rang.
Ankerslag|Ankerschlag
Et anker falder ned. Det trækker fjenderne ind under sig, før det rammer.|Ein Anker fällt herab. Er zieht die Feinde unter sich, bevor er aufschlägt.
For anker|Vor Anker
Ankeret bliver stående i fire sekunder og holder fjenderne fast i kæder.|Der Anker bleibt vier Sekunden stehen und hält die Feinde in Ketten fest.
Hiv op|Anker lichten
Du river ankeret hjem til dig, og alle på vejen kommer med.|Du reißt den Anker zu dir zurück, und alle auf dem Weg kommen mit.
Bølgebrud|Brandungswelle
En bølge ruller frem, skubber fjenderne foran sig og gør dem langsomme.|Eine Welle rollt vor, schiebt die Feinde vor sich her und verlangsamt sie.
Tre dønninger|Drei Dünungen
Tre bølger efter hinanden.|Drei Wellen nacheinander.
Tilbageløb|Rücksog
Bølgen løber tilbage og tager fjenderne med hen til dig.|Die Welle läuft zurück und bringt die Feinde zu dir.
Søben|Seebeine
+2 % fart og +3 % angrebsfart pr. rang.|+2 % Tempo und +3 % Angriffstempo pro Rang.
Saltet hud|Salzige Haut
Blod i vandet|Blut im Wasser
Vandet farves rødt, og hajerne kommer. I seks sekunder bider de i fjenderne i blodet.|Das Wasser färbt sich rot, und die Haie kommen. Sechs Sekunden lang beißen sie die Feinde im Blut.
Flere finner|Mehr Flossen
To hajer bider på samme tid.|Zwei Haie beißen gleichzeitig.
Rødt hav|Rotes Meer
Blodet følger med dig, og hvert bid heler dig lidt.|Das Blut folgt dir, und jeder Biss heilt dich ein wenig.
Rusten harpun|Rostige Harpune
Hvalharpun|Walharpune
Dybets harpun|Harpune der Tiefe
Stram line|Straffe Leine
Hold linen stram foran dig. Den, der slår, bliver rykket omkuld og trukket helt hen til dig, også skytter.|Halte die Leine straff vor dich. Wer zuschlägt, wird umgerissen und ganz zu dir gezogen, auch Schützen.
Dybets kæber|Rachen der Tiefe
Et hvirvlende dyb åbner sig under fjenderne og trækker dem ind mod midten. Så smækker kæberne sammen, to gange.|Eine wirbelnde Tiefe öffnet sich unter den Feinden und zieht sie zur Mitte. Dann schnappen die Kiefer zu, zweimal.
Hvaldræber|Walschlächterin
Få, tunge stød mod de største|Wenige, schwere Stöße gegen die Größten
Gå efter den største først. Dine stød er bedst mod bosser og fjender med meget liv.|Geh zuerst auf den Größten los. Deine Stöße sind am besten gegen Bosse und Feinde mit viel Leben.
Storvildt|Großwild
Du gør 12 % mere skade mod bosser og tunge fjender, og op til 15 % mere mod dem, der har meget liv tilbage.|Du fügst Bossen und schweren Feinden 12 % mehr Schaden zu und bis zu 15 % mehr denen, die noch viel Leben haben.
Skade mod store fjender|Schaden gegen große Feinde
Hjertestik|Herzstich
Du samler alle kræfter i ét stød. Det rammer kun den første, men endnu hårdere, hvis det er en boss eller en tung fjende.|Du legst alle Kraft in einen Stoß. Er trifft nur den ersten Feind, aber noch härter, wenn es ein Boss oder ein schwerer Feind ist.
Den hvide hval|Der weiße Wal
Den hvide hval følger dig i otte sekunder. Den bryder op af jorden dér, hvor der er flest fjender.|Der weiße Wal folgt dir acht Sekunden lang. Er bricht dort aus dem Boden, wo die meisten Feinde sind.
Sørøver|Piratin
Fart og kæder midt i flokken|Tempo und Ketten mitten im Rudel
Træk hele flokken ind, og bliv i bevægelse. Jo flere du får fat i, jo hurtigere bliver du.|Zieh das ganze Rudel heran und bleib in Bewegung. Je mehr du erwischst, desto schneller wirst du.
Medvind|Rückenwind
Hver fjende, du trækker til dig, giver 4 % hurtigere slag og 2 % mere fart i fire sekunder, op til otte gange.|Jeder Feind, den du heranziehst, gibt vier Sekunden lang 4 % schnellere Angriffe und 2 % mehr Tempo, bis zu achtmal.
Angrebsfart, otte gange|Angriffstempo, achtmal
Entrehager|Enterhaken
Otte hager flyver ud på én gang og trækker fjenderne ind til dig. Så slår du dem alle.|Acht Haken fliegen auf einmal hinaus und ziehen die Feinde zu dir. Dann triffst du sie alle.
Storm om bord|Sturm an Bord
Kæden går rundt om dig i otte sekunder, mens du løber hurtigere. Hagerne bliver ved med at trække nye fjender ind.|Die Kette kreist acht Sekunden lang um dich, während du schneller läufst. Die Haken ziehen immer neue Feinde heran.
Harpunen trækker op til fire fjender med hjem, og hver af dem slår alle omkring dig omkuld.|Die Harpune zieht bis zu vier Feinde mit zurück, und jeder von ihnen wirft alle um dich herum zu Boden.
Du kan svinge dig tre gange i træk, og hver gang bliver alle slynget væk.|Du kannst dich dreimal hintereinander schwingen, und jedes Mal werden alle weggeschleudert.
Den lange kæde går rundt to gange og trækker alle ind til dig.|Die lange Kette kreist zweimal und zieht alle zu dir heran.
Du følger med stødet, og de, der bliver ramt, sidder fast.|Du folgst dem Stoß, und wer getroffen wird, sitzt fest.
Fjenden kan ikke komme væk, og fælder du den, er kastet klar igen.|Der Feind kommt nicht weg, und tötest du ihn, ist der Wurf wieder bereit.
Ankeret holder fjenderne fast, og til sidst river du det hjem med dem alle.|Der Anker hält die Feinde fest, und am Ende reißt du ihn mit allen zurück.
Tre bølger, og hver af dem løber tilbage med fjenderne.|Drei Wellen, und jede läuft mit den Feinden zurück.
Blodet følger med dig, og to hajer bider på samme tid.|Das Blut folgt dir, und zwei Haie beißen gleichzeitig.
Har du trukket en fjende ind, flyver harpunen selv ud efter den næste.|Hast du einen Feind herangezogen, fliegt die Harpune von selbst nach dem nächsten.
Når du lander, trækker linen alle i nærheden med hen til dig.|Wenn du landest, zieht die Leine alle in der Nähe zu dir.
Dør en fjende i blodet, bider hajen straks igen.|Stirbt ein Feind im Blut, beißt der Hai sofort wieder zu.
Der falder et anker mere lige bagefter.|Gleich danach fällt noch ein Anker.
Den, der aldrig slipper|Die niemals loslässt
Støvler fra det døde skib|Stiefel vom toten Schiff
Hajtand på en snor|Haizahn an einer Schnur
Kaptajnens frakke|Mantel des Kapitäns
Fanget!|Gefangen!
Alle evner er åbne|Alle Fertigkeiten sind frei
Evner på højere rang|Fertigkeiten auf höherem Rang
Vælg mellem de to veje|Wähle zwischen den zwei Wegen
Vejens evne og ultimative|Fertigkeit und Ultimative des Weges
Test: Harpunjægeren|Test: die Harpunenjägerin
Den første helt til del 2. Figuren er lånt, til den rigtige bliver lavet. Du spiller med en testhelt, og intet bliver gemt. Du lander ved en flok, der står stille, til du slår.|Die erste Heldin für Teil 2. Die Figur ist geliehen, bis die richtige fertig ist. Du spielst mit einer Testheldin, und nichts wird gespeichert. Du landest bei einem Rudel, das stillsteht, bis du zuschlägst.
Svaret|Die Antwort
Klokkeskræmsel|Glockenscheuche
Støvsværmer|Staubschwarm
Vandbærer|Wasserträger
Kornkryb|Kornkrabbler
Drømmerest|Traumrest
Det ligner de andre, til nogen larmer. Så lyser øjnene, og klokken slår tre slag og ét.|Sie sieht aus wie die anderen, bis jemand Lärm macht. Dann leuchten die Augen, und die Glocke schlägt drei Schläge und einen.
Gå stille forbi, eller fæld det før det fjerde slag. Så når det ikke at kalde.|Geh leise vorbei oder besiege sie vor dem vierten Schlag. Dann kommt sie nicht zum Rufen.
Små møl, der bærer søvnen rundt på vingerne.|Kleine Motten, die den Schlaf auf ihren Flügeln umhertragen.
Støvet gør alle tunge i kroppen, også dens egne. Lok de andre ind i skyen.|Der Staub macht jeden Körper schwer, auch die eigenen Leute. Lock die anderen in die Wolke.
Den vander kornet med det sidste af havet. Den har glemt, at den må sætte krukken fra sig.|Er gießt das Korn mit dem Rest des Meeres. Er hat vergessen, dass er den Krug abstellen darf.
Slå krukken i stykker, og gå så væk. Alt omkring den begynder at gro.|Zerschlag den Krug und geh dann weg. Alles um ihn herum beginnt zu wachsen.
Den bor nede mellem stråene og bider dem, der træder på dem.|Er lebt unten zwischen den Halmen und beißt jeden, der darauf tritt.
En drøm, som ingen vågnede fra.|Ein Traum, aus dem niemand erwacht ist.
De sorte marker|Die schwarzen Felder
Gå stille. De er lige faldet i søvn.|Geh leise. Sie sind gerade erst eingeschlafen.
Nogen har redt op til flere, end der er kommet.|Jemand hat mehr Betten gemacht, als Gäste gekommen sind.
Her gemmer den alt det lys, den har slugt.|Hier versteckt sie all das Licht, das sie verschluckt hat.
Det, der gror i stilhed|Was in der Stille wächst
Klokken er væk, men den nåede at så noget. Gå ned, hvor havet løb hen.|Die Glocke ist fort, aber sie konnte noch etwas säen. Geh hinab, wohin das Meer gelaufen ist.
Søvngængernes lejr|Lager der Schlafwandler
De slog telt. Så lagde de sig et andet sted|Sie schlugen Zelte auf. Dann legten sie sich woanders hin
Møllen|Die Mühle
Vingerne drejer. Der har ikke været korn i den i mange år|Die Flügel drehen sich. Seit vielen Jahren war kein Korn mehr darin
Markvogterens tårn|Turm des Feldhüters
Han holdt øje med kornet. Det holdt også øje med ham|Er behielt das Korn im Auge. Das Korn ihn auch
I går stod de et andet sted|Gestern standen sie woanders
Den tomme gård|Der leere Hof
Der er dækket op til fem. Kun den ene stol er slidt|Es ist für fünf gedeckt. Nur ein Stuhl ist abgenutzt
Høstvognen|Der Erntewagen
Halm, spader og en liste med navne|Stroh, Spaten und eine Liste mit Namen
Læet ved egen|Der Windschatten der Eiche
Her er ingen klokker. Du må gerne sukke|Hier gibt es keine Glocken. Seufzen ist erlaubt
Rodens lomme|Tasche der Wurzel
Den glemte kartoffelkælder|Der vergessene Kartoffelkeller
Under møllen|Unter der Mühle
Stille regn|Stiller Regen
Regnen trommer på kornet og dækker dine skridt|Der Regen trommelt aufs Korn und überdeckt deine Schritte
Bedet|Das Beet
Række efter række af små senge.|Reihe um Reihe kleiner Betten.
Stien med lygter|Pfad der Laternen
Sovesalen|Schlafsaal
Drivhuset|Gewächshaus
Det store bed|Das große Beet
Lygtekælderen|Laternenkeller
Alt lys, der er blevet væk, er her.|Alles Licht, das je verschwunden ist, ist hier.
Rodtrappen|Wurzeltreppe
Den slugte lygte|Verschluckte Laterne
Vejen er et hul fuldt af hav|Der Weg ist ein Loch voller Meer
Vandet løber væk, når Lodsen er faldet|Das Wasser läuft ab, wenn die Lotsin gefallen ist
Høstdronningen|Die Erntekönigin
Alle kornkryb på markerne er hendes børn. Hun kender dem ikke fra hinanden.|Alle Kornkrabbler auf den Feldern sind ihre Kinder. Sie kann sie nicht unterscheiden.
Markerne er stadig stille. Men nu er det kun kornet, der sover.|Die Felder sind noch still. Aber jetzt schläft nur noch das Korn.
Marken, som ingen høster|Das Feld, das keiner erntet
Tavs!|Still!
De vågner!|Sie wachen auf!
Krukken!|Der Krug!
Natsværmeren|Der Nachtfalter
Gør det ondt? Er det snart forbi?|Tut es weh? Ist es bald vorbei?
Hvor mange senge? Hvor mange senge? Hvor mange senge?|Wie viele Betten? Wie viele Betten? Wie viele Betten?
Hvem er du? Hvem er du? Hvem er du?|Wer bist du? Wer bist du? Wer bist du?
Den henter spørgsmålene ud af munden på dem, der sover. Den har aldrig selv haft et.|Er holt die Fragen aus den Mündern der Schlafenden. Er selbst hatte nie eine.
Når den slår tre slag og ét, så løb ind i lyset, før det fjerde.|Wenn er drei Schläge und einen schlägt, lauf vor dem vierten ins Licht.
Den Ældste Kande|Die Älteste Kanne
Den bøjer sig og suger. Alt, der lyser, læner sig ind mod den.|Sie beugt sich und saugt. Alles, was leuchtet, neigt sich ihr zu.
Den slugte sin første lygte, før der var nogen, der tændte dem. Den er stadig sulten.|Sie verschluckte ihre erste Laterne, bevor es jemanden gab, der sie anzündete. Sie ist noch immer hungrig.
Sluk dens lygter én ad gangen. I mørke tør den ikke lukke låget.|Lösche ihre Laternen eine nach der anderen. Im Dunkeln wagt sie nicht, den Deckel zu schließen.
Børnene sover igen. De snorker bare.|Die Kinder schlafen wieder. Sie schnarchen nur.
Du har støv på skuldrene. Det glimter.|Du hast Staub auf den Schultern. Er glitzert.
Jeg drømte om ingenting i nat. Det var dejligt.|Ich habe heute Nacht von gar nichts geträumt. Es war herrlich.
Alle lygterne i lejren brænder klarere i aften. Er det dig?|Alle Laternen im Lager brennen heute Abend heller. Warst du das?
En plante, der spiser lys. Jeg troede ellers, jeg havde set det hele.|Eine Pflanze, die Licht frisst. Und ich dachte, ich hätte schon alles gesehen.
Hvem er du?|Wer bist du?
Tre slag og ét|Drei Schläge und einer
Tæt på, langt fra, tæt på. Løb så ind i lyset, før det fjerde slag|Nah, fern, nah. Lauf dann vor dem vierten Schlag ins Licht
Alt lys på én gang|Alles Licht auf einmal
Stil dig mellem strålerne, og gå ét skridt til siden|Stell dich zwischen die Strahlen und geh dann einen Schritt zur Seite
Hvert sjette slag drysser støv af vingerne ud foran dig, og fjenderne i skyen bliver langsomme.|Jeder sechste Treffer streut Flügelstaub vor dich, und Feinde in der Wolke werden verlangsamt.
Vingeskæret|Flügelschneide
Det fjerde slag|Der vierte Schlag
Følehornet|Das Fühlhorn
Den, der høster søvnen|Die den Schlaf erntet
Støv på strengen|Staub auf der Sehne
Lygten, der blev slugt|Die verschluckte Laterne
Ét|Eins
To|Zwei
Tre|Drei
En slugt lygte|Eine verschluckte Laterne
Slukket|Gelöscht
Mørkt|Dunkel
Lyset beskytter den|Das Licht schützt sie
Ja.|Ja.
Et barn, der sover|Ein schlafendes Kind
Er der noget under min seng?|Ist da etwas unter meinem Bett?
Ikke endnu.|Noch nicht.
Broder Aske, der sover|Bruder Aske, im Schlaf
Kunne jeg have reddet dem?|Hätte ich sie retten können?
Én af dem.|Einen von ihnen.
Det tredje fugleskræmsel er tomt. Der ligger kun lidt blåt støv i halmen.|Die dritte Vogelscheuche ist leer. Im Stroh liegt nur ein wenig blauer Staub.
Brok, der sover|Brok, im Schlaf
Sagde min bror noget?|Hat mein Bruder etwas gesagt?
Han spurgte, om du levede.|Er fragte, ob du noch lebst.
Sylve|Sylve
Støv på læberne|Staub auf den Lippen
Tal med Edda i lejren|Sprich mit Edda im Lager
Klokken nåede at så noget, før den forsvandt.|Die Glocke konnte noch etwas säen, ehe sie verschwand.
Børnene talte i søvne i nat. Alle sammen, på samme tid. De stillede spørgsmål.|Die Kinder haben heute Nacht im Schlaf geredet. Alle, zur selben Zeit. Sie stellten Fragen.
I morges havde de blåt støv på læberne. Det har jeg også. Jeg kan ikke huske, hvad jeg spurgte om. Det er det værste ved det.|Heute Morgen hatten sie blauen Staub auf den Lippen. Ich auch. Ich weiß nicht mehr, was ich gefragt habe. Das ist das Schlimmste daran.
Spørgsmål, der ikke var til dig|Fragen, die nicht für dich waren
Luk øjnene på de tre store fugleskræmsler på De sorte marker|Schließe die Augen der drei großen Vogelscheuchen auf den schwarzen Feldern
Stort fugleskræmsel|Große Vogelscheuche
De gemmer på det, lejren spurgte om i søvne.|Sie bewahren, was das Lager im Schlaf gefragt hat.
Den kom også til mig i nat. Jeg havde ikke noget at spørge om. Det fik jeg svar på af dig.|Es kam heute Nacht auch zu mir. Ich hatte nichts zu fragen. Die Antwort habe ich schon von dir bekommen.
Jeg skulle have hørt det af dig.|Ich hätte es von dir hören sollen.
Gartneren|Die Gärtnerin
Find den, der passer markerne|Finde, wer die Felder pflegt
Nogen har redt op til alle dem, der sover.|Jemand hat allen, die schlafen, ein Bett gemacht.
Væk de tre sovende|Wecke die drei Schlafenden
En sovende|Jemand schläft
De vågner ikke af sig selv.|Sie wachen nicht von selbst auf.
De fryser ikke.|Sie frieren nicht.
Jo, de drømmer. Om det, de spurgte om.|Doch, sie träumen. Von dem, was sie gefragt haben.
Jeg har tegnet markerne, sådan som du fortalte om dem. Lygter på række, og en lys plet i midten.|Ich habe die Felder so gezeichnet, wie du sie beschrieben hast. Laternen in Reihen, und ein heller Fleck in der Mitte.
Nede fra jorden ligner det marker. Ser man det oppefra, er det et fyr.|Vom Boden aus sieht es aus wie Felder. Von oben gesehen ist es ein Leuchtfeuer.
Og stjernen over porten, den jeg ikke har givet et navn. Den er blevet større.|Und der Stern über dem Tor, dem ich keinen Namen gegeben habe. Er ist größer geworden.
Tænd ilden i Drivhuset, og hold den i gang, til Natsværmeren kommer|Entzünde das Feuer im Gewächshaus und halte es am Brennen, bis der Nachtfalter kommt
Ildstedet i Drivhuset|Feuerstelle im Gewächshaus
Et møl kan ikke lade en ild være i fred.|Ein Falter kann kein Feuer in Ruhe lassen.
Jeg har talt på klokken hele natten. Tre slag, og så ét. Det er ikke en melodi. Det er en samtale.|Ich habe die ganze Nacht die Glocke gezählt. Drei Schläge, dann einer. Das ist keine Melodie. Das ist ein Gespräch.
“Er der nogen?” Tre ord. Det var det første, Lytteren sagde.|„Ist da jemand?“ Drei Worte. Das war das Erste, was der Lauscher sagte.
Og så ét ord til. “Ja.” Den svarer ikke os. Den svarer på et gammelt spørgsmål. Svaret har bare haft lang vej.|Und dann noch ein Wort. „Ja.“ Es antwortet nicht uns. Es antwortet auf eine alte Frage. Die Antwort hatte nur einen langen Weg.
Fæld Natsværmeren i Det store bed|Besiege den Nachtfalter im großen Beet
Den henter spørgsmålene hos dem, der sover.|Er holt die Fragen bei denen, die schlafen.
Nogen hos jer spurgte, om der var nogen. Det har ingen andre spurgt mig om.|Jemand von euch hat gefragt, ob da jemand ist. Das hat mich sonst niemand gefragt.
Jeg gik med det samme. Der er langt.|Ich bin sofort losgegangen. Es ist weit.
Det sidste fugleskræmsel|Die letzte Vogelscheuche
Ét fugleskræmsel har stadig øjnene åbne. Det venter på ét spørgsmål, og det vil svare sandt.|Eine Vogelscheuche hat die Augen noch offen. Sie wartet auf eine Frage, und sie wird wahr antworten.
Man kan også lukke dem.|Man kann sie auch schließen.
Spørg, hvor langt der er igen|Frag, wie weit es noch ist
Der går lang tid. Så siger det: “Ikke så langt, som der var.”|Es vergeht lange Zeit. Dann sagt sie: „Nicht so weit, wie es war.“
Øjnene går ud, men svaret bliver i dig: +15 % chance for sjældne fund, og dine evner er 6 % hurtigere klar, for altid.|Die Augen erlöschen, aber die Antwort bleibt in dir: +15 % Chance auf seltene Funde, und deine Fertigkeiten sind 6 % schneller bereit, für immer.
Luk dets øjne|Schließ ihre Augen
Du lukker øjnene på det, ét ad gangen. Det når at sige det halve af et ord. Så er der mørkt over marken, og for første gang er det bare almindeligt mørke.|Du schließt ihr die Augen, eines nach dem anderen. Sie schafft noch ein halbes Wort. Dann ist es dunkel über dem Feld, und zum ersten Mal ist es nur ganz gewöhnliche Dunkelheit.
Almindeligt mørke: +8 % skade og +2 liv i sekundet for altid.|Gewöhnliche Dunkelheit: +8 % Schaden und +2 Leben pro Sekunde für immer.
Klokken var et frø. Den drak havet for at vande noget, der gror under bunden.|Die Glocke war ein Samen. Sie trank das Meer, um etwas zu gießen, das unter dem Grund wächst.
Den hører, hvad vi spørger om, når vi sover. Den svarer altid sandt.|Sie hört, was wir im Schlaf fragen. Sie antwortet immer wahr.
Markerne bliver passet af en, der spurgte, hvor mange senge hun skulle rede.|Die Felder werden von einer Frau gepflegt, die fragte, wie viele Betten sie machen soll.
Set oppefra er markerne ikke marker. De er et fyr.|Von oben gesehen sind die Felder keine Felder. Sie sind ein Leuchtfeuer.
“Er der nogen?” spurgte Lytteren engang. Det her er svaret. Det har haft lang vej.|„Ist da jemand?“, fragte der Lauscher einst. Das hier ist die Antwort. Sie hatte einen langen Weg.
Det er på vej. Der er langt endnu, men ikke så langt, som der var.|Es ist unterwegs. Es ist noch weit, aber nicht so weit, wie es war.
Lys på glas|Licht im Glas
Der gror svampe dernede, der lyser, også når de er plukket. Skaf mig fire. Så slipper jeg for at købe olie til min lygte, og du slipper for at høre på mig.|Da unten wachsen Pilze, die leuchten, auch wenn man sie gepflückt hat. Besorg mir vier. Dann brauche ich kein Öl für meine Laterne zu kaufen, und du brauchst mir nicht zuzuhören.
En lyssvamp|Ein Leuchtpilz
Pluk lyssvampe|Pflücke Leuchtpilze
De lyser stadig. Den ene lyser ad mig, tror jeg.|Sie leuchten noch. Der eine leuchtet mich an, glaube ich.
Den tungeste krukke|Der schwerste Krug
En af vandbærerne er dobbelt så stor som de andre. Den har båret i så lang tid, at krukken er groet fast. Nogen skal tage den af ryggen på den.|Einer der Wasserträger ist doppelt so groß wie die anderen. Er trägt schon so lange, dass der Krug festgewachsen ist. Jemand muss ihn ihm vom Rücken nehmen.
Den, der aldrig satte fra sig|Der nie abstellte
Ler. Bare brændt ler. Jeg troede, at det var noget særligt. Det var det måske også.|Ton. Nur gebrannter Ton. Ich dachte, es wäre etwas Besonderes. Vielleicht war es das ja auch.
Ikke en lyd|Kein Laut
En jæger, der larmer, er bare en, der går tur. Fæld fem klokkeskræmsler, før de når det fjerde slag. Så ved jeg, at du kan gå stille.|Wer auf der Jagd lärmt, geht nur spazieren. Besiege fünf Glockenscheuchen vor ihrem vierten Schlag. Dann weiß ich, dass du leise gehen kannst.
Fæld klokkeskræmsler, før de slår det fjerde slag|Besiege Glockenscheuchen vor ihrem vierten Schlag
Fem. Jeg hørte ingenting. Det er det pæneste, jeg kan sige om nogen.|Fünf. Ich habe nichts gehört. Das ist das Netteste, was ich über jemanden sagen kann.
Silje|Silje
Hvisk. Nej, det gør ikke noget, hun hører det alligevel ikke.|Flüstere. Nein, schon gut, sie hört es ja doch nicht.
Jeg samler urter. Dernede hvor de andre sover, tør jeg ikke plukke.|Ich sammle Kräuter. Da unten, wo die anderen schlafen, traue ich mich nicht zu pflücken.
Hun skælder ud over, at jeg har ladet hende sove. Hele dagen. Det er det bedste, jeg har hørt.|Sie schimpft, weil ich sie habe schlafen lassen. Den ganzen Tag. Es ist das Schönste, was ich je gehört habe.
Hun spørger stadig om alt. Nu spørger hun bare mig.|Sie fragt immer noch nach allem. Jetzt fragt sie nur mich.
Det rigtige svar|Die richtige Antwort
Min søster ligger i et af bedene, og hun vil ikke vågne. Jeg har rusket i hende og råbt og sunget. Hun mumler det samme igen og igen.|Meine Schwester liegt in einem der Beete, und sie will nicht aufwachen. Ich habe sie gerüttelt und gerufen und gesungen. Sie murmelt immer wieder dasselbe.
Jeg kan ikke høre, hvad det er. Jeg er for tæt på til at høre det.|Ich kann nicht hören, was es ist. Ich bin zu nah dran, um es zu hören.
Find ud af, hvad hun spurgte om. Og giv hende så et bedre svar end det, hun fik.|Finde heraus, was sie gefragt hat. Und gib ihr dann eine bessere Antwort als die, die sie bekam.
Hun ligger i nærheden af møllen. Læg øret helt ned til munden.|Sie liegt in der Nähe der Mühle. Halte das Ohr ganz dicht an ihren Mund.
Så bliver jeg siddende. Hun skal ikke ligge her alene.|Dann bleibe ich sitzen. Sie soll hier nicht allein liegen.
Hører du hende? Hun mumler stadig.|Hörst du sie? Sie murmelt noch immer.
Læg øret til Siljes søster|Leg das Ohr an den Mund von Siljes Schwester
Siljes søster|Siljes Schwester
Hun mumler uden at åbne øjnene: “Kommer jeg til at savne hende hele livet?” Og så, med en anden stemme: “Ja.”|Sie murmelt, ohne die Augen zu öffnen: „Werde ich sie mein ganzes Leben vermissen?“ Und dann, mit einer anderen Stimme: „Ja.“
Fortæl Silje, hvad hendes søster fik at vide|Erzähl Silje, was ihre Schwester zu hören bekam
Vores mor døde i vinter. Så det var dét, hun spurgte om.|Unsere Mutter ist im Winter gestorben. Das hat sie also gefragt.
Det er jo sandt. Hvad skal jeg sige, der er bedre end sandt?|Es ist ja wahr. Was soll ich sagen, das besser ist als wahr?
Ja, men ikke alene|Ja, aber nicht allein
“Ja. Og det gør jeg også. Så er vi to om det.” Det hviskede jeg. Hun åbnede øjnene og spurgte, om der var mere suppe. Tag det her. Jeg fandt det i hendes seng, og ingen af os vil have det.|„Ja. Und ich auch. Dann sind wir zu zweit.“ Das habe ich geflüstert. Sie öffnete die Augen und fragte, ob noch Suppe da sei. Nimm das hier. Ich habe es in ihrem Bett gefunden, und keine von uns will es haben.
Nej, det går over|Nein, es geht vorbei
Jeg sagde, at det går over. Hun åbnede øjnene med det samme og sagde, at jeg lyver. Så skændtes vi, til hun græd, og så grinede hun. Det virkede. Tag det her, og gør aldrig sådan igen.|Ich sagte, es geht vorbei. Sie öffnete sofort die Augen und sagte, dass ich lüge. Dann stritten wir, bis sie weinte, und dann lachte sie. Es hat gewirkt. Nimm das hier, und mach so etwas nie wieder.
Lauge|Lauge
Sssh! Nej, tal bare. Du er alligevel en halv tone for lav.|Pst! Nein, red ruhig. Du bist sowieso einen halben Ton zu tief.
Jeg har stemt klokker i fyrre år. En ren tone er en ærlig tone. Det troede jeg.|Ich stimme seit vierzig Jahren Glocken. Ein reiner Ton ist ein ehrlicher Ton. Das dachte ich.
Jeg har smidt gaffelen i dammen. Den sagde plask. Det var rent.|Ich habe die Gabel in den Teich geworfen. Sie machte platsch. Das war rein.
Så de lyver ikke. Det gør det kun værre, det, de siger.|Sie lügen also nicht. Das macht es nur schlimmer, was sie sagen.
Den falske tone|Der falsche Ton
Jeg stemmer klokker. Fugleskræmslerne herude har klokker på, og de påstår, at de aldrig lyver.|Ich stimme Glocken. Die Vogelscheuchen hier draußen tragen Glocken, und die behaupten, dass sie nie lügen.
En løgner kan høres. Der er altid én tone, der er falsk. Jeg har ledt i elleve år, og de er rene, hver eneste. Det kan ikke passe!|Einen Lügner kann man hören. Es gibt immer einen Ton, der falsch ist. Ich suche seit elf Jahren, und sie sind rein, jede einzelne. Das kann nicht stimmen!
Slå på tre af dem for mig. Dine ører er friske.|Schlag drei von ihnen für mich an. Deine Ohren sind frisch.
Her er min stemmegaffel. Hold den op til øret, og slå så på klokken.|Hier ist meine Stimmgabel. Halt sie ans Ohr, und schlag dann die Glocke an.
Elleve år. Så kan det vel vente til i morgen.|Elf Jahre. Dann kann es wohl bis morgen warten.
Slå blidt. Og hold gaffelen tæt på.|Schlag sanft. Und halt die Gabel dicht dran.
Slå på de syngende klokker|Schlage die singenden Glocken an
Syngende klokker|Singende Glocken
Klokken synger klart. Gaffelen ved dit øre synger næsten det samme.|Die Glocke singt klar. Die Gabel an deinem Ohr singt fast dasselbe.
Igen er der lidt imellem de to. Altid lige meget, og altid til samme side.|Wieder liegt ein wenig zwischen den beiden. Immer gleich viel, und immer zur selben Seite.
Tre klokker har samme rene tone. Kun gaffelen er for sig selv.|Drei Glocken haben denselben reinen Ton. Nur die Gabel steht für sich.
Fortæl Lauge, hvad du hørte|Erzähl Lauge, was du gehört hast
Nå? Sig det. Var der én? Bare én, der var falsk?|Na? Sag schon. War eine dabei? Nur eine, die falsch war?
Det er din stemmegaffel|Es ist deine Stimmgabel
Giv mig den. Nej. Nej! Den har jeg stemt hver klokke i tre sogne efter. Elleve år. Så var det mig. Hør, hvor pænt de synger, når man lader være med at rette på dem. Tag min amulet. Den larmer heldigvis ikke.|Gib sie mir. Nein. Nein! Nach der habe ich jede Glocke in drei Gemeinden gestimmt. Elf Jahre. Dann war ich es. Hör, wie schön sie singen, wenn man aufhört, sie zu verbessern. Nimm mein Amulett. Es macht zum Glück keinen Lärm.
De er alle sammen rene|Sie sind alle rein
Alle sammen. Så er der ikke en løgn på hele marken. Jeg slog selv gaffelen mod knæet bagefter, bare for at høre noget, der var forkert. Og ved du hvad? Det var den. Det var min egen! Tag min amulet. Jeg må sidde lidt.|Alle miteinander. Dann gibt es auf dem ganzen Feld keine Lüge. Ich habe danach selbst die Gabel ans Knie geschlagen, nur um etwas Falsches zu hören. Und weißt du was? Sie war es. Meine eigene! Nimm mein Amulett. Ich muss mich kurz setzen.
Tal med hende|Sprich mit ihr
Den ene lille står stadig tom.|Das eine kleine steht noch immer leer.
Læg dig ikke. Du ser træt ud, men læg dig ikke.|Leg dich nicht hin. Du siehst müde aus, aber leg dich nicht hin.
Træd ikke på dem. De er lige faldet i søvn.|Tritt nicht auf sie. Sie sind gerade erst eingeschlafen.
Min mand sejlede ud med vores tre børn. Jeg spurgte, hvor mange senge jeg skulle rede. Den sagde fire. Den ene lille. Så jeg redte op.|Mein Mann fuhr mit unseren drei Kindern hinaus. Ich fragte, wie viele Betten ich machen soll. Es sagte vier. Eines davon klein. Also machte ich sie.
Så skulle den bruge flere. Nu har jeg redt så mange, at jeg ikke kan tælle dem.|Dann brauchte es mehr. Jetzt habe ich so viele gemacht, dass ich sie nicht mehr zählen kann.
Sover jeres børn tungt for tiden?|Schlafen eure Kinder zurzeit tief?
Ja. Jeg vækker dem|Ja. Ich wecke sie
Jeg kommer tilbage|Ich komme wieder
Det er dit hjerte. Det kan man godt høre.|Das ist dein Herz. Das kann man durchaus hören.
Der er plads. Der er altid plads.|Es ist Platz. Es ist immer Platz.
Den er ikke ond. Den er sulten.|Sie ist nicht böse. Sie ist hungrig.
Nej. Ikke endnu.|Nein. Noch nicht.
Du rejser dig igen.|Du stehst wieder auf.
Det gjorde ondt. Ja.|Das tat weh. Ja.
De sovende er vågnet og gået hjem. Kun de fire første senge var aldrig blevet brugt.|Die Schlafenden sind erwacht und nach Hause gegangen. Nur die ersten vier Betten waren nie benutzt worden.
Svaret havde sagt, hvor mange Sylve skulle rede. Det havde aldrig sagt, at nogen kom.|Die Antwort hatte gesagt, wie viele Sylve machen soll. Sie hatte nie gesagt, dass jemand kommt.
Nu sidder hun ved bålet, og Gerda rækker hende en skål suppe uden at spørge om noget.|Jetzt sitzt sie am Feuer, und Gerda reicht ihr eine Schale Suppe, ohne etwas zu fragen.
Hør.|Horch.
Tre slag. Og så ét.|Drei Schläge. Und dann einer.
Den kommer ikke fra havet denne gang.|Diesmal kommt es nicht vom Meer.
Runa går fra kikkerten uden at tørre linsen af. Hun siger ikke noget. Hun peger på jorden.|Runa geht vom Fernrohr weg, ohne die Linse zu putzen. Sie sagt nichts. Sie zeigt auf den Boden.
Alle ved bålet har to skygger. Kun den ene kommer fra ilden.|Alle am Feuer haben zwei Schatten. Nur einer davon kommt vom Feuer.
Der er langt endnu. Men der er ikke så langt, som der var.|Es ist noch weit. Aber es ist nicht so weit, wie es war.
Langt mod nord står tårnet. Øjet er lukket. Noget løber ned fra det, og sneen smelter, hvor det falder.|Weit im Norden steht der Turm. Das Auge ist geschlossen. Etwas rinnt daran herab, und der Schnee schmilzt, wo es hinfällt.
Langt mod nord løfter nogen hovedet i mørket. Og for første gang siger det noget med sine egne ord: “Er det til mig?”|Weit im Norden hebt jemand im Dunkeln den Kopf. Und zum ersten Mal sagt es etwas in eigenen Worten: „Ist das für mich?“
Kom fra De sorte marker|Kam von den schwarzen Feldern
Jeg har sået noget bag muren. Gulerødder. Helt almindelige gulerødder.|Ich habe hinter der Mauer etwas gesät. Karotten. Ganz gewöhnliche Karotten.
De siger ingenting. Jeg har lyttet hele morgenen.|Sie sagen nichts. Ich habe den ganzen Morgen gelauscht.
Jeg har redt fire senge i mit telt. Det er bare en vane.|Ich habe in meinem Zelt vier Betten gemacht. Das ist nur eine Gewohnheit.
Akt 5 fra begyndelsen|Akt 5 von Anfang an
Edda har støv på læberne|Edda hat Staub auf den Lippen
Luk øjnene på de tre store fugleskræmsler|Schließe die Augen der drei großen Vogelscheuchen
Hold ilden i gang|Halte das Feuer am Brennen
Bossen i Det store bed|Der Boss im großen Beet
Slutningen|Das Ende
Det sidste fugleskræmsel, og det, der kommer|Die letzte Vogelscheuche, und was danach kommt
Vragmand|Wrackmann
Lanternefisk|Laternenfisch
Ankerkravler|Ankerkriecher
Vragkysten|Wrackküste
Havet er gået. Skibene er blevet.|Das Meer ist gegangen. Die Schiffe sind geblieben.
Kaptajnens sidste kahyt|Letzte Kajüte des Kapitäns
Vragrøvernes lejr|Lager der Strandräuber
De venter på det næste skib. Det gør de aldrig længe|Sie warten auf das nächste Schiff. Nie sehr lange
Galionshaven|Garten der Galionsfiguren
De blev savet af og stillet op. De ser stadig samme vej|Man hat sie abgesägt und hier aufgestellt. Sie blicken noch immer in dieselbe Richtung
Det tørre fyr|Trockener Leuchtturm
Det lyser over et hav, der ikke er der|Er leuchtet über ein Meer, das nicht da ist
Ankerkæden|Ankerkette
Bundet på bunden. Vandet kommer igen|Am Grund gefesselt. Das Wasser kommt wieder
Den åbne lastluge|Offene Ladeluke
Skibet er væk. Lugen er her endnu|Das Schiff ist fort. Die Luke ist noch da
Fiskerens kutter|Kutter des Fischers
Nettet er fuldt. Af sand|Das Netz ist voll. Voller Sand
Den sidste pyt|Letzte Pfütze
Her samler havet sig, når det er træt|Hier sammelt sich das Meer, wenn es müde ist
Hvalens bug|Bauch des Wals
Den strandede ikke. Den tørstede.|Er ist nicht gestrandet. Er ist verdurstet.
Mellem ribbenene|Zwischen den Rippen
Skibet i maven|Schiff im Magen
Flåden|Flotte
Ni skibe, der er kædet sammen til ét.|Neun Schiffe, zu einem zusammengekettet.
Kølgangen|Kielgang
Kahytterne|Kajüten
Det nederste dæk|Unterstes Deck
Klokkens ror|Ruder der Glocke
Man går på havets bund. Alle skibene vender samme vej.|Du gehst auf dem Grund des Meeres. Alle Schiffe zeigen in dieselbe Richtung.
Ni skibe, der er kædet sammen til ét. Kæden går ned.|Neun Schiffe, zu einem zusammengekettet. Die Kette führt nach unten.
Den kom op for at trække vejret, og så var der ikke mere hav.|Er kam zum Atmen herauf, und dann war kein Meer mehr da.
Den lange ebbe|Die lange Ebbe
Der kom tre slag ude fra havet i nat. Og så ét.|Drei Schläge kamen heute Nacht vom Meer her. Und dann einer.
Tidevandet|Die Flut
Vandet kommer|Das Wasser kommt
Hold dig væk fra de røde render. Skibene løfter sig, mens det er her|Bleib den roten Rinnen fern. Solange es da ist, heben sich die Schiffe
Sidder fast|Klammert sich fest
Skallen flyder væk!|Der Panzer schwimmt davon!
Vandet er gået|Das Wasser ist fort
Det glimter på bunden. Skynd dig, før det synker ned|Am Grund glitzert es. Beeil dich, bevor es versinkt
I søvne!|Im Schlaf!
Kornet viser vej|Das Korn weist den Weg
Stå helt stille, så glimter kernerne på jorden mod noget, du ikke har fundet|Steh ganz still, dann glitzern die Körner am Boden in Richtung von etwas, das du noch nicht gefunden hast
Skallen er af!|Der Panzer ist ab!
Lodsen|Die Lotsin
Du er kommet uden skib. Det er der ikke mange, der gør.|Du kommst ohne Schiff. Das tun nicht viele.
Hold kursen! Hold kursen, og hold op med at spørge!|Kurs halten! Kurs halten, und hör auf zu fragen!
Jeg har fået dem alle sammen i havn. Alle sammen!|Ich habe sie alle in den Hafen gebracht. Alle!
Hun spurgte om vej hundrede gange, og hundrede gange fik hun et svar, der passede.|Hundertmal fragte sie nach dem Weg, und hundertmal bekam sie eine Antwort, die stimmte.
Når havet står over gulvet, så følg lyset. Det går langsommere end dig.|Wenn das Meer über dem Boden steht, folge dem Licht. Es ist langsamer als du.
Skibsormen|Der Schiffsbohrwurm
Træet knager. Det er ikke skibet, der bevæger sig.|Das Holz knarrt. Es ist nicht das Schiff, das sich bewegt.
Den har spist et helt skib indefra. Sømmene spyttede den ud.|Er hat ein ganzes Schiff von innen gefressen. Die Nägel hat er ausgespuckt.
Når den er gået gennem gulvet, så gå væk fra de røde ringe. Den kommer op i den sidste.|Wenn er durch den Boden geht, weich den roten Ringen aus. Im letzten kommt er hoch.
Lodsens kurs|Kurs der Lotsin
Gå med lyset. Prikkerne viser, hvor det er på vej hen|Geh mit dem Licht. Die Punkte zeigen, wohin es wandert
Gennem kølen|Durch den Kiel
Gå væk fra hver rød ring. Den kommer op i den sidste|Weich jedem roten Ring aus. Im letzten kommt er hoch
Bliv ved med at gå. Ankrene falder, hvor du lige stod|Bleib in Bewegung. Die Anker fallen, wo du eben noch standest
Skibene kommer ét ad gangen. Gå hen, hvor det første lige er sejlet|Die Schiffe kommen einzeln. Geh dorthin, wo das erste gerade gefahren ist
Bådsmand Torleif|Bootsmann Torleif
Klokken, der svarede|Die Glocke, die antwortete
Der er ingen knebel i vores klokke. I aftes ringede det alligevel.|Unsere Glocke hat keinen Klöppel mehr. Gestern Abend läutete es trotzdem.
Vi ringede i aftes, som vi plejer. Da rebet hang stille, blev det ved med at ringe.|Wir haben gestern Abend geläutet wie immer. Als das Seil still hing, läutete es weiter.
Hør. Tre slag, og så ét. Det kommer ude fra havet, og der hænger ingen klokke derude. Ysras klokke ligger på bunden, og den klinger dybere.|Hör. Drei Schläge, und dann einer. Es kommt vom Meer, und dort draußen hängt keine Glocke. Ysras Glocke liegt auf dem Grund, und sie klingt tiefer.
Maren var nede ved vandet i morges. Der var ikke noget vand.|Maren war heute Morgen unten am Wasser. Da war kein Wasser.
Det plejer at spørge dig hver morgen. Spurgte det i dag?|Es fragt dich sonst jeden Morgen. Hat es heute gefragt?
Du gav det kronen tilbage, og det holdt sin del af aftalen. Indtil i nat.|Du hast ihm die Krone zurückgegeben, und es hielt seinen Teil der Abmachung. Bis letzte Nacht.
Noget ude på havet svarer klokken.|Etwas draußen auf dem Meer antwortet der Glocke.
Hundrede stævne|Hundert Steven
Læs de tre skibsbøger på Vragkysten|Lies die drei Logbücher an der Wrackküste
En skibsbog|Ein Logbuch
Tæt tåge. Kaptajnen råbte og spurgte om vej. Noget svarede: Ligeud. Det passede. Der var vand nok hele vejen.|Dichter Nebel. Der Kapitän rief und fragte nach dem Weg. Etwas antwortete: Geradeaus. Es stimmte. Wasser genug auf der ganzen Strecke.
Styrmanden spurgte, om vi nogensinde ser land igen. Den sagde ja. Vi ser det hver dag. Vi kan bare ikke komme fra borde.|Der Steuermann fragte, ob wir je wieder Land sehen. Sie sagte ja. Wir sehen es jeden Tag. Wir kommen nur nicht von Bord.
Ingen storm. Ingen skær. Hvorfor vender alle skibene samme vej?|Kein Sturm. Keine Klippen. Warum zeigen alle Schiffe in dieselbe Richtung?
Fire. Den ene er lille.|Vier. Einer davon ist klein.
De er ikke forlist. De er sejlet hertil. Hundrede skibe, og hvert eneste peger på klokken.|Sie haben keinen Schiffbruch erlitten. Sie sind hierher gesegelt. Hundert Schiffe, und jedes einzelne zeigt auf die Glocke.
Spørg den ikke om noget. Heller ikke for sjov.|Frag sie nichts. Auch nicht zum Spaß.
Skibene ved, hvem der kaldte på dem.|Die Schiffe wissen, wer sie rief.
Fæld Bådsmand Torleif ved landgangen til Flåden|Besiege Bootsmann Torleif am Landungssteg zur Flotte
Er min vagt forbi?|Ist meine Wache vorbei?
Tak. Jeg har spurgt i tres år.|Danke. Ich frage seit sechzig Jahren.
Han vogter landgangen til Flåden.|Er bewacht den Steg zur Flotte.
De falske fyr|Die falschen Leuchtfeuer
Sluk de tre fyr i Flåden|Lösche die drei Leuchtfeuer in der Flotte
Et falsk fyr|Ein falsches Leuchtfeuer
Lad dem brænde! Der er flere på vej ind.|Lass sie brennen! Es sind noch mehr unterwegs.
Jeg har fået hvert eneste skib sikkert i havn. Spørg dem selv.|Ich habe jedes einzelne Schiff sicher in den Hafen gebracht. Frag sie selbst.
Det her er ikke støbt. Se. Der er årer i det.|Das hier ist nicht gegossen. Schau. Da sind Adern drin.
Ingen har hængt den klokke op. Den er groet.|Diese Glocke hat niemand aufgehängt. Sie ist gewachsen.
Fyrene viser flere skibe vej hertil.|Die Feuer locken weitere Schiffe her.
Mellem to slag|Zwischen zwei Schlägen
Hold ankerspillet, og hold stand, mens havet vælter ind|Halte die Ankerwinde und halte stand, während das Meer hereinbricht
Ankerspillet|Die Ankerwinde
Jeg så det herfra. Havet kom ind som en mur, og så løb det ned.|Ich habe es von hier gesehen. Das Meer kam wie eine Mauer, und dann lief es hinab.
Lige under klokken er der et hul, og alt vandet forsvinder i det. Et helt hav. Hvad i alverden er så tørstigt?|Genau unter der Glocke ist ein Loch, und das ganze Wasser verschwindet darin. Ein ganzes Meer. Was in aller Welt ist so durstig?
Kun ankeret holder Flåden, når vandet kommer.|Bei Flut hält nur der Anker die Flotte.
Fæld Lodsen ved klokken|Besiege die Lotsin an der Glocke
Jeg spurgte kun om én ting. Hvordan får jeg dem alle sammen sikkert i havn?|Ich habe nur eines gefragt. Wie bringe ich sie alle sicher in den Hafen?
Den løj ikke. Her ligger de. Ikke ét af dem er sunket. Var det min skyld?|Sie hat nicht gelogen. Hier liegen sie. Nicht eines ist gesunken. War es meine Schuld?
Nej.|Nein.
Klokken falder, og havet kommer hjem. Nu går det ud og ind igen, som et hav skal. Men nede i hullet, hvor vandet løb hen, er der lys.|Die Glocke fällt, und das Meer kommt heim. Nun geht und kommt es wieder, wie ein Meer es soll. Doch unten im Loch, wohin das Wasser lief, ist Licht.
Så kunne jeg jo have ladet være.|Dann hätte ich es ja lassen können.
Hun leder skibene derhen, hvor klokken kalder.|Sie führt die Schiffe zum Ruf der Glocke.
Lodsens bog|Das Buch der Lotsin
Hun skrev det hele ned. Hvert spørgsmål og hvert svar, hundrede skibe.|Sie hat alles aufgeschrieben. Jede Frage und jede Antwort, hundert Schiffe.
Der sidder folk i hele landet og venter på at vide det. Nogle af svarene er slemme.|Im ganzen Land sitzen Leute und warten darauf, es zu erfahren. Manche Antworten sind schlimm.
Læs bogen højt ved bålet|Das Buch am Feuer vorlesen
Det tager tre aftener. Nogle går, før du er færdig. Den fjerde aften er der færre lys i vinduerne, for der er ingen, de skal vise hjem mere. Senere hilser fremmede på dig ude i landene og siger tak.|Es dauert drei Abende. Manche gehen, bevor du fertig bist. Am vierten Abend brennen weniger Lichter in den Fenstern, denn sie müssen niemanden mehr heimführen. Später grüßen dich Fremde draußen in den Ländern und sagen danke.
Tak fra hundrede huse: +10 % liv og +15 % guld for altid.|Dank aus hundert Häusern: +10 % Leben und +15 % Gold für immer.
Lad havet få bogen|Das Buch dem Meer überlassen
Den synker langsomt. Hjemme siger du, at der ikke stod noget. Edda kan høre, når folk lyver. Hun nikker alligevel. Lysene i vinduerne bliver ved med at brænde.|Es sinkt langsam. Daheim sagst du, es habe nichts darin gestanden. Edda hört, wenn jemand lügt. Sie nickt trotzdem. Die Lichter in den Fenstern brennen weiter.
Det, du bærer alene: +10 % skade og +3 % kritisk chance for altid.|Was du allein trägst: für immer +10 % Schaden und +3 % kritische Chance.
En klokke ude på havet svarer lejrens. Den slår tre slag og så ét.|Eine Glocke draußen auf dem Meer antwortet der im Lager. Sie schlägt dreimal, dann einmal.
Den, der svarer, taler sandt. Skibene fik præcis det, de spurgte om.|Wer da antwortet, spricht die Wahrheit. Die Schiffe bekamen genau das, wonach sie fragten.
Skibsbøgerne|Die Logbücher
Klokken på havet er ikke støbt. Der er årer i den. Den er groet.|Die Glocke auf dem Meer ist nicht gegossen. Sie hat Adern. Sie ist gewachsen.
Havet løb ned i et hul under klokken. Nede i hullet er der lys.|Das Meer lief in ein Loch unter der Glocke. Unten im Loch ist Licht.
Kokken fra Haabet|Der Koch von der Hoffnung
Der går en kok rundt derude med halvdelen af en kabys på ryggen. Han hed Vilhelm, og han lavede den bedste suppe på kysten.|Da draußen läuft ein Koch herum, mit einer halben Kombüse auf dem Rücken. Er hieß Vilhelm, und er kochte die beste Suppe an der Küste.
Han ville ikke have brudt sig om at se sig selv sådan. Gør det hurtigt.|Es hätte ihm nicht gefallen, sich so zu sehen. Mach es schnell.
Kok Vilhelm|Koch Vilhelm
Han havde en grydeske i støvlen. Den hænger over min dør nu.|Er hatte einen Kochlöffel im Stiefel. Der hängt jetzt über meiner Tür.
Grå guld|Graues Gold
Der ligger en hval på Vragkysten, og inde i den ligger der noget, der dufter så godt, at konger har solgt slotte for det.|An der Wrackküste liegt ein Wal, und in ihm liegt etwas, das so gut duftet, dass Könige Schlösser dafür verkauft haben.
Det ser forfærdeligt ud. Tag alt det, du kan finde. Hold vejret imens.|Es sieht furchtbar aus. Nimm alles, was du findest. Und halt dabei die Luft an.
En klump ambra|Ein Klumpen Ambra
Find ambra i Hvalens bug|Finde Ambra im Bauch des Wals
Puha. Ja. Det er den ægte vare. Du skal bade, før du går hen til de andre.|Puh. Ja. Das ist echt. Nimm ein Bad, bevor du zu den anderen gehst.
Vandet er kommet tilbage! Min bror står i det til livet og griner.|Das Wasser ist wieder da! Mein Bruder steht bis zum Bauch darin und lacht.
Hundrede skibe. Og hun kendte dem alle ved navn.|Hundert Schiffe. Und sie kannte sie alle beim Namen.
Spiste den et helt skib? Hvad gjorde den af sømmene?|Er hat ein ganzes Schiff gefressen? Was hat er mit den Nägeln gemacht?
Eskild|Eskild
Du har tørre støvler på! Kommer du oppe fra land?|Du hast trockene Stiefel! Kommst du von oben, vom Land?
Kaptajnen sagde, at jeg skulle blive ved skibet. Så det gør jeg.|Der Kapitän hat gesagt, ich soll beim Schiff bleiben. Also bleibe ich.
Sand. Rigtigt sand, der er varmt. Det havde jeg glemt.|Sand. Richtiger Sand, und er ist warm. Das hatte ich vergessen.
Jeg er stadig tolv. Men i morges havde jeg fået en bumse!|Ich bin immer noch zwölf. Aber heute Morgen hatte ich einen Pickel!
Er der andre børn der, hvor du bor? Hvad leger de?|Gibt es da, wo du wohnst, andere Kinder? Was spielen sie?
Tolv år|Zwölf Jahre alt
Jeg spurgte engang, hvor længe man er tolv. Det var bare for sjov. Der var en, der svarede: "Så længe du bliver her."|Ich habe mal gefragt, wie lange man zwölf ist. Nur zum Spaß. Da hat jemand geantwortet: „Solange du hierbleibst.“
Det er tres år siden. De andre blev gamle, og jeg vaskede dækket.|Das ist sechzig Jahre her. Die anderen wurden alt, und ich habe das Deck geschrubbt.
Jeg tror godt, jeg må gå nu. Men jeg har ikke gået på land i så lang tid. Går du med?|Ich glaube, jetzt darf ich gehen. Aber ich war so lange nicht mehr an Land. Kommst du mit?
Jeg skal bare have min pibe! Den ligger i kisten. Så går vi.|Ich brauche nur noch meine Pfeife! Sie liegt in der Kiste. Dann gehen wir.
Det gør ikke noget. Jeg er her jo i morgen også.|Macht nichts. Ich bin ja morgen auch noch da.
Er du klar? Jeg har aldrig været mere klar.|Gehen wir? Ich war noch nie so bereit.
Mine fødder er tunge! Mærk selv. Er det sådan, det er at blive ældre? Tag min kniv. Kaptajnen sagde, at jeg fik den, når jeg blev stor.|Meine Füße sind schwer! Fühl mal. Ist das so, wenn man älter wird? Nimm mein Messer. Der Kapitän hat gesagt, ich bekomme es, wenn ich groß bin.
En skibskiste|Eine Seekiste
Hent Eskilds pibe i skibskisten|Hol Eskilds Pfeife aus der Seekiste
En fløjte af ben, og et stykke papir med tolv streger på. Under dem står der: igen, igen, igen.|Eine Pfeife aus Knochen und ein Stück Papier mit zwölf Strichen. Darunter steht: noch mal, noch mal, noch mal.
Følg Eskild op på land|Begleite Eskild an Land
Der kommer nogen! Jeg løber ikke. Jeg står bare meget stille!|Da kommt jemand! Ich laufe nicht weg. Ich stehe nur ganz still!
Det dér er Haabet. Og det dér er Marie. Jeg kan dem alle sammen.|Das da ist die Hoffnung. Und das da ist die Marie. Ich kenne sie alle.
Man må ikke spørge om noget heroppe, vel? Er det dét? Hov.|Man darf hier oben nichts fragen, oder? Ist es das? Hoppla.
Det lugter af græs! Kan du lugte det?|Es riecht nach Gras! Riechst du das?
Dorthea|Dorthea
Undskyld. Du har vel ikke set et brev? Et lille et. Med blåt lak.|Verzeihung. Hast du vielleicht einen Brief gesehen? Einen kleinen. Mit blauem Siegel.
Han skrev et brev fra hvert skib, han sejlede med. Elleve skibe. Jeg har ti breve.|Er schrieb von jedem Schiff, auf dem er fuhr, einen Brief. Elf Schiffe. Ich habe zehn Briefe.
Nu har jeg elleve. De ligger i rækkefølge.|Jetzt habe ich elf. Sie liegen der Reihe nach.
Jeg bliver her lidt endnu. Det er rart at sidde ved siden af hans skib.|Ich bleibe noch ein wenig. Es tut gut, neben seinem Schiff zu sitzen.
Man kan godt være vred på en, man savner. Det går fint sammen.|Man kann auf jemanden wütend sein, den man vermisst. Das passt gut zusammen.
Det ellevte brev|Der elfte Brief
Min mand sejlede i enogtyve år. Han skrev et brev til mig fra hvert skib, og han havde elleve skibe.|Mein Mann fuhr einundzwanzig Jahre zur See. Von jedem Schiff schrieb er mir einen Brief, und er hatte elf Schiffe.
Jeg har ti breve. Det sidste skib ligger derovre, og jeg kan ikke få mig selv til at gå ind i hans kahyt.|Ich habe zehn Briefe. Das letzte Schiff liegt da drüben, und ich bringe es nicht über mich, in seine Kajüte zu gehen.
Vil du hente det? Og læse det for mig? Mine øjne er ikke til den slags mere.|Holst du ihn mir? Und liest ihn mir vor? Meine Augen taugen dafür nicht mehr.
Skibet hedder Dorthea. Det var hans idé. Jeg syntes, det var for meget.|Das Schiff heißt Dorthea. Das war seine Idee. Ich fand es übertrieben.
Nej. Det er også mange år at vente på et brev. Et par dage mere gør ikke noget.|Nein. Es sind ja auch viele Jahre für einen Brief. Ein paar Tage mehr machen nichts.
Var der et brev? Du må gerne sige det, hvis der ikke var.|War da ein Brief? Du darfst es ruhig sagen, wenn keiner da war.
Et brev med blåt lak|Ein Brief mit blauem Siegel
Find brevet i kahytten på Dorthea|Finde den Brief in der Kajüte der Dorthea
"Kære Dorthea. I nat spurgte jeg, om du sidder hjemme og venter på mig. Den sagde nej. Så ved jeg det. Pas godt på dig selv."|„Liebe Dorthea. Heute Nacht habe ich gefragt, ob du zu Hause sitzt und auf mich wartest. Sie sagte nein. Nun weiß ich es. Pass gut auf dich auf.“
Læs brevet for Dorthea|Lies Dorthea den Brief vor
Du har det. Jeg kan se det på dig. Læs det for mig. Hele brevet, også hvis det er slemt.|Du hast ihn. Ich sehe es dir an. Lies ihn mir vor. Den ganzen Brief, auch wenn es schlimm ist.
Læs hele brevet|Den ganzen Brief vorlesen
Nej, siger den? Nej. Jeg sad ikke hjemme. Jeg var ude at lede efter ham! Hver eneste dag, i alle havne. Åh, din dumme mand. Det skulle du have spurgt om.|Sie sagte nein? Nein. Ich saß nicht zu Hause. Ich war unterwegs und habe ihn gesucht! Jeden Tag, in allen Häfen. Ach, du dummer Mann. Danach hättest du fragen sollen.
Læs kun det første og det sidste|Nur den Anfang und das Ende vorlesen
"Kære Dorthea. Pas godt på dig selv." Er det alt? Det ligner ham. Han var aldrig god til lange breve. Men du holdt en pause, dér i midten. Det gør ikke noget. Du mente det godt.|„Liebe Dorthea. Pass gut auf dich auf.“ Ist das alles? Das sieht ihm ähnlich. Lange Briefe lagen ihm nie. Aber du hast eine Pause gemacht, da in der Mitte. Macht nichts. Du hast es gut gemeint.
Børge|Børge
Rør ikke ved damerne! De er talt.|Finger weg von den Damen! Sie sind gezählt.
Galionsfigurer. Fireogtredive af dem. Folk giver gode penge for et ansigt.|Galionsfiguren. Vierunddreißig Stück. Für ein Gesicht zahlen die Leute gutes Geld.
Hun står, hvor hun skal. Jeg har bundet hende. For en sikkerheds skyld.|Sie steht, wo sie hingehört. Ich habe sie festgebunden. Zur Sicherheit.
De vender sig stadig om natten. Alle sammen samme vej. Jeg er holdt op med at rette på dem.|Nachts drehen sie sich immer noch. Alle in dieselbe Richtung. Ich rücke sie nicht mehr gerade.
Jeg har tænkt på noget. Måske er de ikke til salg.|Ich habe nachgedacht. Vielleicht sind sie nicht zu verkaufen.
Damen, der gik|Die Dame, die fortging
Jeg samler galionsfigurer. Saver dem af, sætter dem på række, sover godt om natten. Fireogtredive damer.|Ich sammle Galionsfiguren. Säge sie ab, stelle sie in eine Reihe, schlafe gut. Vierunddreißig Damen.
I morges var der treogtredive, og der går spor herfra. Store spor. Jeg er skrothandler, jeg er ikke dum. Træ går ikke.|Heute Morgen waren es dreiunddreißig, und von hier führen Spuren weg. Große Spuren. Ich bin Schrotthändler, nicht dumm. Holz läuft nicht.
Find hende. Og find ud af, hvem der har taget hende.|Finde sie. Und finde heraus, wer sie genommen hat.
Hun har et blåt tørklæde og en revne i kinden. Man kan ikke tage fejl.|Sie hat ein blaues Halstuch und einen Riss in der Wange. Sie ist nicht zu verwechseln.
Nej, nej. Det er jo også bare et stykke træ. Det siger jeg også til mig selv.|Nein, nein. Es ist ja nur ein Stück Holz. Das sage ich mir auch.
Er hun fundet? Jeg har talt de andre tre gange, mens du var væk.|Ist sie gefunden? Ich habe die anderen dreimal gezählt, während du weg warst.
Der er hun jo! En krabbe? Med min dame på ryggen? Så er det, fordi de alle sammen vil derhen. Mod den klokke. Tag det her. Det sad i hendes hånd, og jeg vil ikke have det liggende.|Da ist sie ja! Eine Krabbe? Mit meiner Dame auf dem Rücken? Dann wollen sie wohl alle dorthin. Zu dieser Glocke. Nimm das hier. Es steckte in ihrer Hand, und ich will es nicht herumliegen haben.
Følg sporene fra Børges galionsfigurer|Folge den Spuren von Børges Galionsfiguren
Brede furer i sandet, og mellem dem et langt, lige slæb. Nogen har trukket noget tungt.|Breite Furchen im Sand, und dazwischen eine lange, gerade Schleifspur. Jemand hat etwas Schweres gezogen.
En kvinde af træ står med ryggen til. Så rejser hun sig, og der er ben under hende.|Eine Frau aus Holz steht mit dem Rücken zu dir. Dann erhebt sie sich, und unter ihr sind Beine.
Den nye galionsfigur|Neue Galionsfigur
Få galionsfiguren tilbage|Hol die Galionsfigur zurück
Skibsdreng fra Vragkysten|Schiffsjunge von der Wrackküste
Jeg er tretten nu! Det blev jeg i går. Den her er til dig, for den er blevet for lille til mig.|Ich bin jetzt dreizehn! Seit gestern. Das hier ist für dich, denn mir ist es zu klein geworden.
Maren lærer mig at dykke. Jeg må ikke spørge hende om mere end ti ting om dagen.|Maren bringt mir das Tauchen bei. Ich darf sie nicht mehr als zehn Sachen am Tag fragen.
Jeg har fået en seng, der ikke gynger. Det er meget svært at sove i den.|Ich habe ein Bett bekommen, das nicht schaukelt. Darin kann man ganz schlecht schlafen.
Der er en hund her! En rigtig hund!|Hier gibt es einen Hund! Einen richtigen Hund!
Ni. Men det er ikke det, du skulle have talt.|Neun. Aber das ist es nicht, was du hättest zählen sollen.
Nej. De har ikke spist siden.|Nein. Sie haben seitdem nichts gegessen.
Vandet kommer tilbage. Det siger ikke, hvor længe det bliver.|Das Wasser kommt zurück. Es sagt nicht, wie lange es bleibt.
Hun er lige foran dig.|Sie ist direkt vor dir.
Den døde af tørst.|Er ist verdurstet.
Det dér er min kaptajns skib. Det er mindre, end jeg husker.|Das da ist das Schiff meines Kapitäns. Es ist kleiner, als ich es in Erinnerung habe.
Jeg spurgte også engang. Jeg har fortrudt svaret, ikke spørgsmålet.|Ich habe auch einmal gefragt. Ich bereue die Antwort, nicht die Frage.
Eskild er flyttet ind|Eskild ist eingezogen
Begyndelsen|Der Anfang
Klokken svarer. Tal med Edda|Die Glocke antwortet. Sprich mit Edda
Landet, tidevandet og skibsbøgerne|Das Land, die Flut und die Logbücher
Ved landgangen til Flåden|Am Landungssteg zur Flotte
De falske fyr i Kahytterne|Die falschen Leuchtfeuer in den Kajüten
Hold ankerspillet|Halte die Ankerwinde
Bossen ved Klokkens ror|Der Boss am Ruder der Glocke
Controlleren er klar|Controller bereit
Controlleren er koblet fra|Controller getrennt
Du kan styre på skærmen imens|Du kannst solange auf dem Bildschirm steuern
Controller|Controller
Slå, tal og brug|Angreifen, reden und benutzen
Skift opgave|Quest wechseln
Vælg|Auswählen
Skift side|Seite wechseln
Forbundet:|Verbunden:
Ikke forbundet. Tænd den, og tryk på en af dens knapper.|Nicht verbunden. Schalte ihn ein und drücke eine seiner Tasten.
Tryk på en knap|Drücke eine Taste
Venstre pind går, og højre pind sigter.|Der linke Stick läuft, der rechte zielt.
Vælg en handling, og tryk på den knap, du vil bruge.|Wähle eine Aktion und drücke die Taste, die du dafür willst.
Byt A med B og X med Y|A mit B und X mit Y tauschen
Brug den, hvis knapperne gør det omvendte af det, der står.|Nutze das, wenn die Tasten das Gegenteil von dem tun, was dasteht.
Byt om på pindene|Sticks tauschen
Vibration i controlleren|Vibration im Controller
Knapsymboler|Tastensymbole
Venstre pind|Linker Stick
Højre pind|Rechter Stick
Gå og løb|Gehen und laufen
Peg, hvor du vil slå. Hold en evne nede imens for at sigte|Zeige, wohin du schlagen willst. Halte dabei eine Fertigkeit gedrückt, um zu zielen
Gå med venstre pind|Geh mit dem linken Stick
Hold en evneknap nede, og peg med højre pind. Evnen kommer, når du slipper|Halte eine Fertigkeitstaste gedrückt und zeige mit dem rechten Stick. Die Fertigkeit kommt, wenn du loslässt
Slå med den her, lige før fjenden rammer. Så vakler den|Nutze das, kurz bevor der Feind trifft. Dann taumelt er
Du er steget et niveau. Åbn dine evner, og vælg en|Du bist aufgestiegen. Öffne deine Fertigkeiten und wähle eine
En af dine evner kan nu virke på to måder. Åbn dine evner, og vælg|Eine deiner Fertigkeiten kann jetzt auf zwei Arten wirken. Öffne deine Fertigkeiten und wähle
Åbn dine evner. Der er et valg, der venter på dig|Öffne deine Fertigkeiten. Dort wartet eine Wahl auf dich
Her er du i sikkerhed. Tal med folk, og tag vejstenen ned igen|Hier bist du in Sicherheit. Rede mit den Leuten und nimm den Wegstein wieder hinab
Hvert syvende slag kaster et anker ned over den, du rammer.|Jeder siebte Treffer lässt einen Anker auf den Feind fallen, den du triffst.
Kommer du under halvt liv, lukker en skal sig om dig i tre sekunder. Den er klar igen efter tyve.|Fällst du unter die Hälfte deines Lebens, schließt sich drei Sekunden lang eine Schale um dich. Nach zwanzig ist sie wieder bereit.
Har du stået eller gået stille et øjeblik, rammer dit næste slag en ekstra gang, og fjenden svimler.|Hast du einen Moment stillgestanden oder bist leise gegangen, trifft dein nächster Schlag ein zweites Mal und betäubt den Feind.
Hver fjerde fjende, du fælder, slår en klokke. Klangen rammer alle i nærheden og gør dem svimle.|Jeder vierte Feind, den du tötest, schlägt eine Glocke an. Der Klang trifft alle in der Nähe und betäubt sie.
Hver tredje fjende, du fælder, efterlader et frø. Det springer ud, når den næste kommer for tæt på.|Jeder dritte Feind, den du tötest, hinterlässt einen Samen. Er platzt auf, wenn der nächste zu nahe kommt.
Når du ruller, bliver der et falsk lys tilbage. Det trækker fjenderne til sig, og så brister det.|Wenn du rollst, bleibt ein falsches Licht zurück. Es zieht Feinde an, und dann zerspringt es.
Hver fjerde evne sender en bølge ud til alle sider og giver dig noget af din mana igen.|Jede vierte Fertigkeit schickt eine Welle in alle Richtungen und gibt dir etwas Mana zurück.
Lodsens kniv|Lotsinnenmesser
Ankeret, der aldrig kom op|Der Anker, der nie hochkam
Pejlestaven|Peilstab
Kølens krumning|Krümmung des Kiels
Den sidste kurs|Der letzte Kurs
Den, der fandt havn|Die, die einen Hafen fand
Sugesnablen|Saugrüssel
Den udhulede skal|Die ausgehöhlte Schale
Det falske fyr|Das falsche Leuchtfeuer
Hætten fra havets bund|Haube vom Meeresgrund
Klokkens tunge|Zunge der Glocke
Listesko|Schleichschuhe
Gartnerens fingre|Gärtnerfinger
Kappen, der holder vejret|Der Umhang, der den Atem anhält
Den sidste udkig|Der letzte Ausguck
Han råbte, at der var land. Så blev der for meget af det.|Er rief, da sei Land. Dann wurde es zu viel davon.
Fyrpigen|Leuchtfeuermädchen
Hun holdt lyset tændt hver nat. Hun sagde aldrig til nogen, at det stod det forkerte sted.|Sie hielt das Licht jede Nacht am Brennen. Sie sagte nie jemandem, dass es am falschen Ort stand.
Ankerkongen|Ankerkönig
Hvert skib, der sank, gav den et anker mere at bære.|Jedes Schiff, das sank, gab ihm einen Anker mehr zu tragen.
Den våde brudgom|Der nasse Bräutigam
Han sejlede hjem til sit bryllup. Nogen venter på ham i mosen.|Er segelte heim zu seiner Hochzeit. Im Moor wartet jemand auf ihn.
Den, der vandede for meget|Der zu viel goss
Den får besked på at stoppe, når marken siger til. Marken siger aldrig til.|Er soll aufhören, wenn das Feld es sagt. Das Feld sagt es nie.
Drømmen uden ejer|Der Traum ohne Besitzer
Den leder efter den, der drømte den. De skiltes på et godt sted.|Er sucht den, der ihn geträumt hat. Sie trennten sich an einer schönen Stelle.
Den hvide sværm|Der weiße Schwarm
De fandt et lys, der ikke brændte dem. Nu passer de på det.|Sie fanden ein Licht, das sie nicht verbrannte. Jetzt bewachen sie es.
Den øverste rå|Die oberste Rah
Der er lys langs vejen på Vragkysten. Nogen har bygget huse af skibene.|An der Straße der Wrackküste brennt Licht. Jemand hat aus den Schiffen Häuser gebaut.
Vi spurgte, om der var land forude. Det var der. Jeg har gravet min løn ned ved ankeret.|Wir fragten, ob voraus Land sei. Da war welches. Ich habe meinen Lohn beim Anker vergraben.
Til den, der finder den her: Havet venter ikke på mig. Tag det, der ligger ved ankeret.|An den, der das hier findet: Das Meer wartet nicht auf mich. Nimm, was beim Anker liegt.
Kaptajnen siger, at klokken kalder os hjem. Jeg graver min ring ned ved ankeret, til jeg er sikker.|Der Kapitän sagt, die Glocke rufe uns heim. Ich vergrabe meinen Ring beim Anker, bis ich sicher bin.
Kære mor. Jeg kan gå hele vejen hjem nu. Jeg skal bare hente det, jeg gemte ved ankeret.|Liebe Mutter. Ich kann jetzt den ganzen Weg nach Hause gehen. Ich muss nur noch holen, was ich beim Anker versteckt habe.
Lydløst|Lautlos
Skallen lukker sig|Die Schale schließt sich
Ankeret står på dit lille kort|Der Anker ist auf deiner kleinen Karte
Kisten er groet til|Die Truhe ist zugewachsen
Den åbner sig, når vandet kommer|Sie öffnet sich, wenn das Wasser kommt
Havet har åbnet kisten|Das Meer hat die Truhe geöffnet
Den bliver ved med at være åben|Sie bleibt offen
Det lå her endnu|Es lag noch hier
Ingen har hentet det|Niemand hat es geholt
Klokkerne sover|Die Glocken schlafen
Gå helt stille hen til kisten. Så giver den mere|Geh ganz leise zur Truhe. Dann gibt sie mehr
Lysfrø|Lichtsamen
De flyver fra larm. Saml alle fem|Sie fliehen vor Lärm. Sammle alle fünf
Alle fem lysfrø|Alle fünf Lichtsamen
De slår rod i din hånd, og så er de væk|Sie schlagen Wurzeln in deiner Hand, und dann sind sie fort
Klokkerne sover endnu|Die Glocken schlafen noch
Lodsens lampeglas|Lotsinnenlampenglas
Nektarkolben|Der Nektarkolben
Alkymist|Alchemist
Kaster flasker, der reagerer med hinanden på jorden: ild tænder olie, og gift springer i luften. Hver tredje flaske er ild.|Wirft Kolben, die am Boden miteinander reagieren: Feuer entzündet Öl, und Gift explodiert. Jeder dritte Kolben ist Feuer.
Ildkolbe|Feuerkolben
En kolbe med ild. Den tænder olie og sprænger giftskyer.|Ein Kolben voller Feuer. Er entzündet Öl und sprengt Giftwolken.
Tre kolber|Drei Kolben
Du kaster tre kolber i en vifte.|Du wirfst drei Kolben in einem Fächer.
Vedvarende ild|Anhaltendes Feuer
Ilden bliver liggende og brænder i fire sekunder.|Das Feuer bleibt liegen und brennt vier Sekunden lang.
Tre kolber i en vifte, og ilden bliver liggende efter dem alle.|Drei Kolben in einem Fächer, und nach jedem bleibt das Feuer liegen.
Giftsky|Giftwolke
En sky af gift, der bliver hængende. Rammer du den med ild, springer den. Rammer du den med frost, bliver den til krystaller.|Eine Wolke aus Gift, die in der Luft hängt. Triffst du sie mit Feuer, explodiert sie. Triffst du sie mit Frost, wird sie zu Kristallen.
Krybende tåge|Kriechender Nebel
Skyen er større og kryber selv efter fjenderne.|Die Wolke ist größer und kriecht den Feinden von selbst hinterher.
Hosteanfald|Hustenanfall
Fjender i skyen hoster og må stå stille igen og igen.|Feinde in der Wolke husten und müssen immer wieder stehen bleiben.
Den store sky kryber efter fjenderne, og de hoster i den.|Die große Wolke kriecht den Feinden hinterher, und sie husten darin.
Frostkolbe|Frostkolben
En kolbe med frost. Den gør fjenderne stive af kulde et øjeblik og derefter langsomme.|Ein Kolben voller Frost. Er lässt Feinde kurz erstarren und macht sie danach langsam.
Glasskår|Glassplitter
Kolben splintres, og ti skår flyver ud til alle sider.|Der Kolben zersplittert, und zehn Scherben fliegen in alle Richtungen.
Rimtæppe|Raureifteppich
Jorden bliver liggende frossen i fem sekunder.|Der Boden bleibt fünf Sekunden lang gefroren.
Skårene flyver ud til alle sider, og jorden bliver liggende frossen.|Die Scherben fliegen in alle Richtungen, und der Boden bleibt gefroren.
Oliekolbe|Ölkolben
En pøl af olie, som fjenderne går langsomt i. Tænd den med ild.|Eine Lache aus Öl, in der Feinde nur langsam gehen. Entzünde sie mit Feuer.
Den store dunk|Der große Kanister
Pølen er meget større og ligger længere.|Die Lache ist viel größer und bleibt länger liegen.
Klæbrig olie|Klebriges Öl
Fjenderne hænger fast i olien, og den brænder hårdere.|Feinde bleiben im Öl kleben, und es brennt heftiger.
En stor pøl, som fjenderne hænger fast i.|Eine große Lache, in der Feinde kleben bleiben.
Stærkere bryg|Stärkeres Gebräu
+7 % skade og +2 % brændende skade pr. rang.|+7 % Schaden und +2 % Brandschaden pro Rang.
Fyrværkeri|Feuerwerk
En kasse med raketter. De finder selv fjenderne og tænder alt, de rammer.|Eine Kiste voller Raketen. Sie finden die Feinde von selbst und entzünden alles, was sie treffen.
Kanonslag|Kanonenschlag
Til sidst springer hele kassen.|Am Ende explodiert die ganze Kiste.
Lang lunte|Lange Lunte
Der er seks raketter mere i kassen.|In der Kiste sind sechs Raketen mehr.
Seks raketter mere, og til sidst springer hele kassen.|Sechs Raketen mehr, und am Ende explodiert die ganze Kiste.
Syrebad|Säurebad
Syre, der æder rustningen. De, der bliver ramt, tager 18 % mere skade i fem sekunder.|Säure, die sich durch die Rüstung frisst. Wer getroffen wird, erleidet fünf Sekunden lang 18 % mehr Schaden.
Kongevand|Königswasser
De tager 30 % mere skade i stedet.|Sie erleiden stattdessen 30 % mehr Schaden.
Syreregn|Säureregen
Det regner med syre på stedet tre gange.|Dreimal regnet es Säure auf die Stelle.
Kongevand regner ned tre gange.|Königswasser regnet dreimal herab.
Koncentrat|Konzentrat
+4 % skade og +1,5 % kritisk chance pr. rang.|+4 % Schaden und +1,5 % kritische Chance pro Rang.
De, der bliver ramt, er forgiftet i seks sekunder. Dør en af dem, springer smitten til tre andre.|Wer getroffen wird, ist sechs Sekunden lang vergiftet. Stirbt einer davon, springt die Ansteckung auf drei andere über.
Epidemi|Epidemie
Smitten springer også, mens de lever.|Die Ansteckung springt auch über, solange sie leben.
Bristefærdig|Zum Platzen voll
De smittede brister, når de dør, og rammer alle omkring sig.|Die Angesteckten platzen, wenn sie sterben, und treffen alle um sich herum.
Smitten springer, mens de lever, og de brister, når de dør.|Die Ansteckung springt über, solange sie leben, und sie platzen, wenn sie sterben.
Øvede fingre|Geübte Finger
+3 % angrebsfart og 1,5 % kortere ventetid pr. rang.|+3 % Angriffstempo und 1,5 % kürzere Abklingzeit pro Rang.
Hærdet mave|Abgehärteter Magen
+5 % liv og +4 rustning pr. rang.|+5 % Leben und +4 Rüstung pro Rang.
Styrkebryg|Stärketrank
Du tømmer flasken i én slurk og kaster den efter den nærmeste. I otte sekunder gør du 22 % mere skade og løber hurtigere.|Du leerst den Kolben in einem Zug und wirfst ihn auf den nächsten Feind. Acht Sekunden lang machst du 22 % mehr Schaden und läufst schneller.
Bjørneblod|Bärenblut
Du tager også 25 % mindre skade, så længe brygget virker.|Du erleidest außerdem 25 % weniger Schaden, solange der Trank wirkt.
Kviksølv|Quecksilber
Du kaster også hurtigere, og dine evner er hurtigere klar.|Du wirfst außerdem schneller, und deine Fertigkeiten sind früher wieder bereit.
Du tager mindre skade, kaster hurtigere, og dine evner er hurtigere klar.|Du erleidest weniger Schaden, wirfst schneller, und deine Fertigkeiten sind früher wieder bereit.
Krudttønde|Pulverfass
En tønde krudt med tændt lunte. Rammer du den med ild, før den selv springer, slår den endnu hårdere.|Ein Fass Schwarzpulver mit brennender Lunte. Triffst du es mit Feuer, bevor es von selbst hochgeht, trifft es noch härter.
Pestkolbe|Pestkolben
En tung, grøn tåge, der jager fjenderne og smitter alle, den rører.|Ein schwerer, grüner Nebel, der die Feinde jagt und jeden ansteckt, den er berührt.
Pyroman|Pyromane
Læg olie og gift ud, og sæt ild til det hele. Dine reaktioner når længere ud.|Leg Öl und Gift aus und setz alles in Brand. Deine Reaktionen reichen weiter.
Tønder, flammer og store brag|Fässer, Flammen und große Explosionen
Kort lunte|Kurze Lunte
Du gør 12 % mere skade mod det, der brænder, og dine tre reaktioner er 25 % større.|Du machst 12 % mehr Schaden gegen alles, was brennt, und deine drei Reaktionen sind 25 % größer.
Hele hylden|Das ganze Regal
I otte sekunder kaster du alt på hylden. Kolber med ild regner ned over fjenderne, og til sidst kommer det store brag.|Acht Sekunden lang wirfst du alles, was im Regal steht. Feuerkolben regnen auf die Feinde herab, und am Ende kommt der große Knall.
Skade mod brændende fjender|Schaden gegen brennende Feinde
Giftmester|Giftmeister
Smit den første, og lad resten klare sig selv. Forgiftede fjender er svage.|Steck den Ersten an, der Rest erledigt sich von selbst. Vergiftete Feinde sind schwach.
Gift, der breder sig af sig selv|Gift, das sich von selbst ausbreitet
Langsom gift|Langsames Gift
Forgiftede fjender tager 10 % mere skade og slår 12 % svagere.|Vergiftete Feinde erleiden 10 % mehr Schaden und schlagen 12 % schwächer zu.
Den grønne time|Die grüne Stunde
Tågen følger dig i otte sekunder. Alle, der kommer nær, bliver forgiftet, og til sidst bliver tågen til krystal og springer.|Der Nebel folgt dir acht Sekunden lang. Jeder, der dir nahe kommt, wird vergiftet, und am Ende wird der Nebel zu Kristall und zerspringt.
Skade mod forgiftede fjender|Schaden gegen vergiftete Feinde
Røgbombe|Rauchbombe
Knus en røgbombe for dine fødder lige før et slag. Fjenderne kan ikke se dig i røgen, og du løber hurtigere. Skud flyver tilbage.|Zerschlag kurz vor einem Treffer eine Rauchbombe vor deinen Füßen. Im Rauch sehen dich die Feinde nicht, und du läufst schneller. Schüsse fliegen zurück.
Den store blanding|Die große Mischung
Alt, hvad du har i tasken, på én gang. Først frost, så gift, og til sidst ild.|Alles, was du in der Tasche hast, auf einmal. Erst Frost, dann Gift und zuletzt Feuer.
Skrabet kolbe|Zerkratzter Kolben
Blyglas|Bleiglas
Den sorte retort|Die schwarze Retorte
Flasken uden bund|Der bodenlose Kolben
Et øjeblik efter falder der en ildkolbe mere det samme sted.|Einen Augenblick später fällt noch ein Feuerkolben auf dieselbe Stelle.
Det plettede forklæde|Die fleckige Schürze
Når en giftsky reagerer, bliver der en mindre sky tilbage.|Wenn eine Giftwolke reagiert, bleibt eine kleinere Wolke zurück.
Støvler med svedne såler|Stiefel mit versengten Sohlen
Når du ruller, taber du en pøl olie bag dig.|Wenn du rollst, verschüttest du eine Öllache hinter dir.
Den sidste patients navneskilt|Das Namensschild des letzten Patienten
Smitten springer til dobbelt så mange.|Die Ansteckung springt auf doppelt so viele über.
Flammehav!|Flammenmeer!
Brag!|Rumms!
Krystal!|Kristall!
Træd et skridt tilbage. Nej, to.|Geh einen Schritt zurück. Nein, zwei.
Hver eneste plante her står i mine bøger. Som gift.|Jede einzelne Pflanze hier steht in meinen Büchern. Als Gift.
Den svarede også mig. Den er meget præcis. Det er det værste ved den.|Mir hat es auch geantwortet. Es ist sehr genau. Das ist das Schlimmste daran.
Test: Alkymisten|Test: der Alchemist
Den anden helt til del 2. Figuren er lånt, til den rigtige bliver lavet. Prøv at kaste ild på olie og på gift, og frost på gift. Du spiller med en testhelt, og intet bliver gemt.|Der zweite Held für Teil 2. Die Figur ist geliehen, bis die richtige fertig ist. Wirf Feuer auf Öl und auf Gift und Frost auf Gift. Du spielst mit einem Testhelden, und nichts wird gespeichert.
Skibet letter snart|Das Schiff hebt sich gleich
Gå ind under det, når vandet er kommet|Geh darunter, sobald das Wasser da ist
Sandet er tørt|Der Sand ist trocken
Muslingerne har lukket sig. Vandet kommer igen|Die Muscheln haben sich geschlossen. Das Wasser kommt wieder
Vandet er på vej|Das Wasser kommt
Bliv på bredden, til det er gået igen|Bleib am Ufer, bis es wieder fort ist
Muslingerne er åbne|Die Muscheln sind offen
Skynd dig, før sandet er tørt|Beeil dich, bevor der Sand trocken ist
Fra Haabet|Von der Hoffnung
Hun sover|Sie schläft
Hun hører dig|Sie hört dich
Stå stille, til hun går videre|Steh still, bis sie weitergeht
En spire|Ein Keim
Stå helt stille ved den, til den tør komme op|Steh ganz still daneben, bis er sich heraustraut
Mand fra Haabet|Mann von der Hoffnung
Ragna|Ragna
Ingeborg|Ingeborg
Kan du høre dem knage? De ligger ikke godt.|Hörst du sie knarren? Sie liegen nicht gut.
Et skib skal have vand under sig. Ellers glemmer det, hvad det er.|Ein Schiff braucht Wasser unter sich. Sonst vergisst es, was es ist.
Jeg har mønterne i lommen. De er stadig våde. Det bliver de nok ved med.|Ich habe die Münzen in der Tasche. Sie sind immer noch nass. Das bleiben sie wohl auch.
Så du, hvor let det løftede sig? Femogtyve ton eg. Jeg byggede det godt.|Hast du gesehen, wie leicht es sich hob? Fünfundzwanzig Tonnen Eiche. Ich habe es gut gebaut.
Jeg tegner et nyt skib. Det skal have et bord, man kan spise ved, og ingen mønt.|Ich zeichne ein neues Schiff. Es bekommt einen Tisch, an dem man essen kann, und keine Münze.
Mønten under kølen|Die Münze unter dem Kiel
Jeg byggede de to skibe, der spærrer genvejene. Under kølen på hvert af dem slog jeg en sølvmønt fast, så de altid ville komme hjem.|Ich habe die zwei Schiffe gebaut, die die Abkürzungen versperren. Unter jedem Kiel habe ich eine Silbermünze befestigt, damit sie immer nach Hause kommen.
De kom hertil i stedet, og jeg tror, det er mønterne, der holder på dem.|Stattdessen kamen sie hierher, und ich glaube, es sind die Münzen, die sie festhalten.
Hver gang havet kommer, letter de et øjeblik. Så kan man nå ind under. Jeg er for gammel til at løbe. Er du?|Jedes Mal, wenn das Meer kommt, heben sie sich einen Augenblick. Dann kommt man darunter. Ich bin zu alt zum Rennen. Und du?
Vent på de tre slag og det ene. Når skibet letter, løber du. Når det synker igen, skal du være ude.|Warte auf die drei Schläge und den einen. Hebt sich das Schiff, dann lauf. Sinkt es wieder, musst du draußen sein.
Klogt. Jeg ville heller ikke kravle ind under noget, jeg selv har bygget.|Klug. Ich würde auch unter nichts kriechen, was ich selbst gebaut habe.
Lyt efter klokken. Skibet letter, når vandet kommer, og ikke et øjeblik før.|Horch auf die Glocke. Das Schiff hebt sich, wenn das Wasser kommt, und keinen Augenblick früher.
To mønter. Den ene har min fars tandmærker, for han stolede aldrig på sølv. Tag den her. Den sad på roret af det første skib, jeg byggede. Det kom altid hjem.|Zwei Münzen. Die eine hat die Zahnabdrücke meines Vaters, denn er hat Silber nie getraut. Nimm das hier. Es saß am Ruder des ersten Schiffs, das ich gebaut habe. Das kam immer nach Hause.
En sølvmønt|Eine Silbermünze
Hent sølvmønterne under de to skibe, mens havet løfter dem|Hol die Silbermünzen unter den zwei Schiffen hervor, während das Meer sie hebt
Mønten sidder løst. Den falder ned i din hånd, som om den har ventet.|Die Münze sitzt locker. Sie fällt dir in die Hand, als hätte sie gewartet.
Den anden mønt er varm. Over dig knager hele skibet, og så lyder det næsten som en sang.|Die zweite Münze ist warm. Über dir knarrt das ganze Schiff, und dann klingt es fast wie ein Lied.
Nikolaj|Nikolaj
Stå stille et øjeblik. Nej, gå bare. Den var alligevel tom.|Steh kurz still. Nein, geh ruhig. Sie war sowieso leer.
Muslingerne åbner sig, når havet lige er gået. Så lukker de igen og siger ikke mere den dag.|Die Muscheln öffnen sich, wenn das Meer gerade fort ist. Dann schließen sie sich wieder und sagen an dem Tag nichts mehr.
Hun græd. Så spurgte hun, hvorfor jeg lugtede af krabbe.|Sie hat geweint. Dann hat sie gefragt, warum ich nach Krabbe rieche.
Hun har den på, når hun fodrer hønsene. Jeg har aldrig set noget så fint.|Sie trägt sie, wenn sie die Hühner füttert. Ich habe noch nie etwas so Schönes gesehen.
Fjorten år for sent|Vierzehn Jahre zu spät
Da jeg friede, lovede jeg min kone en perlekæde. Det er fjorten år siden. Hun siger, at hun har glemt det. Det siger hun, hver gang vi ser en perlekæde.|Als ich um ihre Hand anhielt, versprach ich meiner Frau eine Perlenkette. Das ist vierzehn Jahre her. Sie sagt, sie habe es vergessen. Das sagt sie jedes Mal, wenn wir eine Perlenkette sehen.
Der ligger perler i renderne, lige når havet har trukket sig tilbage. Muslingerne står åbne, til sandet er tørt.|In den Rinnen liegen Perlen, gleich nachdem das Meer sich zurückgezogen hat. Die Muscheln stehen offen, bis der Sand trocken ist.
Mit knæ kan ikke løbe om kap med et hav. Kan dine?|Meine Knie können mit keinem Meer um die Wette laufen. Können deine es?
Stil dig på bredden, og vent på vandet. Når det er gået, har du et kvart minut.|Stell dich ans Ufer und warte auf das Wasser. Ist es fort, hast du eine Viertelminute.
Fjorten år er heller ikke så meget. Det siger hun også selv.|Vierzehn Jahre sind auch nicht so viel. Das sagt sie selbst.
Var du i renden, før sandet tørrede? Det er hele hemmeligheden.|Warst du in der Rinne, bevor der Sand trocken war? Das ist das ganze Geheimnis.
Fem! Så er der også til låsen. Hun kommer til at sige, at det ikke var nødvendigt. Og så kommer hun til at tage den på. Den her er fra mig. Den lå i en musling, der var alt for stor.|Fünf! Dann reicht es auch für den Verschluss. Sie wird sagen, das wäre nicht nötig gewesen. Und dann wird sie sie anlegen. Das hier ist von mir. Es lag in einer Muschel, die viel zu groß war.
En åben musling|Eine offene Muschel
Saml perler i renderne, lige når havet er gået|Sammle Perlen in den Rinnen, gleich nachdem das Meer fort ist
En musling så stor som en hånd. Perlen er lun, som om nogen lige har sluppet den.|Eine Muschel, so groß wie eine Hand. Die Perle ist warm, als hätte sie gerade erst jemand losgelassen.
Karen|Karen
Spørg mig ikke om noget. Jeg har fået nok af svar.|Frag mich nichts. Ich habe genug von Antworten.
Man kan få lov at spørge om alt herude. Det er derfor, man skal lade være.|Hier draußen darf man nach allem fragen. Genau deshalb soll man es lassen.
Tre køer og en båd. Han har også skrevet, hvem der skylder ham penge. Det er kun mig.|Drei Kühe und ein Boot. Er hat auch aufgeschrieben, wer ihm Geld schuldet. Das bin nur ich.
Jeg spurgte aldrig, hvad der lå i kisten. Det var det eneste spørgsmål, jeg manglede.|Ich habe nie gefragt, was in der Truhe liegt. Das war die einzige Frage, die mir fehlte.
Tre svar og tre kister|Drei Antworten und drei Truhen
Jeg spurgte stemmen ude ved klokken, om min far havde efterladt mig noget. "Ja," sagde den.|Ich habe die Stimme draußen bei der Glocke gefragt, ob mein Vater mir etwas hinterlassen hat. „Ja“, sagte sie.
Det ligger i en kiste, og der er tre. Jeg spurgte, om der er et anker ved den rigtige. "Ja." Om der brænder en lygte ved den. "Nej." Om der er noget farligt i de andre. "Ikke for mig."|Es liegt in einer Truhe, und davon gibt es drei. Ich fragte, ob bei der richtigen ein Anker liegt. „Ja.“ Ob eine Laterne bei ihr brennt. „Nein.“ Ob in den anderen etwas Gefährliches ist. „Nicht für mich.“
Så gik jeg. Vil du se efter?|Da bin ich gegangen. Siehst du für mich nach?
Et anker og ingen lygte. Den lyver aldrig. Det er det, der er så trættende ved den.|Ein Anker und keine Laterne. Sie lügt nie. Das ist ja das Ermüdende an ihr.
Så lader vi den stå. Far har også ventet længe på mig.|Dann lassen wir sie stehen. Vater hat auch lange auf mich gewartet.
Et anker ved kisten, og ingen lygte. Husk, at den mente begge dele.|Ein Anker bei der Truhe, und keine Laterne. Denk daran, dass sie beides gemeint hat.
En gældsbog! Han skyldte for tre køer og en båd. Den sagde, at han havde efterladt mig noget. Det passer jo! Men se, der var pakket noget ind i hans tørklæde. Tag det. Jeg beholder tørklædet.|Ein Schuldbuch! Er schuldete drei Kühe und ein Boot. Sie sagte, er hätte mir etwas hinterlassen. Stimmt ja auch! Aber schau, da war etwas in sein Halstuch gewickelt. Nimm es. Das Halstuch behalte ich.
En gammel kiste|Eine alte Truhe
Find den rigtige af de tre kister ud fra svarene|Finde mithilfe der Antworten die richtige der drei Truhen
Et anker, og ingen lygte. Kisten er ikke låst. Indeni ligger en tyk bog og et tørklæde.|Ein Anker, und keine Laterne. Die Truhe ist nicht verschlossen. Darin liegen ein dickes Buch und ein Halstuch.
Både et anker og en lygte. Kisten er tom, men noget har ligget og ventet ved den.|Ein Anker und auch eine Laterne. Die Truhe ist leer, aber etwas hat bei ihr gelegen und gewartet.
Her er kun lygten. Den er tændt af nogen, der gerne vil have besøg.|Hier ist nur die Laterne. Angezündet hat sie jemand, der gern Besuch hätte.
Magda|Magda
Kom ind i lyset. Så kan jeg se, om du trækker vejret.|Komm ins Licht. Dann sehe ich, ob du atmest.
Min far passede fyret. Nu er han gået ned til markerne for at sove, siger mor. Han kan sove fra alt.|Mein Vater hat den Leuchtturm gehütet. Jetzt ist er zu den Feldern hinuntergegangen, um zu schlafen, sagt Mutter. Er kann bei allem schlafen.
Jeg tænder lygten hver aften. I går kom der én til. Han takkede og gik videre.|Ich zünde die Laterne jeden Abend an. Gestern kam noch einer. Er bedankte sich und ging weiter.
Der er ingen, der går i ring dernede mere. Jeg har set på sporene.|Da unten läuft keiner mehr im Kreis. Ich habe mir die Spuren angesehen.
De tre fra Haabet|Die drei von der Hoffnung
Tre mænd fra Haabet går rundt i ring derude. De leder efter land, og hver gang de ser et lys, følger de det. Det har altid været det forkerte.|Drei Männer von der Hoffnung laufen da draußen im Kreis. Sie suchen Land, und jedes Mal, wenn sie ein Licht sehen, folgen sie ihm. Es war immer das falsche.
Tag min lygte. De går efter den, hvis du går, så de kan følge med. Før dem op til græsset.|Nimm meine Laterne. Sie folgen ihr, wenn du so gehst, dass sie mitkommen. Führ sie hinauf ins Gras.
Husk vandet. De er druknet én gang.|Denk an das Wasser. Sie sind schon einmal ertrunken.
Hold den højt. Og vend dig om en gang imellem. Det gør man, når man har nogen med.|Halt sie hoch. Und dreh dich ab und zu um. Das tut man, wenn man jemanden bei sich hat.
Så går jeg selv, når benene vil. Det har jeg sagt i en uge.|Dann gehe ich selbst, wenn die Beine wollen. Das sage ich seit einer Woche.
Står de stille, kan de ikke se lygten. Gå tilbage, så kommer de.|Bleiben sie stehen, können sie die Laterne nicht sehen. Geh zurück, dann kommen sie.
Jeg så lyset hele vejen herfra. Tre mand bag det, og så ingen. Nu ved de, hvordan det er at komme hjem. Giv mig dit våben, så sliber jeg det. Det har jeg lært af at pudse glas.|Ich habe das Licht von hier aus den ganzen Weg gesehen. Drei Mann dahinter, und dann keiner mehr. Jetzt wissen sie, wie es ist, nach Hause zu kommen. Gib mir deine Waffe, ich schleife sie. Das habe ich vom Glasputzen gelernt.
Før de tre druknede op til græsset med lygten|Führ die drei Ertrunkenen mit der Laterne hinauf ins Gras
Et lys. Et rigtigt lys.|Ein Licht. Ein richtiges Licht.
Først er der sand, og så er der græs. Det sagde min mor altid.|Erst kommt Sand, und dann kommt Gras. Das hat meine Mutter immer gesagt.
Hvor er lyset?|Wo ist das Licht?
Den første tager støvlerne af. Så de to andre. De går ud i græsset, og ingen af dem vender sig om.|Der erste zieht die Stiefel aus. Dann die zwei anderen. Sie gehen ins Gras hinaus, und keiner von ihnen dreht sich um.
Knud|Knud
Tal sagte. Hun sover. Hun går også, men hun sover.|Sprich leise. Sie schläft. Sie geht auch, aber sie schläft.
Min kone går i søvne. Jeg satte klokker på døren. Hun tog dem af og lagde dem pænt på bordet.|Meine Frau schlafwandelt. Ich habe Glöckchen an die Tür gehängt. Sie nahm sie ab und legte sie ordentlich auf den Tisch.
Der står en margerit i en kop på bordet. Vi taler ikke om den. Vi vander den bare.|Auf dem Tisch steht eine Margerite in einer Tasse. Wir reden nicht darüber. Wir gießen sie nur.
Hun sover hele natten nu. Det er mig, der ligger vågen og hører på det.|Sie schläft jetzt die ganze Nacht. Ich bin es, der wach liegt und zuhört.
Hvor Ragna går hen|Wohin Ragna geht
Hver aften står min kone op med lukkede øjne og går ud i kornet. Hun kommer hjem med jord under neglene og husker ingenting.|Jeden Abend steht meine Frau mit geschlossenen Augen auf und geht ins Korn hinaus. Sie kommt mit Erde unter den Nägeln zurück und weiß von nichts.
Jeg har prøvet at følge efter. Så træder jeg på en gren, og hun vågner og bliver så ked af det.|Ich habe versucht, ihr zu folgen. Dann trete ich auf einen Zweig, und sie wacht auf und ist so traurig.
Du går mere stille end mig. Se, hvor hun går hen. Men væk hende ikke.|Du gehst leiser als ich. Sieh nach, wohin sie geht. Aber weck sie nicht.
Hun går lige om lidt. Hold afstand, og løb ikke. Hun hører alt.|Sie geht gleich los. Halt Abstand und renn nicht. Sie hört alles.
Det er i orden. Hun plejer jo at komme hjem.|Das ist in Ordnung. Sonst kommt sie ja auch immer nach Hause.
Er hun standset? Så stå helt stille, til hun går videre.|Ist sie stehen geblieben? Dann steh ganz still, bis sie weitergeht.
Følg efter Ragna uden at vække hende|Folge Ragna, ohne sie zu wecken
Hvem der?|Wer da?
Ragna sætter sig på knæ. Midt i alt det visne korn står der en lille hvid margerit. Hun vander den af sine hænder og smiler med lukkede øjne.|Ragna kniet sich hin. Mitten in all dem welken Korn steht eine kleine weiße Margerite. Ragna gießt sie aus ihren Händen und lächelt mit geschlossenen Augen.
Fortæl Knud, hvad du så|Erzähl Knud, was du gesehen hast
Du så det. Hvad laver hun derinde om natten?|Du hast es gesehen. Was macht sie da drin in der Nacht?
Hun passer en margerit|Sie pflegt eine Margerite
En margerit? Dem havde hun i håret, da vi blev gift. Hun sagde engang, at hun savnede noget hernede, der bare var en blomst. Så fandt hun den altså selv. Tag det her. Det var hendes fars, og han ville have kunnet lide dig.|Eine Margerite? Die trug sie im Haar, als wir geheiratet haben. Sie sagte einmal, ihr fehle hier unten etwas, das einfach nur eine Blume ist. Dann hat sie sie also selbst gefunden. Nimm das hier. Es gehörte ihrem Vater, und er hätte dich gemocht.
Det skal hun selv fortælle dig|Das soll sie dir selbst erzählen
Så er det ikke noget slemt. Det kan jeg se på dig. Jeg spurgte hende ved morgenmaden, hvad hun drømte. Hun blev helt rød, og så tog hun mig i hånden og viste mig det. En margerit! Tag det her. Du kan holde på noget.|Dann ist es nichts Schlimmes. Das sehe ich dir an. Beim Frühstück habe ich sie gefragt, was sie geträumt hat. Sie wurde ganz rot, und dann nahm sie mich an der Hand und zeigte sie mir. Eine Margerite! Nimm das hier. Du kannst etwas für dich behalten.
Valborg|Valborg
Kan du nynne? Nej, lad være. Ikke her.|Kannst du summen? Nein, lass es. Nicht hier.
Jeg har sunget syv børn i søvn. Den ottende var min mand.|Ich habe sieben Kinder in den Schlaf gesungen. Das achte war mein Mann.
De sover nu. Også den lille, der altid skulle have et vers til.|Sie schlafen jetzt. Auch das Kleine, das immer noch eine Strophe wollte.
Jeg nynner den stadig. Så falder jeg i søvn midt i andet vers. Den virker altså.|Ich summe es noch immer. Dann schlafe ich mitten in der zweiten Strophe ein. Es wirkt also.
Vuggevisen|Das Wiegenlied
De fire fugleskræmsler derovre kan min vuggevise. Jeg sang den en aften, og de tog den. Nu ligger den i dem, og jeg kan ikke huske den mere.|Die vier Vogelscheuchen dort drüben können mein Wiegenlied. Ich habe es eines Abends gesungen, und sie haben es genommen. Jetzt liegt es in ihnen, und ich weiß es nicht mehr.
Hvis nogen spiller den for dem, falder hele den ende af marken til ro. De viser selv, hvordan den går.|Wenn es ihnen jemand vorspielt, kommt das ganze Ende des Feldes zur Ruhe. Sie zeigen selbst, wie es geht.
Tre vers, og hvert vers er lidt længere end det før. Sådan er det med vuggeviser. Ellers når børnene ikke at sove.|Drei Strophen, und jede ist ein bisschen länger als die vorige. So ist das mit Wiegenliedern. Sonst kommen die Kinder nicht zum Einschlafen.
Se, hvem af dem der lyser, og husk rækken. Gå så hen til dem i samme orden.|Schau, welche von ihnen leuchtet, und merk dir die Reihenfolge. Dann geh in derselben Reihenfolge zu ihnen.
Så bliver de vågne. Det er jeg også. Det skal nok gå.|Dann bleiben sie eben wach. Ich auch. Es wird schon gehen.
Kommer du i tvivl, så vent lidt. De spiller den gerne forfra.|Wenn du unsicher bist, warte ein wenig. Sie spielen es gern noch einmal.
Der var den! Jeg kunne høre den helt herfra, og jeg nåede at lukke øjnene i tredje vers. Tag de her. Jeg syede dem til min mand, og han brugte dem aldrig. Han sagde, at de var for fine.|Da war es! Ich konnte es bis hierher hören, und in der dritten Strophe habe ich sogar die Augen zugemacht. Nimm die hier. Ich habe sie für meinen Mann genäht, und er hat sie nie benutzt. Er sagte, sie seien zu schön.
Spil vuggevisen for de fire fugleskræmsler|Spiel den vier Vogelscheuchen das Wiegenlied vor
Se efter|Schau hin
Din tur|Du bist dran
Ikke den|Nicht die
Første vers|Erste Strophe
Andet vers|Zweite Strophe
De lukker øjnene, én efter én. Den sidste når at spille en enkelt tone til.|Sie schließen die Augen, eine nach der anderen. Die letzte schafft noch einen einzelnen Ton.
Esther|Esther
Kan du larme? Virkelig larme?|Kannst du Lärm machen? Richtigen Lärm?
Alle hvisker hernede. Jeg er gift med en fyrpasser. Vi råber.|Alle flüstern hier unten. Ich bin mit einem Leuchtturmwärter verheiratet. Wir brüllen.
Nu klager han over suppen. Det har jeg savnet sådan!|Jetzt beschwert er sich über die Suppe. Ach, wie habe ich das vermisst!
Han siger, at Magdas lygte trænger til en ny væge. Den trænger til ham.|Er sagt, Magdas Laterne braucht einen neuen Docht. Sie braucht ihn.
Min mand Gunder har passet fyr i tredive år. Han kan sove gennem storm, torden og mig. Så lagde han sig i et bed hernede, og nu har jeg prøvet alt.|Mein Mann Gunder hat dreißig Jahre lang Leuchttürme gehütet. Er schläft bei Sturm, bei Donner und bei mir. Dann legte er sich hier unten in ein Bett, und jetzt habe ich alles versucht.
Alle siger, at man skal fælde klokkeskræmslerne, før de slår det fjerde slag, for det vækker alting. Alting!|Alle sagen, man soll die Glockenscheuchen fällen, bevor sie den vierten Schlag schlagen, denn der weckt alles. Alles!
Der står et klokkeskræmsel lige ved siden af ham. Larm for det. Og lad det så være i fred.|Direkt neben ihm steht eine Glockenscheuche. Mach Lärm für sie. Und dann lass sie in Ruhe.
Slå ikke på det. Løb rundt om det! Og vær klar, for han er ikke den eneste, der vågner.|Schlag nicht darauf. Lauf darum herum! Und halt dich bereit, denn er ist nicht der Einzige, der aufwacht.
Så råber jeg lidt videre. Jeg har hele natten.|Dann brülle ich noch ein bisschen weiter. Ich habe die ganze Nacht.
Har du fældet det? Så kommer der et nyt. De skyder op som ukrudt.|Hast du sie gefällt? Dann kommt eine neue. Die schießen hoch wie Unkraut.
Hvad sagde hun? Nej, sig det ikke, så græder jeg. Tag den her. Gunder har sovet på den i to år, så den er varm.|Was hat sie gesagt? Nein, sag es nicht, sonst weine ich. Nimm das hier. Gunder hat zwei Jahre lang darauf geschlafen, also ist es warm.
Lad klokkeskræmslet ved Gunder slå det fjerde slag|Lass die Glockenscheuche bei Gunder den vierten Schlag schlagen
Klokkeskræmslet er faldet, og Gunder snorker videre. Der rejser sig allerede et nyt ved siden af ham.|Die Glockenscheuche ist gefallen, und Gunder schnarcht weiter. Neben ihm richtet sich schon eine neue auf.
Gunder sætter sig op. "Er det min vagt?" siger han. Så lytter han til klokken. "Den går for langsomt."|Gunder setzt sich auf. „Ist es meine Wache?“, sagt er. Dann lauscht er der Glocke. „Die geht zu langsam.“
Fortæl Magda, at hendes far er vågen|Erzähl Magda, dass ihr Vater wach ist
Er far vågen? Er du sikker? Du må ikke sige det, hvis du bare tror det.|Vater ist wach? Ganz sicher? Du darfst es nicht sagen, wenn du es nur glaubst.
Så står han for enden af trappen i morgen og siger, at jeg har pudset glasset forkert. Det har jeg glædet mig til i to år.|Dann steht er morgen unten an der Treppe und sagt, ich hätte das Glas falsch geputzt. Darauf freue ich mich seit zwei Jahren.
Han spurgte, om det var hans vagt|Er fragte, ob es seine Wache sei
Solvej|Solvej
Vil du se mine planter? Man kan ikke se dem endnu.|Willst du meine Pflanzen sehen? Man kann sie noch nicht sehen.
Jeg kan godt være stille. Jeg har været det én gang.|Ich kann schon still sein. Ich war es einmal.
Der kom en gulerod! Den smagte af jord og gulerod.|Es kam eine Karotte! Sie schmeckte nach Erde und Karotte.
Den ene var ikke en gulerod. Den vinkede. Den har jeg sat i en potte for sig selv.|Die eine war keine Karotte. Sie hat gewinkt. Ich habe sie in einen eigenen Topf gesetzt.
Jeg har plantet tre til. Kommer du og står stille i morgen?|Ich habe noch drei gepflanzt. Kommst du morgen und stehst still?
Tre almindelige frø|Drei gewöhnliche Samen
Jeg har plantet tre frø oppefra! Helt almindelige, uden lys i. Men de vil ikke op, når nogen larmer, og jeg larmer hele tiden. Mor siger, at jeg også larmer, når jeg sover.|Ich habe drei Samen von oben gepflanzt! Ganz gewöhnliche, ohne Licht drin. Aber sie wollen nicht hoch, wenn jemand Lärm macht, und ich mache immer Lärm. Mama sagt, ich mache auch Lärm, wenn ich schlafe.
Kan du stå stille? Helt, helt stille? Du skal stå ved dem, til de tør.|Kannst du stillstehen? Ganz, ganz still? Du musst bei ihnen stehen, bis sie sich trauen.
Der står et klokkeskræmsel tæt på hver af dem. De må ikke vågne!|Bei jedem von ihnen steht eine Glockenscheuche. Die dürfen nicht aufwachen!
Du må heller ikke klø dig på næsen. Det har jeg prøvet.|Du darfst dich auch nicht an der Nase kratzen. Das habe ich ausprobiert.
Så spørger jeg en sten. De er gode til det.|Dann frage ich einen Stein. Die können das gut.
Har du stået stille? Også med fødderne?|Hast du stillgestanden? Auch mit den Füßen?
De kom op! Alle tre! Jeg så det, og jeg skreg kun lidt. Du må få den her. Jeg fandt den, da jeg gravede efter orme.|Sie sind hochgekommen! Alle drei! Ich habe es gesehen, und ich habe nur ein bisschen geschrien. Du darfst das hier haben. Ich habe es gefunden, als ich nach Würmern gegraben habe.
Stå stille ved spirerne, til de kommer op|Steh still bei den Keimen, bis sie hochkommen
Den gemmer sig|Er versteckt sich
En grøn spids. Den ser sig om og bliver oppe.|Eine grüne Spitze. Sie sieht sich um und bleibt oben.
Den næste skubber en sten til side, helt forsigtigt.|Der nächste schiebt einen Stein zur Seite, ganz vorsichtig.
Den sidste kommer op og læner sig mod dit ben.|Der letzte kommt hoch und lehnt sich an dein Bein.
Birk|Birk
Den dømte|Verurteilter
Rakker|Schinder
Den, der vogtede vejen|Der den Weg bewachte
Tågeenke|Nebelwitwe
Ravneflok|Rabenschwarm
Den stod i køen, da de holdt op. Den venter stadig på sin tur.|Er stand in der Schlange, als sie aufhörten. Er wartet immer noch, bis er dran ist.
Kommer op af jorden, hvor ravnene sidder. Se efter dem, før du går videre.|Kommt aus der Erde, wo die Raben sitzen. Halte nach ihnen Ausschau, bevor du weitergehst.
Rakkeren bar dem op ad bakken. Ingen har sagt, at han kan gå hjem.|Er trug sie den Hügel hinauf. Niemand hat ihm gesagt, dass er nach Hause gehen darf.
Han er langsom. Gå om bag ham, når han løfter armene.|Er ist langsam. Geh hinter ihn, wenn er die Arme hebt.
Den skød dem, der løb. Nu løber der ikke flere.|Er schoss auf die, die wegliefen. Jetzt läuft keiner mehr.
Står langt væk i tågen. Tænd et fyrfad, så kan du se den.|Steht weit weg im Nebel. Entzünde ein Feuerbecken, dann siehst du ihn.
Hun kom hver dag for at se, om han hang der endnu.|Sie kam jeden Tag, um zu sehen, ob er noch dort hing.
De har spist godt på bakken i mange år.|Sie haben auf dem Hügel viele Jahre gut gefressen.
Dykker og flyver væk igen. Slå, når de er lige over dig.|Sie stoßen herab und fliegen wieder weg. Schlag zu, wenn sie direkt über dir sind.
Galgebakken|Galgenhügel
Ravnene ved altid, hvor der ligger nogen.|Die Raben wissen immer, wo jemand liegt.
Han hænger øksen på plads hver aften.|Er hängt die Axt jeden Abend an ihren Platz.
Gravernes lejr|Lager der Totengräber
De gravede om dagen. Om natten blev hullerne fyldt igen|Sie gruben am Tag. Nachts wurden die Löcher wieder gefüllt
Den store galge|Der große Galgen
Der er plads til ni. De stod i kø|Es ist Platz für neun. Sie standen Schlange
Dommerens tårn|Turm des Richters
Herfra sagde de navnene højt. Vinden tog dem|Von hier riefen sie die Namen. Der Wind nahm sie mit
De syv bure|Die sieben Käfige
Vinden drejer dem. Den er blevet god til det|Der Wind dreht sie. Darin ist er gut geworden
Den åbne grav|Das offene Grab
Den er gravet for stor. Nogen regnede med flere|Es wurde zu groß gegraben. Jemand rechnete mit mehr
Ligvognen|Der Leichenwagen
Hesten gik hjem. Vognen er stadig læsset|Das Pferd ging nach Hause. Der Wagen ist noch beladen
Ravnenes træ|Der Baum der Raben
Sæt dig under det. De siger til, hvis der kommer nogen|Setz dich darunter. Sie melden sich, wenn jemand kommt
Under rødderne|Unter den Wurzeln
Graverens skjul|Versteck des Totengräbers
Den niende grav|Das neunte Grab
Bødlens kælder|Keller des Henkers
Rebenes rum|Raum der Stricke
Ventesalen|Wartesaal
Bødlens stue|Stube des Henkers
Den ottende|Der Achte
De hængte syv den dag. Der var plads til en mere i graven.|Sieben hängten sie an diesem Tag. Im Grab war noch Platz für einen.
Den gamle ravn|Der alte Rabe
Den kan sige ét ord. Den siger det kun til dem, der skal dø.|Er kann ein Wort sagen. Er sagt es nur zu denen, die sterben werden.
Enken i hvidt|Die Witwe in Weiß
Hun tog ham ned med sine egne hænder. Så satte hun sig og ventede på, at han blev varm.|Sie nahm ihn mit ihren eigenen Händen herunter. Dann setzte sie sich und wartete, dass er warm wurde.
Nogen har skåret rebene ned på Galgebakken. De hænger ikke længere og svajer.|Jemand hat auf dem Galgenhügel die Stricke abgeschnitten. Sie hängen nicht mehr da und schaukeln.
Hver femte fjende, du fælder, kalder tre ravne ned over den næste.|Jeder fünfte Feind, den du besiegst, ruft drei Raben auf den nächsten herab.
Den, der aldrig ramte to gange|Die nie zweimal traf
Rebskæreren|Strickschneider
Dommerens stav|Stab des Richters
Fjeren og strengen|Feder und Sehne
Krogen fra galgen|Der Haken vom Galgen
Det sidste glas|Das letzte Glas
Bødlens hætte|Haube des Henkers
Den sidste bøddel|Der letzte Henker
Næste.|Der Nächste.
Jeg har talt forkert. Der er én tilbage.|Ich habe mich verzählt. Einer ist noch übrig.
Hvem hænger mig, når du er færdig?|Wer hängt mich, wenn du fertig bist?
Alle, der gav ham ordrer, er døde. Han hængte dem selv, da de bad om at måtte gå.|Alle, die ihm Befehle gaben, sind tot. Er hat sie selbst gehängt, als sie gehen wollten.
Når han løfter øksen op over hovedet, så stil dig ved et af bålene.|Wenn er die Axt über den Kopf hebt, stell dich an eines der Feuer.
Jeg hørte reb falde i nat. Det lød som regn.|Ich habe heute Nacht Stricke fallen hören. Es klang wie Regen.
Du har gjort noget ved den bakke. Ravnene er fløjet.|Du hast etwas mit diesem Hügel gemacht. Die Raben sind fort.
Du er dømt.|Dein Urteil ist gefallen.
Dommen|Das Urteil
Løb hen til et af bålene, før øksen falder|Lauf zu einem der Feuer, bevor die Axt fällt
Den, der bar dem op|Der sie hinauftrug
Der er en rakker på Galgebakken, som er større end de andre. Han bærer stadig nogen på ryggen, og de er holdt op med at sprælle for længe siden. Læg ham ned. Og læg dem ned bagefter, hvis du orker.|Auf dem Galgenhügel gibt es einen Schinder, der größer ist als die anderen. Er trägt immer noch jemanden auf dem Rücken, und der hat längst aufgehört zu zappeln. Leg ihn um. Und leg den anderen danach hin, wenn du es über dich bringst.
Bæreren|Der Träger
Var der nogen på ryggen? Nej. Sig det ikke. Her.|War da jemand auf seinem Rücken? Nein. Sag es nicht. Hier.
Pas på kanten. Den er ikke til dig.|Pass auf die Kante auf. Es ist nicht für dich.
Jeg graver. Nogen skal, og de andre er gået hjem.|Ich grabe. Jemand muss es tun, und die anderen sind nach Hause gegangen.
Der er stille om natten nu. Jeg hører kun min egen spade.|Nachts ist es jetzt still. Ich höre nur meinen eigenen Spaten.
Jeg har plantet lyng på dem alle sammen. Den gror af sig selv.|Ich habe auf allen Heidekraut gepflanzt. Es wächst von allein.
Syv grave, seks navne|Sieben Gräber, sechs Namen
De hængte syv på én dag. De syv sagde, at nogen havde svaret dem, og det måtte man ikke sige.|Sie hängten sieben an einem Tag. Die sieben sagten, jemand habe ihnen geantwortet, und das durfte man nicht sagen.
Seks af dem har jeg navne til. Den syvende gravede de ned uden et ord, og nu ligger der en sten uden noget på.|Für sechs habe ich Namen. Den siebten haben sie ohne ein Wort begraben, und nun liegt da ein Stein, auf dem nichts steht.
Nogen skar tegn i stolperne, mens de ventede. Find dem for mig. Jeg vil bare have det rigtigt.|Jemand hat Zeichen in die Pfosten geschnitzt, während sie warteten. Finde sie für mich. Ich will es nur richtig machen.
Tre stolper har fået kniven. Kig efter dem lige ved vejen.|Drei Pfosten haben das Messer gespürt. Such sie gleich neben dem Weg.
Så skriver jeg ingenting i dag heller.|Dann schreibe ich heute auch nichts.
Fandt du noget i træet?|Hast du etwas im Holz gefunden?
Find tegnene på stolperne|Finde die Zeichen an den Pfosten
Tegn i træet|Zeichen im Holz
Nogen har skåret et hus i træet. Der er røg fra skorstenen, og ved døren står der en meget lille person.|Jemand hat ein Haus ins Holz geschnitzt. Aus dem Schornstein kommt Rauch, und an der Tür steht ein sehr kleiner Mensch.
Her er huset igen. Nu er døren åben, og den lille er væk.|Hier ist wieder das Haus. Jetzt steht die Tür offen, und der kleine Mensch ist weg.
Et navn, skåret af en, der lige har lært bogstaverne: Liv.|Ein Name, geschnitzt von jemandem, der die Buchstaben gerade erst gelernt hat: Liv.
Fortæl Asta, hvad du fandt|Erzähl Asta, was du gefunden hast
Et barn. De skrev ikke, at det var et barn.|Ein Kind. Sie haben nicht geschrieben, dass es ein Kind war.
Hvad skal der stå på stenen?|Was soll auf dem Stein stehen?
Liv. Så står der det. Jeg skar det dybt, så regnen ikke kan tage det. Her. Den lå i jorden ved siden af hende, og den er for stor til hende. Den passer nok bedre til en voksen.|Liv. Dann steht das da. Ich habe es tief eingeschnitten, damit der Regen es nicht holen kann. Hier. Das lag neben ihr in der Erde und ist zu groß für sie. Einem Erwachsenen passt es wohl besser.
Tegn huset i stedet|Zeichne stattdessen das Haus
Med døren åben. Ja. Dem, der kan læse, må spørge, og dem, der ikke kan, forstår det godt. Her. Den lå i jorden ved siden af hende. Jeg tror, at nogen ville have givet hende den.|Mit offener Tür. Ja. Wer lesen kann, muss fragen, und wer es nicht kann, versteht es schon. Hier. Das lag neben ihr in der Erde. Ich glaube, jemand wollte es ihr schenken.
Stå stille. Du skræmmer dem.|Steh still. Du erschreckst sie.
Jeg fodrer ravnene. De har spist det, der var værre.|Ich füttere die Raben. Sie haben schon Schlimmeres gefressen.
Den siger det stadig. Men nu siger den det til mig om morgenen, og så er det næsten rart.|Er sagt es immer noch. Aber jetzt sagt er es morgens zu mir, und dann ist es fast schön.
Bødlen fodrede dem også. Det var det eneste pæne, nogen sagde om ham.|Der Henker hat sie auch gefüttert. Das war das einzig Nette, was man über ihn sagte.
Ravnen, der kan et ord|Der Rabe, der ein Wort kann
Jeg havde en ravn, der kunne sige “ja”. Ikke andet. Man kunne spørge den om hvad som helst.|Ich hatte einen Raben, der „Ja“ sagen konnte. Sonst nichts. Man konnte ihn alles fragen.
Folk gik helt herop for at spørge. Så begyndte de at hænge folk for det, den svarede.|Die Leute kamen den ganzen Weg herauf, um zu fragen. Dann fing man an, Leute für seine Antworten zu hängen.
Nu er den fløjet. Den slår sig ned, hvor nogen har spurgt den om noget. Find ud af, hvor den er.|Jetzt ist er weggeflogen. Er lässt sich dort nieder, wo ihn jemand etwas gefragt hat. Finde heraus, wo er ist.
Den mister fjer, når den er ked af det. Følg dem.|Er verliert Federn, wenn er traurig ist. Folge ihnen.
Nej. Det er også bare en fugl.|Nein. Es ist ja auch nur ein Vogel.
Den kommer ikke, når jeg kalder. Det har den aldrig gjort.|Er kommt nicht, wenn ich rufe. Das hat er nie getan.
Følg fjerene fra ravnen|Folge den Federn des Raben
Sorte fjer, én ad gangen. De ligger, som om nogen har lagt dem.|Schwarze Federn, eine nach der anderen. Sie liegen da, als hätte sie jemand hingelegt.
Fjerene holder op ved et reb, der er skåret over.|Die Federn enden an einem durchgeschnittenen Strick.
Hende, der spurgte|Die gefragt hat
Fæld hende, der har fanget ravnen|Besiege die, die den Raben gefangen hat
Fortæl Birk, at ravnen er fri|Sag Birk, dass der Rabe frei ist
Den kom hjem før dig. Den sidder deroppe og siger det igen.|Er war vor dir zu Hause. Er sitzt da oben und sagt es wieder.
Hvad spurgte hun den om, hende i tågen?|Was hat sie ihn gefragt, die im Nebel?
Om han var uskyldig|Ob er unschuldig war
Og den sagde ja. Selvfølgelig gjorde den det. Den siger altid ja. Men jeg kendte ham, og den havde ret. Tag det her. Det var hans, og nu ved vi, at det er ærligt.|Und er sagte Ja. Natürlich. Er sagt immer Ja. Aber ich kannte ihn, und der Rabe hatte recht. Nimm das hier. Es gehörte ihm, und jetzt wissen wir, dass es ehrlich ist.
Det vil du ikke vide|Das willst du nicht wissen
Nej. Det vil jeg nok ikke. Tak for det. Tag det her. Jeg har haft det i lommen så længe, at jeg har glemt, hvem det var fra.|Nein. Wohl nicht. Danke dafür. Nimm das hier. Ich trage es schon so lange in der Tasche, dass ich vergessen habe, von wem es war.
På Galgebakken hængte de dem, der sagde, at nogen havde svaret. Den yngste hed Liv.|Auf dem Galgenhügel hängten sie alle, die sagten, jemand habe geantwortet. Die Jüngste hieß Liv.
Et koldt fyrfad|Ein kaltes Feuerbecken
Et bur|Ein Käfig
Tågen viger for ilden|Der Nebel weicht dem Feuer
De døde kan ikke gemme sig, hvor det brænder. Der er et fyrfad ved hvert sted|Die Toten können sich nicht verstecken, wo es brennt. An jedem Ort steht ein Feuerbecken
Hele bakken brænder|Der ganze Hügel brennt
Tågen letter. Nu kan alle se, hvad der er sket her|Der Nebel lichtet sich. Jetzt können alle sehen, was hier geschah
Kom frem!|Kommt heraus!
Er det min tur?|Bin ich dran?
En stemme i buret|Eine Stimme im Käfig
Tak. Jeg havde talt til fire hundrede. Der står en kiste, som bødlen glemte. Jeg har kigget på den hele tiden.|Danke. Ich war schon bei vierhundert. Dort steht eine Truhe, die der Henker vergessen hat. Ich habe sie die ganze Zeit angesehen.
Ravnene letter|Die Raben fliegen auf
Der ligger nogen under dem. Gå udenom, eller gør dig klar|Unter ihnen liegt jemand. Geh außen herum oder mach dich bereit
Ravne, bure og kolde fyrfade i tågen|Raben, Käfige und kalte Feuerbecken im Nebel
Rebets krumning|Die Krümmung des Stricks
Silas|Silas
Kræmmer|Krämer
Den sidste mønt|Die letzte Münze
Timeglasset uden bund|Das Stundenglas ohne Boden
Støvler, der har gået for langt|Stiefel, die zu weit gingen
Kappen med de mange lommer|Der Mantel der vielen Taschen
Handsker med en hånd for meget|Handschuhe mit einer Hand zu viel
Hatten, der hilser|Der Hut, der grüßt
Lygten, der ikke var til salg|Die Laterne, die nicht zu verkaufen war
Blodets kvittering|Die Quittung des Blutes
Når du samler guld op, springer mønterne videre og rammer op til tre fjender.|Wenn du Gold aufhebst, springen die Münzen weiter und treffen bis zu drei Feinde.
Hver tolvte fjende, du fælder, gør alle dine evner klar igen.|Jeder zwölfte Feind, den du tötest, macht alle deine Fertigkeiten wieder bereit.
Jo længere du løber uden at stoppe, jo hårdere rammer dit næste slag. Op til tre gange så hårdt.|Je länger du läufst, ohne anzuhalten, desto härter trifft dein nächster Schlag. Bis zu dreimal so hart.
Hver anden eliksir, du drikker, er der stadig noget i flasken. Den bliver ikke brugt op.|Bei jedem zweiten Trank, den du trinkst, ist noch etwas in der Flasche. Er wird nicht verbraucht.
En hånd, ingen kan se, slår hvert andet sekund den svageste fjende tæt på dig.|Eine Hand, die niemand sieht, schlägt alle zwei Sekunden den schwächsten Feind in deiner Nähe.
Fjender, der får øje på dig, hilser først. De står stille et øjeblik. Bosser hilser ikke.|Feinde, die dich entdecken, grüßen zuerst. Sie stehen einen Moment still. Bosse grüßen nicht.
En lille lygte svæver efter dig. Fjender i dens lys tager 20 % mere skade.|Eine kleine Laterne schwebt hinter dir her. Feinde in ihrem Licht erleiden 20 % mehr Schaden.
Har du ikke mana nok til en evne, betaler du resten med lidt af dit liv.|Fehlt dir Mana für eine Fertigkeit, bezahlst du den Rest mit etwas von deinem Leben.
Godt, du kom. Jeg var ved at pakke.|Gut, dass du kommst. Ich wollte gerade packen.
Jeg kommer ikke tit, og jeg har aldrig mere end én ting med. Til gengæld finder du den ikke andre steder.|Ich komme nicht oft, und ich habe nie mehr als ein Ding dabei. Dafür findest du es nirgendwo sonst.
Så mødes vi igen. Vognen er tom, på nær én ting.|So sieht man sich wieder. Der Wagen ist leer, bis auf ein Ding.
Jeg gemte den til dig. Der var andre, der spurgte.|Ich habe es für dich aufgehoben. Andere haben danach gefragt.
Vent, til de er væk. Jeg handler ikke i larm.|Warte, bis sie weg sind. Bei Lärm handle ich nicht.
Pas godt på den. Der kommer ikke en til.|Pass gut darauf auf. Ein zweites gibt es nicht.
Som du vil. Så finder jeg noget andet til næste gang.|Wie du willst. Dann finde ich fürs nächste Mal etwas anderes.
Jeg har ikke mere. Sådan er det at have én ting.|Mehr habe ich nicht. So ist das, wenn man nur ein Ding hat.
Vi ses på en anden vej. Jeg ved ikke hvilken.|Wir sehen uns auf einem anderen Weg. Ich weiß nicht, auf welchem.
Der går en rundt og ligner mig. Han har for mange tænder.|Da läuft einer herum, der mir ähnlich sieht. Er hat zu viele Zähne.
Jeg bliver her lidt endnu. Hent dit guld, hvis du mangler noget.|Ich bleibe noch eine Weile. Hol dein Gold, falls dir welches fehlt.
Den løber ingen steder. Det gør jeg, men ikke i dag.|Es läuft nicht weg. Ich schon, aber nicht heute.
Se, hvad han har med|Ansehen, was er dabeihat
Find noget andet til næste gang|Finde fürs nächste Mal etwas anderes
Du hører en lille klokke|Du hörst ein Glöckchen
En kræmmer holder ved vejen et sted i landet|Ein Krämer hält irgendwo in diesem Land am Weg
På kredit|Auf Kredit
Forfra|Von vorn
Der er mere i den|Da ist noch was drin
Ridset i væggen: "Vandet taler højere end os. Her kan ingen høre, at vi er her."|In die Wand geritzt: „Das Wasser spricht lauter als wir. Hier kann niemand hören, dass wir da sind.“
Ridset i væggen: "Vi var ni, da jeg huggede den første dør. Vi lukkede den efter os og sov hele natten."|In die Wand geritzt: „Wir waren neun, als ich die erste Tür schlug. Wir schlossen sie hinter uns und schliefen die ganze Nacht.“
Ridset i væggen: "Den finder dem, der er alene. Derfor hugger jeg aldrig et rum til kun én."|In die Wand geritzt: „Sie findet die, die allein sind. Darum schlage ich nie einen Raum für nur einen.“
Ridset i væggen: "Min datter spørger, hvorfor vi altid bor bag vand. Jeg siger, at vi er fisk."|In die Wand geritzt: „Meine Tochter fragt, warum wir immer hinter Wasser wohnen. Ich sage, wir sind Fische.“
Ridset i væggen: "Drik af kilden. Den var her før dørene, og den er her, når vi er væk."|In die Wand geritzt: „Trink aus der Quelle. Sie war vor den Türen hier, und sie ist hier, wenn wir fort sind.“
Ridset i væggen: "Vi er syv nu. Anders gik ud for at høre, om det var holdt op."|In die Wand geritzt: „Wir sind jetzt sieben. Anders ging hinaus, um zu hören, ob es aufgehört hat.“
Ridset i væggen: "Hun hugger selv døre nu. Hendes er pænere end mine."|In die Wand geritzt: „Sie schlägt jetzt selbst Türen. Ihre sind schöner als meine.“
Ridset i væggen: "I nat sagde vandet mit navn. Jeg svarede ikke."|In die Wand geritzt: „Heute Nacht sagte das Wasser meinen Namen. Ich habe nicht geantwortet.“
Ridset i væggen: "Jeg bliver her. Hun tog hammeren med. To døre endnu, sagde hun."|In die Wand geritzt: „Ich bleibe hier. Sie hat den Hammer mitgenommen. Noch zwei Türen, sagte sie.“
Ridset i væggen: "Far. Det her er den sidste. Der er ingen tilbage at gemme, så den er til dig, der fandt den."|In die Wand geritzt: „Vater. Das hier ist die letzte. Es ist niemand mehr da, der sich verstecken muss, also gehört sie dir. Du hast sie gefunden.“
Du fandt en hemmelig dør|Du hast eine geheime Tür gefunden
Den stod bag vandet hele tiden|Sie war die ganze Zeit hinter dem Wasser
Rummet bag vandet|Der Raum hinter dem Wasser
Se dig omkring|Sieh dich um
Gå op igen, når du er klar|Geh wieder hinauf, wenn du bereit bist
Du drak af kilden|Du hast aus der Quelle getrunken
+1 % liv for altid|+1 % Leben für immer
Liv og mana er fyldt|Leben und Mana sind voll
Du har fundet alle ti døre|Du hast alle zehn Türen gefunden
Nu er der ingen, der gemmer sig mere|Jetzt versteckt sich niemand mehr
Rum bag vandfald|Räume hinter Wasserfällen
Klokken kaldte dig tilbage. Den kalder altid to gange.|Die Glocke hat dich zurückgerufen. Sie ruft immer zweimal.
Du faldt på mit gulv. Stenene husker din vægt.|Du bist auf meinem Boden gefallen. Die Steine erinnern sich an dein Gewicht.
Igen? Brødrene har allerede redt et leje til dig.|Schon wieder? Die Brüder haben dir bereits ein Lager bereitet.
Du lukkede mine øjne. Klokken åbnede dem igen.|Du hast mir die Augen geschlossen. Die Glocke hat sie wieder geöffnet.
Jeg har været død. Der var stille. Giv mig det igen.|Ich war tot. Es war still dort. Gib mir das zurück.
Tilbage på ambolten. Godt. Jeg var ikke færdig med at hamre.|Zurück auf dem Amboss. Gut. Ich war noch nicht fertig mit Hämmern.
Jeg har lige fejet din aske op. Nu skal jeg til det igen.|Ich hatte deine Asche gerade erst zusammengefegt. Jetzt muss ich von vorn anfangen.
Blødt jern kommer altid igen. Det lærer bare aldrig noget.|Weiches Eisen kommt immer wieder. Es lernt nur nie etwas.
Du slukkede mig. Men gløder kan man altid puste liv i.|Du hast mich gelöscht. Aber Glut lässt sich immer wieder anfachen.
Du slog mig i stykker. Hvem tror du er bedst til at smede ting sammen?|Du hast mich zerschlagen. Was glaubst du, wer Dinge am besten wieder zusammenschmiedet?
Du kom tilbage. Du tror, det var din egen idé.|Du bist zurückgekommen. Du glaubst, es war deine eigene Idee.
Dit hjerte tav næsten sidst. Jeg lyttede.|Dein Herz wäre letztes Mal fast verstummt. Ich habe gelauscht.
Hvor mange gange vil du dø for at høre mig?|Wie oft willst du sterben, um mich zu hören?
Troede du, der blev stille? Det var bare mig, der trak vejret.|Dachtest du, es sei still geworden? Ich habe nur Atem geholt.
Du gjorde mig tavs. Så talte du selv, og jeg lånte din stemme.|Du hast mich zum Schweigen gebracht. Dann hast du gesprochen, und ich lieh mir deine Stimme.
Havet gav dig tilbage. Det plejer at beholde, hvad det får.|Das Meer hat dich zurückgegeben. Sonst behält es, was es bekommt.
Du har stadig vand i lungerne. Jeg kan høre det.|Du hast noch Wasser in der Lunge. Ich kann es hören.
Sig dit navn denne gang. Sidst nåede jeg kun at høre bobler.|Sag diesmal deinen Namen. Letztes Mal hörte ich nur Blasen.
Du tog min krone. Tidevandet lagde den på mit hoved igen.|Du hast mir die Krone genommen. Die Flut hat sie mir wieder aufgesetzt.
Jeg lå så stille på bunden. Så hørte jeg dine skridt.|Ich lag so still auf dem Grund. Dann hörte ich deine Schritte.
"Der er du igen. Pladsen er stadig varm."|„Da bist du wieder. Der Platz ist noch warm.“
"Du holdt op med at trække vejret. Jeg talte sekunderne."|„Du hast aufgehört zu atmen. Ich habe die Sekunden gezählt.“
"Jeg hørte dig falde. Jeg hører det stadig."|„Ich habe dich fallen hören. Ich höre es noch immer.“
"Den stilhed, du gav mig, var ikke tom."|„Die Stille, die du mir gabst, war nicht leer.“
"Jeg har lært dine skridt udenad."|„Ich habe deine Schritte auswendig gelernt.“
Den kan lugte, at du er kommet igen. Æggene begynder at rokke.|Sie riecht, dass du wieder da bist. Die Eier beginnen zu wackeln.
Den slikker på gulvet dér, hvor du faldt.|Sie leckt den Boden, wo du gefallen bist.
Et nyt kuld er klækket. Ungerne ved godt, hvem du er.|Eine neue Brut ist geschlüpft. Die Jungen wissen genau, wer du bist.
Den går i en bue om dig. Den har lært noget.|Sie macht einen Bogen um dich. Sie hat etwas gelernt.
Jeg gav dig en grav ved siden af min. Du gik bare fra den.|Ich gab dir ein Grab neben meinem. Du bist einfach davongelaufen.
Knæl denne gang. Det er kortere vej ned.|Knie diesmal nieder. Dann ist der Weg nach unten kürzer.
Du lagde mig ned. Jeg har aldrig kunnet ligge stille.|Du hast mich niedergelegt. Ich konnte noch nie still liegen.
Låget igen! Får en konge da aldrig ro?|Schon wieder der Deckel! Hat ein König denn nie seine Ruhe?
Du døde. Jeg blev stående. Hvem af os er så skyggen?|Du bist gestorben. Ich blieb stehen. Wer von uns ist also der Schatten?
Jeg har øvet mig på dit fald. Vis mig det igen.|Ich habe deinen Sturz geübt. Zeig ihn mir noch einmal.
Så længe du står i lyset, står jeg her.|Solange du im Licht stehst, stehe ich hier.
Du slog dig selv ihjel. Mærkede du det slet ikke?|Du hast dich selbst erschlagen. Hast du es gar nicht gespürt?
Du faldt. Jeg bærer også dig, hvis jeg skal.|Du bist gefallen. Ich trage auch dich, wenn ich muss.
Jeg ville ikke ramme dig. Klokken er så tung.|Ich wollte dich nicht treffen. Die Glocke ist so schwer.
Jeg fik den sat. Så begyndte den at ringe igen.|Ich durfte sie absetzen. Dann begann sie wieder zu läuten.
Mine skuldre husker vægten. De rejste mig op.|Meine Schultern erinnern sich an die Last. Sie haben mich aufgerichtet.
Dit blod løb ned til den. Den har sovet lettere siden.|Dein Blut ist zu ihr hinabgelaufen. Seitdem schläft sie leichter.
Den kender din varme nu. Den var vågen, før du kom.|Sie kennt deine Wärme jetzt. Sie war wach, bevor du kamst.
Du fældede den. Stubben skød igen.|Du hast sie gefällt. Der Stumpf hat wieder ausgetrieben.
Rødder glemmer ikke. De vokser bare udenom.|Wurzeln vergessen nicht. Sie wachsen nur drum herum.
Der sidder stadig lidt af dig på min hånd. Det er størknet.|An meiner Hand klebt noch ein wenig von dir. Es ist erstarrt.
Er du ikke kølet af endnu? Det er jeg heller ikke.|Bist du noch nicht abgekühlt? Ich auch nicht.
Jeg var kold. Det var rart. Hvem tændte op under mig?|Ich war kalt. Das war schön. Wer hat unter mir Feuer gemacht?
Du knuste mig. Stykkerne flød bare sammen igen.|Du hast mich zerschmettert. Die Stücke sind einfach wieder zusammengeflossen.
Du gik over bord sidst. Billetten gælder ikke til hjemturen.|Letztes Mal bist du über Bord gegangen. Die Fahrkarte gilt nicht für die Rückfahrt.
Jeg har skrevet dig i bogen. Endnu en tur, og stadig ingen mønt.|Du stehst in meinem Buch. Noch eine Fahrt, und immer noch keine Münze.
Du sænkede mig. Det har havet også prøvet.|Du hast mich versenkt. Das hat das Meer auch schon versucht.
Et skib uden hav kan ikke gå ned. Det kan kaptajnen heller ikke.|Ein Schiff ohne Meer kann nicht untergehen. Sein Kapitän auch nicht.
Den slikker sig om munden. Den husker, hvordan du smager.|Es leckt sich das Maul. Es weiß noch, wie du schmeckst.
Den har ikke travlt. Den ved, hvordan det gik sidst.|Es hat keine Eile. Es weiß, wie es letztes Mal ausging.
Den bærer et ar, hvor du ramte. Den viser det frem.|Es trägt eine Narbe, wo du getroffen hast. Es zeigt sie dir.
Den knurrede, før du var inde. Den kender dine skridt.|Es knurrte, bevor du drinnen warst. Es kennt deine Schritte.
Solen gik ned over dig. Hvem gav dig lov til at stå op igen?|Die Sonne ist über dir untergegangen. Wer hat dir erlaubt, wieder aufzugehen?
Sandet havde allerede skjult dit navn.|Der Sand hatte deinen Namen schon bedeckt.
Solen går ned hver aften. Og hver morgen står jeg op.|Die Sonne geht jeden Abend unter. Und jeden Morgen stehe ich auf.
Du skylder mig en død. Jeg tager told af alt.|Du schuldest mir einen Tod. Ich nehme Zoll auf alles.
Der gror noget nu, hvor du faldt.|Wo du gefallen bist, wächst jetzt etwas.
Kommer du efter dit blod? Det har skoven drukket.|Kommst du wegen deines Blutes? Der Wald hat es getrunken.
Du huggede mig om. Jeg talte ringene, mens jeg ventede.|Du hast mich gefällt. Ich habe meine Ringe gezählt, während ich wartete.
Træer falder. Skoven bliver stående.|Bäume fallen. Der Wald bleibt stehen.
En stamgæst! Jeg har ikke engang nået at tørre din plads af.|Ein Stammgast! Ich bin noch nicht mal dazu gekommen, deinen Platz abzuwischen.
Du gik uden at betale sidst. Nå nej. Du blev båret ud.|Du bist letztes Mal gegangen, ohne zu zahlen. Ach nein. Man hat dich hinausgetragen.
Du smed værten ud af hans egen kro! Det koster en omgang.|Du hast den Wirt aus seinem eigenen Gasthaus geworfen! Das kostet eine Runde.
Jeg sagde jo, at vi aldrig lukker.|Ich sagte doch, wir schließen nie.
Du gik i stykker i den forkerte toneart. Vi tager den forfra.|Du bist in der falschen Tonart zerbrochen. Noch einmal von vorn.
Jeg har gemt lyden af dig. Den mangler en slutning.|Ich habe deinen Klang aufgehoben. Ihm fehlt ein Schluss.
Du knuste mig. Nu synger hvert skår for sig selv.|Du hast mich zerschlagen. Jetzt singt jede Scherbe für sich.
Et ekko kommer altid tilbage.|Ein Echo kommt immer zurück.
Referatet fra sidst: Den fremmede døde. Er der indvendinger?|Protokoll der letzten Sitzung: Fremder Besuch verstorben. Gibt es Einwände?
Du er på dagsordenen igen. Sagen er hurtig at behandle.|Du stehst wieder auf der Tagesordnung. Die Sache ist schnell erledigt.
Jeg er genvalgt. Der var ingen andre, der stillede op.|Ich wurde wiedergewählt. Sonst hat niemand kandidiert.
Én stemte for min død. Vi tæller om.|Eine Stimme war für meinen Tod. Wir zählen neu aus.
Du fik lov at dø. Hvorfor kom du tilbage?|Du durftest sterben. Warum bist du zurückgekommen?
Klokken slog for dig sidst. Hørte du det?|Letztes Mal hat die Glocke für dich geläutet. Hast du sie gehört?
Du gav mig ro. Så ringede de igen.|Du gabst mir Ruhe. Dann läuteten sie wieder.
Det var næsten forbi. Næsten er det værste ord, jeg kender.|Es war fast vorbei. Fast ist das schlimmste Wort, das ich kenne.
Jeg drak, hvad du spildte. Har du mere med?|Ich habe getrunken, was du vergossen hast. Hast du mehr dabei?
Du blev til jord et øjeblik. Det klædte dig.|Einen Moment lang warst du Erde. Es stand dir gut.
Du skar stammen over. Roden mærkede ingenting.|Du hast den Stamm durchtrennt. Die Wurzel hat nichts gespürt.
Du lagde mig i jorden. Hvor troede du, jeg kom fra?|Du hast mich unter die Erde gebracht. Was dachtest du, woher ich komme?
Dér er det, der manglede! Det løb bare fra gryden.|Da ist, was gefehlt hat! Es ist nur aus dem Topf davongelaufen.
Du var for sej sidst. Du skal koge længere.|Letztes Mal warst du zu zäh. Du musst länger kochen.
Du væltede min gryde! Nu må jeg begynde forfra!|Du hast meinen Topf umgestoßen! Jetzt muss ich von vorn anfangen!
Jeg faldt selv i suppen. Der manglede salt.|Ich bin selbst in die Suppe gefallen. Es fehlte Salz.
Er du her igen? Rebet er langt nok til to.|Du schon wieder? Das Seil reicht für zwei.
Du faldt helt til jorden. Du er heldig.|Du bist bis ganz auf den Boden gefallen. Du hast Glück.
Du skar mig ned. Nogen bandt knuden igen.|Du hast mich losgeschnitten. Jemand hat den Knoten neu gebunden.
Jeg rørte jorden et øjeblik. Den var blød.|Ich habe kurz den Boden berührt. Er war weich.
Dit lys gik ud sidst. Det blev ikke engang mørkere.|Letztes Mal ist dein Licht erloschen. Es wurde nicht einmal dunkler.
Du brænder igen. Det går over.|Du brennst wieder. Das geht vorbei.
Man kan ikke slukke en sol, der allerede er gået ud.|Eine Sonne, die schon erloschen ist, kann man nicht löschen.
Du bar lys herned sidst. Jeg spiste det.|Letztes Mal hast du Licht hierhergebracht. Ich habe es gegessen.
Du knækkede sidst. Så må vi hamre dig en gang til.|Letztes Mal bist du zerbrochen. Dann hämmern wir dich eben noch einmal.
Samme jern, samme revne. Jeg ved, hvor jeg skal slå.|Dasselbe Eisen, derselbe Riss. Ich weiß, wo ich zuschlagen muss.
Godt slag, det sidste. Jeg har rettet bulen ud.|Guter Schlag, der letzte. Ich habe die Beule ausgeklopft.
En god hammer overlever sin smed. Jeg er begge dele.|Ein guter Hammer überlebt seinen Schmied. Ich bin beides.
Du holdt op med at kæmpe imod vandet. Det var smukt.|Du hast aufgehört, gegen das Wasser zu kämpfen. Das war schön.
Der er plads til dig hernede. Det sagde jeg også sidst.|Hier unten ist Platz für dich. Das sagte ich schon letztes Mal.
Du lod mig drive op til lyset. Havet hentede mig hjem.|Du hast mich zum Licht hinauftreiben lassen. Das Meer hat mich heimgeholt.
Jeg er druknet før. Man vænner sig til det.|Ich bin schon einmal ertrunken. Man gewöhnt sich daran.
Du var her for lidt siden. Klokken var også tolv dengang.|Du warst vorhin schon hier. Da war es auch zwölf.
Jeg har skrevet dig i vagtbogen. Fundet død klokken tolv.|Ich habe dich ins Wachbuch eingetragen. Um zwölf tot aufgefunden.
Min vagt var slut. Så blev klokken tolv igen.|Meine Wache war zu Ende. Dann wurde es wieder zwölf.
Jeg faldt på min post. Ingen kom for at afløse mig.|Ich bin auf meinem Posten gefallen. Niemand kam, um mich abzulösen.
Jeg gemte dig så fint i isen. Hvem lukkede dig ud?|Ich hatte dich so schön im Eis verwahrt. Wer hat dich herausgelassen?
Du rystede så smukt sidst.|Letztes Mal hast du so schön gezittert.
Du smeltede mig. Det blev vinter igen.|Du hast mich geschmolzen. Es wurde wieder Winter.
Din varme sidder i mig endnu. Tag den tilbage.|Deine Wärme steckt noch in mir. Nimm sie zurück.
Du skreg en ren tone sidst. Jeg har ledt efter den siden.|Letztes Mal hast du einen reinen Ton geschrien. Seitdem suche ich ihn.
Et vers til? Det ender ligesom det forrige.|Noch eine Strophe? Sie endet wie die letzte.
Du knuste noget, der var knust i forvejen.|Du hast etwas zerbrochen, das schon zerbrochen war.
Du glemte et skår. Det var nok.|Du hast eine Scherbe übersehen. Das hat gereicht.
Du gik på grund sidst. Jeg har tændt et lys mere.|Letztes Mal bist du auf Grund gelaufen. Ich habe noch ein Licht angezündet.
Jeg mistede dig af syne. Nu har jeg dig på kursen igen.|Ich hatte dich aus den Augen verloren. Jetzt bist du wieder auf Kurs.
Du slukkede mit lys. Så lå skibene i mørke og kaldte.|Du hast mein Licht gelöscht. Da lagen die Schiffe im Dunkeln und riefen.
Jeg kom selv i havn. Der var ingen på kajen.|Ich bin selbst in den Hafen gekommen. Am Kai war niemand.
Den kommer op samme sted som sidst. Dér smagte det godt.|Er kommt an derselben Stelle hoch wie letztes Mal. Dort hat es geschmeckt.
Dybt nede bliver der gnavet i noget, du tabte.|Tief unten wird an etwas genagt, das du verloren hast.
Du flækkede den. Den har brugt tiden på at gro sammen.|Du hast ihn gespalten. Er hat die Zeit genutzt, um zusammenzuwachsen.
Planken under dig giver sig. Den har ikke glemt dine skridt.|Die Planke unter dir gibt nach. Er hat deine Schritte nicht vergessen.
Var du ikke død? Var du ikke død?|Warst du nicht tot? Warst du nicht tot?
Drømte du om mig? Hvordan endte det?|Hast du von mir geträumt? Wie ging es aus?
Slukkede du mig? Hvem tændte mig så?|Hast du mich gelöscht? Wer hat mich dann angezündet?
Hvor var jeg henne? Hvor var jeg henne?|Wo bin ich gewesen? Wo bin ich gewesen?
Der er kommet en lygte mere i den. Den lyser i din farve.|In ihr steckt eine Laterne mehr. Sie leuchtet in deiner Farbe.
Låget står på klem. Den har gemt plads til dig.|Der Deckel steht einen Spalt offen. Sie hat dir Platz gelassen.
En ny kande har åbnet sit låg. Den læner sig mod dig.|Eine neue Kanne hat ihren Deckel geöffnet. Sie neigt sich dir zu.
Den er sulten igen. Det var den også, da den faldt.|Sie hat wieder Hunger. Den hatte sie auch, als sie fiel.
Himmeldanser|Himmelstänzer
Lysulven|Der Lichtwolf
Himmelvæveren|Die Himmelsweberin
Lysulven er i din samling|Der Lichtwolf ist in deiner Sammlung
Himmelvæveren er i din samling|Die Himmelsweberin ist in deiner Sammlung
Den løber hen over himlen hele året. I nat løber den her.|Er läuft das ganze Jahr über den Himmel. Heute Nacht läuft er hier.
Hun væver lyset på himlen. I nat tabte hun en tråd.|Sie webt das Licht am Himmel. Heute Nacht hat sie einen Faden verloren.
Fæld et væsen, der kun kommer i nordlys|Erlege ein Wesen, das nur bei Nordlicht kommt
Noget danser i nordlyset|Etwas tanzt im Nordlicht
De gør intet, før du kommer for tæt på|Sie tun nichts, solange du Abstand hältst
Noget er trådt ud af nordlyset|Etwas ist aus dem Nordlicht getreten
Det står på kortet og går, når lyset går|Es steht auf der Karte und geht, wenn das Licht geht
Dansen er forbi|Der Tanz ist vorbei
De efterlod noget i sneen|Sie haben etwas im Schnee gelassen
Set ved {0}, kun i nordlys|Gesehen in der Gegend „{0}“, nur bei Nordlicht
Dig har jeg allerede streget ud. Læg dig ned igen.|Dich habe ich schon durchgestrichen. Leg dich wieder hin.
Rebet passede dig godt. Jeg har gemt det.|Der Strick stand dir gut. Ich habe ihn aufgehoben.
Du fældede mig. Dommen står stadig ved magt.|Du hast mich gefällt. Das Urteil gilt noch immer.
Øksen har fået et hak efter dig. Den glemmer ikke.|Die Axt hat eine Scharte von dir. Sie vergisst nicht.
Jake|Jake
Gogge|Gogge
Træner|Trainiert
En tung sten|Ein schwerer Stein
Ingen har løftet den|Niemand hat ihn je gehoben
Seks.|Sechs.
Syv.|Sieben.
Otte.|Acht.
En.|Eins.
To.|Zwei.
To en halv.|Zweieinhalb.
Brok, har du et øjeblik?|Brok, hast du kurz Zeit?
Sæt mig ned.|Lasst mich runter.
Jernet bliver koldt, mens I leger.|Das Eisen wird kalt, während ihr spielt.
Ikke nu igen.|Nicht schon wieder.
Han har taget på.|Er hat zugenommen.
Det er forklædet.|Das ist die Schürze.
Den har vi prøvet at løfte i to år.|Den versuchen wir seit zwei Jahren zu heben.
Den sad løs. Det var os, der løsnede den.|Der war locker. Wir haben ihn gelockert.
Med én hånd.|Mit einer Hand.
Jeg så det ikke. Så tæller det ikke.|Ich hab's nicht gesehen. Also zählt es nicht.
Gør det igen.|Mach das noch mal.
Nej. Lad være.|Nein. Lass es.
Var det ikke otte før?|War das nicht eben schon acht?
Jeg tæller kun de pæne.|Ich zähle nur die schönen.
Hvor mange var det?|Wie viele waren das?
Otte. Det er altid otte.|Acht. Es sind immer acht.
Nu er det din tur.|Jetzt bist du dran.
Jeg har lige talt. Det er også hårdt.|Ich hab gerade gezählt. Das ist auch anstrengend.
Er den ikke lidt let?|Ist das nicht etwas leicht?
Sig det igen, når du har fået luft.|Sag das noch mal, wenn du wieder Luft kriegst.
Jeg løfter den højest.|Ich hebe es am höchsten.
Du starter også højest oppe.|Du fängst auch am höchsten an.
Grenen er tungere i dag.|Der Ast ist heute schwerer.
Det er, fordi den er våd.|Weil er nass ist.
Er tønden tom?|Ist das Fass leer?
Den var fuld, da vi begyndte.|Als wir anfingen, war es voll.
Ved Brok, at vi har lånt hans ambolt?|Weiß Brok, dass wir seinen Amboss geliehen haben?
Han ved, at den er væk.|Er weiß, dass er weg ist.
Nu mangler vi kun noget tungere.|Jetzt fehlt uns nur noch etwas Schwereres.
Kig ikke på Brok. Han kan mærke det.|Schau nicht zu Brok. Er merkt das.
Kort vej op. Det kalder jeg teknik.|Kurzer Weg nach oben. Das nenne ich Technik.
Gogge tæller, og jeg løfter. Det passer os begge bedst.|Gogge zählt, ich hebe. So passt es uns beiden.
En mere. Der er altid en mere.|Noch eins. Es geht immer noch eins.
Jeg kan se helt til klostret herfra. Jake tager mit ord for det.|Ich kann von hier bis zum Kloster sehen. Jake glaubt mir das einfach.
Formen er i orden. Det er tallene, der driller.|Die Form stimmt. Nur die Zahlen machen Ärger.
Vil du tælle? Du skal bare stoppe ved otte.|Willst du zählen? Du musst nur bei acht aufhören.
Jake og Gogge|Jake und Gogge`};
