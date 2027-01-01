/* DREADKNELL på fransk. Hentes først, når sproget er valgt (sprog.js). Øverst står reglerne for navne, der sættes sammen, og nederst alle linjer som "dansk|fransk".
   Mellemrum foran : ; ! ? og % og inde i « » skrives som almindelige mellemrum her, og sprog.js gør dem faste. Navne og faste ord: kilder/sprog/ordliste.md */
ORD.fr={
  og:' et ',pct:'\u00a0',lille:1,tusind:'\u00a0',kolon:'\u00a0:',fast:s=>s.replace(/ ([:;!?»%])/g,'\u00a0$1').replace(/« /g,'«\u00a0'),
  // hankøn|hunkøn|flertal hankøn|flertal hunkøn. Én form: e og s lægges til efter behov
  af:{ed:['cruel|cruelle|cruels|cruelles','de Colère'],dmg:['tranchant','des Plaies'],hp:['vigoureux|vigoureuse|vigoureux|vigoureuses','de Vie'],mp:['lunaire','des Âmes'],arm:['durci','de Pierre'],crit:['perçant','de Précision'],cdm:['funeste','du Meurtre'],leech:['vampirique','de Sang'],as:['rapide','de Hâte'],ms:['agile','de Fuite'],str:['colossal|colossale|colossaux|colossales','de Force'],dex:['félin','de Ruse'],vit:['tenace','d\'Endurance'],ene:['savant','de Sagesse'],reg:['régénérant','de Guérison'],mf:['chanceux|chanceuse|chanceux|chanceuses','de Fortune'],cdr:['intemporel|intemporelle|intemporels|intemporelles','de Calme'],burn:['ardent','de Feu'],dodge:['spectral|spectrale|spectraux|spectrales','de Brume'],thorn:['épineux|épineuse|épineux|épineuses','d\'Épines'],sk:['magistral|magistrale|magistraux|magistrales','de Maîtrise']},
  mod:{Lynhurtig:'fulgurant',Knusende:'écrasant',Ubøjelig:'inflexible',Brændende:'brûlant',Frostbidt:'givré',Blodsugende:'sanguinaire',Tordnende:'tonnant',Skærmet:'protégé',Flygtig:'insaisissable',Sprængfarlig:'explosif|explosive|explosifs|explosives',Strålende:'rayonnant',Giftig:'venimeux|venimeuse|venimeux|venimeuses',Dragende:'happant',Mangfoldig:'multiple',Helende:'guérisseur|guérisseuse|guérisseurs|guérisseuses',Opildnende:'galvanisant',Genfødt:'ressuscité',Regnende:'pluvieux|pluvieuse|pluvieux|pluvieuses',Lænket:'enchaîné'},
  koen:s=>/^(Gants|Gantelets|Sabres|Gens)\b/i.test(s)?2:/^(Dagues|Lames|Bottes)\b/i.test(s)?3:/^(Épée|Hache|Faux|Capuche|Tunique|Cotte|Armure|Amulette|Araignée|Griffe|Sirène|Émeraude|Améthyste|Topaze|Partie)(?![\wéè])/i.test(s)?1:0,
  boej(a,g){const L=a.split('|');return L[1]?L[g]:a+(g%2&&!a.endsWith('e')?'e':'')+(g>1?'s':'')},
  ting(b,p,q){return b+' '+this.boej(this.af[p][0],this.koen(b))+(q?' '+this.af[q][1]:'')},
  udv(b,L){const g=this.koen(b);return storF(b)+' '+L.map(m=>this.boej(this.mod[m],g)).join(', ')},
  aeld(s){return s+' '+this.boej('antique',this.koen(s))},
  ra:['du Chagrin','de Cendre','de Sang','de la Nuit','d\'Os','d\'Ombre','de Mort','d\'Hiver','du Tombeau','de Fer','des Âmes','d\'Épines','du Mensonge','de Lune'],rb:['Morsure','Griffe','Chant','Tranchant','Gardien','Murmure','Serment','Étreinte','Flamme','Couronne','Croc','Appel','Essaim','Courroux'],
  raad:(a,b)=>b+' '+a,
  sten:{Flækket:'fêlé',Klar:'clair',Fejlfri:'parfait',Strålende:'rayonnant',Kongelig:'royal'},stenN(q,s){return s+' '+this.boej(this.sten[q],this.koen(s))},
  saet:{vogter:['Gardien des Cendres','du Gardien des Cendres',{h:'Heaume',a:'Haubert',g:'Gants',b:'Bottes'}],hvisken:['Murmure de l\'Abîme','du Murmure de l\'Abîme',{h:'Masque',g:'Poigne',m:'Signe',r:'Sceau'}],danser:['Danseur de la Nuit','du Danseur de la Nuit',{h:'Voile',a:'Tenue',g:'Doigts',b:'Souliers',r:'Anneau'}],portvagt:['Dernier Gardien de la Porte','du Dernier Gardien de la Porte',{h:'Visière',a:'Plastron',g:'Poings',b:'Pas',m:'Clé'}],doetre:['Filles des Cendres','des Filles des Cendres',{h:'Diadème',a:'Robe',b:'Sandales',m:'Larme',r:'Serment'}],gravkor:['Chœur des Tombes','du Chœur des Tombes',{h:'Crâne',a:'Robe',g:'Doigts',b:'Pieds',r:'Anneau'}],vindjaeger:['Chasseur du Vent','du Chasseur du Vent',{h:'Capuche',a:'Pourpoint',g:'Poigne',b:'Bottes',m:'Plume'}],arv:['Héritage des Forgerons','de l\'Héritage des Forgerons',{a:'Tablier',g:'Gants',m:'Chaîne',r:'Chevalière'}]},
  revT:{glemte:'oublié',druknede:'noyé',hule:'creux|creuse',sovende:'endormi',blinde:'aveugle',syvende:'septième',kolde:'froid',brændte:'brûlé',forseglede:'scellé',grådige:'avide',tavse:'silencieux|silencieuse',sorte:'noir'},
  revN:{grotte:'f Grotte',mine:'f Mine',hule:'f Caverne',have:'m Jardin',bro:'m Pont',borg:'f Forteresse',brønd:'m Puits',labyrint:'m Labyrinthe',katakombe:'f Catacombe',sal:'f Salle',katedral:'f Cathédrale',krypt:'f Crypte',passage:'m Passage',kælder:'f Cave'},
  rev(t,n){const[g,o]=this.revN[n].split(' '),a=this.boej(this.revT[t],g==='f'?1:0);return(g==='f'?'La ':'Le ')+(t==='syvende'?storF(a)+' '+o:o+' '+a)},
  // et navn midt i en sætning: kendeordet med lille, og de + le bliver du
  ind(f,v){if(v==='Ventbourg'&&/(^|\s)[Dd]ans $/.test(f))return[f.slice(0,-5)+(f.at(-5)==='D'?'À ':'à '),v];if(midt(f)&&/^(Le|La|Les|Ton|Ta) |^L['\']/.test(v))v=lilleF(v);
    const m=/(^|[\s(«])([Dd]e|[àÀ]) $/.exec(f);if(m){const d=m[2].toLowerCase()==='de',t=/^les? /.exec(v);if(t)return[f.slice(0,-m[2].length-1)+(d?t[0]==='le '?'du ':'des ':t[0]==='le '?'au ':'aux '),v.slice(t[0].length)];if(d&&VOKAL.test(v))return[f.slice(0,-2)+"'",v]}
    if(/(^|\s)[Qq]ue $/.test(f)&&VOKAL.test(v))return[f.slice(0,-2)+"'",v];return[f,v]},
  txt:`DREADKNELL|DREADKNELL
Askeporten|Porte-Cendre
Den sidste lejr før dybet.|Le dernier camp avant l'Abîme.
Askeklostret|L'Abbaye des Cendres
Brændte ruiner over vandfaldene.|Des ruines calcinées au-dessus des cascades.
De knuste haller|Les Salles brisées
Vandfaldsbroen|Le Pont des Cascades
Klagegangen|La Galerie des Lamentations
Abbedens krypt|La Crypte de l'Abbé
Glødedybet|Les Tréfonds ardents
Smedjen under verden.|La forge sous le monde.
Slaggebroerne|Les Ponts de Scories
Essen|La Forge
Lænkeværket|Le Hall des Chaînes
Smeltetronen|Le Trône en fusion
Klokkens bund|Le Fond de la Cloche
Her begyndte det.|C'est ici que tout a commencé.
Det endeløse dyb|L'Abîme sans fin
Ingen historie, ingen bund. Hver etage er sværere og giver bedre bytte.|Pas d'histoire, pas de fond. Chaque étage est plus dur et offre un meilleur butin.
Gravmarken|Les Champs des Tombes
Grave, kapeller og vejen op til klostret.|Des tombes, des chapelles et la route qui monte à l'abbaye.
Den døde skov|La Forêt morte
Træerne gror stadig. Bare ikke opad.|Les arbres poussent encore. Mais pas vers le haut.
Slaggemarken|Les Champs de Scories
Her løb smedjen over.|C'est ici que la forge a débordé.
Rugehulen|La Grotte aux Œufs
Noget har lagt æg under kapellet.|Quelque chose a pondu des œufs sous la chapelle.
Æggekammeret|La Chambre des Œufs
Kong Halds høj|Le Tertre du roi Hald
En konge, der aldrig lagde sig ned.|Un roi qui ne s'est jamais couché.
Højens gang|Le Couloir du Tertre
Kongens kammer|La Chambre du Roi
Spejlsalen|La Salle des Miroirs
Du er her allerede.|Tu es déjà ici.
Glasgangen|Le Couloir de Verre
Skjult hule|Grotte cachée
Den druknede kælder|La Cave noyée
Smuglernes hul|Le Trou des contrebandiers
Rævens grav|La Tanière du renard
Rodkælderen|La Cave aux racines
Svampegrotten|La Grotte aux champignons
Under den væltede eg|Sous le chêne abattu
Den kolde skorsten|La Cheminée froide
Slaggelommen|La Poche de scories
Smedens gemme|La Cachette du forgeron
Prøvebanen|Le Terrain d'entraînement
Her kan du øve dig. Intet tæller med.|Ici, tu peux t'entraîner. Rien ne compte.
Intet tæller med her|Rien ne compte ici
Dagens prøve|Épreuve du jour
Etage {0}|Étage {0}
Prøve {0} af 3|Épreuve {0} sur 3
Sjæleløs|Sans-âme
Glødeedderkop|Araignée de braise
Kultist|Cultiste
Gravskytte|Archer des tombes
Klagegenfærd|Spectre gémissant
Gravvogter|Gardien des tombes
Smeltegolem|Golem en fusion
Dødemaner|Nécromant
Skjolddrager|Porte-bouclier
Gravløber|Coureur des tombes
Slaggebarn|Rejeton de scories
Klagesanger|Chantre funèbre
Skattetyven|Voleur de trésor
Abbed Morvar|L'abbé Morvar
Kharn Smeltefyrste|Kharn, seigneur de la Fonte
Stemmen i dybet|La Voix de l'Abîme
Stemmen|La Voix
Æggemoderen|La Mère des Œufs
Kong Hald|Le roi Hald
Skyggen af dig|Ton Ombre
Den sultne Asger|Asger l'Affamé
Rane Knoglekæbe|Rane Mâchoire-d'Os
Søster Sod|Sœur Suie
Bue-Birthe|Birthe la Corde
Den tredje bror|Le Troisième Frère
Halvard Uden Hoved|Halvard Sans-Tête
Mor Mørke|Mère Ténèbres
Ligtoget|Le Cortège funèbre
Det kaldte|L'Invoqué
Vogteren af {0}|Le Gardien : {0}
Herolden|Le Héraut
Skyggevæver|Tisseur d'Ombres
Hurtig snigmorder med to krumme klinger. Rammer mange gange og forsvinder i skyggerne.|Un assassin rapide aux deux lames courbes. Il frappe sans relâche et disparaît dans les ombres.
Klinge|Lame
Skygge|Ombre
Instinkt|Instinct
Skyggehvirvel|Tourbillon d'ombre
Drej rundt og skær alle omkring dig.|Tournoie et tranche tous ceux qui t'entourent.
Sugende hvirvel|Tourbillon dévorant
Trækker fjender ind til dig og heler dig, når du rammer.|Attire les ennemis vers toi et te soigne quand tu touches.
Kastet hvirvel|Tourbillon lancé
Hvirvlen flyver frem og bliver stående i to sekunder, mens du selv kæmper videre.|Le tourbillon file droit devant et reste en place deux secondes pendant que tu continues le combat.
Dolkeregn|Pluie de dagues
Kast en vifte af dolke, der går gennem fjender.|Lance un éventail de dagues qui traversent les ennemis.
Nålekrans|Couronne d'aiguilles
Dolkene flyver ud til alle sider på én gang.|Les dagues partent dans toutes les directions à la fois.
Hjemvendte dolke|Dagues fidèles
Dolkene vender om og rammer igen på vejen tilbage. Hver dolk, du griber, giver mana.|Les dagues font demi-tour et frappent encore au retour. Chaque dague rattrapée rend du mana.
Klingestorm|Tempête de lames
En lang hvirvel, hvor du frit kan gå.|Un long tourbillon pendant lequel tu te déplaces librement.
Stormens øje|Œil de la tempête
Trækker fjender ind. Hvert drab gør stormen længere.|Attire les ennemis. Chaque ennemi tué prolonge la tempête.
Løssluppen storm|Tempête déchaînée
Stormen jager selv fjenderne i fem sekunder, mens du gør noget andet.|La tempête traque seule les ennemis pendant cinq secondes pendant que tu fais autre chose.
Hvæssede klinger|Lames affûtées
+7 % skade pr. rang.|+7 % de dégâts par rang.
Hurtige hænder|Mains rapides
+6 % angrebsfart pr. rang.|+6 % de vitesse d'attaque par rang.
Skyggespring|Bond d'ombre
Spring til en fjende, og ram alle ved landingen.|Bondis sur un ennemi et frappe tout le monde à l'atterrissage.
Blodspring|Bond de sang
Dræber du en fjende, når du lander, kan du springe igen med det samme.|Si tu tues un ennemi à l'atterrissage, tu peux rebondir aussitôt.
Efterladt skygge|Ombre abandonnée
En skygge bliver stående, hvor du var. Den lokker fjenderne til sig og eksploderer.|Une ombre reste là où tu étais. Elle attire les ennemis et explose.
Mørk nova|Nova noire
En bølge af mørke, der gør fjender langsomme.|Une vague de ténèbres qui ralentit les ennemis.
Frossen nat|Nuit glacée
Fjenderne fryser helt fast i halvandet sekund.|Les ennemis restent gelés sur place une seconde et demie.
Tre bølger|Trois vagues
Tre bølger efter hinanden. Hver er større end den forrige.|Trois vagues à la suite. Chacune est plus grande que la précédente.
Skyggetvilling|Jumeau d'ombre
En skygge af dig selv kæmper med i 12 sekunder.|Une ombre de toi-même combat à tes côtés pendant 12 secondes.
To skygger|Deux ombres
To tvillinger i stedet for én. De slår lidt svagere.|Deux jumeaux au lieu d'un. Ils frappent un peu moins fort.
Spejlbillede|Reflet
Tvillingen gør dine andre evner efter med halv styrke.|Le jumeau imite tes autres compétences à mi-puissance.
Dødsmærke|Marque de mort
+14 % kritisk skade pr. rang.|+14 % de dégâts critiques par rang.
Smidighed|Souplesse
+3 % undvigelse og +2 % fart pr. rang.|+3 % d'esquive et +2 % de vitesse par rang.
Blodtørst|Soif de sang
Du heles for 1 % af din skade pr. rang.|Tu te soignes de 1 % de tes dégâts par rang.
Rusens mester|Maître de la frénésie
Din combo giver 12 % mere skadebonus pr. rang.|Ton combo donne 12 % de bonus de dégâts en plus par rang.
Dræberblik|Œil du tueur
+4 % kritisk chance pr. rang.|+4 % de chances de critique par rang.
Gravridder|Chevalier des Tombes
Tungt pansret kriger med skjold og hellig ild. Tåler meget og slår hårdt.|Un guerrier en armure lourde, armé d'un bouclier et du feu sacré. Il encaisse beaucoup et frappe fort.
Våben|Arme
Tro|Foi
Panser|Armure
Skjoldstød|Coup de bouclier
Stød skjoldet frem, og lam fjenderne foran dig.|Frappe du bouclier et étourdis les ennemis devant toi.
Stormløb|Charge
Løb gennem fjenderne, og vælt dem omkuld.|Fonce à travers les ennemis et renverse-les.
Gravhammer|Marteau tombal
Et slag i jorden, der ryster hele rummet.|Un coup au sol qui fait trembler toute la salle.
Tunge slag|Coups lourds
+8 % skade pr. rang.|+8 % de dégâts par rang.
Kampraseri|Rage de bataille
+5 % angrebsfart og +2 % kritisk pr. rang.|+5 % de vitesse d'attaque et +2 % de critique par rang.
Hellig ild|Feu sacré
Flammer brænder omkring dig og følger med.|Des flammes brûlent autour de toi et te suivent.
Krigsråb|Cri de guerre
Mere skade, rustning og fart i 9 sekunder.|Plus de dégâts, d'armure et de vitesse pendant 9 secondes.
Himmelsøjle|Pilier céleste
Lyssøjler slår ned over fjenderne.|Des piliers de lumière s'abattent sur les ennemis.
Helligt våben|Arme sacrée
Dine slag brænder for 8 % af skaden pr. rang.|Tes coups brûlent pour 8 % des dégâts par rang.
Jernhud|Peau de fer
+7 rustning pr. rang.|+7 d'armure par rang.
Stålvilje|Volonté d'acier
+7 % liv pr. rang.|+7 % de vie par rang.
Tornepanser|Armure d'épines
Fjender, der rammer dig, tager 25 % af din skade pr. rang.|Les ennemis qui te touchent subissent 25 % de tes dégâts par rang.
Genopretning|Récupération
+1,5 liv i sekundet pr. rang.|+1,5 vie par seconde par rang.
Askeheks|Sorcière des Cendres
Kaster ild, is og lyn på afstand og kalder de døde til hjælp. Stærk, men skrøbelig.|Lance le feu, la glace et la foudre à distance et appelle les morts à l'aide. Puissante, mais fragile.
Ild|Feu
Is og lyn|Glace et foudre
Død|Mort
Ildkugle|Boule de feu
En kugle af ild, der eksploderer.|Une boule de feu qui explose.
Meteor|Météore
Kald en brændende sten ned fra mørket.|Fais tomber une pierre ardente des ténèbres.
Askestorm|Tempête de cendres
Ild regner over et stort område.|Une pluie de feu s'abat sur une vaste zone.
Glød|Braise
+6 % skade og 4 % brandskade pr. rang.|+6 % de dégâts et 4 % de dégâts de brûlure par rang.
Hurtig tunge|Langue agile
+5 % kastefart og 4 % kortere ventetid pr. rang.|+5 % de vitesse d'incantation et recharge 4 % plus courte par rang.
Isnova|Nova de glace
En ring af is, der gør fjender langsomme.|Un anneau de glace qui ralentit les ennemis.
Kædelyn|Chaîne d'éclairs
Lyn, der springer fra fjende til fjende.|Des éclairs qui sautent d'ennemi en ennemi.
Isgrav|Tombeau de glace
Et felt af is, der bremser og skader.|Un champ de glace qui ralentit et blesse.
Isnende blik|Regard glacial
+3 % kritisk chance og +6 % kritisk skade pr. rang.|+3 % de chances de critique et +6 % de dégâts critiques par rang.
Rejs knogler|Lever les os
Et skelet kæmper for dig i 22 sekunder.|Un squelette combat pour toi pendant 22 secondes.
Sjælebrønd|Puits des âmes
+14 mana og +1 mana i sekundet pr. rang.|+14 de mana et +1 mana par seconde par rang.
Askeskjold|Bouclier de cendre
+5 % liv og +5 rustning pr. rang.|+5 % de vie et +5 d'armure par rang.
Dødshøst|Moisson de mort
Hvert drab giver 3 liv og 3 mana pr. rang.|Chaque ennemi tué rend 3 vie et 3 mana par rang.
Skyggeparade|Parade d'ombre
Løft klingerne lige før et slag. Slaget preller af, fjenden vakler, og du slår igen. Skud flyver tilbage.|Lève tes lames juste avant un coup. Il ricoche, l'ennemi chancelle et tu ripostes. Les projectiles repartent.
Skjoldmur|Mur de boucliers
Stå bag skjoldet et øjeblik og tag næsten ingen skade. Løfter du det lige før et slag, vakler fjenden.|Tiens-toi un instant derrière ton bouclier et ne subis presque aucun dégât. Lève-le juste avant un coup et l'ennemi chancelle.
Askeslør|Voile de cendre
Et slør af aske tager næste slag og kaster fjenderne tilbage. Skud flyver tilbage.|Un voile de cendre absorbe le prochain coup et repousse les ennemis. Les projectiles repartent.
Tusind skygger|Mille ombres
Du bliver til skygge og skærer dig gennem alle fjender omkring dig. Intet kan ramme dig imens.|Tu deviens une ombre et tranches tous les ennemis autour de toi. Rien ne peut t'atteindre pendant ce temps.
Dommens klokke|Cloche du Jugement
Tre klokkeslag ryster jorden, hvert større end det forrige. Du heles for 30 % af dit liv.|Trois coups de cloche font trembler le sol, chacun plus grand que le précédent. Tu récupères 30 % de ta vie.
Askens time|L'Heure des Cendres
Himlen falder ned. Ild rammer fjenderne omkring dig i tre sekunder.|Le ciel s'écroule. Le feu frappe les ennemis autour de toi pendant trois secondes.
Almindelig|Commun
Magisk|Magique
Sjælden|Rare
Sæt|Ensemble
Unik|Unique
Hjelm|Casque
Rustning|Armure
Handsker|Gants
Støvler|Bottes
Amulet|Amulette
Ring|Anneau
Krumme dolke|Dagues courbes
Natklinger|Lames nocturnes
Afgrundssabler|Sabres abyssaux
Langsværd|Épée longue
Stridsøkse|Hache de guerre
Bøddelsværd|Épée de bourreau
Askestav|Bâton de cendre
Runestav|Bâton runique
Dybets stav|Bâton de l'Abîme
Læderhætte|Capuche de cuir
Jernhjelm|Heaume de fer
Kronehjelm|Heaume couronné
Læderkofte|Tunique de cuir
Ringbrynje|Cotte de mailles
Pladepanser|Armure de plates
Læderhandsker|Gants de cuir
Jernhandsker|Gantelets de fer
Rejsestøvler|Bottes de voyage
Jernstøvler|Bottes de fer
Rustne klinger|Lames rouillées
skade|dégâts
% skade|% de dégâts
liv|vie
% liv|% de vie
mana|mana
rustning|armure
% kritisk chance|% de chances de critique
% kritisk skade|% de dégâts critiques
% livsdræn|% de vol de vie
% angrebsfart|% de vitesse d'attaque
% fart|% de vitesse
styrke|force
behændighed|dextérité
udholdenhed|vitalité
energi|énergie
liv i sekundet|vie par seconde
% flere fund|% de trouvailles
% kortere ventetid|% de recharge en moins
% brandskade|% de dégâts de brûlure
% undvigelse|% d'esquive
% torne|% d'épines
til alle lærte evner|à toutes les compétences apprises
% guld|% d'or
mana i sekundet|mana par seconde
% combo-bonus|% de bonus de combo
liv og mana pr. drab|vie et mana par ennemi tué
kritisk chance|chances de critique
kritisk skade|dégâts critiques
livsdræn|vol de vie
angrebsfart|vitesse d'attaque
fart|vitesse
flere fund|trouvailles
kortere ventetid|recharge plus courte
brandskade|dégâts de brûlure
undvigelse|esquive
torne|épines
guld|or
combo-bonus|bonus de combo
Kritiske slag udløser nogle gange en skyggenova.|Les coups critiques déclenchent parfois une nova d'ombre.
Du efterlader ild, når du ruller.|Tu laisses du feu derrière toi quand tu roules.
Dine slag kaster nogle gange lyn mod tre fjender.|Tes coups lancent parfois la foudre sur trois ennemis.
Dine projektiler får følge af et ekstra.|Un projectile de plus accompagne les tiens.
Fjender eksploderer, når de dør.|Les ennemis explosent en mourant.
Eliksirer udløser en brændende nova.|Les potions déclenchent une nova ardente.
Dine slag gør fjender langsomme.|Tes coups ralentissent les ennemis.
Fjender under 15 % liv dør med det samme. Gælder ikke bosser.|Les ennemis sous 15 % de vie meurent aussitôt. Sans effet sur les boss.
Én gang pr. etage rejser du dig igen med halvt liv.|Une fois par étage, tu te relèves avec la moitié de ta vie.
Guld heler dig.|L'or te soigne.
Mens hvirvlen drejer, flyver der dolke ud til alle sider.|Pendant le tourbillon, des dagues partent de tous côtés.
Dolkene eksploderer i alt, de rammer.|Les dagues explosent dans tout ce qu'elles touchent.
Når du lander, slår en Mørk nova ud fra dig.|À l'atterrissage, une Nova noire jaillit de toi.
Novaen trækker fjender ind og sætter ild til dem.|La nova attire les ennemis et les enflamme.
Tvillingen forsvinder aldrig, og dens slag heler dig.|Le jumeau ne disparaît jamais et ses coups te soignent.
Når stormen slutter, slipper den al sin kraft i ét brag.|Quand la tempête s'achève, elle libère toute sa force d'un seul coup.
Kritiske slag kalder nogle gange en brændende sten ned.|Les coups critiques font parfois tomber une pierre ardente.
Under 35 % liv slår du 60 % hårdere.|Sous 35 % de vie, tu frappes 60 % plus fort.
Dine evner har 20 % chance for at gentage sig selv gratis.|Tes compétences ont 20 % de chances de se répéter gratuitement.
Når du ruller, eksploderer det sted, du lander.|Quand tu roules, l'endroit où tu arrives explose.
Tusind nåle|Mille Aiguilles
Danserens fangarme|Tentacules du Danseur
Den, der falder|Celui qui tombe
Sugende mørke|Ténèbres dévorantes
Den andens ansigt|Le Visage de l'Autre
Kappen fra stormens øje|Manteau de l'Œil de la Tempête
Morvars sidste bøn|Dernière Prière de Morvar
Klokkeknuser|Brise-cloche
Den tavse abbeds stav|Bâton de l'Abbé silencieux
Kharns hjørnetænder|Crocs de Kharn
Smeltefyrstens dom|Jugement du Seigneur de la Fonte
Essens hjerte|Cœur de la Forge
Den hule krone|Couronne creuse
Druknet ansigt|Visage noyé
Nattens hud|Peau de la Nuit
Glødekappen|Manteau de Braise
Tyvens sidste greb|Dernière Prise du Voleur
Bødlens håndtryk|Poignée de main du Bourreau
Askefjed|Pas de Cendre
Vandfaldets skridt|Pas de la Cascade
Dybets øje|Œil de l'Abîme
Lænken fra smedjen|Chaîne de la Forge
Sjælebryder|Brise-âme
Skillingen fra det hinsides|Pièce de l'Au-delà
Natten før verden|La Nuit d'avant le Monde
Den sidste klokke|La Dernière Cloche
Stemmens strube|Gorge de la Voix
Askekongens kåbe|Robe du Roi des Cendres
Tordenens hæle|Talons du Tonnerre
Ekko af i går|Écho d'hier
Den niende ed|Le Neuvième Serment
Rubin|Rubis
Safir|Saphir
Topas|Topaze
Smaragd|Émeraude
Ametyst|Améthyste
Flækket|Fêlé
Klar|Clair
Fejlfri|Parfait
Strålende|Rayonnant
Kongelig|Royal
Saml alle|Tout fusionner
{0} sten bliver til {1}|{0} gemmes en donnent {1}
{0} sten er samlet til {1}|{0} gemmes fusionnées en {1}
Du har {0} af 3. Tre ens bliver til én bedre.|Tu en as {0} sur 3. Trois identiques en font une meilleure.
Kampens alter|Autel du Combat
+40 % skade|+40 % de dégâts
Vindens alter|Autel du Vent
+25 % fart og angrebsfart|+25 % de vitesse et de vitesse d'attaque
Stenens alter|Autel de la Pierre
+60 rustning|+60 d'armure
Sjælens alter|Autel de l'Âme
Meget hurtig mana|Mana très rapide
Rigdommens alter|Autel de la Richesse
Flere fund og mere guld|Meilleures trouvailles et plus d'or
Normal|Normal
Første rejse|Premier voyage
Rejse|Voyage
Nem|Facile
Svær|Difficile
Iron|Iron
Blood|Blood
Bone|Bone
Som dybet er flest.|L'Abîme tel que la plupart le connaissent.
Mareridt|Cauchemar
Fjender er op til 11 niveauer højere, hurtigere og oftere udvalgte. De bliver stærkere, når du gør. Ældgamle ting kan falde.|Les ennemis ont jusqu'à 11 niveaux de plus, sont plus rapides et plus souvent des élus. Ils se renforcent en même temps que toi. Des objets antiques peuvent tomber.
Askens dom|Jugement des Cendres
Fjender er op til 23 niveauer højere og langt stærkere, når du nærmer dig niveau 40. Her falder det bedste, der findes.|Les ennemis ont jusqu'à 23 niveaux de plus et sont bien plus forts à l'approche du niveau 40. C'est ici que tombe ce qui se fait de mieux.
Vrimmel|Nuée
Der er flere fjender i hvert rum|Il y a plus d'ennemis dans chaque salle
Glasknive|Couteaux de verre
Du slår dobbelt så hårdt og tåler det halve|Tu frappes deux fois plus fort et encaisses deux fois moins
Stormfart|Vitesse d'ouragan
Alt går hurtigere, også dig|Tout va plus vite, toi aussi
Efterglød|Dernières braises
Døde fjender efterlader ild|Les ennemis morts laissent du feu
De udvalgte|Les Élus
Langt flere lysende fjender med bedre bytte|Bien plus d'ennemis lumineux avec un meilleur butin
Frostnat|Nuit de givre
Fjendernes slag gør dig langsom|Les coups des ennemis te ralentissent
Kæmper|Géants
Fjender er større, sejere og mere værd|Les ennemis sont plus grands, plus coriaces et valent plus
Guldfeber|Fièvre de l'or
Tre gange så meget guld|Trois fois plus d'or
Lænket lyn|Foudre enchaînée
Dine slag springer videre som lyn|Tes coups rebondissent en éclairs
Blodmåne|Lune de sang
Du heles, når du dræber, men eliksirer virker kun halvt|Tuer te soigne, mais les potions sont deux fois moins efficaces
Tænder faklerne|On allume les torches
Kunne ikke starte 3D-grafikken|Impossible de lancer les graphismes 3D
Spillebane|Zone de jeu
Karakter|Personnage
Taske|Sac
Evner|Compétences
Menu|Menu
Rul|Rouler
Drik eliksir|Boire une potion
Angrib|Attaquer
Tom plads|Emplacement vide
Luk|Fermer
Udstyr|Équipement
Opgaver|Quêtes
Spil|Jeu
Tryk på en ting for at se den, eller træk den over på helten. Grøn pil betyder, at den er bedre end det, du har på.|Touche un objet pour le voir ou fais-le glisser sur ton héros. Une flèche verte veut dire qu'il est meilleur que ce que tu portes.
Der er ikke et tomt hul i den|Il n'a pas de châsse libre
Slip den på en ting med et tomt hul|Dépose-la sur un objet avec une châsse libre
Terningen er fuld|Le cube est plein
Læg ting fra tasken i, og se, om den svarer.|Mets-y des objets de ton sac et vois s'il répond.
Tryk på en ting, eller træk den over i terningen.|Touche un objet ou fais-le glisser dans le cube.
Sæt i {0}|Sertir : {0}
Du har ingen tomme huller i dit udstyr.|Ton équipement n'a pas de châsse libre.
Smadr|Détruire
Tag af|Retirer
Tag på|Équiper
Taske {0} af {1}|Sac {0} sur {1}
{0} guld|{0} or
Tag det bedste på|Équiper le meilleur
Smadr det ringere|Détruire le reste
Sættes i udstyr med et tomt hul.|Se sertit dans un équipement avec une châsse libre.
I våben: {0}|Dans une arme : {0}
I andet udstyr: {0}|Dans un autre équipement : {0}
{0}, {1}, niveau {2}|{0}, {1}, niveau {2}
Sæt, {0} af 4 på.|Ensemble, {0} sur 4 portés.
2 dele: {0}|2 pièces : {0}
4 dele: {0}|4 pièces : {0}
Skade|Dégâts
Overlevelse|Survie
{0} {1} % af din skade.|{0} {1} % de tes dégâts.
{0} {1} % af din skade flere gange i sekundet.|{0} {1} % de tes dégâts plusieurs fois par seconde.
Forsvar|Défense
Ultimativ|Ultime
Altid med|Toujours prête
Du kan vælge én af de to fra rang {0}. Tryk på dem for at se dem.|Tu peux choisir l'une des deux à partir du rang {0}. Touche-les pour les voir.
Vælg én af de to. Siden kan du skifte i lejren.|Choisis l'une des deux. Ensuite, tu pourras changer au camp.
Låst herude. Skift gratis i lejren.|Verrouillé ici. Change gratuitement au camp.
Her i lejren kan du skifte gratis.|Ici, au camp, tu peux changer gratuitement.
Her kan du skifte frit.|Ici, tu peux changer librement.
Du kan skifte, til du lukker menuen.|Tu peux changer jusqu'à la fermeture du menu.
Udgaver skiftes i lejren|Les versions se changent au camp
{0} valg venter. Tryk på det, der lyser|{0} choix t'attendent. Touche ce qui brille
Vælg en udgave:|Choisis une version :
Du har fået en ny skikkelse|Tu as une nouvelle forme
En evne kan få begge former|Une compétence peut avoir les deux formes
Koster ikke mana. Ventetid {0} sek., kortere når du parerer|Ne coûte pas de mana. Recharge {0} s, plus courte quand tu pares
Fyldes, når du slår, dræber og parerer|Se remplit quand tu frappes, tues et pares
Åbner på niveau {0}|Se débloque au niveau {0}
Har sin egen knap og skal ikke læres|A son propre bouton, inutile de l'apprendre
{0} af {1}|{0} sur {1}
{0} mana, ventetid {1} sek.|{0} mana, recharge {1} s
Virker altid.|Toujours active.
Kræver niveau {0}|Niveau {0} requis
Fuldt lært|Entièrement apprise
Forbedr|Améliorer
Lær|Apprendre
Forbedr, {0} point|Améliorer, {0} points
Lær, {0} point|Apprendre, {0} points
Knap {0}|Bouton {0}
Nulstil alle evner for {0} guld|Réinitialiser les compétences pour {0} or
Evnerne bygger nu på hinanden|Les compétences s'enchaînent désormais
Du har fået 1 evnepoint tilbage|Tu as récupéré 1 point de compétence
Du har fået {0} evnepoint tilbage|Tu as récupéré {0} points de compétence
Evnepoint til overs|Points de compétence en trop
Et evnepoint blev til et mesterpoint. Brug det under Karakter|Un point de compétence est devenu un point de maîtrise. Utilise-le sous Personnage
{0} evnepoint blev til mesterpoint. Brug dem under Karakter|{0} points de compétence sont devenus des points de maîtrise. Utilise-les sous Personnage
Træet er fyldt. {0} point er gemt til vejens evne|L'arbre est complet. {0} en réserve pour la compétence de ta voie
Træet er fyldt. Nye evnepoint bliver til mesterpoint|L'arbre est complet. Les nouveaux points deviennent des points de maîtrise
Brug mesterpoint|Utiliser la maîtrise
Evnepoint, der ikke er plads til i træet, bliver til mesterpoint. Du har {0} at give.|Les points de compétence qui n'ont plus de place dans l'arbre deviennent des points de maîtrise. Tu en as {0} à donner.
Evnepoint, der ikke er plads til i træet, bliver til mesterpoint. Fra niveau {0} giver erfaring dem også.|Les points de compétence qui n'ont plus de place dans l'arbre deviennent des points de maîtrise. Dès le niveau {0}, l'expérience en donne aussi.
Brug dem under Evner|Dépense-les dans Compétences
Nulstil alle evner gratis|Réinitialiser les compétences gratuitement
Lær først {0}|Apprends d'abord {0}
Kræver mindst ét point i evnen lige ovenover.|Requiert au moins un point dans la compétence juste au-dessus.
Næste point|Prochain point
Nu|Maintenant
{0} sek.|{0} s
Varighed|Durée
Skud|Tirs
Spring|Rebonds
På én gang|À la fois
Styrke|Force
rustning og skade|armure et dégâts
Behændighed|Dextérité
kritisk chance og fart|chances de critique et vitesse
kritisk chance og fart, skade|chances de critique et vitesse, dégâts
Udholdenhed|Vitalité
Energi|Énergie
mana og skade|mana et dégâts
Skade i sekundet|Dégâts par seconde
Liv|Liv
Mana|Mana
{0} ({1} % mindre skade)|{0} ({1} % de dégâts en moins)
Kritisk chance|Chances de critique
Kritisk skade|Dégâts critiques
Angrebsfart|Vitesse d'attaque
Fart|Vitesse
Undvigelse|Esquive
Livsdræn|Vol de vie
Flere fund|Trouvailles
Fældede fjender|Ennemis vaincus
Dybeste etage|Étage le plus profond
ingen endnu|aucun pour l'instant
{0}, niveau {1}|{0}, niveau {1}
Du har {0} egenskabspoint|Tu as {0} points d'attribut
Du får 3 egenskabspoint pr. niveau|Tu gagnes 3 points d'attribut par niveau
Mere {0}|Plus : {0}
Fordel for mig|Répartir pour moi
Lyd|Son
Effekter|Effets
Musik|Musique
Slå al lyd fra|Couper tous les sons
Skærm|Affichage
Vis skadetal|Afficher les dégâts
Rystelser|Tremblements d'écran
Batterisparer|Économie de batterie
Roligere billede og færre effekter. Skærmen hviler, når du holder pause.|Image plus calme et moins d'effets. L'écran se repose quand tu fais une pause.
Tændt, fordi din telefon sparer på strømmen.|Activée, car ton téléphone économise l'énergie.
Tænder selv, når telefonen sparer på strømmen.|S'active toute seule quand le téléphone économise l'énergie.
Dit eget valg gælder igen, når batterispareren er slukket.|Ton propre choix s'applique de nouveau quand l'économie de batterie est désactivée.
Hviler. Tryk for at fortsætte|Au repos. Touche pour continuer
Kortets størrelse|Taille de la carte
Størst|Maximale
Rute på kortet|Itinéraire sur la carte
Pil, der viser vej|Flèche qui montre le chemin
Vis billeder i sekundet|Afficher les images par seconde
Mål en stor kamp|Mesurer un grand combat
Mål igen|Mesurer à nouveau
Sidste måling: {0} billeder i sekundet, {1} når det er tungest, {2} hak, {3}|Dernière mesure : {0} images par seconde, {1} au plus lourd, {2} saccades, {3}
Store kampe: {0} billeder i sekundet, {1} når det er tungest, {2} hak, {3}|Grands combats : {0} images par seconde, {1} au plus lourd, {2} saccades, {3}
Måler. {0} sekunder igen|Mesure en cours. Encore {0} secondes
Spillet gemmer selv. Du kan stoppe når som helst.|Le jeu se sauvegarde tout seul. Tu peux t'arrêter quand tu veux.
Nyt|Nouveau
Grafik|Graphismes
Automatisk|Automatique
Mellem|Moyenne
Flydende|Fluide
Balance|Équilibré
Flot|Beau
Måler din telefon og vælger selv|Mesure ton téléphone et choisit pour toi
Kører lettest og sparer på batteriet|Le plus léger, économise la batterie
Næsten lige så flot, men lettere at køre|Presque aussi beau, mais plus léger
Alt er slået til|Tout est activé
Lige nu:|En ce moment :
Gnister og dis|Étincelles et brume
Fjender og farefelter er lige tydelige på dem alle.|Les ennemis et les zones de danger restent aussi visibles partout.
Kamera|Caméra
Tæt|Proche
Langt|Loin
Sprog|Langue
Styring|Commandes
Du kan ikke gå uden våben|Tu ne peux pas partir sans arme
1 ting er smadret|1 objet détruit
{0} ting er smadret|{0} objets détruits
giver intet|ne rapporte rien
Du har taget {0} ting på|Tu as équipé {0} objets
Du har allerede det bedste på|Tu portes déjà ce que tu as de mieux
Du mangler guld|Il te manque de l'or
Vejsten|Pierre de voyage
Dødsport|Porte de la mort
Vejstenen|La Pierre de voyage
Om spillet|À propos du jeu
{0} af {1} lande fundet|{0} contrées trouvées sur {1}
Prøver|Épreuves
Dungeons fundet|Donjons trouvés
Steder fundet|Lieux trouvés
Samlet fremgang|Progression totale
Steder|Lieux
Glemte lys|Lumières oubliées
Bosser|Boss
Lande|Contrées
I gang: {0}|En cours : {0}
Tal med {0} her i landet|Parle à {0} dans cette contrée
Historien fører dig hertil|L'histoire te mènera ici
Der kommer flere, når du er nået længere|D'autres viendront quand tu auras progressé
Se efter søjler af lys langt fra vejen|Cherche des piliers de lumière loin de la route
Kolde fyrfade, langt fra vejen|Des braseros froids, loin de la route
Kommer kun om natten|Ne vient que la nuit
Nogle kommer kun om natten|Certains ne viennent que la nuit
Kommer kun en gang imellem|Ne se montre que de temps en temps
Gå ned i {0}|Descends dans {0}
Én venter bag dødsporten|L'un d'eux attend derrière la porte de la mort
Du har ikke fundet vejen endnu|Tu n'as pas encore trouvé le chemin
1 land er ikke fundet endnu|1 contrée reste à trouver
{0} lande er ikke fundet endnu|{0} contrées restent à trouver
Belønningen ved 100 %|La récompense à 100 %
Den er din, og den bliver hos dig|Elle est à toi, et elle le reste
Den venter på dig i lejren|Elle t'attend au camp
Der er kommet nyt i verden, siden du klarede det hele|Le monde s'est enrichi depuis que tu as tout terminé
Titlen|Le titre
Den, der så det hele|Qui a tout vu
{0} for altid|{0} pour toujours
En legendarisk ting til din klasse|Un objet légendaire pour ta classe
Farven, magien og fodsporene Morgenrøde|La couleur, la magie et les traces de pas Aurore
En fest i lejren|Une fête au camp
Morgenrøde|Aurore
Klar 100 % af verden med en helt|Termine 100 % du monde avec un héros
Du har klaret alt i hele verden|Tu as tout accompli dans le monde entier
Der venter noget på dig i lejren|Quelque chose t'attend au camp
Farven, magien og fodsporene Morgenrøde ligger under Udseende|La couleur, la magie et les traces de pas Aurore se trouvent sous Apparence
100 % klaret|Terminé à 100 %
Rejs hertil|Voyager ici
Luk siden|Fermer le panneau
Ukendt land|Contrée inconnue
Der går en vej hertil fra {0}.|Une route mène ici depuis {0}.
Gå selv derhen, så letter tågen.|Vas-y toi-même et la brume se lèvera.
Genvejen til lejren er åben|Le raccourci vers le camp est ouvert
Sværhed: {0}|Difficulté : {0}
Porten står i {0}. Gå selv derhen første gang.|La porte se trouve dans {0}. Vas-y à pied la première fois.
Porten står i {0}, men den er låst, til {1} er faldet. Gå selv derhen første gang.|La porte est ici : {0}. Elle reste fermée jusqu'à la chute de {1}. Vas-y à pied la première fois.
{0} Niveau {1} til {2}.|{0} Niveau {1} à {2}.
{0} Niveau {1}.|{0} Niveau {1}.
Du er her|Tu es ici
Lejren|Le camp
Niveau {0} til {1}|Niveau {0} à {1}
Vejstenen er ikke fundet|Pierre de voyage pas encore trouvée
Ylvas varer|Chez Ylva
Stadig i live. Kræfterne beholder jeg, men vejret må du gerne trække lidt endnu.|Encore en vie. Je garde tes forces, mais tu peux respirer encore un peu.
Kan du mærke jorden? Han bærer klokken for mig nu.|Tu sens le sol ? C'est lui qui porte la cloche pour moi, maintenant.
Et lille stykke af dine kræfter slap ud. Det sker ikke igen.|Un petit morceau de tes forces m'a échappé. Cela n'arrivera plus.
Syv nætter ledte du efter mig. Nu står du her, uden en skramme.|Sept nuits à me chercher. Et te voilà, sans une égratignure.
Sikke mange kræfter. Dem tager jeg.|Que de forces. Je les prends.
Stormens hjerte|Le cœur de la tempête
Fæld dem alle|Abats-les tous
Dér står han. Kan du huske klangen fra sandet?|Le voilà. Te souviens-tu du son qui venait du sable ?
Klokken har stået stille siden i går. Tak for det.|La cloche ne bouge plus depuis hier. Merci.
Morvar døbte min søn. Jeg er glad for, at det blev dig.|Morvar a baptisé mon fils. Je suis content que ce soit toi.
Så abbeden er borte. Hvem holder nu døren?|L'abbé n'est donc plus là. Qui tient la porte, maintenant ?
Kharn var min bror. Du gjorde det, jeg ikke kunne.|Kharn était mon frère. Tu as fait ce que je n'ai pas pu faire.
Der er ingen røg over Glødkløften i dag.|Pas de fumée au-dessus du gouffre ardent aujourd'hui.
De siger, at du slog en dæmon. Du ser mindre ud, end jeg troede.|On dit que tu as abattu un démon. J'imaginais quelqu'un de plus grand.
Jeg sov hele natten. Det har jeg ikke gjort i syv år.|J'ai dormi toute la nuit. Ça ne m'était pas arrivé depuis sept ans.
Hør. Der er ingen, der hvisker.|Écoute. Personne ne chuchote.
Du er kommet op igen. Det gør folk ellers ikke.|Te revoilà en haut. D'habitude, les gens ne remontent pas.
Jorden rystede, og så blev der stille. Var det ham med klokken?|La terre a tremblé, puis plus rien. C'était celui à la cloche ?
Så stor som en bakke, siger de. Og du slog den ned.|Grand comme une colline, à ce qu'on dit. Et tu l'as abattu.
Jeg så den gå forbi som barn. Nu går den ikke mere.|Je l'ai vu passer quand j'étais enfant. Il ne marchera plus.
Skoven lugter af regn igen.|La forêt sent de nouveau la pluie.
De gamle træer knirker anderledes i dag.|Les vieux arbres craquent autrement aujourd'hui.
Så den kunne altså dø. Godt at vide.|Il pouvait donc mourir. Bon à savoir.
Noget stort væltede ude ved karrene. Vi kunne høre det her.|Quelque chose d'énorme est tombé du côté des cuves. On l'a entendu d'ici.
Slaggekongen? Ham skræmte min mor os med.|Le Roi de Scories ? Ma mère nous faisait peur avec lui.
Du har aske i håret. Det klæder dig.|Tu as de la cendre dans les cheveux. Ça te va bien.
En konge mindre. Det er sjældent en dårlig dag.|Un roi de moins. C'est rarement une mauvaise journée.
Hald lå i sin grav, til nogen kaldte. Nu ligger han der igen.|Hald reposait dans sa tombe jusqu'à ce qu'on l'appelle. Il y repose de nouveau.
Færgen ligger stille. Endelig.|Le bac ne bouge plus. Enfin.
Rorik skyldte mig for tre tønder sild. Det er glemt nu.|Rorik me devait trois tonneaux de harengs. C'est oublié, maintenant.
Man siger, at havet gik ud i nat.|On dit que la mer s'est retirée cette nuit.
En dronning. Du har slået en dronning ihjel.|Une reine. Tu as tué une reine.
Ulvene hyler ikke mere om natten.|Les loups ne hurlent plus la nuit.
Er det dens tand, du går med?|C'est sa dent que tu portes ?
Man kan tænke højt igen.|On peut de nouveau penser tout haut.
Den hørte alt. Jeg håber, den ikke nåede at sige det videre.|Il entendait tout. J'espère qu'il n'a pas eu le temps de le répéter.
Du ser ud, som om du har været død.|On dirait que tu reviens d'entre les morts.
Rejs dig, børst støvet af, og gå derned igen.|Lève-toi, secoue la poussière et redescends.
Vi hørte dig falde helt herop.|On a entendu ta chute jusqu'ici.
Dit bælte er tomt. Gå ikke ud sådan.|Ta ceinture est vide. Ne sors pas comme ça.
Ingen eliksirer? Du er modig. Eller glemsom.|Pas de potions ? Quel courage. Ou quelle étourderie.
Regn igen. Bålet hader det.|Encore la pluie. Le feu déteste ça.
Søg ly, før du ruster.|Mets-toi à l'abri avant de rouiller.
Kom hen til bålet. Du fryser jo.|Viens près du feu. Tu grelottes.
Du burde sove.|Tu devrais dormir.
Om natten går de tættere på muren.|La nuit, ils s'approchent du mur.
Hold dig i lyset.|Reste dans la lumière.
Dér går den, der gik hele vejen ned.|Voilà qui est descendu jusqu'au fond.
Flyt jer. Lad vores helt komme til ilden.|Poussez-vous. Laissez notre héros s'approcher du feu.
Min datter vil være som dig. Jeg har sagt nej.|Ma fille veut devenir comme toi. J'ai dit non.
Et nyt ansigt. De plejer ikke at komme gående.|Un nouveau visage. D'habitude, ils n'arrivent pas en marchant.
Du har sand i støvlerne. Kom du den vej?|Tu as du sable dans les bottes. C'est de là que tu viens ?
Sæt dig ved ilden, hvis du vil.|Assieds-toi près du feu, si tu veux.
Se dig om. Det koster kun noget, hvis du tager det med.|Regarde donc. Ça ne coûte que si tu l'emportes.
Har du tasken fuld igen?|Ton sac est encore plein ?
Vis mig klingen. Nej, den anden side.|Montre-moi la lame. Non, l'autre côté.
Jernet er varmt. Sig til, hvis du skal bruge noget.|Le fer est chaud. Dis-moi s'il te faut quelque chose.
Jeg kendte dine skridt.|J'ai reconnu tes pas.
Klokken er stille. Det er værre, end når den ringer.|La cloche se tait. C'est pire que quand elle sonne.
Du går for højt. De kan høre dig.|Tu marches trop fort. Ils t'entendent.
Der er spor ude ved porten. Friske.|Il y a des traces près de la porte. Des fraîches.
Må asken falde let på dig.|Que la cendre tombe doucement sur toi.
Jeg bad for dig. Det hjalp vist.|J'ai prié pour toi. Il faut croire que ça a marché.
Godt at se dig på benene.|Ça fait plaisir de te voir debout.
Hej igen.|Re-bonjour.
Er der mange af dem derude?|Il y en a beaucoup, dehors ?
Pas på dig selv derude.|Fais attention à toi, dehors.
Du tager for meget for de pile.|Tu vends ces flèches trop cher.
Du tager for lidt for dine sværd.|Tu vends tes épées trop bon marché.
Mine sværd knækker ikke.|Mes épées ne cassent pas.
Nej. Derfor kommer ingen igen.|Non. C'est pour ça que personne ne revient.
Hører du klokken?|Tu entends la cloche ?
Den ringer ikke.|Elle ne sonne pas.
Nej. Det er det, jeg mener.|Non. C'est bien ce que je veux dire.
Du larmer, Brok. De kan høre dig helt ude i skoven.|Tu fais du bruit, Brok. On t'entend jusque dans la forêt.
Godt. Så ved de, at vi har våben.|Tant mieux. Ils sauront qu'on a des armes.
En lille gave til klostret?|Un petit don pour l'abbaye ?
Klostret er fuldt af døde.|L'abbaye est pleine de morts.
Så en lille gave til mig.|Alors un petit don pour moi.
Der var tre ved porten i nat.|Il y en avait trois à la porte cette nuit.
Fire. Den ene trak ikke vejret.|Quatre. L'un d'eux ne respirait pas.
Er suppen færdig?|La soupe est prête ?
Den har været færdig siden i går.|Elle est prête depuis hier.
Hvem har taget min kande?|Qui a pris ma cruche ?
Den står, hvor du stillede den.|Elle est là où tu l'as posée.
Det var dér, den ikke var.|C'est justement là qu'elle n'était pas.
Tror du, vi kommer hjem igen?|Tu crois qu'on rentrera un jour chez nous ?
Jeg tror, vi får spist i aften. Længere er jeg ikke nået.|Je crois qu'on mangera ce soir. Je n'ai pas pensé plus loin.
Den nye helt spiser for tre.|Le nouveau héros mange pour trois.
Og slår for ti. Lad være med at tælle.|Et se bat pour dix. Arrête de compter.
Jeg drømte om havet.|J'ai rêvé de la mer.
Så vågn op. Det kommer her aldrig.|Alors réveille-toi. Elle ne viendra jamais ici.
Du snorker.|Tu ronfles.
Jeg holder dem væk.|Je les tiens à distance.
Portvagt|Gardien de la porte
Holder ilden|Garde le feu
Stig|Stig
Gerda|Gerda
Porten er åben. Det er dem derude, der er lukkede.|La porte est ouverte. Ce sont ceux de dehors qui sont fermés.
Jeg tæller dem, der går ud. Jeg tæller igen, når de kommer hjem.|Je compte ceux qui sortent. Je recompte quand ils rentrent.
Stille nat. Det kan jeg ikke lide.|Nuit calme. Je n'aime pas ça.
Et stykke brænde til, så holder den til i morgen.|Encore une bûche et il tiendra jusqu'à demain.
Rør ikke gryden.|Ne touche pas à la marmite.
Sæt dig. Ilden er for alle.|Assieds-toi. Le feu est à tout le monde.
Eliksir for {0} guld ({1} af {2})|Potion pour {0} or ({1} sur {2})
Tag en chance for {0} guld|Tenter ta chance pour {0} or
Køb for {0} guld|Acheter pour {0} or
Tryk på en vare for at se den. Hun har nye varer, hver gang du er steget i niveau.|Touche un article pour le voir. Elle a du nouveau à chaque niveau gagné.
Broks esse|Forge de Brok
Vælg det udstyr, Brok skal arbejde på.|Choisis l'équipement que Brok doit travailler.
Smelt 3 {0} {1} til 1 {2}|Fondre 3 × {0} {1} en 1 {2}
Kan ikke blive bedre|Impossible de faire mieux
Forstærk for {0} guld|Renforcer pour {0} or
Bor et hul for {0} guld|Percer une châsse pour {0} or
Byt {0} ud for {1} guld|Remplacer {0} pour {1} or
Hver forstærkning gør alle tal på tingen 10 % bedre.|Chaque renfort améliore toutes les valeurs de l'objet de 10 %.
Der er ikke noget her endnu.|Il n'y a encore rien ici.
Tasken er fuld|Ton sac est plein
Du faldt|Te voilà à terre
Du er faldet|Te voilà à terre
Sted|Lieu
Prøv igen|Réessayer
Til lejren|Au camp
Rejs til lejren|Voyager au camp
Sværhedsgrad|Difficulté
Fæld Kharn Smeltefyrste for at åbne Mareridt.|Vaincs Kharn, seigneur de la Fonte, pour débloquer Cauchemar.
Klaret på {0}. Prøv igen|Terminé en {0}. Réessayer
Gå ind|Entrer
Dage i træk: {0}|Jours d'affilée : {0}
Tid: {0}|Temps : {0}
Tid: {0}, din bedste i dag|Temps : {0}, ton meilleur du jour
Du fik {0} og {1} guld.|Tu as reçu {0} et {1} or.
Du fik {0}|Tu as reçu {0}
Dage i træk: {0}. Hver tredje dag giver en unik ting mere.|Jours d'affilée : {0}. Tous les trois jours, un objet unique en plus.
Belønningen er hentet i dag. I morgen er der en ny prøve.|Tu as déjà pris la récompense du jour. Une nouvelle épreuve t'attend demain.
Dagens prøve er klaret|Épreuve du jour réussie
Dagens prøve igen|Refaire l'épreuve du jour
Dagens prøve {0}|Épreuve du jour {0}
Tre etager med to regler, som kun gælder i dag.|Trois étages avec deux règles valables aujourd'hui seulement.
Klaret i dag. Bedste tid: {0}.|Réussie aujourd'hui. Meilleur temps : {0}.
Belønning: en sætdel eller en unik ting, en ædelsten og guld.|Récompense : une pièce d'ensemble ou un objet unique, une gemme et de l'or.
Ikke nu|Pas maintenant
Etage {0} af 3: find lysporten|Étage {0} sur 3 : trouve la porte de lumière
Ny rejse: {0}|Nouveau voyage : {0}
Sværhedsgrad: {0}|Difficulté : {0}
Fjender slår mildere og falder hurtigere|Les ennemis frappent moins fort et tombent plus vite
Fjender slår mildere|Les ennemis frappent moins fort
og falder hurtigere|et tombent plus vite
Fjender er langt farligere,|Les ennemis sont bien plus dangereux,
men giver bedre bytte|mais donnent un meilleur butin
Sådan er spillet tænkt|Le jeu tel qu'il est pensé
Fjender er langt farligere, men giver bedre bytte|Les ennemis sont bien plus dangereux, mais donnent un meilleur butin
De tre porte|Les trois portes
Gå gennem Iron, Blood eller Bone|Franchis Iron, Blood ou Bone
Tre porte. Vælg selv, hvor ondt det skal gøre.|Trois portes. Choisis toi-même à quel point ça fera mal.
Du skifter ved vejstenen i lejren|Tu changes à la pierre de voyage du camp
Dybets mærke {0}|Marque de l'Abîme {0}
+3 % skade og +2 % liv for altid|+3 % de dégâts et +2 % de vie pour toujours
Ekko|Écho
Begynd|Commencer
Fortsæt|Continuer
Start forfra|Recommencer
Ny helt|Nouveau héros
Niveau {0}|Niveau {0}
Slet helten? Tryk igen|Supprimer le héros ? Touche encore
Hvil, handl, og gå ud ad porten|Repose-toi, commerce, puis franchis la porte
Gå, hvorhen du vil|Va où tu veux
Find skattekammeret|Trouve la salle au trésor
Fæld {0}|Vaincs {0}
{0}: find lysporten|{0} : trouve la porte de lumière
Træk her for at gå|Fais glisser ici pour marcher
Gå med W A S D, eller hold musen nede|Marche avec W A S D ou garde le bouton de la souris enfoncé
Hold knappen nede for at slå|Garde le bouton enfoncé pour frapper
Hold mellemrum nede for at slå|Garde la barre d'espace enfoncée pour frapper
Din evne rammer alle omkring dig. Den koster mana, det lilla|Ta compétence touche tous ceux qui t'entourent. Elle coûte du mana, la barre violette
Træk i en evneknap for selv at sigte. Evnen kommer, når du slipper|Fais glisser un bouton de compétence pour viser toi-même. Elle part quand tu relâches
Rul væk, når gulvet bliver rødt, eller en fjende løfter armen|Roule quand le sol devient rouge ou qu'un ennemi lève le bras
Slå med den blå knap nederst, lige før fjenden rammer. Så vakler den|Touche le bouton bleu en bas juste avant que l'ennemi frappe. Il chancellera
Din ultimative evne er fyldt op. Brug den, når der er mange|Ta compétence ultime est prête. Utilise-la quand ils sont nombreux
Krukker, kasser og tønder kan smadres. Nogle gange ligger der lidt i dem|Les jarres, caisses et tonneaux se brisent. Il y a parfois un petit quelque chose dedans
Du bløder. Drik en eliksir|Tu saignes. Bois une potion
Pilen på gulvet viser vejen, når der er roligt|La flèche au sol montre le chemin quand tout est calme
Du er steget et niveau. Tryk på dit billede, og vælg en evne|Tu as gagné un niveau. Touche ton portrait et choisis une compétence
En af dine evner kan nu virke på to måder. Tryk på dit billede, og vælg|Une de tes compétences peut maintenant agir de deux façons. Touche ton portrait et choisis
Løb hen til kister og lysende altre for at bruge dem|Cours jusqu'aux coffres et aux autels lumineux pour les utiliser
Lyset fører ned til næste etage. Gå ind i det, når du er klar|La lumière mène à l'étage suivant. Entres-y quand tu veux
Her er du i sikkerhed. Tal med folk på den store knap, og tag vejstenen ned igen|Ici, tu es en sécurité. Parle aux gens avec le grand bouton, et prends la pierre de voyage pour redescendre
Råd undervejs|Conseils en chemin
Hjælp til styringen|Aide sur les commandes
Venstre tommel|Pouce gauche
Højre tommel|Pouce droit
Tilpas knapper og joystick|Régler les boutons et le joystick
Træk i en knap for at flytte den. Tryk på en for at ændre dens størrelse.|Fais glisser un bouton pour le déplacer. Touche-le pour changer sa taille.
Der er ikke plads til mere. Flyt en knap lidt væk først.|Il n'y a plus de place. Écarte d'abord un bouton.
Alle knapper|Tous les boutons
Joystickets størrelse|Taille du joystick
Følsomhed|Sensibilité
Venstrehåndet|Gaucher
Nulstil|Réinitialiser
Fold sammen|Replier
Slagknappen|Bouton d'attaque
Første evne|Première compétence
Anden evne|Deuxième compétence
Tredje evne|Troisième compétence
Den ultimative evne|Compétence ultime
Træk for at løbe. Et lille træk får dig til at gå|Fais glisser pour courir. Un petit geste te fait marcher
Stor knap|Grand bouton
Hold nede for at slå, eller tal med folk|Garde enfoncé pour frapper, ou parle aux gens
Tre små knapper|Trois petits boutons
Dine evner. Tryk for at ramme den nærmeste, eller træk i knappen for selv at sigte|Tes compétences. Touche pour frapper le plus proche, ou fais glisser le bouton pour viser
Knap med en ring|Bouton avec un anneau
Ultimativ evne. Fyldes, når du slår og dræber|Compétence ultime. Se remplit quand tu frappes et tues
Støvle|Botte
Rul væk. Du kan ikke rammes imens|Roule. Rien ne peut te toucher pendant ce temps
Skjold|Bouclier
{0}. Tryk lige før et slag, så vakler fjenden|{0}. Touche juste avant un coup et l'ennemi chancelle
Flaske|Flacon
Drik en eliksir|Bois une potion
Gå|Marcher
Mellemrum|Espace
Slå, eller tal med folk|Frapper ou parler aux gens
1 til 3|1 à 3
Dine evner|Tes compétences
4 eller R|4 ou R
I og T|I et T
Taske og evner|Sac et compétences
Sådan spiller du|Comment jouer
Rødt på gulvet|Rouge au sol
Flyt dig, før cirklen er fuld|Bouge avant que le cercle soit plein
Kors og krone|Croix et couronne
Fjender med kors hjælper de andre. Krone er en leder|Les ennemis avec une croix aident les autres. Une couronne, c'est un chef
Lyssøjler|Piliers de lumière
Bytte. Gul er sjælden, grøn er sæt, orange er unik|Butin. Jaune : rare, vert : ensemble, orange : unique
Pil på gulvet|Flèche au sol
Viser vejen til opgaven eller lysporten|Montre le chemin vers la quête ou la porte de lumière
Dybderus|Frénésie de l'Abîme
Slå uden pause, så slår du hårdere|Frappe sans relâche et tu frapperas plus fort
Tilbage|Retour
Vis rådene igen|Revoir les conseils
Rådene kommer igen undervejs|Les conseils reviendront en chemin
Åben!|Ouverture !
Urørlig|Intouchable
Perfekt!|Parfait !
Pareret|Paré
Ikke klar endnu|Pas encore prêt
Sjæleløse|Sans-âme
Edderkopper|Araignées
Skytter|Archers
Udvalgt|Élu
Igen!|Encore !
Skjold brudt|Bouclier brisé
Blokeret|Bloqué
Fang den, før den slipper væk|Attrape-le avant qu'il s'échappe
Skattetyven slap væk|Le voleur s'est échappé
Skattetyven er fanget|Le voleur est pris
Porten er låst|La porte est verrouillée
Kharn Smeltefyrste bærer nøglen|Kharn, seigneur de la Fonte, porte la clé
Op til {0}|Monter vers {0}
Låst|Verrouillé
Du fandt en skjult hule|Tu as trouvé une grotte cachée
Vejstenen er vækket|La pierre de voyage s'est éveillée
Du kan rejse hertil fra andre vejsten|Tu peux voyager ici depuis d'autres pierres
Et ritual er i gang|Un rituel est en cours
Stop dem, før det lykkes|Arrête-les avant qu'il aboutisse
Ritualet er stoppet|Le rituel est interrompu
Ritualet lykkedes|Le rituel a abouti
Noget svarede dem|Quelque chose leur a répondu
En stjerne falder|Une étoile tombe
Nå den, før gløden dør|Atteins-la avant que sa lueur s'éteigne
Faldet stjerne|Étoile tombée
Stjernens kraft|Force de l'étoile
{0}, og din store evne er klar|{0}, et ta compétence ultime est prête
Din gemte helt er fundet|Ton héros sauvegardé a été retrouvé
En {0} på niveau {1} ligger gemt fra sidst.|Il reste un héros de la dernière fois : {0}, niveau {1}.
Hent den|Le charger
Behold den nye|Garder le nouveau
Hvilken helt vil du beholde?|Quel héros veux-tu garder ?
Helten er spillet på to enheder. Vælg den, du vil beholde.|Ce héros a été joué sur deux appareils. Choisis celui que tu veux garder.
På denne enhed|Sur cet appareil
På den anden enhed|Sur l'autre appareil
Behold den her|Garder celui-ci
Brug den anden|Prendre l'autre
Købmand|Marchande
Smed|Forgeron
Henrettet|Exécuté
{0} er faldet|Vaincu : {0}
Et nyt evnepoint|Un nouveau point de compétence
Et nyt evnepoint og 3 egenskabspoint|Un nouveau point de compétence et 3 points d'attribut
Undveg|Esquivé
Druknet ansigt giver dig livet tilbage|Visage noyé te rend la vie
Mangler mana|Pas assez de mana
Ingen fjender nær|Aucun ennemi à proximité
Vælg, hvor du vil hen|Choisis où aller
Rejs til et andet sted|Voyager ailleurs
Tal|Parler
Handl|Commercer
Smedje|Forge
Rejs|Voyager
Ryd|Vider
Mindre|Moins
Mere|Plus
Krukker|Jarres
Udødelig|Immortel
Frie evner|Compétences gratuites
{0} skade i sekundet|{0} dégâts par seconde
Fæld den|Abats-le
Ny etage|Nouvel étage
Drejer din skærm|Tourne ton écran
+1 evnepoint|+1 point de compétence
+{0} evnepoint|+{0} points de compétence
+1 eliksir|+1 potion
+2 eliksirer|+2 potions
-1 eliksir|-1 potion
+{0} guld|+{0} or
Kritisk|Critique
Tre sorte lys|Trois cierges noirs
Sluk de tre sorte lys på Gravmarken|Éteins les trois cierges noirs dans les Champs des Tombes
Sort lys|Cierge noir
Et af mine øjne. Tag det. Jeg har flere, end du har hænder.|Un de mes yeux. Prends-le. J'en ai plus que tu n'as de mains.
Hvorfor hvisker du ikke tilbage? Alle de andre gjorde det.|Pourquoi ne me chuchotes-tu rien en retour ? Tous les autres l'ont fait.
Nu kan jeg ikke se dig. Det gør ikke noget. Jeg kan høre dig trække vejret.|Je ne te vois plus. Peu importe. Je t'entends respirer.
Kom op til klostret. Abbeden holder døren for dig. Det gjorde han også for mig.|Monte à l'abbaye. L'abbé te tient la porte. Il l'a fait pour moi aussi.
Klokken, der tav|La cloche qui s'est tue
Find munken, der overlevede|Trouve le moine qui a survécu
Stop! Sig noget. Godt. Det er din egen stemme.|Halte ! Dis quelque chose. Bien. C'est ta propre voix.
Det er sådan, man kender dem. De taler alle sammen med den samme. Den kom op ad brønden for syv nætter siden, og den bad Abbed Morvar om knebelen fra klokken. Han gav den bort.|C'est comme ça qu'on les reconnaît. Ils parlent tous avec la même. Elle est sortie du puits il y a sept nuits, et elle a demandé à l'abbé Morvar le battant de la cloche. Il le lui a donné.
Jeg løber til lejren. Gå over Vandfaldsbroen. De druknede brødre finder ingen ro, før nogen tænder deres lys.|Je cours au camp. Passe par le Pont des Cascades. Les frères noyés ne trouveront pas la paix tant que personne n'aura allumé leurs cierges.
Jeg bliver her i lejren. Gå over Vandfaldsbroen. De druknede brødre finder ingen ro, før nogen tænder deres lys.|Je reste ici, au camp. Passe par le Pont des Cascades. Les frères noyés ne trouveront pas la paix tant que personne n'aura allumé leurs cierges.
Jeg finder abbeden|Je trouverai l'abbé
De druknedes lys|Les cierges des noyés
Tænd de tre sjælelys|Allume les trois cierges des âmes
Sjælelys|Cierge des âmes
Lad dem ligge i mørket. De synger smukkere der.|Laisse-les dans le noir. Ils y chantent mieux.
Én til, og de holder op med at synge for mig.|Encore un, et ils cesseront de chanter pour moi.
Tre stemmer hvisker tak gennem vandet. Så hvisker de i munden på hinanden: "Den har ingen mund. Den har aldrig haft en mund. Lad den ikke få en."|Trois voix murmurent un merci à travers l'eau. Puis elles murmurent toutes ensemble : « Elle n'a pas de bouche. Elle n'en a jamais eu. Ne la laisse pas en avoir une. »
Den lille klokke|La petite cloche
Ring med den lille klokke, og hold stand|Sonne la petite cloche et tiens bon
Klokken revner på det sidste slag. Et øjeblik er der helt stille.|La cloche se fend au dernier coup. Un instant, tout est silencieux.
Så svarer noget nedefra. Det ringer ikke. Det efterligner lyden, og det rammer næsten rigtigt.|Puis quelque chose répond d'en bas. Ça ne sonne pas. Ça imite le son, et c'est presque juste.
Abbedens bøn|La prière de l'abbé
Fæld Abbed Morvar|Vaincs l'abbé Morvar
Nu er her stille. Det er første gang i syv nætter, at det er mig selv, der taler.|Le silence, enfin. Pour la première fois en sept nuits, c'est bien moi qui parle.
Klokken holdt den ikke nede. Den ringede, så vi ikke kunne høre den bede. Knebelen er smedet af det samme, som Stemmen er lavet af. Den, der bærer den, kan den tale igennem.|La cloche ne la retenait pas en bas. Elle sonnait pour que nous n'entendions pas ses prières. Le battant est forgé de la même matière que la Voix. Elle peut parler à travers qui le porte.
Tag den. Bær den ikke længe.|Prends-le. Ne le porte pas longtemps.
Morvars sidste ønske|Le dernier vœu de Morvar
Morvar ånder stadig deroppe. Han beder om fred.|Morvar respire encore là-haut. Il demande la paix.
Men Stemmen har efterladt en kraft i ham, og den kunne blive din.|Mais la Voix a laissé en lui une force, et elle pourrait être tienne.
Giv ham fred|Lui donner la paix
Morvar lukker øjnene. Hans sidste velsignelse bliver hos dig: +25 liv for altid.|Morvar ferme les yeux. Sa dernière bénédiction reste avec toi : +25 vie pour toujours.
Tag hans kraft|Prendre sa force
Kulden løber op ad din arm og bliver der: +8 % skade for altid. Et sted under dig ler nogen.|Le froid remonte ton bras et s'y installe : +8 % de dégâts pour toujours. Quelque part sous tes pieds, quelqu'un rit.
Smedens mærke|La marque du forgeron
Vis Brok knebelen i lejren|Montre le battant à Brok, au camp
Lad mig se den knebel. Læg den på bordet. Ikke tæt på mig.|Montre-moi ce battant. Pose-le sur la table. Pas trop près de moi.
Se mærket her under kanten. Det er min brors. Kharn gik ned i smedjen under verden for tyve år siden, og jeg har fortalt alle, at han var død.|Tu vois la marque, là, sous le bord ? C'est celle de mon frère. Kharn est descendu dans la forge sous le monde il y a vingt ans, et j'ai raconté à tous qu'il était mort.
Den gamle knebel knækkede. Min bror smedede en ny.|Le vieux battant s'est brisé. Mon frère en a forgé un neuf.
Hvis han kan smede en knebel, kan han også smede en mund. Gå gennem Den døde skov og videre til Slaggemarken. Men skoven hvisker, og folk går i ring derude.|S'il peut forger un battant, il peut aussi forger une bouche. Traverse la Forêt morte jusqu'aux Champs de Scories. Mais la forêt chuchote, et là-bas les gens tournent en rond.
Jeg finder ham|Je le trouverai
Hviskestenene|Les pierres qui chuchotent
Knus de tre hviskesten i Den døde skov|Brise les trois pierres qui chuchotent dans la Forêt morte
Hviskesten|Pierre qui chuchote
Du går i ring. Du har været her før. Du har altid været her.|Tu tournes en rond. Tu as déjà marché ici. Tu as toujours été ici.
Din mor kalder på dig. Hører du det ikke? Det er mig, der gør det.|Ta mère t'appelle. Tu ne l'entends pas ? C'est moi qui fais ça.
Der blev helt stille i skoven. Jeg kunne høre min egen buestreng for første gang i en uge.|La forêt est devenue muette. Pour la première fois en une semaine, j'ai entendu la corde de mon arc.
Vejen mod Slaggemarken er åben. Pas på. Den, der taler højest derude, er ikke en smed.|La route des Champs de Scories est ouverte. Méfie-toi. Celui qui parle le plus fort là-bas n'est pas un forgeron.
Fæld Herolden på Slaggemarken|Abats le Héraut dans les Champs de Scories
Det var min bedste mund. Han kunne så mange sange.|C'était ma meilleure bouche. Il connaissait tant de chansons.
Kharn er næsten færdig med den nye. Kom ned og se den. Den har din størrelse.|Kharn a presque fini la nouvelle. Descends la voir. Elle est à ta taille.
Brødrenes esse|La forge des frères
Find Kharns tre ambolte|Trouve les trois enclumes de Kharn
Kharns ambolt|Enclume de Kharn
Han hamrede her, til hans hænder glemte, hvad de var.|Il a martelé ici jusqu'à ce que ses mains oublient ce qu'elles étaient.
Han spurgte aldrig, hvem den var til. Ingen spørger nogensinde.|Il n'a jamais demandé pour qui c'était. Personne ne demande jamais.
På den sidste ambolt har Kharn ridset en linje:|Sur la dernière enclume, Kharn a gravé une ligne :
"Den lovede mig, at jeg måtte holde op, når munden passer. Den passer aldrig."|« Elle m'a promis que je pourrais m'arrêter quand la bouche lui irait. Elle ne lui va jamais. »
Bryd de tre lænker om porten|Brise les trois chaînes de la porte
Lænke|Chaîne
Lænkerne er ikke for at holde dig ude.|Les chaînes ne sont pas là pour t'empêcher d'entrer.
Han satte dem selv på. For at blive.|C'est lui qui les a mises. Pour rester.
Den tredje lænke falder. Langt under dig ler nogen, og midt i latteren er der en, der græder.|La troisième chaîne tombe. Loin sous tes pieds, quelqu'un rit, et au milieu du rire, quelqu'un pleure.
Vejen til Smeltetronen er åben.|La route du Trône en fusion est ouverte.
Smeltefyrsten|Le Seigneur de la Fonte
Fæld Kharn Smeltefyrste|Vaincs Kharn, seigneur de la Fonte
Du lugter af Broks esse. Lever han?|Tu sens la forge de Brok. Il est en vie ?
Jeg smedede den en mund. Den kunne ikke bruge jern. Den vil have én, der er gået hele vejen derned af sig selv. Én, der bærer knebelen.|Je lui ai forgé une bouche. Le fer ne lui servait à rien. Elle veut quelqu'un qui soit descendu jusqu'ici de son plein gré. Quelqu'un qui porte le battant.
Det er dig, den har kaldt på. Siden den første nat. Gå ned, og sig nej til den. Det har ingen prøvet.|C'est toi qu'elle appelle. Depuis la première nuit. Descends et dis-lui non. Personne n'a jamais essayé.
Broks bror|Le frère de Brok
Du har set Kharn. Det kan jeg se på dig.|Tu as vu Kharn. Ça se lit sur ton visage.
Er der noget, jeg skal vide?|Il y a quelque chose que je devrais savoir ?
Sig, at han spurgte efter ham|Dire qu'il a demandé de ses nouvelles
Brok hører det uden at sige noget. Så smiler han for første gang. Fra nu af tager han kun halv pris for sit arbejde.|Brok écoute sans un mot. Puis il sourit pour la première fois. Désormais, il travaille pour toi à moitié prix.
Behold det for dig selv|Le garder pour toi
Kharns glød slukkes i din hånd. Du beholder varmen: +10 % kritisk skade og +5 % angrebsfart for altid.|La braise de Kharn s'éteint dans ta main. Tu en gardes la chaleur : +10 % de dégâts critiques et +5 % de vitesse d'attaque pour toujours.
Få Stemmen til at tie|Fais taire la Voix
Tag dem tilbage. Kræfterne fra sandet. De blev aldrig mine.|Reprends-la. La force du sable. Elle n'a jamais été à moi.
I tusind år har I ringet, så I slap for at høre mig bede. Jeg bad om at måtte sove.|Pendant mille ans, vous avez sonné pour ne pas m'entendre supplier. Je suppliais qu'on me laisse dormir.
Nu holder du knebelen. Ring, og jeg sover, så længe nogen husker at ringe. Knus den, og jeg er væk. Så er her ingen, der svarer jer mere.|Maintenant, c'est toi qui tiens le battant. Sonne, et je dormirai tant que quelqu'un pensera à sonner. Brise-le, et je disparais. Alors plus personne ici ne vous répondra.
Klokken venter|La cloche attend
Knebelen er din nu, og klokken hænger deroppe.|Le battant est à toi, et la cloche est là-haut.
Ring, og Stemmen sover, så længe nogen husker det. Knus knebelen, og den er væk for altid. Så er vi alene hernede.|Sonne, et la Voix dormira tant que quelqu'un s'en souviendra. Brise le battant, et elle disparaît à jamais. Alors nous serons seuls ici-bas.
Ring med klokken|Sonner la cloche
Klokken lyder over Askeporten for første gang i ugevis. Børnene græder ikke længere om natten. Nogen skal ringe igen i morgen, og alle ved, at det bliver dig.|La cloche résonne sur Porte-Cendre pour la première fois depuis des semaines. Les enfants ne pleurent plus la nuit. Il faudra sonner encore demain, et tout le monde sait que ce sera toi.
Klokkens fred: +20 % erfaring og guld for altid.|Paix de la cloche : +20 % d'expérience et d'or pour toujours.
Knus knebelen|Briser le battant
Der kommer ingen lyd. Så ånder hele dybet ud på én gang, og stjernerne over Askeporten ser nærmere ud. Ingen ved, hvad der kommer nu. For første gang er det ikke bestemt på forhånd.|Aucun son. Puis tout l'Abîme expire d'un coup, et les étoiles au-dessus de Porte-Cendre semblent plus proches. Personne ne sait ce qui va suivre. Pour la première fois, rien n'est écrit d'avance.
Dybets kræfter: +30 % chance for sjældne fund for altid.|Forces de l'Abîme : +30 % de chances de trouvailles rares pour toujours.
Det tavse sand|Le sable muet
Kom gennem muren|Franchis le mur
Find den gamle port|Trouve la vieille porte
Hvor du vågnede|Le lieu de ton réveil
De faldnes lejr|Le camp des morts
Den gamle port|La vieille porte
Gå selv ud ad porten. Vejsten og steder, du finder, kommer frem her.|Franchis la porte à pied. Les pierres de voyage et les lieux que tu trouves apparaîtront ici.
De døde holder på dig|Les morts te retiennent
Fyrre brødre. Jeg lærte dem at kende på deres fodtrin. Nu kender jeg dine.|Quarante frères. J'ai appris à les reconnaître à leurs pas. Maintenant, je connais les tiens.
Her går alle, der ledte efter hinanden. De er meget tæt på.|Ici marchent tous ceux qui se cherchaient. Ils sont tout près.
Mærk varmen. Sådan føles det, når nogen er lavet til noget.|Sens la chaleur. Voilà ce que ça fait d'être créé pour quelque chose.
Bank, bank. Han hamrer stadig. Han tror, det er hans egen idé.|Toc, toc. Il martèle encore. Il croit que l'idée vient de lui.
Der er du. Jeg har holdt en plads.|Te voilà. Je t'ai gardé une place.
Herfra er der ingen bund. Jeg har selv ledt.|À partir d'ici, il n'y a pas de fond. J'ai cherché moi-même.
Shh. Hun ruger.|Chut. Elle couve.
Han var konge. Jeg lod ham beholde kronen.|Il était roi. Je lui ai laissé la couronne.
Se dig godt for. En af jer går ud igen.|Regarde bien. L'un de vous deux ressortira.
Du finder alt det, de gemte. Selv det, de gemte for mig.|Tu trouves tout ce qu'ils ont caché. Même ce qu'ils m'ont caché, à moi.
Au. Nej, det gør ikke ondt. Jeg ville bare se, om du stoppede.|Aïe. Non, ça ne fait pas mal. Je voulais juste voir si tu t'arrêterais.
Tresindstyve. Du tæller ikke. Det gør jeg.|Soixante. Toi, tu ne comptes pas. Moi, si.
De bliver ikke færre, når du slår dem ihjel. Kun mere stille.|Les tuer ne les rend pas moins nombreux. Seulement plus silencieux.
Du er blevet god til det her. Hvem tror du, du øver dig for?|Tu te débrouilles de mieux en mieux. Pour qui crois-tu t'exercer ?
Læg dig ned. Jeg skal nok sige det til dem deroppe.|Allonge-toi. Je préviendrai ceux d'en haut.
Sådan. Det var ikke så svært.|Voilà. Ce n'était pas si difficile.
Du kommer igen. Det gør du altid. Derfor valgte jeg dig.|Tu reviendras. Tu reviens toujours. C'est pour ça que mon choix s'est porté sur toi.
Hils Edda. Hun svarede mig engang.|Salue Edda. Un jour, elle m'a répondu.
Dit hjerte larmer. Jeg kunne få det til at tie.|Ton cœur fait du bruit. Je pourrais le faire taire.
Du slog en konge ihjel for at komme forbi. Det gjorde jeg også.|Tu as tué un roi pour passer. Moi aussi.
De døde på Gravmarken taler alle med den samme stemme. Ingen ved, hvis den er.|Les morts des Champs des Tombes parlent tous avec la même voix. Personne ne sait à qui elle est.
Den kom op ad klostrets brønd for syv nætter siden og bad abbeden om klokkens knebel.|Il y a sept nuits, elle est sortie du puits de l'abbaye et a demandé à l'abbé le battant de la cloche.
Den har ingen mund. Den, der bærer knebelen, kan den tale igennem. Nu bærer du den.|Elle n'a pas de bouche. Elle peut parler à travers qui porte le battant. Maintenant, c'est toi qui le portes.
Den har kaldt på dig fra den første nat. Den venter på Klokkens bund.|Elle t'appelle depuis la première nuit. Elle t'attend au Fond de la Cloche.
Stemmen er tavs. Klokken venter på din beslutning.|La Voix s'est tue. La cloche attend ta décision.
Klokken i Askeklostret har ringet hver nat i tusind år. For syv nætter siden holdt den op.|La cloche de l'Abbaye des Cendres a sonné chaque nuit pendant mille ans. Il y a sept nuits, elle s'est arrêtée.
Nu går de døde, og de taler alle med den samme stemme.|Maintenant les morts marchent, et ils parlent tous avec la même voix.
Rejs jer, brødre. Den her vil lukke jeres øjne igen.|Levez-vous, mes frères. On veut encore vous fermer les yeux.
Hør den. Den har aldrig tiet. Den har kun ventet på dig.|Écoute-la. Elle ne s'est jamais tue. Elle t'attendait, c'est tout.
Du hørte klokken og kom alligevel. Stemmen sagde, at du ville.|Tu as entendu la cloche, et te voilà quand même. La Voix l'avait dit.
Gulvet er mit. Stå, hvor du kan.|Le sol est à moi. Tiens-toi où tu peux.
Kæderne brast for hans skyld! For hans skyld!|Les chaînes ont cédé pour elle ! Pour elle !
Endnu et stykke jern til hans klokke.|Encore un morceau de fer pour sa cloche.
Hvem af os er dig?|Lequel de nous est toi ?
Bliv stille. Bliv her. Bliv min.|Tais-toi. Reste ici. Sois à moi.
Endelig. Jeg har kaldt på dig, siden du fik dit navn.|Enfin. Je t'appelle depuis le jour où tu as reçu ton nom.
Den hvæser, og gulvet svarer.|Elle siffle, et le sol répond.
Jeg var konge, da jeres sten var sand.|J'étais roi quand vos pierres n'étaient que du sable.
Hvem løfter låget på min kiste?|Qui soulève le couvercle de mon cercueil ?
Jeg kender dit næste skridt.|Je connais ton prochain pas.
Jeg er den, du var, før du gik herned.|Je suis ce que tu étais avant de descendre ici.
Edda|Edda
Tove|Tove
Ylva|Ylva
Brok|Brok
Broder Aske|Frère Aske
Kharn|Kharn
Morvar|Morvar
Kætteren Ulv|Ulv l'Hérétique
Den blinde klokker|La sonneuse aveugle
Jæger|Chasseuse
Den sidste munk|Le dernier moine
Tal med ham|Parle-lui
Han giver op|Il se rend
Forbandet kiste|Coffre maudit
Bind op|Détacher
Giv ham en eliksir|Lui donner une potion
Fanget kone|Femme captive
Fangen|La captive
Såret soldat|Soldat blessé
Fange|Captif
Ylvas kasse|La caisse d'Ylva
Jeg tabte en kasse i De knuste haller, da klokken tav. Den er tung, og den klirrer. Kig ikke i den.|J'ai perdu une caisse dans les Salles brisées quand la cloche s'est tue. Elle est lourde et elle tinte. Ne regarde pas dedans.
Du kiggede. Det er helt i orden. Jeg havde også kigget.|Tu as regardé. Ce n'est rien. J'aurais fait pareil.
Glødesilke|Soie de braise
Glødeedderkopper spinder silke, der ikke kan brænde. Skaf mig otte tråde, og lad være med at spørge, hvem der køber dem.|Les araignées de braise filent une soie qui ne brûle pas. Rapporte-moi huit fils et ne demande pas qui les achète.
Skaf glødesilke fra glødeedderkopper|Prends de la soie de braise aux araignées de braise
Smukt. Kunden er mig. Jeg sover tæt på bålet.|Magnifique. La cliente, c'est moi. Je dors près du feu.
Det, de gemte|Ce qu'ils cachaient
Munkene gemte alt i kister, også deres synder. Åbn fem af dem, og fortæl mig, hvad der var i.|Les moines cachaient tout dans des coffres, même leurs péchés. Ouvres-en cinq et dis-moi ce qu'il y avait dedans.
Åbn kister|Ouvre des coffres
Guld og knogler. Det siger nok om et kloster.|De l'or et des os. Ça en dit long sur une abbaye.
Vand, der husker|L'eau qui se souvient
Vandet under Vandfaldsbroen har smag af gamle ord. Fyld mine to krukker. Drik ikke af dem.|L'eau sous le Pont des Cascades a le goût des vieux mots. Remplis mes deux jarres. N'en bois pas.
Ylvas krukke|Jarre d'Ylva
Fyld Ylvas krukker|Remplis les jarres d'Ylva
Tak. En slurk af det her, og man husker sin mors stemme.|Merci. Une gorgée, et on se rappelle la voix de sa mère.
Kun det bedste|Rien que le meilleur
Mine kunder vil have ting med navne. Find tre sjældne eller bedre, så lærer jeg dig at kende dem på lyden.|Mes clients veulent des objets qui portent un nom. Trouves-en trois, rares ou mieux, et je t'apprendrai à les reconnaître au son.
Saml sjældne ting op|Ramasse des objets rares
Hør, sådan ringer en god ring. Tag den her. Den ringer ikke for mig længere.|Écoute, voilà comment sonne un bon anneau. Prends celui-ci. Il ne sonne plus pour moi.
Perlen i slaggen|La perle dans les scories
I Essen ligger en ædelsten, som smeden Kharn aldrig fik brugt. Golemerne passer på den. Hent den.|Dans la Forge se trouve une gemme que le forgeron Kharn n'a jamais utilisée. Les golems la gardent. Rapporte-la.
Kharns perle|Perle de Kharn
Giv den til Ylva|La donner à Ylva
Hun holder den op mod ilden og siger ikke noget længe. Så betaler hun det dobbelte.|Elle la lève devant le feu et se tait longtemps. Puis elle paie le double.
Behold den|La garder
Ylva ser på din taske og smiler. "Det havde jeg også gjort."|Ylva regarde ton sac et sourit. « J'aurais fait pareil. »
Godt jern|Du bon fer
Sjæleløse går rundt med gode klinger og dårlige hænder. Bring mig seks sværdstumper, så gør jeg dit våben bedre.|Les Sans-âme se promènent avec de bonnes lames et de mauvaises mains. Apporte-moi six tronçons d'épée et j'améliorerai ton arme.
sværdstump|tronçon d'épée
Tag sværdstumper fra sjæleløse|Prends des tronçons d'épée aux Sans-âme
Det her var engang min fars arbejde. Nu er det dit.|C'était l'œuvre de mon père, autrefois. Maintenant, c'est à toi.
Min anden hammer|Mon autre marteau
Jeg kastede min bedste hammer efter et genfærd i Klagegangen. Den gik lige igennem. Hent den.|J'ai lancé mon meilleur marteau sur un spectre dans la Galerie des Lamentations. Il est passé au travers. Rapporte-le.
Broks hammer|Marteau de Brok
Der er du, gamle ven. Nej, ikke dig. Hammeren.|Te voilà, mon vieux. Non, pas toi. Le marteau.
Prøvestenen|La pierre de touche
Alle vil have ny rustning. Ingen vil passe på den gamle. Forstærk én ting hos mig, så taler vi samme sprog.|Tout le monde veut une armure neuve. Personne ne veut soigner la vieille. Fais renforcer un objet chez moi et on parlera la même langue.
Forstærk en ting hos Brok|Fais renforcer un objet par Brok
Kan du høre forskellen? Det kan den, du slår, også.|Tu entends la différence ? Ceux que tu frappes aussi.
Hjerter af slagge|Cœurs de scories
Slaggegolemer har en kerne, der aldrig bliver kold. Fire af dem kan holde min esse i gang hele vinteren.|Les golems en fusion ont un noyau qui ne refroidit jamais. Avec quatre, ma forge tiendra tout l'hiver.
Tag hjerter fra slaggegolemer|Prends des cœurs aux golems en fusion
Varm som den dag, de blev lavet. Stakkels dyr.|Chauds comme au jour de leur création. Pauvres bêtes.
Ambolten synger|L'enclume qui chante
I Essen står en ambolt, der selv kalder på jernet. Slå på den, og hold stand, til den er færdig med at synge.|Dans la Forge, une enclume appelle le fer toute seule. Frappe-la et tiens bon jusqu'à la fin de son chant.
Syngende ambolt|Enclume chantante
Den sang for dig. Den har ikke sunget for nogen siden Kharn.|Elle a chanté pour toi. Elle n'avait chanté pour personne depuis Kharn.
Brevet|La lettre
Kharn skrev altid breve, han ikke sendte. Hvis der ligger et i Lænkeværket, vil jeg have det. Læs det ikke højt.|Kharn écrivait toujours des lettres qu'il n'envoyait pas. S'il y en a une dans le Hall des Chaînes, je la veux. Ne la lis pas à voix haute.
Et brev|Une lettre
"Kære Brok. Du sagde, jeg ville brænde mig." Det er alt, der står.|« Cher Brok. Tu disais que je me brûlerais. » C'est tout ce qui est écrit.
Lys til de døde|Des cierges pour les morts
Jeg er blind, men jeg kan mærke, når et lys mangler. Der mangler fire i Klagegangen.|Je suis aveugle, mais je sens quand il manque un cierge. Il en manque quatre dans la Galerie des Lamentations.
Dødslys|Cierge des morts
Tænd dødslysene|Allume les cierges des morts
Nu kan de se vejen. Det er mere, end jeg kan.|Maintenant, ils voient le chemin. C'est plus que moi.
Søster Alvild|Sœur Alvild
Min søster gik ind i Klagegangen for at trøste genfærdene. Nu er hun et af dem. Hjælp hende ud.|Ma sœur est entrée dans la Galerie des Lamentations pour consoler les spectres. Elle est devenue l'un d'eux. Aide-la à en sortir.
Hun sang, da du slog. Det var godt gjort. Tag hendes smykke.|Elle chantait quand tu as frappé. C'était bien fait. Prends son bijou.
Hundrede slag|Cent coups
Klokken slog hundrede slag ved midnat. Kan du? Uden at tabe rytmen?|La cloche sonnait cent coups à minuit. Tu peux en faire autant ? Sans perdre le rythme ?
Nå en Dybderus på x100|Atteins une Frénésie de l'Abîme de x100
Jeg talte med. Hundrede. Måske et mere.|J'ai compté. Cent. Peut-être un de plus.
Under alting|Sous toute chose
Dybet har ingen bund. Det siger de. Gå fem etager ned, og fortæl mig, om de lyver.|L'Abîme n'a pas de fond. C'est ce qu'on dit. Descends de cinq étages et dis-moi s'ils mentent.
Nå etage 5 i Det endeløse dyb|Atteins l'étage 5 de l'Abîme sans fin
Ingen bund. Hm. Så faldt min tro i det mindste ikke på noget hårdt.|Pas de fond. Hum. Au moins, ma foi n'est pas tombée sur quelque chose de dur.
Den tørstige bøn|La prière assoiffée
Munkene fastede, før de gik i kamp. Gå gennem en hel etage uden at drikke en eliksir.|Les moines jeûnaient avant le combat. Traverse un étage entier sans boire une seule potion.
Klar en etage uden eliksir|Termine un étage sans potion
Så er du stærkere end abbeden. Han havde altid en flaske i ærmet.|Alors tu as plus de force que l'abbé. Il avait toujours un flacon dans sa manche.
Rosenkranse|Des chapelets
Kultisterne var mine brødre for en uge siden. Bring mig deres rosenkranse. Seks er nok. Jeg kan navnene.|Les cultistes étaient mes frères il y a une semaine. Rapporte-moi leurs chapelets. Six suffiront. Je connais les noms.
Tag rosenkranse fra kultister|Prends des chapelets aux cultistes
Anders. Mathis. Den lille Povl. Tak.|Anders. Mathis. Le petit Povl. Merci.
Den sidste salme|Le dernier cantique
Salmebogen blev revet i tre på Vandfaldsbroen. Uden den husker jeg kun omkvædet.|Le livre de cantiques a été déchiré en trois sur le Pont des Cascades. Sans lui, je ne me rappelle que le refrain.
Side af salmen|Page du cantique
Find siderne fra salmebogen|Trouve les pages du livre de cantiques
Åh. Det er ikke en salme. Det er en advarsel.|Oh. Ce n'est pas un cantique. C'est un avertissement.
Kætteren|L'hérétique
Broder Ulv sagde, at klokken var ond. Vi smed ham ud. Nu går han rundt i Vandfaldsbroens skygger. Stands ham, hvis du må.|Frère Ulv disait que la cloche était mauvaise. Nous l'avons chassé. Il erre maintenant dans l'ombre du Pont des Cascades. Arrête-le s'il le faut.
Bær dem hjem|Ramène-les
Der ligger fem brødre i Klagegangen, som ingen har begravet. Læg en hånd på dem, så er de ikke glemt.|Cinq frères gisent dans la Galerie des Lamentations, et personne ne les a enterrés. Pose la main sur eux, et ils ne seront pas oubliés.
En glemt broder|Un frère oublié
Læg en hånd på de glemte brødre|Pose la main sur les frères oubliés
Fem mere. Snart er jeg den eneste, der mangler.|Cinq de plus. Bientôt, il ne manquera que moi.
Første jagt|Première chasse
Du ligner en, der kan holde på en klinge. Fæld tredive af dem, så lærer jeg dit navn.|Tu as l'air de savoir tenir une lame. Abats-en trente et j'apprendrai ton nom.
Fæld fjender|Abats des ennemis
Tredive. Jeg hedder Tove.|Trente. Moi, c'est Tove.
Gravvogteren Grum|Grum, gardien des tombes
Der går en gravvogter på Vandfaldsbroen med et navn. Dem med navne er værst. Han hedder Grum.|Un gardien des tombes qui porte un nom rôde sur le Pont des Cascades. Ceux qui ont un nom sont les pires. Il s'appelle Grum.
Så blev broen lidt bredere.|Le pont est un peu plus large, maintenant.
Krumme buer|Arcs tordus
Gravskytter bruger sener af gud ved hvad. De holder bedre end mine. Fem af dem.|Les archers des tombes utilisent des cordes en Dieu sait quoi. Elles tiennent mieux que les miennes. Il m'en faut cinq.
Tag buesener fra gravskytter|Prends des cordes d'arc aux archers des tombes
De lugter. De virker.|Elles puent. Elles marchent.
Nogle af dem lyser. Dybet har valgt dem. Fæld otte af de lysende.|Certains brillent. L'Abîme les a choisis. Abats huit de ceux qui brillent.
Fæld lysende fjender|Abats des ennemis lumineux
Otte. Dybet må finde nogle nye.|Huit. L'Abîme devra en trouver d'autres.
Moder Glød|Mère Braise
Hver edderkop har en mor. Hun bor på Slaggebroerne, og hun er større end mit telt.|Chaque araignée a une mère. Elle vit sur les Ponts de Scories, et elle est plus grosse que ma tente.
Større end teltet, ikke? Ingen tror mig nogensinde.|Plus grosse que la tente, hein ? On ne me croit jamais.
Den, der ikke brænder|Celui qui ne brûle pas
I Lænkeværket går en golem, som selv lavaen er bange for. Kald ham Slukkeren.|Dans le Hall des Chaînes rôde un golem que même la lave craint. Appelle-le l'Éteigneur.
Slukkeren|L'Éteigneur
Den er kold nu. Altså helt kold.|Il est froid, maintenant. Vraiment froid, je veux dire.
Dybets jæger|Chasseur de l'Abîme
Gå ned i Det endeløse dyb, og fæld femten af de lysende dernede. Så har jeg ikke mere at lære dig.|Descends dans l'Abîme sans fin et abats-y quinze de ceux qui brillent. Après ça, je n'aurai plus rien à t'apprendre.
Fæld lysende fjender i Dybet|Abats des ennemis lumineux dans l'Abîme
Tag den her. Den var min, dengang jeg var den bedste.|Prends ça. C'était à moi du temps où j'étais la meilleure.
Uden en skramme|Sans une égratignure
En rigtig jæger bliver ikke ramt. Fæld tyve uden at tage skade.|Un vrai chasseur ne se fait pas toucher. Abats-en vingt sans subir de dégâts.
Fæld fjender i træk uden at blive ramt|Abats des ennemis d'affilée sans être touché
Tyve. Og ikke en plet på dig. Det er næsten uhøfligt.|Vingt. Et pas une tache sur toi. C'en est presque impoli.
Fuld opsætning|Équipement complet
En kæde er kun så god som det led, du glemte. Hav noget på alle otte pladser, og kom tilbage.|Une chaîne ne vaut que par le maillon qu'on a oublié. Porte quelque chose à chacun des huit emplacements et reviens.
Hav udstyr på alle pladser|Porte un équipement à chaque emplacement
Nu ligner du en, der har tænkt sig at komme hjem igen.|Maintenant, tu as l'air de vouloir rentrer un jour.
Alterets pris|Le prix de l'autel
De gamle altre giver kraft, men ingen har skrevet ned, hvad de tager. Rør ved fire, og sig, hvordan du har det.|Les vieux autels donnent de la force, mais personne n'a noté ce qu'ils prennent. Touches-en quatre et dis-moi comment tu te sens.
Rør ved altre|Touche des autels
Du ser ud, som du plejer. Det skriver jeg ned.|Tu as la même tête que d'habitude. Je le note.
et evnepoint|un point de compétence
dit våben er forstærket|ton arme est renforcée
Historien er slut, men dybet er ikke.|L'histoire est finie, mais pas l'Abîme.
Nok! Jeg sagde det til dem. Klokken var forkert. De smed mig i vandet for det.|Assez ! Je le leur avais dit. La cloche était fausse. Ils m'ont jeté à l'eau pour ça.
Morvar ved det nu. Lad mig gå, så hjælper jeg dig, når du står foran ham.|Morvar le sait, maintenant. Laisse-moi partir, et je t'aiderai quand tu seras devant lui.
Morvar fik det at vide til sidst. Lad mig gå. Der er ikke flere at advare.|Morvar a fini par l'apprendre. Laisse-moi partir. Il n'y a plus personne à prévenir.
Lad ham gå|Le laisser partir
Ulv var altid den eneste, der stillede spørgsmål. Måske skulle vi have svaret.|Ulv était toujours le seul à poser des questions. Nous aurions peut-être dû répondre.
Afslut det|En finir
Bliv ved lyden, til den er færdig|Reste près du son jusqu'à la fin
Ulv kommer dig til hjælp|Ulv vient à ton aide
"Jeg skylder dig en."|« Je t'en dois une. »
Du gik for langt væk. Prøv igen, når du vil|Tu es trop loin. Réessaie quand tu veux
Forbandelsen er brudt|La malédiction est levée
Kisten var forbandet|Le coffre était maudit
Overlev, så er den din|Survis et il est à toi
Ikke endnu! De er her stadig!|Pas encore ! Ils sont toujours là !
De ville give mig til dybet. Jeg har kun det her at give dig.|Ils voulaient me donner à l'Abîme. Je n'ai que ceci à t'offrir.
Jeg hørte klokken svare nede fra. Sig til Edda, at hun har ret.|J'ai entendu la cloche répondre d'en bas. Dis à Edda qu'elle a raison.
Tak. Jeg finder selv vejen op.|Merci. Je remonterai par moi-même.
Den tog min arm og min kammerat. Har du en eliksir? Jeg kan ikke betale. Ikke i dag.|Ça m'a pris mon bras et mon camarade. Tu as une potion ? Je ne peux pas payer. Pas aujourd'hui.
Det glemmer jeg ikke. Måske ses vi igen.|Je n'oublierai pas. On se reverra peut-être.
Folk tror, jeg savner at se. Jeg savner at høre klokken.|On croit que la vue me manque. C'est la cloche qui me manque.
Når du går ned, så tæl trinene. Når du går op, så lad være.|En descendant, compte les marches. En remontant, ne compte pas.
Dybet er ikke ondt. Det er sultent. Det er noget andet.|L'Abîme n'est pas mauvais. Il a faim. Ce n'est pas la même chose.
Der er stille i nat. Det plejede at være et godt tegn.|C'est calme cette nuit. Avant, c'était bon signe.
Jeg jager ikke for sjov. Jeg jager, fordi jeg er god til det.|Je ne chasse pas pour le plaisir. Je chasse parce que je suis douée.
Rul altid mod siden. Aldrig bagud. Bagud er der altid en til.|Roule toujours sur le côté. Jamais en arrière. Derrière, il y en a toujours un autre.
Rødt på gulvet betyder flyt dig. Det er hele undervisningen.|Du rouge au sol, ça veut dire : bouge. La leçon est finie.
Jeg ringer stadig med hånden i søvne.|La nuit, ma main sonne encore toute seule.
Vi var fyrre brødre. Nu er jeg en god samling.|Nous étions quarante frères. Maintenant, je suis une belle assemblée à moi seul.
Morvar lærte mig at læse. Det gør det sværere.|Morvar m'a appris à lire. Ça rend les choses plus dures.
Priserne er høje, fordi kunderne dør. Det er ikke personligt.|Les prix sont élevés parce que les clients meurent. Rien de personnel.
Slå hårdt, og passer du på klingen, passer den på dig.|Frappe fort, et si tu prends soin de ta lame, elle prendra soin de toi.
Du fandt den. Må jeg få den?|Tu l'as trouvée. Je peux l'avoir ?
dit eget valg|ton propre choix
Tag opgaven|Accepter la quête
Ny opgave|Nouvelle quête
En soldat med én arm var her. Han sagde ikke dit navn, men han efterlod den her til dig.|Un soldat manchot est passé. Il n'a pas dit ton nom, mais il a laissé ça pour toi.
Ja?|Oui ?
Køb og sælg|Acheter et vendre
Brug essen|Utiliser la forge
Farvel|Au revoir
ædelsten|gemme
en ædelsten|une gemme
et bedre våben|une meilleure arme
Du har ingen opgaver lige nu. Folk med et udråbstegn i lejren har brug for hjælp.|Tu n'as aucune quête en ce moment. Au camp, les gens avec un point d'exclamation ont besoin d'aide.
Lysporten til lejren|Porte de lumière vers le camp
Ned til næste etage|Descendre à l'étage suivant
Du er på benene igen|Te revoilà debout
Spillet kunne ikke starte 3D-grafikken på denne enhed.|Le jeu n'a pas pu lancer les graphismes 3D sur cet appareil.
Dansk|Dansk
English|English
Etage|Étage
Niveau|Niveau
Lejren, {0}|Le camp, {0}
{0} ({1} af {2})|{0} ({1} sur {2})
Find {0} steder: {1}|Trouve {0} lieux : {1}
Find {0}|Trouve {0}
Skaf {0} fra {1}|Obtiens {0} : {1}
Rør ved {0}, og hold stand|Touche et tiens bon : {0}
Klaret: {0}|Terminé : {0}
Belønning: {0}|Récompense : {0}
Belønning: {0}.|Récompense : {0}.
Sted: {0}. Belønning: {1}.|Lieu : {0}. Récompense : {1}.
{0} er varm og tungere, end den ser ud. {1} venter på den i lejren.|{0} : c'est chaud et plus lourd qu'il n'y paraît. {1} l'attend au camp.
{0} er fundet|Trouvé : {0}
{0}: {1} af {2}|{0} : {1} sur {2}
{0}: {1}|{0} : {1}
{0}: {1}.|{0} : {1}.
{0} eliksirer|{0} potions
Du har reddet {0} fange|Tu as sauvé {0} captif
Du har reddet {0} fanger|Tu as sauvé {0} captifs
{0} af {1} kapitler|{0} chapitres sur {1}
Akt {0}, kapitel {1}, {2}|Acte {0}, chapitre {1}, {2}
Du klarede|Accompli
Dit valg|Ton choix
Hjulpet|Aidés
Dem, du har hjulpet|Ceux que tu as aidés
{0} mangler endnu|Encore {0} à faire
Når du har klaret en sideopgave, står den, du hjalp, her.|Quand tu accomplis une quête secondaire, la personne que tu as aidée apparaît ici.
Historien|L'histoire
Sideopgaver|Quêtes secondaires
Tal med {0} i lejren|Parle à {0} au camp
Tal med {0}|Parle à {0}
{0} af {1} klaret|{0} sur {1} terminées
{0} af {1} klaret. {2} venter i lejren|{0} sur {1} terminées. {2} t'attendent au camp
Hold stand i {0}|Tiens bon : {0}
Gå ud ad porten, eller tag vejstenen. Målet er {0}|Franchis la porte ou prends la pierre de voyage. Ton but : {0}
Følg vejen mod {0}|Suis la route vers {0}
Gå ind i {0}|Entre dans {0}
Find lysporten til {0}|Trouve la porte de lumière vers {0}
Det skal ske på {0}|Cela se passe dans {0}
Ældgammel {0}|{0} antique
Gå ned til {0}|Descends vers {0}
Prøve {0}|Épreuve {0}
Hold stand i {0} sekunder|Tiens bon pendant {0} secondes
Tal med {0} her i lejren|Parle à {0} ici, au camp
{0} sekunder|{0} secondes
{0} % af din skade.|{0} % de tes dégâts.
{0} % af din skade flere gange i sekundet.|{0} % de tes dégâts plusieurs fois par seconde.
eliksirer|potions
erfaring|expérience
Det endeløse dyb {0}|L'Abîme sans fin {0}
Dybet tog {0} guld. Dit udstyr og dit niveau beholder du.|L'Abîme t'a pris {0} or. Tu gardes ton équipement et ton niveau.
Længste rus|Plus longue frénésie
Tilbage til lejren|Retour au camp
KRIT!|CRIT !
KRIT|CRIT
Brydende bølge|Vague déferlante
Stødet fortsætter som en bølge gennem jorden og lammer alt på en lang linje.|Le coup se prolonge en une vague dans le sol et étourdit tout sur une longue ligne.
Kastet skjold|Bouclier lancé
Skjoldet flyver ud, springer mellem op til fem fjender og kommer tilbage til dig.|Le bouclier s'envole, rebondit sur cinq ennemis au plus et revient vers toi.
Flammespor|Sillage de flammes
Du efterlader et spor af ild, som fjenderne må gå igennem.|Tu laisses une traînée de feu que les ennemis doivent traverser.
Tre stormløb|Trois charges
Du kan storme tre gange lige efter hinanden. De to sidste er gratis.|Tu peux charger trois fois de suite. Les deux dernières sont gratuites.
Efterskælv|Répliques
Jorden ryster tre gange mere på det samme sted.|Le sol tremble encore trois fois au même endroit.
Revnen|La faille
Slaget åbner en lang, brændende revne foran dig.|Le coup ouvre une longue faille brûlante devant toi.
Viet jord|Terre consacrée
Ilden bliver på stedet, fylder mere og heler dig, så længe du står i den. Den er længere om at blive klar igen.|Le feu reste sur place, s'étend davantage et te soigne tant que tu t'y tiens. Il met plus de temps à être de nouveau prêt.
Tre sole|Trois soleils
Tre kugler af ild kredser om dig og brænder alt, de rører.|Trois boules de feu tournent autour de toi et brûlent tout ce qu'elles touchent.
Skrækråb|Cri d'effroi
Fjenderne omkring dig stivner i to sekunder, og du heles for hver af dem.|Les ennemis autour de toi se figent deux secondes, et chacun d'eux te soigne.
De gamle riddere|Les vieux chevaliers
To riddere af lys rejser sig og kæmper ved din side, så længe råbet varer.|Deux chevaliers de lumière se lèvent et combattent à tes côtés tant que dure le cri.
Dommens søjle|Pilier du Jugement
Én kæmpe søjle, der bliver ved med at brænde i fire sekunder.|Un seul pilier immense qui brûle pendant quatre secondes.
Lyskors|Croix de lumière
Søjlerne marcherer ud fra dig i fire retninger.|Les piliers avancent depuis toi dans quatre directions.
Splintret kugle|Boule éclatée
Kuglen springer i fem mindre kugler, når den rammer.|La boule éclate en cinq plus petites à l'impact.
Den lille sol|Le petit soleil
En stor, langsom sol ruller fremad og brænder alt omkring sig.|Un grand soleil lent roule droit devant et brûle tout autour de lui.
Tre sten|Trois pierres
Tre mindre meteorer falder efter hinanden.|Trois météores plus petits tombent l'un après l'autre.
Krater|Cratère
Stenen efterlader et krater af lava, der brænder i fem sekunder.|La pierre laisse un cratère de lave qui brûle pendant cinq secondes.
Stormens herre|Maître de la tempête
Ilden falder omkring dig og følger med, hvor du går.|Le feu tombe autour de toi et te suit où que tu ailles.
Askens øje|Œil de cendre
Al ilden falder på ét sted og trækker fjenderne ind.|Tout le feu tombe au même endroit et attire les ennemis.
Dybfrost|Gel profond
Istapper|Stalactites
Tolv istapper skyder ud fra dig og går gennem fjender.|Douze stalactites jaillissent de toi et traversent les ennemis.
Kuglelyn|Foudre en boule
En kugle af lyn driver langsomt fremad og rammer alt, den kommer nær.|Une boule de foudre avance lentement et frappe tout ce qui s'en approche.
Voksende lyn|Foudre croissante
Lynet springer dobbelt så langt og slår hårdere for hvert hop.|L'éclair saute deux fois plus loin et frappe plus fort à chaque bond.
Isfængsel|Prison de glace
Fjenderne fryser fast fra start, og isen sprænges, når den slipper.|Les ennemis gèlent aussitôt, et la glace éclate en les relâchant.
Snestorm|Blizzard
Kulden følger med dig i otte sekunder.|Le froid te suit pendant huit secondes.
Knoglekæmpe|Géant d'os
Ét kæmpe skelet i stedet for flere små. Det slår i jorden og tåler meget.|Un squelette géant au lieu de plusieurs petits. Il martèle le sol et encaisse beaucoup.
Skeletskytter|Archers squelettes
Skeletterne skyder på afstand og bliver tæt på dig.|Les squelettes tirent à distance et restent près de toi.
Skjoldstødet slår tre gange, og hvert slag når længere.|Le Coup de bouclier frappe trois fois, et chaque coup porte plus loin.
Stormløbet ender i et brag, der vælter alle.|La charge s'achève par une déflagration qui renverse tout le monde.
Gravhammeren kalder fem lyssøjler ned over fjenderne.|Le Marteau tombal fait s'abattre cinq piliers de lumière sur les ennemis.
Fjender, der dør i din hellige ild, eksploderer.|Les ennemis qui meurent dans ton feu sacré explosent.
Krigsråbet gør dine andre evner klar igen med det samme.|Le Cri de guerre recharge aussitôt tes autres compétences.
Hver lyssøjle, der rammer, heler dig og giver mana.|Chaque pilier de lumière qui touche te soigne et rend du mana.
Hver tredje ildkugle er kæmpestor.|Une boule de feu sur trois est gigantesque.
Meteoren får følge af fire små.|Quatre petits météores suivent le grand.
Mens askestormen raser, koster dine evner ingen mana.|Tant que la Tempête de cendres fait rage, tes compétences ne coûtent pas de mana.
Fjender, der dør af din isnova, springer i en ny isnova.|Les ennemis tués par ta Nova de glace éclatent en une nouvelle nova.
Kædelynet slår to gange og giver mana for hver, det rammer.|La Chaîne d'éclairs frappe deux fois et rend du mana pour chaque ennemi touché.
Fjender i isgraven tager 40 % mere skade af alt.|Les ennemis dans le Tombeau de glace subissent 40 % de dégâts en plus de toutes sources.
Dine skeletter eksploderer, når de falder, og rejser sig én gang mere.|Tes squelettes explosent en tombant et se relèvent une fois de plus.
Den tredje hånd|La Troisième Main
Stormens hove|Sabots de la Tempête
Klokkerens hammer|Marteau du Sonneur
Ligbålets glød|Braises du Bûcher
Råbets maske|Masque du Cri
Søjlebærerens kåbe|Robe du Porteur de Piliers
Tre brændte fingre|Trois Doigts brûlés
Faldet stjernesten|Pierre d'Étoile tombée
Kåben af aske|Robe de Cendre
Vinterskridt|Pas de l'Hiver
Fanget torden|Tonnerre captif
Isdronningens krone|Couronne de la Reine des Glaces
Knoglekongens scepter|Sceptre du Roi des Os
Hvert tiende slag sender en trykbølge ud omkring dig.|Un coup sur dix envoie une onde de choc autour de toi.
Dine evner koster liv i stedet for mana, og du slår 20 % hårdere.|Tes compétences coûtent de la vie au lieu du mana, et tu frappes 20 % plus fort.
Står du stille et øjeblik, får du et skjold, der tager det næste slag.|Reste immobile un instant et tu gagnes un bouclier qui absorbe le prochain coup.
Du slår 30 % hårdere mod udvalgte fjender og bosser.|Tu frappes 30 % plus fort contre les élus et les boss.
Jo færre fjender omkring dig, jo hårdere slår du. Op til 40 % mod en enkelt.|Moins il y a d'ennemis autour de toi, plus tu frappes fort. Jusqu'à 40 % contre un seul.
Krukker, kasser og tønder eksploderer, når de går i stykker.|Les jarres, caisses et tonneaux explosent en se brisant.
Fjender tæt på dig brænder.|Les ennemis proches de toi brûlent.
Når du parerer, går alle fjender i stå et øjeblik.|Quand tu pares, tous les ennemis se figent un instant.
Din ultimative evne fyldes 60 % hurtigere.|Ta compétence ultime se remplit 60 % plus vite.
Under halvt liv heler hvert drab dig.|Sous la moitié de ta vie, chaque ennemi tué te soigne.
Når du ruller, flyver der tre dolke mod de nærmeste fjender.|Quand tu roules, trois dagues partent vers les ennemis les plus proches.
Når du parerer, slår en lyssøjle ned på fjenden.|Quand tu pares, un pilier de lumière s'abat sur l'ennemi.
Hver femte evne er gratis og slår dobbelt så hårdt.|Une compétence sur cinq est gratuite et frappe deux fois plus fort.
Bosser og kister giver altid jernstøv, og alt guld tæller 25 % mere.|Les boss et les coffres donnent toujours de la poussière de fer, et tout l'or compte 25 % de plus.
Den ellevte klang|Le Onzième Son
Blodpagten|Le Pacte de Sang
Den stilles krone|Couronne du Silencieux
Jægerens hjørnetand|Croc du Chasseur
Den sidste mands greb|Poigne du Dernier Homme
Gravrøverens støvler|Bottes du Pilleur de Tombes
Fakkelbærerens dragt|Habit du Porte-Flambeau
Det stoppede ur|La Montre arrêtée
Utålmodighed|Impatience
Vægterens blik|Regard du Veilleur
Nattens dansers|Danseur de la Nuit
Den sidste portvagts|Dernier Gardien de la Porte
Askens døtres|Filles des Cendres
Smedeslægtens|Héritage des Forgerons
Runen {0}|Rune : {0}
Is|Glace
Jern|Fer
Vind|Vent
Torden|Tonnerre
Blod|Sang
Nat|Nuit
Sol|Soleil
Sjæl|Âme
Smedens vrede|Colère du Forgeron
Stormkald|Appel de la Tempête
Natterov|Rapt nocturne
Himlens dom|Jugement du Ciel
Det sidste ord|Le Dernier Mot
Vinterens mur|Mur de l'Hiver
Kødets ed|Serment de Chair
Skyggegang|Marche de l'Ombre
Daggry|Point du Jour
Dæmonens blik|Regard du Démon
Rasende kald|Appel furieux
Klart hoved|Tête claire
Forstærk|Renforcer
Runer|Runes
Kræfter|Pouvoirs
Smed nyt|Forger
{0} for {1} guld og {2} jernstøv|{0} pour {1} or et {2} poussière de fer
{0} jernstøv|{0} poussière de fer
+{0} jernstøv|+{0} poussière de fer
+{0} guld, +{1} jernstøv|+{0} or, +{1} poussière de fer
Indgraveret|Gravé
Indgår i runeordene {0}|Fait partie des mots runiques {0}
Kan blive bedre fra niveau {0}|Peut encore s'améliorer à partir du niveau {0}
Forstærk til +{0} for {1} guld|Renforcer à +{0} pour {1} or
Forstærk til +{0} for {1} guld og {2} jernstøv|Renforcer à +{0} pour {1} or et {2} poussière de fer
Tag stenene ud for {0} guld|Retirer les pierres pour {0} or
Hver forstærkning gør alle tal på tingen 10 % bedre. Fra +{0} koster det også jernstøv.|Chaque renfort améliore toutes les valeurs de l'objet de 10 %. À partir de +{0}, il coûte aussi de la poussière de fer.
Runeordet sidder i dit udstyr.|Le mot runique est dans ton équipement.
Du har ikke noget på som {0}.|Tu ne portes rien ici : {0}.
Dit {0} skal have to huller. Brok kan bore dem.|Il faut deux châsses : {0}. Brok peut les percer.
Du mangler en rune. De falder fra udvalgte fjender, bosser og kister.|Il te manque une rune. Elles tombent des élus, des boss et des coffres.
Hullerne er optaget. Lad Brok tage stenene ud først.|Les châsses sont occupées. Demande d'abord à Brok de retirer les pierres.
Smelt 3 {0} til en sjældnere rune for {1} guld|Fondre 3 {0} en une rune plus rare pour {1} or
Runeord til {0}|Mot runique pour : {0}
Runeord|Mot runique
Sættes i {0}|Se sertit dans : {0}
Sæt runerne i|Sertir les runes
Skriv kraften i bogen for {0} guld|Écrire le pouvoir dans le livre pour {0} or
Den kraft står allerede i din bog.|Ce pouvoir est déjà dans ton livre.
Tingen går til grunde, men kraften er din for altid.|L'objet est détruit, mais le pouvoir est à toi pour toujours.
Vælg det udstyr, kraften skal ind i. Det skal være sjældent eller bedre.|Choisis l'équipement qui recevra le pouvoir. Il doit être rare ou mieux.
Erstatter: {0}|Remplace : {0}
Indgraver for {0} guld og {1} jernstøv|Graver pour {0} or et {1} poussière de fer
Tag en legendarisk ting fra tasken og lad Brok skrive dens kraft i din bog. Bagefter kan kraften indgraveres i andet udstyr, så tit du vil.|Prends un objet légendaire de ton sac et laisse Brok écrire son pouvoir dans ton livre. Ensuite, tu peux le graver dans d'autres équipements autant que tu veux.
Legendariske ting i tasken|Objets légendaires dans le sac
Du har ingen lige nu.|Tu n'en as aucun pour l'instant.
Din bog, {0} af {1} kræfter|Ton livre, {0} pouvoirs sur {1}
Hvad skal Brok lave?|Que doit forger Brok ?
Eller en del til et sæt|Ou une pièce d'ensemble
{0} af 4 på|{0} sur 4 portés
Du får helst en del, du ikke har i forvejen.|Tu obtiens de préférence une pièce que tu n'as pas encore.
Smed en del for {0} guld og {1} jernstøv|Forger une pièce pour {0} or et {1} poussière de fer
Smed den for {0} guld og {1} jernstøv|Le forger pour {0} or et {1} poussière de fer
Du skal være niveau {0}.|Il faut être au niveau {0}.
Tasken er fuld.|Ton sac est plein.
Altid sjælden eller bedre og et niveau over dig selv. En gang imellem bliver det en legendarisk ting.|Toujours rare ou mieux, un niveau au-dessus du tien. De temps en temps, l'objet est légendaire.
Jernstøv får du, når du sælger udstyr, du ikke skal bruge.|Tu obtiens de la poussière de fer en vendant l'équipement dont tu n'as pas besoin.
Trukket ind|Attiré
Anfører fældet|Meneur abattu
Knogletand|Dent-d'Os
Stenhjerte|Cœur-de-Pierre
Ravneklo|Griffe-de-Corbeau
Asketunge|Langue-de-Cendre
Blodskæg|Barbe-de-Sang
Nattesang|Chant-de-Nuit
Kædebryder|Brise-Chaînes
Gravøje|Œil-de-Tombe
Ormebid|Morsure-de-Ver
Frostånd|Souffle-de-Givre
Lysslukker|Souffle-Chandelle
Klokkedøv|Sourd-des-Cloches
Halvhoved|Demi-Tête
Sjælebid|Mord-l'Âme
Jernlunge|Poumon-de-Fer
Tusindsår|Mille-Plaies
Mosefod|Pied-de-Tourbe
Tågegænger|Marche-Brume
Benknuser|Brise-Os
Sidstebørn|Dernier-Né
Revne|Faille
Vogterens kammer|La Chambre du Gardien
Stenregn|Éboulement
Loftet falder ned, og stenene rammer alle|Le plafond s'effondre, et les pierres touchent tout le monde
Manakilde|Source de mana
Dine evner er hurtigere klar, og mana vender hurtigt tilbage|Tes compétences se rechargent plus vite et le mana revient rapidement
Skattejagt|Chasse au trésor
Tyve med fyldte poser løber rundt et sted herinde|Des voleurs aux sacs pleins courent quelque part ici
Revnesten, trin {0}|Pierre de faille, palier {0}
Trin {0}|Palier {0}
Revnen lukker sig|La faille se referme
Revnen lukker sig: {0}|La faille se referme : {0}
Så hurtigt, at du springer {0} trin op|Si vite que tu sautes {0} paliers
Næste trin er åbent|Le palier suivant est ouvert
Lukket på {0}|Refermée en {0}
{0} · Fæld vogteren|{0} · Abats le gardien
{0} · Find vejen ned|{0} · Trouve le chemin qui descend
Fæld vogteren|Abats le gardien
Find vejen ned|Trouve le chemin qui descend
Tilbage til {0}|Retour vers {0}
Tre revner|Trois failles
Der er kommet revner i landet. Bag dem ligger der steder, som ikke var der i går. I hver af dem står der en vogter. Fæld tre, og se, om det stopper.|Des failles se sont ouvertes dans le pays. Derrière, il y a des lieux qui n'existaient pas hier. Dans chacun se tient un gardien. Abats-en trois et vois si ça s'arrête.
Fæld vogterne i tre revner|Abats les gardiens de trois failles
Det stoppede ikke. Men du kom hjem med noget, der skinner. Det er også en slags svar.|Ça ne s'est pas arrêté. Mais tu rapportes quelque chose qui brille. C'est aussi une sorte de réponse.
Revner|Failles
Et nyt sted hver gang. Fæld vogteren hurtigt, så springer du flere trin.|Un nouveau lieu à chaque fois. Abats vite le gardien pour sauter plusieurs paliers.
Trin {0}, niveau {1}|Palier {0}, niveau {1}
Højeste trin: {0}, på {1}|Plus haut palier : {0}, en {1}
Slå til tønder, der gløder. De ruller mod fjenden og springer i luften|Frappe les tonneaux qui rougeoient. Ils roulent vers l'ennemi et explosent
Revnede søjler og mure vælter ned over fjenderne, når du slår til dem|Les colonnes et les murs fissurés s'écroulent sur les ennemis quand tu les frappes
Den blå bro falder, når du er kommet over og fjenderne følger efter|Le pont bleu s'effondre une fois que tu l'as passé et que les ennemis te suivent
Fælder rammer alle. Lok fjenderne ind i dem|Les pièges touchent tout le monde. Attires-y les ennemis
Tunge slag kan skubbe fjender ud over kanten|Les coups lourds peuvent pousser les ennemis dans le vide
Glødende ting|Objets qui rougeoient
Tønder, revnede søjler og mure kan bruges mod fjenderne|Tonneaux, colonnes et murs fissurés peuvent servir contre les ennemis
Kanten|Le bord du vide
Tunge slag sender fjender i dybet|Les coups lourds envoient les ennemis dans le vide
Faldt i dybet|Tombé dans le vide
Ud over kanten|Dans le vide
Greb fat|Rattrapé
Du fandt et skjult rum|Tu as trouvé une salle cachée
Munkenes gemme|La cachette des moines
Det tilmurede kapel|La chapelle murée
Smedens kammer|La chambre du forgeron
Den tavse celle|La cellule muette
Relikviekammeret|La chambre des reliques
Kong Halds skatkiste|Le trésor du roi Hald
Mindebog|Livre de mémoire
Gådestenen|La pierre aux énigmes
Gåden er løst|Énigme résolue
Stenen åbner sig|La pierre s'ouvre
Forkert rækkefølge|Mauvais ordre
Stenen kalder på nogen|La pierre appelle quelqu'un
Skattekort|Carte au trésor
Et kryds på Gravmarken|Une croix dans les Champs des Tombes
Krydset er her|La croix est ici
Bliv stående på det for at grave|Reste dessus pour creuser
Skatten er din|Le trésor est à toi
Du har et kort mere til dette sted|Tu as une autre carte de cet endroit
Nogen ville også have den|Quelqu'un d'autre le voulait aussi
Et sjældent væsen|Une créature rare
Hemmeligheder|Secrets
Skjulte rum|Salles cachées
Gåder|Énigmes
Skatte|Trésors
Sjældne væsner|Créatures rares
Et kryds på Den døde skov|Une croix dans la Forêt morte
Et kryds på Slaggemarken|Une croix dans les Champs de Scories
Rod|Racine
Smeden tændte sin esse, til skoven var væk. Så kom røgen, sort som nat. Til sidst lå jernet koldt.|Le forgeron alluma sa forge jusqu'à ce que la forêt disparaisse. Puis vint la fumée, noire comme la nuit. À la fin, le fer resta froid.
Natten kom først. Et bål holdt den ude, til frosten slukkede det. Kun det, der gror, sov videre.|La nuit vint d'abord. Un feu la tint à distance, jusqu'à ce que le gel l'éteigne. Seul ce qui pousse dormit encore.
Det grønne brød stenen. Vinteren fyldte sprækken. Flammen åbnede den, og mørket slap ud.|La verdure brisa la pierre. L'hiver remplit la fente. La flamme l'ouvrit, et l'obscurité s'échappa.
Alt var frosset. Så faldt mørket. I mørket groede det, og solen brændte det af.|Tout était gelé. Puis l'obscurité tomba. Dans l'obscurité, cela poussa, et le soleil le brûla.
Mørket under et træ, træet under sneen, sneen over gløderne.|L'obscurité sous un arbre, l'arbre sous la neige, la neige sur les braises.
Ilden døde i sneen. Rødderne drak vandet, og så faldt natten.|Le feu mourut dans la neige. Les racines burent l'eau, puis la nuit tomba.
Først vinter, så forår, så sommerens hede, så lange nætter.|D'abord l'hiver, puis le printemps, puis la chaleur de l'été, puis les longues nuits.
Et frø i jorden. Et lyn i træet. En skygge af aske. En tavs frost.|Une graine dans la terre. Un éclair dans l'arbre. Une ombre de cendre. Un givre muet.
Ridset i væggen: "Abbeden gik ned med knebelen. Han kom op uden skygge."|Gravé dans le mur : « L'abbé est descendu avec le battant. Il est remonté sans ombre. »
Ridset i væggen: "Vi murede os inde. Den kan ikke låne en mund, der er lukket."|Gravé dans le mur : « Nous nous sommes emmurés. Elle ne peut pas emprunter une bouche close. »
Ridset i væggen: "Tæl slagene. Når der er tretten, er det ikke klokken, der ringer."|Gravé dans le mur : « Compte les coups. S'il y en a treize, ce n'est pas la cloche qui sonne. »
Ridset i væggen: "Brok smedede døren. Han bad os om ikke at sige, hvad den skulle holde ude."|Gravé dans le mur : « Brok a forgé la porte. Il nous a priés de ne pas dire ce qu'elle devait tenir dehors. »
Ridset i væggen: "Den lærte min mors stemme på én nat. Jeg svarede. Undskyld."|Gravé dans le mur : « Elle a appris la voix de ma mère en une nuit. J'ai répondu. Pardon. »
Ridset i væggen: "Kong Hald betalte for tavshed. Han fik den."|Gravé dans le mur : « Le roi Hald a payé pour le silence. Il l'a eu. »
Ridset i væggen: "Syv dybder. Vi talte kun til fem, før rebet slap op."|Gravé dans le mur : « Sept profondeurs. Nous n'en avons compté que cinq avant la fin de la corde. »
Ridset i væggen: "Hvis du læser det her, så grav aldrig ved det sorte kryds om natten."|Gravé dans le mur : « Si tu lis ceci, ne creuse jamais à la croix noire la nuit. »
Guldkongen|Le Roi d'Or
Den hvide jæger|Le Chasseur blanc
Slaggehjertet|Le Cœur de Scories
Den trettende munk|Le Treizième Moine
Klokkestøberen|Le Fondeur de Cloches
Den ældste af de blege|L'Aîné des Pâles
Sorte Signe|Signe la Noire
Tusindben|Mille-Pattes
Den, der gik forkert|Celui qui s'est égaré
Krukkeånden|L'Esprit des Jarres
Han blev begravet med alt sit guld. Han er vågnet for at tælle det.|On l'a enterré avec tout son or. Il s'est réveillé pour le compter.
Tove siger, at han jagede her, før skoven døde.|Tove dit qu'il chassait ici avant que la forêt meure.
Et stykke af smedjen, der blev ved med at slå.|Un morceau de la forge qui n'a jamais cessé de battre.
Klostret havde tolv munke. Ingen ved, hvem han er.|L'abbaye comptait douze moines. Personne ne sait qui il est.
Han støbte klokken og bad om at blive glemt.|Il a fondu la cloche et demandé qu'on l'oublie.
Den faldt længe før dig.|Il est tombé bien avant toi.
Hun solgte kort til skatte, der ikke var der.|Elle vendait des cartes de trésors qui n'existaient pas.
Æggemoderens første barn.|Le premier enfant de la Mère des Œufs.
Den ligner en helt. Den har dit sværd.|On dirait un héros. Il a ton épée.
Nogen boede i de krukker.|Quelqu'un habitait dans ces jarres.
{0} er i din samling|{0} rejoint ta collection
{0} fundet|Trouvé : {0}
{0} løst|Résolu : {0}
{0} gravet op|Déterré : {0}
{0} af {1} fældet|{0} abattus sur {1}
{0} kort. Krydset står på det lille kort, når du er der|{0} cartes. La croix apparaît sur la petite carte une fois sur place
Krydset står på det lille kort, når du er der|La croix apparaît sur la petite carte une fois sur place
Set ved {0}|Aperçu : {0}
Bor i noget, der kan gå i stykker|Vit dans quelque chose qui peut se briser
Sigrid|Sigrid
Gamle Ib|Le vieil Ib
Vigga|Vigga
Kåre|Kåre
Odd|Odd
Reddet|Secouru
Urtekone|Herboriste
Kistevogter|Gardien du coffre
Kortmager|Cartographe
Dusørjæger|Chasseur de primes
Stenhugger|Tailleur de pierre
Skjald|Barde
Sigrid, urtekone|Sigrid, herboriste
Vigga, kortmager|Vigga, cartographe
Kåre, dusørjæger|Kåre, chasseur de primes
Odd, stenhugger|Odd, tailleur de pierre
Liv, skjald|Liv, barde
Herovre! De tager mine urter, og så tager de mig!|Par ici ! Ils prennent mes herbes, et après ils me prendront, moi !
Jeg kan koge noget stærkt af næsten ingenting. Vis mig bare vejen til jeres lejr.|Je sais brasser quelque chose de fort avec presque rien. Montre-moi juste le chemin de votre camp.
Her lugter af aske og våd uld. Jeg får gang i gryden.|Ça sent la cendre et la laine mouillée, ici. Je mets la marmite sur le feu.
Jeg har nøglerne! De får dem ikke! Hører du? De får dem ikke!|J'ai les clés ! Ils ne les auront pas ! Tu entends ? Ils ne les auront pas !
Jeg har passet på andres ting i fyrre år. Jeg kan passe på dine.|J'ai veillé sur les affaires des autres pendant quarante ans. Je peux veiller sur les tiennes.
Din kiste er for lille. Jeg har gjort plads til tolv ting mere.|Ton coffre est trop petit. J'ai fait de la place pour douze objets de plus.
Du der! Jeg ved, hvor der ligger noget. Få mig ud, så siger jeg det.|Hé, toi ! Je sais où il y a quelque chose. Sors-moi de là et je te le dirai.
Jeg har tegnet hver sten herude. Også dem, der flytter sig.|J'ai dessiné chaque pierre du coin. Même celles qui bougent.
Godt lys her. Kom forbi, hvis du vil vide, hvor du skal grave.|Bonne lumière, ici. Passe me voir si tu veux savoir où creuser.
Fire mod én. Det plejer at være mig, der er de fire.|Quatre contre un. D'habitude, les quatre, c'est moi.
Jeg skylder dig. Og jeg betaler altid. Det er hele mit fag.|Je te dois quelque chose. Et je paie toujours. C'est tout mon métier.
Jeg har sat en tavle op. Der er penge i at gøre det, du gør i forvejen.|J'ai planté un tableau. Il y a de l'argent à gagner en faisant ce que tu fais déjà.
De vil have mig til at hugge et ansigt. Jeg vil ikke se det ansigt.|Ils veulent que je sculpte un visage. Je ne veux pas voir ce visage.
Jeg hugger hellere dit. Sten husker længere end folk.|Je préfère sculpter le tien. La pierre se souvient plus longtemps que les gens.
Tre blokke, tre støtter. Bring mig guld og jernstøv, så gør stenen dig stærkere.|Trois blocs, trois statues. Apporte-moi de l'or et de la poussière de fer, et la pierre te donnera plus de puissance.
Den bad mig synge. Jeg har bidt mig i tungen i tre dage.|Elle m'a demandé de chanter. Je me mords la langue depuis trois jours.
Endelig. Jeg har en sang til dig. Du skal bare vælge hvilken.|Enfin. J'ai une chanson pour toi. Il te reste à choisir laquelle.
Her er stille nok til at synge. Vælg en sang, så følger den dig ned.|C'est assez calme ici pour chanter. Choisis une chanson et elle descendra avec toi.
{0} er fri|Liberté pour {0}
Urtekone i lejren|Herboriste au camp
Kistevogter i lejren|Gardien du coffre au camp
Kortmager i lejren|Cartographe au camp
Dusørjæger i lejren|Chasseur de primes au camp
Stenhugger i lejren|Tailleur de pierre au camp
Skjald i lejren|Barde au camp
Ét bryg ad gangen, ellers bliver du syg. Det holder i otte minutter.|Un breuvage à la fois, sinon tu seras malade. Il dure huit minutes.
{0}: {1}, {2} guld|{0} : {1}, {2} or
Klingebryg|Breuvage des lames
Barkbryg|Breuvage d'écorce
Guldbryg|Breuvage d'or
Nattebryg|Breuvage de nuit
mere skade|plus de dégâts
mere liv|plus de vie
flere fund og mere guld|plus de trouvailles et d'or
kritisk chance og angrebsfart|chances de critique et vitesse d'attaque
Udvid boden|Agrandir l'étal
Udvid boden for {0}|Agrandir l'étal pour {0}
Ja, for {0}|Oui, pour {0}
Boden er udvidet|L'étal est agrandi
{0} er på trin {1}|{0} passe au palier {1}
To eliksirer mere i bæltet og stærkere bryg.|Deux potions de plus à la ceinture et des breuvages plus forts.
Kortene viser de bedste steder.|Les cartes montrent les meilleurs endroits.
Én dusør mere ad gangen og bedre løn.|Une prime de plus à la fois et une meilleure paie.
Støtterne bliver billigere.|Les statues coûtent moins cher.
Sangene bliver stærkere.|Les chansons deviennent plus fortes.
Jeg sælger kort, og jeg sælger rygter. Rygterne er billigere, men de bider.|Je vends des cartes, et je vends des rumeurs. Les rumeurs coûtent moins cher, mais elles mordent.
Du har allerede et kort fra før. Krydset står på det lille kort, når du er der.|Tu as déjà une carte. La croix apparaît sur la petite carte une fois sur place.
Du har allerede {0} kort fra før. Krydset står på det lille kort, når du er der.|Tu as déjà {0} cartes. La croix apparaît sur la petite carte une fois sur place.
Køb et skattekort for {0} guld|Acheter une carte au trésor pour {0} or
Køb et rygte om et sjældent væsen for {0} guld|Acheter une rumeur sur une créature rare pour {0} or
Du leder efter {0}|Tu cherches : {0}
Set ved {0}. Gå derhen, så finder den dig.|Aperçu : {0}. Vas-y et on te trouvera.
{0} er set ved {1}.|{0} rôde ici : {1}.
Tavlen er din. Gør det, du gør i forvejen, og kom og hent pengene.|Le tableau est à toi. Fais ce que tu fais déjà et viens chercher l'argent.
Hent {0} guld: {1}|Toucher {0} or : {1}
{0} ({1} af {2}), {3} guld|{0} ({1} sur {2}), {3} or
Dusør betalt|Prime payée
Ny dusør på tavlen|Nouvelle prime au tableau
Dusøren er klar|La prime est prête
{0}. Hent lønnen hos Kåre|{0}. Va chercher ta paie chez Kåre
Klar. Hent lønnen hos Kåre|Terminé. Va chercher ta paie chez Kåre
Dusører|Primes
Fæld anførere med navn|Abats des meneurs qui ont un nom
Skub fjender ud over kanten|Pousse des ennemis dans le vide
Spræng tønder i kamp|Fais sauter des tonneaux en combat
Luk revner|Referme des failles
Find skjulte rum|Trouve des salles cachées
Vælt søjler og mure|Renverse des colonnes et des murs
Løs en gåde|Résous une énigme
Fæld en boss|Abats un boss
Ryd op|Fais le ménage
Spræng eller knus tre på én gang|Fais-en sauter ou écrases-en trois d'un coup
Lad en bro falde under dem|Fais s'écrouler un pont sous leurs pieds
Grav en skat op|Déterre un trésor
Hver støtte gør dig stærkere for altid.|Chaque statue te renforce pour toujours.
Ulvestøtten|La statue du Loup
Bjergstøtten|La statue de la Montagne
Kragestøtten|La statue de la Corneille
fund og guld|trouvailles et or
{0} er færdig: +{1} % {2}|{0} : terminé, +{1} % ({2})
{0} trin {1}: +{2} % {3}, {4}|{0} palier {1} : +{2} % ({3}), {4}
+{0} % {1}|+{0} % ({1})
Én sang ad gangen. Den følger dig, til du vælger en anden.|Une chanson à la fois. Elle te suit jusqu'à ce que tu en choisisses une autre.
Synges nu: {0}: {1}|Chanson en cours : {0} : {1}
Vejsangen|La chanson de la route
Sangen om sølvet|La chanson de l'argent
Vagtsangen|La chanson du guet
Klingernes vise|La complainte des lames
liv, der kommer igen|vie qui revient
Din kiste|Ton coffre
Gem dine ting|Range tes affaires
Gem dine bedste ting i kisten ved bålet i lejren|Garde tes meilleurs objets dans le coffre près du feu de camp
Kisten|Le coffre
Tasken|Le sac
Tag op|Sortir
Læg i kisten|Mettre au coffre
Vælg flere|En choisir plusieurs
Vælg alle|Tout choisir
Annuller|Annuler
Ingen valgt|Rien de choisi
Tag {0} op|En sortir {0}
Læg {0} i kisten|En mettre {0} au coffre
Der er kun plads til {0} af de {1} valgte|De la place pour {0} seulement, sur {1} choisis
{0} valgt|Choisis : {0}
Tryk på de ting, du vil flytte.|Touche les objets que tu veux déplacer.
Tryk på de ting, du vil sælge.|Touche les objets que tu veux vendre.
Vælg alle tager ikke det med, der er låst eller bedre end dit eget.|« Tout choisir » laisse de côté ce qui est verrouillé ou meilleur que ton équipement.
Sælg {0} for {1} guld|En vendre {0} pour {1} or
Vælg kun ting fra én side ad gangen|Choisis des objets d'un seul côté à la fois
{0} af {1} flyttet|Déplacés : {0} sur {1}
6 pladser: {0} guld|6 emplacements : {0} or
Betal {0} guld?|Payer {0} or ?
Du har {0} af {1} guld|Tu as {0} or sur {1}
Din kiste er så stor, som den kan blive.|Ton coffre ne peut pas être plus grand.
Din kiste er blevet større|Ton coffre est plus grand
{0} pladser|{0} emplacements
Kisten er fuld|Le coffre est plein
Kun denne helt kan åbne kisten.|Seul ce héros peut ouvrir le coffre.
Træk en ting over i den anden side. Du kan også trykke på den to gange.|Fais glisser un objet de l'autre côté. Tu peux aussi le toucher deux fois.
Tingene fra den gamle fælles kiste ligger her nu.|Les objets de l'ancien coffre commun sont ici, maintenant.
Tingene fra den gamle fælles kiste ligger hos den af dine helte, du har spillet mest.|Les objets de l'ancien coffre commun sont chez le héros que tu as le plus joué.
Den er i et af dine builds. Tag den op igen, før du skifter til det.|Il fait partie d'un de tes builds. Ressors-le avant de passer à ce build.
Lejren vokser|Le camp grandit
{0} er flyttet ind|{0} s'installe au camp
Reddet af dig|Secouru par toi
Du mangler jernstøv|Il te manque de la poussière de fer
Jeg sover med åbne øjne her. Men jeg sover.|Ici, je dors les yeux ouverts. Mais je dors.
Er det rigtigt, at den taler med min brors stemme dernede?|C'est vrai qu'elle parle avec la voix de mon frère, là en bas ?
Jeg kan ikke slås. Men jeg kan passe ilden.|Je ne sais pas me battre. Mais je peux garder le feu.
De siger, at du går ned igen. Hvorfor går du ned igen?|On dit que tu vas redescendre. Pourquoi redescendre ?
I går lo en af os. Det var en fremmed lyd.|Hier, l'un de nous a ri. C'était un bruit étrange.
Hvis du finder en rød kasket, så er den min.|Si tu trouves une casquette rouge, c'est la mienne.
Klokkekolossen|Le Colosse à la Cloche
Den gamle rod|La Vieille Racine
Slaggekongen|Le Roi de Scories
Klokkeskrænten|L'Escarpement de la Cloche
Rodens rand|La Lisière de la Racine
Slaggekongens kar|La Cuve du Roi de Scories
Kæmpens afsats|La Corniche du Géant
Kæmpens del|Partie du géant
Venstre næve|Poing gauche
Højre næve|Poing droit
Den stjålne klokke|La cloche volée
Den krumme gren|La branche tordue
Den lange gren|La longue branche
Rodhjertet|Le cœur de racine
Den hule klo|La griffe creuse
Hammerhånden|La main-marteau
Ovnen|Le fourneau
Klokken. Jeg bar den op. Lad mig få lov at sætte den.|La cloche. Je l'ai portée jusqu'ici. Laisse-moi la poser.
Jeg er træt. Hvorfor er jeg så træt?|Je suis fatigué. Pourquoi suis-je si fatigué ?
Nu er der stille. Tak.|Le silence, enfin. Merci.
Den vågner ikke for lyd. Den vågner for varme.|Le bruit ne la réveille pas. La chaleur, si.
Barken åbner sig. Der er nogen derinde.|L'écorce s'ouvre. Il y a quelqu'un à l'intérieur.
Skoven trækker vejret igen.|La forêt respire de nouveau.
Kharn smed mig væk. Jeg blev bare ved med at størkne.|Kharn m'a jeté. J'ai seulement continué à durcir.
Hældt ud. Hældt ud. Altid hældt ud.|Vidé. Vidé. Toujours vidé.
Kold. Endelig kold.|Froid. Enfin froid.
Kolossens greb|Poigne du Colosse
Rodens trin|Pas de la Racine
Slaggekongens krone|Couronne du Roi de Scories
Hvert tiende slag i træk får jorden til at skælve.|Un coup sur dix d'affilée fait trembler la terre.
Står du stille, griber rødder fat i fjenderne omkring dig.|Quand tu restes immobile, des racines saisissent les ennemis autour de toi.
Når du bliver ramt, sprøjter glohed slagge ud over fjenderne.|Quand on te touche, des scories brûlantes giclent sur les ennemis.
Den sover endnu|Il dort encore
Kom igen på niveau {0}|Reviens au niveau {0}
Slå delene i stykker, så falder hovedet ned til dig|Brise les parties et la tête tombera à ta portée
Den er faldet. Gå gennem lyset|Il est tombé. Traverse la lumière
{0} er knust|Brisé : {0}
{0} synker ned i dybet|{0} sombre dans l'Abîme
Faldet én gang|Tombé une fois
Faldet {0} gange|Tombé {0} fois
Venter i {0}|Attend dans {0}
Vågner på niveau {0}|S'éveille au niveau {0}
Asger|Asger
Thyra|Thyra
Broder Mads|Frère Mads
Nøgle|Clé
Skjoldbærer|Porte-bouclier
Den, der huskede|Celle qui se souvenait
Lægemunk|Moine guérisseur
Tam edderkop|Araignée apprivoisée
Asger, skjoldbærer|Asger, porte-bouclier
Thyra, den, der huskede|Thyra, celle qui se souvenait
Broder Mads, lægemunk|Frère Mads, moine guérisseur
Nøgle, tam edderkop|Clé, araignée apprivoisée
Skjoldbrag|Fracas de bouclier
Slår skjoldet i jorden. Fjender tæt på bliver svimle, og du får mere rustning et øjeblik.|Plante son bouclier dans le sol. Les ennemis proches sont étourdis et tu gagnes de l'armure un instant.
Pilevifte|Éventail de flèches
Skyder fem pile gennem rækken og mærker den stærkeste. Mærkede fjender tager 18 % mere skade.|Tire cinq flèches à travers la ligne et marque le plus fort. Les ennemis marqués subissent 18 % de dégâts en plus.
Håndspålæggelse|Imposition des mains
Heler dig, når du er hårdt såret, og brænder de fjender, der står tæt på dig.|Te soigne en cas de blessure grave et brûle les ennemis proches de toi.
Spind|Toile
Kaster et net, der holder fjender fast. Den henter også guld, sten og eliksirer til dig.|Lance une toile qui retient les ennemis. Te rapporte aussi l'or, les pierres et les potions.
Tag dem fra venstre! Nej, dit venstre!|Prends-les par la gauche ! Non, ta gauche !
Jeg har båret skjold for fire herrer. De er døde. Du ser ud til at kunne holde dig på benene.|J'ai porté le bouclier de quatre seigneurs. Ils sont morts. Toi, tu as l'air de tenir debout.
Skal vi?|On y va ?
Skjoldet er tungt. Det er meningen.|Le bouclier est lourd. C'est fait exprès.
Jeg går forrest. Det plejer jeg.|Je passe devant. Comme d'habitude.
Min far ligger her et sted. Vi lader ham ligge.|Mon père repose quelque part ici. Laissons-le reposer.
Træer uden fugle. Hold øje med rødderne.|Des arbres sans oiseaux. Méfie-toi des racines.
Varmen kryber op gennem støvlerne.|La chaleur remonte dans les bottes.
Jeg har stået vagt ved den dør. Dengang sang de derinde.|J'ai monté la garde devant cette porte. En ce temps-là, ils chantaient à l'intérieur.
Smeder. Jeg skylder altid smeder penge.|Les forgerons. Je leur dois toujours de l'argent.
Hvis den kalder på mig med min mors stemme, så slå mig.|Si elle m'appelle avec la voix de ma mère, frappe-moi.
Hvor langt ned har du tænkt dig?|Tu comptes descendre jusqu'où ?
Det her sted findes ikke i morgen. Godt.|Cet endroit n'existera plus demain. Tant mieux.
Den der er større end mit skjold.|Celui-là est plus grand que mon bouclier.
Lavt til loftet. Pas på hjelmen.|Plafond bas. Attention au casque.
Den bliver liggende.|Celui-là ne se relèvera pas.
Godt. Næste.|Bien. Au suivant.
Jeg sætter mig lige lidt.|Je m'assieds juste un instant.
Bag mig! Nu!|Derrière moi ! Vite !
Skyd ikke. Jeg er en af dem, men jeg husker mit navn.|Ne tire pas. Je suis l'une des leurs, mais je me souviens de mon nom.
Thyra. Jeg siger det hver morgen, så det bliver siddende. Thyra.|Thyra. Je le dis chaque matin pour ne pas l'oublier. Thyra.
Jeg sover ikke. Jeg tæller.|Je ne dors pas. Je compte.
Thyra. Ja, det er mig.|Thyra. Oui, c'est moi.
Buen knirker. Det gør jeg også.|L'arc grince. Moi aussi.
Jeg vågnede tre rækker derfra. Alene.|Je me suis réveillée à trois rangées d'ici. Seule.
Her blev jeg skudt. Pilen sad i mange år.|C'est ici qu'on m'a abattue. La flèche est restée des années.
Det tørrer mine knogler ud. Det er næsten rart.|Ça me sèche les os. C'est presque agréable.
De sang mig ned i jorden herinde.|C'est ici qu'ils ont chanté pour me mettre en terre.
Kæder til de levende. Klokker til de døde.|Des chaînes pour les vivants. Des cloches pour les morts.
Den siger mit navn. Den siger det forkert.|Elle dit mon nom. Elle le dit mal.
Jo længere ned, jo færre husker noget.|Plus on descend, moins ils se souviennent.
Det flimrer. Som dengang jeg var ny.|Ça vacille. Comme quand j'étais nouvelle.
Sigt efter hænderne.|Vise les mains.
Stille. Jeg kan høre vand.|Silence. J'entends de l'eau.
Hvil. Rigtigt, denne gang.|Repose. Pour de bon, cette fois.
Den glemte at dukke sig.|Il a oublié de se baisser.
Jeg har prøvet det før. Vent på mig.|J'ai déjà fait ça. Attends-moi.
Du bløder. Jeg misunder dig lidt.|Tu saignes. Je t'envie un peu.
Bror! Søster! Hvem du end er! Skynd dig!|Mon frère ! Ma sœur ! Qui que tu sois ! Dépêche-toi !
Jeg sprang fra, da de begyndte at messe baglæns. Jeg kan lægge forbindinger, og jeg kan bede højt.|Je me suis enfui quand ils ont commencé à psalmodier à l'envers. Je sais faire des pansements et prier très fort.
Har du drukket vand i dag?|Tu as bu de l'eau aujourd'hui ?
Jeg beder for os begge. Mest for dig.|Je prie pour nous deux. Surtout pour toi.
Klokken er tavs. Det er den bedste lyd, jeg ved.|La cloche se tait. C'est le plus beau son que je connaisse.
Så mange kors, og ingen til at læse navnene.|Tant de croix, et personne pour lire les noms.
Vi samlede urter her om foråret.|Au printemps, nous cueillions des herbes ici.
Asken er fra klostret. Jeg kan lugte røgelsen.|La cendre vient de l'abbaye. Je sens l'encens.
Min celle var den tredje til venstre. Lad os ikke kigge.|Ma cellule était la troisième à gauche. Ne regardons pas.
Jeg troede, at helvede var et billede.|Je croyais que l'enfer était une image.
Morvar hørte den i syv år. Hold dig for ørerne.|Morvar l'a écoutée pendant sept ans. Bouche-toi les oreilles.
Jeg har ikke flere bønner til de her etager.|Je n'ai plus de prières pour ces étages.
Skabt i går, væk i morgen. Herren har humor.|Créé hier, disparu demain. Le Seigneur a de l'humour.
Det der er ikke med i bogen.|Celui-là n'est pas dans le Livre.
Nogen har boet her. Se, et leje.|Quelqu'un a vécu ici. Regarde, une couche.
Gå i fred. Eller bare gå.|Va en paix. Ou va-t'en, simplement.
Amen. Hvem har mere vand?|Amen. Qui a encore de l'eau ?
Åh. Så ondt gør det altså.|Oh. Alors c'est à ce point que ça fait mal.
Hold stille, så jeg kan komme til!|Ne bouge pas, que je puisse t'aider !
Klik. Klik klik.|Clic. Clic clic.
Klik! (Den lægger en rusten nøgle foran dig og ser stolt ud.)|Clic ! (Dépose une clé rouillée devant toi, l'air tout fier.)
Klik.|Clic.
Klik klik klik.|Clic clic clic.
(Den sover med alle otte øjne åbne.)|(Dort avec ses huit yeux ouverts.)
Klik. (Den graver. Der er ingenting.)|Clic. (Creuse. Il n'y a rien.)
(Den gemmer sig bag dit ben.)|(Se cache derrière ta jambe.)
Klik! Klik! (Den danser på de varme sten.)|Clic ! Clic ! (Danse sur les pierres chaudes.)
(Den spinder en tråd fra dør til dør.)|(Tisse un fil de porte en porte.)
Klik. (Den er hjemme.)|Clic. (C'est chez elle.)
(Den siger ingenting. Det har den aldrig gjort før.)|(Ne dit rien. C'est la première fois.)
Klik? (Den kigger ned. Så på dig.)|Clic ? (Regarde en bas. Puis toi.)
(Den prøver at æde væggen.)|(Essaie de manger le mur.)
(Den måler kæmpen med et forben.)|(Mesure le géant avec une patte avant.)
Klik klik! (Den har fundet en ske.)|Clic clic ! (A trouvé une cuillère.)
Klik!|Clic !
(Den sætter sig på toppen.)|(S'assoit tout en haut.)
(Den ruller sig sammen til en kugle.)|(Se roule en boule.)
KLIK!|CLIC !
Ræk hånden frem|Tendre la main
Går med dig|T'accompagne
Bliv her|Reste ici
Gå med mig|Viens avec moi
går med dig nu|t'accompagne maintenant
bliver i lejren|reste au camp
Se udstyr|Voir l'équipement
{0} går med dig|{0} t'accompagne
Giv svenden udstyr under Svend|Équipe ton compagnon sous Compagnon
{0} venter i lejren|{0} attend au camp
Du kan have én svend med ad gangen|Tu ne peux emmener qu'un compagnon à la fois
Svend|Compagnon
Ikke fundet|Pas encore trouvé
Skal være i {0}|Se trouverait ici : {0}
{0} % mindre skade|{0} % de dégâts en moins
Legendarisk udstyr gør evnen stærkere.|L'équipement légendaire renforce la compétence.
Bliv i lejren|Rester au camp
Tag med|Emmener
Giv det bedste|Donner le meilleur
Tag tilbage|Reprendre
Giv til {0}|Donner à {0}
Du har intet i tasken, som passer til {0}.|Rien dans ton sac ne convient à {0}.
Tungt våben|Arme lourde
Stav|Bâton
Til en anden klasse|Pour une autre classe
Mærket|Marqué
Monsterbog|Bestiaire
Bedrifter|Exploits
Mesterskab|Maîtrise
Mesterskab {0}|Maîtrise {0}
{0} bedrifter klaret|{0} exploits accomplis
Se dem under Opgaver|À voir sous Quêtes
Første side i monsterbogen er åben|La première page du bestiaire est ouverte
Side {0} i monsterbogen er åben|La page {0} du bestiaire est ouverte
Side {0} i monsterbogen|Page {0} du bestiaire
{0} af {1} sider er åbne. Hver side giver {2} % mere skade mod netop den slags.|{0} pages ouvertes sur {1}. Chaque page donne {2} % de dégâts en plus contre cette espèce précise.
Ukendt|Inconnu
Du har ikke mødt den endnu.|Tu ne l'as pas encore croisé.
Én er faldet|Un est tombé
{0}. Du gør {1} % mere skade mod dem|{0}. Tu leur infliges {1} % de dégâts en plus
Alle sider er åbne.|Toutes les pages sont ouvertes.
Første side fortæller, hvem den var.|La première page raconte qui c'était.
Anden side fortæller, hvordan den fældes lettest.|La deuxième page explique comment l'abattre au plus facile.
Svaghed.|Point faible.
Hæder|Honneur
Næste titel er|Ton prochain titre est
, og med den følger {0}.|, et avec lui : {0}.
{0} af {1}. Du har alle titler.|{0} sur {1}. Tu as tous les titres.
Din titel|Ton titre
Tæt på|Presque fait
Ny titel og {0}|Nouveau titre et {0}
Verden|Monde
Omgivelser|Décor
Bytte|Butin
Folk|Gens
Mesterskab {0}. Du har {1} mesterpoint.|Maîtrise {0}. Tu as {1} points de maîtrise.
Mesterskab {0}. Næste point kommer af sig selv, når du fælder fjender.|Maîtrise {0}. Le prochain point vient tout seul quand tu abats des ennemis.
Niveauerne stopper ved {0}. Derefter giver erfaring mesterpoint, som aldrig hører op.|Les niveaux s'arrêtent à {0}. Ensuite, l'expérience donne des points de maîtrise sans fin.
{0} pr. point|{0} par point
Giv et point|Donner un point
Fordel pointene igen|Redistribuer les points
Værnet holdt dig oppe|Ta protection t'a évité la chute
En, der blev lagt i jorden og rejst igen. Den ved ikke, hvem den var.|Quelqu'un qu'on a mis en terre puis relevé. Il ne sait pas qui il était.
Langsom og modig. Slå flere på én gang, så når den aldrig at løfte armen.|Lent et courageux. Frappes-en plusieurs à la fois et il n'aura jamais le temps de lever le bras.
Klækket i varm aske. Den spiser gløder og bider alt, der ikke er en glød.|Éclose dans la cendre chaude. Elle mange des braises et mord tout ce qui n'en est pas une.
Kommer altid i flok og tåler næsten intet.|Vient toujours en groupe et n'encaisse presque rien.
Han meldte sig frivilligt. Det er det værste ved ham.|Il s'est porté volontaire. C'est le pire chez lui.
Kaster på afstand og går baglæns. Rul hen til ham.|Attaque de loin et recule. Roule vers lui.
Buen er vokset fast i hånden. Pilene laver den af sine egne ribben.|L'arc a poussé dans sa main. Il fait ses flèches avec ses propres côtes.
Står stille, når den sigter. Et sidelæns skridt er nok.|Reste immobile quand il vise. Un pas de côté suffit.
Det, der er tilbage af et skrig, når ingen hørte det.|Ce qui reste d'un cri que personne n'a entendu.
Bliver usynlig og dukker op bag dig. Vent, og slå så.|Devient invisible et surgit derrière toi. Attends, puis frappe.
Den vogtede de døde. Nu vogter den dem mod at blive døde igen.|Il gardait les morts. Maintenant, il les garde de mourir à nouveau.
Slår i en ring om sig selv. Gå ud af ringen, og gå så ind igen.|Frappe en cercle autour de lui. Sors du cercle, puis reviens.
Slagge i form af en mand. Smedene lavede den for at få fri om søndagen.|Des scories en forme d'homme. Les forgerons l'ont fait pour avoir leur dimanche.
Efterlader brændende jord, når den falder. Bliv ikke stående.|Laisse un sol en feu quand il tombe. Ne reste pas là.
En dødemaner læser navne op, og navnene rejser sig.|Un nécromancien lit des noms à voix haute, et les noms se lèvent.
Fæld den først, ellers bliver du aldrig færdig.|Abats-le en premier, ou tu n'en finiras jamais.
Skjoldet er en kirkedør. Man kan stadig se hængslerne.|Le bouclier est une porte d'église. On voit encore les gonds.
Skjoldet dækker forfra. Kom om på siden, eller slå hårdt.|Le bouclier protège l'avant. Passe sur le côté ou frappe fort.
Den løb hjem fra krigen. Den er ikke holdt op med at løbe.|Il est rentré de la guerre en courant. Il n'a jamais cessé de courir.
Springer i en lige linje. Rul til siden, når den dukker sig.|Bondit en ligne droite. Roule sur le côté quand il se baisse.
Et barn af smeltediglen. Den vil bare være tæt på nogen.|Un enfant du creuset. Il veut juste être près de quelqu'un.
Eksploderer. Få den til at gøre det hos sine venner.|Il explose. Fais en sorte que ce soit parmi ses amis.
Hun synger den samme linje, og alle omkring hende bliver stærkere.|Elle chante toujours le même vers, et tous ceux qui l'entourent deviennent plus forts.
Afbryd sangen med et tungt slag eller en svimlende evne.|Interromps le chant avec un coup lourd ou une compétence qui étourdit.
Den stjæler ikke for at blive rig. Den stjæler, fordi det rasler.|Il ne vole pas pour s'enrichir. Il vole parce que ça tinte.
Den løber fra dig og taber guld for hvert slag. Skær vejen af.|Il te fuit et perd de l'or à chaque coup. Coupe-lui la route.
Abbed Morvar hørte Stemmen i syv år. Så begyndte han at svare.|L'abbé Morvar a entendu la Voix pendant sept ans. Puis il s'est mis à répondre.
Når klokken lyser, så stil dig der, hvor ringen ikke er.|Quand la cloche brille, place-toi là où l'anneau n'est pas.
Kharn smedede kæden, der skulle holde Stemmen fast. Han smedede den for kort.|Kharn a forgé la chaîne qui devait retenir la Voix. Il l'a forgée trop courte.
Efter det store slag sidder hammeren fast. Det er dit øjeblik.|Après le grand coup, le marteau reste coincé. C'est ton moment.
Den har aldrig haft en krop før. Den lånte denne af alle, der lyttede.|Elle n'avait jamais eu de corps. Elle a emprunté celui-ci à tous ceux qui l'écoutaient.
Den lyver om, hvor den er. Se på gulvet, ikke på den.|Elle ment sur l'endroit où elle est. Regarde le sol, pas elle.
Hver rede har en moder. Denne her har aldrig forladt sin.|Chaque nid a une mère. Celle-ci n'a jamais quitté le sien.
Knus æggene, før de klækker.|Écrase les œufs avant qu'ils éclosent.
Kong Hald tog sin hær med i graven. Ingen spurgte hæren.|Le roi Hald a emmené son armée dans la tombe. Personne n'a demandé son avis à l'armée.
Når han kalder på hæren, står han selv stille.|Quand il appelle l'armée, il reste lui-même immobile.
Den gør alt det, du gør. Den mener det bare.|Elle fait tout ce que tu fais. Sauf qu'elle, elle y croit.
Den bruger dine egne evner. Du ved, hvornår de er brugt op.|Elle utilise tes propres compétences. Tu sais quand elles sont épuisées.
Et klokketårn, der rejste sig, da klokken faldt.|Un clocher qui s'est levé quand la cloche est tombée.
Slå hånden, når den ligger på broen. Falder begge, falder hovedet.|Frappe la main quand elle est posée sur le pont. Quand les deux tombent, la tête tombe.
Skoven døde. Roden fik ikke besked.|La forêt est morte. Personne n'a prévenu la racine.
Knus æggene, og bliv ikke stående på det bløde.|Écrase les œufs et ne reste pas sur le sol mou.
Alt det, smedjen smed væk i hundrede år, smeltet sammen og fornærmet.|Tout ce que la forge a jeté en cent ans, fondu ensemble et vexé.
Han køler af, når han har spyttet. Slå brystet der.|Il refroidit après avoir craché. Frappe la poitrine à ce moment-là.
Mange af dem|Ils sont nombreux
Fæld {0} fjender|Abats {0} ennemis
Navnløse nu|Sans nom désormais
Fæld {0} anførere|Abats {0} meneurs
Høje fald|Chutes de haut
Fæld {0} bosser|Abats {0} boss
Tårnfald|La tour s'écroule
Fæld {0} forskellige kæmper|Abats {0} géants différents
Fæld en kæmpe|Abats un géant
Uden at trække vejret|Sans reprendre son souffle
Nå en kæde på {0} slag|Atteins un enchaînement de {0} coups
Alle på én gang|Tous à la fois
Fæld {0} fjender på tre sekunder|Abats {0} ennemis en trois secondes
Det så jeg komme|Je l'ai vu venir
Lav {0} perfekte parader|Réussis {0} parades parfaites
Ikke en skramme|Pas une égratignure
Fæld {0} bosser uden at blive ramt|Abats {0} boss sans être touché
Fæld en boss uden at blive ramt|Abats un boss sans être touché
På et hængende hår|À un cheveu près
Fæld {0} bosser med under en tiendedel af dit liv tilbage|Abats {0} boss avec moins d'un dixième de ta vie
Fæld en boss med under en tiendedel af dit liv tilbage|Abats un boss avec moins d'un dixième de ta vie
Nogen har muret en dør til|Quelqu'un a muré une porte
Find {0} skjulte rum|Trouve {0} salles cachées
Svaret er nej|La réponse est non
Løs {0} gåder|Résous {0} énigmes
Kryds på kortet|Une croix sur la carte
Grav {0} skatte op|Déterre {0} trésors
Sjældne bekendtskaber|Rares connaissances
Fæld {0} forskellige sjældne væsner|Abats {0} créatures rares différentes
Trin for trin|Palier par palier
Nå trin {0} i revnerne|Atteins le palier {0} dans les failles
Ingen bund|Sans fond
Nå etage {0} i det endeløse dyb|Atteins l'étage {0} de l'Abîme sans fin
Pas på, den er tung|Attention, c'est lourd
Spræng {0} tønder|Fais sauter {0} tonneaux
Storbrag|Grand boum
Ram mindst tre fjender med samme brag {0} gange|Touche au moins trois ennemis d'une seule explosion {0} fois
Den korte vej ned|Le raccourci vers le bas
Skub {0} fjender ud over kanten|Pousse {0} ennemis dans le vide
Det holder nok|Ça devrait tenir
Lad en bro falde under dine fjender {0} gange|Fais s'écrouler un pont sous tes ennemis {0} fois
Lad en bro falde under dine fjender|Fais s'écrouler un pont sous tes ennemis
Løst murværk|Maçonnerie branlante
Vælt {0} søjler og mure|Renverse {0} colonnes et murs
Husundersøgelse|Perquisition
Smadr {0} krukker, kasser og tønder|Casse {0} jarres, caisses et tonneaux
Den orange stråle|Le rayon orange
Saml {0} legendariske ting op|Ramasse {0} objets légendaires
Saml en legendarisk ting op|Ramasse un objet légendaire
Det passer sammen|Ça va ensemble
Bær fire dele af samme sæt|Porte quatre pièces du même ensemble
Rigtigt stavet|Sans faute d'orthographe
Lav {0} runeord|Crée {0} mots runiques
Lav et runeord|Crée un mot runique
Slidte ambolte|Enclumes usées
Forstærk udstyr {0} gange|Renforce ton équipement {0} fois
Det rasler|Ça tinte
Saml {0} guld op|Ramasse {0} or
Et stykke af en kæmpe|Un morceau de géant
Knus {0} dele af kæmper|Brise {0} parties de géants
Ingen efterlades|Personne n'est oublié
Red {0} folk til lejren|Ramène {0} personnes au camp
Ikke alene længere|Plus jamais seul
Find {0} følgesvende|Trouve {0} compagnons
Find en følgesvend|Trouve un compagnon
Småting er også ting|Il n'y a pas de petite tâche
Klar {0} sideopgaver|Accomplis {0} quêtes annexes
Tavshed|Silence
Hør Stemmen holde op|Entends la Voix se taire
Hver sin dag|Jour après jour
Klar dagens prøve {0} gange|Réussis l'épreuve du jour {0} fois
Klar dagens prøve|Réussis l'épreuve du jour
Flere liv|Plusieurs vies
Hav {0} helte på niveau 10|Amène {0} héros au niveau 10
Den, der læser|Qui lit saura
Åbn {0} sider i monsterbogen|Ouvre {0} pages du bestiaire
Efter toppen|Après le sommet
Nå mesterskab {0}|Atteins la maîtrise {0}
Askefødt|Né des cendres
Lygtebærer|Porteur de lanterne
Broløber|Coureur des ponts
Klokkehører|Celui qui entend la cloche
Navnekender|Connaisseur des noms
Kæmpefælder|Tueur de géants
Dybets gæst|Hôte de l'Abîme
Den, der bliver|Celui qui reste
to evnepoint|deux points de compétence
{0} egenskabspoint|{0} points d'attribut
en legendarisk ting|un objet légendaire
to legendariske ting|deux objets légendaires
Værn|Protection
Færd|Voyage
Held|Chance
+3 % skade|+3 % de dégâts
+2 % liv|+2 % de vie
+0,5 % fart og hurtigere evner|+0,5 % de vitesse et compétences plus rapides
+4 % flere fund og 5 % mere guld|+4 % de trouvailles et 5 % d'or en plus
+6 % kritisk chance|+6 % de chances de critique
35 % mere skade mod fjender, der ikke er såret endnu|35 % de dégâts en plus contre les ennemis encore indemnes
Den ultimative evne lades 30 % hurtigere|La compétence ultime se charge 30 % plus vite
+3 rustning pr. niveau|+3 d'armure par niveau
Eliksirer heler 15 % mere og giver rustning i fire sekunder|Les potions soignent 15 % de plus et donnent de l'armure pendant quatre secondes
Et dræbende slag efterlader dig med 30 % liv. Højst hvert andet minut|Un coup mortel te laisse 30 % de vie. Au plus une fois toutes les deux minutes
+3 mana i sekundet|+3 mana par seconde
25 % mere skade i to sekunder efter et rul|25 % de dégâts en plus pendant deux secondes après une roulade
Rullet er klar 25 % hurtigere|La roulade revient 25 % plus vite
Plads til to eliksirer mere|De la place pour deux potions de plus
Anførere og bosser taber en ting mere|Les meneurs et les boss lâchent un objet de plus
Dobbelt så stor chance for legendariske ting|Deux fois plus de chances d'objets légendaires
Kamp|Combat
Himlen hjalp til|Le ciel a donné un coup de main
Lad himlen ramme {0} fjender|Laisse le ciel frapper {0} ennemis
Natarbejde|Travail de nuit
Fæld {0} fjender ude i natten|Abats {0} ennemis dehors, la nuit
Morgen|Matin
Dag|Jour
Skumring|Crépuscule
Det bliver lyst|Le jour se lève
Nattens væsner går hjem|Les créatures de la nuit rentrent chez elles
Natten falder på|La nuit tombe
Fjenderne slår hårdere, men giver mere erfaring og bedre fund|Les ennemis frappent plus fort mais donnent plus d'expérience et de meilleures trouvailles
Regn|Pluie
Ild slukker dobbelt så hurtigt|Le feu s'éteint deux fois plus vite
Tordenvejr|Orage
Lynet slår ned, hvor ringen lyser. Lok fjenderne derhen|La foudre frappe là où le cercle brille. Attires-y les ennemis
Tåge|Brouillard
Fjenderne ser dig først, når du er tæt på|Les ennemis ne te voient que de près
Sne|Neige
Fjenderne går langsommere|Les ennemis marchent plus lentement
Askeregn|Pluie de cendres
Ild brænder længere|Le feu brûle plus longtemps
Glødestorm|Tempête de braises
Gløder falder, hvor ringen lyser. Lok fjenderne derhen|Les braises tombent là où le cercle brille. Attires-y les ennemis
Lysende sporer|Spores lumineuses
Du får mana hurtigere tilbage|Tu récupères ton mana plus vite
Hvil til det bliver lyst|Se reposer jusqu'au matin
Hvil til det bliver nat|Se reposer jusqu'à la nuit
Bålet er gået ud|Le feu s'est éteint
Bålet er tændt igen|Le feu brûle de nouveau
Lysstyrke|Luminosité
Udseende|Apparence
{0} af {1} fundet. Alle dine helte deler dem.|{0} trouvées sur {1}. Tous tes héros les partagent.
Som udstyret|Comme l'équipement
Hoved|Tête
Dragt|Tenue
Kappe|Cape
Farve|Couleur
Magi|Magie
Fodspor|Traces de pas
hoved: {0}|tête : {0}
dragt: {0}|tenue : {0}
kappe: {0}|cape : {0}
farve: {0}|couleur : {0}
magi: {0}|magie : {0}
fodspor: {0}|traces de pas : {0}
Farver ligger i kister, i skjulte rum og hos anførere|Les couleurs se trouvent dans les coffres, les salles cachées et sur les meneurs
Farver ligger i kister, i skjulte rum og hos anførere.|Les couleurs se trouvent dans les coffres, les salles cachées et sur les meneurs.
Uden hjelm|Sans casque
De dødes hjelm|Heaume des morts
Skyttens hue|Capuche de l'archer
Løberens horn|Cornes du coureur
Kultens maske|Masque du culte
Dødemanerens horn|Cornes du nécromancien
Kongehjelmen|Heaume royal
Glødehatten|Chapeau de braise
Den hornede hætte|Capuche à cornes
Stemmens krone|Couronne de la Voix
Åbn første side om de sjæleløse|Ouvre la première page sur les Sans-âme
Åbn første side om gravskytterne|Ouvre la première page sur les archers des tombes
Åbn første side om gravløberne|Ouvre la première page sur les coureurs des tombes
Åbn første side om kultisterne|Ouvre la première page sur les cultistes
Åbn første side om dødemanerne|Ouvre la première page sur les nécromanciens
Åbn anden side om gravvogterne|Ouvre la deuxième page sur les gardiens des tombes
Fæld Kong Hald|Abats le roi Hald
Fæld Skyggen af dig|Abats ton ombre
Fæld Stemmen i dybet|Abats la Voix de l'Abîme
Fæld Klokkekolossen|Abats le Colosse à la Cloche
Fæld Den gamle rod|Abats la Vieille Racine
Fæld Slaggekongen|Abats le Roi de Scories
Fæld Æggemoderen|Abats la Mère des Œufs
Rejsetøj|Tenue de voyage
Fuld dragt|Grande tenue
Knogledragten|Tenue d'os
Gravridderens panser|Cuirasse du Chevalier des Tombes
Skyggevæverens læder|Cuir du Tisseur d'Ombres
Askeheksens klæder|Habits de la Sorcière des Cendres
Få titlen Lygtebærer|Obtiens le titre Porteur de lanterne
Uden kappe|Sans cape
Den lange kappe|La longue cape
Lasekappen|La cape en lambeaux
Riddernes skørt|Tabard des chevaliers
Heksens sløjfer|Rubans de la sorcière
Morvars kappe|Cape de Morvar
Find tre følgesvende|Trouve trois compagnons
Red to folk til lejren|Ramène deux personnes au camp
Find fem skjulte rum|Trouve cinq salles cachées
Løs fire gåder|Résous quatre énigmes
Midnat|Minuit
Mos|Mousse
Ben|Os
Kongeguld|Or royal
Ravn|Corbeau
Rust|Rouille
Dybt vand|Eau profonde
Munkeviolet|Violet de moine
Nyfalden sne|Neige fraîche
Gløder|Braises
Fæld 25 fjender i snevejr|Abats 25 ennemis sous la neige
Fæld 25 fjender i en glødestorm|Abats 25 ennemis dans une tempête de braises
Gift|Poison
Helligt lys|Lumière sacrée
Sjæle|Âmes
Stjernelys|Lumière d'étoile
Spræng 25 tønder|Fais sauter 25 tonneaux
Nå trin 3 i revnerne|Atteins le palier 3 dans les failles
Lav 20 perfekte parader|Réussis 20 parades parfaites
Fæld fem bosser|Abats cinq boss
Fæld fem sjældne væsner|Abats cinq créatures rares
Fæld 100 fjender ude i natten|Abats 100 ennemis dehors, la nuit
Nå mesterskab 5|Atteins la maîtrise 5
Aske|Cendre
Frost|Givre
Sporer|Spores
Guldstøv|Poussière d'or
Skygger|Ombres
Fæld 100 fjender på Slaggemarken|Abats 100 ennemis dans les Champs de Scories
Fæld 60 fjender i snevejr|Abats 60 ennemis sous la neige
Fæld 100 fjender i Den døde skov|Abats 100 ennemis dans la Forêt morte
Saml 10.000 guld op|Ramasse 10 000 or
Nå niveau 20|Atteins le niveau 20
Sjælebinder|Lieur d'Âmes
Høster med en lang le og rejser de fjender, der falder, til sin egen hær. Jo flere der dør, jo stærkere bliver du.|Fauche avec une longue faux et relève les ennemis tombés pour en faire son armée. Plus il y a de morts, plus ta puissance grandit.
Knogler|Os
De døde|Les morts
Knoglespyd|Lance d'os
Et spyd af ben, der går gennem alle på en lang linje.|Une lance d'os qui traverse tout le monde sur une longue ligne.
Splintrende spyd|Lance éclatée
Hver fjende, spyddet rammer, sender tre splinter videre.|Chaque ennemi touché par la lance projette trois éclats plus loin.
Tre spyd|Trois lances
Tre spyd på én gang i en smal vifte.|Trois lances à la fois en éventail serré.
Knoglefængsel|Prison d'os
Ribben skyder op af jorden, holder fjenderne fast og klemmer dem.|Des côtes jaillissent du sol, retiennent les ennemis et les broient.
Tornekrans|Couronne d'épines
Knoglerne kredser om dig i syv sekunder og flår alt, de rører.|Les os tournent autour de toi pendant sept secondes et déchirent tout ce qu'ils touchent.
Sammenbrud|Effondrement
Fængslet falder sammen til sidst og knuser alle, der er inde i det.|À la fin, la prison s'effondre et écrase tous ceux qui s'y trouvent.
Slebet ben|Os affûté
Marvknuser|Broie-moelle
+3 % kritisk chance og +8 % kritisk skade pr. rang.|+3 % de chances de critique et +8 % de dégâts critiques par rang.
Blodhøst|Moisson de sang
Et langt sving med leen, der heler dig for hver fjende, du rammer.|Un long coup de faux qui te soigne pour chaque ennemi touché.
Rund høst|Moisson complète
Leen svinger hele vejen rundt og når længere ud.|La faux fait un tour complet et porte plus loin.
Kastet le|Faux lancée
Leen flyver ud, skærer alle på vejen og kommer tilbage til din hånd.|La faux s'envole, coupe tout le monde sur son passage et revient dans ta main.
Forbandelse|Malédiction
Et mærke på alle i området. De tager 30 % mere skade af alt i otte sekunder.|Une marque sur tous ceux qui sont dans la zone. Ils subissent 30 % de dégâts en plus, de toute source, pendant huit secondes.
Livets tyv|Voleur de vie
Når du rammer en forbandet fjende, heler du dig.|Toucher un ennemi maudit te soigne.
Smitte|Contagion
Dør en forbandet fjende, springer forbandelsen videre til alle omkring den.|Quand un ennemi maudit meurt, la malédiction passe à tous ceux qui l'entourent.
Gravens hænder|Mains de la tombe
Hænder griber op af jorden, holder fjenderne og river i dem.|Des mains sortent du sol, retiennent les ennemis et les déchirent.
Massegrav|Fosse commune
Graven er meget større og trækker alle ind mod midten.|La tombe est bien plus grande et attire tout le monde vers le centre.
Vandrende grav|Tombe errante
Hænderne følger dig i otte sekunder.|Les mains te suivent pendant huit secondes.
Tykt blod|Sang épais
+6 % liv og 0,5 % livsdræn pr. rang.|+6 % de vie et 0,5 % de vol de vie par rang.
Rejs de faldne|Relever les morts
Knoglegolem|Golem d'os
Ligene samles til én kæmpe, der slår i jorden og tager slagene for dig.|Les cadavres s'assemblent en un géant qui frappe le sol et encaisse les coups à ta place.
Blodofre|Offrandes de sang
Dine faldne eksploderer, når de falder igen eller tiden går ud.|Tes morts explosent quand ils retombent ou que leur temps est écoulé.
Ligsprængning|Explosion de cadavre
Et lig eksploderer. Er der ingen, springer det mindre brag i fjenden selv.|Un cadavre explose. S'il n'y en a pas, une explosion plus petite éclate dans l'ennemi lui-même.
Kædesprængning|Explosion en chaîne
Dør nogen af braget, eksploderer de også.|Ceux que l'explosion tue explosent aussi.
Ligdunst|Miasme
Hvert brag efterlader en grøn sky, der æder af fjenderne i fire sekunder.|Chaque explosion laisse un nuage vert qui ronge les ennemis pendant quatre secondes.
De dødes herre|Seigneur des morts
+14 % skade fra dem, der kæmper for dig, pr. rang.|+14 % de dégâts de ceux qui se battent pour toi, par rang.
Sjælehøst|Moisson d'âmes
Hvert drab giver 3 liv og 3 mana, og du får 0,6 mana i sekundet, pr. rang.|Chaque ennemi abattu donne 3 vie et 3 mana, et tu gagnes 0,6 mana par seconde, par rang.
Falkejæger|Fauconnière
Skyder hurtigt på lang afstand, lægger fælder og har en falk, der selv finder sit bytte.|Tire vite et de loin, pose des pièges et a un faucon qui trouve seul ses proies.
Bue|Arc
Fælder|Pièges
Falk|Faucon
Fem pile i en vifte.|Cinq flèches en éventail.
Søgende pile|Flèches chercheuses
Pilene drejer selv efter fjenderne.|Les flèches tournent d'elles-mêmes vers les ennemis.
Splintpile|Flèches à éclats
Hver pil springer i stumper, der rammer alle tæt på.|Chaque flèche se brise en éclats qui touchent tous ceux qui sont proches.
Gennemborer|Flèche perçante
En tung pil, der går gennem alt på sin vej.|Une flèche lourde qui traverse tout sur son passage.
Lynpil|Flèche de foudre
Hver fjende, pilen rammer, sender et lyn videre til to andre.|Chaque ennemi touché par la flèche envoie un éclair à deux autres.
Eksplosiv pil|Flèche explosive
Pilen eksploderer i den første, den rammer.|La flèche explose sur le premier qu'elle touche.
Himmel af pile|Ciel de flèches
Pile falder tæt over et stort område.|Les flèches tombent dru sur une grande zone.
Skyen følger med|Nuage suiveur
Pilene falder omkring dig i fire sekunder, hvor du end går.|Les flèches tombent autour de toi pendant quatre secondes, où que tu ailles.
Brændende himmel|Ciel en feu
Pilene brænder, og ilden bliver liggende.|Les flèches brûlent, et le feu reste au sol.
Stram streng|Corde tendue
Rolig hånd|Main sûre
+3 % kritisk chance og +3 % angrebsfart pr. rang.|+3 % de chances de critique et +3 % de vitesse d'attaque par rang.
Klingefælde|Piège à lames
En fælde, der klapper sammen om den første, der træder i den. Du kan have tre.|Un piège qui se referme sur le premier qui marche dedans. Tu peux en avoir trois.
Frostfælde|Piège de givre
Fælden fryser alle omkring den i to sekunder.|Le piège gèle tous ceux qui l'entourent pendant deux secondes.
Kasteminer|Mines lancées
Tre små miner, der også springer af sig selv efter et øjeblik.|Trois petites mines qui explosent aussi toutes seules après un instant.
Baglæns spring|Saut en arrière
Spring væk fra fjenden, og send tre pile af sted i luften.|Bondis loin de l'ennemi et décoche trois flèches en l'air.
Efterladt fælde|Piège d'adieu
Der ligger en klingefælde, hvor du stod.|Un piège à lames reste là où tu étais.
Dobbeltspring|Double bond
Du kan springe to gange i træk, og du skyder hurtigere bagefter.|Tu peux bondir deux fois de suite, et tu tires plus vite ensuite.
Let til bens|Pied léger
Jægerens snilde|Ruse de chasseresse
4 % kortere ventetid og 0,5 mana i sekundet pr. rang.|4 % de recharge en moins et 0,5 mana par seconde, par rang.
Overlever|Survie
Falkens angreb|Attaque du faucon
Falken styrtdykker. Den ramte bliver mærket og tager 20 % mere skade i seks sekunder.|Le faucon plonge. Sa cible est marquée et subit 20 % de dégâts en plus pendant six secondes.
Falkens runde|Ronde du faucon
Falken flyver tæt om dig i seks sekunder og rammer alt, der kommer nær.|Le faucon vole tout près de toi pendant six secondes et frappe tout ce qui approche.
To falke|Deux faucons
En falk mere jager med dig i 15 sekunder, og de styrter begge.|Un second faucon chasse avec toi pendant 15 secondes, et les deux plongent.
Jagtens time|L'heure de la chasse
Hurtigere, skarpere og lettere til bens i ti sekunder.|Plus vite, plus fort et d'un pied plus léger pendant dix secondes.
Skyggejagt|Chasse de l'ombre
Røg skjuler dig. Fjenderne mister dig af syne i to sekunder, og du slår 25 % hårdere.|La fumée te cache. Les ennemis te perdent de vue pendant deux secondes, et tu frappes 25 % plus fort.
Åndeflokken|Volée d'esprits
Tre åndefalke jager med dig, så længe jagten varer.|Trois faucons spectraux chassent avec toi tant que dure la chasse.
Skarpe kløer|Serres acérées
+16 % skade fra din falk pr. rang.|+16 % de dégâts de ton faucon par rang.
Ørneblik|Œil d'aigle
Høstle|Faux de moisson
Sjælele|Faux des âmes
Dybets le|Faux de l'Abîme
Jagtbue|Arc de chasse
Langbue|Arc long
Dybets bue|Arc de l'Abîme
Dræber dit knoglespyd, eksploderer den døde.|Quand ta lance d'os tue, le mort explose.
Ligsprængning tager tre lig på én gang.|Explosion de cadavre prend trois cadavres à la fois.
Mens knoglerne er ude, tager du 35 % mindre skade.|Tant que les os sont sortis, tu subis 35 % de dégâts en moins.
Hver fjende, Blodhøst rammer, giver dig 5 % mere skade i seks sekunder.|Chaque ennemi touché par Moisson de sang te donne 5 % de dégâts en plus pendant six secondes.
Forbandede fjender, der dør, rejser sig og kæmper for dig i ti sekunder.|Les ennemis maudits qui meurent se relèvent et se battent pour toi pendant dix secondes.
Du kan have to faldne mere, og de slår 25 % hårdere.|Tu peux avoir deux morts relevés de plus, et ils frappent 25 % plus fort.
Hver pil i viften springer videre til én fjende mere.|Chaque flèche de l'éventail rebondit sur un ennemi de plus.
Gennemborer slår 25 % hårdere for hver fjende, den går igennem.|Flèche perçante frappe 25 % plus fort pour chaque ennemi traversé.
Mens pilene falder, angriber du 40 % hurtigere.|Pendant que les flèches tombent, tu attaques 40 % plus vite.
Du lægger tre klingefælder på én gang.|Tu poses trois pièges à lames à la fois.
Når du springer baglæns, skyder du en pil mod alle nær dig.|Quand tu sautes en arrière, tu tires une flèche sur chaque ennemi proche.
Falken slår ned på tre fjender i træk.|Le faucon frappe trois ennemis de suite.
Hvert ottende drab rejser den faldne af sig selv.|Un ennemi abattu sur huit se relève tout seul pour toi.
Hvert tredje skud med buen sender falken af sted.|Un tir à l'arc sur trois envoie le faucon.
Ti nøgne fingre|Dix doigts nus
Kirkegårdens ring|Anneau du cimetière
Ribbenskåben|La robe de côtes
Hjerteblod|Sang du cœur
Den forbandedes maske|Masque des maudits
Hærførerens le|Faux du chef de guerre
Fire fjedre|Quatre ressorts
Pilens øje|Œil de la flèche
Stjernekappen|La cape étoilée
Krybskyttens nøgle|Clé du braconnier
Den, der aldrig lander|Celui qui n'atterrit jamais
Falkonerens hætte|Capuche de la fauconnière
Klokkerens høst|La moisson du sonneur
Klokkestrengen|La corde de la cloche
Smeltedigelens le|Faux du creuset
Glødestreng|Corde de braise
Den sidste høst|La dernière moisson
Himlens ryg|L'échine du ciel
Knoglepanser|Armure d'os
Ben vokser op omkring dig og tager slaget. Så springer panseret, og splinterne flyver ud i fjenderne.|Des os poussent autour de toi et encaissent le coup. Puis l'armure éclate et les éclats volent sur les ennemis.
Sidespring|Pas de côté
Vig uden om slaget i sidste øjeblik. Falken slår straks ned på den, der prøvede. Skud flyver tilbage.|Esquive le coup au dernier moment. Le faucon frappe aussitôt l'agresseur. Les tirs sont renvoyés.
De dødes march|Marche des morts
Ni faldne rejser sig på én gang og kaster sig over fjenderne. Efter syv sekunder eksploderer de.|Neuf morts se relèvent d'un coup et se jettent sur les ennemis. Après sept secondes, ils explosent.
Tusind pile|Mille flèches
Pile flyver til alle sider i tre sekunder og finder selv fjenderne, mens du løber frit.|Pendant trois secondes, des flèches partent dans tous les sens et trouvent seules les ennemis, pendant que tu cours librement.
Blodrus|Ivresse de sang
Stjernehimmel|Ciel étoilé
De sidste to, der faldt, rejser sig og kæmper for dig i 22 sekunder. Er der ingen lig, kommer der skeletter op af jorden.|Les deux derniers tombés se relèvent et se battent pour toi pendant 22 secondes. S'il n'y a pas de cadavres, des squelettes sortent de terre.
% skade fra hjælpere|% de dégâts des alliés
skade fra hjælpere|dégâts des alliés
Dine forvandlinger varer fire sekunder længere.|Tes transformations durent quatre secondes de plus.
Når en forvandling slutter, er en tredjedel af den ultimative evne allerede fyldt.|Quand une transformation se termine, un tiers de ta compétence ultime est déjà chargé.
Når du ruller som en skikkelse, slår du jorden i stykker dér, hvor du ruller fra.|Quand tu roules sous une autre forme, tu fracasses le sol à l'endroit que tu quittes.
Hamskifterens tand|Dent du métamorphe
Tom ham|Peau vide
Såler uden skygge|Semelles sans ombre
Klagegenfærdet|Le Spectre en pleurs
Svæver hurtigt og er svær at ramme. Hvert drab giver liv.|Flotte vite et se laisse difficilement toucher. Chaque ennemi abattu rend de la vie.
Gennem alt|À travers tout
Far lige igennem fjenderne og skær dem alle.|Fonce droit à travers les ennemis et taille-les tous.
Klagesang|Lamentation
Et skrig, der lammer alle omkring dig.|Un cri qui paralyse tous ceux qui t'entourent.
Høst|Moisson
Træk fjenderne ind, og mej dem ned med ét sving. Hver, du rammer, giver liv.|Attire les ennemis et fauche-les d'un seul coup. Chaque ennemi touché rend de la vie.
Smeltekolossen|Le Colosse en fusion
Tåler næsten dobbelt så meget og slår, så jorden ryster.|Encaisse presque deux fois plus et frappe à faire trembler la terre.
Glødende klippe|Rocher brûlant
Kast en klippe, der sprænger der, hvor den rammer.|Lance un rocher qui éclate là où il tombe.
Jordskælv|Séisme
Tre bølger gennem jorden, hver større end den forrige.|Trois ondes dans le sol, chacune plus grande que la précédente.
Hærdet skal|Coque durcie
Næsten intet kan skade dig i et par sekunder. Så sprænger skallen.|Presque rien ne peut te blesser pendant quelques secondes. Puis la coque éclate.
Alt, du rammer, bliver forgiftet, og giften springer videre, når nogen dør.|Tout ce que tu touches est empoisonné, et le poison se propage quand quelqu'un meurt.
Giftspyt|Crachat venimeux
Fem klatter gift i en vifte.|Cinq gouttes de venin en éventail.
Et spind klæber fjenderne fast til gulvet.|Une toile colle les ennemis au sol.
Udklækning|Éclosion
Fem unger kravler frem og jager for dig. De sprænger til sidst.|Cinq petits sortent en rampant et chassent pour toi. Ils finissent par exploser.
Kharns egen krop. Alt, du rammer, brænder.|Le corps même de Kharn. Tout ce que tu touches brûle.
Buldr frem gennem alt, og efterlad brændende jord.|Fonce à travers tout et laisse un sol en feu.
Økseorkan|Tempête de hache
Sving øksen rundt, mens du går, hvorhen du vil.|Fais tourner la hache tout en marchant où tu veux.
Ildregn|Pluie de feu
Smedjens gløder falder ned over fjenderne.|Les braises de la forge tombent sur les ennemis.
Klokkeabbeden|L'Abbé de la Cloche
Kæmper på afstand. Hvert tredje slag er et klokkeslag.|Se bat à distance. Un coup sur trois est un coup de cloche.
Klokkeslag|Coup de cloche
Lyden kaster alle væk og lammer dem.|Le son repousse tout le monde et les paralyse.
Rejs brødrene|Relever les frères
Fire brødre kæmper ved din side.|Quatre frères se battent à tes côtés.
Dommens lys|Lumière du jugement
Seks søjler af lys slår ned i de nærmeste.|Six colonnes de lumière frappent les plus proches.
Den, der kaldte. Leen skærer på lang afstand, og alt adlyder.|Celle qui appelait. La faux coupe de loin, et tout obéit.
Kuglespiral|Spirale d'orbes
En spiral af mørke kugler ud til alle sider.|Une spirale d'orbes sombres dans toutes les directions.
Stilhed|Silence
Alt omkring dig går i stå.|Tout s'arrête autour de toi.
Spejle|Miroirs
Tre genskær med le høster sammen med dig.|Trois reflets armés de faux moissonnent avec toi.
Du tager deres kroppe på. Jeg gjorde det samme, dengang jeg havde en.|Tu mets leurs corps. Je faisais pareil, du temps où j'en avais un.
Pas på. En dag passer den for godt.|Prends garde. Un jour, il t'ira trop bien.
Sådan begyndte jeg også.|C'est comme ça que j'ai commencé, moi aussi.
Skikkelsen tog slaget for dig|Ta forme a encaissé le coup pour toi
har nået trin|atteint le rang
Ny skikkelse|Nouvelle forme
Du ligner dem mere, for hver af dem du fælder. Vælg en skikkelse under dine evner, hvis du tør.|Tu leur ressembles un peu plus à chaque ennemi abattu. Choisis une forme parmi tes compétences, si tu l'oses.
klagegenfærd|spectres en pleurs
smeltegolemer|golems en fusion
for at få den|pour l'obtenir
Varer|Dure
sekunder og længere, når du dræber. Tryk igen for at slutte med et brag.|secondes, et plus si tu tues. Appuie encore pour finir par une explosion.
Næste trin om|Rang suivant dans
drab.|ennemis abattus.
Skikkelser tager den ultimative knaps plads, når du vælger dem.|Une forme prend la place de ta compétence ultime quand tu la choisis.
Varer {0} sekunder og længere, når du dræber.|Dure {0} secondes, et plus si tu tues.
Tryk igen for at slutte med et brag.|Appuie encore pour finir par une explosion.
Næste trin om {0} drab.|Rang suivant dans {0} ennemis abattus.
Fæld {0} klagegenfærd for at få den: {1} af {2}|Abats {0} spectres en pleurs pour l'obtenir : {1} sur {2}
Fæld {0} smeltegolemer for at få den: {1} af {2}|Abats {0} golems en fusion pour l'obtenir : {1} sur {2}
Fæld {0} for at få den|Abats {0} pour l'obtenir
har nået trin {0}|atteint le rang {0}
trin {0} af {1}|rang {0} sur {1}
Vejen er skyllet væk|La route est emportée
Vandet trækker sig først, når Stemmen i dybet er tavs|L'eau ne reculera que quand la Voix de l'Abîme se taira
Vejen ligger under vand|La route est sous l'eau
Den dukker op, når Dronning Ysra er faldet|Elle réapparaîtra quand la reine Ysra sera tombée
Den druknede kyst|La Côte noyée
Vandet står højere, end det må.|L'eau est plus haute qu'elle ne devrait.
Morgenrøden|L'Aurore
Et skib, der sejler videre uden hav.|Un navire qui continue sans la mer.
Lastrummet|La Cale
Agterdækket|Le Pont arrière
Den sunkne by|La Cité engloutie
Tårnene stikker op af vandet igen.|Les tours sortent de l'eau à nouveau.
Havneporten|La Porte du Port
De druknede gader|Les Rues noyées
Klokkegården|La Cour de la Cloche
Dronningens sal|La Salle de la Reine
Hvidvidden|La Blanche Étendue
Solen er ikke stået op i dag.|Le soleil ne s'est pas levé aujourd'hui.
Ulvenes hi|La Tanière des Loups
Sporene går kun ind.|Les traces ne vont que vers l'intérieur.
Den blå gang|Le Passage bleu
Hiet|La Tanière
Stjernetårnet|La Tour des Étoiles
Ingen har bygget det.|Personne ne l'a bâtie.
Foden af tårnet|Le Pied de la Tour
Linsegangen|La Galerie des Lentilles
Uret i skyerne|L'Horloge dans les Nuages
Det lyttende rum|La Salle qui écoute
Smuglernes sidste gemme|La Dernière Cache des Contrebandiers
Den tørre lomme|La Poche sèche
Under kølen|Sous la Quille
Den sovende sprække|La Crevasse endormie
Jægerens sidste lejr|Le Dernier Camp du Chasseur
Under isen|Sous la Glace
Nordlys|Aurore boréale
Druknet|Noyé
Klippekrabbe|Crabe des roches
Sirene|Sirène
Ankerbærer|Porteur d'ancre
Rimulv|Loup de givre
Isgolem|Golem de glace
Stjernepræst|Prêtre des étoiles
Kaptajn Rorik|Le capitaine Rorik
Fenrisungen|Le Petit de Fenris
Dronning Ysra|La reine Ysra
Lytteren|Celui qui écoute
Lokket|Attiré
På ryggen!|Sur le dos !
Alle mand på dæk. Også dem uden ben.|Tout le monde sur le pont. Même ceux qui n'ont pas de jambes.
Passagerer betaler forud. Har du ikke mønt, tager jeg vejret fra dig.|Les passagers paient d'avance. Pas de pièce ? Alors je prendrai ton souffle.
Han sang for mig, før jeres første sten blev lagt.|Il chantait pour moi avant qu'on pose votre première pierre.
Hør, hvor stille her er. Hør det!|Écoute comme c'est silencieux, ici. Écoute !
Du lugter af aske og klokkemetal. Hvad gjorde du ved ham?|Tu sens la cendre et le métal de cloche. Que lui as-tu fait ?
"Hvem af os er dig?"|« Lequel de nous est toi ? »
"Bliv stille. Bliv her. Bliv min."|« Tais-toi. Reste ici. Sois à moi. »
"Der er du. Jeg har holdt en plads."|« Te voilà. Je t'ai gardé une place. »
Tavs:|Réduit au silence :
Salt i brønden|Du sel dans le puits
Smag på vandet sammen med Edda|Goûte l'eau avec Edda
Hør på brønden. Den plejer at tie. I nat har den skvulpet.|Écoute le puits. D'habitude, il se tait. Cette nuit, il a clapoté.
Smag på vandet. Salt. Vi bor fem dage fra havet.|Goûte l'eau. Du sel. Nous vivons à cinq jours de la mer.
Stemmen talte ikke kun til os. Langt ude under vandet var der én, der sang tilbage. Nu hører hun ham ikke mere, og så kommer hun selv op for at finde ham. Vejen går gennem Slaggemarken og ned til kysten.|La Voix ne parlait pas qu'à nous. Loin sous l'eau, quelqu'un lui répondait en chantant. Maintenant elle ne l'entend plus, alors elle monte le chercher elle-même. La route traverse les Champs de Scories et descend vers la côte.
Tre slukkede fyr|Trois phares éteints
Tænd de tre fyr på kysten|Allume les trois phares de la côte
Slukket fyr|Phare éteint
Hvem tænder lys på min kyst? Er det dig, der har gjort ham tavs?|Qui allume des feux sur ma côte ? C'est toi qui l'as fait taire ?
Han sang for mig hver nat i tusind år. Hvad sagde du til ham?|Il a chanté pour moi chaque nuit pendant mille ans. Que lui as-tu dit ?
Jeg kan se fyrene helt herfra. Folk er begyndt at gå væk fra vandet i stedet for ned i det.|Je vois les phares d'ici. Les gens commencent à s'éloigner de l'eau au lieu d'y entrer.
Der ligger en by derude. Den har ligget på bunden, siden længe før min oldemor blev født. Nu stikker tårnene op.|Il y a une cité là-bas. Elle est au fond depuis bien avant la naissance de mon arrière-grand-mère. Maintenant, ses tours dépassent.
Havnefogeden|Le Prévôt du Port
Fæld Havnefogeden ved byens port|Abats le Prévôt du Port à la porte de la cité
Min havnefoged. Han holdt porten lukket i tre hundrede år, og det var for jeres skyld.|Mon prévôt. Il a tenu la porte fermée pendant trois cents ans, et c'était pour votre bien.
Kom så ned. Jeg vil se den, der har bragt tavsheden.|Descends donc. Je veux voir qui a apporté le silence.
De tre sluser|Les trois écluses
Luk de tre sluser i de druknede gader|Ferme les trois écluses dans les Rues noyées
Slusehåndtag|Levier d'écluse
Vandet gør ikke ondt på dem. Det holder dem sammen.|L'eau ne leur fait pas mal. Elle les tient ensemble.
Vi ringede også med klokker engang. Så holdt vi op. Så kom havet. Tænk over det.|Nous aussi, nous sonnions des cloches, jadis. Puis nous avons cessé. Puis la mer est venue. Songes-y.
Brønden er faldet en alen. Børnene danser omkring den.|Le puits a baissé de deux pieds. Les enfants dansent autour.
Men hørte du, hvad hun sagde? De holdt op med at ringe, og så kom havet. Det var ikke hende, der sendte det.|Mais tu as entendu ce qu'elle a dit ? Ils ont cessé de sonner, et puis la mer est venue. Ce n'est pas elle qui l'a envoyée.
Den druknede klokke|La cloche noyée
Ring med den druknede klokke, og hold stand|Sonne la cloche noyée et tiens bon
Den klang. Jeg havde glemt den klang.|Ce son. J'avais oublié ce son.
Kom op i min sal, og sig det til mig selv. Hvorfor måtte han ikke tale mere?|Monte dans ma salle et dis-le-moi toi-même. Pourquoi n'avait-il plus le droit de parler ?
Dronningen under havet|La reine sous la mer
Fæld Dronning Ysra|Abats la reine Ysra
Han bad ikke om at måtte sove. Han larmede. Det var for jeres skyld.|Il ne demandait pas à dormir. Il faisait du bruit. C'était pour votre bien.
Han ville have en mund, så han kunne råbe højere. Noget var begyndt at lytte.|Il voulait une bouche pour crier plus fort. Quelque chose s'était mis à écouter.
Der er noget i nord, som lytter. Det kan kun finde den, der er alene. Så længe han talte, og jeg sang, og I ringede, kunne det ikke skelne os fra hinanden.|Il y a quelque chose au nord qui écoute. Cela ne trouve que ceux qui sont seuls. Tant qu'il parlait, que je chantais et que vous sonniez, cela ne pouvait pas nous distinguer.
Nu er her helt stille. Hør selv. Det er ikke en god stilhed.|Maintenant, tout est silencieux. Écoute. Ce n'est pas un bon silence.
Havets krone|La couronne de la mer
Vi ringer hver aften. Men én klokke er ikke nok mere.|Nous sonnons chaque soir. Mais une seule cloche ne suffit plus.
Du har hendes krone med. Den drypper stadig.|Tu as rapporté sa couronne. Elle goutte encore.
Havet vil altid have en, der bærer den. Det behøver ikke være dig.|La mer voudra toujours que quelqu'un la porte. Ce n'est pas forcément toi.
Giv havet kronen tilbage|Rends la couronne à la mer
Kronen synker, og for første gang i tusind år går tidevandet ud til tiden. De druknede lægger sig ned, én efter én.|La couronne coule et, pour la première fois en mille ans, la marée se retire à l'heure. Les noyés se couchent, un par un.
Havets fred: +3 liv i sekundet for altid.|Paix de la mer : +3 vie par seconde, pour toujours.
Behold kronen|Garde la couronne
Den passer. Det er næsten det værste ved den.|Elle te va. C'est presque le pire.
Havets magt: +8 % skade og +20 mana for altid.|Force de la mer : +8 % de dégâts et +20 mana, pour toujours.
Solen, der blev væk|Le soleil qui n'est pas venu
Tal med Broder Aske om mørket|Parle de l'obscurité avec Frère Aske
Solen stod ikke op i morges. Jeg har siddet hele natten med vores gamle salmebog.|Le soleil ne s'est pas levé ce matin. J'ai passé la nuit sur notre vieux livre de cantiques.
"Syng, til det bliver lyst. Syng, hvis du er alene. Den hører dem, der tier." Vi har sunget det forkert i tusind år. Det er ikke en salme. Det er en advarsel.|« Chante jusqu'au jour. Chante si tu es seul. Cela entend ceux qui se taisent. » Nous l'avons mal chanté pendant mille ans. Ce n'est pas un cantique. C'est un avertissement.
Den tog solen. I mørke går folk hver for sig, og så er de nemme at finde.|Cela a pris le soleil. Dans le noir, chacun va de son côté, et on les trouve facilement.
Gå mod nord, forbi kysten. Der står et tårn derude, som ingen har bygget.|Va vers le nord, au-delà de la côte. Il y a là-bas une tour que personne n'a bâtie.
De frosne klokker|Les cloches gelées
Ring med de tre frosne klokker på Hvidvidden|Sonne les trois cloches gelées de la Blanche Étendue
Frossen klokke|Cloche gelée
"Hvorfor hvisker du ikke tilbage? Alle de andre gjorde det."|« Pourquoi ne me réponds-tu pas en chuchotant ? Tous les autres l'ont fait. »
"Så er vi alene hernede."|« Alors nous sommes seuls ici, en bas. »
Vi kan høre klokkerne helt hertil. Alle ringer med, hvad de har. Gryder, spande, Broks hammer.|On entend les cloches d'ici. Tout le monde sonne avec ce qu'il a. Casseroles, seaux, le marteau de Brok.
Det er den værste musik, jeg har hørt. Den bliver ved, til du er hjemme.|C'est la pire musique que j'aie jamais entendue. Elle durera jusqu'à ton retour.
Stjernetyderen|La Liseuse d'Étoiles
Fæld Stjernetyder Ormhild på Hvidvidden|Abats Ormhild la Liseuse d'Étoiles sur la Blanche Étendue
Stjernetyder Ormhild|Ormhild la Liseuse d'Étoiles
"Vi ville bare vide, om der var nogen derude." Det sagde hun, den første nat.|« Nous voulions seulement savoir s'il y avait quelqu'un là-bas. » Elle a dit ça, la première nuit.
Hun talte ikke til mig. Men jeg hørte det.|Elle ne me parlait pas. Mais je l'ai entendue.
Linserne|Les lentilles
Vend de tre linser væk fra jorden|Détourne les trois lentilles de la terre
Stjernelinse|Lentille des étoiles
"Når du går ned, så tæl trinene. Når du går op, så lad være."|« Quand tu descends, compte les marches. Quand tu montes, ne les compte pas. »
"Jeg savner at høre klokken."|« Le son de la cloche me manque. »
Den sagde mine egne ord til dig. Dem sagde jeg ved bålet for en uge siden.|Cela t'a dit mes propres mots. Je les ai dits près du feu il y a une semaine.
Den har hørt alt, hvad vi har sagt til hinanden. Så lad den også høre det her: Vi er stadig mange.|Cela a entendu tout ce que nous nous sommes dit. Alors que cela entende ceci aussi : nous sommes encore nombreux.
Træk stjerneuret op, og hold stand|Remonte l'horloge des étoiles et tiens bon
Stjerneuret|L'horloge des étoiles
Solen! Det er kun en stribe, men den er der. Børnene står på taget og råber til den.|Le soleil ! Ce n'est qu'un filet, mais il est là. Les enfants sont sur le toit et l'appellent.
Tårnet er kortere nu. Den sidste etage er den, hvor den selv bor.|La tour est plus courte, maintenant. Le dernier étage est celui où cela habite.
Få Lytteren til at lukke ørerne|Fais que Celui qui écoute n'écoute plus
"Er der nogen?"|« Il y a quelqu'un ? »
Det var det første, jeg sagde, og det var mine egne ord. Ingen svarede. Så begyndte jeg at lytte.|C'est la première chose que j'ai dite, et les mots étaient à moi. Personne n'a répondu. Alors j'ai commencé à écouter.
I var så mange på én gang. Jeg ville bare høre jer én ad gangen.|Vous étiez si nombreux à la fois. Je voulais seulement vous entendre un par un.
Den, der lyttede|Celui qui écoutait
Så det var alt. Noget, der råbte ud i mørket og aldrig fik svar.|Ce n'était donc que ça. Quelque chose qui appelait dans le noir et n'a jamais eu de réponse.
Det lytter stadig, meget svagt. Hvad vil du sige til det?|Cela écoute encore, très faiblement. Que veux-tu lui dire ?
Fortæl den en historie|Raconte-lui une histoire
Du sætter dig ved bålet og begynder forfra: Klokken i Askeklostret har ringet hver nat i tusind år. Langt mod nord er der nogen, der holder vejret for at høre resten.|Tu t'assieds près du feu et tu commences au début : la cloche de l'Abbaye des Cendres a sonné chaque nuit pendant mille ans. Loin au nord, quelqu'un retient son souffle pour entendre la suite.
En, der lytter: +15 % erfaring og +20 % chance for sjældne fund for altid.|Quelqu'un qui écoute : +15 % d'expérience et +20 % de chances de trouvailles rares, pour toujours.
Sig ingenting|Ne dis rien
Du siger ikke noget. Efter lang tid lukker det sig som et øje. Natten over Askeporten er igen kun en nat.|Tu ne dis rien. Après un long moment, cela se ferme comme un œil. La nuit sur Porte-Cendre n'est plus qu'une nuit.
Stilhedens styrke: +10 % skade og +4 % kritisk chance for altid.|Force du silence : +10 % de dégâts et +4 % de chances de critique, pour toujours.
En dronning under havet sang med Stemmen hver nat i tusind år. Nu er den tavs, og hun leder efter grunden.|Une reine sous la mer a chanté avec la Voix chaque nuit pendant mille ans. Maintenant la Voix se tait, et la reine cherche pourquoi.
Byen holdt op med at ringe med sine klokker. Så kom havet. Det var ikke hende, der sendte det.|La cité a cessé de sonner ses cloches. Puis la mer est venue. Ce n'est pas la reine qui l'a envoyée.
Den kan kun finde den, der er alene. Stemmen, dronningen og klokkerne larmede for at gemme os alle sammen.|Cela ne trouve que ceux qui sont seuls. La Voix, la reine et les cloches faisaient du bruit pour nous cacher tous.
Den har ingen egne ord. Den gentager kun det, den har hørt andre sige.|Cela n'a pas de mots à soi. Cela répète seulement ce que d'autres ont dit.
Den bor øverst i tårnet, og den har hørt alt, hvad I har sagt ved bålet.|Cela habite tout en haut de la tour et a entendu tout ce que vous avez dit près du feu.
Den råbte engang ud i mørket, og ingen svarede. Nu venter den på, hvad du vil sige.|Cela a appelé un jour dans le noir, et personne n'a répondu. Maintenant, cela attend ce que tu vas dire.
Told|Droits de douane
Der ligger tre kister på kysten, som aldrig blev fortoldet. Jeg vil gerne rette op på den fejl.|Il y a trois coffres sur la côte qui n'ont jamais passé la douane. J'aimerais corriger cette erreur.
Ufortoldet kiste|Coffre non déclaré
Find de ufortoldede kister|Trouve les coffres non déclarés
Fuldt lovligt nu. Næsten.|Tout est légal, maintenant. Presque.
Skibsnagler|Rivets de navire
De druknede har nagler i støvlerne. Det er godt jern, som har været under vand i hundrede år. Skaf mig otte.|Les noyés ont des rivets dans leurs bottes. Du bon fer qui a passé cent ans sous l'eau. Rapporte-m'en huit.
Tag skibsnagler fra de druknede|Prends des rivets de navire aux noyés
Det ruster ikke mere. Det har rustet færdig.|Ça ne rouille plus. Ça a fini de rouiller.
Forsangersken|La première voix
Der er én, der synger for de andre under vandet. Hun synger rent. Det er derfor, de følger hende ned.|Il y en a une qui chante pour les autres sous l'eau. Elle chante juste. C'est pour ça qu'ils la suivent au fond.
Nu synger de hver sin melodi. Det er meget bedre.|Maintenant, chacun chante son air. C'est bien mieux.
Den, der gik forrest|Celui qui va devant
Hver flok har en, der går forrest. Jeg har jaget den ulv i elleve vintre. Jeg er for gammel til sneen nu.|Chaque meute en a un qui marche devant. Je chasse ce loup depuis onze hivers. Je suis trop vieille pour la neige, maintenant.
Elleve Vintre|Onze Hivers
Hun var smuk, ikke? Sig, at hun var smuk.|Elle était belle, non ? Dis-moi qu'elle était belle.
Is i essen|De la glace dans la forge
Jeg har hørt, at isgolemer har en kerne, der ikke kan smelte. Jeg vil se, hvem der giver op først. Den eller min esse.|J'ai entendu dire que les golems de glace ont un noyau qui ne fond pas. Je veux voir qui cède en premier. Lui ou ma forge.
Tag iskerner fra isgolemer|Prends des noyaux de glace aux golems de glace
Uafgjort. Det er første gang.|Match nul. C'est la première fois.
De, der gik først|Ceux qui sont partis les premiers
En lille flok munke gik mod nord for at finde solen. Det er længe siden. Læg en hånd på dem, hvis du ser dem.|Un petit groupe de moines est parti vers le nord pour trouver le soleil. C'était il y a longtemps. Pose une main sur eux si tu les vois.
En frossen munk|Un moine gelé
Find munkene i sneen|Trouve les moines dans la neige
De var kun en dagsrejse fra tårnet. Tak, fordi du gik resten af vejen.|Ils n'étaient qu'à un jour de marche de la tour. Merci d'avoir fait le reste du chemin.
Det var her, han plejede at svare mig. Nu er der kun måger.|C'est ici qu'il me répondait. Maintenant, il n'y a que des mouettes.
Rorik sejlede ud for at finde ham. Han leder stadig.|Rorik a pris la mer pour le trouver. Il cherche encore.
Tør dine fødder. Her boede fire tusind.|Essuie tes pieds. Quatre mille personnes vivaient ici.
"Kom ind. Det er kun regnen."|« Entre. Ce n'est que la pluie. »
"Stille. Den hører os."|« Chut. Cela nous entend. »
"Hallo? Hallo?"|« Ohé ? Ohé ? »
Læg dig ned. Vandet bærer dig.|Allonge-toi. L'eau te portera.
Du kan blive her. Her er plads til alle.|Tu peux rester ici. Il y a de la place pour tous.
Endnu en, der tier.|Encore quelqu'un qui se tait.
"Mor? Er det dig?"|« Maman ? C'est toi ? »
"Det var ikke meningen, at det skulle være sådan."|« Ça ne devait pas se passer comme ça. »
"Læg dig ned. Jeg skal nok sige det til dem deroppe."|« Allonge-toi. Je le dirai à ceux d'en haut. »
Hvert femte slag sender en bølge ud foran dig, som skubber alle væk.|Un coup sur cinq envoie devant toi une vague qui repousse tout le monde.
Et halvt sekund efter hver evne slår et ekko ned, dér hvor du stod.|Une demi-seconde après chaque compétence, un écho frappe là où tu étais.
Når du parerer, trækker kæder alle fjender i nærheden ind til dig.|Quand tu pares, des chaînes tirent vers toi tous les ennemis proches.
Ysras tidevand|La marée d'Ysra
Havnefogedens anker|L'ancre du prévôt du port
Trefork af koral|Trident de corail
Den, der høster havet|Celui qui moissonne la mer
Harpens sidste streng|La dernière corde de la harpe
To skår af natten|Deux éclats de nuit
Det sidste klokkeslag|Le dernier coup de cloche
Stjernetyderens stav|Le bâton de la liseuse d'étoiles
Den tavse måne|La lune muette
Buen, der lytter|L'arc qui écoute
Dykkerens hjelm|Le casque du plongeur
Rebslagerens greb|La poigne du cordier
Rimulvens poter|Les pattes du loup de givre
Ringen, der svarer|L'anneau qui répond
Stjernetyderens øje|L'œil de la liseuse d'étoiles
Den gik i land for at finde nogen at holde i hånden.|Il est venu à terre pour trouver une main à tenir.
Får den fat i dig, bliver du langsom. Slå først, eller rul fri.|S'il t'attrape, tu ralentis. Frappe d'abord, ou roule pour te libérer.
Den har boet i en rustning. Nu er den en rustning.|Il habitait dans une armure. Maintenant, il en est une.
Skallen holder til det meste. Et tungt slag eller en parade vender den om på ryggen.|La carapace arrête presque tout. Un coup lourd ou une parade le retourne sur le dos.
Hun synger om et sted, der er varmt. Det passer ikke.|Elle chante un endroit où il fait chaud. Ce n'est pas vrai.
Ringen viser, hvor langt sangen når. Rul, når den lukker sig, så slipper den dig.|Le cercle montre jusqu'où porte le chant. Roule quand il se referme et il te lâche.
Han kastede anker, da skibet sank. Han har ikke sluppet det siden.|Il a jeté l'ancre quand le navire a coulé. Il ne l'a pas lâchée depuis.
Kæden flyver i en lige linje. Gå til siden, eller rul igennem den.|La chaîne vole en ligne droite. Écarte-toi, ou roule au travers.
Flokken jager i en ring. Den, du ser, er ikke den, der springer.|La meute chasse en cercle. Celui que tu vois n'est pas celui qui bondit.
Kommer mange på én gang, men tåler ikke meget.|Ils viennent en nombre mais n'encaissent pas grand-chose.
En gletsjer, der huskede, at den engang var en mand.|Un glacier qui s'est souvenu d'avoir été un homme.
Når den falder, springer den i stykker. Gå væk fra ringen.|Quand il tombe, il vole en éclats. Sors du cercle.
Han peger på en stjerne, og stjernen ser ned.|Il montre une étoile, et l'étoile regarde en bas.
Lyset følger efter dig, men det er langsommere, end du er.|La lumière te suit, mais elle est plus lente que toi.
Kaptajn Rorik har aldrig indrømmet, at Morgenrøden sank.|Le capitaine Rorik n'a jamais admis que l'Aurore avait coulé.
Rul gennem kæden. Lader du den ramme, står du lige foran ham.|Roule à travers la chaîne. Si elle te touche, tu te retrouves juste devant lui.
Den er kun en unge. Ingen har fundet moderen.|Ce n'est qu'un petit. Personne n'a trouvé la mère.
Løber den ind i en mur, har du god tid.|S'il fonce dans un mur, tu as tout ton temps.
Dronning Ysra regerede en by. Så regerede hun en havbund.|La reine Ysra régnait sur une cité. Puis elle a régné sur un fond marin.
Der er altid ét hul i bølgen. Find det, før du slår.|Il y a toujours une brèche dans la vague. Trouve-la avant de frapper.
Den har hørt alt, hvad der nogensinde er sagt. Ingen har sagt noget til den.|Il a entendu tout ce qui a jamais été dit. Personne ne lui a jamais rien dit.
Den slår dér, hvor du lige har stået. Bliv aldrig stående.|Il frappe là où tu viens d'être. Ne reste jamais sur place.
Perlekongen|Le Roi des Perles
Han har samlet på dem hele livet. Den sidste er han selv.|Il les a collectionnées toute sa vie. La dernière, c'est lui.
Fimbul|Fimbul
Vinteren, før den blev til en årstid.|L'hiver, avant de devenir une saison.
Rustning og saltvand. Det bliver en dyr tur.|Une armure et de l'eau salée. Le voyage va coûter cher.
De har stadig fane på tårnet. Den hænger opad i vandet.|Il y a encore un drapeau sur la tour. Dans l'eau, il pend vers le haut.
Jeg har sovet i sne før. Det gør man kun én gang.|J'ai déjà dormi dans la neige. On ne le fait qu'une fois.
Hvem bygger et tårn uden dør? Åh. Der er døren.|Qui bâtit une tour sans porte ? Ah. Voilà la porte.
Havet tog dem og gav dem igen. Det kender jeg godt.|La mer les a pris et les a rendus. Je connais ça.
Ingen af dem husker deres navn. Jeg har prøvet at spørge.|Aucun ne se souvient de son nom. J'ai essayé de demander.
Kulden kan jeg ikke mærke. Det er næsten det værste.|Je ne sens pas le froid. C'est presque le pire.
Tal lavt. Nej. Tal højt. Hele tiden.|Parle bas. Non. Parle fort. Tout le temps.
Her plejede vi at velsigne bådene.|C'est ici que nous bénissions les bateaux.
Se, de havde et kapel. Bænkene er fulde.|Regarde, ils avaient une chapelle. Les bancs sont pleins.
Lad os synge. Jeg mener det. Nu.|Chantons. Je suis sérieux. Maintenant.
Der står noget på væggen. Det er alt, hvad jeg har sagt i dag.|Il y a quelque chose d'écrit au mur. C'est tout ce que j'ai dit aujourd'hui.
(Den prøver at skræmme en krabbe. Krabben vinder.)|(Essaie de faire peur à un crabe. Le crabe gagne.)
(Den går på loftet, hvor der er tørt.)|(Marche au plafond, où c'est sec.)
Klik. (Den er kravlet ind under din kappe.)|Clic. (S'est glissée sous ta cape.)
(Den siger ingenting. Det gør den ellers altid.)|(Ne dit rien. D'habitude, elle dit toujours quelque chose.)
Et kryds på Den druknede kyst|Une croix sur la Côte noyée
Et kryds på Hvidvidden|Une croix sur la Blanche Étendue
Tavs: {0}|Réduit au silence : {0}
Valg|Choix
Du har ingen eliksir|Tu n'as pas de potion
Guld|Or
Halvdan|Halvdan
Signe|Signe
Agnes|Agnes
Torben|Torben
Karl|Karl
Rigmor|Rigmor
Folkene ved ovnen|Les gens du fourneau
Passageren|La Passagère
Lyt|Écoute
Fra ovnen|Du fourneau
Røveren ved vejen|Le brigand au bord de la route
Vent. Jeg ved godt, hvad jeg er. Men det gør ondt.|Attends. Je sais ce que je suis. Mais ça fait mal.
Forbind ham|Panse sa blessure
Koster en eliksir|Coûte une potion
Halvdan. Sådan hedder jeg. Jeg glemmer det ikke. Det her, mener jeg.|Halvdan. C'est mon nom. Je n'oublierai pas. Ce que tu as fait, je veux dire.
Du brugte din eliksir på en røver.|Tu as utilisé ta potion pour un brigand.
Halvdan stod ved vejen i Slaggemarken, da du kom. Nu bor han i lejren og passer på alles punge.|Halvdan était au bord de la route dans les Champs de Scories à ton arrivée. Maintenant, il vit au camp et garde les bourses de tout le monde.
Tag hans pung|Prends sa bourse
Min søster finder dig. Hun finder altid folk.|Ma sœur te trouvera. Elle trouve toujours les gens.
Du tog hans pung og gik.|Tu as pris sa bourse et continué ta route.
Signe ventede på dig i Den døde skov. Hun ville have sin brors pung tilbage.|Signe t'attendait dans la Forêt morte. Elle voulait récupérer la bourse de son frère.
To bure, én nøgle|Deux cages, une clé
To bure. Én nøgle, og den er rustet næsten igennem. Den holder til én lås.|Deux cages. Une clé, presque rongée par la rouille. Elle tiendra pour une serrure.
Hun kan brygge|Elle sait brasser
Tak. Jeg brygger det stærkeste, jeg kan. Det skal jo bruges til noget, at det blev mig.|Merci. Je brasserai ce que je sais faire de plus fort. Il faut bien que ça serve à quelque chose, que ce soit moi.
Du låste Agnes ud. Nøglen knækkede.|Tu as libéré Agnes. La clé s'est cassée.
Agnes brygger i lejren: +1 eliksir. Torben gik igen i Glødedybet, til du fandt ham.|Agnes brasse au camp : +1 potion. Torben a hanté les Tréfonds ardents jusqu'à ce que tu le trouves.
Han kan smede|Il sait forger
Jeg er stærk. Jeg kan bære. Sig, hvad jeg skal bære.|Je suis fort. Je peux porter. Dis-moi quoi porter.
Du låste Torben ud. Nøglen knækkede.|Tu as libéré Torben. La clé s'est cassée.
Torben hjælper Brok: smedjen er 15 % billigere. Agnes gik igen i Glødedybet, til du fandt hende.|Torben aide Brok : la forge coûte 15 % de moins. Agnes a hanté les Tréfonds ardents jusqu'à ce que tu la trouves.
Den gamle eg|Le vieux chêne
Egen lever stadig. Den er den eneste herinde, der gør.|Le chêne vit encore. C'est le seul ici.
Vand den|Arrose-le
Et enkelt blad folder sig ud. Resten af skoven holder vejret.|Une seule feuille se déplie. Le reste de la forêt retient son souffle.
Du gav den gamle eg din eliksir.|Tu as donné ta potion au vieux chêne.
Under egen står der nu altid et alter, og lysende sporer driver gennem skoven.|Il y a désormais toujours un autel sous le chêne, et des spores lumineuses dérivent dans la forêt.
Brænd den|Brûle-le
Ilden tager skoven med|Le feu emportera la forêt
Ilden springer fra træ til træ. Det hvisker ikke længere. Det skriger.|Le feu saute d'arbre en arbre. Ça ne chuchote plus. Ça hurle.
Du brændte den gamle eg.|Tu as brûlé le vieux chêne.
Den døde skov brænder stadig. Alt derinde har mistet en femtedel af sit liv.|La Forêt morte brûle encore. Tout ce qui s'y trouve a perdu un cinquième de sa vie.
Vi må ikke gå. Går ilden ud, kommer han op efter os.|Nous n'avons pas le droit de partir. Si le feu s'éteint, il monte nous chercher.
Sluk ovnen|Éteins le fourneau
Så kan de gå|Alors ils pourront partir
Er det sandt? Bare gå? Hvilken vej er der, hvor det ikke er varmt?|C'est vrai ? Partir, comme ça ? De quel côté ne fait-il pas chaud ?
Du slukkede ovnen, og de gik.|Tu as éteint le fourneau, et ils sont partis.
Folkene fra ovnen bor i lejren. Tre af dem fulgte med dig ned til Klokkens bund.|Les gens du fourneau vivent au camp. Trois d'entre eux sont descendus avec toi jusqu'au Fond de la Cloche.
Tag jernet|Prends le fer
Støv og en rune|De la poussière et une rune
Nå. Så fortsætter vi. Der er jo ild endnu.|Bon. Alors on continue. Il y a encore du feu, après tout.
Du tog jernet og lod ovnen brænde.|Tu as pris le fer et laissé brûler le fourneau.
Kharn gav dem rustning på. De stod i Glødedybet og kendte dig igen.|Kharn leur a mis des armures. Ils étaient dans les Tréfonds ardents et ont reconnu ton visage.
Den sidste passager|La dernière passagère
Undskyld. Er det her, man venter på færgen?|Pardon. C'est ici qu'on attend le bac ?
Giv hende en lygte|Donne-lui une lanterne
Så kan hun finde hjem|Elle pourra rentrer chez elle
Så lys! Nu kan jeg se gaden. Jeg bor lige derhenne, under vandet.|Quelle lumière ! Je vois la rue, maintenant. J'habite juste là, sous l'eau.
Du gav hende en lygte.|Tu lui as donné une lanterne.
Hun gik foran dig i Den sunkne by. Hvor hun har været, kan du se hele kortet.|Elle a marché devant toi dans la Cité engloutie. Là où elle est passée, tu vois toute la carte.
Vis hende vandet|Montre-lui l'eau
Der kommer ingen færge|Aucun bac ne viendra
Nå. Det var det, jeg var bange for.|Ah. C'est ce que je craignais.
Du sagde, at der ikke kom nogen færge.|Tu lui as dit qu'aucun bac ne viendrait.
Hun lærte at synge. Hun ventede på dig i Klokkegården.|Elle a appris à chanter. Elle t'attendait dans la Cour de la Cloche.
Spilledåsen|La boîte à musique
En spilledåse på bunden af en by. Den spiller stadig, meget langsomt.|Une boîte à musique au fond d'une cité. Elle joue encore, très lentement.
Lad den spille|Laisse-la jouer
Byen lytter til den|La cité l'écoute
Oppe over dig bliver der stille i gaderne. De lytter.|Au-dessus de toi, les rues se taisent. Elles écoutent.
Du trak spilledåsen op og lod den stå.|Tu as remonté la boîte à musique et tu l'as laissée là.
De druknede i byen ser dig først, når du er tæt på. De hører efter noget andet.|Les noyés de la cité ne te voient que de près. Ils écoutent autre chose.
Knus den|Brise-la
Der er perler i låget|Il y a des perles dans le couvercle
Den sagde aldrig den sidste tone. Et sted oppe i byen rejser nogen sig.|Elle n'a jamais joué la dernière note. Quelque part en haut de la cité, quelqu'un se lève.
Du knuste spilledåsen og tog perlerne.|Tu as brisé la boîte à musique et pris les perles.
Det var Ysras. Hun havde mere liv, da du nåede op til hende, og hun gav mere fra sig.|Elle était à Ysra. La reine avait plus de vie quand tu l'as atteinte, et elle a laissé davantage.
Ulven i saksen|Le loup dans le piège
En ung rimulv sidder fast i en saks. Den knurrer, men den kigger på dine hænder.|Un jeune loup de givre est pris dans un piège. Il grogne, mais il regarde tes mains.
Åbn saksen|Ouvre le piège
Den kan bide|Il pourrait mordre
Den slikker poten. Så kigger den på dig, længere end en ulv plejer.|Il se lèche la patte. Puis il te regarde, plus longtemps qu'un loup d'ordinaire.
Du åbnede saksen.|Tu as ouvert le piège.
Den fulgte dig ind i Ulvenes hi og hele vejen op i tårnet.|Il est venu avec toi dans la Tanière des Loups et jusqu'en haut de la tour.
Tag skindet|Prends la peau
Det er varme støvler. Langt væk bliver der hylet, længe.|Ce sont des bottes chaudes. Au loin, quelque chose hurle, longtemps.
Du tog skindet og fik et par gode støvler.|Tu as pris la peau et gagné une bonne paire de bottes.
Fenrisungen kunne lugte støvlerne. Den havde mere liv og ventede ikke på dig.|Le Petit de Fenris a senti les bottes. Il avait plus de vie et n'a pas attendu ton arrivée.
Din egen stemme|Ta propre voix
"Er du der stadig? Svar mig. Jeg er jo bare dig."|« Tu es encore là ? Réponds-moi. Je ne suis que toi. »
Svar den|Réponds-lui
Så kender den dig|Alors elle te connaîtra
"Tak. Nu ved jeg, hvordan du lyder."|« Merci. Maintenant, je connais le son de ta voix. »
Du svarede din egen stemme.|Tu as répondu à ta propre voix.
Dit eget billede ventede i Uret i skyerne. Men Lytteren kunne ikke længere tage dine evner fra dig.|Ton image t'attendait dans l'Horloge dans les Nuages. Mais Celui qui écoute ne pouvait plus te prendre tes compétences.
Et evnepoint|Un point de compétence
Linsen drejer lidt på hovedet. Så ser den væk.|La lentille penche un peu la tête. Puis elle détourne le regard.
Du lod den spørge.|Tu l'as laissée demander.
Du lærte noget af stilheden. Det gjorde Lytteren også: Den tog dine evner i længere tid.|Le silence t'a appris quelque chose. À Celui qui écoute aussi : il t'a pris tes compétences plus longtemps.
Abbedens sal er stille. Der brænder lys, og der står altid et alter.|La salle de l'abbé est calme. Des cierges y brûlent, et il y a toujours un autel.
Morvars skygge går igen i Abbedens sal. Den vil have sin kraft tilbage.|L'ombre de Morvar hante la salle de l'abbé. Elle veut récupérer sa force.
Brok tager halv pris og nynner, når han tror, at ingen hører det.|Brok demande moitié prix et fredonne quand il croit que personne ne l'entend.
Brok ved det godt. Han venter på, at du selv siger det.|Brok le sait. Il attend que tu le dises toi-même.
Klokken ringer over Askeporten hver aften, når solen går ned.|La cloche sonne sur Porte-Cendre chaque soir, au coucher du soleil.
Stjernerne står tættere over Askeporten nu, og der falder flere af dem.|Les étoiles sont plus serrées au-dessus de Porte-Cendre, et il en tombe davantage.
Havet er roligt. På kysten er en tredjedel af de druknede gået hjem.|La mer est calme. Sur la côte, un tiers des noyés sont rentrés chez eux.
De druknede på kysten bøjer hovedet for dig. De slår kun, hvis du slår først.|Les noyés de la côte s'inclinent devant toi. Ils ne frappent que si tu frappes d'abord.
Hver nat er der nogen langt mod nord, der holder vejret, når I fortæller historier.|Chaque nuit, loin au nord, quelqu'un retient son souffle quand vous racontez des histoires.
Natten er kun en nat. Du hører selv, hvor stille den er.|La nuit n'est qu'une nuit. Tu entends toi-même comme elle est calme.
Jeg passer på pungene. Ja, jeg kan selv høre det.|Je garde les bourses. Oui, je sais comment ça sonne.
Signe skriver, at jeg er blevet kedelig. Det er det pæneste, hun har skrevet.|Signe m'écrit que je suis devenu ennuyeux. C'est la chose la plus gentille qu'elle ait écrite.
Hvis nogen mangler en ske, så er det ikke mig.|S'il manque une cuillère à quelqu'un, ce n'est pas moi.
Torben havde en bror. Jeg tænker på det hver dag.|Torben avait un frère. J'y pense chaque jour.
Drik det hurtigt. Det er bedst, hvis man ikke når at smage det.|Bois vite. C'est meilleur quand on n'a pas le temps d'y goûter.
Brok siger, at jeg slår skævt. Han siger det hver dag. Han siger det pænt.|Brok dit que je frappe de travers. Il le dit tous les jours. Il le dit gentiment.
Agnes sang for mig dernede. Gennem tremmerne.|Agnes chantait pour moi, en bas. À travers les barreaux.
Her er koldt om morgenen. Det er vidunderligt.|Il fait froid ici, le matin. C'est merveilleux.
Vi vågner stadig for at passe ilden. Så husker vi det.|On se réveille encore pour nourrir le feu. Puis on se souvient.
Ingen har råbt ad os i dag.|Personne ne nous a crié dessus aujourd'hui.
Halvdan går med dig|Halvdan marche avec toi
Du ser træt ud. Jeg går med her igennem. Så er vi lige.|Tu as l'air crevé. Je traverse avec toi. Comme ça, on est quittes.
Du tog min brors pung. Nu tager jeg din.|Tu as pris la bourse de mon frère. Maintenant, je prends la tienne.
Han var ikke engang en god røver. Han var bare min bror.|Ce n'était même pas un bon brigand. C'était juste mon frère.
Agnes, der blev tilbage|Agnes, l'abandonnée
Torben, der blev tilbage|Torben, l'abandonné
Der var kun én nøgle. Jeg har talt det efter mange gange.|Il n'y avait qu'une clé. J'ai recompté bien des fois.
Hils Agnes. Sig, at det var i orden.|Salue Agnes. Dis-lui que ce n'était pas grave.
Hils Torben. Sig, at det var i orden.|Salue Torben. Dis-lui que ce n'était pas grave.
Vi holder trappen. Gå du ned og sluk den sidste ild.|On tient l'escalier. Toi, descends éteindre le dernier feu.
Formanden fra ovnen|Le contremaître du fourneau
En af folkene ved ovnen|Quelqu'un du fourneau
Det er dig med jernet. Vi husker dine støvler.|C'est toi, avec le fer. On se souvient de tes bottes.
Så fik vi fri alligevel.|On l'a eu, notre jour de repos, finalement.
Kom, jeg går foran. Pas på trinnet. Der er et trin.|Viens, je passe devant. Attention à la marche. Il y a une marche.
Der kom ingen færge. Så lærte jeg at synge efter den.|Aucun bac n'est venu. Alors j'ai appris à chanter pour l'appeler.
Er det dig? Så kan jeg vist godt gå nu.|C'est toi ? Alors je crois que je peux partir, maintenant.
Min fader gav mig den dåse. Den kunne tre melodier.|Mon père m'avait donné cette boîte. Elle connaissait trois airs.
Et sted bag dig knaser det i sneen. Ulven fra saksen er fulgt med.|Quelque part derrière toi, la neige craque. Le loup du piège est venu avec toi.
Den har allerede lugtet dine støvler.|Il a déjà senti tes bottes.
Dit eget billede|Ta propre image
"Jeg har øvet mig på dig hele natten."|« Je me suis entraîné à être toi toute la nuit. »
"Så er der kun én tilbage. Hvem af os var det?"|« Alors il n'en reste qu'un. Lequel de nous était-ce ? »
Morvars skygge|L'Ombre de Morvar
Du har noget, der er mit.|Tu as quelque chose qui m'appartient.
Nogen har fyldt dine flasker|Quelqu'un a rempli tes flacons
Nogen har lagt noget til dig ved ilden|Quelqu'un t'a laissé quelque chose près du feu
Du var dernede. Du så ham. Du behøver ikke sige noget.|Tu étais en bas. Tu l'as vu. Tu n'as rien à dire.
Sådan ser de på dig|Comment ils te voient
Den milde|Cœur tendre
Folk lægger små gaver til dig ved ilden.|Les gens te laissent de petits cadeaux près du feu.
Den hårde|Cœur dur
Fjender med under 35 % liv tager 12 % mere skade. De er bange for dig.|Les ennemis sous 35 % de vie subissent 12 % de dégâts en plus. Ils ont peur de toi.
Midt imellem|Entre les deux
Ingen ved helt, hvor de har dig.|Personne ne sait vraiment à quoi s'en tenir avec toi.
Hård|Dur
Mild|Tendre
Valg ude i verden træffer du ved at stille dig i en af de to cirkler. {0} af {1} er truffet.|Dans le monde, tu fais un choix en te plaçant dans l'un des deux cercles. {0} choix faits sur {1}.
Det, du har valgt|Ce que tu as choisi
Det er ikke glemt.|Ce n'est pas oublié.
Du har ikke truffet nogen store valg endnu.|Tu n'as encore fait aucun grand choix.
+{0} støv|+{0} poussière
Spring over|Passer
Næste|Suivant
Spring slutningen over|Passer la fin
Korte filmscener|Courtes scènes de film
Se slutningen igen|Revoir la fin
Slutningen kan ses igen hjemme i lejren.|Tu peux revoir la fin au camp.
Han lånte dybet en klokke. Det beholdt hans mund.|Il a prêté une cloche à l'Abîme. L'Abîme a gardé sa bouche.
Broks bror. Han lovede sig selv, at det kun var for en tid.|Le frère de Brok. Il s'était promis que ce ne serait que pour un temps.
Den har kaldt på dig fra den første nat|Elle t'appelle depuis la première nuit
Færgen sejler stadig. Den tager bare ingen med hjem.|Le bac navigue encore. Il ne ramène juste personne.
Hun sang, så noget værre ikke skulle høre jer|Elle chantait pour que pire qu'elle ne vous entende pas
Vinteren har fået tænder|L'hiver a maintenant des dents
Den løfter hovedet. Sneen holder op med at falde.|Il lève la tête. La neige cesse de tomber.
Den har hørt alt, hvad du har sagt ved bålet|Il a entendu tout ce que tu as dit près du feu
Den bar klokken op ad skrænten og fik aldrig lov at hvile|Il a porté la cloche en haut de la pente et n'a jamais pu se reposer
Den er ældre end skoven, den holder fast i|Elle est plus vieille que la forêt à laquelle elle s'accroche
Alt det, Kharn smed væk|Tout ce que Kharn a jeté
De døde på Gravmarken ligger stille nu. Nogen har plantet noget mellem stenene.|Les morts des Champs des Tombes reposent en paix. Quelqu'un a planté quelque chose entre les pierres.
På Gravmarken er der stadig fodspor om morgenen. De går samme vej som dig.|Dans les Champs des Tombes, il y a encore des traces de pas le matin. Elles vont dans la même direction que toi.
Halvdan går vejen igennem hver aften med en lygte, hvis nogen er faret vild.|Halvdan parcourt la route chaque soir avec une lanterne, au cas où quelqu'un serait perdu.
Huset ved vejen er tomt. Folk siger, at der boede to søskende.|La maison au bord de la route est vide. On dit qu'un frère et une sœur y vivaient.
Den gamle eg har fået blade. Børnene har talt dem. Der er syv.|Le vieux chêne a des feuilles. Les enfants les ont comptées. Il y en a sept.
Den døde skov brænder stadig. Man kan se den fra muren om natten.|La Forêt morte brûle encore. On la voit depuis le mur, la nuit.
I Den døde skov er det første græs kommet op. Ingen tør træde på det.|Dans la Forêt morte, la première herbe a poussé. Personne n'ose marcher dessus.
Ovnene på Slaggemarken er kolde, og der bor svaler i den største.|Les fourneaux des Champs de Scories sont froids, et des hirondelles nichent dans le plus grand.
Ovnene på Slaggemarken brænder endnu. Ingen siger højt, hvem der passer dem.|Les fourneaux des Champs de Scories brûlent encore. Personne ne dit tout haut qui s'en occupe.
Slaggen er størknet. Man kan gå over den nu, hvis man går hurtigt.|Les scories ont durci. On peut les traverser, si on marche vite.
Havet går ud og kommer igen, som det skal. De druknede er gået hjem.|La mer s'en va et revient, comme il se doit. Les noyés sont rentrés chez eux.
Havet gør, hvad du siger. Det spørger hver morgen.|La mer fait ce que tu dis. Elle demande chaque matin.
Nede i gaderne under vandet brænder der én lygte.|En bas, dans les rues sous l'eau, brûle une seule lanterne.
Når vinden er rigtig, kan man høre en kvinde synge ude fra molen.|Quand le vent est bon, on entend une femme chanter au bout de la jetée.
På Hvidvidden løber en ung ulv foran sit eget spor. Den ser sig tilbage efter dig.|Sur la Blanche Étendue, un jeune loup court devant ses propres traces. Il se retourne pour te chercher.
På Hvidvidden hyler de, når du går forbi. De kender støvlerne.|Sur la Blanche Étendue, ils hurlent quand tu passes. Ils connaissent les bottes.
Navnet passer på Hvidvidden igen. Sneen var grå, så længe nogen kan huske.|La Blanche Étendue mérite à nouveau son nom. La neige était grise de mémoire d'homme.
De rejser en statue på pladsen. Den ligner dig, og navnet på soklen er dit.|Ils dressent une statue sur la place. Elle te ressemble, et le nom sur le socle est le tien.
Somme tider, når du taler, er der lidt for længe stille bagefter. Som om nogen nikker.|Parfois, quand tu parles, le silence dure un peu trop longtemps après. Comme si quelqu'un hochait la tête.
Du taler ikke højt med dig selv mere. Det gør ingen, der har været deroppe.|Tu ne te parles plus tout haut. Personne ne le fait après être allé là-haut.
Agnes dækker op til to hver aften. Torbens plads står tom, og hun taler ikke om nøglen.|Agnes met la table pour deux chaque soir. La place de Torben reste vide, et elle ne parle pas de la clé.
Torben dækker op til to hver aften. Pladsen over for ham står tom, og han taler ikke om nøglen.|Torben met la table pour deux chaque soir. La place en face de lui reste vide, et il ne parle pas de la clé.
Brok nynner igen. Det er altid den samme sang, og den er til to.|Brok fredonne de nouveau. C'est toujours la même chanson, et elle se chante à deux.
Brok spørger ikke. Han hamrer bare lidt hårdere, når du går forbi.|Brok ne demande rien. Il martèle juste un peu plus fort quand tu passes.
Klokken ringer hver aften. Nu betyder det bare, at der er mad.|La cloche sonne chaque soir. Maintenant, ça veut juste dire que le repas est prêt.
Klokken over porten har ingen knebel mere. Børnene tæller stjerneskud i stedet.|La cloche au-dessus de la porte n'a plus de battant. Les enfants comptent les étoiles filantes à la place.
Du begynder forfra: Klokken i Askeklostret har ringet hver nat i tusind år. Langt mod nord er der nogen, der holder vejret.|Tu commences au début : la cloche de l'Abbaye des Cendres a sonné chaque nuit pendant mille ans. Loin au nord, quelqu'un retient son souffle.
Nogen spørger, hvad der skete deroppe. Du lægger en gren på bålet og siger ingenting.|Quelqu'un demande ce qui s'est passé là-haut. Tu poses une branche sur le feu et tu ne dis rien.
Der er altid en plads til dig ved ilden, og den er altid den varmeste.|Il y a toujours une place pour toi près du feu, et c'est toujours la plus chaude.
De rykker lidt til side, når du sætter dig. Så rykker de tilbage igen.|Ils s'écartent un peu quand tu t'assieds. Puis ils se rapprochent de nouveau.
Der er en plads til dig ved ilden. Den har været der hele tiden.|Il y a une place pour toi près du feu. Elle était là depuis le début.
Niveau {0}, {1} fældet, {2} minutter i dybet|Niveau {0}, {1} abattus, {2} minutes dans l'Abîme
Læs historien højt|Lire l'histoire à voix haute
Indtalte stemmer|Voix enregistrées
Stemmer|Voix
Din helt, fortælleren, folkene i lejren og de store fjender taler engelsk. Teksten på skærmen følger spillets sprog.|Ton héros, le narrateur, les gens du camp et les grands ennemis parlent anglais. Le texte à l'écran suit la langue du jeu.
Telefonens egen stemme læser, mens du spiller.|La voix de ton téléphone lit pendant que tu joues.
Sæt dig. Jeg fortæller, mens du slås.|Assieds-toi. Je raconte pendant que tu te bats.
Udmattet!|Épuisé !
Fortryd|Annuler
Gør til app|En faire une appli
1. Tryk på Del i Safari. Den kan ligge under de tre prikker.|1. Touche Partager dans Safari. C'est parfois sous les trois points.
2. Vælg Føj til hjemmeskærm, og tryk Tilføj.|2. Choisis Sur l'écran d'accueil, puis touche Ajouter.
3. Åbn DREADKNELL fra det nye ikon.|3. Ouvre DREADKNELL avec la nouvelle icône.
Åbn browserens menu, og vælg Føj til startskærm eller Installer app. Åbn så DREADKNELL fra det nye ikon.|Ouvre le menu du navigateur et choisis Ajouter à l'écran d'accueil ou Installer l'appli. Ouvre ensuite DREADKNELL avec la nouvelle icône.
Ny|Nouveau
Ny figur|Nouvelle figure
Heltene, deres våben, falken, bosserne og de fleste monstre, folk og ting i verden er lavet til spillet med Meshy, og stemmerne er lavet med ElevenLabs.|Les héros, leurs armes, le faucon, les boss et la plupart des monstres, des gens et des objets du monde ont été créés pour le jeu avec Meshy, et les voix avec ElevenLabs.
Fallen Paladin in Corrupted Black Plate Armor|Fallen Paladin in Corrupted Black Plate Armor
Monstre|Monstres
Lyde, musik, overflader, bevægelser, skrifter og kode fra andre står med navn i licenserne.|Les sons, musiques, surfaces, mouvements, polices et codes d'autres auteurs sont nommés dans les licences.
Læs alle licenser|Lire toutes les licences
Licenser|Licences
Licenserne kunne ikke hentes. Prøv igen med net.|Impossible de charger les licences. Réessaie avec une connexion.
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
Legendarisk|Légendaire
Blodsmag|Goût du sang
Rasende|Fureur
Ustoppelig|Rien ne t'arrête
Dødens høst|Moisson de la mort
{0} drab|{0} abattus
Så det er dig, de hvisker om dernede. Jeg tager dit hoved med hjem.|C'est donc de toi qu'on chuchote, en bas. Je rapporte ta tête chez moi.
Stå stille. Så går det hurtigt.|Ne bouge pas. Ce sera rapide.
De andre er bange for dig. Jeg ville se hvorfor.|Les autres ont peur de toi. Je voulais voir pourquoi.
Du slog {0} ihjel. Vi lå i samme grav.|Tu as tué {0}. Nous étions dans la même tombe.
Kan du huske mig? Jeg kan huske dig.|Tu te souviens de moi ? Moi, je me souviens de toi.
Det, du skar i mig, er groet skævt sammen. Se selv.|Ce que tu as tranché s'est refermé de travers. Regarde.
Jeg har øvet mig, siden vi sås.|Je me suis entraîné depuis notre rencontre.
Du lå så stille sidst. Læg dig igen.|Tu étais si calme, la dernière fois. Recouche-toi.
Jeg har slået dig ihjel én gang. Det er nemmere anden gang.|J'ai déjà pris ta vie une fois. C'est plus facile la deuxième.
Du gik midt i det hele. Det gør man ikke.|Tu m'as laissé en plein milieu. Ça ne se fait pas.
Løb du fra mig? Jeg fandt dig igen.|Tu m'as fui ? Je t'ai retrouvé.
Jeg er færdig med at løbe. En af os bliver her.|J'ai fini de fuir. L'un de nous restera ici.
Ikke i dag. Men nu ved jeg, hvordan du slår.|Pas aujourd'hui. Mais maintenant, je sais comment tu frappes.
Vi er ikke færdige.|Nous n'en avons pas fini.
Godt. Jeg kommer igen, når det er mørkt.|Bien. Je reviendrai quand il fera noir.
Læg dig ned. Sådan.|Couche-toi. Voilà.
Jeg troede, du var større.|Je m'attendais à quelqu'un de plus grand.
Husk mit navn. Det er alt.|Souviens-toi de mon nom. C'est tout.
Så blev det dig. Godt.|C'était donc toi. Bien.
{0} er tilbage|{0} est de retour
Stærkere end sidst|Plus fort que la dernière fois
Stærkere end nogensinde|Plus fort que jamais
{0} slap væk|{0} s'est échappé
Den har lært dig at kende|Il a appris à te connaître
{0} er besejret|{0} est vaincu
Den kommer ikke igen|Il ne reviendra pas
Hjemvendt|De retour
Kommet hjem|Rentré chez soi
Bygger op igen|En train de rebâtir
Omrejsende købmand|Marchand ambulant
Se varerne|Voir la marchandise
Varer fra vejen|Marchandises de la route
Der er du!|Te voilà !
Godt at se dig.|Content de te voir.
Kom og få varmen.|Viens te réchauffer.
Pas på dig selv.|Prends soin de toi.
Det er den, der ryddede her!|C'est grâce à toi que c'est nettoyé, ici !
Vi gik herfra med det, vi kunne bære. Nu bærer vi det hjem igen.|Nous sommes partis avec ce que nous pouvions porter. Maintenant, nous le rapportons.
I går var her kun knogler. I dag er her suppe.|Hier, il n'y avait ici que des os. Aujourd'hui, il y a de la soupe.
Børnene tør sove igen. Det gør jeg også næsten.|Les enfants osent dormir de nouveau. Moi aussi, presque.
Vi har tændt ild. Kan den ses langt væk? Godt. Så ved de, at vi er her.|Nous avons allumé un feu. On le voit de loin ? Bien. Alors ils savent que nous sommes là.
Min far er begravet lige derovre. Han blev liggende denne gang.|Mon père est enterré juste là. Cette fois, il y est resté.
Man glemmer, hvordan stilhed lyder. Den er god.|On oublie le bruit du silence. Il est bon.
Der kommer stadig nogle af dem om natten. Men de er færre.|Il en vient encore la nuit. Mais moins.
Jeg så dig slås. Jeg stod bag en sten. Jeg kommer til at fortælle det bedre, end det var.|J'ai vu ton combat. J'étais derrière un rocher. Je le raconterai mieux que c'était.
Vi samler brædder og sten. Det kan blive til et tag inden vinteren.|Nous ramassons des planches et des pierres. Ça fera peut-être un toit avant l'hiver.
Her stinker stadig af ham. Men døren er åben.|Ça pue encore son odeur, ici. Mais la porte est ouverte.
Vi troede, stedet var tabt. Det var det også.|Nous pensions que cet endroit était perdu. Il l'était, d'ailleurs.
{0} gik forbi i nat. Den spurgte efter dig.|{0} est passé cette nuit et a demandé après toi.
Her. Det er ikke meget. Det er dit alligevel.|Tiens. Ce n'est pas grand-chose. C'est à toi quand même.
{0} af {1} steder er fri|{0} lieux libres sur {1}
Folk er på vej hjem|Les gens rentrent chez eux
Bag dig bliver der tændt en ild. Nogen har holdt øje med dig.|Derrière toi, un feu s'allume. Quelqu'un t'observait.
Varer! Ærlige varer!|Marchandises ! Honnêtes marchandises !
Sandstorm|Tempête de sable
Ingen kan se langt. Heller ikke dem|Personne ne voit loin. Eux non plus
Noget kommer ud af stormen|Quelque chose sort de la tempête
Stormen lægger sig|La tempête se calme
Den har gravet noget frem|Elle a déterré quelque chose
Baghold|Embuscade
De lå og ventede på dig|Ils t'attendaient
Du brød bagholdet|Tu as brisé l'embuscade
Ikke nu. Du har selskab.|Pas maintenant. Tu as de la compagnie.
Kom nærmere. Jeg har kun én vare. Det er dig.|Approche. Je n'ai qu'une marchandise. C'est toi.
Alt er til salg. Også dig.|Tout est à vendre. Toi aussi.
Du spurgte ikke, hvad det koster.|Tu n'as pas demandé le prix.
Den falske købmand|Le faux marchand
Den falske købmand er faldet|Le faux marchand est tombé
Varerne var ægte nok|La marchandise, elle, était bien vraie
Vibration ved store slag|Vibration lors des gros coups
Holder pause, mens batterispareren er tændt.|En pause tant que l'économie de batterie est active.
Vejen til Askeporten|La route de Porte-Cendre
Følg vejen op til lejren|Suis la route qui monte au camp
Vejen op|Le chemin qui monte
Bag den gamle port|Derrière la vieille porte
Udsigten|Le point de vue
Under lejren|Au pied du camp
Gå bare. Jeg ved, hvor vejen ender.|Va donc. Je sais où finit la route.
Stemmen ser dig gennem dem.|La Voix te voit à travers eux.
Han så, hvordan Stemmen kom op.|Il a vu comment la Voix est montée.
De druknede spærrer vejen, til de får fred.|Les noyés barrent la route jusqu'à trouver la paix.
Klangen kan måske holde Stemmen nede.|Son timbre pourrait contenir la Voix.
Han gav Stemmen klokkens knebel.|Il a donné à la Voix le battant de la cloche.
Brok kan se, hvem der har smedet den.|Brok peut voir qui l'a forgé.
De leder folk i ring, så ingen når smedjen.|Ils font tourner les gens en rond pour que personne n'atteigne la forge.
Han taler for Stemmen og vogter vejen.|Il parle pour la Voix et garde la route.
De viser, hvad Kharn smeder dernede.|Ils montrent ce que Kharn forge en bas.
De spærrer vejen ned til Kharn.|Ils barrent la descente vers Kharn.
Han smeder en mund til Stemmen.|Il forge une bouche pour la Voix.
Du bærer knebelen. Nu vil den tale gennem dig.|Tu portes le battant. Maintenant, elle veut parler à travers toi.
Få Stemmen til at tie. Du bærer knebelen. Nu vil den tale gennem dig.|Fais taire la Voix. Tu portes le battant. Maintenant, elle veut parler à travers toi.
Noget ude i havet svarer Stemmen.|Quelque chose en mer répond à la Voix.
Uden lys går folk ud i vandet.|Sans lumière, les gens entrent dans l'eau.
Han holder den druknede by lukket.|Il tient fermée la cité noyée.
Vandet holder de druknede fast.|L'eau retient les noyés.
Klangen kan få dronningen til at huske.|Son timbre peut rendre la mémoire à la reine.
Havet stiger, så længe hun kalder.|La mer monte tant qu'elle appelle.
Solen stod ikke op i morges.|Le soleil ne s'est pas levé ce matin.
Lytteren tager kun den, der er alene.|Celui qui écoute ne prend que ceux qui sont seuls.
Hun åbnede døren for det, der lytter.|Elle a ouvert la porte à ce qui écoute.
Gennem dem hører den alt, hvad I siger.|À travers elles, il entend tout ce que vous dites.
Uret kan få solen op igen.|L'horloge peut faire revenir le soleil.
Mørket varer, så længe den lytter.|L'obscurité dure tant qu'il écoute.
Døren giver sig ikke|La porte ne cède pas
Den ser dig gennem de sorte lys. Sluk dem først|Elle te voit à travers les cierges noirs. Éteins-les d'abord
Vejen er spærret|Le chemin est barré
Den åbner sig, når de sorte lys er slukket|Il s'ouvrira quand les cierges noirs seront éteints
Du kom op af sandet. Du er den første i syv nætter.|Te voilà hors du sable. Personne d'autre n'en est sorti depuis sept nuits.
Jeg ringede med klokken, før jeg blev blind. Nu tier den, og noget taler gennem de døde. Vi kalder det Stemmen.|Je sonnais la cloche avant d'être aveugle. Maintenant elle se tait, et quelque chose parle à travers les morts. Nous l'appelons la Voix.
Den ser os gennem tre sorte lys ude på Gravmarken. Sluk dem, før den finder herind.|Elle nous voit à travers trois cierges noirs, dans les Champs des Tombes. Éteins-les avant qu'elle trouve comment entrer ici.
Hvad er der sket?|Que s'est-il passé ?
Du rører ikke mine lys. Du slår bare. Så lærer jeg dig at kende på larmen.|Tu ne touches pas à mes cierges. Tu ne fais que frapper. J'apprendrai donc à te connaître au bruit.
Vejene er åbne|Les routes sont ouvertes
Der er huler, fremmede og folk, der har brug for dig|Il y a des grottes, des inconnus et des gens qui ont besoin de toi
Tak. Det var ikke mig, der talte. Den låner os, når vi er døde.|Merci. Ce n'était pas moi qui parlais. Elle nous emprunte quand nous sommes morts.
Den ligger under klostret. Så længe klokken ringede, kunne vi ikke høre den.|Elle est sous l'abbaye. Tant que la cloche sonnait, nous ne pouvions pas l'entendre.
Den leder efter én, der stadig trækker vejret. Den har spurgt os alle om dig.|Elle cherche quelqu'un qui respire encore. Elle nous a tous interrogés sur toi.
En befriet død|Un mort libéré
Tre lys, sagde hun. Hun har aldrig set dem. Det er mig, der har set hende.|Trois cierges, a-t-elle dit. Elle ne les a jamais vus. C'est moi qui l'ai vue, elle.
Den låner de dødes stemmer. Den ligger under klostret, og den leder efter dig.|Elle emprunte les voix des morts. Elle est sous l'abbaye, et elle te cherche.
Den tavse klokke|La cloche muette
Edda ved porten|Edda à la porte
Folk i lejren har brug for hjælp, når de tre lys er slukket.|Des gens du camp auront besoin d'aide quand les trois cierges seront éteints.
Gå ud ad porten til Gravmarken|Passe la porte vers les Champs des Tombes
i hvert slag|à chaque coup
så meget kan du tåle|ce que tu peux encaisser
stopper {0} % af skaden|arrête {0} % des dégâts
{0} % af vejen til niveau {1}|{0} % du chemin vers le niveau {1}
{0} % af vejen til næste mesterpoint|{0} % du chemin vers le prochain point de maîtrise
Fordel selv|Répartir moi-même
Helten bliver stærkere af sig selv, hver gang du stiger i niveau.|Le héros se renforce tout seul à chaque niveau.
Alle egenskabspoint er brugt|Tous les points d'attribut sont utilisés
egenskabspoint|points d'attribut
egenskabspoint tilbage|point d'attribut restant
Tag alle point tilbage|Reprendre tous les points
+3 egenskabspoint|+3 points d'attribut
evnepoint. Vælg en evne, der lyser|point de compétence. Choisis une compétence qui brille
evnepoint. Vælg evner, der lyser|points de compétence. Choisis des compétences qui brillent
Ingen evnepoint lige nu|Aucun point de compétence pour l'instant
Ingen evnepoint lige nu. Du får ét på niveau {0}|Aucun point de compétence pour l'instant. Tu en auras un au niveau {0}
Forbedr for 1 point|Améliorer pour 1 point
Lær for 1 point|Apprendre pour 1 point
Køb|Acheter
Sælg|Vendre
Eliksirer|Potions
Eliksir|Potion
Dagens fund|Trouvaille du jour
Ukendt ting|Objet inconnu
Solgt. Der kommer et nyt i morgen|Vendu. Il y en aura un autre demain
Du mangler {0} guld|Il te manque {0} or
Tasken er fuld. Sælg noget først|Le sac est plein. Vends d'abord quelque chose
Køb og tag på for {0} guld|Acheter et équiper pour {0} or
Kun køb|Acheter seulement
Du ser først, hvad det er, når du har betalt. Det kan være alt fra almindeligt til legendarisk.|Tu ne vois ce que c'est qu'après avoir payé. Ça peut être n'importe quoi, de commun à légendaire.
Den er din. Der kommer et nyt fund i morgen.|C'est à toi. Une nouvelle trouvaille arrive demain.
Tryk på en vare for at se den. Grøn pil betyder, at den er bedre end det, du har på.|Touche un objet pour le voir. Une flèche verte veut dire qu'il est meilleur que ce que tu portes.
Dagens fund er en legendarisk ting, som skifter hver dag.|La trouvaille du jour est un objet légendaire qui change chaque jour.
Der er nye varer, hver gang du er steget i niveau.|Il y a de nouvelles marchandises à chaque niveau gagné.
Sælg alt skrammel for {0} guld|Vendre toute la camelote pour {0} or
Du har intet skrammel|Tu n'as pas de camelote
Én ting.|Un objet.
{0} ting.|{0} objets.
Det, der er bedre end dit eget, bliver aldrig solgt.|Ce qui est meilleur que ton équipement n'est jamais vendu.
Tasken er tom.|Le sac est vide.
Sælg for {0} guld|Vendre pour {0} or
Tryk på en ting for at se den og sælge den alene. Tallet under tingen er prisen.|Touche un objet pour le voir et le vendre seul. Le nombre en dessous est le prix.
Når du sælger udstyr, får du også lidt jernstøv, som Brok bruger i smedjen.|Vendre de l'équipement te donne aussi un peu de poussière de fer, que Brok utilise à la forge.
Giver {0} % af dit liv og {1} % af din mana med det samme.|Rend aussitôt {0} % de ta vie et {1} % de ton mana.
Dit bælte|Ta ceinture
Bæltet er fyldt.|La ceinture est pleine.
Fyld bæltet for {0} guld|Remplir la ceinture pour {0} or
Køb {0} for {1} guld|Acheter {0} pour {1} or
Her gør dit guld dig stærkere. Vælg dit yndlingsudstyr.|Ici, ton or augmente ta puissance. Choisis ton équipement préféré.
Akt {0}|Acte {0}
Akt {0}: {1}|Acte {0} : {1}
Mere at finde|Plus à découvrir
Der er nu fremmede og hemmeligheder i {0}|Il y a maintenant des inconnus et des secrets dans {0}
De druknede|Les Noyés
Den lange nat|La Longue Nuit
Stemmen er tavs. Nu stiger havet, og noget derude leder efter den.|La Voix se tait. Maintenant la mer monte, et quelque chose là-bas la cherche.
Havet har lagt sig. Men i morges stod solen ikke op.|La mer s'est calmée. Mais ce matin, le soleil ne s'est pas levé.
De døde herude taler alle med den samme stemme.|Les morts d'ici parlent tous avec la même voix.
Munkene ringede med klokken her. Nu er den tavs, og abbeden lukker ingen ind.|Les moines sonnaient la cloche ici. Maintenant elle se tait, et l'abbé ne laisse entrer personne.
Noget har lagt æg under det gamle kapel.|Quelque chose a pondu des œufs sous la vieille chapelle.
Stemmen får folk til at gå i ring herude. Smedjen ligger på den anden side.|Ici, la Voix fait tourner les gens en rond. La forge est de l'autre côté.
En konge ligger begravet her. Han ligger bare ikke stille.|Un roi est enterré ici. Il ne tient juste pas en place.
Ingen historie og ingen bund. Gå, så langt du tør.|Pas d'histoire et pas de fond. Va aussi loin que tu l'oses.
Her løb smedjen over. Porten ned til Kharn er for enden af vejen.|C'est ici que la forge a débordé. La porte qui descend vers Kharn est au bout de la route.
Glasset husker alle, der går forbi. Også dig.|Le verre se souvient de tous ceux qui passent. De toi aussi.
Brok og Kharns gamle smedje. I bunden smeder Kharn en mund til Stemmen.|L'ancienne forge de Brok et Kharn. Tout au fond, Kharn forge une bouche pour la Voix.
Her ligger Stemmen. Den vil tale gennem den knebel, du bærer.|Ici gît la Voix. Elle veut parler à travers le battant que tu portes.
Havet stiger hver nat, og de druknede går i land.|La mer monte chaque nuit, et les noyés viennent à terre.
Skibet sank for længe siden. Kaptajnen har ikke opdaget det.|Le navire a coulé il y a longtemps. Le capitaine ne s'en est pas aperçu.
Byen lå på havets bund. Dronning Ysra har løftet den op for at lede efter Stemmen.|La cité était au fond de la mer. La reine Ysra l'a remontée pour chercher la Voix.
Her er nat hele døgnet. Det, der lytter, tager dem, der går alene.|Ici, il fait nuit tout le jour. Ce qui écoute prend ceux qui marchent seuls.
Flokken kommer herfra. Den største er stadig kun en unge.|La meute vient d'ici. Le plus grand n'est encore qu'un petit.
Øverst bor Lytteren. Den hører alt, hvad du siger.|Tout en haut habite Celui qui écoute. Il entend tout ce que tu dis.
Her synger fuglene stadig. Ingen har fortalt dem om Stemmen.|Ici, les oiseaux chantent encore. Personne ne leur a parlé de la Voix.
Under den ældste eg gror der noget, som ikke er et træ.|Sous le plus vieux chêne pousse quelque chose qui n'est pas un arbre.
Mosen giver aldrig noget tilbage. Men den husker det hele.|La tourbière ne rend jamais rien. Mais elle se souvient de tout.
Kroen sank en vinternat. Gæsterne sidder her endnu og venter på maden.|L'auberge a sombré une nuit d'hiver. Les clients sont encore assis là, à attendre le repas.
Sandet dækkede en by, et folk og en sol. Solen brænder stadig dernede.|Le sable a recouvert une ville, un peuple et un soleil. Le soleil brûle encore, en bas.
Trappen går ned, og varmen kommer nedefra.|L'escalier descend, et la chaleur vient d'en bas.
Alle døre er låst indefra. Ingen svarer, når du banker.|Toutes les portes sont fermées de l'intérieur. Personne ne répond quand tu frappes.
Borgmesteren holder stadig møde. Første punkt er dig.|Le bourgmestre tient toujours séance. Le premier point, c'est toi.
Stien er smal, og bjerget lytter. Træd varsomt.|Le sentier est étroit, et la montagne écoute. Marche doucement.
Hver krystal holder på en tone. Nogen er begyndt at slå dem i stykker.|Chaque cristal garde une note. Quelqu'un a commencé à les briser.
Det store sand|Le Grand Sable
Et hav uden vand.|Une mer sans eau.
Det begravede soltempel|Le Temple du Soleil enfoui
De svøbtes sal|La Salle des Enveloppés
Solens grav|Le Tombeau du Soleil
Sandsvøbt|Enveloppé des sables
Skarabæ|Scarabée
Solpræst|Prêtre du soleil
Sandgolem|Golem de sable
Solkongen Amrek|Amrek, le Roi-Soleil
Skorpionens hul|Le Trou du Scorpion
Den tørre brønd|Le Puits à sec
Karavanens sidste nat|La Dernière Nuit de la Caravane
I har glemt mit navn. Solen har ikke.|Vous avez oublié mon nom. Le soleil, non.
Hvem lukker nat ind i min grav?|Qui laisse entrer la nuit dans mon tombeau ?
Amrek lod sig begrave med solen, så ingen andre kunne få den.|Amrek s'est fait enterrer avec le soleil pour que personne d'autre ne l'ait.
Strålerne går i lige linjer. Stil dig mellem dem.|Les rayons vont en ligne droite. Place-toi entre eux.
Karavanen|La caravane
Min bror førte en karavane ind i sandet med tre vandsække og alt for godt humør. Find det, der er tilbage. Jeg vil helst vide det.|Mon frère a mené une caravane dans le sable avec trois outres d'eau et bien trop de bonne humeur. Trouve ce qu'il en reste. Je préfère savoir.
En vandsæk|Une outre d'eau
Find karavanens vandsække|Trouve les outres de la caravane
De var tomme. Så nåede de da at drikke. Tak.|Elles étaient vides. Alors ils ont au moins pu boire. Merci.
Solens guld|L'or du soleil
En konge dernede gik i graven med solen på hovedet. Det er ikke guld. Det er noget, der er varmere. Jeg vil se, om han kan undvære den.|En bas, un roi est allé au tombeau avec le soleil sur la tête. Ce n'est pas de l'or. C'est quelque chose de plus chaud. Je veux voir s'il peut s'en passer.
Gravens vogter|Gardien du tombeau
Se, den gløder stadig. Den må du have med i essen.|Regarde, ça rougeoie encore. Ça ira très bien dans la forge.
Et kryds på Det store sand|Une croix dans le Grand Sable
Sangskoven|Le Bois chantant
Et sted, ingen har nået at slå ihjel.|Un endroit que personne n'a encore eu le temps de tuer.
Løvkryb|Rampant des feuilles
Rodskytte|Archer-racine
Skovånd|Esprit des bois
Barktrold|Troll d'écorce
Under den syngende eg|Sous le Chêne chantant
Grævlingens stue|Le Salon du Blaireau
Den hule stamme|Le Tronc creux
Blomsterregn|Pluie de fleurs
Den ældste rod|La Plus Vieille Racine
Rodgangene|Les Galeries de Racines
Hjertet under egen|Le Cœur sous le Chêne
Rodkongen|Le Roi des Racines
I hugger, og jeg gror. Sådan har det altid været.|Vous coupez, et je pousse. Il en a toujours été ainsi.
Hvem træder på mine rødder?|Qui marche sur mes racines ?
Han var en eg, til nogen begravede en krone under ham.|C'était un chêne, jusqu'à ce qu'on enterre une couronne sous lui.
Rødderne kommer op dér, hvor du står. Bliv ved med at flytte dig.|Les racines sortent là où tu te tiens. Bouge sans cesse.
Tre urter|Trois herbes
Jeg troede, urterne var væk for altid. Men når de gror et sted endnu, vil jeg have dem i min gryde. Tre slags. Du kan kende dem på, at de er grønne.|Je croyais les herbes perdues pour toujours. Mais si elles poussent encore quelque part, je les veux dans ma marmite. Trois sortes. Tu les reconnaîtras : elles sont vertes.
En sjælden urt|Une herbe rare
Pluk tre sjældne urter|Cueille trois herbes rares
De dufter af før. Sæt dig lidt, så får du den første skål.|Elles sentent le temps d'avant. Assieds-toi un peu, tu auras le premier bol.
Den, der tier|Celui qui se tait
Hele skoven synger, undtagen ét sted. Dér går en trold, og hvor den går, holder fuglene op. Jeg kan ikke lide stilhed længere. Ikke den slags.|Tout le bois chante, sauf à un endroit. Un troll y rôde, et là où il passe, les oiseaux se taisent. Je n'aime plus le silence. Pas celui-là.
Den tavse trold|Le Troll muet
Hør. Nu synger de igen. Tak.|Écoute. Ils chantent de nouveau. Merci.
Et kryds på Sangskoven|Une croix dans le Bois chantant
Tågemosen|La Tourbière des Brumes
Den giver aldrig noget tilbage.|Elle ne rend jamais rien.
Mosefolk|Gens de la tourbe
Mudderklo|Griffe de boue
Lygtemand|Feu follet
Muddergolem|Golem de boue
Tørvegraverens hul|Le Trou du Tourbier
Den kolde kælder|La Cave froide
Under pilen|Sous le Saule
Mosetåge|Brume de tourbière
Den sunkne kro|L'Auberge engloutie
Kroen sank en vinternat. Gæsterne sidder her endnu.|L'auberge a sombré une nuit d'hiver. Les clients sont encore à table.
Skænkestuen|La Salle commune
Vinkælderen|La Cave à vin
Krofatter Muld|L'aubergiste Terreau
Sidste omgang! Døren er låst!|Dernière tournée ! La porte est fermée !
En gæst! Sæt dig. Vi lukker aldrig.|Un client ! Assieds-toi. Nous ne fermons jamais.
Han skænkede videre, da vandet nåede knæene. Og da det nåede loftet.|Il servait encore quand l'eau lui est montée aux genoux. Et quand elle a touché le plafond.
Når han råber sidste omgang, kaster han med alt. Hold dig i bevægelse.|Quand il annonce la dernière tournée, il jette tout. Ne t'arrête pas de bouger.
Tønderne fra kroen|Les tonneaux de l'auberge
Der lå en kro ude i mosen med det bedste øl i syv sogne. Kroen er sunket. Øl flyder. Find tre tønder, så spørger jeg ikke, hvor de har ligget.|Il y avait dans la tourbière une auberge avec la meilleure bière de sept paroisses. L'auberge a coulé. La bière flotte. Trouve trois tonneaux et je ne demanderai pas d'où ils sortent.
En tønde med segl|Un tonneau scellé
Find tre tønder fra kroen|Trouve trois tonneaux de l'auberge
Den smager af mose. Nej. Den smager af før. Skål.|Elle a un goût de tourbe. Non. Elle a un goût d'avant. Santé.
Lyset, der lokker|La lumière qui attire
Alle, der er gået vild i mosen, fulgte et lys. Det er det samme lys hver gang. Sluk det, så folk kan nøjes med at gå vild af sig selv.|Tous ceux qui se sont perdus dans la tourbière ont suivi une lumière. C'est chaque fois la même. Éteins-la, que les gens puissent se perdre tout seuls.
Det gamle lygteskær|La Vieille Lueur
Så er det mørkt derude. Det er bedre end den slags lys.|Alors il fait noir, là-bas. Ça vaut mieux que ce genre de lumière.
Et kryds på Tågemosen|Une croix dans la Tourbière des Brumes
Krystaltinderne|Les Pics de Cristal
Så højt oppe hører man sig selv.|Si haut, on s'entend soi-même.
Klippeulv|Loup des crêtes
Krystalkryb|Rampant de cristal
Tonepræst|Prêtre du son
Krystalgolem|Golem de cristal
Ørnens sprække|La Fissure de l'Aigle
Den blå åre|La Veine bleue
Minearbejdernes hvil|Le Repos des Mineurs
Krystalstøv|Poussière de cristal
Den syngende grotte|La Grotte chantante
Hver krystal holder på en tone.|Chaque cristal garde une note.
Drypstenshallen|La Salle des Stalactites
Den dybe tone|La Note grave
Stenklangen|Le Carillon de Pierre
Hør, hvor smukt I går i stykker.|Écoutez comme vous vous brisez joliment.
Én tone til. Den sidste.|Encore une note. La dernière.
Stille. Den er næsten ren.|Silence. Elle est presque pure.
Han slog krystallerne i stykker for at finde den ene tone, der kunne overdøve Stemmen.|Il a brisé les cristaux pour trouver la seule note capable de couvrir la Voix.
Han slår skiftevis tæt på sig og langt fra sig. Lyt efter takten.|Il frappe tantôt près, tantôt loin. Écoute le rythme.
Tre rene toner|Trois notes pures
Klokkerne i lejren lyder forkert efter alt det her. Der gror krystaller på tinderne, og hver af dem holder på en tone. Hent mig tre, der er rene. Du kan høre det. Alle kan høre det.|Les cloches du camp sonnent faux, après tout ça. Des cristaux poussent sur les pics, et chacun garde une note. Rapporte-m'en trois qui soient purs. Tu l'entendras. Tout le monde l'entend.
En ren krystal|Un cristal pur
Find tre rene krystaller|Trouve trois cristaux purs
Hør. Sådan lød morgenen, da jeg var barn.|Écoute. C'était le son du matin quand j'étais enfant.
Den hårdeste sten|La pierre la plus dure
Jeg har slået på alt, der kan slås på. Nu siger de, at der går en golem rundt deroppe af noget, ingen hammer bider på. Jeg vil have et stykke. Et stort.|J'ai frappé tout ce qui peut se frapper. Maintenant on dit qu'un golem rôde là-haut, fait de quelque chose qu'aucun marteau n'entame. J'en veux un morceau. Un gros.
Den ubrudte|L'Intact
Hammeren sprang. Endelig noget, der gider kæmpe imod.|Le marteau s'est fendu. Enfin quelque chose qui se défend.
Et kryds på Krystaltinderne|Une croix dans les Pics de Cristal
Ildpladsen|Le Foyer
Torvet|Le Marché
Smedjen|La Forge du camp
Våben og rustning|Armes et armure
Teltene|Les Tentes
Venner og hvile|Amis et repos
Mindelunden|Le Bosquet du Souvenir
Støtter og sejre|Statues et victoires
Øvepladsen|Le Terrain d'entraînement
Prøv dine evner|Essaie tes compétences
Et skår af klokken, han døde ved.|Un éclat de la cloche près de laquelle il est mort.
Hammeren er stadig varm.|Le marteau est encore chaud.
Stenen er tavs. Man lytter alligevel.|La pierre se tait. On écoute quand même.
Den mindste af klokkerne fra dens kæde.|La plus petite cloche de sa chaîne.
Den er skåret over. Den spirer.|Elle a été tranchée. Elle bourgeonne.
Et stykke af kronen. Det drypper ikke mere.|Un morceau de la couronne. Il ne goutte plus.
Lad ham ligge denne gang.|Laisse-le reposer, cette fois.
Skibet, som han huskede det.|Le navire, comme il s'en souvenait.
Havet lukkede sig om den.|La mer s'est refermée sur elle.
En mælketand.|Une dent de lait.
Tal frit.|Parle librement.
Solen står op uden ham nu.|Le soleil se lève sans lui, maintenant.
Fuglene synger over ham.|Les oiseaux chantent au-dessus de lui.
Der er lukket.|C'est fermé.
Mødet er hævet.|La séance est levée.
Bank på den. Den synger.|Tape dessus. Il chante.
Bager|Boulanger
Brødet er fra i går. Jeg er fra i forgårs.|Le pain est d'hier. Moi, d'avant-hier.
Tag et. Du ser tynd ud under alt det jern.|Prends-en un. Tu as l'air maigre sous toute cette ferraille.
Mel, salt og aske. Mest mel.|Farine, sel et cendre. Surtout farine.
Øver sig|S'entraîne
Hundrede slag om dagen. Jeg er nået til elleve.|Cent coups par jour. J'en suis à onze.
Dukken fører. Men kun lidt.|Le mannequin mène. Mais de peu.
Vil du prøve banen? Jeg skal nok kigge væk.|Tu veux essayer le terrain ? Je regarderai ailleurs.
Leger|Joue
Du kan ikke fange mig!|Tu ne m'attraperas pas !
Jeg er Klokkekolossen! Bom! Bom!|Je suis le Colosse à la Cloche ! Boum ! Boum !
Er det et rigtigt sværd?|C'est une vraie épée ?
Tove siger, at jeg må få en bue, når jeg er ti.|Tove dit que j'aurai un arc à dix ans.
Har du set en drage?|Tu as déjà vu un dragon ?
Hunden sover i min seng.|Le chien dort dans mon lit.
Falsk alarm!|Fausse alerte !
Hvem ringer?|Qui sonne ?
Er de her? Er de her nu?|Ils sont là ? Ils sont là, maintenant ?
Ti stille med den klokke!|Silence, cette cloche !
En tom bod|Un étal vide
Et tomt lager|Une réserve vide
Et tomt bord|Une table vide
Ingen er flyttet ind endnu|Personne ne s'est encore installé
Tørrede urter hænger der endnu. Hende, der kendte dem, kom aldrig frem til lejren.|Des herbes séchées pendent encore là. Celle qui les connaissait n'est jamais arrivée au camp.
Tre kroge til nøgler, og ingen nøgler. En gammel mand skulle have passet på det her.|Trois crochets pour des clés, et pas de clés. Un vieil homme aurait dû veiller sur tout ça.
Et halvt kort er ridset i bordet. Resten har kortmageren taget med sig ud i landet.|Une demi-carte est gravée dans la table. La cartographe a emporté le reste dans le pays.
En tom sokkel|Un socle vide
Den venter på nogen|Il attend quelqu'un
Slået af dig|Abattu par toi
Navnet er ikke hugget endnu.|Le nom n'est pas encore gravé.
Opslagstavlen|Le tableau d'affichage
Se dine opgaver|Voir tes quêtes
Portklokken|La cloche de la porte
Ring med den|La sonner
Ønskebrønden|Le puits aux souhaits
Kast guld i den|Jeter de l'or dedans
Se ud over Askedalen|Contempler la Vallée des Cendres
En løs sten|Une pierre descellée
Der er hult bag den|Ça sonne creux derrière
En glemt kiste|Un coffre oublié
Låget står på klem|Le couvercle est entrouvert
Klø ham bag øret|Le gratter derrière l'oreille
kan lide dig nu|t'aime bien, maintenant
logrer|remue la queue
Vaks|Rusty
Lad være|Laisser
Brønden hørte dig|Le puits a entendu ta voix
Hvad ønskede du dig? Jeg hørte det ikke helt.|Qu'est-ce que tu as souhaité ? Je n'ai pas bien entendu.
Bag stenen lå en seddel: "Til den, der bliver længere end jeg."|Derrière la pierre, il y avait un mot : « Pour celui qui restera plus longtemps que moi. »
Den kiste har jeg ledt efter i to år. Behold det, der var i.|Je cherche ce coffre depuis deux ans. Garde ce qu'il y avait dedans.
Askeklostret. Der er lys i et enkelt vindue. Nogen er flyttet ind igen.|L'Abbaye des Cendres. Il y a de la lumière à une seule fenêtre. Quelqu'un y est revenu.
Askeklostret. Tårnet er tomt, og alligevel lytter man efter klokken.|L'Abbaye des Cendres. La tour est vide, et pourtant on guette la cloche.
+{0} % held med fund i fem minutter|+{0} % de chance aux trouvailles pendant cinq minutes
Vindeby|Ventbourg
Alle døre er låst indefra.|Toutes les portes sont fermées de l'intérieur.
Bortløben byboer|Bourgeois égaré
Nattevægter|Veilleur de nuit
Sodkryb|Rampant de suie
Husånd|Esprit de maison
Klokkesvend|Apprenti sonneur
Bagerens kælder|La Cave du Boulanger
Den tomme smedje|La Forge vide
Under apoteket|Sous l'Apothicairerie
Vindeby rådhus|L'Hôtel de Ville de Ventbourg
Borgmesteren holder stadig møde.|Le bourgmestre tient toujours séance.
Arkivet|Les Archives
Mødesalen|La Salle du Conseil
Borgmester Tavs|Le bourgmestre Muet
Punkt to: Den fremmede er vedtaget væk.|Point deux : ta suppression est votée à l'unanimité.
Eventuelt! Er der nogen, der har noget til eventuelt?|Questions diverses ! Quelqu'un a-t-il une question diverse ?
Mødet er sat. Første punkt er dig.|La séance est ouverte. Le premier point, c'est toi.
Han lod byen stemme om, hvorvidt den skulle høre Stemmen. Der var ingen stemmer imod.|Il a fait voter la ville pour savoir s'il fallait écouter la Voix. Personne n'a voté contre.
Han følger dagsordenen. Når han banker i bordet, skal du ud til siden.|Il suit l'ordre du jour. Quand il frappe sur la table, écarte-toi.
Post til Vindeby|Du courrier pour Ventbourg
Jeg har båret breve til Vindeby i tyve år. De tre sidste nåede jeg ikke at hente. Kasserne står der sikkert endnu. Nogen skal læse dem, selv om det er for sent.|J'ai porté des lettres à Ventbourg pendant vingt ans. Les trois dernières, je n'ai pas eu le temps de les relever. Les boîtes y sont sûrement encore. Quelqu'un doit les lire, même si c'est trop tard.
En postkasse|Une boîte aux lettres
Tøm tre postkasser|Vide trois boîtes aux lettres
"Kom hjem, når du kan." Alle tre. Så læser jeg dem højt i aften.|« Rentre quand tu pourras. » Toutes les trois. Alors je les lirai à voix haute ce soir.
Den sidste vagt|La dernière veille
Vindeby havde en vægter, der råbte timerne. Han råber dem stadig. Men han går i ring, og hver gang han råber, forsvinder der et lys i et vindue. Lad ham få fri.|Ventbourg avait un veilleur qui criait les heures. Il les crie encore. Mais il tourne en rond, et chaque fois qu'il crie, une lumière s'éteint à une fenêtre. Donne-lui congé.
Vægteren, der aldrig fik fri|Le Veilleur sans Repos
Klokken er mange, og alt er vel. Sådan sagde han det, da jeg var dreng.|Il est tard, et tout va bien. C'est ce qu'il disait quand j'étais gamin.
Et kryds på Vindeby|Une croix à Ventbourg
Du er solskoldet. Midt om natten.|Tu as un coup de soleil. En pleine nuit.
Så solen er fri igen? Den må gerne vente til i morgen.|Le soleil est donc libre ? Il peut attendre demain.
Der er sand i din rygsæk. Og i min suppe.|Il y a du sable dans ton sac. Et dans ma soupe.
Fuglene kom forbi i morges. De sang noget nyt.|Les oiseaux sont passés ce matin. Ils chantaient quelque chose de nouveau.
Du har blade i håret. Lad dem sidde.|Tu as des feuilles dans les cheveux. Laisse-les.
En eg med krone på. Jeg har set dummere konger.|Un chêne couronné. J'ai vu des rois plus bêtes.
Du lugter af mose og gammelt øl.|Tu sens la tourbe et la vieille bière.
Så er regningen endelig betalt.|Alors l'addition est enfin payée.
Lukketid. Det var også på tide.|On ferme. Il était temps.
Det var det møde. Endelig.|Fini, cette réunion. Enfin.
Der er lys i et vindue i Vindeby. Et rigtigt et.|Il y a de la lumière à une fenêtre de Ventbourg. De la vraie.
Ingen stemte imod dig, vel?|Personne n'a voté contre toi, si ?
Det ringer for mine ører. Men det er en god tone.|J'ai les oreilles qui sonnent. Mais c'est une belle note.
Bjerget er holdt op med at lytte. Det synger bare.|La montagne n'écoute plus. Elle chante, c'est tout.
Han ledte efter én tone. Du gav ham den.|Il cherchait une seule note. Tu la lui as donnée.
Kom væk, når gulvet bliver rødt|Éloigne-toi quand le sol devient rouge
Nye evner|Nouvelles compétences
Hvert niveau giver et point til en evne|Chaque niveau donne un point pour une compétence
Ultimativ evne|Compétence ultime
Den fyldes, når du slår. Nu er den klar|Elle se charge quand tu frappes. Elle est prête
Smeden i lejren gør dit udstyr stærkere for guld|Au camp, le forgeron renforce ton équipement contre de l'or
Parade|Parade
Tryk lige før et slag, så vakler fjenden|Appuie juste avant un coup, et l'ennemi chancelle
Sæt dem i huller i dit udstyr. Her er den første|Sertis-les dans les châsses de ton équipement. Voici la première
Monsterbogen|Le bestiaire
Den husker alt, du fælder. Se under Opgaver|Il retient tout ce que tu abats. Regarde sous Quêtes
Ylva har fået noget sjældent hjem i lejren|Ylva a reçu quelque chose de rare au camp
To runer i det rigtige udstyr bliver til et ord. Spørg Brok|Deux runes dans le bon équipement forment un mot. Demande à Brok
Skikkelser|Formes
Fæld nok af en slags, så kan du blive til den. Se under Evner|Abats assez d'ennemis d'une espèce et tu pourras en prendre la forme. Regarde sous Compétences
Broks bog|Le livre de Brok
Han kan flytte kraften fra en legendarisk ting til en anden|Il peut transférer le pouvoir d'un objet légendaire à un autre
Brok kan nu lave udstyr til dig fra bunden|Brok peut maintenant te forger de l'équipement de toutes pièces
Tove har tre etager til dig, og de er nye hver dag|Tove a trois étages pour toi, et ils changent chaque jour
Essen er kold. Sluk et af de sorte lys derude, så tænder jeg den for dig.|La forge est froide. Éteins un des cierges noirs, dehors, et je la rallumerai pour toi.
Åbn alt nu|Tout débloquer maintenant
Alt er åbent|Tout est débloqué
Ramt af {0}|Touché par : {0}
et skud|un tir
noget på gulvet|quelque chose au sol
noget rødt på gulvet|quelque chose de rouge au sol
Du havde stadig 1 eliksir|Il te restait 1 potion
Du havde stadig {0} eliksirer|Il te restait {0} potions
Rul væk fra ringen|Roule hors du cercle
Brug din evne, når der er mange|Utilise ta compétence quand ils sont nombreux
Hør, hvad Edda vil dig|Écoute ce que veut Edda
Din evne slår hårdere end et slag. Den koster mana, det lilla|Ta compétence frappe plus fort qu'un coup. Elle coûte du mana, la barre violette
Gå ud af den røde ring. Bagefter er den åben|Sors du cercle rouge. Après, il est à découvert
Gå først ud af ringen og så ind til den igen|Sors d'abord du cercle, puis reviens au contact
Gå helt ind til den, og løb så ud|Va tout près, puis cours loin
Ringen vokser. Følg efter den indad|Le cercle grandit. Suis-le vers l'intérieur
Stil dig mellem de røde streger|Place-toi entre les lignes rouges
Gå om bag den, når den løfter armen|Passe derrière quand il lève le bras
Gå om bag den, når den krummer sig|Passe derrière quand il se ramasse
Gå helt ind til den. Inderst rammer den ikke|Va tout contre lui. Là, il ne peut pas te toucher
Løb væk fra den, til begge ringe er brugt|Fuis jusqu'à ce que les deux cercles soient passés
Gå til siden. Løber den ind i en mur, er den åben|Écarte-toi. S'il fonce dans un mur, il est à découvert
Gå til siden to gange. Den kommer igen|Écarte-toi deux fois. Il revient
Gå til siden, når stregen kommer|Écarte-toi quand la ligne apparaît
Gå ud af ringen. Dér lander den|Sors du cercle. C'est là qu'il retombe
Kuglerne følger dig. Rul forbi dem|Les orbes te suivent. Roule pour les dépasser
Bliv ved med at gå, så rammer det ikke|Continue de marcher et ça te ratera
Bliv ved med at gå, til det holder op|Continue de marcher jusqu'à ce que ça s'arrête
Stil dig mellem strålerne, og flyt dig så ét skridt|Place-toi entre les rayons, puis avance d'un pas
Stil dig mellem strålerne, og følg dem rundt|Place-toi entre les rayons et tourne avec eux
To af dem er billeder. De falder for ét slag|Deux d'entre eux sont des images. Un seul coup suffit
Løb ind i lyset. Kun dér er du i sikkerhed|Cours dans la lumière. Ce n'est que là que tu es à l'abri
Løb væk, til den holder op med at snurre|Fuis jusqu'à ce qu'il cesse de tournoyer
Han dukker op bag dig. Gå ud af ringen, og slå så|Il surgit derrière toi. Sors du cercle, puis frappe
Død munk|Moine mort
Hun lander, hvor du står. Gå ud af ringen, og bliv ved med at gå|Elle retombe où tu es. Sors du cercle et continue de marcher
Gå ud af ringen, og bliv væk, til frosten har bredt sig|Sors du cercle et reste à l'écart jusqu'à ce que le givre se soit étendu
Gå ud af ringen, og bliv ved med at gå. Rødderne følger efter|Sors du cercle et continue de marcher. Les racines te suivent
Krusene falder, hvor du står. Bliv ved med at gå|Les chopes tombent où tu es. Continue de marcher
Nyklækket unge|Petit à peine éclos
Halds vagt|Garde de Hald
Stamgæst|Habitué
Fæld dem, den kalder på, først|Abats d'abord ceux qu'il appelle
Ild og fælder gør ondt, så længe du står i dem|Le feu et les pièges font mal tant que tu es dedans
Gå til siden, når nogen sigter på dig|Écarte-toi quand quelqu'un te vise
Rødt på gulvet betyder flyt dig, før ringen er fuld|Du rouge au sol veut dire : bouge avant que le cercle soit plein
Lok dem til dig få ad gangen, så de ikke står om dig|Attire-les par petits groupes, pour ne pas te faire encercler
Et segl i {0} kan brydes nu|Un sceau peut maintenant être brisé ici : {0}
Kisten i {0} kan åbnes nu|Le coffre peut maintenant être ouvert : {0}
Et segl er brudt|Un sceau est brisé
Forseglet kiste|Coffre scellé
Seglet brydes, når du er niveau {0}|Le sceau se brisera au niveau {0}
Seglet brydes, når {0} er faldet|Le sceau se brisera à la chute de {0}
Du har råd til et bedre våben hos Brok|Tu peux t'offrir une meilleure arme chez Brok
{0} guld til et bedre våben|{0} or pour une meilleure arme
{0} på næste niveau|{0} au prochain niveau
Ny evne|Nouvelle compétence
{0} % til niveau {1}|{0} % vers le niveau {1}
1 drab til en ny skikkelse|Encore 1 ennemi pour une nouvelle forme
{0} drab til en ny skikkelse|Encore {0} ennemis pour une nouvelle forme
Dit udstyr og dit niveau beholder du.|Tu gardes ton équipement et ton niveau.
Prøver du igen, starter du lige uden for bossens rum.|Si tu réessaies, tu repars juste devant la salle du boss.
Knoglelejren|Le Camp d'Os
De døde har slået lejr og venter på nogen|Les morts ont dressé un camp et attendent quelqu'un
Hængetræet|L'Arbre aux Pendus
Én af dem hænger der ikke mere|L'un d'eux n'y pend plus
Klokkerens tårn|La Tour du Sonneur
Klokken er væk. Vogteren blev|La cloche a disparu. Le gardien est resté
Offerstenen|La Pierre aux Offrandes
Nogen ligger bundet og er stadig i live|Quelqu'un est attaché et vit encore
Der er en vej ned under stenene|Il y a un passage qui descend sous les pierres
Du har fundet alle stederne|Tu as trouvé tous les lieux
Lykkehjulet|La Roue de la Fortune
Skæve Sune|Sune le Tordu
Skæve Sune i lejren lader dig satse guld. Det er svært at vinde|Au camp, Sune le Tordu te laisse miser de l'or. Gagner est difficile
Hjulet er ikke smurt endnu. Kom igen, når du har noget at tabe.|La roue n'est pas encore graissée. Reviens quand tu auras quelque chose à perdre.
Én tur til. Det siger de alle sammen.|Encore un tour. Ils disent tous ça.
Hjulet er ærligt. Det er mere, end man kan sige om mig.|La roue est honnête. On ne peut pas en dire autant de moi.
Tomt. Hjulet er ærligt. Det er bare ikke venligt.|Rien. La roue est honnête. Elle n'est juste pas gentille.
Næsten. Det hedder også ingenting.|Presque. C'est un autre mot pour rien.
Tak for guldet. Det er i gode hænder.|Merci pour l'or. Il est en de bonnes mains.
Ingenting. Jeg har set det ske for bedre folk.|Rien. J'ai vu ça arriver à des gens mieux que toi.
Se dér. Det kunne jeg have brugt selv.|Regarde-moi ça. J'en aurais bien eu besoin.
Et held. Gå nu, mens du er foran.|Un coup de chance. Pars tant que tu gagnes.
Hjulet kan lide dig. Jeg er mere i tvivl.|La roue t'aime bien. Moi, j'hésite.
Den store. Jeg har ikke set den falde i årevis. Tag den, før jeg fortryder.|Le gros lot. Je ne l'ai pas vu tomber depuis des années. Prends-le avant que je regrette.
Hjulet drejer|La roue tourne
Hvert felt har samme chance. De mørke felter er tomme.|Chaque case a la même chance. Les cases sombres sont vides.
Stop hjulet|Arrêter la roue
Drej for {0} guld|Tourner pour {0} or
Den store præmie|Le gros lot
Du vandt|Tu as gagné
Du fik indsatsen igen|Tu récupères ta mise
Indsats|Mise
Lille|Petite
Stor|Grosse
Ting fra et sæt|Objet d'ensemble
Legendarisk ting|Objet légendaire
Sjælden ting|Objet rare
Magisk ting|Objet magique
Ingenting|Rien
Rune|Rune
Den tabte last|La Cargaison perdue
Kuskene løb. Kasserne blev|Les cochers ont fui. Les caisses sont restées
Den stille grav|La Tombe silencieuse
Her er der ingen, der følger efter dig|Ici, personne ne te suit
Tag til {0}|Aller à : {0}
1 opgave er lagt til side, til der er plads|1 quête mise de côté en attendant une place
{0} opgaver er lagt til side, til der er plads|{0} quêtes mises de côté en attendant une place
Tilbage på listen|De retour sur la liste
Opgaven er klaret|Quête accomplie
vejen til {0}|le chemin vers {0}
{0} flytter ind i lejren|{0} s'installe au camp
Et sendebud|Un messager
Hør budskabet|Écouter le message
Et lig med en seddel|Un cadavre avec un mot
Seddel fra {0}|Mot de {0}
Bud fra {0}|Message de {0}
Hjælp mig først! De er her stadig!|Aide-moi d'abord ! Ils sont encore là !
Jeg finder selv hjem herfra.|D'ici, je rentrerai par mes propres moyens.
{0} er varm og tungere, end den ser ud. Hvad gør du med den?|{0} : chaud, et plus lourd qu'il n'y paraît. Qu'en feras-tu ?
Du følger den nu|Tu suis cette quête, maintenant
Følg|Suivre
Læg til side|Mettre de côté
Tag frem|Reprendre
Byt ind|Échanger
{0} af {1} aktive|{0} sur {1} en cours
Der er fuldt. Historien tæller med som én af de tre. Når en af dem er klaret, dukker den næste op ude i verden.|La liste est pleine. L'histoire compte pour l'une des trois. Quand l'une est accomplie, la suivante apparaît dans le monde.
Der er fuldt. Når en af dem er klaret, dukker den næste op ude i verden.|La liste est pleine. Quand l'une est accomplie, la suivante apparaît dans le monde.
De husker, hvor langt du er nået. Bytter du en ind, bliver {0} lagt til side.|Elles gardent ta progression. Si tu en reprends une, celle-ci sera mise de côté : {0}.
Lagt til side|Mise de côté
De husker, hvor langt du er nået.|Elles gardent ta progression.
Du har ingen opgaver lige nu. Folk i lejren har brug for hjælp, når de tre lys er slukket.|Tu n'as aucune quête pour l'instant. Des gens du camp auront besoin d'aide quand les trois cierges seront éteints.
Vips|Vips
Sværhed|Difficulté
Lærke|Lærke
Du har ingen opgaver lige nu. Folk med et udråbstegn i lejren har brug for hjælp, og ude i verden dukker der nye op.|Tu n'as aucune quête pour l'instant. Au camp, les gens marqués d'un point d'exclamation ont besoin d'aide, et de nouvelles quêtes apparaissent dans le monde.
Befri {0}|Libère {0}
Urtekonen|L'herboriste
Sigrid gik ud efter urter og kom ikke hjem. De døde på Gravmarken har taget hende. Vi kunne bruge hende her i lejren.|Sigrid est partie cueillir des herbes et n'est pas rentrée. Les morts des Champs des Tombes l'ont prise. Elle nous serait utile, ici, au camp.
Så er der endelig nogen, der kan koge andet end vand.|Enfin quelqu'un qui sait faire bouillir autre chose que de l'eau.
Manden med nøglerne|L'homme aux clés
Gamle Ib har passet på alles kister i fyrre år. Nu sidder han fast i Den døde skov. Hent ham, før han giver nøglerne fra sig.|Le vieil Ib a gardé les coffres de tout le monde pendant quarante ans. Le voilà coincé dans la Forêt morte. Va le chercher avant qu'il donne les clés.
Han talte nøglerne to gange. De var der alle.|Il a compté les clés deux fois. Elles y étaient toutes.
Kortmageren|La cartographe
Vigga tegner kort over Slaggemarken. Jeg har ikke fået et i tre uger. Det ligner hende ikke. Find hende.|Vigga dessine des cartes des Champs de Scories. Je n'en ai pas reçu depuis trois semaines. Ça ne lui ressemble pas. Trouve-la.
Hun er allerede i gang med et nyt.|Elle en a déjà commencé une nouvelle.
Fire mod én|Quatre contre un
Kåre skylder mig en jagt. Han gik ind på Vandfaldsbroen og kom ikke ud. Få ham med hjem.|Kåre me doit une chasse. Il s'est engagé sur le Pont des Cascades et n'en est pas ressorti. Ramène-le.
Han siger, at han havde styr på det. Det havde han ikke.|Il dit qu'il maîtrisait la situation. C'est faux.
Stenhuggeren|Le tailleur de pierre
Odd huggede vores helgener. Nu holder de ham i Klagegangen og vil have et andet ansigt. Få ham ud.|Odd a sculpté nos saints. Maintenant ils le retiennent dans la Galerie des Lamentations et veulent un autre visage. Sors-le de là.
Han ser på stenene igen. Det er et godt tegn.|Il regarde de nouveau les pierres. C'est bon signe.
Liv synger, så man glemmer mørket. Hun sidder på Slaggebroerne og tier, fordi Stemmen beder hende synge. Hent hende hjem.|Liv chante à faire oublier l'obscurité. Elle est sur les Ponts de Scories et se tait, car la Voix lui demande de chanter. Ramène-la.
Hør. Hun synger. Det er længe siden, her lød sådan.|Écoute. Elle chante. Ça faisait longtemps qu'on n'avait pas entendu ça ici.
Kulsviernes lejr|Le Camp des Charbonniers
Milerne ryger endnu. Folkene gør ikke|Les meules fument encore. Les gens, non
Kongeegen|Le Chêne-Roi
Den døde sidst. Noget bor i den|Il est mort en dernier. Quelque chose y habite
Skovridertårnet|La Tour du Forestier
Han så det komme. Det hjalp ikke|Il l'a vu venir. Ça n'a rien changé
Ulvegraven|La Fosse aux Loups
Nogen faldt i. Nogen råber|Quelqu'un est tombé dedans. Quelqu'un crie
Rodgabet|La Gueule des Racines
Rødderne har åbnet en vej ned|Les racines ont ouvert un passage vers le bas
Den væltede brændevogn|Le Chariot de Bois renversé
Brænde til en vinter, der ikke hørte op|Du bois pour un hiver qui n'a jamais fini
Svamperingen|Le Cercle de Champignons
Træd ind. Her er der stille|Entre. Ici, c'est calme
Minefolkenes lejr|Le Camp des Mineurs
De graver stadig. De har bare glemt hvorfor|Ils creusent encore. Ils ont juste oublié pourquoi
Den kolde ovn|Le Fourneau froid
Ilden gik ud. Fyrbøderen blev stående|Le feu s'est éteint. Le chauffeur est resté
Skorstenen|La Cheminée
Den ses fra hele marken. Det ved de godt|On la voit de partout. Ils le savent
Lænkepladsen|La Cour aux Chaînes
Én af lænkerne rasler endnu|L'une des chaînes cliquette encore
Den glemte skakt|Le Puits de Mine oublié
Stigen er væk. Vejen er der endnu|L'échelle a disparu. Le passage est toujours là
Malmvognen|Le Wagonnet de Minerai
Ingen kom efter den sidste last|Personne n'est venu chercher le dernier chargement
Smedens hvil|Le Repos du Forgeron
En ambolt og lidt skygge|Une enclume et un peu d'ombre
Strandrøvernes lejr|Le Camp des Naufrageurs
De tændte falske blus. Nu venter de på dig|Ils allumaient de faux feux. Maintenant ils t'attendent
Skibsribbene|La Carcasse du Navire
Et skib døde her. Noget andet flyttede ind|Un navire est mort ici. Autre chose s'y est installé
Skibsvraget|L'Épave
Lasten nåede aldrig i land. Mandskabet gjorde|La cargaison n'a jamais touché terre. L'équipage, si
Fyrpasserens tårn|La Tour du Gardien de Phare
Lyset gik ud. Vagten gjorde ikke|La lumière s'est éteinte. La garde, non
Tidevandspælen|Le Poteau des Marées
Bundet til lavvande. Vandet stiger|Attaché à marée basse. L'eau monte
Smuglerkløften|La Faille des Contrebandiers
Tovet hænger der endnu|La corde y pend toujours
Den strandede båd|La Barque échouée
Lasten er tør. Næsten|La cargaison est sèche. Presque
Muslingehaven|Le Jardin aux Moules
Havet kommer herop for at hvile|La mer monte ici pour se reposer
Pelsjægernes lejr|Le Camp des Trappeurs
Bålet brænder. Ingen fryser mere|Le feu brûle. Plus personne n'a froid
Frostkongens sæde|Le Siège du Roi du Givre
Han satte sig for at hvile. Så kom sneen|Il s'est assis pour se reposer. Puis la neige est venue
Stjernekiggerens tårn|La Tour de l'Astronome
Kikkerten peger stadig opad|La lunette pointe toujours vers le ciel
Isgrebet|L'Étreinte de Glace
Frosset fast, men ikke færdig|Pris dans la glace, mais pas fini
Den blå sprække|La Crevasse bleue
Vinden kommer nedefra|Le vent vient d'en bas
Den tabte slæde|Le Traîneau perdu
Hundene løb hjem. Slæden blev|Les chiens sont rentrés. Le traîneau est resté
De varme sten|Les Pierres chaudes
Her smelter sneen. Ingen ved hvorfor|Ici, la neige fond. Personne ne sait pourquoi
Til forsiden|Vers l'accueil
Mine helte|Mes héros
Indstillinger|Réglages
Giv navn|Donner un nom
Skift navn|Changer de nom
Slet|Supprimer
Slet helt? Tryk igen|Supprimer pour de bon ? Touche encore
Fortryd sletningen|Annuler la suppression
Helten er slettet|Le héros est supprimé
Helten kunne ikke slettes|Le héros n'a pas pu être supprimé
Der er plads til otte helte. Slet en for at lave en ny.|Il y a de la place pour huit héros. Supprimes-en un pour en créer un nouveau.
Historien er klaret|L'histoire est terminée
Navn|Nom
Skriv navn|Écris un nom
Heltens navn|Nom du héros
Hvad hedder din helt?|Comment s'appelle ton héros ?
Foreslå et navn|Proposer un nom
Gem navn|Enregistrer le nom
Forrige klasse|Classe précédente
Næste klasse|Classe suivante
Der er du jo, {0}.|Te voilà, {0}.
Godt at se dig, {0}.|Ça fait plaisir de te voir, {0}.
{0}! Kom og varm dig.|{0} ! Viens te réchauffer.
Pas på dig selv, {0}.|Prends soin de toi, {0}.
Se, det er {0}.|Regardez, c'est {0}.
Vi talte lige om dig, {0}.|On parlait justement de toi, {0}.
{0}. Vis mig klingen.|{0}. Montre-moi la lame.
{0}! Min bedste kunde. Sig det ikke til de andre.|{0} ! Ma meilleure clientèle. Ne le dis pas aux autres.
Jeg kendte dine skridt, {0}.|J'ai reconnu tes pas, {0}.
Jeg bad for dig, {0}.|J'ai prié pour toi, {0}.
Du går for højt, {0}.|Tu marches trop fort, {0}.
Dér går {0}, der gik hele vejen ned.|Voilà {0}, qui est allé jusqu'au fond.
Min datter leger, at hun er {0}.|Ma fille joue à être {0}.
Et bål i ruinerne|Un feu dans les ruines
Lejren rejser sig|Le camp se relève
Muren står igen, og Øvepladsen er åben|Le mur est debout, et le Terrain d'entraînement est ouvert
Lejren bliver en landsby|Le camp devient un village
Broen til Den gamle by er repareret|Le pont vers la Vieille Ville est réparé
Landsbyen får en port|Le village a sa porte
Vejen til Den øvre by er åben|Le chemin de la Haute Ville est ouvert
Landsbyen bliver til en by|Le village devient une ville
Nye huse bag muren, og lys i alle vinduer|De nouvelles maisons derrière le mur, et de la lumière à toutes les fenêtres
Askeporten står igen|Porte-Cendre est debout
Byen er hel. Statuen på pladsen ligner nogen|La ville est entière. La statue de la place ressemble à quelqu'un
Broen er faldet i dybet. Når Abbed Morvar er væk, tør vi hente tømmer til en ny.|Le pont est tombé dans l'Abîme. Quand l'abbé Morvar ne sera plus là, nous oserons aller chercher du bois pour un nouveau.
Derovre ligger Mindelunden. Vi bygger broen, når der er en sejr at mindes.|Là-bas, c'est le Bosquet du Souvenir. Nous bâtirons le pont quand il y aura une victoire à honorer.
Den gamle by. Halvdelen af broen ligger i dybet. Så længe Kharn lever, går ingen derover.|La Vieille Ville. La moitié du pont est au fond de l'Abîme. Tant que Kharn vit, personne n'y va.
Låst indefra. Edda siger, at den åbner sig, når Stemmen tier.|Fermé de l'intérieur. Edda dit que ça s'ouvrira quand la Voix se taira.
Den gamle by|La Vieille Ville
Folk fra landene|Les gens des contrées
Den øvre by|La Haute Ville
Hvor man kan se langt|D'où l'on voit loin
Broen er væk|Le pont a disparu
Lukket endnu|Encore fermé
Kroen|L'Auberge
Tårnet|La Tour
Færdig|Terminé
Trin {0} af 3|Étape {0} sur 3
{0}, trin {1} af 3|{0}, étape {1} sur 3
{0} trin {1}: {2} guld og {3} jernstøv|{0} étape {1} : {2} or et {3} poussière de fer
{0} trin {1}: {2} guld|{0} étape {1} : {2} or
{0}: færdig|{0} : terminé
{0}: når Stemmen er faldet|{0} : quand la Voix sera tombée
{0}: når Abbed Morvar er faldet|{0} : quand l'abbé Morvar sera tombé
Byg for {0} guld og {1} jernstøv|Bâtir pour {0} or et {1} poussière de fer
Byg for {0} guld|Bâtir pour {0} or
Alt hos Brok koster 10 % mindre.|Tout coûte 10 % de moins chez Brok.
Alt hos Brok koster 20 % mindre, og nyt udstyr fra ham er +1 fra starten.|Tout coûte 20 % de moins chez Brok, et ses nouvelles pièces commencent à +1.
Alt hos Brok koster 30 % mindre, nyt udstyr er +2, og han kan forstærke én gang mere.|Tout coûte 30 % de moins chez Brok, les nouvelles pièces commencent à +2, et il peut renforcer une fois de plus.
Ylva har to varer mere.|Ylva a deux marchandises de plus.
Ylva har fire varer mere, og én af dem hører altid til et sæt.|Ylva a quatre marchandises de plus, et l'une d'elles fait toujours partie d'un ensemble.
Alt hos Ylva koster 15 % mindre.|Tout coûte 15 % de moins chez Ylva.
Du går mæt ud ad porten: 6 % mere liv i 10 minutter.|Tu sors le ventre plein : 6 % de vie en plus pendant 10 minutes.
Du går mæt ud ad porten: 9 % mere liv i 15 minutter.|Tu sors le ventre plein : 9 % de vie en plus pendant 15 minutes.
Du går mæt ud ad porten: 12 % mere liv i 20 minutter.|Tu sors le ventre plein : 12 % de vie en plus pendant 20 minutes.
Når du går ud, står den nærmeste kiste på dit kort.|Quand tu sors, le coffre le plus proche est sur ta carte.
Når du går ud, står de to nærmeste kister på dit kort.|Quand tu sors, les deux coffres les plus proches sont sur ta carte.
Når du går ud, står de tre nærmeste kister på dit kort.|Quand tu sors, les trois coffres les plus proches sont sur ta carte.
Bygmester|Bâtisseuse
Bygmesteren|La bâtisseuse
Grethe, bygmester|Grethe, bâtisseuse
Grethe i lejren kan bygge smedjen, torvet og kroen større for guld|Au camp, Grethe peut agrandir la forge, le marché et l'auberge contre de l'or
Kom igen, når du har prøvet lidt mere. Så taler vi om tømmer.|Reviens quand tu auras un peu plus d'expérience. On parlera charpente.
Jeg har ikke mere at bygge. Det har jeg aldrig sagt før.|Je n'ai plus rien à bâtir. Je n'avais jamais dit ça.
Du bestemmer, hvad der kommer først. Jeg bestemmer, om det er i vater.|Tu décides de l'ordre. Moi, je décide si c'est d'aplomb.
Den er færdig. Klap den på muren, når du går forbi.|C'est fini. Donne une petite tape au mur en passant.
Mere kan jeg ikke bygge, så længe Stemmen hvisker i stenene.|Je ne peux rien bâtir de plus tant que la Voix chuchote dans les pierres.
Ikke før Abbed Morvar er væk. Jeg bygger ikke noget, han kan brænde af.|Pas avant que l'abbé Morvar ait disparu. Je ne bâtis rien qu'il puisse brûler.
Den mur holder. Den næste holder længere.|Ce mur tient. Le prochain tiendra plus longtemps.
Giv mig tømmer, så giver jeg dig et tag.|Donne-moi du bois, je te donnerai un toit.
Rør ikke ved snoren. Den er lige.|Ne touche pas au cordeau. Il est droit.
Graver fra Gravmarken|Fossoyeur des Champs des Tombes
Klokkekolossen gik hen over min have i elleve år. Her. Den lå i dens fodspor.|Le Colosse à la Cloche a traversé mon jardin pendant onze ans. Tiens. C'était dans son empreinte.
Jeg har gravet for alle andre. Nu graver jeg en kælder.|J'ai creusé pour tous les autres. Maintenant je creuse une cave.
Der er stille i Gravmarken. Rigtig stille.|C'est calme dans les Champs des Tombes. Vraiment calme.
God jord, det her. Lidt aske, men god.|Bonne terre, ici. Un peu de cendre, mais bonne.
Skovkone fra Den døde skov|Femme des bois de la Forêt morte
Skoven slap os, da roden døde. Den lagde den her i min hånd.|La forêt nous a lâchés quand la racine est morte. Elle m'a mis ceci dans la main.
Jeg har plantet noget bag støtterne. Sig det ikke til Odd.|J'ai planté quelque chose derrière les statues. Ne le dis pas à Odd.
Træerne derude har fået blade. Tre, sidst jeg talte.|Les arbres, là-bas, ont des feuilles. Trois, la dernière fois que j'ai compté.
Lyt. Fugle.|Écoute. Des oiseaux.
Kulsvier fra Slaggemarken|Charbonnier des Champs de Scories
Slaggekongen er kold nu. Vi skrabede ham af. Det er godt jern.|Le Roi de Scories est froid, maintenant. Nous l'avons gratté. C'est du bon fer.
Broks kul er for vådt. Jeg har sagt det til ham.|Le charbon de Brok est trop humide. Je le lui ai dit.
Mine hænder bliver aldrig rene. Det er fint nok.|Mes mains ne sont jamais propres. Ça me va.
Røgen herfra er hvid. Det er god røg.|La fumée d'ici est blanche. C'est de la bonne fumée.
Krydderihandler fra Det store sand|Marchand d'épices du Grand Sable
Amrek tog told af hvert et frø. Her er din del af det, han ikke fik.|Amrek taxait la moindre graine. Voici ta part de ce qu'il n'a pas eu.
Smag. Nej, kun lidt. Nu skal du have vand.|Goûte. Non, juste un peu. Maintenant, il te faut de l'eau.
I skal have noget i den gryde. Alt andet end det, Gerda kommer i.|Il faut mettre quelque chose dans cette marmite. Tout sauf ce qu'y met Gerda.
Her er koldt. Men her er ingen konger.|Il fait froid, ici. Mais il n'y a pas de rois.
Fuglefanger fra Sangskoven|Oiseleur du Bois chantant
Rodkongen havde stjålet sangen. De bar det her med hjem i næbbet.|Le Roi des Racines avait volé le chant. Ils ont rapporté ceci dans leur bec.
Jeg fanger dem ikke mere. Jeg fodrer dem.|Je ne les attrape plus. Je les nourris.
Den lille grå dér. Den synger falsk, men den synger.|Le petit gris, là. Il chante faux, mais il chante.
Vips har lovet at lade rederne være.|Vips a promis de laisser les nids tranquilles.
Ølbrygger fra Tågemosen|Brasseur de la Tourbière des Brumes
Muld blandede mosevand i øllet. I tyve år. Drik det her i stedet.|Terreau coupait la bière à l'eau de tourbe. Pendant vingt ans. Bois plutôt ça.
Det skal stå en uge. Kom igen om en uge.|Ça doit reposer une semaine. Reviens dans une semaine.
Ingen frøer i den her. Det lover jeg.|Pas de grenouilles dans celle-ci. Promis.
En kro uden mand bag disken er bare et rum.|Une auberge sans personne derrière le comptoir n'est qu'une pièce.
Fisker fra Den druknede kyst|Pêcheur de la Côte noyée
Agnete|Agnete
Dækket på Agnete|Le pont de l'Agnete
Kaptajn Villemand|Capitaine Villemand
Gå om bord på Agnete|Monter à bord de l'Agnete
En klokke ringer ude i tågen|Une cloche sonne au loin dans la brume
Noget kommer ind mod kysten|Quelque chose approche de la côte
Spøgelsesskibet har lagt til|Le vaisseau fantôme a accosté
Nå om bord, før klokken ringer igen|Monte à bord avant que la cloche ne sonne encore
Skibet sejler snart|Le navire part bientôt
Agnete er sejlet|L'Agnete est partie
Hun kommer igen en anden nat|Elle reviendra une autre nuit
Er det dig, Agnete?|Est-ce toi, Agnete ?
Klokken kalder mandskabet op|La cloche appelle l'équipage
Agnete er fri i nat|L'Agnete est libre cette nuit
Du har fået fodsporet Morild. Tag det på under Karakter|Tu as obtenu les traces Mer de feu. Choisis-les sous Personnage
Gå i land|Descendre à terre
Gå i land gennem lyset|Regagne la terre par la lumière
Han er faldet. Gå i land gennem lyset|Il est tombé. Regagne la terre par la lumière
Find ham agter på skibet|Trouve-le à la poupe
Morild|Mer de feu
Gå om bord på skibet, der kommer i tågen|Monte à bord du navire qui vient dans la brume
Rorik sejlede hen over mit net hver nat. Han smed det her over bord.|Rorik passait sur mon filet chaque nuit. Il a jeté ça par-dessus bord.
Der er ikke meget at fiske her. Men man vænner sig til det.|Il n'y a pas grand-chose à pêcher ici. Mais on s'y fait.
Jeg binder net. Børnene bruger dem som gynge.|Je noue des filets. Les enfants s'en servent de balançoire.
Vinden er i vest. Det er den altid.|Le vent est à l'ouest. Comme toujours.
Skriver fra Vindeby|Scribe de Ventbourg
Borgmesterens regnskab gik ikke op. Det her er dit. Skriv under her. Nej, vent, det behøver du ikke.|Les comptes du bourgmestre n'étaient pas justes. Ceci est à toi. Signe ici. Non, attends, pas la peine.
Jeg skriver alles navne ned. Så glemmer vi ingen igen.|J'écris le nom de tout le monde. Comme ça, nous n'oublierons plus personne.
Vindeby har holdt sit første møde uden Tavs. Det varede ti minutter.|Ventbourg a tenu sa première réunion sans Muet. Elle a duré dix minutes.
Du står på side ét, to og fire.|Tu es aux pages un, deux et quatre.
Dykker fra Den sunkne by|Plongeur de la Cité engloutie
Da Ysra faldt, kunne vi se bunden. Den her lå foran tronen.|Quand Ysra est tombée, nous avons vu le fond. Ceci était devant le trône.
Jeg holder stadig vejret, når jeg sover.|Je retiens encore mon souffle en dormant.
Der er gader dernede. Jeg kunne vise dig vej.|Il y a des rues, en bas. Je pourrais te montrer le chemin.
Tørre sko. Jeg havde glemt, hvordan det føles.|Des chaussures sèches. J'avais oublié ce que ça fait.
Stensliber fra Krystaltinderne|Lapidaire des Pics de Cristal
Stenklangen sprang i tusind stykker. Jeg har slebet det største.|Le Carillon de Pierre a éclaté en mille morceaux. J'ai taillé le plus gros.
Slå let på den. Hører du? Et a.|Tape doucement dessus. Tu entends ? Un la.
En god sten vil gerne ses. En dårlig vil gerne sælges.|Une bonne pierre veut être vue. Une mauvaise veut être vendue.
Luften er tyk hernede. Som suppe.|L'air est épais, en bas. Comme de la soupe.
Slædefører fra Hvidvidden|Meneur de traîneau de la Blanche Étendue
Fenrisungen tog mine hunde. Du tog den. Så er du også min flok.|Le Petit de Fenris a pris mes chiens. Tu l'as eu. Alors tu fais partie de ma meute aussi.
Vaks er en god hund. For varm, men god.|Rusty est un bon chien. Trop chaud, mais bon.
Kalder I det her kulde?|Vous appelez ça du froid ?
Jeg har hængt slæden op. Det er første gang.|J'ai accroché le traîneau. C'est la première fois.
Stjernekigger fra Stjernetårnet|Astronome de la Tour des Étoiles
Lytteren samlede på alt, der var værd at høre om. Det her er værd at eje.|Celui qui écoute collectionnait tout ce qui valait d'être entendu. Ceci vaut d'être possédé.
Der er en ny stjerne over porten. Jeg har ikke givet den navn endnu.|Il y a une nouvelle étoile au-dessus de la porte. Je ne l'ai pas encore nommée.
Man kan tænke højt heroppe nu.|On peut penser tout haut, ici, maintenant.
Kikkerten er din, når du vil. Tør linsen af bagefter.|La lunette est à toi quand tu veux. Essuie la lentille après.
Hvor har du fundet den? Nej, sig det ikke.|Où as-tu trouvé ça ? Non, ne dis rien.
Den dér ting lyser. Er det meningen, at den lyser?|Ce truc brille. C'est normal qu'il brille ?
Min mor fortalte om sådan en. Jeg troede, hun løj.|Ma mère m'en a parlé. Je croyais qu'elle mentait.
Hører du? Hammerslag. Det er en god lyd.|Tu entends ? Des coups de marteau. C'est un bon bruit.
Det ligner næsten en by. Næsten.|On dirait presque une ville. Presque.
Grethe har smilet. Én gang. Jeg så det.|Grethe a souri. Une fois. Je l'ai vue.
Du kom ud af en revne. Folk plejer kun at gå ind i dem.|Tu sors d'une faille. D'habitude, les gens ne font qu'y entrer.
Der er noget lilla på din støvle. Rør det ikke.|Il y a quelque chose de violet sur ta botte. N'y touche pas.
I går var her et bål. Se nu.|Hier, il y avait un feu de camp. Regarde maintenant.
Jeg har fået en dør. Jeg har lukket den tolv gange i dag.|J'ai une porte, maintenant. Je l'ai fermée douze fois aujourd'hui.
Flere kommer hver dag. De spørger alle efter dig.|Il en arrive tous les jours. Ils demandent tous après toi.
Solen stod op i sandet i dag. Helt af sig selv.|Le soleil s'est levé sur le sable, aujourd'hui. Tout seul.
Amrek? Ham med solen? Du er altså ikke bange for noget.|Amrek ? Celui au soleil ? Tu n'as vraiment peur de rien.
Der synges i skoven igen. Falsk, men højt.|On chante de nouveau dans la forêt. Faux, mais fort.
En konge af rødder. Hvad er det næste, en dronning af sten?|Un roi de racines. Et après, une reine de pierre ?
Så er der lukket på Den sunkne kro. Det var på tide.|L'Auberge engloutie est donc fermée. Il était temps.
Du drak vel ikke noget dernede?|Tu n'as rien bu, en bas, au moins ?
Vindeby har åbnet skodderne. Alle på én gang.|Ventbourg a ouvert ses volets. Tous en même temps.
En borgmester? Ja, ja. Nogen skulle jo gøre det.|Un bourgmestre ? Bon, bon. Il fallait bien que quelqu'un le fasse.
Vi kunne høre tinderne synge helt herned i nat.|Cette nuit, on entendait les pics chanter jusqu'ici.
Du har krystal i skægget. Eller i håret. Overalt.|Tu as du cristal dans la barbe. Ou dans les cheveux. Partout.
Det gamle alter|Le vieil autel
En velsignelse venter|Une bénédiction attend
Stenen er kold|La pierre est froide
Stenen er kold. Den varmes op igen, mens du er ude.|La pierre est froide. Elle se réchauffera pendant que tu seras dehors.
Navnene er slidt væk, men stenen er varm. Du kan bede om én ting.|Les noms sont effacés, mais la pierre est chaude. Tu peux demander une chose.
Rigdom|Richesse
Styrke: 8 % mere skade i 15 minutter|Force : 8 % de dégâts en plus pendant 15 minutes
Liv: 8 % mere liv i 15 minutter|Vie : 8 % de vie en plus pendant 15 minutes
Rigdom: 15 % mere guld og fund i 15 minutter|Richesse : 15 % d'or et de trouvailles en plus pendant 15 minutes
8 % mere skade i 15 minutter|8 % de dégâts en plus pendant 15 minutes
8 % mere liv i 15 minutter|8 % de vie en plus pendant 15 minutes
15 % mere guld og fund i 15 minutter|15 % d'or et de trouvailles en plus pendant 15 minutes
Stjernekikkerten|La lunette astronomique
Se efter noget sjældent|Chercher quelque chose de rare
Skyerne er i vejen|Des nuages gênent la vue
Skyerne er i vejen. Prøv igen, når du har været ude.|Des nuages gênent la vue. Réessaie après être sorti.
Et kryds, ridset i en klippe langt ude. Du tegner det af.|Une croix, gravée sur un rocher au loin. Tu la recopies.
Du har allerede nok at lede efter.|Tu as déjà bien assez à chercher.
Vogterens kiste|Le coffre du gardien
Den har ventet på dig|Il t'attendait
I låget er der ridset et tal for hver vinter. Der er plads til én til.|Un chiffre par hiver est gravé dans le couvercle. Il reste de la place pour un de plus.
Statuen|La statue
Læg hånden på den|Poser la main dessus
5 % mere skade|5 % de dégâts en plus
5 % hurtigere løb|course 5 % plus rapide
5 % mindre skade taget|5 % de dégâts subis en moins
I 2 minutter, fra du går ud af lejren|Pendant 2 minutes, à partir de ta sortie du camp
Styrke fra statuen|Force de la statue
5 % mere skade i 2 minutter|5 % de dégâts en plus pendant 2 minutes
5 % hurtigere løb i 2 minutter|course 5 % plus rapide pendant 2 minutes
5 % mindre skade taget i 2 minutter|5 % de dégâts subis en moins pendant 2 minutes
Læs på soklen|Lire le socle
Ansigtet er slidt væk. Nogen har gjort soklen ren, som om de venter på et nyt navn.|Le visage est effacé. Quelqu'un a nettoyé le socle, comme si on attendait un nouveau nom.
I soklen er der hugget nye ord: Gik ned. Kom op igen.|De nouveaux mots sont gravés sur le socle : Descente faite. Remontée aussi.
Den rejsende|Le voyageur
Dér er du. Jeg har ventet på dig.|Te voilà. Je t'attendais.
Et øjeblik. Det er dig, jeg skal tale med.|Un instant. C'est à toi que je dois parler.
Omrejsende|Marchand ambulant
Rasmus, omrejsende|Rasmus, marchand ambulant
En omrejsende har noget sjældent med til dig|Un marchand ambulant t'a apporté quelque chose de rare
Jeg har kun én ting, og den er god. I morgen er jeg et andet sted.|Je n'ai qu'une chose, et elle est bonne. Demain, je serai ailleurs.
Se den i tasken|Voir dans le sac
Nej tak, gå bare|Non merci, tu peux y aller
Lad mig tænke|Laisse-moi réfléchir
Bud|Messager
Et bud har noget til dig|Un messager a quelque chose pour toi
Jeg fandt det her på en, der ikke skulle bruge det mere. Der er et kryds på.|J'ai trouvé ça sur quelqu'un qui n'en avait plus besoin. Il y a une croix dessus.
Har brug for hjælp|A besoin d'aide
En fremmed har brug for hjælp|Un inconnu a besoin d'aide
De tog alt på vejen herhen. Min datter er syg, og jeg har intet at betale med.|Ils m'ont tout pris en chemin. Ma fille est malade, et je n'ai rien pour payer.
Giv ham {0} guld|Lui donner {0} or
Giv ham to eliksirer|Lui donner deux potions
Jeg kan ikke hjælpe|Je ne peux pas t'aider
Du har ikke to eliksirer|Tu n'as pas deux potions
Tak. Jeg glemmer det ikke. Næste gang du kommer hjem, ligger der noget til dig.|Merci. Je n'oublierai pas. La prochaine fois que tu rentreras, quelque chose t'attendra.
En pakke til dig|Un paquet pour toi
Der ligger en pakke ved bålet|Il y a un paquet près du feu
På sedlen står der: "Fra os alle sammen."|Sur le mot, il est écrit : « De notre part à tous. »
Et hul i jorden|Un trou dans le sol
Vaks har gravet noget op|Rusty a déterré quelque chose
Der er tandmærker på. Vaks ser meget stolt ud.|Il y a des marques de dents dessus. Rusty a l'air très fier.
Brændet er tørt|Le bois est sec
Broks esse er rødglødende|La forge de Brok est chauffée au rouge
Essen har aldrig været varmere. Næste forstærkning får du for ingenting. Skynd dig.|La forge n'a jamais été aussi chaude. Ton prochain renforcement est gratuit. Dépêche-toi.
En gave fra Ejnar|Un cadeau d'Ejnar
Ejnar har betalt sin gæld|Ejnar a payé sa dette
På låget står der: "Hun er rask. Tak."|Sur le couvercle, il est écrit : « Elle est guérie. Merci. »
Nyt i lejren|Du nouveau au camp
{0} nye folk i lejren|{0} nouvelles personnes au camp
De har alle noget med til dig|Elles ont toutes quelque chose pour toi
Bæltet er fyldt|Ta ceinture est pleine
Vagten i tårnet|Le guetteur de la tour
Har set {0} kister. De står på dit kort|A repéré {0} coffres. Ils sont sur ta carte
Har set en kiste. Den står på dit kort|A repéré un coffre. Il est sur ta carte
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
Du fandt {0}|Tu as trouvé {0}
Krybskytternes lejr|Le Camp des Braconniers
De skød efter sangen|Ils tiraient au son du chant
Den tavse eg|Le Chêne muet
Ingen fugle her. Lyt selv|Pas d'oiseaux ici. Écoute
Fuglefængerens tårn|La Tour de l'Oiseleur
Burene står åbne. Næsten alle|Les cages sont ouvertes. Presque toutes
Tornekredsen|Le Cercle de Ronces
Den voksede, mens nogen sov i den|Il a poussé pendant que quelqu'un y dormait
Grævlingegraven|Le Terrier du Blaireau
Nogen har gravet videre|Quelqu'un a continué de creuser
Honningkærren|La Charrette de Miel
Bierne har spist det meste|Les abeilles en ont mangé presque tout
Blomsterengen|Le Pré fleuri
Sæt dig. Skoven synger for dig|Assieds-toi. La forêt chante pour toi
Tørvegravernes lejr|Le Camp des Tourbiers
De gravede for dybt og blev venlige med det, der kom op|Ils ont creusé trop profond et sympathisé avec ce qui est remonté
Den gamle pil|Le Vieux Saule
Den græd ikke, før de hængte ham|Il ne pleurait pas avant qu'on y pende un homme
Det skæve vagttårn|La Tour de Guet penchée
Det synker en tomme om året|Elle s'enfonce d'un pouce par an
Offerstenene|Les Pierres aux Offrandes
Mosen skal have noget. Den fik nogen|La tourbière veut son dû. Elle a eu quelqu'un
Mosekonens dør|La Porte de la Sorcière des Tourbes
Den stod på klem|Elle était entrouverte
Den tabte pram|La Barque perdue
Færgemanden stod af. For tidligt|Le passeur est descendu. Trop tôt
Den tørre ø|L'Île sèche
Her kan man stå. Det er sjældent|Ici, on a pied. C'est rare
Ørkenrøvernes lejr|Le Camp des Pillards du Désert
De har vand. De deler ikke|Ils ont de l'eau. Ils ne partagent pas
Brødrenes grave|Les Tombeaux des Frères
De ligger side om side og taler ikke sammen|Ils reposent côte à côte et ne se parlent pas
Karavanernes fyr|Le Fanal des Caravanes
Det viste vej. Så kom sandet|Il montrait la route. Puis vint le sable
Solens ring|Le Cercle du Soleil
Bundet i middagssolen. Den går aldrig ned her|Attaché en plein midi. Le soleil ne se couche jamais, ici
Den plyndrede grav|Le Tombeau pillé
Tyvene gik ned. Ingen kom op med noget|Les voleurs sont descendus. Aucun n'a rien remonté
Den begravede vogn|Le Chariot enfoui
Kamelerne nåede hjem|Les chameaux sont rentrés
Den hemmelige oase|L'Oasis secrète
Drik. Sig det ikke til nogen|Bois. N'en parle à personne
Plyndrernes lejr|Le Camp des Pillards
De tog det hele. Så kunne de ikke komme ud|Ils ont tout pris. Et ils n'ont plus pu sortir
Skafottet|L'Échafaud
Bødlen var den eneste, der mødte op|Le bourreau est le seul à être venu
Brandtårnet|La Tour à Feu
Klokken ringede. Ingen løb|La cloche a sonné. Personne n'a couru
Gabestokken|Le Pilori
Dømt for at lukke op|Condamné pour avoir ouvert la porte
Brønden uden bund|Le Puits sans Fond
De smed ikke kun spande derned|Ils n'y jetaient pas que des seaux
Flyttelæsset|Le Chariot de Déménagement
Pakket i hast. Aldrig kørt|Chargé à la hâte. Jamais parti
Rosenhaven|Le Jardin de Roses
Nogen vander den stadig|Quelqu'un l'arrose encore
Krystalminernes lejr|Le Camp de la Mine de Cristal
De synger, mens de hugger. Falsk|Ils chantent en piochant. Faux
Ørnens rede|Le Nid de l'Aigle
Den, der bor her, kom aldrig ned igen|Qui vit ici n'est jamais redescendu
Ekkotårnet|La Tour de l'Écho
Råb, og det svarer før dig|Crie, et ça répond avant toi
Klangringen|Le Cercle des Sons
Hver krystal holder på en stemme. Én lever|Chaque cristal garde une voix. L'une est vivante
Revnen, der nynner|La Fissure qui fredonne
Tonen kommer nedefra|Le son vient d'en bas
Bjergbærernes last|Le Fardeau des Porteurs
De satte den fra sig for at se på udsigten|Ils l'ont posé pour admirer la vue
Herfra kan man se alt det, man har gået|D'ici, on voit tout le chemin parcouru
Genvej til lejren|Raccourci vers le camp
En genvej er åben|Un raccourci est ouvert
Den går hjem til lejren, og du kan gå tilbage igen|Il mène au camp, et tu peux revenir par là
Vejen deler sig|La route se divise
Den døde skov er vejen i historien. Sangskoven er en stille omvej|La Forêt morte suit l'histoire. Le Bois chantant est un détour paisible
Prøvesten: {0}|Pierre d'épreuve : {0}
En prøvesten er vågnet: {0}|Une pierre d'épreuve s'est éveillée : {0}
Prøven er bestået: {0}|Épreuve réussie : {0}
Prøvestenen sover igen|La pierre d'épreuve se rendort
Den venter på dig|Elle t'attend
Sværmen|L'Essaim
Rækken|La Rangée
Kredsen|Le Cercle
Horden|La Horde
Udfordreren|Le Challenger
Parret|La Paire
Mange, svage og tæt sammen|Nombreux, faibles et serrés
De står på linje|Ils sont alignés
Skytter hele vejen rundt|Des tireurs tout autour
Din store evne er ladet|Ta compétence ultime est chargée
Én, der er værd at prøve kræfter med|Un adversaire digne de toi
To stærke på én gang|Deux costauds à la fois
Prøvet og bestået|Mis à l'épreuve
Bestå {0} styrkeprøver|Réussis {0} épreuves de force
Tilbage fra de døde|Retour d'entre les morts
Saml {0} dødsmærker|Réunis {0} marques de mort
Saml et dødsmærke|Réunis une marque de mort
Dødsporten|La Porte de la Mort
Dødsport: {0}|Porte de la mort : {0}
Dødsporte|Portes de la mort
Dødsport, trin {0}: kræver niveau {1}|Porte de la mort, palier {0} : niveau {1} requis
Dødsmærker: {0} af {1}|Marques de mort : {0} sur {1}
{0}: trin {1}, kræver niveau {2}|{0} : palier {1}, niveau {2} requis
Porten kræver niveau {0}|La porte exige le niveau {0}
Gå ind igen, hvis du tør alligevel|Entre de nouveau si tu l'oses quand même
Du har fundet en dødsport|Tu as trouvé une porte de la mort
Den kræver niveau {0}. Den er kun for den, der har lyst|Elle exige le niveau {0}. Seulement si tu en as envie
Du har fået et dødsmærke|Tu as reçu une marque de mort
+{0} % skade og +{1} % liv for altid. {2} af {3}|+{0} % de dégâts et +{1} % de vie pour toujours. {2} sur {3}
Porten er åben til trin {0}|La porte est ouverte jusqu'au palier {0}
Fæld herren, eller gå op igen|Abats le maître, ou remonte
Du er stærk nok til dødsporten i {0}|Tu es de taille pour la porte de la mort ici : {0}
Den første krypt|La Première Crypte
Rodens underside|Sous la Racine
Køkkenet under kroen|La Cuisine sous l'Auberge
Galgehulen|La Grotte du Gibet
Den sorte sols kammer|La Chambre du Soleil noir
Den nederste esse|La Plus Basse Forge
Under tidevandet|Sous la Marée
Den tolvte time|La Douzième Heure
Isens hjerte|Le Cœur de la Glace
Den knuste tone|La Note brisée
Abbed Ulrik den Glemte|L'abbé Ulrik l'Oublié
Rodfader|Le Père des Racines
Kokken Slam|Le cuisinier Bourbe
Den Hængte|Le Pendu
Den Sorte Sol|Le Soleil noir
Hammerfader Dorn|Dorn, Père du Marteau
Den Druknede Søster|La Sœur noyée
Natvægter Tolv|Le veilleur Douze
Isjomfruen|La Vierge de Glace
Den Knuste Tone|La Note brisée
Morvar fik klokken efter mig. Jeg fik aldrig lov at dø.|Morvar a eu la cloche après moi. On ne m'a jamais laissé mourir.
Ring igen. Ring, til de kommer op.|Sonne encore. Sonne jusqu'à ce qu'ils remontent.
Klostrets første abbed. Hans navn blev hugget ud af alle bøger.|Le premier abbé du monastère. On a découpé son nom dans tous les livres.
Når klokken slår, er midten farlig først og kanten bagefter.|Quand la cloche sonne, le centre est dangereux d'abord, le bord ensuite.
Ulrik? Det navn har jeg kun set som et hul i en bog.|Ulrik ? Ce nom, je ne l'ai vu que comme un trou dans un livre.
Alt, hvad du går på, er mig.|Tout ce que tu foules, c'est moi.
Jeg har drukket kongers blod. Dit er tyndt.|J'ai bu le sang des rois. Le tien est clair.
Rodkongen var kun et skud på ham.|Le Roi des Racines n'était qu'une de ses pousses.
Bliv ikke stående, hvor jorden slår revner.|Ne reste pas là où le sol se fend.
Skoven sover tungt i dag. Var det dig?|La forêt dort profondément, aujourd'hui. C'est toi ?
Gryden mangler noget. Den mangler altid noget.|Il manque quelque chose dans la marmite. Il manque toujours quelque chose.
Rør rundt! Rør rundt!|Remue ! Remue !
Han lavede mad til kroen. Så slap maden op, men ikke gæsterne.|Il cuisinait pour l'auberge. Puis il n'y a plus eu à manger, mais il restait des clients.
Han kan ikke dreje, når han løber. Træd til siden.|Il ne peut pas tourner quand il court. Écarte-toi.
Jeg har spist på den kro. Sig ikke mere.|J'ai mangé dans cette auberge. N'en dis pas plus.
De tog ned rebet. De tog ikke mig ned.|Ils ont décroché la corde. Moi, ils ne m'ont pas décroché.
Du er ikke den første, der kom for sent.|D'autres sont arrivés trop tard avant toi.
Dømt for noget, en anden gjorde. Den anden er død nu.|Condamné pour ce qu'un autre avait fait. L'autre est mort, maintenant.
Han lander, hvor du står. Rul, når ringen kommer.|Il retombe là où tu es. Roule quand le cercle apparaît.
Rebet hænger stille nu. Tak.|La corde ne bouge plus, maintenant. Merci.
Amrek tog lyset med sig. Jeg er resten.|Amrek a emporté la lumière. Je suis ce qui reste.
Se ikke op. Der er ikke noget deroppe mere.|Ne lève pas les yeux. Il n'y a plus rien là-haut.
Solens bagside har også en konge.|L'envers du soleil a un roi, lui aussi.
Strålerne drejer. Gå med dem rundt.|Les rayons tournent. Tourne avec eux.
Der var en skygge på solen i går. Den er væk.|Il y avait une ombre sur le soleil, hier. Elle est partie.
Kharn var min lærling. Han var den blide.|Kharn était mon apprenti. C'était lui, le doux.
Koldt jern knækker. Lad os se, hvad du er.|Le fer froid casse. Voyons ce que tu es.
Den første smed under klostret. Hans ild gik ud, og han smedede videre.|Le premier forgeron sous l'abbaye. Son feu s'est éteint, et il a continué de forger.
Lok ham ind i en mur, når han løber. Så er han åben.|Attire-le contre un mur quand il court. Il sera à découvert.
Dorn lærte min farfars farfar at slå. Og du slog ham.|Dorn a appris à frapper au grand-père de mon grand-père. Et toi, tu l'as frappé, lui.
Min søster fik kronen. Jeg fik havet på hovedet.|Ma sœur a eu la couronne. Moi, j'ai eu la mer sur la tête.
Træk vejret. Bare én gang. Så er det overstået.|Respire. Juste une fois. Et ce sera fini.
Ysra havde en søster. Det står der ingen steder.|Ysra avait une sœur. Ce n'est écrit nulle part.
Kuglerne følger dig, men de er langsomme. Løb i en bue.|Les orbes te suivent, mais ils sont lents. Cours en arc de cercle.
Så Ysra havde en søster. Stakkels begge to.|Ysra avait donc une sœur. Pauvres filles, toutes les deux.
Klokken er tolv. Den har været tolv længe.|Il est minuit. Il est minuit depuis longtemps.
Alle skal være inde nu. Alle.|Tout le monde doit être rentré. Tout le monde.
Han gik runden hver nat. Så blev det ikke morgen.|Il faisait sa ronde chaque nuit. Puis le matin n'est plus venu.
Tæl slagene. Der er altid en pause efter det sidste.|Compte les coups. Il y a toujours une pause après le dernier.
Klokken slog ét i nat. For første gang i mange år.|L'horloge a sonné une heure, cette nuit. Pour la première fois depuis des années.
Stå stille. Så gør det ikke ondt.|Ne bouge pas. Ça ne fera pas mal.
Du er varm endnu. Det går over.|Tu as encore chaud. Ça passera.
Hun frøs ihjel, mens hun ventede på nogen. Hun venter endnu.|Elle est morte de froid en attendant quelqu'un. Elle attend encore.
Når alt bliver mørkt, så find en af de lyse pletter.|Quand tout devient noir, trouve une des taches de lumière.
Det er mildere i dag. Mærker I det?|Il fait plus doux, aujourd'hui. Vous le sentez ?
Bjerget sang engang. Jeg er der, hvor det holdt op.|La montagne chantait, jadis. Je suis là où ça s'est arrêté.
En tone til. Den, der flækker alt.|Encore une note. Celle qui fend tout.
Et stykke af bjerget, som slog sig løs, da sangen stoppede.|Un morceau de la montagne, détaché quand le chant s'est arrêté.
Bølgerne kommer indefra og ud. Gå ind, når den første er slået.|Les ondes vont du centre vers le bord. Avance dès que la première est passée.
Bjerget nynnede i morges. Jeg svarede.|La montagne fredonnait, ce matin. J'ai répondu.
Dit hjem|Ta maison
Seng, skab og våben|Lit, armoire et armes
En hytte med plads til fire våben på væggen. En nat i sengen giver 10 % mere erfaring i 15 minutter.|Une cabane avec de la place pour quatre armes au mur. Une nuit dans le lit donne 10 % d'expérience en plus pendant 15 minutes.
Et rigtigt hus med plads til seks våben. En nat i sengen giver 15 % mere erfaring i 15 minutter.|Une vraie maison avec de la place pour six armes. Une nuit dans le lit donne 15 % d'expérience en plus pendant 15 minutes.
Din egen gård med plads til otte våben. En nat i sengen giver 20 % mere erfaring i 20 minutter.|Ta propre ferme avec de la place pour huit armes. Une nuit dans le lit donne 20 % d'expérience en plus pendant 20 minutes.
Våbenvæggen|Le mur d'armes
Våbenvæggen, {0} af {1}|Le mur d'armes, {0} sur {1}
{0} af {1} våben|{0} armes sur {1}
Hvert våben på væggen giver 1 % mere skade.|Chaque arme au mur donne 1 % de dégâts en plus.
Hæng op: {0}|Accrocher : {0}
Tag et våben ned|Décrocher une arme
Lad det hænge|La laisser accrochée
Det kommer op i tasken.|Elle va dans le sac.
{0} % mere skade fra væggen|{0} % de dégâts en plus grâce au mur
Væggen er tom. Et sjældent våben, du ikke bruger mere, kan hænge her og gøre dig stærkere.|Le mur est vide. Une arme rare dont tu ne te sers plus peut être accrochée ici et te renforcer.
Din seng|Ton lit
Dit telt|Ta tente
Læg dig lidt|T'allonger un peu
Du er udhvilet|Tu es en pleine forme
Udhvilet|Bien reposé
{0} % mere erfaring i {1} minutter|{0} % d'expérience en plus pendant {1} minutes
Du er ikke træt endnu. Sengen står her, når du kommer hjem igen.|Tu n'as pas encore sommeil. Le lit sera là quand tu rentreras.
Klædeskabet|L'armoire
Skift udseende|Changer d'apparence
Den sidste, der faldt for dig|La dernière victime de ta lame
Den sidste, der faldt for dig.|La dernière victime de ta lame.
Så dybt har du været.|Ta plus grande profondeur.
Der er stadig plads øverst.|Il reste de la place tout en haut.
Revne {0}|Faille {0}
Så dybt har du været|Ta plus grande profondeur
Der er stadig plads øverst|Il reste de la place tout en haut
Der er fest i lejren|C'est la fête au camp
Sæt dig til bords. Den er for dig|Mets-toi à table. C'est pour toi
Det er markedsdag|C'est jour de marché
Fremmede boder ved bålet, og Ylva sælger billigere|Des étals inconnus près du feu, et Ylva vend moins cher
Vagten har set fakler ude på vejen|La garde a vu des torches sur la route
Ring med portklokken, når du er klar til at tage imod dem|Sonne la cloche de la porte quand tu voudras les affronter
Solveig|Solveig
Trine|Trine
Holger|Holger
Synger ved bålet|Chante près du feu
Bytter tre for én|Échange trois contre un
Smag, det er gratis|Goûte, c'est gratuit
Sæt dig. Den næste er god.|Assieds-toi. La prochaine est bonne.
Strengene er kolde. Giv mig et øjeblik.|Les cordes sont froides. Donne-moi un instant.
Tre for én. Bedre bliver det ikke.|Trois contre un. Tu ne trouveras pas mieux.
Vis mig, hvad du ikke vil have.|Montre-moi ce dont tu ne veux pas.
Smag først. Spørg bagefter.|Goûte d'abord. Pose des questions après.
Det er pølse. Jeg siger ikke af hvad.|C'est de la saucisse. Je ne dis pas de quoi.
Den gik ned, da alle gik hjem. {0} så op og slog blikket ned.|Tous rentraient, un seul descendit. {0} leva les yeux, puis les baissa.
{0} var stor, og natten var lang. Nu er der kun denne sang.|{0} fut un grand nom, et la nuit fut longue. Il n'en reste que ce chant sur nos langues.
Syv mand sagde: det kan ikke ske. {0} sagde det samme, og faldt ned.|Sept hommes ont dit : cela ne peut être. {0} l'a dit aussi, avant de disparaître.
Hæld op for den, der gik derud. {0} blev derude. Her er lys og brød.|Versez pour qui s'en alla vers la fin. {0} n'est pas revenu. Voici lumière et pain.
Der gik en helt ud ad porten i dag. Vi synger resten, når turen er slut.|Un héros a passé la porte aujourd'hui. On chantera la suite quand tout sera fini.
Visen bliver i hovedet|La chanson reste en tête
10 % mere guld og mere liv, der kommer igen, i 10 minutter|10 % d'or en plus et une vie qui remonte plus vite pendant 10 minutes
Kom med tre ting af samme slags sjældenhed. Så får du én, der er bedre.|Apporte-moi trois objets de même rareté. Tu en auras un meilleur.
Trine bytter|Trine échange
Tre af dine for én af mine. Jeg tager dem, du har mindst brug for.|Trois des tiens contre un des miens. Je prends ceux dont tu as le moins besoin.
Byt: {0}|Échanger : {0}
Ikke i dag|Pas aujourd'hui
Du har fået. Lad være med at se på mig på den måde.|Tu as déjà eu ta part. Arrête de me regarder comme ça.
Det smager af røg og peber|Ça a un goût de fumée et de poivre
15 % mere guld og fund i 15 minutter, og bæltet er fyldt|15 % d'or et de trouvailles en plus pendant 15 minutes, et ta ceinture est pleine
Der er mere, hvis du kan. Det kan ingen.|Il en reste, si tu peux. Personne ne peut.
Mæt og glad|Le ventre plein et content
10 % mere skade og liv i 20 minutter, og {0} guld fra dem alle sammen|10 % de dégâts et de vie en plus pendant 20 minutes, et {0} or de leur part à tous
Festbordet|La table du festin
Sæt dig til bords|Mets-toi à table
Slå alarm|Donner l'alarme
De er ved porten!|Ils sont à la porte !
Ind i teltene! Nu!|Dans les tentes ! Vite !
Hold dem ude ved porten!|Retiens-les à la porte !
Jeg vidste det. Jeg sagde det.|Je le savais. Je l'avais dit.
Lejren bliver angrebet|Le camp est attaqué
Hold porten|Tiens la porte
Den sidste flok|La dernière bande
Der kommer flere|Il en arrive d'autres
Deres fører er med|Leur meneur est là
Porten holdt|La porte a tenu
Lejren har lagt en tak til dig ved porten|Le camp t'a laissé un merci près de la porte
De andre løb til|Les autres sont accourus
Resten blev jaget væk. Du er på benene igen|Le reste a été chassé. Te revoilà debout
Du stod der bare. Midt i porten.|Tu te tenais là, c'est tout. En plein milieu de la porte.
Jeg gemte mig bag gryden. Fortæl det ikke til nogen.|Je me suis caché derrière la marmite. Ne le dis à personne.
Hvis de kommer igen, så ring. Så gemmer jeg mig igen.|S'ils reviennent, sonne la cloche. Je me cacherai de nouveau.
De, der bliver siddende|Celles qui restent plantées
Vejen tilbage|Le Chemin du Retour
Kåben, ingen så|La Cape que nul n'a vue
Vædderens pande|Le Front du Bélier
Muren, der husker|Le Mur qui se souvient
Ilden, der ikke sover|Le Feu qui ne dort pas
Gnisten i isen|L'Étincelle dans la Glace
Det brudte lys|La Lumière brisée
Stjernerytterens støvler|Les Bottes du Cavalier d'Étoiles
Lænkede skridt|Pas enchaînés
Krogen fra graven|Le Crochet de la Tombe
Hornet, de døde hører|Le Cor que les Morts entendent
Den summende streng|La Corde qui bourdonne
Den, der venter|Celui qui attend
Byttets navn|Le Nom de la Proie
Dolkene bliver siddende i fjenderne. Rammer du med noget andet, bliver de alle revet ud på én gang.|Les dagues restent plantées dans les ennemis. Frappe avec autre chose, et elles sont toutes arrachées d'un coup.
Du kan springe tilbage til det sted, du kom fra, hvis du bruger evnen igen inden for tre sekunder.|Tu peux revenir d'un bond à ton point de départ si tu réutilises la compétence dans les trois secondes.
Novaen skjuler dig i to et halvt sekund. Dit første slag bryder skyggen og rammer tre gange så hårdt. Bosser ser dig stadig.|La nova te cache pendant deux secondes et demie. Ton premier coup brise l'ombre et frappe trois fois plus fort. Les boss te voient toujours.
Muren gemmer hvert slag, den tager. Når du sænker skjoldet, slår den dem alle tilbage i ét brag.|Le mur retient chaque coup reçu. Quand tu baisses le bouclier, il les rend tous d'un seul fracas.
Du skubber fjenderne foran dig og kaster dem til sidst. Står der en mur, bliver de knust mod den.|Tu pousses les ennemis devant toi et les projettes à la fin. S'il y a un mur, ils s'écrasent dessus.
Ilden går ikke ud, så længe du bliver ved med at slå, og den vokser for hvert slag.|Le feu ne s'éteint pas tant que tu continues de frapper, et il grandit à chaque coup.
Rammer ildkuglen en kold eller frossen fjende, springer isen og river alle omkring den.|Si la boule de feu touche un ennemi refroidi ou gelé, la glace éclate et déchire tout autour.
Du rider selv på meteoren. Intet kan ramme dig, før du lander sammen med den.|Tu chevauches le météore. Rien ne peut te toucher avant que tu atterrisses avec lui.
Hvert skud, der flyver gennem isen, deler sig i tre.|Chaque tir qui traverse la glace se divise en trois.
Rammer du en fjende, springer alle dine faldne hen til den og slår med det samme.|Quand tu touches un ennemi, tous tes morts bondissent sur lui et frappent aussitôt.
Spyddet har modhager og river alle, det rammer, ind til dig.|La lance a des barbelures et ramène vers toi tous ceux qu'elle touche.
Forbandede fjender er lænket sammen. Rammer du én, mærker de andre det halve.|Les ennemis maudits sont enchaînés. Frappes-en un, et les autres ressentent la moitié du coup.
Der løber et lyn mellem dine fælder, også lige efter at de er klappet. Det brænder alle, der går igennem.|Un éclair court entre tes pièges, même juste après qu'ils se sont refermés. Il brûle tous ceux qui passent.
Står du stille, får viften en pil mere for hvert halve sekund, op til fem.|Quand tu restes immobile, l'éventail gagne une flèche toutes les demi-secondes, jusqu'à cinq.
Jagten udpeger ét bytte, som falken bliver ved med at slå ned på. Fælder du det, begynder jagten forfra.|La chasse désigne une proie sur laquelle le faucon ne cesse de fondre. Abats-la, et la chasse recommence.
{0} dolke|{0} dagues
Fra skyggen|Depuis l'ombre
{0} slag tilbage|{0} coups rendus
Slaget tilbage|Coup rendu
Byttet|La proie
Den faldende klokke|La Cloche qui tombe
Gå væk fra klokken, og løb så helt ind til den. Dér når klangen dig ikke|Éloigne-toi de la cloche, puis cours tout contre elle. Là, le son ne t'atteint pas
Den glødende kæde|La Chaîne ardente
Kæden lukker sig om dig. Løb ud gennem hullet|La chaîne se referme sur toi. Sors par l'ouverture
Koret|Le Chœur
Gulvet rammes ét stykke ad gangen. Gå hen, hvor det lige har slået ned|Le sol est frappé morceau par morceau. Va là où ça vient de tomber
Under loftet|Sous le Plafond
Løb fra skyggen på gulvet. Når den står stille, falder hun|Fuis l'ombre au sol. Quand elle s'arrête, l'araignée tombe
Den flyvende krone|La Couronne volante
Kronen kommer tilbage. Bliv væk fra hele buen|La couronne revient. Reste à l'écart de toute la courbe
Tre snit i mørket|Trois Entailles dans le Noir
Gå til siden for hver streg. Der kommer tre|Écarte-toi de chaque ligne. Il y en a trois
Bredsiden|La Bordée
Kuglerne kommer fra den ene side til den anden. Gå hen, hvor de lige har ramt|Les boulets balaient d'un côté à l'autre. Va là où ils viennent de tomber
Havets hvirvel|Le Tourbillon de la Mer
Stil dig mellem de to arme af vand|Place-toi entre les deux bras d'eau
Jagten|La Chasse
Den løber rundt om dig. Gå til siden, når stregen kommer|Il tourne autour de toi. Écarte-toi quand la ligne apparaît
Den lytter|Il écoute
Stå helt stille, til den er færdig med at lytte|Ne bouge plus jusqu'à ce qu'il ait fini d'écouter
Solhjulet|La Roue solaire
Gå med strålerne rundt. Det er lettest tæt på ham|Tourne avec les rayons. C'est plus facile tout près de lui
De jagende rødder|Les Racines traqueuses
Løb fra rødderne. Lok dem ind i ham selv, så er han åben|Fuis les racines. Attire-les sur lui, et il sera à découvert
Sidste omgang|Dernière tournée
Stil dig mellem tønderne|Place-toi entre les tonneaux
Den klingende sten|La Pierre qui résonne
Halvdelen af gulvet slår først. Gå så derhen, hvor det lige har slået|La moitié du sol frappe d'abord. Va ensuite là où ça vient de frapper
Afstemningen|Le Vote
Den ene halvdel slår først. Gå så over på den|Une moitié frappe d'abord. Passe ensuite de ce côté
De tretten slag|Les Treize Coups
Slagene går rundt som et ur. Gå ud af midten før det sidste|Les coups tournent comme une horloge. Quitte le centre avant le dernier
Flettede rødder|Racines entrelacées
Stil dig i et hul mellem rødderne, og flyt dig så ét skridt|Place-toi dans un creux entre les racines, puis décale-toi d'un pas
Slaggefloden|Le Fleuve de Scories
Find den tørre stribe. Den flytter sig én gang|Trouve la bande sèche. Elle se déplace une fois
De to klokker|Les Deux Cloches
Løb ind til klokken, hver gang en er faldet|Cours vers la cloche chaque fois qu'il en tombe une
Den drejende kæde|La Chaîne tournante
Hullet i kæden drejer. Følg det, og løb ud|L'ouverture tourne avec la chaîne. Suis-la et sors
Fem reb|Cinq Cordes
Gå til siden for hver streg. Der kommer fem|Écarte-toi de chaque ligne. Il y en a cinq
De fire strømme|Les Quatre Courants
Stil dig mellem to af armene|Place-toi entre deux des bras
Vinterstille|Silence d'Hiver
Stå helt stille, begge gange hun lytter|Ne bouge plus, les deux fois où elle écoute
Den sorte krans|La Couronne noire
Gå med strålerne rundt. Halvvejs vender de|Tourne avec les rayons. À mi-chemin, ils changent de sens
Hele skovens rødder|Les Racines de toute la Forêt
Hele kælderen|La Cave tout entière
Stil dig mellem tønderne. Der kommer to rækker|Place-toi entre les tonneaux. Il y a deux rangées
Den knuste skala|La Gamme brisée
Skift plads tre gange. Gå altid derhen, hvor det lige har slået|Change de place trois fois. Va toujours là où ça vient de frapper
Midnatsrunden|La Ronde de Minuit
Skift side, hver gang der er slået. Der kommer fire slag|Change de côté après chaque coup. Il y a quatre coups
Stå stille!|Ne bouge plus !
Den hørte dig ikke|Il n'a rien entendu
For|Pour
Imod|Contre
Den hvide dame|La Dame blanche
Hun går den samme vej hver nat. Hun har glemt hvorhen.|Elle suit le même chemin chaque nuit. Elle a oublié vers où.
Kulkongen|Le Roi charbonnier
Han brændte skoven én gang. Den har ikke glemt det.|Il a brûlé la forêt une fois. Elle ne l'a pas oublié.
Gnistmoderen|La Mère des Étincelles
Hver gnist herude er et af hendes børn.|Chaque étincelle ici est un de ses enfants.
Månesangeren|La Chanteuse de Lune
Hun synger kun, når månen hører efter.|Elle ne chante que quand la lune écoute.
Den blinde stjerneseer|L'Astronome aveugle
Han så for længe på den forkerte stjerne.|Il a trop longtemps regardé la mauvaise étoile.
Sangmoderen|La Mère des Chansons
Alle viser i skoven begyndte med hende.|Toutes les chansons de la forêt ont commencé avec elle.
Mosebruden|La Mariée des Tourbes
Brylluppet blev udsat. Hun venter stadig.|Le mariage a été reporté. Elle attend toujours.
Den gyldne skarabæ|Le Scarabée d'or
Den rullede solen op hver morgen. Så tabte den den.|Il faisait rouler le soleil dans le ciel chaque matin. Puis il l'a lâché.
Lygtetænderen|L'Allumeur de Lanternes
Han tændte hver lygte i byen. Ingen slukkede ham.|Il allumait chaque lanterne de la ville. Personne ne l'a éteint, lui.
Tusindklang|Millecarillon
Slå på den, og hele bjerget svarer.|Frappe-le, et toute la montagne répond.
Set ved {0}, kun om natten|Aperçu ici : {0}, seulement la nuit
Et glemt lys brænder igen|Une lumière oubliée brûle à nouveau
{0} af 3 i {1}|{1} : {0} sur 3
De tre lys i {0} brænder|{0} : les trois lumières brûlent
Alle glemte lys brænder|Toutes les lumières oubliées brûlent
Ingen har set det i hundrede år|Personne n'a vu ça depuis cent ans
Et lille lys|Une petite lumière
Det vil have dig med|Elle veut que tu la suives
Kisten flyttede sig|Le coffre a bougé
Nu er kisten træt|Le coffre est fatigué, maintenant
Den bliver stående|Il ne bouge plus
Blodstenen|La Pierre de Sang
Den tager af dit liv og giver igen. Gå, når du har fået nok|Elle prend ta vie et donne en retour. Pars quand tu en as assez
Du har ikke liv nok at give af|Tu n'as pas assez de vie à donner
Blodstenen er stille igen|La Pierre de Sang est de nouveau silencieuse
Du gav den alt, den ville have|Tu lui as donné tout ce qu'elle voulait
Den sovende|Le Dormeur
Den sovendes skat|Le trésor du Dormeur
Den vågnede aldrig|Il ne s'est jamais réveillé
Flere fund og mere guld et stykke tid|Plus de trouvailles et d'or pendant un moment
For hver bunke sover den lettere|À chaque tas, son sommeil devient plus léger
Den vågnede|Il s'est réveillé
Zzz|Zzz
Du bærer ilden|Tu portes le feu
Nå hen til det kolde fyrfad, før den går ud|Atteins le brasero froid avant qu'il ne s'éteigne
Ilden nåede frem|Le feu est arrivé à bon port
{0} et stykke tid|{0} pendant un moment
Ilden gik ud|Le feu s'est éteint
Du kan hente den igen|Tu peux retourner le chercher
Friske spor|Traces fraîches
Noget sjældent er gået den vej|Quelque chose de rare est passé par là
De glemte lys|Les Lumières oubliées
Tre i hvert land. Når de alle brænder, får du landets gave|Trois par contrée. Quand elles brûlent toutes, tu reçois le don de la contrée
{0}: {1} af 3|{0} : {1} sur 3
Et koldt fyrfad står frit, langt fra vejen|Un brasero froid se dresse à découvert, loin de la route
Noget lyser svagt under en bunke krukker|Quelque chose luit faiblement sous un tas de jarres
Et lille lys i luften vil vise vej|Une petite lumière dans l'air veut montrer le chemin
+3 % liv for altid|+3 % de vie pour toujours
+1,5 liv i sekundet for altid|+1,5 vie par seconde pour toujours
+3 % skade for altid|+3 % de dégâts pour toujours
+3 % fart for altid|+3 % de vitesse pour toujours
+3 % kortere ventetid for altid|+3 % de recharge plus rapide pour toujours
+1 mana i sekundet for altid|+1 mana par seconde pour toujours
+2 % undvigelse for altid|+2 % d'esquive pour toujours
+15 % guld for altid|+15 % d'or pour toujours
+10 % flere fund for altid|+10 % de trouvailles pour toujours
+2 % kritisk chance for altid|+2 % de chances de critique pour toujours
{0} nye opgaver i lejren|{0} nouvelles quêtes au camp
1 ny opgave i lejren|1 nouvelle quête au camp
{0} venter på dig|{0} t'attend
I gang|En cours
Kan afsluttes|À terminer
Portalen åbner sig ikke|Le portail ne s'ouvre pas
Portalen slipper dig ikke ind|Le portail ne te laisse pas entrer
Portal til lejren|Portail vers le camp
Ikke midt i en kamp mod en boss|Pas en plein combat contre un boss
Ikke midt i en kamp mod en leder|Pas en plein combat contre un meneur
Ikke så tæt på en boss|Pas si près d'un boss
Klar igen om {0}|À nouveau prêt dans {0}
Portalen falder sammen|Le portail s'effondre
Portalen står allerede åben|Le portail est déjà ouvert
Se den|Voir
Se dem|Les voir
Se, hvad han kan gøre|Vois ce qu'il sait faire
Tag den|Prendre
Slå på den her|Frapper celle-ci
Gratis|Gratuit
Du kan tage én af dem.|Tu peux en prendre un.
Tryk på en ting for at se den.|Touche un objet pour le voir.
Sådan ser du ud med den|Voilà à quoi tu ressembles avec
Du har valgt et andet udseende under Karakter. Det skjuler den her, til du vælger det fra.|Tu as choisi une autre apparence dans Personnage. Elle cache celle-ci tant que tu ne la retires pas.
Ikke midt i en prøve|Pas en pleine épreuve
Ikke, mens ritualet er i gang|Pas pendant le rituel
Ikke, mens der er fjender på dig|Pas tant que des ennemis t'attaquent
Portal hjem|Portail de retour
Gå hjem og sælg, og kom tilbage til samme sted|Rentre vendre, puis reviens au même endroit
Lås|Verrouiller
Lås op|Déverrouiller
Låst op|Déverrouillé
Låst. Den kan ikke sælges eller smadres|Verrouillé. Impossible à vendre ou à détruire
Du har låst den ting. Lås den op i tasken, hvis Brok skal bruge den.|Tu as verrouillé cet objet. Déverrouille-le dans le sac si Brok doit s'en servir.
Det, der er bedre end dit eget, bliver aldrig solgt. Det gør det, du har låst, heller ikke.|Ce qui vaut mieux que ton équipement n'est jamais vendu. Ce que tu as verrouillé non plus.
Største slag {0}|Plus gros coup {0}
+{0} % mod dit forrige udstyr|+{0} % par rapport à ton équipement précédent
−{0} % mod dit forrige udstyr|−{0} % par rapport à ton équipement précédent
Det samme som dit forrige udstyr|Pareil qu'avec ton équipement précédent
Øv dig, og se din skade|Entraîne-toi et vois tes dégâts
Én sjælden handel|Une bonne affaire rare
Sylfest har én sjælden ting med|Sylfest a apporté un objet rare
Pas på den. Jeg gjorde det ikke.|Prends-en soin. Moi, je ne l'ai pas fait.
Sylfest|Sylfest
{0}. Halv pris, fordi den er tung at bære.|{0}. À moitié prix, parce que c'est lourd à porter.
Ikke lige nu|Pas maintenant
Jeg har kun én ting med. Til gengæld er den god.|Je n'ai apporté qu'une chose. Mais elle est bonne.
Jeg rejser i morgen. Det gør jeg altid.|Je pars demain. Je pars toujours demain.
Træk et kort|Tirer une carte
Runa lægger kort ved bålet|Runa tire les cartes près du feu
Det var det kort, jeg også ville have taget.|C'est celle que j'aurais prise aussi.
Tre kort med bagsiden op. Nej, vent. Du må gerne se dem.|Trois cartes, face cachée. Non, attends. Tu peux les regarder.
{0}: {1} i 20 minutter|{0} : {1} pendant 20 minutes
{0} i 20 minutter|{0} pendant 20 minutes
8 % mere skade|8 % de dégâts en plus
10 % mere liv|10 % de vie en plus
15 % mere guld og fund|15 % d'or et de trouvailles en plus
Sværdet|L'Épée
Træet|L'Arbre
Månen|La Lune
Kortene ligger klar. De har ventet på dig.|Les cartes sont prêtes. Elles t'attendaient.
Træk et kort. Det bider ikke. Ikke det første.|Tire une carte. Ça ne mord pas. Pas la première.
Et gratis slag med hammeren|Un coup de marteau gratuit
Eskil forstærker én ting gratis|Eskil renforce un objet gratuitement
Den holdt. Den holdt! Sig det til Brok.|Ça a tenu. Ça a tenu ! Dis-le à Brok.
Eskil|Eskil
Vælg én ting, du har på. Jeg slår ét slag, og det er gratis.|Choisis un objet que tu portes. Je donne un coup de marteau, et c'est gratuit.
{0} til +{1}|{0} à +{1}
Den er blevet stærkere|Il est devenu plus fort
Jeg er i lære. Sig det ikke til Brok, hvis det går galt.|Je suis apprenti. Ne dis rien à Brok si ça tourne mal.
Første gang er gratis. Det siger mester, man skal sige.|La première fois est gratuite. Le maître dit qu'il faut dire ça.
Den stod her i morges|Il était là ce matin
Der står en fremmed kiste i lejren|Il y a un coffre inconnu au camp
En drivvåd kiste|Un coffre dégoulinant
Ingen ved, hvem der har stillet den. I låget står der dit navn, stavet forkert.|Personne ne sait qui l'a posé là. Ton nom est écrit dans le couvercle, avec une faute.
Vælg en ædelsten|Choisis une gemme
Hjørdis har ædelsten med fra bjerget|Hjørdis a rapporté des gemmes de la montagne
Godt. Så kan jeg gå oprejst igen.|Bien. Je peux de nouveau marcher droite.
Hjørdis|Hjørdis
Tag én. Så er der to tilbage, og det er lige, hvad jeg kan bære.|Prends-en une. Il en restera deux, juste ce que je peux porter.
Tre sten i lommen, og jeg kan kun bære to.|Trois pierres en poche, et je ne peux en porter que deux.
Bjerget gav mig dem. Jeg gav det min hammer.|La montagne me les a données. Je lui ai donné mon marteau.
Et kort med et kryds|Une carte avec une croix
Ask har fundet et skattekort|Ask a trouvé une carte au trésor
Grav dybt. Dybere end det.|Creuse profond. Plus profond que ça.
Ask|Ask
Kortet er ægte. Krydset er i hvert fald.|La carte est vraie. La croix, en tout cas.
Tag kortet|Prendre la carte
Jeg fandt et kryds. Jeg har for ondt i knæet til resten.|J'ai trouvé une croix. J'ai trop mal au genou pour le reste.
Kort er lette. Det er spaden, der er tung.|Les cartes sont légères. C'est la pelle qui pèse.
Du har jo lommerne fulde af kort. Så tag min pung i stedet, den er lettere.|Tu as déjà les poches pleines de cartes. Prends plutôt ma bourse, elle est plus légère.
Tag guldet|Prendre l'or
Vælg en rune|Choisis une rune
Vidar har tre runer med|Vidar a apporté trois runes
Den valgte dig. Jeg holdt bare posen.|Son choix s'est porté sur toi. Moi, je tenais juste le sac.
Vidar|Vidar
Tag én, og sæt den, hvor den passer. Brok ved, hvilke der hører sammen.|Prends-en une et sertis-la où elle va. Brok sait lesquelles vont ensemble.
Tre tegn. Kun ét af dem er dit.|Trois signes. Un seul est le tien.
Rør ikke, før du har valgt.|Ne touche à rien avant d'avoir choisi.
Alt dit er bedre, end jeg kan lave det. Tag jernstøvet i stedet.|Tout ce que tu portes est meilleur que ce que je sais faire. Prends plutôt la poussière de fer.
Tag jernstøvet|Prendre la poussière de fer
I lejren i dag|Au camp aujourd'hui
Dagens gæst|L'invité du jour
Pungen er fuld|Ta bourse est pleine
Kort|Carte
Verdenskort|Carte du monde
Find mig|Où suis-je ?
Udgang|Sortie
Dit mærke|Ton repère
Tryk på kortet for at sætte dit mærke|Touche la carte pour placer ton repère
Tryk på mærket for at fjerne det|Touche le repère pour l'enlever
Der har du ikke været endnu|Tu n'y es pas encore allé
Dertil er der ingen vej|Aucun chemin n'y mène
Brug en vejsten for at rejse|Utilise une pierre de voyage pour voyager
{0} af {1} steder fundet|{0} lieux trouvés sur {1}
Dit bytte fra sidst er samlet op|Ton butin de la dernière fois a été ramassé
{0} ting|{0} objets
Telefonen er fuld|Le téléphone est plein
Din helt kan ikke gemmes. Slet noget på telefonen, og åbn spillet igen|Ton héros ne peut pas être sauvegardé. Supprime quelque chose sur le téléphone, puis rouvre le jeu
Se den i brug|Voir en action
Uden valg|Sans choix
Afspil klippet|Lire le clip
Luk klippet|Fermer le clip
Uden|Sans
Med|Avec
Rang 5|Rang 5
Uden evnen|Sans la compétence
Med evnen|Avec la compétence
Skade i klippet|Dégâts dans le clip
Skade taget|Dégâts subis
Liv tilbage|Vie restante
Gange brugt|Utilisations
Mana at bruge|Mana disponible
Liv og mana fra drab|Vie et mana des ennemis tués
Brandskade|Dégâts de brûlure
Største combobonus|Meilleur bonus de combo
Løbefart|Vitesse de course
Skade, du tager|Dégâts que tu subis
Ventetid|Recharge
Mest liv|Vie maximale
Skade tilbage|Dégâts renvoyés
Liv i sekundet|Vie par seconde
Mana i sekundet|Mana par seconde
Mest mana|Mana maximal
Liv og mana pr. drab|Vie et mana par ennemi tué
Skade fra dem, der hjælper dig|Dégâts de tes alliés
Skade mod det, der brænder|Dégâts contre ce qui brûle
Skade mod kolde fjender|Dégâts aux ennemis refroidis
Sporet i skoven|La Piste dans la Forêt
Vaks lå ikke ved bålet i morges. Der er kun spor efter ham, ud ad porten og mod Den døde skov. Han har aldrig før forladt mig om natten. Find ham.|Rusty n'était pas près du feu ce matin. Il n'y a que ses traces, elles passent la porte et vont vers la Forêt morte. Il ne m'avait jamais quitté la nuit. Retrouve-le.
Han valgte dig. Det gør han kun én gang.|Son choix s'est porté sur toi. Il ne fait ça qu'une fois.
Følg sporene efter Vaks|Suis les traces de Rusty
Gå hen til Vaks|Va voir Rusty
Hold dem væk fra Vaks|Tiens-les loin de Rusty
Tag halsbåndet|Prends le collier
Halsbåndet|Le collier
Potespor. Han har løbet, og han er ikke stoppet.|Des empreintes de pattes. Il courait, et il ne s'est pas arrêté.
Der ligger en kriger mellem rødderne. Vaks ligger hos ham og rejser sig ikke.|Un guerrier gît entre les racines. Rusty est couché près de lui et ne se lève pas.
Han vil ikke gå. Og der kommer nogen mellem træerne.|Il ne veut pas partir. Et quelque chose approche entre les arbres.
Så blev der stille. I krigerens hånd ligger et slidt halsbånd med et navn: Vaks.|Puis ce fut le silence. Dans la main du guerrier, un collier usé porte un nom : Rusty.
Noget kalder fra mørket med en død stemme. Vaks løfter hovedet.|Quelque chose appelle dans le noir, d'une voix morte. Rusty lève la tête.
Kom, lille hund. Din herre er her hos mig. Her er varmt.|Viens, petit chien. Ton maître est ici, avec moi. Il fait chaud ici.
Vaks vender ryggen til mørket og sætter sig ved din side. Fra nu af går han med dig.|Rusty tourne le dos aux ténèbres et s'assied à tes côtés. Désormais, il marche avec toi.
Der er du, gamle dreng. Kom, så får du dit bånd på igen. Han er din nu. Pas på ham, så passer han på dig.|Te voilà, mon vieux. Viens que je te remette ton collier. Il est à toi, maintenant. Veille sur lui, et il veillera sur toi.
Vaks har gøet ad kæmper. Men ikke ad høns.|Rusty a aboyé sur des géants. Mais pas sur des poules.
Vaks går med dig|Rusty t'accompagne
Han henter det guld, du løber fra|Il rapporte l'or que tu laisses derrière toi
Vaks løber til lejren|Rusty court au camp
Han sælger dit skrammel og er tilbage om et minut|Il vend ta camelote et revient dans une minute
1 ting|1 objet
Vaks er tilbage|Rusty est de retour
Vaks er på vej|Rusty est en route
Vaks er tilbage om et minut|Rusty revient dans une minute
Vaks er tilbage om {0} sekunder|Rusty revient dans {0} secondes
Send Vaks med skrammel|Envoyer Rusty vendre la camelote
Selv: ja|Tout seul : oui
Selv: nej|Tout seul : non
Vaks sælger selv, når tasken er ved at være fuld|Rusty vend tout seul quand le sac est presque plein
Sælg 1 overflødig ting for {0} guld|Vendre 1 objet superflu pour {0} or
Sælg {0} overflødige ting for {1} guld|Vendre {0} objets superflus pour {1} or
Sæt og legendariske ting, du ikke har brug for. Nye kræfter og sæt, du samler på, bliver i tasken.|Les objets d'ensemble et légendaires dont tu n'as pas besoin. Les nouveaux pouvoirs et les ensembles que tu réunis restent dans le sac.
Fortryd salget|Annuler la vente
Fortryd købet|Annuler l'achat
Købet er fortrudt|L'achat est annulé
Træk en vare herover for at købe den.|Fais glisser un article ici pour l'acheter.
Træk en ting herover for at sælge den.|Fais glisser un objet ici pour le vendre.
Læg den på ambolten|Poser sur l'enclume
Salget er fortrudt|La vente est annulée
Flyt plusser|Transférer les plus
Flyt, og tag den på for {0} guld|Transférer et équiper pour {0} or
Flyt til det, du har på, for {0} guld|Transférer sur ce que tu portes pour {0} or
De to ting bytter plusser. Bagefter kan du sælge den gamle.|Les deux objets échangent leurs plus. Ensuite, tu peux vendre l'ancien.
Plusserne er flyttet|Les plus sont transférés
Brok kan flytte +{0} over på den. Så er den bedre end det, du har på.|Brok peut transférer +{0} dessus. Il sera alors meilleur que ce que tu portes.
Ja, jeg hjælper|Oui, je t'aide
Jeg er ikke sikker endnu|Je n'en suis pas encore sûr
Oluf|Oluf
Sidsel|Sidsel
Kirsten|Kirsten
Jeppe|Jeppe
Mogens|Mogens
Hov. Du trækker vejret. Det er der ikke mange her, der gør.|Tiens. Tu respires. Ils ne sont pas nombreux, ici, à le faire.
Jeg har gravet her i fyrre år. De plejer at blive liggende.|Je creuse ici depuis quarante ans. D'habitude, ils restent couchés.
Der er stille i jorden igen. Det er sådan, jeg kan lide den.|La terre est redevenue calme. C'est comme ça que je l'aime.
Tre sten denne gang. Og så satte jeg mig på dem.|Trois pierres, cette fois. Et puis je me suis assis dessus.
Kom forbi en anden gang. Bare ikke for tidligt, hvis du forstår.|Repasse un de ces jours. Mais pas trop tôt, si tu vois ce que je veux dire.
Den tomme grav|La Tombe vide
Jeg har gravet grave her i fyrre år, og i morges var en af dem tom.|Je creuse des tombes ici depuis quarante ans, et ce matin l'une d'elles était vide.
Ingen har gravet den op. Den er skubbet op nedefra. Det var Sorte Anders, der lå i den, og ham var der ingen, der savnede.|Personne ne l'a déterrée. On l'a poussée d'en bas. C'est Anders le Noir qui y était, et lui, il ne manquait à personne.
Hans støvler har sat spor hele vejen. Vil du lægge ham ned igen?|Ses bottes ont laissé des traces tout du long. Tu veux bien le remettre en terre ?
Godt. Følg støvlerne. Han trak altid på det venstre ben.|Bien. Suis les bottes. Il a toujours traîné la jambe gauche.
Det forstår jeg godt. Jeg bliver her og holder øje med de andre.|Je comprends. Je reste ici à surveiller les autres.
Sporene går den vej. Han kan ikke være nået langt med det ben.|Les traces vont par là. Il n'a pas pu aller loin avec cette jambe.
Er det gjort? Så ruller jeg tre sten oven på ham. To var åbenbart ikke nok.|C'est fait ? Alors je roule trois pierres sur lui. Deux, ça ne suffisait pas, il faut croire.
Følg støvlesporene fra den tomme grav|Suis les traces de bottes depuis la tombe vide
Dybe spor af støvler. Det ene ben slæber efter det andet.|De profondes traces de bottes. Une jambe traîne derrière l'autre.
Sporene holder op. Han står stille og venter på nogen.|Les traces s'arrêtent. Il ne bouge pas et attend quelqu'un.
Sorte Anders|Anders le Noir
Læg Sorte Anders i jorden igen|Remets Anders le Noir en terre
Vent! Du har et sværd. Må jeg spørge dig om noget?|Attends ! Tu sais te battre. Je peux te demander quelque chose ?
Jeg går ikke længere alene. Ikke i mørke.|Je ne marche plus seule. Pas dans le noir.
Bålet brænder hele natten nu. Så kan min bror se, hvor vi bor.|Le feu brûle toute la nuit, maintenant. Comme ça, mon frère peut voir où on habite.
Jeg har lagt et sted til dig ved ilden. Det er dit, når du vil.|Je t'ai gardé une place près du feu. Elle est à toi quand tu veux.
Min bror gik ind i skoven for tre dage siden. Han hedder Anton. Hvis du møder ham, så sig, at jeg er hjemme.|Mon frère est entré dans la forêt il y a trois jours. Il s'appelle Anton. Si tu le croises, dis-lui que je suis rentrée.
Vejen hjem|Le Chemin de la Maison
Jeg har gået i ring siden i går. Vores plads ligger derovre, men der står nogen på stien, og de vender sig hver gang, jeg træder på en gren.|Je tourne en rond depuis hier. Notre campement est là-bas, mais il y a du monde sur le sentier, et ils se retournent chaque fois que je marche sur une branche.
Jeg kan godt finde vej. Jeg tør bare ikke gå den alene. Vil du gå med mig hjem?|Je connais le chemin. Je n'ose pas le faire seule, c'est tout. Tu me raccompagnes ?
Tak. Jeg går forrest. Bliv tæt på, ja?|Merci. Je passe devant. Reste près de moi, d'accord ?
Nej. Nej, det er klart. Så venter jeg, til der kommer en anden.|Non. Non, bien sûr. Alors j'attendrai quelqu'un d'autre.
Er du klar? Jeg går, når du går.|On y va ? Je pars quand tu pars.
Der er vores telt. Det står her endnu. Nu tænder jeg op, og så slukker jeg ikke igen. Tag dem her, de var min fars.|Voilà notre tente. Elle est encore debout. Je vais allumer le feu, et je ne l'éteindrai plus. Prends ça, c'était à mon père.
Følg Sidsel hjem|Raccompagne Sidsel
Bag dig! Jeg bliver her!|Derrière toi ! Je reste ici !
Min far sagde altid, at man ikke skulle tælle gravene. Jeg er nået til nitten.|Mon père disait toujours qu'il ne faut pas compter les tombes. J'en suis à dix-neuf.
Hørte du det? Nej. Det var bare vinden. Sig, at det var vinden.|Tu as entendu ? Non. C'était juste le vent. Dis-moi que c'était le vent.
Der er røg! Nej, det er tåge. Men vi er tæt på nu.|Il y a de la fumée ! Non, c'est du brouillard. Mais on y est presque.
Du der. Du har et ærligt ansigt. Det er sjældent her.|Toi, là. Tu as un visage honnête. C'est rare, par ici.
Min mand ringede deroppe i tredive år. Nu er det mig, der hører efter.|Mon mari a sonné la cloche là-haut pendant trente ans. Maintenant, c'est moi qui écoute.
Jeg ringer med den hver aften. Ét slag for ham og ét for dig.|Je la fais sonner chaque soir. Un coup pour lui et un pour toi.
Den, der lyver, ser altid på ens hænder. Husk det.|Celui qui ment regarde toujours tes mains. Souviens-t'en.
Jeppe kommer med fisk om søndagen nu. Jeg siger tak. Jeg tæller også mine skeer.|Jeppe m'apporte du poisson le dimanche, maintenant. Je dis merci. Et je compte mes cuillères.
Den lille sølvklokke|La Clochette d'argent
Min mand var klokker. Det eneste, jeg har efter ham, er en lille klokke af sølv, og i nat blev den stjålet.|Mon mari était sonneur. Tout ce qui me reste de lui, c'est une clochette d'argent, et on me l'a volée cette nuit.
Kun to har været her: Jeppe, der fisker, og Mogens, der har får. De siger begge to, at det var den anden.|Deux personnes seulement sont venues : Jeppe, qui pêche, et Mogens, qui a des moutons. Chacun dit que c'est l'autre.
En af dem lyver. Vil du finde ud af hvem?|L'un d'eux ment. Tu veux bien découvrir lequel ?
Jeppe bor nede ved dammen. Mogens går ved Hængetræet. Lyt efter det, de ikke siger.|Jeppe vit en bas, près de l'étang. Mogens est du côté de l'Arbre aux Pendus. Écoute ce qu'ils ne disent pas.
Så sidder jeg her lidt endnu. Den, der har taget den, sover nok heller ikke.|Alors je reste assise ici encore un peu. Celui qui l'a prise ne dort sans doute pas non plus.
Har du talt med dem begge to? Skynd dig ikke. En løgn bliver ringere af at vente.|Tu leur as parlé à tous les deux ? Prends ton temps. Un mensonge vieillit mal.
Hør, hvad Jeppe og Mogens siger|Écoute ce que disent Jeppe et Mogens
Mig? Jeg har siddet ved dammen og fisket hele natten! Jeg fangede ni. Mogens gik forbi med noget under kappen. Noget, der klirrede.|Moi ? J'ai pêché au bord de l'étang toute la nuit ! J'en ai pris neuf. Mogens est passé avec quelque chose sous sa cape. Quelque chose qui tintait.
Et af mine lam var væk, så jeg gik rundt med lygten hele natten. Jeg kom forbi dammen ved midnat. Der sad ingen. Mere ved jeg ikke.|Un de mes agneaux avait disparu, alors j'ai marché avec la lanterne toute la nuit. Je suis passé à l'étang à minuit. Il n'y avait personne. Je n'en sais pas plus.
Jeppes fiskegrej|Le matériel de pêche de Jeppe
Se på Jeppes fiskegrej ved dammen|Regarde le matériel de pêche de Jeppe à l'étang
En fiskestang og et tomt net. Der er spindelvæv på snøren, og nettet er knastørt.|Une canne à pêche et un filet vide. Il y a des toiles d'araignée sur la ligne, et le filet est sec comme un os.
Fortæl Kirsten, hvem der lyver|Dis à Kirsten qui ment
Du har set dem begge i øjnene nu. Hvem af dem lyver?|Tu les as regardés tous les deux dans les yeux. Lequel ment ?
Jeppe lyver|Jeppe ment
Mogens lyver|Mogens ment
Spindelvæv på snøren. Ni fisk, sagde han! Jeg gik derned, og han gav mig klokken, før jeg havde åbnet munden. Hør, hvor fint den synger.|Des toiles d'araignée sur la ligne. Neuf poissons, qu'il disait ! Je suis descendue, et il m'a rendu la clochette avant que j'ouvre la bouche. Écoute comme elle chante bien.
Det sagde jeg til Mogens, og han gik uden et ord. Næste morgen lå klokken på mit trin, og den lugtede af fisk. Det var Jeppe. Men uden dig havde han aldrig fået dårlig samvittighed.|Je l'ai dit à Mogens, et il est parti sans un mot. Le lendemain matin, la clochette était sur mon seuil, et elle sentait le poisson. C'était Jeppe. Mais sans toi, il n'aurait jamais eu de remords.
Fiskene bider ikke. De er begyndt at kigge på mig i stedet.|Les poissons ne mordent pas. Ils se sont mis à me regarder, à la place.
Der er langt til bunden af den dam. Længere, end der burde være.|Le fond de cet étang est loin. Plus loin qu'il ne devrait.
Jeg har sagt undskyld. To gange. Hun lod mig gøre det tre.|J'ai demandé pardon. Deux fois. Elle me l'a fait faire trois fois.
Nu fisker jeg faktisk. Det er meget sværere, end jeg troede.|Maintenant, je pêche vraiment. C'est bien plus dur que je ne pensais.
Jeg havde tolv får. Nu har jeg elleve og en, der ikke vil kigge på mig.|J'avais douze moutons. Maintenant, j'en ai onze, et un qui refuse de me regarder.
Hold dig fra træet derovre. Fårene gør, og de er klogere end os.|Ne t'approche pas de cet arbre, là-bas. Les moutons l'évitent, et ils sont plus malins que nous.
Lammet kom selv hjem. Det havde en klokke om halsen, som jeg ikke har givet det.|L'agneau est rentré tout seul. Il avait au cou une cloche que je ne lui ai pas donnée.
Jeg er ikke vred på Jeppe. Fårene er.|Je n'en veux pas à Jeppe. Les moutons, si.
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
Stå stille! Nej. Du er et menneske. Undskyld.|Halte ! Non. Tu es un être humain. Pardon.
Vi var seks på vagt her. De andre hørte nogen kalde.|On était six à monter la garde ici. Les autres ont entendu quelqu'un appeler.
Jeg sov i ni timer. Ni! Jeg drømte ikke engang.|J'ai dormi neuf heures. Neuf ! Je n'ai même pas rêvé.
Der er stadig nogen, der kalder derude. Jeg har lært at synge højere.|Quelqu'un appelle encore, là-bas. J'ai appris à chanter plus fort.
Ingen er kommet for at afløse mig. Men du kom. Det tæller.|Personne n'est venu me relever. Mais toi, te voilà. Ça compte.
Jeg har ikke sovet i tre nætter. Vi var seks, der passede ilden her, og nu er der kun mig.|Je n'ai pas dormi depuis trois nuits. On était six à garder le feu, et il ne reste que moi.
Går den ud, kommer de helt ind på vejen. Holder jeg øjnene åbne, begynder jeg at kende dem.|S'il s'éteint, ils viennent jusque sur la route. Si je garde les yeux ouverts, je commence à les reconnaître.
Vil du tage den ene nat? Bare den ene. Så jeg kan lukke øjnene.|Tu prendrais une nuit ? Juste une. Pour que je puisse fermer les yeux.
Bålet er klar deroppe. Tænd det, og bliv ved det, til solen står op. Hvis nogen kalder på dig, så er det ikke mig.|Le feu est prêt, là-haut. Allume-le et reste auprès jusqu'au lever du soleil. Si quelqu'un t'appelle, ce n'est pas moi.
Nej, det er i orden. Jeg står her jo alligevel.|Non, ce n'est rien. De toute façon, je suis là.
Bålet ligger lidt nord for os. Jeg lover at sove, hvis du lover at blive.|Le feu est un peu au nord d'ici. Je promets de dormir si tu promets de rester.
Er det morgen? Er det virkelig morgen? Du stod der hele natten. Giv mig dit våben et øjeblik, så sliber jeg det. Det er det eneste, jeg kan gøre godt.|C'est le matin ? C'est vraiment le matin ? Tu as veillé toute la nuit. Donne-moi ton arme un instant, je vais l'affûter. C'est la seule chose que je fasse bien.
Vagtbålet|Le feu de garde
Tænd vagtbålet, og hold det i gang, til det bliver morgen|Allume le feu de garde et entretiens-le jusqu'au matin
Ilden tager fat. Skoven bliver mørkere rundt om den, og noget begynder at gå.|Le feu prend. La forêt s'assombrit autour, et quelque chose se met en marche.
Der er lys mellem stammerne. De går hjem, én efter én.|Il y a de la lumière entre les troncs. Ils rentrent chez eux, un par un.
Hallo? Er du virkelig? Sig noget, som skoven ikke ville sige.|Il y a quelqu'un ? Tu existes vraiment ? Dis quelque chose que la forêt ne dirait pas.
Jeg kan se vejen herfra. Det er bare benene, der ikke vil.|Je vois la route d'ici. Ce sont juste mes jambes qui refusent.
Er hun hjemme? Så ved jeg, hvilken vej jeg skal gå.|Elle est rentrée ? Alors je sais de quel côté aller.
Jeg bliver her, til benet kan bære. Så går jeg efter røgen.|Je reste ici jusqu'à ce que ma jambe me porte. Ensuite, je suivrai la fumée.
Skoven kalder stadig med Sidsels stemme. Men nu ved jeg, at den lyver.|La forêt appelle toujours avec la voix de Sidsel. Mais maintenant, je sais qu'elle ment.
Et ord til Sidsel|Un Mot pour Sidsel
Jeg gik ind efter brænde, og så hørte jeg min søster kalde. Dybere og dybere inde. Men det var ikke hende.|J'étais allé chercher du bois, et j'ai entendu ma sœur appeler. De plus en plus loin. Mais ce n'était pas elle.
Nu er mit ben brækket, og Sidsel tror nok, jeg er død. Hun er et sted på Gravmarken.|Maintenant, j'ai la jambe cassée, et Sidsel doit me croire mort. Elle est quelque part dans les Champs des Tombes.
Vil du finde hende og sige, at jeg lever? Giv hende mit tørklæde, ellers tror hun ikke på det.|Tu veux bien la trouver et lui dire que je suis en vie ? Donne-lui mon écharpe, sinon elle n'y croira pas.
Tak. Hun tæller grave, når hun er bange. Så ved du, hvem hun er.|Merci. Elle compte les tombes quand elle a peur. C'est à ça que tu la reconnaîtras.
Nej. Du har dit eget at gå efter. Det forstår jeg.|Non. Tu as ta propre route. Je comprends.
Fandt du hende? Sidsel. Hun er på Gravmarken, uden for skoven.|Tu l'as trouvée ? Sidsel. Elle est dans les Champs des Tombes, hors de la forêt.
Hun græd? Så er hun sur på mig. Det er godt. Det er rigtig godt.|Elle a pleuré ? Alors elle est fâchée contre moi. C'est bien. C'est vraiment bien.
Giv Antons tørklæde til Sidsel på Gravmarken|Donne l'écharpe d'Anton à Sidsel dans les Champs des Tombes
Det tørklæde har jeg selv strikket. Hvor har du det fra?|Cette écharpe, c'est moi qui l'ai tricotée. D'où tu la tiens ?
Lever han? Lever han!? Det fjols. Det kæmpestore, dumme fjols. Sig, at jeg venter med maden.|Il est vivant ? Il est vivant ! L'idiot. Le grand, l'énorme idiot. Dis-lui que je l'attends pour manger.
Han kommer, når benet kan bære|Il viendra quand sa jambe le portera
Hører du det? Der. Nu er det der igen.|Tu entends ? Là. Ça recommence.
Vi brændte kul, min mand og jeg. Skoven gav, og vi tog ikke for meget.|On faisait du charbon de bois, mon mari et moi. La forêt donnait, et on ne prenait pas trop.
Her er så stille om natten nu. Jeg troede, jeg ville savne det. Det gør jeg ikke.|C'est si calme, la nuit, maintenant. Je croyais que ça me manquerait. Non.
Jeg tænder milen igen i morgen. Han ville have skældt mig ud for at vente så længe.|Demain, je rallume la meule. Il m'aurait grondée d'avoir attendu si longtemps.
Stemmen i træerne|La Voix dans les Arbres
Min mand døde i efteråret. Jeg vaskede ham selv, og jeg lagde ham selv i jorden.|Mon mari est mort à l'automne. Je l'ai lavé moi-même, et je l'ai mis en terre moi-même.
Men hver nat går han rundt derude og kalder på mig. Han siger, at han fryser. Han siger, at jeg skal komme.|Mais chaque nuit, il rôde là-bas et m'appelle. Il dit qu'il a froid. Il dit de venir.
Det er ikke ham. Jeg ved det godt. Få det til at holde op, før jeg går derud alligevel.|Ce n'est pas lui. Je le sais bien. Fais que ça cesse, avant que j'y aille quand même.
Det går fra min dør og ind mellem træerne. Sporene er for store til at være hans.|Ça part de ma porte et ça s'enfonce entre les arbres. Les traces sont trop grandes pour être les siennes.
Så stopper jeg voks i ørerne en nat til.|Alors je me boucherai les oreilles avec de la cire une nuit de plus.
Det kaldte lige igen. Med hans stemme. Det er ikke hans ord, men det er hans stemme.|Ça vient d'appeler encore. Avec sa voix. Ce ne sont pas ses mots, mais c'est sa voix.
Det holdt op midt i mit navn. Så er han død nu. Rigtig død. Tak. Tag hans ring, den skal ikke ligge i en skuffe.|Ça s'est arrêté au milieu de mon nom. Alors il est mort, maintenant. Vraiment mort. Merci. Prends son anneau, il n'a rien à faire dans un tiroir.
Følg sporene fra Rikkes dør|Suis les traces depuis la porte de Rikke
Kolde spor i mosset. De går frem og tilbage foran døren, før de går ind i skoven.|Des traces froides dans la mousse. Elles vont et viennent devant la porte avant d'entrer dans la forêt.
Rikke, siger nogen mellem træerne. Rikke, her er så koldt.|« Rikke », dit quelqu'un entre les arbres. « Rikke, il fait si froid ici. »
Efterligneren|L'Imitateur
Få Efterligneren til at tie|Fais taire l'Imitateur
Tys. Hør. Der var den. Den synger lidt falsk om eftermiddagen.|Chut. Écoute. Le voilà. Il chante un peu faux l'après-midi.
Fuglene her kan hele sange. De har dem fra os. Eller også er det omvendt.|Les oiseaux d'ici connaissent des chansons entières. Ils les tiennent de nous. Ou alors c'est l'inverse.
Jeg behøver ikke gå længere. Det er rart at være kommet frem.|Je n'ai plus besoin de marcher. C'est bon d'être arrivée.
Vi sad lige her. Han holdt min hånd og sang så falsk, at fuglene fløj op.|On était assis juste ici. Il me tenait la main et chantait si faux que les oiseaux se sont envolés.
Sæt dig. Man kan sagtens redde verden om fem minutter.|Assieds-toi. On peut très bien sauver le monde dans cinq minutes.
En gang til|Une Dernière Fois
Jeg er 81 år, og jeg vil gerne se det sted, hvor jeg blev friet til. Bare en gang til.|J'ai 81 ans, et j'aimerais revoir l'endroit où on m'a demandée en mariage. Juste une fois encore.
Der er ikke ret langt. Men rødderne er begyndt at gribe ud efter folk, og jeg er ikke så hurtig, som jeg var.|Ce n'est pas bien loin. Mais les racines se sont mises à attraper les gens, et je ne suis plus aussi rapide qu'avant.
Du behøver ikke bære mig. Du skal bare gå ved siden af.|Tu n'as pas à me porter. Il te suffit de marcher à côté.
Så går vi. Du må gerne nynne. Jeg siger ikke noget, hvis det er falsk.|Alors allons-y. Tu peux fredonner. Je ne dirai rien si c'est faux.
Selvfølgelig. Du er ung. Du har travlt.|Bien sûr. Tu es jeune. Tu n'as pas de temps à perdre.
Nå, er du klar til en lille tur med en gammel dame?|Alors, une petite promenade avec une vieille dame ?
Her var det. Lige her. Tak, fordi du gik langsomt. Nu skal jeg lære dig noget, han lærte mig: Man rammer bedst, når man ikke skynder sig.|C'était ici. Juste ici. Merci d'avoir marché lentement. Je vais t'apprendre une chose qu'il m'a apprise : on frappe mieux quand on ne se presse pas.
Følg Dagny til det sted, hun husker|Accompagne Dagny jusqu'au lieu de son souvenir
Åh, nu kommer de. Tag du dem. Jeg holder øje.|Oh, les voilà. Occupe-toi d'eux. Je fais le guet.
Han hed Aksel. Han var en elendig danser. Det var derfor, jeg lagde mærke til ham.|Il s'appelait Aksel. C'était un danseur épouvantable. C'est pour ça que je l'ai remarqué.
Vi havde 52 år. Folk siger, det er længe. Det er det ikke.|On a eu 52 ans. Les gens disent que c'est long. Non.
Jeg kan lugte det. Skovmærker. Så er vi der næsten.|Je le sens. De l'aspérule. On y est presque.
Gå ikke så hårdt! De kan mærke det gennem jorden.|Ne marche pas si fort ! Ils le sentent à travers la terre.
En bi ved altid, hvor den bor. Det er mere, end man kan sige om folk.|Une abeille sait toujours où elle habite. On ne peut pas en dire autant des gens.
De summer igen. Hør! Det er den bedste sang i hele skoven.|Elles bourdonnent de nouveau. Écoute ! C'est la plus belle chanson de toute la forêt.
Jeg har fortalt bierne om dig. Det skal man. Ellers bliver de fornærmede.|J'ai parlé de toi aux abeilles. Il le faut. Sinon, elles se vexent.
De tavse bier|Les Abeilles muettes
Mine bier er holdt op med at summe. De lever, men de sidder helt stille i stadet og venter på noget.|Mes abeilles ont cessé de bourdonner. Elles sont vivantes, mais elles restent immobiles dans la ruche et attendent quelque chose.
Jeg har tre stader ude i skoven, og jeg er for tyk til at løbe, hvis noget kommer efter mig.|J'ai trois ruches dans la forêt, et je suis trop gros pour courir si quelque chose me poursuit.
Vil du kigge i dem og finde ud af, hvad de er bange for?|Tu veux bien y jeter un œil et découvrir ce qui leur fait peur ?
Bank på først. Man skal altid banke på.|Frappe d'abord. Il faut toujours frapper.
Nej, nej. De er vant til at vente. Det er jeg også.|Non, non. Elles ont l'habitude d'attendre. Moi aussi.
Tre stader. Bank på, kig ned, og vær høflig.|Trois ruches. Frappe, regarde dedans et reste aimable.
Den åd altså honningen og lyttede til dem imens? Hvor er det uhyggeligt. Her, tag det her. Det sad i den ene bistade, og bierne har ikke brug for det.|Il mangeait donc le miel en les écoutant ? Ça fait froid dans le dos. Tiens, prends ça. C'était coincé dans une des ruches, et les abeilles n'en ont pas besoin.
Bistade|Ruche
Kig i Malthes bistader|Regarde dans les ruches de Malthe
Stadet er fuldt af bier. Ingen af dem rører sig. De sidder alle sammen med hovedet den samme vej.|La ruche est pleine d'abeilles. Aucune ne bouge. Elles ont toutes la tête tournée du même côté.
Honningen er væk. Der er mærker efter klør i vokset.|Le miel a disparu. Il y a des marques de griffes dans la cire.
Her er bunden revet ud. Noget stort har gravet sig ind nedefra, og det er her endnu.|Ici, le fond est arraché. Quelque chose de gros a creusé par en dessous, et c'est encore là.
Vokstanden|Dent-de-Cire
Fæld Vokstanden|Abats Dent-de-Cire
Har du et øjeblik? Jeg har tre mænd og fire historier.|Tu as un moment ? J'ai trois hommes et quatre histoires.
Man tæller sine folk, når de går ned, og når de kommer op. Det er hele arbejdet.|On compte ses gens quand ils descendent, et quand ils remontent. C'est tout le travail.
Nøglen hænger om min hals nu. Den vejer mere, end man skulle tro.|La clé pend à mon cou, maintenant. Elle pèse plus qu'on ne croirait.
Alle fire spiser ved det samme bord igen. De taler ikke. Men de spiser.|Ils mangent de nouveau tous les quatre à la même table. Ils ne parlent pas. Mais ils mangent.
Den låste skakt|Le Puits verrouillé
Nogen låste skakten i går aftes, mens en af mine folk stadig var dernede. Han bankede på hele natten.|Quelqu'un a verrouillé le puits hier soir alors qu'un de mes gars était encore en bas. Il a cogné toute la nuit.
Bo, Gorm og Tage havde nøglen imellem sig. To af dem fortæller mig sandheden, og én gør ikke.|Bo, Gorm et Tage avaient la clé. Deux me disent la vérité, et un non.
Jeg kan ikke se det på dem. De er alle tre sorte i hovedet. Kan du?|Ça ne se voit pas sur eux. Ils ont tous les trois la figure noire de suie. Et toi, tu le vois ?
Spørg dem, hvem der gik først. Det er altid der, det går galt for dem.|Demande-leur qui est parti le premier. C'est toujours là qu'ils se trompent.
Fint. Så bliver skakten lukket, til jeg ved det.|Très bien. Le puits restera fermé jusqu'à ce que je sache.
Bo, Gorm og Tage. To taler sandt. Tal med dem alle tre, før du siger noget.|Bo, Gorm et Tage. Deux disent vrai. Parle aux trois avant de te prononcer.
Hør, hvad Bo, Gorm og Tage siger|Écoute ce que disent Bo, Gorm et Tage
Jeg gik først. Jeg hængte nøglen på krogen, og så gik jeg. Spørg Gorm, han var der hele aftenen.|Je suis parti le premier. J'ai accroché la clé, et je suis parti. Demande à Gorm, il est resté toute la soirée.
Mig? Jeg gik tidligt. Min ryg er ikke, hvad den har været. Da jeg gik, sad Tage og Bo der begge to.|Moi ? Je suis parti tôt. Mon dos n'est plus ce qu'il était. Quand je suis parti, Tage et Bo étaient encore là tous les deux.
Gorm gik først, med hånden på ryggen. Så gik jeg. Jeg så ikke nogen nøgle på nogen krog.|Gorm est parti le premier, la main dans le dos. Puis moi. Je n'ai vu aucune clé accrochée.
Fortæl Kasper, hvem der lyver|Dis à Kasper qui ment
Nå? Hvem af dem låste døren?|Alors ? Lequel a verrouillé la porte ?
Bo lyver|Bo ment
To mod én om, hvem der gik først. Ja. Han græd, da jeg spurgte. Han troede, skakten var tom, og bagefter turde han ikke sige det. Nu skal han bære lampen for os alle i en måned.|Deux contre un sur celui qui est parti le premier. Oui. Il a pleuré quand j'ai demandé. Il croyait le puits vide, et après, il n'a pas osé le dire. Il portera la lampe pour nous tous pendant un mois.
Gorm lyver|Gorm ment
Det sagde jeg højt ved bordet. Så rejste Bo sig og lagde nøglen foran mig. Han ville ikke lade en anden tage den. Så du fik sandheden frem alligevel.|Je l'ai dit tout haut à table. Alors Bo s'est levé et a posé la clé devant moi. Il ne voulait pas qu'un autre soit accusé à sa place. Tu as donc quand même fait sortir la vérité.
Tage lyver|Tage ment
Vil du op mod skoven igen? Så er der noget, jeg gerne vil spørge om.|Tu repars vers la forêt ? Alors j'aimerais te demander quelque chose.
Asken lægger sig på alt. Jeg er holdt op med at tørre den af.|La cendre se pose sur tout. J'ai arrêté de l'essuyer.
Rikke skriver ikke breve. Hun sender kul. Det er sådan, hun siger det.|Rikke n'écrit pas de lettres. Elle envoie du charbon. C'est sa façon de le dire.
Jeg rejser hjem til hende, når vejen er fri. Det har jeg sagt højt nu, så er det sandt.|Je rentrerai chez elle quand la route sera libre. Je l'ai dit tout haut, alors c'est vrai.
Ni års tavshed|Neuf Ans de Silence
Min søster Rikke bor i Den døde skov. Vi har ikke talt sammen i ni år, og jeg kan ikke længere huske hvorfor.|Ma sœur Rikke vit dans la Forêt morte. On ne s'est pas parlé depuis neuf ans, et je ne sais plus pourquoi.
Jeg skrev et brev til hende. Så brændte vognen, og kisten med brevet ligger et sted derude i slaggen.|Je lui ai écrit une lettre. Puis le chariot a brûlé, et le coffre avec la lettre est quelque part là-bas, dans les scories.
Vil du finde det og give det til hende? Hun må gerne brænde det. Bare hun læser det først.|Tu veux bien la retrouver et la lui donner ? Elle peut la brûler. Pourvu qu'elle la lise d'abord.
Der er en lille due på låget. Den har Rikke skåret, dengang vi var børn.|Il y a une petite colombe sur le couvercle. Rikke l'a sculptée quand on était petites.
Nej. Man kan jo ikke bede fremmede om alt.|Non. On ne peut pas tout demander à des inconnus.
Kisten først, og så Rikke. Hun bor ved kulmilerne i Den døde skov.|Le coffre d'abord, puis Rikke. Elle vit près des meules à charbon, dans la Forêt morte.
Læste hun det? Hele vejen til bunden? Så sov jeg ikke for ingenting i nat.|Elle l'a lue ? Jusqu'au bout ? Alors je n'ai pas passé une nuit blanche pour rien.
Kisten med duen|Le coffre à la colombe
Find kisten med Regitses brev|Trouve le coffre avec la lettre de Regitse
Låget er svedet, men duen er der endnu. Brevet er tørt.|Le couvercle est roussi, mais la colombe est toujours là. La lettre est sèche.
Giv brevet til Rikke i Den døde skov|Donne la lettre à Rikke dans la Forêt morte
Den due har jeg skåret. Giv mig det.|C'est moi qui ai sculpté cette colombe. Donne.
Hun skriver, at det var hendes skyld. Det var det ikke. Det var min. Det har jeg vidst i ni år.|Elle écrit que c'était sa faute. Non. C'était la mienne. Je le sais depuis neuf ans.
Hun venter på dig i asken|Elle t'attend dans la cendre
Jeg har ikke gjort noget. Hvorfor kigger du sådan på mig?|Je n'ai rien fait. Pourquoi tu me regardes comme ça ?
Jeg bærer lampen. Alle kan se mig nu. Det er meningen.|Je porte la lampe. Tout le monde me voit, maintenant. C'est le but.
Han dernede har tilgivet mig. Jeg er ikke færdig med at gøre det selv.|Celui d'en bas m'a pardonné. Moi, je n'ai pas encore fini de me pardonner.
Fyrre år med hakke. Ryggen husker hvert eneste af dem.|Quarante ans de pioche. Mon dos se souvient de chacun.
Jeg sagde det jo. Jeg gik tidligt. Det gør jeg altid.|Je l'avais dit. Je suis parti tôt. Comme toujours.
Hvis du finder en god ryg derude, så tag den med til mig.|Si tu trouves un bon dos par là, rapporte-le-moi.
Jeg siger ikke mere, end jeg bliver spurgt om.|Je n'en dis pas plus qu'on ne m'en demande.
Du spurgte ordentligt. Det gør ikke mange.|Tu as demandé poliment. C'est rare.
Skakten er åben igen. Jeg går ned som den første nu og op som den sidste.|Le puits est rouvert. Maintenant, je descends le premier et je remonte le dernier.
Vil du over? Nej? Godt. Jeg sejler ikke mere.|Tu veux traverser ? Non ? Tant mieux. Je ne navigue plus.
Vandet her har ingen bund. Jeg har målt efter. Snoren kom op med en knude på.|L'eau n'a pas de fond, ici. J'ai mesuré. La ligne est remontée avec un nœud.
Jeg sejler igen. Men kun om dagen. Og jeg tæller støvlerne.|Je navigue de nouveau. Mais seulement le jour. Et je compte les bottes.
Oluf har sendt mig en sten. Der står "Tak" på den. Han er ikke meget for ord.|Oluf m'a envoyé une pierre. Il y a écrit « Merci » dessus. Ce n'est pas un bavard.
Den tredje passager|Le Troisième Passager
I tirsdags satte jeg to mand over. Da jeg lagde til, steg der tre af.|Mardi dernier, j'ai fait traverser deux hommes. Quand j'ai accosté, il en est descendu trois.
Den tredje betalte. To mønter, helt kolde. Det var først bagefter, jeg så, hvad det er for nogle. Det er dem, man lægger på de dødes øjne.|Le troisième a payé. Deux pièces, glacées. C'est après que j'ai vu ce que c'était. Celles qu'on pose sur les yeux des morts.
Find ham, før han skal tilbage igen. Og tag mønterne med dig. Jeg vil ikke have dem.|Trouve-le avant qu'il veuille faire le retour. Et emporte les pièces. Je n'en veux pas.
Han drypper stadig. Følg det våde.|Il dégouline encore. Suis ce qui est mouillé.
Så håber jeg, han tager en anden færge.|Alors j'espère qu'il prendra un autre bac.
To mønter, og de bliver aldrig varme. Find ham, der betalte.|Deux pièces, et elles ne se réchauffent jamais. Trouve celui qui a payé.
Tog graveren dem? Så skylder jeg både dig og ham en tur over. Den dag I tør.|Le fossoyeur les a prises ? Alors je vous dois une traversée, à toi et à lui. Le jour où vous oserez.
Følg de våde spor fra færgen|Suis les traces mouillées depuis le bac
Våde fodspor. De bliver ikke tørre, og de bliver ikke mindre.|Des empreintes mouillées. Elles ne sèchent pas, et elles ne s'effacent pas.
Han står med ryggen til og kigger ud over vandet.|Il te tourne le dos et regarde l'eau.
Send den tredje passager tilbage|Renvoie le troisième passager d'où il vient
Han synker uden en lyd. Mønterne i din lomme er blevet varme.|Il s'enfonce sans un bruit. Dans ta poche, les pièces sont devenues chaudes.
Giv mønterne til graveren Oluf på Gravmarken|Donne les pièces au fossoyeur Oluf dans les Champs des Tombes
De mønter kender jeg. Dem lagde jeg selv, for syv år siden. På en mand, der druknede.|Ces pièces, je les connais. C'est moi qui les ai posées, il y a sept ans. Sur un noyé.
Så er det altså ham. Han hed Klemens, og han skyldte alle penge. Tænk, at han betalte til sidst.|C'est donc lui. Il s'appelait Klemens, et il devait de l'argent à tout le monde. Dire qu'il a fini par payer.
Læg dem tilbage, hvor de hører til|Remets-les là où est leur place
Bliv på det faste! Godt. Du lytter. Det er der ikke mange, der gør.|Reste sur la terre ferme ! Bien. Tu écoutes. C'est rare.
Mosen tager en støvle om året. Den plejer at nøjes med det.|La tourbière prend une botte par an. D'habitude, elle s'en contente.
Tre lys i nat. Tre lys i går. Ingen er gået forkert.|Trois lumières cette nuit. Trois lumières hier. Personne ne s'est perdu.
Lygtemændene er fornærmede. Det kan de sagtens være.|Les feux follets sont vexés. Grand bien leur fasse.
De rigtige lys|Les Vraies Lumières
Min mor tændte lygterne herude, og hendes mor før hende. Så folk kan se, hvor jorden holder.|Ma mère allumait les lanternes ici, et sa mère avant elle. Pour que les gens voient où le sol tient.
Nu er tre af dem gået ud, og andre lys er begyndt at danse derude. De viser også vej. Bare ikke hjem.|Maintenant, trois sont éteintes, et d'autres lumières se sont mises à danser là-bas. Elles aussi montrent un chemin. Mais pas celui de la maison.
Vil du tænde mine tre? Jeg kan ikke gå fra den sidste.|Tu veux bien allumer mes trois ? Je ne peux pas quitter la dernière.
Gå efter det, der står stille. Alt, der danser, vil have dig i vandet.|Va vers ce qui ne bouge pas. Tout ce qui danse te veut dans l'eau.
Så bliver jeg stående ved den her. Én er bedre end ingen.|Alors je reste près de celle-ci. Une, c'est mieux que rien.
Tre lygter. Dem, der står stille. Husk det.|Trois lanternes. Celles qui ne bougent pas. Souviens-t'en.
Jeg kan se dem alle tre herfra. Det har jeg ikke kunnet siden min mor. Tag hendes kappe. Den har holdt mosen ude i tres år.|Je les vois toutes les trois d'ici. Ça ne m'était pas arrivé depuis ma mère. Prends sa cape. Elle a tenu la tourbière à distance pendant soixante ans.
Slukket lygte|Lanterne éteinte
Tænd Bentes tre lygter|Allume les trois lanternes de Bente
Lygten tænder. Ude i mørket slukker et andet lys.|La lanterne s'allume. Dans le noir, une autre lumière s'éteint.
Nu er der to, der står stille. De andre danser hurtigere.|Il y en a deux qui ne bougent plus. Les autres dansent plus vite.
Den sidste brænder. Mosen bliver mørk rundt om dem, og for første gang kan du se stien.|La dernière brûle. La tourbière s'assombrit autour d'elles, et pour la première fois tu vois le sentier.
Velkommen til min butik! Den er tom. Men velkommen!|Bienvenue dans ma boutique ! Elle est vide. Mais bienvenue !
Alt kan sælges. Jeg solgte engang en skygge. Han kom aldrig igen for at klage.|Tout peut se vendre. Un jour, j'ai vendu une ombre. Le client n'est jamais revenu se plaindre.
Forretningen går strålende! Jeg har solgt en krukke. Til mig selv.|Les affaires marchent du tonnerre ! J'ai vendu une jarre. À moi-même.
Bente sendte mig et par støvler. Den ene er stadig våd. Fin kone.|Bente m'a envoyé une paire de bottes. L'une est encore mouillée. Une femme bien.
En ærlig handel|Un Marché honnête
Røverne tog alt, hvad jeg havde. Det gør ikke noget. Jeg havde også snydt mig til det meste.|Les brigands m'ont pris tout ce que j'avais. Ce n'est pas grave. J'en avais escroqué la plus grande partie.
Men tre krukker olie var bestilt. Af en kvinde ved navn Bente, ude i Tågemosen. Hun betalte på forhånd, og hun stolede på mig!|Mais trois jarres d'huile étaient commandées. Par une certaine Bente, là-bas dans la Tourbière des Brumes. Elle a payé d'avance, et elle m'a fait confiance !
Det har ingen gjort før. Vil du skaffe krukkerne og give hende dem? Jeg vil så nødig vænne hende af med det.|Personne n'avait jamais fait ça. Tu veux bien récupérer les jarres et les lui porter ? Je m'en voudrais de lui faire perdre cette habitude.
Fremragende! De kan ikke bære langt i den varme. Krukkerne står nok, hvor røverne blev trætte.|Excellent ! Ils n'ont pas pu les porter loin par cette chaleur. Les jarres doivent être là où les brigands se sont fatigués.
Forstår jeg! Jeg ville også sige nej. Jeg er her, hvis du bliver klogere.|Je comprends ! Moi aussi, je dirais non. Je suis là si tu deviens plus sage.
Tre krukker til Bente i Tågemosen. Og sig, at jeg ikke har drukket af dem.|Trois jarres pour Bente, dans la Tourbière des Brumes. Et dis-lui que je n'ai pas bu dedans.
Gav hun dig hånden? Og sagde tak? Til mig? Jeg må sætte mig ned.|Elle t'a serré la main ? Et elle a dit merci ? À moi ? Il faut que je m'asseye.
Krukke med olie|Jarre d'huile
Find Selims krukker med olie|Trouve les jarres d'huile de Selim
Proppen sidder i endnu. Der står "Bente" på den med pæn skrift.|Le bouchon est encore en place. « Bente » y est écrit d'une belle écriture.
Endnu en. Nogen har prøvet at drikke af den og fortrudt.|Encore une. Quelqu'un a essayé d'en boire et l'a regretté.
Det var den sidste. De er tunge, og de dufter af rosmarin.|C'était la dernière. Elles sont lourdes et sentent le romarin.
Giv olien til Bente i Tågemosen|Porte l'huile à Bente dans la Tourbière des Brumes
Tre krukker? Han skyldte mig tre, og her er tre. Så skylder jeg min nabo en undskyldning. Hun sagde, han ville stikke af.|Trois jarres ? Il m'en devait trois, et en voilà trois. Alors je dois des excuses à ma voisine. Elle disait qu'il filerait.
Med det her kan jeg holde lygterne tændt til foråret. Sig ham tak. Rigtig tak.|Avec ça, je garde les lanternes allumées jusqu'au printemps. Dis-lui merci. Un vrai merci.
Det skal jeg nok|Je n'y manquerai pas
Har du vand? Nej, behold det. Jeg spurgte bare for at se dit ansigt.|Tu as de l'eau ? Non, garde-la. Je demandais juste pour voir ton visage.
Vand siger aldrig, hvor det er. Man skal lytte efter fluerne.|L'eau ne dit jamais où elle est. Il faut écouter les mouches.
Drik, før du går. Det er ikke til salg. Det er bare til at drikke.|Bois avant de partir. Elle n'est pas à vendre. Elle est juste à boire.
I nat kom der en ræv og drak. Så er stedet godkendt.|Cette nuit, un renard est venu boire. L'endroit est donc approuvé.
Jeg fylder en krukke til hver, der ikke kom med. Det tager tid.|Je remplis une jarre pour chacun de ceux qui ne sont pas arrivés. Ça prend du temps.
Vand for enden|De l'Eau au Bout
Vi var ni, der gik efter vandet. Min mor tegnede vejen i sandet for mig, da jeg var lille, og jeg har den stadig i hovedet.|On était neuf à chercher l'eau. Ma mère m'a dessiné le chemin dans le sable quand j'étais petite, et je l'ai encore en tête.
Jeg er den eneste, der kan finde derhen. Og jeg er den eneste, der er tilbage.|Je suis la seule à savoir y aller. Et je suis la seule qui reste.
Gå med mig. Hvis vandet er der, var det ikke for ingenting.|Viens avec moi. Si l'eau est là, ce n'était pas pour rien.
Kom. Gå i mine spor. Sandet er ikke lige venligt alle steder.|Viens. Marche dans mes pas. Le sable n'est pas partout aussi gentil.
Så går jeg, når månen er oppe. Eller også går jeg ikke.|Alors je partirai quand la lune sera levée. Ou je ne partirai pas.
Jeg har vejen i hovedet. Bliv ved mig, så har du den også.|J'ai le chemin en tête. Reste avec moi, et tu l'auras aussi.
Vand. Det er her. Mor, det er her! Drik. Drik først, du. Og tag de her. Ni par støvler, og kun ét par ben til dem.|De l'eau. Elle est là. Maman, elle est là ! Bois. Bois en premier, toi. Et prends ça. Neuf paires de bottes, et une seule paire de jambes pour les porter.
Følg Nadia til vandet|Accompagne Nadia jusqu'à l'eau
De har ventet på os. Jeg bliver stående!|Ils nous attendaient. Je ne bouge pas d'ici !
Tre klitter, så en sort sten. Så til højre. Så tæller man til hundrede.|Trois dunes, puis une pierre noire. Puis à droite. Puis on compte jusqu'à cent.
Min bror gik her sidste år. Han kom til den sorte sten.|Mon frère est passé par ici l'an dernier. Il est arrivé jusqu'à la pierre noire.
Vent. Kan du høre det? Fluer!|Attends. Tu entends ? Des mouches !
Kan du læse? Det er ikke for at være uhøflig. Det er vigtigt.|Tu sais lire ? Je ne veux pas être impoli. C'est important.
Sandet dækker alt. Det er ikke ondt. Det er bare grundigt.|Le sable recouvre tout. Il n'est pas méchant. Il est juste minutieux.
Hører du? Ingenting. Det er sådan, det skal lyde.|Tu entends ? Rien. C'est comme ça que ça doit sonner.
Jeg siger de tre navne hver aften. Det tager et øjeblik. Et øjeblik er nok.|Je dis les trois noms chaque soir. Ça prend un instant. Un instant suffit.
Tre navne|Trois Noms
Der ligger tre herude, som ingen har sagt navnet på i tusind år. Når ingen siger ens navn, sover man uroligt.|Trois reposent ici, dont personne n'a dit le nom depuis mille ans. Quand personne ne dit ton nom, tu dors mal.
Mine øjne er væk. Jeg kan ikke længere læse, hvad der står på stenene.|Mes yeux sont partis. Je n'arrive plus à lire ce qui est écrit sur les pierres.
Gå ud til dem. Tør sandet af, og sig navnene højt. Det er alt. Det er ikke en kamp. Det er bare venligt.|Va les voir. Essuie le sable et dis les noms à voix haute. C'est tout. Ce n'est pas un combat. C'est juste gentil.
Sig dem langsomt. De er ikke vant til at blive kaldt på.|Dis-les lentement. Ils n'ont pas l'habitude qu'on les appelle.
De har ventet i tusind år. De kan godt vente på dig.|Ils ont attendu mille ans. Ils peuvent bien t'attendre.
Tre sten i sandet. Tør dem af, og læs højt.|Trois pierres dans le sable. Essuie-les et lis à voix haute.
Jeg hørte dem svare. Du gjorde ikke? Det kommer. Lad mig lægge hånden på din pande. Sådan. Nu er der plads til lidt mere derinde.|Je les ai entendus répondre. Pas toi ? Ça viendra. Laisse-moi poser la main sur ton front. Voilà. Maintenant, il y a un peu plus de place là-dedans.
Sten med et navn|Pierre gravée d'un nom
Læs de tre navne højt|Lis les trois noms à voix haute
"Menat, som bagte brød." Vinden lægger sig et øjeblik.|« Menat, qui cuisait le pain. » Le vent tombe un instant.
"Senu, som var bange for mørket." Sandet på stenen er varmt.|« Senu, qui avait peur du noir. » Le sable sur la pierre est chaud.
"Ipi, tre år." Der står ikke mere. Det behøver der heller ikke.|« Ipi, trois ans. » Rien d'autre n'est écrit. Il n'en faut pas plus.
Pas på fødderne! Der er noget i vandkanten, og det er sultent.|Gare à tes pieds ! Il y a quelque chose au bord de l'eau, et ça a faim.
Havet giver, og havet tager. For tiden tager det mest.|La mer donne, et la mer prend. En ce moment, elle prend surtout.
Fik du set det? Tre torsk! Tre rigtige torsk!|Tu as vu ça ? Trois morues ! Trois vraies morues !
Jeg har hængt kloen over døren. Børnene tror, jeg selv gjorde det. Lad dem tro det.|J'ai accroché la pince au-dessus de la porte. Les enfants croient que c'est moi qui l'ai eu. Qu'ils le croient.
Gamle Klo|Vieille Pince
Tre net har den klippet i stykker. Tre! Og i går tog den min båds ror, bare for at drille.|Elle m'a découpé trois filets. Trois ! Et hier, elle a pris le gouvernail de ma barque, juste pour m'embêter.
Vi kalder den Gamle Klo. Min far kaldte den det samme, og hans far kendte den, da den var lille.|On l'appelle Vieille Pince. Mon père l'appelait comme ça, et son père l'a connue toute petite.
Saml mine net ind, så den bliver nysgerrig. Og når den kommer, så slår du. Hårdt.|Ramasse mes filets, ça la rendra curieuse. Et quand elle viendra, frappe. Fort.
Ha! Endelig en med ben i næsen! Slå efter leddene, ikke skallen!|Ha ! Enfin quelqu'un qui a du cran ! Vise les articulations, pas la carapace !
Klogt. Meget klogt. Jeg gjorde det samme i tredive år.|Sage. Très sage. J'ai fait pareil pendant trente ans.
Nettene først! Så kommer den af sig selv. Den kan ikke lade være.|Les filets d'abord ! Elle viendra toute seule. C'est plus fort qu'elle.
Er den død? Gamle Klo? Helt død? Jeg ved snart ikke, hvad jeg skal give fisken skylden for nu! Her, tag den. Den hang i nettet, da jeg fik det af min far.|Elle est morte ? Vieille Pince ? Bien morte ? Je ne sais plus sur qui rejeter la faute, maintenant ! Tiens, prends ça. C'était pris dans le filet quand mon père me l'a donné.
Ødelagt net|Filet abîmé
Saml Villads' net ind|Ramasse les filets de Villads
Klippet over i ét snit. Som med en saks på størrelse med en dør.|Coupé d'un seul coup. Comme avec des ciseaux grands comme une porte.
Nettet rykker i din hånd. Der er noget i den anden ende.|Le filet tressaute dans ta main. Il y a quelque chose à l'autre bout.
Fæld Gamle Klo|Abats Vieille Pince
Tæl med mig. Et skib, to skibe. Nej. Det var bare bølger.|Compte avec moi. Un navire, deux navires. Non. Ce n'étaient que des vagues.
Min far passede fyret. Jeg passede ham. Nu passer jeg på ingenting.|Mon père veillait sur le phare. Je veillais sur lui. Maintenant, je ne veille sur rien.
Alle fem nåede ind. En af dem har bedt mig danse på lørdag.|Ils sont rentrés tous les cinq. L'un d'eux m'a invitée à danser samedi.
Jeg tænder det hver aften nu. Jeg er fyrpasser. Prøv at høre, hvor godt det lyder.|Je l'allume tous les soirs, maintenant. Je suis gardienne de phare. Écoute comme ça sonne bien.
Lys til fem både|Une Lumière pour Cinq Barques
Der er fem både derude i nat. Jeg har set dem gå. Uden et lys sejler de lige ind i skærene.|Il y a cinq barques en mer cette nuit. Je les ai vues partir. Sans lumière, elles iront droit sur les récifs.
Fyret er væk, men der står en kurv på stranden, og den kan ses langt væk, hvis nogen holder den i live.|Le phare n'est plus là, mais il y a un feu sur la plage, et on le voit de loin si quelqu'un l'entretient.
Det, der bor i vandet, hader lys. Jeg kan ikke holde det ude alene.|Ce qui vit dans l'eau déteste la lumière. Je ne peux pas le repousser seule.
Tænd den, og bliv der. Jeg tæller sejl.|Allume-le et restes-y. Je compte les voiles.
Så håber jeg, de har månen med sig.|Alors j'espère que la lune est avec eux.
Kurven står nede ved vandet. Fem både. Glem dem ikke.|Le feu est en bas, près de l'eau. Cinq barques. Ne les oublie pas.
Et. To. Tre. Fire. Og der! Fem! De er her alle fem! Tag det her. Min far gav det til den bedste vagt, og det har ligget i skuffen længe.|Une. Deux. Trois. Quatre. Et là ! Cinq ! Elles sont toutes là ! Prends ça. Mon père le donnait au meilleur guetteur, et il dort dans un tiroir depuis longtemps.
Fyrkurven|Le feu du rivage
Tænd fyrkurven, og hold den i gang, til bådene er inde|Allume le feu du rivage et entretiens-le jusqu'au retour des barques
Flammen slår op. Langt ude svarer et lille lys. Og noget andet kommer op af vandet.|La flamme s'élève. Au loin, une petite lumière répond. Et autre chose sort de l'eau.
Det bliver lyst. Der er sejl i bugten.|Le jour se lève. Il y a des voiles dans la baie.
Jeg er ikke smugler. Det siger jeg bare, før du spørger.|Je ne suis pas un contrebandier. Je le dis avant que tu poses la question.
Alt i de kasser er mit. Det bliver det i hvert fald om lidt.|Tout ce qu'il y a dans ces caisses est à moi. Enfin, ça le sera bientôt.
Klaus fik pungen. Jeg beholdt den halve. Nej! En fjerdedel. Næsten ingenting.|Klaus a eu la bourse. J'en ai gardé la moitié. Non ! Un quart. Presque rien.
Den anden er væk. Han tog en båd. Han sprang i som den første.|L'autre est parti. Il a pris une barque. Il a sauté dedans le premier.
To kaptajner|Deux Capitaines
Et skib gik ned på revet, og jeg fandt kaptajnens pung på stranden. Tung. Og jeg vil aflevere den! Ja, grin du bare.|Un navire a coulé sur le récif, et j'ai trouvé la bourse du capitaine sur la plage. Lourde. Et je veux la rendre ! Oui, vas-y, ris.
Men nu er der to mænd, der begge siger, at de var kaptajnen. Krag og Klaus. Den ene er passager med lange fingre.|Mais maintenant, deux hommes disent tous les deux qu'ils étaient le capitaine. Krag et Klaus. L'un est un passager aux doigts longs.
Tal med dem. Du kan sikkert kende en kaptajn, når du hører en.|Parle-leur. Tu dois bien savoir reconnaître un capitaine quand tu en entends un.
Spørg dem, hvad de gjorde, da skibet gik ned. Ikke hvad de hedder.|Demande-leur ce qu'ils ont fait quand le navire a coulé. Pas comment ils s'appellent.
Så beholder jeg pungen lidt endnu. Bare for at passe på den.|Alors je garde la bourse encore un peu. Juste pour veiller dessus.
Krag og Klaus. En kaptajn og en løgner. Hvem er hvem?|Krag et Klaus. Un capitaine et un menteur. Lequel est lequel ?
Hør, hvad Krag og Klaus gjorde, da skibet sank|Écoute ce qu'ont fait Krag et Klaus quand le navire a coulé
Jeg er kaptajnen, ja. Det var en forfærdelig nat. Jeg sprang straks i båden, for en kaptajn skal jo gå forrest, ikke? Pungen er min. Den er af læder.|C'est moi le capitaine, oui. Ce fut une nuit affreuse. J'ai tout de suite sauté dans la barque, car un capitaine doit montrer l'exemple, non ? La bourse est à moi. Elle est en cuir.
Vi var fjorten. Elleve kom i land. Jeg stod ved roret, til vandet tog det, og så svømmede jeg. Pungen? Giv den til enkerne. Der er tre.|On était quatorze. Onze ont atteint la côte. Je suis resté à la barre jusqu'à ce que l'eau la prenne, puis j'ai nagé. La bourse ? Donne-la aux veuves. Elles sont trois.
Fortæl Asmus, hvem der er kaptajnen|Dis à Asmus qui est le capitaine
Nå? Hvem skal have pungen?|Alors ? À qui va la bourse ?
Krag lyver|Krag ment
Først i båden! Ha! Det skulle han aldrig have sagt. Klaus tog pungen og gav den til de tre enker, hver eneste mønt. Jeg har aldrig set noget så dumt. Jeg græd som et barn.|Le premier dans la barque ! Ha ! Il n'aurait jamais dû dire ça. Klaus a pris la bourse et l'a donnée aux trois veuves, jusqu'à la dernière pièce. Je n'ai jamais rien vu d'aussi bête. J'ai pleuré comme un enfant.
Klaus lyver|Klaus ment
Så gav jeg Krag pungen, og han løb! Lige ind i de elleve, der overlevede. De kendte ham godt. Klaus fik pungen, og enkerne fik pengene. Det endte godt, men det var ikke din skyld.|Alors j'ai donné la bourse à Krag, et il a filé ! Droit dans les onze survivants. Ils le connaissaient bien. Klaus a eu la bourse, et les veuves ont eu l'argent. Ça s'est bien fini, mais pas grâce à toi.
En kaptajn uden skib. Kan du forestille dig noget mere sørgeligt? Har du en mønt?|Un capitaine sans navire. Tu peux imaginer plus triste ? Tu n'aurais pas une pièce ?
Godt, godt! Jeg var passager. På første klasse!|D'accord, d'accord ! J'étais passager. En première classe !
Jeg har aldrig løjet i mit liv. Bortset fra den dag. Og i dag.|Je n'ai jamais menti de ma vie. Sauf ce jour-là. Et aujourd'hui.
Jeg venter på tidevandet. Det skylder mig tre mand.|J'attends la marée. Elle me doit trois hommes.
Jeg har skrevet de tre navne på et bræt. Det næste skib skal hedde det hele.|J'ai écrit les trois noms sur une planche. Le prochain navire les portera tous.
Man går ikke fra roret. Det er ikke modigt. Det er bare arbejdet.|On ne quitte pas la barre. Ce n'est pas du courage. C'est juste le travail.
Kom herover! Du er den første i dag, der ikke har banket på.|Viens par ici ! Tu es la première personne aujourd'hui qui n'a pas frappé.
Jeg bager stadig. Ellers glemmer byen, hvordan den plejede at dufte.|Je cuis encore le pain. Sinon, la ville oubliera ce qu'elle sentait avant.
Ingen bankede i nat. Jeg vågnede alligevel. Så bagte jeg boller.|Personne n'a frappé cette nuit. Je me suis réveillée quand même. Alors j'ai fait des petits pains.
Tag en bolle. Tag to. Du er alt for tynd til at redde nogen.|Prends un petit pain. Prends-en deux. Tu es bien trop maigre pour sauver qui que ce soit.
Den, der banker|Celui qui frappe
Der er nogen, der banker på min dør hver nat klokken tre. Tre slag. Og når jeg åbner, er gaden tom.|Quelqu'un frappe à ma porte chaque nuit à trois heures. Trois coups. Et quand j'ouvre, la rue est vide.
I går strøede jeg mel på trappen. I morges var der spor i det. Fødder, der går væk fra døren. Ingen, der går hen til den.|Hier, j'ai répandu de la farine sur les marches. Ce matin, il y avait des traces. Des pas qui s'éloignent de la porte. Aucun qui y vienne.
Jeg er bager, skat, ikke tåbelig. Følg melet, før det blæser væk.|Je suis boulangère, mon chou, pas idiote. Suis la farine avant que le vent l'emporte.
Godt barn. Og bank ikke på noget derude. Man ved aldrig, hvem der åbner.|À la bonne heure. Et ne frappe à aucune porte, là-bas. On ne sait jamais qui ouvre.
Så lægger jeg en stol for døren igen. Den er tung nok.|Alors je remets une chaise devant la porte. Elle est assez lourde.
Melet, skat. Følg melet. Det går ud ad gaden.|La farine, mon chou. Suis la farine. Elle descend la rue.
Var den inde i huset hele tiden? Den bankede for at komme ud? Åh, nej. Nej, det vil jeg ikke tænke på. Tag dem her på, og lad os tale om noget andet.|C'était dans la maison depuis le début ? Ça frappait pour sortir ? Oh, non. Non, je ne veux pas y penser. Enfile ça, et parlons d'autre chose.
Følg sporene af mel|Suis les traces de farine
Hvide fodspor på brostenene. De begynder inde bag døren.|Des empreintes blanches sur les pavés. Elles commencent à l'intérieur, derrière la porte.
Tre slag. Lige bag dig.|Trois coups. Juste derrière toi.
Fæld den, der banker|Abats celui qui frappe
Klokken er, hvad den er, og alt er ikke vel.|Il est l'heure qu'il est, et tout ne va pas bien.
Jeg er byens sidste vægter. Eller den første. Det kommer an på, hvad der sker nu.|Je suis le dernier veilleur de la ville. Ou le premier. Tout dépend de la suite.
Klokken er ti, og alt er vel. Åh, hvor har jeg savnet at sige det.|Il est dix heures, et tout va bien. Ah, que ça m'a manqué de dire ça.
Der gik et gardin til side i går. En rigtig hånd. Jeg vinkede.|Un rideau s'est écarté, hier. Une vraie main. J'ai fait signe.
Alt er vel|Tout va bien
I tredive år gik jeg gennem gaderne og råbte, at alt var vel. Så en nat var det løgn, og jeg råbte det alligevel.|Pendant trente ans, j'ai marché dans les rues en criant que tout allait bien. Puis une nuit, c'était un mensonge, et je l'ai crié quand même.
De låste dørene, fordi jeg sagde, de kunne sove. Dem skylder jeg en nat, hvor det er sandt.|Ils ont fermé leurs portes parce que je leur disais de dormir. Je leur dois une nuit où ce soit vrai.
Tænd lygterne på min rute. Så går vi vagten sammen, dig og mig. Én nat, og så råber jeg det igen.|Allume les lanternes de ma ronde. Puis nous monterons la garde ensemble, toi et moi. Une nuit, et je le crierai de nouveau.
Lygterne først. Så klokken på torvet. Gå midt på gaden, så de kan høre dig.|Les lanternes d'abord. Puis la cloche de la place. Marche au milieu de la rue, qu'ils t'entendent.
Nej. Det forstår jeg. Jeg sagde også selv nej, den nat det gjaldt.|Non. Je comprends. Moi aussi, j'ai dit non, la nuit où ça comptait.
Lygterne på ruten, og så vagten. Jeg øver mig på at råbe.|Les lanternes de la ronde, puis la garde. Je m'entraîne à crier.
Klokken er seks! Alt er vel! Hører du det? Alt er vel, og det er sandt! Kom her med dit våben. En vægter ved, hvordan man holder en klinge skarp i fugtig luft.|Il est six heures ! Tout va bien ! Tu entends ? Tout va bien, et c'est vrai ! Donne-moi ton arme. Un veilleur sait garder une lame affûtée dans l'air humide.
Slukket gadelygte|Réverbère éteint
Tænd lygterne på Valdemars rute|Allume les lanternes de la ronde de Valdemar
Lygten tænder. Et sted over dig bliver en skodde åbnet en lille smule.|La lanterne s'allume. Quelque part au-dessus de toi, un volet s'entrouvre.
To lygter. Der er nogen, der hvisker bag en dør, og de lyder som mennesker.|Deux lanternes. On chuchote derrière une porte, et ça ressemble à des humains.
Den sidste. Nu kan man se fra den ene ende af gaden til den anden.|La dernière. On voit maintenant d'un bout de la rue à l'autre.
Vægterens klokke|La cloche du veilleur
Ring med vægterens klokke, og hold vagt, til det bliver morgen|Sonne la cloche du veilleur et monte la garde jusqu'au matin
Klokken lyder gennem de tomme gader. Alt det, der ikke bor her, vender hovedet.|La cloche résonne dans les rues vides. Tout ce qui n'habite pas ici tourne la tête.
Morgenen kommer mellem tagene, og ingen er kommet forbi dig.|Le matin se lève entre les toits, et personne n'est passé.
Sæt fødderne let. Den hører sne, der bliver trådt på.|Marche doucement. Elle entend la neige sous les pas.
Kulden er ærlig. Den siger, hvad den vil, og så gør den det.|Le froid est honnête. Il dit ce qu'il veut, et puis il le fait.
Jeg begravede hende ordentligt. Hun var en bedre jæger end mig.|Je l'ai enterrée comme il faut. Elle chassait mieux que moi.
Mit ansigt? Ja, det var hende. Men jeg skød først. Vi var lige gode om det.|Mon visage ? Oui, c'était elle. Mais j'ai tiré le premier. On était aussi fautifs l'un que l'autre.
Hvidtand|Croc-Blanc
For tolv år siden skød jeg en hvalp. Moren så på mig. Hun løb ikke. Hun så bare på mig.|Il y a douze ans, j'ai tué un louveteau. La mère m'a regardé. Elle n'a pas fui. Elle m'a juste regardé.
Siden har hun fulgt mig hver vinter. Hun har taget mine hunde, én om året. Nu er der ikke flere hunde.|Depuis, elle me suit chaque hiver. Elle a pris mes chiens, un par an. Maintenant, il n'y a plus de chiens.
Jeg er for gammel til at gøre det, og for stolt til at løbe. Gør det hurtigt. Det skylder jeg hende.|Je suis trop vieux pour le faire, et trop fier pour fuir. Fais vite. Je lui dois ça.
Hun var her i nat. Sporene er friske. Vis hende respekt.|Elle était là cette nuit. Les traces sont fraîches. Respecte-la.
Så venter vi, hun og jeg. Vi er gode til det.|Alors on attendra, elle et moi. On est doués pour ça.
Følg sporene. Er de dybe, står hun stille og ser på dig.|Suis les traces. Si elles sont profondes, c'est qu'elle s'arrête et te regarde.
Så er det forbi. Tolv år. Jeg troede, jeg ville blive glad. Giv mig din klinge. Jeg har en sten, der kun har slebet én kniv, og den kniv skal ikke bruges mere.|Alors c'est fini. Douze ans. Je pensais que je serais content. Donne-moi ta lame. J'ai une pierre qui n'a affûté qu'un seul couteau, et ce couteau ne servira plus.
Følg Hvidtands spor|Suis les traces de Croc-Blanc
Poter, større end din hånd. Hun går i en bue rundt om lejren, igen og igen.|Des pattes plus grandes que ta main. Elle décrit un cercle autour du camp, encore et encore.
Hun har hørt dig for længst. Hun har bare ventet på, at du kom tæt nok på.|Elle a entendu tes pas depuis longtemps. Elle attendait juste que tu sois assez près.
Fæld Hvidtand|Abats Croc-Blanc
Bliv ved med at gå rundt! Står du stille, bliver du en af dem.|Continue de marcher ! Si tu t'arrêtes, tu deviens l'un d'eux.
Folk tror, man fryser ihjel. Man sætter sig bare ned og bliver enig med kulden.|Les gens croient qu'on meurt de froid. On s'assied, c'est tout, et on se met d'accord avec lui.
Jeg kan mærke mine tæer! Alle otte!|Je sens mes orteils ! Tous les huit !
Her er varmt nok til at være uvenner. Det er luksus.|Il fait assez chaud, ici, pour se disputer. C'est un luxe.
Der kom to til i nat. De så røgen. Nu er vi tre.|Deux autres sont arrivés cette nuit. Ils ont vu la fumée. On est trois, maintenant.
Der er sten et sted herude, hvor sneen aldrig bliver liggende. Jeg har set det én gang, fra en bakke, som en mørk plet i alt det hvide.|Quelque part ici, il y a des pierres où la neige ne tient jamais. Je les ai vues une fois, d'une colline, comme une tache sombre dans tout ce blanc.
Kan man bo dér, kan man bo herude. Så behøver ingen at gå sydpå og dø af det i stedet.|Si on peut vivre là, on peut vivre ici. Alors personne n'aura besoin d'aller au sud et d'en mourir à la place.
Min slæde er i stykker, og mine fingre er ikke meget bedre. Gå med mig, og hold ulvene fra mig.|Mon traîneau est cassé, et mes doigts ne valent guère mieux. Viens avec moi, et tiens les loups à distance.
Så går vi nu. Ikke om lidt. Nu.|Alors on part maintenant. Pas tout à l'heure. Maintenant.
Fint. Så går jeg i cirkler lidt endnu.|Très bien. Je vais continuer de tourner en rond un moment.
Vi står stille. Hvorfor står vi stille?|On ne bouge pas. Pourquoi on ne bouge pas ?
Den er varm. Læg hånden på! Den er varm! Her bliver jeg, og herfra flytter ingen mig. Tag min pels, jeg får ikke brug for den mere. Det har jeg aldrig sagt før.|Elle est chaude. Pose ta main dessus ! Elle est chaude ! Je reste ici, et personne ne m'en délogera. Prends ma fourrure, je n'en aurai plus besoin. Je n'ai jamais dit ça de ma vie.
Følg Gunhild til de varme sten|Accompagne Gunhild jusqu'aux pierres chaudes
Slå du! Jeg hopper på stedet imens!|Frappe, toi ! Moi, je sautille sur place !
Mit råd: Tænk aldrig på suppe. Nu gjorde jeg det. Pokkers.|Mon conseil : ne pense jamais à de la soupe. Voilà, j'y ai pensé. Zut.
Jeg havde en mand. Han satte sig ned lige derovre. Vi går videre.|J'avais un mari. Il s'est assis juste là-bas. On continue.
Sneen er våd her. Våd! Ved du, hvad det betyder?|La neige est mouillée, ici. Mouillée ! Tu sais ce que ça veut dire ?
Kom du nedefra? Fra havet? Lugter det stadig af tang?|Tu viens d'en bas ? De la mer ? Ça sent encore le varech ?
Jeg var fisker engang. Nu hugger jeg hul i isen og bliver skuffet.|J'étais pêcheur, dans le temps. Maintenant, je fais des trous dans la glace et je suis déçu.
Villads! Han skylder mig stadig en båd. Jeg skylder ham to.|Villads ! Il me doit encore une barque. Moi, je lui en dois deux.
Når isen går, går jeg også. Hjem. Tænk, at det ord stadig virker.|Quand la glace partira, je partirai aussi. Chez moi. Dire que ces mots marchent encore.
Flaskepost|Une Bouteille à la Mer
Jeg har en ven ved kysten. Villads. Vi delte båd i tyve år, og så sagde jeg noget dumt om hans net.|J'ai un ami sur la côte. Villads. On a partagé une barque pendant vingt ans, et puis j'ai dit une bêtise sur ses filets.
Jeg har skrevet tre breve til ham. Jeg puttede dem i flasker og lagde dem på isen. Dybt inde tænkte jeg nok, at de aldrig ville nå frem.|Je lui ai écrit trois lettres. Je les ai mises dans des bouteilles et posées sur la glace. Au fond, je me disais sans doute qu'elles n'arriveraient jamais.
Nu vil jeg gerne have, at det ene når frem. Find en flaske, der ikke er knust, og giv ham den.|Maintenant, j'aimerais qu'une d'elles arrive. Trouve une bouteille qui n'est pas cassée, et donne-la-lui.
Isen har flyttet dem. Den flytter alt. Se efter noget, der blinker.|La glace les a déplacées. Elle déplace tout. Cherche quelque chose qui brille.
Nej. Det var nok også det, jeg håbede på.|Non. C'est sans doute aussi ce que j'espérais.
Bare én hel flaske. Og så Villads, ved vandet. Han råber meget. Det er sådan, han er glad.|Juste une bouteille entière. Et puis Villads, au bord de l'eau. Il crie beaucoup. C'est sa façon d'être content.
Han grinede? Højt? Så er vi venner igen. Tyve år og én flaske. Tag den her, den er fra dengang, jeg var ung og troede, jeg skulle slås.|Il a ri ? Tout haut ? Alors on est de nouveau amis. Vingt ans et une bouteille. Prends ça, ça date de quand j'étais jeune et que je croyais devoir me battre.
En flaske i isen|Une bouteille dans la glace
Find Halvors flasker i sneen|Trouve les bouteilles de Halvor dans la neige
Den er knust. Blækket er løbet ud i isen som en lille blå sø.|Elle est cassée. L'encre a coulé dans la glace comme un petit lac bleu.
Den her er hel. Der står "Undskyld" uden på, med store bogstaver.|Celle-ci est entière. Il y a écrit « Pardon » dessus, en grandes lettres.
Giv Halvors brev til Villads ved kysten|Donne la lettre de Halvor à Villads sur la côte
Fra Halvor? Den gamle torsk! Lever han? Hvad skriver han? "Dine net var fine nok." Fine nok!|De Halvor ? La vieille morue ! Il est en vie ? Qu'est-ce qu'il écrit ? « Tes filets étaient pas mal. » Pas mal !
Tyve år har han brugt på at skrive det! Ha! Sig, at hans gamle plads i båden er tom. Den har den været hele tiden.|Il a mis vingt ans à écrire ça ! Ha ! Dis-lui que son ancienne place dans la barque est vide. Elle l'a toujours été.
Han vil blive glad|Il sera content
Sig ikke noget! Nej, sig noget. Bare ikke i den tone.|Ne dis rien ! Non, dis quelque chose. Mais pas dans ce ton-là.
Bjerget synger hele tiden. De fleste hører det bare som vind.|La montagne chante tout le temps. La plupart n'entendent que du vent.
Nu er sangen hel. Jeg sov for første gang i et år.|Maintenant, la chanson est entière. J'ai dormi pour la première fois depuis un an.
Kirstens mand hørte bjerget helt nede fra Gravmarken. Han må have haft gode ører.|Le mari de Kirsten entendait la montagne jusque dans les Champs des Tombes. Il devait avoir l'oreille fine.
Hvis alle klokker ringede på én gang, ville verden så stemme? Jeg spørger bare.|Si toutes les cloches sonnaient en même temps, le monde serait-il accordé ? Je demande, c'est tout.
Den manglende tone|La Note manquante
Bjerget synger en sang med syv toner. Jeg har skrevet dem alle sammen ned, undtagen én. Der, hvor den skulle være, er der bare et hul.|La montagne chante une chanson de sept notes. Je les ai toutes écrites, sauf une. Là où elle devrait être, il n'y a qu'un trou.
De hele krystaller husker resten. Rør ved tre af dem, og lyt med hånden. Så ved du, hvordan hullet lyder.|Les cristaux entiers se souviennent du reste. Touches-en trois, et écoute avec la main. Tu sauras alors quel son fait le trou.
Og så skal du finde en, der kender den sidste tone. Jeg tror, det er en klokker. Det lyder som en klokker.|Et puis il te faudra trouver quelqu'un qui connaît la dernière note. Je crois que c'est un sonneur. Ça sonne comme un sonneur.
Du har varme hænder. Det er godt. Krystaller er generte.|Tu as les mains chaudes. C'est bien. Les cristaux sont timides.
Så lytter jeg til hullet lidt endnu. Det er næsten også musik.|Alors j'écouterai le trou encore un peu. C'est presque de la musique, aussi.
Tre krystaller og en klokker. Nynner du? Bliv ved med at nynne!|Trois cristaux et un sonneur. Tu fredonnes ? Continue de fredonner !
Vis mig den. Nej, syng den! Der! Der var den! Hører du bjerget? Det trækker vejret! Luk øjnene. Nu er der en tone i dig, som ingen kan tage.|Montre-la-moi. Non, chante-la ! Là ! C'était elle ! Tu entends la montagne ? Elle respire ! Ferme les yeux. Il y a maintenant en toi une note que personne ne peut prendre.
Syngende krystal|Cristal chantant
Lyt til tre syngende krystaller|Écoute trois cristaux chantants
To toner. De går opad, som et spørgsmål.|Deux notes. Elles montent, comme une question.
To mere. De svarer, men de svarer ikke helt.|Deux de plus. Elles répondent, mais pas tout à fait.
De to sidste, og så stilhed. Du ved præcis, hvor lang den er.|Les deux dernières, puis le silence. Tu sais exactement combien de temps il dure.
Spørg klokkerens enke Kirsten på Gravmarken om den sidste tone|Demande la dernière note à Kirsten, la veuve du sonneur, dans les Champs des Tombes
Nyn det igen. Ja. Ja, den kender jeg. Den nynnede min mand hver aften, når han gik op ad trappen til klokken.|Fredonne ça encore. Oui. Oui, je la connais. Mon mari la fredonnait chaque soir, en montant l'escalier de la cloche.
Han sagde, at bjergene havde glemt slutningen, og at en eller anden måtte huske den for dem. Jeg troede, det var noget, han fandt på.|Il disait que les montagnes avaient oublié la fin, et que quelqu'un devait s'en souvenir pour elles. Je croyais qu'il inventait.
Hør efter. Sådan her ender den.|Écoute bien. Voilà comment elle finit.
Jeg tager den med hjem til bjerget|Je la rapporte à la montagne
Hallo! Hallo, hallo! Hørte du det? Det var kun mig, der sagde det første.|Ohé ! Ohé, ohé ! Tu as entendu ? Il n'y a que le premier qui était de moi.
Jeg bærer ting op, og jeg bærer ting ned. Bjerget er ligeglad. Det er det, jeg kan lide ved det.|Je monte des choses, et je descends des choses. La montagne s'en fiche. C'est ce que j'aime chez elle.
Hallo! Hør? Stille. Pragtfuldt.|Ohé ! Tu entends ? Rien. Magnifique.
Jeg siger stadig godnat til det. Det svarer ikke. Det er sådan, det skal være.|Je lui dis encore bonne nuit. Il ne répond pas. C'est comme ça que ça doit être.
Ekkoet, der svarede|L'Écho qui répondait
Alle råber hallo heroppe. Det gør man bare. Og ekkoet siger hallo igen.|Ici, tout le monde crie ohé. On fait ça, c'est tout. Et l'écho répond ohé.
I går råbte jeg hallo, og ekkoet sagde: "Hvem er der?"|Hier, j'ai crié ohé, et l'écho a dit : « Qui est là ? »
Jeg løb. Men i nat hørte jeg det uden for teltet. Det øvede sig på mit navn. Find det, før det kan det ordentligt!|J'ai filé. Mais cette nuit, je l'ai entendu devant la tente. Il s'entraînait à dire mon nom. Trouve-le avant qu'il y arrive !
Der er støv af krystal, hvor det har gået. Og du, sig ikke dit navn højt.|Il y a de la poussière de cristal là où il est passé. Et toi, ne dis pas ton nom à voix haute.
Nej? Nej? Hørte du? Det sagde det to gange!|Non ? Non ? Tu as entendu ? Il l'a dit deux fois !
Følg støvet! Og hvis jeg kalder på dig, så er det måske ikke mig!|Suis la poussière ! Et si je t'appelle, ce n'est peut-être pas moi !
Hallo? Hallo! Ingenting! Ingenting overhovedet! Åh, det er den bedste lyd, jeg har hørt! Den her fandt jeg, dér hvor det boede. Tag den, før den siger noget.|Ohé ? Ohé ! Rien ! Rien du tout ! Oh, c'est le plus beau son que j'aie jamais entendu ! J'ai trouvé ça là où il vivait. Prends-le avant qu'il dise quelque chose.
Følg sporet af krystalstøv|Suis la trace de poussière de cristal
Glitrende støv i trin, der er for lange til et menneske.|Une poussière scintillante, en pas trop longs pour un humain.
Hallo, siger nogen med din egen stemme.|« Ohé », dit quelqu'un avec ta propre voix.
Ekkoet|L'Écho
Få Ekkoet til at tie|Fais taire l'Écho
Den sjette vagt|La Sixième Garde
Sten uden sne|Des Pierres sans Neige
Ildmoder|Mère du Feu
Ild, tæt på|Le feu, au corps à corps
Gå helt ind i flokken, og lad ilden springe fra fjende til fjende.|Entre en pleine mêlée et laisse le feu sauter d'ennemi en ennemi.
Løbeild|Feu dévorant
Dine slag brænder mere, og du gør 10 % mere skade mod det, der brænder. Dør en brændende fjende, springer ilden videre til tre andre.|Tes coups brûlent davantage, et tu infliges 10 % de dégâts en plus à ce qui brûle. Quand un ennemi en feu meurt, le feu saute sur trois autres.
Ildfugl|Oiseau de Feu
En fugl af ild flyver gennem fjenderne og hjem til dig igen. Den rammer på begge ture og sætter ild til jorden.|Un oiseau de feu traverse les ennemis et revient vers toi. Il frappe à l'aller et au retour et embrase le sol.
Bålet går|Le Bûcher ambulant
Du bliver selv til ild i otte sekunder. Alt i nærheden brænder, du løber hurtigere og tager halvt så meget skade. Til sidst springer bålet.|Pendant huit secondes, tu deviens feu. Tout brûle autour de toi, tu cours plus vite et tu subis deux fois moins de dégâts. À la fin, le bûcher explose.
Stormvinter|Hiver des Tempêtes
Is og lyn, på afstand|Glace et foudre, à distance
Bliv på afstand. Frys dem først, og lad så lynet knuse dem.|Garde tes distances. Gèle-les d'abord, puis laisse la foudre les briser.
Statisk kulde|Froid statique
Dine almindelige skud køler, og du gør 10 % mere skade mod kolde fjender. Rammer et lyn en kold fjende, springer isen og river alle omkring den.|Tes tirs de base refroidissent, et tu infliges 10 % de dégâts en plus aux ennemis refroidis. Si un éclair touche un ennemi refroidi, la glace éclate et déchire tout autour.
Lynkrystal|Cristal de Foudre
En krystal af is vokser op og fryser alle omkring den. Så slår lynet ned i den, og den springer.|Un cristal de glace surgit et gèle tout autour. Puis la foudre le frappe, et il éclate.
Den hvide storm|La Tempête blanche
En snestorm følger dig i otte sekunder. Den gør alle langsomme, og lynene slår ned i dem. Til sidst fryser alt til.|Un blizzard te suit pendant huit secondes. Il ralentit tout le monde, et la foudre les frappe. À la fin, tout gèle.
Hvirvlen flyver frem, bliver stående og trækker fjenderne ind. Du heles, når den rammer.|Le tourbillon s'élance, reste en place et attire les ennemis. Il te soigne quand il touche.
Dolkene flyver ud til alle sider og kommer hjem igen. Hver dolk, du griber, giver mana.|Les dagues partent de tous côtés et reviennent. Chaque dague que tu rattrapes rend du mana.
Stormen jager selv, trækker fjenderne ind og varer længere for hvert drab.|La tempête chasse toute seule, attire les ennemis et dure plus longtemps à chaque ennemi tué.
En skygge bliver stående og eksploderer, og dræber du en fjende, kan du springe igen.|Une ombre reste sur place et explose, et si tu tues un ennemi, tu peux bondir de nouveau.
Tre bølger efter hinanden, og hver af dem fryser fjenderne fast.|Trois ondes à la suite, et chacune fige les ennemis sur place.
To tvillinger, som begge gør dine andre evner efter.|Deux jumeaux qui imitent tous deux tes autres compétences.
Stødet løber som en bølge gennem jorden, og skjoldet flyver ud og springer mellem fjenderne.|Le choc parcourt le sol comme une vague, et le bouclier s'envole et rebondit entre les ennemis.
Tre stormløb lige efter hinanden, og hvert af dem efterlader et spor af ild.|Trois charges d'affilée, et chacune laisse une traînée de feu.
En lang, brændende revne åbner sig, og jorden ryster tre gange mere, hvor du slog.|Une longue crevasse brûlante s'ouvre, et le sol tremble encore trois fois là où tu as frappé.
Viet jord brænder og heler dig, mens tre sole kredser om dig.|Un sol consacré brûle et te soigne, tandis que trois soleils tournent autour de toi.
To riddere af lys rejser sig, og fjenderne stivner, mens du heles for hver af dem.|Deux chevaliers de lumière se dressent, et les ennemis se figent pendant que chacun d'eux te soigne.
Søjlerne marcherer ud i et kors, og jorden bliver ved med at brænde bag dem.|Les colonnes avancent en croix, et le sol continue de brûler derrière elles.
En stor, langsom sol ruller fremad, kaster ildkugler efter fjenderne og springer til sidst i otte mere.|Un grand soleil lent roule vers l'avant, lance des boules de feu et éclate à la fin en huit autres.
Tre meteorer falder, og hver af dem efterlader et krater af lava.|Trois météores tombent, et chacun laisse un cratère de lave.
Ilden følger med dig, og fjenderne bliver trukket sammen, hvor den falder.|Le feu te suit, et les ennemis sont attirés là où il tombe.
Fjenderne fryser helt fast, og tolv istapper skyder ud fra dig.|Les ennemis gèlent sur place, et douze stalactites jaillissent de toi.
En kugle af lyn driver fremad, og hvert lyn fra den springer to gange videre.|Une boule de foudre dérive vers l'avant, et chacun de ses éclairs rebondit deux fois.
Kulden følger dig, fryser dem fast, der er tæt på, og sprænges til sidst.|Le froid te suit, fige ceux qui sont proches et éclate à la fin.
Et kæmpe skelet slår i jorden, og to skeletskytter skyder bag det.|Un squelette géant martèle le sol, et deux archers squelettes tirent derrière lui.
Tre spyd på én gang, og hver fjende, de rammer, sender splinter videre.|Trois lances à la fois, et chaque ennemi touché projette des éclats.
Knogler kredser om dig, og et fængsel holder fjenderne og falder sammen om dem.|Des os tournent autour de toi, et une prison retient les ennemis avant de s'effondrer sur eux.
Leen svinger hele vejen rundt og flyver så ud og hjem igen.|La faux décrit un tour complet, puis s'envole et revient.
Du heles af de forbandede, og dør en af dem, springer forbandelsen videre.|Les maudits te soignent, et quand l'un d'eux meurt, la malédiction saute plus loin.
En stor grav følger dig og trækker alle ind i sig.|Une grande tombe te suit et attire tout le monde en elle.
En golem og to faldne rejser sig. Golemen eksploderer, når den falder.|Un golem et deux morts se relèvent. Le golem explose quand il tombe.
Dør nogen af braget, eksploderer de også, og hvert brag efterlader en grøn sky.|Si l'explosion tue, les victimes explosent aussi, et chaque explosion laisse un nuage vert.
Pilene drejer selv efter fjenderne og springer i stumper, når de rammer.|Les flèches se tournent d'elles-mêmes vers les ennemis et éclatent à l'impact.
Pilen eksploderer i den første, den rammer, og sender lyn videre fra alle i braget.|La flèche explose dans le premier ennemi touché, et des éclairs partent de tous ceux qui sont pris dans l'explosion.
Brændende pile falder omkring dig, hvor du end går.|Des flèches enflammées tombent autour de toi où que tu ailles.
Tre små miner, der fryser alle omkring dem, når de springer.|Trois petites mines qui gèlent tout autour d'elles en explosant.
Du kan springe to gange i træk, og der ligger en fælde begge steder.|Tu peux bondir deux fois de suite, et un piège reste aux deux endroits.
Falken flyver rundt om dig, mens en falk mere jager.|Le faucon vole autour de toi pendant qu'un second faucon chasse.
Røg skjuler dig, og tre åndefalke jager med.|La fumée te cache, et trois faucons fantômes chassent avec toi.
Vælg din vej|Choisis ta voie
Vejens evne|Compétence de la voie
Begge former|Les deux formes
Vejens ultimative evne|Compétence ultime de la voie
Mesterpoint|Points de maîtrise
Læg den på en knap under Evner|Place-la sur un bouton dans Compétences
Begge former på én gang|Les deux formes à la fois
Du er nået til toppen|Tu as atteint le sommet
Fra nu af giver erfaring mesterpoint|Désormais, l'expérience donne des points de maîtrise
Ny evne: {0}|Nouvelle compétence : {0}
Vælg {0}|Choisir {0}
En af dine evner kan få begge sine former på én gang. Tryk på dit billede, og vælg den|Une de tes compétences peut avoir ses deux formes à la fois. Touche ton portrait et choisis-la
Du er klar til at vælge din vej. Tryk på dit billede, og se de to veje|Tu peux maintenant choisir ta voie. Touche ton portrait et regarde les deux voies
Din vej|Ta voie
Ingen af dine evner har rang {0} endnu.|Aucune de tes compétences n'a encore le rang {0}.
niveau {0}|niveau {0}
Skiftes i lejren|Se change au camp
Skift for {0} guld|Changer pour {0} or
Begge på én gang|Les deux à la fois
{0} af {1} brugt|{0} utilisés sur {1}
Flyttes hertil fra {0}.|Vient ici depuis {0}.
Begge|Les deux
Pointene gælder stadig, og der kommer flere efter niveau {0}|Les points comptent toujours, et d'autres viennent après le niveau {0}
Mesterskab {0}. Pointene gælder stadig, og der kommer flere efter niveau {1}.|Maîtrise {0}. Les points comptent toujours, et d'autres viennent après le niveau {1}.
Nedgange|Descentes
Veje til andre lande|Routes vers d'autres contrées
Tryk på det lille kort for at se hele landet|Touche la petite carte pour voir toute la contrée
{0} står lige ved siden af dig|{0} est juste à côté de toi
Vaks, Samira, Vips og Lærke|Rusty, Samira, Vips et Lærke
Nu ser du mig!|Maintenant, tu me vois !
Blink, og du er død!|Cligne des yeux, et tu es mort !
For langsomme. Alle sammen.|Trop lents. Tous autant que vous êtes.
Hvem er den næste?|À qui le tour ?
Jeg bløder. Lad os få det overstået.|Je saigne. Finissons-en.
Ikke her. Ikke sådan her.|Pas ici. Pas comme ça.
Åh, du skal med mig.|Oh, toi, tu viens avec moi.
Nogen døde for den her. Heldigt for mig.|Quelqu'un est mort pour ça. Tant mieux pour moi.
De store falder på samme måde.|Les grands tombent de la même façon.
Alle har et blødt punkt. Jeg finder dit.|Tout le monde a un point faible. Je trouverai le tien.
Du hørte mig ikke komme. Det gør de aldrig.|Tu ne m'as pas entendu venir. Ils n'entendent jamais.
Hvad sagde jeg? Et blødt punkt.|Qu'est-ce que je disais ? Un point faible.
Ned med dig.|Au sol.
Hurtigere. Jeg kan mærke det.|Plus vite. Je le sens.
Hør klokken!|Écoutez la cloche !
Fald på knæ!|À genoux !
Muren står endnu!|Le mur tient encore !
Kom bare! Alle sammen!|Venez donc ! Tous !
Jeg står stadig op!|Je suis encore debout !
Så hårdt slår du altså.|Voilà donc ta force.
Godt stål. Det skal bæres med ære.|Bon acier. Il se porte avec honneur.
Nogen passede godt på den her.|Quelqu'un en a pris grand soin.
Du kommer ikke forbi mig.|Tu ne passeras pas.
Jeg har begravet større end dig.|J'ai enterré plus grand que toi.
Løft dit våben. Jeg slår ingen bagfra.|Lève ton arme. Je ne frappe personne dans le dos.
Hvil nu. Det er forbi.|Repose-toi. C'est fini.
Endnu en grav at passe.|Une tombe de plus à entretenir.
Skjoldet føles lettere.|Le bouclier me semble plus léger.
Lad himlen brænde!|Que le ciel brûle !
Aske til aske!|Tu redeviendras cendre !
Nogen skal feje op efter mig.|Quelqu'un devra balayer derrière moi.
Var det varmt nok?|C'était assez chaud ?
Ilden er ved at gå ud!|Le feu s'éteint !
Hold dem væk fra mig!|Tenez-les loin de moi !
Den gløder jo. Den er min.|Tiens, ça rougeoie. C'est à moi.
Sikke en smuk lille ting.|Quelle jolie petite chose.
Du ser ud til at kunne brænde.|Tu as l'air de bien brûler.
Jeg er blevet brændt før. Nu er det din tur.|On m'a déjà brûlée. À ton tour.
Store ord. Er du også brændbar?|De grands mots. Et ça brûle ?
Og så var der kun aske.|Et il ne resta que des cendres.
Du brændte længere end de fleste.|Tu as brûlé plus longtemps que la plupart.
Den brænder klarere nu.|Ça brûle plus fort, maintenant.
Op med jer! Alle sammen!|Debout ! Tous !
De døde går med mig!|Les morts marchent avec moi !
Tak. Jeg manglede folk.|Merci. Je manquais de monde.
Læg jer ned. Eller rejs jer igen.|Couchez-vous. Ou relevez-vous.
Ikke endnu. Jeg har ikke gravet min egen.|Pas encore. Je n'ai pas creusé la mienne.
Så tæt på plejer jeg ikke at stå.|D'habitude, je me tiens plus loin.
Den døde får ikke brug for den.|Le mort n'en aura plus besoin.
Man finder altid noget, når man graver.|On trouve toujours quelque chose en creusant.
Jeg skal bruge en større kiste.|Il va me falloir un plus grand cercueil.
Jeg har allerede taget mål af dig.|J'ai déjà pris tes mesures.
Du har mange sjæle. Dem tager jeg med.|Tu as beaucoup d'âmes. Je les emporte.
Seks fod ned. Måske syv.|Six pieds sous terre. Peut-être sept.
Velkommen i flokken.|Bienvenue dans la troupe.
De hører mig tydeligere nu.|Ils m'entendent mieux, maintenant.
Slip dem alle løs!|Qu'elles volent toutes !
Se op!|Levez les yeux !
Ingen slipper væk!|Personne ne s'échappe !
Jeg ramte dem alle. Talte du?|Je les ai tous touchés. Tu as compté ?
Jeg må have afstand!|Il me faut de la distance !
Den ramte. Det sker ikke igen.|Touchée. Ça n'arrivera plus.
Falken så den først.|Le faucon l'a vu le premier.
Godt fund. Den tager vi.|Belle trouvaille. On la prend.
Stort mål. Svært at ramme ved siden af.|Grosse cible. Dur de la rater.
Jagten er slut. Der står du.|La chasse est finie. Te voilà.
Falken er sulten, og du er langsom.|Le faucon a faim, et tu es lent.
Rent skud.|Tir parfait.
Godt bytte. Kom, lad os gå videre.|Belle prise. Viens, on continue.
Jeg ser længere nu.|Je vois plus loin, maintenant.
Hænderne og brystet kan slås i stykker|Les mains et la poitrine peuvent être brisées
Dag {0}|Jour {0}
Som før|Comme avant
Intet nyt endnu|Rien de nouveau pour l'instant
Ny ultimativ|Nouvelle ultime
Niveau {0}: ny ultimativ evne|Niveau {0} : nouvelle compétence ultime
Niveau {0}: ny evne|Niveau {0} : nouvelle compétence
Den er ladet op. Tryk på knappen, der lyser|Elle est chargée. Touche le bouton qui brille
Tryk på knappen, der lyser|Touche le bouton qui brille
Tryk på knappen, der lyser. Før lå {0} der|Touche le bouton qui brille. Avant, il y avait là : {0}
Tryk på dit billede, og se de to veje|Touche ton portrait pour voir les deux voies
Tryk på dit billede, og vælg evnen|Touche ton portrait et choisis la compétence
Begge former til en evne mere|Les deux formes pour une compétence de plus
Ny ultimativ: {0}|Nouvelle ultime : {0}
Vælg en evne, der skal have begge sine former på én gang. Før måtte du nøjes med den ene. Du kan flytte det i lejren.|Choisis une compétence qui aura ses deux formes à la fois. Jusqu'ici, il fallait se contenter d'une seule. Tu peux changer au camp.
Vælg to evner, der skal have begge sine former på én gang. Før måtte du nøjes med den ene. Du kan flytte det i lejren.|Choisis deux compétences qui auront leurs deux formes à la fois. Jusqu'ici, il fallait se contenter d'une seule. Tu peux changer au camp.
Begge former igen|À nouveau les deux formes
Helt|Héros
Udgave {0}|Version {0}
Spillet er opdateret|Le jeu a été mis à jour
På nu, niveau {0}|Équipé, niveau {0}
Ny, niveau {0}|Nouveau, niveau {0}
I tasken, niveau {0}|Dans le sac, niveau {0}
I kisten, niveau {0}|Dans le coffre, niveau {0}
På dig|Sur toi
Virker altid|Toujours actif
Ventetid {0} sek.|Recharge {0} s
Koster ikke mana. Ventetiden er kortere, når du parerer|Ne coûte pas de mana. La recharge est plus courte quand tu pares
Dagmar|Dagmar
Joar|Joar
Halfred|Halfred
Merete|Merete
Terkel|Terkel
Du bandt hende op|Tu l'as détachée
Giver op|Se rend
Holder øje med vejen|Surveille la route
På vej hjem|Sur le chemin du retour
Der er lys i vinduerne på Gravmarken. Nogen er begyndt at kalde det hjem.|Il y a de la lumière aux fenêtres des Champs des Tombes. Quelqu'un recommence à dire « chez moi ».
Abbeden er kommet i jorden. Jeg gravede selv, og jeg gravede dybt.|L'abbé est en terre. J'ai creusé moi-même, et j'ai creusé profond.
De siger, at du gik ind i klostret alene. Jeg turde ikke engang gå hjem alene.|On dit que personne n'était avec toi dans le monastère. Moi, je n'osais même pas rentrer seule.
I nat sov jeg hele natten. Nu, hvor Morvar er væk, er klokken bare en klokke igen.|Cette nuit, j'ai dormi d'une traite. Maintenant que Morvar n'est plus, la cloche n'est qu'une cloche.
Vandet er klart, efter at abbeden faldt. Jeg kan se fiskene. De kan også se mig.|L'eau est claire depuis la chute de l'abbé. Je vois les poissons. Eux aussi, ils me voient.
Fårene sover liggende nu. Det har de ikke gjort, så længe Morvar levede.|Les moutons dorment couchés, maintenant. Ils ne le faisaient pas tant que Morvar vivait.
Da kæmpen væltede, sprang to af mine grave op. Jeg klager ikke. Jeg siger det bare.|Quand le géant est tombé, deux de mes tombes se sont ouvertes. Je ne me plains pas. Je le dis, c'est tout.
Kæmpen gik hen over min mark hvert efterår. I år kan jeg så noget.|Le géant traversait mon champ chaque automne. Cette année, je pourrai semer.
Var det dig, der var nede i Rugehulen? Der er ikke flere ben i mit net.|C'était toi, en bas, dans la Grotte aux Œufs ? Il n'y a plus de pattes dans mon filet.
Der er ingen, der hvisker mere. Nu må jeg selv holde gang i samtalen.|Plus personne ne chuchote. Maintenant, je dois faire la conversation tout seul.
Jeg er begyndt på din grav tre gange nu. Hver gang rejser du dig. Bliv endelig ved med det.|J'ai commencé ta tombe trois fois, maintenant. Chaque fois, tu te relèves. Surtout, continue.
Du er faldet det samme sted igen og igen. Det sted er ikke klogere end dig. Det er bare mere tålmodigt.|Tu tombes au même endroit, encore et encore. Cet endroit n'est pas plus malin que toi. Il est juste plus patient.
Du bliver ved med at falde det samme sted. Gå udenom, eller kom stærkere igen. Begge dele er i orden.|Tu tombes toujours au même endroit. Contourne-le, ou reviens avec plus de puissance. Les deux se valent.
Jeg kan lugte røgen, før du når porten. Du er glad for ild.|Je sens la fumée avant que tu arrives à la porte. Tu aimes le feu.
Al den ild. Du skulle have været smed.|Tout ce feu. Tu aurais dû finir à la forge.
Der var rim på sporet bag dig. Så ved jeg, hvem der har gået der.|Il y avait du givre sur la piste derrière toi. Alors je sais qui est passé.
Mine tænger synger, når du går forbi. Hold de lyn uden for smedjen.|Mes tenailles chantent quand tu passes. Garde ta foudre hors de la forge.
Din skygge kom ind ad porten før dig. Den har lettere trin, end du har.|Ton ombre a passé la porte avant toi. Elle a le pas plus léger que toi.
Folk siger, at de døde følger efter dig. Bare de også betaler.|On dit que les morts te suivent. Du moment qu'ils paient aussi.
Den klinge er slidt på begge sider. Du skærer hurtigere, end du tænker.|Cette lame est usée des deux côtés. Tu coupes plus vite que tu ne penses.
Jeg kan høre dig helt ude fra skoven. Det lyder, som om nogen vælter huse.|Je t'entends depuis la forêt. On dirait que quelqu'un renverse des maisons.
Jeg fandt elleve af dine pile i dag. De ti sad, hvor de skulle.|J'ai trouvé onze de tes flèches aujourd'hui. Dix étaient là où il fallait.
Der bliver varmt i mit ansigt, når du løfter hånden. Det er længe siden, jeg har mærket lys.|Mon visage se réchauffe quand tu lèves la main. Il y a longtemps que je n'avais pas senti la lumière.
Du gav Morvar fred. Jeg har bedt for jer begge to.|Tu as donné la paix à Morvar. J'ai prié pour vous deux.
Du tog Morvars kraft. Jeg kan høre ham i dine skridt.|Tu as pris la force de Morvar. Je l'entends dans tes pas.
En af Morvars vagter hilste på mig i dag. Han sagde, at du lod ham gå.|Un des gardes de Morvar m'a salué aujourd'hui. Il a dit que tu l'avais laissé partir.
Der stod en mand ved porten i nat. Han spurgte, hvem der slog hans bror ihjel.|Il y avait un homme à la porte cette nuit. Il demandait qui avait tué son frère.
Dagmar. Sådan hedder jeg. Husk det, for jeg husker dit ansigt.|Dagmar. C'est mon nom. Retiens-le, car je retiendrai ton visage.
Du bandt mig op. Nu er det min tur. Når ringen er rød, så gå ud af den. Når den er væk, så slå til. Og tag de her med.|Tu m'as détachée. À mon tour. Quand le cercle est rouge, sors-en. Quand il a disparu, frappe. Et prends ça avec toi.
Jeg nåede aldrig at sige ordentligt tak. Den her lå under stenen sammen med mig. Den er din.|Je ne t'ai jamais remercié comme il faut. C'était sous la pierre avec moi. C'est à toi.
Jeg lå på den sten i to dage. Nu sover jeg på siden.|Je suis restée deux jours sur cette pierre. Maintenant, je dors sur le côté.
Hvis du finder flere bundet derude, så send dem herhen. Jeg har suppe.|Si tu trouves d'autres gens attachés, là-bas, envoie-les ici. J'ai de la soupe.
Jeg tæller dem, der kommer hjem. Du er altid nummer ét.|Je compte ceux qui rentrent. Tu es toujours le numéro un.
Vi er på vej hjem. Jeg havde glemt, hvor kort der egentlig er.|On rentre chez nous. J'avais oublié à quel point c'est court, en fait.
Se, der er lys i vinduet. Det er mit vindue.|Regarde, il y a de la lumière à la fenêtre. C'est ma fenêtre.
Jeg går på vejen om aftenen nu. Bare fordi jeg kan.|Je me promène sur la route, le soir, maintenant. Juste parce que je peux.
Før løb vi her. Nu går vi. Det er dig, vi kan takke for det.|Avant, on courait ici. Maintenant, on marche. C'est grâce à toi.
Jeg holder øje med vejen. Det er ærligt arbejde.|Je surveille la route. C'est un travail honnête.
Vi er lige nu. Men jeg bliver her alligevel.|On est quittes. Mais je reste quand même.
Vagten, der gav op|Le garde qui s'est rendu
Nok! Jeg smider sværdet. Jeg tog abbedens mønt, fordi min bror skulle have mad. Gør, hvad du vil.|Assez ! Je jette mon épée. J'ai pris l'argent de l'abbé parce que mon frère devait manger. Fais ce que tu veux.
Han husker det|Il s'en souviendra
Fæld ham|L'abattre
Guld og hans udstyr|De l'or et son équipement
Så går jeg. Hvis det en dag ser sort ud for dig, så se dig over skulderen.|Alors je m'en vais. Si un jour ça tourne mal pour toi, regarde par-dessus ton épaule.
Du lod Joar gå.|Tu as laissé partir Joar.
Joar kom, da du var omringet, og kæmpede ved din side. Nu holder han øje med vejen på Gravmarken.|Joar est venu quand les ennemis t'encerclaient et s'est battu à tes côtés. Il surveille maintenant la route des Champs des Tombes.
Halfred. Sig det ikke til Halfred.|Halfred. Ne le dis pas à Halfred.
Du fældede Joar, efter at han havde smidt sværdet.|Tu as abattu Joar après qu'il eut jeté son épée.
Hans bror Halfred ledte efter dig på Gravmarken og fandt dig.|Son frère Halfred était à ta recherche dans les Champs des Tombes, et il a fini par te trouver.
Joar havde en bror. Det skulle du have spurgt ham om.|Joar avait un frère. Tu aurais dû lui poser la question.
Nu er der ingen tilbage, der leder efter nogen.|Maintenant, il ne reste personne pour chercher qui que ce soit.
Du lod mig gå. Så nu går jeg ikke!|Tu m'as laissé partir. Alors cette fois, je reste !
Joar, abbedens vagt|Joar, garde de l'abbé
Halfred, Joars bror|Halfred, frère de Joar
Joar kæmper ved din side|Joar se bat à tes côtés
Builds|Builds
Build {0}|Build {0}
Gem alt det udstyr og alle de evner, du bruger nu. Så kan du altid skifte tilbage med ét tryk. Tingene kan ikke sælges eller smadres imens.|Enregistre tout l'équipement et toutes les compétences que tu utilises en ce moment. Tu pourras toujours y revenir d'une simple touche. En attendant, ces objets ne peuvent être ni vendus ni détruits.
Gem her|Enregistrer ici
Gem igen|Enregistrer à nouveau
I brug|Utilisé
I brug, men ændret|Utilisé, mais modifié
Gemt|Enregistré
Skift|Changer
Skift tilbage|Revenir
Ikke, før din ultimative evne er slut|Pas avant la fin de ta compétence ultime
Ikke midt i en kamp|Pas en plein combat
Din vej skiftes i lejren|Ta voie se change au camp
er væk|a disparu
ligger i kisten|est dans le coffre
ligger på våbenvæggen|est au mur d'armes
ligger hos din svend|est chez ton compagnon
{0} ting er ikke i tasken|{0} objets ne sont pas dans le sac
I et build|Dans un build
Den hører til et af dine builds|Fait partie d'un de tes builds
Den ting hører til et af dine builds, så Brok rører den ikke.|Cet objet fait partie d'un de tes builds, alors Brok n'y touche pas.
Den sorte terning|Le Cube noir
Læg gamle ting i den ved bålet i lejren, og prøv dig frem|Mets-y de vieux objets près du feu du camp, et fais des essais
Læg noget i den|Mets quelque chose dedans
Den er kold|Il est froid
Terningen er kold|Le cube est froid
Tre søskende|Trois Sœurs
Tre søskende deler én plads på kroppen. Kun én går derfra, og hun er den stærkeste.|Trois sœurs se partagent une place sur le corps. Une seule en repart, et c'est la plus forte.
Tre ting til samme plads bliver til én på dit niveau, som regel et trin bedre. Tre gule kan blive til noget legendarisk.|Trois objets du même emplacement en deviennent un de ton niveau, souvent d'un cran meilleur. Trois jaunes peuvent donner du légendaire.
Fem blå|Cinq Bleus
Fem blå, som ingen vil have, ved tilsammen, hvor nogen har gravet.|Cinq bleus dont personne ne veut savent, à eux tous, où quelqu'un a creusé.
Fem magiske ting bliver til et skattekort.|Cinq objets magiques deviennent une carte au trésor.
Du har allerede fem skattekort. Grav dem op først.|Tu as déjà cinq cartes au trésor. Va d'abord creuser.
Fem farver|Cinq Couleurs
Rød, blå, gul, grøn og violet. Når de ligger sammen i mørket, begynder de at tale.|Rouge, bleu, jaune, vert et violet. Réunis dans le noir, ils se mettent à parler.
Én af hver af de fem ædelsten bliver til en rune.|Une gemme de chacune des cinq sortes devient une rune.
En hel kriger|Un Guerrier entier
Våben, hoved, krop, hænder og fødder, alle gule. Så rejser der sig én med et navn.|Arme, tête, corps, mains et pieds, tous jaunes. Alors se dresse quelqu'un qui a un nom.
Et våben, en hjelm, en brynje, handsker og støvler, alle sjældne, bliver til en del af et sæt. Helst et, du er i gang med.|Une arme, un casque, une armure, des gants et des bottes, tous rares, deviennent une pièce d'ensemble. De préférence d'un ensemble que tu as commencé.
Tvillinger|Jumeaux
To ens dele af det samme sæt. Den ene går ud for at finde den, der mangler.|Deux pièces identiques du même ensemble. L'une part chercher celle qui manque.
To ens dele fra et sæt bliver til en af de dele, du mangler.|Deux pièces d'ensemble identiques deviennent une des pièces qui te manquent.
Et hul mere|Une Châsse de Plus
To ens runer bider sig ind i det, Brok siger er for småt at bore i.|Deux runes identiques mordent dans ce que Brok dit trop petit pour être percé.
En ring, et smykke, handsker eller støvler og to ens runer: tingen får et hul til en ædelsten eller en rune. Kun ét hul i hver.|Un anneau, une amulette, des gants ou des bottes et deux runes identiques : l'objet gagne une châsse pour une gemme ou une rune. Une seule par objet.
En gammel ven|Un Vieil Ami
Du er vokset fra den. Giv den en rune og en sten uden revner, så følger den med dig igen.|Il n'est plus à ta hauteur. Donne-lui une rune et une pierre sans fêlure, et il t'accompagnera de nouveau.
En grøn eller orange ting, der er mindst tre niveauer bagud, en rune og en klar eller fejlfri ædelsten: tingen kommer op på dit niveau og beholder alt, der er arbejdet på den.|Un objet vert ou orange en retard d'au moins trois niveaux, une rune et une gemme claire ou parfaite : l'objet passe à ton niveau et garde tout le travail fait dessus.
Regnbuen|L'Arc-en-ciel
Blå, gul, grøn og orange. Én af hver, og himlen åbner sig.|Bleu, jaune, vert et orange. Un de chaque, et le ciel s'ouvre.
En magisk, en sjælden, en fra et sæt og en legendarisk ting bliver til en legendarisk ting, du ikke har.|Un objet magique, un rare, un d'ensemble et un légendaire deviennent un objet légendaire que tu n'as pas.
Samme navn|Même Nom
To med det samme navn. Den ene husker, hvem den var i gamle dage.|Deux qui portent le même nom. L'un se souvient de qui il était dans l'ancien temps.
To legendariske ting med samme navn bliver til én, der er ældgammel og en tredjedel stærkere. Den bedste af de to bliver.|Deux objets légendaires du même nom en deviennent un seul, antique et plus fort d'un tiers. Le meilleur des deux reste.
De tre ældste|Les Trois Aînés
Tre orange med hvert sit navn går ind. Én kommer ud, og den er ældre end dem alle.|Trois orange, chacun avec son nom, y entrent. Un seul en sort, et il est plus vieux qu'eux tous.
Tre forskellige legendariske ting bliver til en ældgammel, du ikke har.|Trois objets légendaires différents deviennent un objet antique que tu n'as pas.
Den venter på mere.|Il en attend plus.
Kold. De her hører ikke sammen.|Froid. Ceux-là ne vont pas ensemble.
Den bliver lun. Der mangler noget.|Il tiédit. Il manque quelque chose.
Den brænder. Luk den.|Il brûle. Ferme-le.
Den drejer|Il tourne
Tingene kommer ikke ud igen.|Les objets n'en ressortiront pas.
Luk terningen|Fermer le cube
Tag ud|Retirer
Vis det nu|Montrer maintenant
Læg noget nyt i|Mettre autre chose
Tag den på|Équiper
Stenene, der sad i det gamle, ligger i din pung.|Les pierres des vieux objets sont dans ta bourse.
Tasken er tom. Ting, du har på, kan ikke lægges i.|Le sac est vide. Ce que tu portes ne peut pas y aller.
I et build. Den kan ikke lægges i|Dans un build. Impossible à mettre
Låst. Den kan ikke lægges i|Verrouillé. Impossible à mettre
Tryk på en ting for at lægge den i.|Touche un objet pour le mettre dedans.
Du mangler noget|Il te manque quelque chose
Læg i|Mettre dedans
Kom igen, når du er på niveau {0}|Reviens au niveau {0}
Den rører på sig, men den venter, til du er på niveau {0}.|Il remue, mais il attend que tu sois au niveau {0}.
Siden er stadig glat. Kom igen på niveau {0}.|Cette face est encore lisse. Reviens au niveau {0}.
{0} er bedre end det, du har på.|{0} : mieux que ce que tu portes.
{0} er bedre end det, din svend har på.|{0} : mieux que ce que porte ton compagnon.
Ny opskrift, {0} af {1}|Nouvelle recette, {0} sur {1}
Gåder {0} af {1}|Énigmes {0} sur {1}
Der er et kryds på {0}. Stil dig på krydset for at grave.|Il y a une croix ici : {0}. Place-toi sur la croix pour creuser.
Fiskested|Coin de Pêche
Fisk her|Pêcher ici
Træk op!|Ferre !
Skalle|Gardon
Aborre|Perche
Gedde|Brochet
Suder|Tanche
Ål|Anguille
Malle|Silure
Sild|Hareng
Torsk|Morue
Havkat|Loup de mer
Sandkarpe|Carpe des sables
Solaborre|Perche soleil
Oasemalle|Silure d'oasis
Løje|Ablette
Ørred|Truite
Laks|Saumon
Karusse|Carassin
Mudderål|Anguille des vases
Kæmpemalle|Silure géant
Sælg {0} fisk for {1} guld|Vendre {0} poissons pour {1} or
{0} fisk til Ylva for {1} guld|{0} poissons pour Ylva, {1} or
Alt|Tout
Vis i tasken|Voir dans le sac
Rør skærmen|Touche l'écran
Der er ikke kommet noget nyt, siden du sidst så i tasken.|Rien de nouveau depuis ton dernier coup d'œil dans le sac.
Du har ikke noget af den slags i tasken.|Tu n'as rien de ce genre dans le sac.
Dine fisk|Tes poissons
Andre fisk|Autres poissons
Ylva i lejren køber dem alle for {0} guld. De fylder ikke i tasken.|Ylva, au camp, les achète tous pour {0} or. Ils ne prennent pas de place dans le sac.
Vagn|Vagn
Aslaug|Aslaug
Mette|Mette
Frida|Frida
Rolf|Rolf
Sølva|Solva
Villum|Villum
Kresten|Kresten
Abelone|Abelone
Husker dig|Se souvient de toi
Fylder dit bælte|Remplit ta ceinture
Manden i snaren|L'Homme pris au Collet
Grin bare. Jeg satte selv den snare, og jeg glemte hvor. Den holder. Det gør mine altid.|Vas-y, ris. Ce collet, je l'ai posé moi-même, et j'ai oublié où. Il tient. Les miens tiennent toujours.
Skær ham fri|Le libérer
Han kender alle fugle|Il connaît tous les oiseaux
Tak. Fuglene her fortæller mig alt. Nu fortæller de også dig det.|Merci. Les oiseaux d'ici me racontent tout. Maintenant, ils te le raconteront aussi.
Du skar snaresætteren fri.|Tu as libéré le poseur de collets.
Vagns fugle leder for dig i Sangskoven: Alle kister står på kortet fra starten.|Les oiseaux de Vagn cherchent pour toi dans le Bois chantant : tous les coffres sont sur la carte dès le départ.
Tag hans fangst|Prendre sa prise
Guld og et godt skind|De l'or et une bonne peau
Så gå. Men se dig godt for. Jeg har sat flere, end jeg kan huske.|Alors va. Mais regarde où tu marches. J'en ai posé plus que je ne peux m'en souvenir.
Du tog fangsten og lod ham hænge.|Tu as pris la prise et tu l'as laissé pendu.
Vagn kom selv ned. Han ventede ved vejen i Sangskoven med sine venner.|Vagn est descendu tout seul. Il attendait au bord de la route, dans le Bois chantant, avec ses amis.
Vagns fugle har set efter|Les oiseaux de Vagn ont cherché
Alle kister står på kortet|Tous les coffres sont sur la carte
Vagn, der kom ned igen|Vagn, celui qui est redescendu
Hører du dem? De siger, hvor kisterne er. De siger også, at du går for tungt.|Tu les entends ? Ils disent où sont les coffres. Ils disent aussi que tu marches trop lourdement.
Der var du! Det tog mig to dage at komme ned. Jeg brugte dem på at tænke på dig.|Te voilà ! J'ai mis deux jours à descendre. Je les ai passés à penser à toi.
Du gik lige i den. Nej, vent. Det var mig igen.|Tu as marché en plein dedans. Non, attends. C'était encore moi.
Stenen uden navn|La Pierre sans Nom
Kan du se mig? Der står intet navn på min sten. Jeg hed Aslaug. Jeg tror nok, at jeg hed Aslaug.|Tu me vois ? Il n'y a pas de nom sur ma pierre. Je m'appelais Aslaug. Je crois que je m'appelais Aslaug.
Rids hendes navn|Graver son nom
Så er hun husket|Alors on se souviendra d'elle
Aslaug. Der står det. Så glemmer jeg heller ikke dig.|Aslaug. C'est écrit. Alors je ne t'oublierai pas non plus.
Du ridsede Aslaugs navn i stenen.|Tu as gravé le nom d'Aslaug dans la pierre.
Aslaug går med dig i Den døde skov. Når du er ved at falde, løfter hun dig op, én gang for hvert besøg.|Aslaug marche avec toi dans la Forêt morte. Quand tu vas tomber, elle te relève, une fois par visite.
Tag ringen|Prendre l'anneau
Den ligger på stenen|Il est posé sur la pierre
Den ring var det eneste, jeg kunne huske.|Cet anneau, c'était la seule chose dont je me souvenais.
Du tog ringen fra stenen uden navn.|Tu as pris l'anneau de la pierre sans nom.
Aslaug ledte efter sin ring. Hun fandt dig.|Aslaug cherchait son anneau. C'est sur toi qu'elle est tombée.
Aslaug løfter dig op|Aslaug te relève
Aslaug, som ingen husker|Aslaug, dont nul ne se souvient
Jeg går ved siden af dig herinde. Du kan ikke høre mig, men det gør skoven.|Ici, je marche à côté de toi. Tu ne m'entends pas, mais la forêt, si.
Ikke endnu. Der er ikke plads til dit navn her.|Pas encore. Il n'y a pas de place pour ton nom, ici.
Du har noget på fingeren. Det er mit. Det er alt det, der er mig.|Tu as quelque chose au doigt. C'est à moi. C'est tout ce qui reste de moi.
Nu kan jeg ikke engang huske, hvorfor jeg var vred.|Maintenant, je ne sais même plus pourquoi j'étais en colère.
Mette og kisten|Mette et le Coffre
Stå ikke bare der! Mosen har mit ene ben, og min kiste har det andet. Du når kun at trække én af os op!|Ne reste pas planté là ! La tourbière tient une de mes jambes, et mon coffre l'autre. Tu n'as le temps d'en sortir qu'un de nous deux !
Træk Mette op|Sortir Mette
Kisten synker|Le coffre coule
Der røg ti års varer. Men jeg har benet endnu. Kom forbi, så giver jeg en flaske.|Voilà dix ans de marchandises envolés. Mais j'ai encore ma jambe. Passe me voir, je t'offre une fiole.
Du trak Mette op og lod kisten synke.|Tu as sorti Mette et laissé couler le coffre.
Mette har en bod ved vejen i Tågemosen. Hun fylder dit bælte, når du har kæmpet for det.|Mette tient un étal au bord de la route, dans la Tourbière des Brumes. Elle remplit ta ceinture quand tu as combattu pour ça.
Træk kisten op|Sortir le coffre
Den er tung af guld|Il est lourd d'or
Kisten? Du tager kisten?|Le coffre ? Tu prends le coffre ?
Du trak kisten op og lod mosen beholde Mette.|Tu as sorti le coffre et laissé Mette à la tourbière.
Mosen gav Mette tilbage. Hun ventede på dig ved vejen i Tågemosen.|La tourbière a rendu Mette. Elle t'attendait au bord de la route, dans la Tourbière des Brumes.
Mette fra mosen|Mette des tourbières
Her. Drik den ikke på én gang. Jo, gør bare det. Det er derfor, de er små.|Tiens. Ne bois pas tout d'un coup. Oh, et puis si. C'est pour ça qu'elles sont petites.
Dit bælte er jo fuldt. Kom igen, når du har slået på noget.|Ta ceinture est pleine. Reviens quand tu auras tapé sur quelque chose.
Jeg har fået en ny kiste. Den er af træ, der flyder. Man lærer jo.|J'ai un nouveau coffre. En bois qui flotte. On apprend.
Kisten flød. Det gjorde jeg ikke.|Le coffre a flotté. Pas moi.
Behold den. Bunden var alligevel fuld af vand.|Garde-le. De toute façon, le fond était plein d'eau.
Sangskoven synger igen. Den er lidt ude af øvelse.|Le Bois chantant chante de nouveau. Il manque un peu d'entraînement.
Der står røg op mellem de døde træer. Det er ikke ild. Det er nogen, der laver mad.|De la fumée monte entre les arbres morts. Ce n'est pas un incendie. C'est quelqu'un qui cuisine.
Der hænger lygter i mosen i aften. Denne gang er det nogen, der vil have dig til at finde hjem.|Des lanternes pendent dans la tourbière, ce soir. Cette fois, c'est quelqu'un qui veut que tu retrouves ton chemin.
Hør! Nattergalen har fundet sin tone igen. Jeg vidste ikke, at jeg savnede den.|Écoute ! Le rossignol a retrouvé sa note. Je ne savais pas qu'elle me manquait.
Jeg går bare en tur. Tænk, at man kan sige det her.|Je me promène, c'est tout. Dire qu'on peut dire ça ici.
Jeg har sat dør i huset. Ikke for at lukke nogen ude. Bare for at kunne åbne den.|J'ai mis une porte à la maison. Pas pour enfermer dehors. Juste pour pouvoir l'ouvrir.
Rødderne rykker sig ikke mere, når jeg træder på dem.|Les racines ne bougent plus quand je marche dessus.
Kongen i højen er holdt op med at tælle os. Så begyndte vi at blive flere.|Le roi du tertre a cessé de nous compter. Alors on a commencé à être plus nombreux.
Jeg har plantet et træ. Et levende. Sig det ikke til de andre træer.|J'ai planté un arbre. Un vivant. Ne le dis pas aux autres arbres.
Jeg sov med vinduet åbent i nat. I Den døde skov! Min kone tror ikke på det.|J'ai dormi la fenêtre ouverte, cette nuit. Dans la Forêt morte ! Ma femme n'y croit pas.
Der er en sti her igen. Den kommer af, at nogen går på den.|Il y a de nouveau un sentier, ici. C'est parce que des gens y marchent.
Kroen er lukket for altid. Så nu drikker vi hjemme, og det er meget bedre.|L'auberge est fermée pour de bon. Alors on boit à la maison, et c'est bien mieux.
Hvis en lygte vinker til dig, så er det bare mig.|Si une lanterne te fait signe, ce n'est que moi.
Tågen letter om morgenen nu. Jeg har opdaget, at jeg har en nabo.|Le brouillard se lève le matin, maintenant. J'ai découvert que j'ai un voisin.
Pas på det tredje bræt. Alt andet kan du stole på.|Attention à la troisième planche. Le reste est solide.
Rodkongen er væk, og fuglene er kommet hjem. De spurgte efter dig. På deres måde.|Le Roi des Racines n'est plus, et les oiseaux sont rentrés. Ils ont demandé de tes nouvelles. À leur façon.
Bierne summer dit navn nu. Det lyder som alt det andet, de summer. Men jeg kan høre det.|Les abeilles bourdonnent ton nom, maintenant. Ça ressemble à tout ce qu'elles bourdonnent. Mais moi, je l'entends.
Vagn siger, at du skar ham ned. Han siger det til alle. Også til træerne.|Vagn dit que tu l'as décroché. Il le raconte à tout le monde. Même aux arbres.
Nogen lod Vagn hænge i sin egen snare. Jeg spørger ikke, hvem det var.|Quelqu'un a laissé Vagn pendu dans son propre collet. Je ne demande pas qui.
Kong Hald er faldet? Så har jeg stået vagt mod ingenting siden i tirsdags.|Le roi Hald est tombé ? Alors je monte la garde contre rien depuis mardi.
Træerne hvisker mindre, efter at kongen faldt. Nu kan jeg høre, hvad de siger. Det er mest om vejret.|Les arbres chuchotent moins depuis la chute du roi. Maintenant, j'entends ce qu'ils disent. Ça parle surtout du temps.
Der står et navn på stenen ved vejen nu. Aslaug. Hun passede børn i min gade. Jeg havde glemt det.|Il y a un nom sur la pierre, au bord de la route, maintenant. Aslaug. Elle gardait les enfants dans ma rue. J'avais oublié.
Der græder nogen ved stenen om natten. Hun siger, at hun mangler en ring.|Quelqu'un pleure près de la pierre, la nuit. Elle dit qu'il lui manque un anneau.
Krofatter er død, og jeg skyldte ham for tolv krus. Jeg giver dig ét af dem.|L'aubergiste est mort, et je lui devais douze chopes. Je t'en offre une.
Siden kroen lukkede, bliver mine lygter hængende. Der er ingen, der flytter dem længere.|Depuis que l'auberge a fermé, mes lanternes restent où je les accroche. Plus personne ne les déplace.
Mette solgte mig en flaske i dag. Hun sagde, at du trak hende op. Og at du er stærk, men langsom.|Mette m'a vendu une fiole aujourd'hui. Elle a dit que tu l'as sortie de là. Et que tu as de la force, mais pas de vitesse.
Mettes hat flød forbi i går. Kun hatten. Har du set hende?|Le chapeau de Mette est passé en flottant, hier. Juste le chapeau. Tu l'as vue ?
Let for dig nu. Her er der kun lidt guld og få sjældne ting.|Facile pour toi, maintenant. Ici, il n'y a qu'un peu d'or et peu d'objets rares.
To veje venter|Deux voies t'attendent
Ny evne på niveau {0}|Nouvelle compétence au niveau {0}
Ny ultimativ på niveau {0}|Nouvelle ultime au niveau {0}
Evne på niveau {0}|Compétence au niveau {0}
Ultimativ på niveau {0}|Ultime au niveau {0}
Se {0}|Voir {0}
Det nye kommer af sig selv.|Les nouveautés arrivent toutes seules.
Vælg én. Du beholder alle dine evner, og det nye kommer af sig selv.|Choisis-en une. Tu gardes toutes tes compétences, et les nouveautés arrivent toutes seules.
Dine tre knapper|Tes trois boutons
Træk en evne over på en af de tre knapper|Fais glisser une compétence sur l'un des trois boutons
Træk den over på en af de tre knapper.|Fais-la glisser sur l'un des trois boutons.
Den har sin egen knap|Elle a son propre bouton
Lær evnen først|Apprends d'abord la compétence
Den virker altid og skal ikke ligge på en knap|Elle agit toujours et n'a pas besoin de bouton
Den slap væk|Il s'est échappé
Rudskalle|Rotengle
Karpe|Carpe
Stør|Esturgeon
En kæmpe falk af ånd flyver over dig i otte sekunder. Den slår ned dér, hvor der er flest fjender.|Un gigantesque faucon fantôme vole au-dessus de toi pendant huit secondes. Il fond là où il y a le plus d'ennemis.
Solridder|Chevalier du Soleil
Hellig ild, der heler|Un feu sacré qui soigne
Kald solen ned over fjenderne. Lyset brænder dem og heler dig.|Appelle le soleil sur les ennemis. La lumière les brûle et te soigne.
Hvert tredje slag sender en stråle af lys gennem fjenderne foran dig. Rammer den, heler den dig lidt.|Un coup sur trois lance un rayon de lumière à travers les ennemis devant toi. S'il touche, il te soigne un peu.
Solfald|Chute du Soleil
En sol tænder sig over fjenderne og brænder dem. Så falder den, og du heles for hver, den rammer.|Un soleil s'allume au-dessus des ennemis et les brûle. Puis il tombe, et chaque ennemi touché te soigne.
Lysets vinger|Ailes de Lumière
Du får vinger af lys i otte sekunder. De heler dig hele tiden, og lyset slår ned i fjenderne omkring dig.|Tu as des ailes de lumière pendant huit secondes. Elles te soignent sans cesse, et la lumière frappe les ennemis autour de toi.
Jernfæstning|Forteresse de Fer
Skjold og pigge, stå fast|Bouclier et pointes, tiens bon
Stil dig midt i flokken. Den, der slår på dig, får slaget igen.|Place-toi au milieu de la mêlée. Celui qui te frappe reçoit son coup en retour.
Du tager 12 % mindre skade. Når du bliver ramt, springer der splinter af jern ud i alle omkring dig.|Tu subis 12 % de dégâts en moins. Quand tu prends un coup, des éclats de fer jaillissent sur tous ceux qui t'entourent.
Piggeskjold|Bouclier à Pointes
I fire sekunder tager du halvt så meget skade, og piggene slår ud i alle omkring dig. Til sidst springer de af.|Pendant quatre secondes, tu subis deux fois moins de dégâts, et les pointes frappent tous ceux qui t'entourent. À la fin, elles se détachent.
Den levende borg|Le Château vivant
Du bliver til en borg af stål i otte sekunder. Næsten intet gør skade på dig, og jorden ryster for hvert skridt.|Tu deviens un château d'acier pendant huit secondes. Presque rien ne te blesse, et le sol tremble à chaque pas.
Bladdanser|Danseur de Lames
Klinger, helt tæt på|Des lames, au plus près
Bliv i bevægelse midt i flokken. Jo længere du danser, jo hurtigere slår du.|Reste en mouvement au milieu de la mêlée. Plus tu danses, plus tu frappes vite.
Dansetrin|Pas de Danse
Stålhud|Peau d'Acier
Blodtrang|Soif de Sang
Hvert tungt slag og hvert drab er et trin. Et trin giver 5 % hurtigere slag og 2 % mere fart, op til seks trin.|Chaque coup lourd et chaque ennemi tué compte pour un pas. Un pas donne 5 % de vitesse d'attaque et 2 % de vitesse en plus, jusqu'à six pas.
Angrebsfart, seks trin|Vitesse d'attaque, six pas
Klingekrans|Couronne de Lames
Seks krumme klinger kredser om dig i fem sekunder. Så flyver de ud til alle sider.|Six lames courbes tournent autour de toi pendant cinq secondes. Puis elles partent de tous côtés.
Den røde dans|La Danse rouge
Du snurrer med klingerne ude i otte sekunder. Du løber hurtigere og tager halvt så meget skade.|Tu tournoies lames tendues pendant huit secondes. Tu cours plus vite et tu subis deux fois moins de dégâts.
Genganger|Revenant
Skygger, der kæmper for dig|Des ombres qui se battent pour toi
Kald skyggerne op af jorden, og lad dem slå, mens du holder dig væk.|Appelle les ombres hors du sol, et laisse-les frapper pendant que tu restes à l'écart.
Skyggefølge|Cortège d'Ombres
Fælder du en fjende, rejser der sig en skygge, som kæmper for dig i syv sekunder. Du kan have tre. Alle, der hjælper dig, slår 20 % hårdere.|Quand tu abats un ennemi, une ombre se dresse et se bat pour toi pendant sept secondes. Tu peux en avoir trois. Tous tes alliés frappent 20 % plus fort.
Skyggehånd|Main d'Ombre
En hånd griber op af jorden og holder fjenderne fast. Den trækker en mørk tvilling med op, som bliver og kæmper.|Une main jaillit du sol et retient les ennemis. Elle fait surgir un jumeau sombre, qui reste et se bat.
Skyggehæren|L'Armée des Ombres
Syv skygger rejser sig og kæmper for dig i otte sekunder, mens du selv tager mindre skade. Til sidst springer de.|Sept ombres se dressent et se battent pour toi pendant huit secondes, tandis que tu subis moins de dégâts. À la fin, elles éclatent.
Knoglekonge|Roi des Os
En hær af døde|Une armée de morts
Lad de døde kæmpe for dig. Jo flere fjender der falder, jo flere bliver I.|Laisse les morts se battre pour toi. Plus il tombe d'ennemis, plus vous êtes nombreux.
Kongens bud|L'Ordre du Roi
Hver tredje fjende, der falder, rejser sig igen og kæmper for dig. Du kan have tre af dem. Alle dine døde slår 25 % hårdere.|Un ennemi abattu sur trois se relève et se bat pour toi. Tu peux en avoir trois. Tous tes morts frappent 25 % plus fort.
Knoglenæve|Poing d'Os
En kæmpe næve af knogler bryder op af jorden og slår alle omkuld. To skeletter kravler op af hullet efter den.|Un énorme poing d'os jaillit du sol et renverse tout le monde. Deux squelettes sortent du trou à sa suite.
Den døde konge|Le Roi mort
Kongen rejser sig og kæmper for dig i ni sekunder. Han tager en del af slagene for dig, og jorden ryster, når han slår.|Le roi se dresse et se bat pour toi pendant neuf secondes. Il encaisse une partie des coups à ta place, et le sol tremble quand il frappe.
Blodfyrste|Prince de Sang
Blod for liv, tæt på|Du sang pour la vie, au corps à corps
Brug dit eget blod som våben, og drik det igen fra fjenderne.|Fais de ton sang une arme, et reprends-le aux ennemis.
Jo mindre liv du har, jo hårdere slår du, fra 6 til 30 %. Hvert drab giver dig 3 % af dit liv.|Moins tu as de vie, plus tu frappes fort, de 6 à 30 %. Chaque ennemi tué te rend 3 % de ta vie.
Skade med lidt liv|Dégâts avec peu de vie
Blodpigge|Pointes de Sang
Tre pigge af dit eget blod skyder op af jorden foran dig. Det koster lidt liv, men du heles for hver, de rammer.|Trois pointes de ton propre sang jaillissent du sol devant toi. Cela coûte un peu de vie, mais chaque ennemi touché te soigne.
Blodbølgen|La Vague de Sang
Bølger af blod ruller ud fra dig i otte sekunder. Du drikker af alle, de rammer.|Des vagues de sang déferlent autour de toi pendant huit secondes. Tu bois à tous ceux qu'elles touchent.
Skarpskytte|Tireuse d'Élite
Ét hårdt skud, langt fra|Un tir puissant, de loin
Hold afstand. Stil fjenderne på række, og skyd gennem dem alle.|Garde tes distances. Aligne les ennemis, et tire à travers eux tous.
Langt sigte|Longue Visée
Jo længere væk fjenden er, jo hårdere rammer du. Helt op til 25 % mere skade.|Plus l'ennemi est loin, plus tu frappes fort. Jusqu'à 25 % de dégâts en plus.
Skade på lang afstand|Dégâts à longue distance
Mesterskud|Tir de Maître
Du trækker vejret og skyder én pil, der går gennem alt på sin vej. Fælder den nogen, er den klar igen på den halve tid.|Tu prends ton souffle et tires une flèche qui traverse tout sur son passage. Si elle tue, elle est de nouveau prête en moitié moins de temps.
Himmelpilen|La Flèche du Ciel
En kæmpe pil af lys flyver gennem alle fjender. Den vender selv om og kommer igen seks gange.|Une immense flèche de lumière traverse tous les ennemis. Elle fait demi-tour toute seule et revient six fois.
Flokfører|Meneuse de Volée
Flere falke, der jager for dig|Plus de faucons qui chassent pour toi
Peg fjenderne ud, og bliv i bevægelse, mens falkene slår ned.|Désigne les ennemis, et reste en mouvement pendant que les faucons fondent.
Flokken|La Volée
En åndefalk følger dig altid og jager selv. Alle dine falke slår 15 % hårdere.|Un faucon fantôme te suit toujours et chasse tout seul. Tous tes faucons frappent 15 % plus fort.
Tre dyk|Trois Piqués
Tre falke dykker ned på det samme sted, den ene efter den anden. De, der bliver ramt, tager mere skade bagefter.|Trois faucons fondent sur le même endroit, l'un après l'autre. Ceux qu'ils touchent subissent ensuite plus de dégâts.
Den store falk|Le Grand Faucon
Der er lys i hvert eneste vindue, og nogen har sat en ekstra stol frem.|Il y a de la lumière à chaque fenêtre, et quelqu'un a mis une chaise de plus.
De har hængt mørke faner op. Ingen siger, at det er for din skyld.|Ils ont accroché des bannières sombres. Personne ne dit que c'est à cause de toi.
Der er lys i nogle af vinduerne. I de andre er gardinet trukket for.|Il y a de la lumière à certaines fenêtres. Aux autres, le rideau est tiré.
Lige kommet til|Nouveau venu
Vagt|Garde
Vi hørte, at man kan sove her. Så vi gik hele natten.|On a entendu dire qu'on pouvait dormir ici. Alors on a marché toute la nuit.
Jeg har fået et vindue. Et helt vindue.|On m'a donné une fenêtre. Une fenêtre entière.
Kan du danse? Nej, heller ikke jeg. Kom.|Tu sais danser ? Non, moi non plus. Viens.
Jeg synger med på det hele. Jeg kan bare ikke ordene.|Je chante avec tout le monde. C'est juste que je ne connais pas les paroles.
Min søn vil vise dig sit træsværd. Sig, at det er godt.|Mon fils veut te montrer son épée en bois. Dis-lui qu'elle est belle.
Jeg solgte alt og gik herhen. Jeg fortryder ikke.|J'ai tout vendu et je suis venu à pied. Je ne regrette rien.
Ingen ballade på min vagt. Heller ikke din. Undskyld.|Pas de grabuge pendant ma garde. Toi non plus. Pardon.
Alt er roligt. Det bliver det, når du går forbi.|Tout est calme. Ça le devient quand tu passes.
Jeg står her, så de andre kan sove. De bad om det, da du kom hjem.|Je reste là pour que les autres puissent dormir. Ils l'ont demandé à ton retour.
Vi hilser på dig. Det er en ordre.|On te salue. C'est un ordre.
Fanerne er mørke nu. Det var folks eget valg.|Les bannières sont sombres, maintenant. C'est le choix des gens.
Jeg ved, hvad du gjorde. Derfor står jeg ret.|Je sais ce que tu as fait. C'est pour ça que je me tiens droit.
Morvar fik lov at sove. Det er mere, end han gav os. Det var pænt af dig.|Morvar a eu le droit de dormir. C'est plus que ce qu'il nous a donné. C'était bon de ta part.
Du bærer noget af Morvar nu. Vi mærkede det, før du nåede porten.|Tu portes quelque chose de Morvar, maintenant. On l'a senti avant que tu n'arrives à la porte.
Brok fortalte mig om sin bror. Det var dig, der sagde det til ham. Det skulle siges.|Brok m'a parlé de son frère. C'est toi qui le lui as dit. Il fallait que ce soit dit.
Brok synger i smedjen. Han synger ikke godt. Men det er din skyld, og jeg takker.|Brok chante dans la forge. Il ne chante pas bien. Mais c'est grâce à toi, et je te remercie.
Brok spurgte, og du svarede ikke. Jeg så det på ham. Jeg så det også på dig.|Brok a demandé, et tu n'as pas répondu. Je l'ai vu sur lui. Je l'ai vu sur toi aussi.
Der er noget, du ikke har sagt til Brok. Kul ryger, når det bliver gemt for længe.|Il y a une chose que tu n'as pas dite à Brok. Le charbon fume quand on le cache trop longtemps.
Du ringede, og Stemmen sover. Jeg holder øje med rebet, når du er ude.|Tu as sonné la cloche, et la Voix dort. Je veille sur la corde quand tu n'es pas là.
Da du ringede med klokken, holdt børnene op med at græde om natten. Jeg lytter stadig efter dem.|Quand tu as sonné la cloche, les enfants ont cessé de pleurer la nuit. Je tends encore l'oreille.
Du knuste knebelen. Der er ingen, der svarer mig mere. Jeg vænner mig til det.|Tu as brisé le battant. Plus personne ne me répond. Je m'y habitue.
Klokken kommer aldrig til at ringe igen. Så må vi selv holde styr på tiden.|La cloche ne sonnera plus jamais. À nous de compter les heures.
Du gav havet en hel krone tilbage. Af guld. Jeg sov dårligt den nat.|Tu as rendu une couronne entière à la mer. En or. J'ai mal dormi, cette nuit-là.
Kronen ligger på bunden, hvor den hører til. Mine folk sover. Tak.|La couronne repose au fond, là où est sa place. Les miens dorment. Merci.
Den krone, du beholdt. Nej, jeg vil ikke købe den. Ikke for noget.|La couronne que tu as gardée. Non, je ne veux pas l'acheter. À aucun prix.
Havet gør, som du siger. Sig noget pænt til det en gang imellem.|La mer fait ce que tu dis. Dis-lui quelque chose de gentil, de temps en temps.
Er det rigtigt, at du fortalte den en historie? Var jeg med?|C'est vrai que tu lui as raconté une histoire ? J'étais dedans ?
Du satte dig og fortalte mørket en historie. Det havde ingen af os turdet.|Tu as pris place et raconté une histoire aux ténèbres. Aucun de nous n'aurait osé.
De siger, at du bare tav, til den gik. Jeg kunne ikke have holdt min mund.|On dit que tu as gardé le silence jusqu'à ce qu'elle parte. Moi, je n'aurais pas pu tenir ma langue.
Du sagde ingenting, og den lukkede øjet. Sådan gør man også med ulve.|Tu n'as rien dit, et elle a fermé l'œil. C'est comme ça qu'on fait avec les loups, aussi.
Jeg kan høre folk le igen. Det begyndte med dig.|J'entends de nouveau les gens rire. Ça a commencé avec toi.
Kom ind i varmen. Smedjen er altid åben for dig.|Viens au chaud. La forge t'est toujours ouverte.
Jeg har hængt buen op. Kun for i aften.|J'ai raccroché mon arc. Juste pour ce soir.
Folk er glade. Glade folk køber mere. Bliv endelig ved.|Les gens sont heureux. Les gens heureux achètent plus. Surtout, continue.
Der er altid en skål til dig. Den største.|Il y a toujours un bol pour toi. Le plus grand.
Børnene leger, at de er dig. De slås om det.|Les enfants jouent à être toi. Ils se disputent le rôle.
De bliver stille, når du kommer. Jeg kan høre det bedre end dem.|Ils se taisent quand tu arrives. Je l'entends mieux qu'eux.
Du gjorde det, der skulle gøres. Jeg spørger ikke om mere.|Tu as fait ce qu'il fallait faire. Je n'en demande pas plus.
Folk sover trygt, fordi du er her. De låser også døren. Af samme grund.|Les gens dorment tranquilles parce que tu es là. Ils ferment aussi leur porte à clé. Pour la même raison.
Prisen er den samme for dig. Selvfølgelig er den det.|Le prix est le même pour toi. Bien sûr que oui.
Sæt dig endelig. De andre var alligevel ved at gå.|Assieds-toi donc. Les autres allaient partir, de toute façon.
Børnene leger ikke ved porten, når du er hjemme. Det går over.|Les enfants ne jouent pas près de la porte quand tu es là. Ça passera.
Nogle af dem takker dig. Andre tier. Begge dele er ærligt.|Certains te remercient. D'autres se taisent. Les deux sont honnêtes.
Du har gjort godt, og du har gjort ondt. Det har jeg også.|Tu as fait du bien, et tu as fait du mal. Moi aussi.
De taler om dig ved bålet. De bliver ikke enige.|Ils parlent de toi près du feu. Ils ne tombent pas d'accord.
Halvdelen vil give dig hånden. Den anden halvdel holder på pungen.|La moitié veut te serrer la main. L'autre moitié serre sa bourse.
Der er en plads til dig. Sid, hvor du vil. De vænner sig til det.|Il y a une place pour toi. Assieds-toi où tu veux. Ils s'y habitueront.
Nogle af børnene vinker til dig. De andre kigger først på deres mor.|Certains enfants te font signe. Les autres regardent d'abord leur mère.
Tilbage til evnerne|Retour aux compétences
Hvad er det?|Qu'est-ce que c'est ?
Hvad er runer?|Que sont les runes ?
Hvad er ædelsten?|Que sont les gemmes ?
Her får du det|Où en trouver
Det bruger du det til|À quoi ça sert
Det gør dig stærkere, mest hos smeden Brok.|Ça augmente ta puissance, surtout chez Brok le forgeron.
Fjender, kister og krukker|Ennemis, coffres et jarres
Udstyr, du sælger hos Ylva|L'équipement que tu vends à Ylva
Vaks, når han sælger for dig|Rusty, quand il vend pour toi
Kåres dusører|Les primes de Kåre
Forstærk dit udstyr hos Brok|Renforce ton équipement chez Brok
Køb udstyr og eliksirer hos Ylva|Achète de l'équipement et des potions chez Ylva
Byg lejren større hos Grethe|Agrandis le camp avec Grethe
Hug støtter hos Odd|Fais sculpter des statues par Odd
Støv af gammelt udstyr. Det betaler for det arbejde, guld ikke kan klare alene.|La poussière de vieil équipement. Elle paie le travail que l'or seul ne suffit pas à payer.
Udstyr, du sælger hos Ylva. Sjældne ting giver mest|L'équipement que tu vends à Ylva. Les objets rares en donnent le plus
Nye sider i monsterbogen|Nouvelles pages du bestiaire
Prøvesten og revner|Pierres d'épreuve et failles
Brok smeder nyt udstyr til dig|Brok te forge un nouvel équipement
Brok sætter en legendarisk kraft i andet udstyr|Brok met un pouvoir légendaire dans un autre équipement
Brok forstærker udstyr længere end +9|Brok renforce l'équipement au-delà de +9
Grethes bygninger fra trin 2|Les bâtiments de Grethe à partir de l'étape 2
Odds støtter, der virker for altid|Les statues d'Odd, qui durent pour toujours
Større boder til dem, du har reddet|De plus grands étals pour ceux que tu as sauvés
Sæt den i et tomt hul i dit udstyr, så bliver det bedre.|Sertis-la dans une châsse vide de ton équipement pour l'améliorer.
Bosser, anførere og kister|Boss, meneurs et coffres
Gåder og skjulte rum|Énigmes et salles cachées
Skade, når den sidder i dit våben|Des dégâts, si elle est dans ton arme
Forsvar og liv, når den sidder i andet udstyr|De l'armure et de la vie, si elle est dans un autre équipement
Tre ens bliver til én bedre, i tasken eller hos Brok|Trois identiques en font une meilleure, dans le sac ou chez Brok
Sættes i huller som ædelsten. To bestemte runer i samme ting bliver til et runeord med sin egen kraft.|Elles se sertissent comme des gemmes. Deux runes précises dans le même objet forment un mot runique avec son propre pouvoir.
Bosser, anførere og revner|Boss, meneurs et failles
Kåres dusører, en gang imellem|Les primes de Kåre, de temps en temps
Se runeordene hos Brok under Runer|Vois les mots runiques chez Brok, dans Runes
Tre ens bliver til én sjældnere hos Brok|Trois identiques en font une plus rare chez Brok
Det finder du ud af lidt længere fremme. Gem det bare|Tu le découvriras un peu plus loin. Garde-le, c'est tout
Jernstøv|Poussière de fer
Flere pladser i din egen kiste|Plus de place dans ton propre coffre
Statuen står lige ved siden af dig|La statue est juste à côté de toi
Tryk på den, og gå så ud ad porten|Touche-la, puis passe la porte
Klods|Caillou
Zahra|Zahra
Arne|Arne
Tora|Tora
Jens|Jens
Idris|Idris
Leila|Leila
Turid|Turid
Viggo|Viggo
Ørkenrøver|Pillard du désert
Den, der gik i stå|Celui qui s'est arrêté
En smeltegolem står midt i et skridt. Den gik i stå på vej et sted hen. Inde i brystet er der en enkelt glød tilbage.|Un golem en fusion s'est figé au milieu d'un pas. Il s'est arrêté en allant quelque part. Dans sa poitrine, il reste une seule braise.
Pust til gløden|Souffler sur la braise
Koster halvdelen af dit liv lige nu|Coûte la moitié de ta vie actuelle
Gløden vokser. Den tager det skridt, den begyndte på for hundrede år siden. Så går den efter dig.|La braise grandit. Il termine le pas commencé il y a cent ans. Puis il te suit.
Du pustede til gløden i den golem, der var gået i stå.|Tu as soufflé sur la braise du golem qui s'était arrêté.
Klods går med dig i Slaggemarken, hver gang du kommer. Han er ikke hurtig. Han er bare med.|Caillou marche avec toi dans les Champs de Scories chaque fois que tu viens. Il n'est pas rapide. Il est là, c'est tout.
Tag kernen|Prendre le cœur
Kernen er lun i hånden. Længere henne ad vejen er der noget tungt, der vender sig om.|Le cœur est tiède dans ta main. Plus loin sur la route, quelque chose de lourd se retourne.
Du tog kernen ud af den golem, der var gået i stå.|Tu as pris le cœur du golem qui s'était arrêté.
Den havde en bror. Han gik ikke i stå.|Il avait un frère. Lui ne s'est pas arrêté.
Klods går med dig|Caillou t'accompagne
Klods' bror, der vågnede|Le frère de Caillou, réveillé
Klods' bror|Le frère de Caillou
Klods har stået og ventet på dig. Der er en lille kreds af varme rundt om fødderne.|Caillou t'attendait ici. Il y a un petit cercle de chaleur autour de ses pieds.
Den ser på din taske. Den kan høre, hvad der ligger i den.|Il regarde ton sac. Il entend ce qu'il y a dedans.
Den falder på knæ først. Så bliver den til sten igen, med hånden rakt frem.|Il tombe d'abord à genoux. Puis il redevient pierre, la main tendue.
Røvernes dronning|Reine des pillards
Stop. Du vinder. Mine folk får intet at spise, hvis jeg dør her. Så sig, hvad det skal koste.|Arrête. Tu as gagné. Mes gens n'auront rien à manger si je meurs ici. Alors dis ton prix.
Tag hendes løfte|Accepter sa promesse
Røverne lader dig gå fri|Les pillards te laissent passer
Så hør mit løfte. Min lejr er din. Mit vand er dit. Det lover jeg kun én gang.|Alors écoute ma promesse. Mon camp est à toi. Mon eau est à toi. Je ne promets ça qu'une fois.
Du lod Zahra gå og tog hendes løfte.|Tu as laissé partir Zahra et accepté sa promesse.
Røverne på Det store sand er dine venner. I deres lejr er der ingen, der slår, og kisten er din.|Les pillards du Grand Sable sont tes amis. Dans leur camp, personne ne frappe, et le coffre est à toi.
Tag hendes skat|Prendre son trésor
Guld og en sjælden ting|De l'or et un objet rare
Tag den. Men du har lige taget brødet fra fyrre mennesker.|Prends-le. Mais tu viens de prendre le pain de quarante personnes.
Du tog røvernes skat.|Tu as pris le trésor des pillards.
Zahra kom efter skatten. Hun havde alle dem med, der var sultne.|Zahra est venue pour le trésor. Avec elle, tous ceux qui avaient faim.
Zahra, røvernes dronning|Zahra, reine des pillards
Røvernes lejr er din|Le camp des pillards est à toi
Der er ingen, der slår derinde|Personne n'y frappe
Der er du. Tag af kisten. Vi har allerede talt den, så lad som om du ikke ved det.|Te voilà. Sers-toi dans le coffre. On a déjà tout compté, alors fais comme si tu ne le savais pas.
Sov her, hvis du vil. Mine folk stjæler kun fra dem, de ikke kender.|Dors ici, si tu veux. Mes gens ne volent que ceux qu'ils ne connaissent pas.
Han nikker til dig. Det er mere, end karavanerne nogensinde har fået.|Il te fait un signe de tête. C'est plus que ce que les caravanes ont jamais eu.
Skatten var ikke min. Den var deres. Se dem i øjnene denne gang.|Le trésor n'était pas à moi. Il était à eux. Regarde-les dans les yeux, cette fois.
Så giv dem i det mindste vand. Jeg beder dig.|Alors donne-leur au moins de l'eau. Je t'en prie.
Hils|Saluer
Det sidste bål|Le Dernier Feu
Sæt dig, hvis du vil. Der er til en halv time endnu. Jeg har lyst til at se det gå ud sammen med nogen.|Assieds-toi, si tu veux. Il y en a encore pour une demi-heure. J'aimerais le regarder s'éteindre avec quelqu'un.
Hæld en eliksir på ilden|Verser une potion sur le feu
Se nu der! Så højt har det ikke brændt, siden min kone levede. Kom igen. Der er altid plads.|Regarde-moi ça ! Il n'a pas brûlé aussi haut depuis que ma femme n'est plus là. Reviens. Il y a toujours de la place.
Du gav din eliksir til den gamle mands bål.|Tu as donné ta potion au feu du vieil homme.
Arnes bål brænder ved vejen i Hvidvidden. Det heler dig og giver varme med på vejen.|Le feu d'Arne brûle au bord de la route, dans la Blanche Étendue. Il te soigne et te donne de la chaleur pour la suite.
Tag hans pels|Prendre sa fourrure
Den er tyk og varm|Elle est épaisse et chaude
Ja. Du skal jo også videre. Hundene forstår det nok ikke.|Oui. Toi aussi, tu dois avancer. Les chiens ne comprendront sans doute pas.
Du tog pelsen fra den gamle mand ved bålet.|Tu as pris la fourrure du vieil homme près du feu.
Arnes hunde kunne lugte pelsen. De fandt dig ved vejen.|Les chiens d'Arne ont senti la fourrure. Ils ont fini par te trouver au bord de la route.
Varm dig ved bålet|Se réchauffer près du feu
Varme med på vejen|De la chaleur pour la route
{0} % mere liv i 5 minutter|{0} % de vie en plus pendant 5 minutes
Bamse, Arnes gamle hund|Nounours, le vieux chien d'Arne
Bamse|Nounours
Arnes hund|Chien d'Arne
Jeg har holdt pladsen varm. Bogstaveligt talt.|J'ai gardé ta place au chaud. Au sens propre.
Stræk hænderne frem. Man taler bedre, når man kan mærke dem.|Tends les mains. On parle mieux quand on les sent.
I nat så jeg tre rejsende ved lyset fra mit bål. De troede, at jeg var et sted.|Cette nuit, j'ai vu trois voyageurs à la lueur de mon feu. Ils m'ont pris pour un lieu.
Hundene er sultne, og du lugter af ham. De er ikke vrede. De leder bare efter ham.|Les chiens ont faim, et tu as son odeur. Ils ne sont pas méchants. Ils le cherchent, c'est tout.
Den lægger hovedet på pelsen. Så er den hjemme.|Il pose la tête sur la fourrure. Il est rentré chez lui.
Slaggen er holdt op med at løbe. Nogen har sat en stol ud foran den og ser på den, som var det havet.|Les scories ont cessé de couler. Quelqu'un a mis une chaise devant et les regarde comme si c'était la mer.
Solen går ned på Det store sand. Det har den ikke gjort i tre hundrede år. Folk er kommet ud for at se på det.|Le soleil se couche sur le Grand Sable. Il ne l'avait pas fait depuis trois cents ans. Les gens sont sortis pour regarder.
Det sner i Hvidvidden, og sneen larmer. Den har fået lov til det igen.|Il neige sur la Blanche Étendue, et la neige fait du bruit. Elle en a de nouveau le droit.
Min far smedede lænker. Jeg smeder hængsler. Det er næsten det samme, bare omvendt.|Mon père forgeait des chaînes. Moi, des charnières. C'est presque pareil, mais à l'envers.
Jorden er stadig varm her. Man kan bage brød i den. Prøv det en dag.|Le sol est encore chaud, ici. On peut y cuire du pain. Essaie, un jour.
Jeg tæller ikke længere slagene fra smedjen. Jeg fløjter i stedet for. Falsk, siger Tora.|Je ne compte plus les coups de la forge. Je siffle, à la place. Faux, d'après Tora.
Kharn skrev vores navne på væggen. Vi har malet den hvid.|Kharn avait écrit nos noms sur le mur. On l'a peint en blanc.
Skyggen var ulovlig, da Solkongen levede. Nu går jeg på denne side af vejen hele dagen.|L'ombre était interdite du temps du Roi-Soleil. Maintenant, je marche de ce côté de la route toute la journée.
Der står vand i brønden igen. Det smager af sand. Det er det bedste, jeg har smagt.|Il y a de nouveau de l'eau dans le puits. Elle a un goût de sable. C'est la meilleure chose que j'aie goûtée.
Jeg har set stjernerne for første gang. Hvorfor er der ingen, der har sagt, at de er så mange?|J'ai vu les étoiles pour la première fois. Pourquoi personne ne m'a dit qu'il y en avait tant ?
Gå bare. Vejen er sikker. Næsten sikker. Den er en vej.|Vas-y. La route est sûre. Presque sûre. C'est une route.
Vi må tale højt nu. Jeg har råbt hele formiddagen. Bare for at gøre det.|On a le droit de parler fort, maintenant. J'ai crié toute la matinée. Juste pour le plaisir.
Han lyttede til os alle sammen. Nu må han nøjes med det, stjernerne siger.|Il nous écoutait tous. Maintenant, il doit se contenter de ce que disent les étoiles.
Jeg har sat fakler ved vejen. Hvis du ser en, der er gået ud, så er det vinden. Ikke noget andet.|J'ai mis des torches le long de la route. Si tu en vois une d'éteinte, c'est le vent. Rien d'autre.
Jeg sang for min datter i aftes. Der kom ingen og tog sangen.|Hier soir, j'ai chanté pour ma fille. Personne n'est venu prendre la chanson.
Kharn er død, og jeg vågner stadig, før klokken ringer. Der er ikke nogen klokke. Jeg bliver liggende alligevel.|Kharn est mort, et je me réveille encore avant la cloche. Il n'y a pas de cloche. Je reste couché quand même.
De siger, at du slukkede Kharn. Så skylder jeg dig en god nats søvn. Jeg har allerede brugt den.|On dit que tu as éteint Kharn. Alors je te dois une bonne nuit de sommeil. Je l'ai déjà dormie.
Går der en golem bag dig? Nå. Så længe den går bag dig og ikke bag mig.|Il y a un golem qui marche derrière toi ? Bon. Tant que c'est derrière toi et pas derrière moi.
Den golem ved vejen har stået der altid. Nu er der hul i brystet på den. Hvem gør sådan noget?|Ce golem au bord de la route a toujours été là. Maintenant, il a un trou dans la poitrine. Qui fait une chose pareille ?
Solen gik ned i aftes. Jeg troede, at den var død. Så kom den op igen. Du må gerne sige det på forhånd næste gang.|Le soleil s'est couché, hier soir. Je l'ai cru mort. Puis il est revenu. Préviens-moi, la prochaine fois.
Kongen er væk, og sandet er bare sand. Jeg har gået på det med bare fødder.|Le roi n'est plus, et le sable n'est que du sable. J'ai marché dessus pieds nus.
Zahras folk hilste på mig ved brønden. De tog ikke engang min spand. Hvad har du gjort ved dem?|Les gens de Zahra m'ont salué au puits. Ils n'ont même pas pris mon seau. Qu'est-ce que tu leur as fait ?
Røverne tigger nu. Det var nemmere at være bange for dem.|Les pillards mendient, maintenant. C'était plus facile d'avoir peur d'eux.
Lytteren er væk. Jeg sagde min kones navn højt i morges. Ingen svarede. Det var dejligt.|Celui qui écoute n'est plus. J'ai dit le nom de ma femme à voix haute ce matin. Personne n'a répondu. C'était merveilleux.
Jeg sad ved Arnes bål i aftes. Han fortalte om dig. Du bliver højere, hver gang han fortæller det.|J'étais près du feu d'Arne hier soir. Il a parlé de toi. Tu grandis chaque fois qu'il le raconte.
Gamle Arne sad ved vejen uden pels. Hans hunde lå oven på ham. Jeg håber, at det var for at varme ham.|Le vieil Arne était assis au bord de la route, sans fourrure. Ses chiens étaient couchés sur lui. J'espère que c'était pour le réchauffer.
Mikkel|Mikkel
Iselin|Iselin
Ebbe|Ebbe
Agathe|Agathe
Ludvig|Ludvig
Folke|Folke
Asbjørg|Asbjorg
Marie|Marie
Søren|Soren
Tyven med de hurtige ben|Le Voleur aux jambes rapides
Okay, okay! Her er din pung. Jeg har ikke åbnet den. Jo, jeg har åbnet den. Skal vi ikke bare sige, at du fandt den?|D'accord, d'accord ! Voilà ta bourse. Je ne l'ai pas ouverte. Si, je l'ai ouverte. On dit juste que tu l'as retrouvée ?
Lad ham løbe|Le laisser filer
Han ved, hvor byen gemmer sit guld|Il sait où la ville cache son or
Virkelig? Så skal du få noget at vide. De har guld i støvlerne. Alle sammen. Ryst dem.|C'est vrai ? Alors je vais te dire une chose. Ils ont de l'or dans les bottes. Tous. Secoue-les.
Du lod tyven i Vindeby løbe.|Tu as laissé filer le voleur de Ventbourg.
Mikkel har fortalt dig, hvor de gemmer det. Fjenderne i Vindeby taber mere guld til dig.|Mikkel t'a dit où ils le cachent. À Ventbourg, les ennemis te laissent plus d'or.
Giv ham til vægteren|Le livrer au veilleur
Der er en dusør|Il y a une prime
Nej, ikke ham! Han låser alle inde! Han har aldrig låst nogen ud igen!|Non, pas lui ! Il enferme tout le monde ! Il n'a jamais relâché personne !
Du gav tyven i Vindeby til vægteren og fik dusøren.|Tu as livré le voleur de Ventbourg au veilleur et touché la prime.
Mikkel brød ud. Han ventede på dig med dem, der sad inde i de andre celler.|Mikkel s'est évadé. Il t'attendait avec ceux des autres cellules.
Fanget|Attrapé
Kigger på din pung|Lorgne ta bourse
Holder øje for dig|Fait le guet pour toi
Din pung er væk|Ta bourse a disparu
Løb efter ham|Cours après lui
De har guld i støvlerne|Ils ont de l'or dans les bottes
Fjenderne i Vindeby taber mere guld|À Ventbourg, les ennemis laissent plus d'or
Mikkel, der brød ud|Mikkel, l'évadé
En hånd i din lomme, og så er pungen væk. Ejeren af hånden løber allerede ned ad gaden.|Une main dans ta poche, et ta bourse n'y est plus. Le propriétaire de la main descend déjà la rue en courant.
Rystede du dem? Det klirrer, ikke? Jeg sagde det jo.|Tu les as secoués ? Ça tinte, hein ? Je te l'avais dit.
Jeg stjæler ikke fra dig mere. Du løber for hurtigt.|Je ne te vole plus rien. Tu cours trop vite.
Jeg talte mursten i tre uger! Nu kender jeg dem alle sammen. Der er en til dig!|J'ai compté des briques pendant trois semaines ! Je les connais toutes, maintenant. En voilà une pour toi !
Okay, okay. Du fangede mig. Igen.|D'accord, d'accord. Tu m'as eu. Encore.
Navnene i bjerget|Les Noms dans la Montagne
Stå stille. Jeg hugger alle dem ind, du har mødt på vejen. Skal jeg skrive det, som det var? Eller kun det gode?|Ne bouge pas. Je grave tous ceux que tu as croisés en route. Je l'écris comme c'était ? Ou seulement le bon ?
Skriv det hele|Tout écrire
Også det, du fortryder|Même ce que tu regrettes
Godt. Bjerget glemmer ikke, og det lyver ikke. Dem, du hjalp, kan finde dig nu.|Bien. La montagne n'oublie pas, et elle ne ment pas. Ceux que tu as aidés peuvent te trouver, maintenant.
Du lod Iselin skrive det hele i bjerget.|Tu as laissé Iselin tout écrire dans la montagne.
Dem, du hjalp på vejen, læste dit navn i bjerget. De kom til Den syngende grotte og kæmpede ved din side.|Ceux que tu as aidés en route ont lu ton nom dans la montagne. Ils sont venus à la Grotte chantante et se sont battus à tes côtés.
Skriv kun det gode|N'écrire que le bon
3 egenskabspoint|3 points d'attribut
Som du vil. Det bliver smukt. Men grotten synger efter det, der står, og nu synger den falsk.|Comme tu veux. Ce sera beau. Mais la grotte chante ce qui est écrit, et maintenant elle chante faux.
Du fik Iselin til kun at skrive det gode.|Tu as demandé à Iselin de n'écrire que le bon.
Stenklangen hørte den falske tone. Han havde mere liv, da du nåede ned til ham, og han gav mere fra sig.|Le Carillon de Pierre a entendu la fausse note. Il avait plus de vie quand tu l'as atteint, et il a donné davantage.
Hugger navne|Grave des noms
Jeg er nået til dit navn. Det er langt. Ikke navnet. Alt det, der står under det.|J'en suis à ton nom. C'est long. Pas le nom. Tout ce qui est écrit dessous.
Bjerget rystede i nat. Jeg tror, at det læste.|La montagne a tremblé cette nuit. Je crois qu'elle lisait.
Det er smukt, ikke? Ingen har grædt foran det endnu. Det plejer de.|C'est beau, non ? Personne n'a encore pleuré devant. D'habitude, ils pleurent.
Vi læste dit navn i bjerget. Så gik vi herned alle sammen.|On a lu ton nom dans la montagne. Alors on est tous descendus ici.
Kan du høre det? Den tone passer ikke. Det er den, du bad mig skrive.|Tu entends ? Cette note sonne faux. C'est celle que tu m'as demandé d'écrire.
Det falske blus|Le Faux Feu
Rolig nu. Det er bare en lygte. Skibene ser den, de sejler herind, og så ligger der varer på stranden. Der er et på vej lige nu.|Doucement. Ce n'est qu'une lanterne. Les navires la voient, ils viennent, et ensuite il y a des marchandises sur la plage. Il y en a un qui arrive.
Flyt lygten|Déplacer la lanterne
Så går skibet fri|Le navire s'en sortira
Der sejlede hun. Fuldt lastet. Nå. Så må jeg lære at vinke rigtigt.|Le voilà parti. Plein à craquer. Bon. Il va falloir que j'apprenne à faire signe correctement.
Du flyttede det falske blus, og skibet gik fri.|Tu as déplacé le faux feu, et le navire s'en est sorti.
Skibene på Den druknede kyst kaster en kiste i land til dig. Ebbe passer på den, til du kommer.|Sur la Côte noyée, les navires te jettent un coffre à terre. Ebbe le garde jusqu'à ta venue.
Del lasten med ham|Partager la cargaison avec lui
Hør, nu rammer hun. Vi venter bare, til de holder op med at råbe.|Écoute, il touche. On attend juste qu'ils arrêtent de crier.
Du lod skibet gå på grund og delte lasten.|Tu as laissé le navire s'échouer et partagé la cargaison.
Skibet havde en kaptajn. Han gik i land.|Le navire avait un capitaine. Il est venu à terre.
Passer på din kiste|Garde ton coffre
Ebbes kiste|Le coffre d'Ebbe
Kaptajnen på det sidste skib|Le Capitaine du dernier navire
En af besætningen|Un membre de l'équipage
De smed en kiste i land til dig. Jeg har ikke åbnet den. Se på mig. Jeg er en ny mand.|Ils t'ont jeté un coffre à terre. Je ne l'ai pas ouvert. Regarde-moi. Je suis un autre homme.
Der er ingen skibe i dag. De kommer, når du har gjort vandet lidt mere sikkert.|Pas de navires aujourd'hui. Ils viendront quand tu auras rendu les eaux un peu plus sûres.
Nu vinker de til mig, når de sejler forbi. Jeg vidste ikke, at man kunne savne det.|Ils me font signe en passant, maintenant. Je ne savais pas que ça pouvait manquer.
Han har vand i støvlerne og en lygte i hånden. Den er magen til den, der stod på stranden.|Il a de l'eau dans les bottes et une lanterne à la main. La même que celle qui était sur la plage.
Han sætter lygten fra sig. Ude på vandet er der et skib, der vender om.|Il pose la lanterne. Au large, un navire fait demi-tour.
Der går en dør op i Vindeby. Så en til. Nogen spørger, om det er slut, og ingen skal stemme om svaret.|À Ventbourg, une porte s'ouvre. Puis une autre. Quelqu'un demande si c'est fini, et personne n'a besoin de voter sur la réponse.
Tinderne synger rent igen. Nogen er begyndt at nynne med.|Les pics chantent juste de nouveau. Quelqu'un s'est mis à fredonner avec eux.
Tidevandet trækker sig tilbage og lægger et par sko på stranden. Nogen er kommet for at hente dem.|La marée se retire et laisse une paire de chaussures sur la plage. Quelqu'un est venu les chercher.
Jeg har hilst på hele gaden i dag. Vi har boet her i tyve år, og jeg kendte ikke farven på deres døre.|J'ai salué toute la rue aujourd'hui. On habite ici depuis vingt ans, et je ne connaissais pas la couleur de leurs portes.
Mødet er hævet. For altid. Jeg har aldrig været så glad for en dagsorden.|La séance est levée. Pour toujours. Un ordre du jour ne m'a jamais rendu si heureux.
Jeg låste op i morges. Så låste jeg op igen, bare for at høre det.|Ce matin, j'ai déverrouillé la porte. Puis je l'ai déverrouillée encore, juste pour l'entendre.
Hvis du ser Borgmester Tavs, så sig ingenting. Det ville han hade.|Si tu vois le bourgmestre Muet, ne dis rien. Il détesterait ça.
Jeg stemmer bjerget. Det tager nok hundrede år. Jeg har kun fri om søndagen.|J'accorde la montagne. Ça prendra bien cent ans. Je n'ai que mes dimanches.
Hør dér. Den tone var væk, da jeg var barn.|Écoute. Cette note avait disparu quand j'étais enfant.
Broerne holder. Jeg har hoppet på dem alle sammen. Sig det ikke til min mor.|Les ponts tiennent. J'ai sauté sur chacun. Ne le dis pas à ma mère.
Man kan råbe herfra og høre sig selv i morgen. Jeg har råbt godmorgen.|D'ici, on peut crier et s'entendre demain. J'ai crié bonjour.
Min mand gik i vandet, da hun sang. I går kom hans hue i land. Jeg har vasket den.|Mon mari est entré dans l'eau quand elle chantait. Hier, son bonnet est revenu sur la plage. Je l'ai lavé.
Havet siger bare hav nu. Jeg kan sove med vinduet åbent.|La mer ne fait plus qu'un bruit de mer, maintenant. Je peux dormir la fenêtre ouverte.
Jeg har bygget en båd. Den er lille. Jeg skal ikke så langt.|J'ai construit une barque. Elle est petite. Je ne vais pas bien loin.
Der var krabber til middag. Så er vi lige, krabberne og jeg.|Il y avait du crabe au dîner. On est donc quittes, les crabes et moi.
Borgmesteren er væk, og folk kommer ned og køber brød igen. De siger endda, hvad de hedder.|Le bourgmestre n'est plus là, et les gens descendent de nouveau acheter du pain. Ils disent même leur nom.
Jeg råbte, at klokken var ni, og at alt var vel. Og det var sandt.|J'ai crié qu'il était neuf heures et que tout allait bien. Et c'était vrai.
Mikkel betalte for sit brød i dag. Med penge! Jeg bed i mønten for en sikkerheds skyld.|Mikkel a payé son pain aujourd'hui. Avec de l'argent ! J'ai mordu la pièce, au cas où.
Tak for tyven. Jeg låste ham inde. Jeg var lidt i tvivl om, hvad jeg så skulle.|Merci pour le voleur. Je l'ai enfermé. Je ne savais pas trop quoi faire ensuite.
Hører du den tone? Det er stilheden efter Stenklangen. Den er ren.|Tu entends cette note ? C'est le silence après le Carillon de Pierre. Il est pur.
Bjerget skubber ikke længere til mig, når jeg går over broen. Så det må være faldet, det derinde.|La montagne ne me pousse plus quand je traverse le pont. Elle a donc dû tomber, cette chose, là-dedans.
Jeg læste dit navn i bjerget. Jeg læste også det nedenunder. Tak, fordi du lod det stå.|J'ai lu ton nom dans la montagne. J'ai aussi lu ce qu'il y a dessous. Merci de l'avoir laissé.
Der står kun pæne ting om dig i bjerget. Så ved jeg godt, at der mangler noget.|Il n'y a que du bien sur toi dans la montagne. Je sais donc qu'il manque quelque chose.
Der er stille på havet efter dronningen. Jeg fangede en fisk i dag. Bare en fisk.|La mer est calme depuis la reine. J'ai pris un poisson aujourd'hui. Juste un poisson.
Fyret lyser for skibe igen og ikke for hende. Far ville have kunnet lide dig.|Le phare éclaire de nouveau pour les navires, et plus pour elle. Tu aurais plu à mon père.
Ebbe er blevet ærlig. Det er forfærdeligt for forretningen. Altså for hans. Jeg har jo ingen.|Ebbe est devenu honnête. C'est affreux pour les affaires. Enfin, les siennes. Moi, je n'en ai pas.
Der gik et skib på grund i nat. Fyret var tændt. De må have set et andet lys.|Un navire s'est échoué cette nuit. Le phare était allumé. Ils ont dû voir une autre lumière.
Ravnens snor|Le fil du corbeau
Ravnen kommer igen i morgen|Le corbeau revient demain
Dag {0} af 7|Jour {0} sur 7
Syv små poser hænger på snoren. Ravnen kommer med én om dagen.|Sept petites bourses pendent au fil. Le corbeau en apporte une par jour.
Alle syv er hentet. I morgen begynder ravnen forfra med en ny pose.|Les sept ont été prises. Demain, le corbeau recommence avec une nouvelle bourse.
I morgen er det dag 7. Du sprang en dag over, så ravnen har kun en jævn ting med.|Demain, c'est le jour 7. Tu as sauté un jour, alors le corbeau n'apportera qu'un objet ordinaire.
I morgen er det dag 7, og så har ravnen noget godt med til dig.|Demain, c'est le jour 7, et le corbeau aura quelque chose de bien pour toi.
Dag {0} af 7 er hentet. I morgen er posen større.|Jour {0} sur 7 récupéré. Demain, la bourse sera plus grosse.
Ravnen venter, til du har plads|Le corbeau attend que tu aies de la place
Den ligger i tasken|C'est dans ton sac
En ravn ved bålet|Un corbeau près du feu
Den har en pose med til dig|Il a une bourse pour toi
Du sprang en dag over|Tu as sauté un jour
Du sprang {0} dage over|Tu as sauté {0} jours
Ravnen er rykket tilbage til dag {0}|Le corbeau est revenu au jour {0}
Ravnen er tilbage|Le corbeau est de retour
Den begynder forfra på dag 1|Il recommence au jour 1
Hold for at gå hurtigere|Maintiens pour accélérer
Hurtigt »|Vite »
Stemmerne er på engelsk.|Les voix sont en anglais.
Sproget kunne ikke hentes|La langue n'a pas pu être chargée
Prøv igen med net|Réessaie avec une connexion
Privatlivspolitik|Politique de confidentialité
Meld en fejl i teksten|Signaler une erreur dans le texte
Der står|Il est écrit
Der burde stå|Il faudrait écrire
Beskeden er kopieret|Le message est copié
Sæt den ind, hvor du vil skrive|Colle-le où tu veux écrire
Beskeden kunne ikke deles|Le message n'a pas pu être partagé
Skriv fejlen ned, og prøv igen|Note l'erreur et réessaie
Telefonen har ingen stemme på det sprog. Den kan hentes i telefonens indstillinger.|Le téléphone n'a pas de voix dans cette langue. Tu peux la télécharger dans les réglages du téléphone.
Skjul joysticket|Masquer le joystick
en almindelig ting|un objet ordinaire
en magisk ting|un objet magique
en sjælden ting|un objet rare
en unik ting|un objet unique
Lejren følger døgnet hos dig|Le camp suit l'heure de chez toi
Fodspor i sne og sand|Traces de pas dans la neige et le sable
Hvil til det bliver lyst ude i landene|Se reposer jusqu'au matin dans les contrées
Hvil til det bliver nat ude i landene|Se reposer jusqu'à la nuit dans les contrées
Morgen ude i landene|Matin dans les contrées
Nat ude i landene|Nuit dans les contrées
Av!|Aïe !
Nu er vi lige.|Maintenant, on est quittes.
Hønsene vinder altid.|Les poules gagnent toujours.
En gammel støvle|Une vieille botte
Den anden støvle|L'autre botte
Det umage par|La Paire Dépareillée
Den er til venstre fod.|C'est une botte de pied gauche.
De er begge til venstre fod.|Ce sont deux bottes de pied gauche.
Den ramte bunden. Kast en til.|Elle a touché le fond. Jettes-en une autre.
Du bliver ved. Det gør jeg også.|Tu continues. Moi aussi.
Det var ikke nok.|Ce n'était pas assez.
Brændende fodspor|Traces de pas brûlantes
Sidder du fast?|Impossible de bouger ?
Om 60 sekunder kommer helten hjem til lejren. Du mister intet, men du kommer ikke tilbage til samme sted.|Dans 60 secondes, ton héros rentre au camp. Tu ne perds rien, mais tu ne reviendras pas au même endroit.
Du må gerne bevæge dig imens. Bliver der kæmpet, stopper nedtællingen.|Tu peux bouger pendant ce temps. En cas de combat, le compte à rebours s'arrête.
Ja, hjælp mig fri|Oui, sors-moi de là
Stop nedtællingen|Arrêter le compte à rebours
Her har du siddet fast|Endroits où tu ne pouvais plus bouger
Vis os listen, så kan vi rette fejlen.|Montre-nous la liste pour que nous puissions corriger le problème.
Du er fri igen|Te voilà libre
Stedet er gemt|L'endroit est enregistré
Nedtællingen er stoppet|Le compte à rebours s'est arrêté
Den kan ikke bruges i kamp|Impossible en plein combat
Hjem om {0}|Retour dans {0}
Stop|Arrêter
Rimstøv|Poussière de givre
Se op. Himlen brænder, og den er kold.|Lève les yeux. Le ciel brûle, et il est froid.
Min mor sagde, at det er de døde, der danser.|Ma mère disait que ce sont les morts qui dansent.
Grønt lys. Og for én gangs skyld vil det os ikke noget ondt.|Une lumière verte. Et pour une fois, elle ne nous veut aucun mal.
Jeg har set det én gang før. Da var jeg barn.|Je l'ai déjà vue une fois. J'étais enfant.
Stille. Bare et øjeblik.|Silence. Juste un instant.
Så er himlen der altså endnu.|Le ciel est donc toujours là.
Tryk to gange hurtigt her for at drikke uden at slippe slaget|Touche deux fois vite ici pour boire sans lâcher l'attaque
Dobbelttryk|Double appui
Tryk to gange hurtigt, hvor du styrer, for at drikke en eliksir|Touche deux fois vite là où tu te diriges pour boire une potion
Dobbelttryk drikker en eliksir|Double appui pour boire une potion
Tryk to gange hurtigt i den side, hvor du styrer. Det virker, når du mangler liv eller mana.|Touche deux fois vite du côté où tu te diriges. Cela marche quand il te manque de la vie ou du mana.
Vejen er låst|Le passage est verrouillé
Tryk på hånden for at se, hvad der ligger bag|Touche la main pour voir ce qu'il y a derrière
Se, hvad der ligger bag|Voir ce qu'il y a derrière
Du er klar til mere|Tu peux aller plus loin
Den næste erfaring venter i Den døde skov|L'expérience suivante t'attend dans la Forêt morte
Vejen til Den døde skov er åben|Le passage vers la Forêt morte est ouvert
Hele spillet er låst op|Le jeu complet est déverrouillé
Lås hele spillet op|Débloquer le jeu complet
Fuldt spil|Jeu complet
Ni lande mere, resten af historien og niveau 40|Neuf terres de plus, la suite de l'histoire et le niveau 40
Dit køb er på plads.|Ton achat est bien actif.
Tak, spillet er dit|Merci, le jeu est à toi
Alle lande er åbne, og dine helte har alt, hvad de havde.|Toutes les contrées sont ouvertes, et tes héros ont gardé tout ce qu'ils avaient.
Spil videre|Continuer à jouer
Ni lande mere med nye fjender og bosser|Neuf contrées de plus, avec de nouveaux ennemis et boss
Resten af historien|La suite de l'histoire
Niveau 40 og to veje for hver helt|Niveau 40 et deux voies pour chaque héros
Gælder alle dine helte, nu og senere|Vaut pour tous tes héros, présents et futurs
Du betaler én gang. Der er ingen reklamer og intet andet at købe.|Tu paies une seule fois. Pas de publicité, et rien d'autre à acheter.
Købet venter på en godkendelse. Spillet åbner af sig selv, når den er givet.|L'achat attend une autorisation. Le jeu s'ouvrira tout seul dès qu'elle sera donnée.
Der er intet køb på denne Apple-konto.|Aucun achat sur ce compte Apple.
App Store svarede ikke. Prøv igen lidt senere.|L'App Store n'a pas répondu. Réessaie un peu plus tard.
Venter på App Store|En attente de l'App Store
Gendan køb|Restaurer l'achat
Stærkest i {0}: {1} % mere skade dér.|Plus puissant ici : {0}. {1} % de dégâts en plus.
I Den døde skov går sporene op ad træerne. Aldrig ned igen.|Dans la Forêt morte, les traces montent aux arbres. Elles ne redescendent jamais.
Bag Slaggemarken lugter vinden af salt. Så langt har jeg aldrig jaget.|Au-delà des Champs de Scories, le vent sent le sel. Je n'ai jamais chassé si loin.
I Slaggemarken ligger malmen oven på jorden. Den er bedre end min.|Aux Champs de Scories, le minerai affleure. Il est meilleur que le mien.
Der kom engang en klinge fra Det store sand. Den blev aldrig sløv.|Une lame est venue un jour du Grand Sable. Elle ne s'émoussait jamais.
I Vindeby betalte de med blåt glas. Jeg savner den by.|À Ventbourg, on payait en verre bleu. Cette ville me manque.
Jeg solgte engang en sten fra Krystaltinderne. Den sang hele vejen.|J'ai vendu un jour une pierre des Pics de Cristal. Elle a chanté tout le long du chemin.
Når vinden står rigtigt, kan jeg høre Sangskoven hertil.|Quand le vent est bon, j'entends le Bois chantant jusqu'ici.
Der er så stille i Hvidvidden, at man kan høre sneen falde.|Il fait si calme dans la Blanche Étendue qu'on entend tomber la neige.
Klostret sendte brød til kroen i Tågemosen. Nu svarer ingen.|Le monastère envoyait du pain à l'auberge de la Tourbière des Brumes. Plus personne ne répond.
Mine brødre gik mod Den døde skov. De bad mig ikke vente.|Mes frères sont partis vers la Forêt morte. Ils m'ont dit de ne pas attendre.
Saml op|Ramasser
Gule og bedre|Jaune et mieux
Helten samler alting op.|Ton héros ramasse tout.
Almindeligt og blåt udstyr bliver liggende.|L'équipement commun et bleu reste au sol.
Tryk på navnet, hvis du vil have det alligevel. Guld, eliksirer, ædelsten og alt, der er bedre end dit eget, samles altid op.|Touche le nom si tu veux quand même l'objet. L'or, les potions, les gemmes et tout ce qui est meilleur que ton équipement sont toujours ramassés.
Grønne og bedre|Vert et mieux
Kun sæt og legendariske ting samles op.|Seuls les objets d'ensemble et légendaires sont ramassés.
Harpunjæger|Harponneuse
Kaster harpunen, trækker fjenderne hen til sig og svinger sig selv hen til dem, der ikke kan flyttes.|Lance le harpon, attire les ennemis et se balance jusqu'à ceux qui ne bougent pas.
Harpunen|Le harpon
Kæden|La chaîne
Havet|La mer
Harpunkast|Lancer de harpon
Kast harpunen. Den første, den rammer, bliver trukket hen til dig. Bosser står fast og tager mere skade i stedet.|Lance le harpon. Le premier ennemi touché est tiré jusqu'à toi. Les boss tiennent bon et subissent plus de dégâts à la place.
Fire på linen|Quatre sur la ligne
Harpunen går videre og trækker op til fire fjender med hjem.|Le harpon continue sa course et ramène jusqu'à quatre ennemis.
Tungt træk|Lourde prise
Den, der bliver trukket ind, slår alle omkring dig omkuld.|L'ennemi ramené renverse tous ceux qui t'entourent.
Entring|Abordage
Sæt harpunen fast, og sving dig hen til fjenden. Alle, hvor du lander, bliver ramt.|Plante le harpon et balance-toi jusqu'à l'ennemi. Tous ceux qui se trouvent où tu atterris sont touchés.
Fra dæk til dæk|De pont en pont
Du kan svinge dig tre gange i træk.|Tu peux te balancer trois fois de suite.
Ryd dækket|Nettoyer le pont
Når du lander, bliver alle slynget væk, og du tager mindre skade i tre sekunder.|Quand tu atterris, tout le monde est projeté, et tu subis moins de dégâts pendant trois secondes.
Kædesving|Moulinet de chaîne
Sving harpunen i kæden hele vejen rundt om dig.|Fais tournoyer le harpon au bout de sa chaîne tout autour de toi.
Malstrøm|Maelström
Alle, kæden rammer, bliver trukket helt ind til dig.|Tous ceux que la chaîne touche sont attirés tout contre toi.
Lang kæde|Longue chaîne
Kæden når længere ud og går rundt to gange.|La chaîne porte plus loin et fait deux tours.
Gennemstik|Transpercer
Et langt stød, der går gennem alle på række.|Un long coup d'estoc qui traverse tous les ennemis alignés.
Naglet fast|Cloués sur place
De, der bliver ramt, sidder fast et øjeblik.|Ceux qui sont touchés restent bloqués un instant.
Gennembrud|Percée
Du følger selv med stødet og kommer ud på den anden side.|Tu suis ton coup et ressors de l'autre côté.
Modhager|Barbillons
Hvalfangeren|La baleinière
Et enkelt, tungt kast. Jo mere liv fjenden har tilbage, jo hårdere rammer det. Linen bliver siddende og river i såret.|Un seul lancer, très lourd. Plus il reste de vie à l'ennemi, plus il frappe fort. La ligne reste plantée et déchire la plaie.
Slæbelinen|Ligne de remorque
Fjenden kan ikke komme væk fra dig, så længe linen sidder, og den river dobbelt så hårdt.|L'ennemi ne peut pas s'éloigner de toi tant que la ligne tient, et elle déchire deux fois plus.
Fangstens ret|Droit de prise
Fælder du fjenden, mens linen sidder, er kastet klar igen, og du heles.|Si tu abats l'ennemi tant que la ligne tient, le lancer est de nouveau prêt et tu récupères de la vie.
Stærke arme|Bras puissants
+4 % skade og +8 % kritisk skade pr. rang.|+4 % de dégâts et +8 % de dégâts critiques par rang.
Ankerslag|Coup d'ancre
Et anker falder ned. Det trækker fjenderne ind under sig, før det rammer.|Une ancre tombe du ciel. Elle attire les ennemis sous elle avant de frapper.
For anker|À l'ancre
Ankeret bliver stående i fire sekunder og holder fjenderne fast i kæder.|L'ancre reste plantée quatre secondes et retient les ennemis par des chaînes.
Hiv op|Hisse et ho
Du river ankeret hjem til dig, og alle på vejen kommer med.|Tu arraches l'ancre vers toi, et tous ceux qui sont sur son chemin suivent.
Bølgebrud|Déferlante
En bølge ruller frem, skubber fjenderne foran sig og gør dem langsomme.|Une vague déferle, pousse les ennemis devant elle et les ralentit.
Tre dønninger|Trois houles
Tre bølger efter hinanden.|Trois vagues à la suite.
Tilbageløb|Ressac
Bølgen løber tilbage og tager fjenderne med hen til dig.|La vague se retire et ramène les ennemis vers toi.
Søben|Pied marin
+2 % fart og +3 % angrebsfart pr. rang.|+2 % de vitesse et +3 % de vitesse d'attaque par rang.
Saltet hud|Peau salée
Blod i vandet|Du sang dans l'eau
Vandet farves rødt, og hajerne kommer. I seks sekunder bider de i fjenderne i blodet.|L'eau devient rouge, et les requins arrivent. Pendant six secondes, ils mordent les ennemis dans le sang.
Flere finner|Plus d'ailerons
To hajer bider på samme tid.|Deux requins mordent en même temps.
Rødt hav|Mer rouge
Blodet følger med dig, og hvert bid heler dig lidt.|Le sang te suit, et chaque morsure te soigne un peu.
Rusten harpun|Harpon rouillé
Hvalharpun|Harpon à baleine
Dybets harpun|Harpon des profondeurs
Stram line|Ligne tendue
Hold linen stram foran dig. Den, der slår, bliver rykket omkuld og trukket helt hen til dig, også skytter.|Tends la ligne devant toi. Quiconque frappe est renversé et tiré jusqu'à toi, même les archers.
Dybets kæber|Mâchoires des profondeurs
Et hvirvlende dyb åbner sig under fjenderne og trækker dem ind mod midten. Så smækker kæberne sammen, to gange.|Un gouffre tourbillonnant s'ouvre sous les ennemis et les attire vers le centre. Puis les mâchoires se referment, deux fois.
Hvaldræber|Tueuse de baleines
Få, tunge stød mod de største|Peu de coups, mais lourds, contre les plus gros
Gå efter den største først. Dine stød er bedst mod bosser og fjender med meget liv.|Vise d'abord le plus gros. Tes coups sont les meilleurs contre les boss et les ennemis qui ont beaucoup de vie.
Storvildt|Gros gibier
Du gør 12 % mere skade mod bosser og tunge fjender, og op til 15 % mere mod dem, der har meget liv tilbage.|Tu infliges 12 % de dégâts en plus aux boss et aux ennemis lourds, et jusqu'à 15 % de plus à ceux à qui il reste beaucoup de vie.
Skade mod store fjender|Dégâts aux gros ennemis
Hjertestik|Perce-cœur
Du samler alle kræfter i ét stød. Det rammer kun den første, men endnu hårdere, hvis det er en boss eller en tung fjende.|Tu mets toutes tes forces dans un seul coup. Il ne touche que le premier ennemi, mais encore plus fort si c'est un boss ou un ennemi lourd.
Den hvide hval|La baleine blanche
Den hvide hval følger dig i otte sekunder. Den bryder op af jorden dér, hvor der er flest fjender.|La baleine blanche te suit pendant huit secondes. Elle jaillit du sol là où il y a le plus d'ennemis.
Sørøver|Pirate
Fart og kæder midt i flokken|Vitesse et chaînes au milieu de la meute
Træk hele flokken ind, og bliv i bevægelse. Jo flere du får fat i, jo hurtigere bliver du.|Attire toute la meute et reste en mouvement. Plus tu en attrapes, plus tu vas vite.
Medvind|Vent arrière
Hver fjende, du trækker til dig, giver 4 % hurtigere slag og 2 % mere fart i fire sekunder, op til otte gange.|Chaque ennemi que tu attires donne 4 % de vitesse d'attaque et 2 % de vitesse pendant quatre secondes, jusqu'à huit fois.
Angrebsfart, otte gange|Vitesse d'attaque, huit fois
Entrehager|Grappins
Otte hager flyver ud på én gang og trækker fjenderne ind til dig. Så slår du dem alle.|Huit grappins partent d'un coup et ramènent les ennemis vers toi. Puis tu les frappes tous.
Storm om bord|Tempête à bord
Kæden går rundt om dig i otte sekunder, mens du løber hurtigere. Hagerne bliver ved med at trække nye fjender ind.|La chaîne tourne autour de toi pendant huit secondes tandis que tu cours plus vite. Les grappins ne cessent d'attirer de nouveaux ennemis.
Harpunen trækker op til fire fjender med hjem, og hver af dem slår alle omkring dig omkuld.|Le harpon ramène jusqu'à quatre ennemis, et chacun renverse tous ceux qui t'entourent.
Du kan svinge dig tre gange i træk, og hver gang bliver alle slynget væk.|Tu peux te balancer trois fois de suite, et chaque fois tout le monde est projeté.
Den lange kæde går rundt to gange og trækker alle ind til dig.|La longue chaîne fait deux tours et attire tout le monde vers toi.
Du følger med stødet, og de, der bliver ramt, sidder fast.|Tu suis ton coup, et ceux qui sont touchés restent bloqués.
Fjenden kan ikke komme væk, og fælder du den, er kastet klar igen.|L'ennemi ne peut pas s'éloigner, et si tu l'abats, le lancer est de nouveau prêt.
Ankeret holder fjenderne fast, og til sidst river du det hjem med dem alle.|L'ancre retient les ennemis, et à la fin tu l'arraches vers toi avec eux tous.
Tre bølger, og hver af dem løber tilbage med fjenderne.|Trois vagues, et chacune se retire avec les ennemis.
Blodet følger med dig, og to hajer bider på samme tid.|Le sang te suit, et deux requins mordent en même temps.
Har du trukket en fjende ind, flyver harpunen selv ud efter den næste.|Quand tu as ramené un ennemi, le harpon repart tout seul vers le suivant.
Når du lander, trækker linen alle i nærheden med hen til dig.|Quand tu atterris, la ligne attire vers toi tous ceux qui sont proches.
Dør en fjende i blodet, bider hajen straks igen.|Si un ennemi meurt dans le sang, le requin mord aussitôt de nouveau.
Der falder et anker mere lige bagefter.|Une autre ancre tombe juste après.
Den, der aldrig slipper|Celui qui ne lâche jamais
Støvler fra det døde skib|Bottes du navire mort
Hajtand på en snor|Dent de requin sur un cordon
Kaptajnens frakke|Manteau du capitaine
Fanget!|Attrapé !
Alle evner er åbne|Toutes les compétences sont ouvertes
Evner på højere rang|Compétences de rang supérieur
Vælg mellem de to veje|Choisis entre les deux voies
Vejens evne og ultimative|Compétence et ultime de la voie
Test: Harpunjægeren|Test : la Harponneuse
Den første helt til del 2. Figuren er lånt, til den rigtige bliver lavet. Du spiller med en testhelt, og intet bliver gemt. Du lander ved en flok, der står stille, til du slår.|La première héroïne de la partie 2. La figurine est empruntée en attendant la vraie. Tu joues avec une héroïne de test, et rien n'est sauvegardé. Tu arrives près d'une meute immobile jusqu'à ce que tu frappes.
Svaret|La Réponse
Klokkeskræmsel|Épouvantail à cloche
Støvsværmer|Essaim de poussière
Vandbærer|Porteur d'eau
Kornkryb|Rampant des blés
Drømmerest|Reste de rêve
Det ligner de andre, til nogen larmer. Så lyser øjnene, og klokken slår tre slag og ét.|Il ressemble aux autres jusqu'à ce que quelqu'un fasse du bruit. Alors ses yeux s'allument, et la cloche sonne trois coups, puis un.
Gå stille forbi, eller fæld det før det fjerde slag. Så når det ikke at kalde.|Passe en silence, ou abats-le avant le quatrième coup. Il n'aura pas le temps d'appeler.
Små møl, der bærer søvnen rundt på vingerne.|De petites mites qui portent le sommeil sur leurs ailes.
Støvet gør alle tunge i kroppen, også dens egne. Lok de andre ind i skyen.|La poussière alourdit tous les corps, même ceux des siens. Attire les autres dans le nuage.
Den vander kornet med det sidste af havet. Den har glemt, at den må sætte krukken fra sig.|Il arrose le blé avec ce qui reste de la mer. Il a oublié qu'il a le droit de poser la jarre.
Slå krukken i stykker, og gå så væk. Alt omkring den begynder at gro.|Brise la jarre, puis éloigne-toi. Tout se met à pousser autour d'elle.
Den bor nede mellem stråene og bider dem, der træder på dem.|Il vit en bas, entre les tiges, et mord ceux qui marchent dessus.
En drøm, som ingen vågnede fra.|Un rêve dont personne ne s'est réveillé.
De sorte marker|Les Champs noirs
Gå stille. De er lige faldet i søvn.|Marche doucement. Ils viennent de s'endormir.
Nogen har redt op til flere, end der er kommet.|Quelqu'un a fait plus de lits qu'il n'est venu de monde.
Her gemmer den alt det lys, den har slugt.|C'est ici qu'elle cache toute la lumière qu'elle a avalée.
Det, der gror i stilhed|Ce qui pousse en silence
Klokken er væk, men den nåede at så noget. Gå ned, hvor havet løb hen.|La cloche a disparu, mais elle a eu le temps de semer quelque chose. Descends là où la mer s'est enfuie.
Søvngængernes lejr|Le Camp des Somnambules
De slog telt. Så lagde de sig et andet sted|Ils ont monté des tentes. Puis ils se sont couchés ailleurs
Møllen|Le Moulin
Vingerne drejer. Der har ikke været korn i den i mange år|Les ailes tournent. Il n'y a plus eu de grain dedans depuis des années
Markvogterens tårn|La Tour du garde champêtre
Han holdt øje med kornet. Det holdt også øje med ham|Il surveillait le blé. Le blé le surveillait aussi
I går stod de et andet sted|Hier, ils étaient ailleurs
Den tomme gård|La Ferme vide
Der er dækket op til fem. Kun den ene stol er slidt|La table est mise pour cinq. Une seule chaise est usée
Høstvognen|La Charrette de moisson
Halm, spader og en liste med navne|De la paille, des bêches et une liste de noms
Læet ved egen|L'Abri du chêne
Her er ingen klokker. Du må gerne sukke|Ici, il n'y a pas de cloches. Tu as le droit de soupirer
Rodens lomme|La Poche de la Racine
Den glemte kartoffelkælder|La Cave à pommes de terre oubliée
Under møllen|Sous le moulin
Stille regn|Pluie silencieuse
Regnen trommer på kornet og dækker dine skridt|La pluie tambourine sur le blé et couvre tes pas
Bedet|Le Parterre
Række efter række af små senge.|Des rangées et des rangées de petits lits.
Stien med lygter|Le Sentier des Lanternes
Sovesalen|Le Dortoir
Drivhuset|La Serre
Det store bed|Le Grand Parterre
Lygtekælderen|La Cave aux Lanternes
Alt lys, der er blevet væk, er her.|Toute la lumière perdue est ici.
Rodtrappen|L'Escalier de Racines
Den slugte lygte|La Lanterne avalée
Vejen er et hul fuldt af hav|Le chemin est un trou plein de mer
Vandet løber væk, når Lodsen er faldet|L'eau s'en va une fois la Pilote tombée
Høstdronningen|La Reine des moissons
Alle kornkryb på markerne er hendes børn. Hun kender dem ikke fra hinanden.|Tous les rampants des blés sont ses enfants. Elle ne les distingue pas.
Markerne er stadig stille. Men nu er det kun kornet, der sover.|Les champs sont toujours silencieux. Mais maintenant, seul le blé dort.
Marken, som ingen høster|Le Champ que nul ne moissonne
Tavs!|Silence !
De vågner!|Ils se réveillent !
Krukken!|La jarre !
Natsværmeren|Le Papillon de Nuit
Gør det ondt? Er det snart forbi?|Est-ce que ça fait mal ? Est-ce bientôt fini ?
Hvor mange senge? Hvor mange senge? Hvor mange senge?|Combien de lits ? Combien de lits ? Combien de lits ?
Hvem er du? Hvem er du? Hvem er du?|Qui es-tu ? Qui es-tu ? Qui es-tu ?
Den henter spørgsmålene ud af munden på dem, der sover. Den har aldrig selv haft et.|Il va chercher les questions dans la bouche de ceux qui dorment. Lui n'en a jamais eu.
Når den slår tre slag og ét, så løb ind i lyset, før det fjerde.|Quand il sonne trois coups puis un, cours dans la lumière avant le quatrième.
Den Ældste Kande|L'Urne Aînée
Den bøjer sig og suger. Alt, der lyser, læner sig ind mod den.|Elle se penche et aspire. Tout ce qui brille s'incline vers elle.
Den slugte sin første lygte, før der var nogen, der tændte dem. Den er stadig sulten.|Elle a avalé sa première lanterne avant qu'il y ait quelqu'un pour les allumer. Elle a encore faim.
Sluk dens lygter én ad gangen. I mørke tør den ikke lukke låget.|Éteins ses lanternes une par une. Dans le noir, elle n'ose pas fermer son couvercle.
Børnene sover igen. De snorker bare.|Les enfants dorment de nouveau. Ils ronflent, c'est tout.
Du har støv på skuldrene. Det glimter.|Tu as de la poussière sur les épaules. Elle scintille.
Jeg drømte om ingenting i nat. Det var dejligt.|Cette nuit, je n'ai rêvé de rien. C'était délicieux.
Alle lygterne i lejren brænder klarere i aften. Er det dig?|Toutes les lanternes du camp brillent plus fort ce soir. C'est grâce à toi ?
En plante, der spiser lys. Jeg troede ellers, jeg havde set det hele.|Une plante qui mange la lumière. Et moi qui croyais avoir tout vu.
Hvem er du?|Qui es-tu ?
Tre slag og ét|Trois coups et un
Tæt på, langt fra, tæt på. Løb så ind i lyset, før det fjerde slag|Près, loin, près. Puis cours dans la lumière avant le quatrième coup
Alt lys på én gang|Toute la lumière à la fois
Stil dig mellem strålerne, og gå ét skridt til siden|Place-toi entre les rayons, puis fais un pas de côté
Hvert sjette slag drysser støv af vingerne ud foran dig, og fjenderne i skyen bliver langsomme.|Un coup sur six répand devant toi la poussière des ailes et ralentit les ennemis dans le nuage.
Vingeskæret|Le Fil de l'Aile
Det fjerde slag|Le Quatrième Coup
Følehornet|L'Antenne
Den, der høster søvnen|Celle qui moissonne le sommeil
Støv på strengen|Poussière sur la corde
Lygten, der blev slugt|La Lanterne qui fut avalée
Ét|Un
To|Deux
Tre|Trois
En slugt lygte|Une lanterne avalée
Slukket|Éteinte
Mørkt|Obscurité
Lyset beskytter den|La lumière la protège
Ja.|Oui.
Et barn, der sover|Un enfant qui dort
Er der noget under min seng?|Y a-t-il quelque chose sous mon lit ?
Ikke endnu.|Pas encore.
Broder Aske, der sover|Frère Aske, endormi
Kunne jeg have reddet dem?|Aurais-je pu les sauver ?
Én af dem.|L'un d'eux.
Det tredje fugleskræmsel er tomt. Der ligger kun lidt blåt støv i halmen.|Le troisième épouvantail est vide. Il n'y a qu'un peu de poussière bleue dans la paille.
Brok, der sover|Brok, endormi
Sagde min bror noget?|Mon frère a-t-il dit quelque chose ?
Han spurgte, om du levede.|Il a demandé si tu vivais.
Sylve|Sylve
Støv på læberne|De la poussière sur les lèvres
Tal med Edda i lejren|Parle à Edda au camp
Klokken nåede at så noget, før den forsvandt.|La cloche a semé quelque chose avant de disparaître.
Børnene talte i søvne i nat. Alle sammen, på samme tid. De stillede spørgsmål.|Les enfants ont parlé en dormant cette nuit. Tous, en même temps. Ils posaient des questions.
I morges havde de blåt støv på læberne. Det har jeg også. Jeg kan ikke huske, hvad jeg spurgte om. Det er det værste ved det.|Ce matin, ils avaient de la poussière bleue sur les lèvres. Moi aussi. Je ne me rappelle plus ce que j'ai demandé. C'est ça, le pire.
Spørgsmål, der ikke var til dig|Des questions qui n'étaient pas pour toi
Luk øjnene på de tre store fugleskræmsler på De sorte marker|Ferme les yeux des trois grands épouvantails dans les Champs noirs
Stort fugleskræmsel|Grand épouvantail
De gemmer på det, lejren spurgte om i søvne.|Ils gardent ce que le camp a demandé en dormant.
Den kom også til mig i nat. Jeg havde ikke noget at spørge om. Det fik jeg svar på af dig.|C'est venu me voir aussi cette nuit. Je n'avais rien à demander. La réponse, je l'ai eue par toi.
Jeg skulle have hørt det af dig.|J'aurais dû l'apprendre de toi.
Gartneren|La Jardinière
Find den, der passer markerne|Trouve qui s'occupe des champs
Nogen har redt op til alle dem, der sover.|Quelqu'un a fait un lit à tous ceux qui dorment.
Væk de tre sovende|Réveille les trois dormeurs
En sovende|Quelqu'un qui dort
De vågner ikke af sig selv.|Ils ne se réveillent pas d'eux-mêmes.
De fryser ikke.|Ils n'ont pas froid.
Jo, de drømmer. Om det, de spurgte om.|Si, ils rêvent. De ce qu'ils ont demandé.
Jeg har tegnet markerne, sådan som du fortalte om dem. Lygter på række, og en lys plet i midten.|J'ai dessiné les champs comme tu me les as décrits. Des lanternes en rangs, et une tache claire au milieu.
Nede fra jorden ligner det marker. Ser man det oppefra, er det et fyr.|Vu du sol, on dirait des champs. Vu d'en haut, c'est un phare.
Og stjernen over porten, den jeg ikke har givet et navn. Den er blevet større.|Et l'étoile au-dessus de la porte, celle à qui je n'ai pas donné de nom. Elle a grandi.
Tænd ilden i Drivhuset, og hold den i gang, til Natsværmeren kommer|Allume le feu dans la Serre, et entretiens-le jusqu'à l'arrivée du Papillon de Nuit
Ildstedet i Drivhuset|Le foyer de la Serre
Et møl kan ikke lade en ild være i fred.|Un papillon ne peut pas laisser un feu tranquille.
Jeg har talt på klokken hele natten. Tre slag, og så ét. Det er ikke en melodi. Det er en samtale.|J'ai compté les coups de la cloche toute la nuit. Trois coups, puis un. Ce n'est pas une mélodie. C'est une conversation.
“Er der nogen?” Tre ord. Det var det første, Lytteren sagde.|« Quelqu'un est là ? » Trois mots. C'est la première chose que Celui qui écoute ait dite.
Og så ét ord til. “Ja.” Den svarer ikke os. Den svarer på et gammelt spørgsmål. Svaret har bare haft lang vej.|Et puis un mot de plus. « Oui. » Ce n'est pas à nous que ça répond. Ça répond à une vieille question. La réponse avait seulement une longue route à faire.
Fæld Natsværmeren i Det store bed|Vaincs le Papillon de Nuit dans le Grand Parterre
Den henter spørgsmålene hos dem, der sover.|Il va chercher les questions chez ceux qui dorment.
Nogen hos jer spurgte, om der var nogen. Det har ingen andre spurgt mig om.|L'un de vous a demandé s'il y avait quelqu'un. Personne d'autre ne m'a jamais demandé ça.
Jeg gik med det samme. Der er langt.|Je me suis mis en route aussitôt. C'est loin.
Det sidste fugleskræmsel|Le Dernier Épouvantail
Ét fugleskræmsel har stadig øjnene åbne. Det venter på ét spørgsmål, og det vil svare sandt.|Un épouvantail a encore les yeux ouverts. Il attend une question, une seule, et il répondra la vérité.
Man kan også lukke dem.|On peut aussi les fermer.
Spørg, hvor langt der er igen|Demande combien de chemin il reste
Der går lang tid. Så siger det: “Ikke så langt, som der var.”|Un long moment passe. Puis il dit : « Moins loin qu'avant. »
Øjnene går ud, men svaret bliver i dig: +15 % chance for sjældne fund, og dine evner er 6 % hurtigere klar, for altid.|Les yeux s'éteignent, mais la réponse reste en toi : +15 % de chance de trouvailles rares, et tes compétences se rechargent 6 % plus vite, pour toujours.
Luk dets øjne|Ferme-lui les yeux
Du lukker øjnene på det, ét ad gangen. Det når at sige det halve af et ord. Så er der mørkt over marken, og for første gang er det bare almindeligt mørke.|Tu lui fermes les yeux, l'un après l'autre. Il a le temps de dire la moitié d'un mot. Puis il fait noir sur le champ, et pour la première fois, c'est juste l'obscurité ordinaire.
Almindeligt mørke: +8 % skade og +2 liv i sekundet for altid.|Obscurité ordinaire : +8 % de dégâts et +2 vie par seconde pour toujours.
Klokken var et frø. Den drak havet for at vande noget, der gror under bunden.|La cloche était une graine. Elle a bu la mer pour arroser quelque chose qui pousse sous le fond.
Den hører, hvad vi spørger om, når vi sover. Den svarer altid sandt.|Elle entend ce que nous demandons en dormant. Elle répond toujours la vérité.
Markerne bliver passet af en, der spurgte, hvor mange senge hun skulle rede.|Les champs sont entretenus par une femme qui a demandé combien de lits elle devait faire.
Set oppefra er markerne ikke marker. De er et fyr.|Vus d'en haut, les champs ne sont pas des champs. C'est un phare.
“Er der nogen?” spurgte Lytteren engang. Det her er svaret. Det har haft lang vej.|« Quelqu'un est là ? » demanda un jour Celui qui écoute. Voici la réponse. Elle avait une longue route à faire.
Det er på vej. Der er langt endnu, men ikke så langt, som der var.|C'est en chemin. C'est encore loin, mais moins loin qu'avant.
Lys på glas|De la lumière en bocal
Der gror svampe dernede, der lyser, også når de er plukket. Skaf mig fire. Så slipper jeg for at købe olie til min lygte, og du slipper for at høre på mig.|Il pousse là-dessous des champignons qui brillent, même une fois cueillis. Trouve-m'en quatre. Comme ça, je n'aurai pas à acheter d'huile pour ma lanterne, et tu n'auras pas à m'écouter.
En lyssvamp|Un champignon luisant
Pluk lyssvampe|Cueille des champignons luisants
De lyser stadig. Den ene lyser ad mig, tror jeg.|Ils brillent encore. Il y en a un qui brille vers moi, je crois.
Den tungeste krukke|La jarre la plus lourde
En af vandbærerne er dobbelt så stor som de andre. Den har båret i så lang tid, at krukken er groet fast. Nogen skal tage den af ryggen på den.|L'un des porteurs d'eau est deux fois plus grand que les autres. Il porte depuis si longtemps que la jarre s'est soudée à lui. Il faut que quelqu'un la lui ôte du dos.
Den, der aldrig satte fra sig|Celui qui n'a jamais rien posé
Ler. Bare brændt ler. Jeg troede, at det var noget særligt. Det var det måske også.|De l'argile. Rien que de l'argile cuite. Je croyais que c'était quelque chose de spécial. Ça l'était peut-être aussi.
Ikke en lyd|Pas un bruit
En jæger, der larmer, er bare en, der går tur. Fæld fem klokkeskræmsler, før de når det fjerde slag. Så ved jeg, at du kan gå stille.|Chasser en faisant du bruit, c'est juste se promener. Abats cinq épouvantails à cloche avant leur quatrième coup. Je saurai alors que tu sais marcher en silence.
Fæld klokkeskræmsler, før de slår det fjerde slag|Abats des épouvantails à cloche avant leur quatrième coup
Fem. Jeg hørte ingenting. Det er det pæneste, jeg kan sige om nogen.|Cinq. Je n'ai rien entendu. C'est ce que je peux dire de plus gentil sur quelqu'un.
Silje|Silje
Hvisk. Nej, det gør ikke noget, hun hører det alligevel ikke.|Chuchote. Non, ce n'est pas grave, elle n'entend rien de toute façon.
Jeg samler urter. Dernede hvor de andre sover, tør jeg ikke plukke.|Je ramasse des herbes. Là-bas, où dorment les autres, je n'ose pas cueillir.
Hun skælder ud over, at jeg har ladet hende sove. Hele dagen. Det er det bedste, jeg har hørt.|Elle me gronde parce que je l'ai laissée dormir. Toute la journée. C'est la plus belle chose que j'aie entendue.
Hun spørger stadig om alt. Nu spørger hun bare mig.|Elle pose encore des questions sur tout. Maintenant, c'est juste à moi qu'elle les pose.
Det rigtige svar|La bonne réponse
Min søster ligger i et af bedene, og hun vil ikke vågne. Jeg har rusket i hende og råbt og sunget. Hun mumler det samme igen og igen.|Ma sœur est couchée dans l'un des parterres, et elle ne veut pas se réveiller. Je l'ai secouée, j'ai crié, j'ai chanté. Elle marmonne la même chose, encore et encore.
Jeg kan ikke høre, hvad det er. Jeg er for tæt på til at høre det.|Je n'arrive pas à entendre ce que c'est. Je suis trop près pour l'entendre.
Find ud af, hvad hun spurgte om. Og giv hende så et bedre svar end det, hun fik.|Découvre ce qu'elle a demandé. Et donne-lui ensuite une meilleure réponse que celle qu'elle a eue.
Hun ligger i nærheden af møllen. Læg øret helt ned til munden.|Elle est couchée près du moulin. Approche l'oreille tout près de sa bouche.
Så bliver jeg siddende. Hun skal ikke ligge her alene.|Alors je reste assise ici. Il ne faut pas qu'elle soit seule.
Hører du hende? Hun mumler stadig.|Tu l'entends ? Elle marmonne encore.
Læg øret til Siljes søster|Tends l'oreille à la sœur de Silje
Siljes søster|La sœur de Silje
Hun mumler uden at åbne øjnene: “Kommer jeg til at savne hende hele livet?” Og så, med en anden stemme: “Ja.”|Elle marmonne sans ouvrir les yeux : « Est-ce qu'elle me manquera toute ma vie ? » Puis, d'une autre voix : « Oui. »
Fortæl Silje, hvad hendes søster fik at vide|Raconte à Silje la réponse qu'a eue sa sœur
Vores mor døde i vinter. Så det var dét, hun spurgte om.|Notre mère est morte cet hiver. C'était donc ça, sa question.
Det er jo sandt. Hvad skal jeg sige, der er bedre end sandt?|C'est vrai, après tout. Que puis-je dire de mieux que la vérité ?
Ja, men ikke alene|Oui, mais pas toute seule
“Ja. Og det gør jeg også. Så er vi to om det.” Det hviskede jeg. Hun åbnede øjnene og spurgte, om der var mere suppe. Tag det her. Jeg fandt det i hendes seng, og ingen af os vil have det.|« Oui. Et à moi aussi. Alors nous serons deux. » Voilà ce que j'ai chuchoté. Elle a ouvert les yeux et demandé s'il restait de la soupe. Prends ceci. Je l'ai trouvé dans son lit, et aucune de nous n'en veut.
Nej, det går over|Non, ça passera
Jeg sagde, at det går over. Hun åbnede øjnene med det samme og sagde, at jeg lyver. Så skændtes vi, til hun græd, og så grinede hun. Det virkede. Tag det her, og gør aldrig sådan igen.|J'ai dit que ça passerait. Elle a tout de suite ouvert les yeux et dit que je mentais. On s'est disputées jusqu'à ce qu'elle pleure, et puis elle a ri. Ça a marché. Prends ceci, et ne refais jamais ça.
Lauge|Lauge
Sssh! Nej, tal bare. Du er alligevel en halv tone for lav.|Chut ! Non, parle, va. De toute façon, tu es un demi-ton trop bas.
Jeg har stemt klokker i fyrre år. En ren tone er en ærlig tone. Det troede jeg.|J'accorde des cloches depuis quarante ans. Une note pure est une note honnête. C'est ce que je croyais.
Jeg har smidt gaffelen i dammen. Den sagde plask. Det var rent.|J'ai jeté le diapason dans l'étang. Il a fait plouf. C'était pur.
Så de lyver ikke. Det gør det kun værre, det, de siger.|Donc elles ne mentent pas. Ça ne rend que pire ce qu'elles disent.
Den falske tone|La fausse note
Jeg stemmer klokker. Fugleskræmslerne herude har klokker på, og de påstår, at de aldrig lyver.|J'accorde des cloches. Les épouvantails d'ici portent des cloches, et elles prétendent ne jamais mentir.
En løgner kan høres. Der er altid én tone, der er falsk. Jeg har ledt i elleve år, og de er rene, hver eneste. Det kan ikke passe!|Un menteur, ça s'entend. Il y a toujours une note qui sonne faux. Je cherche depuis onze ans, et elles sont pures, toutes sans exception. Ce n'est pas possible !
Slå på tre af dem for mig. Dine ører er friske.|Frappe trois d'entre elles pour moi. Tes oreilles sont fraîches.
Her er min stemmegaffel. Hold den op til øret, og slå så på klokken.|Voici mon diapason. Tiens-le contre ton oreille, puis frappe la cloche.
Elleve år. Så kan det vel vente til i morgen.|Onze ans. Ça peut bien attendre demain.
Slå blidt. Og hold gaffelen tæt på.|Frappe doucement. Et tiens le diapason tout près.
Slå på de syngende klokker|Frappe les cloches chantantes
Syngende klokker|Cloches chantantes
Klokken synger klart. Gaffelen ved dit øre synger næsten det samme.|La cloche chante clair. Le diapason contre ton oreille chante presque la même chose.
Igen er der lidt imellem de to. Altid lige meget, og altid til samme side.|De nouveau, il y a un petit écart entre les deux. Toujours le même, et toujours du même côté.
Tre klokker har samme rene tone. Kun gaffelen er for sig selv.|Trois cloches ont la même note pure. Seul le diapason fait bande à part.
Fortæl Lauge, hvad du hørte|Raconte à Lauge ce que tu as entendu
Nå? Sig det. Var der én? Bare én, der var falsk?|Alors ? Dis-le. Il y en avait une ? Rien qu'une qui sonnait faux ?
Det er din stemmegaffel|C'est ton diapason
Giv mig den. Nej. Nej! Den har jeg stemt hver klokke i tre sogne efter. Elleve år. Så var det mig. Hør, hvor pænt de synger, når man lader være med at rette på dem. Tag min amulet. Den larmer heldigvis ikke.|Donne-le-moi. Non. Non ! C'est avec lui que j'ai accordé chaque cloche de trois paroisses. Onze ans. Alors c'était moi. Écoute comme elles chantent bien quand on cesse de les corriger. Prends mon amulette. Elle ne fait pas de bruit, heureusement.
De er alle sammen rene|Elles sont toutes pures
Alle sammen. Så er der ikke en løgn på hele marken. Jeg slog selv gaffelen mod knæet bagefter, bare for at høre noget, der var forkert. Og ved du hvad? Det var den. Det var min egen! Tag min amulet. Jeg må sidde lidt.|Toutes. Alors il n'y a pas un mensonge dans tout le champ. Après, j'ai frappé le diapason sur mon genou, juste pour entendre quelque chose de faux. Et tu sais quoi ? C'était lui. C'était le mien ! Prends mon amulette. Il faut que je m'assoie un peu.
Tal med hende|Parle-lui
Den ene lille står stadig tom.|Le petit lit est toujours vide.
Læg dig ikke. Du ser træt ud, men læg dig ikke.|Ne t'allonge pas. Tu as l'air de manquer de sommeil, mais ne t'allonge pas.
Træd ikke på dem. De er lige faldet i søvn.|Ne marche pas sur eux. Ils viennent de s'endormir.
Min mand sejlede ud med vores tre børn. Jeg spurgte, hvor mange senge jeg skulle rede. Den sagde fire. Den ene lille. Så jeg redte op.|Mon mari a pris la mer avec nos trois enfants. J'ai demandé combien de lits je devais faire. La réponse a été quatre. Dont un petit. Alors je les ai faits.
Så skulle den bruge flere. Nu har jeg redt så mange, at jeg ikke kan tælle dem.|Puis il en a fallu d'autres. Maintenant, j'en ai fait tant que je ne peux plus les compter.
Sover jeres børn tungt for tiden?|Vos enfants dorment-ils profondément, ces temps-ci ?
Ja. Jeg vækker dem|Oui. Je vais les réveiller
Jeg kommer tilbage|Je reviendrai
Det er dit hjerte. Det kan man godt høre.|C'est ton cœur. On l'entend, tu sais.
Der er plads. Der er altid plads.|Il y a de la place. Il y a toujours de la place.
Den er ikke ond. Den er sulten.|Elle n'est pas méchante. Elle a faim.
Nej. Ikke endnu.|Non. Pas encore.
Du rejser dig igen.|Tu te relèveras.
Det gjorde ondt. Ja.|Ça a fait mal. Oui.
De sovende er vågnet og gået hjem. Kun de fire første senge var aldrig blevet brugt.|Les dormeurs se sont réveillés et sont rentrés chez eux. Seuls les quatre premiers lits n'avaient jamais servi.
Svaret havde sagt, hvor mange Sylve skulle rede. Det havde aldrig sagt, at nogen kom.|La Réponse avait dit à Sylve combien en faire. Elle n'avait jamais dit que quelqu'un viendrait.
Nu sidder hun ved bålet, og Gerda rækker hende en skål suppe uden at spørge om noget.|Maintenant, elle est assise près du feu, et Gerda lui tend un bol de soupe sans rien demander.
Hør.|Écoute.
Tre slag. Og så ét.|Trois coups. Et puis un.
Den kommer ikke fra havet denne gang.|Cette fois, ça ne vient pas de la mer.
Runa går fra kikkerten uden at tørre linsen af. Hun siger ikke noget. Hun peger på jorden.|Runa s'éloigne de la lunette sans essuyer la lentille. Elle ne dit rien. Elle montre le sol.
Alle ved bålet har to skygger. Kun den ene kommer fra ilden.|Tous ceux qui sont près du feu ont deux ombres. Une seule vient du feu.
Der er langt endnu. Men der er ikke så langt, som der var.|C'est encore loin. Mais moins loin qu'avant.
Langt mod nord står tårnet. Øjet er lukket. Noget løber ned fra det, og sneen smelter, hvor det falder.|Loin au nord se dresse la tour. L'œil est fermé. Quelque chose en coule, et la neige fond là où ça tombe.
Langt mod nord løfter nogen hovedet i mørket. Og for første gang siger det noget med sine egne ord: “Er det til mig?”|Loin au nord, quelqu'un lève la tête dans le noir. Et pour la première fois, il dit quelque chose avec ses propres mots : « C'est pour moi ? »
Kom fra De sorte marker|Venue des Champs noirs
Jeg har sået noget bag muren. Gulerødder. Helt almindelige gulerødder.|J'ai semé quelque chose derrière le mur. Des carottes. Des carottes tout à fait ordinaires.
De siger ingenting. Jeg har lyttet hele morgenen.|Elles ne disent rien. J'ai écouté toute la matinée.
Jeg har redt fire senge i mit telt. Det er bare en vane.|J'ai fait quatre lits dans ma tente. C'est juste une habitude.
Akt 5 fra begyndelsen|Acte 5 depuis le début
Edda har støv på læberne|Edda a de la poussière sur les lèvres
Luk øjnene på de tre store fugleskræmsler|Ferme les yeux des trois grands épouvantails
Hold ilden i gang|Entretiens le feu
Bossen i Det store bed|Le boss du Grand Parterre
Slutningen|La fin
Det sidste fugleskræmsel, og det, der kommer|Le dernier épouvantail, et ce qui vient après
Vragmand|Homme-épave
Lanternefisk|Poisson-lanterne
Ankerkravler|Rampeur d'ancre
Vragkysten|La Côte des Épaves
Havet er gået. Skibene er blevet.|La mer est partie. Les navires sont restés.
Kaptajnens sidste kahyt|La Dernière Cabine du capitaine
Vragrøvernes lejr|Le Camp des pilleurs d'épaves
De venter på det næste skib. Det gør de aldrig længe|Ils attendent le prochain navire. Jamais bien longtemps
Galionshaven|Le Jardin des figures de proue
De blev savet af og stillet op. De ser stadig samme vej|On les a sciées et dressées ici. Elles regardent toujours du même côté
Det tørre fyr|Le Phare à sec
Det lyser over et hav, der ikke er der|Il éclaire une mer qui n'est pas là
Ankerkæden|La Chaîne d'ancre
Bundet på bunden. Vandet kommer igen|Des captifs enchaînés au fond. L'eau reviendra
Den åbne lastluge|L'Écoutille ouverte
Skibet er væk. Lugen er her endnu|Le navire a disparu. L'écoutille est toujours là
Fiskerens kutter|Le Cotre du pêcheur
Nettet er fuldt. Af sand|Le filet est plein. De sable
Den sidste pyt|La Dernière Flaque
Her samler havet sig, når det er træt|C'est ici que la mer se rassemble quand elle est lasse
Hvalens bug|Le Ventre de la baleine
Den strandede ikke. Den tørstede.|Elle ne s'est pas échouée. Elle est morte de soif.
Mellem ribbenene|Entre les côtes
Skibet i maven|Le Navire dans l'estomac
Flåden|La Flotte
Ni skibe, der er kædet sammen til ét.|Neuf navires enchaînés en un seul.
Kølgangen|Le Passage de la quille
Kahytterne|Les Cabines
Det nederste dæk|Le Pont le plus bas
Klokkens ror|La Barre de la cloche
Man går på havets bund. Alle skibene vender samme vej.|On marche au fond de la mer. Tous les navires sont tournés du même côté.
Ni skibe, der er kædet sammen til ét. Kæden går ned.|Neuf navires enchaînés en un seul. La chaîne descend.
Den kom op for at trække vejret, og så var der ikke mere hav.|Elle est remontée pour respirer, et il n'y avait plus de mer.
Den lange ebbe|Le Long Reflux
Der kom tre slag ude fra havet i nat. Og så ét.|Trois coups sont venus de la mer cette nuit. Et puis un seul.
Tidevandet|La marée
Vandet kommer|L'eau arrive
Hold dig væk fra de røde render. Skibene løfter sig, mens det er her|Évite les chenaux rouges. Les navires se soulèvent tant qu'elle est là
Sidder fast|S'agrippe
Skallen flyder væk!|La carapace part à la dérive !
Vandet er gået|L'eau s'est retirée
Det glimter på bunden. Skynd dig, før det synker ned|Ça brille au fond. Vite, avant que tout ne s'enfonce
I søvne!|En plein sommeil !
Kornet viser vej|Le blé montre le chemin
Stå helt stille, så glimter kernerne på jorden mod noget, du ikke har fundet|Reste immobile : les grains au sol scintillent vers ce qu'il te reste à trouver
Skallen er af!|La carapace a sauté !
Lodsen|La Pilote
Du er kommet uden skib. Det er der ikke mange, der gør.|Tu es là sans navire. C'est rare.
Hold kursen! Hold kursen, og hold op med at spørge!|Garde le cap ! Garde le cap, et cesse de demander !
Jeg har fået dem alle sammen i havn. Alle sammen!|Je les ai tous menés au port. Tous !
Hun spurgte om vej hundrede gange, og hundrede gange fik hun et svar, der passede.|Cent fois elle a demandé son chemin, et cent fois la réponse était juste.
Når havet står over gulvet, så følg lyset. Det går langsommere end dig.|Quand la mer couvre le sol, suis la lumière. Elle va moins vite que toi.
Skibsormen|Le Ver de coque
Træet knager. Det er ikke skibet, der bevæger sig.|Le bois craque. Ce n'est pas le navire qui bouge.
Den har spist et helt skib indefra. Sømmene spyttede den ud.|Il a mangé tout un navire de l'intérieur. Il a recraché les clous.
Når den er gået gennem gulvet, så gå væk fra de røde ringe. Den kommer op i den sidste.|Quand il passe sous le plancher, éloigne-toi des cercles rouges. Il ressort dans le dernier.
Lodsens kurs|Le Cap de la Pilote
Gå med lyset. Prikkerne viser, hvor det er på vej hen|Marche avec la lumière. Les points montrent où elle va
Gennem kølen|À travers la quille
Gå væk fra hver rød ring. Den kommer op i den sidste|Éloigne-toi de chaque cercle rouge. Il ressort dans le dernier
Bliv ved med at gå. Ankrene falder, hvor du lige stod|Ne t'arrête pas. Les ancres tombent là où tu étais
Skibene kommer ét ad gangen. Gå hen, hvor det første lige er sejlet|Les navires passent un par un. Va là où le premier vient de passer
Bådsmand Torleif|Le bosco Torleif
Klokken, der svarede|La cloche qui a répondu
Der er ingen knebel i vores klokke. I aftes ringede det alligevel.|Notre cloche n'a plus de battant. Hier soir, ça a sonné quand même.
Vi ringede i aftes, som vi plejer. Da rebet hang stille, blev det ved med at ringe.|Hier soir, on a sonné comme d'habitude. Quand la corde s'est immobilisée, ça sonnait encore.
Hør. Tre slag, og så ét. Det kommer ude fra havet, og der hænger ingen klokke derude. Ysras klokke ligger på bunden, og den klinger dybere.|Écoute. Trois coups, puis un seul. Ça vient du large, et aucune cloche n'est suspendue là-bas. Celle d'Ysra gît au fond, et sa voix est plus grave.
Maren var nede ved vandet i morges. Der var ikke noget vand.|Maren est descendue au bord de l'eau ce matin. Il n'y avait pas d'eau.
Det plejer at spørge dig hver morgen. Spurgte det i dag?|D'habitude, elle te pose sa question chaque matin. Et aujourd'hui ?
Du gav det kronen tilbage, og det holdt sin del af aftalen. Indtil i nat.|Tu lui as rendu la couronne, et elle a tenu parole. Jusqu'à cette nuit.
Noget ude på havet svarer klokken.|Quelque chose, au large, répond à la cloche.
Hundrede stævne|Cent étraves
Læs de tre skibsbøger på Vragkysten|Lis les trois journaux de bord sur la Côte des Épaves
En skibsbog|Un journal de bord
Tæt tåge. Kaptajnen råbte og spurgte om vej. Noget svarede: Ligeud. Det passede. Der var vand nok hele vejen.|Brouillard épais. Le capitaine a crié pour demander la route. Quelque chose a répondu : Tout droit. C'était vrai. Il y avait assez d'eau jusqu'au bout.
Styrmanden spurgte, om vi nogensinde ser land igen. Den sagde ja. Vi ser det hver dag. Vi kan bare ikke komme fra borde.|Le second a demandé si nous reverrions un jour la terre. Elle a dit oui. Nous la voyons tous les jours. Nous ne pouvons pas quitter le bord, voilà tout.
Ingen storm. Ingen skær. Hvorfor vender alle skibene samme vej?|Pas de tempête. Pas d'écueils. Pourquoi tous les navires sont-ils tournés du même côté ?
Fire. Den ene er lille.|Quatre. L'un d'eux est petit.
De er ikke forlist. De er sejlet hertil. Hundrede skibe, og hvert eneste peger på klokken.|Ils n'ont pas fait naufrage. Ils ont navigué jusqu'ici. Cent navires, et chacun pointe vers la cloche.
Spørg den ikke om noget. Heller ikke for sjov.|Ne lui demande rien. Même pas pour rire.
Skibene ved, hvem der kaldte på dem.|Les navires savent qui les a appelés.
Fæld Bådsmand Torleif ved landgangen til Flåden|Abats le bosco Torleif à la passerelle de la Flotte
Er min vagt forbi?|Mon quart est-il fini ?
Tak. Jeg har spurgt i tres år.|Merci. Je le demande depuis soixante ans.
Han vogter landgangen til Flåden.|Il garde la passerelle de la Flotte.
De falske fyr|Les faux phares
Sluk de tre fyr i Flåden|Éteins les trois phares de la Flotte
Et falsk fyr|Un faux phare
Lad dem brænde! Der er flere på vej ind.|Laisse-les brûler ! D'autres arrivent encore.
Jeg har fået hvert eneste skib sikkert i havn. Spørg dem selv.|J'ai mené chaque navire à bon port. Demande-leur.
Det her er ikke støbt. Se. Der er årer i det.|Ça n'a pas été fondu. Regarde. Il y a des veines dedans.
Ingen har hængt den klokke op. Den er groet.|Personne n'a accroché cette cloche. Elle a poussé.
Fyrene viser flere skibe vej hertil.|Les phares guident d'autres navires ici.
Mellem to slag|Entre deux coups
Hold ankerspillet, og hold stand, mens havet vælter ind|Tiens le guindeau et résiste pendant que la mer déferle
Ankerspillet|Le guindeau
Jeg så det herfra. Havet kom ind som en mur, og så løb det ned.|Je l'ai vu d'ici. La mer est arrivée comme un mur, puis elle s'est écoulée vers le bas.
Lige under klokken er der et hul, og alt vandet forsvinder i det. Et helt hav. Hvad i alverden er så tørstigt?|Juste sous la cloche, il y a un trou, et toute l'eau y disparaît. Une mer entière. Qu'est-ce qui peut bien avoir aussi soif ?
Kun ankeret holder Flåden, når vandet kommer.|Seule l'ancre retient la Flotte quand l'eau arrive.
Fæld Lodsen ved klokken|Abats la Pilote près de la cloche
Jeg spurgte kun om én ting. Hvordan får jeg dem alle sammen sikkert i havn?|Je n'ai demandé qu'une chose. Comment les mener tous à bon port ?
Den løj ikke. Her ligger de. Ikke ét af dem er sunket. Var det min skyld?|Elle n'a pas menti. Ils sont là. Pas un seul n'a coulé. Était-ce ma faute ?
Nej.|Non.
Klokken falder, og havet kommer hjem. Nu går det ud og ind igen, som et hav skal. Men nede i hullet, hvor vandet løb hen, er der lys.|La cloche tombe, et la mer rentre chez elle. Elle va et vient de nouveau, comme il se doit. Mais au fond du trou où l'eau s'est écoulée, il y a de la lumière.
Så kunne jeg jo have ladet være.|Alors j'aurais pu m'abstenir.
Hun leder skibene derhen, hvor klokken kalder.|Elle mène les navires où la cloche appelle.
Lodsens bog|Le livre de la Pilote
Hun skrev det hele ned. Hvert spørgsmål og hvert svar, hundrede skibe.|Elle a tout noté. Chaque question et chaque réponse, cent navires.
Der sidder folk i hele landet og venter på at vide det. Nogle af svarene er slemme.|Partout dans le pays, des gens attendent de savoir. Certaines réponses sont terribles.
Læs bogen højt ved bålet|Lire le livre à voix haute près du feu
Det tager tre aftener. Nogle går, før du er færdig. Den fjerde aften er der færre lys i vinduerne, for der er ingen, de skal vise hjem mere. Senere hilser fremmede på dig ude i landene og siger tak.|Il faut trois soirées. Certains partent avant la fin. Le quatrième soir, il y a moins de lumières aux fenêtres, car il n'y a plus personne à guider jusqu'à la maison. Plus tard, sur les routes, des inconnus te saluent et te disent merci.
Tak fra hundrede huse: +10 % liv og +15 % guld for altid.|Merci de cent foyers : +10 % de vie et +15 % d'or pour toujours.
Lad havet få bogen|Laisser le livre à la mer
Den synker langsomt. Hjemme siger du, at der ikke stod noget. Edda kan høre, når folk lyver. Hun nikker alligevel. Lysene i vinduerne bliver ved med at brænde.|Il coule lentement. Au camp, tu dis qu'il n'y avait rien d'écrit. Edda entend quand on ment. Elle hoche la tête quand même. Les lumières aux fenêtres continuent de brûler.
Det, du bærer alene: +10 % skade og +3 % kritisk chance for altid.|Ce que tu portes en secret : +10 % de dégâts et +3 % de chances de critique, pour toujours.
En klokke ude på havet svarer lejrens. Den slår tre slag og så ét.|Une cloche au large répond à celle du camp. Elle sonne trois coups, puis un seul.
Den, der svarer, taler sandt. Skibene fik præcis det, de spurgte om.|Celui qui répond dit vrai. Les navires ont eu exactement ce qu'ils demandaient.
Skibsbøgerne|Les journaux de bord
Klokken på havet er ikke støbt. Der er årer i den. Den er groet.|La cloche du large n'a pas été fondue. Elle a des veines. Elle a poussé.
Havet løb ned i et hul under klokken. Nede i hullet er der lys.|La mer s'est écoulée dans un trou sous la cloche. Au fond du trou, il y a de la lumière.
Kokken fra Haabet|Le cuisinier de l'Espoir
Der går en kok rundt derude med halvdelen af en kabys på ryggen. Han hed Vilhelm, og han lavede den bedste suppe på kysten.|Il y a un cuisinier qui erre là-bas avec la moitié d'une cambuse sur le dos. Il s'appelait Vilhelm, et il faisait la meilleure soupe de la côte.
Han ville ikke have brudt sig om at se sig selv sådan. Gør det hurtigt.|Il n'aurait pas aimé se voir ainsi. Fais vite.
Kok Vilhelm|Le cuisinier Vilhelm
Han havde en grydeske i støvlen. Den hænger over min dør nu.|Il avait une louche dans sa botte. Elle est accrochée au-dessus de ma porte, maintenant.
Grå guld|Or gris
Der ligger en hval på Vragkysten, og inde i den ligger der noget, der dufter så godt, at konger har solgt slotte for det.|Il y a une baleine sur la Côte des Épaves, et dans son ventre se trouve une chose qui sent si bon que des rois ont vendu des châteaux pour l'avoir.
Det ser forfærdeligt ud. Tag alt det, du kan finde. Hold vejret imens.|C'est affreux à voir. Prends tout ce que tu trouves. Et retiens ta respiration.
En klump ambra|Un morceau d'ambre gris
Find ambra i Hvalens bug|Trouve de l'ambre gris dans le Ventre de la baleine
Puha. Ja. Det er den ægte vare. Du skal bade, før du går hen til de andre.|Pouah. Oui. C'est du vrai. Prends un bain avant d'aller voir les autres.
Vandet er kommet tilbage! Min bror står i det til livet og griner.|L'eau est revenue ! Mon frère est dedans jusqu'à la taille et il rit.
Hundrede skibe. Og hun kendte dem alle ved navn.|Cent navires. Et elle les connaissait tous par leur nom.
Spiste den et helt skib? Hvad gjorde den af sømmene?|Il a mangé un navire entier ? Et les clous, il en a fait quoi ?
Eskild|Eskild
Du har tørre støvler på! Kommer du oppe fra land?|Tes bottes sont sèches ! Tu viens de là-haut, de la terre ?
Kaptajnen sagde, at jeg skulle blive ved skibet. Så det gør jeg.|Le capitaine m'a dit de rester près du navire. Alors je reste.
Sand. Rigtigt sand, der er varmt. Det havde jeg glemt.|Du sable. Du vrai sable, tout chaud. J'avais oublié.
Jeg er stadig tolv. Men i morges havde jeg fået en bumse!|J'ai toujours douze ans. Mais ce matin, j'avais un bouton !
Er der andre børn der, hvor du bor? Hvad leger de?|Il y a d'autres enfants, là où tu habites ? À quoi ils jouent ?
Tolv år|Douze ans
Jeg spurgte engang, hvor længe man er tolv. Det var bare for sjov. Der var en, der svarede: "Så længe du bliver her."|Un jour, j'ai demandé combien de temps on a douze ans. C'était pour rire. Quelqu'un a répondu : « Aussi longtemps que tu resteras ici. »
Det er tres år siden. De andre blev gamle, og jeg vaskede dækket.|C'était il y a soixante ans. Les autres ont vieilli, et moi, je lavais le pont.
Jeg tror godt, jeg må gå nu. Men jeg har ikke gået på land i så lang tid. Går du med?|Je crois que j'ai le droit de partir, maintenant. Mais ça fait si longtemps que je n'ai pas marché sur la terre. Tu viens avec moi ?
Jeg skal bare have min pibe! Den ligger i kisten. Så går vi.|Il me faut juste mon sifflet ! Il est dans le coffre. Après, on y va.
Det gør ikke noget. Jeg er her jo i morgen også.|Ce n'est pas grave. Demain aussi, je serai là.
Er du klar? Jeg har aldrig været mere klar.|On y va ? Je n'ai jamais été aussi prêt.
Mine fødder er tunge! Mærk selv. Er det sådan, det er at blive ældre? Tag min kniv. Kaptajnen sagde, at jeg fik den, når jeg blev stor.|Mes pieds sont lourds ! Touche. C'est ça, grandir ? Prends mon couteau. Le capitaine disait que je l'aurais quand je serais grand.
En skibskiste|Un coffre de marin
Hent Eskilds pibe i skibskisten|Va chercher le sifflet d'Eskild dans le coffre de marin
En fløjte af ben, og et stykke papir med tolv streger på. Under dem står der: igen, igen, igen.|Un sifflet en os, et un bout de papier avec douze traits. En dessous, il est écrit : encore, encore, encore.
Følg Eskild op på land|Accompagne Eskild jusqu'à la terre ferme
Der kommer nogen! Jeg løber ikke. Jeg står bare meget stille!|Quelqu'un vient ! Je ne me sauve pas. Je reste juste très immobile !
Det dér er Haabet. Og det dér er Marie. Jeg kan dem alle sammen.|Celui-là, c'est l'Espoir. Et celui-là, c'est la Marie. Je les connais tous.
Man må ikke spørge om noget heroppe, vel? Er det dét? Hov.|On n'a pas le droit de poser de questions, ici, hein ? C'est ça ? Oups.
Det lugter af græs! Kan du lugte det?|Ça sent l'herbe ! Tu sens ?
Dorthea|Dorthea
Undskyld. Du har vel ikke set et brev? Et lille et. Med blåt lak.|Pardon. Tu n'aurais pas vu une lettre ? Une petite. Avec de la cire bleue.
Han skrev et brev fra hvert skib, han sejlede med. Elleve skibe. Jeg har ti breve.|Il écrivait une lettre de chaque navire où il servait. Onze navires. J'ai dix lettres.
Nu har jeg elleve. De ligger i rækkefølge.|Maintenant, j'en ai onze. Elles sont rangées dans l'ordre.
Jeg bliver her lidt endnu. Det er rart at sidde ved siden af hans skib.|Je reste encore un peu. C'est agréable d'être assise à côté de son navire.
Man kan godt være vred på en, man savner. Det går fint sammen.|On peut être fâchée contre quelqu'un qui nous manque. Ça va très bien ensemble.
Det ellevte brev|La onzième lettre
Min mand sejlede i enogtyve år. Han skrev et brev til mig fra hvert skib, og han havde elleve skibe.|Mon mari a navigué vingt et un ans. Il m'a écrit une lettre de chaque navire, et il en a eu onze.
Jeg har ti breve. Det sidste skib ligger derovre, og jeg kan ikke få mig selv til at gå ind i hans kahyt.|J'ai dix lettres. Le dernier navire est là-bas, et je n'arrive pas à me décider à entrer dans sa cabine.
Vil du hente det? Og læse det for mig? Mine øjne er ikke til den slags mere.|Tu veux bien aller la chercher ? Et me la lire ? Mes yeux ne sont plus bons à ça.
Skibet hedder Dorthea. Det var hans idé. Jeg syntes, det var for meget.|Le navire s'appelle la Dorthea. C'était son idée. Moi, je trouvais que c'était trop.
Nej. Det er også mange år at vente på et brev. Et par dage mere gør ikke noget.|Non. Ça fait déjà bien des années que j'attends cette lettre. Quelques jours de plus n'y changeront rien.
Var der et brev? Du må gerne sige det, hvis der ikke var.|Y avait-il une lettre ? Tu peux me le dire, s'il n'y en avait pas.
Et brev med blåt lak|Une lettre à la cire bleue
Find brevet i kahytten på Dorthea|Trouve la lettre dans la cabine de la Dorthea
"Kære Dorthea. I nat spurgte jeg, om du sidder hjemme og venter på mig. Den sagde nej. Så ved jeg det. Pas godt på dig selv."|« Chère Dorthea. Cette nuit, j'ai demandé si tu étais assise à la maison à m'attendre. La réponse a été non. Maintenant, je sais. Prends bien soin de toi. »
Læs brevet for Dorthea|Lis la lettre à Dorthea
Du har det. Jeg kan se det på dig. Læs det for mig. Hele brevet, også hvis det er slemt.|Tu l'as. Ça se voit. Lis-la-moi. Toute la lettre, même si c'est terrible.
Læs hele brevet|Lire toute la lettre
Nej, siger den? Nej. Jeg sad ikke hjemme. Jeg var ude at lede efter ham! Hver eneste dag, i alle havne. Åh, din dumme mand. Det skulle du have spurgt om.|La réponse a été non ? Non. Je n'étais pas assise à la maison. J'étais partie le chercher ! Chaque jour, dans tous les ports. Oh, quel idiot. C'est ça que tu aurais dû demander.
Læs kun det første og det sidste|Lire seulement le début et la fin
"Kære Dorthea. Pas godt på dig selv." Er det alt? Det ligner ham. Han var aldrig god til lange breve. Men du holdt en pause, dér i midten. Det gør ikke noget. Du mente det godt.|« Chère Dorthea. Prends bien soin de toi. » C'est tout ? C'est bien lui. Il n'a jamais été doué pour les longues lettres. Mais tu as marqué une pause, là, au milieu. Ce n'est rien. Tu voulais bien faire.
Børge|Børge
Rør ikke ved damerne! De er talt.|Ne touche pas aux dames ! Elles sont comptées.
Galionsfigurer. Fireogtredive af dem. Folk giver gode penge for et ansigt.|Des figures de proue. Trente-quatre. Les gens paient bien pour un visage.
Hun står, hvor hun skal. Jeg har bundet hende. For en sikkerheds skyld.|Elle est à sa place. Je l'ai attachée. Par précaution.
De vender sig stadig om natten. Alle sammen samme vej. Jeg er holdt op med at rette på dem.|Elles se tournent encore la nuit. Toutes du même côté. J'ai arrêté de les redresser.
Jeg har tænkt på noget. Måske er de ikke til salg.|J'ai réfléchi. Peut-être qu'elles ne sont pas à vendre.
Damen, der gik|La dame qui marchait
Jeg samler galionsfigurer. Saver dem af, sætter dem på række, sover godt om natten. Fireogtredive damer.|Je collectionne les figures de proue. Je les scie, je les aligne, je dors bien la nuit. Trente-quatre dames.
I morges var der treogtredive, og der går spor herfra. Store spor. Jeg er skrothandler, jeg er ikke dum. Træ går ikke.|Ce matin, il y en avait trente-trois, et des traces partent d'ici. De grandes traces. Je suis ferrailleur, pas idiot. Le bois, ça ne marche pas.
Find hende. Og find ud af, hvem der har taget hende.|Retrouve-la. Et découvre qui l'a prise.
Hun har et blåt tørklæde og en revne i kinden. Man kan ikke tage fejl.|Elle a un foulard bleu et une fente dans la joue. Impossible de se tromper.
Nej, nej. Det er jo også bare et stykke træ. Det siger jeg også til mig selv.|Non, non. Ce n'est qu'un bout de bois. C'est ce que je me dis aussi.
Er hun fundet? Jeg har talt de andre tre gange, mens du var væk.|On l'a retrouvée ? J'ai compté les autres trois fois pendant ton absence.
Der er hun jo! En krabbe? Med min dame på ryggen? Så er det, fordi de alle sammen vil derhen. Mod den klokke. Tag det her. Det sad i hendes hånd, og jeg vil ikke have det liggende.|La voilà ! Un crabe ? Avec ma dame sur le dos ? C'est donc qu'elles veulent toutes aller là-bas. Vers cette cloche. Prends ça. Elle le tenait dans sa main, et je ne veux pas le garder ici.
Følg sporene fra Børges galionsfigurer|Suis les traces depuis les figures de proue de Børge
Brede furer i sandet, og mellem dem et langt, lige slæb. Nogen har trukket noget tungt.|De larges sillons dans le sable, et entre eux une longue traînée bien droite. Quelqu'un a tiré quelque chose de lourd.
En kvinde af træ står med ryggen til. Så rejser hun sig, og der er ben under hende.|Une femme de bois te tourne le dos. Puis elle se dresse, et il y a des pattes sous elle.
Den nye galionsfigur|La Nouvelle Figure de proue
Få galionsfiguren tilbage|Récupère la figure de proue
Skibsdreng fra Vragkysten|Mousse de la Côte des Épaves
Jeg er tretten nu! Det blev jeg i går. Den her er til dig, for den er blevet for lille til mig.|J'ai treize ans, maintenant ! Depuis hier. Ça, c'est pour toi, parce que c'est devenu trop petit pour moi.
Maren lærer mig at dykke. Jeg må ikke spørge hende om mere end ti ting om dagen.|Maren m'apprend à plonger. Je n'ai pas le droit de lui poser plus de dix questions par jour.
Jeg har fået en seng, der ikke gynger. Det er meget svært at sove i den.|On m'a donné un lit qui ne tangue pas. C'est très dur de dormir dedans.
Der er en hund her! En rigtig hund!|Il y a un chien ici ! Un vrai chien !
Ni. Men det er ikke det, du skulle have talt.|Neuf. Mais ce n'est pas cela qu'il fallait compter.
Nej. De har ikke spist siden.|Non. Ils n'ont pas mangé depuis.
Vandet kommer tilbage. Det siger ikke, hvor længe det bliver.|L'eau reviendra. Elle ne dit pas combien de temps elle restera.
Hun er lige foran dig.|Elle est juste devant toi.
Den døde af tørst.|Elle est morte de soif.
Det dér er min kaptajns skib. Det er mindre, end jeg husker.|C'est le navire de mon capitaine. Il est plus petit que dans mon souvenir.
Jeg spurgte også engang. Jeg har fortrudt svaret, ikke spørgsmålet.|Moi aussi, j'ai demandé, un jour. Je regrette la réponse, pas la question.
Eskild er flyttet ind|Eskild s'installe au camp
Begyndelsen|Le début
Klokken svarer. Tal med Edda|La cloche répond. Parle à Edda
Landet, tidevandet og skibsbøgerne|Le pays, la marée et les journaux de bord
Ved landgangen til Flåden|À la passerelle de la Flotte
De falske fyr i Kahytterne|Les faux phares des Cabines
Hold ankerspillet|Tiens le guindeau
Bossen ved Klokkens ror|Le boss à la Barre de la cloche
Controlleren er klar|Manette prête
Controlleren er koblet fra|Manette déconnectée
Du kan styre på skærmen imens|Tu peux jouer sur l'écran en attendant
Controller|Manette
Slå, tal og brug|Frapper, parler et utiliser
Skift opgave|Changer de quête
Vælg|Choisir
Skift side|Changer de page
Forbundet:|Connectée :
Ikke forbundet. Tænd den, og tryk på en af dens knapper.|Non connectée. Allume-la et appuie sur un de ses boutons.
Tryk på en knap|Appuie sur un bouton
Venstre pind går, og højre pind sigter.|Le stick gauche sert à marcher et le droit à viser.
Vælg en handling, og tryk på den knap, du vil bruge.|Choisis une action, puis appuie sur le bouton voulu.
Byt A med B og X med Y|Échanger A et B, X et Y
Brug den, hvis knapperne gør det omvendte af det, der står.|À utiliser si les boutons font l'inverse de ce qui est écrit.
Byt om på pindene|Inverser les sticks
Vibration i controlleren|Vibrations de la manette
Knapsymboler|Symboles des boutons
Venstre pind|Stick gauche
Højre pind|Stick droit
Gå og løb|Marcher et courir
Peg, hvor du vil slå. Hold en evne nede imens for at sigte|Pointe là où tu veux frapper. Maintiens une compétence en même temps pour viser
Gå med venstre pind|Marche avec le stick gauche
Hold en evneknap nede, og peg med højre pind. Evnen kommer, når du slipper|Maintiens un bouton de compétence et pointe avec le stick droit. La compétence part quand tu relâches
Slå med den her, lige før fjenden rammer. Så vakler den|Utilise-le juste avant que l'ennemi frappe. Il chancelle alors
Du er steget et niveau. Åbn dine evner, og vælg en|Tu as gagné un niveau. Ouvre tes compétences et choisis-en une
En af dine evner kan nu virke på to måder. Åbn dine evner, og vælg|Une de tes compétences peut maintenant agir de deux façons. Ouvre tes compétences et choisis
Åbn dine evner. Der er et valg, der venter på dig|Ouvre tes compétences. Un choix t'attend
Her er du i sikkerhed. Tal med folk, og tag vejstenen ned igen|Tu es en sécurité ici. Parle aux gens, puis redescends par la Pierre de voyage
Hvert syvende slag kaster et anker ned over den, du rammer.|Un coup sur sept fait tomber une ancre sur l'ennemi que tu frappes.
Kommer du under halvt liv, lukker en skal sig om dig i tre sekunder. Den er klar igen efter tyve.|Quand tu passes sous la moitié de ta vie, une carapace se referme sur toi pendant trois secondes. Elle est prête à nouveau au bout de vingt.
Har du stået eller gået stille et øjeblik, rammer dit næste slag en ekstra gang, og fjenden svimler.|Après un moment immobile ou à pas feutrés, ton prochain coup frappe une fois de plus et étourdit l'ennemi.
Hver fjerde fjende, du fælder, slår en klokke. Klangen rammer alle i nærheden og gør dem svimle.|Un ennemi tué sur quatre fait sonner une cloche. Le son frappe tous ceux qui sont proches et les étourdit.
Hver tredje fjende, du fælder, efterlader et frø. Det springer ud, når den næste kommer for tæt på.|Un ennemi tué sur trois laisse une graine. Elle éclate quand le suivant s'approche trop.
Når du ruller, bliver der et falsk lys tilbage. Det trækker fjenderne til sig, og så brister det.|Quand tu roules, tu laisses une fausse lumière. Elle attire les ennemis, puis elle éclate.
Hver fjerde evne sender en bølge ud til alle sider og giver dig noget af din mana igen.|Une compétence sur quatre envoie une vague de tous côtés et te rend un peu de mana.
Lodsens kniv|Le Couteau de la Pilote
Ankeret, der aldrig kom op|L'Ancre qui ne remonta jamais
Pejlestaven|Le Bâton de sonde
Kølens krumning|La Courbe de la quille
Den sidste kurs|Le Dernier Cap
Den, der fandt havn|Celui qui trouva un port
Sugesnablen|La Trompe assoiffée
Den udhulede skal|La Carapace évidée
Det falske fyr|Le Faux Phare
Hætten fra havets bund|La Capuche du fond des mers
Klokkens tunge|La Langue de la cloche
Listesko|Les Pas feutrés
Gartnerens fingre|Les Doigts de la jardinière
Kappen, der holder vejret|La Cape qui retient son souffle
Den sidste udkig|La Dernière Vigie
Han råbte, at der var land. Så blev der for meget af det.|Il a crié qu'il y avait une terre. Puis il y en a eu trop.
Fyrpigen|La Fille du phare
Hun holdt lyset tændt hver nat. Hun sagde aldrig til nogen, at det stod det forkerte sted.|Elle gardait la lumière allumée chaque nuit. Elle n'a jamais dit à personne qu'elle était au mauvais endroit.
Ankerkongen|Le Roi des Ancres
Hvert skib, der sank, gav den et anker mere at bære.|Chaque navire qui sombrait lui donnait une ancre de plus à porter.
Den våde brudgom|Le Marié trempé
Han sejlede hjem til sit bryllup. Nogen venter på ham i mosen.|Il rentrait par la mer pour son mariage. Quelqu'un l'attend dans le marais.
Den, der vandede for meget|Celui qui arrosait trop
Den får besked på at stoppe, når marken siger til. Marken siger aldrig til.|Il doit s'arrêter quand le champ le dira. Le champ ne dit jamais rien.
Drømmen uden ejer|Le Rêve sans maître
Den leder efter den, der drømte den. De skiltes på et godt sted.|Il cherche celui qui l'a rêvé. Ils se sont quittés à un bon moment.
Den hvide sværm|L'Essaim blanc
De fandt et lys, der ikke brændte dem. Nu passer de på det.|Ils ont trouvé une lumière qui ne les brûlait pas. Maintenant, ils la gardent.
Den øverste rå|La Plus Haute Vergue
Der er lys langs vejen på Vragkysten. Nogen har bygget huse af skibene.|Il y a des lumières le long de la route sur la Côte des Épaves. Quelqu'un a bâti des maisons avec les navires.
Vi spurgte, om der var land forude. Det var der. Jeg har gravet min løn ned ved ankeret.|Nous avons demandé s'il y avait une terre devant. Il y en avait une. J'ai enterré ma paie près de l'ancre.
Til den, der finder den her: Havet venter ikke på mig. Tag det, der ligger ved ankeret.|À qui trouvera ceci : la mer ne m'attendra pas. Prends ce qui se trouve près de l'ancre.
Kaptajnen siger, at klokken kalder os hjem. Jeg graver min ring ned ved ankeret, til jeg er sikker.|Le capitaine dit que la cloche nous appelle chez nous. J'enterre ma bague près de l'ancre jusqu'à en avoir le cœur net.
Kære mor. Jeg kan gå hele vejen hjem nu. Jeg skal bare hente det, jeg gemte ved ankeret.|Chère mère. Je peux rentrer à pied maintenant. Il me reste à prendre ce que j'ai caché près de l'ancre.
Lydløst|Sans un bruit
Skallen lukker sig|La carapace se referme
Ankeret står på dit lille kort|L'ancre est sur ta petite carte
Kisten er groet til|Le coffre est couvert d'algues
Den åbner sig, når vandet kommer|Il s'ouvrira quand l'eau viendra
Havet har åbnet kisten|La mer a ouvert le coffre
Den bliver ved med at være åben|Il restera ouvert
Det lå her endnu|C'était encore là
Ingen har hentet det|Personne n'est venu le reprendre
Klokkerne sover|Les cloches dorment
Gå helt stille hen til kisten. Så giver den mere|Va jusqu'au coffre sans un bruit. Il donnera plus
Lysfrø|Graines de lumière
De flyver fra larm. Saml alle fem|Elles fuient le bruit. Ramasse les cinq
Alle fem lysfrø|Les cinq graines de lumière
De slår rod i din hånd, og så er de væk|Elles prennent racine dans ta main, puis disparaissent
Klokkerne sover endnu|Les cloches dorment encore
Lodsens lampeglas|Le verre de lampe de la Pilote
Nektarkolben|La fiole de nectar
Alkymist|Alchimiste
Kaster flasker, der reagerer med hinanden på jorden: ild tænder olie, og gift springer i luften. Hver tredje flaske er ild.|Lance des fioles qui réagissent entre elles au sol : le feu enflamme l'huile, et le poison explose. Une fiole sur trois est du feu.
Ildkolbe|Fiole de feu
En kolbe med ild. Den tænder olie og sprænger giftskyer.|Une fiole de feu. Elle enflamme l'huile et fait exploser les nuages de poison.
Tre kolber|Trois fioles
Du kaster tre kolber i en vifte.|Tu lances trois fioles en éventail.
Vedvarende ild|Feu persistant
Ilden bliver liggende og brænder i fire sekunder.|Le feu reste au sol et brûle pendant quatre secondes.
Tre kolber i en vifte, og ilden bliver liggende efter dem alle.|Trois fioles en éventail, et chacune laisse du feu derrière elle.
Giftsky|Nuage de poison
En sky af gift, der bliver hængende. Rammer du den med ild, springer den. Rammer du den med frost, bliver den til krystaller.|Un nuage de poison qui reste en place. Touche-le avec du feu, il explose. Touche-le avec du givre, il se change en cristaux.
Krybende tåge|Brume rampante
Skyen er større og kryber selv efter fjenderne.|Le nuage est plus grand et rampe tout seul vers les ennemis.
Hosteanfald|Quinte de toux
Fjender i skyen hoster og må stå stille igen og igen.|Les ennemis dans le nuage toussent et doivent s'arrêter encore et encore.
Den store sky kryber efter fjenderne, og de hoster i den.|Le grand nuage rampe vers les ennemis, et ils y toussent.
Frostkolbe|Fiole de givre
En kolbe med frost. Den gør fjenderne stive af kulde et øjeblik og derefter langsomme.|Une fiole de givre. Elle fige les ennemis un instant, puis les ralentit.
Glasskår|Éclats de verre
Kolben splintres, og ti skår flyver ud til alle sider.|La fiole se brise, et dix éclats volent dans toutes les directions.
Rimtæppe|Tapis de givre
Jorden bliver liggende frossen i fem sekunder.|Le sol reste gelé pendant cinq secondes.
Skårene flyver ud til alle sider, og jorden bliver liggende frossen.|Les éclats volent dans toutes les directions, et le sol reste gelé.
Oliekolbe|Fiole d'huile
En pøl af olie, som fjenderne går langsomt i. Tænd den med ild.|Une flaque d'huile qui ralentit les ennemis. Enflamme-la avec du feu.
Den store dunk|Le grand bidon
Pølen er meget større og ligger længere.|La flaque est bien plus grande et dure plus longtemps.
Klæbrig olie|Huile collante
Fjenderne hænger fast i olien, og den brænder hårdere.|Les ennemis restent collés dans l'huile, et elle brûle plus fort.
En stor pøl, som fjenderne hænger fast i.|Une grande flaque où les ennemis restent collés.
Stærkere bryg|Décoction plus forte
+7 % skade og +2 % brændende skade pr. rang.|+7 % de dégâts et +2 % de dégâts de brûlure par rang.
Fyrværkeri|Feu d'artifice
En kasse med raketter. De finder selv fjenderne og tænder alt, de rammer.|Une caisse de fusées. Elles trouvent les ennemis toutes seules et enflamment tout ce qu'elles touchent.
Kanonslag|Gros pétard
Til sidst springer hele kassen.|À la fin, toute la caisse explose.
Lang lunte|Longue mèche
Der er seks raketter mere i kassen.|Il y a six fusées de plus dans la caisse.
Seks raketter mere, og til sidst springer hele kassen.|Six fusées de plus, et à la fin toute la caisse explose.
Syrebad|Bain d'acide
Syre, der æder rustningen. De, der bliver ramt, tager 18 % mere skade i fem sekunder.|De l'acide qui ronge l'armure. Ceux qu'il touche subissent 18 % de dégâts en plus pendant cinq secondes.
Kongevand|Eau régale
De tager 30 % mere skade i stedet.|Ils subissent plutôt 30 % de dégâts en plus.
Syreregn|Pluie acide
Det regner med syre på stedet tre gange.|Il pleut de l'acide sur place trois fois.
Kongevand regner ned tre gange.|De l'eau régale s'abat trois fois.
Koncentrat|Concentré
+4 % skade og +1,5 % kritisk chance pr. rang.|+4 % de dégâts et +1,5 % de chances de critique par rang.
De, der bliver ramt, er forgiftet i seks sekunder. Dør en af dem, springer smitten til tre andre.|Ceux qu'elle touche sont empoisonnés pendant six secondes. Si l'un d'eux meurt, la contagion saute sur trois autres.
Epidemi|Épidémie
Smitten springer også, mens de lever.|La contagion saute aussi tant qu'ils sont en vie.
Bristefærdig|Prêt à éclater
De smittede brister, når de dør, og rammer alle omkring sig.|Les contaminés éclatent en mourant et touchent tous ceux qui les entourent.
Smitten springer, mens de lever, og de brister, når de dør.|La contagion saute tant qu'ils sont en vie, et ils éclatent en mourant.
Øvede fingre|Doigts exercés
+3 % angrebsfart og 1,5 % kortere ventetid pr. rang.|+3 % de vitesse d'attaque et 1,5 % de temps de recharge en moins par rang.
Hærdet mave|Estomac endurci
+5 % liv og +4 rustning pr. rang.|+5 % de vie et +4 d'armure par rang.
Styrkebryg|Breuvage de force
Du tømmer flasken i én slurk og kaster den efter den nærmeste. I otte sekunder gør du 22 % mere skade og løber hurtigere.|Tu vides la fiole d'un trait et la lances sur l'ennemi le plus proche. Pendant huit secondes, tu infliges 22 % de dégâts en plus et cours plus vite.
Bjørneblod|Sang d'ours
Du tager også 25 % mindre skade, så længe brygget virker.|Tu subis aussi 25 % de dégâts en moins tant que le breuvage agit.
Kviksølv|Vif-argent
Du kaster også hurtigere, og dine evner er hurtigere klar.|Tu lances aussi plus vite, et tes compétences sont prêtes plus tôt.
Du tager mindre skade, kaster hurtigere, og dine evner er hurtigere klar.|Tu subis moins de dégâts, lances plus vite, et tes compétences sont prêtes plus tôt.
Krudttønde|Baril de poudre
En tønde krudt med tændt lunte. Rammer du den med ild, før den selv springer, slår den endnu hårdere.|Un baril de poudre à la mèche allumée. Touche-le avec du feu avant qu'il ne saute tout seul, et il frappe encore plus fort.
Pestkolbe|Fiole de peste
En tung, grøn tåge, der jager fjenderne og smitter alle, den rører.|Une lourde brume verte qui traque les ennemis et contamine tous ceux qu'elle touche.
Pyroman|Pyromane
Læg olie og gift ud, og sæt ild til det hele. Dine reaktioner når længere ud.|Répands de l'huile et du poison, puis mets le feu au tout. Tes réactions portent plus loin.
Tønder, flammer og store brag|Barils, flammes et grosses explosions
Kort lunte|Mèche courte
Du gør 12 % mere skade mod det, der brænder, og dine tre reaktioner er 25 % større.|Tu infliges 12 % de dégâts en plus à ce qui brûle, et tes trois réactions sont 25 % plus grandes.
Hele hylden|Toute l'étagère
I otte sekunder kaster du alt på hylden. Kolber med ild regner ned over fjenderne, og til sidst kommer det store brag.|Pendant huit secondes, tu lances tout ce qu'il y a sur l'étagère. Les fioles de feu pleuvent sur les ennemis, et à la fin vient la grande explosion.
Skade mod brændende fjender|Dégâts aux ennemis en feu
Giftmester|Maître des poisons
Smit den første, og lad resten klare sig selv. Forgiftede fjender er svage.|Contamine le premier, et le reste se fera tout seul. Les ennemis empoisonnés sont faibles.
Gift, der breder sig af sig selv|Un poison qui se répand tout seul
Langsom gift|Poison lent
Forgiftede fjender tager 10 % mere skade og slår 12 % svagere.|Les ennemis empoisonnés subissent 10 % de dégâts en plus et frappent 12 % moins fort.
Den grønne time|L'heure verte
Tågen følger dig i otte sekunder. Alle, der kommer nær, bliver forgiftet, og til sidst bliver tågen til krystal og springer.|La brume te suit pendant huit secondes. Tous ceux qui s'approchent sont empoisonnés, et à la fin la brume se change en cristal et vole en éclats.
Skade mod forgiftede fjender|Dégâts aux ennemis empoisonnés
Røgbombe|Bombe fumigène
Knus en røgbombe for dine fødder lige før et slag. Fjenderne kan ikke se dig i røgen, og du løber hurtigere. Skud flyver tilbage.|Brise une bombe fumigène à tes pieds juste avant un coup. Les ennemis ne te voient pas dans la fumée, et tu cours plus vite. Les tirs sont renvoyés.
Den store blanding|Le grand mélange
Alt, hvad du har i tasken, på én gang. Først frost, så gift, og til sidst ild.|Tout ce que tu as dans ton sac, d'un seul coup. D'abord le givre, puis le poison, et enfin le feu.
Skrabet kolbe|Fiole rayée
Blyglas|Verre au plomb
Den sorte retort|La cornue noire
Flasken uden bund|La fiole sans fond
Et øjeblik efter falder der en ildkolbe mere det samme sted.|Un instant plus tard, une fiole de feu de plus tombe au même endroit.
Det plettede forklæde|Le tablier taché
Når en giftsky reagerer, bliver der en mindre sky tilbage.|Quand un nuage de poison réagit, il laisse un nuage plus petit derrière lui.
Støvler med svedne såler|Bottes aux semelles roussies
Når du ruller, taber du en pøl olie bag dig.|Quand tu roules, tu laisses une flaque d'huile derrière toi.
Den sidste patients navneskilt|La plaque du dernier patient
Smitten springer til dobbelt så mange.|La contagion saute sur deux fois plus d'ennemis.
Flammehav!|Mer de flammes !
Brag!|Boum !
Krystal!|Cristal !
Træd et skridt tilbage. Nej, to.|Recule d'un pas. Non, de deux.
Hver eneste plante her står i mine bøger. Som gift.|Chaque plante d'ici est dans mes livres. Comme poison.
Den svarede også mig. Den er meget præcis. Det er det værste ved den.|À moi aussi, elle a répondu. Elle est très précise. C'est ce qu'elle a de pire.
Test: Alkymisten|Test : l'Alchimiste
Den anden helt til del 2. Figuren er lånt, til den rigtige bliver lavet. Prøv at kaste ild på olie og på gift, og frost på gift. Du spiller med en testhelt, og intet bliver gemt.|Le deuxième héros de la partie 2. Le personnage est emprunté en attendant le vrai. Essaie de lancer du feu sur l'huile et sur le poison, et du givre sur le poison. Tu joues avec un héros de test, et rien n'est enregistré.
Skibet letter snart|Le navire va bientôt se soulever
Gå ind under det, når vandet er kommet|Passe dessous quand l'eau est arrivée
Sandet er tørt|Le sable est sec
Muslingerne har lukket sig. Vandet kommer igen|Les moules se sont refermées. L'eau reviendra
Vandet er på vej|L'eau arrive
Bliv på bredden, til det er gået igen|Reste sur la rive jusqu'à ce qu'elle reparte
Muslingerne er åbne|Les moules sont ouvertes
Skynd dig, før sandet er tørt|Dépêche-toi, avant que le sable soit sec
Fra Haabet|De l'Espoir
Hun sover|Elle dort
Hun hører dig|Elle t'entend
Stå stille, til hun går videre|Ne bouge plus jusqu'à ce qu'elle reparte
En spire|Une pousse
Stå helt stille ved den, til den tør komme op|Reste immobile à côté d'elle jusqu'à ce qu'elle ose sortir
Mand fra Haabet|Homme de l'Espoir
Ragna|Ragna
Ingeborg|Ingeborg
Kan du høre dem knage? De ligger ikke godt.|Tu les entends craquer ? Ils sont mal couchés.
Et skib skal have vand under sig. Ellers glemmer det, hvad det er.|Un navire doit avoir de l'eau sous lui. Sinon, il oublie ce qu'il est.
Jeg har mønterne i lommen. De er stadig våde. Det bliver de nok ved med.|J'ai les pièces dans ma poche. Elles sont encore mouillées. Je crois qu'elles le resteront.
Så du, hvor let det løftede sig? Femogtyve ton eg. Jeg byggede det godt.|Tu as vu comme il s'est soulevé facilement ? Vingt-cinq tonnes de chêne. Je l'ai bien construit.
Jeg tegner et nyt skib. Det skal have et bord, man kan spise ved, og ingen mønt.|Je dessine un nouveau navire. Il aura une table où l'on peut manger, et pas de pièce.
Mønten under kølen|La Pièce sous la quille
Jeg byggede de to skibe, der spærrer genvejene. Under kølen på hvert af dem slog jeg en sølvmønt fast, så de altid ville komme hjem.|C'est moi qui ai construit les deux navires qui barrent les raccourcis. Sous chaque quille, j'ai fixé une pièce d'argent, pour qu'ils rentrent toujours au port.
De kom hertil i stedet, og jeg tror, det er mønterne, der holder på dem.|Ils sont venus ici à la place, et je crois que ce sont les pièces qui les retiennent.
Hver gang havet kommer, letter de et øjeblik. Så kan man nå ind under. Jeg er for gammel til at løbe. Er du?|Chaque fois que la mer arrive, ils se soulèvent un instant. On peut alors passer dessous. Je suis trop vieille pour courir. Et toi ?
Vent på de tre slag og det ene. Når skibet letter, løber du. Når det synker igen, skal du være ude.|Attends les trois coups, puis le dernier. Quand le navire se soulève, cours. Quand il redescend, tu dois être dehors.
Klogt. Jeg ville heller ikke kravle ind under noget, jeg selv har bygget.|C'est sage. Moi non plus, je ne ramperais pas sous quelque chose que j'ai construit.
Lyt efter klokken. Skibet letter, når vandet kommer, og ikke et øjeblik før.|Écoute la cloche. Le navire se soulève quand l'eau arrive, et pas un instant plus tôt.
To mønter. Den ene har min fars tandmærker, for han stolede aldrig på sølv. Tag den her. Den sad på roret af det første skib, jeg byggede. Det kom altid hjem.|Deux pièces. L'une porte les marques de dents de mon père, car il ne s'est jamais fié à l'argent. Prends ceci. C'était sur le gouvernail du premier navire que j'ai construit. Il est toujours rentré au port.
En sølvmønt|Une pièce d'argent
Hent sølvmønterne under de to skibe, mens havet løfter dem|Récupère les pièces d'argent sous les deux navires pendant que la mer les soulève
Mønten sidder løst. Den falder ned i din hånd, som om den har ventet.|La pièce tient à peine. Elle tombe dans ta main comme si elle t'attendait.
Den anden mønt er varm. Over dig knager hele skibet, og så lyder det næsten som en sang.|La deuxième pièce est chaude. Au-dessus de toi, tout le navire craque, puis cela ressemble presque à une chanson.
Nikolaj|Nikolaj
Stå stille et øjeblik. Nej, gå bare. Den var alligevel tom.|Ne bouge pas un instant. Non, vas-y. De toute façon, elle était vide.
Muslingerne åbner sig, når havet lige er gået. Så lukker de igen og siger ikke mere den dag.|Les moules s'ouvrent quand la mer vient de partir. Puis elles se referment et ne disent plus rien de la journée.
Hun græd. Så spurgte hun, hvorfor jeg lugtede af krabbe.|Elle a pleuré. Puis elle a demandé pourquoi je sentais le crabe.
Hun har den på, når hun fodrer hønsene. Jeg har aldrig set noget så fint.|Elle le porte quand elle nourrit les poules. Je n'ai jamais rien vu d'aussi beau.
Fjorten år for sent|Quatorze ans de retard
Da jeg friede, lovede jeg min kone en perlekæde. Det er fjorten år siden. Hun siger, at hun har glemt det. Det siger hun, hver gang vi ser en perlekæde.|Quand j'ai demandé ma femme en mariage, je lui ai promis un collier de perles. C'était il y a quatorze ans. Elle dit qu'elle l'a oublié. Elle le dit chaque fois que nous voyons un collier de perles.
Der ligger perler i renderne, lige når havet har trukket sig tilbage. Muslingerne står åbne, til sandet er tørt.|Il y a des perles dans les chenaux, juste quand la mer s'est retirée. Les moules restent ouvertes jusqu'à ce que le sable soit sec.
Mit knæ kan ikke løbe om kap med et hav. Kan dine?|Mes genoux ne peuvent pas faire la course avec la mer. Et les tiens ?
Stil dig på bredden, og vent på vandet. Når det er gået, har du et kvart minut.|Mets-toi sur la rive et attends l'eau. Quand elle est partie, tu as un quart de minute.
Fjorten år er heller ikke så meget. Det siger hun også selv.|Quatorze ans, ce n'est pas si long non plus. Elle le dit elle-même.
Var du i renden, før sandet tørrede? Det er hele hemmeligheden.|Tu étais dans le chenal avant que le sable sèche ? C'est tout le secret.
Fem! Så er der også til låsen. Hun kommer til at sige, at det ikke var nødvendigt. Og så kommer hun til at tage den på. Den her er fra mig. Den lå i en musling, der var alt for stor.|Cinq ! Il y en a donc aussi une pour le fermoir. Elle va dire que ce n'était pas nécessaire. Et puis elle va le mettre. Ceci vient de moi. C'était dans une moule beaucoup trop grosse.
En åben musling|Une moule ouverte
Saml perler i renderne, lige når havet er gået|Ramasse des perles dans les chenaux, juste après le départ de la mer
En musling så stor som en hånd. Perlen er lun, som om nogen lige har sluppet den.|Une moule grande comme une main. La perle est tiède, comme si quelqu'un venait de la lâcher.
Karen|Karen
Spørg mig ikke om noget. Jeg har fået nok af svar.|Ne me demande rien. J'ai eu mon compte de réponses.
Man kan få lov at spørge om alt herude. Det er derfor, man skal lade være.|Ici, on peut tout demander. C'est bien pour ça qu'il ne faut pas le faire.
Tre køer og en båd. Han har også skrevet, hvem der skylder ham penge. Det er kun mig.|Trois vaches et un bateau. Il a aussi noté qui lui doit de l'argent. Il n'y a que moi.
Jeg spurgte aldrig, hvad der lå i kisten. Det var det eneste spørgsmål, jeg manglede.|Je n'ai jamais demandé ce qu'il y avait dans le coffre. C'était la seule question qui me manquait.
Tre svar og tre kister|Trois réponses et trois coffres
Jeg spurgte stemmen ude ved klokken, om min far havde efterladt mig noget. "Ja," sagde den.|J'ai demandé à la voix, là-bas près de la cloche, si mon père m'avait laissé quelque chose. « Oui », a-t-elle dit.
Det ligger i en kiste, og der er tre. Jeg spurgte, om der er et anker ved den rigtige. "Ja." Om der brænder en lygte ved den. "Nej." Om der er noget farligt i de andre. "Ikke for mig."|C'est dans un coffre, et il y en a trois. J'ai demandé s'il y a une ancre près du bon. « Oui. » Si une lanterne brûle à côté. « Non. » S'il y a quelque chose de dangereux dans les autres. « Pas pour moi. »
Så gik jeg. Vil du se efter?|Alors je suis partie. Tu veux bien aller voir ?
Et anker og ingen lygte. Den lyver aldrig. Det er det, der er så trættende ved den.|Une ancre et pas de lanterne. Elle ne ment jamais. C'est bien ce qu'elle a de fatigant.
Så lader vi den stå. Far har også ventet længe på mig.|Alors on le laisse où il est. Mon père aussi m'a attendue longtemps.
Et anker ved kisten, og ingen lygte. Husk, at den mente begge dele.|Une ancre près du coffre, et pas de lanterne. Souviens-toi qu'elle pensait les deux.
En gældsbog! Han skyldte for tre køer og en båd. Den sagde, at han havde efterladt mig noget. Det passer jo! Men se, der var pakket noget ind i hans tørklæde. Tag det. Jeg beholder tørklædet.|Un livre de dettes ! Il devait trois vaches et un bateau. Elle a dit qu'il m'avait laissé quelque chose. Eh bien, c'est vrai ! Mais regarde, il y avait quelque chose d'enveloppé dans son foulard. Prends-le. Je garde le foulard.
En gammel kiste|Un vieux coffre
Find den rigtige af de tre kister ud fra svarene|Trouve le bon coffre parmi les trois grâce aux réponses
Et anker, og ingen lygte. Kisten er ikke låst. Indeni ligger en tyk bog og et tørklæde.|Une ancre, et pas de lanterne. Le coffre n'est pas fermé à clé. Dedans, il y a un gros livre et un foulard.
Både et anker og en lygte. Kisten er tom, men noget har ligget og ventet ved den.|Une ancre, mais aussi une lanterne. Le coffre est vide, mais quelque chose attendait, tapi à côté.
Her er kun lygten. Den er tændt af nogen, der gerne vil have besøg.|Ici, il n'y a que la lanterne. Elle a été allumée par quelqu'un qui aimerait avoir de la visite.
Magda|Magda
Kom ind i lyset. Så kan jeg se, om du trækker vejret.|Viens dans la lumière. Que je voie si tu respires.
Min far passede fyret. Nu er han gået ned til markerne for at sove, siger mor. Han kan sove fra alt.|Mon père gardait le phare. Maintenant, il est descendu dormir dans les champs, dit maman. Rien ne le réveille.
Jeg tænder lygten hver aften. I går kom der én til. Han takkede og gik videre.|J'allume la lanterne chaque soir. Hier, il en est venu un de plus. Il a dit merci et il est reparti.
Der er ingen, der går i ring dernede mere. Jeg har set på sporene.|Plus personne ne tourne en rond là-bas. J'ai regardé les traces.
De tre fra Haabet|Les Trois de l'Espoir
Tre mænd fra Haabet går rundt i ring derude. De leder efter land, og hver gang de ser et lys, følger de det. Det har altid været det forkerte.|Trois hommes de l'Espoir tournent en rond là-bas. Ils cherchent la terre, et chaque fois qu'ils voient une lumière, ils la suivent. C'était toujours la mauvaise.
Tag min lygte. De går efter den, hvis du går, så de kan følge med. Før dem op til græsset.|Prends ma lanterne. Ils la suivront si tu marches à leur allure. Mène-les jusqu'à l'herbe.
Husk vandet. De er druknet én gang.|Attention à l'eau. Ils se sont déjà noyés une fois.
Hold den højt. Og vend dig om en gang imellem. Det gør man, når man har nogen med.|Tiens-la bien haut. Et retourne-toi de temps en temps. C'est ce qu'on fait quand on n'est pas seul.
Så går jeg selv, når benene vil. Det har jeg sagt i en uge.|Alors j'irai moi-même quand mes jambes voudront. Je dis ça depuis une semaine.
Står de stille, kan de ikke se lygten. Gå tilbage, så kommer de.|S'ils s'arrêtent, c'est qu'ils ne voient plus la lanterne. Reviens en arrière, et ils viendront.
Jeg så lyset hele vejen herfra. Tre mand bag det, og så ingen. Nu ved de, hvordan det er at komme hjem. Giv mig dit våben, så sliber jeg det. Det har jeg lært af at pudse glas.|J'ai vu la lumière d'ici, tout le long du chemin. Trois hommes derrière, et puis plus personne. Maintenant, ils savent ce que c'est que de rentrer. Donne-moi ton arme, je vais l'aiguiser. Je l'ai appris en polissant le verre.
Før de tre druknede op til græsset med lygten|Mène les trois noyés jusqu'à l'herbe avec la lanterne
Et lys. Et rigtigt lys.|Une lumière. Une vraie lumière.
Først er der sand, og så er der græs. Det sagde min mor altid.|D'abord il y a le sable, et puis il y a l'herbe. Ma mère le disait toujours.
Hvor er lyset?|Où est la lumière ?
Den første tager støvlerne af. Så de to andre. De går ud i græsset, og ingen af dem vender sig om.|Le premier enlève ses bottes. Puis les deux autres. Ils s'en vont dans l'herbe, et aucun d'eux ne se retourne.
Knud|Knud
Tal sagte. Hun sover. Hun går også, men hun sover.|Parle tout bas. Elle dort. Elle marche aussi, mais elle dort.
Min kone går i søvne. Jeg satte klokker på døren. Hun tog dem af og lagde dem pænt på bordet.|Ma femme est somnambule. J'ai mis des clochettes à la porte. Elle les a enlevées et les a posées bien proprement sur la table.
Der står en margerit i en kop på bordet. Vi taler ikke om den. Vi vander den bare.|Il y a une marguerite dans une tasse sur la table. On n'en parle pas. On l'arrose, c'est tout.
Hun sover hele natten nu. Det er mig, der ligger vågen og hører på det.|Elle dort toute la nuit maintenant. C'est moi qui reste éveillé à l'écouter.
Hvor Ragna går hen|Où va Ragna
Hver aften står min kone op med lukkede øjne og går ud i kornet. Hun kommer hjem med jord under neglene og husker ingenting.|Chaque soir, ma femme se lève les yeux fermés et s'en va dans le blé. Elle rentre avec de la terre sous les ongles et ne se souvient de rien.
Jeg har prøvet at følge efter. Så træder jeg på en gren, og hun vågner og bliver så ked af det.|J'ai essayé de la suivre. Je marche sur une branche, elle se réveille, et elle est si triste.
Du går mere stille end mig. Se, hvor hun går hen. Men væk hende ikke.|Tu marches plus doucement que moi. Va voir où elle va. Mais ne la réveille pas.
Hun går lige om lidt. Hold afstand, og løb ikke. Hun hører alt.|Elle va bientôt partir. Garde tes distances et ne cours pas. Elle entend tout.
Det er i orden. Hun plejer jo at komme hjem.|Ce n'est pas grave. D'habitude, elle finit par rentrer.
Er hun standset? Så stå helt stille, til hun går videre.|Elle s'est arrêtée ? Alors ne bouge plus du tout jusqu'à ce qu'elle reparte.
Følg efter Ragna uden at vække hende|Suis Ragna sans la réveiller
Hvem der?|Qui est là ?
Ragna sætter sig på knæ. Midt i alt det visne korn står der en lille hvid margerit. Hun vander den af sine hænder og smiler med lukkede øjne.|Ragna s'agenouille. Au milieu de tout ce blé fané pousse une petite marguerite blanche. Elle l'arrose de ses mains et sourit, les yeux fermés.
Fortæl Knud, hvad du så|Raconte à Knud ce que tu as vu
Du så det. Hvad laver hun derinde om natten?|Tu as vu. Que fait-elle là-dedans, la nuit ?
Hun passer en margerit|Elle s'occupe d'une marguerite
En margerit? Dem havde hun i håret, da vi blev gift. Hun sagde engang, at hun savnede noget hernede, der bare var en blomst. Så fandt hun den altså selv. Tag det her. Det var hendes fars, og han ville have kunnet lide dig.|Une marguerite ? Elle en avait dans les cheveux à notre mariage. Elle a dit un jour qu'il lui manquait ici quelque chose qui soit juste une fleur. Elle l'a donc trouvée elle-même. Prends ceci. C'était à son père, et tu lui aurais plu.
Det skal hun selv fortælle dig|C'est à elle de te le raconter
Så er det ikke noget slemt. Det kan jeg se på dig. Jeg spurgte hende ved morgenmaden, hvad hun drømte. Hun blev helt rød, og så tog hun mig i hånden og viste mig det. En margerit! Tag det her. Du kan holde på noget.|Alors ce n'est rien de grave. Je le vois sur ton visage. Au petit déjeuner, je lui ai demandé à quoi elle avait rêvé. Elle est devenue toute rouge, puis elle m'a pris par la main et me l'a montrée. Une marguerite ! Prends ceci. Tu sais garder un secret.
Valborg|Valborg
Kan du nynne? Nej, lad være. Ikke her.|Tu sais fredonner ? Non, ne le fais pas. Pas ici.
Jeg har sunget syv børn i søvn. Den ottende var min mand.|J'ai endormi sept enfants en chantant. Le huitième, c'était mon mari.
De sover nu. Også den lille, der altid skulle have et vers til.|Ils dorment, maintenant. Même le petit qui voulait toujours un couplet de plus.
Jeg nynner den stadig. Så falder jeg i søvn midt i andet vers. Den virker altså.|Je la fredonne encore. Je m'endors au milieu du deuxième couplet. C'est donc qu'elle marche.
Vuggevisen|La Berceuse
De fire fugleskræmsler derovre kan min vuggevise. Jeg sang den en aften, og de tog den. Nu ligger den i dem, og jeg kan ikke huske den mere.|Les quatre épouvantails là-bas connaissent ma berceuse. Je l'ai chantée un soir, et ils l'ont prise. Maintenant elle est en eux, et je ne m'en souviens plus.
Hvis nogen spiller den for dem, falder hele den ende af marken til ro. De viser selv, hvordan den går.|Si quelqu'un la leur joue, tout ce bout du champ s'apaisera. Ils montrent eux-mêmes comment elle va.
Tre vers, og hvert vers er lidt længere end det før. Sådan er det med vuggeviser. Ellers når børnene ikke at sove.|Trois couplets, chacun un peu plus long que le précédent. C'est comme ça, les berceuses. Sinon, les enfants n'ont pas le temps de s'endormir.
Se, hvem af dem der lyser, og husk rækken. Gå så hen til dem i samme orden.|Regarde lequel s'allume, et retiens l'ordre. Puis va les voir dans le même ordre.
Så bliver de vågne. Det er jeg også. Det skal nok gå.|Alors ils resteront éveillés. Moi aussi. On s'en sortira.
Kommer du i tvivl, så vent lidt. De spiller den gerne forfra.|Si tu hésites, attends un peu. Ils la rejouent volontiers.
Der var den! Jeg kunne høre den helt herfra, og jeg nåede at lukke øjnene i tredje vers. Tag de her. Jeg syede dem til min mand, og han brugte dem aldrig. Han sagde, at de var for fine.|La voilà ! Je l'ai entendue jusqu'ici, et j'ai même fermé les yeux au troisième couplet. Prends ça. Je l'avais cousu pour mon mari, et il ne s'en est jamais servi. Il disait que c'était trop beau.
Spil vuggevisen for de fire fugleskræmsler|Joue la berceuse aux quatre épouvantails
Se efter|Regarde
Din tur|À toi
Ikke den|Pas celui-là
Første vers|Premier couplet
Andet vers|Deuxième couplet
De lukker øjnene, én efter én. Den sidste når at spille en enkelt tone til.|Ils ferment les yeux, l'un après l'autre. Le dernier a le temps de jouer une note de plus.
Esther|Esther
Kan du larme? Virkelig larme?|Tu sais faire du bruit ? Vraiment du bruit ?
Alle hvisker hernede. Jeg er gift med en fyrpasser. Vi råber.|Tout le monde chuchote ici. Je suis mariée à un gardien de phare. Nous, on crie.
Nu klager han over suppen. Det har jeg savnet sådan!|Maintenant il se plaint de la soupe. Ah, comme ça m'a manqué !
Han siger, at Magdas lygte trænger til en ny væge. Den trænger til ham.|Il dit que la lanterne de Magda a besoin d'une nouvelle mèche. C'est de lui qu'elle a besoin.
Min mand Gunder har passet fyr i tredive år. Han kan sove gennem storm, torden og mig. Så lagde han sig i et bed hernede, og nu har jeg prøvet alt.|Mon mari Gunder a gardé des phares pendant trente ans. Il dort malgré les tempêtes, le tonnerre et moi. Puis il s'est couché dans un lit ici, et maintenant j'ai tout essayé.
Alle siger, at man skal fælde klokkeskræmslerne, før de slår det fjerde slag, for det vækker alting. Alting!|Tout le monde dit qu'il faut abattre les épouvantails à cloche avant leur quatrième coup, parce qu'il réveille tout. Tout !
Der står et klokkeskræmsel lige ved siden af ham. Larm for det. Og lad det så være i fred.|Il y a un épouvantail à cloche juste à côté de lui. Fais du bruit pour lui. Et ensuite, laisse-le tranquille.
Slå ikke på det. Løb rundt om det! Og vær klar, for han er ikke den eneste, der vågner.|Ne le frappe pas. Cours autour ! Et prépare-toi, car il n'est pas le seul à se réveiller.
Så råber jeg lidt videre. Jeg har hele natten.|Alors je vais crier encore un peu. J'ai toute la nuit.
Har du fældet det? Så kommer der et nyt. De skyder op som ukrudt.|Tu l'as abattu ? Un autre viendra. Ils poussent comme du chiendent.
Hvad sagde hun? Nej, sig det ikke, så græder jeg. Tag den her. Gunder har sovet på den i to år, så den er varm.|Qu'est-ce qu'elle a dit ? Non, ne le dis pas, sinon je pleure. Prends ça. Gunder a dormi dessus pendant deux ans, alors c'est chaud.
Lad klokkeskræmslet ved Gunder slå det fjerde slag|Laisse l'épouvantail à cloche près de Gunder sonner le quatrième coup
Klokkeskræmslet er faldet, og Gunder snorker videre. Der rejser sig allerede et nyt ved siden af ham.|L'épouvantail est tombé, et Gunder ronfle toujours. Un autre se dresse déjà à côté de lui.
Gunder sætter sig op. "Er det min vagt?" siger han. Så lytter han til klokken. "Den går for langsomt."|Gunder se redresse. « C'est mon quart ? » dit-il. Puis il écoute la cloche. « Elle retarde. »
Fortæl Magda, at hendes far er vågen|Dis à Magda que son père est réveillé
Er far vågen? Er du sikker? Du må ikke sige det, hvis du bare tror det.|Mon père est réveillé ? C'est bien vrai ? Ne le dis pas si tu le crois seulement.
Så står han for enden af trappen i morgen og siger, at jeg har pudset glasset forkert. Det har jeg glædet mig til i to år.|Alors demain, il sera au pied de l'escalier et dira que j'ai mal poli le verre. Il y a deux ans que j'attends ça avec impatience.
Han spurgte, om det var hans vagt|Il a demandé si c'était son quart
Solvej|Solvej
Vil du se mine planter? Man kan ikke se dem endnu.|Tu veux voir mes plantes ? On ne les voit pas encore.
Jeg kan godt være stille. Jeg har været det én gang.|Je sais me taire. Je l'ai fait une fois.
Der kom en gulerod! Den smagte af jord og gulerod.|Il est venu une carotte ! Elle avait un goût de terre et de carotte.
Den ene var ikke en gulerod. Den vinkede. Den har jeg sat i en potte for sig selv.|L'une d'elles n'était pas une carotte. Elle a fait coucou. Je l'ai mise dans un pot à elle toute seule.
Jeg har plantet tre til. Kommer du og står stille i morgen?|J'en ai planté trois autres. Tu viens rester immobile demain ?
Tre almindelige frø|Trois graines ordinaires
Jeg har plantet tre frø oppefra! Helt almindelige, uden lys i. Men de vil ikke op, når nogen larmer, og jeg larmer hele tiden. Mor siger, at jeg også larmer, når jeg sover.|J'ai planté trois graines d'en haut ! Tout à fait ordinaires, sans lumière dedans. Mais elles ne veulent pas sortir quand on fait du bruit, et moi, je fais du bruit tout le temps. Maman dit que j'en fais aussi quand je dors.
Kan du stå stille? Helt, helt stille? Du skal stå ved dem, til de tør.|Tu sais rester immobile ? Complètement, complètement immobile ? Tu dois rester près d'elles jusqu'à ce qu'elles osent.
Der står et klokkeskræmsel tæt på hver af dem. De må ikke vågne!|Il y a un épouvantail à cloche tout près de chacune. Il ne faut pas les réveiller !
Du må heller ikke klø dig på næsen. Det har jeg prøvet.|Il ne faut pas te gratter le nez non plus. J'ai essayé.
Så spørger jeg en sten. De er gode til det.|Alors je demanderai à une pierre. Elles sont douées pour ça.
Har du stået stille? Også med fødderne?|Tu n'as pas bougé ? Même pas les pieds ?
De kom op! Alle tre! Jeg så det, og jeg skreg kun lidt. Du må få den her. Jeg fandt den, da jeg gravede efter orme.|Elles sont sorties ! Toutes les trois ! Je l'ai vu, et j'ai crié juste un peu. Tu peux prendre ça. Je l'ai trouvé en cherchant des vers de terre.
Stå stille ved spirerne, til de kommer op|Reste immobile près des pousses jusqu'à ce qu'elles sortent
Den gemmer sig|Elle se cache
En grøn spids. Den ser sig om og bliver oppe.|Une pointe verte. Elle regarde autour d'elle et reste dehors.
Den næste skubber en sten til side, helt forsigtigt.|La suivante pousse un caillou de côté, tout doucement.
Den sidste kommer op og læner sig mod dit ben.|La dernière sort et s'appuie contre ta jambe.
Birk|Birk
Den dømte|Le Condamné
Rakker|Valet de potence
Den, der vogtede vejen|Celui qui gardait la route
Tågeenke|Veuve de brume
Ravneflok|Nuée de corbeaux
Den stod i køen, da de holdt op. Den venter stadig på sin tur.|Il était dans la file quand ils ont arrêté. Il attend toujours son tour.
Kommer op af jorden, hvor ravnene sidder. Se efter dem, før du går videre.|Il sort de terre là où les corbeaux sont posés. Cherche-les des yeux avant d'avancer.
Rakkeren bar dem op ad bakken. Ingen har sagt, at han kan gå hjem.|Il les portait en haut de la colline. Personne ne lui a dit qu'il pouvait rentrer.
Han er langsom. Gå om bag ham, når han løfter armene.|Il est lent. Passe derrière lui quand il lève les bras.
Den skød dem, der løb. Nu løber der ikke flere.|Il tirait sur ceux qui couraient. Plus personne ne court.
Står langt væk i tågen. Tænd et fyrfad, så kan du se den.|Il se tient loin dans la brume. Allume un brasero et tu le verras.
Hun kom hver dag for at se, om han hang der endnu.|Elle venait chaque jour voir s'il était toujours pendu là.
De har spist godt på bakken i mange år.|Ils mangent bien sur la colline depuis des années.
Dykker og flyver væk igen. Slå, når de er lige over dig.|Ils plongent et repartent. Frappe quand ils sont juste au-dessus de toi.
Galgebakken|La Colline aux Potences
Ravnene ved altid, hvor der ligger nogen.|Les corbeaux savent toujours où quelqu'un repose.
Han hænger øksen på plads hver aften.|Il raccroche la hache à sa place chaque soir.
Gravernes lejr|Le Camp des fossoyeurs
De gravede om dagen. Om natten blev hullerne fyldt igen|Ils creusaient le jour. La nuit, les trous se rebouchaient
Den store galge|La Grande Potence
Der er plads til ni. De stod i kø|Il y a de la place pour neuf. Ils faisaient la queue
Dommerens tårn|La Tour du juge
Herfra sagde de navnene højt. Vinden tog dem|D'ici, on criait les noms. Le vent les a emportés
De syv bure|Les Sept Cages
Vinden drejer dem. Den er blevet god til det|Le vent les fait tourner. Il est devenu doué pour ça
Den åbne grav|La Tombe ouverte
Den er gravet for stor. Nogen regnede med flere|On l'a creusée trop grande. Quelqu'un en attendait d'autres
Ligvognen|La Charrette aux morts
Hesten gik hjem. Vognen er stadig læsset|Le cheval est rentré. La charrette est toujours chargée
Ravnenes træ|L'Arbre aux corbeaux
Sæt dig under det. De siger til, hvis der kommer nogen|Assieds-toi dessous. Ils te préviendront si quelqu'un vient
Under rødderne|Sous les racines
Graverens skjul|La Cachette du fossoyeur
Den niende grav|La Neuvième Tombe
Bødlens kælder|La Cave du bourreau
Rebenes rum|La Salle des cordes
Ventesalen|La Salle d'attente
Bødlens stue|Le Salon du bourreau
Den ottende|Le Huitième
De hængte syv den dag. Der var plads til en mere i graven.|On en a pendu sept ce jour-là. Il restait une place dans la tombe.
Den gamle ravn|Le Vieux Corbeau
Den kan sige ét ord. Den siger det kun til dem, der skal dø.|Il sait dire un mot. Il ne le dit qu'à ceux qui vont mourir.
Enken i hvidt|La Veuve en blanc
Hun tog ham ned med sine egne hænder. Så satte hun sig og ventede på, at han blev varm.|Elle l'a décroché de ses propres mains. Puis elle s'est assise et a attendu qu'il se réchauffe.
Nogen har skåret rebene ned på Galgebakken. De hænger ikke længere og svajer.|Quelqu'un a coupé les cordes de la Colline aux Potences. Elles ne se balancent plus.
Hver femte fjende, du fælder, kalder tre ravne ned over den næste.|Chaque cinquième ennemi tué fait fondre trois corbeaux sur le suivant.
Den, der aldrig ramte to gange|Celle qui n'a jamais frappé deux fois
Rebskæreren|Le Coupe-corde
Dommerens stav|Le Bâton du juge
Fjeren og strengen|La Plume et la Corde
Krogen fra galgen|Le Crochet de la potence
Det sidste glas|Le Dernier Verre
Bødlens hætte|La Cagoule du bourreau
Den sidste bøddel|Le Dernier Bourreau
Næste.|Au suivant.
Jeg har talt forkert. Der er én tilbage.|J'ai mal compté. Il en reste un.
Hvem hænger mig, når du er færdig?|Qui me pendra quand tu auras fini ?
Alle, der gav ham ordrer, er døde. Han hængte dem selv, da de bad om at måtte gå.|Tous ceux qui lui donnaient des ordres sont morts. Il les a pendus lui-même quand ils ont demandé à partir.
Når han løfter øksen op over hovedet, så stil dig ved et af bålene.|Quand il lève la hache au-dessus de sa tête, place-toi près d'un des feux.
Jeg hørte reb falde i nat. Det lød som regn.|J'ai entendu des cordes tomber cette nuit. On aurait dit la pluie.
Du har gjort noget ved den bakke. Ravnene er fløjet.|Tu as fait quelque chose à cette colline. Les corbeaux se sont envolés.
Du er dømt.|La sentence est tombée.
Dommen|Le Verdict
Løb hen til et af bålene, før øksen falder|Cours vers un des feux avant que la hache tombe
Den, der bar dem op|Celui qui les portait
Der er en rakker på Galgebakken, som er større end de andre. Han bærer stadig nogen på ryggen, og de er holdt op med at sprælle for længe siden. Læg ham ned. Og læg dem ned bagefter, hvis du orker.|Il y a sur la Colline aux Potences un valet plus grand que les autres. Il porte encore quelqu'un sur le dos, qui a cessé de se débattre depuis longtemps. Couche-le. Et couche l'autre ensuite, si tu en as la force.
Bæreren|Le Porteur
Var der nogen på ryggen? Nej. Sig det ikke. Her.|Il y avait quelqu'un sur son dos ? Non. Ne me le dis pas. Tiens.
Pas på kanten. Den er ikke til dig.|Attention au bord. Elle n'est pas pour toi.
Jeg graver. Nogen skal, og de andre er gået hjem.|Je creuse. Il faut bien quelqu'un, et les autres sont rentrés.
Der er stille om natten nu. Jeg hører kun min egen spade.|La nuit est calme maintenant. Je n'entends que ma pelle.
Jeg har plantet lyng på dem alle sammen. Den gror af sig selv.|J'ai planté de la bruyère sur toutes. Elle pousse toute seule.
Syv grave, seks navne|Sept tombes, six noms
De hængte syv på én dag. De syv sagde, at nogen havde svaret dem, og det måtte man ikke sige.|On en a pendu sept en un jour. Les sept disaient que quelqu'un leur avait répondu, et ça, il ne fallait pas le dire.
Seks af dem har jeg navne til. Den syvende gravede de ned uden et ord, og nu ligger der en sten uden noget på.|J'ai le nom de six d'entre eux. Le septième, ils l'ont enterré sans un mot, et il y a là une pierre sans rien dessus.
Nogen skar tegn i stolperne, mens de ventede. Find dem for mig. Jeg vil bare have det rigtigt.|Quelqu'un a gravé des signes dans les poteaux en attendant. Trouve-les pour moi. Je veux juste que ce soit exact.
Tre stolper har fået kniven. Kig efter dem lige ved vejen.|Trois poteaux portent la marque du couteau. Cherche-les tout près du chemin.
Så skriver jeg ingenting i dag heller.|Alors je n'écrirai rien aujourd'hui non plus.
Fandt du noget i træet?|Tu as trouvé quelque chose dans le bois ?
Find tegnene på stolperne|Trouve les signes sur les poteaux
Tegn i træet|Signes dans le bois
Nogen har skåret et hus i træet. Der er røg fra skorstenen, og ved døren står der en meget lille person.|Quelqu'un a gravé une maison dans le bois. La cheminée fume, et devant la porte se tient une toute petite personne.
Her er huset igen. Nu er døren åben, og den lille er væk.|Voici encore la maison. La porte est ouverte, et la petite personne n'est plus là.
Et navn, skåret af en, der lige har lært bogstaverne: Liv.|Un nom, gravé par quelqu'un qui venait d'apprendre les lettres : Liv.
Fortæl Asta, hvad du fandt|Dis à Asta ce que tu as trouvé
Et barn. De skrev ikke, at det var et barn.|Une enfant. Ils n'ont pas écrit que c'était une enfant.
Hvad skal der stå på stenen?|Que faut-il écrire sur la pierre ?
Liv. Så står der det. Jeg skar det dybt, så regnen ikke kan tage det. Her. Den lå i jorden ved siden af hende, og den er for stor til hende. Den passer nok bedre til en voksen.|Liv. Voilà ce qui est écrit. J'ai gravé profond, pour que la pluie ne puisse pas l'effacer. Tiens. C'était dans la terre à côté d'elle, et c'est trop grand pour elle. Ça ira mieux à une grande personne.
Tegn huset i stedet|Dessine plutôt la maison
Med døren åben. Ja. Dem, der kan læse, må spørge, og dem, der ikke kan, forstår det godt. Her. Den lå i jorden ved siden af hende. Jeg tror, at nogen ville have givet hende den.|Avec la porte ouverte. Oui. Ceux qui savent lire devront demander, et ceux qui ne savent pas comprendront. Tiens. C'était dans la terre à côté d'elle. Je crois que quelqu'un voulait le lui donner.
Stå stille. Du skræmmer dem.|Ne bouge pas. Tu leur fais peur.
Jeg fodrer ravnene. De har spist det, der var værre.|Je nourris les corbeaux. Ils ont mangé pire.
Den siger det stadig. Men nu siger den det til mig om morgenen, og så er det næsten rart.|Il le dit toujours. Mais maintenant il me le dit le matin, et c'est presque agréable.
Bødlen fodrede dem også. Det var det eneste pæne, nogen sagde om ham.|Le bourreau les nourrissait aussi. C'est la seule chose gentille qu'on disait de lui.
Ravnen, der kan et ord|Le corbeau qui connaît un mot
Jeg havde en ravn, der kunne sige “ja”. Ikke andet. Man kunne spørge den om hvad som helst.|J'avais un corbeau qui savait dire « oui ». Rien d'autre. On pouvait lui demander n'importe quoi.
Folk gik helt herop for at spørge. Så begyndte de at hænge folk for det, den svarede.|Les gens montaient jusqu'ici pour l'interroger. Puis on s'est mis à pendre des gens pour ses réponses.
Nu er den fløjet. Den slår sig ned, hvor nogen har spurgt den om noget. Find ud af, hvor den er.|Maintenant, il s'est envolé. Il se pose là où quelqu'un lui a posé une question. Trouve où il est.
Den mister fjer, når den er ked af det. Følg dem.|Il perd des plumes quand il est triste. Suis-les.
Nej. Det er også bare en fugl.|Non. Ce n'est qu'un oiseau, après tout.
Den kommer ikke, når jeg kalder. Det har den aldrig gjort.|Il ne vient pas quand j'appelle. Il ne l'a jamais fait.
Følg fjerene fra ravnen|Suis les plumes du corbeau
Sorte fjer, én ad gangen. De ligger, som om nogen har lagt dem.|Des plumes noires, une par une. On dirait que quelqu'un les a posées là.
Fjerene holder op ved et reb, der er skåret over.|Les plumes s'arrêtent près d'une corde coupée.
Hende, der spurgte|Celle qui a demandé
Fæld hende, der har fanget ravnen|Abats celle qui a capturé le corbeau
Fortæl Birk, at ravnen er fri|Dis à Birk que le corbeau est libre
Den kom hjem før dig. Den sidder deroppe og siger det igen.|Il est rentré avant toi. Il est perché là-haut et il le redit.
Hvad spurgte hun den om, hende i tågen?|Que lui a-t-elle demandé, celle de la brume ?
Om han var uskyldig|S'il était innocent
Og den sagde ja. Selvfølgelig gjorde den det. Den siger altid ja. Men jeg kendte ham, og den havde ret. Tag det her. Det var hans, og nu ved vi, at det er ærligt.|Et il a dit oui. Bien sûr. Il dit toujours oui. Mais je le connaissais, et le corbeau avait raison. Prends ça. C'était à lui, et maintenant on sait que c'est honnête.
Det vil du ikke vide|Tu ne veux pas le savoir
Nej. Det vil jeg nok ikke. Tak for det. Tag det her. Jeg har haft det i lommen så længe, at jeg har glemt, hvem det var fra.|Non. Sans doute pas. Merci. Prends ça. Je l'ai dans la poche depuis si longtemps que j'ai oublié de qui ça venait.
På Galgebakken hængte de dem, der sagde, at nogen havde svaret. Den yngste hed Liv.|Sur la Colline aux Potences, on pendait ceux qui disaient que quelqu'un avait répondu. La plus jeune s'appelait Liv.
Et koldt fyrfad|Un brasero froid
Et bur|Une cage
Tågen viger for ilden|La brume recule devant le feu
De døde kan ikke gemme sig, hvor det brænder. Der er et fyrfad ved hvert sted|Les morts ne peuvent pas se cacher là où ça brûle. Il y a un brasero à chaque lieu
Hele bakken brænder|Toute la colline brûle
Tågen letter. Nu kan alle se, hvad der er sket her|La brume se lève. Tout le monde peut voir ce qui s'est passé ici
Kom frem!|Montrez-vous !
Er det min tur?|C'est mon tour ?
En stemme i buret|Une voix dans la cage
Tak. Jeg havde talt til fire hundrede. Der står en kiste, som bødlen glemte. Jeg har kigget på den hele tiden.|Merci. J'en étais à quatre cents. Il y a un coffre que le bourreau a oublié. Je l'ai regardé tout ce temps.
Ravnene letter|Les corbeaux s'envolent
Der ligger nogen under dem. Gå udenom, eller gør dig klar|Quelqu'un repose en dessous. Contourne-les, ou prépare-toi
Ravne, bure og kolde fyrfade i tågen|Corbeaux, cages et braseros froids dans la brume
Rebets krumning|La Courbure de la corde
Silas|Silas
Kræmmer|Colporteur
Den sidste mønt|La dernière pièce
Timeglasset uden bund|Le Sablier sans fond
Støvler, der har gået for langt|Les Bottes qui ont trop marché
Kappen med de mange lommer|Le Manteau aux mille poches
Handsker med en hånd for meget|Des gants avec une main de trop
Hatten, der hilser|Le Chapeau qui salue
Lygten, der ikke var til salg|La Lanterne qui n'était pas à vendre
Blodets kvittering|Le Reçu de sang
Når du samler guld op, springer mønterne videre og rammer op til tre fjender.|Quand tu ramasses de l'or, les pièces rebondissent et frappent jusqu'à trois ennemis.
Hver tolvte fjende, du fælder, gør alle dine evner klar igen.|Un ennemi tué sur douze recharge toutes tes compétences.
Jo længere du løber uden at stoppe, jo hårdere rammer dit næste slag. Op til tre gange så hårdt.|Plus tu cours sans t'arrêter, plus ton prochain coup frappe fort. Jusqu'à trois fois plus fort.
Hver anden eliksir, du drikker, er der stadig noget i flasken. Den bliver ikke brugt op.|Une potion bue sur deux n'est pas tout à fait vide. Elle n'est pas consommée.
En hånd, ingen kan se, slår hvert andet sekund den svageste fjende tæt på dig.|Une main que personne ne voit frappe toutes les deux secondes l'ennemi le plus faible près de toi.
Fjender, der får øje på dig, hilser først. De står stille et øjeblik. Bosser hilser ikke.|Les ennemis qui te repèrent te saluent d'abord. Ils restent immobiles un instant. Les boss ne saluent pas.
En lille lygte svæver efter dig. Fjender i dens lys tager 20 % mere skade.|Une petite lanterne flotte derrière toi. Les ennemis dans sa lumière subissent 20 % de dégâts en plus.
Har du ikke mana nok til en evne, betaler du resten med lidt af dit liv.|S'il te manque du mana pour une compétence, tu paies le reste avec un peu de ta vie.
Godt, du kom. Jeg var ved at pakke.|Te voilà, tant mieux. J'allais remballer.
Jeg kommer ikke tit, og jeg har aldrig mere end én ting med. Til gengæld finder du den ikke andre steder.|Je ne viens pas souvent, et je n'apporte jamais plus d'une chose. Mais tu ne la trouveras nulle part ailleurs.
Så mødes vi igen. Vognen er tom, på nær én ting.|On se retrouve. La charrette est vide, à une chose près.
Jeg gemte den til dig. Der var andre, der spurgte.|Je te l'ai gardé. D'autres l'ont demandé.
Vent, til de er væk. Jeg handler ikke i larm.|Attends qu'ils soient partis. Je ne fais pas affaire dans le bruit.
Pas godt på den. Der kommer ikke en til.|Prends-en soin. Il n'y en aura pas d'autre.
Som du vil. Så finder jeg noget andet til næste gang.|Comme tu veux. Je trouverai autre chose pour la prochaine fois.
Jeg har ikke mere. Sådan er det at have én ting.|Je n'ai plus rien. C'est comme ça, quand on n'a qu'une chose.
Vi ses på en anden vej. Jeg ved ikke hvilken.|On se reverra sur une autre route. Je ne sais pas laquelle.
Der går en rundt og ligner mig. Han har for mange tænder.|Il y en a un qui rôde et qui me ressemble. Il a trop de dents.
Jeg bliver her lidt endnu. Hent dit guld, hvis du mangler noget.|Je reste encore un peu. Va chercher ton or, s'il t'en manque.
Den løber ingen steder. Det gør jeg, men ikke i dag.|Ça ne va pas s'enfuir. Moi si, mais pas aujourd'hui.
Se, hvad han har med|Voir ce qu'il apporte
Find noget andet til næste gang|Trouve autre chose pour la prochaine fois
Du hører en lille klokke|Tu entends une clochette
En kræmmer holder ved vejen et sted i landet|Un colporteur s'est arrêté au bord de la route, quelque part dans ce pays
På kredit|À crédit
Forfra|On recommence
Der er mere i den|Il en reste
Ridset i væggen: "Vandet taler højere end os. Her kan ingen høre, at vi er her."|Gravé dans le mur : « L'eau parle plus fort que nous. Ici, personne ne peut nous entendre. »
Ridset i væggen: "Vi var ni, da jeg huggede den første dør. Vi lukkede den efter os og sov hele natten."|Gravé dans le mur : « Nous étions neuf quand j'ai taillé la première porte. Nous l'avons refermée et nous avons dormi toute la nuit. »
Ridset i væggen: "Den finder dem, der er alene. Derfor hugger jeg aldrig et rum til kun én."|Gravé dans le mur : « Elle trouve ceux qui sont seuls. Alors je ne taille jamais une salle pour une seule personne. »
Ridset i væggen: "Min datter spørger, hvorfor vi altid bor bag vand. Jeg siger, at vi er fisk."|Gravé dans le mur : « Ma fille demande pourquoi nous vivons toujours derrière l'eau. Je lui dis que nous sommes des poissons. »
Ridset i væggen: "Drik af kilden. Den var her før dørene, og den er her, når vi er væk."|Gravé dans le mur : « Bois à la source. Elle était là avant les portes, et elle sera là quand nous n'y serons plus. »
Ridset i væggen: "Vi er syv nu. Anders gik ud for at høre, om det var holdt op."|Gravé dans le mur : « Nous sommes sept maintenant. Anders est sorti écouter si cela avait cessé. »
Ridset i væggen: "Hun hugger selv døre nu. Hendes er pænere end mine."|Gravé dans le mur : « Elle taille ses propres portes maintenant. Les siennes sont plus belles que les miennes. »
Ridset i væggen: "I nat sagde vandet mit navn. Jeg svarede ikke."|Gravé dans le mur : « Cette nuit, l'eau a dit mon nom. Je n'ai pas répondu. »
Ridset i væggen: "Jeg bliver her. Hun tog hammeren med. To døre endnu, sagde hun."|Gravé dans le mur : « Je reste ici. Elle a emporté le marteau. Encore deux portes, a-t-elle dit. »
Ridset i væggen: "Far. Det her er den sidste. Der er ingen tilbage at gemme, så den er til dig, der fandt den."|Gravé dans le mur : « Père. Voici la dernière. Il n'y a plus personne à cacher, alors elle est pour toi qui l'as trouvée. »
Du fandt en hemmelig dør|Tu as trouvé une porte secrète
Den stod bag vandet hele tiden|Elle était derrière l'eau depuis le début
Rummet bag vandet|La salle derrière l'eau
Se dig omkring|Regarde autour de toi
Gå op igen, når du er klar|Remonte quand tu veux
Du drak af kilden|Tu as bu à la source
+1 % liv for altid|+1 % de vie pour toujours
Liv og mana er fyldt|Vie et mana au maximum
Du har fundet alle ti døre|Tu as trouvé les dix portes
Nu er der ingen, der gemmer sig mere|Plus personne ne se cache maintenant
Rum bag vandfald|Salles derrière les cascades
Klokken kaldte dig tilbage. Den kalder altid to gange.|La cloche t'a fait revenir. Elle appelle toujours deux fois.
Du faldt på mit gulv. Stenene husker din vægt.|Ton corps est tombé sur mon sol. Les pierres se souviennent de ton poids.
Igen? Brødrene har allerede redt et leje til dig.|Encore ? Les frères ont déjà préparé ta couche.
Du lukkede mine øjne. Klokken åbnede dem igen.|Tu m'as fermé les yeux. La cloche les a rouverts.
Jeg har været død. Der var stille. Giv mig det igen.|J'ai connu la mort. C'était calme. Rends-la-moi.
Tilbage på ambolten. Godt. Jeg var ikke færdig med at hamre.|De retour sur l'enclume. Bien. Je n'avais pas fini de marteler.
Jeg har lige fejet din aske op. Nu skal jeg til det igen.|Je venais de balayer tes cendres. Il va falloir recommencer.
Blødt jern kommer altid igen. Det lærer bare aldrig noget.|Le fer tendre revient toujours. Il n'apprend jamais rien.
Du slukkede mig. Men gløder kan man altid puste liv i.|Tu m'as éteint. Mais on peut toujours ranimer des braises.
Du slog mig i stykker. Hvem tror du er bedst til at smede ting sammen?|Tu m'as mis en pièces. À ton avis, qui est le meilleur pour ressouder les choses ?
Du kom tilbage. Du tror, det var din egen idé.|Tu es là de nouveau. Tu crois que l'idée venait de toi.
Dit hjerte tav næsten sidst. Jeg lyttede.|La dernière fois, ton cœur s'est presque tu. J'écoutais.
Hvor mange gange vil du dø for at høre mig?|Combien de fois veux-tu mourir pour m'entendre ?
Troede du, der blev stille? Det var bare mig, der trak vejret.|Tu croyais au silence ? Je reprenais seulement mon souffle.
Du gjorde mig tavs. Så talte du selv, og jeg lånte din stemme.|Tu m'as fait taire. Puis tu as parlé, et j'ai emprunté ta voix.
Havet gav dig tilbage. Det plejer at beholde, hvad det får.|La mer te rend. D'habitude, elle garde ce qu'on lui donne.
Du har stadig vand i lungerne. Jeg kan høre det.|Tu as encore de l'eau dans les poumons. Je l'entends.
Sig dit navn denne gang. Sidst nåede jeg kun at høre bobler.|Dis ton nom, cette fois. La dernière fois, je n'ai entendu que des bulles.
Du tog min krone. Tidevandet lagde den på mit hoved igen.|Tu as pris ma couronne. La marée me l'a remise sur la tête.
Jeg lå så stille på bunden. Så hørte jeg dine skridt.|Je reposais si calmement au fond. Puis j'ai entendu tes pas.
"Der er du igen. Pladsen er stadig varm."|« Te revoilà. La place est encore chaude. »
"Du holdt op med at trække vejret. Jeg talte sekunderne."|« Tu as cessé de respirer. J'ai compté les secondes. »
"Jeg hørte dig falde. Jeg hører det stadig."|« J'ai entendu ta chute. Je l'entends encore. »
"Den stilhed, du gav mig, var ikke tom."|« Le silence que tu m'as donné n'était pas vide. »
"Jeg har lært dine skridt udenad."|« J'ai appris tes pas par cœur. »
Den kan lugte, at du er kommet igen. Æggene begynder at rokke.|Elle sent que tu es de retour. Les œufs commencent à remuer.
Den slikker på gulvet dér, hvor du faldt.|Elle lèche le sol à l'endroit de ta chute.
Et nyt kuld er klækket. Ungerne ved godt, hvem du er.|Une nouvelle couvée a éclos. Les petits savent très bien qui tu es.
Den går i en bue om dig. Den har lært noget.|Elle décrit un cercle autour de toi. Elle a appris quelque chose.
Jeg gav dig en grav ved siden af min. Du gik bare fra den.|Je t'ai offert une tombe près de la mienne. Tu l'as quittée sans un mot.
Knæl denne gang. Det er kortere vej ned.|Agenouille-toi, cette fois. La chute sera moins longue.
Du lagde mig ned. Jeg har aldrig kunnet ligge stille.|Tu m'as couché. Je n'ai jamais su rester allongé.
Låget igen! Får en konge da aldrig ro?|Encore ce couvercle ! Un roi n'aura-t-il donc jamais la paix ?
Du døde. Jeg blev stående. Hvem af os er så skyggen?|Tu as péri. Moi, je suis resté debout. Alors, lequel de nous deux est l'ombre ?
Jeg har øvet mig på dit fald. Vis mig det igen.|J'ai répété ta chute. Montre-la-moi encore.
Så længe du står i lyset, står jeg her.|Tant que tu te tiens dans la lumière, je me tiens ici.
Du slog dig selv ihjel. Mærkede du det slet ikke?|C'est ta propre vie que tu as prise. Tu n'as donc rien senti ?
Du faldt. Jeg bærer også dig, hvis jeg skal.|Quelle chute. Je te porterai aussi, s'il le faut.
Jeg ville ikke ramme dig. Klokken er så tung.|Je ne voulais pas te frapper. La cloche est si lourde.
Jeg fik den sat. Så begyndte den at ringe igen.|J'ai pu la poser. Puis elle s'est remise à sonner.
Mine skuldre husker vægten. De rejste mig op.|Mes épaules se souviennent du poids. Elles m'ont relevé.
Dit blod løb ned til den. Den har sovet lettere siden.|Ton sang a coulé jusqu'à elle. Depuis, elle dort d'un sommeil plus léger.
Den kender din varme nu. Den var vågen, før du kom.|Elle connaît ta chaleur, maintenant. Elle veillait avant ton arrivée.
Du fældede den. Stubben skød igen.|Tu l'as abattue. La souche a repoussé.
Rødder glemmer ikke. De vokser bare udenom.|Les racines n'oublient pas. Elles poussent juste autour.
Der sidder stadig lidt af dig på min hånd. Det er størknet.|Il reste un peu de toi sur ma main. Ça a durci.
Er du ikke kølet af endnu? Det er jeg heller ikke.|Tu n'as pas encore refroidi ? Moi non plus.
Jeg var kold. Det var rart. Hvem tændte op under mig?|J'étais froid. C'était bien. Qui a rallumé le feu sous moi ?
Du knuste mig. Stykkerne flød bare sammen igen.|Tu m'as brisé. Les morceaux se sont simplement refondus ensemble.
Du gik over bord sidst. Billetten gælder ikke til hjemturen.|La dernière fois, tu as fini par-dessus bord. Le billet ne couvre pas le retour.
Jeg har skrevet dig i bogen. Endnu en tur, og stadig ingen mønt.|Ton nom est dans mon registre. Encore un voyage, et toujours pas de pièce.
Du sænkede mig. Det har havet også prøvet.|Tu m'as coulé. La mer a déjà essayé, elle aussi.
Et skib uden hav kan ikke gå ned. Det kan kaptajnen heller ikke.|Un navire sans mer ne peut pas sombrer. Son capitaine non plus.
Den slikker sig om munden. Den husker, hvordan du smager.|Il se lèche les babines. Il se souvient de ton goût.
Den har ikke travlt. Den ved, hvordan det gik sidst.|Il n'est pas pressé. Il sait comment ça s'est fini la dernière fois.
Den bærer et ar, hvor du ramte. Den viser det frem.|Il porte une cicatrice là où tu l'as frappé. Il te la montre.
Den knurrede, før du var inde. Den kender dine skridt.|Il grondait avant même que tu entres. Il connaît tes pas.
Solen gik ned over dig. Hvem gav dig lov til at stå op igen?|Le soleil s'est couché sur toi. Qui t'a permis de te relever ?
Sandet havde allerede skjult dit navn.|Le sable avait déjà recouvert ton nom.
Solen går ned hver aften. Og hver morgen står jeg op.|Le soleil se couche chaque soir. Et chaque matin, je me lève.
Du skylder mig en død. Jeg tager told af alt.|Tu me dois une mort. Je prélève l'impôt sur tout.
Der gror noget nu, hvor du faldt.|Quelque chose pousse là où ton sang a coulé.
Kommer du efter dit blod? Det har skoven drukket.|Tu viens chercher ton sang ? La forêt l'a bu.
Du huggede mig om. Jeg talte ringene, mens jeg ventede.|Tu m'as abattu. J'ai compté mes cernes en attendant.
Træer falder. Skoven bliver stående.|Les arbres tombent. La forêt reste debout.
En stamgæst! Jeg har ikke engang nået at tørre din plads af.|Une tête connue ! Je n'ai même pas eu le temps d'essuyer ta place.
Du gik uden at betale sidst. Nå nej. Du blev båret ud.|La dernière fois, tu as filé sans payer. Ah non. Il a fallu te porter dehors.
Du smed værten ud af hans egen kro! Det koster en omgang.|Tu as jeté le patron hors de sa propre auberge ! Ça te coûtera une tournée.
Jeg sagde jo, at vi aldrig lukker.|Je t'avais bien dit que nous ne fermons jamais.
Du gik i stykker i den forkerte toneart. Vi tager den forfra.|Ta chute sonnait faux. On reprend du début.
Jeg har gemt lyden af dig. Den mangler en slutning.|J'ai gardé le son de toi. Il lui manque une fin.
Du knuste mig. Nu synger hvert skår for sig selv.|Tu m'as brisé. Maintenant, chaque éclat chante de son côté.
Et ekko kommer altid tilbage.|Un écho revient toujours.
Referatet fra sidst: Den fremmede døde. Er der indvendinger?|Compte rendu de la dernière séance : ta mort. Des objections ?
Du er på dagsordenen igen. Sagen er hurtig at behandle.|Te revoilà à l'ordre du jour. L'affaire sera vite réglée.
Jeg er genvalgt. Der var ingen andre, der stillede op.|J'ai été réélu. Personne d'autre ne se présentait.
Én stemte for min død. Vi tæller om.|Une voix pour ma mort. Nous allons recompter.
Du fik lov at dø. Hvorfor kom du tilbage?|Toi, on t'a laissé mourir. Pourquoi revenir ?
Klokken slog for dig sidst. Hørte du det?|La dernière fois, la cloche a sonné pour toi. Tu l'as entendue ?
Du gav mig ro. Så ringede de igen.|Tu m'as donné le repos. Puis ils ont sonné de nouveau.
Det var næsten forbi. Næsten er det værste ord, jeg kender.|C'était presque fini. Presque est le pire mot que je connaisse.
Jeg drak, hvad du spildte. Har du mere med?|J'ai bu ce que tu as versé. Tu en as apporté d'autre ?
Du blev til jord et øjeblik. Det klædte dig.|Un instant, tu as été de la terre. Ça t'allait bien.
Du skar stammen over. Roden mærkede ingenting.|Tu as tranché le tronc. La racine n'a rien senti.
Du lagde mig i jorden. Hvor troede du, jeg kom fra?|Tu m'as mis en terre. D'où croyais-tu que je venais ?
Dér er det, der manglede! Det løb bare fra gryden.|Voilà ce qui manquait ! Ça s'était juste sauvé de la marmite.
Du var for sej sidst. Du skal koge længere.|La dernière fois, ta viande était trop dure. Il faut te cuire plus longtemps.
Du væltede min gryde! Nu må jeg begynde forfra!|Tu as renversé ma marmite ! Je dois tout recommencer !
Jeg faldt selv i suppen. Der manglede salt.|Je suis tombé moi-même dans la soupe. Il manquait du sel.
Er du her igen? Rebet er langt nok til to.|Encore toi ? La corde est assez longue pour deux.
Du faldt helt til jorden. Du er heldig.|Toi, tu as touché le sol. Quelle chance.
Du skar mig ned. Nogen bandt knuden igen.|Tu m'as décroché. Quelqu'un a refait le nœud.
Jeg rørte jorden et øjeblik. Den var blød.|J'ai touché le sol un instant. Il était doux.
Dit lys gik ud sidst. Det blev ikke engang mørkere.|La dernière fois, ta lumière s'est éteinte. Il n'a même pas fait plus sombre.
Du brænder igen. Det går over.|Tu brûles de nouveau. Ça passera.
Man kan ikke slukke en sol, der allerede er gået ud.|On n'éteint pas un soleil déjà mort.
Du bar lys herned sidst. Jeg spiste det.|La dernière fois, tu as apporté de la lumière ici. Je l'ai mangée.
Du knækkede sidst. Så må vi hamre dig en gang til.|La dernière fois, tu as cassé. Il faut donc te marteler encore.
Samme jern, samme revne. Jeg ved, hvor jeg skal slå.|Même fer, même fêlure. Je sais où frapper.
Godt slag, det sidste. Jeg har rettet bulen ud.|Beau coup, le dernier. J'ai redressé la bosse.
En god hammer overlever sin smed. Jeg er begge dele.|Un bon marteau survit à son forgeron. Je suis les deux.
Du holdt op med at kæmpe imod vandet. Det var smukt.|Tu as cessé de lutter contre l'eau. C'était beau.
Der er plads til dig hernede. Det sagde jeg også sidst.|Il y a de la place pour toi, ici-bas. Je l'ai déjà dit la dernière fois.
Du lod mig drive op til lyset. Havet hentede mig hjem.|Tu m'as laissée remonter vers la lumière. La mer m'a ramenée chez moi.
Jeg er druknet før. Man vænner sig til det.|Je me suis déjà noyée. On s'y habitue.
Du var her for lidt siden. Klokken var også tolv dengang.|Tu étais là tout à l'heure. Il était déjà minuit.
Jeg har skrevet dig i vagtbogen. Fundet død klokken tolv.|Ton nom est au registre. Mort constatée à minuit.
Min vagt var slut. Så blev klokken tolv igen.|Mon tour de garde était fini. Puis minuit a sonné de nouveau.
Jeg faldt på min post. Ingen kom for at afløse mig.|Je suis tombé à mon poste. Personne n'est venu me relever.
Jeg gemte dig så fint i isen. Hvem lukkede dig ud?|Je te gardais si bien dans la glace. Qui t'a fait sortir ?
Du rystede så smukt sidst.|Tu tremblais si joliment, la dernière fois.
Du smeltede mig. Det blev vinter igen.|Tu m'as fait fondre. L'hiver est revenu.
Din varme sidder i mig endnu. Tag den tilbage.|Ta chaleur est encore en moi. Reprends-la.
Du skreg en ren tone sidst. Jeg har ledt efter den siden.|La dernière fois, ton cri était une note pure. Je la cherche depuis.
Et vers til? Det ender ligesom det forrige.|Encore un couplet ? Il finit comme le précédent.
Du knuste noget, der var knust i forvejen.|Tu as brisé quelque chose qui l'était déjà.
Du glemte et skår. Det var nok.|Tu as oublié un éclat. Ça a suffi.
Du gik på grund sidst. Jeg har tændt et lys mere.|La dernière fois, tu as échoué. J'ai allumé un feu de plus.
Jeg mistede dig af syne. Nu har jeg dig på kursen igen.|Je ne te voyais plus. Te voilà de nouveau sur le bon cap.
Du slukkede mit lys. Så lå skibene i mørke og kaldte.|Tu as éteint mon feu. Alors les navires ont appelé dans le noir.
Jeg kom selv i havn. Der var ingen på kajen.|Je suis arrivée au port, moi aussi. Il n'y avait personne sur le quai.
Den kommer op samme sted som sidst. Dér smagte det godt.|Il remonte au même endroit que la dernière fois. C'était bon, là.
Dybt nede bliver der gnavet i noget, du tabte.|Tout au fond, ça ronge quelque chose que tu as perdu.
Du flækkede den. Den har brugt tiden på at gro sammen.|Tu l'as fendu. Il a pris le temps de se ressouder.
Planken under dig giver sig. Den har ikke glemt dine skridt.|La planche cède sous toi. Il n'a pas oublié tes pas.
Var du ikke død? Var du ikke død?|N'étais-tu pas chez les morts ? N'étais-tu pas chez les morts ?
Drømte du om mig? Hvordan endte det?|As-tu rêvé de moi ? Comment ça s'est terminé ?
Slukkede du mig? Hvem tændte mig så?|C'est toi qui m'as éteint ? Alors qui m'a rallumé ?
Hvor var jeg henne? Hvor var jeg henne?|Où étais-je ? Où étais-je ?
Der er kommet en lygte mere i den. Den lyser i din farve.|Elle contient une lanterne de plus. Elle brille de ta couleur.
Låget står på klem. Den har gemt plads til dig.|Le couvercle est entrouvert. Elle t'a gardé de la place.
En ny kande har åbnet sit låg. Den læner sig mod dig.|Une nouvelle urne a ouvert son couvercle. Elle se penche vers toi.
Den er sulten igen. Det var den også, da den faldt.|Elle a encore faim. Elle avait faim aussi quand elle est tombée.
Himmeldanser|Danseur céleste
Lysulven|Le Loup de lumière
Himmelvæveren|La Tisseuse du ciel
Lysulven er i din samling|Le Loup de lumière est dans ta collection
Himmelvæveren er i din samling|La Tisseuse du ciel est dans ta collection
Den løber hen over himlen hele året. I nat løber den her.|Il court dans le ciel toute l'année. Cette nuit, il court ici.
Hun væver lyset på himlen. I nat tabte hun en tråd.|Elle tisse la lumière du ciel. Cette nuit, elle a perdu un fil.
Fæld et væsen, der kun kommer i nordlys|Abats une créature qui ne vient que sous l'aurore boréale
Noget danser i nordlyset|Quelque chose danse dans l'aurore boréale
De gør intet, før du kommer for tæt på|Ils ne font rien tant que tu restes à distance
Noget er trådt ud af nordlyset|Quelque chose est sorti de l'aurore boréale
Det står på kortet og går, når lyset går|C'est sur la carte, et ça partira avec la lumière
Dansen er forbi|La danse est finie
De efterlod noget i sneen|Ils ont laissé quelque chose dans la neige
Set ved {0}, kun i nordlys|Aperçu ici : {0}, seulement sous l'aurore boréale
Dig har jeg allerede streget ud. Læg dig ned igen.|Ton nom, je l'ai déjà rayé. Recouche-toi.
Rebet passede dig godt. Jeg har gemt det.|La corde t'allait bien. Je l'ai gardée.
Du fældede mig. Dommen står stadig ved magt.|Tu m'as abattu. La sentence tient toujours.
Øksen har fået et hak efter dig. Den glemmer ikke.|La hache a une brèche à cause de toi. Elle n'oublie pas.
Jake|Jake
Gogge|Gogge
Træner|S'entraîne
En tung sten|Une lourde pierre
Ingen har løftet den|Personne ne l'a soulevée
Seks.|Six.
Syv.|Sept.
Otte.|Huit.
En.|Un.
To.|Deux.
To en halv.|Deux et demi.
Brok, har du et øjeblik?|Brok, tu as une minute ?
Sæt mig ned.|Posez-moi.
Jernet bliver koldt, mens I leger.|Le fer refroidit pendant que vous jouez.
Ikke nu igen.|Pas encore.
Han har taget på.|Il a pris du poids.
Det er forklædet.|C'est le tablier.
Den har vi prøvet at løfte i to år.|On essaie de la soulever depuis deux ans.
Den sad løs. Det var os, der løsnede den.|Elle bougeait déjà. C'est nous qui l'avions décoincée.
Med én hånd.|D'une seule main.
Jeg så det ikke. Så tæller det ikke.|Je n'ai rien vu. Donc ça ne compte pas.
Gør det igen.|Refais-le.
Nej. Lad være.|Non. Surtout pas.
Var det ikke otte før?|Ce n'était pas déjà huit ?
Jeg tæller kun de pæne.|Je ne compte que les belles.
Hvor mange var det?|Ça fait combien ?
Otte. Det er altid otte.|Huit. C'est toujours huit.
Nu er det din tur.|À ton tour.
Jeg har lige talt. Det er også hårdt.|Je viens de compter. C'est dur aussi.
Er den ikke lidt let?|Ce n'est pas un peu léger ?
Sig det igen, når du har fået luft.|Redis-le quand tu auras repris ton souffle.
Jeg løfter den højest.|C'est moi qui lève le plus haut.
Du starter også højest oppe.|Tu pars aussi de plus haut.
Grenen er tungere i dag.|La branche est plus lourde aujourd'hui.
Det er, fordi den er våd.|C'est parce qu'elle est mouillée.
Er tønden tom?|Le tonneau est vide ?
Den var fuld, da vi begyndte.|Il était plein quand on a commencé.
Ved Brok, at vi har lånt hans ambolt?|Brok sait qu'on a emprunté son enclume ?
Han ved, at den er væk.|Il sait qu'elle a disparu.
Nu mangler vi kun noget tungere.|Il ne nous manque plus que quelque chose de plus lourd.
Kig ikke på Brok. Han kan mærke det.|Ne regarde pas Brok. Il le sent.
Kort vej op. Det kalder jeg teknik.|Peu de chemin jusqu'en haut. J'appelle ça la technique.
Gogge tæller, og jeg løfter. Det passer os begge bedst.|Gogge compte et moi, je soulève. Ça nous va à tous les deux.
En mere. Der er altid en mere.|Encore une. Il y en a toujours une de plus.
Jeg kan se helt til klostret herfra. Jake tager mit ord for det.|D'ici, je vois jusqu'au monastère. Jake me croit sur parole.
Formen er i orden. Det er tallene, der driller.|La forme est bonne. Ce sont les chiffres qui posent problème.
Vil du tælle? Du skal bare stoppe ved otte.|Tu veux compter ? Il suffit de s'arrêter à huit.
Jake og Gogge|Jake et Gogge`};
